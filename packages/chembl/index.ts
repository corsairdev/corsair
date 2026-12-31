import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import {
	chemblEndpointMeta,
	chemblEndpointSchemas,
	chemblEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ChemblSchema } from './schema';

export { chemblEndpointMeta, chemblEndpointSchemas };
export type { ChemblEndpointInputs, ChemblEndpointOutputs } from './endpoints';
export {
	chemblEndpointInputSchemas,
	chemblEndpointOutputSchemas,
} from './endpoints/types';

export type ChemblPluginOptions = {
	hooks?: ChemblPlugin<ChemblPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof chemblEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type ChemblContext = CorsairPluginContext<
	typeof ChemblSchema,
	ChemblPluginOptions
>;
export type ChemblBoundEndpoints = BindEndpoints<typeof chemblEndpoints>;
export type ChemblPlugin<T extends ChemblPluginOptions> = CorsairPlugin<
	'chembl',
	typeof ChemblSchema,
	typeof chemblEndpoints,
	{},
	T,
	undefined
>;

export function chembl<const T extends ChemblPluginOptions>(
	// Without options T is inferred as {}, which every caller may pass. TypeScript cannot check a default against T.
	options: ChemblPluginOptions & T = {} as ChemblPluginOptions & T,
): ChemblPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'chembl',
		schema: ChemblSchema,
		options,
		hooks: options.hooks,
		endpoints: chemblEndpoints,
		webhooks: {},
		endpointSchemas: chemblEndpointSchemas,
		endpointMeta: chemblEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof chemblEndpoints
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
