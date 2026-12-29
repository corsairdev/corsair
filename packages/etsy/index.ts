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
import { baseUrlOf, tryGetStoredKey } from './client';
import {
	etsyEndpointSchemas,
	etsyEndpointsNested,
	etsyEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	EtsyEndpointInputs,
	EtsyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { EtsySchema } from './schema';
import { rememberEtsyShop } from './shop-link';
import {
	etsyWebhookSchemas,
	etsyWebhooks,
	matchEtsyTenantWebhook,
	matchEtsyWebhook,
	protectEtsyWebhookHooks,
} from './webhooks';

export type EtsyPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Override the requested Etsy OAuth scopes. */
	scopes?: string[];
	/** Etsy's app key, `keystring:shared_secret` from Your Apps, for manual authentication (public routes only). */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://api.etsy.com/v3/application.
	 */
	baseUrl?: string;
	hooks?: InternalEtsyPlugin['hooks'];
	webhookHooks?: InternalEtsyPlugin['webhookHooks'];
	/**
	 * The default tenant's webhook signing secret(s): the `whsec_` secret of
	 * each Webhook Portal endpoint, separated by spaces. They belong to the
	 * Etsy app, so `oauth_2` stores them on the integration as `webhook_secret`
	 * (next to the client id and secret) for every account; an `api_key`
	 * account, which core gives no integration fields, stores them as its
	 * `webhook_signature`.
	 */
	webhookSecret?: string;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof etsyEndpointsNested>;
};

/**
 * The shop the account is connected to (`shop_id`): webhook deliveries route
 * by it. An `oauth_2` account stores it from `users.getMe` on its first call,
 * together with the Etsy user it belongs to in one value (`shop_link`,
 * `<user_id>:<shop_id>`, which deliveries are checked against), and looks it
 * up again when a reconnect brings another user. Set `shop_id` yourself for an
 * `api_key` account that receives webhooks.
 */
export const ETSY_ACCOUNT_FIELDS = ['shop_id', 'shop_link'] as const;

/**
 * The connected app's `keystring:shared_secret`, which Etsy wants on every
 * request. Corsair Hub delivers it with the tokens when the sign-in used the
 * person's own app kept in Hub; a self-hosted app reads its client id and
 * secret from the integration instead and leaves this empty.
 */
export const ETSY_OAUTH_ACCOUNT_FIELDS = [
	...ETSY_ACCOUNT_FIELDS,
	'oauth_app_key',
] as const;

/** OAuth authorization code with PKCE and your own Etsy app (`oauth_2`), or the app key alone for Etsy's public routes (`api_key`). */
export const etsyAuthConfig = {
	api_key: { account: ETSY_ACCOUNT_FIELDS },
	// The Webhook Portal secrets belong to the app, like the client secret.
	oauth_2: {
		integration: ['webhook_secret'],
		account: ETSY_OAUTH_ACCOUNT_FIELDS,
	},
} as const satisfies PluginAuthConfig;

export type EtsyContext = CorsairPluginContext<
	typeof EtsySchema,
	EtsyPluginOptions,
	undefined,
	typeof etsyAuthConfig
>;

export type EtsyKeyBuilderContext = KeyBuilderContext<
	EtsyPluginOptions,
	typeof etsyAuthConfig
>;

export type EtsyBoundEndpoints = BindEndpoints<typeof etsyEndpointsNested>;

export type EtsyEndpoints = {
	[Id in keyof EtsyEndpointOutputs]: CorsairEndpoint<
		EtsyContext,
		EtsyEndpointInputs[Id],
		EtsyEndpointOutputs[Id]
	>;
};

export { etsyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const etsyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof etsyEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://api.etsy.com/v3/public/oauth/token';
/** Etsy scopes that cover every operation in this plugin (profile_r, profile_w and address_w have no route here). A Seller App gets them for its own shop; other sellers need Etsy's Commercial Access review. */
export const ETSY_DEFAULT_SCOPES = [
	'address_r',
	'email_r',
	'listings_d',
	'listings_r',
	'listings_w',
	'shops_r',
	'shops_w',
	'transactions_r',
	'transactions_w',
] as const;
const defaultScopes = ETSY_DEFAULT_SCOPES;

export type BaseEtsyPlugin<T extends EtsyPluginOptions> = CorsairPlugin<
	'etsy',
	typeof EtsySchema,
	typeof etsyEndpointsNested,
	typeof etsyWebhooks,
	T,
	typeof defaultAuthType,
	typeof etsyAuthConfig
>;

export type InternalEtsyPlugin = BaseEtsyPlugin<EtsyPluginOptions>;

export type ExternalEtsyPlugin<T extends EtsyPluginOptions> = BaseEtsyPlugin<T>;

/**
 * The auth type a `key` option picks: `api_key` for a non-empty key, the
 * default for an empty one, and either for a key typed only as `string` or
 * one that may be left out (unless it can only be empty).
 */
type EtsyKeyAuthType<T> = T extends { key: infer Key }
	? Key extends ''
		? typeof defaultAuthType
		: string extends Key
			? 'api_key' | typeof defaultAuthType
			: Key extends string
				? 'api_key'
				: typeof defaultAuthType
	: 'key' extends keyof T
		? [NonNullable<T[Extract<'key', keyof T>]>] extends ['']
			? typeof defaultAuthType
			: 'api_key' | typeof defaultAuthType
		: typeof defaultAuthType;

/**
 * The auth type the factory picks: the one passed, `api_key` when a non-empty
 * `key` is passed, otherwise {@link defaultAuthType}. An `authType` that may be
 * left out keeps every outcome (options typed as the plugin's options type
 * keep them all); an explicit `undefined` counts as unset.
 */
export type EtsyAuthTypeFor<T extends EtsyPluginOptions> = T extends {
	authType: infer Chosen extends NonNullable<EtsyPluginOptions['authType']>;
}
	? Chosen
	: 'authType' extends keyof T
		? NonNullable<T['authType']> | EtsyKeyAuthType<T>
		: EtsyKeyAuthType<T>;

export function etsy<
	// No options passed: nothing to infer, so nothing is picked but the default.
	const T extends EtsyPluginOptions = Record<never, never>,
>(
	// Safe: every EtsyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: T = {} as T,
): ExternalEtsyPlugin<Omit<T, 'authType'> & { authType: EtsyAuthTypeFor<T> }> {
	// The runtime choice below is the one EtsyAuthTypeFor<T> names; the
	// picked type replaces the passed `authType` rather than intersecting it.
	const options = {
		...incomingOptions,
		authType:
			incomingOptions.authType ??
			(incomingOptions.key ? 'api_key' : defaultAuthType),
	} as EtsyPluginOptions & T & { authType: EtsyAuthTypeFor<T> };
	return {
		id: 'etsy',
		schema: EtsySchema,
		options: options,
		hooks: options.hooks,
		endpoints: etsyEndpointsNested,
		webhooks: etsyWebhooks,
		webhookSchemas: etsyWebhookSchemas,
		webhookHooks: protectEtsyWebhookHooks(options.webhookHooks),
		authConfig: etsyAuthConfig,
		oauthConfig: {
			providerName: 'Etsy',
			authUrl: 'https://www.etsy.com/oauth/connect',
			tokenUrl,
			tokenAuthMethod: 'body',
			scopes: [...(options.scopes ?? defaultScopes)],
			pkce: true,
		},
		endpointMeta: etsyEndpointMeta,
		endpointSchemas: etsyEndpointSchemas,
		pluginWebhookMatcher: matchEtsyWebhook,
		pluginTenantWebhookMatcher: matchEtsyTenantWebhook,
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
		keyBuilder: async (ctx: EtsyKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				// The Webhook Portal secrets belong to the Etsy app: the option for the
				// default tenant, else the integration's `webhook_secret` for any
				// oauth_2 account, else (api_key accounts) the account's own.
				if (isDefaultTenant && options.webhookSecret) {
					return options.webhookSecret;
				}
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
			if (ctx.authType === 'oauth_2') {
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'etsy',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
				await rememberEtsyShop(
					ctx.keys,
					token,
					baseUrlOf({ key: token, tenantId: ctx.tenantId, options }),
					ctx.tenantId,
				);
				return token;
			}
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('etsy', 'api_key');
			return storedKey;
		},
	} satisfies InternalEtsyPlugin;
}

export {
	createEtsyOperation,
	ETSY_OPERATION_IDS,
	getEtsyInputSchema,
	getEtsyOutputSchema,
} from './endpoints';
export type {
	EtsyEndpointInputs,
	EtsyEndpointOutputs,
	EtsyJsonValue,
	EtsyOperationId,
} from './endpoints/types';
export {
	EtsyEndpointInputSchemas,
	EtsyEndpointOutputSchemas,
} from './endpoints/types';
