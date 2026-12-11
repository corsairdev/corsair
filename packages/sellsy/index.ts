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
import { createTokenProvider } from './auth';
import { tryGetStoredKey } from './client';
import {
	sellsyEndpointMeta as generatedEndpointMeta,
	sellsyEndpointSchemas,
	sellsyEndpointsNested,
} from './endpoints/catalog';
import type {
	SellsyEndpointInputs,
	SellsyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SellsySchema } from './schema';
import {
	matchSellsy,
	matchSellsyTenant,
	sellsyWebhookSchemas,
	sellsyWebhooks,
} from './webhooks';

export type SellsyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create Personal API access in Sellsy’s Developer Portal and select the required scopes. */
	key?: string;
	clientId?: string;
	clientSecret?: string;
	webhookSigningKey?: string;
	webhookCompanyId?: string;
	webhookHooks?: InternalSellsyPlugin['webhookHooks'];
	hooks?: InternalSellsyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sellsyEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const sellsyAuthConfig = {
	api_key: {
		account: [
			'client_id',
			'client_secret',
			'webhook_signing_key',
			'webhook_company_id',
		] as const,
	},
} as const satisfies PluginAuthConfig;

export type SellsyContext = CorsairPluginContext<
	typeof SellsySchema,
	SellsyPluginOptions,
	undefined,
	typeof sellsyAuthConfig
>;

export type SellsyKeyBuilderContext = KeyBuilderContext<
	SellsyPluginOptions,
	typeof sellsyAuthConfig
>;

export type SellsyBoundEndpoints = BindEndpoints<typeof sellsyEndpointsNested>;

export type SellsyEndpoints = {
	[Id in keyof SellsyEndpointOutputs]: CorsairEndpoint<
		SellsyContext,
		SellsyEndpointInputs[Id],
		SellsyEndpointOutputs[Id]
	>;
};

export { sellsyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const sellsyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof sellsyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSellsyPlugin<T extends SellsyPluginOptions> = CorsairPlugin<
	'sellsy',
	typeof SellsySchema,
	typeof sellsyEndpointsNested,
	typeof sellsyWebhooks,
	T,
	typeof defaultAuthType,
	typeof sellsyAuthConfig
>;

export type InternalSellsyPlugin = BaseSellsyPlugin<SellsyPluginOptions>;

export type ExternalSellsyPlugin<T extends SellsyPluginOptions> =
	BaseSellsyPlugin<T>;

export function sellsy<const T extends SellsyPluginOptions>(
	// Safe: every SellsyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SellsyPluginOptions & T = {} as SellsyPluginOptions & T,
): ExternalSellsyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const getToken = createTokenProvider(options);
	return {
		id: 'sellsy',
		schema: SellsySchema,
		options: options,
		hooks: options.hooks,
		endpoints: sellsyEndpointsNested,
		webhooks: sellsyWebhooks,
		webhookSchemas: sellsyWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: sellsyAuthConfig,
		endpointMeta: sellsyEndpointMeta,
		endpointSchemas: sellsyEndpointSchemas,
		pluginWebhookMatcher: matchSellsy,
		pluginTenantWebhookMatcher: matchSellsyTenant,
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
		keyBuilder: async (ctx: SellsyKeyBuilderContext, source) => {
			const tenant = ctx.tenantId ?? 'default';
			const fallback = tenant === 'default' ? options : undefined;
			if (source === 'webhook') {
				const [storedKey, storedCompany] = await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_webhook_signing_key?.()),
					tryGetStoredKey(() => ctx.keys?.get_webhook_company_id?.()),
				]);
				return JSON.stringify({
					secret: storedKey || fallback?.webhookSigningKey,
					companyId: storedCompany || fallback?.webhookCompanyId,
				});
			}
			const [storedId, storedSecret, storedKey] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_client_id?.()),
				tryGetStoredKey(() => ctx.keys?.get_client_secret?.()),
				tryGetStoredKey(() => ctx.keys?.get_api_key?.()),
			]);
			const clientId = storedId || fallback?.clientId;
			const clientSecret =
				storedSecret || storedKey || fallback?.clientSecret || fallback?.key;
			if (!clientId || !clientSecret)
				throw new AuthMissingError('sellsy', 'api_key');
			const credentials = { clientId, clientSecret };
			// Core retries 401 responses automatically only for read operations.
			(ctx as Record<string, unknown>)._refreshAuth = () =>
				getToken(tenant, credentials);
			return getToken(tenant, credentials);
		},
	} satisfies InternalSellsyPlugin;
}

export {
	createSellsyOperation,
	getSellsyInputSchema,
	getSellsyOutputSchema,
	SELLSY_OPERATION_IDS,
} from './endpoints';
export type {
	SellsyEndpointInputs,
	SellsyEndpointOutputs,
	SellsyJsonValue,
	SellsyOperationId,
} from './endpoints/types';
export {
	SellsyEndpointInputSchemas,
	SellsyEndpointOutputSchemas,
} from './endpoints/types';
