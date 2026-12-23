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
import {
	KEAP_OAUTH_AUTH_URL,
	KEAP_OAUTH_TOKEN_URL,
	tryGetStoredKey,
} from './client';
import {
	keapEndpointMeta as generatedEndpointMeta,
	keapEndpointSchemas,
	keapEndpointsNested,
} from './endpoints/catalog';
import type {
	KeapEndpointInputs,
	KeapEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { KeapSchema } from './schema';
import {
	keapWebhookContract,
	keapWebhookSchemas,
	keapWebhooksNested,
	matchKeapWebhook,
} from './webhooks';

export type KeapPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/**
	 * A Keap Personal Access Token, Service Account Key or OAuth access token for the default
	 * tenant, sent as a Bearer token. Leave it out to use the connected account's key or token (an
	 * OAuth token is refreshed).
	 */
	key?: string;
	/**
	 * The REST hook secret for the default tenant. Other tenants store theirs as the
	 * `webhook_signature` key; `hooks.create` and `hooks.update` add it to a hook URL on the
	 * `webhookUrl` origin, and deliveries are checked against it.
	 */
	webhookSecret?: string;
	/**
	 * Corsair's webhook route for Keap (the https URL the app sends to its webhook handler). Set
	 * by the app, never by an agent's input. `hooks.create` and `hooks.update` add the tenant's
	 * webhook secret only to a hook URL on this URL's origin; a hook to any other host is
	 * registered without it, since a host holding the secret could post forged deliveries.
	 */
	webhookUrl?: string;
	hooks?: InternalKeapPlugin['hooks'];
	webhookHooks?: InternalKeapPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof keapEndpointsNested>;
};

/**
 * A Personal Access Token (one user's key, with that user's permissions) or a Service Account
 * Key (an admin key for one app), made under Settings, API Settings; or one OAuth connection per
 * Keap app through a developer app the integration registers. All three go in
 * `Authorization: Bearer <key or token>`.
 */
export const keapAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type KeapContext = CorsairPluginContext<
	typeof KeapSchema,
	KeapPluginOptions,
	undefined,
	typeof keapAuthConfig
>;

export type KeapKeyBuilderContext = KeyBuilderContext<
	KeapPluginOptions,
	typeof keapAuthConfig
>;

export type KeapBoundEndpoints = BindEndpoints<typeof keapEndpointsNested>;

export type KeapEndpoints = {
	[Id in keyof KeapEndpointOutputs]: CorsairEndpoint<
		KeapContext,
		KeapEndpointInputs[Id],
		KeapEndpointOutputs[Id]
	>;
};

export { keapEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const keapEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof keapEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseKeapPlugin<T extends KeapPluginOptions> = CorsairPlugin<
	'keap',
	typeof KeapSchema,
	typeof keapEndpointsNested,
	typeof keapWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof keapAuthConfig
>;

export type InternalKeapPlugin = BaseKeapPlugin<KeapPluginOptions>;

export type ExternalKeapPlugin<T extends KeapPluginOptions> = BaseKeapPlugin<T>;

export function keap<const T extends KeapPluginOptions>(
	// Safe: every KeapPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: KeapPluginOptions & T = {} as KeapPluginOptions & T,
): ExternalKeapPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'keap',
		schema: KeapSchema,
		options: options,
		hooks: options.hooks,
		endpoints: keapEndpointsNested,
		webhooks: keapWebhooksNested,
		webhookSchemas: keapWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: keapAuthConfig,
		oauthConfig: {
			providerName: 'Keap',
			authUrl: KEAP_OAUTH_AUTH_URL,
			tokenUrl: KEAP_OAUTH_TOKEN_URL,
			// "Defaults to `full` — the only currently valid value."
			scopes: ['full'],
			// The code exchange sends client_id and client_secret in the body; the refresh in the
			// key builder sends them as Basic auth, as Keap documents each.
			tokenAuthMethod: 'body',
			// "Keap only redirects to registered URLs."
			requiresRegisteredRedirect: true,
		},
		endpointMeta: keapEndpointMeta,
		endpointSchemas: keapEndpointSchemas,
		pluginWebhookMatcher: matchKeapWebhook,
		webhookContract: keapWebhookContract,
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
		keyBuilder: async (ctx: KeapKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				// The tenant's REST hook secret, or the option for the default tenant.
				const stored = await tryGetStoredKey(
					() => ctx.keys?.get_webhook_signature() ?? Promise.resolve(undefined),
				);
				return stored ?? (isDefaultTenant ? options.webhookSecret : '') ?? '';
			}
			if (source !== 'endpoint') return '';
			// The key option is the default tenant's; another tenant uses its own connection.
			// A Hub-managed connection uses Hub's token, never a leftover key.
			if (
				isDefaultTenant &&
				options.key &&
				(ctx.authType ?? options.authType) !== 'managed'
			)
				return options.key;
			if (!ctx.keys) throw new AuthMissingError('keap', ctx.authType);
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'keap');
			if (ctx.authType === 'oauth_2') {
				// Access tokens last 24 hours and each refresh replaces the refresh token: core stores
				// the new pair after each refresh and shares one refresh between concurrent calls.
				// Keap's refresh takes the client as Basic auth (docs/resources/getting-started-oauth).
				return getOAuthAccessToken(ctx, {
					plugin: 'keap',
					tokenUrl: KEAP_OAUTH_TOKEN_URL,
					tokenAuthMethod: 'basic',
				});
			}
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys.get_api_key());
			if (!storedKey) throw new AuthMissingError('keap', 'api_key');
			return storedKey;
		},
	} satisfies InternalKeapPlugin;
}

export {
	KEAP_API_BASE,
	KEAP_OAUTH_AUTH_URL,
	KEAP_OAUTH_TOKEN_URL,
} from './client';
export {
	createKeapOperation,
	getKeapInputSchema,
	getKeapOutputSchema,
	KEAP_OPERATION_IDS,
} from './endpoints';
export type {
	KeapEndpointInputs,
	KeapEndpointOutputs,
	KeapJsonValue,
	KeapOperationId,
} from './endpoints/types';
export {
	KeapEndpointInputSchemas,
	KeapEndpointOutputSchemas,
} from './endpoints/types';
export type { KeapWebhookEvent } from './webhooks';
export {
	KEAP_WEBHOOK_EVENTS,
	keapWebhookSchemas,
	keapWebhooksNested,
	matchKeapWebhook,
} from './webhooks';
