import type {
	BindEndpoints,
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
import { wikipediaEndpoints } from './endpoints';
import type { WikipediaOperation } from './endpoints/types';
import {
	WikipediaEndpointInputSchemas,
	WikipediaEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { WikipediaSchema } from './schema';

export { WikipediaEndpointInputSchemas, WikipediaEndpointOutputSchemas };
export type {
	WikipediaEndpointInputs,
	WikipediaEndpointOutputs,
	WikipediaOperation,
} from './endpoints/types';

export const wikipediaAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
export type WikipediaPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: WikipediaPlugin<WikipediaPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof wikipediaEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type WikipediaContext = CorsairPluginContext<
	typeof WikipediaSchema,
	WikipediaPluginOptions,
	undefined,
	typeof wikipediaAuthConfig
>;
export type WikipediaBoundEndpoints = BindEndpoints<typeof wikipediaEndpoints>;
export type WikipediaPlugin<T extends WikipediaPluginOptions> = CorsairPlugin<
	'wikipedia',
	typeof WikipediaSchema,
	typeof wikipediaEndpoints,
	{},
	T,
	'api_key',
	typeof wikipediaAuthConfig
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
	'editing.move': {
		riskLevel: 'destructive',
		description: 'Rename a page, leaving the default redirect.',
	},
	'watchlist.unwatch': {
		riskLevel: 'destructive',
		description: 'Remove a page from your watchlist.',
	},
	'watchlist.watch': {
		riskLevel: 'write',
		description: 'Add a page to your watchlist.',
	},
	'editing.undo': {
		riskLevel: 'destructive',
		description: 'Undo a revision on an existing page.',
	},
	'editing.replaceSection': {
		riskLevel: 'destructive',
		description: 'Replace a numbered section of an existing page.',
	},
	'editing.addSection': {
		riskLevel: 'destructive',
		description: 'Add a titled section to an existing page.',
	},
	'editing.prepend': {
		riskLevel: 'destructive',
		description: 'Prepend text to an existing page at a known revision.',
	},
	'editing.append': {
		riskLevel: 'destructive',
		description: 'Append text to an existing page at a known revision.',
	},
	'editing.replace': {
		riskLevel: 'destructive',
		description: 'Replace the text of an existing page at a known revision.',
	},
	'editing.create': {
		riskLevel: 'destructive',
		description: 'Create a new page only if the title is unused.',
	},
	'account.me': {
		riskLevel: 'read',
		description: 'Verify the authenticated Wikimedia account.',
	},
	'search.fullText': read(
		'Find matching Wikipedia pages. Snippets may contain HTML.',
	),
	'search.prefix': read('Find titles beginning with a phrase in a namespace.'),
	'search.nearby': read(
		'Find articles near a latitude and longitude. Radius is in metres.',
	),
	'pages.list': read(
		'Browse article titles in a namespace with an optional prefix.',
	),
	'pages.random': read('Sample random pages within a namespace.'),
	'pages.info': read(
		'Read canonical URLs, protection, timestamps and the current revision.',
	),
	'pages.summary': read(
		'Read the plain text lead, short description and page image.',
	),
	'pages.extract': read(
		'Read an article as plain text with an optional character limit.',
	),
	'pages.properties': read(
		'Read article properties including the linked Wikidata entity identifier.',
	),
	'pages.coordinates': read(
		'Get the primary geographic coordinates of an article.',
	),
	'categories.info': read(
		'Read page, subcategory and file counts in a category.',
	),
	'pages.links': read('List outgoing wiki links.'),
	'pages.references': read('List external links without opening them.'),
	'pages.languages': read('Find the same article on other Wikipedia editions.'),
	'pages.categories': read('List categories attached to a page.'),
	'pages.templates': read('List templates included on a page.'),
	'pages.images': read('List files embedded on a page.'),
	'pages.redirects': read('Find redirect pages which point at an article.'),
	'pages.revisions': read('Page through revision history, newest first.'),
	'pages.fileHistory': read(
		'Read file versions, dimensions, MIME type and description links.',
	),
	'pages.backlinks': read('Find pages linking to an article.'),
	'categories.members': read(
		'Browse pages, files or subcategories in a category.',
	),
	'activity.changes': read('Inspect recent edits, new pages and log events.'),
	'activity.logs': read(
		'Inspect recent public page log entries, optionally for one title.',
	),
	'pages.sections': read(
		'Read section numbers, anchors and headings. Headings may contain HTML.',
	),
	'pages.source': read(
		'Get the current wikitext for a whole article or a numbered section.',
	),
	'site.info': read(
		'Get edition metadata, namespace names and article counts.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof wikipediaEndpoints>;

type Schemas = {
	[K in WikipediaOperation]: {
		input: (typeof WikipediaEndpointInputSchemas)[K];
		output: (typeof WikipediaEndpointOutputSchemas)[K];
	};
};
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const wikipediaEndpointSchemas = Object.fromEntries(
	(Object.keys(WikipediaEndpointInputSchemas) as WikipediaOperation[]).map(
		(id) => [
			id,
			{
				input: WikipediaEndpointInputSchemas[id],
				output: WikipediaEndpointOutputSchemas[id],
			},
		],
	),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof wikipediaEndpoints>;

export function wikipedia<const T extends WikipediaPluginOptions>(
	incoming: WikipediaPluginOptions & T = {} as WikipediaPluginOptions & T,
): WikipediaPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'wikipedia',
		authConfig: wikipediaAuthConfig,
		keyBuilder: async (
			ctx: KeyBuilderContext<
				WikipediaPluginOptions,
				typeof wikipediaAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (
				ctx.meteredOperationId &&
				!/^(account|watchlist|editing)\./.test(ctx.meteredOperationId)
			)
				return '';
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			// Only authenticated requests use a token. Validate it in auth().
			return key ?? '';
		},
		schema: WikipediaSchema,
		options,
		hooks: options.hooks,
		endpoints: wikipediaEndpoints,
		webhooks: {},
		endpointSchemas: wikipediaEndpointSchemas,
		endpointMeta: meta,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
	};
}
