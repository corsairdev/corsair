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
	wistiaEndpointMeta as generatedEndpointMeta,
	wistiaEndpointSchemas,
	wistiaEndpointsNested,
} from './endpoints/catalog';
import type {
	WistiaEndpointInputs,
	WistiaEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { WistiaSchema } from './schema';
import {
	matchesWistiaWebhook,
	matchWistiaTenantWebhook,
	wistiaDelivery,
	wistiaDeliverySchema,
} from './webhooks';

const wistiaWebhooks = { events: { delivery: wistiaDelivery } };

export type WistiaPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Secret for the Wistia webhook configured on this tenant's callback. */
	webhookSecret?: string;
	webhookHooks?: InternalWistiaPlugin['webhookHooks'];
	/** A Wistia API token with the permissions required by the operation. */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://api.wistia.com/modern.
	 */
	baseUrl?: string;
	hooks?: InternalWistiaPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof wistiaEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const wistiaAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type WistiaContext = CorsairPluginContext<
	typeof WistiaSchema,
	WistiaPluginOptions,
	undefined,
	typeof wistiaAuthConfig
>;

export type WistiaKeyBuilderContext = KeyBuilderContext<
	WistiaPluginOptions,
	typeof wistiaAuthConfig
>;

export type WistiaBoundEndpoints = BindEndpoints<typeof wistiaEndpointsNested>;

export type WistiaEndpoints = {
	[Id in keyof WistiaEndpointOutputs]: CorsairEndpoint<
		WistiaContext,
		WistiaEndpointInputs[Id],
		WistiaEndpointOutputs[Id]
	>;
};

export { wistiaEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const wistiaEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof wistiaEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseWistiaPlugin<T extends WistiaPluginOptions> = CorsairPlugin<
	'wistia',
	typeof WistiaSchema,
	typeof wistiaEndpointsNested,
	typeof wistiaWebhooks,
	T,
	typeof defaultAuthType,
	typeof wistiaAuthConfig
>;

export type InternalWistiaPlugin = BaseWistiaPlugin<WistiaPluginOptions>;

export type ExternalWistiaPlugin<T extends WistiaPluginOptions> =
	BaseWistiaPlugin<T>;

export function wistia<const T extends WistiaPluginOptions>(
	// Safe: every WistiaPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: WistiaPluginOptions & T = {} as WistiaPluginOptions & T,
): ExternalWistiaPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'wistia',
		schema: WistiaSchema,
		options: options,
		hooks: options.hooks,
		endpoints: wistiaEndpointsNested,
		webhooks: wistiaWebhooks,
		webhookSchemas: { 'events.delivery': wistiaDeliverySchema },
		webhookHooks: options.webhookHooks,
		authConfig: wistiaAuthConfig,
		endpointMeta: wistiaEndpointMeta,
		endpointSchemas: wistiaEndpointSchemas,
		pluginWebhookMatcher: matchesWistiaWebhook,
		pluginTenantWebhookMatcher: matchWistiaTenantWebhook,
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
		keyBuilder: async (ctx: WistiaKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const secret =
					ctx.tenantId === 'default' && options.webhookSecret
						? options.webhookSecret
						: await tryGetStoredKey(() => ctx.keys.get_webhook_signature());
				if (!secret) throw new AuthMissingError('wistia', 'webhook_signature');
				return secret;
			}
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('wistia', 'api_key');
			return storedKey;
		},
	} satisfies InternalWistiaPlugin;
}

export {
	createWistiaOperation,
	getWistiaInputSchema,
	getWistiaOutputSchema,
	WISTIA_OPERATION_IDS,
} from './endpoints';
export type {
	WistiaEndpointInputs,
	WistiaEndpointOutputs,
	WistiaJsonValue,
	WistiaOperationId,
} from './endpoints/types';
export {
	WistiaEndpointInputSchemas,
	WistiaEndpointOutputSchemas,
} from './endpoints/types';
