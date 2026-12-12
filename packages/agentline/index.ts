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
import { storedKey } from './client';
import {
	agentlineEndpointSchemas,
	agentlineEndpointsNested,
	agentlineEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AgentlineEndpointInputs,
	AgentlineEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AgentlineSchema } from './schema';
import {
	agentlineTenantMatcher,
	agentlineWebhookMatcher,
	agentlineWebhookSchemas,
	agentlineWebhooks,
	authorizeAgentlineWebhook,
} from './webhooks';
import type { AgentlineSigningConfig } from './webhooks/config';
export type AgentlinePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** AgentLine API credential for the default tenant. */
	key?: string;
	webhookAccountId?: string;
	webhookAgents?: AgentlineSigningConfig;
	webhookHooks?: InternalAgentlinePlugin['webhookHooks'];

	hooks?: InternalAgentlinePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof agentlineEndpointsNested>;
};

export const agentlineAuthConfig = {
	api_key: {
		account: ['webhook_account_id', 'webhook_agents'] as const,
	},
} as const satisfies PluginAuthConfig;

export type AgentlineContext = CorsairPluginContext<
	typeof AgentlineSchema,
	AgentlinePluginOptions,
	undefined,
	typeof agentlineAuthConfig
>;

export type AgentlineKeyBuilderContext = KeyBuilderContext<
	AgentlinePluginOptions,
	typeof agentlineAuthConfig
>;

export type AgentlineBoundEndpoints = BindEndpoints<
	typeof agentlineEndpointsNested
>;

export type AgentlineEndpoints = {
	[Id in keyof AgentlineEndpointOutputs]: CorsairEndpoint<
		AgentlineContext,
		AgentlineEndpointInputs[Id],
		AgentlineEndpointOutputs[Id]
	>;
};

export { agentlineEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const agentlineEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof agentlineEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAgentlinePlugin<T extends AgentlinePluginOptions> =
	CorsairPlugin<
		'agentline',
		typeof AgentlineSchema,
		typeof agentlineEndpointsNested,
		typeof agentlineWebhooks,
		T,
		typeof defaultAuthType,
		typeof agentlineAuthConfig
	>;

export type InternalAgentlinePlugin =
	BaseAgentlinePlugin<AgentlinePluginOptions>;

export type ExternalAgentlinePlugin<T extends AgentlinePluginOptions> =
	BaseAgentlinePlugin<T>;

type WebhookHooks = NonNullable<InternalAgentlinePlugin['webhookHooks']>;
type Hook = NonNullable<WebhookHooks['calls']>['received'];
function guardHook(hook: Hook): Hook {
	const before = hook?.before;
	if (!before) return hook;
	return {
		...hook,
		before: async (ctx, args) => {
			const valid = await authorizeAgentlineWebhook(ctx, args).catch(
				() => false,
			);
			return valid ? before(ctx, args) : { ctx, args, continue: true };
		},
	};
}
function authenticatedHooks(hooks: InternalAgentlinePlugin['webhookHooks']) {
	if (!hooks) return undefined;
	return {
		calls: {
			received: guardHook(hooks.calls?.received),
			utterance: guardHook(hooks.calls?.utterance),
			completed: guardHook(hooks.calls?.completed),
			ownerTask: guardHook(hooks.calls?.ownerTask),
			failed: guardHook(hooks.calls?.failed),
			busy: guardHook(hooks.calls?.busy),
			noAnswer: guardHook(hooks.calls?.noAnswer),
			canceled: guardHook(hooks.calls?.canceled),
		},
		messages: { received: guardHook(hooks.messages?.received) },
		deliveries: { tested: guardHook(hooks.deliveries?.tested) },
	};
}

export function agentline<const T extends AgentlinePluginOptions>(
	// Safe: every AgentlinePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AgentlinePluginOptions & T = {} as AgentlinePluginOptions &
		T,
): ExternalAgentlinePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'agentline',
		schema: AgentlineSchema,
		options: options,
		hooks: options.hooks,
		endpoints: agentlineEndpointsNested,
		webhooks: agentlineWebhooks,
		webhookSchemas: agentlineWebhookSchemas,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		authConfig: agentlineAuthConfig,
		endpointMeta: agentlineEndpointMeta,
		endpointSchemas: agentlineEndpointSchemas,
		pluginWebhookMatcher: agentlineWebhookMatcher,
		pluginTenantWebhookMatcher: agentlineTenantMatcher,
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
		keyBuilder: async (ctx: AgentlineKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!token?.trim()) throw new AuthMissingError('agentline', 'api_key');
			return token.trim();
		},
	} satisfies InternalAgentlinePlugin;
}

export {
	AGENTLINE_OPERATION_IDS,
	createAgentlineOperation,
	getAgentlineInputSchema,
	getAgentlineOutputSchema,
} from './endpoints';
export type {
	AgentlineEndpointInputs,
	AgentlineEndpointOutputs,
	AgentlineJsonValue,
	AgentlineOperationId,
} from './endpoints/types';
export {
	AgentlineEndpointInputSchemas,
	AgentlineEndpointOutputSchemas,
} from './endpoints/types';
