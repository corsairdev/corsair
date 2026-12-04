import Database from 'better-sqlite3';
import { Kysely, SqliteDialect } from 'kysely';
import { z } from 'zod';
import { createCorsair } from '../core';
import { encryptDEK, generateDEK } from '../core/auth/encryption';
import { loadAccountDek, openJson } from '../db/data-at-rest';
import type { CorsairKyselyDatabase } from '../db/kysely/database';
import { SqliteDatePlugin } from '../db/kysely/sqlite-date-plugin';
import { setupCorsair } from '../setup';

const KEK = 'kek-for-tests';

const noteSchema = {
	version: '1',
	entities: {
		channels: z.object({ title: z.string() }),
	},
};

const notePlugin = {
	id: 'slack' as const,
	options: { authType: 'api_key' as const },
	schema: noteSchema,
};

function createTestDb() {
	const sqlite = new Database(':memory:');
	sqlite.exec(`
		CREATE TABLE corsair_integrations (
			id TEXT PRIMARY KEY,
			created_at TEXT NOT NULL,
			updated_at TEXT NOT NULL,
			name TEXT NOT NULL,
			config TEXT NOT NULL,
			dek TEXT NULL
		);
		CREATE TABLE corsair_accounts (
			id TEXT PRIMARY KEY,
			created_at TEXT NOT NULL,
			updated_at TEXT NOT NULL,
			tenant_id TEXT NOT NULL,
			integration_id TEXT NOT NULL,
			config TEXT NOT NULL,
			dek TEXT NULL
		);
		CREATE TABLE corsair_entities (
			id TEXT PRIMARY KEY,
			created_at TEXT NOT NULL,
			updated_at TEXT NOT NULL,
			account_id TEXT NOT NULL,
			entity_id TEXT NOT NULL,
			entity_type TEXT NOT NULL,
			version TEXT NOT NULL,
			data TEXT NOT NULL
		);
		CREATE TABLE corsair_events (
			id TEXT PRIMARY KEY,
			created_at TEXT NOT NULL,
			updated_at TEXT NOT NULL,
			account_id TEXT NOT NULL,
			event_type TEXT NOT NULL,
			payload TEXT NOT NULL,
			status TEXT
		);
	`);
	const db = new Kysely<CorsairKyselyDatabase>({
		dialect: new SqliteDialect({ database: sqlite }),
		plugins: [new SqliteDatePlugin()],
	});
	return {
		db,
		cleanup: () => {
			db.destroy();
			sqlite.close();
		},
	};
}

function readRows(db: Kysely<CorsairKyselyDatabase>) {
	return db
		.selectFrom('corsair_entities')
		.select(['entity_id', 'updated_at', 'data'])
		.orderBy('entity_id')
		.execute();
}

describe.each([
	['plain', false],
	['sealed', true],
])('upsertByEntityId unchanged data (%s)', (_name, sealed) => {
	let testDb: ReturnType<typeof createTestDb>;

	beforeEach(() => {
		testDb = createTestDb();
	});
	afterEach(() => testDb.cleanup());

	async function setup() {
		const corsair = createCorsair({
			plugins: [notePlugin],
			database: testDb.db,
			...(sealed ? { kek: KEK, encryptDataAtRest: true } : {}),
		});
		await setupCorsair(corsair, { silent: true });
		const rows = () => readRows(testDb.db);
		return { corsair, rows };
	}

	const tick = () => new Promise((r) => setTimeout(r, 15));

	it('leaves the row untouched when the data is identical', async () => {
		const { corsair, rows } = await setup();
		await corsair.slack.db.channels.upsertByEntityId('c1', { title: 'same' });
		const [before] = await rows();
		await tick();
		const again = await corsair.slack.db.channels.upsertByEntityId('c1', {
			title: 'same',
		});
		const [after] = await rows();
		expect(after!.updated_at).toEqual(before!.updated_at);
		expect(after!.data).toEqual(before!.data);
		expect(again.data).toEqual({ title: 'same' });
	});

	it('updates the row when a field changed', async () => {
		const { corsair, rows } = await setup();
		await corsair.slack.db.channels.upsertByEntityId('c1', { title: 'one' });
		const [before] = await rows();
		await tick();
		const next = await corsair.slack.db.channels.upsertByEntityId('c1', {
			title: 'two',
		});
		const [after] = await rows();
		expect(next.data).toEqual({ title: 'two' });
		expect(after!.updated_at).not.toEqual(before!.updated_at);
		expect(after!.data).not.toEqual(before!.data);
	});

	it('in a mixed batch only the changed rows move', async () => {
		const { corsair, rows } = await setup();
		const up = (id: string, title: string) =>
			corsair.slack.db.channels.upsertByEntityId(id, { title });
		await Promise.all([up('a', '1'), up('b', '1'), up('c', '1')]);
		const before = await rows();
		await tick();
		await Promise.all([up('a', '1'), up('b', '2'), up('c', '1')]);
		const after = await rows();
		const moved = after
			.filter((r, i) => r.updated_at !== before[i]!.updated_at)
			.map((r) => r.entity_id);
		expect(moved).toEqual(['b']);
	});
});

describe('upsertByEntityId with encryption on', () => {
	let testDb: ReturnType<typeof createTestDb>;
	beforeEach(() => {
		testDb = createTestDb();
	});
	afterEach(() => testDb.cleanup());

	const make = (encrypt: boolean) =>
		createCorsair({
			plugins: [notePlugin],
			database: testDb.db,
			...(encrypt ? { kek: KEK, encryptDataAtRest: true } : {}),
		});

	it('seals a plaintext row on an identical upsert once encryption is enabled', async () => {
		const plain = make(false);
		await setupCorsair(plain, { silent: true });
		await plain.slack.db.channels.upsertByEntityId('c1', { title: 'same' });
		const sealed = make(true);
		await setupCorsair(sealed, { silent: true });
		// the account's DEK was never wrapped with this KEK: start it fresh
		await testDb.db
			.updateTable('corsair_accounts')
			.set({ dek: null })
			.execute();
		await sealed.slack.keys.issue_new_dek();
		await sealed.slack.db.channels.upsertByEntityId('c1', { title: 'same' });
		const [row] = await readRows(testDb.db);
		expect(String(row!.data)).not.toContain('same');
		expect(String(row!.data)).toContain('_corsair_enc');
	});

	it('still writes when the stored row was sealed under a different key', async () => {
		const first = make(true);
		await setupCorsair(first, { silent: true });
		await first.slack.db.channels.upsertByEntityId('c1', { title: 'one' });
		const newDek = generateDEK();
		await testDb.db
			.updateTable('corsair_accounts')
			.set({ dek: await encryptDEK(newDek, KEK) })
			.execute();
		const second = make(true);
		await second.slack.db.channels.upsertByEntityId('c1', { title: 'two' });
		const [row] = await readRows(testDb.db);
		const account = await testDb.db
			.selectFrom('corsair_accounts')
			.select('id')
			.executeTakeFirstOrThrow();
		const dek = await loadAccountDek(testDb.db, account.id, KEK);
		expect(openJson(row!.data, dek)).toEqual({ title: 'two' });
	});
});
