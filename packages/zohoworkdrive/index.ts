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
import type { ZohoWorkDriveRegion } from './client';
import {
	resolveZohoWorkDriveRegion,
	zohoworkdriveOAuthAuthUrl,
	zohoworkdriveOAuthTokenUrl,
} from './client';
import {
	zohoworkdriveEndpointMeta as generatedEndpointMeta,
	zohoworkdriveEndpointSchemas,
	zohoworkdriveEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoWorkDriveEndpointInputs,
	ZohoWorkDriveEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoWorkDriveSchema } from './schema';
import {
	matchWebhook,
	matchWebhookTenant,
	workflowEvent,
	workflowPayloadSchema,
} from './webhooks';

export type ZohoWorkDrivePluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/**
	 * The Zoho data center the org lives in: `us` (default), `eu`, `in`, `au`,
	 * `jp`, `ca`, `cn` or `sa`. API calls and sign-in use that data center's hosts.
	 */
	region?: ZohoWorkDriveRegion;
	/** Use the connected account or a regional OAuth access token. */
	key?: string;
	webhookCredential?: string;
	webhookHooks?: InternalZohoWorkDrivePlugin['webhookHooks'];
	/**
	 * Optional HTTPS proxy. Upload and download use the regional file hosts.
	 */
	baseUrl?: string;
	hooks?: InternalZohoWorkDrivePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohoworkdriveEndpointsNested>;
};

/** A Zoho OAuth connection per account; the access token goes in `Authorization: Zoho-oauthtoken <token>`. */
export const zohoworkdriveAuthConfig = {
	oauth_2: { account: ['api_domain', 'webhook_signature'] as const },
	managed: { account: ['api_domain', 'webhook_signature'] as const },
} as const satisfies PluginAuthConfig;

/**
 * The scopes the plugin asks for: every API area it calls. Zoho takes one
 * comma-separated list.
 */
export const zohoworkdriveOAuthScopes = [
	'WorkDrive.Collection.CREATE',
	'WorkDrive.Collection.DELETE',
	'WorkDrive.Collection.READ',
	'WorkDrive.Collection.UPDATE',
	'WorkDrive.comments.CREATE',
	'WorkDrive.comments.DELETE',
	'WorkDrive.comments.READ',
	'WorkDrive.comments.UPDATE',
	'WorkDrive.datatemplates.CREATE',
	'WorkDrive.datatemplates.DELETE',
	'WorkDrive.datatemplates.READ',
	'WorkDrive.datatemplates.UPDATE',
	'WorkDrive.files.CREATE',
	'WorkDrive.files.DELETE',
	'WorkDrive.files.READ',
	'WorkDrive.files.UPDATE',
	'WorkDrive.files.sharing.CREATE',
	'WorkDrive.files.sharing.DELETE',
	'WorkDrive.files.sharing.READ',
	'WorkDrive.files.sharing.UPDATE',
	'WorkDrive.groups.CREATE',
	'WorkDrive.groups.DELETE',
	'WorkDrive.groups.READ',
	'WorkDrive.groups.UPDATE',
	'WorkDrive.labels.CREATE',
	'WorkDrive.labels.DELETE',
	'WorkDrive.labels.READ',
	'WorkDrive.labels.UPDATE',
	'WorkDrive.libraries.CREATE',
	'WorkDrive.libraries.READ',
	'WorkDrive.libraries.UPDATE',
	'WorkDrive.libraries.categories.CREATE',
	'WorkDrive.libraries.categories.DELETE',
	'WorkDrive.libraries.categories.READ',
	'WorkDrive.libraries.categories.UPDATE',
	'WorkDrive.libraries.sharing.READ',
	'WorkDrive.links.CREATE',
	'WorkDrive.links.DELETE',
	'WorkDrive.links.READ',
	'WorkDrive.links.UPDATE',
	'WorkDrive.team.READ',
	'WorkDrive.team.UPDATE',
	'WorkDrive.team.admin.READ',
	'WorkDrive.teamfolders.CREATE',
	'WorkDrive.teamfolders.DELETE',
	'WorkDrive.teamfolders.READ',
	'WorkDrive.teamfolders.UPDATE',
	'WorkDrive.teamfolders.admin.READ',
	'WorkDrive.teamfolders.sharing.CREATE',
	'WorkDrive.teamfolders.sharing.DELETE',
	'WorkDrive.teamfolders.sharing.UPDATE',
	'WorkDrive.users.CREATE',
	'WorkDrive.users.READ',
	'WorkDrive.users.UPDATE',
	'WorkDrive.workflowinstances.CREATE',
	'WorkDrive.workflowinstances.DELETE',
	'WorkDrive.workflowinstances.READ',
	'WorkDrive.workflowinstances.UPDATE',
	'WorkDrive.workflows.READ',
	'ZohoFiles.files.CREATE',
	'ZohoFiles.files.READ',
	'ZohoSearch.securesearch.READ',
] as const;

export type ZohoWorkDriveContext = CorsairPluginContext<
	typeof ZohoWorkDriveSchema,
	ZohoWorkDrivePluginOptions,
	undefined,
	typeof zohoworkdriveAuthConfig
>;

export type ZohoWorkDriveKeyBuilderContext = KeyBuilderContext<
	ZohoWorkDrivePluginOptions,
	typeof zohoworkdriveAuthConfig
>;

export type ZohoWorkDriveBoundEndpoints = BindEndpoints<
	typeof zohoworkdriveEndpointsNested
>;

export type ZohoWorkDriveEndpoints = {
	[Id in keyof ZohoWorkDriveEndpointOutputs]: CorsairEndpoint<
		ZohoWorkDriveContext,
		ZohoWorkDriveEndpointInputs[Id],
		ZohoWorkDriveEndpointOutputs[Id]
	>;
};

export { zohoworkdriveEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohoworkdriveEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohoworkdriveEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoWorkDrivePlugin<T extends ZohoWorkDrivePluginOptions> =
	CorsairPlugin<
		'zohoworkdrive',
		typeof ZohoWorkDriveSchema,
		typeof zohoworkdriveEndpointsNested,
		{ workflows: { event: typeof workflowEvent } },
		T,
		typeof defaultAuthType,
		typeof zohoworkdriveAuthConfig
	>;

export type InternalZohoWorkDrivePlugin =
	BaseZohoWorkDrivePlugin<ZohoWorkDrivePluginOptions>;

export type ExternalZohoWorkDrivePlugin<T extends ZohoWorkDrivePluginOptions> =
	BaseZohoWorkDrivePlugin<T>;

export function zohoworkdrive<const T extends ZohoWorkDrivePluginOptions>(
	// Safe: every ZohoWorkDrivePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoWorkDrivePluginOptions &
		T = {} as ZohoWorkDrivePluginOptions & T,
): ExternalZohoWorkDrivePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohoworkdrive',
		schema: ZohoWorkDriveSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohoworkdriveEndpointsNested,
		webhooks: { workflows: { event: workflowEvent } },
		webhookSchemas: {
			'workflows.event': {
				description: 'Authenticated Zoho workflow event.',
				payload: workflowPayloadSchema,
			},
		},
		webhookHooks: options.webhookHooks,
		authConfig: zohoworkdriveAuthConfig,
		oauthConfig: {
			providerName: 'Zoho WorkDrive',
			authUrl: zohoworkdriveOAuthAuthUrl(options.region),
			tokenUrl: zohoworkdriveOAuthTokenUrl(options.region),
			scopes: [zohoworkdriveOAuthScopes.join(',')],
			// A refresh token comes only with offline access; consent makes Zoho send it again on a reconnect.
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohoworkdriveEndpointMeta,
		endpointSchemas: zohoworkdriveEndpointSchemas,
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
		keyBuilder: async (ctx: ZohoWorkDriveKeyBuilderContext, source) => {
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
						'[auth-missing:zohoworkdrive:managed] Hub configuration is required.',
					);
				const managed = {
					plugin: 'zohoworkdrive',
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
				plugin: 'zohoworkdrive',
				tokenUrl: zohoworkdriveOAuthTokenUrl(
					await resolveZohoWorkDriveRegion(ctx),
				),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoWorkDrivePlugin;
}

export type { ZohoWorkDriveRegion } from './client';
export {
	ZOHOWORKDRIVE_REGIONS,
	zohoworkdriveApiBase,
	zohoworkdriveOAuthTokenUrl,
} from './client';
export {
	createZohoWorkDriveOperation,
	getZohoWorkDriveInputSchema,
	getZohoWorkDriveOutputSchema,
	ZOHOWORKDRIVE_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoWorkDriveEndpointInputs,
	ZohoWorkDriveEndpointOutputs,
	ZohoWorkDriveJsonValue,
	ZohoWorkDriveOperationId,
} from './endpoints/types';
export {
	ZohoWorkDriveEndpointInputSchemas,
	ZohoWorkDriveEndpointOutputSchemas,
} from './endpoints/types';
