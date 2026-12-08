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
import type { ZohoSheetRegion } from './client';
import {
	resolveZohoSheetRegion,
	zohosheetOAuthAuthUrl,
	zohosheetOAuthTokenUrl,
} from './client';
import {
	zohosheetEndpointMeta as generatedEndpointMeta,
	zohosheetEndpointSchemas,
	zohosheetEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoSheetEndpointInputs,
	ZohoSheetEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoSheetSchema } from './schema';

export type ZohoSheetPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/**
	 * The Zoho data center the org lives in: `us` (default), `eu`, `in`, `au`,
	 * `jp`, `ca`, `cn` or `sa`. API calls and sign-in use that data center's hosts.
	 */
	region?: ZohoSheetRegion;
	/** Use the connected account or a Zoho OAuth access token. */
	key?: string;
	/**
	 * Optional HTTPS proxy.
	 */
	baseUrl?: string;
	hooks?: InternalZohoSheetPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohosheetEndpointsNested>;
};

/** A Zoho OAuth connection per account; the access token goes in `Authorization: Zoho-oauthtoken <token>`. */
export const zohosheetAuthConfig = {
	oauth_2: { account: ['api_domain'] as const },
	managed: { account: ['api_domain'] as const },
} as const satisfies PluginAuthConfig;

/**
 * The scopes the plugin asks for: every API area it calls. Zoho takes one
 * comma-separated list.
 */
export const zohosheetOAuthScopes = [
	'WorkDrive.files.READ',
	'ZohoSheet.dataAPI.READ',
	'ZohoSheet.dataAPI.UPDATE',
] as const;

export type ZohoSheetContext = CorsairPluginContext<
	typeof ZohoSheetSchema,
	ZohoSheetPluginOptions,
	undefined,
	typeof zohosheetAuthConfig
>;

export type ZohoSheetKeyBuilderContext = KeyBuilderContext<
	ZohoSheetPluginOptions,
	typeof zohosheetAuthConfig
>;

export type ZohoSheetBoundEndpoints = BindEndpoints<
	typeof zohosheetEndpointsNested
>;

export type ZohoSheetEndpoints = {
	[Id in keyof ZohoSheetEndpointOutputs]: CorsairEndpoint<
		ZohoSheetContext,
		ZohoSheetEndpointInputs[Id],
		ZohoSheetEndpointOutputs[Id]
	>;
};

export { zohosheetEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohosheetEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohosheetEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoSheetPlugin<T extends ZohoSheetPluginOptions> =
	CorsairPlugin<
		'zohosheet',
		typeof ZohoSheetSchema,
		typeof zohosheetEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof zohosheetAuthConfig
	>;

export type InternalZohoSheetPlugin =
	BaseZohoSheetPlugin<ZohoSheetPluginOptions>;

export type ExternalZohoSheetPlugin<T extends ZohoSheetPluginOptions> =
	BaseZohoSheetPlugin<T>;

export function zohosheet<const T extends ZohoSheetPluginOptions>(
	// Safe: every ZohoSheetPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoSheetPluginOptions & T = {} as ZohoSheetPluginOptions &
		T,
): ExternalZohoSheetPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohosheet',
		schema: ZohoSheetSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohosheetEndpointsNested,
		webhooks: {},
		authConfig: zohosheetAuthConfig,
		oauthConfig: {
			providerName: 'Zoho Sheet',
			authUrl: zohosheetOAuthAuthUrl(options.region),
			tokenUrl: zohosheetOAuthTokenUrl(options.region),
			scopes: [zohosheetOAuthScopes.join(',')],
			// A refresh token comes only with offline access; consent makes Zoho send it again on a reconnect.
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohosheetEndpointMeta,
		endpointSchemas: zohosheetEndpointSchemas,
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
		keyBuilder: async (ctx: ZohoSheetKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (
				(ctx.tenantId === undefined || ctx.tenantId === 'default') &&
				options.key
			)
				return options.key;
			if (ctx.authType === 'managed') {
				if (!ctx.hub)
					throw new Error(
						'[auth-missing:zohosheet:managed] Hub configuration is required.',
					);
				const managed = {
					plugin: 'zohosheet',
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
				plugin: 'zohosheet',
				tokenUrl: zohosheetOAuthTokenUrl(await resolveZohoSheetRegion(ctx)),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoSheetPlugin;
}

export type { ZohoSheetRegion } from './client';
export {
	ZOHOSHEET_REGIONS,
	zohosheetApiBase,
	zohosheetOAuthTokenUrl,
} from './client';
export {
	createZohoSheetOperation,
	getZohoSheetInputSchema,
	getZohoSheetOutputSchema,
	ZOHOSHEET_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoSheetEndpointInputs,
	ZohoSheetEndpointOutputs,
	ZohoSheetJsonValue,
	ZohoSheetOperationId,
} from './endpoints/types';
export {
	ZohoSheetEndpointInputSchemas,
	ZohoSheetEndpointOutputSchemas,
} from './endpoints/types';
