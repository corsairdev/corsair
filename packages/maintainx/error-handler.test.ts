import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function makeError(
	status: number,
	rateLimitInfo?: {
		retryAfter?: number;
		rateLimitReset?: number;
	},
): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/assets' },
		{
			url: 'https://api.getmaintainx.com/v1/assets',
			ok: false,
			status,
			statusText: `HTTP ${status}`,
			body: {},
		},
		`HTTP ${status}`,
		rateLimitInfo,
	);
}

describe('MaintainX error handlers', () => {
	it('retries 429 after Retry-After plus the one-second safety buffer', async () => {
		const error = makeError(429, { retryAfter: 4_000 });
		const handler = errorHandlers.RATE_LIMIT_ERROR;
		expect(handler?.match(error)).toBe(true);
		await expect(handler?.handler(error)).resolves.toEqual({
			maxRetries: 4,
			headersRetryAfterMs: 5_000,
		});
	});

	it('uses MaintainX relative reset seconds when Retry-After is absent', async () => {
		const error = makeError(429, { rateLimitReset: 9_000 });
		const handler = errorHandlers.RATE_LIMIT_ERROR;
		await expect(handler?.handler(error)).resolves.toEqual({
			maxRetries: 4,
			headersRetryAfterMs: 10_000,
		});
	});

	it('does not retry a 429 when the provider gives no wait value', async () => {
		const error = makeError(429);
		const handler = errorHandlers.RATE_LIMIT_ERROR;
		await expect(handler?.handler(error)).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('classifies authentication, permission, not-found, validation, and server failures', () => {
		const statusCases = [
			{ status: 401, name: 'AUTH_ERROR' },
			{ status: 403, name: 'PERMISSION_ERROR' },
			{ status: 404, name: 'NOT_FOUND_ERROR' },
			{ status: 400, name: 'VALIDATION_ERROR' },
			{ status: 422, name: 'VALIDATION_ERROR' },
			{ status: 500, name: 'SERVER_ERROR' },
			{ status: 503, name: 'SERVER_ERROR' },
		] as const;

		for (const testCase of statusCases) {
			const error = makeError(testCase.status);
			const handler = errorHandlers[testCase.name];
			expect(handler?.match(error)).toBe(true);
		}
	});

	it('does not retry non-rate-limit failures', async () => {
		for (const status of [400, 401, 403, 404, 500, 503]) {
			const error = makeError(status);
			const handler = errorHandlers.DEFAULT;
			await expect(handler?.handler()).resolves.toEqual({
				maxRetries: 0,
			});
		}
	});
});
