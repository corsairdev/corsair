// Generated with endpoints/operation-types.ts from ControlD's OpenAPI spec:
// one entry per operation in controld-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { controldSchemaEntry } from './openapi-schema';
import { createControlDOperation as op } from './operations';

export const controldEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	analytics: {
		listLevels: op('analytics.listLevels'),
		listRegions: op('analytics.listRegions'),
	},
	endpoints: {
		create: op('endpoints.create'),
		delete: op('endpoints.delete'),
		list: op('endpoints.list'),
		listTypes: op('endpoints.listTypes'),
		update: op('endpoints.update'),
	},
	filters: {
		listExternal: op('filters.listExternal'),
		listNative: op('filters.listNative'),
		set: op('filters.set'),
		setBatch: op('filters.setBatch'),
	},
	folders: {
		list: op('folders.list'),
	},
	internalDomains: {
		list: op('internalDomains.list'),
	},
	organizations: {
		get: op('organizations.get'),
		listChildren: op('organizations.listChildren'),
	},
	profiles: {
		create: op('profiles.create'),
		delete: op('profiles.delete'),
		getDefaultRule: op('profiles.getDefaultRule'),
		list: op('profiles.list'),
		listOptions: op('profiles.listOptions'),
		rename: op('profiles.rename'),
	},
	restrictions: {
		disable: op('restrictions.disable'),
		listAvailable: op('restrictions.listAvailable'),
		listEnabled: op('restrictions.listEnabled'),
		set: op('restrictions.set'),
	},
	rules: {
		createBlock: op('rules.createBlock'),
		delete: op('rules.delete'),
		list: op('rules.list'),
	},
	services: {
		listCategories: op('services.listCategories'),
		listCategory: op('services.listCategory'),
		listProfile: op('services.listProfile'),
	},
} as const;

export const controldEndpointSchemas = {
	'account.get': controldSchemaEntry('account.get'),
	'analytics.listLevels': controldSchemaEntry('analytics.listLevels'),
	'analytics.listRegions': controldSchemaEntry('analytics.listRegions'),
	'endpoints.create': controldSchemaEntry('endpoints.create'),
	'endpoints.delete': controldSchemaEntry('endpoints.delete'),
	'endpoints.list': controldSchemaEntry('endpoints.list'),
	'endpoints.listTypes': controldSchemaEntry('endpoints.listTypes'),
	'endpoints.update': controldSchemaEntry('endpoints.update'),
	'filters.listExternal': controldSchemaEntry('filters.listExternal'),
	'filters.listNative': controldSchemaEntry('filters.listNative'),
	'filters.set': controldSchemaEntry('filters.set'),
	'filters.setBatch': controldSchemaEntry('filters.setBatch'),
	'folders.list': controldSchemaEntry('folders.list'),
	'internalDomains.list': controldSchemaEntry('internalDomains.list'),
	'organizations.get': controldSchemaEntry('organizations.get'),
	'organizations.listChildren': controldSchemaEntry(
		'organizations.listChildren',
	),
	'profiles.create': controldSchemaEntry('profiles.create'),
	'profiles.delete': controldSchemaEntry('profiles.delete'),
	'profiles.getDefaultRule': controldSchemaEntry('profiles.getDefaultRule'),
	'profiles.list': controldSchemaEntry('profiles.list'),
	'profiles.listOptions': controldSchemaEntry('profiles.listOptions'),
	'profiles.rename': controldSchemaEntry('profiles.rename'),
	'restrictions.disable': controldSchemaEntry('restrictions.disable'),
	'restrictions.listAvailable': controldSchemaEntry(
		'restrictions.listAvailable',
	),
	'restrictions.listEnabled': controldSchemaEntry('restrictions.listEnabled'),
	'restrictions.set': controldSchemaEntry('restrictions.set'),
	'rules.createBlock': controldSchemaEntry('rules.createBlock'),
	'rules.delete': controldSchemaEntry('rules.delete'),
	'rules.list': controldSchemaEntry('rules.list'),
	'services.listCategories': controldSchemaEntry('services.listCategories'),
	'services.listCategory': controldSchemaEntry('services.listCategory'),
	'services.listProfile': controldSchemaEntry('services.listProfile'),
} satisfies RequiredPluginEndpointSchemas<typeof controldEndpointsNested>;

export const controldEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Read status and settings for the Control D account associated with the access token.',
	},
	'analytics.listLevels': {
		riskLevel: 'read',
		description: 'List the available DNS analytics collection levels.',
	},
	'analytics.listRegions': {
		riskLevel: 'read',
		description:
			'List regions available for storing aggregate and detailed analytics.',
	},
	'endpoints.create': {
		riskLevel: 'destructive',
		description:
			'Provision a DNS endpoint using a selected profile. This may consume an endpoint allocation.',
	},
	'endpoints.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a resolver endpoint. Devices still using it can lose DNS resolution.',
	},
	'endpoints.list': {
		riskLevel: 'read',
		description:
			'List managed DNS endpoints and the profiles they enforce. Resolver and provisioning URLs are excluded.',
	},
	'endpoints.listTypes': {
		riskLevel: 'read',
		description:
			'List endpoint types and the identifiers to use when creating an endpoint.',
	},
	'endpoints.update': {
		riskLevel: 'destructive',
		description:
			'Update an endpoint’s name, description, profile assignment, or analytics level. These changes can affect DNS policy and privacy.',
	},
	'filters.listExternal': {
		riskLevel: 'read',
		description:
			'List external filters and their current state on the selected profile.',
	},
	'filters.listNative': {
		riskLevel: 'read',
		description:
			'List native filters and their current state on the selected profile.',
	},
	'filters.set': {
		riskLevel: 'destructive',
		description:
			'Enable or disable one native or external filter. Use the filter identifier returned by the corresponding list call.',
	},
	'filters.setBatch': {
		riskLevel: 'destructive',
		description:
			'Set enabled state for multiple profile filters in one request. Changes apply to every endpoint enforcing the profile.',
	},
	'folders.list': {
		riskLevel: 'read',
		description:
			'List rule folders, their actions and rule counts for the selected profile.',
	},
	'internalDomains.list': {
		riskLevel: 'read',
		description:
			'Read the local, inherited and effective internal domain configuration for an organization.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description:
			'Read organization metadata using an organization account token.',
	},
	'organizations.listChildren': {
		riskLevel: 'read',
		description:
			'List sub-organizations accessible from the parent organization.',
	},
	'profiles.create': {
		riskLevel: 'destructive',
		description:
			'Create a blank DNS profile or clone an existing profile within the selected organization.',
	},
	'profiles.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently remove a DNS profile. This can affect devices configured to enforce the profile.',
	},
	'profiles.getDefaultRule': {
		riskLevel: 'read',
		description:
			'Read the default DNS action applied when no more specific rule matches.',
	},
	'profiles.list': {
		riskLevel: 'read',
		description:
			'List configured profiles and their primary keys for the account or selected sub-organization.',
	},
	'profiles.listOptions': {
		riskLevel: 'read',
		description:
			'List supported profile options and their documented settings.',
	},
	'profiles.rename': {
		riskLevel: 'destructive',
		description: 'Rename an existing profile without changing its DNS policy.',
	},
	'restrictions.disable': {
		riskLevel: 'destructive',
		description:
			'Turn off a specified profile restriction. Disabling a restriction changes DNS behavior on associated endpoints.',
	},
	'restrictions.listAvailable': {
		riskLevel: 'read',
		description:
			'List available restrictions, with IDs and display descriptions, that can be configured on profiles.',
	},
	'restrictions.listEnabled': {
		riskLevel: 'read',
		description: 'List enabled restriction identifiers for the given profile.',
	},
	'restrictions.set': {
		riskLevel: 'destructive',
		description:
			'Enable or disable one restriction on a profile. This can change DNS behavior for all endpoints enforcing it.',
	},
	'rules.createBlock': {
		riskLevel: 'destructive',
		description:
			'Add enabled blocking rules for specific hostnames on a profile. Devices enforcing the profile can lose DNS access to the matching names.',
	},
	'rules.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the explicit rule for the hostname from the profile. This can expose an underlying rule with a different action.',
	},
	'rules.list': {
		riskLevel: 'read',
		description:
			'List explicit rules in a selected folder. Omit the folder identifier or pass zero for the root folder.',
	},
	'services.listCategories': {
		riskLevel: 'read',
		description:
			'List the categories used to group Control D’s predefined services.',
	},
	'services.listCategory': {
		riskLevel: 'read',
		description: 'List predefined services in the given category.',
	},
	'services.listProfile': {
		riskLevel: 'read',
		description: 'List the service rules configured for the selected profile.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof controldEndpointsNested>;
