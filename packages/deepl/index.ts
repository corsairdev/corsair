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
	deeplEndpointSchemas,
	deeplEndpointsNested,
	deeplEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DeepLEndpointInputs,
	DeepLEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DeepLSchema } from './schema';

export type DeepLPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A DeepL API authentication key. Free keys ending in :fx use the free API. */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://api.deepl.com.
	 */
	baseUrl?: string;
	hooks?: InternalDeepLPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof deeplEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const deeplAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DeepLContext = CorsairPluginContext<
	typeof DeepLSchema,
	DeepLPluginOptions,
	undefined,
	typeof deeplAuthConfig
>;

export type DeepLKeyBuilderContext = KeyBuilderContext<
	DeepLPluginOptions,
	typeof deeplAuthConfig
>;

export type DeepLBoundEndpoints = BindEndpoints<typeof deeplEndpointsNested>;

export type DeepLEndpoints = {
	[Id in keyof DeepLEndpointOutputs]: CorsairEndpoint<
		DeepLContext,
		DeepLEndpointInputs[Id],
		DeepLEndpointOutputs[Id]
	>;
};

export { deeplEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const deeplEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof deeplEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDeepLPlugin<T extends DeepLPluginOptions> = CorsairPlugin<
	'deepl',
	typeof DeepLSchema,
	typeof deeplEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof deeplAuthConfig
>;

export type InternalDeepLPlugin = BaseDeepLPlugin<DeepLPluginOptions>;

export type ExternalDeepLPlugin<T extends DeepLPluginOptions> =
	BaseDeepLPlugin<T>;

export function deepl<const T extends DeepLPluginOptions>(
	// Safe: every DeepLPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DeepLPluginOptions & T = {} as DeepLPluginOptions & T,
): ExternalDeepLPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'deepl',
		schema: DeepLSchema,
		options: options,
		hooks: options.hooks,
		endpoints: deeplEndpointsNested,
		webhooks: {},
		authConfig: deeplAuthConfig,
		endpointMeta: deeplEndpointMeta,
		endpointSchemas: deeplEndpointSchemas,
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
		keyBuilder: async (ctx: DeepLKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source !== 'endpoint') return '';
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('deepl', 'api_key');
			return storedKey;
		},
	} satisfies InternalDeepLPlugin;
}

export {
	createDeepLOperation,
	DEEPL_OPERATION_IDS,
	getDeepLInputSchema,
	getDeepLOutputSchema,
} from './endpoints';
export type {
	DeepLEndpointInputs,
	DeepLEndpointOutputs,
	DeepLJsonValue,
	DeepLOperationId,
} from './endpoints/types';
export {
	DeepLEndpointInputSchemas,
	DeepLEndpointOutputSchemas,
} from './endpoints/types';
