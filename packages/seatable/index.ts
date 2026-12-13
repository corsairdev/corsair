import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { createKeyBuilder } from './client';

import {
	seatableEndpointMeta,
	seatableEndpointSchemas,
	seatableEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SeaTableSchema } from './schema';
import { matchTenant, webhookSchemas, webhooks } from './webhooks';

export const seatableAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type SeaTablePluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: SeaTablePlugin<SeaTablePluginOptions>['webhookHooks'];
	hooks?: SeaTablePlugin<SeaTablePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof seatableEndpoints>;
};

export type SeaTableContext = CorsairPluginContext<
	typeof SeaTableSchema,
	SeaTablePluginOptions,
	undefined,
	typeof seatableAuthConfig
>;
export type SeaTableBoundEndpoints = BindEndpoints<typeof seatableEndpoints>;

export type SeaTablePlugin<T extends SeaTablePluginOptions> = CorsairPlugin<
	'seatable',
	typeof SeaTableSchema,
	typeof seatableEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof seatableAuthConfig
>;

export { seatableEndpointSchemas };

export function seatable<const T extends SeaTablePluginOptions>(
	incoming?: SeaTablePluginOptions & T,
): SeaTablePlugin<T>;
export function seatable(
	incoming: SeaTablePluginOptions = {},
): SeaTablePlugin<SeaTablePluginOptions> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'seatable',
		authConfig: seatableAuthConfig,
		schema: SeaTableSchema,
		options,
		hooks: options.hooks,
		endpoints: seatableEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		endpointMeta: seatableEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof seatableEndpoints
		>,
		endpointSchemas: seatableEndpointSchemas,
		pluginWebhookMatcher: webhooks.events.received.match,
		pluginTenantWebhookMatcher: matchTenant,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: createKeyBuilder(options),
	};
}

export {
	seatableEndpointInputSchemas,
	seatableEndpointOutputSchemas,
} from './endpoints/types';
