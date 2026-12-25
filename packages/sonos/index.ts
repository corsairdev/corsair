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
import { SonosSchema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

// The base OAuth and managed accounts already include optional webhook_signature.
export const sonosAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://api.sonos.com/login/v3/oauth/access';
export type SonosPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	webhookSecret?: string;
	webhookHooks?: SonosPlugin<SonosPluginOptions>['webhookHooks'];
	hooks?: SonosPlugin<SonosPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SonosContext = CorsairPluginContext<
	typeof SonosSchema,
	SonosPluginOptions,
	undefined,
	typeof sonosAuthConfig
>;
export type SonosBoundEndpoints = BindEndpoints<typeof endpoints>;

export type SonosPlugin<T extends SonosPluginOptions> = CorsairPlugin<
	'sonos',
	typeof SonosSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'oauth_2',
	typeof sonosAuthConfig
>;

export { endpointSchemas as sonosEndpointSchemas };

export function sonos<const T extends SonosPluginOptions>(
	incoming: SonosPluginOptions & T = {} as SonosPluginOptions & T,
): SonosPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('oauth_2' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sonos',
		authConfig: sonosAuthConfig,
		oauthConfig: {
			providerName: 'Sonos',
			authUrl: 'https://api.sonos.com/login/v3/oauth',
			tokenUrl,
			scopes: ['playback-control-all'],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'basic',
		},
		schema: SonosSchema,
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
			ctx: KeyBuilderContext<SonosPluginOptions, typeof sonosAuthConfig>,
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
				if (ctx.authType === 'managed' || options.authType === 'managed')
					return '';
				return (
					(await stored(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret : undefined) ??
					''
				);
			}
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('sonos', 'managed');
				return resolveManagedAccessToken(ctx, 'sonos');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('sonos', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'sonos',
					tokenUrl,
					tokenAuthMethod: 'basic',
				});
			}
			throw new AuthMissingError('sonos', 'oauth_2');
		},
	};
}
