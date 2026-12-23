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
	tiktokEndpointMeta as generatedEndpointMeta,
	tiktokEndpointSchemas,
	tiktokEndpointsNested,
} from './endpoints/catalog';
import type {
	TikTokEndpointInputs,
	TikTokEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TikTokSchema } from './schema';
import {
	matchTikTokTenantWebhook,
	matchTikTokWebhook,
	protectTikTokWebhookHooks,
	resolveTikTokOAuthWebhookTenantLink,
	tiktokWebhookSchemas,
	tiktokWebhooks,
} from './webhooks';

export type TikTokPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Override the requested TikTok OAuth scopes (`oauth_2`). Hub picks them for `managed`. */
	scopes?: string[];
	/** A TikTok user access token (valid for 2 hours) for manual authentication. */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://open.tiktokapis.com/v2.
	 */
	baseUrl?: string;
	hooks?: InternalTikTokPlugin['hooks'];
	webhookHooks?: InternalTikTokPlugin['webhookHooks'];
	/**
	 * The default tenant's client secret that signs webhook deliveries
	 * (`TikTok-Signature`). With `oauth_2` it defaults to the connected app's
	 * client secret. With `api_key` there is none to fall back on: set this,
	 * or store the secret as the account's `webhook_signature` (named tenants
	 * always do), or every delivery is refused with 401. It wins over a stored
	 * `webhook_signature` and the client secret, so update or remove it when
	 * the secret changes.
	 */
	webhookSecret?: string;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof tiktokEndpointsNested>;
};

/**
 * Sign-in through Corsair's TikTok app (`managed`), OAuth authorization code
 * with your own TikTok app (`oauth_2`), or a manually issued access token
 * (`api_key`).
 */
export const tiktokAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type TikTokContext = CorsairPluginContext<
	typeof TikTokSchema,
	TikTokPluginOptions,
	undefined,
	typeof tiktokAuthConfig
>;

export type TikTokKeyBuilderContext = KeyBuilderContext<
	TikTokPluginOptions,
	typeof tiktokAuthConfig
>;

export type TikTokBoundEndpoints = BindEndpoints<typeof tiktokEndpointsNested>;

export type TikTokEndpoints = {
	[Id in keyof TikTokEndpointOutputs]: CorsairEndpoint<
		TikTokContext,
		TikTokEndpointInputs[Id],
		TikTokEndpointOutputs[Id]
	>;
};

export { tiktokEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const tiktokEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof tiktokEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;
const tokenUrl = 'https://open.tiktokapis.com/v2/oauth/token/';
/** TikTok scopes that cover every operation in this plugin. An app outside sandbox mode needs TikTok's app review for each, and posts stay private until TikTok audits the app. */
export const TIKTOK_DEFAULT_SCOPES = [
	'user.info.basic',
	'user.info.profile',
	'user.info.stats',
	'video.list',
	'video.publish',
	'video.upload',
] as const;
const defaultScopes = TIKTOK_DEFAULT_SCOPES;
// TikTok reads one comma-separated `scope` value; core joins list entries with spaces,
// so the list goes out as a single entry.

export type BaseTikTokPlugin<T extends TikTokPluginOptions> = CorsairPlugin<
	'tiktok',
	typeof TikTokSchema,
	typeof tiktokEndpointsNested,
	typeof tiktokWebhooks,
	T,
	typeof defaultAuthType,
	typeof tiktokAuthConfig
>;

export type InternalTikTokPlugin = BaseTikTokPlugin<TikTokPluginOptions>;

export type ExternalTikTokPlugin<T extends TikTokPluginOptions> =
	BaseTikTokPlugin<T>;

/**
 * The auth type a `key` option picks: `api_key` for a non-empty key, the
 * default for an empty one, and either for a key typed only as `string` or
 * one that may be left out (unless it can only be empty).
 */
type TikTokKeyAuthType<T> = T extends { key: infer Key }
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
export type TikTokAuthTypeFor<T extends TikTokPluginOptions> = T extends {
	authType: infer Chosen extends NonNullable<TikTokPluginOptions['authType']>;
}
	? Chosen
	: 'authType' extends keyof T
		? NonNullable<T['authType']> | TikTokKeyAuthType<T>
		: TikTokKeyAuthType<T>;

export function tiktok<
	// No options passed: nothing to infer, so nothing is picked but the default.
	const T extends TikTokPluginOptions = Record<never, never>,
>(
	// Safe: every TikTokPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: T = {} as T,
): ExternalTikTokPlugin<
	Omit<T, 'authType'> & { authType: TikTokAuthTypeFor<T> }
> {
	// The runtime choice below is the one TikTokAuthTypeFor<T> names; the
	// picked type replaces the passed `authType` rather than intersecting it.
	const options = {
		...incomingOptions,
		authType:
			incomingOptions.authType ??
			(incomingOptions.key ? 'api_key' : defaultAuthType),
	} as TikTokPluginOptions & T & { authType: TikTokAuthTypeFor<T> };
	return {
		id: 'tiktok',
		schema: TikTokSchema,
		options: options,
		hooks: options.hooks,
		endpoints: tiktokEndpointsNested,
		webhooks: tiktokWebhooks,
		webhookSchemas: tiktokWebhookSchemas,
		webhookHooks: protectTikTokWebhookHooks(options.webhookHooks),
		authConfig: tiktokAuthConfig,
		oauthConfig: {
			providerName: 'TikTok',
			authUrl: 'https://www.tiktok.com/v2/auth/authorize/',
			tokenUrl,
			tokenAuthMethod: 'body',
			scopes: [(options.scopes ?? [...defaultScopes]).join(',')],
		},
		endpointMeta: tiktokEndpointMeta,
		endpointSchemas: tiktokEndpointSchemas,
		pluginWebhookMatcher: matchTikTokWebhook,
		pluginTenantWebhookMatcher: matchTikTokTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveTikTokOAuthWebhookTenantLink,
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
		keyBuilder: async (ctx: TikTokKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				// The option is the default tenant's; a named tenant uses its own app's secret.
				if (isDefaultTenant && options.webhookSecret) {
					return options.webhookSecret;
				}
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (stored) return stored;
				if (ctx.authType === 'oauth_2') {
					const credentials = await ctx.keys.get_integration_credentials();
					return credentials.client_secret ?? '';
				}
				return '';
			}
			if (source !== 'endpoint') return '';
			// Hub holds Corsair's app secret and renews the 2-hour token there,
			// keeping the refresh token TikTok rotates on each renewal.
			if (ctx.authType === 'managed') {
				return resolveManagedAccessToken(ctx, 'tiktok');
			}
			if (ctx.authType === 'oauth_2') {
				// TikTok reads the app id as `client_key`; core's refresh also sends
				// `client_id`, which TikTok ignores once `client_key` is there.
				const credentials = await ctx.keys.get_integration_credentials();
				return getOAuthAccessToken(ctx, {
					plugin: 'tiktok',
					tokenUrl,
					tokenAuthMethod: 'body',
					...(credentials.client_id
						? { extraParams: { client_key: credentials.client_id } }
						: {}),
				});
			}
			// Core leaves authType off the context when no database is configured.
			// A managed plugin never falls back to a key passed in options.
			if (options.authType === 'managed') {
				throw new AuthMissingError('tiktok', 'managed');
			}
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('tiktok', 'api_key');
			return storedKey;
		},
	} satisfies InternalTikTokPlugin;
}

export {
	createTikTokOperation,
	getTikTokInputSchema,
	getTikTokOutputSchema,
	TIKTOK_OPERATION_IDS,
} from './endpoints';
export type {
	TikTokEndpointInputs,
	TikTokEndpointOutputs,
	TikTokJsonValue,
	TikTokOperationId,
} from './endpoints/types';
export {
	TikTokEndpointInputSchemas,
	TikTokEndpointOutputSchemas,
} from './endpoints/types';
