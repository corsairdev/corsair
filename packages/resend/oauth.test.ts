import { randomBytes } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { resend } from './index';

const HUB = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'mock-project',
	signingSecret: 'mock-secret',
};
const HUB_REFRESH = 'https://hub.test/oauth/refresh';
const TOKEN_URL = 'https://api.resend.com/oauth/token';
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
	await createIntegrationAndAccount(testDb.db, 'resend', 'default');
	const kek = randomBytes(32).toString('base64');
	const create = () =>
		createCorsair({
			// The key belongs to whoever set up the plugin: a sign-in must not send it.
			plugins: [resend({ authType, key: 'owner-key' })],
			database: testDb.db,
			kek,
			hub: HUB,
		});
	const corsair = create();
	await corsair.keys.resend.issue_new_dek();
	if (authType === 'oauth_2') {
		// The integration's setters depend on the auth type, which is a union here.
		const app = corsair.keys.resend as unknown as Record<
			string,
			(value: string) => Promise<void>
		>;
		await app.set_client_id!('app-id');
		await app.set_client_secret!('app-secret');
	}
	const keys = corsair.resend.keys;
	if (connected) {
		await keys.issue_new_dek();
		await keys.set_access_token('first');
		await keys.set_refresh_token('refresh-1');
		await keys.set_expires_at(
			String(Math.floor(Date.now() / 1000) + expiresIn),
		);
	}
	return { api: corsair.resend.api, corsair, keys, create };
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
		if (!url.hostname.endsWith('api.resend.com')) return Response.json({});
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
		{ statusCode: 401, name: 'validation_error', message: 'Token expired' },
		{ status: 401 },
	);
const segments = () => Response.json({ object: 'list', data: [] });

it('describes the Resend sign-in and keeps the API key as the default', () => {
	expect(resend().options?.authType).toBe('api_key');
	expect(resend({ authType: 'managed' }).oauthConfig).toEqual({
		providerName: 'Resend',
		authUrl: 'https://api.resend.com/oauth/authorize',
		tokenUrl: TOKEN_URL,
		scopes: ['full_access'],
		tokenAuthMethod: 'basic',
		requiresRegisteredRedirect: true,
		pkce: true,
	});
});

describe.each(MODES)('%s', (authType) => {
	it('sends the signed-in token, never the key option', async () => {
		const { api } = await signIn(authType);
		const calls = wire(renewals(), segments);
		await api.domains.list({});
		expect(calls.map((call) => call.token)).toEqual(['Bearer first']);
	});

	// Resend revokes the sign-in when a refresh token is used a second time.
	it('renews an expired token once for many calls at the same time', async () => {
		const { api, keys } = await signIn(authType, { expiresIn: -60 });
		const renew = renewals();
		const savedWhenUsed: (string | null)[] = [];
		const calls = wire(renew, async () => {
			savedWhenUsed.push(await keys.get_refresh_token());
			return segments();
		});
		await Promise.all(Array.from({ length: 8 }, () => api.domains.list({})));
		expect(renew.spent).toEqual(['refresh-1']);
		expect(calls.map((call) => call.token)).toEqual(
			Array(8).fill('Bearer access-1'),
		);
		// The new refresh token is stored before Resend sees the new access token.
		expect(savedWhenUsed).toEqual(Array(8).fill('refresh-2'));
	});

	it('renews once for two workers that share the database', async () => {
		const { api, create } = await signIn(authType, { expiresIn: -60 });
		const other = create().resend.api;
		const renew = renewals();
		const calls = wire(renew, segments);
		await Promise.all([
			api.domains.list({}),
			other.domains.list({}),
			api.domains.list({}),
			other.domains.list({}),
		]);
		expect(renew.spent).toEqual(['refresh-1']);
		expect(new Set(calls.map((call) => call.token))).toEqual(
			new Set(['Bearer access-1']),
		);
	});

	it('renews once when many calls are refused at the same time', async () => {
		const { api, keys } = await signIn(authType);
		const renew = renewals();
		wire(renew, ({ token }) =>
			token === 'Bearer access-1' ? segments() : refused(),
		);
		await Promise.all(Array.from({ length: 5 }, () => api.domains.list({})));
		expect(renew.spent).toEqual(['refresh-1']);
		expect(await keys.get_refresh_token()).toBe('refresh-2');
	});

	it('sends the latest refresh token at the next renewal', async () => {
		const { api, keys } = await signIn(authType, { expiresIn: -60 });
		const renew = renewals();
		wire(renew, segments);
		await api.domains.list({});
		await keys.set_expires_at('1');
		await api.domains.list({});
		expect(renew.spent).toEqual(['refresh-1', 'refresh-2']);
	});

	it.each([
		['a hand-written write', 'emails'],
		['a generated write', 'segments'],
	])('repeats %s once with a new token after a 401', async (_, path) => {
		const { api } = await signIn(authType);
		const renew = renewals();
		const calls = wire(renew, ({ token }) =>
			token === 'Bearer access-1'
				? Response.json({
						object: 'segment',
						id: 'seg_1',
						name: 'VIP',
						data: [],
					})
				: refused(),
		);
		await (path === 'emails'
			? api.emails.batch({
					emails: [
						{
							from: 'a@example.com',
							to: 'b@example.com',
							subject: 'Hi',
							text: 'Hi',
						},
					],
				})
			: api.segments.create({ name: 'VIP' }));
		expect(calls.map((call) => [call.method, call.token])).toEqual([
			['POST', 'Bearer first'],
			['POST', 'Bearer access-1'],
		]);
		expect(renew.spent).toHaveLength(1);
	});

	it('uses the new token for the rest of the same operation', async () => {
		const { api } = await signIn(authType);
		const calls = wire(renewals(), ({ token }) =>
			token === 'Bearer access-1'
				? Response.json({ object: 'contact', id: 'c1', email: 'a@example.com' })
				: refused(),
		);
		await api.contacts.create({ email: 'a@example.com' });
		expect(calls.map((call) => [call.method, call.token])).toEqual([
			['POST', 'Bearer first'],
			['POST', 'Bearer access-1'],
			['GET', 'Bearer access-1'],
		]);
	});

	it('renews for the read that follows a contact write, without repeating the write', async () => {
		const { api } = await signIn(authType);
		const calls = wire(renewals(), ({ method, token }) =>
			method === 'POST' || token === 'Bearer access-1'
				? Response.json({ object: 'contact', id: 'c1', email: 'a@example.com' })
				: refused(),
		);
		await api.contacts.create({ email: 'a@example.com' });
		expect(calls.map((call) => [call.method, call.token])).toEqual([
			['POST', 'Bearer first'],
			['GET', 'Bearer first'],
			['GET', 'Bearer access-1'],
		]);
	});

	it.each([
		[401, 2],
		[403, 1],
	])('sends a write refused with %i %i time(s)', async (status, sends) => {
		const { api } = await signIn(authType);
		const calls = wire(renewals(), () =>
			Response.json({ name: 'validation_error', message: 'No' }, { status }),
		);
		await expect(
			api.emails.send({
				from: 'a@example.com',
				to: 'b@example.com',
				subject: 'Hi',
				text: 'Hi',
			}),
		).rejects.toMatchObject({ status });
		expect(calls).toHaveLength(sends);
	});

	it('asks for a sign-in when nobody has connected, without calling Resend', async () => {
		const { api } = await signIn(authType, { connected: false });
		const calls = wire(renewals(), segments);
		await expect(api.domains.list({})).rejects.toMatchObject({
			name: 'AuthMissingError',
			authType,
		});
		expect(calls).toEqual([]);
	});

	it('refuses a context of another auth type, and still reads the webhook secret', async () => {
		const plugin = resend({ authType, key: 'owner-key' });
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
		const keys = { get_webhook_signature: async () => 'whsec_mock' };
		await expect(
			plugin.keyBuilder!(
				{ tenantId: 'default', authType, keys } as never,
				'webhook',
			),
		).resolves.toBe('whsec_mock');
	});
});

it('renews with the app credentials in a Basic header only', async () => {
	const { api } = await signIn('oauth_2', { expiresIn: -60 });
	wire(renewals(), segments);
	await api.domains.list({});
	const renewal = jest
		.mocked(globalThis.fetch)
		.mock.calls.find(([url]) => String(url) === TOKEN_URL);
	expect(new Headers(renewal?.[1]?.headers).get('Authorization')).toBe(
		`Basic ${Buffer.from('app-id:app-secret').toString('base64')}`,
	);
	expect(String(renewal?.[1]?.body)).toBe(
		'grant_type=refresh_token&refresh_token=refresh-1',
	);
});

it('asks for a new sign-in when Resend has revoked the grant', async () => {
	const { api } = await signIn('oauth_2', { expiresIn: -60 });
	wire(
		renewals(() => Response.json({ error: 'invalid_grant' }, { status: 400 })),
		segments,
	);
	const error = await api.domains.list({}).then(
		() => undefined,
		(reason: Error) => reason,
	);
	expect(error).toMatchObject({ name: 'AuthMissingError', reason: 'revoked' });
	expect(error?.message).not.toMatch(/first|refresh-1|app-secret/);
});
