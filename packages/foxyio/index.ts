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
import { FoxyioSchema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const foxyioAuthConfig = {
	api_key: { account: ['client_id', 'client_secret'] as const },
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://api.foxycart.com/token';
const defaultAuthType = 'oauth_2' as const;
export type FoxyioPluginOptions = {
	/** The refresh token of a Foxy integration. */
	key?: string;
	clientId?: string;
	clientSecret?: string;
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;

	/** The encryption key of your Foxy webhook. */
	webhookSecret?: string;
	webhookHooks?: FoxyioPlugin<FoxyioPluginOptions>['webhookHooks'];
	hooks?: FoxyioPlugin<FoxyioPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type FoxyioContext = CorsairPluginContext<
	typeof FoxyioSchema,
	FoxyioPluginOptions,
	undefined,
	typeof foxyioAuthConfig
>;
export type FoxyioBoundEndpoints = BindEndpoints<typeof endpoints>;

export type FoxyioPlugin<T extends FoxyioPluginOptions> = CorsairPlugin<
	'foxyio',
	typeof FoxyioSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	typeof defaultAuthType,
	typeof foxyioAuthConfig
>;

export { endpointSchemas as foxyioEndpointSchemas };

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function foxyio<const T extends FoxyioPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: FoxyioPluginOptions & T = {} as FoxyioPluginOptions & T,
): FoxyioPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'foxyio',
		authConfig: foxyioAuthConfig,
		oauthConfig: {
			providerName: 'Foxy',
			authUrl: 'https://auth.foxy.io/authorize',
			tokenUrl: 'https://api.foxycart.com/token',
			scopes: ['store_full_access'],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'basic',
		},
		schema: FoxyioSchema,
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
			ctx: KeyBuilderContext<FoxyioPluginOptions, typeof foxyioAuthConfig>,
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
					throw new AuthMissingError('foxyio', 'managed');
				return resolveManagedAccessToken(ctx, 'foxyio');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('foxyio', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'foxyio',
					tokenUrl,
					tokenAuthMethod: 'basic',
				});
			}
			// Without a database there is no stored auth type, only the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('foxyio', 'api_key');
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const read = async (
				get: () => Promise<string | null | undefined> | undefined,
				option: string | undefined,
				name: string,
			) => {
				const value = (await stored(get)) ?? (fallback ? option : undefined);
				if (!value || /[^!-~]/.test(value))
					throw new AuthMissingError('foxyio', name);
				return value;
			};
			return JSON.stringify({
				refreshToken: await read(
					() => ctx.keys?.get_api_key?.(),
					options.key,
					'api_key',
				),
				clientId: await read(
					() => ctx.keys?.get_client_id?.(),
					options.clientId,
					'client_id',
				),
				clientSecret: await read(
					() => ctx.keys?.get_client_secret?.(),
					options.clientSecret,
					'client_secret',
				),
			});
		},
	};
}
