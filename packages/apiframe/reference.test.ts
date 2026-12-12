import { createCorsair } from 'corsair/core';
import { resolveFileInput } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import cases from './fixtures.json';
import { apiframe, apiframeEndpointSchemas } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

const key = 'unit-apiframe-api';
const api = () => createCorsair({ plugins: [apiframe({ key })] }).apiframe.api;
const jobId = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890';
const accepted = { jobId, status: 'QUEUED' };
const input = {
	model: 'nano-banana' as const,
	prompt: 'A mountain landscape at dawn',
};

it.each(cases.filter((row) => !row.multipart))(
	'uses the published $method for $name',
	async (row) => {
		const [group, verb] = row.name.split('.');
		const bound = api() as unknown as Record<
			string,
			Record<string, (args: unknown) => Promise<unknown>>
		>;
		const run = bound[group!]?.[verb!];
		expect(run).toBeDefined();
		const response = row.response;
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				response === null
					? new Response(null, { status: row.status })
					: Response.json(response, { status: row.status }),
			);
		expect(await run!(row.args)).toEqual(
			response ?? { ok: true, status: row.status },
		);
		const [url, options] = jest.mocked(fetch).mock.lastCall!;
		expect(String(url)).toBe(row.url);
		expect(options?.method).toBe(row.method);
		expect(new Headers(options?.headers).get('x-api-key')).toBe(key);
		expect(options?.redirect).toBe('manual');
		if (row.args.body === undefined) expect(options?.body).toBeUndefined();
		else expect(JSON.parse(String(options?.body))).toEqual(row.args.body);
		expect(
			apiframeEndpointSchemas[
				row.name as keyof typeof apiframeEndpointSchemas
			].output.safeParse(response ?? { ok: true, status: row.status }).success,
		).toBe(true);
	},
);

it('queues the documented JSON generation and sends the caller’s idempotency key', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(accepted, { status: 202 }));
	expect(
		await api().images.generate({
			body: input,
			'Idempotency-Key': 'render-mountain-dawn',
		}),
	).toEqual(accepted);
	const [url, options] = jest.mocked(fetch).mock.lastCall!;
	expect(String(url)).toBe('https://api.apiframe.ai/v2/images/generate');
	expect(options?.method).toBe('POST');
	expect(new Headers(options?.headers).get('idempotency-key')).toBe(
		'render-mountain-dawn',
	);
	expect(JSON.parse(String(options?.body))).toEqual(input);
});

it('passes the cursor from one job page to the next', async () => {
	const page = { jobs: [], hasMore: true, nextCursor: 'cursor-second-page' };
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(page))
		.mockResolvedValueOnce(
			Response.json({ jobs: [], hasMore: false, nextCursor: null }),
		);
	const first = await api().jobs.list({ limit: 20 });
	expect(first).toEqual(page);
	await api().jobs.list({
		limit: 20,
		cursor: 'nextCursor' in first ? (first.nextCursor ?? undefined) : undefined,
	});
	expect(String(jest.mocked(fetch).mock.lastCall?.[0])).toBe(
		'https://api.apiframe.ai/v2/jobs?limit=20&cursor=cursor-second-page',
	);
});

it('uploads a file under the exact file field', async () => {
	const answer = {
		id: jobId,
		url: 'https://cdn2.apiframe.ai/uploads/mountain.png',
		kind: 'image',
		contentType: 'image/png',
		byteSize: 8,
		expiresAt: '2027-01-15T12:00:00Z',
	};
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(answer, { status: 201 }));
	expect(
		await api().uploads.create({
			file: {
				base64: 'iVBORw0KGgo=',
				filename: 'mountain.png',
				contentType: 'image/png',
			},
		}),
	).toEqual(answer);
	const [url, options] = jest.mocked(fetch).mock.lastCall!;
	expect(String(url)).toBe('https://api.apiframe.ai/v2/uploads');
	expect(options?.method).toBe('POST');
	expect(new Headers(options?.headers).has('content-type')).toBe(false);
	const form = options?.body as FormData;
	expect(form.get('file')).toMatchObject({
		name: 'mountain.png',
		size: 8,
		type: 'image/png',
	});
});

it('sends training images as repeat parts and joins event options according to the SDK', async () => {
	const images = Array.from({ length: 15 }, (_, index) => ({
		base64: 'iVBORw0KGgo=',
		filename: `subject-${index}.png`,
		contentType: 'image/png',
	}));
	const response = { id: jobId, status: 'QUEUED', imageCount: 15 };
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(response, { status: 202 }));
	expect(
		await api().loras.train({
			name: 'Mountain portrait',
			images,
			webhookEvents: ['completed', 'failed'],
		}),
	).toEqual(response);
	const [url, options] = jest.mocked(fetch).mock.lastCall!;
	expect(String(url)).toBe('https://api.apiframe.ai/v2/loras');
	expect(options?.method).toBe('POST');
	const form = options?.body as FormData;
	expect(form.get('name')).toBe('Mountain portrait');
	expect(form.get('webhookEvents')).toBe('completed,failed');
	expect(form.getAll('images')).toHaveLength(15);
	expect(form.getAll('images')[14]).toMatchObject({ name: 'subject-14.png' });
});

it('preserves the documented insufficient-credit fields and skips retries', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json(
			{
				error: 'Insufficient credits',
				creditsRequired: 5,
				creditsAvailable: 2,
			},
			{ status: 402 },
		),
	);
	await expect(api().images.generate({ body: input })).rejects.toMatchObject({
		status: 402,
		message:
			'Apiframe HTTP 402: creditsRequired=5 creditsAvailable=2 Insufficient credits',
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it.each(['', '-'])(
	'preserves a vendor error with empty or punctuation-only optional text (%p)',
	async (negative_prompt) => {
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				Response.json(
					{ error: 'Validation failed', details: [] },
					{ status: 400 },
				),
			);
		await expect(
			api().videos.generate({
				body: {
					model: 'kling-2.1',
					prompt: 'A mountain landscape at dawn',
					klingParams: { negative_prompt },
				},
			}),
		).rejects.toMatchObject({
			status: 400,
			message: 'Apiframe HTTP 400: Validation failed',
		});
	},
);

it('rejects a request model outside the supported catalog and nested typos before fetch', async () => {
	const unsafe = {
		model: 'midjourney',
		prompt: 'A mountain',
	} as unknown as typeof input;
	await expect(api().images.generate({ body: unsafe })).rejects.toThrow(
		/input/i,
	);
	const nested = { ...input, nanoBananaParams: { typo: true } };
	await expect(
		api().images.generate({ body: nested as unknown as typeof input }),
	).rejects.toThrow(/input/i);
	expect(fetch).not.toHaveBeenCalled();
});

it('prefers the stored key when present and falls back to the default option otherwise', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'apiframe', 'default');
		const app = createCorsair({
			plugins: [apiframe({ key })],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.keys.apiframe.issue_new_dek();
		await app.apiframe.keys.issue_new_dek();
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(Response.json({ team: {}, user: {} }))
			.mockResolvedValueOnce(Response.json({ team: {}, user: {} }));
		await app.apiframe.api.account.get({});
		expect(
			new Headers(jest.mocked(fetch).mock.lastCall?.[1]?.headers).get(
				'x-api-key',
			),
		).toBe(key);
		await app.apiframe.keys.set_api_key('unit-stored-apiframe');
		await app.apiframe.api.account.get({});
		expect(
			new Headers(jest.mocked(fetch).mock.lastCall?.[1]?.headers).get(
				'x-api-key',
			),
		).toBe('unit-stored-apiframe');
	} finally {
		db.cleanup();
	}
});

it('redacts numeric and punctuation-only secrets from vendor text and numeric echoes', () => {
	const scrub = errorRedactor(['87654'], {
		options: { PIN: 63214, password: '!?%', limit: 42 },
	});
	expect(scrub('87654 63214 !?% %21%3F%25 42')).toBe(
		'[REDACTED] [REDACTED] [REDACTED] [REDACTED] 42',
	);
	expect(scrub('echo=' + encodeURIComponent('!?%'))).toBe('echo=[REDACTED]');
	expect(cleanVendorOutput({ result: 87654, count: 42 }, ['87654'])).toEqual({
		result: '[REDACTED]',
		count: 42,
	});
});

it('rejects missing files or directions before submitting a Flux Fill job', async () => {
	const fluxFillParams = {
		image: 'https://example.com/source.png',
		prompt: 'Extend the trees',
	};
	await expect(
		api().images.edit({
			body: {
				model: 'flux-fill-pro',
				fluxFillParams: { ...fluxFillParams, mode: 'inpaint' },
			},
		}),
	).rejects.toThrow('needs a mask');
	await expect(
		api().images.edit({
			body: {
				model: 'flux-fill-pro',
				fluxFillParams: { ...fluxFillParams, mode: 'outpaint' },
			},
		}),
	).rejects.toThrow('needs a direction');
	expect(fetch).not.toHaveBeenCalled();
});

it('keeps sanitized validation paths and private prompt echoes out of errors', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json(
			{
				error: 'Invalid parameters',
				details: {
					'nanoBananaParams.prompt': [
						'Unsupported text: A mountain landscape at dawn',
					],
				},
			},
			{ status: 422 },
		),
	);
	await expect(api().images.generate({ body: input })).rejects.toMatchObject({
		status: 422,
		message: expect.stringContaining(
			'nanoBananaParams.prompt: Unsupported text: [REDACTED]',
		),
	});
});

jest.mock('corsair/http', () => {
	const http =
		jest.requireActual<typeof import('corsair/http')>('corsair/http');
	return { ...http, resolveFileInput: jest.fn(http.resolveFileInput) };
});

it('preserves ordinary media links and downloads signed media without exposing its URL', async () => {
	const signedUrl =
		'https://cdn2.apiframe.ai/images/private.png?signature=mock-only';
	const publicUrl = 'https://cdn2.apiframe.ai/images/212-555-0123.png';
	const body = {
		id: jobId,
		status: 'COMPLETED',
		result: { images: [signedUrl, publicUrl] },
	};
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(body))
		.mockResolvedValueOnce(Response.json(body));
	const bytes = Buffer.alloc(800_000, 7);
	jest.mocked(resolveFileInput).mockResolvedValueOnce({
		bytes,
		contentType: 'image/png',
		filename: 'image.png',
		file: new File([bytes], 'image.png'),
	});
	await expect(api().jobs.get({ id: jobId })).resolves.toMatchObject({
		result: { images: [null, publicUrl] },
	});
	await expect(
		api().jobs.download({ id: jobId, resultPath: ['images', 0] }),
	).resolves.toMatchObject({
		contentType: 'image/png',
		byteLength: 800_000,
		contentBase64: bytes.toString('base64'),
	});
	expect(resolveFileInput).toHaveBeenCalledWith(
		{ url: signedUrl },
		{ maxBytes: 50 * 1024 * 1024 },
	);
});

it('preserves query credential redaction when a submitted field matches the parameter name', () => {
	const ambiguous = errorRedactor([], { description: 'token' });
	expect(ambiguous('See https://example.com/?token=secret-value')).toBe(
		'See https://example.com/?[REDACTED]=[REDACTED]',
	);
	const encoded = errorRedactor(['!?%'], {});
	expect(encoded('Reflected %21%3f%25')).toBe('Reflected [REDACTED]');
});
