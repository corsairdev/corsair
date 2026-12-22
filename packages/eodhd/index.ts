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
	eodhdEndpointSchemas,
	eodhdEndpointsNested,
	eodhdEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	EodhdEndpointInputs,
	EodhdEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { EodhdSchema } from './schema';

export type EodhdPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API token from your EODHD dashboard. */
	key?: string;
	/**
	 * Override the default EODHD REST base URL, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalEodhdPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof eodhdEndpointsNested>;
};

/** One API key per connected account, sent in the `api_token` query parameter. */
export const eodhdAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type EodhdContext = CorsairPluginContext<
	typeof EodhdSchema,
	EodhdPluginOptions,
	undefined,
	typeof eodhdAuthConfig
>;

export type EodhdKeyBuilderContext = KeyBuilderContext<
	EodhdPluginOptions,
	typeof eodhdAuthConfig
>;

export type EodhdBoundEndpoints = BindEndpoints<typeof eodhdEndpointsNested>;

export type EodhdEndpoints = {
	[Id in keyof EodhdEndpointOutputs]: CorsairEndpoint<
		EodhdContext,
		EodhdEndpointInputs[Id],
		EodhdEndpointOutputs[Id]
	>;
};

export { eodhdEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const eodhdEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof eodhdEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseEodhdPlugin<T extends EodhdPluginOptions> = CorsairPlugin<
	'eodhd',
	typeof EodhdSchema,
	typeof eodhdEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof eodhdAuthConfig
>;

export type InternalEodhdPlugin = BaseEodhdPlugin<EodhdPluginOptions>;

export type ExternalEodhdPlugin<T extends EodhdPluginOptions> =
	BaseEodhdPlugin<T>;

export function eodhd<const T extends EodhdPluginOptions>(
	// Safe: every EodhdPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: EodhdPluginOptions & T = {} as EodhdPluginOptions & T,
): ExternalEodhdPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'eodhd',
		schema: EodhdSchema,
		options: options,
		hooks: options.hooks,
		endpoints: eodhdEndpointsNested,
		webhooks: {},
		authConfig: eodhdAuthConfig,
		endpointMeta: eodhdEndpointMeta,
		endpointSchemas: eodhdEndpointSchemas,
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
		keyBuilder: async (ctx: EodhdKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source !== 'endpoint') return '';
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('eodhd', 'api_key');
			return storedKey;
		},
	} satisfies InternalEodhdPlugin;
}

export {
	createEodhdOperation,
	EODHD_OPERATION_IDS,
	getEodhdInputSchema,
	getEodhdOutputSchema,
} from './endpoints';
export type {
	EodhdEndpointInputs,
	EodhdEndpointOutputs,
	EodhdJsonValue,
	EodhdOperationId,
} from './endpoints/types';
export {
	EodhdEndpointInputSchemas,
	EodhdEndpointOutputSchemas,
} from './endpoints/types';
