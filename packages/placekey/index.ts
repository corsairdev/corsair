import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { PlacekeyContext } from './context';
import {
	geocodeFromAddress,
	placekeyFromAddress,
	placekeyFromCoordinates,
	placekeyGet,
	placekeysBulk,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PlacekeySchema } from './schema';

export type { PlacekeyContext };

const placekeyEndpointsNested = {
	placekey: {
		get: placekeyGet,
		fromAddress: placekeyFromAddress,
		fromCoordinates: placekeyFromCoordinates,
	},
	placekeys: { bulk: placekeysBulk },
	geocode: { fromAddress: geocodeFromAddress },
} as const;

const placekeyWebhooksNested = {} as const;

export const placekeyEndpointSchemas = {
	'placekey.get': {
		input: EndpointInputSchemas['placekey.get'],
		output: EndpointOutputSchemas['placekey.get'],
	},
	'placekey.fromAddress': {
		input: EndpointInputSchemas['placekey.fromAddress'],
		output: EndpointOutputSchemas['placekey.fromAddress'],
	},
	'placekey.fromCoordinates': {
		input: EndpointInputSchemas['placekey.fromCoordinates'],
		output: EndpointOutputSchemas['placekey.fromCoordinates'],
	},
	'placekeys.bulk': {
		input: EndpointInputSchemas['placekeys.bulk'],
		output: EndpointOutputSchemas['placekeys.bulk'],
	},
	'geocode.fromAddress': {
		input: EndpointInputSchemas['geocode.fromAddress'],
		output: EndpointOutputSchemas['geocode.fromAddress'],
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof placekeyEndpointsNested
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

// Every operation is a metered read: each query is one lookup against the
// daily quota (10,000 a rolling day on Free), and geocode is one more.
const placekeyEndpointMeta = {
	'placekey.get': read(
		'Get the Placekey for one place from any mix of name, address, coordinates and business details (phone, website, NAICS/MCC code, store id). fields adds address/building Placekeys, confidence, normalized address, geocode, parcel ids and GERS. A query that cannot be matched comes back with error instead of placekey.',
	),
	'placekey.fromAddress': read(
		'Get the Placekey for a street address, optionally with a place name for a point of interest. Needs region and country plus city or postal code.',
	),
	'placekey.fromCoordinates': read(
		'Get the Where part of a Placekey (the hexagon, e.g. @5vg-82n-kzz) for a latitude and longitude.',
	),
	'placekeys.bulk': read(
		'Get Placekeys for up to 100 places in one request. Each query counts as a lookup; answers come back in order with query_id.',
	),
	'geocode.fromAddress': read(
		'Get the Placekey plus latitude/longitude and precision (geocode.location, geocode.location_type) for an address. Uses two lookups.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof placekeyEndpointsNested>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const placekeyAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type PlacekeyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalPlacekeyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof placekeyEndpointsNested>;
};

export type PlacekeyKeyBuilderContext =
	KeyBuilderContext<PlacekeyPluginOptions>;

export type BasePlacekeyPlugin<T extends PlacekeyPluginOptions> = CorsairPlugin<
	'placekey',
	typeof PlacekeySchema,
	typeof placekeyEndpointsNested,
	typeof placekeyWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalPlacekeyPlugin = BasePlacekeyPlugin<PlacekeyPluginOptions>;
export type ExternalPlacekeyPlugin<T extends PlacekeyPluginOptions> =
	BasePlacekeyPlugin<T>;

export function placekey<const T extends PlacekeyPluginOptions>(
	incomingOptions: PlacekeyPluginOptions & T = {} as PlacekeyPluginOptions & T,
): ExternalPlacekeyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'placekey',
		authConfig: placekeyAuthConfig,
		schema: PlacekeySchema,
		options,
		hooks: options.hooks,
		endpoints: placekeyEndpointsNested,
		webhooks: placekeyWebhooksNested,
		endpointMeta: placekeyEndpointMeta,
		endpointSchemas: placekeyEndpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: PlacekeyKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('placekey', 'api_key');
				return key;
			}
			if (source === 'endpoint')
				throw new AuthMissingError('placekey', 'api_key');
			return '';
		},
	} satisfies InternalPlacekeyPlugin;
}
