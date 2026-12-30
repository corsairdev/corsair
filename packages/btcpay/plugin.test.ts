import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { btcpayEndpointMeta } from './endpoints/catalog';
import { btcpayOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { btcpay } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof btcpay>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://btcpay.example.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`BTCPay Server ${status}`,
	);
}

describe('btcpay plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = btcpay();
		expect(plugin.id).toBe('btcpay');
		const ids = btcpayOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['server_url', 'store_id'] },
		});
	});

	it('prefers the key from options, with its server', async () => {
		const plugin = btcpay({
			key: 'from-options',
			serverUrl: 'https://btcpay.example.com',
		});
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'endpoint')).resolves.toBe(
			'from-options',
		);
		// A key with no server anywhere has nowhere to go.
		await expect(
			keyBuilderOf(btcpay({ key: 'from-options' }))({ keys: {} }, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('keeps a stored key on its own server', async () => {
		const keys = {
			get_api_key: () => Promise.resolve('stored'),
			get_server_url: () => Promise.resolve('https://pay.example.org/'),
		};
		await expect(
			keyBuilderOf(btcpay({ serverUrl: 'https://pay.example.org' }))(
				{ keys },
				'endpoint',
			),
		).resolves.toBe('stored');
		// A serverUrl option naming another host would hand the key to it.
		await expect(
			keyBuilderOf(btcpay({ serverUrl: 'https://other.example.net' }))(
				{ keys },
				'endpoint',
			),
		).rejects.toThrow('another server');
		await expect(
			keyBuilderOf(btcpay({ serverUrl: 'https://other.example.net' }))(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).rejects.toThrow('another server');
		// Another tenant never takes the default tenant's options.
		await expect(
			keyBuilderOf(
				btcpay({ key: 'from-options', serverUrl: 'https://other.example.net' }),
			)({ tenantId: 'tenant-2', keys }, 'endpoint'),
		).resolves.toBe('stored');
	});

	it('reads the stored key', async () => {
		const plugin = btcpay();
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						get_api_key: () => Promise.resolve('stored'),
						get_server_url: () => Promise.resolve('https://pay.example.org'),
					},
				},
				'endpoint',
			),
		).resolves.toBe('stored');
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).rejects.toThrow('server URL is not set');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = btcpay();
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
		const plugin = btcpay({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = btcpayOperations.find(
			(o) =>
				btcpayEndpointMeta[o.id as keyof typeof btcpayEndpointMeta]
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
