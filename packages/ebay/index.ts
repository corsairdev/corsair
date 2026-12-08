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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import type { EbayAuthOptions } from './auth';
import {
	ebayAccountFields,
	ebayOAuth,
	getEbayApplicationToken,
	resolveEbayConnection,
	resolveEbaySellerLink,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	ebayEndpointSchemas,
	ebayEndpointsNested,
	ebayEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	EbayEndpointInputs,
	EbayEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { EbaySchema } from './schema';
import {
	ebayWebhookSchemas,
	ebayWebhooks,
	matchEbayTenantWebhook,
	matchEbayWebhook,
} from './webhooks';

export { ebayOAuth } from './auth';

export type EbayPluginOptions = EbayAuthOptions & {
	authType?: PickAuth<'oauth_2' | 'api_key'>;
	/** eBay user access token with seller scopes. */
	key?: string;
	hooks?: InternalEbayPlugin['hooks'];
	webhookHooks?: InternalEbayPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ebayEndpointsNested>;
};

/**
 * One API key per connected account. The seller account is identified by the OAuth token, so the account stores it
 * beside the key (auth.ts reads it).
 */
export const ebayAuthConfig = {
	api_key: { account: ebayAccountFields },
	oauth_2: { account: ebayAccountFields },
} as const satisfies PluginAuthConfig;

export type EbayContext = CorsairPluginContext<
	typeof EbaySchema,
	EbayPluginOptions,
	undefined,
	typeof ebayAuthConfig
>;

export type EbayKeyBuilderContext = KeyBuilderContext<
	EbayPluginOptions,
	typeof ebayAuthConfig
>;

export type EbayBoundEndpoints = BindEndpoints<typeof ebayEndpointsNested>;

export type EbayEndpoints = {
	[Id in keyof EbayEndpointOutputs]: CorsairEndpoint<
		EbayContext,
		EbayEndpointInputs[Id],
		EbayEndpointOutputs[Id]
	>;
};

export { ebayEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const ebayEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof ebayEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseEbayPlugin<T extends EbayPluginOptions> = CorsairPlugin<
	'ebay',
	typeof EbaySchema,
	typeof ebayEndpointsNested,
	typeof ebayWebhooks,
	T,
	'oauth_2' | 'api_key',
	typeof ebayAuthConfig
>;

export type InternalEbayPlugin = BaseEbayPlugin<EbayPluginOptions>;

export type ExternalEbayPlugin<T extends EbayPluginOptions> = BaseEbayPlugin<T>;

export function ebay<const T extends EbayPluginOptions>(
	// Safe: every EbayPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: EbayPluginOptions & T = {} as EbayPluginOptions & T,
): ExternalEbayPlugin<T> {
	const options = {
		...incomingOptions,
		authType:
			incomingOptions.authType ??
			(incomingOptions.key ? 'api_key' : defaultAuthType),
	};
	return {
		id: 'ebay',
		schema: EbaySchema,
		options: options,
		hooks: options.hooks,
		endpoints: ebayEndpointsNested,
		webhooks: ebayWebhooks,
		webhookSchemas: ebayWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: ebayAuthConfig,
		oauthConfig: ebayOAuth(options),
		oauthWebhookTenantLinkResolver: (tokens) =>
			resolveEbaySellerLink(options, tokens),
		endpointMeta: ebayEndpointMeta,
		endpointSchemas: ebayEndpointSchemas,
		pluginWebhookMatcher: matchEbayWebhook,
		pluginTenantWebhookMatcher: matchEbayTenantWebhook,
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
		keyBuilder: async (ctx: EbayKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				return (
					(isDefaultTenant ? options.webhookSecret?.trim() : undefined) ||
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ||
					''
				);
			}
			if (
				ctx.meteredOperationId === 'destination.create' &&
				(ctx.authType === 'oauth_2' ||
					(isDefaultTenant &&
						options.notificationClientId &&
						options.notificationClientSecret))
			) {
				return getEbayApplicationToken({
					tenantId: ctx.tenantId,
					options,
					keys: ctx.keys,
				});
			}
			if (isDefaultTenant && options.key) return options.key;
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, {
					plugin: 'ebay',
					tokenUrl: ebayOAuth(await resolveEbayConnection({ ...ctx, options }))
						.tokenUrl,
					tokenAuthMethod: 'basic',
				});
			const key = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!key) throw new AuthMissingError('ebay', 'api_key');
			return key;
		},
	} satisfies InternalEbayPlugin;
}

export {
	createEbayOperation,
	EBAY_OPERATION_IDS,
	getEbayInputSchema,
	getEbayOutputSchema,
} from './endpoints';
export type {
	EbayEndpointInputs,
	EbayEndpointOutputs,
	EbayJsonValue,
	EbayOperationId,
} from './endpoints/types';
export {
	EbayEndpointInputSchemas,
	EbayEndpointOutputSchemas,
} from './endpoints/types';
