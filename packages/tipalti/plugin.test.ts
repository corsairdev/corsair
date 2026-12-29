import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { tipaltiEndpointMeta } from './endpoints/catalog';
import { tipaltiOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { tipalti } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof tipalti>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api-p.tipalti.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Tipalti ${status}`,
	);
}

describe('tipalti plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = tipalti();
		expect(plugin.id).toBe('tipalti');
		const ids = tipaltiOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['environment', 'client_id'] },
		});
	});

	it('keeps option credentials to the default tenant (rule 13)', async () => {
		const plugin = tipalti({
			clientId: 'app-from-options',
			key: 'secret-from-options',
		});
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'acme',
					meteredOperationId: 'payees.list',
					keys: {
						get_client_id: () => Promise.resolve(null),
						get_api_key: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('needs both the client ID and the client secret', async () => {
		const plugin = tipalti();
		await expect(
			keyBuilderOf(plugin)(
				{
					meteredOperationId: 'payees.list',
					keys: {
						get_client_id: () => Promise.resolve('3f9a1c'),
						get_api_key: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('refuses an account whose environment differs from the plugin option (Y37)', async () => {
		const plugin = tipalti({ environment: 'sandbox' });
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'acme',
					meteredOperationId: 'payees.list',
					keys: {
						get_environment: () => Promise.resolve('production'),
						get_client_id: () => Promise.resolve('3f9a1c'),
						get_api_key: () => Promise.resolve('client-secret-acme'),
					},
				},
				'endpoint',
			),
		).rejects.toThrow(
			'Tipalti environment mismatch: the plugin is set to sandbox but the account stores production',
		);
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = tipalti();
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						get_client_id: () => Promise.resolve('3f9a1c'),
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
						get_client_id: () => Promise.resolve('3f9a1c'),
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
		const plugin = tipalti({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = tipaltiOperations.find(
			(o) =>
				tipaltiEndpointMeta[o.id as keyof typeof tipaltiEndpointMeta]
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
