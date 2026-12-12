import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'renders.createGraphic': endpointSchemas['renders.createGraphic'].input,
	'renders.createCarousel': endpointSchemas['renders.createCarousel'].input,
	'jobs.getStatus': endpointSchemas['jobs.getStatus'].input,
	'jobs.getResult': endpointSchemas['jobs.getResult'].input,
	'jobs.download': endpointSchemas['jobs.download'].input,
	'queue.getStats': endpointSchemas['queue.getStats'].input,
};
export const EndpointOutputSchemas = {
	'renders.createGraphic': endpointSchemas['renders.createGraphic'].output,
	'renders.createCarousel': endpointSchemas['renders.createCarousel'].output,
	'jobs.getStatus': endpointSchemas['jobs.getStatus'].output,
	'jobs.getResult': endpointSchemas['jobs.getResult'].output,
	'jobs.download': endpointSchemas['jobs.download'].output,
	'queue.getStats': endpointSchemas['queue.getStats'].output,
};
export type ContentdripsOperationId = keyof typeof EndpointInputSchemas;
export type ContentdripsEndpointInputs = {
	[K in ContentdripsOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type ContentdripsEndpointOutputs = {
	[K in ContentdripsOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
