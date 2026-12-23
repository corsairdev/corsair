import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { exchangeHomeAssistantCode, instance, unpack } from './auth';
import { homeassistant } from './index';
import { smoke } from './smoke';

const baseUrl = 'https://home.example.org:8123';
const client = 'https://app.example.org/';
const status = { message: 'API running.' };
it('exchanges the PKCE verifier without a client secret', async () => {
	const token = {
		access_token: 'first',
		refresh_token: 'old',
		expires_in: 1800,
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(token));
	expect(
		await exchangeHomeAssistantCode(baseUrl, client, 'code', 'verifier'),
	).toEqual(token);
	expect(fetcher).toHaveBeenCalledWith(
		baseUrl + '/auth/token',
		expect.objectContaining({ method: 'POST', redirect: 'error' }),
	);
	expect(
		Object.fromEntries(fetcher.mock.calls[0]![1]?.body as URLSearchParams),
	).toEqual({
		grant_type: 'authorization_code',
		code: 'code',
		client_id: client,
		code_verifier: 'verifier',
	});
});
it('renews once after a 401, saves a rotated token and keeps the instance on retry', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'homeassistant', 'north');
		const provider = homeassistant({ authType: 'oauth_2', baseUrl });
		expect(provider.oauthConfig).toMatchObject({
			authUrl: baseUrl + '/auth/authorize',
			pkce: true,
			scopes: [],
		});
		const app = createCorsair({
			plugins: [provider],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.homeassistant.issue_new_dek();
		await app.keys.homeassistant.set_client_id(client);
		const account = app.withTenant('north').homeassistant;
		await account.keys.issue_new_dek();
		await account.keys.set_base_url(baseUrl);
		await account.keys.set_access_token('first');
		await account.keys.set_refresh_token('old');
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({}, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'second',
					refresh_token: 'next',
					expires_in: 1800,
				}),
			)
			.mockResolvedValueOnce(Response.json(status));
		expect(await account.api.system.status({})).toEqual(status);
		expect(fetcher.mock.calls.map(([url]) => String(url))).toEqual([
			baseUrl + '/api/',
			baseUrl + '/auth/token',
			baseUrl + '/api/',
		]);
		expect(
			new Headers(fetcher.mock.calls[2]![1]?.headers).get('Authorization'),
		).toBe('Bearer second');
		expect(
			Object.fromEntries(fetcher.mock.calls[1]![1]?.body as URLSearchParams),
		).toEqual({
			client_id: client,
			grant_type: 'refresh_token',
			refresh_token: 'old',
		});
		expect(await account.keys.get_refresh_token()).toBe('next');
	} finally {
		cleanup();
	}
});
it('checks the stored connection without a live device', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(status));
	expect(await smoke('stored', baseUrl)).toEqual(status);
	expect(
		new Headers(fetcher.mock.calls[0]![1]?.headers).get('Authorization'),
	).toBe('Bearer stored');
});
it('uses default options per field and isolates selected accounts, tenants and managed credentials', async () => {
	const provider = homeassistant({ baseUrl, key: 'inline' });
	const build = provider.keyBuilder!;
	const context = {
		tenantId: 'default',
		hasExplicitAccount: false,
		authType: 'api_key',
		keys: { get_base_url: async () => null, get_api_key: async () => 'stored' },
	};
	expect(unpack(await build(context as never, 'endpoint'))).toEqual({
		base: baseUrl,
		access: 'stored',
	});
	for (const change of [
		{ tenantId: 'other' },
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: undefined },
		{ authType: 'managed' },
	]) {
		await expect(
			build({ ...context, ...change } as never, 'endpoint'),
		).rejects.toThrow('base_url');
	}
	await expect(
		homeassistant({ authType: 'managed', baseUrl, key: 'inline' }).keyBuilder!(
			context as never,
			'endpoint',
		),
	).rejects.toThrow('base_url');
});
it('rejects malformed keys, userinfo and remote cleartext and preserves proxy prefixes', async () => {
	expect(instance(baseUrl)).toBe(baseUrl);
	expect(instance(baseUrl + '/ha/profile/security?view=1#keys')).toBe(
		baseUrl + '/ha',
	);
	expect(instance('http://127.0.0.1:8123/dashboard-home/1')).toBe(
		'http://127.0.0.1:8123',
	);
	expect(instance('ha.example.org/ha/config/dashboard')).toBe(
		'https://ha.example.org/ha',
	);
	for (const value of [
		'http://ha.example.org',
		'https://me@host',
		'https://host\\a',
		'ftp://host',
	])
		expect(() => instance(value)).toThrow();
	await expect(
		createCorsair({
			plugins: [homeassistant({ baseUrl, key: 'bad\nsecret' })],
		}).homeassistant.api.system.status({}),
	).rejects.toThrow('access_token');
});

it('guards a refreshed account and installs a second renewal for a rejected fresh token', async () => {
	const saved = jest.fn().mockResolvedValue(undefined);
	const claim = jest
		.fn()
		.mockResolvedValue({ lease: 'lease', accountId: 'account' });
	const ctx: { _refreshAuth?: () => Promise<string> } = {};
	const keys = {
		get_base_url: async () => baseUrl,
		get_access_token: async () => 'old',
		get_refresh_token: async () => 'refresh',
		get_expires_at: async () => '1',
		getManagedAccountId: async () => 'account',
		saveManagedTokens: saved,
		claimOAuthRefresh: claim,
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				access_token: 'fresh',
				refresh_token: 'rotated',
				expires_in: 1800,
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'again', expires_in: 1800 }),
		);
	const { localGrant } = await import('./auth');
	expect(await localGrant(keys, baseUrl, 'client', ctx)).toBe('fresh');
	expect(saved).toHaveBeenCalledWith(
		expect.objectContaining({
			access_token: 'fresh',
			refresh_token: 'rotated',
		}),
		expect.any(String),
		{
			lease: 'lease',
			accountId: 'account',
			accessToken: 'old',
			refreshToken: 'refresh',
		},
	);
	expect(await ctx._refreshAuth?.()).toContain('again');
	expect(claim).toHaveBeenLastCalledWith({
		accountId: 'account',
		accessToken: 'fresh',
		refreshToken: 'rotated',
	});
});

it('does not send an OAuth grant if the instance changed during key selection', async () => {
	const build = homeassistant({ authType: 'oauth_2', baseUrl }).keyBuilder!;
	const fetcher = jest.spyOn(globalThis, 'fetch');
	const keys = {
		get_base_url: jest
			.fn()
			.mockResolvedValueOnce(baseUrl)
			.mockResolvedValueOnce('https://new.example.org'),
		get_integration_credentials: async () => ({ client_id: client }),
		get_access_token: async () => 'other-instance',
		get_refresh_token: async () => 'other-refresh',
		get_expires_at: async () => null,
	};
	await expect(
		build(
			{ tenantId: 'north', authType: 'oauth_2', keys } as never,
			'endpoint',
		),
	).rejects.toThrow('base_url');
	expect(fetcher).not.toHaveBeenCalled();
});
