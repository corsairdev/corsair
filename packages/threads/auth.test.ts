import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { ThreadsOAuthContext } from './auth';
import {
	getThreadsAccessToken,
	renewTokenOnReads,
	tokenExpiryField,
} from './auth';
import { threads } from './index';

const DAY = 24 * 60 * 60;
const now = () => Math.floor(Date.now() / 1000);

function account(stored: {
	accessToken?: string | null;
	expiresAt?: number | null;
	/** The token the stored expiry was saved for; defaults to `accessToken`. */
	expiryFor?: string;
	clientSecret?: string | null;
}) {
	const hasExpiry = stored.expiresAt !== undefined && stored.expiresAt !== null;
	const expiryFor = stored.expiryFor ?? stored.accessToken;
	const state = {
		accessToken: stored.accessToken ?? null,
		expiresAt: hasExpiry ? String(stored.expiresAt) : null,
		fingerprint:
			hasExpiry && expiryFor
				? tokenExpiryField(expiryFor, Number(stored.expiresAt))
				: (null as string | null),
	};
	return {
		state,
		// The key-manager methods the token code reads and writes.
		ctx: {
			tenantId: 'northwind',
			authType: 'oauth_2' as const,
			keys: {
				get_access_token: jest.fn(async () => state.accessToken),
				get_expires_at: jest.fn(async () => state.expiresAt),
				set_access_token: jest.fn(async (value: string) => {
					state.accessToken = value;
				}),
				set_expires_at: jest.fn(async (value: string) => {
					state.expiresAt = value;
				}),
				get_token_fingerprint: jest.fn(async () => state.fingerprint),
				set_token_fingerprint: jest.fn(async (value: string) => {
					state.fingerprint = value;
				}),
				get_refresh_token: jest.fn(async () => null),
				set_refresh_token: jest.fn(async () => undefined),
				set_scope: jest.fn(async () => undefined),
				get_webhook_signature: jest.fn(async () => null),
				get_integration_credentials: jest.fn(async () => ({
					client_id: '990602627938098',
					client_secret: stored.clientSecret ?? null,
					redirect_url: null,
				})),
			},
		} as unknown as ThreadsOAuthContext,
	};
}

function json(body: unknown, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}

let fetchMock: jest.SpyInstance;
beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
});
afterEach(() => jest.restoreAllMocks());

function calledUrl(index = 0): URL {
	return new URL(String(fetchMock.mock.calls[index]?.[0]));
}

describe('Threads token swap', () => {
	it('swaps a fresh sign-in token for a 60-day token and saves its expiry', async () => {
		fetchMock.mockResolvedValue(
			json({
				access_token: 'THQVJlonglived',
				token_type: 'bearer',
				expires_in: 5183944,
			}),
		);
		const { ctx, state } = account({
			accessToken: 'THQVJshortlived',
			clientSecret: 'a1b2C3D4e5f6a7b8',
		});

		await expect(getThreadsAccessToken(ctx)).resolves.toBe('THQVJlonglived');

		const url = calledUrl();
		expect(`${url.origin}${url.pathname}`).toBe(
			'https://graph.threads.com/access_token',
		);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			grant_type: 'th_exchange_token',
			client_secret: 'a1b2C3D4e5f6a7b8',
			access_token: 'THQVJshortlived',
		});
		expect(fetchMock.mock.calls[0]?.[1]).toEqual({
			method: 'GET',
			signal: expect.any(AbortSignal),
		});
		expect(state.accessToken).toBe('THQVJlonglived');
		expect(Number(state.expiresAt) - now()).toBeGreaterThan(5183944 - 5);
		expect(state.fingerprint).toBe(
			tokenExpiryField('THQVJlonglived', Number(state.expiresAt)),
		);
	});

	it('swaps the token from a new sign-in though an old expiry is stored', async () => {
		fetchMock.mockResolvedValue(
			json({ access_token: 'THQVJnewlonglived', expires_in: 5183944 }),
		);
		// Sign-in saved a new one-hour token; the expiry is the old token's.
		const { ctx, state } = account({
			accessToken: 'THQVJnewshortlived',
			expiresAt: now() + 30 * DAY,
			expiryFor: 'THQVJoldlonglived',
			clientSecret: 'a1b2C3D4e5f6a7b8',
		});

		await expect(getThreadsAccessToken(ctx)).resolves.toBe('THQVJnewlonglived');
		expect(calledUrl().pathname).toBe('/access_token');
		expect(calledUrl().searchParams.get('access_token')).toBe(
			'THQVJnewshortlived',
		);
		expect(state.fingerprint).toBe(
			tokenExpiryField('THQVJnewlonglived', Number(state.expiresAt)),
		);
	});

	it('uses a 60-day token that is not close to expiring without a call', async () => {
		const { ctx } = account({
			accessToken: 'THQVJlonglived',
			expiresAt: now() + 30 * DAY,
			clientSecret: 'a1b2C3D4e5f6a7b8',
		});
		await expect(getThreadsAccessToken(ctx)).resolves.toBe('THQVJlonglived');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('extends a 60-day token five days before it expires', async () => {
		fetchMock.mockResolvedValue(
			json({ access_token: 'THQVJrenewed', expires_in: 5183944 }),
		);
		const { ctx, state } = account({
			accessToken: 'THQVJlonglived',
			expiresAt: now() + 4 * DAY,
		});

		await expect(getThreadsAccessToken(ctx)).resolves.toBe('THQVJrenewed');

		const url = calledUrl();
		expect(`${url.origin}${url.pathname}`).toBe(
			'https://graph.threads.com/refresh_access_token',
		);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			grant_type: 'th_refresh_token',
			access_token: 'THQVJlonglived',
		});
		expect(state.accessToken).toBe('THQVJrenewed');
	});

	it('extends a pasted 60-day token the exchange refuses', async () => {
		fetchMock
			.mockResolvedValueOnce(
				json(
					{
						error: {
							message: 'Invalid OAuth access token.',
							type: 'OAuthException',
							code: 190,
						},
					},
					400,
				),
			)
			.mockResolvedValueOnce(
				json({ access_token: 'THQVJrenewed', expires_in: 5183944 }),
			);
		const { ctx } = account({
			accessToken: 'THQVJlonglived',
			clientSecret: 'a1b2C3D4e5f6a7b8',
		});

		await expect(getThreadsAccessToken(ctx)).resolves.toBe('THQVJrenewed');
		expect(calledUrl(1).pathname).toBe('/refresh_access_token');
	});

	it('asks for a new sign-in when Threads rejects an expired token', async () => {
		fetchMock.mockResolvedValue(
			json(
				{
					error: {
						message: 'Error validating access token: Session has expired.',
						type: 'OAuthException',
						code: 190,
					},
				},
				400,
			),
		);
		const { ctx } = account({
			accessToken: 'THQVJlonglived',
			expiresAt: now() - DAY,
		});

		const error = await getThreadsAccessToken(ctx).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(error).toMatchObject({ reason: 'revoked', tenantId: 'northwind' });
	});

	it('asks for a new sign-in when a renewal finds a revoked token that has not expired', async () => {
		fetchMock.mockResolvedValue(
			json(
				{
					error: {
						message:
							'Error validating access token: The user has not authorized application.',
						type: 'OAuthException',
						code: 190,
					},
				},
				400,
			),
		);
		const { ctx } = account({
			accessToken: 'THQVJlonglived',
			expiresAt: now() + 2 * DAY,
		});

		const error = await getThreadsAccessToken(ctx).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(error).toMatchObject({ reason: 'revoked' });
	});

	it('reports a refresh that failed for a moment, not the refused exchange', async () => {
		fetchMock
			.mockResolvedValueOnce(
				json(
					{
						error: {
							message: 'Invalid OAuth access token.',
							type: 'OAuthException',
							code: 190,
						},
					},
					400,
				),
			)
			.mockResolvedValueOnce(
				json({ error: { message: 'Service unavailable', code: 2 } }, 503),
			);
		const { ctx } = account({
			accessToken: 'THQVJlonglived',
			clientSecret: 'a1b2C3D4e5f6a7b8',
		});

		const error = (await getThreadsAccessToken(ctx).catch(
			(e: unknown) => e,
		)) as Error;
		expect(error).not.toBeInstanceOf(AuthMissingError);
		expect(error.message).toBe(
			'Threads refresh_access_token 503: Service unavailable',
		);
	});

	it('stops a token call that never answers and lets the next call try again', async () => {
		jest
			.spyOn(AbortSignal, 'timeout')
			.mockImplementation(() =>
				AbortSignal.abort(new DOMException('timed out', 'TimeoutError')),
			);
		fetchMock.mockImplementation(async (_url, init) => {
			// Honours the signal; would otherwise never answer.
			(init as RequestInit | undefined)?.signal?.throwIfAborted();
			return new Promise<Response>(() => {});
		});
		const { ctx } = account({
			accessToken: 'THQVJlonglived',
			expiresAt: now() + 4 * DAY,
		});

		// Due for renewal but not expired: the stored token still works.
		await expect(getThreadsAccessToken(ctx)).resolves.toBe('THQVJlonglived');
		const refreshAuth = (
			ctx as unknown as { _refreshAuth: () => Promise<string> }
		)._refreshAuth;
		await expect(refreshAuth()).rejects.toThrow(
			'Threads refresh_access_token timed out after 15 s',
		);
		await expect(refreshAuth()).rejects.toThrow('timed out');
		expect(fetchMock).toHaveBeenCalledTimes(3);
	});

	it('keeps a token that has not expired when Threads refuses to extend it', async () => {
		fetchMock.mockResolvedValue(
			json({ error: { message: 'Token too new to refresh', code: 1 } }, 400),
		);
		const { ctx } = account({
			accessToken: 'THQVJlonglived',
			expiresAt: now() + 2 * DAY,
		});
		await expect(getThreadsAccessToken(ctx)).resolves.toBe('THQVJlonglived');
	});

	it('leaves the app secret and token out of an error', async () => {
		fetchMock.mockResolvedValue(
			json(
				{
					error: {
						message:
							'Invalid client_secret a1b2C3D4e5f6a7b8 for THQVJshortlived',
						code: 101,
					},
				},
				400,
			),
		);
		const { ctx } = account({
			accessToken: 'THQVJshortlived',
			clientSecret: 'a1b2C3D4e5f6a7b8',
		});
		const error = (await getThreadsAccessToken(ctx).catch(
			(e: unknown) => e,
		)) as Error;
		expect(error.message).toContain('Threads access_token 400');
		expect(error.message).not.toContain('a1b2C3D4e5f6a7b8');
		expect(error.message).not.toContain('THQVJshortlived');
	});

	it('uses a sign-in token as issued when the app secret is held by the Hub', async () => {
		const { ctx } = account({ accessToken: 'THQVJfromhub' });
		await expect(getThreadsAccessToken(ctx)).resolves.toBe('THQVJfromhub');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('renews once for concurrent calls', async () => {
		fetchMock.mockResolvedValue(
			json({ access_token: 'THQVJlonglived', expires_in: 5183944 }),
		);
		const { ctx } = account({
			accessToken: 'THQVJshortlived',
			clientSecret: 'a1b2C3D4e5f6a7b8',
		});
		const tokens = await Promise.all([
			getThreadsAccessToken(ctx),
			getThreadsAccessToken(ctx),
			getThreadsAccessToken(ctx),
		]);
		expect(tokens).toEqual([
			'THQVJlonglived',
			'THQVJlonglived',
			'THQVJlonglived',
		]);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('forces an extension when core retries a rejected call', async () => {
		fetchMock.mockResolvedValue(
			json({ access_token: 'THQVJrenewed', expires_in: 5183944 }),
		);
		const { ctx } = account({
			accessToken: 'THQVJlonglived',
			expiresAt: now() + 30 * DAY,
		});
		await getThreadsAccessToken(ctx);
		expect(fetchMock).not.toHaveBeenCalled();

		const refreshAuth = (
			ctx as unknown as { _refreshAuth: () => Promise<string> }
		)._refreshAuth;
		await expect(refreshAuth()).resolves.toBe('THQVJrenewed');
		expect(calledUrl().pathname).toBe('/refresh_access_token');
	});
});

describe('Threads token saves that stop part way', () => {
	const dueAccount = () =>
		account({
			accessToken: 'THQVJlonglived',
			// Inside the five-day window: the next call renews it.
			expiresAt: now() + 2 * DAY,
		});

	it('uses a renewed token whose expires_at failed to save, without renewing again', async () => {
		fetchMock.mockResolvedValue(
			json({ access_token: 'THQVJrenewed', expires_in: 5183944 }),
		);
		const { ctx, state } = dueAccount();
		(ctx.keys.set_expires_at as jest.Mock).mockRejectedValueOnce(
			new Error('database unavailable'),
		);

		await expect(getThreadsAccessToken(ctx)).rejects.toThrow(
			'database unavailable',
		);
		expect(state.accessToken).toBe('THQVJrenewed');

		// The token and its expiry were saved together, so the next call uses
		// the renewed token as it is.
		await expect(getThreadsAccessToken(ctx)).resolves.toBe('THQVJrenewed');
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('keeps the old token and its expiry when the expiry write fails first', async () => {
		fetchMock.mockResolvedValue(
			json({ access_token: 'THQVJrenewed', expires_in: 5183944 }),
		);
		const { ctx, state } = dueAccount();
		const before = { ...state };
		(ctx.keys.set_token_fingerprint as jest.Mock).mockRejectedValueOnce(
			new Error('database unavailable'),
		);

		await expect(getThreadsAccessToken(ctx)).rejects.toThrow(
			'database unavailable',
		);
		expect(state).toEqual(before);
		expect(ctx.keys.set_access_token).not.toHaveBeenCalled();
	});

	it('renews the old token again when the new token failed to save', async () => {
		fetchMock
			.mockResolvedValueOnce(
				json({ access_token: 'THQVJrenewed', expires_in: 5183944 }),
			)
			.mockResolvedValueOnce(
				json({ access_token: 'THQVJrenewedagain', expires_in: 5183944 }),
			);
		const { ctx, state } = dueAccount();
		(ctx.keys.set_access_token as jest.Mock).mockRejectedValueOnce(
			new Error('database unavailable'),
		);

		await expect(getThreadsAccessToken(ctx)).rejects.toThrow(
			'database unavailable',
		);
		expect(state.accessToken).toBe('THQVJlonglived');

		// The saved expiry is the new token's, so the old one has none and
		// (with no app secret here) is extended again.
		await expect(getThreadsAccessToken(ctx)).resolves.toBe('THQVJlonglived');
		const renewAfterRejection = (
			ctx as unknown as { _refreshAuth: () => Promise<string> }
		)._refreshAuth;
		await expect(renewAfterRejection()).resolves.toBe('THQVJrenewedagain');
		expect(calledUrl(1).pathname).toBe('/refresh_access_token');
		expect(calledUrl(1).searchParams.get('access_token')).toBe(
			'THQVJlonglived',
		);
		expect(state.fingerprint).toBe(
			tokenExpiryField('THQVJrenewedagain', Number(state.expiresAt)),
		);
	});
});

describe('Threads keyBuilder', () => {
	type KeyBuilder = (
		ctx: unknown,
		source: 'endpoint' | 'webhook',
	) => Promise<string>;
	const keyBuilderOf = (plugin: ReturnType<typeof threads>) =>
		plugin.keyBuilder as unknown as KeyBuilder;

	it('returns the 60-day token for an oauth_2 account', async () => {
		const { ctx } = account({
			accessToken: 'THQVJlonglived',
			expiresAt: now() + 30 * DAY,
		});
		await expect(keyBuilderOf(threads())(ctx, 'endpoint')).resolves.toBe(
			'THQVJlonglived',
		);
	});

	it("signs webhooks with the connected app's secret", async () => {
		const { ctx } = account({ clientSecret: 'a1b2C3D4e5f6a7b8' });
		await expect(keyBuilderOf(threads())(ctx, 'webhook')).resolves.toBe(
			'a1b2C3D4e5f6a7b8',
		);
	});

	it("gives a named tenant its own app's secret over the factory option", async () => {
		const { ctx } = account({ clientSecret: 'a1b2C3D4e5f6a7b8' });
		const plugin = threads({ webhookSecret: 'f6e5d4c3b2a1' });
		// `northwind` is a named tenant: its stored app beats the option.
		await expect(keyBuilderOf(plugin)(ctx, 'webhook')).resolves.toBe(
			'a1b2C3D4e5f6a7b8',
		);
		// The default tenant is the one the option configures.
		await expect(
			keyBuilderOf(plugin)({ ...ctx, tenantId: 'default' }, 'webhook'),
		).resolves.toBe('f6e5d4c3b2a1');
	});

	it('requests every permission the operations use', () => {
		expect(threads().oauthConfig).toMatchObject({
			authUrl: 'https://threads.com/oauth/authorize',
			tokenUrl: 'https://graph.threads.com/oauth/access_token',
			tokenAuthMethod: 'body',
			scopes: [
				'threads_basic',
				'threads_content_publish',
				'threads_read_replies',
				'threads_manage_replies',
				'threads_manage_insights',
				'threads_manage_mentions',
				'threads_keyword_search',
				'threads_delete',
				'threads_location_tagging',
				'threads_profile_discovery',
			],
		});
		expect(
			threads({ scopes: ['threads_basic', 'threads_content_publish'] })
				.oauthConfig?.scopes,
		).toEqual(['threads_basic', 'threads_content_publish']);
	});
});

describe('Threads token renewal on reads', () => {
	const rejected = (code = 190) =>
		new ApiError(
			{ method: 'GET', url: '/me/threads' },
			{
				url: 'https://graph.threads.com/v1.0/me/threads',
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: {
					error: {
						message: 'Error validating access token: Session has expired.',
						type: 'OAuthException',
						code,
					},
				},
			},
			'Threads 400',
		);

	type Endpoint = (ctx: { key?: string }, input: unknown) => Promise<unknown>;

	function tree(run: (key: string | undefined) => Promise<unknown>) {
		const endpoint: Endpoint = async (ctx) => run(ctx.key);
		return renewTokenOnReads(
			{ users: { listThreads: endpoint, delete: endpoint } },
			{
				'users.listThreads': { riskLevel: 'read' },
				'users.delete': { riskLevel: 'destructive' },
			},
		);
	}

	it('renews the token once on a code 190 answer and reads again', async () => {
		fetchMock.mockResolvedValue(
			json({ access_token: 'THQVJrenewed', expires_in: 5183944 }),
		);
		const { ctx } = account({
			accessToken: 'THQVJlonglived',
			expiresAt: now() + 30 * DAY,
		});
		const key = await getThreadsAccessToken(ctx);
		const run = jest.fn(async (sent: string | undefined) => {
			if (sent === 'THQVJlonglived') throw rejected();
			return { data: [] };
		});

		await expect(
			tree(run).users.listThreads({ ...ctx, key }, {}),
		).resolves.toEqual({ data: [] });
		expect(run.mock.calls.map(([sent]) => sent)).toEqual([
			'THQVJlonglived',
			'THQVJrenewed',
		]);
		expect(calledUrl().pathname).toBe('/refresh_access_token');
	});

	it('asks for a new sign-in when the renewal finds the token revoked', async () => {
		fetchMock.mockResolvedValue(
			json(
				{ error: { message: 'Invalid OAuth access token.', code: 190 } },
				400,
			),
		);
		const { ctx } = account({
			accessToken: 'THQVJlonglived',
			expiresAt: now() + 30 * DAY,
		});
		const key = await getThreadsAccessToken(ctx);

		const error = await tree(async () => {
			throw rejected(102);
		})
			.users.listThreads({ ...ctx, key }, {})
			.catch((e: unknown) => e);
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(error).toMatchObject({ reason: 'revoked' });
	});

	it('keeps the original error when the renewal fails for a moment', async () => {
		fetchMock.mockResolvedValue(
			json({ error: { message: 'Service unavailable', code: 2 } }, 503),
		);
		const { ctx } = account({
			accessToken: 'THQVJlonglived',
			expiresAt: now() + 30 * DAY,
		});
		const key = await getThreadsAccessToken(ctx);
		const original = rejected();

		await expect(
			tree(async () => {
				throw original;
			}).users.listThreads({ ...ctx, key }, {}),
		).rejects.toBe(original);
	});

	it('sends the renewed token when core retries the read after a 503', async () => {
		const { ctx: stored } = account({
			accessToken: 'THQVJlonglived',
			expiresAt: now() + 30 * DAY,
		});
		const plugin = threads();
		const api = createCorsair({
			plugins: [
				{
					...plugin,
					// The real oauth_2 key path, on an in-memory account.
					keyBuilder: async (ctx: Record<string, unknown>) => {
						ctx.keys = stored.keys;
						ctx.tenantId = stored.tenantId;
						return getThreadsAccessToken(ctx as unknown as ThreadsOAuthContext);
					},
				} as typeof plugin,
			],
		}).threads.api;
		const sent: string[] = [];
		let reads = 0;
		fetchMock.mockImplementation(async (input: unknown, init?: RequestInit) => {
			const url = new URL(String(input));
			if (url.pathname === '/refresh_access_token') {
				return json({ access_token: 'THQVJrenewed', expires_in: 5183944 });
			}
			sent.push(new Headers(init?.headers).get('authorization') ?? '');
			reads += 1;
			if (reads === 1) {
				return json(
					{
						error: {
							message: 'Error validating access token: Session has expired.',
							type: 'OAuthException',
							code: 190,
						},
					},
					400,
				);
			}
			if (reads === 2) {
				return json(
					{ error: { message: 'Service unavailable', code: 2 } },
					503,
				);
			}
			return json({ data: [], paging: { cursors: {} } });
		});

		await expect(
			api.users.listThreads({ threads_user_id: 'me', limit: 1 }),
		).resolves.toMatchObject({ data: [] });
		// The rejected token once, then the renewed one, also on core's retry.
		expect(sent).toEqual([
			'Bearer THQVJlonglived',
			'Bearer THQVJrenewed',
			'Bearer THQVJrenewed',
		]);
		expect(
			fetchMock.mock.calls.filter(
				([input]) =>
					new URL(String(input)).pathname === '/refresh_access_token',
			),
		).toHaveLength(1);
	});

	it('never sends a write twice', async () => {
		const { ctx } = account({
			accessToken: 'THQVJlonglived',
			expiresAt: now() + 30 * DAY,
		});
		const key = await getThreadsAccessToken(ctx);
		const run = jest.fn(async () => {
			throw rejected();
		});

		await expect(
			tree(run).users.delete({ ...ctx, key }, {}),
		).rejects.toBeInstanceOf(ApiError);
		expect(run).toHaveBeenCalledTimes(1);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});
