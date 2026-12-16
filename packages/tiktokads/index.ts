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
	tiktokadsEndpointMeta as generatedEndpointMeta,
	tiktokadsEndpointSchemas,
	tiktokadsEndpointsNested,
} from './endpoints/catalog';
import type {
	TikTokAdsEndpointInputs,
	TikTokAdsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TikTokAdsSchema } from './schema';

export type TikTokAdsPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Override the requested TikTok Ads OAuth scopes. */
	scopes?: string[];
	/** A TikTok for Business long-term access token (Marketing API) for manual authentication. */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://business-api.tiktok.com/open_api/v1.3.
	 */
	baseUrl?: string;
	hooks?: InternalTikTokAdsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof tiktokadsEndpointsNested>;
};

/**
 * Corsair's TikTok for Business app through Hub (`managed`), your own app
 * (`oauth_2`), or a manually issued access token (`api_key`).
 */
export const tiktokadsAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type TikTokAdsContext = CorsairPluginContext<
	typeof TikTokAdsSchema,
	TikTokAdsPluginOptions,
	undefined,
	typeof tiktokadsAuthConfig
>;

export type TikTokAdsKeyBuilderContext = KeyBuilderContext<
	TikTokAdsPluginOptions,
	typeof tiktokadsAuthConfig
>;

export type TikTokAdsBoundEndpoints = BindEndpoints<
	typeof tiktokadsEndpointsNested
>;

export type TikTokAdsEndpoints = {
	[Id in keyof TikTokAdsEndpointOutputs]: CorsairEndpoint<
		TikTokAdsContext,
		TikTokAdsEndpointInputs[Id],
		TikTokAdsEndpointOutputs[Id]
	>;
};

export { tiktokadsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const tiktokadsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof tiktokadsEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;
const tokenUrl = 'https://business-api.tiktok.com/open_api/v1.3/oauth/token/';
/** TikTok for Business sets scopes on the developer app (Scope of permission), not in the sign-in link; the token carries the app's approved scopes. */
export const TIKTOKADS_DEFAULT_SCOPES: readonly string[] = [];
const defaultScopes = TIKTOKADS_DEFAULT_SCOPES;

export type BaseTikTokAdsPlugin<T extends TikTokAdsPluginOptions> =
	CorsairPlugin<
		'tiktokads',
		typeof TikTokAdsSchema,
		typeof tiktokadsEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof tiktokadsAuthConfig
	>;

export type InternalTikTokAdsPlugin =
	BaseTikTokAdsPlugin<TikTokAdsPluginOptions>;

export type ExternalTikTokAdsPlugin<T extends TikTokAdsPluginOptions> =
	BaseTikTokAdsPlugin<T>;

/**
 * The auth type a `key` option picks: `api_key` for a non-empty key, the
 * default for an empty one, and either for a key typed only as `string` or
 * one that may be left out (unless it can only be empty).
 */
type TikTokAdsKeyAuthType<T> = T extends { key: infer Key }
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
export type TikTokAdsAuthTypeFor<T extends TikTokAdsPluginOptions> = T extends {
	authType: infer Chosen extends NonNullable<
		TikTokAdsPluginOptions['authType']
	>;
}
	? Chosen
	: 'authType' extends keyof T
		? NonNullable<T['authType']> | TikTokAdsKeyAuthType<T>
		: TikTokAdsKeyAuthType<T>;

export function tiktokads<
	// No options passed: nothing to infer, so nothing is picked but the default.
	const T extends TikTokAdsPluginOptions = Record<never, never>,
>(
	// Safe: every TikTokAdsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: T = {} as T,
): ExternalTikTokAdsPlugin<
	Omit<T, 'authType'> & { authType: TikTokAdsAuthTypeFor<T> }
> {
	// The runtime choice below is the one TikTokAdsAuthTypeFor<T> names; the
	// picked type replaces the passed `authType` rather than intersecting it.
	const options = {
		...incomingOptions,
		authType:
			incomingOptions.authType ??
			(incomingOptions.key ? 'api_key' : defaultAuthType),
	} as TikTokAdsPluginOptions & T & { authType: TikTokAdsAuthTypeFor<T> };
	return {
		id: 'tiktokads',
		schema: TikTokAdsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: tiktokadsEndpointsNested,
		webhooks: {},
		authConfig: tiktokadsAuthConfig,
		oauthConfig: {
			providerName: 'TikTok for Business',
			authUrl: 'https://business-api.tiktok.com/portal/auth',
			tokenUrl,
			tokenAuthMethod: 'body',
			scopes: [...(options.scopes ?? defaultScopes)],
		},
		endpointMeta: tiktokadsEndpointMeta,
		endpointSchemas: tiktokadsEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: TikTokAdsKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source !== 'endpoint') return '';
			// Hub exchanges the auth_code for a long-term advertiser token
			// (/oauth2/access_token/): it has no expiry and no refresh token, so
			// a revoked one asks the tenant to authorize again.
			if (ctx.authType === 'managed') {
				if (!ctx.keys) throw new AuthMissingError('tiktokads', 'managed');
				return resolveManagedAccessToken(ctx, 'tiktokads');
			}
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'tiktokads',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('tiktokads', 'api_key');
			return storedKey;
		},
	} satisfies InternalTikTokAdsPlugin;
}

export {
	createTikTokAdsOperation,
	getTikTokAdsInputSchema,
	getTikTokAdsOutputSchema,
	TIKTOKADS_OPERATION_IDS,
} from './endpoints';
export type {
	TikTokAdsEndpointInputs,
	TikTokAdsEndpointOutputs,
	TikTokAdsJsonValue,
	TikTokAdsOperationId,
} from './endpoints/types';
export {
	TikTokAdsEndpointInputSchemas,
	TikTokAdsEndpointOutputSchemas,
} from './endpoints/types';
