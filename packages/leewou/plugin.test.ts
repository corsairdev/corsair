import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { leewouEndpointMeta } from './endpoints/catalog';
import { leewouOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { leewou } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof leewou>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.leewou.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Leewou ${status}`,
	);
}

describe('leewou plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = leewou();
		expect(plugin.id).toBe('leewou');
		const ids = leewouOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({ api_key: {} });
	});

	it('uses options when there is no stored connection', async () => {
		const plugin = leewou({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys: {} }, 'endpoint'),
		).resolves.toBe('from-options');
	});

	it('reads the stored key', async () => {
		const plugin = leewou();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('prefers the stored key and falls back to options.key only for the default tenant', async () => {
		const lookup = keyBuilderOf(leewou({ key: 'configured-workspace' }));
		await expect(
			lookup(
				{
					tenantId: 'default',
					keys: { get_api_key: async () => 'selected-workspace' },
				},
				'endpoint',
			),
		).resolves.toBe('selected-workspace');
		await expect(
			lookup(
				{ tenantId: 'default', keys: { get_api_key: async () => null } },
				'endpoint',
			),
		).resolves.toBe('configured-workspace');
		await expect(
			lookup(
				{ tenantId: 'acme', keys: { get_api_key: async () => null } },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('falls back to options.key when a database is set up but nothing is stored', async () => {
		const plugin = leewou({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve(null) } },
				'endpoint',
			),
		).resolves.toBe('from-options');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = leewou();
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
		const plugin = leewou({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = leewouOperations.find(
			(o) =>
				leewouEndpointMeta[o.id as keyof typeof leewouEndpointMeta]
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
