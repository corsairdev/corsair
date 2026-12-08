// Generated with endpoints/operation-types.ts from the Zoho Bookings API reference:
// one entry per operation in zohobookings-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohobookingsSchemaEntry } from './openapi-schema';
import { createZohoBookingsOperation as op } from './operations';

export const zohobookingsEndpointsNested = {
	appointments: {
		book: op('appointments.book'),
		get: op('appointments.get'),
		list: op('appointments.list'),
		reschedule: op('appointments.reschedule'),
		update: op('appointments.update'),
	},
	availability: {
		list: op('availability.list'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		update: op('customers.update'),
	},
	dateOverrides: {
		create: op('dateOverrides.create'),
		deleteMany: op('dateOverrides.deleteMany'),
		list: op('dateOverrides.list'),
		update: op('dateOverrides.update'),
	},
	resources: {
		create: op('resources.create'),
		delete: op('resources.delete'),
		list: op('resources.list'),
		update: op('resources.update'),
	},
	services: {
		create: op('services.create'),
		delete: op('services.delete'),
		list: op('services.list'),
		update: op('services.update'),
	},
	staff: {
		create: op('staff.create'),
		list: op('staff.list'),
	},
	workspaces: {
		create: op('workspaces.create'),
		delete: op('workspaces.delete'),
		list: op('workspaces.list'),
		update: op('workspaces.update'),
	},
} as const;

export const zohobookingsEndpointSchemas = {
	'appointments.book': zohobookingsSchemaEntry('appointments.book'),
	'appointments.get': zohobookingsSchemaEntry('appointments.get'),
	'appointments.list': zohobookingsSchemaEntry('appointments.list'),
	'appointments.reschedule': zohobookingsSchemaEntry('appointments.reschedule'),
	'appointments.update': zohobookingsSchemaEntry('appointments.update'),
	'availability.list': zohobookingsSchemaEntry('availability.list'),
	'customers.create': zohobookingsSchemaEntry('customers.create'),
	'customers.delete': zohobookingsSchemaEntry('customers.delete'),
	'customers.update': zohobookingsSchemaEntry('customers.update'),
	'dateOverrides.create': zohobookingsSchemaEntry('dateOverrides.create'),
	'dateOverrides.deleteMany': zohobookingsSchemaEntry(
		'dateOverrides.deleteMany',
	),
	'dateOverrides.list': zohobookingsSchemaEntry('dateOverrides.list'),
	'dateOverrides.update': zohobookingsSchemaEntry('dateOverrides.update'),
	'resources.create': zohobookingsSchemaEntry('resources.create'),
	'resources.delete': zohobookingsSchemaEntry('resources.delete'),
	'resources.list': zohobookingsSchemaEntry('resources.list'),
	'resources.update': zohobookingsSchemaEntry('resources.update'),
	'services.create': zohobookingsSchemaEntry('services.create'),
	'services.delete': zohobookingsSchemaEntry('services.delete'),
	'services.list': zohobookingsSchemaEntry('services.list'),
	'services.update': zohobookingsSchemaEntry('services.update'),
	'staff.create': zohobookingsSchemaEntry('staff.create'),
	'staff.list': zohobookingsSchemaEntry('staff.list'),
	'workspaces.create': zohobookingsSchemaEntry('workspaces.create'),
	'workspaces.delete': zohobookingsSchemaEntry('workspaces.delete'),
	'workspaces.list': zohobookingsSchemaEntry('workspaces.list'),
	'workspaces.update': zohobookingsSchemaEntry('workspaces.update'),
} satisfies RequiredPluginEndpointSchemas<typeof zohobookingsEndpointsNested>;

export const zohobookingsEndpointMeta = {
	'appointments.book': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Book Appointment in Zoho Bookings.',
	},
	'appointments.get': {
		riskLevel: 'read',
		description: 'Get Appointment in Zoho Bookings.',
	},
	'appointments.list': {
		riskLevel: 'read',
		description: 'Fetch Appointment in Zoho Bookings.',
	},
	'appointments.reschedule': {
		riskLevel: 'destructive',
		description: 'Reschedule Appointment in Zoho Bookings.',
	},
	'appointments.update': {
		riskLevel: 'destructive',
		description: 'Update Appointment in Zoho Bookings.',
	},
	'availability.list': {
		riskLevel: 'read',
		description: 'Fetch Availability in Zoho Bookings.',
	},
	'customers.create': {
		riskLevel: 'write',
		description: 'Create Customer in Zoho Bookings.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Customer in Zoho Bookings.',
	},
	'customers.update': {
		riskLevel: 'destructive',
		description: 'Update Customer in Zoho Bookings.',
	},
	'dateOverrides.create': {
		riskLevel: 'write',
		description: 'Create Date Override in Zoho Bookings.',
	},
	'dateOverrides.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Date Override in Zoho Bookings.',
	},
	'dateOverrides.list': {
		riskLevel: 'read',
		description: 'Fetch Date Override in Zoho Bookings.',
	},
	'dateOverrides.update': {
		riskLevel: 'destructive',
		description: 'Update Date Override in Zoho Bookings.',
	},
	'resources.create': {
		riskLevel: 'write',
		description: 'Create Resource in Zoho Bookings.',
	},
	'resources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Resource in Zoho Bookings.',
	},
	'resources.list': {
		riskLevel: 'read',
		description: 'Fetch Resources in Zoho Bookings.',
	},
	'resources.update': {
		riskLevel: 'destructive',
		description: 'Update Resource in Zoho Bookings.',
	},
	'services.create': {
		riskLevel: 'write',
		description: 'Create Service in Zoho Bookings.',
	},
	'services.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Service in Zoho Bookings.',
	},
	'services.list': {
		riskLevel: 'read',
		description: 'Fetch Services in Zoho Bookings.',
	},
	'services.update': {
		riskLevel: 'destructive',
		description: 'Update Service in Zoho Bookings.',
	},
	'staff.create': {
		riskLevel: 'destructive',
		description: 'Add Staff in Zoho Bookings.',
	},
	'staff.list': {
		riskLevel: 'read',
		description: 'Fetch Staff in Zoho Bookings.',
	},
	'workspaces.create': {
		riskLevel: 'write',
		description: 'Create Workspace in Zoho Bookings.',
	},
	'workspaces.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Workspace in Zoho Bookings.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description: 'Fetch Workspaces in Zoho Bookings.',
	},
	'workspaces.update': {
		riskLevel: 'destructive',
		description: 'Update Workspace in Zoho Bookings.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zohobookingsEndpointsNested
>;
