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
import { resolveApiKey } from './client';
import {
	sevenioEndpointMeta,
	sevenioEndpointSchemas,
	sevenioEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SevenIoSchema } from './schema';
import {
	authenticatedHooks,
	matchWebhook,
	sevenioWebhookSchemas,
	sevenioWebhooks,
	webhookContract,
} from './webhooks';

export const sevenioAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type SevenIoPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookHooks?: SevenIoPlugin<SevenIoPluginOptions>['webhookHooks'];
	hooks?: SevenIoPlugin<SevenIoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sevenioEndpoints>;
};

export type SevenIoContext = CorsairPluginContext<
	typeof SevenIoSchema,
	SevenIoPluginOptions,
	undefined,
	typeof sevenioAuthConfig
>;
export type SevenIoBoundEndpoints = BindEndpoints<typeof sevenioEndpoints>;

export type SevenIoPlugin<T extends SevenIoPluginOptions> = CorsairPlugin<
	'sevenio',
	typeof SevenIoSchema,
	typeof sevenioEndpoints,
	typeof sevenioWebhooks,
	T,
	'api_key',
	typeof sevenioAuthConfig
>;

export { sevenioEndpointSchemas };

export function sevenio<const T extends SevenIoPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: SevenIoPluginOptions & T = {} as SevenIoPluginOptions & T,
): SevenIoPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const tokenUrl = 'https://oauth.seven.io/token';
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sevenio',
		authConfig: sevenioAuthConfig,
		oauthConfig: {
			providerName: 'seven.io',
			authUrl: 'https://oauth.seven.io/authorize',
			tokenUrl,
			scopes: [],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'basic',
		},
		schema: SevenIoSchema,
		options,
		hooks: options.hooks,
		endpoints: sevenioEndpoints,
		webhooks: sevenioWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: sevenioWebhookSchemas,
		endpointMeta: sevenioEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof sevenioEndpoints
		>,
		endpointSchemas: sevenioEndpointSchemas,
		pluginWebhookMatcher: matchWebhook,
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
			ctx: KeyBuilderContext<SevenIoPluginOptions, typeof sevenioAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('sevenio', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (options.authType === 'oauth_2' && ctx.authType !== 'oauth_2')
				throw new AuthMissingError('sevenio', 'oauth_2');
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('sevenio', 'oauth_2');
				const access = await getOAuthAccessToken(ctx, {
					plugin: 'sevenio',
					tokenUrl,
					tokenAuthMethod: 'basic',
				});

				// Core retries reads with the return value of _refreshAuth as the entire key.
				const encode = (access: string) => JSON.stringify({ access });
				const refreshable: typeof ctx & {
					_refreshAuth?: () => Promise<string>;
				} = ctx;
				const refresh = refreshable._refreshAuth;
				if (refresh)
					refreshable._refreshAuth = async () => encode(await refresh());
				return encode(access);
			}

			return JSON.stringify({ apiKey: await resolveApiKey(ctx, options.key) });
		},
	};
}

export {
	sevenioEndpointInputSchemas,
	sevenioEndpointOutputSchemas,
} from './endpoints/types';
