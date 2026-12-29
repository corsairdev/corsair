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
import type { AdyenAuthOptions } from './auth';
import {
	adyenAccountFields,
	checkAdyenStoredPairing,
	resolveAdyenTarget,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	adyenEndpointSchemas,
	adyenEndpointsNested,
	adyenEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import { adyenOperations } from './endpoints/manifest';
import type {
	AdyenEndpointInputs,
	AdyenEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AdyenSchema } from './schema';
import {
	adyenWebhookSchemas,
	adyenWebhooks,
	matchAdyenTenant,
	matchAdyenWebhook,
} from './webhooks';

export type AdyenPluginOptions = AdyenAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** An Adyen API credential from the Customer Area. */
	key?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalAdyenPlugin['hooks'];
	webhookHooks?: InternalAdyenPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof adyenEndpointsNested>;
};

/**
 * One API key per connected account. Test is the default. Live Checkout uses the company's live URL prefix. so the account stores it
 * beside the key (auth.ts reads it).
 */
export const adyenAuthConfig = {
	api_key: {
		account: adyenAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type AdyenContext = CorsairPluginContext<
	typeof AdyenSchema,
	AdyenPluginOptions,
	undefined,
	typeof adyenAuthConfig
>;

export type AdyenKeyBuilderContext = KeyBuilderContext<
	AdyenPluginOptions,
	typeof adyenAuthConfig
>;

export type AdyenBoundEndpoints = BindEndpoints<typeof adyenEndpointsNested>;

export type AdyenEndpoints = {
	[Id in keyof AdyenEndpointOutputs]: CorsairEndpoint<
		AdyenContext,
		AdyenEndpointInputs[Id],
		AdyenEndpointOutputs[Id]
	>;
};

export { adyenEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const adyenEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof adyenEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAdyenPlugin<T extends AdyenPluginOptions> = CorsairPlugin<
	'adyen',
	typeof AdyenSchema,
	typeof adyenEndpointsNested,
	typeof adyenWebhooks,
	T,
	typeof defaultAuthType,
	typeof adyenAuthConfig
>;

export type InternalAdyenPlugin = BaseAdyenPlugin<AdyenPluginOptions>;

export type ExternalAdyenPlugin<T extends AdyenPluginOptions> =
	BaseAdyenPlugin<T>;

export function adyen<const T extends AdyenPluginOptions>(
	// Safe: every AdyenPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AdyenPluginOptions & T = {} as AdyenPluginOptions & T,
): ExternalAdyenPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'adyen',
		schema: AdyenSchema,
		options: options,
		hooks: options.hooks,
		endpoints: adyenEndpointsNested,
		webhooks: adyenWebhooks,
		webhookSchemas: adyenWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: adyenAuthConfig,
		endpointMeta: adyenEndpointMeta,
		endpointSchemas: adyenEndpointSchemas,
		pluginWebhookMatcher: matchAdyenWebhook,
		pluginTenantWebhookMatcher: matchAdyenTenant,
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
		keyBuilder: async (ctx: AdyenKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if ((ctx.tenantId ?? 'default') === 'default' && options.webhookSecret)
					return options.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('adyen', 'webhook_signature');
				}
				return secret;
			}
			const host = adyenOperations.find(
				(op) => op.id === ctx.meteredOperationId,
			)?.host;
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveAdyenTarget(
					{ key: options.key, options, keys: ctx.keys },
					host,
				);
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('adyen', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkAdyenStoredPairing(
				(ctx.tenantId ?? 'default') === 'default' ? options : {},
				ctx.keys,
			);
			await resolveAdyenTarget(
				{ key: storedKey, tenantId: ctx.tenantId, options, keys: ctx.keys },
				host,
			);
			return storedKey;
		},
	} satisfies InternalAdyenPlugin;
}

export {
	ADYEN_OPERATION_IDS,
	createAdyenOperation,
	getAdyenInputSchema,
	getAdyenOutputSchema,
} from './endpoints';
export type {
	AdyenEndpointInputs,
	AdyenEndpointOutputs,
	AdyenJsonValue,
	AdyenOperationId,
} from './endpoints/types';
export {
	AdyenEndpointInputSchemas,
	AdyenEndpointOutputSchemas,
} from './endpoints/types';
