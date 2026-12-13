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
	statuspalEndpointMeta,
	statuspalEndpointSchemas,
	statuspalEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { StatusPalSchema } from './schema';
import { matchTenant, webhookSchemas, webhooks } from './webhooks';

export const statuspalAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type StatusPalPluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: StatusPalPlugin<StatusPalPluginOptions>['webhookHooks'];
	hooks?: StatusPalPlugin<StatusPalPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof statuspalEndpoints>;
};

export type StatusPalContext = CorsairPluginContext<
	typeof StatusPalSchema,
	StatusPalPluginOptions,
	undefined,
	typeof statuspalAuthConfig
>;
export type StatusPalBoundEndpoints = BindEndpoints<typeof statuspalEndpoints>;

export type StatusPalPlugin<T extends StatusPalPluginOptions> = CorsairPlugin<
	'statuspal',
	typeof StatusPalSchema,
	typeof statuspalEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof statuspalAuthConfig
>;

export { statuspalEndpointSchemas };

// All plugin options are optional. TypeScript cannot infer the caller’s narrower
// option type from an omitted argument, so only the empty default needs a cast.
export function statuspal<const T extends StatusPalPluginOptions>(
	incoming: StatusPalPluginOptions & T = {} as StatusPalPluginOptions & T,
): StatusPalPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'statuspal',
		authConfig: statuspalAuthConfig,
		schema: StatusPalSchema,
		options,
		hooks: options.hooks,
		endpoints: statuspalEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		endpointMeta: statuspalEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof statuspalEndpoints
		>,
		endpointSchemas: statuspalEndpointSchemas,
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
	statuspalEndpointInputSchemas,
	statuspalEndpointOutputSchemas,
} from './endpoints/types';
