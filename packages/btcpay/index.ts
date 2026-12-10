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
	btcpayEndpointMeta as generatedEndpointMeta,
	btcpayEndpointSchemas,
	btcpayEndpointsNested,
} from './endpoints/catalog';
import type {
	BtcpayEndpointInputs,
	BtcpayEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BtcpaySchema } from './schema';

export type BtcpayPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A BTCPay Server API key (Account > Manage Account > API keys, limited to the stores and permissions you pick), sent as `Authorization: token <key>`. */
	key?: string;
	/**
	 * BTCPay Server is self-hosted: each account stores its server's URL (https://btcpay.example.com); the default tenant may pass it as the serverUrl option.
	 */
	baseUrl?: string;
	hooks?: InternalBtcpayPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof btcpayEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const btcpayAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BtcpayContext = CorsairPluginContext<
	typeof BtcpaySchema,
	BtcpayPluginOptions,
	undefined,
	typeof btcpayAuthConfig
>;

export type BtcpayKeyBuilderContext = KeyBuilderContext<
	BtcpayPluginOptions,
	typeof btcpayAuthConfig
>;

export type BtcpayBoundEndpoints = BindEndpoints<
	typeof btcpayEndpointsNested
>;

export type BtcpayEndpoints = {
	[Id in keyof BtcpayEndpointOutputs]: CorsairEndpoint<
		BtcpayContext,
		BtcpayEndpointInputs[Id],
		BtcpayEndpointOutputs[Id]
	>;
};

export { btcpayEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const btcpayEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof btcpayEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBtcpayPlugin<T extends BtcpayPluginOptions> =
	CorsairPlugin<
		'btcpay',
		typeof BtcpaySchema,
		typeof btcpayEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof btcpayAuthConfig
	>;

export type InternalBtcpayPlugin =
	BaseBtcpayPlugin<BtcpayPluginOptions>;

export type ExternalBtcpayPlugin<T extends BtcpayPluginOptions> =
	BaseBtcpayPlugin<T>;

export function btcpay<const T extends BtcpayPluginOptions>(
	// Safe: every BtcpayPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BtcpayPluginOptions & T = {} as BtcpayPluginOptions &
		T,
): ExternalBtcpayPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'btcpay',
		schema: BtcpaySchema,
		options: options,
		hooks: options.hooks,
		endpoints: btcpayEndpointsNested,
		webhooks: {},
		authConfig: btcpayAuthConfig,
		endpointMeta: btcpayEndpointMeta,
		endpointSchemas: btcpayEndpointSchemas,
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
		keyBuilder: async (ctx: BtcpayKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('btcpay', 'api_key');
			return storedKey;
		},
	} satisfies InternalBtcpayPlugin;
}

export {
	createBtcpayOperation,
	getBtcpayInputSchema,
	getBtcpayOutputSchema,
	BTCPAY_OPERATION_IDS,
} from './endpoints';
export type {
	BtcpayEndpointInputs,
	BtcpayEndpointOutputs,
	BtcpayJsonValue,
	BtcpayOperationId,
} from './endpoints/types';
export {
	BtcpayEndpointInputSchemas,
	BtcpayEndpointOutputSchemas,
} from './endpoints/types';
