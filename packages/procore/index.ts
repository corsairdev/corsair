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
import type { ProcoreEnvironment } from './auth';
import {
	createProcoreTenantLinkResolver,
	createProcoreTokenResolver,
	procoreAuthUrl,
	procoreEnvironmentOf,
	procoreTokenUrl,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	procoreEndpointMeta as generatedEndpointMeta,
	procoreEndpointSchemas,
	procoreEndpointsNested,
} from './endpoints/catalog';
import type {
	ProcoreEndpointInputs,
	ProcoreEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ProcoreSchema } from './schema';
import {
	matchProcoreTenantWebhook,
	matchProcoreWebhook,
	procoreWebhookSchemas,
	procoreWebhooksNested,
} from './webhooks';

export type ProcorePluginOptions = {
	authType?: PickAuth<'oauth_2' | 'api_key'>;
	/**
	 * A Procore access token for the default tenant, used as is (it expires
	 * after 90 minutes). Left out, the plugin uses the tenant's OAuth tokens
	 * (refreshed by core) or its service account's client credentials.
	 */
	key?: string;
	/**
	 * `sandbox` for an app's Developer Sandbox credentials
	 * (login-sandbox.procore.com, sandbox.procore.com), else production. A
	 * Procore app's credentials work in one environment only, so this applies
	 * to every tenant: the sign-in link, the code exchange, refreshes,
	 * service-account tokens and API calls all use it.
	 */
	environment?: ProcoreEnvironment;
	/**
	 * The default tenant's webhook secret: the `Authorization` value its
	 * Procore hooks send. Other tenants use their stored `webhook_signature`.
	 */
	webhookSecret?: string;
	hooks?: InternalProcorePlugin['hooks'];
	webhookHooks?: InternalProcorePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof procoreEndpointsNested>;
};

/**
 * OAuth 2 with your own Procore app (`oauth_2`, a user signs in), or a
 * Developer Managed Service Account (`api_key`: the account stores the app's
 * `client_id` and `client_secret`, exchanged for tokens with the client
 * credentials grant; a stored API key is used as an access token when they
 * are missing). Each account stores its Procore `company_id` (the default
 * Procore-Company-Id header, and the id webhook events route by) and its
 * webhook secret (`webhook_signature`).
 */
export const procoreAuthConfig = {
	oauth_2: {
		account: ['company_id', 'webhook_signature'] as const,
	},
	api_key: {
		account: [
			'client_id',
			'client_secret',
			'company_id',
			'webhook_signature',
		] as const,
	},
} as const satisfies PluginAuthConfig;

export type ProcoreContext = CorsairPluginContext<
	typeof ProcoreSchema,
	ProcorePluginOptions,
	undefined,
	typeof procoreAuthConfig
>;

export type ProcoreKeyBuilderContext = KeyBuilderContext<
	ProcorePluginOptions,
	typeof procoreAuthConfig
>;

export type ProcoreBoundEndpoints = BindEndpoints<
	typeof procoreEndpointsNested
>;

export type ProcoreEndpoints = {
	[Id in keyof ProcoreEndpointOutputs]: CorsairEndpoint<
		ProcoreContext,
		ProcoreEndpointInputs[Id],
		ProcoreEndpointOutputs[Id]
	>;
};

export type ProcoreWebhooks = typeof procoreWebhooksNested;

export { procoreEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const procoreEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof procoreEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseProcorePlugin<T extends ProcorePluginOptions> = CorsairPlugin<
	'procore',
	typeof ProcoreSchema,
	typeof procoreEndpointsNested,
	typeof procoreWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof procoreAuthConfig
>;

export type InternalProcorePlugin = BaseProcorePlugin<ProcorePluginOptions>;

export type ExternalProcorePlugin<T extends ProcorePluginOptions> =
	BaseProcorePlugin<T>;

export function procore<const T extends ProcorePluginOptions>(
	// Safe: every ProcorePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ProcorePluginOptions & T = {} as ProcorePluginOptions & T,
): ExternalProcorePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	// One environment for the app and every tenant (sign-in, exchange, refresh, API).
	const appEnvironment = procoreEnvironmentOf(options);
	const serviceAccountToken = createProcoreTokenResolver();
	return {
		id: 'procore',
		schema: ProcoreSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: procoreEndpointsNested,
		webhooks: procoreWebhooksNested,
		webhookSchemas: procoreWebhookSchemas,
		authConfig: procoreAuthConfig,
		oauthConfig: {
			providerName: 'Procore',
			authUrl: procoreAuthUrl(appEnvironment),
			tokenUrl: procoreTokenUrl(appEnvironment),
			// Procore has no OAuth scopes: an app's access comes from its manifest
			// and the signed-in user's permissions.
			scopes: [],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		endpointMeta: procoreEndpointMeta,
		endpointSchemas: procoreEndpointSchemas,
		pluginWebhookMatcher: matchProcoreWebhook,
		pluginTenantWebhookMatcher: matchProcoreTenantWebhook,
		oauthWebhookTenantLinkResolver:
			createProcoreTenantLinkResolver(appEnvironment),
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
		keyBuilder: async (ctx: ProcoreKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				// The Authorization value the tenant's hooks send: the option for the
				// default tenant, else the account's stored webhook_signature.
				if (isDefaultTenant && options.webhookSecret) {
					return options.webhookSecret;
				}
				const keys = ctx.keys;
				if (keys && 'get_webhook_signature' in keys) {
					return (
						(await tryGetStoredKey(async () => keys.get_webhook_signature())) ??
						''
					);
				}
				return '';
			}
			if (source !== 'endpoint') return '';
			if (isDefaultTenant && options.key) return options.key;
			if (!ctx.keys) throw new AuthMissingError('procore', ctx.authType);
			if (ctx.authType === 'api_key') {
				const keys = ctx.keys;
				if (!('get_client_id' in keys)) {
					throw new AuthMissingError('procore', 'api_key');
				}
				const [clientId, clientSecret] = await Promise.all([
					tryGetStoredKey(async () => keys.get_client_id()),
					tryGetStoredKey(async () => keys.get_client_secret()),
				]);
				if (clientId && clientSecret) {
					return serviceAccountToken(ctx.tenantId ?? 'default', {
						environment: appEnvironment,
						clientId,
						clientSecret,
					});
				}
				const token = await tryGetStoredKey(async () => keys.get_api_key());
				if (!token) throw new AuthMissingError('procore', 'api_key');
				return token;
			}
			// Access tokens last 90 minutes and each refresh token works once;
			// core refreshes against the app's environment and stores the new pair.
			return getOAuthAccessToken(ctx, {
				plugin: 'procore',
				tokenUrl: procoreTokenUrl(appEnvironment),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalProcorePlugin;
}

export type { ProcoreEnvironment } from './auth';
export {
	PROCORE_HOSTS,
	procoreApiBase,
	procoreAuthUrl,
	procoreEnvironmentOf,
	procoreTokenUrl,
} from './auth';
export {
	createProcoreOperation,
	getProcoreInputSchema,
	getProcoreOutputSchema,
	PROCORE_OPERATION_IDS,
} from './endpoints';
export type {
	ProcoreEndpointInputs,
	ProcoreEndpointOutputs,
	ProcoreJsonValue,
	ProcoreOperationId,
} from './endpoints/types';
export {
	ProcoreEndpointInputSchemas,
	ProcoreEndpointOutputSchemas,
} from './endpoints/types';
export type { ProcoreWebhookEvent } from './webhooks';
export {
	procoreWebhookSecrets,
	verifyProcoreAuthorization,
} from './webhooks';
