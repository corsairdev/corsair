import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { frameioOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { frameio } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof frameio>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://example.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Frameio ${status}`,
	);
}

describe('frameio plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = frameio();
		expect(plugin.id).toBe('frameio');
		const ids = frameioOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['account_id', 'workspace_id'] },
			oauth_2: { account: ['account_id', 'workspace_id'] },
			managed: { account: ['account_id', 'workspace_id'] },
		});
	});

	it('prefers the key from options', async () => {
		const plugin = frameio({ key: 'from-options' });
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'endpoint')).resolves.toBe(
			'from-options',
		);
	});

	it('reads the stored key', async () => {
		const plugin = frameio();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = frameio();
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
		const plugin = frameio({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});
});

describe('error handlers', () => {
	it('does not retry a 429 again (core already did)', async () => {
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

	it('returns a 5xx without a short automatic retry', async () => {
		await expect(errorHandlers.SERVER_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});
});

it('refreshes a web OAuth token with Adobe IMS Basic client authentication', async () => {
	const plugin = frameio({ authType: 'oauth_2' });
	const expiresAt = new Date(0).toISOString();
	const setAccess = jest.fn();
	const setRefresh = jest.fn();
	const setExpiry = jest.fn();
	const provider = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(
			JSON.stringify({
				access_token: 'frameio-mocked-access-token',
				refresh_token: 'frameio-rotated-refresh-token',
				expires_in: 3600,
			}),
			{ headers: { 'Content-Type': 'application/json' } },
		),
	);
	await expect(
		keyBuilderOf(plugin)(
			{
				authType: 'oauth_2',
				tenantId: 'editing-team',
				keys: {
					get_integration_credentials: async () => ({
						client_id: 'frameio-oauth-client',
						client_secret: 'frameio-oauth-secret',
					}),
					get_access_token: async () => 'frameio-old-access-token',
					get_expires_at: async () => expiresAt,
					get_refresh_token: async () => 'frameio-mocked-refresh-token',
					set_access_token: setAccess,
					set_refresh_token: setRefresh,
					set_expires_at: setExpiry,
				},
			},
			'endpoint',
		),
	).resolves.toBe('frameio-mocked-access-token');
	const [target, request] = provider.mock.calls[0] ?? [];
	expect(target).toBe('https://ims-na1.adobelogin.com/ims/token/v3');
	expect(new Headers(request?.headers).get('Authorization')).toBe(
		`Basic ${Buffer.from('frameio-oauth-client:frameio-oauth-secret').toString('base64')}`,
	);
	expect(new URLSearchParams(String(request?.body)).get('grant_type')).toBe(
		'refresh_token',
	);
	expect(new URLSearchParams(String(request?.body)).get('refresh_token')).toBe(
		'frameio-mocked-refresh-token',
	);
	expect(setAccess).toHaveBeenCalledWith('frameio-mocked-access-token');
	expect(setRefresh).toHaveBeenCalledWith('frameio-rotated-refresh-token');
	expect(plugin.oauthConfig?.scopes.join(' ')).toBe(
		'offline_access,openid,email,profile,additional_info.roles',
	);
});
