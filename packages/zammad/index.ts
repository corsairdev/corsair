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
import { server } from './client';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { ZammadSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const zammadAuthConfig = {
	oauth_2: { account: ['base_url'] as const },
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type ZammadPluginOptions = {
	/** With `oauth_2`, also set `baseUrl` to the server where the app is registered. */
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	baseUrl?: string;
	key?: string;
	hooks?: ZammadPlugin<ZammadPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ZammadContext = CorsairPluginContext<
	typeof ZammadSchema,
	ZammadPluginOptions,
	undefined,
	typeof zammadAuthConfig
>;
export type ZammadBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ZammadPlugin<T extends ZammadPluginOptions> = CorsairPlugin<
	'zammad',
	typeof ZammadSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof zammadAuthConfig
>;

export { endpointSchemas as zammadEndpointSchemas };
export {
	zammadEndpointInputSchemas,
	zammadEndpointOutputSchemas,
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

export function zammad<const T extends ZammadPluginOptions>(
	incoming: ZammadPluginOptions & T = {} as ZammadPluginOptions & T,
): ZammadPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const issuer =
		options.baseUrl && options.authType !== 'api_key'
			? server(options.baseUrl)
			: 'https://zammad.invalid';
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'zammad',
		oauthConfig: {
			providerName: 'Zammad',
			authUrl: `${issuer}/oauth/authorize`,
			tokenUrl: `${issuer}/oauth/token`,
			scopes: ['full'],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			pkce: false,
		},
		authConfig: zammadAuthConfig,
		schema: ZammadSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as ZammadPlugin<T>['webhookHooks'],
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
			ctx: KeyBuilderContext<ZammadPluginOptions, typeof zammadAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('zammad', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2' || options.authType !== 'api_key') {
				if (
					ctx.authType !== 'oauth_2' ||
					!ctx.keys ||
					ctx.authType !== options.authType
				)
					throw new AuthMissingError('zammad', options.authType);
				const baseUrl =
					(await storedValue(() => ctx.keys?.get_base_url?.())) ??
					options.baseUrl;
				// The app is registered on one server, so its tokens never go to another.
				if (!baseUrl || !options.baseUrl || server(baseUrl) !== issuer)
					throw new AuthMissingError('zammad', 'base_url');
				const pack = (key: string) => {
					if (!key || /[^!-~]/.test(key))
						throw new AuthMissingError('zammad', 'access_token');
					return JSON.stringify({ baseUrl, key, oauth: true });
				};
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'zammad',
					tokenUrl: `${issuer}/oauth/token`,
					tokenAuthMethod: 'body',
				});
				// Core renews the token through this, and has to get the same kind of key back.
				const target = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = target._refreshAuth;
				if (renew) target._refreshAuth = async () => pack(await renew());
				return pack(token);
			}
			const stored = {
				baseUrl: await storedValue(() => ctx.keys?.get_base_url?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
			};
			// A key belongs to one server, so options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { baseUrl, key } = inline ? options : stored;
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('zammad', 'base_url');
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('zammad', 'api_key');
			return JSON.stringify({ baseUrl, key });
		},
	};
}
