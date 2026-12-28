import { request } from 'corsair/http';
import { appendRow, getRows } from './endpoints/sheets';
import { GoogleSheetsEndpointOutputSchemas } from './endpoints/types';
import type { GoogleSheetsContext } from './index';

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
			'sheet-1_Sheet1_Sheet1!A101:Z101',
			expect.objectContaining({
				spreadsheetId: 'sheet-1',
				sheetName: 'Sheet1',
				range: 'Sheet1!A101:Z101',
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
			'sheet-1_Expenses_Expenses!A101:C101',
			expect.objectContaining({
				sheetName: 'Expenses',
				range: 'Expenses!A101:C101',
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
			"sheet-1_Sales!West_'Sales!West'!A101:C101",
			expect.objectContaining({ sheetName: 'Sales!West' }),
		);

		rows.upsertByEntityId.mockClear();
		mockRequest.mockResolvedValue({
			spreadsheetId: 'sheet-1',
			updates: { updatedRange: "'Bob''s Data'!A101:C101" },
		});
		await appendRow(ctx, { spreadsheetId: 'sheet-1', values: ['b'] });
		expect(rows.upsertByEntityId).toHaveBeenCalledWith(
			"sheet-1_Bob's Data_'Bob''s Data'!A101:C101",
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

describe('googlesheets sheets.getRows saving', () => {
	// The one part of the entity store getRows uses, with the calls counted.
	const makeRowStore = () => {
		const saved = new Map<string, Record<string, unknown>>();
		let writing = 0;
		const store = {
			mostAtOnce: 0,
			saved,
			findManyByEntityIds: jest.fn(async (ids: string[]) =>
				ids.flatMap((id) =>
					saved.has(id) ? [{ entity_id: id, data: saved.get(id) }] : [],
				),
			),
			upsertByEntityId: jest.fn(
				async (id: string, data: Record<string, unknown>) => {
					store.mostAtOnce = Math.max(store.mostAtOnce, ++writing);
					await new Promise((resolve) => setImmediate(resolve));
					saved.set(id, data);
					writing--;
				},
			),
			deleteByEntityId: jest.fn(async () => true),
		};
		return store;
	};
	const tab = (n: number) =>
		Array.from({ length: n }, (_, i) => [`row ${i + 1}`, String(i)]);
	const read = (rows: ReturnType<typeof makeRowStore>, values: unknown) => {
		mockRequest.mockResolvedValueOnce({ values });
		return getRows(makeCtx({ rows }), {
			spreadsheetId: 's1',
			sheetName: 'Tab',
			range: "'Tab'!A1:ZZ1000",
		});
	};

	beforeEach(() => mockRequest.mockReset());

	it('saves every row of a 1,000-row tab, five at a time', async () => {
		const rows = makeRowStore();
		await read(rows, tab(1000));

		expect(rows.saved.size).toBe(1000);
		expect(rows.saved.get('s1_Tab_Tab!1000:1000')).toMatchObject({
			spreadsheetId: 's1',
			sheetName: 'Tab',
			range: 'Tab!1000:1000',
			values: ['row 1000', '999'],
		});
		expect(rows.findManyByEntityIds).toHaveBeenCalledTimes(2);
		expect(rows.mostAtOnce).toBe(5);
	});

	it('writes only the row that changed when the tab is read again', async () => {
		const rows = makeRowStore();
		await read(rows, tab(1000));
		rows.upsertByEntityId.mockClear();

		await read(
			rows,
			tab(1000).map((r, i) => (i === 2 ? ['edited', '2'] : r)),
		);

		expect(rows.upsertByEntityId.mock.calls).toEqual([
			['s1_Tab_Tab!3:3', expect.objectContaining({ values: ['edited', '2'] })],
		]);
	});

	it('still returns the rows when they cannot be saved', async () => {
		const warn = jest
			.spyOn(console, 'warn')
			.mockImplementation(() => undefined);
		const rows = makeRowStore();
		rows.findManyByEntityIds.mockRejectedValueOnce(new Error('db down'));

		await expect(read(rows, tab(2))).resolves.toEqual({ values: tab(2) });
		expect(warn).toHaveBeenCalled();
		warn.mockRestore();
	});
});
