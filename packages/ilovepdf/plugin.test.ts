import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { ilovepdfEndpointMeta } from './endpoints/catalog';
import { ilovepdfOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { ilovepdf } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof ilovepdf>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.ilovepdf.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`iLovePDF ${status}`,
	);
}

describe('ilovepdf plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = ilovepdf();
		expect(plugin.id).toBe('ilovepdf');
		const ids = ilovepdfOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['public_key'] },
		});
	});

	it('uses the key pair from options for the default tenant', async () => {
		const plugin = ilovepdf({
			key: 'secret-from-options',
			publicKey: 'public-from-options',
		});
		const key = await keyBuilderOf(plugin)(
			{ tenantId: 'default', keys: {} },
			'endpoint',
		);
		expect(JSON.parse(key)).toEqual({
			secretKey: 'secret-from-options',
			publicKey: 'public-from-options',
		});
	});

	it('refuses half a key pair in options', async () => {
		const plugin = ilovepdf({ key: 'secret-from-options' });
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys: {} }, 'endpoint'),
		).rejects.toThrow('both `key`');
	});

	it('reads the stored key pair', async () => {
		const plugin = ilovepdf({
			key: 'secret-from-options',
			publicKey: 'public-from-options',
		});
		const key = await keyBuilderOf(plugin)(
			{
				tenantId: 'tenant-2',
				keys: {
					get_api_key: () => Promise.resolve('stored-secret'),
					get_public_key: () => Promise.resolve('stored-public'),
				},
			},
			'endpoint',
		);
		// Another tenant never gets the keys from options.
		expect(JSON.parse(key)).toEqual({
			secretKey: 'stored-secret',
			publicKey: 'stored-public',
		});
	});

	it('asks for a connection when no key pair is stored', async () => {
		const plugin = ilovepdf();
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'default',
					keys: {
						get_api_key: () => Promise.resolve('stored-secret'),
						get_public_key: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'default',
					keys: {
						get_api_key: () => Promise.reject(new Error('No DEK found')),
						get_public_key: () => Promise.reject(new Error('No DEK found')),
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
		const plugin = ilovepdf({ errorHandlers: { DEFAULT: callerDefault } });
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

	it('retries a 5xx only for reads', async () => {
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, 'GET', '/v1/task/{task}'),
			),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		// A route that changes data, picked by its risk level, never by its method.
		const write = ilovepdfOperations.find(
			(o) =>
				ilovepdfEndpointMeta[o.id as keyof typeof ilovepdfEndpointMeta]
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
