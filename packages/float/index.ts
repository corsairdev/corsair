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
import type { FloatAuthOptions } from './auth';
import { floatAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	floatEndpointSchemas,
	floatEndpointsNested,
	floatEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FloatEndpointInputs,
	FloatEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FloatSchema } from './schema';

export type FloatPluginOptions = FloatAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Bearer token from the Float account's Integrations settings. */
	key?: string;
	hooks?: InternalFloatPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof floatEndpointsNested>;
};

/**
 * One API key per connected account. Float scheduling uses api.float.com/v3 so the account stores it
 * beside the key (auth.ts reads it).
 */
export const floatAuthConfig = {
	api_key: {
		account: floatAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type FloatContext = CorsairPluginContext<
	typeof FloatSchema,
	FloatPluginOptions,
	undefined,
	typeof floatAuthConfig
>;

export type FloatKeyBuilderContext = KeyBuilderContext<
	FloatPluginOptions,
	typeof floatAuthConfig
>;

export type FloatBoundEndpoints = BindEndpoints<typeof floatEndpointsNested>;

export type FloatEndpoints = {
	[Id in keyof FloatEndpointOutputs]: CorsairEndpoint<
		FloatContext,
		FloatEndpointInputs[Id],
		FloatEndpointOutputs[Id]
	>;
};

export { floatEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const floatEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof floatEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFloatPlugin<T extends FloatPluginOptions> = CorsairPlugin<
	'float',
	typeof FloatSchema,
	typeof floatEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof floatAuthConfig
>;

export type InternalFloatPlugin = BaseFloatPlugin<FloatPluginOptions>;

export type ExternalFloatPlugin<T extends FloatPluginOptions> =
	BaseFloatPlugin<T>;

export function float<const T extends FloatPluginOptions>(
	// Safe: every FloatPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FloatPluginOptions & T = {} as FloatPluginOptions & T,
): ExternalFloatPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'float',
		schema: FloatSchema,
		options: options,
		hooks: options.hooks,
		endpoints: floatEndpointsNested,
		webhooks: {},
		authConfig: floatAuthConfig,
		endpointMeta: floatEndpointMeta,
		endpointSchemas: floatEndpointSchemas,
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
		keyBuilder: async (ctx: FloatKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('float', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			return storedKey;
		},
	} satisfies InternalFloatPlugin;
}

export {
	createFloatOperation,
	FLOAT_OPERATION_IDS,
	getFloatInputSchema,
	getFloatOutputSchema,
} from './endpoints';
export type {
	FloatEndpointInputs,
	FloatEndpointOutputs,
	FloatJsonValue,
	FloatOperationId,
} from './endpoints/types';
export {
	FloatEndpointInputSchemas,
	FloatEndpointOutputSchemas,
} from './endpoints/types';
