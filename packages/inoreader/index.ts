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
import { InoreaderSchema } from './schema';
export const inoreaderAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://www.inoreader.com/oauth2/token';
const defaultAuthType = 'oauth_2' as const;
export type InoreaderPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	hooks?: InoreaderPlugin<InoreaderPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type InoreaderContext = CorsairPluginContext<
	typeof InoreaderSchema,
	InoreaderPluginOptions,
	undefined,
	typeof inoreaderAuthConfig
>;
export type InoreaderBoundEndpoints = BindEndpoints<typeof endpoints>;

export type InoreaderPlugin<T extends InoreaderPluginOptions> = CorsairPlugin<
	'inoreader',
	typeof InoreaderSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof inoreaderAuthConfig
>;

export { endpointSchemas as inoreaderEndpointSchemas };

export function inoreader<const T extends InoreaderPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: InoreaderPluginOptions & T = {} as InoreaderPluginOptions & T,
): InoreaderPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'inoreader',
		authConfig: inoreaderAuthConfig,
		oauthConfig: {
			providerName: 'Inoreader',
			authUrl: 'https://www.inoreader.com/oauth2/auth',
			tokenUrl: 'https://www.inoreader.com/oauth2/token',
			scopes: ['read', 'write'],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: InoreaderSchema,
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
			ctx: KeyBuilderContext<
				InoreaderPluginOptions,
				typeof inoreaderAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('inoreader', 'managed');
				return resolveManagedAccessToken(ctx, 'inoreader');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('inoreader', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'inoreader',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			throw new AuthMissingError('inoreader', 'oauth_2');
		},
	};
}
