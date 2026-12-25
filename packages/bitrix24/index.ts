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
import { portal } from './client';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';

import { errorHandlers } from './error-handlers';
import { Bitrix24Schema } from './schema';
export const bitrix24AuthConfig = {
	oauth_2: { account: ['portal'] as const },
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type Bitrix24PluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	portal?: string;
	hooks?: Bitrix24Plugin<Bitrix24PluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type Bitrix24Context = CorsairPluginContext<
	typeof Bitrix24Schema,
	Bitrix24PluginOptions,
	undefined,
	typeof bitrix24AuthConfig
>;
export type Bitrix24BoundEndpoints = BindEndpoints<typeof endpoints>;
export type Bitrix24Plugin<T extends Bitrix24PluginOptions> = CorsairPlugin<
	'bitrix24',
	typeof Bitrix24Schema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof bitrix24AuthConfig
>;

export { endpointSchemas as bitrix24EndpointSchemas };
export {
	bitrix24EndpointInputSchemas,
	bitrix24EndpointOutputSchemas,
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

export function bitrix24<const T extends Bitrix24PluginOptions>(
	incoming: Bitrix24PluginOptions & T = {} as Bitrix24PluginOptions & T,
): Bitrix24Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	const tokenUrl = 'https://oauth.bitrix.info/oauth/token/';
	return {
		oauthConfig: options.portal
			? {
					providerName: 'Bitrix24',
					authUrl: portal(options.portal).origin + '/oauth/authorize/',
					tokenUrl,
					scopes: [],
					requiresRegisteredRedirect: true,
					tokenAuthMethod: 'body',
					pkce: false,
				}
			: undefined,
		id: 'bitrix24',
		authConfig: bitrix24AuthConfig,
		schema: Bitrix24Schema,
		options,
		hooks: options.hooks,

		endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,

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
			ctx: KeyBuilderContext<Bitrix24PluginOptions, typeof bitrix24AuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2' || options.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('bitrix24', 'oauth_2');
				const address =
					(await storedValue(() => ctx.keys?.get_portal?.())) ??
					(fallback ? options.portal : undefined);
				if (!address) throw new AuthMissingError('bitrix24', 'portal');
				const host = portal(address);
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('bitrix24', 'access_token');
					return JSON.stringify({ ...host, token });
				};
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'bitrix24',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
				const target = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = target._refreshAuth;
				if (renew) target._refreshAuth = async () => pack(await renew());
				return pack(token);
			}
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('bitrix24', 'api_key');
			return JSON.stringify(portal(key, true));
		},
	};
}
