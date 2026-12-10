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
import type { GetResponseEnvironment } from './client';
import {
	bindGetResponseCredential,
	getresponseDomain,
	getresponseEnvironment,
	tryGetStoredKey,
} from './client';
import {
	getresponseEndpointMeta as generatedEndpointMeta,
	getresponseEndpointSchemas,
	getresponseEndpointsNested,
} from './endpoints/catalog';
import type {
	GetResponseEndpointInputs,
	GetResponseEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GetResponseSchema } from './schema';
import {
	getresponseWebhookSchemas,
	getresponseWebhooksNested,
	matchGetResponseTenantWebhook,
	matchGetResponseWebhook,
	resolveGetResponseTenantLink,
} from './webhooks';

export type GetResponsePluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/**
	 * A GetResponse API key (Tools > Integrations and API > API), sent as
	 * `X-Auth-Token: api-key <key>`. Default tenant only: other tenants use
	 * their stored `api_key`.
	 */
	key?: string;
	/**
	 * `getresponse` (api.getresponse.com, the default), or a GetResponse MAX
	 * environment: `max-us` (api3.getresponse360.com) or `max-pl`
	 * (api3.getresponse360.pl). Default tenant only: other tenants use their
	 * stored `environment`.
	 */
	environment?: GetResponseEnvironment;
	/**
	 * A GetResponse MAX account's domain (`news.contoso.com`), sent as `X-Domain` on
	 * every call; MAX environments need it. Default tenant only: other tenants
	 * use their stored `domain`.
	 */
	domain?: string;
	/**
	 * The `secret` your GetResponse webhook URLs carry (`?secret=<value>`), for
	 * the default tenant: a list, or one string with the secrets separated by
	 * commas or new lines (a space is part of a secret). Other tenants store theirs as their account's
	 * `webhook_signature`, in the same form.
	 */
	webhookSecret?: string | readonly string[];
	hooks?: InternalGetResponsePlugin['hooks'];
	webhookHooks?: InternalGetResponsePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof getresponseEndpointsNested>;
};

/**
 * An API key per connected account (`X-Auth-Token: api-key <key>`), with the
 * account's environment and, for GetResponse MAX, its domain; or OAuth 2 with
 * your own GetResponse app (standard accounts). Declaring
 * `account: ['environment', 'domain']` generates `ctx.keys.get_environment()`
 * and `ctx.keys.get_domain()`. `account_id` is the GetResponse account id
 * webhook deliveries name (`account.accountId`): read after an OAuth sign-in,
 * set with `keys.set_account_id` for an API key.
 */
export const getresponseAuthConfig = {
	api_key: { account: ['environment', 'domain', 'account_id'] as const },
	oauth_2: { account: ['account_id'] as const },
} as const satisfies PluginAuthConfig;

export type GetResponseContext = CorsairPluginContext<
	typeof GetResponseSchema,
	GetResponsePluginOptions,
	undefined,
	typeof getresponseAuthConfig
>;

export type GetResponseKeyBuilderContext = KeyBuilderContext<
	GetResponsePluginOptions,
	typeof getresponseAuthConfig
>;

export type GetResponseBoundEndpoints = BindEndpoints<
	typeof getresponseEndpointsNested
>;

export type GetResponseEndpoints = {
	[Id in keyof GetResponseEndpointOutputs]: CorsairEndpoint<
		GetResponseContext,
		GetResponseEndpointInputs[Id],
		GetResponseEndpointOutputs[Id]
	>;
};

export { getresponseEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const getresponseEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof getresponseEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

/** GetResponse's OAuth 2 endpoints (apireference.getresponse.com, "Using OAuth 2.0"). */
export const GETRESPONSE_OAUTH_AUTHORIZE_URL =
	'https://app.getresponse.com/oauth2_authorize.html';
export const GETRESPONSE_OAUTH_TOKEN_URL =
	'https://api.getresponse.com/v3/token';
/** GetResponse has one scope, `all` (all data access). */
export const GETRESPONSE_DEFAULT_SCOPES: readonly string[] = ['all'];

export type BaseGetResponsePlugin<T extends GetResponsePluginOptions> =
	CorsairPlugin<
		'getresponse',
		typeof GetResponseSchema,
		typeof getresponseEndpointsNested,
		typeof getresponseWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof getresponseAuthConfig
	>;

export type InternalGetResponsePlugin =
	BaseGetResponsePlugin<GetResponsePluginOptions>;

export type ExternalGetResponsePlugin<T extends GetResponsePluginOptions> =
	BaseGetResponsePlugin<T>;

export function getresponse<const T extends GetResponsePluginOptions>(
	// Safe: every GetResponsePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: GetResponsePluginOptions &
		T = {} as GetResponsePluginOptions & T,
): ExternalGetResponsePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'getresponse',
		schema: GetResponseSchema,
		options: options,
		hooks: options.hooks,
		endpoints: getresponseEndpointsNested,
		webhooks: getresponseWebhooksNested,
		webhookSchemas: getresponseWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: getresponseAuthConfig,
		oauthConfig: {
			providerName: 'GetResponse',
			authUrl: GETRESPONSE_OAUTH_AUTHORIZE_URL,
			tokenUrl: GETRESPONSE_OAUTH_TOKEN_URL,
			// The token request sends the client id and secret as HTTP Basic auth.
			tokenAuthMethod: 'basic',
			scopes: [...GETRESPONSE_DEFAULT_SCOPES],
		},
		endpointMeta: getresponseEndpointMeta,
		endpointSchemas: getresponseEndpointSchemas,
		pluginWebhookMatcher: matchGetResponseWebhook,
		pluginTenantWebhookMatcher: matchGetResponseTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveGetResponseTenantLink,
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
		keyBuilder: async (ctx: GetResponseKeyBuilderContext, source) => {
			// Options belong to the default tenant; every other tenant uses its
			// own stored values (rule 13).
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				const secrets = local?.webhookSecret;
				if (secrets !== undefined) {
					return typeof secrets === 'string' ? secrets : secrets.join(',');
				}
				return (
					(await tryGetStoredKey(() =>
						ctx.keys?.get_webhook_signature
							? ctx.keys.get_webhook_signature()
							: Promise.resolve(undefined),
					)) ?? ''
				);
			}
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2') {
				// OAuth covers standard GetResponse accounts (api.getresponse.com).
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'getresponse',
					tokenUrl: GETRESPONSE_OAUTH_TOKEN_URL,
					tokenAuthMethod: 'basic',
				});
				return bindGetResponseCredential({
					key: token,
					auth: 'oauth_2',
					environment: 'getresponse',
				});
			}
			// An empty key option means none: the stored key is used.
			const optionKey = local?.key || undefined;
			const [storedKey, storedEnvironment, storedDomain] = await Promise.all([
				optionKey ? undefined : tryGetStoredKey(() => ctx.keys?.get_api_key()),
				tryGetStoredKey(() => ctx.keys?.get_environment?.()),
				tryGetStoredKey(() => ctx.keys?.get_domain?.()),
			]);
			const key = optionKey ?? storedKey;
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			if (!key) throw new AuthMissingError('getresponse', 'api_key');
			// A stored value wins over the option (rule 13). The key option goes
			// only with the option environment and domain, so it never reaches
			// another account's host.
			const environment = getresponseEnvironment(
				optionKey
					? local?.environment
					: (storedEnvironment ?? local?.environment),
			);
			const domainValue = optionKey
				? local?.domain
				: (storedDomain ?? local?.domain);
			return bindGetResponseCredential({
				key,
				auth: 'api_key',
				environment,
				...(domainValue ? { domain: getresponseDomain(domainValue) } : {}),
			});
		},
	} satisfies InternalGetResponsePlugin;
}

export type {
	GetResponseAuthKind,
	GetResponseCredential,
	GetResponseEnvironment,
} from './client';
export {
	baseUrlOf,
	credentialOf,
	GETRESPONSE_HOSTS,
	getresponseDomain,
	getresponseEnvironment,
} from './client';
export {
	createGetResponseOperation,
	GETRESPONSE_OPERATION_IDS,
	getGetResponseInputSchema,
	getGetResponseOutputSchema,
} from './endpoints';
export type {
	GetResponseEndpointInputs,
	GetResponseEndpointOutputs,
	GetResponseJsonValue,
	GetResponseOperationId,
} from './endpoints/types';
export {
	GetResponseEndpointInputSchemas,
	GetResponseEndpointOutputSchemas,
} from './endpoints/types';
export {
	GETRESPONSE_TENANT_LINK,
	GetResponseBatchSchema,
	GetResponseEventSchema,
	getresponseAccountIdOf,
	getresponseWebhookEvents,
	getresponseWebhookSchemas,
	getresponseWebhooksNested,
	matchGetResponseTenantWebhook,
	matchGetResponseWebhook,
	resolveGetResponseTenantLink,
	secretsOf,
	verifyGetResponseSecret,
} from './webhooks';
