// Generated with endpoints/operation-types.ts from NinjaOne's OpenAPI spec:
// one entry per operation in ninjaone-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { ninjaoneSchemaEntry } from './openapi-schema';
import { createNinjaOneOperation as op } from './operations';

export const ninjaoneEndpointsNested = {
	activities: {
		list: op('activities.list'),
		listForDevice: op('activities.listForDevice'),
	},
	alerts: {
		list: op('alerts.list'),
		listForDevice: op('alerts.listForDevice'),
	},
	devices: {
		get: op('devices.get'),
		list: op('devices.list'),
		listForOrganization: op('devices.listForOrganization'),
		rename: op('devices.rename'),
	},
	inventory: {
		listDisks: op('inventory.listDisks'),
		listProcessors: op('inventory.listProcessors'),
		listSoftware: op('inventory.listSoftware'),
		listVolumes: op('inventory.listVolumes'),
	},
	locations: {
		create: op('locations.create'),
		list: op('locations.list'),
		listForOrganization: op('locations.listForOrganization'),
	},
	organizations: {
		get: op('organizations.get'),
		list: op('organizations.list'),
		update: op('organizations.update'),
	},
	patches: {
		listOperatingSystem: op('patches.listOperatingSystem'),
		listSoftware: op('patches.listSoftware'),
	},
	policies: {
		list: op('policies.list'),
	},
} as const;

export const ninjaoneEndpointSchemas = {
	'activities.list': ninjaoneSchemaEntry('activities.list'),
	'activities.listForDevice': ninjaoneSchemaEntry('activities.listForDevice'),
	'alerts.list': ninjaoneSchemaEntry('alerts.list'),
	'alerts.listForDevice': ninjaoneSchemaEntry('alerts.listForDevice'),
	'devices.get': ninjaoneSchemaEntry('devices.get'),
	'devices.list': ninjaoneSchemaEntry('devices.list'),
	'devices.listForOrganization': ninjaoneSchemaEntry(
		'devices.listForOrganization',
	),
	'devices.rename': ninjaoneSchemaEntry('devices.rename'),
	'inventory.listDisks': ninjaoneSchemaEntry('inventory.listDisks'),
	'inventory.listProcessors': ninjaoneSchemaEntry('inventory.listProcessors'),
	'inventory.listSoftware': ninjaoneSchemaEntry('inventory.listSoftware'),
	'inventory.listVolumes': ninjaoneSchemaEntry('inventory.listVolumes'),
	'locations.create': ninjaoneSchemaEntry('locations.create'),
	'locations.list': ninjaoneSchemaEntry('locations.list'),
	'locations.listForOrganization': ninjaoneSchemaEntry(
		'locations.listForOrganization',
	),
	'organizations.get': ninjaoneSchemaEntry('organizations.get'),
	'organizations.list': ninjaoneSchemaEntry('organizations.list'),
	'organizations.update': ninjaoneSchemaEntry('organizations.update'),
	'patches.listOperatingSystem': ninjaoneSchemaEntry(
		'patches.listOperatingSystem',
	),
	'patches.listSoftware': ninjaoneSchemaEntry('patches.listSoftware'),
	'policies.list': ninjaoneSchemaEntry('policies.list'),
} satisfies RequiredPluginEndpointSchemas<typeof ninjaoneEndpointsNested>;

export const ninjaoneEndpointMeta = {
	'activities.list': {
		riskLevel: 'read',
		description:
			'List activity metadata, ordered newest first, with time and activity ID filters.',
	},
	'activities.listForDevice': {
		riskLevel: 'read',
		description:
			'List activity metadata for one device with time or activity ID filters.',
	},
	'alerts.list': {
		riskLevel: 'read',
		description: 'List active alert metadata for the current NinjaOne account.',
	},
	'alerts.listForDevice': {
		riskLevel: 'read',
		description:
			'List active alert classifications and times for a specified device.',
	},
	'devices.get': {
		riskLevel: 'read',
		description: 'Read the inventory and policy identifiers of one device.',
	},
	'devices.list': {
		riskLevel: 'read',
		description:
			'List managed device metadata, with after and pageSize for cursor pagination.',
	},
	'devices.listForOrganization': {
		riskLevel: 'read',
		description:
			'List device inventory for one organization, with optional page size and cursor.',
	},
	'devices.rename': {
		riskLevel: 'write',
		description:
			'Change a managed device display name through the inventory record.',
	},
	'inventory.listDisks': {
		riskLevel: 'read',
		description:
			'Read physical disk models, capacity and health for one device.',
	},
	'inventory.listProcessors': {
		riskLevel: 'read',
		description:
			'Read model, architecture, clock speed and core counts for one device.',
	},
	'inventory.listSoftware': {
		riskLevel: 'read',
		description:
			'List installed software versions, publishers and installation dates for one device.',
	},
	'inventory.listVolumes': {
		riskLevel: 'read',
		description:
			'Read volume labels, capacity, filesystem and encryption status.',
	},
	'locations.create': {
		riskLevel: 'write',
		description: 'Add a named location to one organization.',
	},
	'locations.list': {
		riskLevel: 'read',
		description:
			'List location names and organization IDs across this account.',
	},
	'locations.listForOrganization': {
		riskLevel: 'read',
		description: 'List location display metadata within one organization.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description:
			'Read an organization record with location and policy identifiers.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description:
			'List managed organizations. Use the last ID as after for the next batch.',
	},
	'organizations.update': {
		riskLevel: 'write',
		description: 'Update an organization name and optional description.',
	},
	'patches.listOperatingSystem': {
		riskLevel: 'read',
		description:
			'List operating-system patch severity, status and version details for one device.',
	},
	'patches.listSoftware': {
		riskLevel: 'read',
		description:
			'List software patch status and release metadata for one device.',
	},
	'policies.list': {
		riskLevel: 'read',
		description:
			'List the names and policy IDs associated with each device class.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof ninjaoneEndpointsNested>;
