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
	assemblyaiEndpointSchemas,
	assemblyaiEndpointsNested,
	assemblyaiEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AssemblyAIEndpointInputs,
	AssemblyAIEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AssemblyAISchema } from './schema';
import {
	assemblyaiWebhookConfiguration,
	prerecordedSchema,
	streamingSchema,
} from './webhooks';

export type AssemblyAIPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Header configured on the provider's webhook, default X-Webhook-Secret. */
	webhookAuthHeader?: string;
	/** Value AssemblyAI includes in that header. */
	webhookSecret?: string;
	webhookHooks?: InternalAssemblyAIPlugin['webhookHooks'];
	/** An AssemblyAI API key. Send the raw key in the Authorization header. */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://api.assemblyai.com.
	 */
	baseUrl?: string;
	hooks?: InternalAssemblyAIPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof assemblyaiEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const assemblyaiAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AssemblyAIContext = CorsairPluginContext<
	typeof AssemblyAISchema,
	AssemblyAIPluginOptions,
	undefined,
	typeof assemblyaiAuthConfig
>;

export type AssemblyAIKeyBuilderContext = KeyBuilderContext<
	AssemblyAIPluginOptions,
	typeof assemblyaiAuthConfig
>;

export type AssemblyAIBoundEndpoints = BindEndpoints<
	typeof assemblyaiEndpointsNested
>;

export type AssemblyAIEndpoints = {
	[Id in keyof AssemblyAIEndpointOutputs]: CorsairEndpoint<
		AssemblyAIContext,
		AssemblyAIEndpointInputs[Id],
		AssemblyAIEndpointOutputs[Id]
	>;
};

export { assemblyaiEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const assemblyaiEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof assemblyaiEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAssemblyAIPlugin<T extends AssemblyAIPluginOptions> =
	CorsairPlugin<
		'assemblyai',
		typeof AssemblyAISchema,
		typeof assemblyaiEndpointsNested,
		ReturnType<typeof assemblyaiWebhookConfiguration>['webhooks'],
		T,
		typeof defaultAuthType,
		typeof assemblyaiAuthConfig
	>;

export type InternalAssemblyAIPlugin =
	BaseAssemblyAIPlugin<AssemblyAIPluginOptions>;

export type ExternalAssemblyAIPlugin<T extends AssemblyAIPluginOptions> =
	BaseAssemblyAIPlugin<T>;

export function assemblyai<const T extends AssemblyAIPluginOptions>(
	// Safe: every AssemblyAIPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AssemblyAIPluginOptions & T = {} as AssemblyAIPluginOptions &
		T,
): ExternalAssemblyAIPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const callbacks = assemblyaiWebhookConfiguration(
		options.webhookAuthHeader ?? 'X-Webhook-Secret',
	);
	return {
		id: 'assemblyai',
		schema: AssemblyAISchema,
		options: options,
		hooks: options.hooks,
		endpoints: assemblyaiEndpointsNested,
		webhooks: callbacks.webhooks,
		webhookSchemas: {
			'events.prerecorded': prerecordedSchema,
			'events.streaming': streamingSchema,
		},
		webhookHooks: options.webhookHooks,
		authConfig: assemblyaiAuthConfig,
		endpointMeta: assemblyaiEndpointMeta,
		endpointSchemas: assemblyaiEndpointSchemas,
		pluginWebhookMatcher: callbacks.match,
		pluginTenantWebhookMatcher: callbacks.matchTenant,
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
		keyBuilder: async (ctx: AssemblyAIKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const secret =
					(isDefaultTenant ? options.webhookSecret?.trim() : undefined) ||
					(await tryGetStoredKey(() => ctx.keys.get_webhook_signature()));
				if (!secret)
					throw new AuthMissingError('assemblyai', 'webhook_signature');
				return secret;
			}
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('assemblyai', 'api_key');
			return storedKey;
		},
	} satisfies InternalAssemblyAIPlugin;
}

export {
	ASSEMBLYAI_OPERATION_IDS,
	createAssemblyAIOperation,
	getAssemblyAIInputSchema,
	getAssemblyAIOutputSchema,
} from './endpoints';
export type {
	AssemblyAIEndpointInputs,
	AssemblyAIEndpointOutputs,
	AssemblyAIJsonValue,
	AssemblyAIOperationId,
} from './endpoints/types';
export {
	AssemblyAIEndpointInputSchemas,
	AssemblyAIEndpointOutputSchemas,
} from './endpoints/types';
