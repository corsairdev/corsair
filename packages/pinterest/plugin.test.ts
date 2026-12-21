import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { pinterestEndpointMeta } from './endpoints/catalog';
import { pinterestOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import type { PinterestPluginOptions } from './index';
import { pinterest } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: { keyBuilder?: unknown }): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.pinterest.com/v5${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Pinterest ${status}`,
	);
}

describe('pinterest plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = pinterest();
		expect(plugin.id).toBe('pinterest');
		const ids = pinterestOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.authConfig).toEqual({
			api_key: {},
			oauth_2: {},
			managed: {},
		});
	});

	it('keeps custom scopes on the caller’s app and fixes the managed grant', () => {
		const scopes = ['billing:write'];
		expect(pinterest({ scopes }).oauthConfig?.scopes).toEqual(scopes);
		expect(
			pinterest({ authType: 'managed', scopes }).oauthConfig?.scopes,
		).toEqual([
			'ads:read,ads:write,boards:read,boards:write,catalogs:read,catalogs:write,pins:read,pins:write,user_accounts:read',
		]);
	});

	it('never hands a managed token to an override or falls back to a manual key', async () => {
		const build = keyBuilderOf(
			pinterest({
				authType: 'managed',
				key: 'manual',
				baseUrl: 'https://example.org',
			}),
		);
		await expect(build({}, 'endpoint')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		await expect(
			build({ authType: 'managed', keys: {} }, 'endpoint'),
		).rejects.toThrow('production API');
	});

	it('uses a fresh managed token and renews an expired one through Hub', async () => {
		const build = keyBuilderOf(pinterest({ authType: 'managed' }));
		const keys = {
			get_access_token: async () => 'current',
			get_refresh_token: async () => 'previous',
			get_expires_at: async () => String(Date.now() / 1000 + 3600),
			set_access_token: jest.fn(),
			set_refresh_token: jest.fn(),
			set_expires_at: jest.fn(),
			set_scope: jest.fn(),
		};
		const ctx = {
			authType: 'managed',
			tenantId: 'acme',
			keys,
			hub: {
				apiUrl: 'https://hub.test',
				projectApiKey: 'test',
				signingSecret: 'fixture',
			},
		};
		const post = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				access_token: 'renewed',
				refresh_token: 'rotated',
				expires_in: 2592000,
			}),
		);
		try {
			await expect(build(ctx, 'endpoint')).resolves.toBe('current');
			expect(post).not.toHaveBeenCalled();
			keys.get_expires_at = async () => '1';
			await expect(build(ctx, 'endpoint')).resolves.toBe('renewed');
			expect(post).toHaveBeenCalledTimes(1);
			const [url, init] = post.mock.calls[0]!;
			expect(url).toBe('https://hub.test/oauth/refresh');
			expect(JSON.parse(String(init?.body))).toEqual({
				plugin: 'pinterest',
				tenantId: 'acme',
				refresh_token: 'previous',
			});
			expect(keys.set_refresh_token).toHaveBeenCalledWith('rotated');
		} finally {
			post.mockRestore();
		}
	});

	it('prefers the key from options', async () => {
		const plugin = pinterest({ key: 'from-options' });
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'endpoint')).resolves.toBe(
			'from-options',
		);
	});

	it('reads the stored key', async () => {
		const plugin = pinterest();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = pinterest();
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
		const plugin = pinterest({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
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
		const write = pinterestOperations.find(
			(o) =>
				pinterestEndpointMeta[o.id as keyof typeof pinterestEndpointMeta]
					.riskLevel !== 'read',
		);
		expect(write).toBeDefined();
		if (!write) throw new Error('No operation writes');
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write.method, write.path),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});

describe('pinterest auth type', () => {
	// The annotations fail type-checking if the factory's type names another auth type.
	it('types and picks api_key when only a key is passed', () => {
		const withKey: 'api_key' | undefined = pinterest({ key: 'k3y-for-tests' })
			.options?.authType;
		expect(withKey).toBe('api_key');
		const byDefault: 'oauth_2' | undefined = pinterest().options?.authType;
		expect(byDefault).toBe('oauth_2');
		const chosen: 'oauth_2' | undefined = pinterest({
			key: 'k3y-for-tests',
			authType: 'oauth_2',
		}).options?.authType;
		expect(chosen).toBe('oauth_2');
	});

	it('types an empty key, an optional authType and an unset one as the factory picks them', () => {
		const empty: 'oauth_2' | undefined = pinterest({ key: '' }).options
			?.authType;
		expect(empty).toBe('oauth_2');
		// A key that may be left out but can only be empty picks nothing else.
		const maybeEmpty: { key?: '' } = {};
		const optionalEmpty: 'oauth_2' | undefined =
			pinterest(maybeEmpty).options?.authType;
		expect(optionalEmpty).toBe('oauth_2');
		const unset: 'oauth_2' | undefined = pinterest({
			authType: undefined,
		}).options?.authType;
		expect(unset).toBe('oauth_2');
		const loose: { key: string; authType?: 'oauth_2' } = {
			key: 'k3y-for-tests',
			authType: 'oauth_2',
		};
		const plugin = pinterest(loose);
		const picked: 'api_key' | 'oauth_2' | undefined = plugin.options?.authType;
		expect(picked).toBe('oauth_2');
		// Reading a field fails type-checking if the options collapsed to `never`.
		const key: string | undefined = plugin.options?.key;
		expect(key).toBe('k3y-for-tests');
	});

	it('keeps every auth type for options typed as PinterestPluginOptions', () => {
		const broad: PinterestPluginOptions = {
			authType: 'api_key',
			key: 'k3y-for-tests',
		};
		const picked = pinterest(broad).options?.authType;
		// Fails type-checking if the picked type drops api_key or oauth_2.
		const both: ['api_key', 'oauth_2'] extends [typeof picked, typeof picked]
			? true
			: false = true;
		expect(both).toBe(true);
		expect(picked).toBe('api_key');
	});
});
