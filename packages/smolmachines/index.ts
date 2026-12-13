import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { resolveApiKey } from './client';

import {
	smolmachinesEndpointMeta,
	smolmachinesEndpointSchemas,
	smolmachinesEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SmolMachinesSchema } from './schema';

export const smolmachinesAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SmolMachinesPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: SmolMachinesPlugin<SmolMachinesPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof smolmachinesEndpoints>;
};

export type SmolMachinesContext = CorsairPluginContext<
	typeof SmolMachinesSchema,
	SmolMachinesPluginOptions,
	undefined,
	typeof smolmachinesAuthConfig
>;
export type SmolMachinesBoundEndpoints = BindEndpoints<
	typeof smolmachinesEndpoints
>;

export type SmolMachinesPlugin<T extends SmolMachinesPluginOptions> =
	CorsairPlugin<
		'smolmachines',
		typeof SmolMachinesSchema,
		typeof smolmachinesEndpoints,
		{},
		T,
		'api_key',
		typeof smolmachinesAuthConfig
	>;

export { smolmachinesEndpointSchemas };

export function smolmachines<const T extends SmolMachinesPluginOptions>(
	// All options are optional. The empty default needs an assertion because
	// TypeScript cannot infer the caller's literal options type T from {}.
	incoming: SmolMachinesPluginOptions & T = {} as SmolMachinesPluginOptions & T,
): SmolMachinesPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'smolmachines',
		authConfig: smolmachinesAuthConfig,
		schema: SmolMachinesSchema,
		options,
		hooks: options.hooks,
		endpoints: smolmachinesEndpoints,
		webhooks: {},
		endpointMeta: smolmachinesEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof smolmachinesEndpoints
		>,
		endpointSchemas: smolmachinesEndpointSchemas,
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
		keyBuilder: async (
			ctx: KeyBuilderContext<
				SmolMachinesPluginOptions,
				typeof smolmachinesAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	smolmachinesEndpointInputSchemas,
	smolmachinesEndpointOutputSchemas,
} from './endpoints/types';
