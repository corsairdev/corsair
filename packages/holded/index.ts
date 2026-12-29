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
	holdedEndpointMeta as generatedEndpointMeta,
	holdedEndpointSchemas,
	holdedEndpointsNested,
} from './endpoints/catalog';
import type {
	HoldedEndpointInputs,
	HoldedEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HoldedSchema } from './schema';
import {
	holdedTenantMatch,
	holdedWebhookMatcher,
	holdedWebhookSchemas,
	holdedWebhooks,
} from './webhooks';

export type HoldedPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Scoped Holded API v2 key. */
	key?: string;
	/** Signing secret for the default Holded tenant. */
	webhookSecret?: string;
	/** Holded account identifier for the default tenant's signed webhook delivery. */
	webhookAccountId?: string;
	webhookHooks?: InternalHoldedPlugin['webhookHooks'];
	hooks?: InternalHoldedPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof holdedEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const holdedAuthConfig = {
	api_key: { account: ['webhook_signature', 'webhook_account_id'] },
} as const satisfies PluginAuthConfig;

export type HoldedContext = CorsairPluginContext<
	typeof HoldedSchema,
	HoldedPluginOptions,
	undefined,
	typeof holdedAuthConfig
>;

export type HoldedKeyBuilderContext = KeyBuilderContext<
	HoldedPluginOptions,
	typeof holdedAuthConfig
>;

export type HoldedBoundEndpoints = BindEndpoints<typeof holdedEndpointsNested>;

export type HoldedEndpoints = {
	[Id in keyof HoldedEndpointOutputs]: CorsairEndpoint<
		HoldedContext,
		HoldedEndpointInputs[Id],
		HoldedEndpointOutputs[Id]
	>;
};

export { holdedEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const holdedEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof holdedEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseHoldedPlugin<T extends HoldedPluginOptions> = CorsairPlugin<
	'holded',
	typeof HoldedSchema,
	typeof holdedEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof holdedAuthConfig
>;

export type InternalHoldedPlugin = BaseHoldedPlugin<HoldedPluginOptions>;

export type ExternalHoldedPlugin<T extends HoldedPluginOptions> =
	BaseHoldedPlugin<T>;

export function holded<const T extends HoldedPluginOptions>(
	// Safe: every HoldedPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HoldedPluginOptions & T = {} as HoldedPluginOptions & T,
): ExternalHoldedPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'holded',
		schema: HoldedSchema,
		options: options,
		hooks: options.hooks,
		endpoints: holdedEndpointsNested,
		webhooks: holdedWebhooks,
		webhookSchemas: holdedWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: holdedAuthConfig,
		endpointMeta: holdedEndpointMeta,
		endpointSchemas: holdedEndpointSchemas,
		pluginWebhookMatcher: holdedWebhookMatcher,
		pluginTenantWebhookMatcher: holdedTenantMatch,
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
		keyBuilder: async (ctx: HoldedKeyBuilderContext, source) => {
			const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature?.(),
				);
				return (
					secret || (defaultTenant ? options.webhookSecret : undefined) || ''
				);
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key = storedKey || (defaultTenant ? options.key : undefined);
			if (!key) throw new AuthMissingError('holded', 'api_key');
			return key;
		},
	} satisfies InternalHoldedPlugin;
}

export {
	createHoldedOperation,
	getHoldedInputSchema,
	getHoldedOutputSchema,
	HOLDED_OPERATION_IDS,
} from './endpoints';
export type {
	HoldedEndpointInputs,
	HoldedEndpointOutputs,
	HoldedJsonValue,
	HoldedOperationId,
} from './endpoints/types';
export {
	HoldedEndpointInputSchemas,
	HoldedEndpointOutputSchemas,
} from './endpoints/types';
