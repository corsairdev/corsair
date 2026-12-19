import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { openlibraryEndpoints } from './endpoints';
import type { OpenLibraryOperation } from './endpoints/types';
import {
	OpenLibraryEndpointInputSchemas,
	OpenLibraryEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OpenLibrarySchema } from './schema';

export { OpenLibraryEndpointInputSchemas, OpenLibraryEndpointOutputSchemas };
export type {
	OpenLibraryEndpointInputs,
	OpenLibraryEndpointOutputs,
	OpenLibraryOperation,
} from './endpoints/types';

export type OpenLibraryPluginOptions = {
	hooks?: OpenLibraryPlugin<OpenLibraryPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof openlibraryEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type OpenLibraryContext = CorsairPluginContext<
	typeof OpenLibrarySchema,
	OpenLibraryPluginOptions
>;
export type OpenLibraryBoundEndpoints = BindEndpoints<
	typeof openlibraryEndpoints
>;
export type OpenLibraryPlugin<T extends OpenLibraryPluginOptions> =
	CorsairPlugin<
		'openlibrary',
		typeof OpenLibrarySchema,
		typeof openlibraryEndpoints,
		{},
		T,
		undefined
	>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
	'works.get': read(
		'Read the shared title, description, author references and subjects for a work.',
	),
	'works.search': read(
		'Search the catalog by title, author or query. Choose result fields, preferred language and ordering.',
	),
	'works.editions': read(
		'Page through editions, translations and formats cataloged for a work.',
	),
	'works.ratings': read(
		'Get the average rating, number of ratings and distribution by star count.',
	),
	'works.bookshelves': read(
		'Count readers who plan to read, are reading or have read a work.',
	),
	'editions.get': read(
		'Read the ISBNs, publication details, pagination and linked works of an edition.',
	),
	'editions.byIsbn': read(
		'Resolve an ISBN-10 or ISBN-13 to an edition, checking the ISBN before access.',
	),
	'authors.search': read(
		'Search authors and find their catalog IDs, top works and subjects.',
	),
	'authors.get': read(
		'Look up an author’s biography, alternate names and dates.',
	),
	'authors.works': read('Browse a page of works associated with an author.'),
	'subjects.get': read(
		'Browse works by subject, with optional publication range, ebook availability and related subjects.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof openlibraryEndpoints>;

type Schemas = {
	[K in OpenLibraryOperation]: {
		input: (typeof OpenLibraryEndpointInputSchemas)[K];
		output: (typeof OpenLibraryEndpointOutputSchemas)[K];
	};
};
export const openlibraryEndpointSchemas = Object.fromEntries(
	(Object.keys(OpenLibraryEndpointInputSchemas) as OpenLibraryOperation[]).map(
		(id) => [
			id,
			{
				input: OpenLibraryEndpointInputSchemas[id],
				output: OpenLibraryEndpointOutputSchemas[id],
			},
		],
	),
) as Schemas satisfies RequiredPluginEndpointSchemas<
	typeof openlibraryEndpoints
>;

export function openlibrary<const T extends OpenLibraryPluginOptions>(
	options: OpenLibraryPluginOptions & T = {} as OpenLibraryPluginOptions & T,
): OpenLibraryPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'openlibrary',
		schema: OpenLibrarySchema,
		options,
		hooks: options.hooks,
		endpoints: openlibraryEndpoints,
		webhooks: {},
		endpointSchemas: openlibraryEndpointSchemas,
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
