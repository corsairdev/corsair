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
import { OpenstreetmapSchema } from './schema';
export const openstreetmapAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://www.openstreetmap.org/oauth2/token';
// Reading the map needs no sign-in, so nothing has to be set.
const defaultAuthType = 'api_key' as const;
export type OpenstreetmapPluginOptions = {
	/** An access token, only for edits and for what is yours. */
	key?: string;
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;

	hooks?: OpenstreetmapPlugin<OpenstreetmapPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type OpenstreetmapContext = CorsairPluginContext<
	typeof OpenstreetmapSchema,
	OpenstreetmapPluginOptions,
	undefined,
	typeof openstreetmapAuthConfig
>;
export type OpenstreetmapBoundEndpoints = BindEndpoints<typeof endpoints>;

export type OpenstreetmapPlugin<T extends OpenstreetmapPluginOptions> =
	CorsairPlugin<
		'openstreetmap',
		typeof OpenstreetmapSchema,
		typeof endpoints,
		{},
		T,
		typeof defaultAuthType,
		typeof openstreetmapAuthConfig
	>;

export { endpointSchemas as openstreetmapEndpointSchemas };

export function openstreetmap<const T extends OpenstreetmapPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: OpenstreetmapPluginOptions & T = {} as OpenstreetmapPluginOptions &
		T,
): OpenstreetmapPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'openstreetmap',
		authConfig: openstreetmapAuthConfig,
		oauthConfig: {
			providerName: 'OpenStreetMap',
			authUrl: 'https://www.openstreetmap.org/oauth2/authorize',
			tokenUrl: 'https://www.openstreetmap.org/oauth2/token',
			scopes: [
				'read_prefs',
				'write_api',
				'write_notes',
				'read_gpx',
				'write_gpx',
			],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: OpenstreetmapSchema,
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
				OpenstreetmapPluginOptions,
				typeof openstreetmapAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('openstreetmap', 'managed');
				return resolveManagedAccessToken(ctx, 'openstreetmap');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('openstreetmap', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'openstreetmap',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			// Without a database there is no stored auth type, only the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('openstreetmap', 'api_key');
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
			// The client asks for one where a call needs it.
			if (value == null) return '';
			if (!value || /[^!-~]/.test(value))
				throw new AuthMissingError('openstreetmap', 'api_key');
			return value;
		},
	};
}
