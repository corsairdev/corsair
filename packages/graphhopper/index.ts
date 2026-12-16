import type {
	AuthTypes,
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
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';
import { graphhopperEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GraphhopperSchema } from './schema';

export type GraphhopperPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** GraphHopper API key sent as the key query parameter. */
	key?: string;
	hooks?: InternalGraphhopperPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof graphhopperEndpointsNested>;
};

export const graphhopperAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type GraphhopperContext = CorsairPluginContext<
	typeof GraphhopperSchema,
	GraphhopperPluginOptions,
	undefined,
	typeof graphhopperAuthConfig
>;

export type GraphhopperKeyBuilderContext = KeyBuilderContext<
	GraphhopperPluginOptions,
	typeof graphhopperAuthConfig
>;

const ids = [
	'routes.get',
	'routes.post',
	'matrix.get',
	'matrix.calculate',
	'matrix.submit',
	'matrix.solution',
	'geocode.search',
	'isochrones.get',
	'match.gpx',
	'profiles.list',
	'cluster.capacity',
	'cluster.solution',
	'vrp.post',
] as const;

export const graphhopperEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof graphhopperEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;

export const graphhopperEndpointMeta = {
	'routes.get': read('Calculate a route'),
	'routes.post': write('Calculate a route from a JSON request'),
	'matrix.get': read('Calculate a travel-time matrix'),
	'matrix.calculate': write('Calculate a travel-time matrix from JSON'),
	'matrix.submit': write('Submit an asynchronous matrix job'),
	'matrix.solution': read('Read a matrix job status'),
	'geocode.search': read('Geocode a place name'),
	'isochrones.get': read('Count isochrone polygons for a point'),
	'match.gpx': write('Match a GPX track to the road network'),
	'profiles.list': read('List custom routing profiles'),
	'cluster.capacity': write('Cluster stops by capacity'),
	'cluster.solution': read('Read a clustering job status'),
	'vrp.post': write('Solve a vehicle routing problem'),
} as const satisfies RequiredPluginEndpointMeta<
	typeof graphhopperEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseGraphhopperPlugin<T extends GraphhopperPluginOptions> =
	CorsairPlugin<
		'graphhopper',
		typeof GraphhopperSchema,
		typeof graphhopperEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof graphhopperAuthConfig
	>;

export type InternalGraphhopperPlugin =
	BaseGraphhopperPlugin<GraphhopperPluginOptions>;
export type ExternalGraphhopperPlugin<T extends GraphhopperPluginOptions> =
	BaseGraphhopperPlugin<T>;

export function graphhopper<const T extends GraphhopperPluginOptions>(
	incomingOptions: GraphhopperPluginOptions &
		T = {} as GraphhopperPluginOptions & T,
): ExternalGraphhopperPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'graphhopper',
		authConfig: graphhopperAuthConfig,
		schema: GraphhopperSchema,
		options,
		hooks: options.hooks,
		endpoints: graphhopperEndpointsNested,
		webhooks: {},
		endpointMeta: graphhopperEndpointMeta,
		endpointSchemas: graphhopperEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: GraphhopperKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			if (fallback && options.key?.trim()) return options.key.trim();
			throw new AuthMissingError('graphhopper', 'api_key');
		},
	} satisfies InternalGraphhopperPlugin;
}
