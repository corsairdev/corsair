import type { ApiResult } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function apiError(
	status: number,
	method: 'GET' | 'POST' = 'GET',
	retryAfter?: number,
): ApiError {
	const response: ApiResult = {
		url: 'https://productlane.com/api/v2/threads',
		ok: false,
		status,
		statusText: `HTTP ${status}`,
		body: undefined,
	};
	return new ApiError(
		{ method, url: '/threads' },
		response,
		`HTTP ${status}`,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

describe('Productlane error handlers', () => {
	it('honors Retry-After for rate limits with a single retry owner', async () => {
		const error = apiError(429, 'POST', 4000);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
		expect(await errorHandlers.RATE_LIMIT_ERROR.handler(error)).toEqual({
			maxRetries: 3,
			headersRetryAfterMs: 4000,
		});
	});
	it.each([401, 403])(
		'does not retry authentication or scope status %i',
		async (status) => {
			const error = apiError(status);
			expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
			expect(await errorHandlers.AUTH_ERROR.handler()).toEqual({
				maxRetries: 0,
			});
		},
	);
	it('does not retry not-found errors', async () => {
		const error = apiError(404);
		expect(errorHandlers.NOT_FOUND_ERROR.match(error)).toBe(true);
		expect(await errorHandlers.NOT_FOUND_ERROR.handler()).toEqual({
			maxRetries: 0,
		});
	});
	it.each([400, 409, 410, 422])(
		'does not retry non-transient request status %i',
		async (status) => {
			const error = apiError(status);
			expect(errorHandlers.BAD_REQUEST_ERROR.match(error)).toBe(true);
			expect(await errorHandlers.BAD_REQUEST_ERROR.handler()).toEqual({
				maxRetries: 0,
			});
		},
	);
	it('retries documented server errors only for safe GET requests', async () => {
		const readError = apiError(500, 'GET');
		const writeError = apiError(500, 'POST');
		expect(errorHandlers.SERVER_ERROR.match(readError)).toBe(true);
		expect(await errorHandlers.SERVER_ERROR.handler(readError)).toEqual({
			maxRetries: 2,
		});
		expect(await errorHandlers.SERVER_ERROR.handler(writeError)).toEqual({
			maxRetries: 0,
		});
	});
	it('leaves unclassified errors without retries', async () => {
		const error = new Error('network failure');
		expect(errorHandlers.DEFAULT.match()).toBe(true);
		expect(await errorHandlers.DEFAULT.handler()).toEqual({ maxRetries: 0 });
	});
});
