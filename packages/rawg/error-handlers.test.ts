import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function httpError(status: number): Error {
	return new ApiError(
		{ method: 'GET', url: '/genres' },
		{
			url: 'https://api.rawg.io/api/genres',
			ok: false,
			status,
			statusText: 'Error',
			body: {},
		},
		'Error',
	);
}

describe('rawg error handlers', () => {
	it('does not retry auth, rate limit, or any other error', async () => {
		expect(errorHandlers.AUTH_ERROR.match(httpError(401))).toBe(true);
		expect(await errorHandlers.AUTH_ERROR.handler(httpError(401))).toEqual({
			maxRetries: 0,
		});
		expect(errorHandlers.RATE_LIMIT_ERROR.match(httpError(429))).toBe(true);
		expect(await errorHandlers.DEFAULT.handler(new Error('x'))).toEqual({
			maxRetries: 0,
		});
		expect(errorHandlers.DEFAULT.match(new Error('x'))).toBe(true);
	});
});
