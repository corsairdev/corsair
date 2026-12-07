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
	agentphoneEndpointSchemas,
	agentphoneEndpointsNested,
	agentphoneEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AgentPhoneEndpointInputs,
	AgentPhoneEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AgentPhoneSchema } from './schema';
import {
	agentphoneWebhookSchemas,
	agentphoneWebhooksNested,
	matchAgentPhoneWebhook,
} from './webhooks';

export type AgentPhonePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An AgentPhone API key from the Settings page. */
	key?: string;
	/**
	 * Leave this unset to use https://api.agentphone.ai.
	 */
	baseUrl?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalAgentPhonePlugin['hooks'];
	webhookHooks?: InternalAgentPhonePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof agentphoneEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const agentphoneAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AgentPhoneContext = CorsairPluginContext<
	typeof AgentPhoneSchema,
	AgentPhonePluginOptions,
	undefined,
	typeof agentphoneAuthConfig
>;

export type AgentPhoneKeyBuilderContext = KeyBuilderContext<
	AgentPhonePluginOptions,
	typeof agentphoneAuthConfig
>;

export type AgentPhoneBoundEndpoints = BindEndpoints<
	typeof agentphoneEndpointsNested
>;

export type AgentPhoneEndpoints = {
	[Id in keyof AgentPhoneEndpointOutputs]: CorsairEndpoint<
		AgentPhoneContext,
		AgentPhoneEndpointInputs[Id],
		AgentPhoneEndpointOutputs[Id]
	>;
};

export { agentphoneEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const agentphoneEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof agentphoneEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAgentPhonePlugin<T extends AgentPhonePluginOptions> =
	CorsairPlugin<
		'agentphone',
		typeof AgentPhoneSchema,
		typeof agentphoneEndpointsNested,
		typeof agentphoneWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof agentphoneAuthConfig
	>;

export type InternalAgentPhonePlugin =
	BaseAgentPhonePlugin<AgentPhonePluginOptions>;

export type ExternalAgentPhonePlugin<T extends AgentPhonePluginOptions> =
	BaseAgentPhonePlugin<T>;

export function agentphone<const T extends AgentPhonePluginOptions>(
	// Safe: every AgentPhonePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AgentPhonePluginOptions & T = {} as AgentPhonePluginOptions &
		T,
): ExternalAgentPhonePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'agentphone',
		schema: AgentPhoneSchema,
		options: options,
		hooks: options.hooks,
		endpoints: agentphoneEndpointsNested,
		webhooks: agentphoneWebhooksNested,
		webhookSchemas: agentphoneWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: agentphoneAuthConfig,
		endpointMeta: agentphoneEndpointMeta,
		endpointSchemas: agentphoneEndpointSchemas,
		pluginWebhookMatcher: matchAgentPhoneWebhook,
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
		keyBuilder: async (ctx: AgentPhoneKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (options.webhookSecret) return options.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('agentphone', 'webhook_signature');
				}
				return secret;
			}
			if (options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('agentphone', 'api_key');
			return storedKey;
		},
	} satisfies InternalAgentPhonePlugin;
}

export {
	AGENTPHONE_OPERATION_IDS,
	createAgentPhoneOperation,
	getAgentPhoneInputSchema,
	getAgentPhoneOutputSchema,
} from './endpoints';
export type {
	AgentPhoneEndpointInputs,
	AgentPhoneEndpointOutputs,
	AgentPhoneJsonValue,
	AgentPhoneOperationId,
} from './endpoints/types';
export {
	AgentPhoneEndpointInputSchemas,
	AgentPhoneEndpointOutputSchemas,
} from './endpoints/types';
export type {
	AgentPhoneWebhookEvent,
	AgentPhoneWebhookEventType,
} from './webhooks';
