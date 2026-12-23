import { ApiError } from 'corsair/http';
import { withReason } from './client';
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

	it("puts RAWG's reason in the message and keeps the status", () => {
		const error = new ApiError(
			{ method: 'GET', url: '/games/x' },
			{
				url: 'https://api.rawg.io/api/games/x',
				ok: false,
				status: 404,
				statusText: 'Not Found',
				body: { detail: 'Not found.' },
			},
			'Not Found',
			{ retryAfter: 3 },
		);
		const rebuilt = withReason(error);
		expect(rebuilt).toBeInstanceOf(ApiError);
		expect(rebuilt.message).toBe('RAWG 404: Not found.');
		expect(rebuilt.status).toBe(404);
		expect(rebuilt.retryAfter).toBe(3);
		const bare = httpError(500) as ApiError;
		expect(withReason(bare)).toBe(bare);
	});
});
