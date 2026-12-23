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
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { YouTrackSchema } from './schema';
import { server } from './server';
export const youtrackAuthConfig = {
	oauth_2: { account: ['base_url'] as const },
	managed: { account: ['base_url'] as const },
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type YouTrackPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	serviceId?: string;
	key?: string;
	baseUrl?: string;
	hooks?: YouTrackPlugin<YouTrackPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type YouTrackContext = CorsairPluginContext<
	typeof YouTrackSchema,
	YouTrackPluginOptions,
	undefined,
	typeof youtrackAuthConfig
>;
export type YouTrackBoundEndpoints = BindEndpoints<typeof endpoints>;
export type YouTrackPlugin<T extends YouTrackPluginOptions> = CorsairPlugin<
	'youtrack',
	typeof YouTrackSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof youtrackAuthConfig
>;

export { endpointSchemas as youtrackEndpointSchemas };
export {
	youtrackEndpointInputSchemas,
	youtrackEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function youtrack<const T extends YouTrackPluginOptions>(
	incoming: YouTrackPluginOptions & T = {} as YouTrackPluginOptions & T,
): YouTrackPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	const oauthOrigin =
		options.authType !== 'api_key' && options.baseUrl
			? server(options.baseUrl)
			: 'https://youtrack.jetbrains.com';
	return {
		oauthConfig: {
			providerName: 'YouTrack',
			authUrl: oauthOrigin + '/hub/api/rest/oauth2/auth',
			tokenUrl: oauthOrigin + '/hub/api/rest/oauth2/token',
			scopes: options.serviceId ? [options.serviceId] : [],
			authParams: { access_type: 'offline' },
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
			pkce: true,
		},
		id: 'youtrack',
		authConfig: youtrackAuthConfig,
		schema: YouTrackSchema,
		options,
		hooks: options.hooks,

		endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,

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
			ctx: KeyBuilderContext<YouTrackPluginOptions, typeof youtrackAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			if (
				ctx.authType === 'managed' ||
				ctx.authType === 'oauth_2' ||
				options.authType !== 'api_key'
			) {
				if (
					(ctx.authType !== 'managed' && ctx.authType !== 'oauth_2') ||
					!ctx.keys ||
					ctx.authType !== options.authType
				)
					throw new AuthMissingError('youtrack', options.authType);
				const baseUrl =
					(await storedValue(() => ctx.keys?.get_base_url?.())) ??
					(ctx.authType === 'oauth_2' && fallback
						? options.baseUrl
						: undefined);
				if (!options.baseUrl || !baseUrl || server(baseUrl) !== oauthOrigin)
					throw new AuthMissingError('youtrack', 'base_url');
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('youtrack', 'access_token');
					return JSON.stringify({ key: token, oauth: true, baseUrl });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'youtrack')
						: await getOAuthAccessToken(ctx, {
								plugin: 'youtrack',
								tokenUrl: oauthOrigin + '/hub/api/rest/oauth2/token',
								tokenAuthMethod: 'basic',
							});
				const target = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = target._refreshAuth;
				if (renew) target._refreshAuth = async () => pack(await renew());
				return pack(token);
			}
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('youtrack', 'api_key');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl : undefined);
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('youtrack', 'base_url');
			return JSON.stringify({ key, baseUrl });
		},
	};
}
