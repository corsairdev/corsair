import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import {
	uniprotEndpointMeta,
	uniprotEndpointSchemas,
	uniprotEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { UniProtSchema } from './schema';

export { uniprotEndpointMeta, uniprotEndpointSchemas };
export type {
	UniProtEndpointInputs,
	UniProtEndpointOutputs,
} from './endpoints';
export {
	uniprotEndpointInputSchemas,
	uniprotEndpointOutputSchemas,
} from './endpoints/types';

export type UniProtPluginOptions = {
	hooks?: UniProtPlugin<UniProtPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof uniprotEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type UniProtContext = CorsairPluginContext<
	typeof UniProtSchema,
	UniProtPluginOptions
>;
export type UniProtBoundEndpoints = BindEndpoints<typeof uniprotEndpoints>;
export type UniProtPlugin<T extends UniProtPluginOptions> = CorsairPlugin<
	'uniprot',
	typeof UniProtSchema,
	typeof uniprotEndpoints,
	{},
	T,
	undefined
>;

export function uniprot<const T extends UniProtPluginOptions>(
	options: UniProtPluginOptions & T = {} as UniProtPluginOptions & T,
): UniProtPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'uniprot',
		schema: UniProtSchema,
		options,
		hooks: options.hooks,
		endpoints: uniprotEndpoints,
		webhooks: {},
		endpointSchemas: uniprotEndpointSchemas,
		endpointMeta: uniprotEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof uniprotEndpoints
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
