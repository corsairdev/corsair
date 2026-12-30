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
import { FairingSchema } from './schema';

const authConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends FairingOptions> = CorsairPlugin<
	'fairing',
	typeof FairingSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;

export type FairingOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Merchant secret token for the default tenant. */
	key?: string;
	/** Fairing-approved OAuth scopes. Defaults to responses:read. */
	scopes?: readonly ('responses:read' | 'sources:write')[];
	hooks?: Plugin<FairingOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type FairingContext = CorsairPluginContext<
	typeof FairingSchema,
	FairingOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<FairingOptions, typeof authConfig>;

const tokenUrl = 'https://app.fairing.co/oauth/api/token';
export { FairingSchema, endpointSchemas as fairingEndpointSchemas };
export type {
	FairingEndpointInputs,
	FairingEndpointOutputs,
	FairingOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function fairing<const T extends FairingOptions>(
	incoming: FairingOptions & T = {} as FairingOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'fairing',
		options,
		schema: FairingSchema,
		authConfig,
		hooks: options.hooks,
		endpoints,
		endpointSchemas,
		endpointMeta,
		webhooks: {},
		pluginWebhookMatcher: () => false,
		oauthConfig: {
			providerName: 'Fairing',
			authUrl: 'https://app.fairing.co/oauth/api/authorize',
			tokenUrl,
			tokenAuthMethod: 'basic',
			pkce: true,
			scopes: [...(options.scopes ?? ['responses:read'])],
		},
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(custom, name),
				),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('fairing', 'oauth_2');
				const access = await getOAuthAccessToken(ctx, {
					plugin: 'fairing',
					tokenUrl,
					tokenAuthMethod: 'basic',
				});
				const refreshContext = ctx as typeof ctx & {
					_refreshAuth?: () => Promise<string>;
				};
				const refresh = refreshContext._refreshAuth;
				if (refresh)
					refreshContext._refreshAuth = async () => `Bearer ${await refresh()}`;
				return `Bearer ${access}`;
			}
			const stored = await readStored(() => ctx.keys?.get_api_key());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('fairing', 'api_key');
			return key;
		},
	};
}
