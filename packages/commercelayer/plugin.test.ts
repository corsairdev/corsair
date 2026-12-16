import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { clearCommercelayerTokens } from './client';
import { commercelayerEndpointMeta } from './endpoints/catalog';
import { commercelayerOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { commercelayer } from './index';

// A token whose payload names the organization `trailhead` (the plugin reads
// only its payload; Commerce Layer checks the signature).
const TOKEN = `eyJhbGciOiJSUzUxMiJ9.${Buffer.from(
	JSON.stringify({
		organization: { id: 'WXlEOFrjnr', slug: 'trailhead' },
		application: { kind: 'integration' },
	}),
).toString('base64url')}.c2lnbmF0dXJl`;

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof commercelayer>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://yourdomain.commercelayer.io/api/2026-05${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Commerce Layer ${status}`,
	);
}

describe('commercelayer plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = commercelayer();
		expect(plugin.id).toBe('commercelayer');
		const ids = commercelayerOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['client_id', 'organization_id'] },
		});
	});

	it('trades the integration credentials for one cached token', async () => {
		clearCommercelayerTokens();
		const sent: { url: string; body: string }[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			sent.push({ url: String(input), body: String(init?.body) });
			return new Response(
				JSON.stringify({
					access_token: TOKEN,
					token_type: 'bearer',
					expires_in: 7200,
					scope: 'market:all',
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			);
		});
		const plugin = commercelayer({
			key: 'secret-from-options',
			clientId: 'cid-1',
		});
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'endpoint')).resolves.toBe(
			TOKEN,
		);
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'endpoint')).resolves.toBe(
			TOKEN,
		);
		expect(sent).toHaveLength(1);
		expect(sent[0]?.url).toBe('https://auth.commercelayer.io/oauth/token');
		expect(JSON.parse(sent[0]?.body ?? '{}')).toEqual({
			grant_type: 'client_credentials',
			client_id: 'cid-1',
			client_secret: 'secret-from-options',
		});
		jest.restoreAllMocks();
	});

	it("reads a tenant's stored secret and client id", async () => {
		clearCommercelayerTokens();
		const sent: string[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (_input, init) => {
			sent.push(String(init?.body));
			return new Response(
				JSON.stringify({ access_token: TOKEN, expires_in: 7200 }),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			);
		});
		const plugin = commercelayer({ key: 'not-for-tenants', clientId: 'no' });
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'acme',
					keys: {
						get_api_key: () => Promise.resolve('stored-secret'),
						get_client_id: () => Promise.resolve(' stored-id '),
					},
				},
				'endpoint',
			),
		).resolves.toBe(TOKEN);
		expect(JSON.parse(sent[0] ?? '{}')).toMatchObject({
			client_id: 'stored-id',
			client_secret: 'stored-secret',
		});
		jest.restoreAllMocks();
	});

	it('keeps the OAuth reason of a refused sign-in and drops the secret (Y75)', async () => {
		clearCommercelayerTokens();
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({
					error: 'invalid_client',
					error_description:
						'Client authentication failed: the secret refused-secret-77 is not valid.',
				}),
				{ status: 401, headers: { 'content-type': 'application/json' } },
			),
		);
		const plugin = commercelayer({
			key: 'refused-secret-77',
			clientId: 'cid-2',
		});
		const error = await keyBuilderOf(plugin)({ keys: {} }, 'endpoint').catch(
			(caught: unknown) => caught,
		);
		assert.ok(error instanceof ApiError);
		expect(error.status).toBe(401);
		expect(error.message).toBe(
			'Commerce Layer sign-in 401: Client authentication failed: the secret [REDACTED] is not valid. (invalid_client)',
		);
		expect(JSON.stringify(error.request)).not.toContain('refused-secret-77');
		jest.restoreAllMocks();
	});

	it('asks for a connection when no secret or client id is stored', async () => {
		const plugin = commercelayer();
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						get_api_key: () => Promise.resolve(null),
						get_client_id: () => Promise.resolve('cid'),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						get_api_key: () => Promise.resolve('secret'),
						get_client_id: () => Promise.resolve(null),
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
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('gives webhooks the shared secret: options for the default tenant, else stored', async () => {
		await expect(
			keyBuilderOf(commercelayer({ webhookSecret: ' whs-1 ' }))(
				{ keys: {} },
				'webhook',
			),
		).resolves.toBe('whs-1');
		await expect(
			keyBuilderOf(commercelayer({ webhookSecret: 'default-only' }))(
				{
					tenantId: 'acme',
					keys: { get_webhook_signature: () => Promise.resolve('whs-acme') },
				},
				'webhook',
			),
		).resolves.toBe('whs-acme');
		await expect(
			keyBuilderOf(commercelayer())(
				{ keys: { get_webhook_signature: () => Promise.resolve(null) } },
				'webhook',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = commercelayer({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = commercelayerOperations.find(
			(o) =>
				commercelayerEndpointMeta[
					o.id as keyof typeof commercelayerEndpointMeta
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
