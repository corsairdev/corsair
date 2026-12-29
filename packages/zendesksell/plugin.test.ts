import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { zendesksellEndpointMeta } from './endpoints/catalog';
import { zendesksellOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { zendesksell } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof zendesksell>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(
	status: number,
	method = 'GET',
	url = '/v2/accounts/self',
): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.getbase.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`ZendeskSell ${status}`,
	);
}

describe('zendesksell plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = zendesksell();
		expect(plugin.id).toBe('zendesksell');
		const ids = zendesksellOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({ api_key: {}, oauth_2: {} });
	});

	it('uses the options key when the default key manager has no stored key', async () => {
		const plugin = zendesksell({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)(
				{ tenantId: 'default', keys: { get_api_key: async () => null } },
				'endpoint',
			),
		).resolves.toBe('from-options');
	});

	it('reads the stored key', async () => {
		const plugin = zendesksell();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = zendesksell();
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
		const plugin = zendesksell({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});
});

describe('error handlers', () => {
	it('does not retry an hourly quota refusal', async () => {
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
		const write = zendesksellOperations.find(
			(o) =>
				zendesksellEndpointMeta[o.id as keyof typeof zendesksellEndpointMeta]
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

it('refreshes a named tenant with the documented Basic client credentials and form parameters', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(
			JSON.stringify({
				access_token: 'next-access',
				refresh_token: 'next-refresh',
				expires_in: 3600,
				token_type: 'bearer',
			}),
			{ headers: { 'Content-Type': 'application/json' } },
		),
	);
	const setAccessToken = jest.fn().mockResolvedValue(undefined);
	const setRefreshToken = jest.fn().mockResolvedValue(undefined);
	const setExpiresAt = jest.fn().mockResolvedValue(undefined);
	const plugin = zendesksell({ authType: 'oauth_2' });
	const resolved = await keyBuilderOf(plugin)(
		{
			authType: 'oauth_2',
			tenantId: 'sales-team',
			keys: {
				get_integration_credentials: async () => ({
					client_id: 'sell-client',
					client_secret: 'unit-client-secret',
				}),
				get_access_token: async () => 'previous-access',
				get_expires_at: async () => new Date(0).toISOString(),
				get_refresh_token: async () => 'previous-refresh',
				set_access_token: setAccessToken,
				set_refresh_token: setRefreshToken,
				set_expires_at: setExpiresAt,
			},
		},
		'endpoint',
	);
	expect(resolved).toBe('next-access');
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://api.getbase.com/oauth2/token');
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Basic ' + Buffer.from('sell-client:unit-client-secret').toString('base64'),
	);
	expect(String(init?.body)).toBe(
		'grant_type=refresh_token&refresh_token=previous-refresh',
	);
	expect(setAccessToken).toHaveBeenCalledWith('next-access');
	expect(setRefreshToken).toHaveBeenCalledWith('next-refresh');
	expect(setExpiresAt).toHaveBeenCalledTimes(1);
});
