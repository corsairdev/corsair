import { request } from 'corsair/http';
import { deleteSheet } from './sheets';
import { batchUpdate, create } from './spreadsheets';
import { GoogleSheetsEndpointInputSchemas } from './types';

jest.mock('corsair/http', () => {
	const original = jest.requireActual('corsair/http');
	return {
		...original,
		request: jest.fn(),
	};
});

const mockRequest = request as jest.Mock;

const ID = 'sheet-123';

// The handlers read key, $getAccountId, db and the event table only. A real context needs
// a database and the whole plugin wiring, so this double is cast with `as never`, and the
// rows it records are `unknown` because the tests only stringify or compare them.
function ctx() {
	const logged: unknown[] = [];
	const savedSheets: unknown[] = [];
	const deletedSheets: string[] = [];
	return {
		logged,
		savedSheets,
		deletedSheets,
		ctx: {
			key: 'test-token',
			$getAccountId: async () => 'account-1',
			db: {
				sheets: {
					upsertByEntityId: async (id: string, row: unknown) => {
						savedSheets.push({ id, row });
					},
					deleteByEntityId: async (id: string) => {
						deletedSheets.push(id);
					},
				},
			},
			database: {
				db: {
					insertInto: () => ({
						values: (row: unknown) => {
							logged.push(row);
							return { execute: async () => undefined };
						},
					}),
				},
			},
		} as never,
	};
}

function lastCall() {
	const [, options] = mockRequest.mock.calls.at(-1)!;
	return {
		method: options.method,
		url: options.url as string,
		body: options.body,
	};
}

beforeEach(() => {
	mockRequest.mockReset();
});

describe('spreadsheets.create', () => {
	it('sends the requested tabs, so the sheet is not left with only Sheet1', async () => {
		mockRequest.mockResolvedValueOnce({ spreadsheetId: ID });
		const { ctx: c } = ctx();
		const sheets = [
			{ properties: { title: 'Partners' } },
			{ properties: { title: 'Notes', index: 1 } },
		];

		await create(c, { properties: { title: 'Tracker' }, sheets });

		expect(lastCall()).toEqual({
			method: 'POST',
			url: '/spreadsheets',
			body: { properties: { title: 'Tracker' }, sheets },
		});
	});

	it('saves a sheet record per tab and logs the tab count, not the titles', async () => {
		mockRequest.mockResolvedValueOnce({
			spreadsheetId: ID,
			sheets: [
				{ properties: { sheetId: 0, title: 'Payroll', index: 0 } },
				{ properties: { sheetId: 7, title: 'Notes', index: 1 } },
			],
		});
		const { ctx: c, logged, savedSheets } = ctx();

		const result = await create(c, {
			properties: { title: 'Tracker' },
			sheets: [
				{ properties: { title: 'Payroll' } },
				{ properties: { title: 'Notes' } },
			],
		});

		expect(savedSheets).toEqual([
			{
				id: `${ID}:0`,
				row: expect.objectContaining({
					sheetId: '0',
					title: 'Payroll',
					index: 0,
				}),
			},
			{
				id: `${ID}:7`,
				row: expect.objectContaining({
					sheetId: '7',
					title: 'Notes',
					index: 1,
				}),
			},
		]);
		expect(result.sheets).toHaveLength(2);
		expect(JSON.stringify(logged)).not.toContain('Payroll');
	});

	it('omits sheets when none are asked for', async () => {
		mockRequest.mockResolvedValueOnce({ spreadsheetId: ID });
		const { ctx: c } = ctx();

		await create(c, { properties: { title: 'Tracker' } });

		expect(lastCall().body).toEqual({ properties: { title: 'Tracker' } });
	});
});

describe('spreadsheets.batchUpdate', () => {
	const requests = [
		{
			repeatCell: {
				range: { sheetId: 0, startRowIndex: 0, endRowIndex: 1 },
				cell: { userEnteredFormat: { textFormat: { bold: true } } },
				fields: 'userEnteredFormat.textFormat.bold',
			},
		},
		{
			updateDimensionProperties: {
				range: { sheetId: 0, dimension: 'COLUMNS', startIndex: 2, endIndex: 3 },
				properties: { pixelSize: 480 },
				fields: 'pixelSize',
			},
		},
	];

	it('POSTs every request to :batchUpdate in one call', async () => {
		mockRequest.mockResolvedValueOnce({ spreadsheetId: ID, replies: [{}, {}] });
		const { ctx: c } = ctx();

		const result = await batchUpdate(c, { spreadsheetId: ID, requests });

		expect(mockRequest).toHaveBeenCalledTimes(1);
		expect(lastCall()).toEqual({
			method: 'POST',
			url: `/spreadsheets/${ID}:batchUpdate`,
			body: { requests },
		});
		expect(result.replies).toHaveLength(2);
	});

	it('logs the request kinds, not their contents', async () => {
		mockRequest.mockResolvedValueOnce({ spreadsheetId: ID });
		const { ctx: c, logged } = ctx();

		await batchUpdate(c, { spreadsheetId: ID, requests });

		expect(logged).toHaveLength(1);
		const text = JSON.stringify(logged);
		expect(text).toContain('repeatCell');
		expect(text).toContain('updateDimensionProperties');
		expect(text).not.toContain('pixelSize');
	});

	it.each([
		['a delete', { deleteSheet: { sheetId: 0 } }],
		[
			'a merge',
			{ mergeCells: { range: { sheetId: 0 }, mergeType: 'MERGE_ALL' } },
		],
		[
			'a value clear through updateCells',
			{ updateCells: { range: { sheetId: 0 }, fields: 'userEnteredValue' } },
		],
		[
			'a value clear through repeatCell',
			{
				repeatCell: {
					range: { sheetId: 0 },
					cell: {},
					fields: 'userEnteredFormat,userEnteredValue',
				},
			},
		],
		[
			'a repeatCell with every field',
			{ repeatCell: { range: { sheetId: 0 }, cell: {}, fields: '*' } },
		],
		[
			'a grid shrink',
			{
				updateSheetProperties: {
					properties: { sheetId: 0, gridProperties: { rowCount: 1 } },
					fields: 'gridProperties.rowCount',
				},
			},
		],
		[
			'a tab rename, which sheet records would miss',
			{
				updateSheetProperties: {
					properties: { sheetId: 0, title: 'x' },
					fields: 'title',
				},
			},
		],
		['two kinds in one request', { repeatCell: {}, updateBorders: {} }],
	])('refuses %s before anything reaches Google', async (_name, req) => {
		const { ctx: c } = ctx();

		await expect(
			batchUpdate(c, { spreadsheetId: ID, requests: [req] } as never),
		).rejects.toThrow();
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('takes formatting masks, frozen rows and grouped field syntax', async () => {
		mockRequest.mockResolvedValueOnce({ spreadsheetId: ID });
		const { ctx: c } = ctx();

		await batchUpdate(c, {
			spreadsheetId: ID,
			requests: [
				{
					repeatCell: {
						range: { sheetId: 0 },
						cell: { userEnteredFormat: { wrapStrategy: 'WRAP' } },
						fields: 'userEnteredFormat(wrapStrategy,backgroundColor)',
					},
				},
				{
					updateSheetProperties: {
						properties: { sheetId: 0, gridProperties: { frozenRowCount: 1 } },
						fields: 'gridProperties.frozenRowCount,tabColor',
					},
				},
			],
		});

		expect(mockRequest).toHaveBeenCalledTimes(1);
	});

	it('refuses an empty batch', () => {
		expect(
			GoogleSheetsEndpointInputSchemas.spreadsheetsBatchUpdate.safeParse({
				spreadsheetId: ID,
				requests: [],
			}).success,
		).toBe(false);
	});
});

describe('sheet records', () => {
	it('keys a tab by its spreadsheet, so two first tabs (sheetId 0) do not collide', async () => {
		mockRequest.mockResolvedValue({
			spreadsheetId: 'a',
			sheets: [{ properties: { sheetId: 0, title: 'A' } }],
		});
		const { ctx: c, savedSheets } = ctx();

		await create(c, { properties: { title: 'A' } });
		mockRequest.mockResolvedValue({
			spreadsheetId: 'b',
			sheets: [{ properties: { sheetId: 0, title: 'B' } }],
		});
		await create(c, { properties: { title: 'B' } });

		expect(savedSheets.map((saved) => (saved as { id: string }).id)).toEqual([
			'a:0',
			'b:0',
		]);
	});

	it('deleteSheet removes the record under the new key and the old bare one', async () => {
		mockRequest.mockResolvedValueOnce({ spreadsheetId: ID });
		const { ctx: c, deletedSheets } = ctx();

		await deleteSheet(c, { spreadsheetId: ID, sheetId: 7 });

		expect(deletedSheets).toEqual([`${ID}:7`, '7']);
	});
});
