import { request } from 'corsair/http';
import { errorHandlers } from '../error-handlers';
import { googlesheets } from '../index';
import {
	GoogleSheetsEndpointInputSchemas,
	GoogleSheetsEndpointOutputSchemas,
} from './types';
import { append, batchGet, batchUpdate, clear, get, update } from './values';

jest.mock('corsair/http', () => {
	const original = jest.requireActual('corsair/http');
	return {
		...original,
		request: jest.fn(),
	};
});

const mockRequest = request as jest.Mock;

const BASE = 'https://sheets.googleapis.com/v4';
const ID = 'sheet-123';

// The test doubles record what a handler sent; `unknown` marks values the test only compares.
function ctx() {
	const logged: unknown[] = [];
	return {
		logged,
		// The handlers read key, $getAccountId and the event table only.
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
	const [config, options] = mockRequest.mock.calls.at(-1)!;
	return {
		base: config.BASE,
		method: options.method,
		url: options.url as string,
		query: options.query,
		body: options.body,
	};
}

const rows = [
	['name', 'score', 'total'],
	['Ada', 3, '=B2*2'],
	['Zoë', 5, null],
];

beforeEach(() => {
	mockRequest.mockReset();
});

describe('values.update', () => {
	it('writes every row in one PUT, with formulas read as typed', async () => {
		mockRequest.mockResolvedValueOnce({
			spreadsheetId: ID,
			updatedRange: 'Scores!A1:C3',
			updatedRows: 3,
			updatedCells: 8,
		});
		const { ctx: c } = ctx();

		const result = await update(c, {
			spreadsheetId: ID,
			range: 'Scores!A1',
			values: rows,
		});

		expect(mockRequest).toHaveBeenCalledTimes(1);
		expect(lastCall()).toEqual({
			base: BASE,
			method: 'PUT',
			url: `/spreadsheets/${ID}/values/Scores!A1`,
			query: {
				valueInputOption: 'USER_ENTERED',
				includeValuesInResponse: undefined,
			},
			body: { range: 'Scores!A1', majorDimension: 'ROWS', values: rows },
		});
		expect(result.updatedRows).toBe(3);
		expect(
			GoogleSheetsEndpointOutputSchemas.valuesUpdate.safeParse(result).success,
		).toBe(true);
	});

	it('encodes a quoted tab name so it stays one path segment', async () => {
		mockRequest.mockResolvedValueOnce({});
		const { ctx: c } = ctx();

		await update(c, {
			spreadsheetId: ID,
			range: "'Q3 Plan #2'!A1:B2",
			values: [['a', 'b']],
			valueInputOption: 'RAW',
		});

		expect(lastCall().url).toBe(
			`/spreadsheets/${ID}/values/${encodeURIComponent("'Q3 Plan #2'!A1:B2")}`,
		);
		expect(lastCall().url).not.toContain('#');
		expect(lastCall().query).toMatchObject({ valueInputOption: 'RAW' });
	});

	it('logs the row count, not the cells', async () => {
		mockRequest.mockResolvedValueOnce({});
		const { ctx: c, logged } = ctx();

		await update(c, {
			spreadsheetId: ID,
			range: 'Scores!A1',
			values: [['salary', 250000]],
		});

		expect(logged).toHaveLength(1);
		expect(JSON.stringify(logged)).toContain('"rows":1');
		expect(JSON.stringify(logged)).not.toContain('250000');
	});

	it('counts rows by majorDimension: COLUMNS holds a column per inner array', async () => {
		mockRequest.mockResolvedValue({});
		const { ctx: c, logged } = ctx();

		await update(c, {
			spreadsheetId: ID,
			range: 'Scores!A1',
			majorDimension: 'COLUMNS',
			values: [
				[1, 2, 3],
				[4, 5, 6],
			],
		});
		await batchUpdate(c, {
			spreadsheetId: ID,
			data: [
				{ range: 'A1', majorDimension: 'COLUMNS', values: [[1, 2, 3]] },
				{ range: 'D1', values: [[1], [2]] },
			],
		});

		expect(JSON.stringify(logged[0])).toContain('"rows":3');
		expect(JSON.stringify(logged[1])).toContain('"rows":5');
		mockRequest.mockReset();
	});

	it('takes rows of cells, not a single row', () => {
		const schema = GoogleSheetsEndpointInputSchemas.valuesUpdate;
		expect(
			schema.safeParse({ spreadsheetId: ID, range: 'A1', values: rows })
				.success,
		).toBe(true);
		expect(
			schema.safeParse({ spreadsheetId: ID, range: 'A1', values: ['a', 'b'] })
				.success,
		).toBe(false);
		expect(
			schema.safeParse({ spreadsheetId: ID, range: 'A1', values: [] }).success,
		).toBe(false);
	});
});

describe('values.append', () => {
	it('adds the rows after the table in one POST', async () => {
		mockRequest.mockResolvedValueOnce({
			spreadsheetId: ID,
			tableRange: 'Scores!A1:C3',
			updates: { updatedRange: 'Scores!A4:C6', updatedRows: 3 },
		});
		const { ctx: c } = ctx();

		const result = await append(c, {
			spreadsheetId: ID,
			range: 'Scores',
			values: rows,
		});

		expect(lastCall()).toEqual({
			base: BASE,
			method: 'POST',
			url: `/spreadsheets/${ID}/values/Scores:append`,
			query: {
				valueInputOption: 'USER_ENTERED',
				insertDataOption: 'INSERT_ROWS',
				includeValuesInResponse: undefined,
			},
			body: { range: 'Scores', majorDimension: 'ROWS', values: rows },
		});
		expect(result.updates?.updatedRows).toBe(3);
	});
});

describe('values.batchUpdate', () => {
	it('writes several ranges in one request', async () => {
		mockRequest.mockResolvedValueOnce({
			spreadsheetId: ID,
			totalUpdatedRows: 4,
			totalUpdatedSheets: 2,
		});
		const { ctx: c } = ctx();

		await batchUpdate(c, {
			spreadsheetId: ID,
			data: [
				{ range: 'Scores!A1', values: rows },
				{ range: 'Summary!A1', values: [['total', '=SUM(Scores!B2:B3)']] },
			],
		});

		expect(mockRequest).toHaveBeenCalledTimes(1);
		expect(lastCall()).toEqual({
			base: BASE,
			method: 'POST',
			url: `/spreadsheets/${ID}/values:batchUpdate`,
			query: undefined,
			body: {
				valueInputOption: 'USER_ENTERED',
				includeValuesInResponse: undefined,
				data: [
					{ range: 'Scores!A1', majorDimension: 'ROWS', values: rows },
					{
						range: 'Summary!A1',
						majorDimension: 'ROWS',
						values: [['total', '=SUM(Scores!B2:B3)']],
					},
				],
			},
		});
	});
});

describe('batch update results', () => {
	it("keep each range's update counts through the output schema", () => {
		const parsed = GoogleSheetsEndpointOutputSchemas.valuesBatchUpdate.parse({
			spreadsheetId: ID,
			totalUpdatedRows: 1,
			responses: [{ updatedRange: 'Sheet1!A1', updatedRows: 1 }],
		});
		expect(parsed.responses).toEqual([
			{ updatedRange: 'Sheet1!A1', updatedRows: 1 },
		]);
	});
});

describe('values.get and values.batchGet', () => {
	it('reads a range', async () => {
		mockRequest.mockResolvedValueOnce({
			range: 'Scores!A1:C3',
			majorDimension: 'ROWS',
			values: [
				['name', 'score'],
				['Ada', '3'],
			],
		});
		const { ctx: c } = ctx();

		const result = await get(c, {
			spreadsheetId: ID,
			range: 'Scores',
			valueRenderOption: 'UNFORMATTED_VALUE',
		});

		expect(lastCall()).toMatchObject({
			method: 'GET',
			url: `/spreadsheets/${ID}/values/Scores`,
			query: { valueRenderOption: 'UNFORMATTED_VALUE' },
		});
		expect(result.values?.[1]).toEqual(['Ada', '3']);
	});

	it('sends each range as its own ranges parameter', async () => {
		mockRequest.mockResolvedValueOnce({ spreadsheetId: ID, valueRanges: [] });
		const { ctx: c } = ctx();

		const result = await batchGet(c, {
			spreadsheetId: ID,
			ranges: ['Scores!A1:C3', 'Summary!A1'],
		});

		expect(lastCall()).toMatchObject({
			method: 'GET',
			url: `/spreadsheets/${ID}/values:batchGet`,
			query: { ranges: ['Scores!A1:C3', 'Summary!A1'] },
		});
		expect(
			GoogleSheetsEndpointOutputSchemas.valuesBatchGet.safeParse(result)
				.success,
		).toBe(true);
	});
});

describe('values.clear', () => {
	it('clears a range', async () => {
		mockRequest.mockResolvedValueOnce({
			spreadsheetId: ID,
			clearedRange: 'Scores!A2:C3',
		});
		const { ctx: c } = ctx();

		const result = await clear(c, { spreadsheetId: ID, range: 'Scores!A2:C3' });

		expect(lastCall()).toMatchObject({
			method: 'POST',
			url: `/spreadsheets/${ID}/values/${encodeURIComponent('Scores!A2:C3')}:clear`,
		});
		expect(result.clearedRange).toBe('Scores!A2:C3');
	});
});

describe('registration', () => {
	it('exposes the range operations with their risk levels', () => {
		const plugin = googlesheets();
		const meta = plugin.endpointMeta as Record<string, { riskLevel: string }>;
		expect(meta['values.get']?.riskLevel).toBe('read');
		expect(meta['values.batchGet']?.riskLevel).toBe('read');
		expect(meta['values.update']?.riskLevel).toBe('write');
		expect(meta['values.append']?.riskLevel).toBe('write');
		expect(meta['values.batchUpdate']?.riskLevel).toBe('write');
		expect(meta['values.clear']?.riskLevel).toBe('destructive');
		const endpoints = plugin.endpoints as unknown as {
			values: Record<string, unknown>;
		};
		expect(Object.keys(endpoints.values).sort()).toEqual([
			'append',
			'batchGet',
			'batchUpdate',
			'clear',
			'get',
			'update',
		]);
	});
});

describe('checks', () => {
	it('refuses bad input before anything reaches Google', async () => {
		mockRequest.mockClear();
		const { ctx: c } = ctx();
		await expect(
			update(c, { spreadsheetId: ID, range: 'A1', values: ['a'] } as never),
		).rejects.toThrow();
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it("passes Google's answer through the output schema", async () => {
		mockRequest.mockResolvedValueOnce({
			spreadsheetId: ID,
			updatedRows: 'two',
		});
		const { ctx: c } = ctx();
		await expect(
			update(c, { spreadsheetId: ID, range: 'A1', values: [['a']] }),
		).rejects.toThrow();
	});

	it('routes a 429 and an auth failure through the plugin with no retry of its own', async () => {
		const tooMany = Object.assign(new Error('rate'), { status: 429 });
		const { ApiError } = jest.requireActual('corsair/http') as {
			ApiError: new (...args: never[]) => Error;
		};
		const api = Object.create(ApiError.prototype) as Error & { status: number };
		api.status = 429;
		expect(errorHandlers.RATE_LIMIT_ERROR.match(api)).toBe(true);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(tooMany)).toBe(false);
		expect(await errorHandlers.RATE_LIMIT_ERROR.handler()).toEqual({
			maxRetries: 0,
		});
		const plugin = googlesheets();
		expect(Object.keys(plugin.errorHandlers ?? {})).toEqual(
			expect.arrayContaining(['RATE_LIMIT_ERROR', 'AUTH_ERROR', 'DEFAULT']),
		);
	});
});
