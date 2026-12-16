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
import { bindRebrandlyOAuthToken, tryGetStoredKey } from './client';
import {
	rebrandlyEndpointMeta as generatedEndpointMeta,
	rebrandlyEndpointSchemas,
	rebrandlyEndpointsNested,
} from './endpoints/catalog';
import type {
	RebrandlyEndpointInputs,
	RebrandlyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { RebrandlySchema } from './schema';
import {
	matchRebrandlyTenantWebhook,
	matchRebrandlyWebhook,
	rebrandlyWebhookSchemas,
	rebrandlyWebhooksNested,
	resolveRebrandlyTenantLink,
} from './webhooks';

export type RebrandlyPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/**
	 * A Rebrandly API key (Account > API keys), sent as the `apikey` header.
	 * Default tenant only: other tenants use their stored `api_key`.
	 */
	key?: string;
	/**
	 * The secret your Clickstream deliveries carry in `X-Webhook-Secret` (or
	 * `Authorization: Bearer`), for the default tenant: a list, or one string
	 * with the secrets separated by commas or new lines (never spaces). Each is
	 * at least 16 characters; a `Bearer ` prefix is not part of it. Other
	 * tenants store theirs as their account's `webhook_signature`, in the same
	 * form.
	 */
	webhookSecret?: string | readonly string[];
	hooks?: InternalRebrandlyPlugin['hooks'];
	webhookHooks?: InternalRebrandlyPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof rebrandlyEndpointsNested>;
};

/**
 * An API key per connected account (the `apikey` header), or OAuth 2 with
 * your own Rebrandly app (approved by Rebrandly at rebrand.ly/AuthorizeMe).
 * `workspace_id` is the Rebrandly workspace Clickstream deliveries name
 * (`route.creator.workspace.id`): the main workspace, read after an OAuth
 * sign-in; set with `keys.set_workspace_id` for an API key.
 */
export const rebrandlyAuthConfig = {
	api_key: { account: ['workspace_id'] as const },
	oauth_2: { account: ['workspace_id'] as const },
} as const satisfies PluginAuthConfig;

export type RebrandlyContext = CorsairPluginContext<
	typeof RebrandlySchema,
	RebrandlyPluginOptions,
	undefined,
	typeof rebrandlyAuthConfig
>;

export type RebrandlyKeyBuilderContext = KeyBuilderContext<
	RebrandlyPluginOptions,
	typeof rebrandlyAuthConfig
>;

export type RebrandlyBoundEndpoints = BindEndpoints<
	typeof rebrandlyEndpointsNested
>;

export type RebrandlyEndpoints = {
	[Id in keyof RebrandlyEndpointOutputs]: CorsairEndpoint<
		RebrandlyContext,
		RebrandlyEndpointInputs[Id],
		RebrandlyEndpointOutputs[Id]
	>;
};

export { rebrandlyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const rebrandlyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof rebrandlyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

/** Rebrandly's OAuth 2 endpoints (developers.rebrandly.com/docs/oauth-flow). */
export const REBRANDLY_OAUTH_AUTHORIZE_URL =
	'https://oauth.rebrandly.com/connect/authorize';
export const REBRANDLY_OAUTH_TOKEN_URL =
	'https://oauth.rebrandly.com/connect/token';
/** "This should always be `rbapi offline_access`" (the refresh token needs `offline_access`). */
export const REBRANDLY_DEFAULT_SCOPES: readonly string[] = [
	'rbapi',
	'offline_access',
];

export type BaseRebrandlyPlugin<T extends RebrandlyPluginOptions> =
	CorsairPlugin<
		'rebrandly',
		typeof RebrandlySchema,
		typeof rebrandlyEndpointsNested,
		typeof rebrandlyWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof rebrandlyAuthConfig
	>;

export type InternalRebrandlyPlugin =
	BaseRebrandlyPlugin<RebrandlyPluginOptions>;

export type ExternalRebrandlyPlugin<T extends RebrandlyPluginOptions> =
	BaseRebrandlyPlugin<T>;

export function rebrandly<const T extends RebrandlyPluginOptions>(
	// Safe: every RebrandlyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: RebrandlyPluginOptions & T = {} as RebrandlyPluginOptions &
		T,
): ExternalRebrandlyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'rebrandly',
		schema: RebrandlySchema,
		options: options,
		hooks: options.hooks,
		endpoints: rebrandlyEndpointsNested,
		webhooks: rebrandlyWebhooksNested,
		webhookSchemas: rebrandlyWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: rebrandlyAuthConfig,
		oauthConfig: {
			providerName: 'Rebrandly',
			authUrl: REBRANDLY_OAUTH_AUTHORIZE_URL,
			tokenUrl: REBRANDLY_OAUTH_TOKEN_URL,
			// The code exchange and refresh send client_id and client_secret in the form body.
			tokenAuthMethod: 'body',
			// Rebrandly registers each app's redirect URIs when it approves the app.
			requiresRegisteredRedirect: true,
			scopes: [...REBRANDLY_DEFAULT_SCOPES],
		},
		endpointMeta: rebrandlyEndpointMeta,
		endpointSchemas: rebrandlyEndpointSchemas,
		pluginWebhookMatcher: matchRebrandlyWebhook,
		pluginTenantWebhookMatcher: matchRebrandlyTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveRebrandlyTenantLink,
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
		keyBuilder: async (ctx: RebrandlyKeyBuilderContext, source) => {
			// Options belong to the default tenant; every other tenant uses its
			// own stored values (rule 13).
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				const secrets = local?.webhookSecret;
				if (secrets !== undefined) {
					return typeof secrets === 'string' ? secrets : secrets.join(',');
				}
				return (
					(await tryGetStoredKey(() =>
						ctx.keys?.get_webhook_signature
							? ctx.keys.get_webhook_signature()
							: Promise.resolve(undefined),
					)) ?? ''
				);
			}
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2') {
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'rebrandly',
					tokenUrl: REBRANDLY_OAUTH_TOKEN_URL,
					tokenAuthMethod: 'body',
				});
				// Marked as an OAuth token: it goes out as `Authorization: Bearer`.
				return bindRebrandlyOAuthToken(token);
			}
			// An empty key option means none: the stored key is used.
			if (local?.key) return local.key;
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('rebrandly', 'api_key');
			return storedKey;
		},
	} satisfies InternalRebrandlyPlugin;
}

export type { RebrandlyCredential } from './client';
export { bindRebrandlyOAuthToken, credentialOf } from './client';
export {
	createRebrandlyOperation,
	getRebrandlyInputSchema,
	getRebrandlyOutputSchema,
	REBRANDLY_OPERATION_IDS,
} from './endpoints';
export type {
	RebrandlyEndpointInputs,
	RebrandlyEndpointOutputs,
	RebrandlyJsonValue,
	RebrandlyOperationId,
} from './endpoints/types';
export {
	RebrandlyEndpointInputSchemas,
	RebrandlyEndpointOutputSchemas,
} from './endpoints/types';
export {
	matchRebrandlyTenantWebhook,
	matchRebrandlyWebhook,
	REBRANDLY_TENANT_LINK,
	REBRANDLY_WEBHOOK_SECRET_HEADER,
	RebrandlyClickSchema,
	RebrandlyClickstreamSchema,
	rebrandlySecretOf,
	rebrandlyWebhookSchemas,
	rebrandlyWebhooksNested,
	rebrandlyWorkspaceIdOf,
	resolveRebrandlyTenantLink,
	secretsOf,
	verifyRebrandlySecret,
} from './webhooks';
