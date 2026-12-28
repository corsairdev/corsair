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
import { AworkSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const aworkAuthConfig = {
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type AworkPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	hooks?: AworkPlugin<AworkPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type AworkContext = CorsairPluginContext<
	typeof AworkSchema,
	AworkPluginOptions,
	undefined,
	typeof aworkAuthConfig
>;
export type AworkBoundEndpoints = BindEndpoints<typeof endpoints>;
export type AworkPlugin<T extends AworkPluginOptions> = CorsairPlugin<
	'awork',
	typeof AworkSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof aworkAuthConfig
>;

export { endpointSchemas as aworkEndpointSchemas };
export {
	aworkEndpointInputSchemas,
	aworkEndpointOutputSchemas,
} from './endpoints/types';

const TOKEN_URL = 'https://api.awork.com/api/v1/accounts/token';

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

export function awork<const T extends AworkPluginOptions>(
	incoming: AworkPluginOptions & T = {} as AworkPluginOptions & T,
): AworkPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'awork',
		oauthConfig: {
			providerName: 'awork',
			authUrl: 'https://api.awork.com/api/v1/accounts/authorize',
			tokenUrl: TOKEN_URL,
			scopes: ['work:write', 'users:read', 'workspace:write', 'offline_access'],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
			pkce: true,
		},
		authConfig: aworkAuthConfig,
		schema: AworkSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as AworkPlugin<T>['webhookHooks'],
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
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
			ctx: KeyBuilderContext<AworkPluginOptions, typeof aworkAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('awork', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (
				ctx.authType === 'managed' ||
				ctx.authType === 'oauth_2' ||
				options.authType !== 'api_key'
			) {
				// A sign-in never falls back to a key from the options.
				if (
					(ctx.authType !== 'managed' && ctx.authType !== 'oauth_2') ||
					!ctx.keys ||
					ctx.authType !== options.authType
				)
					throw new AuthMissingError('awork', options.authType);
				const pack = (key: string) => {
					if (!key || /[^!-~]/.test(key))
						throw new AuthMissingError('awork', 'access_token');
					return JSON.stringify({ key });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'awork')
						: await getOAuthAccessToken(ctx, {
								plugin: 'awork',
								tokenUrl: TOKEN_URL,
								tokenAuthMethod: 'basic',
							});
				// Core renews the token through this, and has to get the same kind of key back.
				const target = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = target._refreshAuth;
				if (renew) target._refreshAuth = async () => pack(await renew());
				return pack(token);
			}
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('awork', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
