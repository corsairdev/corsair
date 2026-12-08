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
import type { AhaAuthOptions } from './auth';
import {
	ahaAccountFields,
	checkAhaStoredPairing,
	resolveAhaTarget,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	ahaEndpointSchemas,
	ahaEndpointsNested,
	ahaEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type { AhaEndpointInputs, AhaEndpointOutputs } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AhaSchema } from './schema';

export type AhaPluginOptions = AhaAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** An Aha! API key issued within the specified Aha! account. */
	key?: string;
	hooks?: InternalAhaPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ahaEndpointsNested>;
};

/**
 * One API key per connected account. The Aha! account domain is stored with the credential so the account stores it
 * beside the key (auth.ts reads it).
 */
export const ahaAuthConfig = {
	api_key: {
		account: ahaAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type AhaContext = CorsairPluginContext<
	typeof AhaSchema,
	AhaPluginOptions,
	undefined,
	typeof ahaAuthConfig
>;

export type AhaKeyBuilderContext = KeyBuilderContext<
	AhaPluginOptions,
	typeof ahaAuthConfig
>;

export type AhaBoundEndpoints = BindEndpoints<typeof ahaEndpointsNested>;

export type AhaEndpoints = {
	[Id in keyof AhaEndpointOutputs]: CorsairEndpoint<
		AhaContext,
		AhaEndpointInputs[Id],
		AhaEndpointOutputs[Id]
	>;
};

export { ahaEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const ahaEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof ahaEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAhaPlugin<T extends AhaPluginOptions> = CorsairPlugin<
	'aha',
	typeof AhaSchema,
	typeof ahaEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof ahaAuthConfig
>;

export type InternalAhaPlugin = BaseAhaPlugin<AhaPluginOptions>;

export type ExternalAhaPlugin<T extends AhaPluginOptions> = BaseAhaPlugin<T>;

export function aha<const T extends AhaPluginOptions>(
	// Safe: every AhaPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AhaPluginOptions & T = {} as AhaPluginOptions & T,
): ExternalAhaPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'aha',
		schema: AhaSchema,
		options: options,
		hooks: options.hooks,
		endpoints: ahaEndpointsNested,
		webhooks: {},
		authConfig: ahaAuthConfig,
		endpointMeta: ahaEndpointMeta,
		endpointSchemas: ahaEndpointSchemas,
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
		keyBuilder: async (ctx: AhaKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveAhaTarget({ key: options.key, options, keys: ctx.keys });
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('aha', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkAhaStoredPairing(options, ctx.keys);
			await resolveAhaTarget({ key: storedKey, options, keys: ctx.keys });
			return storedKey;
		},
	} satisfies InternalAhaPlugin;
}

export {
	AHA_OPERATION_IDS,
	createAhaOperation,
	getAhaInputSchema,
	getAhaOutputSchema,
} from './endpoints';
export type {
	AhaEndpointInputs,
	AhaEndpointOutputs,
	AhaJsonValue,
	AhaOperationId,
} from './endpoints/types';
export {
	AhaEndpointInputSchemas,
	AhaEndpointOutputSchemas,
} from './endpoints/types';
