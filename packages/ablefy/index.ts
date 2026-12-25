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
import { AblefySchema } from './schema';
export const ablefyAuthConfig = {
	api_key: {
		account: ['api_secret', 'client_id', 'client_secret', 'seller_id'] as const,
	},
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type AblefyPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** API key and secret of a seller account, for the operations under classic. */
	key?: string;
	secret?: string;
	/** Credentials of the Partner API, for all other operations. */
	clientId?: string;
	clientSecret?: string;
	/** Only for credentials of a platform that acts for several sellers. */
	sellerId?: string;
	hooks?: AblefyPlugin<AblefyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type AblefyContext = CorsairPluginContext<
	typeof AblefySchema,
	AblefyPluginOptions,
	undefined,
	typeof ablefyAuthConfig
>;
export type AblefyBoundEndpoints = BindEndpoints<typeof endpoints>;
export type AblefyPlugin<T extends AblefyPluginOptions> = CorsairPlugin<
	'ablefy',
	typeof AblefySchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof ablefyAuthConfig
>;

export { endpointSchemas as ablefyEndpointSchemas };
export {
	ablefyEndpointInputSchemas,
	ablefyEndpointOutputSchemas,
} from './endpoints/types';

const tokenUrl = 'https://api.myablefy.com/partner/v1/oauth/token';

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

export function ablefy<const T extends AblefyPluginOptions>(
	incoming: AblefyPluginOptions & T = {} as AblefyPluginOptions & T,
): AblefyPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ablefy',
		authConfig: ablefyAuthConfig,
		oauthConfig: {
			providerName: 'ablefy',
			authUrl: 'https://api.myablefy.com/partner/v1/oauth/authorize',
			tokenUrl,
			// Without scopes, ablefy grants the permissions it set for the application.
			scopes: [],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		schema: AblefySchema,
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
			ctx: KeyBuilderContext<AblefyPluginOptions, typeof ablefyAuthConfig>,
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
					throw new AuthMissingError('ablefy', options.authType);
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('ablefy', 'access_token');
					return JSON.stringify({ token });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'ablefy')
						: await getOAuthAccessToken(ctx, {
								plugin: 'ablefy',
								tokenUrl,
								tokenAuthMethod: 'body',
							});
				// Core renews the token once after status 401.
				const target = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = target._refreshAuth;
				if (renew) target._refreshAuth = async () => pack(await renew());
				return pack(token);
			}
			const stored = {
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
				secret: await storedValue(() => ctx.keys?.get_api_secret?.()),
				clientId: await storedValue(() => ctx.keys?.get_client_id?.()),
				clientSecret: await storedValue(() => ctx.keys?.get_client_secret?.()),
				sellerId: await storedValue(() => ctx.keys?.get_seller_id?.()),
			};
			// A saved account counts as a whole: a seller from the options could belong to other credentials.
			const inline = fallback && !Object.values(stored).some(Boolean);
			const account = Object.fromEntries(
				(Object.keys(stored) as (keyof typeof stored)[]).flatMap((name) => {
					const value = inline ? options[name] : stored[name];
					return value ? [[name, value]] : [];
				}),
			);
			if (Object.values(account).some((value) => /[^!-~]/.test(value)))
				throw new AuthMissingError('ablefy', 'api_key');
			const { key, secret, clientId, clientSecret } = account;
			// Either pair signs in by itself.
			if (!(key && secret) && !(clientId && clientSecret))
				throw new AuthMissingError(
					'ablefy',
					key ? 'api_secret' : clientId ? 'client_secret' : 'api_key',
				);
			return JSON.stringify(account);
		},
	};
}
