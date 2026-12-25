import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

const handlers: CorsairErrorHandler = errorHandlers;
function strategy(operation: string, retryAfter?: number) {
	const error = new ApiError(
		{ url: '/', method: 'POST' },
		{
			url: '/',
			ok: false,
			status: 429,
			statusText: 'Too Many Requests',
			body: undefined,
		},
		'Rate limited',
		{ retryAfter },
	);
	return handlers.RATE_LIMIT!.handler(error, {
		operation,
		pluginId: 'mathpix',
		input: {},
		originalError: error,
	});
}
it('honors short Retry-After delays only on known reads', async () => {
	expect(await strategy('images.recognize', 60000)).toEqual({
		maxRetries: 3,
		retryStrategy: 'exponential_backoff',
		headersRetryAfterMs: 60000,
	});
	expect(await strategy('images.recognize')).toMatchObject({ maxRetries: 3 });
	expect(await strategy('images.recognize', 61000)).toEqual({ maxRetries: 0 });
	expect(await strategy('tokens.create', 1000)).toEqual({ maxRetries: 0 });
	expect(await strategy('unknown', 1000)).toEqual({ maxRetries: 0 });
});
