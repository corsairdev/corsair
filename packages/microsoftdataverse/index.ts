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
	createDataverseTokenResolver,
	DATAVERSE_SIGN_IN_SCOPES,
	MICROSOFT_AUTHORIZE_URL,
	MICROSOFT_TOKEN_URL,
	tokenFitsEnvironment,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	microsoftdataverseEndpointMeta as generatedEndpointMeta,
	microsoftdataverseEndpointSchemas,
	microsoftdataverseEndpointsNested,
} from './endpoints/catalog';
import { resolveEnvironmentOrigin } from './endpoints/operations';
import type {
	MicrosoftDataverseEndpointInputs,
	MicrosoftDataverseEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { createOrganizationLinker } from './organization-link';
import { MicrosoftDataverseSchema } from './schema';
import {
	matchMicrosoftDataverseTenant,
	matchMicrosoftDataverseWebhook,
	microsoftdataverseWebhookSchemas,
	microsoftdataverseWebhooksNested,
} from './webhooks';

export type MicrosoftDataversePluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/**
	 * The default tenant's environment URL (`https://contoso.crm.dynamics.com`).
	 * Every other tenant uses its account's stored `environment_url`.
	 */
	environmentUrl?: string;
	/**
	 * The default tenant's app registration for server-to-server sign-in
	 * (`api_key`): the Microsoft Entra directory (tenant) id, the app's client id
	 * and a client secret. Left out, the plugin reads the account's stored
	 * `directory_id`, `client_id` and `api_key` (the secret).
	 */
	directoryId?: string;
	clientId?: string;
	clientSecret?: string;
	/** An access token for the environment, sent as is. Default tenant only. */
	key?: string;
	/**
	 * The WebhookKey of the default tenant's Dataverse webhooks, compared
	 * whole. Other tenants store theirs as their account's
	 * `webhook_signature`.
	 */
	webhookSecret?: string;
	hooks?: InternalMicrosoftDataversePlugin['hooks'];
	webhookHooks?: InternalMicrosoftDataversePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<
		typeof microsoftdataverseEndpointsNested
	>;
};

/**
 * `api_key` is server-to-server sign-in: an app registration with an
 * application user in the environment; the stored `api_key` is the app's
 * client secret, with `directory_id` and `client_id`. `oauth_2` is a user's
 * delegated sign-in with the "Dynamics CRM user_impersonation" permission.
 * `environment_url` is the account's environment; `organization_id` is
 * learned on the first call and routes webhooks.
 */
export const microsoftdataverseAuthConfig = {
	api_key: {
		account: [
			'environment_url',
			'directory_id',
			'client_id',
			'organization_id',
		] as const,
	},
	oauth_2: {
		account: ['environment_url', 'organization_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type MicrosoftDataverseContext = CorsairPluginContext<
	typeof MicrosoftDataverseSchema,
	MicrosoftDataversePluginOptions,
	undefined,
	typeof microsoftdataverseAuthConfig
>;

export type MicrosoftDataverseKeyBuilderContext = KeyBuilderContext<
	MicrosoftDataversePluginOptions,
	typeof microsoftdataverseAuthConfig
>;

export type MicrosoftDataverseBoundEndpoints = BindEndpoints<
	typeof microsoftdataverseEndpointsNested
>;

export type MicrosoftDataverseEndpoints = {
	[Id in keyof MicrosoftDataverseEndpointOutputs]: CorsairEndpoint<
		MicrosoftDataverseContext,
		MicrosoftDataverseEndpointInputs[Id],
		MicrosoftDataverseEndpointOutputs[Id]
	>;
};

export { microsoftdataverseEndpointSchemas };

const microsoftdataverseEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof microsoftdataverseEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMicrosoftDataversePlugin<
	T extends MicrosoftDataversePluginOptions,
> = CorsairPlugin<
	'microsoftdataverse',
	typeof MicrosoftDataverseSchema,
	typeof microsoftdataverseEndpointsNested,
	typeof microsoftdataverseWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof microsoftdataverseAuthConfig
>;

export type InternalMicrosoftDataversePlugin =
	BaseMicrosoftDataversePlugin<MicrosoftDataversePluginOptions>;

export type ExternalMicrosoftDataversePlugin<
	T extends MicrosoftDataversePluginOptions,
> = BaseMicrosoftDataversePlugin<T>;

export function microsoftdataverse<
	const T extends MicrosoftDataversePluginOptions,
>(
	// Safe: every MicrosoftDataversePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MicrosoftDataversePluginOptions &
		T = {} as MicrosoftDataversePluginOptions & T,
): ExternalMicrosoftDataversePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createDataverseTokenResolver();
	const learnOrganization = createOrganizationLinker();
	return {
		id: 'microsoftdataverse',
		schema: MicrosoftDataverseSchema,
		options: options,
		hooks: options.hooks,
		endpoints: microsoftdataverseEndpointsNested,
		webhooks: microsoftdataverseWebhooksNested,
		webhookSchemas: microsoftdataverseWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: microsoftdataverseAuthConfig,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: MICROSOFT_AUTHORIZE_URL,
			tokenUrl: MICROSOFT_TOKEN_URL,
			scopes: DATAVERSE_SIGN_IN_SCOPES,
		},
		endpointMeta: microsoftdataverseEndpointMeta,
		endpointSchemas: microsoftdataverseEndpointSchemas,
		pluginWebhookMatcher: matchMicrosoftDataverseWebhook,
		pluginTenantWebhookMatcher: matchMicrosoftDataverseTenant,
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
		keyBuilder: async (ctx: MicrosoftDataverseKeyBuilderContext, source) => {
			// Plugin options belong to the default tenant; every other tenant uses
			// its own stored values.
			const tenant = ctx.tenantId ?? 'default';
			const local = tenant === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					local?.webhookSecret ??
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ??
					''
				);
			}
			if (source !== 'endpoint') return '';
			const origin = await resolveEnvironmentOrigin({
				tenantId: tenant,
				options: local,
				keys: ctx.keys,
			});
			let token: string;
			if (local?.key) {
				// A token passed as is (default tenant): the organization id is
				// learned with it too, so webhooks route for this tenant.
				token = local.key;
			} else if (ctx.authType === 'oauth_2') {
				token = await getOAuthAccessToken(ctx, {
					plugin: 'microsoftdataverse',
					tokenUrl: MICROSOFT_TOKEN_URL,
					// A refresh trades the refresh token for a token for this
					// account's environment (see DATAVERSE_SIGN_IN_SCOPES).
					extraParams: { scope: `${origin}/user_impersonation offline_access` },
				});
				// The token from the sign-in itself is for the Global Discovery
				// Service: trade it for one for the environment before the first call.
				const refresh = (ctx as Record<string, unknown>)._refreshAuth;
				if (
					tokenFitsEnvironment(token, origin) === false &&
					typeof refresh === 'function'
				) {
					token = await (refresh as () => Promise<string>)();
				}
			} else {
				const explicit =
					local?.clientSecret !== undefined ||
					local?.clientId !== undefined ||
					local?.directoryId !== undefined;
				const [clientSecret, clientId, directoryId] = explicit
					? [local?.clientSecret, local?.clientId, local?.directoryId]
					: await Promise.all([
							tryGetStoredKey(() => ctx.keys?.get_api_key()),
							tryGetStoredKey(() => ctx.keys?.get_client_id?.()),
							tryGetStoredKey(() => ctx.keys?.get_directory_id?.()),
						]);
				if (!clientSecret || !clientId || !directoryId) {
					throw new AuthMissingError('microsoftdataverse', 'api_key');
				}
				const credential = {
					environmentOrigin: origin,
					directoryId,
					clientId,
					clientSecret,
				};
				// Core's one-time refresh after a 401 on a read mints a new token (Y63).
				(ctx as Record<string, unknown>)._refreshAuth = () =>
					resolveToken(tenant, credential, true);
				token = await resolveToken(tenant, credential);
			}
			await learnOrganization(tenant, ctx, origin, token);
			return token;
		},
	} satisfies InternalMicrosoftDataversePlugin;
}

export {
	DATAVERSE_SIGN_IN_SCOPES,
	dataverseEnvironmentOrigin,
	MICROSOFT_AUTHORIZE_URL,
	MICROSOFT_TOKEN_URL,
} from './auth';
export {
	createDataverseOperation,
	DATAVERSE_OPERATION_IDS,
} from './endpoints';
export type {
	DataverseOperationId,
	MicrosoftDataverseEndpointInputs,
	MicrosoftDataverseEndpointOutputs,
} from './endpoints/types';
export {
	MicrosoftDataverseEndpointInputSchemas,
	MicrosoftDataverseEndpointOutputSchemas,
} from './endpoints/types';
export {
	DataverseExecutionContextSchema,
	matchMicrosoftDataverseTenant,
	matchMicrosoftDataverseWebhook,
	verifyDataverseWebhookKey,
} from './webhooks';
