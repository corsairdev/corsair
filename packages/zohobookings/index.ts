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
import type { ZohoBookingsRegion } from './auth';
import {
	resolveZohoBookingsRegion,
	zohobookingsOAuthAuthUrl,
	zohobookingsOAuthScopes,
	zohobookingsOAuthTokenUrl,
} from './auth';
import {
	zohobookingsEndpointMeta as generatedEndpointMeta,
	zohobookingsEndpointSchemas,
	zohobookingsEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoBookingsEndpointInputs,
	ZohoBookingsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoBookingsSchema } from './schema';

export type ZohoBookingsPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	region?: ZohoBookingsRegion;
	hooks?: InternalZohoBookingsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohobookingsEndpointsNested>;
};

/** Accounts keep their Zoho API domain alongside their OAuth token. */
export const zohobookingsAuthConfig = {
	oauth_2: { account: ['api_domain'] as const },
	managed: { account: ['api_domain'] as const },
} as const satisfies PluginAuthConfig;

export type ZohoBookingsContext = CorsairPluginContext<
	typeof ZohoBookingsSchema,
	ZohoBookingsPluginOptions,
	undefined,
	typeof zohobookingsAuthConfig
>;

export type ZohoBookingsKeyBuilderContext = KeyBuilderContext<
	ZohoBookingsPluginOptions,
	typeof zohobookingsAuthConfig
>;

export type ZohoBookingsBoundEndpoints = BindEndpoints<
	typeof zohobookingsEndpointsNested
>;

export type ZohoBookingsEndpoints = {
	[Id in keyof ZohoBookingsEndpointOutputs]: CorsairEndpoint<
		ZohoBookingsContext,
		ZohoBookingsEndpointInputs[Id],
		ZohoBookingsEndpointOutputs[Id]
	>;
};

export { zohobookingsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohobookingsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohobookingsEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoBookingsPlugin<T extends ZohoBookingsPluginOptions> =
	CorsairPlugin<
		'zohobookings',
		typeof ZohoBookingsSchema,
		typeof zohobookingsEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof zohobookingsAuthConfig
	>;

export type InternalZohoBookingsPlugin =
	BaseZohoBookingsPlugin<ZohoBookingsPluginOptions>;

export type ExternalZohoBookingsPlugin<T extends ZohoBookingsPluginOptions> =
	BaseZohoBookingsPlugin<T>;

export function zohobookings<const T extends ZohoBookingsPluginOptions>(
	// Safe: every ZohoBookingsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoBookingsPluginOptions &
		T = {} as ZohoBookingsPluginOptions & T,
): ExternalZohoBookingsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohobookings',
		schema: ZohoBookingsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohobookingsEndpointsNested,
		webhooks: {},
		authConfig: zohobookingsAuthConfig,
		oauthConfig: {
			providerName: 'Zoho Bookings',
			authUrl: zohobookingsOAuthAuthUrl(options.region),
			tokenUrl: zohobookingsOAuthTokenUrl(options.region),
			scopes: [zohobookingsOAuthScopes.join(',')],
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohobookingsEndpointMeta,
		endpointSchemas: zohobookingsEndpointSchemas,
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
		keyBuilder: async (ctx: ZohoBookingsKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed') {
				if (!ctx.hub)
					throw new Error(
						'[auth-missing:zohobookings:managed]: Hub config is required for managed auth.',
					);
				const managedContext = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'zohobookings',
					tenantId: ctx.tenantId,
				};
				const { accessToken } = await getManagedAccessToken(managedContext);
				await attachManagedRefreshAuth(ctx, managedContext);
				return accessToken;
			}
			return getOAuthAccessToken(ctx, {
				plugin: 'zohobookings',
				tokenUrl: zohobookingsOAuthTokenUrl(
					await resolveZohoBookingsRegion(ctx),
				),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoBookingsPlugin;
}

export type { ZohoBookingsRegion } from './auth';
export {
	createZohoBookingsOperation,
	getZohoBookingsInputSchema,
	getZohoBookingsOutputSchema,
	ZOHOBOOKINGS_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoBookingsEndpointInputs,
	ZohoBookingsEndpointOutputs,
	ZohoBookingsJsonValue,
	ZohoBookingsOperationId,
} from './endpoints/types';
export {
	ZohoBookingsEndpointInputSchemas,
	ZohoBookingsEndpointOutputSchemas,
} from './endpoints/types';
