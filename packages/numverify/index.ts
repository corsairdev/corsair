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
	numverifyEndpointMeta,
	numverifyEndpointSchemas,
	numverifyEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { NumverifySchema } from './schema';

export const numverifyAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type NumverifyPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: NumverifyPlugin<NumverifyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof numverifyEndpoints>;
};

export type NumverifyContext = CorsairPluginContext<
	typeof NumverifySchema,
	NumverifyPluginOptions,
	undefined,
	typeof numverifyAuthConfig
>;
export type NumverifyBoundEndpoints = BindEndpoints<typeof numverifyEndpoints>;

export type NumverifyPlugin<T extends NumverifyPluginOptions> = CorsairPlugin<
	'numverify',
	typeof NumverifySchema,
	typeof numverifyEndpoints,
	{},
	T,
	'api_key',
	typeof numverifyAuthConfig
>;

export { numverifyEndpointSchemas };

// All factory settings are optional. The empty default needs the generic
// type because callers can narrow individual settings to literal values.
export function numverify<const T extends NumverifyPluginOptions>(
	incoming: NumverifyPluginOptions & T = {} as NumverifyPluginOptions & T,
): NumverifyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'numverify',
		authConfig: numverifyAuthConfig,
		schema: NumverifySchema,
		options,
		hooks: options.hooks,
		endpoints: numverifyEndpoints,
		webhooks: {},
		endpointMeta: numverifyEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof numverifyEndpoints
		>,
		endpointSchemas: numverifyEndpointSchemas,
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
	numverifyEndpointInputSchemas,
	numverifyEndpointOutputSchemas,
} from './endpoints/types';
