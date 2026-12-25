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

import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { GocanvasSchema } from './schema';
export const gocanvasAuthConfig = {
	api_key: { account: ['client_id'] as const },
	oauth_2: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://www.gocanvas.com/api/v3/oauth/token';
const defaultAuthType = 'api_key' as const;
export type GocanvasPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** The client secret of your OAuth application. */
	key?: string;
	clientId?: string;

	hooks?: GocanvasPlugin<GocanvasPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type GocanvasContext = CorsairPluginContext<
	typeof GocanvasSchema,
	GocanvasPluginOptions,
	undefined,
	typeof gocanvasAuthConfig
>;
export type GocanvasBoundEndpoints = BindEndpoints<typeof endpoints>;

export type GocanvasPlugin<T extends GocanvasPluginOptions> = CorsairPlugin<
	'gocanvas',
	typeof GocanvasSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof gocanvasAuthConfig
>;

export { endpointSchemas as gocanvasEndpointSchemas };

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function gocanvas<const T extends GocanvasPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: GocanvasPluginOptions & T = {} as GocanvasPluginOptions & T,
): GocanvasPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'gocanvas',
		authConfig: gocanvasAuthConfig,
		oauthConfig: {
			providerName: 'GoCanvas',
			authUrl: 'https://www.gocanvas.com/api/v3/oauth/authorize',
			tokenUrl: 'https://www.gocanvas.com/api/v3/oauth/token',
			scopes: ['api'],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
			pkce: true,
		},
		schema: GocanvasSchema,
		options,
		hooks: options.hooks,
		endpoints: endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,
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
			ctx: KeyBuilderContext<GocanvasPluginOptions, typeof gocanvasAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('gocanvas', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'gocanvas',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			// Without a database there is no stored auth type, only the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('gocanvas', 'api_key');
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const secret =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!secret || /[^!-~]/.test(secret))
				throw new AuthMissingError('gocanvas', 'api_key');
			const clientId =
				(await stored(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId : undefined);
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('gocanvas', 'client_id');
			return JSON.stringify({ clientId, secret });
		},
	};
}
