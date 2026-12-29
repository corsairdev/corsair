import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function apiError(status: number, retryAfter?: number): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/teams' },
		{
			url: 'https://api4.nozbe.com/v1/api/teams',
			ok: false,
			status,
			statusText: `HTTP ${status}`,
			body: {},
		},
		`Nozbe Teams API request failed with HTTP ${status}`,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

function route(error: Error): string {
	const matching = Object.entries(errorHandlers).find(([, handler]) =>
		handler.match(error),
	);
	if (!matching) throw new Error('No handler matched');
	return matching[0];
}

describe('Nozbe Teams error handlers', () => {
	it('recognizes 429 while leaving retries to the shared transport', async () => {
		const error = apiError(429, 4_000);
		expect(route(error)).toBe('RATE_LIMIT_ERROR');
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
		expect(error.retryAfter).toBe(4_000);
	});

	it('does not retry unauthorized and forbidden responses', async () => {
		expect(route(apiError(401))).toBe('AUTH_ERROR');
		expect(route(apiError(403))).toBe('AUTH_ERROR');
		await expect(errorHandlers.AUTH_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('routes documented bad-request statuses without retrying', async () => {
		expect(route(apiError(400))).toBe('BAD_REQUEST_ERROR');
		expect(route(apiError(422))).toBe('BAD_REQUEST_ERROR');
		await expect(errorHandlers.BAD_REQUEST_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('routes 404 separately and does not retry', async () => {
		expect(route(apiError(404))).toBe('NOT_FOUND_ERROR');
		await expect(errorHandlers.NOT_FOUND_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('keeps the catch-all handler last and disables unverified write retries', async () => {
		expect(Object.keys(errorHandlers).at(-1)).toBe('DEFAULT');
		expect(route(apiError(500))).toBe('DEFAULT');
		await expect(errorHandlers.DEFAULT.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});
});
