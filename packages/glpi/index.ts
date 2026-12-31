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
import { GlpiSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const glpiAuthConfig = {
	oauth_2: { account: ['base_url'] as const },
	api_key: {
		account: ['base_url', 'client_id', 'client_secret', 'username'] as const,
	},
} as const satisfies PluginAuthConfig;

export type GlpiPluginOptions = {
	/** With `oauth_2`, also set `baseUrl` to the server where the app is registered. */
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	baseUrl?: string;
	clientId?: string;
	clientSecret?: string;
	username?: string;
	key?: string;
	hooks?: GlpiPlugin<GlpiPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type GlpiContext = CorsairPluginContext<
	typeof GlpiSchema,
	GlpiPluginOptions,
	undefined,
	typeof glpiAuthConfig
>;
export type GlpiBoundEndpoints = BindEndpoints<typeof endpoints>;
export type GlpiPlugin<T extends GlpiPluginOptions> = CorsairPlugin<
	'glpi',
	typeof GlpiSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof glpiAuthConfig
>;

export { endpointSchemas as glpiEndpointSchemas };
export {
	glpiEndpointInputSchemas,
	glpiEndpointOutputSchemas,
} from './endpoints/types';

/** Names and passwords may have spaces and letters of any language. */
const CONTROL = /[\u0000-\u001f\u007f]/;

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

export function glpi<const T extends GlpiPluginOptions>(
	incoming: GlpiPluginOptions & T = {} as GlpiPluginOptions & T,
): GlpiPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const issuer =
		options.baseUrl && options.authType !== 'api_key'
			? server(options.baseUrl)
			: 'https://glpi.invalid';
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'glpi',
		oauthConfig: {
			providerName: 'GLPI',
			authUrl: `${issuer}/api.php/authorize`,
			tokenUrl: `${issuer}/api.php/token`,
			scopes: ['api'],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			pkce: true,
		},
		authConfig: glpiAuthConfig,
		schema: GlpiSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as GlpiPlugin<T>['webhookHooks'],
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
			ctx: KeyBuilderContext<GlpiPluginOptions, typeof glpiAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const saved = await storedValue(() =>
					ctx.keys?.get_webhook_signature?.(),
				);
				// The secret of the options belongs to the server of the options, so it counts only when nothing is stored.
				const others =
					ctx.authType === 'oauth_2'
						? [
								await storedValue(() => ctx.keys?.get_base_url?.()),
								await storedValue(() => ctx.keys?.get_access_token?.()),
							]
						: [
								await storedValue(() => ctx.keys?.get_base_url?.()),
								await storedValue(() => ctx.keys?.get_client_id?.()),
								await storedValue(() => ctx.keys?.get_client_secret?.()),
								await storedValue(() => ctx.keys?.get_username?.()),
								await storedValue(() => ctx.keys?.get_api_key?.()),
							];
				const secret =
					saved ??
					(fallback && others.every((value) => !value)
						? options.webhookSecret
						: undefined);
				if (!secret) throw new AuthMissingError('glpi', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2' || options.authType !== 'api_key') {
				if (
					ctx.authType !== 'oauth_2' ||
					!ctx.keys ||
					ctx.authType !== options.authType
				)
					throw new AuthMissingError('glpi', options.authType);
				const baseUrl =
					(await storedValue(() => ctx.keys?.get_base_url?.())) ??
					options.baseUrl;
				// The app is registered on one server, so its tokens never go to another.
				if (!baseUrl || !options.baseUrl || server(baseUrl) !== issuer)
					throw new AuthMissingError('glpi', 'base_url');
				const pack = (key: string) => {
					if (!key || /[^!-~]/.test(key))
						throw new AuthMissingError('glpi', 'access_token');
					return JSON.stringify({ baseUrl, key, oauth: true });
				};
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'glpi',
					tokenUrl: `${issuer}/api.php/token`,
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
				clientId: await storedValue(() => ctx.keys?.get_client_id?.()),
				clientSecret: await storedValue(() => ctx.keys?.get_client_secret?.()),
				username: await storedValue(() => ctx.keys?.get_username?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
			};
			// A key belongs to one server, so options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { baseUrl, clientId, clientSecret, username, key } = inline
				? options
				: stored;
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('glpi', 'base_url');
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('glpi', 'client_id');
			if (!clientSecret || /[^!-~]/.test(clientSecret))
				throw new AuthMissingError('glpi', 'client_secret');
			if (!username || CONTROL.test(username))
				throw new AuthMissingError('glpi', 'username');
			if (!key || CONTROL.test(key))
				throw new AuthMissingError('glpi', 'api_key');
			return JSON.stringify({ baseUrl, clientId, clientSecret, username, key });
		},
	};
}
