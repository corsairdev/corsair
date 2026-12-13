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
import { storedValue } from './client';
import {
	orderdeskEndpointMeta,
	orderdeskEndpointSchemas,
	orderdeskEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { OrderDeskSchema } from './schema';

export const orderdeskAuthConfig = {
	api_key: { account: ['store_id'] as const },
} as const satisfies PluginAuthConfig;

export type OrderDeskPluginOptions = {
	authType?: 'api_key';
	key?: string;
	storeId?: string;
	hooks?: OrderDeskPlugin<OrderDeskPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof orderdeskEndpoints>;
};

export type OrderDeskContext = CorsairPluginContext<
	typeof OrderDeskSchema,
	OrderDeskPluginOptions,
	undefined,
	typeof orderdeskAuthConfig
>;
export type OrderDeskBoundEndpoints = BindEndpoints<typeof orderdeskEndpoints>;

export type OrderDeskPlugin<T extends OrderDeskPluginOptions> = CorsairPlugin<
	'orderdesk',
	typeof OrderDeskSchema,
	typeof orderdeskEndpoints,
	{},
	T,
	'api_key',
	typeof orderdeskAuthConfig
>;

export { orderdeskEndpointSchemas };

export function orderdesk<const T extends OrderDeskPluginOptions>(
	incoming: OrderDeskPluginOptions & T = {} as OrderDeskPluginOptions & T,
): OrderDeskPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'orderdesk',
		authConfig: orderdeskAuthConfig,
		schema: OrderDeskSchema,
		options,
		hooks: options.hooks,
		endpoints: orderdeskEndpoints,
		webhooks: {},
		endpointMeta: orderdeskEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof orderdeskEndpoints
		>,
		endpointSchemas: orderdeskEndpointSchemas,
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
				OrderDeskPluginOptions,
				typeof orderdeskAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			const store = await storedValue(() => ctx.keys?.get_store_id?.());
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				!saved &&
				!store;
			const key = fallback ? options.key : saved;
			if (!key) throw new AuthMissingError('orderdesk', 'api_key');
			const storeId = fallback ? options.storeId : store;
			if (!storeId || !/^[0-9]+$/.test(storeId) || /[\r\n]/.test(key))
				throw new AuthMissingError('orderdesk', 'api_key');
			return storeId + '\n' + key;
		},
	};
}

export {
	orderdeskEndpointInputSchemas,
	orderdeskEndpointOutputSchemas,
} from './endpoints/types';
