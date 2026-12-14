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
import type { ZohoBugTrackerRegion } from './client';
import {
	resolveZohoBugTrackerRegion,
	zohobugtrackerOAuthAuthUrl,
	zohobugtrackerOAuthTokenUrl,
} from './client';
import {
	zohobugtrackerEndpointMeta as generatedEndpointMeta,
	zohobugtrackerEndpointSchemas,
	zohobugtrackerEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoBugTrackerEndpointInputs,
	ZohoBugTrackerEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoBugTrackerSchema } from './schema';
import {
	matchWebhook,
	matchWebhookTenant,
	workflowEvent,
	workflowPayloadSchema,
} from './webhooks';

export type ZohoBugTrackerPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/**
	 * The Zoho data center the org lives in: `us` (default), `eu`, `in`, `au`,
	 * `jp`, `ca`, `cn` or `sa`. API calls and sign-in use that data center's hosts.
	 */
	region?: ZohoBugTrackerRegion;
	/** Use the connected account or a regional Zoho OAuth access token. */
	key?: string;
	webhookCredential?: string;
	webhookHooks?: InternalZohoBugTrackerPlugin['webhookHooks'];
	/**
	 * Optional HTTPS proxy for the standalone BugTracker API.
	 */
	baseUrl?: string;
	hooks?: InternalZohoBugTrackerPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohobugtrackerEndpointsNested>;
};

/** A Zoho OAuth connection per account; the access token goes in `Authorization: Zoho-oauthtoken <token>`. */
export const zohobugtrackerAuthConfig = {
	oauth_2: { account: ['api_domain', 'webhook_signature'] as const },
	managed: { account: ['api_domain', 'webhook_signature'] as const },
} as const satisfies PluginAuthConfig;

/**
 * The scopes the plugin asks for: every API area it calls. Zoho takes one
 * comma-separated list.
 */
export const zohobugtrackerOAuthScopes = [
	'ZohoBugTracker.bugs.CREATE',
	'ZohoBugTracker.bugs.DELETE',
	'ZohoBugTracker.bugs.READ',
	'ZohoBugTracker.bugs.UPDATE',
	'ZohoBugTracker.portals.READ',
	'ZohoBugTracker.projects.CREATE',
	'ZohoBugTracker.projects.DELETE',
	'ZohoBugTracker.projects.READ',
	'ZohoBugTracker.projects.UPDATE',
] as const;

export type ZohoBugTrackerContext = CorsairPluginContext<
	typeof ZohoBugTrackerSchema,
	ZohoBugTrackerPluginOptions,
	undefined,
	typeof zohobugtrackerAuthConfig
>;

export type ZohoBugTrackerKeyBuilderContext = KeyBuilderContext<
	ZohoBugTrackerPluginOptions,
	typeof zohobugtrackerAuthConfig
>;

export type ZohoBugTrackerBoundEndpoints = BindEndpoints<
	typeof zohobugtrackerEndpointsNested
>;

export type ZohoBugTrackerEndpoints = {
	[Id in keyof ZohoBugTrackerEndpointOutputs]: CorsairEndpoint<
		ZohoBugTrackerContext,
		ZohoBugTrackerEndpointInputs[Id],
		ZohoBugTrackerEndpointOutputs[Id]
	>;
};

export { zohobugtrackerEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohobugtrackerEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohobugtrackerEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoBugTrackerPlugin<T extends ZohoBugTrackerPluginOptions> =
	CorsairPlugin<
		'zohobugtracker',
		typeof ZohoBugTrackerSchema,
		typeof zohobugtrackerEndpointsNested,
		{ workflows: { event: typeof workflowEvent } },
		T,
		typeof defaultAuthType,
		typeof zohobugtrackerAuthConfig
	>;

export type InternalZohoBugTrackerPlugin =
	BaseZohoBugTrackerPlugin<ZohoBugTrackerPluginOptions>;

export type ExternalZohoBugTrackerPlugin<
	T extends ZohoBugTrackerPluginOptions,
> = BaseZohoBugTrackerPlugin<T>;

export function zohobugtracker<const T extends ZohoBugTrackerPluginOptions>(
	// Safe: every ZohoBugTrackerPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoBugTrackerPluginOptions &
		T = {} as ZohoBugTrackerPluginOptions & T,
): ExternalZohoBugTrackerPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohobugtracker',
		schema: ZohoBugTrackerSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohobugtrackerEndpointsNested,
		webhooks: { workflows: { event: workflowEvent } },
		webhookSchemas: {
			'workflows.event': {
				description: 'Authenticated Zoho workflow event.',
				payload: workflowPayloadSchema,
			},
		},
		webhookHooks: options.webhookHooks,
		authConfig: zohobugtrackerAuthConfig,
		oauthConfig: {
			providerName: 'Zoho BugTracker',
			authUrl: zohobugtrackerOAuthAuthUrl(options.region),
			tokenUrl: zohobugtrackerOAuthTokenUrl(options.region),
			scopes: [zohobugtrackerOAuthScopes.join(',')],
			// A refresh token comes only with offline access; consent makes Zoho send it again on a reconnect.
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohobugtrackerEndpointMeta,
		endpointSchemas: zohobugtrackerEndpointSchemas,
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
		keyBuilder: async (ctx: ZohoBugTrackerKeyBuilderContext, source) => {
			if (source === 'webhook')
				return (
					(ctx.tenantId === 'default'
						? options.webhookCredential
						: undefined) ??
					(await ctx.keys.get_webhook_signature()) ??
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
						'[auth-missing:zohobugtracker:managed] Hub configuration is required.',
					);
				const managed = {
					plugin: 'zohobugtracker',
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
				plugin: 'zohobugtracker',
				tokenUrl: zohobugtrackerOAuthTokenUrl(
					await resolveZohoBugTrackerRegion(ctx),
				),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoBugTrackerPlugin;
}

export type { ZohoBugTrackerRegion } from './client';
export {
	ZOHOBUGTRACKER_REGIONS,
	zohobugtrackerApiBase,
	zohobugtrackerOAuthTokenUrl,
} from './client';
export {
	createZohoBugTrackerOperation,
	getZohoBugTrackerInputSchema,
	getZohoBugTrackerOutputSchema,
	ZOHOBUGTRACKER_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoBugTrackerEndpointInputs,
	ZohoBugTrackerEndpointOutputs,
	ZohoBugTrackerJsonValue,
	ZohoBugTrackerOperationId,
} from './endpoints/types';
export {
	ZohoBugTrackerEndpointInputSchemas,
	ZohoBugTrackerEndpointOutputSchemas,
} from './endpoints/types';
