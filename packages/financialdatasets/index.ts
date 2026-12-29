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
	financialdatasetsEndpointSchemas,
	financialdatasetsEndpointsNested,
	financialdatasetsEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FinancialDatasetsEndpointInputs,
	FinancialDatasetsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FinancialDatasetsSchema } from './schema';
import {
	financialDatasetsWebhookSchemas,
	financialDatasetsWebhooksNested,
	matchFinancialDatasetsTenantWebhook,
	matchFinancialDatasetsWebhook,
} from './webhooks';

export type FinancialDatasetsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key from the Financial Datasets dashboard. */
	key?: string;
	/**
	 * Override the Financial Datasets API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalFinancialDatasetsPlugin['hooks'];
	webhookHooks?: InternalFinancialDatasetsPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<
		typeof financialdatasetsEndpointsNested
	>;
};

/** One API key per connected account, sent in the `X-API-KEY` header. */
export const financialdatasetsAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type FinancialDatasetsContext = CorsairPluginContext<
	typeof FinancialDatasetsSchema,
	FinancialDatasetsPluginOptions,
	undefined,
	typeof financialdatasetsAuthConfig
>;

export type FinancialDatasetsKeyBuilderContext = KeyBuilderContext<
	FinancialDatasetsPluginOptions,
	typeof financialdatasetsAuthConfig
>;

export type FinancialDatasetsBoundEndpoints = BindEndpoints<
	typeof financialdatasetsEndpointsNested
>;

export type FinancialDatasetsEndpoints = {
	[Id in keyof FinancialDatasetsEndpointOutputs]: CorsairEndpoint<
		FinancialDatasetsContext,
		FinancialDatasetsEndpointInputs[Id],
		FinancialDatasetsEndpointOutputs[Id]
	>;
};

export { financialdatasetsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const financialdatasetsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof financialdatasetsEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFinancialDatasetsPlugin<
	T extends FinancialDatasetsPluginOptions,
> = CorsairPlugin<
	'financialdatasets',
	typeof FinancialDatasetsSchema,
	typeof financialdatasetsEndpointsNested,
	typeof financialDatasetsWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof financialdatasetsAuthConfig
>;

export type InternalFinancialDatasetsPlugin =
	BaseFinancialDatasetsPlugin<FinancialDatasetsPluginOptions>;

export type ExternalFinancialDatasetsPlugin<
	T extends FinancialDatasetsPluginOptions,
> = BaseFinancialDatasetsPlugin<T>;

export function financialdatasets<
	const T extends FinancialDatasetsPluginOptions,
>(
	// Safe: every FinancialDatasetsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FinancialDatasetsPluginOptions &
		T = {} as FinancialDatasetsPluginOptions & T,
): ExternalFinancialDatasetsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'financialdatasets',
		schema: FinancialDatasetsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: financialdatasetsEndpointsNested,
		webhooks: financialDatasetsWebhooksNested,
		webhookSchemas: financialDatasetsWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: financialdatasetsAuthConfig,
		endpointMeta: financialdatasetsEndpointMeta,
		endpointSchemas: financialdatasetsEndpointSchemas,
		pluginWebhookMatcher: matchFinancialDatasetsWebhook,
		pluginTenantWebhookMatcher: matchFinancialDatasetsTenantWebhook,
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
		keyBuilder: async (ctx: FinancialDatasetsKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				if (local?.webhookSecret) return local.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('financialdatasets', 'webhook_signature');
				}
				return secret;
			}
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey)
				throw new AuthMissingError('financialdatasets', 'api_key');
			return storedKey;
		},
	} satisfies InternalFinancialDatasetsPlugin;
}

export {
	createFinancialDatasetsOperation,
	FINANCIALDATASETS_OPERATION_IDS,
	getFinancialDatasetsInputSchema,
	getFinancialDatasetsOutputSchema,
} from './endpoints';
export type {
	FinancialDatasetsEndpointInputs,
	FinancialDatasetsEndpointOutputs,
	FinancialDatasetsJsonValue,
	FinancialDatasetsOperationId,
} from './endpoints/types';
export {
	FinancialDatasetsEndpointInputSchemas,
	FinancialDatasetsEndpointOutputSchemas,
} from './endpoints/types';
export type { FinancialDatasetsWebhookEvent } from './webhooks';
