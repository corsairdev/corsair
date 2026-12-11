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
import type { SmartsheetRegion } from './client';
import { tryGetStoredKey } from './client';
import {
	smartsheetEndpointMeta as generatedEndpointMeta,
	smartsheetEndpointSchemas,
	smartsheetEndpointsNested,
} from './endpoints/catalog';
import type {
	SmartsheetEndpointInputs,
	SmartsheetEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SmartsheetSchema } from './schema';
import {
	matchSmartsheetTenantWebhook,
	matchSmartsheetWebhook,
	smartsheetWebhookSchemas,
	smartsheetWebhooksNested,
} from './webhooks';

export type SmartsheetPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Smartsheet API access token (Account > Personal settings > API Access) or an OAuth access token. */
	key?: string;
	/**
	 * Smartsheet region of the default tenant's account: `us` (api.smartsheet.com,
	 * the default), `eu` or `au`. Other tenants use the `region` stored on their
	 * account.
	 */
	region?: SmartsheetRegion;
	/**
	 * A webhook `sharedSecret` for the default tenant (from `webhooks.create`);
	 * other tenants use the `webhook_signature` stored on their account. Optional:
	 * a callback this secret doesn't verify is checked against the secret of the
	 * webhook it names, read with the account's token.
	 */
	webhookSecret?: string;
	webhookHooks?: InternalSmartsheetPlugin['webhookHooks'];
	hooks?: InternalSmartsheetPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof smartsheetEndpointsNested>;
};

/**
 * One access token per connected account, sent as a Bearer token, with the
 * account's Smartsheet region beside it. `webhook_id` routes a delivery whose
 * URL names no tenant to the account that owns that webhook.
 */
export const smartsheetAuthConfig = {
	api_key: { account: ['region', 'webhook_id'] as const },
} as const satisfies PluginAuthConfig;

export type SmartsheetContext = CorsairPluginContext<
	typeof SmartsheetSchema,
	SmartsheetPluginOptions,
	undefined,
	typeof smartsheetAuthConfig
>;

export type SmartsheetKeyBuilderContext = KeyBuilderContext<
	SmartsheetPluginOptions,
	typeof smartsheetAuthConfig
>;

export type SmartsheetBoundEndpoints = BindEndpoints<
	typeof smartsheetEndpointsNested
>;

export type SmartsheetEndpoints = {
	[Id in keyof SmartsheetEndpointOutputs]: CorsairEndpoint<
		SmartsheetContext,
		SmartsheetEndpointInputs[Id],
		SmartsheetEndpointOutputs[Id]
	>;
};

export { smartsheetEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const smartsheetEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof smartsheetEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSmartsheetPlugin<T extends SmartsheetPluginOptions> =
	CorsairPlugin<
		'smartsheet',
		typeof SmartsheetSchema,
		typeof smartsheetEndpointsNested,
		typeof smartsheetWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof smartsheetAuthConfig
	>;

export type InternalSmartsheetPlugin =
	BaseSmartsheetPlugin<SmartsheetPluginOptions>;

export type ExternalSmartsheetPlugin<T extends SmartsheetPluginOptions> =
	BaseSmartsheetPlugin<T>;

export function smartsheet<const T extends SmartsheetPluginOptions>(
	// Safe: every SmartsheetPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SmartsheetPluginOptions & T = {} as SmartsheetPluginOptions &
		T,
): ExternalSmartsheetPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'smartsheet',
		schema: SmartsheetSchema,
		options: options,
		hooks: options.hooks,
		endpoints: smartsheetEndpointsNested,
		webhooks: smartsheetWebhooksNested,
		webhookSchemas: smartsheetWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: smartsheetAuthConfig,
		endpointMeta: smartsheetEndpointMeta,
		endpointSchemas: smartsheetEndpointSchemas,
		pluginWebhookMatcher: matchSmartsheetWebhook,
		pluginTenantWebhookMatcher: matchSmartsheetTenantWebhook,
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
		keyBuilder: async (ctx: SmartsheetKeyBuilderContext, source) => {
			// Plugin options belong to the default tenant only; every other
			// tenant uses what is stored on its own account.
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					local?.webhookSecret ??
					(await tryGetStoredKey(
						() =>
							ctx.keys?.get_webhook_signature() ?? Promise.resolve(undefined),
					)) ??
					''
				);
			}
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('smartsheet', 'api_key');
			return storedKey;
		},
	} satisfies InternalSmartsheetPlugin;
}

export {
	createSmartsheetOperation,
	getSmartsheetInputSchema,
	getSmartsheetOutputSchema,
	SMARTSHEET_OPERATION_IDS,
} from './endpoints';
export type {
	SmartsheetEndpointInputs,
	SmartsheetEndpointOutputs,
	SmartsheetJsonValue,
	SmartsheetOperationId,
} from './endpoints/types';
export {
	SmartsheetEndpointInputSchemas,
	SmartsheetEndpointOutputSchemas,
} from './endpoints/types';
