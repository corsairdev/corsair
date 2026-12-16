import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { millionverifierOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { millionverifier } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof millionverifier>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.millionverifier.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`MillionVerifier ${status}`,
	);
}

describe('millionverifier plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = millionverifier();
		expect(plugin.id).toBe('millionverifier');
		const ids = millionverifierOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({ api_key: {} });
	});

	it('uses the key option for the default tenant only', async () => {
		const plugin = millionverifier({ key: 'from-options' });
		const keys = { get_api_key: () => Promise.resolve('stored') };
		await expect(keyBuilderOf(plugin)({ keys }, 'endpoint')).resolves.toBe(
			'from-options',
		);
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys }, 'endpoint'),
		).resolves.toBe('from-options');
		// Another tenant never spends the default account's key.
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'northwind', keys }, 'endpoint'),
		).resolves.toBe('stored');
	});

	it('reads the stored key', async () => {
		const plugin = millionverifier();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = millionverifier();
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
		const plugin = millionverifier({
			errorHandlers: { DEFAULT: callerDefault },
		});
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

	it('retries a 5xx only for reads, by risk level rather than method', async () => {
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(503, 'GET', '/api/v3')),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		for (const [method, url] of [
			['GET', '/bulkapi/stop'],
			['GET', '/bulkapi/v2/delete'],
			['POST', '/bulkapi/v2/upload'],
		]) {
			await expect(
				errorHandlers.SERVER_ERROR.handler(apiError(503, method, url)),
			).resolves.toEqual({ maxRetries: 0 });
		}
	});
});
