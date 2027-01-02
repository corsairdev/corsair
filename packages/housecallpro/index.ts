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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import {
	housecallproEndpointMeta,
	housecallproEndpointSchemas,
	housecallproEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { HousecallProSchema } from './schema';
import {
	authenticatedHooks,
	housecallproWebhookContract,
	matches,
	schemas,
	webhooks,
} from './webhooks';

/**
 * `api_key`: a key from the account's own settings. `oauth_2`: a sign-in
 * through your own Housecall Pro app. `managed`: a sign-in through Corsair Hub,
 * which holds the app and renews the token.
 */
export const housecallproAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

const tokenUrl = 'https://api.housecallpro.com/oauth/token';
export const housecallproScopes = ['public'] as const;
export type HousecallProPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** The account's API key. `oauth_2` and `managed` ignore it. */
	key?: string;
	scopes?: readonly (typeof housecallproScopes)[number][];
	webhookSecret?: string;
	/** Expected signed company for direct webhook deliveries. Named tenants require a resolver. */
	webhookCompanyId?: string | ((tenantId: string) => string | undefined);
	webhookHooks?: HousecallProPlugin<HousecallProPluginOptions>['webhookHooks'];
	hooks?: HousecallProPlugin<HousecallProPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof housecallproEndpoints>;
};

export type HousecallProContext = CorsairPluginContext<
	typeof HousecallProSchema,
	HousecallProPluginOptions,
	undefined,
	typeof housecallproAuthConfig
>;
export type HousecallProBoundEndpoints = BindEndpoints<
	typeof housecallproEndpoints
>;
export type HousecallProPlugin<T extends HousecallProPluginOptions> =
	CorsairPlugin<
		'housecallpro',
		typeof HousecallProSchema,
		typeof housecallproEndpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof housecallproAuthConfig
	>;
export { housecallproEndpointSchemas, housecallproWebhookContract };
export {
	housecallproEndpointInputSchemas,
	housecallproEndpointOutputSchemas,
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

/** Housecall Pro takes `Bearer` for a sign-in and `Token` for an API key, also after a renewal. */
function bearer(ctx: object, token: string): string {
	const refreshContext = ctx as { _refreshAuth?: () => Promise<string> };
	const refresh = refreshContext._refreshAuth;
	if (refresh)
		refreshContext._refreshAuth = async () => 'Bearer ' + (await refresh());
	return 'Bearer ' + token;
}

export function housecallpro<const T extends HousecallProPluginOptions>(
	incoming: HousecallProPluginOptions & T = {} as HousecallProPluginOptions & T,
): HousecallProPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'housecallpro',
		authConfig: housecallproAuthConfig,
		oauthConfig: {
			providerName: 'Housecall Pro',
			authUrl: 'https://pro.housecallpro.com/oauth/authorize',
			tokenUrl,
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			scopes: [...(options.scopes ?? housecallproScopes)],
		},
		schema: HousecallProSchema,
		options,
		hooks: options.hooks,
		endpoints: housecallproEndpoints,
		webhooks,
		webhookSchemas: schemas satisfies RequiredPluginWebhookSchemas<
			typeof webhooks
		>,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		endpointMeta: housecallproEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof housecallproEndpoints
		>,
		endpointSchemas:
			housecallproEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof housecallproEndpoints
			>,
		pluginWebhookMatcher: matches,
		webhookContract: housecallproWebhookContract,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(([k]) => !Object.hasOwn(custom, k)),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				HousecallProPluginOptions,
				typeof housecallproAuthConfig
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
					throw new AuthMissingError('housecallpro', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';

			// Corsair's Housecall Pro app issued the token. A missing sign-in never
			// falls back to the key option, which is someone's own account.
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('housecallpro', 'managed');
				const token = await stored(() =>
					resolveManagedAccessToken(ctx, 'housecallpro'),
				);
				if (!token) throw new AuthMissingError('housecallpro', 'managed');
				return bearer(ctx, token);
			}
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('housecallpro', 'oauth_2');
				const { redirect_url } = await ctx.keys.get_integration_credentials();
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'housecallpro',
					tokenUrl,
					bodyFormat: 'json',
					extraParams: redirect_url
						? { redirect_uri: redirect_url }
						: undefined,
				});
				return bearer(ctx, token);
			}
			if (options.authType === 'oauth_2')
				throw new AuthMissingError('housecallpro', 'oauth_2');
			const key =
				(await stored(() => ctx.keys?.get_api_key())) ??
				(fallback ? options.key : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('housecallpro', 'api_key');
			return 'Token ' + key;
		},
	};
}
