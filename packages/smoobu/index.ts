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
import { SmoobuSchema } from './schema';

export const smoobuAuthConfig = {
	api_key: { account: ['api_secret'] as const },
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type SmoobuPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** API key and its secret, from Settings > Advanced > API Keys. */
	key?: string;
	secret?: string;
	hooks?: SmoobuPlugin<SmoobuPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SmoobuContext = CorsairPluginContext<
	typeof SmoobuSchema,
	SmoobuPluginOptions,
	undefined,
	typeof smoobuAuthConfig
>;
export type SmoobuBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SmoobuPlugin<T extends SmoobuPluginOptions> = CorsairPlugin<
	'smoobu',
	typeof SmoobuSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof smoobuAuthConfig
>;

export { endpointSchemas as smoobuEndpointSchemas };
export {
	smoobuEndpointInputSchemas,
	smoobuEndpointOutputSchemas,
} from './endpoints/types';

const tokenUrl = 'https://login.smoobu.com/oauth/token';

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

export function smoobu<const T extends SmoobuPluginOptions>(
	incoming: SmoobuPluginOptions & T = {} as SmoobuPluginOptions & T,
): SmoobuPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'smoobu',
		authConfig: smoobuAuthConfig,
		oauthConfig: {
			providerName: 'Smoobu',
			authUrl: 'https://login.smoobu.com/en/oauth/authorize',
			tokenUrl,
			// Smoobu has no scopes.
			scopes: [],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		schema: SmoobuSchema,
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
			ctx: KeyBuilderContext<SmoobuPluginOptions, typeof smoobuAuthConfig>,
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
					throw new AuthMissingError('smoobu', options.authType);
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('smoobu', 'access_token');
					return JSON.stringify({ token });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'smoobu')
						: await getOAuthAccessToken(ctx, {
								plugin: 'smoobu',
								tokenUrl,
								tokenAuthMethod: 'body',
							});
				// Core renews the token once after status 401.
				const target = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = target._refreshAuth;
				if (renew) target._refreshAuth = async () => pack(await renew());
				return pack(token);
			}
			const saved = {
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
				secret: await storedValue(() => ctx.keys?.get_api_secret?.()),
			};
			// The two belong together, so the options count only when nothing is saved.
			const { key, secret } =
				fallback && !saved.key && !saved.secret ? options : saved;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('smoobu', 'api_key');
			if (!secret || /[^!-~]/.test(secret))
				throw new AuthMissingError('smoobu', 'api_secret');
			return JSON.stringify({ key, secret });
		},
	};
}
