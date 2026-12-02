import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function httpError(status: number): Error {
	return new ApiError(
		{ method: 'GET', url: '/v2/api-status.php' },
		{
			url: 'https://api.shortpixel.com/v2/api-status.php',
			ok: false,
			status,
			statusText: 'Error',
			body: {},
		},
		'Error',
	);
}

describe('shortpixel error handlers', () => {
	it('does not retry', async () => {
		expect(errorHandlers.AUTH_ERROR.match(httpError(401))).toBe(true);
		expect(await errorHandlers.AUTH_ERROR.handler(httpError(401))).toEqual({
			maxRetries: 0,
		});
		expect(errorHandlers.RATE_LIMIT_ERROR.match(httpError(429))).toBe(true);
		expect(errorHandlers.DEFAULT.match(new Error('x'))).toBe(true);
		expect(await errorHandlers.DEFAULT.handler(new Error('x'))).toEqual({
			maxRetries: 0,
		});
	});
});
