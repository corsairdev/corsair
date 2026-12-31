import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import {
	gbifEndpointMeta,
	gbifEndpointSchemas,
	gbifEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { GbifSchema } from './schema';

export { gbifEndpointMeta, gbifEndpointSchemas };
export type { GbifEndpointInputs, GbifEndpointOutputs } from './endpoints';
export {
	gbifEndpointInputSchemas,
	gbifEndpointOutputSchemas,
} from './endpoints/types';

export type GbifPluginOptions = {
	hooks?: GbifPlugin<GbifPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof gbifEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type GbifContext = CorsairPluginContext<
	typeof GbifSchema,
	GbifPluginOptions
>;
export type GbifBoundEndpoints = BindEndpoints<typeof gbifEndpoints>;
export type GbifPlugin<T extends GbifPluginOptions> = CorsairPlugin<
	'gbif',
	typeof GbifSchema,
	typeof gbifEndpoints,
	{},
	T,
	undefined
>;

export function gbif<const T extends GbifPluginOptions>(
	options: GbifPluginOptions & T = {} as GbifPluginOptions & T,
): GbifPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'gbif',
		schema: GbifSchema,
		options,
		hooks: options.hooks,
		endpoints: gbifEndpoints,
		webhooks: {},
		endpointSchemas: gbifEndpointSchemas,
		endpointMeta: gbifEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof gbifEndpoints
		>,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
	};
}
