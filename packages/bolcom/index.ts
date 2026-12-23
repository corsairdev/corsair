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
import { BolcomSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const bolcomAuthConfig = {
	api_key: { account: ['client_id'] },
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type BolcomPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** bol client secret. A stored account key takes precedence. */
	key?: string;
	clientId?: string;
	/** Serialized signature keys plus the retailer ID for direct webhook delivery. */
	webhookSecret?: string;
	webhookHooks?: BolcomPlugin<BolcomPluginOptions>['webhookHooks'];
	hooks?: BolcomPlugin<BolcomPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type BolcomContext = CorsairPluginContext<
	typeof BolcomSchema,
	BolcomPluginOptions,
	undefined,
	typeof bolcomAuthConfig
>;
export type BolcomBoundEndpoints = BindEndpoints<typeof endpoints>;
export type BolcomPlugin<T extends BolcomPluginOptions> = CorsairPlugin<
	'bolcom',
	typeof BolcomSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof bolcomAuthConfig
>;

export { endpointSchemas as bolcomEndpointSchemas };
export {
	bolcomEndpointInputSchemas,
	bolcomEndpointOutputSchemas,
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

export function bolcom<const T extends BolcomPluginOptions>(
	incoming: BolcomPluginOptions & T = {} as BolcomPluginOptions & T,
): BolcomPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'bolcom',
		authConfig: bolcomAuthConfig,
		schema: BolcomSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
		webhookHooks: protectHooks(options.webhookHooks),
		oauthConfig: {
			providerName: 'bol',
			authUrl: 'https://login.bol.com/authorize',
			tokenUrl: 'https://login.bol.com/token',
			tokenAuthMethod: 'basic',
			scopes: ['offline_access'],
			authParams: { prompt: 'login' },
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
			ctx: KeyBuilderContext<BolcomPluginOptions, typeof bolcomAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;

			if (source === 'webhook')
				return (
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback && options.authType === 'api_key'
						? options.webhookSecret
						: undefined) ??
					''
				);
			// The cleanup API authenticates with the one-time removal tokens in its body.
			if (ctx.meteredOperationId === 'subscriptions.cleanup') return '';
			if (ctx.authType === 'managed' || options.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('bolcom', 'managed');
				return resolveManagedAccessToken(ctx, 'bolcom');
			}
			if (ctx.authType === 'oauth_2' || options.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('bolcom', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'bolcom',
					tokenUrl: 'https://login.bol.com/token',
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
				throw new AuthMissingError('bolcom', 'client_id');
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('bolcom', 'api_key');
			return JSON.stringify({ clientId, key });
		},
	};
}
