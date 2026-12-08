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
	currencyapiEndpointSchemas,
	currencyapiEndpointsNested,
	currencyapiEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CurrencyapiEndpointInputs,
	CurrencyapiEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CurrencyapiSchema } from './schema';

export type CurrencyapiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Copy your API key from the currencyapi dashboard. */
	key?: string;
	/**
	 * Override the currencyapi API base URL, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalCurrencyapiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof currencyapiEndpointsNested>;
};

/** One API key per connected account, sent in the `apikey` query parameter. */
export const currencyapiAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CurrencyapiContext = CorsairPluginContext<
	typeof CurrencyapiSchema,
	CurrencyapiPluginOptions,
	undefined,
	typeof currencyapiAuthConfig
>;

export type CurrencyapiKeyBuilderContext = KeyBuilderContext<
	CurrencyapiPluginOptions,
	typeof currencyapiAuthConfig
>;

export type CurrencyapiBoundEndpoints = BindEndpoints<
	typeof currencyapiEndpointsNested
>;

export type CurrencyapiEndpoints = {
	[Id in keyof CurrencyapiEndpointOutputs]: CorsairEndpoint<
		CurrencyapiContext,
		CurrencyapiEndpointInputs[Id],
		CurrencyapiEndpointOutputs[Id]
	>;
};

export { currencyapiEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const currencyapiEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof currencyapiEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCurrencyapiPlugin<T extends CurrencyapiPluginOptions> =
	CorsairPlugin<
		'currencyapi',
		typeof CurrencyapiSchema,
		typeof currencyapiEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof currencyapiAuthConfig
	>;

export type InternalCurrencyapiPlugin =
	BaseCurrencyapiPlugin<CurrencyapiPluginOptions>;

export type ExternalCurrencyapiPlugin<T extends CurrencyapiPluginOptions> =
	BaseCurrencyapiPlugin<T>;

export function currencyapi<const T extends CurrencyapiPluginOptions>(
	// Safe: every CurrencyapiPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CurrencyapiPluginOptions &
		T = {} as CurrencyapiPluginOptions & T,
): ExternalCurrencyapiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'currencyapi',
		schema: CurrencyapiSchema,
		options: options,
		hooks: options.hooks,
		endpoints: currencyapiEndpointsNested,
		webhooks: {},
		authConfig: currencyapiAuthConfig,
		endpointMeta: currencyapiEndpointMeta,
		endpointSchemas: currencyapiEndpointSchemas,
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
		keyBuilder: async (ctx: CurrencyapiKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('currencyapi', 'api_key');
			return storedKey;
		},
	} satisfies InternalCurrencyapiPlugin;
}

export {
	CURRENCYAPI_OPERATION_IDS,
	createCurrencyapiOperation,
	getCurrencyapiInputSchema,
	getCurrencyapiOutputSchema,
} from './endpoints';
export type {
	CurrencyapiEndpointInputs,
	CurrencyapiEndpointOutputs,
	CurrencyapiJsonValue,
	CurrencyapiOperationId,
} from './endpoints/types';
export {
	CurrencyapiEndpointInputSchemas,
	CurrencyapiEndpointOutputSchemas,
} from './endpoints/types';
