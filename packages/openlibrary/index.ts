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

export const openlibraryAuthConfig = {
	api_key: { account: ['api_secret'] as const },
} as const satisfies PluginAuthConfig;
export type OpenLibraryPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Internet Archive S3 access key for your linked Open Library account. */
	key?: string;
	/** Matching Internet Archive S3 secret. */
	apiSecret?: string;
	hooks?: OpenLibraryPlugin<OpenLibraryPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof openlibraryEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type OpenLibraryContext = CorsairPluginContext<
	typeof OpenLibrarySchema,
	OpenLibraryPluginOptions,
	undefined,
	typeof openlibraryAuthConfig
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
		'api_key',
		typeof openlibraryAuthConfig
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
	'works.trending': read(
		'Browse popular books for a time period. Page numbers start at one.',
	),
	'editions.search': read(
		'Search editions and optionally narrow the results by work ID or language.',
	),
	'subjects.search': read(
		'Find matching subject headings and their work counts.',
	),
	'lists.search': read(
		'Search for public lists and find their owners and list IDs.',
	),
	'lists.byUser': read('Browse public lists belonging to a reader.'),
	'lists.containing': read(
		'Find lists that include a work, edition, author or subject.',
	),
	'lists.get': read(
		'Read a personal or community list’s description, size and revision.',
	),
	'lists.seeds': read(
		'Read the works, editions, authors and subjects selected for a list.',
	),
	'lists.editions': read('Page through editions associated with a list.'),
	'lists.subjects': read(
		'See common topics, people, times and places in a list.',
	),
	'readingLog.get': read(
		'Browse a public reading shelf, optionally filtering by search text.',
	),
	'changes.recent': read(
		'Read recent catalog changes by date and kind. Omits IP addresses, comments and raw edit data.',
	),
	'account.check': read(
		'Verify the Internet Archive key pair and return the linked Open Library username.',
	),
	'lists.create': {
		riskLevel: 'destructive',
		description:
			'Create a public list on the connected reader’s profile, optionally with tags and initial entries.',
	},
	'lists.updateSeeds': {
		riskLevel: 'destructive',
		description:
			'Add or remove entries in a public list owned by the connected reader.',
	},
	'lists.delete': {
		riskLevel: 'destructive',
		description: 'Delete a public list owned by the connected reader.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof openlibraryEndpoints>;

type Schemas = {
	[K in OpenLibraryOperation]: {
		input: (typeof OpenLibraryEndpointInputSchemas)[K];
		output: (typeof OpenLibraryEndpointOutputSchemas)[K];
	};
};
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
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

type KeyContext = KeyBuilderContext<
	OpenLibraryPluginOptions,
	typeof openlibraryAuthConfig
>;
async function stored(
	read: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await read();
	} catch (error) {
		if (
			error instanceof Error &&
			/^(No DEK found for account|Account not found for tenant)/.test(
				error.message,
			)
		)
			return undefined;
		throw new Error('Could not read the stored Open Library credentials');
	}
}
function restricted(id?: string) {
	return (
		id === 'account.check' ||
		meta[id as OpenLibraryOperation]?.riskLevel === 'destructive'
	);
}
export function openlibrary<const T extends OpenLibraryPluginOptions>(
	incoming: OpenLibraryPluginOptions & T = {} as OpenLibraryPluginOptions & T,
): OpenLibraryPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'openlibrary',
		authConfig: openlibraryAuthConfig,
		schema: OpenLibrarySchema,
		options,
		hooks: options.hooks,
		endpoints: openlibraryEndpoints,
		webhooks: {},
		endpointSchemas: openlibraryEndpointSchemas,
		endpointMeta: meta,
		errorHandlers: {
			OPENLIBRARY_AUTHENTICATED: {
				match: (_, ctx) => restricted(ctx.operation),
				handler: DEFAULT.handler,
			},
			...Object.fromEntries(
				Object.entries(caller).filter(
					([id]) => id !== 'OPENLIBRARY_AUTHENTICATED',
				),
			),
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			if (source !== 'endpoint' || !restricted(ctx.meteredOperationId))
				return '';
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const [access, secret] = await Promise.all([
				stored(() => ctx.keys?.get_api_key?.()),
				stored(() => ctx.keys?.get_api_secret?.()),
			]);
			return JSON.stringify(
				fallback && access == null && secret == null
					? { access: options.key, secret: options.apiSecret }
					: { access, secret },
			);
		},
	};
}
