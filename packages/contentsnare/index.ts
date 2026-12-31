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
import { ContentsnareSchema } from './schema';
export const contentsnareAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://api.contentsnare.com/oauth/token';
const defaultAuthType = 'oauth_2' as const;
export type ContentsnarePluginOptions = {
	key?: string;
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;

	hooks?: ContentsnarePlugin<ContentsnarePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ContentsnareContext = CorsairPluginContext<
	typeof ContentsnareSchema,
	ContentsnarePluginOptions,
	undefined,
	typeof contentsnareAuthConfig
>;
export type ContentsnareBoundEndpoints = BindEndpoints<typeof endpoints>;

export type ContentsnarePlugin<T extends ContentsnarePluginOptions> =
	CorsairPlugin<
		'contentsnare',
		typeof ContentsnareSchema,
		typeof endpoints,
		{},
		T,
		typeof defaultAuthType,
		typeof contentsnareAuthConfig
	>;

export { endpointSchemas as contentsnareEndpointSchemas };

export function contentsnare<const T extends ContentsnarePluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: ContentsnarePluginOptions & T = {} as ContentsnarePluginOptions & T,
): ContentsnarePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'contentsnare',
		authConfig: contentsnareAuthConfig,
		oauthConfig: {
			providerName: 'Content Snare',
			authUrl: 'https://api.contentsnare.com/oauth/authorization',
			tokenUrl: 'https://api.contentsnare.com/oauth/token',
			scopes: [
				'read_clients',
				'write_clients',
				'read_team_members',
				'write_team_members',
				'read_requests',
				'write_requests',
				'review_requests',
				'read_templates',
				'administration',
			],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: ContentsnareSchema,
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
				ContentsnarePluginOptions,
				typeof contentsnareAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('contentsnare', 'managed');
				return resolveManagedAccessToken(ctx, 'contentsnare');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('contentsnare', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'contentsnare',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			// Without a database there is no stored auth type, only the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('contentsnare', 'api_key');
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
				throw new AuthMissingError('contentsnare', 'api_key');
			return value;
		},
	};
}
