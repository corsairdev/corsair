import { ApiError } from 'corsair/http';
import { withReason } from './client';
import { errorHandlers } from './error-handlers';

function httpError(status: number): Error {
	return new ApiError(
		{ method: 'GET', url: '/v4/sports', query: { apiKey: 'secret_key' } },
		{
			url: 'https://api.the-odds-api.com/v4/sports?apiKey=secret_key',
			ok: false,
			status,
			statusText: 'Error',
			body: {},
		},
		'Error',
	);
}

describe('the odds api error handlers', () => {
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

	it('keeps the key out of the error core throws', () => {
		const error = httpError(401) as ApiError;
		expect(error.url).not.toContain('secret_key');
		expect(JSON.stringify(error.request)).not.toContain('secret_key');
	});

	it("puts the API's reason in the message and keeps the status", () => {
		const error = new ApiError(
			{ method: 'GET', url: '/v4/sports/x/odds' },
			{
				url: 'https://api.the-odds-api.com/v4/sports/x/odds',
				ok: false,
				status: 401,
				statusText: 'Unauthorized',
				body: {
					message: 'Usage quota has been reached.',
					error_code: 'OUT_OF_USAGE_CREDITS',
				},
			},
			'Unauthorized',
			{ retryAfter: 5 },
		);
		const rebuilt = withReason(error);
		expect(rebuilt).toBeInstanceOf(ApiError);
		expect(rebuilt.message).toBe(
			'The Odds API 401: Usage quota has been reached. OUT_OF_USAGE_CREDITS',
		);
		expect(rebuilt.status).toBe(401);
		expect(rebuilt.retryAfter).toBe(5);
		const bare = httpError(500) as ApiError;
		expect(withReason(bare)).toBe(bare);
	});
});
