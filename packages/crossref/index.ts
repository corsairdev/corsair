import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { crossrefEndpoints } from './endpoints';
import type { CrossrefOperation } from './endpoints/types';
import {
	CrossrefEndpointInputSchemas,
	CrossrefEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CrossrefSchema } from './schema';

export { CrossrefEndpointInputSchemas, CrossrefEndpointOutputSchemas };
export type {
	CrossrefEndpointInputs,
	CrossrefEndpointOutputs,
	CrossrefOperation,
} from './endpoints/types';

export type CrossrefPluginOptions = {
	hooks?: CrossrefPlugin<CrossrefPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof crossrefEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type CrossrefContext = CorsairPluginContext<
	typeof CrossrefSchema,
	CrossrefPluginOptions
>;
export type CrossrefBoundEndpoints = BindEndpoints<typeof crossrefEndpoints>;
export type CrossrefPlugin<T extends CrossrefPluginOptions> = CorsairPlugin<
	'crossref',
	typeof CrossrefSchema,
	typeof crossrefEndpoints,
	{},
	T,
	undefined
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
	'works.get': read(
		'Look up a DOI for its publication dates, titles, contributors, references, licenses and citation counts.',
	),
	'works.agency': read(
		'Identify the DOI registration agency before choosing a metadata service.',
	),
	'works.search': read(
		'Search works by citation, title, author or affiliation. Filter, facet and sort the results or count matches with zero rows.',
	),
	'journals.get': read('Retrieve a journal by print or electronic ISSN.'),
	'journals.works': read(
		'Find works in one journal, with work filters, sorting and pagination.',
	),
	'journals.search': read(
		'Search journal titles and see publishers, ISSNs and deposit totals.',
	),
	'members.get': read(
		'Retrieve a depositing member and its metadata coverage.',
	),
	'members.works': read(
		'Find works deposited by a member, with work filters, sorting and pagination.',
	),
	'members.search': read(
		'Search depositing organizations by name. Filter by prefix or other member criteria.',
	),
	'funders.get': read(
		'Retrieve a funding organization with its alternate names and hierarchy.',
	),
	'funders.works': read(
		'Find works acknowledging a funder, with work filters, sorting and pagination.',
	),
	'funders.search': read(
		'Search the Funder Registry by name or limit results with a location filter.',
	),
	'prefixes.get': read('Retrieve the member associated with a DOI prefix.'),
	'prefixes.works': read(
		'Find works registered under a DOI prefix, with work filters, sorting and pagination.',
	),
	'types.get': read('Retrieve a work type and its display label.'),
	'types.works': read(
		'Find works of a specific publication type, with work filters, sorting and pagination.',
	),
	'types.list': read(
		'Browse Crossref publication types and their machine-readable IDs.',
	),
	'licenses.list': read(
		'Find license URLs deposited with works and the number of works linked to each license.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof crossrefEndpoints>;

type Schemas = {
	[K in CrossrefOperation]: {
		input: (typeof CrossrefEndpointInputSchemas)[K];
		output: (typeof CrossrefEndpointOutputSchemas)[K];
	};
};
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const crossrefEndpointSchemas = Object.fromEntries(
	(Object.keys(CrossrefEndpointInputSchemas) as CrossrefOperation[]).map(
		(id) => [
			id,
			{
				input: CrossrefEndpointInputSchemas[id],
				output: CrossrefEndpointOutputSchemas[id],
			},
		],
	),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof crossrefEndpoints>;

export function crossref<const T extends CrossrefPluginOptions>(
	options: CrossrefPluginOptions & T = {} as CrossrefPluginOptions & T,
): CrossrefPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'crossref',
		schema: CrossrefSchema,
		options,
		hooks: options.hooks,
		endpoints: crossrefEndpoints,
		webhooks: {},
		endpointSchemas: crossrefEndpointSchemas,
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
