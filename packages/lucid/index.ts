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
import type { LucidAuthOptions } from './auth';
import { lucidAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	lucidEndpointMeta as generatedEndpointMeta,
	lucidEndpointSchemas,
	lucidEndpointsNested,
} from './endpoints/catalog';
import type {
	LucidEndpointInputs,
	LucidEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LucidSchema } from './schema';

export type LucidPluginOptions = LucidAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** A Lucid API key with grants for the requested resources. */
	key?: string;
	hooks?: InternalLucidPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof lucidEndpointsNested>;
};

/**
 * One API key per connected account. The Lucid REST API uses api.lucid.co so the account stores it
 * beside the key (auth.ts reads it).
 */
export const lucidAuthConfig = {
	api_key: {
		account: lucidAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type LucidContext = CorsairPluginContext<
	typeof LucidSchema,
	LucidPluginOptions,
	undefined,
	typeof lucidAuthConfig
>;

export type LucidKeyBuilderContext = KeyBuilderContext<
	LucidPluginOptions,
	typeof lucidAuthConfig
>;

export type LucidBoundEndpoints = BindEndpoints<typeof lucidEndpointsNested>;

export type LucidEndpoints = {
	[Id in keyof LucidEndpointOutputs]: CorsairEndpoint<
		LucidContext,
		LucidEndpointInputs[Id],
		LucidEndpointOutputs[Id]
	>;
};

export { lucidEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const lucidEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof lucidEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseLucidPlugin<T extends LucidPluginOptions> = CorsairPlugin<
	'lucid',
	typeof LucidSchema,
	typeof lucidEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof lucidAuthConfig
>;

export type InternalLucidPlugin = BaseLucidPlugin<LucidPluginOptions>;

export type ExternalLucidPlugin<T extends LucidPluginOptions> =
	BaseLucidPlugin<T>;

export function lucid<const T extends LucidPluginOptions>(
	// Safe: every LucidPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LucidPluginOptions & T = {} as LucidPluginOptions & T,
): ExternalLucidPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'lucid',
		schema: LucidSchema,
		options: options,
		hooks: options.hooks,
		endpoints: lucidEndpointsNested,
		webhooks: {},
		authConfig: lucidAuthConfig,
		endpointMeta: lucidEndpointMeta,
		endpointSchemas: lucidEndpointSchemas,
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
		keyBuilder: async (ctx: LucidKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('lucid', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			return storedKey;
		},
	} satisfies InternalLucidPlugin;
}

export {
	createLucidOperation,
	getLucidInputSchema,
	getLucidOutputSchema,
	LUCID_OPERATION_IDS,
} from './endpoints';
export type {
	LucidEndpointInputs,
	LucidEndpointOutputs,
	LucidJsonValue,
	LucidOperationId,
} from './endpoints/types';
export {
	LucidEndpointInputSchemas,
	LucidEndpointOutputSchemas,
} from './endpoints/types';
