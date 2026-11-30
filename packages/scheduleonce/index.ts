import type {
	AuthTypes,
	BindEndpoints,
	BindWebhooks,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	CorsairWebhook,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import type {
	ScheduleonceEndpointInputs,
	ScheduleonceEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ScheduleonceSchema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { resolveScheduleonceOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';
import { matchScheduleonceTenantWebhook } from './webhooks/tenant-matcher';
import type {
	ExampleEvent,
	ScheduleonceWebhookOutputs,
} from './webhooks/types';
import { ExampleEventSchema } from './webhooks/types';

export type ScheduleoncePluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalScheduleoncePlugin['hooks'];
	webhookHooks?: InternalScheduleoncePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof scheduleonceEndpointsNested>;
};

export type ScheduleonceContext = CorsairPluginContext<
	typeof ScheduleonceSchema,
	ScheduleoncePluginOptions
>;

export type ScheduleonceKeyBuilderContext =
	KeyBuilderContext<ScheduleoncePluginOptions>;

export type ScheduleonceBoundEndpoints = BindEndpoints<
	typeof scheduleonceEndpointsNested
>;

type ScheduleonceEndpoint<K extends keyof ScheduleonceEndpointOutputs> =
	CorsairEndpoint<
		ScheduleonceContext,
		ScheduleonceEndpointInputs[K],
		ScheduleonceEndpointOutputs[K]
	>;

export type ScheduleonceEndpoints = {
	exampleGet: ScheduleonceEndpoint<'exampleGet'>;
};

type ScheduleonceWebhook<
	K extends keyof ScheduleonceWebhookOutputs,
	TEvent,
> = CorsairWebhook<ScheduleonceContext, TEvent, ScheduleonceWebhookOutputs[K]>;

export type ScheduleonceWebhooks = {
	example: ScheduleonceWebhook<'example', ExampleEvent>;
};

export type ScheduleonceBoundWebhooks = BindWebhooks<ScheduleonceWebhooks>;

const scheduleonceEndpointsNested = {} as const;

const scheduleonceWebhooksNested = {
	example: {
		example: ExampleWebhooks.example,
	},
} as const;

export const scheduleonceEndpointSchemas =
	{} as const satisfies RequiredPluginEndpointSchemas<
		typeof scheduleonceEndpointsNested
	>;

const scheduleonceWebhookSchemas = {
	'example.example': {
		description: 'An example webhook event',
		payload: ExampleEventSchema,
		response: ExampleEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<
	typeof scheduleonceWebhooksNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const scheduleonceEndpointMeta =
	{} as const satisfies RequiredPluginEndpointMeta<
		typeof scheduleonceEndpointsNested
	>;

export const scheduleonceAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	oauth_2: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseScheduleoncePlugin<T extends ScheduleoncePluginOptions> =
	CorsairPlugin<
		'scheduleonce',
		typeof ScheduleonceSchema,
		typeof scheduleonceEndpointsNested,
		typeof scheduleonceWebhooksNested,
		T,
		typeof defaultAuthType
	>;

export type InternalScheduleoncePlugin =
	BaseScheduleoncePlugin<ScheduleoncePluginOptions>;

export type ExternalScheduleoncePlugin<T extends ScheduleoncePluginOptions> =
	BaseScheduleoncePlugin<T>;

export function scheduleonce<const T extends ScheduleoncePluginOptions>(
	incomingOptions: ScheduleoncePluginOptions &
		T = {} as ScheduleoncePluginOptions & T,
): ExternalScheduleoncePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'scheduleonce',
		authConfig: scheduleonceAuthConfig,
		schema: ScheduleonceSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: scheduleonceEndpointsNested,
		webhooks: scheduleonceWebhooksNested,
		endpointMeta: scheduleonceEndpointMeta,
		endpointSchemas: scheduleonceEndpointSchemas,
		webhookSchemas: scheduleonceWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			return 'x-scheduleonce-signature' in headers;
		},
		pluginTenantWebhookMatcher: matchScheduleonceTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveScheduleonceOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: ScheduleonceKeyBuilderContext, source) => {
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
				return res ?? '';
			}

			if (source === 'endpoint' && ctx.authType === 'oauth_2') {
				const res = await ctx.keys.get_access_token();
				return res ?? '';
			}

			return '';
		},
	} satisfies InternalScheduleoncePlugin;
}

export type {
	ExampleGetInput,
	ExampleGetResponse,
	ScheduleonceEndpointInputs,
	ScheduleonceEndpointOutputs,
} from './endpoints/types';
export type {
	ExampleEvent,
	ScheduleonceWebhookOutputs,
} from './webhooks/types';
