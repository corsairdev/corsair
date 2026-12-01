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
import type { MaintainxEndpointInputs, MaintainxEndpointOutputs } from './endpoints/types';
import { MaintainxEndpointInputSchemas, MaintainxEndpointOutputSchemas } from './endpoints/types';
import type {
	MaintainxWebhookOutputs,
	ExampleEvent,
} from './webhooks/types';
import { ExampleEventSchema } from './webhooks/types';
import { Example } from './endpoints';
import { MaintainxSchema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { errorHandlers } from './error-handlers';
import { matchMaintainxTenantWebhook } from './webhooks/tenant-matcher';
import { resolveMaintainxOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';

export type MaintainxPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalMaintainxPlugin['hooks'];
	webhookHooks?: InternalMaintainxPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof maintainxEndpointsNested>;
};

export type MaintainxContext = CorsairPluginContext<
	typeof MaintainxSchema,
	MaintainxPluginOptions
>;

export type MaintainxKeyBuilderContext = KeyBuilderContext<MaintainxPluginOptions>;

export type MaintainxBoundEndpoints = BindEndpoints<typeof maintainxEndpointsNested>;

type MaintainxEndpoint<
	K extends keyof MaintainxEndpointOutputs,
> = CorsairEndpoint<
	MaintainxContext,
	MaintainxEndpointInputs[K],
	MaintainxEndpointOutputs[K]
>;

export type MaintainxEndpoints = {
	exampleGet: MaintainxEndpoint<'exampleGet'>;
};

type MaintainxWebhook<
	K extends keyof MaintainxWebhookOutputs,
	TEvent,
> = CorsairWebhook<MaintainxContext, TEvent, MaintainxWebhookOutputs[K]>;

export type MaintainxWebhooks = {
	example: MaintainxWebhook<'example', ExampleEvent>;
};

export type MaintainxBoundWebhooks = BindWebhooks<MaintainxWebhooks>;

const maintainxEndpointsNested = {
	example: {
		get: Example.get,
	},
} as const;

const maintainxWebhooksNested = {
	example: {
		example: ExampleWebhooks.example,
	},
} as const;

export const maintainxEndpointSchemas = {
	'example.get': {
		input: MaintainxEndpointInputSchemas.exampleGet,
		output: MaintainxEndpointOutputSchemas.exampleGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof maintainxEndpointsNested>;

const maintainxWebhookSchemas = {
	'example.example': {
		description: 'An example webhook event',
		payload: ExampleEventSchema,
		response: ExampleEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof maintainxWebhooksNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const maintainxEndpointMeta = {
	'example.get': {
		riskLevel: 'read',
		description: 'Get an example resource by ID',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof maintainxEndpointsNested>;

export const maintainxAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	oauth_2: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseMaintainxPlugin<T extends MaintainxPluginOptions> = CorsairPlugin<
	'maintainx',
	typeof MaintainxSchema,
	typeof maintainxEndpointsNested,
	typeof maintainxWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalMaintainxPlugin = BaseMaintainxPlugin<MaintainxPluginOptions>;

export type ExternalMaintainxPlugin<T extends MaintainxPluginOptions> =
	BaseMaintainxPlugin<T>;

export function maintainx<const T extends MaintainxPluginOptions>(
	incomingOptions: MaintainxPluginOptions & T = {} as MaintainxPluginOptions & T,
): ExternalMaintainxPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'maintainx',
		authConfig: maintainxAuthConfig,
		schema: MaintainxSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: maintainxEndpointsNested,
		webhooks: maintainxWebhooksNested,
		endpointMeta: maintainxEndpointMeta,
		endpointSchemas: maintainxEndpointSchemas,
		webhookSchemas: maintainxWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			// TODO: Update to match your webhook signature headers
			return 'x-maintainx-signature' in headers;
		},
		pluginTenantWebhookMatcher: matchMaintainxTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveMaintainxOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: MaintainxKeyBuilderContext, source) => {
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
	} satisfies InternalMaintainxPlugin;
}

export type {
	ExampleEvent,
	MaintainxWebhookOutputs,
} from './webhooks/types';

export type {
	MaintainxEndpointInputs,
	MaintainxEndpointOutputs,
	ExampleGetInput,
	ExampleGetResponse,
} from './endpoints/types';
