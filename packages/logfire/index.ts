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

import { READER } from './client';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { LogfireSchema } from './schema';
export const logfireAuthConfig = {
	api_key: { account: ['region', 'read_token'] as const },
	oauth_2: { account: ['read_token'] as const },
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://logfire-us.pydantic.dev/api/oauth/token';
const defaultAuthType = 'oauth_2' as const;
export type LogfirePluginOptions = {
	key?: string;
	/** Only for a key that doesn't name its region, as pylf_v1_eu_… does. The default is us. */
	region?: 'us' | 'eu';
	/** A read token of one project. Only query.run uses it, in place of the key. */
	readToken?: string;
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;

	hooks?: LogfirePlugin<LogfirePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type LogfireContext = CorsairPluginContext<
	typeof LogfireSchema,
	LogfirePluginOptions,
	undefined,
	typeof logfireAuthConfig
>;
export type LogfireBoundEndpoints = BindEndpoints<typeof endpoints>;

export type LogfirePlugin<T extends LogfirePluginOptions> = CorsairPlugin<
	'logfire',
	typeof LogfireSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof logfireAuthConfig
>;

export { endpointSchemas as logfireEndpointSchemas };

// A key names its region, so the two can't come apart: pylf_v1_eu_…. The region that is
// saved or set beside it is for a key that doesn't.
function placed(key: string, beside?: string | null) {
	const region =
		/^pylf_v\d+_([a-z]+)_/.exec(key)?.[1] ??
		(beside || 'us').trim().toLowerCase();
	if (region !== 'us' && region !== 'eu')
		throw new Error('The Logfire region has to be us or eu.');
	return region === 'eu' ? 'eu:' + key : key;
}
function withReader(main: string, reader?: string | null) {
	if (!reader) return main;
	if (/[^!-~]/.test(reader))
		throw new AuthMissingError('logfire', 'read_token');
	return main + READER + placed(reader, main.startsWith('eu:') ? 'eu' : 'us');
}

export function logfire<const T extends LogfirePluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: LogfirePluginOptions & T = {} as LogfirePluginOptions & T,
): LogfirePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'logfire',
		authConfig: logfireAuthConfig,
		oauthConfig: {
			providerName: 'Pydantic Logfire',
			authUrl: 'https://logfire-us.pydantic.dev/api/oauth/authorize',
			tokenUrl: 'https://logfire-us.pydantic.dev/api/oauth/token',
			scopes: [
				'organization:create_project',
				'organization:read',
				'organization:read_channel',
				'organization:read_invitation',
				'organization:read_member',
				'organization:write_channel',
				'organization:write_invitation',
				'organization:write_member',
				'project:read',
				'project:read_alert',
				'project:read_dashboard',
				'project:read_otlp',
				'project:read_token',
				'project:read_variables',
				'project:write',
				'project:write_alert',
				'project:write_dashboard',
				'project:write_token',
				'project:write_variables',
			],
			pkce: true,
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'basic',
		},
		schema: LogfireSchema,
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
			ctx: KeyBuilderContext<LogfirePluginOptions, typeof logfireAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('logfire', 'managed');
				return resolveManagedAccessToken(ctx, 'logfire');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('logfire', 'oauth_2');
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'logfire',
					tokenUrl,
					tokenAuthMethod: 'basic',
				});
				const reader = await ctx.keys.get_read_token?.();
				// Core sends a refused read again with what this returns. Without the read
				// token a query would go to the project of the sign-in instead.
				const target = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = target._refreshAuth;
				if (renew)
					target._refreshAuth = async () => withReader(await renew(), reader);
				return withReader(token, reader);
			}
			// Without a database there is no stored auth type, only the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('logfire', 'api_key');
			let saved: string | null | undefined;
			let area: string | null | undefined;
			let reader: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
				area = await ctx.keys?.get_region?.();
				reader = await ctx.keys?.get_read_token?.();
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
				throw new AuthMissingError('logfire', 'api_key');
			// The saved region and read token go with the saved key, the options with their own.
			const main = placed(value, saved ? area : options.region);
			return withReader(main, saved ? reader : options.readToken);
		},
	};
}
