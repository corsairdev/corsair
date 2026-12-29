import { createCorsair } from 'corsair/core';
import { request } from 'corsair/http';
import { setupCorsair } from 'corsair/setup';
import { createTestDatabase } from 'corsair/tests';
import { areaOf } from './endpoints/saved-rows';
import {
	appendOrUpdateRow,
	appendRow,
	clearSheet,
	getRows,
	updateRow,
} from './endpoints/sheets';
import { GoogleSheetsEndpointOutputSchemas } from './endpoints/types';
import type { GoogleSheetsContext } from './index';
import { googlesheets } from './index';

jest.mock('corsair/http', () => {
	const original = jest.requireActual('corsair/http');
	return {
		...original,
		request: jest.fn(),
	};
});

const mockRequest = request as jest.Mock;

type Store = {
	upsertByEntityId: jest.Mock;
	deleteByEntityId: jest.Mock;
};

const makeStore = (): Store => ({
	upsertByEntityId: jest.fn(async () => undefined),
	deleteByEntityId: jest.fn(async () => true),
});

function makeCtx(db: Record<string, Store>) {
	// unknown cast needed because the mock only implements the ctx subset
	// exercised by the sheets handlers (key/$getAccountId/db) — building a
	// full CorsairPluginContext (hub/keys/database/oauth) is not feasible here.
	return {
		key: 'test-token',
		$getAccountId: async () => 'test-account-id',
		db,
	} as unknown as GoogleSheetsContext;
}

describe('googlesheets sheets.appendRow db persistence (issue #1835)', () => {
	let warnSpy: jest.SpyInstance;

	beforeEach(() => {
		mockRequest.mockReset();
		warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
	});

	afterEach(() => {
		warnSpy.mockRestore();
		jest.restoreAllMocks();
	});

	it('persists the row using updates.updatedRange from AppendValuesResponse', async () => {
		mockRequest.mockResolvedValue({
			spreadsheetId: 'sheet-1',
			tableRange: 'Sheet1!A1:Z100',
			updates: {
				spreadsheetId: 'sheet-1',
				updatedRange: 'Sheet1!A101:Z101',
				updatedRows: 1,
				updatedColumns: 3,
				updatedCells: 3,
			},
		});
		const rows = makeStore();
		const ctx = makeCtx({ rows });

		const result = await appendRow(ctx, {
			spreadsheetId: 'sheet-1',
			sheetName: 'Sheet1',
			values: ['a', 'b', 'c'],
		});

		expect(mockRequest).toHaveBeenCalledTimes(1);
		expect(result.updates?.updatedRange).toBe('Sheet1!A101:Z101');
		expect(rows.upsertByEntityId).toHaveBeenCalledWith(
			'sheet-1_Sheet1_Sheet1!101:101',
			expect.objectContaining({
				spreadsheetId: 'sheet-1',
				sheetName: 'Sheet1',
				range: 'Sheet1!101:101',
				values: ['a', 'b', 'c'],
			}),
		);
	});

	it('derives the sheet name from the range when sheetName is absent', async () => {
		mockRequest.mockResolvedValue({
			spreadsheetId: 'sheet-1',
			tableRange: 'Expenses!A1:Z100',
			updates: {
				spreadsheetId: 'sheet-1',
				updatedRange: 'Expenses!A101:C101',
				updatedRows: 1,
				updatedColumns: 3,
				updatedCells: 3,
			},
		});
		const rows = makeStore();
		const ctx = makeCtx({ rows });

		await appendRow(ctx, {
			spreadsheetId: 'sheet-1',
			range: 'Expenses!A:Z',
			values: ['rent', '100', 'usd'],
		});

		expect(rows.upsertByEntityId).toHaveBeenCalledWith(
			'sheet-1_Expenses_Expenses!101:101',
			expect.objectContaining({
				sheetName: 'Expenses',
				range: 'Expenses!101:101',
			}),
		);
	});

	it('handles quoted sheet names containing ! and escaped quotes', async () => {
		const rows = makeStore();
		const ctx = makeCtx({ rows });

		mockRequest.mockResolvedValue({
			spreadsheetId: 'sheet-1',
			updates: { updatedRange: "'Sales!West'!A101:C101" },
		});
		await appendRow(ctx, { spreadsheetId: 'sheet-1', values: ['a'] });
		expect(rows.upsertByEntityId).toHaveBeenCalledWith(
			'sheet-1_Sales!West_Sales!West!101:101',
			expect.objectContaining({ sheetName: 'Sales!West' }),
		);

		rows.upsertByEntityId.mockClear();
		mockRequest.mockResolvedValue({
			spreadsheetId: 'sheet-1',
			updates: { updatedRange: "'Bob''s Data'!A101:C101" },
		});
		await appendRow(ctx, { spreadsheetId: 'sheet-1', values: ['b'] });
		expect(rows.upsertByEntityId).toHaveBeenCalledWith(
			"sheet-1_Bob's Data_Bob's Data!101:101",
			expect.objectContaining({ sheetName: "Bob's Data" }),
		);
	});

	it('skips persistence when the response has no updatedRange', async () => {
		mockRequest.mockResolvedValue({ spreadsheetId: 'sheet-2' });
		const rows = makeStore();
		const ctx = makeCtx({ rows });

		const result = await appendRow(ctx, {
			spreadsheetId: 'sheet-2',
			sheetName: 'Sheet1',
			values: ['x'],
		});

		expect(result.spreadsheetId).toBe('sheet-2');
		expect(rows.upsertByEntityId).not.toHaveBeenCalled();
	});

	it('posts to the :append endpoint with values wrapped as ROWS', async () => {
		mockRequest.mockResolvedValue({
			spreadsheetId: 'sheet-3',
			updates: { updatedRange: 'Sheet1!A2:Z2' },
		});
		const ctx = makeCtx({ rows: makeStore() });

		await appendRow(ctx, {
			spreadsheetId: 'sheet-3',
			values: ['a', 1, true],
		});

		expect(mockRequest).toHaveBeenCalledWith(
			expect.objectContaining({ BASE: expect.stringContaining('google') }),
			expect.objectContaining({
				method: 'POST',
				url: expect.stringContaining(':append'),
				query: expect.objectContaining({
					valueInputOption: 'USER_ENTERED',
					insertDataOption: 'INSERT_ROWS',
				}),
				body: { values: [['a', 1, true]], majorDimension: 'ROWS' },
			}),
		);
	});

	it('tolerates db failures and still returns the result', async () => {
		mockRequest.mockResolvedValue({
			spreadsheetId: 'sheet-4',
			updates: { updatedRange: 'Sheet1!A5:Z5' },
		});
		const rows = makeStore();
		rows.upsertByEntityId.mockRejectedValueOnce(new Error('db down'));
		const ctx = makeCtx({ rows });

		const result = await appendRow(ctx, {
			spreadsheetId: 'sheet-4',
			values: ['flaky'],
		});

		expect(result.updates?.updatedRange).toBe('Sheet1!A5:Z5');
		expect(rows.upsertByEntityId).toHaveBeenCalledTimes(1);
	});

	it('sheetsAppendRow output schema accepts a real AppendValuesResponse', () => {
		const parsed = GoogleSheetsEndpointOutputSchemas.sheetsAppendRow.parse({
			spreadsheetId: 'sheet-5',
			tableRange: 'Sheet1!A1:Z100',
			updates: {
				spreadsheetId: 'sheet-5',
				updatedRange: 'Sheet1!A101:Z101',
				updatedRows: 1,
				updatedColumns: 2,
				updatedCells: 2,
			},
		});

		// The old BatchUpdateValuesResponse shape strips unknown fields, so
		// assert the append-specific fields survive parsing.
		expect(parsed.tableRange).toBe('Sheet1!A1:Z100');
		expect(parsed.updates?.updatedRange).toBe('Sheet1!A101:Z101');
	});
});

describe('googlesheets sheets.getRows tab names', () => {
	const tabs = {
		spreadsheetId: 's1',
		sheets: [
			{ properties: { title: 'Sheet1' } },
			{ properties: { title: 'Segment key' } },
		],
	};

	beforeEach(() => {
		mockRequest.mockReset();
		jest.spyOn(console, 'warn').mockImplementation(() => undefined);
	});

	afterEach(() => {
		jest.restoreAllMocks();
	});

	it('lists every tab beside the rows when no tab or range was named', async () => {
		mockRequest
			.mockResolvedValueOnce({ range: 'Sheet1!A1:Z1', values: [['a']] })
			.mockResolvedValueOnce(tabs);

		const result = await getRows(makeCtx({}), { spreadsheetId: 's1' });

		expect(result.values).toEqual([['a']]);
		expect(result.sheetNames).toEqual(['Sheet1', 'Segment key']);
		GoogleSheetsEndpointOutputSchemas.sheetsGetRows.parse(result);
	});

	it('reads only the named tab, with no extra call', async () => {
		mockRequest.mockResolvedValueOnce({ values: [['a']] });

		const result = await getRows(makeCtx({}), {
			spreadsheetId: 's1',
			sheetName: 'Segment key',
		});

		expect(mockRequest).toHaveBeenCalledTimes(1);
		expect(result.sheetNames).toBeUndefined();
	});

	it('still returns the rows when the tab list cannot be read', async () => {
		mockRequest
			.mockResolvedValueOnce({ values: [['a']] })
			.mockRejectedValueOnce(new Error('403'));

		const result = await getRows(makeCtx({}), { spreadsheetId: 's1' });

		expect(result.values).toEqual([['a']]);
		expect(result.sheetNames).toBeUndefined();
	});
});

describe('googlesheets sheets.* with a tab name that holds URL characters', () => {
	const spreadsheetId = 's1';

	beforeEach(() => {
		mockRequest.mockReset();
		mockRequest.mockResolvedValue({});
	});

	// The range Google reads: fetch drops what follows #, and ? starts the query.
	const sentRanges = () =>
		mockRequest.mock.calls.map(([config, options]) => {
			const url = new URL(config.BASE + options.url);
			expect([url.hash, url.search]).toEqual(['', '']);
			const [, path] = url.pathname.split(
				`/spreadsheets/${spreadsheetId}/values/`,
			);
			expect(path).not.toContain('/');
			return decodeURIComponent(path!);
		});

	it.each(['Order #5', 'Q1/Q2', 'Who?', '50% off', "Bob's"])(
		'sends the whole name of %s on every call',
		async (sheetName) => {
			const ctx = makeCtx({});
			const tab = { spreadsheetId, sheetName };
			await getRows(ctx, tab);
			await appendRow(ctx, { ...tab, values: ['a'] });
			await updateRow(ctx, { ...tab, rowIndex: 3, values: ['a'] });
			await clearSheet(ctx, tab);

			expect(sentRanges()).toEqual([
				`${sheetName}!A:Z`,
				`${sheetName}!A:Z:append`,
				`${sheetName}!3:3`,
				`'${sheetName.replace("'", "''")}':clear`,
			]);
		},
	);

	it('looks up, updates and appends a keyed row in the same tab', async () => {
		const row = {
			spreadsheetId,
			sheetName: 'Order #5',
			keyValue: 'k2',
			values: ['k2', 1],
		};
		mockRequest.mockResolvedValueOnce({ values: [['k1'], ['k2']] });
		await appendOrUpdateRow(makeCtx({}), row);
		mockRequest.mockResolvedValueOnce({ values: [['k1']] });
		await appendOrUpdateRow(makeCtx({}), row);

		expect(sentRanges()).toEqual([
			'Order #5!A:A',
			'Order #5!2:2',
			'Order #5!A:A',
			'Order #5!A:Z:append',
		]);
	});

	it('sends a range the caller wrote as it is', async () => {
		const range = "'Order #5'!A1:ZZ1000";
		await getRows(makeCtx({}), { spreadsheetId, range, sheetName: 'Order #5' });
		await clearSheet(makeCtx({}), { spreadsheetId, range });

		expect(sentRanges()).toEqual([range, `${range}:clear`]);
	});

	it('clears the tab Q1, not the cell Q1 of the first tab', async () => {
		await clearSheet(makeCtx({}), { spreadsheetId, sheetName: 'Q1' });
		await clearSheet(makeCtx({}), { spreadsheetId, sheetName: "'Q1'" });

		expect(sentRanges()).toEqual(["'Q1':clear", "'Q1':clear"]);
	});
});

describe('googlesheets sheets.getRows saving', () => {
	const KEK = 'a'.repeat(32);
	const tab = (n: number) =>
		Array.from({ length: n }, (_, i) => [`row ${i + 1}`, String(i)]);
	const input = {
		spreadsheetId: 's1',
		sheetName: 'Tab',
		range: "'Tab'!A1:ZZ1000",
	};

	// The SDK's own store on SQLite, so what is skipped and sealed is real.
	async function setup() {
		const testDb = createTestDatabase();
		const at = (encryptDataAtRest: boolean) =>
			createCorsair({
				plugins: [googlesheets({ authType: 'oauth_2', key: 'test-token' })],
				database: testDb.db,
				kek: KEK,
				encryptDataAtRest,
			});
		await setupCorsair(at(false), { silent: true });
		const read = async (corsair: ReturnType<typeof at>, values: string[][]) => {
			mockRequest.mockResolvedValueOnce({ values });
			return corsair.googlesheets.api.sheets.getRows(input);
		};
		const stored = () =>
			testDb.db.selectFrom('corsair_entities').selectAll().execute();
		return { ...testDb, at, read, stored };
	}

	beforeEach(() => mockRequest.mockReset());

	it('saves every row of a 1,000-row tab, and rewrites only the one that changed', async () => {
		const { at, read, stored, cleanup } = await setup();
		const corsair = at(true);
		await read(corsair, tab(1000));
		const before = new Map((await stored()).map((r) => [r.entity_id, r]));
		expect(before.size).toBe(1000);

		await read(
			corsair,
			tab(1000).map((r, i) => (i === 2 ? ['edited', '2'] : r)),
		);

		const changed = (await stored()).filter(
			(r) => r.data !== before.get(r.entity_id)?.data,
		);
		expect(changed.map((r) => r.entity_id)).toEqual(['s1_Tab_Tab!3:3']);
		const row =
			await corsair.googlesheets.db.rows.findByEntityId('s1_Tab_Tab!3:3');
		expect(row?.data).toMatchObject({
			spreadsheetId: 's1',
			sheetName: 'Tab',
			range: 'Tab!3:3',
			values: ['edited', '2'],
		});
		cleanup();
	});

	it('seals an unchanged row that was saved before encryption was turned on', async () => {
		const { at, read, stored, cleanup } = await setup();
		await read(at(false), tab(1));
		expect(JSON.stringify(await stored())).toContain('row 1');

		const sealed = at(true);
		await read(sealed, tab(1));
		const rows = await stored();
		expect(rows).toHaveLength(1);
		expect(JSON.stringify(rows)).not.toContain('row 1');
		const row =
			await sealed.googlesheets.db.rows.findByEntityId('s1_Tab_Tab!1:1');
		expect(row?.data.values).toEqual(['row 1', '0']);
		cleanup();
	});

	it.each([
		[{ sheetName: 'Tab', range: "'Tab'!A5:Z6" }, "'Tab'!A5:Z6", 'Tab', 5],
		[
			{ range: "'My ''Tab''!A9'!$B$7:$C$8" },
			"'My ''Tab''!A9'!B7:C8",
			"My 'Tab'!A9",
			7,
		],
		[{ range: 'Other!A:Z' }, 'Other!A1:Z1000', 'Other', 1],
		[{ sheetName: 'Tab' }, undefined, 'Tab', 1],
	])(
		'saves the rows of %j under their own tab and row numbers',
		async (asked, range, name, first) => {
			const { at, stored, cleanup } = await setup();
			mockRequest.mockResolvedValueOnce({ range, values: tab(2) });
			await at(true).googlesheets.api.sheets.getRows({
				spreadsheetId: 's1',
				...asked,
			});

			expect((await stored()).map((r) => r.entity_id).sort()).toEqual(
				[first, first + 1].map((n) => `s1_${name}_${name}!${n}:${n}`),
			);
			cleanup();
		},
	);

	it('replaces a saved row that cannot be read, and saves the others', async () => {
		const { db, at, read, cleanup } = await setup();
		const corsair = at(true);
		await read(corsair, tab(2));
		await db
			.updateTable('corsair_entities')
			.set({ data: { _corsair_enc: 'broken' } })
			.where('entity_id', '=', 's1_Tab_Tab!1:1')
			.execute();

		await read(corsair, [['fixed'], ['edited']]);

		// Rows are saved side by side, so they are listed in no fixed order.
		const rows = await corsair.googlesheets.db.rows.list();
		expect(
			Object.fromEntries(rows.map((r) => [r.entity_id, r.data.values])),
		).toEqual({ 's1_Tab_Tab!1:1': ['fixed'], 's1_Tab_Tab!2:2': ['edited'] });
		cleanup();
	});

	it('saves nothing over rows it could not look up, and still returns the new ones', async () => {
		const warn = jest
			.spyOn(console, 'warn')
			.mockImplementation(() => undefined);
		const down = jest.fn(async () => {
			throw new Error('db down');
		});
		const rows = {
			...makeStore(),
			search: down,
			findManyByEntityIds: down,
			existsByEntityId: down,
		};
		mockRequest.mockResolvedValueOnce({ values: tab(12) });

		await expect(getRows(makeCtx({ rows }), input)).resolves.toEqual({
			values: tab(12),
		});

		expect(rows.upsertByEntityId).not.toHaveBeenCalled();
		// The search, then halves of 500 down to one row.
		expect(down.mock.calls.length).toBeLessThan(15);
		expect(warn).toHaveBeenCalled();
		warn.mockRestore();
	});

	it('waits for the saves it started when one fails, and still returns the rows', async () => {
		const warn = jest
			.spyOn(console, 'warn')
			.mockImplementation(() => undefined);
		const finished: string[] = [];
		const rows = {
			search: jest.fn(async () => []),
			upsertByEntityId: jest.fn(async (id: string) => {
				if (id.endsWith('!1:1')) throw new Error('db down');
				await new Promise((resolve) => setTimeout(resolve, 5));
				finished.push(id);
			}),
			deleteByEntityId: jest.fn(async () => true),
		};
		mockRequest.mockResolvedValueOnce({ values: tab(12) });

		await expect(getRows(makeCtx({ rows }), input)).resolves.toEqual({
			values: tab(12),
		});

		// The first group of five, and no group after the failure.
		expect(finished).toHaveLength(4);
		expect(rows.upsertByEntityId).toHaveBeenCalledTimes(5);
		expect(warn).toHaveBeenCalled();
		warn.mockRestore();
	});
});

describe('googlesheets saved rows follow the sheet', () => {
	const spreadsheetId = 's1';
	const tab = { spreadsheetId, sheetName: 'Tab' };

	// The SDK's own store on SQLite, with rows sealed as in production.
	async function setup() {
		const testDb = createTestDatabase();
		const corsair = createCorsair({
			plugins: [googlesheets({ authType: 'oauth_2', key: 'test-token' })],
			database: testDb.db,
			kek: 'a'.repeat(32),
			encryptDataAtRest: true,
		});
		await setupCorsair(corsair, { silent: true });
		const { sheets } = corsair.googlesheets.api;
		const google = (answer: object) =>
			mockRequest.mockResolvedValueOnce(answer);
		const read = (range: string, values?: string[][], answered = range) => {
			google({ range: `Tab!${answered}`, ...(values && { values }) });
			return sheets.getRows({ ...tab, range: `Tab!${range}` });
		};
		// Row number -> its cells.
		const saved = async () =>
			Object.fromEntries(
				(await corsair.googlesheets.db.rows.list())
					.map((r) => [r.entity_id.split(':').pop(), r.data.values] as const)
					.sort(([a], [b]) => Number(a) - Number(b)),
			);
		return {
			sheets,
			google,
			read,
			saved,
			db: testDb.db,
			rows: corsair.googlesheets.db.rows,
			cleanup: testDb.cleanup,
		};
	}
	const START = [
		['a1', 'b1', 'c1'],
		['a2', 'b2', 'c2'],
		['a3', 'b3', 'c3'],
	];

	beforeEach(() => mockRequest.mockReset());

	it('drops the rows past the last one when a tab got shorter', async () => {
		const { read, saved, cleanup } = await setup();
		await read(
			'A1:ZZ1200',
			Array.from({ length: 1200 }, (_, i) => [`row ${i + 1}`]),
		);
		await read('A1:ZZ1200', [['row 1'], [], ['row 3']]);

		expect(await saved()).toEqual({ 1: ['row 1'], 2: [], 3: ['row 3'] });
		cleanup();
	});

	it('drops the rows after a gap in the saved ones', async () => {
		const { sheets, google, read, saved, cleanup } = await setup();
		await read(
			'A1:ZZ1200',
			Array.from({ length: 1200 }, (_, i) => [`row ${i + 1}`]),
		);
		google({ clearedRange: 'Tab!A2:Z600' });
		await sheets.clearSheet({ ...tab, range: 'Tab!A2:Z600' });
		expect(Object.keys(await saved())).toHaveLength(601);
		google({ clearedRange: 'Tab!A1:Z1200' });
		await sheets.clearSheet(tab);

		expect(await saved()).toEqual({});
		cleanup();
	});

	it('leaves the rows of a tab whose name starts the same', async () => {
		const { sheets, google, saved, cleanup } = await setup();
		for (const sheetName of ['Tab', 'Tab_2', 'Tab 2']) {
			google({ range: `'${sheetName}'!A1:Z1000`, values: [[sheetName]] });
			await sheets.getRows({ spreadsheetId, sheetName });
		}
		google({ clearedRange: 'Tab!A1:Z1000' });
		await sheets.clearSheet(tab);
		expect(Object.keys(await saved())).toHaveLength(1);
		google({ clearedRange: "'Tab 2'!A1:Z1000" });
		await sheets.clearSheet({ spreadsheetId, sheetName: 'Tab 2' });

		expect(await saved()).toEqual({ 1: ['Tab_2'] });
		cleanup();
	});

	it('drops a row saved a second time under its cells, once they are read', async () => {
		const { rows, read, cleanup } = await setup();
		const rowId = 's1_Tab_Tab!A2:C2';
		await rows.upsertByEntityId(rowId, {
			...tab,
			rowId,
			range: 'Tab!A2:C2',
			values: START[1],
		});
		await read('A1:B1000', [['a1', 'b1']]);
		expect(await rows.existsByEntityId(rowId)).toBe(true);
		await read('A1:ZZ1000', START);

		expect(await rows.existsByEntityId(rowId)).toBe(false);
		expect(await rows.count()).toBe(3);
		cleanup();
	});

	it('keeps the cells beside a narrow read when one saved row cannot be read', async () => {
		const { db, read, saved, cleanup } = await setup();
		await read('A1:ZZ1000', START);
		await db
			.updateTable('corsair_entities')
			.set({ data: { _corsair_enc: 'broken' } })
			.where('entity_id', '=', 's1_Tab_Tab!3:3')
			.execute();
		await read('B1:B3', [['x'], ['y'], ['z']]);

		expect(await saved()).toEqual({
			1: ['a1', 'x', 'c1'],
			2: ['a2', 'y', 'c2'],
			3: ['', 'z'],
		});
		cleanup();
	});

	it.each([
		['past the cleared rows', 601, 'A1:Z501', 100],
		['among the cleared rows', 300, 'A1:Z501', 100],
		['at the end of a tab that is cleared', 601, 'A1:Z1000', 0],
	])(
		'clears the others when a saved row %s cannot be read',
		async (_, bad, cleared, left) => {
			const { db, sheets, google, read, rows, cleanup } = await setup();
			await read(
				'A1:ZZ1000',
				Array.from({ length: 601 }, (_, i) => [`row ${i + 1}`]),
			);
			await db
				.updateTable('corsair_entities')
				.set({ data: { _corsair_enc: 'broken' } })
				.where('entity_id', '=', `s1_Tab_Tab!${bad}:${bad}`)
				.execute();
			google({ clearedRange: `Tab!${cleared}` });
			await sheets.clearSheet({ ...tab, range: `Tab!${cleared}` });

			expect(await rows.count()).toBe(left);
			cleanup();
		},
	);

	it('drops every row of a tab that is empty now', async () => {
		const { sheets, google, read, saved, cleanup } = await setup();
		await read('A1:ZZ1000', START);
		google({});
		await sheets.getRows(tab);
		expect(Object.keys(await saved())).toHaveLength(3);
		await read('A1:ZZ1000', undefined, 'A1:Z1000');

		expect(await saved()).toEqual({});
		cleanup();
	});

	it('drops rows and columns that no longer exist, which Google leaves out of its range', async () => {
		const { read, saved, cleanup } = await setup();
		await read('A1:ZZ1000', START);
		await read(
			'A1:ZZ1000',
			START.slice(0, 1).map((r) => r.slice(0, 2)),
			'A1:B1',
		);

		expect(await saved()).toEqual({ 1: ['a1', 'b1'] });
		cleanup();
	});

	it('changes only the cells a narrow read covers', async () => {
		const { read, saved, cleanup } = await setup();
		await read('A1:ZZ1000', START);
		await read('B2:B3', [['new']]);

		expect(await saved()).toEqual({
			1: ['a1', 'b1', 'c1'],
			2: ['a2', 'new', 'c2'],
			3: ['a3', '', 'c3'],
		});
		await read('C5:C5', [['far']]);
		expect((await saved())[5]).toEqual(['', '', 'far']);
		cleanup();
	});

	it.each([
		['the whole tab', {}, 'A1:Z1000', {}],
		[
			'the rows under the header',
			{ range: 'Tab!A2:Z' },
			'A2:Z1000',
			{ 1: START[0] },
		],
		[
			'one column',
			{ range: 'Tab!C:C' },
			'C1:C1000',
			{ 1: ['a1', 'b1'], 2: ['a2', 'b2'], 3: ['a3', 'b3'] },
		],
	])(
		'clearSheet of %s clears the same cells here',
		async (_, input, cleared, left) => {
			const { sheets, google, read, saved, cleanup } = await setup();
			await read('A1:ZZ1000', START);
			google({ spreadsheetId, clearedRange: `Tab!${cleared}` });
			await sheets.clearSheet({ ...tab, ...input });

			expect(await saved()).toEqual(left);
			cleanup();
		},
	);

	it('updateRow changes the cells it wrote and leaves the ones it skipped', async () => {
		const { sheets, google, read, saved, cleanup } = await setup();
		await read('A1:ZZ1000', START);
		google({ spreadsheetId, updatedRange: 'Tab!A2:B2', updatedRows: 1 });
		await sheets.updateRow({ ...tab, rowIndex: 2, values: ['new', null] });
		google({ spreadsheetId, updatedRange: 'Tab!C3', updatedRows: 1 });
		await sheets.updateRow({ ...tab, range: 'Tab!C3', values: ['end'] });

		expect(await saved()).toEqual({
			1: ['a1', 'b1', 'c1'],
			2: ['new', 'b2', 'c2'],
			3: ['a3', 'b3', 'end'],
		});
		cleanup();
	});

	it('saves a row added to a table that starts at column B under its own columns', async () => {
		const { sheets, google, saved, cleanup } = await setup();
		google({ updates: { updatedRange: 'Tab!B4:D4' } });
		await sheets.appendRow({ ...tab, values: [null, 'c4', 'd4'] });

		expect(await saved()).toEqual({ 4: ['', '', 'c4', 'd4'] });
		cleanup();
	});

	it('keeps one record per row through an append, a keyed update and a read', async () => {
		const { sheets, google, read, saved, cleanup } = await setup();
		await read('A1:ZZ1000', START);
		google({ updates: { updatedRange: 'Tab!A4:C4' } });
		await sheets.appendRow({ ...tab, values: ['a4', 'b4', 'c4'] });
		google({ values: [['a1'], ['a2'], ['a3'], ['a4']] });
		google({ updatedRange: 'Tab!A4:B4' });
		await sheets.appendOrUpdateRow({
			...tab,
			keyValue: 'a4',
			values: ['a4', 'x'],
		});
		google({ values: [['a1']] });
		google({ updates: { updatedRange: 'Tab!A5' } });
		await sheets.appendOrUpdateRow({ ...tab, keyValue: 'a5', values: ['a5'] });

		const now = {
			1: START[0],
			2: START[1],
			3: START[2],
			4: ['a4', 'x', 'c4'],
			5: ['a5'],
		};
		expect(await saved()).toEqual(now);
		await read('A1:ZZ1000', Object.values(now) as string[][]);
		expect(await saved()).toEqual(now);
		cleanup();
	});
});

describe('areaOf', () => {
	it.each([
		["'My Tab'!A5:Z9", ['My Tab', 5, 9, 0, 25]],
		["'Bob''s!'!$AA$2", ["Bob's!", 2, 2, 26, 26]],
		['Tab!A:C', ['Tab', 1, Infinity, 0, 2]],
		['Tab!3:3', ['Tab', 3, 3, 0, Infinity]],
		['Tab!B2:D', ['Tab', 2, Infinity, 1, 3]],
		['Q1', ['Sheet1', 1, 1, 16, 16]],
	])('reads %s', (range, [sheetName, firstRow, lastRow, firstCol, lastCol]) => {
		expect(areaOf(range, 'Sheet1')).toEqual({
			sheetName,
			firstRow,
			lastRow,
			firstCol,
			lastCol,
		});
	});

	it.each(['Sheet1', 'Budget', 'Tab!Budget', ''])(
		'knows no cells for %s',
		(range) => {
			expect(areaOf(range, 'Sheet1')).toBeUndefined();
		},
	);
});
