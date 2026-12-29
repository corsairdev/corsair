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
	garminEndpointSchemas,
	garminEndpointsNested,
	garminEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import {
	personalApiOnSignInMessage,
	summariesOnKeyAccountMessage,
} from './endpoints/summaries';
import type {
	GarminEndpointInputs,
	GarminEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GarminSchema } from './schema';
import type { GarminRegion } from './target';

export type GarminPluginOptions = {
	/**
	 * `api_key` (the default): a Garmin Connect Personal API key, read live.
	 * `oauth_2` / `managed`: the user signs in with Garmin; Garmin pushes their
	 * data to the Corsair Hub at `storeUrl` after each sync, and
	 * `summaries.list` reads it from there.
	 */
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/**
	 * The default tenant's Garmin Connect Personal API key (Garmin Connect web
	 * > Settings > Personal API Key). The plugin trades it for a 24-hour
	 * bearer token and mints a new one when needed; the key never goes to the
	 * data routes. `api_key` accounts only.
	 */
	key?: string;
	/**
	 * The Corsair Hub that receives Garmin's pushes for sign-in accounts and
	 * serves them to `summaries.list` and `summaries.status`. Defaults to
	 * `https://auth.corsair.dev`. Must be https (http only for localhost):
	 * the account's Garmin access token is sent there.
	 */
	storeUrl?: string;
	/**
	 * `china` for a Garmin Connect account in China (`personal.connectapi.garmin.cn`),
	 * else `global`. Applies to the default tenant; other accounts store their
	 * own `region`.
	 */
	region?: GarminRegion;
	hooks?: InternalGarminPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof garminEndpointsNested>;
};

/**
 * One Personal API key per account (`api_key`), for that person's own data.
 * Each account may store its `region` (`global` or `china`), the Garmin
 * Connect host its data lives on. `oauth_2` and `managed` accounts signed in
 * with Garmin (OAuth 2.0 with PKCE) and read pushed data from Hub.
 */
export const garminAuthConfig = {
	api_key: {
		account: ['region'] as const,
	},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

/** Garmin's OAuth 2.0 token endpoint; refresh tokens rotate on every refresh. */
const GARMIN_OAUTH_TOKEN_URL =
	'https://diauth.garmin.com/di-oauth2-service/oauth/token';

export type GarminContext = CorsairPluginContext<
	typeof GarminSchema,
	GarminPluginOptions,
	undefined,
	typeof garminAuthConfig
>;

export type GarminKeyBuilderContext = KeyBuilderContext<
	GarminPluginOptions,
	typeof garminAuthConfig
>;

export type GarminBoundEndpoints = BindEndpoints<typeof garminEndpointsNested>;

export type GarminEndpoints = {
	[Id in keyof GarminEndpointOutputs]: CorsairEndpoint<
		GarminContext,
		GarminEndpointInputs[Id],
		GarminEndpointOutputs[Id]
	>;
};

export { garminEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const garminEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof garminEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseGarminPlugin<T extends GarminPluginOptions> = CorsairPlugin<
	'garmin',
	typeof GarminSchema,
	typeof garminEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof garminAuthConfig
>;

export type InternalGarminPlugin = BaseGarminPlugin<GarminPluginOptions>;

export type ExternalGarminPlugin<T extends GarminPluginOptions> =
	BaseGarminPlugin<T>;

export function garmin<const T extends GarminPluginOptions>(
	// Safe: every GarminPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: GarminPluginOptions & T = {} as GarminPluginOptions & T,
): ExternalGarminPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'garmin',
		// Garmin's scope is fixed: the user picks what to share on Garmin's
		// consent page, so no scopes are requested.
		oauthConfig: {
			providerName: 'Garmin',
			authUrl: 'https://connect.garmin.com/oauth2Confirm',
			tokenUrl: GARMIN_OAUTH_TOKEN_URL,
			scopes: [],
			pkce: true,
			requiresRegisteredRedirect: true,
		},
		schema: GarminSchema,
		options: options,
		hooks: options.hooks,
		endpoints: garminEndpointsNested,
		webhooks: {},
		authConfig: garminAuthConfig,
		endpointMeta: garminEndpointMeta,
		endpointSchemas: garminEndpointSchemas,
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
		keyBuilder: async (ctx: GarminKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The wrong account type is refused before any credential lookup, so
			// a sign-in account never refreshes a token for a Personal API call
			// and a key account without a key still gets the right guidance.
			// Each operation repeats the check for callers that skip core.
			const operation = ctx.meteredOperationId;
			if (operation) {
				const signIn = (ctx.authType ?? options.authType) !== 'api_key';
				const summaries = operation.startsWith('summaries.');
				if (signIn && !summaries) {
					throw new Error(personalApiOnSignInMessage(operation));
				}
				if (!signIn && summaries) {
					throw new Error(summariesOnKeyAccountMessage(operation));
				}
			}
			if (ctx.authType === 'managed') {
				if (!ctx.keys) throw new AuthMissingError('garmin', 'managed');
				return resolveManagedAccessToken(ctx, 'garmin');
			}
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('garmin', 'oauth_2');
				// Form body with client_id and client_secret (core's default);
				// core saves the rotated refresh token from each answer.
				return getOAuthAccessToken(ctx, {
					plugin: 'garmin',
					tokenUrl: GARMIN_OAUTH_TOKEN_URL,
				});
			}
			// Core leaves authType out without a key manager; a sign-in plugin
			// then has no token to send.
			if (options.authType !== 'api_key') {
				throw new AuthMissingError('garmin', options.authType);
			}
			// The `key` option serves the default tenant only (X54).
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				return options.key;
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('garmin', 'api_key');
			return storedKey;
		},
	} satisfies InternalGarminPlugin;
}

export {
	createGarminOperation,
	GARMIN_DEFAULT_STORE_URL,
	GARMIN_OPERATION_IDS,
	GARMIN_SUMMARY_TYPES,
	GarminSummariesListInputSchema,
	GarminSummariesListOutputSchema,
	GarminSummariesStatusInputSchema,
	GarminSummariesStatusOutputSchema,
	getGarminInputSchema,
	getGarminOutputSchema,
	getGarminResultSchema,
} from './endpoints';
export type {
	GarminSummariesListInput,
	GarminSummariesListOutput,
	GarminSummariesStatusInput,
	GarminSummariesStatusOutput,
	GarminSummaryType,
} from './endpoints/summaries';
export type {
	GarminEndpointInputs,
	GarminEndpointOutputs,
	GarminJsonValue,
	GarminOperationId,
} from './endpoints/types';
export {
	GarminEndpointInputSchemas,
	GarminEndpointOutputSchemas,
} from './endpoints/types';
export type { GarminRegion } from './target';
export { GARMIN_HOSTS, GarminTokenError } from './target';
