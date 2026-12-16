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
	deepimageEndpointMeta,
	deepimageEndpointSchemas,
	deepimageEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { DeepImageSchema } from './schema';

export const deepimageAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DeepImagePluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: DeepImagePlugin<DeepImagePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof deepimageEndpoints>;
};

export type DeepImageContext = CorsairPluginContext<
	typeof DeepImageSchema,
	DeepImagePluginOptions,
	undefined,
	typeof deepimageAuthConfig
>;
export type DeepImageBoundEndpoints = BindEndpoints<typeof deepimageEndpoints>;

export type DeepImagePlugin<T extends DeepImagePluginOptions> = CorsairPlugin<
	'deepimage',
	typeof DeepImageSchema,
	typeof deepimageEndpoints,
	{},
	T,
	'api_key',
	typeof deepimageAuthConfig
>;

export { deepimageEndpointSchemas };

// All plugin options are optional. TypeScript cannot infer the caller’s narrower
// option type from an omitted argument, so only the empty default needs a cast.
export function deepimage<const T extends DeepImagePluginOptions>(
	incoming: DeepImagePluginOptions & T = {} as DeepImagePluginOptions & T,
): DeepImagePlugin<T> {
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
		id: 'deepimage',
		authConfig: deepimageAuthConfig,
		schema: DeepImageSchema,
		options,
		hooks: options.hooks,
		endpoints: deepimageEndpoints,
		webhooks: {},
		endpointMeta: deepimageEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof deepimageEndpoints
		>,
		endpointSchemas: deepimageEndpointSchemas,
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
	deepimageEndpointInputSchemas,
	deepimageEndpointOutputSchemas,
} from './endpoints/types';
