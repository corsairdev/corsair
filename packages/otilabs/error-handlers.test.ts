import { ApiError } from 'corsair/http';
import { Domain } from './endpoints';
import { errorHandlers } from './error-handlers';
import { context, fakeFetch } from './test-support/harness';
import { recorded } from './test-support/recorded';

let net: ReturnType<typeof fakeFetch>;
beforeEach(() => {
	net = fakeFetch();
});
afterEach(() => net.restore());

const call = () => Domain.dns(context(), { domain: 'example.com' });

async function failure(): Promise<ApiError> {
	const error = await call().then(
		() => undefined,
		// unknown: a rejected promise can carry anything.
		(e: unknown) => e,
	);
	if (error instanceof ApiError) return error;
	throw new Error('Expected the call to fail with an ApiError');
}

/** The handlers in the order core tries them. */
const handlerFor = (error: Error) =>
	Object.entries(errorHandlers).find(([, h]) => h.match(error))?.[0];

describe('failed calls', () => {
	it('401: gives the reason from the API', async () => {
		const detail =
			'Unknown OTI Labs key. Check it at https://oti-labs.com/my-key';
		net.answer({ status: 401, body: { error: 'Unauthorized', detail } });
		const error = await failure();
		expect(error.status).toBe(401);
		expect(error.message).toBe(`Unauthorized: ${detail}`);
		expect(error.body).toEqual({ error: 'Unauthorized', detail });
		expect(handlerFor(error)).toBe('AUTH_ERROR');
	});

	it('402: says when the free lookups renew, and is not retried', async () => {
		const detail =
			"This key's 1,000 free calls for this month are used; they renew on 2027-01-01.";
		net.answer({ status: 402, body: { error: 'Payment required', detail } });
		const error = await failure();
		expect(error.message).toBe(`Payment required: ${detail}`);
		expect(handlerFor(error)).toBe('QUOTA_ERROR');
		expect(net.sent).toHaveLength(1);
	});

	it('400: gives the reason from the API', async () => {
		net.answer({ status: 400, body: { detail: 'invalid domain' } });
		const error = await failure();
		expect(error.message).toBe('Bad Request: invalid domain');
		expect(handlerFor(error)).toBe('VALIDATION_ERROR');
	});

	it('uses the status alone when there is no reason', async () => {
		net.answer({ status: 401, body: { error: 'Unauthorized', detail: null } });
		expect((await failure()).message).toBe('Unauthorized');
	});

	it('keeps the key out of an answer that repeats it', async () => {
		net.answer({ status: 401, body: { detail: 'No such key as oti_test' } });
		const error = await failure();
		expect(error.message).toBe('Unauthorized: No such key as [redacted]');
		expect(error.body).toEqual({ detail: 'No such key as [redacted]' });
	});

	it('keeps the key out of an answer that has no reason', async () => {
		net.answer({
			status: 400,
			body: {
				error: 'Bad key oti_test',
				sent: { keys: ['oti_test', null], oti_test: 1 },
			},
		});
		const error = await failure();
		expect(error.message).not.toContain('oti_test');
		expect(error.body).toEqual({
			error: 'Bad key [redacted]',
			sent: { keys: ['[redacted]', null], '[redacted]': 1 },
		});
		expect(error.status).toBe(400);
	});

	it('429: core waits and tries again', async () => {
		const limited = {
			status: 429,
			headers: { 'Retry-After': '0' },
			body: { error: 'Rate limited' },
		};
		net.answer(limited, limited, { body: recorded.dns });
		await expect(call()).resolves.toEqual(recorded.dns);
		expect(net.sent).toHaveLength(3);
	});

	it('429 every time: gives up with the reason and the wait the API asked for', async () => {
		const limited = {
			status: 429,
			headers: { 'Retry-After': '0' },
			body: {
				error: 'Rate limited',
				detail: 'Too many requests per minute for this key.',
			},
		};
		net.answer(limited, limited, limited, limited);
		const error = await failure();
		expect(error.message).toBe(
			'Too Many Requests: Too many requests per minute for this key.',
		);
		expect(error.retryAfter).toBe(0);
		expect(net.sent).toHaveLength(4);
		expect(handlerFor(error)).toBe('RATE_LIMIT_ERROR');
	});

	it('hands core the wait from the ApiError', async () => {
		const error = new ApiError(
			{ method: 'GET', url: 'domain/example.com/dns' },
			{
				url: 'https://oti-labs.com/domain/example.com/dns',
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: { error: 'Rate limited' },
			},
			'Too Many Requests: Rate limited',
			{ retryAfter: 30_000 },
		);
		await expect(
			errorHandlers.RATE_LIMIT_ERROR.handler(error),
		).resolves.toEqual({ maxRetries: 0, headersRetryAfterMs: 30_000 });
	});

	it('500 and network failures go to the default handler', async () => {
		net.answer({ status: 500, body: {} });
		expect(handlerFor(await failure())).toBe('DEFAULT');
		expect(handlerFor(new TypeError('fetch failed'))).toBe('DEFAULT');
	});
});

it('no handler retries by itself', async () => {
	for (const { handler } of Object.values(errorHandlers))
		await expect(handler(new Error('any'))).resolves.toMatchObject({
			maxRetries: 0,
		});
});
