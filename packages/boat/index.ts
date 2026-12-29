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
import { tryGetStoredKey } from './client';
import {
	boatEndpointSchemas,
	boatEndpointsNested,
	boatEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BoatEndpointInputs,
	BoatEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BoatSchema } from './schema';
import {
	boatWebhookSchemas,
	boatWebhooksNested,
	matchBoatWebhook,
} from './webhooks';

export type BoatPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** A Boat API key (`boat_...`, from `boat api-key create` or the dashboard). An organization key works on the organization's sandboxes, environments and snapshots; account settings (webhooks, API keys, credential profiles, CI, telemetry, AI proxy, secrets) need a personal account key. Used by `api_key` only: an OAuth or managed connection never falls back to it. */
	key?: string;
	/**
	 * Another API base, such as a proxy in front of Boat. Leave it out for https://boat.dev/api/v1.
	 */
	baseUrl?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalBoatPlugin['hooks'];
	webhookHooks?: InternalBoatPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof boatEndpointsNested>;
};

/**
 * One API key or OAuth access token per connected account, sent in the
 * `Authorization` header. `oauth_2` is your own Boat OAuth app ("Sign in with
 * boat": `boat app create`, authorization code with PKCE S256), `managed` is
 * Corsair's app through Hub. Their access tokens (`boat_...`, 1 hour) work like
 * an API key limited to the scopes, places and environments the person kept.
 */
export const boatAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

/** Boat's token endpoint, for refreshing `oauth_2` tokens. */
export const BOAT_OAUTH_TOKEN_URL = 'https://boat.dev/api/boat/oauth2/token';

/**
 * The scopes Corsair asks for: everything an OAuth app may have except
 * `billing.write`. `account.read` is what `GET /me` needs. Boat adds
 * `environment.values.read` itself (environment.read with exec reads
 * secrets), and the person can untick any of them.
 */
export const BOAT_OAUTH_SCOPES = [
	'account.read',
	'sandbox.read',
	'sandbox.create',
	'sandbox.update',
	'sandbox.stop',
	'sandbox.resume',
	'sandbox.fork',
	'sandbox.delete',
	'agent.prompt',
	'exec',
	'file.read',
	'file.write',
	'ssh',
	'desktop',
	'host',
	'network.write',
	'snapshot.read',
	'snapshot.write',
	'environment.read',
	'environment.write',
] as const;

export type BoatContext = CorsairPluginContext<
	typeof BoatSchema,
	BoatPluginOptions,
	undefined,
	typeof boatAuthConfig
>;

export type BoatKeyBuilderContext = KeyBuilderContext<
	BoatPluginOptions,
	typeof boatAuthConfig
>;

export type BoatBoundEndpoints = BindEndpoints<typeof boatEndpointsNested>;

export type BoatEndpoints = {
	[Id in keyof BoatEndpointOutputs]: CorsairEndpoint<
		BoatContext,
		BoatEndpointInputs[Id],
		BoatEndpointOutputs[Id]
	>;
};

export { boatEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const boatEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof boatEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBoatPlugin<T extends BoatPluginOptions> = CorsairPlugin<
	'boat',
	typeof BoatSchema,
	typeof boatEndpointsNested,
	typeof boatWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof boatAuthConfig
>;

export type InternalBoatPlugin = BaseBoatPlugin<BoatPluginOptions>;

export type ExternalBoatPlugin<T extends BoatPluginOptions> = BaseBoatPlugin<T>;

export function boat<const T extends BoatPluginOptions>(
	// Safe: every BoatPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BoatPluginOptions & T = {} as BoatPluginOptions & T,
): ExternalBoatPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'boat',
		schema: BoatSchema,
		options: options,
		hooks: options.hooks,
		endpoints: boatEndpointsNested,
		webhooks: boatWebhooksNested,
		webhookSchemas: boatWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: boatAuthConfig,
		oauthConfig: {
			providerName: 'Boat',
			authUrl: 'https://boat.dev/api/boat/oauth2/authorize',
			tokenUrl: BOAT_OAUTH_TOKEN_URL,
			scopes: [...BOAT_OAUTH_SCOPES],
			pkce: true,
			requiresRegisteredRedirect: true,
			// Takes the token alone (no client credentials) and ends the grant.
			revokeUrl: 'https://boat.dev/api/boat/oauth2/revoke',
		},
		endpointMeta: boatEndpointMeta,
		endpointSchemas: boatEndpointSchemas,
		pluginWebhookMatcher: matchBoatWebhook,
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
		keyBuilder: async (ctx: BoatKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (options.webhookSecret) return options.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('boat', 'webhook_signature');
				}
				return secret;
			}

			// Core leaves ctx.authType unset without account storage: an OAuth or
			// managed configuration still never falls back to options.key.
			if (
				ctx.authType === undefined &&
				(options.authType === 'managed' || options.authType === 'oauth_2')
			) {
				// No account storage either: say the connection is missing. The
				// narrowed ctx is `never` here (no auth type matches undefined), so
				// it is read as a plain record; `unknown`: only the field's presence
				// matters.
				if (!(ctx as { keys?: unknown }).keys)
					throw new AuthMissingError('boat', options.authType);
				return options.authType === 'managed'
					? resolveManagedAccessToken(ctx, 'boat')
					: getOAuthAccessToken(ctx, {
							plugin: 'boat',
							tokenUrl: BOAT_OAUTH_TOKEN_URL,
						});
			}
			if (ctx.authType === 'managed') {
				// Corsair's Boat app issued the token; Hub renews it (1 hour access
				// token, refresh token replaced on every refresh).
				return resolveManagedAccessToken(ctx, 'boat');
			}
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'boat',
					tokenUrl: BOAT_OAUTH_TOKEN_URL,
				});
			}

			if (options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('boat', 'api_key');
			return storedKey;
		},
	} satisfies InternalBoatPlugin;
}

export {
	BOAT_OPERATION_IDS,
	createBoatOperation,
	getBoatInputSchema,
	getBoatOutputSchema,
} from './endpoints';
export type {
	BoatEndpointInputs,
	BoatEndpointOutputs,
	BoatJsonValue,
	BoatOperationId,
} from './endpoints/types';
export {
	BoatEndpointInputSchemas,
	BoatEndpointOutputSchemas,
} from './endpoints/types';
export type {
	BoatWebhookEvent,
	BoatWebhookEventType,
} from './webhooks';
