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
	checkoutComEndpointSchemas,
	checkoutComEndpointsNested,
	checkoutComEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CheckoutComEndpointInputs,
	CheckoutComEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CheckoutComSchema } from './schema';

export type CheckoutComPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * The default tenant's secret API key (`sk_...`, or `sk_sbox_...` for
	 * sandbox), from Dashboard > Developers > Keys. Other tenants store their
	 * own `api_key`. A `sk_sbox_` key calls the sandbox.
	 */
	key?: string;
	/**
	 * The default tenant's account prefix (Dashboard > Developers >
	 * Overview), which goes in front of the API host. Other accounts store
	 * their own `prefix`.
	 */
	prefix?: string;
	hooks?: InternalCheckoutComPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof checkoutComEndpointsNested>;
};

/**
 * One secret API key per account (`api_key`) and its unique `prefix`, the
 * first part of the account's API host.
 */
export const checkoutComAuthConfig = {
	api_key: {
		account: ['prefix'] as const,
	},
} as const satisfies PluginAuthConfig;

export type CheckoutComContext = CorsairPluginContext<
	typeof CheckoutComSchema,
	CheckoutComPluginOptions,
	undefined,
	typeof checkoutComAuthConfig
>;

export type CheckoutComKeyBuilderContext = KeyBuilderContext<
	CheckoutComPluginOptions,
	typeof checkoutComAuthConfig
>;

export type CheckoutComBoundEndpoints = BindEndpoints<
	typeof checkoutComEndpointsNested
>;

export type CheckoutComEndpoints = {
	[Id in keyof CheckoutComEndpointOutputs]: CorsairEndpoint<
		CheckoutComContext,
		CheckoutComEndpointInputs[Id],
		CheckoutComEndpointOutputs[Id]
	>;
};

export { checkoutComEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const checkoutComEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof checkoutComEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCheckoutComPlugin<T extends CheckoutComPluginOptions> =
	CorsairPlugin<
		'checkoutcom',
		typeof CheckoutComSchema,
		typeof checkoutComEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof checkoutComAuthConfig
	>;

export type InternalCheckoutComPlugin =
	BaseCheckoutComPlugin<CheckoutComPluginOptions>;

export type ExternalCheckoutComPlugin<T extends CheckoutComPluginOptions> =
	BaseCheckoutComPlugin<T>;

export function checkoutcom<const T extends CheckoutComPluginOptions>(
	// Safe: every CheckoutComPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CheckoutComPluginOptions &
		T = {} as CheckoutComPluginOptions & T,
): ExternalCheckoutComPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'checkoutcom',
		schema: CheckoutComSchema,
		options: options,
		hooks: options.hooks,
		endpoints: checkoutComEndpointsNested,
		webhooks: {},
		authConfig: checkoutComAuthConfig,
		endpointMeta: checkoutComEndpointMeta,
		endpointSchemas: checkoutComEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: CheckoutComKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The `key` and `prefix` options serve the default tenant only (X54).
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;
			const key = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!key) throw new AuthMissingError('checkoutcom', 'api_key');
			return key;
		},
	} satisfies InternalCheckoutComPlugin;
}

export {
	CHECKOUT_COM_OPERATION_IDS,
	createCheckoutComOperation,
	getCheckoutComInputSchema,
	getCheckoutComOutputSchema,
	getCheckoutComResultSchema,
} from './endpoints';
export type {
	CheckoutComEndpointInputs,
	CheckoutComEndpointOutputs,
	CheckoutComJsonValue,
	CheckoutComOperationId,
} from './endpoints/types';
export {
	CheckoutComEndpointInputSchemas,
	CheckoutComEndpointOutputSchemas,
} from './endpoints/types';
export { CHECKOUT_COM_API_BASE, CHECKOUT_COM_SANDBOX_BASE } from './target';
