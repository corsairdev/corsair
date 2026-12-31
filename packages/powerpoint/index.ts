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
import {
	Comments,
	Files,
	Presentations,
	Shapes,
	Slides,
	Tables,
} from './endpoints';
import type {
	PowerPointEndpointInputs,
	PowerPointEndpointOutputs,
} from './endpoints/types';
import {
	PowerPointEndpointInputSchemas,
	PowerPointEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PowerPointSchema } from './schema';

export type PowerPointPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** A Microsoft Graph access token, used as it is instead of the stored sign-in. */
	key?: string;
	hooks?: InternalPowerPointPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof powerpointEndpointsNested>;
};

export type PowerPointContext = CorsairPluginContext<
	typeof PowerPointSchema,
	PowerPointPluginOptions
>;

export type PowerPointKeyBuilderContext =
	KeyBuilderContext<PowerPointPluginOptions>;

export type PowerPointBoundEndpoints = BindEndpoints<
	typeof powerpointEndpointsNested
>;

type PowerPointEndpoint<K extends keyof PowerPointEndpointOutputs> =
	CorsairEndpoint<
		PowerPointContext,
		PowerPointEndpointInputs[K],
		PowerPointEndpointOutputs[K]
	>;

export type PowerPointEndpoints = {
	presentationsList: PowerPointEndpoint<'presentationsList'>;
	presentationsRead: PowerPointEndpoint<'presentationsRead'>;
	presentationsCreate: PowerPointEndpoint<'presentationsCreate'>;
	presentationsUpload: PowerPointEndpoint<'presentationsUpload'>;
	presentationsDownload: PowerPointEndpoint<'presentationsDownload'>;
	presentationsExportPdf: PowerPointEndpoint<'presentationsExportPdf'>;
	presentationsEdit: PowerPointEndpoint<'presentationsEdit'>;
	presentationsReplaceText: PowerPointEndpoint<'presentationsReplaceText'>;
	presentationsFillTemplate: PowerPointEndpoint<'presentationsFillTemplate'>;
	slidesAdd: PowerPointEndpoint<'slidesAdd'>;
	slidesDuplicate: PowerPointEndpoint<'slidesDuplicate'>;
	slidesMove: PowerPointEndpoint<'slidesMove'>;
	slidesDelete: PowerPointEndpoint<'slidesDelete'>;
	slidesSetNotes: PowerPointEndpoint<'slidesSetNotes'>;
	shapesSetText: PowerPointEndpoint<'shapesSetText'>;
	shapesAddText: PowerPointEndpoint<'shapesAddText'>;
	shapesAddImage: PowerPointEndpoint<'shapesAddImage'>;
	shapesUpdate: PowerPointEndpoint<'shapesUpdate'>;
	shapesDelete: PowerPointEndpoint<'shapesDelete'>;
	tablesAdd: PowerPointEndpoint<'tablesAdd'>;
	tablesUpdateCell: PowerPointEndpoint<'tablesUpdateCell'>;
	tablesAddRows: PowerPointEndpoint<'tablesAddRows'>;
	tablesDeleteRows: PowerPointEndpoint<'tablesDeleteRows'>;
	commentsList: PowerPointEndpoint<'commentsList'>;
	commentsAdd: PowerPointEndpoint<'commentsAdd'>;
	filesRead: PowerPointEndpoint<'filesRead'>;
	filesCreate: PowerPointEndpoint<'filesCreate'>;
	filesEdit: PowerPointEndpoint<'filesEdit'>;
};

const powerpointEndpointsNested = {
	presentations: {
		list: Presentations.list,
		read: Presentations.read,
		create: Presentations.create,
		upload: Presentations.upload,
		download: Presentations.download,
		exportPdf: Presentations.exportPdf,
		edit: Presentations.edit,
		replaceText: Presentations.replaceText,
		fillTemplate: Presentations.fillTemplate,
	},
	slides: {
		add: Slides.add,
		duplicate: Slides.duplicate,
		move: Slides.move,
		delete: Slides.delete,
		setNotes: Slides.setNotes,
	},
	shapes: {
		setText: Shapes.setText,
		addText: Shapes.addText,
		addImage: Shapes.addImage,
		update: Shapes.update,
		delete: Shapes.delete,
	},
	tables: {
		add: Tables.add,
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

export const powerpointEndpointSchemas = {
	'presentations.list': {
		input: PowerPointEndpointInputSchemas.presentationsList,
		output: PowerPointEndpointOutputSchemas.presentationsList,
	},
	'presentations.read': {
		input: PowerPointEndpointInputSchemas.presentationsRead,
		output: PowerPointEndpointOutputSchemas.presentationsRead,
	},
	'presentations.create': {
		input: PowerPointEndpointInputSchemas.presentationsCreate,
		output: PowerPointEndpointOutputSchemas.presentationsCreate,
	},
	'presentations.upload': {
		input: PowerPointEndpointInputSchemas.presentationsUpload,
		output: PowerPointEndpointOutputSchemas.presentationsUpload,
	},
	'presentations.download': {
		input: PowerPointEndpointInputSchemas.presentationsDownload,
		output: PowerPointEndpointOutputSchemas.presentationsDownload,
	},
	'presentations.exportPdf': {
		input: PowerPointEndpointInputSchemas.presentationsExportPdf,
		output: PowerPointEndpointOutputSchemas.presentationsExportPdf,
	},
	'presentations.edit': {
		input: PowerPointEndpointInputSchemas.presentationsEdit,
		output: PowerPointEndpointOutputSchemas.presentationsEdit,
	},
	'presentations.replaceText': {
		input: PowerPointEndpointInputSchemas.presentationsReplaceText,
		output: PowerPointEndpointOutputSchemas.presentationsReplaceText,
	},
	'presentations.fillTemplate': {
		input: PowerPointEndpointInputSchemas.presentationsFillTemplate,
		output: PowerPointEndpointOutputSchemas.presentationsFillTemplate,
	},
	'slides.add': {
		input: PowerPointEndpointInputSchemas.slidesAdd,
		output: PowerPointEndpointOutputSchemas.slidesAdd,
	},
	'slides.duplicate': {
		input: PowerPointEndpointInputSchemas.slidesDuplicate,
		output: PowerPointEndpointOutputSchemas.slidesDuplicate,
	},
	'slides.move': {
		input: PowerPointEndpointInputSchemas.slidesMove,
		output: PowerPointEndpointOutputSchemas.slidesMove,
	},
	'slides.delete': {
		input: PowerPointEndpointInputSchemas.slidesDelete,
		output: PowerPointEndpointOutputSchemas.slidesDelete,
	},
	'slides.setNotes': {
		input: PowerPointEndpointInputSchemas.slidesSetNotes,
		output: PowerPointEndpointOutputSchemas.slidesSetNotes,
	},
	'shapes.setText': {
		input: PowerPointEndpointInputSchemas.shapesSetText,
		output: PowerPointEndpointOutputSchemas.shapesSetText,
	},
	'shapes.addText': {
		input: PowerPointEndpointInputSchemas.shapesAddText,
		output: PowerPointEndpointOutputSchemas.shapesAddText,
	},
	'shapes.addImage': {
		input: PowerPointEndpointInputSchemas.shapesAddImage,
		output: PowerPointEndpointOutputSchemas.shapesAddImage,
	},
	'shapes.update': {
		input: PowerPointEndpointInputSchemas.shapesUpdate,
		output: PowerPointEndpointOutputSchemas.shapesUpdate,
	},
	'shapes.delete': {
		input: PowerPointEndpointInputSchemas.shapesDelete,
		output: PowerPointEndpointOutputSchemas.shapesDelete,
	},
	'tables.add': {
		input: PowerPointEndpointInputSchemas.tablesAdd,
		output: PowerPointEndpointOutputSchemas.tablesAdd,
	},
	'tables.updateCell': {
		input: PowerPointEndpointInputSchemas.tablesUpdateCell,
		output: PowerPointEndpointOutputSchemas.tablesUpdateCell,
	},
	'tables.addRows': {
		input: PowerPointEndpointInputSchemas.tablesAddRows,
		output: PowerPointEndpointOutputSchemas.tablesAddRows,
	},
	'tables.deleteRows': {
		input: PowerPointEndpointInputSchemas.tablesDeleteRows,
		output: PowerPointEndpointOutputSchemas.tablesDeleteRows,
	},
	'comments.list': {
		input: PowerPointEndpointInputSchemas.commentsList,
		output: PowerPointEndpointOutputSchemas.commentsList,
	},
	'comments.add': {
		input: PowerPointEndpointInputSchemas.commentsAdd,
		output: PowerPointEndpointOutputSchemas.commentsAdd,
	},
	'files.read': {
		input: PowerPointEndpointInputSchemas.filesRead,
		output: PowerPointEndpointOutputSchemas.filesRead,
	},
	'files.create': {
		input: PowerPointEndpointInputSchemas.filesCreate,
		output: PowerPointEndpointOutputSchemas.filesCreate,
	},
	'files.edit': {
		input: PowerPointEndpointInputSchemas.filesEdit,
		output: PowerPointEndpointOutputSchemas.filesEdit,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof powerpointEndpointsNested
>;

const powerpointEndpointMeta = {
	'presentations.list': {
		riskLevel: 'read',
		description:
			'List the .pptx presentations and subfolders of a folder, or search the drive by words',
	},
	'presentations.read': {
		riskLevel: 'read',
		description:
			'Read a presentation slide by slide: titles, text, tables, chart numbers, speaker notes, and where each shape is, with its eTag, layouts and {{placeholders}}',
	},
	'presentations.create': {
		riskLevel: 'write',
		description:
			'Create a PowerPoint presentation from a list of slides: titles, Markdown text, tables, pictures and speaker notes, in your colour and font',
	},
	'presentations.upload': {
		riskLevel: 'write',
		description: 'Save a .pptx file (a fileId or link) to the drive',
	},
	'presentations.download': {
		riskLevel: 'read',
		description: 'Get the .pptx file itself, to hand to another app',
	},
	'presentations.exportPdf': {
		riskLevel: 'read',
		description: 'Convert a presentation to PDF',
	},
	'presentations.edit': {
		riskLevel: 'write',
		description:
			'Make many edits to a presentation in one save, all or none: slides, text, tables, pictures, notes and comments',
	},
	'presentations.replaceText': {
		riskLevel: 'write',
		description:
			'Find and replace text on all slides or some, keeping its formatting',
	},
	'presentations.fillTemplate': {
		riskLevel: 'write',
		description:
			'Fill {{placeholders}} in a template deck, in place or as a new copy',
	},
	'slides.add': {
		riskLevel: 'write',
		description:
			'Add a slide with a title, Markdown text, a table, a picture and speaker notes',
	},
	'slides.duplicate': {
		riskLevel: 'write',
		description: 'Copy a slide with everything on it',
	},
	'slides.move': {
		riskLevel: 'write',
		description: 'Move a slide to another place in the deck',
	},
	'slides.delete': {
		riskLevel: 'write',
		description: 'Delete a slide (OneDrive keeps the earlier version)',
	},
	'slides.setNotes': {
		riskLevel: 'write',
		description: "Write a slide's speaker notes",
	},
	'shapes.setText': {
		riskLevel: 'write',
		description:
			'Rewrite the text of a title, text box or other shape, keeping its look',
	},
	'shapes.addText': {
		riskLevel: 'write',
		description: 'Add a text box to a slide',
	},
	'shapes.addImage': {
		riskLevel: 'write',
		description: 'Add a picture to a slide from a fileId or link',
	},
	'shapes.update': {
		riskLevel: 'write',
		description: 'Move or resize a shape, or set its alternative text',
	},
	'shapes.delete': {
		riskLevel: 'write',
		description:
			'Delete a shape from a slide (OneDrive keeps the earlier version)',
	},
	'tables.add': {
		riskLevel: 'write',
		description: 'Add a table to a slide',
	},
	'tables.updateCell': {
		riskLevel: 'write',
		description: "Set one table cell's text",
	},
	'tables.addRows': {
		riskLevel: 'write',
		description: "Add rows to a table, copying a row's look",
	},
	'tables.deleteRows': {
		riskLevel: 'write',
		description: 'Delete rows from a table',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'List the comments on every slide, with replies and resolved state',
	},
	'comments.add': {
		riskLevel: 'write',
		description: 'Add a comment to a slide',
	},
	'files.read': {
		riskLevel: 'read',
		description:
			'Read a .pptx file given as a fileId or link, with no Microsoft sign-in: slides, text, tables, chart numbers, notes, comments and {{placeholders}}',
	},
	'files.create': {
		riskLevel: 'write',
		description:
			'Make a new .pptx file from a list of slides and return it, with no Microsoft sign-in',
	},
	'files.edit': {
		riskLevel: 'write',
		description:
			'Edit a .pptx file given as a fileId or link and return a new file, with no Microsoft sign-in: slides, text, tables, pictures, notes, comments, templates',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof powerpointEndpointsNested
>;

const defaultAuthType: AuthTypes = 'oauth_2' as const;

export const powerpointAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type BasePowerPointPlugin<T extends PowerPointPluginOptions> =
	CorsairPlugin<
		'powerpoint',
		typeof PowerPointSchema,
		typeof powerpointEndpointsNested,
		{},
		T,
		typeof defaultAuthType
	>;

export type InternalPowerPointPlugin =
	BasePowerPointPlugin<PowerPointPluginOptions>;

export type ExternalPowerPointPlugin<T extends PowerPointPluginOptions> =
	BasePowerPointPlugin<T>;

export function powerpoint<const T extends PowerPointPluginOptions>(
	// T is chosen by the caller, so the empty default has no value of
	// type PowerPointPluginOptions & T without this assertion.
	incomingOptions: PowerPointPluginOptions & T = {} as PowerPointPluginOptions &
		T,
): ExternalPowerPointPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'powerpoint',
		authConfig: powerpointAuthConfig,
		schema: PowerPointSchema,
		options,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
			tokenUrl: MICROSOFT_TOKEN_URL,
			// Files.ReadWrite: the signed-in user's own files. An ordinary user can approve it, at work too.
			scopes: ['offline_access', 'User.Read', 'Files.ReadWrite'],
		},
		hooks: options.hooks,
		endpoints: powerpointEndpointsNested,
		webhooks: {},
		endpointMeta: powerpointEndpointMeta,
		endpointSchemas: powerpointEndpointSchemas,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: PowerPointKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// files.* works on the file it is given and never calls Microsoft, so it needs no account.
			if (ctx.meteredOperationId?.startsWith('files.')) return '';
			// Before `key`: a one-click account never runs as the owner of a static token.
			// Core leaves ctx.authType out when it has no account storage.
			if (
				ctx.authType === 'managed' ||
				(ctx.authType === undefined && options.authType === 'managed')
			) {
				if (!ctx.keys) throw new AuthMissingError('powerpoint', 'managed');
				return resolveManagedAccessToken(ctx, 'powerpoint');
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
			if (!ctx.keys) throw new AuthMissingError('powerpoint', 'oauth_2');
			return getOAuthAccessToken(ctx, {
				plugin: 'powerpoint',
				tokenUrl: MICROSOFT_TOKEN_URL,
			});
		},
	} satisfies InternalPowerPointPlugin;
}

export { GRAPH_API_BASE, PowerPointAPIError } from './client';
export type * from './endpoints/types';
export { createDeck, Deck, MAX_PPTX_BYTES } from './pptx';
