import type {
	BindEndpoints,
	BindWebhooks,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	CorsairWebhook,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RawWebhookRequest,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { attachManagedRefreshAuth, getManagedAccessToken } from 'corsair/hub';
import type {
	GoogleSheetsEndpointInputs,
	GoogleSheetsEndpointOutputs,
} from './endpoints';
import {
	SheetsEndpoints,
	SpreadsheetsEndpoints,
	ValuesEndpoints,
} from './endpoints';
import {
	GoogleSheetsEndpointInputSchemas,
	GoogleSheetsEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GoogleSheetsSchema } from './schema';
import type {
	GoogleSheetsWebhookOutputs,
	GoogleSheetsWebhookPayload,
	RangeUpdatedEvent,
} from './webhooks';
import { RowWebhooks } from './webhooks';
import { matchGoogleSheetsTenantWebhook } from './webhooks/tenant-matcher';
import {
	GoogleAppsScriptWebhookPayloadSchema,
	RangeUpdatedEventSchema,
} from './webhooks/types';

export type GoogleSheetsContext = CorsairPluginContext<
	typeof GoogleSheetsSchema,
	GoogleSheetsPluginOptions
>;

type GoogleSheetsEndpoint<K extends keyof GoogleSheetsEndpointOutputs> =
	CorsairEndpoint<
		GoogleSheetsContext,
		GoogleSheetsEndpointInputs[K],
		GoogleSheetsEndpointOutputs[K]
	>;

export type GoogleSheetsEndpoints = {
	spreadsheetsCreate: GoogleSheetsEndpoint<'spreadsheetsCreate'>;
	spreadsheetsDelete: GoogleSheetsEndpoint<'spreadsheetsDelete'>;
	spreadsheetsList: GoogleSheetsEndpoint<'spreadsheetsList'>;
	spreadsheetsBatchUpdate: GoogleSheetsEndpoint<'spreadsheetsBatchUpdate'>;
	sheetsAppendRow: GoogleSheetsEndpoint<'sheetsAppendRow'>;
	sheetsAppendOrUpdateRow: GoogleSheetsEndpoint<'sheetsAppendOrUpdateRow'>;
	sheetsGetRows: GoogleSheetsEndpoint<'sheetsGetRows'>;
	sheetsUpdateRow: GoogleSheetsEndpoint<'sheetsUpdateRow'>;
	sheetsClearSheet: GoogleSheetsEndpoint<'sheetsClearSheet'>;
	sheetsCreateSheet: GoogleSheetsEndpoint<'sheetsCreateSheet'>;
	sheetsDeleteSheet: GoogleSheetsEndpoint<'sheetsDeleteSheet'>;
	sheetsDeleteRowsOrColumns: GoogleSheetsEndpoint<'sheetsDeleteRowsOrColumns'>;
	sheetsListSheetsInSpreadsheet: GoogleSheetsEndpoint<'sheetsListSheetsInSpreadsheet'>;
	valuesGet: GoogleSheetsEndpoint<'valuesGet'>;
	valuesBatchGet: GoogleSheetsEndpoint<'valuesBatchGet'>;
	valuesUpdate: GoogleSheetsEndpoint<'valuesUpdate'>;
	valuesAppend: GoogleSheetsEndpoint<'valuesAppend'>;
	valuesBatchUpdate: GoogleSheetsEndpoint<'valuesBatchUpdate'>;
	valuesClear: GoogleSheetsEndpoint<'valuesClear'>;
};

export type GoogleSheetsBoundEndpoints = BindEndpoints<
	typeof googleSheetsEndpointsNested
>;

type GoogleSheetsWebhook<
	K extends keyof GoogleSheetsWebhookOutputs,
	TEvent,
> = CorsairWebhook<
	GoogleSheetsContext,
	GoogleSheetsWebhookPayload<TEvent>,
	GoogleSheetsWebhookOutputs[K]
>;

export type GoogleSheetsWebhooks = {
	rangeUpdated: GoogleSheetsWebhook<'rangeUpdated', RangeUpdatedEvent>;
};

export type GoogleSheetsBoundWebhooks = BindWebhooks<
	typeof googleSheetsWebhooksNested
>;

const googleSheetsEndpointsNested = {
	spreadsheets: {
		create: SpreadsheetsEndpoints.create,
		delete: SpreadsheetsEndpoints.delete,
		list: SpreadsheetsEndpoints.list,
		batchUpdate: SpreadsheetsEndpoints.batchUpdate,
	},
	sheets: {
		appendRow: SheetsEndpoints.appendRow,
		appendOrUpdateRow: SheetsEndpoints.appendOrUpdateRow,
		getRows: SheetsEndpoints.getRows,
		updateRow: SheetsEndpoints.updateRow,
		clearSheet: SheetsEndpoints.clearSheet,
		createSheet: SheetsEndpoints.createSheet,
		deleteSheet: SheetsEndpoints.deleteSheet,
		deleteRowsOrColumns: SheetsEndpoints.deleteRowsOrColumns,
		listSheetsInSpreadsheet: SheetsEndpoints.listSheetsInSpreadsheet,
	},
	values: {
		get: ValuesEndpoints.get,
		batchGet: ValuesEndpoints.batchGet,
		update: ValuesEndpoints.update,
		append: ValuesEndpoints.append,
		batchUpdate: ValuesEndpoints.batchUpdate,
		clear: ValuesEndpoints.clear,
	},
} as const;

export const googlesheetsEndpointSchemas = {
	'spreadsheets.create': {
		input: GoogleSheetsEndpointInputSchemas.spreadsheetsCreate,
		output: GoogleSheetsEndpointOutputSchemas.spreadsheetsCreate,
	},
	'spreadsheets.delete': {
		input: GoogleSheetsEndpointInputSchemas.spreadsheetsDelete,
		output: GoogleSheetsEndpointOutputSchemas.spreadsheetsDelete,
	},
	'spreadsheets.list': {
		input: GoogleSheetsEndpointInputSchemas.spreadsheetsList,
		output: GoogleSheetsEndpointOutputSchemas.spreadsheetsList,
	},
	'spreadsheets.batchUpdate': {
		input: GoogleSheetsEndpointInputSchemas.spreadsheetsBatchUpdate,
		output: GoogleSheetsEndpointOutputSchemas.spreadsheetsBatchUpdate,
	},
	'sheets.appendRow': {
		input: GoogleSheetsEndpointInputSchemas.sheetsAppendRow,
		output: GoogleSheetsEndpointOutputSchemas.sheetsAppendRow,
	},
	'sheets.appendOrUpdateRow': {
		input: GoogleSheetsEndpointInputSchemas.sheetsAppendOrUpdateRow,
		output: GoogleSheetsEndpointOutputSchemas.sheetsAppendOrUpdateRow,
	},
	'sheets.getRows': {
		input: GoogleSheetsEndpointInputSchemas.sheetsGetRows,
		output: GoogleSheetsEndpointOutputSchemas.sheetsGetRows,
	},
	'sheets.updateRow': {
		input: GoogleSheetsEndpointInputSchemas.sheetsUpdateRow,
		output: GoogleSheetsEndpointOutputSchemas.sheetsUpdateRow,
	},
	'sheets.clearSheet': {
		input: GoogleSheetsEndpointInputSchemas.sheetsClearSheet,
		output: GoogleSheetsEndpointOutputSchemas.sheetsClearSheet,
	},
	'sheets.createSheet': {
		input: GoogleSheetsEndpointInputSchemas.sheetsCreateSheet,
		output: GoogleSheetsEndpointOutputSchemas.sheetsCreateSheet,
	},
	'sheets.deleteSheet': {
		input: GoogleSheetsEndpointInputSchemas.sheetsDeleteSheet,
		output: GoogleSheetsEndpointOutputSchemas.sheetsDeleteSheet,
	},
	'sheets.deleteRowsOrColumns': {
		input: GoogleSheetsEndpointInputSchemas.sheetsDeleteRowsOrColumns,
		output: GoogleSheetsEndpointOutputSchemas.sheetsDeleteRowsOrColumns,
	},
	'sheets.listSheetsInSpreadsheet': {
		input: GoogleSheetsEndpointInputSchemas.sheetsListSheetsInSpreadsheet,
		output: GoogleSheetsEndpointOutputSchemas.sheetsListSheetsInSpreadsheet,
	},
	'values.get': {
		input: GoogleSheetsEndpointInputSchemas.valuesGet,
		output: GoogleSheetsEndpointOutputSchemas.valuesGet,
	},
	'values.batchGet': {
		input: GoogleSheetsEndpointInputSchemas.valuesBatchGet,
		output: GoogleSheetsEndpointOutputSchemas.valuesBatchGet,
	},
	'values.update': {
		input: GoogleSheetsEndpointInputSchemas.valuesUpdate,
		output: GoogleSheetsEndpointOutputSchemas.valuesUpdate,
	},
	'values.append': {
		input: GoogleSheetsEndpointInputSchemas.valuesAppend,
		output: GoogleSheetsEndpointOutputSchemas.valuesAppend,
	},
	'values.batchUpdate': {
		input: GoogleSheetsEndpointInputSchemas.valuesBatchUpdate,
		output: GoogleSheetsEndpointOutputSchemas.valuesBatchUpdate,
	},
	'values.clear': {
		input: GoogleSheetsEndpointInputSchemas.valuesClear,
		output: GoogleSheetsEndpointOutputSchemas.valuesClear,
	},
} as const;

const googleSheetsWebhooksNested = {
	rangeUpdated: RowWebhooks.rangeUpdated,
} as const;

export type GoogleSheetsPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	key?: string;
	hooks?: InternalGoogleSheetsPlugin['hooks'];
	webhookHooks?: InternalGoogleSheetsPlugin['webhookHooks'];
	/**
	 * Permission configuration for the Google Sheets plugin.
	 * Controls what the AI agent is allowed to do.
	 * Overrides use dot-notation paths from the Google Sheets endpoint tree — invalid paths are type errors.
	 */
	permissions?: PluginPermissionsConfig<typeof googleSheetsEndpointsNested>;
	errorHandlers?: CorsairErrorHandler;
};

export type GoogleSheetsKeyBuilderContext =
	KeyBuilderContext<GoogleSheetsPluginOptions>;

const googlesheetsWebhookSchemas = {
	rangeUpdated: {
		description: 'A range of cells in a Google Sheet was updated',
		payload: GoogleAppsScriptWebhookPayloadSchema,
		response: RangeUpdatedEventSchema,
	},
} as const;

const defaultAuthType = 'oauth_2' as const;

/**
 * Risk-level metadata for each Google Sheets endpoint.
 * Used by the MCP server permission system to decide allow / deny / require_approval.
 */
const googleSheetsEndpointMeta = {
	'spreadsheets.create': {
		riskLevel: 'write',
		description:
			'Create a new spreadsheet. Pass sheets: [{ properties: { title } }] to name its tabs; otherwise it has one tab, "Sheet1"',
	},
	'spreadsheets.batchUpdate': {
		riskLevel: 'write',
		description:
			'Format or restructure a spreadsheet with Google Sheets batchUpdate requests, each an object with one key: repeatCell (fill, font, wrap, number format; fields must name userEnteredFormat only), updateBorders, updateDimensionProperties (column width, row height), autoResizeDimensions, updateSheetProperties (frozen rows/columns, tab color, hidden, gridlines), setBasicFilter, addConditionalFormatRule, setDataValidation (dropdowns), addBanding. Ranges take a numeric sheetId from sheets.listSheetsInSpreadsheet. Requests that delete, clear values, merge or shrink the grid are refused: use the dedicated actions',
	},
	'spreadsheets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently delete a spreadsheet [DESTRUCTIVE · IRREVERSIBLE]',
	},
	'spreadsheets.list': {
		riskLevel: 'read',
		description: 'List all spreadsheets in Google Drive',
	},
	'sheets.appendRow': {
		riskLevel: 'write',
		description: 'Append a new row to a sheet',
	},
	'sheets.appendOrUpdateRow': {
		riskLevel: 'write',
		description: 'Append a new row or update an existing one',
	},
	'sheets.getRows': {
		riskLevel: 'read',
		description: 'Read rows from a sheet',
	},
	'sheets.updateRow': {
		riskLevel: 'write',
		description: 'Update an existing row in a sheet',
	},
	'sheets.clearSheet': {
		riskLevel: 'destructive',
		description: 'Clear all data from a sheet',
	},
	'sheets.createSheet': {
		riskLevel: 'write',
		description: 'Add a new sheet tab to a spreadsheet',
	},
	'sheets.deleteSheet': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a sheet tab and all its data [DESTRUCTIVE · IRREVERSIBLE]',
	},
	'sheets.deleteRowsOrColumns': {
		riskLevel: 'destructive',
		description: 'Delete rows or columns from a sheet',
	},
	'sheets.listSheetsInSpreadsheet': {
		riskLevel: 'read',
		description: 'List all sheet tabs in a spreadsheet',
	},
	'values.get': {
		riskLevel: 'read',
		description:
			'Read a range in A1 notation (Sheet1!A1:D50, or Sheet1 for the whole tab) as rows of cells.',
	},
	'values.batchGet': {
		riskLevel: 'read',
		description: 'Read several ranges in one call.',
	},
	'values.update': {
		riskLevel: 'write',
		description:
			'Write rows of cells to a range in one call: values is a list of rows, so 100 rows are one write, not 100. Formulas work with USER_ENTERED (the default).',
	},
	'values.append': {
		riskLevel: 'write',
		description:
			'Add rows of cells after the last row of a table (Sheet1 or Sheet1!A:C) in one call.',
	},
	'values.batchUpdate': {
		riskLevel: 'write',
		description:
			'Write rows to several ranges, or several tabs, in one request.',
	},
	'values.clear': {
		riskLevel: 'destructive',
		description: "Empty a range's values; formatting stays.",
	},
} satisfies RequiredPluginEndpointMeta<typeof googleSheetsEndpointsNested>;

export const googlesheetsAuthConfig = {
	oauth_2: {
		account: ['spreadsheet_id'] as const,
	},
	managed: {
		account: ['spreadsheet_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseGoogleSheetsPlugin<T extends GoogleSheetsPluginOptions> =
	CorsairPlugin<
		'googlesheets',
		typeof GoogleSheetsSchema,
		typeof googleSheetsEndpointsNested,
		typeof googleSheetsWebhooksNested,
		T,
		typeof defaultAuthType
	>;

export type InternalGoogleSheetsPlugin =
	BaseGoogleSheetsPlugin<GoogleSheetsPluginOptions>;

export type ExternalGoogleSheetsPlugin<T extends GoogleSheetsPluginOptions> =
	BaseGoogleSheetsPlugin<T>;

export function googlesheets<const T extends GoogleSheetsPluginOptions>(
	incomingOptions: GoogleSheetsPluginOptions &
		T = {} as GoogleSheetsPluginOptions & T,
): ExternalGoogleSheetsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'googlesheets',
		authConfig: googlesheetsAuthConfig,
		schema: GoogleSheetsSchema,
		options: options,
		oauthConfig: {
			providerName: 'Google',
			authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
			tokenUrl: 'https://oauth2.googleapis.com/token',
			scopes: [
				'https://www.googleapis.com/auth/spreadsheets',
				// spreadsheets.delete issues DELETE /drive/v3/files/{id};
				// drive.readonly cannot write.
				'https://www.googleapis.com/auth/drive',
			],
			authParams: { access_type: 'offline', prompt: 'consent' },
		},
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: googleSheetsEndpointsNested,
		webhooks: googleSheetsWebhooksNested,
		endpointMeta: googleSheetsEndpointMeta,
		endpointSchemas: googlesheetsEndpointSchemas,
		webhookSchemas: googlesheetsWebhookSchemas,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: GoogleSheetsKeyBuilderContext) => {
			const authType = ctx.authType;

			if (options.key) {
				return options.key;
			}

			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'googlesheets',
					tokenUrl: 'https://oauth2.googleapis.com/token',
				});
			}

			// Corsair's own Google app: Hub holds the client secret, so the token
			// comes from (and refreshes through) Hub rather than Google directly.
			if (ctx.authType === 'managed') {
				if (!ctx.hub) {
					throw new Error(
						'[auth-missing:googlesheets:managed]: Hub config is required for managed auth. Pass hub: { ... } to createCorsair().',
					);
				}
				const managedContext = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'googlesheets',
					tenantId: ctx.tenantId,
				};
				const result = await getManagedAccessToken(managedContext);
				await attachManagedRefreshAuth(ctx, managedContext);
				return result.accessToken;
			}

			throw new AuthMissingError('googlesheets', 'oauth_2');
		},
		pluginWebhookMatcher: (request: RawWebhookRequest) => {
			const body = request.body as RangeUpdatedEvent;
			if (!body) return false;
			const hasSpreadsheetId = typeof body?.spreadsheetId === 'string';
			const hasSheetsEventType = body?.eventType === 'rangeUpdated';
			return hasSpreadsheetId || hasSheetsEventType;
		},
		pluginTenantWebhookMatcher: matchGoogleSheetsTenantWebhook,
	} satisfies InternalGoogleSheetsPlugin;
}

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	GoogleAppsScriptWebhookPayload,
	GoogleSheetsEventName,
	GoogleSheetsWebhookEvent,
	GoogleSheetsWebhookOutputs,
	GoogleSheetsWebhookPayload,
	RangeUpdatedEvent,
} from './webhooks/types';
export { createGoogleSheetsWebhookMatcher } from './webhooks/types';

// ─────────────────────────────────────────────────────────────────────────────
// Endpoint Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	GoogleSheetsEndpointInputs,
	GoogleSheetsEndpointOutputs,
} from './endpoints/types';
