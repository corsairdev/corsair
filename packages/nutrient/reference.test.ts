import { createCorsair } from 'corsair/core';
import type { NutrientOperationId } from './index';
import {
	getNutrientInputSchema,
	getNutrientOutputSchema,
	nutrient,
} from './index';
import publishedExamples from './response-examples.json';

const api = () =>
	createCorsair({
		plugins: [nutrient({ key: 'nutrient-test-credential' })],
	}).nutrient.api;

const jobId = '01J00000000000000000000000';
const jobToken = 'jat_example';
const file = {
	base64: 'JVBERi0xLjQKJSVFT0YK',
	filename: 'invoice.pdf',
	contentType: 'application/pdf',
};
const runId = '7KPS63DPSPWCZ3P71283K6N8DF';
const remotePdf = 'https://storage.example.com/invoice.pdf';
const buildParts = [{ file: { url: remotePdf } }];
const extractionSchema = {
	type: 'object' as const,
	properties: { invoice_number: { type: 'string' as const } },
};
const response = (id: NutrientOperationId) => {
	const example = publishedExamples.find(([name]) => name === id);
	if (!example) throw new Error(`No published example for ${id}`);
	return example[2];
};

afterEach(() => jest.restoreAllMocks());

it.each(publishedExamples as [NutrientOperationId, string, unknown][])(
	'parses the published %s %s response',
	(id, _status, body) => {
		const result = getNutrientOutputSchema(id).safeParse(body);
		expect(
			result.success
				? []
				: result.error.issues.map(({ path, message }) => ({ path, message })),
		).toEqual([]);
	},
);

it('submits JSON Build instructions with an explicit preference and polls with the job token', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(response('builds.start'), { status: 202 }),
		)
		.mockResolvedValueOnce(
			Response.json({
				data: {
					job_id: jobId,
					status: 'completed',
					created_at: '2026-06-04T12:00:00Z',
					updated_at: '2026-06-04T12:00:05Z',
				},
			}),
		);
	const client = api();
	expect(
		await client.builds.start({
			parts: buildParts,
			output: { type: 'pdf' },
			idempotencyKey: 'job-request-1',
		}),
	).toMatchObject({ data: { job_id: jobId, status: 'not_started' } });
	expect(await client.builds.get({ jobId, jobToken })).toMatchObject({
		data: { job_id: jobId, status: 'completed' },
	});
	const [sent, polled] = fetch.mock.calls;
	expect(sent?.[0]).toBe('https://api.nutrient.io/build');
	expect(sent?.[1]?.method).toBe('POST');
	expect(sent?.[1]?.body).toBe(
		'{"parts":[{"file":{"url":"https://storage.example.com/invoice.pdf"}}],"output":{"type":"pdf"}}',
	);
	expect(new Headers(sent?.[1]?.headers).get('prefer')).toBe('respond-async');
	expect(new Headers(sent?.[1]?.headers).get('idempotency-key')).toBe(
		'job-request-1',
	);
	expect(polled?.[0]).toBe(
		'https://api.nutrient.io/async/jobs/01J00000000000000000000000',
	);
	expect(new Headers(polled?.[1]?.headers).get('x-async-job-token')).toBe(
		jobToken,
	);
	expect(new Headers(polled?.[1]?.headers).get('authorization')).toBe(
		'Bearer nutrient-test-credential',
	);
});

it('reads a Build result as PDF bytes and sends the scoped token', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('PDF bytes', {
			headers: { 'content-type': 'application/pdf' },
		}),
	);
	expect(await api().builds.download({ jobId, jobToken })).toMatchObject({
		contentType: 'application/pdf',
		contentBase64: 'UERGIGJ5dGVz',
	});
	const [url, init] = fetch.mock.calls[0]!;
	expect(url).toBe(
		'https://api.nutrient.io/async/jobs/01J00000000000000000000000/result',
	);
	expect(init?.method).toBe('GET');
	expect(new Headers(init?.headers).get('x-async-job-token')).toBe(jobToken);
});

it('submits the documented PDF translation form', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(response('translations.start'), { status: 202 }),
		);
	const result = await api().translations.start({
		file,
		data: { targetLanguage: 'fr' },
	});
	expect(result).toHaveProperty('id', '7KQ1798ESSE966BQNKQJXMQZHF');
	const [url, init] = fetch.mock.calls[0]!;
	expect(url).toBe('https://api.nutrient.io/processor/translate');
	expect(init?.method).toBe('POST');
	const form = init?.body as FormData;
	expect(form.get('data')).toBe('{"targetLanguage":"fr"}');
	const document = form.get('file') as File;
	expect(document.name).toBe('invoice.pdf');
	expect(await document.text()).toBe('%PDF-1.4\n%%EOF\n');
	expect(new Headers(init?.headers).get('prefer')).toBe('respond-async');
});

it('submits multiple files under repeated files[] parts and preserves the version header', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ id: 'batch_01J8Z3K7QF9YB0N2M5R6X4T8AB', status: 'queued' },
				{ status: 202 },
			),
		);
	const packets = [file, { ...file, filename: 'receipt.pdf' }];
	const result = await api().batches.start({
		operation: 'parse',
		instructions: { mode: 'text' },
		'files[]': packets,
	});
	expect(result).toHaveProperty('id', 'batch_01J8Z3K7QF9YB0N2M5R6X4T8AB');
	const [url, init] = fetch.mock.calls[0]!;
	expect(url).toBe('https://api.nutrient.io/extraction/batches');
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('x-nutrient-api-version')).toBe(
		'2026-05-25',
	);
	const form = init?.body as FormData;
	expect(form.get('operation')).toBe('parse');
	expect(form.get('instructions')).toBe('{"mode":"text"}');
	expect(form.getAll('files[]').map((part) => (part as File).name)).toEqual([
		'invoice.pdf',
		'receipt.pdf',
	]);
	await expect(
		api().batches.start({
			operation: 'parse',
			'files[]': Array(11).fill(file),
		}),
	).rejects.toThrow('Invalid input');
	expect(fetch).toHaveBeenCalledTimes(1);
});

it.each([
	[
		'/extraction/parse/async',
		(client: ReturnType<typeof api>) =>
			client.extraction.startParse({ file, instructions: { mode: 'text' } }),
		'{"mode":"text"}',
	],
	[
		'/extraction/extract/async',
		(client: ReturnType<typeof api>) =>
			client.extraction.startExtract({
				file,
				instructions: { schema: extractionSchema },
			}),
		'{"schema":{"type":"object","properties":{"invoice_number":{"type":"string"}}}}',
	],
	[
		'/extraction/split/async',
		(client: ReturnType<typeof api>) =>
			client.extraction.startSplit({
				file,
				instructions: { options: { output: 'json', boundaryThreshold: 0.8 } },
			}),
		'{"options":{"output":"json","boundaryThreshold":0.8}}',
	],
	[
		'/extraction/classify/async',
		(client: ReturnType<typeof api>) =>
			client.extraction.startClassify({
				file,
				instructions: {
					labels: [{ label: 'invoice' }, { label: 'purchase order' }],
				},
			}),
		'{"labels":[{"label":"invoice"},{"label":"purchase order"}]}',
	],
] as const)(
	'starts the stored run through %s',
	async (path, start, rawInstructions) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ id: runId, status: 'queued' }, { status: 202 }),
			);
		expect(await start(api())).toMatchObject({ id: runId, status: 'queued' });
		const [url, init] = fetch.mock.calls[0]!;
		expect(url).toBe(`https://api.nutrient.io${path}`);
		expect(init?.method).toBe('POST');
		const form = init?.body as FormData;
		expect((form.get('file') as File).name).toBe('invoice.pdf');
		expect(JSON.parse(String(form.get('instructions')))).toEqual(
			JSON.parse(rawInstructions),
		);
	},
);

it('rejects undeclared configuration keys before submitting a processor update', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const input = {
		processorId: 'proc_01J8Z3K7QF9YB0N2M5R6X4T8AB',
		name: 'Invoice numbers',
		internal: true,
	};
	await expect(api().processors.rename(input)).rejects.toThrow('Invalid input');
	expect(fetch).not.toHaveBeenCalled();
});

it('validates composed classify, extract, and redaction inputs without dropping variant fields', () => {
	const labels = [{ label: 'invoice' }, { label: 'purchase order' }];
	const classify = getNutrientInputSchema('extraction.classify');
	expect(classify.safeParse({ file, instructions: { labels } }).success).toBe(
		true,
	);
	expect(
		classify.safeParse({ instructions: { url: remotePdf, labels } }).success,
	).toBe(true);
	const extract = getNutrientInputSchema('extraction.extract');
	expect(
		extract.safeParse({
			instructions: { url: remotePdf, schema: extractionSchema },
		}).success,
	).toBe(true);
	expect(
		extract.safeParse({ file, instructions: { schema: extractionSchema } })
			.success,
	).toBe(true);
	const build = getNutrientInputSchema('builds.start');
	const common = { output: { type: 'pdf' } };
	const part = {
		file: { url: remotePdf },
		actions: [
			{
				type: 'createRedactions',
				strategy: 'text',
				strategyOptions: { text: 'Account number' },
			},
		],
	};
	expect(build.safeParse({ ...common, parts: [part] }).success).toBe(true);
});

it('downloads an HTML build only when the job expects HTML', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const html = () =>
		new Response('<!doctype html><html><body>Sample PDF text</body></html>', {
			headers: { 'content-type': 'text/html; charset=utf-8' },
		});
	fetch.mockResolvedValueOnce(html()).mockResolvedValueOnce(html());
	expect(
		await api().builds.download({ jobId, jobToken, expectHtml: true }),
	).toMatchObject({
		contentType: 'text/html',
	});
	expect(String(fetch.mock.calls[0]?.[0])).not.toContain('expectHtml');
	await expect(api().builds.download({ jobId, jobToken })).rejects.toThrow(
		'answered without a file',
	);
});

it('drops only the run’s public link and keeps customer schema properties intact', async () => {
	const instructions = {
		schema: { type: 'object', properties: { shareUrl: { type: 'string' } } },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected Nutrient request'))
		.mockResolvedValueOnce(
			Response.json({
				id: runId,
				shareUrl: 'https://example.com/public-share',
				instructions,
			}),
		);
	const result = await api().runs.get({ runId });
	expect(result).not.toHaveProperty('shareUrl');
	expect(result).toHaveProperty('instructions', instructions);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('rejects a multipart file handle in the JSON Build inputs', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	for (const id of ['builds.analyze', 'builds.start'] as const) {
		expect(
			getNutrientInputSchema(id).safeParse({
				parts: [{ file: 'https://storage.example.com/invoice.pdf' }],
			}).success,
		).toBe(false);
	}
	expect(fetch).not.toHaveBeenCalled();
});

it('uploads OCR input with the documented multipart parts', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('%PDF-1.4', {
			headers: {
				'content-type': 'application/pdf',
				'x-pspdfkit-request-cost': '2',
				'x-pspdfkit-remaining-credits': '41',
				'x-nutrient-request-cost-usd': '0.0015',
				'x-nutrient-balance-usd': '9.95',
			},
		}),
	);
	await expect(
		api().processor.ocr({ file, language: 'english' }),
	).resolves.toMatchObject({
		contentType: 'application/pdf',
		usage: {
			requestCostCredits: 2,
			remainingCredits: 41,
			requestCostUsd: 0.0015,
			balanceUsd: 9.95,
		},
	});
	const [url, init] = fetch.mock.calls[0]!;
	expect(url).toBe('https://api.nutrient.io/processor/ocr');
	expect(init?.method).toBe('POST');
	const form = init?.body as FormData;
	expect(form.get('file')).toMatchObject({
		name: 'invoice.pdf',
		type: 'application/pdf',
	});
	const data = form.get('data') as Blob;
	expect(data.type).toBe('application/json');
	expect(await data.text()).toBe('{"language":"english"}');
});

it.each([
	[
		404,
		{ status: 404, errorCode: 'run_not_found', errorMessage: 'Run not found.' },
		'Run not found. (run_not_found)',
	],
	[
		402,
		{
			status: 402,
			requestId: 'mock-request',
			errorMessage:
				'Insufficient credits. This request requires 2 credits, 0 remaining.',
		},
		'Insufficient credits. This request requires 2 credits, 0 remaining.',
	],
	[
		401,
		{
			error: {
				details: 'Unauthorized',
				requestId: 'mock-request',
				status: 401,
			},
		},
		'Unauthorized',
	],
	[
		503,
		{
			error: {
				reason: 'async_admission_disabled',
				description: 'Retry later.',
			},
		},
		'Retry later. (async_admission_disabled)',
	],
] as const)(
	'keeps Nutrient error %i reasons and codes',
	async (status, body, reason) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(body, { status }));
		const call =
			status === 503
				? api().builds.start({ parts: buildParts })
				: api().runs.get({ runId });
		await expect(call).rejects.toThrow(reason);
	},
);

it('accepts bare populate-template models and masks their echoed values', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				errorMessage: 'Invalid field value mock-customer-name',
			},
			{ status: 400 },
		),
	);
	await expect(
		api().processor.populateTemplate({
			document: { ...file, filename: 'invoice.docx' },
			model: { schema: { schema: { customer_name: 'mock-customer-name' } } },
		}),
	).rejects.toThrow('Invalid field value [REDACTED]');
});

it('keeps the parse validation code and JSON path from errorDetails', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				status: 400,
				requestId: 'req_err_001',
				errorMessage: 'The request is malformed',
				errorDetails: {
					source: 'request',
					code: 'invalid_request',
					failingPaths: [
						{
							path: '$.mode',
							details:
								"invalid mode: 'vlm'. Expected: text, structure, understand, agentic, auto",
						},
					],
				},
			},
			{ status: 400 },
		),
	);
	await expect(
		api().extraction.startParse({ file, instructions: { mode: 'text' } }),
	).rejects.toThrow(
		"Nutrient 400: The request is malformed (invalid_request) $.mode: invalid mode: 'vlm'. Expected: text, structure, understand, agentic, auto",
	);
});

it('keeps translation validation paths nested in error', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: {
					status: 400,
					details: 'The request is malformed',
					failingPaths: [
						{
							path: '$.targetLanguage',
							details: 'Unsupported target language',
						},
					],
				},
			},
			{ status: 400 },
		),
	);
	await expect(
		api().translations.start({ file, data: { targetLanguage: 'fr' } }),
	).rejects.toThrow(
		'Nutrient 400: The request is malformed $.targetLanguage: Unsupported target language',
	);
});

it('keeps the documented mixed-currency reason and the reported column path', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				status: 422,
				requestId: 'req_err_001',
				errorCode: 'mixed_currencies',
				errorMessage:
					'Cannot aggregate `/total` across mixed currencies (GBP, USD).',
				errorDetails: { source: 'run_query', code: 'mixed_currencies' },
			},
			{ status: 422 },
		),
	);
	await expect(
		api().runs.query({
			runIds: [runId],
			aggregates: [
				{
					name: 'invoice_total',
					op: 'sum',
					path: '/total',
					currencyPath: '/currency',
				},
			],
		}),
	).rejects.toThrow(
		'Cannot aggregate `/total` across mixed currencies (GBP, USD). (mixed_currencies)',
	);
});

it('rejects an unknown keyword in a nested extraction schema property', () => {
	const schema = getNutrientInputSchema('extraction.startExtract');
	expect(
		schema.safeParse({ file, instructions: { schema: extractionSchema } })
			.success,
	).toBe(true);
	expect(
		schema.safeParse({
			file,
			instructions: {
				schema: {
					type: 'object',
					properties: { total: { type: 'number', minimumm: 0 } },
				},
			},
		}).success,
	).toBe(false);
});

it('redacts an echoed PDF password from the JSON part of a multipart error', async () => {
	const password = 'mock-pdf-password';
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				errorMessage: `Could not open this PDF with password ${password}. Check the PDF password and try again.`,
				errorCode: 'invalid_password',
			},
			{ status: 400 },
		),
	);
	const error: unknown = await api()
		.processor.convertToPdf({ file, password })
		.catch((failure: unknown) => failure);
	expect(error).toHaveProperty(
		'message',
		'Nutrient 400: Could not open this PDF with password [REDACTED]. Check the PDF password and try again. (invalid_password)',
	);
	expect(JSON.stringify(error)).not.toContain(password);
	const form = fetch.mock.calls[0]?.[1]?.body as FormData;
	expect(await (form.get('data') as Blob).text()).toBe(
		JSON.stringify({ password }),
	);
});

it('uploads Markdown with its inline HTML, JSON options and named image assets', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('%PDF-1.7', {
			headers: { 'content-type': 'application/pdf' },
		}),
	);
	const markdown = '# Report\n![Logo](logo.png)';
	const html = '<main>{{content}}</main>';
	await expect(
		api().processor.markdownToPdf({
			markdown,
			html,
			css: 'h1 { color: black }',
			assetFiles: {
				'logo.png': { base64: 'iVBORw0KGgo=', contentType: 'image/png' },
			},
		}),
	).resolves.toMatchObject({ contentType: 'application/pdf' });
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://api.nutrient.io/processor/md_to_pdf',
	);
	const parts = fetch.mock.calls[0]?.[1]?.body as FormData;
	expect([...parts.keys()]).toEqual(['markdown', 'html', 'data', 'logo.png']);
	expect(parts.get('markdown')).toMatchObject({ type: 'text/markdown' });
	expect(await (parts.get('markdown') as Blob).text()).toBe(markdown);
	expect(parts.get('html')).toMatchObject({ type: 'text/html' });
	expect(await (parts.get('html') as Blob).text()).toBe(html);
	expect(parts.get('data')).toMatchObject({ type: 'application/json' });
	expect(parts.get('logo.png')).toMatchObject({
		name: 'logo.png',
		type: 'image/png',
	});
});

it('scrubs echoed Markdown and HTML parts and keeps the full reason', async () => {
	const markdown = '# Mock customer invoice';
	const html = '<main data-value="mock-private-template">{{content}}</main>';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				errorMessage: `Cannot render Markdown ${markdown} using template ${html}. Use a valid HTML template.`,
				errorCode: 'invalid_template',
			},
			{ status: 400 },
		),
	);
	await expect(
		api().processor.markdownToPdf({ markdown, html }),
	).rejects.toHaveProperty(
		'message',
		'Nutrient 400: Cannot render Markdown [REDACTED] using template [REDACTED]. Use a valid HTML template. (invalid_template)',
	);
});

it('preserves an enum path in a Nutrient usage error', async () => {
	const message = 'Usage for processor is not available on this plan.';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ errorMessage: message }, { status: 403 }),
		);
	await expect(
		api().account.getUsage({ product: 'processor' }),
	).rejects.toHaveProperty('message', `Nutrient 403: ${message}`);
});

it('keeps the vendor error when empty password and ordinary form fields are echoed', async () => {
	const message =
		'The PDF password is empty. Provide a valid document password.';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ errorMessage: message }, { status: 400 }),
		);
	await expect(
		api().processor.convertToPdf({ file, password: '' }),
	).rejects.toHaveProperty('message', `Nutrient 400: ${message}`);
	const data = (fetch.mock.calls[0]?.[1]?.body as FormData).get('data') as Blob;
	expect(JSON.parse(await data.text())).toEqual({ password: '' });

	fetch.mockResolvedValueOnce(
		Response.json(
			{ errorMessage: 'CSS is empty. Provide a stylesheet.' },
			{ status: 400 },
		),
	);
	await expect(
		api().processor.markdownToPdf({
			markdown: '# Test',
			html: '<main>{{content}}</main>',
			css: '',
		}),
	).rejects.toHaveProperty(
		'message',
		'Nutrient 400: CSS is empty. Provide a stylesheet.',
	);
});

it('keeps the API version the plugin sends in a Nutrient error', async () => {
	const message = 'API version 2026-05-25 is not enabled for this key.';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ errorMessage: message }, { status: 403 }),
		);
	await expect(
		api().extraction.startParse({ file, instructions: { mode: 'text' } }),
	).rejects.toHaveProperty('message', `Nutrient 403: ${message}`);
});
