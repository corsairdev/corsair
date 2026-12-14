// Generated with endpoints/operation-types.ts from SophosCentral's OpenAPI spec:
// one entry per operation in sophoscentral-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { sophoscentralSchemaEntry } from './openapi-schema';
import { createSophosCentralOperation as op } from './operations';

export const sophoscentralEndpointsNested = {
	alerts: {
		get: op('alerts.get'),
		list: op('alerts.list'),
	},
	endpointGroups: {
		create: op('endpointGroups.create'),
		get: op('endpointGroups.get'),
		list: op('endpointGroups.list'),
		listByType: op('endpointGroups.listByType'),
		listEndpoints: op('endpointGroups.listEndpoints'),
		update: op('endpointGroups.update'),
	},
	endpoints: {
		get: op('endpoints.get'),
		getAdaptiveProtection: op('endpoints.getAdaptiveProtection'),
		list: op('endpoints.list'),
		requestUpdateCheck: op('endpoints.requestUpdateCheck'),
		scan: op('endpoints.scan'),
	},
	peripherals: {
		get: op('peripherals.get'),
		list: op('peripherals.list'),
	},
	roles: {
		get: op('roles.get'),
		list: op('roles.list'),
	},
	settings: {
		getEventJournal: op('settings.getEventJournal'),
		getTamperProtection: op('settings.getTamperProtection'),
	},
	userGroups: {
		get: op('userGroups.get'),
		list: op('userGroups.list'),
	},
} as const;

export const sophoscentralEndpointSchemas = {
	'alerts.get': sophoscentralSchemaEntry('alerts.get'),
	'alerts.list': sophoscentralSchemaEntry('alerts.list'),
	'endpointGroups.create': sophoscentralSchemaEntry('endpointGroups.create'),
	'endpointGroups.get': sophoscentralSchemaEntry('endpointGroups.get'),
	'endpointGroups.list': sophoscentralSchemaEntry('endpointGroups.list'),
	'endpointGroups.listByType': sophoscentralSchemaEntry(
		'endpointGroups.listByType',
	),
	'endpointGroups.listEndpoints': sophoscentralSchemaEntry(
		'endpointGroups.listEndpoints',
	),
	'endpointGroups.update': sophoscentralSchemaEntry('endpointGroups.update'),
	'endpoints.get': sophoscentralSchemaEntry('endpoints.get'),
	'endpoints.getAdaptiveProtection': sophoscentralSchemaEntry(
		'endpoints.getAdaptiveProtection',
	),
	'endpoints.list': sophoscentralSchemaEntry('endpoints.list'),
	'endpoints.requestUpdateCheck': sophoscentralSchemaEntry(
		'endpoints.requestUpdateCheck',
	),
	'endpoints.scan': sophoscentralSchemaEntry('endpoints.scan'),
	'peripherals.get': sophoscentralSchemaEntry('peripherals.get'),
	'peripherals.list': sophoscentralSchemaEntry('peripherals.list'),
	'roles.get': sophoscentralSchemaEntry('roles.get'),
	'roles.list': sophoscentralSchemaEntry('roles.list'),
	'settings.getEventJournal': sophoscentralSchemaEntry(
		'settings.getEventJournal',
	),
	'settings.getTamperProtection': sophoscentralSchemaEntry(
		'settings.getTamperProtection',
	),
	'userGroups.get': sophoscentralSchemaEntry('userGroups.get'),
	'userGroups.list': sophoscentralSchemaEntry('userGroups.list'),
} satisfies RequiredPluginEndpointSchemas<typeof sophoscentralEndpointsNested>;

export const sophoscentralEndpointMeta = {
	'alerts.get': {
		riskLevel: 'read',
		description:
			'Read an alert by ID with its severity, category and raised time.',
	},
	'alerts.list': {
		riskLevel: 'read',
		description:
			'List alert metadata for a tenant. Use the next key to read a later page of the filtered results.',
	},
	'endpointGroups.create': {
		riskLevel: 'write',
		description:
			'Create an empty computer or server group. Endpoints keep their current group assignments.',
	},
	'endpointGroups.get': {
		riskLevel: 'read',
		description: 'Get the metadata and current endpoint count for a group.',
	},
	'endpointGroups.list': {
		riskLevel: 'read',
		description:
			'List endpoint groups with numbered pagination and optional group-type filtering.',
	},
	'endpointGroups.listByType': {
		riskLevel: 'read',
		description:
			'List numbered pages of endpoint groups of the requested computer or server type.',
	},
	'endpointGroups.listEndpoints': {
		riskLevel: 'read',
		description:
			'List endpoints in the selected group. Send the returned next key to read another page.',
	},
	'endpointGroups.update': {
		riskLevel: 'write',
		description:
			'Change the display name, description or both for an existing endpoint group.',
	},
	'endpoints.get': {
		riskLevel: 'read',
		description:
			'Get operating system, group membership and health metadata for one managed endpoint.',
	},
	'endpoints.getAdaptiveProtection': {
		riskLevel: 'read',
		description:
			'Read the actual and desired states of Adaptive Attack Protection for one endpoint.',
	},
	'endpoints.list': {
		riskLevel: 'read',
		description:
			'List managed endpoint inventory and health. Use pages.nextKey as pageFromKey for the next page.',
	},
	'endpoints.requestUpdateCheck': {
		riskLevel: 'write',
		description:
			'Ask an endpoint to check for current protection data and agent updates.',
	},
	'endpoints.scan': {
		riskLevel: 'write',
		description:
			'Request an endpoint protection scan and return the request status.',
	},
	'peripherals.get': {
		riskLevel: 'read',
		description:
			'Read the model, type and last recorded action for a detected peripheral.',
	},
	'peripherals.list': {
		riskLevel: 'read',
		description:
			'List detected peripherals by numbered page. Returns model, type and observation timestamps.',
	},
	'roles.get': {
		riskLevel: 'read',
		description:
			'Read a role and its assigned permission-set names by role ID.',
	},
	'roles.list': {
		riskLevel: 'read',
		description: 'List Sophos Central roles and their permission-set names.',
	},
	'settings.getEventJournal': {
		riskLevel: 'read',
		description:
			'Read the event journal disk limits and whether recommended settings apply to an endpoint type.',
	},
	'settings.getTamperProtection': {
		riskLevel: 'read',
		description:
			'Read whether the tenant has enabled global tamper protection.',
	},
	'userGroups.get': {
		riskLevel: 'read',
		description: 'Get the display metadata for a directory group by its ID.',
	},
	'userGroups.list': {
		riskLevel: 'read',
		description: 'List directory group metadata with numbered pagination.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof sophoscentralEndpointsNested
>;
