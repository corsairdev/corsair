import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function apiError(status: number, retryAfter?: number): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/api/v3/meta/workspaces' },
		{
			url: '/api/v3/meta/workspaces',
			ok: false,
			status,
			statusText: 'NocoDB response',
			body: undefined,
		},
		`NocoDB request failed (${status})`,
		{ retryAfter },
	);
}

describe('NocoDB error handlers', () => {
	it('recognizes 429 and leaves retries to core transport', async () => {
		const error = apiError(429, 4000);
		const handler = errorHandlers.RATE_LIMIT_ERROR;

		expect(handler.match(error)).toBe(true);
		await expect(handler.handler(error)).resolves.toEqual({
			maxRetries: 2,
			headersRetryAfterMs: 4000,
		});
		expect(error.retryAfter).toBe(4000);
	});

	it.each([401, 403])(
		'stops retries for HTTP %i authorization failures',
		async (status) => {
			const error = apiError(status);
			const handler = errorHandlers.AUTH_ERROR;

			expect(handler.match(error)).toBe(true);
			await expect(handler.handler()).resolves.toEqual({ maxRetries: 0 });
		},
	);

	it.each([400, 404, 422, 500])(
		'uses the final no-retry fallback for HTTP %i',
		async (status) => {
			const error = apiError(status);
			const handler = errorHandlers.DEFAULT;

			expect(handler.match()).toBe(true);
			await expect(handler.handler()).resolves.toEqual({ maxRetries: 0 });
		},
	);

	it('matches a textual 429 when the transport does not provide ApiError', () => {
		expect(
			errorHandlers.RATE_LIMIT_ERROR.match(new Error('429 too many requests')),
		).toBe(true);
	});

	it('keeps the catch-all handler last because dispatch is first-match', () => {
		expect(Object.keys(errorHandlers)).toEqual([
			'RATE_LIMIT_ERROR',
			'AUTH_ERROR',
			'DEFAULT',
		]);
	});
});
