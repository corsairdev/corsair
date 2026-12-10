import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { DEEL_OAUTH_SCOPES, DEEL_TOKEN_URL } from './auth';
import { errorHandlers } from './error-handlers';
import { deel } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof deel>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.letsdeel.com/rest${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Deel ${status}`,
	);
}

// Stored OAuth keys for one account: an expired access token plus a refresh token.
function oauthKeys(integration: Record<string, string | null>) {
	const saved: Record<string, string | null> = {};
	return {
		saved,
		keys: {
			get_integration_credentials: async () => ({
				client_id: 'deel-client-id',
				client_secret: 'deel-client-secret',
				redirect_url: 'https://app.corsair.dev/oauth/deel/callback',
				...integration,
			}),
			get_access_token: async () => 'expired-access',
			get_expires_at: async () => '1',
			get_refresh_token: async () => 'refresh-1',
			set_access_token: async (value: string | null) => {
				saved.access_token = value;
			},
			set_expires_at: async (value: string | null) => {
				saved.expires_at = value;
			},
			set_refresh_token: async (value: string | null) => {
				saved.refresh_token = value;
			},
			set_scope: async () => {},
		},
	};
}

afterEach(() => jest.restoreAllMocks());

describe('deel plugin', () => {
	it('takes an API token by default, or your own OAuth app', () => {
		const plugin = deel();
		expect(plugin.id).toBe('deel');
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['organization_id'] },
			oauth_2: { account: ['organization_id'] },
		});
		expect(plugin.oauthConfig).toEqual({
			providerName: 'Deel',
			authUrl: 'https://app.deel.com/oauth2/authorize',
			tokenUrl: 'https://app.deel.com/oauth2/tokens',
			scopes: [...DEEL_OAUTH_SCOPES],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
		});
	});

	it('asks for each read and write scope the operations list', () => {
		expect(DEEL_OAUTH_SCOPES).toContain('contracts:read');
		expect(DEEL_OAUTH_SCOPES).toContain('contracts:write');
		expect(DEEL_OAUTH_SCOPES).toContain('people:read');
		expect(new Set(DEEL_OAUTH_SCOPES).size).toBe(DEEL_OAUTH_SCOPES.length);
		for (const scope of DEEL_OAUTH_SCOPES) {
			// As Deel spells them, `Users:read` (SCIM) and `ats.applications.notes:write` too.
			expect(scope).toMatch(/^[A-Za-z][\w.-]*:(read|write)$/);
		}
	});

	it('refuses an unknown environment and a sandbox OAuth setup', () => {
		expect(() => deel({ environment: 'staging' as never })).toThrow(
			'Deel environment must be "production" or "sandbox"',
		);
		expect(() => deel({ environment: 'sandbox', authType: 'oauth_2' })).toThrow(
			'Deel documents OAuth for production only',
		);
		expect(() => deel({ environment: 'sandbox' })).not.toThrow();
	});

	it('uses the key option for the default tenant only', async () => {
		const plugin = deel({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys: {} }, 'endpoint'),
		).resolves.toBe('from-options');
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'acme',
					authType: 'api_key',
					keys: { get_api_key: async () => 'acme-token' },
				},
				'endpoint',
			),
		).resolves.toBe('acme-token');
	});

	it('asks for a connection when no token is stored', async () => {
		const plugin = deel();
		await expect(
			keyBuilderOf(plugin)(
				{ authType: 'api_key', keys: { get_api_key: async () => null } },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(plugin)(
				{
					authType: 'api_key',
					keys: {
						get_api_key: () => Promise.reject(new Error('No DEK found')),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('refreshes with HTTP Basic, a form body and the redirect_uri, and saves the new pair', async () => {
		const plugin = deel({ authType: 'oauth_2' });
		const { keys, saved } = oauthKeys({});
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({
					access_token: 'deel-access-2',
					refresh_token: 'refresh-2',
					expires_in: 2592000,
					token_type: 'Bearer',
					scope: 'contracts:read people:read',
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			),
		);
		const ctx: Record<string, unknown> = {
			tenantId: 'acme',
			authType: 'oauth_2',
			keys,
		};
		await expect(keyBuilderOf(plugin)(ctx, 'endpoint')).resolves.toBe(
			'deel-access-2',
		);
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		expect(String(url)).toBe(DEEL_TOKEN_URL);
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe(
			`Basic ${Buffer.from('deel-client-id:deel-client-secret').toString('base64')}`,
		);
		expect(headers.get('content-type')).toContain(
			'application/x-www-form-urlencoded',
		);
		const body = new URLSearchParams(String(init?.body));
		expect(body.get('grant_type')).toBe('refresh_token');
		expect(body.get('refresh_token')).toBe('refresh-1');
		expect(body.get('redirect_uri')).toBe(
			'https://app.corsair.dev/oauth/deel/callback',
		);
		// Each Deel refresh token works once: the new one replaces it.
		expect(saved.refresh_token).toBe('refresh-2');
		expect(saved.access_token).toBe('deel-access-2');
	});

	it('reads the webhook signing key from the option, then the account', async () => {
		const plugin = deel({ webhookSecret: 'option-key' });
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys: {} }, 'webhook'),
		).resolves.toBe('option-key');
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'acme',
					keys: { get_webhook_signature: async () => 'acme-signing-key' },
				},
				'webhook',
			),
		).resolves.toBe('acme-signing-key');
		await expect(
			keyBuilderOf(deel())(
				{ tenantId: 'acme', keys: { get_webhook_signature: async () => null } },
				'webhook',
			),
		).resolves.toBe('');
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = deel({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});
});

describe('tenant link at sign-in', () => {
	it('stores the organization the token belongs to (GET /organizations)', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({
					data: [
						{ id: '8a4f2c1e-0b3d-4e5f-9a6b-7c8d9e0f1a2b', name: 'Acme Inc.' },
					],
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			),
		);
		const resolver = deel({
			authType: 'oauth_2',
			clientId: 'deel-client-id',
		}).oauthWebhookTenantLinkResolver;
		assert.ok(resolver);
		await expect(
			resolver({ access_token: 'fresh-access' } as never),
		).resolves.toEqual({
			linkType: 'organization_id',
			externalId: '8a4f2c1e-0b3d-4e5f-9a6b-7c8d9e0f1a2b',
		});
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		expect(String(url)).toBe('https://api.letsdeel.com/rest/organizations');
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe('Bearer fresh-access');
		expect(headers.get('x-client-id')).toBe('deel-client-id');
	});

	it('links nothing without the client id option', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const without = deel({
			authType: 'oauth_2',
		}).oauthWebhookTenantLinkResolver;
		assert.ok(without);
		await expect(
			without({ access_token: 'fresh-access' } as never),
		).resolves.toBeNull();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it("throws Deel's reason when the lookup is refused (Y75)", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({
					errors: [{ message: 'Invalid token', code: 'INVALID_TOKEN' }],
				}),
				{ status: 401, headers: { 'content-type': 'application/json' } },
			),
		);
		const refused = deel({
			authType: 'oauth_2',
			clientId: 'deel-client-id',
		}).oauthWebhookTenantLinkResolver;
		assert.ok(refused);
		await expect(
			refused({ access_token: 'fresh-access' } as never),
		).rejects.toThrow(
			'Deel organization lookup 401: Invalid token (INVALID_TOKEN)',
		);
	});
});

describe('error handlers', () => {
	it('does not retry a 429 again (the client already did)', async () => {
		expect(errorHandlers.RATE_LIMIT_ERROR.match(apiError(429))).toBe(true);
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('matches auth, not found and validation statuses', () => {
		expect(errorHandlers.AUTH_ERROR.match(apiError(401))).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(apiError(403))).toBe(true);
		expect(errorHandlers.NOT_FOUND_ERROR.match(apiError(404))).toBe(true);
		expect(errorHandlers.BAD_REQUEST_ERROR.match(apiError(400))).toBe(true);
		expect(errorHandlers.SERVER_ERROR.match(apiError(503))).toBe(true);
	});

	it('retries a 5xx on GET, checks and Idempotency-Key writes only (Y61)', async () => {
		const retried = { maxRetries: 2, retryStrategy: 'exponential_backoff' };
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(503, 'GET', '/people')),
		).resolves.toEqual(retried);
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(500, 'DELETE', '/time_offs/{time_off_id}'),
			),
		).resolves.toEqual({ maxRetries: 0 });
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(500, 'POST', '/intents/eor-hires'),
			),
		).resolves.toEqual(retried);
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(500, 'POST', '/contracts')),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
