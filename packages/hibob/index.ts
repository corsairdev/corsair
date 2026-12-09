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
	hibobEndpointMeta as generatedEndpointMeta,
	hibobEndpointSchemas,
	hibobEndpointsNested,
} from './endpoints/catalog';
import type {
	HiBobEndpointInputs,
	HiBobEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HiBobSchema } from './schema';
import {
	hibobWebhookSchemas,
	hibobWebhooksNested,
	matchHiBobTenant,
	matchHiBobWebhook,
	verify,
} from './webhooks';

export type HiBobPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Bob service user ID and token in id:token form. */
	key?: string;
	/**
	 * Production uses api.hibob.com/v1.
	 */
	baseUrl?: string;
	webhookSecret?: string;
	webhookHooks?: InternalHiBobPlugin['webhookHooks'];
	hooks?: InternalHiBobPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof hibobEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const hibobAuthConfig = {
	api_key: { account: ['api_domain'] },
} as const satisfies PluginAuthConfig;

export type HiBobContext = CorsairPluginContext<
	typeof HiBobSchema,
	HiBobPluginOptions,
	undefined,
	typeof hibobAuthConfig
>;

export type HiBobKeyBuilderContext = KeyBuilderContext<
	HiBobPluginOptions,
	typeof hibobAuthConfig
>;

export type HiBobBoundEndpoints = BindEndpoints<typeof hibobEndpointsNested>;

export type HiBobEndpoints = {
	[Id in keyof HiBobEndpointOutputs]: CorsairEndpoint<
		HiBobContext,
		HiBobEndpointInputs[Id],
		HiBobEndpointOutputs[Id]
	>;
};

export { hibobEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const hibobEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof hibobEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseHiBobPlugin<T extends HiBobPluginOptions> = CorsairPlugin<
	'hibob',
	typeof HiBobSchema,
	typeof hibobEndpointsNested,
	typeof hibobWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof hibobAuthConfig
>;

export type InternalHiBobPlugin = BaseHiBobPlugin<HiBobPluginOptions>;

export type ExternalHiBobPlugin<T extends HiBobPluginOptions> =
	BaseHiBobPlugin<T>;

function authenticatedWebhookHooks(
	hooks: HiBobPluginOptions['webhookHooks'],
): HiBobPluginOptions['webhookHooks'] {
	if (!hooks?.events) return hooks;
	type EventHooks = NonNullable<
		NonNullable<HiBobPluginOptions['webhookHooks']>['events']
	>;
	const events = Object.fromEntries(
		Object.entries(hooks.events).map(([name, event]) => {
			const before = event?.before;
			if (!before) return [name, event];
			const verified: typeof before = (ctx, request) => {
				if (request.hubVerified !== true && !verify(request, ctx.key)) {
					return { ctx, args: request, continue: true as const };
				}
				return before(ctx, request);
			};
			return [name, { ...event, before: verified }];
		}),
	) as EventHooks;
	return { ...hooks, events };
}

export function hibob<const T extends HiBobPluginOptions>(
	// Safe: every HiBobPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HiBobPluginOptions & T = {} as HiBobPluginOptions & T,
): ExternalHiBobPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'hibob',
		schema: HiBobSchema,
		options: options,
		hooks: options.hooks,
		endpoints: hibobEndpointsNested,
		webhooks: hibobWebhooksNested,
		webhookSchemas: hibobWebhookSchemas,
		webhookHooks: authenticatedWebhookHooks(options.webhookHooks),
		authConfig: hibobAuthConfig,
		endpointMeta: hibobEndpointMeta,
		endpointSchemas: hibobEndpointSchemas,
		pluginWebhookMatcher: matchHiBobWebhook,
		pluginTenantWebhookMatcher: matchHiBobTenant,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: HiBobKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook')
				return (
					local?.webhookSecret ??
					(await tryGetStoredKey(
						() =>
							ctx.keys?.get_webhook_signature() ?? Promise.resolve(undefined),
					)) ??
					''
				);
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('hibob', 'api_key');
			return storedKey;
		},
	} satisfies InternalHiBobPlugin;
}

export {
	createHiBobOperation,
	getHiBobInputSchema,
	getHiBobOutputSchema,
	HIBOB_OPERATION_IDS,
} from './endpoints';
export type {
	HiBobEndpointInputs,
	HiBobEndpointOutputs,
	HiBobJsonValue,
	HiBobOperationId,
} from './endpoints/types';
export {
	HiBobEndpointInputSchemas,
	HiBobEndpointOutputSchemas,
} from './endpoints/types';
