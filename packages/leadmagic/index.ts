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
import { AuthMissingError } from 'corsair/core';
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import { tryGetStoredKey } from './client';
import {
	leadmagicEndpointMeta as generatedEndpointMeta,
	leadmagicEndpointSchemas,
	leadmagicEndpointsNested,
} from './endpoints/catalog';
import type {
	LeadmagicEndpointInputs,
	LeadmagicEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LeadmagicSchema } from './schema';
import {
	leadmagicWebhookSchemas,
	leadmagicWebhooksNested,
	matchLeadmagicTenantWebhook,
	matchLeadmagicWebhook,
} from './webhooks';

export type LeadmagicPluginOptions = {
	/**
	 * `managed_pricing` runs enrichment and search on Corsair's LeadMagic key,
	 * billed in Corsair credits by the `credits_consumed` LeadMagic reports.
	 */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** API key from the LeadMagic dashboard. */
	key?: string;
	/**
	 * For the default tenant, override the LeadMagic API base URL, for example to use a proxy.
	 */
	baseUrl?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalLeadmagicPlugin['hooks'];
	webhookHooks?: InternalLeadmagicPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof leadmagicEndpointsNested>;
};

/** One API key per connected account, sent in the `X-API-Key` header. */
export const leadmagicAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type LeadmagicContext = CorsairPluginContext<
	typeof LeadmagicSchema,
	LeadmagicPluginOptions,
	undefined,
	typeof leadmagicAuthConfig
>;

export type LeadmagicKeyBuilderContext = KeyBuilderContext<
	LeadmagicPluginOptions,
	typeof leadmagicAuthConfig
>;

export type LeadmagicBoundEndpoints = BindEndpoints<
	typeof leadmagicEndpointsNested
>;

export type LeadmagicEndpoints = {
	[Id in keyof LeadmagicEndpointOutputs]: CorsairEndpoint<
		LeadmagicContext,
		LeadmagicEndpointInputs[Id],
		LeadmagicEndpointOutputs[Id]
	>;
};

export { leadmagicEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const leadmagicEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof leadmagicEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

const leadmagicManagedPricingCache = createManagedPricingCredentialCache();

export type BaseLeadmagicPlugin<T extends LeadmagicPluginOptions> =
	CorsairPlugin<
		'leadmagic',
		typeof LeadmagicSchema,
		typeof leadmagicEndpointsNested,
		typeof leadmagicWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof leadmagicAuthConfig
	>;

export type InternalLeadmagicPlugin =
	BaseLeadmagicPlugin<LeadmagicPluginOptions>;

export type ExternalLeadmagicPlugin<T extends LeadmagicPluginOptions> =
	BaseLeadmagicPlugin<T>;

export function leadmagic<const T extends LeadmagicPluginOptions>(
	// Safe: every LeadmagicPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LeadmagicPluginOptions & T = {} as LeadmagicPluginOptions &
		T,
): ExternalLeadmagicPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"leadmagic: `key` can't be used with authType 'managed_pricing', which runs on Corsair's LeadMagic key. Drop `key`, or use authType 'api_key' to call LeadMagic with your own key.",
		);
	}
	// Corsair's key only goes to LeadMagic itself, never to a proxy.
	if (options.authType === 'managed_pricing' && options.baseUrl?.trim()) {
		throw new Error(
			"leadmagic: `baseUrl` can't be used with authType 'managed_pricing', which sends Corsair's LeadMagic key to api.leadmagic.io only. Drop `baseUrl`, or use authType 'api_key' with your own key.",
		);
	}
	return {
		id: 'leadmagic',
		schema: LeadmagicSchema,
		options: options,
		hooks: options.hooks,
		endpoints: leadmagicEndpointsNested,
		webhooks: leadmagicWebhooksNested,
		webhookSchemas: leadmagicWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: leadmagicAuthConfig,
		endpointMeta: leadmagicEndpointMeta,
		endpointSchemas: leadmagicEndpointSchemas,
		pluginWebhookMatcher: matchLeadmagicWebhook,
		pluginTenantWebhookMatcher: matchLeadmagicTenantWebhook,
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
		keyBuilder: async (ctx: LeadmagicKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				if (local?.webhookSecret) return local.webhookSecret;
				// Managed pricing stores no signing secret: the routes that set up
				// webhooks (client webhooks, batches) are refused on Corsair's key.
				const secret =
					ctx.authType === 'managed_pricing'
						? undefined
						: await tryGetStoredKey(() => ctx.keys?.get_webhook_signature());
				if (!secret?.trim()) {
					throw new AuthMissingError('leadmagic', 'webhook_signature');
				}
				return secret;
			}
			if (local?.key) return local.key;
			if (ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'leadmagic',
					cache: leadmagicManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('leadmagic', 'api_key');
			return storedKey;
		},
	} satisfies InternalLeadmagicPlugin;
}

export {
	createLeadmagicOperation,
	getLeadmagicInputSchema,
	getLeadmagicOutputSchema,
	LEADMAGIC_OPERATION_IDS,
} from './endpoints';
export type {
	LeadmagicEndpointInputs,
	LeadmagicEndpointOutputs,
	LeadmagicJsonValue,
	LeadmagicOperationId,
} from './endpoints/types';
export {
	LeadmagicEndpointInputSchemas,
	LeadmagicEndpointOutputSchemas,
} from './endpoints/types';
export type { LeadmagicWebhookPayload } from './webhooks';
