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
	predicthqEndpointMeta,
	predicthqEndpointSchemas,
	predicthqEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { PredictHQSchema } from './schema';

export const predicthqAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type PredictHQPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: PredictHQPlugin<PredictHQPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof predicthqEndpoints>;
};

export type PredictHQContext = CorsairPluginContext<
	typeof PredictHQSchema,
	PredictHQPluginOptions,
	undefined,
	typeof predicthqAuthConfig
>;
export type PredictHQBoundEndpoints = BindEndpoints<typeof predicthqEndpoints>;

export type PredictHQPlugin<T extends PredictHQPluginOptions> = CorsairPlugin<
	'predicthq',
	typeof PredictHQSchema,
	typeof predicthqEndpoints,
	{},
	T,
	'api_key',
	typeof predicthqAuthConfig
>;

export { predicthqEndpointSchemas };

// All plugin options are optional. The empty default needs the same generic
// type as supplied options so callers keep their inferred hook types.
export function predicthq<const T extends PredictHQPluginOptions>(
	incoming: PredictHQPluginOptions & T = {} as PredictHQPluginOptions & T,
): PredictHQPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'predicthq',
		authConfig: predicthqAuthConfig,
		schema: PredictHQSchema,
		options,
		hooks: options.hooks,
		endpoints: predicthqEndpoints,
		webhooks: {},
		endpointMeta: predicthqEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof predicthqEndpoints
		>,
		endpointSchemas: predicthqEndpointSchemas,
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
				PredictHQPluginOptions,
				typeof predicthqAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	predicthqEndpointInputSchemas,
	predicthqEndpointOutputSchemas,
} from './endpoints/types';
