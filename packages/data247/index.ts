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
	data247EndpointMeta,
	data247EndpointSchemas,
	data247Endpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { Data247Schema } from './schema';

export const data247AuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type Data247PluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: Data247Plugin<Data247PluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof data247Endpoints>;
};

export type Data247Context = CorsairPluginContext<
	typeof Data247Schema,
	Data247PluginOptions,
	undefined,
	typeof data247AuthConfig
>;
export type Data247BoundEndpoints = BindEndpoints<typeof data247Endpoints>;

export type Data247Plugin<T extends Data247PluginOptions> = CorsairPlugin<
	'data247',
	typeof Data247Schema,
	typeof data247Endpoints,
	{},
	T,
	'api_key',
	typeof data247AuthConfig
>;

export { data247EndpointSchemas };

export function data247<const T extends Data247PluginOptions>(
	incoming?: Data247PluginOptions & T,
): Data247Plugin<T>;
export function data247(
	incoming: Data247PluginOptions = {},
): Data247Plugin<Data247PluginOptions> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'data247',
		authConfig: data247AuthConfig,
		schema: Data247Schema,
		options,
		hooks: options.hooks,
		endpoints: data247Endpoints,
		webhooks: {},
		endpointMeta: data247EndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof data247Endpoints
		>,
		endpointSchemas: data247EndpointSchemas,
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
	data247EndpointInputSchemas,
	data247EndpointOutputSchemas,
} from './endpoints/types';
