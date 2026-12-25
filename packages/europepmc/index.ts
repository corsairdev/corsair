import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import {
	europePmcEndpointMeta,
	europePmcEndpointSchemas,
	europePmcEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { EuropePmcSchema } from './schema';

export { europePmcEndpointMeta, europePmcEndpointSchemas };
export type {
	EuropePmcEndpointInputs,
	EuropePmcEndpointOutputs,
} from './endpoints';
export {
	europePmcEndpointInputSchemas,
	europePmcEndpointOutputSchemas,
} from './endpoints/types';

export type EuropePmcPluginOptions = {
	hooks?: EuropePmcPlugin<EuropePmcPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof europePmcEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type EuropePmcContext = CorsairPluginContext<
	typeof EuropePmcSchema,
	EuropePmcPluginOptions
>;
export type EuropePmcBoundEndpoints = BindEndpoints<typeof europePmcEndpoints>;
export type EuropePmcPlugin<T extends EuropePmcPluginOptions> = CorsairPlugin<
	'europepmc',
	typeof EuropePmcSchema,
	typeof europePmcEndpoints,
	{},
	T,
	undefined
>;

export function europepmc<const T extends EuropePmcPluginOptions>(
	// Without options T is inferred as {}, which every caller may pass. TypeScript cannot check a default against T.
	options: EuropePmcPluginOptions & T = {} as EuropePmcPluginOptions & T,
): EuropePmcPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'europepmc',
		schema: EuropePmcSchema,
		options,
		hooks: options.hooks,
		endpoints: europePmcEndpoints,
		webhooks: {},
		endpointSchemas: europePmcEndpointSchemas,
		endpointMeta: europePmcEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof europePmcEndpoints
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
