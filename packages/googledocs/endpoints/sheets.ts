import { logEventFromContext } from 'corsair/core';
import { makeAuthenticatedGoogleRequest, SHEETS_API_BASE } from '../client';
import type { GoogleDocsEndpoints } from '../index';
import type { GoogleDocsEndpointOutputs } from './types';

/**
 * Read cell values from a spreadsheet via the Sheets API, using the googledocs
 * OAuth connection (spreadsheets.readonly scope).
 */
export const readValues: GoogleDocsEndpoints['readValues'] = async (
	ctx,
	input,
) => {
	const range = input.range ?? `${input.sheetName ?? 'Sheet1'}!A:Z`;

	const query: Record<string, string | undefined> = {
		valueRenderOption: input.valueRenderOption ?? 'FORMATTED_VALUE',
		dateTimeRenderOption: input.dateTimeRenderOption ?? 'FORMATTED_STRING',
	};
	if (input.majorDimension) {
		query.majorDimension = input.majorDimension;
	}

	const result = await makeAuthenticatedGoogleRequest<
		GoogleDocsEndpointOutputs['readValues']
	>(
		SHEETS_API_BASE,
		// A tab name can hold #, ? or /, so the range is one encoded path segment.
		`/spreadsheets/${encodeURIComponent(input.spreadsheetId)}/values/${encodeURIComponent(range)}`,
		ctx,
		{
			method: 'GET',
			query,
		},
	);

	await logEventFromContext(
		ctx,
		'googledocs.sheets.readValues',
		{
			spreadsheetId: input.spreadsheetId,
			range: result.range ?? range,
		},
		'completed',
	);

	return result;
};

export const SheetsEndpoints = {
	readValues,
};
