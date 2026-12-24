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
import { ToodledoSchema } from './schema';
export const toodledoAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://api.toodledo.com/3/account/token.php';
const defaultAuthType = 'oauth_2' as const;
export type ToodledoPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	hooks?: ToodledoPlugin<ToodledoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ToodledoContext = CorsairPluginContext<
	typeof ToodledoSchema,
	ToodledoPluginOptions,
	undefined,
	typeof toodledoAuthConfig
>;
export type ToodledoBoundEndpoints = BindEndpoints<typeof endpoints>;

export type ToodledoPlugin<T extends ToodledoPluginOptions> = CorsairPlugin<
	'toodledo',
	typeof ToodledoSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof toodledoAuthConfig
>;

export { endpointSchemas as toodledoEndpointSchemas };

export function toodledo<const T extends ToodledoPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: ToodledoPluginOptions & T = {} as ToodledoPluginOptions & T,
): ToodledoPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'toodledo',
		authConfig: toodledoAuthConfig,
		oauthConfig: {
			providerName: 'Toodledo',
			authUrl: 'https://api.toodledo.com/3/account/authorize.php',
			tokenUrl: 'https://api.toodledo.com/3/account/token.php',
			scopes: ['basic', 'tasks', 'notes', 'outlines', 'lists', 'write'],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'basic',
		},
		schema: ToodledoSchema,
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
			ctx: KeyBuilderContext<ToodledoPluginOptions, typeof toodledoAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('toodledo', 'managed');
				return resolveManagedAccessToken(ctx, 'toodledo');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('toodledo', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'toodledo',
					tokenUrl,
					tokenAuthMethod: 'basic',
				});
			}
			throw new AuthMissingError('toodledo', 'oauth_2');
		},
	};
}
