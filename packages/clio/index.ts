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
import type { ClioRegion } from './auth';
import { clioAppRegionOf, clioAuthUrl, clioTokenUrl } from './auth';
import { tryGetStoredKey } from './client';
import {
	clioEndpointSchemas,
	clioEndpointsNested,
	clioEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	ClioEndpointInputs,
	ClioEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ClioSchema } from './schema';
import {
	clioWebhookSchemas,
	clioWebhooksNested,
	matchClioWebhook,
} from './webhooks';

export type ClioPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** A Clio access token for the default tenant. */
	key?: string;
	/**
	 * The Clio region (`us`, `eu`, `ca` or `au`). With OAuth it applies to every
	 * tenant: a Clio developer application belongs to one region. With stored
	 * access tokens it covers the default tenant only; other tenants store
	 * their own `region`.
	 */
	region?: ClioRegion;
	/**
	 * The default tenant's webhook shared secrets (one per line). Other tenants
	 * keep theirs as `webhook_signature`; webhooks.create adds each new one.
	 */
	webhookSecret?: string;
	hooks?: InternalClioPlugin['hooks'];
	webhookHooks?: InternalClioPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof clioEndpointsNested>;
};

/**
 * OAuth 2 through a Clio developer application (`oauth_2`, default), or an
 * access token obtained elsewhere stored per account with the account's
 * `region` (`api_key`). Each account keeps its webhooks' shared secrets
 * (`webhook_signature`, one per line).
 */
export const clioAuthConfig = {
	api_key: {
		account: ['region', 'webhook_signature'] as const,
	},
	oauth_2: {
		account: ['webhook_signature'] as const,
	},
} as const satisfies PluginAuthConfig;

export type ClioContext = CorsairPluginContext<
	typeof ClioSchema,
	ClioPluginOptions,
	undefined,
	typeof clioAuthConfig
>;

export type ClioKeyBuilderContext = KeyBuilderContext<
	ClioPluginOptions,
	typeof clioAuthConfig
>;

export type ClioBoundEndpoints = BindEndpoints<typeof clioEndpointsNested>;

export type ClioEndpoints = {
	[Id in keyof ClioEndpointOutputs]: CorsairEndpoint<
		ClioContext,
		ClioEndpointInputs[Id],
		ClioEndpointOutputs[Id]
	>;
};

export type ClioWebhooks = typeof clioWebhooksNested;

export { clioEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const clioEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof clioEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseClioPlugin<T extends ClioPluginOptions> = CorsairPlugin<
	'clio',
	typeof ClioSchema,
	typeof clioEndpointsNested,
	typeof clioWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof clioAuthConfig
>;

export type InternalClioPlugin = BaseClioPlugin<ClioPluginOptions>;

export type ExternalClioPlugin<T extends ClioPluginOptions> = BaseClioPlugin<T>;

export function clio<const T extends ClioPluginOptions>(
	// Safe: every ClioPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ClioPluginOptions & T = {} as ClioPluginOptions & T,
): ExternalClioPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	// The OAuth app's region, the same for every OAuth tenant.
	const appRegion = clioAppRegionOf(options);
	return {
		id: 'clio',
		schema: ClioSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: clioEndpointsNested,
		webhooks: clioWebhooksNested,
		webhookSchemas: clioWebhookSchemas,
		authConfig: clioAuthConfig,
		oauthConfig: {
			providerName: 'Clio',
			authUrl: clioAuthUrl(appRegion),
			tokenUrl: clioTokenUrl(appRegion),
			// A Clio app's permissions are chosen in the developer portal; the
			// authorize link takes no scope.
			scopes: [],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		endpointMeta: clioEndpointMeta,
		endpointSchemas: clioEndpointSchemas,
		pluginWebhookMatcher: matchClioWebhook,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last.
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
		keyBuilder: async (ctx: ClioKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const keys = ctx.keys;
				const stored =
					keys && 'get_webhook_signature' in keys
						? await tryGetStoredKey(async () => keys.get_webhook_signature())
						: undefined;
				// The default tenant's option and the secrets webhooks.create stored are
				// both accepted (one per line), so an agent-created webhook still verifies.
				const option = isDefaultTenant ? options.webhookSecret : undefined;
				return [option, stored].filter(Boolean).join('\n');
			}
			if (source !== 'endpoint') return '';
			if (isDefaultTenant && options.key) return options.key;
			if (!ctx.keys) throw new AuthMissingError('clio', ctx.authType);
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'clio',
					tokenUrl: clioTokenUrl(appRegion),
					tokenAuthMethod: 'body',
				});
			}
			const keys = ctx.keys;
			const token =
				'get_api_key' in keys
					? await tryGetStoredKey(async () => keys.get_api_key())
					: undefined;
			if (!token) throw new AuthMissingError('clio', 'api_key');
			return token;
		},
	} satisfies InternalClioPlugin;
}

export type { ClioRegion } from './auth';
export {
	CLIO_HOSTS,
	clioApiBase,
	clioAppRegionOf,
	clioAuthUrl,
	clioTokenUrl,
} from './auth';
export {
	CLIO_OPERATION_IDS,
	createClioOperation,
	getClioInputSchema,
	getClioOutputSchema,
} from './endpoints';
export type {
	ClioEndpointInputs,
	ClioEndpointOutputs,
	ClioJsonValue,
	ClioOperationId,
} from './endpoints/types';
export {
	ClioEndpointInputSchemas,
	ClioEndpointOutputSchemas,
} from './endpoints/types';
export type { ClioWebhookEvent } from './webhooks';
export {
	clioWebhookSecrets,
	verifyClioSignature,
} from './webhooks';
