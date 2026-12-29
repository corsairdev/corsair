import type { z } from 'zod';
import { endpointSchemas } from './catalog';

export const EndpointInputSchemas = {
	'activity.check': endpointSchemas['activity.check'].input,
	'activity.intelligence': endpointSchemas['activity.intelligence'].input,
};
export const EndpointOutputSchemas = {
	'activity.check': endpointSchemas['activity.check'].output,
	'activity.intelligence': endpointSchemas['activity.intelligence'].output,
};

export type LinkedpulseOperationId = keyof typeof EndpointInputSchemas;
export type LinkedpulseEndpointInputs = {
	[Id in LinkedpulseOperationId]: z.input<(typeof EndpointInputSchemas)[Id]>;
};
export type LinkedpulseEndpointOutputs = {
	[Id in LinkedpulseOperationId]: z.output<(typeof EndpointOutputSchemas)[Id]>;
};
