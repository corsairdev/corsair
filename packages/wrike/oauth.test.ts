import { randomBytes } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { processManagedOAuthDelivery } from 'corsair/hub';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { baseForHost } from './client';
import { wrike } from './index';

const HUB = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'mock-project',
	signingSecret: 'mock-secret',
};
const HUB_REFRESH = 'https://hub.test/oauth/refresh';
const TOKEN_URL = 'https://login.wrike.com/oauth2/token';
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
	await createIntegrationAndAccount(testDb.db, 'wrike', 'default');
	const kek = randomBytes(32).toString('base64');
	const create = () =>
		createCorsair({
			// The key belongs to whoever set up the plugin: a sign-in must not send it.
			plugins: [wrike({ authType, key: 'owner-key' })],
			database: testDb.db,
			kek,
			hub: HUB,
		});
	const corsair = create();
	await corsair.keys.wrike.issue_new_dek();
	if (authType === 'oauth_2') {
		// The integration's setters depend on the auth type, which is a union here.
		const app = corsair.keys.wrike as unknown as Record<
			string,
			(value: string) => Promise<void>
		>;
		await app.set_client_id!('app-id');
		await app.set_client_secret!('app-secret');
	}
	const keys = corsair.wrike.keys;
	if (connected) {
		await keys.issue_new_dek();
		await keys.set_access_token('first');
		await keys.set_refresh_token('refresh-1');
		await keys.set_expires_at(
			String(Math.floor(Date.now() / 1000) + expiresIn),
		);
	}
	return { api: corsair.wrike.api, corsair, keys, create };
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
		if (!url.hostname.endsWith('.wrike.com')) return Response.json({});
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

// Wrike says the same for a dead token and for the wrong host.
const refused = () =>
	Response.json(
		{
			error: 'not_authorized',
			errorDescription: 'Access token is unknown or invalid',
		},
		{ status: 401 },
	);
const tasks = () => Response.json({ kind: 'tasks', data: [] });

/** Delivers a sign-in the way Hub does, with the rest of Wrike's token reply. */
// unknown: processManagedOAuthDelivery takes any Corsair client, typed or not.
const deliver = (corsair: unknown, authType: Mode, host: string) =>
	processManagedOAuthDelivery(corsair, {
		plugin: 'wrike',
		tenantId: 'default',
		authType,
		accessToken: 'delivered',
		refreshToken: 'refresh-1',
		expiresIn: 3600,
		providerData: { token_type: 'bearer', host },
	});

it('describes the Wrike sign-in and keeps the permanent token as the default', () => {
	expect(wrike().options?.authType).toBe('api_key');
	expect(wrike({ authType: 'managed' }).oauthConfig).toEqual({
		providerName: 'Wrike',
		authUrl: 'https://login.wrike.com/oauth2/authorize/v4',
		tokenUrl: TOKEN_URL,
		scopes: ['wsReadWrite'],
		tokenAuthMethod: 'body',
		requiresRegisteredRedirect: true,
	});
});

describe('baseForHost', () => {
	it.each([
		['www.wrike.com', 'https://www.wrike.com/api/v4'],
		['app-eu.wrike.com', 'https://app-eu.wrike.com/api/v4'],
		[' https://App-US2.wrike.com/ ', 'https://app-us2.wrike.com/api/v4'],
	])('reads %s', (host, base) => {
		expect(baseForHost(host)).toBe(base);
	});

	it.each([
		'http://www.wrike.com',
		'www.wrike.com.example.org',
		'evilwrike.com',
		'www.wrike.com@example.org',
		'example.org/www.wrike.com',
		'www.wrike.com:8443',
		'www.wrike.com/path',
	])('refuses %s', (host) => {
		expect(() => baseForHost(host)).toThrow('is not on wrike.com');
	});
});

describe.each(MODES)('%s', (authType) => {
	it("calls the host in the account's own token reply", async () => {
		const { api, corsair, keys } = await signIn(authType);
		await deliver(corsair, authType, 'app-eu.wrike.com');
		expect(await keys.get_host()).toBe('app-eu.wrike.com');
		const calls = wire(renewals(), tasks);
		await api.tasks.list({});
		await api.tasks.create({ folderId: 'IEAA', title: 'Ship' });
		expect(calls.map((call) => [call.url.host, call.token])).toEqual([
			['app-eu.wrike.com', 'bearer delivered'],
			['app-eu.wrike.com', 'bearer delivered'],
		]);
	});

	it('never sends the token to a stored host outside wrike.com', async () => {
		const { api, keys } = await signIn(authType);
		await keys.set_host('wrike.com.example.org');
		const calls = wire(renewals(), tasks);
		const seen = jest.mocked(globalThis.fetch).mock.calls;
		await expect(api.tasks.list({})).rejects.toThrow('is not on wrike.com');
		expect(calls).toEqual([]);
		expect(
			seen
				.map(([url]) => new URL(String(url)).hostname)
				.filter((host) => host !== 'hub.test'),
		).toEqual([]);
	});

	it.each([
		['no host was stored', undefined],
		['the stored host is from an earlier account', 'app-us2.wrike.com'],
	])('finds the right host when %s, and keeps it', async (_, stored) => {
		const { api, keys } = await signIn(authType);
		if (stored) await keys.set_host(stored);
		const renew = renewals();
		const calls = wire(renew, ({ url }) =>
			url.host === 'app-eu.wrike.com' ? tasks() : refused(),
		);
		// A write: the wrong host refused it, so it runs once.
		await api.tasks.create({ folderId: 'IEAA', title: 'Ship' });
		expect(
			calls.filter((call) => call.method === 'POST').map((c) => c.url.host),
		).toEqual([stored ?? 'www.wrike.com', 'app-eu.wrike.com']);
		expect(renew.spent).toEqual([]);
		expect(await keys.get_host()).toBe('app-eu.wrike.com');

		calls.length = 0;
		await api.tasks.list({});
		expect(calls.map((call) => call.url.host)).toEqual(['app-eu.wrike.com']);
	});

	it('keeps the host of a newer sign-in that lands while it looks for the old one', async () => {
		const { api, keys } = await signIn(authType);
		wire(renewals(), async ({ url }) => {
			if (url.pathname.endsWith('/account')) {
				await keys.set_access_token('newer');
				await keys.set_host('app-us2.wrike.com');
			}
			return url.host === 'app-eu.wrike.com' ? tasks() : refused();
		});
		await api.tasks.list({});
		expect(await keys.get_host()).toBe('app-us2.wrike.com');
	});

	it.each(['GET', 'POST'])(
		'renews once after a 401 on a %s and stays on the same host',
		async (method) => {
			const { api, keys } = await signIn(authType);
			await keys.set_host('app-eu.wrike.com');
			const renew = renewals();
			const calls = wire(renew, ({ url, token }) =>
				url.host === 'app-eu.wrike.com' && token === 'bearer access-1'
					? tasks()
					: refused(),
			);
			await (method === 'GET'
				? api.tasks.list({})
				: api.tasks.create({ folderId: 'IEAA', title: 'Ship' }));
			expect(
				calls
					.filter((call) => !call.url.pathname.endsWith('/account'))
					.map((call) => [call.method, call.url.host, call.token]),
			).toEqual([
				[method, 'app-eu.wrike.com', 'bearer first'],
				[method, 'app-eu.wrike.com', 'bearer access-1'],
			]);
			expect(renew.spent).toEqual(['refresh-1']);
			expect(await keys.get_refresh_token()).toBe('refresh-2');
			expect(await keys.get_host()).toBe('app-eu.wrike.com');
		},
	);

	it('never repeats a write that failed for another reason', async () => {
		const { api } = await signIn(authType);
		const renew = renewals();
		const calls = wire(renew, () =>
			Response.json(
				{ error: 'access_forbidden', errorDescription: 'No access' },
				{ status: 403 },
			),
		);
		await expect(
			api.tasks.create({ folderId: 'IEAA', title: 'Ship' }),
		).rejects.toMatchObject({ status: 403 });
		expect(calls).toHaveLength(1);
		expect(renew.spent).toEqual([]);
	});

	it('asks for a sign-in when nobody has connected, without calling Wrike', async () => {
		const { api } = await signIn(authType, { connected: false });
		const calls = wire(renewals(), tasks);
		await expect(api.tasks.list({})).rejects.toMatchObject({
			name: 'AuthMissingError',
			authType,
		});
		expect(calls).toEqual([]);
	});

	it('refuses a context of another auth type', async () => {
		const plugin = wrike({ authType, key: 'owner-key' });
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
});

it('renews at the login host, with the app credentials in the body', async () => {
	const { api } = await signIn('oauth_2', { expiresIn: -60 });
	wire(renewals(), tasks);
	await api.tasks.list({});
	const renewal = jest
		.mocked(globalThis.fetch)
		.mock.calls.find(([url]) => String(url) === TOKEN_URL);
	expect(
		Object.fromEntries(new URLSearchParams(String(renewal?.[1]?.body))),
	).toEqual({
		grant_type: 'refresh_token',
		refresh_token: 'refresh-1',
		client_id: 'app-id',
		client_secret: 'app-secret',
	});
});

it('keeps a permanent token on the configured host', async () => {
	const corsair = createCorsair({
		plugins: [wrike({ key: 'permanent', host: 'ap' })],
	});
	const calls = wire(renewals(), refused);
	await expect(corsair.wrike.api.tasks.list({})).rejects.toMatchObject({
		status: 401,
	});
	expect(calls.map((call) => [call.url.host, call.token])).toEqual([
		['app-ap.wrike.com', 'bearer permanent'],
	]);
});
