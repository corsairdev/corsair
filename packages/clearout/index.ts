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
	clearoutEndpointSchemas,
	clearoutEndpointsNested,
	clearoutEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	ClearoutEndpointInputs,
	ClearoutEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ClearoutSchema } from './schema';
import {
	clearoutWebhookSchemas,
	clearoutWebhooksNested,
	matchClearoutTenantWebhook,
	matchClearoutWebhook,
	protectClearoutWebhookHooks,
} from './webhooks';

export type ClearoutPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API token from Developer > API in Clearout. */
	key?: string;
	/**
	 * Account’s Clearout HTTPS API origin. The option covers the default tenant.
	 */
	baseUrl?: string;
	hooks?: InternalClearoutPlugin['hooks'];
	webhookHooks?: InternalClearoutPlugin['webhookHooks'];
	/** Account-level Clearout signing token for the default tenant. */
	webhookSecret?: string;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof clearoutEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const clearoutAuthConfig = {
	api_key: { account: ['api_base', 'webhook_routing_id'] },
} as const satisfies PluginAuthConfig;

export type ClearoutContext = CorsairPluginContext<
	typeof ClearoutSchema,
	ClearoutPluginOptions,
	undefined,
	typeof clearoutAuthConfig
>;

export type ClearoutKeyBuilderContext = KeyBuilderContext<
	ClearoutPluginOptions,
	typeof clearoutAuthConfig
>;

export type ClearoutBoundEndpoints = BindEndpoints<
	typeof clearoutEndpointsNested
>;

export type ClearoutEndpoints = {
	[Id in keyof ClearoutEndpointOutputs]: CorsairEndpoint<
		ClearoutContext,
		ClearoutEndpointInputs[Id],
		ClearoutEndpointOutputs[Id]
	>;
};

export { clearoutEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const clearoutEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof clearoutEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseClearoutPlugin<T extends ClearoutPluginOptions> = CorsairPlugin<
	'clearout',
	typeof ClearoutSchema,
	typeof clearoutEndpointsNested,
	typeof clearoutWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof clearoutAuthConfig
>;

export type InternalClearoutPlugin = BaseClearoutPlugin<ClearoutPluginOptions>;

export type ExternalClearoutPlugin<T extends ClearoutPluginOptions> =
	BaseClearoutPlugin<T>;

export function clearout<const T extends ClearoutPluginOptions>(
	// Safe: every ClearoutPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ClearoutPluginOptions & T = {} as ClearoutPluginOptions & T,
): ExternalClearoutPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'clearout',
		schema: ClearoutSchema,
		options: options,
		hooks: options.hooks,
		endpoints: clearoutEndpointsNested,
		webhooks: clearoutWebhooksNested,
		webhookHooks: protectClearoutWebhookHooks(options.webhookHooks),
		webhookSchemas: clearoutWebhookSchemas,
		authConfig: clearoutAuthConfig,
		endpointMeta: clearoutEndpointMeta,
		endpointSchemas: clearoutEndpointSchemas,
		pluginWebhookMatcher: matchClearoutWebhook,
		pluginTenantWebhookMatcher: matchClearoutTenantWebhook,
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
		keyBuilder: async (ctx: ClearoutKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					local?.webhookSecret ??
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ??
					''
				);
			}
			if (ctx.meteredOperationId === 'companies.suggestDomains') return '';
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('clearout', 'api_key');
			return storedKey;
		},
	} satisfies InternalClearoutPlugin;
}

export {
	CLEAROUT_OPERATION_IDS,
	createClearoutOperation,
	getClearoutInputSchema,
	getClearoutOutputSchema,
} from './endpoints';
export type {
	ClearoutEndpointInputs,
	ClearoutEndpointOutputs,
	ClearoutJsonValue,
	ClearoutOperationId,
} from './endpoints/types';
export {
	ClearoutEndpointInputSchemas,
	ClearoutEndpointOutputSchemas,
} from './endpoints/types';
