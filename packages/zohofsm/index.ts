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
import type { ZohoFSMRegion } from './client';
import {
	resolveZohoFSMRegion,
	tryGetStoredKey,
	zohofsmOAuthAuthUrl,
	zohofsmOAuthTokenUrl,
} from './client';
import {
	zohofsmEndpointMeta as generatedEndpointMeta,
	zohofsmEndpointSchemas,
	zohofsmEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoFSMEndpointInputs,
	ZohoFSMEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoFSMSchema } from './schema';
import {
	matchWebhook,
	matchWebhookTenant,
	workflowEvent,
	workflowPayloadSchema,
} from './webhooks';

export type ZohoFSMPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/**
	 * The Zoho data center the org lives in: `us` (default), `eu`, `in`, `au`,
	 * `jp`, `ca`, `cn` or `sa`. API calls and sign-in use that data center's hosts.
	 */
	region?: ZohoFSMRegion;
	/** Use the connected account or a regional OAuth access token. */
	key?: string;
	webhookCredential?: string;
	webhookHooks?: InternalZohoFSMPlugin['webhookHooks'];
	/**
	 * Optional HTTPS proxy for Zoho FSM.
	 */
	baseUrl?: string;
	hooks?: InternalZohoFSMPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohofsmEndpointsNested>;
};

/** A Zoho OAuth connection per account; the access token goes in `Authorization: Zoho-oauthtoken <token>`. */
export const zohofsmAuthConfig = {
	oauth_2: { account: ['api_domain', 'webhook_signature'] as const },
	managed: { account: ['api_domain', 'webhook_signature'] as const },
} as const satisfies PluginAuthConfig;

/**
 * The scopes the plugin asks for: every API area it calls. Zoho takes one
 * comma-separated list.
 */
export const zohofsmOAuthScopes = [
	'ZohoFSM.Modules.ServiceAppointments.UPDATE',
	'ZohoFSM.modules.Assets.CREATE',
	'ZohoFSM.modules.Assets.DELETE',
	'ZohoFSM.modules.Assets.READ',
	'ZohoFSM.modules.Assets.UPDATE',
	'ZohoFSM.modules.Companies.CREATE',
	'ZohoFSM.modules.Companies.DELETE',
	'ZohoFSM.modules.Companies.READ',
	'ZohoFSM.modules.Companies.UPDATE',
	'ZohoFSM.modules.Contacts.CREATE',
	'ZohoFSM.modules.Contacts.DELETE',
	'ZohoFSM.modules.Contacts.READ',
	'ZohoFSM.modules.Contacts.UPDATE',
	'ZohoFSM.modules.Estimates.CREATE',
	'ZohoFSM.modules.Estimates.DELETE',
	'ZohoFSM.modules.Estimates.READ',
	'ZohoFSM.modules.Estimates.UPDATE',
	'ZohoFSM.modules.Requests.CREATE',
	'ZohoFSM.modules.Requests.DELETE',
	'ZohoFSM.modules.Requests.READ',
	'ZohoFSM.modules.Requests.UPDATE',
	'ZohoFSM.modules.ServiceAppointments.CREATE',
	'ZohoFSM.modules.ServiceAppointments.DELETE',
	'ZohoFSM.modules.ServiceAppointments.READ',
	'ZohoFSM.modules.ServiceAppointments.UPDATE',
	'ZohoFSM.modules.Service_And_Parts.CREATE',
	'ZohoFSM.modules.Service_And_Parts.DELETE',
	'ZohoFSM.modules.Service_And_Parts.READ',
	'ZohoFSM.modules.Service_And_Parts.UPDATE',
	'ZohoFSM.modules.WorkOrders.CREATE',
	'ZohoFSM.modules.WorkOrders.DELETE',
	'ZohoFSM.modules.WorkOrders.READ',
	'ZohoFSM.modules.WorkOrders.UPDATE',
	'ZohoFSM.modules.custom.ALL',
	'ZohoFSM.modules.custom.CREATE',
	'ZohoFSM.modules.custom.READ',
	'ZohoFSM.modules.serviceappointments.UPDATE',
	'ZohoFSM.notifications.CREATE',
	'ZohoFSM.users.CREATE',
	'ZohoFSM.users.DELETE',
	'ZohoFSM.users.READ',
	'ZohoFSM.users.UPDATE',
] as const;

export type ZohoFSMContext = CorsairPluginContext<
	typeof ZohoFSMSchema,
	ZohoFSMPluginOptions,
	undefined,
	typeof zohofsmAuthConfig
>;

export type ZohoFSMKeyBuilderContext = KeyBuilderContext<
	ZohoFSMPluginOptions,
	typeof zohofsmAuthConfig
>;

export type ZohoFSMBoundEndpoints = BindEndpoints<
	typeof zohofsmEndpointsNested
>;

export type ZohoFSMEndpoints = {
	[Id in keyof ZohoFSMEndpointOutputs]: CorsairEndpoint<
		ZohoFSMContext,
		ZohoFSMEndpointInputs[Id],
		ZohoFSMEndpointOutputs[Id]
	>;
};

export { zohofsmEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohofsmEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohofsmEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoFSMPlugin<T extends ZohoFSMPluginOptions> = CorsairPlugin<
	'zohofsm',
	typeof ZohoFSMSchema,
	typeof zohofsmEndpointsNested,
	{ workflows: { event: typeof workflowEvent } },
	T,
	typeof defaultAuthType,
	typeof zohofsmAuthConfig
>;

export type InternalZohoFSMPlugin = BaseZohoFSMPlugin<ZohoFSMPluginOptions>;

export type ExternalZohoFSMPlugin<T extends ZohoFSMPluginOptions> =
	BaseZohoFSMPlugin<T>;

export function zohofsm<const T extends ZohoFSMPluginOptions>(
	// Safe: every ZohoFSMPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoFSMPluginOptions & T = {} as ZohoFSMPluginOptions & T,
): ExternalZohoFSMPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohofsm',
		schema: ZohoFSMSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohofsmEndpointsNested,
		webhooks: { workflows: { event: workflowEvent } },
		webhookSchemas: {
			'workflows.event': {
				description: 'Authenticated Zoho workflow event.',
				payload: workflowPayloadSchema,
			},
		},
		webhookHooks: options.webhookHooks,
		authConfig: zohofsmAuthConfig,
		oauthConfig: {
			providerName: 'Zoho FSM',
			authUrl: zohofsmOAuthAuthUrl(options.region),
			tokenUrl: zohofsmOAuthTokenUrl(options.region),
			scopes: [zohofsmOAuthScopes.join(',')],
			// A refresh token comes only with offline access; consent makes Zoho send it again on a reconnect.
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohofsmEndpointMeta,
		endpointSchemas: zohofsmEndpointSchemas,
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
		keyBuilder: async (ctx: ZohoFSMKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const credential = await tryGetStoredKey(() =>
					ctx.keys.get_webhook_signature(),
				);
				return (
					credential ??
					(ctx.tenantId === 'default'
						? options.webhookCredential
						: undefined) ??
					''
				);
			}
			if (
				(ctx.tenantId === undefined || ctx.tenantId === 'default') &&
				options.key
			)
				return options.key;
			if (ctx.authType === 'managed') {
				if (!ctx.hub)
					throw new Error(
						'[auth-missing:zohofsm:managed] Hub configuration is required.',
					);
				const managed = {
					plugin: 'zohofsm',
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
				plugin: 'zohofsm',
				tokenUrl: zohofsmOAuthTokenUrl(await resolveZohoFSMRegion(ctx)),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoFSMPlugin;
}

export type { ZohoFSMRegion } from './client';
export {
	ZOHOFSM_REGIONS,
	zohofsmApiBase,
	zohofsmOAuthTokenUrl,
} from './client';
export {
	createZohoFSMOperation,
	getZohoFSMInputSchema,
	getZohoFSMOutputSchema,
	ZOHOFSM_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoFSMEndpointInputs,
	ZohoFSMEndpointOutputs,
	ZohoFSMJsonValue,
	ZohoFSMOperationId,
} from './endpoints/types';
export {
	ZohoFSMEndpointInputSchemas,
	ZohoFSMEndpointOutputSchemas,
} from './endpoints/types';
