import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { resolveApiKey } from './client';

import {
	visualpingEndpointMeta,
	visualpingEndpointSchemas,
	visualpingEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { VisualpingSchema } from './schema';

export const visualpingAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type VisualpingPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: VisualpingPlugin<VisualpingPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof visualpingEndpoints>;
};

export type VisualpingContext = CorsairPluginContext<
	typeof VisualpingSchema,
	VisualpingPluginOptions,
	undefined,
	typeof visualpingAuthConfig
>;
export type VisualpingBoundEndpoints = BindEndpoints<
	typeof visualpingEndpoints
>;

export type VisualpingPlugin<T extends VisualpingPluginOptions> = CorsairPlugin<
	'visualping',
	typeof VisualpingSchema,
	typeof visualpingEndpoints,
	{},
	T,
	'api_key',
	typeof visualpingAuthConfig
>;

export { visualpingEndpointSchemas };

export function visualping<const T extends VisualpingPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: VisualpingPluginOptions & T = {} as VisualpingPluginOptions & T,
): VisualpingPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'visualping',
		authConfig: visualpingAuthConfig,
		schema: VisualpingSchema,
		options,
		hooks: options.hooks,
		endpoints: visualpingEndpoints,
		webhooks: {},
		endpointMeta: visualpingEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof visualpingEndpoints
		>,
		endpointSchemas: visualpingEndpointSchemas,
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
				VisualpingPluginOptions,
				typeof visualpingAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	visualpingEndpointInputSchemas,
	visualpingEndpointOutputSchemas,
} from './endpoints/types';
