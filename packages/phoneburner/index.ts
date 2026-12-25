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
import { PhoneburnerSchema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const phoneburnerAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://www.phoneburner.com/oauth/refreshtoken';
const defaultAuthType = 'oauth_2' as const;
export type PhoneburnerPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	/** The signing secret from Settings, Integrations, Webhooks in PhoneBurner. */
	webhookSecret?: string;
	webhookHooks?: PhoneburnerPlugin<PhoneburnerPluginOptions>['webhookHooks'];
	hooks?: PhoneburnerPlugin<PhoneburnerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PhoneburnerContext = CorsairPluginContext<
	typeof PhoneburnerSchema,
	PhoneburnerPluginOptions,
	undefined,
	typeof phoneburnerAuthConfig
>;
export type PhoneburnerBoundEndpoints = BindEndpoints<typeof endpoints>;

export type PhoneburnerPlugin<T extends PhoneburnerPluginOptions> =
	CorsairPlugin<
		'phoneburner',
		typeof PhoneburnerSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		typeof defaultAuthType,
		typeof phoneburnerAuthConfig
	>;

export { endpointSchemas as phoneburnerEndpointSchemas };

export function phoneburner<const T extends PhoneburnerPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: PhoneburnerPluginOptions & T = {} as PhoneburnerPluginOptions & T,
): PhoneburnerPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'phoneburner',
		authConfig: phoneburnerAuthConfig,
		oauthConfig: {
			providerName: 'PhoneBurner',
			authUrl: 'https://www.phoneburner.com/oauth/authorize',
			tokenUrl: 'https://www.phoneburner.com/oauth/accesstoken',
			scopes: [],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: PhoneburnerSchema,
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
				PhoneburnerPluginOptions,
				typeof phoneburnerAuthConfig
			>,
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
					throw new AuthMissingError('phoneburner', 'managed');
				return resolveManagedAccessToken(ctx, 'phoneburner');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('phoneburner', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'phoneburner',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			throw new AuthMissingError('phoneburner', 'oauth_2');
		},
	};
}
