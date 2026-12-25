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
import { FourthwallSchema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const fourthwallAuthConfig = {
	api_key: { account: ['username'] as const },
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://api.fourthwall.com/open-api/v1.0/platform/token';
const defaultAuthType = 'api_key' as const;
const signInUrl = (clientId = '{client_id}') =>
	'https://my-shop.fourthwall.com/admin/platform-apps/' + clientId + '/connect';
export type FourthwallPluginOptions = {
	/** Password of an API user. */
	key?: string;
	/** Name of an API user. */
	username?: string;
	/** Client ID of your app. Fourthwall wants it in the path of the sign-in address. */
	oauthClientId?: string;
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;

	/** The signing key from the shop settings (For developers), or from the settings of your app. */
	webhookSecret?: string;
	webhookHooks?: FourthwallPlugin<FourthwallPluginOptions>['webhookHooks'];
	hooks?: FourthwallPlugin<FourthwallPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type FourthwallContext = CorsairPluginContext<
	typeof FourthwallSchema,
	FourthwallPluginOptions,
	undefined,
	typeof fourthwallAuthConfig
>;
export type FourthwallBoundEndpoints = BindEndpoints<typeof endpoints>;

export type FourthwallPlugin<T extends FourthwallPluginOptions> = CorsairPlugin<
	'fourthwall',
	typeof FourthwallSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	typeof defaultAuthType,
	typeof fourthwallAuthConfig
>;

export { endpointSchemas as fourthwallEndpointSchemas };

export function fourthwall<const T extends FourthwallPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: FourthwallPluginOptions & T = {} as FourthwallPluginOptions & T,
): FourthwallPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'fourthwall',
		authConfig: fourthwallAuthConfig,
		oauthConfig: {
			providerName: 'Fourthwall',
			get authUrl() {
				// Read when a sign-in starts, not by calls with a saved token.
				if (options.authType === 'oauth_2' && !options.oauthClientId)
					throw new Error(
						'Fourthwall sign-in needs oauthClientId, the client ID of your app, in the plugin options.',
					);
				return signInUrl(options.oauthClientId);
			},
			tokenUrl: 'https://api.fourthwall.com/open-api/v1.0/platform/token',
			scopes: [],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: FourthwallSchema,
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
				FourthwallPluginOptions,
				typeof fourthwallAuthConfig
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
					throw new AuthMissingError('fourthwall', 'managed');
				return resolveManagedAccessToken(ctx, 'fourthwall');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('fourthwall', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'fourthwall',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			// Without a database there is no stored auth type, only the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('fourthwall', 'api_key');
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const read = async (
				get: () => Promise<string | null | undefined> | undefined,
				option?: string,
			) => {
				try {
					const saved = await get();
					if (saved != null) return saved;
				} catch (error) {
					if (!(error instanceof Error && /no dek found/i.test(error.message)))
						throw error;
				}
				return fallback ? option : undefined;
			};
			const username = await read(
				() => ctx.keys?.get_username?.(),
				options.username,
			);
			if (!username || /[:\x00-\x1f\x7f]/.test(username))
				throw new AuthMissingError('fourthwall', 'username');
			const password = await read(() => ctx.keys?.get_api_key?.(), options.key);
			if (!password) throw new AuthMissingError('fourthwall', 'api_key');
			return (
				'basic:' + Buffer.from(username + ':' + password).toString('base64')
			);
		},
	};
}
