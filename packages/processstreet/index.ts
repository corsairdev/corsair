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
	processstreetEndpointMeta,
	processstreetEndpointSchemas,
	processstreetEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ProcessStreetSchema } from './schema';

export const processstreetAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ProcessStreetPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: ProcessStreetPlugin<ProcessStreetPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof processstreetEndpoints>;
};

export type ProcessStreetContext = CorsairPluginContext<
	typeof ProcessStreetSchema,
	ProcessStreetPluginOptions,
	undefined,
	typeof processstreetAuthConfig
>;
export type ProcessStreetBoundEndpoints = BindEndpoints<
	typeof processstreetEndpoints
>;

export type ProcessStreetPlugin<T extends ProcessStreetPluginOptions> =
	CorsairPlugin<
		'processstreet',
		typeof ProcessStreetSchema,
		typeof processstreetEndpoints,
		{},
		T,
		'api_key',
		typeof processstreetAuthConfig
	>;

export { processstreetEndpointSchemas };

// All plugin options are optional. TypeScript cannot infer the caller’s narrower
// option type from an omitted argument, so only the empty default needs a cast.
export function processstreet<const T extends ProcessStreetPluginOptions>(
	incoming: ProcessStreetPluginOptions & T = {} as ProcessStreetPluginOptions &
		T,
): ProcessStreetPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'processstreet',
		authConfig: processstreetAuthConfig,
		schema: ProcessStreetSchema,
		options,
		hooks: options.hooks,
		endpoints: processstreetEndpoints,
		webhooks: {},
		endpointMeta:
			processstreetEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof processstreetEndpoints
			>,
		endpointSchemas: processstreetEndpointSchemas,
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
	processstreetEndpointInputSchemas,
	processstreetEndpointOutputSchemas,
} from './endpoints/types';
