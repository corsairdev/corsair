import { sql } from 'kysely';
import { upsertAccount } from '../core/account-lookup';
import {
	encryptConfig,
	encryptDEK,
	generateDEK,
} from '../core/auth/encryption';
import { AuthMissingError } from '../core/auth/errors/auth-missing';
import { createAccountKeyManager } from '../core/auth/key-manager';
import { OAuthRefreshTimeoutError } from '../core/auth/oauth-refresh-local';
import {
	getManagedAccessToken,
	resolveManagedAccessToken,
} from '../hub/managed-auth';
import type { HubConfig } from '../hub/types';
import { createTestDatabase } from './setup-db';

const KEK = 'test-kek-with-at-least-32-characters!!';

const hub: HubConfig = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'ck_prod_test',
	signingSecret: 'sec',
};

async function seedManagedAccount(
	database: ReturnType<typeof createTestDatabase>['database'],
	account: Record<string, string>,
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
			config: encryptConfig({}, dek),
			dek: encryptedDek,
		})
		.execute();

	await insertManagedRow(database, 'account-default', account);
}

async function insertManagedRow(
	database: ReturnType<typeof createTestDatabase>['database'],
	id: string,
	account: Record<string, string>,
) {
	const now = new Date();
	const dek = generateDEK();
	const encryptedDek = await encryptDEK(dek, KEK);
	await database.db
		.insertInto('corsair_accounts')
		.values({
			id,
			created_at: now,
			updated_at: now,
			tenant_id: 'default',
			integration_id: 'integration-linear',
			config: encryptConfig(account, dek),
			dek: encryptedDek,
		})
		.execute();
}

function managedKeys(
	database: ReturnType<typeof createTestDatabase>['database'],
) {
	return createAccountKeyManager({
		authType: 'managed',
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

describe('getManagedAccessToken — stateless refresh (B4)', () => {
	const realFetch = global.fetch;
	afterEach(() => {
		global.fetch = realFetch;
	});

	it('sends its own refresh_token so Hub can mint statelessly', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seedManagedAccount(database, {
				access_token: 'stale',
				expires_at: '1',
				refresh_token: 'managed-rt',
			});

			let sentBody: Record<string, unknown> | null = null;
			global.fetch = (async (_url: string, init: RequestInit) => {
				sentBody = JSON.parse(String(init.body));
				return jsonResponse({ access_token: 'rotated', expires_in: 3600 });
			}) as unknown as typeof fetch;

			const result = await getManagedAccessToken({
				keys: managedKeys(database),
				hub,
				plugin: 'linear',
				tenantId: 'default',
			});

			expect(result.accessToken).toBe('rotated');
			expect(sentBody).toEqual({
				plugin: 'linear',
				tenantId: 'default',
				refresh_token: 'managed-rt',
			});
		} finally {
			cleanup();
		}
	});

	it('collapses concurrent refreshes on one store into a single Hub mint', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seedManagedAccount(database, {
				access_token: 'stale',
				expires_at: '1',
				refresh_token: 'managed-rt',
			});

			let calls = 0;
			global.fetch = (async () => {
				calls += 1;
				// Rotating provider: a second concurrent mint with the same
				// refresh_token would fail, so both callers must share one flight.
				return jsonResponse({
					access_token: 'rotated',
					refresh_token: 'managed-rt-2',
					expires_in: 3600,
				});
			}) as unknown as typeof fetch;

			const keys = managedKeys(database);
			const ctx = { keys, hub, plugin: 'linear', tenantId: 'default' };
			const [a, b] = await Promise.all([
				getManagedAccessToken(ctx),
				getManagedAccessToken(ctx),
			]);

			expect(a.accessToken).toBe('rotated');
			expect(b.accessToken).toBe('rotated');
			expect(calls).toBe(1);
		} finally {
			cleanup();
		}
	});

	it('collapses a concurrent forced (401) refresh and a routine refresh into one Hub mint', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seedManagedAccount(database, {
				access_token: 'stale',
				expires_at: '1',
				refresh_token: 'managed-rt',
			});

			let calls = 0;
			global.fetch = (async () => {
				calls += 1;
				return jsonResponse({
					access_token: 'rotated',
					refresh_token: 'managed-rt-2',
					expires_in: 3600,
				});
			}) as unknown as typeof fetch;

			const keys = managedKeys(database);
			const ctx = { keys, hub, plugin: 'linear', tenantId: 'default' };
			// A 401 retry (forceRefresh) racing an expiry refresh must not spend the
			// rotating refresh_token twice — they share one flight.
			const [routine, forced] = await Promise.all([
				getManagedAccessToken(ctx),
				getManagedAccessToken(ctx, { forceRefresh: true }),
			]);

			expect(routine.accessToken).toBe('rotated');
			expect(forced.accessToken).toBe('rotated');
			expect(calls).toBe(1);
		} finally {
			cleanup();
		}
	});

	it('renews once when two 401 retries join a routine read of a still-current token', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seedManagedAccount(database, {
				access_token: 'rejected',
				expires_at: String(Math.floor(Date.now() / 1000) + 3600),
				refresh_token: 'managed-rt',
			});
			const mint = jest.fn(async () =>
				jsonResponse({
					access_token: 'renewed',
					refresh_token: 'rotated',
					expires_in: 3600,
				}),
			);
			global.fetch = mint;
			const keys = managedKeys(database);
			const ctx = { keys, hub, plugin: 'linear', tenantId: 'default' };
			const [routine, first, second] = await Promise.all([
				getManagedAccessToken(ctx),
				getManagedAccessToken(ctx, { forceRefresh: true }),
				getManagedAccessToken(ctx, { forceRefresh: true }),
			]);

			expect(routine.accessToken).toBe('rejected');
			expect(first).toMatchObject({ accessToken: 'renewed', refreshed: true });
			expect(second).toEqual(first);
			expect(mint).toHaveBeenCalledTimes(1);
			expect(await keys.get_refresh_token()).toBe('rotated');
		} finally {
			cleanup();
		}
	});

	it('keeps the original endpoint account when the row changes before a 401', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			const expires_at = String(Math.floor(Date.now() / 1000) + 3600);
			await seedManagedAccount(database, {
				access_token: 'first',
				refresh_token: 'first-rt',
				expires_at,
			});
			const keys = managedKeys(database);
			const ctx: Parameters<typeof resolveManagedAccessToken>[0] = {
				keys,
				hub,
				tenantId: 'default',
			};
			expect(await resolveManagedAccessToken(ctx, 'linear')).toBe('first');
			const retry = ctx._refreshAuth as () => Promise<string>;
			await database.db
				.deleteFrom('corsair_accounts')
				.where('id', '=', 'account-default')
				.execute();
			await insertManagedRow(database, 'replacement', {
				access_token: 'second',
				refresh_token: 'second-rt',
				expires_at,
			});
			const mint = jest.fn(async () =>
				Response.json({ access_token: 'wrong-account' }),
			);
			global.fetch = mint;
			const next = resolveManagedAccessToken(
				{ keys, hub, tenantId: 'default' },
				'linear',
			);
			await expect(retry()).rejects.toThrow('Managed account changed');
			expect(await next).toBe('second');
			expect(mint).not.toHaveBeenCalled();
		} finally {
			cleanup();
		}
	});

	it('rejects a 401 callback after another provider login takes the same row', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			const expires = String(Math.floor(Date.now() / 1000) + 3600);
			await seedManagedAccount(database, {
				account_ref: 'login-one',
				access_token: 'first',
				refresh_token: 'first-rt',
				expires_at: expires,
			});
			const keys = managedKeys(database);
			const ctx: Parameters<typeof resolveManagedAccessToken>[0] = {
				keys,
				hub,
				tenantId: 'default',
			};
			expect(await resolveManagedAccessToken(ctx, 'linear')).toBe('first');
			const retry = ctx._refreshAuth as () => Promise<string>;
			const replaced = await upsertAccount({
				database,
				kek: KEK,
				integrationName: 'linear',
				tenantId: 'default',
				identity: { id: 'login-two' },
				allowMany: false,
			});
			expect(replaced).toEqual({
				accountId: 'account-default',
				created: false,
			});
			await keys.saveManagedTokens?.(
				{ access_token: 'second', refresh_token: 'second-rt' },
				expires,
			);
			const mint = jest.fn(async () =>
				Response.json({ access_token: 'wrong-account' }),
			);
			global.fetch = mint;
			const next = resolveManagedAccessToken(
				{ keys, hub, tenantId: 'default' },
				'linear',
			);
			await expect(retry()).rejects.toThrow('Managed account changed');
			expect(await next).toBe('second');
			expect(mint).not.toHaveBeenCalled();
		} finally {
			cleanup();
		}
	});

	it('keeps a rotation when adding a second account names the first one', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seedManagedAccount(database, {
				access_token: 'old',
				refresh_token: 'spent',
			});
			const keys = managedKeys(database);
			global.fetch = async () => {
				await upsertAccount({
					database,
					kek: KEK,
					integrationName: 'linear',
					tenantId: 'default',
					identity: { id: 'second' },
					hubAccounts: [{ id: 'first' }, { id: 'second' }],
					allowMany: true,
				});
				return Response.json({
					access_token: 'renewed',
					refresh_token: 'next',
				});
			};
			await getManagedAccessToken(
				{ keys, hub, plugin: 'linear', tenantId: 'default' },
				{ forceRefresh: true },
			);
			const first = createAccountKeyManager({
				authType: 'managed',
				database,
				kek: KEK,
				integrationName: 'linear',
				tenantId: 'default',
				account: { ref: 'first' },
			});
			expect(await first.get_access_token()).toBe('renewed');
			expect(await first.get_refresh_token()).toBe('next');
		} finally {
			cleanup();
		}
	});

	it('respects a managed key wrapper that suppresses synthetic expiries', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seedManagedAccount(database, {
				access_token: 'first',
				refresh_token: 'first-rt',
			});
			const stored = managedKeys(database);
			const keys = { ...stored, set_expires_at: async () => {} };
			global.fetch = async () =>
				Response.json({ access_token: 'new', refresh_token: 'rotated' });
			await getManagedAccessToken(
				{ keys, hub, plugin: 'linear', tenantId: 'default' },
				{ forceRefresh: true },
			);
			expect(await stored.get_refresh_token()).toBe('rotated');
			expect(await stored.get_expires_at()).toBeNull();
		} finally {
			cleanup();
		}
	});

	it('never renews a replacement account after joining a cached read', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			const expires = String(Math.floor(Date.now() / 1000) + 3600);
			await seedManagedAccount(database, {
				access_token: 'first',
				expires_at: expires,
				refresh_token: 'first-rt',
			});
			const keys = managedKeys(database);
			const ctx = { keys, hub, plugin: 'linear', tenantId: 'default' };
			const mint = jest.fn(async () =>
				Response.json({ access_token: 'wrong-account', expires_in: 3600 }),
			);
			global.fetch = mint;
			const readAccess = keys.get_access_token;
			jest.spyOn(keys, 'get_access_token').mockImplementationOnce(async () => {
				const first = await readAccess();
				// Replace the default row after the first snapshot, before the
				// waiting 401 retry can start its next lookup.
				await database.db
					.deleteFrom('corsair_accounts')
					.where('id', '=', 'account-default')
					.execute();
				await insertManagedRow(database, 'account-replacement', {
					access_token: 'second',
					refresh_token: 'second-rt',
					expires_at: expires,
				});
				return first;
			});
			const routine = getManagedAccessToken(ctx);
			const retry = getManagedAccessToken(ctx, { forceRefresh: true });
			expect((await routine).accessToken).toBe('first');
			await expect(retry).rejects.toThrow('Managed account changed');
			expect(mint).not.toHaveBeenCalled();
			expect((await getManagedAccessToken(ctx)).accessToken).toBe('second');
		} finally {
			cleanup();
		}
	});

	it('refuses to save a late response to a new row even if the tokens match', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			const grant = {
				access_token: 'old',
				refresh_token: 'original',
				expires_at: '1',
			};
			await seedManagedAccount(database, grant);
			const ctx = {
				keys: managedKeys(database),
				hub,
				plugin: 'linear',
				tenantId: 'default',
			};
			global.fetch = async () => {
				await database.db
					.deleteFrom('corsair_accounts')
					.where('id', '=', 'account-default')
					.execute();
				await insertManagedRow(database, 'replacement', grant);
				return Response.json({
					access_token: 'late',
					refresh_token: 'late-rt',
				});
			};
			await expect(getManagedAccessToken(ctx)).rejects.toThrow(
				'Managed account changed',
			);
			const stored = managedKeys(database);
			expect(await stored.get_access_token()).toBe('old');
			expect(await stored.get_refresh_token()).toBe('original');
		} finally {
			cleanup();
		}
	});

	it.each([
		['reconnected', undefined, 'late-rt'],
		[null, undefined, 'late-rt'],
		['rejected', 'reconnected-rt', 'reconnected-rt'],
		['reconnected', 'reconnected-rt', 'reconnected-rt'],
	])(
		'rejects a late 401 response after credentials change to %s and %s',
		async (access, refresh, expectedRefresh) => {
			const { database, cleanup } = createTestDatabase();
			try {
				const expires = String(Math.floor(Date.now() / 1000) + 3600);
				await seedManagedAccount(database, {
					access_token: 'rejected',
					expires_at: expires,
					refresh_token: 'original',
				});
				const ctx = {
					keys: managedKeys(database),
					hub,
					plugin: 'linear',
					tenantId: 'default',
				};
				global.fetch = async () => {
					// Reconnect finishes through a separate manager before Hub replies.
					const delivery = managedKeys(database);
					await delivery.set_access_token(access);
					// Access-only reconnects retain the original refresh token.
					if (refresh) await delivery.set_refresh_token(refresh);
					await delivery.set_expires_at(expires);
					await delivery.set_scope('read');
					return Response.json({
						access_token: 'late',
						refresh_token: 'late-rt',
						expires_in: 7200,
						scope: 'write',
					});
				};
				const routine = getManagedAccessToken(ctx);
				const retry = getManagedAccessToken(ctx, { forceRefresh: true });
				expect((await routine).refreshed).toBe(false);
				await expect(retry).rejects.toThrow('Managed credentials changed');
				const stored = managedKeys(database);
				expect(await stored.get_access_token()).toBe(access);
				expect(await stored.get_refresh_token()).toBe(expectedRefresh);
				expect(await stored.get_expires_at()).toBe(expires);
				expect(await stored.get_scope()).toBe('read');
				if (access && !refresh) {
					// The provider has spent the retained token. The next renewal
					// must use its replacement while keeping the reconnect intact.
					global.fetch = async (_url, init) => {
						expect(JSON.parse(String(init?.body)).refresh_token).toBe(
							'late-rt',
						);
						return Response.json({ access_token: 'renewed', expires_in: 3600 });
					};
					await expect(
						getManagedAccessToken(ctx, { forceRefresh: true }),
					).resolves.toMatchObject({ accessToken: 'renewed' });
				}
			} finally {
				cleanup();
			}
		},
	);

	it('rotates the account key from the locked row, preserving a concurrent claim', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seedManagedAccount(database, {
				access_token: 'old',
				refresh_token: 'original',
			});
			const keys = managedKeys(database);
			const grant = {
				accountId: await keys.getManagedAccountId!(),
				accessToken: 'old',
				refreshToken: 'original',
			};
			// Claim after rotation locates the row, before it starts the transaction.
			const rotation = database.db.transaction();
			const execute = rotation.execute.bind(rotation);
			let lease: string | undefined;
			jest.spyOn(rotation, 'execute').mockImplementationOnce(async (run) => {
				const claim = await keys.claimOAuthRefresh!(grant);
				if ('lease' in claim) lease = claim.lease;
				return execute(run);
			});
			jest.spyOn(database.db, 'transaction').mockReturnValueOnce(rotation);
			await managedKeys(database).issue_new_dek();
			expect(lease).toBeDefined();
			await keys.saveManagedTokens!(
				{ access_token: 'fresh', refresh_token: 'next' },
				'1',
				{ ...grant, lease },
			);
			expect(await managedKeys(database).get_refresh_token()).toBe('next');
		} finally {
			cleanup();
		}
	});

	it('saves a completed rotation after expiry if the lease is still owned', async () => {
		const { database, cleanup } = createTestDatabase();
		const now = Date.now();
		const clock = jest.spyOn(Date, 'now').mockReturnValue(now);
		try {
			await seedManagedAccount(database, {
				access_token: 'old',
				refresh_token: 'original',
			});
			const keys = managedKeys(database);
			const grant = {
				accountId: await keys.getManagedAccountId!(),
				accessToken: 'old',
				refreshToken: 'original',
			};
			const claim = await keys.claimOAuthRefresh!(grant);
			if (!('lease' in claim)) throw new Error('missing lease');
			clock.mockReturnValue(now + 46000);
			await keys.saveManagedTokens!(
				{ access_token: 'fresh', refresh_token: 'next' },
				'1',
				{ ...grant, ...claim },
			);
			expect(await managedKeys(database).get_refresh_token()).toBe('next');
		} finally {
			clock.mockRestore();
			cleanup();
		}
	});

	it.each([null, ''])(
		'keeps ownership of the refresh token when access is cleared with %p',
		async (access) => {
			const { database, cleanup } = createTestDatabase();
			try {
				await seedManagedAccount(database, {
					access_token: 'old',
					refresh_token: 'original',
				});
				const keys = managedKeys(database);
				const grant = {
					accountId: await keys.getManagedAccountId!(),
					accessToken: 'old',
					refreshToken: 'original',
				};
				const claim = await keys.claimOAuthRefresh!(grant);
				if (!('lease' in claim)) throw new Error('missing lease');
				const other = managedKeys({ ...database });
				await other.set_access_token(access);
				// Check the lease itself, so scheduling of the waiter cannot mask a race.
				const row = await database.db
					.selectFrom('corsair_accounts')
					.select('config')
					.executeTakeFirstOrThrow();
				const sealed =
					typeof row.config === 'string' ? JSON.parse(row.config) : row.config;
				expect(sealed._oauth_lease).toBeDefined();
				await expect(
					keys.saveManagedTokens!(
						{ access_token: 'late', refresh_token: 'next' },
						'1',
						{ ...grant, ...claim },
					),
				).rejects.toThrow(/credentials changed/);
				expect(await other.get_access_token()).toBeNull();
				expect(await other.get_refresh_token()).toBe('next');
			} finally {
				cleanup();
			}
		},
	);

	it('leaves a replacement login usable when the old Hub request times out', async () => {
		const { database, cleanup } = createTestDatabase();
		const controller = new AbortController();
		const timeout = jest
			.spyOn(AbortSignal, 'timeout')
			.mockReturnValueOnce(controller.signal);
		try {
			await seedManagedAccount(database, {
				access_token: 'old',
				refresh_token: 'original',
				expires_at: '1',
			});
			const ctx = {
				keys: managedKeys(database),
				hub,
				tenantId: 'default',
				plugin: 'linear',
			};
			global.fetch = async () => {
				await managedKeys(database).saveManagedTokens!(
					{ access_token: 'updated', refresh_token: 'replacement' },
					String(Math.floor(Date.now() / 1000) + 3600),
				);
				controller.abort();
				throw controller.signal.reason;
			};
			await expect(getManagedAccessToken(ctx)).rejects.toThrow(
				/credentials changed/,
			);
			await expect(getManagedAccessToken(ctx)).resolves.toMatchObject({
				accessToken: 'updated',
				refreshed: false,
			});
		} finally {
			timeout.mockRestore();
			cleanup();
		}
	});

	it.each(['deadline', 429, 504] as const)(
		'keeps the login after one failed Hub refresh (outcome %s)',
		async (outcome) => {
			const { database, cleanup } = createTestDatabase();
			const now = Date.now();
			const clock = jest.spyOn(Date, 'now').mockReturnValue(now);
			const controller = new AbortController();
			const timeout = jest
				.spyOn(AbortSignal, 'timeout')
				.mockReturnValueOnce(controller.signal);
			try {
				await seedManagedAccount(database, {
					access_token: 'old',
					refresh_token: 'original',
				});
				const request = () =>
					getManagedAccessToken(
						{
							keys: managedKeys({ ...database }),
							hub,
							tenantId: 'default',
							plugin: 'linear',
						},
						{ forceRefresh: true },
					);
				const mint = jest.fn(async () =>
					Response.json({ access_token: 'fresh', refresh_token: 'next' }),
				);
				mint.mockImplementationOnce(async () => {
					if (outcome === 'deadline') {
						controller.abort();
						throw controller.signal.reason;
					}
					return Response.json({ error: 'retry later' }, { status: outcome });
				});
				global.fetch = mint;
				if (outcome === 'deadline')
					await expect(request()).rejects.toBeInstanceOf(
						OAuthRefreshTimeoutError,
					);
				else await expect(request()).rejects.toMatchObject({ status: outcome });
				expect(timeout).toHaveBeenCalledWith(40_000);
				if (outcome === 'deadline') {
					// The aborted request may still be on its way to the provider.
					await expect(request()).rejects.toThrow(/did not complete/);
					expect(mint).toHaveBeenCalledTimes(1);
					clock.mockReturnValue(now + 46_000);
				}
				// Hub's own refusal is final, so the next call may retry at once.
				await expect(request()).resolves.toMatchObject({
					accessToken: 'fresh',
				});
				expect(mint).toHaveBeenCalledTimes(2);
			} finally {
				timeout.mockRestore();
				clock.mockRestore();
				cleanup();
			}
		},
	);

	it('fences a late worker after another request takes over an abandoned lease', async () => {
		const { database, cleanup } = createTestDatabase();
		const now = Date.now();
		const clock = jest.spyOn(Date, 'now').mockReturnValue(now);
		try {
			await seedManagedAccount(database, {
				access_token: 'old',
				refresh_token: 'original',
			});
			const owner = managedKeys(database);
			const replacement = managedKeys({ ...database });
			const grant = {
				accountId: await owner.getManagedAccountId!(),
				accessToken: 'old',
				refreshToken: 'original',
			};
			const first = await owner.claimOAuthRefresh!(grant);
			if (!('lease' in first)) throw new Error('missing lease');
			clock.mockReturnValue(now + 46000);
			const next = await replacement.claimOAuthRefresh!(grant);
			if (!('lease' in next)) throw new Error('missing lease');
			expect(first.lease).not.toBe(next.lease);
			await expect(
				owner.saveManagedTokens!(
					{ access_token: 'late', refresh_token: 'late-rt' },
					'1',
					{ ...grant, ...first },
				),
			).rejects.toThrow(/lease replaced/);
			await replacement.saveManagedTokens!(
				{ access_token: 'new', refresh_token: 'new-rt' },
				'1',
				{ ...grant, ...next },
			);
			expect(await owner.get_access_token()).toBe('new');
			expect(await owner.get_refresh_token()).toBe('new-rt');
		} finally {
			clock.mockRestore();
			cleanup();
		}
	});

	it('does not repeat an ambiguous exchange and accepts a new grant immediately', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seedManagedAccount(database, {
				access_token: 'old',
				refresh_token: 'original',
			});
			const request = () =>
				getManagedAccessToken(
					{
						keys: managedKeys({ ...database }),
						hub,
						tenantId: 'default',
						plugin: 'linear',
					},
					{ forceRefresh: true },
				);
			const mint = jest.fn(async () => {
				await new Promise((resolve) => setTimeout(resolve, 50));
				throw new Error('response lost');
			});
			global.fetch = mint;
			const results = await Promise.allSettled([request(), request()]);
			expect(results.map((r) => r.status)).toEqual(['rejected', 'rejected']);
			await expect(request()).rejects.toThrow(/did not complete/);
			expect(mint).toHaveBeenCalledTimes(1);
			await managedKeys(database).saveManagedTokens!({
				access_token: 'other',
				refresh_token: 'other-rt',
			});
			global.fetch = async () => Response.json({ access_token: 'fresh' });
			await expect(request()).resolves.toMatchObject({ accessToken: 'fresh' });
		} finally {
			cleanup();
		}
	});

	it('commits a managed rotation in one account write', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seedManagedAccount(database, {
				access_token: 'old',
				expires_at: '1',
				refresh_token: 'original',
				scope: 'read',
			});
			const keys = managedKeys(database);
			const ctx = { keys, hub, plugin: 'linear', tenantId: 'default' };
			// Refuse a second token write to expose a partially saved rotation.
			await sql`CREATE TABLE rotations (id INTEGER PRIMARY KEY)`.execute(
				database.db,
			);
			await sql`CREATE TRIGGER count_rotations AFTER UPDATE OF config ON corsair_accounts
				WHEN json_extract(OLD.config, '$.access_token') IS NOT json_extract(NEW.config, '$.access_token')
				  OR json_extract(OLD.config, '$.refresh_token') IS NOT json_extract(NEW.config, '$.refresh_token')
				BEGIN INSERT INTO rotations (id) VALUES (1); END`.execute(database.db);
			global.fetch = async () =>
				Response.json({
					access_token: 'new',
					refresh_token: 'replacement',
					expires_in: 3600,
				});
			const result = await getManagedAccessToken(ctx, { forceRefresh: true });
			expect(await keys.get_access_token()).toBe('new');
			expect(await keys.get_expires_at()).toBe(String(result.expiresAt));
			expect(await keys.get_refresh_token()).toBe('replacement');
			expect(await keys.get_scope()).toBe('read');

			// The trigger now rejects any later write. A failed save must not
			// publish the next access token or alter the previous grant.
			global.fetch = async () =>
				Response.json({
					access_token: 'unsaved',
					refresh_token: 'unsaved-rotation',
					expires_in: 7200,
					scope: 'write',
				});
			await expect(
				getManagedAccessToken(ctx, { forceRefresh: true }),
			).rejects.toMatchObject({ code: 'SQLITE_CONSTRAINT_PRIMARYKEY' });
			const stored = managedKeys(database);
			expect(await stored.get_access_token()).toBe('new');
			expect(await stored.get_expires_at()).toBe(String(result.expiresAt));
			expect(await stored.get_refresh_token()).toBe('replacement');
			expect(await stored.get_scope()).toBe('read');
		} finally {
			cleanup();
		}
	});

	it('throws AuthMissingError when a refresh is needed but no refresh_token exists (Hub stores no managed tokens)', async () => {
		const { database, cleanup } = createTestDatabase();
		try {
			await seedManagedAccount(database, {
				access_token: 'stale',
				expires_at: '1',
			});

			let called = false;
			global.fetch = (async () => {
				called = true;
				return jsonResponse({ access_token: 'rotated', expires_in: 3600 });
			}) as unknown as typeof fetch;

			await expect(
				getManagedAccessToken({
					keys: managedKeys(database),
					hub,
					plugin: 'linear',
					tenantId: 'default',
				}),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(called).toBe(false);
		} finally {
			cleanup();
		}
	});
});
