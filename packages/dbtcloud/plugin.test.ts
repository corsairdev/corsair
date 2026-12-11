import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { dbtcloudEndpointMeta } from './endpoints/catalog';
import { dbtcloudOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { dbtcloud } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof dbtcloud>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://cloud.getdbt.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`dbt Cloud ${status}`,
	);
}

describe('dbtcloud plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = dbtcloud();
		expect(plugin.id).toBe('dbtcloud');
		const ids = dbtcloudOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['access_url', 'account_id', 'webhook_signature'] },
		});
	});

	it('binds the option key to the option access URL (default tenant)', async () => {
		const plugin = dbtcloud({
			key: 'dbtc_option-token',
			accessUrl: 'ab123.us1.dbt.com/',
		});
		const key = await keyBuilderOf(plugin)({ keys: {} }, 'endpoint');
		expect(JSON.parse(key)).toEqual({
			key: 'dbtc_option-token',
			accessUrl: 'https://ab123.us1.dbt.com',
		});
		// No access URL: the bare token, sent to cloud.getdbt.com.
		await expect(
			keyBuilderOf(dbtcloud({ key: 'dbtc_option-token' }))(
				{ keys: {} },
				'endpoint',
			),
		).resolves.toBe('dbtc_option-token');
	});

	it('sends a stored key without a stored URL to cloud.getdbt.com, never the option URL (Y37)', async () => {
		const key = await keyBuilderOf(
			dbtcloud({ accessUrl: 'https://emea.dbt.com' }),
		)(
			{
				keys: {
					get_api_key: () => Promise.resolve('dbtc_stored-token'),
					get_access_url: () => Promise.resolve(null),
				},
			},
			'endpoint',
		);
		expect(JSON.parse(key)).toEqual({
			key: 'dbtc_stored-token',
			accessUrl: 'https://cloud.getdbt.com',
		});
	});

	it('never pairs an option key with the stored access URL (Y37)', async () => {
		const plugin = dbtcloud({ key: 'dbtc_option-token' });
		const key = await keyBuilderOf(plugin)(
			{
				keys: {
					get_api_key: () => Promise.resolve('dbtc_stored-token'),
					get_access_url: () => Promise.resolve('https://emea.dbt.com'),
				},
			},
			'endpoint',
		);
		expect(key).toBe('dbtc_option-token');
	});

	it('reads the stored token with its stored access URL', async () => {
		const key = await keyBuilderOf(dbtcloud())(
			{
				keys: {
					get_api_key: () => Promise.resolve('dbtc_stored-token'),
					get_access_url: () => Promise.resolve('https://emea.dbt.com'),
				},
			},
			'endpoint',
		);
		expect(JSON.parse(key)).toEqual({
			key: 'dbtc_stored-token',
			accessUrl: 'https://emea.dbt.com',
		});
	});

	it("gives another tenant its own stored login, never the default tenant's options (X19)", async () => {
		const plugin = dbtcloud({
			key: 'dbtc_default-token',
			accessUrl: 'https://cloud.getdbt.com',
		});
		const key = await keyBuilderOf(plugin)(
			{
				tenantId: 'tenant-b',
				keys: {
					get_api_key: () => Promise.resolve('dbtc_tenant-b-token'),
					get_access_url: () => Promise.resolve('xy789.eu2.dbt.com'),
				},
			},
			'endpoint',
		);
		expect(JSON.parse(key)).toEqual({
			key: 'dbtc_tenant-b-token',
			accessUrl: 'https://xy789.eu2.dbt.com',
		});
	});

	it('refuses an access URL the token must not travel to', async () => {
		const build = (accessUrl: string) =>
			keyBuilderOf(dbtcloud({ key: 'dbtc_t', accessUrl }))(
				{ keys: {} },
				'endpoint',
			);
		for (const bad of [
			'http://cloud.getdbt.com',
			'https://cloud.getdbt.com.attacker.example',
			'https://getdbt.com.example.net',
			'https://evil-dbt.com',
			'https://user:pw@cloud.getdbt.com',
			'https://cloud.getdbt.com:8443',
			'https://cloud.getdbt.com/api/v2',
			'https://cloud.getdbt.com?x=1',
			// dbt's own sites, never an account's API (review 5 #7).
			'https://www.getdbt.com',
			'https://docs.getdbt.com',
			'https://status.getdbt.com',
			'https://login.dbt.com',
			'https://www.dbt.com',
			'https://ab123.us9.dbt.com',
		]) {
			await expect(build(bad)).rejects.toThrow('Invalid dbt Cloud access URL');
		}
		await expect(build('ab123.jp1.dbt.com')).resolves.toContain(
			'https://ab123.jp1.dbt.com',
		);
		await expect(build('https://au.dbt.com')).resolves.toContain(
			'https://au.dbt.com',
		);
		await expect(build('acme.getdbt.com')).resolves.toContain(
			'https://acme.getdbt.com',
		);
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = dbtcloud();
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

	it('hands webhooks the option secret, else the stored one', async () => {
		await expect(
			keyBuilderOf(dbtcloud({ webhookSecret: 'hmac-option' }))(
				{ keys: {} },
				'webhook',
			),
		).resolves.toBe('hmac-option');
		await expect(
			keyBuilderOf(dbtcloud())(
				{
					keys: { get_webhook_signature: () => Promise.resolve('hmac-stored') },
				},
				'webhook',
			),
		).resolves.toBe('hmac-stored');
		await expect(
			keyBuilderOf(dbtcloud())(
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
		const plugin = dbtcloud({ errorHandlers: { DEFAULT: callerDefault } });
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

	it('retries a 5xx only for GETs (Y61)', async () => {
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(503, 'GET')),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		// A run trigger may have started the run before the 5xx.
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, 'POST', '/api/v2/accounts/{account_id}/jobs/{id}/run/'),
			),
		).resolves.toEqual({ maxRetries: 0 });
		const write = dbtcloudOperations.find(
			(o) =>
				dbtcloudEndpointMeta[o.id as keyof typeof dbtcloudEndpointMeta]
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
