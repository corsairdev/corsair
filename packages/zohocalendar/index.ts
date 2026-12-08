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
import type { ZohoCalendarRegion } from './auth';
import {
	resolveZohoCalendarRegion,
	zohocalendarOAuthAuthUrl,
	zohocalendarOAuthScopes,
	zohocalendarOAuthTokenUrl,
} from './auth';
import {
	zohocalendarEndpointMeta as generatedEndpointMeta,
	zohocalendarEndpointSchemas,
	zohocalendarEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoCalendarEndpointInputs,
	ZohoCalendarEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoCalendarSchema } from './schema';

export type ZohoCalendarPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	region?: ZohoCalendarRegion;
	hooks?: InternalZohoCalendarPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohocalendarEndpointsNested>;
};

/** Accounts keep their Zoho API domain alongside their OAuth token. */
export const zohocalendarAuthConfig = {
	oauth_2: { account: ['api_domain'] as const },
	managed: { account: ['api_domain'] as const },
} as const satisfies PluginAuthConfig;

export type ZohoCalendarContext = CorsairPluginContext<
	typeof ZohoCalendarSchema,
	ZohoCalendarPluginOptions,
	undefined,
	typeof zohocalendarAuthConfig
>;

export type ZohoCalendarKeyBuilderContext = KeyBuilderContext<
	ZohoCalendarPluginOptions,
	typeof zohocalendarAuthConfig
>;

export type ZohoCalendarBoundEndpoints = BindEndpoints<
	typeof zohocalendarEndpointsNested
>;

export type ZohoCalendarEndpoints = {
	[Id in keyof ZohoCalendarEndpointOutputs]: CorsairEndpoint<
		ZohoCalendarContext,
		ZohoCalendarEndpointInputs[Id],
		ZohoCalendarEndpointOutputs[Id]
	>;
};

export { zohocalendarEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohocalendarEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohocalendarEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoCalendarPlugin<T extends ZohoCalendarPluginOptions> =
	CorsairPlugin<
		'zohocalendar',
		typeof ZohoCalendarSchema,
		typeof zohocalendarEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof zohocalendarAuthConfig
	>;

export type InternalZohoCalendarPlugin =
	BaseZohoCalendarPlugin<ZohoCalendarPluginOptions>;

export type ExternalZohoCalendarPlugin<T extends ZohoCalendarPluginOptions> =
	BaseZohoCalendarPlugin<T>;

export function zohocalendar<const T extends ZohoCalendarPluginOptions>(
	// Safe: every ZohoCalendarPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoCalendarPluginOptions &
		T = {} as ZohoCalendarPluginOptions & T,
): ExternalZohoCalendarPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohocalendar',
		schema: ZohoCalendarSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohocalendarEndpointsNested,
		webhooks: {},
		authConfig: zohocalendarAuthConfig,
		oauthConfig: {
			providerName: 'Zoho Calendar',
			authUrl: zohocalendarOAuthAuthUrl(options.region),
			tokenUrl: zohocalendarOAuthTokenUrl(options.region),
			scopes: [zohocalendarOAuthScopes.join(',')],
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohocalendarEndpointMeta,
		endpointSchemas: zohocalendarEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: ZohoCalendarKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed') {
				if (!ctx.hub)
					throw new Error(
						'[auth-missing:zohocalendar:managed]: Hub config is required for managed auth.',
					);
				const managedContext = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'zohocalendar',
					tenantId: ctx.tenantId,
				};
				const { accessToken } = await getManagedAccessToken(managedContext);
				await attachManagedRefreshAuth(ctx, managedContext);
				return accessToken;
			}
			return getOAuthAccessToken(ctx, {
				plugin: 'zohocalendar',
				tokenUrl: zohocalendarOAuthTokenUrl(
					await resolveZohoCalendarRegion(ctx),
				),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoCalendarPlugin;
}

export type { ZohoCalendarRegion } from './auth';
export {
	createZohoCalendarOperation,
	getZohoCalendarInputSchema,
	getZohoCalendarOutputSchema,
	ZOHOCALENDAR_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoCalendarEndpointInputs,
	ZohoCalendarEndpointOutputs,
	ZohoCalendarJsonValue,
	ZohoCalendarOperationId,
} from './endpoints/types';
export {
	ZohoCalendarEndpointInputSchemas,
	ZohoCalendarEndpointOutputSchemas,
} from './endpoints/types';
