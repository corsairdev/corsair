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
	vlmrunEndpointMeta as generatedEndpointMeta,
	vlmrunEndpointSchemas,
	vlmrunEndpointsNested,
} from './endpoints/catalog';
import type {
	VlmRunEndpointInputs,
	VlmRunEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { VlmRunSchema } from './schema';
import {
	matchVlmRunTenant,
	matchVlmRunWebhook,
	protectVlmRunHooks,
	vlmrunWebhookSchemas,
	vlmrunWebhooks,
} from './webhooks';

export type VlmRunPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A VLM Run API key from the dashboard Settings → API keys. The same key authenticates Agents and Gateway requests. */
	key?: string;
	/** Webhook signing secret configured for the default tenant’s key. */
	webhookSecret?: string;
	/**
	 * Override the VLM Run API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalVlmRunPlugin['hooks'];
	webhookHooks?: InternalVlmRunPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof vlmrunEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const vlmrunAuthConfig = {
	api_key: { account: ['webhook_route_id'] },
} as const satisfies PluginAuthConfig;

export type VlmRunContext = CorsairPluginContext<
	typeof VlmRunSchema,
	VlmRunPluginOptions,
	undefined,
	typeof vlmrunAuthConfig
>;

export type VlmRunKeyBuilderContext = KeyBuilderContext<
	VlmRunPluginOptions,
	typeof vlmrunAuthConfig
>;

export type VlmRunBoundEndpoints = BindEndpoints<typeof vlmrunEndpointsNested>;

export type VlmRunEndpoints = {
	[Id in keyof VlmRunEndpointOutputs]: CorsairEndpoint<
		VlmRunContext,
		VlmRunEndpointInputs[Id],
		VlmRunEndpointOutputs[Id]
	>;
};

export { vlmrunEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const vlmrunEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof vlmrunEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseVlmRunPlugin<T extends VlmRunPluginOptions> = CorsairPlugin<
	'vlmrun',
	typeof VlmRunSchema,
	typeof vlmrunEndpointsNested,
	typeof vlmrunWebhooks,
	T,
	typeof defaultAuthType,
	typeof vlmrunAuthConfig
>;

export type InternalVlmRunPlugin = BaseVlmRunPlugin<VlmRunPluginOptions>;

export type ExternalVlmRunPlugin<T extends VlmRunPluginOptions> =
	BaseVlmRunPlugin<T>;

export function vlmrun<const T extends VlmRunPluginOptions>(
	// Safe: every VlmRunPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: VlmRunPluginOptions & T = {} as VlmRunPluginOptions & T,
): ExternalVlmRunPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'vlmrun',
		schema: VlmRunSchema,
		options: options,
		hooks: options.hooks,
		endpoints: vlmrunEndpointsNested,
		webhooks: vlmrunWebhooks,
		webhookSchemas: vlmrunWebhookSchemas,
		webhookHooks: protectVlmRunHooks(options.webhookHooks),
		authConfig: vlmrunAuthConfig,
		endpointMeta: vlmrunEndpointMeta,
		endpointSchemas: vlmrunEndpointSchemas,
		pluginWebhookMatcher: matchVlmRunWebhook,
		pluginTenantWebhookMatcher: matchVlmRunTenant,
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
		keyBuilder: async (ctx: VlmRunKeyBuilderContext, source) => {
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
			if (!storedKey) throw new AuthMissingError('vlmrun', 'api_key');
			return storedKey;
		},
	} satisfies InternalVlmRunPlugin;
}

export {
	createVlmRunOperation,
	getVlmRunInputSchema,
	getVlmRunOutputSchema,
	VLMRUN_OPERATION_IDS,
} from './endpoints';
export type {
	VlmRunEndpointInputs,
	VlmRunEndpointOutputs,
	VlmRunJsonValue,
	VlmRunOperationId,
} from './endpoints/types';
export {
	VlmRunEndpointInputSchemas,
	VlmRunEndpointOutputSchemas,
} from './endpoints/types';
