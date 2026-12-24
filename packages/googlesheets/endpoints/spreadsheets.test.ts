import { request } from 'corsair/http';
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

// The handlers read key, $getAccountId, db and the event table only.
function ctx() {
	const logged: unknown[] = [];
	return {
		logged,
		ctx: {
			key: 'test-token',
			$getAccountId: async () => 'account-1',
			db: {},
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

	it('accepts formatting requests and refuses deletes and multi-key requests', () => {
		const schema = GoogleSheetsEndpointInputSchemas.spreadsheetsBatchUpdate;

		expect(schema.safeParse({ spreadsheetId: ID, requests }).success).toBe(
			true,
		);
		expect(
			schema.safeParse({
				spreadsheetId: ID,
				requests: [{ deleteSheet: { sheetId: 0 } }],
			}).success,
		).toBe(false);
		expect(
			schema.safeParse({
				spreadsheetId: ID,
				requests: [{ repeatCell: {}, mergeCells: {} }],
			}).success,
		).toBe(false);
		expect(schema.safeParse({ spreadsheetId: ID, requests: [] }).success).toBe(
			false,
		);
	});
});
