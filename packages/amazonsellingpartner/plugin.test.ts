import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { amazonsellingpartnerEndpointMeta } from './endpoints/catalog';
import { amazonsellingpartnerOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { amazonsellingpartner } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(
	plugin: ReturnType<typeof amazonsellingpartner>,
): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://sellingpartnerapi-na.amazon.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Amazon SP-API ${status}`,
	);
}

describe('amazonsellingpartner plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = amazonsellingpartner();
		expect(plugin.id).toBe('amazonsellingpartner');
		const ids = amazonsellingpartnerOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.authConfig).toEqual({
			oauth_2: { integration: ['environment'], account: ['region'] },
			api_key: { account: ['client_id', 'client_secret', 'region'] },
		});
	});

	it('returns a fresh LWA token without refreshing it', async () => {
		const plugin = amazonsellingpartner();
		const keys = {
			get_integration_credentials: () =>
				Promise.resolve({
					client_id: 'amzn1.application-oa2-client.4f2c',
					client_secret: 'amzn1.oa2-cs.v1.9c1e',
				}),
			get_access_token: () => Promise.resolve('Atza|fresh-token'),
			get_expires_at: () => Promise.resolve(String(Date.now() + 3_000_000)),
			get_refresh_token: () => Promise.resolve('Atzr|refresh'),
		};
		await expect(
			keyBuilderOf(plugin)({ authType: 'oauth_2', keys }, 'endpoint'),
		).resolves.toBe('Atza|fresh-token');
	});

	it('asks for a connection when the account has no refresh token', async () => {
		const plugin = amazonsellingpartner();
		const keys = {
			get_integration_credentials: () =>
				Promise.resolve({
					client_id: 'amzn1.application-oa2-client.4f2c',
					client_secret: 'amzn1.oa2-cs.v1.9c1e',
				}),
			get_access_token: () => Promise.resolve(null),
			get_expires_at: () => Promise.resolve(null),
			get_refresh_token: () => Promise.resolve(null),
		};
		await expect(
			keyBuilderOf(plugin)({ authType: 'oauth_2', keys }, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('rejects a misspelled environment or region when the plugin is made', () => {
		expect(() =>
			amazonsellingpartner({ environment: 'staging' as 'sandbox' }),
		).toThrow('"production" or "sandbox"');
		expect(() => amazonsellingpartner({ region: 'us' as 'na' })).toThrow(
			'"na", "eu" or "fe"',
		);
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = amazonsellingpartner({
			errorHandlers: { DEFAULT: callerDefault },
		});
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
		const write = amazonsellingpartnerOperations.find(
			(o) =>
				amazonsellingpartnerEndpointMeta[
					o.id as keyof typeof amazonsellingpartnerEndpointMeta
				].riskLevel === 'destructive',
		);
		assert.ok(write);
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write.method, write.path),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
