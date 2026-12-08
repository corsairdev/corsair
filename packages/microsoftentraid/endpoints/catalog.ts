// Generated with endpoints/operation-types.ts from MicrosoftEntraId's OpenAPI spec:
// one entry per operation in microsoftentraid-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { microsoftentraidSchemaEntry } from './openapi-schema';
import { createMicrosoftEntraIdOperation as op } from './operations';

export const microsoftentraidEndpointsNested = {
	applications: {
		addOwner: op('applications.addOwner'),
		create: op('applications.create'),
		delete: op('applications.delete'),
		delta: op('applications.delta'),
		get: op('applications.get'),
		list: op('applications.list'),
		listOwners: op('applications.listOwners'),
		removeOwner: op('applications.removeOwner'),
		update: op('applications.update'),
	},
	conditionalAccessPolicies: {
		create: op('conditionalAccessPolicies.create'),
		delete: op('conditionalAccessPolicies.delete'),
		get: op('conditionalAccessPolicies.get'),
		list: op('conditionalAccessPolicies.list'),
		update: op('conditionalAccessPolicies.update'),
	},
	directoryRoles: {
		activate: op('directoryRoles.activate'),
		addMember: op('directoryRoles.addMember'),
		delta: op('directoryRoles.delta'),
		get: op('directoryRoles.get'),
		list: op('directoryRoles.list'),
		listMembers: op('directoryRoles.listMembers'),
		removeMember: op('directoryRoles.removeMember'),
	},
	groups: {
		addMember: op('groups.addMember'),
		addOwner: op('groups.addOwner'),
		create: op('groups.create'),
		delete: op('groups.delete'),
		delta: op('groups.delta'),
		get: op('groups.get'),
		list: op('groups.list'),
		listMembers: op('groups.listMembers'),
		listMemberships: op('groups.listMemberships'),
		listOwners: op('groups.listOwners'),
		listTransitiveMembers: op('groups.listTransitiveMembers'),
		listTransitiveMemberships: op('groups.listTransitiveMemberships'),
		removeMember: op('groups.removeMember'),
		removeOwner: op('groups.removeOwner'),
		update: op('groups.update'),
	},
	servicePrincipals: {
		addOwner: op('servicePrincipals.addOwner'),
		create: op('servicePrincipals.create'),
		delete: op('servicePrincipals.delete'),
		delta: op('servicePrincipals.delta'),
		get: op('servicePrincipals.get'),
		list: op('servicePrincipals.list'),
		listMemberships: op('servicePrincipals.listMemberships'),
		listOwners: op('servicePrincipals.listOwners'),
		listTransitiveMemberships: op(
			'servicePrincipals.listTransitiveMemberships',
		),
		removeOwner: op('servicePrincipals.removeOwner'),
		update: op('servicePrincipals.update'),
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		delta: op('users.delta'),
		get: op('users.get'),
		list: op('users.list'),
		listMemberships: op('users.listMemberships'),
		listTransitiveMemberships: op('users.listTransitiveMemberships'),
		update: op('users.update'),
	},
} as const;

export const microsoftentraidEndpointSchemas = {
	'applications.addOwner': microsoftentraidSchemaEntry('applications.addOwner'),
	'applications.create': microsoftentraidSchemaEntry('applications.create'),
	'applications.delete': microsoftentraidSchemaEntry('applications.delete'),
	'applications.delta': microsoftentraidSchemaEntry('applications.delta'),
	'applications.get': microsoftentraidSchemaEntry('applications.get'),
	'applications.list': microsoftentraidSchemaEntry('applications.list'),
	'applications.listOwners': microsoftentraidSchemaEntry(
		'applications.listOwners',
	),
	'applications.removeOwner': microsoftentraidSchemaEntry(
		'applications.removeOwner',
	),
	'applications.update': microsoftentraidSchemaEntry('applications.update'),
	'conditionalAccessPolicies.create': microsoftentraidSchemaEntry(
		'conditionalAccessPolicies.create',
	),
	'conditionalAccessPolicies.delete': microsoftentraidSchemaEntry(
		'conditionalAccessPolicies.delete',
	),
	'conditionalAccessPolicies.get': microsoftentraidSchemaEntry(
		'conditionalAccessPolicies.get',
	),
	'conditionalAccessPolicies.list': microsoftentraidSchemaEntry(
		'conditionalAccessPolicies.list',
	),
	'conditionalAccessPolicies.update': microsoftentraidSchemaEntry(
		'conditionalAccessPolicies.update',
	),
	'directoryRoles.activate': microsoftentraidSchemaEntry(
		'directoryRoles.activate',
	),
	'directoryRoles.addMember': microsoftentraidSchemaEntry(
		'directoryRoles.addMember',
	),
	'directoryRoles.delta': microsoftentraidSchemaEntry('directoryRoles.delta'),
	'directoryRoles.get': microsoftentraidSchemaEntry('directoryRoles.get'),
	'directoryRoles.list': microsoftentraidSchemaEntry('directoryRoles.list'),
	'directoryRoles.listMembers': microsoftentraidSchemaEntry(
		'directoryRoles.listMembers',
	),
	'directoryRoles.removeMember': microsoftentraidSchemaEntry(
		'directoryRoles.removeMember',
	),
	'groups.addMember': microsoftentraidSchemaEntry('groups.addMember'),
	'groups.addOwner': microsoftentraidSchemaEntry('groups.addOwner'),
	'groups.create': microsoftentraidSchemaEntry('groups.create'),
	'groups.delete': microsoftentraidSchemaEntry('groups.delete'),
	'groups.delta': microsoftentraidSchemaEntry('groups.delta'),
	'groups.get': microsoftentraidSchemaEntry('groups.get'),
	'groups.list': microsoftentraidSchemaEntry('groups.list'),
	'groups.listMembers': microsoftentraidSchemaEntry('groups.listMembers'),
	'groups.listMemberships': microsoftentraidSchemaEntry(
		'groups.listMemberships',
	),
	'groups.listOwners': microsoftentraidSchemaEntry('groups.listOwners'),
	'groups.listTransitiveMembers': microsoftentraidSchemaEntry(
		'groups.listTransitiveMembers',
	),
	'groups.listTransitiveMemberships': microsoftentraidSchemaEntry(
		'groups.listTransitiveMemberships',
	),
	'groups.removeMember': microsoftentraidSchemaEntry('groups.removeMember'),
	'groups.removeOwner': microsoftentraidSchemaEntry('groups.removeOwner'),
	'groups.update': microsoftentraidSchemaEntry('groups.update'),
	'servicePrincipals.addOwner': microsoftentraidSchemaEntry(
		'servicePrincipals.addOwner',
	),
	'servicePrincipals.create': microsoftentraidSchemaEntry(
		'servicePrincipals.create',
	),
	'servicePrincipals.delete': microsoftentraidSchemaEntry(
		'servicePrincipals.delete',
	),
	'servicePrincipals.delta': microsoftentraidSchemaEntry(
		'servicePrincipals.delta',
	),
	'servicePrincipals.get': microsoftentraidSchemaEntry('servicePrincipals.get'),
	'servicePrincipals.list': microsoftentraidSchemaEntry(
		'servicePrincipals.list',
	),
	'servicePrincipals.listMemberships': microsoftentraidSchemaEntry(
		'servicePrincipals.listMemberships',
	),
	'servicePrincipals.listOwners': microsoftentraidSchemaEntry(
		'servicePrincipals.listOwners',
	),
	'servicePrincipals.listTransitiveMemberships': microsoftentraidSchemaEntry(
		'servicePrincipals.listTransitiveMemberships',
	),
	'servicePrincipals.removeOwner': microsoftentraidSchemaEntry(
		'servicePrincipals.removeOwner',
	),
	'servicePrincipals.update': microsoftentraidSchemaEntry(
		'servicePrincipals.update',
	),
	'users.create': microsoftentraidSchemaEntry('users.create'),
	'users.delete': microsoftentraidSchemaEntry('users.delete'),
	'users.delta': microsoftentraidSchemaEntry('users.delta'),
	'users.get': microsoftentraidSchemaEntry('users.get'),
	'users.list': microsoftentraidSchemaEntry('users.list'),
	'users.listMemberships': microsoftentraidSchemaEntry('users.listMemberships'),
	'users.listTransitiveMemberships': microsoftentraidSchemaEntry(
		'users.listTransitiveMemberships',
	),
	'users.update': microsoftentraidSchemaEntry('users.update'),
} satisfies RequiredPluginEndpointSchemas<
	typeof microsoftentraidEndpointsNested
>;

export const microsoftentraidEndpointMeta = {
	'applications.addOwner': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Add owner in Microsoft Entra ID using the documented API.',
	},
	'applications.create': {
		riskLevel: 'write',
		description:
			'Create application in Microsoft Entra ID using the documented API.',
	},
	'applications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete application in Microsoft Entra ID using the documented API.',
	},
	'applications.delta': {
		riskLevel: 'read',
		description: 'Invoke function delta.',
	},
	'applications.get': {
		riskLevel: 'read',
		description:
			'Get application in Microsoft Entra ID using the documented API.',
	},
	'applications.list': {
		riskLevel: 'read',
		description:
			'List applications in Microsoft Entra ID using the documented API.',
	},
	'applications.listOwners': {
		riskLevel: 'read',
		description: 'List owners of an application.',
	},
	'applications.removeOwner': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove application owner.',
	},
	'applications.update': {
		riskLevel: 'write',
		description:
			'Upsert application in Microsoft Entra ID using the documented API.',
	},
	'conditionalAccessPolicies.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create conditionalAccessPolicy.',
	},
	'conditionalAccessPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete conditionalAccessPolicy.',
	},
	'conditionalAccessPolicies.get': {
		riskLevel: 'read',
		description: 'Get conditionalAccessPolicy.',
	},
	'conditionalAccessPolicies.list': {
		riskLevel: 'read',
		description:
			'List policies in Microsoft Entra ID using the documented API.',
	},
	'conditionalAccessPolicies.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update conditionalaccesspolicy.',
	},
	'directoryRoles.activate': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Activate directoryRole.',
	},
	'directoryRoles.addMember': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Add directory role member.',
	},
	'directoryRoles.delta': {
		riskLevel: 'read',
		description: 'Invoke function delta.',
	},
	'directoryRoles.get': {
		riskLevel: 'read',
		description:
			'Get directoryRole in Microsoft Entra ID using the documented API.',
	},
	'directoryRoles.list': {
		riskLevel: 'read',
		description:
			'List directoryRoles in Microsoft Entra ID using the documented API.',
	},
	'directoryRoles.listMembers': {
		riskLevel: 'read',
		description: 'List members of a directory role.',
	},
	'directoryRoles.removeMember': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove directory role member.',
	},
	'groups.addMember': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Add members in Microsoft Entra ID using the documented API.',
	},
	'groups.addOwner': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Add owners in Microsoft Entra ID using the documented API.',
	},
	'groups.create': {
		riskLevel: 'write',
		description: 'Create group in Microsoft Entra ID using the documented API.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete group in Microsoft Entra ID using the documented API.',
	},
	'groups.delta': {
		riskLevel: 'read',
		description: 'Invoke function delta.',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Get group in Microsoft Entra ID using the documented API.',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'List groups in Microsoft Entra ID using the documented API.',
	},
	'groups.listMembers': {
		riskLevel: 'read',
		description:
			'List group members in Microsoft Entra ID using the documented API.',
	},
	'groups.listMemberships': {
		riskLevel: 'read',
		description: 'List group memberships.',
	},
	'groups.listOwners': {
		riskLevel: 'read',
		description:
			'List group owners in Microsoft Entra ID using the documented API.',
	},
	'groups.listTransitiveMembers': {
		riskLevel: 'read',
		description: 'List group transitive members.',
	},
	'groups.listTransitiveMemberships': {
		riskLevel: 'read',
		description: 'List group transitive memberOf.',
	},
	'groups.removeMember': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove member in Microsoft Entra ID using the documented API.',
	},
	'groups.removeOwner': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove group owner in Microsoft Entra ID using the documented API.',
	},
	'groups.update': {
		riskLevel: 'write',
		description: 'Upsert group in Microsoft Entra ID using the documented API.',
	},
	'servicePrincipals.addOwner': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'servicePrincipal: Add owner.',
	},
	'servicePrincipals.create': {
		riskLevel: 'write',
		description: 'Create servicePrincipal.',
	},
	'servicePrincipals.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete servicePrincipal.',
	},
	'servicePrincipals.delta': {
		riskLevel: 'read',
		description: 'Invoke function delta.',
	},
	'servicePrincipals.get': {
		riskLevel: 'read',
		description: 'Get servicePrincipal.',
	},
	'servicePrincipals.list': {
		riskLevel: 'read',
		description: 'List servicePrincipals.',
	},
	'servicePrincipals.listMemberships': {
		riskLevel: 'read',
		description: 'List servicePrincipal memberOf.',
	},
	'servicePrincipals.listOwners': {
		riskLevel: 'read',
		description: 'Get owners from servicePrincipals.',
	},
	'servicePrincipals.listTransitiveMemberships': {
		riskLevel: 'read',
		description: 'List servicePrincipal transitive memberOf.',
	},
	'servicePrincipals.removeOwner': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove service principal owner.',
	},
	'servicePrincipals.update': {
		riskLevel: 'write',
		description: 'Upsert servicePrincipal.',
	},
	'users.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create User in Microsoft Entra ID using the documented API.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a user in Microsoft Entra ID using the documented API.',
	},
	'users.delta': {
		riskLevel: 'read',
		description: 'Invoke function delta.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get a user in Microsoft Entra ID using the documented API.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users in Microsoft Entra ID using the documented API.',
	},
	'users.listMemberships': {
		riskLevel: 'read',
		description: 'List agentUser direct memberships.',
	},
	'users.listTransitiveMemberships': {
		riskLevel: 'read',
		description: 'List transitiveMemberOf.',
	},
	'users.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update user in Microsoft Entra ID using the documented API.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof microsoftentraidEndpointsNested
>;
