import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { procoreEndpointMeta } from './endpoints/catalog';
import { procoreOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { procore } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof procore>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.procore.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Procore ${status}`,
	);
}

describe('procore plugin', () => {
	it('registers every operation with meta and schemas, OAuth 2 by default', () => {
		const plugin = procore();
		expect(plugin.id).toBe('procore');
		const ids = [
			...procoreOperations.map((o) => o.id),
			'files.download',
		].sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.oauthConfig).toMatchObject({
			authUrl: 'https://login.procore.com/oauth/authorize',
			tokenUrl: 'https://login.procore.com/oauth/token',
			scopes: [],
		});
		expect(Object.keys(plugin.authConfig ?? {}).sort()).toEqual([
			'api_key',
			'oauth_2',
		]);
	});

	it('uses the key option for the default tenant only (X54)', async () => {
		const plugin = procore({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys: {} }, 'endpoint'),
		).resolves.toBe('from-options');
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'acme',
					authType: 'api_key',
					keys: {
						get_client_id: () => Promise.resolve(null),
						get_client_secret: () => Promise.resolve(null),
						get_api_key: () => Promise.resolve('acme-stored-token'),
					},
				},
				'endpoint',
			),
		).resolves.toBe('acme-stored-token');
	});

	it('mints a service-account token with the client credentials grant and reuses it', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(
					JSON.stringify({
						access_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJFUzUxMiJ9.service',
						token_type: 'bearer',
						expires_in: 5400,
						created_at: 1511289006,
					}),
					{ status: 200, headers: { 'content-type': 'application/json' } },
				),
		);
		const plugin = procore({ authType: 'api_key', environment: 'sandbox' });
		const ctx = {
			tenantId: 'acme',
			authType: 'api_key',
			keys: {
				get_client_id: () => Promise.resolve('242635f69bfc6fb9'),
				get_client_secret: () => Promise.resolve('041372a09c6e4x92'),
				get_api_key: () => Promise.resolve(null),
			},
		};
		await expect(keyBuilderOf(plugin)(ctx, 'endpoint')).resolves.toBe(
			'eyJ0eXAiOiJKV1QiLCJhbGciOiJFUzUxMiJ9.service',
		);
		await keyBuilderOf(plugin)(ctx, 'endpoint');
		expect(fetchMock).toHaveBeenCalledTimes(1);
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		expect(String(url)).toBe('https://login-sandbox.procore.com/oauth/token');
		expect(init?.method).toBe('POST');
		expect(String(init?.body)).toBe(
			'grant_type=client_credentials&client_id=242635f69bfc6fb9&client_secret=041372a09c6e4x92',
		);
	});

	it('asks for a connection when a service account has no credential', async () => {
		const plugin = procore({ authType: 'api_key' });
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'acme',
					authType: 'api_key',
					keys: {
						get_client_id: () => Promise.resolve(null),
						get_client_secret: () => Promise.resolve(null),
						get_api_key: () => Promise.reject(new Error('No DEK found')),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it("gives webhooks the default tenant's option, else the account's stored secret", async () => {
		const plugin = procore({ webhookSecret: 'Bearer option-secret' });
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys: {} }, 'webhook'),
		).resolves.toBe('Bearer option-secret');
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'acme',
					keys: {
						get_webhook_signature: () => Promise.resolve('Bearer acme-secret'),
					},
				},
				'webhook',
			),
		).resolves.toBe('Bearer acme-secret');
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = procore({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});
});

afterEach(() => jest.restoreAllMocks());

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
		const write = procoreOperations.find(
			(o) =>
				procoreEndpointMeta[o.id as keyof typeof procoreEndpointMeta]
					.riskLevel === 'destructive',
		);
		assert.ok(write);
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write.method, write.path),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
