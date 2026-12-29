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
import {
	unbounceEndpointMeta,
	unbounceEndpointSchemas,
	unbounceEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { UnbounceSchema } from './schema';

const tokenUrl = 'https://api.unbounce.com/oauth/token';
export const unbounceAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type UnbouncePluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	hooks?: UnbouncePlugin<UnbouncePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof unbounceEndpoints>;
};

export type UnbounceContext = CorsairPluginContext<
	typeof UnbounceSchema,
	UnbouncePluginOptions,
	undefined,
	typeof unbounceAuthConfig
>;
export type UnbounceBoundEndpoints = BindEndpoints<typeof unbounceEndpoints>;

export type UnbouncePlugin<T extends UnbouncePluginOptions> = CorsairPlugin<
	'unbounce',
	typeof UnbounceSchema,
	typeof unbounceEndpoints,
	{},
	T,
	'api_key',
	typeof unbounceAuthConfig
>;

export { UnbounceDeletionReceiptError } from './endpoints/deletion-receipt';
export { unbounceEndpointSchemas };

export function unbounce<const T extends UnbouncePluginOptions>(
	incoming: UnbouncePluginOptions & T = {} as UnbouncePluginOptions & T,
): UnbouncePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'unbounce',
		authConfig: unbounceAuthConfig,
		oauthConfig: {
			providerName: 'Unbounce',
			authUrl: 'https://api.unbounce.com/oauth/authorize',
			tokenUrl,
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			scopes: ['full'],
		},
		refreshOnUnauthorized: false,
		schema: UnbounceSchema,
		options,
		hooks: options.hooks,
		endpoints: unbounceEndpoints,
		webhooks: {},
		endpointMeta: unbounceEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof unbounceEndpoints
		>,
		endpointSchemas: unbounceEndpointSchemas,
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
			ctx: KeyBuilderContext<UnbouncePluginOptions, typeof unbounceAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('unbounce', 'oauth_2');
				const { redirect_url } = await ctx.keys.get_integration_credentials();
				return getOAuthAccessToken(ctx, {
					plugin: 'unbounce',
					tokenUrl,
					tokenAuthMethod: 'body',
					extraParams: redirect_url
						? { redirect_uri: redirect_url }
						: undefined,
				});
			}
			if (options.authType === 'oauth_2')
				throw new AuthMissingError('unbounce', 'oauth_2');
			let stored: string | null | undefined;
			try {
				stored = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const key = stored ?? (fallback ? options.key : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('unbounce', 'api_key');
			if (key.includes(':')) throw new AuthMissingError('unbounce', 'api_key');
			return 'Basic ' + Buffer.from(key + ':').toString('base64');
		},
	};
}
export {
	unbounceEndpointInputSchemas,
	unbounceEndpointOutputSchemas,
} from './endpoints/types';
