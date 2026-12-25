import { z } from 'zod';
import type {
	AppendValuesResponse,
	BatchGetValuesResponse,
	BatchUpdateSpreadsheetResponse,
	BatchUpdateValuesResponse,
	ClearValuesResponse,
	SheetProperties,
	Spreadsheet,
	UpdateValuesResponse,
	ValueRange,
} from '../types';

const SpreadsheetsCreateInputSchema = z.object({
	properties: z
		.object({
			title: z.string().optional(),
			locale: z.string().optional(),
			timeZone: z.string().optional(),
		})
		.optional(),
	// Tabs to create with the spreadsheet; without them Google makes one "Sheet1".
	sheets: z
		.array(
			z.object({
				properties: z.object({
					title: z.string(),
					index: z.number().int().optional(),
				}),
			}),
		)
		.optional(),
});

// One Google Sheets API Request: an object with a single key naming its kind, passed
// through as sent. Only formatting is taken here, so this endpoint stays a `write`:
// - Deletes stay with sheets.deleteSheet / sheets.deleteRowsOrColumns (destructive).
// - A field mask over cell values (userEnteredValue, `*`) clears every cell in the range the
//   request leaves empty, so repeatCell takes userEnteredFormat masks only and updateCells
//   is not taken; values stay with values.update / values.clear.
// - updateSheetProperties may not shrink the grid (rowCount/columnCount drop trailing data)
//   or change the title/index sheet records hold.
// - mergeCells keeps only the top-left value of the range, so it is not taken either.
const FORMAT_REQUEST_KINDS = [
	'repeatCell',
	'updateSheetProperties',
	'updateBorders',
	'updateDimensionProperties',
	'autoResizeDimensions',
	'setBasicFilter',
	'addConditionalFormatRule',
	'setDataValidation',
	'addBanding',
] as const;

const SHEET_PROPERTY_FIELDS = new Set([
	'tabColor',
	'tabColorStyle',
	'hidden',
	'gridProperties.frozenRowCount',
	'gridProperties.frozenColumnCount',
	'gridProperties.hideGridlines',
]);

// Splits a field mask on the commas outside parentheses: "a,b(c,d)" gives ["a", "b(c,d)"].
function fieldMaskParts(mask: string): string[] {
	const parts: string[] = [];
	let depth = 0;
	let current = '';
	for (const char of mask) {
		if (char === '(') depth++;
		if (char === ')') depth--;
		if (char === ',' && depth === 0) {
			parts.push(current.trim());
			current = '';
		} else {
			current += char;
		}
	}
	parts.push(current.trim());
	return parts;
}

const isFormatField = (field: string) =>
	/^userEnteredFormat(\.|\(|$)/.test(field);

const SpreadsheetRequestSchema = z
	// The request bodies are Google's own (CellFormat, ConditionalFormatRule…), dozens of
	// shapes passed through untouched, so only the kind and its field mask are checked.
	.record(z.string(), z.unknown())
	.superRefine((request, check) => {
		const kinds = Object.keys(request);
		const kind = kinds[0];
		if (kinds.length !== 1 || kind === undefined) {
			check.addIssue({
				code: 'custom',
				message:
					'Each request names one kind, e.g. { repeatCell: { … } } or { updateSheetProperties: { … } }.',
			});
			return;
		}
		if (!(FORMAT_REQUEST_KINDS as readonly string[]).includes(kind)) {
			check.addIssue({
				code: 'custom',
				message: `${kind} is not taken here. Allowed: ${FORMAT_REQUEST_KINDS.join(', ')}. Deletes go through sheets.deleteSheet or sheets.deleteRowsOrColumns, cell values through values.update or values.clear.`,
			});
			return;
		}
		const body = request[kind];
		const fields =
			typeof body === 'object' && body !== null && 'fields' in body
				? body.fields
				: undefined;
		if (kind === 'repeatCell') {
			if (
				typeof fields !== 'string' ||
				!fieldMaskParts(fields).every(isFormatField)
			) {
				check.addIssue({
					code: 'custom',
					message:
						'repeatCell.fields must name userEnteredFormat only, e.g. "userEnteredFormat.backgroundColor,userEnteredFormat.wrapStrategy".',
				});
			}
		}
		if (kind === 'updateSheetProperties') {
			if (
				typeof fields !== 'string' ||
				!fieldMaskParts(fields).every((field) =>
					SHEET_PROPERTY_FIELDS.has(field),
				)
			) {
				check.addIssue({
					code: 'custom',
					message: `updateSheetProperties.fields may name only ${[...SHEET_PROPERTY_FIELDS].join(', ')}.`,
				});
			}
		}
	});

const SpreadsheetsBatchUpdateInputSchema = z.object({
	spreadsheetId: z.string(),
	requests: z.array(SpreadsheetRequestSchema).min(1).max(100),
	includeSpreadsheetInResponse: z.boolean().optional(),
});

const SpreadsheetsDeleteInputSchema = z.object({
	spreadsheetId: z.string(),
});

const SheetsAppendRowInputSchema = z.object({
	spreadsheetId: z.string(),
	sheetName: z.string().optional(),
	range: z.string().optional(),
	values: z
		.array(z.union([z.string(), z.number(), z.boolean(), z.null()]))
		.optional(),
	valueInputOption: z.enum(['RAW', 'USER_ENTERED']).optional(),
	insertDataOption: z.enum(['OVERWRITE', 'INSERT_ROWS']).optional(),
});

const SheetsAppendOrUpdateRowInputSchema = z.object({
	spreadsheetId: z.string(),
	sheetName: z.string().optional(),
	keyColumn: z
		.string()
		.describe(
			'Column letter (e.g. "A"), not a header name (e.g. "Company Name")',
		)
		.optional(),
	keyValue: z.union([z.string(), z.number()]).optional(),
	values: z
		.array(z.union([z.string(), z.number(), z.boolean(), z.null()]))
		.optional(),
	valueInputOption: z.enum(['RAW', 'USER_ENTERED']).optional(),
	insertDataOption: z.enum(['OVERWRITE', 'INSERT_ROWS']).optional(),
});

const SheetsGetRowsInputSchema = z.object({
	spreadsheetId: z.string(),
	sheetName: z.string().optional(),
	range: z.string().optional(),
	valueRenderOption: z
		.enum(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA'])
		.optional(),
	dateTimeRenderOption: z
		.enum(['SERIAL_NUMBER', 'FORMATTED_STRING'])
		.optional(),
});

const SheetsUpdateRowInputSchema = z.object({
	spreadsheetId: z.string(),
	sheetName: z.string().optional(),
	range: z.string().optional(),
	rowIndex: z.number().optional(),
	values: z
		.array(z.union([z.string(), z.number(), z.boolean(), z.null()]))
		.optional(),
	valueInputOption: z.enum(['RAW', 'USER_ENTERED']).optional(),
});

const SheetsClearSheetInputSchema = z.object({
	spreadsheetId: z.string(),
	sheetName: z.string().optional(),
	range: z.string().optional(),
});

const SheetsCreateSheetInputSchema = z.object({
	spreadsheetId: z.string(),
	title: z.string().optional(),
});

const SheetsDeleteSheetInputSchema = z.object({
	spreadsheetId: z.string(),
	sheetId: z.number(),
});

const SheetsDeleteRowsOrColumnsInputSchema = z.object({
	spreadsheetId: z.string(),
	sheetId: z.number(),
	dimension: z.enum(['ROWS', 'COLUMNS']).optional(),
	startIndex: z.number().optional(),
	endIndex: z.number().optional(),
});

const SheetsListSheetsInputSchema = z.object({
	spreadsheetId: z.string(),
});

const SpreadsheetsListInputSchema = z.object({
	pageSize: z.number().optional(),
	pageToken: z.string().optional(),
	query: z.string().optional(),
});

// One cell as Sheets takes it. In a write, null leaves the cell as it is and
// "" empties it.
const CellSchema = z.union([z.string(), z.number(), z.boolean(), z.null()]);

const RowsSchema = z
	.array(z.array(CellSchema))
	.min(1)
	.describe(
		'Rows of cells, e.g. [["name","score"],["Ada",3]]. null leaves a cell as it is; "" empties it.',
	);

const RangeSchema = z
	.string()
	.min(1)
	.describe(
		"A1 notation: Sheet1!A1:C10, Sheet1!A:C, or Sheet1 for the whole tab. Quote a tab name with spaces: 'Q3 Plan'!A1.",
	);

const MajorDimensionSchema = z
	.enum(['ROWS', 'COLUMNS'])
	.optional()
	.describe(
		'Whether each inner list is a row (ROWS, the default) or a column.',
	);

const ValueInputOptionSchema = z
	.enum(['RAW', 'USER_ENTERED'])
	.optional()
	.describe(
		'USER_ENTERED (default) reads values as typed into the UI: =SUM(A1:A3) is a formula, 3/4 a date. RAW stores them as given.',
	);

const ValueRenderOptionSchema = z
	.enum(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA'])
	.optional();

const DateTimeRenderOptionSchema = z
	.enum(['SERIAL_NUMBER', 'FORMATTED_STRING'])
	.optional();

const ValuesGetInputSchema = z.object({
	spreadsheetId: z.string(),
	range: RangeSchema,
	majorDimension: MajorDimensionSchema,
	valueRenderOption: ValueRenderOptionSchema,
	dateTimeRenderOption: DateTimeRenderOptionSchema,
});

const ValuesBatchGetInputSchema = z.object({
	spreadsheetId: z.string(),
	ranges: z.array(RangeSchema).min(1),
	majorDimension: MajorDimensionSchema,
	valueRenderOption: ValueRenderOptionSchema,
	dateTimeRenderOption: DateTimeRenderOptionSchema,
});

const ValuesUpdateInputSchema = z.object({
	spreadsheetId: z.string(),
	range: RangeSchema.describe(
		'Where the rows go, in A1 notation: Sheet1!A1 starts there and fills as far as the rows reach.',
	),
	values: RowsSchema,
	majorDimension: MajorDimensionSchema,
	valueInputOption: ValueInputOptionSchema,
	includeValuesInResponse: z.boolean().optional(),
});

const ValuesAppendInputSchema = z.object({
	spreadsheetId: z.string(),
	range: RangeSchema.describe(
		'The table to add to, in A1 notation (Sheet1 or Sheet1!A:C). The rows go after its last row.',
	),
	values: RowsSchema,
	majorDimension: MajorDimensionSchema,
	valueInputOption: ValueInputOptionSchema,
	insertDataOption: z
		.enum(['OVERWRITE', 'INSERT_ROWS'])
		.optional()
		.describe(
			'INSERT_ROWS (default) inserts new rows; OVERWRITE writes over whatever is below the table.',
		),
	includeValuesInResponse: z.boolean().optional(),
});

const ValuesBatchUpdateInputSchema = z.object({
	spreadsheetId: z.string(),
	data: z
		.array(
			z.object({
				range: RangeSchema,
				values: RowsSchema,
				majorDimension: MajorDimensionSchema,
			}),
		)
		.min(1)
		.describe('Each range and the rows written there, all in one request.'),
	valueInputOption: ValueInputOptionSchema,
	includeValuesInResponse: z.boolean().optional(),
});

const ValuesClearInputSchema = z.object({
	spreadsheetId: z.string(),
	range: RangeSchema,
});

export const GoogleSheetsEndpointInputSchemas = {
	spreadsheetsCreate: SpreadsheetsCreateInputSchema,
	spreadsheetsDelete: SpreadsheetsDeleteInputSchema,
	spreadsheetsList: SpreadsheetsListInputSchema,
	spreadsheetsBatchUpdate: SpreadsheetsBatchUpdateInputSchema,
	sheetsAppendRow: SheetsAppendRowInputSchema,
	sheetsAppendOrUpdateRow: SheetsAppendOrUpdateRowInputSchema,
	sheetsGetRows: SheetsGetRowsInputSchema,
	sheetsUpdateRow: SheetsUpdateRowInputSchema,
	sheetsClearSheet: SheetsClearSheetInputSchema,
	sheetsCreateSheet: SheetsCreateSheetInputSchema,
	sheetsDeleteSheet: SheetsDeleteSheetInputSchema,
	sheetsDeleteRowsOrColumns: SheetsDeleteRowsOrColumnsInputSchema,
	sheetsListSheetsInSpreadsheet: SheetsListSheetsInputSchema,
	valuesGet: ValuesGetInputSchema,
	valuesBatchGet: ValuesBatchGetInputSchema,
	valuesUpdate: ValuesUpdateInputSchema,
	valuesAppend: ValuesAppendInputSchema,
	valuesBatchUpdate: ValuesBatchUpdateInputSchema,
	valuesClear: ValuesClearInputSchema,
} as const;

export type GoogleSheetsEndpointInputs = {
	[K in keyof typeof GoogleSheetsEndpointInputSchemas]: z.infer<
		(typeof GoogleSheetsEndpointInputSchemas)[K]
	>;
};

const SpreadsheetPropertiesSchema = z.object({
	title: z.string().optional(),
	locale: z.string().optional(),
	autoRecalc: z.enum(['ON_CHANGE', 'ON_UPDATE', 'HOUR', 'MINUTE']).optional(),
	timeZone: z.string().optional(),
});

const SheetPropertiesSchema = z.object({
	sheetId: z.number().optional(),
	title: z.string().optional(),
	index: z.number().optional(),
	sheetType: z.enum(['GRID', 'OBJECT', 'DATA_SOURCE']).optional(),
	hidden: z.boolean().optional(),
});

const SpreadsheetSchema = z.object({
	spreadsheetId: z.string().optional(),
	properties: SpreadsheetPropertiesSchema.optional(),
	spreadsheetUrl: z.string().optional(),
	sheets: z
		.array(z.object({ properties: SheetPropertiesSchema.optional() }))
		.optional(),
});

const ValueRangeSchema = z.object({
	range: z.string().optional(),
	majorDimension: z
		.enum(['ROWS', 'COLUMNS', 'DIMENSION_UNSPECIFIED'])
		.optional(),
	values: z
		.array(z.array(z.union([z.string(), z.number(), z.boolean(), z.null()])))
		.optional(),
});

// getRows reads one tab; with no tab named it also lists them all.
const GetRowsResponseSchema = ValueRangeSchema.extend({
	sheetNames: z.array(z.string()).optional(),
});

const UpdateValuesResponseSchema = z.object({
	spreadsheetId: z.string().optional(),
	updatedRange: z.string().optional(),
	updatedRows: z.number().optional(),
	updatedColumns: z.number().optional(),
	updatedCells: z.number().optional(),
	updatedData: ValueRangeSchema.optional(),
});

// Each of `responses` is one range's update result (UpdateValuesResponse), not a value range.
const BatchUpdateValuesResponseSchema = z.object({
	spreadsheetId: z.string().optional(),
	totalUpdatedRows: z.number().optional(),
	totalUpdatedColumns: z.number().optional(),
	totalUpdatedCells: z.number().optional(),
	totalUpdatedSheets: z.number().optional(),
	responses: z.array(UpdateValuesResponseSchema).optional(),
});

const BatchGetValuesResponseSchema = z.object({
	spreadsheetId: z.string().optional(),
	valueRanges: z.array(ValueRangeSchema).optional(),
});

const ClearValuesResponseSchema = z.object({
	spreadsheetId: z.string().optional(),
	clearedRange: z.string().optional(),
});

const AppendValuesResponseSchema = z.object({
	spreadsheetId: z.string().optional(),
	tableRange: z.string().optional(),
	updates: UpdateValuesResponseSchema.optional(),
});

const AddSheetResponseSchema = z.object({
	properties: SheetPropertiesSchema.optional(),
});

const BatchUpdateSpreadsheetResponseSchema = z.object({
	spreadsheetId: z.string().optional(),
	replies: z.array(z.any()).optional(),
	updatedSpreadsheet: SpreadsheetSchema.optional(),
});

const ListSheetsResponseSchema = z.object({
	spreadsheetId: z.string().optional(),
	sheets: z.array(SheetPropertiesSchema).optional(),
});

const SpreadsheetFileSchema = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
	createdTime: z.string().optional(),
	modifiedTime: z.string().optional(),
	webViewLink: z.string().optional(),
});

const ListSpreadsheetsResponseSchema = z.object({
	files: z.array(SpreadsheetFileSchema).optional(),
	nextPageToken: z.string().optional(),
});

export const GoogleSheetsEndpointOutputSchemas = {
	spreadsheetsCreate: SpreadsheetSchema,
	spreadsheetsDelete: z.void(),
	spreadsheetsList: ListSpreadsheetsResponseSchema,
	spreadsheetsBatchUpdate: BatchUpdateSpreadsheetResponseSchema,
	sheetsAppendRow: AppendValuesResponseSchema,
	sheetsAppendOrUpdateRow: BatchUpdateValuesResponseSchema,
	sheetsGetRows: GetRowsResponseSchema,
	sheetsUpdateRow: BatchUpdateValuesResponseSchema,
	sheetsClearSheet: ClearValuesResponseSchema,
	sheetsCreateSheet: BatchUpdateSpreadsheetResponseSchema,
	sheetsDeleteSheet: BatchUpdateSpreadsheetResponseSchema,
	sheetsDeleteRowsOrColumns: BatchUpdateSpreadsheetResponseSchema,
	sheetsListSheetsInSpreadsheet: ListSheetsResponseSchema,
	valuesGet: ValueRangeSchema,
	valuesBatchGet: BatchGetValuesResponseSchema,
	valuesUpdate: UpdateValuesResponseSchema,
	valuesAppend: AppendValuesResponseSchema,
	valuesBatchUpdate: BatchUpdateValuesResponseSchema,
	valuesClear: ClearValuesResponseSchema,
} as const;

export type ListSheetsResponse = {
	spreadsheetId?: string;
	sheets?: SheetProperties[];
};

export type SpreadsheetFile = {
	id?: string;
	name?: string;
	createdTime?: string;
	modifiedTime?: string;
	webViewLink?: string;
};

export type ListSpreadsheetsResponse = {
	files?: SpreadsheetFile[];
	nextPageToken?: string;
};

export type GoogleSheetsEndpointOutputs = {
	spreadsheetsCreate: Spreadsheet;
	spreadsheetsDelete: void;
	spreadsheetsList: ListSpreadsheetsResponse;
	spreadsheetsBatchUpdate: BatchUpdateSpreadsheetResponse;
	sheetsAppendRow: AppendValuesResponse;
	sheetsAppendOrUpdateRow: UpdateValuesResponse | AppendValuesResponse;
	sheetsGetRows: ValueRange & { sheetNames?: string[] };
	sheetsUpdateRow: BatchUpdateValuesResponse;
	sheetsClearSheet: ClearValuesResponse;
	sheetsCreateSheet: BatchUpdateSpreadsheetResponse;
	sheetsDeleteSheet: BatchUpdateSpreadsheetResponse;
	sheetsDeleteRowsOrColumns: BatchUpdateSpreadsheetResponse;
	sheetsListSheetsInSpreadsheet: ListSheetsResponse;
	valuesGet: ValueRange;
	valuesBatchGet: BatchGetValuesResponse;
	valuesUpdate: UpdateValuesResponse;
	valuesAppend: AppendValuesResponse;
	valuesBatchUpdate: BatchUpdateValuesResponse;
	valuesClear: ClearValuesResponse;
};
