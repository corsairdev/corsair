import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	facebookleadadsEndpointMeta,
	facebookleadadsEndpointSchemas,
	facebookleadadsEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { FacebookLeadAdsSchema } from './schema';
import {
	authenticatedHooks,
	facebookleadadsWebhookContract,
	matches,
	schemas,
	webhooks,
} from './webhooks';

export const facebookleadadsAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;
export const facebookleadadsScopes = [
	'pages_show_list',
	'pages_read_engagement',
	'leads_retrieval',
	'pages_manage_ads',
	'ads_management',
] as const;
type Scope = (typeof facebookleadadsScopes)[number] | 'pages_manage_metadata';
export type FacebookLeadAdsPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** A Page access token. OAuth uses the connected user's token instead. */
	key?: string;
	/** JSON containing pageId, appSecret and a separate verifyToken. */
	webhookSecret?: string;
	scopes?: readonly [Scope, ...Scope[]];
	webhookHooks?: FacebookLeadAdsPlugin<FacebookLeadAdsPluginOptions>['webhookHooks'];
	hooks?: FacebookLeadAdsPlugin<FacebookLeadAdsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof facebookleadadsEndpoints>;
};
function config(options: FacebookLeadAdsPluginOptions) {
	return {
		providerName: 'Facebook Lead Ads',
		authUrl: 'https://www.facebook.com/v27.0/dialog/oauth',
		tokenUrl: 'https://graph.facebook.com/v27.0/oauth/access_token',
		tokenAuthMethod: 'body' as const,
		requiresRegisteredRedirect: true,
		scopes: [...(options.scopes ?? facebookleadadsScopes)],
	};
}

export type FacebookLeadAdsContext = CorsairPluginContext<
	typeof FacebookLeadAdsSchema,
	FacebookLeadAdsPluginOptions,
	undefined,
	typeof facebookleadadsAuthConfig
>;
export type FacebookLeadAdsBoundEndpoints = BindEndpoints<
	typeof facebookleadadsEndpoints
>;
export type FacebookLeadAdsPlugin<T extends FacebookLeadAdsPluginOptions> =
	CorsairPlugin<
		'facebookleadads',
		typeof FacebookLeadAdsSchema,
		typeof facebookleadadsEndpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof facebookleadadsAuthConfig
	>;
export { facebookleadadsEndpointSchemas, facebookleadadsWebhookContract };
export {
	facebookleadadsEndpointInputSchemas,
	facebookleadadsEndpointOutputSchemas,
} from './endpoints/types';

async function stored(
	read: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function facebookleadads<const T extends FacebookLeadAdsPluginOptions>(
	incoming: FacebookLeadAdsPluginOptions &
		T = {} as FacebookLeadAdsPluginOptions & T,
): FacebookLeadAdsPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'facebookleadads',
		authConfig: facebookleadadsAuthConfig,
		oauthConfig: config(options),
		schema: FacebookLeadAdsSchema,
		options,
		hooks: options.hooks,
		endpoints: facebookleadadsEndpoints,
		webhooks,
		webhookSchemas: schemas satisfies RequiredPluginWebhookSchemas<
			typeof webhooks
		>,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		endpointMeta:
			facebookleadadsEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof facebookleadadsEndpoints
			>,
		endpointSchemas:
			facebookleadadsEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof facebookleadadsEndpoints
			>,
		pluginWebhookMatcher: matches,
		webhookContract: facebookleadadsWebhookContract,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(([k]) => !Object.hasOwn(custom, k)),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				FacebookLeadAdsPluginOptions,
				typeof facebookleadadsAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await stored(() => ctx.keys?.get_webhook_signature())) ??
					(fallback ? options.webhookSecret : undefined);
				if (!secret?.trim())
					throw new AuthMissingError('facebookleadads', 'webhook_signature');
				return secret;
			}
			if (ctx.authType === 'oauth_2') {
				// Facebook Login has no OAuth refresh-token grant. A revoked or expired grant needs reconnection.
				const token = await stored(() => ctx.keys?.get_access_token());
				const expiry = await stored(() => ctx.keys?.get_expires_at());
				if (
					!token ||
					!/^[!-~]+$/.test(token) ||
					(expiry && Number(expiry) > 0 && Number(expiry) <= Date.now() / 1000)
				)
					throw new AuthMissingError('facebookleadads', 'oauth_2');
				return 'user ' + token;
			}
			if (options.authType === 'oauth_2')
				throw new AuthMissingError('facebookleadads', 'oauth_2');
			const token =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!token || !/^[!-~]+$/.test(token))
				throw new AuthMissingError('facebookleadads', 'api_key');
			return token;
		},
	};
}
