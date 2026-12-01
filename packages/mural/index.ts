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
import type { MuralEndpointInputs, MuralEndpointOutputs } from './endpoints/types';
import { MuralEndpointInputSchemas, MuralEndpointOutputSchemas } from './endpoints/types';
import type {
	MuralWebhookOutputs,
	ExampleEvent,
} from './webhooks/types';
import { ExampleEventSchema } from './webhooks/types';
import { Example } from './endpoints';
import { MuralSchema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { errorHandlers } from './error-handlers';
import { matchMuralTenantWebhook } from './webhooks/tenant-matcher';
import { resolveMuralOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';

export type MuralPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalMuralPlugin['hooks'];
	webhookHooks?: InternalMuralPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof muralEndpointsNested>;
};

export type MuralContext = CorsairPluginContext<
	typeof MuralSchema,
	MuralPluginOptions
>;

export type MuralKeyBuilderContext = KeyBuilderContext<MuralPluginOptions>;

export type MuralBoundEndpoints = BindEndpoints<typeof muralEndpointsNested>;

type MuralEndpoint<
	K extends keyof MuralEndpointOutputs,
> = CorsairEndpoint<
	MuralContext,
	MuralEndpointInputs[K],
	MuralEndpointOutputs[K]
>;

export type MuralEndpoints = {
	exampleGet: MuralEndpoint<'exampleGet'>;
};

type MuralWebhook<
	K extends keyof MuralWebhookOutputs,
	TEvent,
> = CorsairWebhook<MuralContext, TEvent, MuralWebhookOutputs[K]>;

export type MuralWebhooks = {
	example: MuralWebhook<'example', ExampleEvent>;
};

export type MuralBoundWebhooks = BindWebhooks<MuralWebhooks>;

const muralEndpointsNested = {
	example: {
		get: Example.get,
	},
} as const;

const muralWebhooksNested = {
	example: {
		example: ExampleWebhooks.example,
	},
} as const;

export const muralEndpointSchemas = {
	'example.get': {
		input: MuralEndpointInputSchemas.exampleGet,
		output: MuralEndpointOutputSchemas.exampleGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof muralEndpointsNested>;

const muralWebhookSchemas = {
	'example.example': {
		description: 'An example webhook event',
		payload: ExampleEventSchema,
		response: ExampleEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof muralWebhooksNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const muralEndpointMeta = {
	'example.get': {
		riskLevel: 'read',
		description: 'Get an example resource by ID',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof muralEndpointsNested>;

export const muralAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	oauth_2: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseMuralPlugin<T extends MuralPluginOptions> = CorsairPlugin<
	'mural',
	typeof MuralSchema,
	typeof muralEndpointsNested,
	typeof muralWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalMuralPlugin = BaseMuralPlugin<MuralPluginOptions>;

export type ExternalMuralPlugin<T extends MuralPluginOptions> =
	BaseMuralPlugin<T>;

export function mural<const T extends MuralPluginOptions>(
	incomingOptions: MuralPluginOptions & T = {} as MuralPluginOptions & T,
): ExternalMuralPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'mural',
		authConfig: muralAuthConfig,
		schema: MuralSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: muralEndpointsNested,
		webhooks: muralWebhooksNested,
		endpointMeta: muralEndpointMeta,
		endpointSchemas: muralEndpointSchemas,
		webhookSchemas: muralWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			// TODO: Update to match your webhook signature headers
			return 'x-mural-signature' in headers;
		},
		pluginTenantWebhookMatcher: matchMuralTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveMuralOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: MuralKeyBuilderContext, source) => {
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
	} satisfies InternalMuralPlugin;
}

export type {
	ExampleEvent,
	MuralWebhookOutputs,
} from './webhooks/types';

export type {
	MuralEndpointInputs,
	MuralEndpointOutputs,
	ExampleGetInput,
	ExampleGetResponse,
} from './endpoints/types';
