import { logEventFromContext } from 'corsair/core';
import { makeAuthenticatedSheetsRequest, valuesPath } from '../client';
import type { GoogleSheetsContext, GoogleSheetsEndpoints } from '../index';
import type {
	AppendValuesResponse,
	SheetProperties,
	UpdateValuesResponse,
	ValueRange,
} from '../types';
import type { GoogleSheetsEndpointOutputs, ListSheetsResponse } from './types';

// A1-notation ranges carry the sheet in a `Sheet!...` (or `'My Sheet'!...`)
// prefix. The stored row must name the sheet the API actually wrote to, which
// can differ from input.sheetName when the caller passes an explicit range.
// Quoted names may contain `!` and escape `'` as `''`, so the separator is
// located after the closing quote instead of splitting at the first `!`.
function sheetNameFromRange(
	range: string | undefined,
	fallback: string,
): string {
	if (range) {
		if (range.startsWith("'")) {
			let name = '';
			let i = 1;
			while (i < range.length) {
				const ch = range[i];
				if (ch === "'") {
					if (range[i + 1] === "'") {
						name += "'";
						i += 2;
						continue;
					}
					if (range[i + 1] === '!') return name;
					break;
				}
				name += ch;
				i++;
			}
		} else {
			const bang = range.indexOf('!');
			if (bang > 0) return range.slice(0, bang);
		}
	}
	return fallback;
}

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
			// updates.updatedRange is the only identifier of the appended row.
			// The request range is the table search area, not the row — using
			// it as the rowId would make repeat appends overwrite each other,
			// so persistence is skipped when the API omits it.
			const updatedRange = result.updates?.updatedRange;
			if (!updatedRange) {
				console.warn(
					'Sheets append returned no updatedRange; skipping row persistence.',
				);
			} else {
				const sheetName = sheetNameFromRange(
					updatedRange,
					input.sheetName || 'Sheet1',
				);
				const rowId = `${input.spreadsheetId}_${sheetName}_${updatedRange}`;
				await ctx.db.rows.upsertByEntityId(rowId, {
					rowId,
					spreadsheetId: input.spreadsheetId,
					sheetName,
					range: updatedRange,
					values: input.values,
					createdAt: new Date(),
				});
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
					const updatedRange = result.updatedRange || updateRange;
					const rowId = `${input.spreadsheetId}_${sheetName}_${updatedRange}`;
					await ctx.db.rows.upsertByEntityId(rowId, {
						rowId,
						spreadsheetId: input.spreadsheetId,
						sheetName,
						range: updatedRange,
						values: input.values,
						createdAt: new Date(),
					});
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

			if (ctx.db.rows) {
				try {
					const updatedRange = result.updates?.updatedRange || updateRange;
					const rowId = `${input.spreadsheetId}_${sheetName}_${updatedRange}`;
					await ctx.db.rows.upsertByEntityId(rowId, {
						rowId,
						spreadsheetId: input.spreadsheetId,
						sheetName,
						range: updatedRange,
						values: input.values,
						createdAt: new Date(),
					});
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

const LOOKUP_BATCH = 500;
const SAVES_AT_ONCE = 5;

// Saving one row takes a few database round trips, so a 1,000-row tab saved one
// row after another took up to 24 seconds. Every row still goes through the
// store, which leaves an unchanged one alone, seals it when encryption was
// turned on later, and replaces one it cannot read.
async function saveRows(
	rows: GoogleSheetsContext['db']['rows'],
	spreadsheetId: string,
	sheetName: string,
	firstRow: number,
	values: NonNullable<ValueRange['values']>,
): Promise<void> {
	const records = values.flatMap((rowValues, i) => {
		if (!rowValues) return [];
		const range = `${sheetName}!${firstRow + i}:${firstRow + i}`;
		return {
			rowId: `${spreadsheetId}_${sheetName}_${range}`,
			spreadsheetId,
			sheetName,
			range,
			values: rowValues,
		};
	});

	for (let i = 0; i < records.length; i += LOOKUP_BATCH) {
		const batch = records.slice(i, i + LOOKUP_BATCH);
		// Only a hint, so one unreadable row must not stop the batch.
		const found = await rows
			.findManyByEntityIds(batch.map((r) => r.rowId))
			.catch(() => []);
		const saved = new Map(found.map((r) => [r.entity_id, r.data]));
		for (let j = 0; j < batch.length; j += SAVES_AT_ONCE) {
			const saves = await Promise.allSettled(
				batch.slice(j, j + SAVES_AT_ONCE).map((r) => {
					const old = saved.get(r.rowId);
					// A new time would make the same cells look changed.
					const same = JSON.stringify(old?.values) === JSON.stringify(r.values);
					return rows.upsertByEntityId(r.rowId, {
						...r,
						createdAt: (same && old?.createdAt) || new Date(),
					});
				}),
			);
			const failed = saves.find((save) => save.status === 'rejected');
			if (failed) throw failed.reason;
		}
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

	if (result.values && ctx.db.rows) {
		try {
			// Google answers with the tab and the cells it read, such as 'My Tab'!A5:Z9.
			const read = result.range ?? range;
			await saveRows(
				ctx.db.rows,
				input.spreadsheetId,
				sheetNameFromRange(read, input.sheetName || 'Sheet1'),
				Number(/!\$?[A-Z]+\$?(\d+)[^!]*$/.exec(read)?.[1] ?? 1),
				result.values,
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

	if (result.responses && result.responses.length > 0 && ctx.db.rows) {
		try {
			const response = result.responses[0];
			if (response) {
				const updatedRange = response.updatedRange || range;
				const sheetName = input.sheetName || 'Sheet1';
				const rowId = `${input.spreadsheetId}_${sheetName}_${updatedRange}`;
				await ctx.db.rows.upsertByEntityId(rowId, {
					rowId,
					spreadsheetId: input.spreadsheetId,
					sheetName,
					range: updatedRange,
					values: input.values,
					createdAt: new Date(),
				});
			}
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
			const sheetName = input.sheetName || 'Sheet1';
			const clearedRange = result.clearedRange;
			const rowId = `${input.spreadsheetId}_${sheetName}_${clearedRange}`;
			await ctx.db.rows.deleteByEntityId(rowId);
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
