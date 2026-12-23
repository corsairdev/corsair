import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeSocialfetchRequest } from './client';
import { errorHandlers } from './error-handlers';
import { socialfetch } from './index';
import { mockFetch } from './test-support';

let http: ReturnType<typeof mockFetch>;
beforeEach(() => {
	http = mockFetch();
});
afterEach(() => jest.restoreAllMocks());

const refusal = (code: string, extra: object = {}) => ({
	error: { code, message: 'Said by the API.', requestId: 'req_1', ...extra },
});
// `unknown`: some tests answer with bodies the API never sends.
const failure = async (
	status: number,
	body: unknown,
	headers: Record<string, string> = {},
	method: 'GET' | 'POST' = 'GET',
) => {
	http.reply(status, body, headers);
	const error = await makeSocialfetchRequest('sfk_test', {
		method,
		url: '/v1/tiktok/profiles/private-person',
		route: '/v1/tiktok/profiles/{handle}',
		query: { email: 'private@example.com' },
	}).then(
		() => undefined,
		(caught) => caught,
	);
	if (!(error instanceof ApiError)) throw new Error('Expected an ApiError');
	return error;
};
/** What core does: the first handler that matches decides. */
const decide = async (error: Error) => {
	const [name, entry] =
		Object.entries(errorHandlers).find(([, one]) => one.match(error)) ?? [];
	return { name, ...(await entry?.handler(error)) };
};

it('refuses to call without a usable key and never prints it', async () => {
	for (const key of ['', 'sfk_ñ-secret', 'sfk_a b']) {
		const failed = makeSocialfetchRequest(key, { method: 'GET', url: '/v1/x' });
		await expect(failed).rejects.toBeInstanceOf(AuthMissingError);
		await expect(failed).rejects.not.toThrow(key || 'sfk_');
	}
	expect(http.calls).toHaveLength(0);
});

it("passes on the API's reason and code, without what was looked up", async () => {
	const error = await failure(
		403,
		refusal('forbidden', { reason: 'key_owner_removed' }),
	);
	expect(error.message).toBe(
		'Social Fetch: Said by the API. (forbidden, key_owner_removed)',
	);
	expect(error.status).toBe(403);
	const shown = JSON.stringify([
		error.request,
		error.url,
		error.body,
		error.message,
	]);
	expect(shown).not.toContain('private@example.com');
	expect(shown).not.toContain('private-person');
	expect(error.url).toBe('/v1/tiktok/profiles/{handle}');
	expect(await decide(error)).toMatchObject({
		name: 'AUTH_ERROR',
		maxRetries: 0,
	});
});

it('hides the key if the API repeats it', async () => {
	const error = await failure(401, {
		error: {
			code: 'unauthorized',
			message: 'No key sfk_test.',
			echo: 'sfk_test',
		},
	});
	expect(error.message).toContain('No key [REDACTED].');
	expect(JSON.stringify([error.message, error.body])).not.toContain('sfk_test');
});

it('stops at once when the credits are used up', async () => {
	const broke = await failure(402, refusal('insufficient_credits'));
	expect(await decide(broke)).toMatchObject({
		name: 'INSUFFICIENT_CREDITS_ERROR',
		maxRetries: 0,
	});
	// Later calls are answered 429 with an hour to wait.
	const again = await failure(
		429,
		refusal('insufficient_credits', {
			reason: 'repeated_insufficient_credits',
		}),
		{ 'retry-after': '3600' },
	);
	expect(await decide(again)).toMatchObject({
		name: 'INSUFFICIENT_CREDITS_ERROR',
		maxRetries: 0,
	});
	expect(http.calls).toHaveLength(2);
});

it('waits out a short rate limit and gives a long one back', async () => {
	const short = await failure(429, refusal('temporarily_unavailable'), {
		'retry-after': '12',
	});
	expect(await decide(short)).toMatchObject({
		name: 'RATE_LIMIT_ERROR',
		maxRetries: 3,
		headersRetryAfterMs: 12_000,
	});
	const long = await failure(429, refusal('temporarily_unavailable'), {
		'retry-after': '600',
	});
	expect(await decide(long)).toMatchObject({ maxRetries: 0 });
	expect(http.calls).toHaveLength(2);
});

it('tries a failed read once more, and never a write', async () => {
	const busy = refusal('temporarily_unavailable', {
		reason: 'concurrency_limit',
	});
	expect(
		await decide(await failure(503, busy, { 'retry-after': '1' })),
	).toMatchObject({ maxRetries: 1, headersRetryAfterMs: 1000 });
	expect(
		await decide(await failure(502, refusal('lookup_failed'))),
	).toMatchObject({ maxRetries: 1 });
	expect(
		await decide(await failure(500, refusal('internal_error'), {}, 'POST')),
	).toMatchObject({ maxRetries: 0 });
});

it('says a write may have landed when the connection drops', async () => {
	jest.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('reset'));
	await expect(
		makeSocialfetchRequest('sfk_test', { method: 'POST', url: '/v1/jobs' }),
	).rejects.toThrow('Check the outcome before retrying');
	await expect(
		makeSocialfetchRequest('sfk_test', { method: 'GET', url: '/v1/whoami' }),
	).rejects.toThrow('reset');
});

describe('through Corsair', () => {
	const answer = {
		data: { lookupStatus: 'found' },
		meta: { requestId: 'req_1', creditsCharged: 1 },
	};

	it('calls with the key from the options', async () => {
		const corsair = createCorsair({
			plugins: [socialfetch({ key: ' sfk_mine ' })],
		});
		http.reply(200, answer);
		expect(
			await corsair.socialfetch.api.tiktok.getProfile({ handle: 'nasa' }),
		).toEqual(answer);
		expect(new Headers(http.calls[0]?.init.headers).get('x-api-key')).toBe(
			'sfk_mine',
		);
	});

	it('asks for a key when there is none', async () => {
		const corsair = createCorsair({ plugins: [socialfetch()] });
		await expect(
			corsair.socialfetch.api.account.whoami({}),
		).rejects.toMatchObject({ name: 'AuthMissingError' });
		expect(http.calls).toHaveLength(0);
	});

	it('retries a read that failed on their side', async () => {
		const corsair = createCorsair({
			plugins: [socialfetch({ key: 'sfk_mine' })],
		});
		http.reply(503, refusal('temporarily_unavailable'), { 'retry-after': '0' });
		http.reply(200, answer);
		expect(
			await corsair.socialfetch.api.tiktok.getProfile({ handle: 'nasa' }),
		).toEqual(answer);
		expect(http.calls).toHaveLength(2);
	});
});
