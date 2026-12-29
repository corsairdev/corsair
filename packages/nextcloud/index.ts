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
import { serverRoot } from './client';
import {
	nextcloudEndpointMeta,
	nextcloudEndpointSchemas,
	nextcloudEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { NextcloudSchema } from './schema';

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (!(error instanceof Error && /no dek found/i.test(error.message)))
			throw error;
	}
}

export const nextcloudAuthConfig = {
	api_key: { account: ['server', 'username'] },
	oauth_2: { account: ['server'] },
} as const satisfies PluginAuthConfig;
export type NextcloudPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	server?: string;
	username?: string;
	hooks?: NextcloudPlugin<NextcloudPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof nextcloudEndpoints>;
};

export type NextcloudContext = CorsairPluginContext<
	typeof NextcloudSchema,
	NextcloudPluginOptions,
	undefined,
	typeof nextcloudAuthConfig
>;
export type NextcloudBoundEndpoints = BindEndpoints<typeof nextcloudEndpoints>;

export type NextcloudPlugin<T extends NextcloudPluginOptions> = CorsairPlugin<
	'nextcloud',
	typeof NextcloudSchema,
	typeof nextcloudEndpoints,
	{},
	T,
	'api_key',
	typeof nextcloudAuthConfig
>;

export { nextcloudEndpointSchemas };

export function nextcloud<const T extends NextcloudPluginOptions>(
	// TypeScript cannot infer the caller's generic option type from the empty default.
	incoming: NextcloudPluginOptions & T = {} as NextcloudPluginOptions & T,
): NextcloudPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'nextcloud',
		authConfig: nextcloudAuthConfig,
		oauthConfig: options.server
			? {
					providerName: 'Nextcloud',
					authUrl:
						serverRoot(options.server) + '/index.php/apps/oauth2/authorize',
					tokenUrl:
						serverRoot(options.server) + '/index.php/apps/oauth2/api/v1/token',
					tokenAuthMethod: 'body',
					requiresRegisteredRedirect: true,
					scopes: [],
				}
			: undefined,
		schema: NextcloudSchema,
		options,
		hooks: options.hooks,
		endpoints: nextcloudEndpoints,
		webhooks: {},
		endpointMeta: nextcloudEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof nextcloudEndpoints
		>,
		endpointSchemas: nextcloudEndpointSchemas,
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
			ctx: KeyBuilderContext<
				NextcloudPluginOptions,
				typeof nextcloudAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const host =
				(await stored(() => ctx.keys?.get_server?.())) ??
				(fallback ? options.server : undefined);
			const user =
				ctx.authType === 'oauth_2'
					? undefined
					: ((await stored(() => ctx.keys?.get_username?.())) ??
						(fallback ? options.username : undefined));
			if (!host) throw new AuthMissingError('nextcloud', 'server');
			const server = serverRoot(host);
			if (
				ctx.authType !== 'oauth_2' &&
				(!user || /[:\/\\\x00-\x1f]/.test(user))
			)
				throw new AuthMissingError('nextcloud', 'username');
			function pack(token: string, basic = false) {
				if (!token || /[^!-~]/.test(token))
					throw new AuthMissingError('nextcloud', 'credential');
				return JSON.stringify({
					server,
					user,
					authorization: basic
						? 'Basic ' + Buffer.from(user + ':' + token).toString('base64')
						: 'Bearer ' + token,
				});
			}
			if (options.authType !== (ctx.authType ?? 'api_key'))
				throw new AuthMissingError('nextcloud', options.authType);
			if (!ctx.authType || ctx.authType === 'api_key') {
				const pass =
					(await stored(() => ctx.keys?.get_api_key?.())) ??
					(fallback ? options.key : undefined);
				if (!pass) throw new AuthMissingError('nextcloud', 'api_key');
				return pack(pass, true);
			}
			if (!ctx.keys) throw new AuthMissingError('nextcloud', 'oauth_2');
			if (
				ctx.authType === 'oauth_2' &&
				(!options.server || serverRoot(options.server) !== server)
			)
				throw new AuthMissingError('nextcloud', 'server');
			const token = await getOAuthAccessToken(ctx, {
				plugin: 'nextcloud',
				tokenUrl: server + '/index.php/apps/oauth2/api/v1/token',
				tokenAuthMethod: 'body',
			});
			// getOAuthAccessToken attaches the callback at runtime. KeyBuilderContext omits it.
			// Keep the server and authorization scheme when core replaces the key after a 401.
			const retry = ctx as { _refreshAuth?: () => Promise<string> };
			const refresh = retry._refreshAuth;
			if (refresh) retry._refreshAuth = async () => pack(await refresh());
			return pack(token);
		},
	};
}

export {
	nextcloudEndpointInputSchemas,
	nextcloudEndpointOutputSchemas,
} from './endpoints/types';
