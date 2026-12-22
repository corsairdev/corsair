import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { adobefireflyEndpointMeta } from './endpoints/catalog';
import { adobefireflyOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { adobefirefly } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof adobefirefly>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://firefly-api.adobe.io${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`AdobeFirefly ${status}`,
	);
}

describe('adobefirefly plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = adobefirefly();
		expect(plugin.id).toBe('adobefirefly');
		const ids = adobefireflyOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig?.api_key).toEqual({ account: ['client_id'] });
	});

	it('uses the stored project credentials ahead of default options', async () => {
		const token = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(
					JSON.stringify({ access_token: 'test-token', expires_in: 3600 }),
					{ status: 200 },
				),
			);
		try {
			const options = {
				clientId: 'fallback-client',
				clientSecret: 'fallback-secret',
				scope: 'firefly_api',
			};
			const keys = {
				get_api_key: async () =>
					JSON.stringify({
						clientId: 'stored-client',
						clientSecret: 'stored-secret',
						scope: 'firefly_api,ff_apis',
						userToken: 'user-token',
					}),
			};
			await expect(
				keyBuilderOf(adobefirefly(options))(
					{ tenantId: 'default', options, keys },
					'endpoint',
				),
			).resolves.toBe(
				JSON.stringify({
					clientId: 'stored-client',
					token: 'test-token',
					userToken: 'user-token',
				}),
			);
			const body = token.mock.calls[0]?.[1]?.body as URLSearchParams;
			expect(body.get('client_id')).toBe('stored-client');
			expect(body.get('client_secret')).toBe('stored-secret');
			expect(body.get('scope')).toBe('firefly_api,ff_apis');
		} finally {
			token.mockRestore();
		}
	});

	it('uses a client secret saved as the key with the client id beside it', async () => {
		const token = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ access_token: 'field-token', expires_in: 3600 }),
			);
		try {
			await expect(
				keyBuilderOf(adobefirefly())(
					{
						tenantId: 'personal',
						options: {},
						keys: {
							get_api_key: async () => ' p8e-secret ',
							get_client_id: async () => 'field-client',
						},
					},
					'endpoint',
				),
			).resolves.toBe(
				JSON.stringify({ clientId: 'field-client', token: 'field-token' }),
			);
			const body = token.mock.calls[0]?.[1]?.body as URLSearchParams;
			expect(body.get('client_id')).toBe('field-client');
			expect(body.get('client_secret')).toBe('p8e-secret');
		} finally {
			token.mockRestore();
		}
	});

	it('says what is missing when a saved secret has no client id', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockRejectedValue(new Error('Unexpected request'));
		try {
			const error = await keyBuilderOf(adobefirefly())(
				{
					tenantId: 'personal',
					options: {},
					keys: {
						get_api_key: async () => 'p8e-secret',
						get_client_id: async () => null,
					},
				},
				'endpoint',
				// unknown: a rejection can carry any value; the assertions below check it is an AuthMissingError.
			).catch((e: unknown) => e);
			expect(error).toBeInstanceOf(AuthMissingError);
			expect((error as Error).message).toMatch(/client ID and client secret/);
			expect(fetch).not.toHaveBeenCalled();
		} finally {
			fetch.mockRestore();
		}
	});

	it('rejects malformed stored credentials without sending the options to Adobe', async () => {
		const options = {
			clientId: 'fallback-client',
			clientSecret: 'fallback-secret',
		};
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockRejectedValue(new Error('Unexpected request'));
		try {
			await expect(
				keyBuilderOf(adobefirefly(options))(
					{
						tenantId: 'default',
						options,
						keys: { get_api_key: async () => 'invalid-json' },
					},
					'endpoint',
				),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(fetch).not.toHaveBeenCalled();
		} finally {
			fetch.mockRestore();
		}
	});

	it('uses default project options when the stored credential is empty', async () => {
		const options = {
			clientId: 'option-project',
			clientSecret: 'option-secret',
		};
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ access_token: 'test-option-token', expires_in: 3600 }),
			);
		try {
			await expect(
				keyBuilderOf(adobefirefly(options))(
					{
						tenantId: 'default',
						options,
						keys: { get_api_key: async () => null },
					},
					'endpoint',
				),
			).resolves.toBe(
				JSON.stringify({
					clientId: 'option-project',
					token: 'test-option-token',
				}),
			);
			const form = fetch.mock.calls[0]?.[1]?.body as URLSearchParams;
			expect(form.get('client_secret')).toBe('option-secret');
		} finally {
			fetch.mockRestore();
		}
	});

	it('does not reuse default options for another tenant', async () => {
		const options = {
			clientId: 'fallback-client',
			clientSecret: 'fallback-secret',
		};
		await expect(
			keyBuilderOf(adobefirefly(options))(
				{ tenantId: 'tenant-two', options },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = adobefirefly({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = adobefireflyOperations.find(
			(o) =>
				adobefireflyEndpointMeta[o.id as keyof typeof adobefireflyEndpointMeta]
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
