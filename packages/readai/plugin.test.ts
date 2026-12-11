import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { READAI_OAUTH_SERVERS } from './client';
import { readaiOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { readai } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof readai>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/meetings' },
		{
			url: 'https://api.read.ai/v1/meetings',
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Read AI ${status}`,
	);
}

/** A stored oauth_2 account whose access token has expired. */
function expiredAccount() {
	const stored: Record<string, string> = {};
	return {
		stored,
		keys: {
			get_integration_credentials: () =>
				Promise.resolve({
					client_id: 'fixture-client-id',
					client_secret: 'fixture-client-secret',
				}),
			get_access_token: () => Promise.resolve('fixture-old-access'),
			get_expires_at: () => Promise.resolve('1'),
			get_refresh_token: () => Promise.resolve('fixture-refresh-1'),
			set_access_token: (value: string) => {
				stored.access_token = value;
				return Promise.resolve();
			},
			set_expires_at: (value: string) => {
				stored.expires_at = value;
				return Promise.resolve();
			},
			set_refresh_token: (value: string) => {
				stored.refresh_token = value;
				return Promise.resolve();
			},
			set_scope: (value: string) => {
				stored.scope = value;
				return Promise.resolve();
			},
		},
	};
}

afterEach(() => {
	jest.restoreAllMocks();
});

describe('readai plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = readai();
		expect(plugin.id).toBe('readai');
		const ids = readaiOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.authConfig).toEqual({ oauth_2: {} });
		expect(Object.keys(plugin.webhooks ?? {})).toEqual(['meetings']);
	});

	it('signs in through the region of the plugin', () => {
		expect(readai().oauthConfig).toEqual({
			providerName: 'Read AI',
			authUrl: 'https://authn.read.ai/oauth2/auth',
			tokenUrl: 'https://authn.read.ai/oauth2/token',
			scopes: ['meeting:read', 'offline_access'],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
			pkce: true,
		});
		expect(readai({ region: 'eu' }).oauthConfig).toMatchObject({
			authUrl: 'https://authn-eu.read.ai/oauth2/auth',
			tokenUrl: 'https://authn-eu.read.ai/oauth2/token',
		});
		// `as never` because the type already refuses it; a JavaScript caller can still pass it.
		expect(() => readai({ region: 'apac' as never })).toThrow(
			"region must be 'us' or 'eu'",
		);
	});
});

describe('key builder', () => {
	it('uses the key option for the default tenant only', async () => {
		const plugin = readai({ key: 'fixture-option-token' });
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default' }, 'endpoint'),
		).resolves.toBe('fixture-option-token');
		// Another tenant never borrows the default tenant's token.
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'other' }, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('asks for a connection when there is none', async () => {
		await expect(
			keyBuilderOf(readai())({ tenantId: 'default' }, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
		// A stored account without a refresh token can't get a new access token.
		const account = expiredAccount();
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		await expect(
			keyBuilderOf(readai())(
				{
					tenantId: 'default',
					authType: 'oauth_2',
					keys: {
						...account.keys,
						get_refresh_token: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('returns a fresh stored token as is', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const account = expiredAccount();
		const keys = {
			...account.keys,
			get_access_token: () => Promise.resolve('fixture-fresh-access'),
			get_expires_at: () =>
				Promise.resolve(String(Math.floor(Date.now() / 1000) + 600 + 300)),
		};
		await expect(
			keyBuilderOf(readai())(
				{ tenantId: 't1', authType: 'oauth_2', keys },
				'endpoint',
			),
		).resolves.toBe('fixture-fresh-access');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it.each([
		['us', READAI_OAUTH_SERVERS.us.tokenUrl],
		['eu', READAI_OAUTH_SERVERS.eu.tokenUrl],
	] as const)(
		'refreshes an expired token at the %s token URL with Basic client auth and stores the rotated pair',
		async (region, tokenUrl) => {
			const sent: { url: string; headers: Headers; body: string }[] = [];
			jest
				.spyOn(globalThis, 'fetch')
				.mockImplementation(async (input, init) => {
					sent.push({
						url: String(input),
						headers: new Headers(init?.headers),
						body: String(init?.body),
					});
					// Read AI's token answer (live, 2026-12-08): a 10-minute access
					// token and a new refresh token on every refresh.
					return new Response(
						JSON.stringify({
							access_token: 'fixture-new-access',
							expires_in: 599,
							refresh_token: 'fixture-refresh-2',
							scope: 'meeting:read offline_access',
							token_type: 'bearer',
						}),
						{ status: 200, headers: { 'content-type': 'application/json' } },
					);
				});
			const account = expiredAccount();
			await expect(
				keyBuilderOf(readai({ region }))(
					{ tenantId: 't1', authType: 'oauth_2', keys: account.keys },
					'endpoint',
				),
			).resolves.toBe('fixture-new-access');
			expect(sent).toHaveLength(1);
			expect(sent[0]!.url).toBe(tokenUrl);
			expect(sent[0]!.headers.get('authorization')).toBe(
				`Basic ${Buffer.from('fixture-client-id:fixture-client-secret').toString('base64')}`,
			);
			// The form body core sends to the token URL.
			const form = Object.fromEntries(
				sent[0]!.body
					.split('&')
					.map((pair) => pair.split('=').map(decodeURIComponent)),
			);
			expect(form).toEqual({
				grant_type: 'refresh_token',
				refresh_token: 'fixture-refresh-1',
			});
			expect(account.stored).toMatchObject({
				access_token: 'fixture-new-access',
				refresh_token: 'fixture-refresh-2',
				scope: 'meeting:read offline_access',
			});
		},
	);

	it('asks for a new connection when Read AI refuses the refresh token', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({
					error: 'invalid_grant',
					error_description: 'The refresh token was already used',
				}),
				{ status: 400, headers: { 'content-type': 'application/json' } },
			),
		);
		await expect(
			keyBuilderOf(readai())(
				{ tenantId: 't1', authType: 'oauth_2', keys: expiredAccount().keys },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('gives the webhook source the default tenant option, else the stored keys', async () => {
		const plugin = readai({ webhookSecret: ['fixture-a', 'fixture-b'] });
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default' }, 'webhook'),
		).resolves.toBe('fixture-a,fixture-b');
		await expect(
			keyBuilderOf(readai({ webhookSecret: 'fixture-a fixture-b' }))(
				{ tenantId: 'default' },
				'webhook',
			),
		).resolves.toBe('fixture-a fixture-b');
		const stored = {
			get_webhook_signature: () => Promise.resolve('fixture-stored'),
		};
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'other', keys: stored }, 'webhook'),
		).resolves.toBe('fixture-stored');
		await expect(
			keyBuilderOf(readai())(
				{
					tenantId: 'default',
					keys: {
						get_webhook_signature: () =>
							Promise.reject(new Error('No DEK found')),
					},
				},
				'webhook',
			),
		).resolves.toBe('');
		await expect(
			keyBuilderOf(readai())(
				{
					tenantId: 'default',
					keys: {
						get_webhook_signature: () =>
							Promise.reject(new Error('database down')),
					},
				},
				'webhook',
			),
		).rejects.toThrow('database down');
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = readai({ errorHandlers: { DEFAULT: callerDefault } });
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
		expect(errorHandlers.SERVER_ERROR.match(apiError(404))).toBe(false);
	});

	it('retries a 5xx twice: every route only reads', async () => {
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(503)),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		await expect(
			errorHandlers.SERVER_ERROR.handler(new Error('socket hang up')),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
