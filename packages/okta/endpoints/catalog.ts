// Generated with endpoints/operation-types.ts from Okta's OpenAPI spec:
// one entry per operation in okta-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { oktaSchemaEntry } from './openapi-schema';
import { createOktaOperation as op } from './operations';

export const oktaEndpointsNested = {
	agentPools: {
		list: op('agentPools.list'),
		updates: {
			activate: op('agentPools.updates.activate'),
			create: op('agentPools.updates.create'),
			deactivate: op('agentPools.updates.deactivate'),
			delete: op('agentPools.updates.delete'),
			get: op('agentPools.updates.get'),
			list: op('agentPools.updates.list'),
			pause: op('agentPools.updates.pause'),
			resume: op('agentPools.updates.resume'),
			retry: op('agentPools.updates.retry'),
			stop: op('agentPools.updates.stop'),
			update: op('agentPools.updates.update'),
		},
		updatesSettings: {
			get: op('agentPools.updatesSettings.get'),
			update: op('agentPools.updatesSettings.update'),
		},
	},
	apiServiceIntegrations: {
		create: op('apiServiceIntegrations.create'),
		credentialsSecrets: {
			activate: op('apiServiceIntegrations.credentialsSecrets.activate'),
			create: op('apiServiceIntegrations.credentialsSecrets.create'),
			deactivate: op('apiServiceIntegrations.credentialsSecrets.deactivate'),
			delete: op('apiServiceIntegrations.credentialsSecrets.delete'),
			list: op('apiServiceIntegrations.credentialsSecrets.list'),
		},
		delete: op('apiServiceIntegrations.delete'),
		get: op('apiServiceIntegrations.get'),
		list: op('apiServiceIntegrations.list'),
	},
	apiTokens: {
		current: {
			revoke: op('apiTokens.current.revoke'),
		},
		get: op('apiTokens.get'),
		list: op('apiTokens.list'),
		revoke: op('apiTokens.revoke'),
		upsert: op('apiTokens.upsert'),
	},
	applications: {
		activate: op('applications.activate'),
		connectionsDefault: {
			activate: op('applications.connectionsDefault.activate'),
			deactivate: op('applications.connectionsDefault.deactivate'),
			get: op('applications.connectionsDefault.get'),
			update: op('applications.connectionsDefault.update'),
		},
		connectionsDefaultJwks: {
			get: op('applications.connectionsDefaultJwks.get'),
		},
		create: op('applications.create'),
		credentialsCsrs: {
			generate: op('applications.credentialsCsrs.generate'),
			get: op('applications.credentialsCsrs.get'),
			list: op('applications.credentialsCsrs.list'),
			publish: op('applications.credentialsCsrs.publish'),
			revoke: op('applications.credentialsCsrs.revoke'),
		},
		credentialsJwks: {
			activate: op('applications.credentialsJwks.activate'),
			create: op('applications.credentialsJwks.create'),
			deactivate: op('applications.credentialsJwks.deactivate'),
			delete: op('applications.credentialsJwks.delete'),
			get: op('applications.credentialsJwks.get'),
			list: op('applications.credentialsJwks.list'),
		},
		credentialsKeys: {
			clone: op('applications.credentialsKeys.clone'),
			generate: op('applications.credentialsKeys.generate'),
			get: op('applications.credentialsKeys.get'),
			list: op('applications.credentialsKeys.list'),
		},
		credentialsSecrets: {
			activate: op('applications.credentialsSecrets.activate'),
			create: op('applications.credentialsSecrets.create'),
			deactivate: op('applications.credentialsSecrets.deactivate'),
			delete: op('applications.credentialsSecrets.delete'),
			reveal: op('applications.credentialsSecrets.reveal'),
			revealAll: op('applications.credentialsSecrets.revealAll'),
		},
		deactivate: op('applications.deactivate'),
		delete: op('applications.delete'),
		features: {
			get: op('applications.features.get'),
			list: op('applications.features.list'),
			update: op('applications.features.update'),
		},
		federatedClaims: {
			create: op('applications.federatedClaims.create'),
			delete: op('applications.federatedClaims.delete'),
			get: op('applications.federatedClaims.get'),
			list: op('applications.federatedClaims.list'),
			replace: op('applications.federatedClaims.replace'),
		},
		get: op('applications.get'),
		grants: {
			get: op('applications.grants.get'),
			grant: op('applications.grants.grant'),
			list: op('applications.grants.list'),
			revoke: op('applications.grants.revoke'),
		},
		groupPushMappings: {
			create: op('applications.groupPushMappings.create'),
			delete: op('applications.groupPushMappings.delete'),
			get: op('applications.groupPushMappings.get'),
			list: op('applications.groupPushMappings.list'),
			update: op('applications.groupPushMappings.update'),
		},
		groups: {
			assign: op('applications.groups.assign'),
			get: op('applications.groups.get'),
			list: op('applications.groups.list'),
			unassign: op('applications.groups.unassign'),
			update: op('applications.groups.update'),
		},
		interclientAllowedApps: {
			create: op('applications.interclientAllowedApps.create'),
			delete: op('applications.interclientAllowedApps.delete'),
			list: op('applications.interclientAllowedApps.list'),
		},
		interclientTargetApps: {
			list: op('applications.interclientTargetApps.list'),
		},
		list: op('applications.list'),
		logo: {
			upload: op('applications.logo.upload'),
		},
		oauth2Callback: {
			verify: op('applications.oauth2Callback.verify'),
		},
		policies: {
			assign: op('applications.policies.assign'),
		},
		replace: op('applications.replace'),
		ssoSamlMetadata: {
			get: op('applications.ssoSamlMetadata.get'),
		},
		tokens: {
			deleteAll: op('applications.tokens.deleteAll'),
			get: op('applications.tokens.get'),
			list: op('applications.tokens.list'),
			revoke: op('applications.tokens.revoke'),
		},
		users: {
			assign: op('applications.users.assign'),
			get: op('applications.users.get'),
			list: op('applications.users.list'),
			unassign: op('applications.users.unassign'),
			update: op('applications.users.update'),
		},
	},
	authenticatorSettings: {
		get: op('authenticatorSettings.get'),
		replace: op('authenticatorSettings.replace'),
	},
	authenticators: {
		aaguids: {
			create: op('authenticators.aaguids.create'),
			delete: op('authenticators.aaguids.delete'),
			get: op('authenticators.aaguids.get'),
			list: op('authenticators.aaguids.list'),
			replace: op('authenticators.aaguids.replace'),
			update: op('authenticators.aaguids.update'),
		},
		activate: op('authenticators.activate'),
		create: op('authenticators.create'),
		deactivate: op('authenticators.deactivate'),
		get: op('authenticators.get'),
		list: op('authenticators.list'),
		methods: {
			activate: op('authenticators.methods.activate'),
			deactivate: op('authenticators.methods.deactivate'),
			get: op('authenticators.methods.get'),
			list: op('authenticators.methods.list'),
			replace: op('authenticators.methods.replace'),
			verifyRpIdDomain: op('authenticators.methods.verifyRpIdDomain'),
		},
		replace: op('authenticators.replace'),
	},
	authorizationServers: {
		activate: op('authorizationServers.activate'),
		associatedServers: {
			create: op('authorizationServers.associatedServers.create'),
			delete: op('authorizationServers.associatedServers.delete'),
			list: op('authorizationServers.associatedServers.list'),
		},
		claims: {
			create: op('authorizationServers.claims.create'),
			delete: op('authorizationServers.claims.delete'),
			get: op('authorizationServers.claims.get'),
			list: op('authorizationServers.claims.list'),
			replace: op('authorizationServers.claims.replace'),
		},
		clients: {
			list: op('authorizationServers.clients.list'),
		},
		clientsTokens: {
			deleteAll: op('authorizationServers.clientsTokens.deleteAll'),
			get: op('authorizationServers.clientsTokens.get'),
			list: op('authorizationServers.clientsTokens.list'),
			revoke: op('authorizationServers.clientsTokens.revoke'),
		},
		create: op('authorizationServers.create'),
		credentialsKeyRotate: {
			rotate: op('authorizationServers.credentialsKeyRotate.rotate'),
		},
		credentialsKeys: {
			get: op('authorizationServers.credentialsKeys.get'),
			list: op('authorizationServers.credentialsKeys.list'),
		},
		deactivate: op('authorizationServers.deactivate'),
		delete: op('authorizationServers.delete'),
		get: op('authorizationServers.get'),
		list: op('authorizationServers.list'),
		policies: {
			activate: op('authorizationServers.policies.activate'),
			create: op('authorizationServers.policies.create'),
			deactivate: op('authorizationServers.policies.deactivate'),
			delete: op('authorizationServers.policies.delete'),
			get: op('authorizationServers.policies.get'),
			list: op('authorizationServers.policies.list'),
			replace: op('authorizationServers.policies.replace'),
		},
		policiesRules: {
			activate: op('authorizationServers.policiesRules.activate'),
			create: op('authorizationServers.policiesRules.create'),
			deactivate: op('authorizationServers.policiesRules.deactivate'),
			delete: op('authorizationServers.policiesRules.delete'),
			get: op('authorizationServers.policiesRules.get'),
			list: op('authorizationServers.policiesRules.list'),
			replace: op('authorizationServers.policiesRules.replace'),
		},
		replace: op('authorizationServers.replace'),
		resourceservercredentialsKeys: {
			activate: op(
				'authorizationServers.resourceservercredentialsKeys.activate',
			),
			create: op('authorizationServers.resourceservercredentialsKeys.create'),
			deactivate: op(
				'authorizationServers.resourceservercredentialsKeys.deactivate',
			),
			delete: op('authorizationServers.resourceservercredentialsKeys.delete'),
			get: op('authorizationServers.resourceservercredentialsKeys.get'),
			list: op('authorizationServers.resourceservercredentialsKeys.list'),
		},
		scopes: {
			create: op('authorizationServers.scopes.create'),
			delete: op('authorizationServers.scopes.delete'),
			get: op('authorizationServers.scopes.get'),
			list: op('authorizationServers.scopes.list'),
			replace: op('authorizationServers.scopes.replace'),
		},
	},
	behaviors: {
		activate: op('behaviors.activate'),
		create: op('behaviors.create'),
		deactivate: op('behaviors.deactivate'),
		delete: op('behaviors.delete'),
		get: op('behaviors.get'),
		list: op('behaviors.list'),
		replace: op('behaviors.replace'),
	},
	botProtection: {
		configuration: {
			get: op('botProtection.configuration.get'),
			update: op('botProtection.configuration.update'),
		},
	},
	brands: {
		create: op('brands.create'),
		delete: op('brands.delete'),
		domains: {
			list: op('brands.domains.list'),
		},
		get: op('brands.get'),
		list: op('brands.list'),
		pagesError: {
			get: op('brands.pagesError.get'),
		},
		pagesErrorCustomized: {
			delete: op('brands.pagesErrorCustomized.delete'),
			get: op('brands.pagesErrorCustomized.get'),
			replace: op('brands.pagesErrorCustomized.replace'),
		},
		pagesErrorDefault: {
			get: op('brands.pagesErrorDefault.get'),
		},
		pagesErrorPreview: {
			delete: op('brands.pagesErrorPreview.delete'),
			get: op('brands.pagesErrorPreview.get'),
			replace: op('brands.pagesErrorPreview.replace'),
		},
		pagesSignIn: {
			get: op('brands.pagesSignIn.get'),
		},
		pagesSignInCustomized: {
			delete: op('brands.pagesSignInCustomized.delete'),
			get: op('brands.pagesSignInCustomized.get'),
			replace: op('brands.pagesSignInCustomized.replace'),
		},
		pagesSignInDefault: {
			get: op('brands.pagesSignInDefault.get'),
		},
		pagesSignInPreview: {
			delete: op('brands.pagesSignInPreview.delete'),
			get: op('brands.pagesSignInPreview.get'),
			replace: op('brands.pagesSignInPreview.replace'),
		},
		pagesSignInWidgetVersions: {
			list: op('brands.pagesSignInWidgetVersions.list'),
		},
		pagesSignOutCustomized: {
			get: op('brands.pagesSignOutCustomized.get'),
			replace: op('brands.pagesSignOutCustomized.replace'),
		},
		replace: op('brands.replace'),
		templatesEmail: {
			get: op('brands.templatesEmail.get'),
			list: op('brands.templatesEmail.list'),
		},
		templatesEmailCustomizations: {
			create: op('brands.templatesEmailCustomizations.create'),
			delete: op('brands.templatesEmailCustomizations.delete'),
			deleteAll: op('brands.templatesEmailCustomizations.deleteAll'),
			get: op('brands.templatesEmailCustomizations.get'),
			list: op('brands.templatesEmailCustomizations.list'),
			replace: op('brands.templatesEmailCustomizations.replace'),
		},
		templatesEmailCustomizationsPreview: {
			get: op('brands.templatesEmailCustomizationsPreview.get'),
		},
		templatesEmailDefaultContent: {
			get: op('brands.templatesEmailDefaultContent.get'),
		},
		templatesEmailDefaultContentPreview: {
			get: op('brands.templatesEmailDefaultContentPreview.get'),
		},
		templatesEmailSettings: {
			get: op('brands.templatesEmailSettings.get'),
			replace: op('brands.templatesEmailSettings.replace'),
		},
		templatesEmailTest: {
			send: op('brands.templatesEmailTest.send'),
		},
		themes: {
			get: op('brands.themes.get'),
			list: op('brands.themes.list'),
			replace: op('brands.themes.replace'),
		},
		themesBackgroundImage: {
			delete: op('brands.themesBackgroundImage.delete'),
			upload: op('brands.themesBackgroundImage.upload'),
		},
		themesFavicon: {
			delete: op('brands.themesFavicon.delete'),
			upload: op('brands.themesFavicon.upload'),
		},
		themesLogo: {
			delete: op('brands.themesLogo.delete'),
			upload: op('brands.themesLogo.upload'),
		},
		wellKnownUris: {
			get: op('brands.wellKnownUris.get'),
			list: op('brands.wellKnownUris.list'),
		},
		wellKnownUrisCustomized: {
			get: op('brands.wellKnownUrisCustomized.get'),
			replace: op('brands.wellKnownUrisCustomized.replace'),
		},
	},
	captchas: {
		create: op('captchas.create'),
		delete: op('captchas.delete'),
		get: op('captchas.get'),
		list: op('captchas.list'),
		replace: op('captchas.replace'),
		update: op('captchas.update'),
	},
	clients: {
		roles: {
			assign: op('clients.roles.assign'),
			delete: op('clients.roles.delete'),
			get: op('clients.roles.get'),
			list: op('clients.roles.list'),
		},
		rolesTargetsCatalogApps: {
			assign: op('clients.rolesTargetsCatalogApps.assign'),
			assignInstance: op('clients.rolesTargetsCatalogApps.assignInstance'),
			list: op('clients.rolesTargetsCatalogApps.list'),
			remove: op('clients.rolesTargetsCatalogApps.remove'),
			removeInstance: op('clients.rolesTargetsCatalogApps.removeInstance'),
		},
		rolesTargetsGroups: {
			assign: op('clients.rolesTargetsGroups.assign'),
			list: op('clients.rolesTargetsGroups.list'),
			remove: op('clients.rolesTargetsGroups.remove'),
		},
	},
	deviceAssurances: {
		create: op('deviceAssurances.create'),
		delete: op('deviceAssurances.delete'),
		get: op('deviceAssurances.get'),
		list: op('deviceAssurances.list'),
		replace: op('deviceAssurances.replace'),
	},
	deviceIntegrations: {
		activate: op('deviceIntegrations.activate'),
		deactivate: op('deviceIntegrations.deactivate'),
		get: op('deviceIntegrations.get'),
		list: op('deviceIntegrations.list'),
	},
	devicePostureChecks: {
		create: op('devicePostureChecks.create'),
		default: {
			list: op('devicePostureChecks.default.list'),
		},
		delete: op('devicePostureChecks.delete'),
		get: op('devicePostureChecks.get'),
		list: op('devicePostureChecks.list'),
		replace: op('devicePostureChecks.replace'),
	},
	devices: {
		activate: op('devices.activate'),
		deactivate: op('devices.deactivate'),
		delete: op('devices.delete'),
		get: op('devices.get'),
		list: op('devices.list'),
		osAccounts: {
			get: op('devices.osAccounts.get'),
			list: op('devices.osAccounts.list'),
		},
		suspend: op('devices.suspend'),
		unsuspend: op('devices.unsuspend'),
		users: {
			list: op('devices.users.list'),
		},
	},
	directories: {
		groupsModify: {
			update: op('directories.groupsModify.update'),
		},
		groupsQuery: {
			get: op('directories.groupsQuery.get'),
			submit: op('directories.groupsQuery.submit'),
		},
	},
	disasterRecovery: {
		startFailback: op('disasterRecovery.startFailback'),
		startFailover: op('disasterRecovery.startFailover'),
		status: {
			get: op('disasterRecovery.status.get'),
			getByDomain: op('disasterRecovery.status.getByDomain'),
		},
	},
	domains: {
		certificate: {
			upsert: op('domains.certificate.upsert'),
		},
		create: op('domains.create'),
		delete: op('domains.delete'),
		get: op('domains.get'),
		list: op('domains.list'),
		replace: op('domains.replace'),
		verify: op('domains.verify'),
	},
	emailDomains: {
		create: op('emailDomains.create'),
		delete: op('emailDomains.delete'),
		get: op('emailDomains.get'),
		list: op('emailDomains.list'),
		replace: op('emailDomains.replace'),
		verify: op('emailDomains.verify'),
	},
	emailServers: {
		create: op('emailServers.create'),
		delete: op('emailServers.delete'),
		get: op('emailServers.get'),
		list: op('emailServers.list'),
		test: op('emailServers.test'),
		update: op('emailServers.update'),
	},
	eventHooks: {
		activate: op('eventHooks.activate'),
		create: op('eventHooks.create'),
		deactivate: op('eventHooks.deactivate'),
		delete: op('eventHooks.delete'),
		get: op('eventHooks.get'),
		list: op('eventHooks.list'),
		replace: op('eventHooks.replace'),
		verify: op('eventHooks.verify'),
	},
	features: {
		dependencies: {
			list: op('features.dependencies.list'),
		},
		dependents: {
			list: op('features.dependents.list'),
		},
		get: op('features.get'),
		list: op('features.list'),
		update: op('features.update'),
	},
	firstPartyAppSettings: {
		get: op('firstPartyAppSettings.get'),
		replace: op('firstPartyAppSettings.replace'),
	},
	groups: {
		apps: {
			list: op('groups.apps.list'),
		},
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		owners: {
			assign: op('groups.owners.assign'),
			delete: op('groups.owners.delete'),
			list: op('groups.owners.list'),
		},
		replace: op('groups.replace'),
		roles: {
			assign: op('groups.roles.assign'),
			get: op('groups.roles.get'),
			list: op('groups.roles.list'),
			unassign: op('groups.roles.unassign'),
		},
		rolesTargetsCatalogApps: {
			assign: op('groups.rolesTargetsCatalogApps.assign'),
			assignInstance: op('groups.rolesTargetsCatalogApps.assignInstance'),
			list: op('groups.rolesTargetsCatalogApps.list'),
			unassign: op('groups.rolesTargetsCatalogApps.unassign'),
			unassignInstance: op('groups.rolesTargetsCatalogApps.unassignInstance'),
		},
		rolesTargetsGroups: {
			assign: op('groups.rolesTargetsGroups.assign'),
			list: op('groups.rolesTargetsGroups.list'),
			unassign: op('groups.rolesTargetsGroups.unassign'),
		},
		rules: {
			activate: op('groups.rules.activate'),
			create: op('groups.rules.create'),
			deactivate: op('groups.rules.deactivate'),
			delete: op('groups.rules.delete'),
			get: op('groups.rules.get'),
			list: op('groups.rules.list'),
			replace: op('groups.rules.replace'),
		},
		users: {
			assign: op('groups.users.assign'),
			list: op('groups.users.list'),
			unassign: op('groups.users.unassign'),
		},
	},
	hookKeys: {
		create: op('hookKeys.create'),
		delete: op('hookKeys.delete'),
		get: op('hookKeys.get'),
		list: op('hookKeys.list'),
		public: {
			get: op('hookKeys.public.get'),
		},
		replace: op('hookKeys.replace'),
	},
	iam: {
		assigneesUsers: {
			list: op('iam.assigneesUsers.list'),
		},
		governance: {
			optIn: op('iam.governance.optIn'),
			optOut: op('iam.governance.optOut'),
		},
		governanceBundles: {
			create: op('iam.governanceBundles.create'),
			delete: op('iam.governanceBundles.delete'),
			get: op('iam.governanceBundles.get'),
			list: op('iam.governanceBundles.list'),
			replace: op('iam.governanceBundles.replace'),
		},
		governanceBundlesEntitlements: {
			list: op('iam.governanceBundlesEntitlements.list'),
		},
		governanceBundlesEntitlementsValues: {
			list: op('iam.governanceBundlesEntitlementsValues.list'),
		},
		governanceOptIn: {
			get: op('iam.governanceOptIn.get'),
		},
		resourceSets: {
			create: op('iam.resourceSets.create'),
			delete: op('iam.resourceSets.delete'),
			get: op('iam.resourceSets.get'),
			list: op('iam.resourceSets.list'),
			replace: op('iam.resourceSets.replace'),
		},
		resourceSetsBindings: {
			create: op('iam.resourceSetsBindings.create'),
			delete: op('iam.resourceSetsBindings.delete'),
			get: op('iam.resourceSetsBindings.get'),
			list: op('iam.resourceSetsBindings.list'),
		},
		resourceSetsBindingsMembers: {
			create: op('iam.resourceSetsBindingsMembers.create'),
			get: op('iam.resourceSetsBindingsMembers.get'),
			list: op('iam.resourceSetsBindingsMembers.list'),
			unassign: op('iam.resourceSetsBindingsMembers.unassign'),
		},
		resourceSetsResources: {
			addMany: op('iam.resourceSetsResources.addMany'),
			create: op('iam.resourceSetsResources.create'),
			delete: op('iam.resourceSetsResources.delete'),
			get: op('iam.resourceSetsResources.get'),
			list: op('iam.resourceSetsResources.list'),
			replace: op('iam.resourceSetsResources.replace'),
		},
		roles: {
			create: op('iam.roles.create'),
			delete: op('iam.roles.delete'),
			get: op('iam.roles.get'),
			list: op('iam.roles.list'),
			replace: op('iam.roles.replace'),
		},
		rolesPermissions: {
			create: op('iam.rolesPermissions.create'),
			delete: op('iam.rolesPermissions.delete'),
			get: op('iam.rolesPermissions.get'),
			list: op('iam.rolesPermissions.list'),
			replace: op('iam.rolesPermissions.replace'),
		},
	},
	identityProviders: {
		activate: op('identityProviders.activate'),
		create: op('identityProviders.create'),
		credentialsCsrs: {
			generate: op('identityProviders.credentialsCsrs.generate'),
			get: op('identityProviders.credentialsCsrs.get'),
			list: op('identityProviders.credentialsCsrs.list'),
			publish: op('identityProviders.credentialsCsrs.publish'),
			revoke: op('identityProviders.credentialsCsrs.revoke'),
		},
		credentialsKeys: {
			clone: op('identityProviders.credentialsKeys.clone'),
			create: op('identityProviders.credentialsKeys.create'),
			delete: op('identityProviders.credentialsKeys.delete'),
			generate: op('identityProviders.credentialsKeys.generate'),
			get: op('identityProviders.credentialsKeys.get'),
			list: op('identityProviders.credentialsKeys.list'),
			replace: op('identityProviders.credentialsKeys.replace'),
		},
		credentialsKeysActive: {
			list: op('identityProviders.credentialsKeysActive.list'),
		},
		deactivate: op('identityProviders.deactivate'),
		delete: op('identityProviders.delete'),
		get: op('identityProviders.get'),
		list: op('identityProviders.list'),
		orgCredentialKeys: {
			get: op('identityProviders.orgCredentialKeys.get'),
			list: op('identityProviders.orgCredentialKeys.list'),
		},
		replace: op('identityProviders.replace'),
		users: {
			get: op('identityProviders.users.get'),
			link: op('identityProviders.users.link'),
			list: op('identityProviders.users.list'),
			unlink: op('identityProviders.users.unlink'),
		},
		usersCredentialsTokens: {
			revealAll: op('identityProviders.usersCredentialsTokens.revealAll'),
		},
	},
	identitySources: {
		groups: {
			create: op('identitySources.groups.create'),
			delete: op('identitySources.groups.delete'),
			get: op('identitySources.groups.get'),
			update: op('identitySources.groups.update'),
		},
		groupsMembership: {
			create: op('identitySources.groupsMembership.create'),
			delete: op('identitySources.groupsMembership.delete'),
			get: op('identitySources.groupsMembership.get'),
		},
		sessions: {
			create: op('identitySources.sessions.create'),
			get: op('identitySources.sessions.get'),
			startImport: op('identitySources.sessions.startImport'),
		},
		sessionsBulkDelete: {
			upload: op('identitySources.sessionsBulkDelete.upload'),
		},
		sessionsBulkGroupMembershipsDelete: {
			upload: op('identitySources.sessionsBulkGroupMembershipsDelete.upload'),
		},
		sessionsBulkGroupMembershipsUpsert: {
			upload: op('identitySources.sessionsBulkGroupMembershipsUpsert.upload'),
		},
		sessionsBulkGroupsDelete: {
			upload: op('identitySources.sessionsBulkGroupsDelete.upload'),
		},
		sessionsBulkGroupsUpsert: {
			upload: op('identitySources.sessionsBulkGroupsUpsert.upload'),
		},
		sessionsBulkUpsert: {
			upload: op('identitySources.sessionsBulkUpsert.upload'),
		},
		users: {
			create: op('identitySources.users.create'),
			delete: op('identitySources.users.delete'),
			get: op('identitySources.users.get'),
			replace: op('identitySources.users.replace'),
			update: op('identitySources.users.update'),
		},
	},
	inlineHooks: {
		activate: op('inlineHooks.activate'),
		create: op('inlineHooks.create'),
		deactivate: op('inlineHooks.deactivate'),
		delete: op('inlineHooks.delete'),
		execute: op('inlineHooks.execute'),
		get: op('inlineHooks.get'),
		list: op('inlineHooks.list'),
		replace: op('inlineHooks.replace'),
		update: op('inlineHooks.update'),
	},
	logStreams: {
		activate: op('logStreams.activate'),
		create: op('logStreams.create'),
		deactivate: op('logStreams.deactivate'),
		delete: op('logStreams.delete'),
		get: op('logStreams.get'),
		list: op('logStreams.list'),
		replace: op('logStreams.replace'),
	},
	mappings: {
		get: op('mappings.get'),
		list: op('mappings.list'),
		update: op('mappings.update'),
	},
	meta: {
		schemasAppsDefault: {
			get: op('meta.schemasAppsDefault.get'),
			update: op('meta.schemasAppsDefault.update'),
		},
		schemasGroupDefault: {
			get: op('meta.schemasGroupDefault.get'),
			update: op('meta.schemasGroupDefault.update'),
		},
		schemasLogStream: {
			get: op('meta.schemasLogStream.get'),
			list: op('meta.schemasLogStream.list'),
		},
		schemasUser: {
			get: op('meta.schemasUser.get'),
			update: op('meta.schemasUser.update'),
		},
		schemasUserLinkedObjects: {
			create: op('meta.schemasUserLinkedObjects.create'),
			delete: op('meta.schemasUserLinkedObjects.delete'),
			get: op('meta.schemasUserLinkedObjects.get'),
			list: op('meta.schemasUserLinkedObjects.list'),
		},
		typesUser: {
			create: op('meta.typesUser.create'),
			delete: op('meta.typesUser.delete'),
			get: op('meta.typesUser.get'),
			list: op('meta.typesUser.list'),
			replace: op('meta.typesUser.replace'),
			update: op('meta.typesUser.update'),
		},
		uischemas: {
			create: op('meta.uischemas.create'),
			delete: op('meta.uischemas.delete'),
			get: op('meta.uischemas.get'),
			list: op('meta.uischemas.list'),
			replace: op('meta.uischemas.replace'),
		},
	},
	networkZones: {
		activate: op('networkZones.activate'),
		create: op('networkZones.create'),
		deactivate: op('networkZones.deactivate'),
		delete: op('networkZones.delete'),
		get: op('networkZones.get'),
		list: op('networkZones.list'),
		replace: op('networkZones.replace'),
	},
	oktaServiceAccounts: {
		create: op('oktaServiceAccounts.create'),
		delete: op('oktaServiceAccounts.delete'),
		get: op('oktaServiceAccounts.get'),
		list: op('oktaServiceAccounts.list'),
		update: op('oktaServiceAccounts.update'),
	},
	org: {
		captcha: {
			delete: op('org.captcha.delete'),
			get: op('org.captcha.get'),
			replace: op('org.captcha.replace'),
		},
		contacts: {
			get: op('org.contacts.get'),
			list: op('org.contacts.list'),
			replace: op('org.contacts.replace'),
		},
		emailBouncesRemoveList: {
			createMany: op('org.emailBouncesRemoveList.createMany'),
		},
		factorsYubikeyTokenTokens: {
			get: op('org.factorsYubikeyTokenTokens.get'),
			list: op('org.factorsYubikeyTokenTokens.list'),
			upload: op('org.factorsYubikeyTokenTokens.upload'),
		},
		get: op('org.get'),
		orgSettingsThirdPartyAdminSetting: {
			get: op('org.orgSettingsThirdPartyAdminSetting.get'),
			update: op('org.orgSettingsThirdPartyAdminSetting.update'),
		},
		preferences: {
			get: op('org.preferences.get'),
		},
		preferencesHideEndUserFooter: {
			set: op('org.preferencesHideEndUserFooter.set'),
		},
		preferencesShowEndUserFooter: {
			set: op('org.preferencesShowEndUserFooter.set'),
		},
		privacyAerial: {
			get: op('org.privacyAerial.get'),
			grant: op('org.privacyAerial.grant'),
			revoke: op('org.privacyAerial.revoke'),
		},
		privacyOktaCommunication: {
			get: op('org.privacyOktaCommunication.get'),
			optIn: op('org.privacyOktaCommunication.optIn'),
			optOut: op('org.privacyOktaCommunication.optOut'),
		},
		privacyOktaSupport: {
			get: op('org.privacyOktaSupport.get'),
		},
		privacyOktaSupportCases: {
			list: op('org.privacyOktaSupportCases.list'),
			update: op('org.privacyOktaSupportCases.update'),
		},
		replace: op('org.replace'),
		settingsAutoAssignAdminAppSetting: {
			get: op('org.settingsAutoAssignAdminAppSetting.get'),
			update: op('org.settingsAutoAssignAdminAppSetting.update'),
		},
		settingsClientPrivilegesSetting: {
			assign: op('org.settingsClientPrivilegesSetting.assign'),
			get: op('org.settingsClientPrivilegesSetting.get'),
		},
		update: op('org.update'),
	},
	orgs: {
		create: op('orgs.create'),
	},
	policies: {
		activate: op('policies.activate'),
		clone: op('policies.clone'),
		create: op('policies.create'),
		deactivate: op('policies.deactivate'),
		delete: op('policies.delete'),
		get: op('policies.get'),
		list: op('policies.list'),
		mappings: {
			delete: op('policies.mappings.delete'),
			get: op('policies.mappings.get'),
			list: op('policies.mappings.list'),
			map: op('policies.mappings.map'),
		},
		replace: op('policies.replace'),
		rules: {
			activate: op('policies.rules.activate'),
			create: op('policies.rules.create'),
			deactivate: op('policies.rules.deactivate'),
			delete: op('policies.rules.delete'),
			get: op('policies.rules.get'),
			list: op('policies.rules.list'),
			replace: op('policies.rules.replace'),
		},
		simulate: {
			create: op('policies.simulate.create'),
		},
	},
	principalRateLimits: {
		create: op('principalRateLimits.create'),
		get: op('principalRateLimits.get'),
		list: op('principalRateLimits.list'),
		replace: op('principalRateLimits.replace'),
	},
	pushProviders: {
		create: op('pushProviders.create'),
		delete: op('pushProviders.delete'),
		get: op('pushProviders.get'),
		list: op('pushProviders.list'),
		replace: op('pushProviders.replace'),
	},
	rateLimitSettings: {
		adminNotifications: {
			get: op('rateLimitSettings.adminNotifications.get'),
			replace: op('rateLimitSettings.adminNotifications.replace'),
		},
		perClient: {
			get: op('rateLimitSettings.perClient.get'),
			replace: op('rateLimitSettings.perClient.replace'),
		},
		warningThreshold: {
			get: op('rateLimitSettings.warningThreshold.get'),
			replace: op('rateLimitSettings.warningThreshold.replace'),
		},
	},
	realmAssignments: {
		activate: op('realmAssignments.activate'),
		create: op('realmAssignments.create'),
		deactivate: op('realmAssignments.deactivate'),
		delete: op('realmAssignments.delete'),
		get: op('realmAssignments.get'),
		list: op('realmAssignments.list'),
		operations: {
			execute: op('realmAssignments.operations.execute'),
			list: op('realmAssignments.operations.list'),
		},
		replace: op('realmAssignments.replace'),
	},
	realms: {
		create: op('realms.create'),
		delete: op('realms.delete'),
		get: op('realms.get'),
		list: op('realms.list'),
		replace: op('realms.replace'),
	},
	roles: {
		subscriptions: {
			get: op('roles.subscriptions.get'),
			list: op('roles.subscriptions.list'),
			subscribe: op('roles.subscriptions.subscribe'),
			unsubscribe: op('roles.subscriptions.unsubscribe'),
		},
	},
	securityEvents: {
		publish: op('securityEvents.publish'),
	},
	securityEventsProviders: {
		activate: op('securityEventsProviders.activate'),
		create: op('securityEventsProviders.create'),
		deactivate: op('securityEventsProviders.deactivate'),
		delete: op('securityEventsProviders.delete'),
		get: op('securityEventsProviders.get'),
		list: op('securityEventsProviders.list'),
		replace: op('securityEventsProviders.replace'),
	},
	serviceAccounts: {
		create: op('serviceAccounts.create'),
		delete: op('serviceAccounts.delete'),
		get: op('serviceAccounts.get'),
		list: op('serviceAccounts.list'),
		update: op('serviceAccounts.update'),
	},
	sessions: {
		get: op('sessions.get'),
		refresh: op('sessions.refresh'),
		revoke: op('sessions.revoke'),
	},
	ssf: {
		stream: {
			create: op('ssf.stream.create'),
			delete: op('ssf.stream.delete'),
			list: op('ssf.stream.list'),
			replace: op('ssf.stream.replace'),
			update: op('ssf.stream.update'),
		},
		streamStatus: {
			get: op('ssf.streamStatus.get'),
		},
		streamVerification: {
			verify: op('ssf.streamVerification.verify'),
		},
	},
	systemLog: {
		list: op('systemLog.list'),
	},
	telephonyProviders: {
		activate: op('telephonyProviders.activate'),
		create: op('telephonyProviders.create'),
		deactivate: op('telephonyProviders.deactivate'),
		delete: op('telephonyProviders.delete'),
		get: op('telephonyProviders.get'),
		list: op('telephonyProviders.list'),
		setAsPrimary: op('telephonyProviders.setAsPrimary'),
		test: {
			send: op('telephonyProviders.test.send'),
		},
		update: op('telephonyProviders.update'),
	},
	templates: {
		sms: {
			create: op('templates.sms.create'),
			delete: op('templates.sms.delete'),
			get: op('templates.sms.get'),
			list: op('templates.sms.list'),
			replace: op('templates.sms.replace'),
			update: op('templates.sms.update'),
		},
	},
	threats: {
		configuration: {
			get: op('threats.configuration.get'),
			update: op('threats.configuration.update'),
		},
	},
	trustedOrigins: {
		activate: op('trustedOrigins.activate'),
		create: op('trustedOrigins.create'),
		deactivate: op('trustedOrigins.deactivate'),
		delete: op('trustedOrigins.delete'),
		get: op('trustedOrigins.get'),
		list: op('trustedOrigins.list'),
		replace: op('trustedOrigins.replace'),
	},
	userLockoutSettings: {
		get: op('userLockoutSettings.get'),
		replace: op('userLockoutSettings.replace'),
	},
	users: {
		activate: op('users.activate'),
		appLinks: {
			list: op('users.appLinks.list'),
		},
		authenticatorEnrollments: {
			delete: op('users.authenticatorEnrollments.delete'),
			get: op('users.authenticatorEnrollments.get'),
			list: op('users.authenticatorEnrollments.list'),
		},
		authenticatorEnrollmentsPhone: {
			create: op('users.authenticatorEnrollmentsPhone.create'),
		},
		authenticatorEnrollmentsTac: {
			create: op('users.authenticatorEnrollmentsTac.create'),
		},
		blocks: {
			list: op('users.blocks.list'),
		},
		classification: {
			get: op('users.classification.get'),
			replace: op('users.classification.replace'),
		},
		clients: {
			list: op('users.clients.list'),
		},
		clientsGrants: {
			deleteAll: op('users.clientsGrants.deleteAll'),
			list: op('users.clientsGrants.list'),
		},
		clientsTokens: {
			deleteAll: op('users.clientsTokens.deleteAll'),
			get: op('users.clientsTokens.get'),
			list: op('users.clientsTokens.list'),
			revoke: op('users.clientsTokens.revoke'),
		},
		create: op('users.create'),
		credentials: {
			changePassword: op('users.credentials.changePassword'),
			changeRecoveryQuestion: op('users.credentials.changeRecoveryQuestion'),
		},
		credentialsForgotPassword: {
			recover: op('users.credentialsForgotPassword.recover'),
		},
		credentialsForgotPasswordRecoveryQuestion: {
			recover: op('users.credentialsForgotPasswordRecoveryQuestion.recover'),
		},
		deactivate: op('users.deactivate'),
		delete: op('users.delete'),
		devices: {
			list: op('users.devices.list'),
		},
		expirePassword: op('users.expirePassword'),
		expirePasswordWithTempPassword: op('users.expirePasswordWithTempPassword'),
		factors: {
			activate: op('users.factors.activate'),
			enroll: op('users.factors.enroll'),
			get: op('users.factors.get'),
			list: op('users.factors.list'),
			resend: op('users.factors.resend'),
			unenroll: op('users.factors.unenroll'),
			verify: op('users.factors.verify'),
		},
		factorsCatalog: {
			list: op('users.factorsCatalog.list'),
		},
		factorsQuestions: {
			list: op('users.factorsQuestions.list'),
		},
		factorsTransactions: {
			get: op('users.factorsTransactions.get'),
		},
		get: op('users.get'),
		grants: {
			deleteAll: op('users.grants.deleteAll'),
			get: op('users.grants.get'),
			list: op('users.grants.list'),
			revoke: op('users.grants.revoke'),
		},
		groups: {
			list: op('users.groups.list'),
		},
		idps: {
			list: op('users.idps.list'),
		},
		linkedObjects: {
			assign: op('users.linkedObjects.assign'),
			delete: op('users.linkedObjects.delete'),
			list: op('users.linkedObjects.list'),
		},
		list: op('users.list'),
		reactivate: op('users.reactivate'),
		replace: op('users.replace'),
		resetFactors: op('users.resetFactors'),
		resetPassword: op('users.resetPassword'),
		risk: {
			get: op('users.risk.get'),
			upsert: op('users.risk.upsert'),
		},
		roleGovernanceGrants: {
			get: op('users.roleGovernanceGrants.get'),
			list: op('users.roleGovernanceGrants.list'),
		},
		roles: {
			assign: op('users.roles.assign'),
			get: op('users.roles.get'),
			list: op('users.roles.list'),
			unassign: op('users.roles.unassign'),
		},
		rolesGovernanceResources: {
			get: op('users.rolesGovernanceResources.get'),
		},
		rolesTargets: {
			get: op('users.rolesTargets.get'),
		},
		rolesTargetsCatalogApps: {
			assign: op('users.rolesTargetsCatalogApps.assign'),
			assignAll: op('users.rolesTargetsCatalogApps.assignAll'),
			assignInstance: op('users.rolesTargetsCatalogApps.assignInstance'),
			list: op('users.rolesTargetsCatalogApps.list'),
			unassign: op('users.rolesTargetsCatalogApps.unassign'),
			unassignInstance: op('users.rolesTargetsCatalogApps.unassignInstance'),
		},
		rolesTargetsGroups: {
			assign: op('users.rolesTargetsGroups.assign'),
			list: op('users.rolesTargetsGroups.list'),
			unassign: op('users.rolesTargetsGroups.unassign'),
		},
		sessions: {
			deleteAll: op('users.sessions.deleteAll'),
		},
		subscriptions: {
			get: op('users.subscriptions.get'),
			list: op('users.subscriptions.list'),
			subscribe: op('users.subscriptions.subscribe'),
			unsubscribe: op('users.subscriptions.unsubscribe'),
		},
		suspend: op('users.suspend'),
		unlock: op('users.unlock'),
		unsuspend: op('users.unsuspend'),
		update: op('users.update'),
	},
	webauthnPreregistrations: {
		activate: op('webauthnPreregistrations.activate'),
		delete: op('webauthnPreregistrations.delete'),
		enroll: op('webauthnPreregistrations.enroll'),
		list: op('webauthnPreregistrations.list'),
		markError: op('webauthnPreregistrations.markError'),
		sendPin: op('webauthnPreregistrations.sendPin'),
		startFulfillment: op('webauthnPreregistrations.startFulfillment'),
	},
	wellKnown: {
		appAuthenticatorConfiguration: {
			get: op('wellKnown.appAuthenticatorConfiguration.get'),
		},
		appleAppSiteAssociation: {
			get: op('wellKnown.appleAppSiteAssociation.get'),
		},
		assetlinksJson: {
			get: op('wellKnown.assetlinksJson.get'),
		},
		oktaOrganization: {
			get: op('wellKnown.oktaOrganization.get'),
		},
		ssfConfiguration: {
			get: op('wellKnown.ssfConfiguration.get'),
		},
		webauthn: {
			get: op('wellKnown.webauthn.get'),
		},
	},
} as const;

export const oktaEndpointSchemas = {
	'agentPools.list': oktaSchemaEntry('agentPools.list'),
	'agentPools.updates.activate': oktaSchemaEntry('agentPools.updates.activate'),
	'agentPools.updates.create': oktaSchemaEntry('agentPools.updates.create'),
	'agentPools.updates.deactivate': oktaSchemaEntry(
		'agentPools.updates.deactivate',
	),
	'agentPools.updates.delete': oktaSchemaEntry('agentPools.updates.delete'),
	'agentPools.updates.get': oktaSchemaEntry('agentPools.updates.get'),
	'agentPools.updates.list': oktaSchemaEntry('agentPools.updates.list'),
	'agentPools.updates.pause': oktaSchemaEntry('agentPools.updates.pause'),
	'agentPools.updates.resume': oktaSchemaEntry('agentPools.updates.resume'),
	'agentPools.updates.retry': oktaSchemaEntry('agentPools.updates.retry'),
	'agentPools.updates.stop': oktaSchemaEntry('agentPools.updates.stop'),
	'agentPools.updates.update': oktaSchemaEntry('agentPools.updates.update'),
	'agentPools.updatesSettings.get': oktaSchemaEntry(
		'agentPools.updatesSettings.get',
	),
	'agentPools.updatesSettings.update': oktaSchemaEntry(
		'agentPools.updatesSettings.update',
	),
	'apiServiceIntegrations.create': oktaSchemaEntry(
		'apiServiceIntegrations.create',
	),
	'apiServiceIntegrations.credentialsSecrets.activate': oktaSchemaEntry(
		'apiServiceIntegrations.credentialsSecrets.activate',
	),
	'apiServiceIntegrations.credentialsSecrets.create': oktaSchemaEntry(
		'apiServiceIntegrations.credentialsSecrets.create',
	),
	'apiServiceIntegrations.credentialsSecrets.deactivate': oktaSchemaEntry(
		'apiServiceIntegrations.credentialsSecrets.deactivate',
	),
	'apiServiceIntegrations.credentialsSecrets.delete': oktaSchemaEntry(
		'apiServiceIntegrations.credentialsSecrets.delete',
	),
	'apiServiceIntegrations.credentialsSecrets.list': oktaSchemaEntry(
		'apiServiceIntegrations.credentialsSecrets.list',
	),
	'apiServiceIntegrations.delete': oktaSchemaEntry(
		'apiServiceIntegrations.delete',
	),
	'apiServiceIntegrations.get': oktaSchemaEntry('apiServiceIntegrations.get'),
	'apiServiceIntegrations.list': oktaSchemaEntry('apiServiceIntegrations.list'),
	'apiTokens.current.revoke': oktaSchemaEntry('apiTokens.current.revoke'),
	'apiTokens.get': oktaSchemaEntry('apiTokens.get'),
	'apiTokens.list': oktaSchemaEntry('apiTokens.list'),
	'apiTokens.revoke': oktaSchemaEntry('apiTokens.revoke'),
	'apiTokens.upsert': oktaSchemaEntry('apiTokens.upsert'),
	'applications.activate': oktaSchemaEntry('applications.activate'),
	'applications.connectionsDefault.activate': oktaSchemaEntry(
		'applications.connectionsDefault.activate',
	),
	'applications.connectionsDefault.deactivate': oktaSchemaEntry(
		'applications.connectionsDefault.deactivate',
	),
	'applications.connectionsDefault.get': oktaSchemaEntry(
		'applications.connectionsDefault.get',
	),
	'applications.connectionsDefault.update': oktaSchemaEntry(
		'applications.connectionsDefault.update',
	),
	'applications.connectionsDefaultJwks.get': oktaSchemaEntry(
		'applications.connectionsDefaultJwks.get',
	),
	'applications.create': oktaSchemaEntry('applications.create'),
	'applications.credentialsCsrs.generate': oktaSchemaEntry(
		'applications.credentialsCsrs.generate',
	),
	'applications.credentialsCsrs.get': oktaSchemaEntry(
		'applications.credentialsCsrs.get',
	),
	'applications.credentialsCsrs.list': oktaSchemaEntry(
		'applications.credentialsCsrs.list',
	),
	'applications.credentialsCsrs.publish': oktaSchemaEntry(
		'applications.credentialsCsrs.publish',
	),
	'applications.credentialsCsrs.revoke': oktaSchemaEntry(
		'applications.credentialsCsrs.revoke',
	),
	'applications.credentialsJwks.activate': oktaSchemaEntry(
		'applications.credentialsJwks.activate',
	),
	'applications.credentialsJwks.create': oktaSchemaEntry(
		'applications.credentialsJwks.create',
	),
	'applications.credentialsJwks.deactivate': oktaSchemaEntry(
		'applications.credentialsJwks.deactivate',
	),
	'applications.credentialsJwks.delete': oktaSchemaEntry(
		'applications.credentialsJwks.delete',
	),
	'applications.credentialsJwks.get': oktaSchemaEntry(
		'applications.credentialsJwks.get',
	),
	'applications.credentialsJwks.list': oktaSchemaEntry(
		'applications.credentialsJwks.list',
	),
	'applications.credentialsKeys.clone': oktaSchemaEntry(
		'applications.credentialsKeys.clone',
	),
	'applications.credentialsKeys.generate': oktaSchemaEntry(
		'applications.credentialsKeys.generate',
	),
	'applications.credentialsKeys.get': oktaSchemaEntry(
		'applications.credentialsKeys.get',
	),
	'applications.credentialsKeys.list': oktaSchemaEntry(
		'applications.credentialsKeys.list',
	),
	'applications.credentialsSecrets.activate': oktaSchemaEntry(
		'applications.credentialsSecrets.activate',
	),
	'applications.credentialsSecrets.create': oktaSchemaEntry(
		'applications.credentialsSecrets.create',
	),
	'applications.credentialsSecrets.deactivate': oktaSchemaEntry(
		'applications.credentialsSecrets.deactivate',
	),
	'applications.credentialsSecrets.delete': oktaSchemaEntry(
		'applications.credentialsSecrets.delete',
	),
	'applications.credentialsSecrets.reveal': oktaSchemaEntry(
		'applications.credentialsSecrets.reveal',
	),
	'applications.credentialsSecrets.revealAll': oktaSchemaEntry(
		'applications.credentialsSecrets.revealAll',
	),
	'applications.deactivate': oktaSchemaEntry('applications.deactivate'),
	'applications.delete': oktaSchemaEntry('applications.delete'),
	'applications.features.get': oktaSchemaEntry('applications.features.get'),
	'applications.features.list': oktaSchemaEntry('applications.features.list'),
	'applications.features.update': oktaSchemaEntry(
		'applications.features.update',
	),
	'applications.federatedClaims.create': oktaSchemaEntry(
		'applications.federatedClaims.create',
	),
	'applications.federatedClaims.delete': oktaSchemaEntry(
		'applications.federatedClaims.delete',
	),
	'applications.federatedClaims.get': oktaSchemaEntry(
		'applications.federatedClaims.get',
	),
	'applications.federatedClaims.list': oktaSchemaEntry(
		'applications.federatedClaims.list',
	),
	'applications.federatedClaims.replace': oktaSchemaEntry(
		'applications.federatedClaims.replace',
	),
	'applications.get': oktaSchemaEntry('applications.get'),
	'applications.grants.get': oktaSchemaEntry('applications.grants.get'),
	'applications.grants.grant': oktaSchemaEntry('applications.grants.grant'),
	'applications.grants.list': oktaSchemaEntry('applications.grants.list'),
	'applications.grants.revoke': oktaSchemaEntry('applications.grants.revoke'),
	'applications.groupPushMappings.create': oktaSchemaEntry(
		'applications.groupPushMappings.create',
	),
	'applications.groupPushMappings.delete': oktaSchemaEntry(
		'applications.groupPushMappings.delete',
	),
	'applications.groupPushMappings.get': oktaSchemaEntry(
		'applications.groupPushMappings.get',
	),
	'applications.groupPushMappings.list': oktaSchemaEntry(
		'applications.groupPushMappings.list',
	),
	'applications.groupPushMappings.update': oktaSchemaEntry(
		'applications.groupPushMappings.update',
	),
	'applications.groups.assign': oktaSchemaEntry('applications.groups.assign'),
	'applications.groups.get': oktaSchemaEntry('applications.groups.get'),
	'applications.groups.list': oktaSchemaEntry('applications.groups.list'),
	'applications.groups.unassign': oktaSchemaEntry(
		'applications.groups.unassign',
	),
	'applications.groups.update': oktaSchemaEntry('applications.groups.update'),
	'applications.interclientAllowedApps.create': oktaSchemaEntry(
		'applications.interclientAllowedApps.create',
	),
	'applications.interclientAllowedApps.delete': oktaSchemaEntry(
		'applications.interclientAllowedApps.delete',
	),
	'applications.interclientAllowedApps.list': oktaSchemaEntry(
		'applications.interclientAllowedApps.list',
	),
	'applications.interclientTargetApps.list': oktaSchemaEntry(
		'applications.interclientTargetApps.list',
	),
	'applications.list': oktaSchemaEntry('applications.list'),
	'applications.logo.upload': oktaSchemaEntry('applications.logo.upload'),
	'applications.oauth2Callback.verify': oktaSchemaEntry(
		'applications.oauth2Callback.verify',
	),
	'applications.policies.assign': oktaSchemaEntry(
		'applications.policies.assign',
	),
	'applications.replace': oktaSchemaEntry('applications.replace'),
	'applications.ssoSamlMetadata.get': oktaSchemaEntry(
		'applications.ssoSamlMetadata.get',
	),
	'applications.tokens.deleteAll': oktaSchemaEntry(
		'applications.tokens.deleteAll',
	),
	'applications.tokens.get': oktaSchemaEntry('applications.tokens.get'),
	'applications.tokens.list': oktaSchemaEntry('applications.tokens.list'),
	'applications.tokens.revoke': oktaSchemaEntry('applications.tokens.revoke'),
	'applications.users.assign': oktaSchemaEntry('applications.users.assign'),
	'applications.users.get': oktaSchemaEntry('applications.users.get'),
	'applications.users.list': oktaSchemaEntry('applications.users.list'),
	'applications.users.unassign': oktaSchemaEntry('applications.users.unassign'),
	'applications.users.update': oktaSchemaEntry('applications.users.update'),
	'authenticatorSettings.get': oktaSchemaEntry('authenticatorSettings.get'),
	'authenticatorSettings.replace': oktaSchemaEntry(
		'authenticatorSettings.replace',
	),
	'authenticators.aaguids.create': oktaSchemaEntry(
		'authenticators.aaguids.create',
	),
	'authenticators.aaguids.delete': oktaSchemaEntry(
		'authenticators.aaguids.delete',
	),
	'authenticators.aaguids.get': oktaSchemaEntry('authenticators.aaguids.get'),
	'authenticators.aaguids.list': oktaSchemaEntry('authenticators.aaguids.list'),
	'authenticators.aaguids.replace': oktaSchemaEntry(
		'authenticators.aaguids.replace',
	),
	'authenticators.aaguids.update': oktaSchemaEntry(
		'authenticators.aaguids.update',
	),
	'authenticators.activate': oktaSchemaEntry('authenticators.activate'),
	'authenticators.create': oktaSchemaEntry('authenticators.create'),
	'authenticators.deactivate': oktaSchemaEntry('authenticators.deactivate'),
	'authenticators.get': oktaSchemaEntry('authenticators.get'),
	'authenticators.list': oktaSchemaEntry('authenticators.list'),
	'authenticators.methods.activate': oktaSchemaEntry(
		'authenticators.methods.activate',
	),
	'authenticators.methods.deactivate': oktaSchemaEntry(
		'authenticators.methods.deactivate',
	),
	'authenticators.methods.get': oktaSchemaEntry('authenticators.methods.get'),
	'authenticators.methods.list': oktaSchemaEntry('authenticators.methods.list'),
	'authenticators.methods.replace': oktaSchemaEntry(
		'authenticators.methods.replace',
	),
	'authenticators.methods.verifyRpIdDomain': oktaSchemaEntry(
		'authenticators.methods.verifyRpIdDomain',
	),
	'authenticators.replace': oktaSchemaEntry('authenticators.replace'),
	'authorizationServers.activate': oktaSchemaEntry(
		'authorizationServers.activate',
	),
	'authorizationServers.associatedServers.create': oktaSchemaEntry(
		'authorizationServers.associatedServers.create',
	),
	'authorizationServers.associatedServers.delete': oktaSchemaEntry(
		'authorizationServers.associatedServers.delete',
	),
	'authorizationServers.associatedServers.list': oktaSchemaEntry(
		'authorizationServers.associatedServers.list',
	),
	'authorizationServers.claims.create': oktaSchemaEntry(
		'authorizationServers.claims.create',
	),
	'authorizationServers.claims.delete': oktaSchemaEntry(
		'authorizationServers.claims.delete',
	),
	'authorizationServers.claims.get': oktaSchemaEntry(
		'authorizationServers.claims.get',
	),
	'authorizationServers.claims.list': oktaSchemaEntry(
		'authorizationServers.claims.list',
	),
	'authorizationServers.claims.replace': oktaSchemaEntry(
		'authorizationServers.claims.replace',
	),
	'authorizationServers.clients.list': oktaSchemaEntry(
		'authorizationServers.clients.list',
	),
	'authorizationServers.clientsTokens.deleteAll': oktaSchemaEntry(
		'authorizationServers.clientsTokens.deleteAll',
	),
	'authorizationServers.clientsTokens.get': oktaSchemaEntry(
		'authorizationServers.clientsTokens.get',
	),
	'authorizationServers.clientsTokens.list': oktaSchemaEntry(
		'authorizationServers.clientsTokens.list',
	),
	'authorizationServers.clientsTokens.revoke': oktaSchemaEntry(
		'authorizationServers.clientsTokens.revoke',
	),
	'authorizationServers.create': oktaSchemaEntry('authorizationServers.create'),
	'authorizationServers.credentialsKeyRotate.rotate': oktaSchemaEntry(
		'authorizationServers.credentialsKeyRotate.rotate',
	),
	'authorizationServers.credentialsKeys.get': oktaSchemaEntry(
		'authorizationServers.credentialsKeys.get',
	),
	'authorizationServers.credentialsKeys.list': oktaSchemaEntry(
		'authorizationServers.credentialsKeys.list',
	),
	'authorizationServers.deactivate': oktaSchemaEntry(
		'authorizationServers.deactivate',
	),
	'authorizationServers.delete': oktaSchemaEntry('authorizationServers.delete'),
	'authorizationServers.get': oktaSchemaEntry('authorizationServers.get'),
	'authorizationServers.list': oktaSchemaEntry('authorizationServers.list'),
	'authorizationServers.policies.activate': oktaSchemaEntry(
		'authorizationServers.policies.activate',
	),
	'authorizationServers.policies.create': oktaSchemaEntry(
		'authorizationServers.policies.create',
	),
	'authorizationServers.policies.deactivate': oktaSchemaEntry(
		'authorizationServers.policies.deactivate',
	),
	'authorizationServers.policies.delete': oktaSchemaEntry(
		'authorizationServers.policies.delete',
	),
	'authorizationServers.policies.get': oktaSchemaEntry(
		'authorizationServers.policies.get',
	),
	'authorizationServers.policies.list': oktaSchemaEntry(
		'authorizationServers.policies.list',
	),
	'authorizationServers.policies.replace': oktaSchemaEntry(
		'authorizationServers.policies.replace',
	),
	'authorizationServers.policiesRules.activate': oktaSchemaEntry(
		'authorizationServers.policiesRules.activate',
	),
	'authorizationServers.policiesRules.create': oktaSchemaEntry(
		'authorizationServers.policiesRules.create',
	),
	'authorizationServers.policiesRules.deactivate': oktaSchemaEntry(
		'authorizationServers.policiesRules.deactivate',
	),
	'authorizationServers.policiesRules.delete': oktaSchemaEntry(
		'authorizationServers.policiesRules.delete',
	),
	'authorizationServers.policiesRules.get': oktaSchemaEntry(
		'authorizationServers.policiesRules.get',
	),
	'authorizationServers.policiesRules.list': oktaSchemaEntry(
		'authorizationServers.policiesRules.list',
	),
	'authorizationServers.policiesRules.replace': oktaSchemaEntry(
		'authorizationServers.policiesRules.replace',
	),
	'authorizationServers.replace': oktaSchemaEntry(
		'authorizationServers.replace',
	),
	'authorizationServers.resourceservercredentialsKeys.activate':
		oktaSchemaEntry(
			'authorizationServers.resourceservercredentialsKeys.activate',
		),
	'authorizationServers.resourceservercredentialsKeys.create': oktaSchemaEntry(
		'authorizationServers.resourceservercredentialsKeys.create',
	),
	'authorizationServers.resourceservercredentialsKeys.deactivate':
		oktaSchemaEntry(
			'authorizationServers.resourceservercredentialsKeys.deactivate',
		),
	'authorizationServers.resourceservercredentialsKeys.delete': oktaSchemaEntry(
		'authorizationServers.resourceservercredentialsKeys.delete',
	),
	'authorizationServers.resourceservercredentialsKeys.get': oktaSchemaEntry(
		'authorizationServers.resourceservercredentialsKeys.get',
	),
	'authorizationServers.resourceservercredentialsKeys.list': oktaSchemaEntry(
		'authorizationServers.resourceservercredentialsKeys.list',
	),
	'authorizationServers.scopes.create': oktaSchemaEntry(
		'authorizationServers.scopes.create',
	),
	'authorizationServers.scopes.delete': oktaSchemaEntry(
		'authorizationServers.scopes.delete',
	),
	'authorizationServers.scopes.get': oktaSchemaEntry(
		'authorizationServers.scopes.get',
	),
	'authorizationServers.scopes.list': oktaSchemaEntry(
		'authorizationServers.scopes.list',
	),
	'authorizationServers.scopes.replace': oktaSchemaEntry(
		'authorizationServers.scopes.replace',
	),
	'behaviors.activate': oktaSchemaEntry('behaviors.activate'),
	'behaviors.create': oktaSchemaEntry('behaviors.create'),
	'behaviors.deactivate': oktaSchemaEntry('behaviors.deactivate'),
	'behaviors.delete': oktaSchemaEntry('behaviors.delete'),
	'behaviors.get': oktaSchemaEntry('behaviors.get'),
	'behaviors.list': oktaSchemaEntry('behaviors.list'),
	'behaviors.replace': oktaSchemaEntry('behaviors.replace'),
	'botProtection.configuration.get': oktaSchemaEntry(
		'botProtection.configuration.get',
	),
	'botProtection.configuration.update': oktaSchemaEntry(
		'botProtection.configuration.update',
	),
	'brands.create': oktaSchemaEntry('brands.create'),
	'brands.delete': oktaSchemaEntry('brands.delete'),
	'brands.domains.list': oktaSchemaEntry('brands.domains.list'),
	'brands.get': oktaSchemaEntry('brands.get'),
	'brands.list': oktaSchemaEntry('brands.list'),
	'brands.pagesError.get': oktaSchemaEntry('brands.pagesError.get'),
	'brands.pagesErrorCustomized.delete': oktaSchemaEntry(
		'brands.pagesErrorCustomized.delete',
	),
	'brands.pagesErrorCustomized.get': oktaSchemaEntry(
		'brands.pagesErrorCustomized.get',
	),
	'brands.pagesErrorCustomized.replace': oktaSchemaEntry(
		'brands.pagesErrorCustomized.replace',
	),
	'brands.pagesErrorDefault.get': oktaSchemaEntry(
		'brands.pagesErrorDefault.get',
	),
	'brands.pagesErrorPreview.delete': oktaSchemaEntry(
		'brands.pagesErrorPreview.delete',
	),
	'brands.pagesErrorPreview.get': oktaSchemaEntry(
		'brands.pagesErrorPreview.get',
	),
	'brands.pagesErrorPreview.replace': oktaSchemaEntry(
		'brands.pagesErrorPreview.replace',
	),
	'brands.pagesSignIn.get': oktaSchemaEntry('brands.pagesSignIn.get'),
	'brands.pagesSignInCustomized.delete': oktaSchemaEntry(
		'brands.pagesSignInCustomized.delete',
	),
	'brands.pagesSignInCustomized.get': oktaSchemaEntry(
		'brands.pagesSignInCustomized.get',
	),
	'brands.pagesSignInCustomized.replace': oktaSchemaEntry(
		'brands.pagesSignInCustomized.replace',
	),
	'brands.pagesSignInDefault.get': oktaSchemaEntry(
		'brands.pagesSignInDefault.get',
	),
	'brands.pagesSignInPreview.delete': oktaSchemaEntry(
		'brands.pagesSignInPreview.delete',
	),
	'brands.pagesSignInPreview.get': oktaSchemaEntry(
		'brands.pagesSignInPreview.get',
	),
	'brands.pagesSignInPreview.replace': oktaSchemaEntry(
		'brands.pagesSignInPreview.replace',
	),
	'brands.pagesSignInWidgetVersions.list': oktaSchemaEntry(
		'brands.pagesSignInWidgetVersions.list',
	),
	'brands.pagesSignOutCustomized.get': oktaSchemaEntry(
		'brands.pagesSignOutCustomized.get',
	),
	'brands.pagesSignOutCustomized.replace': oktaSchemaEntry(
		'brands.pagesSignOutCustomized.replace',
	),
	'brands.replace': oktaSchemaEntry('brands.replace'),
	'brands.templatesEmail.get': oktaSchemaEntry('brands.templatesEmail.get'),
	'brands.templatesEmail.list': oktaSchemaEntry('brands.templatesEmail.list'),
	'brands.templatesEmailCustomizations.create': oktaSchemaEntry(
		'brands.templatesEmailCustomizations.create',
	),
	'brands.templatesEmailCustomizations.delete': oktaSchemaEntry(
		'brands.templatesEmailCustomizations.delete',
	),
	'brands.templatesEmailCustomizations.deleteAll': oktaSchemaEntry(
		'brands.templatesEmailCustomizations.deleteAll',
	),
	'brands.templatesEmailCustomizations.get': oktaSchemaEntry(
		'brands.templatesEmailCustomizations.get',
	),
	'brands.templatesEmailCustomizations.list': oktaSchemaEntry(
		'brands.templatesEmailCustomizations.list',
	),
	'brands.templatesEmailCustomizations.replace': oktaSchemaEntry(
		'brands.templatesEmailCustomizations.replace',
	),
	'brands.templatesEmailCustomizationsPreview.get': oktaSchemaEntry(
		'brands.templatesEmailCustomizationsPreview.get',
	),
	'brands.templatesEmailDefaultContent.get': oktaSchemaEntry(
		'brands.templatesEmailDefaultContent.get',
	),
	'brands.templatesEmailDefaultContentPreview.get': oktaSchemaEntry(
		'brands.templatesEmailDefaultContentPreview.get',
	),
	'brands.templatesEmailSettings.get': oktaSchemaEntry(
		'brands.templatesEmailSettings.get',
	),
	'brands.templatesEmailSettings.replace': oktaSchemaEntry(
		'brands.templatesEmailSettings.replace',
	),
	'brands.templatesEmailTest.send': oktaSchemaEntry(
		'brands.templatesEmailTest.send',
	),
	'brands.themes.get': oktaSchemaEntry('brands.themes.get'),
	'brands.themes.list': oktaSchemaEntry('brands.themes.list'),
	'brands.themes.replace': oktaSchemaEntry('brands.themes.replace'),
	'brands.themesBackgroundImage.delete': oktaSchemaEntry(
		'brands.themesBackgroundImage.delete',
	),
	'brands.themesBackgroundImage.upload': oktaSchemaEntry(
		'brands.themesBackgroundImage.upload',
	),
	'brands.themesFavicon.delete': oktaSchemaEntry('brands.themesFavicon.delete'),
	'brands.themesFavicon.upload': oktaSchemaEntry('brands.themesFavicon.upload'),
	'brands.themesLogo.delete': oktaSchemaEntry('brands.themesLogo.delete'),
	'brands.themesLogo.upload': oktaSchemaEntry('brands.themesLogo.upload'),
	'brands.wellKnownUris.get': oktaSchemaEntry('brands.wellKnownUris.get'),
	'brands.wellKnownUris.list': oktaSchemaEntry('brands.wellKnownUris.list'),
	'brands.wellKnownUrisCustomized.get': oktaSchemaEntry(
		'brands.wellKnownUrisCustomized.get',
	),
	'brands.wellKnownUrisCustomized.replace': oktaSchemaEntry(
		'brands.wellKnownUrisCustomized.replace',
	),
	'captchas.create': oktaSchemaEntry('captchas.create'),
	'captchas.delete': oktaSchemaEntry('captchas.delete'),
	'captchas.get': oktaSchemaEntry('captchas.get'),
	'captchas.list': oktaSchemaEntry('captchas.list'),
	'captchas.replace': oktaSchemaEntry('captchas.replace'),
	'captchas.update': oktaSchemaEntry('captchas.update'),
	'clients.roles.assign': oktaSchemaEntry('clients.roles.assign'),
	'clients.roles.delete': oktaSchemaEntry('clients.roles.delete'),
	'clients.roles.get': oktaSchemaEntry('clients.roles.get'),
	'clients.roles.list': oktaSchemaEntry('clients.roles.list'),
	'clients.rolesTargetsCatalogApps.assign': oktaSchemaEntry(
		'clients.rolesTargetsCatalogApps.assign',
	),
	'clients.rolesTargetsCatalogApps.assignInstance': oktaSchemaEntry(
		'clients.rolesTargetsCatalogApps.assignInstance',
	),
	'clients.rolesTargetsCatalogApps.list': oktaSchemaEntry(
		'clients.rolesTargetsCatalogApps.list',
	),
	'clients.rolesTargetsCatalogApps.remove': oktaSchemaEntry(
		'clients.rolesTargetsCatalogApps.remove',
	),
	'clients.rolesTargetsCatalogApps.removeInstance': oktaSchemaEntry(
		'clients.rolesTargetsCatalogApps.removeInstance',
	),
	'clients.rolesTargetsGroups.assign': oktaSchemaEntry(
		'clients.rolesTargetsGroups.assign',
	),
	'clients.rolesTargetsGroups.list': oktaSchemaEntry(
		'clients.rolesTargetsGroups.list',
	),
	'clients.rolesTargetsGroups.remove': oktaSchemaEntry(
		'clients.rolesTargetsGroups.remove',
	),
	'deviceAssurances.create': oktaSchemaEntry('deviceAssurances.create'),
	'deviceAssurances.delete': oktaSchemaEntry('deviceAssurances.delete'),
	'deviceAssurances.get': oktaSchemaEntry('deviceAssurances.get'),
	'deviceAssurances.list': oktaSchemaEntry('deviceAssurances.list'),
	'deviceAssurances.replace': oktaSchemaEntry('deviceAssurances.replace'),
	'deviceIntegrations.activate': oktaSchemaEntry('deviceIntegrations.activate'),
	'deviceIntegrations.deactivate': oktaSchemaEntry(
		'deviceIntegrations.deactivate',
	),
	'deviceIntegrations.get': oktaSchemaEntry('deviceIntegrations.get'),
	'deviceIntegrations.list': oktaSchemaEntry('deviceIntegrations.list'),
	'devicePostureChecks.create': oktaSchemaEntry('devicePostureChecks.create'),
	'devicePostureChecks.default.list': oktaSchemaEntry(
		'devicePostureChecks.default.list',
	),
	'devicePostureChecks.delete': oktaSchemaEntry('devicePostureChecks.delete'),
	'devicePostureChecks.get': oktaSchemaEntry('devicePostureChecks.get'),
	'devicePostureChecks.list': oktaSchemaEntry('devicePostureChecks.list'),
	'devicePostureChecks.replace': oktaSchemaEntry('devicePostureChecks.replace'),
	'devices.activate': oktaSchemaEntry('devices.activate'),
	'devices.deactivate': oktaSchemaEntry('devices.deactivate'),
	'devices.delete': oktaSchemaEntry('devices.delete'),
	'devices.get': oktaSchemaEntry('devices.get'),
	'devices.list': oktaSchemaEntry('devices.list'),
	'devices.osAccounts.get': oktaSchemaEntry('devices.osAccounts.get'),
	'devices.osAccounts.list': oktaSchemaEntry('devices.osAccounts.list'),
	'devices.suspend': oktaSchemaEntry('devices.suspend'),
	'devices.unsuspend': oktaSchemaEntry('devices.unsuspend'),
	'devices.users.list': oktaSchemaEntry('devices.users.list'),
	'directories.groupsModify.update': oktaSchemaEntry(
		'directories.groupsModify.update',
	),
	'directories.groupsQuery.get': oktaSchemaEntry('directories.groupsQuery.get'),
	'directories.groupsQuery.submit': oktaSchemaEntry(
		'directories.groupsQuery.submit',
	),
	'disasterRecovery.startFailback': oktaSchemaEntry(
		'disasterRecovery.startFailback',
	),
	'disasterRecovery.startFailover': oktaSchemaEntry(
		'disasterRecovery.startFailover',
	),
	'disasterRecovery.status.get': oktaSchemaEntry('disasterRecovery.status.get'),
	'disasterRecovery.status.getByDomain': oktaSchemaEntry(
		'disasterRecovery.status.getByDomain',
	),
	'domains.certificate.upsert': oktaSchemaEntry('domains.certificate.upsert'),
	'domains.create': oktaSchemaEntry('domains.create'),
	'domains.delete': oktaSchemaEntry('domains.delete'),
	'domains.get': oktaSchemaEntry('domains.get'),
	'domains.list': oktaSchemaEntry('domains.list'),
	'domains.replace': oktaSchemaEntry('domains.replace'),
	'domains.verify': oktaSchemaEntry('domains.verify'),
	'emailDomains.create': oktaSchemaEntry('emailDomains.create'),
	'emailDomains.delete': oktaSchemaEntry('emailDomains.delete'),
	'emailDomains.get': oktaSchemaEntry('emailDomains.get'),
	'emailDomains.list': oktaSchemaEntry('emailDomains.list'),
	'emailDomains.replace': oktaSchemaEntry('emailDomains.replace'),
	'emailDomains.verify': oktaSchemaEntry('emailDomains.verify'),
	'emailServers.create': oktaSchemaEntry('emailServers.create'),
	'emailServers.delete': oktaSchemaEntry('emailServers.delete'),
	'emailServers.get': oktaSchemaEntry('emailServers.get'),
	'emailServers.list': oktaSchemaEntry('emailServers.list'),
	'emailServers.test': oktaSchemaEntry('emailServers.test'),
	'emailServers.update': oktaSchemaEntry('emailServers.update'),
	'eventHooks.activate': oktaSchemaEntry('eventHooks.activate'),
	'eventHooks.create': oktaSchemaEntry('eventHooks.create'),
	'eventHooks.deactivate': oktaSchemaEntry('eventHooks.deactivate'),
	'eventHooks.delete': oktaSchemaEntry('eventHooks.delete'),
	'eventHooks.get': oktaSchemaEntry('eventHooks.get'),
	'eventHooks.list': oktaSchemaEntry('eventHooks.list'),
	'eventHooks.replace': oktaSchemaEntry('eventHooks.replace'),
	'eventHooks.verify': oktaSchemaEntry('eventHooks.verify'),
	'features.dependencies.list': oktaSchemaEntry('features.dependencies.list'),
	'features.dependents.list': oktaSchemaEntry('features.dependents.list'),
	'features.get': oktaSchemaEntry('features.get'),
	'features.list': oktaSchemaEntry('features.list'),
	'features.update': oktaSchemaEntry('features.update'),
	'firstPartyAppSettings.get': oktaSchemaEntry('firstPartyAppSettings.get'),
	'firstPartyAppSettings.replace': oktaSchemaEntry(
		'firstPartyAppSettings.replace',
	),
	'groups.apps.list': oktaSchemaEntry('groups.apps.list'),
	'groups.create': oktaSchemaEntry('groups.create'),
	'groups.delete': oktaSchemaEntry('groups.delete'),
	'groups.get': oktaSchemaEntry('groups.get'),
	'groups.list': oktaSchemaEntry('groups.list'),
	'groups.owners.assign': oktaSchemaEntry('groups.owners.assign'),
	'groups.owners.delete': oktaSchemaEntry('groups.owners.delete'),
	'groups.owners.list': oktaSchemaEntry('groups.owners.list'),
	'groups.replace': oktaSchemaEntry('groups.replace'),
	'groups.roles.assign': oktaSchemaEntry('groups.roles.assign'),
	'groups.roles.get': oktaSchemaEntry('groups.roles.get'),
	'groups.roles.list': oktaSchemaEntry('groups.roles.list'),
	'groups.roles.unassign': oktaSchemaEntry('groups.roles.unassign'),
	'groups.rolesTargetsCatalogApps.assign': oktaSchemaEntry(
		'groups.rolesTargetsCatalogApps.assign',
	),
	'groups.rolesTargetsCatalogApps.assignInstance': oktaSchemaEntry(
		'groups.rolesTargetsCatalogApps.assignInstance',
	),
	'groups.rolesTargetsCatalogApps.list': oktaSchemaEntry(
		'groups.rolesTargetsCatalogApps.list',
	),
	'groups.rolesTargetsCatalogApps.unassign': oktaSchemaEntry(
		'groups.rolesTargetsCatalogApps.unassign',
	),
	'groups.rolesTargetsCatalogApps.unassignInstance': oktaSchemaEntry(
		'groups.rolesTargetsCatalogApps.unassignInstance',
	),
	'groups.rolesTargetsGroups.assign': oktaSchemaEntry(
		'groups.rolesTargetsGroups.assign',
	),
	'groups.rolesTargetsGroups.list': oktaSchemaEntry(
		'groups.rolesTargetsGroups.list',
	),
	'groups.rolesTargetsGroups.unassign': oktaSchemaEntry(
		'groups.rolesTargetsGroups.unassign',
	),
	'groups.rules.activate': oktaSchemaEntry('groups.rules.activate'),
	'groups.rules.create': oktaSchemaEntry('groups.rules.create'),
	'groups.rules.deactivate': oktaSchemaEntry('groups.rules.deactivate'),
	'groups.rules.delete': oktaSchemaEntry('groups.rules.delete'),
	'groups.rules.get': oktaSchemaEntry('groups.rules.get'),
	'groups.rules.list': oktaSchemaEntry('groups.rules.list'),
	'groups.rules.replace': oktaSchemaEntry('groups.rules.replace'),
	'groups.users.assign': oktaSchemaEntry('groups.users.assign'),
	'groups.users.list': oktaSchemaEntry('groups.users.list'),
	'groups.users.unassign': oktaSchemaEntry('groups.users.unassign'),
	'hookKeys.create': oktaSchemaEntry('hookKeys.create'),
	'hookKeys.delete': oktaSchemaEntry('hookKeys.delete'),
	'hookKeys.get': oktaSchemaEntry('hookKeys.get'),
	'hookKeys.list': oktaSchemaEntry('hookKeys.list'),
	'hookKeys.public.get': oktaSchemaEntry('hookKeys.public.get'),
	'hookKeys.replace': oktaSchemaEntry('hookKeys.replace'),
	'iam.assigneesUsers.list': oktaSchemaEntry('iam.assigneesUsers.list'),
	'iam.governance.optIn': oktaSchemaEntry('iam.governance.optIn'),
	'iam.governance.optOut': oktaSchemaEntry('iam.governance.optOut'),
	'iam.governanceBundles.create': oktaSchemaEntry(
		'iam.governanceBundles.create',
	),
	'iam.governanceBundles.delete': oktaSchemaEntry(
		'iam.governanceBundles.delete',
	),
	'iam.governanceBundles.get': oktaSchemaEntry('iam.governanceBundles.get'),
	'iam.governanceBundles.list': oktaSchemaEntry('iam.governanceBundles.list'),
	'iam.governanceBundles.replace': oktaSchemaEntry(
		'iam.governanceBundles.replace',
	),
	'iam.governanceBundlesEntitlements.list': oktaSchemaEntry(
		'iam.governanceBundlesEntitlements.list',
	),
	'iam.governanceBundlesEntitlementsValues.list': oktaSchemaEntry(
		'iam.governanceBundlesEntitlementsValues.list',
	),
	'iam.governanceOptIn.get': oktaSchemaEntry('iam.governanceOptIn.get'),
	'iam.resourceSets.create': oktaSchemaEntry('iam.resourceSets.create'),
	'iam.resourceSets.delete': oktaSchemaEntry('iam.resourceSets.delete'),
	'iam.resourceSets.get': oktaSchemaEntry('iam.resourceSets.get'),
	'iam.resourceSets.list': oktaSchemaEntry('iam.resourceSets.list'),
	'iam.resourceSets.replace': oktaSchemaEntry('iam.resourceSets.replace'),
	'iam.resourceSetsBindings.create': oktaSchemaEntry(
		'iam.resourceSetsBindings.create',
	),
	'iam.resourceSetsBindings.delete': oktaSchemaEntry(
		'iam.resourceSetsBindings.delete',
	),
	'iam.resourceSetsBindings.get': oktaSchemaEntry(
		'iam.resourceSetsBindings.get',
	),
	'iam.resourceSetsBindings.list': oktaSchemaEntry(
		'iam.resourceSetsBindings.list',
	),
	'iam.resourceSetsBindingsMembers.create': oktaSchemaEntry(
		'iam.resourceSetsBindingsMembers.create',
	),
	'iam.resourceSetsBindingsMembers.get': oktaSchemaEntry(
		'iam.resourceSetsBindingsMembers.get',
	),
	'iam.resourceSetsBindingsMembers.list': oktaSchemaEntry(
		'iam.resourceSetsBindingsMembers.list',
	),
	'iam.resourceSetsBindingsMembers.unassign': oktaSchemaEntry(
		'iam.resourceSetsBindingsMembers.unassign',
	),
	'iam.resourceSetsResources.addMany': oktaSchemaEntry(
		'iam.resourceSetsResources.addMany',
	),
	'iam.resourceSetsResources.create': oktaSchemaEntry(
		'iam.resourceSetsResources.create',
	),
	'iam.resourceSetsResources.delete': oktaSchemaEntry(
		'iam.resourceSetsResources.delete',
	),
	'iam.resourceSetsResources.get': oktaSchemaEntry(
		'iam.resourceSetsResources.get',
	),
	'iam.resourceSetsResources.list': oktaSchemaEntry(
		'iam.resourceSetsResources.list',
	),
	'iam.resourceSetsResources.replace': oktaSchemaEntry(
		'iam.resourceSetsResources.replace',
	),
	'iam.roles.create': oktaSchemaEntry('iam.roles.create'),
	'iam.roles.delete': oktaSchemaEntry('iam.roles.delete'),
	'iam.roles.get': oktaSchemaEntry('iam.roles.get'),
	'iam.roles.list': oktaSchemaEntry('iam.roles.list'),
	'iam.roles.replace': oktaSchemaEntry('iam.roles.replace'),
	'iam.rolesPermissions.create': oktaSchemaEntry('iam.rolesPermissions.create'),
	'iam.rolesPermissions.delete': oktaSchemaEntry('iam.rolesPermissions.delete'),
	'iam.rolesPermissions.get': oktaSchemaEntry('iam.rolesPermissions.get'),
	'iam.rolesPermissions.list': oktaSchemaEntry('iam.rolesPermissions.list'),
	'iam.rolesPermissions.replace': oktaSchemaEntry(
		'iam.rolesPermissions.replace',
	),
	'identityProviders.activate': oktaSchemaEntry('identityProviders.activate'),
	'identityProviders.create': oktaSchemaEntry('identityProviders.create'),
	'identityProviders.credentialsCsrs.generate': oktaSchemaEntry(
		'identityProviders.credentialsCsrs.generate',
	),
	'identityProviders.credentialsCsrs.get': oktaSchemaEntry(
		'identityProviders.credentialsCsrs.get',
	),
	'identityProviders.credentialsCsrs.list': oktaSchemaEntry(
		'identityProviders.credentialsCsrs.list',
	),
	'identityProviders.credentialsCsrs.publish': oktaSchemaEntry(
		'identityProviders.credentialsCsrs.publish',
	),
	'identityProviders.credentialsCsrs.revoke': oktaSchemaEntry(
		'identityProviders.credentialsCsrs.revoke',
	),
	'identityProviders.credentialsKeys.clone': oktaSchemaEntry(
		'identityProviders.credentialsKeys.clone',
	),
	'identityProviders.credentialsKeys.create': oktaSchemaEntry(
		'identityProviders.credentialsKeys.create',
	),
	'identityProviders.credentialsKeys.delete': oktaSchemaEntry(
		'identityProviders.credentialsKeys.delete',
	),
	'identityProviders.credentialsKeys.generate': oktaSchemaEntry(
		'identityProviders.credentialsKeys.generate',
	),
	'identityProviders.credentialsKeys.get': oktaSchemaEntry(
		'identityProviders.credentialsKeys.get',
	),
	'identityProviders.credentialsKeys.list': oktaSchemaEntry(
		'identityProviders.credentialsKeys.list',
	),
	'identityProviders.credentialsKeys.replace': oktaSchemaEntry(
		'identityProviders.credentialsKeys.replace',
	),
	'identityProviders.credentialsKeysActive.list': oktaSchemaEntry(
		'identityProviders.credentialsKeysActive.list',
	),
	'identityProviders.deactivate': oktaSchemaEntry(
		'identityProviders.deactivate',
	),
	'identityProviders.delete': oktaSchemaEntry('identityProviders.delete'),
	'identityProviders.get': oktaSchemaEntry('identityProviders.get'),
	'identityProviders.list': oktaSchemaEntry('identityProviders.list'),
	'identityProviders.orgCredentialKeys.get': oktaSchemaEntry(
		'identityProviders.orgCredentialKeys.get',
	),
	'identityProviders.orgCredentialKeys.list': oktaSchemaEntry(
		'identityProviders.orgCredentialKeys.list',
	),
	'identityProviders.replace': oktaSchemaEntry('identityProviders.replace'),
	'identityProviders.users.get': oktaSchemaEntry('identityProviders.users.get'),
	'identityProviders.users.link': oktaSchemaEntry(
		'identityProviders.users.link',
	),
	'identityProviders.users.list': oktaSchemaEntry(
		'identityProviders.users.list',
	),
	'identityProviders.users.unlink': oktaSchemaEntry(
		'identityProviders.users.unlink',
	),
	'identityProviders.usersCredentialsTokens.revealAll': oktaSchemaEntry(
		'identityProviders.usersCredentialsTokens.revealAll',
	),
	'identitySources.groups.create': oktaSchemaEntry(
		'identitySources.groups.create',
	),
	'identitySources.groups.delete': oktaSchemaEntry(
		'identitySources.groups.delete',
	),
	'identitySources.groups.get': oktaSchemaEntry('identitySources.groups.get'),
	'identitySources.groups.update': oktaSchemaEntry(
		'identitySources.groups.update',
	),
	'identitySources.groupsMembership.create': oktaSchemaEntry(
		'identitySources.groupsMembership.create',
	),
	'identitySources.groupsMembership.delete': oktaSchemaEntry(
		'identitySources.groupsMembership.delete',
	),
	'identitySources.groupsMembership.get': oktaSchemaEntry(
		'identitySources.groupsMembership.get',
	),
	'identitySources.sessions.create': oktaSchemaEntry(
		'identitySources.sessions.create',
	),
	'identitySources.sessions.get': oktaSchemaEntry(
		'identitySources.sessions.get',
	),
	'identitySources.sessions.startImport': oktaSchemaEntry(
		'identitySources.sessions.startImport',
	),
	'identitySources.sessionsBulkDelete.upload': oktaSchemaEntry(
		'identitySources.sessionsBulkDelete.upload',
	),
	'identitySources.sessionsBulkGroupMembershipsDelete.upload': oktaSchemaEntry(
		'identitySources.sessionsBulkGroupMembershipsDelete.upload',
	),
	'identitySources.sessionsBulkGroupMembershipsUpsert.upload': oktaSchemaEntry(
		'identitySources.sessionsBulkGroupMembershipsUpsert.upload',
	),
	'identitySources.sessionsBulkGroupsDelete.upload': oktaSchemaEntry(
		'identitySources.sessionsBulkGroupsDelete.upload',
	),
	'identitySources.sessionsBulkGroupsUpsert.upload': oktaSchemaEntry(
		'identitySources.sessionsBulkGroupsUpsert.upload',
	),
	'identitySources.sessionsBulkUpsert.upload': oktaSchemaEntry(
		'identitySources.sessionsBulkUpsert.upload',
	),
	'identitySources.users.create': oktaSchemaEntry(
		'identitySources.users.create',
	),
	'identitySources.users.delete': oktaSchemaEntry(
		'identitySources.users.delete',
	),
	'identitySources.users.get': oktaSchemaEntry('identitySources.users.get'),
	'identitySources.users.replace': oktaSchemaEntry(
		'identitySources.users.replace',
	),
	'identitySources.users.update': oktaSchemaEntry(
		'identitySources.users.update',
	),
	'inlineHooks.activate': oktaSchemaEntry('inlineHooks.activate'),
	'inlineHooks.create': oktaSchemaEntry('inlineHooks.create'),
	'inlineHooks.deactivate': oktaSchemaEntry('inlineHooks.deactivate'),
	'inlineHooks.delete': oktaSchemaEntry('inlineHooks.delete'),
	'inlineHooks.execute': oktaSchemaEntry('inlineHooks.execute'),
	'inlineHooks.get': oktaSchemaEntry('inlineHooks.get'),
	'inlineHooks.list': oktaSchemaEntry('inlineHooks.list'),
	'inlineHooks.replace': oktaSchemaEntry('inlineHooks.replace'),
	'inlineHooks.update': oktaSchemaEntry('inlineHooks.update'),
	'logStreams.activate': oktaSchemaEntry('logStreams.activate'),
	'logStreams.create': oktaSchemaEntry('logStreams.create'),
	'logStreams.deactivate': oktaSchemaEntry('logStreams.deactivate'),
	'logStreams.delete': oktaSchemaEntry('logStreams.delete'),
	'logStreams.get': oktaSchemaEntry('logStreams.get'),
	'logStreams.list': oktaSchemaEntry('logStreams.list'),
	'logStreams.replace': oktaSchemaEntry('logStreams.replace'),
	'mappings.get': oktaSchemaEntry('mappings.get'),
	'mappings.list': oktaSchemaEntry('mappings.list'),
	'mappings.update': oktaSchemaEntry('mappings.update'),
	'meta.schemasAppsDefault.get': oktaSchemaEntry('meta.schemasAppsDefault.get'),
	'meta.schemasAppsDefault.update': oktaSchemaEntry(
		'meta.schemasAppsDefault.update',
	),
	'meta.schemasGroupDefault.get': oktaSchemaEntry(
		'meta.schemasGroupDefault.get',
	),
	'meta.schemasGroupDefault.update': oktaSchemaEntry(
		'meta.schemasGroupDefault.update',
	),
	'meta.schemasLogStream.get': oktaSchemaEntry('meta.schemasLogStream.get'),
	'meta.schemasLogStream.list': oktaSchemaEntry('meta.schemasLogStream.list'),
	'meta.schemasUser.get': oktaSchemaEntry('meta.schemasUser.get'),
	'meta.schemasUser.update': oktaSchemaEntry('meta.schemasUser.update'),
	'meta.schemasUserLinkedObjects.create': oktaSchemaEntry(
		'meta.schemasUserLinkedObjects.create',
	),
	'meta.schemasUserLinkedObjects.delete': oktaSchemaEntry(
		'meta.schemasUserLinkedObjects.delete',
	),
	'meta.schemasUserLinkedObjects.get': oktaSchemaEntry(
		'meta.schemasUserLinkedObjects.get',
	),
	'meta.schemasUserLinkedObjects.list': oktaSchemaEntry(
		'meta.schemasUserLinkedObjects.list',
	),
	'meta.typesUser.create': oktaSchemaEntry('meta.typesUser.create'),
	'meta.typesUser.delete': oktaSchemaEntry('meta.typesUser.delete'),
	'meta.typesUser.get': oktaSchemaEntry('meta.typesUser.get'),
	'meta.typesUser.list': oktaSchemaEntry('meta.typesUser.list'),
	'meta.typesUser.replace': oktaSchemaEntry('meta.typesUser.replace'),
	'meta.typesUser.update': oktaSchemaEntry('meta.typesUser.update'),
	'meta.uischemas.create': oktaSchemaEntry('meta.uischemas.create'),
	'meta.uischemas.delete': oktaSchemaEntry('meta.uischemas.delete'),
	'meta.uischemas.get': oktaSchemaEntry('meta.uischemas.get'),
	'meta.uischemas.list': oktaSchemaEntry('meta.uischemas.list'),
	'meta.uischemas.replace': oktaSchemaEntry('meta.uischemas.replace'),
	'networkZones.activate': oktaSchemaEntry('networkZones.activate'),
	'networkZones.create': oktaSchemaEntry('networkZones.create'),
	'networkZones.deactivate': oktaSchemaEntry('networkZones.deactivate'),
	'networkZones.delete': oktaSchemaEntry('networkZones.delete'),
	'networkZones.get': oktaSchemaEntry('networkZones.get'),
	'networkZones.list': oktaSchemaEntry('networkZones.list'),
	'networkZones.replace': oktaSchemaEntry('networkZones.replace'),
	'oktaServiceAccounts.create': oktaSchemaEntry('oktaServiceAccounts.create'),
	'oktaServiceAccounts.delete': oktaSchemaEntry('oktaServiceAccounts.delete'),
	'oktaServiceAccounts.get': oktaSchemaEntry('oktaServiceAccounts.get'),
	'oktaServiceAccounts.list': oktaSchemaEntry('oktaServiceAccounts.list'),
	'oktaServiceAccounts.update': oktaSchemaEntry('oktaServiceAccounts.update'),
	'org.captcha.delete': oktaSchemaEntry('org.captcha.delete'),
	'org.captcha.get': oktaSchemaEntry('org.captcha.get'),
	'org.captcha.replace': oktaSchemaEntry('org.captcha.replace'),
	'org.contacts.get': oktaSchemaEntry('org.contacts.get'),
	'org.contacts.list': oktaSchemaEntry('org.contacts.list'),
	'org.contacts.replace': oktaSchemaEntry('org.contacts.replace'),
	'org.emailBouncesRemoveList.createMany': oktaSchemaEntry(
		'org.emailBouncesRemoveList.createMany',
	),
	'org.factorsYubikeyTokenTokens.get': oktaSchemaEntry(
		'org.factorsYubikeyTokenTokens.get',
	),
	'org.factorsYubikeyTokenTokens.list': oktaSchemaEntry(
		'org.factorsYubikeyTokenTokens.list',
	),
	'org.factorsYubikeyTokenTokens.upload': oktaSchemaEntry(
		'org.factorsYubikeyTokenTokens.upload',
	),
	'org.get': oktaSchemaEntry('org.get'),
	'org.orgSettingsThirdPartyAdminSetting.get': oktaSchemaEntry(
		'org.orgSettingsThirdPartyAdminSetting.get',
	),
	'org.orgSettingsThirdPartyAdminSetting.update': oktaSchemaEntry(
		'org.orgSettingsThirdPartyAdminSetting.update',
	),
	'org.preferences.get': oktaSchemaEntry('org.preferences.get'),
	'org.preferencesHideEndUserFooter.set': oktaSchemaEntry(
		'org.preferencesHideEndUserFooter.set',
	),
	'org.preferencesShowEndUserFooter.set': oktaSchemaEntry(
		'org.preferencesShowEndUserFooter.set',
	),
	'org.privacyAerial.get': oktaSchemaEntry('org.privacyAerial.get'),
	'org.privacyAerial.grant': oktaSchemaEntry('org.privacyAerial.grant'),
	'org.privacyAerial.revoke': oktaSchemaEntry('org.privacyAerial.revoke'),
	'org.privacyOktaCommunication.get': oktaSchemaEntry(
		'org.privacyOktaCommunication.get',
	),
	'org.privacyOktaCommunication.optIn': oktaSchemaEntry(
		'org.privacyOktaCommunication.optIn',
	),
	'org.privacyOktaCommunication.optOut': oktaSchemaEntry(
		'org.privacyOktaCommunication.optOut',
	),
	'org.privacyOktaSupport.get': oktaSchemaEntry('org.privacyOktaSupport.get'),
	'org.privacyOktaSupportCases.list': oktaSchemaEntry(
		'org.privacyOktaSupportCases.list',
	),
	'org.privacyOktaSupportCases.update': oktaSchemaEntry(
		'org.privacyOktaSupportCases.update',
	),
	'org.replace': oktaSchemaEntry('org.replace'),
	'org.settingsAutoAssignAdminAppSetting.get': oktaSchemaEntry(
		'org.settingsAutoAssignAdminAppSetting.get',
	),
	'org.settingsAutoAssignAdminAppSetting.update': oktaSchemaEntry(
		'org.settingsAutoAssignAdminAppSetting.update',
	),
	'org.settingsClientPrivilegesSetting.assign': oktaSchemaEntry(
		'org.settingsClientPrivilegesSetting.assign',
	),
	'org.settingsClientPrivilegesSetting.get': oktaSchemaEntry(
		'org.settingsClientPrivilegesSetting.get',
	),
	'org.update': oktaSchemaEntry('org.update'),
	'orgs.create': oktaSchemaEntry('orgs.create'),
	'policies.activate': oktaSchemaEntry('policies.activate'),
	'policies.clone': oktaSchemaEntry('policies.clone'),
	'policies.create': oktaSchemaEntry('policies.create'),
	'policies.deactivate': oktaSchemaEntry('policies.deactivate'),
	'policies.delete': oktaSchemaEntry('policies.delete'),
	'policies.get': oktaSchemaEntry('policies.get'),
	'policies.list': oktaSchemaEntry('policies.list'),
	'policies.mappings.delete': oktaSchemaEntry('policies.mappings.delete'),
	'policies.mappings.get': oktaSchemaEntry('policies.mappings.get'),
	'policies.mappings.list': oktaSchemaEntry('policies.mappings.list'),
	'policies.mappings.map': oktaSchemaEntry('policies.mappings.map'),
	'policies.replace': oktaSchemaEntry('policies.replace'),
	'policies.rules.activate': oktaSchemaEntry('policies.rules.activate'),
	'policies.rules.create': oktaSchemaEntry('policies.rules.create'),
	'policies.rules.deactivate': oktaSchemaEntry('policies.rules.deactivate'),
	'policies.rules.delete': oktaSchemaEntry('policies.rules.delete'),
	'policies.rules.get': oktaSchemaEntry('policies.rules.get'),
	'policies.rules.list': oktaSchemaEntry('policies.rules.list'),
	'policies.rules.replace': oktaSchemaEntry('policies.rules.replace'),
	'policies.simulate.create': oktaSchemaEntry('policies.simulate.create'),
	'principalRateLimits.create': oktaSchemaEntry('principalRateLimits.create'),
	'principalRateLimits.get': oktaSchemaEntry('principalRateLimits.get'),
	'principalRateLimits.list': oktaSchemaEntry('principalRateLimits.list'),
	'principalRateLimits.replace': oktaSchemaEntry('principalRateLimits.replace'),
	'pushProviders.create': oktaSchemaEntry('pushProviders.create'),
	'pushProviders.delete': oktaSchemaEntry('pushProviders.delete'),
	'pushProviders.get': oktaSchemaEntry('pushProviders.get'),
	'pushProviders.list': oktaSchemaEntry('pushProviders.list'),
	'pushProviders.replace': oktaSchemaEntry('pushProviders.replace'),
	'rateLimitSettings.adminNotifications.get': oktaSchemaEntry(
		'rateLimitSettings.adminNotifications.get',
	),
	'rateLimitSettings.adminNotifications.replace': oktaSchemaEntry(
		'rateLimitSettings.adminNotifications.replace',
	),
	'rateLimitSettings.perClient.get': oktaSchemaEntry(
		'rateLimitSettings.perClient.get',
	),
	'rateLimitSettings.perClient.replace': oktaSchemaEntry(
		'rateLimitSettings.perClient.replace',
	),
	'rateLimitSettings.warningThreshold.get': oktaSchemaEntry(
		'rateLimitSettings.warningThreshold.get',
	),
	'rateLimitSettings.warningThreshold.replace': oktaSchemaEntry(
		'rateLimitSettings.warningThreshold.replace',
	),
	'realmAssignments.activate': oktaSchemaEntry('realmAssignments.activate'),
	'realmAssignments.create': oktaSchemaEntry('realmAssignments.create'),
	'realmAssignments.deactivate': oktaSchemaEntry('realmAssignments.deactivate'),
	'realmAssignments.delete': oktaSchemaEntry('realmAssignments.delete'),
	'realmAssignments.get': oktaSchemaEntry('realmAssignments.get'),
	'realmAssignments.list': oktaSchemaEntry('realmAssignments.list'),
	'realmAssignments.operations.execute': oktaSchemaEntry(
		'realmAssignments.operations.execute',
	),
	'realmAssignments.operations.list': oktaSchemaEntry(
		'realmAssignments.operations.list',
	),
	'realmAssignments.replace': oktaSchemaEntry('realmAssignments.replace'),
	'realms.create': oktaSchemaEntry('realms.create'),
	'realms.delete': oktaSchemaEntry('realms.delete'),
	'realms.get': oktaSchemaEntry('realms.get'),
	'realms.list': oktaSchemaEntry('realms.list'),
	'realms.replace': oktaSchemaEntry('realms.replace'),
	'roles.subscriptions.get': oktaSchemaEntry('roles.subscriptions.get'),
	'roles.subscriptions.list': oktaSchemaEntry('roles.subscriptions.list'),
	'roles.subscriptions.subscribe': oktaSchemaEntry(
		'roles.subscriptions.subscribe',
	),
	'roles.subscriptions.unsubscribe': oktaSchemaEntry(
		'roles.subscriptions.unsubscribe',
	),
	'securityEvents.publish': oktaSchemaEntry('securityEvents.publish'),
	'securityEventsProviders.activate': oktaSchemaEntry(
		'securityEventsProviders.activate',
	),
	'securityEventsProviders.create': oktaSchemaEntry(
		'securityEventsProviders.create',
	),
	'securityEventsProviders.deactivate': oktaSchemaEntry(
		'securityEventsProviders.deactivate',
	),
	'securityEventsProviders.delete': oktaSchemaEntry(
		'securityEventsProviders.delete',
	),
	'securityEventsProviders.get': oktaSchemaEntry('securityEventsProviders.get'),
	'securityEventsProviders.list': oktaSchemaEntry(
		'securityEventsProviders.list',
	),
	'securityEventsProviders.replace': oktaSchemaEntry(
		'securityEventsProviders.replace',
	),
	'serviceAccounts.create': oktaSchemaEntry('serviceAccounts.create'),
	'serviceAccounts.delete': oktaSchemaEntry('serviceAccounts.delete'),
	'serviceAccounts.get': oktaSchemaEntry('serviceAccounts.get'),
	'serviceAccounts.list': oktaSchemaEntry('serviceAccounts.list'),
	'serviceAccounts.update': oktaSchemaEntry('serviceAccounts.update'),
	'sessions.get': oktaSchemaEntry('sessions.get'),
	'sessions.refresh': oktaSchemaEntry('sessions.refresh'),
	'sessions.revoke': oktaSchemaEntry('sessions.revoke'),
	'ssf.stream.create': oktaSchemaEntry('ssf.stream.create'),
	'ssf.stream.delete': oktaSchemaEntry('ssf.stream.delete'),
	'ssf.stream.list': oktaSchemaEntry('ssf.stream.list'),
	'ssf.stream.replace': oktaSchemaEntry('ssf.stream.replace'),
	'ssf.stream.update': oktaSchemaEntry('ssf.stream.update'),
	'ssf.streamStatus.get': oktaSchemaEntry('ssf.streamStatus.get'),
	'ssf.streamVerification.verify': oktaSchemaEntry(
		'ssf.streamVerification.verify',
	),
	'systemLog.list': oktaSchemaEntry('systemLog.list'),
	'telephonyProviders.activate': oktaSchemaEntry('telephonyProviders.activate'),
	'telephonyProviders.create': oktaSchemaEntry('telephonyProviders.create'),
	'telephonyProviders.deactivate': oktaSchemaEntry(
		'telephonyProviders.deactivate',
	),
	'telephonyProviders.delete': oktaSchemaEntry('telephonyProviders.delete'),
	'telephonyProviders.get': oktaSchemaEntry('telephonyProviders.get'),
	'telephonyProviders.list': oktaSchemaEntry('telephonyProviders.list'),
	'telephonyProviders.setAsPrimary': oktaSchemaEntry(
		'telephonyProviders.setAsPrimary',
	),
	'telephonyProviders.test.send': oktaSchemaEntry(
		'telephonyProviders.test.send',
	),
	'telephonyProviders.update': oktaSchemaEntry('telephonyProviders.update'),
	'templates.sms.create': oktaSchemaEntry('templates.sms.create'),
	'templates.sms.delete': oktaSchemaEntry('templates.sms.delete'),
	'templates.sms.get': oktaSchemaEntry('templates.sms.get'),
	'templates.sms.list': oktaSchemaEntry('templates.sms.list'),
	'templates.sms.replace': oktaSchemaEntry('templates.sms.replace'),
	'templates.sms.update': oktaSchemaEntry('templates.sms.update'),
	'threats.configuration.get': oktaSchemaEntry('threats.configuration.get'),
	'threats.configuration.update': oktaSchemaEntry(
		'threats.configuration.update',
	),
	'trustedOrigins.activate': oktaSchemaEntry('trustedOrigins.activate'),
	'trustedOrigins.create': oktaSchemaEntry('trustedOrigins.create'),
	'trustedOrigins.deactivate': oktaSchemaEntry('trustedOrigins.deactivate'),
	'trustedOrigins.delete': oktaSchemaEntry('trustedOrigins.delete'),
	'trustedOrigins.get': oktaSchemaEntry('trustedOrigins.get'),
	'trustedOrigins.list': oktaSchemaEntry('trustedOrigins.list'),
	'trustedOrigins.replace': oktaSchemaEntry('trustedOrigins.replace'),
	'userLockoutSettings.get': oktaSchemaEntry('userLockoutSettings.get'),
	'userLockoutSettings.replace': oktaSchemaEntry('userLockoutSettings.replace'),
	'users.activate': oktaSchemaEntry('users.activate'),
	'users.appLinks.list': oktaSchemaEntry('users.appLinks.list'),
	'users.authenticatorEnrollments.delete': oktaSchemaEntry(
		'users.authenticatorEnrollments.delete',
	),
	'users.authenticatorEnrollments.get': oktaSchemaEntry(
		'users.authenticatorEnrollments.get',
	),
	'users.authenticatorEnrollments.list': oktaSchemaEntry(
		'users.authenticatorEnrollments.list',
	),
	'users.authenticatorEnrollmentsPhone.create': oktaSchemaEntry(
		'users.authenticatorEnrollmentsPhone.create',
	),
	'users.authenticatorEnrollmentsTac.create': oktaSchemaEntry(
		'users.authenticatorEnrollmentsTac.create',
	),
	'users.blocks.list': oktaSchemaEntry('users.blocks.list'),
	'users.classification.get': oktaSchemaEntry('users.classification.get'),
	'users.classification.replace': oktaSchemaEntry(
		'users.classification.replace',
	),
	'users.clients.list': oktaSchemaEntry('users.clients.list'),
	'users.clientsGrants.deleteAll': oktaSchemaEntry(
		'users.clientsGrants.deleteAll',
	),
	'users.clientsGrants.list': oktaSchemaEntry('users.clientsGrants.list'),
	'users.clientsTokens.deleteAll': oktaSchemaEntry(
		'users.clientsTokens.deleteAll',
	),
	'users.clientsTokens.get': oktaSchemaEntry('users.clientsTokens.get'),
	'users.clientsTokens.list': oktaSchemaEntry('users.clientsTokens.list'),
	'users.clientsTokens.revoke': oktaSchemaEntry('users.clientsTokens.revoke'),
	'users.create': oktaSchemaEntry('users.create'),
	'users.credentials.changePassword': oktaSchemaEntry(
		'users.credentials.changePassword',
	),
	'users.credentials.changeRecoveryQuestion': oktaSchemaEntry(
		'users.credentials.changeRecoveryQuestion',
	),
	'users.credentialsForgotPassword.recover': oktaSchemaEntry(
		'users.credentialsForgotPassword.recover',
	),
	'users.credentialsForgotPasswordRecoveryQuestion.recover': oktaSchemaEntry(
		'users.credentialsForgotPasswordRecoveryQuestion.recover',
	),
	'users.deactivate': oktaSchemaEntry('users.deactivate'),
	'users.delete': oktaSchemaEntry('users.delete'),
	'users.devices.list': oktaSchemaEntry('users.devices.list'),
	'users.expirePassword': oktaSchemaEntry('users.expirePassword'),
	'users.expirePasswordWithTempPassword': oktaSchemaEntry(
		'users.expirePasswordWithTempPassword',
	),
	'users.factors.activate': oktaSchemaEntry('users.factors.activate'),
	'users.factors.enroll': oktaSchemaEntry('users.factors.enroll'),
	'users.factors.get': oktaSchemaEntry('users.factors.get'),
	'users.factors.list': oktaSchemaEntry('users.factors.list'),
	'users.factors.resend': oktaSchemaEntry('users.factors.resend'),
	'users.factors.unenroll': oktaSchemaEntry('users.factors.unenroll'),
	'users.factors.verify': oktaSchemaEntry('users.factors.verify'),
	'users.factorsCatalog.list': oktaSchemaEntry('users.factorsCatalog.list'),
	'users.factorsQuestions.list': oktaSchemaEntry('users.factorsQuestions.list'),
	'users.factorsTransactions.get': oktaSchemaEntry(
		'users.factorsTransactions.get',
	),
	'users.get': oktaSchemaEntry('users.get'),
	'users.grants.deleteAll': oktaSchemaEntry('users.grants.deleteAll'),
	'users.grants.get': oktaSchemaEntry('users.grants.get'),
	'users.grants.list': oktaSchemaEntry('users.grants.list'),
	'users.grants.revoke': oktaSchemaEntry('users.grants.revoke'),
	'users.groups.list': oktaSchemaEntry('users.groups.list'),
	'users.idps.list': oktaSchemaEntry('users.idps.list'),
	'users.linkedObjects.assign': oktaSchemaEntry('users.linkedObjects.assign'),
	'users.linkedObjects.delete': oktaSchemaEntry('users.linkedObjects.delete'),
	'users.linkedObjects.list': oktaSchemaEntry('users.linkedObjects.list'),
	'users.list': oktaSchemaEntry('users.list'),
	'users.reactivate': oktaSchemaEntry('users.reactivate'),
	'users.replace': oktaSchemaEntry('users.replace'),
	'users.resetFactors': oktaSchemaEntry('users.resetFactors'),
	'users.resetPassword': oktaSchemaEntry('users.resetPassword'),
	'users.risk.get': oktaSchemaEntry('users.risk.get'),
	'users.risk.upsert': oktaSchemaEntry('users.risk.upsert'),
	'users.roleGovernanceGrants.get': oktaSchemaEntry(
		'users.roleGovernanceGrants.get',
	),
	'users.roleGovernanceGrants.list': oktaSchemaEntry(
		'users.roleGovernanceGrants.list',
	),
	'users.roles.assign': oktaSchemaEntry('users.roles.assign'),
	'users.roles.get': oktaSchemaEntry('users.roles.get'),
	'users.roles.list': oktaSchemaEntry('users.roles.list'),
	'users.roles.unassign': oktaSchemaEntry('users.roles.unassign'),
	'users.rolesGovernanceResources.get': oktaSchemaEntry(
		'users.rolesGovernanceResources.get',
	),
	'users.rolesTargets.get': oktaSchemaEntry('users.rolesTargets.get'),
	'users.rolesTargetsCatalogApps.assign': oktaSchemaEntry(
		'users.rolesTargetsCatalogApps.assign',
	),
	'users.rolesTargetsCatalogApps.assignAll': oktaSchemaEntry(
		'users.rolesTargetsCatalogApps.assignAll',
	),
	'users.rolesTargetsCatalogApps.assignInstance': oktaSchemaEntry(
		'users.rolesTargetsCatalogApps.assignInstance',
	),
	'users.rolesTargetsCatalogApps.list': oktaSchemaEntry(
		'users.rolesTargetsCatalogApps.list',
	),
	'users.rolesTargetsCatalogApps.unassign': oktaSchemaEntry(
		'users.rolesTargetsCatalogApps.unassign',
	),
	'users.rolesTargetsCatalogApps.unassignInstance': oktaSchemaEntry(
		'users.rolesTargetsCatalogApps.unassignInstance',
	),
	'users.rolesTargetsGroups.assign': oktaSchemaEntry(
		'users.rolesTargetsGroups.assign',
	),
	'users.rolesTargetsGroups.list': oktaSchemaEntry(
		'users.rolesTargetsGroups.list',
	),
	'users.rolesTargetsGroups.unassign': oktaSchemaEntry(
		'users.rolesTargetsGroups.unassign',
	),
	'users.sessions.deleteAll': oktaSchemaEntry('users.sessions.deleteAll'),
	'users.subscriptions.get': oktaSchemaEntry('users.subscriptions.get'),
	'users.subscriptions.list': oktaSchemaEntry('users.subscriptions.list'),
	'users.subscriptions.subscribe': oktaSchemaEntry(
		'users.subscriptions.subscribe',
	),
	'users.subscriptions.unsubscribe': oktaSchemaEntry(
		'users.subscriptions.unsubscribe',
	),
	'users.suspend': oktaSchemaEntry('users.suspend'),
	'users.unlock': oktaSchemaEntry('users.unlock'),
	'users.unsuspend': oktaSchemaEntry('users.unsuspend'),
	'users.update': oktaSchemaEntry('users.update'),
	'webauthnPreregistrations.activate': oktaSchemaEntry(
		'webauthnPreregistrations.activate',
	),
	'webauthnPreregistrations.delete': oktaSchemaEntry(
		'webauthnPreregistrations.delete',
	),
	'webauthnPreregistrations.enroll': oktaSchemaEntry(
		'webauthnPreregistrations.enroll',
	),
	'webauthnPreregistrations.list': oktaSchemaEntry(
		'webauthnPreregistrations.list',
	),
	'webauthnPreregistrations.markError': oktaSchemaEntry(
		'webauthnPreregistrations.markError',
	),
	'webauthnPreregistrations.sendPin': oktaSchemaEntry(
		'webauthnPreregistrations.sendPin',
	),
	'webauthnPreregistrations.startFulfillment': oktaSchemaEntry(
		'webauthnPreregistrations.startFulfillment',
	),
	'wellKnown.appAuthenticatorConfiguration.get': oktaSchemaEntry(
		'wellKnown.appAuthenticatorConfiguration.get',
	),
	'wellKnown.appleAppSiteAssociation.get': oktaSchemaEntry(
		'wellKnown.appleAppSiteAssociation.get',
	),
	'wellKnown.assetlinksJson.get': oktaSchemaEntry(
		'wellKnown.assetlinksJson.get',
	),
	'wellKnown.oktaOrganization.get': oktaSchemaEntry(
		'wellKnown.oktaOrganization.get',
	),
	'wellKnown.ssfConfiguration.get': oktaSchemaEntry(
		'wellKnown.ssfConfiguration.get',
	),
	'wellKnown.webauthn.get': oktaSchemaEntry('wellKnown.webauthn.get'),
} satisfies RequiredPluginEndpointSchemas<typeof oktaEndpointsNested>;

export const oktaEndpointMeta = {
	'agentPools.list': {
		riskLevel: 'read',
		description: 'List all agent pools.',
	},
	'agentPools.updates.activate': {
		riskLevel: 'write',
		description: 'Activate an agent pool update.',
	},
	'agentPools.updates.create': {
		riskLevel: 'destructive',
		description: 'Create an agent pool update.',
	},
	'agentPools.updates.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate an agent pool update.',
	},
	'agentPools.updates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an agent pool update.',
	},
	'agentPools.updates.get': {
		riskLevel: 'read',
		description: 'Retrieve an agent pool update by ID.',
	},
	'agentPools.updates.list': {
		riskLevel: 'read',
		description: 'List all agent pool updates.',
	},
	'agentPools.updates.pause': {
		riskLevel: 'write',
		description: 'Pause an agent pool update.',
	},
	'agentPools.updates.resume': {
		riskLevel: 'write',
		description: 'Resume an agent pool update.',
	},
	'agentPools.updates.retry': {
		riskLevel: 'write',
		description: 'Retry an agent pool update.',
	},
	'agentPools.updates.stop': {
		riskLevel: 'write',
		description: 'Stop an agent pool update.',
	},
	'agentPools.updates.update': {
		riskLevel: 'destructive',
		description: 'Update an agent pool update by ID.',
	},
	'agentPools.updatesSettings.get': {
		riskLevel: 'read',
		description: "Retrieve an agent pool update's settings.",
	},
	'agentPools.updatesSettings.update': {
		riskLevel: 'write',
		description: 'Update an agent pool update settings.',
	},
	'apiServiceIntegrations.create': {
		riskLevel: 'write',
		description: 'Create an API service integration instance.',
	},
	'apiServiceIntegrations.credentialsSecrets.activate': {
		riskLevel: 'destructive',
		description: 'Activate an API service integration instance secret.',
	},
	'apiServiceIntegrations.credentialsSecrets.create': {
		riskLevel: 'destructive',
		description: 'Create an API service integration instance secret.',
	},
	'apiServiceIntegrations.credentialsSecrets.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate an API service integration instance secret.',
	},
	'apiServiceIntegrations.credentialsSecrets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an API service integration instance secret.',
	},
	'apiServiceIntegrations.credentialsSecrets.list': {
		riskLevel: 'read',
		description: 'List all API service integration instance secrets.',
	},
	'apiServiceIntegrations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an API service integration instance.',
	},
	'apiServiceIntegrations.get': {
		riskLevel: 'read',
		description: 'Retrieve an API service integration instance.',
	},
	'apiServiceIntegrations.list': {
		riskLevel: 'read',
		description: 'List all API service integration instances.',
	},
	'apiTokens.current.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke the current API token.',
	},
	'apiTokens.get': {
		riskLevel: 'read',
		description: "Retrieve an API token's metadata.",
	},
	'apiTokens.list': {
		riskLevel: 'read',
		description: 'List all API token metadata.',
	},
	'apiTokens.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke an API token (DELETE /api/v1/api-tokens/{apiTokenId}).',
	},
	'apiTokens.upsert': {
		riskLevel: 'destructive',
		description: 'Upsert an API token network condition.',
	},
	'applications.activate': {
		riskLevel: 'write',
		description: 'Activate an application.',
	},
	'applications.connectionsDefault.activate': {
		riskLevel: 'write',
		description: 'Activate the default provisioning connection.',
	},
	'applications.connectionsDefault.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate the default provisioning connection.',
	},
	'applications.connectionsDefault.get': {
		riskLevel: 'read',
		description: 'Retrieve the default provisioning connection.',
	},
	'applications.connectionsDefault.update': {
		riskLevel: 'write',
		description: 'Update the default provisioning connection.',
	},
	'applications.connectionsDefaultJwks.get': {
		riskLevel: 'read',
		description:
			'Retrieve a JSON Web Key Set (JWKS) for the default provisioning connection.',
	},
	'applications.create': {
		riskLevel: 'write',
		description: 'Create an application.',
	},
	'applications.credentialsCsrs.generate': {
		riskLevel: 'write',
		description: 'Generate a certificate signing request.',
	},
	'applications.credentialsCsrs.get': {
		riskLevel: 'read',
		description: 'Retrieve a certificate signing request.',
	},
	'applications.credentialsCsrs.list': {
		riskLevel: 'read',
		description: 'List all certificate signing requests.',
	},
	'applications.credentialsCsrs.publish': {
		riskLevel: 'destructive',
		description: 'Publish a certificate signing request.',
	},
	'applications.credentialsCsrs.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke a certificate signing request.',
	},
	'applications.credentialsJwks.activate': {
		riskLevel: 'write',
		description: 'Activate an OAuth 2.0 client JSON Web Key.',
	},
	'applications.credentialsJwks.create': {
		riskLevel: 'write',
		description:
			'Add a JSON Web Key (POST /api/v1/apps/{appId}/credentials/jwks).',
	},
	'applications.credentialsJwks.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate an OAuth 2.0 client JSON Web Key.',
	},
	'applications.credentialsJwks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an OAuth 2.0 client JSON Web Key.',
	},
	'applications.credentialsJwks.get': {
		riskLevel: 'read',
		description: 'Retrieve an OAuth 2.0 client JSON Web Key.',
	},
	'applications.credentialsJwks.list': {
		riskLevel: 'read',
		description: 'List all the OAuth 2.0 client JSON Web Keys.',
	},
	'applications.credentialsKeys.clone': {
		riskLevel: 'destructive',
		description: 'Clone a key credential.',
	},
	'applications.credentialsKeys.generate': {
		riskLevel: 'destructive',
		description: 'Generate a key credential.',
	},
	'applications.credentialsKeys.get': {
		riskLevel: 'read',
		description: 'Retrieve a key credential.',
	},
	'applications.credentialsKeys.list': {
		riskLevel: 'read',
		description: 'List all key credentials.',
	},
	'applications.credentialsSecrets.activate': {
		riskLevel: 'destructive',
		description: 'Activate an OAuth 2.0 client secret.',
	},
	'applications.credentialsSecrets.create': {
		riskLevel: 'destructive',
		description: 'Create an OAuth 2.0 client secret.',
	},
	'applications.credentialsSecrets.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate an OAuth 2.0 client secret.',
	},
	'applications.credentialsSecrets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an OAuth 2.0 client secret.',
	},
	'applications.credentialsSecrets.reveal': {
		riskLevel: 'destructive',
		description: 'Retrieve an OAuth 2.0 client secret.',
	},
	'applications.credentialsSecrets.revealAll': {
		riskLevel: 'destructive',
		description: 'List all OAuth 2.0 client secrets.',
	},
	'applications.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate an application.',
	},
	'applications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an application.',
	},
	'applications.features.get': {
		riskLevel: 'read',
		description:
			'Retrieve a feature (GET /api/v1/apps/{appId}/features/{featureName}).',
	},
	'applications.features.list': {
		riskLevel: 'read',
		description: 'List all features (GET /api/v1/apps/{appId}/features).',
	},
	'applications.features.update': {
		riskLevel: 'write',
		description:
			'Update a feature (PUT /api/v1/apps/{appId}/features/{featureName}).',
	},
	'applications.federatedClaims.create': {
		riskLevel: 'write',
		description: 'Create a federated claim.',
	},
	'applications.federatedClaims.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a federated claim.',
	},
	'applications.federatedClaims.get': {
		riskLevel: 'read',
		description: 'Retrieve a federated claim.',
	},
	'applications.federatedClaims.list': {
		riskLevel: 'read',
		description: 'List all configured federated claims.',
	},
	'applications.federatedClaims.replace': {
		riskLevel: 'write',
		description: 'Replace a federated claim.',
	},
	'applications.get': {
		riskLevel: 'read',
		description: 'Retrieve an application.',
	},
	'applications.grants.get': {
		riskLevel: 'read',
		description: 'Retrieve an app grant.',
	},
	'applications.grants.grant': {
		riskLevel: 'write',
		description: 'Grant consent to scope.',
	},
	'applications.grants.list': {
		riskLevel: 'read',
		description: 'List all app grants (GET /api/v1/apps/{appId}/grants).',
	},
	'applications.grants.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke an app grant (DELETE /api/v1/apps/{appId}/grants/{grantId}).',
	},
	'applications.groupPushMappings.create': {
		riskLevel: 'write',
		description: 'Create a group push mapping.',
	},
	'applications.groupPushMappings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a group push mapping.',
	},
	'applications.groupPushMappings.get': {
		riskLevel: 'read',
		description: 'Retrieve a group push mapping.',
	},
	'applications.groupPushMappings.list': {
		riskLevel: 'read',
		description: 'List all group push mappings.',
	},
	'applications.groupPushMappings.update': {
		riskLevel: 'write',
		description: 'Update a group push mapping.',
	},
	'applications.groups.assign': {
		riskLevel: 'write',
		description: 'Assign an application group.',
	},
	'applications.groups.get': {
		riskLevel: 'read',
		description: 'Retrieve an application group.',
	},
	'applications.groups.list': {
		riskLevel: 'read',
		description: 'List all application groups.',
	},
	'applications.groups.unassign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign an application group.',
	},
	'applications.groups.update': {
		riskLevel: 'write',
		description: 'Update an application group.',
	},
	'applications.interclientAllowedApps.create': {
		riskLevel: 'destructive',
		description: 'Create an allowed app mapping for a target app.',
	},
	'applications.interclientAllowedApps.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an interclient trust mapping.',
	},
	'applications.interclientAllowedApps.list': {
		riskLevel: 'read',
		description: 'List all allowed apps for a target app.',
	},
	'applications.interclientTargetApps.list': {
		riskLevel: 'read',
		description: 'List all target apps for an allowed app.',
	},
	'applications.list': {
		riskLevel: 'read',
		description: 'List all applications.',
	},
	'applications.logo.upload': {
		riskLevel: 'write',
		description: 'Upload an application logo.',
	},
	'applications.oauth2Callback.verify': {
		riskLevel: 'write',
		description: 'Verify the provisioning connection.',
	},
	'applications.policies.assign': {
		riskLevel: 'destructive',
		description: 'Assign an app sign-in policy.',
	},
	'applications.replace': {
		riskLevel: 'write',
		description: 'Replace an application.',
	},
	'applications.ssoSamlMetadata.get': {
		riskLevel: 'read',
		description: 'Preview the application SAML metadata.',
	},
	'applications.tokens.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke all application tokens.',
	},
	'applications.tokens.get': {
		riskLevel: 'read',
		description: 'Retrieve an application token.',
	},
	'applications.tokens.list': {
		riskLevel: 'read',
		description: 'List all application refresh tokens.',
	},
	'applications.tokens.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke an application token.',
	},
	'applications.users.assign': {
		riskLevel: 'write',
		description: 'Assign an application user.',
	},
	'applications.users.get': {
		riskLevel: 'read',
		description: 'Retrieve an application user.',
	},
	'applications.users.list': {
		riskLevel: 'read',
		description: 'List all application users.',
	},
	'applications.users.unassign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign an application user.',
	},
	'applications.users.update': {
		riskLevel: 'write',
		description: 'Update an application user.',
	},
	'authenticatorSettings.get': {
		riskLevel: 'read',
		description: 'Retrieve the authenticator settings.',
	},
	'authenticatorSettings.replace': {
		riskLevel: 'write',
		description: 'Replace the authenticator settings.',
	},
	'authenticators.aaguids.create': {
		riskLevel: 'write',
		description: 'Create a custom AAGUID.',
	},
	'authenticators.aaguids.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom AAGUID.',
	},
	'authenticators.aaguids.get': {
		riskLevel: 'read',
		description: 'Retrieve a custom AAGUID.',
	},
	'authenticators.aaguids.list': {
		riskLevel: 'read',
		description: 'List all custom AAGUIDs.',
	},
	'authenticators.aaguids.replace': {
		riskLevel: 'write',
		description: 'Replace a custom AAGUID.',
	},
	'authenticators.aaguids.update': {
		riskLevel: 'write',
		description: 'Update a custom AAGUID.',
	},
	'authenticators.activate': {
		riskLevel: 'write',
		description: 'Activate an authenticator.',
	},
	'authenticators.create': {
		riskLevel: 'write',
		description: 'Create an authenticator.',
	},
	'authenticators.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate an authenticator.',
	},
	'authenticators.get': {
		riskLevel: 'read',
		description: 'Retrieve an authenticator.',
	},
	'authenticators.list': {
		riskLevel: 'read',
		description: 'List all authenticators.',
	},
	'authenticators.methods.activate': {
		riskLevel: 'write',
		description: 'Activate an authenticator method.',
	},
	'authenticators.methods.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate an authenticator method.',
	},
	'authenticators.methods.get': {
		riskLevel: 'read',
		description: 'Retrieve an authenticator method.',
	},
	'authenticators.methods.list': {
		riskLevel: 'read',
		description: 'List all methods of an authenticator.',
	},
	'authenticators.methods.replace': {
		riskLevel: 'write',
		description: 'Replace an authenticator method.',
	},
	'authenticators.methods.verifyRpIdDomain': {
		riskLevel: 'write',
		description: 'Verify a Relying Party ID domain.',
	},
	'authenticators.replace': {
		riskLevel: 'write',
		description: 'Replace an authenticator.',
	},
	'authorizationServers.activate': {
		riskLevel: 'write',
		description: 'Activate an authorization server.',
	},
	'authorizationServers.associatedServers.create': {
		riskLevel: 'write',
		description: 'Create an associated authorization server.',
	},
	'authorizationServers.associatedServers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an associated authorization server.',
	},
	'authorizationServers.associatedServers.list': {
		riskLevel: 'read',
		description: 'List all associated authorization servers.',
	},
	'authorizationServers.claims.create': {
		riskLevel: 'destructive',
		description: 'Create a custom token claim.',
	},
	'authorizationServers.claims.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom token claim.',
	},
	'authorizationServers.claims.get': {
		riskLevel: 'read',
		description: 'Retrieve a custom token claim.',
	},
	'authorizationServers.claims.list': {
		riskLevel: 'read',
		description: 'List all custom token claims.',
	},
	'authorizationServers.claims.replace': {
		riskLevel: 'destructive',
		description: 'Replace a custom token claim.',
	},
	'authorizationServers.clients.list': {
		riskLevel: 'read',
		description: 'List all client resources for an authorization server.',
	},
	'authorizationServers.clientsTokens.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke all refresh tokens for a client.',
	},
	'authorizationServers.clientsTokens.get': {
		riskLevel: 'read',
		description: 'Retrieve a refresh token for a client.',
	},
	'authorizationServers.clientsTokens.list': {
		riskLevel: 'read',
		description: 'List all refresh tokens for a client.',
	},
	'authorizationServers.clientsTokens.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke a refresh token for a client.',
	},
	'authorizationServers.create': {
		riskLevel: 'write',
		description: 'Create an authorization server.',
	},
	'authorizationServers.credentialsKeyRotate.rotate': {
		riskLevel: 'destructive',
		description: 'Rotate all credential keys.',
	},
	'authorizationServers.credentialsKeys.get': {
		riskLevel: 'read',
		description: 'Retrieve an authorization server key.',
	},
	'authorizationServers.credentialsKeys.list': {
		riskLevel: 'read',
		description: 'List all credential keys.',
	},
	'authorizationServers.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate an authorization server.',
	},
	'authorizationServers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an authorization server.',
	},
	'authorizationServers.get': {
		riskLevel: 'read',
		description: 'Retrieve an authorization server.',
	},
	'authorizationServers.list': {
		riskLevel: 'read',
		description: 'List all authorization servers.',
	},
	'authorizationServers.policies.activate': {
		riskLevel: 'destructive',
		description:
			'Activate a policy (POST /api/v1/authorizationServers/{authServerId}/policies/{policyId}/lifecycle/activate).',
	},
	'authorizationServers.policies.create': {
		riskLevel: 'destructive',
		description:
			'Create a policy (POST /api/v1/authorizationServers/{authServerId}/policies).',
	},
	'authorizationServers.policies.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate a policy (POST /api/v1/authorizationServers/{authServerId}/policies/{policyId}/lifecycle/deactivate).',
	},
	'authorizationServers.policies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a policy (DELETE /api/v1/authorizationServers/{authServerId}/policies/{policyId}).',
	},
	'authorizationServers.policies.get': {
		riskLevel: 'read',
		description:
			'Retrieve a policy (GET /api/v1/authorizationServers/{authServerId}/policies/{policyId}).',
	},
	'authorizationServers.policies.list': {
		riskLevel: 'read',
		description:
			'List all policies (GET /api/v1/authorizationServers/{authServerId}/policies).',
	},
	'authorizationServers.policies.replace': {
		riskLevel: 'destructive',
		description:
			'Replace a policy (PUT /api/v1/authorizationServers/{authServerId}/policies/{policyId}).',
	},
	'authorizationServers.policiesRules.activate': {
		riskLevel: 'destructive',
		description: 'Activate a policy rule.',
	},
	'authorizationServers.policiesRules.create': {
		riskLevel: 'destructive',
		description: 'Create a policy rule.',
	},
	'authorizationServers.policiesRules.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a policy rule.',
	},
	'authorizationServers.policiesRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a policy rule.',
	},
	'authorizationServers.policiesRules.get': {
		riskLevel: 'read',
		description: 'Retrieve a policy rule.',
	},
	'authorizationServers.policiesRules.list': {
		riskLevel: 'read',
		description: 'List all policy rules.',
	},
	'authorizationServers.policiesRules.replace': {
		riskLevel: 'destructive',
		description: 'Replace a policy rule.',
	},
	'authorizationServers.replace': {
		riskLevel: 'write',
		description: 'Replace an authorization server.',
	},
	'authorizationServers.resourceservercredentialsKeys.activate': {
		riskLevel: 'write',
		description: 'Activate a Custom Authorization Server Public JSON Web Key.',
	},
	'authorizationServers.resourceservercredentialsKeys.create': {
		riskLevel: 'write',
		description:
			'Add a JSON Web Key (POST /api/v1/authorizationServers/{authServerId}/resourceservercredentials/keys).',
	},
	'authorizationServers.resourceservercredentialsKeys.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate a Custom Authorization Server Public JSON Web Key.',
	},
	'authorizationServers.resourceservercredentialsKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Custom Authorization Server Public JSON Web Key.',
	},
	'authorizationServers.resourceservercredentialsKeys.get': {
		riskLevel: 'read',
		description: 'Retrieve a Custom Authorization Server Public JSON Web Key.',
	},
	'authorizationServers.resourceservercredentialsKeys.list': {
		riskLevel: 'read',
		description: 'List all Custom Authorization Server Public JSON Web Keys.',
	},
	'authorizationServers.scopes.create': {
		riskLevel: 'destructive',
		description: 'Create a custom token scope.',
	},
	'authorizationServers.scopes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom token scope.',
	},
	'authorizationServers.scopes.get': {
		riskLevel: 'read',
		description: 'Retrieve a custom token scope.',
	},
	'authorizationServers.scopes.list': {
		riskLevel: 'read',
		description: 'List all custom token scopes.',
	},
	'authorizationServers.scopes.replace': {
		riskLevel: 'destructive',
		description: 'Replace a custom token scope.',
	},
	'behaviors.activate': {
		riskLevel: 'write',
		description: 'Activate a behavior detection rule.',
	},
	'behaviors.create': {
		riskLevel: 'write',
		description: 'Create a behavior detection rule.',
	},
	'behaviors.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a behavior detection rule.',
	},
	'behaviors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a behavior detection rule.',
	},
	'behaviors.get': {
		riskLevel: 'read',
		description: 'Retrieve a behavior detection rule.',
	},
	'behaviors.list': {
		riskLevel: 'read',
		description: 'List all behavior detection rules.',
	},
	'behaviors.replace': {
		riskLevel: 'write',
		description: 'Replace a behavior detection rule.',
	},
	'botProtection.configuration.get': {
		riskLevel: 'read',
		description: 'Retrieve the bot protection configuration.',
	},
	'botProtection.configuration.update': {
		riskLevel: 'write',
		description: 'Update the bot protection configuration.',
	},
	'brands.create': {
		riskLevel: 'write',
		description: 'Create a brand (POST /api/v1/brands).',
	},
	'brands.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a brand (DELETE /api/v1/brands/{brandId}).',
	},
	'brands.domains.list': {
		riskLevel: 'read',
		description: 'List all domains associated with a brand.',
	},
	'brands.get': {
		riskLevel: 'read',
		description: 'Retrieve a brand (GET /api/v1/brands/{brandId}).',
	},
	'brands.list': {
		riskLevel: 'read',
		description: 'List all brands (GET /api/v1/brands).',
	},
	'brands.pagesError.get': {
		riskLevel: 'read',
		description: 'Retrieve the error page sub-resources.',
	},
	'brands.pagesErrorCustomized.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the customized error page.',
	},
	'brands.pagesErrorCustomized.get': {
		riskLevel: 'read',
		description: 'Retrieve the customized error page.',
	},
	'brands.pagesErrorCustomized.replace': {
		riskLevel: 'write',
		description: 'Replace the customized error page.',
	},
	'brands.pagesErrorDefault.get': {
		riskLevel: 'read',
		description: 'Retrieve the default error page.',
	},
	'brands.pagesErrorPreview.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the preview error page.',
	},
	'brands.pagesErrorPreview.get': {
		riskLevel: 'read',
		description: 'Retrieve the preview error page preview.',
	},
	'brands.pagesErrorPreview.replace': {
		riskLevel: 'write',
		description: 'Replace the preview error page.',
	},
	'brands.pagesSignIn.get': {
		riskLevel: 'read',
		description: 'Retrieve the sign-in page sub-resources.',
	},
	'brands.pagesSignInCustomized.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the customized sign-in page.',
	},
	'brands.pagesSignInCustomized.get': {
		riskLevel: 'read',
		description: 'Retrieve the customized sign-in page.',
	},
	'brands.pagesSignInCustomized.replace': {
		riskLevel: 'destructive',
		description: 'Replace the customized sign-in page.',
	},
	'brands.pagesSignInDefault.get': {
		riskLevel: 'read',
		description: 'Retrieve the default sign-in page.',
	},
	'brands.pagesSignInPreview.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the preview sign-in page.',
	},
	'brands.pagesSignInPreview.get': {
		riskLevel: 'read',
		description: 'Retrieve the preview sign-in page preview.',
	},
	'brands.pagesSignInPreview.replace': {
		riskLevel: 'destructive',
		description: 'Replace the preview sign-in page.',
	},
	'brands.pagesSignInWidgetVersions.list': {
		riskLevel: 'read',
		description: 'List all Sign-In Widget versions.',
	},
	'brands.pagesSignOutCustomized.get': {
		riskLevel: 'read',
		description: 'Retrieve the sign-out page settings.',
	},
	'brands.pagesSignOutCustomized.replace': {
		riskLevel: 'write',
		description: 'Replace the sign-out page settings.',
	},
	'brands.replace': {
		riskLevel: 'destructive',
		description: 'Replace a brand (PUT /api/v1/brands/{brandId}).',
	},
	'brands.templatesEmail.get': {
		riskLevel: 'read',
		description: 'Retrieve an email template.',
	},
	'brands.templatesEmail.list': {
		riskLevel: 'read',
		description: 'List all email templates.',
	},
	'brands.templatesEmailCustomizations.create': {
		riskLevel: 'destructive',
		description: 'Create an email customization.',
	},
	'brands.templatesEmailCustomizations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an email customization.',
	},
	'brands.templatesEmailCustomizations.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete all email customizations.',
	},
	'brands.templatesEmailCustomizations.get': {
		riskLevel: 'read',
		description: 'Retrieve an email customization.',
	},
	'brands.templatesEmailCustomizations.list': {
		riskLevel: 'read',
		description: 'List all email customizations.',
	},
	'brands.templatesEmailCustomizations.replace': {
		riskLevel: 'destructive',
		description: 'Replace an email customization.',
	},
	'brands.templatesEmailCustomizationsPreview.get': {
		riskLevel: 'read',
		description: 'Retrieve a preview of an email customization.',
	},
	'brands.templatesEmailDefaultContent.get': {
		riskLevel: 'read',
		description: 'Retrieve an email template default content.',
	},
	'brands.templatesEmailDefaultContentPreview.get': {
		riskLevel: 'read',
		description: 'Retrieve a preview of the email template default content.',
	},
	'brands.templatesEmailSettings.get': {
		riskLevel: 'read',
		description: 'Retrieve the email template settings.',
	},
	'brands.templatesEmailSettings.replace': {
		riskLevel: 'destructive',
		description: 'Replace the email template settings.',
	},
	'brands.templatesEmailTest.send': {
		riskLevel: 'destructive',
		description:
			'Send a test email (POST /api/v1/brands/{brandId}/templates/email/{templateName}/test).',
	},
	'brands.themes.get': {
		riskLevel: 'read',
		description:
			'Retrieve a theme (GET /api/v1/brands/{brandId}/themes/{themeId}).',
	},
	'brands.themes.list': {
		riskLevel: 'read',
		description: 'List all themes (GET /api/v1/brands/{brandId}/themes).',
	},
	'brands.themes.replace': {
		riskLevel: 'destructive',
		description:
			'Replace a theme (PUT /api/v1/brands/{brandId}/themes/{themeId}).',
	},
	'brands.themesBackgroundImage.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the background image.',
	},
	'brands.themesBackgroundImage.upload': {
		riskLevel: 'write',
		description: 'Upload the background image.',
	},
	'brands.themesFavicon.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the favicon (DELETE /api/v1/brands/{brandId}/themes/{themeId}/favicon).',
	},
	'brands.themesFavicon.upload': {
		riskLevel: 'write',
		description:
			'Upload the favicon (POST /api/v1/brands/{brandId}/themes/{themeId}/favicon).',
	},
	'brands.themesLogo.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the logo (DELETE /api/v1/brands/{brandId}/themes/{themeId}/logo).',
	},
	'brands.themesLogo.upload': {
		riskLevel: 'write',
		description:
			'Upload the logo (POST /api/v1/brands/{brandId}/themes/{themeId}/logo).',
	},
	'brands.wellKnownUris.get': {
		riskLevel: 'read',
		description: 'Retrieve the well-known URI of a specific brand.',
	},
	'brands.wellKnownUris.list': {
		riskLevel: 'read',
		description: 'Retrieve all the well-known URIs.',
	},
	'brands.wellKnownUrisCustomized.get': {
		riskLevel: 'read',
		description:
			'Retrieve the customized content of the specified well-known URI.',
	},
	'brands.wellKnownUrisCustomized.replace': {
		riskLevel: 'write',
		description: 'Replace the customized well-known URI of the specific path.',
	},
	'captchas.create': {
		riskLevel: 'write',
		description: 'Create a CAPTCHA instance.',
	},
	'captchas.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a CAPTCHA instance.',
	},
	'captchas.get': {
		riskLevel: 'read',
		description: 'Retrieve a CAPTCHA instance.',
	},
	'captchas.list': {
		riskLevel: 'read',
		description: 'List all CAPTCHA instances.',
	},
	'captchas.replace': {
		riskLevel: 'write',
		description: 'Replace a CAPTCHA instance.',
	},
	'captchas.update': {
		riskLevel: 'write',
		description: 'Update a CAPTCHA instance.',
	},
	'clients.roles.assign': {
		riskLevel: 'destructive',
		description: 'Assign a client role.',
	},
	'clients.roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a client role.',
	},
	'clients.roles.get': {
		riskLevel: 'read',
		description: 'Retrieve a client role.',
	},
	'clients.roles.list': {
		riskLevel: 'read',
		description: 'List all client role assignments.',
	},
	'clients.rolesTargetsCatalogApps.assign': {
		riskLevel: 'destructive',
		description: 'Assign a client role app target.',
	},
	'clients.rolesTargetsCatalogApps.assignInstance': {
		riskLevel: 'destructive',
		description: 'Assign a client role app instance target.',
	},
	'clients.rolesTargetsCatalogApps.list': {
		riskLevel: 'read',
		description: 'List all client role app targets.',
	},
	'clients.rolesTargetsCatalogApps.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a client role app target.',
	},
	'clients.rolesTargetsCatalogApps.removeInstance': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a client role app instance target.',
	},
	'clients.rolesTargetsGroups.assign': {
		riskLevel: 'destructive',
		description: 'Assign a client role group target.',
	},
	'clients.rolesTargetsGroups.list': {
		riskLevel: 'read',
		description: 'List all client role group targets.',
	},
	'clients.rolesTargetsGroups.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a client role group target.',
	},
	'deviceAssurances.create': {
		riskLevel: 'destructive',
		description: 'Create a device assurance policy.',
	},
	'deviceAssurances.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a device assurance policy.',
	},
	'deviceAssurances.get': {
		riskLevel: 'read',
		description: 'Retrieve a device assurance policy.',
	},
	'deviceAssurances.list': {
		riskLevel: 'read',
		description: 'List all device assurance policies.',
	},
	'deviceAssurances.replace': {
		riskLevel: 'destructive',
		description: 'Replace a device assurance policy.',
	},
	'deviceIntegrations.activate': {
		riskLevel: 'write',
		description: 'Activate a device integration.',
	},
	'deviceIntegrations.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a device integration.',
	},
	'deviceIntegrations.get': {
		riskLevel: 'read',
		description: 'Retrieve a device integration.',
	},
	'deviceIntegrations.list': {
		riskLevel: 'read',
		description: 'List all device integrations.',
	},
	'devicePostureChecks.create': {
		riskLevel: 'write',
		description: 'Create a device posture check.',
	},
	'devicePostureChecks.default.list': {
		riskLevel: 'read',
		description: 'List all default device posture checks.',
	},
	'devicePostureChecks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a device posture check.',
	},
	'devicePostureChecks.get': {
		riskLevel: 'read',
		description: 'Retrieve a device posture check.',
	},
	'devicePostureChecks.list': {
		riskLevel: 'read',
		description: 'List all device posture checks.',
	},
	'devicePostureChecks.replace': {
		riskLevel: 'write',
		description: 'Replace a device posture check.',
	},
	'devices.activate': {
		riskLevel: 'write',
		description:
			'Activate a device (POST /api/v1/devices/{deviceId}/lifecycle/activate).',
	},
	'devices.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate a device (POST /api/v1/devices/{deviceId}/lifecycle/deactivate).',
	},
	'devices.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a device (DELETE /api/v1/devices/{deviceId}).',
	},
	'devices.get': {
		riskLevel: 'read',
		description: 'Retrieve a device (GET /api/v1/devices/{deviceId}).',
	},
	'devices.list': {
		riskLevel: 'read',
		description: 'List all devices (GET /api/v1/devices).',
	},
	'devices.osAccounts.get': {
		riskLevel: 'read',
		description: 'Retrieve an OS account.',
	},
	'devices.osAccounts.list': {
		riskLevel: 'read',
		description: 'List all OS accounts for a device.',
	},
	'devices.suspend': {
		riskLevel: 'destructive',
		description:
			'Suspend a Device (POST /api/v1/devices/{deviceId}/lifecycle/suspend).',
	},
	'devices.unsuspend': {
		riskLevel: 'destructive',
		description:
			'Unsuspend a Device (POST /api/v1/devices/{deviceId}/lifecycle/unsuspend).',
	},
	'devices.users.list': {
		riskLevel: 'read',
		description: 'List all users for a device.',
	},
	'directories.groupsModify.update': {
		riskLevel: 'write',
		description: 'Update an external directory group membership.',
	},
	'directories.groupsQuery.get': {
		riskLevel: 'read',
		description: 'Retrieve the results of an AD group query.',
	},
	'directories.groupsQuery.submit': {
		riskLevel: 'write',
		description: 'Submit a query for AD Group.',
	},
	'disasterRecovery.startFailback': {
		riskLevel: 'destructive',
		description: 'Start the failback of your org.',
	},
	'disasterRecovery.startFailover': {
		riskLevel: 'destructive',
		description: 'Start the failover of your org.',
	},
	'disasterRecovery.status.get': {
		riskLevel: 'read',
		description: 'Retrieve the disaster recovery status for all domains.',
	},
	'disasterRecovery.status.getByDomain': {
		riskLevel: 'read',
		description: 'Retrieve the disaster recovery status for a domain.',
	},
	'domains.certificate.upsert': {
		riskLevel: 'write',
		description: "Upsert the custom domain's certificate.",
	},
	'domains.create': {
		riskLevel: 'write',
		description: 'Create a custom domain.',
	},
	'domains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom domain.',
	},
	'domains.get': {
		riskLevel: 'read',
		description: 'Retrieve a custom domain.',
	},
	'domains.list': {
		riskLevel: 'read',
		description: 'List all custom domains.',
	},
	'domains.replace': {
		riskLevel: 'write',
		description: "Replace a custom domain's brand.",
	},
	'domains.verify': {
		riskLevel: 'write',
		description: 'Verify a custom domain.',
	},
	'emailDomains.create': {
		riskLevel: 'destructive',
		description: 'Create an email domain.',
	},
	'emailDomains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an email domain.',
	},
	'emailDomains.get': {
		riskLevel: 'read',
		description: 'Retrieve an email domain.',
	},
	'emailDomains.list': {
		riskLevel: 'read',
		description: 'List all email domains.',
	},
	'emailDomains.replace': {
		riskLevel: 'destructive',
		description: 'Replace an email domain.',
	},
	'emailDomains.verify': {
		riskLevel: 'destructive',
		description: 'Verify an email domain.',
	},
	'emailServers.create': {
		riskLevel: 'destructive',
		description: 'Create a custom SMTP server.',
	},
	'emailServers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an SMTP server configuration.',
	},
	'emailServers.get': {
		riskLevel: 'read',
		description: 'Retrieve an SMTP server configuration.',
	},
	'emailServers.list': {
		riskLevel: 'read',
		description: 'List all enrolled SMTP servers.',
	},
	'emailServers.test': {
		riskLevel: 'destructive',
		description: 'Test an SMTP server configuration.',
	},
	'emailServers.update': {
		riskLevel: 'destructive',
		description: 'Update an SMTP server configuration.',
	},
	'eventHooks.activate': {
		riskLevel: 'write',
		description: 'Activate an event hook.',
	},
	'eventHooks.create': {
		riskLevel: 'write',
		description: 'Create an event hook.',
	},
	'eventHooks.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate an event hook.',
	},
	'eventHooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an event hook.',
	},
	'eventHooks.get': {
		riskLevel: 'read',
		description: 'Retrieve an event hook.',
	},
	'eventHooks.list': {
		riskLevel: 'read',
		description: 'List all event hooks.',
	},
	'eventHooks.replace': {
		riskLevel: 'write',
		description: 'Replace an event hook.',
	},
	'eventHooks.verify': {
		riskLevel: 'write',
		description: 'Verify an event hook.',
	},
	'features.dependencies.list': {
		riskLevel: 'read',
		description: 'List all dependencies.',
	},
	'features.dependents.list': {
		riskLevel: 'read',
		description:
			'List all dependents (GET /api/v1/features/{featureId}/dependents).',
	},
	'features.get': {
		riskLevel: 'read',
		description: 'Retrieve a feature (GET /api/v1/features/{featureId}).',
	},
	'features.list': {
		riskLevel: 'read',
		description: 'List all features (GET /api/v1/features).',
	},
	'features.update': {
		riskLevel: 'write',
		description: 'Update a feature lifecycle.',
	},
	'firstPartyAppSettings.get': {
		riskLevel: 'read',
		description: 'Retrieve the Okta application settings.',
	},
	'firstPartyAppSettings.replace': {
		riskLevel: 'write',
		description: 'Replace the Okta application settings.',
	},
	'groups.apps.list': {
		riskLevel: 'read',
		description: 'List all assigned apps.',
	},
	'groups.create': {
		riskLevel: 'write',
		description: 'Add a group (POST /api/v1/groups).',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a group (DELETE /api/v1/groups/{groupId}).',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Retrieve a group (GET /api/v1/groups/{groupId}).',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'List all groups (GET /api/v1/groups).',
	},
	'groups.owners.assign': {
		riskLevel: 'write',
		description: 'Assign a group owner.',
	},
	'groups.owners.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a group owner.',
	},
	'groups.owners.list': {
		riskLevel: 'read',
		description: 'List all group owners.',
	},
	'groups.replace': {
		riskLevel: 'write',
		description: 'Replace a group (PUT /api/v1/groups/{groupId}).',
	},
	'groups.roles.assign': {
		riskLevel: 'destructive',
		description: 'Assign a role to a group.',
	},
	'groups.roles.get': {
		riskLevel: 'read',
		description: 'Retrieve a group role assignment.',
	},
	'groups.roles.list': {
		riskLevel: 'read',
		description: 'List all group role assignments.',
	},
	'groups.roles.unassign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a group role.',
	},
	'groups.rolesTargetsCatalogApps.assign': {
		riskLevel: 'destructive',
		description: 'Assign a group role app target.',
	},
	'groups.rolesTargetsCatalogApps.assignInstance': {
		riskLevel: 'destructive',
		description: 'Assign a group role app instance target.',
	},
	'groups.rolesTargetsCatalogApps.list': {
		riskLevel: 'read',
		description: 'List all group role app targets.',
	},
	'groups.rolesTargetsCatalogApps.unassign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a group role app target.',
	},
	'groups.rolesTargetsCatalogApps.unassignInstance': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a group role app instance target.',
	},
	'groups.rolesTargetsGroups.assign': {
		riskLevel: 'destructive',
		description: 'Assign a group role group target.',
	},
	'groups.rolesTargetsGroups.list': {
		riskLevel: 'read',
		description: 'List all group role group targets.',
	},
	'groups.rolesTargetsGroups.unassign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a group role group target.',
	},
	'groups.rules.activate': {
		riskLevel: 'write',
		description: 'Activate a group rule.',
	},
	'groups.rules.create': {
		riskLevel: 'write',
		description: 'Create a group rule (POST /api/v1/groups/rules).',
	},
	'groups.rules.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a group rule.',
	},
	'groups.rules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a group rule (DELETE /api/v1/groups/rules/{groupRuleId}).',
	},
	'groups.rules.get': {
		riskLevel: 'read',
		description: 'Retrieve a group rule.',
	},
	'groups.rules.list': {
		riskLevel: 'read',
		description: 'List all group rules.',
	},
	'groups.rules.replace': {
		riskLevel: 'write',
		description: 'Replace a group rule.',
	},
	'groups.users.assign': {
		riskLevel: 'write',
		description: 'Assign a user to a group.',
	},
	'groups.users.list': {
		riskLevel: 'read',
		description: 'List all member users.',
	},
	'groups.users.unassign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a user from a group.',
	},
	'hookKeys.create': {
		riskLevel: 'write',
		description: 'Create a key (POST /api/v1/hook-keys).',
	},
	'hookKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a key (DELETE /api/v1/hook-keys/{id}).',
	},
	'hookKeys.get': {
		riskLevel: 'read',
		description: 'Retrieve a key by ID.',
	},
	'hookKeys.list': {
		riskLevel: 'read',
		description: 'List all keys (GET /api/v1/hook-keys).',
	},
	'hookKeys.public.get': {
		riskLevel: 'read',
		description: 'Retrieve a public key.',
	},
	'hookKeys.replace': {
		riskLevel: 'write',
		description: 'Replace a key (PUT /api/v1/hook-keys/{id}).',
	},
	'iam.assigneesUsers.list': {
		riskLevel: 'read',
		description: 'List all users with role assignments.',
	},
	'iam.governance.optIn': {
		riskLevel: 'write',
		description: 'Opt in the Admin Console to entitlement management.',
	},
	'iam.governance.optOut': {
		riskLevel: 'write',
		description: 'Opt out the Admin Console from entitlement management.',
	},
	'iam.governanceBundles.create': {
		riskLevel: 'write',
		description: 'Create a governance bundle.',
	},
	'iam.governanceBundles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a governance bundle.',
	},
	'iam.governanceBundles.get': {
		riskLevel: 'read',
		description: 'Retrieve a governance bundle.',
	},
	'iam.governanceBundles.list': {
		riskLevel: 'read',
		description: 'List all governance bundles.',
	},
	'iam.governanceBundles.replace': {
		riskLevel: 'write',
		description: 'Replace a governance bundle.',
	},
	'iam.governanceBundlesEntitlements.list': {
		riskLevel: 'read',
		description: 'List all entitlements for a governance bundle.',
	},
	'iam.governanceBundlesEntitlementsValues.list': {
		riskLevel: 'read',
		description: 'List all values for a governance bundle entitlement.',
	},
	'iam.governanceOptIn.get': {
		riskLevel: 'read',
		description: 'Retrieve the Admin Console opt-in status.',
	},
	'iam.resourceSets.create': {
		riskLevel: 'write',
		description: 'Create a resource set.',
	},
	'iam.resourceSets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a resource set.',
	},
	'iam.resourceSets.get': {
		riskLevel: 'read',
		description: 'Retrieve a resource set.',
	},
	'iam.resourceSets.list': {
		riskLevel: 'read',
		description: 'List all resource sets.',
	},
	'iam.resourceSets.replace': {
		riskLevel: 'write',
		description: 'Replace a resource set.',
	},
	'iam.resourceSetsBindings.create': {
		riskLevel: 'destructive',
		description: 'Create a role resource set binding.',
	},
	'iam.resourceSetsBindings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a role resource set binding.',
	},
	'iam.resourceSetsBindings.get': {
		riskLevel: 'read',
		description: 'Retrieve a role resource set binding.',
	},
	'iam.resourceSetsBindings.list': {
		riskLevel: 'read',
		description: 'List all role resource set bindings.',
	},
	'iam.resourceSetsBindingsMembers.create': {
		riskLevel: 'destructive',
		description: 'Add more role resource set binding members.',
	},
	'iam.resourceSetsBindingsMembers.get': {
		riskLevel: 'read',
		description: 'Retrieve a role resource set binding member.',
	},
	'iam.resourceSetsBindingsMembers.list': {
		riskLevel: 'read',
		description: 'List all role resource set binding members.',
	},
	'iam.resourceSetsBindingsMembers.unassign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a role resource set binding member.',
	},
	'iam.resourceSetsResources.addMany': {
		riskLevel: 'write',
		description: 'Add more resources to a resource set.',
	},
	'iam.resourceSetsResources.create': {
		riskLevel: 'write',
		description: 'Add a resource set resource with conditions.',
	},
	'iam.resourceSetsResources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a resource set resource.',
	},
	'iam.resourceSetsResources.get': {
		riskLevel: 'read',
		description: 'Retrieve a resource set resource.',
	},
	'iam.resourceSetsResources.list': {
		riskLevel: 'read',
		description: 'List all resource set resources.',
	},
	'iam.resourceSetsResources.replace': {
		riskLevel: 'write',
		description: 'Replace the resource set resource conditions.',
	},
	'iam.roles.create': {
		riskLevel: 'destructive',
		description: 'Create a custom role.',
	},
	'iam.roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom role.',
	},
	'iam.roles.get': {
		riskLevel: 'read',
		description: 'Retrieve a role (GET /api/v1/iam/roles/{roleIdOrLabel}).',
	},
	'iam.roles.list': {
		riskLevel: 'read',
		description: 'List all custom roles.',
	},
	'iam.roles.replace': {
		riskLevel: 'destructive',
		description: 'Replace a custom role.',
	},
	'iam.rolesPermissions.create': {
		riskLevel: 'destructive',
		description: 'Create a custom role permission.',
	},
	'iam.rolesPermissions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom role permission.',
	},
	'iam.rolesPermissions.get': {
		riskLevel: 'read',
		description: 'Retrieve a custom role permission.',
	},
	'iam.rolesPermissions.list': {
		riskLevel: 'read',
		description: 'List all custom role permissions.',
	},
	'iam.rolesPermissions.replace': {
		riskLevel: 'destructive',
		description: 'Replace a custom role permission.',
	},
	'identityProviders.activate': {
		riskLevel: 'write',
		description:
			'Activate an IdP (POST /api/v1/idps/{idpId}/lifecycle/activate).',
	},
	'identityProviders.create': {
		riskLevel: 'destructive',
		description: 'Create an IdP (POST /api/v1/idps).',
	},
	'identityProviders.credentialsCsrs.generate': {
		riskLevel: 'write',
		description: 'Generate a certificate signing request.',
	},
	'identityProviders.credentialsCsrs.get': {
		riskLevel: 'read',
		description: 'Retrieve a certificate signing request.',
	},
	'identityProviders.credentialsCsrs.list': {
		riskLevel: 'read',
		description: 'List all certificate signing requests.',
	},
	'identityProviders.credentialsCsrs.publish': {
		riskLevel: 'destructive',
		description: 'Publish a certificate signing request.',
	},
	'identityProviders.credentialsCsrs.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke a certificate signing request.',
	},
	'identityProviders.credentialsKeys.clone': {
		riskLevel: 'destructive',
		description: 'Clone a signing key credential for IdP.',
	},
	'identityProviders.credentialsKeys.create': {
		riskLevel: 'destructive',
		description: 'Create an IdP key credential.',
	},
	'identityProviders.credentialsKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an IdP key credential.',
	},
	'identityProviders.credentialsKeys.generate': {
		riskLevel: 'destructive',
		description: 'Generate a new signing key credential for IdP.',
	},
	'identityProviders.credentialsKeys.get': {
		riskLevel: 'read',
		description: 'Retrieve a signing key credential for IdP.',
	},
	'identityProviders.credentialsKeys.list': {
		riskLevel: 'read',
		description: 'List all signing key credentials for IdP.',
	},
	'identityProviders.credentialsKeys.replace': {
		riskLevel: 'destructive',
		description: 'Replace an IdP key credential.',
	},
	'identityProviders.credentialsKeysActive.list': {
		riskLevel: 'read',
		description: 'List the active signing key credential for IdP.',
	},
	'identityProviders.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate an IdP (POST /api/v1/idps/{idpId}/lifecycle/deactivate).',
	},
	'identityProviders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an IdP (DELETE /api/v1/idps/{idpId}).',
	},
	'identityProviders.get': {
		riskLevel: 'read',
		description: 'Retrieve an IdP (GET /api/v1/idps/{idpId}).',
	},
	'identityProviders.list': {
		riskLevel: 'read',
		description: 'List all IdPs (GET /api/v1/idps).',
	},
	'identityProviders.orgCredentialKeys.get': {
		riskLevel: 'read',
		description: 'Retrieve an IdP key credential.',
	},
	'identityProviders.orgCredentialKeys.list': {
		riskLevel: 'read',
		description: 'List all IdP key credentials.',
	},
	'identityProviders.replace': {
		riskLevel: 'destructive',
		description: 'Replace an IdP (PUT /api/v1/idps/{idpId}).',
	},
	'identityProviders.users.get': {
		riskLevel: 'read',
		description: 'Retrieve a user for IdP.',
	},
	'identityProviders.users.link': {
		riskLevel: 'write',
		description:
			'Link a user to IdP (POST /api/v1/idps/{idpId}/users/{userId}).',
	},
	'identityProviders.users.list': {
		riskLevel: 'read',
		description: 'List all users for IdP.',
	},
	'identityProviders.users.unlink': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unlink a user from IdP.',
	},
	'identityProviders.usersCredentialsTokens.revealAll': {
		riskLevel: 'destructive',
		description: 'List all tokens from OIDC IdP.',
	},
	'identitySources.groups.create': {
		riskLevel: 'write',
		description: 'Create an identity source group.',
	},
	'identitySources.groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an identity source group.',
	},
	'identitySources.groups.get': {
		riskLevel: 'read',
		description: 'Retrieve an identity source group.',
	},
	'identitySources.groups.update': {
		riskLevel: 'write',
		description: 'Update an identity source group.',
	},
	'identitySources.groupsMembership.create': {
		riskLevel: 'write',
		description: 'Create the memberships for the given identity source group.',
	},
	'identitySources.groupsMembership.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the memberships for the specified identity source group.',
	},
	'identitySources.groupsMembership.get': {
		riskLevel: 'read',
		description:
			'Retrieve the memberships for the given identity source group.',
	},
	'identitySources.sessions.create': {
		riskLevel: 'destructive',
		description: 'Create an identity source session.',
	},
	'identitySources.sessions.get': {
		riskLevel: 'read',
		description: 'Retrieve an identity source session.',
	},
	'identitySources.sessions.startImport': {
		riskLevel: 'write',
		description: 'Start the import from the identity source.',
	},
	'identitySources.sessionsBulkDelete.upload': {
		riskLevel: 'destructive',
		description: 'Upload the data to be deleted in Okta.',
	},
	'identitySources.sessionsBulkGroupMembershipsDelete.upload': {
		riskLevel: 'destructive',
		description: 'Upload the group memberships to be deleted in Okta.',
	},
	'identitySources.sessionsBulkGroupMembershipsUpsert.upload': {
		riskLevel: 'write',
		description: 'Upload the group memberships to be upserted in Okta.',
	},
	'identitySources.sessionsBulkGroupsDelete.upload': {
		riskLevel: 'destructive',
		description: 'Upload the group external IDs to be deleted in Okta.',
	},
	'identitySources.sessionsBulkGroupsUpsert.upload': {
		riskLevel: 'write',
		description:
			'Upload the group profiles without memberships to be upserted in Okta.',
	},
	'identitySources.sessionsBulkUpsert.upload': {
		riskLevel: 'write',
		description: 'Upload the data to be upserted in Okta.',
	},
	'identitySources.users.create': {
		riskLevel: 'write',
		description: 'Create an identity source user.',
	},
	'identitySources.users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an identity source user.',
	},
	'identitySources.users.get': {
		riskLevel: 'read',
		description: 'Retrieve an identity source user.',
	},
	'identitySources.users.replace': {
		riskLevel: 'write',
		description: 'Replace an existing identity source user.',
	},
	'identitySources.users.update': {
		riskLevel: 'write',
		description: 'Update an identity source user.',
	},
	'inlineHooks.activate': {
		riskLevel: 'write',
		description: 'Activate an inline hook.',
	},
	'inlineHooks.create': {
		riskLevel: 'write',
		description: 'Create an inline hook.',
	},
	'inlineHooks.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate an inline hook.',
	},
	'inlineHooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an inline hook.',
	},
	'inlineHooks.execute': {
		riskLevel: 'write',
		description: 'Execute an inline hook.',
	},
	'inlineHooks.get': {
		riskLevel: 'read',
		description: 'Retrieve an inline hook.',
	},
	'inlineHooks.list': {
		riskLevel: 'read',
		description: 'List all inline hooks.',
	},
	'inlineHooks.replace': {
		riskLevel: 'write',
		description: 'Replace an inline hook.',
	},
	'inlineHooks.update': {
		riskLevel: 'write',
		description: 'Update an inline hook.',
	},
	'logStreams.activate': {
		riskLevel: 'write',
		description: 'Activate a log stream.',
	},
	'logStreams.create': {
		riskLevel: 'write',
		description: 'Create a log stream (POST /api/v1/logStreams).',
	},
	'logStreams.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a log stream.',
	},
	'logStreams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a log stream (DELETE /api/v1/logStreams/{logStreamId}).',
	},
	'logStreams.get': {
		riskLevel: 'read',
		description: 'Retrieve a log stream.',
	},
	'logStreams.list': {
		riskLevel: 'read',
		description: 'List all log streams.',
	},
	'logStreams.replace': {
		riskLevel: 'write',
		description: 'Replace a log stream.',
	},
	'mappings.get': {
		riskLevel: 'read',
		description: 'Retrieve a profile mapping.',
	},
	'mappings.list': {
		riskLevel: 'read',
		description: 'List all profile mappings.',
	},
	'mappings.update': {
		riskLevel: 'write',
		description: 'Update a profile mapping.',
	},
	'meta.schemasAppsDefault.get': {
		riskLevel: 'read',
		description: 'Retrieve the default app user schema for an app.',
	},
	'meta.schemasAppsDefault.update': {
		riskLevel: 'write',
		description: 'Update the app user profile schema for an app.',
	},
	'meta.schemasGroupDefault.get': {
		riskLevel: 'read',
		description: 'Retrieve the default group schema.',
	},
	'meta.schemasGroupDefault.update': {
		riskLevel: 'write',
		description: 'Update the group profile schema.',
	},
	'meta.schemasLogStream.get': {
		riskLevel: 'read',
		description: 'Retrieve the log stream schema for the schema type.',
	},
	'meta.schemasLogStream.list': {
		riskLevel: 'read',
		description: 'List the log stream schemas.',
	},
	'meta.schemasUser.get': {
		riskLevel: 'read',
		description: 'Retrieve a user schema.',
	},
	'meta.schemasUser.update': {
		riskLevel: 'write',
		description: 'Update a user schema.',
	},
	'meta.schemasUserLinkedObjects.create': {
		riskLevel: 'write',
		description: 'Create a linked object definition.',
	},
	'meta.schemasUserLinkedObjects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a linked object definition.',
	},
	'meta.schemasUserLinkedObjects.get': {
		riskLevel: 'read',
		description: 'Retrieve a linked object definition.',
	},
	'meta.schemasUserLinkedObjects.list': {
		riskLevel: 'read',
		description: 'List all linked object definitions.',
	},
	'meta.typesUser.create': {
		riskLevel: 'write',
		description: 'Create a user type (POST /api/v1/meta/types/user).',
	},
	'meta.typesUser.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a user type (DELETE /api/v1/meta/types/user/{typeId}).',
	},
	'meta.typesUser.get': {
		riskLevel: 'read',
		description: 'Retrieve a user type.',
	},
	'meta.typesUser.list': {
		riskLevel: 'read',
		description: 'List all user types (GET /api/v1/meta/types/user).',
	},
	'meta.typesUser.replace': {
		riskLevel: 'write',
		description: 'Replace a user type (PUT /api/v1/meta/types/user/{typeId}).',
	},
	'meta.typesUser.update': {
		riskLevel: 'write',
		description: 'Update a user type (POST /api/v1/meta/types/user/{typeId}).',
	},
	'meta.uischemas.create': {
		riskLevel: 'write',
		description: 'Create a UI schema (POST /api/v1/meta/uischemas).',
	},
	'meta.uischemas.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a UI schema (DELETE /api/v1/meta/uischemas/{id}).',
	},
	'meta.uischemas.get': {
		riskLevel: 'read',
		description: 'Retrieve a UI schema.',
	},
	'meta.uischemas.list': {
		riskLevel: 'read',
		description: 'List all UI schemas (GET /api/v1/meta/uischemas).',
	},
	'meta.uischemas.replace': {
		riskLevel: 'write',
		description: 'Replace a UI schema (PUT /api/v1/meta/uischemas/{id}).',
	},
	'networkZones.activate': {
		riskLevel: 'write',
		description: 'Activate a network zone.',
	},
	'networkZones.create': {
		riskLevel: 'write',
		description: 'Create a network zone.',
	},
	'networkZones.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a network zone.',
	},
	'networkZones.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a network zone.',
	},
	'networkZones.get': {
		riskLevel: 'read',
		description: 'Retrieve a network zone.',
	},
	'networkZones.list': {
		riskLevel: 'read',
		description: 'List all network zones.',
	},
	'networkZones.replace': {
		riskLevel: 'write',
		description: 'Replace a network zone.',
	},
	'oktaServiceAccounts.create': {
		riskLevel: 'write',
		description: 'Create an Okta managed user account.',
	},
	'oktaServiceAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Okta managed user account.',
	},
	'oktaServiceAccounts.get': {
		riskLevel: 'read',
		description: 'Retrieve an Okta managed user account.',
	},
	'oktaServiceAccounts.list': {
		riskLevel: 'read',
		description: 'List all Okta managed user accounts.',
	},
	'oktaServiceAccounts.update': {
		riskLevel: 'write',
		description: 'Update an Okta managed user account.',
	},
	'org.captcha.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the org-wide CAPTCHA settings.',
	},
	'org.captcha.get': {
		riskLevel: 'read',
		description: 'Retrieve the org-wide CAPTCHA settings.',
	},
	'org.captcha.replace': {
		riskLevel: 'write',
		description: 'Replace the org-wide CAPTCHA settings.',
	},
	'org.contacts.get': {
		riskLevel: 'read',
		description: 'Retrieve the contact type user.',
	},
	'org.contacts.list': {
		riskLevel: 'read',
		description: 'List all org contact types.',
	},
	'org.contacts.replace': {
		riskLevel: 'write',
		description: 'Replace the contact type user.',
	},
	'org.emailBouncesRemoveList.createMany': {
		riskLevel: 'destructive',
		description: 'Remove bounced emails.',
	},
	'org.factorsYubikeyTokenTokens.get': {
		riskLevel: 'read',
		description: 'Retrieve a YubiKey OTP token.',
	},
	'org.factorsYubikeyTokenTokens.list': {
		riskLevel: 'read',
		description: 'List all YubiKey OTP tokens.',
	},
	'org.factorsYubikeyTokenTokens.upload': {
		riskLevel: 'destructive',
		description: 'Upload a YubiKey OTP seed.',
	},
	'org.get': {
		riskLevel: 'read',
		description: 'Retrieve the Org general settings.',
	},
	'org.orgSettingsThirdPartyAdminSetting.get': {
		riskLevel: 'read',
		description: 'Retrieve the org third-party admin setting.',
	},
	'org.orgSettingsThirdPartyAdminSetting.update': {
		riskLevel: 'write',
		description: 'Update the org third-party admin setting.',
	},
	'org.preferences.get': {
		riskLevel: 'read',
		description: 'Retrieve the org preferences.',
	},
	'org.preferencesHideEndUserFooter.set': {
		riskLevel: 'write',
		description: 'Set the hide dashboard footer preference.',
	},
	'org.preferencesShowEndUserFooter.set': {
		riskLevel: 'write',
		description: 'Set the show dashboard footer preference.',
	},
	'org.privacyAerial.get': {
		riskLevel: 'read',
		description: 'Retrieve Okta Aerial consent for your org.',
	},
	'org.privacyAerial.grant': {
		riskLevel: 'write',
		description: 'Grant Okta Aerial access to your org.',
	},
	'org.privacyAerial.revoke': {
		riskLevel: 'destructive',
		description: 'Revoke Okta Aerial access to your org.',
	},
	'org.privacyOktaCommunication.get': {
		riskLevel: 'read',
		description: 'Retrieve the Okta communication settings.',
	},
	'org.privacyOktaCommunication.optIn': {
		riskLevel: 'write',
		description: 'Opt in to Okta user communication emails.',
	},
	'org.privacyOktaCommunication.optOut': {
		riskLevel: 'write',
		description: 'Opt out of Okta user communication emails.',
	},
	'org.privacyOktaSupport.get': {
		riskLevel: 'read',
		description: 'Retrieve the Okta Support settings.',
	},
	'org.privacyOktaSupportCases.list': {
		riskLevel: 'read',
		description: 'List all Okta Support cases.',
	},
	'org.privacyOktaSupportCases.update': {
		riskLevel: 'write',
		description: 'Update an Okta Support case.',
	},
	'org.replace': {
		riskLevel: 'write',
		description: 'Replace the Org general settings.',
	},
	'org.settingsAutoAssignAdminAppSetting.get': {
		riskLevel: 'read',
		description: 'Retrieve the Okta Admin Console assignment setting.',
	},
	'org.settingsAutoAssignAdminAppSetting.update': {
		riskLevel: 'write',
		description: 'Update the Okta Admin Console assignment setting.',
	},
	'org.settingsClientPrivilegesSetting.assign': {
		riskLevel: 'destructive',
		description: 'Assign the default public client app role setting.',
	},
	'org.settingsClientPrivilegesSetting.get': {
		riskLevel: 'read',
		description: 'Retrieve the default public client app role setting.',
	},
	'org.update': {
		riskLevel: 'write',
		description: 'Update the Org general settings.',
	},
	'orgs.create': {
		riskLevel: 'write',
		description: 'Create an org (POST /api/v1/orgs).',
	},
	'policies.activate': {
		riskLevel: 'destructive',
		description:
			'Activate a policy (POST /api/v1/policies/{policyId}/lifecycle/activate).',
	},
	'policies.clone': {
		riskLevel: 'destructive',
		description: 'Clone an existing policy.',
	},
	'policies.create': {
		riskLevel: 'destructive',
		description: 'Create a policy (POST /api/v1/policies).',
	},
	'policies.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate a policy (POST /api/v1/policies/{policyId}/lifecycle/deactivate).',
	},
	'policies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a policy (DELETE /api/v1/policies/{policyId}).',
	},
	'policies.get': {
		riskLevel: 'read',
		description: 'Retrieve a policy (GET /api/v1/policies/{policyId}).',
	},
	'policies.list': {
		riskLevel: 'read',
		description: 'List all policies (GET /api/v1/policies).',
	},
	'policies.mappings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a policy resource mapping.',
	},
	'policies.mappings.get': {
		riskLevel: 'read',
		description: 'Retrieve a policy resource mapping.',
	},
	'policies.mappings.list': {
		riskLevel: 'read',
		description: 'List all resources mapped to a policy.',
	},
	'policies.mappings.map': {
		riskLevel: 'destructive',
		description: 'Map a resource to a policy.',
	},
	'policies.replace': {
		riskLevel: 'destructive',
		description: 'Replace a policy (PUT /api/v1/policies/{policyId}).',
	},
	'policies.rules.activate': {
		riskLevel: 'destructive',
		description: 'Activate a policy rule.',
	},
	'policies.rules.create': {
		riskLevel: 'destructive',
		description: 'Create a policy rule.',
	},
	'policies.rules.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a policy rule.',
	},
	'policies.rules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a policy rule.',
	},
	'policies.rules.get': {
		riskLevel: 'read',
		description: 'Retrieve a policy rule.',
	},
	'policies.rules.list': {
		riskLevel: 'read',
		description: 'List all policy rules.',
	},
	'policies.rules.replace': {
		riskLevel: 'destructive',
		description: 'Replace a policy rule.',
	},
	'policies.simulate.create': {
		riskLevel: 'destructive',
		description: 'Create a policy simulation.',
	},
	'principalRateLimits.create': {
		riskLevel: 'write',
		description: 'Create a principal rate limit.',
	},
	'principalRateLimits.get': {
		riskLevel: 'read',
		description: 'Retrieve a principal rate limit.',
	},
	'principalRateLimits.list': {
		riskLevel: 'read',
		description: 'List all principal rate limits.',
	},
	'principalRateLimits.replace': {
		riskLevel: 'write',
		description: 'Replace a principal rate limit.',
	},
	'pushProviders.create': {
		riskLevel: 'write',
		description: 'Create a push provider.',
	},
	'pushProviders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a push provider.',
	},
	'pushProviders.get': {
		riskLevel: 'read',
		description: 'Retrieve a push provider.',
	},
	'pushProviders.list': {
		riskLevel: 'read',
		description: 'List all push providers.',
	},
	'pushProviders.replace': {
		riskLevel: 'write',
		description: 'Replace a push provider.',
	},
	'rateLimitSettings.adminNotifications.get': {
		riskLevel: 'read',
		description: 'Retrieve the rate limit admin notification settings.',
	},
	'rateLimitSettings.adminNotifications.replace': {
		riskLevel: 'write',
		description: 'Replace the rate limit admin notification settings.',
	},
	'rateLimitSettings.perClient.get': {
		riskLevel: 'read',
		description: 'Retrieve the per-client rate limit settings.',
	},
	'rateLimitSettings.perClient.replace': {
		riskLevel: 'write',
		description: 'Replace the per-client rate limit settings.',
	},
	'rateLimitSettings.warningThreshold.get': {
		riskLevel: 'read',
		description: 'Retrieve the rate limit warning threshold percentage.',
	},
	'rateLimitSettings.warningThreshold.replace': {
		riskLevel: 'write',
		description: 'Replace the rate limit warning threshold percentage.',
	},
	'realmAssignments.activate': {
		riskLevel: 'write',
		description: 'Activate a realm assignment.',
	},
	'realmAssignments.create': {
		riskLevel: 'write',
		description: 'Create a realm assignment.',
	},
	'realmAssignments.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a realm assignment.',
	},
	'realmAssignments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a realm assignment.',
	},
	'realmAssignments.get': {
		riskLevel: 'read',
		description: 'Retrieve a realm assignment.',
	},
	'realmAssignments.list': {
		riskLevel: 'read',
		description: 'List all realm assignments.',
	},
	'realmAssignments.operations.execute': {
		riskLevel: 'write',
		description: 'Execute a realm assignment.',
	},
	'realmAssignments.operations.list': {
		riskLevel: 'read',
		description: 'List all realm assignment operations.',
	},
	'realmAssignments.replace': {
		riskLevel: 'write',
		description: 'Replace a realm assignment.',
	},
	'realms.create': {
		riskLevel: 'write',
		description: 'Create a realm (POST /api/v1/realms).',
	},
	'realms.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a realm (DELETE /api/v1/realms/{realmId}).',
	},
	'realms.get': {
		riskLevel: 'read',
		description: 'Retrieve a realm (GET /api/v1/realms/{realmId}).',
	},
	'realms.list': {
		riskLevel: 'read',
		description: 'List all realms (GET /api/v1/realms).',
	},
	'realms.replace': {
		riskLevel: 'write',
		description: 'Replace the realm profile.',
	},
	'roles.subscriptions.get': {
		riskLevel: 'read',
		description: 'Retrieve a subscription for a role.',
	},
	'roles.subscriptions.list': {
		riskLevel: 'read',
		description: 'List all subscriptions for a role.',
	},
	'roles.subscriptions.subscribe': {
		riskLevel: 'destructive',
		description: 'Subscribe a role to a specific notification type.',
	},
	'roles.subscriptions.unsubscribe': {
		riskLevel: 'destructive',
		description: 'Unsubscribe a role from a specific notification type.',
	},
	'securityEvents.publish': {
		riskLevel: 'destructive',
		description: 'Publish a security event token.',
	},
	'securityEventsProviders.activate': {
		riskLevel: 'write',
		description: 'Activate a security events provider.',
	},
	'securityEventsProviders.create': {
		riskLevel: 'write',
		description: 'Create a security events provider.',
	},
	'securityEventsProviders.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a security events provider.',
	},
	'securityEventsProviders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a security events provider.',
	},
	'securityEventsProviders.get': {
		riskLevel: 'read',
		description: 'Retrieve the security events provider.',
	},
	'securityEventsProviders.list': {
		riskLevel: 'read',
		description: 'List all security events providers.',
	},
	'securityEventsProviders.replace': {
		riskLevel: 'write',
		description: 'Replace a security events provider.',
	},
	'serviceAccounts.create': {
		riskLevel: 'write',
		description: 'Create an app service account.',
	},
	'serviceAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an app service account.',
	},
	'serviceAccounts.get': {
		riskLevel: 'read',
		description: 'Retrieve an app service account.',
	},
	'serviceAccounts.list': {
		riskLevel: 'read',
		description: 'List all app service accounts.',
	},
	'serviceAccounts.update': {
		riskLevel: 'write',
		description: 'Update an existing app service account.',
	},
	'sessions.get': {
		riskLevel: 'read',
		description: 'Retrieve a session (GET /api/v1/sessions/{sessionId}).',
	},
	'sessions.refresh': {
		riskLevel: 'destructive',
		description:
			'Refresh a session (POST /api/v1/sessions/{sessionId}/lifecycle/refresh).',
	},
	'sessions.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke a session (DELETE /api/v1/sessions/{sessionId}).',
	},
	'ssf.stream.create': {
		riskLevel: 'write',
		description: 'Create an SSF stream.',
	},
	'ssf.stream.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an SSF stream.',
	},
	'ssf.stream.list': {
		riskLevel: 'read',
		description: 'Retrieve the SSF stream configuration(s).',
	},
	'ssf.stream.replace': {
		riskLevel: 'write',
		description: 'Replace an SSF stream.',
	},
	'ssf.stream.update': {
		riskLevel: 'write',
		description: 'Update an SSF stream.',
	},
	'ssf.streamStatus.get': {
		riskLevel: 'read',
		description: 'Retrieve the SSF stream status.',
	},
	'ssf.streamVerification.verify': {
		riskLevel: 'write',
		description: 'Verify an SSF stream.',
	},
	'systemLog.list': {
		riskLevel: 'read',
		description: 'List all System Log events.',
	},
	'telephonyProviders.activate': {
		riskLevel: 'destructive',
		description: 'Activate a custom telephony provider.',
	},
	'telephonyProviders.create': {
		riskLevel: 'destructive',
		description: 'Create a custom telephony provider.',
	},
	'telephonyProviders.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a custom telephony provider.',
	},
	'telephonyProviders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom telephony provider.',
	},
	'telephonyProviders.get': {
		riskLevel: 'read',
		description: 'Retrieve a custom telephony provider.',
	},
	'telephonyProviders.list': {
		riskLevel: 'read',
		description: 'List all custom telephony providers.',
	},
	'telephonyProviders.setAsPrimary': {
		riskLevel: 'destructive',
		description:
			'Set a custom telephony provider as a primary telephony provider.',
	},
	'telephonyProviders.test.send': {
		riskLevel: 'destructive',
		description: 'Send a test message from a custom telephony provider.',
	},
	'telephonyProviders.update': {
		riskLevel: 'destructive',
		description: 'Update a custom telephony provider credential.',
	},
	'templates.sms.create': {
		riskLevel: 'write',
		description: 'Create an SMS template.',
	},
	'templates.sms.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an SMS template.',
	},
	'templates.sms.get': {
		riskLevel: 'read',
		description: 'Retrieve an SMS template.',
	},
	'templates.sms.list': {
		riskLevel: 'read',
		description: 'List all SMS templates.',
	},
	'templates.sms.replace': {
		riskLevel: 'write',
		description: 'Replace an SMS template.',
	},
	'templates.sms.update': {
		riskLevel: 'write',
		description: 'Update an SMS template.',
	},
	'threats.configuration.get': {
		riskLevel: 'read',
		description: 'Retrieve the ThreatInsight configuration.',
	},
	'threats.configuration.update': {
		riskLevel: 'write',
		description: 'Update the ThreatInsight configuration.',
	},
	'trustedOrigins.activate': {
		riskLevel: 'destructive',
		description: 'Activate a trusted origin.',
	},
	'trustedOrigins.create': {
		riskLevel: 'destructive',
		description: 'Create a trusted origin.',
	},
	'trustedOrigins.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a trusted origin.',
	},
	'trustedOrigins.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a trusted origin.',
	},
	'trustedOrigins.get': {
		riskLevel: 'read',
		description: 'Retrieve a trusted origin.',
	},
	'trustedOrigins.list': {
		riskLevel: 'read',
		description: 'List all trusted origins.',
	},
	'trustedOrigins.replace': {
		riskLevel: 'destructive',
		description: 'Replace a trusted origin.',
	},
	'userLockoutSettings.get': {
		riskLevel: 'read',
		description: 'Retrieve the user lockout settings.',
	},
	'userLockoutSettings.replace': {
		riskLevel: 'write',
		description: 'Replace the user lockout settings.',
	},
	'users.activate': {
		riskLevel: 'destructive',
		description:
			'Activate a user (POST /api/v1/users/{id}/lifecycle/activate).',
	},
	'users.appLinks.list': {
		riskLevel: 'read',
		description: 'List all assigned app links.',
	},
	'users.authenticatorEnrollments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an authenticator enrollment.',
	},
	'users.authenticatorEnrollments.get': {
		riskLevel: 'read',
		description: 'Retrieve an authenticator enrollment.',
	},
	'users.authenticatorEnrollments.list': {
		riskLevel: 'read',
		description: 'List all authenticator enrollments.',
	},
	'users.authenticatorEnrollmentsPhone.create': {
		riskLevel: 'write',
		description: 'Create an auto-activated Phone authenticator enrollment.',
	},
	'users.authenticatorEnrollmentsTac.create': {
		riskLevel: 'write',
		description: 'Create an auto-activated TAC authenticator enrollment.',
	},
	'users.blocks.list': {
		riskLevel: 'read',
		description: 'List all user blocks.',
	},
	'users.classification.get': {
		riskLevel: 'read',
		description: "Retrieve a user's classification.",
	},
	'users.classification.replace': {
		riskLevel: 'write',
		description: "Replace the user's classification.",
	},
	'users.clients.list': {
		riskLevel: 'read',
		description: 'List all clients (GET /api/v1/users/{userId}/clients).',
	},
	'users.clientsGrants.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke all grants for a client.',
	},
	'users.clientsGrants.list': {
		riskLevel: 'read',
		description: 'List all grants for a client.',
	},
	'users.clientsTokens.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke all refresh tokens for a client.',
	},
	'users.clientsTokens.get': {
		riskLevel: 'read',
		description: 'Retrieve a refresh token for a client.',
	},
	'users.clientsTokens.list': {
		riskLevel: 'read',
		description: 'List all refresh tokens for a client.',
	},
	'users.clientsTokens.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke a token for a client.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Create a user (POST /api/v1/users).',
	},
	'users.credentials.changePassword': {
		riskLevel: 'destructive',
		description:
			'Update password (POST /api/v1/users/{userId}/credentials/change_password).',
	},
	'users.credentials.changeRecoveryQuestion': {
		riskLevel: 'write',
		description: 'Update recovery question.',
	},
	'users.credentialsForgotPassword.recover': {
		riskLevel: 'destructive',
		description: 'Start forgot password flow.',
	},
	'users.credentialsForgotPasswordRecoveryQuestion.recover': {
		riskLevel: 'destructive',
		description: 'Reset password with recovery question.',
	},
	'users.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate a user (POST /api/v1/users/{id}/lifecycle/deactivate).',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a user (DELETE /api/v1/users/{id}).',
	},
	'users.devices.list': {
		riskLevel: 'read',
		description: 'List all devices for an enrolled user.',
	},
	'users.expirePassword': {
		riskLevel: 'destructive',
		description:
			'Expire the password (POST /api/v1/users/{id}/lifecycle/expire_password).',
	},
	'users.expirePasswordWithTempPassword': {
		riskLevel: 'destructive',
		description: 'Expire the password with a temporary password.',
	},
	'users.factors.activate': {
		riskLevel: 'destructive',
		description:
			'Activate a factor (POST /api/v1/users/{userId}/factors/{factorId}/lifecycle/activate).',
	},
	'users.factors.enroll': {
		riskLevel: 'destructive',
		description: 'Enroll a factor (POST /api/v1/users/{userId}/factors).',
	},
	'users.factors.get': {
		riskLevel: 'read',
		description:
			'Retrieve a factor (GET /api/v1/users/{userId}/factors/{factorId}).',
	},
	'users.factors.list': {
		riskLevel: 'read',
		description: 'List all enrolled factors.',
	},
	'users.factors.resend': {
		riskLevel: 'destructive',
		description: 'Resend a factor enrollment.',
	},
	'users.factors.unenroll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Unenroll a factor (DELETE /api/v1/users/{userId}/factors/{factorId}).',
	},
	'users.factors.verify': {
		riskLevel: 'destructive',
		description:
			'Verify a factor (POST /api/v1/users/{userId}/factors/{factorId}/verify).',
	},
	'users.factorsCatalog.list': {
		riskLevel: 'read',
		description: 'List all supported factors.',
	},
	'users.factorsQuestions.list': {
		riskLevel: 'read',
		description: 'List all supported security questions.',
	},
	'users.factorsTransactions.get': {
		riskLevel: 'read',
		description: 'Retrieve a factor transaction status.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieve a user (GET /api/v1/users/{id}).',
	},
	'users.grants.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke all user grants.',
	},
	'users.grants.get': {
		riskLevel: 'read',
		description: 'Retrieve a user grant.',
	},
	'users.grants.list': {
		riskLevel: 'read',
		description: 'List all user grants.',
	},
	'users.grants.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke a user grant (DELETE /api/v1/users/{userId}/grants/{grantId}).',
	},
	'users.groups.list': {
		riskLevel: 'read',
		description: 'List all groups (GET /api/v1/users/{id}/groups).',
	},
	'users.idps.list': {
		riskLevel: 'read',
		description: 'List all IdPs for user.',
	},
	'users.linkedObjects.assign': {
		riskLevel: 'write',
		description: 'Assign a linked object value for primary.',
	},
	'users.linkedObjects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a linked object value.',
	},
	'users.linkedObjects.list': {
		riskLevel: 'read',
		description:
			'List the primary or all of the associated linked object values.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List all users (GET /api/v1/users).',
	},
	'users.reactivate': {
		riskLevel: 'destructive',
		description:
			'Reactivate a user (POST /api/v1/users/{id}/lifecycle/reactivate).',
	},
	'users.replace': {
		riskLevel: 'write',
		description: 'Replace a user (PUT /api/v1/users/{id}).',
	},
	'users.resetFactors': {
		riskLevel: 'destructive',
		description:
			'Reset the factors (POST /api/v1/users/{id}/lifecycle/reset_factors).',
	},
	'users.resetPassword': {
		riskLevel: 'destructive',
		description:
			'Reset a password (POST /api/v1/users/{id}/lifecycle/reset_password).',
	},
	'users.risk.get': {
		riskLevel: 'read',
		description: "Retrieve the user's risk.",
	},
	'users.risk.upsert': {
		riskLevel: 'write',
		description: "Upsert the user's risk.",
	},
	'users.roleGovernanceGrants.get': {
		riskLevel: 'read',
		description: 'Retrieve a user role governance source.',
	},
	'users.roleGovernanceGrants.list': {
		riskLevel: 'read',
		description: 'Retrieve all user role governance sources.',
	},
	'users.roles.assign': {
		riskLevel: 'destructive',
		description: 'Assign a user role (POST /api/v1/users/{userId}/roles).',
	},
	'users.roles.get': {
		riskLevel: 'read',
		description: 'Retrieve a user role assignment.',
	},
	'users.roles.list': {
		riskLevel: 'read',
		description: 'List all user role assignments.',
	},
	'users.roles.unassign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a user role.',
	},
	'users.rolesGovernanceResources.get': {
		riskLevel: 'read',
		description: 'Retrieve the user role governance source resources.',
	},
	'users.rolesTargets.get': {
		riskLevel: 'read',
		description: 'Retrieve a role target by assignment type.',
	},
	'users.rolesTargetsCatalogApps.assign': {
		riskLevel: 'destructive',
		description: 'Assign an admin role app target.',
	},
	'users.rolesTargetsCatalogApps.assignAll': {
		riskLevel: 'destructive',
		description: 'Assign all apps as target to admin role.',
	},
	'users.rolesTargetsCatalogApps.assignInstance': {
		riskLevel: 'destructive',
		description: 'Assign an admin role app instance target.',
	},
	'users.rolesTargetsCatalogApps.list': {
		riskLevel: 'read',
		description: 'List all admin role app targets.',
	},
	'users.rolesTargetsCatalogApps.unassign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign an admin role app target.',
	},
	'users.rolesTargetsCatalogApps.unassignInstance': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign an admin role app instance target.',
	},
	'users.rolesTargetsGroups.assign': {
		riskLevel: 'destructive',
		description: 'Assign an admin role group target.',
	},
	'users.rolesTargetsGroups.list': {
		riskLevel: 'read',
		description: 'List all admin role group targets.',
	},
	'users.rolesTargetsGroups.unassign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign an admin role group target.',
	},
	'users.sessions.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke all user sessions.',
	},
	'users.subscriptions.get': {
		riskLevel: 'read',
		description: 'Retrieve a subscription for a user.',
	},
	'users.subscriptions.list': {
		riskLevel: 'read',
		description: 'List all subscriptions for a user.',
	},
	'users.subscriptions.subscribe': {
		riskLevel: 'write',
		description: 'Subscribe a user to a specific notification type.',
	},
	'users.subscriptions.unsubscribe': {
		riskLevel: 'write',
		description: 'Unsubscribe a user from a specific notification type.',
	},
	'users.suspend': {
		riskLevel: 'destructive',
		description: 'Suspend a user (POST /api/v1/users/{id}/lifecycle/suspend).',
	},
	'users.unlock': {
		riskLevel: 'destructive',
		description: 'Unlock a user (POST /api/v1/users/{id}/lifecycle/unlock).',
	},
	'users.unsuspend': {
		riskLevel: 'destructive',
		description:
			'Unsuspend a user (POST /api/v1/users/{id}/lifecycle/unsuspend).',
	},
	'users.update': {
		riskLevel: 'write',
		description: 'Update a user (POST /api/v1/users/{id}).',
	},
	'webauthnPreregistrations.activate': {
		riskLevel: 'destructive',
		description: 'Activate a preregistered WebAuthn factor.',
	},
	'webauthnPreregistrations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a WebAuthn preregistration factor.',
	},
	'webauthnPreregistrations.enroll': {
		riskLevel: 'destructive',
		description: 'Enroll a preregistered WebAuthn factor.',
	},
	'webauthnPreregistrations.list': {
		riskLevel: 'read',
		description: 'List all WebAuthn preregistration factors.',
	},
	'webauthnPreregistrations.markError': {
		riskLevel: 'destructive',
		description:
			'Assign the fulfillment error status to a WebAuthn preregistration factor.',
	},
	'webauthnPreregistrations.sendPin': {
		riskLevel: 'destructive',
		description:
			'Send a PIN to user (POST /webauthn-registration/api/v1/send-pin).',
	},
	'webauthnPreregistrations.startFulfillment': {
		riskLevel: 'write',
		description: 'Generate a fulfillment request.',
	},
	'wellKnown.appAuthenticatorConfiguration.get': {
		riskLevel: 'read',
		description: 'Retrieve the well-known app authenticator configuration.',
	},
	'wellKnown.appleAppSiteAssociation.get': {
		riskLevel: 'read',
		description:
			'Retrieve the customized apple-app-site-association URI content.',
	},
	'wellKnown.assetlinksJson.get': {
		riskLevel: 'read',
		description: 'Retrieve the customized assetlinks.json URI content.',
	},
	'wellKnown.oktaOrganization.get': {
		riskLevel: 'read',
		description: 'Retrieve the Org metadata.',
	},
	'wellKnown.ssfConfiguration.get': {
		riskLevel: 'read',
		description: 'Retrieve the SSF transmitter metadata.',
	},
	'wellKnown.webauthn.get': {
		riskLevel: 'read',
		description: 'Retrieve the customized webauthn URI content.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof oktaEndpointsNested>;
