import { randomBytes } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { digitalocean } from './index';

const HUB = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'mock-project',
	signingSecret: 'mock-secret',
};
const HUB_REFRESH = 'https://hub.test/oauth/refresh';
const TOKEN_URL = 'https://cloud.digitalocean.com/v1/oauth/token';
const MODES = ['managed', 'oauth_2'] as const;
type Mode = (typeof MODES)[number];

const open: (() => void)[] = [];
afterEach(() => {
	jest.restoreAllMocks();
	for (const close of open.splice(0)) close();
});

/** A signed-in account. `oauth_2` holds the app's secret here, `managed` renews through Hub. */
async function signIn(
	authType: Mode,
	{ connected = true, expiresIn = 3600 } = {},
) {
	// Core reports connections to Hub in the background.
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}));
	const testDb = createTestDatabase();
	open.push(() => testDb.cleanup());
	await createIntegrationAndAccount(testDb.db, 'digitalocean', 'default');
	const kek = randomBytes(32).toString('base64');
	const create = () =>
		createCorsair({
			// The key belongs to whoever set up the plugin: a sign-in must not send it.
			plugins: [digitalocean({ authType, key: 'owner-key' })],
			database: testDb.db,
			kek,
			hub: HUB,
		});
	const corsair = create();
	await corsair.keys.digitalocean.issue_new_dek();
	if (authType === 'oauth_2') {
		// The integration's setters depend on the auth type, which is a union here.
		const app = corsair.keys.digitalocean as unknown as Record<
			string,
			(value: string) => Promise<void>
		>;
		await app.set_client_id!('app-id');
		await app.set_client_secret!('app-secret');
	}
	const keys = corsair.digitalocean.keys;
	if (connected) {
		await keys.issue_new_dek();
		await keys.set_access_token('first');
		await keys.set_refresh_token('refresh-1');
		await keys.set_expires_at(
			String(Math.floor(Date.now() / 1000) + expiresIn),
		);
	}
	return { api: corsair.digitalocean.api, corsair, keys, create };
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
		if (url.href === HUB_REFRESH || url.href === TOKEN_URL)
			return renew.answer(init);
		if (!url.hostname.endsWith('api.digitalocean.com'))
			return Response.json({});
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
		{ id: 'Unauthorized', message: 'Unable to authenticate you' },
		{ status: 401 },
	);

it('describes the DigitalOcean sign-in and keeps the API token as the default', () => {
	expect(digitalocean().options?.authType).toBe('api_key');
	expect(digitalocean({ authType: 'managed' }).oauthConfig).toEqual({
		providerName: 'DigitalOcean',
		authUrl: 'https://cloud.digitalocean.com/v1/oauth/authorize',
		tokenUrl: TOKEN_URL,
		scopes: ['read', 'write'],
		tokenAuthMethod: 'body',
		requiresRegisteredRedirect: true,
	});
});

describe.each(MODES)('%s', (authType) => {
	it('sends the signed-in token, never the key option', async () => {
		const { api } = await signIn(authType);
		const calls = wire(renewals(), () => Response.json({ tags: [] }));
		await api.tags.listAllTags({});
		expect(calls.map((call) => call.token)).toEqual(['Bearer first']);
	});

	it('asks for a sign-in when nobody has connected, without calling DigitalOcean', async () => {
		const { api } = await signIn(authType, { connected: false });
		const calls = wire(renewals(), () => Response.json({}));
		await expect(api.tags.listAllTags({})).rejects.toMatchObject({
			name: 'AuthMissingError',
			authType,
		});
		expect(calls).toEqual([]);
	});

	it('refuses a context of another auth type', async () => {
		const plugin = digitalocean({ authType, key: 'owner-key' });
		for (const ctx of [
			{ tenantId: 'default' },
			{ tenantId: 'default', authType: 'api_key', keys: {} },
			{
				tenantId: 'default',
				authType: authType === 'managed' ? 'oauth_2' : 'managed',
				keys: {},
			},
		]) {
			// The fake context only has the fields the key builder reads.
			await expect(
				plugin.keyBuilder!(ctx as never, 'endpoint'),
			).rejects.toBeInstanceOf(AuthMissingError);
		}
	});

	it.each([
		['a read', 'GET'],
		['a write', 'POST'],
	])(
		'renews once after a 401 on %s and saves the new pair',
		async (_, method) => {
			const { api, keys } = await signIn(authType);
			const renew = renewals();
			const calls = wire(renew, ({ token }) =>
				token === 'Bearer access-1'
					? Response.json({ tag: { name: 'web' }, tags: [] })
					: refused(),
			);
			await (method === 'GET'
				? api.tags.listAllTags({})
				: api.tags.createNewTag({ name: 'web' }));
			expect(calls.map((call) => [call.method, call.token])).toEqual([
				[method, 'Bearer first'],
				[method, 'Bearer access-1'],
			]);
			expect(renew.spent).toEqual(['refresh-1']);
			expect(await keys.get_refresh_token()).toBe('refresh-2');
		},
	);

	it('stops after one renewal when the new token is refused too', async () => {
		const { api } = await signIn(authType);
		const renew = renewals();
		const calls = wire(renew, refused);
		await expect(api.tags.createNewTag({ name: 'web' })).rejects.toMatchObject({
			status: 401,
		});
		expect(calls).toHaveLength(2);
		expect(renew.spent).toHaveLength(1);
	});

	it('keeps the renewed token when the whole call is tried again', async () => {
		const { api } = await signIn(authType);
		const renew = renewals();
		// More refusals than one request waits out by itself, so the call starts over.
		let limited = 5;
		const calls = wire(renew, ({ token }) => {
			if (token === 'Bearer first') return refused();
			if (limited-- <= 0) return Response.json({ tag: { name: 'web' } });
			return Response.json(
				{ id: 'too_many_requests', message: 'Slow down' },
				{ status: 429, headers: { 'Retry-After': '0' } },
			);
		});
		await api.tags.createNewTag({ name: 'web' });
		expect(calls.filter(({ token }) => token === 'Bearer first')).toHaveLength(
			1,
		);
		expect(renew.spent).toHaveLength(1);
	}, 30_000);

	it('never repeats a write after a server error, which may have run', async () => {
		const { api } = await signIn(authType);
		const calls = wire(renewals(), () =>
			Response.json({ id: 'server_error', message: 'Oops' }, { status: 500 }),
		);
		await expect(api.tags.createNewTag({ name: 'web' })).rejects.toMatchObject({
			status: 500,
		});
		expect(calls).toHaveLength(1);
		calls.length = 0;
		await expect(api.tags.listAllTags({})).rejects.toMatchObject({
			status: 500,
		});
		expect(calls).toHaveLength(3);
	}, 15_000);

	it('never repeats a write that failed for another reason', async () => {
		const { api } = await signIn(authType);
		const renew = renewals();
		const calls = wire(renew, () =>
			Response.json({ id: 'forbidden', message: 'No' }, { status: 403 }),
		);
		await expect(api.tags.createNewTag({ name: 'web' })).rejects.toMatchObject({
			status: 403,
		});
		expect(calls).toHaveLength(1);
		expect(renew.spent).toEqual([]);
	});
});

// DigitalOcean's own answer to a refresh token it no longer accepts.
const deadGrant = () =>
	Response.json(
		{
			error: 'invalid_request',
			error_description:
				'The provided authorization grant is invalid, expired, revoked, does not match the redirection URI used in the authorization request, or was issued to another client.',
		},
		{ status: 401 },
	);

it.each([
	['before the call', -60],
	['after a 401', 3600],
])(
	'asks for a new sign-in when the refresh token is dead %s',
	async (_, expiresIn) => {
		const { api } = await signIn('oauth_2', { expiresIn });
		wire(renewals(deadGrant), refused);
		const error = await api.tags.createNewTag({ name: 'web' }).then(
			() => undefined,
			(reason: Error) => reason,
		);
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(error).toMatchObject({ authType: 'oauth_2', reason: 'revoked' });
		expect(error?.message).not.toMatch(/first|refresh-1|app-secret/);
	},
);
