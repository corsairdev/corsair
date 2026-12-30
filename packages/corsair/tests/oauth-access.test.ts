import { sql } from 'kysely';
import { upsertAccount } from '../core/account-lookup';
import {
	encryptConfig,
	encryptDEK,
	generateDEK,
} from '../core/auth/encryption';
import { AuthMissingError } from '../core/auth/errors/auth-missing';
import { ReconnectRequiredError } from '../core/auth/errors/reconnect-required';
import { createAccountKeyManager } from '../core/auth/key-manager';
import { getOAuthAccessToken } from '../core/auth/oauth-access';
import { resolveManagedAccessToken } from '../hub/managed-auth';
import type { HubConfig } from '../hub/types';
import { createTestDatabase } from './setup-db';

const KEK = 'test-kek-with-at-least-32-characters!!';

const hub: HubConfig = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'ck_prod_test',
	signingSecret: 'sec',
};

async function seed(
	database: ReturnType<typeof createTestDatabase>['database'],
	integrationConfig: Record<string, string>,
	accountConfig: Record<string, string>,
) {
	const now = new Date();
	const dek = generateDEK();
	const encryptedDek = await encryptDEK(dek, KEK);

	await database.db
		.insertInto('corsair_integrations')
		.values({
			id: 'integration-linear',
			created_at: now,
			updated_at: now,
			name: 'linear',
			config: encryptConfig(integrationConfig, dek),
			dek: encryptedDek,
		})
		.execute();

	await database.db
		.insertInto('corsair_accounts')
		.values({
			id: 'account-default',
			created_at: now,
			updated_at: now,
			tenant_id: 'default',
			integration_id: 'integration-linear',
			config: encryptConfig(accountConfig, dek),
			dek: encryptedDek,
		})
		.execute();
}

function makeKeys(database: ReturnType<typeof createTestDatabase>['database']) {
	return createAccountKeyManager({
		authType: 'oauth_2',
		integrationName: 'linear',
		tenantId: 'default',
		kek: KEK,
		database,
	});
}

function jsonResponse(body: unknown) {
	return {
		ok: true,
		status: 200,
		headers: { get: () => 'application/json' },
		text: async () => JSON.stringify(body),
	} as unknown as Response;
}

describe('getOAuthAccessToken switchboard', () => {
	const realFetch = global.fetch;
	afterEach(() => {
		global.fetch = realFetch;
	});

	it.each(['managed', 'local', 'Hub'])(
		'%s: independent stores share a rotation, including a delayed 401',
		async (mode) => {
			const { database, cleanup } = createTestDatabase();
			try {
				await seed(
					database,
					mode === 'local'
						? { client_id: 'fixture', client_secret: 'fixture' }
						: {},
					{
						account_ref: 'first',
						access_token: 'old',
						refresh_token: 'original',
						expires_at: String(Math.floor(Date.now() / 1000) + 3600),
					},
				);
				// Different database objects bypass the in-process WeakMap.
				const request = async () => {
					const store = { ...database };
					const target = {
						hub,
						tenantId: 'default',
						_refreshAuth: undefined as undefined | (() => Promise<string>),
					};
					if (mode === 'managed') {
						const ctx = {
							...target,
							keys: createAccountKeyManager({
								authType: 'managed',
								integrationName: 'linear',
								tenantId: 'default',
								kek: KEK,
								database: store,
							}),
						};
						expect(await resolveManagedAccessToken(ctx, 'linear')).toBe('old');
						return ctx._refreshAuth!;
					}
					const ctx = { ...target, keys: makeKeys(store) };
					expect(
						await getOAuthAccessToken(ctx, {
							plugin: 'linear',
							tokenUrl: 'https://example.invalid/token',
						}),
					).toBe('old');
					return ctx._refreshAuth!;
				};
				const [first, second, delayed, stale] = await Promise.all([
					request(),
					request(),
					request(),
					request(),
				]);
				const mint = jest.fn(async () => {
					await new Promise((resolve) => setTimeout(resolve, 80));
					return Response.json({
						access_token: 'renewed',
						refresh_token: 'rotated',
						expires_in: 3600,
					});
				});
				global.fetch = mint;
				const results = await Promise.allSettled([first(), second()]);
				expect(mint).toHaveBeenCalledTimes(1);
				expect(results).toEqual(
					Array(2).fill({ status: 'fulfilled', value: 'renewed' }),
				);
				await expect(delayed()).resolves.toBe('renewed');
				await makeKeys(database).saveManagedTokens!({
					access_token: 'replacement',
					refresh_token: 'different',
				});
				await expect(stale()).rejects.toThrow(/changed during refresh/);
				expect(mint).toHaveBeenCalledTimes(1);
			} finally {
				cleanup();
			}
		},
	);

	it('BYO+Hub (no local client_secret): refreshes through the hub', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seed(
				database,
				{}, // no client_secret stored locally → BYO+Hub
				{ access_token: 'stale', expires_at: '1', refresh_token: 'byo-rt' },
			);

			let sentUrl = '';
			let sentBody: Record<string, unknown> | null = null;
			global.fetch = (async (url: string, init: RequestInit) => {
				sentUrl = url;
				sentBody = JSON.parse(String(init.body));
				return jsonResponse({ access_token: 'hub-rotated', expires_in: 3600 });
			}) as unknown as typeof fetch;

			const keys = makeKeys(database);
			const ctx = { keys, hub, tenantId: 'default' };
			const token = await getOAuthAccessToken(ctx, {
				plugin: 'linear',
				tokenUrl: 'https://api.linear.app/oauth/token',
			});

			expect(token).toBe('hub-rotated');
			expect(sentUrl).toBe('https://hub.test/oauth/refresh');
			expect(sentBody).toEqual({
				plugin: 'linear',
				tenantId: 'default',
				refresh_token: 'byo-rt',
			});
			expect(typeof (ctx as Record<string, unknown>)._refreshAuth).toBe(
				'function',
			);
		} finally {
			cleanup();
		}
	});

	it('inline (local client_secret present): refreshes at the provider', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seed(
				database,
				{ client_id: 'cid', client_secret: 'csecret' },
				{ access_token: 'stale', expires_at: '1', refresh_token: 'local-rt' },
			);

			let sentUrl = '';
			let sentBody: Record<string, string> = {};
			global.fetch = (async (url: string, init: RequestInit) => {
				sentUrl = url;
				sentBody = Object.fromEntries(new URLSearchParams(String(init.body)));
				return jsonResponse({
					access_token: 'provider-rotated',
					refresh_token: 'local-rt-2',
					expires_in: 3600,
				});
			}) as unknown as typeof fetch;

			const keys = makeKeys(database);
			const ctx = { keys, tenantId: 'default' };
			const token = await getOAuthAccessToken(ctx, {
				plugin: 'linear',
				tokenUrl: 'https://api.linear.app/oauth/token',
			});

			expect(token).toBe('provider-rotated');
			expect(sentUrl).toBe('https://api.linear.app/oauth/token');
			expect(sentBody).toEqual({
				grant_type: 'refresh_token',
				refresh_token: 'local-rt',
				client_id: 'cid',
				client_secret: 'csecret',
			});
			expect(await keys.get_access_token()).toBe('provider-rotated');
			expect(await keys.get_refresh_token()).toBe('local-rt-2');
		} finally {
			cleanup();
		}
	});

	it('accepts a fresh access-only manager but refuses to refresh it', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seed(
				database,
				{ client_id: 'cid', client_secret: 'secret' },
				{ access_token: 'valid' },
			);
			const keys = makeKeys(database);
			Reflect.deleteProperty(keys, 'get_refresh_token');
			const ctx = {
				keys,
				tenantId: 'default',
				_refreshAuth: undefined as undefined | (() => Promise<string>),
			};
			const fetchMock = jest.fn();
			global.fetch = fetchMock;
			await expect(
				getOAuthAccessToken(ctx, {
					plugin: 'linear',
					tokenUrl: 'https://example.invalid/token',
				}),
			).resolves.toBe('valid');
			await expect(ctx._refreshAuth!()).rejects.toMatchObject({
				name: 'AuthMissingError',
			});
			expect(fetchMock).not.toHaveBeenCalled();
		} finally {
			cleanup();
		}
	});

	it('inline: returns the cached token without a refresh when still valid', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			const farFuture = String(Math.floor(Date.now() / 1000) + 3600);
			await seed(
				database,
				{ client_id: 'cid', client_secret: 'csecret' },
				{ access_token: 'good', expires_at: farFuture, refresh_token: 'rt' },
			);

			let called = false;
			global.fetch = (async () => {
				called = true;
				return jsonResponse({ access_token: 'unused' });
			}) as unknown as typeof fetch;

			const keys = makeKeys(database);
			const token = await getOAuthAccessToken(
				{ keys, tenantId: 'default' },
				{ plugin: 'linear', tokenUrl: 'https://api.linear.app/oauth/token' },
			);

			expect(token).toBe('good');
			expect(called).toBe(false);
		} finally {
			cleanup();
		}
	});

	it('single-flights concurrent refreshes into one network call', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seed(
				database,
				{ client_id: 'cid', client_secret: 'csecret' },
				{ access_token: 'stale', expires_at: '1', refresh_token: 'rot-rt' },
			);

			let calls = 0;
			global.fetch = (async () => {
				calls += 1;
				// Rotating provider: the refresh_token is invalidated after first use,
				// so a second concurrent POST with the same token would fail.
				return jsonResponse({
					access_token: 'rotated',
					refresh_token: 'rot-rt-2',
					expires_in: 3600,
				});
			}) as unknown as typeof fetch;

			const keys = makeKeys(database);
			const ctx = { keys, tenantId: 'default' };
			const opts = {
				plugin: 'linear',
				tokenUrl: 'https://api.linear.app/oauth/token',
			};
			const [a, b] = await Promise.all([
				getOAuthAccessToken(ctx, opts),
				getOAuthAccessToken(ctx, opts),
			]);

			expect(a).toBe('rotated');
			expect(b).toBe('rotated');
			expect(calls).toBe(1);
		} finally {
			cleanup();
		}
	});

	it('single-flights one account refreshed through two key managers', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seed(
				database,
				{ client_id: 'cid', client_secret: 'csecret' },
				{ access_token: 'stale', expires_at: '1', refresh_token: 'rot-rt' },
			);
			let calls = 0;
			global.fetch = (async () => {
				calls += 1;
				return jsonResponse({
					access_token: 'rotated',
					refresh_token: 'rot-rt-2',
					expires_in: 3600,
				});
			}) as unknown as typeof fetch;
			const opts = {
				plugin: 'linear',
				tokenUrl: 'https://api.linear.app/oauth/token',
			};
			const tokens = await Promise.all(
				[makeKeys(database), makeKeys(database)].map((keys) =>
					getOAuthAccessToken({ keys, tenantId: 'default' }, opts),
				),
			);
			expect(tokens).toEqual(['rotated', 'rotated']);
			expect(calls).toBe(1);
		} finally {
			cleanup();
		}
	});

	it('_refreshAuth force-refreshes even when the local token still looks fresh', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			const farFuture = String(Math.floor(Date.now() / 1000) + 3600);
			await seed(
				database,
				{ client_id: 'cid', client_secret: 'csecret' },
				{
					access_token: 'revoked-but-unexpired',
					expires_at: farFuture,
					refresh_token: 'rt',
				},
			);

			let calls = 0;
			global.fetch = (async () => {
				calls += 1;
				return jsonResponse({
					access_token: 'force-minted',
					refresh_token: 'rt-2',
					expires_in: 3600,
				});
			}) as unknown as typeof fetch;

			const keys = makeKeys(database);
			const ctx = { keys, tenantId: 'default' } as Record<string, unknown>;
			const first = await getOAuthAccessToken(
				ctx as { keys: typeof keys; tenantId: string },
				{ plugin: 'linear', tokenUrl: 'https://api.linear.app/oauth/token' },
			);
			// Locally fresh → returned as-is, no network.
			expect(first).toBe('revoked-but-unexpired');
			expect(calls).toBe(0);

			// Provider revoked it early: the 401 retry must mint a NEW token, not
			// replay the still-unexpired one.
			const refreshAuth = ctx._refreshAuth as () => Promise<string>;
			const forced = await refreshAuth();
			expect(forced).toBe('force-minted');
			expect(calls).toBe(1);
			expect(await keys.get_access_token()).toBe('force-minted');
		} finally {
			cleanup();
		}
	});

	it('a forced 401 refresh and a routine refresh share one flight (no double-spend)', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seed(
				database,
				{ client_id: 'cid', client_secret: 'csecret' },
				{ access_token: 'stale', expires_at: '1', refresh_token: 'rot-rt' },
			);

			const keys = makeKeys(database);
			const ctx = { keys, tenantId: 'default' } as Record<string, unknown>;
			const opts = {
				plugin: 'linear',
				tokenUrl: 'https://api.linear.app/oauth/token',
			};

			let calls = 0;
			let forced: Promise<string> | undefined;
			global.fetch = (async () => {
				calls += 1;
				// The routine refresh is now in flight (its flight is still open). A
				// concurrent 401 fires the forced refresh: it must JOIN this flight,
				// not start a second exchange of the same rotating refresh_token.
				if (!forced) {
					forced = (ctx._refreshAuth as () => Promise<string>)();
				}
				return jsonResponse({
					access_token: 'rotated',
					refresh_token: 'rot-rt-2',
					expires_in: 3600,
				});
			}) as unknown as typeof fetch;

			await getOAuthAccessToken(
				ctx as { keys: typeof keys; tenantId: string },
				opts,
			);
			await forced;

			expect(calls).toBe(1);
		} finally {
			cleanup();
		}
	});

	it('BYO+Hub: a forced 401 refresh and a routine refresh share one flight (no double-spend)', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seed(
				database,
				{}, // no client_secret → BYO+Hub
				{ access_token: 'stale', expires_at: '1', refresh_token: 'byo-rt' },
			);

			const keys = makeKeys(database);
			const ctx = { keys, hub, tenantId: 'default' } as Record<string, unknown>;
			const opts = {
				plugin: 'linear',
				tokenUrl: 'https://api.linear.app/oauth/token',
			};

			let calls = 0;
			let forced: Promise<string> | undefined;
			global.fetch = (async () => {
				calls += 1;
				// The routine hub refresh is in flight. A concurrent 401 fires the
				// forced refresh: it must JOIN this flight, not POST the same rotating
				// refresh_token to the hub a second time.
				if (!forced) {
					forced = (ctx._refreshAuth as () => Promise<string>)();
				}
				return jsonResponse({ access_token: 'hub-rotated', expires_in: 3600 });
			}) as unknown as typeof fetch;

			await getOAuthAccessToken(
				ctx as { keys: typeof keys; hub: typeof hub; tenantId: string },
				opts,
			);
			await forced;

			expect(calls).toBe(1);
		} finally {
			cleanup();
		}
	});

	it('throws AuthMissing when there is neither a local secret nor a hub', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seed(
				database,
				{},
				{ access_token: 'stale', expires_at: '1', refresh_token: 'rt' },
			);
			const keys = makeKeys(database);
			await expect(
				getOAuthAccessToken(
					{ keys, tenantId: 'default' },
					{ plugin: 'linear', tokenUrl: 'https://api.linear.app/oauth/token' },
				),
			).rejects.toThrow(/linear/);
		} finally {
			cleanup();
		}
	});

	describe.each(['local', 'Hub'])('BYO with %s client secret', (mode) => {
		const opts = {
			plugin: 'linear',
			tokenUrl: 'https://example.invalid/token',
		};
		const app: Record<string, string> =
			mode === 'local'
				? { client_id: 'fixture', client_secret: 'fixture' }
				: {};

		it.each(['kept', 'rotated'])(
			'retries after a lost response once the lease expires (provider %s the token)',
			async (provider) => {
				const { database, cleanup } = createTestDatabase();
				const controller = new AbortController();
				const timeout = jest
					.spyOn(AbortSignal, 'timeout')
					.mockReturnValueOnce(controller.signal);
				const clock = jest.spyOn(Date, 'now').mockReturnValue(Date.now());
				try {
					await seed(database, app, {
						access_token: 'old',
						refresh_token: 'original',
						expires_at: '1',
					});
					const renew = () =>
						getOAuthAccessToken(request({ ...database }), opts);
					const mint = jest.fn(async () => {
						if (provider === 'kept')
							return Response.json({ access_token: 'fresh', expires_in: 3600 });
						// The replacement went out with the reply we lost.
						return Response.json(
							mode === 'local'
								? { error: 'invalid_grant' }
								: { error: 'rejected', errorType: 'reconnect_required' },
							{ status: mode === 'local' ? 400 : 401 },
						);
					});
					mint.mockImplementationOnce(async () => {
						await Promise.resolve();
						controller.abort();
						throw controller.signal.reason;
					});
					global.fetch = mint;
					await expect(renew()).rejects.toThrow(/timed out/);
					await expect(renew()).rejects.toThrow(/did not complete/);
					expect(mint).toHaveBeenCalledTimes(1);
					clock.mockReturnValue(Date.now() + 46_000);
					if (provider === 'kept') {
						await expect(renew()).resolves.toBe('fresh');
					} else {
						await expect(renew()).rejects.toBeInstanceOf(
							mode === 'local' ? AuthMissingError : ReconnectRequiredError,
						);
					}
					expect(mint).toHaveBeenCalledTimes(2);
				} finally {
					timeout.mockRestore();
					clock.mockRestore();
					cleanup();
				}
			},
		);

		it.each(['before retry', 'during exchange'])(
			'rejects a different login on the same row %s',
			async (timing) => {
				const { database, cleanup } = createTestDatabase();
				try {
					const fresh = String(Math.floor(Date.now() / 1000) + 3600);
					await seed(database, app, {
						account_ref: 'first',
						access_token: 'first-access',
						refresh_token: 'first-refresh',
						expires_at: fresh,
					});
					const keys = makeKeys(database);
					const ctx = {
						keys,
						hub,
						tenantId: 'default',
						_refreshAuth: undefined as undefined | (() => Promise<string>),
					};
					const replace = async () => {
						expect(
							await upsertAccount({
								database,
								kek: KEK,
								integrationName: 'linear',
								tenantId: 'default',
								identity: { id: 'second' },
								allowMany: false,
							}),
						).toEqual({ accountId: 'account-default', created: false });
						const delivery = makeKeys(database);
						await delivery.set_access_token('second-access');
						await delivery.set_refresh_token('second-refresh');
						await delivery.set_expires_at(fresh);
						await delivery.set_scope('read');
					};
					const used: string[] = [];
					global.fetch = async (_url, init) => {
						const raw = String(init?.body);
						used.push(
							mode === 'local'
								? new URLSearchParams(raw).get('refresh_token')!
								: JSON.parse(raw).refresh_token,
						);
						if (timing === 'during exchange') await replace();
						return Response.json({
							access_token: 'late',
							refresh_token: 'rotated',
							expires_in: 7200,
							scope: 'write',
						});
					};
					expect(await getOAuthAccessToken(ctx, opts)).toBe('first-access');
					if (timing === 'before retry') await replace();
					await expect(ctx._refreshAuth!()).rejects.toThrow(
						/changed during refresh/,
					);
					expect(used).toEqual(
						timing === 'before retry' ? [] : ['first-refresh'],
					);
					const stored = makeKeys(database);
					expect(await stored.get_access_token()).toBe('second-access');
					expect(await stored.get_refresh_token()).toBe('second-refresh');
					expect(await stored.get_expires_at()).toBe(fresh);
					expect(await stored.get_scope()).toBe('read');
					expect(
						await getOAuthAccessToken({ keys, hub, tenantId: 'default' }, opts),
					).toBe('second-access');
				} finally {
					cleanup();
				}
			},
		);

		it('does not give a stale 401 the new login’s shared response even when tokens match', async () => {
			const { database, cleanup } = createTestDatabase();
			try {
				await seed(database, app, {
					account_ref: 'first',
					access_token: 'same',
					refresh_token: 'same-rt',
				});
				const request = () => ({
					keys: makeKeys(database),
					hub,
					tenantId: 'default',
					_refreshAuth: undefined as undefined | (() => Promise<string>),
				});
				const first = request();
				await getOAuthAccessToken(first, opts);
				await upsertAccount({
					database,
					kek: KEK,
					integrationName: 'linear',
					tenantId: 'default',
					identity: { id: 'second' },
					allowMany: false,
				});
				const second = request();
				await second.keys.saveManagedTokens!({
					access_token: 'same',
					refresh_token: 'same-rt',
				});
				await getOAuthAccessToken(second, opts);
				let stale: Promise<void> | undefined;
				const mint = jest.fn(async () => {
					stale = expect(first._refreshAuth!()).rejects.toThrow(
						/changed during refresh/,
					);
					return Response.json({
						access_token: 'second-new',
						refresh_token: 'rotated',
					});
				});
				global.fetch = mint;
				await expect(second._refreshAuth!()).resolves.toBe('second-new');
				await stale;
				expect(mint).toHaveBeenCalledTimes(1);
				expect(await makeKeys(database).get_refresh_token()).toBe('rotated');
			} finally {
				cleanup();
			}
		});

		function request(
			database: ReturnType<typeof createTestDatabase>['database'],
		) {
			return {
				keys: makeKeys(database),
				hub,
				tenantId: 'default',
				_refreshAuth: undefined as undefined | (() => Promise<string>),
			};
		}

		it('lets the current login refresh when a stale 401 arrives first with the same refresh token', async () => {
			const { database, cleanup } = createTestDatabase();
			try {
				await seed(database, app, {
					access_token: 'old',
					refresh_token: 'retained',
				});
				const stale = request(database);
				await getOAuthAccessToken(stale, opts);
				const current = request(database);
				await current.keys.set_access_token('replacement');
				await getOAuthAccessToken(current, opts);
				global.fetch = jest.fn(async () =>
					Response.json({ access_token: 'renewed', refresh_token: 'rotated' }),
				);
				await Promise.all([
					expect(stale._refreshAuth!()).rejects.toThrow(
						/changed during refresh/,
					),
					expect(current._refreshAuth!()).resolves.toBe('renewed'),
				]);
				expect(global.fetch).toHaveBeenCalledTimes(1);
				expect(await makeKeys(database).get_refresh_token()).toBe('rotated');
			} finally {
				cleanup();
			}
		});

		it('keeps the original grant when a second login gives it a name', async () => {
			const { database, cleanup } = createTestDatabase();
			try {
				await seed(database, app, {
					access_token: 'original',
					refresh_token: 'original-rt',
				});
				const first = request(database);
				const delayed = request(database);
				await getOAuthAccessToken(first, opts);
				await getOAuthAccessToken(delayed, opts);
				await upsertAccount({
					database,
					kek: KEK,
					integrationName: 'linear',
					tenantId: 'default',
					identity: { id: 'second' },
					allowMany: true,
					hubAccounts: [{ id: 'first' }, { id: 'second' }],
				});
				global.fetch = jest.fn(async () =>
					Response.json({ access_token: 'renewed', refresh_token: 'next' }),
				);
				await expect(first._refreshAuth!()).resolves.toBe('renewed');
				await expect(delayed._refreshAuth!()).resolves.toBe('renewed');
				expect(global.fetch).toHaveBeenCalledTimes(1);
				expect(await makeKeys(database).get_refresh_token()).toBe('next');
			} finally {
				cleanup();
			}
		});

		it.each(['renewed', 'old'])(
			'lets a newly named caller join the original unnamed rotation with access %s',
			async (access) => {
				const { database, cleanup } = createTestDatabase();
				try {
					await seed(database, app, {
						access_token: 'old',
						refresh_token: 'original',
					});
					const first = request(database);
					await getOAuthAccessToken(first, opts);
					let namedRetry: Promise<string> | undefined;
					const mint = jest.fn(async () => {
						await upsertAccount({
							database,
							kek: KEK,
							integrationName: 'linear',
							tenantId: 'default',
							identity: { id: 'second' },
							allowMany: true,
							hubAccounts: [{ id: 'first' }, { id: 'second' }],
						});
						const named = request(database);
						await getOAuthAccessToken(named, opts);
						namedRetry = named._refreshAuth!();
						await new Promise<void>((resolve) => setImmediate(resolve));
						return Response.json({
							access_token: access,
							...(access === 'old'
								? { expires_in: 3600 }
								: { refresh_token: 'next' }),
						});
					});
					global.fetch = mint;
					await expect(first._refreshAuth!()).resolves.toBe(access);
					await expect(namedRetry).resolves.toBe(access);
					expect(mint).toHaveBeenCalledTimes(1);
				} finally {
					cleanup();
				}
			},
		);

		it('renews a replacement login while the previous exchange is still pending', async () => {
			const { database, cleanup } = createTestDatabase();
			try {
				await seed(database, app, {
					account_ref: 'first',
					access_token: 'old',
					refresh_token: 'old-rt',
				});
				const first = request(database);
				await getOAuthAccessToken(first, opts);
				let release!: () => void;
				const wait = new Promise<void>((resolve) => {
					release = resolve;
				});
				let started!: () => void;
				const pending = new Promise<void>((resolve) => {
					started = resolve;
				});
				let calls = 0;
				const mint = jest.fn(async () => {
					const old = ++calls === 1;
					if (old) {
						started();
						await wait;
					}
					return Response.json({
						access_token: old ? 'late' : 'second-new',
						refresh_token: old ? 'late-rt' : 'second-next',
					});
				});
				global.fetch = mint;
				const late = expect(first._refreshAuth!()).rejects.toThrow(
					/changed during refresh/,
				);
				await pending;
				await upsertAccount({
					database,
					kek: KEK,
					integrationName: 'linear',
					tenantId: 'default',
					identity: { id: 'second' },
					allowMany: false,
				});
				const second = request(database);
				await second.keys.saveManagedTokens!({
					access_token: 'second',
					refresh_token: 'second-rt',
				});
				await getOAuthAccessToken(second, opts);
				const refreshed = second._refreshAuth!();
				await new Promise<void>((resolve) => setImmediate(resolve));
				release();
				await Promise.all([
					late,
					expect(refreshed).resolves.toBe('second-new'),
				]);
				expect(mint).toHaveBeenCalledTimes(2);
				expect(await makeKeys(database).get_refresh_token()).toBe(
					'second-next',
				);
			} finally {
				cleanup();
			}
		});

		it.each(['401', 'expiry', 'refresh token only'])(
			'uses a completed rotation for a delayed %s, never a reconnect',
			async (trigger) => {
				const { database, cleanup } = createTestDatabase();
				try {
					await seed(database, app, {
						account_ref: 'first',
						access_token: 'old',
						refresh_token: 'original',
						...(trigger !== '401' ? { expires_at: '1' } : {}),
					});
					const first = request(database);
					const delayed = request(database);
					const stale = request(database);
					const rotatedAccess =
						trigger === 'refresh token only' ? 'old' : 'renewed';
					global.fetch = jest.fn(async () =>
						Response.json({
							access_token: rotatedAccess,
							refresh_token: 'next',
							expires_in: 3600,
						}),
					);
					if (trigger === '401') {
						await Promise.all(
							[first, delayed, stale].map((ctx) =>
								getOAuthAccessToken(ctx, opts),
							),
						);
						await first._refreshAuth!();
						await expect(delayed._refreshAuth!()).resolves.toBe('renewed');
						await makeKeys(database).saveManagedTokens!({
							access_token: 'reconnected',
							refresh_token: 'other',
						});
						await expect(stale._refreshAuth!()).rejects.toThrow(
							/changed during refresh/,
						);
					} else {
						// Finish a different manager's refresh between selecting the grant and entering the flight.
						const flight = delayed.keys.single_flight!;
						delayed.keys.single_flight = async (name, run) => {
							await getOAuthAccessToken(first, opts);
							return flight(name, run);
						};
						await expect(getOAuthAccessToken(delayed, opts)).resolves.toBe(
							rotatedAccess,
						);
					}
					expect(global.fetch).toHaveBeenCalledTimes(1);
				} finally {
					cleanup();
				}
			},
		);

		it('uses a verified refresh-only rotation to replace a refused access token', async () => {
			const { database, cleanup } = createTestDatabase();
			try {
				await seed(database, app, {
					access_token: 'old',
					refresh_token: 'original',
				});
				const first = request(database);
				const delayed = request(database);
				await Promise.all(
					[first, delayed].map((ctx) => getOAuthAccessToken(ctx, opts)),
				);
				const exchanges: string[] = [];
				global.fetch = async (_url, init) => {
					const raw = String(init?.body);
					exchanges.push(
						mode === 'local'
							? new URLSearchParams(raw).get('refresh_token')!
							: JSON.parse(raw).refresh_token,
					);
					return Response.json(
						exchanges.length === 1
							? { access_token: 'old', refresh_token: 'next' }
							: { access_token: 'renewed', refresh_token: 'final' },
					);
				};
				await first._refreshAuth!();
				await expect(delayed._refreshAuth!()).resolves.toBe('renewed');
				expect(exchanges).toEqual(['original', 'next']);
			} finally {
				cleanup();
			}
		});

		it('refuses to spend a shared account token without a conditional save', async () => {
			const { database, cleanup } = createTestDatabase();
			try {
				await seed(database, app, {
					access_token: 'old',
					refresh_token: 'original',
				});
				const ctx = request(database);
				ctx.keys.saveManagedTokens = undefined;
				global.fetch = jest.fn(async () =>
					Response.json({ access_token: 'late' }),
				);
				await expect(getOAuthAccessToken(ctx, opts)).resolves.toBe('old');
				await expect(ctx._refreshAuth!()).rejects.toThrow(/saveManagedTokens/);
				expect(global.fetch).not.toHaveBeenCalled();
			} finally {
				cleanup();
			}
		});

		it('stops a setter-only save if a reconnect commits between its writes', async () => {
			const { database, cleanup } = createTestDatabase();
			try {
				await seed(database, app, {
					access_token: 'old',
					refresh_token: 'original',
				});
				const ctx = request(database);
				ctx.keys.saveManagedTokens = undefined;
				ctx.keys.getManagedAccountId = undefined;
				const storeAccess = ctx.keys.set_access_token;
				ctx.keys.set_access_token = async (value) => {
					await storeAccess(value);
					await makeKeys(database).saveManagedTokens!({
						access_token: 'replacement',
						refresh_token: 'replacement-rt',
					});
				};
				await getOAuthAccessToken(ctx, opts);
				global.fetch = async () =>
					Response.json({ access_token: 'late', refresh_token: 'late-rt' });
				await expect(ctx._refreshAuth!()).rejects.toThrow(
					/changed during refresh/,
				);
				const saved = makeKeys(database);
				expect(await saved.get_access_token()).toBe('replacement');
				expect(await saved.get_refresh_token()).toBe('replacement-rt');
			} finally {
				cleanup();
			}
		});

		it('rejects a retry after an unnamed grant was replaced', async () => {
			const { database, cleanup } = createTestDatabase();
			try {
				await seed(database, app, {
					access_token: 'old',
					refresh_token: 'old-rt',
				});
				const keys = makeKeys(database);
				const ctx = {
					keys,
					hub,
					tenantId: 'default',
					_refreshAuth: undefined as undefined | (() => Promise<string>),
				};
				expect(await getOAuthAccessToken(ctx, opts)).toBe('old');
				await keys.set_access_token('replacement');
				await keys.set_refresh_token('other');
				global.fetch = jest.fn();
				await expect(ctx._refreshAuth!()).rejects.toThrow(
					/changed during refresh/,
				);
				expect(global.fetch).not.toHaveBeenCalled();
			} finally {
				cleanup();
			}
		});

		it('rotates once across managers, preserves suppressed expiry and binds the next 401', async () => {
			const { database, cleanup } = createTestDatabase();
			try {
				await seed(database, app, { refresh_token: 'original' });
				await sql`CREATE TABLE rotations (id INTEGER PRIMARY KEY)`.execute(
					database.db,
				);
				await sql`CREATE TRIGGER count_rotations AFTER UPDATE OF config ON corsair_accounts
				WHEN json_extract(OLD.config, '$.access_token') IS NOT json_extract(NEW.config, '$.access_token')
				  OR json_extract(OLD.config, '$.refresh_token') IS NOT json_extract(NEW.config, '$.refresh_token')
					BEGIN INSERT INTO rotations (id) VALUES (1); END`.execute(
					database.db,
				);
				const requests = [makeKeys(database), makeKeys(database)].map(
					(keys) => ({
						keys: { ...keys, set_expires_at: async () => {} },
						hub,
						tenantId: 'default',
						_refreshAuth: undefined as undefined | (() => Promise<string>),
					}),
				);
				const mint = jest.fn(async () =>
					Response.json({
						access_token: 'new',
						refresh_token: 'next',
						expires_in: 3600,
						scope: 'read',
					}),
				);
				global.fetch = mint;
				expect(
					await Promise.all(
						requests.map((ctx) => getOAuthAccessToken(ctx, opts)),
					),
				).toEqual(['new', 'new']);
				expect(mint).toHaveBeenCalledTimes(1);
				const stored = makeKeys(database);
				expect(await stored.get_access_token()).toBe('new');
				expect(await stored.get_refresh_token()).toBe('next');
				expect(await stored.get_expires_at()).toBeNull();
				expect(await stored.get_scope()).toBe('read');
				// This retry must reach the provider with the rotated token. The trigger
				// rejects the second write, leaving all of the first grant in place.
				global.fetch = async (_url, init) => {
					const raw = String(init?.body);
					expect(
						mode === 'local'
							? new URLSearchParams(raw).get('refresh_token')
							: JSON.parse(raw).refresh_token,
					).toBe('next');
					return Response.json({
						access_token: 'unsaved',
						refresh_token: 'unsaved-rt',
					});
				};
				await expect(requests[1]!._refreshAuth!()).rejects.toMatchObject({
					code: 'SQLITE_CONSTRAINT_PRIMARYKEY',
				});
				expect(await stored.get_access_token()).toBe('new');
				expect(await stored.get_refresh_token()).toBe('next');
			} finally {
				cleanup();
			}
		});

		it('keeps only the rotation when a reconnect retained the spent token', async () => {
			const { database, cleanup } = createTestDatabase();
			try {
				await seed(database, app, {
					access_token: 'old',
					refresh_token: 'spent',
					expires_at: '1',
				});
				global.fetch = async () => {
					await makeKeys(database).set_access_token('replacement');
					return Response.json({
						access_token: 'late',
						refresh_token: 'rotated',
						expires_in: 3600,
					});
				};
				await expect(
					getOAuthAccessToken(
						{ keys: makeKeys(database), hub, tenantId: 'default' },
						opts,
					),
				).rejects.toThrow(/changed during refresh/);
				const stored = makeKeys(database);
				expect(await stored.get_access_token()).toBe('replacement');
				expect(await stored.get_refresh_token()).toBe('rotated');
				expect(await stored.get_expires_at()).toBe('1');
			} finally {
				cleanup();
			}
		});
	});
});
