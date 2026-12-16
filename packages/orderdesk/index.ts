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

import { match, route, webhookSchemas, webhooks } from './webhooks';

export const orderdeskAuthConfig = {
	api_key: { account: ['store_id'] as const },
} as const satisfies PluginAuthConfig;

export type OrderDeskPluginOptions = {
	authType?: 'api_key';
	key?: string;
	storeId?: string;
	webhookHooks?: OrderDeskPlugin<OrderDeskPluginOptions>['webhookHooks'];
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
	typeof webhooks,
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
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		endpointMeta: orderdeskEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof orderdeskEndpoints
		>,
		endpointSchemas: orderdeskEndpointSchemas,
		pluginWebhookMatcher: match,
		pluginTenantWebhookMatcher: route,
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
			if (source !== 'endpoint' && source !== 'webhook') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			const store = await storedValue(() => ctx.keys?.get_store_id?.());
			if (source === 'webhook') {
				if (!store || !/^[1-9]\d*$/.test(store)) return '';
				return saved && !/[\r\n]/.test(saved) ? store + '\n' + saved : store;
			}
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
