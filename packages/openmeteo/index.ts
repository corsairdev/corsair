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
import { AuthMissingError } from 'corsair/core';
import { openmeteoEndpoints } from './endpoints';
import type { OpenMeteoOperation } from './endpoints/types';
import {
	OpenMeteoEndpointInputSchemas,
	OpenMeteoEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OpenMeteoSchema } from './schema';

export { OpenMeteoEndpointInputSchemas, OpenMeteoEndpointOutputSchemas };
export type {
	OpenMeteoEndpointInputs,
	OpenMeteoEndpointOutputs,
	OpenMeteoOperation,
} from './endpoints/types';

export const openmeteoAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type OpenMeteoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: OpenMeteoPlugin<OpenMeteoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof openmeteoEndpoints>;
};

export type OpenMeteoContext = CorsairPluginContext<
	typeof OpenMeteoSchema,
	OpenMeteoPluginOptions,
	undefined,
	typeof openmeteoAuthConfig
>;
export type OpenMeteoBoundEndpoints = BindEndpoints<typeof openmeteoEndpoints>;

export type OpenMeteoPlugin<T extends OpenMeteoPluginOptions> = CorsairPlugin<
	'openmeteo',
	typeof OpenMeteoSchema,
	typeof openmeteoEndpoints,
	{},
	T,
	'api_key',
	typeof openmeteoAuthConfig
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
	'weather.forecast': read(
		'Get current weather, 15-minute intervals, hourly forecasts and daily aggregates with selectable units.',
	),
	'weather.historical': read(
		'Read historical reanalysis for a date range on a Professional or Enterprise plan.',
	),
	'airQuality.forecast': read(
		'Get current and hourly pollutant concentrations, pollen and air quality indexes.',
	),
	'marine.forecast': read(
		'Read current sea conditions, hourly waves and daily marine forecasts.',
	),
	'floods.discharge': read(
		'Read daily river discharge estimates and GloFAS flood forecasts.',
	),
	'weather.ensemble': read(
		'Read ensemble forecasts by model and member on a Professional or Enterprise plan.',
	),
	'climate.projections': read(
		'Compare daily climate projections from CMIP6 models on a Professional or Enterprise plan.',
	),
	'places.search': read(
		'Find places by name or postcode with optional country and language filters.',
	),
	'places.get': read(
		'Look up a GeoNames location or administrative area by numeric ID.',
	),
	'elevation.get': read(
		'Get terrain elevation in meters for up to 100 paired coordinates.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof openmeteoEndpoints>;

type Schemas = {
	[K in OpenMeteoOperation]: {
		input: (typeof OpenMeteoEndpointInputSchemas)[K];
		output: (typeof OpenMeteoEndpointOutputSchemas)[K];
	};
};
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const openmeteoEndpointSchemas = Object.fromEntries(
	(Object.keys(OpenMeteoEndpointInputSchemas) as OpenMeteoOperation[]).map(
		(id) => [
			id,
			{
				input: OpenMeteoEndpointInputSchemas[id],
				output: OpenMeteoEndpointOutputSchemas[id],
			},
		],
	),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof openmeteoEndpoints>;

export function openmeteo<const T extends OpenMeteoPluginOptions>(
	incoming: OpenMeteoPluginOptions & T = {} as OpenMeteoPluginOptions & T,
): OpenMeteoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'openmeteo',
		authConfig: openmeteoAuthConfig,
		schema: OpenMeteoSchema,
		options,
		hooks: options.hooks,
		endpoints: openmeteoEndpoints,
		webhooks: {},
		endpointMeta: meta,
		endpointSchemas: openmeteoEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				OpenMeteoPluginOptions,
				typeof openmeteoAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let stored: string | null | undefined;
			try {
				stored = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const key = stored ?? (fallback ? options.key : undefined);
			if (!key?.trim() || /[\r\n]/.test(key))
				throw new AuthMissingError('openmeteo', 'api_key');
			return key.trim();
		},
	};
}
