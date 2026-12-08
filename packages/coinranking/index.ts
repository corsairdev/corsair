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
	coinrankingEndpointSchemas,
	coinrankingEndpointsNested,
	coinrankingEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CoinrankingEndpointInputs,
	CoinrankingEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CoinrankingSchema } from './schema';

export type CoinrankingPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Copy your API key from the Coinranking API dashboard. */
	key?: string;
	/**
	 * Override the Coinranking API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalCoinrankingPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof coinrankingEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const coinrankingAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CoinrankingContext = CorsairPluginContext<
	typeof CoinrankingSchema,
	CoinrankingPluginOptions,
	undefined,
	typeof coinrankingAuthConfig
>;

export type CoinrankingKeyBuilderContext = KeyBuilderContext<
	CoinrankingPluginOptions,
	typeof coinrankingAuthConfig
>;

export type CoinrankingBoundEndpoints = BindEndpoints<
	typeof coinrankingEndpointsNested
>;

export type CoinrankingEndpoints = {
	[Id in keyof CoinrankingEndpointOutputs]: CorsairEndpoint<
		CoinrankingContext,
		CoinrankingEndpointInputs[Id],
		CoinrankingEndpointOutputs[Id]
	>;
};

export { coinrankingEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const coinrankingEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof coinrankingEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCoinrankingPlugin<T extends CoinrankingPluginOptions> =
	CorsairPlugin<
		'coinranking',
		typeof CoinrankingSchema,
		typeof coinrankingEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof coinrankingAuthConfig
	>;

export type InternalCoinrankingPlugin =
	BaseCoinrankingPlugin<CoinrankingPluginOptions>;

export type ExternalCoinrankingPlugin<T extends CoinrankingPluginOptions> =
	BaseCoinrankingPlugin<T>;

export function coinranking<const T extends CoinrankingPluginOptions>(
	// Safe: every CoinrankingPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CoinrankingPluginOptions &
		T = {} as CoinrankingPluginOptions & T,
): ExternalCoinrankingPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'coinranking',
		schema: CoinrankingSchema,
		options: options,
		hooks: options.hooks,
		endpoints: coinrankingEndpointsNested,
		webhooks: {},
		authConfig: coinrankingAuthConfig,
		endpointMeta: coinrankingEndpointMeta,
		endpointSchemas: coinrankingEndpointSchemas,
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
		keyBuilder: async (ctx: CoinrankingKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('coinranking', 'api_key');
			return storedKey;
		},
	} satisfies InternalCoinrankingPlugin;
}

export {
	COINRANKING_OPERATION_IDS,
	createCoinrankingOperation,
	getCoinrankingInputSchema,
	getCoinrankingOutputSchema,
} from './endpoints';
export type {
	CoinrankingEndpointInputs,
	CoinrankingEndpointOutputs,
	CoinrankingJsonValue,
	CoinrankingOperationId,
} from './endpoints/types';
export {
	CoinrankingEndpointInputSchemas,
	CoinrankingEndpointOutputSchemas,
} from './endpoints/types';
