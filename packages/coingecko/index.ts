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
import { tryGetStoredKey } from './client';
import {
	coingeckoEndpointSchemas,
	coingeckoEndpointsNested,
	coingeckoEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CoinGeckoEndpointInputs,
	CoinGeckoEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CoinGeckoSchema } from './schema';

export type CoinGeckoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A CoinGecko Demo API key from your developer dashboard. */
	key?: string;

	hooks?: InternalCoinGeckoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof coingeckoEndpointsNested>;
};

/** One API key per connected account, sent in the `x-cg-demo-api-key` header. */
export const coingeckoAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CoinGeckoContext = CorsairPluginContext<
	typeof CoinGeckoSchema,
	CoinGeckoPluginOptions,
	undefined,
	typeof coingeckoAuthConfig
>;

export type CoinGeckoKeyBuilderContext = KeyBuilderContext<
	CoinGeckoPluginOptions,
	typeof coingeckoAuthConfig
>;

export type CoinGeckoBoundEndpoints = BindEndpoints<
	typeof coingeckoEndpointsNested
>;

export type CoinGeckoEndpoints = {
	[Id in keyof CoinGeckoEndpointOutputs]: CorsairEndpoint<
		CoinGeckoContext,
		CoinGeckoEndpointInputs[Id],
		CoinGeckoEndpointOutputs[Id]
	>;
};

export { coingeckoEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const coingeckoEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof coingeckoEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCoinGeckoPlugin<T extends CoinGeckoPluginOptions> =
	CorsairPlugin<
		'coingecko',
		typeof CoinGeckoSchema,
		typeof coingeckoEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof coingeckoAuthConfig
	>;

export type InternalCoinGeckoPlugin =
	BaseCoinGeckoPlugin<CoinGeckoPluginOptions>;

export type ExternalCoinGeckoPlugin<T extends CoinGeckoPluginOptions> =
	BaseCoinGeckoPlugin<T>;

export function coingecko<const T extends CoinGeckoPluginOptions>(
	// Safe: every CoinGeckoPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CoinGeckoPluginOptions & T = {} as CoinGeckoPluginOptions &
		T,
): ExternalCoinGeckoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'coingecko',
		schema: CoinGeckoSchema,
		options: options,
		hooks: options.hooks,
		endpoints: coingeckoEndpointsNested,
		webhooks: {},
		authConfig: coingeckoAuthConfig,
		endpointMeta: coingeckoEndpointMeta,
		endpointSchemas: coingeckoEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: CoinGeckoKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) return options.key;

			// The public host accepts keyless requests to its public endpoints.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			return storedKey ?? '';
		},
	} satisfies InternalCoinGeckoPlugin;
}

export {
	COINGECKO_OPERATION_IDS,
	createCoinGeckoOperation,
	getCoinGeckoInputSchema,
	getCoinGeckoOutputSchema,
} from './endpoints';
export type {
	CoinGeckoEndpointInputs,
	CoinGeckoEndpointOutputs,
	CoinGeckoJsonValue,
	CoinGeckoOperationId,
} from './endpoints/types';
export {
	CoinGeckoEndpointInputSchemas,
	CoinGeckoEndpointOutputSchemas,
} from './endpoints/types';
