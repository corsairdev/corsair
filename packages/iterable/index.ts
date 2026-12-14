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
	iterableEndpointMeta,
	iterableEndpointSchemas,
	iterableEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { IterableSchema } from './schema';
import {
	iterableWebhookSchemas,
	iterableWebhooks,
	matchWebhook,
	webhookContract,
} from './webhooks';

export const iterableAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type IterablePluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: IterablePlugin<IterablePluginOptions>['webhookHooks'];
	hooks?: IterablePlugin<IterablePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof iterableEndpoints>;
};

export type IterableContext = CorsairPluginContext<
	typeof IterableSchema,
	IterablePluginOptions,
	undefined,
	typeof iterableAuthConfig
>;
export type IterableBoundEndpoints = BindEndpoints<typeof iterableEndpoints>;

export type IterablePlugin<T extends IterablePluginOptions> = CorsairPlugin<
	'iterable',
	typeof IterableSchema,
	typeof iterableEndpoints,
	typeof iterableWebhooks,
	T,
	'api_key',
	typeof iterableAuthConfig
>;

export { iterableEndpointSchemas };

export function iterable<const T extends IterablePluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: IterablePluginOptions & T = {} as IterablePluginOptions & T,
): IterablePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'iterable',
		authConfig: iterableAuthConfig,
		schema: IterableSchema,
		options,
		hooks: options.hooks,
		endpoints: iterableEndpoints,
		webhooks: iterableWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: iterableWebhookSchemas,
		endpointMeta: iterableEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof iterableEndpoints
		>,
		endpointSchemas: iterableEndpointSchemas,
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
			ctx: KeyBuilderContext<IterablePluginOptions, typeof iterableAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('iterable', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	iterableEndpointInputSchemas,
	iterableEndpointOutputSchemas,
} from './endpoints/types';

type DeliveryResult<T> = BeforeHookResult<IterableContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<IterableContext, T, T>,
	hooks?: {
		before?: (
			ctx: IterableContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: IterableContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: IterableContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };
			return before(ctx, { ...args, payload: result.data });
		},
	};
}

function authenticatedHooks(
	hooks: IterablePluginOptions['webhookHooks'],
): IterablePluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		email: {
			sent: guard(iterableWebhooks.email.sent, hooks.email?.sent),
			skipped: guard(iterableWebhooks.email.skipped, hooks.email?.skipped),
			opened: guard(iterableWebhooks.email.opened, hooks.email?.opened),
			clicked: guard(iterableWebhooks.email.clicked, hooks.email?.clicked),
			bounced: guard(iterableWebhooks.email.bounced, hooks.email?.bounced),
			complaint: guard(
				iterableWebhooks.email.complaint,
				hooks.email?.complaint,
			),
		},
		subscription: {
			subscribed: guard(
				iterableWebhooks.subscription.subscribed,
				hooks.subscription?.subscribed,
			),
			unsubscribed: guard(
				iterableWebhooks.subscription.unsubscribed,
				hooks.subscription?.unsubscribed,
			),
		},
	};
}
