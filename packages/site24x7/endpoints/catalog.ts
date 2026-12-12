// Generated with endpoints/operation-types.ts from Site24x7's OpenAPI spec:
// one entry per operation in site24x7-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { site24x7SchemaEntry } from './openapi-schema';
import { createSite24x7Operation as op } from './operations';

export const site24x7EndpointsNested = {
	locationProfiles: {
		get: op('locationProfiles.get'),
		list: op('locationProfiles.list'),
	},
	locations: {
		list: op('locations.list'),
	},
	maintenance: {
		get: op('maintenance.get'),
		list: op('maintenance.list'),
	},
	monitorGroups: {
		delete: op('monitorGroups.delete'),
		get: op('monitorGroups.get'),
		list: op('monitorGroups.list'),
	},
	monitorTypes: {
		list: op('monitorTypes.list'),
	},
	monitors: {
		delete: op('monitors.delete'),
		get: op('monitors.get'),
		list: op('monitors.list'),
		listGroups: op('monitors.listGroups'),
	},
	slas: {
		get: op('slas.get'),
		list: op('slas.list'),
	},
	status: {
		getCounts: op('status.getCounts'),
		getGroupCounts: op('status.getGroupCounts'),
		list: op('status.list'),
		listTypeCounts: op('status.listTypeCounts'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
		listMonitors: op('tags.listMonitors'),
		update: op('tags.update'),
	},
} as const;

export const site24x7EndpointSchemas = {
	'locationProfiles.get': site24x7SchemaEntry('locationProfiles.get'),
	'locationProfiles.list': site24x7SchemaEntry('locationProfiles.list'),
	'locations.list': site24x7SchemaEntry('locations.list'),
	'maintenance.get': site24x7SchemaEntry('maintenance.get'),
	'maintenance.list': site24x7SchemaEntry('maintenance.list'),
	'monitorGroups.delete': site24x7SchemaEntry('monitorGroups.delete'),
	'monitorGroups.get': site24x7SchemaEntry('monitorGroups.get'),
	'monitorGroups.list': site24x7SchemaEntry('monitorGroups.list'),
	'monitorTypes.list': site24x7SchemaEntry('monitorTypes.list'),
	'monitors.delete': site24x7SchemaEntry('monitors.delete'),
	'monitors.get': site24x7SchemaEntry('monitors.get'),
	'monitors.list': site24x7SchemaEntry('monitors.list'),
	'monitors.listGroups': site24x7SchemaEntry('monitors.listGroups'),
	'slas.get': site24x7SchemaEntry('slas.get'),
	'slas.list': site24x7SchemaEntry('slas.list'),
	'status.getCounts': site24x7SchemaEntry('status.getCounts'),
	'status.getGroupCounts': site24x7SchemaEntry('status.getGroupCounts'),
	'status.list': site24x7SchemaEntry('status.list'),
	'status.listTypeCounts': site24x7SchemaEntry('status.listTypeCounts'),
	'tags.create': site24x7SchemaEntry('tags.create'),
	'tags.delete': site24x7SchemaEntry('tags.delete'),
	'tags.get': site24x7SchemaEntry('tags.get'),
	'tags.list': site24x7SchemaEntry('tags.list'),
	'tags.listMonitors': site24x7SchemaEntry('tags.listMonitors'),
	'tags.update': site24x7SchemaEntry('tags.update'),
} satisfies RequiredPluginEndpointSchemas<typeof site24x7EndpointsNested>;

export const site24x7EndpointMeta = {
	'locationProfiles.get': {
		riskLevel: 'read',
		description:
			'Read the primary and secondary monitoring locations assigned to one profile.',
	},
	'locationProfiles.list': {
		riskLevel: 'read',
		description:
			"List the account's configured location profiles and their assigned locations.",
	},
	'locations.list': {
		riskLevel: 'read',
		description:
			'List the public monitoring locations available in the current data center.',
	},
	'maintenance.get': {
		riskLevel: 'read',
		description: 'Read a maintenance window and its scheduled dates and times.',
	},
	'maintenance.list': {
		riskLevel: 'read',
		description:
			'List maintenance windows with their scheduling and current status.',
	},
	'monitorGroups.delete': {
		riskLevel: 'destructive',
		description: 'Remove the selected monitor group from the Site24x7 account.',
	},
	'monitorGroups.get': {
		riskLevel: 'read',
		description:
			'Read the membership and alert-suppression state of the selected monitor group.',
	},
	'monitorGroups.list': {
		riskLevel: 'read',
		description:
			'List monitor groups and choose whether to include their subgroups.',
	},
	'monitorTypes.list': {
		riskLevel: 'read',
		description:
			'List the monitor-type names and IDs recognized by this Site24x7 data center.',
	},
	'monitors.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a monitor and stop collecting its future measurements and alerts.',
	},
	'monitors.get': {
		riskLevel: 'read',
		description:
			"Read a monitor's type, display name and assigned profiles using its Site24x7 ID.",
	},
	'monitors.list': {
		riskLevel: 'read',
		description:
			'List Site24x7 monitors and return their IDs, types and profile references.',
	},
	'monitors.listGroups': {
		riskLevel: 'read',
		description: 'List the monitor groups that contain the selected monitor.',
	},
	'slas.get': {
		riskLevel: 'read',
		description:
			'Read one service level agreement configuration by its Site24x7 ID.',
	},
	'slas.list': {
		riskLevel: 'read',
		description:
			'List configured service level agreements and their business-hours policy references.',
	},
	'status.getCounts': {
		riskLevel: 'read',
		description: 'Count monitors across the account by their current status.',
	},
	'status.getGroupCounts': {
		riskLevel: 'read',
		description: 'Count monitors in one monitor group by their current status.',
	},
	'status.list': {
		riskLevel: 'read',
		description:
			'Read the current monitor statuses. Include APM or suspended monitors and filter the returned summaries by status codes.',
	},
	'status.listTypeCounts': {
		riskLevel: 'read',
		description: 'Count monitors by monitor type and current status.',
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			'Create a monitor tag with a display name, value, type and color.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		description: 'Remove the tag from the account and its associated monitors.',
	},
	'tags.get': {
		riskLevel: 'read',
		description:
			'Read the value, type and color of a monitor tag using its tag ID.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'List monitor tags with their identifiers, labels, values and colors.',
	},
	'tags.listMonitors': {
		riskLevel: 'read',
		description: 'List the IDs of monitors associated with the selected tag.',
	},
	'tags.update': {
		riskLevel: 'write',
		description:
			'Update a monitor tag with the supplied display name, value, type and color.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof site24x7EndpointsNested>;
