import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { createKeyBuilder } from './auth';

import {
	layerreEndpointMeta,
	layerreEndpointSchemas,
	layerreEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { LayerreSchema } from './schema';

export const layerreAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type LayerrePluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: LayerrePlugin<LayerrePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof layerreEndpoints>;
};

export type LayerreContext = CorsairPluginContext<
	typeof LayerreSchema,
	LayerrePluginOptions,
	undefined,
	typeof layerreAuthConfig
>;
export type LayerreBoundEndpoints = BindEndpoints<typeof layerreEndpoints>;

export type LayerrePlugin<T extends LayerrePluginOptions> = CorsairPlugin<
	'layerre',
	typeof LayerreSchema,
	typeof layerreEndpoints,
	{},
	T,
	'api_key',
	typeof layerreAuthConfig
>;

export { layerreEndpointSchemas };

// All factory settings are optional. The empty default needs the generic
// type because callers can narrow individual settings to literal values.
export function layerre<const T extends LayerrePluginOptions>(
	incoming: LayerrePluginOptions & T = {} as LayerrePluginOptions & T,
): LayerrePlugin<T> {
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
		id: 'layerre',
		authConfig: layerreAuthConfig,
		schema: LayerreSchema,
		options,
		hooks: options.hooks,
		endpoints: layerreEndpoints,
		webhooks: {},
		endpointMeta: layerreEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof layerreEndpoints
		>,
		endpointSchemas: layerreEndpointSchemas,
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
		keyBuilder: createKeyBuilder(options.key),
	};
}

export {
	layerreEndpointInputSchemas,
	layerreEndpointOutputSchemas,
} from './endpoints/types';
