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
import { attachManagedRefreshAuth, getManagedAccessToken } from 'corsair/hub';
import type { CloudflareAuthOptions } from './auth';
import {
	CLOUDFLARE_OAUTH_AUTHORIZE_URL,
	CLOUDFLARE_OAUTH_TOKEN_URL,
	cloudflareAccountFields,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	cloudflareEndpointSchemas,
	cloudflareEndpointsNested,
	cloudflareEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CloudflareEndpointInputs,
	CloudflareEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CLOUDFLARE_OAUTH_SCOPES } from './oauth-scopes';
import { CloudflareSchema } from './schema';
import { matchCloudflareTenantWebhook } from './webhooks/tenant-matcher';

export type CloudflarePluginOptions = CloudflareAuthOptions & {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/**
	 * A Cloudflare API token (My Profile or Manage Account > API Tokens), or an
	 * OAuth access token. Its permissions decide which operations work. Takes
	 * precedence over the stored credentials of every auth type.
	 */
	key?: string;
	/**
	 * Scopes the sign-in link asks for with your own OAuth client (`oauth_2`).
	 * Cloudflare refuses a sign-in that asks for a scope the client doesn't
	 * have, so a client registered with fewer scopes lists them here (add
	 * `offline_access` for a refresh token). Defaults to every scope
	 * (`CLOUDFLARE_OAUTH_SCOPES`). Managed OAuth uses Hub's client and its list.
	 */
	oauthScopes?: readonly string[];
	hooks?: InternalCloudflarePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof cloudflareEndpointsNested>;
};

/**
 * Three ways to connect, each sending its token as a bearer token:
 * - `api_key` (default): a user or account API token.
 * - `oauth_2`: OAuth with your own Cloudflare OAuth client.
 * - `managed`: OAuth through Corsair Hub's client.
 *
 * Each stores `account_id` beside the token: routes under
 * `/accounts/{account_id}` use it when a call leaves `account_id` out. An
 * OAuth token isn't tied to one account, so when none is stored the plugin
 * asks Cloudflare which accounts the token reaches and uses (and stores) the
 * only one; with several, calls must name one.
 */
export const cloudflareAuthConfig = {
	api_key: { account: cloudflareAccountFields },
	oauth_2: { account: cloudflareAccountFields },
	managed: { account: cloudflareAccountFields },
} as const satisfies PluginAuthConfig;

/** Cloudflare's OAuth endpoints (dash.cloudflare.com/.well-known/openid-configuration). */
export const cloudflareOAuthConfig = {
	providerName: 'Cloudflare',
	authUrl: CLOUDFLARE_OAUTH_AUTHORIZE_URL,
	tokenUrl: CLOUDFLARE_OAUTH_TOKEN_URL,
	scopes: [...CLOUDFLARE_OAUTH_SCOPES],
	// client_secret_post: the client id and secret go in the token request body.
	tokenAuthMethod: 'body' as const,
	// A Cloudflare OAuth client only accepts the redirect URIs it lists.
	requiresRegisteredRedirect: true,
};

export type CloudflareContext = CorsairPluginContext<
	typeof CloudflareSchema,
	CloudflarePluginOptions,
	undefined,
	typeof cloudflareAuthConfig
>;

export type CloudflareKeyBuilderContext = KeyBuilderContext<
	CloudflarePluginOptions,
	typeof cloudflareAuthConfig
>;

export type CloudflareBoundEndpoints = BindEndpoints<
	typeof cloudflareEndpointsNested
>;

export type CloudflareEndpoints = {
	[Id in keyof CloudflareEndpointOutputs]: CorsairEndpoint<
		CloudflareContext,
		CloudflareEndpointInputs[Id],
		CloudflareEndpointOutputs[Id]
	>;
};

export { cloudflareEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const cloudflareEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof cloudflareEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCloudflarePlugin<T extends CloudflarePluginOptions> =
	CorsairPlugin<
		'cloudflare',
		typeof CloudflareSchema,
		typeof cloudflareEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof cloudflareAuthConfig
	>;

export type InternalCloudflarePlugin =
	BaseCloudflarePlugin<CloudflarePluginOptions>;

export type ExternalCloudflarePlugin<T extends CloudflarePluginOptions> =
	BaseCloudflarePlugin<T>;

export function cloudflare<const T extends CloudflarePluginOptions>(
	// Safe: every CloudflarePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CloudflarePluginOptions & T = {} as CloudflarePluginOptions &
		T,
): ExternalCloudflarePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'cloudflare',
		schema: CloudflareSchema,
		options: options,
		hooks: options.hooks,
		endpoints: cloudflareEndpointsNested,
		webhooks: {},
		authConfig: cloudflareAuthConfig,
		oauthConfig: options.oauthScopes
			? { ...cloudflareOAuthConfig, scopes: [...options.oauthScopes] }
			: cloudflareOAuthConfig,
		endpointMeta: cloudflareEndpointMeta,
		endpointSchemas: cloudflareEndpointSchemas,
		pluginWebhookMatcher: () => false,
		pluginTenantWebhookMatcher: matchCloudflareTenantWebhook,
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
		keyBuilder: async (ctx: CloudflareKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) return options.key;
			// The client sends every token as `Bearer <token>`: return it bare.
			if (ctx.authType === 'oauth_2') {
				// Core refreshes before expiry (locally with an inline client secret,
				// else through Hub) and again after a 401.
				return getOAuthAccessToken(ctx, {
					plugin: 'cloudflare',
					tokenUrl: CLOUDFLARE_OAUTH_TOKEN_URL,
				});
			}
			if (ctx.authType === 'managed') {
				if (!ctx.hub) {
					throw new Error(
						'[auth-missing:cloudflare:managed]: Hub config is required for managed auth. Pass hub: { ... } to createCorsair().',
					);
				}
				const managedContext = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'cloudflare',
					tenantId: ctx.tenantId,
				};
				const result = await getManagedAccessToken(managedContext);
				// A 401 re-mints through Hub and retries once.
				await attachManagedRefreshAuth(ctx, managedContext);
				return result.accessToken;
			}
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('cloudflare', 'api_key');
			return storedKey;
		},
	} satisfies InternalCloudflarePlugin;
}

export {
	CLOUDFLARE_API_BASE,
	CLOUDFLARE_OAUTH_AUTHORIZE_URL,
	CLOUDFLARE_OAUTH_TOKEN_URL,
} from './auth';
export {
	cloudflareEnvelopeError,
	cloudflareErrorMessage,
	isCloudflareFailure,
} from './client';
export {
	CLOUDFLARE_OPERATION_IDS,
	createCloudflareOperation,
	getCloudflareInputSchema,
	getCloudflareOutputSchema,
} from './endpoints';
export type {
	CloudflareEndpointInputs,
	CloudflareEndpointOutputs,
	CloudflareJsonValue,
	CloudflareOperationId,
} from './endpoints/types';
export {
	CloudflareEndpointInputSchemas,
	CloudflareEndpointOutputSchemas,
} from './endpoints/types';
export { CLOUDFLARE_PERSISTED_OPERATIONS } from './legacy';
export type {
	DnsCreateInput,
	DnsCreateResponse,
	DnsDeleteInput,
	DnsDeleteResponse,
	DnsEditInput,
	DnsEditResponse,
	DnsGetInput,
	DnsGetResponse,
	DnsListInput,
	DnsListResponse,
	LegacyWorkerUploadInput,
	RulesetsCreateInput,
	RulesetsCreateResponse,
	RulesetsDeleteInput,
	RulesetsDeleteResponse,
	RulesetsGetInput,
	RulesetsGetResponse,
	RulesetsListInput,
	RulesetsListResponse,
	RulesetsUpdateInput,
	RulesetsUpdateResponse,
	WorkerRoutesCreateInput,
	WorkerRoutesCreateResponse,
	WorkerRoutesDeleteInput,
	WorkerRoutesDeleteResponse,
	WorkerRoutesEditInput,
	WorkerRoutesEditResponse,
	WorkerRoutesGetInput,
	WorkerRoutesGetResponse,
	WorkerRoutesListInput,
	WorkerRoutesListResponse,
	WorkersDeleteInput,
	WorkersDeleteResponse,
	WorkersGetInput,
	WorkersGetResponse,
	WorkersListInput,
	WorkersListResponse,
	WorkersUploadInput,
	WorkersUploadResponse,
	ZonesCreateInput,
	ZonesCreateResponse,
	ZonesDeleteInput,
	ZonesDeleteResponse,
	ZonesEditInput,
	ZonesEditResponse,
	ZonesGetInput,
	ZonesGetResponse,
	ZonesListInput,
	ZonesListResponse,
} from './legacy-types';
export { CLOUDFLARE_OAUTH_SCOPES } from './oauth-scopes';
