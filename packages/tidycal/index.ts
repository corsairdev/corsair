import type {
	BeforeHookResult,
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	CorsairWebhook,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveApiKey } from './client';

import {
	tidycalEndpointMeta,
	tidycalEndpointSchemas,
	tidycalEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TidyCalSchema } from './schema';

import {
	bookingEventName,
	matchTidyCalWebhook,
	tidycalWebhookSchemas,
	tidycalWebhooks,
	verifyTidyCalSignature,
} from './webhooks';
export const tidycalAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type TidyCalPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookHooks?: TidyCalPlugin<TidyCalPluginOptions>['webhookHooks'];
	hooks?: TidyCalPlugin<TidyCalPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof tidycalEndpoints>;
};

export type TidyCalContext = CorsairPluginContext<
	typeof TidyCalSchema,
	TidyCalPluginOptions,
	undefined,
	typeof tidycalAuthConfig
>;
export type TidyCalBoundEndpoints = BindEndpoints<typeof tidycalEndpoints>;

export type TidyCalPlugin<T extends TidyCalPluginOptions> = CorsairPlugin<
	'tidycal',
	typeof TidyCalSchema,
	typeof tidycalEndpoints,
	typeof tidycalWebhooks,
	T,
	'api_key',
	typeof tidycalAuthConfig
>;

export { tidycalEndpointSchemas };

export function tidycal<const T extends TidyCalPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: TidyCalPluginOptions & T = {} as TidyCalPluginOptions & T,
): TidyCalPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'tidycal',
		authConfig: tidycalAuthConfig,
		oauthConfig: {
			providerName: 'TidyCal',
			authUrl: 'https://tidycal.com/oauth/authorize',
			tokenUrl: 'https://tidycal.com/oauth/token',
			scopes: [],
			tokenAuthMethod: 'body',
		},
		schema: TidyCalSchema,
		options,
		hooks: options.hooks,
		endpoints: tidycalEndpoints,
		webhooks: tidycalWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: tidycalWebhookSchemas,
		endpointMeta: tidycalEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof tidycalEndpoints
		>,
		endpointSchemas: tidycalEndpointSchemas,
		pluginWebhookMatcher: matchTidyCalWebhook,
		webhookContract: {
			verify: verifyTidyCalSignature,
			eventName: (request) => bookingEventName(request.rawBody) ?? null,
		},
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
			ctx: KeyBuilderContext<TidyCalPluginOptions, typeof tidycalAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('tidycal', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (options.authType === 'oauth_2' && ctx.authType !== 'oauth_2')
				throw new AuthMissingError('tidycal', 'oauth_2');
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('tidycal', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'tidycal',
					tokenUrl: 'https://tidycal.com/oauth/token',
					tokenAuthMethod: 'body',
				});
			}
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	tidycalEndpointInputSchemas,
	tidycalEndpointOutputSchemas,
} from './endpoints/types';

type DeliveryResult<T> = BeforeHookResult<TidyCalContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<TidyCalContext, T, T>,
	hooks?: {
		before?: (
			ctx: TidyCalContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: TidyCalContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: TidyCalContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };
			return before(ctx, { ...args, payload: result.data });
		},
	};
}

function authenticatedHooks(
	hooks: TidyCalPluginOptions['webhookHooks'],
): TidyCalPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		booking: {
			created: guard(tidycalWebhooks.booking.created, hooks.booking?.created),
			cancelled: guard(
				tidycalWebhooks.booking.cancelled,
				hooks.booking?.cancelled,
			),
			rescheduled: guard(
				tidycalWebhooks.booking.rescheduled,
				hooks.booking?.rescheduled,
			),
			approved: guard(
				tidycalWebhooks.booking.approved,
				hooks.booking?.approved,
			),
		},
	};
}
