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
	alpacaEndpointSchemas,
	alpacaEndpointsNested,
	alpacaEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AlpacaEndpointInputs,
	AlpacaEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AlpacaSchema } from './schema';
import type { AlpacaEnvironment } from './target';

export type AlpacaPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * The default tenant's API key id (Alpaca dashboard > API Keys, for the
	 * paper or the live account). Other tenants store their own `api_key`.
	 */
	key?: string;
	/** The default tenant's secret key, shown once when the key is generated. */
	secret?: string;
	/**
	 * `paper` (the default) or `live`: which trading host the default
	 * tenant's keys belong to. Other accounts store their own `environment`;
	 * unset means paper. Live orders spend real money.
	 */
	environment?: AlpacaEnvironment;
	hooks?: InternalAlpacaPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof alpacaEndpointsNested>;
};

/**
 * One key pair per account (`api_key` is the key id, `api_secret` the secret
 * key). Each account stores its `environment` (`paper` or `live`), the
 * trading host its keys belong to; unset means paper.
 */
export const alpacaAuthConfig = {
	api_key: {
		account: ['api_secret', 'environment'] as const,
	},
} as const satisfies PluginAuthConfig;

export type AlpacaContext = CorsairPluginContext<
	typeof AlpacaSchema,
	AlpacaPluginOptions,
	undefined,
	typeof alpacaAuthConfig
>;

export type AlpacaKeyBuilderContext = KeyBuilderContext<
	AlpacaPluginOptions,
	typeof alpacaAuthConfig
>;

export type AlpacaBoundEndpoints = BindEndpoints<typeof alpacaEndpointsNested>;

export type AlpacaEndpoints = {
	[Id in keyof AlpacaEndpointOutputs]: CorsairEndpoint<
		AlpacaContext,
		AlpacaEndpointInputs[Id],
		AlpacaEndpointOutputs[Id]
	>;
};

export { alpacaEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const alpacaEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof alpacaEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAlpacaPlugin<T extends AlpacaPluginOptions> = CorsairPlugin<
	'alpaca',
	typeof AlpacaSchema,
	typeof alpacaEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof alpacaAuthConfig
>;

export type InternalAlpacaPlugin = BaseAlpacaPlugin<AlpacaPluginOptions>;

export type ExternalAlpacaPlugin<T extends AlpacaPluginOptions> =
	BaseAlpacaPlugin<T>;

export function alpaca<const T extends AlpacaPluginOptions>(
	// Safe: every AlpacaPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AlpacaPluginOptions & T = {} as AlpacaPluginOptions & T,
): ExternalAlpacaPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'alpaca',
		schema: AlpacaSchema,
		options: options,
		hooks: options.hooks,
		endpoints: alpacaEndpointsNested,
		webhooks: {},
		authConfig: alpacaAuthConfig,
		endpointMeta: alpacaEndpointMeta,
		endpointSchemas: alpacaEndpointSchemas,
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
		keyBuilder: async (ctx: AlpacaKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The `key`, `secret` and `environment` options serve the default tenant only (X54).
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				if (!options.secret) throw new AuthMissingError('alpaca', 'api_key');
				return `${options.key}:${options.secret}`;
			}
			const keyId = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const secret = await tryGetStoredKey(() => ctx.keys?.get_api_secret());
			if (!keyId || !secret) throw new AuthMissingError('alpaca', 'api_key');
			// The target splits on the first colon; Alpaca key ids have none.
			return `${keyId}:${secret}`;
		},
	} satisfies InternalAlpacaPlugin;
}

export {
	ALPACA_OPERATION_IDS,
	createAlpacaOperation,
	getAlpacaInputSchema,
	getAlpacaOutputSchema,
	getAlpacaResultSchema,
} from './endpoints';
export type {
	AlpacaEndpointInputs,
	AlpacaEndpointOutputs,
	AlpacaJsonValue,
	AlpacaOperationId,
} from './endpoints/types';
export {
	AlpacaEndpointInputSchemas,
	AlpacaEndpointOutputSchemas,
} from './endpoints/types';
export type { AlpacaEnvironment } from './target';
export { ALPACA_DATA_BASE, ALPACA_TRADING_HOSTS } from './target';
