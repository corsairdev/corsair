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
import { AikidoSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const aikidoAuthConfig = {
	api_key: { account: ['client_id', 'region'] },
	oauth_2: { account: ['region'] },
	managed: { account: ['region'] },
} as const satisfies PluginAuthConfig;

export type AikidoPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Aikido client secret. A stored account key takes precedence. */
	key?: string;
	clientId?: string;
	region?: 'eu' | 'us' | 'au' | 'me';
	/** Limit the grant to the operations this application uses. */
	scopes?: string[];
	/** Workspace HMAC signing secret from Aikido's webhook settings. */
	webhookSecret?: string;
	webhookHooks?: AikidoPlugin<AikidoPluginOptions>['webhookHooks'];
	hooks?: AikidoPlugin<AikidoPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type AikidoContext = CorsairPluginContext<
	typeof AikidoSchema,
	AikidoPluginOptions,
	undefined,
	typeof aikidoAuthConfig
>;
export type AikidoBoundEndpoints = BindEndpoints<typeof endpoints>;
export type AikidoPlugin<T extends AikidoPluginOptions> = CorsairPlugin<
	'aikido',
	typeof AikidoSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof aikidoAuthConfig
>;

export { endpointSchemas as aikidoEndpointSchemas };
export {
	aikidoEndpointInputSchemas,
	aikidoEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function aikido<const T extends AikidoPluginOptions>(
	incoming: AikidoPluginOptions & T = {} as AikidoPluginOptions & T,
): AikidoPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'aikido',
		authConfig: aikidoAuthConfig,
		schema: AikidoSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
		webhookHooks: protectHooks(options.webhookHooks),
		oauthConfig: {
			providerName: 'Aikido Security',
			authUrl: 'https://app.aikido.dev/oauth/authorize',
			tokenUrl: 'https://app.aikido.dev/api/oauth/token',
			tokenAuthMethod: 'basic',
			scopes: options.scopes ?? ['basics:read'],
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
			ctx: KeyBuilderContext<AikidoPluginOptions, typeof aikidoAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount !== true;

			if (source === 'webhook')
				return (
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback && options.authType === 'api_key'
						? options.webhookSecret
						: undefined) ??
					''
				);
			if (ctx.authType === 'managed' || options.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('aikido', 'managed');
				return resolveManagedAccessToken(ctx, 'aikido');
			}
			if (ctx.authType === 'oauth_2' || options.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('aikido', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'aikido',
					tokenUrl: 'https://app.aikido.dev/api/oauth/token',
					tokenAuthMethod: 'basic',
				});
			}
			const clientId =
				(await storedValue(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId : undefined);
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!clientId || /[^\x21-\x7e]|:/.test(clientId))
				throw new AuthMissingError('aikido', 'client_id');
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('aikido', 'api_key');
			return JSON.stringify({ clientId, key });
		},
	};
}
