import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { meistertaskEndpointMeta } from './endpoints/catalog';
import { meistertaskOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { meistertask } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof meistertask>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://www.meistertask.com/api${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`MeisterTask ${status}`,
	);
}

describe('meistertask plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = meistertask();
		expect(plugin.id).toBe('meistertask');
		const ids = meistertaskOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({ api_key: {}, oauth_2: {} });
	});

	it('prefers the key from options', async () => {
		const plugin = meistertask({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys: {} }, 'endpoint'),
		).resolves.toBe('from-options');
	});

	it('reads the stored key', async () => {
		const plugin = meistertask();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('uses the named tenant OAuth access token and requires reconnect on expiry', async () => {
		const plugin = meistertask({ authType: 'oauth_2', key: 'default-pat' });
		const context = {
			authType: 'oauth_2',
			tenantId: 'sample-tenant',
			keys: {
				get_access_token: async () => 'stored-oauth-token',
				get_expires_at: async () => null,
			},
		};
		await expect(keyBuilderOf(plugin)(context, 'endpoint')).resolves.toBe(
			'stored-oauth-token',
		);
		await expect(
			keyBuilderOf(plugin)(
				{
					...context,
					keys: {
						...context.keys,
						get_expires_at: async () => '2020-01-01T00:00:00Z',
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(plugin.oauthConfig).toMatchObject({
			authUrl: 'https://www.mindmeister.com/oauth2/authorize',
			tokenUrl: 'https://www.mindmeister.com/oauth2/token',
			tokenAuthMethod: 'body',
			scopes: ['userinfo.profile', 'userinfo.email', 'meistertask'],
		});
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = meistertask();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve(null) } },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						get_api_key: () => Promise.reject(new Error('No DEK found')),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = meistertask({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});
});

describe('error handlers', () => {
	it('does not retry a 429 again because MeisterTask blocks the client for 180 seconds', async () => {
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
		// A route that changes data, picked by its risk level, never by its method.
		const write = meistertaskOperations.find(
			(o) =>
				meistertaskEndpointMeta[o.id as keyof typeof meistertaskEndpointMeta]
					?.riskLevel !== 'read',
		);
		if (!write) throw new Error('no write route');
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write.method, write.path),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
