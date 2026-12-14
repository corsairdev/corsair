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
import { resolveApiKey } from './client';

import {
	bexioEndpointMeta,
	bexioEndpointSchemas,
	bexioEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { BexioSchema } from './schema';

export const bexioAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type BexioPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	hooks?: BexioPlugin<BexioPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof bexioEndpoints>;
};

export type BexioContext = CorsairPluginContext<
	typeof BexioSchema,
	BexioPluginOptions,
	undefined,
	typeof bexioAuthConfig
>;
export type BexioBoundEndpoints = BindEndpoints<typeof bexioEndpoints>;

export type BexioPlugin<T extends BexioPluginOptions> = CorsairPlugin<
	'bexio',
	typeof BexioSchema,
	typeof bexioEndpoints,
	{},
	T,
	'api_key',
	typeof bexioAuthConfig
>;

export { bexioEndpointSchemas };

export function bexio<const T extends BexioPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: BexioPluginOptions & T = {} as BexioPluginOptions & T,
): BexioPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'bexio',
		authConfig: bexioAuthConfig,
		oauthConfig: {
			providerName: 'bexio',
			authUrl:
				'https://auth.bexio.com/realms/bexio/protocol/openid-connect/auth',
			tokenUrl:
				'https://auth.bexio.com/realms/bexio/protocol/openid-connect/token',
			scopes: ['openid', 'contact_edit', 'offline_access'],
			tokenAuthMethod: 'body',
		},
		schema: BexioSchema,
		options,
		hooks: options.hooks,
		endpoints: bexioEndpoints,
		webhooks: {},
		endpointMeta: bexioEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof bexioEndpoints
		>,
		endpointSchemas: bexioEndpointSchemas,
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
			ctx: KeyBuilderContext<BexioPluginOptions, typeof bexioAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'oauth_2' && ctx.authType !== 'oauth_2')
				throw new AuthMissingError('bexio', 'oauth_2');
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('bexio', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'bexio',
					tokenUrl:
						'https://auth.bexio.com/realms/bexio/protocol/openid-connect/token',
					tokenAuthMethod: 'body',
				});
			}
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	bexioEndpointInputSchemas,
	bexioEndpointOutputSchemas,
} from './endpoints/types';
