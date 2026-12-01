import { ApiError } from 'corsair/http';
import { makeSmugMugRequest } from './client';
import { errorHandlers } from './error-handlers';

const key = JSON.stringify({
	consumerKey: 'key',
	consumerSecret: 'secret',
	accessToken: 'token',
	accessTokenSecret: 'token-secret',
});

afterEach(() => jest.restoreAllMocks());

describe('SmugMug errors', () => {
	it('recognizes 429 and does not create a second endpoint-level retry loop', async () => {
		const error = new ApiError(
			{ method: 'GET', url: '/api/v2/node/node-1' },
			{
				url: 'https://api.smugmug.com/api/v2/node/node-1',
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: {},
			},
			'Too Many Requests',
			{ retryAfter: 4000 },
		);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
		expect(await errorHandlers.RATE_LIMIT_ERROR.handler()).toEqual({
			maxRetries: 0,
		});
		expect(error.retryAfter).toBe(4000);
	});

	it('uses the real Corsair transport to retain Retry-After after its 429 retries', async () => {
		let fetchCount = 0;
		jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
			fetchCount += 1;
			return new Response(JSON.stringify({ message: 'slow down' }), {
				status: 429,
				headers: {
					'content-type': 'application/json',
					'retry-after': '0',
					'x-ratelimit-remaining': '0',
				},
			});
		});
		const result = await makeSmugMugRequest(key, {
			method: 'GET',
			path: '/api/v2/node/node-1',
		}).catch(
			// `unknown` because a rejected promise may carry any value.
			(error: unknown) => error,
		);
		expect(result).toBeInstanceOf(ApiError);
		if (!(result instanceof ApiError)) throw new Error('Expected ApiError');
		expect(fetchCount).toBe(4);
		expect(result.status).toBe(429);
		expect(result.retryAfter).toBe(0);
		expect(result.request.body).toBeUndefined();
	});

	it('does not retry unauthorized and forbidden requests', async () => {
		for (const status of [401, 403]) {
			let fetchCount = 0;
			jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
				fetchCount += 1;
				return new Response(JSON.stringify({ message: 'not authorized' }), {
					status,
					headers: { 'content-type': 'application/json' },
				});
			});
			const result = await makeSmugMugRequest(key, {
				method: 'GET',
				path: '/api/v2/node/node-1',
			}).catch(
				// `unknown` because a rejected promise may carry any value.
				(error: unknown) => error,
			);
			expect(result).toBeInstanceOf(ApiError);
			if (!(result instanceof ApiError)) throw new Error('Expected ApiError');
			expect(result.status).toBe(status);
			expect(fetchCount).toBe(1);
			jest.restoreAllMocks();
		}
	});
});
