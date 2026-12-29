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
import type { CloverAuthOptions } from './auth';
import { cloverAccountFields, createCloverOAuthKeyBuilder } from './auth';
import { tryGetStoredKey } from './client';
import {
	cloverEndpointSchemas,
	cloverEndpointsNested,
	cloverEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CloverEndpointInputs,
	CloverEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CloverSchema } from './schema';
import {
	cloverWebhookSchemas,
	cloverWebhooks,
	matchCloverTenantWebhook,
	matchCloverWebhook,
} from './webhooks';

export {
	cloverDashboardPermissions,
	createCloverAuthorization,
	exchangeCloverAuthorizationCode,
} from './auth';

export type CloverPluginOptions = CloverAuthOptions & {
	authType?: PickAuth<'oauth_2' | 'api_key'>;
	/** Merchant-specific Clover bearer token. */
	key?: string;
	hooks?: InternalCloverPlugin['hooks'];
	webhookHooks?: InternalCloverPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof cloverEndpointsNested>;
};

/**
 * One API key per connected account. The region identifies the API authority for the merchant, so the account stores it
 * beside the key (auth.ts reads it).
 */
export const cloverAuthConfig = {
	api_key: { account: cloverAccountFields },
	oauth_2: { account: cloverAccountFields },
} as const satisfies PluginAuthConfig;

export type CloverContext = CorsairPluginContext<
	typeof CloverSchema,
	CloverPluginOptions,
	undefined,
	typeof cloverAuthConfig
>;

export type CloverKeyBuilderContext = KeyBuilderContext<
	CloverPluginOptions,
	typeof cloverAuthConfig
>;

export type CloverBoundEndpoints = BindEndpoints<typeof cloverEndpointsNested>;

export type CloverEndpoints = {
	[Id in keyof CloverEndpointOutputs]: CorsairEndpoint<
		CloverContext,
		CloverEndpointInputs[Id],
		CloverEndpointOutputs[Id]
	>;
};

export { cloverEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const cloverEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof cloverEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseCloverPlugin<T extends CloverPluginOptions> = CorsairPlugin<
	'clover',
	typeof CloverSchema,
	typeof cloverEndpointsNested,
	typeof cloverWebhooks,
	T,
	'oauth_2' | 'api_key',
	typeof cloverAuthConfig
>;

export type InternalCloverPlugin = BaseCloverPlugin<CloverPluginOptions>;

export type ExternalCloverPlugin<T extends CloverPluginOptions> =
	BaseCloverPlugin<T>;

export function clover<const T extends CloverPluginOptions>(
	// Safe: every CloverPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CloverPluginOptions & T = {} as CloverPluginOptions & T,
): ExternalCloverPlugin<T> {
	const options = {
		...incomingOptions,
		authType:
			incomingOptions.authType ??
			(incomingOptions.key ? 'api_key' : defaultAuthType),
	};
	const oauthKey = createCloverOAuthKeyBuilder(options);
	return {
		id: 'clover',
		schema: CloverSchema,
		options: options,
		hooks: options.hooks,
		endpoints: cloverEndpointsNested,
		webhooks: cloverWebhooks,
		webhookSchemas: cloverWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: cloverAuthConfig,
		endpointMeta: cloverEndpointMeta,
		endpointSchemas: cloverEndpointSchemas,
		pluginWebhookMatcher: matchCloverWebhook,
		pluginTenantWebhookMatcher: matchCloverTenantWebhook,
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
		keyBuilder: async (ctx: CloverKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				return (
					((isDefaultTenant ? options.webhookSecret?.trim() : undefined) ||
						(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature()))) ??
					''
				);
			}
			if (isDefaultTenant && options.key) return options.key;
			if (ctx.authType === 'oauth_2') return oauthKey(ctx);
			const key = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!key) throw new AuthMissingError('clover', 'api_key');
			return key;
		},
	} satisfies InternalCloverPlugin;
}

export {
	CLOVER_OPERATION_IDS,
	createCloverOperation,
	getCloverInputSchema,
	getCloverOutputSchema,
} from './endpoints';
export type {
	CloverEndpointInputs,
	CloverEndpointOutputs,
	CloverJsonValue,
	CloverOperationId,
} from './endpoints/types';
export {
	CloverEndpointInputSchemas,
	CloverEndpointOutputSchemas,
} from './endpoints/types';
