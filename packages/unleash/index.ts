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
	unleashEndpointMeta,
	unleashEndpointSchemas,
	unleashEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { UnleashSchema } from './schema';

export const unleashAuthConfig = {
	api_key: { account: ['instance'] },
} as const satisfies PluginAuthConfig;

export type UnleashPluginOptions = {
	authType?: 'api_key';
	key?: string;
	instance?: string;
	hooks?: UnleashPlugin<UnleashPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof unleashEndpoints>;
};

export type UnleashContext = CorsairPluginContext<
	typeof UnleashSchema,
	UnleashPluginOptions,
	undefined,
	typeof unleashAuthConfig
>;
export type UnleashBoundEndpoints = BindEndpoints<typeof unleashEndpoints>;

export type UnleashPlugin<T extends UnleashPluginOptions> = CorsairPlugin<
	'unleash',
	typeof UnleashSchema,
	typeof unleashEndpoints,
	{},
	T,
	'api_key',
	typeof unleashAuthConfig
>;

export { unleashEndpointSchemas };

export function unleash<const T extends UnleashPluginOptions>(
	incoming?: UnleashPluginOptions & T,
): UnleashPlugin<T>;
export function unleash(
	incoming: UnleashPluginOptions = {},
): UnleashPlugin<UnleashPluginOptions> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'unleash',
		authConfig: unleashAuthConfig,
		schema: UnleashSchema,
		options,
		hooks: options.hooks,
		endpoints: unleashEndpoints,
		webhooks: {},
		endpointMeta: unleashEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof unleashEndpoints
		>,
		endpointSchemas: unleashEndpointSchemas,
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
	unleashEndpointInputSchemas,
	unleashEndpointOutputSchemas,
} from './endpoints/types';
