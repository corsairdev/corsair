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
import { InstapaperSchema } from './schema';
export const instapaperAuthConfig = {
	api_key: { account: ['instaparser_api_key'] as const },
	oauth_2: { account: ['instaparser_api_key'] as const },
	managed: { account: ['instaparser_api_key'] as const },
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://www.instapaper.com/oauth2/token';
const defaultAuthType = 'api_key' as const;
export type InstapaperPluginOptions = {
	/** An access token for your own account, from your app's page. */
	key?: string;
	/** Your Instaparser key, for article text through someone else's app. */
	instaparserApiKey?: string;
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;

	hooks?: InstapaperPlugin<InstapaperPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type InstapaperContext = CorsairPluginContext<
	typeof InstapaperSchema,
	InstapaperPluginOptions,
	undefined,
	typeof instapaperAuthConfig
>;
export type InstapaperBoundEndpoints = BindEndpoints<typeof endpoints>;

export type InstapaperPlugin<T extends InstapaperPluginOptions> = CorsairPlugin<
	'instapaper',
	typeof InstapaperSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof instapaperAuthConfig
>;

export { endpointSchemas as instapaperEndpointSchemas };

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function instapaper<const T extends InstapaperPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: InstapaperPluginOptions & T = {} as InstapaperPluginOptions & T,
): InstapaperPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'instapaper',
		authConfig: instapaperAuthConfig,
		oauthConfig: {
			providerName: 'Instapaper',
			authUrl: 'https://www.instapaper.com/oauth2/authorize',
			tokenUrl: 'https://www.instapaper.com/oauth2/token',
			scopes: [],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: InstapaperSchema,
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
				InstapaperPluginOptions,
				typeof instapaperAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const parserKey =
				(await stored(() => ctx.keys?.get_instaparser_api_key?.())) ??
				(fallback ? options.instaparserApiKey : undefined);
			const pack = (key: string) => JSON.stringify({ key, parserKey });
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('instapaper', 'managed');
				const token = await resolveManagedAccessToken(ctx, 'instapaper');
				return pack(token);
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('instapaper', 'oauth_2');
				// Instapaper's tokens don't expire and have no refresh token.
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'instapaper',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
				return pack(token);
			}
			// Without a database there is no stored auth type, only the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('instapaper', 'api_key');
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('instapaper', 'api_key');
			return pack(key);
		},
	};
}
