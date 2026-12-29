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
	weatherstackEndpointMeta,
	weatherstackEndpointSchemas,
	weatherstackEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { WeatherstackSchema } from './schema';

export const weatherstackAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type WeatherstackPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: WeatherstackPlugin<WeatherstackPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof weatherstackEndpoints>;
};

export type WeatherstackContext = CorsairPluginContext<
	typeof WeatherstackSchema,
	WeatherstackPluginOptions,
	undefined,
	typeof weatherstackAuthConfig
>;
export type WeatherstackBoundEndpoints = BindEndpoints<
	typeof weatherstackEndpoints
>;

export type WeatherstackPlugin<T extends WeatherstackPluginOptions> =
	CorsairPlugin<
		'weatherstack',
		typeof WeatherstackSchema,
		typeof weatherstackEndpoints,
		{},
		T,
		'api_key',
		typeof weatherstackAuthConfig
	>;

export { weatherstackEndpointSchemas };

// All factory settings are optional. The empty default needs the generic
// type because callers can narrow individual settings to literal values.
export function weatherstack<const T extends WeatherstackPluginOptions>(
	incoming: WeatherstackPluginOptions & T = {} as WeatherstackPluginOptions & T,
): WeatherstackPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'weatherstack',
		authConfig: weatherstackAuthConfig,
		schema: WeatherstackSchema,
		options,
		hooks: options.hooks,
		endpoints: weatherstackEndpoints,
		webhooks: {},
		endpointMeta: weatherstackEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof weatherstackEndpoints
		>,
		endpointSchemas: weatherstackEndpointSchemas,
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
	weatherstackEndpointInputSchemas,
	weatherstackEndpointOutputSchemas,
} from './endpoints/types';
