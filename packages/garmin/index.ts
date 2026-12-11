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
	garminEndpointSchemas,
	garminEndpointsNested,
	garminEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	GarminEndpointInputs,
	GarminEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GarminSchema } from './schema';
import type { GarminRegion } from './target';

export type GarminPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * The default tenant's Garmin Connect Personal API key (Garmin Connect web
	 * > Settings > Personal API Key). The plugin trades it for a 24-hour
	 * bearer token and mints a new one when needed; the key never goes to the
	 * data routes.
	 */
	key?: string;
	/**
	 * `china` for a Garmin Connect account in China (`personal.connectapi.garmin.cn`),
	 * else `global`. Applies to the default tenant; other accounts store their
	 * own `region`.
	 */
	region?: GarminRegion;
	hooks?: InternalGarminPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof garminEndpointsNested>;
};

/**
 * One Personal API key per account (`api_key`), for that person's own data.
 * Each account may store its `region` (`global` or `china`), the Garmin
 * Connect host its data lives on.
 */
export const garminAuthConfig = {
	api_key: {
		account: ['region'] as const,
	},
} as const satisfies PluginAuthConfig;

export type GarminContext = CorsairPluginContext<
	typeof GarminSchema,
	GarminPluginOptions,
	undefined,
	typeof garminAuthConfig
>;

export type GarminKeyBuilderContext = KeyBuilderContext<
	GarminPluginOptions,
	typeof garminAuthConfig
>;

export type GarminBoundEndpoints = BindEndpoints<typeof garminEndpointsNested>;

export type GarminEndpoints = {
	[Id in keyof GarminEndpointOutputs]: CorsairEndpoint<
		GarminContext,
		GarminEndpointInputs[Id],
		GarminEndpointOutputs[Id]
	>;
};

export { garminEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const garminEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof garminEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseGarminPlugin<T extends GarminPluginOptions> = CorsairPlugin<
	'garmin',
	typeof GarminSchema,
	typeof garminEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof garminAuthConfig
>;

export type InternalGarminPlugin = BaseGarminPlugin<GarminPluginOptions>;

export type ExternalGarminPlugin<T extends GarminPluginOptions> =
	BaseGarminPlugin<T>;

export function garmin<const T extends GarminPluginOptions>(
	// Safe: every GarminPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: GarminPluginOptions & T = {} as GarminPluginOptions & T,
): ExternalGarminPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'garmin',
		schema: GarminSchema,
		options: options,
		hooks: options.hooks,
		endpoints: garminEndpointsNested,
		webhooks: {},
		authConfig: garminAuthConfig,
		endpointMeta: garminEndpointMeta,
		endpointSchemas: garminEndpointSchemas,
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
		keyBuilder: async (ctx: GarminKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The `key` option serves the default tenant only (X54).
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				return options.key;
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('garmin', 'api_key');
			return storedKey;
		},
	} satisfies InternalGarminPlugin;
}

export {
	createGarminOperation,
	GARMIN_OPERATION_IDS,
	getGarminInputSchema,
	getGarminOutputSchema,
	getGarminResultSchema,
} from './endpoints';
export type {
	GarminEndpointInputs,
	GarminEndpointOutputs,
	GarminJsonValue,
	GarminOperationId,
} from './endpoints/types';
export {
	GarminEndpointInputSchemas,
	GarminEndpointOutputSchemas,
} from './endpoints/types';
export type { GarminRegion } from './target';
export { GARMIN_HOSTS, GarminTokenError } from './target';
