import { ApiError } from 'corsair/http';
import { fundmomentumEndpointMeta } from './endpoints/catalog';
import { fundmomentumOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { fundmomentum } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof fundmomentum>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://fundmomentum.vc${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Fundmomentum ${status}`,
	);
}

describe('fundmomentum plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = fundmomentum();
		expect(plugin.id).toBe('fundmomentum');
		const ids = fundmomentumOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: {
				account: ['webhook_secrets', 'api_origin', 'webhook_account'],
			},
		});
	});

	it('uses the default option when the stored key is empty', async () => {
		const plugin = fundmomentum({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)(
				{ tenantId: 'default', keys: { get_api_key: async () => null } },
				'endpoint',
			),
		).resolves.toBe('from-options');
	});

	it('prefers the stored key', async () => {
		const plugin = fundmomentum({ key: 'from-options' });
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

	it('permits keyless operations when the stored key is empty', async () => {
		const plugin = fundmomentum();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve(null) } },
				'endpoint',
			),
		).resolves.toBe('');
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						get_api_key: () => Promise.reject(new Error('No DEK found')),
					},
				},
				'endpoint',
			),
		).resolves.toBe('');
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = fundmomentum({ errorHandlers: { DEFAULT: callerDefault } });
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
			errorHandlers.SERVER_ERROR.handler(apiError(503, 'GET')),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		// A route that changes data, picked by its risk level, never by its method.
		const write = fundmomentumOperations.find(
			(o) =>
				fundmomentumEndpointMeta[o.id as keyof typeof fundmomentumEndpointMeta]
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
