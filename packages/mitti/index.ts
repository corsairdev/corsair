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
	mittiEndpointMeta,
	mittiEndpointSchemas,
	mittiEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MittiSchema } from './schema';
import {
	matchWebhook,
	mittiWebhookSchemas,
	mittiWebhooks,
	webhookContract,
} from './webhooks';

export const mittiAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MittiPluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: MittiPlugin<MittiPluginOptions>['webhookHooks'];
	hooks?: MittiPlugin<MittiPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mittiEndpoints>;
};

export type MittiContext = CorsairPluginContext<
	typeof MittiSchema,
	MittiPluginOptions,
	undefined,
	typeof mittiAuthConfig
>;
export type MittiBoundEndpoints = BindEndpoints<typeof mittiEndpoints>;

export type MittiPlugin<T extends MittiPluginOptions> = CorsairPlugin<
	'mitti',
	typeof MittiSchema,
	typeof mittiEndpoints,
	typeof mittiWebhooks,
	T,
	'api_key',
	typeof mittiAuthConfig
>;

export { mittiEndpointSchemas };

export function mitti<const T extends MittiPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: MittiPluginOptions & T = {} as MittiPluginOptions & T,
): MittiPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mitti',
		authConfig: mittiAuthConfig,
		schema: MittiSchema,
		options,
		hooks: options.hooks,
		endpoints: mittiEndpoints,
		webhooks: mittiWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: mittiWebhookSchemas,
		endpointMeta: mittiEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof mittiEndpoints
		>,
		endpointSchemas: mittiEndpointSchemas,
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
			ctx: KeyBuilderContext<MittiPluginOptions, typeof mittiAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('mitti', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	mittiEndpointInputSchemas,
	mittiEndpointOutputSchemas,
} from './endpoints/types';

type DeliveryResult<T> = BeforeHookResult<MittiContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<MittiContext, T, T>,
	hooks?: {
		before?: (
			ctx: MittiContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: MittiContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: MittiContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };
			return before(ctx, { ...args, payload: result.data });
		},
	};
}

function authenticatedHooks(
	hooks: MittiPluginOptions['webhookHooks'],
): MittiPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		inspection: {
			assetUpdated: guard(
				mittiWebhooks.inspection.assetUpdated,
				hooks.inspection?.assetUpdated,
			),
			started: guard(
				mittiWebhooks.inspection.started,
				hooks.inspection?.started,
			),
			completionChanged: guard(
				mittiWebhooks.inspection.completionChanged,
				hooks.inspection?.completionChanged,
			),
		},
		action: {
			assetUpdated: guard(
				mittiWebhooks.action.assetUpdated,
				hooks.action?.assetUpdated,
			),
		},
	};
}
