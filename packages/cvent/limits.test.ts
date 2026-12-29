import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';
import { cvent } from './index';

const throttled = (id: string, retryAfter?: number) =>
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
		await errorHandlers.RATE_LIMIT.handler(
			throttled('account.getUsageTier', 61_000),
		),
	).toEqual({ maxRetries: 0 });
	expect(
		await errorHandlers.RATE_LIMIT.handler(throttled('account.getUsageTier')),
	).toEqual({ maxRetries: 0 });
});

it('waits as told, then answers', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('offline'))
		.mockResolvedValueOnce(
			Response.json({
				access_token: 'granted',
				token_type: 'Bearer',
				expires_in: 3600,
			}),
		)
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(new Response(null, { status: 404 }));
	const app = createCorsair({
		plugins: [
			cvent({ clientId: 'fixture-id', clientSecret: 'fixture-secret' }),
		],
	});
	await expect(app.cvent.api.account.getUsageTier({})).rejects.toMatchObject({
		status: 404,
	});
	expect(mock).toHaveBeenCalledTimes(3);
	mock.mockRestore();
});
