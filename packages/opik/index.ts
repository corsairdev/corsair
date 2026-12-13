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
	opikEndpointMeta,
	opikEndpointSchemas,
	opikEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { OpikSchema } from './schema';

export const opikAuthConfig = {
	api_key: { account: ['workspace'] },
} as const satisfies PluginAuthConfig;

export type OpikPluginOptions = {
	authType?: 'api_key';
	key?: string;
	workspace?: string;
	hooks?: OpikPlugin<OpikPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof opikEndpoints>;
};

export type OpikContext = CorsairPluginContext<
	typeof OpikSchema,
	OpikPluginOptions,
	undefined,
	typeof opikAuthConfig
>;
export type OpikBoundEndpoints = BindEndpoints<typeof opikEndpoints>;

export type OpikPlugin<T extends OpikPluginOptions> = CorsairPlugin<
	'opik',
	typeof OpikSchema,
	typeof opikEndpoints,
	{},
	T,
	'api_key',
	typeof opikAuthConfig
>;

export { opikEndpointSchemas };

export function opik<const T extends OpikPluginOptions>(
	incoming?: OpikPluginOptions & T,
): OpikPlugin<T>;
export function opik(
	incoming: OpikPluginOptions = {},
): OpikPlugin<OpikPluginOptions> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'opik',
		authConfig: opikAuthConfig,
		schema: OpikSchema,
		options,
		hooks: options.hooks,
		endpoints: opikEndpoints,
		webhooks: {},
		endpointMeta: opikEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof opikEndpoints
		>,
		endpointSchemas: opikEndpointSchemas,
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
	opikEndpointInputSchemas,
	opikEndpointOutputSchemas,
} from './endpoints/types';
