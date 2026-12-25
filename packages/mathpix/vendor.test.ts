import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mathpix, mathpixEndpointSchemas as schemas } from './index';
import { smoke } from './smoke';

// Each example has the shape of a different documented request or response.
const samples = require('./samples.json') as Record<string, object>;
const plugin = mathpix({ appId: 'app', key: 'key' });
const api = createCorsair({ plugins: [plugin] }).mathpix.api;
const src = 'https://mathpix-ocr-examples.s3.amazonaws.com/cases_hw.jpg';
const usage = { group_by: 'usage_type', timespan: 'month' } as const;
const url = 'https://cdn.mathpix.com/examples/cs229-notes1.pdf';
const fixture = (name: string) =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(samples[name]));
it.each([
	'image-ocr6',
	'image-ocr19',
	'image-ocr26',
	'image-ocr33',
	'post-v3-text7',
	'post-v3-text9',
	'strokes6',
	'strokes7',
])('returns full vendor recognition file %s', async (name) => {
	fixture(name);
	const { file } = name.startsWith('strokes')
		? await api.strokes.recognize({ strokes: { x: [[1]], y: [[2]] } })
		: await api.images.recognizeUrl({ src });
	expect(JSON.parse(file.text!)).toEqual(samples[name]);
	expect(file.contentType).toBe('application/json');
});
it.each([
	'pdf-processing21',
	'pdf-processing22',
	'pdf-processing23',
	'pdf-processing36',
	'markdown-conversion20',
	'markdown-conversion21',
])('preserves document and per-format progress %s', async (name) => {
	fixture(name);
	const result = name.startsWith('pdf')
		? await api.documents.get({ pdf_id: '2024_01_15_abc123def456' })
		: await api.conversions.get({ conversion_id: '2024_01_15_abc123def456' });
	expect(result).toEqual(samples[name]);
});
it('validates example inputs including per-image options, formats and storage providers', () => {
	for (const [name, ids] of [
		['images.recognizeUrl', ['image-ocr13', 'image-ocr20', 'image-ocr27']],
		['batches.submit', ['batch-processing12', 'batch-processing18']],
		[
			'storage.register',
			[
				'files-v1-data-sources9',
				'files-v1-data-sources10',
				'files-v1-data-sources11',
			],
		],
		['conversions.submit', ['markdown-conversion7']],
		['tokens.create', ['strokes9']],
	] as const)
		for (const id of ids)
			expect(schemas[name].input.parse(samples[id])).toEqual(samples[id]);
});
it('distinguishes failed files and diagnostic tests from rejected API requests', async () => {
	fixture('files-v1-file6');
	expect(await api.files.get({ file_id: 'file' })).toMatchObject({
		status: 'error',
		error: 'data_source_not_found',
	});
	for (const name of ['files-v1-data-sources15', 'files-v1-data-sources16']) {
		fixture(name);
		expect(await api.storage.test({ data_source_id: 'source' })).toEqual(
			samples[name],
		);
	}
	fixture('files-v1-webhooks13');
	expect(
		await api.notifications.test({
			callback_url: 'https://example.com/receiver',
		}),
	).toEqual(samples['files-v1-webhooks13']);
});
it('keeps short errors safe, including HTTP 200 and ambiguous mutations', async () => {
	fixture('error-handling0');
	await expect(api.images.recognizeUrl({ src })).rejects.toThrow(
		'HTTP 200, image_no_content',
	);
	const f = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			error: 'private message',
			error_info: { id: 'sys_exception', message: 'private' },
		}),
	);
	await expect(api.documents.delete({ pdf_id: 'one' })).rejects.toThrow(
		/^Mathpix request failed \(HTTP 200, sys_exception\)\. Check the outcome before retrying\./,
	);
	f.mockRejectedValueOnce(new Error('key'));
	await expect(api.jobs.finalize({ job_id: 'test' })).rejects.toThrow(
		'Check the outcome',
	);
	expect(f).toHaveBeenCalledTimes(3);
});
it('never retries a monthly quota refusal', async () => {
	const f = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(samples['limits-and-quotas0'], { status: 429 }),
		);
	await expect(api.images.recognizeUrl({ src })).rejects.toThrow(
		'http_max_requests',
	);
	expect(f).toHaveBeenCalledTimes(1);
});
it('keeps pending replies separate from downloaded documents', async () => {
	const f = jest.spyOn(globalThis, 'fetch');
	const args = { pdf_id: 'doc', format: 'docx' } as const;
	for (const status of [202, 404]) {
		f.mockResolvedValueOnce(
			Response.json(samples['pdf-processing21'], {
				status,
				headers: { 'Retry-After': '4' },
			}),
		);
		await expect(api.documents.download(args)).resolves.toEqual({
			status: 'pending',
			retryAfterMs: 4000,
		});
	}
	f.mockResolvedValueOnce(
		Response.json(
			{ error: 'format_not_ready', error_info: { id: 'format_not_ready' } },
			{ status: 404 },
		),
	);
	await expect(
		api.files.download({ file_id: 'doc', format: 'md' }),
	).resolves.toMatchObject({ status: 'pending' });
	f.mockResolvedValueOnce(new Response('abc'));
	await expect(
		api.documents.download({ pdf_id: 'doc', format: 'mmd' }),
	).resolves.toMatchObject({ filename: 'mathpix.mmd', text: 'abc' });
	f.mockResolvedValueOnce(new Response('PK'));
	await expect(
		api.conversions.download({ conversion_id: 'doc', format: 'tex.zip' }),
	).resolves.toMatchObject({
		filename: 'mathpix.tex.zip',
		contentType: 'application/zip',
		contentBase64: 'UEs=',
	});
});
it('passes Markdown file bytes through the shared resolver', async () => {
	const f = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ conversion_id: 'abc' }));
	await api.conversions.submit({
		mmd: { base64: 'SGVsbG8=' },
		formats: { docx: true },
	});
	expect(JSON.parse(String(f.mock.calls[0]?.[1]?.body))).toEqual({
		mmd: 'Hello',
		formats: { docx: true },
	});
});
it('keeps the one-time app token and session on creation', async () => {
	const response = {
		app_token: 'new',
		strokes_session_id: 'session',
		app_token_expires_at: 1649699265744,
	};
	const f = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	expect(
		await api.tokens.create({ include_strokes_session_id: true, expires: 300 }),
	).toEqual(response);
	await expect(
		api.tokens.create({ include_strokes_session_id: true, expires: 301 }),
	).rejects.toThrow('expires');
	expect(f).toHaveBeenCalledTimes(1);
});
it('keeps customer OCR text and metadata while removing callback credentials', async () => {
	const metadata = {
		secret: 'text',
		token: 'secret',
		authorization: 'user data',
		webhook_url: 'label',
	};
	const result = { text: 'https://example.com/?token=preserve' };
	const f = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			ocr_results: [
				{
					request_args: {
						metadata,
						callback_headers: { Authorization: 'private' },
						callback: { headers: { token: 'x' } },
						app_token: 'sensitive',
					},
					result,
				},
			],
		}),
	);
	const out = await api.results.images({});
	expect(JSON.parse(out.file.text!)).toEqual({
		ocr_results: [{ request_args: { metadata }, result }],
	});
	f.mockResolvedValueOnce(Response.json({}));
	await expect(api.results.documents({})).rejects.toThrow('No valid response');
	f.mockResolvedValueOnce(Response.json({ pdfs: [] }));
	expect((await api.results.documents({})).count).toBe(0);
});
it('round-trips a job cursor and sends idempotency keys only as headers', async () => {
	const f = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ jobs: [], next_page_token: 't+/=' }))
		.mockResolvedValueOnce(Response.json({ jobs: [] }))
		.mockResolvedValueOnce(Response.json({ file_id: 'test' }));
	const first = await api.jobs.list({});
	await api.jobs.list({ paging_state: first.next_page_token! });
	expect(String(f.mock.calls[1]?.[0])).toContain('?paging_state=t%2B%2F%3D');
	await api.files.submitUri({ source_uri: url, idempotencyKey: 'my.id:1' });
	expect(
		new Headers(f.mock.calls[2]?.[1]?.headers).get('idempotency-key'),
	).toBe('my.id:1');
	expect(JSON.parse(String(f.mock.calls[2]?.[1]?.body))).toEqual({
		source_uri: url,
	});
});
it('refuses unsafe combinations before billing and reports only the field path', async () => {
	const f = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.jobs.submit({ files: [{ source_uri: url, custom_id: 'needs-job' }] }),
	).rejects.toThrow('job_id');
	await expect(
		api.strokes.recognize({ strokes: { x: [[1, 2]], y: [[1]] } }),
	).rejects.toThrow('strokes.y');
	await expect(
		api.documents.submitUrl({
			url,
			conversion_formats: { mmd: true } as never,
		}),
	).rejects.toThrow('conversion_formats');
	await expect(
		api.images.recognizeUrl({ src: 'private-value' }),
	).rejects.toThrow(/^Invalid Mathpix input at src$/);
	expect(
		schemas['jobs.submit'].input.safeParse({
			files: [{ source_uri: url, destination_uri: 's3://bucket/out/' }],
		}).success,
	).toBe(false);
	// Adding paid files to a job needs the approval jobs.submit asks for.
	for (const extra of [{ job_id: 'open-job' }, { custom_id: 'contract-1' }])
		expect(
			schemas['files.submitUri'].input.safeParse({ source_uri: url, ...extra })
				.success,
		).toBe(false);
	expect(
		schemas['documents.submitUrl'].input.safeParse({ url, callback_url: url })
			.success,
	).toBe(false);
	expect(f).not.toHaveBeenCalled();
});
it('checks both account fields before transport and isolates other tenants', async () => {
	const f = jest.spyOn(globalThis, 'fetch');
	for (const options of [
		{ appId: 'bad\nvalue', key: 'ok' },
		{ appId: 'ok', key: 'bad\tvalue' },
	]) {
		const c = createCorsair({ plugins: [mathpix(options)] });
		await expect(c.mathpix.api.usage.get(usage)).rejects.toThrow();
	}
	await expect(
		createCorsair({ plugins: [plugin], multiTenancy: true })
			.withTenant('other')
			.mathpix.api.usage.get(usage),
	).rejects.toThrow();
	expect(f).not.toHaveBeenCalled();
});
it('resolves stored credentials and combines options only on the default account', async () => {
	const f = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ ocr_usage: [] }));
	await smoke('stored-key', 'stored-id');
	expect(new Headers(f.mock.calls[0]?.[1]?.headers).get('app_id')).toBe(
		'stored-id',
	);
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mathpix');
		const app = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 2).toString('base64'),
			plugins: [
				mathpix({ key: 'provided', appId: 'provided-id', region: 'eu' }),
			],
		});
		await app.mathpix.keys.issue_new_dek();
		await app.mathpix.keys.set_app_id('stored');
		await app.mathpix.api.usage.get(usage);
		const headers = new Headers(f.mock.calls[1]?.[1]?.headers);
		expect(headers.get('app_id')).toBe('stored');
		expect(headers.get('app_key')).toBe('provided');
		expect(String(f.mock.calls[1]?.[0])).toContain(
			'https://eu.api.mathpix.com/',
		);
		f.mockResolvedValueOnce(Response.json({ signing_secret: 'whsec_example' }));
		expect(await app.mathpix.api.notifications.configure({})).toEqual({
			saved: true,
		});
		expect(await app.mathpix.keys.get_webhook_signature()).toBe(
			'whsec_example',
		);
	} finally {
		cleanup();
	}
});
it('checks account storage before rotating the signing secret', async () => {
	const f = jest.spyOn(globalThis, 'fetch');
	await expect(api.notifications.rotate({})).rejects.toThrow(
		'stored Mathpix account',
	);
	expect(f).not.toHaveBeenCalled();
});
it('keeps large OCR output in a file and treats Markdown as customer text', async () => {
	const text = 'x'.repeat(1100000);
	const markdown = '{"error":"my document"}';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ request_id: 'request', text }))
		.mockResolvedValueOnce(new Response(markdown));
	const out = await api.images.recognizeUrl({ src });
	expect(out).not.toHaveProperty('text');
	expect(JSON.parse(out.file.text!).text.length).toBe(text.length);
	await expect(
		api.documents.download({ pdf_id: 'doc', format: 'mmd' }),
	).resolves.toMatchObject({ text: markdown });
});
it('supports callbacks on URL documents and direct Files API uploads', async () => {
	const callback_url = 'https://example.com/receiver';
	const f = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ pdf_id: 'pdf' }))
		.mockResolvedValueOnce(Response.json({ file_id: 'file' }));
	await api.documents.submitWithCallback({ url, callback_url });
	expect(JSON.parse(String(f.mock.calls[0]?.[1]?.body))).toEqual({
		url,
		callback_url,
	});
	await api.files.submitWithCallback({
		file: { filename: 'demo.pdf', base64: 'JVBERg==' },
		callback_url,
	});
	expect(f.mock.calls[1]?.[0]).toEqual('https://api.mathpix.com/files/v1');
	expect(
		JSON.parse(
			String((f.mock.calls[1]?.[1]?.body as FormData).get('options_json')),
		),
	).toEqual({ callback_url });
});
it('honors LaTeX output requested by an individual image in a batch', async () => {
	const f = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ batch_id: 17 }));
	const urls = {
		first: src,
		second: { url: src, formats: ['latex_simplified' as const] },
	};
	await api.batches.submit({ urls });
	expect(JSON.parse(String(f.mock.calls[0]?.[1]?.body))).toEqual({
		urls,
		ocr_behavior: 'latex',
	});
	await api.batches.submit({ urls: { first: src }, ocr_behavior: 'text' });
	expect(JSON.parse(String(f.mock.calls[1]?.[1]?.body))).toEqual({
		urls: { first: src },
		ocr_behavior: 'text',
	});
});
it('uses the stored region before the SDK default and rejects invalid regions before upload', async () => {
	const f = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ pdf_id: 'test' }));
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mathpix');
		const makeClient = (region?: 'eu' | 'global') =>
			createCorsair({
				database: db,
				kek: Buffer.alloc(32, 4).toString('base64'),
				plugins: [mathpix({ region })],
			}).mathpix;
		const stored = makeClient();
		await stored.keys.issue_new_dek();
		await stored.keys.set_api_key('test-key');
		await stored.keys.set_app_id('test-id');
		await stored.keys.set_region('eu');
		await stored.api.documents.submitUrl({ url });
		await makeClient('global').api.documents.submitUrl({ url });
		await stored.keys.set_region('global');
		await makeClient('eu').api.documents.submitUrl({ url });
		expect(f.mock.calls.map(([path]) => String(path))).toEqual([
			'https://eu.api.mathpix.com/v3/pdf',
			'https://eu.api.mathpix.com/v3/pdf',
			'https://api.mathpix.com/v3/pdf',
		]);
		await stored.keys.set_region('invalid');
		await expect(stored.api.documents.submitUrl({ url })).rejects.toThrow(
			/region/,
		);
		expect(f).toHaveBeenCalledTimes(3);
	} finally {
		cleanup();
	}
});
it.each([
	{ status: 'completed', deleted_at: '2026-01-02T00:00:00Z' },
	samples['pdf-processing23'],
	samples['pdf-processing36'],
	{ status: 'completed', conversion_status: { docx: { status: 'error' } } },
	{ status: 'split', conversion_status: { docx: { status: 'error' } } },
])('does not poll a missing or failed PDF download %j', async (body) => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status: 404 }));
	await expect(
		api.documents.download({ pdf_id: 'gone', format: 'docx' }),
	).rejects.toThrow(/unavailable|failed/i);
});
it('checks the requested conversion independently of a completed source', async () => {
	const f = jest.spyOn(globalThis, 'fetch');
	const pending = samples['markdown-conversion20'];
	for (const body of [
		pending,
		pending,
		{ status: 'completed', conversion_status: { docx: { status: 'error' } } },
		{
			status: 'completed',
			formats: { docx: 'error' },
			error: 'format_not_ready',
		},
	]) {
		f.mockResolvedValueOnce(Response.json(body, { status: 404 }));
	}
	await expect(
		api.documents.download({ pdf_id: 'pdf', format: 'docx' }),
	).resolves.toEqual({ status: 'pending' });
	const args = { conversion_id: 'id', format: 'docx' } as const;
	await expect(api.conversions.download(args)).resolves.toEqual({
		status: 'pending',
	});
	await expect(api.conversions.download(args)).rejects.toThrow(
		/conversion failed/i,
	);
	await expect(
		api.files.download({ file_id: 'id', format: 'docx' }),
	).rejects.toThrow(/conversion failed/i);
});
it('retains nullable diagnostics from both vendor test operations', async () => {
	const check = { result: 'failed', checks: { read: false }, message: null };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(check))
		.mockResolvedValueOnce(Response.json(samples['files-v1-webhooks13']));
	expect(await api.storage.test({ data_source_id: 'source' })).toEqual(check);
	expect(
		await api.notifications.test({
			callback_url: 'https://example.com/receiver',
		}),
	).toEqual(samples['files-v1-webhooks13']);
});
