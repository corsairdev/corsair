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
		act: op('alerts.act'),
		get: op('alerts.get'),
		list: op('alerts.list'),
	},
	allowedItems: {
		create: op('allowedItems.create'),
		delete: op('allowedItems.delete'),
		get: op('allowedItems.get'),
		list: op('allowedItems.list'),
		update: op('allowedItems.update'),
	},
	blockedItems: {
		create: op('blockedItems.create'),
		delete: op('blockedItems.delete'),
		get: op('blockedItems.get'),
		list: op('blockedItems.list'),
	},
	endpointGroups: {
		addEndpoints: op('endpointGroups.addEndpoints'),
		create: op('endpointGroups.create'),
		delete: op('endpointGroups.delete'),
		get: op('endpointGroups.get'),
		list: op('endpointGroups.list'),
		listByType: op('endpointGroups.listByType'),
		listEndpoints: op('endpointGroups.listEndpoints'),
		removeEndpoint: op('endpointGroups.removeEndpoint'),
		removeEndpoints: op('endpointGroups.removeEndpoints'),
		update: op('endpointGroups.update'),
	},
	endpoints: {
		get: op('endpoints.get'),
		getAdaptiveProtection: op('endpoints.getAdaptiveProtection'),
		getIsolation: op('endpoints.getIsolation'),
		list: op('endpoints.list'),
		requestUpdateCheck: op('endpoints.requestUpdateCheck'),
		scan: op('endpoints.scan'),
		updateIsolation: op('endpoints.updateIsolation'),
		updateIsolationMany: op('endpoints.updateIsolationMany'),
	},
	intrusionPreventionExclusions: {
		create: op('intrusionPreventionExclusions.create'),
		delete: op('intrusionPreventionExclusions.delete'),
		get: op('intrusionPreventionExclusions.get'),
		list: op('intrusionPreventionExclusions.list'),
		update: op('intrusionPreventionExclusions.update'),
	},
	isolationExclusions: {
		create: op('isolationExclusions.create'),
		delete: op('isolationExclusions.delete'),
		get: op('isolationExclusions.get'),
		list: op('isolationExclusions.list'),
		update: op('isolationExclusions.update'),
	},
	peripherals: {
		get: op('peripherals.get'),
		list: op('peripherals.list'),
	},
	policies: {
		clone: op('policies.clone'),
		cloneBase: op('policies.cloneBase'),
		create: op('policies.create'),
		delete: op('policies.delete'),
		get: op('policies.get'),
		getBase: op('policies.getBase'),
		getBaseSetting: op('policies.getBaseSetting'),
		getBaseSettings: op('policies.getBaseSettings'),
		getSetting: op('policies.getSetting'),
		getSettings: op('policies.getSettings'),
		getSettingsMetadata: op('policies.getSettingsMetadata'),
		list: op('policies.list'),
		resetBaseSetting: op('policies.resetBaseSetting'),
		resetBaseSettings: op('policies.resetBaseSettings'),
		resetSetting: op('policies.resetSetting'),
		resetSettings: op('policies.resetSettings'),
		update: op('policies.update'),
		updateBase: op('policies.updateBase'),
		updateBaseSetting: op('policies.updateBaseSetting'),
		updateBaseSettings: op('policies.updateBaseSettings'),
		updateSettings: op('policies.updateSettings'),
	},
	roles: {
		get: op('roles.get'),
		list: op('roles.list'),
	},
	scanningExclusions: {
		create: op('scanningExclusions.create'),
		delete: op('scanningExclusions.delete'),
		get: op('scanningExclusions.get'),
		list: op('scanningExclusions.list'),
		update: op('scanningExclusions.update'),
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
	'alerts.act': sophoscentralSchemaEntry('alerts.act'),
	'alerts.get': sophoscentralSchemaEntry('alerts.get'),
	'alerts.list': sophoscentralSchemaEntry('alerts.list'),
	'allowedItems.create': sophoscentralSchemaEntry('allowedItems.create'),
	'allowedItems.delete': sophoscentralSchemaEntry('allowedItems.delete'),
	'allowedItems.get': sophoscentralSchemaEntry('allowedItems.get'),
	'allowedItems.list': sophoscentralSchemaEntry('allowedItems.list'),
	'allowedItems.update': sophoscentralSchemaEntry('allowedItems.update'),
	'blockedItems.create': sophoscentralSchemaEntry('blockedItems.create'),
	'blockedItems.delete': sophoscentralSchemaEntry('blockedItems.delete'),
	'blockedItems.get': sophoscentralSchemaEntry('blockedItems.get'),
	'blockedItems.list': sophoscentralSchemaEntry('blockedItems.list'),
	'endpointGroups.addEndpoints': sophoscentralSchemaEntry(
		'endpointGroups.addEndpoints',
	),
	'endpointGroups.create': sophoscentralSchemaEntry('endpointGroups.create'),
	'endpointGroups.delete': sophoscentralSchemaEntry('endpointGroups.delete'),
	'endpointGroups.get': sophoscentralSchemaEntry('endpointGroups.get'),
	'endpointGroups.list': sophoscentralSchemaEntry('endpointGroups.list'),
	'endpointGroups.listByType': sophoscentralSchemaEntry(
		'endpointGroups.listByType',
	),
	'endpointGroups.listEndpoints': sophoscentralSchemaEntry(
		'endpointGroups.listEndpoints',
	),
	'endpointGroups.removeEndpoint': sophoscentralSchemaEntry(
		'endpointGroups.removeEndpoint',
	),
	'endpointGroups.removeEndpoints': sophoscentralSchemaEntry(
		'endpointGroups.removeEndpoints',
	),
	'endpointGroups.update': sophoscentralSchemaEntry('endpointGroups.update'),
	'endpoints.get': sophoscentralSchemaEntry('endpoints.get'),
	'endpoints.getAdaptiveProtection': sophoscentralSchemaEntry(
		'endpoints.getAdaptiveProtection',
	),
	'endpoints.getIsolation': sophoscentralSchemaEntry('endpoints.getIsolation'),
	'endpoints.list': sophoscentralSchemaEntry('endpoints.list'),
	'endpoints.requestUpdateCheck': sophoscentralSchemaEntry(
		'endpoints.requestUpdateCheck',
	),
	'endpoints.scan': sophoscentralSchemaEntry('endpoints.scan'),
	'endpoints.updateIsolation': sophoscentralSchemaEntry(
		'endpoints.updateIsolation',
	),
	'endpoints.updateIsolationMany': sophoscentralSchemaEntry(
		'endpoints.updateIsolationMany',
	),
	'intrusionPreventionExclusions.create': sophoscentralSchemaEntry(
		'intrusionPreventionExclusions.create',
	),
	'intrusionPreventionExclusions.delete': sophoscentralSchemaEntry(
		'intrusionPreventionExclusions.delete',
	),
	'intrusionPreventionExclusions.get': sophoscentralSchemaEntry(
		'intrusionPreventionExclusions.get',
	),
	'intrusionPreventionExclusions.list': sophoscentralSchemaEntry(
		'intrusionPreventionExclusions.list',
	),
	'intrusionPreventionExclusions.update': sophoscentralSchemaEntry(
		'intrusionPreventionExclusions.update',
	),
	'isolationExclusions.create': sophoscentralSchemaEntry(
		'isolationExclusions.create',
	),
	'isolationExclusions.delete': sophoscentralSchemaEntry(
		'isolationExclusions.delete',
	),
	'isolationExclusions.get': sophoscentralSchemaEntry(
		'isolationExclusions.get',
	),
	'isolationExclusions.list': sophoscentralSchemaEntry(
		'isolationExclusions.list',
	),
	'isolationExclusions.update': sophoscentralSchemaEntry(
		'isolationExclusions.update',
	),
	'peripherals.get': sophoscentralSchemaEntry('peripherals.get'),
	'peripherals.list': sophoscentralSchemaEntry('peripherals.list'),
	'policies.clone': sophoscentralSchemaEntry('policies.clone'),
	'policies.cloneBase': sophoscentralSchemaEntry('policies.cloneBase'),
	'policies.create': sophoscentralSchemaEntry('policies.create'),
	'policies.delete': sophoscentralSchemaEntry('policies.delete'),
	'policies.get': sophoscentralSchemaEntry('policies.get'),
	'policies.getBase': sophoscentralSchemaEntry('policies.getBase'),
	'policies.getBaseSetting': sophoscentralSchemaEntry(
		'policies.getBaseSetting',
	),
	'policies.getBaseSettings': sophoscentralSchemaEntry(
		'policies.getBaseSettings',
	),
	'policies.getSetting': sophoscentralSchemaEntry('policies.getSetting'),
	'policies.getSettings': sophoscentralSchemaEntry('policies.getSettings'),
	'policies.getSettingsMetadata': sophoscentralSchemaEntry(
		'policies.getSettingsMetadata',
	),
	'policies.list': sophoscentralSchemaEntry('policies.list'),
	'policies.resetBaseSetting': sophoscentralSchemaEntry(
		'policies.resetBaseSetting',
	),
	'policies.resetBaseSettings': sophoscentralSchemaEntry(
		'policies.resetBaseSettings',
	),
	'policies.resetSetting': sophoscentralSchemaEntry('policies.resetSetting'),
	'policies.resetSettings': sophoscentralSchemaEntry('policies.resetSettings'),
	'policies.update': sophoscentralSchemaEntry('policies.update'),
	'policies.updateBase': sophoscentralSchemaEntry('policies.updateBase'),
	'policies.updateBaseSetting': sophoscentralSchemaEntry(
		'policies.updateBaseSetting',
	),
	'policies.updateBaseSettings': sophoscentralSchemaEntry(
		'policies.updateBaseSettings',
	),
	'policies.updateSettings': sophoscentralSchemaEntry(
		'policies.updateSettings',
	),
	'roles.get': sophoscentralSchemaEntry('roles.get'),
	'roles.list': sophoscentralSchemaEntry('roles.list'),
	'scanningExclusions.create': sophoscentralSchemaEntry(
		'scanningExclusions.create',
	),
	'scanningExclusions.delete': sophoscentralSchemaEntry(
		'scanningExclusions.delete',
	),
	'scanningExclusions.get': sophoscentralSchemaEntry('scanningExclusions.get'),
	'scanningExclusions.list': sophoscentralSchemaEntry(
		'scanningExclusions.list',
	),
	'scanningExclusions.update': sophoscentralSchemaEntry(
		'scanningExclusions.update',
	),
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
	'alerts.act': {
		riskLevel: 'destructive',
		description:
			"Take one of an alert's allowedActions, such as acknowledge, cleanVirus or clearThreat. Some actions message the user.",
	},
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
	'allowedItems.create': {
		riskLevel: 'destructive',
		description:
			'Allow an application on every endpoint by path, SHA-256 or certificate signer, so detections stop blocking it.',
	},
	'allowedItems.delete': {
		riskLevel: 'destructive',
		description: 'Stop allowing an application. Detections can block it again.',
	},
	'allowedItems.get': {
		riskLevel: 'read',
		description: 'Get one allowed application by ID.',
	},
	'allowedItems.list': {
		riskLevel: 'read',
		description:
			'List applications allowed on every endpoint by path, SHA-256 or certificate signer.',
	},
	'allowedItems.update': {
		riskLevel: 'write',
		description: 'Change the comment on an allowed application.',
	},
	'blockedItems.create': {
		riskLevel: 'write',
		description: 'Block an application on every endpoint by its SHA-256.',
	},
	'blockedItems.delete': {
		riskLevel: 'destructive',
		description: 'Unblock an application.',
	},
	'blockedItems.get': {
		riskLevel: 'read',
		description: 'Get one blocked application by ID.',
	},
	'blockedItems.list': {
		riskLevel: 'read',
		description: 'List applications blocked on every endpoint by SHA-256.',
	},
	'endpointGroups.addEndpoints': {
		riskLevel: 'destructive',
		description:
			'Add endpoints to a group by ID. Reports IDs it could not find or of the wrong type.',
	},
	'endpointGroups.create': {
		riskLevel: 'write',
		description:
			'Create an empty computer or server group. Endpoints keep their current group assignments.',
	},
	'endpointGroups.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an endpoint group. Its endpoints stay in Sophos Central, outside the group.',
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
	'endpointGroups.removeEndpoint': {
		riskLevel: 'destructive',
		description:
			'Remove one endpoint from a group. The endpoint stays in Sophos Central.',
	},
	'endpointGroups.removeEndpoints': {
		riskLevel: 'destructive',
		description:
			'Remove up to 50 endpoints from a group by ID. The endpoints stay in Sophos Central.',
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
	'endpoints.getIsolation': {
		riskLevel: 'read',
		description:
			'Read whether isolation is requested for an endpoint (enabled is the desired state, not proof the endpoint is cut off) and when it was last turned on or off.',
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
	'endpoints.updateIsolation': {
		riskLevel: 'destructive',
		description:
			'Request isolation of one endpoint from the network, or its end. The reply is the requested state; the endpoint applies it when it next checks in.',
	},
	'endpoints.updateIsolationMany': {
		riskLevel: 'destructive',
		description:
			'Request isolation of up to 500 endpoints from the network, or its end, in one call. Isolation exclusions still pass. Check per-endpoint errors in the reply.',
	},
	'intrusionPreventionExclusions.create': {
		riskLevel: 'destructive',
		description:
			'Exclude traffic from intrusion prevention checks by local or remote ports, remote addresses and direction.',
	},
	'intrusionPreventionExclusions.delete': {
		riskLevel: 'destructive',
		description: 'Delete an intrusion prevention exclusion.',
	},
	'intrusionPreventionExclusions.get': {
		riskLevel: 'read',
		description: 'Get one intrusion prevention exclusion by ID.',
	},
	'intrusionPreventionExclusions.list': {
		riskLevel: 'read',
		description:
			'List global intrusion prevention exclusions by ports, addresses and direction.',
	},
	'intrusionPreventionExclusions.update': {
		riskLevel: 'destructive',
		description:
			'Change the ports, addresses, direction or comment of an intrusion prevention exclusion.',
	},
	'isolationExclusions.create': {
		riskLevel: 'destructive',
		description:
			'Let isolated endpoints keep some traffic, by ports, remote addresses and direction.',
	},
	'isolationExclusions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an isolation exclusion. Isolated endpoints lose that traffic.',
	},
	'isolationExclusions.get': {
		riskLevel: 'read',
		description: 'Get one isolation exclusion by ID.',
	},
	'isolationExclusions.list': {
		riskLevel: 'read',
		description:
			'List the traffic isolated endpoints may still send or receive.',
	},
	'isolationExclusions.update': {
		riskLevel: 'destructive',
		description:
			'Change the ports, addresses, direction or comment of an isolation exclusion.',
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
	'policies.clone': {
		riskLevel: 'destructive',
		description:
			'Copy a policy and its settings under a new name. Check enabled and appliesTo in the reply: the copy can be live for the same endpoints.',
	},
	'policies.cloneBase': {
		riskLevel: 'destructive',
		description:
			'Copy the base policy of a policy type into a new named policy. Check enabled and appliesTo in the reply before relying on it.',
	},
	'policies.create': {
		riskLevel: 'destructive',
		description:
			'Create a policy, such as a server-threat-protection policy, with assignments and settings such as scanning exclusions in endpoint.threat-protection.exclusions.scanning.',
	},
	'policies.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a policy. Its endpoints fall back to the next matching policy or the base policy.',
	},
	'policies.get': {
		riskLevel: 'read',
		description: 'Get one policy with its assignments and every setting value.',
	},
	'policies.getBase': {
		riskLevel: 'read',
		description:
			'Get the base policy of a policy type: the settings endpoints use when no other policy applies.',
	},
	'policies.getBaseSetting': {
		riskLevel: 'read',
		description: 'Get one setting of the base policy of a policy type.',
	},
	'policies.getBaseSettings': {
		riskLevel: 'read',
		description: 'Get every setting of the base policy of a policy type.',
	},
	'policies.getSetting': {
		riskLevel: 'read',
		description: 'Get one setting of a policy by its setting key.',
	},
	'policies.getSettings': {
		riskLevel: 'read',
		description: 'Get every setting of a policy, keyed by setting key.',
	},
	'policies.getSettingsMetadata': {
		riskLevel: 'read',
		description:
			'List the setting keys, value types and defaults each policy type accepts. Use it before writing settings.',
	},
	'policies.list': {
		riskLevel: 'read',
		description:
			'List policies with their type, priority, assignments and settings. Filter by policyType.',
	},
	'policies.resetBaseSetting': {
		riskLevel: 'destructive',
		description:
			'Reset one setting of the base policy of a policy type to its Sophos default.',
	},
	'policies.resetBaseSettings': {
		riskLevel: 'destructive',
		description:
			'Reset every setting of the base policy of a policy type to the Sophos defaults.',
	},
	'policies.resetSetting': {
		riskLevel: 'destructive',
		description:
			'Reset one setting of a policy to its Sophos default. The custom value is lost.',
	},
	'policies.resetSettings': {
		riskLevel: 'destructive',
		description:
			'Reset every setting of a policy to the Sophos defaults. Custom values, exclusions included, are lost.',
	},
	'policies.update': {
		riskLevel: 'destructive',
		description:
			'Rename, reprioritize, turn on or off, reassign, or change settings of a policy. addAppliesTo and removeAppliesTo change assignments without replacing them.',
	},
	'policies.updateBase': {
		riskLevel: 'destructive',
		description:
			'Change settings of the base policy of a policy type. It applies to every endpoint with no other policy.',
	},
	'policies.updateBaseSetting': {
		riskLevel: 'destructive',
		description: 'Change one setting of the base policy of a policy type.',
	},
	'policies.updateBaseSettings': {
		riskLevel: 'destructive',
		description:
			'Change some settings of the base policy of a policy type. Settings left out keep their values.',
	},
	'policies.updateSettings': {
		riskLevel: 'destructive',
		description:
			'Change some settings of a policy. Settings left out keep their values. An array value, such as a scanning exclusion list, replaces the whole list.',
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
	'scanningExclusions.create': {
		riskLevel: 'destructive',
		description:
			'Add a global scanning exclusion for every endpoint: a path (end a folder with \\), a process, a website or a PUA name. Use a policy setting to exclude for some servers only.',
	},
	'scanningExclusions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a global scanning exclusion. Endpoints scan that item again.',
	},
	'scanningExclusions.get': {
		riskLevel: 'read',
		description: 'Get one global scanning exclusion by ID.',
	},
	'scanningExclusions.list': {
		riskLevel: 'read',
		description:
			'List global scanning exclusions (files, folders, processes, websites, PUAs) that apply to every endpoint.',
	},
	'scanningExclusions.update': {
		riskLevel: 'destructive',
		description:
			'Change the value, scan mode or comment of a global scanning exclusion.',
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
