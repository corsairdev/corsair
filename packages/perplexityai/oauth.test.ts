import { randomBytes } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { perplexityai } from './index';

const HUB = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'mock-project',
	signingSecret: 'mock-secret',
};
const HUB_REFRESH = 'https://hub.test/oauth/refresh';

const open: (() => void)[] = [];
afterEach(() => {
	jest.restoreAllMocks();
	for (const close of open.splice(0)) close();
});

/** An account signed in through Hub, which also renews its token. */
async function signIn({ connected = true, expiresIn = 3600 } = {}) {
	// Core reports connections to Hub in the background.
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}));
	const testDb = createTestDatabase();
	open.push(() => testDb.cleanup());
	await createIntegrationAndAccount(testDb.db, 'perplexityai', 'default');
	const kek = randomBytes(32).toString('base64');
	const create = () =>
		createCorsair({
			// The key belongs to whoever set up the plugin: a sign-in must not send it.
			plugins: [perplexityai({ authType: 'managed', key: 'owner-key' })],
			database: testDb.db,
			kek,
			hub: HUB,
		});
	const corsair = create();
	await corsair.keys.perplexityai.issue_new_dek();
	const keys = corsair.perplexityai.keys;
	if (connected) {
		await keys.issue_new_dek();
		await keys.set_access_token('first');
		await keys.set_refresh_token('refresh-1');
		await keys.set_expires_at(
			String(Math.floor(Date.now() / 1000) + expiresIn),
		);
	}
	return { api: corsair.perplexityai.api, corsair, keys, create };
}

/** Counts from 1: each renewal hands out `access-N` and `refresh-N+1`. */
function renewals(refuse?: () => Response) {
	const spent: string[] = [];
	const answer = (init?: RequestInit): Response => {
		const sent = String(init?.body);
		const token = sent.startsWith('{')
			? JSON.parse(sent).refresh_token
			: new URLSearchParams(sent).get('refresh_token');
		spent.push(String(token));
		if (refuse) return refuse();
		return Response.json({
			access_token: `access-${spent.length}`,
			refresh_token: `refresh-${spent.length + 1}`,
			expires_in: 900,
		});
	};
	return { spent, answer };
}

type Call = { url: URL; method: string; token: string };

/** Answers the token route with `renew` and every API call with `reply`. */
function wire(
	renew: ReturnType<typeof renewals>,
	reply: (call: Call) => Response | Promise<Response>,
) {
	const calls: Call[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = new URL(String(input));
		if (url.href === HUB_REFRESH) return renew.answer(init);
		if (url.hostname !== 'api.perplexity.ai') return Response.json({});
		const call = {
			url,
			method: init?.method ?? 'GET',
			token: new Headers(init?.headers).get('Authorization') ?? '',
		};
		calls.push(call);
		return reply(call);
	});
	return calls;
}

const refused = () =>
	Response.json(
		{ error: { message: 'Token expired', type: 'invalid_token', code: 401 } },
		{ status: 401 },
	);
const results = () => Response.json({ id: 's1', results: [] });

it('describes the Perplexity sign-in and keeps the API key as the default', () => {
	expect(perplexityai().options?.authType).toBe('api_key');
	expect(perplexityai({ authType: 'managed' }).oauthConfig).toEqual({
		providerName: 'Perplexity',
		authUrl: 'https://api.perplexity.ai/oauth/authorize',
		tokenUrl: 'https://api.perplexity.ai/oauth/token',
		scopes: ['perplexity_api', 'offline_access'],
		requiresRegisteredRedirect: true,
		pkce: true,
	});
});

type Api = Awaited<ReturnType<typeof signIn>>['api'];

describe('signed in through Hub', () => {
	it('sends the signed-in token, never the key option', async () => {
		const { api } = await signIn();
		const calls = wire(renewals(), results);
		await api.search.web({ query: 'x' });
		expect(calls.map((call) => call.token)).toEqual(['Bearer first']);
	});

	// Perplexity ends the old tokens with every renewal.
	it('renews an expired token once for many calls at the same time', async () => {
		const { api, keys } = await signIn({ expiresIn: -60 });
		const renew = renewals();
		const savedWhenUsed: (string | null)[] = [];
		const calls = wire(renew, async () => {
			savedWhenUsed.push(await keys.get_refresh_token());
			return results();
		});
		await Promise.all(
			Array.from({ length: 8 }, () => api.search.web({ query: 'x' })),
		);
		expect(renew.spent).toEqual(['refresh-1']);
		expect(calls.map((call) => call.token)).toEqual(
			Array(8).fill('Bearer access-1'),
		);
		// The new refresh token is stored before Perplexity sees the new access token.
		expect(savedWhenUsed).toEqual(Array(8).fill('refresh-2'));
	});

	it('renews once for two workers that share the database', async () => {
		const { api, create } = await signIn({ expiresIn: -60 });
		const other = create().perplexityai.api;
		const renew = renewals();
		const calls = wire(renew, results);
		await Promise.all([
			api.search.web({ query: 'x' }),
			other.search.web({ query: 'x' }),
			api.search.web({ query: 'x' }),
			other.search.web({ query: 'x' }),
		]);
		expect(renew.spent).toEqual(['refresh-1']);
		expect(new Set(calls.map((call) => call.token))).toEqual(
			new Set(['Bearer access-1']),
		);
	});

	it('renews once when many calls are refused at the same time', async () => {
		const { api, keys } = await signIn();
		const renew = renewals();
		wire(renew, ({ token }) =>
			token === 'Bearer access-1' ? results() : refused(),
		);
		await Promise.all(
			Array.from({ length: 5 }, () => api.search.web({ query: 'x' })),
		);
		expect(renew.spent).toEqual(['refresh-1']);
		expect(await keys.get_refresh_token()).toBe('refresh-2');
	});

	it('sends the latest refresh token at the next renewal', async () => {
		const { api, keys } = await signIn({ expiresIn: -60 });
		const renew = renewals();
		wire(renew, results);
		await api.search.web({ query: 'x' });
		await keys.set_expires_at('1');
		await api.search.web({ query: 'x' });
		expect(renew.spent).toEqual(['refresh-1', 'refresh-2']);
	});

	it.each([
		['agent.ask', (api: Api) => api.agent.ask({ input: 'x', effort: 'fast' })],
		[
			'chat.completions',
			(api: Api) =>
				api.chat.completions({
					model: 'sonar',
					messages: [{ role: 'user', content: 'x' }],
				}),
		],
	])('sends %s once more with a new token after a 401', async (_, ask) => {
		const { api } = await signIn();
		const renew = renewals();
		const calls = wire(renew, ({ token }) =>
			token === 'Bearer access-1'
				? Response.json({ id: 'r1', status: 'completed', output: [] })
				: refused(),
		);
		await ask(api);
		expect(calls.map((call) => [call.method, call.token])).toEqual([
			['POST', 'Bearer first'],
			['POST', 'Bearer access-1'],
		]);
		expect(renew.spent).toHaveLength(1);
	});

	it.each([
		[401, 2],
		[403, 1],
	])('sends a question refused with %i %i time(s)', async (status, sends) => {
		const { api } = await signIn();
		const calls = wire(renewals(), () =>
			Response.json({ error: { message: 'No' } }, { status }),
		);
		await expect(
			api.agent.ask({ input: 'x', effort: 'fast' }),
		).rejects.toMatchObject({ status });
		expect(calls).toHaveLength(sends);
	});

	// Perplexity answers 401 here too, and a new sign-in wouldn't help.
	it('says the credits are gone, without renewing', async () => {
		const { api } = await signIn();
		const renew = renewals();
		const calls = wire(renew, () =>
			Response.json(
				{
					error: {
						message: 'You need to add credits.',
						type: 'insufficient_quota',
						code: 401,
					},
				},
				{ status: 401 },
			),
		);
		for (const ask of [
			() => api.agent.ask({ input: 'x', effort: 'fast' }),
			() => api.agent.get({ id: 'resp_1' }),
		])
			await expect(ask()).rejects.toMatchObject({ status: 402 });
		// It answers the same on a route that takes no sign-in, credits or not.
		for (const list of [
			() => api.monitors.list({}),
			() => api.files.list({}),
			() => api.orchestrator.listModels({}),
		])
			await expect(list()).rejects.toMatchObject({
				name: 'ApiError',
				status: 403,
				message: expect.stringContaining('only with an API key'),
			});
		expect(calls).toHaveLength(5);
		expect(renew.spent).toEqual([]);
	});

	it('asks for a sign-in when nobody has connected, without calling Perplexity', async () => {
		const { api } = await signIn({ connected: false });
		const calls = wire(renewals(), results);
		await expect(api.search.web({ query: 'x' })).rejects.toMatchObject({
			name: 'AuthMissingError',
			authType: 'managed',
		});
		expect(calls).toEqual([]);
	});

	it('refuses a context of another auth type', async () => {
		const plugin = perplexityai({ authType: 'managed', key: 'owner-key' });
		// The fake context only has the fields the key builder reads.
		for (const ctx of [
			{ tenantId: 'default' },
			{ tenantId: 'default', authType: 'api_key', keys: {} },
		])
			await expect(
				plugin.keyBuilder!(ctx as never, 'endpoint'),
			).rejects.toBeInstanceOf(AuthMissingError);
	});
});
