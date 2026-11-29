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
import type { ProductlaneEndpointInputs, ProductlaneEndpointOutputs } from './endpoints/types';
import { ProductlaneEndpointInputSchemas, ProductlaneEndpointOutputSchemas } from './endpoints/types';
import type {
	ProductlaneWebhookOutputs,
	ExampleEvent,
} from './webhooks/types';
import { ExampleEventSchema } from './webhooks/types';
import { Example } from './endpoints';
import { ProductlaneSchema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { errorHandlers } from './error-handlers';
import { matchProductlaneTenantWebhook } from './webhooks/tenant-matcher';
import { resolveProductlaneOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';

export type ProductlanePluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalProductlanePlugin['hooks'];
	webhookHooks?: InternalProductlanePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof productlaneEndpointsNested>;
};

export type ProductlaneContext = CorsairPluginContext<
	typeof ProductlaneSchema,
	ProductlanePluginOptions
>;

export type ProductlaneKeyBuilderContext = KeyBuilderContext<ProductlanePluginOptions>;

export type ProductlaneBoundEndpoints = BindEndpoints<typeof productlaneEndpointsNested>;

type ProductlaneEndpoint<
	K extends keyof ProductlaneEndpointOutputs,
> = CorsairEndpoint<
	ProductlaneContext,
	ProductlaneEndpointInputs[K],
	ProductlaneEndpointOutputs[K]
>;

export type ProductlaneEndpoints = {
	exampleGet: ProductlaneEndpoint<'exampleGet'>;
};

type ProductlaneWebhook<
	K extends keyof ProductlaneWebhookOutputs,
	TEvent,
> = CorsairWebhook<ProductlaneContext, TEvent, ProductlaneWebhookOutputs[K]>;

export type ProductlaneWebhooks = {
	example: ProductlaneWebhook<'example', ExampleEvent>;
};

export type ProductlaneBoundWebhooks = BindWebhooks<ProductlaneWebhooks>;

const productlaneEndpointsNested = {
	example: {
		get: Example.get,
	},
} as const;

const productlaneWebhooksNested = {
	example: {
		example: ExampleWebhooks.example,
	},
} as const;

export const productlaneEndpointSchemas = {
	'example.get': {
		input: ProductlaneEndpointInputSchemas.exampleGet,
		output: ProductlaneEndpointOutputSchemas.exampleGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof productlaneEndpointsNested>;

const productlaneWebhookSchemas = {
	'example.example': {
		description: 'An example webhook event',
		payload: ExampleEventSchema,
		response: ExampleEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof productlaneWebhooksNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const productlaneEndpointMeta = {
	'example.get': {
		riskLevel: 'read',
		description: 'Get an example resource by ID',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof productlaneEndpointsNested>;

export const productlaneAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	oauth_2: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseProductlanePlugin<T extends ProductlanePluginOptions> = CorsairPlugin<
	'productlane',
	typeof ProductlaneSchema,
	typeof productlaneEndpointsNested,
	typeof productlaneWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalProductlanePlugin = BaseProductlanePlugin<ProductlanePluginOptions>;

export type ExternalProductlanePlugin<T extends ProductlanePluginOptions> =
	BaseProductlanePlugin<T>;

export function productlane<const T extends ProductlanePluginOptions>(
	incomingOptions: ProductlanePluginOptions & T = {} as ProductlanePluginOptions & T,
): ExternalProductlanePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'productlane',
		authConfig: productlaneAuthConfig,
		schema: ProductlaneSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: productlaneEndpointsNested,
		webhooks: productlaneWebhooksNested,
		endpointMeta: productlaneEndpointMeta,
		endpointSchemas: productlaneEndpointSchemas,
		webhookSchemas: productlaneWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			// TODO: Update to match your webhook signature headers
			return 'x-productlane-signature' in headers;
		},
		pluginTenantWebhookMatcher: matchProductlaneTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveProductlaneOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: ProductlaneKeyBuilderContext, source) => {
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
	} satisfies InternalProductlanePlugin;
}

export type {
	ExampleEvent,
	ProductlaneWebhookOutputs,
} from './webhooks/types';

export type {
	ProductlaneEndpointInputs,
	ProductlaneEndpointOutputs,
	ExampleGetInput,
	ExampleGetResponse,
} from './endpoints/types';
