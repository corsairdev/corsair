import { ApiError } from 'corsair/http';
import { autoboundEndpointMeta } from './endpoints/catalog';
import { autoboundOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { autobound } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof autobound>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://signals.autobound.ai${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Autobound ${status}`,
	);
}

describe('autobound plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = autobound();
		expect(plugin.id).toBe('autobound');
		const ids = autoboundOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({ api_key: {} });
	});

	it('uses stored keys first and only falls back to the option for the default tenant', async () => {
		const builder = keyBuilderOf(autobound({ key: 'from-options' }));
		const keys = { get_api_key: () => Promise.resolve('stored') };
		await expect(
			builder({ tenantId: 'default', keys }, 'endpoint'),
		).resolves.toBe('stored');
		await expect(
			builder({ tenantId: 'distinct', keys }, 'endpoint'),
		).resolves.toBe('stored');
		const empty = { get_api_key: () => Promise.resolve(null) };
		await expect(
			builder({ tenantId: 'default', keys: empty }, 'endpoint'),
		).resolves.toBe('from-options');
		await expect(
			builder({ tenantId: 'distinct', keys: empty }, 'endpoint'),
		).resolves.toBe('');
		await expect(
			builder(
				{
					tenantId: 'default',
					keys: {
						get_api_key: () => Promise.reject(new Error('No DEK found')),
					},
				},
				'endpoint',
			),
		).resolves.toBe('from-options');
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = autobound({ errorHandlers: { DEFAULT: callerDefault } });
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
			errorHandlers.SERVER_ERROR.handler(apiError(503, 'GET', '/v1/account')),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		// A route that changes data, picked by its risk level, never by its method.
		const write = autoboundOperations.find(
			(o) =>
				autoboundEndpointMeta[o.id as keyof typeof autoboundEndpointMeta]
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
