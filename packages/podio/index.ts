import { createHash } from 'node:crypto';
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
	createPodioTokenResolver,
	PODIO_AUTHORIZE_URL,
	PODIO_DEFAULT_SCOPE,
	PODIO_TOKEN_URL,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	podioEndpointMeta as generatedEndpointMeta,
	podioEndpointSchemas,
	podioEndpointsNested,
} from './endpoints/catalog';
import type {
	PodioEndpointInputs,
	PodioEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PodioSchema } from './schema';

export type PodioPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/**
	 * App authentication (developers.podio.com/authentication/app_auth): the
	 * app's id and app token (the app's Developer settings in Podio) and your
	 * API key's client id and secret (podio.com/settings/api). The plugin
	 * exchanges them for an access token, keeps it per tenant and mints a new
	 * one before it expires. Default tenant only; left out, the plugin reads
	 * the account's stored `api_key` (the app token), `app_id`, `client_id`
	 * and `client_secret`.
	 */
	appId?: string;
	appToken?: string;
	clientId?: string;
	clientSecret?: string;
	/** An access token you mint yourself, sent as is. Default tenant only. */
	key?: string;
	/**
	 * Scopes the `oauth_2` sign-in asks for (`space:read item:all`, Scopes &
	 * Permissions). Default `global:all`, what Podio grants when none is given.
	 */
	scopes?: string[];
	hooks?: InternalPodioPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof podioEndpointsNested>;
};

/**
 * `api_key` holds an app token, exchanged for an access token with the app's
 * `app_id` and the API key's `client_id` and `client_secret` (an `api_key`
 * stored without them is an access token, sent as is). `oauth_2` is Podio's
 * server-side flow with your own API key.
 */
export const podioAuthConfig = {
	api_key: {
		account: ['app_id', 'client_id', 'client_secret'] as const,
	},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type PodioContext = CorsairPluginContext<
	typeof PodioSchema,
	PodioPluginOptions,
	undefined,
	typeof podioAuthConfig
>;

export type PodioKeyBuilderContext = KeyBuilderContext<
	PodioPluginOptions,
	typeof podioAuthConfig
>;

export type PodioBoundEndpoints = BindEndpoints<typeof podioEndpointsNested>;

export type PodioEndpoints = {
	[Id in keyof PodioEndpointOutputs]: CorsairEndpoint<
		PodioContext,
		PodioEndpointInputs[Id],
		PodioEndpointOutputs[Id]
	>;
};

export { podioEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const podioEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof podioEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePodioPlugin<T extends PodioPluginOptions> = CorsairPlugin<
	'podio',
	typeof PodioSchema,
	typeof podioEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof podioAuthConfig
>;

export type InternalPodioPlugin = BasePodioPlugin<PodioPluginOptions>;

export type ExternalPodioPlugin<T extends PodioPluginOptions> =
	BasePodioPlugin<T>;

export function podio<const T extends PodioPluginOptions>(
	// Safe: every PodioPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PodioPluginOptions & T = {} as PodioPluginOptions & T,
): ExternalPodioPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createPodioTokenResolver();
	return {
		id: 'podio',
		schema: PodioSchema,
		options: options,
		hooks: options.hooks,
		endpoints: podioEndpointsNested,
		webhooks: {},
		authConfig: podioAuthConfig,
		oauthConfig: {
			providerName: 'Podio',
			authUrl: PODIO_AUTHORIZE_URL,
			tokenUrl: PODIO_TOKEN_URL,
			scopes: options.scopes?.length ? options.scopes : [PODIO_DEFAULT_SCOPE],
			tokenAuthMethod: 'body',
		},
		endpointMeta: podioEndpointMeta,
		endpointSchemas: podioEndpointSchemas,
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
		keyBuilder: async (ctx: PodioKeyBuilderContext, source) => {
			// Plugin options belong to the default tenant; every other tenant uses
			// its own stored values.
			const tenant = ctx.tenantId ?? 'default';
			const local = tenant === 'default' ? options : undefined;
			if (source !== 'endpoint') return '';
			if (local?.key) return local.key;
			if (ctx.authType === 'oauth_2') {
				// Sets ctx._refreshAuth: after a 401 the client refreshes once and
				// sends the call again (any method: a 401 means Podio ran nothing).
				return getOAuthAccessToken(ctx, {
					plugin: 'podio',
					tokenUrl: PODIO_TOKEN_URL,
					tokenAuthMethod: 'body',
				});
			}
			const explicit =
				local?.appId !== undefined ||
				local?.appToken !== undefined ||
				local?.clientId !== undefined ||
				local?.clientSecret !== undefined;
			const [appToken, appId, clientId, clientSecret] = explicit
				? [local?.appToken, local?.appId, local?.clientId, local?.clientSecret]
				: await Promise.all([
						tryGetStoredKey(() => ctx.keys?.get_api_key()),
						tryGetStoredKey(() => ctx.keys?.get_app_id?.()),
						tryGetStoredKey(() => ctx.keys?.get_client_id?.()),
						tryGetStoredKey(() => ctx.keys?.get_client_secret?.()),
					]);
			if (appToken && appId && clientId && clientSecret) {
				const credential = { appId, appToken, clientId, clientSecret };
				// One token per account: two accounts of a tenant (two apps) have
				// their own tokens, and alternating calls must not mint again.
				const cacheKey = `${tenant}\n${createHash('sha256')
					.update(`${clientId}\n${appId}\n${appToken}`)
					.digest('base64url')}`;
				const token = await resolveToken(cacheKey, credential);
				// After Podio refuses the token (401 invalid_token / expired_token),
				// the client calls this and sends the call once more.
				(ctx as Record<string, unknown>)._refreshAuth = async () => {
					resolveToken.forget(cacheKey, token.accessToken);
					return (await resolveToken(cacheKey, credential)).accessToken;
				};
				return token.accessToken;
			}
			// No credential (or a partial one in options): AuthMissingError makes
			// core ask the tenant to connect.
			if (explicit || !appToken) throw new AuthMissingError('podio', 'api_key');
			// A stored api_key without the app id, client id and secret is an
			// access token.
			return appToken;
		},
	} satisfies InternalPodioPlugin;
}

export {
	PODIO_AUTHORIZE_URL,
	PODIO_DEFAULT_SCOPE,
	PODIO_TOKEN_URL,
} from './auth';
export {
	createPodioOperation,
	getPodioInputSchema,
	getPodioOutputSchema,
	PODIO_OPERATION_IDS,
} from './endpoints';
export type {
	PodioEndpointInputs,
	PodioEndpointOutputs,
	PodioJsonValue,
	PodioOperationId,
} from './endpoints/types';
export {
	PodioEndpointInputSchemas,
	PodioEndpointOutputSchemas,
} from './endpoints/types';
