import { AuthMissingError } from 'corsair/core';
import { oura } from './index';

const inAnHour = () => String(Math.floor(Date.now() / 1000) + 3600);
const anHourAgo = () => String(Math.floor(Date.now() / 1000) - 3600);

type OuraPlugin = ReturnType<typeof oura>;
type Ctx = Parameters<NonNullable<OuraPlugin['keyBuilder']>>[0];

async function resolveKey(
	plugin: OuraPlugin,
	ctx: unknown,
	source: 'endpoint' | 'webhook' = 'endpoint',
): Promise<string> {
	const build = plugin.keyBuilder;
	if (!build) throw new Error('oura plugin must define keyBuilder');
	return await build(ctx as Ctx, source);
}

/** In-memory token store for oauth_2 / managed contexts. */
function tokenKeys(initial: {
	accessToken: string | null;
	expiresAt: string | null;
	refreshToken: string | null;
	clientSecret?: string;
}) {
	const store = { ...initial };
	return {
		store,
		keys: {
			get_integration_credentials: async () => ({
				client_id: 'oura-client',
				client_secret: initial.clientSecret ?? null,
				redirect_url: null,
			}),
			get_access_token: async () => store.accessToken,
			get_expires_at: async () => store.expiresAt,
			get_refresh_token: async () => store.refreshToken,
			set_access_token: async (v: string) => {
				store.accessToken = v;
			},
			set_expires_at: async (v: string) => {
				store.expiresAt = v;
			},
			set_refresh_token: async (v: string) => {
				store.refreshToken = v;
			},
			set_scope: async () => undefined,
		},
	};
}

const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'ck_prod_test',
	signingSecret: 'sec',
};

describe('oura oauthConfig', () => {
	it('points at Oura OAuth endpoints with explicit scopes and PKCE', () => {
		expect(oura().oauthConfig).toEqual({
			providerName: 'Oura',
			authUrl: 'https://cloud.ouraring.com/oauth/authorize',
			tokenUrl: 'https://api.ouraring.com/oauth/token',
			scopes: ['email', 'personal', 'daily'],
			tokenAuthMethod: 'body',
			pkce: true,
		});
	});

	it('keeps api_key as the default auth type', () => {
		expect(oura().options?.authType).toBe('api_key');
	});

	it('declares api_key, oauth_2 and managed auth', () => {
		expect(Object.keys(oura().authConfig ?? {}).sort()).toEqual([
			'api_key',
			'managed',
			'oauth_2',
		]);
	});
});

describe('oura keyBuilder: api_key', () => {
	const apiKeyCtx = (apiKey: string | null) => ({
		authType: 'api_key',
		options: {},
		tenantId: 'default',
		keys: {
			get_api_key: async () => apiKey,
			get_webhook_signature: async () => null,
		},
	});

	it('returns the stored key', async () => {
		await expect(resolveKey(oura(), apiKeyCtx('stored-key'))).resolves.toBe(
			'stored-key',
		);
	});

	it('throws AuthMissingError when no key is stored', async () => {
		await expect(resolveKey(oura(), apiKeyCtx(null))).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	});

	it('returns options.webhookSecret for webhooks', async () => {
		await expect(
			resolveKey(
				oura({ webhookSecret: 'client-secret' }),
				apiKeyCtx(null),
				'webhook',
			),
		).resolves.toBe('client-secret');
	});
});

describe('oura keyBuilder: oauth_2', () => {
	const realFetch = global.fetch;
	afterEach(() => {
		global.fetch = realFetch;
	});

	it('returns a stored access token that is still valid', async () => {
		const plugin = oura({ authType: 'oauth_2' });
		const { keys } = tokenKeys({
			accessToken: 'oauth-token',
			expiresAt: inAnHour(),
			refreshToken: 'refresh-1',
			clientSecret: 'oura-secret',
		});
		await expect(
			resolveKey(plugin, {
				authType: 'oauth_2',
				options: plugin.options,
				tenantId: 'tenant-1',
				keys,
			}),
		).resolves.toBe('oauth-token');
	});

	it('refreshes an expired token at Oura and stores the rotated refresh token', async () => {
		const fetchMock = jest.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					token_type: 'bearer',
					access_token: 'fresh-token',
					expires_in: 86400,
					refresh_token: 'refresh-2',
				}),
				{ status: 200, headers: { 'Content-Type': 'application/json' } },
			),
		);
		global.fetch = fetchMock as unknown as typeof fetch;

		const plugin = oura({ authType: 'oauth_2' });
		const { keys, store } = tokenKeys({
			accessToken: 'stale-token',
			expiresAt: anHourAgo(),
			refreshToken: 'refresh-1',
			clientSecret: 'oura-secret',
		});

		await expect(
			resolveKey(plugin, {
				authType: 'oauth_2',
				options: plugin.options,
				tenantId: 'tenant-1',
				keys,
			}),
		).resolves.toBe('fresh-token');

		expect(fetchMock).toHaveBeenCalledTimes(1);
		const [url, init] = fetchMock.mock.calls[0]!;
		expect(url).toBe('https://api.ouraring.com/oauth/token');
		const body = new URLSearchParams(String(init.body));
		expect(body.get('grant_type')).toBe('refresh_token');
		expect(body.get('refresh_token')).toBe('refresh-1');
		expect(body.get('client_id')).toBe('oura-client');
		expect(body.get('client_secret')).toBe('oura-secret');

		// Oura refresh tokens are single use: the new one must replace the old.
		expect(store.refreshToken).toBe('refresh-2');
		expect(store.accessToken).toBe('fresh-token');
	});

	it('throws AuthMissingError when the token expired and there is no refresh token', async () => {
		const plugin = oura({ authType: 'oauth_2' });
		const { keys } = tokenKeys({
			accessToken: 'stale-token',
			expiresAt: anHourAgo(),
			refreshToken: null,
			clientSecret: 'oura-secret',
		});
		await expect(
			resolveKey(plugin, {
				authType: 'oauth_2',
				options: plugin.options,
				tenantId: 'tenant-1',
				keys,
			}),
		).rejects.toMatchObject({ pluginId: 'oura', authType: 'oauth_2' });
	});
});

describe('oura keyBuilder: managed', () => {
	it('returns the Hub-managed token for a connection through Corsair', async () => {
		const plugin = oura({ authType: 'managed' });
		const { keys } = tokenKeys({
			accessToken: 'managed-token',
			expiresAt: inAnHour(),
			refreshToken: 'managed-refresh',
		});
		await expect(
			resolveKey(plugin, {
				authType: 'managed',
				options: plugin.options,
				tenantId: 'tenant-1',
				keys,
				hub,
			}),
		).resolves.toBe('managed-token');
	});

	it('asks for Hub config when managed auth has none', async () => {
		const plugin = oura({ authType: 'managed' });
		const { keys } = tokenKeys({
			accessToken: 'managed-token',
			expiresAt: inAnHour(),
			refreshToken: 'managed-refresh',
		});
		await expect(
			resolveKey(plugin, {
				authType: 'managed',
				options: plugin.options,
				tenantId: 'tenant-1',
				keys,
			}),
		).rejects.toThrow('[auth-missing:oura:managed]');
	});

	it('throws AuthMissingError when the tenant has not connected', async () => {
		const plugin = oura({ authType: 'managed' });
		const { keys } = tokenKeys({
			accessToken: null,
			expiresAt: null,
			refreshToken: null,
		});
		await expect(
			resolveKey(plugin, {
				authType: 'managed',
				options: plugin.options,
				tenantId: 'tenant-1',
				keys,
				hub,
			}),
		).rejects.toMatchObject({ pluginId: 'oura', authType: 'managed' });
	});
});
