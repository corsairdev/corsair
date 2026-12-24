import type {
	AuthTypes,
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { MICROSOFT_TOKEN_URL } from './client';
import { Comments, Documents, Files, Tables } from './endpoints';
import type {
	WordEndpointInputs,
	WordEndpointOutputs,
} from './endpoints/types';
import {
	WordEndpointInputSchemas,
	WordEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { WordSchema } from './schema';

export type WordPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** A Microsoft Graph access token, used as it is instead of the stored sign-in. */
	key?: string;
	hooks?: InternalWordPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof wordEndpointsNested>;
};

export type WordContext = CorsairPluginContext<
	typeof WordSchema,
	WordPluginOptions
>;

export type WordKeyBuilderContext = KeyBuilderContext<WordPluginOptions>;

export type WordBoundEndpoints = BindEndpoints<typeof wordEndpointsNested>;

type WordEndpoint<K extends keyof WordEndpointOutputs> = CorsairEndpoint<
	WordContext,
	WordEndpointInputs[K],
	WordEndpointOutputs[K]
>;

export type WordEndpoints = {
	documentsList: WordEndpoint<'documentsList'>;
	documentsRead: WordEndpoint<'documentsRead'>;
	documentsCreate: WordEndpoint<'documentsCreate'>;
	documentsUpload: WordEndpoint<'documentsUpload'>;
	documentsDownload: WordEndpoint<'documentsDownload'>;
	documentsExportPdf: WordEndpoint<'documentsExportPdf'>;
	documentsReplaceText: WordEndpoint<'documentsReplaceText'>;
	documentsFillTemplate: WordEndpoint<'documentsFillTemplate'>;
	documentsInsertContent: WordEndpoint<'documentsInsertContent'>;
	documentsUpdateParagraph: WordEndpoint<'documentsUpdateParagraph'>;
	documentsDeleteBlocks: WordEndpoint<'documentsDeleteBlocks'>;
	tablesUpdateCell: WordEndpoint<'tablesUpdateCell'>;
	tablesAddRows: WordEndpoint<'tablesAddRows'>;
	tablesDeleteRows: WordEndpoint<'tablesDeleteRows'>;
	commentsList: WordEndpoint<'commentsList'>;
	commentsAdd: WordEndpoint<'commentsAdd'>;
	filesRead: WordEndpoint<'filesRead'>;
	filesCreate: WordEndpoint<'filesCreate'>;
	filesEdit: WordEndpoint<'filesEdit'>;
};

const wordEndpointsNested = {
	documents: {
		list: Documents.list,
		read: Documents.read,
		create: Documents.create,
		upload: Documents.upload,
		download: Documents.download,
		exportPdf: Documents.exportPdf,
		replaceText: Documents.replaceText,
		fillTemplate: Documents.fillTemplate,
		insertContent: Documents.insertContent,
		updateParagraph: Documents.updateParagraph,
		deleteBlocks: Documents.deleteBlocks,
	},
	tables: {
		updateCell: Tables.updateCell,
		addRows: Tables.addRows,
		deleteRows: Tables.deleteRows,
	},
	comments: {
		list: Comments.list,
		add: Comments.add,
	},
	files: {
		read: Files.read,
		create: Files.create,
		edit: Files.edit,
	},
} as const;

export const wordEndpointSchemas = {
	'documents.list': {
		input: WordEndpointInputSchemas.documentsList,
		output: WordEndpointOutputSchemas.documentsList,
	},
	'documents.read': {
		input: WordEndpointInputSchemas.documentsRead,
		output: WordEndpointOutputSchemas.documentsRead,
	},
	'documents.create': {
		input: WordEndpointInputSchemas.documentsCreate,
		output: WordEndpointOutputSchemas.documentsCreate,
	},
	'documents.upload': {
		input: WordEndpointInputSchemas.documentsUpload,
		output: WordEndpointOutputSchemas.documentsUpload,
	},
	'documents.download': {
		input: WordEndpointInputSchemas.documentsDownload,
		output: WordEndpointOutputSchemas.documentsDownload,
	},
	'documents.exportPdf': {
		input: WordEndpointInputSchemas.documentsExportPdf,
		output: WordEndpointOutputSchemas.documentsExportPdf,
	},
	'documents.replaceText': {
		input: WordEndpointInputSchemas.documentsReplaceText,
		output: WordEndpointOutputSchemas.documentsReplaceText,
	},
	'documents.fillTemplate': {
		input: WordEndpointInputSchemas.documentsFillTemplate,
		output: WordEndpointOutputSchemas.documentsFillTemplate,
	},
	'documents.insertContent': {
		input: WordEndpointInputSchemas.documentsInsertContent,
		output: WordEndpointOutputSchemas.documentsInsertContent,
	},
	'documents.updateParagraph': {
		input: WordEndpointInputSchemas.documentsUpdateParagraph,
		output: WordEndpointOutputSchemas.documentsUpdateParagraph,
	},
	'documents.deleteBlocks': {
		input: WordEndpointInputSchemas.documentsDeleteBlocks,
		output: WordEndpointOutputSchemas.documentsDeleteBlocks,
	},
	'tables.updateCell': {
		input: WordEndpointInputSchemas.tablesUpdateCell,
		output: WordEndpointOutputSchemas.tablesUpdateCell,
	},
	'tables.addRows': {
		input: WordEndpointInputSchemas.tablesAddRows,
		output: WordEndpointOutputSchemas.tablesAddRows,
	},
	'tables.deleteRows': {
		input: WordEndpointInputSchemas.tablesDeleteRows,
		output: WordEndpointOutputSchemas.tablesDeleteRows,
	},
	'comments.list': {
		input: WordEndpointInputSchemas.commentsList,
		output: WordEndpointOutputSchemas.commentsList,
	},
	'comments.add': {
		input: WordEndpointInputSchemas.commentsAdd,
		output: WordEndpointOutputSchemas.commentsAdd,
	},
	'files.read': {
		input: WordEndpointInputSchemas.filesRead,
		output: WordEndpointOutputSchemas.filesRead,
	},
	'files.create': {
		input: WordEndpointInputSchemas.filesCreate,
		output: WordEndpointOutputSchemas.filesCreate,
	},
	'files.edit': {
		input: WordEndpointInputSchemas.filesEdit,
		output: WordEndpointOutputSchemas.filesEdit,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof wordEndpointsNested>;

const wordEndpointMeta = {
	'documents.list': {
		riskLevel: 'read',
		description:
			'List the .docx documents and subfolders of a folder, or search the drive by words',
	},
	'documents.read': {
		riskLevel: 'read',
		description:
			'Read a document as numbered paragraphs and tables, with its eTag, comment count and {{placeholders}}',
	},
	'documents.create': {
		riskLevel: 'write',
		description:
			'Create a Word document from Markdown (headings, lists, tables, links)',
	},
	'documents.upload': {
		riskLevel: 'write',
		description: 'Save a .docx file (a fileId or link) to the drive',
	},
	'documents.download': {
		riskLevel: 'read',
		description: 'Get the .docx file itself, to hand to another app',
	},
	'documents.exportPdf': {
		riskLevel: 'read',
		description: 'Convert a document to PDF',
	},
	'documents.replaceText': {
		riskLevel: 'write',
		description:
			'Find and replace text everywhere in a document, keeping its formatting',
	},
	'documents.fillTemplate': {
		riskLevel: 'write',
		description:
			'Fill {{placeholders}} in a template, in place or as a new copy',
	},
	'documents.insertContent': {
		riskLevel: 'write',
		description:
			'Insert Markdown content at the start, end, or before or after a block',
	},
	'documents.updateParagraph': {
		riskLevel: 'write',
		description: "Rewrite one paragraph's text, keeping its style",
	},
	'documents.deleteBlocks': {
		riskLevel: 'write',
		description:
			'Delete paragraphs or tables (OneDrive keeps the earlier version)',
	},
	'tables.updateCell': {
		riskLevel: 'write',
		description: "Set one table cell's text",
	},
	'tables.addRows': {
		riskLevel: 'write',
		description: "Add rows to a table, copying a row's formatting",
	},
	'tables.deleteRows': {
		riskLevel: 'write',
		description: 'Delete rows from a table',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'List comments with the text they are attached to, replies and resolved state',
	},
	'comments.add': {
		riskLevel: 'write',
		description: 'Add a comment on a paragraph or on some text in it',
	},
	'files.read': {
		riskLevel: 'read',
		description:
			'Read a .docx file given as a fileId or link, with no Microsoft sign-in: numbered paragraphs and tables, comments and {{placeholders}}',
	},
	'files.create': {
		riskLevel: 'write',
		description:
			'Make a new .docx file from Markdown and return it, with no Microsoft sign-in',
	},
	'files.edit': {
		riskLevel: 'write',
		description:
			'Edit a .docx file given as a fileId or link and return a new file, with no Microsoft sign-in: replace text, fill a template, insert, rewrite or delete blocks, change tables, add comments',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof wordEndpointsNested>;

const defaultAuthType: AuthTypes = 'oauth_2' as const;

export const wordAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type BaseWordPlugin<T extends WordPluginOptions> = CorsairPlugin<
	'word',
	typeof WordSchema,
	typeof wordEndpointsNested,
	{},
	T,
	typeof defaultAuthType
>;

export type InternalWordPlugin = BaseWordPlugin<WordPluginOptions>;

export type ExternalWordPlugin<T extends WordPluginOptions> = BaseWordPlugin<T>;

export function word<const T extends WordPluginOptions>(
	// T is chosen by the caller, so the empty default has no value of
	// type WordPluginOptions & T without this assertion.
	incomingOptions: WordPluginOptions & T = {} as WordPluginOptions & T,
): ExternalWordPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'word',
		authConfig: wordAuthConfig,
		schema: WordSchema,
		options,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
			tokenUrl: MICROSOFT_TOKEN_URL,
			// Files.ReadWrite: the signed-in user's own files. An ordinary user can approve it, at work too.
			scopes: ['offline_access', 'User.Read', 'Files.ReadWrite'],
		},
		hooks: options.hooks,
		endpoints: wordEndpointsNested,
		webhooks: {},
		endpointMeta: wordEndpointMeta,
		endpointSchemas: wordEndpointSchemas,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: WordKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// files.* works on the file it is given and never calls Microsoft, so it
			// runs with no account, and with any number of them.
			if (ctx.meteredOperationId?.startsWith('files.')) return '';
			// Before `key`: a one-click account never runs as the owner of a static token.
			// Core leaves ctx.authType out when it has no account storage.
			if (
				ctx.authType === 'managed' ||
				(ctx.authType === undefined && options.authType === 'managed')
			) {
				if (!ctx.keys) throw new AuthMissingError('word', 'managed');
				return resolveManagedAccessToken(ctx, 'word');
			}
			// A static Graph token serves a single-tenant setup only: never another
			// tenant's calls, nor a call made for a named account.
			if (
				ctx.tenantId === 'default' &&
				ctx.hasExplicitAccount !== true &&
				options.key
			) {
				return options.key;
			}
			if (!ctx.keys) throw new AuthMissingError('word', 'oauth_2');
			return getOAuthAccessToken(ctx, {
				plugin: 'word',
				tokenUrl: MICROSOFT_TOKEN_URL,
			});
		},
	} satisfies InternalWordPlugin;
}

export { GRAPH_API_BASE, WordAPIError } from './client';
export { createDocument, MAX_DOCX_BYTES, WordDocument } from './docx';
export type * from './endpoints/types';
