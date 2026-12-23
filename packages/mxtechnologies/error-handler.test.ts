import type { CorsairErrorHandler } from 'corsair/core';
import type { ApiRequestOptions, ApiResult } from 'corsair/http';
import { ApiError } from 'corsair/http';
import {
	errorHandlers,
	mergeMXTechnologiesErrorHandlers,
} from './error-handlers';

function apiError(status: number, retryAfter?: number): ApiError {
	const request: ApiRequestOptions = { method: 'GET', url: '/users' };
	const response: ApiResult = {
		url: '/users',
		ok: false,
		status,
		statusText: `HTTP ${status}`,
		body: { error: { status } },
	};
	return new ApiError(request, response, `MX request failed (${status})`, {
		...(retryAfter !== undefined ? { retryAfter } : {}),
	});
}

describe('MX Platform API error handlers', () => {
	test('classifies rate-limit, authentication, validation, not-found, and server errors', () => {
		expect(errorHandlers.RATE_LIMIT_ERROR.match(apiError(429))).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(apiError(401))).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(apiError(403))).toBe(true);
		expect(errorHandlers.BAD_REQUEST_ERROR.match(apiError(400))).toBe(true);
		expect(errorHandlers.BAD_REQUEST_ERROR.match(apiError(422))).toBe(true);
		expect(errorHandlers.NOT_FOUND_ERROR.match(apiError(404))).toBe(true);
		expect(errorHandlers.SERVER_ERROR.match(apiError(503))).toBe(true);
		expect(errorHandlers.SERVER_ERROR.match(apiError(422))).toBe(false);
	});

	test('retries 429 responses twice at the documented one-second reset interval', async () => {
		expect(await errorHandlers.RATE_LIMIT_ERROR.handler(apiError(429))).toEqual(
			{
				maxRetries: 2,
				retryStrategy: 'linear_1s',
			},
		);
		expect(
			await errorHandlers.RATE_LIMIT_ERROR.handler(apiError(429, 4000)),
		).toEqual({
			maxRetries: 2,
			retryStrategy: 'linear_1s',
			headersRetryAfterMs: 4000,
		});
	});

	test('does not replay writes after validation, authorization, not-found, or server failures', async () => {
		expect(await errorHandlers.DEFAULT.handler()).toEqual({ maxRetries: 0 });
	});

	test('keeps caller-specific handlers ahead of built-ins and the catch-all last', () => {
		const customHandlers: CorsairErrorHandler = {
			CUSTOM: {
				match: () => false,
				handler: async () => ({ maxRetries: 0 }),
			},
			DEFAULT: {
				match: () => true,
				handler: async () => ({ maxRetries: 0 }),
			},
		};
		const merged = mergeMXTechnologiesErrorHandlers(
			errorHandlers,
			customHandlers,
		);
		const keys = Object.keys(merged);
		expect(keys[0]).toBe('CUSTOM');
		expect(keys.at(-1)).toBe('DEFAULT');
		expect(merged.DEFAULT).toBe(customHandlers.DEFAULT);
	});
});
