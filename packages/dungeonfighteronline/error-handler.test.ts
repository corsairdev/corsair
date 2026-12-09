import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function apiError(
	status: number,
	message: string,
	retryAfter?: number,
	code = 'API999',
): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/df/servers' },
		{
			url: 'https://api.dfoneople.com/df/servers',
			ok: false,
			status,
			statusText: message,
			body: { error: { code, message } },
		},
		message,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

function matchedHandler(error: Error): string | undefined {
	return Object.entries(errorHandlers).find(([, handler]) =>
		handler.match(error),
	)?.[0];
}

describe('Dungeon Fighter Online error handlers', () => {
	it('routes 429 to the single handler-owned retry path and honours Retry-After', async () => {
		const error = apiError(429, 'Too Many Requests', 2500);
		expect(matchedHandler(error)).toBe('RATE_LIMIT_ERROR');
		await expect(
			errorHandlers.RATE_LIMIT_ERROR.handler(error),
		).resolves.toEqual({
			maxRetries: 3,
			headersRetryAfterMs: 2500,
		});
	});

	it('does not retry authentication, invalid request, missing resource, or maintenance errors', async () => {
		expect(
			matchedHandler(apiError(400, 'Usage limit exceeded', 1000, 'API002')),
		).toBe('RATE_LIMIT_ERROR');
		expect(matchedHandler(apiError(401, 'Invalid API Key'))).toBe('AUTH_ERROR');
		expect(matchedHandler(apiError(403, 'Blocked API Key'))).toBe('AUTH_ERROR');
		expect(matchedHandler(apiError(400, 'Invalid request parameter'))).toBe(
			'BAD_REQUEST_ERROR',
		);
		expect(matchedHandler(apiError(404, 'Invalid character information'))).toBe(
			'NOT_FOUND_ERROR',
		);
		expect(matchedHandler(apiError(503, 'System maintenance'))).toBe(
			'SERVICE_UNAVAILABLE_ERROR',
		);
		await expect(errorHandlers.AUTH_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
		await expect(errorHandlers.BAD_REQUEST_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
		await expect(errorHandlers.NOT_FOUND_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
		await expect(
			errorHandlers.SERVICE_UNAVAILABLE_ERROR.handler(),
		).resolves.toEqual({ maxRetries: 0 });
	});

	it('keeps DEFAULT last and disables retries for unclassified errors', async () => {
		expect(Object.keys(errorHandlers).at(-1)).toBe('DEFAULT');
		expect(matchedHandler(new Error('unexpected provider failure'))).toBe(
			'DEFAULT',
		);
		await expect(errorHandlers.DEFAULT.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});
});
