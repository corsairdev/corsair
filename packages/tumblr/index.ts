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
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { TumblrSchema } from './schema';

const authConfig = {
	api_key: {},
	oauth_2: {},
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
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** OAuth consumer key for the default tenant. */
	key?: string;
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
type KeyContext = KeyBuilderContext<TumblrOptions, typeof authConfig>;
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
			scopes: [...(options.scopes ?? scopes)],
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
			if (ctx.authType === 'oauth_2') {
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'tumblr',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
				const refreshable = ctx as KeyContext & {
					_refreshAuth?: () => Promise<string>;
				};
				const renew = refreshable._refreshAuth;
				if (renew)
					refreshable._refreshAuth = async () => `Bearer ${await renew()}`;
				return `Bearer ${token}`;
			}
			const key =
				(await getKey(() => ctx.keys?.get_api_key())) ??
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('tumblr', 'api_key');
			return `Client-ID ${key}`;
		},
	};
}
