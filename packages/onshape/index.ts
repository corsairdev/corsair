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
import { OnshapeSchema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const onshapeAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://oauth.onshape.com/oauth/token';
const defaultAuthType = 'oauth_2' as const;
export type OnshapePluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	/** A signature key from Company settings, Webhooks. Onshape signs nothing without one. */
	webhookSecret?: string;
	webhookHooks?: OnshapePlugin<OnshapePluginOptions>['webhookHooks'];
	hooks?: OnshapePlugin<OnshapePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type OnshapeContext = CorsairPluginContext<
	typeof OnshapeSchema,
	OnshapePluginOptions,
	undefined,
	typeof onshapeAuthConfig
>;
export type OnshapeBoundEndpoints = BindEndpoints<typeof endpoints>;

export type OnshapePlugin<T extends OnshapePluginOptions> = CorsairPlugin<
	'onshape',
	typeof OnshapeSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	typeof defaultAuthType,
	typeof onshapeAuthConfig
>;

export { endpointSchemas as onshapeEndpointSchemas };

export function onshape<const T extends OnshapePluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: OnshapePluginOptions & T = {} as OnshapePluginOptions & T,
): OnshapePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'onshape',
		authConfig: onshapeAuthConfig,
		oauthConfig: {
			providerName: 'Onshape',
			authUrl: 'https://oauth.onshape.com/oauth/authorize',
			tokenUrl: 'https://oauth.onshape.com/oauth/token',
			scopes: [
				'OAuth2ReadPII',
				'OAuth2Read',
				'OAuth2Write',
				'OAuth2Delete',
				'OAuth2Share',
			],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: OnshapeSchema,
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
			ctx: KeyBuilderContext<OnshapePluginOptions, typeof onshapeAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				// Hub checks the deliveries of a one-click sign-in itself.
				if (ctx.authType === 'managed' || options.authType === 'managed')
					return '';
				let saved: string | null | undefined;
				try {
					saved = await ctx.keys?.get_webhook_signature?.();
				} catch (error) {
					if (!(error instanceof Error && /no dek found/i.test(error.message)))
						throw error;
				}
				return (
					saved ??
					(ctx.tenantId === 'default' && ctx.hasExplicitAccount === false
						? options.webhookSecret
						: undefined) ??
					''
				);
			}
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('onshape', 'managed');
				return resolveManagedAccessToken(ctx, 'onshape');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('onshape', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'onshape',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			throw new AuthMissingError('onshape', 'oauth_2');
		},
	};
}
