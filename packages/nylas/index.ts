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
	nylasEndpointMeta,
	nylasEndpointSchemas,
	nylasEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { NylasSchema } from './schema';
import {
	authenticatedHooks,
	matchWebhook,
	nylasWebhookSchemas,
	nylasWebhooks,
	webhookContract,
} from './webhooks';

export const nylasAuthConfig = {
	api_key: { account: ['region'] as const },
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type NylasPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	region?: 'us' | 'eu';
	key?: string;
	webhookHooks?: NylasPlugin<NylasPluginOptions>['webhookHooks'];
	hooks?: NylasPlugin<NylasPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof nylasEndpoints>;
};

export type NylasContext = CorsairPluginContext<
	typeof NylasSchema,
	NylasPluginOptions,
	undefined,
	typeof nylasAuthConfig
>;
export type NylasBoundEndpoints = BindEndpoints<typeof nylasEndpoints>;

export type NylasPlugin<T extends NylasPluginOptions> = CorsairPlugin<
	'nylas',
	typeof NylasSchema,
	typeof nylasEndpoints,
	typeof nylasWebhooks,
	T,
	'api_key',
	typeof nylasAuthConfig
>;

export { nylasEndpointSchemas };

export function nylas<const T extends NylasPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: NylasPluginOptions & T = {} as NylasPluginOptions & T,
): NylasPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const base =
		options.region === 'eu'
			? 'https://api.eu.nylas.com'
			: 'https://api.us.nylas.com';
	const tokenUrl = base + '/v3/connect/token';
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'nylas',
		authConfig: nylasAuthConfig,
		oauthConfig: {
			providerName: 'Nylas',
			authUrl: base + '/v3/connect/auth',
			tokenUrl,
			scopes: [],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
			authParams: { access_type: 'offline' },
		},
		schema: NylasSchema,
		options,
		hooks: options.hooks,
		endpoints: nylasEndpoints,
		webhooks: nylasWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: nylasWebhookSchemas,
		endpointMeta: nylasEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof nylasEndpoints
		>,
		endpointSchemas: nylasEndpointSchemas,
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
			ctx: KeyBuilderContext<NylasPluginOptions, typeof nylasAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('nylas', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (options.authType === 'oauth_2' && ctx.authType !== 'oauth_2')
				throw new AuthMissingError('nylas', 'oauth_2');
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('nylas', 'oauth_2');
				const access = await getOAuthAccessToken(ctx, {
					plugin: 'nylas',
					tokenUrl,
					tokenAuthMethod: 'body',
					bodyFormat: 'json',
				});

				// Core retries reads with the return value of _refreshAuth as the entire key.
				const encode = (access: string) =>
					JSON.stringify({ apiKey: access, region: options.region ?? 'us' });
				const refreshable: typeof ctx & {
					_refreshAuth?: () => Promise<string>;
				} = ctx;
				const refresh = refreshable._refreshAuth;
				if (refresh)
					refreshable._refreshAuth = async () => encode(await refresh());
				return encode(access);
			}
			const apiKey = await resolveApiKey(ctx, options.key);
			const savedRegion = await ctx.keys
				?.get_region?.()
				.catch((error: unknown) => {
					if (error instanceof Error && /no dek found/i.test(error.message))
						return undefined;
					throw error;
				});
			const region =
				savedRegion ??
				(ctx.tenantId === 'default' && ctx.hasExplicitAccount === false
					? options.region
					: undefined) ??
				'us';
			return JSON.stringify({ apiKey, region });
		},
	};
}

export {
	nylasEndpointInputSchemas,
	nylasEndpointOutputSchemas,
} from './endpoints/types';
