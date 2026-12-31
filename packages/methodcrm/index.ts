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

import { KEY } from './client';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { MethodcrmSchema } from './schema';
export const methodcrmAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://auth.method.me/connect/token';
const defaultAuthType = 'api_key' as const;
export type MethodcrmPluginOptions = {
	key?: string;
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;

	hooks?: MethodcrmPlugin<MethodcrmPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type MethodcrmContext = CorsairPluginContext<
	typeof MethodcrmSchema,
	MethodcrmPluginOptions,
	undefined,
	typeof methodcrmAuthConfig
>;
export type MethodcrmBoundEndpoints = BindEndpoints<typeof endpoints>;

export type MethodcrmPlugin<T extends MethodcrmPluginOptions> = CorsairPlugin<
	'methodcrm',
	typeof MethodcrmSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof methodcrmAuthConfig
>;

export { endpointSchemas as methodcrmEndpointSchemas };

export function methodcrm<const T extends MethodcrmPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: MethodcrmPluginOptions & T = {} as MethodcrmPluginOptions & T,
): MethodcrmPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'methodcrm',
		authConfig: methodcrmAuthConfig,
		oauthConfig: {
			providerName: 'Method CRM',
			authUrl: 'https://auth.method.me/connect/authorize',
			tokenUrl: 'https://auth.method.me/connect/token',
			scopes: ['openid', 'profile', 'email', 'api', 'offline_access'],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: MethodcrmSchema,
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
			ctx: KeyBuilderContext<
				MethodcrmPluginOptions,
				typeof methodcrmAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('methodcrm', 'managed');
				return resolveManagedAccessToken(ctx, 'methodcrm');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('methodcrm', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'methodcrm',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			// Without a database there is no stored auth type, only the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('methodcrm', 'api_key');
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			const value =
				saved ??
				(ctx.tenantId === 'default' && ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!value || /[^!-~]/.test(value))
				throw new AuthMissingError('methodcrm', 'api_key');
			// A key and a token go out in different ways, so the key gets a mark.
			return KEY + value;
		},
	};
}
