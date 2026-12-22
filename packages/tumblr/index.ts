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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { TumblrSchema } from './schema';

const authConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends TumblrOptions> = CorsairPlugin<
	'tumblr',
	typeof TumblrSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;
export type TumblrOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** OAuth consumer key for the default tenant. */
	key?: string;
	/** Scopes for your own OAuth application. Hub sets the managed scopes. */
	scopes?: readonly string[];
	hooks?: Plugin<TumblrOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type TumblrContext = CorsairPluginContext<
	typeof TumblrSchema,
	TumblrOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<TumblrOptions, typeof authConfig> & {
	_refreshAuth?: () => Promise<string>;
};
export { TumblrSchema, endpointSchemas as tumblrEndpointSchemas };
export type {
	TumblrEndpointInputs,
	TumblrEndpointOutputs,
	TumblrOperationId,
} from './endpoints/types';

const scopes = ['basic', 'write', 'offline_access'] as const;
const tokenUrl = 'https://api.tumblr.com/v2/oauth2/token';
async function getKey(resolver: () => Promise<string | null | undefined>) {
	try {
		return await resolver();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}
// Core hands a renewed token straight to the retried request, which needs the scheme.
function bearerOnRetry(ctx: KeyContext) {
	const renew = ctx._refreshAuth;
	if (renew) ctx._refreshAuth = async () => `Bearer ${await renew()}`;
}
export function tumblr<const T extends TumblrOptions>(
	incoming: TumblrOptions & T = {} as TumblrOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'tumblr',
		schema: TumblrSchema,
		options,
		hooks: options.hooks,
		authConfig,
		oauthConfig: {
			providerName: 'Tumblr',
			authUrl: 'https://www.tumblr.com/oauth2/authorize',
			tokenUrl,
			tokenAuthMethod: 'body',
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
			// Corsair's Tumblr app issued the token. Core omits the key manager
			// without a database, and a missing connection never falls back to
			// the consumer key.
			if (options.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('tumblr', 'managed');
				const token = await getKey(() =>
					resolveManagedAccessToken(ctx, 'tumblr'),
				);
				if (!token) throw new AuthMissingError('tumblr', 'managed');
				bearerOnRetry(ctx);
				return `Bearer ${token}`;
			}
			if (ctx.authType === 'oauth_2') {
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'tumblr',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
				bearerOnRetry(ctx);
				return `Bearer ${token}`;
			}
			// Core leaves ctx.authType unset without a database, which would
			// otherwise send the consumer key for an account call.
			if (options.authType === 'oauth_2')
				throw new AuthMissingError('tumblr', 'oauth_2');
			const key =
				(ctx.authType === 'api_key'
					? await getKey(() => ctx.keys?.get_api_key())
					: undefined) ??
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('tumblr', 'api_key');
			return `Client-ID ${key}`;
		},
	};
}
