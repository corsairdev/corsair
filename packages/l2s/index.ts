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
import { Example } from './endpoints';
import type { L2sEndpointInputs, L2sEndpointOutputs } from './endpoints/types';
import {
	L2sEndpointInputSchemas,
	L2sEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { L2sSchema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { resolveL2sOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';
import { matchL2sTenantWebhook } from './webhooks/tenant-matcher';
import type { ExampleEvent, L2sWebhookOutputs } from './webhooks/types';
import { ExampleEventSchema } from './webhooks/types';

export type L2sPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalL2sPlugin['hooks'];
	webhookHooks?: InternalL2sPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof l2sEndpointsNested>;
};

export type L2sContext = CorsairPluginContext<
	typeof L2sSchema,
	L2sPluginOptions
>;

export type L2sKeyBuilderContext = KeyBuilderContext<L2sPluginOptions>;

export type L2sBoundEndpoints = BindEndpoints<typeof l2sEndpointsNested>;

type L2sEndpoint<K extends keyof L2sEndpointOutputs> = CorsairEndpoint<
	L2sContext,
	L2sEndpointInputs[K],
	L2sEndpointOutputs[K]
>;

export type L2sEndpoints = {
	exampleGet: L2sEndpoint<'exampleGet'>;
};

type L2sWebhook<K extends keyof L2sWebhookOutputs, TEvent> = CorsairWebhook<
	L2sContext,
	TEvent,
	L2sWebhookOutputs[K]
>;

export type L2sWebhooks = {
	example: L2sWebhook<'example', ExampleEvent>;
};

export type L2sBoundWebhooks = BindWebhooks<L2sWebhooks>;

const l2sEndpointsNested = {
	example: {
		get: Example.get,
	},
} as const;

const l2sWebhooksNested = {
	example: {
		example: ExampleWebhooks.example,
	},
} as const;

export const l2sEndpointSchemas = {
	'example.get': {
		input: L2sEndpointInputSchemas.exampleGet,
		output: L2sEndpointOutputSchemas.exampleGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof l2sEndpointsNested>;

const l2sWebhookSchemas = {
	'example.example': {
		description: 'An example webhook event',
		payload: ExampleEventSchema,
		response: ExampleEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof l2sWebhooksNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const l2sEndpointMeta = {
	'example.get': {
		riskLevel: 'read',
		description: 'Get an example resource by ID',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof l2sEndpointsNested>;

export const l2sAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	oauth_2: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseL2sPlugin<T extends L2sPluginOptions> = CorsairPlugin<
	'l2s',
	typeof L2sSchema,
	typeof l2sEndpointsNested,
	typeof l2sWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalL2sPlugin = BaseL2sPlugin<L2sPluginOptions>;

export type ExternalL2sPlugin<T extends L2sPluginOptions> = BaseL2sPlugin<T>;

export function l2s<const T extends L2sPluginOptions>(
	incomingOptions: L2sPluginOptions & T = {} as L2sPluginOptions & T,
): ExternalL2sPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'l2s',
		authConfig: l2sAuthConfig,
		schema: L2sSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: l2sEndpointsNested,
		webhooks: l2sWebhooksNested,
		endpointMeta: l2sEndpointMeta,
		endpointSchemas: l2sEndpointSchemas,
		webhookSchemas: l2sWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			// TODO: Update to match your webhook signature headers
			return 'x-l2s-signature' in headers;
		},
		pluginTenantWebhookMatcher: matchL2sTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveL2sOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: L2sKeyBuilderContext, source) => {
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
	} satisfies InternalL2sPlugin;
}

export type {
	ExampleGetInput,
	ExampleGetResponse,
	L2sEndpointInputs,
	L2sEndpointOutputs,
} from './endpoints/types';
export type {
	ExampleEvent,
	L2sWebhookOutputs,
} from './webhooks/types';
