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
	checkUsername,
	createSageIntacctTokenResolver,
	SAGEINTACCT_AUTHORIZE_URL,
	SAGEINTACCT_SCOPES,
	SAGEINTACCT_TOKEN_URL,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	sageintacctEndpointMeta as generatedEndpointMeta,
	sageintacctEndpointSchemas,
	sageintacctEndpointsNested,
} from './endpoints/catalog';
import type {
	SageIntacctEndpointInputs,
	SageIntacctEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SageIntacctSchema } from './schema';
import {
	isSageIntacctDelivery,
	matchSageIntacctTenant,
	sageintacctWebhookSchemas,
	sageintacctWebhooksNested,
} from './webhooks';

export type SageIntacctPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/**
	 * The default tenant's app and web services user (`api_key`): the client
	 * id and secret of the app registered in the Sage Developer Console, and
	 * the user to sign in as, `userId@companyId` (or `userId@companyId|entityId`
	 * for one entity). Left out, the plugin reads the account's stored
	 * `client_id`, `api_key` (the secret) and `username`.
	 */
	clientId?: string;
	clientSecret?: string;
	username?: string;
	/** An access token for the Intacct REST API, sent as is. Default tenant only. */
	key?: string;
	/**
	 * The default tenant's webhook key: the app's client secret, which signs
	 * Intacct's webhook JWTs. Left out, the account's `webhook_signature`, else
	 * its `api_key`.
	 */
	webhookSecret?: string;
	/**
	 * The default tenant's company number (`COMPANY` in Intacct's webhook
	 * context). A delivery is handled only by the account whose company it
	 * names; left out, the account's stored `company_key`.
	 */
	companyKey?: string;
	hooks?: InternalSageIntacctPlugin['hooks'];
	webhookHooks?: InternalSageIntacctPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sageintacctEndpointsNested>;
};

/**
 * `api_key` is the client credentials grant: the app's client secret is the
 * stored `api_key`, with its `client_id` and the web services `username`.
 * `oauth_2` is a user's sign-in (authorization code, `offline_access`). Both
 * can store `company_key`, the company number Intacct sends with webhook
 * deliveries (`COMPANY`), to route them.
 */
export const sageintacctAuthConfig = {
	api_key: {
		account: ['client_id', 'username', 'company_key'] as const,
	},
	oauth_2: {
		account: ['company_key'] as const,
	},
} as const satisfies PluginAuthConfig;

export type SageIntacctContext = CorsairPluginContext<
	typeof SageIntacctSchema,
	SageIntacctPluginOptions,
	undefined,
	typeof sageintacctAuthConfig
>;

export type SageIntacctKeyBuilderContext = KeyBuilderContext<
	SageIntacctPluginOptions,
	typeof sageintacctAuthConfig
>;

export type SageIntacctBoundEndpoints = BindEndpoints<
	typeof sageintacctEndpointsNested
>;

export type SageIntacctEndpoints = {
	[Id in keyof SageIntacctEndpointOutputs]: CorsairEndpoint<
		SageIntacctContext,
		SageIntacctEndpointInputs[Id],
		SageIntacctEndpointOutputs[Id]
	>;
};

export { sageintacctEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const sageintacctEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof sageintacctEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSageIntacctPlugin<T extends SageIntacctPluginOptions> =
	CorsairPlugin<
		'sageintacct',
		typeof SageIntacctSchema,
		typeof sageintacctEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof sageintacctAuthConfig
	>;

export type InternalSageIntacctPlugin =
	BaseSageIntacctPlugin<SageIntacctPluginOptions>;

export type ExternalSageIntacctPlugin<T extends SageIntacctPluginOptions> =
	BaseSageIntacctPlugin<T>;

export function sageintacct<const T extends SageIntacctPluginOptions>(
	// Safe: every SageIntacctPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SageIntacctPluginOptions &
		T = {} as SageIntacctPluginOptions & T,
): ExternalSageIntacctPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createSageIntacctTokenResolver();
	return {
		id: 'sageintacct',
		schema: SageIntacctSchema,
		options: options,
		hooks: options.hooks,
		endpoints: sageintacctEndpointsNested,
		webhooks: sageintacctWebhooksNested,
		webhookSchemas: sageintacctWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: sageintacctAuthConfig,
		oauthConfig: {
			providerName: 'Sage Intacct',
			authUrl: SAGEINTACCT_AUTHORIZE_URL,
			tokenUrl: SAGEINTACCT_TOKEN_URL,
			scopes: SAGEINTACCT_SCOPES,
		},
		endpointMeta: sageintacctEndpointMeta,
		endpointSchemas: sageintacctEndpointSchemas,
		pluginWebhookMatcher: isSageIntacctDelivery,
		pluginTenantWebhookMatcher: matchSageIntacctTenant,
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
		keyBuilder: async (ctx: SageIntacctKeyBuilderContext, source) => {
			// Plugin options belong to the default tenant; every other tenant uses
			// its own stored values.
			const tenant = ctx.tenantId ?? 'default';
			const local = tenant === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					local?.webhookSecret ??
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature?.())) ??
					local?.clientSecret ??
					(ctx.authType === 'api_key'
						? await tryGetStoredKey(() => ctx.keys?.get_api_key())
						: undefined) ??
					''
				);
			}
			if (source !== 'endpoint') return '';
			if (local?.key) return local.key;
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'sageintacct',
					tokenUrl: SAGEINTACCT_TOKEN_URL,
				});
			}
			const explicit =
				local?.clientSecret !== undefined ||
				local?.clientId !== undefined ||
				local?.username !== undefined;
			const [clientSecret, clientId, username] = explicit
				? [local?.clientSecret, local?.clientId, local?.username]
				: await Promise.all([
						tryGetStoredKey(() => ctx.keys?.get_api_key()),
						tryGetStoredKey(() => ctx.keys?.get_client_id?.()),
						tryGetStoredKey(() => ctx.keys?.get_username?.()),
					]);
			if (!clientSecret || !clientId || !username) {
				throw new AuthMissingError('sageintacct', 'api_key');
			}
			const credential = {
				clientId,
				clientSecret,
				username: checkUsername(username),
			};
			// Core's one-time refresh after a 401 on a read mints a new token (Y63).
			(ctx as Record<string, unknown>)._refreshAuth = () =>
				resolveToken(tenant, credential, true);
			return resolveToken(tenant, credential);
		},
	} satisfies InternalSageIntacctPlugin;
}

export { SAGEINTACCT_SCOPES, SAGEINTACCT_TOKEN_URL } from './auth';
export {
	createSageIntacctOperation,
	getSageIntacctInputSchema,
	getSageIntacctOutputSchema,
	SAGEINTACCT_OPERATION_IDS,
} from './endpoints';
export type {
	SageIntacctEndpointInputs,
	SageIntacctEndpointOutputs,
	SageIntacctJsonValue,
	SageIntacctOperationId,
} from './endpoints/types';
export {
	SageIntacctEndpointInputSchemas,
	SageIntacctEndpointOutputSchemas,
} from './endpoints/types';
