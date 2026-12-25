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
import { NiftySchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const niftyAuthConfig = {
	api_key: { account: [] as const },
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type NiftyPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Personal access token. */
	key?: string;
	hooks?: NiftyPlugin<NiftyPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type NiftyContext = CorsairPluginContext<
	typeof NiftySchema,
	NiftyPluginOptions,
	undefined,
	typeof niftyAuthConfig
>;
export type NiftyBoundEndpoints = BindEndpoints<typeof endpoints>;
export type NiftyPlugin<T extends NiftyPluginOptions> = CorsairPlugin<
	'nifty',
	typeof NiftySchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof niftyAuthConfig
>;

export { endpointSchemas as niftyEndpointSchemas };
export {
	niftyEndpointInputSchemas,
	niftyEndpointOutputSchemas,
} from './endpoints/types';

const tokenUrl = 'https://api.niftypm.com/oauth/token';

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

export function nifty<const T extends NiftyPluginOptions>(
	incoming: NiftyPluginOptions & T = {} as NiftyPluginOptions & T,
): NiftyPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'nifty',
		authConfig: niftyAuthConfig,
		oauthConfig: {
			providerName: 'Nifty',
			authUrl: 'https://api.niftypm.com/oauth/authorize',
			tokenUrl,
			// Nifty has a scope for each resource too. These three cover the operations here, and Nifty keeps them within what the role of the person allows.
			scopes: ['read', 'write', 'delete'],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			pkce: true,
		},
		schema: NiftySchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as NiftyPlugin<T>['webhookHooks'],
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
			ctx: KeyBuilderContext<NiftyPluginOptions, typeof niftyAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('nifty', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (
				options.authType !== 'api_key' ||
				ctx.authType === 'managed' ||
				ctx.authType === 'oauth_2'
			) {
				if (
					(ctx.authType !== 'managed' && ctx.authType !== 'oauth_2') ||
					ctx.authType !== options.authType ||
					!ctx.keys
				)
					throw new AuthMissingError('nifty', options.authType);
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('nifty', 'access_token');
					return JSON.stringify({ token });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'nifty')
						: await getOAuthAccessToken(ctx, {
								plugin: 'nifty',
								tokenUrl,
								tokenAuthMethod: 'body',
							});
				// Core renews the token once after status 401.
				const target = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = target._refreshAuth;
				if (renew) target._refreshAuth = async () => pack(await renew());
				return pack(token);
			}
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('nifty', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
