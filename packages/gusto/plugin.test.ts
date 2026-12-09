import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { gustoEndpointMeta } from './endpoints/catalog';
import { gustoOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { gusto } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof gusto>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.gusto.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Gusto ${status}`,
	);
}

// Stored OAuth keys for one account: an expired access token plus a refresh token.
function oauthKeys(integration: Record<string, string | null>) {
	const saved: Record<string, string | null> = {};
	return {
		saved,
		keys: {
			get_integration_credentials: async () => ({
				client_id: 'gusto-client-id',
				client_secret: 'gusto-client-secret',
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

describe('gusto plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = gusto();
		expect(plugin.id).toBe('gusto');
		const ids = gustoOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(ids).toHaveLength(124);
	});

	it('signs in with OAuth 2 through your own Gusto app', () => {
		const plugin = gusto();
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.authConfig).toEqual({
			oauth_2: {
				integration: ['environment', 'webhook_secret'],
				account: ['company_uuid'],
			},
		});
		expect(plugin.oauthConfig).toMatchObject({
			providerName: 'Gusto',
			authUrl: 'https://api.gusto.com/oauth/authorize',
			tokenUrl: 'https://api.gusto.com/oauth/token',
			scopes: [],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		});
		const demo = gusto({ environment: 'demo' });
		expect(demo.oauthConfig?.authUrl).toBe(
			'https://api.gusto-demo.com/oauth/authorize',
		);
		expect(demo.oauthConfig?.tokenUrl).toBe(
			'https://api.gusto-demo.com/oauth/token',
		);
	});

	it('refuses an unknown environment when the plugin is set up', () => {
		expect(() =>
			// @ts-expect-error the option takes 'production' or 'demo' only
			gusto({ environment: 'sandbox' }),
		).toThrow('Gusto environment must be "production" or "demo"');
	});

	it('uses the key option for the default tenant only', async () => {
		const plugin = gusto({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys: {} }, 'endpoint'),
		).resolves.toBe('from-options');
		const { keys } = oauthKeys({});
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({
					access_token: 'acme-access',
					refresh_token: 'refresh-2',
					expires_in: 7200,
					token_type: 'bearer',
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			),
		);
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'acme', keys }, 'endpoint'),
		).resolves.toBe('acme-access');
	});

	it("refreshes against the tenant's environment with a JSON body and saves the new pair", async () => {
		const plugin = gusto();
		const { keys, saved } = oauthKeys({ environment: 'demo' });
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({
					access_token:
						'de6780bc506a0446309bd9362820ba8aed28aa506c71eedbe1c5c4f9dd350e54',
					token_type: 'bearer',
					expires_in: 7200,
					refresh_token:
						'8257e65c97202ed1726cf9571600918f3bffb2544b26e00a61df9897668c33a1',
					created_at: 1765330800,
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			),
		);
		const ctx: Record<string, unknown> = { tenantId: 'acme', keys };
		await expect(keyBuilderOf(plugin)(ctx, 'endpoint')).resolves.toBe(
			'de6780bc506a0446309bd9362820ba8aed28aa506c71eedbe1c5c4f9dd350e54',
		);
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		expect(String(url)).toBe('https://api.gusto-demo.com/oauth/token');
		expect(new Headers(init?.headers).get('content-type')).toBe(
			'application/json',
		);
		expect(JSON.parse(String(init?.body))).toMatchObject({
			grant_type: 'refresh_token',
			refresh_token: 'refresh-1',
			client_id: 'gusto-client-id',
			client_secret: 'gusto-client-secret',
		});
		// Gusto refresh tokens work once: the new one replaces it.
		expect(saved.refresh_token).toBe(
			'8257e65c97202ed1726cf9571600918f3bffb2544b26e00a61df9897668c33a1',
		);
		expect(typeof ctx._refreshAuth).toBe('function');
	});

	it('asks for a connection when nothing is stored', async () => {
		const plugin = gusto();
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'acme' }, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
		const { keys } = oauthKeys({});
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'acme',
					keys: { ...keys, get_refresh_token: async () => null },
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('reads the webhook signing key from the option, then the integration', async () => {
		const withOption = gusto({ webhookSecret: 'option-token' });
		await expect(
			keyBuilderOf(withOption)({ tenantId: 'default', keys: {} }, 'webhook'),
		).resolves.toBe('option-token');
		const stored = {
			get_integration_credentials: async () => ({
				webhook_secret: 'stored-token',
			}),
		};
		// A named tenant never gets the default tenant's option.
		await expect(
			keyBuilderOf(withOption)({ tenantId: 'acme', keys: stored }, 'webhook'),
		).resolves.toBe('stored-token');
		await expect(
			keyBuilderOf(gusto())(
				{
					tenantId: 'acme',
					keys: {
						get_integration_credentials: () =>
							Promise.reject(new Error('No DEK found')),
					},
				},
				'webhook',
			),
		).resolves.toBe('');
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = gusto({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});
});

describe('tenant link at sign-in', () => {
	it('stores the company the token belongs to (GET /v1/token_info)', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({
					scope: 'companies:read employees:read',
					resource: {
						type: 'Company',
						uuid: '7b1d0df1-6403-4a06-8768-c1dd7d24d27a',
					},
					resource_owner: {
						type: 'CompanyAdmin',
						uuid: '8fdc31f0-a8a7-4872-a9f1-dcb5e6f876e3',
					},
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			),
		);
		const resolver = gusto({
			environment: 'demo',
		}).oauthWebhookTenantLinkResolver;
		assert.ok(resolver);
		await expect(
			resolver({ access_token: 'fresh-access' } as never),
		).resolves.toEqual({
			linkType: 'company_uuid',
			externalId: '7b1d0df1-6403-4a06-8768-c1dd7d24d27a',
		});
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		expect(String(url)).toBe('https://api.gusto-demo.com/v1/token_info');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer fresh-access',
		);
	});

	it('links nothing when the token is not for a company', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(JSON.stringify({ scope: 'public', resource: null }), {
				status: 200,
				headers: { 'content-type': 'application/json' },
			}),
		);
		const resolver = gusto().oauthWebhookTenantLinkResolver;
		assert.ok(resolver);
		await expect(
			resolver({ access_token: 'fresh-access' } as never),
		).resolves.toBeNull();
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
		expect(errorHandlers.BAD_REQUEST_ERROR.match(apiError(422))).toBe(true);
		expect(errorHandlers.SERVER_ERROR.match(apiError(503))).toBe(true);
	});

	it('retries a 5xx only for reads', async () => {
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(503, 'GET')),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		const write = gustoOperations.find(
			(o) =>
				gustoEndpointMeta[o.id as keyof typeof gustoEndpointMeta].riskLevel ===
				'destructive',
		);
		assert.ok(write);
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write.method, write.path),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
