import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function makeApiError(status: number, retryAfter?: number): ApiError {
	return new ApiError(
		{
			method: 'POST',
			url: '/v3/auth/user',
			body: { email: 'operator@invalid.test' },
		},
		{
			url: 'https://api.mezmo.com/v3/auth/user',
			ok: false,
			status,
			statusText: 'Request failed',
			body: {},
		},
		'Request failed',
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

const makeContext = (error: Error) => ({
	pluginId: 'mezmo',
	operation: 'mezmo.users.create',
	input: {},
	originalError: error,
});

const orderedHandlers: CorsairErrorHandler = errorHandlers;

describe('Mezmo error handling', () => {
	it('routes 429 through the shared transport without a second retry loop', async () => {
		const error = makeApiError(429, 4000);
		const context = makeContext(error);
		expect(orderedHandlers.RATE_LIMIT_ERROR?.match(error, context)).toBe(true);
		await expect(
			orderedHandlers.RATE_LIMIT_ERROR?.handler(error, context),
		).resolves.toEqual({ maxRetries: 0 });
		expect(error.retryAfter).toBe(4000);
	});

	it.each([401, 403])('does not retry auth failure %s', async (status) => {
		const error = makeApiError(status);
		const context = makeContext(error);
		expect(orderedHandlers.AUTH_ERROR?.match(error, context)).toBe(true);
		await expect(
			orderedHandlers.AUTH_ERROR?.handler(error, context),
		).resolves.toEqual({ maxRetries: 0 });
	});

	it.each([400, 422])('does not retry invalid request %s', async (status) => {
		const error = makeApiError(status);
		const context = makeContext(error);
		expect(orderedHandlers.BAD_REQUEST_ERROR?.match(error, context)).toBe(true);
		await expect(
			orderedHandlers.BAD_REQUEST_ERROR?.handler(error, context),
		).resolves.toEqual({ maxRetries: 0 });
	});

	it('does not retry a missing resource', async () => {
		const error = makeApiError(404);
		const context = makeContext(error);
		expect(orderedHandlers.NOT_FOUND_ERROR?.match(error, context)).toBe(true);
		await expect(
			orderedHandlers.NOT_FOUND_ERROR?.handler(error, context),
		).resolves.toEqual({ maxRetries: 0 });
	});

	it('does not replay writes after 5xx or network failures without provider guidance', async () => {
		const serverError = makeApiError(503);
		const serverContext = makeContext(serverError);
		expect(
			orderedHandlers.SERVER_ERROR?.match(serverError, serverContext),
		).toBe(true);
		await expect(
			orderedHandlers.SERVER_ERROR?.handler(serverError, serverContext),
		).resolves.toEqual({ maxRetries: 0 });
		const networkError = new Error('network unavailable');
		await expect(
			orderedHandlers.DEFAULT?.handler(networkError, makeContext(networkError)),
		).resolves.toEqual({ maxRetries: 0 });
	});

	it('places the catch-all handler last', () => {
		expect(Object.keys(errorHandlers).at(-1)).toBe('DEFAULT');
	});
});
