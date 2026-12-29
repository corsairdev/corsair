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
	redditAdsEndpointMeta as generatedEndpointMeta,
	redditAdsEndpointSchemas,
	redditAdsEndpointsNested,
} from './endpoints/catalog';
import type {
	RedditAdsEndpointInputs,
	RedditAdsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { RedditAdsSchema } from './schema';

/** Reddit's OAuth endpoints (the Ads API signs in through reddit.com). */
export const REDDIT_ADS_AUTH_URL = 'https://www.reddit.com/api/v1/authorize';
export const REDDIT_ADS_TOKEN_URL =
	'https://www.reddit.com/api/v1/access_token';

/**
 * The scopes the operations need (the spec's security per route): `adsread`
 * for reads, `adsedit` for changes, `adsconversions` for
 * pixels.sendConversionEvents and `adsdatadeletion` for the data deletion jobs.
 */
export const REDDIT_ADS_SCOPES = [
	'adsread',
	'adsedit',
	'adsconversions',
	'adsdatadeletion',
] as const;

export type RedditAdsPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/**
	 * An access token for the default tenant, used as is (Reddit access tokens
	 * last an hour). Left out, the plugin uses the tenant's OAuth tokens and
	 * refreshes them.
	 */
	key?: string;
	/**
	 * The User-Agent sent on every call. Reddit throttles default agents and
	 * asks for `<platform>:<app id>:<version> (by /u/<username>)`. It
	 * describes the app, so it applies to every tenant.
	 */
	userAgent?: string;
	hooks?: InternalRedditAdsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof redditAdsEndpointsNested>;
};

/**
 * OAuth 2 with your own Reddit app (`oauth_2`): store the app's client id and
 * secret on the integration; each tenant signs in with the Reddit account
 * that has access to its ad accounts.
 */
export const redditAdsAuthConfig = {
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type RedditAdsContext = CorsairPluginContext<
	typeof RedditAdsSchema,
	RedditAdsPluginOptions,
	undefined,
	typeof redditAdsAuthConfig
>;

export type RedditAdsKeyBuilderContext = KeyBuilderContext<
	RedditAdsPluginOptions,
	typeof redditAdsAuthConfig
>;

export type RedditAdsBoundEndpoints = BindEndpoints<
	typeof redditAdsEndpointsNested
>;

export type RedditAdsEndpoints = {
	[Id in keyof RedditAdsEndpointOutputs]: CorsairEndpoint<
		RedditAdsContext,
		RedditAdsEndpointInputs[Id],
		RedditAdsEndpointOutputs[Id]
	>;
};

export { redditAdsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const redditAdsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof redditAdsEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseRedditAdsPlugin<T extends RedditAdsPluginOptions> =
	CorsairPlugin<
		'redditads',
		typeof RedditAdsSchema,
		typeof redditAdsEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof redditAdsAuthConfig
	>;

export type InternalRedditAdsPlugin =
	BaseRedditAdsPlugin<RedditAdsPluginOptions>;

export type ExternalRedditAdsPlugin<T extends RedditAdsPluginOptions> =
	BaseRedditAdsPlugin<T>;

export function redditads<const T extends RedditAdsPluginOptions>(
	// Safe: every RedditAdsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: RedditAdsPluginOptions & T = {} as RedditAdsPluginOptions &
		T,
): ExternalRedditAdsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'redditads',
		schema: RedditAdsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: redditAdsEndpointsNested,
		webhooks: {},
		authConfig: redditAdsAuthConfig,
		oauthConfig: {
			providerName: 'Reddit Ads',
			authUrl: REDDIT_ADS_AUTH_URL,
			tokenUrl: REDDIT_ADS_TOKEN_URL,
			scopes: [...REDDIT_ADS_SCOPES],
			// Reddit takes the app's id and secret as HTTP Basic, and returns a
			// refresh token only for `duration=permanent`.
			tokenAuthMethod: 'basic',
			authParams: { duration: 'permanent' },
			requiresRegisteredRedirect: true,
		},
		endpointMeta: redditAdsEndpointMeta,
		endpointSchemas: redditAdsEndpointSchemas,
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
		keyBuilder: async (ctx: RedditAdsKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The `key` option serves the default tenant only (X54).
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				return options.key;
			}
			if (!ctx.keys) throw new AuthMissingError('redditads', 'oauth_2');
			// Access tokens last an hour; core refreshes them with the stored
			// refresh token, sending the app's id and secret as HTTP Basic.
			return getOAuthAccessToken(ctx, {
				plugin: 'redditads',
				tokenUrl: REDDIT_ADS_TOKEN_URL,
				tokenAuthMethod: 'basic',
			});
		},
	} satisfies InternalRedditAdsPlugin;
}

export {
	createRedditAdsOperation,
	getRedditAdsInputSchema,
	getRedditAdsOutputSchema,
	getRedditAdsResultSchema,
	REDDIT_ADS_OPERATION_IDS,
} from './endpoints';
export type {
	RedditAdsEndpointInputs,
	RedditAdsEndpointOutputs,
	RedditAdsJsonValue,
	RedditAdsOperationId,
} from './endpoints/types';
export {
	RedditAdsEndpointInputSchemas,
	RedditAdsEndpointOutputSchemas,
} from './endpoints/types';
export {
	REDDIT_ADS_API_BASE,
	REDDIT_ADS_DEFAULT_USER_AGENT,
} from './target';
