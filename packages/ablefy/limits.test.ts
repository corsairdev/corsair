import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';
import { ablefy } from './index';

const throttled = (id: string, retryAfter: number) =>
	new ApiError(
		{ method: 'GET', url: id },
		{ url: id, ok: false, status: 429, statusText: '', body: undefined },
		'Throttled',
		{ retryAfter },
	);

it('tries only reads again, after a short wait', async () => {
	for (const [id, route] of Object.entries(routes)) {
		const error = throttled(id, 1500);
		expect(errorHandlers.RATE_LIMIT.match(error)).toBe(true);
		expect(await errorHandlers.RATE_LIMIT.handler(error)).toEqual(
			route.riskLevel === 'read'
				? {
						maxRetries: 3,
						retryStrategy: 'exponential_backoff',
						headersRetryAfterMs: 1500,
					}
				: { maxRetries: 0 },
		);
	}
	expect(
		await errorHandlers.RATE_LIMIT.handler(throttled('account.get', 61_000)),
	).toEqual({ maxRetries: 0 });
});

it('waits as told, then answers', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: 'session-token', expires_in: 7200 }),
		)
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(new Response(null, { status: 404 }));
	const app = createCorsair({
		plugins: [
			ablefy({
				key: 'fixture',
				secret: 'private-secret',
				clientId: 'client',
				clientSecret: 'client-secret',
				sellerId: '27310',
			}),
		],
	});
	await expect(app.ablefy.api.account.get({})).rejects.toMatchObject({
		status: 404,
	});
	expect(mock).toHaveBeenCalledTimes(3);
	mock.mockRestore();
});
