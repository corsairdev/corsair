import type {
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
import type { AuthTypes } from 'corsair/core';
import type { OutlineEndpointInputs, OutlineEndpointOutputs } from './endpoints/types';
import { OutlineEndpointInputSchemas, OutlineEndpointOutputSchemas } from './endpoints/types';
import type {
	OutlineWebhookOutputs,
	ExampleEvent,
} from './webhooks/types';
import { ExampleEventSchema } from './webhooks/types';
import { Example } from './endpoints';
import { OutlineSchema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { errorHandlers } from './error-handlers';
import { matchOutlineTenantWebhook } from './webhooks/tenant-matcher';
import { resolveOutlineOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';

export type OutlinePluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalOutlinePlugin['hooks'];
	webhookHooks?: InternalOutlinePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof outlineEndpointsNested>;
};

export type OutlineContext = CorsairPluginContext<
	typeof OutlineSchema,
	OutlinePluginOptions
>;

export type OutlineKeyBuilderContext = KeyBuilderContext<OutlinePluginOptions>;

export type OutlineBoundEndpoints = BindEndpoints<typeof outlineEndpointsNested>;

type OutlineEndpoint<
	K extends keyof OutlineEndpointOutputs,
> = CorsairEndpoint<
	OutlineContext,
	OutlineEndpointInputs[K],
	OutlineEndpointOutputs[K]
>;

export type OutlineEndpoints = {
	exampleGet: OutlineEndpoint<'exampleGet'>;
};

type OutlineWebhook<
	K extends keyof OutlineWebhookOutputs,
	TEvent,
> = CorsairWebhook<OutlineContext, TEvent, OutlineWebhookOutputs[K]>;

export type OutlineWebhooks = {
	example: OutlineWebhook<'example', ExampleEvent>;
};

export type OutlineBoundWebhooks = BindWebhooks<OutlineWebhooks>;

const outlineEndpointsNested = {
	example: {
		get: Example.get,
	},
} as const;

const outlineWebhooksNested = {
	example: {
		example: ExampleWebhooks.example,
	},
} as const;

export const outlineEndpointSchemas = {
	'example.get': {
		input: OutlineEndpointInputSchemas.exampleGet,
		output: OutlineEndpointOutputSchemas.exampleGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof outlineEndpointsNested>;

const outlineWebhookSchemas = {
	'example.example': {
		description: 'An example webhook event',
		payload: ExampleEventSchema,
		response: ExampleEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof outlineWebhooksNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const outlineEndpointMeta = {
	'example.get': {
		riskLevel: 'read',
		description: 'Get an example resource by ID',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof outlineEndpointsNested>;

export const outlineAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	oauth_2: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseOutlinePlugin<T extends OutlinePluginOptions> = CorsairPlugin<
	'outline',
	typeof OutlineSchema,
	typeof outlineEndpointsNested,
	typeof outlineWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalOutlinePlugin = BaseOutlinePlugin<OutlinePluginOptions>;

export type ExternalOutlinePlugin<T extends OutlinePluginOptions> =
	BaseOutlinePlugin<T>;

export function outline<const T extends OutlinePluginOptions>(
	incomingOptions: OutlinePluginOptions & T = {} as OutlinePluginOptions & T,
): ExternalOutlinePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'outline',
		authConfig: outlineAuthConfig,
		schema: OutlineSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: outlineEndpointsNested,
		webhooks: outlineWebhooksNested,
		endpointMeta: outlineEndpointMeta,
		endpointSchemas: outlineEndpointSchemas,
		webhookSchemas: outlineWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			// TODO: Update to match your webhook signature headers
			return 'x-outline-signature' in headers;
		},
		pluginTenantWebhookMatcher: matchOutlineTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveOutlineOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: OutlineKeyBuilderContext, source) => {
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
	} satisfies InternalOutlinePlugin;
}

export type {
	ExampleEvent,
	OutlineWebhookOutputs,
} from './webhooks/types';

export type {
	OutlineEndpointInputs,
	OutlineEndpointOutputs,
	ExampleGetInput,
	ExampleGetResponse,
} from './endpoints/types';
