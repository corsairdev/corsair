// Generated with endpoints/operation-types.ts from WorkOS's OpenAPI spec:
// one entry per operation in workos-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { workosSchemaEntry } from './openapi-schema';
import { createWorkOSOperation as op } from './operations';

export const workosEndpointsNested = {
	agents: {
		blueprints: {
			create: op('agents.blueprints.create'),
			delete: op('agents.blueprints.delete'),
			get: op('agents.blueprints.get'),
			list: op('agents.blueprints.list'),
			update: op('agents.blueprints.update'),
		},
		blueprintsTokens: {
			create: op('agents.blueprintsTokens.create'),
			validate: op('agents.blueprintsTokens.validate'),
		},
		claimsAttempts: {
			update: op('agents.claimsAttempts.update'),
		},
		credentials: {
			validate: op('agents.credentials.validate'),
		},
		instances: {
			delete: op('agents.instances.delete'),
			get: op('agents.instances.get'),
			list: op('agents.instances.list'),
		},
		registrations: {
			get: op('agents.registrations.get'),
			list: op('agents.registrations.list'),
			revoke: op('agents.registrations.revoke'),
		},
		sessions: {
			get: op('agents.sessions.get'),
			list: op('agents.sessions.list'),
			revoke: op('agents.sessions.revoke'),
		},
	},
	apiKeys: {
		delete: op('apiKeys.delete'),
		expire: op('apiKeys.expire'),
		validations: {
			create: op('apiKeys.validations.create'),
		},
	},
	auditLogs: {
		actions: {
			list: op('auditLogs.actions.list'),
		},
		actionsSchemas: {
			create: op('auditLogs.actionsSchemas.create'),
			list: op('auditLogs.actionsSchemas.list'),
		},
		events: {
			create: op('auditLogs.events.create'),
		},
		exports: {
			create: op('auditLogs.exports.create'),
			get: op('auditLogs.exports.get'),
		},
	},
	auth: {
		challenges: {
			verify: op('auth.challenges.verify'),
		},
		factors: {
			delete: op('auth.factors.delete'),
			get: op('auth.factors.get'),
		},
		factorsChallenge: {
			create: op('auth.factorsChallenge.create'),
		},
		factorsEnroll: {
			create: op('auth.factorsEnroll.create'),
		},
	},
	authenticate: {
		create: op('authenticate.create'),
	},
	authkit: {
		oauth2Complete: {
			create: op('authkit.oauth2Complete.create'),
		},
	},
	authkitOauthResources: {
		create: op('authkitOauthResources.create'),
		delete: op('authkitOauthResources.delete'),
		list: op('authkitOauthResources.list'),
	},
	authorization: {
		groupsRoleAssignments: {
			create: op('authorization.groupsRoleAssignments.create'),
			delete: op('authorization.groupsRoleAssignments.delete'),
			deleteMany: op('authorization.groupsRoleAssignments.deleteMany'),
			get: op('authorization.groupsRoleAssignments.get'),
			list: op('authorization.groupsRoleAssignments.list'),
			replace: op('authorization.groupsRoleAssignments.replace'),
			update: op('authorization.groupsRoleAssignments.update'),
		},
		membershipResourcePermissions: {
			list: op('authorization.membershipResourcePermissions.list'),
			listByExternalId: op(
				'authorization.membershipResourcePermissions.listByExternalId',
			),
		},
		organizationMembershipsCheck: {
			create: op('authorization.organizationMembershipsCheck.create'),
		},
		organizationMembershipsResources: {
			list: op('authorization.organizationMembershipsResources.list'),
		},
		organizationMembershipsRoleAssignments: {
			create: op('authorization.organizationMembershipsRoleAssignments.create'),
			delete: op('authorization.organizationMembershipsRoleAssignments.delete'),
			deleteMany: op(
				'authorization.organizationMembershipsRoleAssignments.deleteMany',
			),
			list: op('authorization.organizationMembershipsRoleAssignments.list'),
			update: op('authorization.organizationMembershipsRoleAssignments.update'),
		},
		organizationsResources: {
			delete: op('authorization.organizationsResources.delete'),
			get: op('authorization.organizationsResources.get'),
			update: op('authorization.organizationsResources.update'),
		},
		organizationsResourcesOrganizationMemberships: {
			list: op(
				'authorization.organizationsResourcesOrganizationMemberships.list',
			),
		},
		organizationsResourcesRoleAssignments: {
			list: op('authorization.organizationsResourcesRoleAssignments.list'),
		},
		organizationsRoles: {
			create: op('authorization.organizationsRoles.create'),
			delete: op('authorization.organizationsRoles.delete'),
			get: op('authorization.organizationsRoles.get'),
			list: op('authorization.organizationsRoles.list'),
			update: op('authorization.organizationsRoles.update'),
		},
		organizationsRolesPermissions: {
			create: op('authorization.organizationsRolesPermissions.create'),
			delete: op('authorization.organizationsRolesPermissions.delete'),
			replace: op('authorization.organizationsRolesPermissions.replace'),
		},
		permissions: {
			create: op('authorization.permissions.create'),
			delete: op('authorization.permissions.delete'),
			get: op('authorization.permissions.get'),
			list: op('authorization.permissions.list'),
			update: op('authorization.permissions.update'),
		},
		resources: {
			create: op('authorization.resources.create'),
			delete: op('authorization.resources.delete'),
			get: op('authorization.resources.get'),
			list: op('authorization.resources.list'),
			update: op('authorization.resources.update'),
		},
		resourcesOrganizationMemberships: {
			list: op('authorization.resourcesOrganizationMemberships.list'),
		},
		resourcesRoleAssignments: {
			list: op('authorization.resourcesRoleAssignments.list'),
		},
		roles: {
			create: op('authorization.roles.create'),
			get: op('authorization.roles.get'),
			list: op('authorization.roles.list'),
			update: op('authorization.roles.update'),
		},
		rolesPermissions: {
			create: op('authorization.rolesPermissions.create'),
			replace: op('authorization.rolesPermissions.replace'),
		},
	},
	client: {
		token: {
			create: op('client.token.create'),
		},
	},
	connect: {
		applications: {
			create: op('connect.applications.create'),
			delete: op('connect.applications.delete'),
			get: op('connect.applications.get'),
			list: op('connect.applications.list'),
			replace: op('connect.applications.replace'),
		},
		applicationsClientSecrets: {
			create: op('connect.applicationsClientSecrets.create'),
			list: op('connect.applicationsClientSecrets.list'),
		},
		clientSecrets: {
			delete: op('connect.clientSecrets.delete'),
		},
	},
	connections: {
		create: op('connections.create'),
		delete: op('connections.delete'),
		get: op('connections.get'),
		list: op('connections.list'),
		samlIdpSigningCerts: {
			create: op('connections.samlIdpSigningCerts.create'),
		},
		samlSpEncryptionCerts: {
			create: op('connections.samlSpEncryptionCerts.create'),
		},
		samlSpSigningCert: {
			create: op('connections.samlSpSigningCert.create'),
			delete: op('connections.samlSpSigningCert.delete'),
			get: op('connections.samlSpSigningCert.get'),
		},
		update: op('connections.update'),
	},
	corsOrigins: {
		create: op('corsOrigins.create'),
		delete: op('corsOrigins.delete'),
		list: op('corsOrigins.list'),
	},
	dataIntegrations: {
		apiKey: {
			create: op('dataIntegrations.apiKey.create'),
			replace: op('dataIntegrations.apiKey.replace'),
		},
		authorize: {
			create: op('dataIntegrations.authorize.create'),
		},
		clientCredentials: {
			create: op('dataIntegrations.clientCredentials.create'),
			replace: op('dataIntegrations.clientCredentials.replace'),
		},
		create: op('dataIntegrations.create'),
		credentials: {
			create: op('dataIntegrations.credentials.create'),
		},
		delete: op('dataIntegrations.delete'),
		finish: {
			create: op('dataIntegrations.finish.create'),
		},
		get: op('dataIntegrations.get'),
		list: op('dataIntegrations.list'),
		organization: {
			delete: op('dataIntegrations.organization.delete'),
			get: op('dataIntegrations.organization.get'),
			replace: op('dataIntegrations.organization.replace'),
		},
		replace: op('dataIntegrations.replace'),
		token: {
			create: op('dataIntegrations.token.create'),
		},
	},
	directories: {
		delete: op('directories.delete'),
		get: op('directories.get'),
		groups: {
			get: op('directories.groups.get'),
			list: op('directories.groups.list'),
		},
		list: op('directories.list'),
		sync: {
			create: op('directories.sync.create'),
		},
		users: {
			get: op('directories.users.get'),
			list: op('directories.users.list'),
		},
	},
	emailVerification: {
		get: op('emailVerification.get'),
	},
	events: {
		list: op('events.list'),
	},
	featureFlags: {
		disable: op('featureFlags.disable'),
		enable: op('featureFlags.enable'),
		get: op('featureFlags.get'),
		list: op('featureFlags.list'),
		targets: {
			create: op('featureFlags.targets.create'),
			delete: op('featureFlags.targets.delete'),
		},
	},
	invitations: {
		accept: {
			create: op('invitations.accept.create'),
		},
		byToken: {
			get: op('invitations.byToken.get'),
		},
		create: op('invitations.create'),
		get: op('invitations.get'),
		list: op('invitations.list'),
		resend: op('invitations.resend'),
		revoke: op('invitations.revoke'),
	},
	jwtTemplate: {
		get: op('jwtTemplate.get'),
		replace: op('jwtTemplate.replace'),
	},
	logoutUris: {
		create: op('logoutUris.create'),
		delete: op('logoutUris.delete'),
		list: op('logoutUris.list'),
	},
	magicAuth: {
		create: op('magicAuth.create'),
		get: op('magicAuth.get'),
	},
	organizationDomains: {
		create: op('organizationDomains.create'),
		delete: op('organizationDomains.delete'),
		get: op('organizationDomains.get'),
		verify: op('organizationDomains.verify'),
	},
	organizationMemberships: {
		create: op('organizationMemberships.create'),
		deactivate: op('organizationMemberships.deactivate'),
		delete: op('organizationMemberships.delete'),
		get: op('organizationMemberships.get'),
		groups: {
			list: op('organizationMemberships.groups.list'),
		},
		list: op('organizationMemberships.list'),
		reactivate: {
			replace: op('organizationMemberships.reactivate.replace'),
		},
		replace: op('organizationMemberships.replace'),
	},
	organizations: {
		apiKeys: {
			create: op('organizations.apiKeys.create'),
			list: op('organizations.apiKeys.list'),
		},
		auditLogConfiguration: {
			get: op('organizations.auditLogConfiguration.get'),
		},
		auditLogsRetention: {
			get: op('organizations.auditLogsRetention.get'),
			replace: op('organizations.auditLogsRetention.replace'),
		},
		authorizedApplications: {
			list: op('organizations.authorizedApplications.list'),
		},
		connectedAccounts: {
			create: op('organizations.connectedAccounts.create'),
			delete: op('organizations.connectedAccounts.delete'),
			get: op('organizations.connectedAccounts.get'),
			replace: op('organizations.connectedAccounts.replace'),
		},
		create: op('organizations.create'),
		dataIntegrationConfigurations: {
			list: op('organizations.dataIntegrationConfigurations.list'),
			replace: op('organizations.dataIntegrationConfigurations.replace'),
		},
		dataProviders: {
			list: op('organizations.dataProviders.list'),
		},
		delete: op('organizations.delete'),
		externalId: {
			get: op('organizations.externalId.get'),
		},
		featureFlags: {
			list: op('organizations.featureFlags.list'),
		},
		get: op('organizations.get'),
		groups: {
			create: op('organizations.groups.create'),
			delete: op('organizations.groups.delete'),
			get: op('organizations.groups.get'),
			list: op('organizations.groups.list'),
			update: op('organizations.groups.update'),
		},
		groupsOrganizationMemberships: {
			create: op('organizations.groupsOrganizationMemberships.create'),
			delete: op('organizations.groupsOrganizationMemberships.delete'),
			list: op('organizations.groupsOrganizationMemberships.list'),
			update: op('organizations.groupsOrganizationMemberships.update'),
		},
		issuerTrusts: {
			create: op('organizations.issuerTrusts.create'),
			delete: op('organizations.issuerTrusts.delete'),
			get: op('organizations.issuerTrusts.get'),
			list: op('organizations.issuerTrusts.list'),
			update: op('organizations.issuerTrusts.update'),
		},
		itContacts: {
			create: op('organizations.itContacts.create'),
			delete: op('organizations.itContacts.delete'),
			list: op('organizations.itContacts.list'),
			revoke: op('organizations.itContacts.revoke'),
		},
		itContactsInvite: {
			create: op('organizations.itContactsInvite.create'),
		},
		list: op('organizations.list'),
		replace: op('organizations.replace'),
	},
	passwordReset: {
		confirm: op('passwordReset.confirm'),
		create: op('passwordReset.create'),
		get: op('passwordReset.get'),
	},
	platform: {
		teams: {
			create: op('platform.teams.create'),
			get: op('platform.teams.get'),
		},
	},
	portal: {
		generateLink: {
			create: op('portal.generateLink.create'),
		},
		revokeLink: {
			create: op('portal.revokeLink.create'),
		},
	},
	protectedResources: {
		agentBlueprints: {
			delete: op('protectedResources.agentBlueprints.delete'),
			replace: op('protectedResources.agentBlueprints.replace'),
		},
		create: op('protectedResources.create'),
		delete: op('protectedResources.delete'),
		get: op('protectedResources.get'),
		indicators: {
			delete: op('protectedResources.indicators.delete'),
			list: op('protectedResources.indicators.list'),
			replace: op('protectedResources.indicators.replace'),
		},
		list: op('protectedResources.list'),
		permissions: {
			create: op('protectedResources.permissions.create'),
			delete: op('protectedResources.permissions.delete'),
			list: op('protectedResources.permissions.list'),
			replace: op('protectedResources.permissions.replace'),
		},
		update: op('protectedResources.update'),
	},
	radar: {
		attempts: {
			create: op('radar.attempts.create'),
			replace: op('radar.attempts.replace'),
		},
		detections: {
			get: op('radar.detections.get'),
		},
		lists: {
			create: op('radar.lists.create'),
			delete: op('radar.lists.delete'),
		},
	},
	radarChallenges: {
		get: op('radarChallenges.get'),
		send: op('radarChallenges.send'),
	},
	redirectUris: {
		create: op('redirectUris.create'),
		delete: op('redirectUris.delete'),
		get: op('redirectUris.get'),
		list: op('redirectUris.list'),
		update: op('redirectUris.update'),
	},
	sessions: {
		revoke: op('sessions.revoke'),
	},
	sso: {
		logoutAuthorize: {
			create: op('sso.logoutAuthorize.create'),
		},
	},
	users: {
		apiKeys: {
			create: op('users.apiKeys.create'),
			list: op('users.apiKeys.list'),
		},
		authFactors: {
			create: op('users.authFactors.create'),
			list: op('users.authFactors.list'),
		},
		authorizedApplications: {
			delete: op('users.authorizedApplications.delete'),
			list: op('users.authorizedApplications.list'),
		},
		connectedAccounts: {
			create: op('users.connectedAccounts.create'),
			delete: op('users.connectedAccounts.delete'),
			get: op('users.connectedAccounts.get'),
			replace: op('users.connectedAccounts.replace'),
		},
		create: op('users.create'),
		dataProviders: {
			list: op('users.dataProviders.list'),
		},
		delete: op('users.delete'),
		emailChange: {
			send: op('users.emailChange.send'),
		},
		emailChangeConfirm: {
			create: op('users.emailChangeConfirm.create'),
		},
		emailVerification: {
			send: op('users.emailVerification.send'),
		},
		emailVerificationConfirm: {
			create: op('users.emailVerificationConfirm.create'),
		},
		externalId: {
			get: op('users.externalId.get'),
		},
		featureFlags: {
			list: op('users.featureFlags.list'),
		},
		get: op('users.get'),
		identities: {
			getByProvider: op('users.identities.getByProvider'),
			list: op('users.identities.list'),
		},
		list: op('users.list'),
		sessions: {
			list: op('users.sessions.list'),
		},
		update: op('users.update'),
	},
	vault: {
		keys: {
			delete: op('vault.keys.delete'),
			get: op('vault.keys.get'),
			list: op('vault.keys.list'),
			rekey: op('vault.keys.rekey'),
			replace: op('vault.keys.replace'),
		},
		keysDataKey: {
			create: op('vault.keysDataKey.create'),
		},
		keysDecrypt: {
			create: op('vault.keysDecrypt.create'),
		},
		keysMetadata: {
			replace: op('vault.keysMetadata.replace'),
		},
		kv: {
			create: op('vault.kv.create'),
			delete: op('vault.kv.delete'),
			get: op('vault.kv.get'),
			list: op('vault.kv.list'),
			replace: op('vault.kv.replace'),
		},
		kvMetadata: {
			get: op('vault.kvMetadata.get'),
		},
		kvName: {
			get: op('vault.kvName.get'),
		},
		kvVersions: {
			list: op('vault.kvVersions.list'),
		},
	},
	waitlistEntries: {
		approve: op('waitlistEntries.approve'),
		delete: op('waitlistEntries.delete'),
		deny: {
			create: op('waitlistEntries.deny.create'),
		},
	},
	waitlists: {
		entries: {
			create: op('waitlists.entries.create'),
			list: op('waitlists.entries.list'),
		},
		get: op('waitlists.get'),
		list: op('waitlists.list'),
	},
	webhookEndpoints: {
		create: op('webhookEndpoints.create'),
		delete: op('webhookEndpoints.delete'),
		get: op('webhookEndpoints.get'),
		list: op('webhookEndpoints.list'),
		update: op('webhookEndpoints.update'),
	},
	widgets: {
		token: {
			create: op('widgets.token.create'),
		},
	},
} as const;

export const workosEndpointSchemas = {
	'agents.blueprints.create': workosSchemaEntry('agents.blueprints.create'),
	'agents.blueprints.delete': workosSchemaEntry('agents.blueprints.delete'),
	'agents.blueprints.get': workosSchemaEntry('agents.blueprints.get'),
	'agents.blueprints.list': workosSchemaEntry('agents.blueprints.list'),
	'agents.blueprints.update': workosSchemaEntry('agents.blueprints.update'),
	'agents.blueprintsTokens.create': workosSchemaEntry(
		'agents.blueprintsTokens.create',
	),
	'agents.blueprintsTokens.validate': workosSchemaEntry(
		'agents.blueprintsTokens.validate',
	),
	'agents.claimsAttempts.update': workosSchemaEntry(
		'agents.claimsAttempts.update',
	),
	'agents.credentials.validate': workosSchemaEntry(
		'agents.credentials.validate',
	),
	'agents.instances.delete': workosSchemaEntry('agents.instances.delete'),
	'agents.instances.get': workosSchemaEntry('agents.instances.get'),
	'agents.instances.list': workosSchemaEntry('agents.instances.list'),
	'agents.registrations.get': workosSchemaEntry('agents.registrations.get'),
	'agents.registrations.list': workosSchemaEntry('agents.registrations.list'),
	'agents.registrations.revoke': workosSchemaEntry(
		'agents.registrations.revoke',
	),
	'agents.sessions.get': workosSchemaEntry('agents.sessions.get'),
	'agents.sessions.list': workosSchemaEntry('agents.sessions.list'),
	'agents.sessions.revoke': workosSchemaEntry('agents.sessions.revoke'),
	'apiKeys.delete': workosSchemaEntry('apiKeys.delete'),
	'apiKeys.expire': workosSchemaEntry('apiKeys.expire'),
	'apiKeys.validations.create': workosSchemaEntry('apiKeys.validations.create'),
	'auditLogs.actions.list': workosSchemaEntry('auditLogs.actions.list'),
	'auditLogs.actionsSchemas.create': workosSchemaEntry(
		'auditLogs.actionsSchemas.create',
	),
	'auditLogs.actionsSchemas.list': workosSchemaEntry(
		'auditLogs.actionsSchemas.list',
	),
	'auditLogs.events.create': workosSchemaEntry('auditLogs.events.create'),
	'auditLogs.exports.create': workosSchemaEntry('auditLogs.exports.create'),
	'auditLogs.exports.get': workosSchemaEntry('auditLogs.exports.get'),
	'auth.challenges.verify': workosSchemaEntry('auth.challenges.verify'),
	'auth.factors.delete': workosSchemaEntry('auth.factors.delete'),
	'auth.factors.get': workosSchemaEntry('auth.factors.get'),
	'auth.factorsChallenge.create': workosSchemaEntry(
		'auth.factorsChallenge.create',
	),
	'auth.factorsEnroll.create': workosSchemaEntry('auth.factorsEnroll.create'),
	'authenticate.create': workosSchemaEntry('authenticate.create'),
	'authkit.oauth2Complete.create': workosSchemaEntry(
		'authkit.oauth2Complete.create',
	),
	'authkitOauthResources.create': workosSchemaEntry(
		'authkitOauthResources.create',
	),
	'authkitOauthResources.delete': workosSchemaEntry(
		'authkitOauthResources.delete',
	),
	'authkitOauthResources.list': workosSchemaEntry('authkitOauthResources.list'),
	'authorization.groupsRoleAssignments.create': workosSchemaEntry(
		'authorization.groupsRoleAssignments.create',
	),
	'authorization.groupsRoleAssignments.delete': workosSchemaEntry(
		'authorization.groupsRoleAssignments.delete',
	),
	'authorization.groupsRoleAssignments.deleteMany': workosSchemaEntry(
		'authorization.groupsRoleAssignments.deleteMany',
	),
	'authorization.groupsRoleAssignments.get': workosSchemaEntry(
		'authorization.groupsRoleAssignments.get',
	),
	'authorization.groupsRoleAssignments.list': workosSchemaEntry(
		'authorization.groupsRoleAssignments.list',
	),
	'authorization.groupsRoleAssignments.replace': workosSchemaEntry(
		'authorization.groupsRoleAssignments.replace',
	),
	'authorization.groupsRoleAssignments.update': workosSchemaEntry(
		'authorization.groupsRoleAssignments.update',
	),
	'authorization.membershipResourcePermissions.list': workosSchemaEntry(
		'authorization.membershipResourcePermissions.list',
	),
	'authorization.membershipResourcePermissions.listByExternalId':
		workosSchemaEntry(
			'authorization.membershipResourcePermissions.listByExternalId',
		),
	'authorization.organizationMembershipsCheck.create': workosSchemaEntry(
		'authorization.organizationMembershipsCheck.create',
	),
	'authorization.organizationMembershipsResources.list': workosSchemaEntry(
		'authorization.organizationMembershipsResources.list',
	),
	'authorization.organizationMembershipsRoleAssignments.create':
		workosSchemaEntry(
			'authorization.organizationMembershipsRoleAssignments.create',
		),
	'authorization.organizationMembershipsRoleAssignments.delete':
		workosSchemaEntry(
			'authorization.organizationMembershipsRoleAssignments.delete',
		),
	'authorization.organizationMembershipsRoleAssignments.deleteMany':
		workosSchemaEntry(
			'authorization.organizationMembershipsRoleAssignments.deleteMany',
		),
	'authorization.organizationMembershipsRoleAssignments.list':
		workosSchemaEntry(
			'authorization.organizationMembershipsRoleAssignments.list',
		),
	'authorization.organizationMembershipsRoleAssignments.update':
		workosSchemaEntry(
			'authorization.organizationMembershipsRoleAssignments.update',
		),
	'authorization.organizationsResources.delete': workosSchemaEntry(
		'authorization.organizationsResources.delete',
	),
	'authorization.organizationsResources.get': workosSchemaEntry(
		'authorization.organizationsResources.get',
	),
	'authorization.organizationsResources.update': workosSchemaEntry(
		'authorization.organizationsResources.update',
	),
	'authorization.organizationsResourcesOrganizationMemberships.list':
		workosSchemaEntry(
			'authorization.organizationsResourcesOrganizationMemberships.list',
		),
	'authorization.organizationsResourcesRoleAssignments.list': workosSchemaEntry(
		'authorization.organizationsResourcesRoleAssignments.list',
	),
	'authorization.organizationsRoles.create': workosSchemaEntry(
		'authorization.organizationsRoles.create',
	),
	'authorization.organizationsRoles.delete': workosSchemaEntry(
		'authorization.organizationsRoles.delete',
	),
	'authorization.organizationsRoles.get': workosSchemaEntry(
		'authorization.organizationsRoles.get',
	),
	'authorization.organizationsRoles.list': workosSchemaEntry(
		'authorization.organizationsRoles.list',
	),
	'authorization.organizationsRoles.update': workosSchemaEntry(
		'authorization.organizationsRoles.update',
	),
	'authorization.organizationsRolesPermissions.create': workosSchemaEntry(
		'authorization.organizationsRolesPermissions.create',
	),
	'authorization.organizationsRolesPermissions.delete': workosSchemaEntry(
		'authorization.organizationsRolesPermissions.delete',
	),
	'authorization.organizationsRolesPermissions.replace': workosSchemaEntry(
		'authorization.organizationsRolesPermissions.replace',
	),
	'authorization.permissions.create': workosSchemaEntry(
		'authorization.permissions.create',
	),
	'authorization.permissions.delete': workosSchemaEntry(
		'authorization.permissions.delete',
	),
	'authorization.permissions.get': workosSchemaEntry(
		'authorization.permissions.get',
	),
	'authorization.permissions.list': workosSchemaEntry(
		'authorization.permissions.list',
	),
	'authorization.permissions.update': workosSchemaEntry(
		'authorization.permissions.update',
	),
	'authorization.resources.create': workosSchemaEntry(
		'authorization.resources.create',
	),
	'authorization.resources.delete': workosSchemaEntry(
		'authorization.resources.delete',
	),
	'authorization.resources.get': workosSchemaEntry(
		'authorization.resources.get',
	),
	'authorization.resources.list': workosSchemaEntry(
		'authorization.resources.list',
	),
	'authorization.resources.update': workosSchemaEntry(
		'authorization.resources.update',
	),
	'authorization.resourcesOrganizationMemberships.list': workosSchemaEntry(
		'authorization.resourcesOrganizationMemberships.list',
	),
	'authorization.resourcesRoleAssignments.list': workosSchemaEntry(
		'authorization.resourcesRoleAssignments.list',
	),
	'authorization.roles.create': workosSchemaEntry('authorization.roles.create'),
	'authorization.roles.get': workosSchemaEntry('authorization.roles.get'),
	'authorization.roles.list': workosSchemaEntry('authorization.roles.list'),
	'authorization.roles.update': workosSchemaEntry('authorization.roles.update'),
	'authorization.rolesPermissions.create': workosSchemaEntry(
		'authorization.rolesPermissions.create',
	),
	'authorization.rolesPermissions.replace': workosSchemaEntry(
		'authorization.rolesPermissions.replace',
	),
	'client.token.create': workosSchemaEntry('client.token.create'),
	'connect.applications.create': workosSchemaEntry(
		'connect.applications.create',
	),
	'connect.applications.delete': workosSchemaEntry(
		'connect.applications.delete',
	),
	'connect.applications.get': workosSchemaEntry('connect.applications.get'),
	'connect.applications.list': workosSchemaEntry('connect.applications.list'),
	'connect.applications.replace': workosSchemaEntry(
		'connect.applications.replace',
	),
	'connect.applicationsClientSecrets.create': workosSchemaEntry(
		'connect.applicationsClientSecrets.create',
	),
	'connect.applicationsClientSecrets.list': workosSchemaEntry(
		'connect.applicationsClientSecrets.list',
	),
	'connect.clientSecrets.delete': workosSchemaEntry(
		'connect.clientSecrets.delete',
	),
	'connections.create': workosSchemaEntry('connections.create'),
	'connections.delete': workosSchemaEntry('connections.delete'),
	'connections.get': workosSchemaEntry('connections.get'),
	'connections.list': workosSchemaEntry('connections.list'),
	'connections.samlIdpSigningCerts.create': workosSchemaEntry(
		'connections.samlIdpSigningCerts.create',
	),
	'connections.samlSpEncryptionCerts.create': workosSchemaEntry(
		'connections.samlSpEncryptionCerts.create',
	),
	'connections.samlSpSigningCert.create': workosSchemaEntry(
		'connections.samlSpSigningCert.create',
	),
	'connections.samlSpSigningCert.delete': workosSchemaEntry(
		'connections.samlSpSigningCert.delete',
	),
	'connections.samlSpSigningCert.get': workosSchemaEntry(
		'connections.samlSpSigningCert.get',
	),
	'connections.update': workosSchemaEntry('connections.update'),
	'corsOrigins.create': workosSchemaEntry('corsOrigins.create'),
	'corsOrigins.delete': workosSchemaEntry('corsOrigins.delete'),
	'corsOrigins.list': workosSchemaEntry('corsOrigins.list'),
	'dataIntegrations.apiKey.create': workosSchemaEntry(
		'dataIntegrations.apiKey.create',
	),
	'dataIntegrations.apiKey.replace': workosSchemaEntry(
		'dataIntegrations.apiKey.replace',
	),
	'dataIntegrations.authorize.create': workosSchemaEntry(
		'dataIntegrations.authorize.create',
	),
	'dataIntegrations.clientCredentials.create': workosSchemaEntry(
		'dataIntegrations.clientCredentials.create',
	),
	'dataIntegrations.clientCredentials.replace': workosSchemaEntry(
		'dataIntegrations.clientCredentials.replace',
	),
	'dataIntegrations.create': workosSchemaEntry('dataIntegrations.create'),
	'dataIntegrations.credentials.create': workosSchemaEntry(
		'dataIntegrations.credentials.create',
	),
	'dataIntegrations.delete': workosSchemaEntry('dataIntegrations.delete'),
	'dataIntegrations.finish.create': workosSchemaEntry(
		'dataIntegrations.finish.create',
	),
	'dataIntegrations.get': workosSchemaEntry('dataIntegrations.get'),
	'dataIntegrations.list': workosSchemaEntry('dataIntegrations.list'),
	'dataIntegrations.organization.delete': workosSchemaEntry(
		'dataIntegrations.organization.delete',
	),
	'dataIntegrations.organization.get': workosSchemaEntry(
		'dataIntegrations.organization.get',
	),
	'dataIntegrations.organization.replace': workosSchemaEntry(
		'dataIntegrations.organization.replace',
	),
	'dataIntegrations.replace': workosSchemaEntry('dataIntegrations.replace'),
	'dataIntegrations.token.create': workosSchemaEntry(
		'dataIntegrations.token.create',
	),
	'directories.delete': workosSchemaEntry('directories.delete'),
	'directories.get': workosSchemaEntry('directories.get'),
	'directories.groups.get': workosSchemaEntry('directories.groups.get'),
	'directories.groups.list': workosSchemaEntry('directories.groups.list'),
	'directories.list': workosSchemaEntry('directories.list'),
	'directories.sync.create': workosSchemaEntry('directories.sync.create'),
	'directories.users.get': workosSchemaEntry('directories.users.get'),
	'directories.users.list': workosSchemaEntry('directories.users.list'),
	'emailVerification.get': workosSchemaEntry('emailVerification.get'),
	'events.list': workosSchemaEntry('events.list'),
	'featureFlags.disable': workosSchemaEntry('featureFlags.disable'),
	'featureFlags.enable': workosSchemaEntry('featureFlags.enable'),
	'featureFlags.get': workosSchemaEntry('featureFlags.get'),
	'featureFlags.list': workosSchemaEntry('featureFlags.list'),
	'featureFlags.targets.create': workosSchemaEntry(
		'featureFlags.targets.create',
	),
	'featureFlags.targets.delete': workosSchemaEntry(
		'featureFlags.targets.delete',
	),
	'invitations.accept.create': workosSchemaEntry('invitations.accept.create'),
	'invitations.byToken.get': workosSchemaEntry('invitations.byToken.get'),
	'invitations.create': workosSchemaEntry('invitations.create'),
	'invitations.get': workosSchemaEntry('invitations.get'),
	'invitations.list': workosSchemaEntry('invitations.list'),
	'invitations.resend': workosSchemaEntry('invitations.resend'),
	'invitations.revoke': workosSchemaEntry('invitations.revoke'),
	'jwtTemplate.get': workosSchemaEntry('jwtTemplate.get'),
	'jwtTemplate.replace': workosSchemaEntry('jwtTemplate.replace'),
	'logoutUris.create': workosSchemaEntry('logoutUris.create'),
	'logoutUris.delete': workosSchemaEntry('logoutUris.delete'),
	'logoutUris.list': workosSchemaEntry('logoutUris.list'),
	'magicAuth.create': workosSchemaEntry('magicAuth.create'),
	'magicAuth.get': workosSchemaEntry('magicAuth.get'),
	'organizationDomains.create': workosSchemaEntry('organizationDomains.create'),
	'organizationDomains.delete': workosSchemaEntry('organizationDomains.delete'),
	'organizationDomains.get': workosSchemaEntry('organizationDomains.get'),
	'organizationDomains.verify': workosSchemaEntry('organizationDomains.verify'),
	'organizationMemberships.create': workosSchemaEntry(
		'organizationMemberships.create',
	),
	'organizationMemberships.deactivate': workosSchemaEntry(
		'organizationMemberships.deactivate',
	),
	'organizationMemberships.delete': workosSchemaEntry(
		'organizationMemberships.delete',
	),
	'organizationMemberships.get': workosSchemaEntry(
		'organizationMemberships.get',
	),
	'organizationMemberships.groups.list': workosSchemaEntry(
		'organizationMemberships.groups.list',
	),
	'organizationMemberships.list': workosSchemaEntry(
		'organizationMemberships.list',
	),
	'organizationMemberships.reactivate.replace': workosSchemaEntry(
		'organizationMemberships.reactivate.replace',
	),
	'organizationMemberships.replace': workosSchemaEntry(
		'organizationMemberships.replace',
	),
	'organizations.apiKeys.create': workosSchemaEntry(
		'organizations.apiKeys.create',
	),
	'organizations.apiKeys.list': workosSchemaEntry('organizations.apiKeys.list'),
	'organizations.auditLogConfiguration.get': workosSchemaEntry(
		'organizations.auditLogConfiguration.get',
	),
	'organizations.auditLogsRetention.get': workosSchemaEntry(
		'organizations.auditLogsRetention.get',
	),
	'organizations.auditLogsRetention.replace': workosSchemaEntry(
		'organizations.auditLogsRetention.replace',
	),
	'organizations.authorizedApplications.list': workosSchemaEntry(
		'organizations.authorizedApplications.list',
	),
	'organizations.connectedAccounts.create': workosSchemaEntry(
		'organizations.connectedAccounts.create',
	),
	'organizations.connectedAccounts.delete': workosSchemaEntry(
		'organizations.connectedAccounts.delete',
	),
	'organizations.connectedAccounts.get': workosSchemaEntry(
		'organizations.connectedAccounts.get',
	),
	'organizations.connectedAccounts.replace': workosSchemaEntry(
		'organizations.connectedAccounts.replace',
	),
	'organizations.create': workosSchemaEntry('organizations.create'),
	'organizations.dataIntegrationConfigurations.list': workosSchemaEntry(
		'organizations.dataIntegrationConfigurations.list',
	),
	'organizations.dataIntegrationConfigurations.replace': workosSchemaEntry(
		'organizations.dataIntegrationConfigurations.replace',
	),
	'organizations.dataProviders.list': workosSchemaEntry(
		'organizations.dataProviders.list',
	),
	'organizations.delete': workosSchemaEntry('organizations.delete'),
	'organizations.externalId.get': workosSchemaEntry(
		'organizations.externalId.get',
	),
	'organizations.featureFlags.list': workosSchemaEntry(
		'organizations.featureFlags.list',
	),
	'organizations.get': workosSchemaEntry('organizations.get'),
	'organizations.groups.create': workosSchemaEntry(
		'organizations.groups.create',
	),
	'organizations.groups.delete': workosSchemaEntry(
		'organizations.groups.delete',
	),
	'organizations.groups.get': workosSchemaEntry('organizations.groups.get'),
	'organizations.groups.list': workosSchemaEntry('organizations.groups.list'),
	'organizations.groups.update': workosSchemaEntry(
		'organizations.groups.update',
	),
	'organizations.groupsOrganizationMemberships.create': workosSchemaEntry(
		'organizations.groupsOrganizationMemberships.create',
	),
	'organizations.groupsOrganizationMemberships.delete': workosSchemaEntry(
		'organizations.groupsOrganizationMemberships.delete',
	),
	'organizations.groupsOrganizationMemberships.list': workosSchemaEntry(
		'organizations.groupsOrganizationMemberships.list',
	),
	'organizations.groupsOrganizationMemberships.update': workosSchemaEntry(
		'organizations.groupsOrganizationMemberships.update',
	),
	'organizations.issuerTrusts.create': workosSchemaEntry(
		'organizations.issuerTrusts.create',
	),
	'organizations.issuerTrusts.delete': workosSchemaEntry(
		'organizations.issuerTrusts.delete',
	),
	'organizations.issuerTrusts.get': workosSchemaEntry(
		'organizations.issuerTrusts.get',
	),
	'organizations.issuerTrusts.list': workosSchemaEntry(
		'organizations.issuerTrusts.list',
	),
	'organizations.issuerTrusts.update': workosSchemaEntry(
		'organizations.issuerTrusts.update',
	),
	'organizations.itContacts.create': workosSchemaEntry(
		'organizations.itContacts.create',
	),
	'organizations.itContacts.delete': workosSchemaEntry(
		'organizations.itContacts.delete',
	),
	'organizations.itContacts.list': workosSchemaEntry(
		'organizations.itContacts.list',
	),
	'organizations.itContacts.revoke': workosSchemaEntry(
		'organizations.itContacts.revoke',
	),
	'organizations.itContactsInvite.create': workosSchemaEntry(
		'organizations.itContactsInvite.create',
	),
	'organizations.list': workosSchemaEntry('organizations.list'),
	'organizations.replace': workosSchemaEntry('organizations.replace'),
	'passwordReset.confirm': workosSchemaEntry('passwordReset.confirm'),
	'passwordReset.create': workosSchemaEntry('passwordReset.create'),
	'passwordReset.get': workosSchemaEntry('passwordReset.get'),
	'platform.teams.create': workosSchemaEntry('platform.teams.create'),
	'platform.teams.get': workosSchemaEntry('platform.teams.get'),
	'portal.generateLink.create': workosSchemaEntry('portal.generateLink.create'),
	'portal.revokeLink.create': workosSchemaEntry('portal.revokeLink.create'),
	'protectedResources.agentBlueprints.delete': workosSchemaEntry(
		'protectedResources.agentBlueprints.delete',
	),
	'protectedResources.agentBlueprints.replace': workosSchemaEntry(
		'protectedResources.agentBlueprints.replace',
	),
	'protectedResources.create': workosSchemaEntry('protectedResources.create'),
	'protectedResources.delete': workosSchemaEntry('protectedResources.delete'),
	'protectedResources.get': workosSchemaEntry('protectedResources.get'),
	'protectedResources.indicators.delete': workosSchemaEntry(
		'protectedResources.indicators.delete',
	),
	'protectedResources.indicators.list': workosSchemaEntry(
		'protectedResources.indicators.list',
	),
	'protectedResources.indicators.replace': workosSchemaEntry(
		'protectedResources.indicators.replace',
	),
	'protectedResources.list': workosSchemaEntry('protectedResources.list'),
	'protectedResources.permissions.create': workosSchemaEntry(
		'protectedResources.permissions.create',
	),
	'protectedResources.permissions.delete': workosSchemaEntry(
		'protectedResources.permissions.delete',
	),
	'protectedResources.permissions.list': workosSchemaEntry(
		'protectedResources.permissions.list',
	),
	'protectedResources.permissions.replace': workosSchemaEntry(
		'protectedResources.permissions.replace',
	),
	'protectedResources.update': workosSchemaEntry('protectedResources.update'),
	'radar.attempts.create': workosSchemaEntry('radar.attempts.create'),
	'radar.attempts.replace': workosSchemaEntry('radar.attempts.replace'),
	'radar.detections.get': workosSchemaEntry('radar.detections.get'),
	'radar.lists.create': workosSchemaEntry('radar.lists.create'),
	'radar.lists.delete': workosSchemaEntry('radar.lists.delete'),
	'radarChallenges.get': workosSchemaEntry('radarChallenges.get'),
	'radarChallenges.send': workosSchemaEntry('radarChallenges.send'),
	'redirectUris.create': workosSchemaEntry('redirectUris.create'),
	'redirectUris.delete': workosSchemaEntry('redirectUris.delete'),
	'redirectUris.get': workosSchemaEntry('redirectUris.get'),
	'redirectUris.list': workosSchemaEntry('redirectUris.list'),
	'redirectUris.update': workosSchemaEntry('redirectUris.update'),
	'sessions.revoke': workosSchemaEntry('sessions.revoke'),
	'sso.logoutAuthorize.create': workosSchemaEntry('sso.logoutAuthorize.create'),
	'users.apiKeys.create': workosSchemaEntry('users.apiKeys.create'),
	'users.apiKeys.list': workosSchemaEntry('users.apiKeys.list'),
	'users.authFactors.create': workosSchemaEntry('users.authFactors.create'),
	'users.authFactors.list': workosSchemaEntry('users.authFactors.list'),
	'users.authorizedApplications.delete': workosSchemaEntry(
		'users.authorizedApplications.delete',
	),
	'users.authorizedApplications.list': workosSchemaEntry(
		'users.authorizedApplications.list',
	),
	'users.connectedAccounts.create': workosSchemaEntry(
		'users.connectedAccounts.create',
	),
	'users.connectedAccounts.delete': workosSchemaEntry(
		'users.connectedAccounts.delete',
	),
	'users.connectedAccounts.get': workosSchemaEntry(
		'users.connectedAccounts.get',
	),
	'users.connectedAccounts.replace': workosSchemaEntry(
		'users.connectedAccounts.replace',
	),
	'users.create': workosSchemaEntry('users.create'),
	'users.dataProviders.list': workosSchemaEntry('users.dataProviders.list'),
	'users.delete': workosSchemaEntry('users.delete'),
	'users.emailChange.send': workosSchemaEntry('users.emailChange.send'),
	'users.emailChangeConfirm.create': workosSchemaEntry(
		'users.emailChangeConfirm.create',
	),
	'users.emailVerification.send': workosSchemaEntry(
		'users.emailVerification.send',
	),
	'users.emailVerificationConfirm.create': workosSchemaEntry(
		'users.emailVerificationConfirm.create',
	),
	'users.externalId.get': workosSchemaEntry('users.externalId.get'),
	'users.featureFlags.list': workosSchemaEntry('users.featureFlags.list'),
	'users.get': workosSchemaEntry('users.get'),
	'users.identities.getByProvider': workosSchemaEntry(
		'users.identities.getByProvider',
	),
	'users.identities.list': workosSchemaEntry('users.identities.list'),
	'users.list': workosSchemaEntry('users.list'),
	'users.sessions.list': workosSchemaEntry('users.sessions.list'),
	'users.update': workosSchemaEntry('users.update'),
	'vault.keys.delete': workosSchemaEntry('vault.keys.delete'),
	'vault.keys.get': workosSchemaEntry('vault.keys.get'),
	'vault.keys.list': workosSchemaEntry('vault.keys.list'),
	'vault.keys.rekey': workosSchemaEntry('vault.keys.rekey'),
	'vault.keys.replace': workosSchemaEntry('vault.keys.replace'),
	'vault.keysDataKey.create': workosSchemaEntry('vault.keysDataKey.create'),
	'vault.keysDecrypt.create': workosSchemaEntry('vault.keysDecrypt.create'),
	'vault.keysMetadata.replace': workosSchemaEntry('vault.keysMetadata.replace'),
	'vault.kv.create': workosSchemaEntry('vault.kv.create'),
	'vault.kv.delete': workosSchemaEntry('vault.kv.delete'),
	'vault.kv.get': workosSchemaEntry('vault.kv.get'),
	'vault.kv.list': workosSchemaEntry('vault.kv.list'),
	'vault.kv.replace': workosSchemaEntry('vault.kv.replace'),
	'vault.kvMetadata.get': workosSchemaEntry('vault.kvMetadata.get'),
	'vault.kvName.get': workosSchemaEntry('vault.kvName.get'),
	'vault.kvVersions.list': workosSchemaEntry('vault.kvVersions.list'),
	'waitlistEntries.approve': workosSchemaEntry('waitlistEntries.approve'),
	'waitlistEntries.delete': workosSchemaEntry('waitlistEntries.delete'),
	'waitlistEntries.deny.create': workosSchemaEntry(
		'waitlistEntries.deny.create',
	),
	'waitlists.entries.create': workosSchemaEntry('waitlists.entries.create'),
	'waitlists.entries.list': workosSchemaEntry('waitlists.entries.list'),
	'waitlists.get': workosSchemaEntry('waitlists.get'),
	'waitlists.list': workosSchemaEntry('waitlists.list'),
	'webhookEndpoints.create': workosSchemaEntry('webhookEndpoints.create'),
	'webhookEndpoints.delete': workosSchemaEntry('webhookEndpoints.delete'),
	'webhookEndpoints.get': workosSchemaEntry('webhookEndpoints.get'),
	'webhookEndpoints.list': workosSchemaEntry('webhookEndpoints.list'),
	'webhookEndpoints.update': workosSchemaEntry('webhookEndpoints.update'),
	'widgets.token.create': workosSchemaEntry('widgets.token.create'),
} satisfies RequiredPluginEndpointSchemas<typeof workosEndpointsNested>;

export const workosEndpointMeta = {
	'agents.blueprints.create': {
		riskLevel: 'write',
		description: 'Create an agent blueprint.',
	},
	'agents.blueprints.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an agent blueprint.',
	},
	'agents.blueprints.get': {
		riskLevel: 'read',
		description: 'Get an agent blueprint.',
	},
	'agents.blueprints.list': {
		riskLevel: 'read',
		description: 'List agent blueprints.',
	},
	'agents.blueprints.update': {
		riskLevel: 'write',
		description: 'Update an agent blueprint.',
	},
	'agents.blueprintsTokens.create': {
		riskLevel: 'write',
		description:
			'Mint an agent token (POST /agents/blueprints/{agent_blueprint_id}/tokens).',
	},
	'agents.blueprintsTokens.validate': {
		riskLevel: 'write',
		description: 'Validate an agent token.',
	},
	'agents.claimsAttempts.update': {
		riskLevel: 'write',
		description: 'Link a claim attempt to an external user.',
	},
	'agents.credentials.validate': {
		riskLevel: 'write',
		description: 'Validate an agent credential.',
	},
	'agents.instances.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an agent instance.',
	},
	'agents.instances.get': {
		riskLevel: 'read',
		description: 'Get an agent instance.',
	},
	'agents.instances.list': {
		riskLevel: 'read',
		description: 'List agent instances.',
	},
	'agents.registrations.get': {
		riskLevel: 'read',
		description: 'Get an agent registration.',
	},
	'agents.registrations.list': {
		riskLevel: 'read',
		description: 'List agent registrations.',
	},
	'agents.registrations.revoke': {
		riskLevel: 'destructive',
		description: 'Revoke an agent registration.',
	},
	'agents.sessions.get': {
		riskLevel: 'read',
		description: 'Get an agent instance session.',
	},
	'agents.sessions.list': {
		riskLevel: 'read',
		description: 'List agent instance sessions.',
	},
	'agents.sessions.revoke': {
		riskLevel: 'destructive',
		description: 'Revoke an agent instance session.',
	},
	'apiKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an API key (DELETE /api_keys/{id}).',
	},
	'apiKeys.expire': {
		riskLevel: 'destructive',
		description: 'Expire an API key (POST /api_keys/{id}/expire).',
	},
	'apiKeys.validations.create': {
		riskLevel: 'read',
		description: 'Validate API key (POST /api_keys/validations).',
	},
	'auditLogs.actions.list': {
		riskLevel: 'read',
		description: 'List Actions (GET /audit_logs/actions).',
	},
	'auditLogs.actionsSchemas.create': {
		riskLevel: 'write',
		description:
			'Create Schema (POST /audit_logs/actions/{actionName}/schemas).',
	},
	'auditLogs.actionsSchemas.list': {
		riskLevel: 'read',
		description: 'List Schemas (GET /audit_logs/actions/{actionName}/schemas).',
	},
	'auditLogs.events.create': {
		riskLevel: 'write',
		description: 'Create Event (POST /audit_logs/events).',
	},
	'auditLogs.exports.create': {
		riskLevel: 'destructive',
		description: 'Create Export (POST /audit_logs/exports).',
	},
	'auditLogs.exports.get': {
		riskLevel: 'read',
		description: 'Get Export (GET /audit_logs/exports/{auditLogExportId}).',
	},
	'auth.challenges.verify': {
		riskLevel: 'write',
		description: 'Verify Challenge (POST /auth/challenges/{id}/verify).',
	},
	'auth.factors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Factor (DELETE /auth/factors/{id}).',
	},
	'auth.factors.get': {
		riskLevel: 'read',
		description: 'Get Factor (GET /auth/factors/{id}).',
	},
	'auth.factorsChallenge.create': {
		riskLevel: 'write',
		description: 'Challenge Factor (POST /auth/factors/{id}/challenge).',
	},
	'auth.factorsEnroll.create': {
		riskLevel: 'write',
		description: 'Enroll Factor (POST /auth/factors/enroll).',
	},
	'authenticate.create': {
		riskLevel: 'destructive',
		description: 'Authenticate (POST /user_management/authenticate).',
	},
	'authkit.oauth2Complete.create': {
		riskLevel: 'write',
		description: 'Complete external authentication.',
	},
	'authkitOauthResources.create': {
		riskLevel: 'write',
		description: 'Create an MCP resource indicator.',
	},
	'authkitOauthResources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an MCP resource indicator.',
	},
	'authkitOauthResources.list': {
		riskLevel: 'read',
		description: 'List MCP resource indicators.',
	},
	'authorization.groupsRoleAssignments.create': {
		riskLevel: 'write',
		description: 'Assign a role to a group.',
	},
	'authorization.groupsRoleAssignments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a group role assignment.',
	},
	'authorization.groupsRoleAssignments.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove group role assignments by criteria.',
	},
	'authorization.groupsRoleAssignments.get': {
		riskLevel: 'read',
		description: 'Get a group role assignment.',
	},
	'authorization.groupsRoleAssignments.list': {
		riskLevel: 'read',
		description: 'List role assignments for a group.',
	},
	'authorization.groupsRoleAssignments.replace': {
		riskLevel: 'write',
		description: 'Replace all role assignments for a group.',
	},
	'authorization.groupsRoleAssignments.update': {
		riskLevel: 'write',
		description: 'Update role assignments for a group.',
	},
	'authorization.membershipResourcePermissions.list': {
		riskLevel: 'read',
		description:
			'List effective permissions for an organization membership on a resource.',
	},
	'authorization.membershipResourcePermissions.listByExternalId': {
		riskLevel: 'read',
		description:
			'List effective permissions for an organization membership on a resource by external ID.',
	},
	'authorization.organizationMembershipsCheck.create': {
		riskLevel: 'read',
		description:
			'Check authorization (POST /authorization/organization_memberships/{organization_membership_id}/check).',
	},
	'authorization.organizationMembershipsResources.list': {
		riskLevel: 'read',
		description: 'List resources for organization membership.',
	},
	'authorization.organizationMembershipsRoleAssignments.create': {
		riskLevel: 'write',
		description:
			'Assign a role (POST /authorization/organization_memberships/{organization_membership_id}/role_assignments).',
	},
	'authorization.organizationMembershipsRoleAssignments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a role assignment by ID.',
	},
	'authorization.organizationMembershipsRoleAssignments.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a role assignment.',
	},
	'authorization.organizationMembershipsRoleAssignments.list': {
		riskLevel: 'read',
		description: 'List role assignments.',
	},
	'authorization.organizationMembershipsRoleAssignments.update': {
		riskLevel: 'write',
		description: 'Update role assignments for an organization membership.',
	},
	'authorization.organizationsResources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an authorization resource by external ID.',
	},
	'authorization.organizationsResources.get': {
		riskLevel: 'read',
		description: 'Get a resource by external ID.',
	},
	'authorization.organizationsResources.update': {
		riskLevel: 'write',
		description: 'Update a resource by external ID.',
	},
	'authorization.organizationsResourcesOrganizationMemberships.list': {
		riskLevel: 'read',
		description: 'List memberships for a resource by external ID.',
	},
	'authorization.organizationsResourcesRoleAssignments.list': {
		riskLevel: 'read',
		description: 'List role assignments for a resource by external ID.',
	},
	'authorization.organizationsRoles.create': {
		riskLevel: 'write',
		description: 'Create a custom role.',
	},
	'authorization.organizationsRoles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom role.',
	},
	'authorization.organizationsRoles.get': {
		riskLevel: 'read',
		description:
			'Get a custom role (GET /authorization/organizations/{organizationId}/roles/{slug}).',
	},
	'authorization.organizationsRoles.list': {
		riskLevel: 'read',
		description:
			'List custom roles (GET /authorization/organizations/{organizationId}/roles).',
	},
	'authorization.organizationsRoles.update': {
		riskLevel: 'write',
		description: 'Update a custom role.',
	},
	'authorization.organizationsRolesPermissions.create': {
		riskLevel: 'write',
		description: 'Add a permission to a custom role.',
	},
	'authorization.organizationsRolesPermissions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a permission from a custom role.',
	},
	'authorization.organizationsRolesPermissions.replace': {
		riskLevel: 'write',
		description: 'Set permissions for a custom role.',
	},
	'authorization.permissions.create': {
		riskLevel: 'write',
		description: 'Create a permission (POST /authorization/permissions).',
	},
	'authorization.permissions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a permission (DELETE /authorization/permissions/{slug}).',
	},
	'authorization.permissions.get': {
		riskLevel: 'read',
		description: 'Get a permission (GET /authorization/permissions/{slug}).',
	},
	'authorization.permissions.list': {
		riskLevel: 'read',
		description: 'List permissions (GET /authorization/permissions).',
	},
	'authorization.permissions.update': {
		riskLevel: 'write',
		description:
			'Update a permission (PATCH /authorization/permissions/{slug}).',
	},
	'authorization.resources.create': {
		riskLevel: 'write',
		description: 'Create an authorization resource.',
	},
	'authorization.resources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an authorization resource.',
	},
	'authorization.resources.get': {
		riskLevel: 'read',
		description: 'Get a resource (GET /authorization/resources/{resource_id}).',
	},
	'authorization.resources.list': {
		riskLevel: 'read',
		description: 'List resources (GET /authorization/resources).',
	},
	'authorization.resources.update': {
		riskLevel: 'write',
		description:
			'Update a resource (PATCH /authorization/resources/{resource_id}).',
	},
	'authorization.resourcesOrganizationMemberships.list': {
		riskLevel: 'read',
		description: 'List organization memberships for resource.',
	},
	'authorization.resourcesRoleAssignments.list': {
		riskLevel: 'read',
		description: 'List role assignments for a resource.',
	},
	'authorization.roles.create': {
		riskLevel: 'write',
		description: 'Create an environment role.',
	},
	'authorization.roles.get': {
		riskLevel: 'read',
		description: 'Get an environment role.',
	},
	'authorization.roles.list': {
		riskLevel: 'read',
		description: 'List environment roles.',
	},
	'authorization.roles.update': {
		riskLevel: 'write',
		description: 'Update an environment role.',
	},
	'authorization.rolesPermissions.create': {
		riskLevel: 'write',
		description: 'Add a permission to an environment role.',
	},
	'authorization.rolesPermissions.replace': {
		riskLevel: 'write',
		description: 'Set permissions for an environment role.',
	},
	'client.token.create': {
		riskLevel: 'write',
		description: 'Generate a Widgets API token.',
	},
	'connect.applications.create': {
		riskLevel: 'write',
		description: 'Create a Connect Application.',
	},
	'connect.applications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Connect Application.',
	},
	'connect.applications.get': {
		riskLevel: 'read',
		description: 'Get a Connect Application.',
	},
	'connect.applications.list': {
		riskLevel: 'read',
		description: 'List Connect Applications.',
	},
	'connect.applications.replace': {
		riskLevel: 'write',
		description: 'Update a Connect Application.',
	},
	'connect.applicationsClientSecrets.create': {
		riskLevel: 'write',
		description: 'Create a new client secret for a Connect Application.',
	},
	'connect.applicationsClientSecrets.list': {
		riskLevel: 'read',
		description: 'List Client Secrets for a Connect Application.',
	},
	'connect.clientSecrets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Client Secret.',
	},
	'connections.create': {
		riskLevel: 'write',
		description: 'Create a Connection (POST /connections).',
	},
	'connections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Connection (DELETE /connections/{id}).',
	},
	'connections.get': {
		riskLevel: 'read',
		description: 'Get a Connection (GET /connections/{id}).',
	},
	'connections.list': {
		riskLevel: 'read',
		description: 'List Connections (GET /connections).',
	},
	'connections.samlIdpSigningCerts.create': {
		riskLevel: 'write',
		description: 'Create an IdP signing certificate.',
	},
	'connections.samlSpEncryptionCerts.create': {
		riskLevel: 'write',
		description: 'Create an SP encryption certificate.',
	},
	'connections.samlSpSigningCert.create': {
		riskLevel: 'write',
		description: 'Create an SP signing certificate.',
	},
	'connections.samlSpSigningCert.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the SP signing certificate.',
	},
	'connections.samlSpSigningCert.get': {
		riskLevel: 'read',
		description: 'Get the SP signing certificate.',
	},
	'connections.update': {
		riskLevel: 'write',
		description: 'Update a Connection (PATCH /connections/{id}).',
	},
	'corsOrigins.create': {
		riskLevel: 'write',
		description: 'Create a CORS origin.',
	},
	'corsOrigins.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a CORS origin.',
	},
	'corsOrigins.list': {
		riskLevel: 'read',
		description: 'List CORS origins (GET /user_management/cors_origins).',
	},
	'dataIntegrations.apiKey.create': {
		riskLevel: 'write',
		description: 'Create another API key connected account.',
	},
	'dataIntegrations.apiKey.replace': {
		riskLevel: 'write',
		description: 'Upsert an API key for a connected account.',
	},
	'dataIntegrations.authorize.create': {
		riskLevel: 'write',
		description: 'Get authorization URL.',
	},
	'dataIntegrations.clientCredentials.create': {
		riskLevel: 'write',
		description: 'Create another client credentials connected account.',
	},
	'dataIntegrations.clientCredentials.replace': {
		riskLevel: 'write',
		description: 'Upsert client credentials for a connected account.',
	},
	'dataIntegrations.create': {
		riskLevel: 'write',
		description: 'Create a data integration.',
	},
	'dataIntegrations.credentials.create': {
		riskLevel: 'write',
		description: 'Vend credentials for a connected account.',
	},
	'dataIntegrations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a data integration.',
	},
	'dataIntegrations.finish.create': {
		riskLevel: 'write',
		description: 'Finish connection (POST /data-integrations/finish).',
	},
	'dataIntegrations.get': {
		riskLevel: 'read',
		description: 'Get a data integration.',
	},
	'dataIntegrations.list': {
		riskLevel: 'read',
		description: 'List data integrations.',
	},
	'dataIntegrations.organization.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an organization-owned data integration.',
	},
	'dataIntegrations.organization.get': {
		riskLevel: 'read',
		description: 'Get an organization-owned data integration.',
	},
	'dataIntegrations.organization.replace': {
		riskLevel: 'write',
		description: 'Update an organization-owned data integration.',
	},
	'dataIntegrations.replace': {
		riskLevel: 'write',
		description: 'Update a data integration.',
	},
	'dataIntegrations.token.create': {
		riskLevel: 'write',
		description: 'Get an access token for a connected account.',
	},
	'directories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Directory (DELETE /directories/{id}).',
	},
	'directories.get': {
		riskLevel: 'read',
		description: 'Get a Directory (GET /directories/{id}).',
	},
	'directories.groups.get': {
		riskLevel: 'read',
		description: 'Get a Group for a Directory.',
	},
	'directories.groups.list': {
		riskLevel: 'read',
		description: 'List Groups for a Directory.',
	},
	'directories.list': {
		riskLevel: 'read',
		description: 'List Directories (GET /directories).',
	},
	'directories.sync.create': {
		riskLevel: 'write',
		description: 'Sync a Directory (POST /directories/{id}/sync).',
	},
	'directories.users.get': {
		riskLevel: 'read',
		description: 'Get a User for a Directory.',
	},
	'directories.users.list': {
		riskLevel: 'read',
		description: 'List Users for a Directory.',
	},
	'emailVerification.get': {
		riskLevel: 'read',
		description: 'Get an email verification code.',
	},
	'events.list': {
		riskLevel: 'read',
		description: 'List events (GET /events).',
	},
	'featureFlags.disable': {
		riskLevel: 'write',
		description: 'Disable a feature flag.',
	},
	'featureFlags.enable': {
		riskLevel: 'write',
		description: 'Enable a feature flag.',
	},
	'featureFlags.get': {
		riskLevel: 'read',
		description: 'Get a feature flag (GET /feature-flags/{slug}).',
	},
	'featureFlags.list': {
		riskLevel: 'read',
		description: 'List feature flags (GET /feature-flags).',
	},
	'featureFlags.targets.create': {
		riskLevel: 'write',
		description: 'Add a feature flag target.',
	},
	'featureFlags.targets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a feature flag target.',
	},
	'invitations.accept.create': {
		riskLevel: 'write',
		description: 'Accept an invitation.',
	},
	'invitations.byToken.get': {
		riskLevel: 'read',
		description: 'Find an invitation by token.',
	},
	'invitations.create': {
		riskLevel: 'destructive',
		description: 'Send an invitation (POST /user_management/invitations).',
	},
	'invitations.get': {
		riskLevel: 'read',
		description: 'Get an invitation (GET /user_management/invitations/{id}).',
	},
	'invitations.list': {
		riskLevel: 'read',
		description: 'List invitations (GET /user_management/invitations).',
	},
	'invitations.resend': {
		riskLevel: 'destructive',
		description: 'Resend an invitation.',
	},
	'invitations.revoke': {
		riskLevel: 'destructive',
		description: 'Revoke an invitation.',
	},
	'jwtTemplate.get': {
		riskLevel: 'read',
		description: 'Get JWT template (GET /user_management/jwt_template).',
	},
	'jwtTemplate.replace': {
		riskLevel: 'write',
		description: 'Update JWT template (PUT /user_management/jwt_template).',
	},
	'logoutUris.create': {
		riskLevel: 'write',
		description: 'Create a logout URI (POST /user_management/logout_uris).',
	},
	'logoutUris.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a logout URI (DELETE /user_management/logout_uris/{id}).',
	},
	'logoutUris.list': {
		riskLevel: 'read',
		description: 'List logout URIs (GET /user_management/logout_uris).',
	},
	'magicAuth.create': {
		riskLevel: 'destructive',
		description: 'Create a Magic Auth code.',
	},
	'magicAuth.get': {
		riskLevel: 'read',
		description: 'Get Magic Auth code details.',
	},
	'organizationDomains.create': {
		riskLevel: 'write',
		description: 'Create an Organization Domain.',
	},
	'organizationDomains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Organization Domain.',
	},
	'organizationDomains.get': {
		riskLevel: 'read',
		description: 'Get an Organization Domain.',
	},
	'organizationDomains.verify': {
		riskLevel: 'write',
		description: 'Verify an Organization Domain.',
	},
	'organizationMemberships.create': {
		riskLevel: 'write',
		description: 'Create an organization membership.',
	},
	'organizationMemberships.deactivate': {
		riskLevel: 'write',
		description: 'Deactivate an organization membership.',
	},
	'organizationMemberships.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an organization membership.',
	},
	'organizationMemberships.get': {
		riskLevel: 'read',
		description: 'Get an organization membership.',
	},
	'organizationMemberships.groups.list': {
		riskLevel: 'read',
		description:
			'List groups (GET /user_management/organization_memberships/{omId}/groups).',
	},
	'organizationMemberships.list': {
		riskLevel: 'read',
		description: 'List organization memberships.',
	},
	'organizationMemberships.reactivate.replace': {
		riskLevel: 'write',
		description: 'Reactivate an organization membership.',
	},
	'organizationMemberships.replace': {
		riskLevel: 'write',
		description: 'Update an organization membership.',
	},
	'organizations.apiKeys.create': {
		riskLevel: 'write',
		description: 'Create an API key for an organization.',
	},
	'organizations.apiKeys.list': {
		riskLevel: 'read',
		description: 'List API keys for an organization.',
	},
	'organizations.auditLogConfiguration.get': {
		riskLevel: 'read',
		description: 'Get Audit Log Configuration.',
	},
	'organizations.auditLogsRetention.get': {
		riskLevel: 'read',
		description:
			'Get Retention (GET /organizations/{id}/audit_logs_retention).',
	},
	'organizations.auditLogsRetention.replace': {
		riskLevel: 'write',
		description:
			'Set Retention (PUT /organizations/{id}/audit_logs_retention).',
	},
	'organizations.authorizedApplications.list': {
		riskLevel: 'read',
		description: 'List authorized applications.',
	},
	'organizations.connectedAccounts.create': {
		riskLevel: 'write',
		description: 'Import an organization connected account.',
	},
	'organizations.connectedAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an organization connected account.',
	},
	'organizations.connectedAccounts.get': {
		riskLevel: 'read',
		description: 'Get an organization connected account.',
	},
	'organizations.connectedAccounts.replace': {
		riskLevel: 'write',
		description: 'Update an organization connected account.',
	},
	'organizations.create': {
		riskLevel: 'write',
		description: 'Create an Organization.',
	},
	'organizations.dataIntegrationConfigurations.list': {
		riskLevel: 'read',
		description: 'List providers for an organization.',
	},
	'organizations.dataIntegrationConfigurations.replace': {
		riskLevel: 'write',
		description: 'Configure a provider for an organization.',
	},
	'organizations.dataProviders.list': {
		riskLevel: 'read',
		description: 'List providers for an organization.',
	},
	'organizations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Organization.',
	},
	'organizations.externalId.get': {
		riskLevel: 'read',
		description: 'Get an Organization by External ID.',
	},
	'organizations.featureFlags.list': {
		riskLevel: 'read',
		description: 'List enabled feature flags for an organization.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description: 'Get an Organization (GET /organizations/{id}).',
	},
	'organizations.groups.create': {
		riskLevel: 'write',
		description:
			'Create a group (POST /organizations/{organizationId}/groups).',
	},
	'organizations.groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a group (DELETE /organizations/{organizationId}/groups/{groupId}).',
	},
	'organizations.groups.get': {
		riskLevel: 'read',
		description:
			'Get a group (GET /organizations/{organizationId}/groups/{groupId}).',
	},
	'organizations.groups.list': {
		riskLevel: 'read',
		description: 'List groups (GET /organizations/{organizationId}/groups).',
	},
	'organizations.groups.update': {
		riskLevel: 'write',
		description:
			'Update a group (PATCH /organizations/{organizationId}/groups/{groupId}).',
	},
	'organizations.groupsOrganizationMemberships.create': {
		riskLevel: 'write',
		description: 'Add a member to a Group.',
	},
	'organizations.groupsOrganizationMemberships.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a member from a Group.',
	},
	'organizations.groupsOrganizationMemberships.list': {
		riskLevel: 'read',
		description:
			'List Group members (GET /organizations/{organizationId}/groups/{groupId}/organization-memberships).',
	},
	'organizations.groupsOrganizationMemberships.update': {
		riskLevel: 'write',
		description: 'Update Group members.',
	},
	'organizations.issuerTrusts.create': {
		riskLevel: 'write',
		description: 'Create an issuer trust.',
	},
	'organizations.issuerTrusts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an issuer trust.',
	},
	'organizations.issuerTrusts.get': {
		riskLevel: 'read',
		description:
			'Get an issuer trust (GET /organizations/{organization_id}/issuer_trusts/{id}).',
	},
	'organizations.issuerTrusts.list': {
		riskLevel: 'read',
		description:
			'List issuer trusts (GET /organizations/{organization_id}/issuer_trusts).',
	},
	'organizations.issuerTrusts.update': {
		riskLevel: 'write',
		description: 'Update an issuer trust.',
	},
	'organizations.itContacts.create': {
		riskLevel: 'destructive',
		description: 'Create an IT contact.',
	},
	'organizations.itContacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an IT contact.',
	},
	'organizations.itContacts.list': {
		riskLevel: 'read',
		description:
			'List IT contacts (GET /organizations/{organization_id}/it_contacts).',
	},
	'organizations.itContacts.revoke': {
		riskLevel: 'destructive',
		description: "Revoke an IT contact's invitation.",
	},
	'organizations.itContactsInvite.create': {
		riskLevel: 'destructive',
		description: 'Invite an IT contact.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description: 'List Organizations (GET /organizations).',
	},
	'organizations.replace': {
		riskLevel: 'write',
		description: 'Update an Organization.',
	},
	'passwordReset.confirm': {
		riskLevel: 'destructive',
		description:
			'Reset the password (POST /user_management/password_reset/confirm).',
	},
	'passwordReset.create': {
		riskLevel: 'destructive',
		description: 'Create a password reset token.',
	},
	'passwordReset.get': {
		riskLevel: 'read',
		description: 'Get a password reset token.',
	},
	'platform.teams.create': {
		riskLevel: 'destructive',
		description: 'Create a team (POST /platform/teams).',
	},
	'platform.teams.get': {
		riskLevel: 'read',
		description: 'Get a team (GET /platform/teams/{team_id}).',
	},
	'portal.generateLink.create': {
		riskLevel: 'write',
		description: 'Generate a Portal Link.',
	},
	'portal.revokeLink.create': {
		riskLevel: 'destructive',
		description: 'Revoke a Portal Link.',
	},
	'protectedResources.agentBlueprints.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unlink an Agent Blueprint from a Protected Resource.',
	},
	'protectedResources.agentBlueprints.replace': {
		riskLevel: 'write',
		description: 'Link an Agent Blueprint to a Protected Resource.',
	},
	'protectedResources.create': {
		riskLevel: 'write',
		description: 'Create a Protected Resource.',
	},
	'protectedResources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Protected Resource.',
	},
	'protectedResources.get': {
		riskLevel: 'read',
		description: 'Get a Protected Resource.',
	},
	'protectedResources.indicators.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Detach a resource indicator from a Protected Resource.',
	},
	'protectedResources.indicators.list': {
		riskLevel: 'read',
		description: 'List resource indicators of a Protected Resource.',
	},
	'protectedResources.indicators.replace': {
		riskLevel: 'write',
		description: 'Attach a resource indicator to a Protected Resource.',
	},
	'protectedResources.list': {
		riskLevel: 'read',
		description: 'List Protected Resources.',
	},
	'protectedResources.permissions.create': {
		riskLevel: 'write',
		description: 'Link permissions to a Protected Resource.',
	},
	'protectedResources.permissions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unlink a permission from a Protected Resource.',
	},
	'protectedResources.permissions.list': {
		riskLevel: 'read',
		description: 'List permissions of a Protected Resource.',
	},
	'protectedResources.permissions.replace': {
		riskLevel: 'write',
		description: 'Link a permission to a Protected Resource.',
	},
	'protectedResources.update': {
		riskLevel: 'write',
		description: 'Update a Protected Resource.',
	},
	'radar.attempts.create': {
		riskLevel: 'write',
		description: 'Create an attempt (POST /radar/attempts).',
	},
	'radar.attempts.replace': {
		riskLevel: 'write',
		description: 'Update a Radar attempt.',
	},
	'radar.detections.get': {
		riskLevel: 'read',
		description: 'Get a Radar detection.',
	},
	'radar.lists.create': {
		riskLevel: 'write',
		description: 'Add an entry to a Radar list.',
	},
	'radar.lists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove an entry from a Radar list.',
	},
	'radarChallenges.get': {
		riskLevel: 'read',
		description: 'Get Radar Challenge details.',
	},
	'radarChallenges.send': {
		riskLevel: 'destructive',
		description: 'Send a Radar SMS challenge.',
	},
	'redirectUris.create': {
		riskLevel: 'write',
		description: 'Create a redirect URI.',
	},
	'redirectUris.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a redirect URI.',
	},
	'redirectUris.get': {
		riskLevel: 'read',
		description:
			'Get a redirect URI (GET /user_management/redirect_uris/{id}).',
	},
	'redirectUris.list': {
		riskLevel: 'read',
		description: 'List redirect URIs (GET /user_management/redirect_uris).',
	},
	'redirectUris.update': {
		riskLevel: 'write',
		description: 'Update a redirect URI.',
	},
	'sessions.revoke': {
		riskLevel: 'destructive',
		description: 'Revoke Session (POST /user_management/sessions/revoke).',
	},
	'sso.logoutAuthorize.create': {
		riskLevel: 'write',
		description: 'Logout Authorize (POST /sso/logout/authorize).',
	},
	'users.apiKeys.create': {
		riskLevel: 'write',
		description: 'Create an API key for a user.',
	},
	'users.apiKeys.list': {
		riskLevel: 'read',
		description: 'List API keys for a user.',
	},
	'users.authFactors.create': {
		riskLevel: 'write',
		description: 'Enroll an authentication factor.',
	},
	'users.authFactors.list': {
		riskLevel: 'read',
		description: 'List authentication factors.',
	},
	'users.authorizedApplications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an authorized application.',
	},
	'users.authorizedApplications.list': {
		riskLevel: 'read',
		description: 'List authorized applications.',
	},
	'users.connectedAccounts.create': {
		riskLevel: 'write',
		description: 'Import a connected account.',
	},
	'users.connectedAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a connected account.',
	},
	'users.connectedAccounts.get': {
		riskLevel: 'read',
		description: 'Get a connected account.',
	},
	'users.connectedAccounts.replace': {
		riskLevel: 'write',
		description: 'Update a connected account.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Create a user (POST /user_management/users).',
	},
	'users.dataProviders.list': {
		riskLevel: 'read',
		description: 'List providers for a user.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a user (DELETE /user_management/users/{id}).',
	},
	'users.emailChange.send': {
		riskLevel: 'destructive',
		description: 'Send email change code.',
	},
	'users.emailChangeConfirm.create': {
		riskLevel: 'destructive',
		description: 'Confirm email change.',
	},
	'users.emailVerification.send': {
		riskLevel: 'destructive',
		description: 'Send verification email.',
	},
	'users.emailVerificationConfirm.create': {
		riskLevel: 'destructive',
		description:
			'Verify email (POST /user_management/users/{id}/email_verification/confirm).',
	},
	'users.externalId.get': {
		riskLevel: 'read',
		description: 'Get a user by external ID.',
	},
	'users.featureFlags.list': {
		riskLevel: 'read',
		description: 'List enabled feature flags for a user.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get a user (GET /user_management/users/{id}).',
	},
	'users.identities.getByProvider': {
		riskLevel: 'read',
		description: 'Get a user by identity.',
	},
	'users.identities.list': {
		riskLevel: 'read',
		description:
			'Get user identities (GET /user_management/users/{id}/identities).',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users (GET /user_management/users).',
	},
	'users.sessions.list': {
		riskLevel: 'read',
		description: 'List sessions (GET /user_management/users/{id}/sessions).',
	},
	'users.update': {
		riskLevel: 'destructive',
		description: 'Update a user (PUT /user_management/users/{id}).',
	},
	'vault.keys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a key (DELETE /vault/v1/keys/{id}).',
	},
	'vault.keys.get': {
		riskLevel: 'read',
		description: 'Get a key (GET /vault/v1/keys/{id}).',
	},
	'vault.keys.list': {
		riskLevel: 'read',
		description: 'List keys (GET /vault/v1/keys).',
	},
	'vault.keys.rekey': {
		riskLevel: 'destructive',
		description: 'Re-encrypt a data key.',
	},
	'vault.keys.replace': {
		riskLevel: 'destructive',
		description: "Update a key's rotation period.",
	},
	'vault.keysDataKey.create': {
		riskLevel: 'write',
		description: 'Create a data key (POST /vault/v1/keys/data-key).',
	},
	'vault.keysDecrypt.create': {
		riskLevel: 'read',
		description: 'Decrypt a data key (POST /vault/v1/keys/decrypt).',
	},
	'vault.keysMetadata.replace': {
		riskLevel: 'read',
		description: 'Get keys by context (PUT /vault/v1/keys/metadata).',
	},
	'vault.kv.create': {
		riskLevel: 'write',
		description: 'Create an object (POST /vault/v1/kv).',
	},
	'vault.kv.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an object (DELETE /vault/v1/kv/{id}).',
	},
	'vault.kv.get': {
		riskLevel: 'read',
		description: 'Read an object by ID.',
	},
	'vault.kv.list': {
		riskLevel: 'read',
		description: 'List objects (GET /vault/v1/kv).',
	},
	'vault.kv.replace': {
		riskLevel: 'write',
		description: 'Update an object (PUT /vault/v1/kv/{id}).',
	},
	'vault.kvMetadata.get': {
		riskLevel: 'read',
		description: 'Describe an object (GET /vault/v1/kv/{id}/metadata).',
	},
	'vault.kvName.get': {
		riskLevel: 'read',
		description: 'Read an object by name.',
	},
	'vault.kvVersions.list': {
		riskLevel: 'read',
		description: 'List object versions.',
	},
	'waitlistEntries.approve': {
		riskLevel: 'destructive',
		description: 'Approve a waitlist entry.',
	},
	'waitlistEntries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a waitlist entry.',
	},
	'waitlistEntries.deny.create': {
		riskLevel: 'write',
		description: 'Deny a waitlist entry.',
	},
	'waitlists.entries.create': {
		riskLevel: 'destructive',
		description: 'Create a waitlist entry.',
	},
	'waitlists.entries.list': {
		riskLevel: 'read',
		description: 'List waitlist entries.',
	},
	'waitlists.get': {
		riskLevel: 'read',
		description: 'Get a waitlist (GET /user_management/waitlists/{id}).',
	},
	'waitlists.list': {
		riskLevel: 'read',
		description: 'List waitlists (GET /user_management/waitlists).',
	},
	'webhookEndpoints.create': {
		riskLevel: 'write',
		description: 'Create a Webhook Endpoint.',
	},
	'webhookEndpoints.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Webhook Endpoint.',
	},
	'webhookEndpoints.get': {
		riskLevel: 'read',
		description: 'Get a Webhook Endpoint.',
	},
	'webhookEndpoints.list': {
		riskLevel: 'read',
		description: 'List Webhook Endpoints.',
	},
	'webhookEndpoints.update': {
		riskLevel: 'write',
		description: 'Update a Webhook Endpoint.',
	},
	'widgets.token.create': {
		riskLevel: 'write',
		description: 'Generate a widget token.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof workosEndpointsNested>;
