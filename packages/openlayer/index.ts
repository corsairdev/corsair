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
	openlayerEndpointMeta,
	openlayerEndpointSchemas,
	openlayerEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { OpenlayerSchema } from './schema';
import { matchTenant, webhookSchemas, webhooks } from './webhooks';

export const openlayerAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type OpenlayerPluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: OpenlayerPlugin<OpenlayerPluginOptions>['webhookHooks'];
	hooks?: OpenlayerPlugin<OpenlayerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof openlayerEndpoints>;
};

export type OpenlayerContext = CorsairPluginContext<
	typeof OpenlayerSchema,
	OpenlayerPluginOptions,
	undefined,
	typeof openlayerAuthConfig
>;
export type OpenlayerBoundEndpoints = BindEndpoints<typeof openlayerEndpoints>;

export type OpenlayerPlugin<T extends OpenlayerPluginOptions> = CorsairPlugin<
	'openlayer',
	typeof OpenlayerSchema,
	typeof openlayerEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof openlayerAuthConfig
>;

export { openlayerEndpointSchemas };

export function openlayer<const T extends OpenlayerPluginOptions>(
	incoming?: OpenlayerPluginOptions & T,
): OpenlayerPlugin<T>;
export function openlayer(
	incoming: OpenlayerPluginOptions = {},
): OpenlayerPlugin<OpenlayerPluginOptions> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'openlayer',
		authConfig: openlayerAuthConfig,
		schema: OpenlayerSchema,
		options,
		hooks: options.hooks,
		endpoints: openlayerEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		endpointMeta: openlayerEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof openlayerEndpoints
		>,
		endpointSchemas: openlayerEndpointSchemas,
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
	openlayerEndpointInputSchemas,
	openlayerEndpointOutputSchemas,
} from './endpoints/types';
