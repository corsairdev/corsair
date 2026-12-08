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
import type { ZohoRecruitRegion } from './auth';
import {
	resolveZohoRecruitRegion,
	zohorecruitOAuthAuthUrl,
	zohorecruitOAuthScopes,
	zohorecruitOAuthTokenUrl,
} from './auth';
import {
	zohorecruitEndpointMeta as generatedEndpointMeta,
	zohorecruitEndpointSchemas,
	zohorecruitEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoRecruitEndpointInputs,
	ZohoRecruitEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoRecruitSchema } from './schema';

export type ZohoRecruitPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	region?: ZohoRecruitRegion;
	hooks?: InternalZohoRecruitPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohorecruitEndpointsNested>;
};

/** Accounts keep their Zoho API domain alongside their OAuth token. */
export const zohorecruitAuthConfig = {
	oauth_2: { account: ['api_domain'] as const },
	managed: { account: ['api_domain'] as const },
} as const satisfies PluginAuthConfig;

export type ZohoRecruitContext = CorsairPluginContext<
	typeof ZohoRecruitSchema,
	ZohoRecruitPluginOptions,
	undefined,
	typeof zohorecruitAuthConfig
>;

export type ZohoRecruitKeyBuilderContext = KeyBuilderContext<
	ZohoRecruitPluginOptions,
	typeof zohorecruitAuthConfig
>;

export type ZohoRecruitBoundEndpoints = BindEndpoints<
	typeof zohorecruitEndpointsNested
>;

export type ZohoRecruitEndpoints = {
	[Id in keyof ZohoRecruitEndpointOutputs]: CorsairEndpoint<
		ZohoRecruitContext,
		ZohoRecruitEndpointInputs[Id],
		ZohoRecruitEndpointOutputs[Id]
	>;
};

export { zohorecruitEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohorecruitEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohorecruitEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoRecruitPlugin<T extends ZohoRecruitPluginOptions> =
	CorsairPlugin<
		'zohorecruit',
		typeof ZohoRecruitSchema,
		typeof zohorecruitEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof zohorecruitAuthConfig
	>;

export type InternalZohoRecruitPlugin =
	BaseZohoRecruitPlugin<ZohoRecruitPluginOptions>;

export type ExternalZohoRecruitPlugin<T extends ZohoRecruitPluginOptions> =
	BaseZohoRecruitPlugin<T>;

export function zohorecruit<const T extends ZohoRecruitPluginOptions>(
	// Safe: every ZohoRecruitPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoRecruitPluginOptions &
		T = {} as ZohoRecruitPluginOptions & T,
): ExternalZohoRecruitPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohorecruit',
		schema: ZohoRecruitSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohorecruitEndpointsNested,
		webhooks: {},
		authConfig: zohorecruitAuthConfig,
		oauthConfig: {
			providerName: 'Zoho Recruit',
			authUrl: zohorecruitOAuthAuthUrl(options.region),
			tokenUrl: zohorecruitOAuthTokenUrl(options.region),
			scopes: [zohorecruitOAuthScopes.join(',')],
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohorecruitEndpointMeta,
		endpointSchemas: zohorecruitEndpointSchemas,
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
		keyBuilder: async (ctx: ZohoRecruitKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed') {
				if (!ctx.hub)
					throw new Error(
						'[auth-missing:zohorecruit:managed]: Hub config is required for managed auth.',
					);
				const managedContext = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'zohorecruit',
					tenantId: ctx.tenantId,
				};
				const { accessToken } = await getManagedAccessToken(managedContext);
				await attachManagedRefreshAuth(ctx, managedContext);
				return accessToken;
			}
			return getOAuthAccessToken(ctx, {
				plugin: 'zohorecruit',
				tokenUrl: zohorecruitOAuthTokenUrl(await resolveZohoRecruitRegion(ctx)),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoRecruitPlugin;
}

export type { ZohoRecruitRegion } from './auth';
export {
	createZohoRecruitOperation,
	getZohoRecruitInputSchema,
	getZohoRecruitOutputSchema,
	ZOHORECRUIT_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoRecruitEndpointInputs,
	ZohoRecruitEndpointOutputs,
	ZohoRecruitJsonValue,
	ZohoRecruitOperationId,
} from './endpoints/types';
export {
	ZohoRecruitEndpointInputSchemas,
	ZohoRecruitEndpointOutputSchemas,
} from './endpoints/types';
