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
import type { DialMyCallsEndpointInputs, DialMyCallsEndpointOutputs } from './endpoints/types';
import { DialMyCallsEndpointInputSchemas, DialMyCallsEndpointOutputSchemas } from './endpoints/types';
import type {
	DialMyCallsWebhookOutputs,
	ExampleEvent,
} from './webhooks/types';
import { ExampleEventSchema } from './webhooks/types';
import { Example } from './endpoints';
import { DialMyCallsSchema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { errorHandlers } from './error-handlers';
import { matchDialMyCallsTenantWebhook } from './webhooks/tenant-matcher';
import { resolveDialMyCallsOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';

export type DialMyCallsPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalDialMyCallsPlugin['hooks'];
	webhookHooks?: InternalDialMyCallsPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dialMyCallsEndpointsNested>;
};

export type DialMyCallsContext = CorsairPluginContext<
	typeof DialMyCallsSchema,
	DialMyCallsPluginOptions
>;

export type DialMyCallsKeyBuilderContext = KeyBuilderContext<DialMyCallsPluginOptions>;

export type DialMyCallsBoundEndpoints = BindEndpoints<typeof dialMyCallsEndpointsNested>;

type DialMyCallsEndpoint<
	K extends keyof DialMyCallsEndpointOutputs,
> = CorsairEndpoint<
	DialMyCallsContext,
	DialMyCallsEndpointInputs[K],
	DialMyCallsEndpointOutputs[K]
>;

export type DialMyCallsEndpoints = {
	exampleGet: DialMyCallsEndpoint<'exampleGet'>;
};

type DialMyCallsWebhook<
	K extends keyof DialMyCallsWebhookOutputs,
	TEvent,
> = CorsairWebhook<DialMyCallsContext, TEvent, DialMyCallsWebhookOutputs[K]>;

export type DialMyCallsWebhooks = {
	example: DialMyCallsWebhook<'example', ExampleEvent>;
};

export type DialMyCallsBoundWebhooks = BindWebhooks<DialMyCallsWebhooks>;

const dialMyCallsEndpointsNested = {
	example: {
		get: Example.get,
	},
} as const;

const dialMyCallsWebhooksNested = {
	example: {
		example: ExampleWebhooks.example,
	},
} as const;

export const dialMyCallsEndpointSchemas = {
	'example.get': {
		input: DialMyCallsEndpointInputSchemas.exampleGet,
		output: DialMyCallsEndpointOutputSchemas.exampleGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof dialMyCallsEndpointsNested>;

const dialMyCallsWebhookSchemas = {
	'example.example': {
		description: 'An example webhook event',
		payload: ExampleEventSchema,
		response: ExampleEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof dialMyCallsWebhooksNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const dialMyCallsEndpointMeta = {
	'example.get': {
		riskLevel: 'read',
		description: 'Get an example resource by ID',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof dialMyCallsEndpointsNested>;

export const dialMyCallsAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	oauth_2: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseDialMyCallsPlugin<T extends DialMyCallsPluginOptions> = CorsairPlugin<
	'dialmycalls',
	typeof DialMyCallsSchema,
	typeof dialMyCallsEndpointsNested,
	typeof dialMyCallsWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalDialMyCallsPlugin = BaseDialMyCallsPlugin<DialMyCallsPluginOptions>;

export type ExternalDialMyCallsPlugin<T extends DialMyCallsPluginOptions> =
	BaseDialMyCallsPlugin<T>;

export function dialmycalls<const T extends DialMyCallsPluginOptions>(
	incomingOptions: DialMyCallsPluginOptions & T = {} as DialMyCallsPluginOptions & T,
): ExternalDialMyCallsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'dialmycalls',
		authConfig: dialMyCallsAuthConfig,
		schema: DialMyCallsSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: dialMyCallsEndpointsNested,
		webhooks: dialMyCallsWebhooksNested,
		endpointMeta: dialMyCallsEndpointMeta,
		endpointSchemas: dialMyCallsEndpointSchemas,
		webhookSchemas: dialMyCallsWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			// TODO: Update to match your webhook signature headers
			return 'x-dialmycalls-signature' in headers;
		},
		pluginTenantWebhookMatcher: matchDialMyCallsTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveDialMyCallsOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: DialMyCallsKeyBuilderContext, source) => {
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
	} satisfies InternalDialMyCallsPlugin;
}

export type {
	ExampleEvent,
	DialMyCallsWebhookOutputs,
} from './webhooks/types';

export type {
	DialMyCallsEndpointInputs,
	DialMyCallsEndpointOutputs,
	ExampleGetInput,
	ExampleGetResponse,
} from './endpoints/types';
