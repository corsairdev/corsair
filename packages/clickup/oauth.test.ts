import { AuthMissingError } from 'corsair/core';
import { request } from 'corsair/http';
import { buildOAuthAuthorizeUrl } from 'corsair/oauth';
import { clickupAuthorization, makeClickupRequest } from './client';
import { TasksEndpoints } from './endpoints';
import { clickup, clickupAuthConfig } from './index';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn().mockResolvedValue({}),
}));

const mockRequest = request as jest.MockedFunction<typeof request>;

const AUTH_URL = 'https://app.clickup.com/api';
const TOKEN_URL = 'https://api.clickup.com/api/v2/oauth/token';

const now = () => Math.floor(Date.now() / 1000);

type Plugin = ReturnType<typeof clickup>;
type Ctx = Parameters<NonNullable<Plugin['keyBuilder']>>[0];

// unknown: each test builds only the context fields its auth type reads, so the
// partial context is cast to the keyBuilder's parameter type below.
function resolveKey(plugin: Plugin, ctx: Record<string, unknown>) {
	if (!plugin.keyBuilder) throw new Error('clickup must define keyBuilder');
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

describe('clickup OAuth config', () => {
	const plugin = clickup();

	it('keeps api_key as the default auth type', () => {
		expect(plugin.options?.authType).toBe('api_key');
	});

	it('uses the endpoints in ClickUp OAuth docs, with no scopes', () => {
		expect(plugin.oauthConfig).toEqual({
			providerName: 'ClickUp',
			authUrl: AUTH_URL,
			tokenUrl: TOKEN_URL,
			scopes: [],
			tokenAuthMethod: 'body',
		});
	});

	it('builds a sign-in link with no scopes (the user picks Workspaces instead)', () => {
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
		expect(url.searchParams.get('scope')).toBe('');
	});

	it('offers api_key, oauth_2 and managed with the same account fields', () => {
		expect(Object.keys(clickupAuthConfig)).toEqual([
			'api_key',
			'oauth_2',
			'managed',
		]);
		for (const authType of ['api_key', 'oauth_2', 'managed'] as const) {
			expect(clickupAuthConfig[authType]).toEqual(clickupAuthConfig.api_key);
		}
	});
});

describe('clickup keyBuilder', () => {
	it('returns the stored API key for api_key', async () => {
		const plugin = clickup();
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
		const plugin = clickup({ authType: 'managed', key: 'stale-api-key' });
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
		const plugin = clickup({ authType: 'oauth_2', key: 'supplied-token' });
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

	it('uses a stored oauth_2 access token without calling ClickUp', async () => {
		const plugin = clickup({ authType: 'oauth_2' });
		const keys = tokenKeys({
			accessToken: 'access-1',
			expiresAt: null,
			refreshToken: null,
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

	it('asks for a reconnect when oauth_2 has no token', async () => {
		const plugin = clickup({ authType: 'oauth_2' });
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
		const plugin = clickup({ authType: 'managed' });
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
		const plugin = clickup({ authType: 'managed' });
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
		).rejects.toThrow('[auth-missing:clickup:managed]');
	});
});

describe('ClickUp Authorization header', () => {
	const headerOf = () =>
		(mockRequest.mock.calls[0]![0].HEADERS as Record<string, string>)
			.Authorization;

	it('sends a personal API token raw, as ClickUp expects', async () => {
		await makeClickupRequest('user', {
			key: 'pk_1',
			options: { authType: 'api_key' },
		});
		expect(headerOf()).toBe('pk_1');
	});

	it('sends a bare token raw (no auth type given)', async () => {
		await makeClickupRequest('user', 'pk_1');
		expect(headerOf()).toBe('pk_1');
	});

	it.each(['oauth_2', 'managed'] as const)(
		'sends a %s access token as a bearer token',
		async (authType) => {
			await makeClickupRequest('user', {
				key: 'access-1',
				options: { authType },
			});
			expect(headerOf()).toBe('Bearer access-1');
		},
	);

	it('uploads attachments with the same scheme', async () => {
		expect(clickupAuthorization({ key: 'pk_1' })).toBe('pk_1');
		fetchSpy.mockResolvedValue(
			new Response(JSON.stringify({ id: 'att-1', title: 'a.txt' }), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		await TasksEndpoints.attachmentsCreate(
			{
				key: 'access-1',
				$getAccountId: () => Promise.resolve('acct'),
				options: { authType: 'managed' },
			},
			{ task_id: 't1', filename: 'a.txt', file_base64: 'aGk=' },
		).catch(() => undefined);
		const init = fetchSpy.mock.calls[0]![1] as RequestInit;
		expect((init.headers as Record<string, string>).Authorization).toBe(
			'Bearer access-1',
		);
	});
});

describe('clickup options.key without an auth type in the context', () => {
	it('falls back to the configured auth type, so a stale key is not sent', async () => {
		const plugin = clickup({ authType: 'managed', key: 'stale-api-key' });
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
