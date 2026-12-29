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
import {
	SALESLOFT_OAUTH_AUTH_URL,
	SALESLOFT_OAUTH_TOKEN_URL,
	tryGetStoredKey,
} from './client';
import {
	salesloftEndpointMeta as generatedEndpointMeta,
	salesloftEndpointSchemas,
	salesloftEndpointsNested,
} from './endpoints/catalog';
import type {
	SalesloftEndpointInputs,
	SalesloftEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SalesloftSchema } from './schema';
import {
	matchSalesloftWebhook,
	salesloftWebhookSchemas,
	salesloftWebhooksNested,
} from './webhooks';

export type SalesloftPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/**
	 * A Salesloft API key or OAuth access token for the default tenant, sent as a Bearer token.
	 * Leave it out to use the connected account's key or token (an OAuth token is refreshed).
	 */
	key?: string;
	/**
	 * The webhook signing secret for the default tenant. Other tenants store theirs as the
	 * `webhook_signature` key; `webhookSubscriptions.create` sends it as the subscription's
	 * `callback_token`, and deliveries are checked against it.
	 */
	webhookSecret?: string;
	hooks?: InternalSalesloftPlugin['hooks'];
	webhookHooks?: InternalSalesloftPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof salesloftEndpointsNested>;
};

/**
 * An API key (Settings, API, API Keys: one user's key, for that team's own scripts) or one OAuth
 * connection per Salesloft user through an OAuth app the integration registers ("OAuth is the
 * preferred authentication method for partners. Partner Applications submitted using API Keys
 * will not be approved."). Both go in `Authorization: Bearer <key or token>`.
 */
export const salesloftAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type SalesloftContext = CorsairPluginContext<
	typeof SalesloftSchema,
	SalesloftPluginOptions,
	undefined,
	typeof salesloftAuthConfig
>;

export type SalesloftKeyBuilderContext = KeyBuilderContext<
	SalesloftPluginOptions,
	typeof salesloftAuthConfig
>;

export type SalesloftBoundEndpoints = BindEndpoints<
	typeof salesloftEndpointsNested
>;

export type SalesloftEndpoints = {
	[Id in keyof SalesloftEndpointOutputs]: CorsairEndpoint<
		SalesloftContext,
		SalesloftEndpointInputs[Id],
		SalesloftEndpointOutputs[Id]
	>;
};

export { salesloftEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const salesloftEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof salesloftEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSalesloftPlugin<T extends SalesloftPluginOptions> =
	CorsairPlugin<
		'salesloft',
		typeof SalesloftSchema,
		typeof salesloftEndpointsNested,
		typeof salesloftWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof salesloftAuthConfig
	>;

export type InternalSalesloftPlugin =
	BaseSalesloftPlugin<SalesloftPluginOptions>;

export type ExternalSalesloftPlugin<T extends SalesloftPluginOptions> =
	BaseSalesloftPlugin<T>;

export function salesloft<const T extends SalesloftPluginOptions>(
	// Safe: every SalesloftPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SalesloftPluginOptions & T = {} as SalesloftPluginOptions &
		T,
): ExternalSalesloftPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'salesloft',
		schema: SalesloftSchema,
		options: options,
		hooks: options.hooks,
		endpoints: salesloftEndpointsNested,
		webhooks: salesloftWebhooksNested,
		webhookSchemas: salesloftWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: salesloftAuthConfig,
		oauthConfig: {
			providerName: 'Salesloft',
			authUrl: SALESLOFT_OAUTH_AUTH_URL,
			tokenUrl: SALESLOFT_OAUTH_TOKEN_URL,
			// Salesloft keeps scopes on the OAuth app, not in the sign-in link.
			scopes: [],
			// client_id and client_secret go in the token request body.
			tokenAuthMethod: 'body',
			// Salesloft only redirects to the Redirect URI set on the OAuth app.
			requiresRegisteredRedirect: true,
		},
		endpointMeta: salesloftEndpointMeta,
		endpointSchemas: salesloftEndpointSchemas,
		pluginWebhookMatcher: matchSalesloftWebhook,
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
		keyBuilder: async (ctx: SalesloftKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				// The tenant's webhook signing secret, or the option for the default tenant.
				const stored = await tryGetStoredKey(
					() => ctx.keys?.get_webhook_signature() ?? Promise.resolve(undefined),
				);
				return stored ?? (isDefaultTenant ? options.webhookSecret : '') ?? '';
			}
			if (source !== 'endpoint') return '';
			// The key option is the default tenant's; another tenant uses its own connection.
			if (isDefaultTenant && options.key) return options.key;
			if (!ctx.keys) throw new AuthMissingError('salesloft', ctx.authType);
			if (ctx.authType === 'oauth_2') {
				// Access tokens last 2 hours, and a refresh revokes every older refresh token: core
				// stores the new pair after each refresh and shares one refresh between concurrent
				// calls.
				return getOAuthAccessToken(ctx, {
					plugin: 'salesloft',
					tokenUrl: SALESLOFT_OAUTH_TOKEN_URL,
					tokenAuthMethod: 'body',
				});
			}
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys.get_api_key());
			if (!storedKey) throw new AuthMissingError('salesloft', 'api_key');
			return storedKey;
		},
	} satisfies InternalSalesloftPlugin;
}

export {
	SALESLOFT_API_BASE,
	SALESLOFT_OAUTH_AUTH_URL,
	SALESLOFT_OAUTH_TOKEN_URL,
	SALESLOFT_ROUTE_ALIASES,
} from './client';
export {
	createSalesloftOperation,
	getSalesloftInputSchema,
	getSalesloftOutputSchema,
	SALESLOFT_OPERATION_IDS,
} from './endpoints';
export type {
	SalesloftEndpointInputs,
	SalesloftEndpointOutputs,
	SalesloftJsonValue,
	SalesloftOperationId,
} from './endpoints/types';
export {
	SalesloftEndpointInputSchemas,
	SalesloftEndpointOutputSchemas,
} from './endpoints/types';
export type { SalesloftWebhookEvent } from './webhooks';
export {
	matchSalesloftWebhook,
	SALESLOFT_WEBHOOK_EVENTS,
	salesloftWebhookSchemas,
	salesloftWebhooksNested,
	verifySalesloftSignature,
} from './webhooks';
