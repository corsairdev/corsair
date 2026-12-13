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
	kanbantoolEndpointMeta,
	kanbantoolEndpointSchemas,
	kanbantoolEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { KanbanToolSchema } from './schema';

export const kanbantoolAuthConfig = {
	api_key: { account: ['subdomain'] },
} as const satisfies PluginAuthConfig;

export type KanbanToolPluginOptions = {
	authType?: 'api_key';
	key?: string;
	subdomain?: string;
	hooks?: KanbanToolPlugin<KanbanToolPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof kanbantoolEndpoints>;
};

export type KanbanToolContext = CorsairPluginContext<
	typeof KanbanToolSchema,
	KanbanToolPluginOptions,
	undefined,
	typeof kanbantoolAuthConfig
>;
export type KanbanToolBoundEndpoints = BindEndpoints<
	typeof kanbantoolEndpoints
>;

export type KanbanToolPlugin<T extends KanbanToolPluginOptions> = CorsairPlugin<
	'kanbantool',
	typeof KanbanToolSchema,
	typeof kanbantoolEndpoints,
	{},
	T,
	'api_key',
	typeof kanbantoolAuthConfig
>;

export { kanbantoolEndpointSchemas };

export function kanbantool<const T extends KanbanToolPluginOptions>(
	incoming?: KanbanToolPluginOptions & T,
): KanbanToolPlugin<T>;
export function kanbantool(
	incoming: KanbanToolPluginOptions = {},
): KanbanToolPlugin<KanbanToolPluginOptions> {
	const options = {
		...incoming,
		authType: 'api_key' as const,
		permissions: {
			...incoming.permissions,
			mode: incoming.permissions?.mode ?? 'cautious',
		},
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'kanbantool',
		authConfig: kanbantoolAuthConfig,
		schema: KanbanToolSchema,
		options,
		hooks: options.hooks,
		endpoints: kanbantoolEndpoints,
		webhooks: {},
		endpointMeta: kanbantoolEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof kanbantoolEndpoints
		>,
		endpointSchemas: kanbantoolEndpointSchemas,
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
		keyBuilder: createKeyBuilder(options),
	};
}

export {
	kanbantoolEndpointInputSchemas,
	kanbantoolEndpointOutputSchemas,
} from './endpoints/types';
