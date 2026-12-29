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
import { ServicefusionSchema } from './schema';
export const servicefusionAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://api.servicefusion.com/oauth/access_token';
const defaultAuthType = 'oauth_2' as const;
export type ServicefusionPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	hooks?: ServicefusionPlugin<ServicefusionPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ServicefusionContext = CorsairPluginContext<
	typeof ServicefusionSchema,
	ServicefusionPluginOptions,
	undefined,
	typeof servicefusionAuthConfig
>;
export type ServicefusionBoundEndpoints = BindEndpoints<typeof endpoints>;

export type ServicefusionPlugin<T extends ServicefusionPluginOptions> =
	CorsairPlugin<
		'servicefusion',
		typeof ServicefusionSchema,
		typeof endpoints,
		{},
		T,
		typeof defaultAuthType,
		typeof servicefusionAuthConfig
	>;

export { endpointSchemas as servicefusionEndpointSchemas };

export function servicefusion<const T extends ServicefusionPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: ServicefusionPluginOptions & T = {} as ServicefusionPluginOptions &
		T,
): ServicefusionPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'servicefusion',
		authConfig: servicefusionAuthConfig,
		oauthConfig: {
			providerName: 'Service Fusion',
			authUrl: 'https://api.servicefusion.com/oauth/authorize',
			tokenUrl: 'https://api.servicefusion.com/oauth/access_token',
			scopes: [],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: ServicefusionSchema,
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
				ServicefusionPluginOptions,
				typeof servicefusionAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('servicefusion', 'managed');
				return resolveManagedAccessToken(ctx, 'servicefusion');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('servicefusion', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'servicefusion',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			throw new AuthMissingError('servicefusion', 'oauth_2');
		},
	};
}
