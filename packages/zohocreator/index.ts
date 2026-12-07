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
import type { ZohoCreatorRegion } from './client';
import {
	resolveZohoCreatorRegion,
	zohocreatorOAuthAuthUrl,
	zohocreatorOAuthTokenUrl,
} from './client';
import {
	zohocreatorEndpointMeta as generatedEndpointMeta,
	zohocreatorEndpointSchemas,
	zohocreatorEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoCreatorEndpointInputs,
	ZohoCreatorEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoCreatorSchema } from './schema';
import {
	matchesCreatorWorkflow,
	recordChanged,
	recordChangedSchema,
} from './webhooks';

const creatorWebhooks = { records: { changed: recordChanged } } as const;
const creatorWebhookSchemas = {
	'records.changed': {
		description: 'Record event signed by a Zoho Creator Deluge workflow.',
		payload: recordChangedSchema,
		response: recordChangedSchema,
	},
} as const;

export type ZohoCreatorPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/**
	 * The Zoho data center the org lives in: `us` (default), `eu`, `in`, `au`,
	 * `jp`, `ca`, `cn` or `sa`. API calls and sign-in use that data center's hosts.
	 */
	region?: ZohoCreatorRegion;
	/** Optional OAuth access token for scripts and tests. */
	key?: string;
	webhookSecret?: string;
	webhookHooks?: InternalZohoCreatorPlugin['webhookHooks'];
	/**
	 * Optional HTTPS proxy base URL.
	 */
	baseUrl?: string;
	hooks?: InternalZohoCreatorPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohocreatorEndpointsNested>;
};

/** A Zoho OAuth connection per account; the access token goes in `Authorization: Zoho-oauthtoken <token>`. */
export const zohocreatorAuthConfig = {
	oauth_2: { account: ['api_domain', 'webhook_signature'] as const },
	managed: { account: ['api_domain'] as const },
} as const satisfies PluginAuthConfig;

/**
 * The scopes the plugin asks for: every API area it calls. Zoho takes one
 * comma-separated list.
 */
export const zohocreatorOAuthScopes = [
	'ZohoCreator.dashboard.READ',
	'ZohoCreator.meta.application.READ',
	'ZohoCreator.meta.form.READ',
	'ZohoCreator.form.CREATE',
	'ZohoCreator.report.READ',
	'ZohoCreator.report.CREATE',
	'ZohoCreator.report.UPDATE',
	'ZohoCreator.report.DELETE',
	'ZohoCreator.bulk.CREATE',
	'ZohoCreator.bulk.READ',
] as const;

export type ZohoCreatorContext = CorsairPluginContext<
	typeof ZohoCreatorSchema,
	ZohoCreatorPluginOptions,
	undefined,
	typeof zohocreatorAuthConfig
>;

export type ZohoCreatorKeyBuilderContext = KeyBuilderContext<
	ZohoCreatorPluginOptions,
	typeof zohocreatorAuthConfig
>;

export type ZohoCreatorBoundEndpoints = BindEndpoints<
	typeof zohocreatorEndpointsNested
>;

export type ZohoCreatorEndpoints = {
	[Id in keyof ZohoCreatorEndpointOutputs]: CorsairEndpoint<
		ZohoCreatorContext,
		ZohoCreatorEndpointInputs[Id],
		ZohoCreatorEndpointOutputs[Id]
	>;
};

export { zohocreatorEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohocreatorEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohocreatorEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoCreatorPlugin<T extends ZohoCreatorPluginOptions> =
	CorsairPlugin<
		'zohocreator',
		typeof ZohoCreatorSchema,
		typeof zohocreatorEndpointsNested,
		typeof creatorWebhooks,
		T,
		typeof defaultAuthType,
		typeof zohocreatorAuthConfig
	>;

export type InternalZohoCreatorPlugin =
	BaseZohoCreatorPlugin<ZohoCreatorPluginOptions>;

export type ExternalZohoCreatorPlugin<T extends ZohoCreatorPluginOptions> =
	BaseZohoCreatorPlugin<T>;

export function zohocreator<const T extends ZohoCreatorPluginOptions>(
	// Safe: every ZohoCreatorPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoCreatorPluginOptions &
		T = {} as ZohoCreatorPluginOptions & T,
): ExternalZohoCreatorPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohocreator',
		schema: ZohoCreatorSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohocreatorEndpointsNested,
		webhooks: creatorWebhooks,
		webhookSchemas: creatorWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: zohocreatorAuthConfig,
		oauthConfig: {
			providerName: 'Zoho Creator',
			authUrl: zohocreatorOAuthAuthUrl(options.region),
			tokenUrl: zohocreatorOAuthTokenUrl(options.region),
			scopes: [zohocreatorOAuthScopes.join(',')],
			// A refresh token comes only with offline access; consent makes Zoho send it again on a reconnect.
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohocreatorEndpointMeta,
		endpointSchemas: zohocreatorEndpointSchemas,
		pluginWebhookMatcher: matchesCreatorWorkflow,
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
		keyBuilder: async (ctx: ZohoCreatorKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (options.webhookSecret) return options.webhookSecret;
				return ctx.authType === 'oauth_2'
					? ((await ctx.keys.get_webhook_signature()) ?? '')
					: '';
			}
			if (options.key) return options.key;
			if (ctx.authType === 'managed') {
				if (!ctx.hub)
					throw new Error(
						'[auth-missing:zohocreator:managed] Hub configuration is required.',
					);
				const managed = {
					plugin: 'zohocreator',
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
				plugin: 'zohocreator',
				tokenUrl: zohocreatorOAuthTokenUrl(await resolveZohoCreatorRegion(ctx)),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoCreatorPlugin;
}

export type { ZohoCreatorRegion } from './client';
export {
	ZOHOCREATOR_REGIONS,
	zohocreatorApiBase,
	zohocreatorOAuthTokenUrl,
} from './client';
export {
	createZohoCreatorOperation,
	getZohoCreatorInputSchema,
	getZohoCreatorOutputSchema,
	ZOHOCREATOR_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoCreatorEndpointInputs,
	ZohoCreatorEndpointOutputs,
	ZohoCreatorJsonValue,
	ZohoCreatorOperationId,
} from './endpoints/types';
export {
	ZohoCreatorEndpointInputSchemas,
	ZohoCreatorEndpointOutputSchemas,
} from './endpoints/types';
