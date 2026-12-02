import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function httpError(status: number): Error {
	return new ApiError(
		{ method: 'GET', url: '/genres', query: { key: 'secret_key' } },
		{
			url: 'https://api.rawg.io/api/genres?key=secret_key',
			ok: false,
			status,
			statusText: 'Error',
			body: {},
		},
		'Error',
	);
}

describe('rawg error handlers', () => {
	it('does not retry auth errors, and leaves 429 retries to core', async () => {
		expect(errorHandlers.AUTH_ERROR.match(httpError(401))).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(httpError(403))).toBe(true);
		expect(await errorHandlers.AUTH_ERROR.handler(httpError(401))).toEqual({
			maxRetries: 0,
		});
		expect(errorHandlers.RATE_LIMIT_ERROR.match(httpError(429))).toBe(true);
		expect(
			await errorHandlers.RATE_LIMIT_ERROR.handler(httpError(429)),
		).toEqual({ maxRetries: 0 });
		expect(errorHandlers.DEFAULT.match(new Error('x'))).toBe(true);
		expect(await errorHandlers.DEFAULT.handler(new Error('x'))).toEqual({
			maxRetries: 0,
		});
	});

	it('keeps the key out of the error core throws', () => {
		const error = httpError(401) as ApiError;
		expect(error.url).not.toContain('secret_key');
		expect(JSON.stringify(error.request)).not.toContain('secret_key');
	});
});
