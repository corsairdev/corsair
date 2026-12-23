import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';

it('limits retries to brief throttles on read operations', async () => {
	for (const [url, route] of Object.entries(routes)) {
		const err = new ApiError(
			{ method: route.method, url },
			{
				status: 429,
				ok: false,
				statusText: 'Too many requests',
				url,
				body: undefined,
			},
			'Throttled',
			{ retryAfter: 1500 },
		);
		expect(errorHandlers.RATE_LIMIT.match(err)).toBe(true);
		expect(await errorHandlers.RATE_LIMIT.handler(err)).toEqual(
			route.riskLevel === 'read'
				? {
						maxRetries: 3,
						retryStrategy: 'exponential_backoff',
						headersRetryAfterMs: 1500,
					}
				: { maxRetries: 0 },
		);
	}
	const url = Object.keys(routes).find(
		(k) => routes[k as keyof typeof routes].riskLevel === 'read',
	)!;
	expect(
		await errorHandlers.RATE_LIMIT.handler(
			new ApiError(
				{ method: 'GET', url },
				{
					status: 429,
					ok: false,
					statusText: 'Too many requests',
					url,
					body: undefined,
				},
				'Throttled',
				{ retryAfter: 61000 },
			),
		),
	).toEqual({ maxRetries: 0 });
});
