// Generated with endpoints/operation-types.ts from Jamf's OpenAPI spec:
// one entry per operation in jamf-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { jamfSchemaEntry } from './openapi-schema';
import { createJamfOperation as op } from './operations';

export const jamfEndpointsNested = {
	buildings: {
		create: op('buildings.create'),
		delete: op('buildings.delete'),
		deleteMany: op('buildings.deleteMany'),
		get: op('buildings.get'),
		list: op('buildings.list'),
		update: op('buildings.update'),
	},
	categories: {
		create: op('categories.create'),
		delete: op('categories.delete'),
		deleteMany: op('categories.deleteMany'),
		get: op('categories.get'),
		list: op('categories.list'),
		update: op('categories.update'),
	},
	computers: {
		get: op('computers.get'),
		list: op('computers.list'),
	},
	departments: {
		create: op('departments.create'),
		delete: op('departments.delete'),
		deleteMany: op('departments.deleteMany'),
		get: op('departments.get'),
		list: op('departments.list'),
		update: op('departments.update'),
	},
	inventory: {
		getStatistics: op('inventory.getStatistics'),
	},
	mobileDevices: {
		get: op('mobileDevices.get'),
		list: op('mobileDevices.list'),
	},
	sites: {
		list: op('sites.list'),
	},
	version: {
		get: op('version.get'),
	},
} as const;

export const jamfEndpointSchemas = {
	'buildings.create': jamfSchemaEntry('buildings.create'),
	'buildings.delete': jamfSchemaEntry('buildings.delete'),
	'buildings.deleteMany': jamfSchemaEntry('buildings.deleteMany'),
	'buildings.get': jamfSchemaEntry('buildings.get'),
	'buildings.list': jamfSchemaEntry('buildings.list'),
	'buildings.update': jamfSchemaEntry('buildings.update'),
	'categories.create': jamfSchemaEntry('categories.create'),
	'categories.delete': jamfSchemaEntry('categories.delete'),
	'categories.deleteMany': jamfSchemaEntry('categories.deleteMany'),
	'categories.get': jamfSchemaEntry('categories.get'),
	'categories.list': jamfSchemaEntry('categories.list'),
	'categories.update': jamfSchemaEntry('categories.update'),
	'computers.get': jamfSchemaEntry('computers.get'),
	'computers.list': jamfSchemaEntry('computers.list'),
	'departments.create': jamfSchemaEntry('departments.create'),
	'departments.delete': jamfSchemaEntry('departments.delete'),
	'departments.deleteMany': jamfSchemaEntry('departments.deleteMany'),
	'departments.get': jamfSchemaEntry('departments.get'),
	'departments.list': jamfSchemaEntry('departments.list'),
	'departments.update': jamfSchemaEntry('departments.update'),
	'inventory.getStatistics': jamfSchemaEntry('inventory.getStatistics'),
	'mobileDevices.get': jamfSchemaEntry('mobileDevices.get'),
	'mobileDevices.list': jamfSchemaEntry('mobileDevices.list'),
	'sites.list': jamfSchemaEntry('sites.list'),
	'version.get': jamfSchemaEntry('version.get'),
} satisfies RequiredPluginEndpointSchemas<typeof jamfEndpointsNested>;

export const jamfEndpointMeta = {
	'buildings.create': {
		riskLevel: 'write',
		description: 'Add a building record and return its Jamf Pro record ID.',
	},
	'buildings.delete': {
		riskLevel: 'destructive',
		description: 'Remove the specified building record from Jamf Pro.',
	},
	'buildings.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Remove only the listed buildings using their Jamf Pro record IDs.',
	},
	'buildings.get': {
		riskLevel: 'read',
		description:
			'Read the building record with the supplied Jamf Pro record ID.',
	},
	'buildings.list': {
		riskLevel: 'read',
		description:
			'Find buildings with a zero-based page, sort order and optional RSQL filter. The response includes totalCount and results.',
	},
	'buildings.update': {
		riskLevel: 'write',
		description:
			'Replace the editable fields of the building with the supplied values.',
	},
	'categories.create': {
		riskLevel: 'write',
		description: 'Add a category record and return its Jamf Pro record ID.',
	},
	'categories.delete': {
		riskLevel: 'destructive',
		description: 'Remove the specified category record from Jamf Pro.',
	},
	'categories.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Remove only the listed categories using their Jamf Pro record IDs.',
	},
	'categories.get': {
		riskLevel: 'read',
		description:
			'Read the category record with the supplied Jamf Pro record ID.',
	},
	'categories.list': {
		riskLevel: 'read',
		description:
			'Find categories with a zero-based page, sort order and optional RSQL filter. The response includes totalCount and results.',
	},
	'categories.update': {
		riskLevel: 'write',
		description:
			'Replace the editable fields of the category with the supplied values.',
	},
	'computers.get': {
		riskLevel: 'read',
		description:
			"Read a computer's inventory record. The General section is used by default. Hardware, Operating System, Security and Group Memberships are also available.",
	},
	'computers.list': {
		riskLevel: 'read',
		description:
			'List computer inventory by zero-based page. Request General, Hardware, Operating System, Security or Group Memberships.',
	},
	'departments.create': {
		riskLevel: 'write',
		description: 'Add a department record and return its Jamf Pro record ID.',
	},
	'departments.delete': {
		riskLevel: 'destructive',
		description: 'Remove the specified department record from Jamf Pro.',
	},
	'departments.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Remove only the listed departments using their Jamf Pro record IDs.',
	},
	'departments.get': {
		riskLevel: 'read',
		description:
			'Read the department record with the supplied Jamf Pro record ID.',
	},
	'departments.list': {
		riskLevel: 'read',
		description:
			'Find departments with a zero-based page, sort order and optional RSQL filter. The response includes totalCount and results.',
	},
	'departments.update': {
		riskLevel: 'write',
		description:
			'Replace the editable fields of the department with the supplied values.',
	},
	'inventory.getStatistics': {
		riskLevel: 'read',
		description:
			'Return managed and unmanaged totals for computers and mobile devices.',
	},
	'mobileDevices.get': {
		riskLevel: 'read',
		description:
			'Read a mobile-device inventory summary by its Jamf Pro record ID.',
	},
	'mobileDevices.list': {
		riskLevel: 'read',
		description:
			'List mobile-device inventory summaries by zero-based page. Responses include totalCount for paging.',
	},
	'sites.list': {
		riskLevel: 'read',
		description: 'List the sites defined in the connected Jamf Pro instance.',
	},
	'version.get': {
		riskLevel: 'read',
		description:
			'Read the installed Jamf Pro version from the connected instance.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof jamfEndpointsNested>;
