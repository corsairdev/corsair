import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { podioEndpointMeta } from './endpoints/catalog';
import { podioOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { podio } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof podio>): KeyBuilder {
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
		`Podio ${status}`,
	);
}

describe('podio plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = podio();
		expect(plugin.id).toBe('podio');
		const ids = podioOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['app_id', 'client_id', 'client_secret'] },
			oauth_2: {},
		});
	});

	it("signs in with OAuth at Podio's authorize and token URLs, client id and secret in the body", () => {
		const plugin = podio();
		expect(plugin.oauthConfig).toEqual({
			providerName: 'Podio',
			authUrl: 'https://podio.com/oauth/authorize',
			tokenUrl: 'https://api.podio.com/oauth/token',
			scopes: ['global:all'],
			tokenAuthMethod: 'body',
		});
		expect(
			podio({ scopes: ['space:read', 'item:all'] }).oauthConfig?.scopes,
		).toEqual(['space:read', 'item:all']);
	});

	it('prefers the key from options', async () => {
		const plugin = podio({ key: 'from-options' });
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'endpoint')).resolves.toBe(
			'from-options',
		);
	});

	it('sends a stored access token as is when no app id, client id and secret are stored', async () => {
		const plugin = podio();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = podio();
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
		const plugin = podio({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});
});

describe('error handlers', () => {
	it("never retries Podio's 420 rate limit (a rolling hour with no reset time) or a 429", async () => {
		expect(errorHandlers.RATE_LIMIT_ERROR.match(apiError(420))).toBe(true);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(apiError(429))).toBe(true);
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('matches auth, not found and validation statuses', () => {
		expect(errorHandlers.AUTH_ERROR.match(apiError(401))).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(apiError(403))).toBe(true);
		expect(errorHandlers.NOT_FOUND_ERROR.match(apiError(404))).toBe(true);
		// Podio answers 410 for an object that was deleted.
		expect(errorHandlers.NOT_FOUND_ERROR.match(apiError(410))).toBe(true);
		expect(errorHandlers.BAD_REQUEST_ERROR.match(apiError(422))).toBe(true);
		expect(errorHandlers.SERVER_ERROR.match(apiError(503))).toBe(true);
	});

	it('retries a 5xx only for reads', async () => {
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(503, 'GET')),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		const write = podioOperations.find(
			(o) =>
				podioEndpointMeta[o.id as keyof typeof podioEndpointMeta].riskLevel ===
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
