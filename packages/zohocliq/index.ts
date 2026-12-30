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
import { attachManagedRefreshAuth, getManagedAccessToken } from 'corsair/hub';
import type { ZohoCliqRegion } from './auth';
import {
	resolveZohoCliqRegion,
	zohocliqOAuthAuthUrl,
	zohocliqOAuthScopes,
	zohocliqOAuthTokenUrl,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	zohocliqEndpointMeta as generatedEndpointMeta,
	zohocliqEndpointSchemas,
	zohocliqEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoCliqEndpointInputs,
	ZohoCliqEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoCliqSchema } from './schema';
import {
	matchZohoCliqTenantWebhook,
	matchZohoCliqWebhook,
	zohocliqWebhookSchemas,
	zohocliqWebhooks,
} from './webhooks';

export type ZohoCliqPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	region?: ZohoCliqRegion;
	webhookHooks?: InternalZohoCliqPlugin['webhookHooks'];
	hooks?: InternalZohoCliqPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohocliqEndpointsNested>;
};

/** Accounts keep their Zoho API domain alongside their OAuth token. */
export const zohocliqAuthConfig = {
	oauth_2: { account: ['api_domain', 'webhook_signature'] as const },
	managed: { account: ['api_domain', 'webhook_signature'] as const },
} as const satisfies PluginAuthConfig;

export type ZohoCliqContext = CorsairPluginContext<
	typeof ZohoCliqSchema,
	ZohoCliqPluginOptions,
	undefined,
	typeof zohocliqAuthConfig
>;

export type ZohoCliqKeyBuilderContext = KeyBuilderContext<
	ZohoCliqPluginOptions,
	typeof zohocliqAuthConfig
>;

export type ZohoCliqBoundEndpoints = BindEndpoints<
	typeof zohocliqEndpointsNested
>;

export type ZohoCliqEndpoints = {
	[Id in keyof ZohoCliqEndpointOutputs]: CorsairEndpoint<
		ZohoCliqContext,
		ZohoCliqEndpointInputs[Id],
		ZohoCliqEndpointOutputs[Id]
	>;
};

export { zohocliqEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohocliqEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohocliqEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoCliqPlugin<T extends ZohoCliqPluginOptions> = CorsairPlugin<
	'zohocliq',
	typeof ZohoCliqSchema,
	typeof zohocliqEndpointsNested,
	typeof zohocliqWebhooks,
	T,
	typeof defaultAuthType,
	typeof zohocliqAuthConfig
>;

export type InternalZohoCliqPlugin = BaseZohoCliqPlugin<ZohoCliqPluginOptions>;

export type ExternalZohoCliqPlugin<T extends ZohoCliqPluginOptions> =
	BaseZohoCliqPlugin<T>;

export function zohocliq<const T extends ZohoCliqPluginOptions>(
	// Safe: every ZohoCliqPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoCliqPluginOptions & T = {} as ZohoCliqPluginOptions & T,
): ExternalZohoCliqPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohocliq',
		schema: ZohoCliqSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohocliqEndpointsNested,
		webhooks: zohocliqWebhooks,
		webhookSchemas: zohocliqWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: zohocliqAuthConfig,
		oauthConfig: {
			providerName: 'Zoho Cliq',
			authUrl: zohocliqOAuthAuthUrl(options.region),
			tokenUrl: zohocliqOAuthTokenUrl(options.region),
			scopes: [zohocliqOAuthScopes.join(',')],
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohocliqEndpointMeta,
		endpointSchemas: zohocliqEndpointSchemas,
		pluginWebhookMatcher: matchZohoCliqWebhook,
		pluginTenantWebhookMatcher: matchZohoCliqTenantWebhook,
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
		keyBuilder: async (ctx: ZohoCliqKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const secret = await tryGetStoredKey(() =>
					ctx.keys.get_webhook_signature(),
				);
				if (!secret?.trim())
					throw new AuthMissingError('zohocliq', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed') {
				if (!ctx.hub)
					throw new Error(
						'[auth-missing:zohocliq:managed]: Hub config is required for managed auth.',
					);
				const managedContext = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'zohocliq',
					tenantId: ctx.tenantId,
				};
				const { accessToken } = await getManagedAccessToken(managedContext);
				await attachManagedRefreshAuth(ctx, managedContext);
				return accessToken;
			}
			return getOAuthAccessToken(ctx, {
				plugin: 'zohocliq',
				tokenUrl: zohocliqOAuthTokenUrl(await resolveZohoCliqRegion(ctx)),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoCliqPlugin;
}

export type { ZohoCliqRegion } from './auth';
export {
	createZohoCliqOperation,
	getZohoCliqInputSchema,
	getZohoCliqOutputSchema,
	ZOHOCLIQ_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoCliqEndpointInputs,
	ZohoCliqEndpointOutputs,
	ZohoCliqJsonValue,
	ZohoCliqOperationId,
} from './endpoints/types';
export {
	ZohoCliqEndpointInputSchemas,
	ZohoCliqEndpointOutputSchemas,
} from './endpoints/types';
