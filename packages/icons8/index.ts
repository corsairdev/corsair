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
	icons8EndpointMeta,
	icons8EndpointSchemas,
	icons8Endpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { Icons8Schema } from './schema';

export const icons8AuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type Icons8PluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: Icons8Plugin<Icons8PluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof icons8Endpoints>;
};

export type Icons8Context = CorsairPluginContext<
	typeof Icons8Schema,
	Icons8PluginOptions,
	undefined,
	typeof icons8AuthConfig
>;
export type Icons8BoundEndpoints = BindEndpoints<typeof icons8Endpoints>;

export type Icons8Plugin<T extends Icons8PluginOptions> = CorsairPlugin<
	'icons8',
	typeof Icons8Schema,
	typeof icons8Endpoints,
	{},
	T,
	'api_key',
	typeof icons8AuthConfig
>;

export { icons8EndpointSchemas };

export function icons8<const T extends Icons8PluginOptions>(
	incoming?: Icons8PluginOptions & T,
): Icons8Plugin<T>;
export function icons8(
	incoming: Icons8PluginOptions = {},
): Icons8Plugin<Icons8PluginOptions> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'icons8',
		authConfig: icons8AuthConfig,
		schema: Icons8Schema,
		options,
		hooks: options.hooks,
		endpoints: icons8Endpoints,
		webhooks: {},
		endpointMeta: icons8EndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof icons8Endpoints
		>,
		endpointSchemas: icons8EndpointSchemas,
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
	icons8EndpointInputSchemas,
	icons8EndpointOutputSchemas,
} from './endpoints/types';
