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
import { WiseagentSchema } from './schema';
export const wiseagentAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://sync.wiseagent.com/WiseAuth/token';
const defaultAuthType = 'oauth_2' as const;
export type WiseagentPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	hooks?: WiseagentPlugin<WiseagentPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type WiseagentContext = CorsairPluginContext<
	typeof WiseagentSchema,
	WiseagentPluginOptions,
	undefined,
	typeof wiseagentAuthConfig
>;
export type WiseagentBoundEndpoints = BindEndpoints<typeof endpoints>;

export type WiseagentPlugin<T extends WiseagentPluginOptions> = CorsairPlugin<
	'wiseagent',
	typeof WiseagentSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof wiseagentAuthConfig
>;

export { endpointSchemas as wiseagentEndpointSchemas };

export function wiseagent<const T extends WiseagentPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: WiseagentPluginOptions & T = {} as WiseagentPluginOptions & T,
): WiseagentPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'wiseagent',
		authConfig: wiseagentAuthConfig,
		oauthConfig: {
			providerName: 'Wise Agent',
			authUrl: 'https://sync.wiseagent.com/WiseAuth/auth',
			tokenUrl: 'https://sync.wiseagent.com/WiseAuth/token',
			scopes: [
				'profile',
				'team',
				'marketing',
				'contacts',
				'properties',
				'calendar',
			],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: WiseagentSchema,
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
				WiseagentPluginOptions,
				typeof wiseagentAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('wiseagent', 'managed');
				return resolveManagedAccessToken(ctx, 'wiseagent');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('wiseagent', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'wiseagent',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			throw new AuthMissingError('wiseagent', 'oauth_2');
		},
	};
}
