import { AuthMissingError } from 'corsair/core';
import { request } from 'corsair/http';
import { buildOAuthAuthorizeUrl, pkceChallenge } from 'corsair/oauth';
import { makeMondayRequest, mondayAuthorization } from './client';
import { monday, mondayAuthConfig, mondayOAuthScopes } from './index';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn().mockResolvedValue({ data: {} }),
}));

const mockRequest = request as jest.MockedFunction<typeof request>;

const AUTH_URL = 'https://auth.monday.com/oauth2/authorize';
const TOKEN_URL = 'https://auth.monday.com/oauth_ms/oauth/token';

const now = () => Math.floor(Date.now() / 1000);

type Plugin = ReturnType<typeof monday>;
type Ctx = Parameters<NonNullable<Plugin['keyBuilder']>>[0];

// unknown: each test builds only the context fields its auth type reads, so the
// partial context is cast to the keyBuilder's parameter type below.
function resolveKey(plugin: Plugin, ctx: Record<string, unknown>) {
	if (!plugin.keyBuilder) throw new Error('monday must define keyBuilder');
	return plugin.keyBuilder(ctx as unknown as Ctx, 'endpoint');
}

function tokenKeys(stored: {
	accessToken: string | null;
	expiresAt: number | null;
	refreshToken: string | null;
}) {
	return {
		get_integration_credentials: jest.fn().mockResolvedValue({
			client_id: 'client-id',
			client_secret: 'client-secret',
		}),
		get_access_token: jest.fn().mockResolvedValue(stored.accessToken),
		get_expires_at: jest
			.fn()
			.mockResolvedValue(
				stored.expiresAt === null ? null : String(stored.expiresAt),
			),
		get_refresh_token: jest.fn().mockResolvedValue(stored.refreshToken),
		set_access_token: jest.fn().mockResolvedValue(undefined),
		set_refresh_token: jest.fn().mockResolvedValue(undefined),
		set_expires_at: jest.fn().mockResolvedValue(undefined),
	};
}

const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'ck_prod_test',
	signingSecret: 'sec',
};

let fetchSpy: jest.SpyInstance;

beforeEach(() => {
	mockRequest.mockClear();
	fetchSpy = jest.spyOn(global, 'fetch');
});

afterEach(() => {
	fetchSpy.mockRestore();
});

describe('monday OAuth config', () => {
	const plugin = monday();

	it('keeps api_key as the default auth type', () => {
		expect(plugin.options?.authType).toBe('api_key');
	});

	it('uses the OAuth 2.1 endpoints with PKCE and client credentials in the body', () => {
		expect(plugin.oauthConfig).toEqual({
			providerName: 'monday.com',
			authUrl: AUTH_URL,
			tokenUrl: TOKEN_URL,
			scopes: [...mondayOAuthScopes],
			tokenAuthMethod: 'body',
			pkce: true,
			authParams: { force_install_if_needed: 'true' },
		});
	});

	it('builds a sign-in link with space-separated scopes, an S256 challenge and the install prompt', () => {
		const verifier = 'v'.repeat(64);
		const url = new URL(
			buildOAuthAuthorizeUrl({
				oauthConfig: plugin.oauthConfig!,
				clientId: 'client-id',
				redirectUri: 'https://auth.corsair.dev/oauth/callback',
				state: 'state-1',
				codeVerifier: verifier,
			}),
		);
		expect(url.origin + url.pathname).toBe(AUTH_URL);
		expect(url.searchParams.get('client_id')).toBe('client-id');
		expect(url.searchParams.get('response_type')).toBe('code');
		expect(url.searchParams.get('scope')).toBe(mondayOAuthScopes.join(' '));
		expect(url.searchParams.get('code_challenge_method')).toBe('S256');
		expect(url.searchParams.get('code_challenge')).toBe(
			pkceChallenge(verifier),
		);
		expect(url.searchParams.get('force_install_if_needed')).toBe('true');
	});

	it('offers api_key, oauth_2 and managed with the same account fields', () => {
		expect(Object.keys(mondayAuthConfig)).toEqual([
			'api_key',
			'oauth_2',
			'managed',
		]);
		for (const authType of ['api_key', 'oauth_2', 'managed'] as const) {
			expect(mondayAuthConfig[authType]).toEqual(mondayAuthConfig.api_key);
		}
	});
});

describe('monday keyBuilder', () => {
	it('returns the stored API key for api_key', async () => {
		const plugin = monday();
		await expect(
			resolveKey(plugin, {
				authType: 'api_key',
				options: plugin.options,
				tenantId: 'default',
				keys: { get_api_key: async () => 'api-key-1' },
			}),
		).resolves.toBe('api-key-1');
	});

	it('does not let a key in options stand in for the managed token', async () => {
		const plugin = monday({ authType: 'managed', key: 'stale-api-key' });
		const keys = tokenKeys({
			accessToken: 'access-1',
			expiresAt: null,
			refreshToken: null,
		});
		const result = await Promise.resolve(
			resolveKey(plugin, {
				authType: 'managed',
				options: plugin.options,
				tenantId: 'default',
				keys,
			}),
			// unknown: a rejected promise's reason has no static type.
		).catch((e: unknown) => e);
		expect(result).not.toBe('stale-api-key');
	});

	it('uses a key supplied in options as the oauth_2 token', async () => {
		const plugin = monday({ authType: 'oauth_2', key: 'supplied-token' });
		await expect(
			resolveKey(plugin, {
				authType: 'oauth_2',
				options: plugin.options,
				tenantId: 'default',
				keys: tokenKeys({
					accessToken: null,
					expiresAt: null,
					refreshToken: null,
				}),
			}),
		).resolves.toBe('supplied-token');
	});

	it('still uses a key in options for api_key', async () => {
		const plugin = monday({ key: 'inline-key' });
		await expect(
			resolveKey(plugin, {
				authType: 'api_key',
				options: plugin.options,
				tenantId: 'default',
				keys: { get_api_key: async () => 'stored-key' },
			}),
		).resolves.toBe('inline-key');
	});

	it('uses a stored oauth_2 access token without calling monday.com', async () => {
		const plugin = monday({ authType: 'oauth_2' });
		const keys = tokenKeys({
			accessToken: 'access-1',
			expiresAt: now() + 3600,
			refreshToken: 'refresh-1',
		});
		await expect(
			resolveKey(plugin, {
				authType: 'oauth_2',
				options: plugin.options,
				tenantId: 'default',
				keys,
			}),
		).resolves.toBe('access-1');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it("refreshes an expired oauth_2 token at monday.com's token URL and keeps the rotated refresh token", async () => {
		const plugin = monday({ authType: 'oauth_2' });
		const keys = tokenKeys({
			accessToken: 'access-old',
			expiresAt: now() - 60,
			refreshToken: 'refresh-old',
		});
		fetchSpy.mockResolvedValue(
			new Response(
				JSON.stringify({
					token_type: 'bearer',
					access_token: 'access-new',
					refresh_token: 'refresh-new',
					expires_in: 3600,
				}),
				{ status: 200, headers: { 'Content-Type': 'application/json' } },
			),
		);

		await expect(
			resolveKey(plugin, {
				authType: 'oauth_2',
				options: plugin.options,
				tenantId: 'default',
				keys,
			}),
		).resolves.toBe('access-new');

		expect(fetchSpy).toHaveBeenCalledTimes(1);
		const [url, init] = fetchSpy.mock.calls[0]!;
		expect(url).toBe(TOKEN_URL);
		const body = new URLSearchParams(init.body as URLSearchParams);
		expect(body.get('grant_type')).toBe('refresh_token');
		expect(body.get('refresh_token')).toBe('refresh-old');
		expect(body.get('client_id')).toBe('client-id');
		expect(body.get('client_secret')).toBe('client-secret');
		expect(keys.set_access_token).toHaveBeenCalledWith('access-new');
		expect(keys.set_refresh_token).toHaveBeenCalledWith('refresh-new');
	});

	it('asks for a reconnect when oauth_2 has no token', async () => {
		const plugin = monday({ authType: 'oauth_2' });
		await expect(
			resolveKey(plugin, {
				authType: 'oauth_2',
				options: plugin.options,
				tenantId: 'default',
				keys: tokenKeys({
					accessToken: null,
					expiresAt: null,
					refreshToken: null,
				}),
			}),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('returns the Hub-managed token when connected through Corsair', async () => {
		const plugin = monday({ authType: 'managed' });
		const keys = tokenKeys({
			accessToken: 'managed-access',
			expiresAt: now() + 3600,
			refreshToken: 'managed-refresh',
		});
		await expect(
			resolveKey(plugin, {
				authType: 'managed',
				options: plugin.options,
				tenantId: 'default',
				keys,
				hub,
			}),
		).resolves.toBe('managed-access');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('requires Hub config for managed auth', async () => {
		const plugin = monday({ authType: 'managed' });
		await expect(
			resolveKey(plugin, {
				authType: 'managed',
				options: plugin.options,
				tenantId: 'default',
				keys: tokenKeys({
					accessToken: 'managed-access',
					expiresAt: now() + 3600,
					refreshToken: 'managed-refresh',
				}),
			}),
		).rejects.toThrow('[auth-missing:monday:managed]');
	});
});

describe('monday.com Authorization header', () => {
	const headerOf = () =>
		(mockRequest.mock.calls[0]![0].HEADERS as Record<string, string>)
			.Authorization;

	it('sends an API key raw, as monday.com expects', async () => {
		await makeMondayRequest('query { me { id } }', {
			key: 'api-key-1',
			options: { authType: 'api_key' },
		});
		expect(headerOf()).toBe('api-key-1');
	});

	it('sends a bare key raw (no auth type given)', async () => {
		await makeMondayRequest('query { me { id } }', 'api-key-1');
		expect(headerOf()).toBe('api-key-1');
	});

	it.each(['oauth_2', 'managed'] as const)(
		'sends a %s access token as a bearer token',
		async (authType) => {
			await makeMondayRequest('query { me { id } }', {
				key: 'access-1',
				options: { authType },
			});
			expect(headerOf()).toBe('Bearer access-1');
		},
	);

	it('asks for the scopes the endpoints use', () => {
		for (const scope of [
			'boards:write',
			'items:write',
			'updates:write',
			'webhooks:write',
			'users:read',
			'workspaces:read',
		]) {
			expect(mondayOAuthScopes).toContain(scope);
		}
		expect(mondayAuthorization('k')).toBe('k');
	});
});

describe('monday options.key without an auth type in the context', () => {
	it('falls back to the configured auth type, so a stale key is not sent', async () => {
		const plugin = monday({ authType: 'managed', key: 'stale-api-key' });
		// Core leaves authType off the context when no database is configured.
		// never: a partial context cast to the keyBuilder's parameter type.
		const ctx = { options: plugin.options, tenantId: 'default' } as never;
		const result = await Promise.resolve(
			plugin.keyBuilder?.(ctx, 'endpoint'),
			// unknown: a rejected promise's reason has no static type.
		).catch((e: unknown) => e);
		expect(result).not.toBe('stale-api-key');
	});
});
