import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	OUTREACH_OAUTH_AUTH_URL,
	OUTREACH_OAUTH_SCOPES,
	OUTREACH_OAUTH_TOKEN_URL,
} from './client';
import { outreachEndpointMeta } from './endpoints/catalog';
import { outreachOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { outreach } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof outreach>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.outreach.io/api/v2${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Outreach ${status}`,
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

describe('outreach plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = outreach();
		expect(plugin.id).toBe('outreach');
		const ids = outreachOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.authConfig).toEqual({ oauth_2: {} });
	});

	it("signs in through Outreach's OAuth pages with the client secret in the form body", () => {
		expect(outreach().oauthConfig).toEqual({
			providerName: 'Outreach',
			authUrl: 'https://api.outreach.io/oauth/authorize',
			tokenUrl: 'https://api.outreach.io/oauth/token',
			scopes: [...OUTREACH_OAUTH_SCOPES],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		});
		expect(OUTREACH_OAUTH_AUTH_URL).toBe(
			'https://api.outreach.io/oauth/authorize',
		);
	});

	it('asks for the `.all` scope of each resource it covers', () => {
		expect(OUTREACH_OAUTH_SCOPES).toEqual(
			expect.arrayContaining([
				'prospects.all',
				'accounts.all',
				'sequences.all',
				'sequenceStates.all',
				'mailings.all',
				'webhooks.all',
			]),
		);
		for (const scope of OUTREACH_OAUTH_SCOPES) {
			expect(scope).toMatch(/^[a-z][A-Za-z]+\.(all|read|write)$/);
		}
	});

	// One scope the app's picker lacks fails every sign-in ("The requested scope is invalid,
	// unknown, or malformed"): read-only and write-only resources ask for that level, and
	// custom objects and /types ask for none.
	it('asks for the one level Outreach offers where it offers one', () => {
		expect(OUTREACH_OAUTH_SCOPES).toEqual(
			expect.arrayContaining([
				'auditLogs.read',
				'duties.read',
				'kaiaRecordings.read',
				'mailAliases.read',
				'taskPriorities.read',
				'kaiaVoiceImports.write',
			]),
		);
		for (const missing of [
			'auditLogs.all',
			'kaiaRecordings.all',
			'kaiaVoiceImports.all',
			'customObjects.all',
			'types.all',
			'schema.all',
		]) {
			expect(OUTREACH_OAUTH_SCOPES).not.toContain(missing);
		}
	});

	it('uses the token option for the default tenant only', async () => {
		const plugin = outreach({ key: 'from-options' });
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
			keyBuilderOf(outreach())(
				{ tenantId: 'acme', authType: 'oauth_2', keys },
				'endpoint',
			),
		).resolves.toBe('stored-access');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('refreshes an expired token and stores the new pair (Outreach rotates refresh tokens)', async () => {
		const sent: Array<{ url: string; body: string }> = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			sent.push({ url: String(input), body: String(init?.body) });
			// The token answer from developers.outreach.io/api/oauth.
			return new Response(
				JSON.stringify({
					access_token: 'new-access',
					token_type: 'bearer',
					expires_in: 7200,
					refresh_token: 'new-refresh',
					scope: 'prospects.all',
					created_at: 1503301100,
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
			keyBuilderOf(outreach())(
				{ tenantId: 'acme', authType: 'oauth_2', keys },
				'endpoint',
			),
		).resolves.toBe('new-access');
		expect(sent).toHaveLength(1);
		expect(sent[0]?.url).toBe(OUTREACH_OAUTH_TOKEN_URL);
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
			keyBuilderOf(outreach())({ tenantId: 'acme' }, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
		const { keys } = storedConnection({});
		await expect(
			keyBuilderOf(outreach())(
				{ tenantId: 'acme', authType: 'oauth_2', keys },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it("gives a webhook the tenant's stored secret, and the option to the default tenant only", async () => {
		const plugin = outreach({ webhookSecret: 'default-secret' });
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
		const plugin = outreach({ errorHandlers: { DEFAULT: callerDefault } });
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

	it('retries a 5xx only for reads', async () => {
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(503, 'GET')),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		const write = outreachOperations.find(
			(o) =>
				outreachEndpointMeta[o.id as keyof typeof outreachEndpointMeta]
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
