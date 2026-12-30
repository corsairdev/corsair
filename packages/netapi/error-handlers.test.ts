import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function apiError(status: number, code: string): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/api-json/' },
		{
			url: 'https://netapi.com/api-json/',
			ok: false,
			status,
			statusText: code,
			body: { error: { code, message: code } },
		},
		code,
		status === 429 ? { retryAfter: 60000 } : undefined,
	);
}

describe('NetAPI error handlers', () => {
	it('does not retry a 429 (the daily limit resets at 00:00 UTC)', async () => {
		const error = apiError(429, 'rate_limited');
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
		await expect(
			errorHandlers.RATE_LIMIT_ERROR.handler(error),
		).resolves.toEqual({ maxRetries: 0 });
	});

	it('does not retry a 401 or a 403', async () => {
		for (const [status, code] of [
			[401, 'missing_token'],
			[403, 'invalid_token'],
		] as const) {
			const error = apiError(status, code);
			expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
			expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(false);
			await expect(errorHandlers.AUTH_ERROR.handler(error)).resolves.toEqual({
				maxRetries: 0,
			});
		}
	});

	it('does not retry an invalid domain, IP or TLD', async () => {
		for (const [status, code] of [
			[400, 'invalid_domain'],
			[404, 'invalid_tld'],
		] as const) {
			const error = apiError(status, code);
			expect(errorHandlers.INVALID_INPUT_ERROR.match(error)).toBe(true);
			await expect(
				errorHandlers.INVALID_INPUT_ERROR.handler(error),
			).resolves.toEqual({ maxRetries: 0 });
		}
	});

	it('leaves other errors to the default handler', async () => {
		const error = new Error('socket hang up');
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(false);
		expect(errorHandlers.AUTH_ERROR.match(error)).toBe(false);
		expect(errorHandlers.INVALID_INPUT_ERROR.match(error)).toBe(false);
		expect(errorHandlers.DEFAULT.match(error)).toBe(true);
		await expect(errorHandlers.DEFAULT.handler(error)).resolves.toEqual({
			maxRetries: 0,
		});
	});
});
