import { logEventFromContext } from 'corsair/core';
import { makeAuthenticatedSheetsRequest } from '../client';
import type { GoogleSheetsEndpoints } from '../index';
import type { GoogleSheetsEndpointOutputs } from './types';

// Whole ranges in one call. Sheets counts a request, not a row, against its
// per-minute write quota, so 100 rows written here are one write where
// sheets.updateRow takes 100.

// A1 notation can hold a quoted tab name with spaces, #, ? or /, so the range
// is encoded as one path segment.
const at = (spreadsheetId: string, range: string, action = '') =>
	`/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(range)}${action}`;

// With majorDimension COLUMNS each inner array is a column, so the rows are the longest one.
const rowCount = (values: unknown[][], majorDimension?: string) =>
	majorDimension === 'COLUMNS'
		? values.reduce((n, column) => Math.max(n, column.length), 0)
		: values.length;

export const get: GoogleSheetsEndpoints['valuesGet'] = async (ctx, input) => {
	const result = await makeAuthenticatedSheetsRequest<
		GoogleSheetsEndpointOutputs['valuesGet']
	>(at(input.spreadsheetId, input.range), ctx, {
		method: 'GET',
		query: {
			majorDimension: input.majorDimension,
			valueRenderOption: input.valueRenderOption,
			dateTimeRenderOption: input.dateTimeRenderOption,
		},
	});
	await logEventFromContext(
		ctx,
		'googlesheets.values.get',
		{ spreadsheetId: input.spreadsheetId, range: input.range },
		'completed',
	);
	return result;
};

export const batchGet: GoogleSheetsEndpoints['valuesBatchGet'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedSheetsRequest<
		GoogleSheetsEndpointOutputs['valuesBatchGet']
	>(
		`/spreadsheets/${encodeURIComponent(input.spreadsheetId)}/values:batchGet`,
		ctx,
		{
			method: 'GET',
			query: {
				ranges: input.ranges,
				majorDimension: input.majorDimension,
				valueRenderOption: input.valueRenderOption,
				dateTimeRenderOption: input.dateTimeRenderOption,
			},
		},
	);
	await logEventFromContext(
		ctx,
		'googlesheets.values.batchGet',
		{ spreadsheetId: input.spreadsheetId, ranges: input.ranges },
		'completed',
	);
	return result;
};

export const update: GoogleSheetsEndpoints['valuesUpdate'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedSheetsRequest<
		GoogleSheetsEndpointOutputs['valuesUpdate']
	>(at(input.spreadsheetId, input.range), ctx, {
		method: 'PUT',
		query: {
			valueInputOption: input.valueInputOption ?? 'USER_ENTERED',
			includeValuesInResponse: input.includeValuesInResponse,
		},
		body: {
			range: input.range,
			majorDimension: input.majorDimension ?? 'ROWS',
			values: input.values,
		},
	});
	await logEventFromContext(
		ctx,
		'googlesheets.values.update',
		{
			spreadsheetId: input.spreadsheetId,
			range: input.range,
			rows: rowCount(input.values, input.majorDimension),
		},
		'completed',
	);
	return result;
};

export const append: GoogleSheetsEndpoints['valuesAppend'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedSheetsRequest<
		GoogleSheetsEndpointOutputs['valuesAppend']
	>(at(input.spreadsheetId, input.range, ':append'), ctx, {
		method: 'POST',
		query: {
			valueInputOption: input.valueInputOption ?? 'USER_ENTERED',
			insertDataOption: input.insertDataOption ?? 'INSERT_ROWS',
			includeValuesInResponse: input.includeValuesInResponse,
		},
		body: {
			range: input.range,
			majorDimension: input.majorDimension ?? 'ROWS',
			values: input.values,
		},
	});
	await logEventFromContext(
		ctx,
		'googlesheets.values.append',
		{
			spreadsheetId: input.spreadsheetId,
			range: input.range,
			rows: rowCount(input.values, input.majorDimension),
		},
		'completed',
	);
	return result;
};

export const batchUpdate: GoogleSheetsEndpoints['valuesBatchUpdate'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedSheetsRequest<
		GoogleSheetsEndpointOutputs['valuesBatchUpdate']
	>(
		`/spreadsheets/${encodeURIComponent(input.spreadsheetId)}/values:batchUpdate`,
		ctx,
		{
			method: 'POST',
			body: {
				valueInputOption: input.valueInputOption ?? 'USER_ENTERED',
				includeValuesInResponse: input.includeValuesInResponse,
				data: input.data.map((range) => ({
					range: range.range,
					majorDimension: range.majorDimension ?? 'ROWS',
					values: range.values,
				})),
			},
		},
	);
	await logEventFromContext(
		ctx,
		'googlesheets.values.batchUpdate',
		{
			spreadsheetId: input.spreadsheetId,
			ranges: input.data.map((range) => range.range),
			rows: input.data.reduce(
				(n, range) => n + rowCount(range.values, range.majorDimension),
				0,
			),
		},
		'completed',
	);
	return result;
};

export const clear: GoogleSheetsEndpoints['valuesClear'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedSheetsRequest<
		GoogleSheetsEndpointOutputs['valuesClear']
	>(at(input.spreadsheetId, input.range, ':clear'), ctx, {
		method: 'POST',
		body: {},
	});
	await logEventFromContext(
		ctx,
		'googlesheets.values.clear',
		{ spreadsheetId: input.spreadsheetId, range: input.range },
		'completed',
	);
	return result;
};
