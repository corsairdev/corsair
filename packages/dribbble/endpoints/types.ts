import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'users.getCurrent': endpointSchemas['users.getCurrent'].input,
	'shots.list': endpointSchemas['shots.list'].input,
	'shots.get': endpointSchemas['shots.get'].input,
	'shots.create': endpointSchemas['shots.create'].input,
	'shots.update': endpointSchemas['shots.update'].input,
	'shots.delete': endpointSchemas['shots.delete'].input,
	'attachments.create': endpointSchemas['attachments.create'].input,
	'attachments.delete': endpointSchemas['attachments.delete'].input,
	'projects.list': endpointSchemas['projects.list'].input,
	'projects.create': endpointSchemas['projects.create'].input,
	'projects.update': endpointSchemas['projects.update'].input,
	'projects.delete': endpointSchemas['projects.delete'].input,
	'jobs.create': endpointSchemas['jobs.create'].input,
	'jobs.update': endpointSchemas['jobs.update'].input,
	'jobs.get': endpointSchemas['jobs.get'].input,
};
export const EndpointOutputSchemas = {
	'users.getCurrent': endpointSchemas['users.getCurrent'].output,
	'shots.list': endpointSchemas['shots.list'].output,
	'shots.get': endpointSchemas['shots.get'].output,
	'shots.create': endpointSchemas['shots.create'].output,
	'shots.update': endpointSchemas['shots.update'].output,
	'shots.delete': endpointSchemas['shots.delete'].output,
	'attachments.create': endpointSchemas['attachments.create'].output,
	'attachments.delete': endpointSchemas['attachments.delete'].output,
	'projects.list': endpointSchemas['projects.list'].output,
	'projects.create': endpointSchemas['projects.create'].output,
	'projects.update': endpointSchemas['projects.update'].output,
	'projects.delete': endpointSchemas['projects.delete'].output,
	'jobs.create': endpointSchemas['jobs.create'].output,
	'jobs.update': endpointSchemas['jobs.update'].output,
	'jobs.get': endpointSchemas['jobs.get'].output,
};
export type DribbbleOperationId = keyof typeof EndpointInputSchemas;
export type DribbbleEndpointInputs = {
	[K in DribbbleOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type DribbbleEndpointOutputs = {
	[K in DribbbleOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
