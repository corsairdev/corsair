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
import { AuthMissingError, toExternalId } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { BigcartelSchema } from './schema';
import {
	match,
	matchTenant,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const bigcartelAuthConfig = {
	oauth_2: { account: ['shop_id'] },
	managed: { account: ['shop_id'] },
} as const satisfies PluginAuthConfig;

export type BigcartelPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Application name, version and a URL or email for support. */
	userAgent?: string;
	webhookHooks?: BigcartelPlugin<BigcartelPluginOptions>['webhookHooks'];
	hooks?: BigcartelPlugin<BigcartelPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type BigcartelContext = CorsairPluginContext<
	typeof BigcartelSchema,
	BigcartelPluginOptions,
	undefined,
	typeof bigcartelAuthConfig
>;
export type BigcartelBoundEndpoints = BindEndpoints<typeof endpoints>;
export type BigcartelPlugin<T extends BigcartelPluginOptions> = CorsairPlugin<
	'bigcartel',
	typeof BigcartelSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'oauth_2',
	typeof bigcartelAuthConfig
>;

export { endpointSchemas as bigcartelEndpointSchemas };
export {
	bigcartelEndpointInputSchemas,
	bigcartelEndpointOutputSchemas,
} from './endpoints/types';

export function bigcartel<const T extends BigcartelPluginOptions>(
	incoming: BigcartelPluginOptions & T = {} as BigcartelPluginOptions & T,
): BigcartelPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('oauth_2' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'bigcartel',
		authConfig: bigcartelAuthConfig,
		schema: BigcartelSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: match,
		pluginTenantWebhookMatcher: matchTenant,
		oauthWebhookTenantLinkResolver: async (tokens) => {
			const id = toExternalId(tokens.account_id);
			return id ? { linkType: 'shop_id', externalId: id } : null;
		},
		webhookContract,
		webhookHooks: protectHooks(options.webhookHooks),
		oauthConfig: {
			providerName: 'Big Cartel',
			authUrl: 'https://my.bigcartel.com/oauth/authorize',
			tokenUrl: 'https://api.bigcartel.com/oauth/token',
			tokenAuthMethod: 'body',
			scopes: [],
			requiresRegisteredRedirect: true,
		},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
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
				BigcartelPluginOptions,
				typeof bigcartelAuthConfig
			>,
			source,
		) => {
			if (!ctx.keys || ctx.authType !== options.authType)
				throw new AuthMissingError('bigcartel', options.authType);
			if (source === 'webhook') {
				if (ctx.authType !== 'oauth_2') return '';
				return (
					(await ctx.keys.get_integration_credentials()).client_secret ?? ''
				);
			}
			const token =
				ctx.authType === 'managed'
					? await resolveManagedAccessToken(ctx, 'bigcartel')
					: await ctx.keys.get_access_token();
			if (!token || /[^\x21-\x7e]/.test(token))
				throw new AuthMissingError('bigcartel', options.authType);
			const shopId = await ctx.keys.get_shop_id();
			return JSON.stringify({ token, shopId, userAgent: options.userAgent });
		},
	};
}
