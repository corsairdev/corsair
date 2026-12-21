import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { eurostatEndpoints } from './endpoints';
import type { EurostatOperation } from './endpoints/types';
import {
	EurostatEndpointInputSchemas,
	EurostatEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { EurostatSchema } from './schema';

export { EurostatEndpointInputSchemas, EurostatEndpointOutputSchemas };
export type {
	EurostatEndpointInputs,
	EurostatEndpointOutputs,
	EurostatOperation,
} from './endpoints/types';

export type EurostatPluginOptions = {
	hooks?: EurostatPlugin<EurostatPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof eurostatEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type EurostatContext = CorsairPluginContext<
	typeof EurostatSchema,
	EurostatPluginOptions
>;
export type EurostatBoundEndpoints = BindEndpoints<typeof eurostatEndpoints>;
export type EurostatPlugin<T extends EurostatPluginOptions> = CorsairPlugin<
	'eurostat',
	typeof EurostatSchema,
	typeof eurostatEndpoints,
	{},
	T,
	undefined
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
	'data.get': read(
		'Get a filtered JSON-stat dataset with dimensions, category labels, sparse values, flags and metadata.',
	),
	'observations.list': read(
		'Decode filtered JSON-stat values into paged observations with dimension codes and status flags.',
	),
	'datasets.search': read(
		'Search dataset and predefined table titles and codes in the Eurostat catalogue.',
	),
	'datasets.get': read(
		'Read a dataflow name, description and reference to its SDMX data structure.',
	),
	'structures.get': read(
		'List dimensions and attributes of a data structure, including code list IDs and versions.',
	),
	'codelists.get': read(
		'Browse or search the codes and translated labels of an SDMX code list.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof eurostatEndpoints>;

type Schemas = {
	[K in EurostatOperation]: {
		input: (typeof EurostatEndpointInputSchemas)[K];
		output: (typeof EurostatEndpointOutputSchemas)[K];
	};
};
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const eurostatEndpointSchemas = Object.fromEntries(
	(Object.keys(EurostatEndpointInputSchemas) as EurostatOperation[]).map(
		(id) => [
			id,
			{
				input: EurostatEndpointInputSchemas[id],
				output: EurostatEndpointOutputSchemas[id],
			},
		],
	),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof eurostatEndpoints>;

export function eurostat<const T extends EurostatPluginOptions>(
	options: EurostatPluginOptions & T = {} as EurostatPluginOptions & T,
): EurostatPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'eurostat',
		schema: EurostatSchema,
		options,
		hooks: options.hooks,
		endpoints: eurostatEndpoints,
		webhooks: {},
		endpointSchemas: eurostatEndpointSchemas,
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
