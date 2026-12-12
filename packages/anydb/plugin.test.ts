import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { anydbEndpointMeta } from './endpoints/catalog';
import { anydbOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { anydb } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof anydb>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://app.anydb.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`AnyDB ${status}`,
	);
}

describe('anydb plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = anydb();
		expect(plugin.id).toBe('anydb');
		const ids = anydbOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig?.api_key?.account).toEqual([
			'email',
			'api_origin',
			'webhook_secret',
		]);
	});

	it('uses stored API key with the default email option when the stored email is empty', async () => {
		const options = { key: 'from-options', email: 'fixture@example.test' };
		const keys = {
			get_api_key: async () => 'stored-key',
			get_email: async () => '',
		};
		expect(
			await keyBuilderOf(anydb(options))(
				{ tenantId: 'default', keys },
				'endpoint',
			),
		).toBe(
			JSON.stringify({ apiKey: 'stored-key', email: 'fixture@example.test' }),
		);
	});

	it('asks for a connection when the tenant lacks an email', async () => {
		const keys = {
			get_api_key: async () => 'stored-key',
			get_email: async () => null,
		};
		await expect(
			keyBuilderOf(anydb())({ tenantId: 'other', keys }, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = anydb({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});
});

describe('error handlers', () => {
	it('does not retry a 429 again (core already did)', async () => {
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
		// A route that changes data, picked by its risk level, never by its method.
		const write = anydbOperations.find(
			(o) =>
				anydbEndpointMeta[o.id as keyof typeof anydbEndpointMeta]?.riskLevel !==
				'read',
		);
		if (!write) throw new Error('no write route');
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write.method, write.path),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
