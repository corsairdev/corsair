import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';
import {
	finlightEndpointSchemas,
	finlightEndpointsNested,
	finlightEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FinlightEndpointInputs,
	FinlightEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FinlightSchema } from './schema';
import {
	authorizeFinlightWebhook,
	finlightTenantMatcher,
	finlightWebhookMatcher,
	finlightWebhookSchemas,
	finlightWebhooks,
} from './webhooks';

export type FinlightPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Finlight API key from the dashboard. */
	key?: string;
	/** Signing secrets indexed by subscription ID, for the default tenant. */
	webhookSubscriptions?: Record<string, string>;
	webhookHooks?: InternalFinlightPlugin['webhookHooks'];
	hooks?: InternalFinlightPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof finlightEndpointsNested>;
};

/** One API key per connected account, sent in the `X-API-KEY` header. */
export const finlightAuthConfig = {
	api_key: { account: ['webhook_subscription_id', 'webhook_subscriptions'] },
} as const satisfies PluginAuthConfig;

export type FinlightContext = CorsairPluginContext<
	typeof FinlightSchema,
	FinlightPluginOptions,
	undefined,
	typeof finlightAuthConfig
>;

export type FinlightKeyBuilderContext = KeyBuilderContext<
	FinlightPluginOptions,
	typeof finlightAuthConfig
>;

export type FinlightBoundEndpoints = BindEndpoints<
	typeof finlightEndpointsNested
>;

export type FinlightEndpoints = {
	[Id in keyof FinlightEndpointOutputs]: CorsairEndpoint<
		FinlightContext,
		FinlightEndpointInputs[Id],
		FinlightEndpointOutputs[Id]
	>;
};

export { finlightEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const finlightEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof finlightEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFinlightPlugin<T extends FinlightPluginOptions> = CorsairPlugin<
	'finlight',
	typeof FinlightSchema,
	typeof finlightEndpointsNested,
	typeof finlightWebhooks,
	T,
	typeof defaultAuthType,
	typeof finlightAuthConfig
>;

export type InternalFinlightPlugin = BaseFinlightPlugin<FinlightPluginOptions>;

export type ExternalFinlightPlugin<T extends FinlightPluginOptions> =
	BaseFinlightPlugin<T>;

type ArticleHooks = NonNullable<
	NonNullable<InternalFinlightPlugin['webhookHooks']>['articles']
>;
function authenticatedHooks(hooks: InternalFinlightPlugin['webhookHooks']) {
	if (!hooks?.articles) return hooks;
	const wrap = (hook: ArticleHooks['created']): ArticleHooks['created'] => {
		const before = hook?.before;
		if (!before) return hook;
		return {
			...hook,
			before: async (ctx, args) => {
				if (await authorizeFinlightWebhook(ctx, args)) return before(ctx, args);
				return { ctx, args, continue: true };
			},
		};
	};
	return {
		articles: {
			created: wrap(hooks.articles.created),
			updated: wrap(hooks.articles.updated),
		},
	};
}

export function finlight<const T extends FinlightPluginOptions>(
	// Safe: every FinlightPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FinlightPluginOptions & T = {} as FinlightPluginOptions & T,
): ExternalFinlightPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'finlight',
		schema: FinlightSchema,
		options: options,
		hooks: options.hooks,
		endpoints: finlightEndpointsNested,
		webhooks: finlightWebhooks,
		webhookSchemas: finlightWebhookSchemas,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		authConfig: finlightAuthConfig,
		endpointMeta: finlightEndpointMeta,
		endpointSchemas: finlightEndpointSchemas,
		pluginWebhookMatcher: finlightWebhookMatcher,
		pluginTenantWebhookMatcher: finlightTenantMatcher,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(specificDefaults).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: FinlightKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				stored ?? (ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('finlight', 'api_key');
			return key;
		},
	} satisfies InternalFinlightPlugin;
}

export {
	createFinlightOperation,
	FINLIGHT_OPERATION_IDS,
	getFinlightInputSchema,
	getFinlightOutputSchema,
} from './endpoints';
export type {
	FinlightEndpointInputs,
	FinlightEndpointOutputs,
	FinlightJsonValue,
	FinlightOperationId,
} from './endpoints/types';
export {
	FinlightEndpointInputSchemas,
	FinlightEndpointOutputSchemas,
} from './endpoints/types';
