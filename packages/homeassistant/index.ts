import { instance, localGrant, pack } from './auth';

export { exchangeHomeAssistantCode } from './auth';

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
import { AuthMissingError } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';

import {
	homeassistantEndpointMeta,
	homeassistantEndpointSchemas,
	homeassistantEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { HomeAssistantSchema } from './schema';

export const homeassistantAuthConfig = {
	api_key: { account: ['base_url'] as const },
	oauth_2: { account: ['base_url'] as const },
	managed: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;
export type HomeAssistantPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	baseUrl?: string;
	hooks?: HomeAssistantPlugin<HomeAssistantPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof homeassistantEndpoints>;
};

export type HomeAssistantContext = CorsairPluginContext<
	typeof HomeAssistantSchema,
	HomeAssistantPluginOptions,
	undefined,
	typeof homeassistantAuthConfig
>;
export type HomeAssistantBoundEndpoints = BindEndpoints<
	typeof homeassistantEndpoints
>;

export type HomeAssistantPlugin<T extends HomeAssistantPluginOptions> =
	CorsairPlugin<
		'homeassistant',
		typeof HomeAssistantSchema,
		typeof homeassistantEndpoints,
		{},
		T,
		'api_key',
		typeof homeassistantAuthConfig
	>;

export { homeassistantEndpointSchemas };

export function homeassistant<const T extends HomeAssistantPluginOptions>(
	incoming: HomeAssistantPluginOptions & T = {} as HomeAssistantPluginOptions &
		T,
): HomeAssistantPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'homeassistant',
		authConfig: homeassistantAuthConfig,
		...(options.baseUrl
			? {
					oauthConfig: {
						providerName: 'Home Assistant',
						authUrl: instance(options.baseUrl) + '/auth/authorize',
						tokenUrl: instance(options.baseUrl) + '/auth/token',
						scopes: [],
						pkce: true,
						requiresRegisteredRedirect: true,
						tokenAuthMethod: 'body' as const,
					},
				}
			: {}),
		schema: HomeAssistantSchema,
		options,
		hooks: options.hooks,
		endpoints: homeassistantEndpoints,
		webhooks: {},
		endpointMeta:
			homeassistantEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof homeassistantEndpoints
			>,
		endpointSchemas: homeassistantEndpointSchemas,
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
			ctx: KeyBuilderContext<
				HomeAssistantPluginOptions,
				typeof homeassistantAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;

			const stored = async (get: () => Promise<string | null> | undefined) => {
				try {
					return await get();
				} catch (error) {
					if (!(error instanceof Error && /no dek found/i.test(error.message)))
						throw error;
				}
			};
			const managed =
				options.authType === 'managed' || ctx.authType === 'managed';
			// The SDK shares an account snapshot across concurrent getters.
			const [address, apiKey] = await Promise.all([
				stored(() => ctx.keys?.get_base_url?.()),
				!managed && ctx.authType === 'api_key'
					? stored(() => ctx.keys?.get_api_key?.())
					: undefined,
			]);
			const base = instance(
				address ?? (!managed && fallback ? options.baseUrl : undefined),
			);
			if (managed) {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('homeassistant', 'managed');
				const keys = ctx.keys;
				// A reconnect may replace the selected account while Hub is resolving.
				const bound = async (access: string) => {
					const [host, current] = await Promise.all([
						keys.get_base_url(),
						keys.get_access_token(),
					]);
					if (instance(host) !== base || current !== access)
						throw new AuthMissingError('homeassistant', 'managed');
					return pack(base, access);
				};
				const access = await resolveManagedAccessToken(ctx, 'homeassistant');
				const retry = ctx as { _refreshAuth?: () => Promise<string> };
				const refresh = retry._refreshAuth;
				if (refresh) retry._refreshAuth = async () => bound(await refresh());
				return bound(access);
			}
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('homeassistant', 'oauth_2');
				const { client_id } = await ctx.keys.get_integration_credentials();
				if (!client_id)
					throw new AuthMissingError('homeassistant', 'client_id');
				return pack(
					base,
					await localGrant(
						ctx.keys,
						base,
						client_id,
						ctx,
						fallback ? options.baseUrl : undefined,
					),
				);
			}
			if (options.authType === 'oauth_2')
				throw new AuthMissingError('homeassistant', 'oauth_2');
			return pack(base, apiKey ?? (fallback ? options.key : undefined));
		},
	};
}
export {
	homeassistantEndpointInputSchemas,
	homeassistantEndpointOutputSchemas,
} from './endpoints/types';
