import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function apiError(status: number, code: number, message: string): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/' },
		{
			url: 'https://api.ip2location.io/',
			ok: false,
			status,
			statusText: 'error',
			body: { error: { error_code: code, error_message: message } },
		},
		message,
	);
}

describe('IP2Location.io error handlers', () => {
	it('does not retry the keyless daily quota error (429, 10007)', async () => {
		const error = apiError(429, 10007, 'Daily quota exceeded');
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(error)).toBe(false);
		await expect(
			errorHandlers.RATE_LIMIT_ERROR.handler(error),
		).resolves.toEqual({ maxRetries: 0 });
	});

	it('treats error code 10007 as a rate limit whatever the status', () => {
		expect(
			errorHandlers.RATE_LIMIT_ERROR.match(apiError(400, 10007, 'quota')),
		).toBe(true);
	});

	it('treats the invalid key error (401, 10000) as an auth failure', async () => {
		const error = apiError(401, 10000, 'Invalid API key.');
		expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(false);
		await expect(errorHandlers.AUTH_ERROR.handler(error)).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('sends the other documented errors to the default handler', async () => {
		for (const [status, code] of [
			[400, 10001],
			[400, 10004],
			[403, 10005],
			[402, 10006],
			[500, 10002],
		] as const) {
			const error = apiError(status, code, 'error');
			expect(errorHandlers.DEFAULT.match(error)).toBe(true);
			expect(errorHandlers.AUTH_ERROR.match(error)).toBe(false);
			expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(false);
		}
		await expect(
			errorHandlers.DEFAULT.handler(apiError(500, 10002, 'server error')),
		).resolves.toEqual({ maxRetries: 0 });
	});

	it('ignores an error that is not an ApiError', () => {
		const error = new Error('boom');
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(false);
		expect(errorHandlers.AUTH_ERROR.match(error)).toBe(false);
	});
});
