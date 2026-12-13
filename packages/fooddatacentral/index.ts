import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';

import {
	fooddatacentralEndpointMeta,
	fooddatacentralEndpointSchemas,
	fooddatacentralEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { FoodDataCentralSchema } from './schema';

export const fooddatacentralAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type FoodDataCentralPluginOptions = {
	authType?: 'api_key';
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
	incoming: FoodDataCentralPluginOptions &
		T = {} as FoodDataCentralPluginOptions & T,
): FoodDataCentralPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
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
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ||
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key?.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('fooddatacentral', 'api_key');
			return key;
		},
	};
}

export {
	fooddatacentralEndpointInputSchemas,
	fooddatacentralEndpointOutputSchemas,
} from './endpoints/types';
