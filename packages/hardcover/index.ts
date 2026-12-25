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
import { HardcoverSchema } from './schema';
export const hardcoverAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://api.hardcover.app/oauth2/token';
const defaultAuthType = 'oauth_2' as const;
export type HardcoverPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	hooks?: HardcoverPlugin<HardcoverPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type HardcoverContext = CorsairPluginContext<
	typeof HardcoverSchema,
	HardcoverPluginOptions,
	undefined,
	typeof hardcoverAuthConfig
>;
export type HardcoverBoundEndpoints = BindEndpoints<typeof endpoints>;

export type HardcoverPlugin<T extends HardcoverPluginOptions> = CorsairPlugin<
	'hardcover',
	typeof HardcoverSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof hardcoverAuthConfig
>;

export { endpointSchemas as hardcoverEndpointSchemas };

export function hardcover<const T extends HardcoverPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: HardcoverPluginOptions & T = {} as HardcoverPluginOptions & T,
): HardcoverPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'hardcover',
		authConfig: hardcoverAuthConfig,
		oauthConfig: {
			providerName: 'Hardcover',
			authUrl: 'https://hardcover.app/oauth2/authorize',
			tokenUrl: 'https://api.hardcover.app/oauth2/token',
			scopes: [
				'read:catalog',
				'read:me:content',
				'read:library',
				'read:journal',
				'read:lists',
				'read:goals',
				'read:notifications',
				'write:library',
				'write:reviews',
				'write:lists',
				'write:goals',
				'offline_access',
			],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
			pkce: true,
		},
		schema: HardcoverSchema,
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
				HardcoverPluginOptions,
				typeof hardcoverAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('hardcover', 'managed');
				return resolveManagedAccessToken(ctx, 'hardcover');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('hardcover', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'hardcover',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			throw new AuthMissingError('hardcover', 'oauth_2');
		},
	};
}
