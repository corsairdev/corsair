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
import type { TriggerDevAuthOptions } from './auth';
import { triggerdevAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	triggerdevEndpointMeta as generatedEndpointMeta,
	triggerdevEndpointSchemas,
	triggerdevEndpointsNested,
} from './endpoints/catalog';
import type {
	TriggerDevEndpointInputs,
	TriggerDevEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TriggerDevSchema } from './schema';
import {
	matchTriggerDevTenant,
	matchTriggerDevWebhook,
	triggerdevWebhookSchemas,
	triggerdevWebhooksNested,
} from './webhooks';

export type TriggerDevPluginOptions = TriggerDevAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** A Trigger.dev environment API key, or a personal access token for PAT-only operations. */
	key?: string;
	hooks?: InternalTriggerDevPlugin['hooks'];
	webhookHooks?: InternalTriggerDevPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof triggerdevEndpointsNested>;
};

export const triggerdevAuthConfig = {
	api_key: {
		account: triggerdevAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type TriggerDevContext = CorsairPluginContext<
	typeof TriggerDevSchema,
	TriggerDevPluginOptions,
	undefined,
	typeof triggerdevAuthConfig
>;

export type TriggerDevKeyBuilderContext = KeyBuilderContext<
	TriggerDevPluginOptions,
	typeof triggerdevAuthConfig
>;

export type TriggerDevBoundEndpoints = BindEndpoints<
	typeof triggerdevEndpointsNested
>;

export type TriggerDevEndpoints = {
	[Id in keyof TriggerDevEndpointOutputs]: CorsairEndpoint<
		TriggerDevContext,
		TriggerDevEndpointInputs[Id],
		TriggerDevEndpointOutputs[Id]
	>;
};

export { triggerdevEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const triggerdevEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof triggerdevEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseTriggerDevPlugin<T extends TriggerDevPluginOptions> =
	CorsairPlugin<
		'triggerdev',
		typeof TriggerDevSchema,
		typeof triggerdevEndpointsNested,
		typeof triggerdevWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof triggerdevAuthConfig
	>;

export type InternalTriggerDevPlugin =
	BaseTriggerDevPlugin<TriggerDevPluginOptions>;

export type ExternalTriggerDevPlugin<T extends TriggerDevPluginOptions> =
	BaseTriggerDevPlugin<T>;

export function triggerdev<const T extends TriggerDevPluginOptions>(
	// Safe: every TriggerDevPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TriggerDevPluginOptions & T = {} as TriggerDevPluginOptions &
		T,
): ExternalTriggerDevPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'triggerdev',
		schema: TriggerDevSchema,
		options: options,
		hooks: options.hooks,
		endpoints: triggerdevEndpointsNested,
		webhooks: triggerdevWebhooksNested,
		webhookSchemas: triggerdevWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: triggerdevAuthConfig,
		endpointMeta: triggerdevEndpointMeta,
		endpointSchemas: triggerdevEndpointSchemas,
		pluginWebhookMatcher: matchTriggerDevWebhook,
		pluginTenantWebhookMatcher: matchTriggerDevTenant,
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
						([name]) => !(name in callerHandlers),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: TriggerDevKeyBuilderContext, source) => {
			if (source === 'webhook') {
				return (
					(ctx.tenantId === 'default' ? options.webhookSecret : undefined) ??
					(await tryGetStoredKey(() => ctx.keys.get_webhook_signature())) ??
					''
				);
			}
			if (ctx.tenantId === 'default' && options.key) return options.key;
			const storedKey = await tryGetStoredKey(() => ctx.keys.get_api_key());
			if (!storedKey) throw new AuthMissingError('triggerdev', 'api_key');
			return storedKey;
		},
	} satisfies InternalTriggerDevPlugin;
}

export {
	createTriggerDevOperation,
	getTriggerDevInputSchema,
	getTriggerDevOutputSchema,
	TRIGGERDEV_OPERATION_IDS,
} from './endpoints';
export type {
	TriggerDevEndpointInputs,
	TriggerDevEndpointOutputs,
	TriggerDevJsonValue,
	TriggerDevOperationId,
} from './endpoints/types';
export {
	TriggerDevEndpointInputSchemas,
	TriggerDevEndpointOutputSchemas,
} from './endpoints/types';
