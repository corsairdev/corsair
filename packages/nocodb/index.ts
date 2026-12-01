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
import type { NocoDBEndpointInputs, NocoDBEndpointOutputs } from './endpoints/types';
import { NocoDBEndpointInputSchemas, NocoDBEndpointOutputSchemas } from './endpoints/types';
import type {
	NocoDBWebhookOutputs,
	ExampleEvent,
} from './webhooks/types';
import { ExampleEventSchema } from './webhooks/types';
import { Example } from './endpoints';
import { NocoDBSchema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { errorHandlers } from './error-handlers';
import { matchNocoDBTenantWebhook } from './webhooks/tenant-matcher';
import { resolveNocoDBOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';

export type NocoDBPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalNocoDBPlugin['hooks'];
	webhookHooks?: InternalNocoDBPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof nocoDBEndpointsNested>;
};

export type NocoDBContext = CorsairPluginContext<
	typeof NocoDBSchema,
	NocoDBPluginOptions
>;

export type NocoDBKeyBuilderContext = KeyBuilderContext<NocoDBPluginOptions>;

export type NocoDBBoundEndpoints = BindEndpoints<typeof nocoDBEndpointsNested>;

type NocoDBEndpoint<
	K extends keyof NocoDBEndpointOutputs,
> = CorsairEndpoint<
	NocoDBContext,
	NocoDBEndpointInputs[K],
	NocoDBEndpointOutputs[K]
>;

export type NocoDBEndpoints = {
	exampleGet: NocoDBEndpoint<'exampleGet'>;
};

type NocoDBWebhook<
	K extends keyof NocoDBWebhookOutputs,
	TEvent,
> = CorsairWebhook<NocoDBContext, TEvent, NocoDBWebhookOutputs[K]>;

export type NocoDBWebhooks = {
	example: NocoDBWebhook<'example', ExampleEvent>;
};

export type NocoDBBoundWebhooks = BindWebhooks<NocoDBWebhooks>;

const nocoDBEndpointsNested = {
	example: {
		get: Example.get,
	},
} as const;

const nocoDBWebhooksNested = {
	example: {
		example: ExampleWebhooks.example,
	},
} as const;

export const nocoDBEndpointSchemas = {
	'example.get': {
		input: NocoDBEndpointInputSchemas.exampleGet,
		output: NocoDBEndpointOutputSchemas.exampleGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof nocoDBEndpointsNested>;

const nocoDBWebhookSchemas = {
	'example.example': {
		description: 'An example webhook event',
		payload: ExampleEventSchema,
		response: ExampleEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof nocoDBWebhooksNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const nocoDBEndpointMeta = {
	'example.get': {
		riskLevel: 'read',
		description: 'Get an example resource by ID',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof nocoDBEndpointsNested>;

export const nocoDBAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	oauth_2: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseNocoDBPlugin<T extends NocoDBPluginOptions> = CorsairPlugin<
	'nocodb',
	typeof NocoDBSchema,
	typeof nocoDBEndpointsNested,
	typeof nocoDBWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalNocoDBPlugin = BaseNocoDBPlugin<NocoDBPluginOptions>;

export type ExternalNocoDBPlugin<T extends NocoDBPluginOptions> =
	BaseNocoDBPlugin<T>;

export function nocodb<const T extends NocoDBPluginOptions>(
	incomingOptions: NocoDBPluginOptions & T = {} as NocoDBPluginOptions & T,
): ExternalNocoDBPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'nocodb',
		authConfig: nocoDBAuthConfig,
		schema: NocoDBSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: nocoDBEndpointsNested,
		webhooks: nocoDBWebhooksNested,
		endpointMeta: nocoDBEndpointMeta,
		endpointSchemas: nocoDBEndpointSchemas,
		webhookSchemas: nocoDBWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			// TODO: Update to match your webhook signature headers
			return 'x-nocodb-signature' in headers;
		},
		pluginTenantWebhookMatcher: matchNocoDBTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveNocoDBOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: NocoDBKeyBuilderContext, source) => {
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
	} satisfies InternalNocoDBPlugin;
}

export type {
	ExampleEvent,
	NocoDBWebhookOutputs,
} from './webhooks/types';

export type {
	NocoDBEndpointInputs,
	NocoDBEndpointOutputs,
	ExampleGetInput,
	ExampleGetResponse,
} from './endpoints/types';
