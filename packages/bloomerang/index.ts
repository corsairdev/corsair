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
import { BloomerangSchema } from './schema';
export const bloomerangAuthConfig = {
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type BloomerangPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	hooks?: BloomerangPlugin<BloomerangPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type BloomerangContext = CorsairPluginContext<
	typeof BloomerangSchema,
	BloomerangPluginOptions,
	undefined,
	typeof bloomerangAuthConfig
>;
export type BloomerangBoundEndpoints = BindEndpoints<typeof endpoints>;
export type BloomerangPlugin<T extends BloomerangPluginOptions> = CorsairPlugin<
	'bloomerang',
	typeof BloomerangSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof bloomerangAuthConfig
>;

export { endpointSchemas as bloomerangEndpointSchemas };
export {
	bloomerangEndpointInputSchemas,
	bloomerangEndpointOutputSchemas,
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

export function bloomerang<const T extends BloomerangPluginOptions>(
	incoming: BloomerangPluginOptions & T = {} as BloomerangPluginOptions & T,
): BloomerangPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	const oauthOrigin = 'https://api.bloomerang.co/v2';
	return {
		oauthConfig: {
			providerName: 'Bloomerang',
			authUrl: 'https://crm.bloomerang.com/Authorize',
			tokenUrl: oauthOrigin + '/oauth/token',
			scopes: ['StandardEditFinancialData'],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
			pkce: false,
		},
		id: 'bloomerang',
		authConfig: bloomerangAuthConfig,
		schema: BloomerangSchema,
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
			ctx: KeyBuilderContext<
				BloomerangPluginOptions,
				typeof bloomerangAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			if (
				ctx.authType === 'managed' ||
				ctx.authType === 'oauth_2' ||
				options.authType !== 'api_key'
			) {
				if (
					(ctx.authType !== 'managed' && ctx.authType !== 'oauth_2') ||
					!ctx.keys ||
					ctx.authType !== options.authType
				)
					throw new AuthMissingError('bloomerang', options.authType);

				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('bloomerang', 'access_token');
					return JSON.stringify({ key: token, oauth: true });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'bloomerang')
						: await getOAuthAccessToken(ctx, {
								plugin: 'bloomerang',
								tokenUrl: oauthOrigin + '/oauth/token',
								tokenAuthMethod: 'basic',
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
				throw new AuthMissingError('bloomerang', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
