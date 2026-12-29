import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import { resolveApiKey } from './client';

import {
	fooddatacentralEndpointMeta,
	fooddatacentralEndpointSchemas,
	fooddatacentralEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { FoodDataCentralSchema } from './schema';

const managedCache = createManagedPricingCredentialCache();

export const fooddatacentralAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type FoodDataCentralPluginOptions = {
	/** `managed_pricing` runs calls on Corsair's FoodData Central key, in Corsair Cloud. */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	key?: string;
	hooks?: FoodDataCentralPlugin<FoodDataCentralPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof fooddatacentralEndpoints>;
};

export type FoodDataCentralContext = CorsairPluginContext<
	typeof FoodDataCentralSchema,
	FoodDataCentralPluginOptions,
	undefined,
	typeof fooddatacentralAuthConfig
>;
export type FoodDataCentralBoundEndpoints = BindEndpoints<
	typeof fooddatacentralEndpoints
>;

export type FoodDataCentralPlugin<T extends FoodDataCentralPluginOptions> =
	CorsairPlugin<
		'fooddatacentral',
		typeof FoodDataCentralSchema,
		typeof fooddatacentralEndpoints,
		{},
		T,
		'api_key',
		typeof fooddatacentralAuthConfig
	>;

export { fooddatacentralEndpointSchemas };

export function fooddatacentral<const T extends FoodDataCentralPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: FoodDataCentralPluginOptions &
		T = {} as FoodDataCentralPluginOptions & T,
): FoodDataCentralPlugin<T> {
	const options = { ...incoming, authType: incoming.authType ?? 'api_key' };
	// managed_pricing runs on Corsair's FoodData Central key, which core gets from Hub without
	// asking the keyBuilder, so an explicit key would be dropped silently.
	if (options.authType === 'managed_pricing' && options.key)
		throw new Error(
			"fooddatacentral: `key` can't be used with authType 'managed_pricing', which runs on Corsair's FoodData Central key. Drop `key`, or use authType 'api_key' to call it with your own key.",
		);
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'fooddatacentral',
		authConfig: fooddatacentralAuthConfig,
		schema: FoodDataCentralSchema,
		options,
		hooks: options.hooks,
		endpoints: fooddatacentralEndpoints,
		webhooks: {},
		endpointMeta:
			fooddatacentralEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof fooddatacentralEndpoints
			>,
		endpointSchemas: fooddatacentralEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				FoodDataCentralPluginOptions,
				typeof fooddatacentralAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed_pricing')
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'fooddatacentral',
					cache: managedCache,
					operation: ctx.meteredOperationId,
				});
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	fooddatacentralEndpointInputSchemas,
	fooddatacentralEndpointOutputSchemas,
} from './endpoints/types';
