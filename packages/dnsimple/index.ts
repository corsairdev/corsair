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
import { DNSimpleSchema } from './schema';

const secret = {};
export const dnsimpleAuthConfig = {
	api_key: secret,
	oauth_2: secret,
	managed: secret,
} as const satisfies PluginAuthConfig;

import { tokenUrl } from './oauth';

export { exchangeDNSimpleCode } from './oauth';
export type DNSimplePluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;

	hooks?: DNSimplePlugin<DNSimplePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type DNSimpleContext = CorsairPluginContext<
	typeof DNSimpleSchema,
	DNSimplePluginOptions,
	undefined,
	typeof dnsimpleAuthConfig
>;
export type DNSimpleBoundEndpoints = BindEndpoints<typeof endpoints>;

export type DNSimplePlugin<T extends DNSimplePluginOptions> = CorsairPlugin<
	'dnsimple',
	typeof DNSimpleSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof dnsimpleAuthConfig
>;

export { endpointSchemas as dnsimpleEndpointSchemas };

export function dnsimple<const T extends DNSimplePluginOptions>(
	incoming: DNSimplePluginOptions & T = {} as DNSimplePluginOptions & T,
): DNSimplePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'dnsimple',
		authConfig: dnsimpleAuthConfig,
		oauthConfig: {
			providerName: 'DNSimple',
			authUrl: 'https://app.dnsimple.com/oauth/authorize',
			tokenUrl,
			scopes: [],
			pkce: true,
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: DNSimpleSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},

		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,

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
			ctx: KeyBuilderContext<DNSimplePluginOptions, typeof dnsimpleAuthConfig>,
			_source,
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
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('dnsimple', 'managed');
				return resolveManagedAccessToken(ctx, 'dnsimple');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('dnsimple', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'dnsimple',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('dnsimple', 'api_key');
			return key;
		},
	};
}
export {
	dnsimpleEndpointInputSchemas,
	dnsimpleEndpointOutputSchemas,
} from './endpoints/types';
