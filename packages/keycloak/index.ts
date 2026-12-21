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
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';

import { errorHandlers } from './error-handlers';
import { KeycloakSchema } from './schema';

export const keycloakAuthConfig = {
	api_key: { account: ['client_id', 'realm', 'base_url'] },
} as const satisfies PluginAuthConfig;

export type KeycloakPluginOptions = {
	authType?: PickAuth<'api_key'>;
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
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'keycloak',
		authConfig: keycloakAuthConfig,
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
