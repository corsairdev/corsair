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
	tiingoEndpointMeta as generatedEndpointMeta,
	tiingoEndpointSchemas,
	tiingoEndpointsNested,
} from './endpoints/catalog';
import type {
	TiingoEndpointInputs,
	TiingoEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TiingoSchema } from './schema';

export type TiingoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API token issued to your Tiingo account. */
	key?: string;
	/**
	 * Override the Tiingo API base URL, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalTiingoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof tiingoEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const tiingoAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type TiingoContext = CorsairPluginContext<
	typeof TiingoSchema,
	TiingoPluginOptions,
	undefined,
	typeof tiingoAuthConfig
>;

export type TiingoKeyBuilderContext = KeyBuilderContext<
	TiingoPluginOptions,
	typeof tiingoAuthConfig
>;

export type TiingoBoundEndpoints = BindEndpoints<typeof tiingoEndpointsNested>;

export type TiingoEndpoints = {
	[Id in keyof TiingoEndpointOutputs]: CorsairEndpoint<
		TiingoContext,
		TiingoEndpointInputs[Id],
		TiingoEndpointOutputs[Id]
	>;
};

export { tiingoEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const tiingoEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof tiingoEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseTiingoPlugin<T extends TiingoPluginOptions> = CorsairPlugin<
	'tiingo',
	typeof TiingoSchema,
	typeof tiingoEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof tiingoAuthConfig
>;

export type InternalTiingoPlugin = BaseTiingoPlugin<TiingoPluginOptions>;

export type ExternalTiingoPlugin<T extends TiingoPluginOptions> =
	BaseTiingoPlugin<T>;

export function tiingo<const T extends TiingoPluginOptions>(
	// Safe: every TiingoPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TiingoPluginOptions & T = {} as TiingoPluginOptions & T,
): ExternalTiingoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'tiingo',
		schema: TiingoSchema,
		options: options,
		hooks: options.hooks,
		endpoints: tiingoEndpointsNested,
		webhooks: {},
		authConfig: tiingoAuthConfig,
		endpointMeta: tiingoEndpointMeta,
		endpointSchemas: tiingoEndpointSchemas,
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
		keyBuilder: async (ctx: TiingoKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source !== 'endpoint') return '';
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('tiingo', 'api_key');
			return storedKey;
		},
	} satisfies InternalTiingoPlugin;
}

export {
	createTiingoOperation,
	getTiingoInputSchema,
	getTiingoOutputSchema,
	TIINGO_OPERATION_IDS,
} from './endpoints';
export type {
	TiingoEndpointInputs,
	TiingoEndpointOutputs,
	TiingoJsonValue,
	TiingoOperationId,
} from './endpoints/types';
export {
	TiingoEndpointInputSchemas,
	TiingoEndpointOutputSchemas,
} from './endpoints/types';
