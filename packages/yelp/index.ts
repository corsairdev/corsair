import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';
import {
	yelpEndpointMeta as generatedEndpointMeta,
	yelpEndpointSchemas,
	yelpEndpointsNested,
} from './endpoints/catalog';
import type {
	YelpEndpointInputs,
	YelpEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { YelpSchema } from './schema';

export type YelpPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** The private API key from your Yelp Places application. */
	key?: string;
	hooks?: InternalYelpPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof yelpEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const yelpAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type YelpContext = CorsairPluginContext<
	typeof YelpSchema,
	YelpPluginOptions,
	undefined,
	typeof yelpAuthConfig
>;

export type YelpKeyBuilderContext = KeyBuilderContext<
	YelpPluginOptions,
	typeof yelpAuthConfig
>;

export type YelpBoundEndpoints = BindEndpoints<typeof yelpEndpointsNested>;

export type YelpEndpoints = {
	[Id in keyof YelpEndpointOutputs]: CorsairEndpoint<
		YelpContext,
		YelpEndpointInputs[Id],
		YelpEndpointOutputs[Id]
	>;
};

export { yelpEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const yelpEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof yelpEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseYelpPlugin<T extends YelpPluginOptions> = CorsairPlugin<
	'yelp',
	typeof YelpSchema,
	typeof yelpEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof yelpAuthConfig
>;

export type InternalYelpPlugin = BaseYelpPlugin<YelpPluginOptions>;

export type ExternalYelpPlugin<T extends YelpPluginOptions> = BaseYelpPlugin<T>;

export function yelp<const T extends YelpPluginOptions>(
	// Safe: every YelpPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: YelpPluginOptions & T = {} as YelpPluginOptions & T,
): ExternalYelpPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'yelp',
		schema: YelpSchema,
		options: options,
		hooks: options.hooks,
		endpoints: yelpEndpointsNested,
		webhooks: {},
		authConfig: yelpAuthConfig,
		endpointMeta: yelpEndpointMeta,
		endpointSchemas: yelpEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(specificDefaults).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: YelpKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('yelp', 'api_key');
			return storedKey;
		},
	} satisfies InternalYelpPlugin;
}

export {
	createYelpOperation,
	getYelpInputSchema,
	getYelpOutputSchema,
	YELP_OPERATION_IDS,
} from './endpoints';
export type {
	YelpEndpointInputs,
	YelpEndpointOutputs,
	YelpJsonValue,
	YelpOperationId,
} from './endpoints/types';
export {
	YelpEndpointInputSchemas,
	YelpEndpointOutputSchemas,
} from './endpoints/types';
