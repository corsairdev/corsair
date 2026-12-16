import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'channels.list': endpointSchemas['channels.list'].input,
	'channels.get': endpointSchemas['channels.get'].input,
	'channels.create': endpointSchemas['channels.create'].input,
	'channels.update': endpointSchemas['channels.update'].input,
	'channels.delete': endpointSchemas['channels.delete'].input,
	'notifications.send': endpointSchemas['notifications.send'].input,
};
export const EndpointOutputSchemas = {
	'channels.list': endpointSchemas['channels.list'].output,
	'channels.get': endpointSchemas['channels.get'].output,
	'channels.create': endpointSchemas['channels.create'].output,
	'channels.update': endpointSchemas['channels.update'].output,
	'channels.delete': endpointSchemas['channels.delete'].output,
	'notifications.send': endpointSchemas['notifications.send'].output,
};
export type PushinatorOperationId = keyof typeof EndpointInputSchemas;
export type PushinatorEndpointInputs = {
	[K in PushinatorOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type PushinatorEndpointOutputs = {
	[K in PushinatorOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
