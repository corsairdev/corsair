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
import type { BigCommerceAuthOptions } from './auth';
import {
	bigcommerceAccountFields,
	checkBigCommerceStoredPairing,
	resolveBigCommerceTarget,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	bigcommerceEndpointSchemas,
	bigcommerceEndpointsNested,
	bigcommerceEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BigCommerceEndpointInputs,
	BigCommerceEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BigCommerceSchema } from './schema';
import {
	bigcommerceWebhookSchemas,
	bigcommerceWebhooks,
	matchBigCommerceTenantWebhook,
	matchBigCommerceWebhook,
	protectBigCommerceWebhookHooks,
} from './webhooks';

export type BigCommercePluginOptions = BigCommerceAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Access token for a BigCommerce store API account. */
	key?: string;
	hooks?: InternalBigCommercePlugin['hooks'];
	webhookHooks?: InternalBigCommercePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof bigcommerceEndpointsNested>;
};

/**
 * One API key per connected account. The store hash identifies which store the key belongs to, so the account stores it
 * beside the key (auth.ts reads it).
 */
export const bigcommerceAuthConfig = {
	api_key: {
		account: bigcommerceAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type BigCommerceContext = CorsairPluginContext<
	typeof BigCommerceSchema,
	BigCommercePluginOptions,
	undefined,
	typeof bigcommerceAuthConfig
>;

export type BigCommerceKeyBuilderContext = KeyBuilderContext<
	BigCommercePluginOptions,
	typeof bigcommerceAuthConfig
>;

export type BigCommerceBoundEndpoints = BindEndpoints<
	typeof bigcommerceEndpointsNested
>;

export type BigCommerceEndpoints = {
	[Id in keyof BigCommerceEndpointOutputs]: CorsairEndpoint<
		BigCommerceContext,
		BigCommerceEndpointInputs[Id],
		BigCommerceEndpointOutputs[Id]
	>;
};

export { bigcommerceEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const bigcommerceEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof bigcommerceEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBigCommercePlugin<T extends BigCommercePluginOptions> =
	CorsairPlugin<
		'bigcommerce',
		typeof BigCommerceSchema,
		typeof bigcommerceEndpointsNested,
		typeof bigcommerceWebhooks,
		T,
		typeof defaultAuthType,
		typeof bigcommerceAuthConfig
	>;

export type InternalBigCommercePlugin =
	BaseBigCommercePlugin<BigCommercePluginOptions>;

export type ExternalBigCommercePlugin<T extends BigCommercePluginOptions> =
	BaseBigCommercePlugin<T>;

export function bigcommerce<const T extends BigCommercePluginOptions>(
	// Safe: every BigCommercePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BigCommercePluginOptions &
		T = {} as BigCommercePluginOptions & T,
): ExternalBigCommercePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'bigcommerce',
		schema: BigCommerceSchema,
		options: options,
		hooks: options.hooks,
		endpoints: bigcommerceEndpointsNested,
		webhooks: bigcommerceWebhooks,
		webhookSchemas: bigcommerceWebhookSchemas,
		webhookHooks: protectBigCommerceWebhookHooks(options.webhookHooks),
		authConfig: bigcommerceAuthConfig,
		endpointMeta: bigcommerceEndpointMeta,
		endpointSchemas: bigcommerceEndpointSchemas,
		pluginWebhookMatcher: matchBigCommerceWebhook,
		pluginTenantWebhookMatcher: matchBigCommerceTenantWebhook,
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
		keyBuilder: async (ctx: BigCommerceKeyBuilderContext, source) => {
			const local: BigCommercePluginOptions =
				(ctx.tenantId ?? 'default') === 'default' ? options : {};
			if (source === 'webhook') {
				const secret =
					local.webhookSecret?.trim() ||
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature()));
				if (!secret)
					throw new AuthMissingError('bigcommerce', 'webhook_signature');
				return secret;
			}
			if (local.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveBigCommerceTarget({
					key: local.key,
					options: local,
					keys: ctx.keys,
				});
				return local.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('bigcommerce', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkBigCommerceStoredPairing(local, ctx.keys);
			await resolveBigCommerceTarget({
				key: storedKey,
				options: local,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalBigCommercePlugin;
}

export {
	BIGCOMMERCE_OPERATION_IDS,
	createBigCommerceOperation,
	getBigCommerceInputSchema,
	getBigCommerceOutputSchema,
} from './endpoints';
export type {
	BigCommerceEndpointInputs,
	BigCommerceEndpointOutputs,
	BigCommerceJsonValue,
	BigCommerceOperationId,
} from './endpoints/types';
export {
	BigCommerceEndpointInputSchemas,
	BigCommerceEndpointOutputSchemas,
} from './endpoints/types';
