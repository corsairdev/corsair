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
import { AivenSchema } from './schema';
export const aivenAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type AivenPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Aiven API key. A stored account key takes precedence. */
	key?: string;
	hooks?: AivenPlugin<AivenPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type AivenContext = CorsairPluginContext<
	typeof AivenSchema,
	AivenPluginOptions,
	undefined,
	typeof aivenAuthConfig
>;
export type AivenBoundEndpoints = BindEndpoints<typeof endpoints>;
export type AivenPlugin<T extends AivenPluginOptions> = CorsairPlugin<
	'aiven',
	typeof AivenSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof aivenAuthConfig
>;

export { endpointSchemas as aivenEndpointSchemas };
export {
	aivenEndpointInputSchemas,
	aivenEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function aiven<const T extends AivenPluginOptions>(
	incoming: AivenPluginOptions & T = {} as AivenPluginOptions & T,
): AivenPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'aiven',
		authConfig: aivenAuthConfig,
		oauthConfig: {
			providerName: 'Aiven',
			authUrl: 'https://console.aiven.io/oauth/authorize',
			tokenUrl: 'https://api.aiven.io/v1/oauth2/token',
			scopes: [
				'accounts:read',
				'accounts:write',
				'authentication:read',
				'authentication:write',
				'billing:read',
				'billing:write',
				'privatelink:read',
				'privatelink:write',
				'projects:read',
				'projects:write',
				'services:read',
				'services:write',
				'static_ips:read',
				'static_ips:write',
				'user:read',
			],
			tokenAuthMethod: 'body',
			pkce: true,
			requiresRegisteredRedirect: true,
		},
		schema: AivenSchema,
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
			ctx: KeyBuilderContext<AivenPluginOptions, typeof aivenAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';

			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('aiven', 'managed');
				return resolveManagedAccessToken(ctx, 'aiven');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('aiven', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'aiven',
					tokenUrl: 'https://api.aiven.io/v1/oauth2/token',
					tokenAuthMethod: 'body',
				});
			}
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('aiven', 'api_key');
			return key;
		},
	};
}
