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
import { server } from './client';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';

import { errorHandlers } from './error-handlers';
import { KeycloakSchema } from './schema';

export const keycloakAuthConfig = {
	oauth_2: {},
	api_key: { account: ['client_id', 'realm', 'base_url'] },
} as const satisfies PluginAuthConfig;

export type KeycloakPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	clientId?: string;
	realm?: string;
	baseUrl?: string;
	hooks?: KeycloakPlugin<KeycloakPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type KeycloakContext = CorsairPluginContext<
	typeof KeycloakSchema,
	KeycloakPluginOptions,
	undefined,
	typeof keycloakAuthConfig
>;
export type KeycloakBoundEndpoints = BindEndpoints<typeof endpoints>;
export type KeycloakPlugin<T extends KeycloakPluginOptions> = CorsairPlugin<
	'keycloak',
	typeof KeycloakSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof keycloakAuthConfig
>;

export { endpointSchemas as keycloakEndpointSchemas };
export {
	keycloakEndpointInputSchemas,
	keycloakEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function keycloak<const T extends KeycloakPluginOptions>(
	incoming: KeycloakPluginOptions & T = {} as KeycloakPluginOptions & T,
): KeycloakPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const issuer =
		options.authType === 'oauth_2' ? identityProvider(options) : undefined;
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'keycloak',
		authConfig: keycloakAuthConfig,
		...(issuer
			? {
					oauthConfig: {
						providerName: 'keycloak',
						authUrl: issuer.endpoint + '/auth',
						tokenUrl: issuer.endpoint + '/token',
						scopes: ['openid'],
						tokenAuthMethod: 'body' as const,
						pkce: true,
					},
				}
			: {}),
		schema: KeycloakSchema,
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
			ctx: KeyBuilderContext<KeycloakPluginOptions, typeof keycloakAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			if (issuer || ctx.authType === 'oauth_2') {
				if (!issuer || ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('keycloak', 'oauth_2');
				const access = await getOAuthAccessToken(ctx, {
					plugin: 'keycloak',
					tokenUrl: issuer.endpoint + '/token',
					tokenAuthMethod: 'body',
				});
				const encode = (key: string) =>
					JSON.stringify({
						key,
						oauth: true,
						realm: issuer.realm,
						baseUrl: issuer.baseUrl,
					});
				const context = ctx as typeof ctx & {
					_refreshAuth?: () => Promise<string>;
				};
				const refresh = context._refreshAuth;
				if (refresh) context._refreshAuth = async () => encode(await refresh());
				return encode(access);
			}
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[\r\n]/.test(key))
				throw new AuthMissingError('keycloak', 'api_key');
			const clientId =
				(await storedValue(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId?.trim() : undefined);
			if (!clientId || /[\r\n]/.test(clientId))
				throw new AuthMissingError('keycloak', 'client_id');
			const realm =
				(await storedValue(() => ctx.keys?.get_realm?.())) ??
				(fallback ? options.realm?.trim() : undefined);
			if (!realm || /[\r\n]/.test(realm))
				throw new AuthMissingError('keycloak', 'realm');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl?.trim() : undefined);
			if (!baseUrl || /[\r\n]/.test(baseUrl))
				throw new AuthMissingError('keycloak', 'base_url');
			const scope = ctx.tenantId;
			return JSON.stringify({ scope, key, clientId, realm, baseUrl });
		},
	};
}
function identityProvider(options: KeycloakPluginOptions) {
	if (
		!options.baseUrl ||
		!options.realm ||
		/[\\/\u0000-\u001f\u007f]/.test(options.realm) ||
		['.', '..'].includes(options.realm)
	)
		throw new Error('Keycloak OAuth requires a server URL and realm');
	const baseUrl = server(options.baseUrl);
	return {
		baseUrl,
		realm: options.realm,
		endpoint:
			baseUrl +
			'/realms/' +
			encodeURIComponent(options.realm) +
			'/protocol/openid-connect',
	};
}
