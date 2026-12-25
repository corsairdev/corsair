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
import { SolapiSchema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const solapiAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://api.solapi.com/oauth2/v1/access_token';
const defaultAuthType = 'oauth_2' as const;
export type SolapiPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	/** The secret you gave the webhook in SOLAPI. */
	webhookSecret?: string;
	webhookHooks?: SolapiPlugin<SolapiPluginOptions>['webhookHooks'];
	hooks?: SolapiPlugin<SolapiPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SolapiContext = CorsairPluginContext<
	typeof SolapiSchema,
	SolapiPluginOptions,
	undefined,
	typeof solapiAuthConfig
>;
export type SolapiBoundEndpoints = BindEndpoints<typeof endpoints>;

export type SolapiPlugin<T extends SolapiPluginOptions> = CorsairPlugin<
	'solapi',
	typeof SolapiSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	typeof defaultAuthType,
	typeof solapiAuthConfig
>;

export { endpointSchemas as solapiEndpointSchemas };

export function solapi<const T extends SolapiPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: SolapiPluginOptions & T = {} as SolapiPluginOptions & T,
): SolapiPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'solapi',
		authConfig: solapiAuthConfig,
		oauthConfig: {
			providerName: 'SOLAPI',
			authUrl: 'https://api.solapi.com/oauth2/v1/authorize',
			tokenUrl: 'https://api.solapi.com/oauth2/v1/access_token',
			scopes: [
				'users:read',
				'message:read',
				'message:write',
				'kakao:read',
				'kakao:write',
				'senderid:read',
				'senderid:write',
				'cash:read',
				'pricing:read',
				'storage:read',
				'storage:write',
			],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
			pkce: true,
		},
		schema: SolapiSchema,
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
			ctx: KeyBuilderContext<SolapiPluginOptions, typeof solapiAuthConfig>,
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
					throw new AuthMissingError('solapi', 'managed');
				return resolveManagedAccessToken(ctx, 'solapi');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('solapi', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'solapi',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			throw new AuthMissingError('solapi', 'oauth_2');
		},
	};
}
