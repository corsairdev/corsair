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
import { OptimizelySchema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

const secret = { account: ['webhook_secret'] as const };
export const optimizelyAuthConfig = {
	api_key: secret,
	oauth_2: secret,
	managed: secret,
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://app.optimizely.com/oauth2/token';
export type OptimizelyPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	webhookSecret?: string;
	webhookHooks?: OptimizelyPlugin<OptimizelyPluginOptions>['webhookHooks'];
	hooks?: OptimizelyPlugin<OptimizelyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type OptimizelyContext = CorsairPluginContext<
	typeof OptimizelySchema,
	OptimizelyPluginOptions,
	undefined,
	typeof optimizelyAuthConfig
>;
export type OptimizelyBoundEndpoints = BindEndpoints<typeof endpoints>;

export type OptimizelyPlugin<T extends OptimizelyPluginOptions> = CorsairPlugin<
	'optimizely',
	typeof OptimizelySchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof optimizelyAuthConfig
>;

export { endpointSchemas as optimizelyEndpointSchemas };

export function optimizely<const T extends OptimizelyPluginOptions>(
	incoming: OptimizelyPluginOptions & T = {} as OptimizelyPluginOptions & T,
): OptimizelyPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'optimizely',
		authConfig: optimizelyAuthConfig,
		oauthConfig: {
			providerName: 'Optimizely',
			authUrl: 'https://app.optimizely.com/oauth2/authorize',
			tokenUrl,
			scopes: ['all'],
			authParams: { scopes: 'all' },
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: OptimizelySchema,
		options,
		hooks: options.hooks,
		endpoints: endpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: protect(options.webhookHooks),
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,
		pluginWebhookMatcher: match,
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
				OptimizelyPluginOptions,
				typeof optimizelyAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			async function stored(
				get: () => Promise<string | null | undefined> | undefined,
			) {
				try {
					return await get();
				} catch (e) {
					if (!(e instanceof Error && /no dek found/i.test(e.message))) throw e;
				}
			}
			if (source === 'webhook') {
				return (
					(await stored(() => ctx.keys?.get_webhook_secret?.())) ??
					(fallback &&
					ctx.authType !== 'managed' &&
					options.authType !== 'managed'
						? options.webhookSecret
						: undefined) ??
					''
				);
			}
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('optimizely', 'managed');
				return resolveManagedAccessToken(ctx, 'optimizely');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('optimizely', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'optimizely',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('optimizely', 'api_key');
			return key;
		},
	};
}
export {
	optimizelyEndpointInputSchemas,
	optimizelyEndpointOutputSchemas,
} from './endpoints/types';
