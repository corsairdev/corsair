import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	RAINDROP_OAUTH_AUTH_URL,
	RAINDROP_OAUTH_TOKEN_URL,
	RAINDROP_RATE_LIMIT_CONFIG,
} from './client';
import { raindropEndpointMeta } from './endpoints/catalog';
import { raindropOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { raindrop } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof raindrop>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.raindrop.io/rest/v1${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Raindrop ${status}`,
	);
}

/** A connected account's stored OAuth values, with the writes recorded. */
function storedConnection(values: {
	accessToken?: string | null;
	expiresAt?: string | null;
	refreshToken?: string | null;
}) {
	const written: Record<string, string> = {};
	const keys = {
		get_integration_credentials: () =>
			Promise.resolve({
				client_id: 'fixture-client-id',
				client_secret: 'fixture-client-secret',
			}),
		get_access_token: () => Promise.resolve(values.accessToken ?? null),
		get_expires_at: () => Promise.resolve(values.expiresAt ?? null),
		get_refresh_token: () => Promise.resolve(values.refreshToken ?? null),
		set_access_token: async (value: string) => {
			written.access_token = value;
		},
		set_expires_at: async (value: string) => {
			written.expires_at = value;
		},
		set_refresh_token: async (value: string) => {
			written.refresh_token = value;
		},
		set_scope: async (value: string) => {
			written.scope = value;
		},
	};
	return { keys, written };
}

afterEach(() => {
	jest.restoreAllMocks();
});

describe('raindrop plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = raindrop();
		expect(plugin.id).toBe('raindrop');
		const ids = raindropOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: {},
			oauth_2: {},
			managed: {},
		});
		expect(plugin.webhooks).toEqual({});
	});

	it("signs in through Raindrop's OAuth pages, with no scopes", () => {
		expect(raindrop().oauthConfig).toEqual({
			providerName: 'Raindrop.io',
			authUrl: 'https://raindrop.io/oauth/authorize',
			tokenUrl: 'https://api.raindrop.io/v1/oauth/access_token',
			scopes: [],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		});
		expect(RAINDROP_OAUTH_AUTH_URL).toBe('https://raindrop.io/oauth/authorize');
	});

	it('uses the key option for the default tenant only', async () => {
		const plugin = raindrop({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)(
				{ tenantId: 'default', authType: 'api_key', keys: {} },
				'endpoint',
			),
		).resolves.toBe('from-options');
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'globex',
					authType: 'api_key',
					keys: { get_api_key: () => Promise.resolve('globex-token') },
				},
				'endpoint',
			),
		).resolves.toBe('globex-token');
		const future = String(Math.floor(Date.now() / 1000) + 3600);
		const { keys } = storedConnection({
			accessToken: 'globex-access',
			expiresAt: future,
		});
		await expect(
			keyBuilderOf(plugin)(
				{ tenantId: 'globex', authType: 'oauth_2', keys },
				'endpoint',
			),
		).resolves.toBe('globex-access');
	});

	it('reads the stored test token', async () => {
		await expect(
			keyBuilderOf(raindrop())(
				{
					tenantId: 'acme',
					authType: 'api_key',
					keys: { get_api_key: () => Promise.resolve('stored') },
				},
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('uses a stored access token while it is fresh, without a refresh', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const future = String(Math.floor(Date.now() / 1000) + 3600);
		const { keys } = storedConnection({
			accessToken: 'stored-access',
			expiresAt: future,
			refreshToken: 'stored-refresh',
		});
		await expect(
			keyBuilderOf(raindrop({ authType: 'oauth_2' }))(
				{ tenantId: 'acme', authType: 'oauth_2', keys },
				'endpoint',
			),
		).resolves.toBe('stored-access');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('refreshes an expired token with a JSON body and stores the new pair', async () => {
		const sent: Array<{ url: string; body: string; type: string | null }> = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			sent.push({
				url: String(input),
				body: String(init?.body),
				type: new Headers(init?.headers).get('content-type'),
			});
			// The refresh response from the "Obtain access token" page.
			return new Response(
				JSON.stringify({
					access_token: 'ae261404-18r4-47c0-bce3-e18a423da898',
					refresh_token: 'c8080368-fad2-4a9f-b2c9-73d3z850111b',
					expires: 1209599768,
					expires_in: 1209599,
					token_type: 'Bearer',
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			);
		});
		const past = String(Math.floor(Date.now() / 1000) - 60);
		const { keys, written } = storedConnection({
			accessToken: 'old-access',
			expiresAt: past,
			refreshToken: 'old-refresh',
		});
		await expect(
			keyBuilderOf(raindrop({ authType: 'oauth_2' }))(
				{ tenantId: 'acme', authType: 'oauth_2', keys },
				'endpoint',
			),
		).resolves.toBe('ae261404-18r4-47c0-bce3-e18a423da898');
		expect(sent).toHaveLength(1);
		expect(sent[0]?.url).toBe(RAINDROP_OAUTH_TOKEN_URL);
		expect(sent[0]?.type).toBe('application/json');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			grant_type: 'refresh_token',
			refresh_token: 'old-refresh',
			client_id: 'fixture-client-id',
			client_secret: 'fixture-client-secret',
		});
		expect(written.access_token).toBe('ae261404-18r4-47c0-bce3-e18a423da898');
		expect(written.refresh_token).toBe('c8080368-fad2-4a9f-b2c9-73d3z850111b');
	});

	it('asks for a connection when the account has none', async () => {
		await expect(
			keyBuilderOf(raindrop())(
				{
					tenantId: 'acme',
					authType: 'api_key',
					keys: { get_api_key: () => Promise.resolve(null) },
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(raindrop())(
				{
					tenantId: 'acme',
					authType: 'api_key',
					keys: {
						get_api_key: () => Promise.reject(new Error('No DEK found')),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(raindrop())(
				{ tenantId: 'acme', authType: 'oauth_2' },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		const { keys } = storedConnection({});
		await expect(
			keyBuilderOf(raindrop())(
				{ tenantId: 'acme', authType: 'oauth_2', keys },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('has no webhook key: Raindrop documents no webhooks', async () => {
		await expect(
			keyBuilderOf(raindrop({ key: 'from-options' }))(
				{ tenantId: 'default' },
				'webhook',
			),
		).resolves.toBe('');
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = raindrop({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});
});

describe('error handlers', () => {
	it('waits 10, 20 and 40 seconds on a 429: past the end of the one-minute window', () => {
		expect(RAINDROP_RATE_LIMIT_CONFIG.maxRetries).toBe(3);
		expect(RAINDROP_RATE_LIMIT_CONFIG.initialRetryDelay).toBe(10_000);
		expect(RAINDROP_RATE_LIMIT_CONFIG.backoffMultiplier).toBe(2);
	});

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
		expect(errorHandlers.BAD_REQUEST_ERROR.match(apiError(400))).toBe(true);
		expect(errorHandlers.SERVER_ERROR.match(apiError(503))).toBe(true);
	});

	it('retries a 5xx only for reads, decided per operation', async () => {
		for (const operation of raindropOperations) {
			const read =
				raindropEndpointMeta[operation.id as keyof typeof raindropEndpointMeta]
					.riskLevel === 'read';
			await expect(
				errorHandlers.SERVER_ERROR.handler(
					apiError(503, operation.method, operation.path),
				),
			).resolves.toEqual(
				read
					? { maxRetries: 2, retryStrategy: 'exponential_backoff' }
					: { maxRetries: 0 },
			);
		}
		// GET /backup starts a backup (and emails the owner): not retried.
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(503, 'GET', '/backup')),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
