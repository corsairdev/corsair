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
import { LoftySchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const loftyAuthConfig = {
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
} as const satisfies PluginAuthConfig;
export type LoftyPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	webhookSecret?: string;
	hooks?: LoftyPlugin<LoftyPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type LoftyContext = CorsairPluginContext<
	typeof LoftySchema,
	LoftyPluginOptions,
	undefined,
	typeof loftyAuthConfig
>;
export type LoftyBoundEndpoints = BindEndpoints<typeof endpoints>;
export type LoftyPlugin<T extends LoftyPluginOptions> = CorsairPlugin<
	'lofty',
	typeof LoftySchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'oauth_2',
	typeof loftyAuthConfig
>;
export { endpointSchemas as loftyEndpointSchemas };
export {
	loftyEndpointInputSchemas,
	loftyEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}
export function lofty<const T extends LoftyPluginOptions>(
	// Options are optional even when a narrower literal type is inferred.
	incoming: LoftyPluginOptions & T = {} as LoftyPluginOptions & T,
): LoftyPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('oauth_2' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'lofty',
		authConfig: loftyAuthConfig,
		oauthConfig: {
			providerName: 'Lofty',
			authUrl: 'https://crm.lofty.com/page/vendor-auth.html',
			tokenUrl: 'https://crm.lofty.com/api/user-web/oauth/token',
			scopes: [],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
			pkce: true,
		},
		schema: LoftySchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectHooks(options.webhookHooks),
		endpoints,
		webhooks,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		webhookSchemas,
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
			ctx: KeyBuilderContext<LoftyPluginOptions, typeof loftyAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('lofty', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			// A sign-in never falls back to a key from the options.
			if (
				(ctx.authType !== 'managed' && ctx.authType !== 'oauth_2') ||
				!ctx.keys ||
				ctx.authType !== options.authType
			)
				throw new AuthMissingError('lofty', options.authType);
			const pack = (token: string) => {
				if (!token || /[^!-~]/.test(token))
					throw new AuthMissingError('lofty', 'access_token');
				return JSON.stringify({ token });
			};
			const token =
				ctx.authType === 'managed'
					? await resolveManagedAccessToken(ctx, 'lofty')
					: await getOAuthAccessToken(ctx, {
							plugin: 'lofty',
							tokenUrl: 'https://crm.lofty.com/api/user-web/oauth/token',
							tokenAuthMethod: 'basic',
						});
			// The 401 retry replaces ctx.key with the refreshed token, so it is packed the same way.
			const target = ctx as { _refreshAuth?: () => Promise<string> };
			const renew = target._refreshAuth;
			if (renew) target._refreshAuth = async () => pack(await renew());
			return pack(token);
		},
	};
}
