import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'altText.generate': endpointSchemas['altText.generate'].input,
	'account.get': endpointSchemas['account.get'].input,
};
export const EndpointOutputSchemas = {
	'altText.generate': endpointSchemas['altText.generate'].output,
	'account.get': endpointSchemas['account.get'].output,
};
export type AlttextlabOperationId = keyof typeof EndpointInputSchemas;
export type AlttextlabEndpointInputs = {
	[K in AlttextlabOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type AlttextlabEndpointOutputs = {
	[K in AlttextlabOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
