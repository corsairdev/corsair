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
	hitpayEndpointMeta as generatedEndpointMeta,
	hitpayEndpointSchemas,
	hitpayEndpointsNested,
} from './endpoints/catalog';
import type {
	HitPayEndpointInputs,
	HitPayEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HitPaySchema } from './schema';
import {
	hitpayTenantMatch,
	hitpayWebhookMatcher,
	hitpayWebhookSchemas,
	hitpayWebhooks,
} from './webhooks';

export type HitPayPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** HitPay business API key for the selected environment. */
	key?: string;
	/** The production or sandbox API for the default tenant. */
	environment?: 'production' | 'sandbox';
	/** Salt assigned to the default tenant's event webhook endpoint. */
	webhookSecret?: string;
	/** HitPay identifier for that connected business. */
	webhookBusinessId?: string;
	webhookHooks?: InternalHitPayPlugin['webhookHooks'];
	hooks?: InternalHitPayPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof hitpayEndpointsNested>;
};

/** One API key per connected account, sent in the `X-BUSINESS-API-KEY` header. */
export const hitpayAuthConfig = {
	api_key: {
		account: ['environment', 'webhook_signature', 'webhook_business_id'],
	},
} as const satisfies PluginAuthConfig;

export type HitPayContext = CorsairPluginContext<
	typeof HitPaySchema,
	HitPayPluginOptions,
	undefined,
	typeof hitpayAuthConfig
>;

export type HitPayKeyBuilderContext = KeyBuilderContext<
	HitPayPluginOptions,
	typeof hitpayAuthConfig
>;

export type HitPayBoundEndpoints = BindEndpoints<typeof hitpayEndpointsNested>;

export type HitPayEndpoints = {
	[Id in keyof HitPayEndpointOutputs]: CorsairEndpoint<
		HitPayContext,
		HitPayEndpointInputs[Id],
		HitPayEndpointOutputs[Id]
	>;
};

export { hitpayEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const hitpayEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof hitpayEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseHitPayPlugin<T extends HitPayPluginOptions> = CorsairPlugin<
	'hitpay',
	typeof HitPaySchema,
	typeof hitpayEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof hitpayAuthConfig
>;

export type InternalHitPayPlugin = BaseHitPayPlugin<HitPayPluginOptions>;

export type ExternalHitPayPlugin<T extends HitPayPluginOptions> =
	BaseHitPayPlugin<T>;

export function hitpay<const T extends HitPayPluginOptions>(
	// Safe: every HitPayPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HitPayPluginOptions & T = {} as HitPayPluginOptions & T,
): ExternalHitPayPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'hitpay',
		schema: HitPaySchema,
		options: options,
		hooks: options.hooks,
		endpoints: hitpayEndpointsNested,
		webhooks: hitpayWebhooks,
		webhookSchemas: hitpayWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: hitpayAuthConfig,
		endpointMeta: hitpayEndpointMeta,
		endpointSchemas: hitpayEndpointSchemas,
		pluginWebhookMatcher: hitpayWebhookMatcher,
		pluginTenantWebhookMatcher: hitpayTenantMatch,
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
		keyBuilder: async (ctx: HitPayKeyBuilderContext, source) => {
			const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature?.(),
				);
				return (
					secret || (defaultTenant ? options.webhookSecret : undefined) || ''
				);
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key = storedKey || (defaultTenant ? options.key : undefined);
			if (!key) throw new AuthMissingError('hitpay', 'api_key');
			return key;
		},
	} satisfies InternalHitPayPlugin;
}

export {
	createHitPayOperation,
	getHitPayInputSchema,
	getHitPayOutputSchema,
	HITPAY_OPERATION_IDS,
} from './endpoints';
export type {
	HitPayEndpointInputs,
	HitPayEndpointOutputs,
	HitPayJsonValue,
	HitPayOperationId,
} from './endpoints/types';
export {
	HitPayEndpointInputSchemas,
	HitPayEndpointOutputSchemas,
} from './endpoints/types';
