import { ApiError } from 'corsair/http';
import { ZodError } from 'zod';
import { IpinfoAPIError, IpinfoNetworkError } from './client';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';

type HandlerName = keyof typeof errorHandlers;

function classify(error: Error): HandlerName {
	const name = (Object.keys(errorHandlers) as HandlerName[]).find((key) =>
		errorHandlers[key].match(error),
	);
	if (!name) throw new Error('DEFAULT should always match');
	return name;
}

async function strategy(error: Error) {
	return errorHandlers[classify(error)].handler(error);
}

describe('IPinfo error handlers', () => {
	it('does not retry exhausted monthly quota 429 or 402 responses', async () => {
		const quota429 = new IpinfoAPIError(
			'IPinfo 429: Rate limit exceeded: Upgrade to increase your usage limits',
			{
				status: 429,
				title: 'Rate limit exceeded',
				detail:
					'Upgrade to increase your usage limits at https://ipinfo.io/pricing',
				method: 'GET',
				readOnly: true,
			},
		);
		expect(classify(quota429)).toBe('QUOTA_ERROR');
		expect(await strategy(quota429)).toEqual({ maxRetries: 0 });

		const quota402 = new IpinfoAPIError('IPinfo 402: Payment required', {
			status: 402,
			method: 'GET',
			readOnly: true,
		});
		expect(classify(quota402)).toBe('QUOTA_ERROR');
		expect(await strategy(quota402)).toEqual({ maxRetries: 0 });
	});

	it('retries transient 429 rate limits with Retry-After or backoff', async () => {
		const transient = new IpinfoAPIError('IPinfo 429: Too many requests', {
			status: 429,
			title: 'Too Many Requests',
			detail: 'Please slow down',
			retryAfter: 2500,
			method: 'GET',
			readOnly: true,
		});
		expect(classify(transient)).toBe('RATE_LIMIT_ERROR');
		expect(await strategy(transient)).toEqual({
			maxRetries: 3,
			headersRetryAfterMs: 2500,
			retryStrategy: 'exponential_backoff',
		});
	});

	it('classifies 403 and 401 plan restrictions as PLAN_ERROR without retrying', async () => {
		const plan403 = new IpinfoAPIError(
			'IPinfo 403: Token does not have access to this API.',
			{
				status: 403,
				detail: 'Token does not have access to this API.',
				method: 'GET',
				readOnly: true,
			},
		);
		expect(classify(plan403)).toBe('PLAN_ERROR');
		expect(await strategy(plan403)).toEqual({ maxRetries: 0 });

		const plan401 = new IpinfoAPIError(
			'IPinfo 401: Token does not have access to this API',
			{
				status: 401,
				detail: 'Token does not have access to this API',
				method: 'GET',
				readOnly: true,
			},
		);
		expect(classify(plan401)).toBe('PLAN_ERROR');
		expect(await strategy(plan401)).toEqual({ maxRetries: 0 });
	});

	it('classifies 401, 403 Unknown token, and 400 Invalid API token as AUTH_ERROR', async () => {
		const cases = [
			new IpinfoAPIError('IPinfo 401: Unauthorized', { status: 401 }),
			new IpinfoAPIError('IPinfo 403: Unknown token', {
				status: 403,
				title: 'Unknown token',
			}),
			new IpinfoAPIError('IPinfo 400: Invalid API token', {
				status: 400,
				detail: 'Invalid API token',
			}),
		];

		for (const error of cases) {
			expect(classify(error)).toBe('AUTH_ERROR');
			expect(await strategy(error)).toEqual({ maxRetries: 0 });
		}
	});

	it('classifies 404 as NOT_FOUND_ERROR without retrying', async () => {
		const notFound = new IpinfoAPIError('IPinfo 404: Wrong ip', {
			status: 404,
			title: 'Wrong ip',
		});
		expect(classify(notFound)).toBe('NOT_FOUND_ERROR');
		expect(await strategy(notFound)).toEqual({ maxRetries: 0 });
	});

	it('classifies 400, 422, and ZodError as VALIDATION_ERROR without retrying', async () => {
		const cases = [
			new IpinfoAPIError('IPinfo 400: Bad request', {
				status: 400,
				detail: 'Please provide a valid IP address',
			}),
			new IpinfoAPIError('IPinfo 422: Unprocessable', { status: 422 }),
			new ZodError([]),
		];
		for (const error of cases) {
			expect(classify(error)).toBe('VALIDATION_ERROR');
			expect(await strategy(error)).toEqual({ maxRetries: 0 });
		}
	});

	it.each([408, 500, 502, 503])(
		'retries read-only %i server errors with backoff',
		async (status) => {
			const error = new IpinfoAPIError(`IPinfo ${status}: failed`, {
				status,
				method: 'GET',
				readOnly: true,
			});
			expect(classify(error)).toBe('SERVER_ERROR');
			expect(await strategy(error)).toEqual({
				maxRetries: 2,
				retryStrategy: 'exponential_backoff',
			});
		},
	);

	it('retries read-only network errors and timeouts with backoff', async () => {
		const netError = new IpinfoNetworkError('fetch failed', {
			cause: new TypeError('fetch failed'),
			method: 'GET',
			readOnly: true,
		});
		expect(classify(netError)).toBe('NETWORK_ERROR');
		expect(await strategy(netError)).toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});
	});

	it('never replays non-read-only 5xx or transport errors', async () => {
		const write500 = new IpinfoAPIError('IPinfo 500: error', {
			status: 500,
			method: 'POST',
			readOnly: false,
		});
		expect(classify(write500)).toBe('DEFAULT');
		expect(await strategy(write500)).toEqual({ maxRetries: 0 });

		const writeNet = new IpinfoNetworkError('fetch failed', {
			method: 'POST',
			readOnly: false,
		});
		expect(classify(writeNet)).toBe('DEFAULT');
		expect(await strategy(writeNet)).toEqual({ maxRetries: 0 });
	});

	it('keeps HTTP failures a core ApiError', () => {
		const error = new IpinfoAPIError('IPinfo 429: Too many requests', {
			status: 429,
			retryAfter: 1000,
		});
		expect(error).toBeInstanceOf(ApiError);
		expect(error.name).toBe('ApiError');
		expect(error.isRateLimitError()).toBe(true);
		expect(error.retryAfter).toBe(1000);
	});

	it('falls back to DEFAULT for unrecognized errors', async () => {
		const error = new Error('unexpected');
		expect(classify(error)).toBe('DEFAULT');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});
});

describe('mergeErrorHandlers', () => {
	it('places caller matchers ahead of builtins and keeps DEFAULT last', async () => {
		const merged = mergeErrorHandlers(errorHandlers, {
			CUSTOM_404: {
				match: (error) =>
					error instanceof IpinfoAPIError && error.status === 404,
				handler: async () => ({ maxRetries: 1 }),
			},
		});

		const keys = Object.keys(merged);
		expect(keys[0]).toBe('CUSTOM_404');
		expect(keys[keys.length - 1]).toBe('DEFAULT');

		const custom404 = new IpinfoAPIError('IPinfo 404', { status: 404 });
		const errorContext = {
			pluginId: 'ipinfo',
			operation: 'ip.lookup',
			input: {},
			originalError: custom404,
		};
		const firstMatch = keys.find((key) =>
			merged[key]?.match(custom404, errorContext),
		);
		expect(firstMatch).toBe('CUSTOM_404');
	});

	it('keeps a caller handler that shares a built-in name', async () => {
		const merged = mergeErrorHandlers(errorHandlers, {
			SERVER_ERROR: {
				match: (error) =>
					error instanceof IpinfoAPIError && error.status >= 500,
				handler: async () => ({ maxRetries: 0 }),
			},
		});

		const keys = Object.keys(merged);
		expect(keys[0]).toBe('SERVER_ERROR');
		expect(keys.filter((key) => key === 'SERVER_ERROR')).toHaveLength(1);
		expect(keys[keys.length - 1]).toBe('DEFAULT');

		const error503 = new IpinfoAPIError('IPinfo 503: unavailable', {
			status: 503,
			readOnly: true,
		});
		const result = await merged.SERVER_ERROR?.handler(error503, {
			pluginId: 'ipinfo',
			operation: 'ip.lookup',
			input: {},
			originalError: error503,
		});
		expect(result).toEqual({ maxRetries: 0 });
	});

	it('lets a caller override DEFAULT while keeping it last', async () => {
		const merged = mergeErrorHandlers(errorHandlers, {
			DEFAULT: {
				match: () => true,
				handler: async () => ({ maxRetries: 1 }),
			},
		});

		const keys = Object.keys(merged);
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		const sampleError = new Error('x');
		const result = await merged.DEFAULT?.handler(sampleError, {
			pluginId: 'ipinfo',
			operation: 'ip.lookup',
			input: {},
			originalError: sampleError,
		});
		expect(result).toEqual({ maxRetries: 1 });
	});
});
