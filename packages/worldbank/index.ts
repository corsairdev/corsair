import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { worldbankEndpoints } from './endpoints';
import type { WorldBankOperation } from './endpoints/types';
import {
	WorldBankEndpointInputSchemas,
	WorldBankEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { WorldBankSchema } from './schema';

export { WorldBankEndpointInputSchemas, WorldBankEndpointOutputSchemas };
export type {
	WorldBankEndpointInputs,
	WorldBankEndpointOutputs,
	WorldBankOperation,
} from './endpoints/types';

export type WorldBankPluginOptions = {
	hooks?: WorldBankPlugin<WorldBankPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof worldbankEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type WorldBankContext = CorsairPluginContext<
	typeof WorldBankSchema,
	WorldBankPluginOptions
>;
export type WorldBankBoundEndpoints = BindEndpoints<typeof worldbankEndpoints>;
export type WorldBankPlugin<T extends WorldBankPluginOptions> = CorsairPlugin<
	'worldbank',
	typeof WorldBankSchema,
	typeof worldbankEndpoints,
	{},
	T,
	undefined
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
	'observations.list': read(
		'Read indicator values by country and period, with recent-value, gap filling and footnote options.',
	),
	'countries.list': read(
		'List economies and aggregates by region, income level or lending type.',
	),
	'countries.get': read(
		'Get a country or aggregate by two or three character code.',
	),
	'regions.list': read(
		'List World Bank regions and aggregates with their codes.',
	),
	'incomeLevels.list': read('List income groups for country filters.'),
	'lendingTypes.list': read('List lending types for country filters.'),
	'topics.list': read('Discover topics for filtering indicators.'),
	'indicators.list': read('Browse available indicators by source or topic.'),
	'indicators.get': read(
		'Get indicator definitions, sources, organizations and topic tags.',
	),
	'sources.list': read(
		'Browse data sources and check data and metadata availability.',
	),
	'sources.get': read(
		'Look up a data source by numeric ID and read its refresh date.',
	),
	'sources.concepts': read(
		'List dimensions in a source, such as Country, Series and Time.',
	),
	'metadata.types': read(
		'Discover metadata fields by source and optional concept.',
	),
	'metadata.get': read(
		'Get metadata for one or more countries, series or other concept values.',
	),
	'metadata.search': read(
		'Search source metadata text, optionally within a single concept.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof worldbankEndpoints>;

type Schemas = {
	[K in WorldBankOperation]: {
		input: (typeof WorldBankEndpointInputSchemas)[K];
		output: (typeof WorldBankEndpointOutputSchemas)[K];
	};
};
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const worldbankEndpointSchemas = Object.fromEntries(
	(Object.keys(WorldBankEndpointInputSchemas) as WorldBankOperation[]).map(
		(id) => [
			id,
			{
				input: WorldBankEndpointInputSchemas[id],
				output: WorldBankEndpointOutputSchemas[id],
			},
		],
	),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof worldbankEndpoints>;

export function worldbank<const T extends WorldBankPluginOptions>(
	options: WorldBankPluginOptions & T = {} as WorldBankPluginOptions & T,
): WorldBankPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'worldbank',
		schema: WorldBankSchema,
		options,
		hooks: options.hooks,
		endpoints: worldbankEndpoints,
		webhooks: {},
		endpointSchemas: worldbankEndpointSchemas,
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
