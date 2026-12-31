import { ApiError } from 'corsair/http';
import { isQuotaExceeded, quotaExceededOf } from './client';
import { errorHandlers, MAX_RETRY_WAIT_MS } from './error-handlers';
import { problem } from './fixtures';

// `unknown` because an error body is whatever the API sent.
function apiError(
	status: number,
	body: unknown,
	retryAfter?: number,
): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/v1/jobs' },
		{
			url: 'https://api.thejobsapi.com/v1/jobs',
			ok: false,
			status,
			statusText: 'error',
			body,
		},
		`HTTP ${status}`,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

/** The handler core would pick: the first named match, else DEFAULT. */
function pick(error: Error): string {
	const name = Object.keys(errorHandlers).find(
		(key) =>
			key !== 'DEFAULT' &&
			errorHandlers[key as keyof typeof errorHandlers].match(error),
	);
	return name ?? 'DEFAULT';
}

async function strategy(error: Error) {
	const name = pick(error) as keyof typeof errorHandlers;
	return await errorHandlers[name].handler(error);
}

describe('The Jobs API error handlers', () => {
	it('does not retry a 429 that reports a used-up allowance', async () => {
		for (const kind of ['job', 'request', 'company']) {
			const error = apiError(
				429,
				problem(429, 'Too Many Requests', 'Allowance used up.', {
					quota_exceeded: kind,
				}),
				5000,
			);
			expect(isQuotaExceeded(error)).toBe(true);
			expect(pick(error)).toBe('QUOTA_EXCEEDED_ERROR');
			await expect(strategy(error)).resolves.toEqual({ maxRetries: 0 });
		}
	});

	it('retries a rate-limit 429 after Retry-After', async () => {
		const error = apiError(
			429,
			problem(429, 'Too Many Requests', 'Slow down.'),
			2000,
		);
		expect(isQuotaExceeded(error)).toBe(false);
		expect(pick(error)).toBe('RATE_LIMIT_ERROR');
		await expect(strategy(error)).resolves.toEqual({
			maxRetries: 3,
			headersRetryAfterMs: 2000,
		});
	});

	it('waits one second on a rate-limit 429 with no Retry-After', async () => {
		await expect(strategy(apiError(429, undefined))).resolves.toEqual({
			maxRetries: 3,
			headersRetryAfterMs: 1000,
		});
		// A zero wait would fall through to core's own default delay.
		await expect(strategy(apiError(429, undefined, 0))).resolves.toEqual({
			maxRetries: 3,
			headersRetryAfterMs: 1,
		});
	});

	it('returns a rate limit to the caller when the wait is too long to sleep through', async () => {
		await expect(
			strategy(apiError(429, undefined, MAX_RETRY_WAIT_MS + 1)),
		).resolves.toEqual({ maxRetries: 0 });
		await expect(
			strategy(apiError(503, undefined, MAX_RETRY_WAIT_MS + 1)),
		).resolves.toEqual({ maxRetries: 0 });
	});

	it('does not treat an empty or non-string quota_exceeded as a used-up allowance', () => {
		expect(quotaExceededOf({ quota_exceeded: '' })).toBeUndefined();
		expect(quotaExceededOf({ quota_exceeded: true })).toBeUndefined();
		expect(quotaExceededOf('quota_exceeded')).toBeUndefined();
		expect(quotaExceededOf(null)).toBeUndefined();
		// The same field on another status is not a rate limit at all.
		expect(isQuotaExceeded(apiError(403, { quota_exceeded: 'job' }))).toBe(
			false,
		);
	});

	it('never retries a bad key, an ended trial or a country outside the plan', async () => {
		for (const [status, name] of [
			[401, 'AUTH_ERROR'],
			[402, 'PAYMENT_REQUIRED_ERROR'],
			[403, 'PERMISSION_ERROR'],
		] as const) {
			const error = apiError(status, problem(status, 'x', 'y'));
			expect(pick(error)).toBe(name);
			await expect(strategy(error)).resolves.toEqual({ maxRetries: 0 });
		}
	});

	it('retries a 502 and a 503 twice, honouring Retry-After on the 503', async () => {
		await expect(strategy(apiError(502, undefined))).resolves.toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});
		await expect(strategy(apiError(503, undefined, 4000))).resolves.toEqual({
			maxRetries: 2,
			headersRetryAfterMs: 4000,
		});
	});

	it('sends a 504, a 400, a 404 and a non-HTTP failure to the default handler', async () => {
		for (const error of [
			apiError(504, problem(504, 'Gateway Timeout', 'Narrow the filters.')),
			apiError(400, problem(400, 'Bad Request', 'Unknown city.')),
			apiError(404, problem(404, 'Not Found', 'No such job.')),
			new Error('The operation was aborted due to timeout'),
			new TypeError('fetch failed'),
		]) {
			expect(pick(error)).toBe('DEFAULT');
			await expect(strategy(error)).resolves.toEqual({ maxRetries: 0 });
		}
	});
});
