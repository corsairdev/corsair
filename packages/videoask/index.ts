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
import { VideoaskSchema } from './schema';
export const videoaskAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://auth.videoask.com/oauth/token';
const defaultAuthType = 'oauth_2' as const;
export type VideoaskPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	hooks?: VideoaskPlugin<VideoaskPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type VideoaskContext = CorsairPluginContext<
	typeof VideoaskSchema,
	VideoaskPluginOptions,
	undefined,
	typeof videoaskAuthConfig
>;
export type VideoaskBoundEndpoints = BindEndpoints<typeof endpoints>;

export type VideoaskPlugin<T extends VideoaskPluginOptions> = CorsairPlugin<
	'videoask',
	typeof VideoaskSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof videoaskAuthConfig
>;

export { endpointSchemas as videoaskEndpointSchemas };

export function videoask<const T extends VideoaskPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: VideoaskPluginOptions & T = {} as VideoaskPluginOptions & T,
): VideoaskPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'videoask',
		authConfig: videoaskAuthConfig,
		oauthConfig: {
			providerName: 'VideoAsk',
			authUrl: 'https://auth.videoask.com/authorize',
			tokenUrl: 'https://auth.videoask.com/oauth/token',
			scopes: ['openid', 'profile', 'email', 'offline_access'],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
			authParams: { audience: 'https://api.videoask.com/' },
		},
		schema: VideoaskSchema,
		options,
		hooks: options.hooks,
		endpoints: endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,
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
			ctx: KeyBuilderContext<VideoaskPluginOptions, typeof videoaskAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('videoask', 'managed');
				return resolveManagedAccessToken(ctx, 'videoask');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('videoask', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'videoask',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			throw new AuthMissingError('videoask', 'oauth_2');
		},
	};
}
