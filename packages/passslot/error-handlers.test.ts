import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function httpError(status: number): Error {
	return new ApiError(
		{ method: 'GET', url: '/v1/templates' },
		{
			url: 'https://api.passslot.com/v1/templates',
			ok: false,
			status,
			statusText: 'Error',
			body: {},
		},
		'Error',
	);
}

describe('passslot error handlers', () => {
	it('does not retry', async () => {
		expect(errorHandlers.AUTH_ERROR.match(httpError(401))).toBe(true);
		expect(await errorHandlers.AUTH_ERROR.handler(httpError(401))).toEqual({
			maxRetries: 0,
		});
		expect(errorHandlers.RATE_LIMIT_ERROR.match(httpError(429))).toBe(true);
		expect(
			await errorHandlers.RATE_LIMIT_ERROR.handler(httpError(429)),
		).toEqual({ maxRetries: 0 });
		expect(errorHandlers.AUTH_ERROR.match(httpError(403))).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(httpError(500))).toBe(false);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(httpError(500))).toBe(false);
		expect(errorHandlers.DEFAULT.match(new Error('x'))).toBe(true);
	});
});
