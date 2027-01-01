import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	OAuthConfig,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { tryGetStoredKey } from './client';
import {
	zernioEndpointMeta as generatedEndpointMeta,
	zernioEndpointSchemas,
	zernioEndpointsNested,
} from './endpoints/catalog';
import type {
	ZernioEndpointInputs,
	ZernioEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import {
	matchZernioWebhook,
	zernioWebhookSchemas,
	zernioWebhooks,
} from './webhooks';

export { verifyZernioSignature } from './webhooks';

import { ZernioSchema } from './schema';
import { isSignedIn, signInToken } from './signin';
import { zernioWebhookContract } from './webhooks/contract';

export type ZernioPluginOptions = {
	/**
	 * `api_key`: a Zernio API key. `managed`: sign in with Zernio through
	 * Corsair. `oauth_2`: sign in through your own Zernio OAuth client.
	 */
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** A Zernio API key for your publishing workspace. */
	key?: string;
	/** Secret configured on the Zernio webhook endpoint. */
	webhookSecret?: string;
	webhookHooks?: InternalZernioPlugin['webhookHooks'];

	hooks?: InternalZernioPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zernioEndpointsNested>;
};

/** One API key or sign-in per connected account, sent in the `Authorization` header. */
export const zernioAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

/**
 * Connect with Zernio (OAuth 2.1, PKCE): https://docs.zernio.com/oauth. The
 * scopes are the ones this plugin's operations list in Zernio's OpenAPI spec
 * (`x-oauth-scopes`). Webhooks are under `automations`. `email` is left out:
 * Zernio refuses it from a client that didn't register it by name.
 */
const ZERNIO_OAUTH = {
	providerName: 'Zernio',
	authUrl: 'https://zernio.com/oauth/authorize',
	tokenUrl: 'https://zernio.com/api/oauth/token',
	scopes: [
		'posts:read',
		'posts:write',
		'accounts:read',
		'accounts:write',
		'automations:read',
		'automations:write',
	],
	tokenAuthMethod: 'body',
	requiresRegisteredRedirect: true,
	pkce: true,
} satisfies OAuthConfig;

export type ZernioContext = CorsairPluginContext<
	typeof ZernioSchema,
	ZernioPluginOptions,
	undefined,
	typeof zernioAuthConfig
>;

export type ZernioKeyBuilderContext = KeyBuilderContext<
	ZernioPluginOptions,
	typeof zernioAuthConfig
>;

export type ZernioBoundEndpoints = BindEndpoints<typeof zernioEndpointsNested>;

export type ZernioEndpoints = {
	[Id in keyof ZernioEndpointOutputs]: CorsairEndpoint<
		ZernioContext,
		ZernioEndpointInputs[Id],
		ZernioEndpointOutputs[Id]
	>;
};

export { zernioEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zernioEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zernioEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseZernioPlugin<T extends ZernioPluginOptions> = CorsairPlugin<
	'zernio',
	typeof ZernioSchema,
	typeof zernioEndpointsNested,
	typeof zernioWebhooks,
	T,
	typeof defaultAuthType,
	typeof zernioAuthConfig
>;

export type InternalZernioPlugin = BaseZernioPlugin<ZernioPluginOptions>;

export type ExternalZernioPlugin<T extends ZernioPluginOptions> =
	BaseZernioPlugin<T>;

export function zernio<const T extends ZernioPluginOptions>(
	// Safe: every ZernioPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZernioPluginOptions & T = {} as ZernioPluginOptions & T,
): ExternalZernioPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zernio',
		schema: ZernioSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zernioEndpointsNested,
		webhooks: zernioWebhooks,
		webhookContract: zernioWebhookContract,
		webhookSchemas: zernioWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: zernioAuthConfig,
		oauthConfig: ZERNIO_OAUTH,
		endpointMeta: zernioEndpointMeta,
		endpointSchemas: zernioEndpointSchemas,
		pluginWebhookMatcher: matchZernioWebhook,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: ZernioKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const secret =
					options.webhookSecret ??
					(await tryGetStoredKey(() => ctx.keys.get_webhook_signature()));
				if (!secret) throw new AuthMissingError('zernio', 'webhook_signature');
				return secret;
			}
			// A sign-in never falls back to a key from the options.
			if (ctx.authType === 'managed') {
				return signInToken('managed', () =>
					resolveManagedAccessToken(ctx, 'zernio'),
				);
			}
			if (ctx.authType === 'oauth_2') {
				return signInToken('oauth_2', () =>
					getOAuthAccessToken(ctx, {
						plugin: 'zernio',
						tokenUrl: ZERNIO_OAUTH.tokenUrl,
						tokenAuthMethod: ZERNIO_OAUTH.tokenAuthMethod,
					}),
				);
			}
			// Core leaves out ctx.authType without a database, so the options decide.
			if (options.key && !isSignedIn(options)) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('zernio', options.authType);
			return storedKey;
		},
	} satisfies InternalZernioPlugin;
}

export {
	createZernioOperation,
	getZernioInputSchema,
	getZernioOutputSchema,
	ZERNIO_OPERATION_IDS,
} from './endpoints';
export type {
	ZernioEndpointInputs,
	ZernioEndpointOutputs,
	ZernioJsonValue,
	ZernioOperationId,
} from './endpoints/types';
export {
	ZernioEndpointInputSchemas,
	ZernioEndpointOutputSchemas,
} from './endpoints/types';
