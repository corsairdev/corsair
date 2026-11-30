import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function httpError(status: number): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/balance' },
		{
			url: 'https://api.paystack.co/balance',
			ok: false,
			status,
			statusText: 'nope',
			body: { message: 'secret' },
		},
		'nope',
	);
}

describe('paystack error handlers', () => {
	it('does not retry auth, rate limit, or any other error', async () => {
		expect(errorHandlers.AUTH_ERROR.match(httpError(401))).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(httpError(403))).toBe(true);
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
