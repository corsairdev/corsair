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
	dixaEndpointMeta,
	dixaEndpointSchemas,
	dixaEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { DixaSchema } from './schema';

export const dixaAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DixaPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: DixaPlugin<DixaPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dixaEndpoints>;
};

export type DixaContext = CorsairPluginContext<
	typeof DixaSchema,
	DixaPluginOptions,
	undefined,
	typeof dixaAuthConfig
>;
export type DixaBoundEndpoints = BindEndpoints<typeof dixaEndpoints>;

export type DixaPlugin<T extends DixaPluginOptions> = CorsairPlugin<
	'dixa',
	typeof DixaSchema,
	typeof dixaEndpoints,
	{},
	T,
	'api_key',
	typeof dixaAuthConfig
>;

export { dixaEndpointSchemas };

export function dixa<const T extends DixaPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: DixaPluginOptions & T = {} as DixaPluginOptions & T,
): DixaPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'dixa',
		authConfig: dixaAuthConfig,
		schema: DixaSchema,
		options,
		hooks: options.hooks,
		endpoints: dixaEndpoints,
		webhooks: {},
		endpointMeta: dixaEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof dixaEndpoints
		>,
		endpointSchemas: dixaEndpointSchemas,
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
			ctx: KeyBuilderContext<DixaPluginOptions, typeof dixaAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	dixaEndpointInputSchemas,
	dixaEndpointOutputSchemas,
} from './endpoints/types';
