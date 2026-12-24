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
import type { Region } from './regions';
import { regionHost } from './regions';
import { GenesysSchema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

const secret = { account: ['region', 'webhook_secret'] as const };
export const genesysAuthConfig = {
	oauth_2: secret,
	managed: secret,
} as const satisfies PluginAuthConfig;

export type GenesysPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	region?: Region;
	/** OAuth scopes configured and approved by the organization. */
	scopes?: string[];
	webhookSecret?: string;
	webhookHooks?: GenesysPlugin<GenesysPluginOptions>['webhookHooks'];
	hooks?: GenesysPlugin<GenesysPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type GenesysContext = CorsairPluginContext<
	typeof GenesysSchema,
	GenesysPluginOptions,
	undefined,
	typeof genesysAuthConfig
>;
export type GenesysBoundEndpoints = BindEndpoints<typeof endpoints>;

export type GenesysPlugin<T extends GenesysPluginOptions> = CorsairPlugin<
	'genesys',
	typeof GenesysSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'oauth_2',
	typeof genesysAuthConfig
>;

export { endpointSchemas as genesysEndpointSchemas };

export function genesys<const T extends GenesysPluginOptions>(
	incoming: GenesysPluginOptions & T = {} as GenesysPluginOptions & T,
): GenesysPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('oauth_2' as const),
	};
	const login = 'https://login.' + regionHost(options.region ?? 'us_east_1');
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'genesys',
		authConfig: genesysAuthConfig,
		oauthConfig: {
			providerName: 'Genesys',
			authUrl: login + '/oauth/authorize',
			tokenUrl: login + '/oauth/token',
			scopes: options.scopes ?? ['user-basic-info'],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'basic',
		},
		schema: GenesysSchema,
		options,
		hooks: options.hooks,
		endpoints: endpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: protect(options.webhookHooks),
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,
		pluginWebhookMatcher: match,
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
			ctx: KeyBuilderContext<GenesysPluginOptions, typeof genesysAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			async function stored(
				get: () => Promise<string | null | undefined> | undefined,
			) {
				try {
					return await get();
				} catch (e) {
					if (!(e instanceof Error && /no dek found/i.test(e.message))) throw e;
				}
			}
			if (source === 'webhook') {
				return (
					(await stored(() => ctx.keys?.get_webhook_secret?.())) ??
					(fallback &&
					options.authType !== 'managed' &&
					ctx.authType !== 'managed'
						? options.webhookSecret
						: undefined) ??
					''
				);
			}
			const managed =
				options.authType === 'managed' || ctx.authType === 'managed';
			const region =
				(await stored(() => ctx.keys?.get_region?.())) ??
				options.region ??
				(managed ? undefined : 'us_east_1');
			if (!region) throw new AuthMissingError('genesys', 'region');
			const tokenUrl = 'https://login.' + regionHost(region) + '/oauth/token';
			async function resolve() {
				if (options.authType === 'managed' || ctx.authType === 'managed') {
					if (ctx.authType !== 'managed' || !ctx.keys)
						throw new AuthMissingError('genesys', 'managed');
					return resolveManagedAccessToken(ctx, 'genesys');
				}
				if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
					if (ctx.authType !== 'oauth_2' || !ctx.keys)
						throw new AuthMissingError('genesys', 'oauth_2');
					return getOAuthAccessToken(ctx, {
						plugin: 'genesys',
						tokenUrl,
						tokenAuthMethod: 'basic',
					});
				}
				throw new AuthMissingError('genesys', 'oauth_2');
			}
			const encode = (token: string) => JSON.stringify({ region, token });
			const token = await resolve();
			if ('_refreshAuth' in ctx && typeof ctx._refreshAuth === 'function') {
				const retry = ctx._refreshAuth as () => Promise<string>;
				Object.assign(ctx, { _refreshAuth: async () => encode(await retry()) });
			}
			return encode(token);
		},
	};
}

export {
	genesysEndpointInputSchemas,
	genesysEndpointOutputSchemas,
} from './endpoints/types';
