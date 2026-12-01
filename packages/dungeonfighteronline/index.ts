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
import type { DungeonFighterOnlineEndpointInputs, DungeonFighterOnlineEndpointOutputs } from './endpoints/types';
import { DungeonFighterOnlineEndpointInputSchemas, DungeonFighterOnlineEndpointOutputSchemas } from './endpoints/types';
import type {
	DungeonFighterOnlineWebhookOutputs,
	ExampleEvent,
} from './webhooks/types';
import { ExampleEventSchema } from './webhooks/types';
import { Example } from './endpoints';
import { DungeonFighterOnlineSchema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { errorHandlers } from './error-handlers';
import { matchDungeonFighterOnlineTenantWebhook } from './webhooks/tenant-matcher';
import { resolveDungeonFighterOnlineOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';

export type DungeonFighterOnlinePluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalDungeonFighterOnlinePlugin['hooks'];
	webhookHooks?: InternalDungeonFighterOnlinePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dungeonFighterOnlineEndpointsNested>;
};

export type DungeonFighterOnlineContext = CorsairPluginContext<
	typeof DungeonFighterOnlineSchema,
	DungeonFighterOnlinePluginOptions
>;

export type DungeonFighterOnlineKeyBuilderContext = KeyBuilderContext<DungeonFighterOnlinePluginOptions>;

export type DungeonFighterOnlineBoundEndpoints = BindEndpoints<typeof dungeonFighterOnlineEndpointsNested>;

type DungeonFighterOnlineEndpoint<
	K extends keyof DungeonFighterOnlineEndpointOutputs,
> = CorsairEndpoint<
	DungeonFighterOnlineContext,
	DungeonFighterOnlineEndpointInputs[K],
	DungeonFighterOnlineEndpointOutputs[K]
>;

export type DungeonFighterOnlineEndpoints = {
	exampleGet: DungeonFighterOnlineEndpoint<'exampleGet'>;
};

type DungeonFighterOnlineWebhook<
	K extends keyof DungeonFighterOnlineWebhookOutputs,
	TEvent,
> = CorsairWebhook<DungeonFighterOnlineContext, TEvent, DungeonFighterOnlineWebhookOutputs[K]>;

export type DungeonFighterOnlineWebhooks = {
	example: DungeonFighterOnlineWebhook<'example', ExampleEvent>;
};

export type DungeonFighterOnlineBoundWebhooks = BindWebhooks<DungeonFighterOnlineWebhooks>;

const dungeonFighterOnlineEndpointsNested = {
	example: {
		get: Example.get,
	},
} as const;

const dungeonFighterOnlineWebhooksNested = {
	example: {
		example: ExampleWebhooks.example,
	},
} as const;

export const dungeonFighterOnlineEndpointSchemas = {
	'example.get': {
		input: DungeonFighterOnlineEndpointInputSchemas.exampleGet,
		output: DungeonFighterOnlineEndpointOutputSchemas.exampleGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof dungeonFighterOnlineEndpointsNested>;

const dungeonFighterOnlineWebhookSchemas = {
	'example.example': {
		description: 'An example webhook event',
		payload: ExampleEventSchema,
		response: ExampleEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof dungeonFighterOnlineWebhooksNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const dungeonFighterOnlineEndpointMeta = {
	'example.get': {
		riskLevel: 'read',
		description: 'Get an example resource by ID',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof dungeonFighterOnlineEndpointsNested>;

export const dungeonFighterOnlineAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	oauth_2: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseDungeonFighterOnlinePlugin<T extends DungeonFighterOnlinePluginOptions> = CorsairPlugin<
	'dungeonfighteronline',
	typeof DungeonFighterOnlineSchema,
	typeof dungeonFighterOnlineEndpointsNested,
	typeof dungeonFighterOnlineWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalDungeonFighterOnlinePlugin = BaseDungeonFighterOnlinePlugin<DungeonFighterOnlinePluginOptions>;

export type ExternalDungeonFighterOnlinePlugin<T extends DungeonFighterOnlinePluginOptions> =
	BaseDungeonFighterOnlinePlugin<T>;

export function dungeonfighteronline<const T extends DungeonFighterOnlinePluginOptions>(
	incomingOptions: DungeonFighterOnlinePluginOptions & T = {} as DungeonFighterOnlinePluginOptions & T,
): ExternalDungeonFighterOnlinePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'dungeonfighteronline',
		authConfig: dungeonFighterOnlineAuthConfig,
		schema: DungeonFighterOnlineSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: dungeonFighterOnlineEndpointsNested,
		webhooks: dungeonFighterOnlineWebhooksNested,
		endpointMeta: dungeonFighterOnlineEndpointMeta,
		endpointSchemas: dungeonFighterOnlineEndpointSchemas,
		webhookSchemas: dungeonFighterOnlineWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			// TODO: Update to match your webhook signature headers
			return 'x-dungeonfighteronline-signature' in headers;
		},
		pluginTenantWebhookMatcher: matchDungeonFighterOnlineTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveDungeonFighterOnlineOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: DungeonFighterOnlineKeyBuilderContext, source) => {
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
	} satisfies InternalDungeonFighterOnlinePlugin;
}

export type {
	ExampleEvent,
	DungeonFighterOnlineWebhookOutputs,
} from './webhooks/types';

export type {
	DungeonFighterOnlineEndpointInputs,
	DungeonFighterOnlineEndpointOutputs,
	ExampleGetInput,
	ExampleGetResponse,
} from './endpoints/types';
