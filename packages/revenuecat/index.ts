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

import { endpointMeta, endpointSchemas, endpoints } from './endpoints/index.js';
import { errorHandlers } from './error-handlers.js';
import { RevenueCatSchema as schema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks.js';

// Keep the public schema structural. The package validator requires this
// directory import, which NodeNext consumers cannot resolve in declarations.
const RevenueCatSchema = schema;
const secret = { account: ['webhook_secret'] as const };
export const revenuecatAuthConfig = {
	api_key: secret,
	oauth_2: secret,
	managed: secret,
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://api.revenuecat.com/oauth2/token';
export type RevenueCatPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	webhookSecret?: string;
	webhookHooks?: RevenueCatPlugin<RevenueCatPluginOptions>['webhookHooks'];
	hooks?: RevenueCatPlugin<RevenueCatPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type RevenueCatContext = CorsairPluginContext<
	typeof RevenueCatSchema,
	RevenueCatPluginOptions,
	undefined,
	typeof revenuecatAuthConfig
>;
export type RevenueCatBoundEndpoints = BindEndpoints<typeof endpoints>;

export type RevenueCatPlugin<T extends RevenueCatPluginOptions> = CorsairPlugin<
	'revenuecat',
	typeof RevenueCatSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof revenuecatAuthConfig
>;

export { endpointSchemas as revenuecatEndpointSchemas };

export function revenuecat<const T extends RevenueCatPluginOptions>(
	incoming: RevenueCatPluginOptions & T = {} as RevenueCatPluginOptions & T,
): RevenueCatPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'revenuecat',
		authConfig: revenuecatAuthConfig,
		oauthConfig: {
			providerName: 'RevenueCat',
			authUrl: 'https://api.revenuecat.com/oauth2/authorize',
			tokenUrl,
			scopes: [
				'account:billing:read',
				'project_configuration:apps:read_write',
				'audiences:audiences:read_write',
				'project_configuration:audit_logs:read',
				'charts_metrics:charts:read_write',
				'charts_metrics:benchmarks:read',
				'charts_metrics:overview:read',
				'project_configuration:collaborators:read',
				'customer_information:customers:read_write',
				'customer_information:subscriptions:read_write',
				'customer_information:purchases:read_write',
				'project_configuration:discounts:read_write',
				'project_configuration:entitlements:read_write',
				'project_configuration:integrations:read_write',
				'customer_information:invoices:read',
				'project_configuration:offerings:read_write',
				'project_configuration:packages:read_write',
				'project_configuration:products:read_write',
				'project_configuration:projects:read_write',
				'project_configuration:virtual_currencies:read_write',
			],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'basic',
			pkce: true,
		},
		schema: RevenueCatSchema,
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
			ctx: KeyBuilderContext<
				RevenueCatPluginOptions,
				typeof revenuecatAuthConfig
			>,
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
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('revenuecat', 'managed');
				return resolveManagedAccessToken(ctx, 'revenuecat');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('revenuecat', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'revenuecat',
					tokenUrl,
					tokenAuthMethod: 'basic',
				});
			}
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('revenuecat', 'api_key');
			return key;
		},
	};
}
export {
	revenuecatEndpointInputSchemas,
	revenuecatEndpointOutputSchemas,
} from './endpoints/types.js';
