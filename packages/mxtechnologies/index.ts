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
import type { MXTechnologiesEndpointInputs, MXTechnologiesEndpointOutputs } from './endpoints/types';
import { MXTechnologiesEndpointInputSchemas, MXTechnologiesEndpointOutputSchemas } from './endpoints/types';
import type {
	MXTechnologiesWebhookOutputs,
	ExampleEvent,
} from './webhooks/types';
import { ExampleEventSchema } from './webhooks/types';
import { Example } from './endpoints';
import { MXTechnologiesSchema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { errorHandlers } from './error-handlers';
import { matchMXTechnologiesTenantWebhook } from './webhooks/tenant-matcher';
import { resolveMXTechnologiesOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';

export type MXTechnologiesPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalMXTechnologiesPlugin['hooks'];
	webhookHooks?: InternalMXTechnologiesPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mXTechnologiesEndpointsNested>;
};

export type MXTechnologiesContext = CorsairPluginContext<
	typeof MXTechnologiesSchema,
	MXTechnologiesPluginOptions
>;

export type MXTechnologiesKeyBuilderContext = KeyBuilderContext<MXTechnologiesPluginOptions>;

export type MXTechnologiesBoundEndpoints = BindEndpoints<typeof mXTechnologiesEndpointsNested>;

type MXTechnologiesEndpoint<
	K extends keyof MXTechnologiesEndpointOutputs,
> = CorsairEndpoint<
	MXTechnologiesContext,
	MXTechnologiesEndpointInputs[K],
	MXTechnologiesEndpointOutputs[K]
>;

export type MXTechnologiesEndpoints = {
	exampleGet: MXTechnologiesEndpoint<'exampleGet'>;
};

type MXTechnologiesWebhook<
	K extends keyof MXTechnologiesWebhookOutputs,
	TEvent,
> = CorsairWebhook<MXTechnologiesContext, TEvent, MXTechnologiesWebhookOutputs[K]>;

export type MXTechnologiesWebhooks = {
	example: MXTechnologiesWebhook<'example', ExampleEvent>;
};

export type MXTechnologiesBoundWebhooks = BindWebhooks<MXTechnologiesWebhooks>;

const mXTechnologiesEndpointsNested = {
	example: {
		get: Example.get,
	},
} as const;

const mXTechnologiesWebhooksNested = {
	example: {
		example: ExampleWebhooks.example,
	},
} as const;

export const mXTechnologiesEndpointSchemas = {
	'example.get': {
		input: MXTechnologiesEndpointInputSchemas.exampleGet,
		output: MXTechnologiesEndpointOutputSchemas.exampleGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof mXTechnologiesEndpointsNested>;

const mXTechnologiesWebhookSchemas = {
	'example.example': {
		description: 'An example webhook event',
		payload: ExampleEventSchema,
		response: ExampleEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof mXTechnologiesWebhooksNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const mXTechnologiesEndpointMeta = {
	'example.get': {
		riskLevel: 'read',
		description: 'Get an example resource by ID',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof mXTechnologiesEndpointsNested>;

export const mXTechnologiesAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	oauth_2: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseMXTechnologiesPlugin<T extends MXTechnologiesPluginOptions> = CorsairPlugin<
	'mxtechnologies',
	typeof MXTechnologiesSchema,
	typeof mXTechnologiesEndpointsNested,
	typeof mXTechnologiesWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalMXTechnologiesPlugin = BaseMXTechnologiesPlugin<MXTechnologiesPluginOptions>;

export type ExternalMXTechnologiesPlugin<T extends MXTechnologiesPluginOptions> =
	BaseMXTechnologiesPlugin<T>;

export function mxtechnologies<const T extends MXTechnologiesPluginOptions>(
	incomingOptions: MXTechnologiesPluginOptions & T = {} as MXTechnologiesPluginOptions & T,
): ExternalMXTechnologiesPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'mxtechnologies',
		authConfig: mXTechnologiesAuthConfig,
		schema: MXTechnologiesSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: mXTechnologiesEndpointsNested,
		webhooks: mXTechnologiesWebhooksNested,
		endpointMeta: mXTechnologiesEndpointMeta,
		endpointSchemas: mXTechnologiesEndpointSchemas,
		webhookSchemas: mXTechnologiesWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			// TODO: Update to match your webhook signature headers
			return 'x-mxtechnologies-signature' in headers;
		},
		pluginTenantWebhookMatcher: matchMXTechnologiesTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveMXTechnologiesOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: MXTechnologiesKeyBuilderContext, source) => {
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
	} satisfies InternalMXTechnologiesPlugin;
}

export type {
	ExampleEvent,
	MXTechnologiesWebhookOutputs,
} from './webhooks/types';

export type {
	MXTechnologiesEndpointInputs,
	MXTechnologiesEndpointOutputs,
	ExampleGetInput,
	ExampleGetResponse,
} from './endpoints/types';
