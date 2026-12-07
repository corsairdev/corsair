import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function apiError(
	status: number,
	message: string,
	body: Record<string, unknown> = {},
	retryAfter?: number,
) {
	return new ApiError(
		{ method: 'POST', url: 'https://boxd.sh:9443/machines.list' },
		{
			url: 'https://boxd.sh:9443/machines.list',
			ok: false,
			status,
			statusText: 'x',
			body,
		},
		message,
		{ retryAfter },
	);
}

describe('errorHandlers', () => {
	it('retries a 429 client.ts marked retryable, twice', async () => {
		const error = apiError(429, 'rate limited', { retryable: true });
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
		await expect(
			errorHandlers.RATE_LIMIT_ERROR.handler(error),
		).resolves.toMatchObject({ maxRetries: 2 });
	});

	it('never retries any other 429, whatever its message says', async () => {
		for (const body of [{ retryable: false }, {}]) {
			const result = await errorHandlers.RATE_LIMIT_ERROR.handler(
				apiError(
					429,
					'boxd machines.create failed (RateLimitError): rate limit',
					body,
				),
			);
			expect(result.maxRetries).toBe(0);
		}
	});

	it('passes Retry-After on', async () => {
		const result = await errorHandlers.RATE_LIMIT_ERROR.handler(
			apiError(429, 'too many requests', { retryable: true }, 3000),
		);
		expect(result.headersRetryAfterMs).toBe(3000);
	});
	it('never retries auth failures or anything else', async () => {
		expect(errorHandlers.AUTH_ERROR.match(apiError(401, 'no'))).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(apiError(403, 'no'))).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(apiError(404, 'no'))).toBe(false);
		await expect(errorHandlers.AUTH_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
		expect(errorHandlers.RATE_LIMIT_ERROR.match(apiError(503, 'x'))).toBe(
			false,
		);
		await expect(errorHandlers.DEFAULT.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});
});
