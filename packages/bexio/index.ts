import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';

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
	authType?: 'api_key' | 'oauth_2';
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
			scopes: ['openid', 'contact_show', 'offline_access'],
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
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ||
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key?.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('bexio', 'api_key');
			return key;
		},
	};
}

export {
	bexioEndpointInputSchemas,
	bexioEndpointOutputSchemas,
} from './endpoints/types';
