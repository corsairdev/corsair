import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function apiError(status: number, method = 'GET') {
	return new ApiError(
		{ method: method as 'GET', url: '/v1/{name}' },
		{
			url: 'https://pubsub.googleapis.com/v1/projects/p',
			ok: false,
			status,
			statusText: '',
			body: {},
		},
		`Google Cloud ${status}`,
	);
}

describe('error handlers', () => {
	it('leaves 429 retries to core', async () => {
		expect(errorHandlers.RATE_LIMIT_ERROR.match(apiError(429))).toBe(true);
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('never retries auth, missing or invalid requests', async () => {
		expect(errorHandlers.AUTH_ERROR.match(apiError(401))).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(apiError(403))).toBe(true);
		expect(errorHandlers.NOT_FOUND_ERROR.match(apiError(404))).toBe(true);
		expect(errorHandlers.BAD_REQUEST_ERROR.match(apiError(422))).toBe(true);
		expect(errorHandlers.BAD_REQUEST_ERROR.match(apiError(409))).toBe(true);
		for (const handler of [
			errorHandlers.AUTH_ERROR,
			errorHandlers.NOT_FOUND_ERROR,
			errorHandlers.BAD_REQUEST_ERROR,
		]) {
			await expect(handler.handler()).resolves.toEqual({ maxRetries: 0 });
		}
	});

	it("doesn't retry the GET that moves a billing account", async () => {
		const move = new ApiError(
			{ method: 'GET', url: '/v1/{destinationParent}/{name}:move' },
			{
				url: 'https://cloudbilling.googleapis.com/v1/o/b:move',
				ok: false,
				status: 503,
				statusText: '',
				body: {},
			},
			'Google Cloud 503',
		);
		await expect(errorHandlers.SERVER_ERROR.handler(move)).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('retries a 5xx for reads only', async () => {
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(502, 'GET')),
		).resolves.toMatchObject({ maxRetries: 2 });
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(502, 'POST')),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
