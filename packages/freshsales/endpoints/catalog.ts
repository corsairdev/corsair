// Generated with endpoints/operation-types.ts from the Freshsales API reference:
// one entry per operation in freshsales-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { freshsalesSchemaEntry } from './openapi-schema';
import { createFreshsalesOperation as op } from './operations';

export const freshsalesEndpointsNested = {
	appointments: {
		create: op('appointments.create'),
		delete: op('appointments.delete'),
		get: op('appointments.get'),
		list: op('appointments.list'),
		update: op('appointments.update'),
	},
	contacts: {
		clone: op('contacts.clone'),
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		forget: op('contacts.forget'),
		get: op('contacts.get'),
		getLists: op('contacts.getLists'),
		listActivities: op('contacts.listActivities'),
		listByView: op('contacts.listByView'),
		listDocuments: op('contacts.listDocuments'),
		listFields: op('contacts.listFields'),
		listViews: op('contacts.listViews'),
		update: op('contacts.update'),
		updateTeam: op('contacts.updateTeam'),
		upsert: op('contacts.upsert'),
	},
	deals: {
		clone: op('deals.clone'),
		create: op('deals.create'),
		delete: op('deals.delete'),
		forget: op('deals.forget'),
		get: op('deals.get'),
		listByView: op('deals.listByView'),
		listFields: op('deals.listFields'),
		listViews: op('deals.listViews'),
		update: op('deals.update'),
		updateTeam: op('deals.updateTeam'),
		upsert: op('deals.upsert'),
	},
	notes: {
		create: op('notes.create'),
		delete: op('notes.delete'),
		update: op('notes.update'),
	},
	records: {
		lookup: op('records.lookup'),
		search: op('records.search'),
	},
	salesAccounts: {
		clone: op('salesAccounts.clone'),
		create: op('salesAccounts.create'),
		delete: op('salesAccounts.delete'),
		forget: op('salesAccounts.forget'),
		get: op('salesAccounts.get'),
		listByView: op('salesAccounts.listByView'),
		listFields: op('salesAccounts.listFields'),
		listViews: op('salesAccounts.listViews'),
		update: op('salesAccounts.update'),
		updateTeam: op('salesAccounts.updateTeam'),
		upsert: op('salesAccounts.upsert'),
	},
	salesActivities: {
		listFields: op('salesActivities.listFields'),
	},
	tasks: {
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		update: op('tasks.update'),
	},
} as const;

export const freshsalesEndpointSchemas = {
	'appointments.create': freshsalesSchemaEntry('appointments.create'),
	'appointments.delete': freshsalesSchemaEntry('appointments.delete'),
	'appointments.get': freshsalesSchemaEntry('appointments.get'),
	'appointments.list': freshsalesSchemaEntry('appointments.list'),
	'appointments.update': freshsalesSchemaEntry('appointments.update'),
	'contacts.clone': freshsalesSchemaEntry('contacts.clone'),
	'contacts.create': freshsalesSchemaEntry('contacts.create'),
	'contacts.delete': freshsalesSchemaEntry('contacts.delete'),
	'contacts.forget': freshsalesSchemaEntry('contacts.forget'),
	'contacts.get': freshsalesSchemaEntry('contacts.get'),
	'contacts.getLists': freshsalesSchemaEntry('contacts.getLists'),
	'contacts.listActivities': freshsalesSchemaEntry('contacts.listActivities'),
	'contacts.listByView': freshsalesSchemaEntry('contacts.listByView'),
	'contacts.listDocuments': freshsalesSchemaEntry('contacts.listDocuments'),
	'contacts.listFields': freshsalesSchemaEntry('contacts.listFields'),
	'contacts.listViews': freshsalesSchemaEntry('contacts.listViews'),
	'contacts.update': freshsalesSchemaEntry('contacts.update'),
	'contacts.updateTeam': freshsalesSchemaEntry('contacts.updateTeam'),
	'contacts.upsert': freshsalesSchemaEntry('contacts.upsert'),
	'deals.clone': freshsalesSchemaEntry('deals.clone'),
	'deals.create': freshsalesSchemaEntry('deals.create'),
	'deals.delete': freshsalesSchemaEntry('deals.delete'),
	'deals.forget': freshsalesSchemaEntry('deals.forget'),
	'deals.get': freshsalesSchemaEntry('deals.get'),
	'deals.listByView': freshsalesSchemaEntry('deals.listByView'),
	'deals.listFields': freshsalesSchemaEntry('deals.listFields'),
	'deals.listViews': freshsalesSchemaEntry('deals.listViews'),
	'deals.update': freshsalesSchemaEntry('deals.update'),
	'deals.updateTeam': freshsalesSchemaEntry('deals.updateTeam'),
	'deals.upsert': freshsalesSchemaEntry('deals.upsert'),
	'notes.create': freshsalesSchemaEntry('notes.create'),
	'notes.delete': freshsalesSchemaEntry('notes.delete'),
	'notes.update': freshsalesSchemaEntry('notes.update'),
	'records.lookup': freshsalesSchemaEntry('records.lookup'),
	'records.search': freshsalesSchemaEntry('records.search'),
	'salesAccounts.clone': freshsalesSchemaEntry('salesAccounts.clone'),
	'salesAccounts.create': freshsalesSchemaEntry('salesAccounts.create'),
	'salesAccounts.delete': freshsalesSchemaEntry('salesAccounts.delete'),
	'salesAccounts.forget': freshsalesSchemaEntry('salesAccounts.forget'),
	'salesAccounts.get': freshsalesSchemaEntry('salesAccounts.get'),
	'salesAccounts.listByView': freshsalesSchemaEntry('salesAccounts.listByView'),
	'salesAccounts.listFields': freshsalesSchemaEntry('salesAccounts.listFields'),
	'salesAccounts.listViews': freshsalesSchemaEntry('salesAccounts.listViews'),
	'salesAccounts.update': freshsalesSchemaEntry('salesAccounts.update'),
	'salesAccounts.updateTeam': freshsalesSchemaEntry('salesAccounts.updateTeam'),
	'salesAccounts.upsert': freshsalesSchemaEntry('salesAccounts.upsert'),
	'salesActivities.listFields': freshsalesSchemaEntry(
		'salesActivities.listFields',
	),
	'tasks.create': freshsalesSchemaEntry('tasks.create'),
	'tasks.delete': freshsalesSchemaEntry('tasks.delete'),
	'tasks.get': freshsalesSchemaEntry('tasks.get'),
	'tasks.list': freshsalesSchemaEntry('tasks.list'),
	'tasks.update': freshsalesSchemaEntry('tasks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof freshsalesEndpointsNested>;

export const freshsalesEndpointMeta = {
	'appointments.create': {
		riskLevel: 'destructive',
		description: 'Create a Appointment',
	},
	'appointments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Appointment',
	},
	'appointments.get': {
		riskLevel: 'read',
		description: 'View an Appointment in Freshsales.',
	},
	'appointments.list': {
		riskLevel: 'read',
		description: 'List All Appointments',
	},
	'appointments.update': {
		riskLevel: 'destructive',
		description: 'Update an Appointment',
	},
	'contacts.clone': {
		riskLevel: 'write',
		description: 'Clone a Contact in Freshsales.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description: 'Create a Contact in Freshsales.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Contact in Freshsales.',
	},
	'contacts.forget': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Forget a Contact in Freshsales.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'View a Contact in Freshsales.',
	},
	'contacts.getLists': {
		riskLevel: 'read',
		description: 'Fetch All Contacts from the List',
	},
	'contacts.listActivities': {
		riskLevel: 'read',
		description: 'List all Activites in Freshsales.',
	},
	'contacts.listByView': {
		riskLevel: 'read',
		description: 'List All Contacts in Freshsales.',
	},
	'contacts.listDocuments': {
		riskLevel: 'read',
		description: 'List all Files and Links',
	},
	'contacts.listFields': {
		riskLevel: 'read',
		description: 'List All Contact Fields',
	},
	'contacts.listViews': {
		riskLevel: 'read',
		description: 'List All Contacts in Freshsales.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description: 'Update a Contact in Freshsales.',
	},
	'contacts.updateTeam': {
		riskLevel: 'write',
		description: 'Update Contact Team in Freshsales.',
	},
	'contacts.upsert': {
		riskLevel: 'write',
		description: 'Upsert a Contact in Freshsales.',
	},
	'deals.clone': {
		riskLevel: 'write',
		description: 'Clone a Deal in Freshsales.',
	},
	'deals.create': {
		riskLevel: 'write',
		description: 'Create a Deal in Freshsales.',
	},
	'deals.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Deal in Freshsales.',
	},
	'deals.forget': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Forget a Deal in Freshsales.',
	},
	'deals.get': {
		riskLevel: 'read',
		description: 'View a Deal in Freshsales.',
	},
	'deals.listByView': {
		riskLevel: 'read',
		description: 'List All Deals in Freshsales.',
	},
	'deals.listFields': {
		riskLevel: 'read',
		description: 'List All Deal Fields',
	},
	'deals.listViews': {
		riskLevel: 'read',
		description: 'List All Deals in Freshsales.',
	},
	'deals.update': {
		riskLevel: 'write',
		description: 'Update a Deal in Freshsales.',
	},
	'deals.updateTeam': {
		riskLevel: 'write',
		description: 'Update Deal Team in Freshsales.',
	},
	'deals.upsert': {
		riskLevel: 'write',
		description: 'Upsert a Deal in Freshsales.',
	},
	'notes.create': {
		riskLevel: 'write',
		description: 'Create a Note in Freshsales.',
	},
	'notes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a note in Freshsales.',
	},
	'notes.update': {
		riskLevel: 'write',
		description: 'Update a note in Freshsales.',
	},
	'records.lookup': {
		riskLevel: 'read',
		description: 'Lookup Search in Freshsales.',
	},
	'records.search': {
		riskLevel: 'read',
		description: 'Search in Freshsales.',
	},
	'salesAccounts.clone': {
		riskLevel: 'write',
		description: 'Clone an Account in Freshsales.',
	},
	'salesAccounts.create': {
		riskLevel: 'write',
		description: 'Create an Account in Freshsales.',
	},
	'salesAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Account in Freshsales.',
	},
	'salesAccounts.forget': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Forget an Account in Freshsales.',
	},
	'salesAccounts.get': {
		riskLevel: 'read',
		description: 'View an Account in Freshsales.',
	},
	'salesAccounts.listByView': {
		riskLevel: 'read',
		description: 'List All Accounts in Freshsales.',
	},
	'salesAccounts.listFields': {
		riskLevel: 'read',
		description: 'List All Account Fields',
	},
	'salesAccounts.listViews': {
		riskLevel: 'read',
		description: 'List All Accounts in Freshsales.',
	},
	'salesAccounts.update': {
		riskLevel: 'write',
		description: 'Update an Account in Freshsales.',
	},
	'salesAccounts.updateTeam': {
		riskLevel: 'write',
		description: 'Update Account Team in Freshsales.',
	},
	'salesAccounts.upsert': {
		riskLevel: 'write',
		description: 'Upsert an Account in Freshsales.',
	},
	'salesActivities.listFields': {
		riskLevel: 'read',
		description: 'List All Sales Activity Fields',
	},
	'tasks.create': {
		riskLevel: 'write',
		description: 'Create a Task in Freshsales.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Task in Freshsales.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'View a Task in Freshsales.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'List All Tasks in Freshsales.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description: 'Update a Task in Freshsales.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof freshsalesEndpointsNested
>;
