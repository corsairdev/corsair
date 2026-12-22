import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function apiError(status: number, retryAfter?: number) {
	return new ApiError(
		{ method: 'GET', url: '/v1/{ip}/' },
		{
			url: 'https://api.ipdata.co',
			ok: false,
			status,
			statusText: `HTTP ${status}`,
			body: {},
		},
		`HTTP ${status}`,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

function selectedHandler(error: Error): string | undefined {
	return Object.entries(errorHandlers).find(([, handler]) =>
		handler.match(error),
	)?.[0];
}

describe('IPdata.co error handlers', () => {
	it('handles 429 without duplicating transport retries', async () => {
		const error = apiError(429, 4000);
		expect(selectedHandler(error)).toBe('RATE_LIMIT_ERROR');
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
		expect(error.retryAfter).toBe(4000);
	});

	it('does not retry 401 authentication failures or 403 plan/quota restrictions', async () => {
		expect(selectedHandler(apiError(401))).toBe('AUTH_ERROR');
		expect(selectedHandler(apiError(403))).toBe('PLAN_OR_QUOTA_ERROR');
		await expect(errorHandlers.PLAN_OR_QUOTA_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('routes documented 400 and 404 failures without retries', async () => {
		expect(selectedHandler(apiError(400))).toBe('BAD_REQUEST_ERROR');
		expect(selectedHandler(apiError(404))).toBe('NOT_FOUND_ERROR');
		await expect(errorHandlers.BAD_REQUEST_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('does not retry undocumented server errors or network failures', async () => {
		expect(selectedHandler(apiError(503))).toBe('DEFAULT');
		expect(selectedHandler(new Error('network failed'))).toBe('DEFAULT');
		await expect(errorHandlers.DEFAULT.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});
});
