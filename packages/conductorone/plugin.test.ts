import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { conductoroneEndpointMeta } from './endpoints/catalog';
import { conductoroneOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { conductorone } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof conductorone>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://conductor.one${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Conductorone ${status}`,
	);
}

describe('conductorone plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = conductorone();
		expect(plugin.id).toBe('conductorone');
		const ids = conductoroneOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({ api_key: { account: ['client_id'] } });
	});

	it('exchanges the default option pair when database keys are empty', async () => {
		const clientId = 'strange-hydra-68836@acme.conductor.one/pcc';
		const secret = 'mock-service-secret';
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ access_token: 'mock-us-token', expires_in: 300 }),
			);
		const plugin = conductorone({ key: secret, clientId });
		const build = keyBuilderOf(plugin);
		await expect(
			build(
				{
					tenantId: 'default',
					keys: {
						get_api_key: async () => null,
						get_client_id: async () => null,
					},
				},
				'endpoint',
			),
		).resolves.toBe('https://acme.conductor.one\nmock-us-token');
		expect(fetcher.mock.calls[0]?.[0]).toBe(
			'https://acme.conductor.one/auth/v1/token',
		);
		expect(fetcher.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			redirect: 'error',
		});
		expect(
			Object.fromEntries(fetcher.mock.calls[0]?.[1]?.body as URLSearchParams),
		).toEqual({
			grant_type: 'client_credentials',
			client_id: clientId,
			client_secret: secret,
		});
	});

	it('uses a named tenant credential and EU hostname over default options', async () => {
		const clientId = 'strange-hydra-68836@acme.c1eu.ai/pcc';
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ access_token: 'mock-eu-token', expires_in: 300 }),
			);
		const plugin = conductorone({
			key: 'mock-default-secret',
			clientId: 'strange-hydra-68836@acme.conductor.one/pcc',
		});
		const keys = {
			get_api_key: async () => 'mock-eu-secret',
			get_client_id: async () => clientId,
		};
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'workspace-eu', keys }, 'endpoint'),
		).resolves.toBe('https://acme.c1eu.ai\nmock-eu-token');
		expect(fetcher.mock.calls[0]?.[0]).toBe(
			'https://acme.c1eu.ai/auth/v1/token',
		);
		expect(
			Object.fromEntries(fetcher.mock.calls[0]?.[1]?.body as URLSearchParams)
				.client_secret,
		).toBe('mock-eu-secret');
	});

	it('keeps the option client ID with a stored default-tenant secret', async () => {
		const clientId = 'strange-hydra-68836@acme.c1eu.ai/pcc';
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ access_token: 'mock-fallback-token', expires_in: 300 }),
			);
		const build = keyBuilderOf(conductorone({ clientId }));
		await expect(
			build(
				{
					tenantId: 'default',
					keys: {
						get_api_key: async () => 'mock-fallback-secret',
						get_client_id: async () => null,
					},
				},
				'endpoint',
			),
		).resolves.toBe('https://acme.c1eu.ai\nmock-fallback-token');
		expect(fetcher.mock.calls[0]?.[0]).toBe(
			'https://acme.c1eu.ai/auth/v1/token',
		);
	});

	it('invalidates a token after a write gets 401, then exchanges on the next read', async () => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ access_token: 'mock-expired-token', expires_in: 300 }),
			)
			.mockResolvedValueOnce(
				Response.json({ message: 'Token expired', code: 16 }, { status: 401 }),
			)
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'mock-replacement-token',
					expires_in: 300,
				}),
			)
			.mockResolvedValueOnce(Response.json({ list: [] }));
		const corsair = createCorsair({
			plugins: [
				conductorone({
					key: 'mock-expired-secret',
					clientId: 'strange-hydra-68836@acme.conductor.one/pcc',
				}),
			],
		});
		await expect(
			corsair.conductorone.api.apps.create({ displayName: 'Service Desk' }),
		).rejects.toMatchObject({ status: 401 });
		await expect(corsair.conductorone.api.apps.list({})).resolves.toEqual({
			list: [],
		});
		expect(fetcher.mock.calls.map(([url]) => String(url))).toEqual([
			'https://acme.conductor.one/auth/v1/token',
			'https://acme.conductor.one/api/v1/apps',
			'https://acme.conductor.one/auth/v1/token',
			'https://acme.conductor.one/api/v1/apps',
		]);
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = conductorone();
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
		const plugin = conductorone({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = conductoroneOperations.find(
			(o) =>
				conductoroneEndpointMeta[o.id as keyof typeof conductoroneEndpointMeta]
					?.riskLevel !== 'read',
		);
		if (!write) throw new Error('no write route');
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write.method, write.path),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
