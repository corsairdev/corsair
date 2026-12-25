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
import { LessAnnoyingCRMSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const lessannoyingcrmAuthConfig = {
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;
export type LessAnnoyingCRMPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed' | 'api_key'>;
	key?: string;
	webhookSecret?: string;
	hooks?: LessAnnoyingCRMPlugin<LessAnnoyingCRMPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type LessAnnoyingCRMContext = CorsairPluginContext<
	typeof LessAnnoyingCRMSchema,
	LessAnnoyingCRMPluginOptions,
	undefined,
	typeof lessannoyingcrmAuthConfig
>;
export type LessAnnoyingCRMBoundEndpoints = BindEndpoints<typeof endpoints>;
export type LessAnnoyingCRMPlugin<T extends LessAnnoyingCRMPluginOptions> =
	CorsairPlugin<
		'lessannoyingcrm',
		typeof LessAnnoyingCRMSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof lessannoyingcrmAuthConfig
	>;
export { endpointSchemas as lessannoyingcrmEndpointSchemas };
export {
	lessannoyingcrmEndpointInputSchemas,
	lessannoyingcrmEndpointOutputSchemas,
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
export function lessannoyingcrm<const T extends LessAnnoyingCRMPluginOptions>(
	// Options are optional even when a narrower literal type is inferred.
	incoming: LessAnnoyingCRMPluginOptions &
		T = {} as LessAnnoyingCRMPluginOptions & T,
): LessAnnoyingCRMPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'lessannoyingcrm',
		authConfig: lessannoyingcrmAuthConfig,
		oauthConfig: {
			providerName: 'Less Annoying CRM',
			authUrl: 'https://account.lessannoyingcrm.com/oauth/authorize.php',
			tokenUrl: 'https://script.lessannoyingcrm.com/oauth/token.php',
			scopes: [],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
			pkce: true,
		},
		schema: LessAnnoyingCRMSchema,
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
			ctx: KeyBuilderContext<
				LessAnnoyingCRMPluginOptions,
				typeof lessannoyingcrmAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				// The setup call brings the key, so none is saved yet. An empty key verifies nothing.
				return secret ?? '';
			}
			if (source !== 'endpoint') return '';
			if (
				ctx.authType === 'oauth_2' ||
				options.authType === 'oauth_2' ||
				ctx.authType === 'managed' ||
				options.authType === 'managed'
			) {
				// A sign-in never falls back to a key from the options.
				if (
					(ctx.authType !== 'managed' && ctx.authType !== 'oauth_2') ||
					!ctx.keys ||
					ctx.authType !== options.authType
				)
					throw new AuthMissingError('lessannoyingcrm', options.authType);
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('lessannoyingcrm', 'access_token');
					return JSON.stringify({ token });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'lessannoyingcrm')
						: await getOAuthAccessToken(ctx, {
								plugin: 'lessannoyingcrm',
								tokenUrl: 'https://script.lessannoyingcrm.com/oauth/token.php',
								tokenAuthMethod: 'basic',
								bodyFormat: 'json',
							});
				// The 401 retry replaces ctx.key with the refreshed token, so it is packed the same way.
				const target = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = target._refreshAuth;
				if (renew) target._refreshAuth = async () => pack(await renew());
				return pack(token);
			}
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('lessannoyingcrm', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
