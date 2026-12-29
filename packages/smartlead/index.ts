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
import type { SmartleadAuthOptions } from './auth';
import { smartleadAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	smartleadEndpointMeta as generatedEndpointMeta,
	smartleadEndpointSchemas,
	smartleadEndpointsNested,
} from './endpoints/catalog';
import type {
	SmartleadEndpointInputs,
	SmartleadEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SmartleadSchema } from './schema';
import {
	matchSmartleadTenant,
	matchSmartleadWebhook,
	smartleadWebhookSchemas,
	smartleadWebhooksNested,
} from './webhooks';

export type SmartleadPluginOptions = SmartleadAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** A Smartlead admin or client API key. */
	key?: string;
	hooks?: InternalSmartleadPlugin['hooks'];
	webhookHooks?: InternalSmartleadPlugin['webhookHooks'];
	webhookSecret?: string;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof smartleadEndpointsNested>;
};

/**
 * One API key and an optional webhook signing secret per connected account.
 */
export const smartleadAuthConfig = {
	api_key: {
		account: smartleadAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type SmartleadContext = CorsairPluginContext<
	typeof SmartleadSchema,
	SmartleadPluginOptions,
	undefined,
	typeof smartleadAuthConfig
>;

export type SmartleadKeyBuilderContext = KeyBuilderContext<
	SmartleadPluginOptions,
	typeof smartleadAuthConfig
>;

export type SmartleadBoundEndpoints = BindEndpoints<
	typeof smartleadEndpointsNested
>;

export type SmartleadEndpoints = {
	[Id in keyof SmartleadEndpointOutputs]: CorsairEndpoint<
		SmartleadContext,
		SmartleadEndpointInputs[Id],
		SmartleadEndpointOutputs[Id]
	>;
};

export { smartleadEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const smartleadEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof smartleadEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSmartleadPlugin<T extends SmartleadPluginOptions> =
	CorsairPlugin<
		'smartlead',
		typeof SmartleadSchema,
		typeof smartleadEndpointsNested,
		typeof smartleadWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof smartleadAuthConfig
	>;

export type InternalSmartleadPlugin =
	BaseSmartleadPlugin<SmartleadPluginOptions>;

export type ExternalSmartleadPlugin<T extends SmartleadPluginOptions> =
	BaseSmartleadPlugin<T>;

export function smartlead<const T extends SmartleadPluginOptions>(
	// Safe: every SmartleadPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SmartleadPluginOptions & T = {} as SmartleadPluginOptions &
		T,
): ExternalSmartleadPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'smartlead',
		schema: SmartleadSchema,
		options: options,
		hooks: options.hooks,
		endpoints: smartleadEndpointsNested,
		webhooks: smartleadWebhooksNested,
		webhookSchemas: smartleadWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: smartleadAuthConfig,
		endpointMeta: smartleadEndpointMeta,
		endpointSchemas: smartleadEndpointSchemas,
		pluginWebhookMatcher: matchSmartleadWebhook,
		pluginTenantWebhookMatcher: matchSmartleadTenant,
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
		keyBuilder: async (ctx: SmartleadKeyBuilderContext, source) => {
			if (source === 'webhook') {
				return (
					(ctx.tenantId === 'default' ? options.webhookSecret : undefined) ??
					(await tryGetStoredKey(() => ctx.keys.get_webhook_signature())) ??
					''
				);
			}
			if (ctx.tenantId === 'default' && options.key) return options.key;
			const storedKey = await tryGetStoredKey(() => ctx.keys.get_api_key());
			if (!storedKey) throw new AuthMissingError('smartlead', 'api_key');
			return storedKey;
		},
	} satisfies InternalSmartleadPlugin;
}

export {
	createSmartleadOperation,
	getSmartleadInputSchema,
	getSmartleadOutputSchema,
	SMARTLEAD_OPERATION_IDS,
} from './endpoints';
export type {
	SmartleadEndpointInputs,
	SmartleadEndpointOutputs,
	SmartleadJsonValue,
	SmartleadOperationId,
} from './endpoints/types';
export {
	SmartleadEndpointInputSchemas,
	SmartleadEndpointOutputSchemas,
} from './endpoints/types';
