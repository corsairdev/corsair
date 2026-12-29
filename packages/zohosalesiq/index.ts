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
import { getOAuthAccessToken } from 'corsair/core';
import { attachManagedRefreshAuth, getManagedAccessToken } from 'corsair/hub';
import type { ZohoSalesIQRegion } from './client';
import {
	resolveZohoSalesIQRegion,
	zohosalesiqOAuthAuthUrl,
	zohosalesiqOAuthTokenUrl,
} from './client';
import {
	zohosalesiqEndpointMeta as generatedEndpointMeta,
	zohosalesiqEndpointSchemas,
	zohosalesiqEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoSalesIQEndpointInputs,
	ZohoSalesIQEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoSalesIQSchema } from './schema';
import {
	matchWebhook,
	matchWebhookTenant,
	workflowEvent,
	workflowPayloadSchema,
} from './webhooks';

export type ZohoSalesIQPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/**
	 * The Zoho data center the org lives in: `us` (default), `eu`, `in`, `au`,
	 * `jp`, `ca`, `cn` or `sa`. API calls and sign-in use that data center's hosts.
	 */
	region?: ZohoSalesIQRegion;
	/** Use the connected account or a regional Zoho OAuth access token. */
	key?: string;
	webhookCredential?: string;
	/**
	 * Optional HTTPS proxy for the SalesIQ API.
	 */
	baseUrl?: string;
	hooks?: InternalZohoSalesIQPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohosalesiqEndpointsNested>;
};

/** A Zoho OAuth connection per account; the access token goes in `Authorization: Zoho-oauthtoken <token>`. */
export const zohosalesiqAuthConfig = {
	oauth_2: { account: ['api_domain', 'webhook_public_key'] as const },
	managed: { account: ['api_domain', 'webhook_public_key'] as const },
} as const satisfies PluginAuthConfig;

/**
 * The scopes the plugin asks for: every API area it calls. Zoho takes one
 * comma-separated list.
 */
export const zohosalesiqOAuthScopes = [
	'SalesIQ.apps.ALL',
	'SalesIQ.apps.READ',
	'SalesIQ.articles.CREATE',
	'SalesIQ.articles.DELETE',
	'SalesIQ.articles.READ',
	'SalesIQ.articles.UPDATE',
	'SalesIQ.blockedips.CREATE',
	'SalesIQ.blockedips.READ',
	'SalesIQ.blockedips.UPDATE',
	'SalesIQ.bots.CREATE',
	'SalesIQ.bots.READ',
	'SalesIQ.bots.UPDATE',
	'SalesIQ.chatmonitors.CREATE',
	'SalesIQ.chatmonitors.DELETE',
	'SalesIQ.chatmonitors.READ',
	'SalesIQ.chatmonitors.UPDATE',
	'SalesIQ.companies.CREATE',
	'SalesIQ.companies.READ',
	'SalesIQ.companies.UPDATE',
	'SalesIQ.conversations.CREATE',
	'SalesIQ.conversations.DELETE',
	'SalesIQ.conversations.READ',
	'SalesIQ.conversations.UPDATE',
	'SalesIQ.departments.CREATE',
	'SalesIQ.departments.DELETE',
	'SalesIQ.departments.READ',
	'SalesIQ.departments.UPDATE',
	'SalesIQ.emailtemplates.CREATE',
	'SalesIQ.emailtemplates.READ',
	'SalesIQ.emailtemplates.UPDATE',
	'SalesIQ.exports.READ',
	'SalesIQ.faqs.CREATE',
	'SalesIQ.faqs.READ',
	'SalesIQ.faqs.UPDATE',
	'SalesIQ.feedbacks.READ',
	'SalesIQ.integrations.READ',
	'SalesIQ.integrations.UPDATE',
	'SalesIQ.integrationtools.CREATE',
	'SalesIQ.integrationtools.READ',
	'SalesIQ.integrationtools.UPDATE',
	'SalesIQ.media.READ',
	'SalesIQ.operators.CREATE',
	'SalesIQ.operators.DELETE',
	'SalesIQ.operators.READ',
	'SalesIQ.operators.UPDATE',
	'SalesIQ.portals.CREATE',
	'SalesIQ.portals.READ',
	'SalesIQ.portals.UPDATE',
	'SalesIQ.resourcesimports.CREATE',
	'SalesIQ.resourcesimports.READ',
	'SalesIQ.resourcesimports.UPDATE',
	'SalesIQ.spammers.CREATE',
	'SalesIQ.spammers.READ',
	'SalesIQ.spammers.UPDATE',
	'SalesIQ.tags.CREATE',
	'SalesIQ.tags.DELETE',
	'SalesIQ.tags.READ',
	'SalesIQ.tags.UPDATE',
	'SalesIQ.trackingpresets.CREATE',
	'SalesIQ.trackingpresets.DELETE',
	'SalesIQ.trackingpresets.READ',
	'SalesIQ.trackingpresets.UPDATE',
	'SalesIQ.triggerrules.CREATE',
	'SalesIQ.triggerrules.DELETE',
	'SalesIQ.triggerrules.READ',
	'SalesIQ.triggerrules.UPDATE',
	'SalesIQ.visitorchannels.ALL',
	'SalesIQ.visitorchannels.READ',
	'SalesIQ.visitorroutingrules.CREATE',
	'SalesIQ.visitorroutingrules.DELETE',
	'SalesIQ.visitorroutingrules.READ',
	'SalesIQ.visitorroutingrules.UPDATE',
	'SalesIQ.visitors.CREATE',
	'SalesIQ.visitors.READ',
	'SalesIQ.visitors.UPDATE',
	'SalesIQ.webpages.CREATE',
	'SalesIQ.webpages.READ',
	'SalesIQ.webpages.UPDATE',
] as const;

export type ZohoSalesIQContext = CorsairPluginContext<
	typeof ZohoSalesIQSchema,
	ZohoSalesIQPluginOptions,
	undefined,
	typeof zohosalesiqAuthConfig
>;

export type ZohoSalesIQKeyBuilderContext = KeyBuilderContext<
	ZohoSalesIQPluginOptions,
	typeof zohosalesiqAuthConfig
>;

export type ZohoSalesIQBoundEndpoints = BindEndpoints<
	typeof zohosalesiqEndpointsNested
>;

export type ZohoSalesIQEndpoints = {
	[Id in keyof ZohoSalesIQEndpointOutputs]: CorsairEndpoint<
		ZohoSalesIQContext,
		ZohoSalesIQEndpointInputs[Id],
		ZohoSalesIQEndpointOutputs[Id]
	>;
};

export { zohosalesiqEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohosalesiqEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohosalesiqEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoSalesIQPlugin<T extends ZohoSalesIQPluginOptions> =
	CorsairPlugin<
		'zohosalesiq',
		typeof ZohoSalesIQSchema,
		typeof zohosalesiqEndpointsNested,
		{ workflows: { event: typeof workflowEvent } },
		T,
		typeof defaultAuthType,
		typeof zohosalesiqAuthConfig
	>;

export type InternalZohoSalesIQPlugin =
	BaseZohoSalesIQPlugin<ZohoSalesIQPluginOptions>;

export type ExternalZohoSalesIQPlugin<T extends ZohoSalesIQPluginOptions> =
	BaseZohoSalesIQPlugin<T>;

export function zohosalesiq<const T extends ZohoSalesIQPluginOptions>(
	// Safe: every ZohoSalesIQPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoSalesIQPluginOptions &
		T = {} as ZohoSalesIQPluginOptions & T,
): ExternalZohoSalesIQPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohosalesiq',
		schema: ZohoSalesIQSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohosalesiqEndpointsNested,
		webhooks: { workflows: { event: workflowEvent } },
		webhookSchemas: {
			'workflows.event': {
				description: 'Signed Zoho workflow event.',
				payload: workflowPayloadSchema,
			},
		},
		authConfig: zohosalesiqAuthConfig,
		oauthConfig: {
			providerName: 'Zoho SalesIQ',
			authUrl: zohosalesiqOAuthAuthUrl(options.region),
			tokenUrl: zohosalesiqOAuthTokenUrl(options.region),
			scopes: [zohosalesiqOAuthScopes.join(',')],
			// A refresh token comes only with offline access; consent makes Zoho send it again on a reconnect.
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohosalesiqEndpointMeta,
		endpointSchemas: zohosalesiqEndpointSchemas,
		pluginWebhookMatcher: matchWebhook,
		pluginTenantWebhookMatcher: matchWebhookTenant,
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
		keyBuilder: async (ctx: ZohoSalesIQKeyBuilderContext, source) => {
			if (source === 'webhook')
				return (
					(ctx.tenantId === 'default'
						? options.webhookCredential
						: undefined) ??
					(await ctx.keys.get_webhook_public_key()) ??
					''
				);
			if (
				(ctx.tenantId === undefined || ctx.tenantId === 'default') &&
				options.key
			)
				return options.key;
			if (ctx.authType === 'managed') {
				if (!ctx.hub)
					throw new Error(
						'[auth-missing:zohosalesiq:managed] Hub configuration is required.',
					);
				const managed = {
					plugin: 'zohosalesiq',
					keys: ctx.keys,
					hub: ctx.hub,
					tenantId: ctx.tenantId,
				};
				const result = await getManagedAccessToken(managed);
				await attachManagedRefreshAuth(ctx, managed);
				return result.accessToken;
			}
			// The connected account's token, refreshed at the region's accounts host.
			return getOAuthAccessToken(ctx, {
				plugin: 'zohosalesiq',
				tokenUrl: zohosalesiqOAuthTokenUrl(await resolveZohoSalesIQRegion(ctx)),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoSalesIQPlugin;
}

export type { ZohoSalesIQRegion } from './client';
export {
	ZOHOSALESIQ_REGIONS,
	zohosalesiqApiBase,
	zohosalesiqOAuthTokenUrl,
} from './client';
export {
	createZohoSalesIQOperation,
	getZohoSalesIQInputSchema,
	getZohoSalesIQOutputSchema,
	ZOHOSALESIQ_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoSalesIQEndpointInputs,
	ZohoSalesIQEndpointOutputs,
	ZohoSalesIQJsonValue,
	ZohoSalesIQOperationId,
} from './endpoints/types';
export {
	ZohoSalesIQEndpointInputSchemas,
	ZohoSalesIQEndpointOutputSchemas,
} from './endpoints/types';
