import { AuthMissingError } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import { buildOAuthAuthorizeUrl, pkceChallenge } from 'corsair/oauth';
import { makeCalendlyRequest } from './client';
import { calendly, calendlyAuthConfig, calendlyOAuthScopes } from './index';
import { resolveCalendlyOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = request as jest.MockedFunction<typeof request>;

const ORG_URI = 'https://api.calendly.com/organizations/ORG123';
const USER_URI = 'https://api.calendly.com/users/USER123';
const TOKEN_URL = 'https://auth.calendly.com/oauth/token';

// The scopes on Corsair's Calendly OAuth app (created 2026-12-05).
const APP_SCOPES = [
	'availability:read',
	'availability:write',
	'event_types:read',
	'event_types:write',
	'locations:read',
	'routing_forms:read',
	'shares:read',
	'shares:write',
	'scheduled_events:read',
	'scheduled_events:write',
	'scheduling_links:write',
	'groups:read',
	'organizations:read',
	'organizations:write',
	'users:read',
	'activity_log:read',
	'webhooks:read',
	'webhooks:write',
];

const now = () => Math.floor(Date.now() / 1000);

type Plugin = ReturnType<typeof calendly>;
type Ctx = Parameters<NonNullable<Plugin['keyBuilder']>>[0];

function resolveKey(plugin: Plugin, ctx: Record<string, unknown>) {
	if (!plugin.keyBuilder) throw new Error('calendly must define keyBuilder');
	return plugin.keyBuilder(ctx as unknown as Ctx, 'endpoint');
}

function tokenKeys(stored: {
	accessToken: string | null;
	expiresAt: number | null;
	refreshToken: string | null;
}) {
	const keys = {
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
	return keys;
}

const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'ck_prod_test',
	signingSecret: 'sec',
};

let fetchSpy: jest.SpyInstance;

beforeEach(() => {
	mockRequest.mockReset();
	fetchSpy = jest.spyOn(global, 'fetch');
});

afterEach(() => {
	fetchSpy.mockRestore();
});

describe('calendly OAuth config', () => {
	const plugin = calendly();

	it('keeps api_key as the default auth type', () => {
		expect(plugin.options?.authType).toBe('api_key');
	});

	it('uses the endpoints in Calendly OAuth docs, with PKCE and Basic client auth', () => {
		expect(plugin.oauthConfig).toEqual({
			providerName: 'Calendly',
			authUrl: 'https://auth.calendly.com/oauth/authorize',
			tokenUrl: TOKEN_URL,
			scopes: APP_SCOPES,
			tokenAuthMethod: 'basic',
			pkce: true,
		});
	});

	it('asks only for the scopes the Corsair app has', () => {
		expect(calendlyOAuthScopes).toHaveLength(18);
		for (const leftOut of [
			'contacts:read',
			'contacts:write',
			'meeting_recaps:read',
			'meeting_recaps:write',
			'data_compliance:write',
			'outgoing_communications:read',
		]) {
			expect(calendlyOAuthScopes).not.toContain(leftOut);
		}
	});

	it('builds a sign-in link with space-separated scopes and an S256 challenge', () => {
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
		expect(url.origin + url.pathname).toBe(
			'https://auth.calendly.com/oauth/authorize',
		);
		expect(url.searchParams.get('response_type')).toBe('code');
		expect(url.searchParams.get('scope')).toBe(APP_SCOPES.join(' '));
		expect(url.searchParams.get('code_challenge_method')).toBe('S256');
		expect(url.searchParams.get('code_challenge')).toBe(
			pkceChallenge(verifier),
		);
	});

	it('keeps the organization and user URIs on every kind of account', () => {
		for (const authType of ['api_key', 'oauth_2', 'managed'] as const) {
			expect(calendlyAuthConfig[authType].account).toEqual([
				'organization',
				'user_uri',
			]);
		}
	});
});

describe('calendly keyBuilder', () => {
	it('returns the stored personal access token for api_key', async () => {
		const plugin = calendly();
		await expect(
			resolveKey(plugin, {
				authType: 'api_key',
				options: plugin.options,
				tenantId: 'default',
				keys: { get_api_key: async () => 'pat-1' },
			}),
		).resolves.toBe('pat-1');
	});

	it('throws AuthMissingError when api_key has no stored key', async () => {
		const plugin = calendly();
		await expect(
			resolveKey(plugin, {
				authType: 'api_key',
				options: plugin.options,
				tenantId: 'default',
				keys: { get_api_key: async () => null },
			}),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('uses a fresh oauth_2 access token without calling Calendly', async () => {
		const plugin = calendly({ authType: 'oauth_2' });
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

	it('refreshes an expired oauth_2 token with Basic auth and stores the rotated refresh token', async () => {
		const plugin = calendly({ authType: 'oauth_2' });
		const keys = tokenKeys({
			accessToken: 'access-old',
			expiresAt: now() - 60,
			refreshToken: 'refresh-old',
		});
		fetchSpy.mockResolvedValue(
			new Response(
				JSON.stringify({
					token_type: 'Bearer',
					access_token: 'access-new',
					refresh_token: 'refresh-new',
					expires_in: 7200,
					created_at: now(),
					owner: USER_URI,
					organization: ORG_URI,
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
		const headers = init.headers as Record<string, string>;
		expect(headers.Authorization).toBe(
			`Basic ${Buffer.from('client-id:client-secret').toString('base64')}`,
		);
		const body = new URLSearchParams(init.body as URLSearchParams);
		expect(body.get('grant_type')).toBe('refresh_token');
		expect(body.get('refresh_token')).toBe('refresh-old');
		expect(body.get('client_secret')).toBeNull();

		expect(keys.set_access_token).toHaveBeenCalledWith('access-new');
		expect(keys.set_refresh_token).toHaveBeenCalledWith('refresh-new');
	});

	it('asks for a reconnect when Calendly refuses a used refresh token', async () => {
		const plugin = calendly({ authType: 'oauth_2' });
		const keys = tokenKeys({
			accessToken: 'access-old',
			expiresAt: now() - 60,
			refreshToken: 'refresh-used',
		});
		fetchSpy.mockResolvedValue(
			new Response(JSON.stringify({ error: 'invalid_grant' }), {
				status: 400,
			}),
		);

		await expect(
			resolveKey(plugin, {
				authType: 'oauth_2',
				options: plugin.options,
				tenantId: 'default',
				keys,
			}),
		).rejects.toMatchObject({
			pluginId: 'calendly',
			authType: 'oauth_2',
			reason: 'revoked',
		});
	});

	it('returns the Hub-managed token when connected through Corsair', async () => {
		const plugin = calendly({ authType: 'managed' });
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
		const plugin = calendly({ authType: 'managed' });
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
		).rejects.toThrow('[auth-missing:calendly:managed]');
	});
});

describe('calendly OAuth webhook tenant link', () => {
	it('reads the organization URI from the token response', async () => {
		await expect(
			resolveCalendlyOAuthWebhookTenantLink({
				access_token: 'access-1',
				owner: USER_URI,
				organization: ORG_URI,
			}),
		).resolves.toEqual({ linkType: 'organization', externalId: ORG_URI });
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('falls back to GET /users/me when the token body is not forwarded', async () => {
		fetchSpy.mockResolvedValue(
			new Response(
				JSON.stringify({
					resource: { uri: USER_URI, current_organization: ORG_URI },
				}),
				{ status: 200 },
			),
		);
		await expect(
			resolveCalendlyOAuthWebhookTenantLink({ access_token: 'access-1' }),
		).resolves.toEqual({ linkType: 'organization', externalId: ORG_URI });
		const [url, init] = fetchSpy.mock.calls[0]!;
		expect(url).toBe('https://api.calendly.com/users/me');
		expect((init.headers as Record<string, string>).Authorization).toBe(
			'Bearer access-1',
		);
	});

	it('returns null when Calendly does not answer', async () => {
		fetchSpy.mockResolvedValue(new Response('{}', { status: 401 }));
		await expect(
			resolveCalendlyOAuthWebhookTenantLink({ access_token: 'access-1' }),
		).resolves.toBeNull();
	});
});

describe('makeCalendlyRequest', () => {
	it('sends every kind of token as a bearer token', async () => {
		mockRequest.mockResolvedValue({ resource: {} });
		await makeCalendlyRequest('users/me', 'token-1');
		const config = mockRequest.mock.calls[0]![0];
		expect(config.HEADERS).toMatchObject({ Authorization: 'Bearer token-1' });
	});

	it('rethrows core ApiError with its status so handlers and refresh see it', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'GET', url: 'users/me' },
				{
					url: 'https://api.calendly.com/users/me',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { title: 'Unauthenticated' },
				},
				'Unauthorized',
			),
		);
		const error = await makeCalendlyRequest('users/me', 'expired').catch(
			(e: unknown) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 401 });
	});

	it('drops the invitee details a failed booking sent, keeping status and rate limits', async () => {
		const invitee = { email: 'ada@example.com', name: 'Ada Lovelace' };
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'POST', url: 'invitees', body: { invitee } },
				{
					url: 'https://api.calendly.com/invitees',
					ok: false,
					status: 429,
					statusText: 'Too Many Requests',
					body: { title: 'Rate limit exceeded' },
				},
				'Too Many Requests',
				{ retryAfter: 30, rateLimitRemaining: 0 },
			),
		);
		const error = await makeCalendlyRequest('invitees', 'token', {
			method: 'POST',
			body: { invitee },
		}).catch((e: unknown) => e);

		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			status: 429,
			statusText: 'Too Many Requests',
			retryAfter: 30,
			rateLimitRemaining: 0,
			body: { title: 'Rate limit exceeded' },
			request: { method: 'POST', url: 'invitees' },
		});
		expect((error as ApiError).request).not.toHaveProperty('body');
		expect(JSON.stringify(error)).not.toContain('ada@example.com');
	});
});
