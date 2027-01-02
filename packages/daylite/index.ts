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
import { DayliteSchema } from './schema';
import { createPersonalTokens, endOf, stillGood, stored } from './tokens';
export const dayliteAuthConfig = {
	// The plugin keeps the current access token in api_key and its end in expires_at.
	api_key: { account: ['refresh_token', 'expires_at'] as const },
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://www.marketcircle.com/account/oauth/token';
const defaultAuthType = 'api_key' as const;
export type DaylitePluginOptions = {
	/** A current access token. It lasts an hour: save a refresh token to have it renewed. */
	key?: string;
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;

	hooks?: DaylitePlugin<DaylitePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type DayliteContext = CorsairPluginContext<
	typeof DayliteSchema,
	DaylitePluginOptions,
	undefined,
	typeof dayliteAuthConfig
>;
export type DayliteBoundEndpoints = BindEndpoints<typeof endpoints>;

export type DaylitePlugin<T extends DaylitePluginOptions> = CorsairPlugin<
	'daylite',
	typeof DayliteSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof dayliteAuthConfig
>;

export { endpointSchemas as dayliteEndpointSchemas };

export function daylite<const T extends DaylitePluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: DaylitePluginOptions & T = {} as DaylitePluginOptions & T,
): DaylitePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const personalToken = createPersonalTokens();
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'daylite',
		authConfig: dayliteAuthConfig,
		oauthConfig: {
			providerName: 'Daylite',
			authUrl: 'https://www.marketcircle.com/account/oauth/authorize',
			tokenUrl: 'https://www.marketcircle.com/account/oauth/token',
			scopes: ['daylite:read', 'daylite:write'],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: DayliteSchema,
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
			ctx: KeyBuilderContext<DaylitePluginOptions, typeof dayliteAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('daylite', 'managed');
				return resolveManagedAccessToken(ctx, 'daylite');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('daylite', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'daylite',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			// Without a database there is no stored auth type, only the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('daylite', 'api_key');
			const { keys } = ctx;
			const renewed = await personalToken({
				read: async () => {
					const [refresh, access, end] = await Promise.all([
						stored(async () => keys?.get_refresh_token?.()),
						stored(async () => keys?.get_api_key?.()),
						stored(async () => keys?.get_expires_at?.()),
					]);
					if (refresh && /[^!-~]/.test(refresh))
						throw new AuthMissingError('daylite', 'refresh_token');
					return { refresh, access: stillGood(refresh, access, end) };
				},
				save: async (next) => {
					await keys?.set_refresh_token(next.refresh);
					try {
						await keys?.set_api_key(next.access);
						await keys?.set_expires_at(endOf(next));
					} catch {
						// The account is safe. Another process only has to renew once more.
					}
				},
			});
			const value =
				renewed ??
				(await stored(async () => keys?.get_api_key?.())) ??
				(ctx.tenantId === 'default' && ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!value || /[^!-~]/.test(value))
				throw new AuthMissingError('daylite', 'api_key');
			return value;
		},
	};
}
