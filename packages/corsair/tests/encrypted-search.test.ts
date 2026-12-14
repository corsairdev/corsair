import Database from 'better-sqlite3';
import { Kysely, SqliteDialect } from 'kysely';
import { z } from 'zod';
import { createCorsair } from '../core';
import { matchesDataFilter } from '../db/data-filter';
import type { CorsairKyselyDatabase } from '../db/kysely/database';
import type { EncryptedSearchPrefilter } from '../db/kysely/orm';
import { getDataFieldTypes } from '../db/kysely/orm';
import { SqliteDatePlugin } from '../db/kysely/sqlite-date-plugin';
import { setupCorsair } from '../setup';

const KEK = 'kek-for-tests';

const pullSchema = z.object({
	title: z.string(),
	state: z.enum(['open', 'closed']),
	number: z.number(),
	draft: z.boolean().optional(),
	author: z.string().nullable().optional(),
	createdAt: z.coerce.date().nullable().optional(),
});

const githubPlugin = {
	id: 'github' as const,
	options: { authType: 'api_key' as const },
	schema: { version: '1', entities: { pullRequests: pullSchema } },
};

const PULLS: Array<[string, z.input<typeof pullSchema>]> = [
	[
		'1',
		{
			title: 'Add OneSignal plugin',
			state: 'open',
			number: 3153,
			draft: false,
			author: 'dhirender',
			createdAt: '2026-12-08T07:17:03Z',
		},
	],
	[
		'2',
		{
			title: 'Add HelixDB plugin',
			state: 'open',
			number: 3155,
			draft: true,
			author: 'dhirender',
			createdAt: '2026-12-08T07:22:59Z',
		},
	],
	[
		'3',
		{
			title: 'fix(search): follow-ups v2',
			state: 'closed',
			number: 1406,
			author: 'yuvraj',
			createdAt: '2026-12-08T22:53:00Z',
		},
	],
	[
		'4',
		{
			title: 'Add Langbase plugin',
			state: 'open',
			number: 3156,
			author: null,
			createdAt: '2026-12-08T07:32:07Z',
		},
	],
	[
		'5',
		{
			title: 'docs: plugin guide',
			state: 'closed',
			number: 900,
			createdAt: null,
		},
	],
];

// Filters run both through SQL (plaintext) and in memory (sealed); they must agree.
// SQLite's LIKE ignores ASCII case, so these patterns keep to one case; case is tested on its own below.
// unknown: each entry is a different field's filter (string, number, boolean or date
// operators), which no single DataSearchFilter key type covers; search narrows them.
const FILTERS: Array<Record<string, unknown>> = [
	{ state: 'open' },
	{ state: { equals: 'closed' } },
	{ state: { in: ['open', 'closed'] } },
	{ title: { contains: 'plugin' } },
	{ title: { startsWith: 'Add' }, state: 'open' },
	{ title: { endsWith: 'v2' } },
	{ author: 'dhirender' },
	{ author: { in: ['yuvraj', 'nobody'] } },
	{ author: { contains: 'r' } },
	{ number: 3155 },
	{ number: { gt: 3153 } },
	{ number: { gte: 1406, lt: 3156 } },
	{ number: { in: [900, 3156] } },
	{ draft: true },
	{ draft: { equals: false } },
	{ createdAt: { after: new Date('2026-12-08T07:20:00Z') } },
	{ createdAt: { before: new Date('2026-12-08T07:20:00Z') } },
	{
		createdAt: {
			between: [
				new Date('2026-12-08T07:00:00Z'),
				new Date('2026-12-08T08:00:00Z'),
			],
		},
	},
	{ title: {} },
];

function createTestDb() {
	const sqlite = new Database(':memory:');
	sqlite.exec(`
		CREATE TABLE corsair_integrations (id TEXT PRIMARY KEY, created_at TEXT NOT NULL, updated_at TEXT NOT NULL, name TEXT NOT NULL, config TEXT NOT NULL, dek TEXT NULL);
		CREATE TABLE corsair_accounts (id TEXT PRIMARY KEY, created_at TEXT NOT NULL, updated_at TEXT NOT NULL, tenant_id TEXT NOT NULL, integration_id TEXT NOT NULL, config TEXT NOT NULL, dek TEXT NULL);
		CREATE TABLE corsair_entities (id TEXT PRIMARY KEY, created_at TEXT NOT NULL, updated_at TEXT NOT NULL, account_id TEXT NOT NULL, entity_id TEXT NOT NULL, entity_type TEXT NOT NULL, version TEXT NOT NULL, data TEXT NOT NULL);
		CREATE TABLE corsair_events (id TEXT PRIMARY KEY, created_at TEXT NOT NULL, updated_at TEXT NOT NULL, account_id TEXT NOT NULL, event_type TEXT NOT NULL, payload TEXT NOT NULL, status TEXT);
	`);
	const db = new Kysely<CorsairKyselyDatabase>({
		dialect: new SqliteDialect({ database: sqlite }),
		plugins: [new SqliteDatePlugin()],
	});
	return { db, cleanup: () => (db.destroy(), sqlite.close()) };
}

async function seeded(
	db: Kysely<CorsairKyselyDatabase>,
	options: {
		encrypt: boolean;
		encryptedSearch?: {
			prefilter?: EncryptedSearchPrefilter;
			maxScanRows?: number;
		};
	},
) {
	const corsair = createCorsair({
		kek: KEK,
		plugins: [githubPlugin],
		database: db,
		encryptDataAtRest: options.encrypt,
		encryptedSearch: options.encryptedSearch,
	});
	await setupCorsair(corsair, { silent: true });
	// Written in order, so their UUIDv7 row ids run newest-first from entity 5 down to 1.
	for (const [id, data] of PULLS) {
		await corsair.github.db.pullRequests.upsertByEntityId(id, data);
	}
	return corsair;
}

const ids = (rows: Array<{ entity_id: string }>) =>
	rows.map((r) => r.entity_id).sort();

describe('matchesDataFilter', () => {
	const types = getDataFieldTypes(pullSchema);

	it('agrees with the SQL filters on every operator', async () => {
		const plain = createTestDb();
		const sealed = createTestDb();
		try {
			const sql = await seeded(plain.db, { encrypt: false });
			const memory = await seeded(sealed.db, { encrypt: true });
			for (const data of FILTERS) {
				const expected = ids(await sql.github.db.pullRequests.search({ data }));
				expect({
					data,
					got: ids(await memory.github.db.pullRequests.search({ data })),
				}).toEqual({ data, got: expected });
			}
		} finally {
			plain.cleanup();
			sealed.cleanup();
		}
	});

	it('is case-sensitive, as LIKE is on Postgres', () => {
		expect(
			matchesDataFilter(
				{ title: 'Add plugin' },
				{ title: { contains: 'add' } },
				types,
			),
		).toBe(false);
		expect(
			matchesDataFilter(
				{ title: 'Add plugin' },
				{ title: { contains: 'Add' } },
				types,
			),
		).toBe(true);
	});

	it('takes % and _ literally', () => {
		expect(
			matchesDataFilter(
				{ title: '100% done' },
				{ title: { contains: '%' } },
				types,
			),
		).toBe(true);
		expect(
			matchesDataFilter(
				{ title: 'abc' },
				{ title: { contains: 'a_c' } },
				types,
			),
		).toBe(false);
	});

	it('matches nothing on a missing field once an operator is given', () => {
		expect(matchesDataFilter({}, { author: { in: ['a'] } }, types)).toBe(false);
		expect(matchesDataFilter({}, { number: { gt: 1 } }, types)).toBe(false);
		expect(
			matchesDataFilter({}, { createdAt: { after: new Date(0) } }, types),
		).toBe(false);
		expect(matchesDataFilter({}, { author: {} }, types)).toBe(true);
	});
});

describe('search on sealed rows', () => {
	let testDb: ReturnType<typeof createTestDb>;
	beforeEach(() => {
		testDb = createTestDb();
	});
	afterEach(() => testDb.cleanup());

	it('counts limit and offset in matches, newest first', async () => {
		const corsair = await seeded(testDb.db, { encrypt: true });
		const all = await corsair.github.db.pullRequests.search({
			data: { state: 'open' },
		});
		expect(all.map((r) => r.entity_id)).toEqual(['4', '2', '1']);
		const page = await corsair.github.db.pullRequests.search({
			data: { state: 'open' },
			limit: 1,
			offset: 1,
		});
		expect(page.map((r) => r.entity_id)).toEqual(['2']);
	});

	it('keeps a row in place when it is updated', async () => {
		const corsair = await seeded(testDb.db, { encrypt: true });
		await corsair.github.db.pullRequests.upsertByEntityId('1', {
			...PULLS[0]![1],
			title: 'Add OneSignal plugin, revised',
		});
		const open = await corsair.github.db.pullRequests.search({
			data: { state: 'open' },
		});
		expect(open.map((r) => r.entity_id)).toEqual(['4', '2', '1']);
	});

	it('filters the stored document, not a re-parse of it', async () => {
		const shouting = {
			id: 'github' as const,
			options: { authType: 'api_key' as const },
			schema: {
				version: '1',
				entities: {
					pullRequests: z.object({
						title: z.string().transform((t) => `${t}!`),
					}),
				},
			},
		};
		const corsair = createCorsair({
			kek: KEK,
			plugins: [shouting],
			database: testDb.db,
			encryptDataAtRest: true,
		});
		await setupCorsair(corsair, { silent: true });
		// Stored as 'a!'; SQL on a plaintext row would match 'a!', so the sealed search must too.
		await corsair.github.db.pullRequests.upsertByEntityId('1', { title: 'a' });
		const found = await corsair.github.db.pullRequests.search({
			data: { title: 'a!' },
		});
		expect(found.map((r) => r.entity_id)).toEqual(['1']);
	});

	it('keeps entity column filters beside data filters', async () => {
		const corsair = await seeded(testDb.db, { encrypt: true });
		const rows = await corsair.github.db.pullRequests.search({
			entity_id: { in: ['1', '3'] },
			data: { state: 'open' },
		});
		expect(ids(rows)).toEqual(['1']);
	});

	it('opens only the prefilter candidates and checks them exactly', async () => {
		const calls: Parameters<EncryptedSearchPrefilter>[0][] = [];
		let rowIds: Record<string, string> = {};
		const prefilter: EncryptedSearchPrefilter = async (input) => {
			calls.push(input);
			// One non-match (3, closed) that the exact check drops, and a repeated id that must not repeat a result.
			return [rowIds['1']!, rowIds['3']!, rowIds['1']!];
		};
		const corsair = await seeded(testDb.db, {
			encrypt: true,
			encryptedSearch: { prefilter },
		});
		const rows = await testDb.db
			.selectFrom('corsair_entities')
			.select(['id', 'entity_id'])
			.execute();
		rowIds = Object.fromEntries(rows.map((r) => [r.entity_id, r.id]));

		const found = await corsair.github.db.pullRequests.search({
			data: { state: 'open' },
		});
		expect(ids(found)).toEqual(['1']);
		expect(calls).toEqual([
			{
				plugin: 'github',
				entityType: 'pullRequests',
				accountIds: [expect.any(String)],
				data: { state: 'open' },
			},
		]);
	});

	it('still opens rows when the account key rotates between batches', async () => {
		const corsair = await seeded(testDb.db, { encrypt: true });
		// 500 newer rows fill the first batch, so the open pulls are read in the second.
		for (let i = 0; i < 500; i++) {
			await corsair.github.db.pullRequests.upsertByEntityId(`f${i}`, {
				title: `filler ${i}`,
				state: 'closed',
				number: 10_000 + i,
			});
		}
		// Rotate the key just before search reads its second batch of entities.
		// unknown: execute is wrapped for every select builder on this prototype,
		// whatever row type each query returns; the wrapper only passes them through.
		const builder = Object.getPrototypeOf(
			testDb.db.selectFrom('corsair_entities'),
		) as { execute: (...args: unknown[]) => Promise<unknown> };
		const execute = builder.execute;
		let entityReads = 0;
		let rotating = false;
		builder.execute = async function (
			this: { compile(): { sql: string } },
			...args
		) {
			const reads = this.compile().sql.includes('from "corsair_entities"');
			if (!rotating && reads && ++entityReads === 2) {
				rotating = true;
				await corsair.github.keys.issue_new_dek();
			}
			return execute.apply(this, args);
		};
		try {
			const found = await corsair.github.db.pullRequests.search({
				data: { state: 'open' },
			});
			expect(ids(found)).toEqual(['1', '2', '4']);
			expect(rotating).toBe(true);
		} finally {
			builder.execute = execute;
		}
	});

	it('scans when the prefilter cannot serve the filters', async () => {
		const corsair = await seeded(testDb.db, {
			encrypt: true,
			encryptedSearch: { prefilter: async () => null },
		});
		const found = await corsair.github.db.pullRequests.search({
			data: { author: 'dhirender' },
		});
		expect(ids(found)).toEqual(['1', '2']);
	});

	it('throws past maxScanRows instead of answering from part of the table', async () => {
		const corsair = await seeded(testDb.db, {
			encrypt: true,
			encryptedSearch: { maxScanRows: 2 },
		});
		await expect(
			corsair.github.db.pullRequests.search({ data: { number: 3153 } }),
		).rejects.toThrow('maxScanRows');
		// Entity 1 is the oldest row, past a 2-row cap; a limit met inside the cap answers.
		const first = await corsair.github.db.pullRequests.search({
			data: { state: 'open' },
			limit: 1,
		});
		expect(first.map((r) => r.entity_id)).toEqual(['4']);
	});

	it('does not throw at maxScanRows when the table ends there', async () => {
		const corsair = await seeded(testDb.db, {
			encrypt: true,
			encryptedSearch: { maxScanRows: 5 },
		});
		expect(
			await corsair.github.db.pullRequests.search({ data: { number: 1 } }),
		).toEqual([]);
	});

	it('opens every row with maxScanRows: Infinity', async () => {
		const corsair = await seeded(testDb.db, {
			encrypt: true,
			encryptedSearch: { maxScanRows: Number.POSITIVE_INFINITY },
		});
		const found = await corsair.github.db.pullRequests.search({
			data: { number: 3153 },
		});
		expect(ids(found)).toEqual(['1']);
	});
});
