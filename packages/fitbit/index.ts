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
	TokenResponse,
	WebhookTenantMatch,
} from 'corsair/core';
import {
	AuthMissingError,
	getOAuthAccessToken,
	toExternalId,
} from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { tryGetStoredKey } from './client';
import {
	fitbitEndpointSchemas,
	fitbitEndpointsNested,
	fitbitEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FitbitEndpointInputs,
	FitbitEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FitbitSchema } from './schema';
import { FITBIT_API_BASE } from './target';
import {
	fitbitWebhookSchemas,
	fitbitWebhooksNested,
	matchFitbitTenantWebhook,
	matchFitbitWebhook,
} from './webhooks';

export const FITBIT_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
export const FITBIT_TOKEN_URL = 'https://oauth2.googleapis.com/token';

/**
 * Every Google Health scope the operations use: the read scopes for the
 * reads and the write-only scopes for profile/settings updates and data
 * point writes (https://developers.google.com/health/scopes). Most are
 * restricted scopes: a public app needs Google's verification first.
 */
export const FITBIT_DEFAULT_SCOPES = [
	'activity_and_fitness.readonly',
	'activity_and_fitness.writeonly',
	'ecg.readonly',
	'health_metrics_and_measurements.readonly',
	'health_metrics_and_measurements.writeonly',
	'irn.readonly',
	'location.readonly',
	'logged_symptoms.readonly',
	'logged_symptoms.writeonly',
	'mindfulness.readonly',
	'mindfulness.writeonly',
	'nutrition.readonly',
	'nutrition.writeonly',
	'profile.readonly',
	'profile.writeonly',
	'reproductive_health.readonly',
	'reproductive_health.writeonly',
	'settings.readonly',
	'settings.writeonly',
	'sleep.readonly',
	'sleep.writeonly',
].map((scope) => `https://www.googleapis.com/auth/googlehealth.${scope}`);

export type FitbitPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/**
	 * A Google access token for the default tenant, used as is (it expires
	 * after an hour). Left out, the plugin uses the tenant's OAuth tokens and
	 * refreshes them.
	 */
	key?: string;
	/**
	 * The scopes the sign-in link asks for; defaults to FITBIT_DEFAULT_SCOPES.
	 * Ask for fewer (the read-only ones) when the app only reads: each
	 * restricted scope adds to Google's verification.
	 */
	scopes?: readonly string[];
	/**
	 * The default tenant's webhook secret: the subscriber's
	 * `endpointAuthorization.secret`, the exact `Authorization` header value
	 * (one per line for several subscribers). It belongs to the app, so other
	 * tenants use the integration's `webhook_secret`.
	 */
	webhookSecret?: string;
	/**
	 * The default tenant's Google Health `healthUserId` (identity.get), for an
	 * app that stores no accounts: notifications about any other user are not
	 * handed to the default tenant (Y104). Other tenants store
	 * `health_user_id` at sign-in.
	 */
	healthUserId?: string;
	hooks?: InternalFitbitPlugin['hooks'];
	webhookHooks?: InternalFitbitPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof fitbitEndpointsNested>;
};

/**
 * OAuth 2 with your own Google Cloud OAuth client (`oauth_2`), or Corsair's
 * Google app through Hub (`managed`). The webhook secret belongs to the app's
 * subscriber, so for `oauth_2` it sits on the integration next to the client
 * id and secret (X44); `managed` has no subscriber of its own. Each account
 * stores its Google Health user id (`health_user_id`, read from identity.get
 * at sign-in): webhook notifications route by it.
 */
export const fitbitAuthConfig = {
	oauth_2: {
		integration: ['webhook_secret'] as const,
		account: ['health_user_id'] as const,
	},
	managed: {
		account: ['health_user_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type FitbitContext = CorsairPluginContext<
	typeof FitbitSchema,
	FitbitPluginOptions,
	undefined,
	typeof fitbitAuthConfig
>;

export type FitbitKeyBuilderContext = KeyBuilderContext<
	FitbitPluginOptions,
	typeof fitbitAuthConfig
>;

export type FitbitBoundEndpoints = BindEndpoints<typeof fitbitEndpointsNested>;

export type FitbitEndpoints = {
	[Id in keyof FitbitEndpointOutputs]: CorsairEndpoint<
		FitbitContext,
		FitbitEndpointInputs[Id],
		FitbitEndpointOutputs[Id]
	>;
};

export type FitbitWebhooks = typeof fitbitWebhooksNested;

export { fitbitEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const fitbitEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof fitbitEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseFitbitPlugin<T extends FitbitPluginOptions> = CorsairPlugin<
	'fitbit',
	typeof FitbitSchema,
	typeof fitbitEndpointsNested,
	typeof fitbitWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof fitbitAuthConfig
>;

export type InternalFitbitPlugin = BaseFitbitPlugin<FitbitPluginOptions>;

export type ExternalFitbitPlugin<T extends FitbitPluginOptions> =
	BaseFitbitPlugin<T>;

/**
 * After sign-in, the account's Google Health user id (`GET
 * /v4/users/me/identity`, `healthUserId`): webhook notifications name it
 * (https://developers.google.com/health/notifications#user-id-mapping).
 * The token response carries no user id, so this asks the API. A 429 or 5xx
 * is retried once after a second (Y104); if it still fails, the error says
 * so (core logs it), and that user's notifications are kept by no tenant
 * until `keys.set_health_user_id` stores the id.
 */
export async function resolveFitbitTenantLink(
	tokens: TokenResponse,
): Promise<WebhookTenantMatch | null> {
	const accessToken = tokens.access_token;
	if (!accessToken) return null;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(`${FITBIT_API_BASE}/v4/users/me/identity`, {
			headers: {
				Accept: 'application/json',
				Authorization: `Bearer ${accessToken}`,
			},
			signal: AbortSignal.timeout(10_000),
		});
		if (response.ok) {
			const body = (await response.json()) as { healthUserId?: unknown };
			const id = toExternalId(body.healthUserId);
			if (!id) {
				throw new Error(
					'Google Health identity answered without a healthUserId; notifications for this user are kept by no tenant until keys.set_health_user_id stores it',
				);
			}
			return { linkType: 'health_user_id', externalId: id };
		}
		if (!(response.status === 429 || response.status >= 500) || attempt >= 2) {
			throw new Error(
				`Google Health identity lookup failed (HTTP ${response.status}); notifications for this user are kept by no tenant until keys.set_health_user_id stores their healthUserId`,
			);
		}
		await new Promise((done) => setTimeout(done, 1_000));
	}
}

export function fitbit<const T extends FitbitPluginOptions>(
	// Safe: every FitbitPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FitbitPluginOptions & T = {} as FitbitPluginOptions & T,
): ExternalFitbitPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'fitbit',
		schema: FitbitSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: fitbitEndpointsNested,
		webhooks: fitbitWebhooksNested,
		webhookSchemas: fitbitWebhookSchemas,
		authConfig: fitbitAuthConfig,
		oauthConfig: {
			providerName: 'Google Health (Fitbit)',
			authUrl: FITBIT_AUTH_URL,
			tokenUrl: FITBIT_TOKEN_URL,
			scopes: [...(options.scopes ?? FITBIT_DEFAULT_SCOPES)],
			// Google returns a refresh token only for offline access, and again
			// on a repeat sign-in only with consent.
			authParams: { access_type: 'offline', prompt: 'consent' },
		},
		endpointMeta: fitbitEndpointMeta,
		endpointSchemas: fitbitEndpointSchemas,
		pluginWebhookMatcher: matchFitbitWebhook,
		pluginTenantWebhookMatcher: matchFitbitTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveFitbitTenantLink,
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
		keyBuilder: async (ctx: FitbitKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				// The secret belongs to the app's subscriber: the option for the
				// default tenant (X54), else the integration's `webhook_secret`.
				if (isDefaultTenant && options.webhookSecret) {
					return options.webhookSecret;
				}
				const keys = ctx.keys;
				if (
					ctx.authType === 'oauth_2' &&
					keys &&
					'get_integration_credentials' in keys
				) {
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
			// A call that names an account never gets the default tenant's token: it
			// could belong to another person.
			if (isDefaultTenant && options.key && !ctx.hasExplicitAccount) {
				return options.key;
			}
			if (ctx.authType === 'managed') {
				return resolveManagedAccessToken(ctx, 'fitbit');
			}
			if (!ctx.keys) throw new AuthMissingError('fitbit', 'oauth_2');
			// Google access tokens last an hour; core refreshes them with the
			// stored refresh token and the client id and secret.
			return getOAuthAccessToken(ctx, {
				plugin: 'fitbit',
				tokenUrl: FITBIT_TOKEN_URL,
			});
		},
	} satisfies InternalFitbitPlugin;
}

export {
	createFitbitOperation,
	FITBIT_OPERATION_IDS,
	getFitbitInputSchema,
	getFitbitOutputSchema,
	getFitbitResultSchema,
} from './endpoints';
export type {
	FitbitEndpointInputs,
	FitbitEndpointOutputs,
	FitbitJsonValue,
	FitbitOperationId,
} from './endpoints/types';
export {
	FitbitEndpointInputSchemas,
	FitbitEndpointOutputSchemas,
} from './endpoints/types';
export { FITBIT_API_BASE } from './target';
export type { FitbitNotification } from './webhooks';
export {
	FITBIT_WEBHOOK_KEYSET_URL,
	fitbitWebhookSecrets,
	verifyFitbitSignature,
} from './webhooks';
