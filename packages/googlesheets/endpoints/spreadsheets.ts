import { logEventFromContext } from 'corsair/core';
import {
	makeAuthenticatedDriveRequest,
	makeAuthenticatedSheetsRequest,
} from '../client';
import type { GoogleSheetsEndpoints } from '../index';
import { sheetRecordId } from './sheets';
import type {
	GoogleSheetsEndpointOutputs,
	ListSpreadsheetsResponse,
} from './types';
import {
	GoogleSheetsEndpointInputSchemas,
	GoogleSheetsEndpointOutputSchemas,
} from './types';

export const create: GoogleSheetsEndpoints['spreadsheetsCreate'] = async (
	ctx,
	rawInput,
) => {
	const input =
		GoogleSheetsEndpointInputSchemas.spreadsheetsCreate.parse(rawInput);
	const result = await makeAuthenticatedSheetsRequest<
		GoogleSheetsEndpointOutputs['spreadsheetsCreate']
	>('/spreadsheets', ctx, {
		method: 'POST',
		body: {
			properties: input.properties,
			...(input.sheets ? { sheets: input.sheets } : {}),
		},
	});

	if (result.spreadsheetId && ctx.db.spreadsheets) {
		try {
			await ctx.db.spreadsheets.upsertByEntityId(result.spreadsheetId, {
				spreadsheetId: result.spreadsheetId,
				title: result.properties?.title,
				spreadsheetUrl: result.spreadsheetUrl,
				createdAt: new Date(),
			});
		} catch (error) {
			console.warn('Failed to save spreadsheet to database:', error);
		}
	}

	// The tabs Google made, so sheet records cover them as sheets.createSheet's do.
	if (result.spreadsheetId && ctx.db.sheets) {
		for (const sheet of result.sheets ?? []) {
			const properties = sheet.properties;
			if (properties?.sheetId === undefined) continue;
			try {
				await ctx.db.sheets.upsertByEntityId(
					sheetRecordId(result.spreadsheetId, properties.sheetId),
					{
						sheetId: String(properties.sheetId),
						spreadsheetId: result.spreadsheetId,
						title: properties.title || 'Sheet1',
						index: properties.index,
						createdAt: new Date(),
					},
				);
			} catch (error) {
				console.warn('Failed to save sheet to database:', error);
			}
		}
	}

	// Tab titles can name what the sheet holds, so the log keeps their count only.
	await logEventFromContext(
		ctx,
		'googlesheets.spreadsheets.create',
		{ properties: input.properties, sheets: input.sheets?.length ?? 0 },
		'completed',
	);
	return GoogleSheetsEndpointOutputSchemas.spreadsheetsCreate.parse(result);
};

export const deleteSpreadsheet: GoogleSheetsEndpoints['spreadsheetsDelete'] =
	async (ctx, input) => {
		const response = await makeAuthenticatedDriveRequest(
			`/files/${input.spreadsheetId}`,
			ctx,
			{ method: 'DELETE' },
		);

		if (!response.ok && response.status !== 404) {
			const errorText = await response.text();
			throw new Error(
				`Failed to delete spreadsheet: ${response.status} ${errorText}`,
			);
		}

		if (ctx.db.spreadsheets) {
			try {
				await ctx.db.spreadsheets.deleteByEntityId(input.spreadsheetId);
			} catch (error) {
				console.warn('Failed to delete spreadsheet from database:', error);
			}
		}

		await logEventFromContext(
			ctx,
			'googlesheets.spreadsheets.delete',
			{ ...input },
			'completed',
		);
	};

export const listSpreadsheets: GoogleSheetsEndpoints['spreadsheetsList'] =
	async (ctx, input) => {
		const mimeFilter = "mimeType='application/vnd.google-apps.spreadsheet'";
		const params = new URLSearchParams({
			q: input.query ? `${mimeFilter} AND ${input.query}` : mimeFilter,
			fields:
				'files(id,name,createdTime,modifiedTime,webViewLink),nextPageToken',
		});
		if (input.pageSize) params.set('pageSize', String(input.pageSize));
		if (input.pageToken) params.set('pageToken', input.pageToken);

		const response = await makeAuthenticatedDriveRequest(
			`/files?${params.toString()}`,
			ctx,
		);

		if (!response.ok) {
			const errorText = await response.text();
			throw new Error(
				`Failed to list spreadsheets: ${response.status} ${errorText}`,
			);
		}

		// Drive request is invoked in sheets plugin, so type assertion is required
		const result = (await response.json()) as ListSpreadsheetsResponse;

		await logEventFromContext(
			ctx,
			'googlesheets.spreadsheets.list',
			{ ...input },
			'completed',
		);
		return result;
	};

export const batchUpdate: GoogleSheetsEndpoints['spreadsheetsBatchUpdate'] =
	async (ctx, rawInput) => {
		// The binder does not run endpointSchemas, and the schema is what keeps deletes,
		// value clears and grid shrinks out of this write endpoint, so parse before sending.
		const input =
			GoogleSheetsEndpointInputSchemas.spreadsheetsBatchUpdate.parse(rawInput);
		const result = await makeAuthenticatedSheetsRequest<
			GoogleSheetsEndpointOutputs['spreadsheetsBatchUpdate']
		>(`/spreadsheets/${input.spreadsheetId}:batchUpdate`, ctx, {
			method: 'POST',
			body: {
				requests: input.requests,
				...(input.includeSpreadsheetInResponse !== undefined
					? { includeSpreadsheetInResponse: input.includeSpreadsheetInResponse }
					: {}),
			},
		});

		await logEventFromContext(
			ctx,
			'googlesheets.spreadsheets.batchUpdate',
			{
				spreadsheetId: input.spreadsheetId,
				kinds: input.requests.map((request) => Object.keys(request)[0]),
			},
			'completed',
		);
		return GoogleSheetsEndpointOutputSchemas.spreadsheetsBatchUpdate.parse(
			result,
		);
	};
