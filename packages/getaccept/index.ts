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
import { GetacceptSchema } from './schema';
export const getacceptAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://app.getaccept.com/oauth2/token';
const defaultAuthType = 'oauth_2' as const;
export type GetacceptPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	hooks?: GetacceptPlugin<GetacceptPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type GetacceptContext = CorsairPluginContext<
	typeof GetacceptSchema,
	GetacceptPluginOptions,
	undefined,
	typeof getacceptAuthConfig
>;
export type GetacceptBoundEndpoints = BindEndpoints<typeof endpoints>;

export type GetacceptPlugin<T extends GetacceptPluginOptions> = CorsairPlugin<
	'getaccept',
	typeof GetacceptSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof getacceptAuthConfig
>;

export { endpointSchemas as getacceptEndpointSchemas };

export function getaccept<const T extends GetacceptPluginOptions>(
	incoming: GetacceptPluginOptions & T = {} as GetacceptPluginOptions & T,
): GetacceptPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'getaccept',
		authConfig: getacceptAuthConfig,
		oauthConfig: {
			providerName: 'GetAccept',
			authUrl: 'https://app.getaccept.com/oauth2/authorize',
			tokenUrl: 'https://app.getaccept.com/oauth2/token',
			scopes: ['basic'],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: GetacceptSchema,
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
				GetacceptPluginOptions,
				typeof getacceptAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('getaccept', 'managed');
				return resolveManagedAccessToken(ctx, 'getaccept');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('getaccept', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'getaccept',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			throw new AuthMissingError('getaccept', 'oauth_2');
		},
	};
}
