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
import { FreeeSchema } from './schema';
export const freeeAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://accounts.secure.freee.co.jp/public_api/token';
const defaultAuthType = 'oauth_2' as const;
export type FreeePluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	hooks?: FreeePlugin<FreeePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type FreeeContext = CorsairPluginContext<
	typeof FreeeSchema,
	FreeePluginOptions,
	undefined,
	typeof freeeAuthConfig
>;
export type FreeeBoundEndpoints = BindEndpoints<typeof endpoints>;

export type FreeePlugin<T extends FreeePluginOptions> = CorsairPlugin<
	'freee',
	typeof FreeeSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof freeeAuthConfig
>;

export { endpointSchemas as freeeEndpointSchemas };

export function freee<const T extends FreeePluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: FreeePluginOptions & T = {} as FreeePluginOptions & T,
): FreeePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'freee',
		authConfig: freeeAuthConfig,
		oauthConfig: {
			providerName: 'freee',
			authUrl: 'https://accounts.secure.freee.co.jp/public_api/authorize',
			tokenUrl: 'https://accounts.secure.freee.co.jp/public_api/token',
			scopes: [],
			authParams: { prompt: 'select_company' },
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: FreeeSchema,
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
			ctx: KeyBuilderContext<FreeePluginOptions, typeof freeeAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('freee', 'managed');
				return resolveManagedAccessToken(ctx, 'freee');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('freee', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'freee',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			throw new AuthMissingError('freee', 'oauth_2');
		},
	};
}
