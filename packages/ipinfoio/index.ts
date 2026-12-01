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
import type { IpinfoIoEndpointInputs, IpinfoIoEndpointOutputs } from './endpoints/types';
import { IpinfoIoEndpointInputSchemas, IpinfoIoEndpointOutputSchemas } from './endpoints/types';
import type {
	IpinfoIoWebhookOutputs,
	ExampleEvent,
} from './webhooks/types';
import { ExampleEventSchema } from './webhooks/types';
import { Example } from './endpoints';
import { IpinfoIoSchema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { errorHandlers } from './error-handlers';
import { matchIpinfoIoTenantWebhook } from './webhooks/tenant-matcher';
import { resolveIpinfoIoOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';

export type IpinfoIoPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalIpinfoIoPlugin['hooks'];
	webhookHooks?: InternalIpinfoIoPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ipinfoIoEndpointsNested>;
};

export type IpinfoIoContext = CorsairPluginContext<
	typeof IpinfoIoSchema,
	IpinfoIoPluginOptions
>;

export type IpinfoIoKeyBuilderContext = KeyBuilderContext<IpinfoIoPluginOptions>;

export type IpinfoIoBoundEndpoints = BindEndpoints<typeof ipinfoIoEndpointsNested>;

type IpinfoIoEndpoint<
	K extends keyof IpinfoIoEndpointOutputs,
> = CorsairEndpoint<
	IpinfoIoContext,
	IpinfoIoEndpointInputs[K],
	IpinfoIoEndpointOutputs[K]
>;

export type IpinfoIoEndpoints = {
	exampleGet: IpinfoIoEndpoint<'exampleGet'>;
};

type IpinfoIoWebhook<
	K extends keyof IpinfoIoWebhookOutputs,
	TEvent,
> = CorsairWebhook<IpinfoIoContext, TEvent, IpinfoIoWebhookOutputs[K]>;

export type IpinfoIoWebhooks = {
	example: IpinfoIoWebhook<'example', ExampleEvent>;
};

export type IpinfoIoBoundWebhooks = BindWebhooks<IpinfoIoWebhooks>;

const ipinfoIoEndpointsNested = {
	example: {
		get: Example.get,
	},
} as const;

const ipinfoIoWebhooksNested = {
	example: {
		example: ExampleWebhooks.example,
	},
} as const;

export const ipinfoIoEndpointSchemas = {
	'example.get': {
		input: IpinfoIoEndpointInputSchemas.exampleGet,
		output: IpinfoIoEndpointOutputSchemas.exampleGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof ipinfoIoEndpointsNested>;

const ipinfoIoWebhookSchemas = {
	'example.example': {
		description: 'An example webhook event',
		payload: ExampleEventSchema,
		response: ExampleEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof ipinfoIoWebhooksNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const ipinfoIoEndpointMeta = {
	'example.get': {
		riskLevel: 'read',
		description: 'Get an example resource by ID',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof ipinfoIoEndpointsNested>;

export const ipinfoIoAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	oauth_2: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseIpinfoIoPlugin<T extends IpinfoIoPluginOptions> = CorsairPlugin<
	'ipinfoio',
	typeof IpinfoIoSchema,
	typeof ipinfoIoEndpointsNested,
	typeof ipinfoIoWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalIpinfoIoPlugin = BaseIpinfoIoPlugin<IpinfoIoPluginOptions>;

export type ExternalIpinfoIoPlugin<T extends IpinfoIoPluginOptions> =
	BaseIpinfoIoPlugin<T>;

export function ipinfoio<const T extends IpinfoIoPluginOptions>(
	incomingOptions: IpinfoIoPluginOptions & T = {} as IpinfoIoPluginOptions & T,
): ExternalIpinfoIoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'ipinfoio',
		authConfig: ipinfoIoAuthConfig,
		schema: IpinfoIoSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: ipinfoIoEndpointsNested,
		webhooks: ipinfoIoWebhooksNested,
		endpointMeta: ipinfoIoEndpointMeta,
		endpointSchemas: ipinfoIoEndpointSchemas,
		webhookSchemas: ipinfoIoWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			// TODO: Update to match your webhook signature headers
			return 'x-ipinfoio-signature' in headers;
		},
		pluginTenantWebhookMatcher: matchIpinfoIoTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveIpinfoIoOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: IpinfoIoKeyBuilderContext, source) => {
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
	} satisfies InternalIpinfoIoPlugin;
}

export type {
	ExampleEvent,
	IpinfoIoWebhookOutputs,
} from './webhooks/types';

export type {
	IpinfoIoEndpointInputs,
	IpinfoIoEndpointOutputs,
	ExampleGetInput,
	ExampleGetResponse,
} from './endpoints/types';
