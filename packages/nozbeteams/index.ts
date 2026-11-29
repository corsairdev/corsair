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
import type { NozbeTeamsEndpointInputs, NozbeTeamsEndpointOutputs } from './endpoints/types';
import { NozbeTeamsEndpointInputSchemas, NozbeTeamsEndpointOutputSchemas } from './endpoints/types';
import type {
	NozbeTeamsWebhookOutputs,
	ExampleEvent,
} from './webhooks/types';
import { ExampleEventSchema } from './webhooks/types';
import { Example } from './endpoints';
import { NozbeTeamsSchema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { errorHandlers } from './error-handlers';
import { matchNozbeTeamsTenantWebhook } from './webhooks/tenant-matcher';
import { resolveNozbeTeamsOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';

export type NozbeTeamsPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalNozbeTeamsPlugin['hooks'];
	webhookHooks?: InternalNozbeTeamsPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof nozbeTeamsEndpointsNested>;
};

export type NozbeTeamsContext = CorsairPluginContext<
	typeof NozbeTeamsSchema,
	NozbeTeamsPluginOptions
>;

export type NozbeTeamsKeyBuilderContext = KeyBuilderContext<NozbeTeamsPluginOptions>;

export type NozbeTeamsBoundEndpoints = BindEndpoints<typeof nozbeTeamsEndpointsNested>;

type NozbeTeamsEndpoint<
	K extends keyof NozbeTeamsEndpointOutputs,
> = CorsairEndpoint<
	NozbeTeamsContext,
	NozbeTeamsEndpointInputs[K],
	NozbeTeamsEndpointOutputs[K]
>;

export type NozbeTeamsEndpoints = {
	exampleGet: NozbeTeamsEndpoint<'exampleGet'>;
};

type NozbeTeamsWebhook<
	K extends keyof NozbeTeamsWebhookOutputs,
	TEvent,
> = CorsairWebhook<NozbeTeamsContext, TEvent, NozbeTeamsWebhookOutputs[K]>;

export type NozbeTeamsWebhooks = {
	example: NozbeTeamsWebhook<'example', ExampleEvent>;
};

export type NozbeTeamsBoundWebhooks = BindWebhooks<NozbeTeamsWebhooks>;

const nozbeTeamsEndpointsNested = {
	example: {
		get: Example.get,
	},
} as const;

const nozbeTeamsWebhooksNested = {
	example: {
		example: ExampleWebhooks.example,
	},
} as const;

export const nozbeTeamsEndpointSchemas = {
	'example.get': {
		input: NozbeTeamsEndpointInputSchemas.exampleGet,
		output: NozbeTeamsEndpointOutputSchemas.exampleGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof nozbeTeamsEndpointsNested>;

const nozbeTeamsWebhookSchemas = {
	'example.example': {
		description: 'An example webhook event',
		payload: ExampleEventSchema,
		response: ExampleEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof nozbeTeamsWebhooksNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const nozbeTeamsEndpointMeta = {
	'example.get': {
		riskLevel: 'read',
		description: 'Get an example resource by ID',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof nozbeTeamsEndpointsNested>;

export const nozbeTeamsAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	oauth_2: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseNozbeTeamsPlugin<T extends NozbeTeamsPluginOptions> = CorsairPlugin<
	'nozbeteams',
	typeof NozbeTeamsSchema,
	typeof nozbeTeamsEndpointsNested,
	typeof nozbeTeamsWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalNozbeTeamsPlugin = BaseNozbeTeamsPlugin<NozbeTeamsPluginOptions>;

export type ExternalNozbeTeamsPlugin<T extends NozbeTeamsPluginOptions> =
	BaseNozbeTeamsPlugin<T>;

export function nozbeteams<const T extends NozbeTeamsPluginOptions>(
	incomingOptions: NozbeTeamsPluginOptions & T = {} as NozbeTeamsPluginOptions & T,
): ExternalNozbeTeamsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'nozbeteams',
		authConfig: nozbeTeamsAuthConfig,
		schema: NozbeTeamsSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: nozbeTeamsEndpointsNested,
		webhooks: nozbeTeamsWebhooksNested,
		endpointMeta: nozbeTeamsEndpointMeta,
		endpointSchemas: nozbeTeamsEndpointSchemas,
		webhookSchemas: nozbeTeamsWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			// TODO: Update to match your webhook signature headers
			return 'x-nozbeteams-signature' in headers;
		},
		pluginTenantWebhookMatcher: matchNozbeTeamsTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveNozbeTeamsOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: NozbeTeamsKeyBuilderContext, source) => {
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
	} satisfies InternalNozbeTeamsPlugin;
}

export type {
	ExampleEvent,
	NozbeTeamsWebhookOutputs,
} from './webhooks/types';

export type {
	NozbeTeamsEndpointInputs,
	NozbeTeamsEndpointOutputs,
	ExampleGetInput,
	ExampleGetResponse,
} from './endpoints/types';
