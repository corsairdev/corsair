import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function apiError(status: number, retryAfter?: number): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/request' },
		{
			url: 'https://api.ipinfo.io/request',
			ok: false,
			status,
			statusText: 'IPinfo request failed',
			body: { error: 'Request failed' },
		},
		`IPinfo request failed with status ${status}`,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

function matchedHandler(error: Error): string | undefined {
	return Object.entries(errorHandlers).find(([, handler]) =>
		handler.match(error),
	)?.[0];
}

describe('IPinfo.io error handlers', () => {
	it('routes 429 to RATE_LIMIT_ERROR and does not add quota retries', async () => {
		const error = apiError(429, 4000);

		expect(matchedHandler(error)).toBe('RATE_LIMIT_ERROR');
		expect(error.retryAfter).toBe(4000);
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('routes 401 and 403 to AUTH_ERROR without retries', async () => {
		expect(matchedHandler(apiError(401))).toBe('AUTH_ERROR');
		expect(matchedHandler(apiError(403))).toBe('AUTH_ERROR');
		await expect(errorHandlers.AUTH_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('routes 400 and 422 to BAD_REQUEST_ERROR', async () => {
		expect(matchedHandler(apiError(400))).toBe('BAD_REQUEST_ERROR');
		expect(matchedHandler(apiError(422))).toBe('BAD_REQUEST_ERROR');
		await expect(errorHandlers.BAD_REQUEST_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('routes 404 separately and leaves unexpected statuses to DEFAULT', async () => {
		expect(matchedHandler(apiError(404))).toBe('NOT_FOUND_ERROR');
		expect(matchedHandler(apiError(503))).toBe('DEFAULT');
		await expect(errorHandlers.NOT_FOUND_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
		await expect(errorHandlers.DEFAULT.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});
});
