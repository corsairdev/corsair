// Generated with endpoints/operation-types.ts from TeamViewer's OpenAPI spec:
// one entry per operation in teamviewer-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { teamviewerSchemaEntry } from './openapi-schema';
import { createTeamViewerOperation as op } from './operations';

export const teamviewerEndpointsNested = {
	account: {
		ping: op('account.ping'),
	},
	company: {
		get: op('company.get'),
	},
	contactGroups: {
		get: op('contactGroups.get'),
		list: op('contactGroups.list'),
	},
	customFieldDefinitions: {
		create: op('customFieldDefinitions.create'),
		delete: op('customFieldDefinitions.delete'),
		list: op('customFieldDefinitions.list'),
		update: op('customFieldDefinitions.update'),
	},
	inventory: {
		getHardware: op('inventory.getHardware'),
		getSoftware: op('inventory.getSoftware'),
	},
	managedDevices: {
		get: op('managedDevices.get'),
		list: op('managedDevices.list'),
		listCompany: op('managedDevices.listCompany'),
		listGroups: op('managedDevices.listGroups'),
		updateDescription: op('managedDevices.updateDescription'),
	},
	managedGroups: {
		create: op('managedGroups.create'),
		delete: op('managedGroups.delete'),
		get: op('managedGroups.get'),
		list: op('managedGroups.list'),
		listCompany: op('managedGroups.listCompany'),
		listDevices: op('managedGroups.listDevices'),
		listPendingDevices: op('managedGroups.listPendingDevices'),
		rename: op('managedGroups.rename'),
	},
	userGroups: {
		get: op('userGroups.get'),
		list: op('userGroups.list'),
	},
} as const;

export const teamviewerEndpointSchemas = {
	'account.ping': teamviewerSchemaEntry('account.ping'),
	'company.get': teamviewerSchemaEntry('company.get'),
	'contactGroups.get': teamviewerSchemaEntry('contactGroups.get'),
	'contactGroups.list': teamviewerSchemaEntry('contactGroups.list'),
	'customFieldDefinitions.create': teamviewerSchemaEntry(
		'customFieldDefinitions.create',
	),
	'customFieldDefinitions.delete': teamviewerSchemaEntry(
		'customFieldDefinitions.delete',
	),
	'customFieldDefinitions.list': teamviewerSchemaEntry(
		'customFieldDefinitions.list',
	),
	'customFieldDefinitions.update': teamviewerSchemaEntry(
		'customFieldDefinitions.update',
	),
	'inventory.getHardware': teamviewerSchemaEntry('inventory.getHardware'),
	'inventory.getSoftware': teamviewerSchemaEntry('inventory.getSoftware'),
	'managedDevices.get': teamviewerSchemaEntry('managedDevices.get'),
	'managedDevices.list': teamviewerSchemaEntry('managedDevices.list'),
	'managedDevices.listCompany': teamviewerSchemaEntry(
		'managedDevices.listCompany',
	),
	'managedDevices.listGroups': teamviewerSchemaEntry(
		'managedDevices.listGroups',
	),
	'managedDevices.updateDescription': teamviewerSchemaEntry(
		'managedDevices.updateDescription',
	),
	'managedGroups.create': teamviewerSchemaEntry('managedGroups.create'),
	'managedGroups.delete': teamviewerSchemaEntry('managedGroups.delete'),
	'managedGroups.get': teamviewerSchemaEntry('managedGroups.get'),
	'managedGroups.list': teamviewerSchemaEntry('managedGroups.list'),
	'managedGroups.listCompany': teamviewerSchemaEntry(
		'managedGroups.listCompany',
	),
	'managedGroups.listDevices': teamviewerSchemaEntry(
		'managedGroups.listDevices',
	),
	'managedGroups.listPendingDevices': teamviewerSchemaEntry(
		'managedGroups.listPendingDevices',
	),
	'managedGroups.rename': teamviewerSchemaEntry('managedGroups.rename'),
	'userGroups.get': teamviewerSchemaEntry('userGroups.get'),
	'userGroups.list': teamviewerSchemaEntry('userGroups.list'),
} satisfies RequiredPluginEndpointSchemas<typeof teamviewerEndpointsNested>;

export const teamviewerEndpointMeta = {
	'account.ping': {
		riskLevel: 'read',
		description:
			'Check whether TeamViewer accepts the connected account token.',
	},
	'company.get': {
		riskLevel: 'read',
		description:
			'Read the company record associated with the current TeamViewer account.',
	},
	'contactGroups.get': {
		riskLevel: 'read',
		description:
			'Read one group in the legacy Computers & Contacts address book.',
	},
	'contactGroups.list': {
		riskLevel: 'read',
		description:
			'List groups in the legacy Computers & Contacts address book, optionally filtered by name and sharing state.',
	},
	'customFieldDefinitions.create': {
		riskLevel: 'write',
		description:
			'Create a text field definition for devices in the current company.',
	},
	'customFieldDefinitions.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a company device custom field definition and its stored values.',
	},
	'customFieldDefinitions.list': {
		riskLevel: 'read',
		description:
			'List the company definitions for managed-device custom fields.',
	},
	'customFieldDefinitions.update': {
		riskLevel: 'write',
		description:
			'Change the label and description of a device custom field definition.',
	},
	'inventory.getHardware': {
		riskLevel: 'read',
		description:
			'Read the hardware inventory for an enrolled monitoring device.',
	},
	'inventory.getSoftware': {
		riskLevel: 'read',
		description:
			'Read the software and security-update inventory for an enrolled monitoring device.',
	},
	'managedDevices.get': {
		riskLevel: 'read',
		description:
			'Read the inventory and online status for one managed device by its management ID.',
	},
	'managedDevices.list': {
		riskLevel: 'read',
		description:
			'List devices directly managed by the connected account. Return nextPaginationToken when another page is available.',
	},
	'managedDevices.listCompany': {
		riskLevel: 'read',
		description:
			'List company-managed devices one page at a time. Use nextPaginationToken to fetch another page.',
	},
	'managedDevices.listGroups': {
		riskLevel: 'read',
		description:
			'List managed groups a device belongs to, with the next page cursor when present.',
	},
	'managedDevices.updateDescription': {
		riskLevel: 'write',
		description: 'Change the inventory description on a single managed device.',
	},
	'managedGroups.create': {
		riskLevel: 'destructive',
		description:
			'Create a managed group and add the current account as its administrator.',
	},
	'managedGroups.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a managed group. Its devices leave the group when they next come online.',
	},
	'managedGroups.get': {
		riskLevel: 'read',
		description: 'Read the name and ID of one managed group by UUID.',
	},
	'managedGroups.list': {
		riskLevel: 'read',
		description:
			'List managed groups for the current account. Pass nextPaginationToken back as paginationToken for the next page.',
	},
	'managedGroups.listCompany': {
		riskLevel: 'read',
		description:
			'List the managed groups for the current company. Use nextPaginationToken to continue paging.',
	},
	'managedGroups.listDevices': {
		riskLevel: 'read',
		description:
			'List devices in a managed group, continuing with nextPaginationToken when present.',
	},
	'managedGroups.listPendingDevices': {
		riskLevel: 'read',
		description:
			'List devices awaiting a managed group change, with a cursor for additional pages.',
	},
	'managedGroups.rename': {
		riskLevel: 'write',
		description:
			'Change the managed group alias and return its updated record.',
	},
	'userGroups.get': {
		riskLevel: 'read',
		description:
			'Read the name and default license reference for a company user group.',
	},
	'userGroups.list': {
		riskLevel: 'read',
		description:
			'List company user groups, with a continuation token for subsequent pages.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof teamviewerEndpointsNested
>;
