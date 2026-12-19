import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { usgsearthquakesEndpoints } from './endpoints';
import type { USGSEarthquakesOperation } from './endpoints/types';
import {
	USGSEarthquakesEndpointInputSchemas,
	USGSEarthquakesEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { USGSEarthquakesSchema } from './schema';

export {
	USGSEarthquakesEndpointInputSchemas,
	USGSEarthquakesEndpointOutputSchemas,
};
export type {
	USGSEarthquakesEndpointInputs,
	USGSEarthquakesEndpointOutputs,
	USGSEarthquakesOperation,
} from './endpoints/types';

export type USGSEarthquakesPluginOptions = {
	hooks?: USGSEarthquakesPlugin<USGSEarthquakesPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof usgsearthquakesEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type USGSEarthquakesContext = CorsairPluginContext<
	typeof USGSEarthquakesSchema,
	USGSEarthquakesPluginOptions
>;
export type USGSEarthquakesBoundEndpoints = BindEndpoints<
	typeof usgsearthquakesEndpoints
>;
export type USGSEarthquakesPlugin<T extends USGSEarthquakesPluginOptions> =
	CorsairPlugin<
		'usgsearthquakes',
		typeof USGSEarthquakesSchema,
		typeof usgsearthquakesEndpoints,
		{},
		T,
		undefined
	>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
	'events.search': read(
		'Search the earthquake catalog by time, area, magnitude, depth, intensity, contributor or product with one-based pagination.',
	),
	'events.count': read(
		'Count matching events before requesting the catalog and check the service limit.',
	),
	'events.get': read(
		'Read a single event with contributing products and links to associated files by event ID.',
	),
	'feeds.summary': read(
		'Get the USGS real-time summary feed for the past hour, day, week or 30 days by magnitude or significance.',
	),
	'catalogs.list': read(
		'List available catalog codes for filtering USGS searches.',
	),
	'contributors.list': read(
		'List contributing networks and organizations by code.',
	),
	'service.version': read(
		'Read the full version number of the USGS FDSN event service.',
	),
} as const satisfies RequiredPluginEndpointMeta<
	typeof usgsearthquakesEndpoints
>;

type Schemas = {
	[K in USGSEarthquakesOperation]: {
		input: (typeof USGSEarthquakesEndpointInputSchemas)[K];
		output: (typeof USGSEarthquakesEndpointOutputSchemas)[K];
	};
};
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const usgsearthquakesEndpointSchemas = Object.fromEntries(
	(
		Object.keys(
			USGSEarthquakesEndpointInputSchemas,
		) as USGSEarthquakesOperation[]
	).map((id) => [
		id,
		{
			input: USGSEarthquakesEndpointInputSchemas[id],
			output: USGSEarthquakesEndpointOutputSchemas[id],
		},
	]),
) as Schemas satisfies RequiredPluginEndpointSchemas<
	typeof usgsearthquakesEndpoints
>;

export function usgsearthquakes<const T extends USGSEarthquakesPluginOptions>(
	options: USGSEarthquakesPluginOptions &
		T = {} as USGSEarthquakesPluginOptions & T,
): USGSEarthquakesPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'usgsearthquakes',
		schema: USGSEarthquakesSchema,
		options,
		hooks: options.hooks,
		endpoints: usgsearthquakesEndpoints,
		webhooks: {},
		endpointSchemas: usgsearthquakesEndpointSchemas,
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
