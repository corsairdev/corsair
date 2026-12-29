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
	optimorouteEndpointMeta,
	optimorouteEndpointSchemas,
	optimorouteEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { OptimoRouteSchema } from './schema';

export const optimorouteAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type OptimoRoutePluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: OptimoRoutePlugin<OptimoRoutePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof optimorouteEndpoints>;
};

export type OptimoRouteContext = CorsairPluginContext<
	typeof OptimoRouteSchema,
	OptimoRoutePluginOptions,
	undefined,
	typeof optimorouteAuthConfig
>;
export type OptimoRouteBoundEndpoints = BindEndpoints<
	typeof optimorouteEndpoints
>;

export type OptimoRoutePlugin<T extends OptimoRoutePluginOptions> =
	CorsairPlugin<
		'optimoroute',
		typeof OptimoRouteSchema,
		typeof optimorouteEndpoints,
		{},
		T,
		'api_key',
		typeof optimorouteAuthConfig
	>;

export { optimorouteEndpointSchemas };

// All factory settings are optional. The empty default needs the generic
// type because callers can narrow individual settings to literal values.
export function optimoroute<const T extends OptimoRoutePluginOptions>(
	incoming: OptimoRoutePluginOptions & T = {} as OptimoRoutePluginOptions & T,
): OptimoRoutePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'optimoroute',
		authConfig: optimorouteAuthConfig,
		schema: OptimoRouteSchema,
		options,
		hooks: options.hooks,
		endpoints: optimorouteEndpoints,
		webhooks: {},
		endpointMeta: optimorouteEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof optimorouteEndpoints
		>,
		endpointSchemas: optimorouteEndpointSchemas,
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
	optimorouteEndpointInputSchemas,
	optimorouteEndpointOutputSchemas,
} from './endpoints/types';
