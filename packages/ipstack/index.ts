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
	ipstackEndpointMeta,
	ipstackEndpointSchemas,
	ipstackEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { IPstackSchema } from './schema';

export const ipstackAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type IPstackPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: IPstackPlugin<IPstackPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ipstackEndpoints>;
};

export type IPstackContext = CorsairPluginContext<
	typeof IPstackSchema,
	IPstackPluginOptions,
	undefined,
	typeof ipstackAuthConfig
>;
export type IPstackBoundEndpoints = BindEndpoints<typeof ipstackEndpoints>;

export type IPstackPlugin<T extends IPstackPluginOptions> = CorsairPlugin<
	'ipstack',
	typeof IPstackSchema,
	typeof ipstackEndpoints,
	{},
	T,
	'api_key',
	typeof ipstackAuthConfig
>;

export { ipstackEndpointSchemas };

// All factory settings are optional. The empty default needs the generic
// type because callers can narrow individual settings to literal values.
export function ipstack<const T extends IPstackPluginOptions>(
	incoming: IPstackPluginOptions & T = {} as IPstackPluginOptions & T,
): IPstackPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ipstack',
		authConfig: ipstackAuthConfig,
		schema: IPstackSchema,
		options,
		hooks: options.hooks,
		endpoints: ipstackEndpoints,
		webhooks: {},
		endpointMeta: ipstackEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof ipstackEndpoints
		>,
		endpointSchemas: ipstackEndpointSchemas,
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
	ipstackEndpointInputSchemas,
	ipstackEndpointOutputSchemas,
} from './endpoints/types';
