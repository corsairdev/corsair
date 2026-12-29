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
import type { DeelEnvironment } from './auth';
import {
	createDeelTenantLinkResolver,
	DEEL_AUTH_URL,
	DEEL_OAUTH_SCOPES,
	DEEL_TOKEN_URL,
	deelEnvironmentOf,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	deelEndpointSchemas,
	deelEndpointsNested,
	deelEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DeelEndpointInputs,
	DeelEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DeelSchema } from './schema';
import type { DeelSigningKeyHandler } from './sensitive';
import {
	deelWebhookSchemas,
	deelWebhooksNested,
	matchDeelTenantWebhook,
	matchDeelWebhook,
} from './webhooks';

export type DeelPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/**
	 * For the default tenant: a Deel organization or personal API token
	 * (Developer Center > Tokens), or an OAuth access token, used as is.
	 */
	key?: string;
	/**
	 * `sandbox` for Deel's sandbox (api-staging.letsdeel.com/rest, its own
	 * tokens), else production (api.letsdeel.com/rest). Tokens work in one
	 * environment only, so this applies to every tenant. Deel documents OAuth
	 * for production only: `sandbox` with `oauth_2` is an error.
	 */
	environment?: DeelEnvironment;
	/**
	 * The OAuth app's client id, sent as `x-client-id` on every OAuth call. It
	 * belongs to the app: left out, the integration's client id is used; when
	 * both are set they must agree. Setting it also lets the plugin look up a
	 * new OAuth account's organization for webhook routing.
	 */
	clientId?: string;
	/**
	 * The default tenant's webhook signing key (the subscription's
	 * `signing_key`; several separated by spaces). Other tenants use their
	 * account's webhook signature.
	 */
	webhookSecret?: string;
	/**
	 * Receives each webhook subscription's signing key from webhooks.create,
	 * get, list and update, which never return it. Store it as the account's
	 * webhook signature (or the default tenant's `webhookSecret`).
	 */
	onSigningKey?: DeelSigningKeyHandler;
	hooks?: InternalDeelPlugin['hooks'];
	webhookHooks?: InternalDeelPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof deelEndpointsNested>;
};

/**
 * An API token (`api_key`) or your own Deel OAuth app (`oauth_2`). Each
 * account stores the organization it connected (`organization_id`): webhook
 * events route by it, and each organization's subscriptions are signed with
 * that account's webhook signature.
 */
export const deelAuthConfig = {
	api_key: {
		account: ['organization_id'] as const,
	},
	oauth_2: {
		account: ['organization_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type DeelContext = CorsairPluginContext<
	typeof DeelSchema,
	DeelPluginOptions,
	undefined,
	typeof deelAuthConfig
>;

export type DeelKeyBuilderContext = KeyBuilderContext<
	DeelPluginOptions,
	typeof deelAuthConfig
>;

export type DeelBoundEndpoints = BindEndpoints<typeof deelEndpointsNested>;

export type DeelEndpoints = {
	[Id in keyof DeelEndpointOutputs]: CorsairEndpoint<
		DeelContext,
		DeelEndpointInputs[Id],
		DeelEndpointOutputs[Id]
	>;
};

export type DeelWebhooks = typeof deelWebhooksNested;

export { deelEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const deelEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof deelEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDeelPlugin<T extends DeelPluginOptions> = CorsairPlugin<
	'deel',
	typeof DeelSchema,
	typeof deelEndpointsNested,
	typeof deelWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof deelAuthConfig
>;

export type InternalDeelPlugin = BaseDeelPlugin<DeelPluginOptions>;

export type ExternalDeelPlugin<T extends DeelPluginOptions> = BaseDeelPlugin<T>;

export function deel<const T extends DeelPluginOptions>(
	// Safe: every DeelPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DeelPluginOptions & T = {} as DeelPluginOptions & T,
): ExternalDeelPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	// One environment for every tenant; a sandbox OAuth setup fails here, not on a call.
	deelEnvironmentOf(options);
	return {
		id: 'deel',
		schema: DeelSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: deelEndpointsNested,
		webhooks: deelWebhooksNested,
		webhookSchemas: deelWebhookSchemas,
		authConfig: deelAuthConfig,
		oauthConfig: {
			providerName: 'Deel',
			authUrl: DEEL_AUTH_URL,
			tokenUrl: DEEL_TOKEN_URL,
			scopes: [...DEEL_OAUTH_SCOPES],
			// Code exchange and refresh use HTTP Basic with a form body
			// (developer.deel.com/api/oauth#step-3-exchange-the-code-for-tokens).
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
		},
		endpointMeta: deelEndpointMeta,
		endpointSchemas: deelEndpointSchemas,
		pluginWebhookMatcher: matchDeelWebhook,
		pluginTenantWebhookMatcher: matchDeelTenantWebhook,
		oauthWebhookTenantLinkResolver: createDeelTenantLinkResolver(
			options.clientId?.trim() || undefined,
		),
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
		keyBuilder: async (ctx: DeelKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				// Each organization's subscriptions have their own signing key: the
				// option for the default tenant, else the account's webhook signature.
				if (isDefaultTenant && options.webhookSecret) {
					return options.webhookSecret;
				}
				const keys = ctx.keys;
				if (!keys) return '';
				return (
					(await tryGetStoredKey(() => keys.get_webhook_signature())) ?? ''
				);
			}
			if (source !== 'endpoint') return '';
			if (isDefaultTenant && options.key) return options.key;
			if (ctx.authType === 'oauth_2') {
				// Access tokens last 30 days and each refresh token works once; core
				// refreshes and stores the new pair. Deel's refresh request sends
				// `redirect_uri` next to the refresh token
				// (developer.deel.com/api/oauth#refreshing-access-tokens).
				const credentials = await ctx.keys.get_integration_credentials();
				return getOAuthAccessToken(ctx, {
					plugin: 'deel',
					tokenUrl: DEEL_TOKEN_URL,
					tokenAuthMethod: 'basic',
					bodyFormat: 'form',
					extraParams: credentials.redirect_url
						? { redirect_uri: credentials.redirect_url }
						: undefined,
				});
			}
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('deel', 'api_key');
			return storedKey;
		},
	} satisfies InternalDeelPlugin;
}

export type { DeelEnvironment } from './auth';
export {
	DEEL_AUTH_URL,
	DEEL_HOSTS,
	DEEL_OAUTH_SCOPES,
	DEEL_TOKEN_URL,
	deelApiBase,
	deelEnvironmentOf,
} from './auth';
export {
	createDeelOperation,
	DEEL_OPERATION_IDS,
	getDeelInputSchema,
	getDeelOutputSchema,
} from './endpoints';
export type {
	DeelEndpointInputs,
	DeelEndpointOutputs,
	DeelJsonValue,
	DeelOperationId,
} from './endpoints/types';
export {
	DeelEndpointInputSchemas,
	DeelEndpointOutputSchemas,
} from './endpoints/types';
export type { DeelSigningKey, DeelSigningKeyHandler } from './sensitive';
export type { DeelWebhookEvent } from './webhooks';
export {
	DEEL_DOCUMENTED_EVENT_TYPES,
	deelWebhookSecrets,
	verifyDeelSignature,
} from './webhooks';
