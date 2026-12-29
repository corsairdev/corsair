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
import { brazeCallBaseUrl, tryGetStoredKey } from './client';
import {
	brazeEndpointSchemas,
	brazeEndpointsNested,
	brazeEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BrazeEndpointInputs,
	BrazeEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BrazeSchema } from './schema';
import {
	brazeDelivery,
	brazeDeliverySchema,
	matchBrazeTenantWebhook,
	matchesBrazeWebhook,
} from './webhooks';

const brazeWebhooks = { events: { delivery: brazeDelivery } };

export type BrazePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Bearer token configured on this tenant's Braze Currents export. */
	webhookSecret?: string;
	webhookHooks?: InternalBrazePlugin['webhookHooks'];
	/** A Braze REST API key with the permissions needed for the operations you use. */
	key?: string;
	/**
	 * Default tenant’s Braze REST instance. Defaults to https://rest.iad-01.braze.com.
	 */
	baseUrl?: string;
	hooks?: InternalBrazePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof brazeEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const brazeAuthConfig = {
	api_key: { account: ['app_group_id', 'api_domain'] },
} as const satisfies PluginAuthConfig;

export type BrazeContext = CorsairPluginContext<
	typeof BrazeSchema,
	BrazePluginOptions,
	undefined,
	typeof brazeAuthConfig
>;

export type BrazeKeyBuilderContext = KeyBuilderContext<
	BrazePluginOptions,
	typeof brazeAuthConfig
>;

export type BrazeBoundEndpoints = BindEndpoints<typeof brazeEndpointsNested>;

export type BrazeEndpoints = {
	[Id in keyof BrazeEndpointOutputs]: CorsairEndpoint<
		BrazeContext,
		BrazeEndpointInputs[Id],
		BrazeEndpointOutputs[Id]
	>;
};

export { brazeEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const brazeEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof brazeEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBrazePlugin<T extends BrazePluginOptions> = CorsairPlugin<
	'braze',
	typeof BrazeSchema,
	typeof brazeEndpointsNested,
	typeof brazeWebhooks,
	T,
	typeof defaultAuthType,
	typeof brazeAuthConfig
>;

export type InternalBrazePlugin = BaseBrazePlugin<BrazePluginOptions>;

export type ExternalBrazePlugin<T extends BrazePluginOptions> =
	BaseBrazePlugin<T>;

export function braze<const T extends BrazePluginOptions>(
	// Safe: every BrazePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BrazePluginOptions & T = {} as BrazePluginOptions & T,
): ExternalBrazePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'braze',
		schema: BrazeSchema,
		options: options,
		hooks: options.hooks,
		endpoints: brazeEndpointsNested,
		webhooks: brazeWebhooks,
		webhookSchemas: { 'events.delivery': { payload: brazeDeliverySchema } },
		webhookHooks: options.webhookHooks,
		authConfig: brazeAuthConfig,
		endpointMeta: brazeEndpointMeta,
		endpointSchemas: brazeEndpointSchemas,
		pluginWebhookMatcher: matchesBrazeWebhook,
		pluginTenantWebhookMatcher: matchBrazeTenantWebhook,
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
		keyBuilder: async (
			ctx: BrazeKeyBuilderContext & { [brazeCallBaseUrl]?: string },
			source,
		) => {
			if (source === 'webhook') {
				const secret =
					ctx.tenantId === 'default' && options.webhookSecret
						? options.webhookSecret
						: await tryGetStoredKey(() => ctx.keys.get_webhook_signature());
				if (!secret) throw new AuthMissingError('braze', 'webhook_signature');
				return secret;
			}
			if (options.key && ctx.tenantId === 'default') return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const [storedKey, apiDomain] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key()),
				tryGetStoredKey(() => ctx.keys?.get_api_domain?.()),
			]);
			if (!storedKey) throw new AuthMissingError('braze', 'api_key');
			ctx[brazeCallBaseUrl] = apiDomain?.trim() || undefined;
			return storedKey;
		},
	} satisfies InternalBrazePlugin;
}

export {
	BRAZE_OPERATION_IDS,
	createBrazeOperation,
	getBrazeInputSchema,
	getBrazeOutputSchema,
} from './endpoints';
export type {
	BrazeEndpointInputs,
	BrazeEndpointOutputs,
	BrazeJsonValue,
	BrazeOperationId,
} from './endpoints/types';
export {
	BrazeEndpointInputSchemas,
	BrazeEndpointOutputSchemas,
} from './endpoints/types';
