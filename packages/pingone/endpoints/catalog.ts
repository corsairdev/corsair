// Generated with endpoints/operation-types.ts from PingOne's API specs and reference:
// one entry per operation in pingone-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { pingoneSchemaEntry } from './openapi-schema';
import { createPingOneOperation as op } from './operations';

export const pingoneEndpointsNested = {
	activities: {
		get: op('activities.get'),
		list: op('activities.list'),
		listResources: op('activities.listResources'),
		restore: op('activities.restore'),
		search: op('activities.search'),
	},
	adminConfig: {
		get: op('adminConfig.get'),
		update: op('adminConfig.update'),
	},
	agreements: {
		create: op('agreements.create'),
		delete: op('agreements.delete'),
		get: op('agreements.get'),
		languages: {
			create: op('agreements.languages.create'),
			delete: op('agreements.languages.delete'),
			get: op('agreements.languages.get'),
			list: op('agreements.languages.list'),
			update: op('agreements.languages.update'),
		},
		list: op('agreements.list'),
		revisions: {
			create: op('agreements.revisions.create'),
			delete: op('agreements.revisions.delete'),
			get: op('agreements.revisions.get'),
			list: op('agreements.revisions.list'),
		},
		update: op('agreements.update'),
	},
	alertChannels: {
		create: op('alertChannels.create'),
		delete: op('alertChannels.delete'),
		list: op('alertChannels.list'),
		update: op('alertChannels.update'),
	},
	apiServers: {
		create: op('apiServers.create'),
		delete: op('apiServers.delete'),
		deploy: op('apiServers.deploy'),
		get: op('apiServers.get'),
		getDeployment: op('apiServers.getDeployment'),
		list: op('apiServers.list'),
		operations: {
			create: op('apiServers.operations.create'),
			delete: op('apiServers.operations.delete'),
			get: op('apiServers.operations.get'),
			list: op('apiServers.operations.list'),
			update: op('apiServers.operations.update'),
		},
		update: op('apiServers.update'),
	},
	applicationResources: {
		get: op('applicationResources.get'),
		list: op('applicationResources.list'),
		permissions: {
			create: op('applicationResources.permissions.create'),
			delete: op('applicationResources.permissions.delete'),
			get: op('applicationResources.permissions.get'),
			list: op('applicationResources.permissions.list'),
			update: op('applicationResources.permissions.update'),
		},
	},
	applicationRoles: {
		create: op('applicationRoles.create'),
		delete: op('applicationRoles.delete'),
		get: op('applicationRoles.get'),
		list: op('applicationRoles.list'),
		listAssignments: op('applicationRoles.listAssignments'),
		permissions: {
			create: op('applicationRoles.permissions.create'),
			delete: op('applicationRoles.permissions.delete'),
			list: op('applicationRoles.permissions.list'),
		},
		update: op('applicationRoles.update'),
		users: {
			get: op('applicationRoles.users.get'),
			list: op('applicationRoles.users.list'),
		},
	},
	applications: {
		attributes: {
			create: op('applications.attributes.create'),
			delete: op('applications.attributes.delete'),
			get: op('applications.attributes.get'),
			list: op('applications.attributes.list'),
			update: op('applications.attributes.update'),
		},
		create: op('applications.create'),
		delete: op('applications.delete'),
		deleteDeviceRequirements: op('applications.deleteDeviceRequirements'),
		deletePreviousSecret: op('applications.deletePreviousSecret'),
		flowPolicyAssignments: {
			create: op('applications.flowPolicyAssignments.create'),
			delete: op('applications.flowPolicyAssignments.delete'),
			get: op('applications.flowPolicyAssignments.get'),
			list: op('applications.flowPolicyAssignments.list'),
			update: op('applications.flowPolicyAssignments.update'),
		},
		get: op('applications.get'),
		getDeviceRequirements: op('applications.getDeviceRequirements'),
		getMetadata: op('applications.getMetadata'),
		getSecret: op('applications.getSecret'),
		grants: {
			create: op('applications.grants.create'),
			delete: op('applications.grants.delete'),
			get: op('applications.grants.get'),
			list: op('applications.grants.list'),
			update: op('applications.grants.update'),
		},
		list: op('applications.list'),
		listSignons: op('applications.listSignons'),
		pushCredentials: {
			create: op('applications.pushCredentials.create'),
			delete: op('applications.pushCredentials.delete'),
			get: op('applications.pushCredentials.get'),
			list: op('applications.pushCredentials.list'),
			update: op('applications.pushCredentials.update'),
		},
		roleAssignments: {
			create: op('applications.roleAssignments.create'),
			delete: op('applications.roleAssignments.delete'),
			get: op('applications.roleAssignments.get'),
			list: op('applications.roleAssignments.list'),
		},
		rotateSecret: op('applications.rotateSecret'),
		setSecret: op('applications.setSecret'),
		signOnPolicyAssignments: {
			create: op('applications.signOnPolicyAssignments.create'),
			delete: op('applications.signOnPolicyAssignments.delete'),
			get: op('applications.signOnPolicyAssignments.get'),
			list: op('applications.signOnPolicyAssignments.list'),
			update: op('applications.signOnPolicyAssignments.update'),
		},
		trustedIssuerAssignments: {
			create: op('applications.trustedIssuerAssignments.create'),
			delete: op('applications.trustedIssuerAssignments.delete'),
			get: op('applications.trustedIssuerAssignments.get'),
			list: op('applications.trustedIssuerAssignments.list'),
			update: op('applications.trustedIssuerAssignments.update'),
		},
		update: op('applications.update'),
		updateDeviceRequirements: op('applications.updateDeviceRequirements'),
		updateMetadata: op('applications.updateMetadata'),
	},
	authorizationModules: {
		create: op('authorizationModules.create'),
		delete: op('authorizationModules.delete'),
		get: op('authorizationModules.get'),
		list: op('authorizationModules.list'),
		update: op('authorizationModules.update'),
	},
	authorizationVersions: {
		get: op('authorizationVersions.get'),
		getDeploymentPackage: op('authorizationVersions.getDeploymentPackage'),
		list: op('authorizationVersions.list'),
	},
	brandingSettings: {
		get: op('brandingSettings.get'),
		update: op('brandingSettings.update'),
	},
	certificates: {
		create: op('certificates.create'),
		delete: op('certificates.delete'),
		exportAllPem: op('certificates.exportAllPem'),
		exportAllPkcs12: op('certificates.exportAllPkcs12'),
		exportPem: op('certificates.exportPem'),
		exportPkcs7: op('certificates.exportPkcs7'),
		get: op('certificates.get'),
		list: op('certificates.list'),
		listApplications: op('certificates.listApplications'),
		listIdentityProviders: op('certificates.listIdentityProviders'),
	},
	connectorInstances: {
		clone: op('connectorInstances.clone'),
		create: op('connectorInstances.create'),
		delete: op('connectorInstances.delete'),
		get: op('connectorInstances.get'),
		list: op('connectorInstances.list'),
		update: op('connectorInstances.update'),
	},
	connectors: {
		get: op('connectors.get'),
		getDetails: op('connectors.getDetails'),
		list: op('connectors.list'),
	},
	credentialIssuerProfile: {
		get: op('credentialIssuerProfile.get'),
		update: op('credentialIssuerProfile.update'),
	},
	credentialSigningKeys: {
		create: op('credentialSigningKeys.create'),
		delete: op('credentialSigningKeys.delete'),
		get: op('credentialSigningKeys.get'),
		list: op('credentialSigningKeys.list'),
		update: op('credentialSigningKeys.update'),
	},
	credentialTypes: {
		create: op('credentialTypes.create'),
		delete: op('credentialTypes.delete'),
		get: op('credentialTypes.get'),
		issuanceRules: {
			applyStagedChanges: op(
				'credentialTypes.issuanceRules.applyStagedChanges',
			),
			create: op('credentialTypes.issuanceRules.create'),
			delete: op('credentialTypes.issuanceRules.delete'),
			get: op('credentialTypes.issuanceRules.get'),
			getStagedChange: op('credentialTypes.issuanceRules.getStagedChange'),
			getUsageCounts: op('credentialTypes.issuanceRules.getUsageCounts'),
			getUsageDetails: op('credentialTypes.issuanceRules.getUsageDetails'),
			list: op('credentialTypes.issuanceRules.list'),
			listStagedChanges: op('credentialTypes.issuanceRules.listStagedChanges'),
			update: op('credentialTypes.issuanceRules.update'),
		},
		list: op('credentialTypes.list'),
		update: op('credentialTypes.update'),
		versions: {
			get: op('credentialTypes.versions.get'),
			list: op('credentialTypes.versions.list'),
		},
	},
	customDomains: {
		create: op('customDomains.create'),
		delete: op('customDomains.delete'),
		get: op('customDomains.get'),
		importCertificate: op('customDomains.importCertificate'),
		list: op('customDomains.list'),
		update: op('customDomains.update'),
		verify: op('customDomains.verify'),
	},
	customRoles: {
		create: op('customRoles.create'),
		delete: op('customRoles.delete'),
		get: op('customRoles.get'),
		list: op('customRoles.list'),
		update: op('customRoles.update'),
	},
	dataExplorations: {
		create: op('dataExplorations.create'),
		get: op('dataExplorations.get'),
		listEntries: op('dataExplorations.listEntries'),
	},
	davinciApplications: {
		create: op('davinciApplications.create'),
		delete: op('davinciApplications.delete'),
		flowPolicies: {
			create: op('davinciApplications.flowPolicies.create'),
			delete: op('davinciApplications.flowPolicies.delete'),
			get: op('davinciApplications.flowPolicies.get'),
			list: op('davinciApplications.flowPolicies.list'),
			listEvents: op('davinciApplications.flowPolicies.listEvents'),
			update: op('davinciApplications.flowPolicies.update'),
		},
		get: op('davinciApplications.get'),
		list: op('davinciApplications.list'),
		rotateKey: op('davinciApplications.rotateKey'),
		rotateSecret: op('davinciApplications.rotateSecret'),
		update: op('davinciApplications.update'),
	},
	decisionEndpoints: {
		create: op('decisionEndpoints.create'),
		delete: op('decisionEndpoints.delete'),
		evaluate: op('decisionEndpoints.evaluate'),
		evaluateBulk: op('decisionEndpoints.evaluateBulk'),
		get: op('decisionEndpoints.get'),
		list: op('decisionEndpoints.list'),
		recentDecisions: {
			get: op('decisionEndpoints.recentDecisions.get'),
			list: op('decisionEndpoints.recentDecisions.list'),
		},
		update: op('decisionEndpoints.update'),
	},
	deviceAuthenticationPolicies: {
		create: op('deviceAuthenticationPolicies.create'),
		delete: op('deviceAuthenticationPolicies.delete'),
		get: op('deviceAuthenticationPolicies.get'),
		list: op('deviceAuthenticationPolicies.list'),
		migrateFido2: op('deviceAuthenticationPolicies.migrateFido2'),
		update: op('deviceAuthenticationPolicies.update'),
	},
	digitalWalletApplications: {
		create: op('digitalWalletApplications.create'),
		delete: op('digitalWalletApplications.delete'),
		get: op('digitalWalletApplications.get'),
		list: op('digitalWalletApplications.list'),
		update: op('digitalWalletApplications.update'),
	},
	earlyAccessFeatures: {
		list: op('earlyAccessFeatures.list'),
		update: op('earlyAccessFeatures.update'),
	},
	emailDeliverySettings: {
		get: op('emailDeliverySettings.get'),
		reset: op('emailDeliverySettings.reset'),
		update: op('emailDeliverySettings.update'),
	},
	emailDomains: {
		create: op('emailDomains.create'),
		delete: op('emailDomains.delete'),
		deleteMailFromDomain: op('emailDomains.deleteMailFromDomain'),
		get: op('emailDomains.get'),
		getDkimStatus: op('emailDomains.getDkimStatus'),
		getMailFromDomain: op('emailDomains.getMailFromDomain'),
		getOwnershipStatus: op('emailDomains.getOwnershipStatus'),
		getSpfStatus: op('emailDomains.getSpfStatus'),
		list: op('emailDomains.list'),
		trustedEmails: {
			activate: op('emailDomains.trustedEmails.activate'),
			create: op('emailDomains.trustedEmails.create'),
			delete: op('emailDomains.trustedEmails.delete'),
			get: op('emailDomains.trustedEmails.get'),
			list: op('emailDomains.trustedEmails.list'),
			resendCode: op('emailDomains.trustedEmails.resendCode'),
		},
		updateMailFromDomain: op('emailDomains.updateMailFromDomain'),
	},
	environments: {
		create: op('environments.create'),
		delete: op('environments.delete'),
		get: op('environments.get'),
		getActiveIdentityCounts: op('environments.getActiveIdentityCounts'),
		getBillOfMaterials: op('environments.getBillOfMaterials'),
		getCapabilities: op('environments.getCapabilities'),
		getTotalIdentities: op('environments.getTotalIdentities'),
		list: op('environments.list'),
		update: op('environments.update'),
		updateBillOfMaterials: op('environments.updateBillOfMaterials'),
		updateStatus: op('environments.updateStatus'),
		updateType: op('environments.updateType'),
	},
	experiences: {
		create: op('experiences.create'),
		delete: op('experiences.delete'),
		get: op('experiences.get'),
		list: op('experiences.list'),
		update: op('experiences.update'),
	},
	externalOAuthServers: {
		create: op('externalOAuthServers.create'),
		delete: op('externalOAuthServers.delete'),
		get: op('externalOAuthServers.get'),
		list: op('externalOAuthServers.list'),
		update: op('externalOAuthServers.update'),
	},
	fido2Policies: {
		create: op('fido2Policies.create'),
		delete: op('fido2Policies.delete'),
		get: op('fido2Policies.get'),
		list: op('fido2Policies.list'),
		update: op('fido2Policies.update'),
	},
	fidoDevicesMetadata: {
		create: op('fidoDevicesMetadata.create'),
		delete: op('fidoDevicesMetadata.delete'),
		get: op('fidoDevicesMetadata.get'),
		list: op('fidoDevicesMetadata.list'),
	},
	flowPolicies: {
		get: op('flowPolicies.get'),
		list: op('flowPolicies.list'),
	},
	flows: {
		clone: op('flows.clone'),
		create: op('flows.create'),
		delete: op('flows.delete'),
		deploy: op('flows.deploy'),
		get: op('flows.get'),
		import: op('flows.import'),
		importLegacy: op('flows.importLegacy'),
		list: op('flows.list'),
		setEnabled: op('flows.setEnabled'),
		update: op('flows.update'),
		validate: op('flows.validate'),
		versions: {
			delete: op('flows.versions.delete'),
			export: op('flows.versions.export'),
			get: op('flows.versions.get'),
			getDetails: op('flows.versions.getDetails'),
			list: op('flows.versions.list'),
			revert: op('flows.versions.revert'),
			setAlias: op('flows.versions.setAlias'),
		},
	},
	forms: {
		create: op('forms.create'),
		delete: op('forms.delete'),
		export: op('forms.export'),
		get: op('forms.get'),
		import: op('forms.import'),
		list: op('forms.list'),
		update: op('forms.update'),
	},
	gateways: {
		create: op('gateways.create'),
		credentials: {
			create: op('gateways.credentials.create'),
			delete: op('gateways.credentials.delete'),
			get: op('gateways.credentials.get'),
			list: op('gateways.credentials.list'),
		},
		delete: op('gateways.delete'),
		get: op('gateways.get'),
		instances: {
			get: op('gateways.instances.get'),
			list: op('gateways.instances.list'),
		},
		list: op('gateways.list'),
		roleAssignments: {
			create: op('gateways.roleAssignments.create'),
			delete: op('gateways.roleAssignments.delete'),
			get: op('gateways.roleAssignments.get'),
			list: op('gateways.roleAssignments.list'),
		},
		update: op('gateways.update'),
	},
	groups: {
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		getSyncedRule: op('groups.getSyncedRule'),
		list: op('groups.list'),
		listSyncedRules: op('groups.listSyncedRules'),
		parentGroups: {
			add: op('groups.parentGroups.add'),
			get: op('groups.parentGroups.get'),
			list: op('groups.parentGroups.list'),
			remove: op('groups.parentGroups.remove'),
		},
		roleAssignments: {
			create: op('groups.roleAssignments.create'),
			delete: op('groups.roleAssignments.delete'),
			get: op('groups.roleAssignments.get'),
			list: op('groups.roleAssignments.list'),
		},
		update: op('groups.update'),
	},
	identityProviders: {
		attributes: {
			create: op('identityProviders.attributes.create'),
			delete: op('identityProviders.attributes.delete'),
			get: op('identityProviders.attributes.get'),
			list: op('identityProviders.attributes.list'),
			update: op('identityProviders.attributes.update'),
		},
		create: op('identityProviders.create'),
		delete: op('identityProviders.delete'),
		discover: op('identityProviders.discover'),
		get: op('identityProviders.get'),
		list: op('identityProviders.list'),
		update: op('identityProviders.update'),
	},
	images: {
		create: op('images.create'),
		delete: op('images.delete'),
		get: op('images.get'),
	},
	inboundTrafficPolicies: {
		create: op('inboundTrafficPolicies.create'),
		delete: op('inboundTrafficPolicies.delete'),
		get: op('inboundTrafficPolicies.get'),
		list: op('inboundTrafficPolicies.list'),
		update: op('inboundTrafficPolicies.update'),
	},
	integrations: {
		get: op('integrations.get'),
		list: op('integrations.list'),
		versions: {
			get: op('integrations.versions.get'),
			getAsset: op('integrations.versions.getAsset'),
			getAttribute: op('integrations.versions.getAttribute'),
			list: op('integrations.versions.list'),
			listAttributes: op('integrations.versions.listAttributes'),
		},
	},
	keyRotationPolicies: {
		create: op('keyRotationPolicies.create'),
		delete: op('keyRotationPolicies.delete'),
		get: op('keyRotationPolicies.get'),
		getJwks: op('keyRotationPolicies.getJwks'),
		list: op('keyRotationPolicies.list'),
		update: op('keyRotationPolicies.update'),
	},
	keys: {
		create: op('keys.create'),
		delete: op('keys.delete'),
		exportCsr: op('keys.exportCsr'),
		exportJwks: op('keys.exportJwks'),
		exportPem: op('keys.exportPem'),
		exportPkcs7: op('keys.exportPkcs7'),
		get: op('keys.get'),
		importCsrResponse: op('keys.importCsrResponse'),
		list: op('keys.list'),
		listApplications: op('keys.listApplications'),
		listIdentityProviders: op('keys.listIdentityProviders'),
		listSubscriptions: op('keys.listSubscriptions'),
		update: op('keys.update'),
	},
	languages: {
		create: op('languages.create'),
		delete: op('languages.delete'),
		get: op('languages.get'),
		list: op('languages.list'),
		status: {
			create: op('languages.status.create'),
			delete: op('languages.status.delete'),
			get: op('languages.status.get'),
			list: op('languages.status.list'),
			update: op('languages.status.update'),
		},
		update: op('languages.update'),
	},
	logoutSettings: {
		get: op('logoutSettings.get'),
		update: op('logoutSettings.update'),
	},
	metrics: {
		getDavinciCounts: op('metrics.getDavinciCounts'),
	},
	mfaSettings: {
		get: op('mfaSettings.get'),
		reset: op('mfaSettings.reset'),
		update: op('mfaSettings.update'),
	},
	notifications: {
		testPush: op('notifications.testPush'),
	},
	notificationsPolicies: {
		create: op('notificationsPolicies.create'),
		delete: op('notificationsPolicies.delete'),
		get: op('notificationsPolicies.get'),
		list: op('notificationsPolicies.list'),
		update: op('notificationsPolicies.update'),
	},
	notificationsSettings: {
		get: op('notificationsSettings.get'),
		reset: op('notificationsSettings.reset'),
		update: op('notificationsSettings.update'),
	},
	oathJobs: {
		createTokens: op('oathJobs.createTokens'),
		get: op('oathJobs.get'),
		revokeTokens: op('oathJobs.revokeTokens'),
	},
	oathTokens: {
		create: op('oathTokens.create'),
		delete: op('oathTokens.delete'),
		get: op('oathTokens.get'),
		list: op('oathTokens.list'),
		resync: op('oathTokens.resync'),
	},
	organizations: {
		get: op('organizations.get'),
		getCapabilities: op('organizations.getCapabilities'),
		licenses: {
			get: op('organizations.licenses.get'),
			getActiveIdentityCounts: op(
				'organizations.licenses.getActiveIdentityCounts',
			),
			getName: op('organizations.licenses.getName'),
			list: op('organizations.licenses.list'),
			updateName: op('organizations.licenses.updateName'),
		},
		list: op('organizations.list'),
	},
	passwordPolicies: {
		create: op('passwordPolicies.create'),
		delete: op('passwordPolicies.delete'),
		get: op('passwordPolicies.get'),
		list: op('passwordPolicies.list'),
		update: op('passwordPolicies.update'),
	},
	phoneDeliverySettings: {
		create: op('phoneDeliverySettings.create'),
		delete: op('phoneDeliverySettings.delete'),
		get: op('phoneDeliverySettings.get'),
		list: op('phoneDeliverySettings.list'),
		update: op('phoneDeliverySettings.update'),
	},
	populations: {
		create: op('populations.create'),
		delete: op('populations.delete'),
		get: op('populations.get'),
		getDefaultIdentityProvider: op('populations.getDefaultIdentityProvider'),
		list: op('populations.list'),
		update: op('populations.update'),
		updateDefaultIdentityProvider: op(
			'populations.updateDefaultIdentityProvider',
		),
	},
	presentationSessions: {
		create: op('presentationSessions.create'),
		delete: op('presentationSessions.delete'),
		get: op('presentationSessions.get'),
		getCredentialData: op('presentationSessions.getCredentialData'),
		getSessionData: op('presentationSessions.getSessionData'),
	},
	promotionConfiguration: {
		get: op('promotionConfiguration.get'),
		update: op('promotionConfiguration.update'),
	},
	promotionMappings: {
		get: op('promotionMappings.get'),
	},
	promotionVariableDeclarations: {
		create: op('promotionVariableDeclarations.create'),
		delete: op('promotionVariableDeclarations.delete'),
		get: op('promotionVariableDeclarations.get'),
		list: op('promotionVariableDeclarations.list'),
		replace: op('promotionVariableDeclarations.replace'),
		update: op('promotionVariableDeclarations.update'),
	},
	promotionVariableDefinitions: {
		create: op('promotionVariableDefinitions.create'),
		delete: op('promotionVariableDefinitions.delete'),
		get: op('promotionVariableDefinitions.get'),
		list: op('promotionVariableDefinitions.list'),
		update: op('promotionVariableDefinitions.update'),
	},
	promotionVariables: {
		listResources: op('promotionVariables.listResources'),
	},
	promotions: {
		create: op('promotions.create'),
		delete: op('promotions.delete'),
		get: op('promotions.get'),
		getStatus: op('promotions.getStatus'),
		list: op('promotions.list'),
		listSteps: op('promotions.listSteps'),
		rollBack: op('promotions.rollBack'),
		start: op('promotions.start'),
		update: op('promotions.update'),
	},
	propagation: {
		mappings: {
			delete: op('propagation.mappings.delete'),
			get: op('propagation.mappings.get'),
			update: op('propagation.mappings.update'),
		},
		plans: {
			create: op('propagation.plans.create'),
			createRule: op('propagation.plans.createRule'),
			delete: op('propagation.plans.delete'),
			get: op('propagation.plans.get'),
			list: op('propagation.plans.list'),
			listRules: op('propagation.plans.listRules'),
			update: op('propagation.plans.update'),
		},
		provisioningSyncs: {
			importGroups: op('propagation.provisioningSyncs.importGroups'),
		},
		revisions: {
			create: op('propagation.revisions.create'),
			get: op('propagation.revisions.get'),
			getLatest: op('propagation.revisions.getLatest'),
		},
		rules: {
			createMapping: op('propagation.rules.createMapping'),
			delete: op('propagation.rules.delete'),
			get: op('propagation.rules.get'),
			getSyncedGroup: op('propagation.rules.getSyncedGroup'),
			list: op('propagation.rules.list'),
			listMappings: op('propagation.rules.listMappings'),
			listSyncedGroups: op('propagation.rules.listSyncedGroups'),
			update: op('propagation.rules.update'),
		},
		storeMetadata: {
			readAquera: op('propagation.storeMetadata.readAquera'),
			readAzureActiveDirectorySAML2: op(
				'propagation.storeMetadata.readAzureActiveDirectorySAML2',
			),
			readDirectory: op('propagation.storeMetadata.readDirectory'),
			readGitHubEMU: op('propagation.storeMetadata.readGitHubEMU'),
			readGoogleApps: op('propagation.storeMetadata.readGoogleApps'),
			readLdapGateway: op('propagation.storeMetadata.readLdapGateway'),
			readPingOne: op('propagation.storeMetadata.readPingOne'),
			readSalesforce: op('propagation.storeMetadata.readSalesforce'),
			readSalesforceContacts: op(
				'propagation.storeMetadata.readSalesforceContacts',
			),
			readScim: op('propagation.storeMetadata.readScim'),
			readServiceNow: op('propagation.storeMetadata.readServiceNow'),
			readSlack: op('propagation.storeMetadata.readSlack'),
			readWorkday: op('propagation.storeMetadata.readWorkday'),
			readZoom: op('propagation.storeMetadata.readZoom'),
		},
		stores: {
			create: op('propagation.stores.create'),
			delete: op('propagation.stores.delete'),
			get: op('propagation.stores.get'),
			list: op('propagation.stores.list'),
			testConnection: op('propagation.stores.testConnection'),
			update: op('propagation.stores.update'),
		},
	},
	rateLimitIpConfigs: {
		create: op('rateLimitIpConfigs.create'),
		delete: op('rateLimitIpConfigs.delete'),
		get: op('rateLimitIpConfigs.get'),
		list: op('rateLimitIpConfigs.list'),
	},
	recaptchaV2Config: {
		get: op('recaptchaV2Config.get'),
		reset: op('recaptchaV2Config.reset'),
		update: op('recaptchaV2Config.update'),
	},
	resources: {
		applicationResources: {
			create: op('resources.applicationResources.create'),
			delete: op('resources.applicationResources.delete'),
			get: op('resources.applicationResources.get'),
			list: op('resources.applicationResources.list'),
			update: op('resources.applicationResources.update'),
		},
		attributes: {
			create: op('resources.attributes.create'),
			delete: op('resources.attributes.delete'),
			get: op('resources.attributes.get'),
			list: op('resources.attributes.list'),
			update: op('resources.attributes.update'),
		},
		create: op('resources.create'),
		delete: op('resources.delete'),
		deletePreviousSecret: op('resources.deletePreviousSecret'),
		get: op('resources.get'),
		getSecret: op('resources.getSecret'),
		list: op('resources.list'),
		listApplicationPermissions: op('resources.listApplicationPermissions'),
		rotateSecret: op('resources.rotateSecret'),
		scopes: {
			create: op('resources.scopes.create'),
			delete: op('resources.scopes.delete'),
			get: op('resources.scopes.get'),
			list: op('resources.scopes.list'),
			update: op('resources.scopes.update'),
		},
		update: op('resources.update'),
	},
	riskEvaluations: {
		create: op('riskEvaluations.create'),
		get: op('riskEvaluations.get'),
		updateEvent: op('riskEvaluations.updateEvent'),
	},
	riskFeedback: {
		send: op('riskFeedback.send'),
		sendBulk: op('riskFeedback.sendBulk'),
	},
	riskPolicySets: {
		create: op('riskPolicySets.create'),
		delete: op('riskPolicySets.delete'),
		get: op('riskPolicySets.get'),
		list: op('riskPolicySets.list'),
		reorder: op('riskPolicySets.reorder'),
		update: op('riskPolicySets.update'),
	},
	riskPredictors: {
		create: op('riskPredictors.create'),
		delete: op('riskPredictors.delete'),
		get: op('riskPredictors.get'),
		list: op('riskPredictors.list'),
		update: op('riskPredictors.update'),
	},
	riskSettings: {
		get: op('riskSettings.get'),
		update: op('riskSettings.update'),
	},
	riskUserProfiles: {
		reset: op('riskUserProfiles.reset'),
	},
	roles: {
		get: op('roles.get'),
		list: op('roles.list'),
	},
	schemas: {
		attributes: {
			create: op('schemas.attributes.create'),
			delete: op('schemas.attributes.delete'),
			get: op('schemas.attributes.get'),
			list: op('schemas.attributes.list'),
			replace: op('schemas.attributes.replace'),
			update: op('schemas.attributes.update'),
		},
		get: op('schemas.get'),
		list: op('schemas.list'),
	},
	sessions: {
		delete: op('sessions.delete'),
		get: op('sessions.get'),
		listSloParticipants: op('sessions.listSloParticipants'),
		logout: op('sessions.logout'),
		update: op('sessions.update'),
	},
	signOnPolicies: {
		actions: {
			create: op('signOnPolicies.actions.create'),
			delete: op('signOnPolicies.actions.delete'),
			get: op('signOnPolicies.actions.get'),
			list: op('signOnPolicies.actions.list'),
			update: op('signOnPolicies.actions.update'),
		},
		create: op('signOnPolicies.create'),
		delete: op('signOnPolicies.delete'),
		get: op('signOnPolicies.get'),
		list: op('signOnPolicies.list'),
		update: op('signOnPolicies.update'),
	},
	snapshots: {
		create: op('snapshots.create'),
		getLatest: op('snapshots.getLatest'),
		listEmbedded: op('snapshots.listEmbedded'),
		versions: {
			get: op('snapshots.versions.get'),
			list: op('snapshots.versions.list'),
			listEmbedded: op('snapshots.versions.listEmbedded'),
		},
	},
	ssoCookieSettings: {
		get: op('ssoCookieSettings.get'),
		update: op('ssoCookieSettings.update'),
	},
	subscriptions: {
		create: op('subscriptions.create'),
		delete: op('subscriptions.delete'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		test: op('subscriptions.test'),
		update: op('subscriptions.update'),
	},
	templates: {
		contents: {
			create: op('templates.contents.create'),
			delete: op('templates.contents.delete'),
			deleteVariants: op('templates.contents.deleteVariants'),
			get: op('templates.contents.get'),
			list: op('templates.contents.list'),
			update: op('templates.contents.update'),
			updateVariants: op('templates.contents.updateVariants'),
		},
		get: op('templates.get'),
		list: op('templates.list'),
	},
	themes: {
		create: op('themes.create'),
		delete: op('themes.delete'),
		get: op('themes.get'),
		getDefault: op('themes.getDefault'),
		list: op('themes.list'),
		migrate: op('themes.migrate'),
		update: op('themes.update'),
		updateDefault: op('themes.updateDefault'),
	},
	translations: {
		create: op('translations.create'),
		delete: op('translations.delete'),
		get: op('translations.get'),
		update: op('translations.update'),
	},
	trustedIssuers: {
		create: op('trustedIssuers.create'),
		delete: op('trustedIssuers.delete'),
		get: op('trustedIssuers.get'),
		list: op('trustedIssuers.list'),
		update: op('trustedIssuers.update'),
	},
	uiTemplates: {
		create: op('uiTemplates.create'),
		delete: op('uiTemplates.delete'),
		get: op('uiTemplates.get'),
		list: op('uiTemplates.list'),
	},
	userActivities: {
		list: op('userActivities.list'),
	},
	users: {
		agreementConsents: {
			accept: op('users.agreementConsents.accept'),
			get: op('users.agreementConsents.get'),
			list: op('users.agreementConsents.list'),
			revoke: op('users.agreementConsents.revoke'),
		},
		applicationRoles: {
			create: op('users.applicationRoles.create'),
			delete: op('users.applicationRoles.delete'),
			list: op('users.applicationRoles.list'),
		},
		checkPassword: op('users.checkPassword'),
		create: op('users.create'),
		credentialOffers: {
			create: op('users.credentialOffers.create'),
			get: op('users.credentialOffers.get'),
		},
		credentials: {
			create: op('users.credentials.create'),
			delete: op('users.credentials.delete'),
			get: op('users.credentials.get'),
			getWallet: op('users.credentials.getWallet'),
			list: op('users.credentials.list'),
			listWallets: op('users.credentials.listWallets'),
			revoke: op('users.credentials.revoke'),
			update: op('users.credentials.update'),
		},
		delete: op('users.delete'),
		deleteIdentityAssurance: op('users.deleteIdentityAssurance'),
		devices: {
			activate: op('users.devices.activate'),
			block: op('users.devices.block'),
			create: op('users.devices.create'),
			delete: op('users.devices.delete'),
			get: op('users.devices.get'),
			list: op('users.devices.list'),
			resendPairingCode: op('users.devices.resendPairingCode'),
			resetOrder: op('users.devices.resetOrder'),
			sendLogs: op('users.devices.sendLogs'),
			setOrder: op('users.devices.setOrder'),
			unblock: op('users.devices.unblock'),
			unlock: op('users.devices.unlock'),
			updateNickname: op('users.devices.updateNickname'),
		},
		digitalWallets: {
			create: op('users.digitalWallets.create'),
			delete: op('users.digitalWallets.delete'),
			get: op('users.digitalWallets.get'),
			list: op('users.digitalWallets.list'),
			listCredentials: op('users.digitalWallets.listCredentials'),
			update: op('users.digitalWallets.update'),
		},
		forcePasswordChange: op('users.forcePasswordChange'),
		get: op('users.get'),
		getEnabled: op('users.getEnabled'),
		getIdentityAssurance: op('users.getIdentityAssurance'),
		getIdentityProvider: op('users.getIdentityProvider'),
		getMfaBypass: op('users.getMfaBypass'),
		getMfaEnabled: op('users.getMfaEnabled'),
		getPasswordState: op('users.getPasswordState'),
		getPopulation: op('users.getPopulation'),
		getSyncedRule: op('users.getSyncedRule'),
		getVerifyStatus: op('users.getVerifyStatus'),
		groups: {
			add: op('users.groups.add'),
			get: op('users.groups.get'),
			list: op('users.groups.list'),
			remove: op('users.groups.remove'),
		},
		import: op('users.import'),
		invite: op('users.invite'),
		linkedAccounts: {
			create: op('users.linkedAccounts.create'),
			delete: op('users.linkedAccounts.delete'),
			get: op('users.linkedAccounts.get'),
			list: op('users.linkedAccounts.list'),
		},
		list: op('users.list'),
		listSyncedRules: op('users.listSyncedRules'),
		lockAccount: op('users.lockAccount'),
		matchIdentityRecord: op('users.matchIdentityRecord'),
		oathTokens: {
			resync: op('users.oathTokens.resync'),
		},
		oauthConsents: {
			get: op('users.oauthConsents.get'),
			list: op('users.oauthConsents.list'),
			record: op('users.oauthConsents.record'),
			revoke: op('users.oauthConsents.revoke'),
		},
		pairingKeys: {
			create: op('users.pairingKeys.create'),
			delete: op('users.pairingKeys.delete'),
			get: op('users.pairingKeys.get'),
		},
		patchOperations: op('users.patchOperations'),
		recoverPassword: op('users.recoverPassword'),
		replace: op('users.replace'),
		resendInvite: op('users.resendInvite'),
		resetNotificationQuota: op('users.resetNotificationQuota'),
		resetPassword: op('users.resetPassword'),
		roleAssignments: {
			create: op('users.roleAssignments.create'),
			delete: op('users.roleAssignments.delete'),
			get: op('users.roleAssignments.get'),
			list: op('users.roleAssignments.list'),
		},
		sendEmailVerification: op('users.sendEmailVerification'),
		sendPasswordRecoveryCode: op('users.sendPasswordRecoveryCode'),
		sendVerificationCode: op('users.sendVerificationCode'),
		sessions: {
			delete: op('users.sessions.delete'),
			get: op('users.sessions.get'),
			list: op('users.sessions.list'),
		},
		setEnabled: op('users.setEnabled'),
		setGatewayPassword: op('users.setGatewayPassword'),
		setMfaBypass: op('users.setMfaBypass'),
		setMfaEnabled: op('users.setMfaEnabled'),
		setPassword: op('users.setPassword'),
		setPasswordValue: op('users.setPasswordValue'),
		unlockAccount: op('users.unlockAccount'),
		unlockPassword: op('users.unlockPassword'),
		update: op('users.update'),
		updateIdentityProvider: op('users.updateIdentityProvider'),
		updatePopulation: op('users.updatePopulation'),
		updateVerifyStatus: op('users.updateVerifyStatus'),
		verify: op('users.verify'),
		verifyDeviceOwnership: op('users.verifyDeviceOwnership'),
		verifyEmail: op('users.verifyEmail'),
		verifyIdentityData: op('users.verifyIdentityData'),
		verifyTransactions: {
			addDocument: op('users.verifyTransactions.addDocument'),
			completeDocuments: op('users.verifyTransactions.completeDocuments'),
			create: op('users.verifyTransactions.create'),
			delete: op('users.verifyTransactions.delete'),
			deleteAllMetadata: op('users.verifyTransactions.deleteAllMetadata'),
			deleteAllVerifiedData: op(
				'users.verifyTransactions.deleteAllVerifiedData',
			),
			deleteAppEvent: op('users.verifyTransactions.deleteAppEvent'),
			deleteAppEvents: op('users.verifyTransactions.deleteAppEvents'),
			deleteDocument: op('users.verifyTransactions.deleteDocument'),
			deleteMetadata: op('users.verifyTransactions.deleteMetadata'),
			deleteVerifiedData: op('users.verifyTransactions.deleteVerifiedData'),
			get: op('users.verifyTransactions.get'),
			getAppEvent: op('users.verifyTransactions.getAppEvent'),
			getDocument: op('users.verifyTransactions.getDocument'),
			getMetadata: op('users.verifyTransactions.getMetadata'),
			getVerifiedData: op('users.verifyTransactions.getVerifiedData'),
			list: op('users.verifyTransactions.list'),
			listAppEvents: op('users.verifyTransactions.listAppEvents'),
			listDocuments: op('users.verifyTransactions.listDocuments'),
			listMetadata: op('users.verifyTransactions.listMetadata'),
			listVerifiedData: op('users.verifyTransactions.listVerifiedData'),
			processDocuments: op('users.verifyTransactions.processDocuments'),
			replaceSelfieBackground: op(
				'users.verifyTransactions.replaceSelfieBackground',
			),
			update: op('users.verifyTransactions.update'),
			updateDocument: op('users.verifyTransactions.updateDocument'),
		},
	},
	variables: {
		create: op('variables.create'),
		delete: op('variables.delete'),
		get: op('variables.get'),
		list: op('variables.list'),
		update: op('variables.update'),
	},
	verifyPolicies: {
		create: op('verifyPolicies.create'),
		delete: op('verifyPolicies.delete'),
		get: op('verifyPolicies.get'),
		list: op('verifyPolicies.list'),
		update: op('verifyPolicies.update'),
	},
	whatsAppDeliverySettings: {
		get: op('whatsAppDeliverySettings.get'),
		update: op('whatsAppDeliverySettings.update'),
	},
} as const;

export const pingoneEndpointSchemas = {
	'activities.get': pingoneSchemaEntry('activities.get'),
	'activities.list': pingoneSchemaEntry('activities.list'),
	'activities.listResources': pingoneSchemaEntry('activities.listResources'),
	'activities.restore': pingoneSchemaEntry('activities.restore'),
	'activities.search': pingoneSchemaEntry('activities.search'),
	'adminConfig.get': pingoneSchemaEntry('adminConfig.get'),
	'adminConfig.update': pingoneSchemaEntry('adminConfig.update'),
	'agreements.create': pingoneSchemaEntry('agreements.create'),
	'agreements.delete': pingoneSchemaEntry('agreements.delete'),
	'agreements.get': pingoneSchemaEntry('agreements.get'),
	'agreements.languages.create': pingoneSchemaEntry(
		'agreements.languages.create',
	),
	'agreements.languages.delete': pingoneSchemaEntry(
		'agreements.languages.delete',
	),
	'agreements.languages.get': pingoneSchemaEntry('agreements.languages.get'),
	'agreements.languages.list': pingoneSchemaEntry('agreements.languages.list'),
	'agreements.languages.update': pingoneSchemaEntry(
		'agreements.languages.update',
	),
	'agreements.list': pingoneSchemaEntry('agreements.list'),
	'agreements.revisions.create': pingoneSchemaEntry(
		'agreements.revisions.create',
	),
	'agreements.revisions.delete': pingoneSchemaEntry(
		'agreements.revisions.delete',
	),
	'agreements.revisions.get': pingoneSchemaEntry('agreements.revisions.get'),
	'agreements.revisions.list': pingoneSchemaEntry('agreements.revisions.list'),
	'agreements.update': pingoneSchemaEntry('agreements.update'),
	'alertChannels.create': pingoneSchemaEntry('alertChannels.create'),
	'alertChannels.delete': pingoneSchemaEntry('alertChannels.delete'),
	'alertChannels.list': pingoneSchemaEntry('alertChannels.list'),
	'alertChannels.update': pingoneSchemaEntry('alertChannels.update'),
	'apiServers.create': pingoneSchemaEntry('apiServers.create'),
	'apiServers.delete': pingoneSchemaEntry('apiServers.delete'),
	'apiServers.deploy': pingoneSchemaEntry('apiServers.deploy'),
	'apiServers.get': pingoneSchemaEntry('apiServers.get'),
	'apiServers.getDeployment': pingoneSchemaEntry('apiServers.getDeployment'),
	'apiServers.list': pingoneSchemaEntry('apiServers.list'),
	'apiServers.operations.create': pingoneSchemaEntry(
		'apiServers.operations.create',
	),
	'apiServers.operations.delete': pingoneSchemaEntry(
		'apiServers.operations.delete',
	),
	'apiServers.operations.get': pingoneSchemaEntry('apiServers.operations.get'),
	'apiServers.operations.list': pingoneSchemaEntry(
		'apiServers.operations.list',
	),
	'apiServers.operations.update': pingoneSchemaEntry(
		'apiServers.operations.update',
	),
	'apiServers.update': pingoneSchemaEntry('apiServers.update'),
	'applicationResources.get': pingoneSchemaEntry('applicationResources.get'),
	'applicationResources.list': pingoneSchemaEntry('applicationResources.list'),
	'applicationResources.permissions.create': pingoneSchemaEntry(
		'applicationResources.permissions.create',
	),
	'applicationResources.permissions.delete': pingoneSchemaEntry(
		'applicationResources.permissions.delete',
	),
	'applicationResources.permissions.get': pingoneSchemaEntry(
		'applicationResources.permissions.get',
	),
	'applicationResources.permissions.list': pingoneSchemaEntry(
		'applicationResources.permissions.list',
	),
	'applicationResources.permissions.update': pingoneSchemaEntry(
		'applicationResources.permissions.update',
	),
	'applicationRoles.create': pingoneSchemaEntry('applicationRoles.create'),
	'applicationRoles.delete': pingoneSchemaEntry('applicationRoles.delete'),
	'applicationRoles.get': pingoneSchemaEntry('applicationRoles.get'),
	'applicationRoles.list': pingoneSchemaEntry('applicationRoles.list'),
	'applicationRoles.listAssignments': pingoneSchemaEntry(
		'applicationRoles.listAssignments',
	),
	'applicationRoles.permissions.create': pingoneSchemaEntry(
		'applicationRoles.permissions.create',
	),
	'applicationRoles.permissions.delete': pingoneSchemaEntry(
		'applicationRoles.permissions.delete',
	),
	'applicationRoles.permissions.list': pingoneSchemaEntry(
		'applicationRoles.permissions.list',
	),
	'applicationRoles.update': pingoneSchemaEntry('applicationRoles.update'),
	'applicationRoles.users.get': pingoneSchemaEntry(
		'applicationRoles.users.get',
	),
	'applicationRoles.users.list': pingoneSchemaEntry(
		'applicationRoles.users.list',
	),
	'applications.attributes.create': pingoneSchemaEntry(
		'applications.attributes.create',
	),
	'applications.attributes.delete': pingoneSchemaEntry(
		'applications.attributes.delete',
	),
	'applications.attributes.get': pingoneSchemaEntry(
		'applications.attributes.get',
	),
	'applications.attributes.list': pingoneSchemaEntry(
		'applications.attributes.list',
	),
	'applications.attributes.update': pingoneSchemaEntry(
		'applications.attributes.update',
	),
	'applications.create': pingoneSchemaEntry('applications.create'),
	'applications.delete': pingoneSchemaEntry('applications.delete'),
	'applications.deleteDeviceRequirements': pingoneSchemaEntry(
		'applications.deleteDeviceRequirements',
	),
	'applications.deletePreviousSecret': pingoneSchemaEntry(
		'applications.deletePreviousSecret',
	),
	'applications.flowPolicyAssignments.create': pingoneSchemaEntry(
		'applications.flowPolicyAssignments.create',
	),
	'applications.flowPolicyAssignments.delete': pingoneSchemaEntry(
		'applications.flowPolicyAssignments.delete',
	),
	'applications.flowPolicyAssignments.get': pingoneSchemaEntry(
		'applications.flowPolicyAssignments.get',
	),
	'applications.flowPolicyAssignments.list': pingoneSchemaEntry(
		'applications.flowPolicyAssignments.list',
	),
	'applications.flowPolicyAssignments.update': pingoneSchemaEntry(
		'applications.flowPolicyAssignments.update',
	),
	'applications.get': pingoneSchemaEntry('applications.get'),
	'applications.getDeviceRequirements': pingoneSchemaEntry(
		'applications.getDeviceRequirements',
	),
	'applications.getMetadata': pingoneSchemaEntry('applications.getMetadata'),
	'applications.getSecret': pingoneSchemaEntry('applications.getSecret'),
	'applications.grants.create': pingoneSchemaEntry(
		'applications.grants.create',
	),
	'applications.grants.delete': pingoneSchemaEntry(
		'applications.grants.delete',
	),
	'applications.grants.get': pingoneSchemaEntry('applications.grants.get'),
	'applications.grants.list': pingoneSchemaEntry('applications.grants.list'),
	'applications.grants.update': pingoneSchemaEntry(
		'applications.grants.update',
	),
	'applications.list': pingoneSchemaEntry('applications.list'),
	'applications.listSignons': pingoneSchemaEntry('applications.listSignons'),
	'applications.pushCredentials.create': pingoneSchemaEntry(
		'applications.pushCredentials.create',
	),
	'applications.pushCredentials.delete': pingoneSchemaEntry(
		'applications.pushCredentials.delete',
	),
	'applications.pushCredentials.get': pingoneSchemaEntry(
		'applications.pushCredentials.get',
	),
	'applications.pushCredentials.list': pingoneSchemaEntry(
		'applications.pushCredentials.list',
	),
	'applications.pushCredentials.update': pingoneSchemaEntry(
		'applications.pushCredentials.update',
	),
	'applications.roleAssignments.create': pingoneSchemaEntry(
		'applications.roleAssignments.create',
	),
	'applications.roleAssignments.delete': pingoneSchemaEntry(
		'applications.roleAssignments.delete',
	),
	'applications.roleAssignments.get': pingoneSchemaEntry(
		'applications.roleAssignments.get',
	),
	'applications.roleAssignments.list': pingoneSchemaEntry(
		'applications.roleAssignments.list',
	),
	'applications.rotateSecret': pingoneSchemaEntry('applications.rotateSecret'),
	'applications.setSecret': pingoneSchemaEntry('applications.setSecret'),
	'applications.signOnPolicyAssignments.create': pingoneSchemaEntry(
		'applications.signOnPolicyAssignments.create',
	),
	'applications.signOnPolicyAssignments.delete': pingoneSchemaEntry(
		'applications.signOnPolicyAssignments.delete',
	),
	'applications.signOnPolicyAssignments.get': pingoneSchemaEntry(
		'applications.signOnPolicyAssignments.get',
	),
	'applications.signOnPolicyAssignments.list': pingoneSchemaEntry(
		'applications.signOnPolicyAssignments.list',
	),
	'applications.signOnPolicyAssignments.update': pingoneSchemaEntry(
		'applications.signOnPolicyAssignments.update',
	),
	'applications.trustedIssuerAssignments.create': pingoneSchemaEntry(
		'applications.trustedIssuerAssignments.create',
	),
	'applications.trustedIssuerAssignments.delete': pingoneSchemaEntry(
		'applications.trustedIssuerAssignments.delete',
	),
	'applications.trustedIssuerAssignments.get': pingoneSchemaEntry(
		'applications.trustedIssuerAssignments.get',
	),
	'applications.trustedIssuerAssignments.list': pingoneSchemaEntry(
		'applications.trustedIssuerAssignments.list',
	),
	'applications.trustedIssuerAssignments.update': pingoneSchemaEntry(
		'applications.trustedIssuerAssignments.update',
	),
	'applications.update': pingoneSchemaEntry('applications.update'),
	'applications.updateDeviceRequirements': pingoneSchemaEntry(
		'applications.updateDeviceRequirements',
	),
	'applications.updateMetadata': pingoneSchemaEntry(
		'applications.updateMetadata',
	),
	'authorizationModules.create': pingoneSchemaEntry(
		'authorizationModules.create',
	),
	'authorizationModules.delete': pingoneSchemaEntry(
		'authorizationModules.delete',
	),
	'authorizationModules.get': pingoneSchemaEntry('authorizationModules.get'),
	'authorizationModules.list': pingoneSchemaEntry('authorizationModules.list'),
	'authorizationModules.update': pingoneSchemaEntry(
		'authorizationModules.update',
	),
	'authorizationVersions.get': pingoneSchemaEntry('authorizationVersions.get'),
	'authorizationVersions.getDeploymentPackage': pingoneSchemaEntry(
		'authorizationVersions.getDeploymentPackage',
	),
	'authorizationVersions.list': pingoneSchemaEntry(
		'authorizationVersions.list',
	),
	'brandingSettings.get': pingoneSchemaEntry('brandingSettings.get'),
	'brandingSettings.update': pingoneSchemaEntry('brandingSettings.update'),
	'certificates.create': pingoneSchemaEntry('certificates.create'),
	'certificates.delete': pingoneSchemaEntry('certificates.delete'),
	'certificates.exportAllPem': pingoneSchemaEntry('certificates.exportAllPem'),
	'certificates.exportAllPkcs12': pingoneSchemaEntry(
		'certificates.exportAllPkcs12',
	),
	'certificates.exportPem': pingoneSchemaEntry('certificates.exportPem'),
	'certificates.exportPkcs7': pingoneSchemaEntry('certificates.exportPkcs7'),
	'certificates.get': pingoneSchemaEntry('certificates.get'),
	'certificates.list': pingoneSchemaEntry('certificates.list'),
	'certificates.listApplications': pingoneSchemaEntry(
		'certificates.listApplications',
	),
	'certificates.listIdentityProviders': pingoneSchemaEntry(
		'certificates.listIdentityProviders',
	),
	'connectorInstances.clone': pingoneSchemaEntry('connectorInstances.clone'),
	'connectorInstances.create': pingoneSchemaEntry('connectorInstances.create'),
	'connectorInstances.delete': pingoneSchemaEntry('connectorInstances.delete'),
	'connectorInstances.get': pingoneSchemaEntry('connectorInstances.get'),
	'connectorInstances.list': pingoneSchemaEntry('connectorInstances.list'),
	'connectorInstances.update': pingoneSchemaEntry('connectorInstances.update'),
	'connectors.get': pingoneSchemaEntry('connectors.get'),
	'connectors.getDetails': pingoneSchemaEntry('connectors.getDetails'),
	'connectors.list': pingoneSchemaEntry('connectors.list'),
	'credentialIssuerProfile.get': pingoneSchemaEntry(
		'credentialIssuerProfile.get',
	),
	'credentialIssuerProfile.update': pingoneSchemaEntry(
		'credentialIssuerProfile.update',
	),
	'credentialSigningKeys.create': pingoneSchemaEntry(
		'credentialSigningKeys.create',
	),
	'credentialSigningKeys.delete': pingoneSchemaEntry(
		'credentialSigningKeys.delete',
	),
	'credentialSigningKeys.get': pingoneSchemaEntry('credentialSigningKeys.get'),
	'credentialSigningKeys.list': pingoneSchemaEntry(
		'credentialSigningKeys.list',
	),
	'credentialSigningKeys.update': pingoneSchemaEntry(
		'credentialSigningKeys.update',
	),
	'credentialTypes.create': pingoneSchemaEntry('credentialTypes.create'),
	'credentialTypes.delete': pingoneSchemaEntry('credentialTypes.delete'),
	'credentialTypes.get': pingoneSchemaEntry('credentialTypes.get'),
	'credentialTypes.issuanceRules.applyStagedChanges': pingoneSchemaEntry(
		'credentialTypes.issuanceRules.applyStagedChanges',
	),
	'credentialTypes.issuanceRules.create': pingoneSchemaEntry(
		'credentialTypes.issuanceRules.create',
	),
	'credentialTypes.issuanceRules.delete': pingoneSchemaEntry(
		'credentialTypes.issuanceRules.delete',
	),
	'credentialTypes.issuanceRules.get': pingoneSchemaEntry(
		'credentialTypes.issuanceRules.get',
	),
	'credentialTypes.issuanceRules.getStagedChange': pingoneSchemaEntry(
		'credentialTypes.issuanceRules.getStagedChange',
	),
	'credentialTypes.issuanceRules.getUsageCounts': pingoneSchemaEntry(
		'credentialTypes.issuanceRules.getUsageCounts',
	),
	'credentialTypes.issuanceRules.getUsageDetails': pingoneSchemaEntry(
		'credentialTypes.issuanceRules.getUsageDetails',
	),
	'credentialTypes.issuanceRules.list': pingoneSchemaEntry(
		'credentialTypes.issuanceRules.list',
	),
	'credentialTypes.issuanceRules.listStagedChanges': pingoneSchemaEntry(
		'credentialTypes.issuanceRules.listStagedChanges',
	),
	'credentialTypes.issuanceRules.update': pingoneSchemaEntry(
		'credentialTypes.issuanceRules.update',
	),
	'credentialTypes.list': pingoneSchemaEntry('credentialTypes.list'),
	'credentialTypes.update': pingoneSchemaEntry('credentialTypes.update'),
	'credentialTypes.versions.get': pingoneSchemaEntry(
		'credentialTypes.versions.get',
	),
	'credentialTypes.versions.list': pingoneSchemaEntry(
		'credentialTypes.versions.list',
	),
	'customDomains.create': pingoneSchemaEntry('customDomains.create'),
	'customDomains.delete': pingoneSchemaEntry('customDomains.delete'),
	'customDomains.get': pingoneSchemaEntry('customDomains.get'),
	'customDomains.importCertificate': pingoneSchemaEntry(
		'customDomains.importCertificate',
	),
	'customDomains.list': pingoneSchemaEntry('customDomains.list'),
	'customDomains.update': pingoneSchemaEntry('customDomains.update'),
	'customDomains.verify': pingoneSchemaEntry('customDomains.verify'),
	'customRoles.create': pingoneSchemaEntry('customRoles.create'),
	'customRoles.delete': pingoneSchemaEntry('customRoles.delete'),
	'customRoles.get': pingoneSchemaEntry('customRoles.get'),
	'customRoles.list': pingoneSchemaEntry('customRoles.list'),
	'customRoles.update': pingoneSchemaEntry('customRoles.update'),
	'dataExplorations.create': pingoneSchemaEntry('dataExplorations.create'),
	'dataExplorations.get': pingoneSchemaEntry('dataExplorations.get'),
	'dataExplorations.listEntries': pingoneSchemaEntry(
		'dataExplorations.listEntries',
	),
	'davinciApplications.create': pingoneSchemaEntry(
		'davinciApplications.create',
	),
	'davinciApplications.delete': pingoneSchemaEntry(
		'davinciApplications.delete',
	),
	'davinciApplications.flowPolicies.create': pingoneSchemaEntry(
		'davinciApplications.flowPolicies.create',
	),
	'davinciApplications.flowPolicies.delete': pingoneSchemaEntry(
		'davinciApplications.flowPolicies.delete',
	),
	'davinciApplications.flowPolicies.get': pingoneSchemaEntry(
		'davinciApplications.flowPolicies.get',
	),
	'davinciApplications.flowPolicies.list': pingoneSchemaEntry(
		'davinciApplications.flowPolicies.list',
	),
	'davinciApplications.flowPolicies.listEvents': pingoneSchemaEntry(
		'davinciApplications.flowPolicies.listEvents',
	),
	'davinciApplications.flowPolicies.update': pingoneSchemaEntry(
		'davinciApplications.flowPolicies.update',
	),
	'davinciApplications.get': pingoneSchemaEntry('davinciApplications.get'),
	'davinciApplications.list': pingoneSchemaEntry('davinciApplications.list'),
	'davinciApplications.rotateKey': pingoneSchemaEntry(
		'davinciApplications.rotateKey',
	),
	'davinciApplications.rotateSecret': pingoneSchemaEntry(
		'davinciApplications.rotateSecret',
	),
	'davinciApplications.update': pingoneSchemaEntry(
		'davinciApplications.update',
	),
	'decisionEndpoints.create': pingoneSchemaEntry('decisionEndpoints.create'),
	'decisionEndpoints.delete': pingoneSchemaEntry('decisionEndpoints.delete'),
	'decisionEndpoints.evaluate': pingoneSchemaEntry(
		'decisionEndpoints.evaluate',
	),
	'decisionEndpoints.evaluateBulk': pingoneSchemaEntry(
		'decisionEndpoints.evaluateBulk',
	),
	'decisionEndpoints.get': pingoneSchemaEntry('decisionEndpoints.get'),
	'decisionEndpoints.list': pingoneSchemaEntry('decisionEndpoints.list'),
	'decisionEndpoints.recentDecisions.get': pingoneSchemaEntry(
		'decisionEndpoints.recentDecisions.get',
	),
	'decisionEndpoints.recentDecisions.list': pingoneSchemaEntry(
		'decisionEndpoints.recentDecisions.list',
	),
	'decisionEndpoints.update': pingoneSchemaEntry('decisionEndpoints.update'),
	'deviceAuthenticationPolicies.create': pingoneSchemaEntry(
		'deviceAuthenticationPolicies.create',
	),
	'deviceAuthenticationPolicies.delete': pingoneSchemaEntry(
		'deviceAuthenticationPolicies.delete',
	),
	'deviceAuthenticationPolicies.get': pingoneSchemaEntry(
		'deviceAuthenticationPolicies.get',
	),
	'deviceAuthenticationPolicies.list': pingoneSchemaEntry(
		'deviceAuthenticationPolicies.list',
	),
	'deviceAuthenticationPolicies.migrateFido2': pingoneSchemaEntry(
		'deviceAuthenticationPolicies.migrateFido2',
	),
	'deviceAuthenticationPolicies.update': pingoneSchemaEntry(
		'deviceAuthenticationPolicies.update',
	),
	'digitalWalletApplications.create': pingoneSchemaEntry(
		'digitalWalletApplications.create',
	),
	'digitalWalletApplications.delete': pingoneSchemaEntry(
		'digitalWalletApplications.delete',
	),
	'digitalWalletApplications.get': pingoneSchemaEntry(
		'digitalWalletApplications.get',
	),
	'digitalWalletApplications.list': pingoneSchemaEntry(
		'digitalWalletApplications.list',
	),
	'digitalWalletApplications.update': pingoneSchemaEntry(
		'digitalWalletApplications.update',
	),
	'earlyAccessFeatures.list': pingoneSchemaEntry('earlyAccessFeatures.list'),
	'earlyAccessFeatures.update': pingoneSchemaEntry(
		'earlyAccessFeatures.update',
	),
	'emailDeliverySettings.get': pingoneSchemaEntry('emailDeliverySettings.get'),
	'emailDeliverySettings.reset': pingoneSchemaEntry(
		'emailDeliverySettings.reset',
	),
	'emailDeliverySettings.update': pingoneSchemaEntry(
		'emailDeliverySettings.update',
	),
	'emailDomains.create': pingoneSchemaEntry('emailDomains.create'),
	'emailDomains.delete': pingoneSchemaEntry('emailDomains.delete'),
	'emailDomains.deleteMailFromDomain': pingoneSchemaEntry(
		'emailDomains.deleteMailFromDomain',
	),
	'emailDomains.get': pingoneSchemaEntry('emailDomains.get'),
	'emailDomains.getDkimStatus': pingoneSchemaEntry(
		'emailDomains.getDkimStatus',
	),
	'emailDomains.getMailFromDomain': pingoneSchemaEntry(
		'emailDomains.getMailFromDomain',
	),
	'emailDomains.getOwnershipStatus': pingoneSchemaEntry(
		'emailDomains.getOwnershipStatus',
	),
	'emailDomains.getSpfStatus': pingoneSchemaEntry('emailDomains.getSpfStatus'),
	'emailDomains.list': pingoneSchemaEntry('emailDomains.list'),
	'emailDomains.trustedEmails.activate': pingoneSchemaEntry(
		'emailDomains.trustedEmails.activate',
	),
	'emailDomains.trustedEmails.create': pingoneSchemaEntry(
		'emailDomains.trustedEmails.create',
	),
	'emailDomains.trustedEmails.delete': pingoneSchemaEntry(
		'emailDomains.trustedEmails.delete',
	),
	'emailDomains.trustedEmails.get': pingoneSchemaEntry(
		'emailDomains.trustedEmails.get',
	),
	'emailDomains.trustedEmails.list': pingoneSchemaEntry(
		'emailDomains.trustedEmails.list',
	),
	'emailDomains.trustedEmails.resendCode': pingoneSchemaEntry(
		'emailDomains.trustedEmails.resendCode',
	),
	'emailDomains.updateMailFromDomain': pingoneSchemaEntry(
		'emailDomains.updateMailFromDomain',
	),
	'environments.create': pingoneSchemaEntry('environments.create'),
	'environments.delete': pingoneSchemaEntry('environments.delete'),
	'environments.get': pingoneSchemaEntry('environments.get'),
	'environments.getActiveIdentityCounts': pingoneSchemaEntry(
		'environments.getActiveIdentityCounts',
	),
	'environments.getBillOfMaterials': pingoneSchemaEntry(
		'environments.getBillOfMaterials',
	),
	'environments.getCapabilities': pingoneSchemaEntry(
		'environments.getCapabilities',
	),
	'environments.getTotalIdentities': pingoneSchemaEntry(
		'environments.getTotalIdentities',
	),
	'environments.list': pingoneSchemaEntry('environments.list'),
	'environments.update': pingoneSchemaEntry('environments.update'),
	'environments.updateBillOfMaterials': pingoneSchemaEntry(
		'environments.updateBillOfMaterials',
	),
	'environments.updateStatus': pingoneSchemaEntry('environments.updateStatus'),
	'environments.updateType': pingoneSchemaEntry('environments.updateType'),
	'experiences.create': pingoneSchemaEntry('experiences.create'),
	'experiences.delete': pingoneSchemaEntry('experiences.delete'),
	'experiences.get': pingoneSchemaEntry('experiences.get'),
	'experiences.list': pingoneSchemaEntry('experiences.list'),
	'experiences.update': pingoneSchemaEntry('experiences.update'),
	'externalOAuthServers.create': pingoneSchemaEntry(
		'externalOAuthServers.create',
	),
	'externalOAuthServers.delete': pingoneSchemaEntry(
		'externalOAuthServers.delete',
	),
	'externalOAuthServers.get': pingoneSchemaEntry('externalOAuthServers.get'),
	'externalOAuthServers.list': pingoneSchemaEntry('externalOAuthServers.list'),
	'externalOAuthServers.update': pingoneSchemaEntry(
		'externalOAuthServers.update',
	),
	'fido2Policies.create': pingoneSchemaEntry('fido2Policies.create'),
	'fido2Policies.delete': pingoneSchemaEntry('fido2Policies.delete'),
	'fido2Policies.get': pingoneSchemaEntry('fido2Policies.get'),
	'fido2Policies.list': pingoneSchemaEntry('fido2Policies.list'),
	'fido2Policies.update': pingoneSchemaEntry('fido2Policies.update'),
	'fidoDevicesMetadata.create': pingoneSchemaEntry(
		'fidoDevicesMetadata.create',
	),
	'fidoDevicesMetadata.delete': pingoneSchemaEntry(
		'fidoDevicesMetadata.delete',
	),
	'fidoDevicesMetadata.get': pingoneSchemaEntry('fidoDevicesMetadata.get'),
	'fidoDevicesMetadata.list': pingoneSchemaEntry('fidoDevicesMetadata.list'),
	'flowPolicies.get': pingoneSchemaEntry('flowPolicies.get'),
	'flowPolicies.list': pingoneSchemaEntry('flowPolicies.list'),
	'flows.clone': pingoneSchemaEntry('flows.clone'),
	'flows.create': pingoneSchemaEntry('flows.create'),
	'flows.delete': pingoneSchemaEntry('flows.delete'),
	'flows.deploy': pingoneSchemaEntry('flows.deploy'),
	'flows.get': pingoneSchemaEntry('flows.get'),
	'flows.import': pingoneSchemaEntry('flows.import'),
	'flows.importLegacy': pingoneSchemaEntry('flows.importLegacy'),
	'flows.list': pingoneSchemaEntry('flows.list'),
	'flows.setEnabled': pingoneSchemaEntry('flows.setEnabled'),
	'flows.update': pingoneSchemaEntry('flows.update'),
	'flows.validate': pingoneSchemaEntry('flows.validate'),
	'flows.versions.delete': pingoneSchemaEntry('flows.versions.delete'),
	'flows.versions.export': pingoneSchemaEntry('flows.versions.export'),
	'flows.versions.get': pingoneSchemaEntry('flows.versions.get'),
	'flows.versions.getDetails': pingoneSchemaEntry('flows.versions.getDetails'),
	'flows.versions.list': pingoneSchemaEntry('flows.versions.list'),
	'flows.versions.revert': pingoneSchemaEntry('flows.versions.revert'),
	'flows.versions.setAlias': pingoneSchemaEntry('flows.versions.setAlias'),
	'forms.create': pingoneSchemaEntry('forms.create'),
	'forms.delete': pingoneSchemaEntry('forms.delete'),
	'forms.export': pingoneSchemaEntry('forms.export'),
	'forms.get': pingoneSchemaEntry('forms.get'),
	'forms.import': pingoneSchemaEntry('forms.import'),
	'forms.list': pingoneSchemaEntry('forms.list'),
	'forms.update': pingoneSchemaEntry('forms.update'),
	'gateways.create': pingoneSchemaEntry('gateways.create'),
	'gateways.credentials.create': pingoneSchemaEntry(
		'gateways.credentials.create',
	),
	'gateways.credentials.delete': pingoneSchemaEntry(
		'gateways.credentials.delete',
	),
	'gateways.credentials.get': pingoneSchemaEntry('gateways.credentials.get'),
	'gateways.credentials.list': pingoneSchemaEntry('gateways.credentials.list'),
	'gateways.delete': pingoneSchemaEntry('gateways.delete'),
	'gateways.get': pingoneSchemaEntry('gateways.get'),
	'gateways.instances.get': pingoneSchemaEntry('gateways.instances.get'),
	'gateways.instances.list': pingoneSchemaEntry('gateways.instances.list'),
	'gateways.list': pingoneSchemaEntry('gateways.list'),
	'gateways.roleAssignments.create': pingoneSchemaEntry(
		'gateways.roleAssignments.create',
	),
	'gateways.roleAssignments.delete': pingoneSchemaEntry(
		'gateways.roleAssignments.delete',
	),
	'gateways.roleAssignments.get': pingoneSchemaEntry(
		'gateways.roleAssignments.get',
	),
	'gateways.roleAssignments.list': pingoneSchemaEntry(
		'gateways.roleAssignments.list',
	),
	'gateways.update': pingoneSchemaEntry('gateways.update'),
	'groups.create': pingoneSchemaEntry('groups.create'),
	'groups.delete': pingoneSchemaEntry('groups.delete'),
	'groups.get': pingoneSchemaEntry('groups.get'),
	'groups.getSyncedRule': pingoneSchemaEntry('groups.getSyncedRule'),
	'groups.list': pingoneSchemaEntry('groups.list'),
	'groups.listSyncedRules': pingoneSchemaEntry('groups.listSyncedRules'),
	'groups.parentGroups.add': pingoneSchemaEntry('groups.parentGroups.add'),
	'groups.parentGroups.get': pingoneSchemaEntry('groups.parentGroups.get'),
	'groups.parentGroups.list': pingoneSchemaEntry('groups.parentGroups.list'),
	'groups.parentGroups.remove': pingoneSchemaEntry(
		'groups.parentGroups.remove',
	),
	'groups.roleAssignments.create': pingoneSchemaEntry(
		'groups.roleAssignments.create',
	),
	'groups.roleAssignments.delete': pingoneSchemaEntry(
		'groups.roleAssignments.delete',
	),
	'groups.roleAssignments.get': pingoneSchemaEntry(
		'groups.roleAssignments.get',
	),
	'groups.roleAssignments.list': pingoneSchemaEntry(
		'groups.roleAssignments.list',
	),
	'groups.update': pingoneSchemaEntry('groups.update'),
	'identityProviders.attributes.create': pingoneSchemaEntry(
		'identityProviders.attributes.create',
	),
	'identityProviders.attributes.delete': pingoneSchemaEntry(
		'identityProviders.attributes.delete',
	),
	'identityProviders.attributes.get': pingoneSchemaEntry(
		'identityProviders.attributes.get',
	),
	'identityProviders.attributes.list': pingoneSchemaEntry(
		'identityProviders.attributes.list',
	),
	'identityProviders.attributes.update': pingoneSchemaEntry(
		'identityProviders.attributes.update',
	),
	'identityProviders.create': pingoneSchemaEntry('identityProviders.create'),
	'identityProviders.delete': pingoneSchemaEntry('identityProviders.delete'),
	'identityProviders.discover': pingoneSchemaEntry(
		'identityProviders.discover',
	),
	'identityProviders.get': pingoneSchemaEntry('identityProviders.get'),
	'identityProviders.list': pingoneSchemaEntry('identityProviders.list'),
	'identityProviders.update': pingoneSchemaEntry('identityProviders.update'),
	'images.create': pingoneSchemaEntry('images.create'),
	'images.delete': pingoneSchemaEntry('images.delete'),
	'images.get': pingoneSchemaEntry('images.get'),
	'inboundTrafficPolicies.create': pingoneSchemaEntry(
		'inboundTrafficPolicies.create',
	),
	'inboundTrafficPolicies.delete': pingoneSchemaEntry(
		'inboundTrafficPolicies.delete',
	),
	'inboundTrafficPolicies.get': pingoneSchemaEntry(
		'inboundTrafficPolicies.get',
	),
	'inboundTrafficPolicies.list': pingoneSchemaEntry(
		'inboundTrafficPolicies.list',
	),
	'inboundTrafficPolicies.update': pingoneSchemaEntry(
		'inboundTrafficPolicies.update',
	),
	'integrations.get': pingoneSchemaEntry('integrations.get'),
	'integrations.list': pingoneSchemaEntry('integrations.list'),
	'integrations.versions.get': pingoneSchemaEntry('integrations.versions.get'),
	'integrations.versions.getAsset': pingoneSchemaEntry(
		'integrations.versions.getAsset',
	),
	'integrations.versions.getAttribute': pingoneSchemaEntry(
		'integrations.versions.getAttribute',
	),
	'integrations.versions.list': pingoneSchemaEntry(
		'integrations.versions.list',
	),
	'integrations.versions.listAttributes': pingoneSchemaEntry(
		'integrations.versions.listAttributes',
	),
	'keyRotationPolicies.create': pingoneSchemaEntry(
		'keyRotationPolicies.create',
	),
	'keyRotationPolicies.delete': pingoneSchemaEntry(
		'keyRotationPolicies.delete',
	),
	'keyRotationPolicies.get': pingoneSchemaEntry('keyRotationPolicies.get'),
	'keyRotationPolicies.getJwks': pingoneSchemaEntry(
		'keyRotationPolicies.getJwks',
	),
	'keyRotationPolicies.list': pingoneSchemaEntry('keyRotationPolicies.list'),
	'keyRotationPolicies.update': pingoneSchemaEntry(
		'keyRotationPolicies.update',
	),
	'keys.create': pingoneSchemaEntry('keys.create'),
	'keys.delete': pingoneSchemaEntry('keys.delete'),
	'keys.exportCsr': pingoneSchemaEntry('keys.exportCsr'),
	'keys.exportJwks': pingoneSchemaEntry('keys.exportJwks'),
	'keys.exportPem': pingoneSchemaEntry('keys.exportPem'),
	'keys.exportPkcs7': pingoneSchemaEntry('keys.exportPkcs7'),
	'keys.get': pingoneSchemaEntry('keys.get'),
	'keys.importCsrResponse': pingoneSchemaEntry('keys.importCsrResponse'),
	'keys.list': pingoneSchemaEntry('keys.list'),
	'keys.listApplications': pingoneSchemaEntry('keys.listApplications'),
	'keys.listIdentityProviders': pingoneSchemaEntry(
		'keys.listIdentityProviders',
	),
	'keys.listSubscriptions': pingoneSchemaEntry('keys.listSubscriptions'),
	'keys.update': pingoneSchemaEntry('keys.update'),
	'languages.create': pingoneSchemaEntry('languages.create'),
	'languages.delete': pingoneSchemaEntry('languages.delete'),
	'languages.get': pingoneSchemaEntry('languages.get'),
	'languages.list': pingoneSchemaEntry('languages.list'),
	'languages.status.create': pingoneSchemaEntry('languages.status.create'),
	'languages.status.delete': pingoneSchemaEntry('languages.status.delete'),
	'languages.status.get': pingoneSchemaEntry('languages.status.get'),
	'languages.status.list': pingoneSchemaEntry('languages.status.list'),
	'languages.status.update': pingoneSchemaEntry('languages.status.update'),
	'languages.update': pingoneSchemaEntry('languages.update'),
	'logoutSettings.get': pingoneSchemaEntry('logoutSettings.get'),
	'logoutSettings.update': pingoneSchemaEntry('logoutSettings.update'),
	'metrics.getDavinciCounts': pingoneSchemaEntry('metrics.getDavinciCounts'),
	'mfaSettings.get': pingoneSchemaEntry('mfaSettings.get'),
	'mfaSettings.reset': pingoneSchemaEntry('mfaSettings.reset'),
	'mfaSettings.update': pingoneSchemaEntry('mfaSettings.update'),
	'notifications.testPush': pingoneSchemaEntry('notifications.testPush'),
	'notificationsPolicies.create': pingoneSchemaEntry(
		'notificationsPolicies.create',
	),
	'notificationsPolicies.delete': pingoneSchemaEntry(
		'notificationsPolicies.delete',
	),
	'notificationsPolicies.get': pingoneSchemaEntry('notificationsPolicies.get'),
	'notificationsPolicies.list': pingoneSchemaEntry(
		'notificationsPolicies.list',
	),
	'notificationsPolicies.update': pingoneSchemaEntry(
		'notificationsPolicies.update',
	),
	'notificationsSettings.get': pingoneSchemaEntry('notificationsSettings.get'),
	'notificationsSettings.reset': pingoneSchemaEntry(
		'notificationsSettings.reset',
	),
	'notificationsSettings.update': pingoneSchemaEntry(
		'notificationsSettings.update',
	),
	'oathJobs.createTokens': pingoneSchemaEntry('oathJobs.createTokens'),
	'oathJobs.get': pingoneSchemaEntry('oathJobs.get'),
	'oathJobs.revokeTokens': pingoneSchemaEntry('oathJobs.revokeTokens'),
	'oathTokens.create': pingoneSchemaEntry('oathTokens.create'),
	'oathTokens.delete': pingoneSchemaEntry('oathTokens.delete'),
	'oathTokens.get': pingoneSchemaEntry('oathTokens.get'),
	'oathTokens.list': pingoneSchemaEntry('oathTokens.list'),
	'oathTokens.resync': pingoneSchemaEntry('oathTokens.resync'),
	'organizations.get': pingoneSchemaEntry('organizations.get'),
	'organizations.getCapabilities': pingoneSchemaEntry(
		'organizations.getCapabilities',
	),
	'organizations.licenses.get': pingoneSchemaEntry(
		'organizations.licenses.get',
	),
	'organizations.licenses.getActiveIdentityCounts': pingoneSchemaEntry(
		'organizations.licenses.getActiveIdentityCounts',
	),
	'organizations.licenses.getName': pingoneSchemaEntry(
		'organizations.licenses.getName',
	),
	'organizations.licenses.list': pingoneSchemaEntry(
		'organizations.licenses.list',
	),
	'organizations.licenses.updateName': pingoneSchemaEntry(
		'organizations.licenses.updateName',
	),
	'organizations.list': pingoneSchemaEntry('organizations.list'),
	'passwordPolicies.create': pingoneSchemaEntry('passwordPolicies.create'),
	'passwordPolicies.delete': pingoneSchemaEntry('passwordPolicies.delete'),
	'passwordPolicies.get': pingoneSchemaEntry('passwordPolicies.get'),
	'passwordPolicies.list': pingoneSchemaEntry('passwordPolicies.list'),
	'passwordPolicies.update': pingoneSchemaEntry('passwordPolicies.update'),
	'phoneDeliverySettings.create': pingoneSchemaEntry(
		'phoneDeliverySettings.create',
	),
	'phoneDeliverySettings.delete': pingoneSchemaEntry(
		'phoneDeliverySettings.delete',
	),
	'phoneDeliverySettings.get': pingoneSchemaEntry('phoneDeliverySettings.get'),
	'phoneDeliverySettings.list': pingoneSchemaEntry(
		'phoneDeliverySettings.list',
	),
	'phoneDeliverySettings.update': pingoneSchemaEntry(
		'phoneDeliverySettings.update',
	),
	'populations.create': pingoneSchemaEntry('populations.create'),
	'populations.delete': pingoneSchemaEntry('populations.delete'),
	'populations.get': pingoneSchemaEntry('populations.get'),
	'populations.getDefaultIdentityProvider': pingoneSchemaEntry(
		'populations.getDefaultIdentityProvider',
	),
	'populations.list': pingoneSchemaEntry('populations.list'),
	'populations.update': pingoneSchemaEntry('populations.update'),
	'populations.updateDefaultIdentityProvider': pingoneSchemaEntry(
		'populations.updateDefaultIdentityProvider',
	),
	'presentationSessions.create': pingoneSchemaEntry(
		'presentationSessions.create',
	),
	'presentationSessions.delete': pingoneSchemaEntry(
		'presentationSessions.delete',
	),
	'presentationSessions.get': pingoneSchemaEntry('presentationSessions.get'),
	'presentationSessions.getCredentialData': pingoneSchemaEntry(
		'presentationSessions.getCredentialData',
	),
	'presentationSessions.getSessionData': pingoneSchemaEntry(
		'presentationSessions.getSessionData',
	),
	'promotionConfiguration.get': pingoneSchemaEntry(
		'promotionConfiguration.get',
	),
	'promotionConfiguration.update': pingoneSchemaEntry(
		'promotionConfiguration.update',
	),
	'promotionMappings.get': pingoneSchemaEntry('promotionMappings.get'),
	'promotionVariableDeclarations.create': pingoneSchemaEntry(
		'promotionVariableDeclarations.create',
	),
	'promotionVariableDeclarations.delete': pingoneSchemaEntry(
		'promotionVariableDeclarations.delete',
	),
	'promotionVariableDeclarations.get': pingoneSchemaEntry(
		'promotionVariableDeclarations.get',
	),
	'promotionVariableDeclarations.list': pingoneSchemaEntry(
		'promotionVariableDeclarations.list',
	),
	'promotionVariableDeclarations.replace': pingoneSchemaEntry(
		'promotionVariableDeclarations.replace',
	),
	'promotionVariableDeclarations.update': pingoneSchemaEntry(
		'promotionVariableDeclarations.update',
	),
	'promotionVariableDefinitions.create': pingoneSchemaEntry(
		'promotionVariableDefinitions.create',
	),
	'promotionVariableDefinitions.delete': pingoneSchemaEntry(
		'promotionVariableDefinitions.delete',
	),
	'promotionVariableDefinitions.get': pingoneSchemaEntry(
		'promotionVariableDefinitions.get',
	),
	'promotionVariableDefinitions.list': pingoneSchemaEntry(
		'promotionVariableDefinitions.list',
	),
	'promotionVariableDefinitions.update': pingoneSchemaEntry(
		'promotionVariableDefinitions.update',
	),
	'promotionVariables.listResources': pingoneSchemaEntry(
		'promotionVariables.listResources',
	),
	'promotions.create': pingoneSchemaEntry('promotions.create'),
	'promotions.delete': pingoneSchemaEntry('promotions.delete'),
	'promotions.get': pingoneSchemaEntry('promotions.get'),
	'promotions.getStatus': pingoneSchemaEntry('promotions.getStatus'),
	'promotions.list': pingoneSchemaEntry('promotions.list'),
	'promotions.listSteps': pingoneSchemaEntry('promotions.listSteps'),
	'promotions.rollBack': pingoneSchemaEntry('promotions.rollBack'),
	'promotions.start': pingoneSchemaEntry('promotions.start'),
	'promotions.update': pingoneSchemaEntry('promotions.update'),
	'propagation.mappings.delete': pingoneSchemaEntry(
		'propagation.mappings.delete',
	),
	'propagation.mappings.get': pingoneSchemaEntry('propagation.mappings.get'),
	'propagation.mappings.update': pingoneSchemaEntry(
		'propagation.mappings.update',
	),
	'propagation.plans.create': pingoneSchemaEntry('propagation.plans.create'),
	'propagation.plans.createRule': pingoneSchemaEntry(
		'propagation.plans.createRule',
	),
	'propagation.plans.delete': pingoneSchemaEntry('propagation.plans.delete'),
	'propagation.plans.get': pingoneSchemaEntry('propagation.plans.get'),
	'propagation.plans.list': pingoneSchemaEntry('propagation.plans.list'),
	'propagation.plans.listRules': pingoneSchemaEntry(
		'propagation.plans.listRules',
	),
	'propagation.plans.update': pingoneSchemaEntry('propagation.plans.update'),
	'propagation.provisioningSyncs.importGroups': pingoneSchemaEntry(
		'propagation.provisioningSyncs.importGroups',
	),
	'propagation.revisions.create': pingoneSchemaEntry(
		'propagation.revisions.create',
	),
	'propagation.revisions.get': pingoneSchemaEntry('propagation.revisions.get'),
	'propagation.revisions.getLatest': pingoneSchemaEntry(
		'propagation.revisions.getLatest',
	),
	'propagation.rules.createMapping': pingoneSchemaEntry(
		'propagation.rules.createMapping',
	),
	'propagation.rules.delete': pingoneSchemaEntry('propagation.rules.delete'),
	'propagation.rules.get': pingoneSchemaEntry('propagation.rules.get'),
	'propagation.rules.getSyncedGroup': pingoneSchemaEntry(
		'propagation.rules.getSyncedGroup',
	),
	'propagation.rules.list': pingoneSchemaEntry('propagation.rules.list'),
	'propagation.rules.listMappings': pingoneSchemaEntry(
		'propagation.rules.listMappings',
	),
	'propagation.rules.listSyncedGroups': pingoneSchemaEntry(
		'propagation.rules.listSyncedGroups',
	),
	'propagation.rules.update': pingoneSchemaEntry('propagation.rules.update'),
	'propagation.storeMetadata.readAquera': pingoneSchemaEntry(
		'propagation.storeMetadata.readAquera',
	),
	'propagation.storeMetadata.readAzureActiveDirectorySAML2': pingoneSchemaEntry(
		'propagation.storeMetadata.readAzureActiveDirectorySAML2',
	),
	'propagation.storeMetadata.readDirectory': pingoneSchemaEntry(
		'propagation.storeMetadata.readDirectory',
	),
	'propagation.storeMetadata.readGitHubEMU': pingoneSchemaEntry(
		'propagation.storeMetadata.readGitHubEMU',
	),
	'propagation.storeMetadata.readGoogleApps': pingoneSchemaEntry(
		'propagation.storeMetadata.readGoogleApps',
	),
	'propagation.storeMetadata.readLdapGateway': pingoneSchemaEntry(
		'propagation.storeMetadata.readLdapGateway',
	),
	'propagation.storeMetadata.readPingOne': pingoneSchemaEntry(
		'propagation.storeMetadata.readPingOne',
	),
	'propagation.storeMetadata.readSalesforce': pingoneSchemaEntry(
		'propagation.storeMetadata.readSalesforce',
	),
	'propagation.storeMetadata.readSalesforceContacts': pingoneSchemaEntry(
		'propagation.storeMetadata.readSalesforceContacts',
	),
	'propagation.storeMetadata.readScim': pingoneSchemaEntry(
		'propagation.storeMetadata.readScim',
	),
	'propagation.storeMetadata.readServiceNow': pingoneSchemaEntry(
		'propagation.storeMetadata.readServiceNow',
	),
	'propagation.storeMetadata.readSlack': pingoneSchemaEntry(
		'propagation.storeMetadata.readSlack',
	),
	'propagation.storeMetadata.readWorkday': pingoneSchemaEntry(
		'propagation.storeMetadata.readWorkday',
	),
	'propagation.storeMetadata.readZoom': pingoneSchemaEntry(
		'propagation.storeMetadata.readZoom',
	),
	'propagation.stores.create': pingoneSchemaEntry('propagation.stores.create'),
	'propagation.stores.delete': pingoneSchemaEntry('propagation.stores.delete'),
	'propagation.stores.get': pingoneSchemaEntry('propagation.stores.get'),
	'propagation.stores.list': pingoneSchemaEntry('propagation.stores.list'),
	'propagation.stores.testConnection': pingoneSchemaEntry(
		'propagation.stores.testConnection',
	),
	'propagation.stores.update': pingoneSchemaEntry('propagation.stores.update'),
	'rateLimitIpConfigs.create': pingoneSchemaEntry('rateLimitIpConfigs.create'),
	'rateLimitIpConfigs.delete': pingoneSchemaEntry('rateLimitIpConfigs.delete'),
	'rateLimitIpConfigs.get': pingoneSchemaEntry('rateLimitIpConfigs.get'),
	'rateLimitIpConfigs.list': pingoneSchemaEntry('rateLimitIpConfigs.list'),
	'recaptchaV2Config.get': pingoneSchemaEntry('recaptchaV2Config.get'),
	'recaptchaV2Config.reset': pingoneSchemaEntry('recaptchaV2Config.reset'),
	'recaptchaV2Config.update': pingoneSchemaEntry('recaptchaV2Config.update'),
	'resources.applicationResources.create': pingoneSchemaEntry(
		'resources.applicationResources.create',
	),
	'resources.applicationResources.delete': pingoneSchemaEntry(
		'resources.applicationResources.delete',
	),
	'resources.applicationResources.get': pingoneSchemaEntry(
		'resources.applicationResources.get',
	),
	'resources.applicationResources.list': pingoneSchemaEntry(
		'resources.applicationResources.list',
	),
	'resources.applicationResources.update': pingoneSchemaEntry(
		'resources.applicationResources.update',
	),
	'resources.attributes.create': pingoneSchemaEntry(
		'resources.attributes.create',
	),
	'resources.attributes.delete': pingoneSchemaEntry(
		'resources.attributes.delete',
	),
	'resources.attributes.get': pingoneSchemaEntry('resources.attributes.get'),
	'resources.attributes.list': pingoneSchemaEntry('resources.attributes.list'),
	'resources.attributes.update': pingoneSchemaEntry(
		'resources.attributes.update',
	),
	'resources.create': pingoneSchemaEntry('resources.create'),
	'resources.delete': pingoneSchemaEntry('resources.delete'),
	'resources.deletePreviousSecret': pingoneSchemaEntry(
		'resources.deletePreviousSecret',
	),
	'resources.get': pingoneSchemaEntry('resources.get'),
	'resources.getSecret': pingoneSchemaEntry('resources.getSecret'),
	'resources.list': pingoneSchemaEntry('resources.list'),
	'resources.listApplicationPermissions': pingoneSchemaEntry(
		'resources.listApplicationPermissions',
	),
	'resources.rotateSecret': pingoneSchemaEntry('resources.rotateSecret'),
	'resources.scopes.create': pingoneSchemaEntry('resources.scopes.create'),
	'resources.scopes.delete': pingoneSchemaEntry('resources.scopes.delete'),
	'resources.scopes.get': pingoneSchemaEntry('resources.scopes.get'),
	'resources.scopes.list': pingoneSchemaEntry('resources.scopes.list'),
	'resources.scopes.update': pingoneSchemaEntry('resources.scopes.update'),
	'resources.update': pingoneSchemaEntry('resources.update'),
	'riskEvaluations.create': pingoneSchemaEntry('riskEvaluations.create'),
	'riskEvaluations.get': pingoneSchemaEntry('riskEvaluations.get'),
	'riskEvaluations.updateEvent': pingoneSchemaEntry(
		'riskEvaluations.updateEvent',
	),
	'riskFeedback.send': pingoneSchemaEntry('riskFeedback.send'),
	'riskFeedback.sendBulk': pingoneSchemaEntry('riskFeedback.sendBulk'),
	'riskPolicySets.create': pingoneSchemaEntry('riskPolicySets.create'),
	'riskPolicySets.delete': pingoneSchemaEntry('riskPolicySets.delete'),
	'riskPolicySets.get': pingoneSchemaEntry('riskPolicySets.get'),
	'riskPolicySets.list': pingoneSchemaEntry('riskPolicySets.list'),
	'riskPolicySets.reorder': pingoneSchemaEntry('riskPolicySets.reorder'),
	'riskPolicySets.update': pingoneSchemaEntry('riskPolicySets.update'),
	'riskPredictors.create': pingoneSchemaEntry('riskPredictors.create'),
	'riskPredictors.delete': pingoneSchemaEntry('riskPredictors.delete'),
	'riskPredictors.get': pingoneSchemaEntry('riskPredictors.get'),
	'riskPredictors.list': pingoneSchemaEntry('riskPredictors.list'),
	'riskPredictors.update': pingoneSchemaEntry('riskPredictors.update'),
	'riskSettings.get': pingoneSchemaEntry('riskSettings.get'),
	'riskSettings.update': pingoneSchemaEntry('riskSettings.update'),
	'riskUserProfiles.reset': pingoneSchemaEntry('riskUserProfiles.reset'),
	'roles.get': pingoneSchemaEntry('roles.get'),
	'roles.list': pingoneSchemaEntry('roles.list'),
	'schemas.attributes.create': pingoneSchemaEntry('schemas.attributes.create'),
	'schemas.attributes.delete': pingoneSchemaEntry('schemas.attributes.delete'),
	'schemas.attributes.get': pingoneSchemaEntry('schemas.attributes.get'),
	'schemas.attributes.list': pingoneSchemaEntry('schemas.attributes.list'),
	'schemas.attributes.replace': pingoneSchemaEntry(
		'schemas.attributes.replace',
	),
	'schemas.attributes.update': pingoneSchemaEntry('schemas.attributes.update'),
	'schemas.get': pingoneSchemaEntry('schemas.get'),
	'schemas.list': pingoneSchemaEntry('schemas.list'),
	'sessions.delete': pingoneSchemaEntry('sessions.delete'),
	'sessions.get': pingoneSchemaEntry('sessions.get'),
	'sessions.listSloParticipants': pingoneSchemaEntry(
		'sessions.listSloParticipants',
	),
	'sessions.logout': pingoneSchemaEntry('sessions.logout'),
	'sessions.update': pingoneSchemaEntry('sessions.update'),
	'signOnPolicies.actions.create': pingoneSchemaEntry(
		'signOnPolicies.actions.create',
	),
	'signOnPolicies.actions.delete': pingoneSchemaEntry(
		'signOnPolicies.actions.delete',
	),
	'signOnPolicies.actions.get': pingoneSchemaEntry(
		'signOnPolicies.actions.get',
	),
	'signOnPolicies.actions.list': pingoneSchemaEntry(
		'signOnPolicies.actions.list',
	),
	'signOnPolicies.actions.update': pingoneSchemaEntry(
		'signOnPolicies.actions.update',
	),
	'signOnPolicies.create': pingoneSchemaEntry('signOnPolicies.create'),
	'signOnPolicies.delete': pingoneSchemaEntry('signOnPolicies.delete'),
	'signOnPolicies.get': pingoneSchemaEntry('signOnPolicies.get'),
	'signOnPolicies.list': pingoneSchemaEntry('signOnPolicies.list'),
	'signOnPolicies.update': pingoneSchemaEntry('signOnPolicies.update'),
	'snapshots.create': pingoneSchemaEntry('snapshots.create'),
	'snapshots.getLatest': pingoneSchemaEntry('snapshots.getLatest'),
	'snapshots.listEmbedded': pingoneSchemaEntry('snapshots.listEmbedded'),
	'snapshots.versions.get': pingoneSchemaEntry('snapshots.versions.get'),
	'snapshots.versions.list': pingoneSchemaEntry('snapshots.versions.list'),
	'snapshots.versions.listEmbedded': pingoneSchemaEntry(
		'snapshots.versions.listEmbedded',
	),
	'ssoCookieSettings.get': pingoneSchemaEntry('ssoCookieSettings.get'),
	'ssoCookieSettings.update': pingoneSchemaEntry('ssoCookieSettings.update'),
	'subscriptions.create': pingoneSchemaEntry('subscriptions.create'),
	'subscriptions.delete': pingoneSchemaEntry('subscriptions.delete'),
	'subscriptions.get': pingoneSchemaEntry('subscriptions.get'),
	'subscriptions.list': pingoneSchemaEntry('subscriptions.list'),
	'subscriptions.test': pingoneSchemaEntry('subscriptions.test'),
	'subscriptions.update': pingoneSchemaEntry('subscriptions.update'),
	'templates.contents.create': pingoneSchemaEntry('templates.contents.create'),
	'templates.contents.delete': pingoneSchemaEntry('templates.contents.delete'),
	'templates.contents.deleteVariants': pingoneSchemaEntry(
		'templates.contents.deleteVariants',
	),
	'templates.contents.get': pingoneSchemaEntry('templates.contents.get'),
	'templates.contents.list': pingoneSchemaEntry('templates.contents.list'),
	'templates.contents.update': pingoneSchemaEntry('templates.contents.update'),
	'templates.contents.updateVariants': pingoneSchemaEntry(
		'templates.contents.updateVariants',
	),
	'templates.get': pingoneSchemaEntry('templates.get'),
	'templates.list': pingoneSchemaEntry('templates.list'),
	'themes.create': pingoneSchemaEntry('themes.create'),
	'themes.delete': pingoneSchemaEntry('themes.delete'),
	'themes.get': pingoneSchemaEntry('themes.get'),
	'themes.getDefault': pingoneSchemaEntry('themes.getDefault'),
	'themes.list': pingoneSchemaEntry('themes.list'),
	'themes.migrate': pingoneSchemaEntry('themes.migrate'),
	'themes.update': pingoneSchemaEntry('themes.update'),
	'themes.updateDefault': pingoneSchemaEntry('themes.updateDefault'),
	'translations.create': pingoneSchemaEntry('translations.create'),
	'translations.delete': pingoneSchemaEntry('translations.delete'),
	'translations.get': pingoneSchemaEntry('translations.get'),
	'translations.update': pingoneSchemaEntry('translations.update'),
	'trustedIssuers.create': pingoneSchemaEntry('trustedIssuers.create'),
	'trustedIssuers.delete': pingoneSchemaEntry('trustedIssuers.delete'),
	'trustedIssuers.get': pingoneSchemaEntry('trustedIssuers.get'),
	'trustedIssuers.list': pingoneSchemaEntry('trustedIssuers.list'),
	'trustedIssuers.update': pingoneSchemaEntry('trustedIssuers.update'),
	'uiTemplates.create': pingoneSchemaEntry('uiTemplates.create'),
	'uiTemplates.delete': pingoneSchemaEntry('uiTemplates.delete'),
	'uiTemplates.get': pingoneSchemaEntry('uiTemplates.get'),
	'uiTemplates.list': pingoneSchemaEntry('uiTemplates.list'),
	'userActivities.list': pingoneSchemaEntry('userActivities.list'),
	'users.agreementConsents.accept': pingoneSchemaEntry(
		'users.agreementConsents.accept',
	),
	'users.agreementConsents.get': pingoneSchemaEntry(
		'users.agreementConsents.get',
	),
	'users.agreementConsents.list': pingoneSchemaEntry(
		'users.agreementConsents.list',
	),
	'users.agreementConsents.revoke': pingoneSchemaEntry(
		'users.agreementConsents.revoke',
	),
	'users.applicationRoles.create': pingoneSchemaEntry(
		'users.applicationRoles.create',
	),
	'users.applicationRoles.delete': pingoneSchemaEntry(
		'users.applicationRoles.delete',
	),
	'users.applicationRoles.list': pingoneSchemaEntry(
		'users.applicationRoles.list',
	),
	'users.checkPassword': pingoneSchemaEntry('users.checkPassword'),
	'users.create': pingoneSchemaEntry('users.create'),
	'users.credentialOffers.create': pingoneSchemaEntry(
		'users.credentialOffers.create',
	),
	'users.credentialOffers.get': pingoneSchemaEntry(
		'users.credentialOffers.get',
	),
	'users.credentials.create': pingoneSchemaEntry('users.credentials.create'),
	'users.credentials.delete': pingoneSchemaEntry('users.credentials.delete'),
	'users.credentials.get': pingoneSchemaEntry('users.credentials.get'),
	'users.credentials.getWallet': pingoneSchemaEntry(
		'users.credentials.getWallet',
	),
	'users.credentials.list': pingoneSchemaEntry('users.credentials.list'),
	'users.credentials.listWallets': pingoneSchemaEntry(
		'users.credentials.listWallets',
	),
	'users.credentials.revoke': pingoneSchemaEntry('users.credentials.revoke'),
	'users.credentials.update': pingoneSchemaEntry('users.credentials.update'),
	'users.delete': pingoneSchemaEntry('users.delete'),
	'users.deleteIdentityAssurance': pingoneSchemaEntry(
		'users.deleteIdentityAssurance',
	),
	'users.devices.activate': pingoneSchemaEntry('users.devices.activate'),
	'users.devices.block': pingoneSchemaEntry('users.devices.block'),
	'users.devices.create': pingoneSchemaEntry('users.devices.create'),
	'users.devices.delete': pingoneSchemaEntry('users.devices.delete'),
	'users.devices.get': pingoneSchemaEntry('users.devices.get'),
	'users.devices.list': pingoneSchemaEntry('users.devices.list'),
	'users.devices.resendPairingCode': pingoneSchemaEntry(
		'users.devices.resendPairingCode',
	),
	'users.devices.resetOrder': pingoneSchemaEntry('users.devices.resetOrder'),
	'users.devices.sendLogs': pingoneSchemaEntry('users.devices.sendLogs'),
	'users.devices.setOrder': pingoneSchemaEntry('users.devices.setOrder'),
	'users.devices.unblock': pingoneSchemaEntry('users.devices.unblock'),
	'users.devices.unlock': pingoneSchemaEntry('users.devices.unlock'),
	'users.devices.updateNickname': pingoneSchemaEntry(
		'users.devices.updateNickname',
	),
	'users.digitalWallets.create': pingoneSchemaEntry(
		'users.digitalWallets.create',
	),
	'users.digitalWallets.delete': pingoneSchemaEntry(
		'users.digitalWallets.delete',
	),
	'users.digitalWallets.get': pingoneSchemaEntry('users.digitalWallets.get'),
	'users.digitalWallets.list': pingoneSchemaEntry('users.digitalWallets.list'),
	'users.digitalWallets.listCredentials': pingoneSchemaEntry(
		'users.digitalWallets.listCredentials',
	),
	'users.digitalWallets.update': pingoneSchemaEntry(
		'users.digitalWallets.update',
	),
	'users.forcePasswordChange': pingoneSchemaEntry('users.forcePasswordChange'),
	'users.get': pingoneSchemaEntry('users.get'),
	'users.getEnabled': pingoneSchemaEntry('users.getEnabled'),
	'users.getIdentityAssurance': pingoneSchemaEntry(
		'users.getIdentityAssurance',
	),
	'users.getIdentityProvider': pingoneSchemaEntry('users.getIdentityProvider'),
	'users.getMfaBypass': pingoneSchemaEntry('users.getMfaBypass'),
	'users.getMfaEnabled': pingoneSchemaEntry('users.getMfaEnabled'),
	'users.getPasswordState': pingoneSchemaEntry('users.getPasswordState'),
	'users.getPopulation': pingoneSchemaEntry('users.getPopulation'),
	'users.getSyncedRule': pingoneSchemaEntry('users.getSyncedRule'),
	'users.getVerifyStatus': pingoneSchemaEntry('users.getVerifyStatus'),
	'users.groups.add': pingoneSchemaEntry('users.groups.add'),
	'users.groups.get': pingoneSchemaEntry('users.groups.get'),
	'users.groups.list': pingoneSchemaEntry('users.groups.list'),
	'users.groups.remove': pingoneSchemaEntry('users.groups.remove'),
	'users.import': pingoneSchemaEntry('users.import'),
	'users.invite': pingoneSchemaEntry('users.invite'),
	'users.linkedAccounts.create': pingoneSchemaEntry(
		'users.linkedAccounts.create',
	),
	'users.linkedAccounts.delete': pingoneSchemaEntry(
		'users.linkedAccounts.delete',
	),
	'users.linkedAccounts.get': pingoneSchemaEntry('users.linkedAccounts.get'),
	'users.linkedAccounts.list': pingoneSchemaEntry('users.linkedAccounts.list'),
	'users.list': pingoneSchemaEntry('users.list'),
	'users.listSyncedRules': pingoneSchemaEntry('users.listSyncedRules'),
	'users.lockAccount': pingoneSchemaEntry('users.lockAccount'),
	'users.matchIdentityRecord': pingoneSchemaEntry('users.matchIdentityRecord'),
	'users.oathTokens.resync': pingoneSchemaEntry('users.oathTokens.resync'),
	'users.oauthConsents.get': pingoneSchemaEntry('users.oauthConsents.get'),
	'users.oauthConsents.list': pingoneSchemaEntry('users.oauthConsents.list'),
	'users.oauthConsents.record': pingoneSchemaEntry(
		'users.oauthConsents.record',
	),
	'users.oauthConsents.revoke': pingoneSchemaEntry(
		'users.oauthConsents.revoke',
	),
	'users.pairingKeys.create': pingoneSchemaEntry('users.pairingKeys.create'),
	'users.pairingKeys.delete': pingoneSchemaEntry('users.pairingKeys.delete'),
	'users.pairingKeys.get': pingoneSchemaEntry('users.pairingKeys.get'),
	'users.patchOperations': pingoneSchemaEntry('users.patchOperations'),
	'users.recoverPassword': pingoneSchemaEntry('users.recoverPassword'),
	'users.replace': pingoneSchemaEntry('users.replace'),
	'users.resendInvite': pingoneSchemaEntry('users.resendInvite'),
	'users.resetNotificationQuota': pingoneSchemaEntry(
		'users.resetNotificationQuota',
	),
	'users.resetPassword': pingoneSchemaEntry('users.resetPassword'),
	'users.roleAssignments.create': pingoneSchemaEntry(
		'users.roleAssignments.create',
	),
	'users.roleAssignments.delete': pingoneSchemaEntry(
		'users.roleAssignments.delete',
	),
	'users.roleAssignments.get': pingoneSchemaEntry('users.roleAssignments.get'),
	'users.roleAssignments.list': pingoneSchemaEntry(
		'users.roleAssignments.list',
	),
	'users.sendEmailVerification': pingoneSchemaEntry(
		'users.sendEmailVerification',
	),
	'users.sendPasswordRecoveryCode': pingoneSchemaEntry(
		'users.sendPasswordRecoveryCode',
	),
	'users.sendVerificationCode': pingoneSchemaEntry(
		'users.sendVerificationCode',
	),
	'users.sessions.delete': pingoneSchemaEntry('users.sessions.delete'),
	'users.sessions.get': pingoneSchemaEntry('users.sessions.get'),
	'users.sessions.list': pingoneSchemaEntry('users.sessions.list'),
	'users.setEnabled': pingoneSchemaEntry('users.setEnabled'),
	'users.setGatewayPassword': pingoneSchemaEntry('users.setGatewayPassword'),
	'users.setMfaBypass': pingoneSchemaEntry('users.setMfaBypass'),
	'users.setMfaEnabled': pingoneSchemaEntry('users.setMfaEnabled'),
	'users.setPassword': pingoneSchemaEntry('users.setPassword'),
	'users.setPasswordValue': pingoneSchemaEntry('users.setPasswordValue'),
	'users.unlockAccount': pingoneSchemaEntry('users.unlockAccount'),
	'users.unlockPassword': pingoneSchemaEntry('users.unlockPassword'),
	'users.update': pingoneSchemaEntry('users.update'),
	'users.updateIdentityProvider': pingoneSchemaEntry(
		'users.updateIdentityProvider',
	),
	'users.updatePopulation': pingoneSchemaEntry('users.updatePopulation'),
	'users.updateVerifyStatus': pingoneSchemaEntry('users.updateVerifyStatus'),
	'users.verify': pingoneSchemaEntry('users.verify'),
	'users.verifyDeviceOwnership': pingoneSchemaEntry(
		'users.verifyDeviceOwnership',
	),
	'users.verifyEmail': pingoneSchemaEntry('users.verifyEmail'),
	'users.verifyIdentityData': pingoneSchemaEntry('users.verifyIdentityData'),
	'users.verifyTransactions.addDocument': pingoneSchemaEntry(
		'users.verifyTransactions.addDocument',
	),
	'users.verifyTransactions.completeDocuments': pingoneSchemaEntry(
		'users.verifyTransactions.completeDocuments',
	),
	'users.verifyTransactions.create': pingoneSchemaEntry(
		'users.verifyTransactions.create',
	),
	'users.verifyTransactions.delete': pingoneSchemaEntry(
		'users.verifyTransactions.delete',
	),
	'users.verifyTransactions.deleteAllMetadata': pingoneSchemaEntry(
		'users.verifyTransactions.deleteAllMetadata',
	),
	'users.verifyTransactions.deleteAllVerifiedData': pingoneSchemaEntry(
		'users.verifyTransactions.deleteAllVerifiedData',
	),
	'users.verifyTransactions.deleteAppEvent': pingoneSchemaEntry(
		'users.verifyTransactions.deleteAppEvent',
	),
	'users.verifyTransactions.deleteAppEvents': pingoneSchemaEntry(
		'users.verifyTransactions.deleteAppEvents',
	),
	'users.verifyTransactions.deleteDocument': pingoneSchemaEntry(
		'users.verifyTransactions.deleteDocument',
	),
	'users.verifyTransactions.deleteMetadata': pingoneSchemaEntry(
		'users.verifyTransactions.deleteMetadata',
	),
	'users.verifyTransactions.deleteVerifiedData': pingoneSchemaEntry(
		'users.verifyTransactions.deleteVerifiedData',
	),
	'users.verifyTransactions.get': pingoneSchemaEntry(
		'users.verifyTransactions.get',
	),
	'users.verifyTransactions.getAppEvent': pingoneSchemaEntry(
		'users.verifyTransactions.getAppEvent',
	),
	'users.verifyTransactions.getDocument': pingoneSchemaEntry(
		'users.verifyTransactions.getDocument',
	),
	'users.verifyTransactions.getMetadata': pingoneSchemaEntry(
		'users.verifyTransactions.getMetadata',
	),
	'users.verifyTransactions.getVerifiedData': pingoneSchemaEntry(
		'users.verifyTransactions.getVerifiedData',
	),
	'users.verifyTransactions.list': pingoneSchemaEntry(
		'users.verifyTransactions.list',
	),
	'users.verifyTransactions.listAppEvents': pingoneSchemaEntry(
		'users.verifyTransactions.listAppEvents',
	),
	'users.verifyTransactions.listDocuments': pingoneSchemaEntry(
		'users.verifyTransactions.listDocuments',
	),
	'users.verifyTransactions.listMetadata': pingoneSchemaEntry(
		'users.verifyTransactions.listMetadata',
	),
	'users.verifyTransactions.listVerifiedData': pingoneSchemaEntry(
		'users.verifyTransactions.listVerifiedData',
	),
	'users.verifyTransactions.processDocuments': pingoneSchemaEntry(
		'users.verifyTransactions.processDocuments',
	),
	'users.verifyTransactions.replaceSelfieBackground': pingoneSchemaEntry(
		'users.verifyTransactions.replaceSelfieBackground',
	),
	'users.verifyTransactions.update': pingoneSchemaEntry(
		'users.verifyTransactions.update',
	),
	'users.verifyTransactions.updateDocument': pingoneSchemaEntry(
		'users.verifyTransactions.updateDocument',
	),
	'variables.create': pingoneSchemaEntry('variables.create'),
	'variables.delete': pingoneSchemaEntry('variables.delete'),
	'variables.get': pingoneSchemaEntry('variables.get'),
	'variables.list': pingoneSchemaEntry('variables.list'),
	'variables.update': pingoneSchemaEntry('variables.update'),
	'verifyPolicies.create': pingoneSchemaEntry('verifyPolicies.create'),
	'verifyPolicies.delete': pingoneSchemaEntry('verifyPolicies.delete'),
	'verifyPolicies.get': pingoneSchemaEntry('verifyPolicies.get'),
	'verifyPolicies.list': pingoneSchemaEntry('verifyPolicies.list'),
	'verifyPolicies.update': pingoneSchemaEntry('verifyPolicies.update'),
	'whatsAppDeliverySettings.get': pingoneSchemaEntry(
		'whatsAppDeliverySettings.get',
	),
	'whatsAppDeliverySettings.update': pingoneSchemaEntry(
		'whatsAppDeliverySettings.update',
	),
} satisfies RequiredPluginEndpointSchemas<typeof pingoneEndpointsNested>;

export const pingoneEndpointMeta = {
	'activities.get': {
		riskLevel: 'read',
		description:
			'You can get data for one audit activity by specifying the audit activity ID. The this call returns information associated with the specified audit activity. Needs the PingOne permission `audit_reporting:read:activity`.',
	},
	'activities.list': {
		riskLevel: 'read',
		description:
			'You can get all audit activity events for a selected environment. The this call accepts SCIM filtering expressions to fine-tune the response. The following sample shows the `GET /environments/{envID}/activities?filter=recordedAt gt "2018-08-20T00:00:00Z" AND recordedAt lt "2018-08-22T23:59:00Z"` operation to return all audit activity events for the specified environment. The filtering expression designates a time period between "2018-08-20" and "2018-08-22". If the activity event is initiated by an administrator on other administrators, this will be indicated in the response by the `adminIdentityEvent` tag value. Needs the PingOne permission `audit_reporting:read:activity`.',
	},
	'activities.listResources': {
		riskLevel: 'read',
		description:
			'You can get all audit activity resources for a selected environment. The this call accepts SCIM filtering expressions to fine-tune the response. Note: By default, this endpoint only returns the most recent 14 days of events. To access data older than 14 days, the Restore activities operation must be executed first. The following sample shows the `GET /environments/{envID}/activityResources?filter=resourceType eq "POPULATION"&limit=200` operation to return a list of activity resources for the specified environment. The filtering expression limits the results to resources where the `resourceType` is equal to `"POPULATION"`. The limit parameter specifies a maximum of 200 items are returned in the response. Needs the PingOne permission `audit_reporting:read:activity`.',
	},
	'activities.restore': {
		riskLevel: 'destructive',
		description:
			'Restores activity data for the specified environment. Use this request to initiate data retrieval from cold storage, making it available for reading using the Read activity resources endpoint. See the Audit section in the PingOne Admin guide for more information on activities retrieval. Needs the PingOne permission `audit_reporting:read:activity`.',
	},
	'activities.search': {
		riskLevel: 'read',
		description:
			'You can use a `POST` request to get filtered audit activity events for a selected environment while removing sensitive or personal filtering information from the request URL. The following sample shows this call, which specifies a SCIM filtering expression in the request body. Needs the PingOne permission `audit_reporting:read:activity`.',
	},
	'adminConfig.get': {
		riskLevel: 'read',
		description:
			'Returns the administrator sign-on configuration associated with the specified environment. Needs the PingOne permission `admin:read:config`. The reference documents these request shapes: populations.',
	},
	'adminConfig.update': {
		riskLevel: 'destructive',
		description:
			'This this call updates the administrator sign-on configuration for the environment to *require* PingOne MFA for administrator sign-ons. Needs the PingOne permission `admin:update:config`. The reference documents these request shapes: enhanced; external IdP; populations (hybrid).',
	},
	'agreements.create': {
		riskLevel: 'write',
		description:
			'Creates a new agreement resource in the specified environment. The request body must include a unique `name` property value, and it can also include the `reconsentPeriodDays` property, which is an optional property to specify the number of days before the user must provide consent to the terms of service again. Needs the PingOne permission `agreements:create:agreement`.',
	},
	'agreements.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Turns off the visibility of the agreement in the Admin UI. The `DELETE` operation is successful only if there are no user consents associated with the agreement resource. Needs the PingOne permission `agreements:delete:agreement`.',
	},
	'agreements.get': {
		riskLevel: 'read',
		description:
			'To get information about a single terms of service agreement, use this call to return data only for the agreement resource with the specified ID. Needs the PingOne permission `agreements:read:agreement`.',
	},
	'agreements.languages.create': {
		riskLevel: 'write',
		description:
			'Creates a new languages resource in the specified environment. The request body must include values for the `displayName`, `locale`, `agreement`, and `enabled` properties. Needs the PingOne permission `langmgt:create:language`.',
	},
	'agreements.languages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the language resource. The `DELETE` operation is successful only if there are no user consents associated with the language resource. Needs the PingOne permission `langmgt:delete:language`.',
	},
	'agreements.languages.get': {
		riskLevel: 'read',
		description:
			'To get information about a single agreement language, use this call to return data only for the agreement language resource with the specified ID. This request supports the `expand` parameter to show additional information in the `_embedded` resource list. Supported properties for resource expansion are `revision` and `currentRevision`. Needs the PingOne permission `langmgt:read:language`.',
	},
	'agreements.languages.list': {
		riskLevel: 'read',
		description:
			'Returns all languages resources associated with the agreement resource ID specified in the request URL. This request supports the `expand` parameter to show additional information in the `_embedded` resource list. Supported properties for resource expansion are `revision` and `currentRevision`. Note: Response data paging is not available at this time. Needs the PingOne permission `langmgt:read:language`.',
	},
	'agreements.languages.update': {
		riskLevel: 'write',
		description:
			'Updates the property values for the language resource ID specified in the request URL. Needs the PingOne permission `langmgt:update:language`.',
	},
	'agreements.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all agreement resources for the specified environment resource. Note: Response data paging is not available at this time. Needs the PingOne permission `agreements:read:agreement`.',
	},
	'agreements.revisions.create': {
		riskLevel: 'write',
		description:
			"Creates a new revision resource in the specified environment. The request body must include values for the `effectiveAt`, `requireReconsent`, and `text` properties. Note: When setting the agreement revision's `effectiveAt` property to a variable such as `{now}`, you need to calculate the now value and set it as an ISO timestamp (for example, `2022-04-27T21:40:58.467Z`). Also, verify that your computer's Set date and time automatically system property is enabled. If it is disabled, it could result in a discrepancy that causes an error when setting the effective date. The browser's javascript depends on the machine's running time to save the agreement revision date. The response does not include the `text` property. To access this value, use the `_links.text` URL. Needs the PingOne permission `agreements:create:agreement`.",
	},
	'agreements.revisions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the revision resource. The `DELETE` operation is successful only if there are no user consents associated with the revision resource. Needs the PingOne permission `agreements:delete:agreement`.',
	},
	'agreements.revisions.get': {
		riskLevel: 'read',
		description:
			'To get information about a single revision, use this call to return data only for the revision resource with the specified ID. The response does not include the `text` property. To access this value, use the `_links.text` URL. Needs the PingOne permission `agreements:read:agreement`.',
	},
	'agreements.revisions.list': {
		riskLevel: 'read',
		description:
			'Returns all revision resources associated with the agreement and language resource IDs specified in the request URL. The response does not include the `text` property. To access this value, use the `_links.text` URL. Note: Response data paging is not available at this time. Needs the PingOne permission `agreements:read:agreement`.',
	},
	'agreements.update': {
		riskLevel: 'write',
		description:
			'To update a property value associated with a selected agreement, use this call to update the agreement resource. Needs the PingOne permission `agreements:update:agreement`.',
	},
	'alertChannels.create': {
		riskLevel: 'destructive',
		description:
			'Creates an alert channel for a specified environment. Needs the PingOne permission `alerting:create:channel`.',
	},
	'alertChannels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an alert channel. Needs the PingOne permission `alerting:delete:channel`.',
	},
	'alertChannels.list': {
		riskLevel: 'read',
		description:
			'Returns all alert channels per environment. Note: Filters are not supported with this operation. Needs the PingOne permission `alerting:read:channel`.',
	},
	'alertChannels.update': {
		riskLevel: 'destructive',
		description:
			'Updates an alert channel for a specified environment. Needs the PingOne permission `alerting:update:channel`.',
	},
	'apiServers.create': {
		riskLevel: 'write',
		description:
			'Creates a new API service endpoint resource associated with the environment specified in the request URL. The request body specifies the `name`, `baseUrls`, and `authorizationServer.resource.id` value that specifies the UUID for a custom resource defined in PingOne. Needs the PingOne permission `authz:create:apiServer`.',
	},
	'apiServers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the API service endpoint specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `authz:delete:apiServer`.',
	},
	'apiServers.deploy': {
		riskLevel: 'destructive',
		description:
			"Deploys an API service's managed policies. Needs the PingOne permission `authz:deploy:apiServerDeployment`.",
	},
	'apiServers.get': {
		riskLevel: 'read',
		description:
			'Returns data for the API service endpoint resource identified by its ID in the request URL. Needs the PingOne permission `authz:read:apiServer`.',
	},
	'apiServers.getDeployment': {
		riskLevel: 'read',
		description:
			"Retrieves an API service's current deployment status. Refer to Deployment status codes. Needs the PingOne permission `authz:read:apiServerDeployment`.",
	},
	'apiServers.list': {
		riskLevel: 'read',
		description:
			'Returns all API service endpoint resources associated with the environment. This request supports the `limit` query parameter. For more information, refer to Paging and ordering collections. Needs the PingOne permission `authz:read:apiServer`.',
	},
	'apiServers.operations.create': {
		riskLevel: 'write',
		description:
			'Creates a new API service operation associated with the environment and API service specified in the request URL.',
	},
	'apiServers.operations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the API service endpoint specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message.',
	},
	'apiServers.operations.get': {
		riskLevel: 'read',
		description:
			"Returns data for the API service operation resource, identified by its ID in the request URL. This operation supports the use of the `expand` query parameter. If the service operation defines group, scope, or authentication policy requirements, the `expand` query parameter can be used to obtain information about the related resources. When used, additional data is included in the response's `_embedded` field. If the service operation defines application permission access requirements, a single HAL link labeled `permission` is included in the response's `_links` field.",
	},
	'apiServers.operations.list': {
		riskLevel: 'read',
		description:
			'Returns all API service endpoint resources associated with the environment.',
	},
	'apiServers.operations.update': {
		riskLevel: 'write',
		description:
			'Updates an API service operation associated with the environment and API service specified in the request URL.',
	},
	'apiServers.update': {
		riskLevel: 'write',
		description:
			'Modifies the attributes of the specified API service endpoint resource. Needs the PingOne permission `authz:update:apiServer`.',
	},
	'applicationResources.get': {
		riskLevel: 'read',
		description:
			'Returns data for the application resource identified by its ID in the request URL. Needs the PingOne permission `applicationRoles:read:applicationResource`.',
	},
	'applicationResources.list': {
		riskLevel: 'read',
		description:
			'Returns all application resources associated with the environment. Needs the PingOne permission `applicationRoles:read:applicationResource`.',
	},
	'applicationResources.permissions.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new application resource permission. The request body specifies the ``action`and an optional `description``. Needs the PingOne permission `applicationRoles:create:applicationPermission`.',
	},
	'applicationResources.permissions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the attributes of the specified application resource permission. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `applicationRoles:delete:applicationPermission`.',
	},
	'applicationResources.permissions.get': {
		riskLevel: 'read',
		description:
			'Returns the attributes of the specified application resource permission identified by its ID in the request URL. Needs the PingOne permission `applicationRoles:read:applicationPermission`.',
	},
	'applicationResources.permissions.list': {
		riskLevel: 'read',
		description:
			'Lists the application resource permissions associated with the application resource ID specified in the request URL. Needs the PingOne permission `applicationRoles:read:applicationPermission`.',
	},
	'applicationResources.permissions.update': {
		riskLevel: 'destructive',
		description:
			'Modifies the attributes of the specified application resource permission. Needs the PingOne permission `applicationRoles:update:applicationPermission`.',
	},
	'applicationRoles.create': {
		riskLevel: 'write',
		description:
			'Creates a new application role. Needs the PingOne permission `applicationRoles:create:applicationRole`.',
	},
	'applicationRoles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the application role specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `applicationRoles:delete:applicationRole`.',
	},
	'applicationRoles.get': {
		riskLevel: 'read',
		description:
			'Returns data for the application role identified by its ID in the request URL. Needs the PingOne permission `applicationRoles:read:applicationRole`.',
	},
	'applicationRoles.list': {
		riskLevel: 'read',
		description:
			'Returns all application roles associated with the environment. Needs the PingOne permission `applicationRoles:read:applicationRole`.',
	},
	'applicationRoles.listAssignments': {
		riskLevel: 'read',
		description:
			'Returns the role assignments associated with the role identified by its ID in the request URL. Needs the PingOne permission `applicationRoles:read:applicationRoleAssignment`.',
	},
	'applicationRoles.permissions.create': {
		riskLevel: 'destructive',
		description:
			'Associates an application resource permission with the application role specified in the request URL. The request body takes an application resource permission ID as the value for the `id` property. When creating a relationship between an application role and an application permission, you cannot change any existing application permission properties, nor can you create a new application permission. Needs the PingOne permission `applicationRoles:create:applicationRoleEntry`.',
	},
	'applicationRoles.permissions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the association of the application resource permission with the application role specified by its ID in the request URL. Note: The `{appRolePermissionID}` ID specified in the request URL is the `id` property returned by the Create application role permission request, which is the same ID as the application resource permission ID specified in the POST request body. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `applicationRoles:delete:applicationRoleEntry`.',
	},
	'applicationRoles.permissions.list': {
		riskLevel: 'read',
		description:
			'Returns all permissions associated with the application role specified by its ID in the request URL. Needs the PingOne permission `applicationRoles:read:applicationRoleEntry`.',
	},
	'applicationRoles.update': {
		riskLevel: 'write',
		description:
			'Updates the the application role specified by its ID in the request URL. Needs the PingOne permission `applicationRoles:update:applicationRole`.',
	},
	'applicationRoles.users.get': {
		riskLevel: 'read',
		description:
			'Returns data for a single user assigned to an application role. The user ID and application role ID are specified in the request URL. Needs the PingOne permission `applicationRoles:read:applicationRoleAssignment`.',
	},
	'applicationRoles.users.list': {
		riskLevel: 'read',
		description:
			'Returns a list of users assigned to the application role identified by its ID in the request URL. To obtain additional user data, the `expand=user` query parameter can be provided. Doing so will result in the inclusion of an additional `_embedded.user` property in each item in the collection. Needs the PingOne permission `applicationRoles:read:applicationRoleAssignment`.',
	},
	'applications.attributes.create': {
		riskLevel: 'write',
		description:
			'Adds a new attribute mapping to the application resource specified by its ID in the request URL. In the request body, the `name` and `value` attributes are required. All other attribute values are optional for the `POST` request. If you have multiple identity providers (IdPs) configured, you need to include an attribute mapping for `IDP ID` to distinguish between the IdPs. Needs the PingOne permission `applications:create:application`.',
	},
	'applications.attributes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'To delete an attribute mapping associated with an application resource, you need to specify the application resource ID and the attribute ID. This call deletes the identified attribute mapping from the specified application. For successful delete operations, a `204 NO CONTENT` message is returned by the request. Needs the PingOne permission `applications:delete:application`.',
	},
	'applications.attributes.get': {
		riskLevel: 'read',
		description:
			'To get data for a single attribute mapping associated with an application resource, this call returns data only for the application resource with the specified ID. Needs the PingOne permission `applications:read:application`.',
	},
	'applications.attributes.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all application attribute mappings for the application specified by its ID in the request URL. Needs the PingOne permission `applications:read:application`.',
	},
	'applications.attributes.update': {
		riskLevel: 'write',
		description:
			'Updates the attribute mapping specified by its ID in the request URL. Needs the PingOne permission `applications:update:application`.',
	},
	'applications.create': {
		riskLevel: 'destructive',
		description:
			'Adds a new application resource to the specified environment. Needs the PingOne permission `applications:create:application`. The reference documents these request shapes: OIDC device authorization grant; OIDC mobile app; OIDC protocol - AI Agent app; OIDC protocol - Native app; OIDC protocol - PingFederate Worker app; OIDC protocol - Service app; OIDC protocol - Single-Page app; OIDC protocol - Web app; OIDC protocol - Worker app; OIDC protocol - Worker interactive app; SAML protocol; SAML protocol - URL metadata; SAML protocol - XML metadata; WS-Federation protocol; Import application (OIDC protocol).',
	},
	'applications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'To delete an application resource, you need to specify the environment ID and the application resource ID. This call deletes the identified application resource. For successful delete operations, a `204 NO CONTENT` message is returned by the request. Needs the PingOne permission `applications:delete:application`.',
	},
	'applications.deleteDeviceRequirements': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"This example sends a DELETE request to the `deviceRequirements` endpoint to clear the device requirement settings for the PingID app. This request completely remove the object that represents the device requirements. If you subsequently send a READ request, you will get an error that the object can't be found. Note that the ID of the PingID app must be included in the URL of the request. Needs the PingOne permission `applications:delete:application`.",
	},
	'applications.deletePreviousSecret': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"To delete an application's previous secret, you need to specify the environment ID and the application ID. This call deletes the previous application secret. For successful delete operations, a `204 NO CONTENT` message is returned by the request. Needs the PingOne permission `applications:delete:secret`.",
	},
	'applications.flowPolicyAssignments.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new flow policy assignment resource. The `id` for the `flowPolicy` property and the `priority` property are required in the request body. Needs the PingOne permission `applications:create:flowPolicyAssignment`.',
	},
	'applications.flowPolicyAssignments.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the flow policy assignment. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `applications:delete:flowPolicyAssignment`.',
	},
	'applications.flowPolicyAssignments.get': {
		riskLevel: 'read',
		description:
			'To get data for a specific flow policy assignment, this call returns data for the flow policy assignment resource with the specified ID. Needs the PingOne permission `applications:read:flowPolicyAssignment`.',
	},
	'applications.flowPolicyAssignments.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all flow policy resources associated with the specified application. Needs the PingOne permission `applications:read:flowPolicyAssignment`.',
	},
	'applications.flowPolicyAssignments.update': {
		riskLevel: 'destructive',
		description:
			'Modifies the flow policy assignment resource specified by its ID in the request URL. The `flowPolicy.id` and `priority` properties must be included in the request body. Needs the PingOne permission `applications:update:flowPolicyAssignment`.',
	},
	'applications.get': {
		riskLevel: 'read',
		description:
			'To get data for a single application resource, this call returns data only for the application resource with the specified ID. Needs the PingOne permission `applications:read:application`.',
	},
	'applications.getDeviceRequirements': {
		riskLevel: 'read',
		description:
			'Reads the device requirements that have been specified for use of the PingID app. Note that the ID of the PingID app must be included in the URL of the request. If no requirements have been defined, an error is returned, indicating that the object could not be found. Needs the PingOne permission `applications:read:application`.',
	},
	'applications.getMetadata': {
		riskLevel: 'read',
		description:
			"Returns an application's metadata specified by the application ID. Needs the PingOne permission `applications:read:application`.",
	},
	'applications.getSecret': {
		riskLevel: 'destructive',
		description:
			"Returns the specified application's `secret` attribute value. If a previous client secret has been designated (and has not expired), the previous secret is also returned by the request. An application's `secret` is a required parameter when you submit a `client_credentials` request to the PingOne authorization server. Needs the PingOne permission `applications:read:secret`.",
	},
	'applications.grants.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new resource access grant for the application specified in the request URL. You must specify the `resource` property ID to create the resource access grant. You can also identify the scopes from the resource being granted. The `scopes` property allows a list of scopes to associate with the resource access grant. Worker apps that have the `client_credentials` grant type do not support OIDC scopes. Note: An application cannot have multiple grants that refer to the same resource, even if the scopes differ. Additionally, an application cannot have multiple grants that refer to scopes having the same name. Needs the PingOne permission `applications:create:grant`.',
	},
	'applications.grants.delete': {
		riskLevel: 'destructive',
		description:
			'To delete an application resource grant, you need to specify the environment ID, the application ID, and the grant ID. This call deletes the identified application resource grant. For successful delete operations, a `204 NO CONTENT` message is returned by the request. Needs the PingOne permission `applications:delete:grant`.',
	},
	'applications.grants.get': {
		riskLevel: 'read',
		description:
			'To get data for a single application resource grant, this call returns data only for the application resource grant with the specified ID. Needs the PingOne permission `applications:read:grant`.',
	},
	'applications.grants.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all resource access grants for the application specified in the request URL. Needs the PingOne permission `applications:read:grant`.',
	},
	'applications.grants.update': {
		riskLevel: 'destructive',
		description:
			'To update a property value associated with a selected application resource grant, use this call to modify the attribute values for the specified grant resource. For example, you can change the `scopes` attribute value to add another OIDC scope ID. The `resource.id` property must be include in the request body, and must be the same `resource.id` as that associated with the specified grant. Needs the PingOne permission `applications:update:grant`.',
	},
	'applications.list': {
		riskLevel: 'read',
		description:
			"Returns a list of all application resources for the specified environment resource. Note: The PINGFEDERATE_SSO platform application is created automatically for environments in PingOne that contain PingFederate. It is deleted when PingFederate is removed from the environment. The PINGFEDERATE_SSO platform application is not returned through a GET request. However, it does contain a client secret that can be returned through the API. For information about getting an application's client secret, refer to Application secret. Needs the PingOne permission `applications:read:application`.",
	},
	'applications.listSignons': {
		riskLevel: 'read',
		description:
			'You can get the authentications per application counts for a selected environment over a specified time period. The this call must specify a `filter` expression that designates a date for the `occurredAt` attribute. The `samplePeriod`, and `samplePeriodCount` query parameters are expected values in the request URL, but they are not part of the `filter` expression. The `limit` request parameter is optional and can be omitted. Note: If the `limit` query parameter is omitted from the request, its value is set to 100 by default. When the `endDate` in the response is determined to overlap the current date, the `partial` attribute shows that the response represents a shorter duration than requested by the `samplePeriod` and `samplePeriodCount`. The request shows the `partial` attribute in the response. Needs the PingOne permission `audit_reporting:read:activity`.',
	},
	'applications.pushCredentials.create': {
		riskLevel: 'destructive',
		description:
			'This sample uses this call to create the push credentials for an Android native application that uses Huawei Mobile Services. Needs the PingOne permission `applications:create:pushCredentials`. The reference documents these request shapes: APNS; FCM_HTTP_V1; HMS.',
	},
	'applications.pushCredentials.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the push credentials specified by its ID in the request URL. The push credentials are deleted only for the application identified in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `applications:delete:pushCredentials`.',
	},
	'applications.pushCredentials.get': {
		riskLevel: 'read',
		description:
			'Returns the push credentials (identified by its ID) assigned to the application specified by the application ID. Needs the PingOne permission `applications:read:pushCredentials`.',
	},
	'applications.pushCredentials.list': {
		riskLevel: 'read',
		description:
			'Returns all push credentials assigned to the application specified by the application ID. Since `key`, `teamId` and `token` are considered credentials, these fields can be created with a POST request and updated with a PUT request, but are not returned by a GET request. Needs the PingOne permission `applications:read:pushCredentials`.',
	},
	'applications.pushCredentials.update': {
		riskLevel: 'destructive',
		description:
			'Updates the push credentials specified by its ID in the request URL. The push credentials are updated only for the application identified in the request URL. Since `key`, `teamId` and `token` are considered credentials, these fields can be created with a POST request and updated with a PUT request, but are not returned by a GET request. Needs the PingOne permission `applications:update:pushCredentials`.',
	},
	'applications.roleAssignments.create': {
		riskLevel: 'destructive',
		description:
			'You can manage the roles assigned to specific applications. When you assign a role to an application, you provide the attribute values required to identify the role and designate the role assignment scope for this application. Use this call to create the role assignment for the application in the specified environment resource. The request URL identifies the environment ID and application ID. The request body specifies the `role` ID and the `scope` attribute values. The `scope` attribute provides the resource ID and resource type to designate the role assignment scope associated with this application. In this sample, the scope `type` is `ORGANIZATION` and the specific organization to which the role assignment scope applies is specified in the `id` value. Needs the PingOne permission `applicationRoles:create:applicationRoleAssignment`.',
	},
	'applications.roleAssignments.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the role assignment specified by its ID in the request URL. The role assignment is deleted only for the application identified in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `applicationRoles:delete:applicationRoleAssignment`.',
	},
	'applications.roleAssignments.get': {
		riskLevel: 'read',
		description:
			"Returns the specific role assignment assigned to the application identified by the application's ID. Needs the PingOne permission `applicationRoles:read:applicationRoleAssignment`.",
	},
	'applications.roleAssignments.list': {
		riskLevel: 'read',
		description:
			'Applications in PingOne can be assigned one or more roles. You can view the roles assigned to a specific application, and you can view the role assignment scopes that define the limitations of each role. This call returns the list of roles assigned to the application specified by the application ID. Needs the PingOne permission `applicationRoles:read:applicationRoleAssignment`.',
	},
	'applications.rotateSecret': {
		riskLevel: 'destructive',
		description:
			'Generates a new `client_secret` value for the specified application resource. This request supports optional parameters in the request body to designate the replaced secret as a "previous" secret that remains valid for a specified period, up to 90 days. Needs the PingOne permission `applications:update:secret`.',
	},
	'applications.setSecret': {
		riskLevel: 'destructive',
		description:
			'Sets the `client_secret` value for the specified application. This request supports the optional `previous` object and properties in the request body to designate the replaced secret as a "previous" secret that remains valid for a specified period, up to 30 days.',
	},
	'applications.signOnPolicyAssignments.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new sign-on policy assignment resource. The `id` for the `signOnPolicy` property and the `priority` property are required in the request body. Needs the PingOne permission `applications:create:signOnPolicyAssignment`.',
	},
	'applications.signOnPolicyAssignments.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the sign-on policy assignment. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `applications:delete:signOnPolicyAssignment`.',
	},
	'applications.signOnPolicyAssignments.get': {
		riskLevel: 'read',
		description:
			'To get data for a specific sign-on policy assignment, this call returns data for the sign-on policy assignment resource with the specified ID. Needs the PingOne permission `applications:read:signOnPolicyAssignment`.',
	},
	'applications.signOnPolicyAssignments.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all sign-on policy resources assigned to an application. Needs the PingOne permission `applications:read:signOnPolicyAssignment`.',
	},
	'applications.signOnPolicyAssignments.update': {
		riskLevel: 'destructive',
		description:
			'Modifies the sign-on policy assignment resource specified by its ID in the request URL. The `signOnPolicy.id` must be included in the request body and must match the current value. Needs the PingOne permission `applications:update:signOnPolicyAssignment`.',
	},
	'applications.trustedIssuerAssignments.create': {
		riskLevel: 'destructive',
		description:
			'Assigns a third-party trusted token issuer to the application. Needs the PingOne permission `applications:create:trustedIssuerAssignment`.',
	},
	'applications.trustedIssuerAssignments.delete': {
		riskLevel: 'destructive',
		description:
			"Deletes the application's trusted issuer assignment identified in the request URL by its ID. For successful delete operations, a `204 NO CONTENT` message is returned by the request. Needs the PingOne permission `applications:delete:trustedIssuerAssignment`.",
	},
	'applications.trustedIssuerAssignments.get': {
		riskLevel: 'read',
		description:
			'To get data for a single trusted issuer resource, this call returns data only for the trusted issuer assignment associated with the application and assignment IDs specified in the request URL. Needs the PingOne permission `applications:read:trustedIssuerAssignment`.',
	},
	'applications.trustedIssuerAssignments.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all trusted issuer assignments associated with the application specified in the request URL. Needs the PingOne permission `applications:read:trustedIssuerAssignment`.',
	},
	'applications.trustedIssuerAssignments.update': {
		riskLevel: 'destructive',
		description:
			'You can update an existing trusted issuer assignment using this call. Needs the PingOne permission `applications:update:trustedIssuerAssignment`.',
	},
	'applications.update': {
		riskLevel: 'destructive',
		description:
			'To update a property value associated with a selected application resource, use this call to modify the specified attribute values. Needs the PingOne permission `applications:update:application`. The reference documents these request shapes: OIDC; PingID app; SAML; WS-Federation.',
	},
	'applications.updateDeviceRequirements': {
		riskLevel: 'destructive',
		description:
			'Defines device requirements for using the PingID app. When you update the requirements, any optional parameters left out result in the clearing of the corresponding settings. To prevent unintentional changes, always send a READ request to get the current device requirements before updating the settings, and use the response as the basis for the body of the PUT request. Note that the ID of the PingID app must be included in the URL of the request. Needs the PingOne permission `applications:update:application`.',
	},
	'applications.updateMetadata': {
		riskLevel: 'write',
		description:
			'Updates the application metadata for the application specified by its ID in the request URL. You must include `metadata` in the request body to update the existing application metadata. If `metadata` is not included in the request body, the existing application metadata will be removed from the application resource. Needs the PingOne permission `applications:update:application`.',
	},
	'authorizationModules.create': {
		riskLevel: 'write',
		description:
			'The POST `{apiPath}/v1/environments/{envID}/authorizationModules` request creates a new authorization module. Needs the PingOne permission `authz:create:authorizationModule`.',
	},
	'authorizationModules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'The DELETE `{apiPath}/v1/environments/{envID}/authorizationModules/{moduleId}` operation deletes the authorization module specified by its ID in the request URL. Note: You cannot delete the Default module or modules with a `type` of `API Access Management`. You also cannot delete a module or module version tag that is deployed to a decision endpoint (SaaS) or an Authorize Gateway (Hybrid). When successful, the DELETE request returns a code `204 No Content` message. Needs the PingOne permission `authz:delete:authorizationModule`.',
	},
	'authorizationModules.get': {
		riskLevel: 'read',
		description:
			'The GET `{apiPath}/v1/environments/{envID}/authorizationModules/{moduleId}` operation returns data for the authorization module identified by its ID in the request URL. Needs the PingOne permission `authz:read:authorizationModule`.',
	},
	'authorizationModules.list': {
		riskLevel: 'read',
		description:
			'The GET `{apiPath}/v1/environments/{envID}/authorizationModules` operation returns all authorization modules associated with the environment. Needs the PingOne permission `authz:read:authorizationModule`.',
	},
	'authorizationModules.update': {
		riskLevel: 'write',
		description:
			'The PUT `{apiPath}/v1/environments/{envID}/authorizationModules/{moduleId}` request updates the authorization module specified by its ID in the request URL. Needs the PingOne permission `authz:update:authorizationModule`.',
	},
	'authorizationVersions.get': {
		riskLevel: 'read',
		description:
			'Returns one PingOne Authorize authorization version identified by its ID in the request URL: when it was created, its tag and the change that made it (`changeDetails`). PingOne answers 409 "Ambiguous handler methods" when asked for `application/json` (live 2026-12-09), so this operation asks for `application/hal+json`. authorizationVersions.getDeploymentPackage returns the full executable policy configuration data of the version.',
	},
	'authorizationVersions.getDeploymentPackage': {
		riskLevel: 'read',
		description:
			'Returns the full executable policy configuration data (the deployment package) for the authorization version identified by its ID in the request URL. It asks for the custom media type `application/vnd.pingidentity.authorizationpolicyversion.deploymentpackage+octet-stream`; PingOne sends a JSON array (the policy tree, its statements and a digest), returned as a file.',
	},
	'authorizationVersions.list': {
		riskLevel: 'read',
		description:
			"Returns the metadata of the environment's PingOne Authorize authorization versions: each version's ID, when it was created and its tag. It does not return the policy tree; for that, call authorizationVersions.getDeploymentPackage with a version ID.",
	},
	'brandingSettings.get': {
		riskLevel: 'read',
		description:
			'Returns the branding configuration settings for the specified environment resource. Needs the PingOne permission `branding:read:brandingSettings`.',
	},
	'brandingSettings.update': {
		riskLevel: 'write',
		description:
			'Returns the branding configuration settings for the specified environment resource. Needs the PingOne permission `branding:update:brandingSettings`.',
	},
	'certificates.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new certificate resource for the specified environment. It creates a certificate from an upload of a PKCS7 or PEM file with public and trust certificates. Properties returned in the response are parsed from the uploaded file. The response returns a `202 Accepted` message and shows the certificate data parsed from the uploaded certificate file. Needs the PingOne permission `certmgt:create:certificate`.',
	},
	'certificates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'You can perform a `DELETE` operation on a certificate resource to remove it from the environment. However, the certificate must not be associated with any applications. If the certificate is used by an application, it cannot be deleted. To delete a certificate resource, use this call and specify the ID of the certificate to delete in the request URL. When successful, the `DELETE` request returns a `202 Accepted` message with the certificate in the response body. Needs the PingOne permission `certmgt:delete:certificate`.',
	},
	'certificates.exportAllPem': {
		riskLevel: 'read',
		description:
			"Exports all the environment's certificate resources in PEM format, asked for with `Accept: application/x-pem-file`. Needs the PingOne permission `certmgt:read:certificate`.",
	},
	'certificates.exportAllPkcs12': {
		riskLevel: 'read',
		description:
			"Exports all the environment's certificate resources as one PKCS #12 file, a binary representation of the certificates, asked for with `Accept: application/x-pkcs12`. Needs the PingOne permission `certmgt:read:certificate`.",
	},
	'certificates.exportPem': {
		riskLevel: 'read',
		description:
			'Exports one certificate resource in PEM format, asked for with `Accept: application/x-x509-ca-cert`. Needs the PingOne permission `certmgt:read:certificate`.',
	},
	'certificates.exportPkcs7': {
		riskLevel: 'read',
		description:
			'Exports one certificate resource as a PKCS #7 file: a binary representation of the certificate, asked for with `Accept: application/x-pkcs7-certificates`. Needs the PingOne permission `certmgt:read:certificate`.',
	},
	'certificates.get': {
		riskLevel: 'read',
		description:
			'Returns data for the specified certificate. To return a certificate in PKCS #7 format, in the header, specify an Accept key with a value of `application/x-pkcs7-certificates`. A binary representation of the certificate is returned, as shown in the second response example. To return a certificate in PEM format, in the header, specify an Accept key with a value of `application/x-x509-ca-cert`. The certificate is returned in PEM format, as shown in the third response example. Needs the PingOne permission `certmgt:read:certificate`.',
	},
	'certificates.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all certificate resources for the specified environment. To return certificates in PKCS #12 format, in the header, specify an Accept key with a value of `application/x-pkcs12`. A binary representation of the certificates is returned, as shown in the second response example. To return certificates in PEM format, in the header, specify an Accept key with a value of `application/x-pem-file`. The certificates are returned in PEM format, as shown in the third response example. Needs the PingOne permission `certmgt:read:certificate`.',
	},
	'certificates.listApplications': {
		riskLevel: 'read',
		description:
			'Returns the applications that use the certificate specified by its ID in the request URL. Needs the PingOne permission `certmgt:read:certificate`.',
	},
	'certificates.listIdentityProviders': {
		riskLevel: 'read',
		description:
			'Returns the list of SAML identity providers associated with the specified certificate. Needs the PingOne permission `certmgt:read:certificate`.',
	},
	'connectorInstances.clone': {
		riskLevel: 'write',
		description:
			'Clones the connector instance resource specified by its ID in the request URL. Needs the PingOne permission `davinci:create:connections`.',
	},
	'connectorInstances.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new connector instance resource in the specified environment. Needs the PingOne permission `davinci:create:connections`.',
	},
	'connectorInstances.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the connector instance resource from the environment. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `davinci:delete:connections`.',
	},
	'connectorInstances.get': {
		riskLevel: 'read',
		description:
			'Returns information for the connector instance resource specified by its ID in the request URL. Needs the PingOne permission `davinci:read:connections`.',
	},
	'connectorInstances.list': {
		riskLevel: 'read',
		description:
			'Returns the complete list of connector instance resources associated with the specified environment. Needs the PingOne permission `davinci:read:connections`.',
	},
	'connectorInstances.update': {
		riskLevel: 'destructive',
		description:
			'Updates the connector instance resource specified by its ID in the request URL. Needs the PingOne permission `davinci:update:connections`.',
	},
	'connectors.get': {
		riskLevel: 'read',
		description:
			'Returns information for the connector resource specified by its ID in the request URL. Needs the PingOne permission `davinci:read:connectors`.',
	},
	'connectors.getDetails': {
		riskLevel: 'read',
		description:
			'Returns detail information for the connector resource specified by its ID in the request URL. Needs the PingOne permission `davinci:read:connectors`.',
	},
	'connectors.list': {
		riskLevel: 'read',
		description:
			'Returns the complete list of connector resources associated with the specified environment. Needs the PingOne permission `davinci:read:connectors`.',
	},
	'credentialIssuerProfile.get': {
		riskLevel: 'read',
		description:
			'Returns the issuer profile for the environment. Needs the PingOne permission `credentialsIssuance:read:issuerProfile`.',
	},
	'credentialIssuerProfile.update': {
		riskLevel: 'write',
		description:
			"An environment can have only one issuer of credentials. Use this call to change any properties of the environment's credential issuer profile. The example responses show updates from: 1. Adding a credential signing object to the profile 2. Adding a web-based decentralized identifier (DID) method with verifiable history (`did:webvh`) to the profile Needs the PingOne permission `credentialsIssuance:update:issuerProfile`.",
	},
	'credentialSigningKeys.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new credential signing public key. Set `enabled` to `true` to use the key for signing credentials and to be available for verifying credentials. Set it to `false` to make it available only for verifying credentials. Needs the PingOne permission `credentialsIssuance:create:credentialSigningKey`.',
	},
	'credentialSigningKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a specified credential signing key from the specified environment. After a credential signing key is deleted, the key is not returned in the `did:web` DID Document. This means that any verifiable credential that was signed with its corresponding private key will no longer be verifiable. To remove a key from use for signing credentials yet make it available only for verifying credentials, use Update credential signing public key to set `enabled` to `false`. Needs the PingOne permission `credentialsIssuance:delete:credentialSigningKey`.',
	},
	'credentialSigningKeys.get': {
		riskLevel: 'read',
		description:
			'Returns the specified credential signing key from the specified environment. Needs the PingOne permission `credentialsIssuance:read:credentialSigningKey`.',
	},
	'credentialSigningKeys.list': {
		riskLevel: 'read',
		description:
			'Returns all the credential signing keys from the specified environment. Needs the PingOne permission `credentialsIssuance:read:credentialSigningKey`.',
	},
	'credentialSigningKeys.update': {
		riskLevel: 'destructive',
		description:
			'Updates a credential signing public key. Set `enabled` to `true` to use the key for signing credentials and to be available for verifying credentials. Set it to `false` to make it available only for verifying credentials. The `jwk` object is typically required for a PUT replacement update. However, because the `jwk` object is immutable, it can be omitted on update. Needs the PingOne permission `credentialsIssuance:update:credentialSigningKey`.',
	},
	'credentialTypes.create': {
		riskLevel: 'write',
		description:
			'Creates a new type of credential for issuance. Needs the PingOne permission `credentialsIssuance:create:credentialType`. The reference documents these request shapes: automated; managed.',
	},
	'credentialTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified type of credential available for issuance. A credential type corresponds to a card type presented by the compatible wallet app. This operation returns 204 No Content when successful. Note: This performs a soft delete. That is, the credential type is marked as deleted but is not removed. This permits credentials issued to user wallets to reference the now-deleted credential type without failure. After deletion, the credential type can be queried with Read one credential type, which returns in its body `deletedAt` with the timestamp of its deletion. Needs the PingOne permission `credentialsIssuance:delete:credentialType`.',
	},
	'credentialTypes.get': {
		riskLevel: 'read',
		description:
			'Returns the specified type of credential available for issuance. A credential type corresponds to a card type presented by the compatible wallet app. Note: Delete a credential type performs a soft delete. That is, the credential type is marked as deleted but is not removed. This permits credentials issued to user wallets to reference the now-deleted credential type without failure. After deletion, the credential type can be queried with this request, which returns in its body `deletedAt` with the timestamp of its deletion. Needs the PingOne permission `credentialsIssuance:read:credentialType`.',
	},
	'credentialTypes.issuanceRules.applyStagedChanges': {
		riskLevel: 'destructive',
		description:
			'Applies the changes staged by the specified credential issuance rule for the specified credential type in the specified environment. If an action is set to `PERIODIC` and the service has not yet reached the end of the period, this operation performs staged changes for actions set to `PERIODIC` and for actions set to `ON_DEMAND`. The reverse is not true. If an action is set to `ON_DEMAND`, you must use this operation to perform staged changes for those actions. The first example shows the response to a request with a body identifying specific actions. The second example shows the response to a request without a request body.',
	},
	'credentialTypes.issuanceRules.create': {
		riskLevel: 'write',
		description:
			'Creates a credential issuance rule for the specified credential type in the specified environment. Note: You cannot create an issuance rule for a credential type if that credential type has `management.mode` set to `MANAGED`. Needs the PingOne permission `credentialsIssuance:create:issuanceRule`.',
	},
	'credentialTypes.issuanceRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified type of credential available for issuance. This operation returns 204 No Content when successful. Needs the PingOne permission `credentialsIssuance:delete:issuanceRule`.',
	},
	'credentialTypes.issuanceRules.get': {
		riskLevel: 'read',
		description:
			'Returns the specified credential issuance rule for a specified credential type in a specified environment. Needs the PingOne permission `credentialsIssuance:read:issuanceRule`.',
	},
	'credentialTypes.issuanceRules.getStagedChange': {
		riskLevel: 'read',
		description:
			'Returns one specified change staged by the specified credential issuance rule for the specified credential type in the specified environment. Needs the PingOne permission `credentialsIssuance:read:stagedChanges`.',
	},
	'credentialTypes.issuanceRules.getUsageCounts': {
		riskLevel: 'read',
		description:
			'Returns the count of actions (issue, update, and revoke) and user acceptances of issued credentials for the specified credential issuance rule for the specified credential type in the specified environment. Usage counts are cumulative over the life of the credential issuance rule. Needs the PingOne permission `credentialsIssuance:read:issuanceRule`.',
	},
	'credentialTypes.issuanceRules.getUsageDetails': {
		riskLevel: 'read',
		description:
			'Returns the details of actions (issue, update, and revoke) for the specified credential issuance rule for the specified credential type in the specified environment. Returns all credentials since the credential issuance rule was created. Needs the PingOne permission `credentialsIssuance:read:issuanceRule`.',
	},
	'credentialTypes.issuanceRules.list': {
		riskLevel: 'read',
		description:
			'Returns all of the credential issuance rules for a specified credential type for a specified environment. Needs the PingOne permission `credentialsIssuance:read:issuanceRule`.',
	},
	'credentialTypes.issuanceRules.listStagedChanges': {
		riskLevel: 'read',
		description:
			'Returns all changes staged by the specified credential issuance rule for the specified credential type in the specified environment. Needs the PingOne permission `credentialsIssuance:read:stagedChanges`.',
	},
	'credentialTypes.issuanceRules.update': {
		riskLevel: 'write',
		description:
			'Updates a credential issuance rule for the specified credential type in the specified environment. Needs the PingOne permission `credentialsIssuance:update:issuanceRule`.',
	},
	'credentialTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all of the types of credentials available for issuance. A credential type corresponds to a card type presented by the compatible wallet app. Needs the PingOne permission `credentialsIssuance:read:credentialType`.',
	},
	'credentialTypes.update': {
		riskLevel: 'write',
		description:
			'Updates a specific type of credential for issuance. A credential type corresponds to the Card type presented by the compatible wallet app. If the updated credential type differs from the existing credential type, the service saves the existing credential type as a Credential Type Version and increments `version.number` in the updated credential type. Credential Type Versions can be read with Read all credential type versions. If you change `management.mode` from `AUTOMATED` to `MANAGED` and an associated issuance rule exists, the rule is disabled, but not deleted. If you change `management.mode` from `MANAGED` to `AUTOMATED` and no credential issuance rule exists for that credential type, no error occurs. That credential type is simply never issued. Needs the PingOne permission `credentialsIssuance:update:credentialType`.',
	},
	'credentialTypes.versions.get': {
		riskLevel: 'read',
		description:
			'Returns the specified version of the specified type of credential available for issuance. A credential type corresponds to a card type presented by the compatible wallet app. Needs the PingOne permission `credentialsIssuance:read:credentialType`.',
	},
	'credentialTypes.versions.list': {
		riskLevel: 'read',
		description:
			'Returns all of the versions of a specified type of credentials available for issuance. A credential type corresponds to a card type presented by the compatible wallet app. The request accepts a SCIM filter expression for the `version` property (equates to `version.number` in the Credential types data model) to retrieve a subset of all versions. Comparison is numeric. The filter supports the SCIM attribute operator: `eq` (equal). Other attribute operators and logical operators are not supported. The first example response is from a request that had no filter. The second example response is from a request that had the filter in the top row of the *Example filters* table. Needs the PingOne permission `credentialsIssuance:read:credentialType`.',
	},
	'customDomains.create': {
		riskLevel: 'write',
		description:
			'Adds a new resource entity to the specified environment resource. Note: An environment can have only one configured custom domain. The custom domain name must also be unique across all PingOne environments, and geographies. The optional `mtlsEnabled` property is only supported for Cloudflare custom domains; mTLS is not compatible with Entra ID hybrid join or certain client configurations. For best practice, create a new custom domain in a test environment with mTLS enabled to ensure that everything works properly for your use cases before enabling it in production environments. Needs the PingOne permission `branding:create:customDomain`.',
	},
	'customDomains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Note: Before (or after) you delete a custom domain resource, it is recommended that you remove the CNAME record that you created for this domain from the DNS manager. This step is optional. The sample shows this call to delete the custom domain resource entity specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `branding:delete:customDomain`.',
	},
	'customDomains.get': {
		riskLevel: 'read',
		description:
			'To get data for a single resource entity, this call returns data for the custom domain resource with the specified ID. Note: A `migrated` attribute is returned in the response body if the `status` is `ACTIVE`. This attribute is only for informational purposes while PingOne undergoes custom domain infrastructure changes, and will be removed in the future. Refer to Custom domain infrastructure changes in the PingOne administrator guide for more information on the infrastructure changes. Needs the PingOne permission `branding:read:customDomain`.',
	},
	'customDomains.importCertificate': {
		riskLevel: 'destructive',
		description:
			'Imports the SSL certificate used by the custom domain resource. The request is valid when the `status` property value is set to `SSL_CERTIFICATE_REQUIRED` or `ACTIVE`. This operation uses the `application/vnd.pingidentity.certificate.import+json` custom media type as the content type in the request header. | | The `certificate`, `intermediateCertificates`, and `privateKey` property values in the request body must be expressed as a single line. To account for line breaks in the text, you must use the `\\n` newline escape characters to represent a line break. For example, the following `certificate` text:',
	},
	'customDomains.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all custom domain resources associated with the specified environment resource. Note: A `migrated` attribute is returned in the response body if the `status` is `ACTIVE`. This attribute is only for informational purposes while PingOne undergoes custom domain infrastructure changes, and will be removed in the future. Refer to Custom domain infrastructure changes in the PingOne administrator guide for more information on the infrastructure changes. Needs the PingOne permission `branding:read:customDomain`.',
	},
	'customDomains.update': {
		riskLevel: 'destructive',
		description:
			'Updates the custom domain resource specified by its ID in the request URL. This request allows modifications to the `mtlsEnabled` property and impacts only the inbound traffic policies configured with MTLS Thumbprint. Note: When using `PUT /environments/{envID}/customDomains/{customDomainID}` to change the value of the `mtlsEnabled` field, the change can take up to ten minutes before MTLS is enabled or disabled for the custom domain. Note: A `migrated` attribute is returned in the response body if the `status` is `ACTIVE`. This attribute is only for informational purposes while PingOne undergoes custom domain infrastructure changes, and will be removed in the future. Refer to Custom domain infrastructure changes in the PingOne administrator guide for more information on the infrastructure changes. Needs the PingOne permission `branding:update:customDomain`.',
	},
	'customDomains.verify': {
		riskLevel: 'write',
		description:
			'This call is used to validate a custom domain resource when the `status` property value is set to `VERIFICATION_REQURIED`. This operation uses the `application/vnd.pingidentity.domainName.verify+json` custom media type as the content type in the request header. If successful, the response returns a `200 OK` message. If no CNAME record was found with the expected domain alias value, the response returns a `REQUEST_FAILED/CONSTRAINT_VIOLATION` error. Note: You cannot verify a custom domain until you update the DNS manager to add the CNAME record value, which consists of your domain name pointing to the PingOne `canonicalName` property value returned by the create request. In addition, after entering the CNAME record, it can take some time to propagate to the DNS servers, which, if the verification request is initiated too soon, can result in a verification failure.',
	},
	'customRoles.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new custom role with the permissions specified in the request body. This request requires at least one permission ID in the `permissions` property list. To see the permission IDs associated with all PingOne predefined and custom roles in the specified environment, you can run the Read all custom admin roles endpoint. The response identifies the roles and their permissions, providing permission descriptions and the permission IDs. You can also check the PingOne Role permissions table to see the PingOne predefined roles and their permissions. Refer to PingOne Permissions by identifier for all permissions and their descriptions. Needs the PingOne permission `permissions:create:roles`.',
	},
	'customRoles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the custom role specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `permissions:delete:roles`.',
	},
	'customRoles.get': {
		riskLevel: 'read',
		description:
			'If you want to get information on just one specific custom role, this call returns the role name, description, ID, and the list of permissions associated with the role ID you submitted in the request URL. Needs the PingOne permission `permissions:read:roles`.',
	},
	'customRoles.list': {
		riskLevel: 'read',
		description:
			'Returns all custom roles for the environment, and the list of permissions associated with the role. Optionally, you can specify: The request without the SCIM filter criteria to return all custom roles and all built-in roles with their associated permissions.; The SCIM filter criteria to return only the built-in roles with their associated permissions by calling `GET /environments/{envID}/roles?filter=%28type+eq+%22PLATFORM%22%29`. Needs the PingOne permission `permissions:read:roles`.',
	},
	'customRoles.update': {
		riskLevel: 'destructive',
		description:
			'Updates the custom admin role associated with the role ID in the request URL. To get permission IDs that can use to update a custom role, refer to PingOne Permissions by identifier for all permissions and their descriptions. Needs the PingOne permission `permissions:update:roles`.',
	},
	'dataExplorations.create': {
		riskLevel: 'write',
		description:
			'Creates a report of all SMS devices. The reference documents these request shapes: Create report of MFA-enabled devices - results in file; Create report of SMS devices - entries in response.',
	},
	'dataExplorations.get': {
		riskLevel: 'destructive',
		description:
			'After running the report creation request, poll with this call, using the ID that was returned when you created the report, until the `status` field in the response equals `SUCCESS`. When the response contains the status `SUCCESS`, it will also include a link for downloading a zipped csv file, a link for downloading a zipped JSON file, and a password for opening the zip files. Use this information to download and unzip the report. The links in the response are only valid for five minutes. If more than five minutes has elapsed from the time of the request that returned the links, get updated links by running the request again.',
	},
	'dataExplorations.listEntries': {
		riskLevel: 'read',
		description:
			'Returns the results for a defined report. The example uses the `entries` endpoint in order to have the results returned in the body of the response (rather than a file). The first page of results is included in the `entries` object. If there are additional pages of results that have to be retrieved, the response will include a `next` object. Use the value of `next.href` as the URL for the next GET request.',
	},
	'davinciApplications.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new DaVinci application resource. Needs the PingOne permission `davinci:create:applications`.',
	},
	'davinciApplications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the DaVinci application resource specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `davinci:delete:applications`.',
	},
	'davinciApplications.flowPolicies.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new DaVinci application flow policy resource. Needs the PingOne permission `davinci:create:flowPolicies`.',
	},
	'davinciApplications.flowPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the DaVinci application flow policy resource specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `davinci:delete:flowPolicies`.',
	},
	'davinciApplications.flowPolicies.get': {
		riskLevel: 'read',
		description:
			'Returns information about the DaVinci application flow policy resource specified by its ID in the request URL. Needs the PingOne permission `davinci:read:flowPolicies`.',
	},
	'davinciApplications.flowPolicies.list': {
		riskLevel: 'read',
		description:
			'Returns the complete list of DaVinci application flow policy resources associated with the specified environment. Needs the PingOne permission `davinci:read:flowPolicies`.',
	},
	'davinciApplications.flowPolicies.listEvents': {
		riskLevel: 'read',
		description:
			'Returns the DaVinci event information for the application flow policy resources associated with the specified environment. Needs the PingOne permission `davinci:read:flowPolicies`.',
	},
	'davinciApplications.flowPolicies.update': {
		riskLevel: 'destructive',
		description:
			'Updates the DaVinci application flow policy resource specified by its ID in the request URL. Needs the PingOne permission `davinci:update:flowPolicies`.',
	},
	'davinciApplications.get': {
		riskLevel: 'destructive',
		description:
			'Returns information about the DaVinci application resource specified by its ID in the request URL. Needs the PingOne permission `davinci:read:applications`.',
	},
	'davinciApplications.list': {
		riskLevel: 'destructive',
		description:
			'Returns the complete list of DaVinci application resources associated with the specified environment. Needs the PingOne permission `davinci:read:applications`.',
	},
	'davinciApplications.rotateKey': {
		riskLevel: 'destructive',
		description:
			'Replaces the current DaVinci application key with a new key. This endpoint uses the `application/vnd.pingidentity.davinciApplication.rotateKey+json` custom `Content-Type` value to initiate the action. Needs the PingOne permission `davinci:update:applications`.',
	},
	'davinciApplications.rotateSecret': {
		riskLevel: 'destructive',
		description:
			'Replaces the current DaVinci application secret with a new secret. This endpoint uses the `application/vnd.pingidentity.davinciApplication.rotateSecret+json` custom `Content-Type` value to initiate the action. Needs the PingOne permission `davinci:update:applications`.',
	},
	'davinciApplications.update': {
		riskLevel: 'destructive',
		description:
			'Updates the DaVinci application resource specified by its ID in the request URL. Needs the PingOne permission `davinci:update:applications`.',
	},
	'decisionEndpoints.create': {
		riskLevel: 'write',
		description:
			'There are two create options. You can configure a policy decision endpoint to reference a specific policy version. Or, you can configure a policy decision endpoint that is always up-to-date. In cases where a specific policy version is defined in the request, the policy decision service fetches the policy configuration at that version from the policy editor service and stores it locally. When no policy version is defined (always up-to-date), the decision endpoint is recorded in the local database with no policy configuration. Access to the policy editor service is not required in this case. The following sample shows this call to create a new policy decision endpoint resource associated with the environment specified in the request URL. The request body specifies the `name`, `description`, `authorizationVersion` (the policy version), and `recordRecentRequests` attributes.',
	},
	'decisionEndpoints.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deleting a policy decision endpoint removes its entry from the local database, along with any policy configuration and recent requests stored for it. This call deletes the policy decision endpoint specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `authz:delete:decisionendpoint`.',
	},
	'decisionEndpoints.evaluate': {
		riskLevel: 'read',
		description:
			'Executes a decision request against the decision endpoint specified by its ID in the request URL. The request body requires the `parameters` property. The `userContext` property is optional. Each value in the `parameters` property must be a string. You can represent structured data in one of two ways: Flattened: Use a dot-notation key, such as `authPolicy.policyId`, if the policy has a matching request resolver attribute configured.; Stringified: Stringify the value as JSON if no matching request resolver attribute exists.',
	},
	'decisionEndpoints.evaluateBulk': {
		riskLevel: 'read',
		description:
			'Executes a bulk decision request against the decision endpoint specified by its ID in the request URL. The request body requires the `decisionRequests` property. The `parameters` and `userContext` properties are optional. This operation uses the `application/vnd.pingidentity.decisionengine.authorize.bulk+json` custom media type in the `Content-Type` request header. When successful, a `200 OK` status code is returned. A `400 Payload Too Large` error is returned if the batch size exceeds the maximum allowed value of 20. Needs the PingOne permission `authz:authorize:decisionendpoint`.',
	},
	'decisionEndpoints.get': {
		riskLevel: 'read',
		description:
			'Returns data only for the policy decision endpoint resource identified by its ID in the request URL. Needs the PingOne permission `authz:read:decisionendpoint`.',
	},
	'decisionEndpoints.list': {
		riskLevel: 'read',
		description:
			'Returns all policy decision endpoint resources associated with the environment. This request supports the `limit` parameter (for example, `?limit=1`). Needs the PingOne permission `authz:read:decisionendpoint`.',
	},
	'decisionEndpoints.recentDecisions.get': {
		riskLevel: 'read',
		description:
			'Returns the details of one recent decision from a decision endpoint. The decision endpoint and recent decision resources are specified by their IDs in the request URL. If `userContext` was included in the original decision request, it is returned in the `request` object of the response. Needs the PingOne permission `authz:read:recentdecisions`.',
	},
	'decisionEndpoints.recentDecisions.list': {
		riskLevel: 'read',
		description:
			'Returns recent decision information for the decision endpoint resource identified by its ID in the request URL. This operation accepts the `cursor` and `limit` query parameters, used to specify the first item and maximum number of items to retrieve. Needs the PingOne permission `authz:read:recentdecisions`.',
	},
	'decisionEndpoints.update': {
		riskLevel: 'destructive',
		description:
			'Updating a policy decision endpoint is essentially the same as a create operation: it associates an endpoint with a specific policy version, or it defines it as always up-to-date. In the former case, the policy configuration is fetched from the Policy Editor Service and stored locally; in the latter case, no policy configuration is stored. Note: An existing endpoint may be reconfigured from a fixed policy version to a status of always up-to-date, or from always up-to-date to a fixed version. The this call modifies the attributes of the specified policy decision endpoint resource. The sample shows an update to the `name`, `description`, `authorizationVersion`, and `recordRecentRequests` attributes. Needs the PingOne permission `authz:update:decisionendpoint`.',
	},
	'deviceAuthenticationPolicies.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new device authentication policy for the environment. Note: To create new MFA policies, you must have a license that includes MFA. Needs the PingOne permission `mfa:create:deviceAuthenticationPolicy`. The reference documents these request shapes: with remember me enabled.',
	},
	'deviceAuthenticationPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified device authentication policy for the environment. Note: You cannot delete the default policy, or the sign on policy. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `mfa:delete:deviceAuthenticationPolicy`.',
	},
	'deviceAuthenticationPolicies.get': {
		riskLevel: 'read',
		description:
			'Returns the specified device authentication policy for the environment. Needs the PingOne permission `mfa:read:deviceAuthenticationPolicy`.',
	},
	'deviceAuthenticationPolicies.list': {
		riskLevel: 'read',
		description:
			'Returns all the device authentication policies for the environment. Needs the PingOne permission `mfa:read:deviceAuthenticationPolicy`.',
	},
	'deviceAuthenticationPolicies.migrateFido2': {
		riskLevel: 'destructive',
		description:
			'This example uses the `deviceAuthenticationPolicies` endpoint with content type: *application/vnd.pingidentity.deviceAuthenticationPolicy.fido2.migrate+json* to carry out a batch migration of device authentication policies associated with the previous FIDO policy format (device authentication policies that have FIDO Biometrics or Security Key enabled). The response contains a collection of the updated device authentication policies. Note: When you run a migration request, all of the MFA policies that require an update will be updated, even if they are not explicitly included in the body of the request. You only have to include the MFA policies that you want to associate with a specific enhanced FIDO policy. Any MFA policies that will just use the default FIDO policy can be left out. Needs the PingOne permission `mfa:update:deviceAuthenticationPolicy`.',
	},
	'deviceAuthenticationPolicies.update': {
		riskLevel: 'destructive',
		description:
			'Updates the specified device authentication policy for the environment. Note that in the body of the request the `email` object contains `"pairingDisabled": true`. You can use the `pairingDisabled` option if you want to phase out an existing authentication method but want to allow users to continue using the method for authentication for existing devices. Needs the PingOne permission `mfa:update:deviceAuthenticationPolicy`. The reference documents these request shapes: env with PingID integration.',
	},
	'digitalWalletApplications.create': {
		riskLevel: 'write',
		description:
			'Creates a digital wallet app in the specified environment. A request body is required to create a digital wallet app. Needs the PingOne permission `credentialsIssuance:create:digitalWalletApplication`.',
	},
	'digitalWalletApplications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the specified digital wallet app from the specified environment. Needs the PingOne permission `credentialsIssuance:delete:digitalWalletApplication`.',
	},
	'digitalWalletApplications.get': {
		riskLevel: 'read',
		description:
			'Returns the specified digital wallet app in the specified environment. Needs the PingOne permission `credentialsIssuance:read:digitalWalletApplication`.',
	},
	'digitalWalletApplications.list': {
		riskLevel: 'read',
		description:
			'Returns all the digital wallet apps in the specified environment. Needs the PingOne permission `credentialsIssuance:read:digitalWalletApplication`.',
	},
	'digitalWalletApplications.update': {
		riskLevel: 'write',
		description:
			'Updates a digital wallet app in the specified environment. A request body is required to update a digital wallet app. Needs the PingOne permission `credentialsIssuance:update:digitalWalletApplication`.',
	},
	'earlyAccessFeatures.list': {
		riskLevel: 'read',
		description:
			"Returns a list of all the early access features available for the specified environment. This list of early access features is limited to those features supported by your environment, based on: The licensing for your account.; The bill of materials for your account.; Your assigned role for the PingOne environment (Environment Admin role is required).; Whether the PingOne service or services affected by the early access feature or features is available in the environment. You'll then use the returned feature list to specify the early access features that you want to opt-in to in the request body for Update early access features. Needs the PingOne permission `earlyAccess:read:features`.",
	},
	'earlyAccessFeatures.update': {
		riskLevel: 'write',
		description:
			'Specifies the early access feature or features that you want to opt-in to. The list of features available for your environment are returned by the Read early access features request. The default for all early access features is opt-out, unless you specify a feature here. Needs the PingOne permission `earlyAccess:update:features`.',
	},
	'emailDeliverySettings.get': {
		riskLevel: 'read',
		description:
			'Retrieves the settings for a custom email provider. Needs the PingOne permission `notifications:read:notificationsSettings`. The reference documents these request shapes: Read custom email provider; Read notifications settings (SMTP).',
	},
	'emailDeliverySettings.reset': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Resets the SMTP notifications settings for the specified environment to its default (the built-in PingOne email service). A successful DELETE operation returns an HTTP 204 OK status, and removes the configuration for the organization's custom SMTP server. Needs the PingOne permission `notifications:delete:notificationsSettings`.",
	},
	'emailDeliverySettings.update': {
		riskLevel: 'destructive',
		description:
			'Creates a custom email provider. Needs the PingOne permission `notifications:update:notificationsSettings`. The reference documents these request shapes: Create custom email provider; Update notifications settings (SMTP).',
	},
	'emailDomains.create': {
		riskLevel: 'write',
		description:
			"Adds a new resource entity to the specified environment resource. Note: An environment can have only one configured trusted email domain. The request body must specify a value for the resource entity's `domainName` property, and there cannot be an existing trusted email domain resource associated with the specified environment. If a trusted email domain resource already exists for this environment, the response returns a `UNIQUENESS_VIOLATION` error. Needs the PingOne permission `notifications:create:emailDomain`.",
	},
	'emailDomains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'| | * Before you delete a trusted email domain resource, all associated email addresses must be deleted.; Before (or after) you delete a trusted email domain resource, it is recommended that you remove the CNAME record that you created for this domain from the DNS manager. This step is optional. | The sample shows this call to delete the trusted email domain resource entity specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 Successfully deleted. No Content` message. Needs the PingOne permission `notifications:delete:emailDomain`.',
	},
	'emailDomains.deleteMailFromDomain': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the MAIL FROM domain that was defined for the specified trusted email domain. Needs the PingOne permission `notifications:delete:emailDomain`.',
	},
	'emailDomains.get': {
		riskLevel: 'read',
		description:
			'To get data for a single resource entity, this call returns data for the trusted email domain resource with the specified ID. Needs the PingOne permission `notifications:read:emailDomain`.',
	},
	'emailDomains.getDkimStatus': {
		riskLevel: 'read',
		description:
			"Returns the verification status and the verification token for the trusted email domain, for the 3 AWS SES regions. The verification status of the domain is `VERIFICATION_REQUIRED`, until the trusted email domain owner adds CNAME records in the trusted email domain's DNS settings. After that, the domain's status is `ACTIVE`. Needs the PingOne permission `notifications:read:emailDomain`.",
	},
	'emailDomains.getMailFromDomain': {
		riskLevel: 'read',
		description:
			'Gets the details for the MAIL FROM domain that you defined for the specified trusted email domain. You must send this GET request after creating a custom MAIL FROM domain in order to retrieve the MX record that you have to add to your DNS records in order to use the feature. The SPF record is also modified so you must also send a GET request with the `{apiPath}/v1/environments/{envID}/emailDomains/{emailDomainID}/spf` endpoint to obtain the updated SPF record to put in your DNS. Refer to the MAIL FROM domain data model for property descriptions. Needs the PingOne permission `notifications:read:emailDomain`.',
	},
	'emailDomains.getOwnershipStatus': {
		riskLevel: 'read',
		description:
			'Verifies ownership for the trusted email domain resource with the specified ID. Needs the PingOne permission `notifications:read:emailDomain`.',
	},
	'emailDomains.getSpfStatus': {
		riskLevel: 'read',
		description:
			"Returns the verification status and the verification token for the trusted email domain. The verification status of the domain is `VERIFICATION_REQUIRED`, until the trusted email domain owner adds TXT records in the trusted email domain's DNS settings. After that, the domain's status is `ACTIVE`. Needs the PingOne permission `notifications:read:emailDomain`.",
	},
	'emailDomains.list': {
		riskLevel: 'read',
		description:
			'PingOne supports the ability to configure one trusted email domain for each environment. The this call returns a list of zero or one trusted email domain resources associated with the specified environment resource. Needs the PingOne permission `notifications:read:emailDomain`.',
	},
	'emailDomains.trustedEmails.activate': {
		riskLevel: 'write',
		description:
			'This call is used to activate a new trusted email address resource of the trusted email domain in the specified environment. This operation uses the `application/vnd.pingidentity.trustedEmail.activate+json` custom media type as the content type in the request header. Note: The email address can be activated in the 24-hour period after the verification code has been sent. Needs the PingOne permission `notifications:create:emailDomain`.',
	},
	'emailDomains.trustedEmails.create': {
		riskLevel: 'destructive',
		description:
			'Adds a new trusted email address resource entity to trusted email domain resource the specified environment. A verification code is sent to provided email address, and the response code will be `201 Successfully created`. If the trusted email address already existed and there was an attempt to create it again, the response code will be 200. Needs the PingOne permission `notifications:create:emailDomain`.',
	},
	'emailDomains.trustedEmails.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the trusted email address resource of the trusted email domain resource entity specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 Successfully deleted. No Content` message. Needs the PingOne permission `notifications:delete:emailDomain`.',
	},
	'emailDomains.trustedEmails.get': {
		riskLevel: 'read',
		description:
			'To get data for a single resource entity, this call returns data for the trusted email address resource with the specified ID. Needs the PingOne permission `notifications:read:emailDomain`.',
	},
	'emailDomains.trustedEmails.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all trusted email address resources associated with the specified trusted email domain resource in the specified environment. Needs the PingOne permission `notifications:read:emailDomain`.',
	},
	'emailDomains.trustedEmails.resendCode': {
		riskLevel: 'destructive',
		description:
			'This call is used to resend a verification code to a new trusted email address resource of the trusted email domain in the specified environment. This operation uses the `application/vnd.pingidentity.trustedEmail.sendVerificationCode+json` custom media type as the content type in the request header. Needs the PingOne permission `notifications:create:emailDomain`.',
	},
	'emailDomains.updateMailFromDomain': {
		riskLevel: 'write',
		description:
			'Creates a MAIL FROM domain for a trusted email domain that you have configured. Specifying a MAIL FROM domain results in SPF alignment with the FROM header, reducing the chances that the DMARC check will fail. This reduces the likelihood of PingOne notifications getting flagged as spam when you are using Ping Identity as the notification sender. There is only one parameter that you must provide - the full name to use for the MAIL FROM domain, for example, `p1notifications.example.com`. Note that the request will fail if you have not added the required TXT records for the trusted email domain to your DNS records. After sending the PUT request, you must send a GET request to retrieve the MX record that you have to add to your DNS records in order to use the feature.',
	},
	'environments.create': {
		riskLevel: 'write',
		description:
			'Creates a new environment associated with the organization encoded in the access token. In the request body, the `name`, `region`, and `type` attributes are required. The value of the `name` attribute must be unique within the organization. The `billOfMaterials` attribute allows you to specify the Ping products associated with this environment. If you have a trial license, you cannot create `PRODUCTION` environments or promote `SANDBOX` environments to `PRODUCTION`. Needs the PingOne permission `orgmgt:create:environment`.',
	},
	'environments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes an environment from the organization. You can delete `SANDBOX` environments using this operation. To delete a `PRODUCTION` environment, you'll need to first use the Update environment status request. Refer to Deleting environments. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `orgmgt:delete:environment`.",
	},
	'environments.get': {
		riskLevel: 'read',
		description:
			'Returns data only for the environment resource identified by its ID in the request URL. Needs the PingOne permission `orgmgt:read:environment`.',
	},
	'environments.getActiveIdentityCounts': {
		riskLevel: 'read',
		description:
			'Returns active identity counts over a specified time period. You need to specify a SCIM filtering expression (URL-encoded) that designates a start date. The end date is set automatically to the current date, and cannot be set manually in the request. Note: Currently, the active identity count does not return product-specific counts (such as, for PingOne SSO, MFA, or Protect), nor does it count active users when DaVinci is used. For more information about SCIM syntax and operators, paging, ordering, and limiting collections, refer to Conventions. Needs the PingOne permission `orgmgt:read:environment`.',
	},
	'environments.getBillOfMaterials': {
		riskLevel: 'read',
		description:
			"Returns the Bill of Materials (BOM) for the specified environment. If the environment does not have an associated BOM, which can occur with older environments, the service creates a default PingOne-related BOM and returns information showing products and services defined in the environment's license. Needs the PingOne permission `orgmgt:read:environment`.",
	},
	'environments.getCapabilities': {
		riskLevel: 'read',
		description:
			"Returns the specified environment's current capabilities. Needs the PingOne permission `orgmgt:read:environment`.",
	},
	'environments.getTotalIdentities': {
		riskLevel: 'read',
		description:
			'You can get the total count of unique identities associated with a selected environment for a specified time period (per day). The this call must provide a SCIM filtering expression in the request URL that designates a date range. The sample specifies a date range from 2019-03-01 through 2019-04-01 (sample size of 32 days). Needs the PingOne permission `orgmgt:read:environment`.',
	},
	'environments.list': {
		riskLevel: 'read',
		description:
			'You can get all environment resources for an organization, a selected set of environments (using a filter), or a specific environment. The sample shows this call to return all environments associated with the organization. This request supports the `limit` parameter (for example, `?limit=1`). You can also use `limit` in conjunction with an `eq` SCIM filtering expression that includes `organization.id` or `license.id` (for example, `?filter=license.id eq "34f0efac-21d9-4a17-8a35-196bb3362983"&limit=1`. If you use `limit` with other supported SCIM filtering options, `limit` is ignored. The `GET /environments` and `GET /environments/{envID}` endpoints allow an `expand` query parameter on the `billOfMaterials` embedded resource. Queries that expand `billOfMaterials` show the licensed product information encapsulated in the environment\'s Bill of Materials as an `_embedded` resource.',
	},
	'environments.update': {
		riskLevel: 'destructive',
		description:
			"To update the configuration of your environment, you can use this call to modify the attributes of the specified environment. The sample shows an update to the `name` and `description` attributes. Note: The environment's `region` attribute cannot be modified in a `PUT` request. The `region` attribute value is defined when the environment resource is created (`POST` request) and cannot be changed. Needs the PingOne permission `orgmgt:update:environment`.",
	},
	'environments.updateBillOfMaterials': {
		riskLevel: 'destructive',
		description:
			"Updates the Bill of Materials (BOM) for the specified environment. PingOne platform licensed features in BOM must be included in the environment's license. Needs the PingOne permission `orgmgt:update:environment`.",
	},
	'environments.updateStatus': {
		riskLevel: 'destructive',
		description:
			"Changes the status of a `PRODUCTION` environment. The status can be: `ACTIVE` indicating an operational environment. You can restore an environment currently having a `DELETE_PENDING` status, by setting the status to `ACTIVE`. In this case, you need to also specify your PingOne license ID. This status is not set on new environments, nor on any existing environments.; `DELETE_PENDING` indicating an environment that's in a soft delete state, and subject to a waiting period, can be completely deleted. You can set a currently `ACTIVE` or `null` environment to a `DELETE_PENDING` state. The environment is then non-operational.; `null` indicating an operational environment that has not been through the soft-delete process. Refer to Deleting environments and Restoring environments for more information. Needs the PingOne permission `orgmgt:update:environment`.",
	},
	'environments.updateType': {
		riskLevel: 'destructive',
		description:
			'To update the configuration of your environment, you can use this call to change the environment type. The example shows a `SANDBOX` environment resource `type` is changed to `PRODUCTION`. Note: Once you have promoted a `SANDBOX` environment to a `PRODUCTION` environment, you cannot then demote the environment back to `SANDBOX`.If you have a trial license, you cannot create `PRODUCTION` environments or promote `SANDBOX` environments to `PRODUCTION`. Needs the PingOne permission `orgmgt:update:environment`.',
	},
	'experiences.create': {
		riskLevel: 'write',
		description:
			'Creates a user sign-on experience, either for all users or for a particular set of users. Needs the PingOne permission `experiences:create:experience`.',
	},
	'experiences.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified user experience. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `experiences:delete:experience`.',
	},
	'experiences.get': {
		riskLevel: 'read',
		description:
			'Returns the user experience identified by the specified ID. Needs the PingOne permission `experiences:read:experience`.',
	},
	'experiences.list': {
		riskLevel: 'read',
		description:
			'Returns all configured user experiences. Needs the PingOne permission `experiences:read:experience`. The reference documents these request shapes: Read all experiences; Read one experience by name.',
	},
	'experiences.update': {
		riskLevel: 'destructive',
		description:
			'Updates the configuration for the specified user experience. Needs the PingOne permission `experiences:update:experience`.',
	},
	'externalOAuthServers.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new external OAuth server resource associated with the environment specified in the request URL. When successful, a `201 CREATED` message and the new external OAuth server resource is returned. Needs the PingOne permission `authz:create:externalOAuthServer`.',
	},
	'externalOAuthServers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes the external OAuth server resource specified by its ID in the request URL. Note: An External OAuth Server can't be deleted if it's referenced by an API Service. When successful, a `204 No Content` message is returned. Needs the PingOne permission `authz:delete:externalOAuthServer`.",
	},
	'externalOAuthServers.get': {
		riskLevel: 'read',
		description:
			'Returns data for a single external OAuth server resource identified by its ID in the request URL. When successful, a `200 OK` message and the requested external OAuth server resource is returned. Needs the PingOne permission `authz:read:externalOAuthServer`.',
	},
	'externalOAuthServers.list': {
		riskLevel: 'read',
		description:
			'Returns all external OAuth server resources associated with the environment. This request supports the `limit`, `cursor`, and `filter` query parameters. For more information, see Paging and ordering collections. When successful, a `200 OK` message and a collection of the requested external OAuth server resources is returned. Needs the PingOne permission `authz:read:externalOAuthServer`.',
	},
	'externalOAuthServers.update': {
		riskLevel: 'destructive',
		description:
			'Updates the external OAuth server resource specified by its ID in the request URL. When successful, a `200 OK` message and the requested external OAuth server resource is returned. Needs the PingOne permission `authz:update:externalOAuthServer`.',
	},
	'fido2Policies.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new FIDO policy for an environment. Needs the PingOne permission `mfa:create:fidoPolicy`. The reference documents these request shapes: Create FIDO policy - FIDO-certified and enterprise; Create FIDO policy - all FIDO-certified authenticators; Create FIDO policy - specific authenticators.',
	},
	'fido2Policies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a specific FIDO policy. The policy ID can be taken from the `id` field for the policy in the list of policies returned when you retrieve all of the FIDO policies for an environment. The ID of each policy is also displayed on the FIDO Policies page in the PingOne UI. Needs the PingOne permission `mfa:delete:fidoPolicy`.',
	},
	'fido2Policies.get': {
		riskLevel: 'read',
		description:
			'Retrieves the details of a specific FIDO policy. The policy ID can be taken from the `id` field for the policy in the list of policies returned when you retrieve all of the FIDO policies for an environment. The ID of each policy is also displayed on the FIDO Policies page in the PingOne UI. Needs the PingOne permission `mfa:read:fidoPolicy`.',
	},
	'fido2Policies.list': {
		riskLevel: 'read',
		description:
			'Retrieves all the FIDO policies for an environment. The response includes an array called `fido2Policies`, which contains the details of each of the defined FIDO policies. This example includes the parameter `expand=deviceAuthenticationPolicies` in the query URL, so the response includes `_embedded.deviceAuthenticationPolicies` in the details for each policy. This array contains the name and ID of each device authentication policy that uses that FIDO policy. Needs the PingOne permission `mfa:read:fidoPolicy`.',
	},
	'fido2Policies.update': {
		riskLevel: 'destructive',
		description:
			'Updates the details of an existing FIDO policy. The policy ID can be taken from the `id` field for the policy in the list of policies returned when you retrieve all of the FIDO policies for an environment. The ID of each policy is also displayed on the FIDO Policies page in the PingOne UI. Needs the PingOne permission `mfa:update:fidoPolicy`.',
	},
	'fidoDevicesMetadata.create': {
		riskLevel: 'write',
		description:
			'Adds a custom FIDO device to the Global Authenticators table. Needs the PingOne permission `mfa:create:fidoDeviceMetadata`. The reference documents these request shapes: Add custom FIDO device - FIDO2; Add custom FIDO device - u2f.',
	},
	'fidoDevicesMetadata.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a custom FIDO device from the Global Authenticators table. The device ID can be taken from the `mdsIdentifier` field for the device in the list of devices returned when you retrieve all of the device metadata in the Global Authenticators table. The ID of each device is also displayed in the Global Authenticators table in the UI (in the column Metadata ID). Needs the PingOne permission `mfa:delete:fidoDeviceMetadata`.',
	},
	'fidoDevicesMetadata.get': {
		riskLevel: 'read',
		description:
			'Retrieves the metadata for a specific device in the Global Authenticators table. Needs the PingOne permission `mfa:read:fidoDeviceMetadata`. The reference documents these request shapes: Read FIDO device metadata - single FIDO2 device; Read FIDO device metadata - single u2f device.',
	},
	'fidoDevicesMetadata.list': {
		riskLevel: 'read',
		description:
			'Retrieves all of the device metadata in the Global Authenticators table. The response contains an array called `_embedded.fidoDevicesMetadata`, which contains an element for each device in the table. Needs the PingOne permission `mfa:read:fidoDeviceMetadata`.',
	},
	'flowPolicies.get': {
		riskLevel: 'read',
		description:
			'To get data for a specific flow policy, use this call. This operation returns data for the flow policy resource with the specified ID. Needs the PingOne permission `flowPolicies:read:flowPolicy`.',
	},
	'flowPolicies.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all flow policy resources for the specified environment. Needs the PingOne permission `flowPolicies:read:flowPolicy`.',
	},
	'flows.clone': {
		riskLevel: 'write',
		description:
			'Uses the `application/vnd.pingidentity.flow.clone+json` custom `Content-Type` value to initiate an action to clone the flow specified by its ID in the request URL. Needs the PingOne permission `davinci:create:dvFlows`.',
	},
	'flows.create': {
		riskLevel: 'write',
		description:
			'When used with a `Content-Type` header value of `application/json` creates a new DaVinci flow. Needs the PingOne permission `davinci:create:dvFlows`.',
	},
	'flows.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the flow specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `davinci:delete:dvFlows`.',
	},
	'flows.deploy': {
		riskLevel: 'destructive',
		description:
			'Uses the `application/vnd.pingidentity.flow.deploy+json` custom `Content-Type` value to initiate an action to deploy the flow specified by its ID in the request URL. Needs the PingOne permission `davinci:create:dvFlows`.',
	},
	'flows.get': {
		riskLevel: 'read',
		description:
			'Returns information about the flow specified by its ID in the request URL. The `attributes` query parameter filters the response data based on the top-level properties specified in the query. For example, `/flows/{flowID}?attributes=name,id,enabled` returns only the flow name, ID, and `true/false` to specify whether the flow is enabled. All other property values are removed from the response. Needs the PingOne permission `davinci:read:dvFlows`.',
	},
	'flows.import': {
		riskLevel: 'write',
		description:
			'Imports an existing flow when the the `Content-Type` header is set to `application/vnd.pingidentity.flow.import+json`. The `flowInfo` property in the request body specifies the flow definition for the import operation. Note: The import action supports two custom content types, one for the current DaVinci flow data model and one for the DaVinci legacy data model. The custom `Content-Type` header in this example applies to flows that use the current data model described in this topic and in DaVinci Admin flows. Needs the PingOne permission `davinci:create:dvFlows`.',
	},
	'flows.importLegacy': {
		riskLevel: 'write',
		description:
			'Imports an existing DaVinci legacy flow when the `Content-Type` header is set to `application/vnd.pingidentity.flowversion.import.legacy+json`. The `flowInfo` property in the request body specifies the flow definition for the import operation. Note: The import action supports two custom content types, one for the current DaVinci flow data model and one for the DaVinci legacy data model. The custom `Content-Type` header in this example applies to legacy flows in which the payload of the body adheres to the data model defined by DaVinci legacy endpoints. Needs the PingOne permission `davinci:create:dvFlows`.',
	},
	'flows.list': {
		riskLevel: 'read',
		description:
			'Returns the complete list of DaVinci flows associated with the specified environment. The `attributes` query parameter filters the response data based on the top-level properties specified in the query. For example, `/flows?attributes=name,id,enabled` returns only the flow name, ID, and `true/false` to specify whether the flow is enabled. All other property values are removed from the response. Needs the PingOne permission `davinci:read:dvFlows`.',
	},
	'flows.setEnabled': {
		riskLevel: 'destructive',
		description:
			'Enables (or disables) the flow specified by its ID in the request URL. Setting the `enabled` property in the request body to `true` enables the flow. Setting the `enabled` property to `false` disables the flow. Needs the PingOne permission `davinci:update:dvFlows`.',
	},
	'flows.update': {
		riskLevel: 'write',
		description:
			'Updates the flow specified by its ID in the request URL. Needs the PingOne permission `davinci:update:dvFlows`.',
	},
	'flows.validate': {
		riskLevel: 'read',
		description:
			'Validates a PingOne DaVinci flow definition without saving it. Send the flow graph (`graphData`) in the body; the response is the flow with the linter error and warning counts (`dvlinterErrorCount`, `dvlinterWarningCount`) for that graph, so you can check an edit before flows.update.',
	},
	'flows.versions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the flow version specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `davinci:delete:flowVersions`.',
	},
	'flows.versions.export': {
		riskLevel: 'read',
		description:
			'Uses the `application/vnd.pingidentity.flowversion.export+json` custom `Content-Type` value to initiate an action to export the flow version specified by its ID in the request URL. A request body for this POST is optional. The `includeSubFlows` property set to `true` includes all subflows in the export JSON. The `includeVariableValues` property set to `true` includes all variable values in the export JSON. Needs the PingOne permission `davinci:export:flowVersions`.',
	},
	'flows.versions.get': {
		riskLevel: 'read',
		description:
			'Returns information about the flow version specified by its ID in the request URL. Needs the PingOne permission `davinci:read:flowVersions`.',
	},
	'flows.versions.getDetails': {
		riskLevel: 'read',
		description:
			'Returns detailed information about the flow version specified by its ID in the request URL. Needs the PingOne permission `davinci:read:flowVersions`.',
	},
	'flows.versions.list': {
		riskLevel: 'read',
		description:
			'Returns the complete list of DaVinci flow versions associated with the specified environment. Needs the PingOne permission `davinci:read:flowVersions`.',
	},
	'flows.versions.revert': {
		riskLevel: 'destructive',
		description:
			'Uses the `application/vnd.pingidentity.flowversion.revert+json` custom `Content-Type` value to initiate an action to revert the flow version specified by its ID in the request URL. Needs the PingOne permission `davinci:revert:flowVersions`.',
	},
	'flows.versions.setAlias': {
		riskLevel: 'destructive',
		description:
			'Updates the flow version specified by its ID in the request URL to add an alias. The request body uses the `alias` property to specify a user friendly name for the flow version. Needs the PingOne permission `davinci:update:flowVersions`.',
	},
	'forms.create': {
		riskLevel: 'write',
		description:
			'Creates a new forms resource in the environment identified by its ID in the request URL. This sample shows a basic form that can be customized to include additional form fields. The `components.fields.label` attribute is a nested JSON structure. This structure is designed to store a series of text and translatable keys (as well as rich text). In this example, the label includes an object with a `type` key and value of `i18n` with a key called `fields.user.email.label` and a default translation of `Email Address`. Likewise, the submit button has a key of `button.text` with a default translation of `Submit`. Needs the PingOne permission `formBuilder:create:form`.',
	},
	'forms.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the form resource identified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `formBuilder:delete:form`.',
	},
	'forms.export': {
		riskLevel: 'read',
		description:
			'Exports the form resource identified by its ID in the request URL. To use the POST for an export action, the request must include an HTTP `Content-Type` header set to `application/vnd.pingidentity.form.export+json`. A form export action returns essential form configuration data while stripping out custom attributes, `fieldTypes`, and `languageBundle` to provide a reduced response payload. Needs the PingOne permission `formBuilder:read:form`.',
	},
	'forms.get': {
		riskLevel: 'read',
		description:
			'Returns data only for the form resource identified by its ID in the request URL. Needs the PingOne permission `formBuilder:read:form`.',
	},
	'forms.import': {
		riskLevel: 'write',
		description:
			'Imports a forms resource in the environment identified by its ID in the request URL. To use POST for an import action, the request must include an HTTP `Content-Type` header set to `application/vnd.pingidentity.form.import+json`. A form import action imports a form, stripping out custom attributes and relaxing validation for unconfigured social login and agreement components. This action allows you to create forms across different environments without requiring additional configuration. Needs the PingOne permission `formBuilder:create:form`.',
	},
	'forms.list': {
		riskLevel: 'read',
		description:
			'Returns data for all forms resources in the environment resource identified by its ID in the request URL. Needs the PingOne permission `formBuilder:read:form`.',
	},
	'forms.update': {
		riskLevel: 'write',
		description:
			'Updates the forms resource in the environment identified by its ID in the request URL. Needs the PingOne permission `formBuilder:update:form`.',
	},
	'gateways.create': {
		riskLevel: 'destructive',
		description:
			'Adds a new LDAP gateway resource to the specified environment. Needs the PingOne permission `gateways:create:gateway`. The reference documents these request shapes: Create API gateway integration; Create LDAP gateway; Create PingAM connection; Create PingFederate connection; Create PingOne AIC connection; Create RADIUS gateway; Create authorize gateway.',
	},
	'gateways.credentials.create': {
		riskLevel: 'destructive',
		description:
			'Adds a new gateway credential to the gateway credentials list. The gateway credentials list supports a maximum of five credentials per gateway. Needs the PingOne permission `gateways:create:gateway`.',
	},
	'gateways.credentials.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the gateway credential specified by its ID in the request URL. Note: The `DELETE` operation on a gateway credential also revokes the credential. All gateway instances using that token will have their credentials revoked. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `gateways:delete:gateway`.',
	},
	'gateways.credentials.get': {
		riskLevel: 'read',
		description:
			'Returns the specified credential for a gateway. Needs the PingOne permission `gateways:read:gateway`.',
	},
	'gateways.credentials.list': {
		riskLevel: 'read',
		description:
			'Returns all the gateway credentials for the specified gateway. The gateway credentials list supports a maximum of five credentials per gateway. Needs the PingOne permission `gateways:read:gateway`.',
	},
	'gateways.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the gateway resource specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `gateways:delete:gateway`.',
	},
	'gateways.get': {
		riskLevel: 'read',
		description:
			'Returns data for a single gateway resource. Needs the PingOne permission `gateways:read:gateway`. The reference documents these request shapes: Read one authorize gateway.',
	},
	'gateways.instances.get': {
		riskLevel: 'read',
		description:
			'To get data for a single gateway instance resource, this call returns data for the gateway instance resource with the specified ID. Needs the PingOne permission `gateways:read:gateway`.',
	},
	'gateways.instances.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all gateway instance resources associated with the specified environment resource. Needs the PingOne permission `gateways:read:gateway`. The reference documents these request shapes: Read all authorize gateway instances.',
	},
	'gateways.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all gateway resources associated with the specified environment resource. Needs the PingOne permission `gateways:read:gateway`. The reference documents these request shapes: Read all authorize gateways.',
	},
	'gateways.roleAssignments.create': {
		riskLevel: 'destructive',
		description:
			"You can manage the roles assigned to gateways to provide access to resources in environments other than the gateway's environment. When you assign a role to a gateway, you provide the attribute values required to identify the role and designate the role assignment scope for this gateway. The sample shows this call to create the role assignment for the gateway in the specified environment resource. The request URL identifies the environment ID and gateway ID. The request body specifies the `role` ID and the `scope` attribute values. The `scope` attribute provides the resource ID and resource type to designate the role assignment scope associated with this application. In this sample, the scope `type` is `ENVIRONMENT` and the specific environment to which the role assignment scope applies is specified in the `id` value.",
	},
	'gateways.roleAssignments.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the role assignment associated with the gateway resource specified by its ID in the request URL. For successful delete operations, a `204 NO CONTENT` message is returned by the request. Needs the PingOne permission `permissions:delete:gatewayRoleAssignments`.',
	},
	'gateways.roleAssignments.get': {
		riskLevel: 'read',
		description:
			'Returns data for the role assignments associated with the gateway resource specified by its ID in the request URL. Needs the PingOne permission `permissions:read:gatewayRoleAssignments`.',
	},
	'gateways.roleAssignments.list': {
		riskLevel: 'read',
		description:
			'Returns data for the role assignments associated with the gateway resource specified by its ID in the request URL. Needs the PingOne permission `permissions:read:gatewayRoleAssignments`.',
	},
	'gateways.update': {
		riskLevel: 'destructive',
		description:
			'Updates the property values of the specified gateway resource. Needs the PingOne permission `gateways:update:gateway`. The reference documents these request shapes: Update LDAP gateway; Update RADIUS gateway; Update authorize gateway.',
	},
	'groups.create': {
		riskLevel: 'write',
		description:
			'Creates one group. By default, groups are created per environment. Optionally, you can also create groups per population. For more information, refer to Creating groups. Needs the PingOne permission `dir:create:group`.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes one group. If you delete a group with admin role assignments, the roles will be removed from the users who belonged to that group. Needs the PingOne permission `dir:delete:group`.',
	},
	'groups.get': {
		riskLevel: 'read',
		description:
			'Returns one specified group. Needs the PingOne permission `dir:read:group`.',
	},
	'groups.getSyncedRule': {
		riskLevel: 'read',
		description:
			'Returns the specified synchronized identity propagation rule for the specified group in the specified environment. Needs the PingOne permission `osmosis:read:rule`.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'Returns all groups for an environment. Needs the PingOne permission `dir:read:group`.',
	},
	'groups.listSyncedRules': {
		riskLevel: 'read',
		description:
			'Returns all synchronized identity propagation rules for the specified group in the specified environment. Needs the PingOne permission `osmosis:read:rule`.',
	},
	'groups.parentGroups.add': {
		riskLevel: 'destructive',
		description:
			'Creates a nested group. Members of the group identified in the request URL are dynamically added to the group specified in the body of the request. Refer to the Nesting groups section for more information. Needs the PingOne permission `dir:create:group`.',
	},
	'groups.parentGroups.get': {
		riskLevel: 'read',
		description:
			"Retrieves one group nesting: whether the group `groupID` is nested in (a member of) the group `nestedGroupID`. Members of a nested group are dynamically members of the group that contains it. Returns the containing group's `id` and `type`; a 404 means the two groups are not nested.",
	},
	'groups.parentGroups.list': {
		riskLevel: 'read',
		description:
			'Retrieves the IDs for any groups that contain the target group. Refer to the Nesting groups section for more information. Needs the PingOne permission `dir:read:group`.',
	},
	'groups.parentGroups.remove': {
		riskLevel: 'destructive',
		description:
			'Removes the nested relationship between two groups. Members directly assigned to each group remain unchanged. Needs the PingOne permission `dir:delete:group`.',
	},
	'groups.roleAssignments.create': {
		riskLevel: 'destructive',
		description:
			'Creates an admin role assignment for the designated user group. The request must assign both the role and the scope for the role assignment operation to succeed. Needs the PingOne permission `permissions:create:groupRoleAssignments`.',
	},
	'groups.roleAssignments.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the designated admin role from the designated user group. Needs the PingOne permission `permissions:delete:groupRoleAssignments`.',
	},
	'groups.roleAssignments.get': {
		riskLevel: 'read',
		description:
			'Returns one admin role assigment for the designated user group. Needs the PingOne permission `permissions:read:groupRoleAssignments`.',
	},
	'groups.roleAssignments.list': {
		riskLevel: 'read',
		description:
			'Returns the admin role assignment for the designated user group. Needs the PingOne permission `permissions:read:groupRoleAssignments`.',
	},
	'groups.update': {
		riskLevel: 'destructive',
		description:
			'Updates one group. Note: You cannot update `population.id` with this operation. This property is read-only after a group is created. For more information, refer to Creating groups. Needs the PingOne permission `dir:update:group`.',
	},
	'identityProviders.attributes.create': {
		riskLevel: 'write',
		description:
			'Adds a new identity provider attribute mapping resource for the specified identity provider. Needs the PingOne permission `identityProviders:create:identityProvider`. The reference documents these request shapes: Amazon; Apple; Facebook; GitHub; Google; LinkedIn OIDC; Microsoft; OpenID Connect; PayPal; SAML; X; Yahoo.',
	},
	'identityProviders.attributes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'To delete an identity provider attribute resource, you need to specify the environment ID, the identity provider resource ID, and the attribute ID in the request URL. This call deletes the identified identity provider attribute resource. For successful delete operations, a `204 NO CONTENT` message is returned by the request. Needs the PingOne permission `identityProviders:delete:identityProvider`.',
	},
	'identityProviders.attributes.get': {
		riskLevel: 'read',
		description:
			'To get data for a single identity provider attribute resource, this call returns data only for the identity provider attribute resource with the specified ID. Needs the PingOne permission `identityProviders:read:identityProvider`.',
	},
	'identityProviders.attributes.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all identity provider attribute resources for the specified identity provider resource. Needs the PingOne permission `identityProviders:read:identityProvider`.',
	},
	'identityProviders.attributes.update': {
		riskLevel: 'write',
		description:
			'To update a property value associated with a selected identity provider attribute resource, use this call to modify the specified attribute values. Needs the PingOne permission `identityProviders:update:identityProvider`.',
	},
	'identityProviders.create': {
		riskLevel: 'destructive',
		description:
			'Adds a new identity provider resource to the specified environment. Needs the PingOne permission `identityProviders:create:identityProvider`. The reference documents these request shapes: Amazon; Apple; Facebook; GitHub; Google; LinkedIn OIDC; Microsoft; OpenID Connect; PayPal; SAML URL metadata; SAML XML metadata; SAML; X; Yahoo.',
	},
	'identityProviders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'To delete an identity provider resource, you need to specify the environment ID and the identity provider resource ID in the request URL. This call deletes the identified identity provider resource. For successful delete operations, a `204 NO CONTENT` message is returned by the request. Needs the PingOne permission `identityProviders:delete:identityProvider`.',
	},
	'identityProviders.discover': {
		riskLevel: 'read',
		description:
			'The OpenID Connect identity provider discovery endpoint takes an OIDC well-known endpoint URL in the request body and returns identity provider metadata. This call uses the `application/vnd.pingidentity.openid-configuration.discover+json` custom media type as the content type in the request header. Needs the PingOne permission `identityProviders:create:identityProvider`.',
	},
	'identityProviders.get': {
		riskLevel: 'destructive',
		description:
			'To get data for a single identity provider resource, this call returns data only for the identity provider resource with the specified ID. Needs the PingOne permission `identityProviders:read:identityProvider`.',
	},
	'identityProviders.list': {
		riskLevel: 'destructive',
		description:
			'Returns a list of all identity provider resources for the specified environment resource. This operation allows SCIM filtering on the `name` and `id` properties with the `eq` (equal) and `co` (contains) operators. For example, the following filter returns the identity provider resources whose `name` attribute value contains the string "demo idp":',
	},
	'identityProviders.update': {
		riskLevel: 'destructive',
		description:
			"To update a property value associated with a selected identity provider resource, use this call to modify the specified attribute values. For example, you can change the `description` attribute value of the identity provider. If the client secret has been updated, you must also update the client secret in both the PingOne configuration for the OIDC external identity provider, and the external OpenID provider. Note: For trademarked identity providers such as Facebook, Google, and LinkedIn, updates to the `loginButtonIcon.id` and `loginButtonIcon.href` properties are ignored to preserve the identity provider's branding rules. Needs the PingOne permission `identityProviders:update:identityProvider`.",
	},
	'images.create': {
		riskLevel: 'write',
		description:
			'Associates the identified image file with the specified environment resource. Note: To complete this request, you must specify an image file to upload and edit the `Content-Disposition` header to match the file. Needs the PingOne permission `image:create:image`.',
	},
	'images.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the image specified by its ID in the request URL from the environment. PingOne answers 204 No Content when done. Needs the PingOne permission `image:delete:image`.',
	},
	'images.get': {
		riskLevel: 'read',
		description:
			'Returns the identified image file associated with the specified environment resource. Needs the PingOne permission `image:read:image`.',
	},
	'inboundTrafficPolicies.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new inbound traffic policy configuration in the specified environment. The request body includes the set of inbound traffic policy rules that configure access to the PingOne endpoint called by the matching request. You can define up to 10 inbound traffic policy configurations on the environment. Needs the PingOne permission `traffic:create:inboundTrafficPolicy`.',
	},
	'inboundTrafficPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'You can perform a `DELETE` operation on an inbound traffic policy resource to remove it from the environment. The sample shows this call to delete the inbound traffic policy from the specified environment. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `traffic:delete:inboundTrafficPolicy`.',
	},
	'inboundTrafficPolicies.get': {
		riskLevel: 'read',
		description:
			'Returns the inbound traffic policy configuration specified by its ID in the request URL. Needs the PingOne permission `traffic:read:inboundTrafficPolicy`.',
	},
	'inboundTrafficPolicies.list': {
		riskLevel: 'read',
		description:
			'Returns the list of inbound traffic policy configurations associated with the specified environment. Needs the PingOne permission `traffic:read:inboundTrafficPolicy`.',
	},
	'inboundTrafficPolicies.update': {
		riskLevel: 'destructive',
		description:
			'Updates the attribute values for a inbound traffic policy configuration specified by its ID in the request URL. Needs the PingOne permission `traffic:update:inboundTrafficPolicy`.',
	},
	'integrations.get': {
		riskLevel: 'read',
		description:
			'Retrieves the integration metadata for the integration with the provided *{integrationID}*. Needs the PingOne permission `integrations:read:integration`.',
	},
	'integrations.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of integration metadata for the environment identified by *{envID}*. You can apply query parameters to create a more targeted list of results. For example, include the `filter` flag to filter the results that PingOne includes in the response for this endpoint. So, `?expand=versions&filter=(pingProductNames eq "PINGFEDERATE" and version.releasedOn ge "2020-05-20")` will respond with a list that includes version information (expand=versions) for integrations that support PingFederate and that were released on or after May 5, 2020. Needs the PingOne permission `integrations:read:integration`.',
	},
	'integrations.versions.get': {
		riskLevel: 'read',
		description:
			'Retrieves the metadata for the integration version identified by *{integrationID}* and *{integrationVersionID}*. Needs the PingOne permission `integrations:read:integration`.',
	},
	'integrations.versions.getAsset': {
		riskLevel: 'read',
		description:
			'Downloads the integration asset specified by *{integrationID}* and *{integrationVersionID}*. To complete the download, the endpoint will redirect to a time-limited presigned URL with response code "307 Temporary Redirect". Response headers will include: | Key | Value | | Content-Type | `application/zip` or `application/x-zip-compressed` | | Content-Disposition | attachment;filename={version.name}-{version.number}.zip | | x-amz-meta-etag | sha256 hash you can use as integrity check | Note: The maximum download size is 50 MB. Needs the PingOne permission `integrations:read:integration`.',
	},
	'integrations.versions.getAttribute': {
		riskLevel: 'read',
		description:
			'Retrieves the specified attribute assigned to the integration version identified by `integrationID` and `integrationVersionID`. Needs the PingOne permission `integrations:read:integration`.',
	},
	'integrations.versions.list': {
		riskLevel: 'read',
		description:
			'Retrieves the metadata for the versions of the integration identified by *{integrationID}*. Needs the PingOne permission `integrations:read:integration`.',
	},
	'integrations.versions.listAttributes': {
		riskLevel: 'read',
		description:
			'Retrieves the attributes assigned to the integration version identified by `integrationID` and `integrationVersionID`. Needs the PingOne permission `integrations:read:integration`.',
	},
	'keyRotationPolicies.create': {
		riskLevel: 'write',
		description:
			'Creates a new key rotation policy in the specified environment. Needs the PingOne permission `certmgt:create:krp`.',
	},
	'keyRotationPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes the specified key rotation policy in the environment. You cannot delete the default KRP for an environment. A DELETE operation won't succeed if the environment has only one KRP. Note: The key rotation policy must not be associated with any applications. If the key rotation policy is used by an application, it cannot be deleted. When successful, the `DELETE` request returns a `202 Accepted` message with the key rotation policy ID in the response body. Needs the PingOne permission `certmgt:delete:krp`.",
	},
	'keyRotationPolicies.get': {
		riskLevel: 'read',
		description:
			'Retrieves one PingOne key rotation policy (KRP) by its ID: its name, the `dn`, `algorithm`, `keyLength` and `signatureAlgorithm` applied to the keys it generates, the `rotationPeriod` and `validityPeriod` in days, the `kid` of its CURRENT and NEXT keys, and when it last rotated. A KRP rotates the signing keys of OIDC applications on a schedule; keyRotationPolicies.getJwks returns the public keys.',
	},
	'keyRotationPolicies.getJwks': {
		riskLevel: 'read',
		description:
			'Fetches the public keys of all KRP keys attached to a KRP in JWKS format. For more information, refer to RFC 7517. The following parameters are shown for each key: `kty` The is the key type, which identifies the cryptographic algorithm family used with the key. Options are `RSA`. The `kty` parameter of enclosing `JWK` values will be consistent with the `algorithm` parameter of the `KrpKey`.; `e` This is the RSA public exponent parameter, which is used in the RSA Key blinding operation.; `kid` This is the key ID parameter, which is used to match a corresponding `kid` key value in the JWT token to validate the requestor and grant access to the specified API endpoint. The `kid` parameter of enclosing `JWK` values will refer to the UUID assigned to `KrpKeys` at creation time.',
	},
	'keyRotationPolicies.list': {
		riskLevel: 'read',
		description:
			'Returns all KRPs for the specified environment. This endpoint supports the `filter` pagination query parameter. Needs the PingOne permission `certmgt:read:krp`.',
	},
	'keyRotationPolicies.update': {
		riskLevel: 'destructive',
		description:
			'Updates the specified KRP for an environment. Needs the PingOne permission `certmgt:update:krp`.',
	},
	'keys.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new environment key resource for the specified environment. For the `subjectDN` attribute, a valid DN must contain `commonName`, `organization`, `organizationUnit`, `city`, `state`, and `country` (CN=commonName, O=organization, OU=organizationUnit, C=country, ST=state, L=city). Instead of posting the key attributes in the request body, this operation also supports the `application/x-pkcs12-certificates` media type to upload a `pkcs12` file. Needs the PingOne permission `certmgt:create:key`. The reference documents these request shapes: with PKCS12 file.',
	},
	'keys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'You can perform a `DELETE` operation on a key resource to remove it from the environment. However, the key must not be associated with any applications. If the key is used by an application, it cannot be deleted. To delete a key resource, use this call and specify the ID of the key to delete in the request URL. When successful, the `DELETE` request returns a `202 Accepted` message with the key in the response body. Needs the PingOne permission `certmgt:delete:key`.',
	},
	'keys.exportCsr': {
		riskLevel: 'read',
		description:
			'To export a certificate signing request (CSR) for a specific key, this call returns the CSR associated with the key resource ID specified in the request URL. Needs the PingOne permission `certmgt:read:certificate`.',
	},
	'keys.exportJwks': {
		riskLevel: 'read',
		description:
			'To get a JSON web key set (JWKS) from a specific encryption-decryption key pair, this call returns a JSON file. This operation requires an `Accept` header in the request that specifies `application/jwk-set+json`. The sample shows the JSON response, which includes the following `keys` property claims: `kty`: The key type.; `kid`: The key ID, a value that identifies the ID of the corresponding encryption-decryption key pair.; `n`: The modulus value for the RSA public key.; `e`: The RSA public exponent. Needs the PingOne permission `certmgt:read:certificate`.',
	},
	'keys.exportPem': {
		riskLevel: 'read',
		description:
			'To export a certificate from a specified key pair, this call downloads a certificate file in the specified file format. This operation requires an `Accept` header in the request that specifies `application/x-x509-ca-cert`. The sample shows an export operation to download a certificate in X509 PEM format. The exported certificate file has a .crt file extension. Needs the PingOne permission `certmgt:read:key`.',
	},
	'keys.exportPkcs7': {
		riskLevel: 'read',
		description:
			'To export a certificate from a specified key pair, this call downloads a certificate file in the specified file format. This operation requires an `Accept` header in the request that specifies `application/x-pkcs7-certificates`. The sample shows an export operation to download a certificate in PKCS7 DER format. The downloaded certificate file has a .p7b file extension. Needs the PingOne permission `certmgt:read:key`.',
	},
	'keys.get': {
		riskLevel: 'read',
		description:
			'Returns data for the specified key. Needs the PingOne permission `certmgt:read:key`.',
	},
	'keys.importCsrResponse': {
		riskLevel: 'destructive',
		description:
			'Imports a Certificate Authority (CA) response to a CSR. Needs the PingOne permission `certmgt:create:certificate`.',
	},
	'keys.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all key resources for the specified environment. The sample returns the complete list of key resources associated with the environment ID specified in the request URL. This operation allows SCIM filtering on the `algorithm` and `status` properties with the `eq` operator. The following sample returns the list of valid key resources associated with the environment ID specified in the request URL:',
	},
	'keys.listApplications': {
		riskLevel: 'read',
		description:
			'Returns the list of applications associated with the specified key. Needs the PingOne permission `certmgt:read:key`.',
	},
	'keys.listIdentityProviders': {
		riskLevel: 'read',
		description:
			'Returns the list of SAML identity providers associated with the specified key. To associate a key with a SAML identity provider, specify the key ID in the `spSigning.key.id` property when creating or updating the identity provider. Refer to Create identity provider (SAML) and Update identity provider. Needs the PingOne permission `certmgt:read:key`.',
	},
	'keys.listSubscriptions': {
		riskLevel: 'read',
		description:
			'Returns the list of subscriptions associated with the specified key. To associate a key with a subscription, specify the key ID in the `tlsClientAuthKeyPair.id` property when creating or updating a subscription. Refer to Create subscriptions and Update subscription. Needs the PingOne permission `certmgt:read:key`.',
	},
	'keys.update': {
		riskLevel: 'destructive',
		description:
			"Updates a property or properties for the current key. You'll get an error if you attempt to update a key having a `status` of EXPIRED. Needs the PingOne permission `certmgt:update:key`.",
	},
	'languages.create': {
		riskLevel: 'write',
		description:
			'Creates a new language resource associated with the environment specified by its ID in the request URL. In the request body, the `locale` property is required. The value must be one of the ISO standard language codes. For more information, refer to ISO Language Code Table. Needs the PingOne permission `langmgt:create:language`.',
	},
	'languages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'You can perform a `DELETE` operation on the language resource to remove it from the environment. The sample shows this call to delete the language from the specified environment. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `langmgt:delete:language`.',
	},
	'languages.get': {
		riskLevel: 'read',
		description:
			'Returns information about the language resource specified by its ID in the request URL. Needs the PingOne permission `langmgt:read:language`.',
	},
	'languages.list': {
		riskLevel: 'read',
		description:
			'Returns the list of languages associated with this environment resource. Needs the PingOne permission `langmgt:read:language`.',
	},
	'languages.status.create': {
		riskLevel: 'write',
		description:
			'Creates a new language localization status resource associated with the language specified by its ID in the request URL. Needs the PingOne permission `langmgt:create:language`.',
	},
	'languages.status.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the localization status for the language resource specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `langmgt:delete:language`.',
	},
	'languages.status.get': {
		riskLevel: 'read',
		description:
			'Returns the localization status for the language resource specified by its ID in the request URL. Needs the PingOne permission `langmgt:read:language`.',
	},
	'languages.status.list': {
		riskLevel: 'read',
		description:
			'Returns the status for all localized services for the language resource specified by its ID in the request URL. Needs the PingOne permission `langmgt:read:language`.',
	},
	'languages.status.update': {
		riskLevel: 'write',
		description:
			'Updates the localization status for the language resource specified by its ID in the request URL. Needs the PingOne permission `langmgt:create:language`.',
	},
	'languages.update': {
		riskLevel: 'write',
		description:
			'Updates a language resource. Needs the PingOne permission `langmgt:update:language`.',
	},
	'logoutSettings.get': {
		riskLevel: 'read',
		description:
			'Retrieves the configuration for single logout (SLO) participants for a session. Needs the PingOne permission `applications:read:application`.',
	},
	'logoutSettings.update': {
		riskLevel: 'write',
		description:
			'Updates the configuration for single logout (SLO) participants for a session. Needs the PingOne permission `applications:update:application`.',
	},
	'metrics.getDavinciCounts': {
		riskLevel: 'read',
		description:
			'Returns DaVinci flow node data for the specified environment. Needs the PingOne permission `visualization:read:davinciMetrics`. The reference documents these request shapes: Read DaVinci connector execution counts; Read DaVinci flow execution counts; Read DaVinci flow node metrics.',
	},
	'mfaSettings.get': {
		riskLevel: 'read',
		description:
			'The operation this call returns the MFA settings for an environment, including the maximum allowed devices per user. Needs the PingOne permission `mfa:read:mfaSettings`.',
	},
	'mfaSettings.reset': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'The operation this call resets the MFA settings for an environment, including the maximum allowed devices per user. Needs the PingOne permission `mfa:delete:mfaSettings`.',
	},
	'mfaSettings.update': {
		riskLevel: 'destructive',
		description:
			'The operation this call updates the MFA settings for an environment. In this example, the following MFA settings are updated: Number of failures before lockout; Lockout duration; Maximum number of devices allowed per user; The pairing key format to use; Enabling of phone extensions; Enabling of MFA by default for new users Needs the PingOne permission `mfa:update:mfaSettings`.',
	},
	'notifications.testPush': {
		riskLevel: 'destructive',
		description:
			'This example uses the `notifications` endpoint with the query parameter `sync=true` to test push notifications for a mobile application. If the push was successfully received, the `status` field in the response will be `SENT`. If there was a problem, a standard error response will be returned, containing details of the cause. You must set `data.type` to `DRY` for the test to work correctly. Needs the PingOne permission `notifications:create:notification`.',
	},
	'notificationsPolicies.create': {
		riskLevel: 'destructive',
		description:
			'When you use this call and specify USER as the `type` along with the `total` field, a policy is created to limit the total number of notifications that can be sent to each user each day. Needs the PingOne permission `notifications:create:notificationsPolicy`. The reference documents these request shapes: Create notification policy / environment; Create notification policy / environment (using custom providers); Create notification policy / user; - claimed, unclaimed (instead of total).',
	},
	'notificationsPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified notification policy. The policy is specified with its ID. Needs the PingOne permission `notifications:delete:notificationsPolicy`.',
	},
	'notificationsPolicies.get': {
		riskLevel: 'read',
		description:
			'Retrieves the details of a single notification policy. The policy is specified with its ID. Needs the PingOne permission `notifications:read:notificationsPolicy`.',
	},
	'notificationsPolicies.list': {
		riskLevel: 'read',
		description:
			'Retrieves the details of all of the notification policies that have been defined for the environment. Needs the PingOne permission `notifications:read:notificationsPolicy`.',
	},
	'notificationsPolicies.update': {
		riskLevel: 'destructive',
		description:
			'Updates the specified notification policy. The policy is specified with its ID. You can modify any of the fields that are specified when creating a notification policy, including the name of the policy. Needs the PingOne permission `notifications:update:notificationsPolicy`. The reference documents these request shapes: with custom provider preference.',
	},
	'notificationsSettings.get': {
		riskLevel: 'read',
		description:
			'Returns the notifications settings resource for a specified environment. Needs the PingOne permission `notifications:read:notificationsSettings`.',
	},
	'notificationsSettings.reset': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Resets the notifications settings for the specified environment to its default. A successful DELETE reset operation returns an HTTP 200 OK status, and the notifications resource reset with its default settings. Needs the PingOne permission `notifications:delete:notificationsSettings`.',
	},
	'notificationsSettings.update': {
		riskLevel: 'destructive',
		description:
			'Updates the notifications settings for the specified environment. If an administrator sets a trusted email domain and trusted email address, then the `from` attribute must be configured to have email notifications sent using the trusted email address. Configuration of the `replyTo` attribute is optional. This sample shows how to update the `from.address` and `replyTo.address` attribute values to designate trusted email addresses. Note: If you omit the `from` and `replyTo` attributes from the `PUT` request body, the trusted email address values are removed and the `from` attribute value is reset to the PingOne default `noreply@pingidentity.com`. Needs the PingOne permission `notifications:update:notificationsSettings`.',
	},
	'oathJobs.createTokens': {
		riskLevel: 'destructive',
		description:
			'Submits a job to create multiple tokens. The same endpoint can be used to submit a job to revoke multiple tokens. The body contains an array called `tokens` with each object in the array containing the same fields you would use to create a single token. This example creates both HOTP and TOTP tokens. Note that the `hashAlgorithm` parameter is included only for the TOTP tokens because currently only \\`HmacSHA1\\`is supported for HOTP tokens. To check on the status of a submitted job, provide the returned job ID in the URL: `{apiPathTest}/environments/{envID}/oathJobs/{oathTokenCreationJobID}` Needs the PingOne permission `mfa:create:oathToken`.',
	},
	'oathJobs.get': {
		riskLevel: 'read',
		description:
			'Checks the status of an OATH token revoke job by including the job ID in the URL: `{apiPathTest}/environments/{envID}/oathJobs/{oathTokenCreationJobID}`. Needs the PingOne permission `mfa:read:oathJob`. The reference documents these request shapes: Check status of OATH token creation job; Check status of OATH token revoke job.',
	},
	'oathJobs.revokeTokens': {
		riskLevel: 'destructive',
		description:
			'Submits a job to revoke multiple tokens. The body contains an array called `tokenIds`, consisting of the IDs of the tokens that you want to revoke. The ID to use is the value that was returned in the `id` field of the response when the OATH token was created. To check on the status of a submitted job, provide the returned job ID in the URL: `{apiPathTest}/environments/{envID}/oathJobs/{oathTokenRevokeJobID}` Needs the PingOne permission `mfa:delete:oathToken`.',
	},
	'oathTokens.create': {
		riskLevel: 'destructive',
		description:
			'Creates a single TOTP token in the environment. Needs the PingOne permission `mfa:create:oathToken`. The reference documents these request shapes: HOTP; TOTP.',
	},
	'oathTokens.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revokes a single OATH token by including the OATH token ID in the URL: `{apiPathTest}/environments/{envID}/oathTokens/{oathTokenID}`. The ID to include in the URL is the value that was returned in the `id` field of the response when the OATH token was created. Note that the token will be revoked even if it is currently paired with a user. In such cases, unpairing is carried out automatically. Needs the PingOne permission `mfa:delete:oathToken`.',
	},
	'oathTokens.get': {
		riskLevel: 'read',
		description:
			'Retrieves the details of a single OATH token by including the OATH token ID in the URL: `{apiPathTest}/environments/{envID}/oathTokens/{oathTokenID}`. The ID to include in the URL is the value that was returned in the `id` field of the response when the OATH token was created. The response includes the basic information for the OATH token such as serial number and OTP length as well as TOTP-specific and HOTP-specific information such as time step and counter. Needs the PingOne permission `mfa:read:oathToken`.',
	},
	'oathTokens.list': {
		riskLevel: 'read',
		description:
			'Retrieves the details of all the oath tokens added to the environment. Needs the PingOne permission `mfa:read:oathToken`. The reference documents these request shapes: Retrieve OATH token by serial number; Retrieve all OATH tokens.',
	},
	'oathTokens.resync': {
		riskLevel: 'write',
		description:
			'Resyncs an OATH token by including the OATH token ID in the URL: `{apiPathTest}/environments/{envID}/oathTokens/{oathTokenID}`. The ID to include in the URL is the value that was returned in the `id` field of the response when the OATH token was created. You can resync a token by providing two OTPs in the body of the request, or by sending two requests, each containing a single OTP. In both cases, the OTPs you provide must be consecutive (in terms of counters for HOTP, and in terms of time steps for TOTP). The Content-Type header must be set to `application/vnd.pingidentity.device.resync+json`. Needs the PingOne permission `mfa:update:oathToken`.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description:
			'Returns data only for the organization resource identified by its ID in the request URL. Needs the PingOne permission `orgmgt:read:organization`.',
	},
	'organizations.getCapabilities': {
		riskLevel: 'read',
		description:
			"Use the `GET /organizations/{orgID}/capabilities` operation to return the organization's current capabilities. Needs the PingOne permission `orgmgt:read:environment`.",
	},
	'organizations.licenses.get': {
		riskLevel: 'read',
		description:
			'Views a license associated with the specified organization. The following sample shows the operation to get information about a single license. The license ID is specified in the request URL. Needs the PingOne permission `licensing:read:license`.',
	},
	'organizations.licenses.getActiveIdentityCounts': {
		riskLevel: 'read',
		description:
			'The `GET /organizations/{orgID}/licenses/{licenseID}/metrics/activeIdentityCounts` operation returns the number of active users per license for a specified time period. The time period and grouping of results is derived from two query parameters: `aggregatedBy` and `limit`. All results start on the first day of the license period. Note: Currently, the active identity count does not return product-specific counts (such as, for PingOne SSO, MFA, or Protect), nor does it count active users when DaVinci is used. The `aggregatedBy` query parameter is required. If `aggregatedBy` = `licenseYear`, the request returns the number of active users grouped by year. If `aggregatedBy` = `calendarMonth`, the request returns the number of active users grouped by month. The number of groupings returned is determined by the `limit` query parameter.',
	},
	'organizations.licenses.getName': {
		riskLevel: 'read',
		description:
			'Retrieves the `name` property value for a license associated with the specified organization. Needs the PingOne permission `licensing:read:license`.',
	},
	'organizations.licenses.list': {
		riskLevel: 'read',
		description:
			'Returns the list of licenses associated with the specified organization. An organization can have several licenses, including multiple active licenses (an environment can have one license only). For organizations with more than one license, you can use a filter to limit the list of licenses returned. You can also use the filtering expression `filter=status eq "active"` to return licenses that have a `status` value of `ACTIVE`. Needs the PingOne permission `licensing:read:license`.',
	},
	'organizations.licenses.updateName': {
		riskLevel: 'write',
		description:
			'Updates the `name` property value for a license associated with the specified organization. The `name` property provides a custom name for the license to describe its use within the organization. Needs the PingOne permission `licensing:update:mutableProperties`.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description:
			'Returns all organizations defined for the current account. Needs the PingOne permission `orgmgt:read:organization`.',
	},
	'passwordPolicies.create': {
		riskLevel: 'destructive',
		description:
			'You can create a password policy for the specified environment. This call creates a password policy. The request body specifies values for the properties associated with the password policy. Needs the PingOne permission `dir:create:passwordPolicy`.',
	},
	'passwordPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'You can delete a password policy for the specified environment. This call deletes the password policy specified by the password policy ID in the request URL. Note: You cannot delete the default password policy. If the password policy to delete is the default, you must first make another password policy the default using Update password policy. Needs the PingOne permission `dir:delete:passwordPolicy`.',
	},
	'passwordPolicies.get': {
		riskLevel: 'read',
		description:
			'Returns information for a single password policy specified by the `policyId` attribute in the request URL. Needs the PingOne permission `dir:read:passwordPolicy`.',
	},
	'passwordPolicies.list': {
		riskLevel: 'read',
		description:
			'Returns all password policies for the selected environment. Needs the PingOne permission `dir:read:passwordPolicy`.',
	},
	'passwordPolicies.update': {
		riskLevel: 'destructive',
		description:
			'You can update the password policy for the specified environment by changing the values of its properties. This call updates the password policy specified by the password policy ID in the request URL. The request body specifies values for the properties associated with the password policy. Needs the PingOne permission `dir:update:passwordPolicy`.',
	},
	'phoneDeliverySettings.create': {
		riskLevel: 'destructive',
		description:
			'Defines a custom provider for SMS and voice notifications. Needs the PingOne permission `notifications:update:notificationsSettings`. The reference documents these request shapes: Syniverse channels; Syniverse; Twilio messaging service; Twilio verify; Twilio; custom; custom, OAUTH2 JWT; custom, OAUTH2 credentials; custom, custom header.',
	},
	'phoneDeliverySettings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified phone delivery settings in the specified environment. A successful DELETE operation returns an HTTP 204 OK status. Needs the PingOne permission `notifications:delete:notificationsSettings`.',
	},
	'phoneDeliverySettings.get': {
		riskLevel: 'read',
		description:
			'Returns data only for the phone delivery settings resource specified in the request URL. Needs the PingOne permission `notifications:read:notificationsSettings`. The reference documents these request shapes: include verify templates.',
	},
	'phoneDeliverySettings.list': {
		riskLevel: 'read',
		description:
			"Returns all phone delivery settings for a specified environment. You can include the `expand` query parameter set to `twilioverifytemplates` if you want the response to also include the relevant information for all of the Twilio Verify templates associated with your Twilio account. You'll need this information when creating SMS/Voice notification content that uses a Verify template. Refer to the Create SMS content (including Twilio verify template) example. Needs the PingOne permission `notifications:read:notificationsSettings`.",
	},
	'phoneDeliverySettings.update': {
		riskLevel: 'destructive',
		description:
			'Updates the specified phone delivery settings in a specified environment. Note the value of `CUSTOM_PROVIDER` assigned to `provider` in the request body. Needs the PingOne permission `notifications:update:notificationsSettings`. The reference documents these request shapes: Twilio; select Syniverse channels; select Twilio messaging service.',
	},
	'populations.create': {
		riskLevel: 'write',
		description:
			"Creates a new population resource in the specified environment. In the request body, the population `name` is a required property. The `description` property is optional. An optional `default` property can be used to assign the population as the default for the environment. When new users are created in an environment, they are assigned to the environment's default population, unless otherwise specified. When `default` is set to `true`, all other populations within the environment are set to `false`. Populations, by default, use the default password policy and default theme for the environment. However, you've the option to: Assign a password policy specific to this population with the `passwordPolicy.id` property in the request body.",
	},
	'populations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'You can perform a `DELETE` operation on the population resource to remove it from the environment. A population can only be deleted if it does not have any associated users and it is not the default population. You can verify that the population resource is empty and not set as the default environment by calling this call to view the `userCount` and `default` values. The sample shows the `DELETE /environments/{envID}/populations/{populationID}` operation to delete the empty population from the specified environment. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `dir:delete:population`.',
	},
	'populations.get': {
		riskLevel: 'read',
		description:
			'Views a population in the specified environment. The example shows the operation to get information about a single population. The population ID is specified in the request URL. Needs the PingOne permission `dir:read:population`.',
	},
	'populations.getDefaultIdentityProvider': {
		riskLevel: 'read',
		description:
			'Returns the default identity provider for the specified population in the environment. Needs the PingOne permission `dir:read:population`.',
	},
	'populations.list': {
		riskLevel: 'read',
		description:
			'Returns the complete list of population resources associated with the specified environment. The returned data includes the `id`, which is the population ID required for many user-related API calls. It also shows the `userCount` attribute, which identifies the number of users associated with the population. You can extend the request by: Adding a paging value to limit the number of resources displayed per page. For example: `GET /environments/{envID}/populations?limit=100`.; Adding a SCIM filter for a population ID or population name to display only those resources associated with the specified population. Only the `id` and `name` parameters are supported. For example: `GET /environments/{envID}/populations?filter=id eq "60971d3b-cc5a-4601-9c44-2be541f91bf1"` or `GET /environments/{envID}/populations?filter=name sw "dev"`.; Adding both of the above.',
	},
	'populations.update': {
		riskLevel: 'destructive',
		description:
			"To update a population resource, you must know the environment ID and the ID of the population to modify. Use this call to update the attribute values for a population in the specified environment. An optional `default` property can be used to assign the population as the default for the environment. When new users are created, they are assigned to the environment's default population, unless otherwise specified. When `default` is set to `true`, all other populations within the environment are set to `false`. Populations, by default, use the default password policy and default theme for the environment. However, you've the option to: Assign a password policy specific to this population with the `passwordPolicy.id` property in the request body.",
	},
	'populations.updateDefaultIdentityProvider': {
		riskLevel: 'destructive',
		description:
			'Updates the default identity provider for a population in the specified environment. To specify PingOne as the default identity provider, assign `id` to null, or specify the empty set ("{ }"). Needs the PingOne permission `dir:update:population`.',
	},
	'presentationSessions.create': {
		riskLevel: 'destructive',
		description:
			'Initiates verification of a user credential using the native protocol of the PingOne Credentials service. Needs the PingOne permission `credentialsVerification:create:presentationSession`. The reference documents these request shapes: OPENID4VP; native - push notification; native.',
	},
	'presentationSessions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a credential verification session from the specified environment with this call. Needs the PingOne permission `credentialsVerification:delete:presentationSession`.',
	},
	'presentationSessions.get': {
		riskLevel: 'read',
		description:
			'Returns the status of the specified verification of a credential. Needs the PingOne permission `credentialsVerification:read:presentationSession`.',
	},
	'presentationSessions.getCredentialData': {
		riskLevel: 'read',
		description:
			'Returns the credential data of the credential from the specified verification of a credential. Note: If a credential has not yet been shared, when `status` is `INITIAL` or `WAITING`, then `credentialData.data` returns as an empty array. Needs the PingOne permission `credentialsVerification:read:presentationSession`.',
	},
	'presentationSessions.getSessionData': {
		riskLevel: 'read',
		description:
			'Returns the session data of the credential from the specified verification of a credential. Note: If a credential has not yet been shared, when `status` is `INITIAL` or `WAITING`, then `sessionData.data` returns as an empty array. Needs the PingOne permission `credentialsVerification:read:presentationSession`.',
	},
	'promotionConfiguration.get': {
		riskLevel: 'read',
		description:
			"Use GET `{apiPath}/v1/environments/{envID}/promotionConfiguration` to return the default target environment you've set for promotions. Before calling this request, you need to have used PUT `{apiPath}/v1/environments/{envID}/promotionConfiguration` to set the target environment. Returns 204 No Content when no configuration is set for the environment. Needs the PingOne permission `promotion:read:promotionConfiguration`.",
	},
	'promotionConfiguration.update': {
		riskLevel: 'write',
		description:
			'Sets the default target environment to be used for promotions. Needs the PingOne permission `promotion:update:promotionConfiguration`.',
	},
	'promotionMappings.get': {
		riskLevel: 'read',
		description:
			'Use the GET `{apiPath}/v1/environments/{envID}/promotionMappings/{targetEnvID}` request to return the mappings to the target environment used for the source environment by the Promotion service. Because promotion mappings can be automatically generated, this gives you a method to always know what resources have been mapped to the target environment. Refer to Create promotion for how mappings can be automatically generated. For any subsequent promotions, the Promotions service uses these mappings to identify the correct target resource to update. This is so even if information or settings for the source resource have been updated. Returns 404 NOT_FOUND when no mappings exist for the source and target pair. Needs the PingOne permission `promotion:read:promotion`.',
	},
	'promotionVariableDeclarations.create': {
		riskLevel: 'write',
		description:
			'Use the POST `{apiPath}/v1/environments/{envID}/promotionVariableDeclarations` request to declare (assign a value to) a promotion variable for use in the specified environment. You must first have defined the promotion variable using the Create variable definition request. Note: When creating or updating promotion variable declarations, if the bound resource attribute is classified as sensitive (such as for client secrets or passwords), the associated variable definition in the target environment must also be marked as sensitive (the `isSensitive` attribute set to `true`). If it is not, the request fails with a validation error. Needs the PingOne permission `promotion:create:promotionVariable`.',
	},
	'promotionVariableDeclarations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use the DELETE `{apiPath}/v1/environments/{envID}/promotionVariableDeclarations/{configResourceID}` request to delete all promotion variables in the environment for the specified configuration resource. A 204 response indicates a successful deletion. Needs the PingOne permission `promotion:delete:promotionVariable`.',
	},
	'promotionVariableDeclarations.get': {
		riskLevel: 'read',
		description:
			'Use the GET `{apiPath}/v1/environments/{envID}/promotionVariableDeclarations/{configResourceID}` request to return the promotion variables declared for the specified configuration resource in the environment. Needs the PingOne permission `promotion:read:promotionVariable`.',
	},
	'promotionVariableDeclarations.list': {
		riskLevel: 'read',
		description:
			'Use the GET `{apiPath}/v1/environments/{envID}/promotionVariableDeclarations` request to return a collection (an object) containing all promotion variables declared for the specified configuration resource in the environment. Needs the PingOne permission `promotion:read:promotionVariable`.',
	},
	'promotionVariableDeclarations.replace': {
		riskLevel: 'write',
		description:
			'Use the PUT `{apiPath}/v1/environments/{envID}/promotionVariableDeclarations/{configResourceID}` request to update a promotion declaration in the specified environment. Note: When creating or updating promotion variable declarations, if the bound resource attribute is classified as sensitive (such as for client secrets or passwords), the associated variable definition in the target environment must also be marked as sensitive (the `isSensitive` attribute set to `true`). If it is not, the request fails with a validation error. Needs the PingOne permission `promotion:update:promotionVariable`.',
	},
	'promotionVariableDeclarations.update': {
		riskLevel: 'write',
		description:
			'Use the PATCH `{apiPath}/v1/environments/{envID}/promotionVariableDeclarations/{configResourceID}` request to update a promotion declaration in the specified environment using the PATCH method. Note: When creating or updating promotion variable declarations, if the bound resource attribute is classified as sensitive (such as for client secrets or passwords), the associated variable definition in the target environment must also be marked as sensitive (the `isSensitive` attribute set to `true`). If it is not, the request fails with a validation error. Needs the PingOne permission `promotion:update:promotionVariable`.',
	},
	'promotionVariableDefinitions.create': {
		riskLevel: 'write',
		description:
			"Use the POST `{apiPath}/v1/environments/{envID}/promotionVariableDefinitions` request to define a promotion variable to be used in the specified environment. At this point, the promotion variable isn't associated with a configuration resource property. The next step is to use the Create variable declaration request to associate the promotion variable you've defined with a configuration resource property. Needs the PingOne permission `promotion:create:promotionVariable`.",
	},
	'promotionVariableDefinitions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use the DELETE `{apiPath}/v1/environments/{envID}/promotionVariableDefinitions/{definitionName}` request to delete the specified promotion variable definition. A 204 response indicates a successful deletion. Needs the PingOne permission `promotion:delete:promotionVariable`.',
	},
	'promotionVariableDefinitions.get': {
		riskLevel: 'read',
		description:
			"Use the GET `{apiPath}/v1/environments/{envID}/promotionVariableDefinitions{definitionName}` request to return the specified promotion variable defined for the environment. Any variable attributes having `isSensitive` set to `true` are masked in the response, and aren't available to any caller, including administrators. Refer to Variable definitions data model. Needs the PingOne permission `promotion:read:promotionVariable`.",
	},
	'promotionVariableDefinitions.list': {
		riskLevel: 'read',
		description:
			"Use the GET `{apiPath}/v1/environments/{envID}/promotionVariableDefinitions` request to return all promotion variables defined for the specified environment. Any variable attributes having `isSensitive` set to `true` are masked in the response, and aren't available to any caller, including administrators. Refer to Variable definitions data model. Needs the PingOne permission `promotion:read:promotionVariable`.",
	},
	'promotionVariableDefinitions.update': {
		riskLevel: 'write',
		description:
			'Use the PUT `{apiPath}/v1/environments/{envID}/promotionVariableDefinitions{definitionName}` request to update a promotion variable definition in the environment. Needs the PingOne permission `promotion:update:promotionVariable`.',
	},
	'promotionVariables.listResources': {
		riskLevel: 'read',
		description:
			'Use the GET `{apiPath}/v1/environments/{envID}/variableResources` request to return the resources in the environment that can have promotion variables created for them. Refer to Variable resources for the list of supported resources for use as promotion variables. Needs the PingOne permission `promotion:read:snapshot`.',
	},
	'promotions.create': {
		riskLevel: 'write',
		description:
			"Use POST `{apiPath}/v1/environments/{envID}/promotions` to create a promotion for the specified configuration resource or resources in the source and target environments. You need to have the Promotion Admin role for both the source and target environments. When you create a promotion, you've the option to specify a snapshot of the configuration resource or resources for the source or target environments, or allow the Configuration Management service to automatically generate snapshots for both. You've also the option to specify a mapping between the source and target configuration resource or resources. If you don't specify a mapping, the source and target environment snapshots are compared, and a mapping between the source and target configuration resources is automatically calculated.",
	},
	'promotions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use the DELETE `{apiPath}/v1/environments/{envID}/promotions/{promotionID}` request to delete the specified promotion. A 204 response indicates a successful deletion. Only promotions having a `status` of NEW or READY can be deleted. Promotions having PREPARING, IN_PROGRESS, VALIDATION_FAILED, COMPLETED, ERROR and ROLLED_BACK `status` values will return 400. Needs the PingOne permission `promotion:delete:promotion`.',
	},
	'promotions.get': {
		riskLevel: 'read',
		description:
			'Use the GET `{apiPath}/v1/environments/{envID}/promotions/{promotionID}` request to return the details for the specified promotion. Included in the response is the automatically generated promotion plan for the promotion. The promotion plan returned is a collection of promotion operations, though without the payload for each operation. The promotion plan either remains to be executed, or has already been executed if the promotion is completed. Refer to Read promotion steps to get the promotion plan operations including the payload for each operation. Needs the PingOne permission `promotion:read:promotion`.',
	},
	'promotions.getStatus': {
		riskLevel: 'read',
		description:
			'Use the GET `{apiPath}/v1/environments/{envID}/promotions/{promotionID}/status` request to return the status information for the specified promotion. The status value can be: `NEW`, `PREPARING`, `ADDITIONAL_SNAPSHOTS_REQUESTED`, `READY`, `IN_PROGRESS`, `VALIDATION_FAILED`, `COMPLETED`, `ERROR`, `ROLLED_BACK`, `ROLLBACK_NEW`, `ROLLBACK_PREPARING`. Needs the PingOne permission `promotion:read:promotion`.',
	},
	'promotions.list': {
		riskLevel: 'read',
		description:
			'Use the GET `{apiPath}/v1/environments/{envID}/promotions` request to return the details for all promotions. Needs the PingOne permission `promotion:read:promotion`.',
	},
	'promotions.listSteps': {
		riskLevel: 'read',
		description:
			'Use the GET `{apiPath}/v1/environments/{envID}/promotions/{promotionID}/promotionSteps` request to return the operations used for a promotion plan, including the payload for each operation. Refer to Read one promotion to get information about the promotion. The process of promoting a resource or resources from a source environment to a target environment involves calling PingOne APIs to perform the operations in the target environment. These are the promotion steps returned. Pagination is supported for response using the query parameters. Needs the PingOne permission `promotion:read:promotion`.',
	},
	'promotions.rollBack': {
		riskLevel: 'destructive',
		description:
			'Use `POST /environments/{environmentID}/promotions/{promotionID}` with the Content-Type set to `application/vnd.pingidentity.promotion.rollback+json`. This creates a rollback of all promoted resources. Once executed, the promotion status is updated to `ROLLED_BACK`. A rollback operation creates a new promotion that reverts the changes of the original promotion. When the new promotion for the rollback is executed, its status is updated to `COMPLETED`, and the status of the original promotion is updated to `ROLLED_BACK`. The promotion for the rollback contains the resources that were rolled back, and the details of the rollback operation. You can use Read one promotion or Read all promotions to view the promotion for the rollback. These limitations are enforced: Only the last-executed promotion (in COMPLETED or ERROR status) can be rolled back.',
	},
	'promotions.start': {
		riskLevel: 'destructive',
		description:
			'Use POST `{apiPath}/v1/environments/{envID}/promotions/{promotionID}` with the Content-Type set to `application/vnd.pingidentity.promotion.execute+json` request to trigger the promotion operation for the specified promotion. The promotion `status` must be READY or VALIDATION_FAILED, and have 1 - 100 `selectedResources`. Rollback promotions are exempt from the `selectedResources` rule, but must be the most recent COMPLETED/ERROR promotion. Needs the PingOne permission `promotion:create:promotion`.',
	},
	'promotions.update': {
		riskLevel: 'write',
		description:
			'Use the PATCH `{apiPath}/v1/environments/{envID}/promotions/{promotionID}` request to update the promotion details for the specified promotion. The request body can contain only `description`, `resourceMapping`, `selectedResources`, and `excludedResources`. The target environment cannot be changed, so is not needed in the request body.',
	},
	'propagation.mappings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the identity propagation mapping resource specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `osmosis:delete:mapping`.',
	},
	'propagation.mappings.get': {
		riskLevel: 'read',
		description:
			'To get data for a single propagation mapping resource, this call returns data for the identity propagation mapping resource with the specified ID. Needs the PingOne permission `osmosis:read:mapping`.',
	},
	'propagation.mappings.update': {
		riskLevel: 'destructive',
		description:
			'Updates the property values of the identified identity propagation mapping resource. Needs the PingOne permission `osmosis:update:mapping`.',
	},
	'propagation.plans.create': {
		riskLevel: 'destructive',
		description:
			'Adds a new propagation plan to the specified environment. Needs the PingOne permission `osmosis:update:plan`.',
	},
	'propagation.plans.createRule': {
		riskLevel: 'destructive',
		description:
			'Adds a new propagation rule resource to the specified environment resource. The property `populationExpression` is a SCIM filter applied to any user attribute of the source identity store. Supported operators include sw (starts with), ew (ends with), co (contains), and eq (equals). Refer to SCIM operators for a full list of operators and supported attributes.',
	},
	'propagation.plans.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the propagation plan resource specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `osmosis:delete:plan`.',
	},
	'propagation.plans.get': {
		riskLevel: 'read',
		description:
			'To get data for a single propagation plan resource, this call returns data for the propagation plan resource with the specified ID. Needs the PingOne permission `osmosis:read:plan`.',
	},
	'propagation.plans.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all propagation plan resources associated with the specified environment resource. Needs the PingOne permission `osmosis:read:plan`.',
	},
	'propagation.plans.listRules': {
		riskLevel: 'read',
		description:
			'To get information about the rules associated with a propagation plan resource, this call returns data about the rules associated with the propagation plan specified by its ID. Needs the PingOne permission `osmosis:read:rule`.',
	},
	'propagation.plans.update': {
		riskLevel: 'destructive',
		description:
			'Updates the property values of the identified propagation plan resource. Needs the PingOne permission `osmosis:update:plan`.',
	},
	'propagation.provisioningSyncs.importGroups': {
		riskLevel: 'destructive',
		description:
			'Uploads a collection of groups from a source connection, such as an LDAP server. Needs the PingOne permission `osmosis:update:mapping`.',
	},
	'propagation.revisions.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new propagation configuration that captures a snapshot of the current identity propagation plan, store, rule, and mapping settings associated with the specified environment resource. This `POST` does not require a request body. Note: When you create a new revision, the create event automatically initiates identity store resynchronization. For large sets of identities, this process can take a while to complete. Needs the PingOne permission `osmosis:create:revision`.',
	},
	'propagation.revisions.get': {
		riskLevel: 'read',
		description:
			'Returns one propagation configuration revision. Needs the PingOne permission `osmosis:get:revision`.',
	},
	'propagation.revisions.getLatest': {
		riskLevel: 'read',
		description:
			'Returns data for the latest revision for the environment. The string `id:latest` is a special identifier to get the latest revision for the environment. Needs the PingOne permission `osmosis:get:revision`.',
	},
	'propagation.rules.createMapping': {
		riskLevel: 'destructive',
		description:
			'Creates a new propagation attribute mapping rule associated with the specified propagation rule. Needs the PingOne permission `osmosis:update:mapping`.',
	},
	'propagation.rules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the propagation rule resource specified by its ID in the request URL. Needs the PingOne permission `osmosis:delete:rule`.',
	},
	'propagation.rules.get': {
		riskLevel: 'read',
		description:
			'To get data for a single propagation rule resource, this call returns data for the propagation rule resource with the specified ID. Needs the PingOne permission `osmosis:read:rule`.',
	},
	'propagation.rules.getSyncedGroup': {
		riskLevel: 'read',
		description:
			'Returns the specified synchronized group for the specified identity propagation rule in the specified environment. Needs the PingOne permission `osmosis:read:rule`.',
	},
	'propagation.rules.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all propagation rule resources associated with the specified environment resource. Needs the PingOne permission `osmosis:read:rule`.',
	},
	'propagation.rules.listMappings': {
		riskLevel: 'read',
		description:
			'To get information about the attribute mappings associated with a propagation rule resource, this call returns data about the mapping attributes associated with the propagation rule specified by its ID. Needs the PingOne permission `osmosis:read:mapping`.',
	},
	'propagation.rules.listSyncedGroups': {
		riskLevel: 'read',
		description:
			'Returns all synchronized groups for the specified identity propagation rule in the specified environment. Pagination is supported for response using the `limit` and `cursor` query parameters. The first 1000 groups are returned if no pagination parameters are supplied in the request. Needs the PingOne permission `osmosis:read:rule`.',
	},
	'propagation.rules.update': {
		riskLevel: 'destructive',
		description:
			'Updates the property values of the identified propagation rule resource. Needs the PingOne permission `osmosis:update:rule`.',
	},
	'propagation.storeMetadata.readAquera': {
		riskLevel: 'read',
		description:
			'Returns metadata from the specified Aquera identity store. Needs the PingOne permission `osmosis:read:store`.',
	},
	'propagation.storeMetadata.readAzureActiveDirectorySAML2': {
		riskLevel: 'read',
		description:
			'Returns metadata from the specified Azure Active Directory SAML2 identity store. Needs the PingOne permission `osmosis:read:store`.',
	},
	'propagation.storeMetadata.readDirectory': {
		riskLevel: 'read',
		description:
			'Returns metadata from the specified directory identity store. A request body is required but should be empty. Any content is ignored. Note: This endpoint exists, but an identity store of type `directory` has no metadata and therefore always returns a 404 Not Found response. This call is documented for completeness. Needs the PingOne permission `osmosis:read:store`.',
	},
	'propagation.storeMetadata.readGitHubEMU': {
		riskLevel: 'read',
		description:
			'Returns metadata from the specified GitHubEMU identity store. A request body is required but should be empty. Any content is ignored. GitHubEMU does not support dynamic metadata. Needs the PingOne permission `osmosis:read:store`.',
	},
	'propagation.storeMetadata.readGoogleApps': {
		riskLevel: 'read',
		description:
			'Returns metadata from the specified GoogleApps identity store. A request body is required but should be empty. Any content is ignored. GoogleApps does not support dynamic metadata. Needs the PingOne permission `osmosis:read:store`.',
	},
	'propagation.storeMetadata.readLdapGateway': {
		riskLevel: 'read',
		description:
			'Returns metadata from the specified LDAP Gateway identity store. A request body is required but should contain only the type of LDAP gateway. Any other content is ignored. LDAP gateways do not support dynamic metadata. Needs the PingOne permission `osmosis:read:store`.',
	},
	'propagation.storeMetadata.readPingOne': {
		riskLevel: 'read',
		description:
			'Returns metadata from the specified PingOne identity store. Needs the PingOne permission `osmosis:read:store`.',
	},
	'propagation.storeMetadata.readSalesforce': {
		riskLevel: 'read',
		description:
			'Returns metadata from the specified Salesforce identity store. Needs the PingOne permission `osmosis:read:store`.',
	},
	'propagation.storeMetadata.readSalesforceContacts': {
		riskLevel: 'read',
		description:
			'Returns metadata from the specified SalesforceContacts identity store. Needs the PingOne permission `osmosis:read:store`.',
	},
	'propagation.storeMetadata.readScim': {
		riskLevel: 'read',
		description:
			'Returns metadata from the specified SCIM identity store. Needs the PingOne permission `osmosis:read:store`.',
	},
	'propagation.storeMetadata.readServiceNow': {
		riskLevel: 'read',
		description:
			'Returns metadata from the specified ServiceNow identity store. A request body is required but should be empty. Any content is ignored. ServiceNow does not support dynamic metadata. Needs the PingOne permission `osmosis:read:store`.',
	},
	'propagation.storeMetadata.readSlack': {
		riskLevel: 'read',
		description:
			'Returns metadata from the specified Slack identity store. A request body is required but should be empty. Any content is ignored. Slack does not support dynamic metadata. Needs the PingOne permission `osmosis:read:store`.',
	},
	'propagation.storeMetadata.readWorkday': {
		riskLevel: 'read',
		description:
			'Returns metadata from the specified Workday identity store. A request body is required but should be empty. Any content is ignored. Workday does not support dynamic metadata. Needs the PingOne permission `osmosis:read:store`.',
	},
	'propagation.storeMetadata.readZoom': {
		riskLevel: 'read',
		description:
			'Returns metadata from the specified Zoom identity store. A request body is required but should be empty. Any content is ignored. Zoom does not support dynamic metadata. Needs the PingOne permission `osmosis:read:store`.',
	},
	'propagation.stores.create': {
		riskLevel: 'destructive',
		description:
			'Adds a new identity store resource to the specified environment resource. Needs the PingOne permission `osmosis:update:store`. The reference documents these request shapes: Aquera; AzureActiveDirectorySAML2; GitHubEMU; GoogleApps; LdapGateway; PingOne; SCIM; Salesforce; SalesforceContacts; ServiceNow; Slack; Workday; Zoom; directory.',
	},
	'propagation.stores.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the identity store resource specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `osmosis:delete:store`.',
	},
	'propagation.stores.get': {
		riskLevel: 'destructive',
		description:
			'To get data for a single identity store resource, this call returns data for the identity store resource with the specified ID. Included is each store\'s sync status (`syncStatus`), indicating the current status (either "Syncing" or "Failed"), last provisioned date-time, as well as successful or failed sync counts, and user totals. Needs the PingOne permission `osmosis:read:store`.',
	},
	'propagation.stores.list': {
		riskLevel: 'destructive',
		description:
			'Returns a list of all identity store resources associated with the specified environment resource. Included is each store\'s sync status (`syncStatus`), indicating the current status (either "Syncing" or "Failed"), last provisioned date-time, as well as successful or failed sync counts, and user totals. Needs the PingOne permission `osmosis:read:store`.',
	},
	'propagation.stores.testConnection': {
		riskLevel: 'read',
		description:
			'Verifies identity store resource configuration in the specified environment resource. This operation uses the `application/vnd.pingidentity.connection.check+json` custom media type as the content type in the request header. This call is prospective; that is, you can test whether a proposed configuration will be accepted. Needs the PingOne permission `osmosis:check:connection`.',
	},
	'propagation.stores.update': {
		riskLevel: 'destructive',
		description:
			'Updates the property values of the identified identity store resource. Needs the PingOne permission `osmosis:update:store`.',
	},
	'rateLimitIpConfigs.create': {
		riskLevel: 'write',
		description:
			'Whitelists IP addresses that are to be excluded from rate limiting. Needs the PingOne permission `ratelimiting:create:rateLimitConfigs`.',
	},
	'rateLimitIpConfigs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified rate limit configuration. The response returns 204 No Content when successful. Needs the PingOne permission `ratelimiting:delete:rateLimitConfigs`.',
	},
	'rateLimitIpConfigs.get': {
		riskLevel: 'read',
		description:
			'Returns the specified rate limit configuration. Currently, the response will reference the whitelisted IP address or address range that is to be excluded from rate limiting. Needs the PingOne permission `ratelimiting:read:rateLimitConfigs`.',
	},
	'rateLimitIpConfigs.list': {
		riskLevel: 'read',
		description:
			'Returns all rate limit configurations. Currently, the response will reference the whitelisted IP addresses or address ranges that are to be excluded from rate limiting. Needs the PingOne permission `ratelimiting:read:rateLimitConfigs`.',
	},
	'recaptchaV2Config.get': {
		riskLevel: 'destructive',
		description:
			"Returns the environment's Recaptcha V2 configuration, showing the settings for the `siteKey` and `secretKey` properties. If the environment does not have a Recaptcha V2 configuration, the request returns a code `204 No Content` message. Needs the PingOne permission `formBuilder:read:recaptchaV2Config`.",
	},
	'recaptchaV2Config.reset': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes the environment's Recaptcha V2 configuration. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `formBuilder:delete:recaptchaV2Config`.",
	},
	'recaptchaV2Config.update': {
		riskLevel: 'destructive',
		description:
			"Updates the environment's Recaptcha V2 configuration to modify the settings for the `siteKey` and `secretKey` properties. Needs the PingOne permission `formBuilder:update:recaptchaV2Config`.",
	},
	'resources.applicationResources.create': {
		riskLevel: 'write',
		description:
			'Creates a new application resource. The request body specifies the `name` of the new application resource and an optional `description`. Needs the PingOne permission `resources:create:resource`.',
	},
	'resources.applicationResources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the application resource specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `resources:delete:resource`.',
	},
	'resources.applicationResources.get': {
		riskLevel: 'read',
		description:
			'Returns data for the application resource identified by its ID in the request URL. Needs the PingOne permission `resources:read:resource`.',
	},
	'resources.applicationResources.list': {
		riskLevel: 'read',
		description:
			'Returns all application resources associated with the PingOne resource specified by the resource ID in the request URL. Needs the PingOne permission `resources:read:resource`.',
	},
	'resources.applicationResources.update': {
		riskLevel: 'write',
		description:
			'Modifies the attributes of the specified application resource. Needs the PingOne permission `resources:update:resource`.',
	},
	'resources.attributes.create': {
		riskLevel: 'write',
		description:
			"Adds a new custom resource attribute for the specified environment and resource. The request body must specify values for the attribute `name` and `value` properties. The `name` value must be unique within the specified environment resource and can't use any of the reserved `name` values listed in the Resource attributes data model. The request can also specify the optional `idToken` and `userInfo` properties to designate whether the created attribute is present as a claim in the ID token, or whether the attribute is returned by the `/userinfo` endpoint. Note that these properties cannot both be set to `false`. In the Authorization request header field, the `accessToken` value is your full base64url-encoded JSON web token generated by the authentication service. Needs the PingOne permission `resources:create:attribute`.",
	},
	'resources.attributes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified custom resource attribute. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `resources:delete:attribute`.',
	},
	'resources.attributes.get': {
		riskLevel: 'read',
		description:
			'To get data for a single custom attribute resource, this call returns data for the resource attribute identified by its ID in the request URL. Needs the PingOne permission `resources:read:attribute`.',
	},
	'resources.attributes.list': {
		riskLevel: 'read',
		description:
			'To get the list of custom attributes associated with a specified resource, this call returns data for the attributes associated with the resource entity ID specified in the request URL. Needs the PingOne permission `resources:read:attribute`.',
	},
	'resources.attributes.update': {
		riskLevel: 'write',
		description:
			'Updates the property values of the identified attribute. Needs the PingOne permission `resources:update:attribute`.',
	},
	'resources.create': {
		riskLevel: 'destructive',
		description:
			'Adds a custom resource to the specified environment. Only custom resources can be created. The request body must specify a value for the custom resource `name` property, and the `name` value must be unique within the specified environment. If a value for the `accessTokenValiditySeconds` property is not specified, the new custom resource uses the default value of 3600 seconds. If a value for the `audience` property is not specified, the value defaults to the name of the custom resource. Note: For new custom resources, the `sub` claim is created separately and its value is set to `${user.id}`. Needs the PingOne permission `resources:create:resource`. The reference documents these request shapes: Import resource.',
	},
	'resources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the resource entity specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `resources:delete:resource`.',
	},
	'resources.deletePreviousSecret': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the previous resource secret. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `resources:delete:secret`.',
	},
	'resources.get': {
		riskLevel: 'read',
		description:
			'To get data for a single resource entity, this call returns data for the resource entity with the specified ID. Needs the PingOne permission `resources:read:resource`.',
	},
	'resources.getSecret': {
		riskLevel: 'destructive',
		description:
			"Retrieves a resource's client secret. If a previous secret has been designated (and has not expired), the previous secret is also returned by the request. Any non-custom resources will return a 404 response. Needs the PingOne permission `resources:read:secret`.",
	},
	'resources.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all resource entities associated with the specified environment resource. Needs the PingOne permission `resources:read:resource`.',
	},
	'resources.listApplicationPermissions': {
		riskLevel: 'read',
		description:
			'Lists the application resource permissions associated with the application resource ID specified in the request URL. Needs the PingOne permission `resources:read:scope`.',
	},
	'resources.rotateSecret': {
		riskLevel: 'destructive',
		description:
			'Creates a new client secret for the custom resource specified by its ID in the request URL, or, when `secret` is given, sets that value (the existing secret of an imported resource). The optional `previous` object keeps the replaced secret valid until `previous.expiresAt`. Needs the PingOne permission `resources:update:secret`.',
	},
	'resources.scopes.create': {
		riskLevel: 'write',
		description:
			'Adds a new custom resource scope. Needs the PingOne permission `resources:create:scope`. The reference documents these request shapes: Create OpenID Connect resource scope; Create PingOne access control scope; Create custom resource scope.',
	},
	'resources.scopes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the scope. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `resources:delete:scope`.',
	},
	'resources.scopes.get': {
		riskLevel: 'read',
		description:
			'To get data for a single scope resource, this call returns data for the scope resource identified by its ID in the request URL. Needs the PingOne permission `resources:read:scope`.',
	},
	'resources.scopes.list': {
		riskLevel: 'read',
		description:
			'To get the list of scopes associated with a specified resource, this call returns data for the scopes associated with the resource entity ID specified in the request URL. Note: To get all scopes for all resources, you can use `GET /environments/{envID}/resources` with the `?expand=scopes` query parameter appended to the request. The response data lists all scopes and shows the scope sub-resource data in the `_embedded` section of the response. Needs the PingOne permission `resources:read:scope`.',
	},
	'resources.scopes.update': {
		riskLevel: 'write',
		description:
			'Updates the property values of the identified scope. The request body specifies updated values for the scope `name` and `description` properties. Any property values not specified in the request body are cleared. The response returns a `200 OK` message, and it shows the updated property data for the modified scope resource. Needs the PingOne permission `resources:update:scope`. The reference documents these request shapes: Update PingOne access control scope.',
	},
	'resources.update': {
		riskLevel: 'write',
		description:
			'Updates the property values of the identified resource entity. The request body specifies updated property values for the resource `name` and `audience`. Any property values not specified in the request body are cleared. The response returns a `200 OK` message, and it shows the updated property data for the modified resource entity. In this example, the `description` property value was cleared. The `accessTokenValiditySeconds` property value was cleared and reset to the default value of 3600. The `name` and `audience` properties were modified to the values specified in the request body. Needs the PingOne permission `resources:update:resource`.',
	},
	'riskEvaluations.create': {
		riskLevel: 'write',
		description:
			'Creates a new risk evaluation resource associated with the environment specified in the request URL. The request body defines the event that is processed for risk evaluation. This request uses the `sdk.signals.data` field to provide the additional risk input provided by the Signals (Protect) SDK. For more information, refer to the Signals (Protect) SDK documentation. Needs the PingOne permission `risk:create:evaluation`. The reference documents these request shapes: includes device trust predictor; using targeted risk policies; with custom input.',
	},
	'riskEvaluations.get': {
		riskLevel: 'read',
		description:
			'Returns information about the risk evaluation resource identified by its ID in the request URL. Note: The risk evaluation information associated with a specific risk evaluation ID is available for only 30 minutes after the initial `POST` request that created it. Needs the PingOne permission `risk:read:evaluation`.',
	},
	'riskEvaluations.updateEvent': {
		riskLevel: 'write',
		description:
			'Updates the risk evaluation configuration, and to modify the completion status of the resource when the risk evaluation is still in progress. Note: The update operation is important to provide more accurate risk evaluations.You can update the transaction up to 30 minutes after the successful `POST` request. Transactions that are not updated maintain a `completionStatus` of `IN_PROGRESS`. If you attempt to update the transaction after 30 minutes, the response returns an error. Needs the PingOne permission `risk:update:evaluation`.',
	},
	'riskFeedback.send': {
		riskLevel: 'write',
		description:
			'This sample uses the `riskFeedback` endpoint to send feedback regarding the results of a single risk evaluation that was carried out. The body of the request includes the required `occurredFrom` field but does not include the `occurredTo` field, which is required only when `subject.type` is set to TIME_RANGE. The Content-Type header request is set to `application/vnd.pingidentity.risk.feedback.v2+json`. This instructs PingOne to use risk evaluation feedback v2. The reference documents these request shapes: time range.',
	},
	'riskFeedback.sendBulk': {
		riskLevel: 'write',
		description:
			'This sample uses the `riskFeedback` endpoint to send feedback regarding the results of two risk evaluations that were carried out. The body of the request includes the required `occurredFrom` field but does not include the `occurredTo` field, which is required only when `subject.type` is set to TIME_RANGE. The Content-Type header request is set to `application/vnd.pingidentity.risk.feedback.bulk.v2+json`. This instructs PingOne to use risk evaluation feedback v2 and indicates that the request includes multiple feedback items (bulk mode).',
	},
	'riskPolicySets.create': {
		riskLevel: 'destructive',
		description:
			'Adds a new risk policy set to the specified environment. This example uses the Scores approach for combining the individual predictors. Note that `condition.type` is set to AGGREGATED_SCORES, and that the request contains the array `condition.aggregatedScores` rather than `condition.aggregatedWeights`. Needs the PingOne permission `risk:create:policy`. The reference documents these request shapes: - targeted policy NO scores (PingID users); - targeted policy with mitigations.',
	},
	'riskPolicySets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes the risk policy set identified by its ID in the request URL. Note: The environment's default policy set can be deleted only after another policy set has been designated as the environment's default policy set. Needs the PingOne permission `risk:delete:policy`.",
	},
	'riskPolicySets.get': {
		riskLevel: 'read',
		description:
			'Returns information about the risk policy set identified by its ID in the request URL. Needs the PingOne permission `risk:read:policy`.',
	},
	'riskPolicySets.list': {
		riskLevel: 'read',
		description:
			'Returns the list of risk policy sets associated with the environment identified by its ID in the request URL. Needs the PingOne permission `risk:read:policy`. The reference documents these request shapes: with targeted policy order.',
	},
	'riskPolicySets.reorder': {
		riskLevel: 'destructive',
		description:
			'This examples uses this call with the header `application/vnd.pingidentity.policysets.reorder+json` to change the order defined for the targeted risk policies in the environment. The new order for the targeted policies is specified in the `targetedRiskPolicySetsOrder` array. There is no need to include the ID of the fallback risk policy in the array. Needs the PingOne permission `risk:update:policy`.',
	},
	'riskPolicySets.update': {
		riskLevel: 'destructive',
		description:
			'The `UPDATE {apiPath}/v1/environments/{envID}/riskPolicySets/{riskPolicySetID}` operation updates the risk policy set identified by its ID in the request URL. You can use this request to add the `triggers` object to a policy set to enable staging of another policy set. Needs the PingOne permission `risk:update:policy`.',
	},
	'riskPredictors.create': {
		riskLevel: 'write',
		description:
			'This request creates a traffic anomaly predictor. Needs the PingOne permission `risk:create:predictor`. The reference documents these request shapes: composite with country and user group; composite with country; custom - IP range; custom - numeric range; custom - string matching; suspicious device; traffic anomaly.',
	},
	'riskPredictors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes the custom risk predictor specified by its ID in the request URL. Only risk predictors with a `type` property value set to `MAP` can be deleted. Note: If a risk predictor is in use by an existing risk policy, it cannot be deleted. To delete the risk predictor, you must delete the associated risk policy before attempting the delete operation. Alternatively, you can remove the usage of the predictor in the risk policy by setting the predictor's weight to 0 and removing it from the `overrides` section. For information about risk policies and risk policy sets, refer to Risk Policies. Similarly, you cannot delete a predictor that is currently used in a composite predictor. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `risk:delete:predictor`.",
	},
	'riskPredictors.get': {
		riskLevel: 'read',
		description:
			'Returns the identified risk predictor associated with the specified environment. Needs the PingOne permission `risk:read:predictor`.',
	},
	'riskPredictors.list': {
		riskLevel: 'read',
		description:
			'Returns all of the risk predictors associated with the specified environment. Needs the PingOne permission `risk:read:predictor`.',
	},
	'riskPredictors.update': {
		riskLevel: 'write',
		description:
			'This request updates an existing Adversary-in-the-Middle (AitM) predictor, providing an updated list of domains. Needs the PingOne permission `risk:update:predictor`. The reference documents these request shapes: Update AITM predictor; Update bot detection predictor (rule exclusion); Update custom risk predictor.',
	},
	'riskSettings.get': {
		riskLevel: 'read',
		description:
			'Returns the global risk settings defined for the environment. Refer to Protect settings for descriptions of the objects and fields returned. Needs the PingOne permission `risk:read:riskSettings`.',
	},
	'riskSettings.update': {
		riskLevel: 'write',
		description:
			'This request uses the `riskSettings` endpoint to modify the maximum data retention periods for the risk data that is used by the following predictors: New Device; User Location Anomaly; User Base Risk Behavior Note that when you modify the maximum data retention period, the new period applies only to the data collected after you changed the setting. Needs the PingOne permission `risk:update:riskSettings`.',
	},
	'riskUserProfiles.reset': {
		riskLevel: 'destructive',
		description:
			'Erases all of the risk-related data that was collected for the specified user. Note that the request uses a special value for the Content-Type header: `application/vnd.pingidentity.risk.userProfile.reset+json`. Needs the PingOne permission `risk:reset:userProfile`.',
	},
	'roles.get': {
		riskLevel: 'read',
		description:
			'Use `GET /roles/{roleID}` to return information for a single built-in role. This endpoint does not return information for a custom role. Refer to Read one custom admin role for this information. To assign an admin role to a group, refer to Group role assignments. To assign an admin role to a specific user, refer to User role assignments. Needs the PingOne permission `permissions:read:roles`.',
	},
	'roles.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all the PingOne built-in roles, and the permissions associated with each role. This endpoint does not return any custom roles. Refer to Read all custom admin roles for this information. To assign an admin role to a group, refer to Group role assignments. To assign an admin role to a specific user, refer to User role assignments. Needs the PingOne permission `permissions:read:roles`.',
	},
	'schemas.attributes.create': {
		riskLevel: 'write',
		description:
			'Adds a new custom attribute to a specified schema resource. An attribute can support multiple values if the `multiValued` property is set to true. If the `multiValued` property is set to false or is null, the User object will contain the attribute value as a single value. If `multiValued` is set to true, the value in the User object will be an array. When searches are performed on User schema data, a user will match if any value of a `multiValued` attribute is part of the search criteria. Note: The sample request shows an `regexValidation` property with its value returned by the request. It also shows an `enumeratedValue` property (for demonstration purposes) that is commented out because the service does not support both of these properties in the same `POST` request. Needs the PingOne permission `dir:update:schema`.',
	},
	'schemas.attributes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the attribute identified in the request URL by its ID. For successful delete operations, a `204 NO CONTENT` message is returned by the request. Needs the PingOne permission `dir:delete:schema`.',
	},
	'schemas.attributes.get': {
		riskLevel: 'read',
		description:
			'To get data for a single attribute resource, the this call returns data only for the attribute resource with the ID specified in the request URL. Custom string attributes in user resource requests You can use custom string attributes in a filtering expression to fine-tune the user response data. The following sample shows a `GET /environments/{envID}/users` request that returns users with a `shirtSize` custom attribute value set to `Large`.',
	},
	'schemas.attributes.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all attributes associated with the specified schema resource. Needs the PingOne permission `dir:read:schema`.',
	},
	'schemas.attributes.replace': {
		riskLevel: 'write',
		description:
			'You can also update existing attribute properties using this call. The `PUT` operation removes any existing attribute properties omitted from the request body. An attribute can support multiple values if the `multiValued` property is set to true. If the `multiValued` property is set to false or is null, the User object will contain the attribute value as a single value. If `multiValued` is set to true, the value in the User object will be an array. When searches are performed on User schema data, a user will match if any value of a `multiValued` attribute is part of the search criteria. Needs the PingOne permission `dir:update:schema`.',
	},
	'schemas.attributes.update': {
		riskLevel: 'write',
		description:
			'For schema attribute updates, both `PUT` and `PATCH` contracts are supported. The following sample shows this call to update existing attribute properties. For the `PATCH` operation, the update operation targets only those attribute property values specified in the request body. Attribute properties omitted from the request body are not updated or removed. An attribute can support multiple values if the `multiValued` property is set to true. If the `multiValued` property is set to false or is null, the User object will contain the attribute value as a single value. If `multiValued` is set to true, the value in the User object will be an array. When searches are performed on User schema data, a user will match if any value of a `multiValued` attribute is part of the search criteria. Needs the PingOne permission `dir:update:schema`.',
	},
	'schemas.get': {
		riskLevel: 'read',
		description:
			'To get data for a single schema resource, this call returns data only for the schema resource with the ID specified in the request URL. You can also retrieve the specified schema with its attributes expanded using `GET /environments/{envID}/schemas/{schemaID}?expand=attributes`. The output returned represents the schema for a single resource and all its attributes. Attributes and their values are listed in the `_embedded` links. Needs the PingOne permission `dir:read:schema`.',
	},
	'schemas.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all schema resources for the specified environment. Needs the PingOne permission `dir:read:schema`.',
	},
	'sessions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes an existing, unexpired session based on the specified `sessionID`. You can't delete your current session. Needs the PingOne permission `authn:delete:sessions`.",
	},
	'sessions.get': {
		riskLevel: 'read',
		description:
			'Retrieves information about an existing, unexpired session based on the specified `sessionID`. Needs the PingOne permission `authn:read:sessions`.',
	},
	'sessions.listSloParticipants': {
		riskLevel: 'read',
		description:
			'Retrieves information about single logout (SLO) participants for a session. Needs the PingOne permission `authn:read:sessions`.',
	},
	'sessions.logout': {
		riskLevel: 'destructive',
		description:
			'Resets an existing session based on the specified `sessionID`. This effectively signs the user out of the existing SSO session. The user is then required to be authenticated again for the SSO session indicated by `sessionID`. You need to include in the header, the Content-Type `application/vnd.pingidentity.sso.session.logout`. The request body is empty. A successful execution returns 204 No Content. Needs the PingOne permission `authn:create:sessions`.',
	},
	'sessions.update': {
		riskLevel: 'destructive',
		description:
			"Updates an existing, unexpired session. A session token can't be updated by this request, only by Update session by session token. Needs the PingOne permission `authn:update:sessions`.",
	},
	'signOnPolicies.actions.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new sign-on policy action resource. Needs the PingOne permission `authn:create:signOnPolicy`. The reference documents these request shapes: IDENTIFIER_FIRST; IDENTITY_PROVIDER; MFA; PINGID_AUTHENTICATION; PROGRESSIVE_PROFILING; PROGRESSIVE_PROFILING_FORM; agreement; login.',
	},
	'signOnPolicies.actions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the sign-on policy action. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `authn:delete:signOnPolicy`.',
	},
	'signOnPolicies.actions.get': {
		riskLevel: 'read',
		description:
			'To get data about a single action associated with a specific sign-on policy, this call returns information about the identified action associated with the specified sign-on policy resource. Needs the PingOne permission `authn:read:signOnPolicy`.',
	},
	'signOnPolicies.actions.list': {
		riskLevel: 'read',
		description:
			'Returns information about all actions associated with the specified sign-on policy resource. Needs the PingOne permission `authn:read:signOnPolicy`.',
	},
	'signOnPolicies.actions.update': {
		riskLevel: 'destructive',
		description:
			'Updates the sign-on policy action resource specified by its ID in the request URL. Needs the PingOne permission `authn:update:signOnPolicy`.',
	},
	'signOnPolicies.create': {
		riskLevel: 'destructive',
		description:
			"Creates a new sign-on policy resource. In the request body, the `name` property is required, and the sign-on policy name must be unique within the environment. All other properties are optional. The `default` property is set automatically to `false`. You can't set `default` to true when you first create the sign-on policy. You'll need to use `PUT /environments/{envID}/signOnPolicies/{policyID}` to set `default` to true. Needs the PingOne permission `authn:create:signOnPolicy`.",
	},
	'signOnPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the sign-on policy resource. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `authn:delete:signOnPolicy`.',
	},
	'signOnPolicies.get': {
		riskLevel: 'read',
		description:
			'To get data for a specific sign-on policy, this call returns data for the sign-on policy resource with the specified ID. Needs the PingOne permission `authn:read:signOnPolicy`.',
	},
	'signOnPolicies.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all sign-on policy resources for the specified environment. Needs the PingOne permission `authn:read:signOnPolicy`.',
	},
	'signOnPolicies.update': {
		riskLevel: 'destructive',
		description:
			'Updates the sign-on policy resource specified by its ID in the request URL. Needs the PingOne permission `authn:update:signOnPolicy`.',
	},
	'snapshots.create': {
		riskLevel: 'write',
		description:
			'Use POST `{apiPath}/v1/environments/{envID}/snapshots` to generate a snapshot of a configuration resource. The resource is identified by the `baseResourceURL` property in the request body. The configuration resource, and optionally all of its dependencies (using the `expand=all` query parameter), are then stored by the Configuration Management service. Subsequent calls to the request POST `{apiPath}/v1/environments/{envID}/snapshots` for the same configuration resource generates a new version of the configuration resource each time the request is called, identified by a new snapshot ID. Needs the PingOne permission `promotion:create:snapshot`.',
	},
	'snapshots.getLatest': {
		riskLevel: 'read',
		description:
			"Use GET `{apiPath}/v1/environments/{envID}/snapshots/{configResourceID}` to return the latest snapshot information for the specified configuration resource. Any `configuration` attributes specified that contain sensitive information in plain text (such as, display names, client secrets, passwords) are masked in the response, and aren't available to any caller, even administrators. Refer to Snapshots data model. Needs the PingOne permission `promotion:read:snapshot`.",
	},
	'snapshots.listEmbedded': {
		riskLevel: 'read',
		description:
			"Use GET `{apiPath}/v1/environments/{envID}/snapshots/{configResourceID}/embeddedSnapshots` to return the list of embedded snapshots for the configuration resource. An embedded snapshot is a snapshot created when you call POST `{apiPath}/v1/environments/{envID}/promotions` to create a promotion. Any `configuration` attributes specified that contain sensitive information in plain text (such as, display names, client secrets, passwords) are masked in the response, and aren't available to any caller, even administrators. Refer to Snapshots data model. Pagination's supported for the list of embedded snapshots. There are `next` links in the response `_links` section that you can use to get the next page of embedded snapshots. Needs the PingOne permission `promotion:read:snapshot`.",
	},
	'snapshots.versions.get': {
		riskLevel: 'read',
		description:
			"Use GET `{apiPath}/v1/environments/{envID}/snapshots/{configResourceID}/versions/{snapshotID}` to return the version information for the snapshot of the specified configuration resource. Any `configuration` attributes specified that contain sensitive information in plain text (such as, display names, client secrets, passwords) are masked in the response, and aren't available to any caller, even administrators. Refer to Snapshots data model. Needs the PingOne permission `promotion:read:snapshot`.",
	},
	'snapshots.versions.list': {
		riskLevel: 'read',
		description:
			"Use GET `{apiPath}/v1/environments/{envID}/snapshots/{configResourceID}/versions` to return the version information for all versions of the snapshot of the specified configuration resource. Any `configuration` attributes specified that contain sensitive information in plain text (such as, display names, client secrets, passwords) are masked in the response, and aren't available to any caller, even administrators. Refer to Snapshots data model. Needs the PingOne permission `promotion:read:snapshot`.",
	},
	'snapshots.versions.listEmbedded': {
		riskLevel: 'read',
		description:
			"Returns the list of embedded snapshots for the specified configuration resource. An embedded snapshot is a snapshot created when you call POST `{apiPath}/v1/environments/{envID}/promotions` to create a promotion. Any `configuration` attributes specified that contain sensitive information in plain text (such as, display names, client secrets, passwords) are masked in the response, and aren't available to any caller, even administrators. Refer to Snapshots data model. Pagination's supported for the list of embedded snapshots. There are `next` links in the response `_links` section that you can use to get the next page of embedded snapshots. Plus, count and size attributes are available now. Needs the PingOne permission `promotion:read:snapshot`.",
	},
	'ssoCookieSettings.get': {
		riskLevel: 'read',
		description:
			"Retrieves information about the environment's SSO session token cookie persistence setting. Needs the PingOne permission `authn:read:ssoCookieSettings`.",
	},
	'ssoCookieSettings.update': {
		riskLevel: 'write',
		description:
			"Sets the environment's SSO session token cookie persistence behavior. Setting the `useNonPersistentSessionTokenCookie` property value in the request body to `true` configures the environment to delete the session token cookie when the user's browser is closed. The environment's default value for this property is `false`, which persists the user's session token cookie after the browser window is closed.",
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new subscriptions resource in the specified environment. Note: The service supports a maximum of 50 subscriptions. Attempts to create more than 50 subscriptions result in a 403 Forbidden error. Needs the PingOne permission `subscriptions:create:subscription`.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the subscriptions resource from the specified environment. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `subscriptions:delete:subscription`.',
	},
	'subscriptions.get': {
		riskLevel: 'destructive',
		description:
			'Views a subscriptions in the specified environment. The following sample shows the operation to get information about a single subscriptions. Needs the PingOne permission `subscriptions:read:subscription`.',
	},
	'subscriptions.list': {
		riskLevel: 'destructive',
		description:
			'Returns the complete list of subscriptions resources associated with the specified environment. Needs the PingOne permission `subscriptions:read:subscription`.',
	},
	'subscriptions.test': {
		riskLevel: 'destructive',
		description:
			'Tests a subscription (webhook) connection. The Content-Type must be `application/vnd.pingidentity.subscription.test+json`. The webhook needs to be configured only for IPv4 addresses. IPv6 addresses are not fully-supported. Needs the PingOne permission `subscriptions:create:subscription`.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Updates the attribute values for a subscription resource in the specified environment. Needs the PingOne permission `subscriptions:update:subscription`.',
	},
	'templates.contents.create': {
		riskLevel: 'destructive',
		description:
			'This call can be used to create a new customized text message content resource associated with the template specified in the request URL. Needs the PingOne permission `notifications:create:templateContent`. The reference documents these request shapes: Create SMS content; including Twilio verify template; Create WhatsApp content; Create email content; Create push content; Create voice content.',
	},
	'templates.contents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an existing customized content resource associated with the template specified in the request URL. The response returns a 204 no content message. Needs the PingOne permission `notifications:delete:templateContent`.',
	},
	'templates.contents.deleteVariants': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'The operation this call with the required filter `variant eq {variantName}` bulk deletes all contents that meet the filter requirements. No other filters are supported. Needs the PingOne permission `notifications:delete:templateContent`.',
	},
	'templates.contents.get': {
		riskLevel: 'read',
		description:
			'To get data for a single content resource, this call returns data only for the content resource with the content ID specified in the request URL. Needs the PingOne permission `notifications:read:templateContent`.',
	},
	'templates.contents.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all content resources associated with the template specified in the request URL. Needs the PingOne permission `notifications:read:templateContent`.',
	},
	'templates.contents.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing customized content resource associated with the template specified in the request URL. Needs the PingOne permission `notifications:update:templateContent`. The reference documents these request shapes: Update SMS content; Update WhatsApp content; Update email content; Update push content; Update voice content.',
	},
	'templates.contents.updateVariants': {
		riskLevel: 'write',
		description:
			'The operation this call with the required filter `variant eq {variantName}` bulk changes the value of `variant` for all contents that meet the filter requirements. The `variant` value in the filter is the current value. The `variant` value in the request body is the new value. The new value is returned in the response. No other filters are supported.; Refer to Notifications and Notifications templates for important overview information. Needs the PingOne permission `notifications:update:templateContent`.',
	},
	'templates.get': {
		riskLevel: 'read',
		description:
			'To get data for a single template resource, this call returns data only for the template resource with the template name specified in the request URL. Needs the PingOne permission `notifications:read:template`.',
	},
	'templates.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all notifications template resources for the specified environment resource. Needs the PingOne permission `notifications:read:template`.',
	},
	'themes.create': {
		riskLevel: 'write',
		description:
			'Creates a new branding configuration theme associated with the specified environment resource. Needs the PingOne permission `branding:create:theme`.',
	},
	'themes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the branding configuration theme for the specified environment resource. When the branding configuration theme is deleted, branding for the environment reverts to the default theme. You cannot delete the default theme. There must always be an default theme. For successful delete operations, a `204 NO CONTENT` message is returned by the request. Needs the PingOne permission `branding:delete:theme`.',
	},
	'themes.get': {
		riskLevel: 'read',
		description:
			'Returns the branding configuration theme associated with the specified theme ID. Needs the PingOne permission `branding:read:theme`.',
	},
	'themes.getDefault': {
		riskLevel: 'read',
		description:
			'Returns the default branding configuration theme associated with the specified environment. Needs the PingOne permission `branding:read:theme`.',
	},
	'themes.list': {
		riskLevel: 'read',
		description:
			'Returns all the branding configuration themes associated with the specified environment resource. Needs the PingOne permission `branding:read:theme`.',
	},
	'themes.migrate': {
		riskLevel: 'write',
		description:
			'Converts a version 1 branding configuration theme (specified by its ID in the request URL) to a version 2 branding theme. Migration from version 1 to version 2 adds the new branding customization fields to the configuration and saves the new configuration. This POST request uses an empty request body. Needs the PingOne permission `branding:create:theme`.',
	},
	'themes.update': {
		riskLevel: 'write',
		description:
			'Updates the branding configuration theme associated with the specified theme ID. Needs the PingOne permission `branding:update:theme`.',
	},
	'themes.updateDefault': {
		riskLevel: 'write',
		description:
			'Updates the default branding configuration theme associated with the specified environment. Needs the PingOne permission `branding:update:theme`.',
	},
	'translations.create': {
		riskLevel: 'write',
		description:
			'Creates custom language translation keys for the specified locale. Applicable only to DaVinci module custom messages. Note: Note: Only the English `en` locale is supported at this time. This operation uses SCIM filtering expressions added to the request URL using the `module` and `block` query parameters. Specify `forms` for `module` and `customMessages` for `block`. Specify the `key` and `translatedText` values in the request body. When successful, this operation returns a `201 Created` status message, and the translated strings for the language in the response. Needs the PingOne permission `langmgt:create:language`.',
	},
	'translations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes translation keys for the specified locale. Applicable only to DaVinci module custom messages. Note: Note: Only the English `en` locale is supported at this time. This operation uses SCIM filtering expressions added to the request URL using the `module` and `block` query parameters. Specify `forms` for `module` and `customMessages` for `block`. The translation key(s) to delete are specified by the `key` string values in the request body. When successful, this operation returns a `200 OK` status message, and a status message in the response body. Needs the PingOne permission `langmgt:delete:language`.',
	},
	'translations.get': {
		riskLevel: 'read',
		description:
			'Returns the translated strings for the specified locale (refer to Language translations). For example, a locale of `zh` returns the Chinese custom string translations. You can restrict the results using the query parameters: `module` The interface module key value. Options are `flow-ui`, `my-account`, `portal`, and `forms`.; `block` The key for a logical group of interface strings in the specified module, such as a form or a tab.',
	},
	'translations.update': {
		riskLevel: 'write',
		description:
			'Updates the specified localized UI strings. When successful, this operation returns a `200 OK` status message, and an empty response body. It does not return the updated translated strings for the language in the response. To restore the PingOne provided translation for a string, you can submit a `PUT` request without providing the `translatedText` property in the request body:',
	},
	'trustedIssuers.create': {
		riskLevel: 'destructive',
		description:
			"Adds a third-party trusted token issuer to the environment. This action defines third-party token issuer resources in PingOne to represent actual external JWT issuers that PingOne should trust. The request body must include the issuer's URL and specify the JWKS URL (default) or a JSON string of the JWKS (JSON Web Key Set) that validates the signature of signed JWTs. The `audiences[]` property is optional. If omitted, PingOne accepts any `aud` claim when processing third-party tokens. If specified, at least one audience in the incoming token's `aud` array must match one of the defined audiences. Needs the PingOne permission `trustedIssuers:create:trustedIssuer`.",
	},
	'trustedIssuers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the trusted issuer resource identified in the request URL by its ID. For successful delete operations, a `204 NO CONTENT` message is returned by the request. Needs the PingOne permission `trustedIssuers:delete:trustedIssuer`.',
	},
	'trustedIssuers.get': {
		riskLevel: 'read',
		description:
			'To get data for a single trusted issuer resource, this call returns data only for the trusted issuer resource with the ID specified in the request URL. Needs the PingOne permission `trustedIssuers:read:trustedIssuer`.',
	},
	'trustedIssuers.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all trusted issuers associated with the environment specified in the request URL. Needs the PingOne permission `trustedIssuers:read:trustedIssuer`.',
	},
	'trustedIssuers.update': {
		riskLevel: 'destructive',
		description:
			'You can update an existing trusted issuer using this call. Needs the PingOne permission `trustedIssuers:update:trustedIssuer`.',
	},
	'uiTemplates.create': {
		riskLevel: 'write',
		description:
			'Creates a new DaVinci UI template resource. Needs the PingOne permission `davinci:create:uiTemplates`.',
	},
	'uiTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the DaVinci UI template resource specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `davinci:delete:uiTemplates`.',
	},
	'uiTemplates.get': {
		riskLevel: 'read',
		description:
			'Returns information about the DaVinci UI template resource specified by its ID in the request URL. Needs the PingOne permission `davinci:read:uiTemplates`.',
	},
	'uiTemplates.list': {
		riskLevel: 'read',
		description:
			'Returns the complete list of DaVinci UI template resources associated with the specified environment. Needs the PingOne permission `davinci:read:uiTemplates`.',
	},
	'userActivities.list': {
		riskLevel: 'read',
		description:
			'Returns the counts for successful and failed sign-on actions as well as a count for password resets over a designated period of time. If a `startDate` and `endDate` filtering parameter is not specified, the request returns all user activity information for the past 30 days. To fine-tune the result data, you can specify a SCIM filtering expression to designate specific date ranges and sample sizes. In the sample, the SCIM filter (URL-encoded) returns data showing the user-activities that occurred from a `startDate` of "2018-02-17" to an `endDate` of "2018-02-23". Note: If your `startDate` and `endDate` filter values are less than or equal to five days, then the result data defaults to a `sampleSize` value of `HOURS`. The response data shows the collected event list for each hour interval. Needs the PingOne permission `audit_reporting:read:activity`.',
	},
	'users.agreementConsents.accept': {
		riskLevel: 'destructive',
		description:
			'Gives the actor the ability to accept an agreement for the specified user. This operation uses the `application/vnd.pingidentity.consent.accept+json` custom content type in the request header. The request body specifies the language ID and the revision ID associated with the agreement ID specified in the request URL. The request also supports the `consentedAt` property to designate the timestamp to set for the time of consent. If this property is not provided, a value of `Date.now` is used by default. Note: For information about importing external consents into PingOne, refer to Migrate existing external agreement consents to PingOne. Needs the PingOne permission `agreements:create:userConsent`.',
	},
	'users.agreementConsents.get': {
		riskLevel: 'read',
		description:
			"To get the user's current agreement consent state for one specific agreement, this call returns the user's current agreement consent state for the agreement resource with the ID specified in the request URL. Needs the PingOne permission `agreements:read:userConsent`.",
	},
	'users.agreementConsents.list': {
		riskLevel: 'read',
		description:
			"Returns the current agreement consent state for all of a user's agreement consents. Needs the PingOne permission `agreements:read:userConsent`.",
	},
	'users.agreementConsents.revoke': {
		riskLevel: 'destructive',
		description:
			'Gives the actor the ability to revoke an agreement for the specified user. This operation uses the `application/vnd.pingidentity.consent.revoke+json` custom content type in the request header. This operation resets the agreement consent state to `PENDING`. Needs the PingOne permission `agreements:delete:userConsent`.',
	},
	'users.applicationRoles.create': {
		riskLevel: 'destructive',
		description:
			'Assigns an application role specified by its ID in the request body to the user specified in the request URL. Needs the PingOne permission `applicationRoles:create:applicationRoleAssignment`.',
	},
	'users.applicationRoles.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the application role assignment specified by its ID in the request URL. The role assignment is deleted only for the actor identified in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `applicationRoles:delete:applicationRoleAssignment`.',
	},
	'users.applicationRoles.list': {
		riskLevel: 'read',
		description:
			"Users in PingOne can be assigned one or more application roles. This call returns the list of roles assigned to the user identified by the user's ID in the request URL. Needs the PingOne permission `applicationRoles:read:applicationRoleAssignment`.",
	},
	'users.checkPassword': {
		riskLevel: 'destructive',
		description:
			"Checks the `password` attribute value provided in the request body against the current password. This operation uses the `application/vnd.pingidentity.password.check+json` custom content type in the request header. The `password` value in the request body is checked against the user's current password. If the password is checked successfully, and the password `status` is `OK`, `MUST_CHANGE_PASSWORD`, or `PASSWORD_EXPIRED`, a 200 OK message is returned. If the password `status` is `NO_PASSWORD` or `PASSWORD_LOCKED_OUT`, the response returns a `400 BAD REQUEST` message. When a user exceeds the password policy's maximum failed attempts, a `PASSWORD.LOCKED` event is generated on the last password check failure. Note: Users who authenticate with an authoritative identity provider cannot perform any self-service actions on passwords.",
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			"Adds a new user resource to the specified environment. This operation does not support an attribute to set the new user's password. To create a user and set the password, refer to Import a user. For information about setting a user's password after creating the new user, refer to Set password. New users must be assigned to the default population for the environment, if one exists, and if the population ID is not provided in the request. The request must also set a value for the `username` attribute. The `username` value is case-insensitive, and must be unique to an environment (spanning populations). Access to populations is determined by roles. It's possible that `username` conflicts may arise, if you or your worker application attempt to create a user that exists in a population to which you have no access.",
	},
	'users.credentialOffers.create': {
		riskLevel: 'destructive',
		description:
			"After a user registers and authenticates with the credential issuer, they can request verifiable credentials. The first step in OpenID4VCI credential issuance is to request verifiable credentials from the issuer using this call. This endpoint is typically invoked by the user's wallet. A credential offer is valid for 30 minutes. Needs the PingOne permission `credentialsIssuance:create:openid4vciOffer`.",
	},
	'users.credentialOffers.get': {
		riskLevel: 'destructive',
		description:
			'After a user registers and authenticates with the credential issuer, they can request verifiable credentials. The first step in OpenID4VCI credential issuance is to POST a request for verifiable credentials from the issuer. The response to that request includes a link to retrieve the same information using this this call. A credential offer is valid for 30 minutes. Needs the PingOne permission `credentialsIssuance:read:openid4vciOffer`.',
	},
	'users.credentials.create': {
		riskLevel: 'destructive',
		description:
			'Creates a user credential from a managed credential type. This request requires a `credentialType.id` with a `management.mode` of `MANAGED` in the body. Needs the PingOne permission `credentialsIssuance:create:credentials`.',
	},
	'users.credentials.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified user credential from the specified user in the specified environment. This request allows administrators to reissue automated credentials, credentials created from a credential type with a `management.mode` of `AUTOMATED` and issued by an issuance rule, that were previously revoked by a client, which prevents a credential from matching an issuance rule. This enables users to receive the credential again without recreating their PingOne user account. Deleting an issuance-rule-issued credential triggers automatic reissuance if the user still matches the issuance rule filter. This applies if the deleted credential has been revoked or not. After calling this DELETE request, reissuance is not instantaneous.',
	},
	'users.credentials.get': {
		riskLevel: 'read',
		description:
			'Returns the specified credential issued to the user. Needs the PingOne permission `credentialsIssuance:read:credentials`.',
	},
	'users.credentials.getWallet': {
		riskLevel: 'read',
		description:
			'Returns one of the digital wallets provisioned with the specified credential for the specified user. Unlike Read one user credential wallets, this request does not have a wallet equivalent. Needs the PingOne permission `credentialsIssuance:read:credentials`.',
	},
	'users.credentials.list': {
		riskLevel: 'read',
		description:
			'Returns all of the credentials issued to the specified user. Needs the PingOne permission `credentialsIssuance:read:credentials`.',
	},
	'users.credentials.listWallets': {
		riskLevel: 'read',
		description:
			'Returns all of the digital wallets provisioned with the specified credential for the specified user. Needs the PingOne permission `credentialsIssuance:read:credentials`.',
	},
	'users.credentials.revoke': {
		riskLevel: 'destructive',
		description:
			'Revokes the specified user credential. Note: This request requires a Content-Type header with the specific value: `application/vnd.pingidentity.validations.revokeCredential+json`. This request requires no body and ignores any submitted. Needs the PingOne permission `credentialsIssuance:update:credentials`.',
	},
	'users.credentials.update': {
		riskLevel: 'destructive',
		description:
			'Adds or modify a field value in the specified user credential. Changing `expiresAt` causes revocation of the credential on that date. Changing `notification.template` affects only this specific credential for its life span. Needs the PingOne permission `credentialsIssuance:update:credentials`.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'To delete a user resource from the directory, you need to specify the environment and user IDs. The sample shows this call to remove the specified user resource from the directory. For successful delete operations, a `204 NO CONTENT` message is returned by the request. Note: To provide a user self-service delete functionality, use Delete linked account. Needs the PingOne permission `dir:delete:user`.',
	},
	'users.deleteIdentityAssurance': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'You remove all identity assurance claims for a specified user in a specified environment with this call.',
	},
	'users.devices.activate': {
		riskLevel: 'destructive',
		description:
			"Devices with a `status` of `ACTIVATION_REQUIRED` are activated using a valid one-time password (OTP). The OTP is sent to the phone number or email address specified in the device resource's properties. The sample shows this call to activate the device specified in the request URL. This operation uses the `application/vnd.pingidentity.device.activate+json` custom content type in the request header to specify the activation action. When the activation action is completed successfully, the response returns a `200 OK` message and the device `status` property is changed to `ACTIVE`. Needs the PingOne permission `mfa:update:device`. The reference documents these request shapes: FIDO2; OATH token; PingID desktop.",
	},
	'users.devices.block': {
		riskLevel: 'destructive',
		description:
			'Blocks a specific MFA user device. Needs the PingOne permission `mfa:update:device`.',
	},
	'users.devices.create': {
		riskLevel: 'destructive',
		description:
			'This example uses a this call to create a remembered device. Needs the PingOne permission `mfa:create:createTestDevice`, `mfa:create:device`. The reference documents these request shapes: Create MFA user device (FIDO2); Create MFA user device (OATH token); Create MFA user device (PingID desktop); Create MFA user device (SMS); Create MFA user device (TOTP); Create MFA user device (WhatsApp); Create MFA user device (email); Create MFA user device (voice); Create MFA user device for testing; Create remember me device.',
	},
	'users.devices.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Devices are deactivated by deleting the device. The sample shows this call to remove the device specified in the request URL. When the device is removed successfully, the response returns a `204 Successfully deleted` message. Note: If devices are ordered and the default device is deleted, the second device on the order list becomes the default device. For more information, refer to Setting device order. Needs the PingOne permission `mfa:delete:device`.',
	},
	'users.devices.get': {
		riskLevel: 'read',
		description:
			'Returns information about the specified device. Needs the PingOne permission `mfa:read:device`.',
	},
	'users.devices.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all device resources associated with the specified user. If a device is inactive, the `status` property is set to `ACTIVATION_REQUIRED` and the `_links` property includes the `activate` link. The response shows data for an inactive device. Note: If devices are ordered, `GET /environments/{envID}/users/{userID}/devices` returns the devices in their current order, with the default device listed first. If devices are not ordered, the device list returned by `GET /environments/{envID}/users/{userID}/devices` does not reflect any order. For more information, refer to Setting device order. The results from this operation can be filtered and expanded. For more information, refer to Filtering result data and Expanding result data. Needs the PingOne permission `mfa:read:device`.',
	},
	'users.devices.resendPairingCode': {
		riskLevel: 'destructive',
		description:
			'For situations where a user did not receive the one-time passcode (OTP) that was sent for pairing a device, you can resend the OTP. The URL to use is: `{apiPath}/v1/environments/{envID}/users/{userID}/devices/{deviceID}` Set the `Content-Type` header to `application/vnd.pingidentity.device.sendActivationCode+json` `{deviceID}` in the URL is the ID that was returned in the initial request to create the MFA device. Nothing needs to be included in the body of the request. Needs the PingOne permission `mfa:update:device`.',
	},
	'users.devices.resetOrder': {
		riskLevel: 'destructive',
		description:
			"The operation this call with required header `Content-type: application/vnd.pingidentity.devices.order.remove+json` removes the ordering on a user's active devices. With the execution of this operation, the user no longer has a default device. For more information, refer to Setting device order. Needs the PingOne permission `mfa:delete:device`.",
	},
	'users.devices.sendLogs': {
		riskLevel: 'write',
		description:
			"Issues a request for logs from a user's native device. This operation can only be used with devices with a `type` of `MOBILE`. The value of `expiresAt` is set at 24 hours from the time of the request for the logs. When the user connects to the app, it sends the logs and the status changes from `PENDING` to `RECEIVED`. `expiresAt` is reset when the logs are sent, or when the system date reaches the request's expiry time. Needs the PingOne permission `mfa:update:device`.",
	},
	'users.devices.setOrder': {
		riskLevel: 'destructive',
		description:
			"The operation this call with required header `Content-type: application/vnd.pingidentity.devices.reorder+json` explicitly orders a user's active devices according to the request body. The device listed first becomes the default device. After you set the device order, subsequently activated devices are appended to the end of the order list. You can reorder devices with this operation as many times as needed. For more information, refer to Setting device order. Needs the PingOne permission `mfa:update:device`.",
	},
	'users.devices.unblock': {
		riskLevel: 'destructive',
		description:
			'Unblocks a blocked MFA user device. Needs the PingOne permission `mfa:update:device`.',
	},
	'users.devices.unlock': {
		riskLevel: 'destructive',
		description:
			'After the number of failed authentication attempts exceeds the defined maximum number, the relevant device is locked out for the waiting period defined in the MFA settings. Use this call to unlock the device and reset the failed attempts counter before the period has elapsed, you can use the endpoint Needs the PingOne permission `mfa:update:device`.',
	},
	'users.devices.updateNickname': {
		riskLevel: 'write',
		description:
			'The operation this call updates `nickname`, the only mutable property for a device. Needs the PingOne permission `mfa:update:device`.',
	},
	'users.digitalWallets.create': {
		riskLevel: 'write',
		description:
			'Creates a digital wallet for the specified user in the specified environment. A request body is required to create a digital wallet. Needs the PingOne permission `credentialsIssuance:create:digitalWallet`.',
	},
	'users.digitalWallets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the specified digital wallet from the specified user in the specified environment. Needs the PingOne permission `credentialsIssuance:delete:digitalWallet`.',
	},
	'users.digitalWallets.get': {
		riskLevel: 'read',
		description:
			'Returns the specified digital wallet for the specified user in the specified environment. Needs the PingOne permission `credentialsIssuance:read:digitalWallet`.',
	},
	'users.digitalWallets.list': {
		riskLevel: 'read',
		description:
			'Returns all the digital wallets for the specified user in the specified environment. Needs the PingOne permission `credentialsIssuance:read:digitalWallet`.',
	},
	'users.digitalWallets.listCredentials': {
		riskLevel: 'read',
		description:
			'Returns all of the credentials provisioned to the specified digital wallet has been for the specified user. Needs the PingOne permission `credentialsIssuance:read:credentials`.',
	},
	'users.digitalWallets.update': {
		riskLevel: 'write',
		description:
			'Updates a digital wallet for a specified user in the specified environment. A request body is required to update a digital wallet app. Needs the PingOne permission `credentialsIssuance:update:digitalWallet`.',
	},
	'users.forcePasswordChange': {
		riskLevel: 'destructive',
		description:
			"Forces a reset of the password identified by the user ID and environment ID without the administrator supplying a password. The header requires a content type of `application/vnd.pingidentity.password.forceChange`. The request body is empty. When this request successfully executes, the user's password `status` attribute value is changed to `MUST_CHANGE_PASSWORD`. The users existing password is unaffected. This operation doesn't allow for a self-change reset of the password. Instead, the user must change their password on their next sign on. Note: For an administrative reset, the password becomes unlocked, but other account lockout mechanisms are not unlocked. For example, if the account has been locked through an explicit `application/vnd.pingidentity.account.lock+json` request on the user, the account will still be locked after administrative reset.",
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'To get data for a single user resource, this call returns data only for the user resource with the ID specified in the request URL. Needs the PingOne permission `dir:read:groupMembership`, `dir:read:user`. The reference documents these request shapes: Read all group IDs for user; Read all group names for user; Read user by ID.',
	},
	'users.getEnabled': {
		riskLevel: 'read',
		description:
			"When a new user resource is created, the value specified for the `enabled` attribute determines the user's ability to authenticate. If the `enabled` attribute is omitted from the `POST` request, the value is set to `true` by default. For existing users, you can use this call to check whether the specified user is enabled or disabled. Needs the PingOne permission `dir:read:user`.",
	},
	'users.getIdentityAssurance': {
		riskLevel: 'read',
		description:
			"You retrieve the identity assurance claims for a specified user in a specified environment with this call. This operation returns the identity assurance claims associated with the specified user, providing information about the methods used for identity proofing, the level of assurance achieved, and any relevant attributes or claims related to the user's identity.",
	},
	'users.getIdentityProvider': {
		riskLevel: 'read',
		description:
			'To get data on the authoritative identity provider associated with a single user resource, this call returns the identity provider data only for the user resource with the ID specified in the request URL. Note: When the actor is self and the `identityProvider` attribute is not included in any provided read scope (for example, `p1:read:user*`), a 403 status is returned. Needs the PingOne permission `dir:read:user`.',
	},
	'users.getMfaBypass': {
		riskLevel: 'read',
		description:
			'Checks whether the specified user can currently bypass MFA: this call Note that the response includes both a boolean field that indicates whether MFA can currently be bypassed and the end date for the bypass period. If the user does not currently have bypass status, the response does not contain either of these fields.',
	},
	'users.getMfaEnabled': {
		riskLevel: 'read',
		description:
			"When a new user resource is created, the `mfaEnabled` attribute that controls the user's ability to use multi-factor authentication is set to `false` by default. For existing users, you can use this call to check whether the specified user is enabled or disabled.",
	},
	'users.getPasswordState': {
		riskLevel: 'read',
		description:
			"You can check the current status of a user's password to determine whether the password is active or expired. You can also check the number of password-attempt failures remaining before the account is locked. This call returns information about the user's password state. Note: Users who authenticate with an authoritative identity provider (the identity provider has a `registration.population.id` value set) cannot perform any self-service actions on passwords. Needs the PingOne permission `dir:read:userPassword`.",
	},
	'users.getPopulation': {
		riskLevel: 'read',
		description:
			'Returns the population setting for the user resource with the ID specified in the request URL. Needs the PingOne permission `dir:read:population`.',
	},
	'users.getSyncedRule': {
		riskLevel: 'read',
		description:
			'Returns the synchronization status of the specified identity propagation rule for the user in the specified environment. Needs the PingOne permission `osmosis:read:rule`.',
	},
	'users.getVerifyStatus': {
		riskLevel: 'read',
		description:
			"Retrieves a user's PingOne Verify status (`verifyStatus`): `NOT_INITIATED`, `ENABLED` or `DISABLED`, which says whether the user can start identity verification transactions.",
	},
	'users.groups.add': {
		riskLevel: 'destructive',
		description:
			"Directly adds one user to a specified group. The group ID is indicated in the body of the request. For more information on adding users to groups, refer to Group membership. Note: If a user is a member of a group that is added to a population, changing the user's population will remove the user from that group. Additionally, if a user's population changes, they are also removed from any group in this population in which they are a member. For more information about groups, refer to Groups. Admins cannot add or remove themselves from a a group with admin roles. Needs the PingOne permission `dir:create:groupMembership`.",
	},
	'users.groups.get': {
		riskLevel: 'read',
		description:
			'Returns one group that the specified user is a member of. For more information about groups, refer to Groups. Needs the PingOne permission `dir:read:groupMembership`.',
	},
	'users.groups.list': {
		riskLevel: 'read',
		description:
			'Returns all groups that the specified user is a member of. For more information about groups, refer to Groups. Needs the PingOne permission `dir:read:groupMembership`.',
	},
	'users.groups.remove': {
		riskLevel: 'destructive',
		description:
			'Removes one user from a group. You can use this operation on users that were directly added to the group with POST {apiPath}/v1/environments/{envID}/users/{userID}/memberOfGroups. You cannot use this operation to remove users that were indirectly added to the group with the `userFilter` property. For more information, refer to Group membership. For more information about groups, refer to Groups. Needs the PingOne permission `dir:delete:groupMembership`.',
	},
	'users.import': {
		riskLevel: 'destructive',
		description:
			"The import users operation gives privileged applications the ability to create a new user and set the user's password. Needs the PingOne permission `dir:create:user`. The reference documents these request shapes: import; import external password.",
	},
	'users.invite': {
		riskLevel: 'destructive',
		description:
			"Sends an admin registration invitation to a user. A new user resource is created in the environment that's specified by the ID in the request URL. The Content-Type in the request header is set to `application/vnd.pingidentity.user.invite+json`. In the request body: A unique value is required for the `email` attribute. The invited user will receive an invitation email at the specified email address. This value will be used as the user's username.; The `population.id` is optional unless the environment has no default population, and the actor is associated with no population. When specified, it's possible that email conflicts may arise if you or your worker application attempt to create a user that exists in a population to which you do not have access.; A value is required for the `family` and `given` name properties.",
	},
	'users.linkedAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Creates a linked account to an external identity provider for the user resource with the ID specified in the request URL. This operation uses the `application/vnd.pingidentity.account.link+json` custom content type in the request header, and it must specify the `identityProvider.Id` and the `externalId` for the user account in the request body. The request body can also specify an optional list of user attributes to update during the account linking action. Needs the PingOne permission `dir:create:userLinkedAccounts`.',
	},
	'users.linkedAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'A linked account is the connection between a user and an external identity provider. The following sample shows this call to delete the linked account specified by its ID in the request URL. The linked account is deleted for the user identified in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Note: Users who authenticate with an authoritative identity provider cannot self-service delete their linked accounts. Their `user.identityProvider.id` attribute is not `null` and their `user.identityProvider.type` attribute is not `PING_ONE`. Needs the PingOne permission `dir:delete:userLinkedAccounts`.',
	},
	'users.linkedAccounts.get': {
		riskLevel: 'read',
		description:
			'A linked account is the connection between a user and an external identity provider. To get information about one linked account associated with a single user resource, this call returns the linked account information for the linked account resource specified in the request URL. This request also supports the `expand=identityProviders` filter to show details about the external identity provider associated with this linked account resource. Note: Users who authenticate with an authoritative identity provider cannot self-service read their linked accounts. Their `user.identityProvider.id` attribute is not `null` and their `user.identityProvider.type` attribute is not `PING_ONE`. Needs the PingOne permission `dir:read:userLinkedAccounts`.',
	},
	'users.linkedAccounts.list': {
		riskLevel: 'read',
		description:
			'A linked account is the connection between a user and an external identity provider. To get the linked accounts associated with a single user resource, this call returns the linked accounts for the user resource with the ID specified in the request URL. This request supports the `expand` filter parameter on the `identityProviders` attribute so that you can see details about the external identity provider associated with each linked account. Note: Users who authenticate with an authoritative identity provider cannot self-service read their linked accounts. Their `user.identityProvider.id` attribute is not `null` and their `user.identityProvider.type` attribute is not `PING_ONE`. Needs the PingOne permission `dir:read:userLinkedAccounts`.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all user resources, the total user `count`, and number of users on a page in the `size` value. Needs the PingOne permission `dir:read:groupMembership`, `dir:read:user`. The reference documents these request shapes: Read all users in a group; Read all users in a group with other user attribute; Read all users in multiple groups; Read user or users.',
	},
	'users.listSyncedRules': {
		riskLevel: 'read',
		description:
			'Returns a list of the synchronization status of all identity propagation rules for the user in the specified environment. Needs the PingOne permission `osmosis:read:rule`.',
	},
	'users.lockAccount': {
		riskLevel: 'destructive',
		description:
			"The this call is called by an administrator or an application to lock a user's account. This operation uses the `application/vnd.pingidentity.account.lock+json` custom media type as the content type in the request header. The sample shows the `POST /environments/{envID}/users/{userID}` operation to lock an account for the user identified by the user ID and environment ID. This operation takes an optional `unlockAt` property to include a timestamp that specifies when the user account will be unlocked automatically. If `unlockAt` is not set or is in the past, the user account is not locked. This `POST` request returns a `200 OK` message when successful and generates a `USER.LOCKED` event. When `unlockAt` expires, the user is unlocked but this action does not generate a `USER.UNLOCKED` event. Needs the PingOne permission `dir:lock:userAccount`.",
	},
	'users.matchIdentityRecord': {
		riskLevel: 'destructive',
		description:
			'Compares unverified name, given name, family name, birth date, or address with corresponding values from one or more verified sources. The service returns a raw score and confidence level of the match. Needs the PingOne permission `idverifications:create:identityRecordMatching`.',
	},
	'users.oathTokens.resync': {
		riskLevel: 'write',
		description:
			'Resyncs an OATH token paired with a user by including the OATH token ID and the user ID in the URL: `{apiPathTest}/environments/{envID}/users/{userID}/oathTokens/{oathTokenID}`. The token ID to include in the URL is the value that was returned in the `id` field of the response when the OATH token was created. You can resync a token by providing two OTPs in the body of the request, or by sending two requests, each containing a single OTP. In both cases, the OTPs you provide must be consecutive (in terms of counters for HOTP, and in terms of time steps for TOTP). The Content-Type header must be set to `application/vnd.pingidentity.device.resync+json`. Needs the PingOne permission `mfa:update:oathToken`.',
	},
	'users.oauthConsents.get': {
		riskLevel: 'read',
		description:
			'Returns information about the specified OAuth scope consent resource specified by its ID in the request URL. Needs the PingOne permission `agreements:read:oauthConsent`.',
	},
	'users.oauthConsents.list': {
		riskLevel: 'read',
		description:
			'Returns the OAuth scope consents for the specified user. Needs the PingOne permission `agreements:read:oauthConsent`.',
	},
	'users.oauthConsents.record': {
		riskLevel: 'destructive',
		description:
			'Creates an OAuth scope consent for the specified user. This operation uses the `application/vnd.pingidentity.consent.accept+json` custom content type in the request header. Needs the PingOne permission `agreements:create:oauthConsent`.',
	},
	'users.oauthConsents.revoke': {
		riskLevel: 'destructive',
		description:
			'Gives the actor the ability to revoke an OAuth scope consent for the specified user. This operation uses the `application/vnd.pingidentity.consent.revoke+json` custom content type in the request header. Needs the PingOne permission `agreements:update:oauthConsent`.',
	},
	'users.pairingKeys.create': {
		riskLevel: 'destructive',
		description:
			'Adds a pairing key to the specified user resource. Use the `applications` to provide a list of native application IDs that can be used with this pairing key. Leave `applications` as an empty collection to allow all available native applications in the environment to be used. Note: If you create a pairing key that is shared by multiple applications, but have defined different pairing key lifetimes for the different applications, all the applications using the pairing key will use the most strict setting that you specified for key lifetime (shortest time). Only native applications that have `bundleId` or `packageName`, and are associated with `pushCredentials` are considered available in this context. Such applications should represent native applications that exist in the Apple or Google applications store. Needs the PingOne permission `mfa:create:pairingKey`.',
	},
	'users.pairingKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the pairing key specified in the request URL. When the pairing key is removed successfully, the response returns a `204 Successfully deleted` message. Needs the PingOne permission `mfa:delete:pairingKey`.',
	},
	'users.pairingKeys.get': {
		riskLevel: 'destructive',
		description:
			'The sample shows this call return information about the pairing key resource specified by its ID in the request URL. Needs the PingOne permission `mfa:read:pairingKey`.',
	},
	'users.patchOperations': {
		riskLevel: 'destructive',
		description:
			'Updates attribute properties using a JSON array in the request body. The operation uses the `application/vnd.pingidentity.user.scim.patch+json` custom content type in the request header, and the request body must contain the `Operations` property with an array as its value. The `Operations` property specifies the type of update operation in the `Operations.op` attribute. Options for this attribute include `add`, `replace`, and `remove`. The `Operations.path` attibute specifies the user schema property to modify in the PATCH. The `Operations.value` attribute specifies the new value for the modified user schema property. Note: The behavior of this PATCH operation follows rules as specified by the Internet Engineering Task Force (IETF) for modifying resources with PATCH. For more information, refer to section 3.5.2 of RFC 7644: System for Cross-domain Identity Management: Protocol.',
	},
	'users.recoverPassword': {
		riskLevel: 'destructive',
		description:
			'The this call is called to recover a forgotten password and set a new password. The request body requires the `recoveryCode` and `newPassword` attributes. This operation uses the `application/vnd.pingidentity.password.recover+json` custom media type as the content type in the request header. The sample shows the `POST /environments/{envID}/users/{userID}/password` operation to recover a password for the user identified by the environment ID and user ID. Note: The password reset failure count is set at five (5) failed attempts with a given code. After five failed attempts, the response returns a `Maximum password recovery failures exceeded` error message. Initiating another password recovery process resets the failure count and allows the API to be called again. The new password recovery process starts by calling the Send (resend) recovery code endpoint.',
	},
	'users.replace': {
		riskLevel: 'destructive',
		description:
			'Updates existing attribute properties. For `PUT` requests, the update operation removes any existing attribute property values omitted from the request body. The recommended way to construct a `PUT` request is to perform a `GET` first and then use the response body to construct the `PUT` request body with your property value modifications. The response data shows the updates for all attribute values specified in the request body. Users who are not authenticating with PingOne must be assigned an identity provider with the `identityProvider.id` attribute. If `identityProvider.id` is not provided, PingOne is set as the default identity provider. The `identityProvider.type` value is read-only, and its value is dependent on the value of `identityProvider.id`. If `identityProvider.id` is not provided, the default value of `identityProvider.type` is `PING_ONE`.',
	},
	'users.resendInvite': {
		riskLevel: 'destructive',
		description:
			"Re-sends an admin invitation. The `userId` of the recipient user is specified in the request URL. The ``Content-Type`in the request header is set to `application/vnd.pingidentity.user.invite+json``. In the request body: An optional invite `expirationMinutes` value may be set. If left blank, the default value is 60. If successful, the response returns a `201 Created` message and the user resource's property data. A new admin registration invitation and `inviteCode` is generated and sent to the user's provided email address. Previous `inviteCode` values are invalidated. Needs the PingOne permission `dir:invite:user`.",
	},
	'users.resetNotificationQuota': {
		riskLevel: 'write',
		description:
			'Resets the daily notification quotas for a specific user. This resets the quotas for the user for all notification policies. Needs the PingOne permission `notifications:reset:userQuota`.',
	},
	'users.resetPassword': {
		riskLevel: 'destructive',
		description:
			"Password update requests are structured differently based on whether the password update is a self change or an administrative change. The this call is called in both cases, but the request body for the self-change operation requires a value for the `currentPassword` attribute while this administrative-change operation does not. Both operations use `application/vnd.pingidentity.password.reset+json` as the content type in the request header. When successful, it returns a `200 OK` message, generates a `USER.UNLOCKED` event, and resets the MFA lockout counter if the user's account was not already locked by MFA. Note: For an administrative reset, the password becomes unlocked, but other account lockout mechanisms are not unlocked.",
	},
	'users.roleAssignments.create': {
		riskLevel: 'destructive',
		description:
			"You can manage the roles assigned to specific users. When you assign a role to a user, you provide the attribute values required to identify the role and designate the role assignment scope for this user. The sample shows this call to create the role assignment for the user in the specified environment resource. The request URL identifies the environment ID and user ID. The request body specifies the `role.id` and the `scope` attribute values. Refer to Roles for the types of roles available, and how to get the associated role IDs. For example, if you want to assign an admin user one or more of PingOne's built-in admin roles, call Read all built-in admin roles, and search the response for the Built-in admin role you want to assign. The `scope` attribute provides the resource ID and resource type to designate the role assignment scope associated with this actor.",
	},
	'users.roleAssignments.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the role assignment specified by its ID in the request URL. The role assignment is deleted only for the actor identified in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `permissions:update:userRoleAssignments`.',
	},
	'users.roleAssignments.get': {
		riskLevel: 'read',
		description:
			"Returns the specific role assignment assigned to the user identified by the user's ID. Needs the PingOne permission `permissions:read:userRoleAssignments`.",
	},
	'users.roleAssignments.list': {
		riskLevel: 'read',
		description:
			"Users in PingOne can be assigned one or more roles. You can view the roles assigned to a specific user, and you can view the role assignment scopes that define the limitations of each role. This call returns the list of roles assigned to the user identified by the user's ID. To see the name of the role and the permissions associated with each assigned role, use the `expand=role` query parameter to include this data in the response (`GET /environments/{envID}/users/{userID}/roleAssignments?expand=role`). Needs the PingOne permission `permissions:read:userRoleAssignments`.",
	},
	'users.sendEmailVerification': {
		riskLevel: 'destructive',
		description:
			"Initiates email verification by sending a code to the user's email. The verification code expires after 24 hours and only the last code sent is valid. The request body requires the `notificationType` attribute indicating whether the person sending the request is an `admin` or `user`. This operation uses the `application/vnd.pingidentity.user.emailVerification.send+json` custom content type in the request header. Refer also to Send/resend user verification code. Needs the PingOne permission `dir:verify:user`.",
	},
	'users.sendPasswordRecoveryCode': {
		riskLevel: 'destructive',
		description:
			"The this call is called to recover a forgotten password. It sends a one-time-password (OTP) that is used to reset the password. The OTP is a randomly generated (not configurable) eight-character alphanumeric string (case-insensitive) sent to the user's email address, and the code is valid for five minutes. This operation uses the `application/vnd.pingidentity.password.sendRecoveryCode+json` custom media type as the content type in the request header. Note: This operation cannot be used if the user is disabled or if the password status is `NO_PASSWORD` or `PASSWORD_LOCKED_OUT`. The sample shows the `POST /environments/{envID}/users/{userID}/password` operation to recover a password for the user identified by the environment ID and user ID.",
	},
	'users.sendVerificationCode': {
		riskLevel: 'destructive',
		description:
			'If the user loses or did not receive the verification code, a new verification code can be sent using this call. For the code resend operation, the `application/vnd.pingidentity.user.sendVerificationCode+json` custom content type is required in the request header. Upon success, a new verification code is sent and the `lifecycle.status` property of the user is set to `VERIFICATION_REQUIRED`. Refer also to Send email verification (code). Needs the PingOne permission `dir:verify:user`.',
	},
	'users.sessions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a single session for the specified user and environment. The session to be deleted cannot be the current session. Needs the PingOne permission `authn:delete:sessions`.',
	},
	'users.sessions.get': {
		riskLevel: 'read',
		description:
			'Returns a single session for the specified user and environment. The session information returned includes session location, date, browser, operating system, and device information. Needs the PingOne permission `authn:read:sessions`.',
	},
	'users.sessions.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all sessions for the specified user and environment, in descending order based on the session date. The session information returned includes session location, date, browser, operating system, and device information. A maximum of 10 sessions per user is retained. The expired sessions are returned to the maximum of 10 sessions. The oldest session is dropped when the maximum is reached. Needs the PingOne permission `authn:read:sessions`.',
	},
	'users.setEnabled': {
		riskLevel: 'destructive',
		description:
			"You can modify the user's `enabled` attribute value by calling this call. The sample shows the `PUT /environments/{envID}/users/{(userID}}/enabled` operation to disable the user resource's ability to authenticate. Needs the PingOne permission `dir:update:userEnabled`.",
	},
	'users.setGatewayPassword': {
		riskLevel: 'destructive',
		description:
			"Configures a user to use the LDAP gateway as the password authority when the user already exists in PingOne. This operation uses the `application/vnd.pingidentity.password.setGateway+json` custom media type as the content type in the request header. Note: In the LDAP gateway configuration, the `userTypes.passwordAuthority` property specifies the password authority. If `LDAP` is the password authority, then PingOne does not migrate the password to the PingOne directory. The user's password is removed from PingOne, and credential validation requests are sent to the LDAP directory through the LDAP gateway. The user's password state is set as `EXTERNAL`. If `PING_ONE` is the password authority, and the user's password is not set, then the user's password is migrated from the LDAP directory to PingOne the next time the user signs on.",
	},
	'users.setMfaBypass': {
		riskLevel: 'destructive',
		description:
			'Defines a period during which the specified user can bypass MFA: this call The request takes a single parameter, `bypassMFAEnabledUntil`, which is used to set the date and time at which the bypass period is to end. The date format used in the example is the only date format that can be used. Note that the response includes both a boolean field that indicates whether MFA can currently be bypassed and the end date for the bypass period.',
	},
	'users.setMfaEnabled': {
		riskLevel: 'destructive',
		description:
			'You can enable multi-factor authentication by setting `mfaEnabled` to `true` with POST create user, POST create user (import), or PUT Update User MFA Enabled. You cannot update `mfaEnabled` with PUT update user or PATCH update user.',
	},
	'users.setPassword': {
		riskLevel: 'destructive',
		description:
			'Sets a password for the user identified by the user ID and environment ID. This is most often used when the password is being imported from an external identity provider, and you want to retain the password in PingOne. This operation uses the `application/vnd.pingidentity.password.set+json` custom media type as the content type in the request header. Needs the PingOne permission `dir:set:userPassword`.',
	},
	'users.setPasswordValue': {
		riskLevel: 'destructive',
		description:
			"Sets a password for the user identified by the user ID and environment ID. This operation uses the `application/vnd.pingidentity.password.setValue+json` custom media type as the content type in the request header. Unlike the PUT update password (set) endpoint, the password value is not required in this request body. When the value is not provided, the user's password is unset. This leaves the user's password state in either `NO_PASSWORD` or, if they have an external gateway configured, `EXTERNAL`. In the request body, the `forceChange` value specifies whether the user must change the current password on the next login. If `forceChange` is set to true, the status attribute value is changed to `MUST_CHANGE_PASSWORD`. If `forceChange` is omitted from the request, its value is set to `false` by default, and the status attribute value is set to `OK`.",
	},
	'users.unlockAccount': {
		riskLevel: 'destructive',
		description:
			"The this call is called by an administrator or an application to unlock a user's account. This operation uses the `application/vnd.pingidentity.account.unlock+json` custom media type as the content type in the request header. The sample shows the `POST /environments/{envID}/users/{userID}` operation to unlock an account for the user identified by the user ID and environment ID. This `POST` request does not require any attribute values in the request body. It returns a `200 OK` message when successful, generates a `USER.UNLOCKED` event, and resets the MFA lockout counter if the user's account was locked. Needs the PingOne permission `dir:unlock:userAccount`.",
	},
	'users.unlockPassword': {
		riskLevel: 'destructive',
		description:
			"The this call is called by an administrator or an application to unlock a user's password. This operation uses the `application/vnd.pingidentity.password.unlock` custom media type as the content type in the request header. The sample shows the `POST /environments/{envID}/users/{userID}/password` operation to unlock a password for the user identified by the user ID and environment ID. This `POST` request does not require any attribute values in the request body. It returns a `200 OK` message when successful, generates a `PASSWORD.UNLOCKED` event, and resets the MFA lockout counter if the user's account was not already locked by MFA. Note: If the password lockout is the only reason for an account lockout, and the password unlock action causes the account to become unlocked, this event will also result in a `USER.UNLOCKED` event. Needs the PingOne permission `dir:unlock:userPassword`.",
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			'Updates existing user properties. For the `PATCH` operation, the update operation targets only those attributes specified in the request body. Attributes omitted from the request body are not updated or removed. If the user does not have update access to an attribute, a `403 Forbidden` error is returned if an update is attempted for that attribute. All values for attributes with `multiValued` set to true are replaced with the provided data. For example, if a user has the following data set for the `locales` attribute:',
	},
	'users.updateIdentityProvider': {
		riskLevel: 'destructive',
		description:
			'Updates the identity provider for the specified user. To set the identity provider to PingOne, call this operation with no payload (an empty request body). Note: When the actor is self, a 403 status is returned and no change to the authoritative identity provider is persisted. Needs the PingOne permission `dir:update:user`.',
	},
	'users.updatePopulation': {
		riskLevel: 'destructive',
		description:
			'To move a user from one population to another, you need to know the ID of the new population resource to associate with the user. To retrieve the list of all population IDs for a specified environment, you can call this call method. The sample shows the `PUT /environments/{envID}/users/{userID}/population` operation to associate the user with the different population. In the request body, the `id` attribute value is the population ID for the new population to associate with the user. Needs the PingOne permission `dir:update:population`.',
	},
	'users.updateVerifyStatus': {
		riskLevel: 'write',
		description:
			"Sets a user's PingOne Verify status. Send `verifyStatus` as `ENABLED` to let the user start identity verification transactions or `DISABLED` to stop them.",
	},
	'users.verify': {
		riskLevel: 'write',
		description:
			"Action verifies the user account. The request body requires the `verificationCode` attribute identifying the verification code sent to the user's email address to check the account. This operation uses the `application/vnd.pingidentity.user.verify+json` custom content type in the request header. Upon success, the `lifecycle.status` property of the user is set to `ACCOUNT_OK`. Furthermore, if the email address used to request the verification code is the same as the user's email at verification time (and the verification code is valid), then the `emailVerified` property of the user is set to `true`. Needs the PingOne permission `dir:verify:user`.",
	},
	'users.verifyDeviceOwnership': {
		riskLevel: 'destructive',
		description:
			'Compares full name or first name and last name, email, and mobile phone number with thousands of commercial databases and hundreds of fraud alerts. The service returns match-level indicators for phone to name, email to name, and email to phone. Needs the PingOne permission `idverifications:create:deviceOwnershipVerification`.',
	},
	'users.verifyEmail': {
		riskLevel: 'write',
		description:
			"Verifies a user's email using a verification code. The request body requires the `verificationCode` attribute identifying the verification code sent to the user's email address to check the account. This operation uses the `application/vnd.pingidentity.user.emailVerification.verify+json` custom content type in the request header. After the request completes successfully, the `emailVerified` property is set to `true`. Needs the PingOne permission `dir:verify:user`.",
	},
	'users.verifyIdentityData': {
		riskLevel: 'destructive',
		description:
			'Compares the following information against thousands of commercial databases and hundreds of fraud alerts: first name, last name, current addresses, Social Security number, national identity card number or Australian Medicare card details, date of birth, and mobile phone number. The service returns a confidence level of the match, raw data from the vendor, and data from best match source if available. Needs the PingOne permission `idverifications:create:dataBasedIdentityVerification`.',
	},
	'users.verifyTransactions.addDocument': {
		riskLevel: 'destructive',
		description:
			'Submits a document to a verification transaction. Needs the PingOne permission `idverifications:create:document`.',
	},
	'users.verifyTransactions.completeDocuments': {
		riskLevel: 'destructive',
		description:
			'Use this call with a Content-Type of `application/vnd.pingidentity.documents.complete+json` to have the service complete processing all documents submitted to a verification transaction. This request requires no body. Note: This completes processing documents that have been collected and prohibits submitting more documents. This returns an error if not enough documents have been provided for the required verification types. For a list of permitted document types and the format of their values, refer to Document types and values. Needs the PingOne permission `idverifications:update:document`.',
	},
	'users.verifyTransactions.create': {
		riskLevel: 'destructive',
		description:
			'Create a new verify transaction for the specified user with this call. Needs the PingOne permission `idverifications:create:verifyTransactions`.',
	},
	'users.verifyTransactions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified verify transaction for the user in the environment. The request returns `204 No Content` if successful. Needs the PingOne permission `idverifications:delete:verifyTransactions`.',
	},
	'users.verifyTransactions.deleteAllMetadata': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete all the results of identity data submitted by, and returned from verification for, a specified user with this call. Needs the PingOne permission `idverifications:delete:verifiedUserData`.',
	},
	'users.verifyTransactions.deleteAllVerifiedData': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete all verified data submitted by the specified user with this call. Needs the PingOne permission `idverifications:delete:verifiedUserData`.',
	},
	'users.verifyTransactions.deleteAppEvent': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified verify transaction metric in the environment for the specified user for the specified transaction. Needs the PingOne permission `idverifications:delete:verifiedUserData`.',
	},
	'users.verifyTransactions.deleteAppEvents': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the collection of all verify transaction metrics in the environment for the specified user for the specified transaction. Needs the PingOne permission `idverifications:delete:verifiedUserData`.',
	},
	'users.verifyTransactions.deleteDocument': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a document from a verification transaction. Needs the PingOne permission `idverifications:delete:document`.',
	},
	'users.verifyTransactions.deleteMetadata': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one result of identity data submitted by, and returned from verification for, a specified user with this call. Needs the PingOne permission `idverifications:delete:verifiedUserData`.',
	},
	'users.verifyTransactions.deleteVerifiedData': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one type of verified data submitted by the specified user with this call. Use Read all user verified data to get all verified data for the `{transactionID}` to find the `id` of the `type` sought. Needs the PingOne permission `idverifications:delete:verifiedUserData`.',
	},
	'users.verifyTransactions.get': {
		riskLevel: 'read',
		description:
			'Returns the specified verify transaction for the user in the environment. This verify transaction contains information, including the status, regarding this particular verify transaction. Needs the PingOne permission `idverifications:read:verifyTransactions`.',
	},
	'users.verifyTransactions.getAppEvent': {
		riskLevel: 'read',
		description:
			'Returns the specified verify transaction metric in the environment for the specified user for the specified transaction. Needs the PingOne permission `idverifications:get:verifiedUserData`.',
	},
	'users.verifyTransactions.getDocument': {
		riskLevel: 'destructive',
		description:
			'Get one document submitted for a specified user for a specified verification transaction with this call. For a list of documents that can be submitted, refer to Document types and values. Needs the PingOne permission `idverifications:get:document`.',
	},
	'users.verifyTransactions.getMetadata': {
		riskLevel: 'read',
		description:
			'Get one result of identity data submitted by, and returned from verification for, a specified user with this call. The response differs by the `type` and `provider` that returned the result. Refer to Metadata-specific data model for the data model of each response. The example responses include: 1. Amazon (facial comparision) 2. Babel Street and Biographic matcher (biographic matching) 3. IDRND (liveness detection) 4. IDRND (injection attack detection) 5. Mitek (document authentication) 6. Signicat (document authentication) 7. Veriff (document authentication) and Mitek (AAMVA check) with retry, successful 8. Veriff (document authentication) and Mitek (AAMVA check) with retry, failed due to unsupported document 9. TransUnion (data-based identity verification) 10. Data Zoo (data-based identity verification) 11. TransUnion (device ownership verification) 12.',
	},
	'users.verifyTransactions.getVerifiedData': {
		riskLevel: 'destructive',
		description:
			'Get the complete data for a type of verified data submitted by the specified user with this call. The type of data returned is the `type` of the `{verifiedDataID}` submitted. Use Read all user verified data to get all verified data for the `{transactionID}` to find the `id` of the `type` sought. The response differs based on the `type` of the verified data. Refer to the Verified data data model for the properties returned for each `type`. The example responses show verified data from: 1. Government identity document verifications. 2. Biographic matching. 3. End user client type. 4. Aadhaar verification. 5. TransUnion verification. 6. Phone verification. 7. Email verification. 8. OpenID Connect for Identity Assurance (OIDC4IDA or IDA) claims. 9. NFC government identity document verification. Needs the PingOne permission `idverifications:get:verifiedUserData`.',
	},
	'users.verifyTransactions.list': {
		riskLevel: 'read',
		description:
			'Returns all verify transactions in the environment for the specified user. Needs the PingOne permission `idverifications:read:verifyTransactions`.',
	},
	'users.verifyTransactions.listAppEvents': {
		riskLevel: 'read',
		description:
			'Returns a collection of all verify transaction metrics in the environment for the specified user for the specified transaction. Needs the PingOne permission `idverifications:get:verifiedUserData`.',
	},
	'users.verifyTransactions.listDocuments': {
		riskLevel: 'destructive',
		description:
			'Get a list of documents submitted for a specified user for a specified verification transaction with this call. For a list of documents that can be submitted, refer to Document types and values. Needs the PingOne permission `idverifications:get:document`.',
	},
	'users.verifyTransactions.listMetadata': {
		riskLevel: 'read',
		description:
			'Get all the results of identity data submitted by, and returned from verification for, a specified user with this call. The examples show metaData from: 1. government identity metaData 2. Aadhaar metaData 3. Government identity document verification with facial comparison to both the document portrait and a reference selfie Needs the PingOne permission `idverifications:get:verifiedUserData`.',
	},
	'users.verifyTransactions.listVerifiedData': {
		riskLevel: 'destructive',
		description:
			'Get a list of verified data submitted by the specified user with this call. Because the size of the data for some types can be quite large, the response to this request only includes the `id` and `type` of each. To retrieve the complete data for a type, use Read one user verified data to get that specific type of verified data. Needs the PingOne permission `idverifications:get:verifiedUserData`.',
	},
	'users.verifyTransactions.processDocuments': {
		riskLevel: 'destructive',
		description:
			'Use this call with a Content-Type of `application/vnd.pingidentity.documents.process+json` to have the service process all documents submitted to a verification transaction. This request requires no body. Note: This processes documents that have been collected but still permits submitting more documents. For a list of permitted document types and the format of their values, refer to Document types and values. Needs the PingOne permission `idverifications:update:document`.',
	},
	'users.verifyTransactions.replaceSelfieBackground': {
		riskLevel: 'destructive',
		description:
			'Updates the background of the specified self portrait (selfie) on the specified verify transaction for the user in the environment. This request, in effect, crops the face out of the selfie and drops it on a uniform background of the color defined in the `backgroundColor` object. This request requires a custom `Content-Type` of `application/vnd.pingidentity.replace.background+json`. This request can only be called after verification of the user. Needs the PingOne permission `idverifications:update:verifiedUserData`.',
	},
	'users.verifyTransactions.update': {
		riskLevel: 'write',
		description:
			'Updates the specified verify transaction for the user in the environment. This command is used only by a PingOne administrator to manually set the transaction status. Only `APPROVED_MANUALLY` or `APPROVED_NO_REQUEST` is accepted as the `status` value. Needs the PingOne permission `idverifications:update:verifyTransactions`.',
	},
	'users.verifyTransactions.updateDocument': {
		riskLevel: 'destructive',
		description:
			'Updates a document on a verification transaction. Needs the PingOne permission `idverifications:update:document`.',
	},
	'variables.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new DaVinci variable resource. You must specify a `name`, `dataType`, and `context` for the variable. Needs the PingOne permission `davinci:create:constructs`.',
	},
	'variables.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the DaVinci variable resource specified by its ID in the request URL. When successful, the `DELETE` request returns a code `204 No Content` message. Needs the PingOne permission `davinci:delete:constructs`.',
	},
	'variables.get': {
		riskLevel: 'destructive',
		description:
			'Returns information about the DaVinci variable resource specified by its ID in the request URL. Needs the PingOne permission `davinci:read:constructs`.',
	},
	'variables.list': {
		riskLevel: 'destructive',
		description:
			'Returns the complete list of DaVinci variable resources associated with the specified environment. This endpoint supports the `limit` and `order` query parameters. For information about paging and ordering, refer to Paging and ordering collections. Needs the PingOne permission `davinci:read:constructs`.',
	},
	'variables.update': {
		riskLevel: 'destructive',
		description:
			'Updates the DaVinci variable resource specified by its ID in the request URL. Needs the PingOne permission `davinci:update:constructs`.',
	},
	'verifyPolicies.create': {
		riskLevel: 'write',
		description:
			'Create a new verify policy for the specified environment with this call. The first example response returns when `.provider.auto` is `Veriff`. The second example response returns when `.provider.auto` is not provided. The third example shows an Aadhaar-enabled policy. Needs the PingOne permission `idverifications:create:verifyPolicy`.',
	},
	'verifyPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a verify policy from the specified environment with this call. Note: You cannot delete the default verify policy. If `{verifyPolicyID}` is the environment's default verify policy, you must make another verify policy the default with the Update verify policy request with `default` set to `true`. Then you can delete `{verifyPolicyID}`. Needs the PingOne permission `idverifications:delete:verifyPolicy`.",
	},
	'verifyPolicies.get': {
		riskLevel: 'read',
		description:
			'Returns one verify policy with the specified identifier in the environment. Needs the PingOne permission `idverifications:read:verifyPolicy`.',
	},
	'verifyPolicies.list': {
		riskLevel: 'read',
		description:
			'Returns all of the verify policies in the environment. The request accepts a SCIM filter expression for the `name` property to retrieve a subset of all policies. Comparisons are case insensitive. The filter supports the SCIM attribute operators: `eq` (equal), `ne` (not equal), `co` (contains), `sw` (starts with), `ew` (ends with), and `pr` (present; not null or empty). Other attribute operators and logical operators are not supported. The first example response is from a request that had no filter. The second example response is from a request that had the filter in the top row of the *Example filters* table. Needs the PingOne permission `idverifications:read:verifyPolicy`.',
	},
	'verifyPolicies.update': {
		riskLevel: 'write',
		description:
			'Update a verify policy for the specified environment with this call. Use this request to change the default verify policy for the environment. Simply set `default` to `true`. Note: You cannot use this call to set `default` to `false`. You must use this call to set `default` on a different verify policy to `true`, which also clears `default` of `true` on the previous default verify policy. The first example response returns when `.provider.auto` is `Veriff`. The second example response returns when `.provider.auto` is not provided. The third example shows an Aadhaar-enabled policy. Needs the PingOne permission `idverifications:update:verifyPolicy`.',
	},
	'whatsAppDeliverySettings.get': {
		riskLevel: 'read',
		description:
			'This example uses `GET environments/{envID}/notificationsSettings/instantMessagingDeliverySettings/whatsApp` to retrieve the settings for WhatsApp delivery. Note that you can only use a single WhatsApp account for an environment so there is no need to provide any sort of additional ID in the URL. Needs the PingOne permission `notifications:read:notificationsSettings`. The reference documents these request shapes: including templates.',
	},
	'whatsAppDeliverySettings.update': {
		riskLevel: 'destructive',
		description:
			'This example uses `PUT environments/{envID}/notificationsSettings/instantMessagingDeliverySettings/whatsApp` to configure a WhatsApp account to use for PingOne notifications. Needs the PingOne permission `notifications:update:notificationsSettings`. The reference documents these request shapes: specify number.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof pingoneEndpointsNested>;
