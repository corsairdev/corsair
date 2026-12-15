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
import { createTwitchAppAuth, twitchTokenUrl as tokenUrl } from './app-auth';
import { tryGetStoredKey } from './client';
import {
	twitchEndpointMeta as generatedEndpointMeta,
	twitchEndpointSchemas,
	twitchEndpointsNested,
} from './endpoints/catalog';
import type {
	TwitchEndpointInputs,
	TwitchEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { twitchDefaultScopes } from './oauth-scopes';
import { TwitchSchema } from './schema';
import {
	matchesTwitchWebhook,
	matchTwitchTenantWebhook,
	twitchWebhookSchemas,
	twitchWebhooks,
} from './webhooks';

export type TwitchPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** The client ID for a manually supplied Twitch access token. */
	clientId?: string;
	/** With clientId, requests and caches an app token via client credentials. */
	clientSecret?: string;
	/** OAuth scopes for the Helix operations you plan to call. */
	scopes?: string[];
	/** Signing secret shared with your EventSub webhook subscription. */
	webhookSecret?: string;
	webhookHooks?: InternalTwitchPlugin['webhookHooks'];
	/** A Twitch user or app access token for manual authentication. OAuth connections use their stored user token. */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://api.twitch.tv.
	 */
	baseUrl?: string;
	hooks?: InternalTwitchPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof twitchEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const twitchAuthConfig = {
	api_key: { account: ['client_id'] },
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type TwitchContext = CorsairPluginContext<
	typeof TwitchSchema,
	TwitchPluginOptions,
	undefined,
	typeof twitchAuthConfig
>;

export type TwitchKeyBuilderContext = KeyBuilderContext<
	TwitchPluginOptions,
	typeof twitchAuthConfig
>;

export type TwitchBoundEndpoints = BindEndpoints<typeof twitchEndpointsNested>;

export type TwitchEndpoints = {
	[Id in keyof TwitchEndpointOutputs]: CorsairEndpoint<
		TwitchContext,
		TwitchEndpointInputs[Id],
		TwitchEndpointOutputs[Id]
	>;
};

export { twitchEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const twitchEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof twitchEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseTwitchPlugin<T extends TwitchPluginOptions> = CorsairPlugin<
	'twitch',
	typeof TwitchSchema,
	typeof twitchEndpointsNested,
	typeof twitchWebhooks,
	T,
	typeof defaultAuthType,
	typeof twitchAuthConfig
>;

export type InternalTwitchPlugin = BaseTwitchPlugin<TwitchPluginOptions>;

export type ExternalTwitchPlugin<T extends TwitchPluginOptions> =
	BaseTwitchPlugin<T>;

export function twitch<const T extends TwitchPluginOptions>(
	// Safe: every TwitchPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TwitchPluginOptions & T = {} as TwitchPluginOptions & T,
): ExternalTwitchPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const appAuth =
		options.clientId && options.clientSecret
			? createTwitchAppAuth(options.clientId, options.clientSecret)
			: undefined;
	return {
		id: 'twitch',
		schema: TwitchSchema,
		options: options,
		hooks: options.hooks,
		endpoints: twitchEndpointsNested,
		webhooks: twitchWebhooks,
		webhookSchemas: twitchWebhookSchemas,
		webhookHooks: options.webhookHooks,
		oauthConfig: {
			providerName: 'Twitch',
			authUrl: 'https://id.twitch.tv/oauth2/authorize',
			tokenUrl,
			tokenAuthMethod: 'body',
			scopes: options.scopes ?? [...twitchDefaultScopes],
		},
		authConfig: twitchAuthConfig,
		endpointMeta: twitchEndpointMeta,
		endpointSchemas: twitchEndpointSchemas,
		pluginWebhookMatcher: matchesTwitchWebhook,
		pluginTenantWebhookMatcher: matchTwitchTenantWebhook,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: TwitchKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const secret =
					(isDefaultTenant ? options.webhookSecret?.trim() : undefined) ||
					(await tryGetStoredKey(() => ctx.keys.get_webhook_signature()));
				if (!secret) throw new AuthMissingError('twitch', 'webhook_signature');
				return secret;
			}
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'twitch',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			// Core leaves ctx.authType unset without account storage: a managed
			// configuration still never falls back to options.key.
			if (ctx.authType === undefined && options.authType === 'managed') {
				// No account storage either: say the connection is missing.
				if (!(ctx as { keys?: unknown }).keys)
					throw new AuthMissingError('twitch', 'managed');
				return resolveManagedAccessToken(ctx, 'twitch');
			}
			if (ctx.authType === 'managed') {
				// Corsair's Twitch app issued the token; the client reads its
				// client ID from Twitch's validate endpoint. options.key never
				// stands in for a managed token.
				return resolveManagedAccessToken(ctx, 'twitch');
			}
			if (isDefaultTenant && options.key) return options.key;
			if (isDefaultTenant && appAuth) {
				const token = await appAuth();
				(ctx as Record<string, unknown>)._refreshAuth = () => appAuth(token);
				return token;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('twitch', 'api_key');
			return storedKey;
		},
	} satisfies InternalTwitchPlugin;
}

export {
	createTwitchOperation,
	getTwitchInputSchema,
	getTwitchOutputSchema,
	TWITCH_OPERATION_IDS,
} from './endpoints';
export type {
	TwitchEndpointInputs,
	TwitchEndpointOutputs,
	TwitchJsonValue,
	TwitchOperationId,
} from './endpoints/types';
export {
	TwitchEndpointInputSchemas,
	TwitchEndpointOutputSchemas,
} from './endpoints/types';
