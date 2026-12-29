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
	positionstackEndpointMeta,
	positionstackEndpointSchemas,
	positionstackEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { PositionstackSchema } from './schema';

export const positionstackAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type PositionstackPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: PositionstackPlugin<PositionstackPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof positionstackEndpoints>;
};

export type PositionstackContext = CorsairPluginContext<
	typeof PositionstackSchema,
	PositionstackPluginOptions,
	undefined,
	typeof positionstackAuthConfig
>;
export type PositionstackBoundEndpoints = BindEndpoints<
	typeof positionstackEndpoints
>;

export type PositionstackPlugin<T extends PositionstackPluginOptions> =
	CorsairPlugin<
		'positionstack',
		typeof PositionstackSchema,
		typeof positionstackEndpoints,
		{},
		T,
		'api_key',
		typeof positionstackAuthConfig
	>;

export { positionstackEndpointSchemas };

// All factory settings are optional. The empty default needs the generic
// type because callers can narrow individual settings to literal values.
export function positionstack<const T extends PositionstackPluginOptions>(
	incoming: PositionstackPluginOptions & T = {} as PositionstackPluginOptions &
		T,
): PositionstackPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'positionstack',
		authConfig: positionstackAuthConfig,
		schema: PositionstackSchema,
		options,
		hooks: options.hooks,
		endpoints: positionstackEndpoints,
		webhooks: {},
		endpointMeta:
			positionstackEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof positionstackEndpoints
			>,
		endpointSchemas: positionstackEndpointSchemas,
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
	positionstackEndpointInputSchemas,
	positionstackEndpointOutputSchemas,
} from './endpoints/types';
