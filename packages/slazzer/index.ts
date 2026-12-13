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
	slazzerEndpointMeta,
	slazzerEndpointSchemas,
	slazzerEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SlazzerSchema } from './schema';

export const slazzerAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SlazzerPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: SlazzerPlugin<SlazzerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof slazzerEndpoints>;
};

export type SlazzerContext = CorsairPluginContext<
	typeof SlazzerSchema,
	SlazzerPluginOptions,
	undefined,
	typeof slazzerAuthConfig
>;
export type SlazzerBoundEndpoints = BindEndpoints<typeof slazzerEndpoints>;

export type SlazzerPlugin<T extends SlazzerPluginOptions> = CorsairPlugin<
	'slazzer',
	typeof SlazzerSchema,
	typeof slazzerEndpoints,
	{},
	T,
	'api_key',
	typeof slazzerAuthConfig
>;

export { slazzerEndpointSchemas };

// All factory settings are optional. The empty default needs the generic
// type because callers can narrow individual settings to literal values.
export function slazzer<const T extends SlazzerPluginOptions>(
	incoming: SlazzerPluginOptions & T = {} as SlazzerPluginOptions & T,
): SlazzerPlugin<T> {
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
		id: 'slazzer',
		authConfig: slazzerAuthConfig,
		schema: SlazzerSchema,
		options,
		hooks: options.hooks,
		endpoints: slazzerEndpoints,
		webhooks: {},
		endpointMeta: slazzerEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof slazzerEndpoints
		>,
		endpointSchemas: slazzerEndpointSchemas,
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
	slazzerEndpointInputSchemas,
	slazzerEndpointOutputSchemas,
} from './endpoints/types';
