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
	RevokeAccountContext,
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
	whoopEndpointMeta as generatedEndpointMeta,
	whoopEndpointSchemas,
	whoopEndpointsNested,
} from './endpoints/catalog';
import type {
	WhoopEndpointInputs,
	WhoopEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { revokeWhoopAccess } from './revoke';
import { WhoopSchema } from './schema';
import { WHOOP_API_BASE } from './target';
import {
	matchWhoopTenantWebhook,
	matchWhoopWebhook,
	whoopWebhookSchemas,
	whoopWebhooksNested,
} from './webhooks';

export const WHOOP_AUTH_URL = 'https://api.prod.whoop.com/oauth/oauth2/auth';
export const WHOOP_TOKEN_URL = 'https://api.prod.whoop.com/oauth/oauth2/token';

/**
 * The read scopes the operations use, plus `offline`, which WHOOP needs to
 * return a refresh token (developer.whoop.com/docs/developing/oauth).
 */
export const WHOOP_SCOPES = [
	'read:recovery',
	'read:cycles',
	'read:workout',
	'read:sleep',
	'read:profile',
	'read:body_measurement',
	'offline',
] as const;

export type WhoopPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/**
	 * A WHOOP access token for the default tenant, used as is (WHOOP gives
	 * `expires_in`, about an hour). Left out, the plugin uses the tenant's
	 * OAuth tokens and refreshes them.
	 */
	key?: string;
	/**
	 * The default tenant's webhook signing secret: the app's client secret
	 * (WHOOP signs with it). Other tenants use the integration's
	 * `client_secret`, the same value, so this is only needed when the default
	 * tenant has no stored integration.
	 */
	webhookSecret?: string;
	/**
	 * The default tenant's WHOOP `user_id` (profile.get), for an app that
	 * stores no accounts: webhook events for any other member are not handed
	 * to the default tenant (Y104). Other tenants store `whoop_user_id` at
	 * sign-in.
	 */
	whoopUserId?: number | string;
	hooks?: InternalWhoopPlugin['hooks'];
	webhookHooks?: InternalWhoopPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof whoopEndpointsNested>;
};

/**
 * OAuth 2 with your own WHOOP app (`oauth_2`): its client id and secret sit on
 * the integration, and WHOOP signs webhooks with that client secret (X44).
 * With `managed`, Corsair Hub holds the app: it refreshes the tokens, and
 * checks each webhook's signature before handing the event on.
 * Each account stores its WHOOP user id (`whoop_user_id`, read from
 * profile.get at sign-in): webhook events route by it.
 */
export const whoopAuthConfig = {
	oauth_2: {
		account: ['whoop_user_id'] as const,
	},
	managed: {
		account: ['whoop_user_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type WhoopContext = CorsairPluginContext<
	typeof WhoopSchema,
	WhoopPluginOptions,
	undefined,
	typeof whoopAuthConfig
>;

export type WhoopKeyBuilderContext = KeyBuilderContext<
	WhoopPluginOptions,
	typeof whoopAuthConfig
>;

export type WhoopBoundEndpoints = BindEndpoints<typeof whoopEndpointsNested>;

export type WhoopEndpoints = {
	[Id in keyof WhoopEndpointOutputs]: CorsairEndpoint<
		WhoopContext,
		WhoopEndpointInputs[Id],
		WhoopEndpointOutputs[Id]
	>;
};

export type WhoopWebhooks = typeof whoopWebhooksNested;

export { whoopEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const whoopEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof whoopEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseWhoopPlugin<T extends WhoopPluginOptions> = CorsairPlugin<
	'whoop',
	typeof WhoopSchema,
	typeof whoopEndpointsNested,
	typeof whoopWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof whoopAuthConfig
>;

export type InternalWhoopPlugin = BaseWhoopPlugin<WhoopPluginOptions>;

export type ExternalWhoopPlugin<T extends WhoopPluginOptions> =
	BaseWhoopPlugin<T>;

/**
 * After sign-in, the account's WHOOP user id (`GET /v2/user/profile/basic`,
 * `user_id`): webhook events name it. The token response carries no user id,
 * so this asks the API. WHOOP allows 100 requests a minute for the whole app,
 * so a 429 or 5xx is retried once, after `X-RateLimit-Reset` when that is a
 * few seconds away (Y104). If it still fails, the error says so (core logs
 * it) and that member's events are refused as unrouted until
 * `keys.set_whoop_user_id` stores the id; they never go to another tenant.
 */
export async function resolveWhoopTenantLink(
	tokens: TokenResponse,
): Promise<WebhookTenantMatch | null> {
	const accessToken = tokens.access_token;
	if (!accessToken) return null;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(`${WHOOP_API_BASE}/v2/user/profile/basic`, {
			headers: {
				Accept: 'application/json',
				Authorization: `Bearer ${accessToken}`,
			},
			signal: AbortSignal.timeout(10_000),
		});
		if (response.ok) {
			const body = (await response.json()) as { user_id?: unknown };
			const id = toExternalId(body.user_id);
			if (!id)
				throw new Error(
					'WHOOP profile answered without a user_id; webhook events for this member are refused until keys.set_whoop_user_id stores it',
				);
			return { linkType: 'whoop_user_id', externalId: id };
		}
		const retryable = response.status === 429 || response.status >= 500;
		if (!retryable || attempt >= 2) {
			throw new Error(
				`WHOOP profile lookup failed (HTTP ${response.status}); webhook events for this member are refused until keys.set_whoop_user_id stores their user_id`,
			);
		}
		const reset = Number(response.headers.get('x-ratelimit-reset'));
		const wait =
			Number.isFinite(reset) && reset > 0 && reset <= 5 ? reset * 1000 : 1000;
		await new Promise((done) => setTimeout(done, wait));
	}
}

export function whoop<const T extends WhoopPluginOptions>(
	// Safe: every WhoopPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: WhoopPluginOptions & T = {} as WhoopPluginOptions & T,
): ExternalWhoopPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'whoop',
		schema: WhoopSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: whoopEndpointsNested,
		webhooks: whoopWebhooksNested,
		webhookSchemas: whoopWebhookSchemas,
		authConfig: whoopAuthConfig,
		oauthConfig: {
			providerName: 'WHOOP',
			authUrl: WHOOP_AUTH_URL,
			tokenUrl: WHOOP_TOKEN_URL,
			scopes: [...WHOOP_SCOPES],
			// WHOOP takes the client id and secret in the body.
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		endpointMeta: whoopEndpointMeta,
		endpointSchemas: whoopEndpointSchemas,
		pluginWebhookMatcher: matchWhoopWebhook,
		pluginTenantWebhookMatcher: matchWhoopTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveWhoopTenantLink,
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
		keyBuilder: async (ctx: WhoopKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			const authType = ctx.authType ?? options.authType;
			if (source === 'webhook') {
				// Only Hub holds a managed app's secret, so nothing here can check a
				// managed event Hub didn't.
				if (authType === 'managed') return '';
				// WHOOP signs with the app's client secret: the option for the
				// default tenant (X54), else the integration's `client_secret`.
				if (isDefaultTenant && options.webhookSecret) {
					return options.webhookSecret;
				}
				const keys = ctx.keys;
				if (keys && 'get_integration_credentials' in keys) {
					return (
						(await tryGetStoredKey(
							async () =>
								(await keys.get_integration_credentials()).client_secret ??
								null,
						)) ?? ''
					);
				}
				return '';
			}
			if (source !== 'endpoint') return '';
			// A key in options is a token the caller supplied. It never stands in
			// for a Hub-managed connection, or for a stored account that was named:
			// disconnecting that account would end the other member's access.
			if (
				isDefaultTenant &&
				options.key &&
				authType !== 'managed' &&
				!ctx.hasExplicitAccount
			) {
				return options.key;
			}
			if (ctx.authType === 'managed') {
				return resolveManagedAccessToken(ctx, 'whoop');
			}
			if (authType === 'managed' || !ctx.keys) {
				throw new AuthMissingError('whoop', authType);
			}
			// Access tokens last `expires_in` (about an hour) and each refresh
			// token works once; WHOOP's refresh request also names the `offline`
			// scope (developer.whoop.com/docs/developing/oauth, Y41).
			return getOAuthAccessToken(ctx, {
				plugin: 'whoop',
				tokenUrl: WHOOP_TOKEN_URL,
				tokenAuthMethod: 'body',
				extraParams: { scope: 'offline' },
			});
		},
		revokeAccount: async (ctx: RevokeAccountContext, { signal }) =>
			revokeWhoopAccess(ctx.key, signal),
	} satisfies InternalWhoopPlugin;
}

export {
	createWhoopOperation,
	getWhoopInputSchema,
	getWhoopOutputSchema,
	getWhoopResultSchema,
	WHOOP_OPERATION_IDS,
} from './endpoints';
export type {
	WhoopEndpointInputs,
	WhoopEndpointOutputs,
	WhoopJsonValue,
	WhoopOperationId,
} from './endpoints/types';
export {
	WhoopEndpointInputSchemas,
	WhoopEndpointOutputSchemas,
} from './endpoints/types';
export type { WhoopRevokeResult } from './revoke';
export { revokeWhoopAccess } from './revoke';
export { WHOOP_API_BASE } from './target';
export { verifyWhoopSignature } from './webhooks';
