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
	iterableEndpointMeta,
	iterableEndpointSchemas,
	iterableEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { IterableSchema } from './schema';

export const iterableAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type IterablePluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: IterablePlugin<IterablePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof iterableEndpoints>;
};

export type IterableContext = CorsairPluginContext<
	typeof IterableSchema,
	IterablePluginOptions,
	undefined,
	typeof iterableAuthConfig
>;
export type IterableBoundEndpoints = BindEndpoints<typeof iterableEndpoints>;

export type IterablePlugin<T extends IterablePluginOptions> = CorsairPlugin<
	'iterable',
	typeof IterableSchema,
	typeof iterableEndpoints,
	{},
	T,
	'api_key',
	typeof iterableAuthConfig
>;

export { iterableEndpointSchemas };

export function iterable<const T extends IterablePluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: IterablePluginOptions & T = {} as IterablePluginOptions & T,
): IterablePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'iterable',
		authConfig: iterableAuthConfig,
		schema: IterableSchema,
		options,
		hooks: options.hooks,
		endpoints: iterableEndpoints,
		webhooks: {},
		endpointMeta: iterableEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof iterableEndpoints
		>,
		endpointSchemas: iterableEndpointSchemas,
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
			ctx: KeyBuilderContext<IterablePluginOptions, typeof iterableAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	iterableEndpointInputSchemas,
	iterableEndpointOutputSchemas,
} from './endpoints/types';
