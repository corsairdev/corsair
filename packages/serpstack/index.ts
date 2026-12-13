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
	serpstackEndpointMeta,
	serpstackEndpointSchemas,
	serpstackEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SerpstackSchema } from './schema';

export const serpstackAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SerpstackPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: SerpstackPlugin<SerpstackPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof serpstackEndpoints>;
};

export type SerpstackContext = CorsairPluginContext<
	typeof SerpstackSchema,
	SerpstackPluginOptions,
	undefined,
	typeof serpstackAuthConfig
>;
export type SerpstackBoundEndpoints = BindEndpoints<typeof serpstackEndpoints>;

export type SerpstackPlugin<T extends SerpstackPluginOptions> = CorsairPlugin<
	'serpstack',
	typeof SerpstackSchema,
	typeof serpstackEndpoints,
	{},
	T,
	'api_key',
	typeof serpstackAuthConfig
>;

export { serpstackEndpointSchemas };

export function serpstack<const T extends SerpstackPluginOptions>(
	// All options are optional. The empty default needs an assertion because
	// TypeScript cannot infer the caller's literal options type T from {}.
	incoming: SerpstackPluginOptions & T = {} as SerpstackPluginOptions & T,
): SerpstackPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'serpstack',
		authConfig: serpstackAuthConfig,
		schema: SerpstackSchema,
		options,
		hooks: options.hooks,
		endpoints: serpstackEndpoints,
		webhooks: {},
		endpointMeta: serpstackEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof serpstackEndpoints
		>,
		endpointSchemas: serpstackEndpointSchemas,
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
				SerpstackPluginOptions,
				typeof serpstackAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	serpstackEndpointInputSchemas,
	serpstackEndpointOutputSchemas,
} from './endpoints/types';
