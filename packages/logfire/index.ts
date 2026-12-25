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
import { LogfireSchema } from './schema';
export const logfireAuthConfig = {
	api_key: { account: ['region'] as const },
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://logfire-us.pydantic.dev/api/oauth/token';
const defaultAuthType = 'oauth_2' as const;
export type LogfirePluginOptions = {
	key?: string;
	/** Only for a key that doesn't name its region, as pylf_v1_eu_… does. The default is us. */
	region?: 'us' | 'eu';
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
				return getOAuthAccessToken(ctx, {
					plugin: 'logfire',
					tokenUrl,
					tokenAuthMethod: 'basic',
				});
			}
			// Without a database there is no stored auth type, only the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('logfire', 'api_key');
			let saved: string | null | undefined;
			let area: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
				area = await ctx.keys?.get_region?.();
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
			// A key names its region, so the two can't come apart: pylf_v1_eu_…. The region that
			// is saved beside the key, or stands beside it in the options, is for one that doesn't.
			const region = (
				/^pylf_v\d+_(us|eu)_/.exec(value)?.[1] ??
				((saved ? area : options.region) || 'us')
			)
				.trim()
				.toLowerCase();
			if (region !== 'us' && region !== 'eu')
				throw new Error('The Logfire region has to be us or eu.');
			return region === 'eu' ? 'eu:' + value : value;
		},
	};
}
