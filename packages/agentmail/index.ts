import type {
	AuthTypes,
	BindEndpoints,
	BindWebhooks,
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
	agentMailGeneratedEndpointMeta,
	agentMailGeneratedEndpointSchemas,
	agentMailGeneratedEndpointsNested,
} from './endpoints/generated/catalog';
import type { AgentMailOperationEndpoint } from './endpoints/operations';
import type {
	AgentMailEventPayloads,
	AgentMailOperationInputs,
	AgentMailOperationOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AgentMailSchema } from './schema';
import type { AgentMailWebhook } from './webhooks';
import {
	agentMailWebhookContract,
	agentMailWebhookSchemas,
	agentMailWebhooks,
	matchAgentMailPluginWebhook,
} from './webhooks';

export type AgentMailPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalAgentMailPlugin['hooks'];
	webhookHooks?: InternalAgentMailPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof agentMailEndpointsNested>;
};

export type AgentMailContext = CorsairPluginContext<
	typeof AgentMailSchema,
	AgentMailPluginOptions
>;

export type AgentMailKeyBuilderContext =
	KeyBuilderContext<AgentMailPluginOptions>;

export type AgentMailBoundEndpoints = BindEndpoints<
	typeof agentMailEndpointsNested
>;

const agentMailEndpointsNested = agentMailGeneratedEndpointsNested;
const agentMailWebhooksNested = agentMailWebhooks;

export type AgentMailBoundWebhooks = BindWebhooks<
	typeof agentMailWebhooksNested
>;

export const agentMailEndpointSchemas = agentMailGeneratedEndpointSchemas;

const defaultAuthType: AuthTypes = 'api_key' as const;

const agentMailEndpointMeta = {
	...agentMailGeneratedEndpointMeta,
} as const satisfies RequiredPluginEndpointMeta<
	typeof agentMailEndpointsNested
>;

export const agentMailAuthConfig = {
	api_key: {
		account: ['one'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseAgentMailPlugin<T extends AgentMailPluginOptions> =
	CorsairPlugin<
		'agentmail',
		typeof AgentMailSchema,
		typeof agentMailEndpointsNested,
		typeof agentMailWebhooksNested,
		T,
		typeof defaultAuthType
	>;

export type InternalAgentMailPlugin =
	BaseAgentMailPlugin<AgentMailPluginOptions>;

export type ExternalAgentMailPlugin<T extends AgentMailPluginOptions> =
	BaseAgentMailPlugin<T>;

export function agentmail<const T extends AgentMailPluginOptions>(
	incomingOptions: AgentMailPluginOptions & T = {} as AgentMailPluginOptions &
		T,
): ExternalAgentMailPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'agentmail',
		schema: AgentMailSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: agentMailEndpointsNested,
		webhooks: agentMailWebhooksNested,
		endpointMeta: agentMailEndpointMeta,
		endpointSchemas: agentMailEndpointSchemas,
		webhookSchemas: agentMailWebhookSchemas,
		webhookContract: agentMailWebhookContract,
		pluginWebhookMatcher: matchAgentMailPluginWebhook,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: AgentMailKeyBuilderContext, source) => {
			if (source === 'webhook' && options.webhookSecret) {
				return options.webhookSecret;
			}

			if (source === 'webhook') {
				const res = await ctx.keys.get_webhook_signature();
				return res ?? '';
			}

			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (!res) {
					throw new AuthMissingError('agentmail', 'api_key');
				}
				return res;
			}

			throw new AuthMissingError('agentmail', 'api_key');
		},
	} satisfies InternalAgentMailPlugin;
}

export type {
	AgentMailEventPayloads,
	AgentMailOperationId,
	AgentMailOperationInputs,
	AgentMailOperationOutputs,
} from './endpoints/types';
export type { AgentMailWebhookTree } from './webhooks';

// The names this package exported when it had three operations, for code that
// uses them. New code reads AgentMailOperationInputs['messages.list'] and so on.
export type MessagesListInput = AgentMailOperationInputs['messages.list'];
export type MessagesListResponse = AgentMailOperationOutputs['messages.list'];
export type MessagesGetInput = AgentMailOperationInputs['messages.get'];
export type MessagesGetResponse = AgentMailOperationOutputs['messages.get'];
export type MessagesSendInput = AgentMailOperationInputs['messages.send'];
export type MessagesSendResponse = AgentMailOperationOutputs['messages.send'];
export type AgentMailMessage = MessagesGetResponse;
export type AgentMailMessageSummary = MessagesListResponse['messages'][number];
export type AgentMailEndpointInputs = {
	messagesList: MessagesListInput;
	messagesGet: MessagesGetInput;
	messagesSend: MessagesSendInput;
};
export type AgentMailEndpointOutputs = {
	messagesList: MessagesListResponse;
	messagesGet: MessagesGetResponse;
	messagesSend: MessagesSendResponse;
};
export type AgentMailEndpoints = {
	messagesList: AgentMailOperationEndpoint<'messages.list'>;
	messagesGet: AgentMailOperationEndpoint<'messages.get'>;
	messagesSend: AgentMailOperationEndpoint<'messages.send'>;
};
export type MessageReceivedEvent = AgentMailEventPayloads['message.received'];
export type AgentMailWebhooks = {
	messageReceived: AgentMailWebhook<'message.received'>;
};
export type AgentMailWebhookOutputs = { messageReceived: MessageReceivedEvent };
export type AgentMailWebhookPayload = {
	type: 'event';
	event_type: string;
	event_id: string;
	// `unknown`: each event adds its own fields; AgentMailEventPayloads has them.
	[key: string]: unknown;
};
