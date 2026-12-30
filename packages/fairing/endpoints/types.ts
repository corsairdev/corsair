import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'questions.list': endpointSchemas['questions.list'].input,
	'responses.list': endpointSchemas['responses.list'].input,
	'sources.createMany': endpointSchemas['sources.createMany'].input,
};
export const EndpointOutputSchemas = {
	'questions.list': endpointSchemas['questions.list'].output,
	'responses.list': endpointSchemas['responses.list'].output,
	'sources.createMany': endpointSchemas['sources.createMany'].output,
};
export type FairingOperationId = keyof typeof EndpointInputSchemas;
export type FairingEndpointInputs = {
	[K in FairingOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type FairingEndpointOutputs = {
	[K in FairingOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
