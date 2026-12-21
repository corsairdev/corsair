import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function throttled(method: 'POST' | 'GET', retryAfter?: number) {
	return new ApiError(
		{ url: '/', method },
		{
			url: '/',
			status: 429,
			statusText: 'Too Many Requests',
			body: undefined,
			ok: false,
		},
		'Throttled',
		{ retryAfter },
	);
}
const policy = errorHandlers.RATE_LIMIT;
it('honors short retry delays and bounds read retries', async () => {
	const failure = throttled('GET', 3000);
	expect(policy.match(failure)).toBe(true);
	expect(await policy.handler(failure)).toMatchObject({
		maxRetries: 3,
		headersRetryAfterMs: 3000,
	});
	expect(await policy.handler(throttled('GET'))).toMatchObject({
		maxRetries: 3,
		retryStrategy: 'exponential_backoff',
	});
});
it('leaves mutations and extended cooldowns to the caller', async () => {
	expect(await policy.handler(throttled('POST', 1000))).toEqual({
		maxRetries: 0,
	});
	expect(await policy.handler(throttled('GET', 86400000))).toEqual({
		maxRetries: 0,
	});
});
it('allows read-only MCP queries sent by POST', async () => {
	expect(
		await policy.handler(throttled('POST', 1000), {
			operation: 'knowledge.search',
		}),
	).toMatchObject({ maxRetries: 3, headersRetryAfterMs: 1000 });
});
