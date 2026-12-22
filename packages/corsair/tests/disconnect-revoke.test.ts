import type { CorsairInternalConfig } from '../core';
import { upsertAccount } from '../core/account-lookup';
import {
	encryptConfig,
	encryptDEK,
	generateDEK,
} from '../core/auth/encryption';
import { AuthMissingError } from '../core/auth/errors/auth-missing';
import {
	getAccountRevoke,
	revokeDeleted,
	runAccountRevoke,
} from '../core/auth/revoke';
import { buildCorsairClient } from '../core/client';
import { disconnectConnection } from '../core/management/operations';
import type { CorsairPluginRevokeAccount } from '../core/plugins';

const KEK = 'test-kek-with-at-least-32-characters!!';
const REVOKE = 'https://oauth2.googleapis.com/revoke';

function createTestDatabase() {
	// eslint-disable-next-line @typescript-eslint/no-require-imports
	const Database = require('better-sqlite3') as typeof import('better-sqlite3');
	const { Kysely, SqliteDialect } =
		require('kysely') as typeof import('kysely');
	const { SqliteDatePlugin } =
		require('../db/kysely/sqlite-date-plugin.js') as {
			SqliteDatePlugin: new () => import('kysely').KyselyPlugin;
		};
	const sqlite = new Database(':memory:');
	sqlite.exec(`
		CREATE TABLE corsair_integrations (
			id TEXT PRIMARY KEY, created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
			name TEXT NOT NULL, config TEXT NOT NULL, dek TEXT NULL
		);
		CREATE TABLE corsair_accounts (
			id TEXT PRIMARY KEY, created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
			tenant_id TEXT NOT NULL, integration_id TEXT NOT NULL,
			config TEXT NOT NULL, dek TEXT NULL
		);
		CREATE TABLE corsair_entities (
			id TEXT PRIMARY KEY, created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
			account_id TEXT NOT NULL, entity_id TEXT NOT NULL, entity_type TEXT NOT NULL,
			version TEXT NOT NULL, data TEXT NOT NULL
		);
		CREATE TABLE corsair_events (
			id TEXT PRIMARY KEY, created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
			account_id TEXT NOT NULL, event_type TEXT NOT NULL, payload TEXT NOT NULL, status TEXT
		);
	`);
	const db = new Kysely({
		dialect: new SqliteDialect({ database: sqlite }),
		plugins: [new SqliteDatePlugin()],
	});
	return {
		db,
		destroy: async () => {
			await db.destroy();
			sqlite.close();
		},
	};
}

type Db = ReturnType<typeof createTestDatabase>['db'];

async function seedIntegration(db: Db, name: string) {
	const now = new Date();
	await db
		.insertInto('corsair_integrations')
		.values({
			id: `int-${name}`,
			created_at: now,
			updated_at: now,
			name,
			config: '{}',
			dek: null,
		})
		.onConflict((oc) => oc.column('id').doNothing())
		.execute();
}

async function seedAccount(
	db: Db,
	plugin: string,
	id: string,
	sealed: Record<string, string>,
	tenantId = 't1',
) {
	await seedIntegration(db, plugin);
	const now = new Date();
	const dek = generateDEK();
	await db
		.insertInto('corsair_accounts')
		.values({
			id,
			created_at: now,
			updated_at: now,
			tenant_id: tenantId,
			integration_id: `int-${plugin}`,
			config: JSON.stringify(encryptConfig(sealed, dek)),
			dek: await encryptDEK(dek, KEK),
		})
		.execute();
}

// As the Google plugins declare it: only the token endpoint, from which core knows the revoke one.
const google = (id: string) => ({
	id,
	oauthConfig: { tokenUrl: 'https://oauth2.googleapis.com/token' },
});

function internalFor(db: Db): CorsairInternalConfig {
	// Disconnect reads only plugins, database and kek.
	return {
		plugins: [
			google('gmail'),
			google('googledrive'),
			google('fitbit'),
			{ id: 'slack' },
		],
		database: { db },
		kek: KEK,
	} as unknown as CorsairInternalConfig;
}

const remaining = (db: Db) =>
	db
		.selectFrom('corsair_accounts')
		.select('id')
		.execute()
		.then((rows) => rows.map((r) => r.id).sort());

describe('disconnect with revoke', () => {
	let env: ReturnType<typeof createTestDatabase>;
	let fetchSpy: jest.SpyInstance;
	beforeEach(() => {
		env = createTestDatabase();
		fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(new Response('', { status: 200 }));
	});
	afterEach(async () => {
		fetchSpy.mockRestore();
		await env.destroy();
	});

	const sent = () =>
		fetchSpy.mock.calls.map(([url, init]) => ({
			url,
			body: String((init as RequestInit).body),
		}));

	describe('next to a row of another app on the same sign-in', () => {
		const removeDrive = async () => {
			await seedAccount(env.db, 'googledrive', 'drive', {
				account_ref: 'perm-123',
				account_label: 'ana@example.com',
				refresh_token: 'rt-drive',
			});
			const out = await disconnectConnection(internalFor(env.db), {
				plugin: 'googledrive',
				tenantId: 't1',
				revoke: true,
			});
			return out.revoke;
		};
		const setGmailRow = (patch: {
			dek?: string | null;
			config?: string;
			updated_at?: Date;
		}) =>
			env.db
				.updateTable('corsair_accounts')
				.set(patch)
				.where('id', '=', 'gmail')
				.execute();
		const A_MINUTE_AGO = new Date(Date.now() - 60_000);
		const ended = { revoked: 1, shared: 0, failed: 0, noToken: 0 };
		const kept = { revoked: 0, shared: 1, failed: 0, noToken: 0 };

		// What calling an app with no account leaves behind, e.g. Gmail just after it was removed.
		test('an empty row is nobody, so the sign-in ends', async () => {
			await seedAccount(env.db, 'gmail', 'gmail', {});
			await setGmailRow({ updated_at: A_MINUTE_AGO });
			expect(await removeDrive()).toEqual(ended);
			expect(sent()).toEqual([{ url: REVOKE, body: 'token=rt-drive' }]);
			expect(await remaining(env.db)).toEqual(['gmail']);
		});

		test('an empty row with no key yet is nobody either', async () => {
			await seedAccount(env.db, 'gmail', 'gmail', {});
			await setGmailRow({ dek: null, updated_at: A_MINUTE_AGO });
			expect(await removeDrive()).toEqual(ended);
		});

		// A connect that names no account commits its row, then saves the tokens.
		test('an empty row added just now may be a connect, so it stays', async () => {
			await seedAccount(env.db, 'gmail', 'gmail', {});
			expect(await removeDrive()).toEqual(kept);
			expect(sent()).toEqual([]);
		});

		test('so may an old empty row a connect has just taken', async () => {
			await seedAccount(env.db, 'gmail', 'gmail', {});
			await setGmailRow({ updated_at: A_MINUTE_AGO });
			await upsertAccount({
				database: { db: env.db },
				kek: KEK,
				integrationName: 'gmail',
				tenantId: 't1',
				allowMany: false,
			});
			expect(await removeDrive()).toEqual(kept);
		});

		test('a row with a token and no name could be anyone, so it stays', async () => {
			await seedAccount(env.db, 'gmail', 'gmail', { refresh_token: 'rt-?' });
			await setGmailRow({ updated_at: A_MINUTE_AGO });
			expect(await removeDrive()).toEqual(kept);
			expect(sent()).toEqual([]);
		});

		test('a row it cannot open stays', async () => {
			await seedAccount(env.db, 'gmail', 'gmail', { refresh_token: 'rt-?' });
			await setGmailRow({
				dek: await encryptDEK(generateDEK(), `${KEK}-other`),
				updated_at: A_MINUTE_AGO,
			});
			expect(await removeDrive()).toEqual(kept);
		});

		test('a row stored before sealing stays', async () => {
			await seedAccount(env.db, 'gmail', 'gmail', {});
			await setGmailRow({
				dek: null,
				config: '{"refresh_token":"rt-plain"}',
				updated_at: A_MINUTE_AGO,
			});
			expect(await removeDrive()).toEqual(kept);
		});
	});

	test('revokes the refresh token of a login no other account uses', async () => {
		await seedAccount(env.db, 'gmail', 'g1', {
			account_ref: 'a@x.com',
			access_token: 'at-1',
			refresh_token: 'rt-1',
		});
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			revoke: true,
		});
		expect(result).toEqual({
			ok: true,
			disconnected: true,
			revoke: { revoked: 1, shared: 0, failed: 0, noToken: 0 },
		});
		expect(sent()).toEqual([{ url: REVOKE, body: 'token=rt-1' }]);
		expect(await remaining(env.db)).toEqual([]);
	});

	test('skips the revoke while another Google plugin is signed in as the same login', async () => {
		await seedAccount(env.db, 'gmail', 'g1', {
			account_ref: 'a@x.com',
			refresh_token: 'rt-1',
		});
		await seedAccount(env.db, 'googledrive', 'd1', {
			account_ref: 'A@x.com',
			refresh_token: 'rt-d',
		});
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			revoke: true,
		});
		expect(result.revoke).toEqual({
			revoked: 0,
			shared: 1,
			failed: 0,
			noToken: 0,
		});
		expect(fetchSpy).not.toHaveBeenCalled();
		// Drive keeps working: its row and the grant behind it are untouched.
		expect(await remaining(env.db)).toEqual(['d1']);
	});

	// Hub names one Google login per API: an email for Gmail, a permission id for Drive.
	test('skips the revoke while another Google plugin has the same person under another id', async () => {
		await seedAccount(env.db, 'gmail', 'acc-gmail', {
			account_ref: 'ada@example.com',
			account_label: 'ada@example.com',
			refresh_token: 'rt-gmail',
		});
		await seedAccount(env.db, 'googledrive', 'acc-drive', {
			account_ref: '01234567890123456789',
			account_label: 'Ada <ada@example.com>',
			refresh_token: 'rt-drive',
		});
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			revoke: true,
		});
		expect(result.revoke).toEqual({
			revoked: 0,
			shared: 1,
			failed: 0,
			noToken: 0,
		});
		expect(fetchSpy).not.toHaveBeenCalled();
		expect(await remaining(env.db)).toEqual(['acc-drive']);
	});

	test('skips the revoke when nothing says whether two Google plugins are one person', async () => {
		// Google Health names no email, so it could be the Gmail account's person.
		await seedAccount(env.db, 'fitbit', 'acc-health', {
			account_ref: '285000000000000001',
			account_label: 'Fitbit · 28500000',
			refresh_token: 'rt-health',
		});
		await seedAccount(env.db, 'gmail', 'acc-gmail', {
			account_ref: 'ada@example.com',
			account_label: 'ada@example.com',
			refresh_token: 'rt-gmail',
		});
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'fitbit',
			tenantId: 't1',
			revoke: true,
		});
		expect(result.revoke?.shared).toBe(1);
		expect(fetchSpy).not.toHaveBeenCalled();
		// The last Google account of that tenant still ends the sign-in.
		const last = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			revoke: true,
		});
		expect(last.revoke?.revoked).toBe(1);
		expect(sent()).toEqual([{ url: REVOKE, body: 'token=rt-gmail' }]);
	});

	test('revokes when the other Google plugin names someone else, whatever the ids', async () => {
		await seedAccount(env.db, 'gmail', 'acc-ada', {
			account_ref: 'ada@example.com',
			refresh_token: 'rt-ada',
		});
		await seedAccount(env.db, 'googledrive', 'acc-ben', {
			account_ref: '09876543210987654321',
			account_label: 'ben@example.com',
			refresh_token: 'rt-ben',
		});
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			revoke: true,
		});
		expect(result.revoke?.revoked).toBe(1);
		expect(sent()).toEqual([{ url: REVOKE, body: 'token=rt-ada' }]);
	});

	test('tells two accounts of one plugin apart by id when neither names an email', async () => {
		for (const id of ['285000000000000001', '285000000000000002']) {
			await seedAccount(env.db, 'fitbit', `acc-${id}`, {
				account_ref: id,
				refresh_token: `rt-${id}`,
			});
		}
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'fitbit',
			tenantId: 't1',
			account: '285000000000000001',
			revoke: true,
		});
		expect(result.revoke?.revoked).toBe(1);
		expect(sent()).toEqual([
			{ url: REVOKE, body: 'token=rt-285000000000000001' },
		]);
	});

	test('revokes when the other Google plugin is a different login', async () => {
		await seedAccount(env.db, 'gmail', 'g1', {
			account_ref: 'a@x.com',
			refresh_token: 'rt-1',
		});
		await seedAccount(env.db, 'googledrive', 'd1', {
			account_ref: 'b@x.com',
			refresh_token: 'rt-d',
		});
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			revoke: true,
		});
		expect(result.revoke?.revoked).toBe(1);
		expect(sent()).toEqual([{ url: REVOKE, body: 'token=rt-1' }]);
	});

	test('revokes only the named account, and only its login', async () => {
		await seedAccount(env.db, 'gmail', 'g1', {
			account_ref: 'a@x.com',
			refresh_token: 'rt-1',
		});
		await seedAccount(env.db, 'gmail', 'g2', {
			account_ref: 'b@x.com',
			refresh_token: 'rt-2',
		});
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			account: 'b@x.com',
			revoke: true,
		});
		expect(result.revoke?.revoked).toBe(1);
		expect(sent()).toEqual([{ url: REVOKE, body: 'token=rt-2' }]);
		expect(await remaining(env.db)).toEqual(['g1']);
	});

	test("a plugin's own revokeUrl is used where core knows none", async () => {
		await seedAccount(env.db, 'acme', 'a1', {
			account_ref: 'u@acme.test',
			refresh_token: 'rt-a',
		});
		const internal = {
			plugins: [
				{
					id: 'acme',
					oauthConfig: {
						tokenUrl: 'https://acme.test/token',
						revokeUrl: 'https://acme.test/revoke',
					},
				},
			],
			database: { db: env.db },
			kek: KEK,
		} as unknown as CorsairInternalConfig;
		const result = await disconnectConnection(internal, {
			plugin: 'acme',
			tenantId: 't1',
			revoke: true,
		});
		expect(result.revoke?.revoked).toBe(1);
		expect(sent()).toEqual([
			{ url: 'https://acme.test/revoke', body: 'token=rt-a' },
		]);
	});

	test('sends nothing without revoke: true', async () => {
		await seedAccount(env.db, 'gmail', 'g1', {
			account_ref: 'a@x.com',
			refresh_token: 'rt-1',
		});
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
		});
		expect(result).toEqual({ ok: true, disconnected: true });
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	test('sends nothing for a plugin with no revocation endpoint', async () => {
		await seedAccount(env.db, 'slack', 's1', {
			account_ref: 'U1',
			access_token: 'xoxp',
		});
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'slack',
			tenantId: 't1',
			revoke: true,
		});
		expect(result).toEqual({ ok: true, disconnected: true });
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	test('a refused revoke is counted, and the account is still disconnected', async () => {
		fetchSpy.mockResolvedValue(new Response('nope', { status: 503 }));
		await seedAccount(env.db, 'gmail', 'g1', {
			account_ref: 'a@x.com',
			refresh_token: 'rt-1',
		});
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			revoke: true,
		});
		expect(result.disconnected).toBe(true);
		expect(result.revoke).toEqual({
			revoked: 0,
			shared: 0,
			failed: 1,
			noToken: 0,
		});
		expect(await remaining(env.db)).toEqual([]);
	});

	test('a network failure is counted, never thrown', async () => {
		fetchSpy.mockRejectedValue(new Error('offline'));
		await seedAccount(env.db, 'gmail', 'g1', {
			account_ref: 'a@x.com',
			refresh_token: 'rt-1',
		});
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			revoke: true,
		});
		expect(result.revoke?.failed).toBe(1);
	});

	test("Google's 400 invalid_token for a token it no longer knows counts as revoked", async () => {
		fetchSpy.mockResolvedValue(
			new Response('{"error":"invalid_token"}', { status: 400 }),
		);
		await seedAccount(env.db, 'gmail', 'g1', {
			account_ref: 'a@x.com',
			refresh_token: 'rt-1',
		});
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			revoke: true,
		});
		expect(result.revoke?.revoked).toBe(1);
	});

	test('falls back to the access token, and counts an account with no token', async () => {
		await seedAccount(env.db, 'gmail', 'g1', {
			account_ref: 'a@x.com',
			access_token: 'at-1',
		});
		await seedAccount(env.db, 'gmail', 'g2', { account_ref: 'b@x.com' });
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			revoke: true,
		});
		expect(result.revoke).toEqual({
			revoked: 1,
			shared: 0,
			failed: 0,
			noToken: 1,
		});
		expect(sent()).toEqual([{ url: REVOKE, body: 'token=at-1' }]);
	});

	test('never revokes an account whose login Corsair made up (acct_…)', async () => {
		await seedAccount(env.db, 'gmail', 'g1', {
			account_ref: 'acct_Zq8xYw',
			refresh_token: 'rt-1',
		});
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			revoke: true,
		});
		expect(result.revoke?.shared).toBe(1);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	test('a known login is kept while an account left in its tenant could be it (no recorded login)', async () => {
		await seedAccount(env.db, 'gmail', 'g1', {
			account_ref: 'a@x.com',
			refresh_token: 'rt-1',
		});
		await seedAccount(env.db, 'googledrive', 'd1', { refresh_token: 'rt-d' });
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			revoke: true,
		});
		expect(result.revoke?.shared).toBe(1);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	test("another tenant's accounts don't hold the revoke back: the caller checks across tenants", async () => {
		await seedAccount(env.db, 'gmail', 'g1', {
			account_ref: 'a@x.com',
			refresh_token: 'rt-1',
		});
		await seedAccount(
			env.db,
			'googledrive',
			'd2',
			{ refresh_token: 'rt-d' },
			't2',
		);
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			revoke: true,
		});
		expect(result.revoke?.revoked).toBe(1);
	});

	test('without lockConnects, other queries run while the provider answers', async () => {
		await seedAccount(env.db, 'gmail', 'g1', {
			account_ref: 'a@x.com',
			refresh_token: 'rt-1',
		});
		let sideQuery: 'done' | 'blocked' | undefined;
		fetchSpy.mockImplementation(async () => {
			// An unrelated read on the same database, mid-request: it must not wait on the revoke.
			sideQuery = await Promise.race([
				env.db
					.selectFrom('corsair_integrations')
					.select('id')
					.execute()
					.then(() => 'done' as const),
				new Promise<'blocked'>((r) => setTimeout(() => r('blocked'), 2_000)),
			]);
			return new Response('', { status: 200 });
		});
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			revoke: true,
		});
		expect(sideQuery).toBe('done');
		expect(result.revoke?.revoked).toBe(1);
	});

	test('with lockConnects, the request goes out only after the connect lock is held', async () => {
		// SQLite has no FOR UPDATE, so taking the lock fails here: nothing may be sent without it.
		await seedAccount(env.db, 'gmail', 'g1', {
			account_ref: 'a@x.com',
			refresh_token: 'rt-1',
		});
		const deleted = await env.db
			.selectFrom('corsair_accounts')
			.select(['id', 'tenant_id as tenantId', 'config', 'dek'])
			.execute();
		const result = await revokeDeleted({
			db: env.db,
			kek: KEK,
			plugins: internalFor(env.db).plugins,
			revokeUrl: REVOKE,
			plugin: 'gmail',
			deleted,
			lockConnects: true,
		});
		expect(result.failed).toBe(1);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	test('an account that cannot be decrypted counts as failed, not as having no token', async () => {
		await seedAccount(env.db, 'gmail', 'g1', {
			account_ref: 'a@x.com',
			refresh_token: 'rt-1',
		});
		await env.db
			.updateTable('corsair_accounts')
			.set({ dek: 'not-a-sealed-dek' })
			.where('id', '=', 'g1')
			.execute();
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			revoke: true,
		});
		expect(result.disconnected).toBe(true);
		expect(result.revoke).toEqual({
			revoked: 0,
			shared: 0,
			failed: 1,
			noToken: 0,
		});
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	test('a login saved before logins were recorded is not revoked while its tenant has another Google account', async () => {
		await seedAccount(env.db, 'gmail', 'g1', { refresh_token: 'rt-1' });
		await seedAccount(env.db, 'googledrive', 'd1', { refresh_token: 'rt-d' });
		const result = await disconnectConnection(internalFor(env.db), {
			plugin: 'gmail',
			tenantId: 't1',
			revoke: true,
		});
		expect(result.revoke?.shared).toBe(1);
		expect(fetchSpy).not.toHaveBeenCalled();
	});
});

describe("disconnect with a plugin's revokeAccount hook", () => {
	let env: ReturnType<typeof createTestDatabase>;
	let fetchSpy: jest.SpyInstance;
	beforeEach(() => {
		env = createTestDatabase();
		fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(new Response('', { status: 200 }));
	});
	afterEach(async () => {
		fetchSpy.mockRestore();
		await env.destroy();
	});

	// An API-key plugin whose keyBuilder marks the key, so a test can tell the
	// hook got the keyBuilder's answer and not the raw stored value.
	const acme = (
		revokeAccount: CorsairPluginRevokeAccount,
		// `unknown`: extra plugin fields of any shape (oauthConfig, a keyBuilder).
		extra: Record<string, unknown> = {},
	) => ({
		id: 'acme',
		options: { authType: 'api_key' },
		keyBuilder: async (ctx: {
			keys: { get_api_key: () => Promise<string | null> };
		}) => {
			const key = await ctx.keys.get_api_key();
			if (!key) throw new AuthMissingError('acme', 'api_key');
			return `built:${key}`;
		},
		revokeAccount,
		...extra,
	});

	// Cast: disconnect reads only plugins, database and kek, so the test
	// builds just those rather than a whole CorsairInternalConfig.
	const internalWith = (plugin: object) =>
		({
			plugins: [plugin],
			database: { db: env.db },
			kek: KEK,
		}) as unknown as CorsairInternalConfig;

	test('runs before the delete with the key the keyBuilder builds for that account', async () => {
		await seedAccount(env.db, 'acme', 'a1', { api_key: 'k-1' });
		const seen: { key: string; rowsDuringHook: string[] }[] = [];
		const hook: CorsairPluginRevokeAccount = async (ctx) => {
			seen.push({
				key: ctx.key ?? '',
				rowsDuringHook: await remaining(env.db),
			});
			return 'revoked';
		};
		const result = await disconnectConnection(internalWith(acme(hook)), {
			plugin: 'acme',
			tenantId: 't1',
			revoke: true,
		});
		expect(result).toEqual({
			ok: true,
			disconnected: true,
			revoke: { revoked: 1, shared: 0, failed: 0, noToken: 0 },
		});
		expect(seen).toEqual([{ key: 'built:k-1', rowsDuringHook: ['a1'] }]);
		expect(await remaining(env.db)).toEqual([]);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	test('a hook that throws counts as failed and the account is still removed', async () => {
		await seedAccount(env.db, 'acme', 'a1', { api_key: 'k-1' });
		const result = await disconnectConnection(
			internalWith(
				acme(async () => {
					throw new Error('provider down');
				}),
			),
			{ plugin: 'acme', tenantId: 't1', revoke: true },
		);
		expect(result).toEqual({
			ok: true,
			disconnected: true,
			revoke: { revoked: 0, shared: 0, failed: 1, noToken: 0 },
		});
		expect(await remaining(env.db)).toEqual([]);
	});

	test('an answer that is not an outcome counts as failed', async () => {
		await seedAccount(env.db, 'acme', 'a1', { api_key: 'k-1' });
		const result = await disconnectConnection(
			internalWith(
				acme((async () => 'toString') as unknown as CorsairPluginRevokeAccount),
			),
			{ plugin: 'acme', tenantId: 't1', revoke: true },
		);
		expect(result.revoke?.failed).toBe(1);
	});

	test('an outcome that is not a plain string counts as failed', async () => {
		for (const answer of [['revoked'], new String('revoked')]) {
			await expect(
				runAccountRevoke(async () => answer as unknown as 'revoked'),
			).resolves.toBe('failed');
		}
	});

	test('a key that arrives after the cutoff does not start the hook', async () => {
		await seedAccount(env.db, 'acme', 'a1', { api_key: 'k-1' });
		const hook = jest.fn(async () => 'revoked' as const);
		const slow = {
			...acme(hook),
			keyBuilder: async () => {
				await new Promise((r) => setTimeout(r, 60));
				return 'late-key';
			},
		};
		const client = buildCorsairClient([slow] as never, {
			database: { db: env.db } as never,
			tenantId: 't1',
			kek: KEK,
			accounts: { acme: 'a1' },
		}) as unknown as Record<string, object>;
		const handle = getAccountRevoke(client.acme);
		expect(handle).toBeDefined();
		await expect(runAccountRevoke(handle!, 20)).resolves.toBe('failed');
		await new Promise((r) => setTimeout(r, 80));
		expect(hook).not.toHaveBeenCalled();
	});

	test('a named disconnect deletes the account it signed out, even if the name moved meanwhile', async () => {
		await seedAccount(env.db, 'acme', 'a1', {
			api_key: 'k-1',
			account_ref: 'x@acme.test',
		});
		await seedAccount(env.db, 'acme', 'a2', {
			api_key: 'k-2',
			account_ref: 'y@acme.test',
		});
		const keys: string[] = [];
		// While a1 is signed out, its login moves to a2 (a reconnect, a rename).
		const hook: CorsairPluginRevokeAccount = async (ctx) => {
			keys.push(ctx.key ?? '');
			const rows = await env.db
				.selectFrom('corsair_accounts')
				.select(['id', 'config', 'dek'])
				.execute();
			const a1 = rows.find((r) => r.id === 'a1')!;
			const a2 = rows.find((r) => r.id === 'a2')!;
			await env.db
				.updateTable('corsair_accounts')
				.set({ config: a2.config, dek: a2.dek })
				.where('id', '=', 'a1')
				.execute();
			await env.db
				.updateTable('corsair_accounts')
				.set({ config: a1.config, dek: a1.dek })
				.where('id', '=', 'a2')
				.execute();
			return 'revoked';
		};
		const result = await disconnectConnection(internalWith(acme(hook)), {
			plugin: 'acme',
			tenantId: 't1',
			account: 'x@acme.test',
			revoke: true,
		});
		expect(result.revoke?.revoked).toBe(1);
		expect(keys).toEqual(['built:k-1']);
		expect(await remaining(env.db)).toEqual(['a2']);
	});

	test('a failed account lookup fails the disconnect before anything is deleted', async () => {
		await seedAccount(env.db, 'acme', 'a1', { api_key: 'k-1' });
		const hook = jest.fn(async () => 'revoked' as const);
		let failed = false;
		// The first read of the accounts (the hook's) fails, as a dropped connection would.
		const db = new Proxy(env.db, {
			get(target, prop, receiver) {
				if (prop === 'selectFrom') {
					return (table: string) => {
						if (table === 'corsair_accounts' && !failed) {
							failed = true;
							throw new Error('connection lost');
						}
						return target.selectFrom(table as never);
					};
				}
				return Reflect.get(target, prop, receiver);
			},
		});
		const internal = {
			plugins: [acme(hook)],
			database: { db },
			kek: KEK,
		} as unknown as CorsairInternalConfig;
		await expect(
			disconnectConnection(internal, {
				plugin: 'acme',
				tenantId: 't1',
				revoke: true,
			}),
		).rejects.toThrow('connection lost');
		expect(hook).not.toHaveBeenCalled();
		expect(await remaining(env.db)).toEqual(['a1']);
	});

	test('an ambiguous name is refused before any sign-out or delete', async () => {
		await seedAccount(env.db, 'acme', 'a1', {
			api_key: 'k-1',
			account_label: 'team@acme.test',
		});
		await seedAccount(env.db, 'acme', 'a2', {
			api_key: 'k-2',
			account_label: 'team@acme.test',
		});
		const hook = jest.fn(async () => 'revoked' as const);
		await expect(
			disconnectConnection(internalWith(acme(hook)), {
				plugin: 'acme',
				tenantId: 't1',
				account: 'team@acme.test',
				revoke: true,
			}),
		).rejects.toThrow(/matches 2 accounts/);
		expect(hook).not.toHaveBeenCalled();
		expect(await remaining(env.db)).toEqual(['a1', 'a2']);
	});

	test('an unknown name signs nothing out and disconnects nothing', async () => {
		await seedAccount(env.db, 'acme', 'a1', {
			api_key: 'k-1',
			account_ref: 'x@acme.test',
		});
		const hook = jest.fn(async () => 'revoked' as const);
		const result = await disconnectConnection(internalWith(acme(hook)), {
			plugin: 'acme',
			tenantId: 't1',
			account: 'nobody@acme.test',
			revoke: true,
		});
		expect(result).toEqual({ ok: true, disconnected: false });
		expect(hook).not.toHaveBeenCalled();
		expect(await remaining(env.db)).toEqual(['a1']);
	});

	test('a hook that never answers is cut off and counted as failed', async () => {
		let aborted = false;
		const result = await runAccountRevoke(
			(signal) =>
				new Promise(() => {
					signal.addEventListener('abort', () => {
						aborted = true;
					});
				}),
			20,
		);
		expect(result).toBe('failed');
		expect(aborted).toBe(true);
	});

	test('each removed account is signed out with its own key; one with no key counts as noToken', async () => {
		await seedAccount(env.db, 'acme', 'a1', { api_key: 'k-1' });
		await seedAccount(env.db, 'acme', 'a2', {});
		await seedAccount(env.db, 'acme', 'other', { api_key: 'k-9' }, 't2');
		const keys: string[] = [];
		const hook: CorsairPluginRevokeAccount = async (ctx) => {
			keys.push(ctx.key ?? '');
			return 'revoked';
		};
		const result = await disconnectConnection(internalWith(acme(hook)), {
			plugin: 'acme',
			tenantId: 't1',
			revoke: true,
		});
		expect(result.revoke).toEqual({
			revoked: 1,
			shared: 0,
			failed: 0,
			noToken: 1,
		});
		expect(keys).toEqual(['built:k-1']);
		// The other tenant's account is neither signed out nor removed.
		expect(await remaining(env.db)).toEqual(['other']);
	});

	test('only the named account is signed out', async () => {
		await seedAccount(env.db, 'acme', 'a1', { api_key: 'k-1' });
		await seedAccount(env.db, 'acme', 'a2', { api_key: 'k-2' });
		const keys: string[] = [];
		const hook: CorsairPluginRevokeAccount = async (ctx) => {
			keys.push(ctx.key ?? '');
			return 'revoked';
		};
		const result = await disconnectConnection(internalWith(acme(hook)), {
			plugin: 'acme',
			tenantId: 't1',
			account: 'a2',
			revoke: true,
		});
		expect(result.revoke?.revoked).toBe(1);
		expect(keys).toEqual(['built:k-2']);
		expect(await remaining(env.db)).toEqual(['a1']);
	});

	test('not called without revoke: true', async () => {
		await seedAccount(env.db, 'acme', 'a1', { api_key: 'k-1' });
		const hook = jest.fn(async () => 'revoked' as const);
		const result = await disconnectConnection(internalWith(acme(hook)), {
			plugin: 'acme',
			tenantId: 't1',
		});
		expect(result).toEqual({ ok: true, disconnected: true });
		expect(hook).not.toHaveBeenCalled();
	});

	test('the hook replaces the RFC 7009 revoke for a plugin that has both', async () => {
		await seedAccount(env.db, 'acme', 'a1', {
			api_key: 'k-1',
			account_ref: 'u@acme.test',
			refresh_token: 'rt-a',
		});
		const hook = jest.fn(async () => 'revoked' as const);
		const result = await disconnectConnection(
			internalWith(
				acme(hook, {
					oauthConfig: {
						tokenUrl: 'https://acme.test/token',
						revokeUrl: 'https://acme.test/revoke',
					},
				}),
			),
			{ plugin: 'acme', tenantId: 't1', revoke: true },
		);
		expect(result.revoke?.revoked).toBe(1);
		expect(hook).toHaveBeenCalledTimes(1);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	test('nothing to disconnect: the hook is not called', async () => {
		await seedIntegration(env.db, 'acme');
		const hook = jest.fn(async () => 'revoked' as const);
		const result = await disconnectConnection(internalWith(acme(hook)), {
			plugin: 'acme',
			tenantId: 't1',
			revoke: true,
		});
		expect(result).toEqual({ ok: true, disconnected: false });
		expect(hook).not.toHaveBeenCalled();
	});
});
