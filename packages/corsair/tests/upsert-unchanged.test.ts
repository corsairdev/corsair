import Database from 'better-sqlite3';
import { Kysely, SqliteDialect } from 'kysely';
import { z } from 'zod';
import { createCorsair } from '../core';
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

type Row = { updated_at: string; data: string; version: string };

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
		const rows = async () =>
			(await testDb.db
				.selectFrom('corsair_entities')
				.select(['entity_id', 'updated_at', 'data'])
				.orderBy('entity_id')
				.execute()) as unknown as (Row & { entity_id: string })[];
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
