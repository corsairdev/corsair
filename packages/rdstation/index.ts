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
import { RdstationSchema } from './schema';
export const rdstationAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://api.rd.services/auth/token';
const defaultAuthType = 'oauth_2' as const;
export type RdstationPluginOptions = {
	key?: string;
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;

	hooks?: RdstationPlugin<RdstationPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type RdstationContext = CorsairPluginContext<
	typeof RdstationSchema,
	RdstationPluginOptions,
	undefined,
	typeof rdstationAuthConfig
>;
export type RdstationBoundEndpoints = BindEndpoints<typeof endpoints>;

export type RdstationPlugin<T extends RdstationPluginOptions> = CorsairPlugin<
	'rdstation',
	typeof RdstationSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof rdstationAuthConfig
>;

export { endpointSchemas as rdstationEndpointSchemas };

export function rdstation<const T extends RdstationPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: RdstationPluginOptions & T = {} as RdstationPluginOptions & T,
): RdstationPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'rdstation',
		authConfig: rdstationAuthConfig,
		oauthConfig: {
			providerName: 'RD Station Marketing',
			authUrl: 'https://api.rd.services/auth/dialog',
			tokenUrl,
			scopes: [],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: RdstationSchema,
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
				RdstationPluginOptions,
				typeof rdstationAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('rdstation', 'managed');
				return resolveManagedAccessToken(ctx, 'rdstation');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('rdstation', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'rdstation',
					tokenUrl,
					tokenAuthMethod: 'body',
					// RD Station documents its token calls as JSON.
					bodyFormat: 'json',
				});
			}
			// Without a database there is no stored auth type, only the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('rdstation', 'api_key');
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
				throw new AuthMissingError('rdstation', 'api_key');
			return 'conversion ' + value;
		},
	};
}
