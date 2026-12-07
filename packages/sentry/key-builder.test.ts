import { AuthMissingError } from 'corsair/core';
import { sentry } from './index';

const nowSeconds = () => Math.floor(Date.now() / 1000);
const inAnHour = () => String(nowSeconds() + 3600);
const anHourAgo = () => String(nowSeconds() - 3600);

// Each sentry({ authType }) call narrows its keyBuilder's context type, so the
// helper takes the context type from the plugin it is given.
type KeyBuilderCtx<P> = P extends {
	keyBuilder?: (ctx: infer C, ...rest: never[]) => unknown;
}
	? C
	: never;

const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'ck_prod_test',
	signingSecret: 'sec',
};

/** An in-memory account store for the OAuth fields the keyBuilder reads and writes. */
function tokenStore(initial: {
	access_token: string | null;
	expires_at: string | null;
	refresh_token: string | null;
}) {
	const store: Record<string, string | null> = { ...initial, scope: null };
	return {
		store,
		keys: {
			get_integration_credentials: async () => ({
				client_id: 'client-id',
				client_secret: 'client-secret',
				redirect_url: null,
			}),
			get_access_token: async () => store.access_token ?? null,
			get_expires_at: async () => store.expires_at ?? null,
			get_refresh_token: async () => store.refresh_token ?? null,
			set_access_token: async (v: string) => {
				store.access_token = v;
			},
			set_expires_at: async (v: string) => {
				store.expires_at = v;
			},
			set_refresh_token: async (v: string) => {
				store.refresh_token = v;
			},
			set_scope: async (v: string) => {
				store.scope = v;
			},
		},
	};
}

function ctxFor<P extends { options?: unknown }>(
	plugin: P,
	authType: 'api_key' | 'oauth_2' | 'managed',
	keys: Record<string, unknown>,
	extra: Record<string, unknown> = {},
): KeyBuilderCtx<P> {
	return {
		authType,
		options: plugin.options,
		tenantId: 'tenant-1',
		keys,
		...extra,
	} as unknown as KeyBuilderCtx<P>;
}

function jsonResponse(status: number, body: unknown) {
	return {
		ok: status >= 200 && status < 300,
		status,
		text: async () => JSON.stringify(body),
		json: async () => body,
		headers: new Headers({ 'content-type': 'application/json' }),
	} as unknown as Response;
}

const realFetch = global.fetch;
afterEach(() => {
	global.fetch = realFetch;
});

describe('sentry oauthConfig', () => {
	const { oauthConfig } = sentry();

	it('points at sentry.io with body client auth and PKCE', () => {
		expect(oauthConfig).toMatchObject({
			providerName: 'Sentry',
			authUrl: 'https://sentry.io/oauth/authorize/',
			tokenUrl: 'https://sentry.io/oauth/token/',
			tokenAuthMethod: 'body',
			pkce: true,
		});
	});

	it('asks for the scope of every operation', () => {
		const scopes = oauthConfig?.scopes ?? [];
		for (const scope of [
			'org:read',
			'org:write',
			'project:read',
			'project:write',
			'project:admin',
			'project:releases',
			'team:read',
			'team:write',
			'team:admin',
			'event:read',
			'event:write',
			'event:admin',
			'member:read',
			'member:write',
			'member:admin',
			'org:integrations',
			'org:admin',
		]) {
			expect(scopes).toContain(scope);
		}
		expect(scopes.some((s) => s.startsWith('alerts:'))).toBe(false);
	});

	it('keeps api_key as the default and accepts oauth_2 and managed', () => {
		expect(sentry().options?.authType).toBe('api_key');
		expect(Object.keys(sentry().authConfig ?? {})).toEqual([
			'api_key',
			'oauth_2',
			'managed',
		]);
	});
});

describe('sentry keyBuilder', () => {
	it('returns the stored auth token for api_key', async () => {
		const plugin = sentry();
		const ctx = ctxFor(plugin, 'api_key', {
			get_api_key: async () => 'sntryu_token',
		});
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'sntryu_token',
		);
	});

	it('raises AuthMissingError for api_key without a stored token', async () => {
		const plugin = sentry();
		const ctx = ctxFor(plugin, 'api_key', { get_api_key: async () => null });
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	});

	it('returns a stored OAuth token that is still valid', async () => {
		const plugin = sentry({ authType: 'oauth_2' });
		const { keys } = tokenStore({
			access_token: 'oauth-token',
			expires_at: inAnHour(),
			refresh_token: 'oauth-refresh',
		});
		global.fetch = jest.fn() as unknown as typeof fetch;

		await expect(
			plugin.keyBuilder?.(ctxFor(plugin, 'oauth_2', keys), 'endpoint'),
		).resolves.toBe('oauth-token');
		expect(global.fetch).not.toHaveBeenCalled();
	});

	it('refreshes an expired OAuth token at sentry.io with the secret in the body and keeps the rotated refresh token', async () => {
		const plugin = sentry({ authType: 'oauth_2' });
		const { keys, store } = tokenStore({
			access_token: 'old-token',
			expires_at: anHourAgo(),
			refresh_token: 'old-refresh',
		});
		const fetchMock = jest.fn(async () =>
			jsonResponse(200, {
				access_token: 'new-token',
				refresh_token: 'new-refresh',
				expires_in: 2591999,
				expires_at: '2027-01-04T00:00:00.000000Z',
				token_type: 'Bearer',
				scope: 'org:read project:read',
				user: { id: '1', name: 'Test', email: 'test@example.com' },
			}),
		);
		global.fetch = fetchMock as unknown as typeof fetch;

		await expect(
			plugin.keyBuilder?.(ctxFor(plugin, 'oauth_2', keys), 'endpoint'),
		).resolves.toBe('new-token');

		expect(fetchMock).toHaveBeenCalledTimes(1);
		const [url, init] = fetchMock.mock.calls[0] as unknown as [
			string,
			RequestInit,
		];
		expect(url).toBe('https://sentry.io/oauth/token/');
		const headers = init.headers as Record<string, string>;
		// Sentry refuses a request that sends client credentials both ways.
		expect(headers.Authorization).toBeUndefined();
		const body = new URLSearchParams(String(init.body));
		expect(body.get('grant_type')).toBe('refresh_token');
		expect(body.get('refresh_token')).toBe('old-refresh');
		expect(body.get('client_id')).toBe('client-id');
		expect(body.get('client_secret')).toBe('client-secret');
		// Sentry answers invalid_request when a refresh carries a scope.
		expect(body.has('scope')).toBe(false);

		expect(store.access_token).toBe('new-token');
		expect(store.refresh_token).toBe('new-refresh');
		expect(Number(store.expires_at)).toBeGreaterThan(nowSeconds() + 2590000);
	});

	it('asks for a reconnect when Sentry refuses an already rotated refresh token', async () => {
		const plugin = sentry({ authType: 'oauth_2' });
		const { keys } = tokenStore({
			access_token: 'old-token',
			expires_at: anHourAgo(),
			refresh_token: 'spent-refresh',
		});
		global.fetch = jest.fn(async () =>
			jsonResponse(400, { error: 'invalid_grant' }),
		) as unknown as typeof fetch;

		await expect(
			plugin.keyBuilder?.(ctxFor(plugin, 'oauth_2', keys), 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('returns the Hub-managed token for a connection through Corsair', async () => {
		const plugin = sentry({ authType: 'managed' });
		const { keys } = tokenStore({
			access_token: 'managed-token',
			expires_at: inAnHour(),
			refresh_token: 'managed-refresh',
		});
		global.fetch = jest.fn() as unknown as typeof fetch;

		await expect(
			plugin.keyBuilder?.(ctxFor(plugin, 'managed', keys, { hub }), 'endpoint'),
		).resolves.toBe('managed-token');
		expect(global.fetch).not.toHaveBeenCalled();
	});

	it('refreshes an expired managed token through Hub as the sentry plugin', async () => {
		const plugin = sentry({ authType: 'managed' });
		const { keys, store } = tokenStore({
			access_token: 'old-token',
			expires_at: anHourAgo(),
			refresh_token: 'old-refresh',
		});
		const fetchMock = jest.fn(async () =>
			jsonResponse(200, {
				access_token: 'hub-token',
				refresh_token: 'hub-refresh',
				expires_in: 2591999,
			}),
		);
		global.fetch = fetchMock as unknown as typeof fetch;

		await expect(
			plugin.keyBuilder?.(ctxFor(plugin, 'managed', keys, { hub }), 'endpoint'),
		).resolves.toBe('hub-token');

		const [url, init] = fetchMock.mock.calls[0] as unknown as [
			string,
			RequestInit,
		];
		expect(url).toBe('https://hub.test/oauth/refresh');
		expect(JSON.parse(String(init.body))).toEqual({
			plugin: 'sentry',
			tenantId: 'tenant-1',
			refresh_token: 'old-refresh',
		});
		expect(store.refresh_token).toBe('hub-refresh');
	});

	it('needs Hub config for managed auth', async () => {
		const plugin = sentry({ authType: 'managed' });
		const { keys } = tokenStore({
			access_token: 'managed-token',
			expires_at: inAnHour(),
			refresh_token: 'managed-refresh',
		});
		await expect(
			plugin.keyBuilder?.(ctxFor(plugin, 'managed', keys), 'endpoint'),
		).rejects.toThrow('[auth-missing:sentry:managed]');
	});
});
