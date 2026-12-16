import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'profiles.list': endpointSchemas['profiles.list'].input,
	'profiles.create': endpointSchemas['profiles.create'].input,
	'teamMembers.create': endpointSchemas['teamMembers.create'].input,
	'appointmentTypes.create': endpointSchemas['appointmentTypes.create'].input,
	'bookings.create': endpointSchemas['bookings.create'].input,
	'teamMembers.delete': endpointSchemas['teamMembers.delete'].input,
	'teamMembers.update': endpointSchemas['teamMembers.update'].input,
	'appointmentTypes.delete': endpointSchemas['appointmentTypes.delete'].input,
	'appointmentTypes.update': endpointSchemas['appointmentTypes.update'].input,
	'profiles.get': endpointSchemas['profiles.get'].input,
	'profiles.update': endpointSchemas['profiles.update'].input,
	'bookings.get': endpointSchemas['bookings.get'].input,
	'bookings.delete': endpointSchemas['bookings.delete'].input,
	'bookings.update': endpointSchemas['bookings.update'].input,
	'bookings.list': endpointSchemas['bookings.list'].input,
	'bookings.query': endpointSchemas['bookings.query'].input,
	'permissions.create': endpointSchemas['permissions.create'].input,
	'permissions.createMany': endpointSchemas['permissions.createMany'].input,
	'permissions.send': endpointSchemas['permissions.send'].input,
	'permissions.sendMany': endpointSchemas['permissions.sendMany'].input,
};
export const EndpointOutputSchemas = {
	'profiles.list': endpointSchemas['profiles.list'].output,
	'profiles.create': endpointSchemas['profiles.create'].output,
	'teamMembers.create': endpointSchemas['teamMembers.create'].output,
	'appointmentTypes.create': endpointSchemas['appointmentTypes.create'].output,
	'bookings.create': endpointSchemas['bookings.create'].output,
	'teamMembers.delete': endpointSchemas['teamMembers.delete'].output,
	'teamMembers.update': endpointSchemas['teamMembers.update'].output,
	'appointmentTypes.delete': endpointSchemas['appointmentTypes.delete'].output,
	'appointmentTypes.update': endpointSchemas['appointmentTypes.update'].output,
	'profiles.get': endpointSchemas['profiles.get'].output,
	'profiles.update': endpointSchemas['profiles.update'].output,
	'bookings.get': endpointSchemas['bookings.get'].output,
	'bookings.delete': endpointSchemas['bookings.delete'].output,
	'bookings.update': endpointSchemas['bookings.update'].output,
	'bookings.list': endpointSchemas['bookings.list'].output,
	'bookings.query': endpointSchemas['bookings.query'].output,
	'permissions.create': endpointSchemas['permissions.create'].output,
	'permissions.createMany': endpointSchemas['permissions.createMany'].output,
	'permissions.send': endpointSchemas['permissions.send'].output,
	'permissions.sendMany': endpointSchemas['permissions.sendMany'].output,
};
export type YouCanBookMeOperationId = keyof typeof EndpointInputSchemas;
export type YouCanBookMeEndpointInputs = {
	[K in YouCanBookMeOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type YouCanBookMeEndpointOutputs = {
	[K in YouCanBookMeOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
