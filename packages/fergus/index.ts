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
import { FergusSchema } from './schema';

export const fergusAuthConfig = {
	api_key: { account: [] as const },
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type FergusPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Personal access token. */
	key?: string;
	hooks?: FergusPlugin<FergusPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type FergusContext = CorsairPluginContext<
	typeof FergusSchema,
	FergusPluginOptions,
	undefined,
	typeof fergusAuthConfig
>;
export type FergusBoundEndpoints = BindEndpoints<typeof endpoints>;
export type FergusPlugin<T extends FergusPluginOptions> = CorsairPlugin<
	'fergus',
	typeof FergusSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof fergusAuthConfig
>;

export { endpointSchemas as fergusEndpointSchemas };
export {
	fergusEndpointInputSchemas,
	fergusEndpointOutputSchemas,
} from './endpoints/types';

const tokenUrl = 'https://auth.fergus.com/oauth2/token';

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

export function fergus<const T extends FergusPluginOptions>(
	incoming: FergusPluginOptions & T = {} as FergusPluginOptions & T,
): FergusPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'fergus',
		authConfig: fergusAuthConfig,
		oauthConfig: {
			providerName: 'Fergus',
			authUrl: 'https://auth.fergus.com/oauth2/authorize',
			tokenUrl,
			// Fergus names no scopes.
			scopes: [],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
		},
		schema: FergusSchema,
		options,
		hooks: options.hooks,
		endpoints,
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
			ctx: KeyBuilderContext<FergusPluginOptions, typeof fergusAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			if (
				options.authType !== 'api_key' ||
				ctx.authType === 'managed' ||
				ctx.authType === 'oauth_2'
			) {
				if (
					(ctx.authType !== 'managed' && ctx.authType !== 'oauth_2') ||
					ctx.authType !== options.authType ||
					!ctx.keys
				)
					throw new AuthMissingError('fergus', options.authType);
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('fergus', 'access_token');
					return JSON.stringify({ token });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'fergus')
						: await getOAuthAccessToken(ctx, {
								plugin: 'fergus',
								tokenUrl,
								tokenAuthMethod: 'basic',
							});
				// Core renews the token once after status 401.
				const target = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = target._refreshAuth;
				if (renew) target._refreshAuth = async () => pack(await renew());
				return pack(token);
			}
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('fergus', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
