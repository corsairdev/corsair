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
	enrichlayerEndpointSchemas,
	enrichlayerEndpointsNested,
	enrichlayerEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	EnrichLayerEndpointInputs,
	EnrichLayerEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { EnrichLayerSchema } from './schema';

export type EnrichLayerPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key from the Enrich Layer dashboard. */
	key?: string;
	hooks?: InternalEnrichLayerPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof enrichlayerEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const enrichlayerAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type EnrichLayerContext = CorsairPluginContext<
	typeof EnrichLayerSchema,
	EnrichLayerPluginOptions,
	undefined,
	typeof enrichlayerAuthConfig
>;

export type EnrichLayerKeyBuilderContext = KeyBuilderContext<
	EnrichLayerPluginOptions,
	typeof enrichlayerAuthConfig
>;

export type EnrichLayerBoundEndpoints = BindEndpoints<
	typeof enrichlayerEndpointsNested
>;

export type EnrichLayerEndpoints = {
	[Id in keyof EnrichLayerEndpointOutputs]: CorsairEndpoint<
		EnrichLayerContext,
		EnrichLayerEndpointInputs[Id],
		EnrichLayerEndpointOutputs[Id]
	>;
};

export { enrichlayerEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const enrichlayerEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof enrichlayerEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseEnrichLayerPlugin<T extends EnrichLayerPluginOptions> =
	CorsairPlugin<
		'enrichlayer',
		typeof EnrichLayerSchema,
		typeof enrichlayerEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof enrichlayerAuthConfig
	>;

export type InternalEnrichLayerPlugin =
	BaseEnrichLayerPlugin<EnrichLayerPluginOptions>;

export type ExternalEnrichLayerPlugin<T extends EnrichLayerPluginOptions> =
	BaseEnrichLayerPlugin<T>;

export function enrichlayer<const T extends EnrichLayerPluginOptions>(
	// Safe: every EnrichLayerPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: EnrichLayerPluginOptions &
		T = {} as EnrichLayerPluginOptions & T,
): ExternalEnrichLayerPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'enrichlayer',
		schema: EnrichLayerSchema,
		options: options,
		hooks: options.hooks,
		endpoints: enrichlayerEndpointsNested,
		webhooks: {},
		authConfig: enrichlayerAuthConfig,
		endpointMeta: enrichlayerEndpointMeta,
		endpointSchemas: enrichlayerEndpointSchemas,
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
		keyBuilder: async (ctx: EnrichLayerKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('enrichlayer', 'api_key');
			return storedKey;
		},
	} satisfies InternalEnrichLayerPlugin;
}

export {
	createEnrichLayerOperation,
	ENRICHLAYER_OPERATION_IDS,
	getEnrichLayerInputSchema,
	getEnrichLayerOutputSchema,
} from './endpoints';
export type {
	EnrichLayerEndpointInputs,
	EnrichLayerEndpointOutputs,
	EnrichLayerJsonValue,
	EnrichLayerOperationId,
} from './endpoints/types';
export {
	EnrichLayerEndpointInputSchemas,
	EnrichLayerEndpointOutputSchemas,
} from './endpoints/types';
