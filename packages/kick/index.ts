import type {
	BindEndpoints,
	CorsairEndpoint,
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
import { getKickAppToken, KICK_TOKEN_URL } from './auth';
import { tryGetStoredKey } from './client';
import {
	kickEndpointMeta as generatedEndpointMeta,
	kickEndpointSchemas,
	kickEndpointsNested,
} from './endpoints/catalog';
import type {
	KickEndpointInputs,
	KickEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { KickSchema } from './schema';
import {
	kickWebhookSchemas,
	kickWebhooksNested,
	matchKickTenant,
	matchKickWebhook,
	resolveKickOAuthTenant,
} from './webhooks';

export type KickPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'api_key' | 'managed'>;
	/** Application ID for app-only connections. */
	clientId?: string;
	/** Application secret for app-only connections. */
	clientSecret?: string;
	/** OAuth scopes for your own app's consent page. Hub sets the managed scopes. */
	oauthScopes?: string[];
	webhookHooks?: InternalKickPlugin['webhookHooks'];
	/** Broadcaster ownership for direct deliveries to the default tenant. */
	broadcasterId?: number;
	/** Create a Kick developer application and authorize a channel or use client credentials. */
	key?: string;
	hooks?: InternalKickPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof kickEndpointsNested>;
};

/**
 * A sign-in with your own Kick app (`oauth_2`) or Corsair's (`managed`), or an
 * app's ID and secret (`api_key`). All three send a bearer token.
 */
export const kickAuthConfig = {
	api_key: { account: ['kick_client_id', 'kick_broadcaster_id'] as const },
	oauth_2: { account: ['kick_broadcaster_id'] as const },
	managed: { account: ['kick_broadcaster_id'] as const },
} as const satisfies PluginAuthConfig;

export type KickContext = CorsairPluginContext<
	typeof KickSchema,
	KickPluginOptions,
	undefined,
	typeof kickAuthConfig
>;

export type KickKeyBuilderContext = KeyBuilderContext<
	KickPluginOptions,
	typeof kickAuthConfig
>;

export type KickBoundEndpoints = BindEndpoints<typeof kickEndpointsNested>;

export type KickEndpoints = {
	[Id in keyof KickEndpointOutputs]: CorsairEndpoint<
		KickContext,
		KickEndpointInputs[Id],
		KickEndpointOutputs[Id]
	>;
};

export { kickEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const kickEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof kickEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

/** What Corsair's Kick app asks for. It has no event subscriptions. */
const MANAGED_SCOPES = [
	'user:read',
	'channel:read',
	'channel:write',
	'chat:write',
	'channel:rewards:read',
	'channel:rewards:write',
	'moderation:ban',
	'moderation:chat_message:manage',
	'kicks:read',
	'ads:read',
	'ads:write',
];

export type BaseKickPlugin<T extends KickPluginOptions> = CorsairPlugin<
	'kick',
	typeof KickSchema,
	typeof kickEndpointsNested,
	typeof kickWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof kickAuthConfig
>;

export type InternalKickPlugin = BaseKickPlugin<KickPluginOptions>;

export type ExternalKickPlugin<T extends KickPluginOptions> = BaseKickPlugin<T>;

export function kick<const T extends KickPluginOptions>(
	// Safe: every KickPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: KickPluginOptions & T = {} as KickPluginOptions & T,
): ExternalKickPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'kick',
		schema: KickSchema,
		options: options,
		hooks: options.hooks,
		endpoints: kickEndpointsNested,
		webhooks: kickWebhooksNested,
		webhookSchemas: kickWebhookSchemas,
		webhookHooks: options.webhookHooks,
		oauthConfig: {
			providerName: 'Kick',
			authUrl: 'https://id.kick.com/oauth/authorize',
			tokenUrl: KICK_TOKEN_URL,
			tokenAuthMethod: 'body',
			pkce: true,
			scopes:
				options.authType === 'managed'
					? MANAGED_SCOPES
					: (options.oauthScopes ?? [...MANAGED_SCOPES, 'events:subscribe']),
		},
		authConfig: kickAuthConfig,
		endpointMeta: kickEndpointMeta,
		endpointSchemas: kickEndpointSchemas,
		pluginWebhookMatcher: matchKickWebhook,
		pluginTenantWebhookMatcher: matchKickTenant,
		oauthWebhookTenantLinkResolver: resolveKickOAuthTenant,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(specificDefaults).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: KickKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const tenantOptions: KickPluginOptions =
				ctx.tenantId === 'default' ? options : {};
			if (ctx.meteredOperationId === 'webhookKeys.get') return '';
			const authType = ctx.authType ?? options.authType;
			// A sign-in through Hub never falls back to a key from the options.
			if (authType === 'managed') {
				if (ctx.meteredOperationId?.startsWith('subscriptions.'))
					throw new Error(
						"Corsair's Kick app can't manage event subscriptions. Connect your own Kick app (authType 'oauth_2') to use them.",
					);
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('kick', 'managed');
				return resolveManagedAccessToken(ctx, 'kick');
			}
			if (authType === 'api_key') {
				const stored = ctx.authType === 'api_key' ? ctx.keys : undefined;
				if (tenantOptions.key) return tenantOptions.key;
				const inline =
					tenantOptions.clientId !== undefined ||
					tenantOptions.clientSecret !== undefined;
				const clientId = inline
					? tenantOptions.clientId
					: await tryGetStoredKey(async () => stored?.get_kick_client_id());
				const clientSecret = inline
					? tenantOptions.clientSecret
					: await tryGetStoredKey(async () => stored?.get_api_key());
				if (!clientId || !clientSecret)
					throw new AuthMissingError(
						'kick',
						'api_key',
						'Set the Kick application ID and secret',
					);
				const token = await getKickAppToken(
					ctx.tenantId,
					clientId,
					clientSecret,
				);
				(ctx as Record<string, unknown>)._refreshAuth = () =>
					getKickAppToken(ctx.tenantId, clientId, clientSecret, token);
				return token;
			}
			if (tenantOptions.key) return tenantOptions.key;
			if (ctx.authType !== 'oauth_2' || !ctx.keys)
				throw new AuthMissingError('kick', 'oauth_2');
			return getOAuthAccessToken(ctx, {
				plugin: 'kick',
				tokenUrl: KICK_TOKEN_URL,
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalKickPlugin;
}

export {
	createKickOperation,
	getKickInputSchema,
	getKickOutputSchema,
	KICK_OPERATION_IDS,
} from './endpoints';
export type {
	KickEndpointInputs,
	KickEndpointOutputs,
	KickJsonValue,
	KickOperationId,
} from './endpoints/types';
export {
	KickEndpointInputSchemas,
	KickEndpointOutputSchemas,
} from './endpoints/types';
