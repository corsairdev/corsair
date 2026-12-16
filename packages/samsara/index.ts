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
import type { SamsaraRegion } from './auth';
import {
	createSamsaraTenantLinkResolver,
	samsaraAppRegionOf,
	samsaraAuthUrl,
	samsaraTokenUrl,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	samsaraEndpointMeta as generatedEndpointMeta,
	samsaraEndpointSchemas,
	samsaraEndpointsNested,
} from './endpoints/catalog';
import type {
	SamsaraEndpointInputs,
	SamsaraEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SamsaraSchema } from './schema';
import {
	matchSamsaraTenantWebhook,
	matchSamsaraWebhook,
	samsaraWebhookSchemas,
	samsaraWebhooksNested,
} from './webhooks';

export type SamsaraPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** A Samsara API token for the default tenant (Settings > API Tokens). */
	key?: string;
	/**
	 * The Samsara region (`us`, `eu` or `ca`). With OAuth it applies to every
	 * tenant: a Marketplace app belongs to one region's developer portal. With
	 * API tokens it covers the default tenant only; other tenants store their
	 * own `region`.
	 */
	region?: SamsaraRegion;
	/**
	 * The default tenant's webhook secret keys (base64, one per line). Other
	 * tenants store theirs as `webhook_signature`.
	 */
	webhookSecret?: string;
	hooks?: InternalSamsaraPlugin['hooks'];
	webhookHooks?: InternalSamsaraPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof samsaraEndpointsNested>;
};

/**
 * An API token (`api_key`, default) per org, with the org's `region`; or OAuth
 * 2 through a Samsara Marketplace app (`oauth_2`). Each account stores its
 * `org_id` (webhook routing) and its webhooks' secret keys
 * (`webhook_signature`).
 */
export const samsaraAuthConfig = {
	api_key: {
		account: ['region', 'org_id', 'webhook_signature'] as const,
	},
	oauth_2: {
		account: ['org_id', 'webhook_signature'] as const,
	},
} as const satisfies PluginAuthConfig;

export type SamsaraContext = CorsairPluginContext<
	typeof SamsaraSchema,
	SamsaraPluginOptions,
	undefined,
	typeof samsaraAuthConfig
>;

export type SamsaraKeyBuilderContext = KeyBuilderContext<
	SamsaraPluginOptions,
	typeof samsaraAuthConfig
>;

export type SamsaraBoundEndpoints = BindEndpoints<
	typeof samsaraEndpointsNested
>;

export type SamsaraEndpoints = {
	[Id in keyof SamsaraEndpointOutputs]: CorsairEndpoint<
		SamsaraContext,
		SamsaraEndpointInputs[Id],
		SamsaraEndpointOutputs[Id]
	>;
};

export type SamsaraWebhooks = typeof samsaraWebhooksNested;

export { samsaraEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const samsaraEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof samsaraEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSamsaraPlugin<T extends SamsaraPluginOptions> = CorsairPlugin<
	'samsara',
	typeof SamsaraSchema,
	typeof samsaraEndpointsNested,
	typeof samsaraWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof samsaraAuthConfig
>;

export type InternalSamsaraPlugin = BaseSamsaraPlugin<SamsaraPluginOptions>;

export type ExternalSamsaraPlugin<T extends SamsaraPluginOptions> =
	BaseSamsaraPlugin<T>;

export function samsara<const T extends SamsaraPluginOptions>(
	// Safe: every SamsaraPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SamsaraPluginOptions & T = {} as SamsaraPluginOptions & T,
): ExternalSamsaraPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	// The OAuth app's region, the same for every OAuth tenant.
	const appRegion = samsaraAppRegionOf(options);
	return {
		id: 'samsara',
		schema: SamsaraSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: samsaraEndpointsNested,
		webhooks: samsaraWebhooksNested,
		webhookSchemas: samsaraWebhookSchemas,
		authConfig: samsaraAuthConfig,
		oauthConfig: {
			providerName: 'Samsara',
			authUrl: samsaraAuthUrl(appRegion),
			tokenUrl: samsaraTokenUrl(appRegion),
			// admin:write grants read and write; admin:read is read-only.
			scopes: ['admin:write'],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
		},
		endpointMeta: samsaraEndpointMeta,
		endpointSchemas: samsaraEndpointSchemas,
		pluginWebhookMatcher: matchSamsaraWebhook,
		pluginTenantWebhookMatcher: matchSamsaraTenantWebhook,
		oauthWebhookTenantLinkResolver: createSamsaraTenantLinkResolver(appRegion),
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
		keyBuilder: async (ctx: SamsaraKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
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
			if (!ctx.keys) throw new AuthMissingError('samsara', ctx.authType);
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'samsara',
					tokenUrl: samsaraTokenUrl(appRegion),
					tokenAuthMethod: 'basic',
				});
			}
			const keys = ctx.keys;
			const token =
				'get_api_key' in keys
					? await tryGetStoredKey(async () => keys.get_api_key())
					: undefined;
			if (!token) throw new AuthMissingError('samsara', 'api_key');
			return token;
		},
	} satisfies InternalSamsaraPlugin;
}

export type { SamsaraRegion } from './auth';
export {
	SAMSARA_HOSTS,
	samsaraApiBase,
	samsaraAppRegionOf,
	samsaraAuthUrl,
	samsaraTokenUrl,
} from './auth';
export {
	createSamsaraOperation,
	getSamsaraInputSchema,
	getSamsaraOutputSchema,
	SAMSARA_OPERATION_IDS,
} from './endpoints';
export type {
	SamsaraEndpointInputs,
	SamsaraEndpointOutputs,
	SamsaraJsonValue,
	SamsaraOperationId,
} from './endpoints/types';
export {
	SamsaraEndpointInputSchemas,
	SamsaraEndpointOutputSchemas,
} from './endpoints/types';
export type { SamsaraWebhookEvent } from './webhooks';
export {
	samsaraWebhookSecrets,
	verifySamsaraSignature,
} from './webhooks';
