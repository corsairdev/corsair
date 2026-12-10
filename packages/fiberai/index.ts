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
	fiberaiEndpointSchemas,
	fiberaiEndpointsNested,
	fiberaiEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FiberAiEndpointInputs,
	FiberAiEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FiberAiSchema } from './schema';
import {
	fiberaiWebhookSchemas,
	fiberaiWebhooksNested,
	matchFiberAiTenantWebhook,
	matchFiberAiWebhook,
	protectFiberAiWebhookHooks,
} from './webhooks';

export type FiberAiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** FiberAi API key from the Fiber dashboard. */
	key?: string;
	hooks?: InternalFiberAiPlugin['hooks'];
	webhookHooks?: InternalFiberAiPlugin['webhookHooks'];
	/** Webhook configuration's signing secret for the default tenant. */
	webhookSecret?: string;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof fiberaiEndpointsNested>;
};

/** One API key per connected account, sent in the `x-api-key` header. */
export const fiberaiAuthConfig = {
	api_key: { account: ['webhook_routing_id'] },
} as const satisfies PluginAuthConfig;

export type FiberAiContext = CorsairPluginContext<
	typeof FiberAiSchema,
	FiberAiPluginOptions,
	undefined,
	typeof fiberaiAuthConfig
>;

export type FiberAiKeyBuilderContext = KeyBuilderContext<
	FiberAiPluginOptions,
	typeof fiberaiAuthConfig
>;

export type FiberAiBoundEndpoints = BindEndpoints<
	typeof fiberaiEndpointsNested
>;

export type FiberAiEndpoints = {
	[Id in keyof FiberAiEndpointOutputs]: CorsairEndpoint<
		FiberAiContext,
		FiberAiEndpointInputs[Id],
		FiberAiEndpointOutputs[Id]
	>;
};

export { fiberaiEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const fiberaiEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof fiberaiEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFiberAiPlugin<T extends FiberAiPluginOptions> = CorsairPlugin<
	'fiberai',
	typeof FiberAiSchema,
	typeof fiberaiEndpointsNested,
	typeof fiberaiWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof fiberaiAuthConfig
>;

export type InternalFiberAiPlugin = BaseFiberAiPlugin<FiberAiPluginOptions>;

export type ExternalFiberAiPlugin<T extends FiberAiPluginOptions> =
	BaseFiberAiPlugin<T>;

export function fiberai<const T extends FiberAiPluginOptions>(
	// Safe: every FiberAiPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FiberAiPluginOptions & T = {} as FiberAiPluginOptions & T,
): ExternalFiberAiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'fiberai',
		schema: FiberAiSchema,
		options: options,
		hooks: options.hooks,
		endpoints: fiberaiEndpointsNested,
		webhooks: fiberaiWebhooksNested,
		webhookHooks: protectFiberAiWebhookHooks(options.webhookHooks),
		webhookSchemas: fiberaiWebhookSchemas,
		authConfig: fiberaiAuthConfig,
		endpointMeta: fiberaiEndpointMeta,
		endpointSchemas: fiberaiEndpointSchemas,
		pluginWebhookMatcher: matchFiberAiWebhook,
		pluginTenantWebhookMatcher: matchFiberAiTenantWebhook,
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
		keyBuilder: async (ctx: FiberAiKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ??
					local?.webhookSecret ??
					''
				);
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (storedKey) return storedKey;
			if (local?.key) return local.key;
			throw new AuthMissingError('fiberai', 'api_key');
		},
	} satisfies InternalFiberAiPlugin;
}

export {
	createFiberAiOperation,
	FIBERAI_OPERATION_IDS,
	getFiberAiInputSchema,
	getFiberAiOutputSchema,
} from './endpoints';
export type {
	FiberAiEndpointInputs,
	FiberAiEndpointOutputs,
	FiberAiJsonValue,
	FiberAiOperationId,
} from './endpoints/types';
export {
	FiberAiEndpointInputSchemas,
	FiberAiEndpointOutputSchemas,
} from './endpoints/types';
