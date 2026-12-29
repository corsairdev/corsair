import { ApiError } from 'corsair/http';
import { withReason } from './client';
import { errorHandlers } from './error-handlers';

function httpError(status: number, body: unknown = {}): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/status' },
		{
			url: 'https://gtmetrix.com/api/2.0/status',
			ok: false,
			status,
			statusText: 'Error',
			body,
		},
		'Error',
		{ retryAfter: 7 },
	);
}

describe('gtmetrix error handlers', () => {
	it('leaves retries to core', async () => {
		expect(errorHandlers.AUTH_ERROR.match(httpError(401))).toBe(true);
		expect(await errorHandlers.AUTH_ERROR.handler(httpError(401))).toEqual({
			maxRetries: 0,
		});
		expect(errorHandlers.RATE_LIMIT_ERROR.match(httpError(429))).toBe(true);
		expect(
			await errorHandlers.RATE_LIMIT_ERROR.handler(httpError(429)),
		).toEqual({ maxRetries: 0 });
		expect(errorHandlers.DEFAULT.match(new Error('x'))).toBe(true);
	});
});

describe('withReason', () => {
	it("puts GTmetrix's reason and code in the message and keeps the status", () => {
		const body = JSON.stringify({
			errors: [
				{
					status: '402',
					code: 'E40201',
					title: 'Insufficient API credits for this request',
				},
			],
		});
		const error = withReason(httpError(402, body));
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(402);
		expect(error.retryAfter).toBe(7);
		expect(error.message).toBe(
			'GTmetrix 402: Insufficient API credits for this request (E40201)',
		);
		expect(error.body).toEqual(JSON.parse(body));
	});

	it('keeps the error as it was when the body says nothing', () => {
		const original = httpError(500, 'oops');
		expect(withReason(original)).toBe(original);
	});
});
