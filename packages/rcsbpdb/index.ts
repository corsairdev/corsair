import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import {
	rcsbpdbEndpointMeta,
	rcsbpdbEndpointSchemas,
	rcsbpdbEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { RcsbPdbSchema } from './schema';

export { rcsbpdbEndpointMeta, rcsbpdbEndpointSchemas };
export type {
	RcsbPdbEndpointInputs,
	RcsbPdbEndpointOutputs,
} from './endpoints';
export {
	rcsbpdbEndpointInputSchemas,
	rcsbpdbEndpointOutputSchemas,
} from './endpoints/types';

export type RcsbPdbPluginOptions = {
	hooks?: RcsbPdbPlugin<RcsbPdbPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof rcsbpdbEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type RcsbPdbContext = CorsairPluginContext<
	typeof RcsbPdbSchema,
	RcsbPdbPluginOptions
>;
export type RcsbPdbBoundEndpoints = BindEndpoints<typeof rcsbpdbEndpoints>;
export type RcsbPdbPlugin<T extends RcsbPdbPluginOptions> = CorsairPlugin<
	'rcsbpdb',
	typeof RcsbPdbSchema,
	typeof rcsbpdbEndpoints,
	{},
	T,
	undefined
>;

export function rcsbpdb<const T extends RcsbPdbPluginOptions>(
	options: RcsbPdbPluginOptions & T = {} as RcsbPdbPluginOptions & T,
): RcsbPdbPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'rcsbpdb',
		schema: RcsbPdbSchema,
		options,
		hooks: options.hooks,
		endpoints: rcsbpdbEndpoints,
		webhooks: {},
		endpointSchemas: rcsbpdbEndpointSchemas,
		endpointMeta: rcsbpdbEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof rcsbpdbEndpoints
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
