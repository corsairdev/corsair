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
	shoplineEndpointMeta as generatedEndpointMeta,
	shoplineEndpointSchemas,
	shoplineEndpointsNested,
} from './endpoints/catalog';
import type {
	ShoplineEndpointInputs,
	ShoplineEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ShoplineSchema } from './schema';
import {
	shoplineTenantMatch,
	shoplineWebhookMatcher,
	shoplineWebhookSchemas,
	shoplineWebhooks,
} from './webhooks';

export type ShoplinePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** SHOPLINE private app Admin REST access token. */
	key?: string;
	/** The SHOPLINE store handle for the default tenant. */
	shopHandle?: string;
	/** The signing secret for the default private app. */
	webhookSecret?: string;
	webhookHooks?: InternalShoplinePlugin['webhookHooks'];
	hooks?: InternalShoplinePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof shoplineEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const shoplineAuthConfig = {
	api_key: { account: ['shop_handle', 'webhook_signature'] },
} as const satisfies PluginAuthConfig;

export type ShoplineContext = CorsairPluginContext<
	typeof ShoplineSchema,
	ShoplinePluginOptions,
	undefined,
	typeof shoplineAuthConfig
>;

export type ShoplineKeyBuilderContext = KeyBuilderContext<
	ShoplinePluginOptions,
	typeof shoplineAuthConfig
>;

export type ShoplineBoundEndpoints = BindEndpoints<
	typeof shoplineEndpointsNested
>;

export type ShoplineEndpoints = {
	[Id in keyof ShoplineEndpointOutputs]: CorsairEndpoint<
		ShoplineContext,
		ShoplineEndpointInputs[Id],
		ShoplineEndpointOutputs[Id]
	>;
};

export { shoplineEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const shoplineEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof shoplineEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseShoplinePlugin<T extends ShoplinePluginOptions> = CorsairPlugin<
	'shopline',
	typeof ShoplineSchema,
	typeof shoplineEndpointsNested,
	typeof shoplineWebhooks,
	T,
	typeof defaultAuthType,
	typeof shoplineAuthConfig
>;

export type InternalShoplinePlugin = BaseShoplinePlugin<ShoplinePluginOptions>;

export type ExternalShoplinePlugin<T extends ShoplinePluginOptions> =
	BaseShoplinePlugin<T>;

export function shopline<const T extends ShoplinePluginOptions>(
	// Safe: every ShoplinePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ShoplinePluginOptions & T = {} as ShoplinePluginOptions & T,
): ExternalShoplinePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'shopline',
		schema: ShoplineSchema,
		options: options,
		hooks: options.hooks,
		endpoints: shoplineEndpointsNested,
		webhooks: shoplineWebhooks,
		webhookSchemas: shoplineWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: shoplineAuthConfig,
		endpointMeta: shoplineEndpointMeta,
		endpointSchemas: shoplineEndpointSchemas,
		pluginWebhookMatcher: shoplineWebhookMatcher,
		pluginTenantWebhookMatcher: shoplineTenantMatch,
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
		keyBuilder: async (ctx: ShoplineKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature?.(),
				);
				return (
					secret ||
					((ctx.tenantId ?? 'default') === 'default'
						? options.webhookSecret
						: undefined) ||
					''
				);
			}
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('shopline', 'api_key');
			return key;
		},
	} satisfies InternalShoplinePlugin;
}

export {
	createShoplineOperation,
	getShoplineInputSchema,
	getShoplineOutputSchema,
	SHOPLINE_OPERATION_IDS,
} from './endpoints';
export type {
	ShoplineEndpointInputs,
	ShoplineEndpointOutputs,
	ShoplineJsonValue,
	ShoplineOperationId,
} from './endpoints/types';
export {
	ShoplineEndpointInputSchemas,
	ShoplineEndpointOutputSchemas,
} from './endpoints/types';
