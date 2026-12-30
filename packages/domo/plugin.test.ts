import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { domoEndpointMeta } from './endpoints/catalog';
import { domoOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { domo } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof domo>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.domo.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Domo ${status}`,
	);
}

describe('domo plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = domo();
		expect(plugin.id).toBe('domo');
		const ids = domoOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['client_id', 'scopes'] },
		});
	});

	it('exchanges and caches the stored client rather than the option credentials', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(
				async () =>
					new Response(
						JSON.stringify({ access_token: 'test-bearer', expires_in: 3600 }),
					),
			);
		try {
			const plugin = domo({ key: 'fallback', clientId: 'fallback-id' });
			const context = {
				tenantId: 'default',
				keys: {
					get_api_key: async () => 'stored-secret',
					get_client_id: async () => 'stored-client',
					get_scopes: async () => 'data user',
				},
			};
			await expect(
				Promise.all([
					keyBuilderOf(plugin)(context, 'endpoint'),
					keyBuilderOf(plugin)(context, 'endpoint'),
				]),
			).resolves.toEqual(['test-bearer', 'test-bearer']);
			expect(fetch).toHaveBeenCalledTimes(1);
			const [url, request] = fetch.mock.calls[0] ?? [];
			expect(String(url)).toContain('grant_type=client_credentials');
			expect(new URL(String(url)).searchParams.get('scope')).toBe('data user');
			expect(new Headers(request?.headers).get('authorization')).toBe(
				`Basic ${Buffer.from('stored-client:stored-secret').toString('base64')}`,
			);
		} finally {
			fetch.mockRestore();
		}
	});

	it('uses the default credential pair when no stored pair exists', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(
					JSON.stringify({
						access_token: 'fallback-bearer',
						expires_in: 3600,
					}),
				),
		);
		try {
			const plugin = domo({
				key: 'fallback-secret',
				clientId: 'fallback-client',
			});
			const keys = {
				get_api_key: async () => '',
				get_client_id: async () => '',
			};
			await expect(
				keyBuilderOf(plugin)({ tenantId: 'default', keys }, 'endpoint'),
			).resolves.toBe('fallback-bearer');
			await expect(
				keyBuilderOf(plugin)({ tenantId: 'other', keys }, 'endpoint'),
			).rejects.toBeInstanceOf(AuthMissingError);
			await expect(
				keyBuilderOf(plugin)(
					{
						tenantId: 'default',
						keys: {
							...keys,
							get_client_id: async () => 'partial-stored-client',
						},
					},
					'endpoint',
				),
			).rejects.toBeInstanceOf(AuthMissingError);
		} finally {
			fetch.mockRestore();
		}
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = domo();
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
		const plugin = domo({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = domoOperations.find(
			(o) =>
				domoEndpointMeta[o.id as keyof typeof domoEndpointMeta]?.riskLevel !==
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
