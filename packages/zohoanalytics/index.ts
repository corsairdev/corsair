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
import type { ZohoAnalyticsRegion } from './auth';
import {
	resolveZohoAnalyticsRegion,
	zohoanalyticsOAuthAuthUrl,
	zohoanalyticsOAuthScopes,
	zohoanalyticsOAuthTokenUrl,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	zohoanalyticsEndpointMeta as generatedEndpointMeta,
	zohoanalyticsEndpointSchemas,
	zohoanalyticsEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoAnalyticsEndpointInputs,
	ZohoAnalyticsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoAnalyticsSchema } from './schema';
import {
	matchZohoAnalyticsTenantWebhook,
	matchZohoAnalyticsWebhook,
	zohoanalyticsWebhookSchemas,
	zohoanalyticsWebhooks,
} from './webhooks';

export type ZohoAnalyticsPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	region?: ZohoAnalyticsRegion;
	webhookHooks?: InternalZohoAnalyticsPlugin['webhookHooks'];
	hooks?: InternalZohoAnalyticsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohoanalyticsEndpointsNested>;
};

/** Accounts keep their Zoho API domain alongside their OAuth token. */
export const zohoanalyticsAuthConfig = {
	oauth_2: { account: ['api_domain', 'webhook_signature'] as const },
	managed: { account: ['api_domain', 'webhook_signature'] as const },
} as const satisfies PluginAuthConfig;

export type ZohoAnalyticsContext = CorsairPluginContext<
	typeof ZohoAnalyticsSchema,
	ZohoAnalyticsPluginOptions,
	undefined,
	typeof zohoanalyticsAuthConfig
>;

export type ZohoAnalyticsKeyBuilderContext = KeyBuilderContext<
	ZohoAnalyticsPluginOptions,
	typeof zohoanalyticsAuthConfig
>;

export type ZohoAnalyticsBoundEndpoints = BindEndpoints<
	typeof zohoanalyticsEndpointsNested
>;

export type ZohoAnalyticsEndpoints = {
	[Id in keyof ZohoAnalyticsEndpointOutputs]: CorsairEndpoint<
		ZohoAnalyticsContext,
		ZohoAnalyticsEndpointInputs[Id],
		ZohoAnalyticsEndpointOutputs[Id]
	>;
};

export { zohoanalyticsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohoanalyticsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohoanalyticsEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoAnalyticsPlugin<T extends ZohoAnalyticsPluginOptions> =
	CorsairPlugin<
		'zohoanalytics',
		typeof ZohoAnalyticsSchema,
		typeof zohoanalyticsEndpointsNested,
		typeof zohoanalyticsWebhooks,
		T,
		typeof defaultAuthType,
		typeof zohoanalyticsAuthConfig
	>;

export type InternalZohoAnalyticsPlugin =
	BaseZohoAnalyticsPlugin<ZohoAnalyticsPluginOptions>;

export type ExternalZohoAnalyticsPlugin<T extends ZohoAnalyticsPluginOptions> =
	BaseZohoAnalyticsPlugin<T>;

export function zohoanalytics<const T extends ZohoAnalyticsPluginOptions>(
	// Safe: every ZohoAnalyticsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoAnalyticsPluginOptions &
		T = {} as ZohoAnalyticsPluginOptions & T,
): ExternalZohoAnalyticsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohoanalytics',
		schema: ZohoAnalyticsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohoanalyticsEndpointsNested,
		webhooks: zohoanalyticsWebhooks,
		webhookSchemas: zohoanalyticsWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: zohoanalyticsAuthConfig,
		oauthConfig: {
			providerName: 'Zoho Analytics',
			authUrl: zohoanalyticsOAuthAuthUrl(options.region),
			tokenUrl: zohoanalyticsOAuthTokenUrl(options.region),
			scopes: [zohoanalyticsOAuthScopes.join(',')],
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohoanalyticsEndpointMeta,
		endpointSchemas: zohoanalyticsEndpointSchemas,
		pluginWebhookMatcher: matchZohoAnalyticsWebhook,
		pluginTenantWebhookMatcher: matchZohoAnalyticsTenantWebhook,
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
		keyBuilder: async (ctx: ZohoAnalyticsKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const secret = await tryGetStoredKey(() =>
					ctx.keys.get_webhook_signature(),
				);
				if (!secret?.trim())
					throw new AuthMissingError('zohoanalytics', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed') {
				if (!ctx.hub)
					throw new Error(
						'[auth-missing:zohoanalytics:managed]: Hub config is required for managed auth.',
					);
				const managedContext = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'zohoanalytics',
					tenantId: ctx.tenantId,
				};
				const { accessToken } = await getManagedAccessToken(managedContext);
				await attachManagedRefreshAuth(ctx, managedContext);
				return accessToken;
			}
			return getOAuthAccessToken(ctx, {
				plugin: 'zohoanalytics',
				tokenUrl: zohoanalyticsOAuthTokenUrl(
					await resolveZohoAnalyticsRegion(ctx),
				),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoAnalyticsPlugin;
}

export type { ZohoAnalyticsRegion } from './auth';
export {
	createZohoAnalyticsOperation,
	getZohoAnalyticsInputSchema,
	getZohoAnalyticsOutputSchema,
	ZOHOANALYTICS_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoAnalyticsEndpointInputs,
	ZohoAnalyticsEndpointOutputs,
	ZohoAnalyticsJsonValue,
	ZohoAnalyticsOperationId,
} from './endpoints/types';
export {
	ZohoAnalyticsEndpointInputSchemas,
	ZohoAnalyticsEndpointOutputSchemas,
} from './endpoints/types';
