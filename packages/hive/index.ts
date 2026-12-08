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
import type { HiveAuthOptions } from './auth';
import { hiveAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	hiveEndpointMeta as generatedEndpointMeta,
	hiveEndpointSchemas,
	hiveEndpointsNested,
} from './endpoints/catalog';
import type {
	HiveEndpointInputs,
	HiveEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HiveSchema } from './schema';

export type HivePluginOptions = HiveAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** A Hive API key from My Settings > API Info. */
	key?: string;
	hooks?: InternalHivePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof hiveEndpointsNested>;
};

/**
 * One API key per connected account. The Hive REST v2 API uses a single host, app.hive.com.
 */
export const hiveAuthConfig = {
	api_key: {
		account: hiveAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type HiveContext = CorsairPluginContext<
	typeof HiveSchema,
	HivePluginOptions,
	undefined,
	typeof hiveAuthConfig
>;

export type HiveKeyBuilderContext = KeyBuilderContext<
	HivePluginOptions,
	typeof hiveAuthConfig
>;

export type HiveBoundEndpoints = BindEndpoints<typeof hiveEndpointsNested>;

export type HiveEndpoints = {
	[Id in keyof HiveEndpointOutputs]: CorsairEndpoint<
		HiveContext,
		HiveEndpointInputs[Id],
		HiveEndpointOutputs[Id]
	>;
};

export { hiveEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const hiveEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof hiveEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseHivePlugin<T extends HivePluginOptions> = CorsairPlugin<
	'hive',
	typeof HiveSchema,
	typeof hiveEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof hiveAuthConfig
>;

export type InternalHivePlugin = BaseHivePlugin<HivePluginOptions>;

export type ExternalHivePlugin<T extends HivePluginOptions> = BaseHivePlugin<T>;

export function hive<const T extends HivePluginOptions>(
	// Safe: every HivePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HivePluginOptions & T = {} as HivePluginOptions & T,
): ExternalHivePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'hive',
		schema: HiveSchema,
		options: options,
		hooks: options.hooks,
		endpoints: hiveEndpointsNested,
		webhooks: {},
		authConfig: hiveAuthConfig,
		endpointMeta: hiveEndpointMeta,
		endpointSchemas: hiveEndpointSchemas,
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
		keyBuilder: async (ctx: HiveKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('hive', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			return storedKey;
		},
	} satisfies InternalHivePlugin;
}

export {
	createHiveOperation,
	getHiveInputSchema,
	getHiveOutputSchema,
	HIVE_OPERATION_IDS,
} from './endpoints';
export type {
	HiveEndpointInputs,
	HiveEndpointOutputs,
	HiveJsonValue,
	HiveOperationId,
} from './endpoints/types';
export {
	HiveEndpointInputSchemas,
	HiveEndpointOutputSchemas,
} from './endpoints/types';
