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
import { TeamupSchema } from './schema';
export const teamupAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://goteamup.com/api/v2/auth/refresh_access_token';
const defaultAuthType = 'oauth_2' as const;
export type TeamupPluginOptions = {
	key?: string;
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;

	hooks?: TeamupPlugin<TeamupPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TeamupContext = CorsairPluginContext<
	typeof TeamupSchema,
	TeamupPluginOptions,
	undefined,
	typeof teamupAuthConfig
>;
export type TeamupBoundEndpoints = BindEndpoints<typeof endpoints>;

export type TeamupPlugin<T extends TeamupPluginOptions> = CorsairPlugin<
	'teamup',
	typeof TeamupSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof teamupAuthConfig
>;

export { endpointSchemas as teamupEndpointSchemas };

export function teamup<const T extends TeamupPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: TeamupPluginOptions & T = {} as TeamupPluginOptions & T,
): TeamupPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'teamup',
		authConfig: teamupAuthConfig,
		oauthConfig: {
			providerName: 'TeamUp',
			authUrl: 'https://goteamup.com/api/v2/auth/oauth/authorize',
			tokenUrl: 'https://goteamup.com/api/v2/auth/oauth/token',
			scopes: ['read_write'],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
			pkce: true,
		},
		schema: TeamupSchema,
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
			ctx: KeyBuilderContext<TeamupPluginOptions, typeof teamupAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('teamup', 'managed');
				return resolveManagedAccessToken(ctx, 'teamup');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('teamup', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'teamup',
					tokenUrl,
					tokenAuthMethod: 'body',
					// Renewal has its own address and takes JSON.
					bodyFormat: 'json',
				});
			}
			// Without a database there is no stored auth type, only the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('teamup', 'api_key');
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
				throw new AuthMissingError('teamup', 'api_key');
			return value;
		},
	};
}
