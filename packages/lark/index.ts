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
import type { LarkRegion } from './auth';
import {
	createLarkTokenResolver,
	larkAuthorizeUrl,
	larkOAuthTokenUrl,
	larkRegionFor,
	parseLarkRegion,
	resolveLarkOAuthTenantLink,
	tryGetStoredKey,
} from './auth';
import {
	larkEndpointMeta as generatedEndpointMeta,
	larkEndpointSchemas,
	larkEndpointsNested,
} from './endpoints/catalog';
import type {
	LarkEndpointInputs,
	LarkEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LarkSchema } from './schema';
import {
	larkWebhookSchemas,
	larkWebhooksNested,
	matchLarkTenant,
	matchLarkWebhook,
} from './webhooks';

export type LarkPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/**
	 * A custom app's App ID and App Secret (Lark Developer Console, Credentials
	 * & Basic Info). The plugin exchanges them for an app (tenant) access token,
	 * keeps it per tenant and mints a new one before it expires. Default tenant
	 * only; left out, the plugin reads the account's stored `app_id` and
	 * `api_key` (the App Secret).
	 */
	appId?: string;
	appSecret?: string;
	/** An access token you mint yourself (`t-…` or `u-…`), sent as is. Default tenant only. */
	key?: string;
	/**
	 * `lark` (open.larksuite.com, the default) or `feishu` (open.feishu.cn):
	 * the platform the app was created on. With `oauth_2` it applies to every
	 * tenant (one app, one region) and decides the sign-in page, token
	 * exchange, refresh and API host alike. With `api_key` an account's
	 * stored `region` wins over it.
	 */
	region?: LarkRegion;
	/**
	 * Scopes the `oauth_2` sign-in asks for besides `offline_access` (which
	 * Lark needs to return a refresh token). Each must be enabled for the app
	 * in the Developer Console; Lark adds them to what the user granted before.
	 */
	scopes?: readonly string[];
	/**
	 * The app's Verification Token and, when event encryption is on, its
	 * Encrypt Key (Developer Console, Events & Callbacks, Encryption
	 * Strategy), one per line. Default tenant only; left out, the
	 * plugin reads the integration's `webhook_secret` (`oauth_2`) or the
	 * account's stored webhook signature (`api_key`).
	 */
	webhookSecret?: string;
	hooks?: InternalLarkPlugin['hooks'];
	webhookHooks?: InternalLarkPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof larkEndpointsNested>;
};

/**
 * `api_key` is a custom app (self-built, one organization): the account
 * stores the App Secret as `api_key`, the App ID as `app_id` (webhook events
 * are routed to the account by it) and, for a Feishu app, `region`.
 * `oauth_2` is a user's sign-in through your own Lark app: the app's event
 * secrets belong to the app, so they live on the integration
 * (`webhook_secret`), and the account stores the user's `open_id` (read at
 * sign-in), which routes the user's own events to their tenant.
 */
export const larkAuthConfig = {
	api_key: { account: ['app_id', 'region'] as const },
	oauth_2: {
		integration: ['webhook_secret'] as const,
		account: ['open_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type LarkContext = CorsairPluginContext<
	typeof LarkSchema,
	LarkPluginOptions,
	undefined,
	typeof larkAuthConfig
>;

export type LarkKeyBuilderContext = KeyBuilderContext<
	LarkPluginOptions,
	typeof larkAuthConfig
>;

export type LarkBoundEndpoints = BindEndpoints<typeof larkEndpointsNested>;

export type LarkEndpoints = {
	[Id in keyof LarkEndpointOutputs]: CorsairEndpoint<
		LarkContext,
		LarkEndpointInputs[Id],
		LarkEndpointOutputs[Id]
	>;
};

export { larkEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const larkEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof larkEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

/** Lark returns a refresh token only when the sign-in asks for `offline_access`. */
export const LARK_OFFLINE_SCOPE = 'offline_access';

export type BaseLarkPlugin<T extends LarkPluginOptions> = CorsairPlugin<
	'lark',
	typeof LarkSchema,
	typeof larkEndpointsNested,
	typeof larkWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof larkAuthConfig
>;

export type InternalLarkPlugin = BaseLarkPlugin<LarkPluginOptions>;

export type ExternalLarkPlugin<T extends LarkPluginOptions> = BaseLarkPlugin<T>;

export function lark<const T extends LarkPluginOptions>(
	// Safe: every LarkPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LarkPluginOptions & T = {} as LarkPluginOptions & T,
): ExternalLarkPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	// A typo in `region` fails here, before any credential goes to a host.
	const appRegion = parseLarkRegion(options.region, 'region option') ?? 'lark';
	const resolveToken = createLarkTokenResolver();
	return {
		id: 'lark',
		schema: LarkSchema,
		options: options,
		hooks: options.hooks,
		endpoints: larkEndpointsNested,
		webhooks: larkWebhooksNested,
		webhookSchemas: larkWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: larkAuthConfig,
		oauthConfig: {
			providerName: 'Lark',
			authUrl: larkAuthorizeUrl(appRegion),
			tokenUrl: larkOAuthTokenUrl(appRegion),
			scopes: [
				LARK_OFFLINE_SCOPE,
				...(options.scopes ?? []).filter(
					(scope) => scope !== LARK_OFFLINE_SCOPE,
				),
			],
			tokenAuthMethod: 'body',
		},
		endpointMeta: larkEndpointMeta,
		endpointSchemas: larkEndpointSchemas,
		pluginWebhookMatcher: matchLarkWebhook,
		pluginTenantWebhookMatcher: matchLarkTenant,
		oauthWebhookTenantLinkResolver: (tokens) =>
			resolveLarkOAuthTenantLink(tokens, appRegion),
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
		keyBuilder: async (ctx: LarkKeyBuilderContext, source) => {
			// Plugin options belong to the default tenant; every other tenant uses
			// its own stored values.
			const tenant = ctx.tenantId ?? 'default';
			const local = tenant === 'default' ? options : undefined;
			if (source === 'webhook') {
				if (local?.webhookSecret) return local.webhookSecret;
				const keys = ctx.keys;
				if (
					ctx.authType === 'oauth_2' &&
					keys &&
					'get_integration_credentials' in keys
				) {
					const appSecret = await tryGetStoredKey(
						async () =>
							(await keys.get_integration_credentials()).webhook_secret ?? null,
					);
					if (appSecret) return appSecret;
				}
				return (
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ?? ''
				);
			}
			if (source !== 'endpoint') return '';
			if (local?.key) return local.key;
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'lark',
					tokenUrl: larkOAuthTokenUrl(appRegion),
					tokenAuthMethod: 'body',
					// The refresh request is JSON (authentication-management/access-token/refresh-user-access-token).
					bodyFormat: 'json',
				});
			}
			const explicit =
				local?.appId !== undefined || local?.appSecret !== undefined;
			const [appId, appSecret] = explicit
				? [local?.appId, local?.appSecret]
				: await Promise.all([
						tryGetStoredKey(() => ctx.keys?.get_app_id?.()),
						tryGetStoredKey(() => ctx.keys?.get_api_key()),
					]);
			// No credential (or half of one): AuthMissingError makes core ask the
			// tenant to connect.
			if (!appId || !appSecret) throw new AuthMissingError('lark', 'api_key');
			const region = await larkRegionFor({
				tenantId: ctx.tenantId,
				options,
				keys: ctx.keys,
			});
			const credential = { appId, appSecret, region };
			// After a 401 on a read, core calls this and retries once; a token Lark
			// refused was forgotten by the client, so this mints a new one.
			(ctx as Record<string, unknown>)._refreshAuth = () =>
				resolveToken(tenant, credential);
			return resolveToken(tenant, credential);
		},
	} satisfies InternalLarkPlugin;
}

export type { LarkRegion } from './auth';
export {
	createLarkTokenResolver,
	forgetLarkTenantToken,
	LARK_REGIONS,
	larkApiBase,
	larkAuthorizeUrl,
	larkOAuthTokenUrl,
	larkTenantTokenUrl,
	resolveLarkOAuthTenantLink,
} from './auth';
export {
	createLarkOperation,
	getLarkInputSchema,
	getLarkOutputSchema,
	LARK_OPERATION_IDS,
} from './endpoints';
export type {
	LarkEndpointInputs,
	LarkEndpointOutputs,
	LarkJsonValue,
	LarkOperationId,
} from './endpoints/types';
export {
	LarkEndpointInputSchemas,
	LarkEndpointOutputSchemas,
} from './endpoints/types';
export {
	decryptLarkEvent,
	larkWebhookSecrets,
	matchLarkTenant,
	matchLarkWebhook,
	verifyLarkSignature,
} from './webhooks';
