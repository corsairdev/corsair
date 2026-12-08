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
import type { ZohoSignRegion } from './auth';
import {
	resolveZohoSignRegion,
	zohosignOAuthAuthUrl,
	zohosignOAuthScopes,
	zohosignOAuthTokenUrl,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	zohosignEndpointMeta as generatedEndpointMeta,
	zohosignEndpointSchemas,
	zohosignEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoSignEndpointInputs,
	ZohoSignEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoSignSchema } from './schema';
import {
	matchZohoSignTenantWebhook,
	matchZohoSignWebhook,
	zohosignWebhookSchemas,
	zohosignWebhooks,
} from './webhooks';

export type ZohoSignPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	region?: ZohoSignRegion;
	webhookHooks?: InternalZohoSignPlugin['webhookHooks'];
	hooks?: InternalZohoSignPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohosignEndpointsNested>;
};

/** Accounts keep their Zoho API domain alongside their OAuth token. */
export const zohosignAuthConfig = {
	oauth_2: { account: ['api_domain', 'webhook_signature'] as const },
	managed: { account: ['api_domain', 'webhook_signature'] as const },
} as const satisfies PluginAuthConfig;

export type ZohoSignContext = CorsairPluginContext<
	typeof ZohoSignSchema,
	ZohoSignPluginOptions,
	undefined,
	typeof zohosignAuthConfig
>;

export type ZohoSignKeyBuilderContext = KeyBuilderContext<
	ZohoSignPluginOptions,
	typeof zohosignAuthConfig
>;

export type ZohoSignBoundEndpoints = BindEndpoints<
	typeof zohosignEndpointsNested
>;

export type ZohoSignEndpoints = {
	[Id in keyof ZohoSignEndpointOutputs]: CorsairEndpoint<
		ZohoSignContext,
		ZohoSignEndpointInputs[Id],
		ZohoSignEndpointOutputs[Id]
	>;
};

export { zohosignEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohosignEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohosignEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoSignPlugin<T extends ZohoSignPluginOptions> = CorsairPlugin<
	'zohosign',
	typeof ZohoSignSchema,
	typeof zohosignEndpointsNested,
	typeof zohosignWebhooks,
	T,
	typeof defaultAuthType,
	typeof zohosignAuthConfig
>;

export type InternalZohoSignPlugin = BaseZohoSignPlugin<ZohoSignPluginOptions>;

export type ExternalZohoSignPlugin<T extends ZohoSignPluginOptions> =
	BaseZohoSignPlugin<T>;

export function zohosign<const T extends ZohoSignPluginOptions>(
	// Safe: every ZohoSignPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoSignPluginOptions & T = {} as ZohoSignPluginOptions & T,
): ExternalZohoSignPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohosign',
		schema: ZohoSignSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohosignEndpointsNested,
		webhooks: zohosignWebhooks,
		webhookSchemas: zohosignWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: zohosignAuthConfig,
		oauthConfig: {
			providerName: 'Zoho Sign',
			authUrl: zohosignOAuthAuthUrl(options.region),
			tokenUrl: zohosignOAuthTokenUrl(options.region),
			scopes: [zohosignOAuthScopes.join(',')],
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohosignEndpointMeta,
		endpointSchemas: zohosignEndpointSchemas,
		pluginWebhookMatcher: matchZohoSignWebhook,
		pluginTenantWebhookMatcher: matchZohoSignTenantWebhook,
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
		keyBuilder: async (ctx: ZohoSignKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const secret = await tryGetStoredKey(() =>
					ctx.keys.get_webhook_signature(),
				);
				if (!secret?.trim())
					throw new AuthMissingError('zohosign', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed') {
				if (!ctx.hub)
					throw new Error(
						'[auth-missing:zohosign:managed]: Hub config is required for managed auth.',
					);
				const managedContext = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'zohosign',
					tenantId: ctx.tenantId,
				};
				const { accessToken } = await getManagedAccessToken(managedContext);
				await attachManagedRefreshAuth(ctx, managedContext);
				return accessToken;
			}
			return getOAuthAccessToken(ctx, {
				plugin: 'zohosign',
				tokenUrl: zohosignOAuthTokenUrl(await resolveZohoSignRegion(ctx)),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoSignPlugin;
}

export type { ZohoSignRegion } from './auth';
export {
	createZohoSignOperation,
	getZohoSignInputSchema,
	getZohoSignOutputSchema,
	ZOHOSIGN_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoSignEndpointInputs,
	ZohoSignEndpointOutputs,
	ZohoSignJsonValue,
	ZohoSignOperationId,
} from './endpoints/types';
export {
	ZohoSignEndpointInputSchemas,
	ZohoSignEndpointOutputSchemas,
} from './endpoints/types';
