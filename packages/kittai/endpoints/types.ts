import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'credentials.test': endpointSchemas['credentials.test'].input,
	'emails.find': endpointSchemas['emails.find'].input,
	'emails.verify': endpointSchemas['emails.verify'].input,
	'credits.getBalance': endpointSchemas['credits.getBalance'].input,
	'jobs.get': endpointSchemas['jobs.get'].input,
};
export const EndpointOutputSchemas = {
	'credentials.test': endpointSchemas['credentials.test'].output,
	'emails.find': endpointSchemas['emails.find'].output,
	'emails.verify': endpointSchemas['emails.verify'].output,
	'credits.getBalance': endpointSchemas['credits.getBalance'].output,
	'jobs.get': endpointSchemas['jobs.get'].output,
};
export type KittaiOperationId = keyof typeof EndpointInputSchemas;
export type KittaiEndpointInputs = {
	[K in KittaiOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type KittaiEndpointOutputs = {
	[K in KittaiOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
