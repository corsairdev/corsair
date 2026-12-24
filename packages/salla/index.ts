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
import { SallaSchema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const sallaAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://accounts.salla.sa/oauth2/token';
const defaultAuthType = 'oauth_2' as const;
export type SallaPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	/** The secret you gave when you created the webhook, or the one in the Salla Partners portal. */
	webhookSecret?: string;
	webhookHooks?: SallaPlugin<SallaPluginOptions>['webhookHooks'];
	hooks?: SallaPlugin<SallaPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SallaContext = CorsairPluginContext<
	typeof SallaSchema,
	SallaPluginOptions,
	undefined,
	typeof sallaAuthConfig
>;
export type SallaBoundEndpoints = BindEndpoints<typeof endpoints>;

export type SallaPlugin<T extends SallaPluginOptions> = CorsairPlugin<
	'salla',
	typeof SallaSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	typeof defaultAuthType,
	typeof sallaAuthConfig
>;

export { endpointSchemas as sallaEndpointSchemas };

export function salla<const T extends SallaPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: SallaPluginOptions & T = {} as SallaPluginOptions & T,
): SallaPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'salla',
		authConfig: sallaAuthConfig,
		oauthConfig: {
			providerName: 'Salla',
			authUrl: 'https://accounts.salla.sa/oauth2/auth',
			tokenUrl: 'https://accounts.salla.sa/oauth2/token',
			scopes: ['offline_access'],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: SallaSchema,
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
			ctx: KeyBuilderContext<SallaPluginOptions, typeof sallaAuthConfig>,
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
					throw new AuthMissingError('salla', 'managed');
				return resolveManagedAccessToken(ctx, 'salla');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('salla', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'salla',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			throw new AuthMissingError('salla', 'oauth_2');
		},
	};
}
