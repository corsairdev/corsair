import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import {
	ensemblEndpointMeta,
	ensemblEndpointSchemas,
	ensemblEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { EnsemblSchema } from './schema';

export { ensemblEndpointMeta, ensemblEndpointSchemas };
export type {
	EnsemblEndpointInputs,
	EnsemblEndpointOutputs,
} from './endpoints';
export {
	ensemblEndpointInputSchemas,
	ensemblEndpointOutputSchemas,
} from './endpoints/types';

export type EnsemblPluginOptions = {
	hooks?: EnsemblPlugin<EnsemblPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof ensemblEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type EnsemblContext = CorsairPluginContext<
	typeof EnsemblSchema,
	EnsemblPluginOptions
>;
export type EnsemblBoundEndpoints = BindEndpoints<typeof ensemblEndpoints>;
export type EnsemblPlugin<T extends EnsemblPluginOptions> = CorsairPlugin<
	'ensembl',
	typeof EnsemblSchema,
	typeof ensemblEndpoints,
	{},
	T,
	undefined
>;

export function ensembl<const T extends EnsemblPluginOptions>(
	// Without options T is inferred as {}, which every caller may pass. TypeScript cannot check a default against T.
	options: EnsemblPluginOptions & T = {} as EnsemblPluginOptions & T,
): EnsemblPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ensembl',
		schema: EnsemblSchema,
		options,
		hooks: options.hooks,
		endpoints: ensemblEndpoints,
		webhooks: {},
		endpointSchemas: ensemblEndpointSchemas,
		endpointMeta: ensemblEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof ensemblEndpoints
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
