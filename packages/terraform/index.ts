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
	terraformEndpointMeta,
	terraformEndpointSchemas,
	terraformEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TerraformSchema } from './schema';
import {
	matchWebhook,
	terraformWebhookSchemas,
	terraformWebhooks,
	webhookContract,
} from './webhooks';

export const terraformAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type TerraformPluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: TerraformPlugin<TerraformPluginOptions>['webhookHooks'];
	hooks?: TerraformPlugin<TerraformPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof terraformEndpoints>;
};

export type TerraformContext = CorsairPluginContext<
	typeof TerraformSchema,
	TerraformPluginOptions,
	undefined,
	typeof terraformAuthConfig
>;
export type TerraformBoundEndpoints = BindEndpoints<typeof terraformEndpoints>;

export type TerraformPlugin<T extends TerraformPluginOptions> = CorsairPlugin<
	'terraform',
	typeof TerraformSchema,
	typeof terraformEndpoints,
	typeof terraformWebhooks,
	T,
	'api_key',
	typeof terraformAuthConfig
>;

export { terraformEndpointSchemas };

export function terraform<const T extends TerraformPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: TerraformPluginOptions & T = {} as TerraformPluginOptions & T,
): TerraformPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'terraform',
		authConfig: terraformAuthConfig,
		schema: TerraformSchema,
		options,
		hooks: options.hooks,
		endpoints: terraformEndpoints,
		webhooks: terraformWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: terraformWebhookSchemas,
		endpointMeta: terraformEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof terraformEndpoints
		>,
		endpointSchemas: terraformEndpointSchemas,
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
			ctx: KeyBuilderContext<
				TerraformPluginOptions,
				typeof terraformAuthConfig
			>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('terraform', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	terraformEndpointInputSchemas,
	terraformEndpointOutputSchemas,
} from './endpoints/types';

type DeliveryResult<T> = BeforeHookResult<TerraformContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<TerraformContext, T, T>,
	hooks?: {
		before?: (
			ctx: TerraformContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: TerraformContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: TerraformContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };
			return before(ctx, { ...args, payload: result.data });
		},
	};
}

function authenticatedHooks(
	hooks: TerraformPluginOptions['webhookHooks'],
): TerraformPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		run: {
			changed: guard(terraformWebhooks.run.changed, hooks.run?.changed),
		},
		notification: {
			verification: guard(
				terraformWebhooks.notification.verification,
				hooks.notification?.verification,
			),
		},
		workspace: {
			assessment: guard(
				terraformWebhooks.workspace.assessment,
				hooks.workspace?.assessment,
			),
			destroyReminder: guard(
				terraformWebhooks.workspace.destroyReminder,
				hooks.workspace?.destroyReminder,
			),
			destroyResults: guard(
				terraformWebhooks.workspace.destroyResults,
				hooks.workspace?.destroyResults,
			),
		},
	};
}
