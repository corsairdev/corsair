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
	fredEndpointMeta,
	fredEndpointSchemas,
	fredEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { FREDSchema } from './schema';

export const fredAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type FREDPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: FREDPlugin<FREDPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof fredEndpoints>;
};

export type FREDContext = CorsairPluginContext<
	typeof FREDSchema,
	FREDPluginOptions,
	undefined,
	typeof fredAuthConfig
>;
export type FREDBoundEndpoints = BindEndpoints<typeof fredEndpoints>;

export type FREDPlugin<T extends FREDPluginOptions> = CorsairPlugin<
	'fred',
	typeof FREDSchema,
	typeof fredEndpoints,
	{},
	T,
	'api_key',
	typeof fredAuthConfig
>;

export { fredEndpointSchemas };

// All plugin options are optional. The empty default needs the same generic
// type as supplied options so callers keep their inferred hook types.
export function fred<const T extends FREDPluginOptions>(
	incoming: FREDPluginOptions & T = {} as FREDPluginOptions & T,
): FREDPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'fred',
		authConfig: fredAuthConfig,
		schema: FREDSchema,
		options,
		hooks: options.hooks,
		endpoints: fredEndpoints,
		webhooks: {},
		endpointMeta: fredEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof fredEndpoints
		>,
		endpointSchemas: fredEndpointSchemas,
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
			ctx: KeyBuilderContext<FREDPluginOptions, typeof fredAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	fredEndpointInputSchemas,
	fredEndpointOutputSchemas,
} from './endpoints/types';
