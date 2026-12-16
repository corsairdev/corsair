import {
	AuthMissingError,
	createCorsair as createCredentialTestClient,
} from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { waveEndpointMeta } from './endpoints/catalog';
import { waveOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { wave } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof wave>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://gql.waveapps.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Wave ${status}`,
	);
}

describe('wave plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = wave();
		expect(plugin.id).toBe('wave');
		const ids = waveOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig?.oauth_2.account).toContain('webhook_business_id');
	});

	it('prefers the key from options', async () => {
		const plugin = wave({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)(
				{ authType: 'api_key', tenantId: 'default', keys: {} },
				'endpoint',
			),
		).resolves.toBe('from-options');
	});

	it('reads the stored key', async () => {
		const plugin = wave();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = wave();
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
		const plugin = wave({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = waveOperations.find(
			(o) =>
				waveEndpointMeta[o.id as keyof typeof waveEndpointMeta]?.riskLevel !==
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

it('falls back to option credentials with a database and prefers stored credentials when present', async () => {
	const db = createTestDatabase();
	const optionKey = 'mock-option-credential';
	const storedKey = 'mock-stored-credential';
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({ data: { businesses: { edges: [], pageInfo: {} } } }),
		);
	try {
		await createIntegrationAndAccount(db.db, 'wave');
		const c = createCredentialTestClient({
			plugins: [wave({ key: optionKey })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.wave;
		await keys.issue_new_dek();
		expect(await keys.get_api_key()).toBeNull();
		await c.wave.api.businesses.list({ page: 1, pageSize: 2 });
		await keys.set_api_key(storedKey);
		await c.wave.api.businesses.list({ page: 1, pageSize: 2 });
		expect(fetchMock).toHaveBeenCalledTimes(2);
		for (const [i, key] of [optionKey, storedKey].entries()) {
			const init = fetchMock.mock.calls[i]?.[1];
			expect(new Headers(init?.headers).get('Authorization')).toEqual(
				`Bearer ${key}`,
			);
		}
	} finally {
		fetchMock.mockRestore();
		db.cleanup();
	}
});

it('rejects an expired stored OAuth token without a refresh token', async () => {
	const plugin = wave({ authType: 'oauth_2', key: 'mock-default-option' });
	await expect(
		keyBuilderOf(plugin)(
			{
				authType: 'oauth_2',
				tenantId: 'default',
				keys: {
					get_access_token: async () => 'mock-expired-token',
					get_refresh_token: async () => null,
					get_expires_at: async () => '1',
				},
			},
			'endpoint',
		),
	).rejects.toBeInstanceOf(AuthMissingError);
});

it('uses the option redirect for a stored OAuth grant until a redirect is stored', async () => {
	const db = createTestDatabase();
	const optionRedirect = 'https://option.example.test/wave';
	const storedRedirect = 'https://stored.example.test/wave';
	const tokenRequests: URLSearchParams[] = [];
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (url, init) => {
			if (String(url) === 'https://api.waveapps.com/oauth2/token/') {
				tokenRequests.push(new URLSearchParams(String(init?.body)));
				return Response.json({
					access_token: 'mock-refreshed-token',
					expires_in: 3600,
				});
			}
			return Response.json({
				data: { businesses: { edges: [], pageInfo: {} } },
			});
		});
	try {
		await createIntegrationAndAccount(db.db, 'wave');
		const createClient = () =>
			createCredentialTestClient({
				plugins: [
					wave({ authType: 'oauth_2', oauthRedirectUri: optionRedirect }),
				],
				database: db.db,
				kek: '0123456789abcdef0123456789abcdef',
			});
		const c = createClient();
		await c.keys.wave.issue_new_dek();
		await c.keys.wave.set_client_id('mock-wave-app');
		await c.keys.wave.set_client_secret('mock-wave-secret');
		await c.wave.keys.issue_new_dek();
		await c.wave.keys.set_refresh_token('mock-stored-refresh-token');

		await c.wave.api.businesses.list({ page: 1, pageSize: 2 });
		await c.keys.wave.set_redirect_url(storedRedirect);
		await c.wave.keys.set_expires_at('1');
		await createClient().wave.api.businesses.list({ page: 1, pageSize: 2 });

		expect(tokenRequests.map((params) => params.get('redirect_uri'))).toEqual([
			optionRedirect,
			storedRedirect,
		]);
		for (const params of tokenRequests) {
			expect(params.get('refresh_token')).toBe('mock-stored-refresh-token');
		}
	} finally {
		fetchMock.mockRestore();
		db.cleanup();
	}
});
