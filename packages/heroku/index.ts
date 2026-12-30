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
import { HerokuSchema } from './schema';
import type { DeliveryHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const herokuAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type HerokuPluginOptions = {
	/**
	 * `api_key` (default): an account's own API key. `oauth_2`: people sign in
	 * through your own Heroku OAuth client. `managed`: they sign in through
	 * Corsair Hub, which holds the client and renews the token.
	 */
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Heroku API key. A stored account key takes precedence. `managed` ignores it. */
	key?: string;
	/** Fallback signing secret for the default tenant without an explicit account. */
	webhookSecret?: string;
	webhookHooks?: DeliveryHooks;
	hooks?: HerokuPlugin<HerokuPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type HerokuContext = CorsairPluginContext<
	typeof HerokuSchema,
	HerokuPluginOptions,
	undefined,
	typeof herokuAuthConfig
>;
export type HerokuBoundEndpoints = BindEndpoints<typeof endpoints>;
export type HerokuPlugin<T extends HerokuPluginOptions> = CorsairPlugin<
	'heroku',
	typeof HerokuSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof herokuAuthConfig
>;

export { endpointSchemas as herokuEndpointSchemas };
export {
	herokuEndpointInputSchemas,
	herokuEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
	trim = true,
) {
	try {
		const value = await get();
		return (trim ? value?.trim() : value) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function heroku<const T extends HerokuPluginOptions>(
	incoming: HerokuPluginOptions & T = {} as HerokuPluginOptions & T,
): HerokuPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'heroku',
		authConfig: herokuAuthConfig,
		oauthConfig: {
			providerName: 'Heroku',
			authUrl: 'https://id.heroku.com/oauth/authorize',
			tokenUrl: 'https://id.heroku.com/oauth/token',
			scopes: ['identity', 'write-protected'],
			tokenAuthMethod: 'body',
		},
		schema: HerokuSchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectHooks(options.webhookHooks),

		endpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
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
			ctx: KeyBuilderContext<HerokuPluginOptions, typeof herokuAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(
						() => ctx.keys?.get_webhook_signature?.(),
						false,
					)) ?? (fallback ? options.webhookSecret : undefined);
				if (!secret) throw new AuthMissingError('heroku', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			// Corsair's Heroku client issued the token. A missing connection never
			// falls back to the key option, which is someone's own account.
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('heroku', 'managed');
				const token = await storedValue(() =>
					resolveManagedAccessToken(ctx, 'heroku'),
				);
				if (!token) throw new AuthMissingError('heroku', 'managed');
				return token;
			}
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('heroku', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'heroku',
					tokenUrl: 'https://id.heroku.com/oauth/token',
					tokenAuthMethod: 'body',
				});
			}
			if (options.authType === 'oauth_2')
				throw new AuthMissingError('heroku', 'oauth_2');
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('heroku', 'api_key');
			return key;
		},
	};
}
