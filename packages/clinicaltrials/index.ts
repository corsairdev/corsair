import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import {
	clinicaltrialsEndpointMeta,
	clinicaltrialsEndpointSchemas,
	clinicaltrialsEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ClinicalTrialsSchema } from './schema';

export { clinicaltrialsEndpointMeta, clinicaltrialsEndpointSchemas };
export type {
	ClinicalTrialsEndpointInputs,
	ClinicalTrialsEndpointOutputs,
} from './endpoints';
export {
	clinicaltrialsEndpointInputSchemas,
	clinicaltrialsEndpointOutputSchemas,
} from './endpoints/types';

export type ClinicalTrialsPluginOptions = {
	hooks?: ClinicalTrialsPlugin<ClinicalTrialsPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof clinicaltrialsEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type ClinicalTrialsContext = CorsairPluginContext<
	typeof ClinicalTrialsSchema,
	ClinicalTrialsPluginOptions
>;
export type ClinicalTrialsBoundEndpoints = BindEndpoints<
	typeof clinicaltrialsEndpoints
>;
export type ClinicalTrialsPlugin<T extends ClinicalTrialsPluginOptions> =
	CorsairPlugin<
		'clinicaltrials',
		typeof ClinicalTrialsSchema,
		typeof clinicaltrialsEndpoints,
		{},
		T,
		undefined
	>;

export function clinicaltrials<const T extends ClinicalTrialsPluginOptions>(
	options: ClinicalTrialsPluginOptions & T = {} as ClinicalTrialsPluginOptions &
		T,
): ClinicalTrialsPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'clinicaltrials',
		schema: ClinicalTrialsSchema,
		options,
		hooks: options.hooks,
		endpoints: clinicaltrialsEndpoints,
		webhooks: {},
		endpointSchemas: clinicaltrialsEndpointSchemas,
		endpointMeta:
			clinicaltrialsEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof clinicaltrialsEndpoints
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
