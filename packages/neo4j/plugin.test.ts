import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { neo4jEndpointMeta } from './endpoints/catalog';
import { neo4jOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { neo4j } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof neo4j>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.neo4j.io${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Neo4j ${status}`,
	);
}

describe('neo4j plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = neo4j();
		expect(plugin.id).toBe('neo4j');
		const ids = neo4jOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: {
				account: ['client_id', 'query_url', 'query_username', 'query_password'],
			},
		});
	});

	it('binds the Aura API client ID and secret from options (default tenant)', async () => {
		const plugin = neo4j({
			key: 'aura-secret-opt',
			clientId: 'aura-client-opt',
		});
		const key = await keyBuilderOf(plugin)({ keys: {} }, 'endpoint');
		expect(JSON.parse(key)).toEqual({
			api: 'aura',
			clientId: 'aura-client-opt',
			clientSecret: 'aura-secret-opt',
		});
	});

	it('reads the stored Aura API login, never half of it from options', async () => {
		const stored = {
			get_api_key: () => Promise.resolve('aura-secret-stored'),
			get_client_id: () => Promise.resolve('aura-client-stored'),
		};
		const key = await keyBuilderOf(neo4j())({ keys: stored }, 'endpoint');
		expect(JSON.parse(key)).toEqual({
			api: 'aura',
			clientId: 'aura-client-stored',
			clientSecret: 'aura-secret-stored',
		});
		// A secret in options is never paired with a stored client ID.
		await expect(
			keyBuilderOf(neo4j({ key: 'aura-secret-opt' }))(
				{ keys: stored },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('uses the Query API login for query and transaction operations', async () => {
		const key = await keyBuilderOf(neo4j())(
			{
				meteredOperationId: 'transactions.begin',
				keys: {
					get_query_url: () =>
						Promise.resolve('neo4j+s://3f1c9a2b.databases.neo4j.io'),
					get_query_username: () => Promise.resolve('neo4j'),
					get_query_password: () => Promise.resolve('graph-pass-31'),
				},
			},
			'endpoint',
		);
		// Aura's credentials file names the instance as neo4j+s://; its Query API is https.
		expect(JSON.parse(key)).toEqual({
			api: 'query',
			url: 'https://3f1c9a2b.databases.neo4j.io',
			username: 'neo4j',
			password: 'graph-pass-31',
		});
	});

	it("gives another tenant its own stored database, never the default tenant's options (X19)", async () => {
		const plugin = neo4j({
			queryUrl: 'https://default-db.databases.neo4j.io',
			queryUsername: 'neo4j',
			queryPassword: 'default-pass',
		});
		const key = await keyBuilderOf(plugin)(
			{
				tenantId: 'tenant-b',
				meteredOperationId: 'query.read',
				keys: {
					get_query_url: () =>
						Promise.resolve('https://graph.tenant-b.example:7473/'),
					get_query_username: () => Promise.resolve('reader'),
					get_query_password: () => Promise.resolve('tenant-b-pass'),
				},
			},
			'endpoint',
		);
		expect(JSON.parse(key)).toEqual({
			api: 'query',
			url: 'https://graph.tenant-b.example:7473',
			username: 'reader',
			password: 'tenant-b-pass',
		});
	});

	it('refuses a database address the password must not travel to', async () => {
		const build = (url: string) =>
			keyBuilderOf(
				neo4j({ queryUrl: url, queryUsername: 'neo4j', queryPassword: 'p' }),
			)({ meteredOperationId: 'query.run', keys: {} }, 'endpoint');
		await expect(build('http://graph.acme.example:7474')).rejects.toThrow(
			'https URL',
		);
		await expect(build('bolt://graph.acme.example:7687')).rejects.toThrow(
			'https URL',
		);
		await expect(build('https://neo4j:pw@graph.acme.example')).rejects.toThrow(
			'cannot include',
		);
		await expect(build('http://localhost:7474')).resolves.toContain(
			'http://localhost:7474',
		);
	});

	it('asks for a connection when a login is missing', async () => {
		const plugin = neo4j();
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
					meteredOperationId: 'query.run',
					keys: {
						get_query_url: () => Promise.reject(new Error('No DEK found')),
						get_query_username: () => Promise.resolve(null),
						get_query_password: () => Promise.resolve(null),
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
		const plugin = neo4j({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = neo4jOperations.find(
			(o) =>
				neo4jEndpointMeta[o.id as keyof typeof neo4jEndpointMeta].riskLevel ===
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
