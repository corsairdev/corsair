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
import { AuthMissingError } from 'corsair/core';

import {
	mastodonEndpointMeta,
	mastodonEndpointSchemas,
	mastodonEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MastodonSchema } from './schema';

export const mastodonAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export const mastodonScopes = [
	'read',
	'write',
	'read:accounts',
	'read:blocks',
	'read:bookmarks',
	'read:favourites',
	'read:filters',
	'read:follows',
	'read:lists',
	'read:mutes',
	'read:notifications',
	'read:search',
	'read:statuses',
	'write:accounts',
	'write:blocks',
	'write:bookmarks',
	'write:conversations',
	'write:favourites',
	'write:filters',
	'write:follows',
	'write:lists',
	'write:media',
	'write:mutes',
	'write:notifications',
	'write:statuses',
] as const;
export type MastodonPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	scopes?: readonly (typeof mastodonScopes)[number][];
	hooks?: MastodonPlugin<MastodonPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mastodonEndpoints>;
};

export type MastodonContext = CorsairPluginContext<
	typeof MastodonSchema,
	MastodonPluginOptions,
	undefined,
	typeof mastodonAuthConfig
>;
export type MastodonBoundEndpoints = BindEndpoints<typeof mastodonEndpoints>;

export type MastodonPlugin<T extends MastodonPluginOptions> = CorsairPlugin<
	'mastodon',
	typeof MastodonSchema,
	typeof mastodonEndpoints,
	{},
	T,
	'api_key',
	typeof mastodonAuthConfig
>;

export { mastodonEndpointSchemas };

export function mastodon<const T extends MastodonPluginOptions>(
	incoming: MastodonPluginOptions & T = {} as MastodonPluginOptions & T,
): MastodonPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mastodon',
		authConfig: mastodonAuthConfig,
		oauthConfig: {
			providerName: 'Mastodon',
			authUrl: 'https://mastodon.social/oauth/authorize',
			tokenUrl: 'https://mastodon.social/oauth/token',
			revokeUrl: 'https://mastodon.social/oauth/revoke',
			scopes: [...(options.scopes ?? ['read', 'write'])],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
			pkce: true,
		},
		schema: MastodonSchema,
		options,
		hooks: options.hooks,
		endpoints: mastodonEndpoints,
		webhooks: {},
		endpointMeta: mastodonEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof mastodonEndpoints
		>,
		endpointSchemas: mastodonEndpointSchemas,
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
			ctx: KeyBuilderContext<MastodonPluginOptions, typeof mastodonAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			// Mastodon.social does not grant refresh tokens. A revoked token needs a new authorization.
			const oauth = ctx.authType === 'oauth_2';
			let token: string | null | undefined;
			try {
				token = oauth
					? await ctx.keys?.get_access_token?.()
					: await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			if (oauth || options.authType === 'oauth_2') {
				if (!oauth || !token || !/^[!-~]+$/.test(token))
					throw new AuthMissingError('mastodon', 'oauth_2');
				return token;
			}
			const key = token ?? (fallback ? options.key : undefined);
			if (key == null) return '';
			if (!/^[!-~]+$/.test(key))
				throw new AuthMissingError('mastodon', 'api_key');
			return key;
		},
	};
}

export {
	mastodonEndpointInputSchemas,
	mastodonEndpointOutputSchemas,
} from './endpoints/types';
