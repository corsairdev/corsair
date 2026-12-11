import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { pipedreamEndpointMeta } from './endpoints/catalog';
import { pipedreamOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { pipedream } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof pipedream>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.pipedream.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Pipedream ${status}`,
	);
}

describe('pipedream plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = pipedream();
		expect(plugin.id).toBe('pipedream');
		const ids = pipedreamOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: {
				account: [
					'client_id',
					'environment',
					'project_id',
					'webhook_signature',
				],
			},
		});
	});

	it('binds the OAuth client from options (default tenant)', async () => {
		const plugin = pipedream({
			key: 'pd-secret-opt',
			clientId: 'pd-client-opt',
			environment: 'development',
		});
		const key = await keyBuilderOf(plugin)({ keys: {} }, 'endpoint');
		expect(JSON.parse(key)).toEqual({
			clientId: 'pd-client-opt',
			clientSecret: 'pd-secret-opt',
			environment: 'development',
		});
	});

	it('reads the stored login, never half of it from options', async () => {
		const stored = {
			get_api_key: () => Promise.resolve('pd-secret-stored'),
			get_client_id: () => Promise.resolve('pd-client-stored'),
			get_environment: () => Promise.resolve(null),
		};
		const key = await keyBuilderOf(pipedream())({ keys: stored }, 'endpoint');
		expect(JSON.parse(key)).toEqual({
			clientId: 'pd-client-stored',
			clientSecret: 'pd-secret-stored',
			environment: 'production',
		});
		// A secret in options is never paired with a stored client ID.
		await expect(
			keyBuilderOf(pipedream({ key: 'pd-secret-opt' }))(
				{ keys: stored },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it("gives another tenant its own stored login, never the default tenant's options", async () => {
		const plugin = pipedream({
			key: 'pd-secret-opt',
			clientId: 'pd-client-opt',
		});
		const key = await keyBuilderOf(plugin)(
			{
				tenantId: 'tenant-b',
				keys: {
					get_api_key: () => Promise.resolve('pd-secret-b'),
					get_client_id: () => Promise.resolve('pd-client-b'),
					get_environment: () => Promise.resolve('development'),
				},
			},
			'endpoint',
		);
		expect(JSON.parse(key)).toEqual({
			clientId: 'pd-client-b',
			clientSecret: 'pd-secret-b',
			environment: 'development',
		});
	});

	it('refuses a stored environment other than production or development', async () => {
		await expect(
			keyBuilderOf(pipedream())(
				{
					keys: {
						get_api_key: () => Promise.resolve('pd-secret'),
						get_client_id: () => Promise.resolve('pd-client'),
						get_environment: () => Promise.resolve('staging'),
					},
				},
				'endpoint',
			),
		).rejects.toThrow('production or development');
	});

	it('asks for a connection when a login is missing', async () => {
		const plugin = pipedream();
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						get_api_key: () => Promise.resolve('pd-secret'),
						get_client_id: () => Promise.resolve(null),
						get_environment: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						get_api_key: () => Promise.reject(new Error('No DEK found')),
						get_client_id: () => Promise.resolve('pd-client'),
						get_environment: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('uses the webhook signing key from options, else the stored one', async () => {
		await expect(
			keyBuilderOf(pipedream({ webhookSecret: 'whsec-opt' }))(
				{ keys: {} },
				'webhook',
			),
		).resolves.toBe('whsec-opt');
		await expect(
			keyBuilderOf(pipedream())(
				{
					keys: {
						get_webhook_signature: () => Promise.resolve('whsec-stored'),
					},
				},
				'webhook',
			),
		).resolves.toBe('whsec-stored');
		await expect(
			keyBuilderOf(pipedream())(
				{ keys: { get_webhook_signature: () => Promise.resolve('  ') } },
				'webhook',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = pipedream({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = pipedreamOperations.find(
			(o) =>
				pipedreamEndpointMeta[o.id as keyof typeof pipedreamEndpointMeta]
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
