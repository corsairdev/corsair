import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { halopsaEndpointMeta } from './endpoints/catalog';
import { halopsaOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { halopsa } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof halopsa>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.northwindlabs.co${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`HaloPSA ${status}`,
	);
}

// No client credential, Halo tenant or scope stored.
const noClientCredential = {
	get_client_id: () => Promise.resolve(null),
	get_client_secret: () => Promise.resolve(null),
	get_tenant: () => Promise.resolve(null),
	get_scope: () => Promise.resolve(null),
};

describe('halopsa plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = halopsa();
		expect(plugin.id).toBe('halopsa');
		const ids = halopsaOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: {
				account: ['client_id', 'client_secret', 'host', 'tenant', 'scope'],
			},
		});
	});

	it('binds a token from options to the host option', async () => {
		const plugin = halopsa({ key: 'from-options', host: 'acme.halopsa.com' });
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'endpoint')).resolves.toBe(
			JSON.stringify({ key: 'from-options', host: 'acme.halopsa.com' }),
		);
	});

	it('reads a stored token with the stored host', async () => {
		const plugin = halopsa();
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						...noClientCredential,
						get_host: () => Promise.resolve('https://acme.halopsa.com/'),
						get_api_key: () => Promise.resolve('stored'),
					},
				},
				'endpoint',
			),
		).resolves.toBe(
			JSON.stringify({ key: 'stored', host: 'acme.halopsa.com' }),
		);
	});

	it('asks for a connection when no host or credential is stored', async () => {
		const plugin = halopsa();
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						...noClientCredential,
						get_host: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						...noClientCredential,
						get_host: () => Promise.resolve('acme.halopsa.com'),
						get_api_key: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						...noClientCredential,
						get_host: () => Promise.reject(new Error('No DEK found')),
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
		const plugin = halopsa({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = halopsaOperations.find(
			(o) =>
				halopsaEndpointMeta[o.id as keyof typeof halopsaEndpointMeta]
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
