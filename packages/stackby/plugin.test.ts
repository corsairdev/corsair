import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { stackbyEndpointMeta } from './endpoints/catalog';
import { stackbyOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { stackby } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof stackby>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://stackby.com/api/v1${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Stackby ${status}`,
	);
}

describe('stackby plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = stackby();
		expect(plugin.id).toBe('stackby');
		const ids = stackbyOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({ api_key: {}, oauth_2: {} });
	});

	it('uses the configured key when the default tenant has no stored key', async () => {
		const plugin = stackby({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'default',
					keys: { get_api_key: () => Promise.resolve(null) },
				},
				'endpoint',
			),
		).resolves.toBe('from-options');
	});

	it('reads the stored key', async () => {
		const plugin = stackby({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'default',
					keys: { get_api_key: () => Promise.resolve('stored') },
				},
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = stackby();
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
		const plugin = stackby({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});
});

describe('error handlers', () => {
	it('does not retry a 429 again after the transport', async () => {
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
		const write = stackbyOperations.find(
			(o) =>
				stackbyEndpointMeta[o.id as keyof typeof stackbyEndpointMeta]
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

it('refreshes a named tenant through Stackby OAuth before resolving the API key', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			expect(String(input)).toBe('https://stackby.com/oauth/token');
			expect(init?.method).toBe('POST');
			expect(new Headers(init?.headers).get('Content-Type')).toBe(
				'application/x-www-form-urlencoded',
			);
			expect(
				Object.fromEntries(new URLSearchParams(String(init?.body))),
			).toEqual({
				grant_type: 'refresh_token',
				refresh_token: 'test-refresh',
				client_id: 'test-client',
				client_secret: 'test-client-secret',
			});
			return Response.json({
				access_token: 'test-fresh-access',
				refresh_token: 'test-rotated-refresh',
				expires_in: 3600,
			});
		});
	const keys = {
		get_integration_credentials: async () => ({
			client_id: 'test-client',
			client_secret: 'test-client-secret',
		}),
		get_access_token: async () => 'test-expired-access',
		get_expires_at: async () => '1',
		get_refresh_token: async () => 'test-refresh',
		set_access_token: jest.fn(async () => {}),
		set_expires_at: jest.fn(async () => {}),
		set_refresh_token: jest.fn(async () => {}),
	};
	const plugin = stackby({ authType: 'oauth_2' });
	await expect(
		keyBuilderOf(plugin)(
			{ tenantId: 'work', authType: 'oauth_2', keys },
			'endpoint',
		),
	).resolves.toBe('test-fresh-access');
	expect(keys.set_refresh_token).toHaveBeenCalledWith('test-rotated-refresh');
	expect(keys.set_access_token).toHaveBeenCalledWith('test-fresh-access');
	expect(fetch).toHaveBeenCalledTimes(1);
});
