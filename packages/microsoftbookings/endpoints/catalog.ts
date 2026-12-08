// Generated with endpoints/operation-types.ts from MicrosoftBookings's OpenAPI spec:
// one entry per operation in microsoftbookings-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { microsoftbookingsSchemaEntry } from './openapi-schema';
import { createMicrosoftBookingsOperation as op } from './operations';

export const microsoftbookingsEndpointsNested = {
	appointments: {
		cancel: op('appointments.cancel'),
		create: op('appointments.create'),
		delete: op('appointments.delete'),
		get: op('appointments.get'),
		list: op('appointments.list'),
		listCalendarView: op('appointments.listCalendarView'),
		update: op('appointments.update'),
	},
	bookingBusinesses: {
		create: op('bookingBusinesses.create'),
		delete: op('bookingBusinesses.delete'),
		get: op('bookingBusinesses.get'),
		list: op('bookingBusinesses.list'),
		publish: op('bookingBusinesses.publish'),
		unpublish: op('bookingBusinesses.unpublish'),
		update: op('bookingBusinesses.update'),
	},
	customQuestions: {
		create: op('customQuestions.create'),
		delete: op('customQuestions.delete'),
		get: op('customQuestions.get'),
		list: op('customQuestions.list'),
		update: op('customQuestions.update'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		list: op('customers.list'),
		update: op('customers.update'),
	},
	services: {
		create: op('services.create'),
		delete: op('services.delete'),
		get: op('services.get'),
		list: op('services.list'),
		update: op('services.update'),
	},
	staffMembers: {
		create: op('staffMembers.create'),
		delete: op('staffMembers.delete'),
		get: op('staffMembers.get'),
		list: op('staffMembers.list'),
		update: op('staffMembers.update'),
	},
} as const;

export const microsoftbookingsEndpointSchemas = {
	'appointments.cancel': microsoftbookingsSchemaEntry('appointments.cancel'),
	'appointments.create': microsoftbookingsSchemaEntry('appointments.create'),
	'appointments.delete': microsoftbookingsSchemaEntry('appointments.delete'),
	'appointments.get': microsoftbookingsSchemaEntry('appointments.get'),
	'appointments.list': microsoftbookingsSchemaEntry('appointments.list'),
	'appointments.listCalendarView': microsoftbookingsSchemaEntry(
		'appointments.listCalendarView',
	),
	'appointments.update': microsoftbookingsSchemaEntry('appointments.update'),
	'bookingBusinesses.create': microsoftbookingsSchemaEntry(
		'bookingBusinesses.create',
	),
	'bookingBusinesses.delete': microsoftbookingsSchemaEntry(
		'bookingBusinesses.delete',
	),
	'bookingBusinesses.get': microsoftbookingsSchemaEntry(
		'bookingBusinesses.get',
	),
	'bookingBusinesses.list': microsoftbookingsSchemaEntry(
		'bookingBusinesses.list',
	),
	'bookingBusinesses.publish': microsoftbookingsSchemaEntry(
		'bookingBusinesses.publish',
	),
	'bookingBusinesses.unpublish': microsoftbookingsSchemaEntry(
		'bookingBusinesses.unpublish',
	),
	'bookingBusinesses.update': microsoftbookingsSchemaEntry(
		'bookingBusinesses.update',
	),
	'customQuestions.create': microsoftbookingsSchemaEntry(
		'customQuestions.create',
	),
	'customQuestions.delete': microsoftbookingsSchemaEntry(
		'customQuestions.delete',
	),
	'customQuestions.get': microsoftbookingsSchemaEntry('customQuestions.get'),
	'customQuestions.list': microsoftbookingsSchemaEntry('customQuestions.list'),
	'customQuestions.update': microsoftbookingsSchemaEntry(
		'customQuestions.update',
	),
	'customers.create': microsoftbookingsSchemaEntry('customers.create'),
	'customers.delete': microsoftbookingsSchemaEntry('customers.delete'),
	'customers.get': microsoftbookingsSchemaEntry('customers.get'),
	'customers.list': microsoftbookingsSchemaEntry('customers.list'),
	'customers.update': microsoftbookingsSchemaEntry('customers.update'),
	'services.create': microsoftbookingsSchemaEntry('services.create'),
	'services.delete': microsoftbookingsSchemaEntry('services.delete'),
	'services.get': microsoftbookingsSchemaEntry('services.get'),
	'services.list': microsoftbookingsSchemaEntry('services.list'),
	'services.update': microsoftbookingsSchemaEntry('services.update'),
	'staffMembers.create': microsoftbookingsSchemaEntry('staffMembers.create'),
	'staffMembers.delete': microsoftbookingsSchemaEntry('staffMembers.delete'),
	'staffMembers.get': microsoftbookingsSchemaEntry('staffMembers.get'),
	'staffMembers.list': microsoftbookingsSchemaEntry('staffMembers.list'),
	'staffMembers.update': microsoftbookingsSchemaEntry('staffMembers.update'),
} satisfies RequiredPluginEndpointSchemas<
	typeof microsoftbookingsEndpointsNested
>;

export const microsoftbookingsEndpointMeta = {
	'appointments.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Invoke action cancel.',
	},
	'appointments.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create bookingAppointment.',
	},
	'appointments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete bookingAppointment.',
	},
	'appointments.get': {
		riskLevel: 'read',
		description: 'Get bookingAppointment.',
	},
	'appointments.list': {
		riskLevel: 'read',
		description:
			'List appointments in Microsoft Bookings using the documented API.',
	},
	'appointments.listCalendarView': {
		riskLevel: 'read',
		description: 'List business calendarView.',
	},
	'appointments.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update bookingAppointment.',
	},
	'bookingBusinesses.create': {
		riskLevel: 'write',
		description: 'Create bookingBusiness.',
	},
	'bookingBusinesses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete bookingBusiness.',
	},
	'bookingBusinesses.get': {
		riskLevel: 'read',
		description:
			'Get bookingBusiness in Microsoft Bookings using the documented API.',
	},
	'bookingBusinesses.list': {
		riskLevel: 'read',
		description: 'List bookingBusinesses.',
	},
	'bookingBusinesses.publish': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Invoke action publish.',
	},
	'bookingBusinesses.unpublish': {
		riskLevel: 'write',
		description: 'Invoke action unpublish.',
	},
	'bookingBusinesses.update': {
		riskLevel: 'write',
		description: 'Update bookingbusiness.',
	},
	'customQuestions.create': {
		riskLevel: 'write',
		description: 'Create bookingCustomQuestion.',
	},
	'customQuestions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete bookingCustomQuestion.',
	},
	'customQuestions.get': {
		riskLevel: 'read',
		description: 'Get bookingCustomQuestion.',
	},
	'customQuestions.list': {
		riskLevel: 'read',
		description: 'List customQuestions.',
	},
	'customQuestions.update': {
		riskLevel: 'write',
		description: 'Update bookingCustomQuestion.',
	},
	'customers.create': {
		riskLevel: 'write',
		description: 'Create bookingCustomer.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete bookingCustomer.',
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			'Get bookingCustomer in Microsoft Bookings using the documented API.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'List customers in Microsoft Bookings using the documented API.',
	},
	'customers.update': {
		riskLevel: 'write',
		description: 'Update bookingCustomer.',
	},
	'services.create': {
		riskLevel: 'write',
		description: 'Create bookingService.',
	},
	'services.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete bookingService.',
	},
	'services.get': {
		riskLevel: 'read',
		description:
			'Get bookingService in Microsoft Bookings using the documented API.',
	},
	'services.list': {
		riskLevel: 'read',
		description:
			'List services in Microsoft Bookings using the documented API.',
	},
	'services.update': {
		riskLevel: 'write',
		description: 'Update bookingservice.',
	},
	'staffMembers.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create bookingStaffMember.',
	},
	'staffMembers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete bookingStaffMember.',
	},
	'staffMembers.get': {
		riskLevel: 'read',
		description: 'Get bookingStaffMember.',
	},
	'staffMembers.list': {
		riskLevel: 'read',
		description:
			'List staffMembers in Microsoft Bookings using the documented API.',
	},
	'staffMembers.update': {
		riskLevel: 'write',
		description: 'Update bookingstaffmember.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof microsoftbookingsEndpointsNested
>;
