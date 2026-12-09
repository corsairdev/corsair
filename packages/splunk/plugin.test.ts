import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { resolveSplunkTarget, splunkAccountFields } from './auth';
import { splunkOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { splunk } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof splunk>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://example.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Splunk ${status}`,
	);
}

describe('splunk plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = splunk();
		expect(plugin.id).toBe('splunk');
		const ids = splunkOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: [...splunkAccountFields] },
		});
	});

	it('uses the option token and the default Bearer scheme', async () => {
		const plugin = splunk({
			instanceUrl: 'https://splunk.sandbox.example:8089',
			key: 'from-options',
		});
		const key = await keyBuilderOf(plugin)(
			{ keys: { get_auth_scheme: async () => 'Splunk' } },
			'endpoint',
		);
		const target = await resolveSplunkTarget({ key, options: {} });
		expect(target.headers.Authorization).toBe('Bearer from-options');
	});

	it('pins the stored token to its origin and scheme', async () => {
		const key = await keyBuilderOf(splunk())(
			{
				keys: {
					get_api_key: async () => 'stored',
					get_instance_url: async () => 'https://splunk.sandbox.example:8089',
					get_auth_scheme: async () => 'Splunk',
				},
			},
			'endpoint',
		);
		const target = await resolveSplunkTarget({
			key,
			options: {},
			keys: {
				get_instance_url: async () => 'https://another.example:8089',
			},
		});
		expect(target.base).toBe('https://splunk.sandbox.example:8089');
		expect(target.headers.Authorization).toBe('Splunk stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = splunk();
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
		const plugin = splunk({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = splunkOperations.find((o) => o.method === 'DELETE');
		if (write) {
			await expect(
				errorHandlers.SERVER_ERROR.handler(
					apiError(503, write.method, write.path),
				),
			).resolves.toEqual({ maxRetries: 0 });
		}
	});
});
