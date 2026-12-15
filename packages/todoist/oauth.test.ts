import { AuthMissingError } from 'corsair/core';
import { request } from 'corsair/http';
import { buildOAuthAuthorizeUrl } from 'corsair/oauth';
import { makeTodoistRequest } from './client';
import { todoist, todoistAuthConfig } from './index';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn().mockResolvedValue({}),
}));

const mockRequest = request as jest.MockedFunction<typeof request>;

const AUTH_URL = 'https://app.todoist.com/oauth/authorize';
const TOKEN_URL = 'https://api.todoist.com/oauth/access_token';

const now = () => Math.floor(Date.now() / 1000);

type Plugin = ReturnType<typeof todoist>;
type Ctx = Parameters<NonNullable<Plugin['keyBuilder']>>[0];

// unknown: each test builds only the context fields its auth type reads, so the
// partial context is cast to the keyBuilder's parameter type below.
function resolveKey(plugin: Plugin, ctx: Record<string, unknown>) {
	if (!plugin.keyBuilder) throw new Error('todoist must define keyBuilder');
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

describe('todoist OAuth config', () => {
	const plugin = todoist();

	it('keeps api_key as the default auth type', () => {
		expect(plugin.options?.authType).toBe('api_key');
	});

	it('uses the endpoints in Todoist OAuth docs, with client credentials in the body', () => {
		expect(plugin.oauthConfig).toEqual({
			providerName: 'Todoist',
			authUrl: AUTH_URL,
			tokenUrl: TOKEN_URL,
			scopes: ['data:read_write,data:delete,project:delete'],
			tokenAuthMethod: 'body',
		});
	});

	it('builds a sign-in link with comma-separated scopes, as Todoist reads them', () => {
		const url = new URL(
			buildOAuthAuthorizeUrl({
				oauthConfig: plugin.oauthConfig!,
				clientId: 'client-id',
				redirectUri: 'https://auth.corsair.dev/oauth/callback',
				state: 'state-1',
			}),
		);
		expect(url.origin + url.pathname).toBe(AUTH_URL);
		expect(url.searchParams.get('client_id')).toBe('client-id');
		expect(url.searchParams.get('response_type')).toBe('code');
		expect(url.searchParams.get('scope')).toBe(
			'data:read_write,data:delete,project:delete',
		);
	});

	it('offers api_key, oauth_2 and managed with the same account fields', () => {
		expect(Object.keys(todoistAuthConfig)).toEqual([
			'api_key',
			'oauth_2',
			'managed',
		]);
		for (const authType of ['api_key', 'oauth_2', 'managed'] as const) {
			expect(todoistAuthConfig[authType]).toEqual(todoistAuthConfig.api_key);
		}
	});
});

describe('todoist keyBuilder', () => {
	it('returns the stored API key for api_key', async () => {
		const plugin = todoist();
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
		const plugin = todoist({ authType: 'managed', key: 'stale-api-key' });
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
		const plugin = todoist({ authType: 'oauth_2', key: 'supplied-token' });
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

	it('uses a stored oauth_2 access token without calling Todoist', async () => {
		const plugin = todoist({ authType: 'oauth_2' });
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

	it("refreshes an expired oauth_2 token at Todoist's token URL and keeps the rotated refresh token", async () => {
		const plugin = todoist({ authType: 'oauth_2' });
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
		const plugin = todoist({ authType: 'oauth_2' });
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
		const plugin = todoist({ authType: 'managed' });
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
		const plugin = todoist({ authType: 'managed' });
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
		).rejects.toThrow('[auth-missing:todoist:managed]');
	});
});

describe('Todoist Authorization header', () => {
	it('sends every kind of token as a bearer token', async () => {
		await makeTodoistRequest('projects', 'token-1');
		const headers = mockRequest.mock.calls[0]![0].HEADERS as Record<
			string,
			string
		>;
		expect(headers.Authorization).toBe('Bearer token-1');
	});
});

describe('todoist options.key without an auth type in the context', () => {
	it('falls back to the configured auth type, so a stale key is not sent', async () => {
		const plugin = todoist({ authType: 'managed', key: 'stale-api-key' });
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
