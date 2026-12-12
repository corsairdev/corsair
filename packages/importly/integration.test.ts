import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { extractRetryAfterMs, makeImportlyRequest } from './client';
import { errorHandlers } from './error-handlers';
import { ImportlyEndpointOutputSchemas, importly } from './index';

/**
 * The live suite runs the cheap operations against the real Importly API. It
 * is skipped unless a key is supplied:
 *
 *     IMPORTLY_API_KEY=... pnpm --filter @corsair-dev/importly test
 *
 * One run makes about a dozen calls and costs well under a cent: balance,
 * basic metadata, a 5-item collection page and a captions-only transcript.
 * It never starts a download (`media.startImport`); that operation is covered
 * with a mocked fetch below.
 */
const apiKey = process.env.IMPORTLY_API_KEY;
const describeLive = apiKey ? describe : describe.skip;

/** The first YouTube video ever uploaded: short, stable, has manual captions. */
const VIDEO_URL = 'https://www.youtube.com/watch?v=jNQXAC9IVRw';
const PLAYLIST_URL =
	'https://www.youtube.com/playlist?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI';

const ALL_OPERATIONS = [
	'account.balance',
	'collection.get',
	'collection.start',
	'media.getImport',
	'media.startImport',
	'metadata.get',
	'metadata.getBasic',
	'metadata.start',
	'metadata.startBasic',
	'transcript.get',
	'transcript.start',
];

describe('Importly plugin wiring', () => {
	it('exposes every operation', () => {
		const plugin = importly();
		const paths = Object.entries(plugin.endpoints!).flatMap(([group, ops]) =>
			Object.keys(ops).map((op) => `${group}.${op}`),
		);
		expect(paths.sort()).toEqual(ALL_OPERATIONS);
	});

	it('declares an input schema, output schema and metadata for every operation', () => {
		const plugin = importly();
		for (const path of ALL_OPERATIONS) {
			expect(plugin.endpointSchemas).toHaveProperty([path, 'input']);
			expect(plugin.endpointSchemas).toHaveProperty([path, 'output']);
			expect(plugin.endpointMeta).toHaveProperty([path, 'description']);
		}
	});

	it('marks paid download and transcript jobs destructive, other job starts as writes, the rest as reads', () => {
		const plugin = importly();
		const byRisk = (risk: string) =>
			Object.entries(plugin.endpointMeta!)
				.filter(([, meta]) => meta.riskLevel === risk)
				.map(([path]) => path)
				.sort();
		// Downloads are billed by file size and speech-to-text per minute.
		const destructive = byRisk('destructive');
		expect(destructive).toEqual(['media.startImport', 'transcript.start']);
		const writes = byRisk('write');
		expect(writes).toEqual([
			'collection.start',
			'metadata.start',
			'metadata.startBasic',
		]);
		const reads = byRisk('read');
		expect(reads).toEqual(
			ALL_OPERATIONS.filter(
				(p) => !writes.includes(p) && !destructive.includes(p),
			),
		);
	});
});

describe('Importly keyBuilder and auth', () => {
	const keyCtx = (key: string) =>
		({
			authType: 'api_key',
			keys: { get_api_key: async () => key },
		}) as never;

	it('returns the explicit key from options', async () => {
		const plugin = importly({ key: 'explicit-test-key' });
		await expect(
			plugin.keyBuilder!(keyCtx('vault-key'), 'endpoint'),
		).resolves.toBe('explicit-test-key');
	});

	it('falls back to the keys manager when no explicit key is set', async () => {
		const plugin = importly();
		await expect(
			plugin.keyBuilder!(keyCtx('vault-key'), 'endpoint'),
		).resolves.toBe('vault-key');
	});

	it('throws AuthMissingError when no key can be resolved', async () => {
		const plugin = importly();
		await expect(plugin.keyBuilder!(keyCtx(''), 'endpoint')).rejects.toThrow(
			AuthMissingError,
		);
	});
});

describe('extractRetryAfterMs', () => {
	const makeResponse = (retryAfter?: string) =>
		({
			headers: new Headers(retryAfter ? { 'Retry-After': retryAfter } : {}),
		}) as Response;

	it('reads a delay given in seconds', () => {
		expect(extractRetryAfterMs(makeResponse('5'))).toBe(5000);
	});

	it('caps a long delay at 60s', () => {
		expect(extractRetryAfterMs(makeResponse('86400'))).toBe(60000);
	});

	it('reads a delay given as an HTTP date', () => {
		const result = extractRetryAfterMs(
			makeResponse(new Date(Date.now() + 10000).toUTCString()),
		);
		expect(result).toBeGreaterThan(0);
		expect(result).toBeLessThanOrEqual(60000);
	});

	it('returns undefined for an unparseable or missing header', () => {
		expect(extractRetryAfterMs(makeResponse('not-a-delay'))).toBeUndefined();
		expect(extractRetryAfterMs(makeResponse())).toBeUndefined();
	});
});

describe('error handlers', () => {
	const apiError = (status: number, code?: string) =>
		new ApiError(
			{ method: 'GET', url: 'https://api.importly.io/balance' },
			{
				url: 'https://api.importly.io/balance',
				ok: false,
				status,
				statusText: 'error',
				body: code
					? { success: false, error: 'm', code, documentationUrl: 'https://x' }
					: undefined,
			},
			'failed',
			{ retryAfter: 2000 },
		);

	it('retries rate limits and honours Retry-After', async () => {
		const error = apiError(429, 'RATE_LIMITED');
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
		const strategy = await errorHandlers.RATE_LIMIT_ERROR.handler(error);
		expect(strategy.maxRetries).toBe(5);
		expect(strategy.headersRetryAfterMs).toBe(2000);
	});

	it('never retries auth, balance, not-found or bad-request failures', async () => {
		const cases = [
			[errorHandlers.AUTH_ERROR, apiError(401, 'UNAUTHORIZED')],
			[errorHandlers.PERMISSION_ERROR, apiError(402, 'INSUFFICIENT_BALANCE')],
			[errorHandlers.NOT_FOUND_ERROR, apiError(404, 'NOT_FOUND')],
			[errorHandlers.BAD_REQUEST_ERROR, apiError(400, 'INVALID_URL')],
		] as const;
		for (const [handler, error] of cases) {
			expect(handler.match(error)).toBe(true);
			await expect(handler.handler()).resolves.toEqual({ maxRetries: 0 });
		}
	});

	it('retries server errors', async () => {
		const error = apiError(503, 'INTERNAL_ERROR');
		const context = (operation: string, input: Record<string, unknown>) => ({
			pluginId: 'importly',
			operation,
			input,
			originalError: error,
		});
		expect(errorHandlers.SERVER_ERROR.match(error)).toBe(true);
		expect(
			(
				await errorHandlers.SERVER_ERROR.handler(
					error,
					context('transcript.get', {}),
				)
			).maxRetries,
		).toBe(3);
		// A job start may already have landed (and been billed): only an
		// idempotency key makes repeating it safe.
		expect(
			(
				await errorHandlers.SERVER_ERROR.handler(
					error,
					context('media.startImport', { url: 'https://example.com/v' }),
				)
			).maxRetries,
		).toBe(0);
		expect(
			(
				await errorHandlers.NETWORK_ERROR.handler(
					error,
					context('transcript.start', { url: 'https://example.com/v' }),
				)
			).maxRetries,
		).toBe(0);
		expect(
			(
				await errorHandlers.TIMEOUT_ERROR.handler(
					error,
					context('media.startImport', { idempotencyKey: 'job-1' }),
				)
			).maxRetries,
		).toBe(2);
	});

	it('does not classify a rate limit as an auth failure', () => {
		expect(errorHandlers.AUTH_ERROR.match(apiError(429, 'RATE_LIMITED'))).toBe(
			false,
		);
	});

	it('routes request timeouts to the timeout handler', () => {
		const timeout = new Error('The operation was aborted due to timeout');
		timeout.name = 'TimeoutError';
		expect(errorHandlers.TIMEOUT_ERROR.match(timeout)).toBe(true);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(timeout)).toBe(false);
	});

	it('falls through to DEFAULT for anything unrecognised', () => {
		expect(errorHandlers.DEFAULT.match()).toBe(true);
	});
});

/** Replaces fetch with a canned JSON response and records what was sent. */
function mockFetch(
	status: number,
	body: unknown,
	headers: Record<string, string> = {},
) {
	const spy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json', ...headers },
		}),
	);
	return spy;
}

describe('request building (mocked fetch)', () => {
	const ctx = () =>
		({
			key: 'test-key',
			$getAccountId: async () => 'test-account-id',
		}) as never;

	afterEach(() => {
		jest.restoreAllMocks();
	});

	it('sends a bearer token and unwraps the { success, data } envelope', async () => {
		const spy = mockFetch(200, {
			success: true,
			data: { balance: 2.05, currency: 'USD' },
		});
		const result = await importly().endpoints!.account.balance(ctx(), {});
		expect(result).toEqual({ balance: 2.05, currency: 'USD' });
		const [url, init] = spy.mock.calls[0] ?? [];
		expect(String(url)).toBe('https://api.importly.io/balance');
		expect(init?.method).toBe('GET');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer test-key',
		);
	});

	it('media.startImport posts the options, with the idempotency key as a header', async () => {
		const spy = mockFetch(200, {
			success: true,
			data: {
				jobId: 'a824760e-ece1-4415-8838-ce2a7785ea6b',
				status: 'queued',
				message:
					"Media import has been queued. You will receive a webhook when it's complete.",
			},
		});
		const result = await importly().endpoints!.media.startImport(ctx(), {
			url: VIDEO_URL,
			includeVideo: false,
			audioFormat: 'original',
			maxCostDollars: 0.05,
			idempotencyKey: 'key-1',
		});
		expect(result.jobId).toBe('a824760e-ece1-4415-8838-ce2a7785ea6b');
		const [url, init] = spy.mock.calls[0] ?? [];
		expect(String(url)).toBe('https://api.importly.io/import');
		expect(init?.method).toBe('POST');
		expect(new Headers(init?.headers).get('idempotency-key')).toBe('key-1');
		expect(JSON.parse(String(init?.body))).toEqual({
			url: VIDEO_URL,
			includeVideo: false,
			audioFormat: 'original',
			maxCostDollars: 0.05,
		});
	});

	it('get operations send the job id as the id query parameter', async () => {
		const spy = mockFetch(200, {
			success: true,
			data: { jobId: 'job-1', status: 'running' },
		});
		const result = await importly().endpoints!.collection.get(ctx(), {
			jobId: 'job-1',
		});
		expect(result.status).toBe('running');
		expect(String(spy.mock.calls[0]?.[0])).toBe(
			'https://api.importly.io/collection/status?id=job-1',
		);
	});

	it('rejects invalid input before any request is made', async () => {
		const spy = mockFetch(200, { success: true, data: {} });
		await expect(
			importly().endpoints!.media.startImport(ctx(), { url: 'not-a-url' }),
		).rejects.toThrow();
		expect(spy).not.toHaveBeenCalled();
	});

	it('surfaces an error payload as an ApiError with the documented message and status', async () => {
		mockFetch(
			402,
			{
				success: false,
				error: 'Insufficient balance for /import: this needs at least $0.01.',
				code: 'INSUFFICIENT_BALANCE',
				documentationUrl:
					'https://www.importly.io/docs/errors/insufficient-credits',
			},
			{ 'retry-after': '3' },
		);
		const error = await importly()
			.endpoints!.media.startImport(ctx(), { url: VIDEO_URL })
			.catch(
				// unknown: catch/error boundary accepts any thrown value
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(402);
		expect((error as ApiError).message).toContain('Insufficient balance');
		expect(errorHandlers.PERMISSION_ERROR.match(error as Error)).toBe(true);
	});

	it('carries Retry-After from a 429 so the rate-limit handler can honour it', async () => {
		mockFetch(
			429,
			{ success: false, error: 'Too many requests.', code: 'RATE_LIMITED' },
			{ 'retry-after': '7' },
		);
		const error = await makeImportlyRequest('balance', 'k').catch(
			// unknown: catch/error boundary accepts any thrown value
			(caught: unknown) => caught,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).retryAfter).toBe(7000);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error as Error)).toBe(true);
	});

	it('never leaks the API key into a thrown error', async () => {
		const secret = 'imp_secret_key_for_testing';
		mockFetch(401, {
			success: false,
			error: `Invalid API key ${secret}`,
			code: 'UNAUTHORIZED',
		});
		const error = await makeImportlyRequest('balance', secret).catch(
			// unknown: catch/error boundary accepts any thrown value
			(caught: unknown) => caught,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(401);
		expect(JSON.stringify(error)).not.toContain(secret);
	});
});

describeLive('Importly live API', () => {
	const ctx = () =>
		({
			key: apiKey,
			$getAccountId: async () => 'test-account-id',
		}) as never;

	const plugin = importly();

	/** Polls a status operation until the job is `completed` or `failed`. */
	async function poll<T extends { status: string }>(
		read: () => Promise<T>,
	): Promise<T> {
		for (let attempt = 0; attempt < 20; attempt++) {
			const job = await read();
			if (job.status === 'completed' || job.status === 'failed') return job;
			await new Promise((resolve) => setTimeout(resolve, 1500));
		}
		throw new Error('Importly job did not finish in time');
	}

	it('1. account.balance returns the remaining credit', async () => {
		const result = await plugin.endpoints!.account.balance(ctx(), {});
		ImportlyEndpointOutputSchemas.accountBalance.parse(result);
		expect(result.currency).toBe('USD');
		expect(result.balance).toBeGreaterThanOrEqual(0);
	});

	it('2. metadata.startBasic then getBasic returns title, duration and thumbnail', async () => {
		const started = await plugin.endpoints!.metadata.startBasic(ctx(), {
			url: VIDEO_URL,
		});
		ImportlyEndpointOutputSchemas.metadataStartBasic.parse(started);
		expect(started.jobId).toBeTruthy();

		const job = await poll(() =>
			plugin.endpoints!.metadata.getBasic(ctx(), { jobId: started.jobId }),
		);
		ImportlyEndpointOutputSchemas.metadataGetBasic.parse(job);
		expect(job.status).toBe('completed');
		expect(job.result?.title).toBe('Me at the zoo');
		expect(job.result?.duration).toBe(19);
	});

	it('3. collection.start then get lists a page of playlist items and honours limit', async () => {
		const started = await plugin.endpoints!.collection.start(ctx(), {
			url: PLAYLIST_URL,
			limit: 5,
		});
		expect(started.jobId).toBeTruthy();

		const job = await poll(() =>
			plugin.endpoints!.collection.get(ctx(), { jobId: started.jobId }),
		);
		ImportlyEndpointOutputSchemas.collectionGet.parse(job);
		expect(job.status).toBe('completed');
		const items = job.result?.items ?? [];
		expect(items.length).toBeGreaterThan(0);
		expect(items.length).toBeLessThanOrEqual(5);
		for (const item of items) {
			expect(item.url).toMatch(/^https?:\/\//);
			expect(item.id).toBeTruthy();
		}
		expect(job.result?.nextCursor).toBeTruthy();
	});

	it('4. transcript.start with wait returns captions, and transcript.get reads the same job', async () => {
		const started = await plugin.endpoints!.transcript.start(ctx(), {
			url: VIDEO_URL,
			mode: 'captions',
			wait: true,
		});
		ImportlyEndpointOutputSchemas.transcriptStart.parse(started);
		const finished = await poll(() =>
			plugin.endpoints!.transcript.get(ctx(), { jobId: started.jobId }),
		);
		expect(finished.status).toBe('completed');
		expect(finished.result?.source).toBe('platform_captions');
		expect(finished.result?.text).toContain('elephants');
		expect(finished.result?.data.segments.length).toBeGreaterThan(0);
	});

	it('5. transcript.get reports an unknown job as a 404', async () => {
		await expect(
			plugin.endpoints!.transcript.get(ctx(), {
				jobId: '00000000-0000-4000-8000-000000000000',
			}),
		).rejects.toMatchObject({ status: 404 });
	});

	it('6. a private address is rejected as a 400 without starting a job', async () => {
		await expect(
			plugin.endpoints!.metadata.startBasic(ctx(), {
				url: 'http://localhost/video',
			}),
		).rejects.toMatchObject({ status: 400 });
	});
});
