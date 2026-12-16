import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { LARK_RETRYABLE_POSTS } from './client';
import { larkEndpointMeta } from './endpoints/catalog';
import { larkOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { LARK_OFFLINE_SCOPE, lark, larkAuthConfig } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof lark>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://open.larksuite.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Lark ${status}`,
	);
}

function riskOf(id: string): string {
	return larkEndpointMeta[id as keyof typeof larkEndpointMeta].riskLevel;
}

/** A stored api_key account: App ID, App Secret and (optionally) region. */
function storedKeys(values: {
	appId?: string | null;
	appSecret?: string | null;
	region?: string | null;
	webhook?: string | null;
}) {
	return {
		get_app_id: async () => values.appId ?? null,
		get_api_key: async () => values.appSecret ?? null,
		get_region: async () => values.region ?? null,
		get_webhook_signature: async () => values.webhook ?? null,
	};
}

function tokenAnswer(token: string, expire = 7200) {
	return Response.json({
		code: 0,
		msg: 'ok',
		tenant_access_token: token,
		expire,
	});
}

/** The URL and JSON body of each call to the mocked fetch. */
function calls(spy: jest.SpyInstance) {
	return spy.mock.calls.map(([input, init]) => ({
		url: String(input instanceof Request ? input.url : input),
		// `unknown` because the body is JSON the test reads back.
		body: JSON.parse(
			String((init as RequestInit | undefined)?.body ?? '{}'),
		) as Record<string, unknown>,
	}));
}

afterEach(() => {
	jest.restoreAllMocks();
});

describe('lark plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = lark();
		expect(plugin.id).toBe('lark');
		const ids = larkOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['app_id', 'region'] },
			oauth_2: { integration: ['webhook_secret'], account: ['open_id'] },
		});
		expect(typeof plugin.oauthWebhookTenantLinkResolver).toBe('function');
		expect(plugin.authConfig).toBe(larkAuthConfig);
	});

	it('signs in on the Lark host by default and on Feishu when asked', () => {
		expect(lark().oauthConfig).toMatchObject({
			providerName: 'Lark',
			authUrl: 'https://accounts.larksuite.com/open-apis/authen/v1/authorize',
			tokenUrl: 'https://open.larksuite.com/open-apis/authen/v2/oauth/token',
			tokenAuthMethod: 'body',
		});
		expect(lark({ region: 'feishu' }).oauthConfig).toMatchObject({
			authUrl: 'https://accounts.feishu.cn/open-apis/authen/v1/authorize',
			tokenUrl: 'https://open.feishu.cn/open-apis/authen/v2/oauth/token',
		});
	});

	it('asks for offline_access first, once, before the scopes passed in', () => {
		expect(lark().oauthConfig?.scopes).toEqual([LARK_OFFLINE_SCOPE]);
		expect(
			lark({
				scopes: ['im:message', LARK_OFFLINE_SCOPE, 'calendar:calendar'],
			}).oauthConfig?.scopes,
		).toEqual([LARK_OFFLINE_SCOPE, 'im:message', 'calendar:calendar']);
	});

	it('refuses a region other than lark or feishu before any call', () => {
		expect(() => lark({ region: 'larksuite' as unknown as 'lark' })).toThrow(
			'Lark region option must be "lark" or "feishu"',
		);
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = lark({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});

	it('lets a caller replace a built-in handler without moving DEFAULT', () => {
		const mine = {
			match: () => false,
			handler: async () => ({ maxRetries: 1 }),
		};
		const plugin = lark({ errorHandlers: { SERVER_ERROR: mine } });
		expect(plugin.errorHandlers?.SERVER_ERROR).toBe(mine);
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
	});
});

describe('endpoint key', () => {
	it('sends a key from options as is, for the default tenant only', async () => {
		const plugin = lark({ key: 't-from-options' });
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'endpoint')).resolves.toBe(
			't-from-options',
		);
		// Another tenant uses its own stored credential, never the default's key.
		await expect(
			keyBuilderOf(plugin)(
				{ tenantId: 'harbor', authType: 'api_key', keys: storedKeys({}) },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it("mints a tenant token from the account's stored App ID and App Secret", async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(tokenAnswer('t-g1044qeGEDXTQ6NDJOGXHBNO'));
		const build = keyBuilderOf(lark());
		const ctx = {
			tenantId: 'harbor',
			authType: 'api_key',
			keys: storedKeys({
				appId: 'cli_a5f0c2e9d4b81013',
				appSecret: 'test-harbor-app-secret',
			}),
		};
		await expect(build(ctx, 'endpoint')).resolves.toBe(
			't-g1044qeGEDXTQ6NDJOGXHBNO',
		);
		await expect(build(ctx, 'endpoint')).resolves.toBe(
			't-g1044qeGEDXTQ6NDJOGXHBNO',
		);
		expect(calls(fetchSpy)).toEqual([
			{
				url: 'https://open.larksuite.com/open-apis/auth/v3/tenant_access_token/internal',
				body: {
					app_id: 'cli_a5f0c2e9d4b81013',
					app_secret: 'test-harbor-app-secret',
				},
			},
		]);
	});

	it('mints on the Feishu host for an account stored with region feishu', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(tokenAnswer('t-feishu-7d2c'));
		await keyBuilderOf(lark())(
			{
				tenantId: 'northside',
				authType: 'api_key',
				keys: storedKeys({
					appId: 'cli_b7e1d3f5a9c20468',
					appSecret: 'test-northside-app-secret',
					region: 'feishu',
				}),
			},
			'endpoint',
		);
		expect(calls(fetchSpy)[0]?.url).toBe(
			'https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal',
		);
	});

	it('refuses a stored region it does not know rather than guess a host', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		await expect(
			keyBuilderOf(lark())(
				{
					tenantId: 'harbor',
					authType: 'api_key',
					keys: storedKeys({
						appId: 'cli_a5f0c2e9d4b81013',
						appSecret: 'test-harbor-app-secret',
						region: 'china',
					}),
				},
				'endpoint',
			),
		).rejects.toThrow('Lark account region must be "lark" or "feishu"');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('uses appId and appSecret from options for the default tenant', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(tokenAnswer('t-options-2b9e'));
		await expect(
			keyBuilderOf(
				lark({
					appId: 'cli_c3a8e6f2b1d90574',
					appSecret: 'test-options-app-secret',
					region: 'feishu',
				}),
			)({ authType: 'api_key', keys: storedKeys({}) }, 'endpoint'),
		).resolves.toBe('t-options-2b9e');
		expect(calls(fetchSpy)[0]).toEqual({
			url: 'https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal',
			body: {
				app_id: 'cli_c3a8e6f2b1d90574',
				app_secret: 'test-options-app-secret',
			},
		});
	});

	it('asks for a connection when the credential is missing or half there', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const build = keyBuilderOf(lark());
		for (const keys of [
			storedKeys({}),
			storedKeys({ appId: 'cli_a5f0c2e9d4b81013' }),
			storedKeys({ appSecret: 'test-harbor-app-secret' }),
			{
				get_app_id: () => Promise.reject(new Error('No DEK found')),
				get_api_key: () => Promise.reject(new Error('No DEK found')),
			},
		]) {
			await expect(
				build({ tenantId: 'harbor', authType: 'api_key', keys }, 'endpoint'),
			).rejects.toBeInstanceOf(AuthMissingError);
		}
		await expect(
			keyBuilderOf(lark({ appId: 'cli_a5f0c2e9d4b81013' }))(
				{ authType: 'api_key', keys: storedKeys({}) },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('passes on a storage failure that is not a missing DEK', async () => {
		await expect(
			keyBuilderOf(lark())(
				{
					tenantId: 'harbor',
					authType: 'api_key',
					keys: {
						get_app_id: () => Promise.reject(new Error('database is down')),
						get_api_key: async () => 'test-harbor-app-secret',
					},
				},
				'endpoint',
			),
		).rejects.toThrow('database is down');
	});

	it('gives core a _refreshAuth that mints again once Lark refused the token', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(tokenAnswer('t-first-41aa'))
			.mockResolvedValueOnce(tokenAnswer('t-second-93bd'));
		const { forgetLarkTenantToken } = await import('./auth');
		const ctx: Record<string, unknown> = {
			tenantId: 'refresh-case',
			authType: 'api_key',
			keys: storedKeys({
				appId: 'cli_d9b2f7a4c6e10385',
				appSecret: 'test-other-app-secret',
			}),
		};
		await expect(keyBuilderOf(lark())(ctx, 'endpoint')).resolves.toBe(
			't-first-41aa',
		);
		const refresh = ctx._refreshAuth as () => Promise<string>;
		expect(typeof refresh).toBe('function');
		// Still valid: the refresh returns the cached token.
		await expect(refresh()).resolves.toBe('t-first-41aa');
		// The client forgets a token Lark answered 99991663 for.
		forgetLarkTenantToken('t-first-41aa');
		await expect(refresh()).resolves.toBe('t-second-93bd');
		expect(fetchSpy).toHaveBeenCalledTimes(2);
	});

	it('refreshes a user token with a JSON body on the region it signed in on', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				code: 0,
				access_token: 'u-new-6f1e',
				expires_in: 7200,
				refresh_token: 'ur-new-0c4b',
				refresh_token_expires_in: 2592000,
				token_type: 'Bearer',
			}),
		);
		const set_access_token = jest.fn(async () => undefined);
		const set_refresh_token = jest.fn(async () => undefined);
		const set_expires_at = jest.fn(async () => undefined);
		const keys = {
			get_integration_credentials: async () => ({
				client_id: 'cli_e1c5a9d3f7b20846',
				client_secret: 'test-oauth-client-secret',
			}),
			get_access_token: async () => 'u-old-77aa',
			get_expires_at: async () => String(Math.floor(Date.now() / 1000) - 60),
			get_refresh_token: async () => 'ur-old-12cd',
			set_access_token,
			set_refresh_token,
			set_expires_at,
		};
		await expect(
			keyBuilderOf(lark({ authType: 'oauth_2', region: 'feishu' }))(
				{ tenantId: 'oauth-case', authType: 'oauth_2', keys },
				'endpoint',
			),
		).resolves.toBe('u-new-6f1e');
		const [input, init] = fetchSpy.mock.calls[0] ?? [];
		expect(String(input)).toBe(
			'https://open.feishu.cn/open-apis/authen/v2/oauth/token',
		);
		const sent = init as RequestInit;
		expect(new Headers(sent.headers).get('content-type')).toContain(
			'application/json',
		);
		expect(JSON.parse(String(sent.body))).toMatchObject({
			grant_type: 'refresh_token',
			refresh_token: 'ur-old-12cd',
			client_id: 'cli_e1c5a9d3f7b20846',
			client_secret: 'test-oauth-client-secret',
		});
		expect(set_access_token).toHaveBeenCalledWith('u-new-6f1e');
		expect(set_refresh_token).toHaveBeenCalledWith('ur-new-0c4b');
	});

	it('gives no key for any other source', async () => {
		await expect(
			keyBuilderOf(lark({ key: 't-x' }))({ keys: {} }, 'other' as 'endpoint'),
		).resolves.toBe('');
	});
});

describe('webhook key', () => {
	it('takes webhookSecret from options for the default tenant', async () => {
		await expect(
			keyBuilderOf(lark({ webhookSecret: 'vt-options enc-options' }))(
				{ keys: storedKeys({ webhook: 'vt-stored' }) },
				'webhook',
			),
		).resolves.toBe('vt-options enc-options');
	});

	it("reads the integration's webhook_secret for oauth_2", async () => {
		await expect(
			keyBuilderOf(lark({ authType: 'oauth_2' }))(
				{
					tenantId: 'harbor',
					authType: 'oauth_2',
					keys: {
						get_integration_credentials: async () => ({
							webhook_secret: 'vt-integration enc-integration',
						}),
						get_webhook_signature: async () => 'vt-account',
					},
				},
				'webhook',
			),
		).resolves.toBe('vt-integration enc-integration');
	});

	it("reads the account's webhook signature for api_key, or nothing", async () => {
		const build = keyBuilderOf(lark());
		await expect(
			build(
				{
					tenantId: 'harbor',
					authType: 'api_key',
					keys: storedKeys({ webhook: 'vt-account' }),
				},
				'webhook',
			),
		).resolves.toBe('vt-account');
		await expect(
			build(
				{ tenantId: 'harbor', authType: 'api_key', keys: storedKeys({}) },
				'webhook',
			),
		).resolves.toBe('');
		await expect(
			build(
				{
					tenantId: 'harbor',
					authType: 'api_key',
					keys: {
						get_webhook_signature: () =>
							Promise.reject(new Error('No DEK found')),
					},
				},
				'webhook',
			),
		).resolves.toBe('');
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

	it('retries a 5xx on a GET and on a listed query POST only', async () => {
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(503, 'GET')),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		const search = larkOperations.find((o) => o.id === 'users.findIds');
		assert.ok(search);
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(502, search.method, search.path),
			),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		const send = larkOperations.find((o) => o.id === 'messages.create');
		assert.ok(send);
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(503, send.method, send.path)),
		).resolves.toEqual({ maxRetries: 0 });
	});

	it('never repeats a write after a server error', async () => {
		const writes = larkOperations.filter(
			(o) => o.method !== 'GET' && !LARK_RETRYABLE_POSTS.has(o.id),
		);
		expect(writes.length).toBeGreaterThan(250);
		for (const write of writes) {
			await expect(
				errorHandlers.SERVER_ERROR.handler(
					apiError(500, write.method, write.path),
				),
			).resolves.toEqual({ maxRetries: 0 });
		}
	});

	it('lists only POST queries rated read as safe to send again (Y67)', () => {
		const byId = new Map(larkOperations.map((o) => [o.id, o]));
		for (const id of LARK_RETRYABLE_POSTS) {
			const operation = byId.get(id);
			assert.ok(operation, id);
			expect([id, operation.method]).toEqual([id, 'POST']);
			expect([id, riskOf(id)]).toEqual([id, 'read']);
		}
		// Every POST rated read is a query that stores nothing, so all are listed.
		const readPosts = larkOperations
			.filter((o) => o.method !== 'GET' && riskOf(o.id) === 'read')
			.map((o) => o.id)
			.sort();
		expect(readPosts).toEqual([...LARK_RETRYABLE_POSTS].sort());
	});
});
