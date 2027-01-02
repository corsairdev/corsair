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
	GoogleDriveEndpointInputs,
	GoogleDriveEndpointOutputs,
} from './endpoints';
import {
	FilesEndpoints,
	FoldersEndpoints,
	SearchEndpoints,
	SharedDrivesEndpoints,
	StorageEndpoints,
} from './endpoints';
import {
	GoogleDriveEndpointInputSchemas,
	GoogleDriveEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GoogleDriveSchema } from './schema';
import { googledriveSubscribe } from './subscribe';
import type {
	GoogleDriveWebhookEvent,
	GoogleDriveWebhookOutputs,
	GoogleDriveWebhookPayload,
} from './webhooks';
import { ChangeWebhooks } from './webhooks';
import { matchGoogleDriveTenantWebhook } from './webhooks/tenant-matcher';
import type { PubSubNotification } from './webhooks/types';
import {
	DriveChangedEventSchema,
	decodePubSubMessage,
	PubSubNotificationSchema,
} from './webhooks/types';

export type GoogleDriveContext = CorsairPluginContext<
	typeof GoogleDriveSchema,
	GoogleDrivePluginOptions
>;

type GoogleDriveEndpoint<K extends keyof GoogleDriveEndpointOutputs> =
	CorsairEndpoint<
		GoogleDriveContext,
		GoogleDriveEndpointInputs[K],
		GoogleDriveEndpointOutputs[K]
	>;

export type GoogleDriveEndpoints = {
	filesList: GoogleDriveEndpoint<'filesList'>;
	filesGet: GoogleDriveEndpoint<'filesGet'>;
	filesCreateFromText: GoogleDriveEndpoint<'filesCreateFromText'>;
	filesUpload: GoogleDriveEndpoint<'filesUpload'>;
	filesUpdate: GoogleDriveEndpoint<'filesUpdate'>;
	filesDelete: GoogleDriveEndpoint<'filesDelete'>;
	filesCopy: GoogleDriveEndpoint<'filesCopy'>;
	filesMove: GoogleDriveEndpoint<'filesMove'>;
	filesDownload: GoogleDriveEndpoint<'filesDownload'>;
	filesExport: GoogleDriveEndpoint<'filesExport'>;
	filesShare: GoogleDriveEndpoint<'filesShare'>;
	filesExportText: GoogleDriveEndpoint<'filesExportText'>;
	foldersCreate: GoogleDriveEndpoint<'foldersCreate'>;
	foldersGet: GoogleDriveEndpoint<'foldersGet'>;
	foldersList: GoogleDriveEndpoint<'foldersList'>;
	foldersDelete: GoogleDriveEndpoint<'foldersDelete'>;
	foldersShare: GoogleDriveEndpoint<'foldersShare'>;
	sharedDrivesCreate: GoogleDriveEndpoint<'sharedDrivesCreate'>;
	sharedDrivesGet: GoogleDriveEndpoint<'sharedDrivesGet'>;
	sharedDrivesList: GoogleDriveEndpoint<'sharedDrivesList'>;
	sharedDrivesUpdate: GoogleDriveEndpoint<'sharedDrivesUpdate'>;
	sharedDrivesDelete: GoogleDriveEndpoint<'sharedDrivesDelete'>;
	searchFilesAndFolders: GoogleDriveEndpoint<'searchFilesAndFolders'>;
	storageGetQuota: GoogleDriveEndpoint<'storageGetQuota'>;
};

export type GoogleDriveBoundEndpoints = BindEndpoints<
	typeof googleDriveEndpointsNested
>;

type GoogleDriveWebhook<
	K extends keyof GoogleDriveWebhookOutputs,
	TEvent,
> = CorsairWebhook<
	GoogleDriveContext,
	GoogleDriveWebhookPayload<TEvent>,
	GoogleDriveWebhookOutputs[K]
>;

export type GoogleDriveWebhooks = {
	driveChanged: GoogleDriveWebhook<'driveChanged', GoogleDriveWebhookEvent>;
};

export type GoogleDriveBoundWebhooks = BindWebhooks<
	typeof googleDriveWebhooksNested
>;

const googleDriveEndpointsNested = {
	files: {
		list: FilesEndpoints.list,
		get: FilesEndpoints.get,
		createFromText: FilesEndpoints.createFromText,
		upload: FilesEndpoints.upload,
		update: FilesEndpoints.update,
		delete: FilesEndpoints.delete,
		copy: FilesEndpoints.copy,
		move: FilesEndpoints.move,
		download: FilesEndpoints.download,
		export: FilesEndpoints.export,
		share: FilesEndpoints.share,
		exportText: FilesEndpoints.exportText,
	},
	folders: {
		create: FoldersEndpoints.create,
		get: FoldersEndpoints.get,
		list: FoldersEndpoints.list,
		delete: FoldersEndpoints.delete,
		share: FoldersEndpoints.share,
	},
	sharedDrives: {
		create: SharedDrivesEndpoints.create,
		get: SharedDrivesEndpoints.get,
		list: SharedDrivesEndpoints.list,
		update: SharedDrivesEndpoints.update,
		delete: SharedDrivesEndpoints.delete,
	},
	search: {
		filesAndFolders: SearchEndpoints.filesAndFolders,
	},
	storage: {
		getQuota: StorageEndpoints.getQuota,
	},
} as const;

export const googledriveEndpointSchemas = {
	'files.list': {
		input: GoogleDriveEndpointInputSchemas.filesList,
		output: GoogleDriveEndpointOutputSchemas.filesList,
	},
	'files.get': {
		input: GoogleDriveEndpointInputSchemas.filesGet,
		output: GoogleDriveEndpointOutputSchemas.filesGet,
	},
	'files.createFromText': {
		input: GoogleDriveEndpointInputSchemas.filesCreateFromText,
		output: GoogleDriveEndpointOutputSchemas.filesCreateFromText,
	},
	'files.upload': {
		input: GoogleDriveEndpointInputSchemas.filesUpload,
		output: GoogleDriveEndpointOutputSchemas.filesUpload,
	},
	'files.update': {
		input: GoogleDriveEndpointInputSchemas.filesUpdate,
		output: GoogleDriveEndpointOutputSchemas.filesUpdate,
	},
	'files.delete': {
		input: GoogleDriveEndpointInputSchemas.filesDelete,
		output: GoogleDriveEndpointOutputSchemas.filesDelete,
	},
	'files.copy': {
		input: GoogleDriveEndpointInputSchemas.filesCopy,
		output: GoogleDriveEndpointOutputSchemas.filesCopy,
	},
	'files.move': {
		input: GoogleDriveEndpointInputSchemas.filesMove,
		output: GoogleDriveEndpointOutputSchemas.filesMove,
	},
	'files.download': {
		input: GoogleDriveEndpointInputSchemas.filesDownload,
		output: GoogleDriveEndpointOutputSchemas.filesDownload,
	},
	'files.export': {
		input: GoogleDriveEndpointInputSchemas.filesExport,
		output: GoogleDriveEndpointOutputSchemas.filesExport,
	},
	'files.share': {
		input: GoogleDriveEndpointInputSchemas.filesShare,
		output: GoogleDriveEndpointOutputSchemas.filesShare,
	},
	'files.exportText': {
		input: GoogleDriveEndpointInputSchemas.filesExportText,
		output: GoogleDriveEndpointOutputSchemas.filesExportText,
	},
	'folders.create': {
		input: GoogleDriveEndpointInputSchemas.foldersCreate,
		output: GoogleDriveEndpointOutputSchemas.foldersCreate,
	},
	'folders.get': {
		input: GoogleDriveEndpointInputSchemas.foldersGet,
		output: GoogleDriveEndpointOutputSchemas.foldersGet,
	},
	'folders.list': {
		input: GoogleDriveEndpointInputSchemas.foldersList,
		output: GoogleDriveEndpointOutputSchemas.foldersList,
	},
	'folders.delete': {
		input: GoogleDriveEndpointInputSchemas.foldersDelete,
		output: GoogleDriveEndpointOutputSchemas.foldersDelete,
	},
	'folders.share': {
		input: GoogleDriveEndpointInputSchemas.foldersShare,
		output: GoogleDriveEndpointOutputSchemas.foldersShare,
	},
	'sharedDrives.create': {
		input: GoogleDriveEndpointInputSchemas.sharedDrivesCreate,
		output: GoogleDriveEndpointOutputSchemas.sharedDrivesCreate,
	},
	'sharedDrives.get': {
		input: GoogleDriveEndpointInputSchemas.sharedDrivesGet,
		output: GoogleDriveEndpointOutputSchemas.sharedDrivesGet,
	},
	'sharedDrives.list': {
		input: GoogleDriveEndpointInputSchemas.sharedDrivesList,
		output: GoogleDriveEndpointOutputSchemas.sharedDrivesList,
	},
	'sharedDrives.update': {
		input: GoogleDriveEndpointInputSchemas.sharedDrivesUpdate,
		output: GoogleDriveEndpointOutputSchemas.sharedDrivesUpdate,
	},
	'sharedDrives.delete': {
		input: GoogleDriveEndpointInputSchemas.sharedDrivesDelete,
		output: GoogleDriveEndpointOutputSchemas.sharedDrivesDelete,
	},
	'search.filesAndFolders': {
		input: GoogleDriveEndpointInputSchemas.searchFilesAndFolders,
		output: GoogleDriveEndpointOutputSchemas.searchFilesAndFolders,
	},
	'storage.getQuota': {
		input: GoogleDriveEndpointInputSchemas.storageGetQuota,
		output: GoogleDriveEndpointOutputSchemas.storageGetQuota,
	},
} as const;

const googleDriveWebhooksNested = {
	driveChanged: ChangeWebhooks.driveChanged,
} as const;

export type GoogleDrivePluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	key?: string;
	hooks?: InternalGoogleDrivePlugin['hooks'];
	webhookHooks?: InternalGoogleDrivePlugin['webhookHooks'];
	/**
	 * Permission configuration for the Google Drive plugin.
	 * Controls what the AI agent is allowed to do.
	 * Overrides use dot-notation paths from the Google Drive endpoint tree — invalid paths are type errors.
	 */
	permissions?: PluginPermissionsConfig<typeof googleDriveEndpointsNested>;
	errorHandlers?: CorsairErrorHandler;
};

export type GoogleDriveKeyBuilderContext =
	KeyBuilderContext<GoogleDrivePluginOptions>;

const googledriveWebhookSchemas = {
	driveChanged: {
		description:
			'A file or folder in Google Drive was created, updated, or deleted',
		payload: PubSubNotificationSchema,
		response: DriveChangedEventSchema,
	},
} as const;

const defaultAuthType = 'oauth_2' as const;

/**
 * Risk-level metadata for each Google Drive endpoint.
 * Used by the MCP server permission system to decide allow / deny / require_approval.
 */
export const googleDriveEndpointMeta = {
	'files.list': {
		riskLevel: 'read',
		description:
			'Lists files, returning only id, name and mimeType unless fields is set. Includes trashed files unless q has "trashed = false". Page with nextPageToken.',
	},
	'files.get': {
		riskLevel: 'read',
		description:
			'Metadata of one file; set fields to choose which, e.g. "id,name,modifiedTime,owners,webViewLink,size". For content use files.download, files.export or files.exportText.',
	},
	'files.createFromText': {
		riskLevel: 'write',
		description:
			'Create a Drive file from text. With mimeType application/vnd.google-apps.spreadsheet, CSV content becomes a filled Google Sheet; with application/vnd.google-apps.document, text, Markdown or HTML becomes a Google Doc; any other type makes a regular file. Up to 25 MB.',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Upload a file to Drive from a URL, base64 or (on Corsair) a Files id, up to 25 MB. Set mimeType to a Google type to convert it: an .xlsx or CSV into a Sheet, a .docx into a Doc, a .pptx into Slides.',
	},
	'files.update': {
		riskLevel: 'write',
		description:
			"Change a file's metadata (name, description, star, trash, folders), or replace its content with content (text) or file (a URL, base64 or Files id). CSV replaces a Google Sheet's content, text a Google Doc's.",
	},
	'files.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently delete a file [DESTRUCTIVE · IRREVERSIBLE]',
	},
	'files.copy': {
		riskLevel: 'write',
		description: 'Copy a file in Google Drive',
	},
	'files.move': {
		riskLevel: 'write',
		description: 'Move a file to a different folder',
	},
	'files.download': {
		riskLevel: 'read',
		description:
			"Download a file with its name, type and size. Up to about 700 KB the content comes back inline: a text file as text, any other file as base64. A larger file comes back without its content: where the host keeps files, with an id to pass to another app (on Corsair, a fileId with a download url and the start of its text), otherwise with contentOmitted. Google Docs, Sheets and Slides can't be downloaded; use files.export.",
	},
	'files.export': {
		riskLevel: 'read',
		description:
			'Export a Google Docs, Sheets, Slides or Drawings file to a regular format: Markdown for Docs, CSV (first sheet only) for Sheets, PDF for Slides and PNG for Drawings unless mimeType names another, such as docx, xlsx or pptx. Drive exports up to 10 MB. The result comes back like files.download: inline up to about 700 KB, otherwise as fileId where the host saved it, or with contentOmitted.',
	},
	'files.share': {
		riskLevel: 'write',
		description: 'Share a file by granting permissions to users',
	},
	'files.exportText': {
		riskLevel: 'read',
		description:
			'Google Docs only; returns the plain text of all tabs, cut at 500,000 characters. For other files use files.export or files.download.',
	},
	'folders.create': { riskLevel: 'write', description: 'Create a new folder' },
	'folders.get': {
		riskLevel: 'read',
		description: 'Get metadata for a specific folder',
	},
	'folders.list': {
		riskLevel: 'read',
		description:
			'Lists folders only. For what is inside a folder use files.list with q "\'FOLDER_ID\' in parents and trashed = false".',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently delete a folder and its contents [DESTRUCTIVE · IRREVERSIBLE]',
	},
	'folders.share': {
		riskLevel: 'write',
		description: 'Share a folder by granting permissions to users',
	},
	'sharedDrives.create': {
		riskLevel: 'write',
		description: 'Create a new shared drive',
	},
	'sharedDrives.get': {
		riskLevel: 'read',
		description: 'Get info about a shared drive',
	},
	'sharedDrives.list': { riskLevel: 'read', description: 'List shared drives' },
	'sharedDrives.update': {
		riskLevel: 'write',
		description: 'Update a shared drive',
	},
	'sharedDrives.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently delete a shared drive [DESTRUCTIVE · IRREVERSIBLE]',
	},
	'search.filesAndFolders': {
		riskLevel: 'read',
		description:
			'Files and folders matching a Drive q, returning only id, name and mimeType unless fields is set. Includes trashed files unless q has "trashed = false".',
	},
	'storage.getQuota': {
		riskLevel: 'read',
		description: "Get the user's Google Drive storage quota and usage",
	},
} satisfies RequiredPluginEndpointMeta<typeof googleDriveEndpointsNested>;

export const googledriveAuthConfig = {
	oauth_2: {
		account: ['channel_id', 'changes_page_token'] as const,
	},
	managed: {
		account: ['channel_id', 'changes_page_token'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseGoogleDrivePlugin<T extends GoogleDrivePluginOptions> =
	CorsairPlugin<
		'googledrive',
		typeof GoogleDriveSchema,
		typeof googleDriveEndpointsNested,
		typeof googleDriveWebhooksNested,
		T,
		typeof defaultAuthType
	>;

export type InternalGoogleDrivePlugin =
	BaseGoogleDrivePlugin<GoogleDrivePluginOptions>;

export type ExternalGoogleDrivePlugin<T extends GoogleDrivePluginOptions> =
	BaseGoogleDrivePlugin<T>;

export function googledrive<const T extends GoogleDrivePluginOptions>(
	incomingOptions: GoogleDrivePluginOptions &
		T = {} as GoogleDrivePluginOptions & T,
): ExternalGoogleDrivePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'googledrive',
		authConfig: googledriveAuthConfig,
		schema: GoogleDriveSchema,
		options: options,
		oauthConfig: {
			providerName: 'Google',
			authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
			tokenUrl: 'https://oauth2.googleapis.com/token',
			scopes: ['https://www.googleapis.com/auth/drive'],
			authParams: { access_type: 'offline', prompt: 'consent' },
		},
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: googleDriveEndpointsNested,
		webhooks: googleDriveWebhooksNested,
		endpointMeta: googleDriveEndpointMeta,
		endpointSchemas: googledriveEndpointSchemas,
		webhookSchemas: googledriveWebhookSchemas,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: GoogleDriveKeyBuilderContext) => {
			const authType = ctx.authType;

			if (options.key) {
				return options.key;
			}

			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'googledrive',
					tokenUrl: 'https://oauth2.googleapis.com/token',
				});
			}

			// Corsair's own Google app: Hub holds the client secret, so the token
			// comes from (and refreshes through) Hub rather than Google directly.
			if (ctx.authType === 'managed') {
				if (!ctx.hub) {
					throw new Error(
						'[auth-missing:googledrive:managed]: Hub config is required for managed auth. Pass hub: { ... } to createCorsair().',
					);
				}
				const managedContext = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'googledrive',
					tenantId: ctx.tenantId,
				};
				const result = await getManagedAccessToken(managedContext);
				await attachManagedRefreshAuth(ctx, managedContext);
				return result.accessToken;
			}

			throw new AuthMissingError('googledrive', 'oauth_2');
		},
		pluginWebhookMatcher: (request: RawWebhookRequest) => {
			const headers = request.headers;
			const isFromGoogle =
				headers.from === 'noreply@google.com' ||
				(typeof headers['user-agent'] === 'string' &&
					headers['user-agent'].includes('APIs-Google'));

			if (!isFromGoogle) return false;

			const body = request.body as PubSubNotification;
			if (!body?.message?.data) return false;

			try {
				const decoded = decodePubSubMessage(body.message.data);

				return !!decoded.resourceUri && decoded.resourceUri.includes('drive');
			} catch {
				return false;
			}
		},
		pluginTenantWebhookMatcher: matchGoogleDriveTenantWebhook,
		subscribe: googledriveSubscribe,
	} satisfies InternalGoogleDrivePlugin;
}

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	DriveChangedEvent,
	GoogleDriveEventName,
	GoogleDrivePushNotification,
	GoogleDriveWebhookEvent,
	GoogleDriveWebhookOutputs,
	GoogleDriveWebhookPayload,
	PubSubMessage,
	PubSubNotification,
} from './webhooks';
export {
	createGoogleDriveWebhookMatcher,
	decodePubSubMessage,
} from './webhooks/types';

// ─────────────────────────────────────────────────────────────────────────────
// Endpoint Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	GoogleDriveEndpointInputs,
	GoogleDriveEndpointOutputs,
} from './endpoints/types';

export type * from './types';
