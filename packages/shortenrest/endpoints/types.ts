import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'aliases.get': endpointSchemas['aliases.get'].input,
	'aliases.create': endpointSchemas['aliases.create'].input,
	'aliases.update': endpointSchemas['aliases.update'].input,
	'aliases.delete': endpointSchemas['aliases.delete'].input,
	'aliases.list': endpointSchemas['aliases.list'].input,
	'clicks.list': endpointSchemas['clicks.list'].input,
};
export const EndpointOutputSchemas = {
	'aliases.get': endpointSchemas['aliases.get'].output,
	'aliases.create': endpointSchemas['aliases.create'].output,
	'aliases.update': endpointSchemas['aliases.update'].output,
	'aliases.delete': endpointSchemas['aliases.delete'].output,
	'aliases.list': endpointSchemas['aliases.list'].output,
	'clicks.list': endpointSchemas['clicks.list'].output,
};
export type ShortenrestOperationId = keyof typeof EndpointInputSchemas;
export type ShortenrestEndpointInputs = {
	[K in ShortenrestOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type ShortenrestEndpointOutputs = {
	[K in ShortenrestOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
