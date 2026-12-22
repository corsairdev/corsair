import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	TEAMLEADER_OAUTH_AUTH_URL,
	TEAMLEADER_OAUTH_TOKEN_URL,
	TEAMLEADER_RATE_LIMIT_CONFIG,
} from './client';
import { teamleaderEndpointMeta } from './endpoints/catalog';
import { teamleaderOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { teamleader } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof teamleader>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'POST', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'POST', url },
		{
			url: `https://api.focus.teamleader.eu${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Teamleader ${status}`,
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

describe('teamleader plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = teamleader();
		expect(plugin.id).toBe('teamleader');
		const ids = teamleaderOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.authConfig).toEqual({ oauth_2: {} });
	});

	it("signs in through Teamleader's OAuth pages, with the scopes set on the integration", () => {
		expect(teamleader().oauthConfig).toEqual({
			providerName: 'Teamleader Focus',
			authUrl: 'https://focus.teamleader.eu/oauth2/authorize',
			tokenUrl: 'https://focus.teamleader.eu/oauth2/access_token',
			scopes: [],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		});
		expect(TEAMLEADER_OAUTH_AUTH_URL).toBe(
			'https://focus.teamleader.eu/oauth2/authorize',
		);
	});

	it('uses the token option for the default tenant only', async () => {
		const plugin = teamleader({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)(
				{ tenantId: 'default', authType: 'oauth_2', keys: {} },
				'endpoint',
			),
		).resolves.toBe('from-options');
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
			keyBuilderOf(teamleader())(
				{ tenantId: 'acme', authType: 'oauth_2', keys },
				'endpoint',
			),
		).resolves.toBe('stored-access');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('refreshes an expired token and stores the new pair (refresh tokens work once)', async () => {
		const sent: Array<{ url: string; body: string }> = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			sent.push({ url: String(input), body: String(init?.body) });
			// The token response from the Authentication page.
			return new Response(
				JSON.stringify({
					token_type: 'Bearer',
					expires_in: 3600,
					access_token: 'new-access',
					refresh_token: 'new-refresh',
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
			keyBuilderOf(teamleader())(
				{ tenantId: 'acme', authType: 'oauth_2', keys },
				'endpoint',
			),
		).resolves.toBe('new-access');
		expect(sent).toHaveLength(1);
		expect(sent[0]?.url).toBe(TEAMLEADER_OAUTH_TOKEN_URL);
		const params = new URLSearchParams(sent[0]?.body);
		expect(params.get('grant_type')).toBe('refresh_token');
		expect(params.get('refresh_token')).toBe('old-refresh');
		expect(params.get('client_id')).toBe('fixture-client-id');
		expect(params.get('client_secret')).toBe('fixture-client-secret');
		expect(written.access_token).toBe('new-access');
		expect(written.refresh_token).toBe('new-refresh');
	});

	it('asks for a connection when the account has none', async () => {
		await expect(
			keyBuilderOf(teamleader())({ tenantId: 'acme' }, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
		const { keys } = storedConnection({});
		await expect(
			keyBuilderOf(teamleader())(
				{ tenantId: 'acme', authType: 'oauth_2', keys },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('has no webhook key: Teamleader webhooks are unsigned', async () => {
		const plugin = teamleader({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default' }, 'webhook'),
		).resolves.toBe('');
		expect(plugin.webhooks).toEqual({});
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = teamleader({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});
});

describe('error handlers', () => {
	it('waits out the sliding minute on a 429: 10, 20 and 40 seconds', () => {
		expect(TEAMLEADER_RATE_LIMIT_CONFIG).toMatchObject({
			enabled: true,
			maxRetries: 3,
			initialRetryDelay: 10_000,
			backoffMultiplier: 2,
		});
		// x-ratelimit-reset is an ISO time core can't parse as a reset epoch.
		expect(TEAMLEADER_RATE_LIMIT_CONFIG.headerNames.resetTime).toBeUndefined();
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
		expect(errorHandlers.SERVER_ERROR.match(apiError(500))).toBe(true);
	});

	it('retries a 5xx for read operations only, though every method is a POST', async () => {
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, 'POST', '/contacts.list'),
			),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, 'POST', '/contacts.add'),
			),
		).resolves.toEqual({ maxRetries: 0 });
		// Every operation that is not a read is never retried.
		for (const operation of teamleaderOperations) {
			const risk =
				teamleaderEndpointMeta[
					operation.id as keyof typeof teamleaderEndpointMeta
				]?.riskLevel;
			const decision = await errorHandlers.SERVER_ERROR.handler(
				apiError(503, operation.method, operation.path),
			);
			expect([operation.id, decision.maxRetries]).toEqual([
				operation.id,
				risk === 'read' ? 2 : 0,
			]);
		}
	});
});
