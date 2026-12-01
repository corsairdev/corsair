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
import type { SmugMugEndpointInputs, SmugMugEndpointOutputs } from './endpoints/types';
import { SmugMugEndpointInputSchemas, SmugMugEndpointOutputSchemas } from './endpoints/types';
import type {
	SmugMugWebhookOutputs,
	ExampleEvent,
} from './webhooks/types';
import { ExampleEventSchema } from './webhooks/types';
import { Example } from './endpoints';
import { SmugMugSchema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { errorHandlers } from './error-handlers';
import { matchSmugMugTenantWebhook } from './webhooks/tenant-matcher';
import { resolveSmugMugOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';

export type SmugMugPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalSmugMugPlugin['hooks'];
	webhookHooks?: InternalSmugMugPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof smugMugEndpointsNested>;
};

export type SmugMugContext = CorsairPluginContext<
	typeof SmugMugSchema,
	SmugMugPluginOptions
>;

export type SmugMugKeyBuilderContext = KeyBuilderContext<SmugMugPluginOptions>;

export type SmugMugBoundEndpoints = BindEndpoints<typeof smugMugEndpointsNested>;

type SmugMugEndpoint<
	K extends keyof SmugMugEndpointOutputs,
> = CorsairEndpoint<
	SmugMugContext,
	SmugMugEndpointInputs[K],
	SmugMugEndpointOutputs[K]
>;

export type SmugMugEndpoints = {
	exampleGet: SmugMugEndpoint<'exampleGet'>;
};

type SmugMugWebhook<
	K extends keyof SmugMugWebhookOutputs,
	TEvent,
> = CorsairWebhook<SmugMugContext, TEvent, SmugMugWebhookOutputs[K]>;

export type SmugMugWebhooks = {
	example: SmugMugWebhook<'example', ExampleEvent>;
};

export type SmugMugBoundWebhooks = BindWebhooks<SmugMugWebhooks>;

const smugMugEndpointsNested = {
	example: {
		get: Example.get,
	},
} as const;

const smugMugWebhooksNested = {
	example: {
		example: ExampleWebhooks.example,
	},
} as const;

export const smugMugEndpointSchemas = {
	'example.get': {
		input: SmugMugEndpointInputSchemas.exampleGet,
		output: SmugMugEndpointOutputSchemas.exampleGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof smugMugEndpointsNested>;

const smugMugWebhookSchemas = {
	'example.example': {
		description: 'An example webhook event',
		payload: ExampleEventSchema,
		response: ExampleEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof smugMugWebhooksNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const smugMugEndpointMeta = {
	'example.get': {
		riskLevel: 'read',
		description: 'Get an example resource by ID',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof smugMugEndpointsNested>;

export const smugMugAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	oauth_2: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseSmugMugPlugin<T extends SmugMugPluginOptions> = CorsairPlugin<
	'smugmug',
	typeof SmugMugSchema,
	typeof smugMugEndpointsNested,
	typeof smugMugWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalSmugMugPlugin = BaseSmugMugPlugin<SmugMugPluginOptions>;

export type ExternalSmugMugPlugin<T extends SmugMugPluginOptions> =
	BaseSmugMugPlugin<T>;

export function smugmug<const T extends SmugMugPluginOptions>(
	incomingOptions: SmugMugPluginOptions & T = {} as SmugMugPluginOptions & T,
): ExternalSmugMugPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'smugmug',
		authConfig: smugMugAuthConfig,
		schema: SmugMugSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: smugMugEndpointsNested,
		webhooks: smugMugWebhooksNested,
		endpointMeta: smugMugEndpointMeta,
		endpointSchemas: smugMugEndpointSchemas,
		webhookSchemas: smugMugWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			// TODO: Update to match your webhook signature headers
			return 'x-smugmug-signature' in headers;
		},
		pluginTenantWebhookMatcher: matchSmugMugTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveSmugMugOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: SmugMugKeyBuilderContext, source) => {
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
	} satisfies InternalSmugMugPlugin;
}

export type {
	ExampleEvent,
	SmugMugWebhookOutputs,
} from './webhooks/types';

export type {
	SmugMugEndpointInputs,
	SmugMugEndpointOutputs,
	ExampleGetInput,
	ExampleGetResponse,
} from './endpoints/types';
