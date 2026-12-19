import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { arxivEndpoints } from './endpoints';
import type { ArxivOperation } from './endpoints/types';
import {
	ArxivEndpointInputSchemas,
	ArxivEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ArxivSchema } from './schema';

export { ArxivEndpointInputSchemas, ArxivEndpointOutputSchemas };
export type {
	ArxivEndpointInputs,
	ArxivEndpointOutputs,
	ArxivOperation,
} from './endpoints/types';

export type ArxivPluginOptions = {
	hooks?: ArxivPlugin<ArxivPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof arxivEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type ArxivContext = CorsairPluginContext<
	typeof ArxivSchema,
	ArxivPluginOptions
>;
export type ArxivBoundEndpoints = BindEndpoints<typeof arxivEndpoints>;
export type ArxivPlugin<T extends ArxivPluginOptions> = CorsairPlugin<
	'arxiv',
	typeof ArxivSchema,
	typeof arxivEndpoints,
	{},
	T,
	undefined
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
	'papers.get': read(
		'Read one arXiv paper by modern or legacy ID. Add a version suffix to retrieve a particular revision.',
	),
	'papers.batch': read(
		'Retrieve metadata for up to 50 identifiers in one request. Match entries by ID because results can be missing or reordered.',
	),
	'papers.search': read(
		'Run an arXiv field or Boolean query with sorting and pagination. Optionally constrain matches to a list of IDs.',
	),
	'papers.find': read(
		'Combine title, author, abstract or journal phrases with a category and inclusive UTC submission dates.',
	),
	'feeds.announcements': read(
		'Read the current Atom announcement feed for one or more archives or subject classes, including replacements and cross-listings.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof arxivEndpoints>;

type Schemas = {
	[K in ArxivOperation]: {
		input: (typeof ArxivEndpointInputSchemas)[K];
		output: (typeof ArxivEndpointOutputSchemas)[K];
	};
};
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const arxivEndpointSchemas = Object.fromEntries(
	(Object.keys(ArxivEndpointInputSchemas) as ArxivOperation[]).map((id) => [
		id,
		{
			input: ArxivEndpointInputSchemas[id],
			output: ArxivEndpointOutputSchemas[id],
		},
	]),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof arxivEndpoints>;

export function arxiv<const T extends ArxivPluginOptions>(
	options: ArxivPluginOptions & T = {} as ArxivPluginOptions & T,
): ArxivPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'arxiv',
		schema: ArxivSchema,
		options,
		hooks: options.hooks,
		endpoints: arxivEndpoints,
		webhooks: {},
		endpointSchemas: arxivEndpointSchemas,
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
