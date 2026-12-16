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
	gradiumEndpointMeta,
	gradiumEndpointSchemas,
	gradiumEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { GradiumSchema } from './schema';

export const gradiumAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type GradiumPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: GradiumPlugin<GradiumPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof gradiumEndpoints>;
};

export type GradiumContext = CorsairPluginContext<
	typeof GradiumSchema,
	GradiumPluginOptions,
	undefined,
	typeof gradiumAuthConfig
>;
export type GradiumBoundEndpoints = BindEndpoints<typeof gradiumEndpoints>;

export type GradiumPlugin<T extends GradiumPluginOptions> = CorsairPlugin<
	'gradium',
	typeof GradiumSchema,
	typeof gradiumEndpoints,
	{},
	T,
	'api_key',
	typeof gradiumAuthConfig
>;

export { gradiumEndpointSchemas };

export function gradium<const T extends GradiumPluginOptions>(
	// All options are optional. The empty default needs an assertion because
	// TypeScript cannot infer the caller's literal options type T from {}.
	incoming: GradiumPluginOptions & T = {} as GradiumPluginOptions & T,
): GradiumPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'gradium',
		authConfig: gradiumAuthConfig,
		schema: GradiumSchema,
		options,
		hooks: options.hooks,
		endpoints: gradiumEndpoints,
		webhooks: {},
		endpointMeta: gradiumEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof gradiumEndpoints
		>,
		endpointSchemas: gradiumEndpointSchemas,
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
			ctx: KeyBuilderContext<GradiumPluginOptions, typeof gradiumAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	gradiumEndpointInputSchemas,
	gradiumEndpointOutputSchemas,
} from './endpoints/types';
