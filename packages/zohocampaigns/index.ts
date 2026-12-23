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
import type { ZohoCampaignsRegion } from './auth';
import {
	resolveZohoCampaignsRegion,
	zohocampaignsOAuthAuthUrl,
	zohocampaignsOAuthScopes,
	zohocampaignsOAuthTokenUrl,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	zohocampaignsEndpointMeta as generatedEndpointMeta,
	zohocampaignsEndpointSchemas,
	zohocampaignsEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoCampaignsEndpointInputs,
	ZohoCampaignsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoCampaignsSchema } from './schema';
import {
	matchZohoCampaignsTenantWebhook,
	matchZohoCampaignsWebhook,
	zohocampaignsWebhookSchemas,
	zohocampaignsWebhooks,
} from './webhooks';

export type ZohoCampaignsPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	region?: ZohoCampaignsRegion;
	webhookHooks?: InternalZohoCampaignsPlugin['webhookHooks'];
	hooks?: InternalZohoCampaignsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohocampaignsEndpointsNested>;
};

/** Accounts keep their Zoho API domain alongside their OAuth token. */
export const zohocampaignsAuthConfig = {
	oauth_2: { account: ['api_domain', 'webhook_signature'] as const },
	managed: { account: ['api_domain', 'webhook_signature'] as const },
} as const satisfies PluginAuthConfig;

export type ZohoCampaignsContext = CorsairPluginContext<
	typeof ZohoCampaignsSchema,
	ZohoCampaignsPluginOptions,
	undefined,
	typeof zohocampaignsAuthConfig
>;

export type ZohoCampaignsKeyBuilderContext = KeyBuilderContext<
	ZohoCampaignsPluginOptions,
	typeof zohocampaignsAuthConfig
>;

export type ZohoCampaignsBoundEndpoints = BindEndpoints<
	typeof zohocampaignsEndpointsNested
>;

export type ZohoCampaignsEndpoints = {
	[Id in keyof ZohoCampaignsEndpointOutputs]: CorsairEndpoint<
		ZohoCampaignsContext,
		ZohoCampaignsEndpointInputs[Id],
		ZohoCampaignsEndpointOutputs[Id]
	>;
};

export { zohocampaignsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohocampaignsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohocampaignsEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoCampaignsPlugin<T extends ZohoCampaignsPluginOptions> =
	CorsairPlugin<
		'zohocampaigns',
		typeof ZohoCampaignsSchema,
		typeof zohocampaignsEndpointsNested,
		typeof zohocampaignsWebhooks,
		T,
		typeof defaultAuthType,
		typeof zohocampaignsAuthConfig
	>;

export type InternalZohoCampaignsPlugin =
	BaseZohoCampaignsPlugin<ZohoCampaignsPluginOptions>;

export type ExternalZohoCampaignsPlugin<T extends ZohoCampaignsPluginOptions> =
	BaseZohoCampaignsPlugin<T>;

export function zohocampaigns<const T extends ZohoCampaignsPluginOptions>(
	// Safe: every ZohoCampaignsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoCampaignsPluginOptions &
		T = {} as ZohoCampaignsPluginOptions & T,
): ExternalZohoCampaignsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohocampaigns',
		schema: ZohoCampaignsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohocampaignsEndpointsNested,
		webhooks: zohocampaignsWebhooks,
		webhookSchemas: zohocampaignsWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: zohocampaignsAuthConfig,
		oauthConfig: {
			providerName: 'Zoho Campaigns',
			authUrl: zohocampaignsOAuthAuthUrl(options.region),
			tokenUrl: zohocampaignsOAuthTokenUrl(options.region),
			scopes: [zohocampaignsOAuthScopes.join(',')],
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohocampaignsEndpointMeta,
		endpointSchemas: zohocampaignsEndpointSchemas,
		pluginWebhookMatcher: matchZohoCampaignsWebhook,
		pluginTenantWebhookMatcher: matchZohoCampaignsTenantWebhook,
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
		keyBuilder: async (ctx: ZohoCampaignsKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const secret = await tryGetStoredKey(() =>
					ctx.keys.get_webhook_signature(),
				);
				if (!secret?.trim())
					throw new AuthMissingError('zohocampaigns', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed') {
				if (!ctx.hub)
					throw new Error(
						'[auth-missing:zohocampaigns:managed]: Hub config is required for managed auth.',
					);
				const managedContext = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'zohocampaigns',
					tenantId: ctx.tenantId,
				};
				const { accessToken } = await getManagedAccessToken(managedContext);
				await attachManagedRefreshAuth(ctx, managedContext);
				return accessToken;
			}
			return getOAuthAccessToken(ctx, {
				plugin: 'zohocampaigns',
				tokenUrl: zohocampaignsOAuthTokenUrl(
					await resolveZohoCampaignsRegion(ctx),
				),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoCampaignsPlugin;
}

export type { ZohoCampaignsRegion } from './auth';
export {
	createZohoCampaignsOperation,
	getZohoCampaignsInputSchema,
	getZohoCampaignsOutputSchema,
	ZOHOCAMPAIGNS_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoCampaignsEndpointInputs,
	ZohoCampaignsEndpointOutputs,
	ZohoCampaignsJsonValue,
	ZohoCampaignsOperationId,
} from './endpoints/types';
export {
	ZohoCampaignsEndpointInputSchemas,
	ZohoCampaignsEndpointOutputSchemas,
} from './endpoints/types';
