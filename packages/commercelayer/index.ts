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
	commercelayerAccessToken,
	commercelayerCredentialsOf,
	tryGetStoredKey,
} from './client';
import {
	commercelayerEndpointSchemas,
	commercelayerEndpointsNested,
	commercelayerEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CommercelayerEndpointInputs,
	CommercelayerEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CommercelayerSchema } from './schema';
import {
	commercelayerWebhookSchemas,
	commercelayerWebhooks,
	matchCommercelayerTenantWebhook,
	matchCommercelayerWebhook,
	protectCommercelayerWebhookHooks,
} from './webhooks';

export type CommercelayerPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * An integration's client secret (Settings > API credentials > Integration),
	 * for the default tenant. The plugin trades it, with `clientId`, for an
	 * access token (2 hours) and keeps it until 15 minutes before it expires.
	 */
	key?: string;
	/** The integration's client id, for the default tenant; other tenants store theirs as `client_id`. */
	clientId?: string;
	/**
	 * The webhooks' shared secret, for the default tenant; other tenants store
	 * theirs as `webhook_signature`. Several secrets (one per webhook, or while
	 * one is replaced), separated by commas or new lines, are all accepted.
	 */
	webhookSecret?: string;
	hooks?: InternalCommercelayerPlugin['hooks'];
	webhookHooks?: InternalCommercelayerPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof commercelayerEndpointsNested>;
};

/**
 * Integration credentials: the client secret is the key, and each account
 * stores the integration's `client_id`. An account can also store its
 * organization's id (`organization_id`, from organization.get), which routes
 * webhook deliveries to it.
 */
export const commercelayerAuthConfig = {
	api_key: { account: ['client_id', 'organization_id'] },
} as const satisfies PluginAuthConfig;

export type CommercelayerContext = CorsairPluginContext<
	typeof CommercelayerSchema,
	CommercelayerPluginOptions,
	undefined,
	typeof commercelayerAuthConfig
>;

export type CommercelayerKeyBuilderContext = KeyBuilderContext<
	CommercelayerPluginOptions,
	typeof commercelayerAuthConfig
>;

export type CommercelayerBoundEndpoints = BindEndpoints<
	typeof commercelayerEndpointsNested
>;

export type CommercelayerEndpoints = {
	[Id in keyof CommercelayerEndpointOutputs]: CorsairEndpoint<
		CommercelayerContext,
		CommercelayerEndpointInputs[Id],
		CommercelayerEndpointOutputs[Id]
	>;
};

export { commercelayerEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const commercelayerEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof commercelayerEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCommercelayerPlugin<T extends CommercelayerPluginOptions> =
	CorsairPlugin<
		'commercelayer',
		typeof CommercelayerSchema,
		typeof commercelayerEndpointsNested,
		typeof commercelayerWebhooks,
		T,
		typeof defaultAuthType,
		typeof commercelayerAuthConfig
	>;

export type InternalCommercelayerPlugin =
	BaseCommercelayerPlugin<CommercelayerPluginOptions>;

export type ExternalCommercelayerPlugin<T extends CommercelayerPluginOptions> =
	BaseCommercelayerPlugin<T>;

export function commercelayer<const T extends CommercelayerPluginOptions>(
	// Safe: every CommercelayerPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CommercelayerPluginOptions &
		T = {} as CommercelayerPluginOptions & T,
): ExternalCommercelayerPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'commercelayer',
		schema: CommercelayerSchema,
		options: options,
		hooks: options.hooks,
		endpoints: commercelayerEndpointsNested,
		webhooks: commercelayerWebhooks,
		webhookSchemas: commercelayerWebhookSchemas,
		webhookHooks: protectCommercelayerWebhookHooks(options.webhookHooks),
		authConfig: commercelayerAuthConfig,
		endpointMeta: commercelayerEndpointMeta,
		endpointSchemas: commercelayerEndpointSchemas,
		pluginWebhookMatcher: matchCommercelayerWebhook,
		pluginTenantWebhookMatcher: matchCommercelayerTenantWebhook,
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
		keyBuilder: async (ctx: CommercelayerKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const secret =
					(isDefaultTenant ? options.webhookSecret?.trim() : undefined) ||
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature()));
				if (!secret) {
					throw new AuthMissingError('commercelayer', 'webhook_signature');
				}
				return secret;
			}
			if (source !== 'endpoint') return '';
			// The integration's id and secret become an access token, cached per
			// integration until 15 minutes before it expires.
			const credentials = await commercelayerCredentialsOf({
				tenantId: ctx.tenantId,
				options,
				keys: ctx.keys,
			});
			return commercelayerAccessToken(credentials);
		},
	} satisfies InternalCommercelayerPlugin;
}

export {
	COMMERCELAYER_API_BASE,
	COMMERCELAYER_API_VERSION,
	commercelayerApiBase,
} from './client';
export {
	COMMERCELAYER_OPERATION_IDS,
	createCommercelayerOperation,
	getCommercelayerInputSchema,
	getCommercelayerOutputSchema,
} from './endpoints';
export type {
	CommercelayerEndpointInputs,
	CommercelayerEndpointOutputs,
	CommercelayerJsonValue,
	CommercelayerOperationId,
} from './endpoints/types';
export {
	CommercelayerEndpointInputSchemas,
	CommercelayerEndpointOutputSchemas,
} from './endpoints/types';
export type { CommercelayerWebhookPayload } from './webhooks';
export {
	COMMERCELAYER_WEBHOOK_EVENTS,
	verifyCommercelayerSignature,
} from './webhooks';
