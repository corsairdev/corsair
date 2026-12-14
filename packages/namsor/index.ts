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
	namsorEndpointMeta,
	namsorEndpointSchemas,
	namsorEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { NamsorSchema } from './schema';

export const namsorAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type NamsorPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: NamsorPlugin<NamsorPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof namsorEndpoints>;
};

export type NamsorContext = CorsairPluginContext<
	typeof NamsorSchema,
	NamsorPluginOptions,
	undefined,
	typeof namsorAuthConfig
>;
export type NamsorBoundEndpoints = BindEndpoints<typeof namsorEndpoints>;

export type NamsorPlugin<T extends NamsorPluginOptions> = CorsairPlugin<
	'namsor',
	typeof NamsorSchema,
	typeof namsorEndpoints,
	{},
	T,
	'api_key',
	typeof namsorAuthConfig
>;

export { namsorEndpointSchemas };

// All plugin options are optional. TypeScript cannot infer the caller’s narrower
// option type from an omitted argument, so only the empty default needs a cast.
export function namsor<const T extends NamsorPluginOptions>(
	incoming: NamsorPluginOptions & T = {} as NamsorPluginOptions & T,
): NamsorPlugin<T> {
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
		id: 'namsor',
		authConfig: namsorAuthConfig,
		schema: NamsorSchema,
		options,
		hooks: options.hooks,
		endpoints: namsorEndpoints,
		webhooks: {},
		endpointMeta: namsorEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof namsorEndpoints
		>,
		endpointSchemas: namsorEndpointSchemas,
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
	namsorEndpointInputSchemas,
	namsorEndpointOutputSchemas,
} from './endpoints/types';
