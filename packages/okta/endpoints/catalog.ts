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
		activate: op('agentPools.activate'),
		create: op('agentPools.create'),
		deactivate: op('agentPools.deactivate'),
		delete: op('agentPools.delete'),
		getAgentPoolsUpdateInstance: op('agentPools.getAgentPoolsUpdateInstance'),
		getAgentPoolsUpdateSettings: op('agentPools.getAgentPoolsUpdateSettings'),
		listAgentPools: op('agentPools.listAgentPools'),
		listAgentPoolsUpdates: op('agentPools.listAgentPoolsUpdates'),
		pause: op('agentPools.pause'),
		resume: op('agentPools.resume'),
		retry: op('agentPools.retry'),
		stop: op('agentPools.stop'),
		updateAgentPoolsUpdate: op('agentPools.updateAgentPoolsUpdate'),
		updateAgentPoolsUpdateSettings: op(
			'agentPools.updateAgentPoolsUpdateSettings',
		),
	},
	apiServiceIntegrations: {
		activate: op('apiServiceIntegrations.activate'),
		createApiServiceIntegrationInstance: op(
			'apiServiceIntegrations.createApiServiceIntegrationInstance',
		),
		createApiServiceIntegrationInstanceSecret: op(
			'apiServiceIntegrations.createApiServiceIntegrationInstanceSecret',
		),
		deactivate: op('apiServiceIntegrations.deactivate'),
		deleteApiServiceIntegrationInstance: op(
			'apiServiceIntegrations.deleteApiServiceIntegrationInstance',
		),
		deleteApiServiceIntegrationInstanceSecret: op(
			'apiServiceIntegrations.deleteApiServiceIntegrationInstanceSecret',
		),
		get: op('apiServiceIntegrations.get'),
		listApiServiceIntegrationInstanceSecrets: op(
			'apiServiceIntegrations.listApiServiceIntegrationInstanceSecrets',
		),
		listApiServiceIntegrationInstances: op(
			'apiServiceIntegrations.listApiServiceIntegrationInstances',
		),
	},
	apiTokens: {
		get: op('apiTokens.get'),
		list: op('apiTokens.list'),
		revokeApiToken: op('apiTokens.revokeApiToken'),
		revokeCurrentApiToken: op('apiTokens.revokeCurrentApiToken'),
		upsert: op('apiTokens.upsert'),
	},
	applicationConnections: {
		activate: op('applicationConnections.activate'),
		deactivate: op('applicationConnections.deactivate'),
		getDefaultProvisioningConnectionForApplication: op(
			'applicationConnections.getDefaultProvisioningConnectionForApplication',
		),
		getUserProvisioningConnectionJWKS: op(
			'applicationConnections.getUserProvisioningConnectionJWKS',
		),
		update: op('applicationConnections.update'),
		verify: op('applicationConnections.verify'),
	},
	applicationFeatures: {
		get: op('applicationFeatures.get'),
		list: op('applicationFeatures.list'),
		update: op('applicationFeatures.update'),
	},
	applicationGrants: {
		get: op('applicationGrants.get'),
		grant: op('applicationGrants.grant'),
		list: op('applicationGrants.list'),
		revoke: op('applicationGrants.revoke'),
	},
	applicationGroups: {
		assign: op('applicationGroups.assign'),
		get: op('applicationGroups.get'),
		list: op('applicationGroups.list'),
		unassign: op('applicationGroups.unassign'),
		update: op('applicationGroups.update'),
	},
	applicationInterclientTrustMappings: {
		create: op('applicationInterclientTrustMappings.create'),
		delete: op('applicationInterclientTrustMappings.delete'),
		listInterclientAllowedApplications: op(
			'applicationInterclientTrustMappings.listInterclientAllowedApplications',
		),
		listInterclientTargetApplications: op(
			'applicationInterclientTrustMappings.listInterclientTargetApplications',
		),
	},
	applicationLogos: {
		upload: op('applicationLogos.upload'),
	},
	applicationPolicies: {
		assign: op('applicationPolicies.assign'),
	},
	applicationSSO: {
		preview: op('applicationSSO.preview'),
	},
	applicationSSOCredentialKey: {
		clone: op('applicationSSOCredentialKey.clone'),
		generateApplicationKey: op(
			'applicationSSOCredentialKey.generateApplicationKey',
		),
		generateCsrForApplication: op(
			'applicationSSOCredentialKey.generateCsrForApplication',
		),
		getApplicationKey: op('applicationSSOCredentialKey.getApplicationKey'),
		getCsrForApplication: op(
			'applicationSSOCredentialKey.getCsrForApplication',
		),
		listApplicationKeys: op('applicationSSOCredentialKey.listApplicationKeys'),
		listCsrsForApplication: op(
			'applicationSSOCredentialKey.listCsrsForApplication',
		),
		publish: op('applicationSSOCredentialKey.publish'),
		revoke: op('applicationSSOCredentialKey.revoke'),
	},
	applicationSSOFederatedClaims: {
		create: op('applicationSSOFederatedClaims.create'),
		delete: op('applicationSSOFederatedClaims.delete'),
		get: op('applicationSSOFederatedClaims.get'),
		list: op('applicationSSOFederatedClaims.list'),
		replace: op('applicationSSOFederatedClaims.replace'),
	},
	applicationSSOPublicKeys: {
		activateOAuth2ClientJsonWebKey: op(
			'applicationSSOPublicKeys.activateOAuth2ClientJsonWebKey',
		),
		activateOAuth2ClientSecret: op(
			'applicationSSOPublicKeys.activateOAuth2ClientSecret',
		),
		add: op('applicationSSOPublicKeys.add'),
		create: op('applicationSSOPublicKeys.create'),
		deactivateOAuth2ClientJsonWebKey: op(
			'applicationSSOPublicKeys.deactivateOAuth2ClientJsonWebKey',
		),
		deactivateOAuth2ClientSecret: op(
			'applicationSSOPublicKeys.deactivateOAuth2ClientSecret',
		),
		delete: op('applicationSSOPublicKeys.delete'),
		deletejwk: op('applicationSSOPublicKeys.deletejwk'),
		getJwk: op('applicationSSOPublicKeys.getJwk'),
		getOAuth2ClientSecret: op('applicationSSOPublicKeys.getOAuth2ClientSecret'),
		listJwk: op('applicationSSOPublicKeys.listJwk'),
		listOAuth2ClientSecrets: op(
			'applicationSSOPublicKeys.listOAuth2ClientSecrets',
		),
	},
	applicationTokens: {
		deleteAll: op('applicationTokens.deleteAll'),
		get: op('applicationTokens.get'),
		list: op('applicationTokens.list'),
		revoke: op('applicationTokens.revoke'),
	},
	applicationUsers: {
		assign: op('applicationUsers.assign'),
		get: op('applicationUsers.get'),
		list: op('applicationUsers.list'),
		unassign: op('applicationUsers.unassign'),
		update: op('applicationUsers.update'),
	},
	applications: {
		activate: op('applications.activate'),
		create: op('applications.create'),
		deactivate: op('applications.deactivate'),
		delete: op('applications.delete'),
		get: op('applications.get'),
		list: op('applications.list'),
		replace: op('applications.replace'),
	},
	associatedDomainCustomizations: {
		getAllWellKnownURIs: op(
			'associatedDomainCustomizations.getAllWellKnownURIs',
		),
		getAppleAppSiteAssociationWellKnownURI: op(
			'associatedDomainCustomizations.getAppleAppSiteAssociationWellKnownURI',
		),
		getAssetLinksWellKnownURI: op(
			'associatedDomainCustomizations.getAssetLinksWellKnownURI',
		),
		getBrandWellKnownURI: op(
			'associatedDomainCustomizations.getBrandWellKnownURI',
		),
		getRootBrandWellKnownURI: op(
			'associatedDomainCustomizations.getRootBrandWellKnownURI',
		),
		getWebAuthnWellKnownURI: op(
			'associatedDomainCustomizations.getWebAuthnWellKnownURI',
		),
		replace: op('associatedDomainCustomizations.replace'),
	},
	attackProtection: {
		getAuthenticatorSettings: op('attackProtection.getAuthenticatorSettings'),
		getUserLockoutSettings: op('attackProtection.getUserLockoutSettings'),
		replaceAuthenticatorSettings: op(
			'attackProtection.replaceAuthenticatorSettings',
		),
		replaceUserLockoutSettings: op(
			'attackProtection.replaceUserLockoutSettings',
		),
	},
	authenticator: {
		activateAuthenticator: op('authenticator.activateAuthenticator'),
		activateAuthenticatorMethod: op(
			'authenticator.activateAuthenticatorMethod',
		),
		createAuthenticator: op('authenticator.createAuthenticator'),
		createCustomAAGUID: op('authenticator.createCustomAAGUID'),
		deactivateAuthenticator: op('authenticator.deactivateAuthenticator'),
		deactivateAuthenticatorMethod: op(
			'authenticator.deactivateAuthenticatorMethod',
		),
		delete: op('authenticator.delete'),
		getAuthenticator: op('authenticator.getAuthenticator'),
		getAuthenticatorMethod: op('authenticator.getAuthenticatorMethod'),
		getCustomAAGUID: op('authenticator.getCustomAAGUID'),
		getWellKnownAppAuthenticatorConfiguration: op(
			'authenticator.getWellKnownAppAuthenticatorConfiguration',
		),
		listAllCustomAAGUIDs: op('authenticator.listAllCustomAAGUIDs'),
		listAuthenticatorMethods: op('authenticator.listAuthenticatorMethods'),
		listAuthenticators: op('authenticator.listAuthenticators'),
		replaceAuthenticator: op('authenticator.replaceAuthenticator'),
		replaceAuthenticatorMethod: op('authenticator.replaceAuthenticatorMethod'),
		replaceCustomAAGUID: op('authenticator.replaceCustomAAGUID'),
		update: op('authenticator.update'),
		verify: op('authenticator.verify'),
	},
	authorizationServer: {
		activate: op('authorizationServer.activate'),
		create: op('authorizationServer.create'),
		deactivate: op('authorizationServer.deactivate'),
		delete: op('authorizationServer.delete'),
		get: op('authorizationServer.get'),
		list: op('authorizationServer.list'),
		replace: op('authorizationServer.replace'),
	},
	authorizationServerAssoc: {
		create: op('authorizationServerAssoc.create'),
		delete: op('authorizationServerAssoc.delete'),
		list: op('authorizationServerAssoc.list'),
	},
	authorizationServerClaims: {
		create: op('authorizationServerClaims.create'),
		delete: op('authorizationServerClaims.delete'),
		get: op('authorizationServerClaims.get'),
		list: op('authorizationServerClaims.list'),
		replace: op('authorizationServerClaims.replace'),
	},
	authorizationServerClients: {
		deleteAll: op('authorizationServerClients.deleteAll'),
		get: op('authorizationServerClients.get'),
		listOAuth2ClientsForAuthorizationServer: op(
			'authorizationServerClients.listOAuth2ClientsForAuthorizationServer',
		),
		listRefreshTokensForAuthorizationServerAndClient: op(
			'authorizationServerClients.listRefreshTokensForAuthorizationServerAndClient',
		),
		revoke: op('authorizationServerClients.revoke'),
	},
	authorizationServerKeys: {
		get: op('authorizationServerKeys.get'),
		list: op('authorizationServerKeys.list'),
		rotate: op('authorizationServerKeys.rotate'),
	},
	authorizationServerPolicies: {
		activate: op('authorizationServerPolicies.activate'),
		create: op('authorizationServerPolicies.create'),
		deactivate: op('authorizationServerPolicies.deactivate'),
		delete: op('authorizationServerPolicies.delete'),
		get: op('authorizationServerPolicies.get'),
		list: op('authorizationServerPolicies.list'),
		replace: op('authorizationServerPolicies.replace'),
	},
	authorizationServerRules: {
		activate: op('authorizationServerRules.activate'),
		create: op('authorizationServerRules.create'),
		deactivate: op('authorizationServerRules.deactivate'),
		delete: op('authorizationServerRules.delete'),
		get: op('authorizationServerRules.get'),
		list: op('authorizationServerRules.list'),
		replace: op('authorizationServerRules.replace'),
	},
	authorizationServerScopes: {
		create: op('authorizationServerScopes.create'),
		delete: op('authorizationServerScopes.delete'),
		get: op('authorizationServerScopes.get'),
		list: op('authorizationServerScopes.list'),
		replace: op('authorizationServerScopes.replace'),
	},
	behavior: {
		activate: op('behavior.activate'),
		create: op('behavior.create'),
		deactivate: op('behavior.deactivate'),
		delete: op('behavior.delete'),
		get: op('behavior.get'),
		list: op('behavior.list'),
		replace: op('behavior.replace'),
	},
	botProtection: {
		get: op('botProtection.get'),
		update: op('botProtection.update'),
	},
	brands: {
		create: op('brands.create'),
		delete: op('brands.delete'),
		get: op('brands.get'),
		listBrandDomains: op('brands.listBrandDomains'),
		listBrands: op('brands.listBrands'),
		replace: op('brands.replace'),
	},
	captcha: {
		create: op('captcha.create'),
		deleteCaptchaInstance: op('captcha.deleteCaptchaInstance'),
		deleteOrgCaptchaSettings: op('captcha.deleteOrgCaptchaSettings'),
		getCaptchaInstance: op('captcha.getCaptchaInstance'),
		getOrgCaptchaSettings: op('captcha.getOrgCaptchaSettings'),
		list: op('captcha.list'),
		replace: op('captcha.replace'),
		replaces: op('captcha.replaces'),
		update: op('captcha.update'),
	},
	customDomain: {
		create: op('customDomain.create'),
		delete: op('customDomain.delete'),
		get: op('customDomain.get'),
		list: op('customDomain.list'),
		replace: op('customDomain.replace'),
		upsert: op('customDomain.upsert'),
		verify: op('customDomain.verify'),
	},
	customPages: {
		deleteCustomizedErrorPage: op('customPages.deleteCustomizedErrorPage'),
		deleteCustomizedSignInPage: op('customPages.deleteCustomizedSignInPage'),
		deletePreviewErrorPage: op('customPages.deletePreviewErrorPage'),
		deletePreviewSignInPage: op('customPages.deletePreviewSignInPage'),
		getCustomizedErrorPage: op('customPages.getCustomizedErrorPage'),
		getCustomizedSignInPage: op('customPages.getCustomizedSignInPage'),
		getDefaultErrorPage: op('customPages.getDefaultErrorPage'),
		getDefaultSignInPage: op('customPages.getDefaultSignInPage'),
		getErrorPage: op('customPages.getErrorPage'),
		getPreviewErrorPage: op('customPages.getPreviewErrorPage'),
		getPreviewSignInPage: op('customPages.getPreviewSignInPage'),
		getSignInPage: op('customPages.getSignInPage'),
		getSignOutPageSettings: op('customPages.getSignOutPageSettings'),
		list: op('customPages.list'),
		replaceCustomizedErrorPage: op('customPages.replaceCustomizedErrorPage'),
		replaceCustomizedSignInPage: op('customPages.replaceCustomizedSignInPage'),
		replacePreviewErrorPage: op('customPages.replacePreviewErrorPage'),
		replacePreviewSignInPage: op('customPages.replacePreviewSignInPage'),
		replaceSignOutPageSettings: op('customPages.replaceSignOutPageSettings'),
	},
	customTelephonyProvider: {
		activate: op('customTelephonyProvider.activate'),
		create: op('customTelephonyProvider.create'),
		deactivate: op('customTelephonyProvider.deactivate'),
		delete: op('customTelephonyProvider.delete'),
		get: op('customTelephonyProvider.get'),
		list: op('customTelephonyProvider.list'),
		send: op('customTelephonyProvider.send'),
		set: op('customTelephonyProvider.set'),
		update: op('customTelephonyProvider.update'),
	},
	customTemplates: {
		create: op('customTemplates.create'),
		delete: op('customTemplates.delete'),
		deleteAll: op('customTemplates.deleteAll'),
		getCustomizationPreview: op('customTemplates.getCustomizationPreview'),
		getEmailCustomization: op('customTemplates.getEmailCustomization'),
		getEmailDefaultContent: op('customTemplates.getEmailDefaultContent'),
		getEmailDefaultPreview: op('customTemplates.getEmailDefaultPreview'),
		getEmailSettings: op('customTemplates.getEmailSettings'),
		getEmailTemplate: op('customTemplates.getEmailTemplate'),
		listEmailCustomizations: op('customTemplates.listEmailCustomizations'),
		listEmailTemplates: op('customTemplates.listEmailTemplates'),
		replaceEmailCustomization: op('customTemplates.replaceEmailCustomization'),
		replaceEmailSettings: op('customTemplates.replaceEmailSettings'),
		send: op('customTemplates.send'),
	},
	device: {
		activate: op('device.activate'),
		deactivate: op('device.deactivate'),
		delete: op('device.delete'),
		getDevice: op('device.getDevice'),
		getDeviceOSAccount: op('device.getDeviceOSAccount'),
		listDeviceOSAccounts: op('device.listDeviceOSAccounts'),
		listDeviceUsers: op('device.listDeviceUsers'),
		listDevices: op('device.listDevices'),
		suspend: op('device.suspend'),
		unsuspend: op('device.unsuspend'),
	},
	deviceAssurance: {
		create: op('deviceAssurance.create'),
		delete: op('deviceAssurance.delete'),
		get: op('deviceAssurance.get'),
		list: op('deviceAssurance.list'),
		replace: op('deviceAssurance.replace'),
	},
	deviceIntegrations: {
		activate: op('deviceIntegrations.activate'),
		deactivate: op('deviceIntegrations.deactivate'),
		get: op('deviceIntegrations.get'),
		list: op('deviceIntegrations.list'),
	},
	devicePostureCheck: {
		create: op('devicePostureCheck.create'),
		delete: op('devicePostureCheck.delete'),
		get: op('devicePostureCheck.get'),
		listDefaultDevicePostureChecks: op(
			'devicePostureCheck.listDefaultDevicePostureChecks',
		),
		listDevicePostureChecks: op('devicePostureCheck.listDevicePostureChecks'),
		replace: op('devicePostureCheck.replace'),
	},
	directoriesIntegration: {
		get: op('directoriesIntegration.get'),
		submit: op('directoriesIntegration.submit'),
		update: op('directoriesIntegration.update'),
	},
	disasterRecovery: {
		getDRStatus: op('disasterRecovery.getDRStatus'),
		getDRStatusForDomain: op('disasterRecovery.getDRStatusForDomain'),
		startOrgFailback: op('disasterRecovery.startOrgFailback'),
		startOrgFailover: op('disasterRecovery.startOrgFailover'),
	},
	emailCustomization: {
		bulk: op('emailCustomization.bulk'),
	},
	emailDomain: {
		create: op('emailDomain.create'),
		delete: op('emailDomain.delete'),
		get: op('emailDomain.get'),
		list: op('emailDomain.list'),
		replace: op('emailDomain.replace'),
		verify: op('emailDomain.verify'),
	},
	emailServer: {
		create: op('emailServer.create'),
		delete: op('emailServer.delete'),
		get: op('emailServer.get'),
		list: op('emailServer.list'),
		test: op('emailServer.test'),
		update: op('emailServer.update'),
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
	feature: {
		get: op('feature.get'),
		listFeatureDependencies: op('feature.listFeatureDependencies'),
		listFeatureDependents: op('feature.listFeatureDependents'),
		listFeatures: op('feature.listFeatures'),
		update: op('feature.update'),
	},
	governanceBundle: {
		create: op('governanceBundle.create'),
		delete: op('governanceBundle.delete'),
		getGovernanceBundle: op('governanceBundle.getGovernanceBundle'),
		getOptInStatus: op('governanceBundle.getOptInStatus'),
		listBundleEntitlementValues: op(
			'governanceBundle.listBundleEntitlementValues',
		),
		listBundleEntitlements: op('governanceBundle.listBundleEntitlements'),
		listGovernanceBundles: op('governanceBundle.listGovernanceBundles'),
		optIn: op('governanceBundle.optIn'),
		optOut: op('governanceBundle.optOut'),
		replace: op('governanceBundle.replace'),
	},
	groupOwner: {
		assign: op('groupOwner.assign'),
		delete: op('groupOwner.delete'),
		list: op('groupOwner.list'),
	},
	groupPushMapping: {
		create: op('groupPushMapping.create'),
		delete: op('groupPushMapping.delete'),
		get: op('groupPushMapping.get'),
		list: op('groupPushMapping.list'),
		update: op('groupPushMapping.update'),
	},
	groupRule: {
		activate: op('groupRule.activate'),
		create: op('groupRule.create'),
		deactivate: op('groupRule.deactivate'),
		delete: op('groupRule.delete'),
		get: op('groupRule.get'),
		list: op('groupRule.list'),
		replace: op('groupRule.replace'),
	},
	groups: {
		add: op('groups.add'),
		assign: op('groups.assign'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		listAssignedApplicationsForGroup: op(
			'groups.listAssignedApplicationsForGroup',
		),
		listGroupUsers: op('groups.listGroupUsers'),
		replace: op('groups.replace'),
		unassign: op('groups.unassign'),
	},
	hookKey: {
		create: op('hookKey.create'),
		delete: op('hookKey.delete'),
		getHookKey: op('hookKey.getHookKey'),
		getPublicKey: op('hookKey.getPublicKey'),
		list: op('hookKey.list'),
		replace: op('hookKey.replace'),
	},
	identityProvider: {
		activate: op('identityProvider.activate'),
		create: op('identityProvider.create'),
		deactivate: op('identityProvider.deactivate'),
		delete: op('identityProvider.delete'),
		get: op('identityProvider.get'),
		list: op('identityProvider.list'),
		replace: op('identityProvider.replace'),
	},
	identityProviderKeys: {
		create: op('identityProviderKeys.create'),
		delete: op('identityProviderKeys.delete'),
		get: op('identityProviderKeys.get'),
		list: op('identityProviderKeys.list'),
		replace: op('identityProviderKeys.replace'),
	},
	identityProviderSigningKeys: {
		clone: op('identityProviderSigningKeys.clone'),
		generateCsrForIdentityProvider: op(
			'identityProviderSigningKeys.generateCsrForIdentityProvider',
		),
		generateIdentityProviderSigningKey: op(
			'identityProviderSigningKeys.generateIdentityProviderSigningKey',
		),
		getCsrForIdentityProvider: op(
			'identityProviderSigningKeys.getCsrForIdentityProvider',
		),
		getIdentityProviderSigningKey: op(
			'identityProviderSigningKeys.getIdentityProviderSigningKey',
		),
		listActiveIdentityProviderSigningKey: op(
			'identityProviderSigningKeys.listActiveIdentityProviderSigningKey',
		),
		listCsrsForIdentityProvider: op(
			'identityProviderSigningKeys.listCsrsForIdentityProvider',
		),
		listIdentityProviderSigningKeys: op(
			'identityProviderSigningKeys.listIdentityProviderSigningKeys',
		),
		publish: op('identityProviderSigningKeys.publish'),
		revoke: op('identityProviderSigningKeys.revoke'),
	},
	identityProviderUsers: {
		get: op('identityProviderUsers.get'),
		link: op('identityProviderUsers.link'),
		listIdentityProviderApplicationUsers: op(
			'identityProviderUsers.listIdentityProviderApplicationUsers',
		),
		listSocialAuthTokens: op('identityProviderUsers.listSocialAuthTokens'),
		listUserIdentityProviders: op(
			'identityProviderUsers.listUserIdentityProviders',
		),
		unlink: op('identityProviderUsers.unlink'),
	},
	identitySource: {
		createIdentitySourceGroups: op('identitySource.createIdentitySourceGroups'),
		createIdentitySourceGroupsMemberships: op(
			'identitySource.createIdentitySourceGroupsMemberships',
		),
		createIdentitySourceSession: op(
			'identitySource.createIdentitySourceSession',
		),
		createIdentitySourceUser: op('identitySource.createIdentitySourceUser'),
		deleteIdentitySourceGroup: op('identitySource.deleteIdentitySourceGroup'),
		deleteIdentitySourceGroupMemberships: op(
			'identitySource.deleteIdentitySourceGroupMemberships',
		),
		deleteIdentitySourceUser: op('identitySource.deleteIdentitySourceUser'),
		getIdentitySourceGroup: op('identitySource.getIdentitySourceGroup'),
		getIdentitySourceGroupMemberships: op(
			'identitySource.getIdentitySourceGroupMemberships',
		),
		getIdentitySourceSession: op('identitySource.getIdentitySourceSession'),
		getIdentitySourceUser: op('identitySource.getIdentitySourceUser'),
		replace: op('identitySource.replace'),
		start: op('identitySource.start'),
		updateIdentitySourceGroups: op('identitySource.updateIdentitySourceGroups'),
		updateIdentitySourceUsers: op('identitySource.updateIdentitySourceUsers'),
		uploadIdentitySourceDataForDelete: op(
			'identitySource.uploadIdentitySourceDataForDelete',
		),
		uploadIdentitySourceDataForUpsert: op(
			'identitySource.uploadIdentitySourceDataForUpsert',
		),
		uploadIdentitySourceGroupMembershipsForDelete: op(
			'identitySource.uploadIdentitySourceGroupMembershipsForDelete',
		),
		uploadIdentitySourceGroupMembershipsForUpsert: op(
			'identitySource.uploadIdentitySourceGroupMembershipsForUpsert',
		),
		uploadIdentitySourceGroupsDataForDelete: op(
			'identitySource.uploadIdentitySourceGroupsDataForDelete',
		),
		uploadIdentitySourceGroupsForUpsert: op(
			'identitySource.uploadIdentitySourceGroupsForUpsert',
		),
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
	linkedObject: {
		create: op('linkedObject.create'),
		delete: op('linkedObject.delete'),
		get: op('linkedObject.get'),
		list: op('linkedObject.list'),
	},
	logStream: {
		activate: op('logStream.activate'),
		create: op('logStream.create'),
		deactivate: op('logStream.deactivate'),
		delete: op('logStream.delete'),
		get: op('logStream.get'),
		list: op('logStream.list'),
		replace: op('logStream.replace'),
	},
	networkZone: {
		activate: op('networkZone.activate'),
		create: op('networkZone.create'),
		deactivate: op('networkZone.deactivate'),
		delete: op('networkZone.delete'),
		get: op('networkZone.get'),
		list: op('networkZone.list'),
		replace: op('networkZone.replace'),
	},
	oAuth2ResourceServerCredentialsKeys: {
		activate: op('oAuth2ResourceServerCredentialsKeys.activate'),
		add: op('oAuth2ResourceServerCredentialsKeys.add'),
		deactivate: op('oAuth2ResourceServerCredentialsKeys.deactivate'),
		delete: op('oAuth2ResourceServerCredentialsKeys.delete'),
		get: op('oAuth2ResourceServerCredentialsKeys.get'),
		list: op('oAuth2ResourceServerCredentialsKeys.list'),
	},
	oktaApplicationSettings: {
		get: op('oktaApplicationSettings.get'),
		replace: op('oktaApplicationSettings.replace'),
	},
	oktaManagedUserAccount: {
		create: op('oktaManagedUserAccount.create'),
		delete: op('oktaManagedUserAccount.delete'),
		get: op('oktaManagedUserAccount.get'),
		list: op('oktaManagedUserAccount.list'),
		update: op('oktaManagedUserAccount.update'),
	},
	orgCreator: {
		create: op('orgCreator.create'),
	},
	orgSettingAdmin: {
		assign: op('orgSettingAdmin.assign'),
		getAutoAssignAdminAppSetting: op(
			'orgSettingAdmin.getAutoAssignAdminAppSetting',
		),
		getClientPrivilegesSetting: op(
			'orgSettingAdmin.getClientPrivilegesSetting',
		),
		getThirdPartyAdminSetting: op('orgSettingAdmin.getThirdPartyAdminSetting'),
		updateAutoAssignAdminAppSetting: op(
			'orgSettingAdmin.updateAutoAssignAdminAppSetting',
		),
		updateThirdPartyAdminSetting: op(
			'orgSettingAdmin.updateThirdPartyAdminSetting',
		),
	},
	orgSettingCommunication: {
		get: op('orgSettingCommunication.get'),
		optInUsersToOktaCommunicationEmails: op(
			'orgSettingCommunication.optInUsersToOktaCommunicationEmails',
		),
		optOutUsersFromOktaCommunicationEmails: op(
			'orgSettingCommunication.optOutUsersFromOktaCommunicationEmails',
		),
	},
	orgSettingContact: {
		get: op('orgSettingContact.get'),
		list: op('orgSettingContact.list'),
		replace: op('orgSettingContact.replace'),
	},
	orgSettingCustomization: {
		get: op('orgSettingCustomization.get'),
		setOrgHideOktaUIFooter: op(
			'orgSettingCustomization.setOrgHideOktaUIFooter',
		),
		setOrgShowOktaUIFooter: op(
			'orgSettingCustomization.setOrgShowOktaUIFooter',
		),
	},
	orgSettingGeneral: {
		get: op('orgSettingGeneral.get'),
		replace: op('orgSettingGeneral.replace'),
		update: op('orgSettingGeneral.update'),
	},
	orgSettingMetadata: {
		get: op('orgSettingMetadata.get'),
	},
	orgSettingSupport: {
		getAerialConsent: op('orgSettingSupport.getAerialConsent'),
		getOrgOktaSupportSettings: op(
			'orgSettingSupport.getOrgOktaSupportSettings',
		),
		grant: op('orgSettingSupport.grant'),
		list: op('orgSettingSupport.list'),
		revoke: op('orgSettingSupport.revoke'),
		update: op('orgSettingSupport.update'),
	},
	policies: {
		activatePolicy: op('policies.activatePolicy'),
		activatePolicyRule: op('policies.activatePolicyRule'),
		clone: op('policies.clone'),
		createPolicy: op('policies.createPolicy'),
		createPolicyRule: op('policies.createPolicyRule'),
		createPolicySimulation: op('policies.createPolicySimulation'),
		deactivatePolicy: op('policies.deactivatePolicy'),
		deactivatePolicyRule: op('policies.deactivatePolicyRule'),
		deletePolicy: op('policies.deletePolicy'),
		deletePolicyResourceMapping: op('policies.deletePolicyResourceMapping'),
		deletePolicyRule: op('policies.deletePolicyRule'),
		getPolicy: op('policies.getPolicy'),
		getPolicyMapping: op('policies.getPolicyMapping'),
		getPolicyRule: op('policies.getPolicyRule'),
		listPolicies: op('policies.listPolicies'),
		listPolicyMappings: op('policies.listPolicyMappings'),
		listPolicyRules: op('policies.listPolicyRules'),
		map: op('policies.map'),
		replacePolicy: op('policies.replacePolicy'),
		replacePolicyRule: op('policies.replacePolicyRule'),
	},
	principalRateLimit: {
		create: op('principalRateLimit.create'),
		get: op('principalRateLimit.get'),
		list: op('principalRateLimit.list'),
		replace: op('principalRateLimit.replace'),
	},
	profileMapping: {
		get: op('profileMapping.get'),
		list: op('profileMapping.list'),
		update: op('profileMapping.update'),
	},
	pushProvider: {
		create: op('pushProvider.create'),
		delete: op('pushProvider.delete'),
		get: op('pushProvider.get'),
		list: op('pushProvider.list'),
		replace: op('pushProvider.replace'),
	},
	rateLimitSettings: {
		getRateLimitSettingsAdminNotifications: op(
			'rateLimitSettings.getRateLimitSettingsAdminNotifications',
		),
		getRateLimitSettingsPerClient: op(
			'rateLimitSettings.getRateLimitSettingsPerClient',
		),
		getRateLimitSettingsWarningThreshold: op(
			'rateLimitSettings.getRateLimitSettingsWarningThreshold',
		),
		replaceRateLimitSettingsAdminNotifications: op(
			'rateLimitSettings.replaceRateLimitSettingsAdminNotifications',
		),
		replaceRateLimitSettingsPerClient: op(
			'rateLimitSettings.replaceRateLimitSettingsPerClient',
		),
		replaceRateLimitSettingsWarningThreshold: op(
			'rateLimitSettings.replaceRateLimitSettingsWarningThreshold',
		),
	},
	realm: {
		create: op('realm.create'),
		delete: op('realm.delete'),
		get: op('realm.get'),
		list: op('realm.list'),
		replace: op('realm.replace'),
	},
	realmAssignment: {
		activate: op('realmAssignment.activate'),
		create: op('realmAssignment.create'),
		deactivate: op('realmAssignment.deactivate'),
		delete: op('realmAssignment.delete'),
		execute: op('realmAssignment.execute'),
		get: op('realmAssignment.get'),
		listRealmAssignmentOperations: op(
			'realmAssignment.listRealmAssignmentOperations',
		),
		listRealmAssignments: op('realmAssignment.listRealmAssignments'),
		replace: op('realmAssignment.replace'),
	},
	roleAssignmentAUser: {
		assign: op('roleAssignmentAUser.assign'),
		getRoleAssignmentGovernanceGrant: op(
			'roleAssignmentAUser.getRoleAssignmentGovernanceGrant',
		),
		getRoleAssignmentGovernanceGrantResources: op(
			'roleAssignmentAUser.getRoleAssignmentGovernanceGrantResources',
		),
		getUserAssignedRole: op('roleAssignmentAUser.getUserAssignedRole'),
		getUserAssignedRoleGovernance: op(
			'roleAssignmentAUser.getUserAssignedRoleGovernance',
		),
		listAssignedRolesForUser: op(
			'roleAssignmentAUser.listAssignedRolesForUser',
		),
		listUsersWithRoleAssignments: op(
			'roleAssignmentAUser.listUsersWithRoleAssignments',
		),
		unassign: op('roleAssignmentAUser.unassign'),
	},
	roleAssignmentBGroup: {
		assign: op('roleAssignmentBGroup.assign'),
		get: op('roleAssignmentBGroup.get'),
		list: op('roleAssignmentBGroup.list'),
		unassign: op('roleAssignmentBGroup.unassign'),
	},
	roleAssignmentClient: {
		assign: op('roleAssignmentClient.assign'),
		delete: op('roleAssignmentClient.delete'),
		get: op('roleAssignmentClient.get'),
		list: op('roleAssignmentClient.list'),
	},
	roleBTargetAdmin: {
		assignAllAppsAsTargetToRoleForUser: op(
			'roleBTargetAdmin.assignAllAppsAsTargetToRoleForUser',
		),
		assignAppInstanceTargetToAppAdminRoleForUser: op(
			'roleBTargetAdmin.assignAppInstanceTargetToAppAdminRoleForUser',
		),
		assignAppTargetToAdminRoleForUser: op(
			'roleBTargetAdmin.assignAppTargetToAdminRoleForUser',
		),
		assignGroupTargetToUserRole: op(
			'roleBTargetAdmin.assignGroupTargetToUserRole',
		),
		get: op('roleBTargetAdmin.get'),
		listApplicationTargetsForApplicationAdministratorRoleForUser: op(
			'roleBTargetAdmin.listApplicationTargetsForApplicationAdministratorRoleForUser',
		),
		listGroupTargetsForRole: op('roleBTargetAdmin.listGroupTargetsForRole'),
		unassignAppInstanceTargetFromAdminRoleForUser: op(
			'roleBTargetAdmin.unassignAppInstanceTargetFromAdminRoleForUser',
		),
		unassignAppTargetFromAppAdminRoleForUser: op(
			'roleBTargetAdmin.unassignAppTargetFromAppAdminRoleForUser',
		),
		unassignGroupTargetFromUserAdminRole: op(
			'roleBTargetAdmin.unassignGroupTargetFromUserAdminRole',
		),
	},
	roleBTargetBGroup: {
		assignAppInstanceTargetToAppAdminRoleForGroup: op(
			'roleBTargetBGroup.assignAppInstanceTargetToAppAdminRoleForGroup',
		),
		assignAppTargetToAdminRoleForGroup: op(
			'roleBTargetBGroup.assignAppTargetToAdminRoleForGroup',
		),
		assignGroupTargetToGroupAdminRole: op(
			'roleBTargetBGroup.assignGroupTargetToGroupAdminRole',
		),
		listApplicationTargetsForApplicationAdministratorRoleForGroup: op(
			'roleBTargetBGroup.listApplicationTargetsForApplicationAdministratorRoleForGroup',
		),
		listGroupTargetsForGroupRole: op(
			'roleBTargetBGroup.listGroupTargetsForGroupRole',
		),
		unassignAppInstanceTargetToAppAdminRoleForGroup: op(
			'roleBTargetBGroup.unassignAppInstanceTargetToAppAdminRoleForGroup',
		),
		unassignAppTargetToAdminRoleForGroup: op(
			'roleBTargetBGroup.unassignAppTargetToAdminRoleForGroup',
		),
		unassignGroupTargetFromGroupAdminRole: op(
			'roleBTargetBGroup.unassignGroupTargetFromGroupAdminRole',
		),
	},
	roleBTargetClient: {
		assignAppTargetInstanceRoleForClient: op(
			'roleBTargetClient.assignAppTargetInstanceRoleForClient',
		),
		assignAppTargetRoleToClient: op(
			'roleBTargetClient.assignAppTargetRoleToClient',
		),
		assignGroupTargetRoleForClient: op(
			'roleBTargetClient.assignGroupTargetRoleForClient',
		),
		listAppTargetRoleToClient: op(
			'roleBTargetClient.listAppTargetRoleToClient',
		),
		listGroupTargetRoleForClient: op(
			'roleBTargetClient.listGroupTargetRoleForClient',
		),
		removeAppTargetInstanceRoleForClient: op(
			'roleBTargetClient.removeAppTargetInstanceRoleForClient',
		),
		removeAppTargetRoleFromClient: op(
			'roleBTargetClient.removeAppTargetRoleFromClient',
		),
		removeGroupTargetRoleFromClient: op(
			'roleBTargetClient.removeGroupTargetRoleFromClient',
		),
	},
	roleCResourceSet: {
		create: op('roleCResourceSet.create'),
		delete: op('roleCResourceSet.delete'),
		get: op('roleCResourceSet.get'),
		list: op('roleCResourceSet.list'),
		replace: op('roleCResourceSet.replace'),
	},
	roleCResourceSetResource: {
		addResourceSetResource: op(
			'roleCResourceSetResource.addResourceSetResource',
		),
		addResourceSetResources: op(
			'roleCResourceSetResource.addResourceSetResources',
		),
		delete: op('roleCResourceSetResource.delete'),
		get: op('roleCResourceSetResource.get'),
		list: op('roleCResourceSetResource.list'),
		replace: op('roleCResourceSetResource.replace'),
	},
	roleDResourceSetBinding: {
		create: op('roleDResourceSetBinding.create'),
		delete: op('roleDResourceSetBinding.delete'),
		get: op('roleDResourceSetBinding.get'),
		list: op('roleDResourceSetBinding.list'),
	},
	roleDResourceSetBindingMember: {
		add: op('roleDResourceSetBindingMember.add'),
		get: op('roleDResourceSetBindingMember.get'),
		list: op('roleDResourceSetBindingMember.list'),
		unassign: op('roleDResourceSetBindingMember.unassign'),
	},
	roleECustom: {
		create: op('roleECustom.create'),
		delete: op('roleECustom.delete'),
		get: op('roleECustom.get'),
		list: op('roleECustom.list'),
		replace: op('roleECustom.replace'),
	},
	roleECustomPermission: {
		create: op('roleECustomPermission.create'),
		delete: op('roleECustomPermission.delete'),
		get: op('roleECustomPermission.get'),
		list: op('roleECustomPermission.list'),
		replace: op('roleECustomPermission.replace'),
	},
	sSFReceiver: {
		activate: op('sSFReceiver.activate'),
		create: op('sSFReceiver.create'),
		deactivate: op('sSFReceiver.deactivate'),
		delete: op('sSFReceiver.delete'),
		get: op('sSFReceiver.get'),
		list: op('sSFReceiver.list'),
		replace: op('sSFReceiver.replace'),
	},
	sSFSecurityEventToken: {
		publish: op('sSFSecurityEventToken.publish'),
	},
	sSFTransmitter: {
		create: op('sSFTransmitter.create'),
		delete: op('sSFTransmitter.delete'),
		getSsfStreamStatus: op('sSFTransmitter.getSsfStreamStatus'),
		getSsfStreams: op('sSFTransmitter.getSsfStreams'),
		getWellknownSsfMetadata: op('sSFTransmitter.getWellknownSsfMetadata'),
		replace: op('sSFTransmitter.replace'),
		update: op('sSFTransmitter.update'),
		verify: op('sSFTransmitter.verify'),
	},
	schema: {
		getApplicationUserSchema: op('schema.getApplicationUserSchema'),
		getGroupSchema: op('schema.getGroupSchema'),
		getLogStreamSchema: op('schema.getLogStreamSchema'),
		getUserSchema: op('schema.getUserSchema'),
		list: op('schema.list'),
		updateApplicationUserProfile: op('schema.updateApplicationUserProfile'),
		updateGroupSchema: op('schema.updateGroupSchema'),
		updateUserProfile: op('schema.updateUserProfile'),
	},
	serviceAccount: {
		create: op('serviceAccount.create'),
		delete: op('serviceAccount.delete'),
		get: op('serviceAccount.get'),
		list: op('serviceAccount.list'),
		update: op('serviceAccount.update'),
	},
	session: {
		get: op('session.get'),
		refresh: op('session.refresh'),
		revoke: op('session.revoke'),
	},
	subscription: {
		getSubscriptionsNotificationTypeRole: op(
			'subscription.getSubscriptionsNotificationTypeRole',
		),
		getSubscriptionsNotificationTypeUser: op(
			'subscription.getSubscriptionsNotificationTypeUser',
		),
		listSubscriptionsRole: op('subscription.listSubscriptionsRole'),
		listSubscriptionsUser: op('subscription.listSubscriptionsUser'),
		subscribeByNotificationTypeRole: op(
			'subscription.subscribeByNotificationTypeRole',
		),
		subscribeByNotificationTypeUser: op(
			'subscription.subscribeByNotificationTypeUser',
		),
		unsubscribeByNotificationTypeRole: op(
			'subscription.unsubscribeByNotificationTypeRole',
		),
		unsubscribeByNotificationTypeUser: op(
			'subscription.unsubscribeByNotificationTypeUser',
		),
	},
	systemLog: {
		list: op('systemLog.list'),
	},
	template: {
		create: op('template.create'),
		delete: op('template.delete'),
		get: op('template.get'),
		list: op('template.list'),
		replace: op('template.replace'),
		update: op('template.update'),
	},
	themes: {
		deleteBrandThemeBackgroundImage: op(
			'themes.deleteBrandThemeBackgroundImage',
		),
		deleteBrandThemeFavicon: op('themes.deleteBrandThemeFavicon'),
		deleteBrandThemeLogo: op('themes.deleteBrandThemeLogo'),
		get: op('themes.get'),
		list: op('themes.list'),
		replace: op('themes.replace'),
		uploadBrandThemeBackgroundImage: op(
			'themes.uploadBrandThemeBackgroundImage',
		),
		uploadBrandThemeFavicon: op('themes.uploadBrandThemeFavicon'),
		uploadBrandThemeLogo: op('themes.uploadBrandThemeLogo'),
	},
	threatInsight: {
		get: op('threatInsight.get'),
		update: op('threatInsight.update'),
	},
	trustedOrigin: {
		activate: op('trustedOrigin.activate'),
		create: op('trustedOrigin.create'),
		deactivate: op('trustedOrigin.deactivate'),
		delete: op('trustedOrigin.delete'),
		get: op('trustedOrigin.get'),
		list: op('trustedOrigin.list'),
		replace: op('trustedOrigin.replace'),
	},
	uISchema: {
		create: op('uISchema.create'),
		delete: op('uISchema.delete'),
		get: op('uISchema.get'),
		list: op('uISchema.list'),
		replace: op('uISchema.replace'),
	},
	userAuthenticatorEnrollments: {
		createAuthenticatorEnrollment: op(
			'userAuthenticatorEnrollments.createAuthenticatorEnrollment',
		),
		createTacAuthenticatorEnrollment: op(
			'userAuthenticatorEnrollments.createTacAuthenticatorEnrollment',
		),
		delete: op('userAuthenticatorEnrollments.delete'),
		get: op('userAuthenticatorEnrollments.get'),
		list: op('userAuthenticatorEnrollments.list'),
	},
	userClassification: {
		get: op('userClassification.get'),
		replace: op('userClassification.replace'),
	},
	userCred: {
		changePassword: op('userCred.changePassword'),
		changeRecoveryQuestion: op('userCred.changeRecoveryQuestion'),
		expirePassword: op('userCred.expirePassword'),
		expirePasswordWithTempPassword: op(
			'userCred.expirePasswordWithTempPassword',
		),
		forgotPassword: op('userCred.forgotPassword'),
		forgotPasswordSetNewPassword: op('userCred.forgotPasswordSetNewPassword'),
		reset: op('userCred.reset'),
	},
	userFactor: {
		activate: op('userFactor.activate'),
		enroll: op('userFactor.enroll'),
		getFactor: op('userFactor.getFactor'),
		getFactorTransactionStatus: op('userFactor.getFactorTransactionStatus'),
		getYubikeyOtpTokenById: op('userFactor.getYubikeyOtpTokenById'),
		listFactors: op('userFactor.listFactors'),
		listSupportedFactors: op('userFactor.listSupportedFactors'),
		listSupportedSecurityQuestions: op(
			'userFactor.listSupportedSecurityQuestions',
		),
		listYubikeyOtpTokens: op('userFactor.listYubikeyOtpTokens'),
		resend: op('userFactor.resend'),
		unenroll: op('userFactor.unenroll'),
		upload: op('userFactor.upload'),
		verify: op('userFactor.verify'),
	},
	userGrant: {
		deleteAllGrantsForUserAndClient: op(
			'userGrant.deleteAllGrantsForUserAndClient',
		),
		deleteAllUserGrants: op('userGrant.deleteAllUserGrants'),
		get: op('userGrant.get'),
		listGrantsForUserAndClient: op('userGrant.listGrantsForUserAndClient'),
		listUserGrants: op('userGrant.listUserGrants'),
		revoke: op('userGrant.revoke'),
	},
	userLifecycle: {
		activate: op('userLifecycle.activate'),
		deactivate: op('userLifecycle.deactivate'),
		reactivate: op('userLifecycle.reactivate'),
		reset: op('userLifecycle.reset'),
		suspend: op('userLifecycle.suspend'),
		unlock: op('userLifecycle.unlock'),
		unsuspend: op('userLifecycle.unsuspend'),
	},
	userLinkedObject: {
		assign: op('userLinkedObject.assign'),
		delete: op('userLinkedObject.delete'),
		list: op('userLinkedObject.list'),
	},
	userOAuth: {
		deleteAll: op('userOAuth.deleteAll'),
		get: op('userOAuth.get'),
		list: op('userOAuth.list'),
		revoke: op('userOAuth.revoke'),
	},
	userResources: {
		listAppLinks: op('userResources.listAppLinks'),
		listUserClients: op('userResources.listUserClients'),
		listUserDevices: op('userResources.listUserDevices'),
		listUserGroups: op('userResources.listUserGroups'),
	},
	userRisk: {
		get: op('userRisk.get'),
		upsert: op('userRisk.upsert'),
	},
	userSessions: {
		deleteAll: op('userSessions.deleteAll'),
	},
	userType: {
		create: op('userType.create'),
		delete: op('userType.delete'),
		get: op('userType.get'),
		list: op('userType.list'),
		replace: op('userType.replace'),
		update: op('userType.update'),
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		get: op('users.get'),
		list: op('users.list'),
		listUserBlocks: op('users.listUserBlocks'),
		replace: op('users.replace'),
		update: op('users.update'),
	},
	webAuthnPreregistration: {
		activate: op('webAuthnPreregistration.activate'),
		assign: op('webAuthnPreregistration.assign'),
		delete: op('webAuthnPreregistration.delete'),
		enroll: op('webAuthnPreregistration.enroll'),
		generate: op('webAuthnPreregistration.generate'),
		list: op('webAuthnPreregistration.list'),
		send: op('webAuthnPreregistration.send'),
	},
} as const;

export const oktaEndpointSchemas = {
	'agentPools.activate': oktaSchemaEntry('agentPools.activate'),
	'agentPools.create': oktaSchemaEntry('agentPools.create'),
	'agentPools.deactivate': oktaSchemaEntry('agentPools.deactivate'),
	'agentPools.delete': oktaSchemaEntry('agentPools.delete'),
	'agentPools.getAgentPoolsUpdateInstance': oktaSchemaEntry(
		'agentPools.getAgentPoolsUpdateInstance',
	),
	'agentPools.getAgentPoolsUpdateSettings': oktaSchemaEntry(
		'agentPools.getAgentPoolsUpdateSettings',
	),
	'agentPools.listAgentPools': oktaSchemaEntry('agentPools.listAgentPools'),
	'agentPools.listAgentPoolsUpdates': oktaSchemaEntry(
		'agentPools.listAgentPoolsUpdates',
	),
	'agentPools.pause': oktaSchemaEntry('agentPools.pause'),
	'agentPools.resume': oktaSchemaEntry('agentPools.resume'),
	'agentPools.retry': oktaSchemaEntry('agentPools.retry'),
	'agentPools.stop': oktaSchemaEntry('agentPools.stop'),
	'agentPools.updateAgentPoolsUpdate': oktaSchemaEntry(
		'agentPools.updateAgentPoolsUpdate',
	),
	'agentPools.updateAgentPoolsUpdateSettings': oktaSchemaEntry(
		'agentPools.updateAgentPoolsUpdateSettings',
	),
	'apiServiceIntegrations.activate': oktaSchemaEntry(
		'apiServiceIntegrations.activate',
	),
	'apiServiceIntegrations.createApiServiceIntegrationInstance': oktaSchemaEntry(
		'apiServiceIntegrations.createApiServiceIntegrationInstance',
	),
	'apiServiceIntegrations.createApiServiceIntegrationInstanceSecret':
		oktaSchemaEntry(
			'apiServiceIntegrations.createApiServiceIntegrationInstanceSecret',
		),
	'apiServiceIntegrations.deactivate': oktaSchemaEntry(
		'apiServiceIntegrations.deactivate',
	),
	'apiServiceIntegrations.deleteApiServiceIntegrationInstance': oktaSchemaEntry(
		'apiServiceIntegrations.deleteApiServiceIntegrationInstance',
	),
	'apiServiceIntegrations.deleteApiServiceIntegrationInstanceSecret':
		oktaSchemaEntry(
			'apiServiceIntegrations.deleteApiServiceIntegrationInstanceSecret',
		),
	'apiServiceIntegrations.get': oktaSchemaEntry('apiServiceIntegrations.get'),
	'apiServiceIntegrations.listApiServiceIntegrationInstanceSecrets':
		oktaSchemaEntry(
			'apiServiceIntegrations.listApiServiceIntegrationInstanceSecrets',
		),
	'apiServiceIntegrations.listApiServiceIntegrationInstances': oktaSchemaEntry(
		'apiServiceIntegrations.listApiServiceIntegrationInstances',
	),
	'apiTokens.get': oktaSchemaEntry('apiTokens.get'),
	'apiTokens.list': oktaSchemaEntry('apiTokens.list'),
	'apiTokens.revokeApiToken': oktaSchemaEntry('apiTokens.revokeApiToken'),
	'apiTokens.revokeCurrentApiToken': oktaSchemaEntry(
		'apiTokens.revokeCurrentApiToken',
	),
	'apiTokens.upsert': oktaSchemaEntry('apiTokens.upsert'),
	'applicationConnections.activate': oktaSchemaEntry(
		'applicationConnections.activate',
	),
	'applicationConnections.deactivate': oktaSchemaEntry(
		'applicationConnections.deactivate',
	),
	'applicationConnections.getDefaultProvisioningConnectionForApplication':
		oktaSchemaEntry(
			'applicationConnections.getDefaultProvisioningConnectionForApplication',
		),
	'applicationConnections.getUserProvisioningConnectionJWKS': oktaSchemaEntry(
		'applicationConnections.getUserProvisioningConnectionJWKS',
	),
	'applicationConnections.update': oktaSchemaEntry(
		'applicationConnections.update',
	),
	'applicationConnections.verify': oktaSchemaEntry(
		'applicationConnections.verify',
	),
	'applicationFeatures.get': oktaSchemaEntry('applicationFeatures.get'),
	'applicationFeatures.list': oktaSchemaEntry('applicationFeatures.list'),
	'applicationFeatures.update': oktaSchemaEntry('applicationFeatures.update'),
	'applicationGrants.get': oktaSchemaEntry('applicationGrants.get'),
	'applicationGrants.grant': oktaSchemaEntry('applicationGrants.grant'),
	'applicationGrants.list': oktaSchemaEntry('applicationGrants.list'),
	'applicationGrants.revoke': oktaSchemaEntry('applicationGrants.revoke'),
	'applicationGroups.assign': oktaSchemaEntry('applicationGroups.assign'),
	'applicationGroups.get': oktaSchemaEntry('applicationGroups.get'),
	'applicationGroups.list': oktaSchemaEntry('applicationGroups.list'),
	'applicationGroups.unassign': oktaSchemaEntry('applicationGroups.unassign'),
	'applicationGroups.update': oktaSchemaEntry('applicationGroups.update'),
	'applicationInterclientTrustMappings.create': oktaSchemaEntry(
		'applicationInterclientTrustMappings.create',
	),
	'applicationInterclientTrustMappings.delete': oktaSchemaEntry(
		'applicationInterclientTrustMappings.delete',
	),
	'applicationInterclientTrustMappings.listInterclientAllowedApplications':
		oktaSchemaEntry(
			'applicationInterclientTrustMappings.listInterclientAllowedApplications',
		),
	'applicationInterclientTrustMappings.listInterclientTargetApplications':
		oktaSchemaEntry(
			'applicationInterclientTrustMappings.listInterclientTargetApplications',
		),
	'applicationLogos.upload': oktaSchemaEntry('applicationLogos.upload'),
	'applicationPolicies.assign': oktaSchemaEntry('applicationPolicies.assign'),
	'applicationSSO.preview': oktaSchemaEntry('applicationSSO.preview'),
	'applicationSSOCredentialKey.clone': oktaSchemaEntry(
		'applicationSSOCredentialKey.clone',
	),
	'applicationSSOCredentialKey.generateApplicationKey': oktaSchemaEntry(
		'applicationSSOCredentialKey.generateApplicationKey',
	),
	'applicationSSOCredentialKey.generateCsrForApplication': oktaSchemaEntry(
		'applicationSSOCredentialKey.generateCsrForApplication',
	),
	'applicationSSOCredentialKey.getApplicationKey': oktaSchemaEntry(
		'applicationSSOCredentialKey.getApplicationKey',
	),
	'applicationSSOCredentialKey.getCsrForApplication': oktaSchemaEntry(
		'applicationSSOCredentialKey.getCsrForApplication',
	),
	'applicationSSOCredentialKey.listApplicationKeys': oktaSchemaEntry(
		'applicationSSOCredentialKey.listApplicationKeys',
	),
	'applicationSSOCredentialKey.listCsrsForApplication': oktaSchemaEntry(
		'applicationSSOCredentialKey.listCsrsForApplication',
	),
	'applicationSSOCredentialKey.publish': oktaSchemaEntry(
		'applicationSSOCredentialKey.publish',
	),
	'applicationSSOCredentialKey.revoke': oktaSchemaEntry(
		'applicationSSOCredentialKey.revoke',
	),
	'applicationSSOFederatedClaims.create': oktaSchemaEntry(
		'applicationSSOFederatedClaims.create',
	),
	'applicationSSOFederatedClaims.delete': oktaSchemaEntry(
		'applicationSSOFederatedClaims.delete',
	),
	'applicationSSOFederatedClaims.get': oktaSchemaEntry(
		'applicationSSOFederatedClaims.get',
	),
	'applicationSSOFederatedClaims.list': oktaSchemaEntry(
		'applicationSSOFederatedClaims.list',
	),
	'applicationSSOFederatedClaims.replace': oktaSchemaEntry(
		'applicationSSOFederatedClaims.replace',
	),
	'applicationSSOPublicKeys.activateOAuth2ClientJsonWebKey': oktaSchemaEntry(
		'applicationSSOPublicKeys.activateOAuth2ClientJsonWebKey',
	),
	'applicationSSOPublicKeys.activateOAuth2ClientSecret': oktaSchemaEntry(
		'applicationSSOPublicKeys.activateOAuth2ClientSecret',
	),
	'applicationSSOPublicKeys.add': oktaSchemaEntry(
		'applicationSSOPublicKeys.add',
	),
	'applicationSSOPublicKeys.create': oktaSchemaEntry(
		'applicationSSOPublicKeys.create',
	),
	'applicationSSOPublicKeys.deactivateOAuth2ClientJsonWebKey': oktaSchemaEntry(
		'applicationSSOPublicKeys.deactivateOAuth2ClientJsonWebKey',
	),
	'applicationSSOPublicKeys.deactivateOAuth2ClientSecret': oktaSchemaEntry(
		'applicationSSOPublicKeys.deactivateOAuth2ClientSecret',
	),
	'applicationSSOPublicKeys.delete': oktaSchemaEntry(
		'applicationSSOPublicKeys.delete',
	),
	'applicationSSOPublicKeys.deletejwk': oktaSchemaEntry(
		'applicationSSOPublicKeys.deletejwk',
	),
	'applicationSSOPublicKeys.getJwk': oktaSchemaEntry(
		'applicationSSOPublicKeys.getJwk',
	),
	'applicationSSOPublicKeys.getOAuth2ClientSecret': oktaSchemaEntry(
		'applicationSSOPublicKeys.getOAuth2ClientSecret',
	),
	'applicationSSOPublicKeys.listJwk': oktaSchemaEntry(
		'applicationSSOPublicKeys.listJwk',
	),
	'applicationSSOPublicKeys.listOAuth2ClientSecrets': oktaSchemaEntry(
		'applicationSSOPublicKeys.listOAuth2ClientSecrets',
	),
	'applicationTokens.deleteAll': oktaSchemaEntry('applicationTokens.deleteAll'),
	'applicationTokens.get': oktaSchemaEntry('applicationTokens.get'),
	'applicationTokens.list': oktaSchemaEntry('applicationTokens.list'),
	'applicationTokens.revoke': oktaSchemaEntry('applicationTokens.revoke'),
	'applicationUsers.assign': oktaSchemaEntry('applicationUsers.assign'),
	'applicationUsers.get': oktaSchemaEntry('applicationUsers.get'),
	'applicationUsers.list': oktaSchemaEntry('applicationUsers.list'),
	'applicationUsers.unassign': oktaSchemaEntry('applicationUsers.unassign'),
	'applicationUsers.update': oktaSchemaEntry('applicationUsers.update'),
	'applications.activate': oktaSchemaEntry('applications.activate'),
	'applications.create': oktaSchemaEntry('applications.create'),
	'applications.deactivate': oktaSchemaEntry('applications.deactivate'),
	'applications.delete': oktaSchemaEntry('applications.delete'),
	'applications.get': oktaSchemaEntry('applications.get'),
	'applications.list': oktaSchemaEntry('applications.list'),
	'applications.replace': oktaSchemaEntry('applications.replace'),
	'associatedDomainCustomizations.getAllWellKnownURIs': oktaSchemaEntry(
		'associatedDomainCustomizations.getAllWellKnownURIs',
	),
	'associatedDomainCustomizations.getAppleAppSiteAssociationWellKnownURI':
		oktaSchemaEntry(
			'associatedDomainCustomizations.getAppleAppSiteAssociationWellKnownURI',
		),
	'associatedDomainCustomizations.getAssetLinksWellKnownURI': oktaSchemaEntry(
		'associatedDomainCustomizations.getAssetLinksWellKnownURI',
	),
	'associatedDomainCustomizations.getBrandWellKnownURI': oktaSchemaEntry(
		'associatedDomainCustomizations.getBrandWellKnownURI',
	),
	'associatedDomainCustomizations.getRootBrandWellKnownURI': oktaSchemaEntry(
		'associatedDomainCustomizations.getRootBrandWellKnownURI',
	),
	'associatedDomainCustomizations.getWebAuthnWellKnownURI': oktaSchemaEntry(
		'associatedDomainCustomizations.getWebAuthnWellKnownURI',
	),
	'associatedDomainCustomizations.replace': oktaSchemaEntry(
		'associatedDomainCustomizations.replace',
	),
	'attackProtection.getAuthenticatorSettings': oktaSchemaEntry(
		'attackProtection.getAuthenticatorSettings',
	),
	'attackProtection.getUserLockoutSettings': oktaSchemaEntry(
		'attackProtection.getUserLockoutSettings',
	),
	'attackProtection.replaceAuthenticatorSettings': oktaSchemaEntry(
		'attackProtection.replaceAuthenticatorSettings',
	),
	'attackProtection.replaceUserLockoutSettings': oktaSchemaEntry(
		'attackProtection.replaceUserLockoutSettings',
	),
	'authenticator.activateAuthenticator': oktaSchemaEntry(
		'authenticator.activateAuthenticator',
	),
	'authenticator.activateAuthenticatorMethod': oktaSchemaEntry(
		'authenticator.activateAuthenticatorMethod',
	),
	'authenticator.createAuthenticator': oktaSchemaEntry(
		'authenticator.createAuthenticator',
	),
	'authenticator.createCustomAAGUID': oktaSchemaEntry(
		'authenticator.createCustomAAGUID',
	),
	'authenticator.deactivateAuthenticator': oktaSchemaEntry(
		'authenticator.deactivateAuthenticator',
	),
	'authenticator.deactivateAuthenticatorMethod': oktaSchemaEntry(
		'authenticator.deactivateAuthenticatorMethod',
	),
	'authenticator.delete': oktaSchemaEntry('authenticator.delete'),
	'authenticator.getAuthenticator': oktaSchemaEntry(
		'authenticator.getAuthenticator',
	),
	'authenticator.getAuthenticatorMethod': oktaSchemaEntry(
		'authenticator.getAuthenticatorMethod',
	),
	'authenticator.getCustomAAGUID': oktaSchemaEntry(
		'authenticator.getCustomAAGUID',
	),
	'authenticator.getWellKnownAppAuthenticatorConfiguration': oktaSchemaEntry(
		'authenticator.getWellKnownAppAuthenticatorConfiguration',
	),
	'authenticator.listAllCustomAAGUIDs': oktaSchemaEntry(
		'authenticator.listAllCustomAAGUIDs',
	),
	'authenticator.listAuthenticatorMethods': oktaSchemaEntry(
		'authenticator.listAuthenticatorMethods',
	),
	'authenticator.listAuthenticators': oktaSchemaEntry(
		'authenticator.listAuthenticators',
	),
	'authenticator.replaceAuthenticator': oktaSchemaEntry(
		'authenticator.replaceAuthenticator',
	),
	'authenticator.replaceAuthenticatorMethod': oktaSchemaEntry(
		'authenticator.replaceAuthenticatorMethod',
	),
	'authenticator.replaceCustomAAGUID': oktaSchemaEntry(
		'authenticator.replaceCustomAAGUID',
	),
	'authenticator.update': oktaSchemaEntry('authenticator.update'),
	'authenticator.verify': oktaSchemaEntry('authenticator.verify'),
	'authorizationServer.activate': oktaSchemaEntry(
		'authorizationServer.activate',
	),
	'authorizationServer.create': oktaSchemaEntry('authorizationServer.create'),
	'authorizationServer.deactivate': oktaSchemaEntry(
		'authorizationServer.deactivate',
	),
	'authorizationServer.delete': oktaSchemaEntry('authorizationServer.delete'),
	'authorizationServer.get': oktaSchemaEntry('authorizationServer.get'),
	'authorizationServer.list': oktaSchemaEntry('authorizationServer.list'),
	'authorizationServer.replace': oktaSchemaEntry('authorizationServer.replace'),
	'authorizationServerAssoc.create': oktaSchemaEntry(
		'authorizationServerAssoc.create',
	),
	'authorizationServerAssoc.delete': oktaSchemaEntry(
		'authorizationServerAssoc.delete',
	),
	'authorizationServerAssoc.list': oktaSchemaEntry(
		'authorizationServerAssoc.list',
	),
	'authorizationServerClaims.create': oktaSchemaEntry(
		'authorizationServerClaims.create',
	),
	'authorizationServerClaims.delete': oktaSchemaEntry(
		'authorizationServerClaims.delete',
	),
	'authorizationServerClaims.get': oktaSchemaEntry(
		'authorizationServerClaims.get',
	),
	'authorizationServerClaims.list': oktaSchemaEntry(
		'authorizationServerClaims.list',
	),
	'authorizationServerClaims.replace': oktaSchemaEntry(
		'authorizationServerClaims.replace',
	),
	'authorizationServerClients.deleteAll': oktaSchemaEntry(
		'authorizationServerClients.deleteAll',
	),
	'authorizationServerClients.get': oktaSchemaEntry(
		'authorizationServerClients.get',
	),
	'authorizationServerClients.listOAuth2ClientsForAuthorizationServer':
		oktaSchemaEntry(
			'authorizationServerClients.listOAuth2ClientsForAuthorizationServer',
		),
	'authorizationServerClients.listRefreshTokensForAuthorizationServerAndClient':
		oktaSchemaEntry(
			'authorizationServerClients.listRefreshTokensForAuthorizationServerAndClient',
		),
	'authorizationServerClients.revoke': oktaSchemaEntry(
		'authorizationServerClients.revoke',
	),
	'authorizationServerKeys.get': oktaSchemaEntry('authorizationServerKeys.get'),
	'authorizationServerKeys.list': oktaSchemaEntry(
		'authorizationServerKeys.list',
	),
	'authorizationServerKeys.rotate': oktaSchemaEntry(
		'authorizationServerKeys.rotate',
	),
	'authorizationServerPolicies.activate': oktaSchemaEntry(
		'authorizationServerPolicies.activate',
	),
	'authorizationServerPolicies.create': oktaSchemaEntry(
		'authorizationServerPolicies.create',
	),
	'authorizationServerPolicies.deactivate': oktaSchemaEntry(
		'authorizationServerPolicies.deactivate',
	),
	'authorizationServerPolicies.delete': oktaSchemaEntry(
		'authorizationServerPolicies.delete',
	),
	'authorizationServerPolicies.get': oktaSchemaEntry(
		'authorizationServerPolicies.get',
	),
	'authorizationServerPolicies.list': oktaSchemaEntry(
		'authorizationServerPolicies.list',
	),
	'authorizationServerPolicies.replace': oktaSchemaEntry(
		'authorizationServerPolicies.replace',
	),
	'authorizationServerRules.activate': oktaSchemaEntry(
		'authorizationServerRules.activate',
	),
	'authorizationServerRules.create': oktaSchemaEntry(
		'authorizationServerRules.create',
	),
	'authorizationServerRules.deactivate': oktaSchemaEntry(
		'authorizationServerRules.deactivate',
	),
	'authorizationServerRules.delete': oktaSchemaEntry(
		'authorizationServerRules.delete',
	),
	'authorizationServerRules.get': oktaSchemaEntry(
		'authorizationServerRules.get',
	),
	'authorizationServerRules.list': oktaSchemaEntry(
		'authorizationServerRules.list',
	),
	'authorizationServerRules.replace': oktaSchemaEntry(
		'authorizationServerRules.replace',
	),
	'authorizationServerScopes.create': oktaSchemaEntry(
		'authorizationServerScopes.create',
	),
	'authorizationServerScopes.delete': oktaSchemaEntry(
		'authorizationServerScopes.delete',
	),
	'authorizationServerScopes.get': oktaSchemaEntry(
		'authorizationServerScopes.get',
	),
	'authorizationServerScopes.list': oktaSchemaEntry(
		'authorizationServerScopes.list',
	),
	'authorizationServerScopes.replace': oktaSchemaEntry(
		'authorizationServerScopes.replace',
	),
	'behavior.activate': oktaSchemaEntry('behavior.activate'),
	'behavior.create': oktaSchemaEntry('behavior.create'),
	'behavior.deactivate': oktaSchemaEntry('behavior.deactivate'),
	'behavior.delete': oktaSchemaEntry('behavior.delete'),
	'behavior.get': oktaSchemaEntry('behavior.get'),
	'behavior.list': oktaSchemaEntry('behavior.list'),
	'behavior.replace': oktaSchemaEntry('behavior.replace'),
	'botProtection.get': oktaSchemaEntry('botProtection.get'),
	'botProtection.update': oktaSchemaEntry('botProtection.update'),
	'brands.create': oktaSchemaEntry('brands.create'),
	'brands.delete': oktaSchemaEntry('brands.delete'),
	'brands.get': oktaSchemaEntry('brands.get'),
	'brands.listBrandDomains': oktaSchemaEntry('brands.listBrandDomains'),
	'brands.listBrands': oktaSchemaEntry('brands.listBrands'),
	'brands.replace': oktaSchemaEntry('brands.replace'),
	'captcha.create': oktaSchemaEntry('captcha.create'),
	'captcha.deleteCaptchaInstance': oktaSchemaEntry(
		'captcha.deleteCaptchaInstance',
	),
	'captcha.deleteOrgCaptchaSettings': oktaSchemaEntry(
		'captcha.deleteOrgCaptchaSettings',
	),
	'captcha.getCaptchaInstance': oktaSchemaEntry('captcha.getCaptchaInstance'),
	'captcha.getOrgCaptchaSettings': oktaSchemaEntry(
		'captcha.getOrgCaptchaSettings',
	),
	'captcha.list': oktaSchemaEntry('captcha.list'),
	'captcha.replace': oktaSchemaEntry('captcha.replace'),
	'captcha.replaces': oktaSchemaEntry('captcha.replaces'),
	'captcha.update': oktaSchemaEntry('captcha.update'),
	'customDomain.create': oktaSchemaEntry('customDomain.create'),
	'customDomain.delete': oktaSchemaEntry('customDomain.delete'),
	'customDomain.get': oktaSchemaEntry('customDomain.get'),
	'customDomain.list': oktaSchemaEntry('customDomain.list'),
	'customDomain.replace': oktaSchemaEntry('customDomain.replace'),
	'customDomain.upsert': oktaSchemaEntry('customDomain.upsert'),
	'customDomain.verify': oktaSchemaEntry('customDomain.verify'),
	'customPages.deleteCustomizedErrorPage': oktaSchemaEntry(
		'customPages.deleteCustomizedErrorPage',
	),
	'customPages.deleteCustomizedSignInPage': oktaSchemaEntry(
		'customPages.deleteCustomizedSignInPage',
	),
	'customPages.deletePreviewErrorPage': oktaSchemaEntry(
		'customPages.deletePreviewErrorPage',
	),
	'customPages.deletePreviewSignInPage': oktaSchemaEntry(
		'customPages.deletePreviewSignInPage',
	),
	'customPages.getCustomizedErrorPage': oktaSchemaEntry(
		'customPages.getCustomizedErrorPage',
	),
	'customPages.getCustomizedSignInPage': oktaSchemaEntry(
		'customPages.getCustomizedSignInPage',
	),
	'customPages.getDefaultErrorPage': oktaSchemaEntry(
		'customPages.getDefaultErrorPage',
	),
	'customPages.getDefaultSignInPage': oktaSchemaEntry(
		'customPages.getDefaultSignInPage',
	),
	'customPages.getErrorPage': oktaSchemaEntry('customPages.getErrorPage'),
	'customPages.getPreviewErrorPage': oktaSchemaEntry(
		'customPages.getPreviewErrorPage',
	),
	'customPages.getPreviewSignInPage': oktaSchemaEntry(
		'customPages.getPreviewSignInPage',
	),
	'customPages.getSignInPage': oktaSchemaEntry('customPages.getSignInPage'),
	'customPages.getSignOutPageSettings': oktaSchemaEntry(
		'customPages.getSignOutPageSettings',
	),
	'customPages.list': oktaSchemaEntry('customPages.list'),
	'customPages.replaceCustomizedErrorPage': oktaSchemaEntry(
		'customPages.replaceCustomizedErrorPage',
	),
	'customPages.replaceCustomizedSignInPage': oktaSchemaEntry(
		'customPages.replaceCustomizedSignInPage',
	),
	'customPages.replacePreviewErrorPage': oktaSchemaEntry(
		'customPages.replacePreviewErrorPage',
	),
	'customPages.replacePreviewSignInPage': oktaSchemaEntry(
		'customPages.replacePreviewSignInPage',
	),
	'customPages.replaceSignOutPageSettings': oktaSchemaEntry(
		'customPages.replaceSignOutPageSettings',
	),
	'customTelephonyProvider.activate': oktaSchemaEntry(
		'customTelephonyProvider.activate',
	),
	'customTelephonyProvider.create': oktaSchemaEntry(
		'customTelephonyProvider.create',
	),
	'customTelephonyProvider.deactivate': oktaSchemaEntry(
		'customTelephonyProvider.deactivate',
	),
	'customTelephonyProvider.delete': oktaSchemaEntry(
		'customTelephonyProvider.delete',
	),
	'customTelephonyProvider.get': oktaSchemaEntry('customTelephonyProvider.get'),
	'customTelephonyProvider.list': oktaSchemaEntry(
		'customTelephonyProvider.list',
	),
	'customTelephonyProvider.send': oktaSchemaEntry(
		'customTelephonyProvider.send',
	),
	'customTelephonyProvider.set': oktaSchemaEntry('customTelephonyProvider.set'),
	'customTelephonyProvider.update': oktaSchemaEntry(
		'customTelephonyProvider.update',
	),
	'customTemplates.create': oktaSchemaEntry('customTemplates.create'),
	'customTemplates.delete': oktaSchemaEntry('customTemplates.delete'),
	'customTemplates.deleteAll': oktaSchemaEntry('customTemplates.deleteAll'),
	'customTemplates.getCustomizationPreview': oktaSchemaEntry(
		'customTemplates.getCustomizationPreview',
	),
	'customTemplates.getEmailCustomization': oktaSchemaEntry(
		'customTemplates.getEmailCustomization',
	),
	'customTemplates.getEmailDefaultContent': oktaSchemaEntry(
		'customTemplates.getEmailDefaultContent',
	),
	'customTemplates.getEmailDefaultPreview': oktaSchemaEntry(
		'customTemplates.getEmailDefaultPreview',
	),
	'customTemplates.getEmailSettings': oktaSchemaEntry(
		'customTemplates.getEmailSettings',
	),
	'customTemplates.getEmailTemplate': oktaSchemaEntry(
		'customTemplates.getEmailTemplate',
	),
	'customTemplates.listEmailCustomizations': oktaSchemaEntry(
		'customTemplates.listEmailCustomizations',
	),
	'customTemplates.listEmailTemplates': oktaSchemaEntry(
		'customTemplates.listEmailTemplates',
	),
	'customTemplates.replaceEmailCustomization': oktaSchemaEntry(
		'customTemplates.replaceEmailCustomization',
	),
	'customTemplates.replaceEmailSettings': oktaSchemaEntry(
		'customTemplates.replaceEmailSettings',
	),
	'customTemplates.send': oktaSchemaEntry('customTemplates.send'),
	'device.activate': oktaSchemaEntry('device.activate'),
	'device.deactivate': oktaSchemaEntry('device.deactivate'),
	'device.delete': oktaSchemaEntry('device.delete'),
	'device.getDevice': oktaSchemaEntry('device.getDevice'),
	'device.getDeviceOSAccount': oktaSchemaEntry('device.getDeviceOSAccount'),
	'device.listDeviceOSAccounts': oktaSchemaEntry('device.listDeviceOSAccounts'),
	'device.listDeviceUsers': oktaSchemaEntry('device.listDeviceUsers'),
	'device.listDevices': oktaSchemaEntry('device.listDevices'),
	'device.suspend': oktaSchemaEntry('device.suspend'),
	'device.unsuspend': oktaSchemaEntry('device.unsuspend'),
	'deviceAssurance.create': oktaSchemaEntry('deviceAssurance.create'),
	'deviceAssurance.delete': oktaSchemaEntry('deviceAssurance.delete'),
	'deviceAssurance.get': oktaSchemaEntry('deviceAssurance.get'),
	'deviceAssurance.list': oktaSchemaEntry('deviceAssurance.list'),
	'deviceAssurance.replace': oktaSchemaEntry('deviceAssurance.replace'),
	'deviceIntegrations.activate': oktaSchemaEntry('deviceIntegrations.activate'),
	'deviceIntegrations.deactivate': oktaSchemaEntry(
		'deviceIntegrations.deactivate',
	),
	'deviceIntegrations.get': oktaSchemaEntry('deviceIntegrations.get'),
	'deviceIntegrations.list': oktaSchemaEntry('deviceIntegrations.list'),
	'devicePostureCheck.create': oktaSchemaEntry('devicePostureCheck.create'),
	'devicePostureCheck.delete': oktaSchemaEntry('devicePostureCheck.delete'),
	'devicePostureCheck.get': oktaSchemaEntry('devicePostureCheck.get'),
	'devicePostureCheck.listDefaultDevicePostureChecks': oktaSchemaEntry(
		'devicePostureCheck.listDefaultDevicePostureChecks',
	),
	'devicePostureCheck.listDevicePostureChecks': oktaSchemaEntry(
		'devicePostureCheck.listDevicePostureChecks',
	),
	'devicePostureCheck.replace': oktaSchemaEntry('devicePostureCheck.replace'),
	'directoriesIntegration.get': oktaSchemaEntry('directoriesIntegration.get'),
	'directoriesIntegration.submit': oktaSchemaEntry(
		'directoriesIntegration.submit',
	),
	'directoriesIntegration.update': oktaSchemaEntry(
		'directoriesIntegration.update',
	),
	'disasterRecovery.getDRStatus': oktaSchemaEntry(
		'disasterRecovery.getDRStatus',
	),
	'disasterRecovery.getDRStatusForDomain': oktaSchemaEntry(
		'disasterRecovery.getDRStatusForDomain',
	),
	'disasterRecovery.startOrgFailback': oktaSchemaEntry(
		'disasterRecovery.startOrgFailback',
	),
	'disasterRecovery.startOrgFailover': oktaSchemaEntry(
		'disasterRecovery.startOrgFailover',
	),
	'emailCustomization.bulk': oktaSchemaEntry('emailCustomization.bulk'),
	'emailDomain.create': oktaSchemaEntry('emailDomain.create'),
	'emailDomain.delete': oktaSchemaEntry('emailDomain.delete'),
	'emailDomain.get': oktaSchemaEntry('emailDomain.get'),
	'emailDomain.list': oktaSchemaEntry('emailDomain.list'),
	'emailDomain.replace': oktaSchemaEntry('emailDomain.replace'),
	'emailDomain.verify': oktaSchemaEntry('emailDomain.verify'),
	'emailServer.create': oktaSchemaEntry('emailServer.create'),
	'emailServer.delete': oktaSchemaEntry('emailServer.delete'),
	'emailServer.get': oktaSchemaEntry('emailServer.get'),
	'emailServer.list': oktaSchemaEntry('emailServer.list'),
	'emailServer.test': oktaSchemaEntry('emailServer.test'),
	'emailServer.update': oktaSchemaEntry('emailServer.update'),
	'eventHooks.activate': oktaSchemaEntry('eventHooks.activate'),
	'eventHooks.create': oktaSchemaEntry('eventHooks.create'),
	'eventHooks.deactivate': oktaSchemaEntry('eventHooks.deactivate'),
	'eventHooks.delete': oktaSchemaEntry('eventHooks.delete'),
	'eventHooks.get': oktaSchemaEntry('eventHooks.get'),
	'eventHooks.list': oktaSchemaEntry('eventHooks.list'),
	'eventHooks.replace': oktaSchemaEntry('eventHooks.replace'),
	'eventHooks.verify': oktaSchemaEntry('eventHooks.verify'),
	'feature.get': oktaSchemaEntry('feature.get'),
	'feature.listFeatureDependencies': oktaSchemaEntry(
		'feature.listFeatureDependencies',
	),
	'feature.listFeatureDependents': oktaSchemaEntry(
		'feature.listFeatureDependents',
	),
	'feature.listFeatures': oktaSchemaEntry('feature.listFeatures'),
	'feature.update': oktaSchemaEntry('feature.update'),
	'governanceBundle.create': oktaSchemaEntry('governanceBundle.create'),
	'governanceBundle.delete': oktaSchemaEntry('governanceBundle.delete'),
	'governanceBundle.getGovernanceBundle': oktaSchemaEntry(
		'governanceBundle.getGovernanceBundle',
	),
	'governanceBundle.getOptInStatus': oktaSchemaEntry(
		'governanceBundle.getOptInStatus',
	),
	'governanceBundle.listBundleEntitlementValues': oktaSchemaEntry(
		'governanceBundle.listBundleEntitlementValues',
	),
	'governanceBundle.listBundleEntitlements': oktaSchemaEntry(
		'governanceBundle.listBundleEntitlements',
	),
	'governanceBundle.listGovernanceBundles': oktaSchemaEntry(
		'governanceBundle.listGovernanceBundles',
	),
	'governanceBundle.optIn': oktaSchemaEntry('governanceBundle.optIn'),
	'governanceBundle.optOut': oktaSchemaEntry('governanceBundle.optOut'),
	'governanceBundle.replace': oktaSchemaEntry('governanceBundle.replace'),
	'groupOwner.assign': oktaSchemaEntry('groupOwner.assign'),
	'groupOwner.delete': oktaSchemaEntry('groupOwner.delete'),
	'groupOwner.list': oktaSchemaEntry('groupOwner.list'),
	'groupPushMapping.create': oktaSchemaEntry('groupPushMapping.create'),
	'groupPushMapping.delete': oktaSchemaEntry('groupPushMapping.delete'),
	'groupPushMapping.get': oktaSchemaEntry('groupPushMapping.get'),
	'groupPushMapping.list': oktaSchemaEntry('groupPushMapping.list'),
	'groupPushMapping.update': oktaSchemaEntry('groupPushMapping.update'),
	'groupRule.activate': oktaSchemaEntry('groupRule.activate'),
	'groupRule.create': oktaSchemaEntry('groupRule.create'),
	'groupRule.deactivate': oktaSchemaEntry('groupRule.deactivate'),
	'groupRule.delete': oktaSchemaEntry('groupRule.delete'),
	'groupRule.get': oktaSchemaEntry('groupRule.get'),
	'groupRule.list': oktaSchemaEntry('groupRule.list'),
	'groupRule.replace': oktaSchemaEntry('groupRule.replace'),
	'groups.add': oktaSchemaEntry('groups.add'),
	'groups.assign': oktaSchemaEntry('groups.assign'),
	'groups.delete': oktaSchemaEntry('groups.delete'),
	'groups.get': oktaSchemaEntry('groups.get'),
	'groups.list': oktaSchemaEntry('groups.list'),
	'groups.listAssignedApplicationsForGroup': oktaSchemaEntry(
		'groups.listAssignedApplicationsForGroup',
	),
	'groups.listGroupUsers': oktaSchemaEntry('groups.listGroupUsers'),
	'groups.replace': oktaSchemaEntry('groups.replace'),
	'groups.unassign': oktaSchemaEntry('groups.unassign'),
	'hookKey.create': oktaSchemaEntry('hookKey.create'),
	'hookKey.delete': oktaSchemaEntry('hookKey.delete'),
	'hookKey.getHookKey': oktaSchemaEntry('hookKey.getHookKey'),
	'hookKey.getPublicKey': oktaSchemaEntry('hookKey.getPublicKey'),
	'hookKey.list': oktaSchemaEntry('hookKey.list'),
	'hookKey.replace': oktaSchemaEntry('hookKey.replace'),
	'identityProvider.activate': oktaSchemaEntry('identityProvider.activate'),
	'identityProvider.create': oktaSchemaEntry('identityProvider.create'),
	'identityProvider.deactivate': oktaSchemaEntry('identityProvider.deactivate'),
	'identityProvider.delete': oktaSchemaEntry('identityProvider.delete'),
	'identityProvider.get': oktaSchemaEntry('identityProvider.get'),
	'identityProvider.list': oktaSchemaEntry('identityProvider.list'),
	'identityProvider.replace': oktaSchemaEntry('identityProvider.replace'),
	'identityProviderKeys.create': oktaSchemaEntry('identityProviderKeys.create'),
	'identityProviderKeys.delete': oktaSchemaEntry('identityProviderKeys.delete'),
	'identityProviderKeys.get': oktaSchemaEntry('identityProviderKeys.get'),
	'identityProviderKeys.list': oktaSchemaEntry('identityProviderKeys.list'),
	'identityProviderKeys.replace': oktaSchemaEntry(
		'identityProviderKeys.replace',
	),
	'identityProviderSigningKeys.clone': oktaSchemaEntry(
		'identityProviderSigningKeys.clone',
	),
	'identityProviderSigningKeys.generateCsrForIdentityProvider': oktaSchemaEntry(
		'identityProviderSigningKeys.generateCsrForIdentityProvider',
	),
	'identityProviderSigningKeys.generateIdentityProviderSigningKey':
		oktaSchemaEntry(
			'identityProviderSigningKeys.generateIdentityProviderSigningKey',
		),
	'identityProviderSigningKeys.getCsrForIdentityProvider': oktaSchemaEntry(
		'identityProviderSigningKeys.getCsrForIdentityProvider',
	),
	'identityProviderSigningKeys.getIdentityProviderSigningKey': oktaSchemaEntry(
		'identityProviderSigningKeys.getIdentityProviderSigningKey',
	),
	'identityProviderSigningKeys.listActiveIdentityProviderSigningKey':
		oktaSchemaEntry(
			'identityProviderSigningKeys.listActiveIdentityProviderSigningKey',
		),
	'identityProviderSigningKeys.listCsrsForIdentityProvider': oktaSchemaEntry(
		'identityProviderSigningKeys.listCsrsForIdentityProvider',
	),
	'identityProviderSigningKeys.listIdentityProviderSigningKeys':
		oktaSchemaEntry(
			'identityProviderSigningKeys.listIdentityProviderSigningKeys',
		),
	'identityProviderSigningKeys.publish': oktaSchemaEntry(
		'identityProviderSigningKeys.publish',
	),
	'identityProviderSigningKeys.revoke': oktaSchemaEntry(
		'identityProviderSigningKeys.revoke',
	),
	'identityProviderUsers.get': oktaSchemaEntry('identityProviderUsers.get'),
	'identityProviderUsers.link': oktaSchemaEntry('identityProviderUsers.link'),
	'identityProviderUsers.listIdentityProviderApplicationUsers': oktaSchemaEntry(
		'identityProviderUsers.listIdentityProviderApplicationUsers',
	),
	'identityProviderUsers.listSocialAuthTokens': oktaSchemaEntry(
		'identityProviderUsers.listSocialAuthTokens',
	),
	'identityProviderUsers.listUserIdentityProviders': oktaSchemaEntry(
		'identityProviderUsers.listUserIdentityProviders',
	),
	'identityProviderUsers.unlink': oktaSchemaEntry(
		'identityProviderUsers.unlink',
	),
	'identitySource.createIdentitySourceGroups': oktaSchemaEntry(
		'identitySource.createIdentitySourceGroups',
	),
	'identitySource.createIdentitySourceGroupsMemberships': oktaSchemaEntry(
		'identitySource.createIdentitySourceGroupsMemberships',
	),
	'identitySource.createIdentitySourceSession': oktaSchemaEntry(
		'identitySource.createIdentitySourceSession',
	),
	'identitySource.createIdentitySourceUser': oktaSchemaEntry(
		'identitySource.createIdentitySourceUser',
	),
	'identitySource.deleteIdentitySourceGroup': oktaSchemaEntry(
		'identitySource.deleteIdentitySourceGroup',
	),
	'identitySource.deleteIdentitySourceGroupMemberships': oktaSchemaEntry(
		'identitySource.deleteIdentitySourceGroupMemberships',
	),
	'identitySource.deleteIdentitySourceUser': oktaSchemaEntry(
		'identitySource.deleteIdentitySourceUser',
	),
	'identitySource.getIdentitySourceGroup': oktaSchemaEntry(
		'identitySource.getIdentitySourceGroup',
	),
	'identitySource.getIdentitySourceGroupMemberships': oktaSchemaEntry(
		'identitySource.getIdentitySourceGroupMemberships',
	),
	'identitySource.getIdentitySourceSession': oktaSchemaEntry(
		'identitySource.getIdentitySourceSession',
	),
	'identitySource.getIdentitySourceUser': oktaSchemaEntry(
		'identitySource.getIdentitySourceUser',
	),
	'identitySource.replace': oktaSchemaEntry('identitySource.replace'),
	'identitySource.start': oktaSchemaEntry('identitySource.start'),
	'identitySource.updateIdentitySourceGroups': oktaSchemaEntry(
		'identitySource.updateIdentitySourceGroups',
	),
	'identitySource.updateIdentitySourceUsers': oktaSchemaEntry(
		'identitySource.updateIdentitySourceUsers',
	),
	'identitySource.uploadIdentitySourceDataForDelete': oktaSchemaEntry(
		'identitySource.uploadIdentitySourceDataForDelete',
	),
	'identitySource.uploadIdentitySourceDataForUpsert': oktaSchemaEntry(
		'identitySource.uploadIdentitySourceDataForUpsert',
	),
	'identitySource.uploadIdentitySourceGroupMembershipsForDelete':
		oktaSchemaEntry(
			'identitySource.uploadIdentitySourceGroupMembershipsForDelete',
		),
	'identitySource.uploadIdentitySourceGroupMembershipsForUpsert':
		oktaSchemaEntry(
			'identitySource.uploadIdentitySourceGroupMembershipsForUpsert',
		),
	'identitySource.uploadIdentitySourceGroupsDataForDelete': oktaSchemaEntry(
		'identitySource.uploadIdentitySourceGroupsDataForDelete',
	),
	'identitySource.uploadIdentitySourceGroupsForUpsert': oktaSchemaEntry(
		'identitySource.uploadIdentitySourceGroupsForUpsert',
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
	'linkedObject.create': oktaSchemaEntry('linkedObject.create'),
	'linkedObject.delete': oktaSchemaEntry('linkedObject.delete'),
	'linkedObject.get': oktaSchemaEntry('linkedObject.get'),
	'linkedObject.list': oktaSchemaEntry('linkedObject.list'),
	'logStream.activate': oktaSchemaEntry('logStream.activate'),
	'logStream.create': oktaSchemaEntry('logStream.create'),
	'logStream.deactivate': oktaSchemaEntry('logStream.deactivate'),
	'logStream.delete': oktaSchemaEntry('logStream.delete'),
	'logStream.get': oktaSchemaEntry('logStream.get'),
	'logStream.list': oktaSchemaEntry('logStream.list'),
	'logStream.replace': oktaSchemaEntry('logStream.replace'),
	'networkZone.activate': oktaSchemaEntry('networkZone.activate'),
	'networkZone.create': oktaSchemaEntry('networkZone.create'),
	'networkZone.deactivate': oktaSchemaEntry('networkZone.deactivate'),
	'networkZone.delete': oktaSchemaEntry('networkZone.delete'),
	'networkZone.get': oktaSchemaEntry('networkZone.get'),
	'networkZone.list': oktaSchemaEntry('networkZone.list'),
	'networkZone.replace': oktaSchemaEntry('networkZone.replace'),
	'oAuth2ResourceServerCredentialsKeys.activate': oktaSchemaEntry(
		'oAuth2ResourceServerCredentialsKeys.activate',
	),
	'oAuth2ResourceServerCredentialsKeys.add': oktaSchemaEntry(
		'oAuth2ResourceServerCredentialsKeys.add',
	),
	'oAuth2ResourceServerCredentialsKeys.deactivate': oktaSchemaEntry(
		'oAuth2ResourceServerCredentialsKeys.deactivate',
	),
	'oAuth2ResourceServerCredentialsKeys.delete': oktaSchemaEntry(
		'oAuth2ResourceServerCredentialsKeys.delete',
	),
	'oAuth2ResourceServerCredentialsKeys.get': oktaSchemaEntry(
		'oAuth2ResourceServerCredentialsKeys.get',
	),
	'oAuth2ResourceServerCredentialsKeys.list': oktaSchemaEntry(
		'oAuth2ResourceServerCredentialsKeys.list',
	),
	'oktaApplicationSettings.get': oktaSchemaEntry('oktaApplicationSettings.get'),
	'oktaApplicationSettings.replace': oktaSchemaEntry(
		'oktaApplicationSettings.replace',
	),
	'oktaManagedUserAccount.create': oktaSchemaEntry(
		'oktaManagedUserAccount.create',
	),
	'oktaManagedUserAccount.delete': oktaSchemaEntry(
		'oktaManagedUserAccount.delete',
	),
	'oktaManagedUserAccount.get': oktaSchemaEntry('oktaManagedUserAccount.get'),
	'oktaManagedUserAccount.list': oktaSchemaEntry('oktaManagedUserAccount.list'),
	'oktaManagedUserAccount.update': oktaSchemaEntry(
		'oktaManagedUserAccount.update',
	),
	'orgCreator.create': oktaSchemaEntry('orgCreator.create'),
	'orgSettingAdmin.assign': oktaSchemaEntry('orgSettingAdmin.assign'),
	'orgSettingAdmin.getAutoAssignAdminAppSetting': oktaSchemaEntry(
		'orgSettingAdmin.getAutoAssignAdminAppSetting',
	),
	'orgSettingAdmin.getClientPrivilegesSetting': oktaSchemaEntry(
		'orgSettingAdmin.getClientPrivilegesSetting',
	),
	'orgSettingAdmin.getThirdPartyAdminSetting': oktaSchemaEntry(
		'orgSettingAdmin.getThirdPartyAdminSetting',
	),
	'orgSettingAdmin.updateAutoAssignAdminAppSetting': oktaSchemaEntry(
		'orgSettingAdmin.updateAutoAssignAdminAppSetting',
	),
	'orgSettingAdmin.updateThirdPartyAdminSetting': oktaSchemaEntry(
		'orgSettingAdmin.updateThirdPartyAdminSetting',
	),
	'orgSettingCommunication.get': oktaSchemaEntry('orgSettingCommunication.get'),
	'orgSettingCommunication.optInUsersToOktaCommunicationEmails':
		oktaSchemaEntry(
			'orgSettingCommunication.optInUsersToOktaCommunicationEmails',
		),
	'orgSettingCommunication.optOutUsersFromOktaCommunicationEmails':
		oktaSchemaEntry(
			'orgSettingCommunication.optOutUsersFromOktaCommunicationEmails',
		),
	'orgSettingContact.get': oktaSchemaEntry('orgSettingContact.get'),
	'orgSettingContact.list': oktaSchemaEntry('orgSettingContact.list'),
	'orgSettingContact.replace': oktaSchemaEntry('orgSettingContact.replace'),
	'orgSettingCustomization.get': oktaSchemaEntry('orgSettingCustomization.get'),
	'orgSettingCustomization.setOrgHideOktaUIFooter': oktaSchemaEntry(
		'orgSettingCustomization.setOrgHideOktaUIFooter',
	),
	'orgSettingCustomization.setOrgShowOktaUIFooter': oktaSchemaEntry(
		'orgSettingCustomization.setOrgShowOktaUIFooter',
	),
	'orgSettingGeneral.get': oktaSchemaEntry('orgSettingGeneral.get'),
	'orgSettingGeneral.replace': oktaSchemaEntry('orgSettingGeneral.replace'),
	'orgSettingGeneral.update': oktaSchemaEntry('orgSettingGeneral.update'),
	'orgSettingMetadata.get': oktaSchemaEntry('orgSettingMetadata.get'),
	'orgSettingSupport.getAerialConsent': oktaSchemaEntry(
		'orgSettingSupport.getAerialConsent',
	),
	'orgSettingSupport.getOrgOktaSupportSettings': oktaSchemaEntry(
		'orgSettingSupport.getOrgOktaSupportSettings',
	),
	'orgSettingSupport.grant': oktaSchemaEntry('orgSettingSupport.grant'),
	'orgSettingSupport.list': oktaSchemaEntry('orgSettingSupport.list'),
	'orgSettingSupport.revoke': oktaSchemaEntry('orgSettingSupport.revoke'),
	'orgSettingSupport.update': oktaSchemaEntry('orgSettingSupport.update'),
	'policies.activatePolicy': oktaSchemaEntry('policies.activatePolicy'),
	'policies.activatePolicyRule': oktaSchemaEntry('policies.activatePolicyRule'),
	'policies.clone': oktaSchemaEntry('policies.clone'),
	'policies.createPolicy': oktaSchemaEntry('policies.createPolicy'),
	'policies.createPolicyRule': oktaSchemaEntry('policies.createPolicyRule'),
	'policies.createPolicySimulation': oktaSchemaEntry(
		'policies.createPolicySimulation',
	),
	'policies.deactivatePolicy': oktaSchemaEntry('policies.deactivatePolicy'),
	'policies.deactivatePolicyRule': oktaSchemaEntry(
		'policies.deactivatePolicyRule',
	),
	'policies.deletePolicy': oktaSchemaEntry('policies.deletePolicy'),
	'policies.deletePolicyResourceMapping': oktaSchemaEntry(
		'policies.deletePolicyResourceMapping',
	),
	'policies.deletePolicyRule': oktaSchemaEntry('policies.deletePolicyRule'),
	'policies.getPolicy': oktaSchemaEntry('policies.getPolicy'),
	'policies.getPolicyMapping': oktaSchemaEntry('policies.getPolicyMapping'),
	'policies.getPolicyRule': oktaSchemaEntry('policies.getPolicyRule'),
	'policies.listPolicies': oktaSchemaEntry('policies.listPolicies'),
	'policies.listPolicyMappings': oktaSchemaEntry('policies.listPolicyMappings'),
	'policies.listPolicyRules': oktaSchemaEntry('policies.listPolicyRules'),
	'policies.map': oktaSchemaEntry('policies.map'),
	'policies.replacePolicy': oktaSchemaEntry('policies.replacePolicy'),
	'policies.replacePolicyRule': oktaSchemaEntry('policies.replacePolicyRule'),
	'principalRateLimit.create': oktaSchemaEntry('principalRateLimit.create'),
	'principalRateLimit.get': oktaSchemaEntry('principalRateLimit.get'),
	'principalRateLimit.list': oktaSchemaEntry('principalRateLimit.list'),
	'principalRateLimit.replace': oktaSchemaEntry('principalRateLimit.replace'),
	'profileMapping.get': oktaSchemaEntry('profileMapping.get'),
	'profileMapping.list': oktaSchemaEntry('profileMapping.list'),
	'profileMapping.update': oktaSchemaEntry('profileMapping.update'),
	'pushProvider.create': oktaSchemaEntry('pushProvider.create'),
	'pushProvider.delete': oktaSchemaEntry('pushProvider.delete'),
	'pushProvider.get': oktaSchemaEntry('pushProvider.get'),
	'pushProvider.list': oktaSchemaEntry('pushProvider.list'),
	'pushProvider.replace': oktaSchemaEntry('pushProvider.replace'),
	'rateLimitSettings.getRateLimitSettingsAdminNotifications': oktaSchemaEntry(
		'rateLimitSettings.getRateLimitSettingsAdminNotifications',
	),
	'rateLimitSettings.getRateLimitSettingsPerClient': oktaSchemaEntry(
		'rateLimitSettings.getRateLimitSettingsPerClient',
	),
	'rateLimitSettings.getRateLimitSettingsWarningThreshold': oktaSchemaEntry(
		'rateLimitSettings.getRateLimitSettingsWarningThreshold',
	),
	'rateLimitSettings.replaceRateLimitSettingsAdminNotifications':
		oktaSchemaEntry(
			'rateLimitSettings.replaceRateLimitSettingsAdminNotifications',
		),
	'rateLimitSettings.replaceRateLimitSettingsPerClient': oktaSchemaEntry(
		'rateLimitSettings.replaceRateLimitSettingsPerClient',
	),
	'rateLimitSettings.replaceRateLimitSettingsWarningThreshold': oktaSchemaEntry(
		'rateLimitSettings.replaceRateLimitSettingsWarningThreshold',
	),
	'realm.create': oktaSchemaEntry('realm.create'),
	'realm.delete': oktaSchemaEntry('realm.delete'),
	'realm.get': oktaSchemaEntry('realm.get'),
	'realm.list': oktaSchemaEntry('realm.list'),
	'realm.replace': oktaSchemaEntry('realm.replace'),
	'realmAssignment.activate': oktaSchemaEntry('realmAssignment.activate'),
	'realmAssignment.create': oktaSchemaEntry('realmAssignment.create'),
	'realmAssignment.deactivate': oktaSchemaEntry('realmAssignment.deactivate'),
	'realmAssignment.delete': oktaSchemaEntry('realmAssignment.delete'),
	'realmAssignment.execute': oktaSchemaEntry('realmAssignment.execute'),
	'realmAssignment.get': oktaSchemaEntry('realmAssignment.get'),
	'realmAssignment.listRealmAssignmentOperations': oktaSchemaEntry(
		'realmAssignment.listRealmAssignmentOperations',
	),
	'realmAssignment.listRealmAssignments': oktaSchemaEntry(
		'realmAssignment.listRealmAssignments',
	),
	'realmAssignment.replace': oktaSchemaEntry('realmAssignment.replace'),
	'roleAssignmentAUser.assign': oktaSchemaEntry('roleAssignmentAUser.assign'),
	'roleAssignmentAUser.getRoleAssignmentGovernanceGrant': oktaSchemaEntry(
		'roleAssignmentAUser.getRoleAssignmentGovernanceGrant',
	),
	'roleAssignmentAUser.getRoleAssignmentGovernanceGrantResources':
		oktaSchemaEntry(
			'roleAssignmentAUser.getRoleAssignmentGovernanceGrantResources',
		),
	'roleAssignmentAUser.getUserAssignedRole': oktaSchemaEntry(
		'roleAssignmentAUser.getUserAssignedRole',
	),
	'roleAssignmentAUser.getUserAssignedRoleGovernance': oktaSchemaEntry(
		'roleAssignmentAUser.getUserAssignedRoleGovernance',
	),
	'roleAssignmentAUser.listAssignedRolesForUser': oktaSchemaEntry(
		'roleAssignmentAUser.listAssignedRolesForUser',
	),
	'roleAssignmentAUser.listUsersWithRoleAssignments': oktaSchemaEntry(
		'roleAssignmentAUser.listUsersWithRoleAssignments',
	),
	'roleAssignmentAUser.unassign': oktaSchemaEntry(
		'roleAssignmentAUser.unassign',
	),
	'roleAssignmentBGroup.assign': oktaSchemaEntry('roleAssignmentBGroup.assign'),
	'roleAssignmentBGroup.get': oktaSchemaEntry('roleAssignmentBGroup.get'),
	'roleAssignmentBGroup.list': oktaSchemaEntry('roleAssignmentBGroup.list'),
	'roleAssignmentBGroup.unassign': oktaSchemaEntry(
		'roleAssignmentBGroup.unassign',
	),
	'roleAssignmentClient.assign': oktaSchemaEntry('roleAssignmentClient.assign'),
	'roleAssignmentClient.delete': oktaSchemaEntry('roleAssignmentClient.delete'),
	'roleAssignmentClient.get': oktaSchemaEntry('roleAssignmentClient.get'),
	'roleAssignmentClient.list': oktaSchemaEntry('roleAssignmentClient.list'),
	'roleBTargetAdmin.assignAllAppsAsTargetToRoleForUser': oktaSchemaEntry(
		'roleBTargetAdmin.assignAllAppsAsTargetToRoleForUser',
	),
	'roleBTargetAdmin.assignAppInstanceTargetToAppAdminRoleForUser':
		oktaSchemaEntry(
			'roleBTargetAdmin.assignAppInstanceTargetToAppAdminRoleForUser',
		),
	'roleBTargetAdmin.assignAppTargetToAdminRoleForUser': oktaSchemaEntry(
		'roleBTargetAdmin.assignAppTargetToAdminRoleForUser',
	),
	'roleBTargetAdmin.assignGroupTargetToUserRole': oktaSchemaEntry(
		'roleBTargetAdmin.assignGroupTargetToUserRole',
	),
	'roleBTargetAdmin.get': oktaSchemaEntry('roleBTargetAdmin.get'),
	'roleBTargetAdmin.listApplicationTargetsForApplicationAdministratorRoleForUser':
		oktaSchemaEntry(
			'roleBTargetAdmin.listApplicationTargetsForApplicationAdministratorRoleForUser',
		),
	'roleBTargetAdmin.listGroupTargetsForRole': oktaSchemaEntry(
		'roleBTargetAdmin.listGroupTargetsForRole',
	),
	'roleBTargetAdmin.unassignAppInstanceTargetFromAdminRoleForUser':
		oktaSchemaEntry(
			'roleBTargetAdmin.unassignAppInstanceTargetFromAdminRoleForUser',
		),
	'roleBTargetAdmin.unassignAppTargetFromAppAdminRoleForUser': oktaSchemaEntry(
		'roleBTargetAdmin.unassignAppTargetFromAppAdminRoleForUser',
	),
	'roleBTargetAdmin.unassignGroupTargetFromUserAdminRole': oktaSchemaEntry(
		'roleBTargetAdmin.unassignGroupTargetFromUserAdminRole',
	),
	'roleBTargetBGroup.assignAppInstanceTargetToAppAdminRoleForGroup':
		oktaSchemaEntry(
			'roleBTargetBGroup.assignAppInstanceTargetToAppAdminRoleForGroup',
		),
	'roleBTargetBGroup.assignAppTargetToAdminRoleForGroup': oktaSchemaEntry(
		'roleBTargetBGroup.assignAppTargetToAdminRoleForGroup',
	),
	'roleBTargetBGroup.assignGroupTargetToGroupAdminRole': oktaSchemaEntry(
		'roleBTargetBGroup.assignGroupTargetToGroupAdminRole',
	),
	'roleBTargetBGroup.listApplicationTargetsForApplicationAdministratorRoleForGroup':
		oktaSchemaEntry(
			'roleBTargetBGroup.listApplicationTargetsForApplicationAdministratorRoleForGroup',
		),
	'roleBTargetBGroup.listGroupTargetsForGroupRole': oktaSchemaEntry(
		'roleBTargetBGroup.listGroupTargetsForGroupRole',
	),
	'roleBTargetBGroup.unassignAppInstanceTargetToAppAdminRoleForGroup':
		oktaSchemaEntry(
			'roleBTargetBGroup.unassignAppInstanceTargetToAppAdminRoleForGroup',
		),
	'roleBTargetBGroup.unassignAppTargetToAdminRoleForGroup': oktaSchemaEntry(
		'roleBTargetBGroup.unassignAppTargetToAdminRoleForGroup',
	),
	'roleBTargetBGroup.unassignGroupTargetFromGroupAdminRole': oktaSchemaEntry(
		'roleBTargetBGroup.unassignGroupTargetFromGroupAdminRole',
	),
	'roleBTargetClient.assignAppTargetInstanceRoleForClient': oktaSchemaEntry(
		'roleBTargetClient.assignAppTargetInstanceRoleForClient',
	),
	'roleBTargetClient.assignAppTargetRoleToClient': oktaSchemaEntry(
		'roleBTargetClient.assignAppTargetRoleToClient',
	),
	'roleBTargetClient.assignGroupTargetRoleForClient': oktaSchemaEntry(
		'roleBTargetClient.assignGroupTargetRoleForClient',
	),
	'roleBTargetClient.listAppTargetRoleToClient': oktaSchemaEntry(
		'roleBTargetClient.listAppTargetRoleToClient',
	),
	'roleBTargetClient.listGroupTargetRoleForClient': oktaSchemaEntry(
		'roleBTargetClient.listGroupTargetRoleForClient',
	),
	'roleBTargetClient.removeAppTargetInstanceRoleForClient': oktaSchemaEntry(
		'roleBTargetClient.removeAppTargetInstanceRoleForClient',
	),
	'roleBTargetClient.removeAppTargetRoleFromClient': oktaSchemaEntry(
		'roleBTargetClient.removeAppTargetRoleFromClient',
	),
	'roleBTargetClient.removeGroupTargetRoleFromClient': oktaSchemaEntry(
		'roleBTargetClient.removeGroupTargetRoleFromClient',
	),
	'roleCResourceSet.create': oktaSchemaEntry('roleCResourceSet.create'),
	'roleCResourceSet.delete': oktaSchemaEntry('roleCResourceSet.delete'),
	'roleCResourceSet.get': oktaSchemaEntry('roleCResourceSet.get'),
	'roleCResourceSet.list': oktaSchemaEntry('roleCResourceSet.list'),
	'roleCResourceSet.replace': oktaSchemaEntry('roleCResourceSet.replace'),
	'roleCResourceSetResource.addResourceSetResource': oktaSchemaEntry(
		'roleCResourceSetResource.addResourceSetResource',
	),
	'roleCResourceSetResource.addResourceSetResources': oktaSchemaEntry(
		'roleCResourceSetResource.addResourceSetResources',
	),
	'roleCResourceSetResource.delete': oktaSchemaEntry(
		'roleCResourceSetResource.delete',
	),
	'roleCResourceSetResource.get': oktaSchemaEntry(
		'roleCResourceSetResource.get',
	),
	'roleCResourceSetResource.list': oktaSchemaEntry(
		'roleCResourceSetResource.list',
	),
	'roleCResourceSetResource.replace': oktaSchemaEntry(
		'roleCResourceSetResource.replace',
	),
	'roleDResourceSetBinding.create': oktaSchemaEntry(
		'roleDResourceSetBinding.create',
	),
	'roleDResourceSetBinding.delete': oktaSchemaEntry(
		'roleDResourceSetBinding.delete',
	),
	'roleDResourceSetBinding.get': oktaSchemaEntry('roleDResourceSetBinding.get'),
	'roleDResourceSetBinding.list': oktaSchemaEntry(
		'roleDResourceSetBinding.list',
	),
	'roleDResourceSetBindingMember.add': oktaSchemaEntry(
		'roleDResourceSetBindingMember.add',
	),
	'roleDResourceSetBindingMember.get': oktaSchemaEntry(
		'roleDResourceSetBindingMember.get',
	),
	'roleDResourceSetBindingMember.list': oktaSchemaEntry(
		'roleDResourceSetBindingMember.list',
	),
	'roleDResourceSetBindingMember.unassign': oktaSchemaEntry(
		'roleDResourceSetBindingMember.unassign',
	),
	'roleECustom.create': oktaSchemaEntry('roleECustom.create'),
	'roleECustom.delete': oktaSchemaEntry('roleECustom.delete'),
	'roleECustom.get': oktaSchemaEntry('roleECustom.get'),
	'roleECustom.list': oktaSchemaEntry('roleECustom.list'),
	'roleECustom.replace': oktaSchemaEntry('roleECustom.replace'),
	'roleECustomPermission.create': oktaSchemaEntry(
		'roleECustomPermission.create',
	),
	'roleECustomPermission.delete': oktaSchemaEntry(
		'roleECustomPermission.delete',
	),
	'roleECustomPermission.get': oktaSchemaEntry('roleECustomPermission.get'),
	'roleECustomPermission.list': oktaSchemaEntry('roleECustomPermission.list'),
	'roleECustomPermission.replace': oktaSchemaEntry(
		'roleECustomPermission.replace',
	),
	'sSFReceiver.activate': oktaSchemaEntry('sSFReceiver.activate'),
	'sSFReceiver.create': oktaSchemaEntry('sSFReceiver.create'),
	'sSFReceiver.deactivate': oktaSchemaEntry('sSFReceiver.deactivate'),
	'sSFReceiver.delete': oktaSchemaEntry('sSFReceiver.delete'),
	'sSFReceiver.get': oktaSchemaEntry('sSFReceiver.get'),
	'sSFReceiver.list': oktaSchemaEntry('sSFReceiver.list'),
	'sSFReceiver.replace': oktaSchemaEntry('sSFReceiver.replace'),
	'sSFSecurityEventToken.publish': oktaSchemaEntry(
		'sSFSecurityEventToken.publish',
	),
	'sSFTransmitter.create': oktaSchemaEntry('sSFTransmitter.create'),
	'sSFTransmitter.delete': oktaSchemaEntry('sSFTransmitter.delete'),
	'sSFTransmitter.getSsfStreamStatus': oktaSchemaEntry(
		'sSFTransmitter.getSsfStreamStatus',
	),
	'sSFTransmitter.getSsfStreams': oktaSchemaEntry(
		'sSFTransmitter.getSsfStreams',
	),
	'sSFTransmitter.getWellknownSsfMetadata': oktaSchemaEntry(
		'sSFTransmitter.getWellknownSsfMetadata',
	),
	'sSFTransmitter.replace': oktaSchemaEntry('sSFTransmitter.replace'),
	'sSFTransmitter.update': oktaSchemaEntry('sSFTransmitter.update'),
	'sSFTransmitter.verify': oktaSchemaEntry('sSFTransmitter.verify'),
	'schema.getApplicationUserSchema': oktaSchemaEntry(
		'schema.getApplicationUserSchema',
	),
	'schema.getGroupSchema': oktaSchemaEntry('schema.getGroupSchema'),
	'schema.getLogStreamSchema': oktaSchemaEntry('schema.getLogStreamSchema'),
	'schema.getUserSchema': oktaSchemaEntry('schema.getUserSchema'),
	'schema.list': oktaSchemaEntry('schema.list'),
	'schema.updateApplicationUserProfile': oktaSchemaEntry(
		'schema.updateApplicationUserProfile',
	),
	'schema.updateGroupSchema': oktaSchemaEntry('schema.updateGroupSchema'),
	'schema.updateUserProfile': oktaSchemaEntry('schema.updateUserProfile'),
	'serviceAccount.create': oktaSchemaEntry('serviceAccount.create'),
	'serviceAccount.delete': oktaSchemaEntry('serviceAccount.delete'),
	'serviceAccount.get': oktaSchemaEntry('serviceAccount.get'),
	'serviceAccount.list': oktaSchemaEntry('serviceAccount.list'),
	'serviceAccount.update': oktaSchemaEntry('serviceAccount.update'),
	'session.get': oktaSchemaEntry('session.get'),
	'session.refresh': oktaSchemaEntry('session.refresh'),
	'session.revoke': oktaSchemaEntry('session.revoke'),
	'subscription.getSubscriptionsNotificationTypeRole': oktaSchemaEntry(
		'subscription.getSubscriptionsNotificationTypeRole',
	),
	'subscription.getSubscriptionsNotificationTypeUser': oktaSchemaEntry(
		'subscription.getSubscriptionsNotificationTypeUser',
	),
	'subscription.listSubscriptionsRole': oktaSchemaEntry(
		'subscription.listSubscriptionsRole',
	),
	'subscription.listSubscriptionsUser': oktaSchemaEntry(
		'subscription.listSubscriptionsUser',
	),
	'subscription.subscribeByNotificationTypeRole': oktaSchemaEntry(
		'subscription.subscribeByNotificationTypeRole',
	),
	'subscription.subscribeByNotificationTypeUser': oktaSchemaEntry(
		'subscription.subscribeByNotificationTypeUser',
	),
	'subscription.unsubscribeByNotificationTypeRole': oktaSchemaEntry(
		'subscription.unsubscribeByNotificationTypeRole',
	),
	'subscription.unsubscribeByNotificationTypeUser': oktaSchemaEntry(
		'subscription.unsubscribeByNotificationTypeUser',
	),
	'systemLog.list': oktaSchemaEntry('systemLog.list'),
	'template.create': oktaSchemaEntry('template.create'),
	'template.delete': oktaSchemaEntry('template.delete'),
	'template.get': oktaSchemaEntry('template.get'),
	'template.list': oktaSchemaEntry('template.list'),
	'template.replace': oktaSchemaEntry('template.replace'),
	'template.update': oktaSchemaEntry('template.update'),
	'themes.deleteBrandThemeBackgroundImage': oktaSchemaEntry(
		'themes.deleteBrandThemeBackgroundImage',
	),
	'themes.deleteBrandThemeFavicon': oktaSchemaEntry(
		'themes.deleteBrandThemeFavicon',
	),
	'themes.deleteBrandThemeLogo': oktaSchemaEntry('themes.deleteBrandThemeLogo'),
	'themes.get': oktaSchemaEntry('themes.get'),
	'themes.list': oktaSchemaEntry('themes.list'),
	'themes.replace': oktaSchemaEntry('themes.replace'),
	'themes.uploadBrandThemeBackgroundImage': oktaSchemaEntry(
		'themes.uploadBrandThemeBackgroundImage',
	),
	'themes.uploadBrandThemeFavicon': oktaSchemaEntry(
		'themes.uploadBrandThemeFavicon',
	),
	'themes.uploadBrandThemeLogo': oktaSchemaEntry('themes.uploadBrandThemeLogo'),
	'threatInsight.get': oktaSchemaEntry('threatInsight.get'),
	'threatInsight.update': oktaSchemaEntry('threatInsight.update'),
	'trustedOrigin.activate': oktaSchemaEntry('trustedOrigin.activate'),
	'trustedOrigin.create': oktaSchemaEntry('trustedOrigin.create'),
	'trustedOrigin.deactivate': oktaSchemaEntry('trustedOrigin.deactivate'),
	'trustedOrigin.delete': oktaSchemaEntry('trustedOrigin.delete'),
	'trustedOrigin.get': oktaSchemaEntry('trustedOrigin.get'),
	'trustedOrigin.list': oktaSchemaEntry('trustedOrigin.list'),
	'trustedOrigin.replace': oktaSchemaEntry('trustedOrigin.replace'),
	'uISchema.create': oktaSchemaEntry('uISchema.create'),
	'uISchema.delete': oktaSchemaEntry('uISchema.delete'),
	'uISchema.get': oktaSchemaEntry('uISchema.get'),
	'uISchema.list': oktaSchemaEntry('uISchema.list'),
	'uISchema.replace': oktaSchemaEntry('uISchema.replace'),
	'userAuthenticatorEnrollments.createAuthenticatorEnrollment': oktaSchemaEntry(
		'userAuthenticatorEnrollments.createAuthenticatorEnrollment',
	),
	'userAuthenticatorEnrollments.createTacAuthenticatorEnrollment':
		oktaSchemaEntry(
			'userAuthenticatorEnrollments.createTacAuthenticatorEnrollment',
		),
	'userAuthenticatorEnrollments.delete': oktaSchemaEntry(
		'userAuthenticatorEnrollments.delete',
	),
	'userAuthenticatorEnrollments.get': oktaSchemaEntry(
		'userAuthenticatorEnrollments.get',
	),
	'userAuthenticatorEnrollments.list': oktaSchemaEntry(
		'userAuthenticatorEnrollments.list',
	),
	'userClassification.get': oktaSchemaEntry('userClassification.get'),
	'userClassification.replace': oktaSchemaEntry('userClassification.replace'),
	'userCred.changePassword': oktaSchemaEntry('userCred.changePassword'),
	'userCred.changeRecoveryQuestion': oktaSchemaEntry(
		'userCred.changeRecoveryQuestion',
	),
	'userCred.expirePassword': oktaSchemaEntry('userCred.expirePassword'),
	'userCred.expirePasswordWithTempPassword': oktaSchemaEntry(
		'userCred.expirePasswordWithTempPassword',
	),
	'userCred.forgotPassword': oktaSchemaEntry('userCred.forgotPassword'),
	'userCred.forgotPasswordSetNewPassword': oktaSchemaEntry(
		'userCred.forgotPasswordSetNewPassword',
	),
	'userCred.reset': oktaSchemaEntry('userCred.reset'),
	'userFactor.activate': oktaSchemaEntry('userFactor.activate'),
	'userFactor.enroll': oktaSchemaEntry('userFactor.enroll'),
	'userFactor.getFactor': oktaSchemaEntry('userFactor.getFactor'),
	'userFactor.getFactorTransactionStatus': oktaSchemaEntry(
		'userFactor.getFactorTransactionStatus',
	),
	'userFactor.getYubikeyOtpTokenById': oktaSchemaEntry(
		'userFactor.getYubikeyOtpTokenById',
	),
	'userFactor.listFactors': oktaSchemaEntry('userFactor.listFactors'),
	'userFactor.listSupportedFactors': oktaSchemaEntry(
		'userFactor.listSupportedFactors',
	),
	'userFactor.listSupportedSecurityQuestions': oktaSchemaEntry(
		'userFactor.listSupportedSecurityQuestions',
	),
	'userFactor.listYubikeyOtpTokens': oktaSchemaEntry(
		'userFactor.listYubikeyOtpTokens',
	),
	'userFactor.resend': oktaSchemaEntry('userFactor.resend'),
	'userFactor.unenroll': oktaSchemaEntry('userFactor.unenroll'),
	'userFactor.upload': oktaSchemaEntry('userFactor.upload'),
	'userFactor.verify': oktaSchemaEntry('userFactor.verify'),
	'userGrant.deleteAllGrantsForUserAndClient': oktaSchemaEntry(
		'userGrant.deleteAllGrantsForUserAndClient',
	),
	'userGrant.deleteAllUserGrants': oktaSchemaEntry(
		'userGrant.deleteAllUserGrants',
	),
	'userGrant.get': oktaSchemaEntry('userGrant.get'),
	'userGrant.listGrantsForUserAndClient': oktaSchemaEntry(
		'userGrant.listGrantsForUserAndClient',
	),
	'userGrant.listUserGrants': oktaSchemaEntry('userGrant.listUserGrants'),
	'userGrant.revoke': oktaSchemaEntry('userGrant.revoke'),
	'userLifecycle.activate': oktaSchemaEntry('userLifecycle.activate'),
	'userLifecycle.deactivate': oktaSchemaEntry('userLifecycle.deactivate'),
	'userLifecycle.reactivate': oktaSchemaEntry('userLifecycle.reactivate'),
	'userLifecycle.reset': oktaSchemaEntry('userLifecycle.reset'),
	'userLifecycle.suspend': oktaSchemaEntry('userLifecycle.suspend'),
	'userLifecycle.unlock': oktaSchemaEntry('userLifecycle.unlock'),
	'userLifecycle.unsuspend': oktaSchemaEntry('userLifecycle.unsuspend'),
	'userLinkedObject.assign': oktaSchemaEntry('userLinkedObject.assign'),
	'userLinkedObject.delete': oktaSchemaEntry('userLinkedObject.delete'),
	'userLinkedObject.list': oktaSchemaEntry('userLinkedObject.list'),
	'userOAuth.deleteAll': oktaSchemaEntry('userOAuth.deleteAll'),
	'userOAuth.get': oktaSchemaEntry('userOAuth.get'),
	'userOAuth.list': oktaSchemaEntry('userOAuth.list'),
	'userOAuth.revoke': oktaSchemaEntry('userOAuth.revoke'),
	'userResources.listAppLinks': oktaSchemaEntry('userResources.listAppLinks'),
	'userResources.listUserClients': oktaSchemaEntry(
		'userResources.listUserClients',
	),
	'userResources.listUserDevices': oktaSchemaEntry(
		'userResources.listUserDevices',
	),
	'userResources.listUserGroups': oktaSchemaEntry(
		'userResources.listUserGroups',
	),
	'userRisk.get': oktaSchemaEntry('userRisk.get'),
	'userRisk.upsert': oktaSchemaEntry('userRisk.upsert'),
	'userSessions.deleteAll': oktaSchemaEntry('userSessions.deleteAll'),
	'userType.create': oktaSchemaEntry('userType.create'),
	'userType.delete': oktaSchemaEntry('userType.delete'),
	'userType.get': oktaSchemaEntry('userType.get'),
	'userType.list': oktaSchemaEntry('userType.list'),
	'userType.replace': oktaSchemaEntry('userType.replace'),
	'userType.update': oktaSchemaEntry('userType.update'),
	'users.create': oktaSchemaEntry('users.create'),
	'users.delete': oktaSchemaEntry('users.delete'),
	'users.get': oktaSchemaEntry('users.get'),
	'users.list': oktaSchemaEntry('users.list'),
	'users.listUserBlocks': oktaSchemaEntry('users.listUserBlocks'),
	'users.replace': oktaSchemaEntry('users.replace'),
	'users.update': oktaSchemaEntry('users.update'),
	'webAuthnPreregistration.activate': oktaSchemaEntry(
		'webAuthnPreregistration.activate',
	),
	'webAuthnPreregistration.assign': oktaSchemaEntry(
		'webAuthnPreregistration.assign',
	),
	'webAuthnPreregistration.delete': oktaSchemaEntry(
		'webAuthnPreregistration.delete',
	),
	'webAuthnPreregistration.enroll': oktaSchemaEntry(
		'webAuthnPreregistration.enroll',
	),
	'webAuthnPreregistration.generate': oktaSchemaEntry(
		'webAuthnPreregistration.generate',
	),
	'webAuthnPreregistration.list': oktaSchemaEntry(
		'webAuthnPreregistration.list',
	),
	'webAuthnPreregistration.send': oktaSchemaEntry(
		'webAuthnPreregistration.send',
	),
} satisfies RequiredPluginEndpointSchemas<typeof oktaEndpointsNested>;

export const oktaEndpointMeta = {
	'agentPools.activate': {
		riskLevel: 'write',
		description: 'Activate an agent pool update.',
	},
	'agentPools.create': {
		riskLevel: 'destructive',
		description: 'Create an agent pool update.',
	},
	'agentPools.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate an agent pool update.',
	},
	'agentPools.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an agent pool update.',
	},
	'agentPools.getAgentPoolsUpdateInstance': {
		riskLevel: 'read',
		description: 'Retrieve an agent pool update by ID.',
	},
	'agentPools.getAgentPoolsUpdateSettings': {
		riskLevel: 'read',
		description: "Retrieve an agent pool update's settings.",
	},
	'agentPools.listAgentPools': {
		riskLevel: 'read',
		description: 'List all agent pools.',
	},
	'agentPools.listAgentPoolsUpdates': {
		riskLevel: 'read',
		description: 'List all agent pool updates.',
	},
	'agentPools.pause': {
		riskLevel: 'write',
		description: 'Pause an agent pool update.',
	},
	'agentPools.resume': {
		riskLevel: 'write',
		description: 'Resume an agent pool update.',
	},
	'agentPools.retry': {
		riskLevel: 'write',
		description: 'Retry an agent pool update.',
	},
	'agentPools.stop': {
		riskLevel: 'write',
		description: 'Stop an agent pool update.',
	},
	'agentPools.updateAgentPoolsUpdate': {
		riskLevel: 'destructive',
		description: 'Update an agent pool update by ID.',
	},
	'agentPools.updateAgentPoolsUpdateSettings': {
		riskLevel: 'write',
		description: 'Update an agent pool update settings.',
	},
	'apiServiceIntegrations.activate': {
		riskLevel: 'destructive',
		description: 'Activate an API service integration instance secret.',
	},
	'apiServiceIntegrations.createApiServiceIntegrationInstance': {
		riskLevel: 'write',
		description: 'Create an API service integration instance.',
	},
	'apiServiceIntegrations.createApiServiceIntegrationInstanceSecret': {
		riskLevel: 'destructive',
		description: 'Create an API service integration instance secret.',
	},
	'apiServiceIntegrations.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate an API service integration instance secret.',
	},
	'apiServiceIntegrations.deleteApiServiceIntegrationInstance': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an API service integration instance.',
	},
	'apiServiceIntegrations.deleteApiServiceIntegrationInstanceSecret': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an API service integration instance secret.',
	},
	'apiServiceIntegrations.get': {
		riskLevel: 'read',
		description: 'Retrieve an API service integration instance.',
	},
	'apiServiceIntegrations.listApiServiceIntegrationInstanceSecrets': {
		riskLevel: 'read',
		description: 'List all API service integration instance secrets.',
	},
	'apiServiceIntegrations.listApiServiceIntegrationInstances': {
		riskLevel: 'read',
		description: 'List all API service integration instances.',
	},
	'apiTokens.get': {
		riskLevel: 'read',
		description: "Retrieve an API token's metadata.",
	},
	'apiTokens.list': {
		riskLevel: 'read',
		description: 'List all API token metadata.',
	},
	'apiTokens.revokeApiToken': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke an API token (DELETE /api/v1/api-tokens/{apiTokenId}).',
	},
	'apiTokens.revokeCurrentApiToken': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke the current API token.',
	},
	'apiTokens.upsert': {
		riskLevel: 'destructive',
		description: 'Upsert an API token network condition.',
	},
	'applicationConnections.activate': {
		riskLevel: 'write',
		description: 'Activate the default provisioning connection.',
	},
	'applicationConnections.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate the default provisioning connection.',
	},
	'applicationConnections.getDefaultProvisioningConnectionForApplication': {
		riskLevel: 'read',
		description: 'Retrieve the default provisioning connection.',
	},
	'applicationConnections.getUserProvisioningConnectionJWKS': {
		riskLevel: 'read',
		description:
			'Retrieve a JSON Web Key Set (JWKS) for the default provisioning connection.',
	},
	'applicationConnections.update': {
		riskLevel: 'write',
		description: 'Update the default provisioning connection.',
	},
	'applicationConnections.verify': {
		riskLevel: 'write',
		description: 'Verify the provisioning connection.',
	},
	'applicationFeatures.get': {
		riskLevel: 'read',
		description:
			'Retrieve a feature (GET /api/v1/apps/{appId}/features/{featureName}).',
	},
	'applicationFeatures.list': {
		riskLevel: 'read',
		description: 'List all features (GET /api/v1/apps/{appId}/features).',
	},
	'applicationFeatures.update': {
		riskLevel: 'write',
		description:
			'Update a feature (PUT /api/v1/apps/{appId}/features/{featureName}).',
	},
	'applicationGrants.get': {
		riskLevel: 'read',
		description: 'Retrieve an app grant.',
	},
	'applicationGrants.grant': {
		riskLevel: 'write',
		description: 'Grant consent to scope.',
	},
	'applicationGrants.list': {
		riskLevel: 'read',
		description: 'List all app grants (GET /api/v1/apps/{appId}/grants).',
	},
	'applicationGrants.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke an app grant (DELETE /api/v1/apps/{appId}/grants/{grantId}).',
	},
	'applicationGroups.assign': {
		riskLevel: 'write',
		description: 'Assign an application group.',
	},
	'applicationGroups.get': {
		riskLevel: 'read',
		description: 'Retrieve an application group.',
	},
	'applicationGroups.list': {
		riskLevel: 'read',
		description: 'List all application groups.',
	},
	'applicationGroups.unassign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign an application group.',
	},
	'applicationGroups.update': {
		riskLevel: 'write',
		description: 'Update an application group.',
	},
	'applicationInterclientTrustMappings.create': {
		riskLevel: 'destructive',
		description: 'Create an allowed app mapping for a target app.',
	},
	'applicationInterclientTrustMappings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an interclient trust mapping.',
	},
	'applicationInterclientTrustMappings.listInterclientAllowedApplications': {
		riskLevel: 'read',
		description: 'List all allowed apps for a target app.',
	},
	'applicationInterclientTrustMappings.listInterclientTargetApplications': {
		riskLevel: 'read',
		description: 'List all target apps for an allowed app.',
	},
	'applicationLogos.upload': {
		riskLevel: 'write',
		description: 'Upload an application logo.',
	},
	'applicationPolicies.assign': {
		riskLevel: 'destructive',
		description: 'Assign an app sign-in policy.',
	},
	'applicationSSO.preview': {
		riskLevel: 'read',
		description: 'Preview the application SAML metadata.',
	},
	'applicationSSOCredentialKey.clone': {
		riskLevel: 'destructive',
		description: 'Clone a key credential.',
	},
	'applicationSSOCredentialKey.generateApplicationKey': {
		riskLevel: 'destructive',
		description: 'Generate a key credential.',
	},
	'applicationSSOCredentialKey.generateCsrForApplication': {
		riskLevel: 'write',
		description: 'Generate a certificate signing request.',
	},
	'applicationSSOCredentialKey.getApplicationKey': {
		riskLevel: 'read',
		description: 'Retrieve a key credential.',
	},
	'applicationSSOCredentialKey.getCsrForApplication': {
		riskLevel: 'read',
		description: 'Retrieve a certificate signing request.',
	},
	'applicationSSOCredentialKey.listApplicationKeys': {
		riskLevel: 'read',
		description: 'List all key credentials.',
	},
	'applicationSSOCredentialKey.listCsrsForApplication': {
		riskLevel: 'read',
		description: 'List all certificate signing requests.',
	},
	'applicationSSOCredentialKey.publish': {
		riskLevel: 'destructive',
		description: 'Publish a certificate signing request.',
	},
	'applicationSSOCredentialKey.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke a certificate signing request.',
	},
	'applicationSSOFederatedClaims.create': {
		riskLevel: 'write',
		description: 'Create a federated claim.',
	},
	'applicationSSOFederatedClaims.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a federated claim.',
	},
	'applicationSSOFederatedClaims.get': {
		riskLevel: 'read',
		description: 'Retrieve a federated claim.',
	},
	'applicationSSOFederatedClaims.list': {
		riskLevel: 'read',
		description: 'List all configured federated claims.',
	},
	'applicationSSOFederatedClaims.replace': {
		riskLevel: 'write',
		description: 'Replace a federated claim.',
	},
	'applicationSSOPublicKeys.activateOAuth2ClientJsonWebKey': {
		riskLevel: 'write',
		description: 'Activate an OAuth 2.0 client JSON Web Key.',
	},
	'applicationSSOPublicKeys.activateOAuth2ClientSecret': {
		riskLevel: 'destructive',
		description: 'Activate an OAuth 2.0 client secret.',
	},
	'applicationSSOPublicKeys.add': {
		riskLevel: 'write',
		description:
			'Add a JSON Web Key (POST /api/v1/apps/{appId}/credentials/jwks).',
	},
	'applicationSSOPublicKeys.create': {
		riskLevel: 'destructive',
		description: 'Create an OAuth 2.0 client secret.',
	},
	'applicationSSOPublicKeys.deactivateOAuth2ClientJsonWebKey': {
		riskLevel: 'destructive',
		description: 'Deactivate an OAuth 2.0 client JSON Web Key.',
	},
	'applicationSSOPublicKeys.deactivateOAuth2ClientSecret': {
		riskLevel: 'destructive',
		description: 'Deactivate an OAuth 2.0 client secret.',
	},
	'applicationSSOPublicKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an OAuth 2.0 client secret.',
	},
	'applicationSSOPublicKeys.deletejwk': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an OAuth 2.0 client JSON Web Key.',
	},
	'applicationSSOPublicKeys.getJwk': {
		riskLevel: 'read',
		description: 'Retrieve an OAuth 2.0 client JSON Web Key.',
	},
	'applicationSSOPublicKeys.getOAuth2ClientSecret': {
		riskLevel: 'read',
		description: 'Retrieve an OAuth 2.0 client secret.',
	},
	'applicationSSOPublicKeys.listJwk': {
		riskLevel: 'read',
		description: 'List all the OAuth 2.0 client JSON Web Keys.',
	},
	'applicationSSOPublicKeys.listOAuth2ClientSecrets': {
		riskLevel: 'read',
		description: 'List all OAuth 2.0 client secrets.',
	},
	'applicationTokens.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke all application tokens.',
	},
	'applicationTokens.get': {
		riskLevel: 'read',
		description: 'Retrieve an application token.',
	},
	'applicationTokens.list': {
		riskLevel: 'read',
		description: 'List all application refresh tokens.',
	},
	'applicationTokens.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke an application token.',
	},
	'applicationUsers.assign': {
		riskLevel: 'write',
		description: 'Assign an application user.',
	},
	'applicationUsers.get': {
		riskLevel: 'read',
		description: 'Retrieve an application user.',
	},
	'applicationUsers.list': {
		riskLevel: 'read',
		description: 'List all application users.',
	},
	'applicationUsers.unassign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign an application user.',
	},
	'applicationUsers.update': {
		riskLevel: 'write',
		description: 'Update an application user.',
	},
	'applications.activate': {
		riskLevel: 'write',
		description: 'Activate an application.',
	},
	'applications.create': {
		riskLevel: 'write',
		description: 'Create an application.',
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
	'applications.get': {
		riskLevel: 'read',
		description: 'Retrieve an application.',
	},
	'applications.list': {
		riskLevel: 'read',
		description: 'List all applications.',
	},
	'applications.replace': {
		riskLevel: 'write',
		description: 'Replace an application.',
	},
	'associatedDomainCustomizations.getAllWellKnownURIs': {
		riskLevel: 'read',
		description: 'Retrieve all the well-known URIs.',
	},
	'associatedDomainCustomizations.getAppleAppSiteAssociationWellKnownURI': {
		riskLevel: 'read',
		description:
			'Retrieve the customized apple-app-site-association URI content.',
	},
	'associatedDomainCustomizations.getAssetLinksWellKnownURI': {
		riskLevel: 'read',
		description: 'Retrieve the customized assetlinks.json URI content.',
	},
	'associatedDomainCustomizations.getBrandWellKnownURI': {
		riskLevel: 'read',
		description:
			'Retrieve the customized content of the specified well-known URI.',
	},
	'associatedDomainCustomizations.getRootBrandWellKnownURI': {
		riskLevel: 'read',
		description: 'Retrieve the well-known URI of a specific brand.',
	},
	'associatedDomainCustomizations.getWebAuthnWellKnownURI': {
		riskLevel: 'read',
		description: 'Retrieve the customized webauthn URI content.',
	},
	'associatedDomainCustomizations.replace': {
		riskLevel: 'write',
		description: 'Replace the customized well-known URI of the specific path.',
	},
	'attackProtection.getAuthenticatorSettings': {
		riskLevel: 'read',
		description: 'Retrieve the authenticator settings.',
	},
	'attackProtection.getUserLockoutSettings': {
		riskLevel: 'read',
		description: 'Retrieve the user lockout settings.',
	},
	'attackProtection.replaceAuthenticatorSettings': {
		riskLevel: 'write',
		description: 'Replace the authenticator settings.',
	},
	'attackProtection.replaceUserLockoutSettings': {
		riskLevel: 'write',
		description: 'Replace the user lockout settings.',
	},
	'authenticator.activateAuthenticator': {
		riskLevel: 'write',
		description: 'Activate an authenticator.',
	},
	'authenticator.activateAuthenticatorMethod': {
		riskLevel: 'write',
		description: 'Activate an authenticator method.',
	},
	'authenticator.createAuthenticator': {
		riskLevel: 'write',
		description: 'Create an authenticator.',
	},
	'authenticator.createCustomAAGUID': {
		riskLevel: 'write',
		description: 'Create a custom AAGUID.',
	},
	'authenticator.deactivateAuthenticator': {
		riskLevel: 'destructive',
		description: 'Deactivate an authenticator.',
	},
	'authenticator.deactivateAuthenticatorMethod': {
		riskLevel: 'destructive',
		description: 'Deactivate an authenticator method.',
	},
	'authenticator.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom AAGUID.',
	},
	'authenticator.getAuthenticator': {
		riskLevel: 'read',
		description: 'Retrieve an authenticator.',
	},
	'authenticator.getAuthenticatorMethod': {
		riskLevel: 'read',
		description: 'Retrieve an authenticator method.',
	},
	'authenticator.getCustomAAGUID': {
		riskLevel: 'read',
		description: 'Retrieve a custom AAGUID.',
	},
	'authenticator.getWellKnownAppAuthenticatorConfiguration': {
		riskLevel: 'read',
		description: 'Retrieve the well-known app authenticator configuration.',
	},
	'authenticator.listAllCustomAAGUIDs': {
		riskLevel: 'read',
		description: 'List all custom AAGUIDs.',
	},
	'authenticator.listAuthenticatorMethods': {
		riskLevel: 'read',
		description: 'List all methods of an authenticator.',
	},
	'authenticator.listAuthenticators': {
		riskLevel: 'read',
		description: 'List all authenticators.',
	},
	'authenticator.replaceAuthenticator': {
		riskLevel: 'write',
		description: 'Replace an authenticator.',
	},
	'authenticator.replaceAuthenticatorMethod': {
		riskLevel: 'write',
		description: 'Replace an authenticator method.',
	},
	'authenticator.replaceCustomAAGUID': {
		riskLevel: 'write',
		description: 'Replace a custom AAGUID.',
	},
	'authenticator.update': {
		riskLevel: 'write',
		description: 'Update a custom AAGUID.',
	},
	'authenticator.verify': {
		riskLevel: 'write',
		description: 'Verify a Relying Party ID domain.',
	},
	'authorizationServer.activate': {
		riskLevel: 'write',
		description: 'Activate an authorization server.',
	},
	'authorizationServer.create': {
		riskLevel: 'write',
		description: 'Create an authorization server.',
	},
	'authorizationServer.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate an authorization server.',
	},
	'authorizationServer.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an authorization server.',
	},
	'authorizationServer.get': {
		riskLevel: 'read',
		description: 'Retrieve an authorization server.',
	},
	'authorizationServer.list': {
		riskLevel: 'read',
		description: 'List all authorization servers.',
	},
	'authorizationServer.replace': {
		riskLevel: 'write',
		description: 'Replace an authorization server.',
	},
	'authorizationServerAssoc.create': {
		riskLevel: 'write',
		description: 'Create an associated authorization server.',
	},
	'authorizationServerAssoc.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an associated authorization server.',
	},
	'authorizationServerAssoc.list': {
		riskLevel: 'read',
		description: 'List all associated authorization servers.',
	},
	'authorizationServerClaims.create': {
		riskLevel: 'destructive',
		description: 'Create a custom token claim.',
	},
	'authorizationServerClaims.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom token claim.',
	},
	'authorizationServerClaims.get': {
		riskLevel: 'read',
		description: 'Retrieve a custom token claim.',
	},
	'authorizationServerClaims.list': {
		riskLevel: 'read',
		description: 'List all custom token claims.',
	},
	'authorizationServerClaims.replace': {
		riskLevel: 'destructive',
		description: 'Replace a custom token claim.',
	},
	'authorizationServerClients.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke all refresh tokens for a client.',
	},
	'authorizationServerClients.get': {
		riskLevel: 'read',
		description: 'Retrieve a refresh token for a client.',
	},
	'authorizationServerClients.listOAuth2ClientsForAuthorizationServer': {
		riskLevel: 'read',
		description: 'List all client resources for an authorization server.',
	},
	'authorizationServerClients.listRefreshTokensForAuthorizationServerAndClient':
		{
			riskLevel: 'read',
			description: 'List all refresh tokens for a client.',
		},
	'authorizationServerClients.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke a refresh token for a client.',
	},
	'authorizationServerKeys.get': {
		riskLevel: 'read',
		description: 'Retrieve an authorization server key.',
	},
	'authorizationServerKeys.list': {
		riskLevel: 'read',
		description: 'List all credential keys.',
	},
	'authorizationServerKeys.rotate': {
		riskLevel: 'destructive',
		description: 'Rotate all credential keys.',
	},
	'authorizationServerPolicies.activate': {
		riskLevel: 'destructive',
		description:
			'Activate a policy (POST /api/v1/authorizationServers/{authServerId}/policies/{policyId}/lifecycle/activate).',
	},
	'authorizationServerPolicies.create': {
		riskLevel: 'destructive',
		description:
			'Create a policy (POST /api/v1/authorizationServers/{authServerId}/policies).',
	},
	'authorizationServerPolicies.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate a policy (POST /api/v1/authorizationServers/{authServerId}/policies/{policyId}/lifecycle/deactivate).',
	},
	'authorizationServerPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a policy (DELETE /api/v1/authorizationServers/{authServerId}/policies/{policyId}).',
	},
	'authorizationServerPolicies.get': {
		riskLevel: 'read',
		description:
			'Retrieve a policy (GET /api/v1/authorizationServers/{authServerId}/policies/{policyId}).',
	},
	'authorizationServerPolicies.list': {
		riskLevel: 'read',
		description:
			'List all policies (GET /api/v1/authorizationServers/{authServerId}/policies).',
	},
	'authorizationServerPolicies.replace': {
		riskLevel: 'destructive',
		description:
			'Replace a policy (PUT /api/v1/authorizationServers/{authServerId}/policies/{policyId}).',
	},
	'authorizationServerRules.activate': {
		riskLevel: 'destructive',
		description: 'Activate a policy rule.',
	},
	'authorizationServerRules.create': {
		riskLevel: 'destructive',
		description: 'Create a policy rule.',
	},
	'authorizationServerRules.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a policy rule.',
	},
	'authorizationServerRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a policy rule.',
	},
	'authorizationServerRules.get': {
		riskLevel: 'read',
		description: 'Retrieve a policy rule.',
	},
	'authorizationServerRules.list': {
		riskLevel: 'read',
		description: 'List all policy rules.',
	},
	'authorizationServerRules.replace': {
		riskLevel: 'destructive',
		description: 'Replace a policy rule.',
	},
	'authorizationServerScopes.create': {
		riskLevel: 'destructive',
		description: 'Create a custom token scope.',
	},
	'authorizationServerScopes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom token scope.',
	},
	'authorizationServerScopes.get': {
		riskLevel: 'read',
		description: 'Retrieve a custom token scope.',
	},
	'authorizationServerScopes.list': {
		riskLevel: 'read',
		description: 'List all custom token scopes.',
	},
	'authorizationServerScopes.replace': {
		riskLevel: 'destructive',
		description: 'Replace a custom token scope.',
	},
	'behavior.activate': {
		riskLevel: 'write',
		description: 'Activate a behavior detection rule.',
	},
	'behavior.create': {
		riskLevel: 'write',
		description: 'Create a behavior detection rule.',
	},
	'behavior.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a behavior detection rule.',
	},
	'behavior.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a behavior detection rule.',
	},
	'behavior.get': {
		riskLevel: 'read',
		description: 'Retrieve a behavior detection rule.',
	},
	'behavior.list': {
		riskLevel: 'read',
		description: 'List all behavior detection rules.',
	},
	'behavior.replace': {
		riskLevel: 'write',
		description: 'Replace a behavior detection rule.',
	},
	'botProtection.get': {
		riskLevel: 'read',
		description: 'Retrieve the bot protection configuration.',
	},
	'botProtection.update': {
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
	'brands.get': {
		riskLevel: 'read',
		description: 'Retrieve a brand (GET /api/v1/brands/{brandId}).',
	},
	'brands.listBrandDomains': {
		riskLevel: 'read',
		description: 'List all domains associated with a brand.',
	},
	'brands.listBrands': {
		riskLevel: 'read',
		description: 'List all brands (GET /api/v1/brands).',
	},
	'brands.replace': {
		riskLevel: 'destructive',
		description: 'Replace a brand (PUT /api/v1/brands/{brandId}).',
	},
	'captcha.create': {
		riskLevel: 'write',
		description: 'Create a CAPTCHA instance.',
	},
	'captcha.deleteCaptchaInstance': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a CAPTCHA instance.',
	},
	'captcha.deleteOrgCaptchaSettings': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the org-wide CAPTCHA settings.',
	},
	'captcha.getCaptchaInstance': {
		riskLevel: 'read',
		description: 'Retrieve a CAPTCHA instance.',
	},
	'captcha.getOrgCaptchaSettings': {
		riskLevel: 'read',
		description: 'Retrieve the org-wide CAPTCHA settings.',
	},
	'captcha.list': {
		riskLevel: 'read',
		description: 'List all CAPTCHA instances.',
	},
	'captcha.replace': {
		riskLevel: 'write',
		description: 'Replace a CAPTCHA instance.',
	},
	'captcha.replaces': {
		riskLevel: 'write',
		description: 'Replace the org-wide CAPTCHA settings.',
	},
	'captcha.update': {
		riskLevel: 'write',
		description: 'Update a CAPTCHA instance.',
	},
	'customDomain.create': {
		riskLevel: 'write',
		description: 'Create a custom domain.',
	},
	'customDomain.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom domain.',
	},
	'customDomain.get': {
		riskLevel: 'read',
		description: 'Retrieve a custom domain.',
	},
	'customDomain.list': {
		riskLevel: 'read',
		description: 'List all custom domains.',
	},
	'customDomain.replace': {
		riskLevel: 'write',
		description: "Replace a custom domain's brand.",
	},
	'customDomain.upsert': {
		riskLevel: 'write',
		description: "Upsert the custom domain's certificate.",
	},
	'customDomain.verify': {
		riskLevel: 'write',
		description: 'Verify a custom domain.',
	},
	'customPages.deleteCustomizedErrorPage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the customized error page.',
	},
	'customPages.deleteCustomizedSignInPage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the customized sign-in page.',
	},
	'customPages.deletePreviewErrorPage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the preview error page.',
	},
	'customPages.deletePreviewSignInPage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the preview sign-in page.',
	},
	'customPages.getCustomizedErrorPage': {
		riskLevel: 'read',
		description: 'Retrieve the customized error page.',
	},
	'customPages.getCustomizedSignInPage': {
		riskLevel: 'read',
		description: 'Retrieve the customized sign-in page.',
	},
	'customPages.getDefaultErrorPage': {
		riskLevel: 'read',
		description: 'Retrieve the default error page.',
	},
	'customPages.getDefaultSignInPage': {
		riskLevel: 'read',
		description: 'Retrieve the default sign-in page.',
	},
	'customPages.getErrorPage': {
		riskLevel: 'read',
		description: 'Retrieve the error page sub-resources.',
	},
	'customPages.getPreviewErrorPage': {
		riskLevel: 'read',
		description: 'Retrieve the preview error page preview.',
	},
	'customPages.getPreviewSignInPage': {
		riskLevel: 'read',
		description: 'Retrieve the preview sign-in page preview.',
	},
	'customPages.getSignInPage': {
		riskLevel: 'read',
		description: 'Retrieve the sign-in page sub-resources.',
	},
	'customPages.getSignOutPageSettings': {
		riskLevel: 'read',
		description: 'Retrieve the sign-out page settings.',
	},
	'customPages.list': {
		riskLevel: 'read',
		description: 'List all Sign-In Widget versions.',
	},
	'customPages.replaceCustomizedErrorPage': {
		riskLevel: 'write',
		description: 'Replace the customized error page.',
	},
	'customPages.replaceCustomizedSignInPage': {
		riskLevel: 'destructive',
		description: 'Replace the customized sign-in page.',
	},
	'customPages.replacePreviewErrorPage': {
		riskLevel: 'write',
		description: 'Replace the preview error page.',
	},
	'customPages.replacePreviewSignInPage': {
		riskLevel: 'destructive',
		description: 'Replace the preview sign-in page.',
	},
	'customPages.replaceSignOutPageSettings': {
		riskLevel: 'write',
		description: 'Replace the sign-out page settings.',
	},
	'customTelephonyProvider.activate': {
		riskLevel: 'destructive',
		description: 'Activate a custom telephony provider.',
	},
	'customTelephonyProvider.create': {
		riskLevel: 'destructive',
		description: 'Create a custom telephony provider.',
	},
	'customTelephonyProvider.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a custom telephony provider.',
	},
	'customTelephonyProvider.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom telephony provider.',
	},
	'customTelephonyProvider.get': {
		riskLevel: 'read',
		description: 'Retrieve a custom telephony provider.',
	},
	'customTelephonyProvider.list': {
		riskLevel: 'read',
		description: 'List all custom telephony providers.',
	},
	'customTelephonyProvider.send': {
		riskLevel: 'destructive',
		description: 'Send a test message from a custom telephony provider.',
	},
	'customTelephonyProvider.set': {
		riskLevel: 'destructive',
		description:
			'Set a custom telephony provider as a primary telephony provider.',
	},
	'customTelephonyProvider.update': {
		riskLevel: 'destructive',
		description: 'Update a custom telephony provider credential.',
	},
	'customTemplates.create': {
		riskLevel: 'destructive',
		description: 'Create an email customization.',
	},
	'customTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an email customization.',
	},
	'customTemplates.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete all email customizations.',
	},
	'customTemplates.getCustomizationPreview': {
		riskLevel: 'read',
		description: 'Retrieve a preview of an email customization.',
	},
	'customTemplates.getEmailCustomization': {
		riskLevel: 'read',
		description: 'Retrieve an email customization.',
	},
	'customTemplates.getEmailDefaultContent': {
		riskLevel: 'read',
		description: 'Retrieve an email template default content.',
	},
	'customTemplates.getEmailDefaultPreview': {
		riskLevel: 'read',
		description: 'Retrieve a preview of the email template default content.',
	},
	'customTemplates.getEmailSettings': {
		riskLevel: 'read',
		description: 'Retrieve the email template settings.',
	},
	'customTemplates.getEmailTemplate': {
		riskLevel: 'read',
		description: 'Retrieve an email template.',
	},
	'customTemplates.listEmailCustomizations': {
		riskLevel: 'read',
		description: 'List all email customizations.',
	},
	'customTemplates.listEmailTemplates': {
		riskLevel: 'read',
		description: 'List all email templates.',
	},
	'customTemplates.replaceEmailCustomization': {
		riskLevel: 'destructive',
		description: 'Replace an email customization.',
	},
	'customTemplates.replaceEmailSettings': {
		riskLevel: 'destructive',
		description: 'Replace the email template settings.',
	},
	'customTemplates.send': {
		riskLevel: 'destructive',
		description:
			'Send a test email (POST /api/v1/brands/{brandId}/templates/email/{templateName}/test).',
	},
	'device.activate': {
		riskLevel: 'write',
		description:
			'Activate a device (POST /api/v1/devices/{deviceId}/lifecycle/activate).',
	},
	'device.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate a device (POST /api/v1/devices/{deviceId}/lifecycle/deactivate).',
	},
	'device.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a device (DELETE /api/v1/devices/{deviceId}).',
	},
	'device.getDevice': {
		riskLevel: 'read',
		description: 'Retrieve a device (GET /api/v1/devices/{deviceId}).',
	},
	'device.getDeviceOSAccount': {
		riskLevel: 'read',
		description: 'Retrieve an OS account.',
	},
	'device.listDeviceOSAccounts': {
		riskLevel: 'read',
		description: 'List all OS accounts for a device.',
	},
	'device.listDeviceUsers': {
		riskLevel: 'read',
		description: 'List all users for a device.',
	},
	'device.listDevices': {
		riskLevel: 'read',
		description: 'List all devices (GET /api/v1/devices).',
	},
	'device.suspend': {
		riskLevel: 'destructive',
		description:
			'Suspend a Device (POST /api/v1/devices/{deviceId}/lifecycle/suspend).',
	},
	'device.unsuspend': {
		riskLevel: 'destructive',
		description:
			'Unsuspend a Device (POST /api/v1/devices/{deviceId}/lifecycle/unsuspend).',
	},
	'deviceAssurance.create': {
		riskLevel: 'destructive',
		description: 'Create a device assurance policy.',
	},
	'deviceAssurance.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a device assurance policy.',
	},
	'deviceAssurance.get': {
		riskLevel: 'read',
		description: 'Retrieve a device assurance policy.',
	},
	'deviceAssurance.list': {
		riskLevel: 'read',
		description: 'List all device assurance policies.',
	},
	'deviceAssurance.replace': {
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
	'devicePostureCheck.create': {
		riskLevel: 'write',
		description: 'Create a device posture check.',
	},
	'devicePostureCheck.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a device posture check.',
	},
	'devicePostureCheck.get': {
		riskLevel: 'read',
		description: 'Retrieve a device posture check.',
	},
	'devicePostureCheck.listDefaultDevicePostureChecks': {
		riskLevel: 'read',
		description: 'List all default device posture checks.',
	},
	'devicePostureCheck.listDevicePostureChecks': {
		riskLevel: 'read',
		description: 'List all device posture checks.',
	},
	'devicePostureCheck.replace': {
		riskLevel: 'write',
		description: 'Replace a device posture check.',
	},
	'directoriesIntegration.get': {
		riskLevel: 'read',
		description: 'Retrieve the results of an AD group query.',
	},
	'directoriesIntegration.submit': {
		riskLevel: 'write',
		description: 'Submit a query for AD Group.',
	},
	'directoriesIntegration.update': {
		riskLevel: 'write',
		description: 'Update an external directory group membership.',
	},
	'disasterRecovery.getDRStatus': {
		riskLevel: 'read',
		description: 'Retrieve the disaster recovery status for all domains.',
	},
	'disasterRecovery.getDRStatusForDomain': {
		riskLevel: 'read',
		description: 'Retrieve the disaster recovery status for a domain.',
	},
	'disasterRecovery.startOrgFailback': {
		riskLevel: 'write',
		description: 'Start the failback of your org.',
	},
	'disasterRecovery.startOrgFailover': {
		riskLevel: 'write',
		description: 'Start the failover of your org.',
	},
	'emailCustomization.bulk': {
		riskLevel: 'destructive',
		description: 'Remove bounced emails.',
	},
	'emailDomain.create': {
		riskLevel: 'destructive',
		description: 'Create an email domain.',
	},
	'emailDomain.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an email domain.',
	},
	'emailDomain.get': {
		riskLevel: 'read',
		description: 'Retrieve an email domain.',
	},
	'emailDomain.list': {
		riskLevel: 'read',
		description: 'List all email domains.',
	},
	'emailDomain.replace': {
		riskLevel: 'destructive',
		description: 'Replace an email domain.',
	},
	'emailDomain.verify': {
		riskLevel: 'destructive',
		description: 'Verify an email domain.',
	},
	'emailServer.create': {
		riskLevel: 'destructive',
		description: 'Create a custom SMTP server.',
	},
	'emailServer.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an SMTP server configuration.',
	},
	'emailServer.get': {
		riskLevel: 'read',
		description: 'Retrieve an SMTP server configuration.',
	},
	'emailServer.list': {
		riskLevel: 'read',
		description: 'List all enrolled SMTP servers.',
	},
	'emailServer.test': {
		riskLevel: 'destructive',
		description: 'Test an SMTP server configuration.',
	},
	'emailServer.update': {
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
	'feature.get': {
		riskLevel: 'read',
		description: 'Retrieve a feature (GET /api/v1/features/{featureId}).',
	},
	'feature.listFeatureDependencies': {
		riskLevel: 'read',
		description: 'List all dependencies.',
	},
	'feature.listFeatureDependents': {
		riskLevel: 'read',
		description:
			'List all dependents (GET /api/v1/features/{featureId}/dependents).',
	},
	'feature.listFeatures': {
		riskLevel: 'read',
		description: 'List all features (GET /api/v1/features).',
	},
	'feature.update': {
		riskLevel: 'write',
		description: 'Update a feature lifecycle.',
	},
	'governanceBundle.create': {
		riskLevel: 'write',
		description: 'Create a governance bundle.',
	},
	'governanceBundle.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a governance bundle.',
	},
	'governanceBundle.getGovernanceBundle': {
		riskLevel: 'read',
		description: 'Retrieve a governance bundle.',
	},
	'governanceBundle.getOptInStatus': {
		riskLevel: 'read',
		description: 'Retrieve the Admin Console opt-in status.',
	},
	'governanceBundle.listBundleEntitlementValues': {
		riskLevel: 'read',
		description: 'List all values for a governance bundle entitlement.',
	},
	'governanceBundle.listBundleEntitlements': {
		riskLevel: 'read',
		description: 'List all entitlements for a governance bundle.',
	},
	'governanceBundle.listGovernanceBundles': {
		riskLevel: 'read',
		description: 'List all governance bundles.',
	},
	'governanceBundle.optIn': {
		riskLevel: 'write',
		description: 'Opt in the Admin Console to entitlement management.',
	},
	'governanceBundle.optOut': {
		riskLevel: 'write',
		description: 'Opt out the Admin Console from entitlement management.',
	},
	'governanceBundle.replace': {
		riskLevel: 'write',
		description: 'Replace a governance bundle.',
	},
	'groupOwner.assign': {
		riskLevel: 'write',
		description: 'Assign a group owner.',
	},
	'groupOwner.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a group owner.',
	},
	'groupOwner.list': {
		riskLevel: 'read',
		description: 'List all group owners.',
	},
	'groupPushMapping.create': {
		riskLevel: 'write',
		description: 'Create a group push mapping.',
	},
	'groupPushMapping.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a group push mapping.',
	},
	'groupPushMapping.get': {
		riskLevel: 'read',
		description: 'Retrieve a group push mapping.',
	},
	'groupPushMapping.list': {
		riskLevel: 'read',
		description: 'List all group push mappings.',
	},
	'groupPushMapping.update': {
		riskLevel: 'write',
		description: 'Update a group push mapping.',
	},
	'groupRule.activate': {
		riskLevel: 'write',
		description: 'Activate a group rule.',
	},
	'groupRule.create': {
		riskLevel: 'write',
		description: 'Create a group rule (POST /api/v1/groups/rules).',
	},
	'groupRule.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a group rule.',
	},
	'groupRule.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a group rule (DELETE /api/v1/groups/rules/{groupRuleId}).',
	},
	'groupRule.get': {
		riskLevel: 'read',
		description: 'Retrieve a group rule.',
	},
	'groupRule.list': {
		riskLevel: 'read',
		description: 'List all group rules.',
	},
	'groupRule.replace': {
		riskLevel: 'write',
		description: 'Replace a group rule.',
	},
	'groups.add': {
		riskLevel: 'write',
		description: 'Add a group (POST /api/v1/groups).',
	},
	'groups.assign': {
		riskLevel: 'write',
		description: 'Assign a user to a group.',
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
	'groups.listAssignedApplicationsForGroup': {
		riskLevel: 'read',
		description: 'List all assigned apps.',
	},
	'groups.listGroupUsers': {
		riskLevel: 'read',
		description: 'List all member users.',
	},
	'groups.replace': {
		riskLevel: 'write',
		description: 'Replace a group (PUT /api/v1/groups/{groupId}).',
	},
	'groups.unassign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a user from a group.',
	},
	'hookKey.create': {
		riskLevel: 'write',
		description: 'Create a key (POST /api/v1/hook-keys).',
	},
	'hookKey.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a key (DELETE /api/v1/hook-keys/{id}).',
	},
	'hookKey.getHookKey': {
		riskLevel: 'read',
		description: 'Retrieve a key by ID.',
	},
	'hookKey.getPublicKey': {
		riskLevel: 'read',
		description: 'Retrieve a public key.',
	},
	'hookKey.list': {
		riskLevel: 'read',
		description: 'List all keys (GET /api/v1/hook-keys).',
	},
	'hookKey.replace': {
		riskLevel: 'write',
		description: 'Replace a key (PUT /api/v1/hook-keys/{id}).',
	},
	'identityProvider.activate': {
		riskLevel: 'write',
		description:
			'Activate an IdP (POST /api/v1/idps/{idpId}/lifecycle/activate).',
	},
	'identityProvider.create': {
		riskLevel: 'destructive',
		description: 'Create an IdP (POST /api/v1/idps).',
	},
	'identityProvider.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate an IdP (POST /api/v1/idps/{idpId}/lifecycle/deactivate).',
	},
	'identityProvider.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an IdP (DELETE /api/v1/idps/{idpId}).',
	},
	'identityProvider.get': {
		riskLevel: 'read',
		description: 'Retrieve an IdP (GET /api/v1/idps/{idpId}).',
	},
	'identityProvider.list': {
		riskLevel: 'read',
		description: 'List all IdPs (GET /api/v1/idps).',
	},
	'identityProvider.replace': {
		riskLevel: 'destructive',
		description: 'Replace an IdP (PUT /api/v1/idps/{idpId}).',
	},
	'identityProviderKeys.create': {
		riskLevel: 'destructive',
		description: 'Create an IdP key credential.',
	},
	'identityProviderKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an IdP key credential.',
	},
	'identityProviderKeys.get': {
		riskLevel: 'read',
		description: 'Retrieve an IdP key credential.',
	},
	'identityProviderKeys.list': {
		riskLevel: 'read',
		description: 'List all IdP key credentials.',
	},
	'identityProviderKeys.replace': {
		riskLevel: 'destructive',
		description: 'Replace an IdP key credential.',
	},
	'identityProviderSigningKeys.clone': {
		riskLevel: 'destructive',
		description: 'Clone a signing key credential for IdP.',
	},
	'identityProviderSigningKeys.generateCsrForIdentityProvider': {
		riskLevel: 'write',
		description: 'Generate a certificate signing request.',
	},
	'identityProviderSigningKeys.generateIdentityProviderSigningKey': {
		riskLevel: 'destructive',
		description: 'Generate a new signing key credential for IdP.',
	},
	'identityProviderSigningKeys.getCsrForIdentityProvider': {
		riskLevel: 'read',
		description: 'Retrieve a certificate signing request.',
	},
	'identityProviderSigningKeys.getIdentityProviderSigningKey': {
		riskLevel: 'read',
		description: 'Retrieve a signing key credential for IdP.',
	},
	'identityProviderSigningKeys.listActiveIdentityProviderSigningKey': {
		riskLevel: 'read',
		description: 'List the active signing key credential for IdP.',
	},
	'identityProviderSigningKeys.listCsrsForIdentityProvider': {
		riskLevel: 'read',
		description: 'List all certificate signing requests.',
	},
	'identityProviderSigningKeys.listIdentityProviderSigningKeys': {
		riskLevel: 'read',
		description: 'List all signing key credentials for IdP.',
	},
	'identityProviderSigningKeys.publish': {
		riskLevel: 'destructive',
		description: 'Publish a certificate signing request.',
	},
	'identityProviderSigningKeys.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke a certificate signing request.',
	},
	'identityProviderUsers.get': {
		riskLevel: 'read',
		description: 'Retrieve a user for IdP.',
	},
	'identityProviderUsers.link': {
		riskLevel: 'write',
		description:
			'Link a user to IdP (POST /api/v1/idps/{idpId}/users/{userId}).',
	},
	'identityProviderUsers.listIdentityProviderApplicationUsers': {
		riskLevel: 'read',
		description: 'List all users for IdP.',
	},
	'identityProviderUsers.listSocialAuthTokens': {
		riskLevel: 'read',
		description: 'List all tokens from OIDC IdP.',
	},
	'identityProviderUsers.listUserIdentityProviders': {
		riskLevel: 'read',
		description: 'List all IdPs for user.',
	},
	'identityProviderUsers.unlink': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unlink a user from IdP.',
	},
	'identitySource.createIdentitySourceGroups': {
		riskLevel: 'write',
		description: 'Create an identity source group.',
	},
	'identitySource.createIdentitySourceGroupsMemberships': {
		riskLevel: 'write',
		description: 'Create the memberships for the given identity source group.',
	},
	'identitySource.createIdentitySourceSession': {
		riskLevel: 'destructive',
		description: 'Create an identity source session.',
	},
	'identitySource.createIdentitySourceUser': {
		riskLevel: 'write',
		description: 'Create an identity source user.',
	},
	'identitySource.deleteIdentitySourceGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an identity source group.',
	},
	'identitySource.deleteIdentitySourceGroupMemberships': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the memberships for the specified identity source group.',
	},
	'identitySource.deleteIdentitySourceUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an identity source user.',
	},
	'identitySource.getIdentitySourceGroup': {
		riskLevel: 'read',
		description: 'Retrieve an identity source group.',
	},
	'identitySource.getIdentitySourceGroupMemberships': {
		riskLevel: 'read',
		description:
			'Retrieve the memberships for the given identity source group.',
	},
	'identitySource.getIdentitySourceSession': {
		riskLevel: 'read',
		description: 'Retrieve an identity source session.',
	},
	'identitySource.getIdentitySourceUser': {
		riskLevel: 'read',
		description: 'Retrieve an identity source user.',
	},
	'identitySource.replace': {
		riskLevel: 'write',
		description: 'Replace an existing identity source user.',
	},
	'identitySource.start': {
		riskLevel: 'write',
		description: 'Start the import from the identity source.',
	},
	'identitySource.updateIdentitySourceGroups': {
		riskLevel: 'write',
		description: 'Update an identity source group.',
	},
	'identitySource.updateIdentitySourceUsers': {
		riskLevel: 'write',
		description: 'Update an identity source user.',
	},
	'identitySource.uploadIdentitySourceDataForDelete': {
		riskLevel: 'destructive',
		description: 'Upload the data to be deleted in Okta.',
	},
	'identitySource.uploadIdentitySourceDataForUpsert': {
		riskLevel: 'write',
		description: 'Upload the data to be upserted in Okta.',
	},
	'identitySource.uploadIdentitySourceGroupMembershipsForDelete': {
		riskLevel: 'destructive',
		description: 'Upload the group memberships to be deleted in Okta.',
	},
	'identitySource.uploadIdentitySourceGroupMembershipsForUpsert': {
		riskLevel: 'write',
		description: 'Upload the group memberships to be upserted in Okta.',
	},
	'identitySource.uploadIdentitySourceGroupsDataForDelete': {
		riskLevel: 'destructive',
		description: 'Upload the group external IDs to be deleted in Okta.',
	},
	'identitySource.uploadIdentitySourceGroupsForUpsert': {
		riskLevel: 'write',
		description:
			'Upload the group profiles without memberships to be upserted in Okta.',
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
	'linkedObject.create': {
		riskLevel: 'write',
		description: 'Create a linked object definition.',
	},
	'linkedObject.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a linked object definition.',
	},
	'linkedObject.get': {
		riskLevel: 'read',
		description: 'Retrieve a linked object definition.',
	},
	'linkedObject.list': {
		riskLevel: 'read',
		description: 'List all linked object definitions.',
	},
	'logStream.activate': {
		riskLevel: 'write',
		description: 'Activate a log stream.',
	},
	'logStream.create': {
		riskLevel: 'write',
		description: 'Create a log stream (POST /api/v1/logStreams).',
	},
	'logStream.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a log stream.',
	},
	'logStream.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a log stream (DELETE /api/v1/logStreams/{logStreamId}).',
	},
	'logStream.get': {
		riskLevel: 'read',
		description: 'Retrieve a log stream.',
	},
	'logStream.list': {
		riskLevel: 'read',
		description: 'List all log streams.',
	},
	'logStream.replace': {
		riskLevel: 'write',
		description: 'Replace a log stream.',
	},
	'networkZone.activate': {
		riskLevel: 'write',
		description: 'Activate a network zone.',
	},
	'networkZone.create': {
		riskLevel: 'write',
		description: 'Create a network zone.',
	},
	'networkZone.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a network zone.',
	},
	'networkZone.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a network zone.',
	},
	'networkZone.get': {
		riskLevel: 'read',
		description: 'Retrieve a network zone.',
	},
	'networkZone.list': {
		riskLevel: 'read',
		description: 'List all network zones.',
	},
	'networkZone.replace': {
		riskLevel: 'write',
		description: 'Replace a network zone.',
	},
	'oAuth2ResourceServerCredentialsKeys.activate': {
		riskLevel: 'write',
		description: 'Activate a Custom Authorization Server Public JSON Web Key.',
	},
	'oAuth2ResourceServerCredentialsKeys.add': {
		riskLevel: 'write',
		description:
			'Add a JSON Web Key (POST /api/v1/authorizationServers/{authServerId}/resourceservercredentials/keys).',
	},
	'oAuth2ResourceServerCredentialsKeys.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate a Custom Authorization Server Public JSON Web Key.',
	},
	'oAuth2ResourceServerCredentialsKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Custom Authorization Server Public JSON Web Key.',
	},
	'oAuth2ResourceServerCredentialsKeys.get': {
		riskLevel: 'read',
		description: 'Retrieve a Custom Authorization Server Public JSON Web Key.',
	},
	'oAuth2ResourceServerCredentialsKeys.list': {
		riskLevel: 'read',
		description: 'List all Custom Authorization Server Public JSON Web Keys.',
	},
	'oktaApplicationSettings.get': {
		riskLevel: 'read',
		description: 'Retrieve the Okta application settings.',
	},
	'oktaApplicationSettings.replace': {
		riskLevel: 'write',
		description: 'Replace the Okta application settings.',
	},
	'oktaManagedUserAccount.create': {
		riskLevel: 'write',
		description: 'Create an Okta managed user account.',
	},
	'oktaManagedUserAccount.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Okta managed user account.',
	},
	'oktaManagedUserAccount.get': {
		riskLevel: 'read',
		description: 'Retrieve an Okta managed user account.',
	},
	'oktaManagedUserAccount.list': {
		riskLevel: 'read',
		description: 'List all Okta managed user accounts.',
	},
	'oktaManagedUserAccount.update': {
		riskLevel: 'write',
		description: 'Update an Okta managed user account.',
	},
	'orgCreator.create': {
		riskLevel: 'write',
		description: 'Create an org (POST /api/v1/orgs).',
	},
	'orgSettingAdmin.assign': {
		riskLevel: 'destructive',
		description: 'Assign the default public client app role setting.',
	},
	'orgSettingAdmin.getAutoAssignAdminAppSetting': {
		riskLevel: 'read',
		description: 'Retrieve the Okta Admin Console assignment setting.',
	},
	'orgSettingAdmin.getClientPrivilegesSetting': {
		riskLevel: 'read',
		description: 'Retrieve the default public client app role setting.',
	},
	'orgSettingAdmin.getThirdPartyAdminSetting': {
		riskLevel: 'read',
		description: 'Retrieve the org third-party admin setting.',
	},
	'orgSettingAdmin.updateAutoAssignAdminAppSetting': {
		riskLevel: 'write',
		description: 'Update the Okta Admin Console assignment setting.',
	},
	'orgSettingAdmin.updateThirdPartyAdminSetting': {
		riskLevel: 'write',
		description: 'Update the org third-party admin setting.',
	},
	'orgSettingCommunication.get': {
		riskLevel: 'read',
		description: 'Retrieve the Okta communication settings.',
	},
	'orgSettingCommunication.optInUsersToOktaCommunicationEmails': {
		riskLevel: 'write',
		description: 'Opt in to Okta user communication emails.',
	},
	'orgSettingCommunication.optOutUsersFromOktaCommunicationEmails': {
		riskLevel: 'write',
		description: 'Opt out of Okta user communication emails.',
	},
	'orgSettingContact.get': {
		riskLevel: 'read',
		description: 'Retrieve the contact type user.',
	},
	'orgSettingContact.list': {
		riskLevel: 'read',
		description: 'List all org contact types.',
	},
	'orgSettingContact.replace': {
		riskLevel: 'write',
		description: 'Replace the contact type user.',
	},
	'orgSettingCustomization.get': {
		riskLevel: 'read',
		description: 'Retrieve the org preferences.',
	},
	'orgSettingCustomization.setOrgHideOktaUIFooter': {
		riskLevel: 'write',
		description: 'Set the hide dashboard footer preference.',
	},
	'orgSettingCustomization.setOrgShowOktaUIFooter': {
		riskLevel: 'write',
		description: 'Set the show dashboard footer preference.',
	},
	'orgSettingGeneral.get': {
		riskLevel: 'read',
		description: 'Retrieve the Org general settings.',
	},
	'orgSettingGeneral.replace': {
		riskLevel: 'write',
		description: 'Replace the Org general settings.',
	},
	'orgSettingGeneral.update': {
		riskLevel: 'write',
		description: 'Update the Org general settings.',
	},
	'orgSettingMetadata.get': {
		riskLevel: 'read',
		description: 'Retrieve the Org metadata.',
	},
	'orgSettingSupport.getAerialConsent': {
		riskLevel: 'read',
		description: 'Retrieve Okta Aerial consent for your org.',
	},
	'orgSettingSupport.getOrgOktaSupportSettings': {
		riskLevel: 'read',
		description: 'Retrieve the Okta Support settings.',
	},
	'orgSettingSupport.grant': {
		riskLevel: 'write',
		description: 'Grant Okta Aerial access to your org.',
	},
	'orgSettingSupport.list': {
		riskLevel: 'read',
		description: 'List all Okta Support cases.',
	},
	'orgSettingSupport.revoke': {
		riskLevel: 'destructive',
		description: 'Revoke Okta Aerial access to your org.',
	},
	'orgSettingSupport.update': {
		riskLevel: 'write',
		description: 'Update an Okta Support case.',
	},
	'policies.activatePolicy': {
		riskLevel: 'destructive',
		description:
			'Activate a policy (POST /api/v1/policies/{policyId}/lifecycle/activate).',
	},
	'policies.activatePolicyRule': {
		riskLevel: 'destructive',
		description: 'Activate a policy rule.',
	},
	'policies.clone': {
		riskLevel: 'destructive',
		description: 'Clone an existing policy.',
	},
	'policies.createPolicy': {
		riskLevel: 'destructive',
		description: 'Create a policy (POST /api/v1/policies).',
	},
	'policies.createPolicyRule': {
		riskLevel: 'destructive',
		description: 'Create a policy rule.',
	},
	'policies.createPolicySimulation': {
		riskLevel: 'destructive',
		description: 'Create a policy simulation.',
	},
	'policies.deactivatePolicy': {
		riskLevel: 'destructive',
		description:
			'Deactivate a policy (POST /api/v1/policies/{policyId}/lifecycle/deactivate).',
	},
	'policies.deactivatePolicyRule': {
		riskLevel: 'destructive',
		description: 'Deactivate a policy rule.',
	},
	'policies.deletePolicy': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a policy (DELETE /api/v1/policies/{policyId}).',
	},
	'policies.deletePolicyResourceMapping': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a policy resource mapping.',
	},
	'policies.deletePolicyRule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a policy rule.',
	},
	'policies.getPolicy': {
		riskLevel: 'read',
		description: 'Retrieve a policy (GET /api/v1/policies/{policyId}).',
	},
	'policies.getPolicyMapping': {
		riskLevel: 'read',
		description: 'Retrieve a policy resource mapping.',
	},
	'policies.getPolicyRule': {
		riskLevel: 'read',
		description: 'Retrieve a policy rule.',
	},
	'policies.listPolicies': {
		riskLevel: 'read',
		description: 'List all policies (GET /api/v1/policies).',
	},
	'policies.listPolicyMappings': {
		riskLevel: 'read',
		description: 'List all resources mapped to a policy.',
	},
	'policies.listPolicyRules': {
		riskLevel: 'read',
		description: 'List all policy rules.',
	},
	'policies.map': {
		riskLevel: 'destructive',
		description: 'Map a resource to a policy.',
	},
	'policies.replacePolicy': {
		riskLevel: 'destructive',
		description: 'Replace a policy (PUT /api/v1/policies/{policyId}).',
	},
	'policies.replacePolicyRule': {
		riskLevel: 'destructive',
		description: 'Replace a policy rule.',
	},
	'principalRateLimit.create': {
		riskLevel: 'write',
		description: 'Create a principal rate limit.',
	},
	'principalRateLimit.get': {
		riskLevel: 'read',
		description: 'Retrieve a principal rate limit.',
	},
	'principalRateLimit.list': {
		riskLevel: 'read',
		description: 'List all principal rate limits.',
	},
	'principalRateLimit.replace': {
		riskLevel: 'write',
		description: 'Replace a principal rate limit.',
	},
	'profileMapping.get': {
		riskLevel: 'read',
		description: 'Retrieve a profile mapping.',
	},
	'profileMapping.list': {
		riskLevel: 'read',
		description: 'List all profile mappings.',
	},
	'profileMapping.update': {
		riskLevel: 'write',
		description: 'Update a profile mapping.',
	},
	'pushProvider.create': {
		riskLevel: 'write',
		description: 'Create a push provider.',
	},
	'pushProvider.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a push provider.',
	},
	'pushProvider.get': {
		riskLevel: 'read',
		description: 'Retrieve a push provider.',
	},
	'pushProvider.list': {
		riskLevel: 'read',
		description: 'List all push providers.',
	},
	'pushProvider.replace': {
		riskLevel: 'write',
		description: 'Replace a push provider.',
	},
	'rateLimitSettings.getRateLimitSettingsAdminNotifications': {
		riskLevel: 'read',
		description: 'Retrieve the rate limit admin notification settings.',
	},
	'rateLimitSettings.getRateLimitSettingsPerClient': {
		riskLevel: 'read',
		description: 'Retrieve the per-client rate limit settings.',
	},
	'rateLimitSettings.getRateLimitSettingsWarningThreshold': {
		riskLevel: 'read',
		description: 'Retrieve the rate limit warning threshold percentage.',
	},
	'rateLimitSettings.replaceRateLimitSettingsAdminNotifications': {
		riskLevel: 'write',
		description: 'Replace the rate limit admin notification settings.',
	},
	'rateLimitSettings.replaceRateLimitSettingsPerClient': {
		riskLevel: 'write',
		description: 'Replace the per-client rate limit settings.',
	},
	'rateLimitSettings.replaceRateLimitSettingsWarningThreshold': {
		riskLevel: 'write',
		description: 'Replace the rate limit warning threshold percentage.',
	},
	'realm.create': {
		riskLevel: 'write',
		description: 'Create a realm (POST /api/v1/realms).',
	},
	'realm.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a realm (DELETE /api/v1/realms/{realmId}).',
	},
	'realm.get': {
		riskLevel: 'read',
		description: 'Retrieve a realm (GET /api/v1/realms/{realmId}).',
	},
	'realm.list': {
		riskLevel: 'read',
		description: 'List all realms (GET /api/v1/realms).',
	},
	'realm.replace': {
		riskLevel: 'write',
		description: 'Replace the realm profile.',
	},
	'realmAssignment.activate': {
		riskLevel: 'write',
		description: 'Activate a realm assignment.',
	},
	'realmAssignment.create': {
		riskLevel: 'write',
		description: 'Create a realm assignment.',
	},
	'realmAssignment.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a realm assignment.',
	},
	'realmAssignment.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a realm assignment.',
	},
	'realmAssignment.execute': {
		riskLevel: 'write',
		description: 'Execute a realm assignment.',
	},
	'realmAssignment.get': {
		riskLevel: 'read',
		description: 'Retrieve a realm assignment.',
	},
	'realmAssignment.listRealmAssignmentOperations': {
		riskLevel: 'read',
		description: 'List all realm assignment operations.',
	},
	'realmAssignment.listRealmAssignments': {
		riskLevel: 'read',
		description: 'List all realm assignments.',
	},
	'realmAssignment.replace': {
		riskLevel: 'write',
		description: 'Replace a realm assignment.',
	},
	'roleAssignmentAUser.assign': {
		riskLevel: 'destructive',
		description: 'Assign a user role (POST /api/v1/users/{userId}/roles).',
	},
	'roleAssignmentAUser.getRoleAssignmentGovernanceGrant': {
		riskLevel: 'read',
		description: 'Retrieve a user role governance source.',
	},
	'roleAssignmentAUser.getRoleAssignmentGovernanceGrantResources': {
		riskLevel: 'read',
		description: 'Retrieve the user role governance source resources.',
	},
	'roleAssignmentAUser.getUserAssignedRole': {
		riskLevel: 'read',
		description: 'Retrieve a user role assignment.',
	},
	'roleAssignmentAUser.getUserAssignedRoleGovernance': {
		riskLevel: 'read',
		description: 'Retrieve all user role governance sources.',
	},
	'roleAssignmentAUser.listAssignedRolesForUser': {
		riskLevel: 'read',
		description: 'List all user role assignments.',
	},
	'roleAssignmentAUser.listUsersWithRoleAssignments': {
		riskLevel: 'read',
		description: 'List all users with role assignments.',
	},
	'roleAssignmentAUser.unassign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a user role.',
	},
	'roleAssignmentBGroup.assign': {
		riskLevel: 'destructive',
		description: 'Assign a role to a group.',
	},
	'roleAssignmentBGroup.get': {
		riskLevel: 'read',
		description: 'Retrieve a group role assignment.',
	},
	'roleAssignmentBGroup.list': {
		riskLevel: 'read',
		description: 'List all group role assignments.',
	},
	'roleAssignmentBGroup.unassign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a group role.',
	},
	'roleAssignmentClient.assign': {
		riskLevel: 'destructive',
		description: 'Assign a client role.',
	},
	'roleAssignmentClient.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a client role.',
	},
	'roleAssignmentClient.get': {
		riskLevel: 'read',
		description: 'Retrieve a client role.',
	},
	'roleAssignmentClient.list': {
		riskLevel: 'read',
		description: 'List all client role assignments.',
	},
	'roleBTargetAdmin.assignAllAppsAsTargetToRoleForUser': {
		riskLevel: 'destructive',
		description: 'Assign all apps as target to admin role.',
	},
	'roleBTargetAdmin.assignAppInstanceTargetToAppAdminRoleForUser': {
		riskLevel: 'destructive',
		description: 'Assign an admin role app instance target.',
	},
	'roleBTargetAdmin.assignAppTargetToAdminRoleForUser': {
		riskLevel: 'destructive',
		description: 'Assign an admin role app target.',
	},
	'roleBTargetAdmin.assignGroupTargetToUserRole': {
		riskLevel: 'destructive',
		description: 'Assign an admin role group target.',
	},
	'roleBTargetAdmin.get': {
		riskLevel: 'read',
		description: 'Retrieve a role target by assignment type.',
	},
	'roleBTargetAdmin.listApplicationTargetsForApplicationAdministratorRoleForUser':
		{
			riskLevel: 'read',
			description: 'List all admin role app targets.',
		},
	'roleBTargetAdmin.listGroupTargetsForRole': {
		riskLevel: 'read',
		description: 'List all admin role group targets.',
	},
	'roleBTargetAdmin.unassignAppInstanceTargetFromAdminRoleForUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign an admin role app instance target.',
	},
	'roleBTargetAdmin.unassignAppTargetFromAppAdminRoleForUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign an admin role app target.',
	},
	'roleBTargetAdmin.unassignGroupTargetFromUserAdminRole': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign an admin role group target.',
	},
	'roleBTargetBGroup.assignAppInstanceTargetToAppAdminRoleForGroup': {
		riskLevel: 'destructive',
		description: 'Assign a group role app instance target.',
	},
	'roleBTargetBGroup.assignAppTargetToAdminRoleForGroup': {
		riskLevel: 'destructive',
		description: 'Assign a group role app target.',
	},
	'roleBTargetBGroup.assignGroupTargetToGroupAdminRole': {
		riskLevel: 'destructive',
		description: 'Assign a group role group target.',
	},
	'roleBTargetBGroup.listApplicationTargetsForApplicationAdministratorRoleForGroup':
		{
			riskLevel: 'read',
			description: 'List all group role app targets.',
		},
	'roleBTargetBGroup.listGroupTargetsForGroupRole': {
		riskLevel: 'read',
		description: 'List all group role group targets.',
	},
	'roleBTargetBGroup.unassignAppInstanceTargetToAppAdminRoleForGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a group role app instance target.',
	},
	'roleBTargetBGroup.unassignAppTargetToAdminRoleForGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a group role app target.',
	},
	'roleBTargetBGroup.unassignGroupTargetFromGroupAdminRole': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a group role group target.',
	},
	'roleBTargetClient.assignAppTargetInstanceRoleForClient': {
		riskLevel: 'destructive',
		description: 'Assign a client role app instance target.',
	},
	'roleBTargetClient.assignAppTargetRoleToClient': {
		riskLevel: 'destructive',
		description: 'Assign a client role app target.',
	},
	'roleBTargetClient.assignGroupTargetRoleForClient': {
		riskLevel: 'destructive',
		description: 'Assign a client role group target.',
	},
	'roleBTargetClient.listAppTargetRoleToClient': {
		riskLevel: 'read',
		description: 'List all client role app targets.',
	},
	'roleBTargetClient.listGroupTargetRoleForClient': {
		riskLevel: 'read',
		description: 'List all client role group targets.',
	},
	'roleBTargetClient.removeAppTargetInstanceRoleForClient': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a client role app instance target.',
	},
	'roleBTargetClient.removeAppTargetRoleFromClient': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a client role app target.',
	},
	'roleBTargetClient.removeGroupTargetRoleFromClient': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a client role group target.',
	},
	'roleCResourceSet.create': {
		riskLevel: 'write',
		description: 'Create a resource set.',
	},
	'roleCResourceSet.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a resource set.',
	},
	'roleCResourceSet.get': {
		riskLevel: 'read',
		description: 'Retrieve a resource set.',
	},
	'roleCResourceSet.list': {
		riskLevel: 'read',
		description: 'List all resource sets.',
	},
	'roleCResourceSet.replace': {
		riskLevel: 'write',
		description: 'Replace a resource set.',
	},
	'roleCResourceSetResource.addResourceSetResource': {
		riskLevel: 'write',
		description: 'Add a resource set resource with conditions.',
	},
	'roleCResourceSetResource.addResourceSetResources': {
		riskLevel: 'write',
		description: 'Add more resources to a resource set.',
	},
	'roleCResourceSetResource.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a resource set resource.',
	},
	'roleCResourceSetResource.get': {
		riskLevel: 'read',
		description: 'Retrieve a resource set resource.',
	},
	'roleCResourceSetResource.list': {
		riskLevel: 'read',
		description: 'List all resource set resources.',
	},
	'roleCResourceSetResource.replace': {
		riskLevel: 'write',
		description: 'Replace the resource set resource conditions.',
	},
	'roleDResourceSetBinding.create': {
		riskLevel: 'destructive',
		description: 'Create a role resource set binding.',
	},
	'roleDResourceSetBinding.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a role resource set binding.',
	},
	'roleDResourceSetBinding.get': {
		riskLevel: 'read',
		description: 'Retrieve a role resource set binding.',
	},
	'roleDResourceSetBinding.list': {
		riskLevel: 'read',
		description: 'List all role resource set bindings.',
	},
	'roleDResourceSetBindingMember.add': {
		riskLevel: 'destructive',
		description: 'Add more role resource set binding members.',
	},
	'roleDResourceSetBindingMember.get': {
		riskLevel: 'read',
		description: 'Retrieve a role resource set binding member.',
	},
	'roleDResourceSetBindingMember.list': {
		riskLevel: 'read',
		description: 'List all role resource set binding members.',
	},
	'roleDResourceSetBindingMember.unassign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a role resource set binding member.',
	},
	'roleECustom.create': {
		riskLevel: 'destructive',
		description: 'Create a custom role.',
	},
	'roleECustom.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom role.',
	},
	'roleECustom.get': {
		riskLevel: 'read',
		description: 'Retrieve a role (GET /api/v1/iam/roles/{roleIdOrLabel}).',
	},
	'roleECustom.list': {
		riskLevel: 'read',
		description: 'List all custom roles.',
	},
	'roleECustom.replace': {
		riskLevel: 'destructive',
		description: 'Replace a custom role.',
	},
	'roleECustomPermission.create': {
		riskLevel: 'destructive',
		description: 'Create a custom role permission.',
	},
	'roleECustomPermission.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom role permission.',
	},
	'roleECustomPermission.get': {
		riskLevel: 'read',
		description: 'Retrieve a custom role permission.',
	},
	'roleECustomPermission.list': {
		riskLevel: 'read',
		description: 'List all custom role permissions.',
	},
	'roleECustomPermission.replace': {
		riskLevel: 'destructive',
		description: 'Replace a custom role permission.',
	},
	'sSFReceiver.activate': {
		riskLevel: 'write',
		description: 'Activate a security events provider.',
	},
	'sSFReceiver.create': {
		riskLevel: 'write',
		description: 'Create a security events provider.',
	},
	'sSFReceiver.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a security events provider.',
	},
	'sSFReceiver.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a security events provider.',
	},
	'sSFReceiver.get': {
		riskLevel: 'read',
		description: 'Retrieve the security events provider.',
	},
	'sSFReceiver.list': {
		riskLevel: 'read',
		description: 'List all security events providers.',
	},
	'sSFReceiver.replace': {
		riskLevel: 'write',
		description: 'Replace a security events provider.',
	},
	'sSFSecurityEventToken.publish': {
		riskLevel: 'destructive',
		description: 'Publish a security event token.',
	},
	'sSFTransmitter.create': {
		riskLevel: 'write',
		description: 'Create an SSF stream.',
	},
	'sSFTransmitter.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an SSF stream.',
	},
	'sSFTransmitter.getSsfStreamStatus': {
		riskLevel: 'read',
		description: 'Retrieve the SSF stream status.',
	},
	'sSFTransmitter.getSsfStreams': {
		riskLevel: 'read',
		description: 'Retrieve the SSF stream configuration(s).',
	},
	'sSFTransmitter.getWellknownSsfMetadata': {
		riskLevel: 'read',
		description: 'Retrieve the SSF transmitter metadata.',
	},
	'sSFTransmitter.replace': {
		riskLevel: 'write',
		description: 'Replace an SSF stream.',
	},
	'sSFTransmitter.update': {
		riskLevel: 'write',
		description: 'Update an SSF stream.',
	},
	'sSFTransmitter.verify': {
		riskLevel: 'write',
		description: 'Verify an SSF stream.',
	},
	'schema.getApplicationUserSchema': {
		riskLevel: 'read',
		description: 'Retrieve the default app user schema for an app.',
	},
	'schema.getGroupSchema': {
		riskLevel: 'read',
		description: 'Retrieve the default group schema.',
	},
	'schema.getLogStreamSchema': {
		riskLevel: 'read',
		description: 'Retrieve the log stream schema for the schema type.',
	},
	'schema.getUserSchema': {
		riskLevel: 'read',
		description: 'Retrieve a user schema.',
	},
	'schema.list': {
		riskLevel: 'read',
		description: 'List the log stream schemas.',
	},
	'schema.updateApplicationUserProfile': {
		riskLevel: 'write',
		description: 'Update the app user profile schema for an app.',
	},
	'schema.updateGroupSchema': {
		riskLevel: 'write',
		description: 'Update the group profile schema.',
	},
	'schema.updateUserProfile': {
		riskLevel: 'write',
		description: 'Update a user schema.',
	},
	'serviceAccount.create': {
		riskLevel: 'write',
		description: 'Create an app service account.',
	},
	'serviceAccount.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an app service account.',
	},
	'serviceAccount.get': {
		riskLevel: 'read',
		description: 'Retrieve an app service account.',
	},
	'serviceAccount.list': {
		riskLevel: 'read',
		description: 'List all app service accounts.',
	},
	'serviceAccount.update': {
		riskLevel: 'write',
		description: 'Update an existing app service account.',
	},
	'session.get': {
		riskLevel: 'read',
		description: 'Retrieve a session (GET /api/v1/sessions/{sessionId}).',
	},
	'session.refresh': {
		riskLevel: 'destructive',
		description:
			'Refresh a session (POST /api/v1/sessions/{sessionId}/lifecycle/refresh).',
	},
	'session.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke a session (DELETE /api/v1/sessions/{sessionId}).',
	},
	'subscription.getSubscriptionsNotificationTypeRole': {
		riskLevel: 'read',
		description: 'Retrieve a subscription for a role.',
	},
	'subscription.getSubscriptionsNotificationTypeUser': {
		riskLevel: 'read',
		description: 'Retrieve a subscription for a user.',
	},
	'subscription.listSubscriptionsRole': {
		riskLevel: 'read',
		description: 'List all subscriptions for a role.',
	},
	'subscription.listSubscriptionsUser': {
		riskLevel: 'read',
		description: 'List all subscriptions for a user.',
	},
	'subscription.subscribeByNotificationTypeRole': {
		riskLevel: 'destructive',
		description: 'Subscribe a role to a specific notification type.',
	},
	'subscription.subscribeByNotificationTypeUser': {
		riskLevel: 'write',
		description: 'Subscribe a user to a specific notification type.',
	},
	'subscription.unsubscribeByNotificationTypeRole': {
		riskLevel: 'destructive',
		description: 'Unsubscribe a role from a specific notification type.',
	},
	'subscription.unsubscribeByNotificationTypeUser': {
		riskLevel: 'write',
		description: 'Unsubscribe a user from a specific notification type.',
	},
	'systemLog.list': {
		riskLevel: 'read',
		description: 'List all System Log events.',
	},
	'template.create': {
		riskLevel: 'write',
		description: 'Create an SMS template.',
	},
	'template.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an SMS template.',
	},
	'template.get': {
		riskLevel: 'read',
		description: 'Retrieve an SMS template.',
	},
	'template.list': {
		riskLevel: 'read',
		description: 'List all SMS templates.',
	},
	'template.replace': {
		riskLevel: 'write',
		description: 'Replace an SMS template.',
	},
	'template.update': {
		riskLevel: 'write',
		description: 'Update an SMS template.',
	},
	'themes.deleteBrandThemeBackgroundImage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the background image.',
	},
	'themes.deleteBrandThemeFavicon': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the favicon (DELETE /api/v1/brands/{brandId}/themes/{themeId}/favicon).',
	},
	'themes.deleteBrandThemeLogo': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the logo (DELETE /api/v1/brands/{brandId}/themes/{themeId}/logo).',
	},
	'themes.get': {
		riskLevel: 'read',
		description:
			'Retrieve a theme (GET /api/v1/brands/{brandId}/themes/{themeId}).',
	},
	'themes.list': {
		riskLevel: 'read',
		description: 'List all themes (GET /api/v1/brands/{brandId}/themes).',
	},
	'themes.replace': {
		riskLevel: 'destructive',
		description:
			'Replace a theme (PUT /api/v1/brands/{brandId}/themes/{themeId}).',
	},
	'themes.uploadBrandThemeBackgroundImage': {
		riskLevel: 'write',
		description: 'Upload the background image.',
	},
	'themes.uploadBrandThemeFavicon': {
		riskLevel: 'write',
		description:
			'Upload the favicon (POST /api/v1/brands/{brandId}/themes/{themeId}/favicon).',
	},
	'themes.uploadBrandThemeLogo': {
		riskLevel: 'write',
		description:
			'Upload the logo (POST /api/v1/brands/{brandId}/themes/{themeId}/logo).',
	},
	'threatInsight.get': {
		riskLevel: 'read',
		description: 'Retrieve the ThreatInsight configuration.',
	},
	'threatInsight.update': {
		riskLevel: 'write',
		description: 'Update the ThreatInsight configuration.',
	},
	'trustedOrigin.activate': {
		riskLevel: 'destructive',
		description: 'Activate a trusted origin.',
	},
	'trustedOrigin.create': {
		riskLevel: 'destructive',
		description: 'Create a trusted origin.',
	},
	'trustedOrigin.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a trusted origin.',
	},
	'trustedOrigin.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a trusted origin.',
	},
	'trustedOrigin.get': {
		riskLevel: 'read',
		description: 'Retrieve a trusted origin.',
	},
	'trustedOrigin.list': {
		riskLevel: 'read',
		description: 'List all trusted origins.',
	},
	'trustedOrigin.replace': {
		riskLevel: 'destructive',
		description: 'Replace a trusted origin.',
	},
	'uISchema.create': {
		riskLevel: 'write',
		description: 'Create a UI schema (POST /api/v1/meta/uischemas).',
	},
	'uISchema.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a UI schema (DELETE /api/v1/meta/uischemas/{id}).',
	},
	'uISchema.get': {
		riskLevel: 'read',
		description: 'Retrieve a UI schema.',
	},
	'uISchema.list': {
		riskLevel: 'read',
		description: 'List all UI schemas (GET /api/v1/meta/uischemas).',
	},
	'uISchema.replace': {
		riskLevel: 'write',
		description: 'Replace a UI schema (PUT /api/v1/meta/uischemas/{id}).',
	},
	'userAuthenticatorEnrollments.createAuthenticatorEnrollment': {
		riskLevel: 'write',
		description: 'Create an auto-activated Phone authenticator enrollment.',
	},
	'userAuthenticatorEnrollments.createTacAuthenticatorEnrollment': {
		riskLevel: 'write',
		description: 'Create an auto-activated TAC authenticator enrollment.',
	},
	'userAuthenticatorEnrollments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an authenticator enrollment.',
	},
	'userAuthenticatorEnrollments.get': {
		riskLevel: 'read',
		description: 'Retrieve an authenticator enrollment.',
	},
	'userAuthenticatorEnrollments.list': {
		riskLevel: 'read',
		description: 'List all authenticator enrollments.',
	},
	'userClassification.get': {
		riskLevel: 'read',
		description: "Retrieve a user's classification.",
	},
	'userClassification.replace': {
		riskLevel: 'write',
		description: "Replace the user's classification.",
	},
	'userCred.changePassword': {
		riskLevel: 'destructive',
		description:
			'Update password (POST /api/v1/users/{userId}/credentials/change_password).',
	},
	'userCred.changeRecoveryQuestion': {
		riskLevel: 'write',
		description: 'Update recovery question.',
	},
	'userCred.expirePassword': {
		riskLevel: 'destructive',
		description:
			'Expire the password (POST /api/v1/users/{id}/lifecycle/expire_password).',
	},
	'userCred.expirePasswordWithTempPassword': {
		riskLevel: 'destructive',
		description: 'Expire the password with a temporary password.',
	},
	'userCred.forgotPassword': {
		riskLevel: 'destructive',
		description: 'Start forgot password flow.',
	},
	'userCred.forgotPasswordSetNewPassword': {
		riskLevel: 'destructive',
		description: 'Reset password with recovery question.',
	},
	'userCred.reset': {
		riskLevel: 'destructive',
		description:
			'Reset a password (POST /api/v1/users/{id}/lifecycle/reset_password).',
	},
	'userFactor.activate': {
		riskLevel: 'destructive',
		description:
			'Activate a factor (POST /api/v1/users/{userId}/factors/{factorId}/lifecycle/activate).',
	},
	'userFactor.enroll': {
		riskLevel: 'destructive',
		description: 'Enroll a factor (POST /api/v1/users/{userId}/factors).',
	},
	'userFactor.getFactor': {
		riskLevel: 'read',
		description:
			'Retrieve a factor (GET /api/v1/users/{userId}/factors/{factorId}).',
	},
	'userFactor.getFactorTransactionStatus': {
		riskLevel: 'read',
		description: 'Retrieve a factor transaction status.',
	},
	'userFactor.getYubikeyOtpTokenById': {
		riskLevel: 'read',
		description: 'Retrieve a YubiKey OTP token.',
	},
	'userFactor.listFactors': {
		riskLevel: 'read',
		description: 'List all enrolled factors.',
	},
	'userFactor.listSupportedFactors': {
		riskLevel: 'read',
		description: 'List all supported factors.',
	},
	'userFactor.listSupportedSecurityQuestions': {
		riskLevel: 'read',
		description: 'List all supported security questions.',
	},
	'userFactor.listYubikeyOtpTokens': {
		riskLevel: 'read',
		description: 'List all YubiKey OTP tokens.',
	},
	'userFactor.resend': {
		riskLevel: 'destructive',
		description: 'Resend a factor enrollment.',
	},
	'userFactor.unenroll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Unenroll a factor (DELETE /api/v1/users/{userId}/factors/{factorId}).',
	},
	'userFactor.upload': {
		riskLevel: 'destructive',
		description: 'Upload a YubiKey OTP seed.',
	},
	'userFactor.verify': {
		riskLevel: 'destructive',
		description:
			'Verify a factor (POST /api/v1/users/{userId}/factors/{factorId}/verify).',
	},
	'userGrant.deleteAllGrantsForUserAndClient': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke all grants for a client.',
	},
	'userGrant.deleteAllUserGrants': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke all user grants.',
	},
	'userGrant.get': {
		riskLevel: 'read',
		description: 'Retrieve a user grant.',
	},
	'userGrant.listGrantsForUserAndClient': {
		riskLevel: 'read',
		description: 'List all grants for a client.',
	},
	'userGrant.listUserGrants': {
		riskLevel: 'read',
		description: 'List all user grants.',
	},
	'userGrant.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke a user grant (DELETE /api/v1/users/{userId}/grants/{grantId}).',
	},
	'userLifecycle.activate': {
		riskLevel: 'write',
		description:
			'Activate a user (POST /api/v1/users/{id}/lifecycle/activate).',
	},
	'userLifecycle.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate a user (POST /api/v1/users/{id}/lifecycle/deactivate).',
	},
	'userLifecycle.reactivate': {
		riskLevel: 'destructive',
		description:
			'Reactivate a user (POST /api/v1/users/{id}/lifecycle/reactivate).',
	},
	'userLifecycle.reset': {
		riskLevel: 'destructive',
		description:
			'Reset the factors (POST /api/v1/users/{id}/lifecycle/reset_factors).',
	},
	'userLifecycle.suspend': {
		riskLevel: 'destructive',
		description: 'Suspend a user (POST /api/v1/users/{id}/lifecycle/suspend).',
	},
	'userLifecycle.unlock': {
		riskLevel: 'destructive',
		description: 'Unlock a user (POST /api/v1/users/{id}/lifecycle/unlock).',
	},
	'userLifecycle.unsuspend': {
		riskLevel: 'destructive',
		description:
			'Unsuspend a user (POST /api/v1/users/{id}/lifecycle/unsuspend).',
	},
	'userLinkedObject.assign': {
		riskLevel: 'write',
		description: 'Assign a linked object value for primary.',
	},
	'userLinkedObject.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a linked object value.',
	},
	'userLinkedObject.list': {
		riskLevel: 'read',
		description:
			'List the primary or all of the associated linked object values.',
	},
	'userOAuth.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke all refresh tokens for a client.',
	},
	'userOAuth.get': {
		riskLevel: 'read',
		description: 'Retrieve a refresh token for a client.',
	},
	'userOAuth.list': {
		riskLevel: 'read',
		description: 'List all refresh tokens for a client.',
	},
	'userOAuth.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke a token for a client.',
	},
	'userResources.listAppLinks': {
		riskLevel: 'read',
		description: 'List all assigned app links.',
	},
	'userResources.listUserClients': {
		riskLevel: 'read',
		description: 'List all clients (GET /api/v1/users/{userId}/clients).',
	},
	'userResources.listUserDevices': {
		riskLevel: 'read',
		description: 'List all devices for an enrolled user.',
	},
	'userResources.listUserGroups': {
		riskLevel: 'read',
		description: 'List all groups (GET /api/v1/users/{id}/groups).',
	},
	'userRisk.get': {
		riskLevel: 'read',
		description: "Retrieve the user's risk.",
	},
	'userRisk.upsert': {
		riskLevel: 'write',
		description: "Upsert the user's risk.",
	},
	'userSessions.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke all user sessions.',
	},
	'userType.create': {
		riskLevel: 'write',
		description: 'Create a user type (POST /api/v1/meta/types/user).',
	},
	'userType.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a user type (DELETE /api/v1/meta/types/user/{typeId}).',
	},
	'userType.get': {
		riskLevel: 'read',
		description: 'Retrieve a user type.',
	},
	'userType.list': {
		riskLevel: 'read',
		description: 'List all user types (GET /api/v1/meta/types/user).',
	},
	'userType.replace': {
		riskLevel: 'write',
		description: 'Replace a user type (PUT /api/v1/meta/types/user/{typeId}).',
	},
	'userType.update': {
		riskLevel: 'write',
		description: 'Update a user type (POST /api/v1/meta/types/user/{typeId}).',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Create a user (POST /api/v1/users).',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a user (DELETE /api/v1/users/{id}).',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieve a user (GET /api/v1/users/{id}).',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List all users (GET /api/v1/users).',
	},
	'users.listUserBlocks': {
		riskLevel: 'read',
		description: 'List all user blocks.',
	},
	'users.replace': {
		riskLevel: 'write',
		description: 'Replace a user (PUT /api/v1/users/{id}).',
	},
	'users.update': {
		riskLevel: 'write',
		description: 'Update a user (POST /api/v1/users/{id}).',
	},
	'webAuthnPreregistration.activate': {
		riskLevel: 'destructive',
		description: 'Activate a preregistered WebAuthn factor.',
	},
	'webAuthnPreregistration.assign': {
		riskLevel: 'destructive',
		description:
			'Assign the fulfillment error status to a WebAuthn preregistration factor.',
	},
	'webAuthnPreregistration.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a WebAuthn preregistration factor.',
	},
	'webAuthnPreregistration.enroll': {
		riskLevel: 'destructive',
		description: 'Enroll a preregistered WebAuthn factor.',
	},
	'webAuthnPreregistration.generate': {
		riskLevel: 'write',
		description: 'Generate a fulfillment request.',
	},
	'webAuthnPreregistration.list': {
		riskLevel: 'read',
		description: 'List all WebAuthn preregistration factors.',
	},
	'webAuthnPreregistration.send': {
		riskLevel: 'destructive',
		description:
			'Send a PIN to user (POST /webauthn-registration/api/v1/send-pin).',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof oktaEndpointsNested>;
