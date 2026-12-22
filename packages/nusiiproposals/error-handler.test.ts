import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function apiError(
	status: number,
	method: 'GET' | 'POST' = 'GET',
	retryAfter?: number,
): ApiError {
	return new ApiError(
		{ method, url: '/api/v2/proposals/123' },
		{
			url: 'https://app.nusii.com/api/v2/proposals/123',
			ok: false,
			status,
			statusText: `HTTP ${status}`,
			body: { error: 'provider error' },
		},
		`HTTP ${status}`,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

function matchedHandler(error: Error): string {
	const matched = Object.entries(errorHandlers).find(([, handler]) =>
		handler.match(error),
	);
	if (!matched) throw new Error('No Nusii error handler matched');
	return matched[0];
}

describe('Nusii error handlers', () => {
	it('handles HTTP 429 once at the transport layer and preserves Retry-After', async () => {
		const error = apiError(429, 'GET', 4000);
		expect(matchedHandler(error)).toBe('RATE_LIMIT_ERROR');
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
		expect(error.retryAfter).toBe(4000);
	});

	it('routes authentication failures without retries', async () => {
		expect(matchedHandler(apiError(401))).toBe('AUTH_ERROR');
		expect(matchedHandler(apiError(403))).toBe('AUTH_ERROR');
		await expect(errorHandlers.AUTH_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('routes active-plan limits and missing resources without retries', async () => {
		expect(matchedHandler(apiError(402))).toBe('PAYMENT_REQUIRED_ERROR');
		expect(matchedHandler(apiError(404))).toBe('NOT_FOUND_ERROR');
		await expect(
			errorHandlers.PAYMENT_REQUIRED_ERROR.handler(),
		).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('routes malformed, unsupported, gone, and locked-resource responses as validation errors', async () => {
		for (const status of [400, 405, 406, 410, 422]) {
			const error = apiError(status);
			expect(matchedHandler(error)).toBe('VALIDATION_ERROR');
			await expect(errorHandlers.VALIDATION_ERROR.handler()).resolves.toEqual({
				maxRetries: 0,
			});
		}
	});

	it('retries only safe GET requests after provider 5xx responses', async () => {
		const readFailure = apiError(503, 'GET');
		const writeFailure = apiError(500, 'POST');
		expect(matchedHandler(readFailure)).toBe('SERVER_ERROR');
		expect(matchedHandler(writeFailure)).toBe('SERVER_ERROR');
		await expect(
			errorHandlers.SERVER_ERROR.handler(readFailure),
		).resolves.toEqual({
			maxRetries: 1,
		});
		await expect(
			errorHandlers.SERVER_ERROR.handler(writeFailure),
		).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('keeps DEFAULT last and does not retry unknown errors', async () => {
		expect(Object.keys(errorHandlers).at(-1)).toBe('DEFAULT');
		expect(matchedHandler(new Error('unexpected'))).toBe('DEFAULT');
		await expect(errorHandlers.DEFAULT.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});
});
