import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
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

export type WikipediaPluginOptions = {
	hooks?: WikipediaPlugin<WikipediaPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof wikipediaEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type WikipediaContext = CorsairPluginContext<
	typeof WikipediaSchema,
	WikipediaPluginOptions
>;
export type WikipediaBoundEndpoints = BindEndpoints<typeof wikipediaEndpoints>;
export type WikipediaPlugin<T extends WikipediaPluginOptions> = CorsairPlugin<
	'wikipedia',
	typeof WikipediaSchema,
	typeof wikipediaEndpoints,
	{},
	T,
	undefined
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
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
	options: WikipediaPluginOptions & T = {} as WikipediaPluginOptions & T,
): WikipediaPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'wikipedia',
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
