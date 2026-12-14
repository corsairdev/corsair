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
	ohdearEndpointMeta,
	ohdearEndpointSchemas,
	ohdearEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { OhDearSchema } from './schema';
import {
	matchWebhook,
	ohdearWebhookSchemas,
	ohdearWebhooks,
	webhookContract,
} from './webhooks';

export const ohdearAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type OhDearPluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: OhDearPlugin<OhDearPluginOptions>['webhookHooks'];
	hooks?: OhDearPlugin<OhDearPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ohdearEndpoints>;
};

export type OhDearContext = CorsairPluginContext<
	typeof OhDearSchema,
	OhDearPluginOptions,
	undefined,
	typeof ohdearAuthConfig
>;
export type OhDearBoundEndpoints = BindEndpoints<typeof ohdearEndpoints>;

export type OhDearPlugin<T extends OhDearPluginOptions> = CorsairPlugin<
	'ohdear',
	typeof OhDearSchema,
	typeof ohdearEndpoints,
	typeof ohdearWebhooks,
	T,
	'api_key',
	typeof ohdearAuthConfig
>;

export { ohdearEndpointSchemas };

export function ohdear<const T extends OhDearPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: OhDearPluginOptions & T = {} as OhDearPluginOptions & T,
): OhDearPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ohdear',
		authConfig: ohdearAuthConfig,
		schema: OhDearSchema,
		options,
		hooks: options.hooks,
		endpoints: ohdearEndpoints,
		webhooks: ohdearWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: ohdearWebhookSchemas,
		endpointMeta: ohdearEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof ohdearEndpoints
		>,
		endpointSchemas: ohdearEndpointSchemas,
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
			ctx: KeyBuilderContext<OhDearPluginOptions, typeof ohdearAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('ohdear', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	ohdearEndpointInputSchemas,
	ohdearEndpointOutputSchemas,
} from './endpoints/types';

type DeliveryResult<T> = BeforeHookResult<OhDearContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<OhDearContext, T, T>,
	hooks?: {
		before?: (
			ctx: OhDearContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: OhDearContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: OhDearContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };
			return before(ctx, { ...args, payload: result.data });
		},
	};
}

function authenticatedHooks(
	hooks: OhDearPluginOptions['webhookHooks'],
): OhDearPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		monitor: {
			added: guard(ohdearWebhooks.monitor.added, hooks.monitor?.added),
		},
		uptime: {
			failed: guard(ohdearWebhooks.uptime.failed, hooks.uptime?.failed),
			recovered: guard(
				ohdearWebhooks.uptime.recovered,
				hooks.uptime?.recovered,
			),
		},
		performance: {
			exceeded: guard(
				ohdearWebhooks.performance.exceeded,
				hooks.performance?.exceeded,
			),
			recovered: guard(
				ohdearWebhooks.performance.recovered,
				hooks.performance?.recovered,
			),
			changed: guard(
				ohdearWebhooks.performance.changed,
				hooks.performance?.changed,
			),
		},
		certificate: {
			unhealthy: guard(
				ohdearWebhooks.certificate.unhealthy,
				hooks.certificate?.unhealthy,
			),
			fixed: guard(ohdearWebhooks.certificate.fixed, hooks.certificate?.fixed),
			expiring: guard(
				ohdearWebhooks.certificate.expiring,
				hooks.certificate?.expiring,
			),
		},
		application: {
			problem: guard(
				ohdearWebhooks.application.problem,
				hooks.application?.problem,
			),
			fixed: guard(ohdearWebhooks.application.fixed, hooks.application?.fixed),
			clientError: guard(
				ohdearWebhooks.application.clientError,
				hooks.application?.clientError,
			),
		},
		domain: {
			issue: guard(ohdearWebhooks.domain.issue, hooks.domain?.issue),
		},
		ai: {
			failed: guard(ohdearWebhooks.ai.failed, hooks.ai?.failed),
			succeeded: guard(ohdearWebhooks.ai.succeeded, hooks.ai?.succeeded),
		},
	};
}
