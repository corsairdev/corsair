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
import { createHeaderBuilder, requireCredentials } from './auth';
import { tryGetStoredKey } from './client';
import {
	predictleadsEndpointMeta as generatedEndpointMeta,
	predictleadsEndpointSchemas,
	predictleadsEndpointsNested,
} from './endpoints/catalog';
import type {
	PredictleadsEndpointInputs,
	PredictleadsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PredictleadsSchema } from './schema';
import {
	matchPredictleadsTenantWebhook,
	matchPredictleadsWebhook,
	predictleadsWebhookSchemas,
	predictleadsWebhooksNested,
} from './webhooks';

export type PredictleadsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key from the PredictLeads subscription page. */
	key?: string;
	/** API token paired with the key. */
	apiToken?: string;
	/** Defaults to direct authentication using both provider headers. */
	authMode?: 'headers' | 'client_credentials';
	/**
	 * Override the PredictLeads API base URL, for example to use a proxy.
	 */
	baseUrl?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalPredictleadsPlugin['hooks'];
	webhookHooks?: InternalPredictleadsPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof predictleadsEndpointsNested>;
};

/** Each connected account has an API key and its corresponding token. */
export const predictleadsAuthConfig = {
	api_key: { account: ['api_token', 'auth_mode'] },
} as const satisfies PluginAuthConfig;

export type PredictleadsContext = CorsairPluginContext<
	typeof PredictleadsSchema,
	PredictleadsPluginOptions,
	undefined,
	typeof predictleadsAuthConfig
>;

export type PredictleadsKeyBuilderContext = KeyBuilderContext<
	PredictleadsPluginOptions,
	typeof predictleadsAuthConfig
>;

export type PredictleadsBoundEndpoints = BindEndpoints<
	typeof predictleadsEndpointsNested
>;

export type PredictleadsEndpoints = {
	[Id in keyof PredictleadsEndpointOutputs]: CorsairEndpoint<
		PredictleadsContext,
		PredictleadsEndpointInputs[Id],
		PredictleadsEndpointOutputs[Id]
	>;
};

export { predictleadsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const predictleadsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof predictleadsEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePredictleadsPlugin<T extends PredictleadsPluginOptions> =
	CorsairPlugin<
		'predictleads',
		typeof PredictleadsSchema,
		typeof predictleadsEndpointsNested,
		typeof predictleadsWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof predictleadsAuthConfig
	>;

export type InternalPredictleadsPlugin =
	BasePredictleadsPlugin<PredictleadsPluginOptions>;

export type ExternalPredictleadsPlugin<T extends PredictleadsPluginOptions> =
	BasePredictleadsPlugin<T>;

export function predictleads<const T extends PredictleadsPluginOptions>(
	// Safe: every PredictleadsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PredictleadsPluginOptions &
		T = {} as PredictleadsPluginOptions & T,
): ExternalPredictleadsPlugin<T> {
	const buildHeaders = createHeaderBuilder();
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'predictleads',
		schema: PredictleadsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: predictleadsEndpointsNested,
		webhooks: predictleadsWebhooksNested,
		webhookSchemas: predictleadsWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: predictleadsAuthConfig,
		endpointMeta: predictleadsEndpointMeta,
		endpointSchemas: predictleadsEndpointSchemas,
		pluginWebhookMatcher: matchPredictleadsWebhook,
		pluginTenantWebhookMatcher: matchPredictleadsTenantWebhook,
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
		keyBuilder: async (ctx: PredictleadsKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				if (local?.webhookSecret) return local.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('predictleads', 'webhook_signature');
				}
				return secret;
			}
			const [key, token, authMode] = await Promise.all([
				local?.key ?? tryGetStoredKey(() => ctx.keys?.get_api_key()),
				local?.apiToken ?? tryGetStoredKey(() => ctx.keys?.get_api_token?.()),
				local?.authMode ?? tryGetStoredKey(() => ctx.keys?.get_auth_mode?.()),
			]);
			const credentials = requireCredentials(key, token);
			return buildHeaders(
				credentials.key,
				credentials.token,
				authMode === 'client_credentials',
			);
		},
	} satisfies InternalPredictleadsPlugin;
}

export {
	createPredictleadsOperation,
	getPredictleadsInputSchema,
	getPredictleadsOutputSchema,
	PREDICTLEADS_OPERATION_IDS,
} from './endpoints';
export type {
	PredictleadsEndpointInputs,
	PredictleadsEndpointOutputs,
	PredictleadsJsonValue,
	PredictleadsOperationId,
} from './endpoints/types';
export {
	PredictleadsEndpointInputSchemas,
	PredictleadsEndpointOutputSchemas,
} from './endpoints/types';
export type { PredictleadsWebhookPayload } from './webhooks';
