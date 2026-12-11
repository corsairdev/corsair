import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { billcomEndpointMeta } from './endpoints/catalog';
import { billcomOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { billcom } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof billcom>): KeyBuilder {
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
		`BILL ${status}`,
	);
}

describe('billcom plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = billcom();
		expect(plugin.id).toBe('billcom');
		const ids = billcomOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: {
				account: [
					'environment',
					'client_id',
					'dev_key',
					'username',
					'password',
					'organization_id',
					'spend_api_token',
					'spend_company_id',
				],
			},
		});
	});

	it('leaves the webhooks API credential to the operation (it depends on the events)', async () => {
		const plugin = billcom({ spendApiToken: 'se-token-from-options' });
		const key = await keyBuilderOf(plugin)(
			{ keys: {}, meteredOperationId: 'webhookEvents.listTypes' },
			'endpoint',
		);
		// Nothing minted, nothing signed in: the operation does that with its input.
		expect(JSON.parse(key)).toEqual({
			environment: 'production',
			deferred: true,
		});
	});

	it('reads the stored values, environment included', async () => {
		const plugin = billcom();
		const key = await keyBuilderOf(plugin)(
			{
				tenantId: 'acme',
				meteredOperationId: 'webhookSubscriptions.list',
				keys: {
					get_environment: () => Promise.resolve('sandbox'),
					get_spend_api_token: () => Promise.resolve('se-token-stored'),
				},
			},
			'endpoint',
		);
		expect(JSON.parse(key)).toEqual({ environment: 'sandbox', deferred: true });
	});

	it('sends no credential to the health checks', async () => {
		const plugin = billcom();
		for (const id of ['health.check', 'health.checkWebhooks']) {
			const key = await keyBuilderOf(plugin)(
				{ keys: {}, meteredOperationId: id },
				'endpoint',
			);
			expect(JSON.parse(key)).toEqual({
				environment: 'production',
				anonymous: true,
			});
		}
	});

	it('keeps options to the default tenant (rule 13)', async () => {
		const plugin = billcom({ spendApiToken: 'se-token-from-options' });
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'acme',
					meteredOperationId: 'webhookEvents.listTypes',
					keys: { get_spend_api_token: () => Promise.resolve(null) },
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = billcom();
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
		const plugin = billcom({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = billcomOperations.find(
			(o) =>
				billcomEndpointMeta[o.id as keyof typeof billcomEndpointMeta]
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
