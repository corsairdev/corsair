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
import { ManusSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const manusAuthConfig = {
	api_key: { account: [] as const },
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type ManusPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	/** The public key from webhooks.getPublicKey. */
	webhookPublicKey?: string;
	/** The exact address given to Manus, which is part of what it signs. */
	webhookUrl?: string | ((tenantId: string) => string);
	hooks?: ManusPlugin<ManusPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ManusContext = CorsairPluginContext<
	typeof ManusSchema,
	ManusPluginOptions,
	undefined,
	typeof manusAuthConfig
>;
export type ManusBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ManusPlugin<T extends ManusPluginOptions> = CorsairPlugin<
	'manus',
	typeof ManusSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof manusAuthConfig
>;

export { endpointSchemas as manusEndpointSchemas };
export {
	manusEndpointInputSchemas,
	manusEndpointOutputSchemas,
} from './endpoints/types';

const tokenUrl = 'https://api.manus.ai/oauth/token';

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

export function manus<const T extends ManusPluginOptions>(
	incoming: ManusPluginOptions & T = {} as ManusPluginOptions & T,
): ManusPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'manus',
		authConfig: manusAuthConfig,
		oauthConfig: {
			providerName: 'Manus',
			authUrl: 'https://manus.im/openapi/oauth',
			tokenUrl,
			// Manus reads the scopes from the settings of the Open App.
			scopes: [],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			pkce: false,
		},
		schema: ManusSchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as ManusPlugin<T>['webhookHooks'],
		endpoints,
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
			ctx: KeyBuilderContext<ManusPluginOptions, typeof manusAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const key =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookPublicKey : undefined);
				if (!key?.trim())
					throw new AuthMissingError('manus', 'webhook_signature');
				return key;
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
					throw new AuthMissingError('manus', options.authType);
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('manus', 'access_token');
					return JSON.stringify({ key: token, oauth: true });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'manus')
						: await getOAuthAccessToken(ctx, {
								plugin: 'manus',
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
				throw new AuthMissingError('manus', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
