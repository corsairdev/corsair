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
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { UnsplashSchema } from './schema';

const authConfig = {
	api_key: {},
	oauth_2: {},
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
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Application access key for the default tenant. */
	key?: string;
	scopes?: readonly string[];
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
type KeyContext = KeyBuilderContext<UnsplashOptions, typeof authConfig>;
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
				// Unsplash access tokens have no expiry or refresh token.
				const token = await getKey(() => ctx.keys?.get_access_token());
				if (!token) throw new AuthMissingError('unsplash', 'oauth_2');
				return `Bearer ${token}`;
			}
			const key =
				(await getKey(() => ctx.keys?.get_api_key())) ??
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('unsplash', 'api_key');
			return `Client-ID ${key}`;
		},
	};
}
