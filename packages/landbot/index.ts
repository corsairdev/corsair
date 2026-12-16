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
	landbotEndpointMeta,
	landbotEndpointSchemas,
	landbotEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { LandbotSchema } from './schema';
import { matchTenant, webhookSchemas, webhooks } from './webhooks';

export const landbotAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type LandbotPluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: LandbotPlugin<LandbotPluginOptions>['webhookHooks'];
	hooks?: LandbotPlugin<LandbotPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof landbotEndpoints>;
};

export type LandbotContext = CorsairPluginContext<
	typeof LandbotSchema,
	LandbotPluginOptions,
	undefined,
	typeof landbotAuthConfig
>;
export type LandbotBoundEndpoints = BindEndpoints<typeof landbotEndpoints>;

export type LandbotPlugin<T extends LandbotPluginOptions> = CorsairPlugin<
	'landbot',
	typeof LandbotSchema,
	typeof landbotEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof landbotAuthConfig
>;

export { landbotEndpointSchemas };

export function landbot<const T extends LandbotPluginOptions>(
	incoming?: LandbotPluginOptions & T,
): LandbotPlugin<T>;
export function landbot(
	incoming: LandbotPluginOptions = {},
): LandbotPlugin<LandbotPluginOptions> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'landbot',
		authConfig: landbotAuthConfig,
		schema: LandbotSchema,
		options,
		hooks: options.hooks,
		endpoints: landbotEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		endpointMeta: landbotEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof landbotEndpoints
		>,
		endpointSchemas: landbotEndpointSchemas,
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
	landbotEndpointInputSchemas,
	landbotEndpointOutputSchemas,
} from './endpoints/types';
