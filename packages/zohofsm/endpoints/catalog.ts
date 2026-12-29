// Generated with endpoints/operation-types.ts from the ZohoFSM API reference:
// one entry per operation in zohofsm-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohofsmSchemaEntry } from './openapi-schema';
import { createZohoFSMOperation as op } from './operations';

export const zohofsmEndpointsNested = {
	appointments: {
		approveRejectServiceAppointment: op(
			'appointments.approveRejectServiceAppointment',
		),
		create: op('appointments.create'),
		delete: op('appointments.delete'),
		dispatchAppointment: op('appointments.dispatchAppointment'),
		get: op('appointments.get'),
		list: op('appointments.list'),
		reschedule: op('appointments.reschedule'),
		scheduleAppointment: op('appointments.scheduleAppointment'),
		update: op('appointments.update'),
	},
	assets: {
		create: op('assets.create'),
		delete: op('assets.delete'),
		get: op('assets.get'),
		list: op('assets.list'),
		update: op('assets.update'),
	},
	companies: {
		create: op('companies.create'),
		delete: op('companies.delete'),
		get: op('companies.get'),
		list: op('companies.list'),
		update: op('companies.update'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		update: op('contacts.update'),
	},
	estimates: {
		create: op('estimates.create'),
		delete: op('estimates.delete'),
		get: op('estimates.get'),
		list: op('estimates.list'),
		update: op('estimates.update'),
	},
	invoices: {
		create: op('invoices.create'),
		list: op('invoices.list'),
		send: op('invoices.send'),
	},
	notifications: {
		send: op('notifications.send'),
	},
	requests: {
		create: op('requests.create'),
		delete: op('requests.delete'),
		get: op('requests.get'),
		list: op('requests.list'),
		transitions: op('requests.transitions'),
		update: op('requests.update'),
	},
	services: {
		create: op('services.create'),
		delete: op('services.delete'),
		get: op('services.get'),
		list: op('services.list'),
		update: op('services.update'),
	},
	users: {
		assignSkillUser: op('users.assignSkillUser'),
		assignTerritoryUser: op('users.assignTerritoryUser'),
		create: op('users.create'),
		delete: op('users.delete'),
		fetchAvailableServiceResources: op('users.fetchAvailableServiceResources'),
		fetchAvailableTimeSlots: op('users.fetchAvailableTimeSlots'),
		get: op('users.get'),
		getLocation: op('users.getLocation'),
		list: op('users.list'),
		listSkills: op('users.listSkills'),
		listTerritories: op('users.listTerritories'),
		update: op('users.update'),
		updateLocation: op('users.updateLocation'),
		updateSkillUser: op('users.updateSkillUser'),
		updateTerritoryUser: op('users.updateTerritoryUser'),
	},
	workOrders: {
		create: op('workOrders.create'),
		delete: op('workOrders.delete'),
		get: op('workOrders.get'),
		list: op('workOrders.list'),
		update: op('workOrders.update'),
	},
} as const;

export const zohofsmEndpointSchemas = {
	'appointments.approveRejectServiceAppointment': zohofsmSchemaEntry(
		'appointments.approveRejectServiceAppointment',
	),
	'appointments.create': zohofsmSchemaEntry('appointments.create'),
	'appointments.delete': zohofsmSchemaEntry('appointments.delete'),
	'appointments.dispatchAppointment': zohofsmSchemaEntry(
		'appointments.dispatchAppointment',
	),
	'appointments.get': zohofsmSchemaEntry('appointments.get'),
	'appointments.list': zohofsmSchemaEntry('appointments.list'),
	'appointments.reschedule': zohofsmSchemaEntry('appointments.reschedule'),
	'appointments.scheduleAppointment': zohofsmSchemaEntry(
		'appointments.scheduleAppointment',
	),
	'appointments.update': zohofsmSchemaEntry('appointments.update'),
	'assets.create': zohofsmSchemaEntry('assets.create'),
	'assets.delete': zohofsmSchemaEntry('assets.delete'),
	'assets.get': zohofsmSchemaEntry('assets.get'),
	'assets.list': zohofsmSchemaEntry('assets.list'),
	'assets.update': zohofsmSchemaEntry('assets.update'),
	'companies.create': zohofsmSchemaEntry('companies.create'),
	'companies.delete': zohofsmSchemaEntry('companies.delete'),
	'companies.get': zohofsmSchemaEntry('companies.get'),
	'companies.list': zohofsmSchemaEntry('companies.list'),
	'companies.update': zohofsmSchemaEntry('companies.update'),
	'contacts.create': zohofsmSchemaEntry('contacts.create'),
	'contacts.delete': zohofsmSchemaEntry('contacts.delete'),
	'contacts.get': zohofsmSchemaEntry('contacts.get'),
	'contacts.list': zohofsmSchemaEntry('contacts.list'),
	'contacts.update': zohofsmSchemaEntry('contacts.update'),
	'estimates.create': zohofsmSchemaEntry('estimates.create'),
	'estimates.delete': zohofsmSchemaEntry('estimates.delete'),
	'estimates.get': zohofsmSchemaEntry('estimates.get'),
	'estimates.list': zohofsmSchemaEntry('estimates.list'),
	'estimates.update': zohofsmSchemaEntry('estimates.update'),
	'invoices.create': zohofsmSchemaEntry('invoices.create'),
	'invoices.list': zohofsmSchemaEntry('invoices.list'),
	'invoices.send': zohofsmSchemaEntry('invoices.send'),
	'notifications.send': zohofsmSchemaEntry('notifications.send'),
	'requests.create': zohofsmSchemaEntry('requests.create'),
	'requests.delete': zohofsmSchemaEntry('requests.delete'),
	'requests.get': zohofsmSchemaEntry('requests.get'),
	'requests.list': zohofsmSchemaEntry('requests.list'),
	'requests.transitions': zohofsmSchemaEntry('requests.transitions'),
	'requests.update': zohofsmSchemaEntry('requests.update'),
	'services.create': zohofsmSchemaEntry('services.create'),
	'services.delete': zohofsmSchemaEntry('services.delete'),
	'services.get': zohofsmSchemaEntry('services.get'),
	'services.list': zohofsmSchemaEntry('services.list'),
	'services.update': zohofsmSchemaEntry('services.update'),
	'users.assignSkillUser': zohofsmSchemaEntry('users.assignSkillUser'),
	'users.assignTerritoryUser': zohofsmSchemaEntry('users.assignTerritoryUser'),
	'users.create': zohofsmSchemaEntry('users.create'),
	'users.delete': zohofsmSchemaEntry('users.delete'),
	'users.fetchAvailableServiceResources': zohofsmSchemaEntry(
		'users.fetchAvailableServiceResources',
	),
	'users.fetchAvailableTimeSlots': zohofsmSchemaEntry(
		'users.fetchAvailableTimeSlots',
	),
	'users.get': zohofsmSchemaEntry('users.get'),
	'users.getLocation': zohofsmSchemaEntry('users.getLocation'),
	'users.list': zohofsmSchemaEntry('users.list'),
	'users.listSkills': zohofsmSchemaEntry('users.listSkills'),
	'users.listTerritories': zohofsmSchemaEntry('users.listTerritories'),
	'users.update': zohofsmSchemaEntry('users.update'),
	'users.updateLocation': zohofsmSchemaEntry('users.updateLocation'),
	'users.updateSkillUser': zohofsmSchemaEntry('users.updateSkillUser'),
	'users.updateTerritoryUser': zohofsmSchemaEntry('users.updateTerritoryUser'),
	'workOrders.create': zohofsmSchemaEntry('workOrders.create'),
	'workOrders.delete': zohofsmSchemaEntry('workOrders.delete'),
	'workOrders.get': zohofsmSchemaEntry('workOrders.get'),
	'workOrders.list': zohofsmSchemaEntry('workOrders.list'),
	'workOrders.update': zohofsmSchemaEntry('workOrders.update'),
} satisfies RequiredPluginEndpointSchemas<typeof zohofsmEndpointsNested>;

export const zohofsmEndpointMeta = {
	'appointments.approveRejectServiceAppointment': {
		riskLevel: 'destructive',
		description: 'Approve/Reject a Service Appointment.',
	},
	'appointments.create': {
		riskLevel: 'write',
		description: 'Create an Appointment.',
	},
	'appointments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Service Appointment.',
	},
	'appointments.dispatchAppointment': {
		riskLevel: 'destructive',
		description: 'Dispatch an Appointment.',
	},
	'appointments.get': {
		riskLevel: 'read',
		description: 'Get a Service Appointment.',
	},
	'appointments.list': {
		riskLevel: 'read',
		description: 'List Service Appointments.',
	},
	'appointments.reschedule': {
		riskLevel: 'destructive',
		description: 'Reschedule an Appointment.',
	},
	'appointments.scheduleAppointment': {
		riskLevel: 'destructive',
		description: 'Schedule an Appointment.',
	},
	'appointments.update': {
		riskLevel: 'destructive',
		description: 'Edit an Appointment.',
	},
	'assets.create': {
		riskLevel: 'write',
		description: 'Create an Asset.',
	},
	'assets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Asset.',
	},
	'assets.get': {
		riskLevel: 'read',
		description: 'Get an Asset.',
	},
	'assets.list': {
		riskLevel: 'read',
		description: 'List Assets.',
	},
	'assets.update': {
		riskLevel: 'write',
		description: 'Edit an Asset.',
	},
	'companies.create': {
		riskLevel: 'write',
		description: 'Create a Company.',
	},
	'companies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Company.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Get a Company.',
	},
	'companies.list': {
		riskLevel: 'read',
		description: 'List Companies.',
	},
	'companies.update': {
		riskLevel: 'write',
		description: 'Edit a Company.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description: 'Create a Contact.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Contact.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Get a Contact.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'List Contacts.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description: 'Edit a Contact.',
	},
	'estimates.create': {
		riskLevel: 'write',
		description: 'Create an Estimate.',
	},
	'estimates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Estimate.',
	},
	'estimates.get': {
		riskLevel: 'read',
		description: 'Get an Estimate.',
	},
	'estimates.list': {
		riskLevel: 'read',
		description: 'List Estimates.',
	},
	'estimates.update': {
		riskLevel: 'destructive',
		description: 'Edit an Estimate.',
	},
	'invoices.create': {
		riskLevel: 'write',
		description: 'Create an Invoice.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description: 'List Invoices.',
	},
	'invoices.send': {
		riskLevel: 'destructive',
		description: 'Send an Invoice.',
	},
	'notifications.send': {
		riskLevel: 'destructive',
		description: 'Create a Notification.',
	},
	'requests.create': {
		riskLevel: 'write',
		description: 'Create a Request.',
	},
	'requests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Request.',
	},
	'requests.get': {
		riskLevel: 'read',
		description: 'Get a Request.',
	},
	'requests.list': {
		riskLevel: 'read',
		description: 'List Requests.',
	},
	'requests.transitions': {
		riskLevel: 'read',
		description: 'List Request Transitions.',
	},
	'requests.update': {
		riskLevel: 'write',
		description: 'Edit a Request.',
	},
	'services.create': {
		riskLevel: 'write',
		description: 'Create a Service/Part.',
	},
	'services.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Service/Part.',
	},
	'services.get': {
		riskLevel: 'read',
		description: 'Get a Service/Part.',
	},
	'services.list': {
		riskLevel: 'read',
		description: 'List Services/Parts.',
	},
	'services.update': {
		riskLevel: 'write',
		description: 'Edit a Service/Part.',
	},
	'users.assignSkillUser': {
		riskLevel: 'write',
		description: 'Assign Skill To User.',
	},
	'users.assignTerritoryUser': {
		riskLevel: 'write',
		description: 'Assign Territory to User.',
	},
	'users.create': {
		riskLevel: 'write',
		description: 'Create An User.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Skill of a User.',
	},
	'users.fetchAvailableServiceResources': {
		riskLevel: 'read',
		description: 'Fetch Available Service Resources.',
	},
	'users.fetchAvailableTimeSlots': {
		riskLevel: 'read',
		description: 'Fetch Available Time Slots.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get an User.',
	},
	'users.getLocation': {
		riskLevel: 'read',
		description: 'Fetch User Location.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List Users.',
	},
	'users.listSkills': {
		riskLevel: 'read',
		description: 'Fetch Skills of a User.',
	},
	'users.listTerritories': {
		riskLevel: 'read',
		description: 'Fetch Territories of a User.',
	},
	'users.update': {
		riskLevel: 'write',
		description: 'Edit an User.',
	},
	'users.updateLocation': {
		riskLevel: 'write',
		description: 'Update User Location.',
	},
	'users.updateSkillUser': {
		riskLevel: 'write',
		description: 'Update Skill of a User.',
	},
	'users.updateTerritoryUser': {
		riskLevel: 'write',
		description: 'Update Territory of a User.',
	},
	'workOrders.create': {
		riskLevel: 'write',
		description: 'Create a Work Order.',
	},
	'workOrders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Work Order.',
	},
	'workOrders.get': {
		riskLevel: 'read',
		description: 'Get a Work Order.',
	},
	'workOrders.list': {
		riskLevel: 'read',
		description: 'List Work Orders.',
	},
	'workOrders.update': {
		riskLevel: 'destructive',
		description: 'Edit a Work Order.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof zohofsmEndpointsNested>;
