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
import { TeableSchema } from './schema';
export const teableAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://app.teable.ai/api/oauth/access_token';
const defaultAuthType = 'oauth_2' as const;
export type TeablePluginOptions = {
	key?: string;
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;

	hooks?: TeablePlugin<TeablePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TeableContext = CorsairPluginContext<
	typeof TeableSchema,
	TeablePluginOptions,
	undefined,
	typeof teableAuthConfig
>;
export type TeableBoundEndpoints = BindEndpoints<typeof endpoints>;

export type TeablePlugin<T extends TeablePluginOptions> = CorsairPlugin<
	'teable',
	typeof TeableSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof teableAuthConfig
>;

export { endpointSchemas as teableEndpointSchemas };

export function teable<const T extends TeablePluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: TeablePluginOptions & T = {} as TeablePluginOptions & T,
): TeablePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'teable',
		authConfig: teableAuthConfig,
		oauthConfig: {
			providerName: 'Teable',
			authUrl: 'https://app.teable.ai/api/oauth/authorize',
			tokenUrl: 'https://app.teable.ai/api/oauth/access_token',
			scopes: [
				'base|create',
				'base|delete',
				'base|read',
				'base|read_all',
				'base|update',
				'table|create',
				'table|delete',
				'table|read',
				'table|update',
				'table|trash_read',
				'table|trash_update',
				'view|create',
				'view|delete',
				'view|read',
				'view|update',
				'field|create',
				'field|delete',
				'field|read',
				'field|update',
				'record|comment',
				'record|create',
				'record|delete',
				'record|read',
				'record|update',
				'automation|delete',
				'automation|read',
				'automation|update',
				'routine|read',
				'routine|update',
				'user|email_read',
				'user|notifications_send',
			],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: TeableSchema,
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
			ctx: KeyBuilderContext<TeablePluginOptions, typeof teableAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('teable', 'managed');
				return resolveManagedAccessToken(ctx, 'teable');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('teable', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'teable',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			// Without a database there is no stored auth type, only the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('teable', 'api_key');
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
				throw new AuthMissingError('teable', 'api_key');
			return value;
		},
	};
}
