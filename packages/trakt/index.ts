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
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';

import {
	traktEndpointMeta,
	traktEndpointSchemas,
	traktEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TraktSchema } from './schema';

export const traktAuthConfig = {
	api_key: { account: ['user_token'] as const },
	oauth_2: { account: ['app_id'] as const },
	managed: { account: ['app_id'] as const },
} as const satisfies PluginAuthConfig;

const tokenUrl = 'https://auth.trakt.tv/oauth/token';
export type TraktPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Client ID used for the trakt-api-key header. */
	key?: string;
	/** Optional authorized user token for the same client ID in API key mode. */
	accessToken?: string;
	/** Registered OAuth redirect URI for inline refresh. */
	oauthRedirectUri?: string;
	hooks?: TraktPlugin<TraktPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof traktEndpoints>;
};

export type TraktContext = CorsairPluginContext<
	typeof TraktSchema,
	TraktPluginOptions,
	undefined,
	typeof traktAuthConfig
>;
export type TraktBoundEndpoints = BindEndpoints<typeof traktEndpoints>;

export type TraktPlugin<T extends TraktPluginOptions> = CorsairPlugin<
	'trakt',
	typeof TraktSchema,
	typeof traktEndpoints,
	{},
	T,
	'api_key',
	typeof traktAuthConfig
>;

export { traktEndpointSchemas };

export function trakt<const T extends TraktPluginOptions>(
	incoming: TraktPluginOptions & T = {} as TraktPluginOptions & T,
): TraktPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'trakt',
		authConfig: traktAuthConfig,
		oauthConfig: {
			providerName: 'Trakt',
			authUrl: 'https://auth.trakt.tv/oauth/authorize',
			tokenUrl,
			revokeUrl: 'https://auth.trakt.tv/oauth/revoke',
			scopes: ['public'],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
			pkce: true,
		},
		schema: TraktSchema,
		options,
		hooks: options.hooks,
		endpoints: traktEndpoints,
		webhooks: {},
		endpointMeta: traktEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof traktEndpoints
		>,
		endpointSchemas: traktEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<TraktPluginOptions, typeof traktAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			let client: string | null | undefined;
			let token: string | null | undefined;
			// The core 401 retry replaces ctx.key with the refresh result. Keep the client ID in that envelope.
			const keepClientOnRefresh = () => {
				const retry = ctx as { _refreshAuth?: () => Promise<string> };
				const refresh = retry._refreshAuth;
				if (refresh)
					retry._refreshAuth = async () =>
						JSON.stringify({ client, token: await refresh() });
			};
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				// A sign-in through Hub never falls back to a key from the options.
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('trakt', 'managed');
				// Trakt wants the ID of the app that issued the token on every call. Hub sends it with the sign-in.
				client = await ctx.keys.get_app_id();
				if (!client) throw new AuthMissingError('trakt', 'managed');
				token = await resolveManagedAccessToken(ctx, 'trakt');
				keepClientOnRefresh();
			} else if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('trakt', 'oauth_2');
				const credentials = await ctx.keys.get_integration_credentials();
				// Hub sends the application ID with the account token. Its client secret stays on Hub.
				client =
					credentials.client_id ??
					(await ctx.keys.get_app_id?.()) ??
					(fallback ? options.key : undefined);
				if (!client || !/^[!-~]+$/.test(client))
					throw new AuthMissingError('trakt', 'client_id');
				const redirect =
					credentials.redirect_url ??
					(fallback ? options.oauthRedirectUri : undefined);
				token = await getOAuthAccessToken(ctx, {
					plugin: 'trakt',
					tokenUrl,
					tokenAuthMethod: 'body',
					bodyFormat: 'json',
					...(redirect ? { extraParams: { redirect_uri: redirect } } : {}),
				});
				keepClientOnRefresh();
			} else {
				if (options.authType === 'oauth_2')
					throw new AuthMissingError('trakt', 'oauth_2');
				const stored = async (
					get: () => Promise<string | null | undefined> | undefined,
				) => {
					try {
						return await get();
					} catch (error) {
						if (
							!(error instanceof Error && /no dek found/i.test(error.message))
						)
							throw error;
					}
				};
				client =
					(await stored(() => ctx.keys?.get_api_key?.())) ??
					(fallback ? options.key : undefined);
				token =
					(await stored(() => ctx.keys?.get_user_token?.())) ??
					(fallback ? options.accessToken : undefined);
			}
			if (!client || !/^[!-~]+$/.test(client))
				throw new AuthMissingError('trakt', 'api_key');
			if (token != null && !/^[!-~]+$/.test(token))
				throw new AuthMissingError('trakt', 'user_token');
			return JSON.stringify({ client, token });
		},
	};
}

export {
	traktEndpointInputSchemas,
	traktEndpointOutputSchemas,
} from './endpoints/types';
