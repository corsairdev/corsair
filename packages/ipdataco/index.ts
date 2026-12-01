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
import type { IpdataCoEndpointInputs, IpdataCoEndpointOutputs } from './endpoints/types';
import { IpdataCoEndpointInputSchemas, IpdataCoEndpointOutputSchemas } from './endpoints/types';
import type {
	IpdataCoWebhookOutputs,
	ExampleEvent,
} from './webhooks/types';
import { ExampleEventSchema } from './webhooks/types';
import { Example } from './endpoints';
import { IpdataCoSchema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { errorHandlers } from './error-handlers';
import { matchIpdataCoTenantWebhook } from './webhooks/tenant-matcher';
import { resolveIpdataCoOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';

export type IpdataCoPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalIpdataCoPlugin['hooks'];
	webhookHooks?: InternalIpdataCoPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ipdataCoEndpointsNested>;
};

export type IpdataCoContext = CorsairPluginContext<
	typeof IpdataCoSchema,
	IpdataCoPluginOptions
>;

export type IpdataCoKeyBuilderContext = KeyBuilderContext<IpdataCoPluginOptions>;

export type IpdataCoBoundEndpoints = BindEndpoints<typeof ipdataCoEndpointsNested>;

type IpdataCoEndpoint<
	K extends keyof IpdataCoEndpointOutputs,
> = CorsairEndpoint<
	IpdataCoContext,
	IpdataCoEndpointInputs[K],
	IpdataCoEndpointOutputs[K]
>;

export type IpdataCoEndpoints = {
	exampleGet: IpdataCoEndpoint<'exampleGet'>;
};

type IpdataCoWebhook<
	K extends keyof IpdataCoWebhookOutputs,
	TEvent,
> = CorsairWebhook<IpdataCoContext, TEvent, IpdataCoWebhookOutputs[K]>;

export type IpdataCoWebhooks = {
	example: IpdataCoWebhook<'example', ExampleEvent>;
};

export type IpdataCoBoundWebhooks = BindWebhooks<IpdataCoWebhooks>;

const ipdataCoEndpointsNested = {
	example: {
		get: Example.get,
	},
} as const;

const ipdataCoWebhooksNested = {
	example: {
		example: ExampleWebhooks.example,
	},
} as const;

export const ipdataCoEndpointSchemas = {
	'example.get': {
		input: IpdataCoEndpointInputSchemas.exampleGet,
		output: IpdataCoEndpointOutputSchemas.exampleGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof ipdataCoEndpointsNested>;

const ipdataCoWebhookSchemas = {
	'example.example': {
		description: 'An example webhook event',
		payload: ExampleEventSchema,
		response: ExampleEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof ipdataCoWebhooksNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const ipdataCoEndpointMeta = {
	'example.get': {
		riskLevel: 'read',
		description: 'Get an example resource by ID',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof ipdataCoEndpointsNested>;

export const ipdataCoAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	oauth_2: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseIpdataCoPlugin<T extends IpdataCoPluginOptions> = CorsairPlugin<
	'ipdataco',
	typeof IpdataCoSchema,
	typeof ipdataCoEndpointsNested,
	typeof ipdataCoWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalIpdataCoPlugin = BaseIpdataCoPlugin<IpdataCoPluginOptions>;

export type ExternalIpdataCoPlugin<T extends IpdataCoPluginOptions> =
	BaseIpdataCoPlugin<T>;

export function ipdataco<const T extends IpdataCoPluginOptions>(
	incomingOptions: IpdataCoPluginOptions & T = {} as IpdataCoPluginOptions & T,
): ExternalIpdataCoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'ipdataco',
		authConfig: ipdataCoAuthConfig,
		schema: IpdataCoSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: ipdataCoEndpointsNested,
		webhooks: ipdataCoWebhooksNested,
		endpointMeta: ipdataCoEndpointMeta,
		endpointSchemas: ipdataCoEndpointSchemas,
		webhookSchemas: ipdataCoWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			// TODO: Update to match your webhook signature headers
			return 'x-ipdataco-signature' in headers;
		},
		pluginTenantWebhookMatcher: matchIpdataCoTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveIpdataCoOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: IpdataCoKeyBuilderContext, source) => {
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
	} satisfies InternalIpdataCoPlugin;
}

export type {
	ExampleEvent,
	IpdataCoWebhookOutputs,
} from './webhooks/types';

export type {
	IpdataCoEndpointInputs,
	IpdataCoEndpointOutputs,
	ExampleGetInput,
	ExampleGetResponse,
} from './endpoints/types';
