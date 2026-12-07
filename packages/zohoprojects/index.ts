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
import type { ZohoProjectsRegion } from './auth';
import {
	resolveZohoProjectsRegion,
	zohoprojectsOAuthAuthUrl,
	zohoprojectsOAuthScopes,
	zohoprojectsOAuthTokenUrl,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	zohoprojectsEndpointMeta as generatedEndpointMeta,
	zohoprojectsEndpointSchemas,
	zohoprojectsEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoProjectsEndpointInputs,
	ZohoProjectsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoProjectsSchema } from './schema';
import {
	matchZohoProjectsTenantWebhook,
	matchZohoProjectsWebhook,
	zohoprojectsWebhookSchemas,
	zohoprojectsWebhooks,
} from './webhooks';

export type ZohoProjectsPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	region?: ZohoProjectsRegion;
	webhookHooks?: InternalZohoProjectsPlugin['webhookHooks'];
	hooks?: InternalZohoProjectsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohoprojectsEndpointsNested>;
};

/** Accounts keep their Zoho API domain alongside their OAuth token. */
export const zohoprojectsAuthConfig = {
	oauth_2: { account: ['api_domain', 'webhook_signature'] as const },
	managed: { account: ['api_domain', 'webhook_signature'] as const },
} as const satisfies PluginAuthConfig;

export type ZohoProjectsContext = CorsairPluginContext<
	typeof ZohoProjectsSchema,
	ZohoProjectsPluginOptions,
	undefined,
	typeof zohoprojectsAuthConfig
>;

export type ZohoProjectsKeyBuilderContext = KeyBuilderContext<
	ZohoProjectsPluginOptions,
	typeof zohoprojectsAuthConfig
>;

export type ZohoProjectsBoundEndpoints = BindEndpoints<
	typeof zohoprojectsEndpointsNested
>;

export type ZohoProjectsEndpoints = {
	[Id in keyof ZohoProjectsEndpointOutputs]: CorsairEndpoint<
		ZohoProjectsContext,
		ZohoProjectsEndpointInputs[Id],
		ZohoProjectsEndpointOutputs[Id]
	>;
};

export { zohoprojectsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohoprojectsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohoprojectsEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoProjectsPlugin<T extends ZohoProjectsPluginOptions> =
	CorsairPlugin<
		'zohoprojects',
		typeof ZohoProjectsSchema,
		typeof zohoprojectsEndpointsNested,
		typeof zohoprojectsWebhooks,
		T,
		typeof defaultAuthType,
		typeof zohoprojectsAuthConfig
	>;

export type InternalZohoProjectsPlugin =
	BaseZohoProjectsPlugin<ZohoProjectsPluginOptions>;

export type ExternalZohoProjectsPlugin<T extends ZohoProjectsPluginOptions> =
	BaseZohoProjectsPlugin<T>;

export function zohoprojects<const T extends ZohoProjectsPluginOptions>(
	// Safe: every ZohoProjectsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoProjectsPluginOptions &
		T = {} as ZohoProjectsPluginOptions & T,
): ExternalZohoProjectsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohoprojects',
		schema: ZohoProjectsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohoprojectsEndpointsNested,
		webhooks: zohoprojectsWebhooks,
		webhookSchemas: zohoprojectsWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: zohoprojectsAuthConfig,
		oauthConfig: {
			providerName: 'Zoho Projects',
			authUrl: zohoprojectsOAuthAuthUrl(options.region),
			tokenUrl: zohoprojectsOAuthTokenUrl(options.region),
			scopes: [zohoprojectsOAuthScopes.join(',')],
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohoprojectsEndpointMeta,
		endpointSchemas: zohoprojectsEndpointSchemas,
		pluginWebhookMatcher: matchZohoProjectsWebhook,
		pluginTenantWebhookMatcher: matchZohoProjectsTenantWebhook,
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
		keyBuilder: async (ctx: ZohoProjectsKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const secret = await tryGetStoredKey(() =>
					ctx.keys.get_webhook_signature(),
				);
				if (!secret?.trim())
					throw new AuthMissingError('zohoprojects', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed') {
				if (!ctx.hub)
					throw new Error(
						'[auth-missing:zohoprojects:managed]: Hub config is required for managed auth.',
					);
				const managedContext = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'zohoprojects',
					tenantId: ctx.tenantId,
				};
				const { accessToken } = await getManagedAccessToken(managedContext);
				await attachManagedRefreshAuth(ctx, managedContext);
				return accessToken;
			}
			return getOAuthAccessToken(ctx, {
				plugin: 'zohoprojects',
				tokenUrl: zohoprojectsOAuthTokenUrl(
					await resolveZohoProjectsRegion(ctx),
				),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoProjectsPlugin;
}

export type { ZohoProjectsRegion } from './auth';
export {
	createZohoProjectsOperation,
	getZohoProjectsInputSchema,
	getZohoProjectsOutputSchema,
	ZOHOPROJECTS_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoProjectsEndpointInputs,
	ZohoProjectsEndpointOutputs,
	ZohoProjectsJsonValue,
	ZohoProjectsOperationId,
} from './endpoints/types';
export {
	ZohoProjectsEndpointInputSchemas,
	ZohoProjectsEndpointOutputSchemas,
} from './endpoints/types';
