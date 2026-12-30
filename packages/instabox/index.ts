import type {
	BindEndpoints,
	BindWebhooks,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { tryGetStoredKey } from './client';
import {
	instaboxEndpointMeta as generatedEndpointMeta,
	instaboxEndpointSchemas,
	instaboxEndpointsNested,
} from './endpoints/catalog';
import type {
	InstaboxEndpointInputs,
	InstaboxEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { InstaboxSchema } from './schema';
import {
	instaboxWebhooksNested,
	isInstaboxDelivery,
	instaboxWebhookSchemas as webhookSchemas,
} from './webhooks';

export type InstaboxPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/**
	 * An InstaBox API key (`ibk_...`) from the dashboard's API keys page or
	 * `instabox keys create`, sent as `Authorization: Bearer`. Its scopes decide
	 * which operations work; member, invite and workspace-secret changes need
	 * a workspace key with workspace:admin. Used by `api_key` only: an OAuth or
	 * managed connection never falls back to it.
	 */
	key?: string;
	/**
	 * The signing secret (`whsec_...`) of a webhook endpoint
	 * (orgs.webhooks.create or orgs.webhooks.rotate); checks incoming
	 * deliveries. InstaBox shows it once.
	 */
	webhookSecret?: string;
	hooks?: InternalInstaboxPlugin['hooks'];
	webhookHooks?: InternalInstaboxPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof instaboxEndpointsNested>;
};

/**
 * The key or token travels in the Authorization header; nothing else is
 * account config. `oauth_2` is your own InstaBox OAuth app (Settings > OAuth
 * apps; authorization code with PKCE S256), `managed` is Corsair's app through
 * Hub. Their access tokens (`iboa_...`, 1 hour) work wherever an API key does,
 * with the grant's scopes, except routes that need `workspace:admin` (members,
 * invites, workspace secrets, webhooks).
 */
export const instaboxAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

/** InstaBox's token endpoint, for refreshing `oauth_2` tokens. */
export const INSTABOX_OAUTH_TOKEN_URL = 'https://api.instabox.sh/oauth/token';

/**
 * Every scope an InstaBox OAuth app can ask for. The person picks one
 * workspace and may untick scopes on InstaBox's screen; the token answer's
 * `scope` says what they kept.
 */
export const INSTABOX_OAUTH_SCOPES = [
	'machines:read',
	'machines:write',
	'machines:delete',
	'images:read',
	'images:write',
	'images:delete',
] as const;

export type InstaboxContext = CorsairPluginContext<
	typeof InstaboxSchema,
	InstaboxPluginOptions,
	undefined,
	typeof instaboxAuthConfig
>;

export type InstaboxKeyBuilderContext = KeyBuilderContext<
	InstaboxPluginOptions,
	typeof instaboxAuthConfig
>;

export type InstaboxBoundEndpoints = BindEndpoints<
	typeof instaboxEndpointsNested
>;

export type InstaboxBoundWebhooks = BindWebhooks<typeof instaboxWebhooksNested>;

export type InstaboxEndpoints = {
	[Id in keyof InstaboxEndpointOutputs]: CorsairEndpoint<
		InstaboxContext,
		InstaboxEndpointInputs[Id],
		InstaboxEndpointOutputs[Id]
	>;
};

export { instaboxEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const instaboxEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof instaboxEndpointsNested
	>;

const instaboxWebhookSchemas =
	webhookSchemas satisfies RequiredPluginWebhookSchemas<
		typeof instaboxWebhooksNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseInstaboxPlugin<T extends InstaboxPluginOptions> = CorsairPlugin<
	'instabox',
	typeof InstaboxSchema,
	typeof instaboxEndpointsNested,
	typeof instaboxWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof instaboxAuthConfig
>;

export type InternalInstaboxPlugin = BaseInstaboxPlugin<InstaboxPluginOptions>;

export type ExternalInstaboxPlugin<T extends InstaboxPluginOptions> =
	BaseInstaboxPlugin<T>;

export function instabox<const T extends InstaboxPluginOptions>(
	// Safe: every InstaboxPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: InstaboxPluginOptions & T = {} as InstaboxPluginOptions & T,
): ExternalInstaboxPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'instabox',
		schema: InstaboxSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: instaboxEndpointsNested,
		webhooks: instaboxWebhooksNested,
		authConfig: instaboxAuthConfig,
		// No revokeUrl: InstaBox's /oauth/revoke wants the client's credentials,
		// and core's revoke-on-disconnect sends only the token.
		oauthConfig: {
			providerName: 'InstaBox',
			authUrl: 'https://api.instabox.sh/oauth/authorize',
			tokenUrl: INSTABOX_OAUTH_TOKEN_URL,
			scopes: [...INSTABOX_OAUTH_SCOPES],
			pkce: true,
			requiresRegisteredRedirect: true,
		},
		endpointMeta: instaboxEndpointMeta,
		endpointSchemas: instaboxEndpointSchemas,
		webhookSchemas: instaboxWebhookSchemas,
		pluginWebhookMatcher: isInstaboxDelivery,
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
		keyBuilder: async (ctx: InstaboxKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (options.webhookSecret) return options.webhookSecret;
				return (
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ?? ''
				);
			}
			if (source !== 'endpoint') return '';

			// Core leaves ctx.authType unset without account storage: an OAuth or
			// managed configuration still never falls back to options.key.
			if (
				ctx.authType === undefined &&
				(options.authType === 'managed' || options.authType === 'oauth_2')
			) {
				// No account storage either: say the connection is missing. The
				// narrowed ctx is `never` here (no auth type matches undefined), so
				// it is read as a plain record; `unknown`: only the field's presence
				// matters.
				if (!(ctx as { keys?: unknown }).keys)
					throw new AuthMissingError('instabox', options.authType);
				return options.authType === 'managed'
					? resolveManagedAccessToken(ctx, 'instabox')
					: getOAuthAccessToken(ctx, {
							plugin: 'instabox',
							tokenUrl: INSTABOX_OAUTH_TOKEN_URL,
						});
			}
			if (ctx.authType === 'managed') {
				// Corsair's InstaBox app issued the token; Hub renews it (1 hour
				// access token, single-use 30-day refresh token).
				return resolveManagedAccessToken(ctx, 'instabox');
			}
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'instabox',
					tokenUrl: INSTABOX_OAUTH_TOKEN_URL,
				});
			}

			if (options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('instabox', 'api_key');
			return storedKey;
		},
	} satisfies InternalInstaboxPlugin;
}

export {
	createInstaboxOperation,
	getInstaboxInputSchema,
	getInstaboxOutputSchema,
	INSTABOX_OPERATION_IDS,
} from './endpoints';
export type {
	InstaboxEndpointInputs,
	InstaboxEndpointOutputs,
	InstaboxJsonValue,
	InstaboxOperationId,
} from './endpoints/types';
export {
	InstaboxEndpointInputSchemas,
	InstaboxEndpointOutputSchemas,
} from './endpoints/types';
export type { InstaboxEvent, InstaboxEventType } from './webhooks';
export {
	instaboxEventTypeOf,
	isInstaboxDelivery,
	verifyInstaboxWebhook,
} from './webhooks';
