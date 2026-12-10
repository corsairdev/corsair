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
import type { GustoEnvironment } from './auth';
import {
	createGustoTenantLinkResolver,
	gustoAuthUrl,
	gustoEnvironmentOf,
	gustoTokenUrl,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	gustoEndpointMeta as generatedEndpointMeta,
	gustoEndpointSchemas,
	gustoEndpointsNested,
} from './endpoints/catalog';
import type {
	GustoEndpointInputs,
	GustoEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GustoSchema } from './schema';
import type { GustoVerificationTokenHandler } from './webhooks';
import {
	gustoWebhookSchemas,
	gustoWebhooksNested,
	matchGustoTenantWebhook,
	matchGustoWebhook,
} from './webhooks';

export type GustoPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/**
	 * A company access token for the default tenant, used as is (it expires
	 * after 2 hours). Left out, the plugin uses the tenant's OAuth tokens and
	 * refreshes them.
	 */
	key?: string;
	/**
	 * `demo` for an app built in Gusto's demo environment (api.gusto-demo.com),
	 * else production (api.gusto.com). A Gusto app's credentials work in one
	 * environment only, so this applies to every tenant: the sign-in link, the
	 * code exchange, refreshes and API calls all use it.
	 */
	environment?: GustoEnvironment;
	/**
	 * The default tenant's webhook signing key: the subscription's
	 * `verification_token` (several separated by spaces). It belongs to the
	 * Gusto app, so other tenants use the integration's `webhook_secret`.
	 */
	webhookSecret?: string;
	/**
	 * Receives the token of Gusto's verification request when a webhook
	 * subscription is created. The request is unsigned, so anyone who knows
	 * the URL can send one: check that `webhookSubscriptionUuid` is your
	 * subscription and send the token through Gusto's verify call (`PUT
	 * /v1/webhook_subscriptions/{uuid}/verify`, system access token), and
	 * store it as the integration's `webhook_secret` only once Gusto accepts
	 * it. It never goes into event data.
	 */
	onVerificationToken?: GustoVerificationTokenHandler;
	hooks?: InternalGustoPlugin['hooks'];
	webhookHooks?: InternalGustoPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof gustoEndpointsNested>;
};

/**
 * OAuth 2 with your own Gusto app (`oauth_2`). The app's webhook signing key
 * belongs to the app, so it sits on the integration next to the client id and
 * secret; the app's environment is the plugin's `environment` option. Each
 * account stores the company it connected (`company_uuid`): webhook events
 * route by it.
 */
export const gustoAuthConfig = {
	oauth_2: {
		integration: ['webhook_secret'] as const,
		account: ['company_uuid'] as const,
	},
} as const satisfies PluginAuthConfig;

export type GustoContext = CorsairPluginContext<
	typeof GustoSchema,
	GustoPluginOptions,
	undefined,
	typeof gustoAuthConfig
>;

export type GustoKeyBuilderContext = KeyBuilderContext<
	GustoPluginOptions,
	typeof gustoAuthConfig
>;

export type GustoBoundEndpoints = BindEndpoints<typeof gustoEndpointsNested>;

export type GustoEndpoints = {
	[Id in keyof GustoEndpointOutputs]: CorsairEndpoint<
		GustoContext,
		GustoEndpointInputs[Id],
		GustoEndpointOutputs[Id]
	>;
};

export type GustoWebhooks = typeof gustoWebhooksNested;

export { gustoEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const gustoEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof gustoEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseGustoPlugin<T extends GustoPluginOptions> = CorsairPlugin<
	'gusto',
	typeof GustoSchema,
	typeof gustoEndpointsNested,
	typeof gustoWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof gustoAuthConfig
>;

export type InternalGustoPlugin = BaseGustoPlugin<GustoPluginOptions>;

export type ExternalGustoPlugin<T extends GustoPluginOptions> =
	BaseGustoPlugin<T>;

export function gusto<const T extends GustoPluginOptions>(
	// Safe: every GustoPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: GustoPluginOptions & T = {} as GustoPluginOptions & T,
): ExternalGustoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	// One environment for the app and every tenant (sign-in, exchange, refresh, API).
	const appEnvironment = gustoEnvironmentOf(options);
	return {
		id: 'gusto',
		schema: GustoSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: gustoEndpointsNested,
		webhooks: gustoWebhooksNested,
		webhookSchemas: gustoWebhookSchemas,
		authConfig: gustoAuthConfig,
		oauthConfig: {
			providerName: 'Gusto',
			authUrl: gustoAuthUrl(appEnvironment),
			tokenUrl: gustoTokenUrl(appEnvironment),
			// Gusto assigns an app's scopes in its review; the sign-in link names none.
			scopes: [],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		endpointMeta: gustoEndpointMeta,
		endpointSchemas: gustoEndpointSchemas,
		pluginWebhookMatcher: matchGustoWebhook,
		pluginTenantWebhookMatcher: matchGustoTenantWebhook,
		oauthWebhookTenantLinkResolver:
			createGustoTenantLinkResolver(appEnvironment),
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
		keyBuilder: async (ctx: GustoKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				// The signing key belongs to the Gusto app: the option for the
				// default tenant, else the integration's `webhook_secret`.
				if (isDefaultTenant && options.webhookSecret) {
					return options.webhookSecret;
				}
				const keys = ctx.keys;
				if (keys && 'get_integration_credentials' in keys) {
					return (
						(await tryGetStoredKey(
							async () =>
								(await keys.get_integration_credentials()).webhook_secret ??
								null,
						)) ?? ''
					);
				}
				return '';
			}
			if (source !== 'endpoint') return '';
			if (isDefaultTenant && options.key) return options.key;
			if (!ctx.keys) throw new AuthMissingError('gusto', 'oauth_2');
			// Access tokens last 2 hours and each refresh token works once; core
			// refreshes against the app's environment and stores the new pair.
			// Gusto's token endpoint takes a JSON body, and its refresh request
			// documents `redirect_uri` next to the client id and secret
			// (docs.gusto.com/app-integrations/docs/oauth2#refreshing-tokens).
			const credentials = await ctx.keys.get_integration_credentials();
			return getOAuthAccessToken(ctx, {
				plugin: 'gusto',
				tokenUrl: gustoTokenUrl(appEnvironment),
				tokenAuthMethod: 'body',
				bodyFormat: 'json',
				extraParams: credentials.redirect_url
					? { redirect_uri: credentials.redirect_url }
					: undefined,
			});
		},
	} satisfies InternalGustoPlugin;
}

export type { GustoEnvironment } from './auth';
export {
	GUSTO_HOSTS,
	gustoApiBase,
	gustoAuthUrl,
	gustoEnvironmentOf,
	gustoTokenUrl,
} from './auth';
export {
	createGustoOperation,
	GUSTO_OPERATION_IDS,
	getGustoInputSchema,
	getGustoOutputSchema,
} from './endpoints';
export type {
	GustoEndpointInputs,
	GustoEndpointOutputs,
	GustoJsonValue,
	GustoOperationId,
} from './endpoints/types';
export {
	GustoEndpointInputSchemas,
	GustoEndpointOutputSchemas,
} from './endpoints/types';
export type {
	GustoVerificationTokenHandler,
	GustoWebhookEvent,
} from './webhooks';
export {
	GUSTO_WEBHOOK_EVENTS,
	GUSTO_WEBHOOK_GROUPS,
	gustoWebhookSecrets,
	verifyGustoSignature,
} from './webhooks';
