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
import type { NusiiProposalsEndpointInputs, NusiiProposalsEndpointOutputs } from './endpoints/types';
import { NusiiProposalsEndpointInputSchemas, NusiiProposalsEndpointOutputSchemas } from './endpoints/types';
import type {
	NusiiProposalsWebhookOutputs,
	ExampleEvent,
} from './webhooks/types';
import { ExampleEventSchema } from './webhooks/types';
import { Example } from './endpoints';
import { NusiiProposalsSchema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { errorHandlers } from './error-handlers';
import { matchNusiiProposalsTenantWebhook } from './webhooks/tenant-matcher';
import { resolveNusiiProposalsOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';

export type NusiiProposalsPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalNusiiProposalsPlugin['hooks'];
	webhookHooks?: InternalNusiiProposalsPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof nusiiProposalsEndpointsNested>;
};

export type NusiiProposalsContext = CorsairPluginContext<
	typeof NusiiProposalsSchema,
	NusiiProposalsPluginOptions
>;

export type NusiiProposalsKeyBuilderContext = KeyBuilderContext<NusiiProposalsPluginOptions>;

export type NusiiProposalsBoundEndpoints = BindEndpoints<typeof nusiiProposalsEndpointsNested>;

type NusiiProposalsEndpoint<
	K extends keyof NusiiProposalsEndpointOutputs,
> = CorsairEndpoint<
	NusiiProposalsContext,
	NusiiProposalsEndpointInputs[K],
	NusiiProposalsEndpointOutputs[K]
>;

export type NusiiProposalsEndpoints = {
	exampleGet: NusiiProposalsEndpoint<'exampleGet'>;
};

type NusiiProposalsWebhook<
	K extends keyof NusiiProposalsWebhookOutputs,
	TEvent,
> = CorsairWebhook<NusiiProposalsContext, TEvent, NusiiProposalsWebhookOutputs[K]>;

export type NusiiProposalsWebhooks = {
	example: NusiiProposalsWebhook<'example', ExampleEvent>;
};

export type NusiiProposalsBoundWebhooks = BindWebhooks<NusiiProposalsWebhooks>;

const nusiiProposalsEndpointsNested = {
	example: {
		get: Example.get,
	},
} as const;

const nusiiProposalsWebhooksNested = {
	example: {
		example: ExampleWebhooks.example,
	},
} as const;

export const nusiiProposalsEndpointSchemas = {
	'example.get': {
		input: NusiiProposalsEndpointInputSchemas.exampleGet,
		output: NusiiProposalsEndpointOutputSchemas.exampleGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof nusiiProposalsEndpointsNested>;

const nusiiProposalsWebhookSchemas = {
	'example.example': {
		description: 'An example webhook event',
		payload: ExampleEventSchema,
		response: ExampleEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof nusiiProposalsWebhooksNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const nusiiProposalsEndpointMeta = {
	'example.get': {
		riskLevel: 'read',
		description: 'Get an example resource by ID',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof nusiiProposalsEndpointsNested>;

export const nusiiProposalsAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	oauth_2: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseNusiiProposalsPlugin<T extends NusiiProposalsPluginOptions> = CorsairPlugin<
	'nusiiproposals',
	typeof NusiiProposalsSchema,
	typeof nusiiProposalsEndpointsNested,
	typeof nusiiProposalsWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalNusiiProposalsPlugin = BaseNusiiProposalsPlugin<NusiiProposalsPluginOptions>;

export type ExternalNusiiProposalsPlugin<T extends NusiiProposalsPluginOptions> =
	BaseNusiiProposalsPlugin<T>;

export function nusiiproposals<const T extends NusiiProposalsPluginOptions>(
	incomingOptions: NusiiProposalsPluginOptions & T = {} as NusiiProposalsPluginOptions & T,
): ExternalNusiiProposalsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'nusiiproposals',
		authConfig: nusiiProposalsAuthConfig,
		schema: NusiiProposalsSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: nusiiProposalsEndpointsNested,
		webhooks: nusiiProposalsWebhooksNested,
		endpointMeta: nusiiProposalsEndpointMeta,
		endpointSchemas: nusiiProposalsEndpointSchemas,
		webhookSchemas: nusiiProposalsWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			// TODO: Update to match your webhook signature headers
			return 'x-nusiiproposals-signature' in headers;
		},
		pluginTenantWebhookMatcher: matchNusiiProposalsTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveNusiiProposalsOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: NusiiProposalsKeyBuilderContext, source) => {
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
	} satisfies InternalNusiiProposalsPlugin;
}

export type {
	ExampleEvent,
	NusiiProposalsWebhookOutputs,
} from './webhooks/types';

export type {
	NusiiProposalsEndpointInputs,
	NusiiProposalsEndpointOutputs,
	ExampleGetInput,
	ExampleGetResponse,
} from './endpoints/types';
