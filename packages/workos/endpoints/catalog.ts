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
			tokens: {
				create: op('agents.blueprints.tokens.create'),
				validate: op('agents.blueprints.tokens.validate'),
			},
			update: op('agents.blueprints.update'),
		},
		claims: {
			attempts: {
				update: op('agents.claims.attempts.update'),
			},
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
		expire: {
			create: op('apiKeys.expire.create'),
		},
		validations: {
			create: op('apiKeys.validations.create'),
		},
	},
	auditLogs: {
		actions: {
			list: op('auditLogs.actions.list'),
			schemas: {
				create: op('auditLogs.actions.schemas.create'),
				list: op('auditLogs.actions.schemas.list'),
			},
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
			challenge: {
				create: op('auth.factors.challenge.create'),
			},
			delete: op('auth.factors.delete'),
			enroll: {
				create: op('auth.factors.enroll.create'),
			},
			get: op('auth.factors.get'),
		},
	},
	authenticate: {
		create: op('authenticate.create'),
	},
	authkit: {
		oauth2: {
			complete: {
				create: op('authkit.oauth2.complete.create'),
			},
		},
	},
	authkitOauthResources: {
		create: op('authkitOauthResources.create'),
		delete: op('authkitOauthResources.delete'),
		list: op('authkitOauthResources.list'),
	},
	authorization: {
		groups: {
			roleAssignments: {
				authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignment:
					op(
						'authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignment',
					),
				authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignments:
					op(
						'authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignments',
					),
				create: op('authorization.groups.roleAssignments.create'),
				get: op('authorization.groups.roleAssignments.get'),
				list: op('authorization.groups.roleAssignments.list'),
				replace: op('authorization.groups.roleAssignments.replace'),
				update: op('authorization.groups.roleAssignments.update'),
			},
		},
		organizationMemberships: {
			check: {
				create: op('authorization.organizationMemberships.check.create'),
			},
			resources: {
				list: op('authorization.organizationMemberships.resources.list'),
				permissions: {
					authorizationControllerListEffectivePermissions: op(
						'authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissions',
					),
					authorizationControllerListEffectivePermissionsByExternalId: op(
						'authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissionsByExternalId',
					),
				},
			},
			roleAssignments: {
				authorizationRoleAssignmentsControllerRemoveRoleByCriteria: op(
					'authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleByCriteria',
				),
				authorizationRoleAssignmentsControllerRemoveRoleById: op(
					'authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleById',
				),
				create: op(
					'authorization.organizationMemberships.roleAssignments.create',
				),
				list: op('authorization.organizationMemberships.roleAssignments.list'),
				update: op(
					'authorization.organizationMemberships.roleAssignments.update',
				),
			},
		},
		organizations: {
			resources: {
				delete: op('authorization.organizations.resources.delete'),
				get: op('authorization.organizations.resources.get'),
				organizationMemberships: {
					list: op(
						'authorization.organizations.resources.organizationMemberships.list',
					),
				},
				roleAssignments: {
					list: op(
						'authorization.organizations.resources.roleAssignments.list',
					),
				},
				update: op('authorization.organizations.resources.update'),
			},
			roles: {
				create: op('authorization.organizations.roles.create'),
				delete: op('authorization.organizations.roles.delete'),
				get: op('authorization.organizations.roles.get'),
				list: op('authorization.organizations.roles.list'),
				permissions: {
					create: op('authorization.organizations.roles.permissions.create'),
					delete: op('authorization.organizations.roles.permissions.delete'),
					replace: op('authorization.organizations.roles.permissions.replace'),
				},
				update: op('authorization.organizations.roles.update'),
			},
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
			organizationMemberships: {
				list: op('authorization.resources.organizationMemberships.list'),
			},
			roleAssignments: {
				list: op('authorization.resources.roleAssignments.list'),
			},
			update: op('authorization.resources.update'),
		},
		roles: {
			create: op('authorization.roles.create'),
			get: op('authorization.roles.get'),
			list: op('authorization.roles.list'),
			permissions: {
				create: op('authorization.roles.permissions.create'),
				replace: op('authorization.roles.permissions.replace'),
			},
			update: op('authorization.roles.update'),
		},
	},
	client: {
		token: {
			create: op('client.token.create'),
		},
	},
	connect: {
		applications: {
			clientSecrets: {
				create: op('connect.applications.clientSecrets.create'),
				list: op('connect.applications.clientSecrets.list'),
			},
			create: op('connect.applications.create'),
			delete: op('connect.applications.delete'),
			get: op('connect.applications.get'),
			list: op('connect.applications.list'),
			replace: op('connect.applications.replace'),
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
			delete: op('connections.samlIdpSigningCerts.delete'),
			list: op('connections.samlIdpSigningCerts.list'),
		},
		samlSpEncryptionCerts: {
			create: op('connections.samlSpEncryptionCerts.create'),
			delete: op('connections.samlSpEncryptionCerts.delete'),
			list: op('connections.samlSpEncryptionCerts.list'),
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
		disable: {
			replace: op('featureFlags.disable.replace'),
		},
		enable: {
			replace: op('featureFlags.enable.replace'),
		},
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
		resend: {
			create: op('invitations.resend.create'),
		},
		revoke: op('invitations.revoke'),
	},
	jwtTemplate: {
		list: op('jwtTemplate.list'),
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
		deactivate: {
			replace: op('organizationMemberships.deactivate.replace'),
		},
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
			organizationMemberships: {
				create: op('organizations.groups.organizationMemberships.create'),
				delete: op('organizations.groups.organizationMemberships.delete'),
				list: op('organizations.groups.organizationMemberships.list'),
				update: op('organizations.groups.organizationMemberships.update'),
			},
			update: op('organizations.groups.update'),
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
			invite: {
				create: op('organizations.itContacts.invite.create'),
			},
			list: op('organizations.itContacts.list'),
			revoke: op('organizations.itContacts.revoke'),
		},
		list: op('organizations.list'),
		replace: op('organizations.replace'),
	},
	passwordReset: {
		confirm: {
			create: op('passwordReset.confirm.create'),
		},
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
		create: op('radarChallenges.create'),
		get: op('radarChallenges.get'),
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
		logout: {
			authorize: {
				create: op('sso.logout.authorize.create'),
			},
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
			confirm: {
				create: op('users.emailChange.confirm.create'),
			},
			send: op('users.emailChange.send'),
		},
		emailVerification: {
			confirm: {
				create: op('users.emailVerification.confirm.create'),
			},
			send: op('users.emailVerification.send'),
		},
		externalId: {
			get: op('users.externalId.get'),
		},
		featureFlags: {
			list: op('users.featureFlags.list'),
		},
		get: op('users.get'),
		identities: {
			userlandUserIdentitiesControllerGet: op(
				'users.identities.userlandUserIdentitiesControllerGet',
			),
			userlandUserIdentitiesControllerGetByIdentity: op(
				'users.identities.userlandUserIdentitiesControllerGetByIdentity',
			),
		},
		list: op('users.list'),
		sessions: {
			list: op('users.sessions.list'),
		},
		update: op('users.update'),
	},
	vault: {
		v1: {
			keys: {
				dataKey: {
					create: op('vault.v1.keys.dataKey.create'),
				},
				decrypt: {
					create: op('vault.v1.keys.decrypt.create'),
				},
				delete: op('vault.v1.keys.delete'),
				get: op('vault.v1.keys.get'),
				list: op('vault.v1.keys.list'),
				metadata: {
					replace: op('vault.v1.keys.metadata.replace'),
				},
				rekey: {
					create: op('vault.v1.keys.rekey.create'),
				},
				replace: op('vault.v1.keys.replace'),
			},
			kv: {
				create: op('vault.v1.kv.create'),
				delete: op('vault.v1.kv.delete'),
				get: op('vault.v1.kv.get'),
				list: op('vault.v1.kv.list'),
				metadata: {
					get: op('vault.v1.kv.metadata.get'),
				},
				name: {
					get: op('vault.v1.kv.name.get'),
				},
				replace: op('vault.v1.kv.replace'),
				versions: {
					list: op('vault.v1.kv.versions.list'),
				},
			},
		},
	},
	waitlistEntries: {
		approve: {
			create: op('waitlistEntries.approve.create'),
		},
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
	'agents.blueprints.tokens.create': workosSchemaEntry(
		'agents.blueprints.tokens.create',
	),
	'agents.blueprints.tokens.validate': workosSchemaEntry(
		'agents.blueprints.tokens.validate',
	),
	'agents.blueprints.update': workosSchemaEntry('agents.blueprints.update'),
	'agents.claims.attempts.update': workosSchemaEntry(
		'agents.claims.attempts.update',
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
	'apiKeys.expire.create': workosSchemaEntry('apiKeys.expire.create'),
	'apiKeys.validations.create': workosSchemaEntry('apiKeys.validations.create'),
	'auditLogs.actions.list': workosSchemaEntry('auditLogs.actions.list'),
	'auditLogs.actions.schemas.create': workosSchemaEntry(
		'auditLogs.actions.schemas.create',
	),
	'auditLogs.actions.schemas.list': workosSchemaEntry(
		'auditLogs.actions.schemas.list',
	),
	'auditLogs.events.create': workosSchemaEntry('auditLogs.events.create'),
	'auditLogs.exports.create': workosSchemaEntry('auditLogs.exports.create'),
	'auditLogs.exports.get': workosSchemaEntry('auditLogs.exports.get'),
	'auth.challenges.verify': workosSchemaEntry('auth.challenges.verify'),
	'auth.factors.challenge.create': workosSchemaEntry(
		'auth.factors.challenge.create',
	),
	'auth.factors.delete': workosSchemaEntry('auth.factors.delete'),
	'auth.factors.enroll.create': workosSchemaEntry('auth.factors.enroll.create'),
	'auth.factors.get': workosSchemaEntry('auth.factors.get'),
	'authenticate.create': workosSchemaEntry('authenticate.create'),
	'authkit.oauth2.complete.create': workosSchemaEntry(
		'authkit.oauth2.complete.create',
	),
	'authkitOauthResources.create': workosSchemaEntry(
		'authkitOauthResources.create',
	),
	'authkitOauthResources.delete': workosSchemaEntry(
		'authkitOauthResources.delete',
	),
	'authkitOauthResources.list': workosSchemaEntry('authkitOauthResources.list'),
	'authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignment':
		workosSchemaEntry(
			'authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignment',
		),
	'authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignments':
		workosSchemaEntry(
			'authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignments',
		),
	'authorization.groups.roleAssignments.create': workosSchemaEntry(
		'authorization.groups.roleAssignments.create',
	),
	'authorization.groups.roleAssignments.get': workosSchemaEntry(
		'authorization.groups.roleAssignments.get',
	),
	'authorization.groups.roleAssignments.list': workosSchemaEntry(
		'authorization.groups.roleAssignments.list',
	),
	'authorization.groups.roleAssignments.replace': workosSchemaEntry(
		'authorization.groups.roleAssignments.replace',
	),
	'authorization.groups.roleAssignments.update': workosSchemaEntry(
		'authorization.groups.roleAssignments.update',
	),
	'authorization.organizationMemberships.check.create': workosSchemaEntry(
		'authorization.organizationMemberships.check.create',
	),
	'authorization.organizationMemberships.resources.list': workosSchemaEntry(
		'authorization.organizationMemberships.resources.list',
	),
	'authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissions':
		workosSchemaEntry(
			'authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissions',
		),
	'authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissionsByExternalId':
		workosSchemaEntry(
			'authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissionsByExternalId',
		),
	'authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleByCriteria':
		workosSchemaEntry(
			'authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleByCriteria',
		),
	'authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleById':
		workosSchemaEntry(
			'authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleById',
		),
	'authorization.organizationMemberships.roleAssignments.create':
		workosSchemaEntry(
			'authorization.organizationMemberships.roleAssignments.create',
		),
	'authorization.organizationMemberships.roleAssignments.list':
		workosSchemaEntry(
			'authorization.organizationMemberships.roleAssignments.list',
		),
	'authorization.organizationMemberships.roleAssignments.update':
		workosSchemaEntry(
			'authorization.organizationMemberships.roleAssignments.update',
		),
	'authorization.organizations.resources.delete': workosSchemaEntry(
		'authorization.organizations.resources.delete',
	),
	'authorization.organizations.resources.get': workosSchemaEntry(
		'authorization.organizations.resources.get',
	),
	'authorization.organizations.resources.organizationMemberships.list':
		workosSchemaEntry(
			'authorization.organizations.resources.organizationMemberships.list',
		),
	'authorization.organizations.resources.roleAssignments.list':
		workosSchemaEntry(
			'authorization.organizations.resources.roleAssignments.list',
		),
	'authorization.organizations.resources.update': workosSchemaEntry(
		'authorization.organizations.resources.update',
	),
	'authorization.organizations.roles.create': workosSchemaEntry(
		'authorization.organizations.roles.create',
	),
	'authorization.organizations.roles.delete': workosSchemaEntry(
		'authorization.organizations.roles.delete',
	),
	'authorization.organizations.roles.get': workosSchemaEntry(
		'authorization.organizations.roles.get',
	),
	'authorization.organizations.roles.list': workosSchemaEntry(
		'authorization.organizations.roles.list',
	),
	'authorization.organizations.roles.permissions.create': workosSchemaEntry(
		'authorization.organizations.roles.permissions.create',
	),
	'authorization.organizations.roles.permissions.delete': workosSchemaEntry(
		'authorization.organizations.roles.permissions.delete',
	),
	'authorization.organizations.roles.permissions.replace': workosSchemaEntry(
		'authorization.organizations.roles.permissions.replace',
	),
	'authorization.organizations.roles.update': workosSchemaEntry(
		'authorization.organizations.roles.update',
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
	'authorization.resources.organizationMemberships.list': workosSchemaEntry(
		'authorization.resources.organizationMemberships.list',
	),
	'authorization.resources.roleAssignments.list': workosSchemaEntry(
		'authorization.resources.roleAssignments.list',
	),
	'authorization.resources.update': workosSchemaEntry(
		'authorization.resources.update',
	),
	'authorization.roles.create': workosSchemaEntry('authorization.roles.create'),
	'authorization.roles.get': workosSchemaEntry('authorization.roles.get'),
	'authorization.roles.list': workosSchemaEntry('authorization.roles.list'),
	'authorization.roles.permissions.create': workosSchemaEntry(
		'authorization.roles.permissions.create',
	),
	'authorization.roles.permissions.replace': workosSchemaEntry(
		'authorization.roles.permissions.replace',
	),
	'authorization.roles.update': workosSchemaEntry('authorization.roles.update'),
	'client.token.create': workosSchemaEntry('client.token.create'),
	'connect.applications.clientSecrets.create': workosSchemaEntry(
		'connect.applications.clientSecrets.create',
	),
	'connect.applications.clientSecrets.list': workosSchemaEntry(
		'connect.applications.clientSecrets.list',
	),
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
	'connections.samlIdpSigningCerts.delete': workosSchemaEntry(
		'connections.samlIdpSigningCerts.delete',
	),
	'connections.samlIdpSigningCerts.list': workosSchemaEntry(
		'connections.samlIdpSigningCerts.list',
	),
	'connections.samlSpEncryptionCerts.create': workosSchemaEntry(
		'connections.samlSpEncryptionCerts.create',
	),
	'connections.samlSpEncryptionCerts.delete': workosSchemaEntry(
		'connections.samlSpEncryptionCerts.delete',
	),
	'connections.samlSpEncryptionCerts.list': workosSchemaEntry(
		'connections.samlSpEncryptionCerts.list',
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
	'featureFlags.disable.replace': workosSchemaEntry(
		'featureFlags.disable.replace',
	),
	'featureFlags.enable.replace': workosSchemaEntry(
		'featureFlags.enable.replace',
	),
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
	'invitations.resend.create': workosSchemaEntry('invitations.resend.create'),
	'invitations.revoke': workosSchemaEntry('invitations.revoke'),
	'jwtTemplate.list': workosSchemaEntry('jwtTemplate.list'),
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
	'organizationMemberships.deactivate.replace': workosSchemaEntry(
		'organizationMemberships.deactivate.replace',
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
	'organizations.groups.organizationMemberships.create': workosSchemaEntry(
		'organizations.groups.organizationMemberships.create',
	),
	'organizations.groups.organizationMemberships.delete': workosSchemaEntry(
		'organizations.groups.organizationMemberships.delete',
	),
	'organizations.groups.organizationMemberships.list': workosSchemaEntry(
		'organizations.groups.organizationMemberships.list',
	),
	'organizations.groups.organizationMemberships.update': workosSchemaEntry(
		'organizations.groups.organizationMemberships.update',
	),
	'organizations.groups.update': workosSchemaEntry(
		'organizations.groups.update',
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
	'organizations.itContacts.invite.create': workosSchemaEntry(
		'organizations.itContacts.invite.create',
	),
	'organizations.itContacts.list': workosSchemaEntry(
		'organizations.itContacts.list',
	),
	'organizations.itContacts.revoke': workosSchemaEntry(
		'organizations.itContacts.revoke',
	),
	'organizations.list': workosSchemaEntry('organizations.list'),
	'organizations.replace': workosSchemaEntry('organizations.replace'),
	'passwordReset.confirm.create': workosSchemaEntry(
		'passwordReset.confirm.create',
	),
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
	'radarChallenges.create': workosSchemaEntry('radarChallenges.create'),
	'radarChallenges.get': workosSchemaEntry('radarChallenges.get'),
	'redirectUris.create': workosSchemaEntry('redirectUris.create'),
	'redirectUris.delete': workosSchemaEntry('redirectUris.delete'),
	'redirectUris.get': workosSchemaEntry('redirectUris.get'),
	'redirectUris.list': workosSchemaEntry('redirectUris.list'),
	'redirectUris.update': workosSchemaEntry('redirectUris.update'),
	'sessions.revoke': workosSchemaEntry('sessions.revoke'),
	'sso.logout.authorize.create': workosSchemaEntry(
		'sso.logout.authorize.create',
	),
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
	'users.emailChange.confirm.create': workosSchemaEntry(
		'users.emailChange.confirm.create',
	),
	'users.emailChange.send': workosSchemaEntry('users.emailChange.send'),
	'users.emailVerification.confirm.create': workosSchemaEntry(
		'users.emailVerification.confirm.create',
	),
	'users.emailVerification.send': workosSchemaEntry(
		'users.emailVerification.send',
	),
	'users.externalId.get': workosSchemaEntry('users.externalId.get'),
	'users.featureFlags.list': workosSchemaEntry('users.featureFlags.list'),
	'users.get': workosSchemaEntry('users.get'),
	'users.identities.userlandUserIdentitiesControllerGet': workosSchemaEntry(
		'users.identities.userlandUserIdentitiesControllerGet',
	),
	'users.identities.userlandUserIdentitiesControllerGetByIdentity':
		workosSchemaEntry(
			'users.identities.userlandUserIdentitiesControllerGetByIdentity',
		),
	'users.list': workosSchemaEntry('users.list'),
	'users.sessions.list': workosSchemaEntry('users.sessions.list'),
	'users.update': workosSchemaEntry('users.update'),
	'vault.v1.keys.dataKey.create': workosSchemaEntry(
		'vault.v1.keys.dataKey.create',
	),
	'vault.v1.keys.decrypt.create': workosSchemaEntry(
		'vault.v1.keys.decrypt.create',
	),
	'vault.v1.keys.delete': workosSchemaEntry('vault.v1.keys.delete'),
	'vault.v1.keys.get': workosSchemaEntry('vault.v1.keys.get'),
	'vault.v1.keys.list': workosSchemaEntry('vault.v1.keys.list'),
	'vault.v1.keys.metadata.replace': workosSchemaEntry(
		'vault.v1.keys.metadata.replace',
	),
	'vault.v1.keys.rekey.create': workosSchemaEntry('vault.v1.keys.rekey.create'),
	'vault.v1.keys.replace': workosSchemaEntry('vault.v1.keys.replace'),
	'vault.v1.kv.create': workosSchemaEntry('vault.v1.kv.create'),
	'vault.v1.kv.delete': workosSchemaEntry('vault.v1.kv.delete'),
	'vault.v1.kv.get': workosSchemaEntry('vault.v1.kv.get'),
	'vault.v1.kv.list': workosSchemaEntry('vault.v1.kv.list'),
	'vault.v1.kv.metadata.get': workosSchemaEntry('vault.v1.kv.metadata.get'),
	'vault.v1.kv.name.get': workosSchemaEntry('vault.v1.kv.name.get'),
	'vault.v1.kv.replace': workosSchemaEntry('vault.v1.kv.replace'),
	'vault.v1.kv.versions.list': workosSchemaEntry('vault.v1.kv.versions.list'),
	'waitlistEntries.approve.create': workosSchemaEntry(
		'waitlistEntries.approve.create',
	),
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
	'agents.blueprints.tokens.create': {
		riskLevel: 'write',
		description:
			'Mint an agent token (POST /agents/blueprints/{agent_blueprint_id}/tokens).',
	},
	'agents.blueprints.tokens.validate': {
		riskLevel: 'write',
		description: 'Validate an agent token.',
	},
	'agents.blueprints.update': {
		riskLevel: 'write',
		description: 'Update an agent blueprint.',
	},
	'agents.claims.attempts.update': {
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
	'apiKeys.expire.create': {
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
	'auditLogs.actions.schemas.create': {
		riskLevel: 'write',
		description:
			'Create Schema (POST /audit_logs/actions/{actionName}/schemas).',
	},
	'auditLogs.actions.schemas.list': {
		riskLevel: 'read',
		description: 'List Schemas (GET /audit_logs/actions/{actionName}/schemas).',
	},
	'auditLogs.events.create': {
		riskLevel: 'write',
		description: 'Create Event (POST /audit_logs/events).',
	},
	'auditLogs.exports.create': {
		riskLevel: 'write',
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
	'auth.factors.challenge.create': {
		riskLevel: 'write',
		description: 'Challenge Factor (POST /auth/factors/{id}/challenge).',
	},
	'auth.factors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Factor (DELETE /auth/factors/{id}).',
	},
	'auth.factors.enroll.create': {
		riskLevel: 'write',
		description: 'Enroll Factor (POST /auth/factors/enroll).',
	},
	'auth.factors.get': {
		riskLevel: 'read',
		description: 'Get Factor (GET /auth/factors/{id}).',
	},
	'authenticate.create': {
		riskLevel: 'write',
		description: 'Authenticate (POST /user_management/authenticate).',
	},
	'authkit.oauth2.complete.create': {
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
	'authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignment':
		{
			riskLevel: 'destructive',
			irreversible: true,
			description: 'Remove a group role assignment.',
		},
	'authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignments':
		{
			riskLevel: 'destructive',
			irreversible: true,
			description: 'Remove group role assignments by criteria.',
		},
	'authorization.groups.roleAssignments.create': {
		riskLevel: 'write',
		description: 'Assign a role to a group.',
	},
	'authorization.groups.roleAssignments.get': {
		riskLevel: 'read',
		description: 'Get a group role assignment.',
	},
	'authorization.groups.roleAssignments.list': {
		riskLevel: 'read',
		description: 'List role assignments for a group.',
	},
	'authorization.groups.roleAssignments.replace': {
		riskLevel: 'write',
		description: 'Replace all role assignments for a group.',
	},
	'authorization.groups.roleAssignments.update': {
		riskLevel: 'write',
		description: 'Update role assignments for a group.',
	},
	'authorization.organizationMemberships.check.create': {
		riskLevel: 'read',
		description:
			'Check authorization (POST /authorization/organization_memberships/{organization_membership_id}/check).',
	},
	'authorization.organizationMemberships.resources.list': {
		riskLevel: 'read',
		description: 'List resources for organization membership.',
	},
	'authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissions':
		{
			riskLevel: 'read',
			description:
				'List effective permissions for an organization membership on a resource.',
		},
	'authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissionsByExternalId':
		{
			riskLevel: 'read',
			description:
				'List effective permissions for an organization membership on a resource by external ID.',
		},
	'authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleByCriteria':
		{
			riskLevel: 'destructive',
			irreversible: true,
			description: 'Remove a role assignment.',
		},
	'authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleById':
		{
			riskLevel: 'destructive',
			irreversible: true,
			description: 'Remove a role assignment by ID.',
		},
	'authorization.organizationMemberships.roleAssignments.create': {
		riskLevel: 'write',
		description:
			'Assign a role (POST /authorization/organization_memberships/{organization_membership_id}/role_assignments).',
	},
	'authorization.organizationMemberships.roleAssignments.list': {
		riskLevel: 'read',
		description: 'List role assignments.',
	},
	'authorization.organizationMemberships.roleAssignments.update': {
		riskLevel: 'write',
		description: 'Update role assignments for an organization membership.',
	},
	'authorization.organizations.resources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an authorization resource by external ID.',
	},
	'authorization.organizations.resources.get': {
		riskLevel: 'read',
		description: 'Get a resource by external ID.',
	},
	'authorization.organizations.resources.organizationMemberships.list': {
		riskLevel: 'read',
		description: 'List memberships for a resource by external ID.',
	},
	'authorization.organizations.resources.roleAssignments.list': {
		riskLevel: 'read',
		description: 'List role assignments for a resource by external ID.',
	},
	'authorization.organizations.resources.update': {
		riskLevel: 'write',
		description: 'Update a resource by external ID.',
	},
	'authorization.organizations.roles.create': {
		riskLevel: 'write',
		description: 'Create a custom role.',
	},
	'authorization.organizations.roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom role.',
	},
	'authorization.organizations.roles.get': {
		riskLevel: 'read',
		description:
			'Get a custom role (GET /authorization/organizations/{organizationId}/roles/{slug}).',
	},
	'authorization.organizations.roles.list': {
		riskLevel: 'read',
		description:
			'List custom roles (GET /authorization/organizations/{organizationId}/roles).',
	},
	'authorization.organizations.roles.permissions.create': {
		riskLevel: 'write',
		description: 'Add a permission to a custom role.',
	},
	'authorization.organizations.roles.permissions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a permission from a custom role.',
	},
	'authorization.organizations.roles.permissions.replace': {
		riskLevel: 'write',
		description: 'Set permissions for a custom role.',
	},
	'authorization.organizations.roles.update': {
		riskLevel: 'write',
		description: 'Update a custom role.',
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
	'authorization.resources.organizationMemberships.list': {
		riskLevel: 'read',
		description: 'List organization memberships for resource.',
	},
	'authorization.resources.roleAssignments.list': {
		riskLevel: 'read',
		description: 'List role assignments for a resource.',
	},
	'authorization.resources.update': {
		riskLevel: 'write',
		description:
			'Update a resource (PATCH /authorization/resources/{resource_id}).',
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
	'authorization.roles.permissions.create': {
		riskLevel: 'write',
		description: 'Add a permission to an environment role.',
	},
	'authorization.roles.permissions.replace': {
		riskLevel: 'write',
		description: 'Set permissions for an environment role.',
	},
	'authorization.roles.update': {
		riskLevel: 'write',
		description: 'Update an environment role.',
	},
	'client.token.create': {
		riskLevel: 'write',
		description: 'Generate a Widgets API token.',
	},
	'connect.applications.clientSecrets.create': {
		riskLevel: 'write',
		description: 'Create a new client secret for a Connect Application.',
	},
	'connect.applications.clientSecrets.list': {
		riskLevel: 'read',
		description: 'List Client Secrets for a Connect Application.',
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
	'connections.samlIdpSigningCerts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an IdP signing certificate.',
	},
	'connections.samlIdpSigningCerts.list': {
		riskLevel: 'read',
		description: 'List IdP signing certificates.',
	},
	'connections.samlSpEncryptionCerts.create': {
		riskLevel: 'write',
		description: 'Create an SP encryption certificate.',
	},
	'connections.samlSpEncryptionCerts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an SP encryption certificate.',
	},
	'connections.samlSpEncryptionCerts.list': {
		riskLevel: 'read',
		description: 'List SP encryption certificates.',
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
	'featureFlags.disable.replace': {
		riskLevel: 'write',
		description: 'Disable a feature flag.',
	},
	'featureFlags.enable.replace': {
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
	'invitations.resend.create': {
		riskLevel: 'destructive',
		description: 'Resend an invitation.',
	},
	'invitations.revoke': {
		riskLevel: 'destructive',
		description: 'Revoke an invitation.',
	},
	'jwtTemplate.list': {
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
	'organizationMemberships.deactivate.replace': {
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
		riskLevel: 'destructive',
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
	'organizations.groups.organizationMemberships.create': {
		riskLevel: 'write',
		description: 'Add a member to a Group.',
	},
	'organizations.groups.organizationMemberships.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a member from a Group.',
	},
	'organizations.groups.organizationMemberships.list': {
		riskLevel: 'read',
		description:
			'List Group members (GET /organizations/{organizationId}/groups/{groupId}/organization-memberships).',
	},
	'organizations.groups.organizationMemberships.update': {
		riskLevel: 'write',
		description: 'Update Group members.',
	},
	'organizations.groups.update': {
		riskLevel: 'write',
		description:
			'Update a group (PATCH /organizations/{organizationId}/groups/{groupId}).',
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
		riskLevel: 'write',
		description: 'Create an IT contact.',
	},
	'organizations.itContacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an IT contact.',
	},
	'organizations.itContacts.invite.create': {
		riskLevel: 'destructive',
		description: 'Invite an IT contact.',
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
	'organizations.list': {
		riskLevel: 'read',
		description: 'List Organizations (GET /organizations).',
	},
	'organizations.replace': {
		riskLevel: 'write',
		description: 'Update an Organization.',
	},
	'passwordReset.confirm.create': {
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
		riskLevel: 'write',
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
	'radarChallenges.create': {
		riskLevel: 'destructive',
		description: 'Send a Radar SMS challenge.',
	},
	'radarChallenges.get': {
		riskLevel: 'read',
		description: 'Get Radar Challenge details.',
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
	'sso.logout.authorize.create': {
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
		riskLevel: 'destructive',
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
		riskLevel: 'write',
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
	'users.emailChange.confirm.create': {
		riskLevel: 'write',
		description: 'Confirm email change.',
	},
	'users.emailChange.send': {
		riskLevel: 'destructive',
		description: 'Send email change code.',
	},
	'users.emailVerification.confirm.create': {
		riskLevel: 'write',
		description:
			'Verify email (POST /user_management/users/{id}/email_verification/confirm).',
	},
	'users.emailVerification.send': {
		riskLevel: 'destructive',
		description: 'Send verification email.',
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
	'users.identities.userlandUserIdentitiesControllerGet': {
		riskLevel: 'read',
		description:
			'Get user identities (GET /user_management/users/{id}/identities).',
	},
	'users.identities.userlandUserIdentitiesControllerGetByIdentity': {
		riskLevel: 'read',
		description: 'Get a user by identity.',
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
		riskLevel: 'write',
		description: 'Update a user (PUT /user_management/users/{id}).',
	},
	'vault.v1.keys.dataKey.create': {
		riskLevel: 'write',
		description: 'Create a data key (POST /vault/v1/keys/data-key).',
	},
	'vault.v1.keys.decrypt.create': {
		riskLevel: 'read',
		description: 'Decrypt a data key (POST /vault/v1/keys/decrypt).',
	},
	'vault.v1.keys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a key (DELETE /vault/v1/keys/{id}).',
	},
	'vault.v1.keys.get': {
		riskLevel: 'read',
		description: 'Get a key (GET /vault/v1/keys/{id}).',
	},
	'vault.v1.keys.list': {
		riskLevel: 'read',
		description: 'List keys (GET /vault/v1/keys).',
	},
	'vault.v1.keys.metadata.replace': {
		riskLevel: 'read',
		description: 'Get keys by context (PUT /vault/v1/keys/metadata).',
	},
	'vault.v1.keys.rekey.create': {
		riskLevel: 'destructive',
		description: 'Re-encrypt a data key.',
	},
	'vault.v1.keys.replace': {
		riskLevel: 'destructive',
		description: "Update a key's rotation period.",
	},
	'vault.v1.kv.create': {
		riskLevel: 'write',
		description: 'Create an object (POST /vault/v1/kv).',
	},
	'vault.v1.kv.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an object (DELETE /vault/v1/kv/{id}).',
	},
	'vault.v1.kv.get': {
		riskLevel: 'read',
		description: 'Read an object by ID.',
	},
	'vault.v1.kv.list': {
		riskLevel: 'read',
		description: 'List objects (GET /vault/v1/kv).',
	},
	'vault.v1.kv.metadata.get': {
		riskLevel: 'read',
		description: 'Describe an object (GET /vault/v1/kv/{id}/metadata).',
	},
	'vault.v1.kv.name.get': {
		riskLevel: 'read',
		description: 'Read an object by name.',
	},
	'vault.v1.kv.replace': {
		riskLevel: 'write',
		description: 'Update an object (PUT /vault/v1/kv/{id}).',
	},
	'vault.v1.kv.versions.list': {
		riskLevel: 'read',
		description: 'List object versions.',
	},
	'waitlistEntries.approve.create': {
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
