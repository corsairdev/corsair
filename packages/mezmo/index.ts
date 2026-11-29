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
import type { MezmoEndpointInputs, MezmoEndpointOutputs } from './endpoints/types';
import { MezmoEndpointInputSchemas, MezmoEndpointOutputSchemas } from './endpoints/types';
import type {
	MezmoWebhookOutputs,
	ExampleEvent,
} from './webhooks/types';
import { ExampleEventSchema } from './webhooks/types';
import { Example } from './endpoints';
import { MezmoSchema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { errorHandlers } from './error-handlers';
import { matchMezmoTenantWebhook } from './webhooks/tenant-matcher';
import { resolveMezmoOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';

export type MezmoPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalMezmoPlugin['hooks'];
	webhookHooks?: InternalMezmoPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mezmoEndpointsNested>;
};

export type MezmoContext = CorsairPluginContext<
	typeof MezmoSchema,
	MezmoPluginOptions
>;

export type MezmoKeyBuilderContext = KeyBuilderContext<MezmoPluginOptions>;

export type MezmoBoundEndpoints = BindEndpoints<typeof mezmoEndpointsNested>;

type MezmoEndpoint<
	K extends keyof MezmoEndpointOutputs,
> = CorsairEndpoint<
	MezmoContext,
	MezmoEndpointInputs[K],
	MezmoEndpointOutputs[K]
>;

export type MezmoEndpoints = {
	exampleGet: MezmoEndpoint<'exampleGet'>;
};

type MezmoWebhook<
	K extends keyof MezmoWebhookOutputs,
	TEvent,
> = CorsairWebhook<MezmoContext, TEvent, MezmoWebhookOutputs[K]>;

export type MezmoWebhooks = {
	example: MezmoWebhook<'example', ExampleEvent>;
};

export type MezmoBoundWebhooks = BindWebhooks<MezmoWebhooks>;

const mezmoEndpointsNested = {
	example: {
		get: Example.get,
	},
} as const;

const mezmoWebhooksNested = {
	example: {
		example: ExampleWebhooks.example,
	},
} as const;

export const mezmoEndpointSchemas = {
	'example.get': {
		input: MezmoEndpointInputSchemas.exampleGet,
		output: MezmoEndpointOutputSchemas.exampleGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof mezmoEndpointsNested>;

const mezmoWebhookSchemas = {
	'example.example': {
		description: 'An example webhook event',
		payload: ExampleEventSchema,
		response: ExampleEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof mezmoWebhooksNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const mezmoEndpointMeta = {
	'example.get': {
		riskLevel: 'read',
		description: 'Get an example resource by ID',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof mezmoEndpointsNested>;

export const mezmoAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	oauth_2: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseMezmoPlugin<T extends MezmoPluginOptions> = CorsairPlugin<
	'mezmo',
	typeof MezmoSchema,
	typeof mezmoEndpointsNested,
	typeof mezmoWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalMezmoPlugin = BaseMezmoPlugin<MezmoPluginOptions>;

export type ExternalMezmoPlugin<T extends MezmoPluginOptions> =
	BaseMezmoPlugin<T>;

export function mezmo<const T extends MezmoPluginOptions>(
	incomingOptions: MezmoPluginOptions & T = {} as MezmoPluginOptions & T,
): ExternalMezmoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'mezmo',
		authConfig: mezmoAuthConfig,
		schema: MezmoSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: mezmoEndpointsNested,
		webhooks: mezmoWebhooksNested,
		endpointMeta: mezmoEndpointMeta,
		endpointSchemas: mezmoEndpointSchemas,
		webhookSchemas: mezmoWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			// TODO: Update to match your webhook signature headers
			return 'x-mezmo-signature' in headers;
		},
		pluginTenantWebhookMatcher: matchMezmoTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveMezmoOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: MezmoKeyBuilderContext, source) => {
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
	} satisfies InternalMezmoPlugin;
}

export type {
	ExampleEvent,
	MezmoWebhookOutputs,
} from './webhooks/types';

export type {
	MezmoEndpointInputs,
	MezmoEndpointOutputs,
	ExampleGetInput,
	ExampleGetResponse,
} from './endpoints/types';
