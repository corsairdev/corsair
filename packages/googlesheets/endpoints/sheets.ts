import { logEventFromContext } from 'corsair/core';
import { makeAuthenticatedSheetsRequest, valuesPath } from '../client';
import type { GoogleSheetsEndpoints } from '../index';
import type {
	AppendValuesResponse,
	SheetProperties,
	UpdateValuesResponse,
	ValueRange,
} from '../types';
import {
	areaOf,
	areaRead,
	saveArea,
	saveNewRow,
	saveWrittenCells,
} from './saved-rows';
import type { GoogleSheetsEndpointOutputs, ListSheetsResponse } from './types';

// With no `!` after it, a tab name such as Q1 reads as a cell of the first tab
// unless it is quoted. A name the caller already quoted stays as it is.
const quotedTab = (name: string) =>
	/^'.+'$/.test(name) ? name : `'${name.replace(/'/g, "''")}'`;

// Google makes a sheetId unique within its spreadsheet only (every first tab is 0), so a
// sheet record is keyed by both.
export const sheetRecordId = (
	spreadsheetId: string,
	sheetId: number | string,
) => `${spreadsheetId}:${sheetId}`;

export const appendRow: GoogleSheetsEndpoints['sheetsAppendRow'] = async (
	ctx,
	input,
) => {
	const range = input.range || `${input.sheetName || 'Sheet1'}!A:Z`;
	const values = input.values ? [input.values] : [];

	const result = await makeAuthenticatedSheetsRequest<
		GoogleSheetsEndpointOutputs['sheetsAppendRow']
	>(valuesPath(input.spreadsheetId, range, ':append'), ctx, {
		method: 'POST',
		query: {
			valueInputOption: input.valueInputOption || 'USER_ENTERED',
			insertDataOption: input.insertDataOption || 'INSERT_ROWS',
		},
		body: {
			values,
			majorDimension: 'ROWS',
		},
	});

	if (ctx.db.rows) {
		try {
			// updates.updatedRange is the only thing that says which row was added:
			// the request range is the table search area. Without it nothing is saved.
			const updatedRange = result.updates?.updatedRange;
			if (!updatedRange) {
				console.warn(
					'Sheets append returned no updatedRange; skipping row persistence.',
				);
			} else {
				await saveNewRow(
					ctx.db.rows,
					input.spreadsheetId,
					updatedRange,
					input.sheetName || 'Sheet1',
					input.values ?? [],
				);
			}
		} catch (error) {
			console.warn('Failed to save row to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'googlesheets.sheets.appendRow',
		{ ...input },
		'completed',
	);
	return result;
};

export const appendOrUpdateRow: GoogleSheetsEndpoints['sheetsAppendOrUpdateRow'] =
	async (ctx, input) => {
		const sheetName = input.sheetName || 'Sheet1';
		const keyColumn = input.keyColumn || 'A';
		const keyValue = input.keyValue;

		if (!keyValue) {
			throw new Error('keyValue is required for appendOrUpdateRow');
		}

		const getRange = `${sheetName}!${keyColumn}:${keyColumn}`;
		const existingRows = await makeAuthenticatedSheetsRequest<ValueRange>(
			valuesPath(input.spreadsheetId, getRange),
			ctx,
			{
				method: 'GET',
			},
		);

		let rowIndex = -1;
		if (existingRows.values) {
			for (let i = 0; i < existingRows.values.length; i++) {
				if (existingRows.values[i]?.[0] === String(keyValue)) {
					rowIndex = i;
					break;
				}
			}
		}

		const values = input.values ? [input.values] : [];
		const updateRange =
			rowIndex >= 0
				? `${sheetName}!${rowIndex + 1}:${rowIndex + 1}`
				: `${sheetName}!A:Z`;

		if (rowIndex >= 0) {
			const result = await makeAuthenticatedSheetsRequest<UpdateValuesResponse>(
				valuesPath(input.spreadsheetId, updateRange),
				ctx,
				{
					method: 'PUT',
					query: {
						valueInputOption: input.valueInputOption || 'USER_ENTERED',
					},
					body: {
						values,
						majorDimension: 'ROWS',
					},
				},
			);

			if (ctx.db.rows) {
				try {
					await saveWrittenCells(
						ctx.db.rows,
						input.spreadsheetId,
						result.updatedRange || updateRange,
						sheetName,
						input.values ?? [],
					);
				} catch (error) {
					console.warn('Failed to update row in database:', error);
				}
			}

			await logEventFromContext(
				ctx,
				'googlesheets.sheets.appendOrUpdateRow',
				{ ...input, action: 'update' },
				'completed',
			);
			return result;
		} else {
			const result = await makeAuthenticatedSheetsRequest<AppendValuesResponse>(
				valuesPath(input.spreadsheetId, updateRange, ':append'),
				ctx,
				{
					method: 'POST',
					query: {
						valueInputOption: input.valueInputOption || 'USER_ENTERED',
						insertDataOption: input.insertDataOption || 'INSERT_ROWS',
					},
					body: {
						values,
						majorDimension: 'ROWS',
					},
				},
			);

			if (result.updates?.updatedRange && ctx.db.rows) {
				try {
					await saveNewRow(
						ctx.db.rows,
						input.spreadsheetId,
						result.updates.updatedRange,
						sheetName,
						input.values ?? [],
					);
				} catch (error) {
					console.warn('Failed to save row to database:', error);
				}
			}

			await logEventFromContext(
				ctx,
				'googlesheets.sheets.appendOrUpdateRow',
				{ ...input, action: 'append' },
				'completed',
			);
			return result;
		}
	};

async function tabNames(
	ctx: Parameters<GoogleSheetsEndpoints['sheetsGetRows']>[0],
	spreadsheetId: string,
): Promise<string[] | undefined> {
	try {
		const { sheets } = await makeAuthenticatedSheetsRequest<{
			sheets?: { properties?: { title?: string } }[];
		}>(`/spreadsheets/${spreadsheetId}`, ctx, {
			method: 'GET',
			query: { fields: 'sheets.properties.title' },
		});
		return sheets
			?.map((s) => s.properties?.title)
			.filter((t): t is string => Boolean(t));
	} catch {
		return undefined;
	}
}

export const getRows: GoogleSheetsEndpoints['sheetsGetRows'] = async (
	ctx,
	input,
) => {
	const range = input.range || `${input.sheetName || 'Sheet1'}!A:Z`;

	const result = await makeAuthenticatedSheetsRequest<
		GoogleSheetsEndpointOutputs['sheetsGetRows']
	>(valuesPath(input.spreadsheetId, range), ctx, {
		method: 'GET',
		query: {
			valueRenderOption: input.valueRenderOption || 'FORMATTED_VALUE',
			dateTimeRenderOption: input.dateTimeRenderOption || 'FORMATTED_STRING',
		},
	});

	// An empty range comes back with no `values`. With no `range` either, the
	// answer says nothing about the sheet, so no saved row is dropped for it.
	if ((result.range || result.values) && ctx.db.rows) {
		try {
			const area = areaRead(range, result.range, input.sheetName || 'Sheet1');
			if (area)
				await saveArea(
					ctx.db.rows,
					input.spreadsheetId,
					area,
					result.values ?? [],
				);
		} catch (error) {
			console.warn('Failed to save rows to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'googlesheets.sheets.getRows',
		{ ...input },
		'completed',
	);
	// With no tab or range named only one tab was read; the names tell the caller there are others.
	if (input.sheetName || input.range) return result;
	const sheetNames = await tabNames(ctx, input.spreadsheetId);
	return sheetNames ? { ...result, sheetNames } : result;
};

export const updateRow: GoogleSheetsEndpoints['sheetsUpdateRow'] = async (
	ctx,
	input,
) => {
	const range =
		input.range ||
		`${input.sheetName || 'Sheet1'}!${input.rowIndex || 1}:${input.rowIndex || 1}`;
	const values = input.values ? [input.values] : [];

	const result = await makeAuthenticatedSheetsRequest<
		GoogleSheetsEndpointOutputs['sheetsUpdateRow']
	>(valuesPath(input.spreadsheetId, range), ctx, {
		method: 'PUT',
		query: {
			valueInputOption: input.valueInputOption || 'USER_ENTERED',
		},
		body: {
			values,
			majorDimension: 'ROWS',
		},
	});

	if (result.updatedRange && ctx.db.rows) {
		try {
			await saveWrittenCells(
				ctx.db.rows,
				input.spreadsheetId,
				result.updatedRange,
				input.sheetName || 'Sheet1',
				input.values ?? [],
			);
		} catch (error) {
			console.warn('Failed to update row in database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'googlesheets.sheets.updateRow',
		{ ...input },
		'completed',
	);
	return result;
};

export const clearSheet: GoogleSheetsEndpoints['sheetsClearSheet'] = async (
	ctx,
	input,
) => {
	const range = input.range || quotedTab(input.sheetName || 'Sheet1');

	const result = await makeAuthenticatedSheetsRequest<
		GoogleSheetsEndpointOutputs['sheetsClearSheet']
	>(valuesPath(input.spreadsheetId, range, ':clear'), ctx, {
		method: 'POST',
	});

	if (result.clearedRange && ctx.db.rows) {
		try {
			const area = areaOf(result.clearedRange, input.sheetName || 'Sheet1');
			if (area) await saveArea(ctx.db.rows, input.spreadsheetId, area, []);
		} catch (error) {
			console.warn('Failed to delete rows from database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'googlesheets.sheets.clearSheet',
		{ ...input },
		'completed',
	);
	return result;
};

export const createSheet: GoogleSheetsEndpoints['sheetsCreateSheet'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedSheetsRequest<
		GoogleSheetsEndpointOutputs['sheetsCreateSheet']
	>(`/spreadsheets/${input.spreadsheetId}:batchUpdate`, ctx, {
		method: 'POST',
		body: {
			requests: [
				{
					addSheet: {
						properties: {
							title: input.title || 'Sheet1',
						},
					},
				},
			],
		},
	});

	if (result.replies && result.replies.length > 0 && ctx.db.sheets) {
		try {
			const reply = result.replies[0];
			const sheetProperties = reply.addSheet?.properties;
			if (sheetProperties?.sheetId !== undefined) {
				await ctx.db.sheets.upsertByEntityId(
					sheetRecordId(input.spreadsheetId, sheetProperties.sheetId),
					{
						sheetId: String(sheetProperties.sheetId),
						spreadsheetId: input.spreadsheetId,
						title: sheetProperties.title || input.title || 'Sheet1',
						index: sheetProperties.index,
						createdAt: new Date(),
					},
				);
			}
		} catch (error) {
			console.warn('Failed to save sheet to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'googlesheets.sheets.createSheet',
		{ ...input },
		'completed',
	);
	return result;
};

export const deleteSheet: GoogleSheetsEndpoints['sheetsDeleteSheet'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedSheetsRequest<
		GoogleSheetsEndpointOutputs['sheetsDeleteSheet']
	>(`/spreadsheets/${input.spreadsheetId}:batchUpdate`, ctx, {
		method: 'POST',
		body: {
			requests: [
				{
					deleteSheet: {
						sheetId: input.sheetId,
					},
				},
			],
		},
	});

	if (ctx.db.sheets) {
		try {
			await ctx.db.sheets.deleteByEntityId(
				sheetRecordId(input.spreadsheetId, input.sheetId),
			);
			// Records saved before the key named the spreadsheet.
			await ctx.db.sheets.deleteByEntityId(String(input.sheetId));
		} catch (error) {
			console.warn('Failed to delete sheet from database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'googlesheets.sheets.deleteSheet',
		{ ...input },
		'completed',
	);
	return result;
};

export const listSheetsInSpreadsheet: GoogleSheetsEndpoints['sheetsListSheetsInSpreadsheet'] =
	async (ctx, input) => {
		const result = await makeAuthenticatedSheetsRequest<{
			spreadsheetId?: string;
			sheets?: { properties?: SheetProperties }[];
		}>(`/spreadsheets/${input.spreadsheetId}`, ctx, {
			method: 'GET',
			query: {
				fields: 'spreadsheetId,sheets.properties',
			},
		});

		const response: ListSheetsResponse = {
			spreadsheetId: result.spreadsheetId,
			sheets: result.sheets
				?.map((s) => s.properties)
				.filter((p): p is NonNullable<typeof p> => p != null),
		};

		await logEventFromContext(
			ctx,
			'googlesheets.sheets.listSheets',
			{ ...input },
			'completed',
		);
		return response;
	};

export const deleteRowsOrColumns: GoogleSheetsEndpoints['sheetsDeleteRowsOrColumns'] =
	async (ctx, input) => {
		const dimension = input.dimension || 'ROWS';
		const startIndex = input.startIndex || 0;
		const endIndex = input.endIndex || startIndex + 1;

		const result = await makeAuthenticatedSheetsRequest<
			GoogleSheetsEndpointOutputs['sheetsDeleteRowsOrColumns']
		>(`/spreadsheets/${input.spreadsheetId}:batchUpdate`, ctx, {
			method: 'POST',
			body: {
				requests: [
					{
						deleteDimension: {
							range: {
								sheetId: input.sheetId,
								dimension,
								startIndex,
								endIndex,
							},
						},
					},
				],
			},
		});

		if (dimension === 'ROWS' && ctx.db.rows) {
			try {
				const sheetName = `Sheet_${input.sheetId}`;
				for (let i = startIndex; i < endIndex; i++) {
					const rowIndex = i + 1;
					const rowRange = `${sheetName}!${rowIndex}:${rowIndex}`;
					const rowId = `${input.spreadsheetId}_${sheetName}_${rowRange}`;
					await ctx.db.rows.deleteByEntityId(rowId);
				}
			} catch (error) {
				console.warn('Failed to delete rows from database:', error);
			}
		}

		await logEventFromContext(
			ctx,
			'googlesheets.sheets.deleteRowsOrColumns',
			{ ...input },
			'completed',
		);
		return result;
	};
