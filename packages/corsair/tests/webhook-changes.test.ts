import Database from 'better-sqlite3';
import { Kysely, SqliteDialect } from 'kysely';
import { z } from 'zod';
import { createCorsair } from '../core';
import {
	ApplyChangesError,
	applyChanges,
	isNewerTime,
	saveChanges,
} from '../core/webhooks/changes';
import type { CorsairKyselyDatabase } from '../db/kysely/database';
import { SqliteDatePlugin } from '../db/kysely/sqlite-date-plugin';
import { setupCorsair } from '../setup';

type Row = Record<string, unknown>;

function fakeStore(initial: Record<string, Row> = {}) {
	const rows = new Map(Object.entries(initial));
	return {
		rows,
		findByEntityId: async (id: string) =>
			rows.has(id) ? { data: rows.get(id) } : null,
		upsertByEntityId: async (id: string, data: unknown) => {
			rows.set(id, data as Row);
			return { id: `row-${id}` };
		},
		deleteByEntityId: async (id: string) => rows.delete(id),
	};
}

describe('isNewerTime', () => {
	it.each([
		['2026-12-07T10:00:00Z', '2026-12-07T09:00:00Z', true],
		['2026-12-07T09:00:00Z', '2026-12-07T10:00:00Z', false],
		['2026-12-07T09:00:00Z', '2026-12-07T09:00:00Z', false],
		[new Date('2026-12-07T10:00:00Z'), '2026-12-07T09:00:00Z', true],
		[1796660001000, 1796660000000, true],
		['1796660000.000200', '1796660000.000100', true],
		['1796660000.000100', '1796660000.000200', false],
		['1796660001.000000', new Date(1796660000000), true],
		[new Date(1000), new Date(0), true],
		[new Date(0), new Date(1000), false],
	])('%p newer than %p -> %p', (a, b, expected) => {
		expect(isNewerTime(a, b)).toBe(expected);
	});

	it.each([
		[undefined, '2026-12-07T09:00:00Z'],
		['2026-12-07T09:00:00Z', undefined],
		['not a time', '2026-12-07T09:00:00Z'],
		['2026-12-07T09:00:00Z', {}],
		[Number.NaN, 1],
		['9'.repeat(309), '2026-12-07T09:00:00Z'],
		[Number.POSITIVE_INFINITY, 1],
		[new Date(Number.NaN), new Date(0)],
	])('is false when either side is unusable: %p, %p', (a, b) => {
		expect(isNewerTime(a, b)).toBe(false);
	});
});

describe('applyChanges', () => {
	it('writes a change with no stored row', async () => {
		const messages = fakeStore();
		const res = await applyChanges({ db: { messages } }, [
			{ type: 'messages', id: 'm1', data: { text: 'hi' } },
		]);
		expect(messages.rows.get('m1')).toEqual({ text: 'hi' });
		expect(res).toEqual({
			written: 1,
			deleted: 0,
			skipped: 0,
			ids: ['row-m1'],
		});
	});

	it('replaces the stored row wholesale', async () => {
		const messages = fakeStore({ m1: { text: 'old', extra: 1 } });
		await applyChanges({ db: { messages } }, [
			{ type: 'messages', id: 'm1', data: { text: 'new' } },
		]);
		expect(messages.rows.get('m1')).toEqual({ text: 'new' });
	});

	it('deletes a stored row and counts it', async () => {
		const messages = fakeStore({ m1: { text: 'x' } });
		const res = await applyChanges({ db: { messages } }, [
			{ type: 'messages', id: 'm1', deleted: true },
		]);
		expect(messages.rows.has('m1')).toBe(false);
		expect(res).toEqual({ written: 0, deleted: 1, skipped: 0, ids: [] });
	});

	it('deleting a missing row is not an error and counts as skipped', async () => {
		const res = await applyChanges({ db: { messages: fakeStore() } }, [
			{ type: 'messages', id: 'gone', deleted: true },
		]);
		expect(res).toEqual({ written: 0, deleted: 0, skipped: 1, ids: [] });
	});

	describe('newerBy', () => {
		const run = async (stored: Row | undefined, incoming: Row) => {
			const messages = fakeStore(stored ? { m1: stored } : {});
			const res = await applyChanges({ db: { messages } }, [
				{ type: 'messages', id: 'm1', data: incoming, newerBy: 'ts' },
			]);
			return { res, row: messages.rows.get('m1') };
		};

		it('skips when the stored copy is newer', async () => {
			const { res, row } = await run({ ts: '10' }, { ts: '9' });
			expect(row).toEqual({ ts: '10' });
			expect(res).toEqual({ written: 0, deleted: 0, skipped: 1, ids: [] });
		});

		it('writes when the stored copy is older or equal', async () => {
			expect((await run({ ts: '8' }, { ts: '9' })).row).toEqual({ ts: '9' });
			expect((await run({ ts: '9' }, { ts: '9', n: 1 })).row).toEqual({
				ts: '9',
				n: 1,
			});
		});

		it('writes when there is no stored row', async () => {
			expect((await run(undefined, { ts: '9' })).res.written).toBe(1);
		});

		it('writes when a value is missing or unparseable', async () => {
			expect((await run({ other: 1 }, { ts: '9' })).res.written).toBe(1);
			expect((await run({ ts: '10' }, { other: 1 })).res.written).toBe(1);
			expect((await run({ ts: 'garbage' }, { ts: '9' })).res.written).toBe(1);
		});
	});

	it('returns ids only for written changes, in change order', async () => {
		const messages = fakeStore({ old: { ts: '10' } });
		const res = await applyChanges({ db: { messages } }, [
			{ type: 'messages', id: 'a', data: { ts: '1' } },
			{ type: 'messages', id: 'old', data: { ts: '9' }, newerBy: 'ts' },
			{ type: 'messages', id: 'gone', deleted: true },
			{ type: 'messages', id: 'b', data: { ts: '2' } },
		]);
		expect(res.ids).toEqual(['row-a', 'row-b']);
	});

	it('applies changes in order across calls', async () => {
		const messages = fakeStore();
		await applyChanges({ db: { messages } }, [
			{ type: 'messages', id: 'm1', data: { text: 'a' } },
			{ type: 'messages', id: 'm1', deleted: true },
		]);
		expect(messages.rows.has('m1')).toBe(false);
		await applyChanges({ db: { messages } }, [
			{ type: 'messages', id: 'm1', deleted: true },
			{ type: 'messages', id: 'm1', data: { text: 'b' } },
		]);
		expect(messages.rows.get('m1')).toEqual({ text: 'b' });
	});

	it('applies the rest then throws listing every failure', async () => {
		const messages = fakeStore();
		const boom = {
			...fakeStore(),
			upsertByEntityId: async () => {
				throw new Error('db down');
			},
		};
		const err = await applyChanges({ db: { messages, boom } }, [
			{ type: 'nope', id: 'x', data: {} },
			{ type: 'boom', id: 'b1', data: {} },
			{ type: 'messages', id: 'empty' },
			{ type: 'messages', id: 'ok', data: { text: 'fine' } },
		]).catch((e) => e);
		expect(err).toBeInstanceOf(ApplyChangesError);
		expect(err.failed).toEqual([
			{ type: 'nope', id: 'x', reason: 'no entity type "nope" on this plugin' },
			{ type: 'boom', id: 'b1', reason: 'db down' },
			{
				type: 'messages',
				id: 'empty',
				reason: 'change has neither data nor deleted',
			},
		]);
		expect(err.message).toContain('nope:x');
		expect(messages.rows.get('ok')).toEqual({ text: 'fine' });
	});
});

describe('applyChanges on sealed rows (sqlite)', () => {
	const schema = {
		version: '1',
		entities: { messages: z.object({ text: z.string(), ts: z.string() }) },
	};
	const plugin = {
		id: 'slack' as const,
		options: { authType: 'api_key' as const },
		schema,
	};

	function createDb() {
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
		return {
			db,
			cleanup: () => {
				db.destroy();
				sqlite.close();
			},
		};
	}

	let testDb: ReturnType<typeof createDb>;
	beforeEach(() => {
		testDb = createDb();
	});
	afterEach(() => testDb.cleanup());

	it('writes, skips an older record and deletes through the real client', async () => {
		const corsair = createCorsair({
			plugins: [plugin],
			database: testDb.db,
			kek: 'kek-for-tests',
			encryptDataAtRest: true,
		});
		await setupCorsair(corsair, { silent: true });
		const ctx = { db: corsair.slack.db };
		const raw = () =>
			testDb.db.selectFrom('corsair_entities').select('data').execute();
		const stored = async () =>
			(await corsair.slack.db.messages.findByEntityId('m1'))?.data;
		const put = (ts: string, text: string) => ({
			type: 'messages',
			id: 'm1',
			data: { text, ts },
			newerBy: 'ts',
		});

		await applyChanges(ctx, [put('1796660000.000200', 'first')]);
		const [row] = await raw();
		expect(String(row!.data)).toContain('_corsair_enc');
		expect(String(row!.data)).not.toContain('first');

		const skipped = await applyChanges(ctx, [
			put('1796660000.000100', 'stale'),
		]);
		expect(skipped).toEqual({ written: 0, deleted: 0, skipped: 1, ids: [] });
		expect(await stored()).toEqual({
			text: 'first',
			ts: '1796660000.000200',
		});

		const newer = await applyChanges(ctx, [put('1796660000.000300', 'second')]);
		expect(newer.written).toBe(1);
		expect(newer.ids).toEqual([
			(await corsair.slack.db.messages.findByEntityId('m1'))?.id,
		]);
		expect((await stored())?.text).toBe('second');

		const deleted = await applyChanges(ctx, [
			{ type: 'messages', id: 'm1', deleted: true },
		]);
		expect(deleted).toEqual({ written: 0, deleted: 1, skipped: 0, ids: [] });
		expect(await raw()).toHaveLength(0);
	});
});

describe('saveChanges through a bound webhook', () => {
	const schema = {
		version: '1',
		entities: { messages: z.object({ text: z.string(), ts: z.string() }) },
	};
	const change = {
		type: 'messages',
		id: 'm1',
		data: { text: 'hi', ts: '1' },
	};

	function build(database: unknown, after: jest.Mock) {
		const plugin = {
			id: 'slack' as const,
			options: { authType: 'api_key' as const },
			schema,
			webhooks: {
				msg: {
					match: () => true,
					handler: async (ctx: any) => {
						const saved = await saveChanges(ctx, [change]);
						return 'statusCode' in saved
							? saved
							: { success: true, data: saved };
					},
				},
			},
			webhookHooks: { msg: { after } },
		};
		return createCorsair({ plugins: [plugin], database } as any) as any;
	}

	it('succeeds and runs the after hook when no database is configured', async () => {
		const after = jest.fn();
		const res = await build(undefined, after).slack.webhooks.msg.handler({});
		expect(res.success).toBe(true);
		expect(after).toHaveBeenCalledTimes(1);
	});

	it('returns 500 and skips the after hook when a configured database fails', async () => {
		const after = jest.fn();
		const sqlite = new Database(':memory:');
		const db = new Kysely<CorsairKyselyDatabase>({
			dialect: new SqliteDialect({ database: sqlite }),
			plugins: [new SqliteDatePlugin()],
		});
		const res = await build(db, after).slack.webhooks.msg.handler({});
		await db.destroy();
		expect(res).toMatchObject({ success: false, statusCode: 500 });
		expect(after).not.toHaveBeenCalled();
	});
});
