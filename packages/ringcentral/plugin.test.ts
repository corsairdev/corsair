import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { RINGCENTRAL_RETRYABLE_POSTS } from './client';
import { ringcentralEndpointMeta } from './endpoints/catalog';
import { ringcentralOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { ringcentral } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof ringcentral>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(
	status: number,
	method = 'GET',
	url = '/restapi/v1.0/account/~',
	retryAfter?: number,
): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://platform.ringcentral.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`RingCentral ${status}`,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

describe('ringcentral plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = ringcentral();
		expect(plugin.id).toBe('ringcentral');
		const ids = ringcentralOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['client_id', 'client_secret', 'owner_id'] },
			oauth_2: { account: ['owner_id'] },
		});
	});

	it('prefers the key from options', async () => {
		const plugin = ringcentral({ key: 'from-options' });
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'endpoint')).resolves.toBe(
			'from-options',
		);
	});

	it('reads the stored key', async () => {
		const plugin = ringcentral();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = ringcentral();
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
		const plugin = ringcentral({ errorHandlers: { DEFAULT: callerDefault } });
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

	it('retries a 5xx only for calls that may be sent again (GETs and query POSTs)', async () => {
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(500, 'GET')),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		const search = ringcentralOperations.find(
			(o) => o.id === 'auditTrail.search',
		);
		assert.ok(search);
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(502, search.method, search.path),
			),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		const write = ringcentralOperations.find(
			(o) =>
				ringcentralEndpointMeta[o.id as keyof typeof ringcentralEndpointMeta]
					.riskLevel === 'destructive',
		);
		assert.ok(write);
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write.method, write.path),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});

	it('leaves a 503 with Retry-After to the client, which waited it (or found it too long)', async () => {
		const error = apiError(503, 'GET', '/restapi/v1.0/account/~', 5_000);
		await expect(errorHandlers.SERVER_ERROR.handler(error)).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('names every query POST it retries, each an operation that only reads', () => {
		for (const id of RINGCENTRAL_RETRYABLE_POSTS) {
			const operation = ringcentralOperations.find((o) => o.id === id);
			expect([id, operation?.method]).toEqual([id, 'POST']);
			expect([
				id,
				ringcentralEndpointMeta[id as keyof typeof ringcentralEndpointMeta]
					?.riskLevel,
			]).toEqual([id, 'read']);
		}
	});
});
