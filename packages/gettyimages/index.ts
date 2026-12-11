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
import { authUrl, tokenCache, tokenUrl } from './auth';
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { GettyImagesSchema } from './schema';

const authConfig = {
	api_key: { account: ['api_secret'] },
	oauth_2: {},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends GettyImagesOptions> = CorsairPlugin<
	'gettyimages',
	typeof GettyImagesSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;
export type GettyImagesOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Getty API application key for the default tenant. */
	key?: string;
	/** Getty API application secret for the default tenant. */
	apiSecret?: string;
	hooks?: Plugin<GettyImagesOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type GettyImagesContext = CorsairPluginContext<
	typeof GettyImagesSchema,
	GettyImagesOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<GettyImagesOptions, typeof authConfig>;
export { GettyImagesSchema, endpointSchemas as gettyimagesEndpointSchemas };
export type {
	GettyImagesEndpointInputs,
	GettyImagesEndpointOutputs,
	GettyImagesOperationId,
} from './endpoints/types';

async function stored(get: () => Promise<string | null | undefined>) {
	try {
		return await get();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function gettyimages<const T extends GettyImagesOptions>(
	incoming: GettyImagesOptions & T = {} as GettyImagesOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const access = tokenCache();
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'gettyimages',
		schema: GettyImagesSchema,
		options,
		hooks: options.hooks,
		authConfig,
		oauthConfig: {
			providerName: 'Getty Images',
			authUrl,
			tokenUrl,
			tokenAuthMethod: 'body',
			pkce: true,
			scopes: [],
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
			const bind = (apiKey: string, token: string) =>
				JSON.stringify({ apiKey, token, user: ctx.authType === 'oauth_2' });
			if (ctx.authType === 'oauth_2') {
				const { client_id } = await ctx.keys.get_integration_credentials();
				if (!client_id) throw new AuthMissingError('gettyimages', 'oauth_2');
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'gettyimages',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
				const refreshable = ctx as KeyContext & {
					_refreshAuth?: () => Promise<string>;
				};
				const refresh = refreshable._refreshAuth;
				if (refresh)
					refreshable._refreshAuth = async () =>
						bind(client_id, await refresh());
				return bind(client_id, token);
			}
			const tenant = ctx.tenantId ?? 'default';
			const local = !ctx.keys && tenant === 'default' ? options : undefined;
			const [savedKey, savedSecret] = await Promise.all([
				stored(() => ctx.keys?.get_api_key()),
				stored(() => ctx.keys?.get_api_secret()),
			]);
			const key = savedKey ?? local?.key;
			const secret =
				savedSecret ??
				(savedKey && savedKey !== local?.key ? undefined : local?.apiSecret);
			if (!key || !secret) throw new AuthMissingError('gettyimages', 'api_key');
			return bind(key, await access(tenant, key, secret));
		},
	};
}
