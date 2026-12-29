import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { SALESLOFT_OAUTH_AUTH_URL, SALESLOFT_OAUTH_TOKEN_URL } from './client';
import { salesloftOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { salesloft } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof salesloft>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.salesloft.com/v2${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Salesloft ${status}`,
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

describe('salesloft plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = salesloft();
		expect(plugin.id).toBe('salesloft');
		const ids = salesloftOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({ api_key: {}, oauth_2: {} });
		expect(salesloft({ authType: 'oauth_2' }).options?.authType).toBe(
			'oauth_2',
		);
	});

	it("signs in through Salesloft's OAuth pages, scopes kept on the app, client secret in the body", () => {
		// developers.salesloft.com/docs/platform/api-basics/oauth-authentication: the sign-in link
		// takes client_id, redirect_uri and response_type=code; scopes are chosen on the app.
		expect(salesloft().oauthConfig).toEqual({
			providerName: 'Salesloft',
			authUrl: 'https://accounts.salesloft.com/oauth/authorize',
			tokenUrl: 'https://accounts.salesloft.com/oauth/token',
			scopes: [],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		});
		expect(SALESLOFT_OAUTH_AUTH_URL).toBe(
			'https://accounts.salesloft.com/oauth/authorize',
		);
	});

	it('uses the key option for the default tenant only', async () => {
		const plugin = salesloft({ key: 'from-options' });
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
					keys: { get_api_key: () => Promise.resolve('globex-key') },
				},
				'endpoint',
			),
		).resolves.toBe('globex-key');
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

	it('uses a stored access token while it is fresh, without a refresh', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const future = String(Math.floor(Date.now() / 1000) + 3600);
		const { keys } = storedConnection({
			accessToken: 'stored-access',
			expiresAt: future,
			refreshToken: 'stored-refresh',
		});
		await expect(
			keyBuilderOf(salesloft())(
				{ tenantId: 'acme', authType: 'oauth_2', keys },
				'endpoint',
			),
		).resolves.toBe('stored-access');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('refreshes an expired token with every documented field and stores the new pair (each refresh revokes the old ones)', async () => {
		const sent: Array<{ url: string; body: string }> = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			sent.push({ url: String(input), body: String(init?.body) });
			// The token answer from api-basics/oauth-authentication.
			return new Response(
				JSON.stringify({
					access_token: 'new-access',
					token_type: 'bearer',
					expires_in: 7200,
					refresh_token: 'new-refresh',
					scope: 'accounts:write calls:read',
					created_at: 1448987410,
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
			keyBuilderOf(salesloft())(
				{ tenantId: 'acme', authType: 'oauth_2', keys },
				'endpoint',
			),
		).resolves.toBe('new-access');
		expect(sent).toHaveLength(1);
		expect(sent[0]?.url).toBe(SALESLOFT_OAUTH_TOKEN_URL);
		const params = new URLSearchParams(sent[0]?.body);
		expect(params.get('grant_type')).toBe('refresh_token');
		expect(params.get('refresh_token')).toBe('old-refresh');
		expect(params.get('client_id')).toBe('fixture-client-id');
		expect(params.get('client_secret')).toBe('fixture-client-secret');
		// The four fields of Salesloft's refresh request (Use Refresh Token), nothing else (Y41).
		expect([...params.keys()].sort()).toEqual([
			'client_id',
			'client_secret',
			'grant_type',
			'refresh_token',
		]);
		expect(written.access_token).toBe('new-access');
		expect(written.refresh_token).toBe('new-refresh');
	});

	it('asks for a connection when the account has none', async () => {
		await expect(
			keyBuilderOf(salesloft())({ tenantId: 'acme' }, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(salesloft())(
				{
					tenantId: 'acme',
					authType: 'api_key',
					keys: { get_api_key: () => Promise.resolve(null) },
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		const { keys } = storedConnection({});
		await expect(
			keyBuilderOf(salesloft())(
				{ tenantId: 'acme', authType: 'oauth_2', keys },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it("gives a webhook the tenant's stored secret, and the option to the default tenant only", async () => {
		const plugin = salesloft({ webhookSecret: 'default-secret' });
		const stored = (value: string | null) => ({
			get_webhook_signature: () => Promise.resolve(value),
		});
		await expect(
			keyBuilderOf(plugin)(
				{ tenantId: 'acme', keys: stored('acme-secret') },
				'webhook',
			),
		).resolves.toBe('acme-secret');
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'acme', keys: stored(null) }, 'webhook'),
		).resolves.toBe('');
		await expect(
			keyBuilderOf(plugin)(
				{ tenantId: 'default', keys: stored(null) },
				'webhook',
			),
		).resolves.toBe('default-secret');
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = salesloft({ errorHandlers: { DEFAULT: callerDefault } });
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

	it('retries a 5xx only for GETs and the two POST lookups (Y61, Y67)', async () => {
		const retry = { maxRetries: 2, retryStrategy: 'exponential_backoff' };
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(503, 'GET')),
		).resolves.toEqual(retry);
		for (const path of ['/meetings/settings/searches', '/email_missing_tags']) {
			await expect(
				errorHandlers.SERVER_ERROR.handler(apiError(503, 'POST', path)),
			).resolves.toEqual(retry);
		}
		// Every other POST, PUT or DELETE runs once, whatever its risk level.
		const once = salesloftOperations.filter(
			(o) =>
				o.method !== 'GET' &&
				o.path !== '/meetings/settings/searches' &&
				o.path !== '/email_missing_tags',
		);
		expect(once.length).toBeGreaterThan(80);
		for (const operation of once) {
			await expect(
				errorHandlers.SERVER_ERROR.handler(
					apiError(503, operation.method, operation.path),
				),
			).resolves.toEqual({ maxRetries: 0 });
		}
	});
});
