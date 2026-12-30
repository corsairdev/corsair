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
import { tryGetStoredKey } from './client';
import {
	promptlayerEndpointMeta as generatedEndpointMeta,
	promptlayerEndpointSchemas,
	promptlayerEndpointsNested,
} from './endpoints/catalog';
import type {
	PromptLayerEndpointInputs,
	PromptLayerEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PromptLayerSchema } from './schema';
import {
	matchPromptLayerTenant,
	matchPromptLayerWebhook,
	promptlayerWebhookSchemas,
	promptlayerWebhooks,
	protectPromptLayerWebhookHooks,
} from './webhooks';

export type PromptLayerPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A workspace API key from the API Keys page in PromptLayer. */
	key?: string;
	/** Signing secret for the default workspace's webhook. */
	webhookSecret?: string;
	/**
	 * Override the PromptLayer API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalPromptLayerPlugin['hooks'];
	webhookHooks?: InternalPromptLayerPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof promptlayerEndpointsNested>;
};

/** One API key per connected account, sent in the `X-API-Key` header. */
export const promptlayerAuthConfig = {
	api_key: { account: ['workspace_id'] },
} as const satisfies PluginAuthConfig;

export type PromptLayerContext = CorsairPluginContext<
	typeof PromptLayerSchema,
	PromptLayerPluginOptions,
	undefined,
	typeof promptlayerAuthConfig
>;

export type PromptLayerKeyBuilderContext = KeyBuilderContext<
	PromptLayerPluginOptions,
	typeof promptlayerAuthConfig
>;

export type PromptLayerBoundEndpoints = BindEndpoints<
	typeof promptlayerEndpointsNested
>;

export type PromptLayerEndpoints = {
	[Id in keyof PromptLayerEndpointOutputs]: CorsairEndpoint<
		PromptLayerContext,
		PromptLayerEndpointInputs[Id],
		PromptLayerEndpointOutputs[Id]
	>;
};

export { promptlayerEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const promptlayerEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof promptlayerEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePromptLayerPlugin<T extends PromptLayerPluginOptions> =
	CorsairPlugin<
		'promptlayer',
		typeof PromptLayerSchema,
		typeof promptlayerEndpointsNested,
		typeof promptlayerWebhooks,
		T,
		typeof defaultAuthType,
		typeof promptlayerAuthConfig
	>;

export type InternalPromptLayerPlugin =
	BasePromptLayerPlugin<PromptLayerPluginOptions>;

export type ExternalPromptLayerPlugin<T extends PromptLayerPluginOptions> =
	BasePromptLayerPlugin<T>;

/**
 * @deprecated PromptLayer went offline on 20 December 2026 and closed, so calls
 * made with this plugin fail. Use `langfuse()` from `@corsair-dev/langfuse` for
 * prompts, traces, scores and datasets.
 */
export function promptlayer<const T extends PromptLayerPluginOptions>(
	// Safe: every PromptLayerPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PromptLayerPluginOptions &
		T = {} as PromptLayerPluginOptions & T,
): ExternalPromptLayerPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'promptlayer',
		schema: PromptLayerSchema,
		options: options,
		hooks: options.hooks,
		endpoints: promptlayerEndpointsNested,
		webhooks: promptlayerWebhooks,
		webhookSchemas: promptlayerWebhookSchemas,
		webhookHooks: protectPromptLayerWebhookHooks(options.webhookHooks),
		authConfig: promptlayerAuthConfig,
		endpointMeta: promptlayerEndpointMeta,
		endpointSchemas: promptlayerEndpointSchemas,
		pluginWebhookMatcher: matchPromptLayerWebhook,
		pluginTenantWebhookMatcher: matchPromptLayerTenant,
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
		keyBuilder: async (ctx: PromptLayerKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (ctx.tenantId === 'default' && options.webhookSecret)
					return options.webhookSecret;
				return (
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ?? ''
				);
			}
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('promptlayer', 'api_key');
			return storedKey;
		},
	} satisfies InternalPromptLayerPlugin;
}

export {
	createPromptLayerOperation,
	getPromptLayerInputSchema,
	getPromptLayerOutputSchema,
	PROMPTLAYER_OPERATION_IDS,
} from './endpoints';
export type {
	PromptLayerEndpointInputs,
	PromptLayerEndpointOutputs,
	PromptLayerJsonValue,
	PromptLayerOperationId,
} from './endpoints/types';
export {
	PromptLayerEndpointInputSchemas,
	PromptLayerEndpointOutputSchemas,
} from './endpoints/types';
