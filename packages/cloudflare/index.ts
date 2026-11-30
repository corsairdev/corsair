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
import type { CloudflareAuthOptions } from './auth';
import { cloudflareAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	cloudflareEndpointSchemas,
	cloudflareEndpointsNested,
	cloudflareEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CloudflareEndpointInputs,
	CloudflareEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CloudflareSchema } from './schema';
import { matchCloudflareTenantWebhook } from './webhooks/tenant-matcher';

export type CloudflarePluginOptions = CloudflareAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/**
	 * A Cloudflare API token (My Profile or Manage Account > API Tokens), or an
	 * OAuth access token. Its permissions decide which operations work.
	 */
	key?: string;
	hooks?: InternalCloudflarePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof cloudflareEndpointsNested>;
};

/**
 * One API token per connected account, with the account id beside it: routes
 * under `/accounts/{account_id}` use it when a call leaves `account_id` out
 * (auth.ts reads it).
 *
 * An OAuth connection would add `oauth_2: { account: cloudflareAccountFields }`
 * here: the access token goes out as the same bearer token, so only the
 * keyBuilder (read `get_access_token`) and the OAuth app config change.
 */
export const cloudflareAuthConfig = {
	api_key: {
		account: cloudflareAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type CloudflareContext = CorsairPluginContext<
	typeof CloudflareSchema,
	CloudflarePluginOptions,
	undefined,
	typeof cloudflareAuthConfig
>;

export type CloudflareKeyBuilderContext = KeyBuilderContext<
	CloudflarePluginOptions,
	typeof cloudflareAuthConfig
>;

export type CloudflareBoundEndpoints = BindEndpoints<
	typeof cloudflareEndpointsNested
>;

export type CloudflareEndpoints = {
	[Id in keyof CloudflareEndpointOutputs]: CorsairEndpoint<
		CloudflareContext,
		CloudflareEndpointInputs[Id],
		CloudflareEndpointOutputs[Id]
	>;
};

export { cloudflareEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const cloudflareEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof cloudflareEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCloudflarePlugin<T extends CloudflarePluginOptions> =
	CorsairPlugin<
		'cloudflare',
		typeof CloudflareSchema,
		typeof cloudflareEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof cloudflareAuthConfig
	>;

export type InternalCloudflarePlugin =
	BaseCloudflarePlugin<CloudflarePluginOptions>;

export type ExternalCloudflarePlugin<T extends CloudflarePluginOptions> =
	BaseCloudflarePlugin<T>;

export function cloudflare<const T extends CloudflarePluginOptions>(
	// Safe: every CloudflarePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CloudflarePluginOptions & T = {} as CloudflarePluginOptions &
		T,
): ExternalCloudflarePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'cloudflare',
		schema: CloudflareSchema,
		options: options,
		hooks: options.hooks,
		endpoints: cloudflareEndpointsNested,
		webhooks: {},
		authConfig: cloudflareAuthConfig,
		endpointMeta: cloudflareEndpointMeta,
		endpointSchemas: cloudflareEndpointSchemas,
		pluginWebhookMatcher: () => false,
		pluginTenantWebhookMatcher: matchCloudflareTenantWebhook,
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
		keyBuilder: async (ctx: CloudflareKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) return options.key;
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('cloudflare', 'api_key');
			return storedKey;
		},
	} satisfies InternalCloudflarePlugin;
}

export { CLOUDFLARE_API_BASE } from './auth';
export {
	cloudflareEnvelopeError,
	cloudflareErrorMessage,
	isCloudflareFailure,
} from './client';
export {
	CLOUDFLARE_OPERATION_IDS,
	createCloudflareOperation,
	getCloudflareInputSchema,
	getCloudflareOutputSchema,
} from './endpoints';
export type {
	CloudflareEndpointInputs,
	CloudflareEndpointOutputs,
	CloudflareJsonValue,
	CloudflareOperationId,
} from './endpoints/types';
export {
	CloudflareEndpointInputSchemas,
	CloudflareEndpointOutputSchemas,
} from './endpoints/types';
export { CLOUDFLARE_PERSISTED_OPERATIONS } from './legacy';
