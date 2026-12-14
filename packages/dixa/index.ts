import type {
	BeforeHookResult,
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	CorsairWebhook,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { resolveApiKey } from './client';
import {
	dixaEndpointMeta,
	dixaEndpointSchemas,
	dixaEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { DixaSchema } from './schema';
import {
	dixaWebhookSchemas,
	dixaWebhooks,
	matchWebhook,
	webhookContract,
} from './webhooks';

export const dixaAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DixaPluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: DixaPlugin<DixaPluginOptions>['webhookHooks'];
	hooks?: DixaPlugin<DixaPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dixaEndpoints>;
};

export type DixaContext = CorsairPluginContext<
	typeof DixaSchema,
	DixaPluginOptions,
	undefined,
	typeof dixaAuthConfig
>;
export type DixaBoundEndpoints = BindEndpoints<typeof dixaEndpoints>;

export type DixaPlugin<T extends DixaPluginOptions> = CorsairPlugin<
	'dixa',
	typeof DixaSchema,
	typeof dixaEndpoints,
	typeof dixaWebhooks,
	T,
	'api_key',
	typeof dixaAuthConfig
>;

export { dixaEndpointSchemas };

export function dixa<const T extends DixaPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: DixaPluginOptions & T = {} as DixaPluginOptions & T,
): DixaPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'dixa',
		authConfig: dixaAuthConfig,
		schema: DixaSchema,
		options,
		hooks: options.hooks,
		endpoints: dixaEndpoints,
		webhooks: dixaWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: dixaWebhookSchemas,
		endpointMeta: dixaEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof dixaEndpoints
		>,
		endpointSchemas: dixaEndpointSchemas,
		pluginWebhookMatcher: matchWebhook,
		webhookContract,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<DixaPluginOptions, typeof dixaAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('dixa', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	dixaEndpointInputSchemas,
	dixaEndpointOutputSchemas,
} from './endpoints/types';

type DeliveryResult<T> = BeforeHookResult<DixaContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<DixaContext, T, T>,
	hooks?: {
		before?: (
			ctx: DixaContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: DixaContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: DixaContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };
			return before(ctx, { ...args, payload: result.data });
		},
	};
}

function authenticatedHooks(
	hooks: DixaPluginOptions['webhookHooks'],
): DixaPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		conversation: {
			created: guard(
				dixaWebhooks.conversation.created,
				hooks.conversation?.created,
			),
			open: guard(dixaWebhooks.conversation.open, hooks.conversation?.open),
			closed: guard(
				dixaWebhooks.conversation.closed,
				hooks.conversation?.closed,
			),
			enqueued: guard(
				dixaWebhooks.conversation.enqueued,
				hooks.conversation?.enqueued,
			),
			assigned: guard(
				dixaWebhooks.conversation.assigned,
				hooks.conversation?.assigned,
			),
			unassigned: guard(
				dixaWebhooks.conversation.unassigned,
				hooks.conversation?.unassigned,
			),
			pending: guard(
				dixaWebhooks.conversation.pending,
				hooks.conversation?.pending,
			),
			pendingExpired: guard(
				dixaWebhooks.conversation.pendingExpired,
				hooks.conversation?.pendingExpired,
			),
			abandoned: guard(
				dixaWebhooks.conversation.abandoned,
				hooks.conversation?.abandoned,
			),
			messageAdded: guard(
				dixaWebhooks.conversation.messageAdded,
				hooks.conversation?.messageAdded,
			),
			noteAdded: guard(
				dixaWebhooks.conversation.noteAdded,
				hooks.conversation?.noteAdded,
			),
		},
	};
}
