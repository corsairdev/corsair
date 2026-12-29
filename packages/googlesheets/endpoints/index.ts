import * as Sheets from './sheets';
import * as Spreadsheets from './spreadsheets';
import * as Values from './values';

export const SpreadsheetsEndpoints = {
	create: Spreadsheets.create,
	delete: Spreadsheets.deleteSpreadsheet,
	list: Spreadsheets.listSpreadsheets,
	batchUpdate: Spreadsheets.batchUpdate,
};

export const SheetsEndpoints = {
	appendRow: Sheets.appendRow,
	appendOrUpdateRow: Sheets.appendOrUpdateRow,
	getRows: Sheets.getRows,
	updateRow: Sheets.updateRow,
	clearSheet: Sheets.clearSheet,
	createSheet: Sheets.createSheet,
	deleteSheet: Sheets.deleteSheet,
	deleteRowsOrColumns: Sheets.deleteRowsOrColumns,
	listSheetsInSpreadsheet: Sheets.listSheetsInSpreadsheet,
};

export const ValuesEndpoints = {
	get: Values.get,
	batchGet: Values.batchGet,
	update: Values.update,
	append: Values.append,
	batchUpdate: Values.batchUpdate,
	clear: Values.clear,
};

export * from './types';
