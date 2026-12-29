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
import { OnePageCRMSchema } from './schema';
export const onepagecrmAuthConfig = {
	oauth_2: { account: ['aud'] as const },
	managed: { account: ['aud'] as const },
	api_key: { account: ['user_id'] as const },
} as const satisfies PluginAuthConfig;
export type OnePageCRMPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed' | 'api_key'>;
	key?: string;
	userId?: string;
	aud?: string;
	hooks?: OnePageCRMPlugin<OnePageCRMPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type OnePageCRMContext = CorsairPluginContext<
	typeof OnePageCRMSchema,
	OnePageCRMPluginOptions,
	undefined,
	typeof onepagecrmAuthConfig
>;
export type OnePageCRMBoundEndpoints = BindEndpoints<typeof endpoints>;
export type OnePageCRMPlugin<T extends OnePageCRMPluginOptions> = CorsairPlugin<
	'onepagecrm',
	typeof OnePageCRMSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof onepagecrmAuthConfig
>;
export { endpointSchemas as onepagecrmEndpointSchemas };
export {
	onepagecrmEndpointInputSchemas,
	onepagecrmEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}
export function onepagecrm<const T extends OnePageCRMPluginOptions>(
	// Options are optional even when a narrower literal type is inferred.
	incoming: OnePageCRMPluginOptions & T = {} as OnePageCRMPluginOptions & T,
): OnePageCRMPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'onepagecrm',
		authConfig: onepagecrmAuthConfig,
		oauthConfig: {
			providerName: 'OnePageCRM',
			authUrl: 'https://secure.onepagecrm.com/oauth/authorize',
			tokenUrl: 'https://secure.onepagecrm.com/oauth/token',
			scopes: ['crm'],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
			pkce: true,
		},
		schema: OnePageCRMSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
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
				OnePageCRMPluginOptions,
				typeof onepagecrmAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const field = async (
				name: string,
				get: () => Promise<string | null | undefined> | undefined,
				option?: string,
			) => {
				const value =
					(await storedValue(get)) ?? (fallback ? option : undefined);
				if (!value || /[^!-~]/.test(value))
					throw new AuthMissingError('onepagecrm', name);
				return value;
			};
			const account = async () => ({
				userId: await field(
					'user_id',
					() =>
						(
							ctx.keys as
								| { get_user_id?: () => Promise<string | null> }
								| undefined
						)?.get_user_id?.(),
					options.userId,
				),
			});
			if (
				ctx.authType === 'oauth_2' ||
				options.authType === 'oauth_2' ||
				ctx.authType === 'managed' ||
				options.authType === 'managed'
			) {
				// A sign-in never falls back to a key from the options.
				if (
					(ctx.authType !== 'managed' && ctx.authType !== 'oauth_2') ||
					!ctx.keys ||
					ctx.authType !== options.authType
				)
					throw new AuthMissingError('onepagecrm', options.authType);
				// The token reply can name it. Without one, the usual address is used.
				const aud =
					(await storedValue(() =>
						(
							ctx.keys as { get_aud?: () => Promise<string | null> }
						).get_aud?.(),
					)) ?? (fallback ? options.aud : undefined);
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('onepagecrm', 'access_token');
					return JSON.stringify({ aud, token });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'onepagecrm')
						: await getOAuthAccessToken(ctx, {
								plugin: 'onepagecrm',
								tokenUrl: 'https://secure.onepagecrm.com/oauth/token',
								tokenAuthMethod: 'basic',
							});
				// The 401 retry replaces ctx.key with the refreshed token, so it is packed the same way.
				const target = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = target._refreshAuth;
				if (renew) target._refreshAuth = async () => pack(await renew());
				return pack(token);
			}
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('onepagecrm', 'api_key');
			return JSON.stringify({ ...(await account()), key });
		},
	};
}
