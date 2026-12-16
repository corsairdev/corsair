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
import type { ZohoMeetingRegion } from './client';
import {
	resolveZohoMeetingRegion,
	zohomeetingOAuthAuthUrl,
	zohomeetingOAuthTokenUrl,
} from './client';
import {
	zohomeetingEndpointMeta as generatedEndpointMeta,
	zohomeetingEndpointSchemas,
	zohomeetingEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoMeetingEndpointInputs,
	ZohoMeetingEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoMeetingSchema } from './schema';
import {
	matchesWebinarWorkflow,
	matchWebinarTenant,
	workflowEvent,
	workflowPayloadSchema,
} from './webhooks';

const meetingWebhooks = { webinars: { event: workflowEvent } } as const;
const meetingWebhookSchemas = {
	'webinars.event': {
		description: 'Signed workflow delivery from Zoho Webinar.',
		payload: workflowPayloadSchema,
		response: workflowPayloadSchema,
	},
} as const;

export type ZohoMeetingPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/**
	 * The Zoho data center the org lives in: `us` (default), `eu`, `in`, `au`,
	 * `jp`, `ca`, `cn` or `sa`. API calls and sign-in use that data center's hosts.
	 */
	region?: ZohoMeetingRegion;
	/** Optional OAuth access token for scripts and tests. */
	key?: string;
	webhookSecret?: string;
	webhookHooks?: InternalZohoMeetingPlugin['webhookHooks'];
	/**
	 * Optional HTTPS proxy base URL.
	 */
	baseUrl?: string;
	hooks?: InternalZohoMeetingPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohomeetingEndpointsNested>;
};

/** A Zoho OAuth connection per account; the access token goes in `Authorization: Zoho-oauthtoken <token>`. */
export const zohomeetingAuthConfig = {
	oauth_2: { account: ['api_domain', 'webhook_signature'] as const },
	managed: { account: ['api_domain', 'webhook_signature'] as const },
} as const satisfies PluginAuthConfig;

/**
 * The scopes the plugin asks for: every API area it calls. Zoho takes one
 * comma-separated list.
 */
export const zohomeetingOAuthScopes = [
	'ZohoFiles.files.READ',
	'ZohoMeeting.department.READ',
	'ZohoMeeting.license.READ',
	'ZohoMeeting.manageOrg.READ',
	'ZohoMeeting.meeting.CREATE',
	'ZohoMeeting.meeting.DELETE',
	'ZohoMeeting.meeting.READ',
	'ZohoMeeting.meeting.UPDATE',
	'ZohoMeeting.meetinguds.READ',
	'ZohoMeeting.misc.READ',
	'ZohoMeeting.recording.DELETE',
	'ZohoMeeting.recording.READ',
	'ZohoMeeting.sdk.CREATE',
	'ZohoMeeting.sdk.READ',
	'ZohoMeeting.user.READ',
	'ZohoMeeting.webinar.CREATE',
	'ZohoMeeting.webinar.DELETE',
	'ZohoMeeting.webinar.READ',
	'ZohoMeeting.webinar.UPDATE',
	'ZohoWebinar.webinar.READ',
] as const;

export type ZohoMeetingContext = CorsairPluginContext<
	typeof ZohoMeetingSchema,
	ZohoMeetingPluginOptions,
	undefined,
	typeof zohomeetingAuthConfig
>;

export type ZohoMeetingKeyBuilderContext = KeyBuilderContext<
	ZohoMeetingPluginOptions,
	typeof zohomeetingAuthConfig
>;

export type ZohoMeetingBoundEndpoints = BindEndpoints<
	typeof zohomeetingEndpointsNested
>;

export type ZohoMeetingEndpoints = {
	[Id in keyof ZohoMeetingEndpointOutputs]: CorsairEndpoint<
		ZohoMeetingContext,
		ZohoMeetingEndpointInputs[Id],
		ZohoMeetingEndpointOutputs[Id]
	>;
};

export { zohomeetingEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohomeetingEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohomeetingEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoMeetingPlugin<T extends ZohoMeetingPluginOptions> =
	CorsairPlugin<
		'zohomeeting',
		typeof ZohoMeetingSchema,
		typeof zohomeetingEndpointsNested,
		typeof meetingWebhooks,
		T,
		typeof defaultAuthType,
		typeof zohomeetingAuthConfig
	>;

export type InternalZohoMeetingPlugin =
	BaseZohoMeetingPlugin<ZohoMeetingPluginOptions>;

export type ExternalZohoMeetingPlugin<T extends ZohoMeetingPluginOptions> =
	BaseZohoMeetingPlugin<T>;

export function zohomeeting<const T extends ZohoMeetingPluginOptions>(
	// Safe: every ZohoMeetingPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoMeetingPluginOptions &
		T = {} as ZohoMeetingPluginOptions & T,
): ExternalZohoMeetingPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohomeeting',
		schema: ZohoMeetingSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohomeetingEndpointsNested,
		webhooks: meetingWebhooks,
		webhookSchemas: meetingWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: zohomeetingAuthConfig,
		oauthConfig: {
			providerName: 'Zoho Meeting',
			authUrl: zohomeetingOAuthAuthUrl(options.region),
			tokenUrl: zohomeetingOAuthTokenUrl(options.region),
			scopes: [zohomeetingOAuthScopes.join(',')],
			// A refresh token comes only with offline access; consent makes Zoho send it again on a reconnect.
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohomeetingEndpointMeta,
		endpointSchemas: zohomeetingEndpointSchemas,
		pluginWebhookMatcher: matchesWebinarWorkflow,
		pluginTenantWebhookMatcher: matchWebinarTenant,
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
		keyBuilder: async (ctx: ZohoMeetingKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (ctx.tenantId === 'default' && options.webhookSecret)
					return options.webhookSecret;
				return (await ctx.keys.get_webhook_signature()) ?? '';
			}
			if (
				(ctx.tenantId === undefined || ctx.tenantId === 'default') &&
				options.key
			)
				return options.key;
			if (ctx.authType === 'managed') {
				if (!ctx.hub)
					throw new Error(
						'[auth-missing:zohomeeting:managed] Hub configuration is required.',
					);
				const managed = {
					plugin: 'zohomeeting',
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
				plugin: 'zohomeeting',
				tokenUrl: zohomeetingOAuthTokenUrl(await resolveZohoMeetingRegion(ctx)),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoMeetingPlugin;
}

export type { ZohoMeetingRegion } from './client';
export {
	ZOHOMEETING_REGIONS,
	zohomeetingApiBase,
	zohomeetingOAuthTokenUrl,
} from './client';
export {
	createZohoMeetingOperation,
	getZohoMeetingInputSchema,
	getZohoMeetingOutputSchema,
	ZOHOMEETING_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoMeetingEndpointInputs,
	ZohoMeetingEndpointOutputs,
	ZohoMeetingJsonValue,
	ZohoMeetingOperationId,
} from './endpoints/types';
export {
	ZohoMeetingEndpointInputSchemas,
	ZohoMeetingEndpointOutputSchemas,
} from './endpoints/types';
