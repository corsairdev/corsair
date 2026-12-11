import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { pylonEndpointMeta } from './endpoints/catalog';
import { pylonOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { pylon } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof pylon>): KeyBuilder {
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
		`Pylon ${status}`,
	);
}

describe('pylon plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = pylon();
		expect(plugin.id).toBe('pylon');
		const ids = pylonOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['region'] },
		});
	});

	it('binds a token from options to its region', async () => {
		const plugin = pylon({ key: 'pylon_api_eu_from-options' });
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'endpoint')).resolves.toBe(
			JSON.stringify({ key: 'pylon_api_eu_from-options', region: 'eu' }),
		);
	});

	it('reads a stored token with the stored region', async () => {
		const plugin = pylon();
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						get_api_key: () => Promise.resolve('legacy-token'),
						get_region: () => Promise.resolve('EU'),
					},
				},
				'endpoint',
			),
		).resolves.toBe(JSON.stringify({ key: 'legacy-token', region: 'eu' }));
	});

	it('asks for a connection when no token is stored', async () => {
		const plugin = pylon();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve(null) } },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('treats a missing DEK as no stored token', async () => {
		const plugin = pylon();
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

	it('returns the webhook secret for webhook calls', async () => {
		const plugin = pylon({ key: 'k', webhookSecret: 'whsec-a whsec-b' });
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'webhook')).resolves.toBe(
			'whsec-a whsec-b',
		);
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = pylon({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = pylonOperations.find(
			(o) =>
				pylonEndpointMeta[o.id as keyof typeof pylonEndpointMeta].riskLevel ===
				'destructive',
		);
		assert.ok(write);
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write.method, write.path),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
