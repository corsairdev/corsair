import type {
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { UnsplashSchema } from './schema';

const authConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends UnsplashOptions> = CorsairPlugin<
	'unsplash',
	typeof UnsplashSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;
export type UnsplashOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Application access key for the default tenant. */
	key?: string;
	/** Scopes for your own OAuth application. Hub sets the managed scopes. */
	scopes?: readonly string[];
	/**
	 * Your Unsplash application's name, sent as utm_source on the links in each
	 * photo's `credit`. Unsplash requires it. Managed sign-in uses Corsair's.
	 */
	appName?: string;
	hooks?: Plugin<UnsplashOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type UnsplashContext = CorsairPluginContext<
	typeof UnsplashSchema,
	UnsplashOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<UnsplashOptions, typeof authConfig> & {
	_refreshAuth?: () => Promise<string>;
};
export { UnsplashSchema, endpointSchemas as unsplashEndpointSchemas };
export type {
	UnsplashEndpointInputs,
	UnsplashEndpointOutputs,
	UnsplashOperationId,
} from './endpoints/types';

const scopes = [
	'public',
	'read_user',
	'write_user',
	'read_photos',
	'write_photos',
	'read_collections',
	'write_collections',
] as const;
async function getKey(resolver: () => Promise<string | null | undefined>) {
	try {
		return await resolver();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}
export function unsplash<const T extends UnsplashOptions>(
	incoming: UnsplashOptions & T = {} as UnsplashOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'unsplash',
		schema: UnsplashSchema,
		options,
		hooks: options.hooks,
		authConfig,
		oauthConfig: {
			providerName: 'Unsplash',
			authUrl: 'https://unsplash.com/oauth/authorize',
			tokenUrl: 'https://unsplash.com/oauth/token',
			tokenAuthMethod: 'body',
			pkce: true,
			scopes: [
				...(options.authType === 'managed'
					? scopes
					: (options.scopes ?? scopes)),
			],
		},
		endpoints,
		endpointMeta,
		endpointSchemas,
		webhooks: {},
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([field]) => !Object.hasOwn(custom, field),
				),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			if (source !== 'endpoint') return '';
			// Core omits the key manager when no database is configured.
			// A missing OAuth connection must never use the application key.
			if (options.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('unsplash', 'managed');
				// Unsplash returns a refresh token without an expiry. Keep the
				// pair until a 401 and never persist a synthetic expiry.
				const managed: typeof ctx = {
					...ctx,
					keys: {
						...ctx.keys,
						get_expires_at: async () => String(Number.MAX_SAFE_INTEGER),
						set_expires_at: async () => {},
					},
				};
				const token = await getKey(() =>
					resolveManagedAccessToken(managed, 'unsplash'),
				);
				if (!token) throw new AuthMissingError('unsplash', 'managed');
				// Core passes the refresh result straight to the endpoint on a 401.
				const refresh = managed._refreshAuth;
				if (refresh) ctx._refreshAuth = async () => `Bearer ${await refresh()}`;
				return `Bearer ${token}`;
			}
			if (options.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('unsplash', 'oauth_2');
				const token = await getKey(() => ctx.keys.get_access_token());
				if (!token) throw new AuthMissingError('unsplash', 'oauth_2');
				return `Bearer ${token}`;
			}
			const key =
				(ctx.authType === 'api_key'
					? await getKey(() => ctx.keys?.get_api_key())
					: undefined) ??
				(!ctx.hasExplicitAccount && (ctx.tenantId ?? 'default') === 'default'
					? options.key
					: undefined);
			if (!key) throw new AuthMissingError('unsplash', 'api_key');
			return `Client-ID ${key}`;
		},
	};
}
