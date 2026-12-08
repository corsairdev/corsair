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
import type { WiseAuthOptions } from './auth';
import { wiseAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	wiseEndpointMeta as generatedEndpointMeta,
	wiseEndpointSchemas,
	wiseEndpointsNested,
} from './endpoints/catalog';
import type {
	WiseEndpointInputs,
	WiseEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { WiseSchema } from './schema';
import {
	matchWiseTenantWebhook,
	matchWiseWebhook,
	protectWiseWebhookHooks,
	wiseWebhookSchemas,
	wiseWebhooks,
} from './webhooks';

export type WisePluginOptions = WiseAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Personal API token from your Wise account. */
	key?: string;
	hooks?: InternalWisePlugin['hooks'];
	webhookHooks?: InternalWisePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof wiseEndpointsNested>;
};

/**
 * One API key per connected account. A Wise personal API token belongs to one user account, so the account stores it
 * beside the key (auth.ts reads it).
 */
export const wiseAuthConfig = {
	api_key: {
		account: wiseAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type WiseContext = CorsairPluginContext<
	typeof WiseSchema,
	WisePluginOptions,
	undefined,
	typeof wiseAuthConfig
>;

export type WiseKeyBuilderContext = KeyBuilderContext<
	WisePluginOptions,
	typeof wiseAuthConfig
>;

export type WiseBoundEndpoints = BindEndpoints<typeof wiseEndpointsNested>;

export type WiseEndpoints = {
	[Id in keyof WiseEndpointOutputs]: CorsairEndpoint<
		WiseContext,
		WiseEndpointInputs[Id],
		WiseEndpointOutputs[Id]
	>;
};

export { wiseEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const wiseEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof wiseEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseWisePlugin<T extends WisePluginOptions> = CorsairPlugin<
	'wise',
	typeof WiseSchema,
	typeof wiseEndpointsNested,
	typeof wiseWebhooks,
	T,
	typeof defaultAuthType,
	typeof wiseAuthConfig
>;

export type InternalWisePlugin = BaseWisePlugin<WisePluginOptions>;

export type ExternalWisePlugin<T extends WisePluginOptions> = BaseWisePlugin<T>;

export function wise<const T extends WisePluginOptions>(
	// Safe: every WisePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: WisePluginOptions & T = {} as WisePluginOptions & T,
): ExternalWisePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'wise',
		schema: WiseSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: protectWiseWebhookHooks(options.webhookHooks),
		endpoints: wiseEndpointsNested,
		webhooks: wiseWebhooks,
		webhookSchemas: wiseWebhookSchemas,
		authConfig: wiseAuthConfig,
		endpointMeta: wiseEndpointMeta,
		endpointSchemas: wiseEndpointSchemas,
		pluginWebhookMatcher: matchWiseWebhook,
		pluginTenantWebhookMatcher: matchWiseTenantWebhook,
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
		keyBuilder: async (ctx: WiseKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source !== 'endpoint' || ctx.meteredOperationId === 'quotes.create')
				return '';
			if (isDefaultTenant && options.key) return options.key;
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('wise', 'api_key');
			return storedKey;
		},
	} satisfies InternalWisePlugin;
}

export {
	createWiseOperation,
	getWiseInputSchema,
	getWiseOutputSchema,
	WISE_OPERATION_IDS,
} from './endpoints';
export type {
	WiseEndpointInputs,
	WiseEndpointOutputs,
	WiseJsonValue,
	WiseOperationId,
} from './endpoints/types';
export {
	WiseEndpointInputSchemas,
	WiseEndpointOutputSchemas,
} from './endpoints/types';
