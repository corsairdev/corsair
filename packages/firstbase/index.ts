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
	firstbaseEndpointSchemas,
	firstbaseEndpointsNested,
	firstbaseEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FirstbaseEndpointInputs,
	FirstbaseEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FirstbaseSchema } from './schema';
import {
	authorizeFirstbaseWebhook,
	cleanFirstbaseEvent,
	firstbaseTenantMatcher,
	firstbaseWebhookMatcher,
	firstbaseWebhookSchemas,
	firstbaseWebhooks,
} from './webhooks';

export type FirstbasePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Firstbase Public API token from Settings → API Access. */
	key?: string;
	/**
	 * Override the Firstbase API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	webhookSecret?: string;
	webhookClientId?: string;
	webhookHooks?: InternalFirstbasePlugin['webhookHooks'];
	hooks?: InternalFirstbasePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof firstbaseEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const firstbaseAuthConfig = {
	api_key: { account: ['webhook_secret', 'webhook_client_id'] },
} as const satisfies PluginAuthConfig;

export type FirstbaseContext = CorsairPluginContext<
	typeof FirstbaseSchema,
	FirstbasePluginOptions,
	undefined,
	typeof firstbaseAuthConfig
>;

export type FirstbaseKeyBuilderContext = KeyBuilderContext<
	FirstbasePluginOptions,
	typeof firstbaseAuthConfig
>;

export type FirstbaseBoundEndpoints = BindEndpoints<
	typeof firstbaseEndpointsNested
>;

export type FirstbaseEndpoints = {
	[Id in keyof FirstbaseEndpointOutputs]: CorsairEndpoint<
		FirstbaseContext,
		FirstbaseEndpointInputs[Id],
		FirstbaseEndpointOutputs[Id]
	>;
};

export { firstbaseEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const firstbaseEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof firstbaseEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFirstbasePlugin<T extends FirstbasePluginOptions> =
	CorsairPlugin<
		'firstbase',
		typeof FirstbaseSchema,
		typeof firstbaseEndpointsNested,
		typeof firstbaseWebhooks,
		T,
		typeof defaultAuthType,
		typeof firstbaseAuthConfig
	>;

export type InternalFirstbasePlugin =
	BaseFirstbasePlugin<FirstbasePluginOptions>;

export type ExternalFirstbasePlugin<T extends FirstbasePluginOptions> =
	BaseFirstbasePlugin<T>;

function authenticatedHooks(hooks: InternalFirstbasePlugin['webhookHooks']) {
	if (!hooks) return undefined;
	const guard = <T extends { before?: unknown }>(hook: T | undefined) => {
		const before = hook?.before;
		if (typeof before !== 'function') return hook;
		return {
			...hook,
			before: async (
				ctx: FirstbaseContext,
				request: import('corsair/core').WebhookRequest,
			) =>
				(await authorizeFirstbaseWebhook(ctx, request)) &&
				cleanFirstbaseEvent(request)
					? before(ctx, request)
					: { ctx, args: request, continue: true },
		};
	};
	return {
		orders: { changed: guard(hooks.orders?.changed) },
		returns: { changed: guard(hooks.returns?.changed) },
		inventoryOrders: { changed: guard(hooks.inventoryOrders?.changed) },
		delivery: { test: guard(hooks.delivery?.test) },
	} as InternalFirstbasePlugin['webhookHooks'];
}

export function firstbase<const T extends FirstbasePluginOptions>(
	// Safe: every FirstbasePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FirstbasePluginOptions & T = {} as FirstbasePluginOptions &
		T,
): ExternalFirstbasePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'firstbase',
		schema: FirstbaseSchema,
		options: options,
		hooks: options.hooks,
		endpoints: firstbaseEndpointsNested,
		webhooks: firstbaseWebhooks,
		webhookSchemas: firstbaseWebhookSchemas,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		authConfig: firstbaseAuthConfig,
		endpointMeta: firstbaseEndpointMeta,
		endpointSchemas: firstbaseEndpointSchemas,
		pluginWebhookMatcher: firstbaseWebhookMatcher,
		pluginTenantWebhookMatcher: firstbaseTenantMatcher,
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
		keyBuilder: async (ctx: FirstbaseKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				stored ?? (ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('firstbase', 'api_key');
			return key;
		},
	} satisfies InternalFirstbasePlugin;
}

export {
	createFirstbaseOperation,
	FIRSTBASE_OPERATION_IDS,
	getFirstbaseInputSchema,
	getFirstbaseOutputSchema,
} from './endpoints';
export type {
	FirstbaseEndpointInputs,
	FirstbaseEndpointOutputs,
	FirstbaseJsonValue,
	FirstbaseOperationId,
} from './endpoints/types';
export {
	FirstbaseEndpointInputSchemas,
	FirstbaseEndpointOutputSchemas,
} from './endpoints/types';
