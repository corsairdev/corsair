// Generated from Okta's OpenAPI spec (https://github.com/okta/okta-management-openapi-spec/blob/ec20a8e9f2f204912d9b0f03a866ea5d181e69d5/dist/2026.44.0/management-oneOfInheritance.yaml,
// fetched 2026-12-08); okta-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type OktaJsonValue =
	| null
	| boolean
	| number
	| string
	| OktaJsonValue[]
	| { [key: string]: OktaJsonValue | undefined };

export const OKTA_OPERATION_IDS = [
	'agentPools.activate',
	'agentPools.create',
	'agentPools.deactivate',
	'agentPools.delete',
	'agentPools.getAgentPoolsUpdateInstance',
	'agentPools.getAgentPoolsUpdateSettings',
	'agentPools.listAgentPools',
	'agentPools.listAgentPoolsUpdates',
	'agentPools.pause',
	'agentPools.resume',
	'agentPools.retry',
	'agentPools.stop',
	'agentPools.updateAgentPoolsUpdate',
	'agentPools.updateAgentPoolsUpdateSettings',
	'apiServiceIntegrations.activate',
	'apiServiceIntegrations.createApiServiceIntegrationInstance',
	'apiServiceIntegrations.createApiServiceIntegrationInstanceSecret',
	'apiServiceIntegrations.deactivate',
	'apiServiceIntegrations.deleteApiServiceIntegrationInstance',
	'apiServiceIntegrations.deleteApiServiceIntegrationInstanceSecret',
	'apiServiceIntegrations.get',
	'apiServiceIntegrations.listApiServiceIntegrationInstanceSecrets',
	'apiServiceIntegrations.listApiServiceIntegrationInstances',
	'apiTokens.get',
	'apiTokens.list',
	'apiTokens.revokeApiToken',
	'apiTokens.revokeCurrentApiToken',
	'apiTokens.upsert',
	'applicationConnections.activate',
	'applicationConnections.deactivate',
	'applicationConnections.getDefaultProvisioningConnectionForApplication',
	'applicationConnections.getUserProvisioningConnectionJWKS',
	'applicationConnections.update',
	'applicationConnections.verify',
	'applicationFeatures.get',
	'applicationFeatures.list',
	'applicationFeatures.update',
	'applicationGrants.get',
	'applicationGrants.grant',
	'applicationGrants.list',
	'applicationGrants.revoke',
	'applicationGroups.assign',
	'applicationGroups.get',
	'applicationGroups.list',
	'applicationGroups.unassign',
	'applicationGroups.update',
	'applicationInterclientTrustMappings.create',
	'applicationInterclientTrustMappings.delete',
	'applicationInterclientTrustMappings.listInterclientAllowedApplications',
	'applicationInterclientTrustMappings.listInterclientTargetApplications',
	'applicationLogos.upload',
	'applicationPolicies.assign',
	'applicationSSO.preview',
	'applicationSSOCredentialKey.clone',
	'applicationSSOCredentialKey.generateApplicationKey',
	'applicationSSOCredentialKey.generateCsrForApplication',
	'applicationSSOCredentialKey.getApplicationKey',
	'applicationSSOCredentialKey.getCsrForApplication',
	'applicationSSOCredentialKey.listApplicationKeys',
	'applicationSSOCredentialKey.listCsrsForApplication',
	'applicationSSOCredentialKey.publish',
	'applicationSSOCredentialKey.revoke',
	'applicationSSOFederatedClaims.create',
	'applicationSSOFederatedClaims.delete',
	'applicationSSOFederatedClaims.get',
	'applicationSSOFederatedClaims.list',
	'applicationSSOFederatedClaims.replace',
	'applicationSSOPublicKeys.activateOAuth2ClientJsonWebKey',
	'applicationSSOPublicKeys.activateOAuth2ClientSecret',
	'applicationSSOPublicKeys.add',
	'applicationSSOPublicKeys.create',
	'applicationSSOPublicKeys.deactivateOAuth2ClientJsonWebKey',
	'applicationSSOPublicKeys.deactivateOAuth2ClientSecret',
	'applicationSSOPublicKeys.delete',
	'applicationSSOPublicKeys.deletejwk',
	'applicationSSOPublicKeys.getJwk',
	'applicationSSOPublicKeys.getOAuth2ClientSecret',
	'applicationSSOPublicKeys.listJwk',
	'applicationSSOPublicKeys.listOAuth2ClientSecrets',
	'applicationTokens.deleteAll',
	'applicationTokens.get',
	'applicationTokens.list',
	'applicationTokens.revoke',
	'applicationUsers.assign',
	'applicationUsers.get',
	'applicationUsers.list',
	'applicationUsers.unassign',
	'applicationUsers.update',
	'applications.activate',
	'applications.create',
	'applications.deactivate',
	'applications.delete',
	'applications.get',
	'applications.list',
	'applications.replace',
	'associatedDomainCustomizations.getAllWellKnownURIs',
	'associatedDomainCustomizations.getAppleAppSiteAssociationWellKnownURI',
	'associatedDomainCustomizations.getAssetLinksWellKnownURI',
	'associatedDomainCustomizations.getBrandWellKnownURI',
	'associatedDomainCustomizations.getRootBrandWellKnownURI',
	'associatedDomainCustomizations.getWebAuthnWellKnownURI',
	'associatedDomainCustomizations.replace',
	'attackProtection.getAuthenticatorSettings',
	'attackProtection.getUserLockoutSettings',
	'attackProtection.replaceAuthenticatorSettings',
	'attackProtection.replaceUserLockoutSettings',
	'authenticator.activateAuthenticator',
	'authenticator.activateAuthenticatorMethod',
	'authenticator.createAuthenticator',
	'authenticator.createCustomAAGUID',
	'authenticator.deactivateAuthenticator',
	'authenticator.deactivateAuthenticatorMethod',
	'authenticator.delete',
	'authenticator.getAuthenticator',
	'authenticator.getAuthenticatorMethod',
	'authenticator.getCustomAAGUID',
	'authenticator.getWellKnownAppAuthenticatorConfiguration',
	'authenticator.listAllCustomAAGUIDs',
	'authenticator.listAuthenticatorMethods',
	'authenticator.listAuthenticators',
	'authenticator.replaceAuthenticator',
	'authenticator.replaceAuthenticatorMethod',
	'authenticator.replaceCustomAAGUID',
	'authenticator.update',
	'authenticator.verify',
	'authorizationServer.activate',
	'authorizationServer.create',
	'authorizationServer.deactivate',
	'authorizationServer.delete',
	'authorizationServer.get',
	'authorizationServer.list',
	'authorizationServer.replace',
	'authorizationServerAssoc.create',
	'authorizationServerAssoc.delete',
	'authorizationServerAssoc.list',
	'authorizationServerClaims.create',
	'authorizationServerClaims.delete',
	'authorizationServerClaims.get',
	'authorizationServerClaims.list',
	'authorizationServerClaims.replace',
	'authorizationServerClients.deleteAll',
	'authorizationServerClients.get',
	'authorizationServerClients.listOAuth2ClientsForAuthorizationServer',
	'authorizationServerClients.listRefreshTokensForAuthorizationServerAndClient',
	'authorizationServerClients.revoke',
	'authorizationServerKeys.get',
	'authorizationServerKeys.list',
	'authorizationServerKeys.rotate',
	'authorizationServerPolicies.activate',
	'authorizationServerPolicies.create',
	'authorizationServerPolicies.deactivate',
	'authorizationServerPolicies.delete',
	'authorizationServerPolicies.get',
	'authorizationServerPolicies.list',
	'authorizationServerPolicies.replace',
	'authorizationServerRules.activate',
	'authorizationServerRules.create',
	'authorizationServerRules.deactivate',
	'authorizationServerRules.delete',
	'authorizationServerRules.get',
	'authorizationServerRules.list',
	'authorizationServerRules.replace',
	'authorizationServerScopes.create',
	'authorizationServerScopes.delete',
	'authorizationServerScopes.get',
	'authorizationServerScopes.list',
	'authorizationServerScopes.replace',
	'behavior.activate',
	'behavior.create',
	'behavior.deactivate',
	'behavior.delete',
	'behavior.get',
	'behavior.list',
	'behavior.replace',
	'botProtection.get',
	'botProtection.update',
	'brands.create',
	'brands.delete',
	'brands.get',
	'brands.listBrandDomains',
	'brands.listBrands',
	'brands.replace',
	'captcha.create',
	'captcha.deleteCaptchaInstance',
	'captcha.deleteOrgCaptchaSettings',
	'captcha.getCaptchaInstance',
	'captcha.getOrgCaptchaSettings',
	'captcha.list',
	'captcha.replace',
	'captcha.replaces',
	'captcha.update',
	'customDomain.create',
	'customDomain.delete',
	'customDomain.get',
	'customDomain.list',
	'customDomain.replace',
	'customDomain.upsert',
	'customDomain.verify',
	'customPages.deleteCustomizedErrorPage',
	'customPages.deleteCustomizedSignInPage',
	'customPages.deletePreviewErrorPage',
	'customPages.deletePreviewSignInPage',
	'customPages.getCustomizedErrorPage',
	'customPages.getCustomizedSignInPage',
	'customPages.getDefaultErrorPage',
	'customPages.getDefaultSignInPage',
	'customPages.getErrorPage',
	'customPages.getPreviewErrorPage',
	'customPages.getPreviewSignInPage',
	'customPages.getSignInPage',
	'customPages.getSignOutPageSettings',
	'customPages.list',
	'customPages.replaceCustomizedErrorPage',
	'customPages.replaceCustomizedSignInPage',
	'customPages.replacePreviewErrorPage',
	'customPages.replacePreviewSignInPage',
	'customPages.replaceSignOutPageSettings',
	'customTelephonyProvider.activate',
	'customTelephonyProvider.create',
	'customTelephonyProvider.deactivate',
	'customTelephonyProvider.delete',
	'customTelephonyProvider.get',
	'customTelephonyProvider.list',
	'customTelephonyProvider.send',
	'customTelephonyProvider.set',
	'customTelephonyProvider.update',
	'customTemplates.create',
	'customTemplates.delete',
	'customTemplates.deleteAll',
	'customTemplates.getCustomizationPreview',
	'customTemplates.getEmailCustomization',
	'customTemplates.getEmailDefaultContent',
	'customTemplates.getEmailDefaultPreview',
	'customTemplates.getEmailSettings',
	'customTemplates.getEmailTemplate',
	'customTemplates.listEmailCustomizations',
	'customTemplates.listEmailTemplates',
	'customTemplates.replaceEmailCustomization',
	'customTemplates.replaceEmailSettings',
	'customTemplates.send',
	'device.activate',
	'device.deactivate',
	'device.delete',
	'device.getDevice',
	'device.getDeviceOSAccount',
	'device.listDeviceOSAccounts',
	'device.listDeviceUsers',
	'device.listDevices',
	'device.suspend',
	'device.unsuspend',
	'deviceAssurance.create',
	'deviceAssurance.delete',
	'deviceAssurance.get',
	'deviceAssurance.list',
	'deviceAssurance.replace',
	'deviceIntegrations.activate',
	'deviceIntegrations.deactivate',
	'deviceIntegrations.get',
	'deviceIntegrations.list',
	'devicePostureCheck.create',
	'devicePostureCheck.delete',
	'devicePostureCheck.get',
	'devicePostureCheck.listDefaultDevicePostureChecks',
	'devicePostureCheck.listDevicePostureChecks',
	'devicePostureCheck.replace',
	'directoriesIntegration.get',
	'directoriesIntegration.submit',
	'directoriesIntegration.update',
	'disasterRecovery.getDRStatus',
	'disasterRecovery.getDRStatusForDomain',
	'disasterRecovery.startOrgFailback',
	'disasterRecovery.startOrgFailover',
	'emailCustomization.bulk',
	'emailDomain.create',
	'emailDomain.delete',
	'emailDomain.get',
	'emailDomain.list',
	'emailDomain.replace',
	'emailDomain.verify',
	'emailServer.create',
	'emailServer.delete',
	'emailServer.get',
	'emailServer.list',
	'emailServer.test',
	'emailServer.update',
	'eventHooks.activate',
	'eventHooks.create',
	'eventHooks.deactivate',
	'eventHooks.delete',
	'eventHooks.get',
	'eventHooks.list',
	'eventHooks.replace',
	'eventHooks.verify',
	'feature.get',
	'feature.listFeatureDependencies',
	'feature.listFeatureDependents',
	'feature.listFeatures',
	'feature.update',
	'governanceBundle.create',
	'governanceBundle.delete',
	'governanceBundle.getGovernanceBundle',
	'governanceBundle.getOptInStatus',
	'governanceBundle.listBundleEntitlementValues',
	'governanceBundle.listBundleEntitlements',
	'governanceBundle.listGovernanceBundles',
	'governanceBundle.optIn',
	'governanceBundle.optOut',
	'governanceBundle.replace',
	'groupOwner.assign',
	'groupOwner.delete',
	'groupOwner.list',
	'groupPushMapping.create',
	'groupPushMapping.delete',
	'groupPushMapping.get',
	'groupPushMapping.list',
	'groupPushMapping.update',
	'groupRule.activate',
	'groupRule.create',
	'groupRule.deactivate',
	'groupRule.delete',
	'groupRule.get',
	'groupRule.list',
	'groupRule.replace',
	'groups.add',
	'groups.assign',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.listAssignedApplicationsForGroup',
	'groups.listGroupUsers',
	'groups.replace',
	'groups.unassign',
	'hookKey.create',
	'hookKey.delete',
	'hookKey.getHookKey',
	'hookKey.getPublicKey',
	'hookKey.list',
	'hookKey.replace',
	'identityProvider.activate',
	'identityProvider.create',
	'identityProvider.deactivate',
	'identityProvider.delete',
	'identityProvider.get',
	'identityProvider.list',
	'identityProvider.replace',
	'identityProviderKeys.create',
	'identityProviderKeys.delete',
	'identityProviderKeys.get',
	'identityProviderKeys.list',
	'identityProviderKeys.replace',
	'identityProviderSigningKeys.clone',
	'identityProviderSigningKeys.generateCsrForIdentityProvider',
	'identityProviderSigningKeys.generateIdentityProviderSigningKey',
	'identityProviderSigningKeys.getCsrForIdentityProvider',
	'identityProviderSigningKeys.getIdentityProviderSigningKey',
	'identityProviderSigningKeys.listActiveIdentityProviderSigningKey',
	'identityProviderSigningKeys.listCsrsForIdentityProvider',
	'identityProviderSigningKeys.listIdentityProviderSigningKeys',
	'identityProviderSigningKeys.publish',
	'identityProviderSigningKeys.revoke',
	'identityProviderUsers.get',
	'identityProviderUsers.link',
	'identityProviderUsers.listIdentityProviderApplicationUsers',
	'identityProviderUsers.listSocialAuthTokens',
	'identityProviderUsers.listUserIdentityProviders',
	'identityProviderUsers.unlink',
	'identitySource.createIdentitySourceGroups',
	'identitySource.createIdentitySourceGroupsMemberships',
	'identitySource.createIdentitySourceSession',
	'identitySource.createIdentitySourceUser',
	'identitySource.deleteIdentitySourceGroup',
	'identitySource.deleteIdentitySourceGroupMemberships',
	'identitySource.deleteIdentitySourceUser',
	'identitySource.getIdentitySourceGroup',
	'identitySource.getIdentitySourceGroupMemberships',
	'identitySource.getIdentitySourceSession',
	'identitySource.getIdentitySourceUser',
	'identitySource.replace',
	'identitySource.start',
	'identitySource.updateIdentitySourceGroups',
	'identitySource.updateIdentitySourceUsers',
	'identitySource.uploadIdentitySourceDataForDelete',
	'identitySource.uploadIdentitySourceDataForUpsert',
	'identitySource.uploadIdentitySourceGroupMembershipsForDelete',
	'identitySource.uploadIdentitySourceGroupMembershipsForUpsert',
	'identitySource.uploadIdentitySourceGroupsDataForDelete',
	'identitySource.uploadIdentitySourceGroupsForUpsert',
	'inlineHooks.activate',
	'inlineHooks.create',
	'inlineHooks.deactivate',
	'inlineHooks.delete',
	'inlineHooks.execute',
	'inlineHooks.get',
	'inlineHooks.list',
	'inlineHooks.replace',
	'inlineHooks.update',
	'linkedObject.create',
	'linkedObject.delete',
	'linkedObject.get',
	'linkedObject.list',
	'logStream.activate',
	'logStream.create',
	'logStream.deactivate',
	'logStream.delete',
	'logStream.get',
	'logStream.list',
	'logStream.replace',
	'networkZone.activate',
	'networkZone.create',
	'networkZone.deactivate',
	'networkZone.delete',
	'networkZone.get',
	'networkZone.list',
	'networkZone.replace',
	'oAuth2ResourceServerCredentialsKeys.activate',
	'oAuth2ResourceServerCredentialsKeys.add',
	'oAuth2ResourceServerCredentialsKeys.deactivate',
	'oAuth2ResourceServerCredentialsKeys.delete',
	'oAuth2ResourceServerCredentialsKeys.get',
	'oAuth2ResourceServerCredentialsKeys.list',
	'oktaApplicationSettings.get',
	'oktaApplicationSettings.replace',
	'oktaManagedUserAccount.create',
	'oktaManagedUserAccount.delete',
	'oktaManagedUserAccount.get',
	'oktaManagedUserAccount.list',
	'oktaManagedUserAccount.update',
	'orgCreator.create',
	'orgSettingAdmin.assign',
	'orgSettingAdmin.getAutoAssignAdminAppSetting',
	'orgSettingAdmin.getClientPrivilegesSetting',
	'orgSettingAdmin.getThirdPartyAdminSetting',
	'orgSettingAdmin.updateAutoAssignAdminAppSetting',
	'orgSettingAdmin.updateThirdPartyAdminSetting',
	'orgSettingCommunication.get',
	'orgSettingCommunication.optInUsersToOktaCommunicationEmails',
	'orgSettingCommunication.optOutUsersFromOktaCommunicationEmails',
	'orgSettingContact.get',
	'orgSettingContact.list',
	'orgSettingContact.replace',
	'orgSettingCustomization.get',
	'orgSettingCustomization.setOrgHideOktaUIFooter',
	'orgSettingCustomization.setOrgShowOktaUIFooter',
	'orgSettingGeneral.get',
	'orgSettingGeneral.replace',
	'orgSettingGeneral.update',
	'orgSettingMetadata.get',
	'orgSettingSupport.getAerialConsent',
	'orgSettingSupport.getOrgOktaSupportSettings',
	'orgSettingSupport.grant',
	'orgSettingSupport.list',
	'orgSettingSupport.revoke',
	'orgSettingSupport.update',
	'policies.activatePolicy',
	'policies.activatePolicyRule',
	'policies.clone',
	'policies.createPolicy',
	'policies.createPolicyRule',
	'policies.createPolicySimulation',
	'policies.deactivatePolicy',
	'policies.deactivatePolicyRule',
	'policies.deletePolicy',
	'policies.deletePolicyResourceMapping',
	'policies.deletePolicyRule',
	'policies.getPolicy',
	'policies.getPolicyMapping',
	'policies.getPolicyRule',
	'policies.listPolicies',
	'policies.listPolicyMappings',
	'policies.listPolicyRules',
	'policies.map',
	'policies.replacePolicy',
	'policies.replacePolicyRule',
	'principalRateLimit.create',
	'principalRateLimit.get',
	'principalRateLimit.list',
	'principalRateLimit.replace',
	'profileMapping.get',
	'profileMapping.list',
	'profileMapping.update',
	'pushProvider.create',
	'pushProvider.delete',
	'pushProvider.get',
	'pushProvider.list',
	'pushProvider.replace',
	'rateLimitSettings.getRateLimitSettingsAdminNotifications',
	'rateLimitSettings.getRateLimitSettingsPerClient',
	'rateLimitSettings.getRateLimitSettingsWarningThreshold',
	'rateLimitSettings.replaceRateLimitSettingsAdminNotifications',
	'rateLimitSettings.replaceRateLimitSettingsPerClient',
	'rateLimitSettings.replaceRateLimitSettingsWarningThreshold',
	'realm.create',
	'realm.delete',
	'realm.get',
	'realm.list',
	'realm.replace',
	'realmAssignment.activate',
	'realmAssignment.create',
	'realmAssignment.deactivate',
	'realmAssignment.delete',
	'realmAssignment.execute',
	'realmAssignment.get',
	'realmAssignment.listRealmAssignmentOperations',
	'realmAssignment.listRealmAssignments',
	'realmAssignment.replace',
	'roleAssignmentAUser.assign',
	'roleAssignmentAUser.getRoleAssignmentGovernanceGrant',
	'roleAssignmentAUser.getRoleAssignmentGovernanceGrantResources',
	'roleAssignmentAUser.getUserAssignedRole',
	'roleAssignmentAUser.getUserAssignedRoleGovernance',
	'roleAssignmentAUser.listAssignedRolesForUser',
	'roleAssignmentAUser.listUsersWithRoleAssignments',
	'roleAssignmentAUser.unassign',
	'roleAssignmentBGroup.assign',
	'roleAssignmentBGroup.get',
	'roleAssignmentBGroup.list',
	'roleAssignmentBGroup.unassign',
	'roleAssignmentClient.assign',
	'roleAssignmentClient.delete',
	'roleAssignmentClient.get',
	'roleAssignmentClient.list',
	'roleBTargetAdmin.assignAllAppsAsTargetToRoleForUser',
	'roleBTargetAdmin.assignAppInstanceTargetToAppAdminRoleForUser',
	'roleBTargetAdmin.assignAppTargetToAdminRoleForUser',
	'roleBTargetAdmin.assignGroupTargetToUserRole',
	'roleBTargetAdmin.get',
	'roleBTargetAdmin.listApplicationTargetsForApplicationAdministratorRoleForUser',
	'roleBTargetAdmin.listGroupTargetsForRole',
	'roleBTargetAdmin.unassignAppInstanceTargetFromAdminRoleForUser',
	'roleBTargetAdmin.unassignAppTargetFromAppAdminRoleForUser',
	'roleBTargetAdmin.unassignGroupTargetFromUserAdminRole',
	'roleBTargetBGroup.assignAppInstanceTargetToAppAdminRoleForGroup',
	'roleBTargetBGroup.assignAppTargetToAdminRoleForGroup',
	'roleBTargetBGroup.assignGroupTargetToGroupAdminRole',
	'roleBTargetBGroup.listApplicationTargetsForApplicationAdministratorRoleForGroup',
	'roleBTargetBGroup.listGroupTargetsForGroupRole',
	'roleBTargetBGroup.unassignAppInstanceTargetToAppAdminRoleForGroup',
	'roleBTargetBGroup.unassignAppTargetToAdminRoleForGroup',
	'roleBTargetBGroup.unassignGroupTargetFromGroupAdminRole',
	'roleBTargetClient.assignAppTargetInstanceRoleForClient',
	'roleBTargetClient.assignAppTargetRoleToClient',
	'roleBTargetClient.assignGroupTargetRoleForClient',
	'roleBTargetClient.listAppTargetRoleToClient',
	'roleBTargetClient.listGroupTargetRoleForClient',
	'roleBTargetClient.removeAppTargetInstanceRoleForClient',
	'roleBTargetClient.removeAppTargetRoleFromClient',
	'roleBTargetClient.removeGroupTargetRoleFromClient',
	'roleCResourceSet.create',
	'roleCResourceSet.delete',
	'roleCResourceSet.get',
	'roleCResourceSet.list',
	'roleCResourceSet.replace',
	'roleCResourceSetResource.addResourceSetResource',
	'roleCResourceSetResource.addResourceSetResources',
	'roleCResourceSetResource.delete',
	'roleCResourceSetResource.get',
	'roleCResourceSetResource.list',
	'roleCResourceSetResource.replace',
	'roleDResourceSetBinding.create',
	'roleDResourceSetBinding.delete',
	'roleDResourceSetBinding.get',
	'roleDResourceSetBinding.list',
	'roleDResourceSetBindingMember.add',
	'roleDResourceSetBindingMember.get',
	'roleDResourceSetBindingMember.list',
	'roleDResourceSetBindingMember.unassign',
	'roleECustom.create',
	'roleECustom.delete',
	'roleECustom.get',
	'roleECustom.list',
	'roleECustom.replace',
	'roleECustomPermission.create',
	'roleECustomPermission.delete',
	'roleECustomPermission.get',
	'roleECustomPermission.list',
	'roleECustomPermission.replace',
	'sSFReceiver.activate',
	'sSFReceiver.create',
	'sSFReceiver.deactivate',
	'sSFReceiver.delete',
	'sSFReceiver.get',
	'sSFReceiver.list',
	'sSFReceiver.replace',
	'sSFSecurityEventToken.publish',
	'sSFTransmitter.create',
	'sSFTransmitter.delete',
	'sSFTransmitter.getSsfStreamStatus',
	'sSFTransmitter.getSsfStreams',
	'sSFTransmitter.getWellknownSsfMetadata',
	'sSFTransmitter.replace',
	'sSFTransmitter.update',
	'sSFTransmitter.verify',
	'schema.getApplicationUserSchema',
	'schema.getGroupSchema',
	'schema.getLogStreamSchema',
	'schema.getUserSchema',
	'schema.list',
	'schema.updateApplicationUserProfile',
	'schema.updateGroupSchema',
	'schema.updateUserProfile',
	'serviceAccount.create',
	'serviceAccount.delete',
	'serviceAccount.get',
	'serviceAccount.list',
	'serviceAccount.update',
	'session.get',
	'session.refresh',
	'session.revoke',
	'subscription.getSubscriptionsNotificationTypeRole',
	'subscription.getSubscriptionsNotificationTypeUser',
	'subscription.listSubscriptionsRole',
	'subscription.listSubscriptionsUser',
	'subscription.subscribeByNotificationTypeRole',
	'subscription.subscribeByNotificationTypeUser',
	'subscription.unsubscribeByNotificationTypeRole',
	'subscription.unsubscribeByNotificationTypeUser',
	'systemLog.list',
	'template.create',
	'template.delete',
	'template.get',
	'template.list',
	'template.replace',
	'template.update',
	'themes.deleteBrandThemeBackgroundImage',
	'themes.deleteBrandThemeFavicon',
	'themes.deleteBrandThemeLogo',
	'themes.get',
	'themes.list',
	'themes.replace',
	'themes.uploadBrandThemeBackgroundImage',
	'themes.uploadBrandThemeFavicon',
	'themes.uploadBrandThemeLogo',
	'threatInsight.get',
	'threatInsight.update',
	'trustedOrigin.activate',
	'trustedOrigin.create',
	'trustedOrigin.deactivate',
	'trustedOrigin.delete',
	'trustedOrigin.get',
	'trustedOrigin.list',
	'trustedOrigin.replace',
	'uISchema.create',
	'uISchema.delete',
	'uISchema.get',
	'uISchema.list',
	'uISchema.replace',
	'userAuthenticatorEnrollments.createAuthenticatorEnrollment',
	'userAuthenticatorEnrollments.createTacAuthenticatorEnrollment',
	'userAuthenticatorEnrollments.delete',
	'userAuthenticatorEnrollments.get',
	'userAuthenticatorEnrollments.list',
	'userClassification.get',
	'userClassification.replace',
	'userCred.changePassword',
	'userCred.changeRecoveryQuestion',
	'userCred.expirePassword',
	'userCred.expirePasswordWithTempPassword',
	'userCred.forgotPassword',
	'userCred.forgotPasswordSetNewPassword',
	'userCred.reset',
	'userFactor.activate',
	'userFactor.enroll',
	'userFactor.getFactor',
	'userFactor.getFactorTransactionStatus',
	'userFactor.getYubikeyOtpTokenById',
	'userFactor.listFactors',
	'userFactor.listSupportedFactors',
	'userFactor.listSupportedSecurityQuestions',
	'userFactor.listYubikeyOtpTokens',
	'userFactor.resend',
	'userFactor.unenroll',
	'userFactor.upload',
	'userFactor.verify',
	'userGrant.deleteAllGrantsForUserAndClient',
	'userGrant.deleteAllUserGrants',
	'userGrant.get',
	'userGrant.listGrantsForUserAndClient',
	'userGrant.listUserGrants',
	'userGrant.revoke',
	'userLifecycle.activate',
	'userLifecycle.deactivate',
	'userLifecycle.reactivate',
	'userLifecycle.reset',
	'userLifecycle.suspend',
	'userLifecycle.unlock',
	'userLifecycle.unsuspend',
	'userLinkedObject.assign',
	'userLinkedObject.delete',
	'userLinkedObject.list',
	'userOAuth.deleteAll',
	'userOAuth.get',
	'userOAuth.list',
	'userOAuth.revoke',
	'userResources.listAppLinks',
	'userResources.listUserClients',
	'userResources.listUserDevices',
	'userResources.listUserGroups',
	'userRisk.get',
	'userRisk.upsert',
	'userSessions.deleteAll',
	'userType.create',
	'userType.delete',
	'userType.get',
	'userType.list',
	'userType.replace',
	'userType.update',
	'users.create',
	'users.delete',
	'users.get',
	'users.list',
	'users.listUserBlocks',
	'users.replace',
	'users.update',
	'webAuthnPreregistration.activate',
	'webAuthnPreregistration.assign',
	'webAuthnPreregistration.delete',
	'webAuthnPreregistration.enroll',
	'webAuthnPreregistration.generate',
	'webAuthnPreregistration.list',
	'webAuthnPreregistration.send',
] as const;

export type OktaOperationId = (typeof OKTA_OPERATION_IDS)[number];

/** Contains additional properties about custom AAGUID. */
export type OktaAAGUIDAuthenticatorCharacteristicsInput = {
	/** Indicates whether the authenticator meets Federal Information Processing Standards (FIPS) compliance requirements */
	fipsCompliant?: boolean;
	/** Indicates whether the authenticator stores the private key on a hardware component */
	hardwareProtected?: boolean;
	/** Indicates whether the custom AAGUID is built into the authenticator (`true`) or if it's a separate, external authenticator */
	platformAttached?: boolean;
};

export type OktaAAGUIDGroupObjectInput = {
	/** A list of YubiKey hardware FIDO2 AAGUIDs. The available [AAGUIDs](https://support.yubico.com/hc/en-us/articles/360016648959-YubiKey-Hardware-FIDO2-AAGUIDs) are provided by the FIDO Alliance Metadata Service. */
	aaguids?: Array<string>;
	/** A name to identify the group of YubiKey hardware FIDO2 AAGUIDs */
	name?: string;
};

export type OktaAPNSConfigurationInput = {
	/** (Optional) File name for Admin Console display */
	fileName?: string;
	/** 10-character Key ID obtained from the Apple developer account */
	keyId?: string;
	/** 10-character Team ID used to develop the iOS app */
	teamId?: string;
	/** APNs private authentication token signing key */
	tokenSigningKey?: string;
};

export type OktaAccessPolicyLinkInput = OktaHrefObjectInput & OktaJsonValue;

export type OktaAccessPolicyRuleActionsInput = OktaPolicyRuleActionsInput &
	Record<string, OktaJsonValue> & {
		appSignOn?: OktaAccessPolicyRuleApplicationSignOnInput;
	};

/** Specifies the results when a user attempts to sign in */
export type OktaAccessPolicyRuleApplicationSignOnInput = {
	access?: OktaAccessPolicyRuleApplicationSignOnAccessInput;
	keepMeSignedIn?: OktaKeepMeSignedInInput;
	verificationMethod?: OktaVerificationMethodInput;
};

export type OktaAccessPolicyRuleApplicationSignOnAccessInput = 'ALLOW' | 'DENY';

export type OktaAccessPolicyRuleConditionsInput = Record<
	string,
	OktaJsonValue
> & {
	device?: OktaDeviceAccessPolicyRuleConditionInput;
	elCondition?: OktaAccessPolicyRuleCustomConditionInput;
	network?: OktaPolicyNetworkConditionInput;
	people?: OktaPolicyPeopleConditionInput;
	platform?: OktaPlatformPolicyRuleConditionInput;
	riskScore?: OktaRiskScorePolicyRuleConditionInput;
	userType?: OktaUserTypeConditionInput;
};

/** Specifies [Okta Expression Language](https://developer.okta.com/docs/reference/okta-expression-language-in-identity-engine/) expressions */
export type OktaAccessPolicyRuleCustomConditionInput = {
	/** expression to match */
	condition: string;
};

/** The algorithm for encrypting access tokens issued by this authorization server. If this is requested, the response is signed, and then encrypted. The result is a nested JWT. The default, if omitted, is that no encryption is performed. */
export type OktaAccessTokenKeyEncryptionAlgorithmInput =
	| 'RSA-OAEP-256'
	| 'RSA-OAEP-384'
	| 'RSA-OAEP-512';

/** An array of ACS endpoints. You can configure a maximum of 100 endpoints. */
export type OktaAcsEndpointInput = {
	/** Index of the URL in the array of ACS endpoints */
	index: number;
	/** URL of the ACS */
	url: string;
};

/** Action to apply to a user */
export type OktaActionsInput = {
	assignUserToRealm?: OktaAssignUserToRealmInput;
};

/** Agent details */
export type OktaAgentInput = {
	/** Determines if an agent is hidden from the Admin Console */
	isHidden?: boolean;
	/** Determines if the agent is on the latest generally available version */
	isLatestGAedVersion?: boolean;
	/** Unix timestamp in milliseconds when the agent last connected to Okta */
	lastConnection?: number;
	/** Agent name */
	name?: string;
	operationalStatus?: OktaOperationalStatusInput;
	/** Pool ID */
	poolId?: string;
	type?: OktaAgentTypeInput;
	/** Status message of the agent */
	updateMessage?: string;
	updateStatus?: OktaAgentUpdateInstanceStatusInput;
	/** Agent version number */
	version?: string;
	_links?: OktaLinksSelfInput;
};

/** Agent types that are being monitored */
export type OktaAgentTypeInput =
	| 'AD'
	| 'IWA'
	| 'LDAP'
	| 'MFA'
	| 'OPP'
	| 'RUM'
	| 'Radius';

/** Status for one agent regarding the status to auto-update that agent */
export type OktaAgentUpdateInstanceStatusInput =
	| 'Cancelled'
	| 'Failed'
	| 'InProgress'
	| 'PendingCompletion'
	| 'Scheduled'
	| 'Success';

/** Overall state for the auto-update job from the admin perspective */
export type OktaAgentUpdateJobStatusInput =
	| 'Cancelled'
	| 'Failed'
	| 'InProgress'
	| 'Paused'
	| 'Scheduled'
	| 'Success';

/** Android Device Trust integration provider */
export type OktaAndroidDeviceTrustInput = {
	deviceIntegrityLevel?: OktaDeviceIntegrityInput;
	/** Indicates whether a device has a network proxy disabled */
	networkProxyDisabled?: boolean;
	playProtectVerdict?: OktaPlayProtectVerdictInput;
	/** Indicates whether the device needs to be on the latest major version available to the device **Note:** This option requires an `osVersion.dynamicVersionRequirement` value to be supplied with the `osVersion.dynamicVersionRequirement.type` as either `MINIMUM` or `EXACT`. */
	requireMajorVersionUpdate?: boolean;
	screenLockComplexity?: OktaScreenLockComplexityInput;
	/** Indicates whether Android Debug Bridge (adb) over USB is disabled */
	usbDebuggingDisabled?: boolean;
	/** Indicates whether a device is on a password-protected Wi-Fi network */
	wifiSecured?: boolean;
};

export type OktaAppAndInstanceConditionEvaluatorAppOrInstanceInput = {
	/** ID of the app */
	id?: string;
	/** Name of the app type */
	name?: string;
	type?: OktaAppAndInstanceTypeInput;
};

/** Specifies apps to include or exclude. If `include` is empty, then the condition is met for all apps. */
export type OktaAppAndInstancePolicyRuleConditionInput = {
	/** The list of apps or app instances to exclude */
	exclude?: Array<OktaAppAndInstanceConditionEvaluatorAppOrInstanceInput>;
	/** The list of apps or app instances to match on */
	include?: Array<OktaAppAndInstanceConditionEvaluatorAppOrInstanceInput>;
};

/** Type of app */
export type OktaAppAndInstanceTypeInput = 'APP' | 'APP_TYPE';

/** Additional app configuration for group push mappings. Currently only required for Active Directory. */
export type OktaAppConfigInput = {
	type?: OktaAppConfigTypeInput;
};

/** The type of the app configuration */
export type OktaAppConfigTypeInput = 'ACTIVE_DIRECTORY';

/** App instance properties */
export type OktaAppPropertiesInput = {
	[key: string]: {
		/** Name of the property */
		name?: string;
		/** Value of the property */
		value?: string;
	};
};

export type OktaAppResourceHrefObjectInput = {
	/** Link URI */
	href?: string;
	/** Link name */
	title?: string;
};

/** Specifies a user's credentials for the app. This parameter can be omitted for apps with [sign-on mode](/openapi/okta-management/management/application/getapplication#application/getapplication/t=response&c=200&path=&d=0/signonmode) (`signOnMode`) or [authentication… */
export type OktaAppUserCredentialsInput = {
	password?: OktaAppUserPasswordCredentialInput;
	/** The user's username in the app > **Note:** The [userNameTemplate](/openapi/okta-management/management/tags/application/other/createapplication#application/createapplication/t=response&c=200&path=&d=0/credentials/usernametemplate) in the application object defines the default username generated… */
	userName?: string;
};

/** The user's password. This is a write-only property. An empty `password` object is returned to indicate that a password value exists. */
export type OktaAppUserPasswordCredentialInput = {
	/** Password value */
	value?: string;
};

/** Specifies the default and custom profile properties for a user. Properties that are visible in the Admin Console for an app assignment can also be assigned through the API. Some properties are reference properties that are imported from the target app and can't be configured. See… */
export type OktaAppUserProfileInput = Record<string, OktaJsonValue>;

/** Status of an application user */
export type OktaAppUserStatusInput =
	| 'ACTIVE'
	| 'APPROVED'
	| 'DEPROVISIONED'
	| 'IMPLICIT'
	| 'IMPORTED'
	| 'INACTIVE'
	| 'MATCHED'
	| 'PENDING'
	| 'PROVISIONED'
	| 'REVOKED'
	| 'STAGED'
	| 'SUSPENDED'
	| 'UNASSIGNED';

/** The synchronization state for the application user. The application user's `syncState` depends on whether the `PROFILE_MASTERING` feature is enabled for the app. > **Note:** User provisioning currently must be configured through the Admin Console. */
export type OktaAppUserSyncStateInput =
	| 'DISABLED'
	| 'ERROR'
	| 'OUT_OF_SYNC'
	| 'SYNCHRONIZED'
	| 'SYNCING';

/** Information used to generate the secret JSON Web Token for the token requests to Apple IdP > **Note:** The `privateKey` property is required for a CREATE request. For an UPDATE request, it can be null and keeps the existing value if it's null. The `privateKey` property isn't returned for LIST… */
export type OktaAppleClientSigningInput = {
	/** The key ID that you obtained from Apple when you created the private key for the client */
	kid?: string;
	/** The PKCS \#8 encoded private key that you created for the client and downloaded from Apple */
	privateKey?: string;
	/** The Team ID associated with your Apple developer account */
	teamId?: string;
};

/** Specifies access settings for the app */
export type OktaApplicationAccessibilityInput = {
	/** Custom error page URL for the app */
	errorRedirectUrl?: string;
	/** Custom login page URL for the app > **Note:** The `loginRedirectUrl` property is deprecated in Identity Engine. This property is used with the custom app login feature. Orgs that actively use this feature can continue to do so. See [Okta-hosted sign-in (redirect… */
	loginRedirectUrl?: string;
	/** Represents whether the app can be self-assignable by users */
	selfService?: boolean;
};

/** Capabilities supported by the app */
export type OktaApplicationCapabilityInput =
	| 'PROVISIONING'
	| 'SSO'
	| 'UNIVERSAL_LOGOUT';

/** Credentials for the specified `signOnMode` */
export type OktaApplicationCredentialsInput = {
	signing?: OktaApplicationCredentialsSigningInput;
	userNameTemplate?: OktaApplicationCredentialsUsernameTemplateInput;
};

export type OktaApplicationCredentialsOAuthClientInput = {
	/** Requested key rotation mode */
	autoKeyRotation?: boolean;
	/** Unique identifier for the OAuth 2.0 client app > **Notes:** > * If you don't specify the `client_id`, this immutable property is populated with the [Application instance… */
	client_id?: string;
	/** OAuth 2.0 client secret string (used for confidential clients) > **Notes:** If a `client_secret` isn't provided on creation, and the `token_endpoint_auth_method` requires one, Okta generates a random `client_secret` for the client app. > The `client_secret` is only shown when an OAuth 2.0 client… */
	client_secret?: string;
	/** Requires Proof Key for Code Exchange (PKCE) for additional verification. If `token_endpoint_auth_method` is `none`, then `pkce_required` must be `true`. The default is `true` for browser and native app types. */
	pkce_required?: boolean;
	token_endpoint_auth_method?: OktaOAuthEndpointAuthenticationMethodInput;
};

/** Apps with `BASIC_AUTH`, `BROWSER_PLUGIN`, or `SECURE_PASSWORD_STORE` sign-on modes have credentials vaulted by Okta and can be configured with the following schemes. */
export type OktaApplicationCredentialsSchemeInput =
	| 'ADMIN_SETS_CREDENTIALS'
	| 'EDIT_PASSWORD_ONLY'
	| 'EDIT_USERNAME_AND_PASSWORD'
	| 'EXTERNAL_PASSWORD_SYNC'
	| 'SHARED_USERNAME_AND_PASSWORD';

/** App signing key properties > **Note:** Only apps with SAML_2_0, SAML_1_1, WS_FEDERATION, or OPENID_CONNECT `signOnMode` support the key rotation feature. */
export type OktaApplicationCredentialsSigningInput = {
	/** Key identifier used for signing assertions > **Note:** Currently, only the X.509 JWK format is supported for apps with SAML_2_0 `signOnMode`. */
	kid?: string;
	/** The mode of key rotation */
	rotationMode?: string;
	use?: OktaApplicationCredentialsSigningUseInput;
};

/** Specifies the intended use of the key */
export type OktaApplicationCredentialsSigningUseInput = 'sig';

/** The template used to generate the username when the app is assigned through a group or directly to a user */
export type OktaApplicationCredentialsUsernameTemplateInput = {
	/** Determines if the username is pushed to the app on updates for CUSTOM `type` */
	pushStatus?: 'PUSH' | 'DONT_PUSH' | 'NOT_CONFIGURED';
	/** Mapping expression used to generate usernames. The following are supported mapping expressions that are used with the `BUILT_IN` template type: | Name | Template Expression | | ------------------------------- | ---------------------------------------------- | | AD Employee ID |… */
	template?: string;
	/** Type of mapping expression. Empty string is allowed. */
	type?: 'NONE' | 'BUILT_IN' | 'CUSTOM';
	/** An optional suffix appended to usernames for `BUILT_IN` mapping expressions */
	userSuffix?: string;
};

/** <div class="x-lifecycle-container"><x-lifecycle class="oie"></x-lifecycle></div> Indicates which Express Configuration capabilities the app supports and has enabled */
export type OktaApplicationExpressConfigurationInput = {
	/** Capabilities currently enabled for the app */
	enabledCapabilities?: Array<OktaApplicationCapabilityInput>;
	/** Capabilities supported by the app */
	supportedCapabilities?: Array<OktaApplicationCapabilityInput>;
};

/** Key name of the feature | Feature name | Description | | --------- | ------------- | | USER_PROVISIONING | User profiles are pushed from Okta to the third-party app. Represents the **To App** provisioning feature setting in the Admin Console. | | INBOUND_PROVISIONING | User profiles are imported… */
export type OktaApplicationFeatureTypeInput =
	| 'USER_PROVISIONING'
	| 'INBOUND_PROVISIONING';

/** User-defined display name for app */
export type OktaApplicationLabelInput = string;

/** Licenses for the app */
export type OktaApplicationLicensingInput = {
	/** Number of licenses purchased for the app */
	seatCount?: number;
};

/** App instance status */
export type OktaApplicationLifecycleStatusInput =
	| 'ACTIVE'
	| 'DELETED'
	| 'INACTIVE';

/** Discoverable resources related to the app */
export type OktaApplicationLinksInput = {
	accessPolicy?: OktaAccessPolicyLinkInput;
	activate?: OktaHrefObjectActivateLinkInput;
	/** List of app link resources */
	appLinks?: Array<OktaHrefObjectInput>;
	deactivate?: OktaHrefObjectDeactivateLinkInput;
	groups?: OktaGroupsLinkInput;
	help?: OktaHelpLinkInput;
	/** List of app logo resources */
	logo?: Array<OktaHrefObjectInput>;
	metadata?: OktaMetadataLinkInput;
	self?: OktaHrefObjectSelfLinkInput;
	users?: OktaUsersLinkInput;
};

/** App settings */
export type OktaApplicationSettingsInput = {
	/** Identifies an additional identity store app, if your app supports it. The `identityStoreId` value must be a valid identity store app ID. This identity store app must be created in the same org as your app. */
	identityStoreId?: string;
	/** Controls whether Okta automatically assigns users to the app based on the user's role or group membership. */
	implicitAssignment?: boolean;
	/** Identifier of an inline hook. Inline hooks are outbound calls from Okta to your own custom code, triggered at specific points in Okta process flows. They allow you to integrate custom functionality into those flows. See [Inline hooks](/openapi/okta-management/management/tags/inlinehook/). */
	inlineHookId?: string;
	notes?: OktaApplicationSettingsNotesInput;
	notifications?: OktaApplicationSettingsNotificationsInput;
};

/** App notes visible to either the admin or end user */
export type OktaApplicationSettingsNotesInput = {
	/** An app message that's visible to admins */
	admin?: string;
	/** A message that's visible in the End-User Dashboard */
	enduser?: string;
};

/** Specifies notifications settings for the app */
export type OktaApplicationSettingsNotificationsInput = {
	vpn?: OktaApplicationSettingsNotificationsVpnInput;
};

/** Sends customizable messages with conditions to end users when a VPN connection is required */
export type OktaApplicationSettingsNotificationsVpnInput = {
	/** An optional URL to a help page to assist your end users in signing in to your company VPN */
	helpUrl?: string;
	/** A VPN requirement message that's displayed to users */
	message?: string;
	network: OktaApplicationSettingsNotificationsVpnNetworkInput;
};

/** Defines network zones for VPN notification */
export type OktaApplicationSettingsNotificationsVpnNetworkInput = {
	/** Specifies the VPN connection details required to access the app */
	connection?: 'DISABLED' | 'ANYWHERE' | 'ON_NETWORK' | 'OFF_NETWORK' | 'ZONE';
	/** Defines the IP addresses or network ranges that are excluded from the VPN requirement */
	exclude?: Array<string>;
	/** Defines the IP addresses or network ranges that are required to use the VPN */
	include?: Array<string>;
};

/** Authentication mode for the app | signOnMode | Description | | ---------- | ----------- | | AUTO_LOGIN | Secure Web Authentication (SWA) | | BASIC_AUTH | HTTP Basic Authentication with Okta Browser Plugin | | BOOKMARK | Just a bookmark (no-authentication) | | BROWSER_PLUGIN | Secure Web… */
export type OktaApplicationSignOnModeInput =
	| 'AUTO_LOGIN'
	| 'BASIC_AUTH'
	| 'BOOKMARK'
	| 'BROWSER_PLUGIN'
	| 'OPENID_CONNECT'
	| 'SAML_1_1'
	| 'SAML_2_0'
	| 'SECURE_PASSWORD_STORE'
	| 'WS_FEDERATION';

/** <div class="x-lifecycle-container"><x-lifecycle class="oie"></x-lifecycle></div> Universal Logout properties for the app. These properties are only returned and can't be updated. */
export type OktaApplicationUniversalLogoutInput = {
	/** Indicates whether the app uses a shared identity stack that may cause the user to sign out of other apps by the same company */
	identityStack?: 'SHARED' | 'NOT_SHARED';
	/** The protocol used for Universal Logout */
	protocol?: 'PROPRIETARY' | 'GLOBAL_TOKEN_REVOCATION';
	/** Universal Logout status for the app instance */
	status?: 'ENABLED' | 'DISABLED' | 'UNSUPPORTED';
	/** Indicates whether the app supports full or partial Universal Logout (UL). */
	supportType?: 'FULL' | 'PARTIAL';
};

/** Specifies visibility settings for the app */
export type OktaApplicationVisibilityInput = {
	/** Links or icons that appear on the End-User Dashboard if they're set to `true`. */
	appLinks?: { [key: string]: boolean };
	/** Automatically signs in to the app when user signs into Okta */
	autoLaunch?: boolean;
	/** Automatically sign in when user lands on the sign-in page */
	autoSubmitToolbar?: boolean;
	hide?: OktaApplicationVisibilityHideInput;
};

/** Hides the app for specific end-user apps */
export type OktaApplicationVisibilityHideInput = {
	/** Okta Mobile for iOS or Android (pre-dates Android) */
	iOS?: boolean;
	/** Okta End-User Dashboard on a web browser */
	web?: boolean;
};

/** Action that assigns a user to a realm */
export type OktaAssignUserToRealmInput = {
	/** ID of the realm */
	realmId?: string;
};

/** Contains the certificate and information about it */
export type OktaAttestationRootCertificatesRequestInput = Array<{
	/** X.509 certificate chain */
	x5c?: string;
}>;

export type OktaAuthServerLinksInput = OktaLinksSelfInput & {
	claims?: OktaJsonValue & OktaHrefObjectInput;
	deactivate?: OktaHrefObjectDeactivateLinkInput;
	/** Link to the authorization server metadata */
	metadata?: Array<OktaHrefObjectInput>;
	policies?: OktaJsonValue & OktaHrefObjectInput;
	rotateKey?: OktaJsonValue & OktaHrefObjectInput;
	scopes?: OktaJsonValue & OktaHrefObjectInput;
};

/** Specifies the authentication provider that validates the user's password credential. The user's current provider is managed by the **Delegated Authentication** settings for your org. The provider object is **read-only**. */
export type OktaAuthenticationProviderInput = {
	type?: OktaAuthenticationProviderTypeInput;
};

/** The type of authentication provider */
export type OktaAuthenticationProviderTypeInput =
	| 'ACTIVE_DIRECTORY'
	| 'FEDERATION'
	| 'IMPORT'
	| 'LDAP'
	| 'OKTA'
	| 'SOCIAL';

/** The type of authentication provider */
export type OktaAuthenticationProviderTypeWritableInput =
	| 'ACTIVE_DIRECTORY'
	| 'FEDERATION'
	| 'IMPORT'
	| 'LDAP'
	| 'OKTA'
	| 'SOCIAL';

/** Specifies the authentication provider that validates the user password credential. The user's current provider is managed by the **Delegated Authentication** settings in your org. See [Create user with authentication… */
export type OktaAuthenticationProviderWritableInput = {
	/** The name of the authentication provider */
	name?: string;
	type?: OktaAuthenticationProviderTypeWritableInput;
};

export type OktaAuthenticatorEnrollmentPolicyAuthenticatorSettingsInput = {
	/** Constraints for the authenticator */
	constraints?: {
		/** The list of Passkey (FIDO2 WebAuthn) authenticator groups allowed for enrollment. The authenticators in the group are based on FIDO Alliance Metadata Service that's identified by name or the Authenticator Attestation Global Unique Identifier… */
		aaguidGroups?: Array<string>;
	} | null;
	/** Enrollment requirements for the authenticator */
	enroll?: {
		self?: OktaAuthenticatorEnrollmentPolicyAuthenticatorStatusInput;
		/** <x-lifecycle class="oie"></x-lifecycle> Controls whether the email authenticator is automatically enrolled for users during sign-up, user account creation, or if the user's profile email address is changed or updated. * `true` or `null`: The email authenticator is auto-enrolled. This is the… */
		autoEnroll?: boolean | null;
		gracePeriod?: OktaEnrollmentPolicyAuthenticatorGracePeriodInput;
	};
	/** The authenticator ID for `custom_app`, `custom_otp` or `external_idp`. Use this property to select a specific `custom_app`, `custom_otp` or `external_idp` authenticator. */
	id?: string;
	key?: OktaAuthenticatorEnrollmentPolicyAuthenticatorTypeInput;
};

/** Requirements for the user-initiated enrollment */
export type OktaAuthenticatorEnrollmentPolicyAuthenticatorStatusInput =
	| 'NOT_ALLOWED'
	| 'OPTIONAL'
	| 'REQUIRED';

/** A label that identifies the authenticator */
export type OktaAuthenticatorEnrollmentPolicyAuthenticatorTypeInput =
	| 'custom_app'
	| 'custom_otp'
	| 'duo'
	| 'external_idp'
	| 'google_otp'
	| 'okta_email'
	| 'okta_password'
	| 'okta_verify'
	| 'onprem_mfa'
	| 'phone_number'
	| 'rsa_token'
	| 'security_question'
	| 'symantec_vip'
	| 'webauthn'
	| 'yubikey_token';

export type OktaAuthenticatorEnrollmentPolicyConditionsInput = Record<
	string,
	OktaJsonValue
> &
	OktaJsonValue & {
		/** Identifies users and groups that are used together */
		people?: {
			/** Specifies a set of groups whose users are to be included or excluded */
			groups?: {
				/** Groups to be included */
				include?: Array<string>;
			};
		};
	};

/** Specifies when or if the user is prompted to enroll an authenticator > **Note:** The `CHALLENGE` and `LOGIN` options have identical behaviors in Identity Engine. `LOGIN` is primarily used in authenticator enrollment policies created in Classic Engine orgs. */
export type OktaAuthenticatorEnrollmentPolicyRuleActionEnrollInput = {
	self?: 'CHALLENGE' | 'LOGIN' | 'NEVER' | 'NEVER_INCLUDING_RECOVERY';
};

export type OktaAuthenticatorEnrollmentPolicyRuleActionsInput =
	OktaPolicyRuleActionsInput &
		Record<string, OktaJsonValue> & {
			enroll?: OktaAuthenticatorEnrollmentPolicyRuleActionEnrollInput;
		};

/** Specifies conditions that must be met during policy evaluation to apply the rule. All policy conditions and conditions for at least one rule must be met to apply the settings specified in the policy and the associated rule. */
export type OktaAuthenticatorEnrollmentPolicyRuleConditionsInput = {
	app?: OktaAppAndInstancePolicyRuleConditionInput;
	network?: OktaPolicyNetworkConditionInput;
	/** Identifies users and groups that are used together */
	people?: {
		/** Specifies a set of users to be included or excluded */
		users?: {
			/** Users to be excluded */
			exclude?: Array<string>;
		};
	};
};

/** Specifies the policy level settings > **Note:** In Identity Engine, the Multifactor (MFA) Enrollment policy name has changed to authenticator enrollment policy. The policy type of `MFA_ENROLL` remains unchanged. However, the `settings` data is updated for authenticators. Policy `settings` are… */
export type OktaAuthenticatorEnrollmentPolicySettingsInput = {
	/** List of authenticator policy settings <x-lifecycle class="oie"></x-lifecycle> For orgs with the Authenticator enrollment policy feature enabled, the new default authenticator enrollment policy created by Okta contains the `authenticators` property in the policy settings. Existing default… */
	authenticators?: Array<OktaAuthenticatorEnrollmentPolicyAuthenticatorSettingsInput>;
	type?: OktaAuthenticatorEnrollmentPolicySettingsTypeInput;
};

/** Type of policy configuration object <x-lifecycle class="oie"></x-lifecycle> The `type` property in the policy `settings` is only applicable to the authenticator enrollment policy available in Identity Engine. */
export type OktaAuthenticatorEnrollmentPolicySettingsTypeInput =
	| 'AUTHENTICATORS'
	| 'FACTORS';

/** Represents a particular authenticator serving as a constraint on a method */
export type OktaAuthenticatorIdentityInput = {
	key?: string;
};

/** A human-readable string that identifies the authenticator */
export type OktaAuthenticatorKeyEnumInput =
	| 'custom_app'
	| 'duo'
	| 'external_idp'
	| 'google_otp'
	| 'okta_email'
	| 'okta_password'
	| 'okta_verify'
	| 'onprem_mfa'
	| 'phone_number'
	| 'security_key'
	| 'security_question'
	| 'smart_card_idp'
	| 'symantec_vip'
	| 'webauthn'
	| 'yubikey_token'
	| 'tac';

export type OktaAuthenticatorLinksInput = OktaLinksSelfAndLifecycleInput & {
	/** Link to authenticator methods */
	methods?: OktaHrefObjectInput;
};

export type OktaAuthenticatorMethodAlgorithmInput = 'ES256' | 'RS256';

/** Limits the authenticators that can be used for a given method. Currently, only the `otp` method supports constraints, and Google authenticator (key : 'google_otp') is the only allowed authenticator. */
export type OktaAuthenticatorMethodConstraintInput = {
	allowedAuthenticators?: Array<OktaAuthenticatorIdentityInput>;
	method?: 'otp';
};

export type OktaAuthenticatorMethodPropertyInput =
	| 'DEVICE_BOUND'
	| 'HARDWARE_PROTECTED'
	| 'PHISHING_RESISTANT'
	| 'USER_PRESENCE'
	| 'USER_VERIFYING';

export type OktaAuthenticatorMethodTransactionTypeInput = 'CIBA' | 'LOGIN';

/** The type of authenticator method */
export type OktaAuthenticatorMethodTypeInput =
	| 'cert'
	| 'duo'
	| 'email'
	| 'idp'
	| 'otp'
	| 'password'
	| 'push'
	| 'security_question'
	| 'signed_nonce'
	| 'sms'
	| 'totp'
	| 'voice'
	| 'webauthn'
	| 'tac';

/** The type of authenticator method */
export type OktaAuthenticatorMethodTypeWebAuthnInput = 'webauthn';

/** Defines the authenticator specific parameters */
export type OktaAuthenticatorProfileInput = {
	/** The phone number for a `call` or `sms` authenticator enrollment. */
	phoneNumber: string;
};

/** Defines the authenticator specific parameters */
export type OktaAuthenticatorProfileTacRequestInput = {
	/** Determines whether the enrollment can be used more than once. To enable multi-use, the org-level authenticator’s configuration must allow multi-use. */
	multiUse?: boolean;
	/** Time-to-live (TTL) in minutes. Specifies how long the TAC enrollment is valid after it's created and activated. The configured value must be between 10 minutes (`10`) and 10 days (`14400`), inclusive. The actual allowed range depends on the org-level authenticator configuration. */
	ttl?: string;
};

/** The type of authenticator */
export type OktaAuthenticatorTypeInput =
	| 'app'
	| 'email'
	| 'federated'
	| 'password'
	| 'phone'
	| 'security_key'
	| 'security_question'
	| 'tac';

export type OktaAuthorizationServerCredentialsInput = {
	signing?: OktaAuthorizationServerCredentialsSigningConfigInput;
};

/** The Key rotation mode for the authorization server */
export type OktaAuthorizationServerCredentialsRotationModeInput =
	| 'AUTO'
	| 'MANUAL';

export type OktaAuthorizationServerCredentialsSigningConfigInput = {
	rotationMode?: OktaAuthorizationServerCredentialsRotationModeInput;
	use?: OktaAuthorizationServerCredentialsUseInput;
};

/** How the key is used */
export type OktaAuthorizationServerCredentialsUseInput = 'sig';

export type OktaAuthorizationServerPolicyConditionsInput = {
	clients?: OktaClientPolicyConditionInput;
};

/** Identifies Users and Groups that are used together */
export type OktaAuthorizationServerPolicyPeopleConditionInput = {
	groups?: OktaAuthorizationServerPolicyRuleGroupConditionInput;
	users?: OktaAuthorizationServerPolicyRuleUserConditionInput;
};

export type OktaAuthorizationServerPolicyRuleActionsInput =
	OktaPolicyRuleActionsInput & {
		token?: OktaTokenAuthorizationServerPolicyRuleActionInput;
	};

export type OktaAuthorizationServerPolicyRuleConditionsInput = {
	grantTypes?: OktaGrantTypePolicyRuleConditionInput;
	people?: OktaAuthorizationServerPolicyPeopleConditionInput;
	scopes?: OktaOAuth2ScopesMediationPolicyRuleConditionInput;
};

/** Specifies a set of Groups whose Users are to be included */
export type OktaAuthorizationServerPolicyRuleGroupConditionInput = {
	/** Groups to be included */
	include?: Array<string>;
};

/** Specifies a set of Users to be included */
export type OktaAuthorizationServerPolicyRuleUserConditionInput = {
	/** Users to be included */
	include?: Array<string>;
};

export type OktaAuthorizationServerResourceHrefObjectInput = {
	/** Link URI */
	href?: string;
	/** Link name */
	title?: string;
};

export type OktaAutoLoginApplicationSettingsInput =
	OktaApplicationSettingsInput & {
		signOn?: OktaAutoLoginApplicationSettingsSignOnInput;
	};

export type OktaAutoLoginApplicationSettingsSignOnInput = {
	/** Primary URL of the sign-in page for this app */
	loginUrl: string;
	/** Secondary URL of the sign-in page for this app */
	redirectUrl?: string;
};

/** The schedule of auto-update configured by the admin */
export type OktaAutoUpdateScheduleInput = {
	/** The schedule of the update in cron format. The cron settings are limited to only the day of the month or the nth-day-of-the-week configurations. For example, `0 8 ? * 6#3` indicates every third Saturday at 8:00 AM. */
	cron?: string;
	/** Delay in days */
	delay?: number;
	/** Duration in minutes */
	duration?: number;
	/** Timestamp when the update finished (only for a successful or failed update, not for a cancelled update). Null is returned if the job hasn't finished once yet. */
	lastUpdated?: string;
	/** Timezone of where the scheduled job takes place */
	timezone?: string;
};

/** Your AWS account ID */
export type OktaAwsAccountIdInput = string;

/** An alphanumeric name (no spaces) to identify this event source in AWS EventBridge */
export type OktaAwsEventSourceNameInput = string;

/** The destination AWS region where your event source is located */
export type OktaAwsRegionInput =
	| 'ap-northeast-1'
	| 'ap-northeast-2'
	| 'ap-northeast-3'
	| 'ap-south-1'
	| 'ap-southeast-1'
	| 'ap-southeast-2'
	| 'ca-central-1'
	| 'eu-central-1'
	| 'eu-north-1'
	| 'eu-west-1'
	| 'eu-west-2'
	| 'eu-west-3'
	| 'sa-east-1'
	| 'us-east-1'
	| 'us-east-2'
	| 'us-west-1'
	| 'us-west-2';

/** This object contains a number of sub-objects, each of which provide some type of contextual information. */
export type OktaBaseContextInput = {
	request?: OktaInlineHookRequestObjectInput;
	/** Details of the user session */
	session?: {
		/** The unique identifier for the user's session */
		id?: string;
		/** The unique identifier for the user */
		userId?: string;
		/** The username used to identify the user. This is often the user's email address. */
		login?: string;
		/** Timestamp of when the session was created */
		createdAt?: string;
		/** Timestamp of when the session expires */
		expiresAt?: string;
		/** Represents the current status of the user's session */
		status?: string;
		/** Timestamp of when the user was last authenticated */
		lastPasswordVerification?: string;
		/** The authentication method reference */
		amr?: Array<string>;
		idp?: OktaSessionIdentityProviderInput;
		/** Describes whether multifactor authentication was enabled */
		mfaActive?: boolean;
	};
	/** Identifies the Okta user that the token was generated to authenticate and provides details of their Okta user profile */
	user?: {
		/** The unique identifier for the user */
		id?: string;
		/** The timestamp when the user's password was last updated */
		passwordChanged?: string;
		profile?: {
			/** The username used to identify the user. This is often the user's email address. */
			login?: string;
			/** The first name of the user */
			firstName?: string;
			/** The last name of the user */
			lastName?: string;
			/** The user's default location for purposes of localizing items such as currency, date time format, numerical representations, and so on. A locale value is a concatenation of the [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) two-letter language code, an underscore, and… */
			locale?: string;
			/** The user's timezone */
			timeZone?: string;
		};
		/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the current status of the user. These links are used to discover what groups the user is a part of and what factors they have enrolled. */
		_links?: {
			/** URL to retrieve the individual user's group memberships */
			groups?: OktaHrefObjectInput;
			/** URL to retrieve individual user's factor enrollments */
			factors?: OktaHrefObjectInput;
		};
	};
};

export type OktaBaseTokenInput = {
	/** Claims included in the token. Consists of name-value pairs for each included claim. For descriptions of the claims that you can include, see the Okta [OpenID Connect and OAuth 2.0 API reference](/openapi/okta-oauth/guides/overview/#claims). */
	claims?: Record<string, OktaJsonValue>;
	/** The token */
	token?: {
		/** Lifetime of the token */
		lifetime?: {
			/** Time in seconds until the token expires */
			expiration?: number;
		};
	};
};

export type OktaBasicApplicationSettingsInput = OktaApplicationSettingsInput & {
	app?: OktaBasicApplicationSettingsApplicationInput;
};

export type OktaBasicApplicationSettingsApplicationInput = {
	/** The URL of the authenticating site for this app */
	authURL: string;
	/** The URL of the sign-in page for this app */
	url: string;
};

export type OktaBehaviorRuleSettingsInput = Record<string, OktaJsonValue>;

export type OktaBehaviorRuleSettingsAnomalousASNInput =
	OktaBehaviorRuleSettingsHistoryBasedInput;

export type OktaBehaviorRuleSettingsAnomalousDeviceInput =
	OktaBehaviorRuleSettingsHistoryBasedInput;

export type OktaBehaviorRuleSettingsAnomalousIPInput =
	OktaBehaviorRuleSettingsHistoryBasedInput & {
		maxEventsUsedForEvaluation?: number;
	};

export type OktaBehaviorRuleSettingsAnomalousLocationInput =
	OktaBehaviorRuleSettingsHistoryBasedInput & {
		granularity: OktaLocationGranularityInput;
		/** Required when `granularity` is `LAT_LONG`. Radius from the provided coordinates in kilometers. */
		radiusKilometers?: number;
	};

export type OktaBehaviorRuleSettingsHistoryBasedInput =
	OktaBehaviorRuleSettingsInput & {
		maxEventsUsedForEvaluation?: number;
		minEventsNeededForEvaluation?: number;
	};

export type OktaBehaviorRuleSettingsVelocityInput =
	OktaBehaviorRuleSettingsInput & {
		velocityKph: number;
	};

export type OktaBehaviorRuleTypeInput =
	| 'ANOMALOUS_DEVICE'
	| 'ANOMALOUS_IP'
	| 'ANOMALOUS_LOCATION'
	| 'VELOCITY'
	| 'ANOMALOUS_ASN';

export type OktaBookmarkApplicationSettingsInput =
	OktaApplicationSettingsInput & {
		app?: OktaBookmarkApplicationSettingsApplicationInput;
	};

export type OktaBookmarkApplicationSettingsApplicationInput = {
	/** Would you like Okta to add an integration for this app? */
	requestIntegration?: boolean;
	/** The URL of the launch page for this app */
	url: string;
};

/** The type of enforcement to trigger when a bot is detected */
export type OktaBotProtectionEnforcementTypeInput = 'OKTA_CHALLENGE';

/** The sensitivity level of bot detection */
export type OktaBotProtectionLevelInput = 'ANY' | 'HIGH' | 'LOW' | 'MEDIUM';

/** The enforcement mode for bot protection */
export type OktaBotProtectionModeInput = 'DISABLED' | 'ENFORCED' | 'LOG_ONLY';

/** Authentication flows that support bot protection */
export type OktaBotProtectionSupportedFlowInput = 'SIGN_IN' | 'SSPR' | 'SSR';

/** The type of CAPTCHA provider */
export type OktaCAPTCHATypeInput = 'HCAPTCHA' | 'RECAPTCHA_V2';

export type OktaCallerContextInput = {
	/** Indicates whether the calling application is managed. This condition can only be applied to ANDROID device assurance policies and requires its parent rule to include both the `registered` and `managed` conditions. */
	managedApp?: true;
};

/** Determines whether Okta assigns a new app account to each user managed by Okta. Okta doesn't create a new account if it detects that the username specified in Okta already exists in the app. The user's Okta username is assigned by default. */
export type OktaCapabilitiesCreateObjectInput = {
	lifecycleCreate?: OktaLifecycleCreateSettingObjectInput;
};

/** Defines user import rules */
export type OktaCapabilitiesImportRulesObjectInput = {
	userCreateAndMatch?: OktaCapabilitiesImportRulesUserCreateAndMatchObjectInput;
};

/** Rules for matching and creating users */
export type OktaCapabilitiesImportRulesUserCreateAndMatchObjectInput = {
	/** Allows user import upon partial matching. Partial matching occurs when the first and last names of an imported user match those of an existing Okta user, even if the username or email attributes don't match. */
	allowPartialMatch?: boolean;
	/** If set to `true`, imported new users are automatically activated. */
	autoActivateNewUsers?: boolean;
	/** If set to `true`, exact-matched users are automatically confirmed on activation. If set to `false`, exact-matched users need to be confirmed manually. */
	autoConfirmExactMatch?: boolean;
	/** If set to `true`, imported new users are automatically confirmed on activation. This doesn't apply to imported users that already exist in Okta. */
	autoConfirmNewUsers?: boolean;
	/** If set to `true`, partially matched users are automatically confirmed on activation. If set to `false`, partially matched users need to be confirmed manually. */
	autoConfirmPartialMatch?: boolean;
	/** Determines the attribute to match users */
	exactMatchCriteria?: 'EMAIL' | 'USERNAME';
};

/** Defines import settings */
export type OktaCapabilitiesImportSettingsObjectInput = {
	schedule?: OktaImportScheduleObjectInput;
	username?: OktaImportUsernameObjectInput;
};

/** Determines whether updates to a user's profile are pushed to the app */
export type OktaCapabilitiesUpdateObjectInput = {
	lifecycleDeactivate?: OktaLifecycleDeactivateSettingObjectInput;
	password?: OktaPasswordSettingObjectInput;
	profile?: OktaProfileSettingObjectInput;
};

/** Determines whether a change in a user's password also updates the user's password in the app */
export type OktaChangeEnumInput = 'CHANGE' | 'KEEP_EXISTING';

/** Current version of the Chrome Browser */
export type OktaChromeBrowserVersionInput = {
	minimum?: string;
};

/** The type of user classification */
export type OktaClassificationTypeInput = 'LITE' | 'STANDARD';

/** Specifies which clients are included in the policy */
export type OktaClientPolicyConditionInput = {
	/** Which clients are included in the policy */
	include?: Array<string>;
};

export type OktaClientUpdatePolicyRuleActionsObjectInput = {
	action?: 'OKTA_VERIFY_UPDATE';
	value?: 'ALLOW' | 'HOTFIX_ONLY' | 'DENY';
};

/** Conditions of applying realm assignment */
export type OktaConditionsInput = {
	expression?: OktaExpressionInput;
	/** ID of the profile source */
	profileSourceId?: string;
};

/** The signing key rotation setting for the provisioning connection */
export type OktaConnectionsSigningRotationModeInput = 'AUTO' | 'MANUAL';

export type OktaContentSecurityPolicySettingInput = {
	mode?: 'enforced' | 'report_only';
	reportUri?: string;
	srcList?: Array<string>;
};

/** Timestamp when the object was created */
export type OktaCreatedInput = string;

export type OktaCsrMetadataSubjectInput = {
	/** Common name of the subject */
	commonName?: string;
	/** Country name or code */
	countryName?: string;
	/** Locality (city) name */
	localityName?: string;
	/** Name of the smaller organization, for example, the department or the division */
	organizationalUnitName?: string;
	/** Large organization name */
	organizationName?: string;
	/** State or province name */
	stateOrProvinceName?: string;
};

export type OktaCsrMetadataSubjectAltNamesInput = {
	/** DNS names of the subject */
	dnsNames?: Array<string>;
};

/** Settings for custom telephony provider. These settings vary based on the telephony provider and the type of telephony operation (SMS or Voice). For `sms` and `call`, you can select one method per telephony operation (`sms` and `call`) for sending messages or voice calls. > **Note:** Configure… */
export type OktaCustomTelephonyProviderSettingsInput = {
	/** Method for making voice calls. Choose one method for making voice calls based on your telephony provider setup. */
	call?:
		| OktaCustomTelephonyProviderSettingsTwilioVerifyInput
		| OktaCustomTelephonyProviderSettingsTwilioPhoneNumberInput
		| OktaCustomTelephonyProviderSettingsTwilioCallerIdInput
		| OktaCustomTelephonyProviderSettingsTelesignServiceCallInput;
	/** Method for sending SMS messages. Choose one method for sending SMS messages based on your telephony provider setup. */
	sms?:
		| OktaCustomTelephonyProviderSettingsTwilioVerifyInput
		| OktaCustomTelephonyProviderSettingsTwilioPhoneNumberInput
		| OktaCustomTelephonyProviderSettingsTwilioMessagingServiceInput
		| OktaCustomTelephonyProviderSettingsTelesignServiceSmsInput;
};

export type OktaCustomTelephonyProviderSettingsTelesignServiceCallInput = {
	/** The Telesign service identifier used for sending making calls. You can find this value in your Telesign console. The `telesignVerifyService` method uses Telesign's [Verify API](https://developer.telesign.com/enterprise/docs/verify-api-overview). And the `telesignVoiceService` method uses… */
	telesignService?: 'telesignVoiceService' | 'telesignVerifyService';
};

export type OktaCustomTelephonyProviderSettingsTelesignServiceSmsInput = {
	/** The Telesign service identifier used for sending SMS messages. You can find this value in your Telesign console. The `telesignVerifyService` method uses Telesign's [Verify API](https://developer.telesign.com/enterprise/docs/verify-api-overview). And the `telesignMessagingService` method uses… */
	telesignService?: 'telesignMessagingService' | 'telesignVerifyService';
};

export type OktaCustomTelephonyProviderSettingsTwilioCallerIdInput = {
	/** The Twilio caller ID that's used for making calls. You can find this value in your Twilio console. This method uses Twilio's [Programmable Voice API](https://www.twilio.com/docs/voice). */
	twilioCallerId?: string;
};

export type OktaCustomTelephonyProviderSettingsTwilioMessagingServiceInput = {
	/** The Twilio Messaging Service SID used for sending SMS messages. You can find this value in your Twilio console. This method uses Twilio's [Programmable Messaging API](https://www.twilio.com/docs/messaging). */
	twilioMessageSid?: string;
};

export type OktaCustomTelephonyProviderSettingsTwilioPhoneNumberInput = {
	/** The Twilio phone number that's used for sending SMS messages or voice calls. You can find this value in your Twilio console. This method uses Twilio's [Programmable Messaging API](https://www.twilio.com/docs/messaging). */
	twilioPhoneNumber?: string;
};

export type OktaCustomTelephonyProviderSettingsTwilioVerifyInput = {
	/** The Twilio Verify Service SID used for sending verification messages or calls. You can find this value in your Twilio console. This method uses Twilio's [Verify API](https://www.twilio.com/docs/verify/api). */
	twilioVerifySid?: string;
};

/** DNS TXT record that must be registered for an RP ID domain that requires verification. This is used to verify the domain ownership for the WebAuthn RP ID configuration. After the domain ownership is verified, the `DNSRecord` isn't returned in the response. */
export type OktaDNSRecordAuthenticatorsInput = {
	/** The DNS record name */
	fqdn?: string;
	recordType?: OktaDNSRecordTypeAuthenticatorsInput;
	/** The DNS record verification value */
	verificationValue?: string;
};

export type OktaDNSRecordTypeAuthenticatorsInput = 'TXT';

/** Google Chrome Device Trust Connector provider */
export type OktaDTCChromeOSInput = {
	/** Indicates whether the AllowScreenLock enterprise policy is enabled */
	allowScreenLock?: boolean;
	browserVersion?: OktaChromeBrowserVersionInput;
	/** Indicates if a software stack is used to communicate with the DNS server */
	builtInDnsClientEnabled?: boolean;
	/** Indicates whether access to the Chrome Remote Desktop application is blocked through a policy */
	chromeRemoteDesktopAppBlocked?: boolean;
	/** Enrollment domain of the customer that is currently managing the device */
	deviceEnrollmentDomain?: string;
	/** Indicates whether the main disk is encrypted */
	diskEncrypted?: boolean;
	keyTrustLevel?: OktaKeyTrustLevelOSModeInput;
	/** Indicates whether the device is enrolled in ChromeOS device management */
	managedDevice?: boolean;
	/** Indicates whether a firewall is enabled at the OS-level on the device */
	osFirewall?: boolean;
	osVersion?: OktaOSVersionFourComponentsInput;
	passwordProtectionWarningTrigger?: OktaPasswordProtectionWarningTriggerInput;
	/** Indicates whether enterprise-grade (custom) unsafe URL scanning is enabled */
	realtimeUrlCheckMode?: boolean;
	safeBrowsingProtectionLevel?: OktaSafeBrowsingProtectionLevelInput;
	/** Indicates whether the device is password-protected */
	screenLockSecured?: boolean;
	/** Indicates whether the Site Isolation (also known as **Site Per Process**) setting is enabled */
	siteIsolationEnabled?: boolean;
};

/** Google Chrome Device Trust Connector provider */
export type OktaDTCMacOSInput = {
	browserVersion?: OktaChromeBrowserVersionInput;
	/** Indicates if a software stack is used to communicate with the DNS server */
	builtInDnsClientEnabled?: boolean;
	/** Indicates whether access to the Chrome Remote Desktop application is blocked through a policy */
	chromeRemoteDesktopAppBlocked?: boolean;
	/** Enrollment domain of the customer that is currently managing the device */
	deviceEnrollmentDomain?: string;
	/** Indicates whether the main disk is encrypted */
	diskEncrypted?: boolean;
	keyTrustLevel?: OktaKeyTrustLevelBrowserKeyInput;
	/** Indicates whether a firewall is enabled at the OS-level on the device */
	osFirewall?: boolean;
	osVersion?: OktaOSVersionThreeComponentsInput;
	passwordProtectionWarningTrigger?: OktaPasswordProtectionWarningTriggerInput;
	/** Indicates whether enterprise-grade (custom) unsafe URL scanning is enabled */
	realtimeUrlCheckMode?: boolean;
	safeBrowsingProtectionLevel?: OktaSafeBrowsingProtectionLevelInput;
	/** Indicates whether the device is password-protected */
	screenLockSecured?: boolean;
	/** Indicates whether the Site Isolation (also known as **Site Per Process**) setting is enabled */
	siteIsolationEnabled?: boolean;
};

/** Google Chrome Device Trust Connector provider */
export type OktaDTCWindowsInput = {
	/** Indicates whether antivirus software is enabled */
	antivirusEnabled?: boolean;
	browserVersion?: OktaChromeBrowserVersionInput;
	/** Indicates if a software stack is used to communicate with the DNS server */
	builtInDnsClientEnabled?: boolean;
	/** Indicates whether access to the Chrome Remote Desktop application is blocked through a policy */
	chromeRemoteDesktopAppBlocked?: boolean;
	/** Agent ID of an installed CrowdStrike agent */
	crowdStrikeAgentId?: string;
	/** Customer ID of an installed CrowdStrike agent */
	crowdStrikeCustomerId?: string;
	/** Enrollment domain of the customer that is currently managing the device */
	deviceEnrollmentDomain?: string;
	/** Indicates whether the main disk is encrypted */
	diskEncrypted?: boolean;
	keyTrustLevel?: OktaKeyTrustLevelBrowserKeyInput;
	/** Indicates whether a firewall is enabled at the OS-level on the device */
	osFirewall?: boolean;
	osVersion?: OktaOSVersionFourComponentsInput;
	passwordProtectionWarningTrigger?: OktaPasswordProtectionWarningTriggerInput;
	/** Indicates whether enterprise-grade (custom) unsafe URL scanning is enabled */
	realtimeUrlCheckMode?: boolean;
	safeBrowsingProtectionLevel?: OktaSafeBrowsingProtectionLevelInput;
	/** Indicates whether the device is password-protected */
	screenLockSecured?: boolean;
	/** Indicates whether the device's startup software has its Secure Boot feature enabled */
	secureBootEnabled?: boolean;
	/** Indicates whether the Site Isolation (also known as **Site Per Process**) setting is enabled */
	siteIsolationEnabled?: boolean;
	/** Indicates whether Chrome is blocking third-party software injection */
	thirdPartyBlockingEnabled?: boolean;
	/** Windows domain that the current machine has joined */
	windowsMachineDomain?: string;
	/** Windows domain for the current OS user */
	windowsUserDomain?: string;
};

/** An [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Combined_date_and_time_representations) formatted date and time. */
export type OktaDateTimeInput = string;

export type OktaDefaultAppInput = {
	/** ID for the App instance */
	appInstanceId?: string;
	/** Name for the app instance */
	appLinkName?: string;
	/** Application URI for classic Orgs */
	classicApplicationUri?: string;
};

export type OktaDetectedRiskEventsInput =
	| 'ADMIN_REPORTED_USER_RISK'
	| 'BRUTE_FORCE_ATTACK'
	| 'ENTITY_CRITICAL_ACTION_FROM_HIGH_THREAT_IP'
	| 'OKTA_THREAT_INTELLIGENCE'
	| 'SECURITY_EVENTS_PROVIDER_REPORTED_RISK'
	| 'SESSION_INFLUENCED_USER_RISK'
	| 'SUSPICIOUS_APP_ACCESS'
	| 'USER_REPORTED_SUSPICIOUS_ACTIVITY';

/** <x-lifecycle class="oie"></x-lifecycle> Specifies the device condition to match on */
export type OktaDeviceAccessPolicyRuleConditionInput = {
	assurance?: OktaDevicePolicyRuleConditionAssuranceInput;
	/** Indicates if the device is managed. A device is considered managed if it's part of a device management system. */
	managed?: boolean;
	/** Indicates if the device is registered. A device is registered if the User enrolls with Okta Verify that's installed on the device. When the `managed` property is passed, you must also include the `registered` property and set it to `true`. */
	registered?: boolean;
};

export type OktaDeviceContextProviderInput = {
	/** Unique identifier for the device context provider */
	id?: string;
	/** Identifies the type of device context provider */
	key: 'OKTA_VERIFY' | 'CHROME_DEVICE_TRUST' | 'DEVICE_POSTURE_IDP';
	/** Whether or not the device context provider is used to identify the user. `IGNORE` prevents the device context provider from being used to authenticate the user. Identification of the device and device context collection happens regardless of this setting. */
	userIdentification?: 'ALLOW' | 'IGNORE';
};

/** Indicates how well a device can enforce app integrity */
export type OktaDeviceIntegrityInput =
	| 'MEETS_BASIC_INTEGRITY'
	| 'MEETS_DEVICE_INTEGRITY'
	| 'MEETS_STRONG_INTEGRITY';

/** Specifies [device assurance policies](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/DeviceAssurance/) in the policy rule */
export type OktaDevicePolicyRuleConditionAssuranceInput = {
	/** Specifies the device assurance policy ID */
	include?: Array<string>;
};

/** Represents how the device posture check is rendered in device assurance policies */
export type OktaDevicePostureChecksMappingTypeInput = 'CHECKBOX' | 'TEXTBOX';

export type OktaDevicePostureChecksPlatformInput = 'MACOS' | 'WINDOWS';

/** Represents the remediation instructions shown to the end user when the device posture check fails */
export type OktaDevicePostureChecksRemediationSettingsInput = {
	link?: {
		/** Default URL for the link. This property is only relevant if type is set to `BUILTIN`. If type is set to `CUSTOM`, this field is ignored. */
		defaultUrl?: string;
		/** Custom URL for the link */
		customUrl?: string;
	};
	message?: {
		/** Default i18n key for the message. This property is only relevant if type is set to `BUILTIN`. If type is set to `CUSTOM`, this field is ignored. */
		defaultI18nKey?: string;
		/** Custom text for the message */
		customText?: string;
	};
};

export type OktaDevicePostureChecksTypeInput = 'BUILTIN' | 'CUSTOM';

/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Device Posture IdP provider */
export type OktaDevicePostureIdPInput = {
	/** Indicates whether the device is compliant according to the custom IDP */
	compliant?: boolean;
	/** Indicates whether the device is managed according to the custom IDP */
	managed?: boolean;
};

export type OktaDeviceSignalCollectionPlatformConditionEvaluatorPlatformInput =
	{
		os?: OktaDeviceSignalCollectionPlatformConditionEvaluatorPlatformOperatingSystemInput;
		type?: OktaDeviceSignalCollectionPolicyPlatformTypeInput;
	};

export type OktaDeviceSignalCollectionPlatformConditionEvaluatorPlatformOperatingSystemInput =
	{
		expression?: string;
		type?: OktaDeviceSignalCollectionPolicyPlatformOperatingSystemTypeInput;
		version?: OktaPlatformConditionEvaluatorPlatformOperatingSystemVersionInput;
	};

/** Specifies a particular platform or device to match on */
export type OktaDeviceSignalCollectionPlatformPolicyRuleConditionInput = {
	exclude?: Array<OktaDeviceSignalCollectionPlatformConditionEvaluatorPlatformInput>;
	include?: Array<OktaDeviceSignalCollectionPlatformConditionEvaluatorPlatformInput>;
};

/** The type of operating system */
export type OktaDeviceSignalCollectionPolicyPlatformOperatingSystemTypeInput =
	| 'ANDROID'
	| 'CHROMEOS'
	| 'IOS'
	| 'MACOS'
	| 'WINDOWS';

/** The type of platform */
export type OktaDeviceSignalCollectionPolicyPlatformTypeInput =
	| 'DESKTOP'
	| 'MOBILE';

/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle></x-lifecycle-container>Specifies actions to be taken, or operations that may be allowed, if the rule conditions are satisfied */
export type OktaDeviceSignalCollectionPolicyRuleActionsInput = {
	deviceSignalCollection?: OktaDeviceSignalCollectionPolicyRuleDeviceSignalCollectionInput;
};

/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle></x-lifecycle-container>Specifies conditions that must be met during policy evaluation to apply the rule. All policy conditions, as well as conditions for at least one rule must be met to apply the settings specified in the policy and… */
export type OktaDeviceSignalCollectionPolicyRuleConditionsInput = {
	network?: OktaPolicyNetworkConditionInput;
	platform?: OktaDeviceSignalCollectionPlatformPolicyRuleConditionInput;
};

/** Specifies how device context is collected when a user attempts to sign in */
export type OktaDeviceSignalCollectionPolicyRuleDeviceSignalCollectionInput = {
	/** Contains the device context provider configuration */
	deviceContextProviders?: Array<OktaDeviceContextProviderInput>;
};

/** Algorithm used to generate the key. Only required for the PBKDF2 algorithm. */
export type OktaDigestAlgorithmInput = 'SHA256_HMAC' | 'SHA512_HMAC';

export type OktaDiskEncryptionTypeAndroidInput = 'FULL' | 'USER';

export type OktaDiskEncryptionTypeDesktopInput = 'ALL_INTERNAL_VOLUMES';

/** Certificate source type that indicates whether the certificate is provided by the user or Okta. */
export type OktaDomainCertificateSourceTypeInput = 'MANUAL' | 'OKTA_MANAGED';

/** Certificate type */
export type OktaDomainCertificateTypeInput = 'PEM';

/** Elliptic curve key in JSON Web Key (JWK) format. It's used during enrollment to encrypt fulfillment requests to Yubico, or during activation to verify Yubico's JWS (JSON Web Signature) objects in fulfillment responses. The currently agreed protocol uses P-384. */
export type OktaECKeyJWKInput = {
	/** The elliptic curve protocol */
	crv: 'P-384';
	/** The unique identifier of the key */
	kid: string;
	/** The type of public key */
	kty: 'EC';
	/** The intended use for the key. This value is either `enc` (encryption) during enrollment, when Okta uses the ECKeyJWK to encrypt requests to Yubico. Or it's `sig` (signature) during activation, when Okta uses the ECKeyJWK to verify the responses from Yubico. */
	use: 'enc' | 'sig';
	/** The public x coordinate for the elliptic curve point */
	x: string;
	/** The public y coordinate for the elliptic curve point */
	y: string;
};

/** Variant for email templates. You can publish a theme for email templates with different combinations of assets. Variants are preset combinations of those assets. */
export type OktaEmailTemplateTouchPointVariantInput =
	| 'FULL_THEME'
	| 'OKTA_DEFAULT';

/** Setting status */
export type OktaEnabledStatusInput = 'DISABLED' | 'ENABLED';

/** Variant for the Okta End-User Dashboard. You can publish a theme for end-user dashboard with different combinations of assets. Variants are preset combinations of those assets. */
export type OktaEndUserDashboardTouchPointVariantInput =
	| 'FULL_THEME'
	| 'LOGO_ON_FULL_WHITE_BACKGROUND'
	| 'OKTA_DEFAULT'
	| 'WHITE_LOGO_BACKGROUND';

/** Specifies the [grace period](https://developer.okta.com/docs/concepts/policies/#authenticator-enrollment-policies) configuration for completing an authenticator enrollment or setup */
export type OktaEnrollmentPolicyAuthenticatorGracePeriodInput = {
	/** Grace period type * `BY_DATE_TIME`: The grace period is defined by a specific date and time. * `BY_SKIP_COUNT`: The grace period is defined by the number of times the user can skip enrolling the corresponding authenticator. */
	type?: 'BY_DATE_TIME' | 'BY_DATE_TIME' | 'BY_SKIP_COUNT';
};

export type OktaEntityRiskPolicyRuleActionsObjectInput = {
	action?: 'RUN_WORKFLOW' | 'TERMINATE_ALL_SESSIONS';
};

export type OktaEntityRiskPolicyRuleConditionsInput = Record<
	string,
	OktaJsonValue
> & {
	entityRisk?: OktaEntityRiskScorePolicyRuleConditionInput;
	people?: OktaPolicyPeopleConditionInput;
	riskDetectionTypes?: OktaRiskDetectionTypesPolicyRuleConditionInput;
};

/** <x-lifecycle class="oie"></x-lifecycle> The risk score level of the entity risk policy rule */
export type OktaEntityRiskScorePolicyRuleConditionInput = {
	level: 'ANY' | 'LOW' | 'MEDIUM' | 'HIGH';
};

/** Variant for the error page. You can publish a theme for error page with different combinations of assets. Variants are preset combinations of those assets. */
export type OktaErrorPageTouchPointVariantInput =
	| 'BACKGROUND_IMAGE'
	| 'BACKGROUND_SECONDARY_COLOR'
	| 'OKTA_DEFAULT';

export type OktaEventHookChannelInput = {
	config: OktaEventHookChannelConfigInput;
	type: OktaEventHookChannelTypeInput;
	/** Version of the channel. Currently the only supported version is `1.0.0`. */
	version: string;
};

export type OktaEventHookChannelConfigInput = {
	authScheme?: OktaEventHookChannelConfigAuthSchemeInput;
	/** Optional list of key/value pairs for headers that can be sent with the request to the external service. For example, `X-Other-Header` is an example of an optional header, with a value of `my-header-value`, that you want Okta to pass to your external service. */
	headers?: Array<OktaEventHookChannelConfigHeaderInput>;
	/** The external service endpoint called to execute the event hook handler */
	uri: string;
};

/** The authentication scheme used for this request. To use Basic Auth for authentication, set `type` to `HEADER`, `key` to `Authorization`, and `value` to the Base64-encoded string of "username:password". Ensure that you include the scheme (including space) as part of the `value` parameter. For… */
export type OktaEventHookChannelConfigAuthSchemeInput = {
	/** The name for the authorization header */
	key?: string;
	type?: OktaEventHookChannelConfigAuthSchemeTypeInput;
	/** The header value. This secret key is passed to your external service endpoint for security verification. This property is not returned in the response. */
	value?: string;
};

/** The authentication scheme type. Currently only supports `HEADER`. */
export type OktaEventHookChannelConfigAuthSchemeTypeInput = 'HEADER';

export type OktaEventHookChannelConfigHeaderInput = {
	/** The optional field or header name */
	key?: string;
	/** The value for the key */
	value?: string;
} | null;

/** The channel type. Currently supports `HTTP`. */
export type OktaEventHookChannelTypeInput = 'HTTP';

/** The object that maps the filter to the event type */
export type OktaEventHookFilterMapInput =
	Array<OktaEventHookFilterMapObjectInput>;

export type OktaEventHookFilterMapObjectInput = {
	condition?: OktaEventHookFilterMapObjectConditionInput;
	/** The filtered event type */
	event?: string;
};

export type OktaEventHookFilterMapObjectConditionInput = {
	/** The Okta Expression language statement that filters the event type */
	expression?: string;
};

/** The optional filter defined on a specific event type > **Note:** Event hook filters is a [self-service Early Access (EA)](/openapi/okta-management/guides/release-lifecycle/#early-access-ea) to enable. If you want to disable this feature, it's recommended to first remove all event filters. */
export type OktaEventHookFiltersInput = {
	eventFilterMap?: OktaEventHookFilterMapInput;
} | null;

/** The subscribed event types that trigger the event hook. When you register an event hook you need to specify which events you want to subscribe to. To see the list of event types currently eligible for use in event hooks, use the [Event Types… */
export type OktaEventHookSubscribedEventTypesInput = Array<string>;

/** Verification status of the event hook. `UNVERIFIED` event hooks won't receive any events. */
export type OktaEventHookVerificationStatusInput = 'UNVERIFIED' | 'VERIFIED';

/** The events object type. Currently supports `EVENT_TYPE`. */
export type OktaEventSubscriptionTypeInput = 'EVENT_TYPE';

export type OktaEventSubscriptionsInput = {
	filter?: OktaEventHookFiltersInput;
	items: OktaEventHookSubscribedEventTypesInput;
	type: OktaEventSubscriptionTypeInput;
};

/** Timestamp when the object expires */
export type OktaExpiresAtInput = string;

/** Conditional expression */
export type OktaExpressionInput = {
	/** Value of the condition expression */
	value?: string;
};

export type OktaFCMConfigurationInput = {
	/** (Optional) File name for Admin Console display */
	fileName?: string;
	/** JSON containing the private service account key and service account details. See [Creating and managing service account keys](https://cloud.google.com/iam/docs/creating-managing-service-account-keys) for more information on creating service account keys in JSON. */
	serviceAccountJson?: Record<string, OktaJsonValue>;
};

export type OktaFeatureLifecycleInput = 'DISABLE' | 'ENABLE';

/** List of fulfillment order details */
export type OktaFulfillmentDataInput =
	Array<OktaFulfillmentDataOrderDetailsInput>;

/** Information about the fulfillment order that includes the factor’s make and model, the custom configuration of the factor, and inventory details. */
export type OktaFulfillmentDataOrderDetailsInput = {
	/** ID for the set of custom configurations of the requested factor */
	customizationId?: string;
	/** ID for the specific inventory bucket of the requested factor */
	inventoryProductId?: string;
	/** ID for the make and model of the requested factor */
	productId?: string;
};

/** Represents the Grace Period configuration for the device assurance policy */
export type OktaGracePeriodInput = {
	expiry?: OktaDateTimeInput | OktaTimeDurationInput;
	/** Represents the type of Grace Period configured for the device assurance policy */
	type?: 'BY_DATE_TIME' | 'BY_DURATION';
};

/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Customizable strings to use with [grace periods](https://developer.okta.com/docs/concepts/policies/#authenticator-enrollment-policies) that are shown on the Sign-In Widget You can use the… */
export type OktaGracePeriodRequiredSoonInput = {
	/** The label of the custom link that's shown on the Sign-In Widget when users are prompted to enroll required authenticators before their grace period ends. */
	gracePeriodRequiredSoonCustomLinkLabel?: string;
	/** The URL for the custom link that's shown on the Sign-In Widget when users are prompted to enroll required authenticators before their grace period ends. */
	gracePeriodRequiredSoonCustomLinkUrl?: string;
	/** The description that's shown on the Sign-In Widget for users who are within an authenticator grace period. This description prompts users to enroll required authenticators before their grace period ends. */
	gracePeriodRequiredSoonDescription?: string;
};

/** Status */
export type OktaGrantOrTokenStatusInput = 'ACTIVE' | 'REVOKED';

/** Determines the mechanism Okta uses to authorize the creation of the tokens. */
export type OktaGrantTypeInput =
	| 'authorization_code'
	| 'client_credentials'
	| 'implicit'
	| 'interaction_code'
	| 'password'
	| 'refresh_token'
	| 'urn:ietf:params:oauth:grant-type:device_code'
	| 'urn:ietf:params:oauth:grant-type:jwt-bearer'
	| 'urn:ietf:params:oauth:grant-type:saml2-bearer'
	| 'urn:ietf:params:oauth:grant-type:token-exchange'
	| 'urn:openid:params:grant-type:ciba'
	| 'urn:okta:params:oauth:grant-type:otp'
	| 'urn:okta:params:oauth:grant-type:oob'
	| 'http://auth0.com/oauth/grant-type/mfa-otp'
	| 'http://auth0.com/oauth/grant-type/mfa-oob';

/** Array of grant types that this condition includes. Determines the mechanism that Okta uses to authorize the creation of the tokens. */
export type OktaGrantTypePolicyRuleConditionInput = {
	/** Array of grant types that this condition includes. */
	include?: Array<string>;
};

/** Specifies the profile properties applied to [application users](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/applicationusers) that are assigned to the app through group membership. Some reference properties are imported from the target app and can't be configured.… */
export type OktaGroupAssignmentProfileInput = Record<string, OktaJsonValue>;

/** Specifies a set of groups whose users are to be included or excluded */
export type OktaGroupConditionInput = {
	/** Groups to be excluded */
	exclude?: Array<string>;
	/** Groups to be included */
	include?: Array<string>;
};

/** The entity type of the owner */
export type OktaGroupOwnerTypeInput = 'GROUP' | 'USER';

/** The status of the group push mapping */
export type OktaGroupPushMappingStatusInput = 'ACTIVE' | 'ERROR' | 'INACTIVE';

/** The status of the group push mapping */
export type OktaGroupPushMappingStatusUpsertInput = 'ACTIVE' | 'INACTIVE';

/** Defines which users and groups to assign */
export type OktaGroupRuleActionInput = {
	assignUserToGroups?: OktaGroupRuleGroupAssignmentInput;
};

/** Defines group rule conditions */
export type OktaGroupRuleConditionsInput = {
	expression?: OktaGroupRuleExpressionInput;
	people?: OktaGroupRulePeopleConditionInput;
};

/** Defines Okta specific [group-rules expression](https://developer.okta.com/docs/reference/okta-expression-language/#expressions-in-group-rules) */
export type OktaGroupRuleExpressionInput = {
	/** Expression type. Only valid value is '`urn:okta:expression:1.0`'. */
	type?: string;
	/** Okta expression that would result in a Boolean value */
	value?: string;
};

/** Contains the `groupIds` array */
export type OktaGroupRuleGroupAssignmentInput = {
	/** Array of `groupIds` to which users are added */
	groupIds?: Array<string>;
};

/** Currently not supported */
export type OktaGroupRuleGroupConditionInput = {
	/** Currently not supported */
	exclude?: Array<string>;
};

/** Defines conditions for `people` in a group rule */
export type OktaGroupRulePeopleConditionInput = {
	groups?: OktaGroupRuleGroupConditionInput;
	users?: OktaGroupRuleUserConditionInput;
};

/** Status of group rule. You can't update the status of a rule from `INACTIVE` to `ACTIVE`. You must use the activate and deactivate lifecycle operations. */
export type OktaGroupRuleStatusInput = 'ACTIVE' | 'INACTIVE' | 'INVALID';

/** Defines conditions specific to user exclusion */
export type OktaGroupRuleUserConditionInput = {
	/** Excluded `userIds` when processing rules */
	exclude?: Array<string>;
};

export type OktaGroupSchemaAttributeInput = {
	/** Description of the property */
	description?: string;
	/** Enumerated value of the property. The value of the property is limited to one of the values specified in the enum definition. The list of values for the enum must consist of unique elements. */
	enum?: Array<string | number> | null;
	/** Name of the property as it exists in an external application */
	externalName?: string;
	/** Namespace from the external application */
	externalNamespace?: string;
	/** Identifies the type of data represented by the string */
	format?: OktaUserSchemaAttributeFormatInput;
	items?: OktaUserSchemaAttributeItemsInput | null;
	/** Identifies where the property is mastered */
	master?: OktaUserSchemaAttributeMasterInput;
	/** Maximum character length of a string property */
	maxLength?: number | null;
	/** Minimum character length of a string property */
	minLength?: number | null;
	/** Defines the mutability of the property */
	mutability?: OktaUserSchemaAttributeMutabilityStringInput;
	/** Non-empty array of valid JSON schemas. The `oneOf` key is only supported in conjunction with `enum` and provides a mechanism to return a display name for the `enum` value.<br> Each schema has the following format: ``` { "const": "enumValue", "title": "display name" } ``` When `enum` is used in… */
	oneOf?: Array<OktaUserSchemaAttributeEnumInput> | null;
	/** Access control permissions for the property */
	permissions?: Array<OktaUserSchemaAttributePermissionInput> | null;
	/** Determines whether the property is required */
	required?: boolean | null;
	/** Determines whether a group attribute can be set at the individual or group level */
	scope?: OktaUserSchemaAttributeScopeInput;
	/** User-defined display name for the property */
	title?: string;
	/** Type of property */
	type?: OktaUserSchemaAttributeTypeInput;
	/** Determines whether property values must be unique */
	unique?: boolean | null;
};

export type OktaGroupSchemaBaseInput = {
	/** The `#base` object properties */
	properties?: OktaGroupSchemaBasePropertiesInput;
};

/** All Okta-defined profile properties are defined in a profile subschema with the resolution scope `#base`. These properties can't be removed or edited, regardless of any attempt to do so. */
export type OktaGroupSchemaBasePropertiesInput = {
	/** Human readable description of the group */
	description?: OktaGroupSchemaAttributeInput;
	/** Unique identifier for the group */
	name?: OktaGroupSchemaAttributeInput;
};

/** All custom profile properties are defined in a profile subschema with the resolution scope `#custom` */
export type OktaGroupSchemaCustomInput = {
	/** The `#custom` object properties */
	properties?: { [key: string]: OktaGroupSchemaAttributeInput };
};

export type OktaGroupSchemaDefinitionsInput = {
	base?: OktaGroupSchemaBaseInput;
	custom?: OktaGroupSchemaCustomInput;
};

export type OktaGroupsLinkInput = OktaHrefObjectInput & OktaJsonValue;

export type OktaHelpLinkInput = OktaHrefObjectInput & OktaJsonValue;

export type OktaHostedPageTypeInput = 'EXTERNALLY_HOSTED' | 'OKTA_DEFAULT';

export type OktaHrefObjectInput = {
	/** Link URI */
	href: string;
};

export type OktaHrefObjectActivateLinkInput = OktaHrefObjectInput &
	OktaJsonValue;

export type OktaHrefObjectAppLinkInput = OktaHrefObjectInput & OktaJsonValue;

export type OktaHrefObjectBindingsLinkInput = OktaHrefObjectInput &
	OktaJsonValue;

export type OktaHrefObjectDeactivateLinkInput = OktaHrefObjectInput &
	OktaJsonValue;

export type OktaHrefObjectGroupLinkInput = OktaHrefObjectInput & OktaJsonValue;

export type OktaHrefObjectMappingsLinkInput = OktaHrefObjectInput &
	OktaJsonValue;

export type OktaHrefObjectResourceSetResourcesLinkInput = OktaHrefObjectInput &
	OktaJsonValue;

export type OktaHrefObjectRulesLinkInput = OktaHrefObjectInput & OktaJsonValue;

export type OktaHrefObjectSelfLinkInput = OktaHrefObjectInput & OktaJsonValue;

export type OktaHrefObjectUserLinkInput = OktaHrefObjectInput & OktaJsonValue;

/** An entitlement in a governance bundle */
export type OktaIAMBundleEntitlementInput = {
	/** List of resource set IDs for the custom role */
	resourceSets?: Array<string>;
	/** The role */
	role?: string;
	/** List of target resource IDs to scope the entitlement with the role */
	targets?: Array<string>;
};

/** IDV authorization endpoint */
export type OktaIDVAuthorizationEndpointInput = {
	binding?: 'HTTP-REDIRECT';
	/** URL of the `authorization` endpoint of the IDV vendor */
	url?: string;
};

/** Credentials for verifying requests to the IDV vendor */
export type OktaIDVCredentialsInput = {
	/** Client credential for `IDV_PERSONA` IdP type */
	bearer?: {
		/** The API key that you generate in your Persona dashboard */
		apiKey: string;
	};
	/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Client credentials for `IDV_CLEAR` and `IDV_INCODE` IdP types */
	client?: {
		/** The client ID that you generate in your IDV vendor */
		client_id: string;
		/** The client secret that you generate in your IDV vendor */
		client_secret: string;
	};
};

/** Contains endpoints for the IDV vendor. When you create an `IDV_STANDARD` IdP, you must include the `par`, `authorization`, `token`, and `jwks` endpoints in the request body. */
export type OktaIDVEndpointsInput = {
	authorization: OktaIDVAuthorizationEndpointInput;
	jwks: OktaOidcJwksEndpointInput;
	par: OktaIDVParEndpointInput;
	token: OktaIDVTokenEndpointInput;
};

/** IDV [PAR](https://datatracker.ietf.org/doc/html/rfc9126) endpoint */
export type OktaIDVParEndpointInput = {
	binding?: 'HTTP-POST';
	/** URL of the `par` endpoint of the IDV vendor */
	url?: string;
};

/** Token endpoint of the IDV vendor */
export type OktaIDVTokenEndpointInput = {
	binding?: 'HTTP-POST';
	/** URL of the `token` endpoint of the IDV vendor */
	url?: string;
};

/** An IP service offered by a provider, such as a proxy or VPN */
export type OktaIPServiceCategoryInput =
	| 'ABCPROXY_PROXY'
	| 'ALL_ANONYMIZERS'
	| 'ALL_ANONYMIZERS_EXCEPT_TOR'
	| 'ALL_IP_SERVICES'
	| 'ALL_PROXIES_VPNS'
	| 'ANONYMIZER_TOR'
	| 'APPLE_ICLOUD_RELAY_PROXY'
	| 'ASTRILL_VPN'
	| 'AVAST_VPN'
	| 'BIGMAMA_PROXY'
	| 'CYBERGHOST_VPN'
	| 'DATAIMPULSE_PROXY'
	| 'EXPRESS_VPN'
	| 'FACELESS_PROXY'
	| 'FROXY_PROXY'
	| 'GEONODE_PROXY'
	| 'GLOBALPROTECT_VPN'
	| 'GOOGLE_VPN'
	| 'IPCOLA_PROXY'
	| 'IPIDEA_PROXY'
	| 'IPROXYSHOP_PROXY'
	| 'LUMINATI_PROXY'
	| 'MULLVAD_VPN'
	| 'NETNUT_PROXY'
	| 'NEXUS_PROXY'
	| 'NORD_VPN'
	| 'OCULUS_PROXY'
	| 'OXYLABS_PROXY'
	| 'PIA_VPN'
	| 'PROXYRACK_PROXY'
	| 'SAMSUNG_VPN'
	| 'SPACEPROXIES_PROXY'
	| 'SURFSHARK_VPN'
	| 'SYMANTEC_VPN'
	| 'TRENDMICRO_VPN'
	| 'ULTRASURF_VPN'
	| 'WARP_VPN'
	| 'YILU_PROXY';

/** JWE alg algorithm for encrypting the ID token issued to this client. If this is requested, the response is signed, and then encrypted with the result being a nested JWT. The default, if omitted, is that no encryption is performed. See the [Application Public Keys… */
export type OktaIdTokenKeyEncryptionAlgorithmInput =
	| 'RSA-OAEP-256'
	| 'RSA-OAEP-384'
	| 'RSA-OAEP-512';

/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle> <x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Specifies actions to be taken, or operations that may be allowed, if the rule conditions are satisfied */
export type OktaIdentityClaimSourcingPolicyRuleActionInput = {
	/** Specifies the settings for the identity claims sourcing policy rule */
	claimSourcing?: {
		/** The redirect method that's used to select an IdP for claims sourcing during re-authentication. `IDP_DISCOVERY` is the only supported value and routes through the org's IdP discovery policy. */
		redirectType: 'IDP_DISCOVERY';
		/** Specifies how identity claims are refreshed from the IdP when re-authentication occurs */
		refresh?: {
			/** The redirect type for re-authentication. You can set it to `NONE` (re-authentication to the IdP isn't allowed) or `FIXED` (users re-authenticate with the most recently active SSO IdP). */
			redirectType: 'NONE' | 'FIXED';
			/** Filter which IdPs are available to use for re-authentication */
			filter?: {
				/** List of IdPs that can be used for re-authentication */
				include?: Array<{
					/** The IdP ID */
					id?: string;
					/** The IdP name */
					name?: string;
				}>;
			};
		};
	};
};

/** Indicates whether Okta uses the original Okta org domain URL or a custom domain URL in the request to the social IdP */
export type OktaIdentityProviderIssuerModeInput =
	| 'CUSTOM_URL'
	| 'DYNAMIC'
	| 'ORG_URL';

/** Policy settings for the IdP. The following provisioning and account linking actions are supported by each IdP provider: | IdP type | User provisioning actions | Group provisioning actions | Account link actions | Account link filters | |… */
export type OktaIdentityProviderPolicyInput = {
	accountLink?: OktaPolicyAccountLinkInput;
	/** Maximum allowable clock skew when processing messages from the IdP */
	maxClockSkew?: number;
	/** Indicates whether to trust authentication claims from the IdP */
	trustClaims?: boolean;
	provisioning?: OktaProvisioningInput;
	subject?: OktaPolicySubjectInput;
};

export type OktaIdentityProviderPolicyProviderInput =
	| 'ANY'
	| 'OKTA'
	| 'SPECIFIC_IDP';

/** Specifies the IdP that's used to sign in */
export type OktaIdentityProviderPolicyRuleConditionInput = {
	/** Specifies the IdP ID */
	idpIds?: Array<string>;
	provider?: OktaIdentityProviderPolicyProviderInput;
};

/** The properties in the IdP `properties` object vary depending on the IdP type */
export type OktaIdentityProviderPropertiesInput = {
	/** The [authentication assurance level](https://developers.login.gov/oidc/#aal-values) (AAL) value for the Login.gov IdP. See [Add a Login.gov IdP](https://developer.okta.com/docs/guides/add-logingov-idp/). Applies to `LOGINGOV` and `LOGINGOV_SANDBOX` IdP types. */
	aalValue?: string | null;
	/** The additional Assurance Methods References (AMR) values for Smart Card IdPs. Applies to `X509` IdP type. */
	additionalAmr?: Array<'sc' | 'hwk' | 'pin' | 'mfa'> | null;
	/** Enables authenticated users to enroll a Smart Card if the users can't be identified using the configured `matchAttribute`. Applies to `X509` IdP type. > **Note:** Enrollment requires a PIN if the Smart Card is PIN-protected. And enrollment is also blocked if the X.509 certificate contains… */
	allowDynamicUserMatching?: boolean;
	/** Enables attribute synchronization from the X.509 certificate to the user's Okta profile. If it's set to `true`, Okta overwrites user profile attributes with values found in the X.509 certificate. Applies to `X509` IdP type. > **Note:** Some attributes are restricted and won't be updated,… */
	allowUserUpdates?: boolean;
	/** The [type of identity verification](https://developers.login.gov/oidc/#ial-values) (IAL) value for the Login.gov IdP. See [Add a Login.gov IdP](https://developer.okta.com/docs/guides/add-logingov-idp/). Applies to `LOGINGOV` and `LOGINGOV_SANDBOX` IdP types. */
	ialValue?: string | null;
	/** Metadata about the IDV vendor. Available only for `IDV_STANDARD` IdPs. */
	idvMetadata?: {
		/** The display name of the IDV vendor */
		vendorDisplayName?: string;
		/** A URL that links to the terms of use for the IDV vendor */
		termsOfUse?: string;
		/** A URL that links to the privacy policy for the IDV vendor */
		privacyPolicy?: string;
	};
	/** The ID of the inquiry template from your Persona dashboard. The inquiry template always starts with `itmpl`. Applies to the `IDV_PERSONA` IdP type. */
	inquiryTemplateId: string;
} | null;

/** The IdP object's `type` property identifies the social or enterprise IdP used for authentication. Each IdP uses a specific protocol, therefore the `protocol` object must correspond with the IdP `type`. If the protocol is OAuth 2.0-based, the `protocol` object's `scopes` property must also… */
export type OktaIdentityProviderTypeInput =
	| 'AMAZON'
	| 'APPLE'
	| 'DISCORD'
	| 'FACEBOOK'
	| 'GITHUB'
	| 'GITLAB'
	| 'GOOGLE'
	| 'IDV_CLEAR'
	| 'IDV_INCODE'
	| 'IDV_PERSONA'
	| 'IDV_STANDARD'
	| 'LINKEDIN'
	| 'LOGINGOV'
	| 'LOGINGOV_SANDBOX'
	| 'MICROSOFT'
	| 'OIDC'
	| 'OKTA_INTEGRATION'
	| 'PAYPAL'
	| 'PAYPAL_SANDBOX'
	| 'SALESFORCE'
	| 'SAML2'
	| 'SPOTIFY'
	| 'X509'
	| 'XERO'
	| 'YAHOO'
	| 'YAHOOJP';

/** Array of group memberships that need to be deleted in Okta */
export type OktaIdentitySourceGroupMembershipsDeleteProfileInput = Array<{
	/** The external ID of the group whose memberships need to be deleted in Okta */
	groupExternalId?: string;
	/** Array of external IDs of member profiles that need to be inserted in this group in Okta */
	memberExternalIds?: Array<string>;
}>;

/** Array of group memberships that need to be inserted or updated in Okta */
export type OktaIdentitySourceGroupMembershipsUpsertProfileInput = Array<{
	/** The external ID of the group whose memberships need to be inserted or updated in Okta */
	groupExternalId?: string;
	/** Array of external IDs of member profiles that need to be inserted in this group in Okta */
	memberExternalIds?: Array<string>;
}>;

/** Contains a set of external group attributes and their values that are mapped to Okta standard properties. See the group [`profile` object](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Group/#tag/Group/operation/getGroup!c=200&path=profile&t=response) and Declaration… */
export type OktaIdentitySourceGroupProfileForUpsertInput = {
	/** Description of the group */
	description?: string | null;
	/** Name of the group */
	displayName?: string;
};

export type OktaIdentitySourceUserProfileForDeleteInput = {
	/** The external ID of the entity that needs to be deleted in Okta */
	externalId?: string;
};

/** Contains a set of external user attributes and their values that are mapped to Okta standard and custom profile properties. See the [`profile` object](https://developer.okta.com/docs/api/openapi/okta-management/management/user/getuser#user/getuser/t=response&c=200&path=profile) and Declaration… */
export type OktaIdentitySourceUserProfileForUpsertInput = {
	/** Email address of the user */
	email?: string;
	/** First name of the user */
	firstName?: string | null;
	/** Home address of the user */
	homeAddress?: string | null;
	/** Last name of the user */
	lastName?: string | null;
	/** Mobile phone number of the user */
	mobilePhone?: string | null;
	/** Alternative email address of the user */
	secondEmail?: string;
	/** Username of the user */
	userName?: string;
};

export type OktaIdentitySourceUserProfileForUpsertRequiredInput =
	OktaIdentitySourceUserProfileForUpsertInput & Record<string, OktaJsonValue>;

export type OktaIdpDiscoveryPlatformConditionEvaluatorPlatformInput = {
	os?: OktaIdpDiscoveryPlatformConditionEvaluatorPlatformOperatingSystemInput;
	type?: OktaPolicyPlatformTypeInput;
};

export type OktaIdpDiscoveryPlatformConditionEvaluatorPlatformOperatingSystemInput =
	{
		expression?: string;
		type?: OktaIdpDiscoveryPolicyPlatformOperatingSystemTypeInput;
		version?: OktaPlatformConditionEvaluatorPlatformOperatingSystemVersionInput;
	};

/** Specifies a particular platform or device to match on */
export type OktaIdpDiscoveryPlatformPolicyRuleConditionInput = {
	exclude?: Array<OktaIdpDiscoveryPlatformConditionEvaluatorPlatformInput>;
	include?: Array<OktaIdpDiscoveryPlatformConditionEvaluatorPlatformInput>;
};

/** The type of operating system */
export type OktaIdpDiscoveryPolicyPlatformOperatingSystemTypeInput =
	| 'ANDROID'
	| 'ANY'
	| 'CHROMEOS'
	| 'IOS'
	| 'OSX'
	| 'OTHER'
	| 'WINDOWS'
	| 'LINUX';

export type OktaIdpDiscoveryPolicyRuleConditionInput = OktaJsonValue & {
	app?: OktaAppAndInstancePolicyRuleConditionInput;
	network?: OktaPolicyNetworkConditionInput;
	platform?: OktaIdpDiscoveryPlatformPolicyRuleConditionInput;
	userIdentifier?: OktaUserIdentifierPolicyRuleConditionInput;
};

/** Specifies where to route users when they are attempting to sign in to your org, if the rule conditions are satisfied. You can add up to 10 providers to a single `idp` policy action. */
export type OktaIdpPolicyRuleActionInput = {
	/** Specifies IdP settings */
	idp?: {
		/** List of configured identity providers that a given rule can route to. Ability to define multiple providers is a part of the Identity Engine. This allows users to choose a provider when they sign in. Contact support for information on the Identity Engine. */
		providers?: Array<OktaIdpPolicyRuleActionProviderInput>;
		/** Determines whether the rule should use expression language or a specific IdP */
		idpSelectionType?: OktaIdpSelectionTypeInput;
		/** Required if `idpSelectionType` is set to `DYNAMIC` */
		matchCriteria?: Array<OktaIdpPolicyRuleActionMatchCriteriaInput>;
		/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle> <x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Specifies whether to fall back to `OKTA` if authentication with the configured identity provider fails */
		shouldFallBackToOkta?: boolean;
	};
};

export type OktaIdpPolicyRuleActionMatchCriteriaInput = {
	/** The IdP property that the evaluated string should match to */
	propertyName?: string;
	/** You can provide an Okta Expression Language expression with the Login Context that's evaluated with the IdP. For example, the value `login.identifier` refers to the user's username. If the user is signing in with the username `john.doe@mycompany.com`, the expression… */
	providerExpression?: string;
};

export type OktaIdpPolicyRuleActionProviderInput = {
	/** IdP types of `OKTA`, `AgentlessDSSO`, and `IWA` don't require an ID. */
	id?: string;
	/** Provider `name` in Okta. Optional. Supported in `IDENTITY ENGINE`. */
	name?: string;
	type?: OktaIdentityProviderTypeInput;
};

/** Determines whether the rule should use expression language or a specific IdP */
export type OktaIdpSelectionTypeInput = 'DYNAMIC' | 'SPECIFIC';

export type OktaIframeEmbedScopeAllowedAppsInput = 'OKTA_ENDUSER';

/** Import schedule configuration */
export type OktaImportScheduleObjectInput = {
	fullImport?: OktaImportScheduleSettingsInput & OktaJsonValue;
	incrementalImport?: OktaImportScheduleSettingsInput & OktaJsonValue;
	status?: OktaEnabledStatusInput;
};

export type OktaImportScheduleSettingsInput = {
	/** The import schedule in UNIX cron format */
	expression: string;
	/** The import schedule time zone in Internet Assigned Numbers Authority (IANA) time zone name format */
	timezone?: string;
};

/** Determines the Okta username for the imported user */
export type OktaImportUsernameObjectInput = {
	/** For `usernameFormat=CUSTOM`, specifies the Okta Expression Language statement for a username format that imported users use to sign in to Okta */
	userNameExpression?: string;
	/** Determines the username format when users sign in to Okta */
	usernameFormat: 'EMAIL' | 'CUSTOM';
};

export type OktaInlineHookChannelCreateInput = {
	type?: OktaInlineHookChannelTypeInput;
	/** Version of the inline hook type. The currently supported version is `1.0.0`. */
	version?: string;
};

export type OktaInlineHookChannelTypeInput = 'HTTP' | 'OAUTH';

/** The API request that triggered the inline hook */
export type OktaInlineHookRequestObjectInput = {
	/** The unique identifier that Okta assigned to the API request */
	id?: string;
	/** The IP address of the client that made the API request */
	ipAddress?: string;
	/** The HTTP request method of the API request */
	method?: string;
	/** The URL of the API endpoint */
	url?: {
		/** The URL value of the API endpoint */
		value?: string;
	};
};

/** One of the inline hook types */
export type OktaInlineHookTypeInput =
	| 'com.okta.import.transform'
	| 'com.okta.oauth2.tokens.transform'
	| 'com.okta.saml.tokens.transform'
	| 'com.okta.telephony.provider'
	| 'com.okta.user.credential.password.import'
	| 'com.okta.user.pre-registration';

/** The update action */
export type OktaJsonPatchOperationInput = {
	op?: OktaPatchActionInput;
	/** The resource path of the attribute to update */
	path?: string;
	/** The update operation value */
	value?: Record<string, OktaJsonValue>;
};

/** The status of the public key */
export type OktaJsonWebKeyStatusInput = 'ACTIVE' | 'INACTIVE';

/** The type of public key */
export type OktaJsonWebKeyTypeInput = 'RSA';

/** The intended use of the public key */
export type OktaJsonWebKeyUseInput = 'enc';

/** Purpose of the certificate. The only supported value is `sig`. */
export type OktaJwkUseTypeInput = 'sig';

/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Controls how often the post-authentication prompt is presented to users */
export type OktaKeepMeSignedInInput = {
	/** Whether the post-authentication [Keep Me Signed In (KMSI)](https://help.okta.com/oie/en-us/content/topics/security/stay-signed-in.htm) flow is allowed */
	postAuth?: 'ALLOWED' | 'NOT_ALLOWED';
	/** If allowed, how often to display the post-authentication Keep Me Signed In prompt */
	postAuthPromptFrequency?: OktaTimeDurationInput;
};

/** Represents the attestation strength used by the Chrome Verified Access API */
export type OktaKeyTrustLevelBrowserKeyInput =
	| 'CHROME_BROWSER_HW_KEY'
	| 'CHROME_BROWSER_OS_KEY';

/** Represents the attestation strength used by the Chrome Verified Access API */
export type OktaKeyTrustLevelOSModeInput =
	| 'CHROME_OS_DEVELOPER_MODE'
	| 'CHROME_OS_VERIFIED_MODE';

/** The language specified as an [IETF BCP 47 language tag](https://datatracker.ietf.org/doc/html/rfc5646) */
export type OktaLanguageInput = string;

/** Timestamp when the object was last updated */
export type OktaLastUpdatedInput = string;

/** Determines whether to update a user in the app when a user in Okta is updated */
export type OktaLifecycleCreateSettingObjectInput = {
	status?: OktaEnabledStatusInput & OktaJsonValue;
};

/** Determines whether deprovisioning occurs when the app is unassigned */
export type OktaLifecycleDeactivateSettingObjectInput = {
	status?: OktaEnabledStatusInput & OktaJsonValue;
};

export type OktaLifecycleStatusInput = 'ACTIVE' | 'INACTIVE';

export type OktaLinkedHrefObjectInput = {
	/** Link URI */
	href: string;
};

export type OktaLinkedObjectDetailsInput = {
	/** Description of the `primary` or the `associated` relationship */
	description?: string;
	/** API name of the `primary` or the `associated` link. The `name` parameter can't start with a number and can only contain the following characters: `a-z`, `A-Z`,` 0-9`, and `_`. */
	name: string;
	/** Display name of the `primary` or the `associated` link */
	title: string;
	type: OktaLinkedObjectDetailsTypeInput;
};

/** The object type for this relationship */
export type OktaLinkedObjectDetailsTypeInput = 'USER';

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the current status of an application using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. This object is used for dynamic… */
export type OktaLinkedObjectLinksSelfInput = {
	self?: OktaLinkedHrefObjectInput;
};

export type OktaLinksActivateInput = {
	activate?: OktaJsonValue & OktaHrefObjectInput;
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. This object is used for dynamic discovery of resources related to the… */
export type OktaLinksAppAndUserInput = {
	app?: OktaHrefObjectAppLinkInput;
	group?: OktaHrefObjectGroupLinkInput;
	user?: OktaHrefObjectUserLinkInput;
};

export type OktaLinksCancelInput = {
	cancel?: OktaJsonValue & OktaHrefObjectInput;
};

export type OktaLinksDeactivateInput = {
	deactivate?: OktaJsonValue & OktaHrefObjectInput;
};

export type OktaLinksEnrollInput = {
	enroll?: OktaJsonValue & OktaHrefObjectInput;
};

export type OktaLinksFactorInput = {
	factor?: OktaJsonValue & OktaHrefObjectInput;
};

export type OktaLinksPollInput = {
	poll?: OktaJsonValue & OktaHrefObjectInput;
};

export type OktaLinksQrcodeInput = {
	qrcode?: OktaJsonValue & OktaHrefObjectInput;
};

export type OktaLinksQuestionsInput = {
	question?: OktaJsonValue & OktaHrefObjectInput;
};

export type OktaLinksResendInput = {
	resend?: OktaJsonValue & OktaHrefObjectInput;
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. This object is used for dynamic discovery of related resources and… */
export type OktaLinksSelfInput = {
	self?: OktaHrefObjectSelfLinkInput;
};

export type OktaLinksSelfAndLifecycleInput = OktaLinksSelfInput & {
	activate?: OktaHrefObjectActivateLinkInput;
	deactivate?: OktaHrefObjectDeactivateLinkInput;
};

export type OktaLinksSendInput = {
	send?: OktaJsonValue & OktaHrefObjectInput;
};

export type OktaLinksUserFactorsInput = {
	user?: OktaJsonValue & OktaHrefObjectInput;
};

export type OktaLinksVerifyInput = {
	verify?: OktaJsonValue & OktaHrefObjectInput;
};

/** Variant for the Okta loading page. You can publish a theme for Okta loading page with different combinations of assets. Variants are preset combinations of those assets. */
export type OktaLoadingPageTouchPointVariantInput = 'NONE' | 'OKTA_DEFAULT';

export type OktaLocationGranularityInput =
	| 'CITY'
	| 'COUNTRY'
	| 'LAT_LONG'
	| 'SUBDIVISION';

export type OktaLogStreamActivateLinkInput = OktaLogStreamLinkObjectInput &
	OktaJsonValue;

export type OktaLogStreamDeactivateLinkInput = OktaLogStreamLinkObjectInput &
	OktaJsonValue;

export type OktaLogStreamLinkObjectInput = {
	/** The URI of the resource */
	href: string;
	/** HTTP method allowed for the resource */
	method?: 'GET' | 'POST';
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the current status of an application using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. This object is used for dynamic… */
export type OktaLogStreamLinksSelfAndLifecycleInput = {
	activate?: OktaLogStreamActivateLinkInput;
	deactivate?: OktaLogStreamDeactivateLinkInput;
	self: OktaLogStreamSelfLinkInput;
};

/** Unique name for the log stream object */
export type OktaLogStreamNameInput = string;

export type OktaLogStreamSelfLinkInput = OktaLogStreamLinkObjectInput &
	OktaJsonValue;

/** Specifies the configuration for the `aws_eventbridge` log stream type. This configuration can't be modified after creation. */
export type OktaLogStreamSettingsAwsInput = {
	accountId: OktaAwsAccountIdInput;
	eventSourceName: OktaAwsEventSourceNameInput;
	region: OktaAwsRegionInput;
};

/** Specifies the configuration for the `splunk_cloud_logstreaming` log stream type. */
export type OktaLogStreamSettingsSplunkInput = {
	edition: OktaSplunkEditionInput;
	host: OktaSplunkHostInput;
	token: OktaSplunkTokenInput;
};

/** Specifies the configuration for the `splunk_cloud_logstreaming` log stream type. */
export type OktaLogStreamSettingsSplunkPutInput = {
	edition: OktaSplunkEditionInput;
	host: OktaSplunkHostInput;
};

/** Specifies the streaming provider used Supported providers: * `aws_eventbridge` ([AWS EventBridge](https://aws.amazon.com/eventbridge)) * `splunk_cloud_logstreaming` ([Splunk Cloud](https://www.splunk.com/en_us/software/splunk-cloud-platform.html)) Select the provider type to see… */
export type OktaLogStreamTypeInput =
	| 'aws_eventbridge'
	| 'splunk_cloud_logstreaming';

export type OktaMetadataLinkInput = OktaHrefObjectInput & OktaJsonValue;

/** Certificate chain description for verifying assertions from the Smart Card */
export type OktaMtlsCredentialsInput = {
	trust?: OktaMtlsTrustCredentialsInput;
};

export type OktaMtlsEndpointsInput = {
	sso?: OktaMtlsSsoEndpointInput;
};

/** The Single Sign-On (SSO) endpoint is the IdP's `SingleSignOnService` endpoint */
export type OktaMtlsSsoEndpointInput = {
	url?: string;
};

export type OktaMtlsTrustCredentialsInput = {
	/** Not used */
	audience?: string;
	/** Description of the certificate issuer */
	issuer?: string;
	kid?: OktaProtocolCredentialsKeyIdInput;
	revocation?: OktaMtlsTrustCredentialsRevocationInput;
	/** Time in minutes to cache the certificate revocation information > **Note:** This property isn't supported. Okta now handles CRL caching automatically. As of October 8, 2025, in Preview orgs, and October 13, 2025, in Production orgs, this property is ignored if it's specified in any API requests.… */
	revocationCacheLifetime?: number;
};

/** Mechanism to validate the certificate > **Note:** This property isn't supported. Okta now handles CRL caching automatically. As of October 8, 2025, in Preview orgs, and October 13, 2025, in Production orgs, this property is ignored if it's specified in any API requests. Specifying the property… */
export type OktaMtlsTrustCredentialsRevocationInput =
	| 'CRL'
	| 'DELTA_CRL'
	| 'OCSP';

/** Specifies the value of an IP address expressed using either `range` or `CIDR` form. */
export type OktaNetworkZoneAddressInput = {
	type?: OktaNetworkZoneAddressTypeInput;
	/** Value in CIDR/range form, depending on the `type` specified */
	value?: string;
};

/** Format of the IP addresses */
export type OktaNetworkZoneAddressTypeInput = 'CIDR' | 'RANGE';

export type OktaNetworkZoneAsnsInput = Array<string>;

export type OktaNetworkZoneLocationInput = {
	/** The two-character ISO 3166-1 country code. Don't use continent codes since they are treated as generic codes for undesignated countries. <br>For example: `US` */
	country?: string;
	/** (Optional) The ISO 3166-2 region code appended to the country code (`countryCode-regionCode`), or `null` if empty. Don't use continent codes since they are treated as generic codes for undesignated regions. <br>For example: `CA` (for `US-CA` country and region code) */
	region?: string;
};

export type OktaNetworkZoneLocationArrayInput =
	Array<OktaNetworkZoneLocationInput> | null;

/** Network Zone status */
export type OktaNetworkZoneStatusInput = 'ACTIVE' | 'INACTIVE';

/** The type of Network Zone */
export type OktaNetworkZoneTypeInput = 'DYNAMIC' | 'IP' | 'DYNAMIC_V2';

/** The usage of the Network Zone */
export type OktaNetworkZoneUsageInput = 'BLOCKLIST' | 'POLICY';

/** The type of notification */
export type OktaNotificationTypeInput =
	| 'AD_AGENT'
	| 'AGENT_AUTO_UPDATE_NOTIFICATION'
	| 'AGENT_AUTO_UPDATE_NOTIFICATION_LDAP'
	| 'APP_IMPORT'
	| 'CONNECTOR_AGENT'
	| 'IWA_AGENT'
	| 'LDAP_AGENT'
	| 'OKTA_ANNOUNCEMENT'
	| 'OKTA_UPDATE'
	| 'RATELIMIT_NOTIFICATION'
	| 'REPORT_SUSPICIOUS_ACTIVITY'
	| 'USER_DEPROVISION'
	| 'USER_LOCKED_OUT';

/** User that created the object */
export type OktaOAuth2ActorInput = {
	/** Type of user */
	type?: string;
};

/** Specifies the scopes for the Claim */
export type OktaOAuth2ClaimConditionsInput = {
	scopes?: Array<string>;
};

/** Specifies the type of group filter if `valueType` is `GROUPS` If `valueType` is `GROUPS`, then the groups returned are filtered according to the value of `group_filter_type`. If you have complex filters for Groups, you can [create a Groups… */
export type OktaOAuth2ClaimGroupFilterTypeInput =
	| 'CONTAINS'
	| 'EQUALS'
	| 'REGEX'
	| 'STARTS_WITH';

/** Specifies whether the Claim is for an access token (`RESOURCE`) or an ID token (`IDENTITY`) */
export type OktaOAuth2ClaimTypeInput = 'IDENTITY' | 'RESOURCE';

/** Specifies whether the Claim is an Okta Expression Language (EL) expression (`EXPRESSION`), a set of groups (`GROUPS`), or a system claim (`SYSTEM`) */
export type OktaOAuth2ClaimValueTypeInput = 'EXPRESSION' | 'GROUPS' | 'SYSTEM';

/** A [JSON Web Key (JWK)](https://tools.ietf.org/html/rfc7517) is a JSON representation of a cryptographic key. Okta uses an encryption key to encrypt an ID token JWT minted by the org authorization server or custom authorization server. Okta supports only RSA keys for encrypting tokens. */
export type OktaOAuth2ClientJsonEncryptionKeyResponseInput =
	OktaOAuth2ClientJsonWebKeyRequestBaseInput &
		OktaOAuth2ClientJsonWebKeyResponseBaseInput & {
			/** RSA key value (exponent) for key binding */
			e?: string;
			/** Cryptographic algorithm family for the certificate's key pair */
			kty?: 'RSA';
			/** RSA key value (modulus) for key binding */
			n?: string;
			/** Acceptable use of the JSON Web Key */
			use?: 'enc';
		};

/** A [JSON Web Key (JWK)](https://tools.ietf.org/html/rfc7517) is a JSON representation of a cryptographic key. Okta uses signing keys to verify the signature of a JWT when provided for the `private_key_jwt` client authentication method or for a signed authorize request object. Okta supports both… */
export type OktaOAuth2ClientJsonSigningKeyResponseInput =
	| OktaOAuth2ClientJsonWebKeyRsaResponseInput
	| OktaOAuth2ClientJsonWebKeyECResponseInput;

/** An EC signing key */
export type OktaOAuth2ClientJsonWebKeyECResponseInput =
	OktaOAuth2ClientJsonWebKeyRequestBaseInput &
		OktaOAuth2ClientJsonWebKeyResponseBaseInput & {
			/** Cryptographic algorithm family for the certificate's key pair */
			kty?: 'EC';
			/** The public x coordinate for the elliptic curve point */
			x?: string;
			/** The public y coordinate for the elliptic curve point */
			y?: string;
		};

export type OktaOAuth2ClientJsonWebKeyRequestBaseInput = {
	/** Unique identifier of the JSON Web Key in the OAUth 2.0 client's JWKS */
	kid?: string | null;
	/** Status of the OAuth 2.0 client JSON Web Key */
	status?: 'ACTIVE' | 'INACTIVE';
};

export type OktaOAuth2ClientJsonWebKeyResponseBaseInput = Record<
	string,
	OktaJsonValue
>;

/** An RSA signing key */
export type OktaOAuth2ClientJsonWebKeyRsaResponseInput =
	OktaOAuth2ClientJsonWebKeyRequestBaseInput &
		OktaOAuth2ClientJsonWebKeyResponseBaseInput & {
			/** RSA key value (exponent) for key binding */
			e?: string;
			/** Cryptographic algorithm family for the certificate's key pair */
			kty?: 'RSA';
			/** RSA key value (modulus) for key binding */
			n?: string;
		};

/** User type source that granted consent */
export type OktaOAuth2ScopeConsentGrantSourceInput = 'ADMIN' | 'END_USER';

/** Indicates whether a consent dialog is needed for the Scope */
export type OktaOAuth2ScopeConsentTypeInput =
	| 'FLEXIBLE'
	| 'IMPLICIT'
	| 'REQUIRED';

/** Indicates whether the Scope is included in the metadata */
export type OktaOAuth2ScopeMetadataPublishInput = 'ALL_CLIENTS' | 'NO_CLIENTS';

/** Array of scopes that the condition includes */
export type OktaOAuth2ScopesMediationPolicyRuleConditionInput = {
	include?: Array<string>;
};

export type OktaOAuthApplicationCredentialsInput =
	OktaApplicationCredentialsInput & {
		oauthClient?: OktaApplicationCredentialsOAuthClientInput;
	};

/** Endpoint for an [OAuth 2.0 Authorization Server (AS)](https://tools.ietf.org/html/rfc6749#page-18) */
export type OktaOAuthAuthorizationEndpointInput = {
	binding?: OktaProtocolEndpointBindingInput;
	/** URL of the IdP Authorization Server (AS) authorization endpoint */
	url?: string;
};

/** Client authentication credentials for an [OAuth 2.0 Authorization Server](https://tools.ietf.org/html/rfc6749#section-2.3) */
export type OktaOAuthCredentialsInput = {
	client?: OktaOAuthCredentialsClientInput;
	signing?: OktaAppleClientSigningInput;
};

/** OAuth 2.0 and OpenID Connect Client object > **Note:** You must complete client registration with the IdP Authorization Server for your Okta IdP instance to obtain client credentials. */
export type OktaOAuthCredentialsClientInput = {
	/** The [Unique identifier](https://tools.ietf.org/html/rfc6749#section-2.2) issued by the AS for the Okta IdP instance */
	client_id?: string;
	/** The [Client secret](https://tools.ietf.org/html/rfc6749#section-2.3.1) issued by the AS for the Okta IdP instance */
	client_secret?: string;
	/** Require Proof Key for Code Exchange (PKCE) for additional verification */
	pkce_required?: boolean;
	/** Client authentication methods supported by the token endpoint */
	token_endpoint_auth_method?: 'private_key_jwt';
};

/** Requested authentication method for the token endpoint */
export type OktaOAuthEndpointAuthenticationMethodInput =
	| 'client_secret_basic'
	| 'client_secret_jwt'
	| 'client_secret_post'
	| 'none'
	| 'private_key_jwt';

/** The `OAUTH2` and `OIDC` protocols support the `authorization` and `token` endpoints. Also, the `OIDC` protocol supports the `userInfo` and `jwks` endpoints. The IdP Authorization Server (AS) endpoints are currently defined as part of the [IdP… */
export type OktaOAuthEndpointsInput = {
	authorization?: OktaOAuthAuthorizationEndpointInput;
	jwks?: OktaOidcJwksEndpointInput;
	slo?: OktaOidcSloEndpointInput;
	token?: OktaOAuthTokenEndpointInput;
	userInfo?: OktaOidcUserInfoEndpointInput;
};

/** Application name for the provisioning connection */
export type OktaOAuthProvisioningEnabledAppInput =
	| 'google'
	| 'office365'
	| 'slack'
	| 'zoomus';

/** Array of OAuth 2.0 response type strings */
export type OktaOAuthResponseTypeInput = 'code' | 'id_token' | 'token';

/** IdP-defined permission bundles to request delegated access from the user. > **Note:** The [identity provider type](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/IdentityProvider/#tag/IdentityProvider/operation/createIdentityProvider!path=type&t=request) table lists… */
export type OktaOAuthScopesInput = Array<string>;

/** Endpoint for an [OAuth 2.0 Authorization Server (AS)](https://tools.ietf.org/html/rfc6749#page-18) */
export type OktaOAuthTokenEndpointInput = {
	binding?: OktaProtocolEndpointBindingInput;
	/** URL of the IdP Authorization Server (AS) token endpoint */
	url?: string;
};

/** Specifies the OS requirement for the policy. There are two types of OS requirements: * **Static**: A specific OS version requirement that doesn't change until you update the policy. A static OS requirement is specified with the `osVersion.minimum` property. * **Dynamic**: An OS version… */
export type OktaOSVersionInput = {
	/** Contains the necessary properties for a dynamic version requirement */
	dynamicVersionRequirement?: {
		/** Indicates the type of the dynamic OS version requirement */
		type?: 'MINIMUM' | 'EXACT' | 'EXACT_ANY_SUPPORTED';
		/** Indicates the distance from the latest major version */
		distanceFromLatestMajor?: number;
		/** Indicates whether the device needs to be on the latest security patch */
		latestSecurityPatch?: boolean;
	};
	/** The device version must be equal to or newer than the specified version string (maximum of three components for iOS and macOS, and maximum of four components for Android) */
	minimum?: string;
};

export type OktaOSVersionConstraintInput = {
	/** Contains the necessary properties for a dynamic Windows version requirement */
	dynamicVersionRequirement?: {
		/** Indicates the type of the dynamic Windows version requirement */
		type?: 'MINIMUM' | 'EXACT' | 'EXACT_ANY_SUPPORTED' | 'NOT_ALLOWED';
		/** Indicates the distance from the latest Windows major version */
		distanceFromLatestMajor?: number;
		/** Indicates whether the policy requires Windows devices to be on the latest security patch */
		latestSecurityPatch?: boolean;
	};
	/** Indicates the Windows major version */
	majorVersionConstraint: 'WINDOWS_11' | 'WINDOWS_10';
	/** The Windows device version must be equal to or newer than the specified version */
	minimum?: string;
};

/** Current version of the operating system (maximum of four components in the versioning scheme) */
export type OktaOSVersionFourComponentsInput = {
	minimum?: string;
};

/** Current version of the operating system (maximum of three components in the versioning scheme) */
export type OktaOSVersionThreeComponentsInput = {
	minimum?: string;
};

/** Settings required for the Microsoft Office 365 provisioning connection */
export type OktaOffice365ProvisioningSettingsInput = {
	/** Microsoft Office 365 global administrator password */
	adminPassword: string;
	/** Microsoft Office 365 global administrator username */
	adminUsername: string;
};

export type OktaOidcAlgorithmsInput = {
	request?: OktaOidcRequestAlgorithmInput;
};

/** OIDC issuer identifier (issuer URL / expected `iss` value) for the external IdP */
export type OktaOidcIssuerInput = {
	/** Issuer URL identifying the external IdP (the expected `iss` value in OIDC tokens) */
	url?: string;
};

/** Endpoint for the JSON Web Key Set (JWKS) document. This document contains signing keys that are used to validate the signatures from the provider. For more information on JWKS, see [JSON Web Key](https://tools.ietf.org/html/rfc7517). */
export type OktaOidcJwksEndpointInput = {
	binding?: OktaProtocolEndpointBindingInput;
	/** URL of the endpoint to the JWK Set */
	url?: string;
};

/** Algorithm settings used to sign an authorization request */
export type OktaOidcRequestAlgorithmInput = {
	signature?: OktaOidcRequestSignatureAlgorithmInput;
};

/** Signature Algorithm settings for signing authorization requests sent to the IdP > **Note:** The `algorithm` property is ignored when you disable request signatures (`scope` set as `NONE`). */
export type OktaOidcRequestSignatureAlgorithmInput = {
	algorithm?: OktaOidcSigningAlgorithmInput;
	scope?: OktaProtocolAlgorithmRequestScopeInput;
};

/** Advanced settings for the OpenID Connect protocol */
export type OktaOidcSettingsInput = {
	/** Set to `true` to have Okta send a logout request to the upstream IdP when a user signs out of Okta or a downstream app. */
	participateSlo?: boolean;
	/** Determines if the IdP should send the application context as `OktaAppInstanceId` and `OktaAppName` params in the request */
	sendApplicationContext?: boolean;
};

export type OktaOidcSigningAlgorithmInput =
	| 'HS256'
	| 'HS384'
	| 'HS512'
	| 'RS256'
	| 'RS384'
	| 'RS512';

/** OIDC IdP logout endpoint */
export type OktaOidcSloEndpointInput = {
	/** IdP logout endpoint URL */
	url?: string;
};

/** Endpoint for getting identity information about the user. For more information on the `/userinfo` endpoint, see [OpenID Connect](https://openid.net/specs/openid-connect-core-1_0.html#UserInfo). */
export type OktaOidcUserInfoEndpointInput = {
	binding?: OktaProtocolEndpointBindingInput;
	/** URL of the resource server's `/userinfo` endpoint */
	url?: string;
};

export type OktaOktaSignOnPolicyConditionsInput = Record<
	string,
	OktaJsonValue
> & {
	/** Identifies users and groups that are used together */
	people?: {
		/** Specifies a set of groups whose users are to be included or excluded */
		groups?: {
			/** Groups to be included */
			include?: Array<string>;
		};
	};
};

/** Indicates if the user is challenged for a second factor (MFA) based on the device used, a factor session lifetime expiration, or on every sign-in attempt. If the [Behavior](https://help.okta.com/okta_help.htm?type=oie&id=behavior-detection-type) of the global session policy includes the **New… */
export type OktaOktaSignOnPolicyFactorPromptModeInput =
	| 'ALWAYS'
	| 'DEVICE'
	| 'SESSION';

export type OktaOktaSignOnPolicyRuleActionsInput = OktaPolicyRuleActionsInput &
	Record<string, OktaJsonValue> & {
		signon?: OktaOktaSignOnPolicyRuleSignonActionsInput;
	};

export type OktaOktaSignOnPolicyRuleConditionsInput = Record<
	string,
	OktaJsonValue
> & {
	authContext?: OktaPolicyRuleAuthContextConditionInput;
	identityProvider?: OktaIdentityProviderPolicyRuleConditionInput;
	network?: OktaPolicyNetworkConditionInput;
	people?: OktaPolicyPeopleConditionInput;
};

/** Specifies settings for the policy rule */
export type OktaOktaSignOnPolicyRuleSignonActionsInput = {
	/** Indicates if a user is allowed to sign in */
	access?: 'ALLOW' | 'DENY';
	/** Interval of time that must elapse before the user is challenged for MFA, if the factor prompt mode is set to `SESSION` > **Note:** Required only if `requireFactor` is `true`. */
	factorLifetime?: number;
	factorPromptMode?: OktaOktaSignOnPolicyFactorPromptModeInput;
	primaryFactor?: OktaOktaSignOnPolicyRuleSignonPrimaryFactorInput;
	/** Indicates if Okta should automatically remember the device */
	rememberDeviceByDefault?: boolean;
	/** Indicates if multifactor authentication is required */
	requireFactor?: boolean;
	session?: OktaOktaSignOnPolicyRuleSignonSessionActionsInput;
};

/** <x-lifecycle class="oie"></x-lifecycle> Indicates the primary factor used to establish a session for the org. Supported values: `PASSWORD_IDP_ANY_FACTOR` (users can use any factor required by the app's app sign-in policy to establish a session), `PASSWORD_IDP` (users must always use a password… */
export type OktaOktaSignOnPolicyRuleSignonPrimaryFactorInput =
	| 'PASSWORD_IDP'
	| 'PASSWORD_IDP_ANY_FACTOR';

/** Properties governing the user's session lifetime */
export type OktaOktaSignOnPolicyRuleSignonSessionActionsInput = {
	/** Maximum number of minutes that a user session can be idle before the session is ended */
	maxSessionIdleMinutes?: number;
	/** Maximum number of minutes (from when the user signs in) that a user's session is active. Set this to force users to sign in again after the number of specified minutes. Disable by setting to `0`. */
	maxSessionLifetimeMinutes?: number;
	/** If set to `false`, user session cookies only last the length of a browser session. If set to `true`, user session cookies last across browser sessions. This setting doesn't impact administrators who can never have persistent session cookies. This property is read-only for the default rule of the… */
	usePersistentCookie?: boolean;
};

/** Status of Okta Support access */
export type OktaOktaSupportAccessStatusInput =
	| 'DISABLED'
	| 'ENABLED'
	| 'NOT_REQUESTED'
	| 'REQUESTED';

/** Profile for any group that is not imported from Active Directory. Specifies the standard and custom profile properties for a group. The `objectClass` for these groups is `okta:user_group`. You can extend group profiles with custom properties, but you must first add the properties to the group… */
export type OktaOktaUserGroupProfileInput = {
	/** Description of the group */
	description?: string;
	/** Name of the group */
	name?: string;
};

/** Indicates whether user consent is required or implicit. A consent dialog appears for the end user depending on the values of three elements: * [prompt](/openapi/okta-oauth/oauth/orgas/authorize#orgas/authorize/t=request&in=query&path=prompt): A query parameter that is used in requests to… */
export type OktaOpenIdConnectApplicationConsentMethodInput =
	| 'REQUIRED'
	| 'TRUSTED';

/** The type of IdP-initiated sign-in flow that the client supports */
export type OktaOpenIdConnectApplicationIdpInitiatedLoginInput = {
	/** The scopes to use for the request when `mode` is `OKTA` */
	default_scope?: Array<string>;
	/** The mode to use for the IdP-initiated sign-in flow. For `OKTA` or `SPEC` modes, the client must have an `initiate_login_uri` registered. > **Note:** For web and SPA apps, if the mode is `SPEC` or `OKTA`, you must set `grant_types` to `authorization_code`, `implicit`, or `interaction_code`. */
	mode: 'DISABLED' | 'SPEC' | 'OKTA';
};

/** Indicates whether the Okta authorization server uses the original Okta org domain URL or a custom domain URL as the issuer of the ID token for this client */
export type OktaOpenIdConnectApplicationIssuerModeInput =
	| 'CUSTOM_URL'
	| 'DYNAMIC'
	| 'ORG_URL';

/** The network restrictions of the client */
export type OktaOpenIdConnectApplicationNetworkInput = {
	/** The connection type of the network. Can be `ANYWHERE` or `ZONE`. */
	connection: 'ANYWHERE' | 'ZONE';
	/** If `ZONE` is specified as a connection, then specify the excluded IP network zones here. Value can be "ALL_IP_ZONES" or an array of zone IDs. */
	exclude?: Array<string>;
	/** If `ZONE` is specified as a connection, then specify the included IP network zones here. Value can be "ALL_IP_ZONES" or an array of zone IDs. */
	include?: Array<string>;
};

export type OktaOpenIdConnectApplicationSettingsInput =
	OktaApplicationSettingsInput & {
		oauthClient?: OktaOpenIdConnectApplicationSettingsClientInput;
	};

export type OktaOpenIdConnectApplicationSettingsClientInput = {
	application_type?: OktaOpenIdConnectApplicationTypeInput;
	/** The signing algorithm for Client-Initiated Backchannel Authentication (CIBA) signed requests using JWT. If this value isn't set and a JWT-signed request is sent, the request fails. > **Note:** This property appears for clients with `urn:openid:params:grant-type:ciba` defined as one of the… */
	backchannel_authentication_request_signing_alg?:
		| 'HS256'
		| 'HS384'
		| 'HS512'
		| 'RS256'
		| 'RS384'
		| 'RS512'
		| 'ES256'
		| 'ES384'
		| 'ES512';
	/** The ID of the custom authenticator that authenticates the user > **Note:** This property appears for clients with `urn:openid:params:grant-type:ciba` defined as one of the `grant_types`. */
	backchannel_custom_authenticator_id?: string;
	/** The delivery mode for Client-Initiated Backchannel Authentication (CIBA). Currently, only `poll` is supported. > **Note:** This property appears for clients with `urn:openid:params:grant-type:ciba` defined as one of the `grant_types`. */
	backchannel_token_delivery_mode?: 'poll' | 'ping' | 'push';
	/** URL string of a web page providing information about the client */
	client_uri?: string;
	consent_method?: OktaOpenIdConnectApplicationConsentMethodInput;
	/** Indicates that the client application uses Demonstrating Proof-of-Possession (DPoP) for token requests. If `true`, the authorization server rejects token requests from this client that don't contain the DPoP header. > **Note:** If `dpop_bound_access_tokens` is true, then `client_credentials` and… */
	dpop_bound_access_tokens?: boolean;
	/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle> <x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Determines whether Okta sends `sid` and `iss` in the logout request */
	frontchannel_logout_session_required?: boolean;
	/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle> <x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>URL where Okta sends the logout request */
	frontchannel_logout_uri?: string;
	grant_types: Array<OktaGrantTypeInput>;
	id_token_encrypted_response_alg?: OktaIdTokenKeyEncryptionAlgorithmInput;
	idp_initiated_login?: OktaOpenIdConnectApplicationIdpInitiatedLoginInput;
	/** URL string that a third party can use to initiate the sign-in flow by the client */
	initiate_login_uri?: string;
	issuer_mode?: OktaOpenIdConnectApplicationIssuerModeInput;
	jwks?: OktaOpenIdConnectApplicationSettingsClientKeysInput;
	/** URL string that references a JSON Web Key Set for validating JWTs presented to Okta or for encrypting ID tokens minted by Okta for the client */
	jwks_uri?: string;
	/** The URL string that references a logo for the client. This logo appears on the client tile in the End-User Dashboard. It also appears on the client consent dialog during the client consent flow. */
	logo_uri?: string;
	network?: OktaOpenIdConnectApplicationNetworkInput;
	/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle> <x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Allows the app to participate in front-channel Single Logout > **Note:** You can only enable `participate_slo` for `web` and `browser` application types (`application_type`). */
	participate_slo?: boolean;
	/** URL string of a web page providing the client's policy document */
	policy_uri?: string;
	/** Array of redirection URI strings for relying party-initiated logouts */
	post_logout_redirect_uris?: Array<string>;
	/** Array of redirection URI strings for use in redirect-based flows. > **Note:** At least one `redirect_uris` and `response_types` are required for all client types, with exceptions: if the client uses the [Resource Owner Password ](https://tools.ietf.org/html/rfc6749#section-4.3)flow… */
	redirect_uris?: Array<string>;
	refresh_token?: OktaOpenIdConnectApplicationSettingsRefreshTokenInput;
	/** The type of JSON Web Key Set (JWKS) algorithm that must be used for signing request objects */
	request_object_signing_alg?:
		| 'HS256'
		| 'HS384'
		| 'HS512'
		| 'RS256'
		| 'RS384'
		| 'RS512'
		| 'ES256'
		| 'ES384'
		| 'ES512';
	/** Array of OAuth 2.0 response type strings */
	response_types?: Array<OktaOAuthResponseTypeInput>;
	/** The sector identifier used for pairwise `subject_type`. See [OIDC Pairwise Identifier Algorithm](https://openid.net/specs/openid-connect-messages-1_0-20.html#idtype.pairwise.alg) */
	sector_identifier_uri?: string;
	/** Type of the subject */
	subject_type?: 'public' | 'pairwise';
	/** URL string of a web page providing the client's terms of service document */
	tos_uri?: string;
	/** Indicates if the client is allowed to use wildcard matching of `redirect_uris` */
	wildcard_redirect?: 'DISABLED' | 'SUBDOMAIN';
};

/** A [JSON Web Key Set](https://tools.ietf.org/html/rfc7517#section-5) for validating JWTs presented to Okta or for encrypting ID tokens minted by Okta for the client */
export type OktaOpenIdConnectApplicationSettingsClientKeysInput = {
	keys?: Array<
		| OktaOAuth2ClientJsonSigningKeyResponseInput
		| OktaOAuth2ClientJsonEncryptionKeyResponseInput
	>;
};

/** Refresh token configuration for an OAuth 2.0 client When you create or update an OAuth 2.0 client, you can configure refresh token rotation by setting the `rotation_type` and `leeway` properties. If you don't set these properties when you create an app integration, the default values are used.… */
export type OktaOpenIdConnectApplicationSettingsRefreshTokenInput = {
	/** The leeway, in seconds, allowed for the OAuth 2.0 client. After the refresh token is rotated, the previous token remains valid for the specified period of time so clients can get the new token. > **Note:** A leeway of 0 doesn't necessarily mean that the previous token is immediately invalidated.… */
	leeway?: number;
	rotation_type: OktaOpenIdConnectRefreshTokenRotationTypeInput;
};

/** The type of client app Specific `grant_types` are valid for each `application_type`. See [Create a Client Application](/openapi/okta-oauth/oauth/client/createclient). */
export type OktaOpenIdConnectApplicationTypeInput =
	| 'browser'
	| 'native'
	| 'service'
	| 'web';

/** The refresh token rotation mode for the OAuth 2.0 client */
export type OktaOpenIdConnectRefreshTokenRotationTypeInput =
	| 'ROTATE'
	| 'STATIC';

/** Operational status of a given agent */
export type OktaOperationalStatusInput =
	| 'DEGRADED'
	| 'DISRUPTED'
	| 'INACTIVE'
	| 'OPERATIONAL';

/** Only used for the Okta Org2Org (`okta_org2org`) app. The signing key rotation setting. */
export type OktaOrg2OrgProvisioningOAuthSigningSettingsInput = {
	rotationMode: OktaConnectionsSigningRotationModeInput;
};

/** Profile and credential information for the first super admin user of the child org. If you plan to configure and manage the org programmatically, create a system user with a dedicated email address and a strong password. > **Note:** If you don't provide `credentials`, the super admin user is… */
export type OktaOrgCreationAdminInput = {
	/** Specifies primary authentication and recovery credentials for a user. Credential types and requirements vary depending on the provider and security policy of the org. */
	credentials?: {
		/** Specifies a password for a user > **Note:** For information on defaults and configuring your password policies, see [Configure the password authenticator](https://help.okta.com/okta_help.htm?type=oie&id=ext-configure-password) in the help documentation. */
		password?: {
			/** Password value (which is validated by the password policy) */
			value?: string;
		};
		recovery_question?: OktaRecoveryQuestionCredentialInput;
	};
	/** Specifies the profile attributes for the first super admin user. The minimal set of required attributes are `email`, `firstName`, `lastName`, and `login`. See [profile](/openapi/okta-management/management/user/getuser#user/getuser/t=response&c=200&path=profile) for additional profile attributes. */
	profile: {
		/** Given name of the User (`givenName`) */
		firstName: string | null;
		/** The family name of the User (`familyName`) */
		lastName: string | null;
		/** The primary email address of the User. For validation, see [RFC 5322 Section 3.2.3](https://datatracker.ietf.org/doc/html/rfc5322#section-3.2.3). */
		email: string;
		/** The unique identifier for the User (`username`) */
		login: string;
	};
};

/** The protocol used */
export type OktaOtpProtocolInput = 'SYMANTEC' | 'TOTP' | 'YUBICO';

/** HMAC algorithm */
export type OktaOtpTotpAlgorithmInput =
	| 'HMacSHA1'
	| 'HMacSHA256'
	| 'HMacSHA512';

/** The shared secret encoding */
export type OktaOtpTotpEncodingInput = 'base32' | 'base64' | 'hexadecimal';

/** Number of digits in an OTP value */
export type OktaOtpTotpPassCodeLengthInput = number;

/** Time interval for TOTP in seconds */
export type OktaOtpTotpTimeIntervalInSecondsInput = number;

/** Attributes used for processing Active Directory or LDAP group membership update */
export type OktaParametersInput = {
	/** The update action to take */
	action: 'ADD' | 'REMOVE';
	/** The attribute that tracks group memberships in Active Directory or LDAP. For Active Directory, use `member`. For LDAP, use the appropriate attribute found in the LDAP server such as, but not limited to, `uniqueMember` or `member`. */
	attribute: string;
	/** List of user IDs whose group memberships to update */
	values: Array<string>;
};

/** Specifies a password for a user. When a user has a valid password, imported hashed password, or password hook, and a response object contains a password credential, then the password object is a bare object without the value property defined (for example, `password: {}`). This indicates that a… */
export type OktaPasswordCredentialInput = {
	hash?: OktaPasswordCredentialHashInput;
	hook?: OktaPasswordCredentialHookInput;
	/** Specifies the password for a user. The password policy validates this password. */
	value?: string;
};

/** Specifies a hashed password to import into Okta. This allows an existing password to be imported into Okta directly from some other store. Okta supports the BCRYPT, SHA-512, SHA-256, SHA-1, MD5, and PBKDF2 hash functions for password import. A hashed password may be specified in a password… */
export type OktaPasswordCredentialHashInput = {
	algorithm?: OktaPasswordCredentialHashAlgorithmInput;
	digestAlgorithm?: OktaDigestAlgorithmInput;
	/** The number of iterations used when hashing passwords using PBKDF2. Must be >= 4096. Only required for PBKDF2 algorithm. */
	iterationCount?: number;
	/** Size of the derived key in bytes. Only required for PBKDF2 algorithm. */
	keySize?: number;
	/** Only required for salted hashes. For BCRYPT, this specifies Radix-64 as the encoded salt used to generate the hash, which must be 22 characters long. For other salted hashes, this specifies the Base64-encoded salt used to generate the hash. */
	salt?: string;
	/** Specifies whether salt was pre- or postfixed to the password before hashing. Only required for salted algorithms. */
	saltOrder?: string;
	/** For SHA-512, SHA-256, SHA-1, MD5, and PBKDF2, this is the actual base64-encoded hash of the password (and salt, if used). This is the Base64-encoded `value` of the SHA-512/SHA-256/SHA-1/MD5/PBKDF2 digest that was computed by either pre-fixing or post-fixing the `salt` to the `password`,… */
	value?: string;
	/** Governs the strength of the hash and the time required to compute it. Only required for BCRYPT algorithm. */
	workFactor?: number;
};

/** The algorithm used to generate the hash using the password (and salt, when applicable). */
export type OktaPasswordCredentialHashAlgorithmInput =
	| 'BCRYPT'
	| 'MD5'
	| 'PBKDF2'
	| 'SHA-1'
	| 'SHA-256'
	| 'SHA-512';

/** Specify a [password import inline hook](/openapi/okta-management/management/tags/inlinehook/createpasswordimportinlinehook) to trigger verification of the user's password the first time the user signs in. This allows an existing password to be imported into Okta directly from some other store. */
export type OktaPasswordCredentialHookInput = {
	/** The type of password inline hook. Currently, must be set to default. */
	type?: string;
};

/** Weak password dictionary lookup settings */
export type OktaPasswordDictionaryInput = {
	common?: OktaPasswordDictionaryCommonInput;
};

/** Lookup settings for commonly used passwords */
export type OktaPasswordDictionaryCommonInput = {
	/** Indicates whether to check passwords against the common password dictionary */
	exclude?: boolean;
};

export type OktaPasswordImportRequestDataInput = {
	/** This object specifies the default action Okta is set to take. Okta takes this action if your external service sends an empty HTTP 204 response. You can override the default action by returning a commands object in your response specifying the action to take. */
	action?: {
		/** The status of the user credential, either `UNVERIFIED` or `VERIFIED` */
		credential?: string;
	};
	context?: {
		request?: OktaInlineHookRequestObjectInput;
		credential?: {
			/** The `username` that the user supplied when attempting to sign in to Okta. */
			username?: string;
			/** The `password` that the user supplied when attempting to sign in to Okta. */
			password?: string;
		};
	};
};

/** Specifies an authentication provider that's the source of some or all users */
export type OktaPasswordPolicyAuthenticationProviderConditionInput = {
	include?: Array<string>;
	provider?: OktaPasswordPolicyAuthenticationProviderTypeInput;
};

export type OktaPasswordPolicyAuthenticationProviderTypeInput =
	| 'ACTIVE_DIRECTORY'
	| 'ANY'
	| 'LDAP'
	| 'OKTA';

export type OktaPasswordPolicyConditionsInput = Record<string, OktaJsonValue> &
	OktaJsonValue & {
		authProvider?: OktaPasswordPolicyAuthenticationProviderConditionInput;
		/** Identifies users and groups that are used together */
		people?: {
			/** Specifies a set of groups whose users are to be included or excluded */
			groups?: {
				/** Groups to be included */
				include?: Array<string>;
			};
		};
	};

/** Specifies how to handle password delegation */
export type OktaPasswordPolicyDelegationSettingsInput = {
	options?: OktaPasswordPolicyDelegationSettingsOptionsInput;
};

export type OktaPasswordPolicyDelegationSettingsOptionsInput = {
	/** Indicates if, when performing an unlock operation on an Active Directory sourced User who is locked out of Okta, the system should also attempt to unlock the User's Windows account */
	skipUnlock?: boolean;
};

/** Specifies the password settings for the policy */
export type OktaPasswordPolicyPasswordSettingsInput = {
	age?: OktaPasswordPolicyPasswordSettingsAgeInput;
	complexity?: OktaPasswordPolicyPasswordSettingsComplexityInput;
	lockout?: OktaPasswordPolicyPasswordSettingsLockoutInput;
	breachedProtection?: OktaPasswordPolicyPasswordSettingsBreachedProtectionInput;
};

/** Age settings */
export type OktaPasswordPolicyPasswordSettingsAgeInput = {
	/** Specifies the number of days prior to password expiration when a User is warned to reset their password: `0` indicates no warning */
	expireWarnDays?: number;
	/** Specifies the number of distinct passwords that a User must create before they can reuse a previous password: `0` indicates none */
	historyCount?: number;
	/** Specifies how long (in days) a password remains valid before it expires: `0` indicates no limit */
	maxAgeDays?: number;
	/** Specifies the minimum time interval (in minutes) between password changes: `0` indicates no limit */
	minAgeMinutes?: number;
};

/** Breached Protection settings */
export type OktaPasswordPolicyPasswordSettingsBreachedProtectionInput = {
	/** The `id` of the workflow that runs when a breached password is found during a sign-in attempt. */
	delegatedWorkflowId?: string | null;
	/** Specifies the number of days after a breached password is found during a sign-in attempt that the user's password should expire. Valid values: 0 through 10. If set to 0, it happens immediately. */
	expireAfterDays?: number | null;
	/** (Optional, default is false) If true, you must also specify a value for `expireAfterDays`. When enabled, the user's session(s) are terminated immediately the first time the user's credentials are detected as part of a breach. */
	logoutEnabled?: boolean | null;
};

/** Complexity settings */
export type OktaPasswordPolicyPasswordSettingsComplexityInput = {
	dictionary?: OktaPasswordDictionaryInput;
	/** The User profile attributes whose values must be excluded from the password: currently only supports `firstName` and `lastName` */
	excludeAttributes?: Array<string>;
	/** Indicates if the Username must be excluded from the password */
	excludeUsername?: boolean;
	/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Specifies the maximum number of consecutive repeating characters that can be used in a password */
	maxConsecutiveCharacters?: number;
	/** Minimum password length */
	minLength?: number;
	/** Indicates if a password must contain at least one lower case letter: `0` indicates no, `1` indicates yes */
	minLowerCase?: number;
	/** Indicates if a password must contain at least one number: `0` indicates no, `1` indicates yes */
	minNumber?: number;
	/** Indicates if a password must contain at least one symbol (For example: !@#$%^&*): `0` indicates no, `1` indicates yes */
	minSymbol?: number;
	/** Indicates if a password must contain at least one upper case letter: `0` indicates no, `1` indicates yes */
	minUpperCase?: number;
	/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Use an [Expression Language](https://developer.okta.com/docs/reference/okta-expression-language-in-identity-engine/) expression to block a word from being used in a password. You can only block one word per… */
	oelStatement?: string;
};

/** Lockout settings */
export type OktaPasswordPolicyPasswordSettingsLockoutInput = {
	/** Specifies the time interval (in minutes) a locked account remains locked before it is automatically unlocked: `0` indicates no limit */
	autoUnlockMinutes?: number;
	/** Specifies the number of times Users can attempt to sign in to their accounts with an invalid password before their accounts are locked: `0` indicates no limit */
	maxAttempts?: number;
	/** Indicates if the User should be informed when their account is locked */
	showLockoutFailures?: boolean;
	/** How the user is notified when their account becomes locked. The only acceptable values are `[]` and `['EMAIL']`. */
	userLockoutNotificationChannels?: Array<string>;
};

export type OktaPasswordPolicyRecoveryEmailInput = {
	properties?: OktaPasswordPolicyRecoveryEmailPropertiesInput;
	status?: OktaLifecycleStatusInput & OktaJsonValue;
};

export type OktaPasswordPolicyRecoveryEmailPropertiesInput = {
	recoveryToken?: OktaPasswordPolicyRecoveryEmailRecoveryTokenInput;
};

export type OktaPasswordPolicyRecoveryEmailRecoveryTokenInput = {
	/** Lifetime (in minutes) of the recovery token */
	tokenLifetimeMinutes?: number;
};

export type OktaPasswordPolicyRecoveryFactorSettingsInput = {
	status?: OktaLifecycleStatusInput & OktaJsonValue;
};

/** Settings for the factors that can be used for recovery */
export type OktaPasswordPolicyRecoveryFactorsInput = {
	/** Okta voice call */
	okta_call?: OktaPasswordPolicyRecoveryFactorSettingsInput;
	/** Okta email */
	okta_email?: OktaPasswordPolicyRecoveryEmailInput;
	/** Okta SMS */
	okta_sms?: OktaPasswordPolicyRecoveryFactorSettingsInput;
	/** Okta security question */
	recovery_question?: OktaPasswordPolicyRecoveryQuestionInput;
};

export type OktaPasswordPolicyRecoveryQuestionInput = {
	properties?: OktaPasswordPolicyRecoveryQuestionPropertiesInput;
	status?: OktaLifecycleStatusInput & OktaJsonValue;
};

export type OktaPasswordPolicyRecoveryQuestionComplexityInput = Record<
	string,
	OktaJsonValue
>;

export type OktaPasswordPolicyRecoveryQuestionPropertiesInput = {
	complexity?: OktaPasswordPolicyRecoveryQuestionComplexityInput;
};

/** Specifies the password recovery settings for the policy > **Note:** With Identity Engine, you can specify recovery factors inside the password policy rule instead of in the policy settings object. Recovery factors for the rule are defined inside the [`selfServicePasswordReset`… */
export type OktaPasswordPolicyRecoverySettingsInput = {
	factors?: OktaPasswordPolicyRecoveryFactorsInput;
};

/** Indicates if a password can be changed */
export type OktaPasswordPolicyRuleActionInput = {
	access?: OktaPolicyAccessInput;
};

export type OktaPasswordPolicyRuleActionsInput = OktaPolicyRuleActionsInput &
	Record<string, OktaJsonValue> & {
		passwordChange?: OktaPasswordPolicyRuleActionInput;
		selfServicePasswordReset?: OktaSelfServicePasswordResetActionInput;
		selfServiceUnlock?: OktaPasswordPolicyRuleActionInput;
	};

/** Specifies conditions that must be met during policy evaluation to apply the rule. All policy conditions and conditions for at least one rule must be met to apply the settings specified in the policy and the associated rule. */
export type OktaPasswordPolicyRuleConditionsInput = {
	network?: OktaPolicyNetworkConditionInput;
	people?: OktaPolicyPeopleConditionInput;
};

/** Specifies the policy level settings */
export type OktaPasswordPolicySettingsInput = {
	delegation?: OktaPasswordPolicyDelegationSettingsInput;
	password?: OktaPasswordPolicyPasswordSettingsInput;
	recovery?: OktaPasswordPolicyRecoverySettingsInput;
};

/** Indicates whether the Password Protection Warning feature is enabled */
export type OktaPasswordProtectionWarningTriggerInput =
	| 'PASSWORD_PROTECTION_OFF'
	| 'PASSWORD_REUSE'
	| 'PHISHING_REUSE';

/** Determines whether Okta creates and pushes a password in the app for each assigned user */
export type OktaPasswordSettingObjectInput = {
	change?: OktaChangeEnumInput;
	seed?: OktaSeedEnumInput;
	status?: OktaEnabledStatusInput & OktaJsonValue & OktaJsonValue;
};

/** The operation (PATCH action) */
export type OktaPatchActionInput = 'remove' | 'replace';

export type OktaPerClientRateLimitModeInput = 'DISABLE' | 'ENFORCE' | 'PREVIEW';

/** Conditions for further restricting a permission. See [Permission conditions](https://help.okta.com/okta_help.htm?type=oie&id=ext-permission-conditions). */
export type OktaPermissionConditionsInput = {
	/** Exclude attributes with specific values for the permission */
	exclude?: { [key: string]: Record<string, OktaJsonValue> } | null;
	/** Include attributes with specific values for the permission */
	include?: { [key: string]: Record<string, OktaJsonValue> } | null;
} | null;

export type OktaPlatformInput =
	| 'ANDROID'
	| 'CHROMEOS'
	| 'IOS'
	| 'MACOS'
	| 'WINDOWS';

export type OktaPlatformConditionEvaluatorPlatformInput = {
	os?: OktaPlatformConditionEvaluatorPlatformOperatingSystemInput;
	type?: OktaPolicyPlatformTypeInput;
};

export type OktaPlatformConditionEvaluatorPlatformOperatingSystemInput = {
	expression?: string;
	type?: OktaPolicyPlatformOperatingSystemTypeInput;
	version?: OktaPlatformConditionEvaluatorPlatformOperatingSystemVersionInput;
};

export type OktaPlatformConditionEvaluatorPlatformOperatingSystemVersionInput =
	{
		matchType?: OktaPlatformConditionOperatingSystemVersionMatchTypeInput;
		value?: string;
	};

export type OktaPlatformConditionOperatingSystemVersionMatchTypeInput =
	| 'EXPRESSION'
	| 'SEMVER';

/** Specifies a particular platform or device to match on */
export type OktaPlatformPolicyRuleConditionInput = {
	exclude?: Array<OktaPlatformConditionEvaluatorPlatformInput>;
	include?: Array<OktaPlatformConditionEvaluatorPlatformInput>;
};

/** Indicates if Google Play Protect is enabled on the device and whether it has found known malware */
export type OktaPlayProtectVerdictInput = 'HIGH' | 'LOW' | 'MEDIUM';

export type OktaPolicyAccessInput = 'ALLOW' | 'DENY';

/** Specifies the behavior for linking an IdP user to an existing Okta user */
export type OktaPolicyAccountLinkInput = {
	action?: OktaPolicyAccountLinkActionInput;
	filter?: OktaPolicyAccountLinkFilterInput;
};

/** Specifies the account linking action for an IdP user */
export type OktaPolicyAccountLinkActionInput = 'AUTO' | 'DISABLED';

/** Specifies filters on which users are available for account linking by an IdP */
export type OktaPolicyAccountLinkFilterInput = {
	groups?: OktaPolicyAccountLinkFilterGroupsInput;
	users?: OktaPolicyAccountLinkFilterUsersInput;
};

/** Group memberships used to determine link candidates */
export type OktaPolicyAccountLinkFilterGroupsInput = {
	/** Specifies the allowlist of Group identifiers to match against. Group memberships are restricted to type `OKTA_GROUP`. */
	include?: Array<string>;
};

/** Filters on which users are available for account linking */
export type OktaPolicyAccountLinkFilterUsersInput = {
	/** Specifies the blocklist of user identifiers to exclude from account linking */
	exclude?: Array<string>;
	/** Specifies whether admin users should be excluded from account linking */
	excludeAdmins?: boolean;
};

export type OktaPolicyContextInput = {
	device?: {
		/** The platform of the device, for example, IOS. */
		platform?: string;
		/** If the device is registered */
		registered?: boolean;
		/** If the device is managed */
		managed?: boolean;
		/** The device assurance policy ID for the simulation */
		assuranceId?: string;
	};
	/** An array of Group IDs for the simulate operation. Only user IDs or Group IDs are allowed, not both. */
	groups: {
		ids: Array<string>;
	};
	/** The network rule condition, zone, or IP address */
	ip?: string;
	/** The risk rule condition level */
	risk?: {
		level?: 'LOW' | 'MEDIUM' | 'HIGH';
		minRiskLevel?: 'LOW' | 'MEDIUM' | 'HIGH';
	};
	/** The user ID for the simulate operation. Only user IDs or Group IDs are allowed, not both. */
	user: {
		/** The unique ID number for the user. */
		id: string;
	};
	/** The zone ID under the network rule condition. */
	zones?: {
		ids?: Array<string>;
	};
};

export type OktaPolicyLinksInput = {
	activate?: OktaHrefObjectActivateLinkInput;
	deactivate?: OktaHrefObjectDeactivateLinkInput;
	mappings?: OktaHrefObjectMappingsLinkInput;
	rules?: OktaHrefObjectRulesLinkInput;
	self?: OktaHrefObjectSelfLinkInput;
};

/** Specifies the type of resource to map. You can only map an app sign-in policy to a device signal collection policy (the `policyId` path parameter). */
export type OktaPolicyMappingResourceTypeInput = 'ACCESS_POLICY';

/** Specifies a network selection mode and a set of network zones to be included or excluded. If the connection parameter's data type is `ZONE`, one of the `include` or `exclude` arrays is required. Specific zone IDs to include or exclude are enumerated in the respective arrays. */
export type OktaPolicyNetworkConditionInput = {
	connection?: OktaPolicyNetworkConnectionInput;
	/** The zones to exclude. Required only if connection data type is `ZONE` */
	exclude?: Array<string>;
	/** The zones to include. Required only if connection data type is `ZONE` */
	include?: Array<string>;
};

/** Network selection mode */
export type OktaPolicyNetworkConnectionInput = 'ANYWHERE' | 'ZONE';

/** Specifies the users and groups that are included or excluded by the policy rule */
export type OktaPolicyPeopleConditionInput = {
	groups?: OktaGroupConditionInput;
	users?: OktaUserConditionInput;
};

/** The type of operating system */
export type OktaPolicyPlatformOperatingSystemTypeInput =
	| 'ANDROID'
	| 'ANY'
	| 'CHROMEOS'
	| 'IOS'
	| 'MACOS'
	| 'OTHER'
	| 'WINDOWS'
	| 'LINUX';

/** The type of platform */
export type OktaPolicyPlatformTypeInput =
	| 'ANY'
	| 'DESKTOP'
	| 'MOBILE'
	| 'OTHER';

export type OktaPolicyRuleActionsInput = Record<string, OktaJsonValue>;

/** Specifies an authentication entry point */
export type OktaPolicyRuleAuthContextConditionInput = {
	authType?: OktaPolicyRuleAuthContextTypeInput;
};

/** Specifies how the user is authenticated */
export type OktaPolicyRuleAuthContextTypeInput =
	| 'ANY'
	| 'LDAP_INTERFACE'
	| 'RADIUS';

/** Rule type */
export type OktaPolicyRuleTypeInput =
	| 'ACCESS_POLICY'
	| 'DEVICE_SIGNAL_COLLECTION'
	| 'ENTITY_RISK'
	| 'IDP_DISCOVERY'
	| 'MFA_ENROLL'
	| 'PASSWORD'
	| 'POST_AUTH_SESSION'
	| 'PROFILE_ENROLLMENT'
	| 'SIGN_ON'
	| 'SESSION_VIOLATION_DETECTION'
	| 'CLIENT_UPDATE'
	| 'IDENTITY_CLAIM_SOURCING';

/** Verification method type */
export type OktaPolicyRuleVerificationMethodTypeInput =
	| 'ASSURANCE'
	| 'AUTH_METHOD_CHAIN'
	| 'ID_PROOFING';

/** Specifies the behavior for establishing, validating, and matching a username for an IdP user */
export type OktaPolicySubjectInput = {
	/** Optional [regular expression pattern](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions) used to filter untrusted IdP usernames. * As a best security practice, you should define a regular expression pattern to filter untrusted IdP usernames. This is especially… */
	filter?: string;
	/** Okta user profile attribute for matching a transformed IdP username. Only for matchType `CUSTOM_ATTRIBUTE`. The `matchAttribute` must be a valid Okta user profile attribute of one of the following types: * String (with no format or 'email' format only) * Integer * Number */
	matchAttribute?: string;
	matchType?: OktaPolicySubjectMatchTypeInput;
	userNameTemplate?: OktaPolicyUserNameTemplateInput;
};

/** Determines the Okta user profile attribute match conditions for account linking and authentication of the transformed IdP username */
export type OktaPolicySubjectMatchTypeInput =
	| 'CUSTOM_ATTRIBUTE'
	| 'EMAIL'
	| 'USERNAME'
	| 'USERNAME_OR_EMAIL';

/** All Okta orgs contain only one IdP discovery policy with an immutable default rule routing to your org's sign-in page. All Okta orgs also contain just one entity risk policy, one session protection policy, and one identity claims sourcing policy. */
export type OktaPolicyTypeInput =
	| 'ACCESS_POLICY'
	| 'ENTITY_RISK'
	| 'IDP_DISCOVERY'
	| 'MFA_ENROLL'
	| 'OKTA_SIGN_ON'
	| 'PASSWORD'
	| 'POST_AUTH_SESSION'
	| 'PROFILE_ENROLLMENT'
	| 'DEVICE_SIGNAL_COLLECTION'
	| 'SESSION_VIOLATION_DETECTION'
	| 'CLIENT_UPDATE'
	| 'IDENTITY_CLAIM_SOURCING';

export type OktaPolicyTypeSimulationInput =
	| 'ACCESS_POLICY'
	| 'MFA_ENROLL'
	| 'OKTA_SIGN_ON'
	| 'PROFILE_ENROLLMENT';

/** [Okta Expression Language (EL) expression](https://developer.okta.com/docs/reference/okta-expression-language/) to generate or transform a unique username for the IdP user. * IdP user profile attributes can be referenced with the `idpuser` prefix such as `idpuser.subjectNameId`. * You must… */
export type OktaPolicyUserNameTemplateInput = {
	template?: string;
};

export type OktaPostAuthKeepMeSignedInPromptInput = {
	/** The label on the accept button when prompting for Stay signed in */
	acceptButtonText?: string;
	/** The label on the reject button when prompting for Stay signed in */
	rejectButtonText?: string;
	/** The subtitle on the Sign-In Widget when prompting for Stay signed in */
	subtitle?: string;
	/** The title on the Sign-In Widget when prompting for Stay signed in */
	title?: string;
};

export type OktaPostAuthSessionFailureActionsObjectInput = {
	action?: 'RUN_WORKFLOW' | 'TERMINATE_SESSION';
};

export type OktaPreRegistrationInlineHookInput = {
	inlineHookId?: string;
};

/** The type of principal, either an API token or an OAuth 2.0 app */
export type OktaPrincipalTypeInput = 'OAUTH_CLIENT' | 'SSWS_TOKEN';

export type OktaProfileEnrollmentPolicyRuleActionInput = {
	/** Indicates if the user profile is granted access > **Note:** You can't set the `access` property to `DENY` after you create the policy */
	access?: 'ALLOW' | 'DENY';
	activationRequirements?: OktaProfileEnrollmentPolicyRuleActivationRequirementInput;
	/** A list of attributes to identify an end user. Can be used across Okta sign-in, unlock, and recovery flows. */
	allowedIdentifiers?: Array<string>;
	/** Additional authenticator fields that can be used on the first page of user registration. Valid values only includes `'password'`. */
	enrollAuthenticatorTypes?: Array<string>;
	/** (Optional) The `id` of at most one registration inline hook */
	preRegistrationInlineHooks?: Array<OktaPreRegistrationInlineHookInput>;
	/** A list of attributes to prompt the user for during registration or progressive profiling. Where defined on the user schema, these attributes are persisted in the user profile. You can also add non-schema attributes, which aren't persisted to the user's profile, but are included in requests to… */
	profileAttributes?: Array<OktaProfileEnrollmentPolicyRuleProfileAttributeInput>;
	/** Progressive profile enrollment helps evaluate the user profile policy at every user login. Users can be prompted to provide input for newly required attributes. */
	progressiveProfilingAction?: 'ENABLED' | 'DISABLED';
	/** (Optional, max 1 entry) The `id` of a group that this user should be added to */
	targetGroupIds?: Array<string>;
	/** Value created by the backend. If present, all policy updates must include this attribute/value. */
	uiSchemaId?: string;
	/** Which action should be taken if this user is new */
	unknownUserAction?: 'DENY' | 'REGISTER';
};

export type OktaProfileEnrollmentPolicyRuleActionsInput =
	OktaPolicyRuleActionsInput &
		Record<string, OktaJsonValue> & {
			profileEnrollment?: OktaProfileEnrollmentPolicyRuleActionInput;
		};

/** Contains a single Boolean property that indicates whether `emailVerification` should occur (`true`) or not (`false`, default) */
export type OktaProfileEnrollmentPolicyRuleActivationRequirementInput = {
	emailVerification?: boolean;
};

export type OktaProfileEnrollmentPolicyRuleProfileAttributeInput = {
	/** A display-friendly label for this property */
	label?: string;
	/** The name of a user profile property. Can be an existing property. */
	name?: string;
	/** (Optional, default `FALSE`) Indicates if this property is required for enrollment */
	required?: boolean;
};

/** A target property, in string form, that maps to a valid [JSON Schema Draft](https://tools.ietf.org/html/draft-zyp-json-schema-04) document. */
export type OktaProfileMappingPropertyInput = {
	/** Combination or single source properties that are mapped to the target property. See [Okta Expression Language](https://developer.okta.com/docs/reference/okta-expression-language/). */
	expression?: string;
	pushStatus?: OktaProfileMappingPropertyPushStatusInput;
};

/** Indicates whether to update target properties for user create and update or just for user create. - Having a pushStatus of `PUSH` causes properties in the target to be updated on create and update. - Having a pushStatus of `DONT_PUSH` causes properties in the target to be updated only on create. */
export type OktaProfileMappingPropertyPushStatusInput = 'DONT_PUSH' | 'PUSH';

/** This setting determines whether a user in the app gets updated when they're updated in Okta. If enabled, Okta updates a user's attributes in the app when the app is assigned. Future changes made to the Okta user's profile automatically overwrite the corresponding attribute value in the app. */
export type OktaProfileSettingObjectInput = {
	status?: OktaEnabledStatusInput & OktaJsonValue & OktaJsonValue;
};

/** Specifies whether to digitally sign authorization requests to the IdP */
export type OktaProtocolAlgorithmRequestScopeInput = 'NONE' | 'REQUEST';

/** Specifies whether to verify responses from the IdP */
export type OktaProtocolAlgorithmResponseScopeInput =
	| 'ANY'
	| 'RESPONSE'
	| 'TOKEN';

/** IdP key credential reference to the Okta X.509 signature certificate */
export type OktaProtocolCredentialsKeyIdInput = string;

export type OktaProtocolEndpointBindingInput = 'HTTP-POST' | 'HTTP-REDIRECT';

/** Protocol settings for the IDV vendor */
export type OktaProtocolIdVerificationInput = {
	credentials?: OktaIDVCredentialsInput;
	endpoints?: OktaIDVEndpointsInput;
	scopes?: OktaOAuthScopesInput;
	/** ID verification protocol */
	type?: 'ID_PROOFING';
};

/** Protocol settings for the [MTLS Protocol](https://tools.ietf.org/html/rfc5246#section-7.4.4) */
export type OktaProtocolMtlsInput = {
	credentials?: OktaMtlsCredentialsInput;
	endpoints?: OktaMtlsEndpointsInput;
	/** Mutual TLS */
	type?: 'MTLS';
};

/** Protocol settings for authentication using the [OAuth 2.0 Authorization Code flow](https://tools.ietf.org/html/rfc6749#section-4.1) */
export type OktaProtocolOAuthInput = {
	credentials?: OktaOAuthCredentialsInput;
	endpoints?: OktaOAuthEndpointsInput;
	scopes?: OktaOAuthScopesInput;
	/** OAuth 2.0 Authorization Code flow */
	type?: 'OAUTH2';
};

/** Protocol settings for authentication using the [OpenID Connect Protocol](http://openid.net/specs/openid-connect-core-1_0.html#CodeFlowAuth) */
export type OktaProtocolOidcInput = {
	algorithms?: OktaOidcAlgorithmsInput;
	credentials?: OktaOAuthCredentialsInput;
	endpoints?: OktaOAuthEndpointsInput;
	issuer?: OktaOidcIssuerInput;
	/** URL of the IdP org */
	oktaIdpOrgUrl?: string;
	/** OpenID Connect and IdP-defined permission bundles to request delegated access from the user > **Note:** The [IdP type](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/IdentityProvider/#tag/IdentityProvider/operation/createIdentityProvider!path=type&t=request) table… */
	scopes?: Array<string>;
	settings?: OktaOidcSettingsInput;
	/** OpenID Connect Authorization Code flow */
	type?: 'OIDC';
};

/** Protocol settings for the [SAML 2.0 Authentication Request Protocol](http://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf) */
export type OktaProtocolSamlInput = {
	algorithms?: OktaSamlAlgorithmsInput;
	credentials?: OktaSamlCredentialsInput;
	endpoints?: OktaSamlEndpointsInput;
	relayState?: OktaSamlRelayStateInput;
	settings?: OktaSamlSettingsInput;
	/** SAML 2.0 protocol */
	type?: 'SAML2';
};

export type OktaProviderTypeInput = 'APNS' | 'FCM';

/** Specifies the behavior for just-in-time (JIT) provisioning of an IdP user as a new Okta user and their group memberships */
export type OktaProvisioningInput = {
	action?: OktaProvisioningActionInput;
	conditions?: OktaProvisioningConditionsInput;
	groups?: OktaProvisioningGroupsInput;
	/** Determines if the IdP should act as a source of truth for user profile attributes */
	profileMaster?: boolean;
};

/** Specifies the user provisioning action during authentication when an IdP user isn't linked to an existing Okta user. * To successfully provision a new Okta user, you must enable just-in-time (JIT) provisioning in your org security settings. * If the target username isn't unique or the resulting… */
export type OktaProvisioningActionInput = 'AUTO' | 'DISABLED';

/** Conditional behaviors for an IdP user during authentication */
export type OktaProvisioningConditionsInput = {
	deprovisioned?: OktaProvisioningDeprovisionedConditionInput;
	suspended?: OktaProvisioningSuspendedConditionInput;
};

/** OAuth 2.0 is used to authenticate with the app. */
export type OktaProvisioningConnectionOauthAuthSchemeInput = 'OAUTH2';

export type OktaProvisioningConnectionOauthRequestProfileInput = {
	authScheme: OktaProvisioningConnectionOauthAuthSchemeInput;
	/** Only used for the Okta Org2Org (`okta_org2org`) app. The unique client identifier for the OAuth 2.0 service app from the target org. */
	clientId?: string;
	settings?: OktaOffice365ProvisioningSettingsInput;
	signing?: OktaOrg2OrgProvisioningOAuthSigningSettingsInput;
};

/** A token is used to authenticate with the app. This property is only returned for the `TOKEN` authentication scheme. */
export type OktaProvisioningConnectionTokenAuthSchemeInput = 'TOKEN';

export type OktaProvisioningConnectionTokenRequestProfileInput = {
	authScheme: OktaProvisioningConnectionTokenAuthSchemeInput;
	/** Token used to authenticate with the app */
	token?: string;
};

/** Specifies the action during authentication when an IdP user is linked to a previously deprovisioned Okta user */
export type OktaProvisioningDeprovisionedActionInput = 'NONE' | 'REACTIVATE';

/** Behavior for a previously deprovisioned IdP user during authentication */
export type OktaProvisioningDeprovisionedConditionInput = {
	action?: OktaProvisioningDeprovisionedActionInput;
};

/** Provisioning settings for a user's group memberships */
export type OktaProvisioningGroupsInput = {
	action?: OktaProvisioningGroupsActionInput;
	/** List of `OKTA_GROUP` group identifiers to add an IdP user as a member with the `ASSIGN` action */
	assignments?: Array<string>;
	/** Allowlist of `OKTA_GROUP` group identifiers for the `APPEND` or `SYNC` provisioning action */
	filter?: Array<string>;
	/** IdP user profile attribute name (case-insensitive) for an array value that contains group memberships */
	sourceAttributeName?: string;
};

/** Provisioning action for the IdP user's group memberships | Enum | Description | Existing OKTA_GROUP Memberships | Existing APP_GROUP Memberships | Existing BUILT_IN Memberships | | -------- |… */
export type OktaProvisioningGroupsActionInput =
	| 'APPEND'
	| 'ASSIGN'
	| 'NONE'
	| 'SYNC';

/** Specifies the action during authentication when an IdP user is linked to a previously suspended Okta user */
export type OktaProvisioningSuspendedActionInput = 'NONE' | 'UNSUSPEND';

/** Behavior for a previously suspended IdP user during authentication */
export type OktaProvisioningSuspendedConditionInput = {
	action?: OktaProvisioningSuspendedActionInput;
};

/** Indicates whether you must use a hardware key store */
export type OktaPushMethodKeyProtectionInput = 'ANY' | 'HARDWARE';

export type OktaRealmProfileInput = {
	/** Array of allowed domains. No user in this realm can be created or updated unless they have a username and email from one of these domains. The following characters aren't allowed in the domain name: `!$%^&()=*+,:;<>'[]|/?\` */
	domains?: Array<string>;
	/** Name of a realm */
	name: string;
	/** Used to store partner users. This property must be set to `PARTNER` to access Okta's external partner portal. */
	realmType?: 'PARTNER' | 'DEFAULT';
};

/** Specifies a secret question and answer that's validated (case insensitive) when a user forgets their password or unlocks their account. The answer property is write-only. */
export type OktaRecoveryQuestionCredentialInput = {
	/** The answer to the recovery question */
	answer?: string;
	/** The recovery question */
	question?: string;
};

/** The refresh token */
export type OktaRefreshTokenInput = {
	/** The refresh token ID */
	jti?: string;
};

/** The type of registration hook. Use either `self.service.registration` or `progressive.profile`. */
export type OktaRegistrationInlineHookRequestTypeInput =
	| 'progressive.profile'
	| 'self.service.registration';

/** Release channel for auto-update */
export type OktaReleaseChannelInput = 'BETA' | 'EA' | 'GA' | 'TEST';

/** Conditions for further restricting a resource. */
export type OktaResourceConditionsInput = {
	/** Specific resources to exclude */
	Exclude?: {
		/** List of specific resources to exclude in ORN format */
		'okta:ORN'?: Array<string>;
	};
};

/** A [JSON Web Key (JWK)](https://tools.ietf.org/html/rfc7517) is a JSON representation of a cryptographic key. Okta can use the active key to encrypt the access token minted by the authorization server. Okta supports only RSA keys with 'use: enc'. */
export type OktaResourceServerJsonWebKeyInput = {
	/** The key exponent of a RSA key */
	e?: string;
	/** The unique identifier of the key */
	kid?: string;
	kty?: OktaJsonWebKeyTypeInput;
	/** The modulus of the RSA key */
	n?: string;
	status?: OktaJsonWebKeyStatusInput;
	use?: OktaJsonWebKeyUseInput;
};

/** A [JSON Web Key Set](https://tools.ietf.org/html/rfc7517#section-5) for encrypting JWTs minted by the custom authorization server */
export type OktaResourceServerJsonWebKeysInput = {
	keys?: Array<OktaResourceServerJsonWebKeyInput>;
};

/** <x-lifecycle class="oie"></x-lifecycle> An object that references detected risk events. This object can have an `include` parameter or an `exclude` parameter, but not both. */
export type OktaRiskDetectionTypesPolicyRuleConditionInput = {
	/** An array of detected risk events to exclude in the entity policy rule */
	exclude?: Array<OktaDetectedRiskEventsInput>;
	/** An array of detected risk events to include in the entity policy rule */
	include?: Array<OktaDetectedRiskEventsInput>;
};

/** Specifies a particular level of risk to match on */
export type OktaRiskScorePolicyRuleConditionInput = {
	/** The level to match */
	level: 'ANY' | 'LOW' | 'MEDIUM' | 'HIGH';
};

export type OktaRoleIdInput = string;

/** | Role type | Description | |------------------------------|-------------------------------------------------------------| | ACCESS_CERTIFICATIONS_ADMIN | Access Certifications Administrator IAM-based standard role | | ACCESS_REQUESTS_ADMIN | Access Requests Administrator IAM-based standard role… */
export type OktaRoleTypeInput =
	| 'ACCESS_CERTIFICATIONS_ADMIN'
	| 'ACCESS_REQUESTS_ADMIN'
	| 'API_ACCESS_MANAGEMENT_ADMIN'
	| 'APP_ADMIN'
	| 'CUSTOM'
	| 'GROUP_MEMBERSHIP_ADMIN'
	| 'HELP_DESK_ADMIN'
	| 'ORG_ADMIN'
	| 'READ_ONLY_ADMIN'
	| 'REPORT_ADMIN'
	| 'SUPER_ADMIN'
	| 'USER_ADMIN'
	| 'WORKFLOWS_ADMIN';

/** Represents the current value of the Safe Browsing protection level */
export type OktaSafeBrowsingProtectionLevelInput =
	| 'ENHANCED_PROTECTION'
	| 'NO_SAFE_BROWSING'
	| 'STANDARD_PROTECTION';

export type OktaSaml11ApplicationSettingsInput =
	OktaApplicationSettingsInput & {
		app?: Record<string, OktaJsonValue>;
		signOn?: OktaSaml11ApplicationSettingsSignOnInput;
	};

/** SAML 1.1 sign-on mode attributes */
export type OktaSaml11ApplicationSettingsSignOnInput = {
	/** The intended audience of the SAML assertion. This is usually the Entity ID of your application. */
	audienceOverride?: string;
	/** The URL of the resource to direct users after they successfully sign in to the SP using SAML. See the SP documentation to check if you need to specify a RelayState. In most instances, you can leave this field blank. */
	defaultRelayState?: string;
	/** The location where the application can present the SAML assertion. This is usually the Single Sign-On (SSO) URL. */
	recipientOverride?: string;
	/** Assertion Consumer Services (ACS) URL value for the Service Provider (SP). This URL is always used for Identity Provider (IdP) initiated sign-on requests. */
	ssoAcsUrlOverride?: string;
};

/** Okta's `SPSSODescriptor` endpoint where the IdP sends a `<SAMLResponse>` message */
export type OktaSamlAcsEndpointInput = {
	binding?: OktaProtocolEndpointBindingInput;
	type?: OktaSamlEndpointTypeInput;
};

/** Settings for signing and verifying SAML messages */
export type OktaSamlAlgorithmsInput = {
	request?: OktaSamlRequestAlgorithmInput;
	response?: OktaSamlResponseAlgorithmInput;
};

export type OktaSamlApplicationSettingsInput = OktaApplicationSettingsInput & {
	signOn?: OktaSamlApplicationSettingsSignOnInput;
};

/** SAML 2.0 sign-on attributes. > **Note:** Set either `destinationOverride` or `ssoAcsUrl` to configure any other SAML 2.0 attributes in this section. */
export type OktaSamlApplicationSettingsSignOnInput = {
	/** An array of ACS endpoints. You can configure a maximum of 100 endpoints. */
	acsEndpoints?: Array<OktaAcsEndpointInput>;
	/** Determines whether the app allows you to configure multiple ACS URIs */
	allowMultipleAcsEndpoints: boolean;
	assertionEncryption?: OktaSamlAssertionEncryptionInput;
	/** Determines whether the SAML assertion is digitally signed */
	assertionSigned: boolean;
	/** A list of custom attribute statements for the app's SAML assertion. See [SAML 2.0 Technical Overview](https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0-cd-02.html). There are two types of attribute statements: | Type | Description | | ---- | ----------- | | EXPRESSION… */
	attributeStatements?: Array<OktaSamlAttributeStatementInput>;
	/** The entity ID of the SP. Use the entity ID value exactly as provided by the SP. */
	audience?: string;
	/** Audience override for CASB configuration. See [CASB config guide](https://help.okta.com/en-us/Content/Topics/Apps/CASB-config-guide.htm). */
	audienceOverride?: string;
	/** Identifies the SAML authentication context class for the assertion's authentication statement */
	authnContextClassRef?:
		| 'urn:federation:authentication:windows'
		| 'oasis:names:tc:SAML:2.0:ac:classes:Kerberos'
		| 'urn:oasis:names:tc:SAML:2.0:ac:classes:Password'
		| 'urn:oasis:names:tc:SAML:2.0:ac:classes:PasswordProtectedTransport'
		| 'urn:oasis:names:tc:SAML:2.0:ac:classes:TLSClient'
		| 'urn:oasis:names:tc:SAML:2.0:ac:classes:unspecified'
		| 'urn:oasis:names:tc:SAML:2.0:ac:classes:X509';
	/** The list of dynamic attribute statements for the SAML assertion inherited from app metadata (apps from the OIN) during app creation. There are two types of attribute statements: `EXPRESSION` and `GROUP`. */
	configuredAttributeStatements?: Array<OktaSamlAttributeStatementInput>;
	/** Identifies a specific application resource in an IdP-initiated SSO scenario */
	defaultRelayState?: string;
	/** Identifies the location inside the SAML assertion where the SAML response should be sent */
	destination?: string;
	/** Destination override for CASB configuration. See [CASB config guide](https://help.okta.com/en-us/Content/Topics/Apps/CASB-config-guide.htm). */
	destinationOverride?: string;
	/** Determines the digest algorithm used to digitally sign the SAML assertion and response */
	digestAlgorithm?: 'SHA1' | 'SHA256';
	/** Set to `true` to prompt users for their credentials when a SAML request has the `ForceAuthn` attribute set to `true` */
	honorForceAuthn: boolean;
	/** SAML Issuer ID */
	idpIssuer?: string;
	/** Associates the app with SAML inline hooks. See [the SAML assertion inline hook reference](https://developer.okta.com/docs/reference/saml-hook/). */
	inlineHooks?: Array<OktaSignOnInlineHookInput>;
	participateSlo?: OktaSloParticipateInput;
	/** The location where the app may present the SAML assertion */
	recipient?: string;
	/** Recipient override for CASB configuration. See [CASB config guide](https://help.okta.com/en-us/Content/Topics/Apps/CASB-config-guide.htm). */
	recipientOverride?: string;
	/** Determines whether the SAML request is expected to be compressed */
	requestCompressed: boolean;
	/** Determines whether the SAML authentication response message is digitally signed by the IdP > **Note:** Either (or both) `responseSigned` or `assertionSigned` must be `TRUE`. */
	responseSigned: boolean;
	/** Determines the SAML app session lifetimes with Okta */
	samlAssertionLifetimeSeconds?: number;
	/** Determines the signing algorithm used to digitally sign the SAML assertion and response */
	signatureAlgorithm?: 'RSA_SHA1' | 'RSA_SHA256';
	slo?: OktaSingleLogoutInput;
	spCertificate?: OktaSamlSpCertificateInput;
	/** The issuer ID for the Service Provider. This property appears when SLO is enabled. */
	spIssuer?: string;
	/** Single Sign-On Assertion Consumer Service (ACS) URL */
	ssoAcsUrl?: string;
	/** Assertion Consumer Service (ACS) URL override for CASB configuration. See [CASB config guide](https://help.okta.com/en-us/Content/Topics/Apps/CASB-config-guide.htm). */
	ssoAcsUrlOverride?: string;
	/** Identifies the SAML processing rules. Supported values: */
	subjectNameIdFormat?:
		| 'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress'
		| 'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent'
		| 'urn:oasis:names:tc:SAML:2.0:nameid-format:transient'
		| 'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified'
		| 'urn:oasis:names:tc:SAML:1.1:nameid-format:x509SubjectName';
	/** Template for app user's username when a user is assigned to the app */
	subjectNameIdTemplate?: string;
};

/** Determines if the app supports encrypted assertions */
export type OktaSamlAssertionEncryptionInput = {
	/** Indicates whether Okta encrypts the assertions that it sends to the Service Provider */
	enabled?: boolean;
	/** The encryption algorithm used to encrypt the SAML assertion */
	encryptionAlgorithm?:
		| 'AES128_CBC'
		| 'AES256_CBC'
		| 'AES256_CBC'
		| 'AES256_GCM';
	/** The key transport algorithm used to encrypt the SAML assertion */
	keyTransportAlgorithm?: 'RSA_OAEP' | 'RSA_15';
	/** A list that contains exactly one x509 encoded certificate which Okta uses to encrypt the SAML assertion with */
	x5c?: Array<string>;
};

export type OktaSamlAttributeStatementInput =
	| OktaSamlAttributeStatementExpressionInput
	| OktaSamlAttributeStatementGroupInput;

/** Generic `EXPRESSION` attribute statements */
export type OktaSamlAttributeStatementExpressionInput = {
	/** The name of the attribute in your app. The attribute name must be unique across all user and group attribute statements. */
	name?: string;
	/** The name format of the attribute. Supported values: */
	namespace?:
		| 'urn:oasis:names:tc:SAML:2.0:attrname-format:basic'
		| 'urn:oasis:names:tc:SAML:2.0:attrname-format:uri'
		| 'urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified';
	/** The type of attribute statements object */
	type?: string;
	/** The attribute values (supports [Okta Expression Language](https://developer.okta.com/docs/reference/okta-expression-language/)) */
	values?: Array<string>;
};

/** `GROUP` attribute statements */
export type OktaSamlAttributeStatementGroupInput = {
	/** The operation to filter groups based on `filterValue` */
	filterType?: 'STARTS_WITH' | 'EQUALS' | 'CONTAINS' | 'REGEX';
	/** Filter the groups based on a specific value. */
	filterValue?: string;
	/** The name of the group attribute in your app. The attribute name must be unique across all user and group attribute statements. */
	name?: string;
	/** The name format of the group attribute. Supported values: */
	namespace?:
		| 'urn:oasis:names:tc:SAML:2.0:attrname-format:basic'
		| 'urn:oasis:names:tc:SAML:2.0:attrname-format:uri'
		| 'urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified';
	/** The type of attribute statements object */
	type?: string;
};

/** Federation Trust Credentials for verifying assertions from the IdP and signing requests to the IdP */
export type OktaSamlCredentialsInput = {
	signing?: OktaSamlSigningCredentialsInput;
	trust?: OktaSamlTrustCredentialsInput;
};

/** Determines whether to publish an instance-specific (trust) or organization (shared) ACS endpoint in the SAML metadata */
export type OktaSamlEndpointTypeInput = 'INSTANCE' | 'ORG';

/** SAML 2.0 HTTP binding settings for IdP and SP (Okta) */
export type OktaSamlEndpointsInput = {
	acs?: OktaSamlAcsEndpointInput;
	slo?: OktaSamlSloEndpointInput;
	sso?: OktaSamlSsoEndpointInput;
};

/** SAML 2.0 Name Identifier formats */
export type OktaSamlNameIdFormatInput =
	| 'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress'
	| 'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified'
	| 'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent'
	| 'urn:oasis:names:tc:SAML:2.0:nameid-format:transient';

/** Relay state settings for IdP */
export type OktaSamlRelayStateInput = {
	format?: OktaSamlRelayStateFormatInput;
};

/** The format used to generate the `relayState` in the SAML request. The `FROM_URL` format is used if this value is null. */
export type OktaSamlRelayStateFormatInput = 'FROM_URL' | 'OPAQUE';

/** Algorithm settings used to secure an `<AuthnRequest>` message */
export type OktaSamlRequestAlgorithmInput = {
	digest?: OktaSamlRequestDigestAlgorithmInput;
	signature?: OktaSamlRequestSignatureAlgorithmInput;
};

/** XML Digest Algorithm setting for cryptographically hashing `<AuthnRequest>` messages sent to the IdP > **Note:** This property is ignored when you disable request signatures (`scope` set as `NONE`). */
export type OktaSamlRequestDigestAlgorithmInput = 'SHA-1' | 'SHA-256';

/** XML digital Signature Algorithm settings for signing `<AuthnRequest>` messages sent to the IdP > **Note:** The `algorithm` property is ignored when you disable request signatures (`scope` set as `NONE`). */
export type OktaSamlRequestSignatureAlgorithmInput = {
	algorithm?: OktaSamlSigningAlgorithmInput;
	scope?: OktaProtocolAlgorithmRequestScopeInput;
};

/** Algorithm settings for verifying `<SAMLResponse>` messages and `<Assertion>` elements from the IdP */
export type OktaSamlResponseAlgorithmInput = {
	signature?: OktaSamlResponseSignatureAlgorithmInput;
};

/** XML digital Signature Algorithm settings for verifying `<SAMLResponse>` messages and `<Assertion>` elements from the IdP */
export type OktaSamlResponseSignatureAlgorithmInput = {
	algorithm?: OktaSamlSigningAlgorithmInput;
	scope?: OktaProtocolAlgorithmResponseScopeInput;
};

/** Advanced settings for the SAML 2.0 protocol */
export type OktaSamlSettingsInput = {
	/** Determines if the IdP should persist account linking when the incoming assertion NameID format is `urn:oasis:names:tc:SAML:2.0:nameid-format:persistent` */
	honorPersistentNameId?: boolean;
	nameFormat?: OktaSamlNameIdFormatInput;
	/** Set to `true` to have Okta send a logout request to the upstream IdP when a user signs out of Okta or a downstream app. */
	participateSlo?: boolean;
	/** Determines if the IdP should send the application context as `<OktaAppInstanceId>` and `<OktaAppName>` in the `<saml2p:Extensions>` element of the `<AuthnRequest>` message */
	sendApplicationContext?: boolean;
};

export type OktaSamlSigningAlgorithmInput = 'SHA-1' | 'SHA-256';

/** Key used for signing requests to the IdP */
export type OktaSamlSigningCredentialsInput = {
	kid?: OktaProtocolCredentialsKeyIdInput;
};

/** IdP's `SingleLogoutService` endpoint where Okta sends a `<LogoutRequest>` message */
export type OktaSamlSloEndpointInput = {
	binding?: OktaProtocolEndpointBindingInput;
	/** URL of the binding-specific IdP endpoint where Okta sends a `<LogoutRequest>` */
	url?: string;
};

/** The certificate that Okta uses to validate Single Logout (SLO) requests and responses */
export type OktaSamlSpCertificateInput = {
	/** A list that contains exactly one x509 encoded certificate */
	x5c?: Array<string>;
};

/** IdP's `SingleSignOnService` endpoint where Okta sends an `<AuthnRequest>` message */
export type OktaSamlSsoEndpointInput = {
	binding?: OktaProtocolEndpointBindingInput;
	/** URI reference that indicates the address to which the `<AuthnRequest>` message is sent. The `destination` property is required if request signatures are specified. See [SAML 2.0 Request Algorithm… */
	destination?: string;
	/** URL of the binding-specific endpoint to send an `<AuthnRequest>` message to the IdP. The value of `url` defaults to the same value as the `sso` endpoint if omitted during creation of a new IdP instance. The `url` should be the same value as the `Location` attribute for a published binding in the… */
	url?: string;
};

/** Federation Trust Credentials for verifying assertions from the IdP */
export type OktaSamlTrustCredentialsInput = {
	/** Additional IdP key credential reference to the Okta X.509 signature certificate */
	additionalKids?: Array<OktaProtocolCredentialsKeyIdInput>;
	/** URI that identifies the target Okta IdP instance (SP) for an `<Assertion>` */
	audience?: string;
	/** URI that identifies the issuer (IdP) of a `<SAMLResponse>` message `<Assertion>` element */
	issuer?: string;
	kid?: OktaProtocolCredentialsKeyIdInput;
};

export type OktaSchemeApplicationCredentialsInput =
	OktaApplicationCredentialsInput & {
		password?: OktaPasswordCredentialInput;
		/** Allow users to securely see their password */
		revealPassword?: boolean;
		scheme?: OktaApplicationCredentialsSchemeInput;
		signing?: OktaApplicationCredentialsSigningInput;
		/** Shared username for the app */
		userName?: string;
	};

export type OktaScopeResourceHrefObjectInput = {
	/** Link URI */
	href?: string;
	/** Link name */
	title?: string;
};

/** Indicates whether a device has a screen lock set, and the type or complexity of the screen lock **Note:** This option requires a `screenLockType.include` value. */
export type OktaScreenLockComplexityInput = 'HIGH' | 'LOW' | 'MEDIUM';

export type OktaScreenLockTypeInput = 'BIOMETRIC' | 'NONE' | 'PASSCODE';

export type OktaSecurePasswordStoreApplicationSettingsInput =
	OktaApplicationSettingsInput & {
		app?: OktaSecurePasswordStoreApplicationSettingsApplicationInput;
	};

export type OktaSecurePasswordStoreApplicationSettingsApplicationInput = {
	/** Name of the optional parameter in the sign-in form */
	optionalField1?: string;
	/** Name of the optional value in the sign-in form */
	optionalField1Value?: string;
	/** Name of the optional parameter in the sign-in form */
	optionalField2?: string;
	/** Name of the optional value in the sign-in form */
	optionalField2Value?: string;
	/** Name of the optional parameter in the sign-in form */
	optionalField3?: string;
	/** Name of the optional value in the sign-in form */
	optionalField3Value?: string;
	/** CSS selector for the **Password** field in the sign-in form */
	passwordField: string;
	/** The URL of the sign-in page for this app */
	url: string;
	/** CSS selector for the **Username** field in the sign-in form */
	usernameField: string;
};

/** Security events provider with issuer and JWKS settings for signal ingestion */
export type OktaSecurityEventsProviderSettingsNonSSFCompliantInput = {
	/** Issuer URL */
	issuer: string;
	/** The public URL where the JWKS public key is uploaded */
	jwks_url: string;
};

/** Security events provider with well-known URL setting */
export type OktaSecurityEventsProviderSettingsSSFCompliantInput = {
	/** The published well-known URL of the security events provider (the SSF transmitter) */
	well_known_url: string;
};

/** Determines whether the generated password is the user's Okta password or a randomly generated password */
export type OktaSeedEnumInput = 'OKTA' | 'RANDOM';

/** Okta Support access approval status for self-assigned cases */
export type OktaSelfAssignedStatusInput =
	| 'APPROVED'
	| 'NOT_REQUIRED'
	| 'REQUESTED';

/** Enables or disables users to reset their own password and defines the authenticators and constraints needed to complete the reset */
export type OktaSelfServicePasswordResetActionInput = {
	access?: OktaPolicyAccessInput;
	requirement?: OktaSsprRequirementInput;
	settings?: OktaSsprSettingsInput;
	/** <x-lifecycle class="oie"></x-lifecycle> The type of rule action */
	type?: 'selfServicePasswordReset';
};

/** Describes the current status of a service account */
export type OktaServiceAccountStatusInput =
	| 'ALERT'
	| 'ERROR'
	| 'INFO'
	| 'NO_ISSUES'
	| 'UNSECURED';

/** Describes the detailed status of a service account */
export type OktaServiceAccountStatusDetailInput =
	| 'CREATION_FAILED'
	| 'MISSING_PASSWORD'
	| 'PENDING'
	| 'ROTATED'
	| 'ROTATING'
	| 'ROTATION_FAILED'
	| 'STAGED'
	| 'UNMANAGED'
	| 'VAULTED';

export type OktaSessionIdentityProviderInput = {
	type?: OktaSessionIdentityProviderTypeInput;
};

export type OktaSessionIdentityProviderTypeInput =
	| 'ACTIVE_DIRECTORY'
	| 'FEDERATION'
	| 'LDAP'
	| 'OKTA'
	| 'SOCIAL';

/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Used to control evaluation of the session sign-on policies */
export type OktaSessionViolationDetectionPolicyEvaluationInput = {
	/** When true, the sign-on policies of the session are evaluated */
	enabled?: boolean;
};

/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Specifies the minimum risk score level required to trigger the rule */
export type OktaSessionViolationDetectionRiskScoreConditionInput = {
	/** The minimum risk level to match. */
	minRiskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
};

/** Controls whether to show the Sign in with Okta Verify button on the Sign-In Widget */
export type OktaShowSignInWithOVInput = 'ALWAYS' | 'NEVER';

/** Variant for the Okta sign-in page. You can publish a theme for sign-in page with different combinations of assets. Variants are preset combinations of those assets. > **Note:** For a non-`OKTA_DEFAULT` variant, `primaryColorHex` is used for button background color and `primaryColorContrastHex`… */
export type OktaSignInPageTouchPointVariantInput =
	| 'BACKGROUND_IMAGE'
	| 'BACKGROUND_SECONDARY_COLOR'
	| 'OKTA_DEFAULT';

export type OktaSignOnInlineHookInput = {
	id?: string;
};

/** The request body required for a simulate policy operation */
export type OktaSimulatePolicyBodyInput = {
	/** The application instance ID for a simulate operation */
	appInstance: string;
	policyContext?: OktaPolicyContextInput;
	/** Supported policy types for a simulate operation. The default value, `null`, returns all types. */
	policyTypes?: Array<OktaPolicyTypeSimulationInput>;
};

/** Determines if the app supports Single Logout (SLO) */
export type OktaSingleLogoutInput = {
	/** Whether the application supports SLO */
	enabled?: boolean;
	/** The issuer of the Service Provider that generates the SLO request */
	issuer?: string;
	/** The location where the logout response is sent */
	logoutUrl?: string;
};

/** Determines if the app participates in Single Logout (SLO) */
export type OktaSloParticipateInput = {
	/** Request binding type */
	bindingType?: 'POST' | 'REDIRECT';
	/** Indicates whether the app is allowed to participate in front-channel SLO */
	enabled?: boolean;
	/** URL where Okta sends the logout request */
	logoutRequestUrl?: string;
	/** Determines whether Okta sends the `SessionIndex` elements in the logout request */
	sessionIndexRequired?: boolean;
};

/** - Template translations are optionally provided when you want to localize the SMS messages. Translations are provided as an object that contains `key:value` pairs: the language and the translated Template text. The key portion is a two-letter country code that conforms to [ISO… */
export type OktaSmsTemplateTranslationsInput = Record<string, OktaJsonValue>;

/** Type of the Template */
export type OktaSmsTemplateTypeInput = 'SMS_VERIFY_CODE';

/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle> <x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>The authentication type that's used by your SMTP server */
export type OktaSmtpAuthTypeInput =
	| 'BASIC_SMTP_AUTH'
	| 'OAUTH2_CLIENT_CREDENTIALS'
	| 'OAUTH2_JWT_BEARER_GRANT';

/** Edition of the Splunk Cloud instance */
export type OktaSplunkEditionInput = 'aws' | 'aws_govcloud' | 'gcp';

/** The domain name for your Splunk Cloud instance. Don't include `http` or `https` in the string. For example: `acme.splunkcloud.com` */
export type OktaSplunkHostInput = string;

/** The HEC token for your Splunk Cloud HTTP Event Collector. The token value is set at object creation, but isn't returned. */
export type OktaSplunkTokenInput = string;

/** Defines the authenticators permitted for the initial authentication step of password recovery */
export type OktaSsprPrimaryRequirementInput = {
	/** Constraints on the values specified in the `methods` array. Specifying a constraint limits methods to specific authenticator(s). Currently, Google OTP is the only accepted constraint. */
	methodConstraints?: Array<OktaAuthenticatorMethodConstraintInput>;
	/** Authenticator methods allowed for the initial authentication step of password recovery. Method `otp` requires a constraint limiting it to a Google authenticator. */
	methods?: Array<'push' | 'sms' | 'voice' | 'email' | 'otp'>;
};

/** <x-lifecycle class="oie"></x-lifecycle> Describes the initial and secondary authenticator requirements a user needs to reset their password */
export type OktaSsprRequirementInput = {
	/** Determines which authentication requirements a user needs to perform self-service operations. `AUTH_POLICY` defers conditions and authentication requirements to the [Okta account management policy](https://developer.okta.com/docs/guides/okta-account-management-policy/main/). `LEGACY` refers to… */
	accessControl?: 'AUTH_POLICY' | 'LEGACY';
	primary?: OktaSsprPrimaryRequirementInput;
	stepUp?: OktaSsprStepUpRequirementInput;
};

/** <x-lifecycle class="oie"></x-lifecycle> Describes other behavioral settings that apply to the self-service password reset (SSPR) process */
export type OktaSsprSettingsInput = {
	/** <x-lifecycle class="oie"></x-lifecycle> Controls whether a user can receive a password recovery email at their profile email address even if they haven't enrolled email as an authenticator. * `true`: Email appears as a recovery option during password reset and account unlock for users without an… */
	allowRecoveryEmailWithoutEnrollment?: boolean | null;
};

/** Defines the secondary authenticators needed for password reset if `required` is true. The following are three valid configurations: * `required`=false * `required`=true with no methods to use any SSO authenticator * `required`=true with `security_question` as the method */
export type OktaSsprStepUpRequirementInput = {
	/** Authenticator methods required for secondary authentication step of password recovery. Specify this value only when `required` is true and `security_question` is permitted for the secondary authentication. */
	methods?: Array<'security_question'>;
	required?: boolean;
};

/** Contains information about the intended SET delivery method by the receiver */
export type OktaStreamConfigurationDeliveryInput = {
	/** The HTTP authorization header that's included for each HTTP POST request */
	authorization_header?: string | null;
	/** The target endpoint URL where the transmitter delivers the SET using HTTP POST requests */
	endpoint_url: string;
	/** The delivery method that the transmitter uses for delivering a SET */
	method:
		| 'https://schemas.openid.net/secevent/risc/delivery-method/push'
		| 'urn:ietf:rfc:8935';
};

export type OktaSwaApplicationSettingsInput = OktaApplicationSettingsInput & {
	app?: OktaSwaApplicationSettingsApplicationInput;
};

export type OktaSwaApplicationSettingsApplicationInput = {
	/** CSS selector for the **Sign-In** button in the sign-in form (for SWA apps with the `template_swa` app name definition) */
	buttonField: string;
	/** CSS selector for the **Sign-In** button in the sign-in form (for three-field SWA apps with the `template_swa3field` app name definition) */
	buttonSelector?: string;
	/** Enter the CSS selector for the extra field (for three-field SWA apps with the `template_swa3field` app name definition). */
	extraFieldSelector?: string;
	/** Enter the value for the extra field in the form (for three-field SWA apps with the `template_swa3field` app name definition). */
	extraFieldValue?: string;
	/** A regular expression that further restricts targetURL to the specified regular expression */
	loginUrlRegex?: string;
	/** CSS selector for the **Password** field in the sign-in form (for SWA apps with the `template_swa` app name definition) */
	passwordField: string;
	/** CSS selector for the **Password** field in the sign-in form (for three-field SWA apps with the `template_swa3field` app name definition) */
	passwordSelector?: string;
	/** The URL of the sign-in page for this app (for three-field SWA apps with the `template_swa3field` app name definition) */
	targetURL?: string;
	/** The URL of the sign-in page for this app (for SWA apps with the `template_swa` app name definition) */
	url: string;
	/** CSS selector for the **Username** field in the sign-in form (for SWA apps with the `template_swa` app name definition) */
	usernameField: string;
	/** CSS selector for the **Username** field in the sign-in form (for three-field SWA apps with the `template_swa3field` app name definition) */
	userNameSelector?: string;
};

export type OktaTelephonyRequestDataInput = {
	context?: {
		request?: OktaInlineHookRequestObjectInput;
	};
	/** Message profile specifies information about the telephony (sms/voice) message to be sent to the Okta user */
	messageProfile?: {
		/** Default or Okta org configured sms or voice message template */
		msgTemplate?: string;
		/** The Okta's user's phone number */
		phoneNumber?: string;
		/** The time when OTP expires */
		otpExpires?: string;
		/** The channel for OTP delivery - SMS or voice */
		deliveryChannel?: string;
		/** The OTP code requested by the Okta user */
		otpCode?: string;
		/** The locale associated with the Okta user */
		locale?: string;
	};
	/** User profile specifies information about the Okta user */
	userProfile?: {
		/** The user's first name */
		firstName?: string;
		/** The user's last name */
		lastName?: string;
		/** The user's Okta login */
		login?: string;
		/** The user's Okta user ID */
		userId?: string;
	};
};

/** A time duration specified as an [ISO 8601 duration](https://en.wikipedia.org/wiki/ISO_8601#Durations). */
export type OktaTimeDurationInput = string;

export type OktaTokenAuthorizationServerPolicyRuleActionInput = {
	/** Lifetime of the access token in minutes. The minimum is five minutes. The maximum is one day. */
	accessTokenLifetimeMinutes?: number;
	inlineHook?: OktaTokenAuthorizationServerPolicyRuleActionInlineHookInput;
	/** Lifetime of the refresh token is the minimum access token lifetime. */
	refreshTokenLifetimeMinutes?: number;
	/** Timeframe when the refresh token is valid. The minimum is 10 minutes. The maximum is five years (2,628,000 minutes). */
	refreshTokenWindowMinutes?: number;
};

export type OktaTokenAuthorizationServerPolicyRuleActionInlineHookInput = {
	id?: string;
};

/** Details of the token request */
export type OktaTokenProtocolRequestInput = {
	/** The ID of the client associated with the token */
	client_id?: string;
	grant_type?: OktaGrantTypeInput;
	/** Specifies the callback location where the authorization was sent */
	redirect_uri?: string;
	/** The authorization response mode */
	response_mode?: 'form_post' | 'fragment' | 'okta_post_message' | 'query';
	/** The authorization response type */
	response_type?: 'code' | 'id_token' | 'token' | 'none';
	/** The scopes requested */
	scope?: string;
	state?: string;
};

/** Unique name for the trusted origin */
export type OktaTrustedOriginNameInput = string;

/** Unique origin URL for the trusted origin. The supported schemes for this attribute are HTTP, HTTPS, FTP, Ionic 2, and Capacitor. */
export type OktaTrustedOriginOriginInput = string;

export type OktaTrustedOriginScopeInput = {
	/** The allowed Okta apps for the trusted origin scope */
	allowedOktaApps?: Array<OktaIframeEmbedScopeAllowedAppsInput>;
	type?: OktaTrustedOriginScopeTypeInput;
};

/** The scope type. Supported values: When you use `IFRAME_EMBED` as the scope type, leave the `allowedOktaApps` property empty to allow iFrame embedding of only Okta sign-in pages. Include `OKTA_ENDUSER` as a value for the `allowedOktaApps` property to allow iFrame embedding of both Okta sign-in… */
export type OktaTrustedOriginScopeTypeInput =
	| 'CORS'
	| 'IFRAME_EMBED'
	| 'REDIRECT';

/** Array of scope types that this trusted origin is used for */
export type OktaTrustedOriginScopesInput = Array<OktaTrustedOriginScopeInput>;

/** Specifies the configuration of an input field on an enrollment form */
export type OktaUIElementInput = {
	/** Label name for the UI element */
	label?: string;
	/** UI Schema element options object */
	options?: {
		/** Specifies how the input appears */
		format?:
			| 'text'
			| 'radio'
			| 'select'
			| 'checkbox'
			| 'radio_yes_no'
			| 'radio_true_false';
	};
	/** Specifies the property bound to the input field. It must follow the format `#/properties/PROPERTY_NAME` where `PROPERTY_NAME` is a variable name for an attribute in `profile editor`. */
	scope?: string;
	/** Specifies the relationship between this input element and `scope`. The `Control` value specifies that this input controls the value represented by `scope`. */
	type?: string;
};

/** Properties of the UI schema */
export type OktaUISchemaObjectInput = {
	/** Specifies the button label for the `Submit` button at the bottom of the enrollment form */
	buttonLabel?: string;
	elements?: Array<OktaUIElementInput>;
	/** Specifies the label at the top of the enrollment form under the logo */
	label?: string;
	/** Specifies the type of layout */
	type?: string;
};

/** Specifies a set of users to be included or excluded */
export type OktaUserConditionInput = {
	/** Users to be excluded */
	exclude?: Array<string>;
	/** Users to be included */
	include?: Array<string>;
};

/** Specifies primary authentication and recovery credentials for a user. Credential types and requirements vary depending on the provider and security policy of the org. */
export type OktaUserCredentialsInput = {
	password?: OktaPasswordCredentialInput;
	provider?: OktaAuthenticationProviderInput;
	recovery_question?: OktaRecoveryQuestionCredentialInput;
};

/** Specifies primary authentication and recovery credentials for a user. Credential types and requirements vary depending on the provider and security policy of the org. */
export type OktaUserCredentialsWritableInput = {
	password?: OktaPasswordCredentialInput;
	provider?: OktaAuthenticationProviderWritableInput;
	recovery_question?: OktaRecoveryQuestionCredentialInput;
};

export type OktaUserFactorCallProfileInput = {
	/** Extension of the associated `phoneNumber` */
	phoneExtension?: string | null;
	/** Phone number of the factor. Format phone numbers to use the [E.164 standard](https://www.itu.int/rec/T-REC-E.164/). */
	phoneNumber?: string;
};

export type OktaUserFactorEmailProfileInput = {
	/** Email address of the user. This must be either the primary or secondary email address associated with the Okta user account. */
	email?: string;
};

export type OktaUserFactorLinksInput = OktaLinksActivateInput &
	OktaLinksCancelInput &
	OktaLinksDeactivateInput &
	OktaLinksEnrollInput &
	OktaLinksFactorInput &
	OktaLinksPollInput &
	OktaLinksQrcodeInput &
	OktaLinksQuestionsInput &
	OktaLinksResendInput &
	OktaLinksSendInput &
	OktaLinksSelfInput &
	OktaLinksUserFactorsInput &
	OktaLinksVerifyInput;

/** OTP for the current time window */
export type OktaUserFactorPassCodeInput = string;

export type OktaUserFactorPushProfileInput = {
	/** ID for the factor credential */
	credentialId?: string;
	/** Token used to identify the device */
	deviceToken?: string;
	/** Type of device */
	deviceType?: string;
	/** Name of the device */
	name?: string;
	/** OS version of the associated device */
	platform?: string;
	/** Installed version of Okta Verify */
	version?: string;
};

export type OktaUserFactorSMSProfileInput = {
	/** Phone number of the factor. You should format phone numbers to use the [E.164 standard](https://www.itu.int/rec/T-REC-E.164/). */
	phoneNumber?: string;
};

export type OktaUserFactorSecurityQuestionProfileInput = {
	/** Answer to the question */
	answer?: string;
	/** Unique key for the question */
	question?:
		| 'disliked_food'
		| 'name_of_first_plush_toy'
		| 'first_award'
		| 'favorite_security_question'
		| 'favorite_toy'
		| 'first_computer_game'
		| 'favorite_movie_quote'
		| 'first_sports_team_mascot'
		| 'first_music_purchase'
		| 'favorite_art_piece'
		| 'grandmother_favorite_desert'
		| 'first_thing_cooked'
		| 'childhood_dream_job'
		| 'first_kiss_location'
		| 'place_where_significant_other_was_met'
		| 'favorite_vacation_location'
		| 'new_years_two_thousand'
		| 'favorite_speaker_actor'
		| 'favorite_book_movie_character'
		| 'favorite_sports_player';
};

/** Status of the factor */
export type OktaUserFactorStatusInput =
	| 'ACTIVE'
	| 'DISABLED'
	| 'ENROLLED'
	| 'EXPIRED'
	| 'INACTIVE'
	| 'NOT_SETUP'
	| 'PENDING_ACTIVATION';

export type OktaUserFactorTokenHOTPProfileInput = {
	/** Unique secret key used to generate the OTP */
	sharedSecret?: string;
};

export type OktaUserFactorTokenProfileInput = {
	/** ID for the factor credential */
	credentialId?: string;
};

export type OktaUserFactorTokenVerifyRSAInput = {
	/** OTP for the current time window */
	passCode?: string;
};

export type OktaUserFactorTokenVerifySymantecInput = {
	/** OTP for the next time window */
	nextPassCode?: number;
	/** OTP for the current time window */
	passCode?: string;
};

/** Type of factor */
export type OktaUserFactorTypeInput =
	| 'call'
	| 'email'
	| 'push'
	| 'question'
	| 'signed_nonce'
	| 'sms'
	| 'token'
	| 'token:hardware'
	| 'token:hotp'
	| 'token:software:totp'
	| 'u2f'
	| 'web'
	| 'webauthn';

export type OktaUserFactorU2FProfileInput = {
	/** ID for the factor credential */
	credentialId?: string;
};

export type OktaUserFactorWebAuthnProfileInput = {
	/** Human-readable name of the authenticator > **Note:** This name is set from the AAGUID metadata during enrollment. It can't be changed in the Admin Console or by using any Okta APIs. */
	authenticatorName?: string;
	/** ID for the factor credential */
	credentialId?: string;
};

export type OktaUserFactorWebProfileInput = {
	/** ID for the factor credential */
	credentialId?: string;
};

/** Specifies the details of the patterns to match against */
export type OktaUserIdentifierConditionEvaluatorPatternInput = {
	matchType?: OktaUserIdentifierMatchTypeInput;
	/** The regular expression or simple match string */
	value?: string;
};

/** The type of pattern. For regex, use `EXPRESSION`. */
export type OktaUserIdentifierMatchTypeInput =
	| 'CONTAINS'
	| 'EQUALS'
	| 'EXPRESSION'
	| 'STARTS_WITH'
	| 'SUFFIX';

/** Specifies a user identifier condition to match on */
export type OktaUserIdentifierPolicyRuleConditionInput = {
	/** The name of the profile attribute to match against. Only used when type is `ATTRIBUTE`. */
	attribute?: string;
	patterns?: Array<OktaUserIdentifierConditionEvaluatorPatternInput>;
	type?: OktaUserIdentifierTypeInput;
};

/** What to match against, either user ID or an attribute in the user's Okta profile. */
export type OktaUserIdentifierTypeInput = 'ATTRIBUTE' | 'IDENTIFIER';

export type OktaUserImportRequestDataInput = {
	/** The object that specifies the default action Okta is set to take */
	action?: {
		/** The current default action that results when Okta imports a user. The two possible values are `CREATE_USER` and `LINK_USER`. You can change the action that is taken by means of the commands object you return. */
		result?: 'CREATE_USER' | 'LINK_USER';
	};
	/** The app user profile being imported */
	appUser?: {
		/** Provides the name-value pairs of the attributes contained in the app user profile of the user who is being imported. You can change the values of attributes in the user's app profile by means of the `commands` object you return. If you change attributes in the app profile, they then flow through… */
		profile?: { [key: string]: string };
	};
	context?: {
		/** An array of user profile attributes that are in conflict */
		conflicts?: Array<string>;
		/** Details of the app from which the user is being imported */
		application?: {
			/** The app name */
			name?: string;
			/** The app ID */
			id?: string;
			/** The user-defined display name for the app */
			label?: string;
			/** The status of the app */
			status?: 'ACTIVE' | 'INACTIVE';
		};
		/** The details of the running import job */
		job?: {
			/** The ID number of the import job */
			id?: string;
			/** The type of import job */
			type?: string;
		};
		/** The list of Okta users currently matched to the app user based on import matching. There can be more than one match. */
		matches?: Array<string>;
		/** The list of any policies that apply to the import matching */
		policy?: Array<string>;
	};
	/** Provides information on the Okta user profile currently set to be used for the user who is being imported, based on the matching rules and attribute mappings that were applied. */
	user?: {
		/** The `data.user.profile` contains the name-value pairs of the attributes in the user profile. If the user has been matched to an existing Okta user, a `data.user.id` object is included, containing the unique identifier of the Okta user profile. You can change the values of the attributes by means… */
		profile?: { [key: string]: string };
	};
};

export type OktaUserNextLoginInput = 'changePassword';

/** Specifies the default and custom profile properties for a user. The default user profile is based on the [System for Cross-domain Identity Management: Core Schema](https://datatracker.ietf.org/doc/html/rfc7643). The only permitted customizations of the default profile are to update permissions,… */
export type OktaUserProfileInput = {
	/** The city or locality of the user's address (`locality`) */
	city?: string | null;
	/** Name of the cost center assigned to a user */
	costCenter?: string | null;
	/** The country name component of the user's address (`country`). For validation, see [ISO 3166-1 alpha 2 "short" code format](https://datatracker.ietf.org/doc/html/draft-ietf-scim-core-schema-22#ref-ISO3166). */
	countryCode?: string | null;
	/** Name of the user's department */
	department?: string;
	/** Name of the user suitable for display to end users */
	displayName?: string | null;
	/** Name of the user's division */
	division?: string | null;
	/** The primary email address of the user. For validation, see [RFC 5322 Section 3.2.3](https://datatracker.ietf.org/doc/html/rfc5322#section-3.2.3). */
	email?: string;
	/** The organization or company assigned unique identifier for the user */
	employeeNumber?: string;
	/** Given name of the user (`givenName`) */
	firstName?: string | null;
	/** Honorific prefix(es) of the user, or title in most Western languages */
	honorificPrefix?: string | null;
	/** Honorific suffix(es) of the user */
	honorificSuffix?: string | null;
	/** The family name of the user (`familyName`) */
	lastName?: string | null;
	/** The user's default location for purposes of localizing items such as currency, date time format, numerical representations, and so on. A locale value is a concatenation of the ISO 639-1 two-letter language code, an underscore, and the ISO 3166-1 two-letter country code. For example, en_US… */
	locale?: string;
	/** The unique identifier for the user (`username`). For validation, see [Login pattern validation](https://developer.okta.com/docs/reference/api/schemas/#login-pattern-validation). Every user within your Okta org must have a unique identifier for a login. This constraint applies to all users you… */
	login?: string;
	/** The `displayName` of the user's manager */
	manager?: string | null;
	/** The `id` of the user's manager */
	managerId?: string | null;
	/** The middle name of the user */
	middleName?: string | null;
	/** The mobile phone number of the user */
	mobilePhone?: string | null;
	/** The casual way to address the user in real life */
	nickName?: string | null;
	/** Name of the the user's organization */
	organization?: string | null;
	/** Mailing address component of the user's address */
	postalAddress?: string | null;
	/** The user's preferred written or spoken language. For validation, see [RFC 7231 Section 5.3.5](https://datatracker.ietf.org/doc/html/rfc7231#section-5.3.5). */
	preferredLanguage?: string | null;
	/** The primary phone number of the user such as a home number */
	primaryPhone?: string | null;
	/** The URL of the user's online profile. For example, a web page. See [URL](https://datatracker.ietf.org/doc/html/rfc1808). */
	profileUrl?: string | null;
	/** The secondary email address of the user typically used for account recovery. For validation, see [RFC 5322 Section 3.2.3](https://datatracker.ietf.org/doc/html/rfc5322#section-3.2.3). */
	secondEmail?: string | null;
	/** The state or region component of the user's address (`region`) */
	state?: string | null;
	/** The full street address component of the user's address */
	streetAddress?: string | null;
	/** The user's time zone */
	timezone?: string | null;
	/** The user's title, such as Vice President */
	title?: string | null;
	/** The property used to describe the organization-to-user relationship, such as employee or contractor > **Note:** The `userType` property is a standard string attribute and should be treated as a descriptive label rather than a functional setting. Unlike a user's assigned user… */
	userType?: string | null;
	/** The ZIP code or postal code component of the user's address (`postalCode`) */
	zipCode?: string | null;
};

export type OktaUserResourceHrefObjectInput = {
	/** Link URI */
	href?: string;
	/** Link name */
	title?: string;
};

export type OktaUserSchemaAttributeInput = {
	/** If specified, assigns the value as the default value for the custom attribute. This is a nullable property. If you don't specify a value for this custom attribute during user creation or update, the `default` is used instead of setting the value to `null` or empty. */
	default?:
		| string
		| boolean
		| number
		| Array<OktaJsonValue>
		| Record<string, OktaJsonValue>;
	/** Description of the property */
	description?: string;
	/** Enumerated value of the property. The value of the property is limited to one of the values specified in the enum definition. The list of values for the enum must consist of unique elements. */
	enum?: Array<string | number> | null;
	/** Name of the property as it exists in an external application **NOTE**: When you add a custom property, only Identity Provider app user schemas require `externalName` to be included in the request body. If an existing custom Identity Provider app user schema property has an empty `externalName`,… */
	externalName?: string;
	/** Namespace from the external application */
	externalNamespace?: string;
	/** Identifies the type of data represented by the string */
	format?: OktaUserSchemaAttributeFormatInput;
	/** Identifies where the property is mastered */
	master?: OktaUserSchemaAttributeMasterInput;
	/** Maximum character length of a string property */
	maxLength?: number | null;
	/** Minimum character length of a string property */
	minLength?: number | null;
	/** Defines the mutability of the property */
	mutability?: OktaUserSchemaAttributeMutabilityStringInput;
	/** Non-empty array of valid JSON schemas. The `oneOf` key is only supported in conjunction with `enum` and provides a mechanism to return a display name for the `enum` value.<br> Each schema has the following format: ``` { "const": "enumValue", "title": "display name" } ``` When `enum` is used in… */
	oneOf?: Array<OktaUserSchemaAttributeEnumInput> | null;
	/** For `string` property types, specifies the regular expression used to validate the property */
	pattern?: string;
	/** Access control permissions for the property */
	permissions?: Array<OktaUserSchemaAttributePermissionInput> | null;
	/** Determines whether the property is required */
	required?: boolean | null;
	scope?: OktaUserSchemaAttributeScopeInput;
	/** User-defined display name for the property */
	title?: string;
	/** Type of property */
	type?: OktaUserSchemaAttributeTypeInput;
	/** Determines whether property values must be unique */
	unique?: boolean | null;
};

export type OktaUserSchemaAttributeEnumInput = {
	/** The enumerated value */
	const?: string;
	/** The display label for the enumerated value */
	title?: string;
};

export type OktaUserSchemaAttributeFormatInput =
	| 'country-code'
	| 'date-time'
	| 'email'
	| 'encrypted'
	| 'hashed'
	| 'language-code'
	| 'locale'
	| 'ref-id'
	| 'timezone'
	| 'uri';

export type OktaUserSchemaAttributeItemsInput = {
	enum?: Array<string>;
	oneOf?: Array<OktaUserSchemaAttributeEnumInput>;
	type?: string;
};

export type OktaUserSchemaAttributeMasterInput = {
	priority?: Array<OktaUserSchemaAttributeMasterPriorityInput>;
	type?: OktaUserSchemaAttributeMasterTypeInput;
} | null;

export type OktaUserSchemaAttributeMasterPriorityInput = {
	type?: string;
	value?: string;
};

export type OktaUserSchemaAttributeMasterTypeInput =
	| 'OKTA'
	| 'OVERRIDE'
	| 'PROFILE_MASTER';

export type OktaUserSchemaAttributeMutabilityStringInput =
	| 'IMMUTABLE'
	| 'READ_ONLY'
	| 'READ_WRITE'
	| 'WRITE_ONLY';

export type OktaUserSchemaAttributePermissionInput = {
	/** Determines whether the principal can view or modify the property */
	action?: string;
	/** Security principal */
	principal?: string;
};

export type OktaUserSchemaAttributeScopeInput = 'NONE' | 'SELF';

export type OktaUserSchemaAttributeTypeInput =
	| 'array'
	| 'boolean'
	| 'integer'
	| 'number'
	| 'string';

/** All Okta-defined profile properties are defined in a profile subschema with the resolution scope `#base`. You can't modify these properties, except to update permissions, to change the nullability of `firstName` and `lastName`, or to specify a pattern for `login`. They can't be removed. The base… */
export type OktaUserSchemaBaseInput = {
	/** The `#base` object properties */
	properties?: OktaUserSchemaBasePropertiesInput;
};

export type OktaUserSchemaBasePropertiesInput = {
	/** City or locality component of the user's address (`locality`) */
	city?: OktaUserSchemaAttributeInput;
	/** Name of a cost center assigned to the user */
	costCenter?: OktaUserSchemaAttributeInput;
	/** Country name component of the user's address (`country`.) This property uses [ISO 3166-1 alpha 2 "short" code format](https://tools.ietf.org/html/draft-ietf-scim-core-schema-22#ref-ISO3166). */
	countryCode?: OktaUserSchemaAttributeInput;
	/** Name of the user's department */
	department?: OktaUserSchemaAttributeInput;
	/** Name of the user, suitable for display to end users */
	displayName?: OktaUserSchemaAttributeInput;
	/** Name of the user's division */
	division?: OktaUserSchemaAttributeInput;
	/** Primary email address of the user. This property is formatted according to [RFC 5322 Section 3.2.3](https://datatracker.ietf.org/doc/html/rfc5322#section-3.2.3). */
	email?: OktaUserSchemaAttributeInput;
	/** Organization or company assigned unique identifier for the user */
	employeeNumber?: OktaUserSchemaAttributeInput;
	/** Given name of the user (`givenName`) */
	firstName?: OktaUserSchemaAttributeInput;
	/** Honorific prefix(es) of the user or title in most Western languages */
	honorificPrefix?: OktaUserSchemaAttributeInput;
	/** Honorific suffix(es) of the user */
	honorificSuffix?: OktaUserSchemaAttributeInput;
	/** Family name of the user (`familyName`) */
	lastName?: OktaUserSchemaAttributeInput;
	/** User's default location for purposes of localizing items such as currency, date time format, numerical representations, and so on. A locale value is a concatenation of the ISO 639-1 two-letter language code, an underscore, and the ISO 3166-1 two-letter country code. For example: `en_US`… */
	locale?: OktaUserSchemaAttributeInput;
	/** Unique identifier for the user (`userName`) The login property is validated according to its pattern attribute, which is a string. By default, the attribute is null. When the attribute is null, the username is required to be formatted as an email address as defined by [RFC 6531 Section… */
	login?: OktaUserSchemaAttributeInput;
	/** The `displayName` of the user's manager */
	manager?: OktaUserSchemaAttributeInput;
	/** The `id` of the user's manager */
	managerId?: OktaUserSchemaAttributeInput;
	/** Middle name(s) of the user */
	middleName?: OktaUserSchemaAttributeInput;
	/** Mobile phone number of the user */
	mobilePhone?: OktaUserSchemaAttributeInput;
	/** Casual way to address the user in real life */
	nickName?: OktaUserSchemaAttributeInput;
	/** Name of the user's organization */
	organization?: OktaUserSchemaAttributeInput;
	/** Mailing address component of the user's address */
	postalAddress?: OktaUserSchemaAttributeInput;
	/** User's preferred written or spoken languages. This property is formatted according to [RFC 7231 Section 5.3.5](https://tools.ietf.org/html/rfc7231#section-5.3.5). */
	preferredLanguage?: OktaUserSchemaAttributeInput;
	/** Primary phone number of the user, such as home number */
	primaryPhone?: OktaUserSchemaAttributeInput;
	/** URL of the user's online profile (for example, a web page.) This property is formatted according to the [Relative Uniform Resource Locators specification](https://tools.ietf.org/html/draft-ietf-scim-core-schema-22#ref-ISO3166). */
	profileUrl?: OktaUserSchemaAttributeInput;
	/** Secondary email address of the user typically used for account recovery. This property is formatted according to [RFC 5322 Section 3.2.3](https://datatracker.ietf.org/doc/html/rfc5322#section-3.2.3). */
	secondEmail?: OktaUserSchemaAttributeInput;
	/** State or region component of the user's address (`region`) */
	state?: OktaUserSchemaAttributeInput;
	/** Full street address component of the user's address */
	streetAddress?: OktaUserSchemaAttributeInput;
	/** User's time zone. This property is formatted according to the [IANA Time Zone database format](https://tools.ietf.org/html/rfc6557). */
	timezone?: OktaUserSchemaAttributeInput;
	/** User's title, such as "Vice President" */
	title?: OktaUserSchemaAttributeInput;
	/** Used to describe the organization to the user relationship such as "Employee" or "Contractor". **Note:** The `userType` field is an arbitrary string value and isn't related to the newer [User Types](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/UserType/) feature. */
	userType?: OktaUserSchemaAttributeInput;
	/** ZIP code or postal code component of the user's address (`postalCode`) */
	zipCode?: OktaUserSchemaAttributeInput;
};

export type OktaUserSchemaDefinitionsInput = {
	base?: OktaUserSchemaBaseInput;
	custom?: OktaUserSchemaPublicInput;
};

export type OktaUserSchemaPropertiesInput = {
	profile?: OktaUserSchemaPropertiesProfileInput;
};

export type OktaUserSchemaPropertiesProfileInput = {
	allOf?: Array<OktaUserSchemaPropertiesProfileItemInput>;
};

export type OktaUserSchemaPropertiesProfileItemInput = {
	$ref?: string;
};

/** All custom profile properties are defined in a profile subschema with the resolution scope `#custom`. > **Notes:** > * When you refer to custom profile attributes that differ only by case, name collisions occur. This includes naming custom profile attributes the same as base profile attributes,… */
export type OktaUserSchemaPublicInput = {
	/** The `#custom` object properties */
	properties?: { [key: string]: OktaUserSchemaAttributeInput };
};

/** <x-lifecycle class="oie"></x-lifecycle> Specifies which user types to include and/or exclude */
export type OktaUserTypeConditionInput = {
	/** The user types to exclude */
	exclude: Array<string>;
	/** The user types to include */
	include: Array<string>;
};

export type OktaUserTypeLinksInput = OktaLinksSelfInput & {
	schema?: OktaHrefObjectInput & OktaJsonValue;
};

/** User verification settings for enrollment. This setting controls the user verification requirement during the enrollment of a new credential. It determines whether the authenticator requires verification when a user is registering their device or credential. */
export type OktaUserVerificationEnumEnrollmentInput =
	| 'DISCOURAGED'
	| 'PREFERRED'
	| 'REQUIRED';

/** User verification settings for verification. This setting controls the user verification requirement during authentication (verification). It determines whether the authenticator requires user verification when a user signs in with an already-registered credential. For verification, the value… */
export type OktaUserVerificationEnumForVerifyInput =
	| 'DISCOURAGED'
	| 'PREFERRED'
	| 'REQUIRED';

export type OktaUsersLinkInput = OktaHrefObjectInput & OktaJsonValue;

/** The method used to verify a user */
export type OktaVerificationMethodInput = {
	type?: OktaPolicyRuleVerificationMethodTypeInput;
};

/** The version specified as a [Semantic Version](https://semver.org/). This value can be a wildcard (`*`), a major version range (for example, `^2`), a major-only version (for example, `7`), or a specific `Major.Minor` version (for example, `5.15`). */
export type OktaVersionInput = string;

/** Method attachment */
export type OktaWebAuthnAttachmentEnumInput = 'ANY' | 'BUILT_IN' | 'ROAMING';

/** Credential response object for enrolled credential details, along with enrollment and key identifiers to associate the credential */
export type OktaWebAuthnCredResponseInput = {
	/** ID for a WebAuthn preregistration factor in Okta */
	authenticatorEnrollmentId?: string;
	/** Encrypted JSON Web Encryption (JWE) of the credential response from the fulfillment provider */
	credResponseJwe?: string;
};

/** The [RP ID](https://www.w3.org/TR/webauthn/#relying-party-identifier) object for WebAuthn configuration > **Note:** Changing the RP ID `domain` invalidates all existing passkeys for all users. You must notify your users that they need to re-enroll their passkeys if you replace an existing RP ID. */
export type OktaWebAuthnRpIdInput = {
	domain?: OktaWebAuthnRpIdDomainInput;
	/** Indicates whether the RP ID is active and is used for WebAuthn operations. It can only be set to `true` once the `validationStatus` of the `domain` object is `VERIFIED`. `enabled` can only be `true` for this same `domain`. Its value must be `false` to be able to configure the `domain`. */
	enabled?: boolean;
};

/** The RP domain object for the WebAuthn configuration */
export type OktaWebAuthnRpIdDomainInput = {
	dnsRecord?: OktaJsonValue & OktaDNSRecordAuthenticatorsInput;
	/** The [RP ID](https://www.w3.org/TR/webauthn/#relying-party-identifier) domain value to be used for all WebAuthn operations. If it isn't specified, the `domain` object isn't included in the request, and the domain value defaults to the domain of the current page (the domain of your org or a custom… */
	name?: string;
};

/** Indicates whether syncable passkeys are allowed. When enabled, users can register passkeys that are synchronized across their devices by using platform-specific mechanisms (such as iCloud Keychain for Apple devices or Google Password Manager for Android devices). */
export type OktaWebAuthnSettingAllowSyncablePasskeysInput = boolean;

/** Indicates whether certificate-based attestation validation is enabled. When enabled, the authenticator's attestation certificate is validated against known root certificates (custom AAGUIDs with associated certificates or the [FIDO Metadata Service](https://fidoalliance.org/metadata/)) to ensure… */
export type OktaWebAuthnSettingCertBasedAttestationValidationInput = boolean;

/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle></x-lifecycle-container>Enables the passkeys autofill UI to display available WebAuthn discoverable credentials ("resident key") from the Sign-In Widget username field */
export type OktaWebAuthnSettingEnableAutofillUIInput = boolean;

/** Indicates whether the authenticator is required to be [Federal Information Processing Standards (FIPS)](https://csrc.nist.gov/glossary/term/federal_information_processing_standard) compliant */
export type OktaWebAuthnSettingFipsCompliantInput = boolean;

/** Indicates whether the authenticator is required to store the private key on a hardware component */
export type OktaWebAuthnSettingHardwareProtectedInput = boolean;

/** Resident key requirement setting. Okta recommends using only `REQUIRED` or `DISCOURAGED` to make the requirement preference explicit. Using `PREFERRED` can sometimes lead to unpredictable behavior depending on the client platform and authenticator capabilities. */
export type OktaWebAuthnSettingResidentKeyRequirementInput =
	| 'DISCOURAGED'
	| 'PREFERRED'
	| 'REQUIRED';

/** Indicates if the **Sign in with a Passkey** button on the Sign-In Widget is shown. */
export type OktaWebAuthnSettingShowSignInWithAPasskeyButtonInput = boolean;

/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>The Sign-In Widget configuration object containing branding, features, theme tokens, and other customization settings. */
export type OktaWidgetConfigurationInput = {
	assets?: {
		baseUrl?: string;
	};
	/** Brand name displayed on the widget */
	brandName?: string;
	/** Color customizations for the Sign-In Widget */
	colors?: {
		/** Primary brand color (hex value, e.g. "#1662dd") */
		brand?: string;
	};
	features?: {
		router?: boolean;
		securityImage?: boolean;
		rememberMe?: boolean;
		autoPush?: boolean;
		smsRecovery?: boolean;
		callRecovery?: boolean;
		emailRecovery?: boolean;
		webauthn?: boolean;
		selfServiceUnlock?: boolean;
		multiOptionalFactorEnroll?: boolean;
		deviceFingerprinting?: boolean;
		hideSignOutLinkInMFA?: boolean;
		hideBackToSignInForReset?: boolean;
		customExpiredPassword?: boolean;
		registration?: boolean;
		idpDiscovery?: boolean;
		passwordlessAuth?: boolean;
		showPasswordToggleOnSignInPage?: boolean;
		trackTypingPattern?: boolean;
		redirectByFormSubmit?: boolean;
		sameDeviceOVEnrollmentEnabled?: boolean;
		useDeviceFingerprintForSecurityImage?: boolean;
		showPasswordRequirementsAsHtmlList?: boolean;
		mfaOnlyFlow?: boolean;
	};
	hcaptcha?: {
		scriptSource?: string;
		scriptParams?: { [key: string]: string };
	};
	helpLinks?: {
		help?: string;
		forgotPassword?: string;
		factorPage?: {
			text: string;
			href: string;
			target?: string;
		};
		unlock?: string;
		custom?: Array<{
			text: string;
			href: string;
			target?: string;
		}>;
	};
	/** Support phone number displayed on the widget */
	helpSupportNumber?: string;
	i18n?: OktaWidgetConfigurationI18nInput;
	/** Language code for the widget */
	language?: string;
	/** URL for the logo displayed on the Sign-In Widget */
	logo?: string;
	/** Alt text for the logo */
	logoText?: string;
	recaptcha?: {
		scriptSource?: string;
	};
	/** Custom sign-out URL */
	signOutLink?: string;
	theme?: {
		tokens?: OktaWidgetConfigurationThemeTokensInput;
	};
};

/** Internationalization overrides. Keys are locale codes (e.g. "en", "ja", "fr"), values are objects mapping i18n keys to string overrides. */
export type OktaWidgetConfigurationI18nInput = {
	[key: string]: { [key: string]: string };
};

/** Design tokens for customizing the Sign-In Widget appearance */
export type OktaWidgetConfigurationThemeTokensInput = {
	BorderColorDangerControl?: string;
	BorderColorDangerDark?: string;
	BorderColorDangerLight?: string;
	BorderColorDisabled?: string;
	BorderColorDisplay?: string;
	BorderColorPrimaryControl?: string;
	BorderColorPrimaryDark?: string;
	BorderRadiusMain?: string;
	BorderRadiusTight?: string;
	BorderStyleMain?: string;
	BorderWidthMain?: string;
	FocusOutlineColorPrimary?: string;
	FocusOutlineOffsetMain?: string;
	FocusOutlineOffsetTight?: string;
	FocusOutlineStyle?: string;
	FocusOutlineWidthMain?: string;
	FocusOutlineWidthTight?: string;
	HueBlue100?: string;
	HueBlue200?: string;
	HueBlue300?: string;
	HueBlue400?: string;
	HueBlue50?: string;
	HueBlue500?: string;
	HueBlue600?: string;
	HueBlue700?: string;
	HueBlue800?: string;
	HueBlue900?: string;
	HueGreen100?: string;
	HueGreen200?: string;
	HueGreen300?: string;
	HueGreen400?: string;
	HueGreen50?: string;
	HueGreen500?: string;
	HueGreen600?: string;
	HueGreen700?: string;
	HueGreen800?: string;
	HueGreen900?: string;
	HueNeutral100?: string;
	HueNeutral200?: string;
	HueNeutral300?: string;
	HueNeutral400?: string;
	HueNeutral50?: string;
	HueNeutral500?: string;
	HueNeutral600?: string;
	HueNeutral700?: string;
	HueNeutral800?: string;
	HueNeutral900?: string;
	HueNeutralWhite?: string;
	HueRed100?: string;
	HueRed200?: string;
	HueRed300?: string;
	HueRed400?: string;
	HueRed50?: string;
	HueRed500?: string;
	HueRed600?: string;
	HueRed700?: string;
	HueRed800?: string;
	HueRed900?: string;
	HueYellow100?: string;
	HueYellow200?: string;
	HueYellow300?: string;
	HueYellow400?: string;
	HueYellow50?: string;
	HueYellow500?: string;
	HueYellow600?: string;
	HueYellow700?: string;
	HueYellow800?: string;
	HueYellow900?: string;
	PaletteDangerDark?: string;
	PaletteDangerDarker?: string;
	PaletteDangerHeading?: string;
	PaletteDangerHighlight?: string;
	PaletteDangerLight?: string;
	PaletteDangerLighter?: string;
	PaletteDangerMain?: string;
	PaletteDangerText?: string;
	PalettePrimaryDark?: string;
	PalettePrimaryDarker?: string;
	PalettePrimaryHeading?: string;
	PalettePrimaryHighlight?: string;
	PalettePrimaryLight?: string;
	PalettePrimaryLighter?: string;
	PalettePrimaryMain?: string;
	PalettePrimaryText?: string;
	PaletteSuccessDark?: string;
	PaletteSuccessDarker?: string;
	PaletteSuccessHeading?: string;
	PaletteSuccessHighlight?: string;
	PaletteSuccessLight?: string;
	PaletteSuccessLighter?: string;
	PaletteSuccessMain?: string;
	PaletteSuccessText?: string;
	PaletteWarningDark?: string;
	PaletteWarningDarker?: string;
	PaletteWarningHeading?: string;
	PaletteWarningHighlight?: string;
	PaletteWarningLight?: string;
	PaletteWarningLighter?: string;
	PaletteWarningMain?: string;
	PaletteWarningText?: string;
	Spacing0?: string;
	Spacing1?: string;
	Spacing2?: string;
	Spacing3?: string;
	Spacing4?: string;
	Spacing5?: string;
	Spacing6?: string;
	Spacing7?: string;
	Spacing8?: string;
	Spacing9?: string;
	TransitionDurationMain?: string;
	TypographyColorAction?: string;
	TypographyColorBody?: string;
	TypographyColorDanger?: string;
	TypographyColorDisabled?: string;
	TypographyColorHeading?: string;
	TypographyColorInverse?: string;
	TypographyColorSubordinate?: string;
	TypographyColorSuccess?: string;
	TypographyColorSupport?: string;
	TypographyColorWarning?: string;
	TypographyFamilyBody?: string;
	TypographyFamilyButton?: string;
	TypographyFamilyHeading?: string;
	/** Unitless line-height multiplier for body text (e.g. 1.5) */
	TypographyLineHeightBody?: number;
	/** Unitless line-height multiplier for heading 1 */
	TypographyLineHeightHeading1?: number;
	/** Unitless line-height multiplier for heading 2 */
	TypographyLineHeightHeading2?: number;
	/** Unitless line-height multiplier for heading 3 */
	TypographyLineHeightHeading3?: number;
	/** Unitless line-height multiplier for heading 4 */
	TypographyLineHeightHeading4?: number;
	/** Unitless line-height multiplier for heading 5 */
	TypographyLineHeightHeading5?: number;
	/** Unitless line-height multiplier for heading 6 */
	TypographyLineHeightHeading6?: number;
	/** Unitless line-height multiplier for overline text */
	TypographyLineHeightOverline?: number;
	/** Unitless line-height multiplier for UI text */
	TypographyLineHeightUi?: number;
	TypographyLineLengthMax?: string;
	TypographySizeBody?: string;
	TypographySizeHeading1?: string;
	TypographySizeHeading2?: string;
	TypographySizeHeading3?: string;
	TypographySizeHeading4?: string;
	TypographySizeHeading5?: string;
	TypographySizeHeading6?: string;
	TypographySizeSubordinate?: string;
	TypographyWeightBody?: string;
	TypographyWeightBodyBold?: string;
	TypographyWeightHeading?: string;
	TypographyWeightHeadingBold?: string;
};

/** The generation of the Sign-in Widget */
export type OktaWidgetGenerationInput = 'G2' | 'G3';

export type OktaWsFederationApplicationSettingsInput =
	OktaApplicationSettingsInput & {
		app?: OktaWsFederationApplicationSettingsApplicationInput;
	};

export type OktaWsFederationApplicationSettingsApplicationInput = {
	/** You can federate user attributes such as Okta profile fields, LDAP, Active Directory, and Workday values. The SP uses the federated WS-Fed attribute values accordingly. */
	attributeStatements?: string;
	/** The entity ID of the SP. Use the entity ID value exactly as provided by the SP. */
	audienceRestriction: string;
	/** Identifies the SAML authentication context class for the assertion's authentication statement */
	authnContextClassRef: string;
	/** A regular expression that filters for the User Groups you want included with the `groupName` attribute. If the matching User Group has a corresponding AD group, then the attribute statement includes the value of the attribute specified by `groupValueFormat`. If the matching User Group doesn't… */
	groupFilter?: string;
	/** The group name to include in the WS-Fed response attribute statement. This property is used in conjunction with the `groupFilter` property. Groups that are filtered through the `groupFilter` expression are included with the `groupName` in the attribute statement. Any users that belong to the… */
	groupName?: string;
	/** Specifies the WS-Fed assertion attribute value for filtered groups. This attribute is only applied to Active Directory groups. */
	groupValueFormat: 'windowsDomainQualifiedName' | 'samAccountName' | 'dn';
	/** The username format that you send in the WS-Fed response */
	nameIDFormat: string;
	/** The uniform resource identifier (URI) of the WS-Fed app that's used to share resources securely within a domain. It's the identity that's sent to the Okta IdP when signing in. See [Realm name](https://help.okta.com/okta_help.htm?type=oie&id=ext_Apps_Configure_Okta_Template_WS_Federation#Realm). */
	realm?: string;
	/** Launch URL for the web app */
	siteURL: string;
	/** Specifies additional username attribute statements to include in the WS-Fed assertion */
	usernameAttribute: 'username' | 'upn' | 'upnAndUsername' | 'none';
	/** Enables a web app to override the `wReplyURL` URL with a reply parameter. */
	wReplyOverride?: boolean;
	/** The WS-Fed SP endpoint where your users sign in */
	wReplyURL: string;
};

/** Base64-encoded X.509 certificate chain with DER encoding */
export type OktaX5cInput = Array<string>;

/** Timestamp when the object was created */
export type OktaCreatedPropertyInput = string;

export type OktaEnabledPagesTypeInput = 'SIGN_IN' | 'SSPR' | 'SSR';

/** Timestamp when the object was last updated */
export type OktaLastUpdatedPropertyInput = string;

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the org using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification */
export type OktaOrgGeneralSettingLinksInput = {
	contacts?: OktaHrefObjectInput & OktaJsonValue;
	logo?: OktaHrefObjectInput & OktaJsonValue;
	oktaCommunication?: OktaHrefObjectInput & OktaJsonValue;
	oktaSupport?: OktaHrefObjectInput & OktaJsonValue;
	preferences?: OktaHrefObjectInput & OktaJsonValue;
	uploadLogo?: OktaHrefObjectInput & OktaJsonValue;
};

/** Select whether to use a number matching challenge for a `push` factor. > **Note:** Sending a request with a body is required when you verify a `push` factor with a number matching challenge. */
export type OktaUseNumberMatchingChallengeInput = boolean;

/** Contains additional properties about custom AAGUID. */
export type OktaAAGUIDAuthenticatorCharacteristics = {
	/** Indicates whether the authenticator meets Federal Information Processing Standards (FIPS) compliance requirements */
	fipsCompliant?: boolean | null;
	/** Indicates whether the authenticator stores the private key on a hardware component */
	hardwareProtected?: boolean | null;
	/** Indicates whether the custom AAGUID is built into the authenticator (`true`) or if it's a separate, external authenticator */
	platformAttached?: boolean | null;
};

export type OktaAAGUIDGroupObject = {
	/** A list of YubiKey hardware FIDO2 AAGUIDs. The available [AAGUIDs](https://support.yubico.com/hc/en-us/articles/360016648959-YubiKey-Hardware-FIDO2-AAGUIDs) are provided by the FIDO Alliance Metadata Service. */
	aaguids?: Array<string> | null;
	/** A name to identify the group of YubiKey hardware FIDO2 AAGUIDs */
	name?: string | null;
};

export type OktaAPIServiceIntegrationInstance = {
	/** The URL to the API service integration configuration guide */
	configGuideUrl?: string | null;
	/** Timestamp when the API Service Integration instance was created */
	createdAt?: string | null;
	/** The user ID of the API Service Integration instance creator */
	createdBy?: string | null;
	/** The list of Okta management scopes granted to the API Service Integration instance. See [Okta management OAuth 2.0 scopes](/oauth2/#okta-admin-management). */
	grantedScopes?: Array<string> | null;
	/** The ID of the API Service Integration instance */
	id?: string | null;
	/** The name of the API service integration that corresponds with the `type` property. This is the full name of the API service integration listed in the Okta Integration Network (OIN) catalog. */
	name?: string | null;
	properties?: OktaAppProperties | null;
	/** The type of the API service integration. This string is an underscore-concatenated, lowercased API service integration name. For example, `my_api_log_integration`. */
	type?: string | null;
	_links?: OktaAPIServiceIntegrationLinks | null;
};

export type OktaAPIServiceIntegrationInstanceSecret = {
	/** The OAuth 2.0 client secret string. The client secret string is returned in the response of a Secret creation request. In other responses (such as list, activate, or deactivate requests), the client secret is returned as an undisclosed hashed value. */
	client_secret?: string | null;
	/** Timestamp when the API Service Integration instance Secret was created */
	created?: string | null;
	/** The ID of the API Service Integration instance Secret */
	id?: string | null;
	/** Timestamp when the API Service Integration instance Secret was updated */
	lastUpdated?: string | null;
	/** OAuth 2.0 client secret string hash */
	secret_hash?: string | null;
	/** Status of the API Service Integration instance Secret */
	status?: string | null;
	_links?: OktaAPIServiceIntegrationSecretLinks | null;
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the current status of an application using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. This object is used for dynamic… */
export type OktaAPIServiceIntegrationLinks = {
	client?: OktaHrefObjectClientLink | null;
	logo?: OktaHrefObjectLogoLink | null;
	self?: OktaHrefObjectSelfLink | null;
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the current status of an application using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. This object is used for dynamic… */
export type OktaAPIServiceIntegrationSecretLinks = {
	activate?: OktaHrefObjectActivateLink | null;
	deactivate?: OktaHrefObjectDeactivateLink | null;
	delete?: OktaHrefObjectDeleteLink | null;
};

export type OktaAPNSConfiguration = {
	/** (Optional) File name for Admin Console display */
	fileName?: string | null;
	/** 10-character Key ID obtained from the Apple developer account */
	keyId?: string | null;
	/** 10-character Team ID used to develop the iOS app */
	teamId?: string | null;
	/** APNs private authentication token signing key */
	tokenSigningKey?: string | null;
};

export type OktaAPNSPushProvider = OktaPushProvider & {
	configuration?: OktaAPNSConfiguration | null;
};

export type OktaAccessPolicy = OktaPolicy & {
	/** Policy conditions aren't supported. Conditions are applied at the rule level for this policy type. */
	conditions?: string | null;
	_embedded?: {
		/** The resource that this policy controls. For the [Okta account management policy](https://developer.okta.com/docs/guides/okta-account-management-policy/main/#example-response), `END_USER_ACCOUNT_MANAGEMENT` is returned. For other policies, `APP` is returned. */
		resourceType?: string | null;
	} | null;
};

export type OktaAccessPolicyLink = OktaHrefObject & OktaJsonValue;

export type OktaAccessPolicyRule = OktaPolicyRule & {
	actions?: OktaAccessPolicyRuleActions | null;
	conditions?: OktaAccessPolicyRuleConditions | null;
};

export type OktaAccessPolicyRuleActions = OktaPolicyRuleActions &
	Record<string, OktaJsonValue> & {
		appSignOn?: OktaAccessPolicyRuleApplicationSignOn | null;
	};

/** Specifies the results when a user attempts to sign in */
export type OktaAccessPolicyRuleApplicationSignOn = {
	access?: OktaAccessPolicyRuleApplicationSignOnAccess | null;
	keepMeSignedIn?: OktaKeepMeSignedIn | null;
	verificationMethod?: OktaVerificationMethod | null;
};

export type OktaAccessPolicyRuleApplicationSignOnAccess = string;

export type OktaAccessPolicyRuleConditions = Record<string, OktaJsonValue> & {
	device?: OktaDeviceAccessPolicyRuleCondition | null;
	elCondition?: OktaAccessPolicyRuleCustomCondition | null;
	network?: OktaPolicyNetworkCondition | null;
	people?: OktaPolicyPeopleCondition | null;
	platform?: OktaPlatformPolicyRuleCondition | null;
	riskScore?: OktaRiskScorePolicyRuleCondition | null;
	userType?: OktaUserTypeCondition | null;
};

/** Specifies [Okta Expression Language](https://developer.okta.com/docs/reference/okta-expression-language-in-identity-engine/) expressions */
export type OktaAccessPolicyRuleCustomCondition = {
	/** expression to match */
	condition?: string | null;
};

/** The algorithm for encrypting access tokens issued by this authorization server. If this is requested, the response is signed, and then encrypted. The result is a nested JWT. The default, if omitted, is that no encryption is performed. */
export type OktaAccessTokenKeyEncryptionAlgorithm = string;

/** An enrollment linked to an OS account */
export type OktaAccountLinkedEnrollment = {
	/** Timestamp when the enrollment was created */
	created?: string | null;
	/** Unique identifier of the enrollment */
	id?: string | null;
	/** Timestamp when the enrollment was last updated */
	lastUpdated?: string | null;
	profile?: OktaAccountLinkedEnrollmentProfile | null;
	/** Status of the enrollment. Possible values depend on `type`. For `platform_sso` - `ACTIVE`, `SUSPENDED`, `REVOKED`. For `desktop_mfa` - `ACTIVE`, `DELETED`. */
	status?: string | null;
	/** Type of the linked enrollment */
	type?: string | null;
	_embedded?: OktaAccountLinkedEnrollmentEmbedded | null;
};

/** Embedded data for a linked enrollment */
export type OktaAccountLinkedEnrollmentEmbedded = {
	/** Timestamp of the last successful authentication */
	lastAuthenticatedOn?: string | null;
};

/** Profile details for a linked enrollment */
export type OktaAccountLinkedEnrollmentProfile = {
	/** Authentication method used for the enrollment */
	authenticationMethod?: string | null;
};

/** An array of ACS endpoints. You can configure a maximum of 100 endpoints. */
export type OktaAcsEndpoint = {
	/** Index of the URL in the array of ACS endpoints */
	index?: number | null;
	/** URL of the ACS */
	url?: string | null;
};

/** Action to apply to a user */
export type OktaActions = {
	assignUserToRealm?: OktaAssignUserToRealm | null;
};

/** Settings specific to the Okta Admin Console */
export type OktaAdminConsoleSettings = {
	/** The maximum idle time before the Okta Admin Console session expires. Must be no more than 12 hours. */
	sessionIdleTimeoutMinutes?: number | null;
	/** The absolute maximum session lifetime of the Okta Admin Console. Must be no more than 7 days. */
	sessionMaxLifetimeMinutes?: number | null;
};

/** Agent details */
export type OktaAgent = {
	/** Unique identifier for the agent that's generated during installation */
	id?: string | null;
	/** Determines if an agent is hidden from the Admin Console */
	isHidden?: boolean | null;
	/** Determines if the agent is on the latest generally available version */
	isLatestGAedVersion?: boolean | null;
	/** Unix timestamp in milliseconds when the agent last connected to Okta */
	lastConnection?: number | null;
	/** Agent name */
	name?: string | null;
	operationalStatus?: OktaOperationalStatus | null;
	/** Pool ID */
	poolId?: string | null;
	type?: OktaAgentType | null;
	/** Status message of the agent */
	updateMessage?: string | null;
	updateStatus?: OktaAgentUpdateInstanceStatus | null;
	/** Agent version number */
	version?: string | null;
	_links?: OktaLinksSelf | null;
};

/** An agent pool is a collection of agents that serve a common purpose. An agent pool has a unique ID within an org, and contains a collection of agents disjoint to every other agent pool, meaning that no two agent pools share an agent. */
export type OktaAgentPool = {
	agents?: Array<OktaAgent> | null;
	/** Number of agents in the pool that are in a disrupted state */
	disruptedAgents?: number | null;
	/** Agent pool ID */
	id?: string | null;
	/** Number of agents in the pool that are in an inactive state */
	inactiveAgents?: number | null;
	/** Agent pool name */
	name?: string | null;
	operationalStatus?: OktaOperationalStatus | null;
	type?: OktaAgentType | null;
	_links?: OktaLinksSelf | null;
};

/** Various information about agent auto-update configuration */
export type OktaAgentPoolUpdate = {
	agents?: Array<OktaAgent> | null;
	agentType?: OktaAgentType | null;
	/** Indicates if auto-update is enabled for the agent pool */
	enabled?: boolean | null;
	/** ID of the agent pool update */
	id?: string | null;
	/** Name of the agent pool update */
	name?: string | null;
	/** Indicates if the admin is notified about the update */
	notifyAdmin?: boolean | null;
	/** Reason for the update */
	reason?: string | null;
	schedule?: OktaAutoUpdateSchedule | null;
	/** Specifies the sort order */
	sortOrder?: number | null;
	status?: OktaAgentUpdateJobStatus | null;
	/** The agent version to update to */
	targetVersion?: string | null;
	_links?: OktaLinksSelf | null;
};

/** Settings for auto-update */
export type OktaAgentPoolUpdateSettingResponse = {
	agentType?: OktaAgentType | null;
	/** Continues the update even if some agents fail to update */
	continueOnError?: boolean | null;
	/** Latest version of the agent */
	latestVersion?: string | null;
	/** Minimal version of the agent */
	minimalSupportedVersion?: string | null;
	/** ID of the agent pool that the settings apply to */
	poolId?: string | null;
	/** Pool name */
	poolName?: string | null;
	releaseChannel?: OktaReleaseChannel | null;
};

/** Agent types that are being monitored */
export type OktaAgentType = string;

/** Status for one agent regarding the status to auto-update that agent */
export type OktaAgentUpdateInstanceStatus = string;

/** Overall state for the auto-update job from the admin perspective */
export type OktaAgentUpdateJobStatus = string;

export type OktaAllCustomAAGUIDResponseObject =
	Array<OktaCustomAAGUIDResponseObject>;

/** The allowed types of uses for the authenticator */
export type OktaAllowedForEnum = string;

/** Android Device Trust integration provider */
export type OktaAndroidDeviceTrust = {
	deviceIntegrityLevel?: OktaDeviceIntegrity | null;
	/** Indicates whether a device has a network proxy disabled */
	networkProxyDisabled?: boolean | null;
	playProtectVerdict?: OktaPlayProtectVerdict | null;
	/** Indicates whether the device needs to be on the latest major version available to the device **Note:** This option requires an `osVersion.dynamicVersionRequirement` value to be supplied with the `osVersion.dynamicVersionRequirement.type` as either `MINIMUM` or `EXACT`. */
	requireMajorVersionUpdate?: boolean | null;
	screenLockComplexity?: OktaScreenLockComplexity | null;
	/** Indicates whether Android Debug Bridge (adb) over USB is disabled */
	usbDebuggingDisabled?: boolean | null;
	/** Indicates whether a device is on a password-protected Wi-Fi network */
	wifiSecured?: boolean | null;
};

/** An API token for an Okta User. This token is NOT scoped any further and can be used for any API the user has permissions to call. */
export type OktaApiToken = {
	clientName?: string | null;
	created?: string | null;
	expiresAt?: string | null;
	id?: string | null;
	lastUpdated?: string | null;
	name?: string | null;
	/** The Network Condition of the API Token */
	network?: {
		/** The connection type of the Network Condition */
		connection?: string | null;
		/** List of included IP network zones */
		include?: Array<string> | null;
		/** List of excluded IP network zones */
		exclude?: Array<string> | null;
	} | null;
	tokenWindow?: OktaTimeDuration | null;
	userId?: string | null;
	_link?: OktaLinksSelf | null;
};

export type OktaAppAndInstanceConditionEvaluatorAppOrInstance = {
	/** ID of the app */
	id?: string | null;
	/** Name of the app type */
	name?: string | null;
	type?: OktaAppAndInstanceType | null;
};

/** Specifies apps to include or exclude. If `include` is empty, then the condition is met for all apps. */
export type OktaAppAndInstancePolicyRuleCondition = {
	/** The list of apps or app instances to exclude */
	exclude?: Array<OktaAppAndInstanceConditionEvaluatorAppOrInstance> | null;
	/** The list of apps or app instances to match on */
	include?: Array<OktaAppAndInstanceConditionEvaluatorAppOrInstance> | null;
};

/** Type of app */
export type OktaAppAndInstanceType = string;

/** Additional app configuration for group push mappings. Currently only required for Active Directory. */
export type OktaAppConfig = {
	type?: OktaAppConfigType | null;
};

/** The type of the app configuration */
export type OktaAppConfigType = string;

export type OktaAppConnectionUserProvisionJWKList = {
	keys?: Array<OktaJsonWebKey> | null;
};

export type OktaAppConnectionUserProvisionJWKResponse = {
	jwks?: OktaAppConnectionUserProvisionJWKList | null;
};

/** App instance properties */
export type OktaAppProperties = {
	[key: string]: {
		/** Name of the property */
		name?: string | null;
		/** Value of the property */
		value?: string | null;
	};
};

export type OktaAppResourceHrefObject = {
	/** Link URI */
	href?: string | null;
	/** Link name */
	title?: string | null;
};

export type OktaAppServiceAccount = {
	/** The key name of the app in the Okta Integration Network (OIN) */
	containerGlobalName?: string | null;
	/** The app instance label */
	containerInstanceName?: string | null;
	/** The [ORN](/openapi/okta-management/guides/roles/#okta-resource-name-orn) of the relevant resource. Use the specific app ORN format (`orn:{partition}:idp:{yourOrgId}:apps:{appType}:{appId}`) to identify an Okta app instance in your org. */
	containerOrn?: string | null;
	/** Timestamp when the app service account was created */
	created?: string | null;
	/** The description of the app service account */
	description?: string | null;
	/** The UUID of the app service account */
	id?: string | null;
	/** Timestamp when the app service account was last updated */
	lastUpdated?: string | null;
	/** The user-defined name for the app service account */
	name?: string | null;
	/** A list of IDs of the Okta groups who own the app service account */
	ownerGroupIds?: Array<string> | null;
	/** A list of IDs of the Okta users who own the app service account */
	ownerUserIds?: Array<string> | null;
	/** The app service account password */
	password?: string | null;
	status?: OktaServiceAccountStatus | null;
	statusDetail?: OktaServiceAccountStatusDetail | null;
	/** The username that serves as the direct link to your managed app account. Ensure that this value precisely matches the identifier of the target app account. */
	username?: string | null;
};

/** The app user object defines a user's app-specific profile and credentials for an app */
export type OktaAppUser = {
	created?: (OktaCreatedProperty & OktaJsonValue) | null;
	credentials?: OktaAppUserCredentials | null;
	/** The ID of the user in the target app that's linked to the Okta application user object. This value is the native app-specific identifier or primary key for the user in the target app. The `externalId` is set during import when the user is confirmed (reconciled) or during provisioning when the… */
	externalId?: string | null;
	/** Unique identifier for the Okta user */
	id?: string | null;
	/** Timestamp of the last synchronization operation. This value is only updated for apps with the `IMPORT_PROFILE_UPDATES` or `PUSH PROFILE_UPDATES` feature. */
	lastSync?: string | null;
	lastUpdated?: (OktaLastUpdatedProperty & OktaJsonValue) | null;
	/** Timestamp when the application user password was last changed */
	passwordChanged?: string | null;
	profile?: OktaAppUserProfile | null;
	/** Indicates if the assignment is direct (`USER`) or by group membership (`GROUP`). If not specified, Okta tries to determine the scope based on the assignment type. */
	scope?: string | null;
	status?: OktaAppUserStatus | null;
	/** Timestamp when the application user status was last changed */
	statusChanged?: string | null;
	syncState?: OktaAppUserSyncState | null;
	/** Embedded resources related to the application user using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification */
	_embedded?: { [key: string]: Record<string, OktaJsonValue> } | null;
	_links?: OktaLinksAppAndUser | null;
};

/** Specifies a user's credentials for the app. This parameter can be omitted for apps with [sign-on mode](/openapi/okta-management/management/application/getapplication#application/getapplication/t=response&c=200&path=&d=0/signonmode) (`signOnMode`) or [authentication… */
export type OktaAppUserCredentials = {
	password?: OktaAppUserPasswordCredential | null;
	/** The user's username in the app > **Note:** The [userNameTemplate](/openapi/okta-management/management/tags/application/other/createapplication#application/createapplication/t=response&c=200&path=&d=0/credentials/usernametemplate) in the application object defines the default username generated… */
	userName?: string | null;
};

/** The user's password. This is a write-only property. An empty `password` object is returned to indicate that a password value exists. */
export type OktaAppUserPasswordCredential = {
	/** Password value */
	value?: string | null;
};

/** Specifies the default and custom profile properties for a user. Properties that are visible in the Admin Console for an app assignment can also be assigned through the API. Some properties are reference properties that are imported from the target app and can't be configured. See… */
export type OktaAppUserProfile = Record<string, OktaJsonValue>;

/** Status of an application user */
export type OktaAppUserStatus = string;

/** The synchronization state for the application user. The application user's `syncState` depends on whether the `PROFILE_MASTERING` feature is enabled for the app. > **Note:** User provisioning currently must be configured through the Admin Console. */
export type OktaAppUserSyncState = string;

/** Information used to generate the secret JSON Web Token for the token requests to Apple IdP > **Note:** The `privateKey` property is required for a CREATE request. For an UPDATE request, it can be null and keeps the existing value if it's null. The `privateKey` property isn't returned for LIST… */
export type OktaAppleClientSigning = {
	/** The key ID that you obtained from Apple when you created the private key for the client */
	kid?: string | null;
	/** The PKCS \#8 encoded private key that you created for the client and downloaded from Apple */
	privateKey?: string | null;
	/** The Team ID associated with your Apple developer account */
	teamId?: string | null;
};

export type OktaApplication = {
	accessibility?: OktaApplicationAccessibility | null;
	/** Timestamp when the application object was created */
	created?: string | null;
	expressConfiguration?: OktaApplicationExpressConfiguration | null;
	/** Enabled app features > **Note:** See [Application Features](/openapi/okta-management/management/tags/applicationfeatures/) for app provisioning features. */
	features?: Array<string> | null;
	/** Unique ID for the app instance */
	id?: string | null;
	label?: OktaApplicationLabel | null;
	/** Timestamp when the application object was last updated */
	lastUpdated?: string | null;
	licensing?: OktaApplicationLicensing | null;
	/** The Okta resource name (ORN) for the current app instance */
	orn?: string | null;
	/** Contains any valid JSON schema for specifying properties that can be referenced from a request (only available to OAuth 2.0 client apps). For example, add an app manager contact email address or define an allowlist of groups that you can then reference using the Okta Expression Language… */
	profile?: Record<string, OktaJsonValue> | null;
	signOnMode?: OktaApplicationSignOnMode | null;
	status?: OktaApplicationLifecycleStatus | null;
	universalLogout?: OktaApplicationUniversalLogout | null;
	visibility?: OktaApplicationVisibility | null;
	/** Embedded resources related to the app using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. If the `expand=user/{userId}` query parameter is specified, then the assigned [Application… */
	_embedded?: {
		/** The specified [Application User](/openapi/okta-management/management/tags/applicationusers) assigned to the app */
		user?: { [key: string]: Record<string, OktaJsonValue> } | null;
	} | null;
	_links?: OktaApplicationLinks | null;
};

/** Specifies access settings for the app */
export type OktaApplicationAccessibility = {
	/** Custom error page URL for the app */
	errorRedirectUrl?: string | null;
	/** Custom login page URL for the app > **Note:** The `loginRedirectUrl` property is deprecated in Identity Engine. This property is used with the custom app login feature. Orgs that actively use this feature can continue to do so. See [Okta-hosted sign-in (redirect… */
	loginRedirectUrl?: string | null;
	/** Represents whether the app can be self-assignable by users */
	selfService?: boolean | null;
};

/** Capabilities supported by the app */
export type OktaApplicationCapability = string;

/** Credentials for the specified `signOnMode` */
export type OktaApplicationCredentials = {
	signing?: OktaApplicationCredentialsSigning | null;
	userNameTemplate?: OktaApplicationCredentialsUsernameTemplate | null;
};

export type OktaApplicationCredentialsOAuthClient = {
	/** Requested key rotation mode */
	autoKeyRotation?: boolean | null;
	/** Unique identifier for the OAuth 2.0 client app > **Notes:** > * If you don't specify the `client_id`, this immutable property is populated with the [Application instance… */
	client_id?: string | null;
	/** OAuth 2.0 client secret string (used for confidential clients) > **Notes:** If a `client_secret` isn't provided on creation, and the `token_endpoint_auth_method` requires one, Okta generates a random `client_secret` for the client app. > The `client_secret` is only shown when an OAuth 2.0 client… */
	client_secret?: string | null;
	/** Requires Proof Key for Code Exchange (PKCE) for additional verification. If `token_endpoint_auth_method` is `none`, then `pkce_required` must be `true`. The default is `true` for browser and native app types. */
	pkce_required?: boolean | null;
	token_endpoint_auth_method?: OktaOAuthEndpointAuthenticationMethod | null;
};

/** Apps with `BASIC_AUTH`, `BROWSER_PLUGIN`, or `SECURE_PASSWORD_STORE` sign-on modes have credentials vaulted by Okta and can be configured with the following schemes. */
export type OktaApplicationCredentialsScheme = string;

/** App signing key properties > **Note:** Only apps with SAML_2_0, SAML_1_1, WS_FEDERATION, or OPENID_CONNECT `signOnMode` support the key rotation feature. */
export type OktaApplicationCredentialsSigning = {
	/** Key identifier used for signing assertions > **Note:** Currently, only the X.509 JWK format is supported for apps with SAML_2_0 `signOnMode`. */
	kid?: string | null;
	/** Timestamp when the signing key was last rotated */
	lastRotated?: string | null;
	/** The scheduled time for the next signing key rotation */
	nextRotation?: string | null;
	/** The mode of key rotation */
	rotationMode?: string | null;
	use?: OktaApplicationCredentialsSigningUse | null;
};

/** Specifies the intended use of the key */
export type OktaApplicationCredentialsSigningUse = string;

/** The template used to generate the username when the app is assigned through a group or directly to a user */
export type OktaApplicationCredentialsUsernameTemplate = {
	/** Determines if the username is pushed to the app on updates for CUSTOM `type` */
	pushStatus?: string | null;
	/** Mapping expression used to generate usernames. The following are supported mapping expressions that are used with the `BUILT_IN` template type: | Name | Template Expression | | ------------------------------- | ---------------------------------------------- | | AD Employee ID |… */
	template?: string | null;
	/** Type of mapping expression. Empty string is allowed. */
	type?: string | null;
	/** An optional suffix appended to usernames for `BUILT_IN` mapping expressions */
	userSuffix?: string | null;
};

/** <div class="x-lifecycle-container"><x-lifecycle class="oie"></x-lifecycle></div> Indicates which Express Configuration capabilities the app supports and has enabled */
export type OktaApplicationExpressConfiguration = {
	/** Capabilities currently enabled for the app */
	enabledCapabilities?: Array<OktaApplicationCapability> | null;
	/** Capabilities supported by the app */
	supportedCapabilities?: Array<OktaApplicationCapability> | null;
};

/** The Feature object is used to configure app feature settings. */
export type OktaApplicationFeature = {
	/** Description of the feature */
	description?: string | null;
	name?: OktaApplicationFeatureType | null;
	status?:
		| (OktaEnabledStatus & OktaJsonValue & OktaJsonValue & OktaJsonValue)
		| null;
	_links?: (OktaLinksSelf & OktaJsonValue) | null;
};

/** Key name of the feature | Feature name | Description | | --------- | ------------- | | USER_PROVISIONING | User profiles are pushed from Okta to the third-party app. Represents the **To App** provisioning feature setting in the Admin Console. | | INBOUND_PROVISIONING | User profiles are imported… */
export type OktaApplicationFeatureType = string;

/** The Application Group object that defines a group of users' app-specific profile and credentials for an app */
export type OktaApplicationGroupAssignment = {
	/** ID of the [group](openapi/okta-management/management/group) */
	id?: string | null;
	lastUpdated?: (OktaLastUpdatedProperty & OktaJsonValue) | null;
	/** Priority assigned to the group. If an app has more than one group assigned to the same user, then the group with the higher priority has its profile applied to the [application user](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/applicationusers). If a priority… */
	priority?: number | null;
	profile?: OktaGroupAssignmentProfile | null;
	/** Embedded resource related to the Application Group using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. If the `expand=group` query parameter is specified, then the [group](openapi/okta-management/management/group) object… */
	_embedded?: { [key: string]: Record<string, OktaJsonValue> } | null;
	_links?:
		| (OktaLinksSelf & {
				app?: OktaHrefObjectAppLink | null;
				group?: OktaHrefObjectGroupLink | null;
		  })
		| null;
};

/** User-defined display name for app */
export type OktaApplicationLabel = string;

/** Licenses for the app */
export type OktaApplicationLicensing = {
	/** Number of licenses purchased for the app */
	seatCount?: number | null;
};

/** App instance status */
export type OktaApplicationLifecycleStatus = string;

/** Discoverable resources related to the app */
export type OktaApplicationLinks = {
	accessPolicy?: OktaAccessPolicyLink | null;
	activate?: OktaHrefObjectActivateLink | null;
	/** List of app link resources */
	appLinks?: Array<OktaHrefObject> | null;
	deactivate?: OktaHrefObjectDeactivateLink | null;
	groups?: OktaGroupsLink | null;
	help?: OktaHelpLink | null;
	/** List of app logo resources */
	logo?: Array<OktaHrefObject> | null;
	metadata?: OktaMetadataLink | null;
	self?: OktaHrefObjectSelfLink | null;
	users?: OktaUsersLink | null;
};

/** App settings */
export type OktaApplicationSettings = {
	/** The entitlement management opt-in status for the app */
	emOptInStatus?: string | null;
	/** Identifies an additional identity store app, if your app supports it. The `identityStoreId` value must be a valid identity store app ID. This identity store app must be created in the same org as your app. */
	identityStoreId?: string | null;
	/** Controls whether Okta automatically assigns users to the app based on the user's role or group membership. */
	implicitAssignment?: boolean | null;
	/** Identifier of an inline hook. Inline hooks are outbound calls from Okta to your own custom code, triggered at specific points in Okta process flows. They allow you to integrate custom functionality into those flows. See [Inline hooks](/openapi/okta-management/management/tags/inlinehook/). */
	inlineHookId?: string | null;
	notes?: OktaApplicationSettingsNotes | null;
	notifications?: OktaApplicationSettingsNotifications | null;
};

/** App notes visible to either the admin or end user */
export type OktaApplicationSettingsNotes = {
	/** An app message that's visible to admins */
	admin?: string | null;
	/** A message that's visible in the End-User Dashboard */
	enduser?: string | null;
};

/** Specifies notifications settings for the app */
export type OktaApplicationSettingsNotifications = {
	vpn?: OktaApplicationSettingsNotificationsVpn | null;
};

/** Sends customizable messages with conditions to end users when a VPN connection is required */
export type OktaApplicationSettingsNotificationsVpn = {
	/** An optional URL to a help page to assist your end users in signing in to your company VPN */
	helpUrl?: string | null;
	/** A VPN requirement message that's displayed to users */
	message?: string | null;
	network?: OktaApplicationSettingsNotificationsVpnNetwork | null;
};

/** Defines network zones for VPN notification */
export type OktaApplicationSettingsNotificationsVpnNetwork = {
	/** Specifies the VPN connection details required to access the app */
	connection?: string | null;
	/** Defines the IP addresses or network ranges that are excluded from the VPN requirement */
	exclude?: Array<string> | null;
	/** Defines the IP addresses or network ranges that are required to use the VPN */
	include?: Array<string> | null;
};

/** Authentication mode for the app | signOnMode | Description | | ---------- | ----------- | | AUTO_LOGIN | Secure Web Authentication (SWA) | | BASIC_AUTH | HTTP Basic Authentication with Okta Browser Plugin | | BOOKMARK | Just a bookmark (no-authentication) | | BROWSER_PLUGIN | Secure Web… */
export type OktaApplicationSignOnMode = string;

/** <div class="x-lifecycle-container"><x-lifecycle class="oie"></x-lifecycle></div> Universal Logout properties for the app. These properties are only returned and can't be updated. */
export type OktaApplicationUniversalLogout = {
	/** Indicates whether the app uses a shared identity stack that may cause the user to sign out of other apps by the same company */
	identityStack?: string | null;
	/** The protocol used for Universal Logout */
	protocol?: string | null;
	/** Universal Logout status for the app instance */
	status?: string | null;
	/** Indicates whether the app supports full or partial Universal Logout (UL). */
	supportType?: string | null;
};

/** Specifies visibility settings for the app */
export type OktaApplicationVisibility = {
	/** Links or icons that appear on the End-User Dashboard if they're set to `true`. */
	appLinks?: { [key: string]: boolean } | null;
	/** Automatically signs in to the app when user signs into Okta */
	autoLaunch?: boolean | null;
	/** Automatically sign in when user lands on the sign-in page */
	autoSubmitToolbar?: boolean | null;
	hide?: OktaApplicationVisibilityHide | null;
};

/** Hides the app for specific end-user apps */
export type OktaApplicationVisibilityHide = {
	/** Okta Mobile for iOS or Android (pre-dates Android) */
	iOS?: boolean | null;
	/** Okta End-User Dashboard on a web browser */
	web?: boolean | null;
};

/** Action that assigns a user to a realm */
export type OktaAssignUserToRealm = {
	/** ID of the realm */
	realmId?: string | null;
};

export type OktaAssignedAppLink = {
	appAssignmentId?: string | null;
	appInstanceId?: string | null;
	appName?: string | null;
	credentialsSetup?: boolean | null;
	hidden?: boolean | null;
	id?: string | null;
	label?: string | null;
	linkUrl?: string | null;
	logoUrl?: string | null;
	sortOrder?: number | null;
};

export type OktaAttackProtectionAuthenticatorSettings = {
	/** If true, requires users to verify a possession factor before verifying a knowledge factor when the assurance requires two-factor authentication (2FA). */
	verifyKnowledgeSecondWhen2faRequired?: boolean | null;
};

export type OktaAttestationRootCertificatesResponse = Array<{
	/** X.509 certificate chain */
	x5c?: string | null;
	/** SHA-256 hash (thumbprint) of the X.509 certificate */
	'x5t#S256'?: string | null;
	/** Issuer of certificate */
	iss?: string | null;
	/** Expiry date of certificate */
	exp?: string | null;
}>;

export type OktaAuthServerLinks = OktaLinksSelf & {
	claims?: (OktaJsonValue & OktaHrefObject) | null;
	deactivate?: OktaHrefObjectDeactivateLink | null;
	/** Link to the authorization server metadata */
	metadata?: Array<OktaHrefObject> | null;
	policies?: (OktaJsonValue & OktaHrefObject) | null;
	rotateKey?: (OktaJsonValue & OktaHrefObject) | null;
	scopes?: (OktaJsonValue & OktaHrefObject) | null;
};

/** Specifies the authentication provider that validates the user's password credential. The user's current provider is managed by the **Delegated Authentication** settings for your org. The provider object is **read-only**. */
export type OktaAuthenticationProvider = {
	/** The name of the authentication provider */
	name?: string | null;
	type?: OktaAuthenticationProviderType | null;
};

/** The type of authentication provider */
export type OktaAuthenticationProviderType = string;

export type OktaAuthenticatorBase = {
	/** Timestamp when the authenticator was created */
	created?: string | null;
	/** The description of the authenticator. This setting is only available for the `webauthn` authenticator type (Passkeys). */
	description?: string | null;
	/** A unique identifier for the authenticator */
	id?: string | null;
	key?: OktaAuthenticatorKeyEnum | null;
	/** Timestamp when the authenticator was last modified */
	lastUpdated?: string | null;
	/** Display name of the authenticator */
	name?: string | null;
	status?: (OktaLifecycleStatus & OktaJsonValue) | null;
	type?: OktaAuthenticatorType | null;
	/** Link relations for this object */
	_links?: OktaAuthenticatorLinks | null;
};

export type OktaAuthenticatorEnrollment = {
	/** Timestamp when the authenticator enrollment was created */
	created?: string | null;
	/** The unique identifier of the authenticator enrollment */
	id?: string | null;
	/** A human-readable string that identifies the authenticator */
	key?: string | null;
	/** Timestamp when the authenticator enrollment was last updated */
	lastUpdated?: string | null;
	/** The authenticator display name */
	name?: string | null;
	profile?: OktaAuthenticatorProfile | null;
	/** Status of the enrollment */
	status?: string | null;
	type?: OktaAuthenticatorType | null;
	_links?: OktaAuthenticatorEnrollmentLinks | null;
};

export type OktaAuthenticatorEnrollmentLinks = OktaLinksSelf &
	OktaLinksUserAuthenticators &
	OktaLinksAuthenticator;

export type OktaAuthenticatorEnrollmentPolicy = OktaPolicy & {
	conditions?: OktaAuthenticatorEnrollmentPolicyConditions | null;
	settings?: OktaAuthenticatorEnrollmentPolicySettings | null;
};

export type OktaAuthenticatorEnrollmentPolicyAuthenticatorSettings = {
	/** Constraints for the authenticator */
	constraints?: {
		/** The list of Passkey (FIDO2 WebAuthn) authenticator groups allowed for enrollment. The authenticators in the group are based on FIDO Alliance Metadata Service that's identified by name or the Authenticator Attestation Global Unique Identifier… */
		aaguidGroups?: Array<string> | null;
	} | null;
	/** Enrollment requirements for the authenticator */
	enroll?: {
		self?: OktaAuthenticatorEnrollmentPolicyAuthenticatorStatus | null;
		/** <x-lifecycle class="oie"></x-lifecycle> Controls whether the email authenticator is automatically enrolled for users during sign-up, user account creation, or if the user's profile email address is changed or updated. * `true` or `null`: The email authenticator is auto-enrolled. This is the… */
		autoEnroll?: boolean | null;
		gracePeriod?: OktaEnrollmentPolicyAuthenticatorGracePeriod | null;
	} | null;
	/** The authenticator ID for `custom_app`, `custom_otp` or `external_idp`. Use this property to select a specific `custom_app`, `custom_otp` or `external_idp` authenticator. */
	id?: string | null;
	key?: OktaAuthenticatorEnrollmentPolicyAuthenticatorType | null;
};

/** Requirements for the user-initiated enrollment */
export type OktaAuthenticatorEnrollmentPolicyAuthenticatorStatus = string;

/** A label that identifies the authenticator */
export type OktaAuthenticatorEnrollmentPolicyAuthenticatorType = string;

export type OktaAuthenticatorEnrollmentPolicyConditions = Record<
	string,
	OktaJsonValue
> &
	OktaJsonValue & {
		/** Identifies users and groups that are used together */
		people?: {
			/** Specifies a set of groups whose users are to be included or excluded */
			groups?: {
				/** Groups to be included */
				include?: Array<string> | null;
			} | null;
		} | null;
	};

export type OktaAuthenticatorEnrollmentPolicyRule = OktaPolicyRule & {
	actions?: OktaAuthenticatorEnrollmentPolicyRuleActions | null;
	conditions?: OktaAuthenticatorEnrollmentPolicyRuleConditions | null;
};

/** Specifies when or if the user is prompted to enroll an authenticator > **Note:** The `CHALLENGE` and `LOGIN` options have identical behaviors in Identity Engine. `LOGIN` is primarily used in authenticator enrollment policies created in Classic Engine orgs. */
export type OktaAuthenticatorEnrollmentPolicyRuleActionEnroll = {
	self?: string | null;
};

export type OktaAuthenticatorEnrollmentPolicyRuleActions =
	OktaPolicyRuleActions &
		Record<string, OktaJsonValue> & {
			enroll?: OktaAuthenticatorEnrollmentPolicyRuleActionEnroll | null;
		};

/** Specifies conditions that must be met during policy evaluation to apply the rule. All policy conditions and conditions for at least one rule must be met to apply the settings specified in the policy and the associated rule. */
export type OktaAuthenticatorEnrollmentPolicyRuleConditions = {
	app?: OktaAppAndInstancePolicyRuleCondition | null;
	network?: OktaPolicyNetworkCondition | null;
	/** Identifies users and groups that are used together */
	people?: {
		/** Specifies a set of users to be included or excluded */
		users?: {
			/** Users to be excluded */
			exclude?: Array<string> | null;
		} | null;
	} | null;
};

/** Specifies the policy level settings > **Note:** In Identity Engine, the Multifactor (MFA) Enrollment policy name has changed to authenticator enrollment policy. The policy type of `MFA_ENROLL` remains unchanged. However, the `settings` data is updated for authenticators. Policy `settings` are… */
export type OktaAuthenticatorEnrollmentPolicySettings = {
	/** List of authenticator policy settings <x-lifecycle class="oie"></x-lifecycle> For orgs with the Authenticator enrollment policy feature enabled, the new default authenticator enrollment policy created by Okta contains the `authenticators` property in the policy settings. Existing default… */
	authenticators?: Array<OktaAuthenticatorEnrollmentPolicyAuthenticatorSettings> | null;
	type?: OktaAuthenticatorEnrollmentPolicySettingsType | null;
};

/** Type of policy configuration object <x-lifecycle class="oie"></x-lifecycle> The `type` property in the policy `settings` is only applicable to the authenticator enrollment policy available in Identity Engine. */
export type OktaAuthenticatorEnrollmentPolicySettingsType = string;

/** Represents a particular authenticator serving as a constraint on a method */
export type OktaAuthenticatorIdentity = {
	key?: string | null;
};

export type OktaAuthenticatorKeyCustomApp = OktaAuthenticatorSimple & {
	/** A value of `true` indicates that the administrator accepts the [terms](https://www.okta.com/privacy-policy/) for creating a new authenticator. Okta requires that you accept the terms when creating a new `custom_app` authenticator. Other authenticators don't require this field. */
	agreeToTerms?: boolean | null;
	provider?: {
		/** Provider type */
		type?: string | null;
		/** The configuration of the provider */
		configuration?: {
			apns?: {
				/** ID of the APNs (Apple Push Notification Service) [configurations](https://developer.okta.com/docs/reference/api/push-providers/) */
				id?: string | null;
				/** AppBundleId of the APNs (Apple Push Notification Service) [configurations](https://developer.okta.com/docs/reference/api/push-providers/) */
				appBundleId?: string | null;
				/** DebugAppBundleId of the APNs (Apple Push Notification Service) [configurations](https://developer.okta.com/docs/reference/api/push-providers/) */
				debugAppBundleId?: string | null;
			} | null;
			fcm?: {
				/** ID of the FCM (Firebase Cloud Messaging Service) [configurations](https://developer.okta.com/docs/reference/api/push-providers/) */
				id?: string | null;
			} | null;
		} | null;
	} | null;
	settings?: {
		userVerification?: OktaCustomAppUserVerificationEnum | null;
		/** The application instance ID. For custom_app, you need to create an OIDC native app using the [Apps API](https://developer.okta.com/docs/reference/api/apps/) with `Authorization Code` and `Refresh Token` grant types. You can leave both `Sign-in redirect URIs` and `Sign-out redirect URIs` as the… */
		appInstanceId?: string | null;
	} | null;
};

export type OktaAuthenticatorKeyCustomOtp = OktaAuthenticatorSimple;

export type OktaAuthenticatorKeyDuo = OktaAuthenticatorSimple & {
	provider?: {
		/** Provider type */
		type?: string | null;
		configuration?: {
			/** The Duo Security API hostname */
			host?: string | null;
			/** The Duo Security integration key */
			integrationKey?: string | null;
			/** The Duo Security secret key */
			secretKey?: string | null;
			userNameTemplate?: {
				/** The Duo Security user template name */
				template?: string | null;
			} | null;
		} | null;
	} | null;
};

export type OktaAuthenticatorKeyEmail = OktaAuthenticatorSimple & {
	settings?: {
		allowedFor?: OktaAllowedForEnum | null;
		/** Specifies the lifetime of an email token. Default value is 5 minutes. */
		tokenLifetimeInMinutes?: number | null;
	} | null;
};

/** A human-readable string that identifies the authenticator */
export type OktaAuthenticatorKeyEnum = string;

export type OktaAuthenticatorKeyExternalIdp = OktaAuthenticatorSimple;

export type OktaAuthenticatorKeyGoogleOtp = OktaAuthenticatorSimple;

export type OktaAuthenticatorKeyOktaVerify = OktaAuthenticatorSimple & {
	settings?: {
		channelBinding?: OktaChannelBinding | null;
		compliance?: OktaCompliance | null;
		userVerification?: OktaUserVerificationEnum | null;
		/** The application instance ID */
		appInstanceId?: string | null;
	} | null;
};

export type OktaAuthenticatorKeyOnprem = OktaAuthenticatorSimple;

export type OktaAuthenticatorKeyPassword = OktaAuthenticatorSimple;

export type OktaAuthenticatorKeyPhone = OktaAuthenticatorSimple & {
	settings?: {
		allowedFor?: OktaAllowedForEnum | null;
	} | null;
};

export type OktaAuthenticatorKeySecurityKey = OktaAuthenticatorSimple;

export type OktaAuthenticatorKeySecurityQuestion = OktaAuthenticatorSimple & {
	settings?: {
		allowedFor?: OktaAllowedForEnum | null;
	} | null;
};

export type OktaAuthenticatorKeySmartCard = OktaAuthenticatorSimple;

export type OktaAuthenticatorKeySymantecVip = OktaAuthenticatorSimple;

export type OktaAuthenticatorKeyTac = OktaAuthenticatorSimple & {
	/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Settings for the TAC authenticator */
	provider?: {
		/** Provider type */
		type?: string | null;
		/** Define the configuration settings of the TAC */
		configuration?: {
			/** Minimum time-to-live (TTL) of the TAC in minutes. The `minTtl` indicates the minimum amount of time that a TAC is valid. The `minTtl` must be less than the `maxTtl`. */
			minTtl?: number | null;
			/** Maximum TTL of the TAC in minutes. The `maxTtl` indicates the maximum amount of time that a TAC is valid. The `maxTtl` must be greater than the `minTtl`. */
			maxTtl?: number | null;
			/** The default TTL in minutes when you create a TAC. The `defaultTtl` indicates the actual amount of time that a TAC is valid before it expires. The `defaultTtl` must be greater than the `minTtl` and less than the `maxTtl`. */
			defaultTtl?: number | null;
			/** Defines the number of characters in a TAC. For example, a `length` of `16` means that the TAC is 16 characters. */
			length?: number | null;
			/** Define the complexity of the TAC */
			complexity?: {
				/** Use numbers in the TAC. `numbers` is always `true` for the TAC authenticator. */
				numbers?: boolean | null;
				/** Use letters in the TAC */
				letters?: boolean | null;
				/** Use special characters in the TAC */
				specialCharacters?: boolean | null;
			} | null;
			/** Indicates whether a TAC can be used multiple times. If set to `true`, the TAC can be used multiple times until it expires. */
			multiUseAllowed?: boolean | null;
		} | null;
	} | null;
};

export type OktaAuthenticatorKeyWebauthn = OktaAuthenticatorSimple;

export type OktaAuthenticatorKeyYubikey = OktaAuthenticatorSimple;

export type OktaAuthenticatorLinks = OktaLinksSelfAndLifecycle & {
	/** Link to authenticator methods */
	methods?: OktaHrefObject | null;
};

export type OktaAuthenticatorMethodAlgorithm = string;

export type OktaAuthenticatorMethodBase = {
	status?: (OktaJsonValue & OktaLifecycleStatus) | null;
	type?: OktaAuthenticatorMethodType | null;
	_links?: OktaLinksSelfAndLifecycle | null;
};

/** Limits the authenticators that can be used for a given method. Currently, only the `otp` method supports constraints, and Google authenticator (key : 'google_otp') is the only allowed authenticator. */
export type OktaAuthenticatorMethodConstraint = {
	allowedAuthenticators?: Array<OktaAuthenticatorIdentity> | null;
	method?: string | null;
};

export type OktaAuthenticatorMethodOtp =
	OktaAuthenticatorMethodWithVerifiableProperties & {
		/** The number of acceptable adjacent intervals, also known as the clock drift interval. This setting allows you to build in tolerance for any time difference between the token and the server. For example, with a `timeIntervalInSeconds` of 60 seconds and an `acceptableAdjacentIntervals` value of 5,… */
		acceptableAdjacentIntervals?: number | null;
		algorithm?: OktaOtpTotpAlgorithm | null;
		encoding?: OktaOtpTotpEncoding | null;
		/** The `id` value of the factor profile */
		factorProfileId?: string | null;
		passCodeLength?: OktaOtpTotpPassCodeLength | null;
		protocol?: OktaOtpProtocol | null;
		timeIntervalInSeconds?: OktaOtpTotpTimeIntervalInSeconds | null;
	};

export type OktaAuthenticatorMethodProperty = string;

export type OktaAuthenticatorMethodPush = OktaAuthenticatorMethodBase & {
	settings?: {
		algorithms?: Array<OktaAuthenticatorMethodAlgorithm> | null;
		keyProtection?: OktaPushMethodKeyProtection | null;
		transactionTypes?: Array<OktaAuthenticatorMethodTransactionType> | null;
	} | null;
};

export type OktaAuthenticatorMethodSignedNonce = OktaAuthenticatorMethodBase & {
	settings?: {
		algorithms?: Array<OktaAuthenticatorMethodAlgorithm> | null;
		keyProtection?: OktaPushMethodKeyProtection | null;
		showSignInWithOV?: OktaShowSignInWithOV | null;
	} | null;
};

export type OktaAuthenticatorMethodSimple = OktaAuthenticatorMethodBase;

export type OktaAuthenticatorMethodTac = {
	status?: (OktaJsonValue & OktaLifecycleStatus) | null;
	type?: OktaAuthenticatorMethodType | null;
	_links?: OktaLinksSelfAndLifecycle | null;
};

export type OktaAuthenticatorMethodTotp = OktaAuthenticatorMethodBase & {
	settings?: {
		timeIntervalInSeconds?: OktaOtpTotpTimeIntervalInSeconds | null;
		encoding?: OktaOtpTotpEncoding | null;
		algorithm?: OktaOtpTotpAlgorithm | null;
		passCodeLength?: OktaOtpTotpPassCodeLength | null;
	} | null;
};

export type OktaAuthenticatorMethodTransactionType = string;

/** The type of authenticator method */
export type OktaAuthenticatorMethodType = string;

export type OktaAuthenticatorMethodWebAuthn = OktaAuthenticatorMethodBase & {
	/** The settings for the Passkey (FIDO2 WebAuthn) authenticator method */
	settings?: {
		/** The FIDO2 Authenticator Attestation Global Unique Identifiers (AAGUID) groups available to the Passkey (FIDO2 WebAuthn) authenticator */
		aaguidGroups?: Array<OktaAAGUIDGroupObject> | null;
		userVerification?: OktaUserVerificationEnumEnrollment | null;
		userVerificationForVerify?: OktaUserVerificationEnumForVerify | null;
		attachment?: OktaWebAuthnAttachmentEnum | null;
		rpId?: OktaWebAuthnRpId | null;
		enableAutofillUI?: OktaWebAuthnSettingEnableAutofillUI | null;
		residentKeyRequirement?: OktaWebAuthnSettingResidentKeyRequirement | null;
		showSignInWithAPasskeyButton?: OktaWebAuthnSettingShowSignInWithAPasskeyButton | null;
		certBasedAttestationValidation?: OktaWebAuthnSettingCertBasedAttestationValidation | null;
		hardwareProtected?: OktaWebAuthnSettingHardwareProtected | null;
		fipsCompliant?: OktaWebAuthnSettingFipsCompliant | null;
		allowSyncablePasskeys?: OktaWebAuthnSettingAllowSyncablePasskeys | null;
	} | null;
};

export type OktaAuthenticatorMethodWithVerifiableProperties =
	OktaAuthenticatorMethodBase & {
		verifiableProperties?: Array<OktaAuthenticatorMethodProperty> | null;
	};

/** Defines the authenticator specific parameters */
export type OktaAuthenticatorProfile = {
	/** The phone number for a `call` or `sms` authenticator enrollment. */
	phoneNumber?: string | null;
};

/** Defines the authenticator specific parameters */
export type OktaAuthenticatorProfileTacResponsePost = {
	/** The time when the TAC enrollment expires in the UTC timezone */
	expiresAt?: string | null;
	/** Determines whether an enrollment can be used more than once */
	multiUse?: boolean | null;
	/** A temporary access code used for authentication. It can be used one or more times and is valid for a defined period specified by the `ttl` property. The `tac` is returned in the response when the enrollment is created. It is not returned when the enrollment is retrieved. Issuing a new TAC… */
	tac?: string | null;
};

export type OktaAuthenticatorSimple = OktaAuthenticatorBase;

/** The type of authenticator */
export type OktaAuthenticatorType = string;

export type OktaAuthorizationServer = {
	accessTokenEncryptedResponseAlgorithm?: OktaAccessTokenKeyEncryptionAlgorithm | null;
	/** The recipients that the tokens are intended for. This becomes the `aud` claim in an access token. Okta currently supports only one audience. */
	audiences?: Array<string> | null;
	created?: string | null;
	credentials?: OktaAuthorizationServerCredentials | null;
	/** The description of the custom authorization server */
	description?: string | null;
	/** The ID of the custom authorization server */
	id?: string | null;
	/** The complete URL for the custom authorization server. This becomes the `iss` claim in an access token. */
	issuer?: string | null;
	/** Indicates which value is specified in the issuer of the tokens that a custom authorization server returns: the Okta org domain URL or a custom domain URL. `issuerMode` is visible if you have a custom URL domain configured or the Dynamic Issuer Mode feature enabled. If you have a custom URL… */
	issuerMode?: string | null;
	jwks?: OktaResourceServerJsonWebKeys | null;
	/** URL string that references a JSON Web Key Set for encrypting JWTs minted by the custom authorization server */
	jwks_uri?: string | null;
	lastUpdated?: string | null;
	/** The name of the custom authorization server */
	name?: string | null;
	status?: OktaLifecycleStatus | null;
	_links?: OktaAuthServerLinks | null;
};

export type OktaAuthorizationServerCredentials = {
	signing?: OktaAuthorizationServerCredentialsSigningConfig | null;
};

/** The Key rotation mode for the authorization server */
export type OktaAuthorizationServerCredentialsRotationMode = string;

export type OktaAuthorizationServerCredentialsSigningConfig = {
	/** The ID of the JSON Web Key used for signing tokens issued by the authorization server */
	kid?: string | null;
	/** The timestamp when the authorization server started using the `kid` for signing tokens */
	lastRotated?: string | null;
	/** The timestamp when the authorization server changes the Key for signing tokens. This is only returned when `rotationMode` is set to `AUTO`. */
	nextRotation?: string | null;
	rotationMode?: OktaAuthorizationServerCredentialsRotationMode | null;
	use?: OktaAuthorizationServerCredentialsUse | null;
};

/** How the key is used */
export type OktaAuthorizationServerCredentialsUse = string;

export type OktaAuthorizationServerJsonWebKey = {
	/** The algorithm used with the Key. Valid value: `RS256` */
	alg?: string | null;
	/** RSA key value (public exponent) for Key binding */
	e?: string | null;
	/** Unique identifier for the key */
	kid?: string | null;
	/** Cryptographic algorithm family for the certificate's keypair. Valid value: `RSA` */
	kty?: string | null;
	/** RSA modulus value that is used by both the public and private keys and provides a link between them */
	n?: string | null;
	/** An `ACTIVE` Key is used to sign tokens issued by the authorization server. Supported values: `ACTIVE`, `NEXT`, or `EXPIRED`<br> A `NEXT` Key is the next Key that the authorization server uses to sign tokens when Keys are rotated. The `NEXT` Key might not be listed if it hasn't been generated. An… */
	status?: string | null;
	/** Acceptable use of the key. Valid value: `sig` */
	use?: string | null;
	_links?: OktaLinksSelf | null;
};

export type OktaAuthorizationServerPolicy = {
	/** ID of the Policy */
	id?: string | null;
	/** Indicates that the Policy is an authorization server Policy */
	type?: string | null;
	/** Name of the Policy */
	name?: string | null;
	conditions?: OktaAuthorizationServerPolicyConditions | null;
	/** Description of the Policy */
	description?: string | null;
	/** Specifies the order in which this Policy is evaluated in relation to the other Policies in a custom authorization server */
	priority?: number | null;
	/** Specifies whether requests have access to this Policy */
	status?: string | null;
	/** Specifies whether Okta created this Policy */
	system?: boolean | null;
	/** Timestamp when the Policy was created */
	created?: string | null;
	/** Timestamp when the Policy was last updated */
	lastUpdated?: string | null;
	_links?:
		| (OktaLinksSelfAndLifecycle & {
				rules?: (OktaJsonValue & OktaHrefObject) | null;
		  })
		| null;
};

export type OktaAuthorizationServerPolicyConditions = {
	clients?: OktaClientPolicyCondition | null;
};

/** Identifies Users and Groups that are used together */
export type OktaAuthorizationServerPolicyPeopleCondition = {
	groups?: OktaAuthorizationServerPolicyRuleGroupCondition | null;
	users?: OktaAuthorizationServerPolicyRuleUserCondition | null;
};

export type OktaAuthorizationServerPolicyRule = {
	actions?: OktaAuthorizationServerPolicyRuleActions | null;
	conditions?: OktaAuthorizationServerPolicyRuleConditions | null;
	/** Timestamp when the rule was created */
	created?: string | null;
	/** Identifier of the rule */
	id?: string | null;
	/** Timestamp when the rule was last modified */
	lastUpdated?: string | null;
	/** Name of the rule */
	name?: string | null;
	/** Priority of the rule */
	priority?: number | null;
	/** Status of the rule */
	status?: string | null;
	/** Set to `true` for system rules. You can't delete system rules. */
	system?: boolean | null;
	/** Rule type */
	type?: string | null;
	_links?: OktaLinksSelfAndLifecycle | null;
};

export type OktaAuthorizationServerPolicyRuleActions = OktaPolicyRuleActions & {
	token?: OktaTokenAuthorizationServerPolicyRuleAction | null;
};

export type OktaAuthorizationServerPolicyRuleConditions = {
	grantTypes?: OktaGrantTypePolicyRuleCondition | null;
	people?: OktaAuthorizationServerPolicyPeopleCondition | null;
	scopes?: OktaOAuth2ScopesMediationPolicyRuleCondition | null;
};

/** Specifies a set of Groups whose Users are to be included */
export type OktaAuthorizationServerPolicyRuleGroupCondition = {
	/** Groups to be included */
	include?: Array<string> | null;
};

/** Specifies a set of Users to be included */
export type OktaAuthorizationServerPolicyRuleUserCondition = {
	/** Users to be included */
	include?: Array<string> | null;
};

export type OktaAuthorizationServerResourceHrefObject = {
	/** Link URI */
	href?: string | null;
	/** Link name */
	title?: string | null;
};

/** The org setting that automatically assigns the Okta Admin Console when an admin role is assigned */
export type OktaAutoAssignAdminAppSetting = {
	/** Automatically assigns the Okta Admin Console to the user when an admin role is assigned */
	autoAssignAdminAppSetting?: boolean | null;
};

export type OktaAutoLoginApplication = OktaApplication & {
	credentials?: OktaSchemeApplicationCredentials | null;
	/** A unique key is generated for the custom SWA app instance when you use AUTO_LOGIN `signOnMode`. */
	name?: string | null;
	settings?: OktaAutoLoginApplicationSettings | null;
};

export type OktaAutoLoginApplicationSettings = OktaApplicationSettings & {
	signOn?: OktaAutoLoginApplicationSettingsSignOn | null;
};

export type OktaAutoLoginApplicationSettingsSignOn = {
	/** Primary URL of the sign-in page for this app */
	loginUrl?: string | null;
	/** Secondary URL of the sign-in page for this app */
	redirectUrl?: string | null;
};

/** The schedule of auto-update configured by the admin */
export type OktaAutoUpdateSchedule = {
	/** The schedule of the update in cron format. The cron settings are limited to only the day of the month or the nth-day-of-the-week configurations. For example, `0 8 ? * 6#3` indicates every third Saturday at 8:00 AM. */
	cron?: string | null;
	/** Delay in days */
	delay?: number | null;
	/** Duration in minutes */
	duration?: number | null;
	/** Timestamp when the update finished (only for a successful or failed update, not for a cancelled update). Null is returned if the job hasn't finished once yet. */
	lastUpdated?: string | null;
	/** Timezone of where the scheduled job takes place */
	timezone?: string | null;
};

/** Your AWS account ID */
export type OktaAwsAccountId = string;

/** An alphanumeric name (no spaces) to identify this event source in AWS EventBridge */
export type OktaAwsEventSourceName = string;

/** The destination AWS region where your event source is located */
export type OktaAwsRegion = string;

export type OktaBASICSMTPAUTH = OktaBaseEmailServer & {
	/** The password of the user account that's used to sign in to your SMTP server */
	password?: string | null;
};

export type OktaBaseEmailDomain = {
	displayName?: string | null;
	userName?: string | null;
};

export type OktaBaseEmailServer = {
	/** Human-readable name for your SMTP server */
	alias?: string | null;
	authType?: OktaSmtpAuthType | null;
	/** If `true`, all email traffic is routed through your SMTP server */
	enabled?: boolean | null;
	/** Hostname or IP address of your SMTP server */
	host?: string | null;
	/** ID of your SMTP server */
	id?: string | null;
	/** Port number of your SMTP server */
	port?: number | null;
	/** Username that's used to access your SMTP server */
	username?: string | null;
};

export type OktaBasicApplicationSettings = OktaApplicationSettings & {
	app?: OktaBasicApplicationSettingsApplication | null;
};

export type OktaBasicApplicationSettingsApplication = {
	/** The URL of the authenticating site for this app */
	authURL?: string | null;
	/** The URL of the sign-in page for this app */
	url?: string | null;
};

export type OktaBasicAuthApplication = OktaApplication & {
	credentials?: OktaSchemeApplicationCredentials | null;
	/** `template_basic_auth` is the key name for a Basic Authentication scheme app instance */
	name?: string | null;
	settings?: OktaBasicApplicationSettings | null;
};

export type OktaBehaviorRule = {
	/** Timestamp when the Behavior Detection Rule was created */
	created?: string | null;
	/** ID of the Behavior Detection Rule */
	id?: string | null;
	/** Timestamp when the Behavior Detection Rule was last modified */
	lastUpdated?: string | null;
	/** Name of the Behavior Detection Rule */
	name?: string | null;
	status?: OktaLifecycleStatus | null;
	type?: OktaBehaviorRuleType | null;
	_link?: OktaLinksSelf | null;
};

export type OktaBehaviorRuleASN = OktaBehaviorRule & {
	settings?: OktaBehaviorRuleSettingsAnomalousASN | null;
};

export type OktaBehaviorRuleAnomalousDevice = OktaBehaviorRule & {
	settings?: OktaBehaviorRuleSettingsAnomalousDevice | null;
};

export type OktaBehaviorRuleAnomalousIP = OktaBehaviorRule & {
	settings?: OktaBehaviorRuleSettingsAnomalousIP | null;
};

export type OktaBehaviorRuleAnomalousLocation = OktaBehaviorRule & {
	settings?: OktaBehaviorRuleSettingsAnomalousLocation | null;
};

export type OktaBehaviorRuleSettings = Record<string, OktaJsonValue>;

export type OktaBehaviorRuleSettingsAnomalousASN =
	OktaBehaviorRuleSettingsHistoryBased;

export type OktaBehaviorRuleSettingsAnomalousDevice =
	OktaBehaviorRuleSettingsHistoryBased;

export type OktaBehaviorRuleSettingsAnomalousIP =
	OktaBehaviorRuleSettingsHistoryBased & {
		maxEventsUsedForEvaluation?: number | null;
	};

export type OktaBehaviorRuleSettingsAnomalousLocation =
	OktaBehaviorRuleSettingsHistoryBased & {
		granularity?: OktaLocationGranularity | null;
		/** Required when `granularity` is `LAT_LONG`. Radius from the provided coordinates in kilometers. */
		radiusKilometers?: number | null;
	};

export type OktaBehaviorRuleSettingsHistoryBased = OktaBehaviorRuleSettings & {
	maxEventsUsedForEvaluation?: number | null;
	minEventsNeededForEvaluation?: number | null;
};

export type OktaBehaviorRuleSettingsVelocity = OktaBehaviorRuleSettings & {
	velocityKph?: number | null;
};

export type OktaBehaviorRuleType = string;

export type OktaBehaviorRuleVelocity = OktaBehaviorRule & {
	settings?: OktaBehaviorRuleSettingsVelocity | null;
};

export type OktaBookmarkApplication = OktaApplication & {
	credentials?: OktaApplicationCredentials | null;
	/** `bookmark` is the key name for a Bookmark app */
	name?: string | null;
	settings?: OktaBookmarkApplicationSettings | null;
};

export type OktaBookmarkApplicationSettings = OktaApplicationSettings & {
	app?: OktaBookmarkApplicationSettingsApplication | null;
};

export type OktaBookmarkApplicationSettingsApplication = {
	/** Would you like Okta to add an integration for this app? */
	requestIntegration?: boolean | null;
	/** The URL of the launch page for this app */
	url?: string | null;
};

/** Bot protection configuration for the org */
export type OktaBotProtectionConfiguration = {
	enforcementType?: OktaBotProtectionEnforcementType | null;
	level?: OktaBotProtectionLevel | null;
	mode?: OktaBotProtectionMode | null;
	/** An array of authentication flows that have bot protection enabled */
	supportedFlows?: Array<OktaBotProtectionSupportedFlow> | null;
	_links?: OktaLinksSelf | null;
};

/** The type of enforcement to trigger when a bot is detected */
export type OktaBotProtectionEnforcementType = string;

/** The sensitivity level of bot detection */
export type OktaBotProtectionLevel = string;

/** The enforcement mode for bot protection */
export type OktaBotProtectionMode = string;

/** Authentication flows that support bot protection */
export type OktaBotProtectionSupportedFlow = string;

export type OktaBouncesRemoveListError = {
	/** An email address with a validation error */
	emailAddress?: string | null;
	/** Validation error reason */
	reason?: string | null;
};

export type OktaBouncesRemoveListResult = {
	/** A list of emails that wasn't added to the email-bounced remove list and the error reason */
	errors?: Array<OktaBouncesRemoveListError> | null;
};

export type OktaBrand = {
	/** Consent for updating the custom privacy URL. Not required when resetting the URL. */
	agreeToCustomPrivacyPolicy?: boolean | null;
	/** Custom privacy policy URL */
	customPrivacyPolicyUrl?: string | null;
	defaultApp?: OktaDefaultApp | null;
	/** The ID of the email domain */
	emailDomainId?: string | null;
	/** The Brand ID */
	id?: string | null;
	/** If `true`, the Brand is used for the Okta subdomain */
	isDefault?: boolean | null;
	locale?: OktaLanguage | null;
	/** The name of the Brand */
	name?: string | null;
	/** Removes "Powered by Okta" from the sign-in page in redirect authentication deployments, and "© [current year] Okta, Inc." from the Okta End-User Dashboard */
	removePoweredByOkta?: boolean | null;
};

/** Defines a list of domains with a subset of the properties for each domain */
export type OktaBrandDomains = {
	/** Each element of the array defines an individual domain */
	domains?: Array<OktaDomainResponse> | null;
};

export type OktaBrandWithEmbedded = OktaBrand & {
	_embedded?: {
		themes?: Array<OktaThemeResponse> | null;
		domains?: Array<OktaDomainResponse> | null;
		emailDomain?: OktaEmailDomainResponse | null;
	} | null;
	_links?:
		| (OktaLinksSelf & {
				themes?: OktaHrefObject | null;
		  })
		| null;
};

export type OktaBrowserPluginApplication = OktaApplication & {
	credentials?: OktaSchemeApplicationCredentials | null;
	/** The key name for the app definition */
	name?: string | null;
	settings?: OktaSwaApplicationSettings | null;
};

/** An entitlement in a governance bundle */
export type OktaBundleEntitlement = {
	/** The description of the role */
	description?: string | null;
	/** Entitlement ID */
	id?: string | null;
	/** The name of the role */
	name?: string | null;
	/** The role key */
	role?: string | null;
	/** Link relations available */
	_links?: {
		values?: (OktaHrefObject & OktaJsonValue) | null;
	} | null;
};

/** Entitlement list for a governance bundle */
export type OktaBundleEntitlementsResponse = {
	/** List of bundle entitlements */
	entitlements?: Array<OktaBundleEntitlement> | null;
	_links?:
		| (OktaLinksSelf &
				OktaJsonValue & {
					next?: OktaHrefObjectNextLink | null;
					bundle?: OktaBundleLink | null;
				})
		| null;
};

export type OktaBundleLink = OktaHrefObject & OktaJsonValue;

export type OktaCAPTCHAInstance = {
	/** The unique key for the CAPTCHA instance */
	id?: string | null;
	/** The name of the CAPTCHA instance */
	name?: string | null;
	/** The secret key issued from the CAPTCHA provider to perform server-side validation for a CAPTCHA token */
	secretKey?: string | null;
	/** The site key issued from the CAPTCHA provider to render a CAPTCHA on a page */
	siteKey?: string | null;
	type?: OktaCAPTCHAType | null;
	_links?: OktaLinksSelf | null;
};

/** The type of CAPTCHA provider */
export type OktaCAPTCHAType = string;

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the current status of a CSR object using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. This object is used for dynamic… */
export type OktaCSRLinks = {
	publish?: OktaHrefCsrPublishLink | null;
	self?: OktaHrefCsrSelfLink | null;
};

export type OktaCallerContext = {
	/** Indicates whether the calling application is managed. This condition can only be applied to ANDROID device assurance policies and requires its parent rule to include both the `registered` and `managed` conditions. */
	managedApp?: boolean | null;
};

/** Determines whether Okta assigns a new app account to each user managed by Okta. Okta doesn't create a new account if it detects that the username specified in Okta already exists in the app. The user's Okta username is assigned by default. */
export type OktaCapabilitiesCreateObject = {
	lifecycleCreate?: OktaLifecycleCreateSettingObject | null;
};

/** Defines user import rules */
export type OktaCapabilitiesImportRulesObject = {
	userCreateAndMatch?: OktaCapabilitiesImportRulesUserCreateAndMatchObject | null;
};

/** Rules for matching and creating users */
export type OktaCapabilitiesImportRulesUserCreateAndMatchObject = {
	/** Allows user import upon partial matching. Partial matching occurs when the first and last names of an imported user match those of an existing Okta user, even if the username or email attributes don't match. */
	allowPartialMatch?: boolean | null;
	/** If set to `true`, imported new users are automatically activated. */
	autoActivateNewUsers?: boolean | null;
	/** If set to `true`, exact-matched users are automatically confirmed on activation. If set to `false`, exact-matched users need to be confirmed manually. */
	autoConfirmExactMatch?: boolean | null;
	/** If set to `true`, imported new users are automatically confirmed on activation. This doesn't apply to imported users that already exist in Okta. */
	autoConfirmNewUsers?: boolean | null;
	/** If set to `true`, partially matched users are automatically confirmed on activation. If set to `false`, partially matched users need to be confirmed manually. */
	autoConfirmPartialMatch?: boolean | null;
	/** Determines the attribute to match users */
	exactMatchCriteria?: string | null;
};

/** Defines import settings */
export type OktaCapabilitiesImportSettingsObject = {
	schedule?: OktaImportScheduleObject | null;
	username?: OktaImportUsernameObject | null;
};

/** Defines the configuration for the INBOUND_PROVISIONING feature */
export type OktaCapabilitiesInboundProvisioningObject = {
	importRules?: OktaCapabilitiesImportRulesObject | null;
	importSettings?: OktaCapabilitiesImportSettingsObject | null;
};

/** Defines the configurations for the USER_PROVISIONING feature */
export type OktaCapabilitiesObject = {
	create?: OktaCapabilitiesCreateObject | null;
	update?: OktaCapabilitiesUpdateObject | null;
};

/** Determines whether updates to a user's profile are pushed to the app */
export type OktaCapabilitiesUpdateObject = {
	lifecycleDeactivate?: OktaLifecycleDeactivateSettingObject | null;
	password?: OktaPasswordSettingObject | null;
	profile?: OktaProfileSettingObject | null;
};

/** An app in the OIN catalog */
export type OktaCatalogApplication = {
	/** Category for the app in the OIN catalog */
	category?: string | null;
	/** Description of the app in the OIN catalog */
	description?: string | null;
	/** OIN catalog app display name */
	displayName?: string | null;
	/** Features supported by the app. See app [features](/openapi/okta-management/management/application/listapplications#application/listapplications/t=response&c=200&path=&d=0/features). */
	features?: Array<string> | null;
	/** ID of the app instance. Okta returns this property only for apps not in the OIN catalog. */
	id?: string | null;
	/** Timestamp when the object was last updated */
	lastUpdated?: string | null;
	/** App key name. For OIN catalog apps, this is a unique key for the app definition. */
	name?: string | null;
	/** Authentication mode for the app. See app [signOnMode](/openapi/okta-management/management/application/listapplications#application/listapplications/t=response&c=200&path=&d=0/signonmode). */
	signOnModes?: Array<string> | null;
	status?: OktaCatalogApplicationStatus | null;
	/** OIN verification status of the catalog app */
	verificationStatus?: string | null;
	/** Website of the OIN catalog app */
	website?: string | null;
	/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification */
	_links?: {
		/** List of app logo resources */
		logo?: Array<OktaHrefObjectLogoLink> | null;
		self?: OktaHrefObjectSelfLink | null;
	} | null;
};

/** App status */
export type OktaCatalogApplicationStatus = string;

/** Determines whether a change in a user's password also updates the user's password in the app */
export type OktaChangeEnum = string;

export type OktaChannelBinding = {
	required?: OktaRequiredEnum | null;
	style?: string | null;
};

export type OktaChildOrg = {
	admin?: OktaOrgCreationAdmin | null;
	/** Timestamp when the org was created */
	created?: string | null;
	/** Edition for the org. `SKU` is the only supported value. */
	edition?: string | null;
	/** Org ID */
	id?: string | null;
	/** Timestamp when the org was last updated */
	lastUpdated?: string | null;
	/** Unique name of the org. This name appears in the HTML `<title>` tag of the new org sign-in page. Only less than 4-width UTF-8 encoded characters are allowed. */
	name?: string | null;
	/** Settings associated with the created org */
	settings?: Record<string, OktaJsonValue> | null;
	/** Status of the org. `ACTIVE` is returned after the org is created. */
	status?: string | null;
	/** Subdomain of the org. Must be unique and include no spaces. */
	subdomain?: string | null;
	/** API token associated with the child org super admin account. Use this API token to provision resources (such as policies, apps, and groups) on the newly created child org. This token is revoked if the super admin account is deactivated. > **Note:** If this API token expires, sign in to the Admin… */
	token?: string | null;
	/** Type of returned `token`. See [Okta API tokens](https://developer.okta.com/docs/guides/create-an-api-token/main/#okta-api-tokens). */
	tokenType?: string | null;
	/** Default website for the org */
	website?: string | null;
	/** Specifies available link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification */
	_links?: Record<string, OktaJsonValue> | null;
};

/** Current version of the Chrome Browser */
export type OktaChromeBrowserVersion = {
	minimum?: string | null;
};

/** The type of user classification */
export type OktaClassificationType = string;

/** Specifies which clients are included in the policy */
export type OktaClientPolicyCondition = {
	/** Which clients are included in the policy */
	include?: Array<string> | null;
};

/** The org setting that assigns the super admin role by default to a public client app */
export type OktaClientPrivilegesSetting = {
	/** If true, assigns the super admin role by default to new public client apps */
	clientPrivilegesSetting?: boolean | null;
};

export type OktaClientUpdatePolicy = OktaPolicy & {
	/** Policy conditions aren't supported for this policy type. */
	conditions?: string | null;
};

export type OktaClientUpdatePolicyRule = OktaPolicyRule & {
	/** The action to take based on the risk event */
	actions?: {
		/** The object that contains the `actions` array */
		updateControls?: {
			/** The `updateControls` object's `actions` array supports one action type that determines if an Okta Verify client version update is allowed. */
			actions?: Array<OktaClientUpdatePolicyRuleActionsObject> | null;
		} | null;
	} | null;
	/** Rule conditions aren't supported for this policy type. */
	conditions?: string | null;
};

export type OktaClientUpdatePolicyRuleActionsObject = {
	action?: string | null;
	value?: string | null;
};

export type OktaCompliance = {
	fips?: OktaFipsEnum | null;
};

/** Conditions of applying realm assignment */
export type OktaConditions = {
	expression?: OktaExpression | null;
	/** ID of the profile source */
	profileSourceId?: string | null;
};

/** The signing key rotation setting for the provisioning connection */
export type OktaConnectionsSigningRotationMode = string;

export type OktaContentSecurityPolicySetting = {
	mode?: string | null;
	reportUri?: string | null;
	srcList?: Array<string> | null;
};

/** Timestamp when the object was created */
export type OktaCreated = string;

export type OktaCsr = {
	created?: OktaCreatedProperty | null;
	csr?: string | null;
	id?: string | null;
	kty?: string | null;
	_links?: OktaCSRLinks | null;
};

/** Describes allowed HTTP verbs for the `href` */
export type OktaCsrPublishHrefHints = {
	allow?: Array<string> | null;
};

/** Describes allowed HTTP verbs for the `href` */
export type OktaCsrSelfHrefHints = {
	allow?: Array<string> | null;
};

export type OktaCustomAAGUIDResponseObject = {
	/** A unique 128-bit identifier that's assigned to a specific model of security key or authenticator */
	aaguid?: string | null;
	attestationRootCertificates?: OktaAttestationRootCertificatesResponse | null;
	authenticatorCharacteristics?: OktaAAGUIDAuthenticatorCharacteristics | null;
	/** The product name associated with the AAGUID */
	name?: string | null;
	_links?: OktaLinksSelf | null;
};

/** User verification setting */
export type OktaCustomAppUserVerificationEnum = string;

export type OktaCustomRole = {
	assignmentType?: OktaRoleAssignmentType | null;
	/** Timestamp when the object was created */
	created?: string | null;
	/** Binding object ID */
	id?: string | null;
	/** Label for the role assignment */
	label?: string | null;
	/** Timestamp when the object was last updated */
	lastUpdated?: string | null;
	/** Resource set ID */
	'resource-set'?: string | null;
	/** Role ID */
	role?: string | null;
	status?: (OktaLifecycleStatus & OktaJsonValue) | null;
	type?: OktaRoleType | null;
	_links?: OktaLinksCustomRoleResponse | null;
};

export type OktaCustomTelephonyProviderCredentialResponse = {
	/** Indicates whether the provider is enabled and can be used */
	enabled?: boolean | null;
	/** ID of the custom telephony provider */
	id?: string | null;
	/** Indicates whether the provider is the primary telephony provider */
	isPrimaryProvider?: boolean | null;
	/** The types of telephony operations (SMS or Voice) that you use with your telephony provider. `ALL` is the only valid value. It indicates that your provider can handle both SMS messages and voice calls. You're not required to use both types of telephony operations, but your provider can support both. */
	providerCapability?: string | null;
	/** Name of the telephony provider */
	providerName?: string | null;
	providerSettings?: OktaCustomTelephonyProviderSettings | null;
	/** The account string identifier (SID) for your telephony provider account. Your telephony provider gives you this SID. */
	providerSid?: string | null;
};

/** Response for credentials of multiple custom telephony providers */
export type OktaCustomTelephonyProviderCredentialsResponse =
	Array<OktaCustomTelephonyProviderCredentialResponse>;

/** Settings for custom telephony provider. These settings vary based on the telephony provider and the type of telephony operation (SMS or Voice). For `sms` and `call`, you can select one method per telephony operation (`sms` and `call`) for sending messages or voice calls. > **Note:** Configure… */
export type OktaCustomTelephonyProviderSettings = {
	/** Method for making voice calls. Choose one method for making voice calls based on your telephony provider setup. */
	call?:
		| (
				| OktaCustomTelephonyProviderSettingsTwilioVerify
				| OktaCustomTelephonyProviderSettingsTwilioPhoneNumber
				| OktaCustomTelephonyProviderSettingsTwilioCallerId
				| OktaCustomTelephonyProviderSettingsTelesignServiceCall
		  )
		| null;
	/** Method for sending SMS messages. Choose one method for sending SMS messages based on your telephony provider setup. */
	sms?:
		| (
				| OktaCustomTelephonyProviderSettingsTwilioVerify
				| OktaCustomTelephonyProviderSettingsTwilioPhoneNumber
				| OktaCustomTelephonyProviderSettingsTwilioMessagingService
				| OktaCustomTelephonyProviderSettingsTelesignServiceSms
		  )
		| null;
};

export type OktaCustomTelephonyProviderSettingsTelesignServiceCall = {
	/** The Telesign service identifier used for sending making calls. You can find this value in your Telesign console. The `telesignVerifyService` method uses Telesign's [Verify API](https://developer.telesign.com/enterprise/docs/verify-api-overview). And the `telesignVoiceService` method uses… */
	telesignService?: string | null;
};

export type OktaCustomTelephonyProviderSettingsTelesignServiceSms = {
	/** The Telesign service identifier used for sending SMS messages. You can find this value in your Telesign console. The `telesignVerifyService` method uses Telesign's [Verify API](https://developer.telesign.com/enterprise/docs/verify-api-overview). And the `telesignMessagingService` method uses… */
	telesignService?: string | null;
};

export type OktaCustomTelephonyProviderSettingsTwilioCallerId = {
	/** The Twilio caller ID that's used for making calls. You can find this value in your Twilio console. This method uses Twilio's [Programmable Voice API](https://www.twilio.com/docs/voice). */
	twilioCallerId?: string | null;
};

export type OktaCustomTelephonyProviderSettingsTwilioMessagingService = {
	/** The Twilio Messaging Service SID used for sending SMS messages. You can find this value in your Twilio console. This method uses Twilio's [Programmable Messaging API](https://www.twilio.com/docs/messaging). */
	twilioMessageSid?: string | null;
};

export type OktaCustomTelephonyProviderSettingsTwilioPhoneNumber = {
	/** The Twilio phone number that's used for sending SMS messages or voice calls. You can find this value in your Twilio console. This method uses Twilio's [Programmable Messaging API](https://www.twilio.com/docs/messaging). */
	twilioPhoneNumber?: string | null;
};

export type OktaCustomTelephonyProviderSettingsTwilioVerify = {
	/** The Twilio Verify Service SID used for sending verification messages or calls. You can find this value in your Twilio console. This method uses Twilio's [Verify API](https://www.twilio.com/docs/verify/api). */
	twilioVerifySid?: string | null;
};

export type OktaCustomizablePage = {
	/** The HTML for the page */
	pageContent?: string | null;
};

/** DNS TXT record that must be registered for an RP ID domain that requires verification. This is used to verify the domain ownership for the WebAuthn RP ID configuration. After the domain ownership is verified, the `DNSRecord` isn't returned in the response. */
export type OktaDNSRecordAuthenticators = {
	/** The DNS record name */
	fqdn?: string | null;
	recordType?: OktaDNSRecordTypeAuthenticators | null;
	/** The DNS record verification value */
	verificationValue?: string | null;
};

/** DNS records to be registered for the domain */
export type OktaDNSRecordDomains = {
	/** DNS TXT record expiration */
	expiration?: string | null;
	/** DNS record name */
	fqdn?: string | null;
	recordType?: OktaDNSRecordTypeDomains | null;
	/** DNS record value */
	values?: Array<string> | null;
};

export type OktaDNSRecordTypeAuthenticators = string;

export type OktaDNSRecordTypeDomains = string;

/** Status whether a domain has been failed over or not */
export type OktaDRStatusItem = {
	/** Domain for your org */
	domain?: string | null;
	/** Indicates if the domain has been failed over */
	isFailedOver?: boolean | null;
};

/** Google Chrome Device Trust Connector provider */
export type OktaDTCChromeOS = {
	/** Indicates whether the AllowScreenLock enterprise policy is enabled */
	allowScreenLock?: boolean | null;
	browserVersion?: OktaChromeBrowserVersion | null;
	/** Indicates if a software stack is used to communicate with the DNS server */
	builtInDnsClientEnabled?: boolean | null;
	/** Indicates whether access to the Chrome Remote Desktop application is blocked through a policy */
	chromeRemoteDesktopAppBlocked?: boolean | null;
	/** Enrollment domain of the customer that is currently managing the device */
	deviceEnrollmentDomain?: string | null;
	/** Indicates whether the main disk is encrypted */
	diskEncrypted?: boolean | null;
	keyTrustLevel?: OktaKeyTrustLevelOSMode | null;
	/** Indicates whether the device is enrolled in ChromeOS device management */
	managedDevice?: boolean | null;
	/** Indicates whether a firewall is enabled at the OS-level on the device */
	osFirewall?: boolean | null;
	osVersion?: OktaOSVersionFourComponents | null;
	passwordProtectionWarningTrigger?: OktaPasswordProtectionWarningTrigger | null;
	/** Indicates whether enterprise-grade (custom) unsafe URL scanning is enabled */
	realtimeUrlCheckMode?: boolean | null;
	safeBrowsingProtectionLevel?: OktaSafeBrowsingProtectionLevel | null;
	/** Indicates whether the device is password-protected */
	screenLockSecured?: boolean | null;
	/** Indicates whether the Site Isolation (also known as **Site Per Process**) setting is enabled */
	siteIsolationEnabled?: boolean | null;
};

/** Google Chrome Device Trust Connector provider */
export type OktaDTCMacOS = {
	browserVersion?: OktaChromeBrowserVersion | null;
	/** Indicates if a software stack is used to communicate with the DNS server */
	builtInDnsClientEnabled?: boolean | null;
	/** Indicates whether access to the Chrome Remote Desktop application is blocked through a policy */
	chromeRemoteDesktopAppBlocked?: boolean | null;
	/** Enrollment domain of the customer that is currently managing the device */
	deviceEnrollmentDomain?: string | null;
	/** Indicates whether the main disk is encrypted */
	diskEncrypted?: boolean | null;
	keyTrustLevel?: OktaKeyTrustLevelBrowserKey | null;
	/** Indicates whether a firewall is enabled at the OS-level on the device */
	osFirewall?: boolean | null;
	osVersion?: OktaOSVersionThreeComponents | null;
	passwordProtectionWarningTrigger?: OktaPasswordProtectionWarningTrigger | null;
	/** Indicates whether enterprise-grade (custom) unsafe URL scanning is enabled */
	realtimeUrlCheckMode?: boolean | null;
	safeBrowsingProtectionLevel?: OktaSafeBrowsingProtectionLevel | null;
	/** Indicates whether the device is password-protected */
	screenLockSecured?: boolean | null;
	/** Indicates whether the Site Isolation (also known as **Site Per Process**) setting is enabled */
	siteIsolationEnabled?: boolean | null;
};

/** Google Chrome Device Trust Connector provider */
export type OktaDTCWindows = {
	/** Indicates whether antivirus software is enabled */
	antivirusEnabled?: boolean | null;
	browserVersion?: OktaChromeBrowserVersion | null;
	/** Indicates if a software stack is used to communicate with the DNS server */
	builtInDnsClientEnabled?: boolean | null;
	/** Indicates whether access to the Chrome Remote Desktop application is blocked through a policy */
	chromeRemoteDesktopAppBlocked?: boolean | null;
	/** Agent ID of an installed CrowdStrike agent */
	crowdStrikeAgentId?: string | null;
	/** Customer ID of an installed CrowdStrike agent */
	crowdStrikeCustomerId?: string | null;
	/** Enrollment domain of the customer that is currently managing the device */
	deviceEnrollmentDomain?: string | null;
	/** Indicates whether the main disk is encrypted */
	diskEncrypted?: boolean | null;
	keyTrustLevel?: OktaKeyTrustLevelBrowserKey | null;
	/** Indicates whether a firewall is enabled at the OS-level on the device */
	osFirewall?: boolean | null;
	osVersion?: OktaOSVersionFourComponents | null;
	passwordProtectionWarningTrigger?: OktaPasswordProtectionWarningTrigger | null;
	/** Indicates whether enterprise-grade (custom) unsafe URL scanning is enabled */
	realtimeUrlCheckMode?: boolean | null;
	safeBrowsingProtectionLevel?: OktaSafeBrowsingProtectionLevel | null;
	/** Indicates whether the device is password-protected */
	screenLockSecured?: boolean | null;
	/** Indicates whether the device's startup software has its Secure Boot feature enabled */
	secureBootEnabled?: boolean | null;
	/** Indicates whether the Site Isolation (also known as **Site Per Process**) setting is enabled */
	siteIsolationEnabled?: boolean | null;
	/** Indicates whether Chrome is blocking third-party software injection */
	thirdPartyBlockingEnabled?: boolean | null;
	/** Windows domain that the current machine has joined */
	windowsMachineDomain?: string | null;
	/** Windows domain for the current OS user */
	windowsUserDomain?: string | null;
};

/** An [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Combined_date_and_time_representations) formatted date and time. */
export type OktaDateTime = string;

export type OktaDefaultApp = {
	/** ID for the App instance */
	appInstanceId?: string | null;
	/** Name for the app instance */
	appLinkName?: string | null;
	/** Application URI for classic Orgs */
	classicApplicationUri?: string | null;
};

/** A key object with public key details */
export type OktaDetailedHookKeyInstance = {
	/** Timestamp when the key was created */
	created?: string | null;
	/** The unique Okta ID of this key record */
	id?: string | null;
	/** Whether this key is currently in use by other applications */
	isUsed?: string | null;
	/** The alias of the public key */
	keyId?: string | null;
	/** Timestamp when the key was updated */
	lastUpdated?: string | null;
	/** Display name of the key */
	name?: string | null;
	_embedded?: OktaEmbedded | null;
};

export type OktaDetectedRiskEvents = string;

export type OktaDevice = {
	/** Timestamp when the device was created */
	created?: string | null;
	/** Unique key for the device */
	id?: string | null;
	/** Timestamp when the device record was last updated. Updates occur when Okta collects and saves device signals during authentication, and when the lifecycle state of the device changes. */
	lastUpdated?: string | null;
	profile?: OktaDeviceProfile | null;
	resourceAlternateId?: string | null;
	resourceDisplayName?: OktaDeviceDisplayName | null;
	/** Alternate key for the `id` */
	resourceId?: string | null;
	resourceType?: string | null;
	status?: OktaDeviceStatus | null;
	_links?: OktaLinksSelfAndFullUsersLifecycle | null;
};

/** <x-lifecycle class="oie"></x-lifecycle> Specifies the device condition to match on */
export type OktaDeviceAccessPolicyRuleCondition = {
	assurance?: OktaDevicePolicyRuleConditionAssurance | null;
	/** Indicates if the device is managed. A device is considered managed if it's part of a device management system. */
	managed?: boolean | null;
	/** Indicates if the device is registered. A device is registered if the User enrolls with Okta Verify that's installed on the device. When the `managed` property is passed, you must also include the `registered` property and set it to `true`. */
	registered?: boolean | null;
};

export type OktaDeviceAssurance = {
	createdBy?: string | null;
	createdDate?: string | null;
	/** Represents the remediation mode of this device assurance policy when users are denied access due to device noncompliance */
	displayRemediationMode?: string | null;
	gracePeriod?: OktaGracePeriod | null;
	id?: string | null;
	lastUpdate?: string | null;
	lastUpdatedBy?: string | null;
	/** Display name of the device assurance policy */
	name?: string | null;
	platform?: OktaPlatform | null;
	_links?: OktaLinksSelf | null;
};

export type OktaDeviceAssuranceAndroidPlatform = OktaDeviceAssurance & {
	callerContext?: OktaCallerContext | null;
	diskEncryptionType?: {
		include?: Array<OktaDiskEncryptionTypeAndroid> | null;
	} | null;
	jailbreak?: boolean | null;
	osVersion?: OktaOSVersion | null;
	screenLockType?: {
		include?: Array<OktaScreenLockType> | null;
	} | null;
	secureHardwarePresent?: boolean | null;
	/** Settings for third-party signal providers (based on the `ANDROID` platform) */
	thirdPartySignalProviders?: {
		androidDeviceTrust?: OktaAndroidDeviceTrust | null;
		devicePostureIdP?: OktaDevicePostureIdP | null;
	} | null;
};

export type OktaDeviceAssuranceChromeOSPlatform = OktaDeviceAssurance & {
	/** Settings for third-party signal providers (based on the `CHROMEOS` platform) */
	thirdPartySignalProviders?: {
		dtc?: OktaDTCChromeOS | null;
		devicePostureIdP?: OktaDevicePostureIdP | null;
	} | null;
};

export type OktaDeviceAssuranceIOSPlatform = OktaDeviceAssurance & {
	jailbreak?: boolean | null;
	osVersion?: OktaOSVersion | null;
	screenLockType?: {
		include?: Array<OktaScreenLockType> | null;
	} | null;
	/** Settings for third-party signal providers (based on the `IOS` platform) */
	thirdPartySignalProviders?: {
		devicePostureIdP?: OktaDevicePostureIdP | null;
	} | null;
};

export type OktaDeviceAssuranceMacOSPlatform = OktaDeviceAssurance & {
	diskEncryptionType?: {
		include?: Array<OktaDiskEncryptionTypeDesktop> | null;
	} | null;
	osVersion?: OktaOSVersion | null;
	screenLockType?: {
		include?: Array<OktaScreenLockType> | null;
	} | null;
	secureHardwarePresent?: boolean | null;
	/** Settings for third-party signal providers (based on the `MACOS` platform) */
	thirdPartySignalProviders?: {
		dtc?: OktaDTCMacOS | null;
		devicePostureIdP?: OktaDevicePostureIdP | null;
	} | null;
};

export type OktaDeviceAssuranceWindowsPlatform = OktaDeviceAssurance & {
	diskEncryptionType?: {
		include?: Array<OktaDiskEncryptionTypeDesktop> | null;
	} | null;
	osVersion?: OktaOSVersionFourComponents | null;
	/** Specifies the Windows version requirements for the assurance policy. Each requirement must correspond to a different major version (Windows 11 or Windows 10). If a requirement isn't specified for a major version, then devices on that major version satisfy the condition. There are two types of OS… */
	osVersionConstraints?: Array<OktaOSVersionConstraint> | null;
	screenLockType?: {
		include?: Array<OktaScreenLockType> | null;
	} | null;
	secureHardwarePresent?: boolean | null;
	/** Settings for third-party signal providers (based on the `WINDOWS` platform) */
	thirdPartySignalProviders?: {
		dtc?: OktaDTCWindows | null;
		devicePostureIdP?: OktaDevicePostureIdP | null;
	} | null;
};

export type OktaDeviceContextProvider = {
	/** Unique identifier for the device context provider */
	id?: string | null;
	/** Identifies the type of device context provider */
	key?: string | null;
	/** Whether or not the device context provider is used to identify the user. `IGNORE` prevents the device context provider from being used to authenticate the user. Identification of the device and device context collection happens regardless of this setting. */
	userIdentification?: string | null;
};

/** Display name of the device */
export type OktaDeviceDisplayName = {
	/** Indicates whether the associated value is Personal Identifiable Information (PII) and requires masking */
	sensitive?: boolean | null;
	/** Display name of the device */
	value?: string | null;
};

export type OktaDeviceIntegrations = {
	/** The display name of the device integration */
	displayName?: string | null;
	/** The ID of the device integration */
	id?: string | null;
	metadata?: OktaDeviceIntegrationsMetadata | null;
	name?: OktaDeviceIntegrationsName | null;
	platform?: OktaDeviceIntegrationsPlatform | null;
	status?: OktaDeviceIntegrationsStatus | null;
	_links?: OktaLinksSelfAndLifecycle | null;
};

/** The metadata of the device integration */
export type OktaDeviceIntegrationsMetadata =
	| {
			type?: string | null;
			serviceAccountName?: string | null;
			serviceAccountEmail?: string | null;
	  }
	| {
			type?: string | null;
			provider?: string | null;
			enrollmentUrl?: string | null;
			idpId?: string | null;
	  }
	| {
			type?: string | null;
			idpId?: string | null;
	  };

/** The namespace of the device integration */
export type OktaDeviceIntegrationsName = string;

export type OktaDeviceIntegrationsPlatform = string;

/** The status of the device integration */
export type OktaDeviceIntegrationsStatus = string;

/** Indicates how well a device can enforce app integrity */
export type OktaDeviceIntegrity = string;

export type OktaDeviceList = OktaDevice & {
	/** List of associated users for the device if the `expand=user` query parameter is specified in the request. Use `expand=userSummary` to get only a summary of each associated user for the device. */
	_embedded?: {
		/** Users for the device */
		users?: Array<OktaDeviceUser> | null;
	} | null;
};

/** OS platform of the device */
export type OktaDevicePlatform = string;

/** Specifies [device assurance policies](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/DeviceAssurance/) in the policy rule */
export type OktaDevicePolicyRuleConditionAssurance = {
	/** Specifies the device assurance policy ID */
	include?: Array<string> | null;
};

export type OktaDevicePostureCheck = {
	/** User who created the device posture check */
	createdBy?: string | null;
	/** Time the device posture check was created */
	createdDate?: string | null;
	/** Description of the device posture check */
	description?: string | null;
	/** The ID of the device posture check */
	id?: string | null;
	/** Time the device posture check was updated */
	lastUpdate?: string | null;
	/** User who updated the device posture check */
	lastUpdatedBy?: string | null;
	mappingType?: OktaDevicePostureChecksMappingType | null;
	/** Display name of the device posture check */
	name?: string | null;
	platform?: OktaDevicePostureChecksPlatform | null;
	/** OSQuery for the device posture check */
	query?: string | null;
	remediationSettings?: OktaDevicePostureChecksRemediationSettings | null;
	type?: OktaDevicePostureChecksType | null;
	/** Unique name of the device posture check */
	variableName?: string | null;
	_links?: OktaLinksSelf | null;
};

/** Represents how the device posture check is rendered in device assurance policies */
export type OktaDevicePostureChecksMappingType = string;

export type OktaDevicePostureChecksPlatform = string;

/** Represents the remediation instructions shown to the end user when the device posture check fails */
export type OktaDevicePostureChecksRemediationSettings = {
	link?: {
		/** Default URL for the link. This property is only relevant if type is set to `BUILTIN`. If type is set to `CUSTOM`, this field is ignored. */
		defaultUrl?: string | null;
		/** Custom URL for the link */
		customUrl?: string | null;
	} | null;
	message?: {
		/** Default i18n key for the message. This property is only relevant if type is set to `BUILTIN`. If type is set to `CUSTOM`, this field is ignored. */
		defaultI18nKey?: string | null;
		/** Custom text for the message */
		customText?: string | null;
	} | null;
};

export type OktaDevicePostureChecksType = string;

/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Device Posture IdP provider */
export type OktaDevicePostureIdP = {
	/** Indicates whether the device is compliant according to the custom IDP */
	compliant?: boolean | null;
	/** Indicates whether the device is managed according to the custom IDP */
	managed?: boolean | null;
};

export type OktaDeviceProfile = {
	diskEncryptionType?: OktaDiskEncryptionTypeDef | null;
	/** Display name of the device */
	displayName?: string | null;
	/** International Mobile Equipment Identity (IMEI) of the device */
	imei?: string | null;
	/** Indicates if the device is jailbroken or rooted. Only applicable to `IOS` and `ANDROID` platforms */
	integrityJailbreak?: boolean | null;
	/** Indicates if the device is managed by mobile device management (MDM) software */
	managed?: boolean | null;
	/** Name of the manufacturer of the device */
	manufacturer?: string | null;
	/** Mobile equipment identifier of the device */
	meid?: string | null;
	/** Model of the device */
	model?: string | null;
	/** Version of the device OS */
	osVersion?: string | null;
	platform?: OktaDevicePlatform | null;
	/** Indicates if the device is registered at Okta */
	registered?: boolean | null;
	/** Indicates if the device contains a secure hardware functionality */
	secureHardwarePresent?: boolean | null;
	/** Serial number of the device */
	serialNumber?: string | null;
	/** Windows Security identifier of the device */
	sid?: string | null;
	/** Windows Trusted Platform Module hash value */
	tpmPublicKeyHash?: string | null;
	/** macOS Unique device identifier of the device */
	udid?: string | null;
};

export type OktaDeviceProvider = {
	payload?: OktaOktaVerifyPayload | null;
	/** The version of the payload schema */
	payloadVersion?: string | null;
	/** The name of the provider */
	provider?: string | null;
};

export type OktaDeviceSignalCollectionPlatformConditionEvaluatorPlatform = {
	os?: OktaDeviceSignalCollectionPlatformConditionEvaluatorPlatformOperatingSystem | null;
	type?: OktaDeviceSignalCollectionPolicyPlatformType | null;
};

export type OktaDeviceSignalCollectionPlatformConditionEvaluatorPlatformOperatingSystem =
	{
		expression?: string | null;
		type?: OktaDeviceSignalCollectionPolicyPlatformOperatingSystemType | null;
		version?: OktaPlatformConditionEvaluatorPlatformOperatingSystemVersion | null;
	};

/** Specifies a particular platform or device to match on */
export type OktaDeviceSignalCollectionPlatformPolicyRuleCondition = {
	exclude?: Array<OktaDeviceSignalCollectionPlatformConditionEvaluatorPlatform> | null;
	include?: Array<OktaDeviceSignalCollectionPlatformConditionEvaluatorPlatform> | null;
};

export type OktaDeviceSignalCollectionPolicy = OktaPolicy & {
	/** Policy conditions aren't supported. Conditions are applied at the rule level for this policy type. */
	conditions?: string | null;
	_embedded?: {
		/** The resource that this policy controls. For the [Okta account management policy](https://developer.okta.com/docs/guides/okta-account-management-policy/main/#example-response), `END_USER_ACCOUNT_MANAGEMENT` is returned. For other policies, `APP` is returned. */
		resourceType?: string | null;
	} | null;
};

/** The type of operating system */
export type OktaDeviceSignalCollectionPolicyPlatformOperatingSystemType =
	string;

/** The type of platform */
export type OktaDeviceSignalCollectionPolicyPlatformType = string;

export type OktaDeviceSignalCollectionPolicyRule = OktaPolicyRule & {
	actions?: OktaDeviceSignalCollectionPolicyRuleActions | null;
	conditions?: OktaDeviceSignalCollectionPolicyRuleConditions | null;
};

/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle></x-lifecycle-container>Specifies actions to be taken, or operations that may be allowed, if the rule conditions are satisfied */
export type OktaDeviceSignalCollectionPolicyRuleActions = {
	deviceSignalCollection?: OktaDeviceSignalCollectionPolicyRuleDeviceSignalCollection | null;
};

/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle></x-lifecycle-container>Specifies conditions that must be met during policy evaluation to apply the rule. All policy conditions, as well as conditions for at least one rule must be met to apply the settings specified in the policy and… */
export type OktaDeviceSignalCollectionPolicyRuleConditions = {
	network?: OktaPolicyNetworkCondition | null;
	platform?: OktaDeviceSignalCollectionPlatformPolicyRuleCondition | null;
};

/** Specifies how device context is collected when a user attempts to sign in */
export type OktaDeviceSignalCollectionPolicyRuleDeviceSignalCollection = {
	/** Contains the device context provider configuration */
	deviceContextProviders?: Array<OktaDeviceContextProvider> | null;
};

/** The state object of the device */
export type OktaDeviceStatus = string;

export type OktaDeviceUser = {
	/** Timestamp when device was created */
	created?: string | null;
	/** The management status of the device */
	managementStatus?: string | null;
	/** Screen lock type of the device */
	screenLockType?: string | null;
	user?: OktaUser | null;
};

export type OktaDeviceWithProviders = OktaDevice & {
	/** List of providers for the device when the `expand=providers` query parameter is specified */
	providers?: Array<OktaDeviceProvider> | null;
};

/** Algorithm used to generate the key. Only required for the PBKDF2 algorithm. */
export type OktaDigestAlgorithm = string;

export type OktaDiskEncryptionTypeAndroid = string;

/** Type of encryption used on the device > **Note:** The following values map to Disk Encryption ON: `FULL`, `USER`, `ALL_INTERNAL_VOLUMES`. All other values map to Disk Encryption OFF. */
export type OktaDiskEncryptionTypeDef = string;

export type OktaDiskEncryptionTypeDesktop = string;

/** Certificate metadata for the domain */
export type OktaDomainCertificateMetadata = {
	/** Certificate expiration */
	expiration?: string | null;
	/** Certificate fingerprint */
	fingerprint?: string | null;
	/** Certificate subject */
	subject?: string | null;
};

/** Certificate source type that indicates whether the certificate is provided by the user or Okta. */
export type OktaDomainCertificateSourceType = string;

export type OktaDomainLinks = OktaLinksSelf & {
	brand?: (OktaHrefObject & OktaJsonValue) | null;
	certificate?: (OktaHrefObject & OktaJsonValue) | null;
	verify?: (OktaHrefObject & OktaJsonValue) | null;
};

/** Defines a list of domains with a subset of the properties for each domain */
export type OktaDomainListResponse = {
	/** Each element of the array defines an individual domain */
	domains?: Array<OktaDomainResponse> | null;
};

/** The properties that define an individual domain. */
export type OktaDomainResponse = {
	/** The ID number of the brand */
	brandId?: string | null;
	certificateSourceType?: OktaDomainCertificateSourceType | null;
	dnsRecords?: Array<OktaDNSRecordDomains> | null;
	/** Custom domain name */
	domain?: string | null;
	/** Unique ID of the domain */
	id?: string | null;
	publicCertificate?: OktaDomainCertificateMetadata | null;
	validationStatus?: OktaDomainValidationStatus | null;
	_links?: OktaDomainLinks | null;
};

/** Status of the domain */
export type OktaDomainValidationStatus = string;

export type OktaDynamicNetworkZone = OktaNetworkZone &
	OktaJsonValue & {
		asns?: (OktaNetworkZoneAsns & OktaJsonValue) | null;
		/** The proxy type used for a Dynamic Network Zone */
		proxyType?: string | null;
		locations?: (OktaNetworkZoneLocationArray & OktaJsonValue) | null;
	};

export type OktaEmailContent = {
	/** The HTML body of the email. May contain [variable references](https://velocity.apache.org/engine/1.7/user-guide.html#references). <x-lifecycle class="ea"></x-lifecycle> Not required if Custom languages for Okta Email Templates is enabled. A `null` body is replaced with a default value from one… */
	body?: string | null;
	/** The email subject. May contain [variable references](https://velocity.apache.org/engine/1.7/user-guide.html#references). <x-lifecycle class="ea"></x-lifecycle> Not required if Custom languages for Okta Email Templates is enabled. A `null` subject is replaced with a default value from one of the… */
	subject?: string | null;
};

export type OktaEmailCustomization = OktaEmailContent & {
	/** The UTC time at which this email customization was created. */
	created?: string | null;
	/** A unique identifier for this email customization */
	id?: string | null;
	/** Whether this is the default customization for the email template. Each customized email template must have exactly one default customization. Defaults to `true` for the first customization and `false` thereafter. */
	isDefault?: boolean | null;
	language?: OktaLanguage | null;
	/** The UTC time at which this email customization was last updated. */
	lastUpdated?: string | null;
	_links?:
		| (OktaLinksSelf & {
				self?: OktaHrefObject | null;
				template?: OktaHrefObject | null;
				preview?: OktaHrefObject | null;
				test?: OktaHrefObject | null;
		  })
		| null;
};

export type OktaEmailDefaultContent = OktaEmailContent & {
	_links?:
		| (OktaLinksSelf & {
				template?: OktaHrefObject | null;
				preview?: OktaHrefObject | null;
				test?: OktaHrefObject | null;
		  })
		| null;
};

export type OktaEmailDomainDNSRecord = {
	fqdn?: string | null;
	recordType?: OktaEmailDomainDNSRecordType | null;
	verificationValue?: string | null;
};

export type OktaEmailDomainDNSRecordType = string;

export type OktaEmailDomainResponse = OktaBaseEmailDomain & {
	dnsValidationRecords?: Array<OktaEmailDomainDNSRecord> | null;
	domain?: string | null;
	id?: string | null;
	validationStatus?: OktaEmailDomainStatus | null;
	/** The subdomain for the email sender's custom mail domain */
	validationSubdomain?: string | null;
};

export type OktaEmailDomainResponseWithEmbedded = OktaEmailDomainResponse & {
	_embedded?: {
		brands?: Array<OktaBrand> | null;
	} | null;
};

export type OktaEmailDomainStatus = string;

export type OktaEmailPreview = {
	/** The email's HTML body */
	body?: string | null;
	/** The email's subject */
	subject?: string | null;
	_links?:
		| (OktaLinksSelf & {
				contentSource?: OktaHrefObject | null;
				template?: OktaHrefObject | null;
				test?: OktaHrefObject | null;
				defaultContent?: OktaHrefObject | null;
		  })
		| null;
};

export type OktaEmailServerListResponse = {
	/** List of enrolled SMTP servers */
	'email-servers'?: Array<OktaBaseEmailServer> | null;
};

export type OktaEmailSettings = {
	recipients?: string | null;
};

export type OktaEmailSettingsResponse = {
	recipients?: string | null;
	_links?:
		| (OktaLinksSelf & {
				self?: OktaHrefObject | null;
				template?: OktaHrefObject | null;
		  })
		| null;
};

export type OktaEmailTemplateResponse = {
	/** The name of this email template */
	name?: string | null;
	_embedded?: {
		settings?: OktaEmailSettingsResponse | null;
		customizationCount?: number | null;
	} | null;
	_links?:
		| (OktaLinksSelf & {
				settings?: OktaHrefObject | null;
				defaultContent?: OktaHrefObject | null;
				customizations?: OktaHrefObject | null;
				test?: OktaHrefObject | null;
		  })
		| null;
};

/** Variant for email templates. You can publish a theme for email templates with different combinations of assets. Variants are preset combinations of those assets. */
export type OktaEmailTemplateTouchPointVariant = string;

/** Setting status */
export type OktaEnabledStatus = string;

/** Variant for the Okta End-User Dashboard. You can publish a theme for end-user dashboard with different combinations of assets. Variants are preset combinations of those assets. */
export type OktaEndUserDashboardTouchPointVariant = string;

export type OktaEnhancedDynamicNetworkZone = OktaNetworkZone &
	OktaJsonValue & {
		/** The list of ASNs associated with an Enhanced Dynamic Network Zone */
		asns?: {
			include?: (OktaNetworkZoneAsns & OktaJsonValue) | null;
			exclude?: (OktaNetworkZoneAsns & OktaJsonValue) | null;
		} | null;
		/** The list of geolocations to include or exclude for an Enhanced Dynamic Network Zone */
		locations?: {
			include?: (OktaNetworkZoneLocationArray & OktaJsonValue) | null;
			exclude?: (OktaNetworkZoneLocationArray & OktaJsonValue) | null;
		} | null;
		/** IP services, such as a proxy or VPN, to include or exclude for an Enhanced Dynamic Network Zone */
		ipServiceCategories?: {
			/** IP services to include for an Enhanced Dynamic Network Zone */
			include?: Array<OktaIPServiceCategory> | null;
			/** IP services to exclude for an Enhanced Dynamic Network Zone */
			exclude?: Array<OktaIPServiceCategory> | null;
		} | null;
	};

/** Enrollment initialization response */
export type OktaEnrollmentActivationResponse = {
	/** List of IDs for preregistered WebAuthn factors in Okta */
	authenticatorEnrollmentIds?: Array<string> | null;
	/** Name of the fulfillment provider for the WebAuthn preregistration factor */
	fulfillmentProvider?: string | null;
	/** ID of an existing Okta user */
	userId?: string | null;
};

/** Yubico transport key in the form of a JSON Web Token (JWK), used to encrypt our fulfillment request to Yubico. The currently agreed protocol uses P-384. */
export type OktaEnrollmentInitializationResponse = {
	/** List of credential requests for the fulfillment provider */
	credRequests?: Array<OktaWebAuthnCredRequest> | null;
	/** Name of the fulfillment provider for the WebAuthn preregistration factor */
	fulfillmentProvider?: string | null;
	/** Encrypted JWE of PIN request for the fulfillment provider */
	pinRequestJwe?: string | null;
	/** ID of an existing Okta user */
	userId?: string | null;
};

/** Specifies the [grace period](https://developer.okta.com/docs/concepts/policies/#authenticator-enrollment-policies) configuration for completing an authenticator enrollment or setup */
export type OktaEnrollmentPolicyAuthenticatorGracePeriod = {
	/** Grace period type * `BY_DATE_TIME`: The grace period is defined by a specific date and time. * `BY_SKIP_COUNT`: The grace period is defined by the number of times the user can skip enrolling the corresponding authenticator. */
	type?: string | null;
};

export type OktaEntitlementValue = {
	/** Entitlement value ID */
	id?: string | null;
	/** The entitlement value resource name */
	name?: string | null;
	/** The entitlement value resource [ORN](https://developer.okta.com/docs/api/openapi/okta-management/guides/roles/#okta-resource-name-orn) */
	value?: string | null;
	/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification */
	_links?: {
		group?: OktaHrefObjectGroupLink | null;
		app?: OktaHrefObjectAppLink | null;
		'resource-set'?: OktaHrefObjectResourceSetLink | null;
	} | null;
};

export type OktaEntitlementValuesResponse = {
	/** List of entitlement values for a bundle entitlement */
	entitlementValues?: Array<OktaEntitlementValue> | null;
	_links?:
		| (OktaLinksSelf & {
				bundle?: OktaBundleLink | null;
				entitlements?: OktaEntitlementsLink | null;
				next?: OktaHrefObjectNextLink | null;
		  })
		| null;
};

export type OktaEntitlementsLink = OktaHrefObject & OktaJsonValue;

export type OktaEntityRiskPolicy = OktaPolicy &
	Record<string, OktaJsonValue> & {
		/** Policy conditions aren't supported for this policy type. */
		conditions?: string | null;
	};

export type OktaEntityRiskPolicyRule = OktaPolicyRule & {
	/** The action to take based on the risk event */
	actions?: {
		/** The object that contains the `actions` array */
		entityRisk?: {
			/** The `entityRisk` object's `actions` array can be empty or contain one of two `action` object value pairs. This object determines the specific response to a risk event. */
			actions?: Array<OktaEntityRiskPolicyRuleActionsObject> | null;
		} | null;
	} | null;
	conditions?: OktaEntityRiskPolicyRuleConditions | null;
};

export type OktaEntityRiskPolicyRuleActionsObject = {
	action?: string | null;
};

export type OktaEntityRiskPolicyRuleConditions = Record<
	string,
	OktaJsonValue
> & {
	entityRisk?: OktaEntityRiskScorePolicyRuleCondition | null;
	people?: OktaPolicyPeopleCondition | null;
	riskDetectionTypes?: OktaRiskDetectionTypesPolicyRuleCondition | null;
};

/** <x-lifecycle class="oie"></x-lifecycle> The risk score level of the entity risk policy rule */
export type OktaEntityRiskScorePolicyRuleCondition = {
	level?: string | null;
};

export type OktaErrorPage = OktaCustomizablePage & {
	contentSecurityPolicySetting?: OktaContentSecurityPolicySetting | null;
};

/** Variant for the error page. You can publish a theme for error page with different combinations of assets. Variants are preset combinations of those assets. */
export type OktaErrorPageTouchPointVariant = string;

export type OktaEventHook = {
	channel?: OktaEventHookChannel | null;
	/** Timestamp of the event hook creation */
	created?: string | null;
	/** The ID of the user who created the event hook */
	createdBy?: string | null;
	/** Description of the event hook */
	description?: string | null;
	events?: OktaEventSubscriptions | null;
	/** Unique key for the event hook */
	id?: string | null;
	/** Date of the last event hook update */
	lastUpdated?: string | null;
	/** Display name for the event hook */
	name?: string | null;
	/** Status of the event hook */
	status?: string | null;
	verificationStatus?: OktaEventHookVerificationStatus | null;
	_links?:
		| (OktaLinksSelf & {
				deactivate?: OktaHrefObject | null;
				verify?: OktaHrefObject | null;
		  })
		| null;
};

export type OktaEventHookChannel = {
	config?: OktaEventHookChannelConfig | null;
	type?: OktaEventHookChannelType | null;
	/** Version of the channel. Currently the only supported version is `1.0.0`. */
	version?: string | null;
};

export type OktaEventHookChannelConfig = {
	authScheme?: OktaEventHookChannelConfigAuthScheme | null;
	/** Optional list of key/value pairs for headers that can be sent with the request to the external service. For example, `X-Other-Header` is an example of an optional header, with a value of `my-header-value`, that you want Okta to pass to your external service. */
	headers?: Array<OktaEventHookChannelConfigHeader> | null;
	/** The method of the Okta event hook request */
	method?: string | null;
	/** The external service endpoint called to execute the event hook handler */
	uri?: string | null;
};

/** The authentication scheme used for this request. To use Basic Auth for authentication, set `type` to `HEADER`, `key` to `Authorization`, and `value` to the Base64-encoded string of "username:password". Ensure that you include the scheme (including space) as part of the `value` parameter. For… */
export type OktaEventHookChannelConfigAuthScheme = {
	/** The name for the authorization header */
	key?: string | null;
	type?: OktaEventHookChannelConfigAuthSchemeType | null;
	/** The header value. This secret key is passed to your external service endpoint for security verification. This property is not returned in the response. */
	value?: string | null;
};

/** The authentication scheme type. Currently only supports `HEADER`. */
export type OktaEventHookChannelConfigAuthSchemeType = string;

export type OktaEventHookChannelConfigHeader = {
	/** The optional field or header name */
	key?: string | null;
	/** The value for the key */
	value?: string | null;
} | null;

/** The channel type. Currently supports `HTTP`. */
export type OktaEventHookChannelType = string;

/** The object that maps the filter to the event type */
export type OktaEventHookFilterMap = Array<OktaEventHookFilterMapObject>;

export type OktaEventHookFilterMapObject = {
	condition?: OktaEventHookFilterMapObjectCondition | null;
	/** The filtered event type */
	event?: string | null;
};

export type OktaEventHookFilterMapObjectCondition = {
	/** The Okta Expression language statement that filters the event type */
	expression?: string | null;
	/** Internal field */
	version?: string | null;
};

/** The optional filter defined on a specific event type > **Note:** Event hook filters is a [self-service Early Access (EA)](/openapi/okta-management/guides/release-lifecycle/#early-access-ea) to enable. If you want to disable this feature, it's recommended to first remove all event filters. */
export type OktaEventHookFilters = {
	eventFilterMap?: OktaEventHookFilterMap | null;
	/** The type of filter. Currently only supports `EXPRESSION_LANGUAGE` */
	type?: string | null;
} | null;

/** The subscribed event types that trigger the event hook. When you register an event hook you need to specify which events you want to subscribe to. To see the list of event types currently eligible for use in event hooks, use the [Event Types… */
export type OktaEventHookSubscribedEventTypes = Array<string>;

/** Verification status of the event hook. `UNVERIFIED` event hooks won't receive any events. */
export type OktaEventHookVerificationStatus = string;

/** The events object type. Currently supports `EVENT_TYPE`. */
export type OktaEventSubscriptionType = string;

export type OktaEventSubscriptions = {
	filter?: OktaEventHookFilters | null;
	items?: OktaEventHookSubscribedEventTypes | null;
	type?: OktaEventSubscriptionType | null;
};

/** Timestamp when the object expires */
export type OktaExpiresAt = string;

/** Conditional expression */
export type OktaExpression = {
	/** Value of the condition expression */
	value?: string | null;
};

export type OktaFCMConfiguration = {
	/** (Optional) File name for Admin Console display */
	fileName?: string | null;
	/** Project ID of FCM configuration */
	projectId?: string | null;
	/** JSON containing the private service account key and service account details. See [Creating and managing service account keys](https://cloud.google.com/iam/docs/creating-managing-service-account-keys) for more information on creating service account keys in JSON. */
	serviceAccountJson?: Record<string, OktaJsonValue> | null;
};

export type OktaFCMPushProvider = OktaPushProvider & {
	configuration?: OktaFCMConfiguration | null;
};

/** Specifies feature release cycle information */
export type OktaFeature = {
	/** Brief description of the feature and what it provides */
	description?: string | null;
	/** Unique identifier for this feature */
	id?: string | null;
	/** Name of the feature */
	name?: string | null;
	stage?: OktaFeatureStage | null;
	status?: OktaEnabledStatus | null;
	type?: OktaFeatureType | null;
	_links?:
		| (OktaLinksSelf & {
				/** Link to feature dependents */
				dependents?: {
					/** Link URI */
					href?: string | null;
				} | null;
				/** Link to feature dependencies */
				dependencies?: {
					/** Link URI */
					href?: string | null;
				} | null;
		  })
		| null;
};

/** Current release cycle stage of a feature If a feature's stage value is `EA`, the state is `null` and not returned. If the value is `BETA`, the state is `OPEN` or `CLOSED` depending on whether the `BETA` feature is manageable. > **Note:** If a feature's stage is `OPEN BETA`, you can update it… */
export type OktaFeatureStage = {
	state?: OktaFeatureStageState | null;
	value?: OktaFeatureStageValue | null;
};

/** Indicates the release state of the feature */
export type OktaFeatureStageState = string;

/** Current release stage of the feature */
export type OktaFeatureStageValue = string;

/** Type of feature */
export type OktaFeatureType = string;

export type OktaFederatedClaim = {
	/** Timestamp when the federated claim was created */
	created?: string | null;
	/** The Okta Expression Language expression to be evaluated at runtime */
	expression?: string | null;
	/** The unique ID of the federated claim */
	id?: string | null;
	/** Timestamp when the federated claim was updated */
	lastUpdated?: string | null;
	/** The name of the claim to be used in the produced token */
	name?: string | null;
};

export type OktaFederatedClaimRequestBody = {
	/** The Okta Expression Language expression to be evaluated at runtime */
	expression?: string | null;
	/** The name of the claim to be used in the produced token */
	name?: string | null;
};

export type OktaFipsEnum = string;

export type OktaForgotPasswordResponse = {
	resetPasswordUrl?: string | null;
};

export type OktaGovernanceBundle = {
	/** Description of the governance bundle */
	description?: string | null;
	/** Governance bundle ID */
	id?: string | null;
	/** Name of the governance bundle */
	name?: string | null;
	/** The governance bundle resource, in [ORN format](https://developer.okta.com/docs/api/openapi/okta-management/guides/roles/#okta-resource-name-orn) */
	orn?: string | null;
	/** Status of the governance bundle */
	status?: string | null;
	/** Link relations available */
	_links?: {
		entitlements?: OktaEntitlementsLink | null;
		self?: OktaHrefObjectSelfLink | null;
	} | null;
};

export type OktaGovernanceBundlesResponse = {
	/** List of governance bundles */
	bundles?: Array<OktaGovernanceBundle> | null;
	_links?:
		| (OktaLinksSelf &
				OktaJsonValue & {
					next?: OktaHrefObjectNextLink | null;
				})
		| null;
};

/** The grant type */
export type OktaGovernanceSourceType = string;

/** Represents the Grace Period configuration for the device assurance policy */
export type OktaGracePeriod = {
	expiry?: (OktaDateTime | OktaTimeDuration) | null;
	/** Represents the type of Grace Period configured for the device assurance policy */
	type?: string | null;
};

/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Customizable strings to use with [grace periods](https://developer.okta.com/docs/concepts/policies/#authenticator-enrollment-policies) that are shown on the Sign-In Widget You can use the… */
export type OktaGracePeriodRequiredSoon = {
	/** The label of the custom link that's shown on the Sign-In Widget when users are prompted to enroll required authenticators before their grace period ends. */
	gracePeriodRequiredSoonCustomLinkLabel?: string | null;
	/** The URL for the custom link that's shown on the Sign-In Widget when users are prompted to enroll required authenticators before their grace period ends. */
	gracePeriodRequiredSoonCustomLinkUrl?: string | null;
	/** The description that's shown on the Sign-In Widget for users who are within an authenticator grace period. This description prompts users to enroll required authenticators before their grace period ends. */
	gracePeriodRequiredSoonDescription?: string | null;
};

/** Status */
export type OktaGrantOrTokenStatus = string;

export type OktaGrantResourcesHrefObject = {
	/** Link URI */
	href?: string | null;
};

/** Determines the mechanism Okta uses to authorize the creation of the tokens. */
export type OktaGrantType = string;

/** Array of grant types that this condition includes. Determines the mechanism that Okta uses to authorize the creation of the tokens. */
export type OktaGrantTypePolicyRuleCondition = {
	/** Array of grant types that this condition includes. */
	include?: Array<string> | null;
};

export type OktaGroup = {
	/** Timestamp when the group was created */
	created?: string | null;
	/** Unique ID for the group */
	id?: string | null;
	/** Timestamp when the groups memberships were last updated */
	lastMembershipUpdated?: string | null;
	/** Timestamp when the group's profile was last updated */
	lastUpdated?: string | null;
	/** Determines the group's `profile` */
	objectClass?: Array<string> | null;
	profile?: OktaGroupProfile | null;
	type?: OktaGroupType | null;
	/** Embedded resources related to the group */
	_embedded?: {
		/** Statistics about the group */
		stats?: {
			/** Number of users in the group */
			usersCount?: number | null;
			/** Number of apps associated with the group */
			appsCount?: number | null;
			/** Number of group push mappings associated with the group */
			groupPushMappingsCount?: number | null;
			/** Indicates if the group has admin privileges via a group-level role assignment */
			hasAdminPrivlege?: boolean | null;
		} | null;
		/** If the group is sourced from an app, this object contains information about that app */
		app?: {
			/** The ID of the `AppInstance` */
			id?: string | null;
			/** The name of the `AppInstance` */
			name?: string | null;
			/** The user-facing display name of the `AppInstance` */
			label?: string | null;
			/** The configured sign-on mode for the `AppInstance` */
			signOnMode?: string | null;
		} | null;
	} | null;
	/** [Discoverable resources](/openapi/okta-management/management/group/listgroups#group/listgroups/t=response&c=200&path=_links/source) related to the group */
	_links?:
		| (OktaLinksSelf & {
				apps?: OktaHrefObject | null;
				logo?: Array<OktaHrefObject> | null;
				source?: OktaHrefObject | null;
				users?: OktaHrefObject | null;
		  })
		| null;
};

/** Specifies the profile properties applied to [application users](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/applicationusers) that are assigned to the app through group membership. Some reference properties are imported from the target app and can't be configured.… */
export type OktaGroupAssignmentProfile = Record<string, OktaJsonValue>;

/** Specifies a set of groups whose users are to be included or excluded */
export type OktaGroupCondition = {
	/** Groups to be excluded */
	exclude?: Array<string> | null;
	/** Groups to be included */
	include?: Array<string> | null;
};

export type OktaGroupMembershipsResponseSchema = {
	/** A list of app user external IDs that are members of the group in Okta */
	memberExternalIds?: Array<string> | null;
};

export type OktaGroupOwner = {
	/** The display name of the group owner */
	displayName?: string | null;
	/** The `id` of the group owner */
	id?: string | null;
	/** Timestamp when the group owner was last updated */
	lastUpdated?: string | null;
	/** The ID of the app instance if the `originType` is `APPLICATION`. This value is `NULL` if `originType` is `OKTA_DIRECTORY`. */
	originId?: string | null;
	originType?: OktaGroupOwnerOriginType | null;
	/** If `originType`is APPLICATION, this parameter is set to `FALSE` until the owner's `originId` is reconciled with an associated Okta ID. */
	resolved?: boolean | null;
	type?: OktaGroupOwnerType | null;
};

/** The source where group ownership is managed */
export type OktaGroupOwnerOriginType = string;

/** The entity type of the owner */
export type OktaGroupOwnerType = string;

export type OktaGroupProfile =
	| OktaOktaUserGroupProfile
	| OktaOktaActiveDirectoryGroupProfile;

export type OktaGroupProfileResult = {
	/** The ID of the group */
	id?: string | null;
	/** Map of requested attributes and their values */
	profile?: Record<string, OktaJsonValue> | null;
};

export type OktaGroupPushMapping = {
	appConfig?: OktaAppConfig | null;
	/** Timestamp when the group push mapping was created */
	created?: string | null;
	/** The error message summary if the latest push failed */
	errorSummary?: string | null;
	/** The ID of the group push mapping */
	id?: string | null;
	/** Timestamp when the group push mapping was pushed */
	lastPush?: string | null;
	/** Timestamp when the group push mapping was last updated */
	lastUpdated?: string | null;
	/** The ID of the source group for the group push mapping */
	sourceGroupId?: string | null;
	/** The status of the group push mapping */
	status?: OktaGroupPushMappingStatus | null;
	/** The ID of the target group for the group push mapping */
	targetGroupId?: string | null;
	_links?: OktaGroupPushMappingLinks | null;
};

/** Discoverable resources related to the group push mapping */
export type OktaGroupPushMappingLinks = {
	app?: OktaHrefObjectAppLink | null;
	sourceGroup?: OktaHrefObjectGroupLink | null;
	targetGroup?: OktaHrefObjectGroupLink | null;
};

/** The status of the group push mapping */
export type OktaGroupPushMappingStatus = string;

export type OktaGroupQueryResponse = {
	/** Identifier used to poll for the query result */
	resultId?: string | null;
};

export type OktaGroupRule = {
	actions?: OktaGroupRuleAction | null;
	conditions?: OktaGroupRuleConditions | null;
	/** Creation date for group rule */
	created?: string | null;
	/** ID of the group rule */
	id?: string | null;
	/** Date group rule was last updated */
	lastUpdated?: string | null;
	/** Name of the group rule */
	name?: string | null;
	status?: OktaGroupRuleStatus | null;
	/** Type to indicate a group rule operation. Only `group_rule` is allowed. */
	type?: string | null;
	/** This object appears with embedded resources related to the group rule if you use the `expand` query parameter */
	_embedded?: {
		/** A mapping of group IDs to group names */
		groupIdToGroupNameMap?: { [key: string]: string } | null;
	} | null;
};

/** Defines which users and groups to assign */
export type OktaGroupRuleAction = {
	assignUserToGroups?: OktaGroupRuleGroupAssignment | null;
};

/** Defines group rule conditions */
export type OktaGroupRuleConditions = {
	expression?: OktaGroupRuleExpression | null;
	people?: OktaGroupRulePeopleCondition | null;
};

/** Defines Okta specific [group-rules expression](https://developer.okta.com/docs/reference/okta-expression-language/#expressions-in-group-rules) */
export type OktaGroupRuleExpression = {
	/** Expression type. Only valid value is '`urn:okta:expression:1.0`'. */
	type?: string | null;
	/** Okta expression that would result in a Boolean value */
	value?: string | null;
};

/** Contains the `groupIds` array */
export type OktaGroupRuleGroupAssignment = {
	/** Array of `groupIds` to which users are added */
	groupIds?: Array<string> | null;
};

/** Currently not supported */
export type OktaGroupRuleGroupCondition = {
	/** Currently not supported */
	exclude?: Array<string> | null;
};

/** Defines conditions for `people` in a group rule */
export type OktaGroupRulePeopleCondition = {
	groups?: OktaGroupRuleGroupCondition | null;
	users?: OktaGroupRuleUserCondition | null;
};

/** Status of group rule. You can't update the status of a rule from `INACTIVE` to `ACTIVE`. You must use the activate and deactivate lifecycle operations. */
export type OktaGroupRuleStatus = string;

/** Defines conditions specific to user exclusion */
export type OktaGroupRuleUserCondition = {
	/** Excluded `userIds` when processing rules */
	exclude?: Array<string> | null;
};

export type OktaGroupSchema = {
	/** JSON schema version identifier */
	$schema?: string | null;
	/** Timestamp when the schema was created */
	created?: string | null;
	definitions?: OktaGroupSchemaDefinitions | null;
	/** Description for the schema */
	description?: string | null;
	/** URI of group schema */
	id?: string | null;
	/** Timestamp when the schema was last updated */
	lastUpdated?: string | null;
	/** Name of the schema */
	name?: string | null;
	/** Group object properties */
	properties?: OktaUserSchemaProperties | null;
	/** User-defined display name for the schema */
	title?: string | null;
	/** Type of [root schema](https://tools.ietf.org/html/draft-zyp-json-schema-04#section-3.4) */
	type?: string | null;
	_links?: OktaLinksSelf | null;
};

export type OktaGroupSchemaAttribute = {
	/** Description of the property */
	description?: string | null;
	/** Enumerated value of the property. The value of the property is limited to one of the values specified in the enum definition. The list of values for the enum must consist of unique elements. */
	enum?: Array<string | number> | null;
	/** Name of the property as it exists in an external application */
	externalName?: string | null;
	/** Namespace from the external application */
	externalNamespace?: string | null;
	/** Identifies the type of data represented by the string */
	format?: OktaUserSchemaAttributeFormat | null;
	items?: OktaUserSchemaAttributeItems | null;
	/** Identifies where the property is mastered */
	master?: OktaUserSchemaAttributeMaster | null;
	/** Maximum character length of a string property */
	maxLength?: number | null;
	/** Minimum character length of a string property */
	minLength?: number | null;
	/** Defines the mutability of the property */
	mutability?: OktaUserSchemaAttributeMutabilityString | null;
	/** Non-empty array of valid JSON schemas. The `oneOf` key is only supported in conjunction with `enum` and provides a mechanism to return a display name for the `enum` value.<br> Each schema has the following format: ``` { "const": "enumValue", "title": "display name" } ``` When `enum` is used in… */
	oneOf?: Array<OktaUserSchemaAttributeEnum> | null;
	/** Access control permissions for the property */
	permissions?: Array<OktaUserSchemaAttributePermission> | null;
	/** Determines whether the property is required */
	required?: boolean | null;
	/** Determines whether a group attribute can be set at the individual or group level */
	scope?: OktaUserSchemaAttributeScope | null;
	/** User-defined display name for the property */
	title?: string | null;
	/** Type of property */
	type?: OktaUserSchemaAttributeType | null;
	/** Determines whether property values must be unique */
	unique?: boolean | null;
};

export type OktaGroupSchemaBase = {
	/** The subschema name */
	id?: string | null;
	/** The `#base` object properties */
	properties?: OktaGroupSchemaBaseProperties | null;
	/** A collection indicating required property names */
	required?: Array<string> | null;
	/** The object type */
	type?: string | null;
};

/** All Okta-defined profile properties are defined in a profile subschema with the resolution scope `#base`. These properties can't be removed or edited, regardless of any attempt to do so. */
export type OktaGroupSchemaBaseProperties = {
	/** Human readable description of the group */
	description?: OktaGroupSchemaAttribute | null;
	/** Unique identifier for the group */
	name?: OktaGroupSchemaAttribute | null;
};

/** All custom profile properties are defined in a profile subschema with the resolution scope `#custom` */
export type OktaGroupSchemaCustom = {
	/** The subschema name */
	id?: string | null;
	/** The `#custom` object properties */
	properties?: { [key: string]: OktaGroupSchemaAttribute } | null;
	/** A collection indicating required property names */
	required?: Array<string> | null;
	/** The object type */
	type?: string | null;
};

export type OktaGroupSchemaDefinitions = {
	base?: OktaGroupSchemaBase | null;
	custom?: OktaGroupSchemaCustom | null;
};

/** Determines how a group's profile and memberships are managed */
export type OktaGroupType = string;

export type OktaGroupsLink = OktaHrefObject & OktaJsonValue;

export type OktaGroupsResponseSchema = {
	/** The external ID of the identity source group */
	externalId?: string | null;
	/** The Okta group ID of the identity source group */
	id?: string | null;
	/** The profile information of the group */
	profile?: {
		profile?: OktaIdentitySourceGroupProfileForUpsert | null;
	} | null;
};

export type OktaHelpLink = OktaHrefObject & OktaJsonValue;

/** The `id` property in the response as `id` serves as the unique ID for the key, which you can specify when invoking other CRUD operations. The `keyId` provided in the response is the alias of the public key that you can use to get details of the public key data in a separate call. */
export type OktaHookKey = {
	/** Timestamp when the key was created */
	created?: string | null;
	/** The unique identifier for the key */
	id?: string | null;
	/** Whether this key is currently in use by other applications */
	isUsed?: string | null;
	/** The alias of the public key */
	keyId?: string | null;
	/** Timestamp when the key was updated */
	lastUpdated?: string | null;
	/** Display name of the key */
	name?: string | null;
};

export type OktaHostedPage = {
	type?: OktaHostedPageType | null;
	url?: string | null;
};

export type OktaHostedPageType = string;

/** Link to publish CSR */
export type OktaHrefCsrPublishLink = {
	hints?: OktaCsrPublishHrefHints | null;
	/** Link URI */
	href?: string | null;
};

/** Link to the resource (self) */
export type OktaHrefCsrSelfLink = {
	hints?: OktaCsrSelfHrefHints | null;
	/** Link URI */
	href?: string | null;
};

/** Describes allowed HTTP verbs for the `href` */
export type OktaHrefHints = {
	allow?: Array<OktaHttpMethod> | null;
};

export type OktaHrefHintsGuidanceObject = OktaHrefHints &
	OktaJsonValue & {
		/** Specifies the URI to invoke for granting scope consent required to complete the OAuth 2.0 connection */
		guidance?: Array<string> | null;
	};

export type OktaHrefObject = {
	hints?: OktaHrefHints | null;
	/** Link URI */
	href?: string | null;
	/** Link name */
	name?: string | null;
	/** Indicates whether the link object's `href` property is a URI template. */
	templated?: boolean | null;
	/** The media type of the link. If omitted, it is implicitly `application/json`. */
	type?: string | null;
};

export type OktaHrefObjectActivateLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectAppLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectAssigneeLink = OktaHrefObject & OktaJsonValue;

/** Link to authorize scopes */
export type OktaHrefObjectAuthorizeLink = {
	hints?: OktaHrefHintsGuidanceObject | null;
	/** Link URI */
	href?: string | null;
};

export type OktaHrefObjectBindingLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectBindingsLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectClientLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectDeactivateLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectDeleteLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectGovernanceResourcesLink = OktaHrefObject &
	OktaJsonValue;

export type OktaHrefObjectGrantAerialConsent = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectGroupLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectLogoLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectMappingsLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectMemberLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectMembersLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectNextLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectPermissionsLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectResourceSetLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectResourceSetResourcesLink = OktaHrefObject &
	OktaJsonValue;

export type OktaHrefObjectRevokeAerialConsent = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectRoleLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectRulesLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectSelfLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectSuspendLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectUnsuspendLink = OktaHrefObject & OktaJsonValue;

export type OktaHrefObjectUserLink = OktaHrefObject & OktaJsonValue;

export type OktaHttpMethod = string;

/** IDV authorization endpoint */
export type OktaIDVAuthorizationEndpoint = {
	binding?: string | null;
	/** URL of the `authorization` endpoint of the IDV vendor */
	url?: string | null;
};

/** Credentials for verifying requests to the IDV vendor */
export type OktaIDVCredentials = {
	/** Client credential for `IDV_PERSONA` IdP type */
	bearer?: {
		/** The API key that you generate in your Persona dashboard */
		apiKey?: string | null;
	} | null;
	/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Client credentials for `IDV_CLEAR` and `IDV_INCODE` IdP types */
	client?: {
		/** The client ID that you generate in your IDV vendor */
		client_id?: string | null;
		/** The client secret that you generate in your IDV vendor */
		client_secret?: string | null;
	} | null;
};

/** Contains endpoints for the IDV vendor. When you create an `IDV_STANDARD` IdP, you must include the `par`, `authorization`, `token`, and `jwks` endpoints in the request body. */
export type OktaIDVEndpoints = {
	authorization?: OktaIDVAuthorizationEndpoint | null;
	jwks?: OktaOidcJwksEndpoint | null;
	par?: OktaIDVParEndpoint | null;
	token?: OktaIDVTokenEndpoint | null;
};

/** IDV [PAR](https://datatracker.ietf.org/doc/html/rfc9126) endpoint */
export type OktaIDVParEndpoint = {
	binding?: string | null;
	/** URL of the `par` endpoint of the IDV vendor */
	url?: string | null;
};

/** Token endpoint of the IDV vendor */
export type OktaIDVTokenEndpoint = {
	binding?: string | null;
	/** URL of the `token` endpoint of the IDV vendor */
	url?: string | null;
};

export type OktaIPNetworkZone = OktaNetworkZone &
	OktaJsonValue & {
		/** You can **only** use this parameter when making a request to the Replace the network zone endpoint (`/api/v1/zones/{zoneId}`). Set this parameter to `true` in your request when you update the `DefaultExemptIpZone` to allow IPs through the blocklist. */
		useAsExemptList?: boolean | null;
		/** The IP addresses (range or CIDR form) for an IP Network Zone. The maximum array length is 150 entries for admin-created IP zones, 1000 entries for IP blocklist zones, and 5000 entries for the default system IP Zone. */
		gateways?: Array<OktaNetworkZoneAddress> | null;
		/** The IP addresses (range or CIDR form) that are allowed to forward a request from gateway addresses for an IP Network Zone. These proxies are automatically trusted by Threat Insights and used to identify the client IP of a request. The maximum array length is 150 entries for admin-created zones… */
		proxies?: Array<OktaNetworkZoneAddress> | null;
	};

/** An IP service offered by a provider, such as a proxy or VPN */
export type OktaIPServiceCategory = string;

export type OktaIamRole = {
	/** Timestamp when the role was created */
	created?: string | null;
	/** Description of the role */
	description?: string | null;
	/** Unique key for the role */
	id?: string | null;
	/** Unique label for the role */
	label?: string | null;
	/** Timestamp when the role was last updated */
	lastUpdated?: string | null;
	_links?:
		| (OktaLinksSelf & {
				permissions?: OktaHrefObject | null;
		  })
		| null;
};

export type OktaIamRoles = {
	roles?: Array<OktaIamRole> | null;
	_links?: OktaLinksNext | null;
};

/** Defines a CSR for a signature or decryption credential for an IdP */
export type OktaIdPCsr = {
	created?: OktaCreated | null;
	/** Base64-encoded CSR in DER format */
	csr?: string | null;
	/** Unique identifier for the CSR */
	id?: string | null;
	/** Cryptographic algorithm family for the CSR's keypair */
	kty?: string | null;
	_links?:
		| (OktaLinksSelf & {
				/** Publish the CSR */
				publish?: OktaHrefObject | null;
		  })
		| null;
};

/** A [JSON Web Key](https://tools.ietf.org/html/rfc7517) for a signature or encryption credential for an IdP */
export type OktaIdPKeyCredential = {
	created?: OktaCreated | null;
	/** The exponent value for the RSA public key */
	e?: string | null;
	expiresAt?: OktaExpiresAt | null;
	/** Unique identifier for the key */
	kid?: string | null;
	/** Identifies the cryptographic algorithm family used with the key */
	kty?: string | null;
	lastUpdated?: OktaLastUpdated | null;
	/** The modulus value for the RSA public key */
	n?: string | null;
	/** Intended use of the public key */
	use?: string | null;
	x5c?: OktaX5c | null;
	/** Base64url-encoded SHA-256 thumbprint of the DER encoding of an X.509 certificate */
	'x5t#S256'?: string | null;
};

/** JWE alg algorithm for encrypting the ID token issued to this client. If this is requested, the response is signed, and then encrypted with the result being a nested JWT. The default, if omitted, is that no encryption is performed. See the [Application Public Keys… */
export type OktaIdTokenKeyEncryptionAlgorithm = string;

export type OktaIdentityClaimSourcingPolicy = OktaPolicy & {
	/** Policy conditions aren't supported for this policy type. */
	conditions?: string | null;
};

export type OktaIdentityClaimSourcingPolicyRule = OktaPolicyRule & {
	actions?: OktaIdentityClaimSourcingPolicyRuleAction | null;
	/** Policy rule conditions aren't supported for this policy type. */
	conditions?: string | null;
};

/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle> <x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Specifies actions to be taken, or operations that may be allowed, if the rule conditions are satisfied */
export type OktaIdentityClaimSourcingPolicyRuleAction = {
	/** Specifies the settings for the identity claims sourcing policy rule */
	claimSourcing?: {
		/** The redirect method that's used to select an IdP for claims sourcing during re-authentication. `IDP_DISCOVERY` is the only supported value and routes through the org's IdP discovery policy. */
		redirectType?: string | null;
		/** Specifies how identity claims are refreshed from the IdP when re-authentication occurs */
		refresh?: {
			/** The redirect type for re-authentication. You can set it to `NONE` (re-authentication to the IdP isn't allowed) or `FIXED` (users re-authenticate with the most recently active SSO IdP). */
			redirectType?: string | null;
			/** Filter which IdPs are available to use for re-authentication */
			filter?: {
				/** List of IdPs that can be used for re-authentication */
				include?: Array<{
					/** The IdP ID */
					id?: string | null;
					/** The IdP name */
					name?: string | null;
				}> | null;
			} | null;
		} | null;
	} | null;
};

export type OktaIdentityProvider = {
	created?: OktaCreated | null;
	/** Unique key for the IdP */
	id?: string | null;
	issuerMode?: OktaIdentityProviderIssuerMode | null;
	lastUpdated?: OktaLastUpdated | null;
	/** Unique name for the IdP */
	name?: string | null;
	policy?: OktaIdentityProviderPolicy | null;
	properties?: OktaIdentityProviderProperties | null;
	/** IdP-specific protocol settings for endpoints, bindings, and algorithms used to connect with the IdP and validate messages */
	protocol?:
		| (
				| OktaProtocolSaml
				| OktaProtocolOAuth
				| OktaProtocolOidc
				| OktaProtocolMtls
				| OktaProtocolIdVerification
		  )
		| null;
	status?: OktaLifecycleStatus | null;
	type?: OktaIdentityProviderType | null;
	_links?:
		| (OktaLinksSelf & {
				/** SAML 2.0 Assertion Consumer Service URL for the Okta SP */
				acs?: OktaHrefObject | null;
				/** OAuth 2.0 authorization endpoint for the IdP OAuth 2.0 Authorization Code flow */
				authorize?: OktaHrefObject | null;
				/** Redirect URI for the OAuth 2.0 Authorization Code flow */
				clientRedirectUri?: OktaHrefObject | null;
				/** Federation metadata document for the IdP (for example: SAML 2.0 Metadata) */
				metadata?: OktaHrefObject | null;
				/** IdP users */
				users?: OktaHrefObject | null;
				/** Deactivate IdP */
				deactivate?: OktaHrefObject | null;
				/** Activate IdP */
				activate?: OktaHrefObject | null;
				/** IdP keys */
				keys?: OktaHrefObject | null;
		  })
		| null;
};

export type OktaIdentityProviderApplicationUser = {
	created?: OktaCreated | null;
	/** Unique IdP-specific identifier for the user */
	externalId?: string | null;
	/** Unique key of the user */
	id?: string | null;
	lastUpdated?: OktaLastUpdated | null;
	/** IdP-specific profile for the user. IdP user profiles are IdP-specific but may be customized by the Profile Editor in the Admin Console. > **Note:** Okta variable names have reserved characters that may conflict with the name of an IdP assertion attribute. You can use the **External name** to… */
	profile?: { [key: string]: Record<string, OktaJsonValue> } | null;
	/** Embedded resources related to the IdP user */
	_embedded?: { [key: string]: Record<string, OktaJsonValue> } | null;
	_links?:
		| (OktaLinksSelf &
				OktaLinksNext & {
					/** The IdP instance */
					idp?: OktaHrefObject | null;
					/** The linked Okta user */
					user?: OktaHrefObject | null;
				})
		| null;
};

/** Indicates whether Okta uses the original Okta org domain URL or a custom domain URL in the request to the social IdP */
export type OktaIdentityProviderIssuerMode = string;

/** Policy settings for the IdP. The following provisioning and account linking actions are supported by each IdP provider: | IdP type | User provisioning actions | Group provisioning actions | Account link actions | Account link filters | |… */
export type OktaIdentityProviderPolicy = {
	accountLink?: OktaPolicyAccountLink | null;
	/** Maximum allowable clock skew when processing messages from the IdP */
	maxClockSkew?: number | null;
	/** Indicates whether to trust authentication claims from the IdP */
	trustClaims?: boolean | null;
	provisioning?: OktaProvisioning | null;
	subject?: OktaPolicySubject | null;
};

export type OktaIdentityProviderPolicyProvider = string;

/** Specifies the IdP that's used to sign in */
export type OktaIdentityProviderPolicyRuleCondition = {
	/** Specifies the IdP ID */
	idpIds?: Array<string> | null;
	provider?: OktaIdentityProviderPolicyProvider | null;
};

/** The properties in the IdP `properties` object vary depending on the IdP type */
export type OktaIdentityProviderProperties = {
	/** The [authentication assurance level](https://developers.login.gov/oidc/#aal-values) (AAL) value for the Login.gov IdP. See [Add a Login.gov IdP](https://developer.okta.com/docs/guides/add-logingov-idp/). Applies to `LOGINGOV` and `LOGINGOV_SANDBOX` IdP types. */
	aalValue?: string | null;
	/** The additional Assurance Methods References (AMR) values for Smart Card IdPs. Applies to `X509` IdP type. */
	additionalAmr?: Array<string> | null;
	/** Enables authenticated users to enroll a Smart Card if the users can't be identified using the configured `matchAttribute`. Applies to `X509` IdP type. > **Note:** Enrollment requires a PIN if the Smart Card is PIN-protected. And enrollment is also blocked if the X.509 certificate contains… */
	allowDynamicUserMatching?: boolean | null;
	/** Enables attribute synchronization from the X.509 certificate to the user's Okta profile. If it's set to `true`, Okta overwrites user profile attributes with values found in the X.509 certificate. Applies to `X509` IdP type. > **Note:** Some attributes are restricted and won't be updated,… */
	allowUserUpdates?: boolean | null;
	/** The [type of identity verification](https://developers.login.gov/oidc/#ial-values) (IAL) value for the Login.gov IdP. See [Add a Login.gov IdP](https://developer.okta.com/docs/guides/add-logingov-idp/). Applies to `LOGINGOV` and `LOGINGOV_SANDBOX` IdP types. */
	ialValue?: string | null;
	/** Metadata about the IDV vendor. Available only for `IDV_STANDARD` IdPs. */
	idvMetadata?: {
		/** The display name of the IDV vendor */
		vendorDisplayName?: string | null;
		/** A URL that links to the terms of use for the IDV vendor */
		termsOfUse?: string | null;
		/** A URL that links to the privacy policy for the IDV vendor */
		privacyPolicy?: string | null;
	} | null;
	/** The ID of the inquiry template from your Persona dashboard. The inquiry template always starts with `itmpl`. Applies to the `IDV_PERSONA` IdP type. */
	inquiryTemplateId?: string | null;
} | null;

/** The IdP object's `type` property identifies the social or enterprise IdP used for authentication. Each IdP uses a specific protocol, therefore the `protocol` object must correspond with the IdP `type`. If the protocol is OAuth 2.0-based, the `protocol` object's `scopes` property must also… */
export type OktaIdentityProviderType = string;

/** Contains a set of external group attributes and their values that are mapped to Okta standard properties. See the group [`profile` object](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Group/#tag/Group/operation/getGroup!c=200&path=profile&t=response) and Declaration… */
export type OktaIdentitySourceGroupProfileForUpsert = {
	/** Description of the group */
	description?: string | null;
	/** Name of the group */
	displayName?: string | null;
};

export type OktaIdentitySourceSession = {
	/** The timestamp when the identity source session was created */
	created?: string | null;
	/** The ID of the identity source session */
	id?: string | null;
	/** The ID of the custom identity source for which the session is created */
	identitySourceId?: string | null;
	/** The type of import. All imports are `INCREMENTAL` imports. */
	importType?: string | null;
	/** The timestamp when the identity source session was created */
	lastUpdated?: string | null;
	status?: OktaIdentitySourceSessionStatus | null;
};

/** The current status of the identity source session */
export type OktaIdentitySourceSessionStatus = string;

/** Contains a set of external user attributes and their values that are mapped to Okta standard and custom profile properties. See the [`profile` object](https://developer.okta.com/docs/api/openapi/okta-management/management/user/getuser#user/getuser/t=response&c=200&path=profile) and Declaration… */
export type OktaIdentitySourceUserProfileForUpsert = {
	/** Email address of the user */
	email?: string | null;
	/** First name of the user */
	firstName?: string | null;
	/** Home address of the user */
	homeAddress?: string | null;
	/** Last name of the user */
	lastName?: string | null;
	/** Mobile phone number of the user */
	mobilePhone?: string | null;
	/** Alternative email address of the user */
	secondEmail?: string | null;
	/** Username of the user */
	userName?: string | null;
};

export type OktaIdpDiscoveryPlatformConditionEvaluatorPlatform = {
	os?: OktaIdpDiscoveryPlatformConditionEvaluatorPlatformOperatingSystem | null;
	type?: OktaPolicyPlatformType | null;
};

export type OktaIdpDiscoveryPlatformConditionEvaluatorPlatformOperatingSystem =
	{
		expression?: string | null;
		type?: OktaIdpDiscoveryPolicyPlatformOperatingSystemType | null;
		version?: OktaPlatformConditionEvaluatorPlatformOperatingSystemVersion | null;
	};

/** Specifies a particular platform or device to match on */
export type OktaIdpDiscoveryPlatformPolicyRuleCondition = {
	exclude?: Array<OktaIdpDiscoveryPlatformConditionEvaluatorPlatform> | null;
	include?: Array<OktaIdpDiscoveryPlatformConditionEvaluatorPlatform> | null;
};

export type OktaIdpDiscoveryPolicy = OktaPolicy & {
	/** Policy conditions aren't supported for this policy type. */
	conditions?: string | null;
};

/** The type of operating system */
export type OktaIdpDiscoveryPolicyPlatformOperatingSystemType = string;

export type OktaIdpDiscoveryPolicyRule = OktaPolicyRule & {
	actions?: OktaIdpPolicyRuleAction | null;
	conditions?: OktaIdpDiscoveryPolicyRuleCondition | null;
};

export type OktaIdpDiscoveryPolicyRuleCondition = OktaJsonValue & {
	app?: OktaAppAndInstancePolicyRuleCondition | null;
	network?: OktaPolicyNetworkCondition | null;
	platform?: OktaIdpDiscoveryPlatformPolicyRuleCondition | null;
	userIdentifier?: OktaUserIdentifierPolicyRuleCondition | null;
};

/** Specifies where to route users when they are attempting to sign in to your org, if the rule conditions are satisfied. You can add up to 10 providers to a single `idp` policy action. */
export type OktaIdpPolicyRuleAction = {
	/** Specifies IdP settings */
	idp?: {
		/** List of configured identity providers that a given rule can route to. Ability to define multiple providers is a part of the Identity Engine. This allows users to choose a provider when they sign in. Contact support for information on the Identity Engine. */
		providers?: Array<OktaIdpPolicyRuleActionProvider> | null;
		/** Determines whether the rule should use expression language or a specific IdP */
		idpSelectionType?: OktaIdpSelectionType | null;
		/** Required if `idpSelectionType` is set to `DYNAMIC` */
		matchCriteria?: Array<OktaIdpPolicyRuleActionMatchCriteria> | null;
		/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle> <x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Specifies whether to fall back to `OKTA` if authentication with the configured identity provider fails */
		shouldFallBackToOkta?: boolean | null;
	} | null;
};

export type OktaIdpPolicyRuleActionMatchCriteria = {
	/** The IdP property that the evaluated string should match to */
	propertyName?: string | null;
	/** You can provide an Okta Expression Language expression with the Login Context that's evaluated with the IdP. For example, the value `login.identifier` refers to the user's username. If the user is signing in with the username `john.doe@mycompany.com`, the expression… */
	providerExpression?: string | null;
};

export type OktaIdpPolicyRuleActionProvider = {
	/** IdP types of `OKTA`, `AgentlessDSSO`, and `IWA` don't require an ID. */
	id?: string | null;
	/** Provider `name` in Okta. Optional. Supported in `IDENTITY ENGINE`. */
	name?: string | null;
	type?: OktaIdentityProviderType | null;
};

/** Determines whether the rule should use expression language or a specific IdP */
export type OktaIdpSelectionType = string;

export type OktaIframeEmbedScopeAllowedApps = string;

export type OktaImageUploadResponse = {
	url?: string | null;
};

/** Import schedule configuration */
export type OktaImportScheduleObject = {
	fullImport?: (OktaImportScheduleSettings & OktaJsonValue) | null;
	incrementalImport?: (OktaImportScheduleSettings & OktaJsonValue) | null;
	status?: OktaEnabledStatus | null;
};

export type OktaImportScheduleSettings = {
	/** The import schedule in UNIX cron format */
	expression?: string | null;
	/** The import schedule time zone in Internet Assigned Numbers Authority (IANA) time zone name format */
	timezone?: string | null;
};

/** Determines the Okta username for the imported user */
export type OktaImportUsernameObject = {
	/** For `usernameFormat=CUSTOM`, specifies the Okta Expression Language statement for a username format that imported users use to sign in to Okta */
	userNameExpression?: string | null;
	/** Determines the username format when users sign in to Okta */
	usernameFormat?: string | null;
};

export type OktaInboundProvisioningApplicationFeature = OktaApplicationFeature &
	Record<string, OktaJsonValue> & {
		capabilities?: OktaCapabilitiesInboundProvisioningObject | null;
	};

/** An inline hook object that specifies the details of the inline hook */
export type OktaInlineHook = {
	channel?: OktaInlineHookChannel | null;
	/** Date of the inline hook creation */
	created?: string | null;
	/** The unique identifier for the inline hook */
	id?: string | null;
	/** Date of the last inline hook update */
	lastUpdated?: string | null;
	/** The display name of the inline hook */
	name?: string | null;
	status?: OktaInlineHookStatus | null;
	type?: OktaInlineHookType | null;
	/** Version of the inline hook type. The currently supported version is `1.0.0`. */
	version?: string | null;
	_links?: OktaInlineHookLinks | null;
};

export type OktaInlineHookChannel = {
	type?: OktaInlineHookChannelType | null;
	/** Version of the inline hook type. The currently supported version is `1.0.0`. */
	version?: string | null;
};

export type OktaInlineHookChannelType = string;

/** An inline hook object that specifies the details of the inline hook */
export type OktaInlineHookCreateResponse = {
	channel?: OktaInlineHookChannel | null;
	/** Date of the inline hook creation */
	created?: string | null;
	/** The unique identifier for the inline hook */
	id?: string | null;
	/** Date of the last inline hook update */
	lastUpdated?: string | null;
	/** The display name of the inline hook */
	name?: string | null;
	status?: OktaInlineHookStatus | null;
	type?: OktaInlineHookType | null;
	/** Version of the inline hook type. The currently supported version is `1.0.0`. */
	version?: string | null;
	_links?: OktaInlineHookLinksCreate | null;
};

export type OktaInlineHookLinks = OktaLinksSelf & {
	/** URL to activate the inline hook */
	activate?: OktaHrefObject | null;
	/** URL to deactivate the inline hook */
	deactivate?: OktaHrefObject | null;
	/** URL to delete the inline hook */
	delete?: OktaHrefObject | null;
	/** URL to test the inline hook */
	execute?: OktaHrefObject | null;
};

export type OktaInlineHookLinksCreate = OktaLinksSelf & {
	/** URL to deactivate the inline hook */
	deactivate?: OktaHrefObject | null;
	/** URL to test the inline hook */
	execute?: OktaHrefObject | null;
};

export type OktaInlineHookStatus = string;

/** One of the inline hook types */
export type OktaInlineHookType = string;

export type OktaInterclientTrustMapping = {
	/** The app ID of the target app */
	appInstanceId?: string | null;
	/** Timestamp when the interclient trust mapping was created */
	created?: string | null;
	/** The unique ID of the interclient trust mapping */
	id?: string | null;
	/** Timestamp when the interclient trust mapping was updated */
	lastUpdated?: string | null;
	/** ID of the user who created the interclient trust mapping */
	lastUpdatedBy?: string | null;
	/** ID of the org */
	orgId?: string | null;
	/** The app ID of the allowed app */
	trustedAppInstanceId?: string | null;
};

export type OktaJsonWebKey = {
	created?: OktaCreatedProperty | null;
	/** RSA key value (public exponent) for Key binding */
	e?: string | null;
	/** Timestamp when the certificate expires */
	expiresAt?: string | null;
	/** Unique identifier for the certificate */
	kid?: string | null;
	/** Cryptographic algorithm family for the certificate's keypair. Valid value: `RSA` */
	kty?: string | null;
	lastUpdated?: OktaLastUpdatedProperty | null;
	/** RSA modulus value that is used by both the public and private keys and provides a link between them */
	n?: string | null;
	/** Acceptable use of the certificate. Valid value: `sig` */
	use?: string | null;
	/** X.509 certificate chain that contains a chain of one or more certificates */
	x5c?: Array<string> | null;
	/** X.509 certificate SHA-256 thumbprint, which is the base64url-encoded SHA-256 thumbprint (digest) of the DER encoding of an X.509 certificate */
	'x5t#S256'?: string | null;
};

/** The status of the public key */
export type OktaJsonWebKeyStatus = string;

/** The type of public key */
export type OktaJsonWebKeyType = string;

/** The intended use of the public key */
export type OktaJsonWebKeyUse = string;

/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Controls how often the post-authentication prompt is presented to users */
export type OktaKeepMeSignedIn = {
	/** Whether the post-authentication [Keep Me Signed In (KMSI)](https://help.okta.com/oie/en-us/content/topics/security/stay-signed-in.htm) flow is allowed */
	postAuth?: string | null;
	/** If allowed, how often to display the post-authentication Keep Me Signed In prompt */
	postAuthPromptFrequency?: OktaTimeDuration | null;
};

/** Represents the attestation strength used by the Chrome Verified Access API */
export type OktaKeyTrustLevelBrowserKey = string;

/** Represents the attestation strength used by the Chrome Verified Access API */
export type OktaKeyTrustLevelOSMode = string;

/** The language specified as an [IETF BCP 47 language tag](https://datatracker.ietf.org/doc/html/rfc5646) */
export type OktaLanguage = string;

/** Timestamp when the object was last updated */
export type OktaLastUpdated = string;

/** Determines whether to update a user in the app when a user in Okta is updated */
export type OktaLifecycleCreateSettingObject = {
	status?: (OktaEnabledStatus & OktaJsonValue) | null;
};

/** Determines whether deprovisioning occurs when the app is unassigned */
export type OktaLifecycleDeactivateSettingObject = {
	status?: (OktaEnabledStatus & OktaJsonValue) | null;
};

export type OktaLifecycleStatus = string;

export type OktaLinkedHrefObject = {
	/** Link URI */
	href?: string | null;
};

export type OktaLinkedObject = {
	associated?: OktaLinkedObjectDetails | null;
	primary?: OktaLinkedObjectDetails | null;
	_links?: OktaLinkedObjectLinksSelf | null;
};

export type OktaLinkedObjectDetails = {
	/** Description of the `primary` or the `associated` relationship */
	description?: string | null;
	/** API name of the `primary` or the `associated` link. The `name` parameter can't start with a number and can only contain the following characters: `a-z`, `A-Z`,` 0-9`, and `_`. */
	name?: string | null;
	/** Display name of the `primary` or the `associated` link */
	title?: string | null;
	type?: OktaLinkedObjectDetailsType | null;
};

/** The object type for this relationship */
export type OktaLinkedObjectDetailsType = string;

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the current status of an application using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. This object is used for dynamic… */
export type OktaLinkedObjectLinksSelf = {
	self?: OktaLinkedHrefObject | null;
};

export type OktaLinksActivate = {
	activate?: (OktaJsonValue & OktaHrefObject) | null;
};

export type OktaLinksAerialConsentGranted = OktaLinksSelf & {
	revoke?: OktaHrefObjectRevokeAerialConsent | null;
};

export type OktaLinksAerialConsentRevoked = {
	grant?: OktaHrefObjectGrantAerialConsent | null;
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. This object is used for dynamic discovery of resources related to the… */
export type OktaLinksAppAndUser = {
	app?: OktaHrefObjectAppLink | null;
	group?: OktaHrefObjectGroupLink | null;
	user?: OktaHrefObjectUserLink | null;
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. */
export type OktaLinksAssignee = {
	assignee?: OktaHrefObjectAssigneeLink | null;
};

export type OktaLinksAuthenticator = {
	authenticator?: (OktaJsonValue & OktaHrefObject) | null;
};

export type OktaLinksCancel = {
	cancel?: (OktaJsonValue & OktaHrefObject) | null;
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. This object is used for dynamic discovery of related resources. */
export type OktaLinksCustomRoleResponse = {
	assignee?: OktaHrefObjectAssigneeLink | null;
	member?: OktaHrefObjectMemberLink | null;
	permissions?: OktaHrefObjectPermissionsLink | null;
	'resource-set'?: OktaHrefObjectResourceSetLink | null;
	role?: OktaHrefObjectRoleLink | null;
};

export type OktaLinksDeactivate = {
	deactivate?: (OktaJsonValue & OktaHrefObject) | null;
};

export type OktaLinksEnroll = {
	enroll?: (OktaJsonValue & OktaHrefObject) | null;
};

export type OktaLinksFactor = {
	factor?: (OktaJsonValue & OktaHrefObject) | null;
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the resources using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. */
export type OktaLinksGovernanceResources = {
	resources?: OktaHrefObjectGovernanceResourcesLink | null;
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the sources using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. */
export type OktaLinksGovernanceSources = {
	assignee?: OktaHrefObjectUserLink | null;
	self?: OktaHrefObjectSelfLink | null;
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the current status of an application using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. Use the `LinksNext` object for… */
export type OktaLinksNext = {
	next?: OktaHrefObjectNextLink | null;
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. */
export type OktaLinksNextForRoleAssignments = {
	next?: (OktaHrefObject & OktaJsonValue) | null;
};

export type OktaLinksPoll = {
	poll?: (OktaJsonValue & OktaHrefObject) | null;
};

export type OktaLinksQrcode = {
	qrcode?: (OktaJsonValue & OktaHrefObject) | null;
};

export type OktaLinksQuestions = {
	question?: (OktaJsonValue & OktaHrefObject) | null;
};

export type OktaLinksResend = {
	resend?: (OktaJsonValue & OktaHrefObject) | null;
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. This object is used for dynamic discovery of related resources and… */
export type OktaLinksSelf = {
	self?: OktaHrefObjectSelfLink | null;
};

export type OktaLinksSelfAndFullUsersLifecycle = OktaLinksSelfAndLifecycle & {
	suspend?: OktaHrefObjectSuspendLink | null;
	unsuspend?: OktaHrefObjectUnsuspendLink | null;
	/** Link to device users */
	users?: OktaHrefObject | null;
};

export type OktaLinksSelfAndLifecycle = OktaLinksSelf & {
	activate?: OktaHrefObjectActivateLink | null;
	deactivate?: OktaHrefObjectDeactivateLink | null;
};

export type OktaLinksSelfAndRoles = OktaLinksSelf & {
	roles?: OktaHrefObjectRoleLink | null;
};

export type OktaLinksSelfLifecycleAndAuthorize = OktaLinksSelfAndLifecycle & {
	authorize?: OktaHrefObjectAuthorizeLink | null;
};

export type OktaLinksSend = {
	send?: (OktaJsonValue & OktaHrefObject) | null;
};

export type OktaLinksUserAuthenticators = {
	user?: (OktaJsonValue & OktaHrefObject) | null;
};

export type OktaLinksUserFactors = {
	user?: (OktaJsonValue & OktaHrefObject) | null;
};

export type OktaLinksUserRef = {
	user?: OktaHrefObjectUserLink | null;
};

export type OktaLinksVerify = {
	verify?: (OktaJsonValue & OktaHrefObject) | null;
};

/** A collection of the profile mappings that include a subset of the profile mapping object's properties. The profile mapping object describes a mapping between an Okta user's and an app user's properties using [JSON Schema Draft 4](https://datatracker.ietf.org/doc/html/draft-zyp-json-schema-04). >… */
export type OktaListProfileMappings = {
	/** Unique identifier for profile mapping */
	id?: string | null;
	source?: OktaProfileMappingSource | null;
	target?: OktaProfileMappingTarget | null;
	_links?: OktaLinksSelf | null;
};

/** Variant for the Okta loading page. You can publish a theme for Okta loading page with different combinations of assets. Variants are preset combinations of those assets. */
export type OktaLoadingPageTouchPointVariant = string;

export type OktaLocationGranularity = string;

/** Describes the user, app, client, or other entity (actor) who performs an action on a target. The actor is dependent on the action that is performed. All events have actors. */
export type OktaLogActor = {
	/** Alternative ID of the actor */
	alternateId?: string | null;
	/** Further details about the actor */
	detailEntry?: Record<string, OktaJsonValue> | null;
	/** Display name of the actor */
	displayName?: string | null;
	/** ID of the actor */
	id?: string | null;
	/** Type of actor */
	type?: string | null;
};

/** All authentication relies on validating one or more credentials that prove the authenticity of the actor's identity. Credentials are sometimes provided by the actor, as is the case with passwords, and at other times provided by a third party, and validated by the authentication provider. The… */
export type OktaLogAuthenticationContext = {
	authenticationProvider?: OktaLogAuthenticationProvider | null;
	/** The zero-based step number in the authentication pipeline. Currently unused and always set to `0`. */
	authenticationStep?: number | null;
	credentialProvider?: OktaLogCredentialProvider | null;
	credentialType?: OktaLogCredentialType | null;
	/** A proxy for the actor's [session ID](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) */
	externalSessionId?: string | null;
	/** The third-party user interface that the actor authenticates through, if any. */
	interface?: string | null;
	issuer?: OktaLogIssuer | null;
};

/** The system that proves the identity of an actor using the credentials provided to it */
export type OktaLogAuthenticationProvider = string;

/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>The result of the bot protection detection associated with the event */
export type OktaLogBotProtection = {
	/** The bot detected level associated with the bot protection configuration target */
	level?: string | null;
} | null;

/** When an event is triggered by an HTTP request, the `client` object describes the [client](https://datatracker.ietf.org/doc/html/rfc2616) that issues the HTTP request. For instance, the web browser is the client when a user accesses Okta. When this request is received and processed, a sign-in… */
export type OktaLogClient = {
	/** Type of device that the client operates from (for example, computer) */
	device?: string | null;
	geographicalContext?: OktaLogGeographicalContext | null;
	/** For OAuth requests, this is the ID of the OAuth [client](https://datatracker.ietf.org/doc/html/rfc6749#section-1.1) making the request. For SSWS token requests, this is the ID of the agent making the request. */
	id?: string | null;
	/** IP address that the client is making its request from */
	ipAddress?: string | null;
	userAgent?: OktaLogUserAgent | null;
	/** The `name` of the [Zone](https://developer.okta.com/docs/api/openapi/okta-management/management/networkzone/#tag/NetworkZone/operation/getNetworkZone) that the client's location is mapped to */
	zone?: string | null;
};

/** A credential provider is a software service that manages identities and their associated credentials. When authentication occurs through credentials provided by a credential provider, the credential provider is recorded here. */
export type OktaLogCredentialProvider = string;

/** The underlying technology/scheme used in the credential */
export type OktaLogCredentialType = string;

/** For some kinds of events (for example, OLM provisioning, sign-in request, second factor SMS, and so on), the fields that are provided in other response objects aren't sufficient to adequately describe the operations that the event has performed. In such cases, the `debugContext` object provides… */
export type OktaLogDebugContext = {
	/** A dynamic field that contains miscellaneous information that is dependent on the event type. */
	debugData?: Record<string, OktaJsonValue> | null;
};

export type OktaLogEvent = {
	actor?: OktaLogActor | null;
	authenticationContext?: OktaLogAuthenticationContext | null;
	client?: OktaLogClient | null;
	debugContext?: OktaLogDebugContext | null;
	/** The display message for an event */
	displayMessage?: string | null;
	/** The published event type. Event instances are categorized by action in the event type attribute. This attribute is key to navigating the System Log through expression filters. See [Event Types catalog](https://developer.okta.com/docs/reference/api/event-types/#catalog) for a complete list of… */
	eventType?: string | null;
	/** Associated Events API Action `objectType` attribute value */
	legacyEventType?: string | null;
	outcome?: OktaLogOutcome | null;
	/** Timestamp when the event is published */
	published?: string | null;
	request?: OktaLogRequest | null;
	securityContext?: OktaLogSecurityContext | null;
	severity?: OktaLogSeverity | null;
	/** The entity that an actor performs an action on. Targets can be anything, such as an app user, a sign-in token, or anything else. > **Note:** When searching the target array, search for a given `type` rather than the array location. Target types, such as `User` and `AppInstance`, for a given… */
	target?: Array<OktaLogTarget> | null;
	transaction?: OktaLogTransaction | null;
	/** Unique identifier for an individual event */
	uuid?: string | null;
	/** Versioning indicator */
	version?: string | null;
};

/** Geographical context describes a set of geographic coordinates. In addition to containing latitude and longitude data, the `GeographicalContext` object also contains address data of postal code-level granularity. Within the `Client` object, the geographical context refers to the physical… */
export type OktaLogGeographicalContext = {
	/** The city that encompasses the area that contains the geolocation coordinates, if available (for example, Seattle, San Francisco) */
	city?: string | null;
	/** Full name of the country that encompasses the area that contains the geolocation coordinates (for example, France, Uganda) */
	country?: string | null;
	geolocation?: OktaLogGeolocation | null;
	/** Postal code of the area that encompasses the geolocation coordinates */
	postalCode?: string | null;
	/** Full name of the state or province that encompasses the area that contains the geolocation coordinates (for example, Montana, Ontario) */
	state?: string | null;
};

/** The latitude and longitude of the geolocation where an action was performed. The object is formatted according to the [ISO 6709](https://www.iso.org/obp/ui/fr/#iso:std:iso:6709:ed-3:v1:en) standard. */
export type OktaLogGeolocation = {
	/** Latitude which uses two digits for the [integer part](https://www.iso.org/obp/ui/fr/#iso:std:iso:6709:ed-3:v1:en#Latitude) */
	lat?: number | null;
	/** Longitude which uses three digits for the [integer part](https://www.iso.org/obp/ui/fr/#iso:std:iso:6709:ed-3:v1:en#Longitude) */
	lon?: number | null;
};

export type OktaLogIpAddress = {
	geographicalContext?: OktaLogGeographicalContext | null;
	/** IP address */
	ip?: string | null;
	ipDetails?: OktaLogIpDetails | null;
	/** Details regarding the source */
	source?: string | null;
	/** IP address version */
	version?: string | null;
};

/** Details about the associated IP address */
export type OktaLogIpDetails = {
	/** The [Autonomous system](https://docs.telemetry.mozilla.org/datasets/other/asn_aggregates/reference) number that's associated with the IP address */
	asNumber?: number | null;
	/** The name associated with the Autonomous System Number (ASN) */
	asOrg?: string | null;
	/** The domain name associated with the IP address */
	domain?: string | null;
	/** The associated IP service categories for the IP address */
	ipServiceCategories?: Array<OktaLogIpServiceCategory> | null;
	/** The internet service provider associated with the IP address */
	isp?: string | null;
} | null;

/** Describes the IP service category associated with an IP. */
export type OktaLogIpServiceCategory = {
	/** Indicates whether the service is an anonymizer */
	isAnonymous?: boolean | null;
	/** The name of the associated operator */
	operator?: string | null;
	/** The type of service provided from this IP address */
	type?: string | null;
};

/** Describes the issuer of the authorization server when the authentication is performed through OAuth. This is the location where well-known resources regarding the details of the authorization servers are published. */
export type OktaLogIssuer = {
	/** Varies depending on the type of authentication. If authentication is SAML 2.0, `id` is the issuer in the SAML assertion. For social login, `id` is the issuer of the token. */
	id?: string | null;
	/** Information on the `issuer` and source of the SAML assertion or token */
	type?: string | null;
};

export type OktaLogOutcome = {
	/** Reason for the result, for example, `INVALID_CREDENTIALS` */
	reason?: string | null;
	/** Result of the action */
	result?: string | null;
};

/** The `Request` object describes details that are related to the HTTP request that triggers this event, if available. When the event isn't sourced to an HTTP request, such as an automatic update on the Okta servers, the `Request` object still exists, but the `ipChain` field is empty. */
export type OktaLogRequest = {
	/** If the incoming request passes through any proxies, the IP addresses of those proxies are stored here in the format of clientIp, proxy1, proxy2, and so on. This field is useful when working with trusted proxies. */
	ipChain?: Array<OktaLogIpAddress> | null;
};

/** Risk associated with the event */
export type OktaLogRisk = {
	/** The name of the detection mechanism that identified the risk */
	detectionName?: string | null;
	/** The entity that issued the associated risk */
	issuer?: string | null;
	/** The risk level associated with the request */
	level?: string | null;
	/** The previous risk level (if any) associated with the user */
	previousLevel?: string | null;
	/** Reasons for the associated risk */
	reasons?: Array<string> | null;
} | null;

/** The `securityContext` object provides security information that is directly related to the evaluation of the event's IP reputation. IP reputation is a trustworthiness rating that evaluates how likely a sender is to be malicious and is based on the sender's IP address. As the name implies, the… */
export type OktaLogSecurityContext = {
	/** The [Autonomous system](https://docs.telemetry.mozilla.org/datasets/other/asn_aggregates/reference) number that's associated with the autonomous system the event request was sourced to */
	asNumber?: number | null;
	/** The organization that is associated with the autonomous system that the event request is sourced to */
	asOrg?: string | null;
	botProtection?: OktaLogBotProtection | null;
	/** The domain name that's associated with the IP address of the inbound event request */
	domain?: string | null;
	ipDetails?: OktaLogIpDetails | null;
	/** The Internet service provider that's used to send the event's request */
	isp?: string | null;
	/** Specifies whether an event's request is from a known proxy */
	isProxy?: boolean | null;
	risk?: OktaLogRisk | null;
	/** The result of the user behavior detection models associated with the event */
	userBehaviors?: Array<OktaLogUserBehavior> | null;
};

/** Indicates how severe the event is */
export type OktaLogSeverity = string;

export type OktaLogStream = {
	/** Timestamp when the log stream object was created */
	created?: string | null;
	/** Unique identifier for the log stream */
	id?: string | null;
	/** Timestamp when the log stream object was last updated */
	lastUpdated?: string | null;
	name?: OktaLogStreamName | null;
	/** Lifecycle status of the log stream object */
	status?: string | null;
	type?: OktaLogStreamType | null;
	_links?: OktaLogStreamLinksSelfAndLifecycle | null;
};

export type OktaLogStreamActivateLink = OktaLogStreamLinkObject & OktaJsonValue;

export type OktaLogStreamAws = OktaLogStream & {
	settings?: OktaLogStreamSettingsAws | null;
};

export type OktaLogStreamDeactivateLink = OktaLogStreamLinkObject &
	OktaJsonValue;

export type OktaLogStreamLinkObject = {
	/** The URI of the resource */
	href?: string | null;
	/** HTTP method allowed for the resource */
	method?: string | null;
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the current status of an application using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. This object is used for dynamic… */
export type OktaLogStreamLinksSelfAndLifecycle = {
	activate?: OktaLogStreamActivateLink | null;
	deactivate?: OktaLogStreamDeactivateLink | null;
	self?: OktaLogStreamSelfLink | null;
};

/** Unique name for the log stream object */
export type OktaLogStreamName = string;

export type OktaLogStreamSchema = {
	/** JSON schema version identifier */
	$schema?: string | null;
	/** A collection of error messages for individual properties in the schema. Okta implements a subset of [ajv-errors](https://github.com/ajv-validator/ajv-errors). */
	errorMessage?: Record<string, OktaJsonValue> | null;
	/** URI of log stream schema */
	id?: string | null;
	/** Non-empty array of valid JSON schemas. Okta only supports `oneOf` for specifying display names for an `enum`. Each schema has the following format: ``` { "const": "enumValue", "title": "display name" } ``` */
	oneOf?: Array<OktaUserSchemaAttributeEnum> | null;
	/** For `string` log stream schema property type, specifies the regular expression used to validate the property */
	pattern?: string | null;
	/** log stream schema properties object */
	properties?: Record<string, OktaJsonValue> | null;
	/** Required properties for this log stream schema object */
	required?: Array<string> | null;
	/** Name of the log streaming integration */
	title?: string | null;
	/** Type of log stream schema property */
	type?: string | null;
	_links?: OktaLinksSelf | null;
};

export type OktaLogStreamSelfLink = OktaLogStreamLinkObject & OktaJsonValue;

/** Specifies the configuration for the `aws_eventbridge` log stream type. This configuration can't be modified after creation. */
export type OktaLogStreamSettingsAws = {
	accountId?: OktaAwsAccountId | null;
	eventSourceName?: OktaAwsEventSourceName | null;
	region?: OktaAwsRegion | null;
};

/** Specifies the configuration for the `splunk_cloud_logstreaming` log stream type. */
export type OktaLogStreamSettingsSplunk = {
	edition?: OktaSplunkEdition | null;
	host?: OktaSplunkHost | null;
	token?: OktaSplunkToken | null;
};

export type OktaLogStreamSplunk = OktaLogStream & {
	settings?: OktaLogStreamSettingsSplunk | null;
};

/** Specifies the streaming provider used Supported providers: * `aws_eventbridge` ([AWS EventBridge](https://aws.amazon.com/eventbridge)) * `splunk_cloud_logstreaming` ([Splunk Cloud](https://www.splunk.com/en_us/software/splunk-cloud-platform.html)) Select the provider type to see… */
export type OktaLogStreamType = string;

export type OktaLogTarget = {
	/** The alternate ID of the target */
	alternateId?: string | null;
	/** Details on the target's changes. Not all event types support the `changeDetails` property, and not all `target` objects contain the `changeDetails` property. > **Note:** You can't run queries on `changeDetails` or the object's `to` or `from` properties. */
	changeDetails?: {
		/** The original properties of the target */
		from?: Record<string, OktaJsonValue> | null;
		/** The updated properties of the target */
		to?: Record<string, OktaJsonValue> | null;
	} | null;
	/** Further details on the target */
	detailEntry?: Record<string, OktaJsonValue> | null;
	/** The display name of the target */
	displayName?: string | null;
	/** The ID of the target */
	id?: string | null;
	/** The type of target */
	type?: string | null;
};

/** A `transaction` object comprises contextual information associated with its respective event. This information is useful for understanding sequences of correlated events. For example, a `transaction` object such as the following: ``` { "id": "Wn4f-0RQ8D8lTSLkAmkKdQAADqo", "type": "WEB",… */
export type OktaLogTransaction = {
	/** Details for this transaction. */
	detail?: Record<string, OktaJsonValue> | null;
	/** Unique identifier for this transaction. */
	id?: string | null;
	/** Describes the kind of transaction. `WEB` indicates a web request. `JOB` indicates an asynchronous task. */
	type?: string | null;
};

/** "A user agent is software (a software agent) that is acting on behalf of a user." ([Definition of User Agent](https://developer.mozilla.org/en-US/docs/Glossary/User_agent)) In the Okta event data object, the `UserAgent` object provides specifications about the client software that makes… */
export type OktaLogUserAgent = {
	/** If the client is a web browser, this field identifies the type of web browser (for example, CHROME, FIREFOX) */
	browser?: string | null;
	/** The operating system that the client runs on (for example, Windows 10) */
	os?: string | null;
	/** A raw string representation of the user agent that is formatted according to [section 5.5.3 of HTTP/1.1 Semantics and Content](https://datatracker.ietf.org/doc/html/rfc7231#section-5.5.3). Both the `browser` and the `OS` fields can be derived from this field. */
	rawUserAgent?: string | null;
};

/** The result of the user behavior detection models associated with the event */
export type OktaLogUserBehavior = {
	/** The unique identifier of the user behavior detection model */
	id?: string | null;
	/** The name of the user behavior detection model [configured by admins](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Behavior/) */
	name?: string | null;
	/** The result of the user behavior analysis */
	result?: string | null;
};

export type OktaMacOSAccountProfile = {
	/** Unique identifier for the macOS account */
	accountUuid?: string | null;
	/** Full name of the account user */
	fullName?: string | null;
	/** Profile type discriminator */
	type?: string | null;
	/** Username of the account */
	username?: string | null;
};

export type OktaMetadataLink = OktaHrefObject & OktaJsonValue;

/** Certificate chain description for verifying assertions from the Smart Card */
export type OktaMtlsCredentials = {
	trust?: OktaMtlsTrustCredentials | null;
};

export type OktaMtlsEndpoints = {
	sso?: OktaMtlsSsoEndpoint | null;
};

/** The Single Sign-On (SSO) endpoint is the IdP's `SingleSignOnService` endpoint */
export type OktaMtlsSsoEndpoint = {
	url?: string | null;
};

export type OktaMtlsTrustCredentials = {
	/** Not used */
	audience?: string | null;
	/** Description of the certificate issuer */
	issuer?: string | null;
	kid?: OktaProtocolCredentialsKeyId | null;
	revocation?: OktaMtlsTrustCredentialsRevocation | null;
	/** Time in minutes to cache the certificate revocation information > **Note:** This property isn't supported. Okta now handles CRL caching automatically. As of October 8, 2025, in Preview orgs, and October 13, 2025, in Production orgs, this property is ignored if it's specified in any API requests.… */
	revocationCacheLifetime?: number | null;
};

/** Mechanism to validate the certificate > **Note:** This property isn't supported. Okta now handles CRL caching automatically. As of October 8, 2025, in Preview orgs, and October 13, 2025, in Production orgs, this property is ignored if it's specified in any API requests. Specifying the property… */
export type OktaMtlsTrustCredentialsRevocation = string;

export type OktaNetworkZone = {
	/** Timestamp when the object was created */
	created?: string | null;
	/** Unique identifier for the Network Zone */
	id?: string | null;
	/** Timestamp when the object was last modified */
	lastUpdated?: string | null;
	/** Unique name for this Network Zone */
	name?: string | null;
	status?: OktaNetworkZoneStatus | null;
	/** Indicates a system Network Zone: * `true` for system Network Zones * `false` for custom Network Zones The Okta org provides the following default system Network Zones: * `LegacyIpZone` * `BlockedIpZone` * `DefaultEnhancedDynamicZone` * `DefaultExemptIpZone` Admins can modify the name of the… */
	system?: boolean | null;
	type?: OktaNetworkZoneType | null;
	usage?: OktaNetworkZoneUsage | null;
	_links?: OktaLinksSelfAndLifecycle | null;
};

/** Specifies the value of an IP address expressed using either `range` or `CIDR` form. */
export type OktaNetworkZoneAddress = {
	type?: OktaNetworkZoneAddressType | null;
	/** Value in CIDR/range form, depending on the `type` specified */
	value?: string | null;
};

/** Format of the IP addresses */
export type OktaNetworkZoneAddressType = string;

export type OktaNetworkZoneAsns = Array<string>;

export type OktaNetworkZoneLocation = {
	/** The two-character ISO 3166-1 country code. Don't use continent codes since they are treated as generic codes for undesignated countries. <br>For example: `US` */
	country?: string | null;
	/** (Optional) The ISO 3166-2 region code appended to the country code (`countryCode-regionCode`), or `null` if empty. Don't use continent codes since they are treated as generic codes for undesignated regions. <br>For example: `CA` (for `US-CA` country and region code) */
	region?: string | null;
};

export type OktaNetworkZoneLocationArray =
	Array<OktaNetworkZoneLocation> | null;

/** Network Zone status */
export type OktaNetworkZoneStatus = string;

/** The type of Network Zone */
export type OktaNetworkZoneType = string;

/** The usage of the Network Zone */
export type OktaNetworkZoneUsage = string;

/** The type of notification */
export type OktaNotificationType = string;

/** Contains the `challenge` and `correctAnswer` objects for `push` factors that use a number matching challenge */
export type OktaNumberFactorChallengeEmbeddedLinks = {
	/** Number matching challenge for a `push` factor */
	challenge?: {
		/** The correct answer for a `push` factor that uses a number matching challenge */
		correctAnswer?: number | null;
	} | null;
};

export type OktaOAUTH2CLIENTCREDENTIALS = OktaBaseEmailServer & {
	/** The client ID that's used to access your SMTP server. This client ID is obtained when you create an OAuth 2.0 app with your email provider. */
	clientId?: string | null;
	/** The client secret that's used to access your SMTP server. This client secret is obtained when you create an OAuth 2.0 app with your email provider. */
	clientSecret?: string | null;
	/** List of OAuth 2.0 scopes for your SMTP server. You must provide a scope that allows your email server to send emails. */
	scopes?: Array<string> | null;
	/** The email provider's specific URL where the OAuth 2.0 app sends its credentials (or signed JWT) to exchange them for an access token */
	tokenEndpoint?: string | null;
	/** This method determines how your OAuth 2.0 app sends its credentials (`client_id` and `client_secret`) to the provider's server when requesting an access token */
	tokenEndpointAuthMethod?: string | null;
};

export type OktaOAUTH2JWTBEARERGRANT = OktaBaseEmailServer & {
	/** The URI of the authorization server that verifies the token. This is typically the token URI of your JWT. */
	audience?: string | null;
	/** The client ID that's used to access your SMTP server. This client ID is obtained when you create an OAuth 2.0 app with your email provider. */
	clientId?: string | null;
	/** The unique ID of the entity that creates the JWT. This can sometimes be the email address of the user who creates the JWT. Check with your email provider for the correct value. */
	issuer?: string | null;
	/** The ID of the private key that's used to sign the JWT */
	keyId?: string | null;
	/** The secret RSA key that's used to cryptographically sign the JWT */
	privateKey?: string | null;
	/** List of OAuth 2.0 scopes for your SMTP server. You must provide a scope that allows your email server to send emails. */
	scopes?: Array<string> | null;
	/** The signing algorithm that's used to sign the JWT */
	signingAlgorithm?: string | null;
	/** The email address of the user account that the OAuth 2.0 app impersonates to send emails */
	subject?: string | null;
	/** The email provider's specific URL where the OAuth 2.0 app sends its credentials (or signed JWT) to exchange them for an access token */
	tokenEndpoint?: string | null;
};

/** User that created the object */
export type OktaOAuth2Actor = {
	/** User ID */
	id?: string | null;
	/** Type of user */
	type?: string | null;
};

export type OktaOAuth2Claim = {
	/** Specifies whether to include Claims in the token. The value is always `TRUE` for access token Claims. If the value is set to `FALSE` for an ID token claim, the Claim isn't included in the ID token when the token is requested with the access token or with the `authorization_code`. The client… */
	alwaysIncludeInToken?: boolean | null;
	claimType?: OktaOAuth2ClaimType | null;
	conditions?: OktaOAuth2ClaimConditions | null;
	group_filter_type?: OktaOAuth2ClaimGroupFilterType | null;
	/** ID of the Claim */
	id?: string | null;
	/** Name of the Claim */
	name?: string | null;
	status?: OktaLifecycleStatus | null;
	/** When `true`, indicates that Okta created the Claim */
	system?: boolean | null;
	/** Specifies the value of the Claim. This value must be a string literal if `valueType` is `GROUPS`, and the string literal is matched with the selected `group_filter_type`. The value must be an Okta EL expression if `valueType` is `EXPRESSION`. */
	value?: string | null;
	valueType?: OktaOAuth2ClaimValueType | null;
	_links?: OktaLinksSelf | null;
};

/** Specifies the scopes for the Claim */
export type OktaOAuth2ClaimConditions = {
	scopes?: Array<string> | null;
};

/** Specifies the type of group filter if `valueType` is `GROUPS` If `valueType` is `GROUPS`, then the groups returned are filtered according to the value of `group_filter_type`. If you have complex filters for Groups, you can [create a Groups… */
export type OktaOAuth2ClaimGroupFilterType = string;

/** Specifies whether the Claim is for an access token (`RESOURCE`) or an ID token (`IDENTITY`) */
export type OktaOAuth2ClaimType = string;

/** Specifies whether the Claim is an Okta Expression Language (EL) expression (`EXPRESSION`), a set of groups (`GROUPS`), or a system claim (`SYSTEM`) */
export type OktaOAuth2ClaimValueType = string;

export type OktaOAuth2Client = {
	/** Unique key for the client application. The `client_id` is immutable. */
	client_id?: string | null;
	/** Human-readable string name of the client application */
	client_name?: string | null;
	client_uri?: string | null;
	/** URL string that references a logo for the client consent dialog (not the sign-in dialog) */
	logo_uri?: string | null;
	_links?:
		| (OktaLinksSelf & {
				/** Link to the grant resources */
				grants?: OktaGrantResourcesHrefObject | null;
				/** Link to the token resources */
				tokens?: OktaTokenResourcesHrefObject | null;
		  })
		| null;
};

/** A [JSON Web Key (JWK)](https://tools.ietf.org/html/rfc7517) is a JSON representation of a cryptographic key. Okta uses an encryption key to encrypt an ID token JWT minted by the org authorization server or custom authorization server. Okta supports only RSA keys for encrypting tokens. */
export type OktaOAuth2ClientJsonEncryptionKeyResponse =
	OktaOAuth2ClientJsonWebKeyRequestBase &
		OktaOAuth2ClientJsonWebKeyResponseBase & {
			/** RSA key value (exponent) for key binding */
			e?: string | null;
			/** Cryptographic algorithm family for the certificate's key pair */
			kty?: string | null;
			/** RSA key value (modulus) for key binding */
			n?: string | null;
			/** Acceptable use of the JSON Web Key */
			use?: string | null;
		};

/** A [JSON Web Key (JWK)](https://tools.ietf.org/html/rfc7517) is a JSON representation of a cryptographic key. Okta uses signing keys to verify the signature of a JWT when provided for the `private_key_jwt` client authentication method or for a signed authorize request object. Okta supports both… */
export type OktaOAuth2ClientJsonSigningKeyResponse =
	| OktaOAuth2ClientJsonWebKeyRsaResponse
	| OktaOAuth2ClientJsonWebKeyECResponse;

/** An EC signing key */
export type OktaOAuth2ClientJsonWebKeyECResponse =
	OktaOAuth2ClientJsonWebKeyRequestBase &
		OktaOAuth2ClientJsonWebKeyResponseBase & {
			/** Cryptographic algorithm family for the certificate's key pair */
			kty?: string | null;
			/** The public x coordinate for the elliptic curve point */
			x?: string | null;
			/** The public y coordinate for the elliptic curve point */
			y?: string | null;
		};

export type OktaOAuth2ClientJsonWebKeyRequestBase = {
	/** Unique identifier of the JSON Web Key in the OAUth 2.0 client's JWKS */
	kid?: string | null;
	/** Status of the OAuth 2.0 client JSON Web Key */
	status?: string | null;
};

export type OktaOAuth2ClientJsonWebKeyResponseBase = {
	/** Timestamp when the OAuth 2.0 client JSON Web Key was created */
	created?: string | null;
	/** The unique ID of the OAuth client JSON Web Key */
	id?: string | null;
	/** Timestamp when the OAuth 2.0 client JSON Web Key was updated */
	lastUpdated?: string | null;
	_links?: OktaOAuthClientSecretLinks | null;
};

/** An RSA signing key */
export type OktaOAuth2ClientJsonWebKeyRsaResponse =
	OktaOAuth2ClientJsonWebKeyRequestBase &
		OktaOAuth2ClientJsonWebKeyResponseBase & {
			/** RSA key value (exponent) for key binding */
			e?: string | null;
			/** Cryptographic algorithm family for the certificate's key pair */
			kty?: string | null;
			/** RSA key value (modulus) for key binding */
			n?: string | null;
		};

export type OktaOAuth2ClientSecret = {
	/** The OAuth 2.0 client secret string */
	client_secret?: string | null;
	/** Timestamp when the OAuth 2.0 client secret was created */
	created?: string | null;
	/** The unique ID of the OAuth 2.0 client secret */
	id?: string | null;
	/** Timestamp when the OAuth 2.0 client secret was updated */
	lastUpdated?: string | null;
	/** OAuth 2.0 client secret string hash */
	secret_hash?: string | null;
	/** Status of the OAuth 2.0 client secret */
	status?: string | null;
	_links?: OktaOAuthClientSecretLinks | null;
};

export type OktaOAuth2RefreshToken = {
	/** Client ID */
	clientId?: string | null;
	created?: OktaCreatedProperty | null;
	/** Expiration time of the OAuth 2.0 Token */
	expiresAt?: string | null;
	/** ID of the Token object */
	id?: string | null;
	/** The complete URL of the authorization server that issued the Token */
	issuer?: string | null;
	lastUpdated?: OktaLastUpdatedProperty | null;
	/** The scope names attached to the Token */
	scopes?: Array<string> | null;
	status?: OktaGrantOrTokenStatus | null;
	/** The ID of the user associated with the Token */
	userId?: string | null;
	/** The embedded resources related to the object if the `expand` query parameter is specified */
	_embedded?: {
		/** The scope objects attached to the Token */
		scopes?: Array<OktaOAuth2RefreshTokenScope> | null;
	} | null;
	_links?:
		| (OktaLinksSelf & {
				/** Link to the app resource */
				app?: OktaAppResourceHrefObject | null;
				/** Link to revoke the refresh Token */
				revoke?:
					| (OktaRevokeRefreshTokenHrefObject & {
							hints?: {
								allow?: OktaJsonValue | null;
							} | null;
					  })
					| null;
				/** Link to the client resource */
				client?: OktaAppResourceHrefObject | null;
				/** Link to the user resource */
				user?: OktaUserResourceHrefObject | null;
				/** Link to the Token authorization server resource */
				authorizationServer?: OktaAuthorizationServerResourceHrefObject | null;
		  })
		| null;
};

export type OktaOAuth2RefreshTokenScope = {
	/** Description of the Scope */
	description?: string | null;
	/** Name of the end user displayed in a consent dialog */
	displayName?: string | null;
	/** Scope object ID */
	id?: string | null;
	/** Scope name */
	name?: string | null;
	/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the current status of an application using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. This object is used for dynamic… */
	_links?: {
		/** Link to Scope resource */
		scope?: OktaOfflineAccessScopeResourceHrefObject | null;
	} | null;
};

export type OktaOAuth2ResourceServerJsonWebKey = {
	/** Timestamp when the JSON Web Key was created */
	created?: string | null;
	/** RSA key value (exponent) for key binding */
	e?: string | null;
	/** The unique ID of the JSON Web Key */
	id?: string | null;
	/** Unique identifier of the JSON Web Key in the Custom Authorization Server's Public JWKS */
	kid?: string | null;
	/** Cryptographic algorithm family for the certificate's key pair */
	kty?: string | null;
	/** Timestamp when the JSON Web Key was updated */
	lastUpdated?: string | null;
	/** RSA key value (modulus) for key binding */
	n?: string | null;
	/** The status of the encryption key. You can use only an `ACTIVE` key to encrypt tokens issued by the authorization server. */
	status?: string | null;
	/** Acceptable use of the JSON Web Key */
	use?: string | null;
	_links?: OktaOAuthResourceServerKeyLinks | null;
};

export type OktaOAuth2Scope = {
	consent?: OktaOAuth2ScopeConsentType | null;
	/** Indicates if this Scope is a default scope */
	default?: boolean | null;
	/** Description of the Scope */
	description?: string | null;
	/** Name of the end user displayed in a consent dialog */
	displayName?: string | null;
	/** Scope object ID */
	id?: string | null;
	metadataPublish?: OktaOAuth2ScopeMetadataPublish | null;
	/** Scope name */
	name?: string | null;
	/** Indicates whether the Scope is optional. When set to `true`, the user can skip consent for the scope. */
	optional?: boolean | null;
	/** Indicates if Okta created the Scope */
	system?: boolean | null;
	_links?: OktaLinksSelf | null;
};

/** Grant object that represents an app consent scope grant */
export type OktaOAuth2ScopeConsentGrant = {
	/** Client ID of the app integration */
	clientId?: string | null;
	created?: OktaCreatedProperty | null;
	createdBy?: OktaOAuth2Actor | null;
	/** ID of the Grant object */
	id?: string | null;
	/** The issuer of your org authorization server. This is typically your Okta domain. */
	issuer?: string | null;
	lastUpdated?: OktaLastUpdatedProperty | null;
	/** The name of the [Okta scope](https://developer.okta.com/docs/api/oauth2/#oauth-20-scopes) for which consent is granted */
	scopeId?: string | null;
	source?: OktaOAuth2ScopeConsentGrantSource | null;
	status?: OktaGrantOrTokenStatus | null;
	/** User ID that granted consent (if `source` is `END_USER`) */
	userId?: string | null;
	/** Embedded resources related to the Grant */
	_embedded?: {
		scope?: {
			/** The name of the Okta scope for which consent is granted */
			id?: string | null;
		} | null;
	} | null;
	_links?:
		| (OktaLinksSelf & {
				/** Link to the app resource */
				app?: OktaAppResourceHrefObject | null;
				/** Link to the client resource */
				client?: OktaAppResourceHrefObject | null;
				/** Link to the scope resource */
				scope?: OktaScopeResourceHrefObject | null;
				/** Link to the user resource */
				user?: OktaUserResourceHrefObject | null;
				/** Link to the authorization server resource */
				authorizationServer?: OktaAuthorizationServerResourceHrefObject | null;
		  } & OktaJsonValue)
		| null;
};

/** User type source that granted consent */
export type OktaOAuth2ScopeConsentGrantSource = string;

/** Indicates whether a consent dialog is needed for the Scope */
export type OktaOAuth2ScopeConsentType = string;

/** Indicates whether the Scope is included in the metadata */
export type OktaOAuth2ScopeMetadataPublish = string;

/** Array of scopes that the condition includes */
export type OktaOAuth2ScopesMediationPolicyRuleCondition = {
	include?: Array<string> | null;
};

export type OktaOAuthApplicationCredentials = OktaApplicationCredentials & {
	oauthClient?: OktaApplicationCredentialsOAuthClient | null;
};

/** Endpoint for an [OAuth 2.0 Authorization Server (AS)](https://tools.ietf.org/html/rfc6749#page-18) */
export type OktaOAuthAuthorizationEndpoint = {
	binding?: OktaProtocolEndpointBinding | null;
	/** URL of the IdP Authorization Server (AS) authorization endpoint */
	url?: string | null;
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the current status of an app using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. This object is used for dynamic discovery… */
export type OktaOAuthClientSecretLinks = {
	activate?: OktaHrefObjectActivateLink | null;
	deactivate?: OktaHrefObjectDeactivateLink | null;
	delete?: OktaHrefObjectDeleteLink | null;
};

/** Client authentication credentials for an [OAuth 2.0 Authorization Server](https://tools.ietf.org/html/rfc6749#section-2.3) */
export type OktaOAuthCredentials = {
	client?: OktaOAuthCredentialsClient | null;
	signing?: OktaAppleClientSigning | null;
};

/** OAuth 2.0 and OpenID Connect Client object > **Note:** You must complete client registration with the IdP Authorization Server for your Okta IdP instance to obtain client credentials. */
export type OktaOAuthCredentialsClient = {
	/** The [Unique identifier](https://tools.ietf.org/html/rfc6749#section-2.2) issued by the AS for the Okta IdP instance */
	client_id?: string | null;
	/** The [Client secret](https://tools.ietf.org/html/rfc6749#section-2.3.1) issued by the AS for the Okta IdP instance */
	client_secret?: string | null;
	/** Require Proof Key for Code Exchange (PKCE) for additional verification */
	pkce_required?: boolean | null;
	/** Client authentication methods supported by the token endpoint */
	token_endpoint_auth_method?: string | null;
};

/** Requested authentication method for the token endpoint */
export type OktaOAuthEndpointAuthenticationMethod = string;

/** The `OAUTH2` and `OIDC` protocols support the `authorization` and `token` endpoints. Also, the `OIDC` protocol supports the `userInfo` and `jwks` endpoints. The IdP Authorization Server (AS) endpoints are currently defined as part of the [IdP… */
export type OktaOAuthEndpoints = {
	authorization?: OktaOAuthAuthorizationEndpoint | null;
	jwks?: OktaOidcJwksEndpoint | null;
	slo?: OktaOidcSloEndpoint | null;
	token?: OktaOAuthTokenEndpoint | null;
	userInfo?: OktaOidcUserInfoEndpoint | null;
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the current status of a JSON Web Key using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification. This object is used for dynamic… */
export type OktaOAuthResourceServerKeyLinks = {
	activate?: OktaHrefObjectActivateLink | null;
	delete?: OktaHrefObjectDeleteLink | null;
};

/** Array of OAuth 2.0 response type strings */
export type OktaOAuthResponseType = string;

/** IdP-defined permission bundles to request delegated access from the user. > **Note:** The [identity provider type](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/IdentityProvider/#tag/IdentityProvider/operation/createIdentityProvider!path=type&t=request) table lists… */
export type OktaOAuthScopes = Array<string>;

/** Endpoint for an [OAuth 2.0 Authorization Server (AS)](https://tools.ietf.org/html/rfc6749#page-18) */
export type OktaOAuthTokenEndpoint = {
	binding?: OktaProtocolEndpointBinding | null;
	/** URL of the IdP Authorization Server (AS) token endpoint */
	url?: string | null;
};

export type OktaOSAccount = {
	/** Timestamp when the OS account was created */
	created?: string | null;
	/** Unique identifier of the device this OS account belongs to */
	deviceId?: string | null;
	/** Unique identifier for the OS account */
	id?: string | null;
	/** Timestamp when the OS account was last seen */
	lastSeenAt?: string | null;
	/** Timestamp when the OS account was last updated */
	lastUpdated?: string | null;
	platform?: OktaOSAccountPlatform | null;
	resourceAlternateId?: string | null;
	resourceDisplayName?: OktaOSAccountDisplayName | null;
	/** Alternate key for the `id` */
	resourceId?: string | null;
	resourceType?: string | null;
	/** Status of the OS account */
	status?: string | null;
	_embedded?: OktaOSAccountEmbedded | null;
	_links?: OktaOSAccountLinks | null;
};

/** Display name of the OS account */
export type OktaOSAccountDisplayName = {
	/** Indicates whether the associated value is Personal Identifiable Information (PII) and requires masking */
	sensitive?: boolean | null;
	/** Display name of the OS account */
	value?: string | null;
};

/** Embedded resources related to the OS account */
export type OktaOSAccountEmbedded = {
	/** Enrollments linked to this OS account */
	accountLinkedEnrollments?: Array<OktaAccountLinkedEnrollment> | null;
	/** Users associated with this OS account */
	users?: Array<OktaUser> | null;
};

export type OktaOSAccountLinks = {
	device?: OktaHrefObject | null;
	self?: OktaHrefObject | null;
};

export type OktaOSAccountMacOS = OktaOSAccount & {
	profile?: OktaMacOSAccountProfile | null;
};

/** OS platform for OS accounts (desktop platforms only) */
export type OktaOSAccountPlatform = string;

export type OktaOSAccountWindows = OktaOSAccount & {
	profile?: OktaWindowsOSAccountProfile | null;
};

/** Specifies the OS requirement for the policy. There are two types of OS requirements: * **Static**: A specific OS version requirement that doesn't change until you update the policy. A static OS requirement is specified with the `osVersion.minimum` property. * **Dynamic**: An OS version… */
export type OktaOSVersion = {
	/** Contains the necessary properties for a dynamic version requirement */
	dynamicVersionRequirement?: {
		/** Indicates the type of the dynamic OS version requirement */
		type?: string | null;
		/** Indicates the distance from the latest major version */
		distanceFromLatestMajor?: number | null;
		/** Indicates whether the device needs to be on the latest security patch */
		latestSecurityPatch?: boolean | null;
	} | null;
	/** The device version must be equal to or newer than the specified version string (maximum of three components for iOS and macOS, and maximum of four components for Android) */
	minimum?: string | null;
};

export type OktaOSVersionConstraint = {
	/** Contains the necessary properties for a dynamic Windows version requirement */
	dynamicVersionRequirement?: {
		/** Indicates the type of the dynamic Windows version requirement */
		type?: string | null;
		/** Indicates the distance from the latest Windows major version */
		distanceFromLatestMajor?: number | null;
		/** Indicates whether the policy requires Windows devices to be on the latest security patch */
		latestSecurityPatch?: boolean | null;
	} | null;
	/** Indicates the Windows major version */
	majorVersionConstraint?: string | null;
	/** The Windows device version must be equal to or newer than the specified version */
	minimum?: string | null;
};

/** Current version of the operating system (maximum of four components in the versioning scheme) */
export type OktaOSVersionFourComponents = {
	minimum?: string | null;
};

/** Current version of the operating system (maximum of three components in the versioning scheme) */
export type OktaOSVersionThreeComponents = {
	minimum?: string | null;
};

export type OktaOfflineAccessScopeResourceHrefObject = {
	/** Link URI */
	href?: string | null;
	/** Link name */
	title?: string | null;
};

export type OktaOidcAlgorithms = {
	request?: OktaOidcRequestAlgorithm | null;
};

/** OIDC issuer identifier (issuer URL / expected `iss` value) for the external IdP */
export type OktaOidcIssuer = {
	/** Issuer URL identifying the external IdP (the expected `iss` value in OIDC tokens) */
	url?: string | null;
};

/** Endpoint for the JSON Web Key Set (JWKS) document. This document contains signing keys that are used to validate the signatures from the provider. For more information on JWKS, see [JSON Web Key](https://tools.ietf.org/html/rfc7517). */
export type OktaOidcJwksEndpoint = {
	binding?: OktaProtocolEndpointBinding | null;
	/** URL of the endpoint to the JWK Set */
	url?: string | null;
};

/** Algorithm settings used to sign an authorization request */
export type OktaOidcRequestAlgorithm = {
	signature?: OktaOidcRequestSignatureAlgorithm | null;
};

/** Signature Algorithm settings for signing authorization requests sent to the IdP > **Note:** The `algorithm` property is ignored when you disable request signatures (`scope` set as `NONE`). */
export type OktaOidcRequestSignatureAlgorithm = {
	algorithm?: OktaOidcSigningAlgorithm | null;
	scope?: OktaProtocolAlgorithmRequestScope | null;
};

/** Advanced settings for the OpenID Connect protocol */
export type OktaOidcSettings = {
	/** Set to `true` to have Okta send a logout request to the upstream IdP when a user signs out of Okta or a downstream app. */
	participateSlo?: boolean | null;
	/** Determines if the IdP should send the application context as `OktaAppInstanceId` and `OktaAppName` params in the request */
	sendApplicationContext?: boolean | null;
};

export type OktaOidcSigningAlgorithm = string;

/** OIDC IdP logout endpoint */
export type OktaOidcSloEndpoint = {
	/** IdP logout endpoint URL */
	url?: string | null;
};

/** Endpoint for getting identity information about the user. For more information on the `/userinfo` endpoint, see [OpenID Connect](https://openid.net/specs/openid-connect-core-1_0.html#UserInfo). */
export type OktaOidcUserInfoEndpoint = {
	binding?: OktaProtocolEndpointBinding | null;
	/** URL of the resource server's `/userinfo` endpoint */
	url?: string | null;
};

/** Profile for a group that is imported from Active Directory. The `objectClass` for such groups is `okta:windows_security_principal`. You can extend group profiles with custom properties, but you must first add the properties to the group profile schema before you can reference them. Use the… */
export type OktaOktaActiveDirectoryGroupProfile = {
	/** Description of the Windows group */
	description?: string | null;
	/** The distinguished name of the Windows group */
	dn?: string | null;
	/** Base-64 encoded GUID (`objectGUID`) of the Windows group */
	externalId?: string | null;
	/** Name of the Windows group */
	name?: string | null;
	/** Pre-Windows 2000 name of the Windows group */
	samAccountName?: string | null;
	/** Fully qualified name of the Windows group */
	windowsDomainQualifiedName?: string | null;
};

/** An Okta managed user account representing a Universal Directory user managed as a service account */
export type OktaOktaManagedUserAccountResponse = {
	/** Timestamp when the Okta managed user account was created */
	created?: string | null;
	/** The description of the Okta managed user account */
	description?: string | null;
	/** The email address associated with the Okta user. This parameter is read-only, and it is derived from the Okta user profile. */
	email?: string | null;
	/** The UUID of the Okta managed user account */
	id?: string | null;
	/** Timestamp when the Okta managed user account was last updated */
	lastUpdated?: string | null;
	/** The user-defined name for the Okta managed user account */
	name?: string | null;
	/** The ID of the Okta user being managed as a service account */
	oktaUserId?: string | null;
	/** A list of IDs of the Okta groups who own the Okta managed user account */
	ownerGroupIds?: Array<string> | null;
	/** A list of IDs of the Okta users who own the Okta managed user account */
	ownerUserIds?: Array<string> | null;
	status?: OktaServiceAccountStatus | null;
	statusDetail?: OktaServiceAccountStatusDetail | null;
	/** The username associated with the Okta user. This parameter is read-only, and it is derived from the Okta user profile. */
	username?: string | null;
};

export type OktaOktaSignOnPolicy = OktaPolicy & {
	conditions?: OktaOktaSignOnPolicyConditions | null;
};

export type OktaOktaSignOnPolicyConditions = Record<string, OktaJsonValue> & {
	/** Identifies users and groups that are used together */
	people?: {
		/** Specifies a set of groups whose users are to be included or excluded */
		groups?: {
			/** Groups to be included */
			include?: Array<string> | null;
		} | null;
	} | null;
};

/** Indicates if the user is challenged for a second factor (MFA) based on the device used, a factor session lifetime expiration, or on every sign-in attempt. If the [Behavior](https://help.okta.com/okta_help.htm?type=oie&id=behavior-detection-type) of the global session policy includes the **New… */
export type OktaOktaSignOnPolicyFactorPromptMode = string;

export type OktaOktaSignOnPolicyRule = OktaPolicyRule & {
	actions?: OktaOktaSignOnPolicyRuleActions | null;
	conditions?: OktaOktaSignOnPolicyRuleConditions | null;
};

export type OktaOktaSignOnPolicyRuleActions = OktaPolicyRuleActions &
	Record<string, OktaJsonValue> & {
		signon?: OktaOktaSignOnPolicyRuleSignonActions | null;
	};

export type OktaOktaSignOnPolicyRuleConditions = Record<
	string,
	OktaJsonValue
> & {
	authContext?: OktaPolicyRuleAuthContextCondition | null;
	identityProvider?: OktaIdentityProviderPolicyRuleCondition | null;
	network?: OktaPolicyNetworkCondition | null;
	people?: OktaPolicyPeopleCondition | null;
};

/** Specifies settings for the policy rule */
export type OktaOktaSignOnPolicyRuleSignonActions = {
	/** Indicates if a user is allowed to sign in */
	access?: string | null;
	/** Interval of time that must elapse before the user is challenged for MFA, if the factor prompt mode is set to `SESSION` > **Note:** Required only if `requireFactor` is `true`. */
	factorLifetime?: number | null;
	factorPromptMode?: OktaOktaSignOnPolicyFactorPromptMode | null;
	primaryFactor?: OktaOktaSignOnPolicyRuleSignonPrimaryFactor | null;
	/** Indicates if Okta should automatically remember the device */
	rememberDeviceByDefault?: boolean | null;
	/** Indicates if multifactor authentication is required */
	requireFactor?: boolean | null;
	session?: OktaOktaSignOnPolicyRuleSignonSessionActions | null;
};

/** <x-lifecycle class="oie"></x-lifecycle> Indicates the primary factor used to establish a session for the org. Supported values: `PASSWORD_IDP_ANY_FACTOR` (users can use any factor required by the app's app sign-in policy to establish a session), `PASSWORD_IDP` (users must always use a password… */
export type OktaOktaSignOnPolicyRuleSignonPrimaryFactor = string;

/** Properties governing the user's session lifetime */
export type OktaOktaSignOnPolicyRuleSignonSessionActions = {
	/** Maximum number of minutes that a user session can be idle before the session is ended */
	maxSessionIdleMinutes?: number | null;
	/** Maximum number of minutes (from when the user signs in) that a user's session is active. Set this to force users to sign in again after the number of specified minutes. Disable by setting to `0`. */
	maxSessionLifetimeMinutes?: number | null;
	/** If set to `false`, user session cookies only last the length of a browser session. If set to `true`, user session cookies last across browser sessions. This setting doesn't impact administrators who can never have persistent session cookies. This property is read-only for the default rule of the… */
	usePersistentCookie?: boolean | null;
};

/** Status of Okta Support access */
export type OktaOktaSupportAccessStatus = string;

export type OktaOktaSupportCase = {
	/** Okta Support case number */
	caseNumber?: string | null;
	/** Allows the Okta Support team to sign in to your org as an admin and troubleshoot issues */
	impersonation?: {
		status?: OktaOktaSupportAccessStatus | null;
		/** Expiration date of Okta Support access */
		expiration?: string | null;
	} | null;
	/** Customer allows Okta Support access to self-assigned cases. Support cases are self-assigned when an Okta Support team member creates and assigns the case to themselves. */
	selfAssigned?: {
		status?: OktaSelfAssignedStatus | null;
	} | null;
	/** Subject of the support case */
	subject?: string | null;
};

export type OktaOktaSupportCases = {
	supportCases?: Array<OktaOktaSupportCase> | null;
};

/** Profile for any group that is not imported from Active Directory. Specifies the standard and custom profile properties for a group. The `objectClass` for these groups is `okta:user_group`. You can extend group profiles with custom properties, but you must first add the properties to the group… */
export type OktaOktaUserGroupProfile = {
	/** Description of the group */
	description?: string | null;
	/** Name of the group */
	name?: string | null;
};

/** Payload data for the OktaVerify provider */
export type OktaOktaVerifyPayload = {
	/** The version of the Okta Verify client */
	clientVersion?: string | null;
};

export type OktaOpenIdConnectApplication = OktaApplication & {
	credentials?: OktaOAuthApplicationCredentials | null;
	/** `oidc_client` is the key name for an OAuth 2.0 client app instance */
	name?: string | null;
	settings?: OktaOpenIdConnectApplicationSettings | null;
};

/** Indicates whether user consent is required or implicit. A consent dialog appears for the end user depending on the values of three elements: * [prompt](/openapi/okta-oauth/oauth/orgas/authorize#orgas/authorize/t=request&in=query&path=prompt): A query parameter that is used in requests to… */
export type OktaOpenIdConnectApplicationConsentMethod = string;

/** The type of IdP-initiated sign-in flow that the client supports */
export type OktaOpenIdConnectApplicationIdpInitiatedLogin = {
	/** The scopes to use for the request when `mode` is `OKTA` */
	default_scope?: Array<string> | null;
	/** The mode to use for the IdP-initiated sign-in flow. For `OKTA` or `SPEC` modes, the client must have an `initiate_login_uri` registered. > **Note:** For web and SPA apps, if the mode is `SPEC` or `OKTA`, you must set `grant_types` to `authorization_code`, `implicit`, or `interaction_code`. */
	mode?: string | null;
};

/** Indicates whether the Okta authorization server uses the original Okta org domain URL or a custom domain URL as the issuer of the ID token for this client */
export type OktaOpenIdConnectApplicationIssuerMode = string;

/** The network restrictions of the client */
export type OktaOpenIdConnectApplicationNetwork = {
	/** The connection type of the network. Can be `ANYWHERE` or `ZONE`. */
	connection?: string | null;
	/** If `ZONE` is specified as a connection, then specify the excluded IP network zones here. Value can be "ALL_IP_ZONES" or an array of zone IDs. */
	exclude?: Array<string> | null;
	/** If `ZONE` is specified as a connection, then specify the included IP network zones here. Value can be "ALL_IP_ZONES" or an array of zone IDs. */
	include?: Array<string> | null;
};

export type OktaOpenIdConnectApplicationSettings = OktaApplicationSettings & {
	oauthClient?: OktaOpenIdConnectApplicationSettingsClient | null;
};

export type OktaOpenIdConnectApplicationSettingsClient = {
	application_type?: OktaOpenIdConnectApplicationType | null;
	/** The signing algorithm for Client-Initiated Backchannel Authentication (CIBA) signed requests using JWT. If this value isn't set and a JWT-signed request is sent, the request fails. > **Note:** This property appears for clients with `urn:openid:params:grant-type:ciba` defined as one of the… */
	backchannel_authentication_request_signing_alg?: string | null;
	/** The ID of the custom authenticator that authenticates the user > **Note:** This property appears for clients with `urn:openid:params:grant-type:ciba` defined as one of the `grant_types`. */
	backchannel_custom_authenticator_id?: string | null;
	/** The delivery mode for Client-Initiated Backchannel Authentication (CIBA). Currently, only `poll` is supported. > **Note:** This property appears for clients with `urn:openid:params:grant-type:ciba` defined as one of the `grant_types`. */
	backchannel_token_delivery_mode?: string | null;
	/** URL string of a web page providing information about the client */
	client_uri?: string | null;
	consent_method?: OktaOpenIdConnectApplicationConsentMethod | null;
	/** Indicates that the client application uses Demonstrating Proof-of-Possession (DPoP) for token requests. If `true`, the authorization server rejects token requests from this client that don't contain the DPoP header. > **Note:** If `dpop_bound_access_tokens` is true, then `client_credentials` and… */
	dpop_bound_access_tokens?: boolean | null;
	/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle> <x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Determines whether Okta sends `sid` and `iss` in the logout request */
	frontchannel_logout_session_required?: boolean | null;
	/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle> <x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>URL where Okta sends the logout request */
	frontchannel_logout_uri?: string | null;
	grant_types?: Array<OktaGrantType> | null;
	id_token_encrypted_response_alg?: OktaIdTokenKeyEncryptionAlgorithm | null;
	idp_initiated_login?: OktaOpenIdConnectApplicationIdpInitiatedLogin | null;
	/** URL string that a third party can use to initiate the sign-in flow by the client */
	initiate_login_uri?: string | null;
	issuer_mode?: OktaOpenIdConnectApplicationIssuerMode | null;
	jwks?: OktaOpenIdConnectApplicationSettingsClientKeys | null;
	/** URL string that references a JSON Web Key Set for validating JWTs presented to Okta or for encrypting ID tokens minted by Okta for the client */
	jwks_uri?: string | null;
	/** The URL string that references a logo for the client. This logo appears on the client tile in the End-User Dashboard. It also appears on the client consent dialog during the client consent flow. */
	logo_uri?: string | null;
	network?: OktaOpenIdConnectApplicationNetwork | null;
	/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle> <x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Allows the app to participate in front-channel Single Logout > **Note:** You can only enable `participate_slo` for `web` and `browser` application types (`application_type`). */
	participate_slo?: boolean | null;
	/** URL string of a web page providing the client's policy document */
	policy_uri?: string | null;
	/** Array of redirection URI strings for relying party-initiated logouts */
	post_logout_redirect_uris?: Array<string> | null;
	/** Array of redirection URI strings for use in redirect-based flows. > **Note:** At least one `redirect_uris` and `response_types` are required for all client types, with exceptions: if the client uses the [Resource Owner Password ](https://tools.ietf.org/html/rfc6749#section-4.3)flow… */
	redirect_uris?: Array<string> | null;
	refresh_token?: OktaOpenIdConnectApplicationSettingsRefreshToken | null;
	/** The type of JSON Web Key Set (JWKS) algorithm that must be used for signing request objects */
	request_object_signing_alg?: string | null;
	/** Array of OAuth 2.0 response type strings */
	response_types?: Array<OktaOAuthResponseType> | null;
	/** The sector identifier used for pairwise `subject_type`. See [OIDC Pairwise Identifier Algorithm](https://openid.net/specs/openid-connect-messages-1_0-20.html#idtype.pairwise.alg) */
	sector_identifier_uri?: string | null;
	/** Type of the subject */
	subject_type?: string | null;
	/** URL string of a web page providing the client's terms of service document */
	tos_uri?: string | null;
	/** Indicates if the client is allowed to use wildcard matching of `redirect_uris` */
	wildcard_redirect?: string | null;
};

/** A [JSON Web Key Set](https://tools.ietf.org/html/rfc7517#section-5) for validating JWTs presented to Okta or for encrypting ID tokens minted by Okta for the client */
export type OktaOpenIdConnectApplicationSettingsClientKeys = {
	keys?: Array<
		| OktaOAuth2ClientJsonSigningKeyResponse
		| OktaOAuth2ClientJsonEncryptionKeyResponse
	> | null;
};

/** Refresh token configuration for an OAuth 2.0 client When you create or update an OAuth 2.0 client, you can configure refresh token rotation by setting the `rotation_type` and `leeway` properties. If you don't set these properties when you create an app integration, the default values are used.… */
export type OktaOpenIdConnectApplicationSettingsRefreshToken = {
	/** The leeway, in seconds, allowed for the OAuth 2.0 client. After the refresh token is rotated, the previous token remains valid for the specified period of time so clients can get the new token. > **Note:** A leeway of 0 doesn't necessarily mean that the previous token is immediately invalidated.… */
	leeway?: number | null;
	rotation_type?: OktaOpenIdConnectRefreshTokenRotationType | null;
};

/** The type of client app Specific `grant_types` are valid for each `application_type`. See [Create a Client Application](/openapi/okta-oauth/oauth/client/createclient). */
export type OktaOpenIdConnectApplicationType = string;

/** The refresh token rotation mode for the OAuth 2.0 client */
export type OktaOpenIdConnectRefreshTokenRotationType = string;

export type OktaOperationResponse = {
	/** Timestamp of when the operation completed */
	completed?: string | null;
	/** Timestamp of when the operation was created */
	created?: string | null;
	/** ID of the asynchronous operation */
	id?: string | null;
	/** Timestamp of when the operation started */
	started?: string | null;
	/** The status of the asynchronous operation */
	status?: string | null;
	/** The operation type */
	type?: string | null;
};

/** Operational status of a given agent */
export type OktaOperationalStatus = string;

export type OktaOptInStatusResponse = {
	/** The entitlement management opt-in status for the Admin Console */
	optInStatus?: string | null;
	/** Link relations available */
	_links?: {
		optInStatus?: (OktaHrefObject & OktaJsonValue) | null;
	} | null;
};

/** Only used for the Okta Org2Org (`okta_org2org`) app. The signing key rotation setting. */
export type OktaOrg2OrgProvisioningOAuthSigningSettings = {
	rotationMode?: OktaConnectionsSigningRotationMode | null;
};

export type OktaOrgAerialConsentDetails = {
	/** The unique ID of the Aerial account */
	accountId?: string | null;
	/** Principal ID of the user who granted the permission */
	grantedBy?: string | null;
	/** Date when grant was created */
	grantedDate?: string | null;
	_links?: OktaLinksAerialConsentGranted | null;
};

export type OktaOrgAerialConsentRevoked = {
	_links?: OktaLinksAerialConsentRevoked | null;
};

export type OktaOrgCAPTCHASettings = {
	/** The unique key of the associated CAPTCHA instance */
	captchaId?: string | null;
	/** An array of pages that have CAPTCHA enabled */
	enabledPages?: Array<OktaEnabledPagesType> | null;
	/** Link relations for the CAPTCHA settings object */
	_links?: {
		self?: OktaHrefObject | null;
	} | null;
};

/** Type of contact */
export type OktaOrgContactType = string;

export type OktaOrgContactUser = {
	/** Contact user ID */
	userId?: string | null;
	/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the contact type user object using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification */
	_links?: {
		user?: OktaHrefObjectUserLink | null;
	} | null;
};

/** Profile and credential information for the first super admin user of the child org. If you plan to configure and manage the org programmatically, create a system user with a dedicated email address and a strong password. > **Note:** If you don't provide `credentials`, the super admin user is… */
export type OktaOrgCreationAdmin = {
	/** Specifies primary authentication and recovery credentials for a user. Credential types and requirements vary depending on the provider and security policy of the org. */
	credentials?: {
		/** Specifies a password for a user > **Note:** For information on defaults and configuring your password policies, see [Configure the password authenticator](https://help.okta.com/okta_help.htm?type=oie&id=ext-configure-password) in the help documentation. */
		password?: {
			/** Password value (which is validated by the password policy) */
			value?: string | null;
		} | null;
		recovery_question?: OktaRecoveryQuestionCredential | null;
	} | null;
	/** Specifies the profile attributes for the first super admin user. The minimal set of required attributes are `email`, `firstName`, `lastName`, and `login`. See [profile](/openapi/okta-management/management/user/getuser#user/getuser/t=response&c=200&path=profile) for additional profile attributes. */
	profile?: {
		/** Given name of the User (`givenName`) */
		firstName?: string | null;
		/** The family name of the User (`familyName`) */
		lastName?: string | null;
		/** The primary email address of the User. For validation, see [RFC 5322 Section 3.2.3](https://datatracker.ietf.org/doc/html/rfc5322#section-3.2.3). */
		email?: string | null;
		/** The unique identifier for the User (`username`) */
		login?: string | null;
	} | null;
};

export type OktaOrgOktaCommunicationSetting = {
	/** Indicates whether org users receive Okta communication emails */
	optOutEmailUsers?: boolean | null;
	/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for this object using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification */
	_links?: {
		optIn?: (OktaHrefObject & OktaJsonValue) | null;
		optOut?: (OktaHrefObject & OktaJsonValue) | null;
	} | null;
};

/** Status of Okta Support Settings */
export type OktaOrgOktaSupportSetting = string;

export type OktaOrgOktaSupportSettingsObj = {
	/** Support case number for the Okta Support access grant */
	caseNumber?: string | null;
	/** Expiration of Okta Support */
	expiration?: string | null;
	support?: OktaOrgOktaSupportSetting | null;
	/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the Okta Support Settings object using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification */
	_links?: {
		extend?: (OktaHrefObject & OktaJsonValue) | null;
		revoke?: (OktaHrefObject & OktaJsonValue) | null;
		grant?: (OktaHrefObject & OktaJsonValue) | null;
		case?: (OktaHrefObject & OktaJsonValue) | null;
		cases?: (OktaHrefObject & OktaJsonValue) | null;
	} | null;
};

export type OktaOrgPreferences = {
	/** Indicates if the footer is shown on the End-User Dashboard */
	showEndUserFooter?: boolean | null;
	/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for this object using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification */
	_links?: {
		hideEndUserFooter?: (OktaHrefObject & OktaJsonValue) | null;
		showEndUserFooter?: (OktaHrefObject & OktaJsonValue) | null;
	} | null;
};

export type OktaOrgSetting = {
	/** Primary address of the organization associated with the org */
	address1?: string | null;
	/** Secondary address of the organization associated with the org */
	address2?: string | null;
	/** City of the organization associated with the org */
	city?: string | null;
	/** Name of org */
	companyName?: string | null;
	/** County of the organization associated with the org */
	country?: string | null;
	/** When org was created */
	created?: string | null;
	/** Support link of org */
	endUserSupportHelpURL?: string | null;
	/** Expiration of org */
	expiresAt?: string | null;
	/** Org ID */
	id?: string | null;
	/** When org was last updated */
	lastUpdated?: string | null;
	/** Phone number of the organization associated with the org */
	phoneNumber?: string | null;
	/** Postal code of the organization associated with the org */
	postalCode?: string | null;
	/** State of the organization associated with the org */
	state?: string | null;
	/** Status of org */
	status?: string | null;
	/** Subdomain of org */
	subdomain?: string | null;
	/** Support help phone of the organization associated with the org */
	supportPhoneNumber?: string | null;
	/** Website of the organization associated with the org */
	website?: string | null;
	_links?: OktaOrgGeneralSettingLinks | null;
};

/** The protocol used */
export type OktaOtpProtocol = string;

/** HMAC algorithm */
export type OktaOtpTotpAlgorithm = string;

/** The shared secret encoding */
export type OktaOtpTotpEncoding = string;

/** Number of digits in an OTP value */
export type OktaOtpTotpPassCodeLength = number;

/** Time interval for TOTP in seconds */
export type OktaOtpTotpTimeIntervalInSeconds = number;

export type OktaPageRoot = {
	_embedded?: {
		default?: OktaCustomizablePage | null;
		customized?: OktaCustomizablePage | null;
		customizedUrl?: string | null;
		preview?: OktaCustomizablePage | null;
		previewUrl?: string | null;
	} | null;
	_links?:
		| (OktaLinksSelf & {
				default?: OktaHrefObject | null;
				customized?: OktaHrefObject | null;
				preview?: OktaHrefObject | null;
		  })
		| null;
};

/** Specifies a password for a user. When a user has a valid password, imported hashed password, or password hook, and a response object contains a password credential, then the password object is a bare object without the value property defined (for example, `password: {}`). This indicates that a… */
export type OktaPasswordCredential = {
	hash?: OktaPasswordCredentialHash | null;
	hook?: OktaPasswordCredentialHook | null;
	/** Specifies the password for a user. The password policy validates this password. */
	value?: string | null;
};

/** Specifies a hashed password to import into Okta. This allows an existing password to be imported into Okta directly from some other store. Okta supports the BCRYPT, SHA-512, SHA-256, SHA-1, MD5, and PBKDF2 hash functions for password import. A hashed password may be specified in a password… */
export type OktaPasswordCredentialHash = {
	algorithm?: OktaPasswordCredentialHashAlgorithm | null;
	digestAlgorithm?: OktaDigestAlgorithm | null;
	/** The number of iterations used when hashing passwords using PBKDF2. Must be >= 4096. Only required for PBKDF2 algorithm. */
	iterationCount?: number | null;
	/** Size of the derived key in bytes. Only required for PBKDF2 algorithm. */
	keySize?: number | null;
	/** Only required for salted hashes. For BCRYPT, this specifies Radix-64 as the encoded salt used to generate the hash, which must be 22 characters long. For other salted hashes, this specifies the Base64-encoded salt used to generate the hash. */
	salt?: string | null;
	/** Specifies whether salt was pre- or postfixed to the password before hashing. Only required for salted algorithms. */
	saltOrder?: string | null;
	/** For SHA-512, SHA-256, SHA-1, MD5, and PBKDF2, this is the actual base64-encoded hash of the password (and salt, if used). This is the Base64-encoded `value` of the SHA-512/SHA-256/SHA-1/MD5/PBKDF2 digest that was computed by either pre-fixing or post-fixing the `salt` to the `password`,… */
	value?: string | null;
	/** Governs the strength of the hash and the time required to compute it. Only required for BCRYPT algorithm. */
	workFactor?: number | null;
};

/** The algorithm used to generate the hash using the password (and salt, when applicable). */
export type OktaPasswordCredentialHashAlgorithm = string;

/** Specify a [password import inline hook](/openapi/okta-management/management/tags/inlinehook/createpasswordimportinlinehook) to trigger verification of the user's password the first time the user signs in. This allows an existing password to be imported into Okta directly from some other store. */
export type OktaPasswordCredentialHook = {
	/** The type of password inline hook. Currently, must be set to default. */
	type?: string | null;
};

/** Weak password dictionary lookup settings */
export type OktaPasswordDictionary = {
	common?: OktaPasswordDictionaryCommon | null;
};

/** Lookup settings for commonly used passwords */
export type OktaPasswordDictionaryCommon = {
	/** Indicates whether to check passwords against the common password dictionary */
	exclude?: boolean | null;
};

/** Password import inline hook response */
export type OktaPasswordImportResponse = {
	/** The `commands` object specifies whether Okta accepts the end user's sign-in credentials as valid or not. For the password import inline hook, you typically only return one `commands` object with one array element in it. */
	commands?: Array<{
		/** The location where you specify the command. For the password import inline hook, there's only one command, `com.okta.action.update`. */
		type?: OktaJsonValue | null;
		/** The parameter value of the command. * To indicate that the supplied credentials are valid, supply a type property set to `com.okta.action.update` together with a value property set to `{"credential": "VERIFIED"}`. * To indicate that the supplied credentials are invalid, supply a type property… */
		value?: {
			credential?: string | null;
		} | null;
	}> | null;
};

export type OktaPasswordPolicy = OktaPolicy & {
	conditions?: OktaPasswordPolicyConditions | null;
	settings?: OktaPasswordPolicySettings | null;
};

/** Specifies an authentication provider that's the source of some or all users */
export type OktaPasswordPolicyAuthenticationProviderCondition = {
	include?: Array<string> | null;
	provider?: OktaPasswordPolicyAuthenticationProviderType | null;
};

export type OktaPasswordPolicyAuthenticationProviderType = string;

export type OktaPasswordPolicyConditions = Record<string, OktaJsonValue> &
	OktaJsonValue & {
		authProvider?: OktaPasswordPolicyAuthenticationProviderCondition | null;
		/** Identifies users and groups that are used together */
		people?: {
			/** Specifies a set of groups whose users are to be included or excluded */
			groups?: {
				/** Groups to be included */
				include?: Array<string> | null;
			} | null;
		} | null;
	};

/** Specifies how to handle password delegation */
export type OktaPasswordPolicyDelegationSettings = {
	options?: OktaPasswordPolicyDelegationSettingsOptions | null;
};

export type OktaPasswordPolicyDelegationSettingsOptions = {
	/** Indicates if, when performing an unlock operation on an Active Directory sourced User who is locked out of Okta, the system should also attempt to unlock the User's Windows account */
	skipUnlock?: boolean | null;
};

/** Specifies the password settings for the policy */
export type OktaPasswordPolicyPasswordSettings = {
	age?: OktaPasswordPolicyPasswordSettingsAge | null;
	complexity?: OktaPasswordPolicyPasswordSettingsComplexity | null;
	lockout?: OktaPasswordPolicyPasswordSettingsLockout | null;
	breachedProtection?: OktaPasswordPolicyPasswordSettingsBreachedProtection | null;
};

/** Age settings */
export type OktaPasswordPolicyPasswordSettingsAge = {
	/** Specifies the number of days prior to password expiration when a User is warned to reset their password: `0` indicates no warning */
	expireWarnDays?: number | null;
	/** Specifies the number of distinct passwords that a User must create before they can reuse a previous password: `0` indicates none */
	historyCount?: number | null;
	/** Specifies how long (in days) a password remains valid before it expires: `0` indicates no limit */
	maxAgeDays?: number | null;
	/** Specifies the minimum time interval (in minutes) between password changes: `0` indicates no limit */
	minAgeMinutes?: number | null;
};

/** Breached Protection settings */
export type OktaPasswordPolicyPasswordSettingsBreachedProtection = {
	/** The `id` of the workflow that runs when a breached password is found during a sign-in attempt. */
	delegatedWorkflowId?: string | null;
	/** Specifies the number of days after a breached password is found during a sign-in attempt that the user's password should expire. Valid values: 0 through 10. If set to 0, it happens immediately. */
	expireAfterDays?: number | null;
	/** (Optional, default is false) If true, you must also specify a value for `expireAfterDays`. When enabled, the user's session(s) are terminated immediately the first time the user's credentials are detected as part of a breach. */
	logoutEnabled?: boolean | null;
};

/** Complexity settings */
export type OktaPasswordPolicyPasswordSettingsComplexity = {
	dictionary?: OktaPasswordDictionary | null;
	/** The User profile attributes whose values must be excluded from the password: currently only supports `firstName` and `lastName` */
	excludeAttributes?: Array<string> | null;
	/** Indicates if the Username must be excluded from the password */
	excludeUsername?: boolean | null;
	/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Specifies the maximum number of consecutive repeating characters that can be used in a password */
	maxConsecutiveCharacters?: number | null;
	/** Minimum password length */
	minLength?: number | null;
	/** Indicates if a password must contain at least one lower case letter: `0` indicates no, `1` indicates yes */
	minLowerCase?: number | null;
	/** Indicates if a password must contain at least one number: `0` indicates no, `1` indicates yes */
	minNumber?: number | null;
	/** Indicates if a password must contain at least one symbol (For example: !@#$%^&*): `0` indicates no, `1` indicates yes */
	minSymbol?: number | null;
	/** Indicates if a password must contain at least one upper case letter: `0` indicates no, `1` indicates yes */
	minUpperCase?: number | null;
	/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Use an [Expression Language](https://developer.okta.com/docs/reference/okta-expression-language-in-identity-engine/) expression to block a word from being used in a password. You can only block one word per… */
	oelStatement?: string | null;
};

/** Lockout settings */
export type OktaPasswordPolicyPasswordSettingsLockout = {
	/** Specifies the time interval (in minutes) a locked account remains locked before it is automatically unlocked: `0` indicates no limit */
	autoUnlockMinutes?: number | null;
	/** Specifies the number of times Users can attempt to sign in to their accounts with an invalid password before their accounts are locked: `0` indicates no limit */
	maxAttempts?: number | null;
	/** Indicates if the User should be informed when their account is locked */
	showLockoutFailures?: boolean | null;
	/** How the user is notified when their account becomes locked. The only acceptable values are `[]` and `['EMAIL']`. */
	userLockoutNotificationChannels?: Array<string> | null;
};

export type OktaPasswordPolicyRecoveryEmail = {
	properties?: OktaPasswordPolicyRecoveryEmailProperties | null;
	status?: (OktaLifecycleStatus & OktaJsonValue) | null;
};

export type OktaPasswordPolicyRecoveryEmailProperties = {
	recoveryToken?: OktaPasswordPolicyRecoveryEmailRecoveryToken | null;
};

export type OktaPasswordPolicyRecoveryEmailRecoveryToken = {
	/** Lifetime (in minutes) of the recovery token */
	tokenLifetimeMinutes?: number | null;
};

export type OktaPasswordPolicyRecoveryFactorSettings = {
	status?: (OktaLifecycleStatus & OktaJsonValue) | null;
};

/** Settings for the factors that can be used for recovery */
export type OktaPasswordPolicyRecoveryFactors = {
	/** Okta voice call */
	okta_call?: OktaPasswordPolicyRecoveryFactorSettings | null;
	/** Okta email */
	okta_email?: OktaPasswordPolicyRecoveryEmail | null;
	/** Okta SMS */
	okta_sms?: OktaPasswordPolicyRecoveryFactorSettings | null;
	/** Okta security question */
	recovery_question?: OktaPasswordPolicyRecoveryQuestion | null;
};

export type OktaPasswordPolicyRecoveryQuestion = {
	properties?: OktaPasswordPolicyRecoveryQuestionProperties | null;
	status?: (OktaLifecycleStatus & OktaJsonValue) | null;
};

export type OktaPasswordPolicyRecoveryQuestionComplexity = {
	/** Minimum length of the password recovery question answer */
	minLength?: number | null;
};

export type OktaPasswordPolicyRecoveryQuestionProperties = {
	complexity?: OktaPasswordPolicyRecoveryQuestionComplexity | null;
};

/** Specifies the password recovery settings for the policy > **Note:** With Identity Engine, you can specify recovery factors inside the password policy rule instead of in the policy settings object. Recovery factors for the rule are defined inside the [`selfServicePasswordReset`… */
export type OktaPasswordPolicyRecoverySettings = {
	factors?: OktaPasswordPolicyRecoveryFactors | null;
};

export type OktaPasswordPolicyRule = OktaPolicyRule & {
	actions?: OktaPasswordPolicyRuleActions | null;
	conditions?: OktaPasswordPolicyRuleConditions | null;
};

/** Indicates if a password can be changed */
export type OktaPasswordPolicyRuleAction = {
	access?: OktaPolicyAccess | null;
};

export type OktaPasswordPolicyRuleActions = OktaPolicyRuleActions &
	Record<string, OktaJsonValue> & {
		passwordChange?: OktaPasswordPolicyRuleAction | null;
		selfServicePasswordReset?: OktaSelfServicePasswordResetAction | null;
		selfServiceUnlock?: OktaPasswordPolicyRuleAction | null;
	};

/** Specifies conditions that must be met during policy evaluation to apply the rule. All policy conditions and conditions for at least one rule must be met to apply the settings specified in the policy and the associated rule. */
export type OktaPasswordPolicyRuleConditions = {
	network?: OktaPolicyNetworkCondition | null;
	people?: OktaPolicyPeopleCondition | null;
};

/** Specifies the policy level settings */
export type OktaPasswordPolicySettings = {
	delegation?: OktaPasswordPolicyDelegationSettings | null;
	password?: OktaPasswordPolicyPasswordSettings | null;
	recovery?: OktaPasswordPolicyRecoverySettings | null;
};

/** Indicates whether the Password Protection Warning feature is enabled */
export type OktaPasswordProtectionWarningTrigger = string;

/** Determines whether Okta creates and pushes a password in the app for each assigned user */
export type OktaPasswordSettingObject = {
	change?: OktaChangeEnum | null;
	seed?: OktaSeedEnum | null;
	status?: (OktaEnabledStatus & OktaJsonValue & OktaJsonValue) | null;
};

export type OktaPerClientRateLimitMode = string;

export type OktaPerClientRateLimitSettings = {
	/** The default PerClientRateLimitMode that applies to any use case in the absence of a more specific override */
	defaultMode?: OktaPerClientRateLimitMode | null;
	/** A map of Per-Client Rate Limit Use Case to the applicable PerClientRateLimitMode. Overrides the `defaultMode` property for the specified use cases. */
	useCaseModeOverrides?: {
		LOGIN_PAGE?: OktaPerClientRateLimitMode | null;
		OAUTH2_AUTHORIZE?: OktaPerClientRateLimitMode | null;
		OIE_APP_INTENT?: OktaPerClientRateLimitMode | null;
	} | null;
};

export type OktaPermission = {
	conditions?: OktaPermissionConditions | null;
	/** Timestamp when the permission was assigned */
	created?: string | null;
	/** The assigned Okta [permission](/openapi/okta-management/guides/permissions) */
	label?: string | null;
	/** Timestamp when the permission was last updated */
	lastUpdated?: string | null;
	_links?:
		| (OktaLinksSelf & {
				role?: OktaHrefObjectRoleLink | null;
		  })
		| null;
};

/** Conditions for further restricting a permission. See [Permission conditions](https://help.okta.com/okta_help.htm?type=oie&id=ext-permission-conditions). */
export type OktaPermissionConditions = {
	/** Exclude attributes with specific values for the permission */
	exclude?: { [key: string]: Record<string, OktaJsonValue> } | null;
	/** Include attributes with specific values for the permission */
	include?: { [key: string]: Record<string, OktaJsonValue> } | null;
} | null;

/** Permissions assigned to the role */
export type OktaPermissions = {
	/** Array of permissions assigned to the role. See [Permissions](/openapi/okta-management/guides/permissions). */
	permissions?: Array<OktaPermission> | null;
};

/** The Okta authentication pipeline of the org */
export type OktaPipelineType = string;

export type OktaPlatform = string;

export type OktaPlatformConditionEvaluatorPlatform = {
	os?: OktaPlatformConditionEvaluatorPlatformOperatingSystem | null;
	type?: OktaPolicyPlatformType | null;
};

export type OktaPlatformConditionEvaluatorPlatformOperatingSystem = {
	expression?: string | null;
	type?: OktaPolicyPlatformOperatingSystemType | null;
	version?: OktaPlatformConditionEvaluatorPlatformOperatingSystemVersion | null;
};

export type OktaPlatformConditionEvaluatorPlatformOperatingSystemVersion = {
	matchType?: OktaPlatformConditionOperatingSystemVersionMatchType | null;
	value?: string | null;
};

export type OktaPlatformConditionOperatingSystemVersionMatchType = string;

/** Specifies a particular platform or device to match on */
export type OktaPlatformPolicyRuleCondition = {
	exclude?: Array<OktaPlatformConditionEvaluatorPlatform> | null;
	include?: Array<OktaPlatformConditionEvaluatorPlatform> | null;
};

/** Indicates if Google Play Protect is enabled on the device and whether it has found known malware */
export type OktaPlayProtectVerdict = string;

export type OktaPolicy = {
	/** Timestamp when the policy was created */
	created?: string | null;
	/** Description of the policy */
	description?: string | null;
	/** Identifier of the policy */
	id?: string | null;
	/** Timestamp when the policy was last modified */
	lastUpdated?: string | null;
	/** Name of the policy */
	name?: string | null;
	/** Specifies the order in which this policy is evaluated in relation to the other policies */
	priority?: number | null;
	status?: (OktaLifecycleStatus & OktaJsonValue) | null;
	/** Specifies whether Okta created the policy */
	system?: boolean | null;
	type?: OktaPolicyType | null;
	_embedded?: { [key: string]: Record<string, OktaJsonValue> } | null;
	_links?: OktaPolicyLinks | null;
};

export type OktaPolicyAccess = string;

/** Specifies the behavior for linking an IdP user to an existing Okta user */
export type OktaPolicyAccountLink = {
	action?: OktaPolicyAccountLinkAction | null;
	filter?: OktaPolicyAccountLinkFilter | null;
};

/** Specifies the account linking action for an IdP user */
export type OktaPolicyAccountLinkAction = string;

/** Specifies filters on which users are available for account linking by an IdP */
export type OktaPolicyAccountLinkFilter = {
	groups?: OktaPolicyAccountLinkFilterGroups | null;
	users?: OktaPolicyAccountLinkFilterUsers | null;
};

/** Group memberships used to determine link candidates */
export type OktaPolicyAccountLinkFilterGroups = {
	/** Specifies the allowlist of Group identifiers to match against. Group memberships are restricted to type `OKTA_GROUP`. */
	include?: Array<string> | null;
};

/** Filters on which users are available for account linking */
export type OktaPolicyAccountLinkFilterUsers = {
	/** Specifies the blocklist of user identifiers to exclude from account linking */
	exclude?: Array<string> | null;
	/** Specifies whether admin users should be excluded from account linking */
	excludeAdmins?: boolean | null;
};

export type OktaPolicyLinks = {
	activate?: OktaHrefObjectActivateLink | null;
	deactivate?: OktaHrefObjectDeactivateLink | null;
	mappings?: OktaHrefObjectMappingsLink | null;
	rules?: OktaHrefObjectRulesLink | null;
	self?: OktaHrefObjectSelfLink | null;
};

export type OktaPolicyMapping = {
	id?: string | null;
	_links?:
		| (OktaLinksSelf & {
				application?: (OktaHrefObject & OktaJsonValue) | null;
				policy?: (OktaHrefObject & OktaJsonValue) | null;
		  })
		| null;
};

/** Specifies a network selection mode and a set of network zones to be included or excluded. If the connection parameter's data type is `ZONE`, one of the `include` or `exclude` arrays is required. Specific zone IDs to include or exclude are enumerated in the respective arrays. */
export type OktaPolicyNetworkCondition = {
	connection?: OktaPolicyNetworkConnection | null;
	/** The zones to exclude. Required only if connection data type is `ZONE` */
	exclude?: Array<string> | null;
	/** The zones to include. Required only if connection data type is `ZONE` */
	include?: Array<string> | null;
};

/** Network selection mode */
export type OktaPolicyNetworkConnection = string;

/** Specifies the users and groups that are included or excluded by the policy rule */
export type OktaPolicyPeopleCondition = {
	groups?: OktaGroupCondition | null;
	users?: OktaUserCondition | null;
};

/** The type of operating system */
export type OktaPolicyPlatformOperatingSystemType = string;

/** The type of platform */
export type OktaPolicyPlatformType = string;

export type OktaPolicyRule = {
	/** Timestamp when the rule was created */
	created?: string | null;
	/** Identifier for the rule */
	id?: string | null;
	/** Timestamp when the rule was last modified */
	lastUpdated?: string | null;
	/** Name of the rule */
	name?: string | null;
	/** Priority of the rule */
	priority?: number | null;
	status?: (OktaLifecycleStatus & OktaJsonValue) | null;
	/** Specifies whether Okta created the policy rule (`system=true`). You can't delete policy rules that have `system` set to `true`. */
	system?: boolean | null;
	type?: OktaPolicyRuleType | null;
	_links?: OktaPolicyLinks | null;
};

export type OktaPolicyRuleActions = Record<string, OktaJsonValue>;

/** Specifies an authentication entry point */
export type OktaPolicyRuleAuthContextCondition = {
	authType?: OktaPolicyRuleAuthContextType | null;
};

/** Specifies how the user is authenticated */
export type OktaPolicyRuleAuthContextType = string;

/** Rule type */
export type OktaPolicyRuleType = string;

/** Verification method type */
export type OktaPolicyRuleVerificationMethodType = string;

/** Specifies the behavior for establishing, validating, and matching a username for an IdP user */
export type OktaPolicySubject = {
	/** Optional [regular expression pattern](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions) used to filter untrusted IdP usernames. * As a best security practice, you should define a regular expression pattern to filter untrusted IdP usernames. This is especially… */
	filter?: string | null;
	/** Okta user profile attribute for matching a transformed IdP username. Only for matchType `CUSTOM_ATTRIBUTE`. The `matchAttribute` must be a valid Okta user profile attribute of one of the following types: * String (with no format or 'email' format only) * Integer * Number */
	matchAttribute?: string | null;
	matchType?: OktaPolicySubjectMatchType | null;
	userNameTemplate?: OktaPolicyUserNameTemplate | null;
};

/** Determines the Okta user profile attribute match conditions for account linking and authentication of the transformed IdP username */
export type OktaPolicySubjectMatchType = string;

/** All Okta orgs contain only one IdP discovery policy with an immutable default rule routing to your org's sign-in page. All Okta orgs also contain just one entity risk policy, one session protection policy, and one identity claims sourcing policy. */
export type OktaPolicyType = string;

export type OktaPolicyTypeSimulation = string;

/** [Okta Expression Language (EL) expression](https://developer.okta.com/docs/reference/okta-expression-language/) to generate or transform a unique username for the IdP user. * IdP user profile attributes can be referenced with the `idpuser` prefix such as `idpuser.subjectNameId`. * You must… */
export type OktaPolicyUserNameTemplate = {
	template?: string | null;
};

export type OktaPostAuthKeepMeSignedInPrompt = {
	/** The label on the accept button when prompting for Stay signed in */
	acceptButtonText?: string | null;
	/** The label on the reject button when prompting for Stay signed in */
	rejectButtonText?: string | null;
	/** The subtitle on the Sign-In Widget when prompting for Stay signed in */
	subtitle?: string | null;
	/** The title on the Sign-In Widget when prompting for Stay signed in */
	title?: string | null;
};

export type OktaPostAuthSessionFailureActionsObject = {
	action?: string | null;
};

export type OktaPostAuthSessionPolicy = OktaPolicy & {
	/** Policy conditions aren't supported for this policy type */
	conditions?: string | null;
};

export type OktaPostAuthSessionPolicyRule = OktaPolicyRule & {
	/** The action to take in response to a failure of the reevaluated global session policy or authentication polices */
	actions?: {
		/** This object contains a `failureActions` array that defines the specific action to take when the session protection policy detects a failure */
		postAuthSession?: {
			/** An array of objects that define the action. It can be empty or contain two `action` value pairs. */
			failureActions?: Array<OktaPostAuthSessionFailureActionsObject> | null;
		} | null;
	} | null;
	/** Specifies conditions that must be met during policy evaluation to apply the rule. All policy conditions and conditions for at least one rule must be met to apply the settings specified in the policy and the associated rule. */
	conditions?: {
		people?: OktaPolicyPeopleCondition | null;
	} | null;
};

export type OktaPreRegistrationInlineHook = {
	inlineHookId?: string | null;
};

export type OktaPrincipalRateLimitEntity = {
	/** The Okta user ID of the user who created the principle rate limit entity */
	createdBy?: string | null;
	/** The date and time the principle rate limit entity was created */
	createdDate?: string | null;
	/** The default percentage of a given concurrency limit threshold that the owning principal can consume */
	defaultConcurrencyPercentage?: number | null;
	/** The default percentage of a given rate limit threshold that the owning principal can consume */
	defaultPercentage?: number | null;
	/** The unique identifier of the principle rate limit entity */
	id?: string | null;
	/** The date and time the principle rate limit entity was last updated */
	lastUpdate?: string | null;
	/** The Okta user ID of the user who last updated the principle rate limit entity */
	lastUpdatedBy?: string | null;
	/** The unique identifier of the Okta org */
	orgId?: string | null;
	/** The unique identifier of the principal. This is the ID of the API token or OAuth 2.0 app. */
	principalId?: string | null;
	principalType?: OktaPrincipalType | null;
};

/** The type of principal, either an API token or an OAuth 2.0 app */
export type OktaPrincipalType = string;

export type OktaProfileEnrollmentPolicy = OktaPolicy & {
	/** Policy conditions aren't supported for this policy type */
	conditions?: string | null;
};

export type OktaProfileEnrollmentPolicyRule = OktaPolicyRule & {
	actions?: OktaProfileEnrollmentPolicyRuleActions | null;
	/** Policy rule conditions aren't supported for this policy type. */
	conditions?: string | null;
};

export type OktaProfileEnrollmentPolicyRuleAction = {
	/** Indicates if the user profile is granted access > **Note:** You can't set the `access` property to `DENY` after you create the policy */
	access?: string | null;
	activationRequirements?: OktaProfileEnrollmentPolicyRuleActivationRequirement | null;
	/** A list of attributes to identify an end user. Can be used across Okta sign-in, unlock, and recovery flows. */
	allowedIdentifiers?: Array<string> | null;
	/** Additional authenticator fields that can be used on the first page of user registration. Valid values only includes `'password'`. */
	enrollAuthenticatorTypes?: Array<string> | null;
	/** (Optional) The `id` of at most one registration inline hook */
	preRegistrationInlineHooks?: Array<OktaPreRegistrationInlineHook> | null;
	/** A list of attributes to prompt the user for during registration or progressive profiling. Where defined on the user schema, these attributes are persisted in the user profile. You can also add non-schema attributes, which aren't persisted to the user's profile, but are included in requests to… */
	profileAttributes?: Array<OktaProfileEnrollmentPolicyRuleProfileAttribute> | null;
	/** Progressive profile enrollment helps evaluate the user profile policy at every user login. Users can be prompted to provide input for newly required attributes. */
	progressiveProfilingAction?: string | null;
	/** (Optional, max 1 entry) The `id` of a group that this user should be added to */
	targetGroupIds?: Array<string> | null;
	/** Value created by the backend. If present, all policy updates must include this attribute/value. */
	uiSchemaId?: string | null;
	/** Which action should be taken if this user is new */
	unknownUserAction?: string | null;
};

export type OktaProfileEnrollmentPolicyRuleActions = OktaPolicyRuleActions &
	Record<string, OktaJsonValue> & {
		profileEnrollment?: OktaProfileEnrollmentPolicyRuleAction | null;
	};

/** Contains a single Boolean property that indicates whether `emailVerification` should occur (`true`) or not (`false`, default) */
export type OktaProfileEnrollmentPolicyRuleActivationRequirement = {
	emailVerification?: boolean | null;
};

export type OktaProfileEnrollmentPolicyRuleProfileAttribute = {
	/** A display-friendly label for this property */
	label?: string | null;
	/** The name of a user profile property. Can be an existing property. */
	name?: string | null;
	/** (Optional, default `FALSE`) Indicates if this property is required for enrollment */
	required?: boolean | null;
};

/** The profile mapping object describes a mapping between an Okta user's and an app user's properties using [JSON Schema Draft 4](https://datatracker.ietf.org/doc/html/draft-zyp-json-schema-04). > **Note:** Same type source/target mappings aren't supported by this API. Profile mappings must be… */
export type OktaProfileMapping = {
	/** Unique identifier for a profile mapping */
	id?: string | null;
	properties?: OktaProfileMappingProperty | null;
	source?: OktaProfileMappingSource | null;
	target?: OktaProfileMappingTarget | null;
	_links?: OktaLinksSelf | null;
};

/** A target property, in string form, that maps to a valid [JSON Schema Draft](https://tools.ietf.org/html/draft-zyp-json-schema-04) document. */
export type OktaProfileMappingProperty = {
	/** Combination or single source properties that are mapped to the target property. See [Okta Expression Language](https://developer.okta.com/docs/reference/okta-expression-language/). */
	expression?: string | null;
	pushStatus?: OktaProfileMappingPropertyPushStatus | null;
};

/** Indicates whether to update target properties for user create and update or just for user create. - Having a pushStatus of `PUSH` causes properties in the target to be updated on create and update. - Having a pushStatus of `DONT_PUSH` causes properties in the target to be updated only on create. */
export type OktaProfileMappingPropertyPushStatus = string;

/** The parameter is the source of a profile mapping and is a valid [JSON Schema Draft 4](https://datatracker.ietf.org/doc/html/draft-zyp-json-schema-04) document with the following properties. The data type can be an app instance or an Okta object. > **Note:** If the source is Okta and the… */
export type OktaProfileMappingSource = {
	/** Unique identifier for the application instance or userType */
	id?: string | null;
	/** Variable name of the application instance or name of the referenced UserType */
	name?: string | null;
	/** Type of user referenced in the mapping */
	type?: string | null;
	_links?: OktaSourceLinks | null;
};

/** The parameter is the target of a profile mapping and is a valid [JSON Schema Draft 4](https://datatracker.ietf.org/doc/html/draft-zyp-json-schema-04) document with the following properties. The data type can be an app instance or an Okta object. > **Note:** If the target is Okta and the… */
export type OktaProfileMappingTarget = {
	/** Unique identifier for the application instance or UserType */
	id?: string | null;
	/** Variable name of the application instance or name of the referenced userType */
	name?: string | null;
	/** Type of user referenced in the mapping */
	type?: string | null;
	_links?: OktaSourceLinks | null;
};

/** This setting determines whether a user in the app gets updated when they're updated in Okta. If enabled, Okta updates a user's attributes in the app when the app is assigned. Future changes made to the Okta user's profile automatically overwrite the corresponding attribute value in the app. */
export type OktaProfileSettingObject = {
	status?: (OktaEnabledStatus & OktaJsonValue & OktaJsonValue) | null;
};

/** Specifies whether to digitally sign authorization requests to the IdP */
export type OktaProtocolAlgorithmRequestScope = string;

/** Specifies whether to verify responses from the IdP */
export type OktaProtocolAlgorithmResponseScope = string;

/** IdP key credential reference to the Okta X.509 signature certificate */
export type OktaProtocolCredentialsKeyId = string;

export type OktaProtocolEndpointBinding = string;

/** Protocol settings for the IDV vendor */
export type OktaProtocolIdVerification = {
	credentials?: OktaIDVCredentials | null;
	endpoints?: OktaIDVEndpoints | null;
	scopes?: OktaOAuthScopes | null;
	/** ID verification protocol */
	type?: string | null;
};

/** Protocol settings for the [MTLS Protocol](https://tools.ietf.org/html/rfc5246#section-7.4.4) */
export type OktaProtocolMtls = {
	credentials?: OktaMtlsCredentials | null;
	endpoints?: OktaMtlsEndpoints | null;
	/** Mutual TLS */
	type?: string | null;
};

/** Protocol settings for authentication using the [OAuth 2.0 Authorization Code flow](https://tools.ietf.org/html/rfc6749#section-4.1) */
export type OktaProtocolOAuth = {
	credentials?: OktaOAuthCredentials | null;
	endpoints?: OktaOAuthEndpoints | null;
	scopes?: OktaOAuthScopes | null;
	/** OAuth 2.0 Authorization Code flow */
	type?: string | null;
};

/** Protocol settings for authentication using the [OpenID Connect Protocol](http://openid.net/specs/openid-connect-core-1_0.html#CodeFlowAuth) */
export type OktaProtocolOidc = {
	algorithms?: OktaOidcAlgorithms | null;
	credentials?: OktaOAuthCredentials | null;
	endpoints?: OktaOAuthEndpoints | null;
	issuer?: OktaOidcIssuer | null;
	/** URL of the IdP org */
	oktaIdpOrgUrl?: string | null;
	/** OpenID Connect and IdP-defined permission bundles to request delegated access from the user > **Note:** The [IdP type](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/IdentityProvider/#tag/IdentityProvider/operation/createIdentityProvider!path=type&t=request) table… */
	scopes?: Array<string> | null;
	settings?: OktaOidcSettings | null;
	/** OpenID Connect Authorization Code flow */
	type?: string | null;
};

/** Protocol settings for the [SAML 2.0 Authentication Request Protocol](http://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf) */
export type OktaProtocolSaml = {
	algorithms?: OktaSamlAlgorithms | null;
	credentials?: OktaSamlCredentials | null;
	endpoints?: OktaSamlEndpoints | null;
	relayState?: OktaSamlRelayState | null;
	settings?: OktaSamlSettings | null;
	/** SAML 2.0 protocol */
	type?: string | null;
};

export type OktaProviderType = string;

/** Specifies the behavior for just-in-time (JIT) provisioning of an IdP user as a new Okta user and their group memberships */
export type OktaProvisioning = {
	action?: OktaProvisioningAction | null;
	conditions?: OktaProvisioningConditions | null;
	groups?: OktaProvisioningGroups | null;
	/** Determines if the IdP should act as a source of truth for user profile attributes */
	profileMaster?: boolean | null;
};

/** Specifies the user provisioning action during authentication when an IdP user isn't linked to an existing Okta user. * To successfully provision a new Okta user, you must enable just-in-time (JIT) provisioning in your org security settings. * If the target username isn't unique or the resulting… */
export type OktaProvisioningAction = string;

/** Conditional behaviors for an IdP user during authentication */
export type OktaProvisioningConditions = {
	deprovisioned?: OktaProvisioningDeprovisionedCondition | null;
	suspended?: OktaProvisioningSuspendedCondition | null;
};

/** Defines the method of authentication */
export type OktaProvisioningConnectionAuthScheme = string;

export type OktaProvisioningConnectionResponse = {
	authScheme?: OktaProvisioningConnectionTokenAuthScheme | null;
	/** Base URL */
	baseUrl?: string | null;
	profile?: OktaProvisioningConnectionResponseProfile | null;
	status?: OktaProvisioningConnectionStatus | null;
	_links?: OktaLinksSelfLifecycleAndAuthorize | null;
};

export type OktaProvisioningConnectionResponseProfile = {
	authScheme?: OktaProvisioningConnectionAuthScheme | null;
	signing?: OktaOrg2OrgProvisioningOAuthSigningSettings | null;
};

/** Provisioning connection status */
export type OktaProvisioningConnectionStatus = string;

/** A token is used to authenticate with the app. This property is only returned for the `TOKEN` authentication scheme. */
export type OktaProvisioningConnectionTokenAuthScheme = string;

/** Specifies the action during authentication when an IdP user is linked to a previously deprovisioned Okta user */
export type OktaProvisioningDeprovisionedAction = string;

/** Behavior for a previously deprovisioned IdP user during authentication */
export type OktaProvisioningDeprovisionedCondition = {
	action?: OktaProvisioningDeprovisionedAction | null;
};

/** Provisioning settings for a user's group memberships */
export type OktaProvisioningGroups = {
	action?: OktaProvisioningGroupsAction | null;
	/** List of `OKTA_GROUP` group identifiers to add an IdP user as a member with the `ASSIGN` action */
	assignments?: Array<string> | null;
	/** Allowlist of `OKTA_GROUP` group identifiers for the `APPEND` or `SYNC` provisioning action */
	filter?: Array<string> | null;
	/** IdP user profile attribute name (case-insensitive) for an array value that contains group memberships */
	sourceAttributeName?: string | null;
};

/** Provisioning action for the IdP user's group memberships | Enum | Description | Existing OKTA_GROUP Memberships | Existing APP_GROUP Memberships | Existing BUILT_IN Memberships | | -------- |… */
export type OktaProvisioningGroupsAction = string;

/** Specifies the action during authentication when an IdP user is linked to a previously suspended Okta user */
export type OktaProvisioningSuspendedAction = string;

/** Behavior for a previously suspended IdP user during authentication */
export type OktaProvisioningSuspendedCondition = {
	action?: OktaProvisioningSuspendedAction | null;
};

/** The well-known URI content in JSON object format */
export type OktaPublicAppleAppSiteWellKnownURI = Record<string, OktaJsonValue>;

/** The well-known URI content in a JSON array of objects format */
export type OktaPublicAssetLinksWellKnownURI = Array<
	Record<string, OktaJsonValue>
>;

/** The well-known URI content in JSON object format */
export type OktaPublicWebauthnSiteWellKnownURI = Record<string, OktaJsonValue>;

/** Indicates whether you must use a hardware key store */
export type OktaPushMethodKeyProtection = string;

export type OktaPushProvider = {
	/** Unique key for the Push Provider */
	id?: string | null;
	/** Timestamp when the Push Provider was last modified */
	lastUpdatedDate?: string | null;
	/** Display name of the push provider */
	name?: string | null;
	providerType?: OktaProviderType | null;
	_links?: OktaLinksSelf | null;
};

export type OktaRateLimitAdminNotifications = {
	notificationsEnabled?: boolean | null;
};

export type OktaRateLimitWarningThresholdResponse = {
	/** The threshold value (percentage) of a rate limit that, when exceeded, triggers a warning notification. By default, this value is 90 for Workforce orgs and 60 for CIAM orgs. */
	warningThreshold?: number | null;
};

export type OktaRealm = {
	/** Timestamp when the realm was created */
	created?: string | null;
	/** Unique ID for the realm */
	id?: string | null;
	/** Indicates the default realm. Existing users will start out in the default realm and can be moved to other realms individually or through realm assignments. See [Realms Assignments API](/openapi/okta-management/management/tags/realmassignment/). */
	isDefault?: boolean | null;
	/** Timestamp when the realm was updated */
	lastUpdated?: string | null;
	profile?: OktaRealmProfile | null;
	_links?: OktaLinksSelf | null;
};

export type OktaRealmAssignment = {
	actions?: OktaActions | null;
	conditions?: OktaConditions | null;
	/** Timestamp when the realm assignment was created */
	created?: string | null;
	/** Array of allowed domains. No user in this realm can be created or updated unless they have a username and email from one of these domains. The following characters aren't allowed in the domain name: `!$%^&()=*+,:;<>'[]|/?\` */
	domains?: Array<string> | null;
	/** Unique ID of the realm assignment */
	id?: string | null;
	/** Indicates the default realm. Existing users will start out in the default realm and can be moved individually to other realms. */
	isDefault?: boolean | null;
	/** Timestamp of when the realm assignment was updated */
	lastUpdated?: string | null;
	/** Name of the realm */
	name?: string | null;
	/** The priority of the realm assignment. The lower the number, the higher the priority. This helps resolve conflicts between realm assignments. > **Note:** When you create realm assignments in bulk, realm assignment priorities must be unique. */
	priority?: number | null;
	status?: OktaLifecycleStatus | null;
	_links?: OktaLinksSelf | null;
};

export type OktaRealmAssignmentOperationResponse = OktaOperationResponse & {
	/** Definition of the realm assignment operation */
	assignmentOperation?: {
		/** Configuration defintion of the realm */
		configuration?: {
			/** Realm assignment action */
			actions?: {
				/** Action that assigns a user to a realm */
				assignUserToRealm?: {
					/** ID of the realm */
					realmId?: string | null;
				} | null;
			} | null;
			conditions?: OktaConditions | null;
			/** ID of the realm assignment operation */
			id?: string | null;
			/** Name of the realm assignment operation */
			name?: string | null;
		} | null;
	} | null;
	/** Number of users moved */
	numUserMoved?: number | null;
	/** ID of the realm */
	realmId?: string | null;
	/** Name of the realm */
	realmName?: string | null;
	_links?: OktaLinksSelf | null;
};

export type OktaRealmProfile = {
	/** Array of allowed domains. No user in this realm can be created or updated unless they have a username and email from one of these domains. The following characters aren't allowed in the domain name: `!$%^&()=*+,:;<>'[]|/?\` */
	domains?: Array<string> | null;
	/** Name of a realm */
	name?: string | null;
	/** Used to store partner users. This property must be set to `PARTNER` to access Okta's external partner portal. */
	realmType?: string | null;
};

/** Specifies a secret question and answer that's validated (case insensitive) when a user forgets their password or unlocks their account. The answer property is write-only. */
export type OktaRecoveryQuestionCredential = {
	/** The answer to the recovery question */
	answer?: string | null;
	/** The recovery question */
	question?: string | null;
};

/** Registration inline hook response */
export type OktaRegistrationInlineHookResponse = {
	commands?: Array<OktaJsonValue> | null;
};

/** Release channel for auto-update */
export type OktaReleaseChannel = string;

export type OktaRequiredEnum = string;

export type OktaResetPasswordToken = {
	resetPasswordUrl?: string | null;
};

/** Conditions for further restricting a resource. */
export type OktaResourceConditions = {
	/** Specific resources to exclude */
	Exclude?: {
		/** List of specific resources to exclude in ORN format */
		'okta:ORN'?: Array<string> | null;
	} | null;
};

/** A [JSON Web Key (JWK)](https://tools.ietf.org/html/rfc7517) is a JSON representation of a cryptographic key. Okta can use the active key to encrypt the access token minted by the authorization server. Okta supports only RSA keys with 'use: enc'. */
export type OktaResourceServerJsonWebKey = {
	/** The key exponent of a RSA key */
	e?: string | null;
	/** The unique identifier of the key */
	kid?: string | null;
	kty?: OktaJsonWebKeyType | null;
	/** The modulus of the RSA key */
	n?: string | null;
	status?: OktaJsonWebKeyStatus | null;
	use?: OktaJsonWebKeyUse | null;
};

/** A [JSON Web Key Set](https://tools.ietf.org/html/rfc7517#section-5) for encrypting JWTs minted by the custom authorization server */
export type OktaResourceServerJsonWebKeys = {
	keys?: Array<OktaResourceServerJsonWebKey> | null;
};

export type OktaResourceSet = {
	/** Timestamp when the role was created */
	created?: string | null;
	/** Description of the resource set */
	description?: string | null;
	/** Unique ID for the resource set object */
	id?: string | null;
	/** Unique label for the resource set */
	label?: string | null;
	/** Timestamp when the role was last updated */
	lastUpdated?: string | null;
	_links?:
		| (OktaLinksSelf & {
				resources?: OktaHrefObjectResourceSetResourcesLink | null;
				bindings?: OktaHrefObjectBindingsLink | null;
		  })
		| null;
};

export type OktaResourceSetBindingEditResponse = {
	_links?:
		| (OktaLinksSelf & {
				'resource-set'?: OktaHrefObjectResourceSetLink | null;
				bindings?: OktaHrefObjectBindingsLink | null;
		  })
		| null;
};

export type OktaResourceSetBindingMember = {
	/** Timestamp when the member was created */
	created?: string | null;
	/** Role resource set binding member ID */
	id?: string | null;
	/** Timestamp when the member was last updated */
	lastUpdated?: string | null;
	_links?: OktaLinksSelf | null;
};

export type OktaResourceSetBindingMembers = {
	/** The members of the role resource set binding. If there are more than 100 members for the binding, then the `_links.next` resource is returned with the next list of members. */
	members?: Array<OktaResourceSetBindingMember> | null;
	_links?:
		| (OktaLinksSelf & {
				next?: (OktaHrefObject & OktaJsonValue) | null;
				binding?: OktaHrefObjectBindingLink | null;
		  })
		| null;
};

export type OktaResourceSetBindingResponse = {
	/** `id` of the role resource set binding */
	id?: string | null;
	_links?:
		| (OktaLinksSelf & {
				'resource-set'?: OktaHrefObjectResourceSetLink | null;
				members?: OktaHrefObjectMembersLink | null;
		  })
		| null;
};

export type OktaResourceSetBindingRole = {
	/** `id` of the role */
	id?: string | null;
	_links?:
		| (OktaLinksSelf & {
				members?: OktaHrefObjectMembersLink | null;
		  })
		| null;
};

export type OktaResourceSetBindings = {
	/** Roles associated with the resource set binding. If there are more than 100 bindings for the specified resource set, then the `_links.next` resource is returned with the next list of bindings. */
	roles?: Array<OktaResourceSetBindingRole> | null;
	_links?:
		| (OktaLinksSelf & {
				next?: (OktaHrefObject & OktaJsonValue) | null;
				'resource-set'?: OktaHrefObjectResourceSetLink | null;
		  })
		| null;
};

export type OktaResourceSetResource = {
	conditions?: OktaResourceConditions | null;
	/** Timestamp when the resource set resource object was created */
	created?: string | null;
	/** Unique ID of the resource set resource object */
	id?: string | null;
	/** Timestamp when this object was last updated */
	lastUpdated?: string | null;
	/** The Okta Resource Name (ORN) of the resource */
	orn?: string | null;
	/** Related discoverable resources */
	_links?: {
		self?: (OktaHrefObject & OktaJsonValue) | null;
		resource?: (OktaHrefObject & OktaJsonValue) | null;
		groups?: (OktaHrefObject & OktaJsonValue) | null;
		users?: (OktaHrefObject & OktaJsonValue) | null;
	} | null;
};

export type OktaResourceSetResources = {
	resources?: Array<OktaResourceSetResource> | null;
	_links?:
		| (OktaLinksNext & {
				'resource-set'?: OktaHrefObject | null;
		  })
		| null;
};

export type OktaResourceSets = {
	'resource-sets'?: Array<OktaResourceSet> | null;
	_links?: OktaLinksNext | null;
};

/** Link objects */
export type OktaResponseLinks = {
	_links?: OktaLinksSelf | null;
};

export type OktaRevokeRefreshTokenHrefObject = {
	/** Link URI */
	href?: string | null;
};

/** <x-lifecycle class="oie"></x-lifecycle> An object that references detected risk events. This object can have an `include` parameter or an `exclude` parameter, but not both. */
export type OktaRiskDetectionTypesPolicyRuleCondition = {
	/** An array of detected risk events to exclude in the entity policy rule */
	exclude?: Array<OktaDetectedRiskEvents> | null;
	/** An array of detected risk events to include in the entity policy rule */
	include?: Array<OktaDetectedRiskEvents> | null;
};

/** Specifies a particular level of risk to match on */
export type OktaRiskScorePolicyRuleCondition = {
	/** The level to match */
	level?: string | null;
};

export type OktaRoleAssignedUser = {
	/** The ID of the user */
	id?: string | null;
	/** ORN representing the assignee */
	orn?: string | null;
	_links?: OktaLinksSelfAndRoles | null;
};

export type OktaRoleAssignedUsers = {
	value?: Array<OktaRoleAssignedUser> | null;
	_links?: OktaLinksNextForRoleAssignments | null;
};

/** Role assignment type */
export type OktaRoleAssignmentType = string;

/** List of all user role governance sources */
export type OktaRoleGovernance = {
	grants?: Array<OktaRoleGovernanceSource> | null;
	_links?: OktaLinksGovernanceSources | null;
};

/** The resource of a grant */
export type OktaRoleGovernanceResource = {
	/** The resource name */
	label?: string | null;
	/** The resources id */
	resource?: string | null;
};

/** The resources of a grant */
export type OktaRoleGovernanceResources = {
	resources?: Array<OktaRoleGovernanceResource> | null;
	_links?: (OktaLinksSelf & OktaLinksNext) | null;
};

/** User role governance source */
export type OktaRoleGovernanceSource = {
	/** `id` of the entitlement bundle */
	bundleId?: string | null;
	/** The expiration date of the entitlement bundle */
	expirationDate?: string | null;
	/** `id` of the grant */
	grantId?: string | null;
	type?: OktaGovernanceSourceType | null;
	_links?: (OktaLinksGovernanceResources & OktaLinksSelf) | null;
};

export type OktaRoleTarget = {
	/** The assignment type of how the user receives this target */
	assignmentType?: string | null;
	/** The expiry time stamp of the associated target. It's only included in the response if the associated target will expire. */
	expiration?: string | null;
	/** The [Okta Resource Name (ORN)](https://support.okta.com/help/s/article/understanding-okta-resource-name-orn) of the app target or group target */
	orn?: string | null;
	_links?: OktaLinksSelf | null;
};

/** | Role type | Description | |------------------------------|-------------------------------------------------------------| | ACCESS_CERTIFICATIONS_ADMIN | Access Certifications Administrator IAM-based standard role | | ACCESS_REQUESTS_ADMIN | Access Requests Administrator IAM-based standard role… */
export type OktaRoleType = string;

export type OktaSAMLHookResponse = {
	/** The `commands` object is where you tell Okta to add additional claims to the assertion or to modify the existing assertion statements. `commands` is an array, allowing you to send multiple commands. In each array element, include a `type` property and a `value` property. The `type` property is… */
	commands?: Array<{
		/** One of the supported commands `com.okta.assertion.patch` */
		type?: string | null;
		value?: Array<{
			/** The name of one of the supported ops: `add`: Add a new claim to the assertion `replace`: Modify any element of the assertion > **Note:** If a response to the SAML assertion inline hook request isn't received from your external service within three seconds, a timeout occurs. In this scenario, the… */
			op?: string | null;
			/** Location, within the assertion, to apply the operation */
			path?: string | null;
			/** The value of the claim that you add or replace, and can also include other attributes. If adding to a claim, add another `value` attribute residing within an array called `attributeValues`. See the following examples: #### Simple value (integer or string) `"value": 300` or `"value":… */
			value?: (string | number | Record<string, OktaJsonValue>) | null;
		}> | null;
	}> | null;
	/** An object to return an error. Returning an error causes Okta to record a failure event in the Okta System Log. The string supplied in the `errorSummary` property is recorded in the System Log event. > **Note:** If the error object doesn't include the defined `errorSummary` property, the… */
	error?: {
		/** A human-readable summary of the error */
		errorSummary?: string | null;
	} | null;
};

/** Represents the current value of the Safe Browsing protection level */
export type OktaSafeBrowsingProtectionLevel = string;

export type OktaSaml11Application = OktaApplication & {
	credentials?: OktaApplicationCredentials | null;
	/** The key name for the SAML 1.1 app definition. You can't create a custom SAML 1.1 app integration instance. Only existing OIN SAML 1.1 app integrations are supported. */
	name?: string | null;
	settings?: OktaSaml11ApplicationSettings | null;
};

export type OktaSaml11ApplicationSettings = OktaApplicationSettings & {
	app?: Record<string, OktaJsonValue> | null;
	signOn?: OktaSaml11ApplicationSettingsSignOn | null;
};

/** SAML 1.1 sign-on mode attributes */
export type OktaSaml11ApplicationSettingsSignOn = {
	/** The intended audience of the SAML assertion. This is usually the Entity ID of your application. */
	audienceOverride?: string | null;
	/** The URL of the resource to direct users after they successfully sign in to the SP using SAML. See the SP documentation to check if you need to specify a RelayState. In most instances, you can leave this field blank. */
	defaultRelayState?: string | null;
	/** The location where the application can present the SAML assertion. This is usually the Single Sign-On (SSO) URL. */
	recipientOverride?: string | null;
	/** Assertion Consumer Services (ACS) URL value for the Service Provider (SP). This URL is always used for Identity Provider (IdP) initiated sign-on requests. */
	ssoAcsUrlOverride?: string | null;
};

/** Okta's `SPSSODescriptor` endpoint where the IdP sends a `<SAMLResponse>` message */
export type OktaSamlAcsEndpoint = {
	binding?: OktaProtocolEndpointBinding | null;
	type?: OktaSamlEndpointType | null;
};

/** Settings for signing and verifying SAML messages */
export type OktaSamlAlgorithms = {
	request?: OktaSamlRequestAlgorithm | null;
	response?: OktaSamlResponseAlgorithm | null;
};

export type OktaSamlApplication = OktaApplication & {
	credentials?: OktaApplicationCredentials | null;
	/** A unique key is generated for the custom app instance when you use SAML_2_0 `signOnMode`. */
	name?: string | null;
	settings?: OktaSamlApplicationSettings | null;
};

export type OktaSamlApplicationSettings = OktaApplicationSettings & {
	signOn?: OktaSamlApplicationSettingsSignOn | null;
};

/** SAML 2.0 sign-on attributes. > **Note:** Set either `destinationOverride` or `ssoAcsUrl` to configure any other SAML 2.0 attributes in this section. */
export type OktaSamlApplicationSettingsSignOn = {
	/** An array of ACS endpoints. You can configure a maximum of 100 endpoints. */
	acsEndpoints?: Array<OktaAcsEndpoint> | null;
	/** Determines whether the app allows you to configure multiple ACS URIs */
	allowMultipleAcsEndpoints?: boolean | null;
	assertionEncryption?: OktaSamlAssertionEncryption | null;
	/** Determines whether the SAML assertion is digitally signed */
	assertionSigned?: boolean | null;
	/** A list of custom attribute statements for the app's SAML assertion. See [SAML 2.0 Technical Overview](https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0-cd-02.html). There are two types of attribute statements: | Type | Description | | ---- | ----------- | | EXPRESSION… */
	attributeStatements?: Array<OktaSamlAttributeStatement> | null;
	/** The entity ID of the SP. Use the entity ID value exactly as provided by the SP. */
	audience?: string | null;
	/** Audience override for CASB configuration. See [CASB config guide](https://help.okta.com/en-us/Content/Topics/Apps/CASB-config-guide.htm). */
	audienceOverride?: string | null;
	/** Identifies the SAML authentication context class for the assertion's authentication statement */
	authnContextClassRef?: string | null;
	/** The list of dynamic attribute statements for the SAML assertion inherited from app metadata (apps from the OIN) during app creation. There are two types of attribute statements: `EXPRESSION` and `GROUP`. */
	configuredAttributeStatements?: Array<OktaSamlAttributeStatement> | null;
	/** Identifies a specific application resource in an IdP-initiated SSO scenario */
	defaultRelayState?: string | null;
	/** Identifies the location inside the SAML assertion where the SAML response should be sent */
	destination?: string | null;
	/** Destination override for CASB configuration. See [CASB config guide](https://help.okta.com/en-us/Content/Topics/Apps/CASB-config-guide.htm). */
	destinationOverride?: string | null;
	/** Determines the digest algorithm used to digitally sign the SAML assertion and response */
	digestAlgorithm?: string | null;
	/** Set to `true` to prompt users for their credentials when a SAML request has the `ForceAuthn` attribute set to `true` */
	honorForceAuthn?: boolean | null;
	/** SAML Issuer ID */
	idpIssuer?: string | null;
	/** Associates the app with SAML inline hooks. See [the SAML assertion inline hook reference](https://developer.okta.com/docs/reference/saml-hook/). */
	inlineHooks?: Array<OktaSignOnInlineHook> | null;
	participateSlo?: OktaSloParticipate | null;
	/** The location where the app may present the SAML assertion */
	recipient?: string | null;
	/** Recipient override for CASB configuration. See [CASB config guide](https://help.okta.com/en-us/Content/Topics/Apps/CASB-config-guide.htm). */
	recipientOverride?: string | null;
	/** Determines whether the SAML request is expected to be compressed */
	requestCompressed?: boolean | null;
	/** Determines whether the SAML authentication response message is digitally signed by the IdP > **Note:** Either (or both) `responseSigned` or `assertionSigned` must be `TRUE`. */
	responseSigned?: boolean | null;
	/** Determines the SAML app session lifetimes with Okta */
	samlAssertionLifetimeSeconds?: number | null;
	/** Determines the signing algorithm used to digitally sign the SAML assertion and response */
	signatureAlgorithm?: string | null;
	slo?: OktaSingleLogout | null;
	spCertificate?: OktaSamlSpCertificate | null;
	/** The issuer ID for the Service Provider. This property appears when SLO is enabled. */
	spIssuer?: string | null;
	/** Single Sign-On Assertion Consumer Service (ACS) URL */
	ssoAcsUrl?: string | null;
	/** Assertion Consumer Service (ACS) URL override for CASB configuration. See [CASB config guide](https://help.okta.com/en-us/Content/Topics/Apps/CASB-config-guide.htm). */
	ssoAcsUrlOverride?: string | null;
	/** Identifies the SAML processing rules. Supported values: */
	subjectNameIdFormat?: string | null;
	/** Template for app user's username when a user is assigned to the app */
	subjectNameIdTemplate?: string | null;
};

/** Determines if the app supports encrypted assertions */
export type OktaSamlAssertionEncryption = {
	/** Indicates whether Okta encrypts the assertions that it sends to the Service Provider */
	enabled?: boolean | null;
	/** The encryption algorithm used to encrypt the SAML assertion */
	encryptionAlgorithm?: string | null;
	/** The key transport algorithm used to encrypt the SAML assertion */
	keyTransportAlgorithm?: string | null;
	/** A list that contains exactly one x509 encoded certificate which Okta uses to encrypt the SAML assertion with */
	x5c?: Array<string> | null;
};

export type OktaSamlAttributeStatement =
	| OktaSamlAttributeStatementExpression
	| OktaSamlAttributeStatementGroup;

/** Generic `EXPRESSION` attribute statements */
export type OktaSamlAttributeStatementExpression = {
	/** The name of the attribute in your app. The attribute name must be unique across all user and group attribute statements. */
	name?: string | null;
	/** The name format of the attribute. Supported values: */
	namespace?: string | null;
	/** The type of attribute statements object */
	type?: string | null;
	/** The attribute values (supports [Okta Expression Language](https://developer.okta.com/docs/reference/okta-expression-language/)) */
	values?: Array<string> | null;
};

/** `GROUP` attribute statements */
export type OktaSamlAttributeStatementGroup = {
	/** The operation to filter groups based on `filterValue` */
	filterType?: string | null;
	/** Filter the groups based on a specific value. */
	filterValue?: string | null;
	/** The name of the group attribute in your app. The attribute name must be unique across all user and group attribute statements. */
	name?: string | null;
	/** The name format of the group attribute. Supported values: */
	namespace?: string | null;
	/** The type of attribute statements object */
	type?: string | null;
};

/** Federation Trust Credentials for verifying assertions from the IdP and signing requests to the IdP */
export type OktaSamlCredentials = {
	signing?: OktaSamlSigningCredentials | null;
	trust?: OktaSamlTrustCredentials | null;
};

/** Determines whether to publish an instance-specific (trust) or organization (shared) ACS endpoint in the SAML metadata */
export type OktaSamlEndpointType = string;

/** SAML 2.0 HTTP binding settings for IdP and SP (Okta) */
export type OktaSamlEndpoints = {
	acs?: OktaSamlAcsEndpoint | null;
	slo?: OktaSamlSloEndpoint | null;
	sso?: OktaSamlSsoEndpoint | null;
};

/** SAML 2.0 Name Identifier formats */
export type OktaSamlNameIdFormat = string;

/** Relay state settings for IdP */
export type OktaSamlRelayState = {
	format?: OktaSamlRelayStateFormat | null;
};

/** The format used to generate the `relayState` in the SAML request. The `FROM_URL` format is used if this value is null. */
export type OktaSamlRelayStateFormat = string;

/** Algorithm settings used to secure an `<AuthnRequest>` message */
export type OktaSamlRequestAlgorithm = {
	digest?: OktaSamlRequestDigestAlgorithm | null;
	signature?: OktaSamlRequestSignatureAlgorithm | null;
};

/** XML Digest Algorithm setting for cryptographically hashing `<AuthnRequest>` messages sent to the IdP > **Note:** This property is ignored when you disable request signatures (`scope` set as `NONE`). */
export type OktaSamlRequestDigestAlgorithm = string;

/** XML digital Signature Algorithm settings for signing `<AuthnRequest>` messages sent to the IdP > **Note:** The `algorithm` property is ignored when you disable request signatures (`scope` set as `NONE`). */
export type OktaSamlRequestSignatureAlgorithm = {
	algorithm?: OktaSamlSigningAlgorithm | null;
	scope?: OktaProtocolAlgorithmRequestScope | null;
};

/** Algorithm settings for verifying `<SAMLResponse>` messages and `<Assertion>` elements from the IdP */
export type OktaSamlResponseAlgorithm = {
	signature?: OktaSamlResponseSignatureAlgorithm | null;
};

/** XML digital Signature Algorithm settings for verifying `<SAMLResponse>` messages and `<Assertion>` elements from the IdP */
export type OktaSamlResponseSignatureAlgorithm = {
	algorithm?: OktaSamlSigningAlgorithm | null;
	scope?: OktaProtocolAlgorithmResponseScope | null;
};

/** Advanced settings for the SAML 2.0 protocol */
export type OktaSamlSettings = {
	/** Determines if the IdP should persist account linking when the incoming assertion NameID format is `urn:oasis:names:tc:SAML:2.0:nameid-format:persistent` */
	honorPersistentNameId?: boolean | null;
	nameFormat?: OktaSamlNameIdFormat | null;
	/** Set to `true` to have Okta send a logout request to the upstream IdP when a user signs out of Okta or a downstream app. */
	participateSlo?: boolean | null;
	/** Determines if the IdP should send the application context as `<OktaAppInstanceId>` and `<OktaAppName>` in the `<saml2p:Extensions>` element of the `<AuthnRequest>` message */
	sendApplicationContext?: boolean | null;
};

export type OktaSamlSigningAlgorithm = string;

/** Key used for signing requests to the IdP */
export type OktaSamlSigningCredentials = {
	kid?: OktaProtocolCredentialsKeyId | null;
};

/** IdP's `SingleLogoutService` endpoint where Okta sends a `<LogoutRequest>` message */
export type OktaSamlSloEndpoint = {
	binding?: OktaProtocolEndpointBinding | null;
	/** URL of the binding-specific IdP endpoint where Okta sends a `<LogoutRequest>` */
	url?: string | null;
};

/** The certificate that Okta uses to validate Single Logout (SLO) requests and responses */
export type OktaSamlSpCertificate = {
	/** A list that contains exactly one x509 encoded certificate */
	x5c?: Array<string> | null;
};

/** IdP's `SingleSignOnService` endpoint where Okta sends an `<AuthnRequest>` message */
export type OktaSamlSsoEndpoint = {
	binding?: OktaProtocolEndpointBinding | null;
	/** URI reference that indicates the address to which the `<AuthnRequest>` message is sent. The `destination` property is required if request signatures are specified. See [SAML 2.0 Request Algorithm… */
	destination?: string | null;
	/** URL of the binding-specific endpoint to send an `<AuthnRequest>` message to the IdP. The value of `url` defaults to the same value as the `sso` endpoint if omitted during creation of a new IdP instance. The `url` should be the same value as the `Location` attribute for a published binding in the… */
	url?: string | null;
};

/** Federation Trust Credentials for verifying assertions from the IdP */
export type OktaSamlTrustCredentials = {
	/** Additional IdP key credential reference to the Okta X.509 signature certificate */
	additionalKids?: Array<OktaProtocolCredentialsKeyId> | null;
	/** URI that identifies the target Okta IdP instance (SP) for an `<Assertion>` */
	audience?: string | null;
	/** URI that identifies the issuer (IdP) of a `<SAMLResponse>` message `<Assertion>` element */
	issuer?: string | null;
	kid?: OktaProtocolCredentialsKeyId | null;
};

export type OktaSchemeApplicationCredentials = OktaApplicationCredentials & {
	password?: OktaPasswordCredential | null;
	/** Allow users to securely see their password */
	revealPassword?: boolean | null;
	scheme?: OktaApplicationCredentialsScheme | null;
	signing?: OktaApplicationCredentialsSigning | null;
	/** Shared username for the app */
	userName?: string | null;
};

export type OktaScopeResourceHrefObject = {
	/** Link URI */
	href?: string | null;
	/** Link name */
	title?: string | null;
};

/** Indicates whether a device has a screen lock set, and the type or complexity of the screen lock **Note:** This option requires a `screenLockType.include` value. */
export type OktaScreenLockComplexity = string;

export type OktaScreenLockType = string;

export type OktaSecurePasswordStoreApplication = OktaApplication & {
	credentials?: OktaSchemeApplicationCredentials | null;
	/** `template_sps` is the key name for a SWA app instance that uses HTTP POST and doesn't require a browser plugin */
	name?: string | null;
	settings?: OktaSecurePasswordStoreApplicationSettings | null;
};

export type OktaSecurePasswordStoreApplicationSettings =
	OktaApplicationSettings & {
		app?: OktaSecurePasswordStoreApplicationSettingsApplication | null;
	};

export type OktaSecurePasswordStoreApplicationSettingsApplication = {
	/** Name of the optional parameter in the sign-in form */
	optionalField1?: string | null;
	/** Name of the optional value in the sign-in form */
	optionalField1Value?: string | null;
	/** Name of the optional parameter in the sign-in form */
	optionalField2?: string | null;
	/** Name of the optional value in the sign-in form */
	optionalField2Value?: string | null;
	/** Name of the optional parameter in the sign-in form */
	optionalField3?: string | null;
	/** Name of the optional value in the sign-in form */
	optionalField3Value?: string | null;
	/** CSS selector for the **Password** field in the sign-in form */
	passwordField?: string | null;
	/** The URL of the sign-in page for this app */
	url?: string | null;
	/** CSS selector for the **Username** field in the sign-in form */
	usernameField?: string | null;
};

/** The security events provider response */
export type OktaSecurityEventsProviderResponse = {
	/** The unique identifier of this instance */
	id?: string | null;
	/** The name of the security events provider instance */
	name?: string | null;
	/** Information about the security events provider for signal ingestion */
	settings?: OktaSecurityEventsProviderSettingsResponse | null;
	/** Indicates whether the security events provider is active or not */
	status?: string | null;
	/** The app type of the security events provider */
	type?: string | null;
	_links?: OktaLinksSelfAndLifecycle | null;
};

/** Security events provider settings */
export type OktaSecurityEventsProviderSettingsResponse = {
	/** Issuer URL */
	issuer?: string | null;
	/** The public URL where the JWKS public key is uploaded */
	jwks_url?: string | null;
	/** The well-known URL of the security events provider (the SSF transmitter) */
	well_known_url?: string | null;
};

/** Determines whether the generated password is the user's Okta password or a randomly generated password */
export type OktaSeedEnum = string;

/** Okta Support access approval status for self-assigned cases */
export type OktaSelfAssignedStatus = string;

/** Enables or disables users to reset their own password and defines the authenticators and constraints needed to complete the reset */
export type OktaSelfServicePasswordResetAction = {
	access?: OktaPolicyAccess | null;
	requirement?: OktaSsprRequirement | null;
	settings?: OktaSsprSettings | null;
	/** <x-lifecycle class="oie"></x-lifecycle> The type of rule action */
	type?: string | null;
};

/** Describes the current status of a service account */
export type OktaServiceAccountStatus = string;

/** Describes the detailed status of a service account */
export type OktaServiceAccountStatusDetail = string;

export type OktaSession = {
	/** Authentication method reference */
	amr?: Array<OktaSessionAuthenticationMethod> | null;
	createdAt?: string | null;
	/** A timestamp when the session expires */
	expiresAt?: string | null;
	/** A unique key for the session */
	id?: string | null;
	idp?: OktaSessionIdentityProvider | null;
	/** A timestamp when the user last performed multifactor authentication */
	lastFactorVerification?: string | null;
	/** A timestamp when the user last performed the primary or step-up authentication with a password */
	lastPasswordVerification?: string | null;
	/** A unique identifier for the user (username) */
	login?: string | null;
	/** Current session status */
	status?: OktaSessionStatus | null;
	/** A unique key for the user */
	userId?: string | null;
	_links?: OktaLinksSelf | null;
};

export type OktaSessionAuthenticationMethod = string;

export type OktaSessionIdentityProvider = {
	/** Identity Provider ID. If the `type` is `OKTA`, then the `id` is the org ID. */
	id?: string | null;
	type?: OktaSessionIdentityProviderType | null;
};

export type OktaSessionIdentityProviderType = string;

export type OktaSessionStatus = string;

export type OktaSessionViolationDetectionPolicy = OktaPolicy & {
	/** Policy conditions aren't supported for this policy type */
	conditions?: string | null;
};

/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Used to control evaluation of the session sign-on policies */
export type OktaSessionViolationDetectionPolicyEvaluation = {
	/** When true, the sign-on policies of the session are evaluated */
	enabled?: boolean | null;
};

export type OktaSessionViolationDetectionPolicyRule = OktaPolicyRule & {
	/** The action to take when the rule conditions are satisfied */
	actions?: {
		/** Used to define the actions taken as a result of evaluating session violation detection policy */
		sessionViolationDetection?: {
			policyEvaluation?: OktaSessionViolationDetectionPolicyEvaluation | null;
		} | null;
	} | null;
	/** Specifies policy evaluation conditions required to apply the rule. All policy conditions and conditions for at least one rule must be met to apply the settings specified in the policy and the associated rule. */
	conditions?: {
		network?: OktaPolicyNetworkCondition | null;
		riskScore?: OktaSessionViolationDetectionRiskScoreCondition | null;
	} | null;
};

/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>Specifies the minimum risk score level required to trigger the rule */
export type OktaSessionViolationDetectionRiskScoreCondition = {
	/** The minimum risk level to match. */
	minRiskLevel?: string | null;
};

/** Controls whether to show the Sign in with Okta Verify button on the Sign-In Widget */
export type OktaShowSignInWithOV = string;

export type OktaSignInPage = OktaCustomizablePage & {
	contentSecurityPolicySetting?: OktaContentSecurityPolicySetting | null;
	widgetConfiguration?: OktaWidgetConfiguration | null;
	widgetCustomizations?: {
		/** The label for the sign in widget */
		signInLabel?: string | null;
		/** The label for the username field */
		usernameLabel?: string | null;
		/** The label for the username information tip */
		usernameInfoTip?: string | null;
		/** The label for the password field */
		passwordLabel?: string | null;
		/** The label for the password information tip */
		passwordInfoTip?: string | null;
		/** Allows users to see their passwords as they type */
		showPasswordVisibilityToggle?: boolean | null;
		/** Allows the user's identifier to appear on authentication and enrollment pages */
		showUserIdentifier?: boolean | null;
		/** The label for the forgot password page */
		forgotPasswordLabel?: string | null;
		/** The forgot password URL */
		forgotPasswordUrl?: string | null;
		/** The label for the unlock account link */
		unlockAccountLabel?: string | null;
		/** The unlock account URL */
		unlockAccountUrl?: string | null;
		/** The label for the help link */
		helpLabel?: string | null;
		/** The help link URL */
		helpUrl?: string | null;
		/** The label for the first custom link */
		customLink1Label?: string | null;
		/** The URL for the first custom link */
		customLink1Url?: string | null;
		/** The label for the second custom link */
		customLink2Label?: string | null;
		/** The URL for the second custom link */
		customLink2Url?: string | null;
		/** The label for the authenticator page custom link */
		authenticatorPageCustomLinkLabel?: string | null;
		/** The URL for the authenticator page custom link */
		authenticatorPageCustomLinkUrl?: string | null;
		/** The label for the username field in the classic recovery flow */
		classicRecoveryFlowEmailOrUsernameLabel?: string | null;
		widgetGeneration?: OktaWidgetGeneration | null;
		postAuthKeepMeSignedInPrompt?: OktaPostAuthKeepMeSignedInPrompt | null;
		/** The title of the footer link on the sign-in page. Only applicable for Classic Engine orgs. */
		classicFooterHelpTitle?: string | null;
		gracePeriodRequiredSoon?: OktaGracePeriodRequiredSoon | null;
	} | null;
	widgetVersion?: OktaVersion | null;
};

/** Variant for the Okta sign-in page. You can publish a theme for sign-in page with different combinations of assets. Variants are preset combinations of those assets. > **Note:** For a non-`OKTA_DEFAULT` variant, `primaryColorHex` is used for button background color and `primaryColorContrastHex`… */
export type OktaSignInPageTouchPointVariant = string;

export type OktaSignOnInlineHook = {
	id?: string | null;
};

export type OktaSimulatePolicyEvaluations = {
	/** A list of evaluated but not matched policies and rules */
	evaluated?: {
		policies?: OktaSimulateResultPolicies | null;
	} | null;
	/** The policy type of the simulate operation */
	policyType?: Array<OktaPolicyTypeSimulation> | null;
	result?: OktaSimulatePolicyResult | null;
	status?: OktaSimulateResultStatus | null;
	/** A list of undefined but not matched policies and rules */
	undefined?: {
		policies?: OktaSimulateResultPolicies | null;
	} | null;
};

/** The response body returned for a simulate policy operation. An array of `evaluations`. */
export type OktaSimulatePolicyResponse = Array<OktaSimulatePolicyEvaluations>;

/** The result of the policy evaluation */
export type OktaSimulatePolicyResult = {
	policies?: OktaSimulateResultPolicies | null;
};

export type OktaSimulateResultConditions = {
	status?: OktaSimulateResultStatus | null;
	/** The type of condition */
	type?: string | null;
};

export type OktaSimulateResultPolicies = Array<OktaSimulateResultPoliciesItems>;

export type OktaSimulateResultPoliciesItems = {
	/** List of all conditions involved for this policy evaluation */
	conditions?: Array<OktaSimulateResultConditions> | null;
	/** ID of the specified policy type */
	id?: string | null;
	/** Policy name */
	name?: string | null;
	rules?: Array<OktaSimulateResultRules> | null;
	status?: OktaSimulateResultStatus | null;
};

export type OktaSimulateResultRules = {
	/** List of all conditions involved for this rule evaluation */
	conditions?: Array<OktaSimulateResultConditions> | null;
	/** The unique ID number of the policy rule */
	id?: string | null;
	/** The name of the policy rule */
	name?: string | null;
	status?: OktaSimulateResultStatus | null;
};

/** The result of this entity evaluation */
export type OktaSimulateResultStatus = string;

/** Determines if the app supports Single Logout (SLO) */
export type OktaSingleLogout = {
	/** Whether the application supports SLO */
	enabled?: boolean | null;
	/** The issuer of the Service Provider that generates the SLO request */
	issuer?: string | null;
	/** The location where the logout response is sent */
	logoutUrl?: string | null;
};

/** Determines if the app participates in Single Logout (SLO) */
export type OktaSloParticipate = {
	/** Request binding type */
	bindingType?: string | null;
	/** Indicates whether the app is allowed to participate in front-channel SLO */
	enabled?: boolean | null;
	/** URL where Okta sends the logout request */
	logoutRequestUrl?: string | null;
	/** Determines whether Okta sends the `SessionIndex` elements in the logout request */
	sessionIndexRequired?: boolean | null;
};

export type OktaSmsTemplate = {
	created?: string | null;
	id?: string | null;
	lastUpdated?: string | null;
	/** Human-readable name of the Template */
	name?: string | null;
	/** Text of the Template, including any [macros](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Template/) */
	template?: string | null;
	translations?: OktaSmsTemplateTranslations | null;
	type?: OktaSmsTemplateType | null;
};

/** - Template translations are optionally provided when you want to localize the SMS messages. Translations are provided as an object that contains `key:value` pairs: the language and the translated Template text. The key portion is a two-letter country code that conforms to [ISO… */
export type OktaSmsTemplateTranslations = Record<string, OktaJsonValue>;

/** Type of the Template */
export type OktaSmsTemplateType = string;

/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle> <x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>The authentication type that's used by your SMTP server */
export type OktaSmtpAuthType = string;

/** The social authentication token object provides the tokens and associated metadata provided by social providers during social authentication. */
export type OktaSocialAuthToken = {
	expiresAt?: OktaExpiresAt | null;
	/** Unique identifier for the token */
	id?: string | null;
	/** The scopes that the token is good for */
	scopes?: Array<string> | null;
	/** The raw token */
	token?: string | null;
	/** The token authentication scheme as defined by the social provider */
	tokenAuthScheme?: string | null;
	/** The type of token defined by the [OAuth Token Exchange Spec](https://tools.ietf.org/html/draft-ietf-oauth-token-exchange-07#section-3) */
	tokenType?: string | null;
};

export type OktaSourceLinks = OktaLinksSelf & {
	schema?: (OktaHrefObject & OktaJsonValue) | null;
};

/** Edition of the Splunk Cloud instance */
export type OktaSplunkEdition = string;

/** The domain name for your Splunk Cloud instance. Don't include `http` or `https` in the string. For example: `acme.splunkcloud.com` */
export type OktaSplunkHost = string;

/** The HEC token for your Splunk Cloud HTTP Event Collector. The token value is set at object creation, but isn't returned. */
export type OktaSplunkToken = string;

/** Defines the authenticators permitted for the initial authentication step of password recovery */
export type OktaSsprPrimaryRequirement = {
	/** Constraints on the values specified in the `methods` array. Specifying a constraint limits methods to specific authenticator(s). Currently, Google OTP is the only accepted constraint. */
	methodConstraints?: Array<OktaAuthenticatorMethodConstraint> | null;
	/** Authenticator methods allowed for the initial authentication step of password recovery. Method `otp` requires a constraint limiting it to a Google authenticator. */
	methods?: Array<string> | null;
};

/** <x-lifecycle class="oie"></x-lifecycle> Describes the initial and secondary authenticator requirements a user needs to reset their password */
export type OktaSsprRequirement = {
	/** Determines which authentication requirements a user needs to perform self-service operations. `AUTH_POLICY` defers conditions and authentication requirements to the [Okta account management policy](https://developer.okta.com/docs/guides/okta-account-management-policy/main/). `LEGACY` refers to… */
	accessControl?: string | null;
	primary?: OktaSsprPrimaryRequirement | null;
	stepUp?: OktaSsprStepUpRequirement | null;
};

/** <x-lifecycle class="oie"></x-lifecycle> Describes other behavioral settings that apply to the self-service password reset (SSPR) process */
export type OktaSsprSettings = {
	/** <x-lifecycle class="oie"></x-lifecycle> Controls whether a user can receive a password recovery email at their profile email address even if they haven't enrolled email as an authenticator. * `true`: Email appears as a recovery option during password reset and account unlock for users without an… */
	allowRecoveryEmailWithoutEnrollment?: boolean | null;
};

/** Defines the secondary authenticators needed for password reset if `required` is true. The following are three valid configurations: * `required`=false * `required`=true with no methods to use any SSO authenticator * `required`=true with `security_question` as the method */
export type OktaSsprStepUpRequirement = {
	/** Authenticator methods required for secondary authentication step of password recovery. Specify this value only when `required` is true and `security_question` is permitted for the secondary authentication. */
	methods?: Array<string> | null;
	required?: boolean | null;
};

export type OktaStandardRole = {
	assignmentType?: OktaRoleAssignmentType | null;
	/** Timestamp when the object was created */
	created?: string | null;
	/** Role assignment ID */
	id?: string | null;
	/** Label for the role assignment */
	label?: string | null;
	/** Timestamp when the object was last updated */
	lastUpdated?: string | null;
	status?: (OktaLifecycleStatus & OktaJsonValue) | null;
	type?: OktaRoleType | null;
	/** Optional embedded resources for the role assignment */
	_embedded?: {
		/** Targets configured for the role assignment */
		targets?: {
			/** Group targets */
			groups?: Array<OktaGroup> | null;
			/** App targets */
			catalog?: {
				apps?: Array<OktaCatalogApplication> | null;
			} | null;
		} | null;
	} | null;
	_links?: OktaLinksAssignee | null;
};

export type OktaStreamConfiguration = {
	/** The audience used in the SET. This value is set as `aud` in the claim. A read-only parameter that is set by the transmitter. If this parameter is included in the request, the value must match the expected value from the transmitter. */
	aud?: (string | Array<string>) | null;
	delivery?: OktaStreamConfigurationDelivery | null;
	/** The events (mapped by the array of event type URIs) that the transmitter actually delivers to the SSF stream. A read-only parameter that is set by the transmitter. If this parameter is included in the request, the value must match the expected value from the transmitter. */
	events_delivered?: Array<string> | null;
	/** The events (mapped by the array of event type URIs) that the receiver wants to receive */
	events_requested?: Array<string> | null;
	/** An array of event type URIs that the transmitter supports. A read-only parameter that is set by the transmitter. If this parameter is included in the request, the value must match the expected value from the transmitter. */
	events_supported?: Array<string> | null;
	/** The subject identifier format expected for any SET transmitted. */
	format?: string | null;
	/** The issuer used in security event tokens (SETs). This value is set as `iss` in the claim. A read-only parameter that is set by the transmitter. If this parameter is included in the request, the value must match the expected value from the transmitter. */
	iss?: string | null;
	/** The minimum amount of time, in seconds, between two verification requests. A read-only parameter that is set by the transmitter. If this parameter is included in the request, the value must match the expected value from the transmitter. */
	min_verification_interval?: number | null;
	/** The ID of the SSF stream configuration */
	stream_id?: string | null;
};

/** Contains information about the intended SET delivery method by the receiver */
export type OktaStreamConfigurationDelivery = {
	/** The HTTP authorization header that's included for each HTTP POST request */
	authorization_header?: string | null;
	/** The target endpoint URL where the transmitter delivers the SET using HTTP POST requests */
	endpoint_url?: string | null;
	/** The delivery method that the transmitter uses for delivering a SET */
	method?: string | null;
};

/** Status corresponding to the `stream_id` of the SSF stream */
export type OktaStreamStatus = {
	/** The status of the SSF stream configuration */
	status?: string | null;
	/** The ID of the SSF stream configuration. This corresponds to the value in the query parameter of the request. */
	stream_id?: string | null;
};

export type OktaSubscription = {
	/** An array of sources send notifications to users. > **Note**: Currently, Okta only allows `email` channels. */
	channels?: Array<string> | null;
	notificationType?: OktaNotificationType | null;
	status?: OktaSubscriptionStatus | null;
	/** Discoverable resources related to the subscription */
	_links?: {
		self?: OktaHrefObject | null;
	} | null;
};

/** The status of the subscription */
export type OktaSubscriptionStatus = string;

/** The supported methods of an authenticator */
export type OktaSupportedMethods = {
	settings?: {
		keyProtection?: OktaPushMethodKeyProtection | null;
		/** The encryption algorithm for this authenticator method */
		algorithms?: Array<OktaAuthenticatorMethodAlgorithm> | null;
		/** The transaction type for this authenticator method */
		transactionTypes?: Array<OktaAuthenticatorMethodTransactionType> | null;
	} | null;
	status?: (OktaLifecycleStatus & OktaJsonValue) | null;
	/** The type of authenticator method */
	type?: string | null;
};

export type OktaSwaApplicationSettings = OktaApplicationSettings & {
	app?: OktaSwaApplicationSettingsApplication | null;
};

export type OktaSwaApplicationSettingsApplication = {
	/** CSS selector for the **Sign-In** button in the sign-in form (for SWA apps with the `template_swa` app name definition) */
	buttonField?: string | null;
	/** CSS selector for the **Sign-In** button in the sign-in form (for three-field SWA apps with the `template_swa3field` app name definition) */
	buttonSelector?: string | null;
	/** Enter the CSS selector for the extra field (for three-field SWA apps with the `template_swa3field` app name definition). */
	extraFieldSelector?: string | null;
	/** Enter the value for the extra field in the form (for three-field SWA apps with the `template_swa3field` app name definition). */
	extraFieldValue?: string | null;
	/** A regular expression that further restricts targetURL to the specified regular expression */
	loginUrlRegex?: string | null;
	/** CSS selector for the **Password** field in the sign-in form (for SWA apps with the `template_swa` app name definition) */
	passwordField?: string | null;
	/** CSS selector for the **Password** field in the sign-in form (for three-field SWA apps with the `template_swa3field` app name definition) */
	passwordSelector?: string | null;
	/** The URL of the sign-in page for this app (for three-field SWA apps with the `template_swa3field` app name definition) */
	targetURL?: string | null;
	/** The URL of the sign-in page for this app (for SWA apps with the `template_swa` app name definition) */
	url?: string | null;
	/** CSS selector for the **Username** field in the sign-in form (for SWA apps with the `template_swa` app name definition) */
	usernameField?: string | null;
	/** CSS selector for the **Username** field in the sign-in form (for three-field SWA apps with the `template_swa3field` app name definition) */
	userNameSelector?: string | null;
};

export type OktaTacAuthenticatorEnrollment = {
	/** Timestamp when the authenticator enrollment was created */
	created?: string | null;
	/** A unique identifier of the authenticator enrollment */
	id?: string | null;
	/** A human-readable string that identifies the authenticator */
	key?: string | null;
	/** Timestamp when the authenticator enrollment was last updated */
	lastUpdated?: string | null;
	/** The authenticator display name */
	name?: string | null;
	/** A user-friendly name for the authenticator enrollment */
	nickname?: string | null;
	profile?: OktaAuthenticatorProfileTacResponsePost | null;
	/** Status of the enrollment */
	status?: string | null;
	type?: OktaAuthenticatorType | null;
	_links?: OktaAuthenticatorEnrollmentLinks | null;
};

/** Telephony inline hook response */
export type OktaTelephonyResponse = {
	/** The `commands` object specifies whether Okta accepts the end user's sign-in credentials as valid or not. For the telephony inline hook, you typically only return one `commands` object with one array element in it. */
	commands?: Array<{
		/** The location where you specify the command. For the telephony inline hook, there's only one command, `com.okta.telephony.action`. */
		type?: string | null;
		/** The status of the telephony operation along with optional additional information about the provider, transaction ID and any other transaction metadata. */
		value?: Array<{
			/** Status of telephony callout */
			status?: string | null;
			/** Telephony provider for sms/voice */
			provider?: string | null;
			/** Transaction ID for sms/voice */
			transactionId?: string | null;
			/** Any relevant metadata for the telephony transaction */
			transactionMetadata?: string | null;
		}> | null;
	}> | null;
};

export type OktaThemeResponse = {
	backgroundImage?: string | null;
	emailTemplateTouchPointVariant?: OktaEmailTemplateTouchPointVariant | null;
	endUserDashboardTouchPointVariant?: OktaEndUserDashboardTouchPointVariant | null;
	errorPageTouchPointVariant?: OktaErrorPageTouchPointVariant | null;
	favicon?: string | null;
	id?: string | null;
	loadingPageTouchPointVariant?: OktaLoadingPageTouchPointVariant | null;
	logo?: string | null;
	/** Primary color contrast hex code */
	primaryColorContrastHex?: string | null;
	/** Primary color hex code */
	primaryColorHex?: string | null;
	/** Secondary color contrast hex code */
	secondaryColorContrastHex?: string | null;
	/** Secondary color hex code */
	secondaryColorHex?: string | null;
	signInPageTouchPointVariant?: OktaSignInPageTouchPointVariant | null;
	_links?: OktaLinksSelf | null;
};

/** The third-party admin setting */
export type OktaThirdPartyAdminSetting = {
	/** Indicates if the third-party admin functionality is enabled */
	thirdPartyAdmin?: boolean | null;
};

export type OktaThreatInsightConfiguration = {
	/** Specifies how Okta responds to authentication requests from suspicious IP addresses */
	action?: string | null;
	/** Timestamp when the ThreatInsight Configuration object was created */
	created?: string | null;
	/** Accepts a list of [Network Zone](/openapi/okta-management/management/networkzone/) IDs. IPs in the excluded network zones aren't logged or blocked. This ensures that traffic from known, trusted IPs isn't accidentally logged or blocked. */
	excludeZones?: Array<string> | null;
	/** Timestamp when the ThreatInsight Configuration object was last updated */
	lastUpdated?: string | null;
	_links?: OktaLinksSelf | null;
};

/** A time duration specified as an [ISO 8601 duration](https://en.wikipedia.org/wiki/ISO_8601#Durations). */
export type OktaTimeDuration = string;

export type OktaTokenAuthorizationServerPolicyRuleAction = {
	/** Lifetime of the access token in minutes. The minimum is five minutes. The maximum is one day. */
	accessTokenLifetimeMinutes?: number | null;
	inlineHook?: OktaTokenAuthorizationServerPolicyRuleActionInlineHook | null;
	/** Lifetime of the refresh token is the minimum access token lifetime. */
	refreshTokenLifetimeMinutes?: number | null;
	/** Timeframe when the refresh token is valid. The minimum is 10 minutes. The maximum is five years (2,628,000 minutes). */
	refreshTokenWindowMinutes?: number | null;
};

export type OktaTokenAuthorizationServerPolicyRuleActionInlineHook = {
	id?: string | null;
};

/** For the token inline hook, the `commands` and `error` objects that you can return in the JSON payload of your response are defined in the following sections. > **Note:** The size of your response payload must be less than 256 KB. */
export type OktaTokenHookResponse = {
	/** You can use the `commands` object to provide commands to Okta. It's where you can tell Okta to add more claims to the token. The `commands` object is an array, allowing you to send multiple commands. In each array element, there needs to be a `type` property and `value` property. The `type`… */
	commands?: Array<{
		/** One of the supported commands: `com.okta.identity.patch`: Modify an ID token `com.okta.access.patch`: Modify an access token > **Note:** The `commands` array should only contain commands that can be applied to the requested tokens. For example, if only an ID token is requested, the `commands`… */
		type?: string | null;
		/** The `value` object is where you specify the operation to perform. It's an array, which allows you to request more than one operation. */
		value?: Array<{
			/** The name of one of the supported ops: `add`: Add a claim. `replace`: Modify an existing claim and update the token lifetime. `remove`: Remove an existing claim. #### `op: add` notes <details> <summary>Add a claim</summary> Add a claim **Existing JSON** ``` { "employeeId": "00u12345678" } ```… */
			op?: string | null;
			/** Location within the token to apply the operation, specified as a slash-delimited path. When you add, replace, or remove a claim, this path always begins with `/claims/` and is followed by the name of the new claim that you're adding. When you replace a token lifetime, the path should always be… */
			path?: string | null;
			/** Value to set the claim to. */
			value?: (string | number | Record<string, OktaJsonValue>) | null;
		}> | null;
	}> | null;
	/** When an error object is returned, it causes Okta to return an OAuth 2.0 error to the requester of the token. In the error response, the value of `error` is `server_error`, and the value of `error_description` is the string that you supplied in the `errorSummary` property of the `error` object… */
	error?: {
		/** Human-readable summary of the error. If the error object doesn't include the `errorSummary` property defined, the following common default message is returned to the end user: `The callback service returned an error`. */
		errorSummary?: string | null;
	} | null;
};

export type OktaTokenResourcesHrefObject = {
	/** Link URI */
	href?: string | null;
};

export type OktaTrustedOrigin = {
	/** Timestamp when the trusted origin was created */
	created?: string | null;
	/** The ID of the user who created the trusted origin */
	createdBy?: string | null;
	/** Unique identifier for the trusted origin */
	id?: string | null;
	/** Timestamp when the trusted origin was last updated */
	lastUpdated?: string | null;
	/** The ID of the user who last updated the trusted origin */
	lastUpdatedBy?: string | null;
	name?: OktaTrustedOriginName | null;
	origin?: OktaTrustedOriginOrigin | null;
	scopes?: OktaTrustedOriginScopes | null;
	status?: OktaLifecycleStatus | null;
	_links?: OktaLinksSelfAndLifecycle | null;
};

/** Unique name for the trusted origin */
export type OktaTrustedOriginName = string;

/** Unique origin URL for the trusted origin. The supported schemes for this attribute are HTTP, HTTPS, FTP, Ionic 2, and Capacitor. */
export type OktaTrustedOriginOrigin = string;

export type OktaTrustedOriginScope = {
	/** The allowed Okta apps for the trusted origin scope */
	allowedOktaApps?: Array<OktaIframeEmbedScopeAllowedApps> | null;
	type?: OktaTrustedOriginScopeType | null;
};

/** The scope type. Supported values: When you use `IFRAME_EMBED` as the scope type, leave the `allowedOktaApps` property empty to allow iFrame embedding of only Okta sign-in pages. Include `OKTA_ENDUSER` as a value for the `allowedOktaApps` property to allow iFrame embedding of both Okta sign-in… */
export type OktaTrustedOriginScopeType = string;

/** Array of scope types that this trusted origin is used for */
export type OktaTrustedOriginScopes = Array<OktaTrustedOriginScope>;

/** Specifies the configuration of an input field on an enrollment form */
export type OktaUIElement = {
	/** Label name for the UI element */
	label?: string | null;
	/** UI Schema element options object */
	options?: {
		/** Specifies how the input appears */
		format?: string | null;
	} | null;
	/** Specifies the property bound to the input field. It must follow the format `#/properties/PROPERTY_NAME` where `PROPERTY_NAME` is a variable name for an attribute in `profile editor`. */
	scope?: string | null;
	/** Specifies the relationship between this input element and `scope`. The `Control` value specifies that this input controls the value represented by `scope`. */
	type?: string | null;
};

/** Properties of the UI schema */
export type OktaUISchemaObject = {
	/** Specifies the button label for the `Submit` button at the bottom of the enrollment form */
	buttonLabel?: string | null;
	elements?: Array<OktaUIElement> | null;
	/** Specifies the label at the top of the enrollment form under the logo */
	label?: string | null;
	/** Specifies the type of layout */
	type?: string | null;
};

export type OktaUISchemasResponseObject = {
	/** Timestamp when the UI Schema was created (ISO 86001) */
	created?: string | null;
	/** Unique identifier for the UI Schema */
	id?: string | null;
	/** Timestamp when the UI Schema was last modified (ISO 86001) */
	lastUpdated?: string | null;
	uiSchema?: OktaUISchemaObject | null;
	_links?: OktaLinksSelf | null;
};

export type OktaUser = {
	/** The timestamp when the user status transitioned to `ACTIVE` */
	activated?: string | null;
	/** The timestamp when the user was created */
	created?: string | null;
	credentials?: OktaUserCredentials | null;
	/** The unique key for the user */
	id?: string | null;
	/** The timestamp of the last login */
	lastLogin?: string | null;
	/** The timestamp when the user was last updated */
	lastUpdated?: string | null;
	/** The timestamp when the user's password was last updated */
	passwordChanged?: string | null;
	profile?: OktaUserProfile | null;
	/** The ID of the realm in which the user is residing. See [Realms](/openapi/okta-management/management/tags/realm). */
	realmId?: string | null;
	status?: OktaUserStatus | null;
	/** The timestamp when the status of the user last changed */
	statusChanged?: string | null;
	/** The target status of an in-progress asynchronous status transition. This property is only returned if the user's state is transitioning. */
	transitioningToStatus?: string | null;
	/** The user type that determines the schema for the user's profile. The `type` property is a map that identifies the [User Types](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/UserType/#tag/UserType). Currently it contains a single element, `id`. It can be specified… */
	type?: {
		/** The ID of the user type */
		id?: string | null;
	} | null;
	/** Embedded resources related to the user using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification */
	_embedded?: { [key: string]: Record<string, OktaJsonValue> } | null;
	/** Specifies link relations (see [Web Linking](https://datatracker.ietf.org/doc/html/rfc8288) available for the current status of a user. The links object is used for dynamic discovery of related resources, lifecycle operations, and credential operations. The links object is read-only. For an… */
	_links?:
		| (OktaLinksSelf & {
				/** URL to the individual user */
				self?: OktaHrefObject | null;
				/** URL to activate the user */
				activate?: OktaHrefObject | null;
				/** URL to reset the user's password */
				resetPassword?: OktaHrefObject | null;
				/** URL to reset the user's factors */
				resetFactors?: OktaHrefObject | null;
				/** URL to expire the user's password */
				expirePassword?: OktaHrefObject | null;
				/** URL to initiate a forgot password operation */
				forgotPassword?: OktaHrefObject | null;
				/** URL to change the user's recovery question */
				changeRecoveryQuestion?: OktaHrefObject | null;
				/** URL to deactivate a user */
				deactivate?: OktaHrefObject | null;
				/** URL to reactivate the user */
				reactivate?: OktaHrefObject | null;
				/** URL to change the user's password */
				changePassword?: OktaHrefObject | null;
				/** URL to the user's profile schema */
				schema?: OktaHrefObject | null;
				/** URL to suspend the user */
				suspend?: OktaHrefObject | null;
				/** URL to unsuspend the user */
				unsuspend?: OktaHrefObject | null;
				/** URL to unlock the locked-out user */
				unlock?: OktaHrefObject | null;
				/** URL to the user type */
				type?: OktaHrefObject | null;
		  } & OktaJsonValue)
		| null;
};

export type OktaUserActivationToken = {
	/** Token received as part of an activation user request. If a password was set before the user was activated, then user must sign in with their password or the `activationToken` and not the activation link. More information about using the `activationToken` to login can be found in the… */
	activationToken?: string | null;
	/** If `sendEmail` is `false`, returns an activation link for the user to set up their account. You can use the activation token to create a custom activation link. > **Note:** The `activationUrl` varies depending on if you are on a Classic or Identity Engine org. > - For Identity Engine orgs, the… */
	activationUrl?: string | null;
};

/** Describes how the account is blocked from access. If `appliesTo` is `ANY_DEVICES`, then the account is blocked for all devices. If `appliesTo` is `UNKNOWN_DEVICES`, then the account is only blocked for unknown devices. */
export type OktaUserBlock = {
	/** The devices that the block applies to */
	appliesTo?: string | null;
	/** Type of access block */
	type?: string | null;
};

export type OktaUserClassification = {
	/** The timestamp when the user classification was last updated */
	lastUpdated?: string | null;
	type?: OktaClassificationType | null;
};

/** Specifies a set of users to be included or excluded */
export type OktaUserCondition = {
	/** Users to be excluded */
	exclude?: Array<string> | null;
	/** Users to be included */
	include?: Array<string> | null;
};

/** Specifies primary authentication and recovery credentials for a user. Credential types and requirements vary depending on the provider and security policy of the org. */
export type OktaUserCredentials = {
	password?: OktaPasswordCredential | null;
	provider?: OktaAuthenticationProvider | null;
	recovery_question?: OktaRecoveryQuestionCredential | null;
};

export type OktaUserDevice = {
	/** Timestamp when the device was created */
	created?: string | null;
	device?: OktaDevice | null;
	/** Unique key for the user device link */
	deviceUserId?: string | null;
};

export type OktaUserFactor = {
	/** Timestamp when the factor was enrolled */
	created?: string | null;
	factorType?: OktaUserFactorType | null;
	/** ID of the factor */
	id?: string | null;
	/** Timestamp when the factor was last updated */
	lastUpdated?: string | null;
	/** Specific attributes related to the factor */
	profile?: Record<string, OktaJsonValue> | null;
	/** Provider for the factor. Each provider can support a subset of factor types. */
	provider?: string | null;
	status?: OktaUserFactorStatus | null;
	/** Name of the factor vendor. This is usually the same as the provider except for On-Prem MFA, which depends on admin settings. */
	vendorName?: string | null;
	_embedded?: { [key: string]: Record<string, OktaJsonValue> } | null;
	_links?: OktaUserFactorLinks | null;
};

export type OktaUserFactorCall = OktaUserFactor & {
	factorType?: OktaJsonValue | null;
	profile?: OktaUserFactorCallProfile | null;
	provider?: string | null;
};

export type OktaUserFactorCallProfile = {
	/** Extension of the associated `phoneNumber` */
	phoneExtension?: string | null;
	/** Phone number of the factor. Format phone numbers to use the [E.164 standard](https://www.itu.int/rec/T-REC-E.164/). */
	phoneNumber?: string | null;
};

export type OktaUserFactorEmail = OktaUserFactor & {
	factorType?: OktaJsonValue | null;
	profile?: OktaUserFactorEmailProfile | null;
	provider?: string | null;
};

export type OktaUserFactorEmailProfile = {
	/** Email address of the user. This must be either the primary or secondary email address associated with the Okta user account. */
	email?: string | null;
};

export type OktaUserFactorLinks = OktaLinksActivate &
	OktaLinksCancel &
	OktaLinksDeactivate &
	OktaLinksEnroll &
	OktaLinksFactor &
	OktaLinksPoll &
	OktaLinksQrcode &
	OktaLinksQuestions &
	OktaLinksResend &
	OktaLinksSend &
	OktaLinksSelf &
	OktaLinksUserFactors &
	OktaLinksVerify;

export type OktaUserFactorProvider = string;

export type OktaUserFactorPush = OktaUserFactor & {
	profile?: OktaUserFactorPushProfile | null;
	provider?: string | null;
};

export type OktaUserFactorPushProfile = {
	/** ID for the factor credential */
	credentialId?: string | null;
	/** Token used to identify the device */
	deviceToken?: string | null;
	/** Type of device */
	deviceType?: string | null;
	/** Name of the device */
	name?: string | null;
	/** OS version of the associated device */
	platform?: string | null;
	/** Installed version of Okta Verify */
	version?: string | null;
};

export type OktaUserFactorPushTransaction = {
	/** Result of the verification transaction */
	factorResult?: string | null;
};

export type OktaUserFactorPushTransactionRejected =
	OktaUserFactorPushTransaction & {
		profile?: {
			/** ID for the factor credential */
			credentialId?: string | null;
		} | null;
		_links?:
			| (OktaLinksVerify & {
					factor?: OktaUserFactor | null;
			  })
			| null;
	};

export type OktaUserFactorPushTransactionTimeout =
	OktaUserFactorPushTransaction & {
		profile?: {
			/** ID for the factor credential */
			credentialId?: string | null;
		} | null;
		_links?:
			| (OktaLinksVerify & {
					factor?: OktaUserFactor | null;
			  })
			| null;
	};

export type OktaUserFactorPushTransactionWaitingNMC =
	OktaUserFactorPushTransaction & {
		profile?: {
			/** ID for the factor credential */
			credentialId?: string | null;
		} | null;
		_embedded?: OktaNumberFactorChallengeEmbeddedLinks | null;
		_links?: (OktaLinksPoll & OktaLinksCancel) | null;
	};

export type OktaUserFactorPushTransactionWaitingNoNMC =
	OktaUserFactorPushTransaction & {
		profile?: {
			/** ID for the factor credential */
			credentialId?: string | null;
		} | null;
		_links?: (OktaLinksPoll & OktaLinksCancel) | null;
	};

export type OktaUserFactorSMS = OktaUserFactor & {
	factorType?: OktaJsonValue | null;
	profile?: OktaUserFactorSMSProfile | null;
	provider?: string | null;
};

export type OktaUserFactorSMSProfile = {
	/** Phone number of the factor. You should format phone numbers to use the [E.164 standard](https://www.itu.int/rec/T-REC-E.164/). */
	phoneNumber?: string | null;
};

export type OktaUserFactorSecurityQuestion = OktaUserFactor & {
	factorType?: OktaJsonValue | null;
	profile?: OktaUserFactorSecurityQuestionProfile | null;
	provider?: string | null;
};

export type OktaUserFactorSecurityQuestionProfile = {
	/** Answer to the question */
	answer?: string | null;
	/** Unique key for the question */
	question?: string | null;
	/** Human-readable text that's displayed to the user */
	questionText?: string | null;
};

/** Status of the factor */
export type OktaUserFactorStatus = string;

export type OktaUserFactorSupported = {
	/** Indicates if the factor is required for the specified user */
	enrollment?: string | null;
	factorType?: OktaUserFactorType | null;
	provider?: OktaUserFactorProvider | null;
	status?: OktaUserFactorStatus | null;
	/** Name of the factor vendor. This is usually the same as the provider except for On-Prem MFA, which depends on admin settings. */
	vendorName?: string | null;
	/** Embedded resources related to the factor */
	_embedded?: { [key: string]: Record<string, OktaJsonValue> } | null;
	_links?: OktaUserFactorLinks | null;
};

export type OktaUserFactorToken = OktaUserFactor & {
	factorType?: OktaJsonValue | null;
	profile?: OktaUserFactorTokenProfile | null;
	provider?: string | null;
	verify?:
		| (OktaUserFactorTokenVerifyRSA | OktaUserFactorTokenVerifySymantec)
		| null;
};

export type OktaUserFactorTokenHOTP = OktaUserFactor & {
	/** ID of an existing Custom TOTP factor profile. To create this, see [Custom TOTP factor](https://help.okta.com/okta_help.htm?id=ext-mfa-totp). */
	factorProfileId?: string | null;
	factorType?: OktaJsonValue | null;
	profile?: OktaUserFactorTokenHOTPProfile | null;
	provider?: string | null;
};

export type OktaUserFactorTokenHOTPProfile = {
	/** Unique secret key used to generate the OTP */
	sharedSecret?: string | null;
};

export type OktaUserFactorTokenHardware = OktaUserFactor & {
	factorType?: OktaJsonValue | null;
	profile?: OktaUserFactorTokenProfile | null;
	provider?: string | null;
	verify?: {
		/** OTP for the current time window */
		passCode?: string | null;
	} | null;
};

export type OktaUserFactorTokenProfile = {
	/** ID for the factor credential */
	credentialId?: string | null;
};

export type OktaUserFactorTokenSoftwareTOTP = OktaUserFactor & {
	factorType?: OktaJsonValue | null;
	profile?: OktaUserFactorTokenProfile | null;
	provider?: string | null;
};

export type OktaUserFactorTokenVerifyRSA = {
	/** OTP for the current time window */
	passCode?: string | null;
};

export type OktaUserFactorTokenVerifySymantec = {
	/** OTP for the next time window */
	nextPassCode?: number | null;
	/** OTP for the current time window */
	passCode?: string | null;
};

/** Type of factor */
export type OktaUserFactorType = string;

export type OktaUserFactorU2F = OktaUserFactor & {
	factorType?: OktaJsonValue | null;
	profile?: OktaUserFactorU2FProfile | null;
	provider?: string | null;
};

export type OktaUserFactorU2FProfile = {
	/** ID for the factor credential */
	credentialId?: string | null;
};

export type OktaUserFactorVerifyResponse = {
	/** Timestamp when the verification expires */
	expiresAt?: string | null;
	/** Optional display message for factor verification */
	factorMessage?: string | null;
	factorResult?: OktaUserFactorVerifyResult | null;
	profile?: { [key: string]: Record<string, OktaJsonValue> } | null;
	_embedded?: { [key: string]: Record<string, OktaJsonValue> | null } | null;
	_links?: OktaUserFactorLinks | null;
};

export type OktaUserFactorVerifyResponseWaiting = {
	/** Timestamp when the verification expires */
	expiresAt?: string | null;
	/** Optional display message for factor verification */
	factorMessage?: string | null;
	factorResult?: OktaUserFactorVerifyResultWaiting | null;
	profile?: { [key: string]: Record<string, OktaJsonValue> } | null;
	_embedded?:
		| (OktaNumberFactorChallengeEmbeddedLinks & {
				[key: string]: Record<string, OktaJsonValue> | null;
		  })
		| null;
	_links?: OktaUserFactorLinks | null;
};

/** Result of a factor verification */
export type OktaUserFactorVerifyResult = string;

/** Result of a factor verification */
export type OktaUserFactorVerifyResultWaiting = string;

export type OktaUserFactorWeb = OktaUserFactor & {
	factorType?: OktaJsonValue | null;
	profile?: OktaUserFactorWebProfile | null;
	provider?: string | null;
};

export type OktaUserFactorWebAuthn = OktaUserFactor & {
	factorType?: OktaJsonValue | null;
	profile?: OktaUserFactorWebAuthnProfile | null;
	provider?: string | null;
};

export type OktaUserFactorWebAuthnProfile = {
	/** Human-readable name of the authenticator > **Note:** This name is set from the AAGUID metadata during enrollment. It can't be changed in the Admin Console or by using any Okta APIs. */
	authenticatorName?: string | null;
	/** ID for the factor credential */
	credentialId?: string | null;
};

export type OktaUserFactorWebProfile = {
	/** ID for the factor credential */
	credentialId?: string | null;
};

export type OktaUserFactorYubikeyOtpToken = {
	/** Timestamp when the token was created */
	created?: string | null;
	/** ID of the token */
	id?: string | null;
	/** Timestamp when the token was last updated */
	lastUpdated?: string | null;
	/** Timestamp when the token was last verified */
	lastVerified?: string | null;
	/** Specified profile information for token */
	profile?: { [key: string]: Record<string, OktaJsonValue> } | null;
	/** Token status */
	status?: string | null;
	_embedded?: { [key: string]: Record<string, OktaJsonValue> } | null;
	_links?: OktaUserFactorLinks | null;
};

export type OktaUserGetSingleton = OktaUser & {
	/** The embedded resources related to the object if the `expand` query parameter is specified */
	_embedded?: {
		/** A list of access block details for the user account */
		blocks?: Array<OktaUserBlock> | null;
	} | null;
};

/** Specifies the details of the patterns to match against */
export type OktaUserIdentifierConditionEvaluatorPattern = {
	matchType?: OktaUserIdentifierMatchType | null;
	/** The regular expression or simple match string */
	value?: string | null;
};

/** The type of pattern. For regex, use `EXPRESSION`. */
export type OktaUserIdentifierMatchType = string;

/** Specifies a user identifier condition to match on */
export type OktaUserIdentifierPolicyRuleCondition = {
	/** The name of the profile attribute to match against. Only used when type is `ATTRIBUTE`. */
	attribute?: string | null;
	patterns?: Array<OktaUserIdentifierConditionEvaluatorPattern> | null;
	type?: OktaUserIdentifierType | null;
};

/** What to match against, either user ID or an attribute in the user's Okta profile. */
export type OktaUserIdentifierType = string;

export type OktaUserImportResponse = {
	/** The `commands` object is where you can provide commands to Okta. It is an array that allows you to send multiple commands. Each array element needs to consist of a type-value pair. */
	commands?: Array<{
		/** The command types supported for the import inline hook. When using the `com.okta.action.update` command to specify that the user should be treated as a match, you need to also provide a `com.okta.user.update` command that sets the ID of the Okta user. */
		type?: string | null;
		/** The `value` object is the parameter to pass to the command. In the case of the `com.okta.appUser.profile.update` and `com.okta.user.profile.update` commands, the parameter should be a list of one or more profile attributes and the values you wish to set them to. In the case of the… */
		value?: { [key: string]: string } | null;
	}> | null;
	/** An object to return an error. Returning an error causes Okta to record a failure event in the Okta System Log. The string supplied in the `errorSummary` property is recorded in the System Log event. >**Note:** If a response to an import inline hook request is not received from your external… */
	error?: {
		/** A human-readable summary of the error */
		errorSummary?: string | null;
	} | null;
};

export type OktaUserLockoutSettings = {
	/** Prevents brute-force lockout from unknown devices for the password authenticator. */
	preventBruteForceLockoutFromUnknownDevices?: boolean | null;
};

/** Specifies the default and custom profile properties for a user. The default user profile is based on the [System for Cross-domain Identity Management: Core Schema](https://datatracker.ietf.org/doc/html/rfc7643). The only permitted customizations of the default profile are to update permissions,… */
export type OktaUserProfile = {
	/** The city or locality of the user's address (`locality`) */
	city?: string | null;
	/** Name of the cost center assigned to a user */
	costCenter?: string | null;
	/** The country name component of the user's address (`country`). For validation, see [ISO 3166-1 alpha 2 "short" code format](https://datatracker.ietf.org/doc/html/draft-ietf-scim-core-schema-22#ref-ISO3166). */
	countryCode?: string | null;
	/** Name of the user's department */
	department?: string | null;
	/** Name of the user suitable for display to end users */
	displayName?: string | null;
	/** Name of the user's division */
	division?: string | null;
	/** The primary email address of the user. For validation, see [RFC 5322 Section 3.2.3](https://datatracker.ietf.org/doc/html/rfc5322#section-3.2.3). */
	email?: string | null;
	/** The organization or company assigned unique identifier for the user */
	employeeNumber?: string | null;
	/** Given name of the user (`givenName`) */
	firstName?: string | null;
	/** Honorific prefix(es) of the user, or title in most Western languages */
	honorificPrefix?: string | null;
	/** Honorific suffix(es) of the user */
	honorificSuffix?: string | null;
	/** The family name of the user (`familyName`) */
	lastName?: string | null;
	/** The user's default location for purposes of localizing items such as currency, date time format, numerical representations, and so on. A locale value is a concatenation of the ISO 639-1 two-letter language code, an underscore, and the ISO 3166-1 two-letter country code. For example, en_US… */
	locale?: string | null;
	/** The unique identifier for the user (`username`). For validation, see [Login pattern validation](https://developer.okta.com/docs/reference/api/schemas/#login-pattern-validation). Every user within your Okta org must have a unique identifier for a login. This constraint applies to all users you… */
	login?: string | null;
	/** The `displayName` of the user's manager */
	manager?: string | null;
	/** The `id` of the user's manager */
	managerId?: string | null;
	/** The middle name of the user */
	middleName?: string | null;
	/** The mobile phone number of the user */
	mobilePhone?: string | null;
	/** The casual way to address the user in real life */
	nickName?: string | null;
	/** Name of the the user's organization */
	organization?: string | null;
	/** Mailing address component of the user's address */
	postalAddress?: string | null;
	/** The user's preferred written or spoken language. For validation, see [RFC 7231 Section 5.3.5](https://datatracker.ietf.org/doc/html/rfc7231#section-5.3.5). */
	preferredLanguage?: string | null;
	/** The primary phone number of the user such as a home number */
	primaryPhone?: string | null;
	/** The URL of the user's online profile. For example, a web page. See [URL](https://datatracker.ietf.org/doc/html/rfc1808). */
	profileUrl?: string | null;
	/** The secondary email address of the user typically used for account recovery. For validation, see [RFC 5322 Section 3.2.3](https://datatracker.ietf.org/doc/html/rfc5322#section-3.2.3). */
	secondEmail?: string | null;
	/** The state or region component of the user's address (`region`) */
	state?: string | null;
	/** The full street address component of the user's address */
	streetAddress?: string | null;
	/** The user's time zone */
	timezone?: string | null;
	/** The user's title, such as Vice President */
	title?: string | null;
	/** The property used to describe the organization-to-user relationship, such as employee or contractor > **Note:** The `userType` property is a standard string attribute and should be treated as a descriptive label rather than a functional setting. Unlike a user's assigned user… */
	userType?: string | null;
	/** The ZIP code or postal code component of the user's address (`postalCode`) */
	zipCode?: string | null;
};

export type OktaUserProvisioningApplicationFeature = OktaApplicationFeature &
	Record<string, OktaJsonValue> & {
		capabilities?: OktaCapabilitiesObject | null;
	};

export type OktaUserResourceHrefObject = {
	/** Link URI */
	href?: string | null;
	/** Link name */
	title?: string | null;
};

export type OktaUserResponseSchema = {
	/** The timestamp when the user was created in the identity source */
	created?: string | null;
	/** The external ID of the user in the identity source */
	externalId?: string | null;
	/** The ID of the user in the identity source */
	id?: string | null;
	/** The timestamp when the user was last updated in the identity source */
	lastUpdated?: string | null;
	profile?: OktaIdentitySourceUserProfileForUpsert | null;
};

export type OktaUserRiskGetResponse = {
	riskLevel?: OktaUserRiskLevelAll | null;
	_links?: (OktaLinksSelf & OktaLinksUserRef) | null;
};

/** The risk level associated with the user */
export type OktaUserRiskLevelAll = string;

export type OktaUserRiskLevelExists = OktaUserRiskGetResponse & {
	reason?: OktaUserRiskReason | null;
};

export type OktaUserRiskLevelNone = OktaUserRiskGetResponse;

/** The risk level associated with the user */
export type OktaUserRiskLevelPut = string;

export type OktaUserRiskPutResponse = {
	reason?: OktaUserRiskReason | null;
	riskLevel?: OktaUserRiskLevelPut | null;
	_links?: (OktaLinksSelf & OktaLinksUserRef) | null;
};

/** The reason for the user's current risk level. Defaults to `override.by.admin` when set by an admin without a custom reason. */
export type OktaUserRiskReason = string;

export type OktaUserSchema = {
	/** JSON schema version identifier */
	$schema?: string | null;
	/** Timestamp when the schema was created */
	created?: string | null;
	/** User profile subschemas The profile object for a user is defined by a composite schema of base and custom properties using a JSON path to reference subschemas. The `#base` properties are defined and versioned by Okta, while `#custom` properties are extensible. Custom property names for the… */
	definitions?: OktaUserSchemaDefinitions | null;
	/** URI of user schema */
	id?: string | null;
	/** Timestamp when the schema was last updated */
	lastUpdated?: string | null;
	/** Name of the schema */
	name?: string | null;
	/** User Object Properties */
	properties?: OktaUserSchemaProperties | null;
	/** User-defined display name for the schema */
	title?: string | null;
	/** Type of [root schema](https://tools.ietf.org/html/draft-zyp-json-schema-04#section-3.4) */
	type?: string | null;
	_links?: OktaLinksSelf | null;
};

export type OktaUserSchemaAttribute = {
	/** If specified, assigns the value as the default value for the custom attribute. This is a nullable property. If you don't specify a value for this custom attribute during user creation or update, the `default` is used instead of setting the value to `null` or empty. */
	default?:
		| (
				| string
				| boolean
				| number
				| Array<OktaJsonValue>
				| Record<string, OktaJsonValue>
		  )
		| null;
	/** Description of the property */
	description?: string | null;
	/** Enumerated value of the property. The value of the property is limited to one of the values specified in the enum definition. The list of values for the enum must consist of unique elements. */
	enum?: Array<string | number> | null;
	/** Name of the property as it exists in an external application **NOTE**: When you add a custom property, only Identity Provider app user schemas require `externalName` to be included in the request body. If an existing custom Identity Provider app user schema property has an empty `externalName`,… */
	externalName?: string | null;
	/** Namespace from the external application */
	externalNamespace?: string | null;
	/** Identifies the type of data represented by the string */
	format?: OktaUserSchemaAttributeFormat | null;
	/** Identifies where the property is mastered */
	master?: OktaUserSchemaAttributeMaster | null;
	/** Maximum character length of a string property */
	maxLength?: number | null;
	/** Minimum character length of a string property */
	minLength?: number | null;
	/** Defines the mutability of the property */
	mutability?: OktaUserSchemaAttributeMutabilityString | null;
	/** Non-empty array of valid JSON schemas. The `oneOf` key is only supported in conjunction with `enum` and provides a mechanism to return a display name for the `enum` value.<br> Each schema has the following format: ``` { "const": "enumValue", "title": "display name" } ``` When `enum` is used in… */
	oneOf?: Array<OktaUserSchemaAttributeEnum> | null;
	/** For `string` property types, specifies the regular expression used to validate the property */
	pattern?: string | null;
	/** Access control permissions for the property */
	permissions?: Array<OktaUserSchemaAttributePermission> | null;
	/** Determines whether the property is required */
	required?: boolean | null;
	scope?: OktaUserSchemaAttributeScope | null;
	/** User-defined display name for the property */
	title?: string | null;
	/** Type of property */
	type?: OktaUserSchemaAttributeType | null;
	/** Determines whether property values must be unique */
	unique?: boolean | null;
};

export type OktaUserSchemaAttributeEnum = {
	/** The enumerated value */
	const?: string | null;
	/** The display label for the enumerated value */
	title?: string | null;
};

export type OktaUserSchemaAttributeFormat = string;

export type OktaUserSchemaAttributeItems = {
	enum?: Array<string> | null;
	oneOf?: Array<OktaUserSchemaAttributeEnum> | null;
	type?: string | null;
};

export type OktaUserSchemaAttributeMaster = {
	priority?: Array<OktaUserSchemaAttributeMasterPriority> | null;
	type?: OktaUserSchemaAttributeMasterType | null;
} | null;

export type OktaUserSchemaAttributeMasterPriority = {
	type?: string | null;
	value?: string | null;
};

export type OktaUserSchemaAttributeMasterType = string;

export type OktaUserSchemaAttributeMutabilityString = string;

export type OktaUserSchemaAttributePermission = {
	/** Determines whether the principal can view or modify the property */
	action?: string | null;
	/** Security principal */
	principal?: string | null;
};

export type OktaUserSchemaAttributeScope = string;

export type OktaUserSchemaAttributeType = string;

/** All Okta-defined profile properties are defined in a profile subschema with the resolution scope `#base`. You can't modify these properties, except to update permissions, to change the nullability of `firstName` and `lastName`, or to specify a pattern for `login`. They can't be removed. The base… */
export type OktaUserSchemaBase = {
	/** The subschema name */
	id?: string | null;
	/** The `#base` object properties */
	properties?: OktaUserSchemaBaseProperties | null;
	/** A collection indicating required property names */
	required?: Array<string> | null;
	/** The object type */
	type?: string | null;
};

export type OktaUserSchemaBaseProperties = {
	/** City or locality component of the user's address (`locality`) */
	city?: OktaUserSchemaAttribute | null;
	/** Name of a cost center assigned to the user */
	costCenter?: OktaUserSchemaAttribute | null;
	/** Country name component of the user's address (`country`.) This property uses [ISO 3166-1 alpha 2 "short" code format](https://tools.ietf.org/html/draft-ietf-scim-core-schema-22#ref-ISO3166). */
	countryCode?: OktaUserSchemaAttribute | null;
	/** Name of the user's department */
	department?: OktaUserSchemaAttribute | null;
	/** Name of the user, suitable for display to end users */
	displayName?: OktaUserSchemaAttribute | null;
	/** Name of the user's division */
	division?: OktaUserSchemaAttribute | null;
	/** Primary email address of the user. This property is formatted according to [RFC 5322 Section 3.2.3](https://datatracker.ietf.org/doc/html/rfc5322#section-3.2.3). */
	email?: OktaUserSchemaAttribute | null;
	/** Organization or company assigned unique identifier for the user */
	employeeNumber?: OktaUserSchemaAttribute | null;
	/** Given name of the user (`givenName`) */
	firstName?: OktaUserSchemaAttribute | null;
	/** Honorific prefix(es) of the user or title in most Western languages */
	honorificPrefix?: OktaUserSchemaAttribute | null;
	/** Honorific suffix(es) of the user */
	honorificSuffix?: OktaUserSchemaAttribute | null;
	/** Family name of the user (`familyName`) */
	lastName?: OktaUserSchemaAttribute | null;
	/** User's default location for purposes of localizing items such as currency, date time format, numerical representations, and so on. A locale value is a concatenation of the ISO 639-1 two-letter language code, an underscore, and the ISO 3166-1 two-letter country code. For example: `en_US`… */
	locale?: OktaUserSchemaAttribute | null;
	/** Unique identifier for the user (`userName`) The login property is validated according to its pattern attribute, which is a string. By default, the attribute is null. When the attribute is null, the username is required to be formatted as an email address as defined by [RFC 6531 Section… */
	login?: OktaUserSchemaAttribute | null;
	/** The `displayName` of the user's manager */
	manager?: OktaUserSchemaAttribute | null;
	/** The `id` of the user's manager */
	managerId?: OktaUserSchemaAttribute | null;
	/** Middle name(s) of the user */
	middleName?: OktaUserSchemaAttribute | null;
	/** Mobile phone number of the user */
	mobilePhone?: OktaUserSchemaAttribute | null;
	/** Casual way to address the user in real life */
	nickName?: OktaUserSchemaAttribute | null;
	/** Name of the user's organization */
	organization?: OktaUserSchemaAttribute | null;
	/** Mailing address component of the user's address */
	postalAddress?: OktaUserSchemaAttribute | null;
	/** User's preferred written or spoken languages. This property is formatted according to [RFC 7231 Section 5.3.5](https://tools.ietf.org/html/rfc7231#section-5.3.5). */
	preferredLanguage?: OktaUserSchemaAttribute | null;
	/** Primary phone number of the user, such as home number */
	primaryPhone?: OktaUserSchemaAttribute | null;
	/** URL of the user's online profile (for example, a web page.) This property is formatted according to the [Relative Uniform Resource Locators specification](https://tools.ietf.org/html/draft-ietf-scim-core-schema-22#ref-ISO3166). */
	profileUrl?: OktaUserSchemaAttribute | null;
	/** Secondary email address of the user typically used for account recovery. This property is formatted according to [RFC 5322 Section 3.2.3](https://datatracker.ietf.org/doc/html/rfc5322#section-3.2.3). */
	secondEmail?: OktaUserSchemaAttribute | null;
	/** State or region component of the user's address (`region`) */
	state?: OktaUserSchemaAttribute | null;
	/** Full street address component of the user's address */
	streetAddress?: OktaUserSchemaAttribute | null;
	/** User's time zone. This property is formatted according to the [IANA Time Zone database format](https://tools.ietf.org/html/rfc6557). */
	timezone?: OktaUserSchemaAttribute | null;
	/** User's title, such as "Vice President" */
	title?: OktaUserSchemaAttribute | null;
	/** Used to describe the organization to the user relationship such as "Employee" or "Contractor". **Note:** The `userType` field is an arbitrary string value and isn't related to the newer [User Types](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/UserType/) feature. */
	userType?: OktaUserSchemaAttribute | null;
	/** ZIP code or postal code component of the user's address (`postalCode`) */
	zipCode?: OktaUserSchemaAttribute | null;
};

export type OktaUserSchemaDefinitions = {
	base?: OktaUserSchemaBase | null;
	custom?: OktaUserSchemaPublic | null;
};

export type OktaUserSchemaProperties = {
	profile?: OktaUserSchemaPropertiesProfile | null;
};

export type OktaUserSchemaPropertiesProfile = {
	allOf?: Array<OktaUserSchemaPropertiesProfileItem> | null;
};

export type OktaUserSchemaPropertiesProfileItem = {
	$ref?: string | null;
};

/** All custom profile properties are defined in a profile subschema with the resolution scope `#custom`. > **Notes:** > * When you refer to custom profile attributes that differ only by case, name collisions occur. This includes naming custom profile attributes the same as base profile attributes,… */
export type OktaUserSchemaPublic = {
	/** The subschema name */
	id?: string | null;
	/** The `#custom` object properties */
	properties?: { [key: string]: OktaUserSchemaAttribute } | null;
	/** A collection indicating required property names */
	required?: Array<string> | null;
	/** The object type */
	type?: string | null;
};

/** The current status of the user. The status of a user changes in response to explicit events, such as admin-driven lifecycle changes, user login, or self-service password recovery. Okta doesn't asynchronously sweep through users and update their password expiry state, for example. Instead, Okta… */
export type OktaUserStatus = string;

export type OktaUserType = {
	/** A timestamp from when the user type was created */
	created?: string | null;
	/** The user ID of the account that created the user type */
	createdBy?: string | null;
	/** A boolean value to indicate if this is the default user type */
	default?: boolean | null;
	/** The human-readable description of the user type */
	description?: string | null;
	/** The human-readable name of the user type */
	displayName?: string | null;
	/** The unique key for the user type */
	id?: string | null;
	/** A timestamp from when the user type was most recently updated */
	lastUpdated?: string | null;
	/** The user ID of the most recent account to edit the user type */
	lastUpdatedBy?: string | null;
	/** The name of the user type. The name must start with A-Z or a-z and contain only A-Z, a-z, 0-9, or underscore (_) characters. This value becomes read-only after creation and can't be updated. */
	name?: string | null;
	_links?: OktaUserTypeLinks | null;
};

/** <x-lifecycle class="oie"></x-lifecycle> Specifies which user types to include and/or exclude */
export type OktaUserTypeCondition = {
	/** The user types to exclude */
	exclude?: Array<string> | null;
	/** The user types to include */
	include?: Array<string> | null;
};

export type OktaUserTypeLinks = OktaLinksSelf & {
	schema?: (OktaHrefObject & OktaJsonValue) | null;
};

/** User verification settings. Possible values `DISCOURAGED` (the authenticator isn't asked to perform user verification, but may do so at its discretion), `PREFERRED` (the client uses an authenticator capable of user verification if possible), or `REQUIRED` (the client uses only an authenticator… */
export type OktaUserVerificationEnum = string;

/** User verification settings for enrollment. This setting controls the user verification requirement during the enrollment of a new credential. It determines whether the authenticator requires verification when a user is registering their device or credential. */
export type OktaUserVerificationEnumEnrollment = string;

/** User verification settings for verification. This setting controls the user verification requirement during authentication (verification). It determines whether the authenticator requires user verification when a user signs in with an already-registered credential. For verification, the value… */
export type OktaUserVerificationEnumForVerify = string;

export type OktaUsersLink = OktaHrefObject & OktaJsonValue;

/** The method used to verify a user */
export type OktaVerificationMethod = {
	type?: OktaPolicyRuleVerificationMethodType | null;
};

/** The version specified as a [Semantic Version](https://semver.org/). This value can be a wildcard (`*`), a major version range (for example, `^2`), a major-only version (for example, `7`), or a specific `Major.Minor` version (for example, `5.15`). */
export type OktaVersion = string;

/** Method attachment */
export type OktaWebAuthnAttachmentEnum = string;

/** Credential request object for the initialized credential, along with the enrollment and key identifiers to associate with the credential */
export type OktaWebAuthnCredRequest = {
	/** ID for a WebAuthn preregistration factor in Okta */
	authenticatorEnrollmentId?: string | null;
	/** Encrypted JWE of credential request for the fulfillment provider */
	credRequestJwe?: string | null;
	/** ID for the Okta response key-pair used to encrypt and decrypt credential requests and responses */
	keyId?: string | null;
};

/** User factor variant used for WebAuthn preregistration factors */
export type OktaWebAuthnPreregistrationFactor = {
	/** Timestamp indicating when the factor was enrolled */
	created?: string | null;
	factorType?: OktaUserFactorType | null;
	/** ID of the factor */
	id?: string | null;
	/** Timestamp indicating when the factor was last updated */
	lastUpdated?: string | null;
	/** Specific attributes related to the factor */
	profile?: Record<string, OktaJsonValue> | null;
	provider?: OktaUserFactorProvider | null;
	status?: OktaUserFactorStatus | null;
	/** Name of the factor vendor. This is usually the same as the provider. */
	vendorName?: string | null;
	_links?: OktaLinksSelf | null;
};

/** The [RP ID](https://www.w3.org/TR/webauthn/#relying-party-identifier) object for WebAuthn configuration > **Note:** Changing the RP ID `domain` invalidates all existing passkeys for all users. You must notify your users that they need to re-enroll their passkeys if you replace an existing RP ID. */
export type OktaWebAuthnRpId = {
	domain?: OktaWebAuthnRpIdDomain | null;
	/** Indicates whether the RP ID is active and is used for WebAuthn operations. It can only be set to `true` once the `validationStatus` of the `domain` object is `VERIFIED`. `enabled` can only be `true` for this same `domain`. Its value must be `false` to be able to configure the `domain`. */
	enabled?: boolean | null;
};

/** The RP domain object for the WebAuthn configuration */
export type OktaWebAuthnRpIdDomain = {
	dnsRecord?: (OktaJsonValue & OktaDNSRecordAuthenticators) | null;
	/** The [RP ID](https://www.w3.org/TR/webauthn/#relying-party-identifier) domain value to be used for all WebAuthn operations. If it isn't specified, the `domain` object isn't included in the request, and the domain value defaults to the domain of the current page (the domain of your org or a custom… */
	name?: string | null;
	/** Indicates the validation status of the domain */
	validationStatus?: string | null;
};

/** Indicates whether syncable passkeys are allowed. When enabled, users can register passkeys that are synchronized across their devices by using platform-specific mechanisms (such as iCloud Keychain for Apple devices or Google Password Manager for Android devices). */
export type OktaWebAuthnSettingAllowSyncablePasskeys = boolean;

/** Indicates whether certificate-based attestation validation is enabled. When enabled, the authenticator's attestation certificate is validated against known root certificates (custom AAGUIDs with associated certificates or the [FIDO Metadata Service](https://fidoalliance.org/metadata/)) to ensure… */
export type OktaWebAuthnSettingCertBasedAttestationValidation = boolean;

/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle></x-lifecycle-container>Enables the passkeys autofill UI to display available WebAuthn discoverable credentials ("resident key") from the Sign-In Widget username field */
export type OktaWebAuthnSettingEnableAutofillUI = boolean;

/** Indicates whether the authenticator is required to be [Federal Information Processing Standards (FIPS)](https://csrc.nist.gov/glossary/term/federal_information_processing_standard) compliant */
export type OktaWebAuthnSettingFipsCompliant = boolean;

/** Indicates whether the authenticator is required to store the private key on a hardware component */
export type OktaWebAuthnSettingHardwareProtected = boolean;

/** Resident key requirement setting. Okta recommends using only `REQUIRED` or `DISCOURAGED` to make the requirement preference explicit. Using `PREFERRED` can sometimes lead to unpredictable behavior depending on the client platform and authenticator capabilities. */
export type OktaWebAuthnSettingResidentKeyRequirement = string;

/** Indicates if the **Sign in with a Passkey** button on the Sign-In Widget is shown. */
export type OktaWebAuthnSettingShowSignInWithAPasskeyButton = boolean;

export type OktaWellKnownAppAuthenticatorConfiguration = {
	/** The authenticator enrollment endpoint */
	appAuthenticatorEnrollEndpoint?: string | null;
	/** The unique identifier of the app authenticator */
	authenticatorId?: string | null;
	/** Timestamp when the authenticator was created */
	createdDate?: string | null;
	key?: OktaAuthenticatorKeyEnum | null;
	/** Timestamp when the authenticator was last modified */
	lastUpdated?: string | null;
	/** The authenticator display name */
	name?: string | null;
	/** The `id` of the Okta Org */
	orgId?: string | null;
	settings?: {
		userVerification?: OktaCustomAppUserVerificationEnum | null;
	} | null;
	supportedMethods?: Array<OktaSupportedMethods> | null;
	/** The type of authenticator */
	type?: string | null;
};

export type OktaWellKnownOrgMetadata = {
	/** Org unique identifier */
	id?: string | null;
	pipeline?: OktaPipelineType | null;
	/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for this object using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification */
	_links?: {
		alternate?: (OktaHrefObject & OktaJsonValue) | null;
		organization?: (OktaHrefObject & OktaJsonValue) | null;
	} | null;
};

/** Metadata about Okta as a transmitter and relevant information for configuration. */
export type OktaWellKnownSSFMetadata = {
	/** An array of JSON objects that specify the authorization scheme properties supported by the transmitter */
	authorization_schemes?: Array<OktaWellKnownSSFMetadataSpecUrn> | null;
	/** The URL of the SSF stream configuration endpoint */
	configuration_endpoint?: string | null;
	/** A string that indicates the default behavior of newly created streams */
	default_subjects?: string | null;
	/** An array of supported SET delivery methods */
	delivery_methods_supported?: Array<string> | null;
	/** The issuer used in security event tokens. This value is set as `iss` in the claim. */
	issuer?: string | null;
	/** The URL of the JSON Web Key Set (JWKS) that contains the signing keys for validating the signatures of security event tokens (SETs) */
	jwks_uri?: string | null;
	/** The version identifying the implementer's draft or final specification implemented by the transmitter */
	spec_version?: string | null;
	/** The URL of the SSF stream verification endpoint */
	verification_endpoint?: string | null;
};

export type OktaWellKnownSSFMetadataSpecUrn = {
	/** The URN that describes the specification of the protocol being used */
	spec_urn?: string | null;
};

export type OktaWellKnownURIArrayResponse = {
	/** The well-known URI content in a JSON array of objects format */
	representation?: Array<OktaJsonValue> | null;
	_links?:
		| (OktaLinksSelf & {
				self?: OktaHrefObject | null;
		  })
		| null;
};

export type OktaWellKnownURIObjectResponse = {
	/** The well-known URI content in JSON format */
	representation?: Record<string, OktaJsonValue> | null;
	_links?:
		| (OktaLinksSelf & {
				self?: OktaHrefObject | null;
		  })
		| null;
};

export type OktaWellKnownURIsRoot = {
	_embedded?: {
		/** Contains the customized well-known URI content and links */
		'apple-app-site-association'?: {
			customized?: OktaWellKnownURIObjectResponse | null;
		} | null;
		/** Contains the customized well-known URI content and links */
		'assetlinks.json'?: {
			customized?: OktaWellKnownURIArrayResponse | null;
		} | null;
		/** Contains the customized well-known URI content and links */
		webauthn?: {
			customized?: OktaWellKnownURIObjectResponse | null;
		} | null;
	} | null;
	_links?:
		| (OktaLinksSelf & {
				'apple-app-site-association'?: OktaHrefObject | null;
				'assetlinks.json'?: OktaHrefObject | null;
				webauthn?: OktaHrefObject | null;
		  })
		| null;
};

/** <x-lifecycle-container><x-lifecycle class="oie"></x-lifecycle></x-lifecycle-container>The Sign-In Widget configuration object containing branding, features, theme tokens, and other customization settings. */
export type OktaWidgetConfiguration = {
	assets?: {
		baseUrl?: string | null;
	} | null;
	/** Brand name displayed on the widget */
	brandName?: string | null;
	/** Color customizations for the Sign-In Widget */
	colors?: {
		/** Primary brand color (hex value, e.g. "#1662dd") */
		brand?: string | null;
	} | null;
	features?: {
		router?: boolean | null;
		securityImage?: boolean | null;
		rememberMe?: boolean | null;
		autoPush?: boolean | null;
		smsRecovery?: boolean | null;
		callRecovery?: boolean | null;
		emailRecovery?: boolean | null;
		webauthn?: boolean | null;
		selfServiceUnlock?: boolean | null;
		multiOptionalFactorEnroll?: boolean | null;
		deviceFingerprinting?: boolean | null;
		hideSignOutLinkInMFA?: boolean | null;
		hideBackToSignInForReset?: boolean | null;
		customExpiredPassword?: boolean | null;
		registration?: boolean | null;
		idpDiscovery?: boolean | null;
		passwordlessAuth?: boolean | null;
		showPasswordToggleOnSignInPage?: boolean | null;
		trackTypingPattern?: boolean | null;
		redirectByFormSubmit?: boolean | null;
		sameDeviceOVEnrollmentEnabled?: boolean | null;
		useDeviceFingerprintForSecurityImage?: boolean | null;
		showPasswordRequirementsAsHtmlList?: boolean | null;
		mfaOnlyFlow?: boolean | null;
	} | null;
	hcaptcha?: {
		scriptSource?: string | null;
		scriptParams?: { [key: string]: string } | null;
	} | null;
	helpLinks?: {
		help?: string | null;
		forgotPassword?: string | null;
		factorPage?: {
			text?: string | null;
			href?: string | null;
			target?: string | null;
		} | null;
		unlock?: string | null;
		custom?: Array<{
			text?: string | null;
			href?: string | null;
			target?: string | null;
		}> | null;
	} | null;
	/** Support phone number displayed on the widget */
	helpSupportNumber?: string | null;
	i18n?: OktaWidgetConfigurationI18n | null;
	/** Language code for the widget */
	language?: string | null;
	/** URL for the logo displayed on the Sign-In Widget */
	logo?: string | null;
	/** Alt text for the logo */
	logoText?: string | null;
	recaptcha?: {
		scriptSource?: string | null;
	} | null;
	/** Custom sign-out URL */
	signOutLink?: string | null;
	theme?: {
		tokens?: OktaWidgetConfigurationThemeTokens | null;
	} | null;
};

/** Internationalization overrides. Keys are locale codes (e.g. "en", "ja", "fr"), values are objects mapping i18n keys to string overrides. */
export type OktaWidgetConfigurationI18n = {
	[key: string]: { [key: string]: string };
};

/** Design tokens for customizing the Sign-In Widget appearance */
export type OktaWidgetConfigurationThemeTokens = {
	BorderColorDangerControl?: string | null;
	BorderColorDangerDark?: string | null;
	BorderColorDangerLight?: string | null;
	BorderColorDisabled?: string | null;
	BorderColorDisplay?: string | null;
	BorderColorPrimaryControl?: string | null;
	BorderColorPrimaryDark?: string | null;
	BorderRadiusMain?: string | null;
	BorderRadiusTight?: string | null;
	BorderStyleMain?: string | null;
	BorderWidthMain?: string | null;
	FocusOutlineColorPrimary?: string | null;
	FocusOutlineOffsetMain?: string | null;
	FocusOutlineOffsetTight?: string | null;
	FocusOutlineStyle?: string | null;
	FocusOutlineWidthMain?: string | null;
	FocusOutlineWidthTight?: string | null;
	HueBlue100?: string | null;
	HueBlue200?: string | null;
	HueBlue300?: string | null;
	HueBlue400?: string | null;
	HueBlue50?: string | null;
	HueBlue500?: string | null;
	HueBlue600?: string | null;
	HueBlue700?: string | null;
	HueBlue800?: string | null;
	HueBlue900?: string | null;
	HueGreen100?: string | null;
	HueGreen200?: string | null;
	HueGreen300?: string | null;
	HueGreen400?: string | null;
	HueGreen50?: string | null;
	HueGreen500?: string | null;
	HueGreen600?: string | null;
	HueGreen700?: string | null;
	HueGreen800?: string | null;
	HueGreen900?: string | null;
	HueNeutral100?: string | null;
	HueNeutral200?: string | null;
	HueNeutral300?: string | null;
	HueNeutral400?: string | null;
	HueNeutral50?: string | null;
	HueNeutral500?: string | null;
	HueNeutral600?: string | null;
	HueNeutral700?: string | null;
	HueNeutral800?: string | null;
	HueNeutral900?: string | null;
	HueNeutralWhite?: string | null;
	HueRed100?: string | null;
	HueRed200?: string | null;
	HueRed300?: string | null;
	HueRed400?: string | null;
	HueRed50?: string | null;
	HueRed500?: string | null;
	HueRed600?: string | null;
	HueRed700?: string | null;
	HueRed800?: string | null;
	HueRed900?: string | null;
	HueYellow100?: string | null;
	HueYellow200?: string | null;
	HueYellow300?: string | null;
	HueYellow400?: string | null;
	HueYellow50?: string | null;
	HueYellow500?: string | null;
	HueYellow600?: string | null;
	HueYellow700?: string | null;
	HueYellow800?: string | null;
	HueYellow900?: string | null;
	PaletteDangerDark?: string | null;
	PaletteDangerDarker?: string | null;
	PaletteDangerHeading?: string | null;
	PaletteDangerHighlight?: string | null;
	PaletteDangerLight?: string | null;
	PaletteDangerLighter?: string | null;
	PaletteDangerMain?: string | null;
	PaletteDangerText?: string | null;
	PalettePrimaryDark?: string | null;
	PalettePrimaryDarker?: string | null;
	PalettePrimaryHeading?: string | null;
	PalettePrimaryHighlight?: string | null;
	PalettePrimaryLight?: string | null;
	PalettePrimaryLighter?: string | null;
	PalettePrimaryMain?: string | null;
	PalettePrimaryText?: string | null;
	PaletteSuccessDark?: string | null;
	PaletteSuccessDarker?: string | null;
	PaletteSuccessHeading?: string | null;
	PaletteSuccessHighlight?: string | null;
	PaletteSuccessLight?: string | null;
	PaletteSuccessLighter?: string | null;
	PaletteSuccessMain?: string | null;
	PaletteSuccessText?: string | null;
	PaletteWarningDark?: string | null;
	PaletteWarningDarker?: string | null;
	PaletteWarningHeading?: string | null;
	PaletteWarningHighlight?: string | null;
	PaletteWarningLight?: string | null;
	PaletteWarningLighter?: string | null;
	PaletteWarningMain?: string | null;
	PaletteWarningText?: string | null;
	Spacing0?: string | null;
	Spacing1?: string | null;
	Spacing2?: string | null;
	Spacing3?: string | null;
	Spacing4?: string | null;
	Spacing5?: string | null;
	Spacing6?: string | null;
	Spacing7?: string | null;
	Spacing8?: string | null;
	Spacing9?: string | null;
	TransitionDurationMain?: string | null;
	TypographyColorAction?: string | null;
	TypographyColorBody?: string | null;
	TypographyColorDanger?: string | null;
	TypographyColorDisabled?: string | null;
	TypographyColorHeading?: string | null;
	TypographyColorInverse?: string | null;
	TypographyColorSubordinate?: string | null;
	TypographyColorSuccess?: string | null;
	TypographyColorSupport?: string | null;
	TypographyColorWarning?: string | null;
	TypographyFamilyBody?: string | null;
	TypographyFamilyButton?: string | null;
	TypographyFamilyHeading?: string | null;
	/** Unitless line-height multiplier for body text (e.g. 1.5) */
	TypographyLineHeightBody?: number | null;
	/** Unitless line-height multiplier for heading 1 */
	TypographyLineHeightHeading1?: number | null;
	/** Unitless line-height multiplier for heading 2 */
	TypographyLineHeightHeading2?: number | null;
	/** Unitless line-height multiplier for heading 3 */
	TypographyLineHeightHeading3?: number | null;
	/** Unitless line-height multiplier for heading 4 */
	TypographyLineHeightHeading4?: number | null;
	/** Unitless line-height multiplier for heading 5 */
	TypographyLineHeightHeading5?: number | null;
	/** Unitless line-height multiplier for heading 6 */
	TypographyLineHeightHeading6?: number | null;
	/** Unitless line-height multiplier for overline text */
	TypographyLineHeightOverline?: number | null;
	/** Unitless line-height multiplier for UI text */
	TypographyLineHeightUi?: number | null;
	TypographyLineLengthMax?: string | null;
	TypographySizeBody?: string | null;
	TypographySizeHeading1?: string | null;
	TypographySizeHeading2?: string | null;
	TypographySizeHeading3?: string | null;
	TypographySizeHeading4?: string | null;
	TypographySizeHeading5?: string | null;
	TypographySizeHeading6?: string | null;
	TypographySizeSubordinate?: string | null;
	TypographyWeightBody?: string | null;
	TypographyWeightBodyBold?: string | null;
	TypographyWeightHeading?: string | null;
	TypographyWeightHeadingBold?: string | null;
};

/** The generation of the Sign-in Widget */
export type OktaWidgetGeneration = string;

export type OktaWindowsOSAccountProfile = {
	/** Active Directory join status */
	directoryJoinStatus?: string | null;
	/** Domain\username format (down-level logon name) */
	downLevelUsername?: string | null;
	/** Full name of the account user */
	fullName?: string | null;
	/** Globally Unique Identifier for the account */
	GUID?: string | null;
	/** Fully qualified username */
	qualifiedUsername?: string | null;
	/** Windows Security Identifier (SID) */
	securityId?: string | null;
	/** Profile type discriminator */
	type?: string | null;
	/** User principal name */
	upn?: string | null;
};

export type OktaWsFederationApplication = OktaApplication & {
	credentials?: OktaApplicationCredentials | null;
	/** `template_wsfed` is the key name for a WS-Federated app instance with a SAML 2.0 token */
	name?: string | null;
	settings?: OktaWsFederationApplicationSettings | null;
};

export type OktaWsFederationApplicationSettings = OktaApplicationSettings & {
	app?: OktaWsFederationApplicationSettingsApplication | null;
};

export type OktaWsFederationApplicationSettingsApplication = {
	/** You can federate user attributes such as Okta profile fields, LDAP, Active Directory, and Workday values. The SP uses the federated WS-Fed attribute values accordingly. */
	attributeStatements?: string | null;
	/** The entity ID of the SP. Use the entity ID value exactly as provided by the SP. */
	audienceRestriction?: string | null;
	/** Identifies the SAML authentication context class for the assertion's authentication statement */
	authnContextClassRef?: string | null;
	/** A regular expression that filters for the User Groups you want included with the `groupName` attribute. If the matching User Group has a corresponding AD group, then the attribute statement includes the value of the attribute specified by `groupValueFormat`. If the matching User Group doesn't… */
	groupFilter?: string | null;
	/** The group name to include in the WS-Fed response attribute statement. This property is used in conjunction with the `groupFilter` property. Groups that are filtered through the `groupFilter` expression are included with the `groupName` in the attribute statement. Any users that belong to the… */
	groupName?: string | null;
	/** Specifies the WS-Fed assertion attribute value for filtered groups. This attribute is only applied to Active Directory groups. */
	groupValueFormat?: string | null;
	/** The username format that you send in the WS-Fed response */
	nameIDFormat?: string | null;
	/** The uniform resource identifier (URI) of the WS-Fed app that's used to share resources securely within a domain. It's the identity that's sent to the Okta IdP when signing in. See [Realm name](https://help.okta.com/okta_help.htm?type=oie&id=ext_Apps_Configure_Okta_Template_WS_Federation#Realm). */
	realm?: string | null;
	/** Launch URL for the web app */
	siteURL?: string | null;
	/** Specifies additional username attribute statements to include in the WS-Fed assertion */
	usernameAttribute?: string | null;
	/** Enables a web app to override the `wReplyURL` URL with a reply parameter. */
	wReplyOverride?: boolean | null;
	/** The WS-Fed SP endpoint where your users sign in */
	wReplyURL?: string | null;
};

/** Base64-encoded X.509 certificate chain with DER encoding */
export type OktaX5c = Array<string>;

/** The Public Key Details are defined in the `_embedded` property of the Key object. */
export type OktaEmbedded = {
	/** Algorithm used in the key */
	alg?: string | null;
	/** RSA key value (exponent) for key binding */
	e?: string | null;
	/** Unique identifier for the certificate */
	kid?: string | null;
	/** Cryptographic algorithm family for the certificate's keypair */
	kty?: string | null;
	/** RSA key value (modulus) for key binding */
	n?: string | null;
	/** Acceptable use of the certificate */
	use?: string | null;
};

/** Timestamp when the object was created */
export type OktaCreatedProperty = string;

export type OktaEnabledPagesType = string;

/** Timestamp when the object was last updated */
export type OktaLastUpdatedProperty = string;

/** Org billing contact */
export type OktaOrgBillingContactType = {
	contactType?: OktaOrgContactType | null;
	/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the org billing contact type object using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification */
	_links?: {
		billing?: (OktaHrefObject & OktaJsonValue) | null;
	} | null;
};

/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the org using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification */
export type OktaOrgGeneralSettingLinks = {
	contacts?: (OktaHrefObject & OktaJsonValue) | null;
	logo?: (OktaHrefObject & OktaJsonValue) | null;
	oktaCommunication?: (OktaHrefObject & OktaJsonValue) | null;
	oktaSupport?: (OktaHrefObject & OktaJsonValue) | null;
	preferences?: (OktaHrefObject & OktaJsonValue) | null;
	uploadLogo?: (OktaHrefObject & OktaJsonValue) | null;
};

/** Org technical contact */
export type OktaOrgTechnicalContactType = {
	contactType?: OktaOrgContactType | null;
	/** Specifies link relations (see [Web Linking](https://www.rfc-editor.org/rfc/rfc8288)) available for the org technical Contact Type object using the [JSON Hypertext Application Language](https://datatracker.ietf.org/doc/html/draft-kelly-json-hal-06) specification */
	_links?: {
		technical?: (OktaHrefObject & OktaJsonValue) | null;
	} | null;
};

export type OktaPostAPIServiceIntegrationInstance =
	OktaAPIServiceIntegrationInstance & {
		/** The client secret for the API Service Integration instance. This property is only returned in a POST response. */
		clientSecret?: string | null;
	};

export type OktaTempPassword = {
	/** A temporary password that the user can sign in with. This is only returned when expiring a password with a temporary password. */
	tempPassword?: string | null;
};

export type OktaOperationInputs = {
	'agentPools.activate': {
		/** ID of the agent pool for which the settings apply to */
		poolId: string;
		/** ID of the update */
		updateId: string;
	};
	'agentPools.create': {
		/** ID of the agent pool for which the settings apply to */
		poolId: string;
		agents?: Array<OktaAgentInput>;
		agentType?: OktaAgentTypeInput;
		/** Indicates if auto-update is enabled for the agent pool */
		enabled?: boolean;
		/** Name of the agent pool update */
		name?: string;
		/** Indicates if the admin is notified about the update */
		notifyAdmin?: boolean;
		/** Reason for the update */
		reason?: string;
		schedule?: OktaAutoUpdateScheduleInput;
		/** Specifies the sort order */
		sortOrder?: number;
		status?: OktaAgentUpdateJobStatusInput;
		/** The agent version to update to */
		targetVersion?: string;
		_links?: OktaLinksSelfInput;
	};
	'agentPools.deactivate': {
		/** ID of the agent pool for which the settings apply to */
		poolId: string;
		/** ID of the update */
		updateId: string;
	};
	'agentPools.delete': {
		/** ID of the agent pool for which the settings apply to */
		poolId: string;
		/** ID of the update */
		updateId: string;
	};
	'agentPools.getAgentPoolsUpdateInstance': {
		/** ID of the agent pool for which the settings apply to */
		poolId: string;
		/** ID of the update */
		updateId: string;
	};
	'agentPools.getAgentPoolsUpdateSettings': {
		/** ID of the agent pool for which the settings apply to */
		poolId: string;
	};
	'agentPools.listAgentPools': {
		/** Maximum number of agent pools returned */
		limitPerPoolType?: number;
		/** Agent type to search for */
		poolType?: OktaAgentTypeInput;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
	};
	'agentPools.listAgentPoolsUpdates': {
		/** ID of the agent pool for which the settings apply to */
		poolId: string;
		/** Return only scheduled or ad-hoc updates. If this parameter isn't provided, Okta returns the entire list of updates. */
		scheduled?: boolean;
	};
	'agentPools.pause': {
		/** ID of the agent pool for which the settings apply to */
		poolId: string;
		/** ID of the update */
		updateId: string;
	};
	'agentPools.resume': {
		/** ID of the agent pool for which the settings apply to */
		poolId: string;
		/** ID of the update */
		updateId: string;
	};
	'agentPools.retry': {
		/** ID of the agent pool for which the settings apply to */
		poolId: string;
		/** ID of the update */
		updateId: string;
	};
	'agentPools.stop': {
		/** ID of the agent pool for which the settings apply to */
		poolId: string;
		/** ID of the update */
		updateId: string;
	};
	'agentPools.updateAgentPoolsUpdate': {
		/** ID of the agent pool for which the settings apply to */
		poolId: string;
		/** ID of the update */
		updateId: string;
		agents?: Array<OktaAgentInput>;
		agentType?: OktaAgentTypeInput;
		/** Indicates if auto-update is enabled for the agent pool */
		enabled?: boolean;
		/** Name of the agent pool update */
		name?: string;
		/** Indicates if the admin is notified about the update */
		notifyAdmin?: boolean;
		/** Reason for the update */
		reason?: string;
		schedule?: OktaAutoUpdateScheduleInput;
		/** Specifies the sort order */
		sortOrder?: number;
		status?: OktaAgentUpdateJobStatusInput;
		/** The agent version to update to */
		targetVersion?: string;
		_links?: OktaLinksSelfInput;
	};
	'agentPools.updateAgentPoolsUpdateSettings': {
		/** ID of the agent pool for which the settings apply to */
		poolId: string;
		agentType: OktaAgentTypeInput;
		/** Continues the update even if some agents fail to update */
		continueOnError?: boolean;
		/** Latest version of the agent */
		latestVersion?: string;
		/** Minimal version of the agent */
		minimalSupportedVersion?: string;
		/** Pool name */
		poolName?: string;
		releaseChannel?: OktaReleaseChannelInput;
	};
	'apiServiceIntegrations.activate': {
		/** `id` of the API Service Integration instance */
		apiServiceId: string;
		/** `id` of the API Service Integration instance Secret */
		secretId: string;
	};
	'apiServiceIntegrations.createApiServiceIntegrationInstance': {
		/** The list of Okta management scopes granted to the API Service Integration instance. See [Okta management OAuth 2.0 scopes](/oauth2/#okta-admin-management). */
		grantedScopes: Array<string>;
		properties?: OktaAppPropertiesInput;
		/** The type of the API service integration. This string is an underscore-concatenated, lowercased API service integration name. For example, `my_api_log_integration`. */
		type: string;
	};
	'apiServiceIntegrations.createApiServiceIntegrationInstanceSecret': {
		/** `id` of the API Service Integration instance */
		apiServiceId: string;
	};
	'apiServiceIntegrations.deactivate': {
		/** `id` of the API Service Integration instance */
		apiServiceId: string;
		/** `id` of the API Service Integration instance Secret */
		secretId: string;
	};
	'apiServiceIntegrations.deleteApiServiceIntegrationInstance': {
		/** `id` of the API Service Integration instance */
		apiServiceId: string;
	};
	'apiServiceIntegrations.deleteApiServiceIntegrationInstanceSecret': {
		/** `id` of the API Service Integration instance */
		apiServiceId: string;
		/** `id` of the API Service Integration instance Secret */
		secretId: string;
	};
	'apiServiceIntegrations.get': {
		/** `id` of the API Service Integration instance */
		apiServiceId: string;
	};
	'apiServiceIntegrations.listApiServiceIntegrationInstanceSecrets': {
		/** `id` of the API Service Integration instance */
		apiServiceId: string;
	};
	'apiServiceIntegrations.listApiServiceIntegrationInstances': {
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
	};
	'apiTokens.get': {
		/** id of the API Token */
		apiTokenId: string;
	};
	'apiTokens.list': Record<string, never>;
	'apiTokens.revokeApiToken': {
		/** id of the API Token */
		apiTokenId: string;
	};
	'apiTokens.revokeCurrentApiToken': Record<string, never>;
	'apiTokens.upsert': {
		/** id of the API Token */
		apiTokenId: string;
		/** The name associated with the API Token */
		name?: string;
		/** The Network Condition of the API Token */
		network?: {
			/** The connection type of the Network Condition */
			connection?: string;
			/** List of included IP network zones */
			include?: Array<string>;
			/** List of excluded IP network zones */
			exclude?: Array<string>;
		};
		/** The userId of the user who created the API Token */
		userId?: string;
	};
	'applicationConnections.activate': {
		/** Application ID */
		appId: string;
	};
	'applicationConnections.deactivate': {
		/** Application ID */
		appId: string;
	};
	'applicationConnections.getDefaultProvisioningConnectionForApplication': {
		/** Application ID */
		appId: string;
	};
	'applicationConnections.getUserProvisioningConnectionJWKS': {
		/** Application ID */
		appId: string;
	};
	'applicationConnections.update': {
		/** Application ID */
		appId: string;
		/** Activates the provisioning connection */
		activate?: boolean;
		/** Only used for the Zscaler 2.0 (`zscalerbyz`) app. The base URL for the Zscaler 2.0 target app, which also contains the Zscaler ID. */
		baseUrl?: string;
		profile:
			| OktaProvisioningConnectionTokenRequestProfileInput
			| OktaProvisioningConnectionOauthRequestProfileInput;
	};
	'applicationConnections.verify': {
		appName: OktaOAuthProvisioningEnabledAppInput;
		/** Application ID */
		appId: string;
		/** Unique string associated with each authentication request */
		code?: string;
		/** A temporary code string that the client exchanges for an access token */
		state?: string;
	};
	'applicationFeatures.get': {
		/** Application ID */
		appId: string;
		/** Name of the Feature */
		featureName: OktaApplicationFeatureTypeInput;
	};
	'applicationFeatures.list': {
		/** Application ID */
		appId: string;
	};
	'applicationFeatures.update': {
		/** Application ID */
		appId: string;
		/** Name of the Feature */
		featureName: OktaApplicationFeatureTypeInput;
		create?: OktaCapabilitiesCreateObjectInput;
		update?: OktaCapabilitiesUpdateObjectInput;
		importRules?: OktaCapabilitiesImportRulesObjectInput;
		importSettings?: OktaCapabilitiesImportSettingsObjectInput;
	};
	'applicationGrants.get': {
		/** Application ID */
		appId: string;
		/** Grant ID */
		grantId: string;
		/** An optional parameter to return scope details in the `_embedded` property. Valid value: `scope` */
		expand?: string;
	};
	'applicationGrants.grant': {
		/** Application ID */
		appId: string;
		created?: OktaCreatedPropertyInput;
		createdBy?: OktaOAuth2ActorInput;
		/** The issuer of your org authorization server. This is typically your Okta domain. */
		issuer: string;
		lastUpdated?: OktaLastUpdatedPropertyInput;
		/** The name of the [Okta scope](https://developer.okta.com/docs/api/oauth2/#oauth-20-scopes) for which consent is granted */
		scopeId: string;
		source?: OktaOAuth2ScopeConsentGrantSourceInput;
		status?: OktaGrantOrTokenStatusInput;
		_links?: OktaLinksSelfInput & {
			/** Link to the app resource */
			app?: OktaAppResourceHrefObjectInput;
			/** Link to the client resource */
			client?: OktaAppResourceHrefObjectInput;
			/** Link to the scope resource */
			scope?: OktaScopeResourceHrefObjectInput;
			/** Link to the user resource */
			user?: OktaUserResourceHrefObjectInput;
			/** Link to the authorization server resource */
			authorizationServer?: OktaAuthorizationServerResourceHrefObjectInput;
		} & OktaJsonValue;
	};
	'applicationGrants.list': {
		/** Application ID */
		appId: string;
		/** An optional parameter to return scope details in the `_embedded` property. Valid value: `scope` */
		expand?: string;
	};
	'applicationGrants.revoke': {
		/** Application ID */
		appId: string;
		/** Grant ID */
		grantId: string;
	};
	'applicationGroups.assign': {
		/** Application ID */
		appId: string;
		/** The `id` of the group */
		groupId: string;
		lastUpdated?: OktaLastUpdatedPropertyInput & OktaJsonValue;
		/** Priority assigned to the group. If an app has more than one group assigned to the same user, then the group with the higher priority has its profile applied to the [application user](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/applicationusers). If a priority… */
		priority?: number;
		profile?: OktaGroupAssignmentProfileInput;
		_links?: OktaLinksSelfInput & {
			app?: OktaHrefObjectAppLinkInput;
			group?: OktaHrefObjectGroupLinkInput;
		};
	};
	'applicationGroups.get': {
		/** Application ID */
		appId: string;
		/** The `id` of the group */
		groupId: string;
		/** An optional query parameter to return the corresponding assigned [group](openapi/okta-management/management/group) or the group assignment metadata details in the `_embedded` property. */
		expand?: string;
	};
	'applicationGroups.list': {
		/** Application ID */
		appId: string;
		/** Specifies a filter for a list of assigned groups returned based on their names. The value of `q` is matched against the group `name`. This filter only supports the `startsWith` operation that matches the `q` string against the beginning of the [group… */
		q?: string;
		/** Specifies the pagination cursor for the `next` page of results. Treat this as an opaque value obtained through the next link relationship. See [Pagination](https://developer.okta.com/docs/api/#pagination). */
		after?: string;
		/** Specifies the number of objects to return per page. If there are multiple pages of results, the Link header contains a `next` link that you need to use as an opaque value (follow it, don't parse it). See [Pagination](/#pagination). */
		limit?: number;
		/** An optional query parameter to return the corresponding assigned [group](openapi/okta-management/management/group) or the group assignment metadata details in the `_embedded` property. */
		expand?: string;
	};
	'applicationGroups.unassign': {
		/** Application ID */
		appId: string;
		/** The `id` of the group */
		groupId: string;
	};
	'applicationGroups.update': {
		/** Application ID */
		appId: string;
		/** The `id` of the group */
		groupId: string;
		body?: Array<OktaJsonPatchOperationInput>;
	};
	'applicationInterclientTrustMappings.create': {
		/** Application ID */
		appId: string;
		/** App ID of the allowed app */
		id?: string;
	};
	'applicationInterclientTrustMappings.delete': {
		/** Application ID */
		appId: string;
		/** App ID of the allowed app instance to delete mapping from the target app. */
		allowedAppId: string;
	};
	'applicationInterclientTrustMappings.listInterclientAllowedApplications': {
		/** Application ID */
		appId: string;
	};
	'applicationInterclientTrustMappings.listInterclientTargetApplications': {
		/** Application ID */
		appId: string;
	};
	'applicationLogos.upload': {
		/** Application ID */
		appId: string;
		/** The image file containing the logo. The file must be in PNG, JPG, SVG, or GIF format, and less than one MB in size. For best results, use an image with a transparent background and a square dimension of 200 x 200 pixels to prevent upscaling. > **Notes:** > * Only SVG files encoded in UTF-8 are… */
		file: FileInput;
	};
	'applicationPolicies.assign': {
		/** Application ID */
		appId: string;
		/** `id` of the policy */
		policyId: string;
	};
	'applicationSSO.preview': {
		/** Application ID */
		appId: string;
		kid: string;
	};
	'applicationSSOCredentialKey.clone': {
		/** Application ID */
		appId: string;
		/** ID of the Key Credential for the application */
		keyId: string;
		/** Unique key of the target app */
		targetAid: string;
	};
	'applicationSSOCredentialKey.generateApplicationKey': {
		/** Application ID */
		appId: string;
		/** Expiry years of the application key credential */
		validityYears: number;
	};
	'applicationSSOCredentialKey.generateCsrForApplication': {
		/** Application ID */
		appId: string;
		subject?: OktaCsrMetadataSubjectInput;
		subjectAltNames?: OktaCsrMetadataSubjectAltNamesInput;
	};
	'applicationSSOCredentialKey.getApplicationKey': {
		/** Application ID */
		appId: string;
		/** ID of the Key Credential for the application */
		keyId: string;
	};
	'applicationSSOCredentialKey.getCsrForApplication': {
		/** Application ID */
		appId: string;
		/** `id` of the CSR */
		csrId: string;
	};
	'applicationSSOCredentialKey.listApplicationKeys': {
		/** Application ID */
		appId: string;
	};
	'applicationSSOCredentialKey.listCsrsForApplication': {
		/** Application ID */
		appId: string;
	};
	'applicationSSOCredentialKey.publish': {
		/** Application ID */
		appId: string;
		/** `id` of the CSR */
		csrId: string;
		/** The file to upload. */
		file: FileInput;
	};
	'applicationSSOCredentialKey.revoke': {
		/** Application ID */
		appId: string;
		/** `id` of the CSR */
		csrId: string;
	};
	'applicationSSOFederatedClaims.create': {
		/** Application ID */
		appId: string;
		/** The Okta Expression Language expression to be evaluated at runtime */
		expression?: string;
		/** The name of the claim to be used in the produced token */
		name?: string;
	};
	'applicationSSOFederatedClaims.delete': {
		/** Application ID */
		appId: string;
		/** The unique `id` of the federated claim */
		claimId: string;
	};
	'applicationSSOFederatedClaims.get': {
		/** Application ID */
		appId: string;
		/** The unique `id` of the federated claim */
		claimId: string;
	};
	'applicationSSOFederatedClaims.list': {
		/** Application ID */
		appId: string;
	};
	'applicationSSOFederatedClaims.replace': {
		/** Application ID */
		appId: string;
		/** The unique `id` of the federated claim */
		claimId: string;
		/** The Okta Expression Language expression to be evaluated at runtime */
		expression?: string;
		/** The name of the claim to be used in the produced token */
		name?: string;
	};
	'applicationSSOPublicKeys.activateOAuth2ClientJsonWebKey': {
		/** Application ID */
		appId: string;
		/** Unique `id` of the OAuth 2.0 client JSON Web Key */
		keyId: string;
	};
	'applicationSSOPublicKeys.activateOAuth2ClientSecret': {
		/** Application ID */
		appId: string;
		/** Unique `id` of the OAuth 2.0 client secret */
		secretId: string;
	};
	'applicationSSOPublicKeys.add': {
		/** Application ID */
		appId: string;
		alg?: string;
		/** Acceptable use of the JSON Web Key */
		use?: 'sig' | 'enc';
		/** Unique identifier of the JSON Web Key in the OAUth 2.0 client's JWKS */
		kid?: string | null;
		/** Status of the OAuth 2.0 client JSON Web Key */
		status?: 'ACTIVE' | 'INACTIVE';
		/** RSA key value (exponent) for key binding */
		e?: string;
		/** Cryptographic algorithm family for the certificate's key pair */
		kty?: 'RSA' | 'EC';
		/** RSA key value (modulus) for key binding */
		n?: string;
		/** The public x coordinate for the elliptic curve point */
		x?: string;
		/** The public y coordinate for the elliptic curve point */
		y?: string;
	};
	'applicationSSOPublicKeys.create': {
		/** Application ID */
		appId: string;
		/** The OAuth 2.0 client secret string */
		client_secret?: string;
		/** Status of the OAuth 2.0 client secret */
		status?: 'ACTIVE' | 'INACTIVE';
	};
	'applicationSSOPublicKeys.deactivateOAuth2ClientJsonWebKey': {
		/** Application ID */
		appId: string;
		/** Unique `id` of the OAuth 2.0 client JSON Web Key */
		keyId: string;
	};
	'applicationSSOPublicKeys.deactivateOAuth2ClientSecret': {
		/** Application ID */
		appId: string;
		/** Unique `id` of the OAuth 2.0 client secret */
		secretId: string;
	};
	'applicationSSOPublicKeys.delete': {
		/** Application ID */
		appId: string;
		/** Unique `id` of the OAuth 2.0 client secret */
		secretId: string;
	};
	'applicationSSOPublicKeys.deletejwk': {
		/** Application ID */
		appId: string;
		/** Unique `id` of the OAuth 2.0 client JSON Web Key */
		keyId: string;
	};
	'applicationSSOPublicKeys.getJwk': {
		/** Application ID */
		appId: string;
		/** Unique `id` of the OAuth 2.0 client JSON Web Key */
		keyId: string;
	};
	'applicationSSOPublicKeys.getOAuth2ClientSecret': {
		/** Application ID */
		appId: string;
		/** Unique `id` of the OAuth 2.0 client secret */
		secretId: string;
	};
	'applicationSSOPublicKeys.listJwk': {
		/** Application ID */
		appId: string;
	};
	'applicationSSOPublicKeys.listOAuth2ClientSecrets': {
		/** Application ID */
		appId: string;
	};
	'applicationTokens.deleteAll': {
		/** Application ID */
		appId: string;
	};
	'applicationTokens.get': {
		/** Application ID */
		appId: string;
		/** `id` of Token */
		tokenId: string;
		/** An optional parameter to return scope details in the `_embedded` property. Valid value: `scope` */
		expand?: string;
	};
	'applicationTokens.list': {
		/** Application ID */
		appId: string;
		/** An optional parameter to return scope details in the `_embedded` property. Valid value: `scope` */
		expand?: string;
		/** Specifies the pagination cursor for the next page of results. Treat this as an opaque value obtained through the next link relationship. See [Pagination](/#pagination). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
	};
	'applicationTokens.revoke': {
		/** Application ID */
		appId: string;
		/** `id` of Token */
		tokenId: string;
	};
	'applicationUsers.assign': {
		/** Application ID */
		appId: string;
		created?: OktaCreatedPropertyInput & OktaJsonValue;
		credentials?: OktaAppUserCredentialsInput;
		/** Unique identifier for the Okta user */
		id: string;
		lastUpdated?: OktaLastUpdatedPropertyInput & OktaJsonValue;
		profile?: OktaAppUserProfileInput;
		/** Indicates if the assignment is direct (`USER`) or by group membership (`GROUP`). If not specified, Okta tries to determine the scope based on the assignment type. */
		scope?: 'USER' | 'GROUP';
		status?: OktaAppUserStatusInput;
		syncState?: OktaAppUserSyncStateInput;
		_links?: OktaLinksAppAndUserInput;
	};
	'applicationUsers.get': {
		/** Application ID */
		appId: string;
		/** ID of an existing Okta user */
		userId: string;
		/** An optional query parameter to return the corresponding [User](/openapi/okta-management/management/tags/user) object in the `_embedded` property. Valid value: `user` */
		expand?: string;
	};
	'applicationUsers.list': {
		/** Application ID */
		appId: string;
		/** Specifies the pagination cursor for the next page of results. Treat this as an opaque value obtained through the next link relationship. See [Pagination](/#pagination). */
		after?: string;
		/** Specifies the number of objects to return per page. If there are multiple pages of results, the Link header contains a `next` link that you need to use as an opaque value (follow it, don't parse it). See [Pagination](/#pagination). */
		limit?: number;
		/** Specifies a filter for the list of application users returned based on their profile attributes. The value of `q` is matched against the beginning of the following profile attributes: `userName`, `firstName`, `lastName`, and `email`. This filter only supports the `startsWith` operation that… */
		q?: string;
		/** An optional query parameter to return the corresponding [User](/openapi/okta-management/management/tags/user) object in the `_embedded` property. Valid value: `user` */
		expand?: string;
	};
	'applicationUsers.unassign': {
		/** Application ID */
		appId: string;
		/** ID of an existing Okta user */
		userId: string;
		/** Sends a deactivation email to the administrator if `true` */
		sendEmail?: boolean;
	};
	'applicationUsers.update': {
		/** Application ID */
		appId: string;
		/** ID of an existing Okta user */
		userId: string;
		credentials?: OktaAppUserCredentialsInput;
		profile?: OktaAppUserProfileInput;
	};
	'applications.activate': {
		/** Application ID */
		appId: string;
	};
	'applications.create': {
		/** Executes activation lifecycle operation when creating the app */
		activate?: boolean;
		oktaaccessgatewayAgent?: string;
		accessibility?: OktaApplicationAccessibilityInput;
		expressConfiguration?: OktaApplicationExpressConfigurationInput;
		label: OktaApplicationLabelInput;
		licensing?: OktaApplicationLicensingInput;
		/** Contains any valid JSON schema for specifying properties that can be referenced from a request (only available to OAuth 2.0 client apps). For example, add an app manager contact email address or define an allowlist of groups that you can then reference using the Okta Expression Language… */
		profile?: Record<string, OktaJsonValue>;
		signOnMode: OktaApplicationSignOnModeInput;
		status?: OktaApplicationLifecycleStatusInput;
		universalLogout?: OktaApplicationUniversalLogoutInput;
		visibility?: OktaApplicationVisibilityInput;
		_links?: OktaApplicationLinksInput;
		credentials?:
			| OktaSchemeApplicationCredentialsInput
			| OktaApplicationCredentialsInput
			| OktaOAuthApplicationCredentialsInput;
		name?:
			| string
			| 'template_basic_auth'
			| 'bookmark'
			| 'template_swa'
			| 'template_swa3field'
			| 'oidc_client'
			| 'template_sps'
			| 'template_wsfed';
		settings?:
			| OktaAutoLoginApplicationSettingsInput
			| OktaBasicApplicationSettingsInput
			| OktaBookmarkApplicationSettingsInput
			| OktaSwaApplicationSettingsInput
			| OktaOpenIdConnectApplicationSettingsInput
			| OktaSaml11ApplicationSettingsInput
			| OktaSamlApplicationSettingsInput
			| OktaSecurePasswordStoreApplicationSettingsInput
			| OktaWsFederationApplicationSettingsInput;
	};
	'applications.deactivate': {
		/** Application ID */
		appId: string;
	};
	'applications.delete': {
		/** Application ID */
		appId: string;
	};
	'applications.get': {
		/** Application ID */
		appId: string;
		/** An optional query parameter to return the specified [Application User](/openapi/okta-management/management/tags/applicationusers) in the `_embedded` property. Valid value: `expand=user/{userId}` */
		expand?: string;
	};
	'applications.list': {
		/** Searches for apps with `name` or `label` properties that starts with the `q` value using the `startsWith` operation */
		q?: string;
		/** Specifies the [pagination](/#pagination) cursor for the next page of results. Treat this as an opaque value obtained through the `next` link relationship. */
		after?: string;
		/** Specifies whether to use query optimization. If you specify `useOptimization=true` in the request query, the response contains a subset of app instance properties. */
		useOptimization?: boolean;
		/** Specifies whether to include the VPN configuration for existing notifications in the result, regardless of whether VPN notifications are configured */
		alwaysIncludeVpnSettings?: boolean;
		/** Specifies the number of results per page */
		limit?: number;
		/** Filters apps with a supported expression for a subset of properties. Filtering supports the following limited number of properties: `id`, `status`, `credentials.signing.kid`, `settings.slo.enabled`, or `name`. See [Filter](https://developer.okta.com/docs/api/#filter). */
		filter?: string;
		/** An optional parameter used for link expansion to embed more resources in the response. Only supports `expand=user/{userId}` and must be used with the `user.id eq "{userId}"` filter query for the same user. Returns the assigned [application… */
		expand?: string;
		/** Specifies whether to include non-active, but not deleted apps in the results */
		includeNonDeleted?: boolean;
	};
	'applications.replace': {
		/** Application ID */
		appId: string;
		accessibility?: OktaApplicationAccessibilityInput;
		expressConfiguration?: OktaApplicationExpressConfigurationInput;
		label: OktaApplicationLabelInput;
		licensing?: OktaApplicationLicensingInput;
		/** Contains any valid JSON schema for specifying properties that can be referenced from a request (only available to OAuth 2.0 client apps). For example, add an app manager contact email address or define an allowlist of groups that you can then reference using the Okta Expression Language… */
		profile?: Record<string, OktaJsonValue>;
		signOnMode: OktaApplicationSignOnModeInput;
		status?: OktaApplicationLifecycleStatusInput;
		universalLogout?: OktaApplicationUniversalLogoutInput;
		visibility?: OktaApplicationVisibilityInput;
		_links?: OktaApplicationLinksInput;
		credentials?:
			| OktaSchemeApplicationCredentialsInput
			| OktaApplicationCredentialsInput
			| OktaOAuthApplicationCredentialsInput;
		name?:
			| string
			| 'template_basic_auth'
			| 'bookmark'
			| 'template_swa'
			| 'template_swa3field'
			| 'oidc_client'
			| 'template_sps'
			| 'template_wsfed';
		settings?:
			| OktaAutoLoginApplicationSettingsInput
			| OktaBasicApplicationSettingsInput
			| OktaBookmarkApplicationSettingsInput
			| OktaSwaApplicationSettingsInput
			| OktaOpenIdConnectApplicationSettingsInput
			| OktaSaml11ApplicationSettingsInput
			| OktaSamlApplicationSettingsInput
			| OktaSecurePasswordStoreApplicationSettingsInput
			| OktaWsFederationApplicationSettingsInput;
	};
	'associatedDomainCustomizations.getAllWellKnownURIs': {
		/** The ID of the brand */
		brandId: string;
		/** Specifies additional metadata to include in the response */
		expand?: Array<
			'all' | 'apple-app-site-association' | 'assetlinks.json' | 'webauthn'
		>;
	};
	'associatedDomainCustomizations.getAppleAppSiteAssociationWellKnownURI': Record<
		string,
		never
	>;
	'associatedDomainCustomizations.getAssetLinksWellKnownURI': Record<
		string,
		never
	>;
	'associatedDomainCustomizations.getBrandWellKnownURI': {
		/** The ID of the brand */
		brandId: string;
		/** The path of the well-known URI */
		path: 'apple-app-site-association' | 'assetlinks.json' | 'webauthn';
	};
	'associatedDomainCustomizations.getRootBrandWellKnownURI': {
		/** The ID of the brand */
		brandId: string;
		/** The path of the well-known URI */
		path: 'apple-app-site-association' | 'assetlinks.json' | 'webauthn';
		/** Specifies additional metadata to include in the response */
		expand?: Array<'customized'>;
	};
	'associatedDomainCustomizations.getWebAuthnWellKnownURI': Record<
		string,
		never
	>;
	'associatedDomainCustomizations.replace': {
		/** The ID of the brand */
		brandId: string;
		/** The path of the well-known URI */
		path: 'apple-app-site-association' | 'assetlinks.json' | 'webauthn';
		/** The well-known URI content in JSON object format */
		representation: Record<string, OktaJsonValue>;
	};
	'attackProtection.getAuthenticatorSettings': Record<string, never>;
	'attackProtection.getUserLockoutSettings': Record<string, never>;
	'attackProtection.replaceAuthenticatorSettings': {
		/** If true, requires users to verify a possession factor before verifying a knowledge factor when the assurance requires two-factor authentication (2FA). */
		verifyKnowledgeSecondWhen2faRequired?: boolean;
	};
	'attackProtection.replaceUserLockoutSettings': {
		/** Prevents brute-force lockout from unknown devices for the password authenticator. */
		preventBruteForceLockoutFromUnknownDevices?: boolean;
	};
	'authenticator.activateAuthenticator': {
		/** `id` of the authenticator */
		authenticatorId: string;
	};
	'authenticator.activateAuthenticatorMethod': {
		/** `id` of the authenticator */
		authenticatorId: string;
		/** Type of authenticator method */
		methodType: OktaAuthenticatorMethodTypeInput;
	};
	'authenticator.createAuthenticator': {
		/** Whether to execute the activation lifecycle operation when Okta creates the authenticator */
		activate?: boolean;
		/** The description of the authenticator. This setting is only available for the `webauthn` authenticator type (Passkeys). */
		description?: string;
		key?: OktaAuthenticatorKeyEnumInput;
		/** Display name of the authenticator */
		name?: string;
		status?: OktaLifecycleStatusInput & OktaJsonValue;
		type?: OktaAuthenticatorTypeInput;
		/** Link relations for this object */
		_links?: OktaAuthenticatorLinksInput;
	};
	'authenticator.createCustomAAGUID': {
		/** `id` of the authenticator */
		authenticatorId: string;
		/** An Authenticator Attestation Global Unique Identifier (AAGUID) is a 128-bit identifier indicating the model. */
		aaguid?: string;
		attestationRootCertificates?: OktaAttestationRootCertificatesRequestInput;
		authenticatorCharacteristics?: OktaAAGUIDAuthenticatorCharacteristicsInput;
	};
	'authenticator.deactivateAuthenticator': {
		/** `id` of the authenticator */
		authenticatorId: string;
	};
	'authenticator.deactivateAuthenticatorMethod': {
		/** `id` of the authenticator */
		authenticatorId: string;
		/** Type of authenticator method */
		methodType: OktaAuthenticatorMethodTypeInput;
	};
	'authenticator.delete': {
		/** `id` of the authenticator */
		authenticatorId: string;
		/** Unique ID of a custom AAGUID */
		aaguid: string;
	};
	'authenticator.getAuthenticator': {
		/** `id` of the authenticator */
		authenticatorId: string;
	};
	'authenticator.getAuthenticatorMethod': {
		/** `id` of the authenticator */
		authenticatorId: string;
		/** Type of authenticator method */
		methodType: OktaAuthenticatorMethodTypeInput;
	};
	'authenticator.getCustomAAGUID': {
		/** `id` of the authenticator */
		authenticatorId: string;
		/** Unique ID of a custom AAGUID */
		aaguid: string;
	};
	'authenticator.getWellKnownAppAuthenticatorConfiguration': {
		/** Filters app authenticator configurations by `oauthClientId` */
		oauthClientId: string;
	};
	'authenticator.listAllCustomAAGUIDs': {
		/** `id` of the authenticator */
		authenticatorId: string;
	};
	'authenticator.listAuthenticatorMethods': {
		/** `id` of the authenticator */
		authenticatorId: string;
	};
	'authenticator.listAuthenticators': Record<string, never>;
	'authenticator.replaceAuthenticator': {
		/** `id` of the authenticator */
		authenticatorId: string;
		/** The description of the authenticator. This setting is only available for the `webauthn` authenticator type (Passkeys). */
		description?: string;
		key?: OktaAuthenticatorKeyEnumInput;
		/** Display name of the authenticator */
		name?: string;
		status?: OktaLifecycleStatusInput & OktaJsonValue;
		type?: OktaAuthenticatorTypeInput;
		/** Link relations for this object */
		_links?: OktaAuthenticatorLinksInput;
	};
	'authenticator.replaceAuthenticatorMethod': {
		/** `id` of the authenticator */
		authenticatorId: string;
		/** Type of authenticator method */
		methodType: OktaAuthenticatorMethodTypeInput;
		status?: OktaJsonValue & OktaLifecycleStatusInput;
		type?: OktaAuthenticatorMethodTypeInput;
		_links?: OktaLinksSelfAndLifecycleInput;
		settings?:
			| {
					algorithms?: Array<OktaAuthenticatorMethodAlgorithmInput>;
					keyProtection?: OktaPushMethodKeyProtectionInput;
					transactionTypes?: Array<OktaAuthenticatorMethodTransactionTypeInput>;
			  }
			| {
					algorithms?: Array<OktaAuthenticatorMethodAlgorithmInput>;
					keyProtection?: OktaPushMethodKeyProtectionInput;
					showSignInWithOV?: OktaShowSignInWithOVInput;
			  }
			| {
					timeIntervalInSeconds?: OktaOtpTotpTimeIntervalInSecondsInput;
					encoding?: OktaOtpTotpEncodingInput;
					algorithm?: OktaOtpTotpAlgorithmInput;
					passCodeLength?: OktaOtpTotpPassCodeLengthInput;
			  }
			| {
					/** The FIDO2 Authenticator Attestation Global Unique Identifiers (AAGUID) groups available to the Passkey (FIDO2 WebAuthn) authenticator */
					aaguidGroups?: Array<OktaAAGUIDGroupObjectInput>;
					userVerification?: OktaUserVerificationEnumEnrollmentInput;
					userVerificationForVerify?: OktaUserVerificationEnumForVerifyInput;
					attachment?: OktaWebAuthnAttachmentEnumInput;
					rpId?: OktaWebAuthnRpIdInput;
					enableAutofillUI?: OktaWebAuthnSettingEnableAutofillUIInput;
					residentKeyRequirement?: OktaWebAuthnSettingResidentKeyRequirementInput;
					showSignInWithAPasskeyButton?: OktaWebAuthnSettingShowSignInWithAPasskeyButtonInput;
					certBasedAttestationValidation?: OktaWebAuthnSettingCertBasedAttestationValidationInput;
					hardwareProtected?: OktaWebAuthnSettingHardwareProtectedInput;
					fipsCompliant?: OktaWebAuthnSettingFipsCompliantInput;
					allowSyncablePasskeys?: OktaWebAuthnSettingAllowSyncablePasskeysInput;
			  };
		verifiableProperties?: Array<OktaAuthenticatorMethodPropertyInput>;
		/** The number of acceptable adjacent intervals, also known as the clock drift interval. This setting allows you to build in tolerance for any time difference between the token and the server. For example, with a `timeIntervalInSeconds` of 60 seconds and an `acceptableAdjacentIntervals` value of 5,… */
		acceptableAdjacentIntervals?: number;
		algorithm?: OktaOtpTotpAlgorithmInput;
		encoding?: OktaOtpTotpEncodingInput;
		/** The `id` value of the factor profile */
		factorProfileId?: string;
		passCodeLength?: OktaOtpTotpPassCodeLengthInput;
		protocol?: OktaOtpProtocolInput;
		timeIntervalInSeconds?: OktaOtpTotpTimeIntervalInSecondsInput;
	};
	'authenticator.replaceCustomAAGUID': {
		/** `id` of the authenticator */
		authenticatorId: string;
		/** Unique ID of a custom AAGUID */
		aaguid: string;
		attestationRootCertificates?: OktaAttestationRootCertificatesRequestInput;
		authenticatorCharacteristics?: OktaAAGUIDAuthenticatorCharacteristicsInput;
		/** The product name associated with this AAGUID. */
		name?: string;
	};
	'authenticator.update': {
		/** `id` of the authenticator */
		authenticatorId: string;
		/** Unique ID of a custom AAGUID */
		aaguid: string;
		attestationRootCertificates?: OktaAttestationRootCertificatesRequestInput;
		authenticatorCharacteristics?: OktaAAGUIDAuthenticatorCharacteristicsInput;
		/** The product name associated with this AAGUID. */
		name?: string;
	};
	'authenticator.verify': {
		/** `id` of the authenticator */
		authenticatorId: string;
		/** Type of authenticator method */
		webAuthnMethodType: OktaAuthenticatorMethodTypeWebAuthnInput;
	};
	'authorizationServer.activate': {
		/** `id` of the Authorization Server */
		authServerId: string;
	};
	'authorizationServer.create': {
		accessTokenEncryptedResponseAlgorithm?: OktaAccessTokenKeyEncryptionAlgorithmInput;
		/** The recipients that the tokens are intended for. This becomes the `aud` claim in an access token. Okta currently supports only one audience. */
		audiences?: Array<string>;
		credentials?: OktaAuthorizationServerCredentialsInput;
		/** The description of the custom authorization server */
		description?: string;
		/** The complete URL for the custom authorization server. This becomes the `iss` claim in an access token. */
		issuer?: string;
		/** Indicates which value is specified in the issuer of the tokens that a custom authorization server returns: the Okta org domain URL or a custom domain URL. `issuerMode` is visible if you have a custom URL domain configured or the Dynamic Issuer Mode feature enabled. If you have a custom URL… */
		issuerMode?: string;
		jwks?: OktaResourceServerJsonWebKeysInput;
		/** URL string that references a JSON Web Key Set for encrypting JWTs minted by the custom authorization server */
		jwks_uri?: string;
		/** The name of the custom authorization server */
		name?: string;
		status?: OktaLifecycleStatusInput;
		_links?: OktaAuthServerLinksInput;
	};
	'authorizationServer.deactivate': {
		/** `id` of the Authorization Server */
		authServerId: string;
	};
	'authorizationServer.delete': {
		/** `id` of the Authorization Server */
		authServerId: string;
	};
	'authorizationServer.get': {
		/** `id` of the Authorization Server */
		authServerId: string;
	};
	'authorizationServer.list': {
		/** Searches the `name` and `audiences` of authorization servers for matching values */
		q?: string;
		/** Specifies the number of authorization server results on a page. Maximum value: 200 */
		limit?: number;
		/** Specifies the pagination cursor for the next page of authorization servers. Treat as an opaque value and obtain through the next link relationship. */
		after?: string;
	};
	'authorizationServer.replace': {
		/** `id` of the Authorization Server */
		authServerId: string;
		accessTokenEncryptedResponseAlgorithm?: OktaAccessTokenKeyEncryptionAlgorithmInput;
		/** The recipients that the tokens are intended for. This becomes the `aud` claim in an access token. Okta currently supports only one audience. */
		audiences?: Array<string>;
		credentials?: OktaAuthorizationServerCredentialsInput;
		/** The description of the custom authorization server */
		description?: string;
		/** The complete URL for the custom authorization server. This becomes the `iss` claim in an access token. */
		issuer?: string;
		/** Indicates which value is specified in the issuer of the tokens that a custom authorization server returns: the Okta org domain URL or a custom domain URL. `issuerMode` is visible if you have a custom URL domain configured or the Dynamic Issuer Mode feature enabled. If you have a custom URL… */
		issuerMode?: string;
		jwks?: OktaResourceServerJsonWebKeysInput;
		/** URL string that references a JSON Web Key Set for encrypting JWTs minted by the custom authorization server */
		jwks_uri?: string;
		/** The name of the custom authorization server */
		name?: string;
		status?: OktaLifecycleStatusInput;
		_links?: OktaAuthServerLinksInput;
	};
	'authorizationServerAssoc.create': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** A list of the authorization server IDs */
		trusted?: Array<string>;
	};
	'authorizationServerAssoc.delete': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of the associated Authorization Server */
		associatedServerId: string;
	};
	'authorizationServerAssoc.list': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** Searches trusted authorization servers when `true` or searches untrusted authorization servers when `false` */
		trusted?: boolean;
		/** Searches for the name or audience of the associated authorization servers */
		q?: string;
		/** Specifies the number of results for a page */
		limit?: number;
		/** Specifies the pagination cursor for the next page of the associated authorization servers */
		after?: string;
	};
	'authorizationServerClaims.create': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** Specifies whether to include Claims in the token. The value is always `TRUE` for access token Claims. If the value is set to `FALSE` for an ID token claim, the Claim isn't included in the ID token when the token is requested with the access token or with the `authorization_code`. The client… */
		alwaysIncludeInToken?: boolean;
		claimType?: OktaOAuth2ClaimTypeInput;
		conditions?: OktaOAuth2ClaimConditionsInput;
		group_filter_type?: OktaOAuth2ClaimGroupFilterTypeInput;
		/** Name of the Claim */
		name?: string;
		status?: OktaLifecycleStatusInput;
		/** When `true`, indicates that Okta created the Claim */
		system?: boolean;
		/** Specifies the value of the Claim. This value must be a string literal if `valueType` is `GROUPS`, and the string literal is matched with the selected `group_filter_type`. The value must be an Okta EL expression if `valueType` is `EXPRESSION`. */
		value?: string;
		valueType?: OktaOAuth2ClaimValueTypeInput;
		_links?: OktaLinksSelfInput;
	};
	'authorizationServerClaims.delete': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of Claim */
		claimId: string;
	};
	'authorizationServerClaims.get': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of Claim */
		claimId: string;
	};
	'authorizationServerClaims.list': {
		/** `id` of the Authorization Server */
		authServerId: string;
	};
	'authorizationServerClaims.replace': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of Claim */
		claimId: string;
		/** Specifies whether to include Claims in the token. The value is always `TRUE` for access token Claims. If the value is set to `FALSE` for an ID token claim, the Claim isn't included in the ID token when the token is requested with the access token or with the `authorization_code`. The client… */
		alwaysIncludeInToken?: boolean;
		claimType?: OktaOAuth2ClaimTypeInput;
		conditions?: OktaOAuth2ClaimConditionsInput;
		group_filter_type?: OktaOAuth2ClaimGroupFilterTypeInput;
		/** Name of the Claim */
		name?: string;
		status?: OktaLifecycleStatusInput;
		/** When `true`, indicates that Okta created the Claim */
		system?: boolean;
		/** Specifies the value of the Claim. This value must be a string literal if `valueType` is `GROUPS`, and the string literal is matched with the selected `group_filter_type`. The value must be an Okta EL expression if `valueType` is `EXPRESSION`. */
		value?: string;
		valueType?: OktaOAuth2ClaimValueTypeInput;
		_links?: OktaLinksSelfInput;
	};
	'authorizationServerClients.deleteAll': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `client_id` of the app */
		clientId: string;
	};
	'authorizationServerClients.get': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `client_id` of the app */
		clientId: string;
		/** `id` of Token */
		tokenId: string;
		/** Valid value: `scope`. If specified, scope details are included in the `_embedded` attribute. */
		expand?: string;
	};
	'authorizationServerClients.listOAuth2ClientsForAuthorizationServer': {
		/** `id` of the Authorization Server */
		authServerId: string;
	};
	'authorizationServerClients.listRefreshTokensForAuthorizationServerAndClient': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `client_id` of the app */
		clientId: string;
		/** Valid value: `scope`. If specified, scope details are included in the `_embedded` attribute. */
		expand?: string;
		/** Specifies the pagination cursor for the next page of tokens */
		after?: string;
		/** The maximum number of tokens to return (maximum 200) */
		limit?: number;
	};
	'authorizationServerClients.revoke': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `client_id` of the app */
		clientId: string;
		/** `id` of Token */
		tokenId: string;
	};
	'authorizationServerKeys.get': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of the certificate key */
		keyId: string;
	};
	'authorizationServerKeys.list': {
		/** `id` of the Authorization Server */
		authServerId: string;
	};
	'authorizationServerKeys.rotate': {
		/** `id` of the Authorization Server */
		authServerId: string;
		use?: OktaJwkUseTypeInput;
	};
	'authorizationServerPolicies.activate': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of the policy */
		policyId: string;
	};
	'authorizationServerPolicies.create': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** ID of the Policy */
		id?: string;
		/** Indicates that the Policy is an authorization server Policy */
		type?: 'OAUTH_AUTHORIZATION_POLICY';
		/** Name of the Policy */
		name?: string;
		conditions?: OktaAuthorizationServerPolicyConditionsInput;
		/** Description of the Policy */
		description?: string;
		/** Specifies the order in which this Policy is evaluated in relation to the other Policies in a custom authorization server */
		priority?: number;
		/** Specifies whether requests have access to this Policy */
		status?: 'ACTIVE' | 'INACTIVE';
		/** Specifies whether Okta created this Policy */
		system?: boolean;
		_links?: OktaLinksSelfAndLifecycleInput & {
			rules?: OktaJsonValue & OktaHrefObjectInput;
		};
	};
	'authorizationServerPolicies.deactivate': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of the policy */
		policyId: string;
	};
	'authorizationServerPolicies.delete': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of the policy */
		policyId: string;
	};
	'authorizationServerPolicies.get': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of the policy */
		policyId: string;
	};
	'authorizationServerPolicies.list': {
		/** `id` of the Authorization Server */
		authServerId: string;
	};
	'authorizationServerPolicies.replace': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of the policy */
		policyId: string;
		/** ID of the Policy */
		id?: string;
		/** Indicates that the Policy is an authorization server Policy */
		type?: 'OAUTH_AUTHORIZATION_POLICY';
		/** Name of the Policy */
		name?: string;
		conditions?: OktaAuthorizationServerPolicyConditionsInput;
		/** Description of the Policy */
		description?: string;
		/** Specifies the order in which this Policy is evaluated in relation to the other Policies in a custom authorization server */
		priority?: number;
		/** Specifies whether requests have access to this Policy */
		status?: 'ACTIVE' | 'INACTIVE';
		/** Specifies whether Okta created this Policy */
		system?: boolean;
		_links?: OktaLinksSelfAndLifecycleInput & {
			rules?: OktaJsonValue & OktaHrefObjectInput;
		};
	};
	'authorizationServerRules.activate': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of the policy */
		policyId: string;
		/** `id` of the policy rule */
		ruleId: string;
	};
	'authorizationServerRules.create': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of the policy */
		policyId: string;
		actions?: OktaAuthorizationServerPolicyRuleActionsInput;
		conditions: OktaAuthorizationServerPolicyRuleConditionsInput;
		/** Name of the rule */
		name: string;
		/** Priority of the rule */
		priority?: number;
		/** Status of the rule */
		status?: 'ACTIVE' | 'INACTIVE';
		/** Set to `true` for system rules. You can't delete system rules. */
		system?: boolean;
		/** Rule type */
		type: 'RESOURCE_ACCESS';
		_links?: OktaLinksSelfAndLifecycleInput;
	};
	'authorizationServerRules.deactivate': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of the policy */
		policyId: string;
		/** `id` of the policy rule */
		ruleId: string;
	};
	'authorizationServerRules.delete': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of the policy */
		policyId: string;
		/** `id` of the policy rule */
		ruleId: string;
	};
	'authorizationServerRules.get': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of the policy */
		policyId: string;
		/** `id` of the policy rule */
		ruleId: string;
	};
	'authorizationServerRules.list': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of the policy */
		policyId: string;
	};
	'authorizationServerRules.replace': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of the policy */
		policyId: string;
		/** `id` of the policy rule */
		ruleId: string;
		actions?: OktaAuthorizationServerPolicyRuleActionsInput;
		conditions: OktaAuthorizationServerPolicyRuleConditionsInput;
		/** Name of the rule */
		name: string;
		/** Priority of the rule */
		priority?: number;
		/** Status of the rule */
		status?: 'ACTIVE' | 'INACTIVE';
		/** Set to `true` for system rules. You can't delete system rules. */
		system?: boolean;
		/** Rule type */
		type: 'RESOURCE_ACCESS';
		_links?: OktaLinksSelfAndLifecycleInput;
	};
	'authorizationServerScopes.create': {
		/** `id` of the Authorization Server */
		authServerId: string;
		consent?: OktaOAuth2ScopeConsentTypeInput;
		/** Indicates if this Scope is a default scope */
		default?: boolean;
		/** Description of the Scope */
		description?: string;
		/** Name of the end user displayed in a consent dialog */
		displayName?: string;
		metadataPublish?: OktaOAuth2ScopeMetadataPublishInput;
		/** Scope name */
		name: string;
		/** Indicates whether the Scope is optional. When set to `true`, the user can skip consent for the scope. */
		optional?: boolean;
		/** Indicates if Okta created the Scope */
		system?: boolean;
		_links?: OktaLinksSelfInput;
	};
	'authorizationServerScopes.delete': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of Scope */
		scopeId: string;
	};
	'authorizationServerScopes.get': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of Scope */
		scopeId: string;
	};
	'authorizationServerScopes.list': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** Searches the `name` of Custom Token Scopes for matching values */
		q?: string;
		/** Filter expression for Custom Token Scopes */
		filter?: string;
		/** Specifies the pagination cursor for the next page of scopes. Treat the after cursor as an opaque value and obtain it through the next link relationship. See [Pagination](https://developer.okta.com/docs/api/#pagination). */
		after?: string;
		/** Specifies the number of objects to return per page. If there are multiple pages of results, the Link header contains a `next` link that you need to use as an opaque value (follow it, don't parse it). See [Pagination](https://developer.okta.com/docs/api/#pagination). */
		limit?: number;
	};
	'authorizationServerScopes.replace': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** `id` of Scope */
		scopeId: string;
		consent?: OktaOAuth2ScopeConsentTypeInput;
		/** Indicates if this Scope is a default scope */
		default?: boolean;
		/** Description of the Scope */
		description?: string;
		/** Name of the end user displayed in a consent dialog */
		displayName?: string;
		metadataPublish?: OktaOAuth2ScopeMetadataPublishInput;
		/** Scope name */
		name: string;
		/** Indicates whether the Scope is optional. When set to `true`, the user can skip consent for the scope. */
		optional?: boolean;
		/** Indicates if Okta created the Scope */
		system?: boolean;
		_links?: OktaLinksSelfInput;
	};
	'behavior.activate': {
		/** ID of the Behavior Detection Rule */
		behaviorId: string;
	};
	'behavior.create': {
		/** Name of the Behavior Detection Rule */
		name: string;
		status?: OktaLifecycleStatusInput;
		type: OktaBehaviorRuleTypeInput;
		_link?: OktaLinksSelfInput;
		settings?:
			| OktaBehaviorRuleSettingsAnomalousLocationInput
			| OktaBehaviorRuleSettingsAnomalousIPInput
			| OktaBehaviorRuleSettingsAnomalousDeviceInput
			| OktaBehaviorRuleSettingsVelocityInput
			| OktaBehaviorRuleSettingsAnomalousASNInput;
	};
	'behavior.deactivate': {
		/** ID of the Behavior Detection Rule */
		behaviorId: string;
	};
	'behavior.delete': {
		/** ID of the Behavior Detection Rule */
		behaviorId: string;
	};
	'behavior.get': {
		/** ID of the Behavior Detection Rule */
		behaviorId: string;
	};
	'behavior.list': Record<string, never>;
	'behavior.replace': {
		/** ID of the Behavior Detection Rule */
		behaviorId: string;
		/** Name of the Behavior Detection Rule */
		name: string;
		status?: OktaLifecycleStatusInput;
		type: OktaBehaviorRuleTypeInput;
		_link?: OktaLinksSelfInput;
		settings?:
			| OktaBehaviorRuleSettingsAnomalousLocationInput
			| OktaBehaviorRuleSettingsAnomalousIPInput
			| OktaBehaviorRuleSettingsAnomalousDeviceInput
			| OktaBehaviorRuleSettingsVelocityInput
			| OktaBehaviorRuleSettingsAnomalousASNInput;
	};
	'botProtection.get': Record<string, never>;
	'botProtection.update': {
		enforcementType?: OktaBotProtectionEnforcementTypeInput;
		level: OktaBotProtectionLevelInput;
		mode: OktaBotProtectionModeInput;
		/** An array of authentication flows that have bot protection enabled */
		supportedFlows?: Array<OktaBotProtectionSupportedFlowInput>;
		_links?: OktaLinksSelfInput;
	};
	'brands.create': {
		/** The name of the brand > **Note:** You can't use the reserved `DRAPP_DOMAIN_BRAND` name. */
		name: string;
	};
	'brands.delete': {
		/** The ID of the brand */
		brandId: string;
	};
	'brands.get': {
		/** The ID of the brand */
		brandId: string;
		/** Specifies additional metadata to be included in the response */
		expand?: Array<'themes' | 'domains' | 'emailDomain'>;
	};
	'brands.listBrandDomains': {
		/** The ID of the brand */
		brandId: string;
	};
	'brands.listBrands': {
		/** Specifies additional metadata to be included in the response */
		expand?: Array<'themes' | 'domains' | 'emailDomain'>;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
		/** Searches the records for matching value */
		q?: string;
	};
	'brands.replace': {
		/** The ID of the brand */
		brandId: string;
		/** Consent for updating the custom privacy URL. Not required when resetting the URL. */
		agreeToCustomPrivacyPolicy?: boolean;
		/** Custom privacy policy URL */
		customPrivacyPolicyUrl?: string;
		defaultApp?: OktaDefaultAppInput;
		/** The ID of the email domain */
		emailDomainId?: string;
		locale?: OktaLanguageInput;
		/** The name of the brand > **Note:** You can't use the reserved `DRAPP_DOMAIN_BRAND` name. */
		name: string;
		/** Removes "Powered by Okta" from the sign-in page in redirect authentication deployments, and "© [current year] Okta, Inc." from the Okta End-User Dashboard */
		removePoweredByOkta?: boolean;
	};
	'captcha.create': {
		/** The name of the CAPTCHA instance */
		name?: string;
		/** The secret key issued from the CAPTCHA provider to perform server-side validation for a CAPTCHA token */
		secretKey?: string;
		/** The site key issued from the CAPTCHA provider to render a CAPTCHA on a page */
		siteKey?: string;
		type?: OktaCAPTCHATypeInput;
		_links?: OktaLinksSelfInput;
	};
	'captcha.deleteCaptchaInstance': {
		/** The unique key used to identify your CAPTCHA instance */
		captchaId: string;
	};
	'captcha.deleteOrgCaptchaSettings': Record<string, never>;
	'captcha.getCaptchaInstance': {
		/** The unique key used to identify your CAPTCHA instance */
		captchaId: string;
	};
	'captcha.getOrgCaptchaSettings': Record<string, never>;
	'captcha.list': Record<string, never>;
	'captcha.replace': {
		/** The unique key used to identify your CAPTCHA instance */
		captchaId: string;
		/** The name of the CAPTCHA instance */
		name?: string;
		/** The secret key issued from the CAPTCHA provider to perform server-side validation for a CAPTCHA token */
		secretKey?: string;
		/** The site key issued from the CAPTCHA provider to render a CAPTCHA on a page */
		siteKey?: string;
		type?: OktaCAPTCHATypeInput;
		_links?: OktaLinksSelfInput;
	};
	'captcha.replaces': {
		/** The unique key of the associated CAPTCHA instance */
		captchaId?: string;
		/** An array of pages that have CAPTCHA enabled */
		enabledPages?: Array<OktaEnabledPagesTypeInput>;
	};
	'captcha.update': {
		/** The unique key used to identify your CAPTCHA instance */
		captchaId: string;
		/** The name of the CAPTCHA instance */
		name?: string;
		/** The secret key issued from the CAPTCHA provider to perform server-side validation for a CAPTCHA token */
		secretKey?: string;
		/** The site key issued from the CAPTCHA provider to render a CAPTCHA on a page */
		siteKey?: string;
		type?: OktaCAPTCHATypeInput;
		_links?: OktaLinksSelfInput;
	};
	'customDomain.create': {
		certificateSourceType: OktaDomainCertificateSourceTypeInput;
		/** Custom domain name > **Note:** You can't use the reserved `drapp.{yourOrgSubDomain}.okta.com` domain. */
		domain: string;
	};
	'customDomain.delete': {
		/** `id` of the Domain */
		domainId: string;
	};
	'customDomain.get': {
		/** `id` of the Domain */
		domainId: string;
	};
	'customDomain.list': Record<string, never>;
	'customDomain.replace': {
		/** `id` of the Domain */
		domainId: string;
		/** The `id` of the brand used to replace the existing brand. */
		brandId: string;
	};
	'customDomain.upsert': {
		/** `id` of the Domain */
		domainId: string;
		/** Certificate content */
		certificate: string;
		/** Certificate chain */
		certificateChain: string;
		/** Certificate private key */
		privateKey: string;
		type: OktaDomainCertificateTypeInput;
	};
	'customDomain.verify': {
		/** `id` of the Domain */
		domainId: string;
	};
	'customPages.deleteCustomizedErrorPage': {
		/** The ID of the brand */
		brandId: string;
	};
	'customPages.deleteCustomizedSignInPage': {
		/** The ID of the brand */
		brandId: string;
	};
	'customPages.deletePreviewErrorPage': {
		/** The ID of the brand */
		brandId: string;
	};
	'customPages.deletePreviewSignInPage': {
		/** The ID of the brand */
		brandId: string;
	};
	'customPages.getCustomizedErrorPage': {
		/** The ID of the brand */
		brandId: string;
	};
	'customPages.getCustomizedSignInPage': {
		/** The ID of the brand */
		brandId: string;
	};
	'customPages.getDefaultErrorPage': {
		/** The ID of the brand */
		brandId: string;
	};
	'customPages.getDefaultSignInPage': {
		/** The ID of the brand */
		brandId: string;
	};
	'customPages.getErrorPage': {
		/** The ID of the brand */
		brandId: string;
		/** Specifies additional metadata to be included in the response */
		expand?: Array<
			'default' | 'customized' | 'customizedUrl' | 'preview' | 'previewUrl'
		>;
	};
	'customPages.getPreviewErrorPage': {
		/** The ID of the brand */
		brandId: string;
	};
	'customPages.getPreviewSignInPage': {
		/** The ID of the brand */
		brandId: string;
	};
	'customPages.getSignInPage': {
		/** The ID of the brand */
		brandId: string;
		/** Specifies additional metadata to be included in the response */
		expand?: Array<
			'default' | 'customized' | 'customizedUrl' | 'preview' | 'previewUrl'
		>;
	};
	'customPages.getSignOutPageSettings': {
		/** The ID of the brand */
		brandId: string;
	};
	'customPages.list': {
		/** The ID of the brand */
		brandId: string;
	};
	'customPages.replaceCustomizedErrorPage': {
		/** The ID of the brand */
		brandId: string;
		/** The HTML for the page */
		pageContent?: string;
		contentSecurityPolicySetting?: OktaContentSecurityPolicySettingInput;
	};
	'customPages.replaceCustomizedSignInPage': {
		/** The ID of the brand */
		brandId: string;
		/** The HTML for the page */
		pageContent?: string;
		contentSecurityPolicySetting?: OktaContentSecurityPolicySettingInput;
		widgetConfiguration?: OktaWidgetConfigurationInput;
		widgetCustomizations?: {
			/** The label for the sign in widget */
			signInLabel?: string;
			/** The label for the username field */
			usernameLabel?: string;
			/** The label for the username information tip */
			usernameInfoTip?: string;
			/** The label for the password field */
			passwordLabel?: string;
			/** The label for the password information tip */
			passwordInfoTip?: string;
			/** Allows users to see their passwords as they type */
			showPasswordVisibilityToggle?: boolean;
			/** Allows the user's identifier to appear on authentication and enrollment pages */
			showUserIdentifier?: boolean;
			/** The label for the forgot password page */
			forgotPasswordLabel?: string;
			/** The forgot password URL */
			forgotPasswordUrl?: string;
			/** The label for the unlock account link */
			unlockAccountLabel?: string;
			/** The unlock account URL */
			unlockAccountUrl?: string;
			/** The label for the help link */
			helpLabel?: string;
			/** The help link URL */
			helpUrl?: string;
			/** The label for the first custom link */
			customLink1Label?: string;
			/** The URL for the first custom link */
			customLink1Url?: string;
			/** The label for the second custom link */
			customLink2Label?: string;
			/** The URL for the second custom link */
			customLink2Url?: string;
			/** The label for the authenticator page custom link */
			authenticatorPageCustomLinkLabel?: string;
			/** The URL for the authenticator page custom link */
			authenticatorPageCustomLinkUrl?: string;
			/** The label for the username field in the classic recovery flow */
			classicRecoveryFlowEmailOrUsernameLabel?: string;
			widgetGeneration?: OktaWidgetGenerationInput;
			postAuthKeepMeSignedInPrompt?: OktaPostAuthKeepMeSignedInPromptInput;
			/** The title of the footer link on the sign-in page. Only applicable for Classic Engine orgs. */
			classicFooterHelpTitle?: string;
			gracePeriodRequiredSoon?: OktaGracePeriodRequiredSoonInput;
		};
		widgetVersion?: OktaVersionInput;
	};
	'customPages.replacePreviewErrorPage': {
		/** The ID of the brand */
		brandId: string;
		/** The HTML for the page */
		pageContent?: string;
		contentSecurityPolicySetting?: OktaContentSecurityPolicySettingInput;
	};
	'customPages.replacePreviewSignInPage': {
		/** The ID of the brand */
		brandId: string;
		/** The HTML for the page */
		pageContent?: string;
		contentSecurityPolicySetting?: OktaContentSecurityPolicySettingInput;
		widgetConfiguration?: OktaWidgetConfigurationInput;
		widgetCustomizations?: {
			/** The label for the sign in widget */
			signInLabel?: string;
			/** The label for the username field */
			usernameLabel?: string;
			/** The label for the username information tip */
			usernameInfoTip?: string;
			/** The label for the password field */
			passwordLabel?: string;
			/** The label for the password information tip */
			passwordInfoTip?: string;
			/** Allows users to see their passwords as they type */
			showPasswordVisibilityToggle?: boolean;
			/** Allows the user's identifier to appear on authentication and enrollment pages */
			showUserIdentifier?: boolean;
			/** The label for the forgot password page */
			forgotPasswordLabel?: string;
			/** The forgot password URL */
			forgotPasswordUrl?: string;
			/** The label for the unlock account link */
			unlockAccountLabel?: string;
			/** The unlock account URL */
			unlockAccountUrl?: string;
			/** The label for the help link */
			helpLabel?: string;
			/** The help link URL */
			helpUrl?: string;
			/** The label for the first custom link */
			customLink1Label?: string;
			/** The URL for the first custom link */
			customLink1Url?: string;
			/** The label for the second custom link */
			customLink2Label?: string;
			/** The URL for the second custom link */
			customLink2Url?: string;
			/** The label for the authenticator page custom link */
			authenticatorPageCustomLinkLabel?: string;
			/** The URL for the authenticator page custom link */
			authenticatorPageCustomLinkUrl?: string;
			/** The label for the username field in the classic recovery flow */
			classicRecoveryFlowEmailOrUsernameLabel?: string;
			widgetGeneration?: OktaWidgetGenerationInput;
			postAuthKeepMeSignedInPrompt?: OktaPostAuthKeepMeSignedInPromptInput;
			/** The title of the footer link on the sign-in page. Only applicable for Classic Engine orgs. */
			classicFooterHelpTitle?: string;
			gracePeriodRequiredSoon?: OktaGracePeriodRequiredSoonInput;
		};
		widgetVersion?: OktaVersionInput;
	};
	'customPages.replaceSignOutPageSettings': {
		/** The ID of the brand */
		brandId: string;
		type: OktaHostedPageTypeInput;
		url?: string;
	};
	'customTelephonyProvider.activate': {
		/** The ID of the custom telephony provider */
		customTelephonyProviderId: string;
	};
	'customTelephonyProvider.create': {
		/** The authentication token that's used to authenticate requests to the telephony provider. Your telephony provider gives you this token. */
		providerAuthToken?: string;
		/** The types of telephony operations (SMS or Voice) that you use with your telephony provider. `ALL` is the only valid value. It indicates that your provider can handle both SMS messages and voice calls. You're not required to use both types of telephony operations, but your provider can support both. */
		providerCapability?: 'ALL';
		/** The name of the telephony provider */
		providerName?: 'TWILIO' | 'TELESIGN';
		providerSettings?: OktaCustomTelephonyProviderSettingsInput;
		/** The account string identifier (SID) for your telephony provider account. Your telephony provider gives you this SID. */
		providerSid?: string;
	};
	'customTelephonyProvider.deactivate': {
		/** The ID of the custom telephony provider */
		customTelephonyProviderId: string;
	};
	'customTelephonyProvider.delete': {
		/** The ID of the custom telephony provider */
		customTelephonyProviderId: string;
	};
	'customTelephonyProvider.get': {
		/** The ID of the custom telephony provider */
		customTelephonyProviderId: string;
	};
	'customTelephonyProvider.list': Record<string, never>;
	'customTelephonyProvider.send': {
		/** The ID of the custom telephony provider */
		customTelephonyProviderId: string;
		/** The country code for the phone number. Use the [Alpha-2 code from ISO 3166-1](https://www.iso.org/obp/ui/#search) for country codes. */
		countryCodeIso2?: string;
		/** The type of test message to send */
		factor?: 'SMS' | 'CALL';
		/** The phone number to which the test message or call is sent */
		phoneNumber?: string;
	};
	'customTelephonyProvider.set': {
		/** The ID of the custom telephony provider */
		customTelephonyProviderId: string;
	};
	'customTelephonyProvider.update': {
		/** The ID of the custom telephony provider */
		customTelephonyProviderId: string;
		/** ID of the custom telephony provider */
		id?: string;
		/** The authentication token that's used to authenticate requests to the telephony provider. Your telephony provider gives you this token. */
		providerAuthToken?: string;
		providerSettings?: OktaCustomTelephonyProviderSettingsInput;
		/** The account string identifier (SID) for your telephony provider account. Your telephony provider gives you this SID. */
		providerSid?: string;
	};
	'customTemplates.create': {
		/** The ID of the brand */
		brandId: string;
		/** The name of the email template */
		templateName: string;
		/** The HTML body of the email. May contain [variable references](https://velocity.apache.org/engine/1.7/user-guide.html#references). <x-lifecycle class="ea"></x-lifecycle> Not required if Custom languages for Okta Email Templates is enabled. A `null` body is replaced with a default value from one… */
		body: string;
		/** The email subject. May contain [variable references](https://velocity.apache.org/engine/1.7/user-guide.html#references). <x-lifecycle class="ea"></x-lifecycle> Not required if Custom languages for Okta Email Templates is enabled. A `null` subject is replaced with a default value from one of the… */
		subject: string;
		/** Whether this is the default customization for the email template. Each customized email template must have exactly one default customization. Defaults to `true` for the first customization and `false` thereafter. */
		isDefault?: boolean;
		language: OktaLanguageInput;
		_links?: OktaLinksSelfInput & {
			self?: OktaHrefObjectInput;
			template?: OktaHrefObjectInput;
			preview?: OktaHrefObjectInput;
			test?: OktaHrefObjectInput;
		};
	};
	'customTemplates.delete': {
		/** The ID of the brand */
		brandId: string;
		/** The name of the email template */
		templateName: string;
		/** The ID of the email customization */
		customizationId: string;
	};
	'customTemplates.deleteAll': {
		/** The ID of the brand */
		brandId: string;
		/** The name of the email template */
		templateName: string;
	};
	'customTemplates.getCustomizationPreview': {
		/** The ID of the brand */
		brandId: string;
		/** The name of the email template */
		templateName: string;
		/** The ID of the email customization */
		customizationId: string;
	};
	'customTemplates.getEmailCustomization': {
		/** The ID of the brand */
		brandId: string;
		/** The name of the email template */
		templateName: string;
		/** The ID of the email customization */
		customizationId: string;
	};
	'customTemplates.getEmailDefaultContent': {
		/** The ID of the brand */
		brandId: string;
		/** The name of the email template */
		templateName: string;
		/** The language to use for the email. Defaults to the current user's language if unspecified. */
		language?: OktaLanguageInput;
	};
	'customTemplates.getEmailDefaultPreview': {
		/** The ID of the brand */
		brandId: string;
		/** The name of the email template */
		templateName: string;
		/** The language to use for the email. Defaults to the current user's language if unspecified. */
		language?: OktaLanguageInput;
	};
	'customTemplates.getEmailSettings': {
		/** The ID of the brand */
		brandId: string;
		/** The name of the email template */
		templateName: string;
	};
	'customTemplates.getEmailTemplate': {
		/** The ID of the brand */
		brandId: string;
		/** The name of the email template */
		templateName: string;
		/** Specifies additional metadata to be included in the response */
		expand?: Array<'settings' | 'customizationCount'>;
	};
	'customTemplates.listEmailCustomizations': {
		/** The ID of the brand */
		brandId: string;
		/** The name of the email template */
		templateName: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
	};
	'customTemplates.listEmailTemplates': {
		/** The ID of the brand */
		brandId: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
		/** Specifies additional metadata to be included in the response */
		expand?: Array<'settings' | 'customizationCount'>;
	};
	'customTemplates.replaceEmailCustomization': {
		/** The ID of the brand */
		brandId: string;
		/** The name of the email template */
		templateName: string;
		/** The ID of the email customization */
		customizationId: string;
		/** The HTML body of the email. May contain [variable references](https://velocity.apache.org/engine/1.7/user-guide.html#references). <x-lifecycle class="ea"></x-lifecycle> Not required if Custom languages for Okta Email Templates is enabled. A `null` body is replaced with a default value from one… */
		body: string;
		/** The email subject. May contain [variable references](https://velocity.apache.org/engine/1.7/user-guide.html#references). <x-lifecycle class="ea"></x-lifecycle> Not required if Custom languages for Okta Email Templates is enabled. A `null` subject is replaced with a default value from one of the… */
		subject: string;
		/** Whether this is the default customization for the email template. Each customized email template must have exactly one default customization. Defaults to `true` for the first customization and `false` thereafter. */
		isDefault?: boolean;
		language: OktaLanguageInput;
		_links?: OktaLinksSelfInput & {
			self?: OktaHrefObjectInput;
			template?: OktaHrefObjectInput;
			preview?: OktaHrefObjectInput;
			test?: OktaHrefObjectInput;
		};
	};
	'customTemplates.replaceEmailSettings': {
		/** The ID of the brand */
		brandId: string;
		/** The name of the email template */
		templateName: string;
		recipients: 'ALL_USERS' | 'ADMINS_ONLY' | 'NO_USERS';
	};
	'customTemplates.send': {
		/** The ID of the brand */
		brandId: string;
		/** The name of the email template */
		templateName: string;
		/** The language to use for the email. Defaults to the current user's language if unspecified. */
		language?: OktaLanguageInput;
	};
	'device.activate': {
		/** `id` of the device */
		deviceId: string;
	};
	'device.deactivate': {
		/** `id` of the device */
		deviceId: string;
	};
	'device.delete': {
		/** `id` of the device */
		deviceId: string;
	};
	'device.getDevice': {
		/** `id` of the device */
		deviceId: string;
	};
	'device.getDeviceOSAccount': {
		/** `id` of the device */
		deviceId: string;
		/** The unique identifier for the OS account */
		osAccountId: string;
		/** Comma-separated list of related resources to include in the `_embedded` attribute. Supported values are `users` and `account_linked_enrollments`. */
		expand?: Array<'users' | 'account_linked_enrollments'>;
	};
	'device.listDeviceOSAccounts': {
		/** `id` of the device */
		deviceId: string;
		/** Comma-separated list of related resources to include in the `_embedded` attribute. Supported values are `users` and `account_linked_enrollments`. */
		expand?: Array<'users' | 'account_linked_enrollments'>;
	};
	'device.listDeviceUsers': {
		/** `id` of the device */
		deviceId: string;
	};
	'device.listDevices': {
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](/#pagination) for more information. */
		after?: string;
		/** A limit on the number of objects to return (recommend `20`) */
		limit?: number;
		/** A SCIM filter expression that filters the results. Searches include all device `profile` properties and the device `id`, `status`, and `lastUpdated` properties. Searches for devices can be filtered by the contains (`co`) operator. You can only use `co` with these select device profile… */
		search?: string;
		/** Includes associated user details and management status for the device in the `_embedded` attribute */
		expand?: 'user' | 'userSummary';
	};
	'device.suspend': {
		/** `id` of the device */
		deviceId: string;
	};
	'device.unsuspend': {
		/** `id` of the device */
		deviceId: string;
	};
	'deviceAssurance.create': {
		/** Represents the remediation mode of this device assurance policy when users are denied access due to device noncompliance */
		displayRemediationMode?: 'HIDE' | 'SHOW';
		gracePeriod?: OktaGracePeriodInput;
		/** Display name of the device assurance policy */
		name?: string;
		platform?: OktaPlatformInput;
		_links?: OktaLinksSelfInput;
		diskEncryptionType?:
			| {
					include?: Array<OktaDiskEncryptionTypeDesktopInput>;
			  }
			| {
					include?: Array<OktaDiskEncryptionTypeAndroidInput>;
			  };
		osVersion?: OktaOSVersionFourComponentsInput | OktaOSVersionInput;
		/** Specifies the Windows version requirements for the assurance policy. Each requirement must correspond to a different major version (Windows 11 or Windows 10). If a requirement isn't specified for a major version, then devices on that major version satisfy the condition. There are two types of OS… */
		osVersionConstraints?: Array<OktaOSVersionConstraintInput>;
		screenLockType?: {
			include?: Array<OktaScreenLockTypeInput>;
		};
		secureHardwarePresent?: boolean;
		thirdPartySignalProviders?:
			| {
					dtc?: OktaDTCWindowsInput;
					devicePostureIdP?: OktaDevicePostureIdPInput;
			  }
			| {
					dtc?: OktaDTCMacOSInput;
					devicePostureIdP?: OktaDevicePostureIdPInput;
			  }
			| {
					dtc?: OktaDTCChromeOSInput;
					devicePostureIdP?: OktaDevicePostureIdPInput;
			  }
			| {
					devicePostureIdP?: OktaDevicePostureIdPInput;
			  }
			| {
					androidDeviceTrust?: OktaAndroidDeviceTrustInput;
					devicePostureIdP?: OktaDevicePostureIdPInput;
			  };
		jailbreak?: boolean;
		callerContext?: OktaCallerContextInput;
	};
	'deviceAssurance.delete': {
		/** Id of the device assurance policy */
		deviceAssuranceId: string;
	};
	'deviceAssurance.get': {
		/** Id of the device assurance policy */
		deviceAssuranceId: string;
	};
	'deviceAssurance.list': Record<string, never>;
	'deviceAssurance.replace': {
		/** Id of the device assurance policy */
		deviceAssuranceId: string;
		/** Represents the remediation mode of this device assurance policy when users are denied access due to device noncompliance */
		displayRemediationMode?: 'HIDE' | 'SHOW';
		gracePeriod?: OktaGracePeriodInput;
		/** Display name of the device assurance policy */
		name?: string;
		platform?: OktaPlatformInput;
		_links?: OktaLinksSelfInput;
		diskEncryptionType?:
			| {
					include?: Array<OktaDiskEncryptionTypeDesktopInput>;
			  }
			| {
					include?: Array<OktaDiskEncryptionTypeAndroidInput>;
			  };
		osVersion?: OktaOSVersionFourComponentsInput | OktaOSVersionInput;
		/** Specifies the Windows version requirements for the assurance policy. Each requirement must correspond to a different major version (Windows 11 or Windows 10). If a requirement isn't specified for a major version, then devices on that major version satisfy the condition. There are two types of OS… */
		osVersionConstraints?: Array<OktaOSVersionConstraintInput>;
		screenLockType?: {
			include?: Array<OktaScreenLockTypeInput>;
		};
		secureHardwarePresent?: boolean;
		thirdPartySignalProviders?:
			| {
					dtc?: OktaDTCWindowsInput;
					devicePostureIdP?: OktaDevicePostureIdPInput;
			  }
			| {
					dtc?: OktaDTCMacOSInput;
					devicePostureIdP?: OktaDevicePostureIdPInput;
			  }
			| {
					dtc?: OktaDTCChromeOSInput;
					devicePostureIdP?: OktaDevicePostureIdPInput;
			  }
			| {
					devicePostureIdP?: OktaDevicePostureIdPInput;
			  }
			| {
					androidDeviceTrust?: OktaAndroidDeviceTrustInput;
					devicePostureIdP?: OktaDevicePostureIdPInput;
			  };
		jailbreak?: boolean;
		callerContext?: OktaCallerContextInput;
	};
	'deviceIntegrations.activate': {
		/** The ID of the device integration */
		deviceIntegrationId: string;
	};
	'deviceIntegrations.deactivate': {
		/** The ID of the device integration */
		deviceIntegrationId: string;
	};
	'deviceIntegrations.get': {
		/** The ID of the device integration */
		deviceIntegrationId: string;
	};
	'deviceIntegrations.list': Record<string, never>;
	'devicePostureCheck.create': {
		/** Description of the device posture check */
		description?: string;
		mappingType?: OktaDevicePostureChecksMappingTypeInput;
		/** Display name of the device posture check */
		name?: string;
		platform?: OktaDevicePostureChecksPlatformInput;
		/** OSQuery for the device posture check */
		query?: string;
		remediationSettings?: OktaDevicePostureChecksRemediationSettingsInput;
		type?: OktaDevicePostureChecksTypeInput;
		/** Unique name of the device posture check */
		variableName?: string;
		_links?: OktaLinksSelfInput;
	};
	'devicePostureCheck.delete': {
		/** ID of the device posture check */
		postureCheckId: string;
	};
	'devicePostureCheck.get': {
		/** ID of the device posture check */
		postureCheckId: string;
	};
	'devicePostureCheck.listDefaultDevicePostureChecks': Record<string, never>;
	'devicePostureCheck.listDevicePostureChecks': Record<string, never>;
	'devicePostureCheck.replace': {
		/** ID of the device posture check */
		postureCheckId: string;
		/** Description of the device posture check */
		description?: string;
		mappingType?: OktaDevicePostureChecksMappingTypeInput;
		/** Display name of the device posture check */
		name?: string;
		platform?: OktaDevicePostureChecksPlatformInput;
		/** OSQuery for the device posture check */
		query?: string;
		remediationSettings?: OktaDevicePostureChecksRemediationSettingsInput;
		type?: OktaDevicePostureChecksTypeInput;
		/** Unique name of the device posture check */
		variableName?: string;
		_links?: OktaLinksSelfInput;
	};
	'directoriesIntegration.get': {
		/** ID of the AD instance in Okta */
		appInstanceId: string;
		/** ID of the Okta group */
		groupId: string;
		/** The unique identifier returned by the initial POST request (`POST /api/v1/directories/{appInstanceId}/groups/{groupId}/query`) */
		resultId: string;
	};
	'directoriesIntegration.submit': {
		/** ID of the AD instance in Okta */
		appInstanceId: string;
		/** ID of the Okta group */
		groupId: string;
		/** An array of LDAP group attribute names to retrieve. Restricted attributes: member, memberOf, * */
		attributes: Array<string>;
	};
	'directoriesIntegration.update': {
		/** ID of the Active Directory or LDAP app instance in Okta */
		appInstanceId: string;
		/** ID of the Active Directory or LDAP group to update */
		id: string;
		parameters: OktaParametersInput;
	};
	'disasterRecovery.getDRStatus': Record<string, never>;
	'disasterRecovery.getDRStatusForDomain': {
		/** The Okta domain name of your org or one of your custom domains */
		domain: string;
	};
	'disasterRecovery.startOrgFailback': {
		/** The Okta domain to failback */
		domains?: Array<string>;
	};
	'disasterRecovery.startOrgFailover': {
		/** The Okta domain to failover */
		domains?: Array<string>;
	};
	'emailCustomization.bulk': {
		/** A list of email addresses to remove from the email-service bounce list */
		emailAddresses?: Array<string>;
	};
	'emailDomain.create': {
		/** Specifies additional metadata to be included in the response */
		expand?: Array<'brands'>;
		displayName: string;
		userName: string;
		brandId: string;
		domain: string;
		/** Subdomain for the email sender's custom mail domain. Specify your subdomain when you configure a custom mail domain. */
		validationSubdomain?: string;
	};
	'emailDomain.delete': {
		/** The ID of the email domain. */
		emailDomainId: string;
		/** Specifies additional metadata to be included in the response */
		expand?: Array<'brands'>;
	};
	'emailDomain.get': {
		/** The ID of the email domain. */
		emailDomainId: string;
		/** Specifies additional metadata to be included in the response */
		expand?: Array<'brands'>;
	};
	'emailDomain.list': {
		/** Specifies additional metadata to be included in the response */
		expand?: Array<'brands'>;
	};
	'emailDomain.replace': {
		/** The ID of the email domain. */
		emailDomainId: string;
		/** Specifies additional metadata to be included in the response */
		expand?: Array<'brands'>;
		displayName: string;
		userName: string;
	};
	'emailDomain.verify': {
		/** The ID of the email domain. */
		emailDomainId: string;
	};
	'emailServer.create': {
		/** Human-readable name for your SMTP server */
		alias: string;
		authType: OktaSmtpAuthTypeInput;
		/** If `true`, all email traffic is routed through your SMTP server */
		enabled: boolean;
		/** Hostname or IP address of your SMTP server */
		host: string;
		/** Port number of your SMTP server */
		port: number;
		/** Username that's used to access your SMTP server */
		username: string;
		/** The password of the user account that's used to sign in to your SMTP server */
		password?: string;
		/** The client ID that's used to access your SMTP server. This client ID is obtained when you create an OAuth 2.0 app with your email provider. */
		clientId?: string;
		/** The client secret that's used to access your SMTP server. This client secret is obtained when you create an OAuth 2.0 app with your email provider. */
		clientSecret?: string;
		/** List of OAuth 2.0 scopes for your SMTP server. You must provide a scope that allows your email server to send emails. */
		scopes?: Array<string>;
		/** The email provider's specific URL where the OAuth 2.0 app sends its credentials (or signed JWT) to exchange them for an access token */
		tokenEndpoint?: string;
		/** This method determines how your OAuth 2.0 app sends its credentials (`client_id` and `client_secret`) to the provider's server when requesting an access token. */
		tokenEndpointAuthMethod?: 'CLIENT_SECRET_BASIC' | 'CLIENT_SECRET_POST';
		/** The URI of the authorization server that verifies the token. This is typically the token URI of your JWT. */
		audience?: string;
		/** The unique ID of the entity that creates the JWT. This can sometimes be the email address of the user who creates the JWT. Check with your email provider for the correct value. */
		issuer?: string;
		/** The ID of the private key that's used to sign the JWT */
		keyId?: string;
		/** The secret RSA key that's used to cryptographically sign the JWT */
		privateKey?: string;
		/** The signing algorithm that's used to sign the JWT */
		signingAlgorithm?: 'RS256';
		/** The email address of the user account that the OAuth 2.0 app impersonates to send emails */
		subject?: string;
	};
	'emailServer.delete': {
		/** ID of your SMTP server configuration */
		emailServerId: string;
	};
	'emailServer.get': {
		/** ID of your SMTP server configuration */
		emailServerId: string;
	};
	'emailServer.list': Record<string, never>;
	'emailServer.test': {
		/** ID of your SMTP server configuration */
		emailServerId: string;
		/** Email address that sends test emails */
		fromAddress: string;
		/** Email address that receives test emails */
		toAddress: string;
	};
	'emailServer.update': {
		/** ID of your SMTP server configuration */
		emailServerId: string;
		/** Human-readable name for your SMTP server */
		alias?: string;
		authType: OktaSmtpAuthTypeInput;
		/** If `true`, all email traffic is routed through your SMTP server */
		enabled?: boolean;
		/** Hostname or IP address of your SMTP server */
		host?: string;
		/** Port number of your SMTP server */
		port?: number;
		/** Username that's used to access your SMTP server */
		username?: string;
		/** The password of the user account that's used to sign in to your SMTP server */
		password?: string;
		/** The client ID that's used to access your SMTP server. This client ID is obtained when you create an OAuth 2.0 app with your email provider. */
		clientId?: string;
		/** The client secret that's used to access your SMTP server. This client secret is obtained when you create an OAuth 2.0 app with your email provider. */
		clientSecret?: string;
		/** List of OAuth 2.0 scopes for your SMTP server. You must provide a scope that allows your email server to send emails. */
		scopes?: Array<string>;
		/** The email provider's specific URL where the OAuth 2.0 app sends its credentials (or signed JWT) to exchange them for an access token */
		tokenEndpoint?: string;
		/** This method determines how your OAuth 2.0 app sends its credentials (`client_id` and `client_secret`) to the provider's server when requesting an access token */
		tokenEndpointAuthMethod?: 'CLIENT_SECRET_BASIC' | 'CLIENT_SECRET_POST';
		/** The URI of the authorization server that verifies the token. This is typically the token URI of your JWT. */
		audience?: string;
		/** The unique ID of the entity that creates the JWT. This can sometimes be the email address of the user who creates the JWT. Check with your email provider for the correct value. */
		issuer?: string;
		/** The ID of the private key that's used to sign the JWT */
		keyId?: string;
		/** The secret RSA key that's used to cryptographically sign the JWT */
		privateKey?: string;
		/** The signing algorithm that's used to sign the JWT */
		signingAlgorithm?: 'RS256';
		/** The email address of the user account that the OAuth 2.0 app impersonates to send emails */
		subject?: string;
	};
	'eventHooks.activate': {
		/** `id` of the Event Hook */
		eventHookId: string;
	};
	'eventHooks.create': {
		channel: OktaEventHookChannelInput;
		/** Description of the event hook */
		description?: string | null;
		events: OktaEventSubscriptionsInput;
		/** Display name for the event hook */
		name: string;
		verificationStatus?: OktaEventHookVerificationStatusInput;
		_links?: OktaLinksSelfInput & {
			deactivate?: OktaHrefObjectInput;
			verify?: OktaHrefObjectInput;
		};
	};
	'eventHooks.deactivate': {
		/** `id` of the Event Hook */
		eventHookId: string;
	};
	'eventHooks.delete': {
		/** `id` of the Event Hook */
		eventHookId: string;
	};
	'eventHooks.get': {
		/** `id` of the Event Hook */
		eventHookId: string;
	};
	'eventHooks.list': Record<string, never>;
	'eventHooks.replace': {
		/** `id` of the Event Hook */
		eventHookId: string;
		channel: OktaEventHookChannelInput;
		/** Description of the event hook */
		description?: string | null;
		events: OktaEventSubscriptionsInput;
		/** Display name for the event hook */
		name: string;
		verificationStatus?: OktaEventHookVerificationStatusInput;
		_links?: OktaLinksSelfInput & {
			deactivate?: OktaHrefObjectInput;
			verify?: OktaHrefObjectInput;
		};
	};
	'eventHooks.verify': {
		/** `id` of the Event Hook */
		eventHookId: string;
	};
	'feature.get': {
		/** `id` of the feature */
		featureId: string;
	};
	'feature.listFeatureDependencies': {
		/** `id` of the feature */
		featureId: string;
	};
	'feature.listFeatureDependents': {
		/** `id` of the feature */
		featureId: string;
	};
	'feature.listFeatures': Record<string, never>;
	'feature.update': {
		/** `id` of the feature */
		featureId: string;
		/** Whether to `ENABLE` or `DISABLE` the feature */
		lifecycle: OktaFeatureLifecycleInput;
		/** Indicates if you want to force enable or disable a feature. Supported value is `force`. */
		mode?: string;
	};
	'governanceBundle.create': {
		/** Description of the governance bundle */
		description?: string;
		/** List of entitlements to include in the governance bundle */
		entitlements?: Array<OktaIAMBundleEntitlementInput>;
		/** Name of the governance bundle */
		name?: string;
	};
	'governanceBundle.delete': {
		/** The `id` of a bundle */
		bundleId: string;
	};
	'governanceBundle.getGovernanceBundle': {
		/** The `id` of a bundle */
		bundleId: string;
	};
	'governanceBundle.getOptInStatus': Record<string, never>;
	'governanceBundle.listBundleEntitlementValues': {
		/** The `id` of a bundle */
		bundleId: string;
		/** The `id` of a bundle entitlement */
		entitlementId: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
	};
	'governanceBundle.listBundleEntitlements': {
		/** The `id` of a bundle */
		bundleId: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
	};
	'governanceBundle.listGovernanceBundles': {
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
	};
	'governanceBundle.optIn': Record<string, never>;
	'governanceBundle.optOut': Record<string, never>;
	'governanceBundle.replace': {
		/** The `id` of a bundle */
		bundleId: string;
		/** Description of the governance bundle */
		description?: string;
		/** List of entitlements to include in the governance bundle */
		entitlements?: Array<OktaIAMBundleEntitlementInput>;
		/** Name of the governance bundle */
		name?: string;
	};
	'groupOwner.assign': {
		/** The `id` of the group */
		groupId: string;
		/** The `id` of the group owner */
		id?: string;
		type?: OktaGroupOwnerTypeInput;
	};
	'groupOwner.delete': {
		/** The `id` of the group */
		groupId: string;
		/** The `id` of the group owner */
		ownerId: string;
	};
	'groupOwner.list': {
		/** The `id` of the group */
		groupId: string;
		/** SCIM filter expression for group owners. Allows you to filter owners by type. */
		search?: string;
		/** Specifies the pagination cursor for the next page of owners */
		after?: string;
		/** Specifies the number of owner results in a page */
		limit?: number;
	};
	'groupPushMapping.create': {
		/** Application ID */
		appId: string;
		appConfig?: OktaAppConfigInput;
		/** The ID of the source group for the group push mapping */
		sourceGroupId: string;
		status?: OktaGroupPushMappingStatusUpsertInput;
		/** The ID of the existing target group for the group push mapping. This is used to link to an existing group. Required if `targetGroupName` is not provided. */
		targetGroupId?: string;
		/** The name of the target group for the group push mapping. This is used when creating a new downstream group. If the group already exists, it links to the existing group. Required if `targetGroupId` is not provided. */
		targetGroupName?: string;
	};
	'groupPushMapping.delete': {
		/** Application ID */
		appId: string;
		/** Group push mapping ID */
		mappingId: string;
		/** If set to `true`, the target group is also deleted. If set to `false`, the target group isn't deleted. */
		deleteTargetGroup: boolean;
	};
	'groupPushMapping.get': {
		/** Application ID */
		appId: string;
		/** Group push mapping ID */
		mappingId: string;
	};
	'groupPushMapping.list': {
		/** Application ID */
		appId: string;
		/** Specifies the pagination cursor for the next page of mappings */
		after?: string;
		/** Specifies the number of results returned */
		limit?: number;
		/** Filters group push mappings by last updated date. The `lastUpdated` parameter supports the following format: `YYYY-MM-DDTHH:mm:ssZ`. This filters mappings updated on or after the specified date and time in UTC. If you don't specify a value, all group push mappings are returned. */
		lastUpdated?: string;
		/** Filters group push mappings by source group ID. If you don't specify a value, all group push mappings are returned. */
		sourceGroupId?: string;
		/** Filters group push mappings by status. If you don't specify a value, all group push mappings are returned. */
		status?: OktaGroupPushMappingStatusInput;
	};
	'groupPushMapping.update': {
		/** Application ID */
		appId: string;
		/** Group push mapping ID */
		mappingId: string;
		/** The status of the group push mapping. If changing the group push mapping status to `ACTIVE`, Okta performs an initial push to the target group, and then begins pushing membership changes. If changing the group push mapping status to `INACTIVE`, Okta stops pushing membership changes to the target… */
		status: OktaGroupPushMappingStatusUpsertInput;
	};
	'groupRule.activate': {
		/** The `id` of the group rule */
		groupRuleId: string;
	};
	'groupRule.create': {
		actions?: OktaGroupRuleActionInput;
		conditions?: OktaGroupRuleConditionsInput;
		/** Name of the group rule */
		name?: string;
		type?: 'group_rule';
	};
	'groupRule.deactivate': {
		/** The `id` of the group rule */
		groupRuleId: string;
	};
	'groupRule.delete': {
		/** The `id` of the group rule */
		groupRuleId: string;
		/** If set to `true`, removes users from groups assigned by this rule */
		removeUsers?: boolean;
	};
	'groupRule.get': {
		/** The `id` of the group rule */
		groupRuleId: string;
		/** If specified, returns the mapping of group IDs to group names in the `_embedded` object. */
		expand?: 'groupIdToGroupNameMap';
	};
	'groupRule.list': {
		/** Specifies the number of rule results in a page */
		limit?: number;
		/** Specifies the pagination cursor for the next page of rules */
		after?: string;
		/** Specifies the keyword to search rules for */
		search?: string;
		/** If specified, returns the mapping of group IDs to group names in the `_embedded` object. */
		expand?: 'groupIdToGroupNameMap';
	};
	'groupRule.replace': {
		/** The `id` of the group rule */
		groupRuleId: string;
		actions?: OktaGroupRuleActionInput;
		conditions?: OktaGroupRuleConditionsInput;
		/** Name of the group rule */
		name?: string;
		status?: OktaGroupRuleStatusInput;
		/** Type to indicate a group rule operation. Only `group_rule` is allowed. */
		type?: string;
	};
	'groups.add': {
		profile?: OktaOktaUserGroupProfileInput;
	};
	'groups.assign': {
		/** The `id` of the group */
		groupId: string;
		/** ID of an existing Okta user */
		userId: string;
	};
	'groups.delete': {
		/** The `id` of the group */
		groupId: string;
	};
	'groups.get': {
		/** The `id` of the group */
		groupId: string;
	};
	'groups.list': {
		/** Searches for groups with a supported [filtering](https://developer.okta.com/docs/api/#filter) expression for all properties except for `_embedded`, `_links`, and `objectClass`. Okta recommends this query parameter because it provides the largest range of search options and optimal performance.… */
		search?: string;
		/** Filter expression for groups. See [Filter](https://developer.okta.com/docs/api/#filter). Filtering supports the following limited number of properties: `id`, `type`, `lastUpdated`, and `lastMembershipUpdated`. > **Note:** All filters must be [URL… */
		filter?: string;
		/** Finds a group that matches the `name` property. > **Note:** Paging and searching are currently mutually exclusive. You can't page a query. The default limit for a query is 300 results. Query is intended for an auto-complete picker use case where users refine their search string to constrain the… */
		q?: string;
		/** Specifies the pagination cursor for the next page of groups. The `after` cursor should be treated as an opaque value and obtained through the next link relation. See [Pagination](https://developer.okta.com/docs/api/#pagination). */
		after?: string;
		/** Specifies the number of group results in a page. Okta recommends using a specific value other than the default or maximum. If your request times out, retry your request with a smaller `limit` and [page the results](https://developer.okta.com/docs/api/#pagination). The Okta default `Everyone`… */
		limit?: number;
		/** If specified, additional metadata is included in the response. Possible values are `stats` and `app`. This additional metadata is listed in the… */
		expand?: string;
		/** Specifies the field to sort by (for search queries only). `sortBy` can be any single property, for example `sortBy=profile.name`. Groups with the same value for the `sortBy` property are ordered by `id`'. Use with `sortOrder` to control the order of results. */
		sortBy?: string;
		/** Specifies sort order: `asc` or `desc` (for search queries only). This parameter is ignored if `sortBy` isn't present. */
		sortOrder?: string;
	};
	'groups.listAssignedApplicationsForGroup': {
		/** The `id` of the group */
		groupId: string;
		/** Specifies the pagination cursor for the next page of apps */
		after?: string;
		/** Specifies the number of app results for a page */
		limit?: number;
	};
	'groups.listGroupUsers': {
		/** The `id` of the group */
		groupId: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** Specifies the number of user results in a page */
		limit?: number;
	};
	'groups.replace': {
		/** The `id` of the group */
		groupId: string;
		profile?: OktaOktaUserGroupProfileInput;
	};
	'groups.unassign': {
		/** The `id` of the group */
		groupId: string;
		/** ID of an existing Okta user */
		userId: string;
	};
	'hookKey.create': {
		/** Display name for the key */
		name?: string;
	};
	'hookKey.delete': {
		/** ID of the Hook Key */
		id: string;
	};
	'hookKey.getHookKey': {
		/** A valid key ID */
		id: string;
	};
	'hookKey.getPublicKey': {
		/** id" of the Public Key */
		keyId: string;
	};
	'hookKey.list': Record<string, never>;
	'hookKey.replace': {
		/** ID of the Hook Key */
		id: string;
		/** Display name for the key */
		name?: string;
	};
	'identityProvider.activate': {
		/** `id` of IdP */
		idpId: string;
	};
	'identityProvider.create': {
		created?: OktaCreatedInput;
		issuerMode?: OktaIdentityProviderIssuerModeInput;
		lastUpdated?: OktaLastUpdatedInput;
		/** Unique name for the IdP */
		name?: string;
		policy?: OktaIdentityProviderPolicyInput;
		properties?: OktaIdentityProviderPropertiesInput;
		/** IdP-specific protocol settings for endpoints, bindings, and algorithms used to connect with the IdP and validate messages */
		protocol?:
			| OktaProtocolSamlInput
			| OktaProtocolOAuthInput
			| OktaProtocolOidcInput
			| OktaProtocolMtlsInput
			| OktaProtocolIdVerificationInput;
		status?: OktaLifecycleStatusInput;
		type?: OktaIdentityProviderTypeInput;
		_links?: OktaLinksSelfInput & {
			/** SAML 2.0 Assertion Consumer Service URL for the Okta SP */
			acs?: OktaHrefObjectInput;
			/** OAuth 2.0 authorization endpoint for the IdP OAuth 2.0 Authorization Code flow */
			authorize?: OktaHrefObjectInput;
			/** Redirect URI for the OAuth 2.0 Authorization Code flow */
			clientRedirectUri?: OktaHrefObjectInput;
			/** Federation metadata document for the IdP (for example: SAML 2.0 Metadata) */
			metadata?: OktaHrefObjectInput;
			/** IdP users */
			users?: OktaHrefObjectInput;
			/** Deactivate IdP */
			deactivate?: OktaHrefObjectInput;
			/** Activate IdP */
			activate?: OktaHrefObjectInput;
			/** IdP keys */
			keys?: OktaHrefObjectInput;
		};
	};
	'identityProvider.deactivate': {
		/** `id` of IdP */
		idpId: string;
	};
	'identityProvider.delete': {
		/** `id` of IdP */
		idpId: string;
	};
	'identityProvider.get': {
		/** `id` of IdP */
		idpId: string;
	};
	'identityProvider.list': {
		/** Searches the `name` property of IdPs for matching value */
		q?: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
		/** Filters IdPs by `type` */
		type?: OktaIdentityProviderTypeInput;
	};
	'identityProvider.replace': {
		/** `id` of IdP */
		idpId: string;
		created?: OktaCreatedInput;
		issuerMode?: OktaIdentityProviderIssuerModeInput;
		lastUpdated?: OktaLastUpdatedInput;
		/** Unique name for the IdP */
		name?: string;
		policy?: OktaIdentityProviderPolicyInput;
		properties?: OktaIdentityProviderPropertiesInput;
		/** IdP-specific protocol settings for endpoints, bindings, and algorithms used to connect with the IdP and validate messages */
		protocol?:
			| OktaProtocolSamlInput
			| OktaProtocolOAuthInput
			| OktaProtocolOidcInput
			| OktaProtocolMtlsInput
			| OktaProtocolIdVerificationInput;
		status?: OktaLifecycleStatusInput;
		type?: OktaIdentityProviderTypeInput;
		_links?: OktaLinksSelfInput & {
			/** SAML 2.0 Assertion Consumer Service URL for the Okta SP */
			acs?: OktaHrefObjectInput;
			/** OAuth 2.0 authorization endpoint for the IdP OAuth 2.0 Authorization Code flow */
			authorize?: OktaHrefObjectInput;
			/** Redirect URI for the OAuth 2.0 Authorization Code flow */
			clientRedirectUri?: OktaHrefObjectInput;
			/** Federation metadata document for the IdP (for example: SAML 2.0 Metadata) */
			metadata?: OktaHrefObjectInput;
			/** IdP users */
			users?: OktaHrefObjectInput;
			/** Deactivate IdP */
			deactivate?: OktaHrefObjectInput;
			/** Activate IdP */
			activate?: OktaHrefObjectInput;
			/** IdP keys */
			keys?: OktaHrefObjectInput;
		};
	};
	'identityProviderKeys.create': {
		x5c: OktaX5cInput;
	};
	'identityProviderKeys.delete': {
		/** Unique `id` of the IdP key credential */
		kid: string;
	};
	'identityProviderKeys.get': {
		/** Unique `id` of the IdP key credential */
		kid: string;
	};
	'identityProviderKeys.list': {
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
	};
	'identityProviderKeys.replace': {
		/** Unique `id` of the IdP key credential */
		kid: string;
		created?: OktaCreatedInput;
		/** The exponent value for the RSA public key */
		e?: string;
		expiresAt?: OktaExpiresAtInput;
		/** Identifies the cryptographic algorithm family used with the key */
		kty?: string;
		lastUpdated?: OktaLastUpdatedInput;
		/** The modulus value for the RSA public key */
		n?: string;
		/** Intended use of the public key */
		use?: string;
		x5c?: OktaX5cInput;
		/** Base64url-encoded SHA-256 thumbprint of the DER encoding of an X.509 certificate */
		'x5t#S256'?: string;
	};
	'identityProviderSigningKeys.clone': {
		/** `id` of IdP */
		idpId: string;
		/** Unique `id` of the IdP key credential */
		kid: string;
		/** `id` of the target IdP */
		targetIdpId: string;
	};
	'identityProviderSigningKeys.generateCsrForIdentityProvider': {
		/** `id` of IdP */
		idpId: string;
		subject?: OktaCsrMetadataSubjectInput;
		subjectAltNames?: OktaCsrMetadataSubjectAltNamesInput;
	};
	'identityProviderSigningKeys.generateIdentityProviderSigningKey': {
		/** `id` of IdP */
		idpId: string;
		/** expiry of the IdP key credential */
		validityYears: number;
	};
	'identityProviderSigningKeys.getCsrForIdentityProvider': {
		/** `id` of IdP */
		idpId: string;
		/** `id` of the IdP CSR */
		idpCsrId: string;
	};
	'identityProviderSigningKeys.getIdentityProviderSigningKey': {
		/** `id` of IdP */
		idpId: string;
		/** Unique `id` of the IdP key credential */
		kid: string;
	};
	'identityProviderSigningKeys.listActiveIdentityProviderSigningKey': {
		/** `id` of IdP */
		idpId: string;
	};
	'identityProviderSigningKeys.listCsrsForIdentityProvider': {
		/** `id` of IdP */
		idpId: string;
	};
	'identityProviderSigningKeys.listIdentityProviderSigningKeys': {
		/** `id` of IdP */
		idpId: string;
	};
	'identityProviderSigningKeys.publish': {
		/** `id` of IdP */
		idpId: string;
		/** `id` of the IdP CSR */
		idpCsrId: string;
		/** The file to upload. */
		file: FileInput;
	};
	'identityProviderSigningKeys.revoke': {
		/** `id` of IdP */
		idpId: string;
		/** `id` of the IdP CSR */
		idpCsrId: string;
	};
	'identityProviderUsers.get': {
		/** `id` of IdP */
		idpId: string;
		/** ID of an existing Okta user */
		userId: string;
	};
	'identityProviderUsers.link': {
		/** `id` of IdP */
		idpId: string;
		/** ID of an existing Okta user */
		userId: string;
		/** Unique IdP-specific identifier for a user */
		externalId?: string;
	};
	'identityProviderUsers.listIdentityProviderApplicationUsers': {
		/** `id` of IdP */
		idpId: string;
		/** Searches the records for matching value */
		q?: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
		/** Expand user data */
		expand?: string;
	};
	'identityProviderUsers.listSocialAuthTokens': {
		/** `id` of IdP */
		idpId: string;
		/** ID of an existing Okta user */
		userId: string;
	};
	'identityProviderUsers.listUserIdentityProviders': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
	};
	'identityProviderUsers.unlink': {
		/** `id` of IdP */
		idpId: string;
		/** ID of an existing Okta user */
		userId: string;
	};
	'identitySource.createIdentitySourceGroups': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The external ID of the identity source group to be created */
		externalId?: string;
		profile?: OktaIdentitySourceGroupProfileForUpsertInput;
	};
	'identitySource.createIdentitySourceGroupsMemberships': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The Okta group ID or external ID of the identity source group */
		groupOrExternalId: string;
		/** The external ID of the user to be added as a member of the group in Okta */
		memberExternalId?: string;
	};
	'identitySource.createIdentitySourceSession': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
	};
	'identitySource.createIdentitySourceUser': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The external ID of the user in the identity source */
		externalId?: string;
		profile?: OktaIdentitySourceUserProfileForUpsertRequiredInput;
	};
	'identitySource.deleteIdentitySourceGroup': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The Okta group ID or external ID of the identity source group */
		groupOrExternalId: string;
	};
	'identitySource.deleteIdentitySourceGroupMemberships': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The Okta group ID or external ID of the identity source group */
		groupOrExternalId: string;
		/** The external ID of the identity source user */
		memberExternalId: string;
	};
	'identitySource.deleteIdentitySourceUser': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The external ID of the user */
		externalId: string;
	};
	'identitySource.getIdentitySourceGroup': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The Okta group ID or external ID of the identity source group */
		groupOrExternalId: string;
	};
	'identitySource.getIdentitySourceGroupMemberships': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The Okta group ID or external ID of the identity source group */
		groupOrExternalId: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** Specifies the number of group membership results in a page. Okta recommends using a specific value other than the default or maximum. If your request times out, retry your request with a smaller `limit` and [page the results](https://developer.okta.com/docs/api/#pagination). */
		limit?: number;
	};
	'identitySource.getIdentitySourceSession': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The ID of the identity source session */
		sessionId: string;
	};
	'identitySource.getIdentitySourceUser': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The external ID of the user */
		externalId: string;
	};
	'identitySource.replace': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The external ID of the user */
		externalId: string;
		profile?: OktaIdentitySourceUserProfileForUpsertRequiredInput;
	};
	'identitySource.start': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The ID of the identity source session */
		sessionId: string;
	};
	'identitySource.updateIdentitySourceGroups': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The Okta group ID or external ID of the identity source group */
		groupOrExternalId: string;
		/** The external ID of the identity source group to be created */
		externalId?: string;
		profile?: OktaIdentitySourceGroupProfileForUpsertInput;
	};
	'identitySource.updateIdentitySourceUsers': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The external ID of the user */
		externalId: string;
		profile?: OktaIdentitySourceUserProfileForUpsertRequiredInput;
	};
	'identitySource.uploadIdentitySourceDataForDelete': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The ID of the identity source session */
		sessionId: string;
		/** The type of data to bulk delete in a session. Currently, only `USERS` is supported. */
		entityType?: 'USERS';
		/** Array of profiles to be deleted */
		profiles?: Array<OktaIdentitySourceUserProfileForDeleteInput>;
	};
	'identitySource.uploadIdentitySourceDataForUpsert': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The ID of the identity source session */
		sessionId: string;
		/** The type of data to upsert into the session. Currently, only `USERS` is supported. */
		entityType?: 'USERS';
		/** Array of user profiles to be uploaded */
		profiles?: Array<{
			/** The external ID of the entity that needs to be created or updated in Okta */
			externalId?: string;
			profile?: OktaIdentitySourceUserProfileForUpsertInput;
		}>;
	};
	'identitySource.uploadIdentitySourceGroupMembershipsForDelete': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The ID of the identity source session */
		sessionId: string;
		memberships?: OktaIdentitySourceGroupMembershipsDeleteProfileInput;
	};
	'identitySource.uploadIdentitySourceGroupMembershipsForUpsert': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The ID of the identity source session */
		sessionId: string;
		memberships?: OktaIdentitySourceGroupMembershipsUpsertProfileInput;
	};
	'identitySource.uploadIdentitySourceGroupsDataForDelete': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The ID of the identity source session */
		sessionId: string;
		/** Array of external IDs of groups that need to be deleted in Okta */
		externalIds?: Array<string>;
	};
	'identitySource.uploadIdentitySourceGroupsForUpsert': {
		/** The ID of the identity source for which the session is created */
		identitySourceId: string;
		/** The ID of the identity source session */
		sessionId: string;
		/** Array of group profiles that needs to be inserted or updated in Okta */
		profiles?: Array<{
			/** The external ID of the group that needs to be created or updated in Okta */
			externalId?: string;
			profile?: OktaIdentitySourceGroupProfileForUpsertInput;
		}>;
	};
	'inlineHooks.activate': {
		/** `id` of the inline hook */
		inlineHookId: string;
	};
	'inlineHooks.create': {
		channel?: OktaInlineHookChannelCreateInput;
		/** The display name of the inline hook */
		name?: string;
		type?: OktaInlineHookTypeInput;
		/** Version of the inline hook type. The currently supported version is `1.0.0`. */
		version?: string;
	};
	'inlineHooks.deactivate': {
		/** `id` of the inline hook */
		inlineHookId: string;
	};
	'inlineHooks.delete': {
		/** `id` of the inline hook */
		inlineHookId: string;
	};
	'inlineHooks.execute': {
		/** `id` of the inline hook */
		inlineHookId: string;
		/** The inline hook cloud version */
		cloudEventVersion?: string;
		/** The inline hook request header content */
		contentType?: string;
		/** The individual inline hook request ID */
		eventId?: string;
		/** The time the inline hook request was sent */
		eventTime?: string;
		/** The inline hook version */
		eventTypeVersion?: string;
		data?:
			| OktaPasswordImportRequestDataInput
			| OktaTelephonyRequestDataInput
			| {
					context?: OktaBaseContextInput & {
						/** Details of the authentication protocol */
						protocol?: {
							/** The type of authentication protocol used */
							type?: string;
							request?: OktaTokenProtocolRequestInput;
							/** Information about the original token request used to get the refresh token being used, when in a refresh token request */
							OriginalGrant?: {
								authorization?: OktaTokenProtocolRequestInput;
								refresh_token?: OktaRefreshTokenInput;
							};
							/** The authorization server's issuer identifier */
							issuer?: {
								/** The authorization server's issuer identifier */
								uri?: string;
							};
							/** The client making the token request */
							client?: {
								/** The unique identifier of the client */
								id?: string;
								/** The name of the client */
								name?: string;
								/** The type of client */
								type?: string;
							};
						};
						/** The authorization server policy used to mint the token */
						policy?: {
							/** The unique identifier for the policy */
							id?: string;
							/** The authorization server policy rule used to mint the token */
							rule?: {
								/** The unique identifier for the policy rule */
								id?: string;
							};
						};
					};
					identity?: OktaJsonValue & OktaBaseTokenInput;
					access?: OktaJsonValue &
						OktaBaseTokenInput & {
							/** The scopes contained in the token. For descriptions of the scopes that you can include, see the Okta [OpenID Connect and OAuth 2.0 API reference](/openapi/okta-oauth/guides/overview/#scopes). */
							scopes?: Record<string, OktaJsonValue>;
						};
					refresh_token?: OktaRefreshTokenInput;
			  }
			| {
					context?: OktaBaseContextInput & {
						/** Details of the assertion protocol being used */
						protocol?: {
							/** The type of authentication protocol being used for the assertion */
							type?: string;
							issuer?: {
								/** The unique identifier of the issuer that provided the SAML assertion */
								id?: string;
								/** The name of the issuer that provided the SAML assertion */
								name?: string;
								/** The base URI of the SAML endpoint that's used to assert the authorization */
								uri?: string;
							};
						};
					};
					/** Details of the SAML assertion that was generated */
					assertion?: {
						/** Provides a JSON representation of the `<saml:Subject>` element of the SAML assertion */
						subject?: {
							/** The unique identifier of the user */
							nameId?: string;
							/** Indicates how to interpret the attribute name */
							nameFormat?: string;
							confirmation?: {
								/** Used to indicate how the authorization server confirmed the SAML assertion */
								method?: string;
								data?: {
									/** The token endpoint URL of the authorization server */
									recipient?: string;
								};
							};
						};
						/** Provides a JSON representation of the `<saml:AuthnStatement>` element of the SAML assertion */
						authentication?: {
							/** The unique identifier describing the assertion statement */
							sessionIndex?: string;
							/** Details of the authentication methods used for the SAML assertion */
							authnContext?: {
								/** Describes the identity provider's supported authentication context classes */
								authnContextClassRef?: string;
							};
						};
						/** Provides a JSON representation of the `<saml:Conditions>` element of the SAML assertion */
						conditions?: {
							/** Describes which service providers the assertion is valid for */
							audienceRestriction?: Array<string>;
						};
						/** Provides a JSON representation of the `<saml:AttributeStatement>` element contained in the generated SAML assertion. Contains any optional SAML attribute statements that you have defined for the app using the Admin Console's **SAML Settings**. */
						claims?: {
							[key: string]: {
								attributes?: {
									/** Indicates how to interpret the attribute name */
									NameFormat?: string;
								};
								attributeValues?: Array<{
									attributes?: {
										/** Used to derive the type of the attribute */
										'xsi:type'?: string;
									};
									/** The actual value of the attribute */
									value?: string;
								}>;
							};
						};
						/** Specifies the expiration time, in seconds, of the SAML assertion */
						lifetime?: {
							/** The expiration time in seconds */
							expiration?: number;
						};
					};
			  }
			| OktaUserImportRequestDataInput;
		eventType?: string;
		source?: string;
		requestType?: string | OktaRegistrationInlineHookRequestTypeInput;
	};
	'inlineHooks.get': {
		/** `id` of the inline hook */
		inlineHookId: string;
	};
	'inlineHooks.list': {
		/** One of the supported inline hook types */
		type?:
			| 'com.okta.import.transform'
			| 'com.okta.oauth2.tokens.transform'
			| 'com.okta.saml.tokens.transform'
			| 'com.okta.user.credential.password.import'
			| 'com.okta.user.pre-registration'
			| 'com.okta.telephony.provider';
	};
	'inlineHooks.replace': {
		/** `id` of the inline hook */
		inlineHookId: string;
		channel?: OktaInlineHookChannelCreateInput;
		/** The display name of the inline hook */
		name?: string;
		/** Version of the inline hook type. The currently supported version is `1.0.0`. */
		version?: string;
	};
	'inlineHooks.update': {
		/** `id` of the inline hook */
		inlineHookId: string;
		channel?: OktaInlineHookChannelCreateInput;
		/** The display name of the inline hook */
		name?: string;
		/** Version of the inline hook type. The currently supported version is `1.0.0`. */
		version?: string;
	};
	'linkedObject.create': {
		associated?: OktaLinkedObjectDetailsInput;
		primary?: OktaLinkedObjectDetailsInput;
		_links?: OktaLinkedObjectLinksSelfInput;
	};
	'linkedObject.delete': {
		/** Primary or Associated name */
		linkedObjectName: string;
	};
	'linkedObject.get': {
		/** Primary or Associated name */
		linkedObjectName: string;
	};
	'linkedObject.list': Record<string, never>;
	'logStream.activate': {
		/** Unique identifier for the log stream */
		logStreamId: string;
	};
	'logStream.create': {
		name: OktaLogStreamNameInput;
		type: OktaLogStreamTypeInput;
		_links: OktaLogStreamLinksSelfAndLifecycleInput;
		settings: OktaLogStreamSettingsAwsInput | OktaLogStreamSettingsSplunkInput;
	};
	'logStream.deactivate': {
		/** Unique identifier for the log stream */
		logStreamId: string;
	};
	'logStream.delete': {
		/** Unique identifier for the log stream */
		logStreamId: string;
	};
	'logStream.get': {
		/** Unique identifier for the log stream */
		logStreamId: string;
	};
	'logStream.list': {
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
		/** An expression that [filters](/#filter) the returned objects. You can only use the `eq` operator on either the `status` or `type` properties in the filter expression. */
		filter?: string;
	};
	'logStream.replace': {
		/** Unique identifier for the log stream */
		logStreamId: string;
		name: OktaLogStreamNameInput;
		type: OktaLogStreamTypeInput;
		settings:
			| OktaLogStreamSettingsAwsInput
			| OktaLogStreamSettingsSplunkPutInput;
	};
	'networkZone.activate': {
		/** `id` of the Network Zone */
		zoneId: string;
	};
	'networkZone.create': {
		/** Unique name for this Network Zone */
		name: string;
		status?: OktaNetworkZoneStatusInput;
		type: OktaNetworkZoneTypeInput;
		usage?: OktaNetworkZoneUsageInput;
		_links?: OktaLinksSelfAndLifecycleInput;
		/** You can **only** use this parameter when making a request to the Replace the network zone endpoint (`/api/v1/zones/{zoneId}`). Set this parameter to `true` in your request when you update the `DefaultExemptIpZone` to allow IPs through the blocklist. */
		useAsExemptList?: boolean;
		/** The IP addresses (range or CIDR form) for an IP Network Zone. The maximum array length is 150 entries for admin-created IP zones, 1000 entries for IP blocklist zones, and 5000 entries for the default system IP Zone. */
		gateways?: Array<OktaNetworkZoneAddressInput>;
		/** The IP addresses (range or CIDR form) that are allowed to forward a request from gateway addresses for an IP Network Zone. These proxies are automatically trusted by Threat Insights and used to identify the client IP of a request. The maximum array length is 150 entries for admin-created zones… */
		proxies?: Array<OktaNetworkZoneAddressInput> | null;
		asns?:
			| (OktaNetworkZoneAsnsInput & OktaJsonValue)
			| {
					include?: OktaNetworkZoneAsnsInput & OktaJsonValue;
					exclude?: OktaNetworkZoneAsnsInput & OktaJsonValue;
			  };
		/** The proxy type used for a Dynamic Network Zone */
		proxyType?: 'null' | 'Any' | 'Tor' | 'NotTorAnonymizer';
		locations?:
			| (OktaNetworkZoneLocationArrayInput & OktaJsonValue)
			| {
					include?: OktaNetworkZoneLocationArrayInput & OktaJsonValue;
					exclude?: OktaNetworkZoneLocationArrayInput & OktaJsonValue;
			  };
		/** IP services, such as a proxy or VPN, to include or exclude for an Enhanced Dynamic Network Zone */
		ipServiceCategories?: {
			/** IP services to include for an Enhanced Dynamic Network Zone */
			include?: Array<OktaIPServiceCategoryInput>;
			/** IP services to exclude for an Enhanced Dynamic Network Zone */
			exclude?: Array<OktaIPServiceCategoryInput>;
		};
	};
	'networkZone.deactivate': {
		/** `id` of the Network Zone */
		zoneId: string;
	};
	'networkZone.delete': {
		/** `id` of the Network Zone */
		zoneId: string;
	};
	'networkZone.get': {
		/** `id` of the Network Zone */
		zoneId: string;
	};
	'networkZone.list': {
		/** Specifies the pagination cursor for the next page of Network Zones */
		after?: string;
		/** Specifies the number of results for a page */
		limit?: number;
		/** Filters zones by usage, ID, or system expression */
		filter?: string;
	};
	'networkZone.replace': {
		/** `id` of the Network Zone */
		zoneId: string;
		/** Unique name for this Network Zone */
		name: string;
		status?: OktaNetworkZoneStatusInput;
		type: OktaNetworkZoneTypeInput;
		usage?: OktaNetworkZoneUsageInput;
		_links?: OktaLinksSelfAndLifecycleInput;
		/** You can **only** use this parameter when making a request to the Replace the network zone endpoint (`/api/v1/zones/{zoneId}`). Set this parameter to `true` in your request when you update the `DefaultExemptIpZone` to allow IPs through the blocklist. */
		useAsExemptList?: boolean;
		/** The IP addresses (range or CIDR form) for an IP Network Zone. The maximum array length is 150 entries for admin-created IP zones, 1000 entries for IP blocklist zones, and 5000 entries for the default system IP Zone. */
		gateways?: Array<OktaNetworkZoneAddressInput>;
		/** The IP addresses (range or CIDR form) that are allowed to forward a request from gateway addresses for an IP Network Zone. These proxies are automatically trusted by Threat Insights and used to identify the client IP of a request. The maximum array length is 150 entries for admin-created zones… */
		proxies?: Array<OktaNetworkZoneAddressInput> | null;
		asns?:
			| (OktaNetworkZoneAsnsInput & OktaJsonValue)
			| {
					include?: OktaNetworkZoneAsnsInput & OktaJsonValue;
					exclude?: OktaNetworkZoneAsnsInput & OktaJsonValue;
			  };
		/** The proxy type used for a Dynamic Network Zone */
		proxyType?: 'null' | 'Any' | 'Tor' | 'NotTorAnonymizer';
		locations?:
			| (OktaNetworkZoneLocationArrayInput & OktaJsonValue)
			| {
					include?: OktaNetworkZoneLocationArrayInput & OktaJsonValue;
					exclude?: OktaNetworkZoneLocationArrayInput & OktaJsonValue;
			  };
		/** IP services, such as a proxy or VPN, to include or exclude for an Enhanced Dynamic Network Zone */
		ipServiceCategories?: {
			/** IP services to include for an Enhanced Dynamic Network Zone */
			include?: Array<OktaIPServiceCategoryInput>;
			/** IP services to exclude for an Enhanced Dynamic Network Zone */
			exclude?: Array<OktaIPServiceCategoryInput>;
		};
	};
	'oAuth2ResourceServerCredentialsKeys.activate': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** Unique `id` of the Custom Authorization Server JSON Web Key */
		keyId: string;
	};
	'oAuth2ResourceServerCredentialsKeys.add': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** RSA key value (exponent) for key binding */
		e?: string;
		/** Unique identifier of the JSON web key in the custom authorization server's public JWKS */
		kid?: string | null;
		/** Cryptographic algorithm family for the certificate's key pair */
		kty?: string;
		/** RSA key value (modulus) for key binding */
		n?: string;
		/** Status of the JSON Web Key */
		status?: 'ACTIVE' | 'INACTIVE';
		/** Acceptable use of the JSON Web Key */
		use?: string;
	};
	'oAuth2ResourceServerCredentialsKeys.deactivate': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** Unique `id` of the Custom Authorization Server JSON Web Key */
		keyId: string;
	};
	'oAuth2ResourceServerCredentialsKeys.delete': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** Unique `id` of the Custom Authorization Server JSON Web Key */
		keyId: string;
	};
	'oAuth2ResourceServerCredentialsKeys.get': {
		/** `id` of the Authorization Server */
		authServerId: string;
		/** Unique `id` of the Custom Authorization Server JSON Web Key */
		keyId: string;
	};
	'oAuth2ResourceServerCredentialsKeys.list': {
		/** `id` of the Authorization Server */
		authServerId: string;
	};
	'oktaApplicationSettings.get': {
		/** The key name for the Okta app.<br> Supported apps: * Okta Admin Console (`admin-console`) */
		appName: string;
	};
	'oktaApplicationSettings.replace': {
		/** The key name for the Okta app.<br> Supported apps: * Okta Admin Console (`admin-console`) */
		appName: string;
		/** The maximum idle time before the Okta Admin Console session expires. Must be no more than 12 hours. */
		sessionIdleTimeoutMinutes?: number;
		/** The absolute maximum session lifetime of the Okta Admin Console. Must be no more than 7 days. */
		sessionMaxLifetimeMinutes?: number;
	};
	'oktaManagedUserAccount.create': {
		/** The description of the Okta managed user account */
		description?: string;
		/** The user-defined name for the Okta managed user account */
		name: string;
		/** The ID of the Okta user to manage as a service account. This must be an existing user in your Okta org. */
		oktaUserId: string;
		/** A list of IDs of the Okta groups who own the Okta managed user account */
		ownerGroupIds?: Array<string>;
		/** A list of IDs of the Okta users who own the Okta managed user account */
		ownerUserIds?: Array<string>;
	};
	'oktaManagedUserAccount.delete': {
		/** ID of an existing Okta managed user account */
		id: string;
	};
	'oktaManagedUserAccount.get': {
		/** ID of an existing Okta managed user account */
		id: string;
	};
	'oktaManagedUserAccount.list': {
		/** A limit on the number of objects to return */
		limit?: number;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** Searches for Okta managed user accounts where the account name (`name`) or username (`username`) contains the given value */
		match?: string;
	};
	'oktaManagedUserAccount.update': {
		/** ID of an existing Okta managed user account */
		id: string;
		/** The description of the Okta managed user account */
		description?: string;
		/** The user-defined name for the Okta managed user account */
		name?: string;
		/** A list of IDs of the Okta groups who own the Okta managed user account */
		ownerGroupIds?: Array<string>;
		/** A list of IDs of the Okta users who own the Okta managed user account */
		ownerUserIds?: Array<string>;
	};
	'orgCreator.create': {
		admin: OktaOrgCreationAdminInput;
		/** Edition for the org. `SKU` is the only supported value. */
		edition: 'SKU';
		/** Unique name of the org. This name appears in the HTML `<title>` tag of the new org sign-in page. Only less than 4-width UTF-8 encoded characters are allowed. */
		name: string;
		/** Subdomain of the org. Must be unique and include no spaces. */
		subdomain: string;
		/** Default website for the org */
		website?: string;
	};
	'orgSettingAdmin.assign': {
		/** If true, assigns the super admin role by default to new public client apps */
		clientPrivilegesSetting?: boolean;
	};
	'orgSettingAdmin.getAutoAssignAdminAppSetting': Record<string, never>;
	'orgSettingAdmin.getClientPrivilegesSetting': Record<string, never>;
	'orgSettingAdmin.getThirdPartyAdminSetting': Record<string, never>;
	'orgSettingAdmin.updateAutoAssignAdminAppSetting': {
		/** Automatically assigns the Okta Admin Console to the user when an admin role is assigned */
		autoAssignAdminAppSetting?: boolean;
	};
	'orgSettingAdmin.updateThirdPartyAdminSetting': {
		/** Indicates if the third-party admin functionality is enabled */
		thirdPartyAdmin?: boolean;
	};
	'orgSettingCommunication.get': Record<string, never>;
	'orgSettingCommunication.optInUsersToOktaCommunicationEmails': Record<
		string,
		never
	>;
	'orgSettingCommunication.optOutUsersFromOktaCommunicationEmails': Record<
		string,
		never
	>;
	'orgSettingContact.get': {
		/** Type of contact */
		contactType: 'BILLING' | 'TECHNICAL';
	};
	'orgSettingContact.list': Record<string, never>;
	'orgSettingContact.replace': {
		/** Type of contact */
		contactType: 'BILLING' | 'TECHNICAL';
		/** Contact user ID */
		userId?: string;
	};
	'orgSettingCustomization.get': Record<string, never>;
	'orgSettingCustomization.setOrgHideOktaUIFooter': Record<string, never>;
	'orgSettingCustomization.setOrgShowOktaUIFooter': Record<string, never>;
	'orgSettingGeneral.get': Record<string, never>;
	'orgSettingGeneral.replace': {
		/** Primary address of the organization associated with the org */
		address1?: string;
		/** Secondary address of the organization associated with the org */
		address2?: string;
		/** City of the organization associated with the org */
		city?: string;
		/** Name of org */
		companyName?: string;
		/** County of the organization associated with the org */
		country?: string;
		/** Support link of org */
		endUserSupportHelpURL?: string;
		/** Phone number of the organization associated with the org */
		phoneNumber?: string;
		/** Postal code of the organization associated with the org */
		postalCode?: string;
		/** State of the organization associated with the org */
		state?: string;
		/** Support help phone of the organization associated with the org */
		supportPhoneNumber?: string;
		/** Website of the organization associated with the org */
		website?: string;
		_links?: OktaOrgGeneralSettingLinksInput;
	};
	'orgSettingGeneral.update': {
		/** Primary address of the organization associated with the org */
		address1?: string;
		/** Secondary address of the organization associated with the org */
		address2?: string;
		/** City of the organization associated with the org */
		city?: string;
		/** Name of org */
		companyName?: string;
		/** County of the organization associated with the org */
		country?: string;
		/** Support link of org */
		endUserSupportHelpURL?: string;
		/** Phone number of the organization associated with the org */
		phoneNumber?: string;
		/** Postal code of the organization associated with the org */
		postalCode?: string;
		/** State of the organization associated with the org */
		state?: string;
		/** Support help phone of the organization associated with the org */
		supportPhoneNumber?: string;
		/** Website of the organization associated with the org */
		website?: string;
		_links?: OktaOrgGeneralSettingLinksInput;
	};
	'orgSettingMetadata.get': Record<string, never>;
	'orgSettingSupport.getAerialConsent': Record<string, never>;
	'orgSettingSupport.getOrgOktaSupportSettings': Record<string, never>;
	'orgSettingSupport.grant': {
		/** The unique ID of the Aerial account */
		accountId: string;
	};
	'orgSettingSupport.list': Record<string, never>;
	'orgSettingSupport.revoke': {
		/** The unique ID of the Aerial account */
		accountId: string;
	};
	'orgSettingSupport.update': {
		/** Okta Support case number */
		caseNumber: string;
		/** Allows the Okta Support team to sign in to your org as an admin and troubleshoot issues */
		impersonation?: {
			status?: OktaOktaSupportAccessStatusInput;
			/** Expiration date of Okta Support access */
			expiration?: string | null;
		};
		/** Customer allows Okta Support access to self-assigned cases. Support cases are self-assigned when an Okta Support team member creates and assigns the case to themselves. */
		selfAssigned?: {
			status?: OktaSelfAssignedStatusInput;
		};
	};
	'policies.activatePolicy': {
		/** `id` of the policy */
		policyId: string;
	};
	'policies.activatePolicyRule': {
		/** `id` of the policy */
		policyId: string;
		/** `id` of the policy rule */
		ruleId: string;
	};
	'policies.clone': {
		/** `id` of the policy */
		policyId: string;
	};
	'policies.createPolicy': {
		/** This query parameter is only valid for Classic Engine orgs. */
		activate?: boolean;
		/** Description of the policy */
		description?: string;
		/** Name of the policy */
		name: string;
		/** Specifies the order in which this policy is evaluated in relation to the other policies */
		priority?: number;
		status?: OktaLifecycleStatusInput & OktaJsonValue;
		/** Specifies whether Okta created the policy */
		system?: boolean;
		type: OktaPolicyTypeInput;
		_embedded?:
			| {
					/** The resource that this policy controls. For the [Okta account management policy](https://developer.okta.com/docs/guides/okta-account-management-policy/main/#example-response), `END_USER_ACCOUNT_MANAGEMENT` is returned. For other policies, `APP` is returned. */
					resourceType?: string;
			  }
			| { [key: string]: Record<string, OktaJsonValue> };
		_links?: OktaPolicyLinksInput;
		conditions?:
			| string
			| null
			| OktaAuthenticatorEnrollmentPolicyConditionsInput
			| OktaOktaSignOnPolicyConditionsInput
			| OktaPasswordPolicyConditionsInput;
		settings?:
			| OktaAuthenticatorEnrollmentPolicySettingsInput
			| OktaPasswordPolicySettingsInput;
	};
	'policies.createPolicyRule': {
		/** `id` of the policy */
		policyId: string;
		/** Defines the number of policy rules returned. See [Pagination](https://developer.okta.com/docs/api/#pagination). */
		limit?: string;
		/** Set this parameter to `false` to create an `INACTIVE` rule. */
		activate?: boolean;
		/** Name of the rule */
		name?: string;
		/** Priority of the rule */
		priority?: number | null;
		status?: OktaLifecycleStatusInput & OktaJsonValue;
		/** Specifies whether Okta created the policy rule (`system=true`). You can't delete policy rules that have `system` set to `true`. */
		system?: boolean;
		type?: OktaPolicyRuleTypeInput;
		_links?: OktaPolicyLinksInput;
		actions?:
			| OktaAccessPolicyRuleActionsInput
			| OktaPasswordPolicyRuleActionsInput
			| OktaProfileEnrollmentPolicyRuleActionsInput
			| OktaOktaSignOnPolicyRuleActionsInput
			| OktaIdpPolicyRuleActionInput
			| {
					/** This object contains a `failureActions` array that defines the specific action to take when the session protection policy detects a failure */
					postAuthSession?: {
						/** An array of objects that define the action. It can be empty or contain two `action` value pairs. */
						failureActions?: Array<OktaPostAuthSessionFailureActionsObjectInput>;
					};
			  }
			| {
					/** The object that contains the `actions` array */
					entityRisk?: {
						/** The `entityRisk` object's `actions` array can be empty or contain one of two `action` object value pairs. This object determines the specific response to a risk event. */
						actions?: Array<OktaEntityRiskPolicyRuleActionsObjectInput>;
					};
			  }
			| OktaAuthenticatorEnrollmentPolicyRuleActionsInput
			| {
					/** Used to define the actions taken as a result of evaluating session violation detection policy */
					sessionViolationDetection?: {
						policyEvaluation?: OktaSessionViolationDetectionPolicyEvaluationInput;
					};
			  }
			| OktaDeviceSignalCollectionPolicyRuleActionsInput
			| {
					/** The object that contains the `actions` array */
					updateControls?: {
						/** The `updateControls` object's `actions` array supports one action type that determines if an Okta Verify client version update is allowed. */
						actions?: Array<OktaClientUpdatePolicyRuleActionsObjectInput>;
					};
			  }
			| OktaIdentityClaimSourcingPolicyRuleActionInput;
		conditions?:
			| OktaAccessPolicyRuleConditionsInput
			| OktaPasswordPolicyRuleConditionsInput
			| string
			| null
			| OktaOktaSignOnPolicyRuleConditionsInput
			| OktaIdpDiscoveryPolicyRuleConditionInput
			| {
					people?: OktaPolicyPeopleConditionInput;
			  }
			| OktaEntityRiskPolicyRuleConditionsInput
			| OktaAuthenticatorEnrollmentPolicyRuleConditionsInput
			| {
					network?: OktaPolicyNetworkConditionInput;
					riskScore?: OktaSessionViolationDetectionRiskScoreConditionInput;
			  }
			| OktaDeviceSignalCollectionPolicyRuleConditionsInput;
	};
	'policies.createPolicySimulation': {
		/** Use `expand=EVALUATED` to include a list of evaluated but not matched policies and policy rules. Use `expand=RULE` to include details about why a rule condition wasn't matched. */
		expand?: string;
		body: Array<OktaSimulatePolicyBodyInput>;
	};
	'policies.deactivatePolicy': {
		/** `id` of the policy */
		policyId: string;
	};
	'policies.deactivatePolicyRule': {
		/** `id` of the policy */
		policyId: string;
		/** `id` of the policy rule */
		ruleId: string;
	};
	'policies.deletePolicy': {
		/** `id` of the policy */
		policyId: string;
	};
	'policies.deletePolicyResourceMapping': {
		/** `id` of the policy */
		policyId: string;
		/** `id` of the policy resource Mapping */
		mappingId: string;
	};
	'policies.deletePolicyRule': {
		/** `id` of the policy */
		policyId: string;
		/** `id` of the policy rule */
		ruleId: string;
	};
	'policies.getPolicy': {
		/** `id` of the policy */
		policyId: string;
		expand?: string;
	};
	'policies.getPolicyMapping': {
		/** `id` of the policy */
		policyId: string;
		/** `id` of the policy resource Mapping */
		mappingId: string;
	};
	'policies.getPolicyRule': {
		/** `id` of the policy */
		policyId: string;
		/** `id` of the policy rule */
		ruleId: string;
	};
	'policies.listPolicies': {
		/** Specifies the type of policy to return */
		type: OktaPolicyTypeInput;
		/** Refines the query by the `status` of the policy - `ACTIVE` or `INACTIVE` */
		status?: string;
		/** Refines the query by policy name prefix (startWith method) passed in as `q=string` */
		q?: string;
		expand?: string;
		/** Refines the query by sorting on the policy `name` in ascending order */
		sortBy?: string;
		/** Defines the number of policies returned, see [Pagination](https://developer.okta.com/docs/api/#pagination) */
		limit?: string;
		/** Reference to the associated authorization server */
		resourceId?: string;
		/** End page cursor for pagination, see [Pagination](https://developer.okta.com/docs/api/#pagination) */
		after?: string;
	};
	'policies.listPolicyMappings': {
		/** `id` of the policy */
		policyId: string;
	};
	'policies.listPolicyRules': {
		/** `id` of the policy */
		policyId: string;
		/** Defines the number of policy rules returned. See [Pagination](https://developer.okta.com/docs/api/#pagination). */
		limit?: string;
	};
	'policies.map': {
		/** `id` of the policy */
		policyId: string;
		/** [Policy ID](https://developer.okta.com/docs/api/openapi/okta-management/management/tags/policy/#tag/Policy/operation/listPolicies!c=200&path=0/id&t=response) of the app sign-in policy that you want to map */
		resourceId?: string;
		resourceType?: OktaPolicyMappingResourceTypeInput;
	};
	'policies.replacePolicy': {
		/** `id` of the policy */
		policyId: string;
		/** Description of the policy */
		description?: string;
		/** Name of the policy */
		name: string;
		/** Specifies the order in which this policy is evaluated in relation to the other policies */
		priority?: number;
		status?: OktaLifecycleStatusInput & OktaJsonValue;
		/** Specifies whether Okta created the policy */
		system?: boolean;
		type: OktaPolicyTypeInput;
		_embedded?:
			| {
					/** The resource that this policy controls. For the [Okta account management policy](https://developer.okta.com/docs/guides/okta-account-management-policy/main/#example-response), `END_USER_ACCOUNT_MANAGEMENT` is returned. For other policies, `APP` is returned. */
					resourceType?: string;
			  }
			| { [key: string]: Record<string, OktaJsonValue> };
		_links?: OktaPolicyLinksInput;
		conditions?:
			| string
			| null
			| OktaAuthenticatorEnrollmentPolicyConditionsInput
			| OktaOktaSignOnPolicyConditionsInput
			| OktaPasswordPolicyConditionsInput;
		settings?:
			| OktaAuthenticatorEnrollmentPolicySettingsInput
			| OktaPasswordPolicySettingsInput;
	};
	'policies.replacePolicyRule': {
		/** `id` of the policy */
		policyId: string;
		/** `id` of the policy rule */
		ruleId: string;
		/** Name of the rule */
		name?: string;
		/** Priority of the rule */
		priority?: number | null;
		status?: OktaLifecycleStatusInput & OktaJsonValue;
		/** Specifies whether Okta created the policy rule (`system=true`). You can't delete policy rules that have `system` set to `true`. */
		system?: boolean;
		type?: OktaPolicyRuleTypeInput;
		_links?: OktaPolicyLinksInput;
		actions?:
			| OktaAccessPolicyRuleActionsInput
			| OktaPasswordPolicyRuleActionsInput
			| OktaProfileEnrollmentPolicyRuleActionsInput
			| OktaOktaSignOnPolicyRuleActionsInput
			| OktaIdpPolicyRuleActionInput
			| {
					/** This object contains a `failureActions` array that defines the specific action to take when the session protection policy detects a failure */
					postAuthSession?: {
						/** An array of objects that define the action. It can be empty or contain two `action` value pairs. */
						failureActions?: Array<OktaPostAuthSessionFailureActionsObjectInput>;
					};
			  }
			| {
					/** The object that contains the `actions` array */
					entityRisk?: {
						/** The `entityRisk` object's `actions` array can be empty or contain one of two `action` object value pairs. This object determines the specific response to a risk event. */
						actions?: Array<OktaEntityRiskPolicyRuleActionsObjectInput>;
					};
			  }
			| OktaAuthenticatorEnrollmentPolicyRuleActionsInput
			| {
					/** Used to define the actions taken as a result of evaluating session violation detection policy */
					sessionViolationDetection?: {
						policyEvaluation?: OktaSessionViolationDetectionPolicyEvaluationInput;
					};
			  }
			| OktaDeviceSignalCollectionPolicyRuleActionsInput
			| {
					/** The object that contains the `actions` array */
					updateControls?: {
						/** The `updateControls` object's `actions` array supports one action type that determines if an Okta Verify client version update is allowed. */
						actions?: Array<OktaClientUpdatePolicyRuleActionsObjectInput>;
					};
			  }
			| OktaIdentityClaimSourcingPolicyRuleActionInput;
		conditions?:
			| OktaAccessPolicyRuleConditionsInput
			| OktaPasswordPolicyRuleConditionsInput
			| string
			| null
			| OktaOktaSignOnPolicyRuleConditionsInput
			| OktaIdpDiscoveryPolicyRuleConditionInput
			| {
					people?: OktaPolicyPeopleConditionInput;
			  }
			| OktaEntityRiskPolicyRuleConditionsInput
			| OktaAuthenticatorEnrollmentPolicyRuleConditionsInput
			| {
					network?: OktaPolicyNetworkConditionInput;
					riskScore?: OktaSessionViolationDetectionRiskScoreConditionInput;
			  }
			| OktaDeviceSignalCollectionPolicyRuleConditionsInput;
	};
	'principalRateLimit.create': {
		/** The default percentage of a given concurrency limit threshold that the owning principal can consume */
		defaultConcurrencyPercentage?: number;
		/** The default percentage of a given rate limit threshold that the owning principal can consume */
		defaultPercentage?: number;
		/** The unique identifier of the principal. This is the ID of the API token or OAuth 2.0 app. */
		principalId: string;
		principalType: OktaPrincipalTypeInput;
	};
	'principalRateLimit.get': {
		/** ID of the principal rate limit */
		principalRateLimitId: string;
	};
	'principalRateLimit.list': {
		/** Filters the list of principal rate limit entities by the provided principal type (`principalType`). For example, `filter=principalType eq "SSWS_TOKEN"` or `filter=principalType eq "OAUTH_CLIENT"`. */
		filter: string;
		/** The cursor to use for pagination. It's an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination). */
		after?: string;
		/** Specifies the number of items to return in a single response page. */
		limit?: number;
	};
	'principalRateLimit.replace': {
		/** ID of the principal rate limit */
		principalRateLimitId: string;
		/** The default percentage of a given concurrency limit threshold that the owning principal can consume */
		defaultConcurrencyPercentage?: number;
		/** The default percentage of a given rate limit threshold that the owning principal can consume */
		defaultPercentage?: number;
		/** The unique identifier of the principal. This is the ID of the API token or OAuth 2.0 app. */
		principalId: string;
		principalType: OktaPrincipalTypeInput;
	};
	'profileMapping.get': {
		/** `id` of the Mapping */
		mappingId: string;
	};
	'profileMapping.list': {
		/** Mapping `id` that specifies the pagination cursor for the next page of mappings */
		after?: string;
		/** Specifies the number of results per page > **Note:** If you encounter timeout errors with larger values, reduce the limit (for example, `50`) and use pagination with the `after` parameter to retrieve the results. */
		limit?: number;
		/** The user type or app instance ID that acts as the source of expressions in a mapping. If this parameter is included, all returned mappings have this as their `source.id`. */
		sourceId?: string;
		/** The user type or app instance ID that acts as the target of expressions in a mapping. If this parameter is included, all returned mappings have this as their `target.id`. */
		targetId?: string;
	};
	'profileMapping.update': {
		/** `id` of the Mapping */
		mappingId: string;
		properties: OktaProfileMappingPropertyInput;
	};
	'pushProvider.create': {
		/** Display name of the push provider */
		name?: string;
		providerType?: OktaProviderTypeInput;
		_links?: OktaLinksSelfInput;
		configuration?: OktaAPNSConfigurationInput | OktaFCMConfigurationInput;
	};
	'pushProvider.delete': {
		/** Id of the push provider */
		pushProviderId: string;
	};
	'pushProvider.get': {
		/** Id of the push provider */
		pushProviderId: string;
	};
	'pushProvider.list': {
		/** Filters push providers by `providerType` */
		type?: OktaProviderTypeInput;
	};
	'pushProvider.replace': {
		/** Id of the push provider */
		pushProviderId: string;
		/** Display name of the push provider */
		name?: string;
		providerType?: OktaProviderTypeInput;
		_links?: OktaLinksSelfInput;
		configuration?: OktaAPNSConfigurationInput | OktaFCMConfigurationInput;
	};
	'rateLimitSettings.getRateLimitSettingsAdminNotifications': Record<
		string,
		never
	>;
	'rateLimitSettings.getRateLimitSettingsPerClient': Record<string, never>;
	'rateLimitSettings.getRateLimitSettingsWarningThreshold': Record<
		string,
		never
	>;
	'rateLimitSettings.replaceRateLimitSettingsAdminNotifications': {
		notificationsEnabled: boolean;
	};
	'rateLimitSettings.replaceRateLimitSettingsPerClient': {
		/** The default PerClientRateLimitMode that applies to any use case in the absence of a more specific override */
		defaultMode: OktaPerClientRateLimitModeInput;
		/** A map of Per-Client Rate Limit Use Case to the applicable PerClientRateLimitMode. Overrides the `defaultMode` property for the specified use cases. */
		useCaseModeOverrides?: {
			LOGIN_PAGE?: OktaPerClientRateLimitModeInput;
			OAUTH2_AUTHORIZE?: OktaPerClientRateLimitModeInput;
			OIE_APP_INTENT?: OktaPerClientRateLimitModeInput;
		};
	};
	'rateLimitSettings.replaceRateLimitSettingsWarningThreshold': {
		/** The threshold value (percentage) of a rate limit that, when exceeded, triggers a warning notification. By default, this value is 90 for Workforce orgs and 60 for CIAM orgs. */
		warningThreshold: number;
	};
	'realm.create': {
		profile?: OktaRealmProfileInput;
	};
	'realm.delete': {
		/** ID of the realm */
		realmId: string;
	};
	'realm.get': {
		/** ID of the realm */
		realmId: string;
	};
	'realm.list': {
		/** Specifies the number of results returned. Defaults to 10 if `search` is provided. */
		limit?: number;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** Searches for realms with a supported filtering expression for most properties. Searches for realms can be filtered by the contains (`co`) operator. You can only use `co` with the `profile.name` property. See [Operators](https://developer.okta.com/docs/api/#operators). */
		search?: string;
		/** Specifies the field to sort by and can be any single property (for search queries only) */
		sortBy?: string;
		/** Specifies sort order: `asc` or `desc` (for search queries only). This parameter is ignored if `sortBy` isn't present. */
		sortOrder?: string;
	};
	'realm.replace': {
		/** ID of the realm */
		realmId: string;
		profile?: OktaRealmProfileInput;
	};
	'realmAssignment.activate': {
		/** ID of the realm assignment */
		assignmentId: string;
	};
	'realmAssignment.create': {
		actions?: OktaActionsInput;
		conditions?: OktaConditionsInput;
		/** Name of the realm */
		name?: string;
		/** The priority of the realm assignment. The lower the number, the higher the priority. This helps resolve conflicts between realm assignments. > **Note:** When you create realm assignments in bulk, realm assignment priorities must be unique. */
		priority?: number;
	};
	'realmAssignment.deactivate': {
		/** ID of the realm assignment */
		assignmentId: string;
	};
	'realmAssignment.delete': {
		/** ID of the realm assignment */
		assignmentId: string;
	};
	'realmAssignment.execute': {
		/** ID of the realm */
		assignmentId?: string;
	};
	'realmAssignment.get': {
		/** ID of the realm assignment */
		assignmentId: string;
	};
	'realmAssignment.listRealmAssignmentOperations': {
		/** A limit on the number of objects to return */
		limit?: number;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
	};
	'realmAssignment.listRealmAssignments': {
		/** A limit on the number of objects to return */
		limit?: number;
		/** The cursor used for pagination. It represents the priority of the last realm assignment returned in the previous fetch operation. */
		after?: string;
	};
	'realmAssignment.replace': {
		/** ID of the realm assignment */
		assignmentId: string;
		actions?: OktaActionsInput;
		conditions?: OktaConditionsInput;
		name?: string;
		/** The priority of the realm assignment. The lower the number, the higher the priority. This helps resolve conflicts between realm assignments. > **Note:** When you create realm assignments in bulk, realm assignment priorities must be unique. */
		priority?: number;
	};
	'roleAssignmentAUser.assign': {
		/** ID of an existing Okta user */
		userId: string;
		/** Setting this to `true` grants the user third-party admin status */
		disableNotifications?: boolean;
		/** Specify a [standard admin role](/openapi/okta-management/guides/roles/#standard-roles), an [IAM-based standard role](/openapi/okta-management/guides/roles/#iam-based-standard-roles), or `CUSTOM` for a custom role type: */
		type:
			| 'ACCESS_CERTIFICATIONS_ADMIN'
			| 'ACCESS_REQUESTS_ADMIN'
			| 'API_ACCESS_MANAGEMENT_ADMIN'
			| 'APP_ADMIN'
			| 'GROUP_MEMBERSHIP_ADMIN'
			| 'HELP_DESK_ADMIN'
			| 'ORG_ADMIN'
			| 'READ_ONLY_ADMIN'
			| 'REPORT_ADMIN'
			| 'SUPER_ADMIN'
			| 'USER_ADMIN'
			| 'WORKFLOWS_ADMIN'
			| 'CUSTOM';
		/** Resource set ID */
		'resource-set'?: string;
		/** Custom role ID */
		role?: string;
	};
	'roleAssignmentAUser.getRoleAssignmentGovernanceGrant': {
		/** ID of an existing Okta user */
		userId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** Grant ID */
		grantId: string;
	};
	'roleAssignmentAUser.getRoleAssignmentGovernanceGrantResources': {
		/** ID of an existing Okta user */
		userId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** Grant ID */
		grantId: string;
	};
	'roleAssignmentAUser.getUserAssignedRole': {
		/** ID of an existing Okta user */
		userId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
	};
	'roleAssignmentAUser.getUserAssignedRoleGovernance': {
		/** ID of an existing Okta user */
		userId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
	};
	'roleAssignmentAUser.listAssignedRolesForUser': {
		/** ID of an existing Okta user */
		userId: string;
		/** An optional parameter used to return targets configured for the standard role assignment in the `embedded` property. Supported values: `targets/groups` or `targets/catalog/apps` */
		expand?: string;
	};
	'roleAssignmentAUser.listUsersWithRoleAssignments': {
		/** Specifies the pagination cursor for the next page of targets */
		after?: string;
		/** Specifies the number of results returned. Defaults to `100`. */
		limit?: number;
	};
	'roleAssignmentAUser.unassign': {
		/** ID of an existing Okta user */
		userId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
	};
	'roleAssignmentBGroup.assign': {
		/** The `id` of the group */
		groupId: string;
		/** Grants the group third-party admin status when set to `true` */
		disableNotifications?: boolean;
		/** Specify a [standard admin role](/openapi/okta-management/guides/roles/#standard-roles), an [IAM-based standard role](/openapi/okta-management/guides/roles/#iam-based-standard-roles), or `CUSTOM` for a custom role type: */
		type:
			| 'ACCESS_CERTIFICATIONS_ADMIN'
			| 'ACCESS_REQUESTS_ADMIN'
			| 'API_ACCESS_MANAGEMENT_ADMIN'
			| 'APP_ADMIN'
			| 'GROUP_MEMBERSHIP_ADMIN'
			| 'HELP_DESK_ADMIN'
			| 'ORG_ADMIN'
			| 'READ_ONLY_ADMIN'
			| 'REPORT_ADMIN'
			| 'SUPER_ADMIN'
			| 'USER_ADMIN'
			| 'WORKFLOWS_ADMIN'
			| 'CUSTOM';
		/** Resource set ID */
		'resource-set'?: string;
		/** Custom role ID */
		role?: string;
	};
	'roleAssignmentBGroup.get': {
		/** The `id` of the group */
		groupId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
	};
	'roleAssignmentBGroup.list': {
		/** The `id` of the group */
		groupId: string;
		/** An optional parameter used to return targets configured for the standard role assignment in the `embedded` property. Supported values: `targets/groups` or `targets/catalog/apps` */
		expand?: string;
	};
	'roleAssignmentBGroup.unassign': {
		/** The `id` of the group */
		groupId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
	};
	'roleAssignmentClient.assign': {
		/** `client_id` of the app */
		clientId: string;
		/** Specify a [standard admin role](/openapi/okta-management/guides/roles/#standard-roles), an [IAM-based standard role](/openapi/okta-management/guides/roles/#iam-based-standard-roles), or `CUSTOM` for a custom role type: */
		type:
			| 'ACCESS_CERTIFICATIONS_ADMIN'
			| 'ACCESS_REQUESTS_ADMIN'
			| 'API_ACCESS_MANAGEMENT_ADMIN'
			| 'APP_ADMIN'
			| 'GROUP_MEMBERSHIP_ADMIN'
			| 'HELP_DESK_ADMIN'
			| 'ORG_ADMIN'
			| 'READ_ONLY_ADMIN'
			| 'REPORT_ADMIN'
			| 'SUPER_ADMIN'
			| 'USER_ADMIN'
			| 'WORKFLOWS_ADMIN'
			| 'CUSTOM';
		/** Resource set ID */
		'resource-set'?: string;
		/** Custom role ID */
		role?: string;
	};
	'roleAssignmentClient.delete': {
		/** `client_id` of the app */
		clientId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
	};
	'roleAssignmentClient.get': {
		/** `client_id` of the app */
		clientId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
	};
	'roleAssignmentClient.list': {
		/** `client_id` of the app */
		clientId: string;
	};
	'roleBTargetAdmin.assignAllAppsAsTargetToRoleForUser': {
		/** ID of an existing Okta user */
		userId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
	};
	'roleBTargetAdmin.assignAppInstanceTargetToAppAdminRoleForUser': {
		/** ID of an existing Okta user */
		userId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** Name of the app definition (the OIN catalog app key name) */
		appName: string;
		/** Application ID */
		appId: string;
	};
	'roleBTargetAdmin.assignAppTargetToAdminRoleForUser': {
		/** ID of an existing Okta user */
		userId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** Name of the app definition (the OIN catalog app key name) */
		appName: string;
	};
	'roleBTargetAdmin.assignGroupTargetToUserRole': {
		/** ID of an existing Okta user */
		userId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** The `id` of the group */
		groupId: string;
	};
	'roleBTargetAdmin.get': {
		/** ID of an existing Okta user */
		userId: string;
		/** The `id` of the role or Base32 encoded `id` of the role name */
		roleIdOrEncodedRoleId: string;
		/** Specifies the assignment type of the user */
		assignmentType?: 'USER' | 'GROUP';
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
	};
	'roleBTargetAdmin.listApplicationTargetsForApplicationAdministratorRoleForUser': {
		/** ID of an existing Okta user */
		userId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
	};
	'roleBTargetAdmin.listGroupTargetsForRole': {
		/** ID of an existing Okta user */
		userId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
	};
	'roleBTargetAdmin.unassignAppInstanceTargetFromAdminRoleForUser': {
		/** ID of an existing Okta user */
		userId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** Name of the app definition (the OIN catalog app key name) */
		appName: string;
		/** Application ID */
		appId: string;
	};
	'roleBTargetAdmin.unassignAppTargetFromAppAdminRoleForUser': {
		/** ID of an existing Okta user */
		userId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** Name of the app definition (the OIN catalog app key name) */
		appName: string;
	};
	'roleBTargetAdmin.unassignGroupTargetFromUserAdminRole': {
		/** ID of an existing Okta user */
		userId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** The `id` of the group */
		groupId: string;
	};
	'roleBTargetBGroup.assignAppInstanceTargetToAppAdminRoleForGroup': {
		/** The `id` of the group */
		groupId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** Name of the app definition (the OIN catalog app key name) */
		appName: string;
		/** Application ID */
		appId: string;
	};
	'roleBTargetBGroup.assignAppTargetToAdminRoleForGroup': {
		/** The `id` of the group */
		groupId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** Name of the app definition (the OIN catalog app key name) */
		appName: string;
	};
	'roleBTargetBGroup.assignGroupTargetToGroupAdminRole': {
		/** The `id` of the group */
		groupId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		targetGroupId: string;
	};
	'roleBTargetBGroup.listApplicationTargetsForApplicationAdministratorRoleForGroup': {
		/** The `id` of the group */
		groupId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
	};
	'roleBTargetBGroup.listGroupTargetsForGroupRole': {
		/** The `id` of the group */
		groupId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
	};
	'roleBTargetBGroup.unassignAppInstanceTargetToAppAdminRoleForGroup': {
		/** The `id` of the group */
		groupId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** Name of the app definition (the OIN catalog app key name) */
		appName: string;
		/** Application ID */
		appId: string;
	};
	'roleBTargetBGroup.unassignAppTargetToAdminRoleForGroup': {
		/** The `id` of the group */
		groupId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** Name of the app definition (the OIN catalog app key name) */
		appName: string;
	};
	'roleBTargetBGroup.unassignGroupTargetFromGroupAdminRole': {
		/** The `id` of the group */
		groupId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		targetGroupId: string;
	};
	'roleBTargetClient.assignAppTargetInstanceRoleForClient': {
		/** `client_id` of the app */
		clientId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** Name of the app definition (the OIN catalog app key name) */
		appName: string;
		/** Application ID */
		appId: string;
	};
	'roleBTargetClient.assignAppTargetRoleToClient': {
		/** `client_id` of the app */
		clientId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** Name of the app definition (the OIN catalog app key name) */
		appName: string;
	};
	'roleBTargetClient.assignGroupTargetRoleForClient': {
		/** `client_id` of the app */
		clientId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** The `id` of the group */
		groupId: string;
	};
	'roleBTargetClient.listAppTargetRoleToClient': {
		/** `client_id` of the app */
		clientId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
	};
	'roleBTargetClient.listGroupTargetRoleForClient': {
		/** `client_id` of the app */
		clientId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** A limit on the number of objects to return */
		limit?: number;
	};
	'roleBTargetClient.removeAppTargetInstanceRoleForClient': {
		/** `client_id` of the app */
		clientId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** Name of the app definition (the OIN catalog app key name) */
		appName: string;
		/** Application ID */
		appId: string;
	};
	'roleBTargetClient.removeAppTargetRoleFromClient': {
		/** `client_id` of the app */
		clientId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** Name of the app definition (the OIN catalog app key name) */
		appName: string;
	};
	'roleBTargetClient.removeGroupTargetRoleFromClient': {
		/** `client_id` of the app */
		clientId: string;
		/** The `id` of the role assignment */
		roleAssignmentId: string;
		/** The `id` of the group */
		groupId: string;
	};
	'roleCResourceSet.create': {
		/** Description of the resource set */
		description: string;
		/** Unique name for the resource set */
		label: string;
		/** The endpoint (URL) that references all resource objects included in the resource set. Resources are identified by either an Okta Resource Name (ORN) or by a REST URL format. See [Okta Resource Name](/openapi/okta-management/guides/roles/#okta-resource-name-orn). */
		resources: Array<string>;
	};
	'roleCResourceSet.delete': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
	};
	'roleCResourceSet.get': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
	};
	'roleCResourceSet.list': {
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
	};
	'roleCResourceSet.replace': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
		/** Description of the resource set */
		description?: string;
		/** Unique label for the resource set */
		label?: string;
		_links?: OktaLinksSelfInput & {
			resources?: OktaHrefObjectResourceSetResourcesLinkInput;
			bindings?: OktaHrefObjectBindingsLinkInput;
		};
	};
	'roleCResourceSetResource.addResourceSetResource': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
		conditions: OktaResourceConditionsInput;
		/** Resource in ORN or REST API URL format */
		resourceOrnOrUrl: string;
	};
	'roleCResourceSetResource.addResourceSetResources': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
		/** A list of resources to add to the resource set */
		additions?: Array<string>;
	};
	'roleCResourceSetResource.delete': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
		/** `id` of the resource */
		resourceId: string;
	};
	'roleCResourceSetResource.get': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
		/** `id` of the resource */
		resourceId: string;
	};
	'roleCResourceSetResource.list': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
		/** Specifies the pagination cursor for the next page of targets */
		after?: string;
		/** Specifies the number of results returned. Defaults to `100`. */
		limit?: number;
	};
	'roleCResourceSetResource.replace': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
		/** `id` of the resource */
		resourceId: string;
		conditions?: OktaResourceConditionsInput;
	};
	'roleDResourceSetBinding.create': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
		/** URLs to user and/or group instances that are assigned to the role */
		members?: Array<string>;
		/** Unique key for the role */
		role?: string;
	};
	'roleDResourceSetBinding.delete': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
		/** `id` or `label` of the role */
		roleIdOrLabel: string;
	};
	'roleDResourceSetBinding.get': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
		/** `id` or `label` of the role */
		roleIdOrLabel: string;
	};
	'roleDResourceSetBinding.list': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
	};
	'roleDResourceSetBindingMember.add': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
		/** `id` or `label` of the role */
		roleIdOrLabel: string;
		/** A list of member resources to add to the role resource set binding */
		additions?: Array<string>;
	};
	'roleDResourceSetBindingMember.get': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
		/** `id` or `label` of the role */
		roleIdOrLabel: string;
		/** `id` of the member */
		memberId: string;
	};
	'roleDResourceSetBindingMember.list': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
		/** `id` or `label` of the role */
		roleIdOrLabel: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
	};
	'roleDResourceSetBindingMember.unassign': {
		/** `id` or `label` of the resource set */
		resourceSetIdOrLabel: string;
		/** `id` or `label` of the role */
		roleIdOrLabel: string;
		/** `id` of the member */
		memberId: string;
	};
	'roleECustom.create': {
		/** Description of the role */
		description: string;
		/** Unique label for the role */
		label: string;
		/** Array of permissions that the role grants. See [Permissions](/openapi/okta-management/guides/permissions). */
		permissions: Array<string>;
	};
	'roleECustom.delete': {
		/** `id` or `label` of the role */
		roleIdOrLabel: string;
	};
	'roleECustom.get': {
		/** `id` or `label` of the role */
		roleIdOrLabel: string;
	};
	'roleECustom.list': {
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
	};
	'roleECustom.replace': {
		/** `id` or `label` of the role */
		roleIdOrLabel: string;
		/** Description of the role */
		description: string;
		/** Unique label for the role */
		label: string;
	};
	'roleECustomPermission.create': {
		/** `id` or `label` of the role */
		roleIdOrLabel: string;
		/** An Okta [permission](/openapi/okta-management/guides/permissions) */
		permissionType: string;
		conditions?: OktaPermissionConditionsInput;
	};
	'roleECustomPermission.delete': {
		/** `id` or `label` of the role */
		roleIdOrLabel: string;
		/** An Okta [permission](/openapi/okta-management/guides/permissions) */
		permissionType: string;
	};
	'roleECustomPermission.get': {
		/** `id` or `label` of the role */
		roleIdOrLabel: string;
		/** An Okta [permission](/openapi/okta-management/guides/permissions) */
		permissionType: string;
	};
	'roleECustomPermission.list': {
		/** `id` or `label` of the role */
		roleIdOrLabel: string;
	};
	'roleECustomPermission.replace': {
		/** `id` or `label` of the role */
		roleIdOrLabel: string;
		/** An Okta [permission](/openapi/okta-management/guides/permissions) */
		permissionType: string;
		conditions?: OktaPermissionConditionsInput;
	};
	'sSFReceiver.activate': {
		/** `id` of the security events provider instance */
		securityEventProviderId: string;
	};
	'sSFReceiver.create': {
		/** The name of the security events provider instance */
		name: string;
		/** Information about the security events provider for signal ingestion */
		settings:
			| OktaSecurityEventsProviderSettingsSSFCompliantInput
			| OktaSecurityEventsProviderSettingsNonSSFCompliantInput;
		/** The app type of the security events provider */
		type: string;
	};
	'sSFReceiver.deactivate': {
		/** `id` of the security events provider instance */
		securityEventProviderId: string;
	};
	'sSFReceiver.delete': {
		/** `id` of the security events provider instance */
		securityEventProviderId: string;
	};
	'sSFReceiver.get': {
		/** `id` of the security events provider instance */
		securityEventProviderId: string;
	};
	'sSFReceiver.list': Record<string, never>;
	'sSFReceiver.replace': {
		/** `id` of the security events provider instance */
		securityEventProviderId: string;
		/** The name of the security events provider instance */
		name: string;
		/** Information about the security events provider for signal ingestion */
		settings:
			| OktaSecurityEventsProviderSettingsSSFCompliantInput
			| OktaSecurityEventsProviderSettingsNonSSFCompliantInput;
		/** The app type of the security events provider */
		type: string;
	};
	'sSFSecurityEventToken.publish': {
		/** The request body is a signed [SET](https://datatracker.ietf.org/doc/html/rfc8417), which is a type of JSON Web Token (JWT). For SET JWT header and body descriptions, see [SET JWT header](/openapi/okta-management/management/ssfsecurityeventtoken/securityeventtokenrequestjwtheader) and [SET JWT… */
		file: FileInput;
	};
	'sSFTransmitter.create': {
		delivery: OktaStreamConfigurationDeliveryInput;
		/** The events (mapped by the array of event type URIs) that the receiver wants to receive */
		events_requested: Array<string>;
		/** The subject identifier format expected for any SET transmitted. */
		format?: 'iss_sub';
	};
	'sSFTransmitter.delete': {
		/** The ID of the specified SSF Stream configuration */
		stream_id?: string;
	};
	'sSFTransmitter.getSsfStreamStatus': {
		/** The ID of the specified SSF stream configuration */
		stream_id: string;
	};
	'sSFTransmitter.getSsfStreams': {
		/** The ID of the specified SSF stream configuration */
		stream_id?: string;
	};
	'sSFTransmitter.getWellknownSsfMetadata': Record<string, never>;
	'sSFTransmitter.replace': {
		/** The audience used in the SET. This value is set as `aud` in the claim. A read-only parameter that is set by the transmitter. If this parameter is included in the request, the value must match the expected value from the transmitter. */
		aud?: string | Array<string>;
		delivery: OktaStreamConfigurationDeliveryInput;
		/** The events (mapped by the array of event type URIs) that the transmitter actually delivers to the SSF stream. A read-only parameter that is set by the transmitter. If this parameter is included in the request, the value must match the expected value from the transmitter. */
		events_delivered?: Array<string>;
		/** The events (mapped by the array of event type URIs) that the receiver wants to receive */
		events_requested: Array<string>;
		/** An array of event type URIs that the transmitter supports. A read-only parameter that is set by the transmitter. If this parameter is included in the request, the value must match the expected value from the transmitter. */
		events_supported?: Array<string>;
		/** The subject identifier format expected for any SET transmitted. */
		format?: 'iss_sub';
		/** The issuer used in security event tokens (SETs). This value is set as `iss` in the claim. A read-only parameter that is set by the transmitter. If this parameter is included in the request, the value must match the expected value from the transmitter. */
		iss?: string;
		/** The minimum amount of time, in seconds, between two verification requests. A read-only parameter that is set by the transmitter. If this parameter is included in the request, the value must match the expected value from the transmitter. */
		min_verification_interval?: number | null;
		/** The ID of the SSF stream configuration */
		stream_id?: string;
	};
	'sSFTransmitter.update': {
		/** The audience used in the SET. This value is set as `aud` in the claim. A read-only parameter that is set by the transmitter. If this parameter is included in the request, the value must match the expected value from the transmitter. */
		aud?: string | Array<string>;
		delivery: OktaStreamConfigurationDeliveryInput;
		/** The events (mapped by the array of event type URIs) that the transmitter actually delivers to the SSF stream. A read-only parameter that is set by the transmitter. If this parameter is included in the request, the value must match the expected value from the transmitter. */
		events_delivered?: Array<string>;
		/** The events (mapped by the array of event type URIs) that the receiver wants to receive */
		events_requested: Array<string>;
		/** An array of event type URIs that the transmitter supports. A read-only parameter that is set by the transmitter. If this parameter is included in the request, the value must match the expected value from the transmitter. */
		events_supported?: Array<string>;
		/** The subject identifier format expected for any SET transmitted. */
		format?: 'iss_sub';
		/** The issuer used in security event tokens (SETs). This value is set as `iss` in the claim. A read-only parameter that is set by the transmitter. If this parameter is included in the request, the value must match the expected value from the transmitter. */
		iss?: string;
		/** The minimum amount of time, in seconds, between two verification requests. A read-only parameter that is set by the transmitter. If this parameter is included in the request, the value must match the expected value from the transmitter. */
		min_verification_interval?: number | null;
		/** The ID of the SSF stream configuration */
		stream_id?: string;
	};
	'sSFTransmitter.verify': {
		/** An arbitrary string that Okta as a transmitter must echo back to the event receiver in the verification event's payload */
		state?: string;
		/** The ID of the SSF stream configuration */
		stream_id: string;
	};
	'schema.getApplicationUserSchema': {
		/** Application ID */
		appId: string;
	};
	'schema.getGroupSchema': Record<string, never>;
	'schema.getLogStreamSchema': {
		logStreamType: OktaLogStreamTypeInput;
	};
	'schema.getUserSchema': {
		/** Schema ID. You can also use `default` to refer to the default user type schema. */
		schemaId: string;
	};
	'schema.list': Record<string, never>;
	'schema.updateApplicationUserProfile': {
		/** Application ID */
		appId: string;
		/** User profile subschemas The profile object for a user is defined by a composite schema of base and custom properties using a JSON path to reference subschemas. The `#base` properties are defined and versioned by Okta, while `#custom` properties are extensible. Custom property names for the… */
		definitions?: OktaUserSchemaDefinitionsInput;
		/** User Object Properties */
		properties?: OktaUserSchemaPropertiesInput;
		/** User-defined display name for the schema */
		title?: string;
		_links?: OktaLinksSelfInput;
	};
	'schema.updateGroupSchema': {
		definitions?: OktaGroupSchemaDefinitionsInput;
		/** Description for the schema */
		description?: string;
		/** Group object properties */
		properties?: OktaUserSchemaPropertiesInput;
		/** User-defined display name for the schema */
		title?: string;
		_links?: OktaLinksSelfInput;
	};
	'schema.updateUserProfile': {
		/** Schema ID. You can also use `default` to refer to the default user type schema. */
		schemaId: string;
		/** User profile subschemas The profile object for a user is defined by a composite schema of base and custom properties using a JSON path to reference subschemas. The `#base` properties are defined and versioned by Okta, while `#custom` properties are extensible. Custom property names for the… */
		definitions?: OktaUserSchemaDefinitionsInput;
		/** User Object Properties */
		properties?: OktaUserSchemaPropertiesInput;
		/** User-defined display name for the schema */
		title?: string;
		_links?: OktaLinksSelfInput;
	};
	'serviceAccount.create': {
		/** The [ORN](/openapi/okta-management/guides/roles/#okta-resource-name-orn) of the relevant resource. Use the specific app ORN format (`orn:{partition}:idp:{yourOrgId}:apps:{appType}:{appId}`) to identify an Okta app instance in your org. */
		containerOrn: string;
		/** The description of the app service account */
		description?: string;
		/** The user-defined name for the app service account */
		name: string;
		/** A list of IDs of the Okta groups who own the app service account */
		ownerGroupIds?: Array<string>;
		/** A list of IDs of the Okta users who own the app service account */
		ownerUserIds?: Array<string>;
		/** The app service account password */
		password: string;
		status?: OktaServiceAccountStatusInput;
		statusDetail?: OktaServiceAccountStatusDetailInput;
		/** The username that serves as the direct link to your managed app account. Ensure that this value precisely matches the identifier of the target app account. */
		username: string;
	};
	'serviceAccount.delete': {
		/** ID of an existing service account */
		id: string;
	};
	'serviceAccount.get': {
		/** ID of an existing service account */
		id: string;
	};
	'serviceAccount.list': {
		/** A limit on the number of objects to return */
		limit?: number;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** Searches for app service accounts where the account name (`name`), username (`username`), app instance label (`containerInstanceName`), or OIN app key name (`containerGlobalName`) contains the given value */
		match?: string;
	};
	'serviceAccount.update': {
		/** ID of an existing service account */
		id: string;
		/** The description of the app service account */
		description?: string;
		/** The user-defined name for the app service account */
		name?: string;
		/** A list of IDs of the Okta groups who own the app service account */
		ownerGroupIds?: Array<string>;
		/** A list of IDs of the Okta users who own the app service account */
		ownerUserIds?: Array<string>;
	};
	'session.get': {
		/** `id` of the session */
		sessionId: string;
	};
	'session.refresh': {
		/** `id` of the session */
		sessionId: string;
	};
	'session.revoke': {
		/** `id` of the session */
		sessionId: string;
	};
	'subscription.getSubscriptionsNotificationTypeRole': {
		/** A reference to an existing role. Standard roles require a `roleType`, while Custom Roles require a `roleId`. See [Standard roles](/openapi/okta-management/guides/roles/#standard-roles). */
		roleRef: OktaRoleTypeInput | OktaRoleIdInput;
		notificationType: OktaNotificationTypeInput;
	};
	'subscription.getSubscriptionsNotificationTypeUser': {
		/** The unique ID of the user */
		userId: string;
		notificationType: OktaNotificationTypeInput;
	};
	'subscription.listSubscriptionsRole': {
		/** A reference to an existing role. Standard roles require a `roleType`, while Custom Roles require a `roleId`. See [Standard roles](/openapi/okta-management/guides/roles/#standard-roles). */
		roleRef: OktaRoleTypeInput | OktaRoleIdInput;
	};
	'subscription.listSubscriptionsUser': {
		/** The unique ID of the user */
		userId: string;
	};
	'subscription.subscribeByNotificationTypeRole': {
		/** A reference to an existing role. Standard roles require a `roleType`, while Custom Roles require a `roleId`. See [Standard roles](/openapi/okta-management/guides/roles/#standard-roles). */
		roleRef: OktaRoleTypeInput | OktaRoleIdInput;
		notificationType: OktaNotificationTypeInput;
	};
	'subscription.subscribeByNotificationTypeUser': {
		/** The unique ID of the user */
		userId: string;
		notificationType: OktaNotificationTypeInput;
	};
	'subscription.unsubscribeByNotificationTypeRole': {
		/** A reference to an existing role. Standard roles require a `roleType`, while Custom Roles require a `roleId`. See [Standard roles](/openapi/okta-management/guides/roles/#standard-roles). */
		roleRef: OktaRoleTypeInput | OktaRoleIdInput;
		notificationType: OktaNotificationTypeInput;
	};
	'subscription.unsubscribeByNotificationTypeUser': {
		/** The unique ID of the user */
		userId: string;
		notificationType: OktaNotificationTypeInput;
	};
	'systemLog.list': {
		/** Filters the lower time bound of the log events `published` property for bounded queries or persistence time for polling queries */
		since?: string;
		/** Filters the upper time bound of the log events `published` property for bounded queries or persistence time for polling queries. */
		until?: string;
		/** Retrieves the next page of results. Okta returns a link in the HTTP Header (`rel=next`) that includes the after query parameter */
		after?: string;
		/** Filter expression that filters the results. All operators except [ ] are supported. See [Filter](https://developer.okta.com/docs/api/#filter) and [Operators](https://developer.okta.com/docs/api/#operators). */
		filter?: string;
		/** Filters log events results by one or more case insensitive keywords. */
		q?: string;
		/** Sets the number of results that are returned in the response */
		limit?: number;
		/** The order of the returned events that are sorted by the `published` property */
		sortOrder?: 'ASCENDING' | 'DESCENDING';
	};
	'template.create': {
		/** Human-readable name of the Template */
		name?: string;
		/** Text of the Template, including any [macros](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Template/) */
		template?: string;
		translations?: OktaSmsTemplateTranslationsInput;
		type?: OktaSmsTemplateTypeInput;
	};
	'template.delete': {
		/** `id` of the Template */
		templateId: string;
	};
	'template.get': {
		/** `id` of the Template */
		templateId: string;
	};
	'template.list': {
		templateType?: OktaSmsTemplateTypeInput;
	};
	'template.replace': {
		/** `id` of the Template */
		templateId: string;
		/** Human-readable name of the Template */
		name?: string;
		/** Text of the Template, including any [macros](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Template/) */
		template?: string;
		translations?: OktaSmsTemplateTranslationsInput;
		type?: OktaSmsTemplateTypeInput;
	};
	'template.update': {
		/** `id` of the Template */
		templateId: string;
		/** Human-readable name of the Template */
		name?: string;
		/** Text of the Template, including any [macros](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/Template/) */
		template?: string;
		translations?: OktaSmsTemplateTranslationsInput;
		type?: OktaSmsTemplateTypeInput;
	};
	'themes.deleteBrandThemeBackgroundImage': {
		/** The ID of the brand */
		brandId: string;
		/** The ID of the theme */
		themeId: string;
	};
	'themes.deleteBrandThemeFavicon': {
		/** The ID of the brand */
		brandId: string;
		/** The ID of the theme */
		themeId: string;
	};
	'themes.deleteBrandThemeLogo': {
		/** The ID of the brand */
		brandId: string;
		/** The ID of the theme */
		themeId: string;
	};
	'themes.get': {
		/** The ID of the brand */
		brandId: string;
		/** The ID of the theme */
		themeId: string;
	};
	'themes.list': {
		/** The ID of the brand */
		brandId: string;
	};
	'themes.replace': {
		/** The ID of the brand */
		brandId: string;
		/** The ID of the theme */
		themeId: string;
		emailTemplateTouchPointVariant: OktaEmailTemplateTouchPointVariantInput;
		endUserDashboardTouchPointVariant: OktaEndUserDashboardTouchPointVariantInput;
		errorPageTouchPointVariant: OktaErrorPageTouchPointVariantInput;
		loadingPageTouchPointVariant?: OktaLoadingPageTouchPointVariantInput;
		/** Primary color contrast hex code */
		primaryColorContrastHex?: string;
		/** Primary color hex code */
		primaryColorHex: string;
		/** Secondary color contrast hex code */
		secondaryColorContrastHex?: string;
		/** Secondary color hex code */
		secondaryColorHex: string;
		signInPageTouchPointVariant: OktaSignInPageTouchPointVariantInput;
		_links?: OktaLinksSelfInput;
	};
	'themes.uploadBrandThemeBackgroundImage': {
		/** The ID of the brand */
		brandId: string;
		/** The ID of the theme */
		themeId: string;
		file: FileInput;
	};
	'themes.uploadBrandThemeFavicon': {
		/** The ID of the brand */
		brandId: string;
		/** The ID of the theme */
		themeId: string;
		file: FileInput;
	};
	'themes.uploadBrandThemeLogo': {
		/** The ID of the brand */
		brandId: string;
		/** The ID of the theme */
		themeId: string;
		file: FileInput;
	};
	'threatInsight.get': Record<string, never>;
	'threatInsight.update': {
		/** Specifies how Okta responds to authentication requests from suspicious IP addresses */
		action: 'none' | 'audit' | 'block';
		/** Accepts a list of [Network Zone](/openapi/okta-management/management/networkzone/) IDs. IPs in the excluded network zones aren't logged or blocked. This ensures that traffic from known, trusted IPs isn't accidentally logged or blocked. */
		excludeZones?: Array<string>;
		_links?: OktaLinksSelfInput;
	};
	'trustedOrigin.activate': {
		/** `id` of the trusted origin */
		trustedOriginId: string;
	};
	'trustedOrigin.create': {
		name?: OktaTrustedOriginNameInput;
		origin?: OktaTrustedOriginOriginInput;
		scopes?: OktaTrustedOriginScopesInput;
	};
	'trustedOrigin.deactivate': {
		/** `id` of the trusted origin */
		trustedOriginId: string;
	};
	'trustedOrigin.delete': {
		/** `id` of the trusted origin */
		trustedOriginId: string;
	};
	'trustedOrigin.get': {
		/** `id` of the trusted origin */
		trustedOriginId: string;
	};
	'trustedOrigin.list': {
		/** A search string that prefix matches against the `name` and `origin` */
		q?: string;
		/** [Filter](https://developer.okta.com/docs/api/#filter) trusted origins with a supported expression for a subset of properties. You can filter on the following properties: `name`, `origin`, `status`, and `type` (type of scopes). */
		filter?: string;
		/** After cursor provided by a prior request */
		after?: string;
		/** Specifies the number of results */
		limit?: number;
	};
	'trustedOrigin.replace': {
		/** `id` of the trusted origin */
		trustedOriginId: string;
		/** The ID of the user who created the trusted origin */
		createdBy?: string;
		/** The ID of the user who last updated the trusted origin */
		lastUpdatedBy?: string;
		name?: OktaTrustedOriginNameInput;
		origin?: OktaTrustedOriginOriginInput;
		scopes?: OktaTrustedOriginScopesInput;
		status?: OktaLifecycleStatusInput;
		_links?: OktaLinksSelfAndLifecycleInput;
	};
	'uISchema.create': {
		uiSchema?: OktaUISchemaObjectInput;
	};
	'uISchema.delete': {
		/** The unique ID of the UI Schema */
		id: string;
	};
	'uISchema.get': {
		/** The unique ID of the UI Schema */
		id: string;
	};
	'uISchema.list': Record<string, never>;
	'uISchema.replace': {
		/** The unique ID of the UI Schema */
		id: string;
		uiSchema?: OktaUISchemaObjectInput;
	};
	'userAuthenticatorEnrollments.createAuthenticatorEnrollment': {
		/** ID of an existing Okta user */
		userId: string;
		/** Unique identifier of the `phone` authenticator */
		authenticatorId: string;
		profile: OktaAuthenticatorProfileInput;
	};
	'userAuthenticatorEnrollments.createTacAuthenticatorEnrollment': {
		/** ID of an existing Okta user */
		userId: string;
		/** Unique identifier of the TAC authenticator */
		authenticatorId: string;
		profile?: OktaAuthenticatorProfileTacRequestInput;
	};
	'userAuthenticatorEnrollments.delete': {
		/** ID of an existing Okta user */
		userId: string;
		/** Unique identifier of an enrollment */
		enrollmentId: string;
	};
	'userAuthenticatorEnrollments.get': {
		/** ID of an existing Okta user */
		userId: string;
		/** Unique identifier of an enrollment */
		enrollmentId: string;
		/** Indicates whether or not the identifier of an authenticator enrollment is disclosed or anonymized. If it's included in the operation query, then the identifier of the authenticator enrollment (the actual phone number, for example) is included in the response. */
		discloseIdentifiers?: Array<'phone'>;
	};
	'userAuthenticatorEnrollments.list': {
		/** ID of an existing Okta user */
		userId: string;
		/** Indicates whether or not the identifier of an authenticator enrollment is disclosed or anonymized. If it's included in the operation query, then the identifier of the authenticator enrollment (the actual phone number, for example) is included in the response. */
		discloseIdentifiers?: Array<'phone'>;
	};
	'userClassification.get': {
		/** ID of an existing Okta user */
		userId: string;
	};
	'userClassification.replace': {
		/** ID of an existing Okta user */
		userId: string;
		type?: OktaClassificationTypeInput;
	};
	'userCred.changePassword': {
		/** ID of an existing Okta user */
		userId: string;
		/** If true, validates against the password minimum age policy */
		strict?: boolean;
		newPassword?: OktaPasswordCredentialInput;
		oldPassword?: OktaPasswordCredentialInput;
		/** When set to `true`, revokes all user sessions, except for the current session */
		revokeSessions?: boolean;
	};
	'userCred.changeRecoveryQuestion': {
		/** ID of an existing Okta user */
		userId: string;
		password?: OktaPasswordCredentialInput;
		provider?: OktaAuthenticationProviderInput;
		recovery_question?: OktaRecoveryQuestionCredentialInput;
	};
	'userCred.expirePassword': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
	};
	'userCred.expirePasswordWithTempPassword': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
		/** Revokes the user's existing sessions if `true` */
		revokeSessions?: boolean;
	};
	'userCred.forgotPassword': {
		/** ID of an existing Okta user */
		userId: string;
		/** Sends a forgot password email to the user if `true` */
		sendEmail?: boolean;
	};
	'userCred.forgotPasswordSetNewPassword': {
		/** ID of an existing Okta user */
		userId: string;
		sendEmail?: boolean;
		password?: OktaPasswordCredentialInput;
		provider?: OktaAuthenticationProviderInput;
		recovery_question?: OktaRecoveryQuestionCredentialInput;
	};
	'userCred.reset': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
		sendEmail: boolean;
		/** Revokes all user sessions, except for the current session, if set to `true` */
		revokeSessions?: boolean;
	};
	'userFactor.activate': {
		/** ID of an existing Okta user */
		userId: string;
		/** ID of an existing user factor */
		factorId: string;
		passCode?: OktaUserFactorPassCodeInput;
		useNumberMatchingChallenge?: OktaUseNumberMatchingChallengeInput;
		clientData?: string;
		/** Base64-encoded registration data from the U2F token */
		registrationData?: string;
		/** Base64-encoded attestation from the Passkey (FIDO2 WebAuthn) authenticator */
		attestation?: string;
	};
	'userFactor.enroll': {
		/** ID of an existing Okta user */
		userId: string;
		/** If `true`, indicates that you are replacing the currently registered phone number for the specified user. This parameter is ignored if the existing phone number is used by an activated factor. */
		updatePhone?: boolean;
		/** ID of an existing custom SMS template. See the [SMS Templates API](../Template). This parameter is only used by `sms` factors. If the provided ID doesn't exist, the default template is used instead. */
		templateId?: string;
		/** Defines how long the token remains valid */
		tokenLifetimeSeconds?: number;
		/** If `true`, the factor is immediately activated as part of the enrollment. An activation process isn't required. Currently auto-activation is supported by `sms`, `call`, `email` and `token:hotp` (Custom TOTP) factors. */
		activate?: boolean;
		/** An ISO 639-1 two-letter language code that defines a localized message to send. This parameter is only used by `sms` factors. If a localized message doesn't exist or the `templateId` is incorrect, the default template is used instead. */
		acceptLanguage?: string;
		factorType?: OktaJsonValue | OktaUserFactorTypeInput;
		profile?:
			| OktaUserFactorCallProfileInput
			| OktaUserFactorEmailProfileInput
			| OktaUserFactorPushProfileInput
			| OktaUserFactorSecurityQuestionProfileInput
			| OktaUserFactorSMSProfileInput
			| OktaUserFactorTokenProfileInput
			| OktaUserFactorTokenHOTPProfileInput
			| OktaUserFactorU2FProfileInput
			| OktaUserFactorWebProfileInput
			| OktaUserFactorWebAuthnProfileInput;
		provider?:
			| 'OKTA'
			| 'RSA'
			| 'SYMANTEC'
			| 'YUBICO'
			| 'CUSTOM'
			| 'GOOGLE'
			| 'FIDO'
			| 'DUO';
		status?: OktaUserFactorStatusInput;
		_links?: OktaUserFactorLinksInput;
		verify?:
			| (
					| OktaUserFactorTokenVerifyRSAInput
					| OktaUserFactorTokenVerifySymantecInput
			  )
			| {
					/** OTP for the current time window */
					passCode?: string;
			  };
		/** ID of an existing Custom TOTP factor profile. To create this, see [Custom TOTP factor](https://help.okta.com/okta_help.htm?id=ext-mfa-totp). */
		factorProfileId?: string;
	};
	'userFactor.getFactor': {
		/** ID of an existing Okta user */
		userId: string;
		/** ID of an existing user factor */
		factorId: string;
	};
	'userFactor.getFactorTransactionStatus': {
		/** ID of an existing Okta user */
		userId: string;
		/** ID of an existing user factor */
		factorId: string;
		/** ID of an existing factor verification transaction */
		transactionId: string;
	};
	'userFactor.getYubikeyOtpTokenById': {
		/** The YubiKey OTP token ID */
		tokenId: string;
	};
	'userFactor.listFactors': {
		/** ID of an existing Okta user */
		userId: string;
	};
	'userFactor.listSupportedFactors': {
		/** ID of an existing Okta user */
		userId: string;
	};
	'userFactor.listSupportedSecurityQuestions': {
		/** ID of an existing Okta user */
		userId: string;
	};
	'userFactor.listYubikeyOtpTokens': {
		/** Specifies the pagination cursor for the next page of tokens */
		after?: string;
		/** Embeds the [user](/openapi/okta-management/management/tags/user) resource if the YubiKey token is assigned to a user and `expand` is set to `user` */
		expand?: string;
		/** The expression used to filter tokens */
		filter?:
			| 'profile.email'
			| 'profile.serial'
			| 'activated'
			| 'user.id'
			| 'created'
			| 'status'
			| 'lastVerified';
		/** Returns tokens in a CSV to download instead of in the response. When you use this query parameter, the `limit` default changes to 1000. */
		forDownload?: boolean;
		/** Specifies the number of results per page */
		limit?: number;
		/** The value of how the tokens are sorted */
		sortBy?:
			| 'profile.email'
			| 'profile.serial'
			| 'activated'
			| 'user.id'
			| 'created'
			| 'status'
			| 'lastVerified';
		/** Specifies the sort order, either `ASC` or `DESC` */
		sortOrder?: 'ASC' | 'DESC';
	};
	'userFactor.resend': {
		/** ID of an existing Okta user */
		userId: string;
		/** ID of an existing user factor */
		factorId: string;
		/** ID of an existing custom SMS template. See the [SMS Templates API](../Template). This parameter is only used by `sms` factors. */
		templateId?: string;
		factorType?: OktaJsonValue;
		profile?:
			| OktaUserFactorCallProfileInput
			| OktaUserFactorEmailProfileInput
			| OktaUserFactorSMSProfileInput;
		provider?: 'OKTA';
		status?: OktaUserFactorStatusInput;
		_links?: OktaUserFactorLinksInput;
	};
	'userFactor.unenroll': {
		/** ID of an existing Okta user */
		userId: string;
		/** ID of an existing user factor */
		factorId: string;
		/** If `true`, removes the phone number as both a recovery method and a factor. This parameter is only used for the `sms` and `call` factors. */
		removeRecoveryEnrollment?: boolean;
	};
	'userFactor.upload': {
		/** Specifies the pagination cursor for the next page of tokens */
		after?: string;
		/** Embeds the [user](/openapi/okta-management/management/tags/user) resource if the YubiKey token is assigned to a user and `expand` is set to `user` */
		expand?: string;
		/** The expression used to filter tokens */
		filter?:
			| 'profile.email'
			| 'profile.serial'
			| 'activated'
			| 'user.id'
			| 'created'
			| 'status'
			| 'lastVerified';
		/** Returns tokens in a CSV to download instead of in the response. When you use this query parameter, the `limit` default changes to 1000. */
		forDownload?: boolean;
		/** Specifies the number of results per page */
		limit?: number;
		/** The value of how the tokens are sorted */
		sortBy?:
			| 'profile.email'
			| 'profile.serial'
			| 'activated'
			| 'user.id'
			| 'created'
			| 'status'
			| 'lastVerified';
		/** Specifies the sort order, either `ASC` or `DESC` */
		sortOrder?: 'ASC' | 'DESC';
		/** The unique identifier assigned to each YubiKey device */
		serialNumber?: string;
		/** The YubiKey's public ID */
		publicId?: string;
		/** The YubiKey's private ID */
		privateId?: string;
		/** The cryptographic key used in the AES (Advanced Encryption Standard) algorithm to encrypt and decrypt the YubiKey OTP */
		aesKey?: string;
	};
	'userFactor.verify': {
		/** ID of an existing Okta user */
		userId: string;
		/** ID of an existing user factor */
		factorId: string;
		/** ID of an existing custom SMS template. See the [SMS Templates API](../Template). This parameter is only used by `sms` factors. */
		templateId?: string;
		/** Defines how long the token remains valid */
		tokenLifetimeSeconds?: number;
		/** Public IP address for the user agent */
		xForwardedFor?: string;
		/** Type of user agent detected when the request is made. Required to verify `push` factors. */
		userAgent?: string;
		/** An ISO 639-1 two-letter language code that defines a localized message to send. This parameter is only used by `sms` factors. If a localized message doesn't exist or the `templateId` is incorrect, the default template is used instead. */
		acceptLanguage?: string;
		passCode?: OktaUserFactorPassCodeInput;
		useNumberMatchingChallenge?: OktaUseNumberMatchingChallengeInput;
		/** Answer to the question */
		answer?: string;
		clientData?: string;
		signatureData?: OktaJsonValue | string;
		/** Base64-encoded authenticator data from the Passkey (FIDO2 WebAuthn) authenticator */
		authenticatorData?: string;
	};
	'userGrant.deleteAllGrantsForUserAndClient': {
		/** ID of an existing Okta user */
		userId: string;
		/** `client_id` of the app */
		clientId: string;
	};
	'userGrant.deleteAllUserGrants': {
		/** ID of an existing Okta user */
		userId: string;
	};
	'userGrant.get': {
		/** ID of an existing Okta user */
		userId: string;
		/** Grant ID */
		grantId: string;
		/** Valid value: `scope`. If specified, scope details are included in the `_embedded` attribute. */
		expand?: string;
	};
	'userGrant.listGrantsForUserAndClient': {
		/** ID of an existing Okta user */
		userId: string;
		/** `client_id` of the app */
		clientId: string;
		/** Valid value: `scope`. If specified, scope details are included in the `_embedded` attribute. */
		expand?: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination). */
		after?: string;
		/** Specifies the number of tokens to return */
		limit?: number;
	};
	'userGrant.listUserGrants': {
		/** ID of an existing Okta user */
		userId: string;
		/** The scope ID to filter on */
		scopeId?: string;
		/** Valid value: `scope`. If specified, scope details are included in the `_embedded` attribute. */
		expand?: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination). */
		after?: string;
		/** Specifies the number of grants to return */
		limit?: number;
	};
	'userGrant.revoke': {
		/** ID of an existing Okta user */
		userId: string;
		/** Grant ID */
		grantId: string;
	};
	'userLifecycle.activate': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
		/** Sends an activation email to the user if `true` */
		sendEmail?: boolean;
	};
	'userLifecycle.deactivate': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
		/** Sends a deactivation email to the admin if `true` */
		sendEmail?: boolean;
		/** Request asynchronous processing */
		prefer?: 'respond-async';
	};
	'userLifecycle.reactivate': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
		/** Sends an activation email to the user if `true` */
		sendEmail?: boolean;
	};
	'userLifecycle.reset': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
	};
	'userLifecycle.suspend': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
	};
	'userLifecycle.unlock': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
	};
	'userLifecycle.unsuspend': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
	};
	'userLinkedObject.assign': {
		/** If for the `self` link, this is the ID of the user for whom you want to get the primary user ID. If for the `associated` relation, this is the user ID or login value of the user assigned the associated relationship. This can be `me` to represent the current session user. */
		userIdOrLogin: string;
		/** Name of the `primary` relationship being assigned */
		primaryRelationshipName: string;
		/** User ID to be assigned to the `primary` relationship for the `associated` user */
		primaryUserId: string;
	};
	'userLinkedObject.delete': {
		/** If for the `self` link, this is the ID of the user for whom you want to get the primary user ID. If for the `associated` relation, this is the user ID or login value of the user assigned the associated relationship. This can be `me` to represent the current session user. */
		userIdOrLogin: string;
		/** Name of the `primary` or `associated` relationship being queried */
		relationshipName: string;
	};
	'userLinkedObject.list': {
		/** If for the `self` link, this is the ID of the user for whom you want to get the primary user ID. If for the `associated` relation, this is the user ID or login value of the user assigned the associated relationship. This can be `me` to represent the current session user. */
		userIdOrLogin: string;
		/** Name of the `primary` or `associated` relationship being queried */
		relationshipName: string;
	};
	'userOAuth.deleteAll': {
		/** ID of an existing Okta user */
		userId: string;
		/** `client_id` of the app */
		clientId: string;
	};
	'userOAuth.get': {
		/** ID of an existing Okta user */
		userId: string;
		/** `client_id` of the app */
		clientId: string;
		/** `id` of Token */
		tokenId: string;
		/** Valid value: `scope`. If specified, scope details are included in the `_embedded` attribute. */
		expand?: string;
	};
	'userOAuth.list': {
		/** ID of an existing Okta user */
		userId: string;
		/** `client_id` of the app */
		clientId: string;
		/** Valid value: `scope`. If specified, scope details are included in the `_embedded` attribute. */
		expand?: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination). */
		after?: string;
		/** Specifies the number of tokens to return */
		limit?: number;
	};
	'userOAuth.revoke': {
		/** ID of an existing Okta user */
		userId: string;
		/** `client_id` of the app */
		clientId: string;
		/** `id` of Token */
		tokenId: string;
	};
	'userResources.listAppLinks': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
	};
	'userResources.listUserClients': {
		/** ID of an existing Okta user */
		userId: string;
	};
	'userResources.listUserDevices': {
		/** ID of an existing Okta user */
		userId: string;
	};
	'userResources.listUserGroups': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
	};
	'userRisk.get': {
		/** ID of an existing Okta user */
		userId: string;
	};
	'userRisk.upsert': {
		/** ID of an existing Okta user */
		userId: string;
		/** The risk level associated with the user */
		riskLevel: 'HIGH' | 'MEDIUM' | 'LOW';
		/** The reason for the risk change. If not provided, the reason defaults to `override.by.admin`. Only alphanumeric characters, spaces, hyphens, commas, and periods are allowed. */
		riskReason?: string;
	};
	'userSessions.deleteAll': {
		/** ID of an existing Okta user */
		userId: string;
		/** Revokes issued OpenID Connect and OAuth refresh and access tokens */
		oauthTokens?: boolean;
		/** Clears the user's remembered factors for all devices. > **Note:** This parameter defaults to false in Classic Engine. */
		forgetDevices?: boolean;
	};
	'userType.create': {
		/** The human-readable description of the user type */
		description?: string;
		/** The human-readable name of the user type */
		displayName: string;
		/** The name of the user type. The name must start with A-Z or a-z and contain only A-Z, a-z, 0-9, or underscore (_) characters. This value becomes read-only after creation and can't be updated. */
		name: string;
		_links?: OktaUserTypeLinksInput;
	};
	'userType.delete': {
		/** The unique key for the user type */
		typeId: string;
	};
	'userType.get': {
		/** The unique key for the user type */
		typeId: string;
	};
	'userType.list': Record<string, never>;
	'userType.replace': {
		/** The unique key for the user type */
		typeId: string;
		/** The human-readable description of the user type */
		description: string;
		/** The human-readable name of the user type */
		displayName: string;
		/** The name of the existing type */
		name: string;
	};
	'userType.update': {
		/** The unique key for the user type */
		typeId: string;
		/** The updated human-readable description of the user type */
		description?: string;
		/** The updated human-readable display name for the user type */
		displayName?: string;
	};
	'users.create': {
		/** Executes an [activation lifecycle](https://developer.okta.com/docs/api/openapi/okta-management/management/userlifecycle/activateuser) operation when creating the user */
		activate?: boolean;
		/** Indicates whether to create a user with a specified authentication provider. */
		provider?: boolean;
		/** With `activate=true`, if `nextLogin=changePassword`, a user is created, activated, and the password is set to `EXPIRED`. The user must change it the next time they sign in. */
		nextLogin?: OktaUserNextLoginInput;
		credentials?: OktaUserCredentialsWritableInput;
		/** The list of group IDs of groups that the user is added to at the time of creation */
		groupIds?: Array<string>;
		profile: OktaUserProfileInput;
		/** The ID of the realm in which the user is residing. See [Realms](/openapi/okta-management/management/tags/realm). */
		realmId?: string;
		/** The ID of the user type. Add this value if you want to create a user with a non-default [User Type](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/UserType/). The user type determines which… */
		type?: {
			/** The ID of the user type */
			id?: string;
		};
	};
	'users.delete': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
		/** Sends a deactivation email to the admin if `true` */
		sendEmail?: boolean;
		prefer?: 'respond-async';
	};
	'users.get': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
		/** An optional parameter to include metadata in the `_embedded` attribute. Valid values: `blocks` or <x-lifecycle class="ea"></x-lifecycle> `classification`. */
		expand?: string;
	};
	'users.list': {
		/** Searches for users with a supported filtering expression for most properties. Okta recommends this query parameter because it provides the largest range of search options and optimal performance. > **Note:** Using an overly complex or long search query can result in an error. This operation… */
		search?: string;
		/** Filters users with a supported expression for a subset of properties. > **Note:** Returned users include those with the `DEPROVISIONED` status. This requires [URL encoding](https://developer.mozilla.org/en-US/docs/Glossary/Percent-encoding). For example, `filter=lastUpdated gt… */
		filter?: string;
		/** Finds users who match the specified query. Use the `q` parameter for simple queries, such as a lookup of users by name when creating a people picker. The value of `q` is matched against `firstName`, `lastName`, or `email`. This performs a `startsWith` match, but this is an implementation detail… */
		q?: string;
		/** The cursor to use for pagination. It is an opaque string that specifies your current location in the list and is obtained from the `Link` response header. See [Pagination](https://developer.okta.com/docs/api/#pagination) and [Link header](https://developer.okta.com/docs/api/#link-header). */
		after?: string;
		/** Specifies the number of results returned. Defaults to 10 if `q` is provided. You can use `limit` with `after` to define the cursor location in the data set and manage the user records per page. */
		limit?: number;
		/** Specifies the field to sort by (for search queries only). This can be any single property, for example `sortBy=profile.lastName`. Users with the same value for the `sortBy` property are ordered by `id`. Use with `sortOrder` to control the order of results. */
		sortBy?: string;
		/** Specifies sort order: `asc` or `desc` (for search queries only). This parameter is ignored if `sortBy` isn't present. */
		sortOrder?: string;
		/** Specifies a select set of user properties to query. Any other properties will be filtered out of the returned users. This is often called field projections in APIs, which can reduce payload size, improve performance, and limit unneccessary data exposure. Requested fields should be… */
		fields?: string;
		/** <x-lifecycle-container><x-lifecycle class="ea"></x-lifecycle></x-lifecycle-container>A parameter to include metadata in the `_embedded` property. Supported value: `classification`. */
		expand?: string;
	};
	'users.listUserBlocks': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
	};
	'users.replace': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
		/** If `true`, validates against minimum age and history password policy */
		strict?: boolean;
		/** The ETag value of the user's expected current state. This becomes a conditional request used for concurrency control. See [Conditional Requests and Entity Tags](/#conditional-requests-and-entity-tags). */
		ifMatch?: string;
		credentials?: OktaUserCredentialsInput;
		profile?: OktaUserProfileInput;
		/** The ID of the realm in which the user is residing. See [Realms](/openapi/okta-management/management/tags/realm). */
		realmId?: string;
		/** The ID of the user type. Add this value if you want to create a user with a non-default [User Type](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/UserType/). The user type determines which… */
		type?: {
			/** The ID of the user type */
			id?: string;
		};
	};
	'users.update': {
		/** An ID, login, or login shortname (as long as the shortname is unambiguous) of an existing Okta user */
		id: string;
		/** If true, validates against minimum age and history password policy */
		strict?: boolean;
		/** The ETag value of the user's expected current state. This becomes a conditional request used for concurrency control. See [Conditional Requests and Entity Tags](/#conditional-requests-and-entity-tags). */
		ifMatch?: string;
		credentials?: OktaUserCredentialsInput;
		profile?: OktaUserProfileInput;
		/** The ID of the realm in which the user is residing. See [Realms](/openapi/okta-management/management/tags/realm). */
		realmId?: string;
		/** The ID of the user type. Add this value if you want to create a user with a non-default [User Type](https://developer.okta.com/docs/api/openapi/okta-management/management/tag/UserType/). The user type determines which… */
		type?: {
			/** The ID of the user type */
			id?: string;
		};
	};
	'webAuthnPreregistration.activate': {
		/** List of credential responses from the fulfillment provider */
		credResponses?: Array<OktaWebAuthnCredResponseInput>;
		/** Name of the fulfillment provider for the WebAuthn preregistration factor */
		fulfillmentProvider?: 'yubico';
		/** Encrypted JWE of the PIN response from the fulfillment provider */
		pinResponseJwe?: string;
		/** Serial number of the YubiKey */
		serial?: string;
		/** ID of an existing Okta user */
		userId?: string;
		/** Firmware version of the YubiKey */
		version?: string;
		/** List of usable signing keys from Yubico (in JSON Web Key Sets (JWKS) format). The signing keys are used to verify the JSON Web Signature (JWS) inside the JWE. */
		yubicoSigningJwks?: Array<OktaECKeyJWKInput>;
	};
	'webAuthnPreregistration.assign': {
		/** ID of an existing Okta user */
		userId: string;
		/** ID for a WebAuthn preregistration factor in Okta */
		authenticatorEnrollmentId: string;
	};
	'webAuthnPreregistration.delete': {
		/** ID of an existing Okta user */
		userId: string;
		/** ID for a WebAuthn preregistration factor in Okta */
		authenticatorEnrollmentId: string;
	};
	'webAuthnPreregistration.enroll': {
		/** List of relying party hostnames to register on the YubiKey */
		enrollmentRpIds?: Array<string>;
		/** Name of the fulfillment provider for the WebAuthn preregistration factor */
		fulfillmentProvider?: 'yubico';
		/** ID of an existing Okta user */
		userId?: string;
		/** Transport public key in JWK (JSON Web Key) format used to encrypt fulfillment requests to Yubico */
		yubicoTransportKeyJWK?: OktaECKeyJWKInput;
	};
	'webAuthnPreregistration.generate': {
		fulfillmentData?: OktaFulfillmentDataInput;
		/** Name of the fulfillment provider for the WebAuthn preregistration factor */
		fulfillmentProvider?: 'yubico';
		/** ID of an existing Okta user */
		userId?: string;
	};
	'webAuthnPreregistration.list': {
		/** ID of an existing Okta user */
		userId: string;
	};
	'webAuthnPreregistration.send': {
		/** ID for a WebAuthn preregistration factor in Okta */
		authenticatorEnrollmentId?: string;
		/** Name of the fulfillment provider for the WebAuthn preregistration factor */
		fulfillmentProvider?: 'yubico';
		/** ID of an existing Okta user */
		userId?: string;
	};
};

export type OktaOperationOutputs = {
	'agentPools.activate': OktaAgentPoolUpdate;
	'agentPools.create': OktaAgentPoolUpdate;
	'agentPools.deactivate': OktaAgentPoolUpdate;
	'agentPools.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'agentPools.getAgentPoolsUpdateInstance': OktaAgentPoolUpdate;
	'agentPools.getAgentPoolsUpdateSettings': OktaAgentPoolUpdateSettingResponse;
	'agentPools.listAgentPools': {
		/** This page of results. */
		items: Array<OktaAgentPool>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'agentPools.listAgentPoolsUpdates': Array<OktaAgentPoolUpdate>;
	'agentPools.pause': OktaAgentPoolUpdate;
	'agentPools.resume': OktaAgentPoolUpdate;
	'agentPools.retry': OktaAgentPoolUpdate;
	'agentPools.stop': OktaAgentPoolUpdate;
	'agentPools.updateAgentPoolsUpdate': OktaAgentPoolUpdate;
	'agentPools.updateAgentPoolsUpdateSettings': OktaAgentPoolUpdateSettingResponse;
	'apiServiceIntegrations.activate': OktaAPIServiceIntegrationInstanceSecret;
	'apiServiceIntegrations.createApiServiceIntegrationInstance': OktaPostAPIServiceIntegrationInstance;
	'apiServiceIntegrations.createApiServiceIntegrationInstanceSecret': OktaAPIServiceIntegrationInstanceSecret;
	'apiServiceIntegrations.deactivate': OktaAPIServiceIntegrationInstanceSecret;
	'apiServiceIntegrations.deleteApiServiceIntegrationInstance': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'apiServiceIntegrations.deleteApiServiceIntegrationInstanceSecret': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'apiServiceIntegrations.get': OktaAPIServiceIntegrationInstance;
	'apiServiceIntegrations.listApiServiceIntegrationInstanceSecrets': Array<OktaAPIServiceIntegrationInstanceSecret>;
	'apiServiceIntegrations.listApiServiceIntegrationInstances': {
		/** This page of results. */
		items: Array<OktaAPIServiceIntegrationInstance>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'apiTokens.get': OktaApiToken;
	'apiTokens.list': Array<OktaApiToken>;
	'apiTokens.revokeApiToken': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'apiTokens.revokeCurrentApiToken': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'apiTokens.upsert': OktaApiToken;
	'applicationConnections.activate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applicationConnections.deactivate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applicationConnections.getDefaultProvisioningConnectionForApplication': OktaProvisioningConnectionResponse;
	'applicationConnections.getUserProvisioningConnectionJWKS': OktaAppConnectionUserProvisionJWKResponse;
	'applicationConnections.update': OktaProvisioningConnectionResponse;
	'applicationConnections.verify': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applicationFeatures.get':
		| OktaUserProvisioningApplicationFeature
		| OktaInboundProvisioningApplicationFeature;
	'applicationFeatures.list': Array<
		| OktaUserProvisioningApplicationFeature
		| OktaInboundProvisioningApplicationFeature
	>;
	'applicationFeatures.update':
		| OktaUserProvisioningApplicationFeature
		| OktaInboundProvisioningApplicationFeature;
	'applicationGrants.get': OktaOAuth2ScopeConsentGrant;
	'applicationGrants.grant': OktaOAuth2ScopeConsentGrant;
	'applicationGrants.list': Array<OktaOAuth2ScopeConsentGrant>;
	'applicationGrants.revoke': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applicationGroups.assign': OktaApplicationGroupAssignment;
	'applicationGroups.get': OktaApplicationGroupAssignment;
	'applicationGroups.list': {
		/** This page of results. */
		items: Array<OktaApplicationGroupAssignment>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'applicationGroups.unassign': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applicationGroups.update': OktaApplicationGroupAssignment;
	'applicationInterclientTrustMappings.create': OktaInterclientTrustMapping;
	'applicationInterclientTrustMappings.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applicationInterclientTrustMappings.listInterclientAllowedApplications': Array<string>;
	'applicationInterclientTrustMappings.listInterclientTargetApplications': Array<string>;
	'applicationLogos.upload': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applicationPolicies.assign': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applicationSSO.preview': FileOutput;
	'applicationSSOCredentialKey.clone': OktaJsonWebKey;
	'applicationSSOCredentialKey.generateApplicationKey': OktaJsonWebKey;
	'applicationSSOCredentialKey.generateCsrForApplication': OktaCsr;
	'applicationSSOCredentialKey.getApplicationKey': OktaJsonWebKey;
	'applicationSSOCredentialKey.getCsrForApplication': OktaCsr;
	'applicationSSOCredentialKey.listApplicationKeys': Array<OktaJsonWebKey>;
	'applicationSSOCredentialKey.listCsrsForApplication': Array<OktaCsr>;
	'applicationSSOCredentialKey.publish': OktaJsonWebKey;
	'applicationSSOCredentialKey.revoke': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applicationSSOFederatedClaims.create': OktaFederatedClaim;
	'applicationSSOFederatedClaims.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applicationSSOFederatedClaims.get': OktaFederatedClaimRequestBody;
	'applicationSSOFederatedClaims.list': Array<OktaFederatedClaim>;
	'applicationSSOFederatedClaims.replace': OktaFederatedClaim;
	'applicationSSOPublicKeys.activateOAuth2ClientJsonWebKey':
		| OktaOAuth2ClientJsonSigningKeyResponse
		| OktaOAuth2ClientJsonEncryptionKeyResponse;
	'applicationSSOPublicKeys.activateOAuth2ClientSecret': OktaOAuth2ClientSecret;
	'applicationSSOPublicKeys.add':
		| OktaOAuth2ClientJsonSigningKeyResponse
		| OktaOAuth2ClientJsonEncryptionKeyResponse;
	'applicationSSOPublicKeys.create': OktaOAuth2ClientSecret;
	'applicationSSOPublicKeys.deactivateOAuth2ClientJsonWebKey':
		| OktaOAuth2ClientJsonWebKeyRsaResponse
		| OktaOAuth2ClientJsonWebKeyECResponse;
	'applicationSSOPublicKeys.deactivateOAuth2ClientSecret': OktaOAuth2ClientSecret;
	'applicationSSOPublicKeys.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applicationSSOPublicKeys.deletejwk': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applicationSSOPublicKeys.getJwk':
		| OktaOAuth2ClientJsonSigningKeyResponse
		| OktaOAuth2ClientJsonEncryptionKeyResponse;
	'applicationSSOPublicKeys.getOAuth2ClientSecret': OktaOAuth2ClientSecret;
	'applicationSSOPublicKeys.listJwk': Array<
		| OktaOAuth2ClientJsonSigningKeyResponse
		| OktaOAuth2ClientJsonEncryptionKeyResponse
	>;
	'applicationSSOPublicKeys.listOAuth2ClientSecrets': Array<OktaOAuth2ClientSecret>;
	'applicationTokens.deleteAll': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applicationTokens.get': OktaOAuth2RefreshToken;
	'applicationTokens.list': {
		/** This page of results. */
		items: Array<OktaOAuth2RefreshToken>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'applicationTokens.revoke': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applicationUsers.assign': OktaAppUser;
	'applicationUsers.get': OktaAppUser;
	'applicationUsers.list': {
		/** This page of results. */
		items: Array<OktaAppUser>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'applicationUsers.unassign': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applicationUsers.update': OktaAppUser;
	'applications.activate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applications.create':
		| OktaAutoLoginApplication
		| OktaBasicAuthApplication
		| OktaBookmarkApplication
		| OktaBrowserPluginApplication
		| OktaOpenIdConnectApplication
		| OktaSaml11Application
		| OktaSamlApplication
		| OktaSecurePasswordStoreApplication
		| OktaWsFederationApplication;
	'applications.deactivate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applications.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'applications.get':
		| OktaAutoLoginApplication
		| OktaBasicAuthApplication
		| OktaBookmarkApplication
		| OktaBrowserPluginApplication
		| OktaOpenIdConnectApplication
		| OktaSaml11Application
		| OktaSamlApplication
		| OktaSecurePasswordStoreApplication
		| OktaWsFederationApplication;
	'applications.list': {
		/** This page of results. */
		items: Array<
			| OktaAutoLoginApplication
			| OktaBasicAuthApplication
			| OktaBookmarkApplication
			| OktaBrowserPluginApplication
			| OktaOpenIdConnectApplication
			| OktaSaml11Application
			| OktaSamlApplication
			| OktaSecurePasswordStoreApplication
			| OktaWsFederationApplication
		>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'applications.replace':
		| OktaAutoLoginApplication
		| OktaBasicAuthApplication
		| OktaBookmarkApplication
		| OktaBrowserPluginApplication
		| OktaOpenIdConnectApplication
		| OktaSaml11Application
		| OktaSamlApplication
		| OktaSecurePasswordStoreApplication
		| OktaWsFederationApplication;
	'associatedDomainCustomizations.getAllWellKnownURIs': OktaWellKnownURIsRoot;
	'associatedDomainCustomizations.getAppleAppSiteAssociationWellKnownURI': OktaPublicAppleAppSiteWellKnownURI;
	'associatedDomainCustomizations.getAssetLinksWellKnownURI': OktaPublicAssetLinksWellKnownURI;
	'associatedDomainCustomizations.getBrandWellKnownURI': OktaWellKnownURIObjectResponse;
	'associatedDomainCustomizations.getRootBrandWellKnownURI': OktaWellKnownURIObjectResponse;
	'associatedDomainCustomizations.getWebAuthnWellKnownURI': OktaPublicWebauthnSiteWellKnownURI;
	'associatedDomainCustomizations.replace': OktaWellKnownURIObjectResponse;
	'attackProtection.getAuthenticatorSettings': OktaAttackProtectionAuthenticatorSettings;
	'attackProtection.getUserLockoutSettings': OktaUserLockoutSettings;
	'attackProtection.replaceAuthenticatorSettings': OktaAttackProtectionAuthenticatorSettings;
	'attackProtection.replaceUserLockoutSettings': OktaUserLockoutSettings;
	'authenticator.activateAuthenticator': OktaAuthenticatorBase;
	'authenticator.activateAuthenticatorMethod':
		| OktaAuthenticatorMethodSimple
		| OktaAuthenticatorMethodPush
		| OktaAuthenticatorMethodSignedNonce
		| OktaAuthenticatorMethodTotp
		| OktaAuthenticatorMethodOtp
		| OktaAuthenticatorMethodWebAuthn
		| OktaAuthenticatorMethodWithVerifiableProperties
		| OktaAuthenticatorMethodTac;
	'authenticator.createAuthenticator': OktaAuthenticatorBase;
	'authenticator.createCustomAAGUID': OktaCustomAAGUIDResponseObject;
	'authenticator.deactivateAuthenticator': OktaAuthenticatorBase;
	'authenticator.deactivateAuthenticatorMethod':
		| OktaAuthenticatorMethodSimple
		| OktaAuthenticatorMethodPush
		| OktaAuthenticatorMethodSignedNonce
		| OktaAuthenticatorMethodTotp
		| OktaAuthenticatorMethodOtp
		| OktaAuthenticatorMethodWebAuthn
		| OktaAuthenticatorMethodWithVerifiableProperties
		| OktaAuthenticatorMethodTac;
	'authenticator.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'authenticator.getAuthenticator': OktaAuthenticatorBase;
	'authenticator.getAuthenticatorMethod':
		| OktaAuthenticatorMethodSimple
		| OktaAuthenticatorMethodPush
		| OktaAuthenticatorMethodSignedNonce
		| OktaAuthenticatorMethodTotp
		| OktaAuthenticatorMethodOtp
		| OktaAuthenticatorMethodWebAuthn
		| OktaAuthenticatorMethodWithVerifiableProperties
		| OktaAuthenticatorMethodTac;
	'authenticator.getCustomAAGUID': OktaCustomAAGUIDResponseObject;
	'authenticator.getWellKnownAppAuthenticatorConfiguration': Array<OktaWellKnownAppAuthenticatorConfiguration>;
	'authenticator.listAllCustomAAGUIDs': OktaAllCustomAAGUIDResponseObject;
	'authenticator.listAuthenticatorMethods': Array<
		| OktaAuthenticatorMethodSimple
		| OktaAuthenticatorMethodPush
		| OktaAuthenticatorMethodSignedNonce
		| OktaAuthenticatorMethodTotp
		| OktaAuthenticatorMethodOtp
		| OktaAuthenticatorMethodWebAuthn
		| OktaAuthenticatorMethodWithVerifiableProperties
		| OktaAuthenticatorMethodTac
	>;
	'authenticator.listAuthenticators': Array<
		| OktaAuthenticatorKeyCustomApp
		| OktaAuthenticatorKeyCustomOtp
		| OktaAuthenticatorKeyDuo
		| OktaAuthenticatorKeyEmail
		| OktaAuthenticatorKeyGoogleOtp
		| OktaAuthenticatorKeyExternalIdp
		| OktaAuthenticatorKeyPassword
		| OktaAuthenticatorKeyOktaVerify
		| OktaAuthenticatorKeyOnprem
		| OktaAuthenticatorKeyPhone
		| OktaAuthenticatorKeySecurityKey
		| OktaAuthenticatorKeySecurityQuestion
		| OktaAuthenticatorKeySymantecVip
		| OktaAuthenticatorKeySmartCard
		| OktaAuthenticatorKeyWebauthn
		| OktaAuthenticatorKeyYubikey
		| OktaAuthenticatorKeyTac
	>;
	'authenticator.replaceAuthenticator': OktaAuthenticatorBase;
	'authenticator.replaceAuthenticatorMethod':
		| OktaAuthenticatorMethodSimple
		| OktaAuthenticatorMethodPush
		| OktaAuthenticatorMethodSignedNonce
		| OktaAuthenticatorMethodTotp
		| OktaAuthenticatorMethodOtp
		| OktaAuthenticatorMethodWebAuthn
		| OktaAuthenticatorMethodWithVerifiableProperties
		| OktaAuthenticatorMethodTac;
	'authenticator.replaceCustomAAGUID': OktaCustomAAGUIDResponseObject;
	'authenticator.update': OktaCustomAAGUIDResponseObject;
	'authenticator.verify': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'authorizationServer.activate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'authorizationServer.create': OktaAuthorizationServer;
	'authorizationServer.deactivate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'authorizationServer.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'authorizationServer.get': OktaAuthorizationServer;
	'authorizationServer.list': {
		/** This page of results. */
		items: Array<OktaAuthorizationServer>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'authorizationServer.replace': OktaAuthorizationServer;
	'authorizationServerAssoc.create': Array<OktaAuthorizationServer>;
	'authorizationServerAssoc.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'authorizationServerAssoc.list': {
		/** This page of results. */
		items: Array<OktaAuthorizationServer>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'authorizationServerClaims.create': OktaOAuth2Claim;
	'authorizationServerClaims.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'authorizationServerClaims.get': OktaOAuth2Claim;
	'authorizationServerClaims.list': Array<OktaOAuth2Claim>;
	'authorizationServerClaims.replace': OktaOAuth2Claim;
	'authorizationServerClients.deleteAll': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'authorizationServerClients.get': OktaOAuth2RefreshToken;
	'authorizationServerClients.listOAuth2ClientsForAuthorizationServer': Array<OktaOAuth2Client>;
	'authorizationServerClients.listRefreshTokensForAuthorizationServerAndClient': {
		/** This page of results. */
		items: Array<OktaOAuth2RefreshToken>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'authorizationServerClients.revoke': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'authorizationServerKeys.get': OktaAuthorizationServerJsonWebKey;
	'authorizationServerKeys.list': Array<OktaAuthorizationServerJsonWebKey>;
	'authorizationServerKeys.rotate': Array<OktaAuthorizationServerJsonWebKey>;
	'authorizationServerPolicies.activate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'authorizationServerPolicies.create': OktaAuthorizationServerPolicy;
	'authorizationServerPolicies.deactivate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'authorizationServerPolicies.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'authorizationServerPolicies.get': OktaAuthorizationServerPolicy;
	'authorizationServerPolicies.list': Array<OktaAuthorizationServerPolicy>;
	'authorizationServerPolicies.replace': OktaAuthorizationServerPolicy;
	'authorizationServerRules.activate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'authorizationServerRules.create': OktaAuthorizationServerPolicyRule;
	'authorizationServerRules.deactivate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'authorizationServerRules.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'authorizationServerRules.get': OktaAuthorizationServerPolicyRule;
	'authorizationServerRules.list': Array<OktaAuthorizationServerPolicyRule>;
	'authorizationServerRules.replace': OktaAuthorizationServerPolicyRule;
	'authorizationServerScopes.create': OktaOAuth2Scope;
	'authorizationServerScopes.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'authorizationServerScopes.get': OktaOAuth2Scope;
	'authorizationServerScopes.list': {
		/** This page of results. */
		items: Array<OktaOAuth2Scope>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'authorizationServerScopes.replace': OktaOAuth2Scope;
	'behavior.activate':
		| OktaBehaviorRuleAnomalousLocation
		| OktaBehaviorRuleAnomalousIP
		| OktaBehaviorRuleAnomalousDevice
		| OktaBehaviorRuleVelocity
		| OktaBehaviorRuleASN;
	'behavior.create':
		| OktaBehaviorRuleAnomalousLocation
		| OktaBehaviorRuleAnomalousIP
		| OktaBehaviorRuleAnomalousDevice
		| OktaBehaviorRuleVelocity
		| OktaBehaviorRuleASN;
	'behavior.deactivate':
		| OktaBehaviorRuleAnomalousLocation
		| OktaBehaviorRuleAnomalousIP
		| OktaBehaviorRuleAnomalousDevice
		| OktaBehaviorRuleVelocity
		| OktaBehaviorRuleASN;
	'behavior.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'behavior.get':
		| OktaBehaviorRuleAnomalousLocation
		| OktaBehaviorRuleAnomalousIP
		| OktaBehaviorRuleAnomalousDevice
		| OktaBehaviorRuleVelocity
		| OktaBehaviorRuleASN;
	'behavior.list': Array<
		| OktaBehaviorRuleAnomalousLocation
		| OktaBehaviorRuleAnomalousIP
		| OktaBehaviorRuleAnomalousDevice
		| OktaBehaviorRuleVelocity
		| OktaBehaviorRuleASN
	>;
	'behavior.replace':
		| OktaBehaviorRuleAnomalousLocation
		| OktaBehaviorRuleAnomalousIP
		| OktaBehaviorRuleAnomalousDevice
		| OktaBehaviorRuleVelocity
		| OktaBehaviorRuleASN;
	'botProtection.get': OktaBotProtectionConfiguration;
	'botProtection.update': OktaBotProtectionConfiguration;
	'brands.create': OktaBrand;
	'brands.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'brands.get': OktaBrandWithEmbedded;
	'brands.listBrandDomains': OktaBrandDomains;
	'brands.listBrands': {
		/** This page of results. */
		items: Array<OktaBrandWithEmbedded>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'brands.replace': OktaBrand;
	'captcha.create': OktaCAPTCHAInstance;
	'captcha.deleteCaptchaInstance': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'captcha.deleteOrgCaptchaSettings': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'captcha.getCaptchaInstance': OktaCAPTCHAInstance;
	'captcha.getOrgCaptchaSettings': OktaOrgCAPTCHASettings;
	'captcha.list': Array<OktaCAPTCHAInstance>;
	'captcha.replace': OktaCAPTCHAInstance;
	'captcha.replaces': OktaOrgCAPTCHASettings;
	'captcha.update': OktaCAPTCHAInstance;
	'customDomain.create': OktaDomainResponse;
	'customDomain.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'customDomain.get': OktaDomainResponse;
	'customDomain.list': OktaDomainListResponse;
	'customDomain.replace': OktaDomainResponse;
	'customDomain.upsert': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'customDomain.verify': OktaDomainResponse;
	'customPages.deleteCustomizedErrorPage': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'customPages.deleteCustomizedSignInPage': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'customPages.deletePreviewErrorPage': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'customPages.deletePreviewSignInPage': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'customPages.getCustomizedErrorPage': OktaErrorPage;
	'customPages.getCustomizedSignInPage': OktaSignInPage;
	'customPages.getDefaultErrorPage': OktaErrorPage;
	'customPages.getDefaultSignInPage': OktaSignInPage;
	'customPages.getErrorPage': OktaPageRoot;
	'customPages.getPreviewErrorPage': OktaErrorPage;
	'customPages.getPreviewSignInPage': OktaSignInPage;
	'customPages.getSignInPage': OktaPageRoot;
	'customPages.getSignOutPageSettings': OktaHostedPage;
	'customPages.list': Array<string>;
	'customPages.replaceCustomizedErrorPage': OktaErrorPage;
	'customPages.replaceCustomizedSignInPage': OktaSignInPage;
	'customPages.replacePreviewErrorPage': OktaErrorPage;
	'customPages.replacePreviewSignInPage': OktaSignInPage;
	'customPages.replaceSignOutPageSettings': OktaHostedPage;
	'customTelephonyProvider.activate': OktaCustomTelephonyProviderCredentialResponse;
	'customTelephonyProvider.create': OktaCustomTelephonyProviderCredentialResponse;
	'customTelephonyProvider.deactivate': OktaCustomTelephonyProviderCredentialResponse;
	'customTelephonyProvider.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'customTelephonyProvider.get': OktaCustomTelephonyProviderCredentialResponse;
	'customTelephonyProvider.list': OktaCustomTelephonyProviderCredentialsResponse;
	'customTelephonyProvider.send': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'customTelephonyProvider.set': OktaCustomTelephonyProviderCredentialResponse;
	'customTelephonyProvider.update': OktaCustomTelephonyProviderCredentialResponse;
	'customTemplates.create': OktaEmailCustomization;
	'customTemplates.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'customTemplates.deleteAll': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'customTemplates.getCustomizationPreview': OktaEmailPreview;
	'customTemplates.getEmailCustomization': OktaEmailCustomization;
	'customTemplates.getEmailDefaultContent': OktaEmailDefaultContent;
	'customTemplates.getEmailDefaultPreview': OktaEmailPreview;
	'customTemplates.getEmailSettings': OktaEmailSettingsResponse;
	'customTemplates.getEmailTemplate': OktaEmailTemplateResponse;
	'customTemplates.listEmailCustomizations': {
		/** This page of results. */
		items: Array<OktaEmailCustomization>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'customTemplates.listEmailTemplates': {
		/** This page of results. */
		items: Array<OktaEmailTemplateResponse>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'customTemplates.replaceEmailCustomization': OktaEmailCustomization;
	'customTemplates.replaceEmailSettings': OktaEmailSettings;
	'customTemplates.send': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'device.activate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'device.deactivate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'device.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'device.getDevice': OktaDeviceWithProviders;
	'device.getDeviceOSAccount': OktaOSAccountWindows | OktaOSAccountMacOS;
	'device.listDeviceOSAccounts': Array<
		OktaOSAccountWindows | OktaOSAccountMacOS
	>;
	'device.listDeviceUsers': Array<OktaDeviceUser>;
	'device.listDevices': {
		/** This page of results. */
		items: Array<OktaDeviceList>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'device.suspend': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'device.unsuspend': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'deviceAssurance.create':
		| OktaDeviceAssuranceWindowsPlatform
		| OktaDeviceAssuranceMacOSPlatform
		| OktaDeviceAssuranceChromeOSPlatform
		| OktaDeviceAssuranceIOSPlatform
		| OktaDeviceAssuranceAndroidPlatform;
	'deviceAssurance.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'deviceAssurance.get':
		| OktaDeviceAssuranceWindowsPlatform
		| OktaDeviceAssuranceMacOSPlatform
		| OktaDeviceAssuranceChromeOSPlatform
		| OktaDeviceAssuranceIOSPlatform
		| OktaDeviceAssuranceAndroidPlatform;
	'deviceAssurance.list': Array<
		| OktaDeviceAssuranceWindowsPlatform
		| OktaDeviceAssuranceMacOSPlatform
		| OktaDeviceAssuranceChromeOSPlatform
		| OktaDeviceAssuranceIOSPlatform
		| OktaDeviceAssuranceAndroidPlatform
	>;
	'deviceAssurance.replace':
		| OktaDeviceAssuranceWindowsPlatform
		| OktaDeviceAssuranceMacOSPlatform
		| OktaDeviceAssuranceChromeOSPlatform
		| OktaDeviceAssuranceIOSPlatform
		| OktaDeviceAssuranceAndroidPlatform;
	'deviceIntegrations.activate': OktaDeviceIntegrations;
	'deviceIntegrations.deactivate': OktaDeviceIntegrations;
	'deviceIntegrations.get': OktaDeviceIntegrations;
	'deviceIntegrations.list': Array<OktaDeviceIntegrations>;
	'devicePostureCheck.create': OktaDevicePostureCheck;
	'devicePostureCheck.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'devicePostureCheck.get': OktaDevicePostureCheck;
	'devicePostureCheck.listDefaultDevicePostureChecks': Array<OktaDevicePostureCheck>;
	'devicePostureCheck.listDevicePostureChecks': Array<OktaDevicePostureCheck>;
	'devicePostureCheck.replace': OktaDevicePostureCheck;
	'directoriesIntegration.get':
		| OktaGroupProfileResult
		| {
				/** Okta accepted the call; it answered with no body. */ success: true;
		  };
	'directoriesIntegration.submit': OktaGroupQueryResponse;
	'directoriesIntegration.update': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'disasterRecovery.getDRStatus': {
		/** List of domains and their disaster recovery status */
		status?: Array<OktaDRStatusItem> | null;
	};
	'disasterRecovery.getDRStatusForDomain': {
		/** List of domains and their disaster recovery status */
		status?: Array<OktaDRStatusItem> | null;
	};
	'disasterRecovery.startOrgFailback': {
		/** Results of the failback operation */
		results?: Array<{
			/** Domain for your org */
			domain?: string | null;
			/** Domain failback message */
			message?: string | null;
		}> | null;
	};
	'disasterRecovery.startOrgFailover': {
		/** Results of the failover operation */
		results?: Array<{
			/** Domain for your org */
			domain?: string | null;
			/** Domain failover message */
			message?: string | null;
		}> | null;
	};
	'emailCustomization.bulk': OktaBouncesRemoveListResult;
	'emailDomain.create': OktaEmailDomainResponse;
	'emailDomain.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'emailDomain.get': OktaEmailDomainResponseWithEmbedded;
	'emailDomain.list': Array<OktaEmailDomainResponseWithEmbedded>;
	'emailDomain.replace': OktaEmailDomainResponse;
	'emailDomain.verify': OktaEmailDomainResponse;
	'emailServer.create': OktaBaseEmailServer;
	'emailServer.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'emailServer.get':
		| OktaBASICSMTPAUTH
		| OktaOAUTH2CLIENTCREDENTIALS
		| OktaOAUTH2JWTBEARERGRANT;
	'emailServer.list': OktaEmailServerListResponse;
	'emailServer.test': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'emailServer.update':
		| OktaBASICSMTPAUTH
		| OktaOAUTH2CLIENTCREDENTIALS
		| OktaOAUTH2JWTBEARERGRANT;
	'eventHooks.activate': OktaEventHook;
	'eventHooks.create': OktaEventHook;
	'eventHooks.deactivate': OktaEventHook;
	'eventHooks.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'eventHooks.get': OktaEventHook;
	'eventHooks.list': Array<OktaEventHook>;
	'eventHooks.replace': OktaEventHook;
	'eventHooks.verify': OktaEventHook;
	'feature.get': OktaFeature;
	'feature.listFeatureDependencies': Array<OktaFeature>;
	'feature.listFeatureDependents': Array<OktaFeature>;
	'feature.listFeatures': Array<OktaFeature>;
	'feature.update': OktaFeature;
	'governanceBundle.create': OktaGovernanceBundle;
	'governanceBundle.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'governanceBundle.getGovernanceBundle': OktaGovernanceBundle;
	'governanceBundle.getOptInStatus': OktaOptInStatusResponse;
	'governanceBundle.listBundleEntitlementValues': {
		/** This page of results. */
		items: OktaEntitlementValuesResponse;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'governanceBundle.listBundleEntitlements': {
		/** This page of results. */
		items: OktaBundleEntitlementsResponse;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'governanceBundle.listGovernanceBundles': {
		/** This page of results. */
		items: OktaGovernanceBundlesResponse;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'governanceBundle.optIn': OktaOptInStatusResponse;
	'governanceBundle.optOut': OktaOptInStatusResponse;
	'governanceBundle.replace': OktaGovernanceBundle;
	'groupOwner.assign': OktaGroupOwner;
	'groupOwner.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'groupOwner.list': {
		/** This page of results. */
		items: Array<OktaGroupOwner>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'groupPushMapping.create': OktaGroupPushMapping;
	'groupPushMapping.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'groupPushMapping.get': OktaGroupPushMapping;
	'groupPushMapping.list': {
		/** This page of results. */
		items: Array<OktaGroupPushMapping>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'groupPushMapping.update': OktaGroupPushMapping;
	'groupRule.activate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'groupRule.create': OktaGroupRule;
	'groupRule.deactivate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'groupRule.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'groupRule.get': OktaGroupRule;
	'groupRule.list': {
		/** This page of results. */
		items: Array<OktaGroupRule>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'groupRule.replace': OktaGroupRule;
	'groups.add': OktaGroup;
	'groups.assign': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'groups.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'groups.get': OktaGroup;
	'groups.list': {
		/** This page of results. */
		items: Array<OktaGroup>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'groups.listAssignedApplicationsForGroup': {
		/** This page of results. */
		items: Array<
			| OktaAutoLoginApplication
			| OktaBasicAuthApplication
			| OktaBookmarkApplication
			| OktaBrowserPluginApplication
			| OktaOpenIdConnectApplication
			| OktaSaml11Application
			| OktaSamlApplication
			| OktaSecurePasswordStoreApplication
			| OktaWsFederationApplication
		>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'groups.listGroupUsers': {
		/** This page of results. */
		items: Array<OktaUser>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'groups.replace': OktaGroup;
	'groups.unassign': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'hookKey.create': OktaDetailedHookKeyInstance;
	'hookKey.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'hookKey.getHookKey': OktaHookKey;
	'hookKey.getPublicKey': OktaEmbedded;
	'hookKey.list': Array<OktaHookKey>;
	'hookKey.replace': OktaDetailedHookKeyInstance;
	'identityProvider.activate': OktaIdentityProvider;
	'identityProvider.create': OktaIdentityProvider;
	'identityProvider.deactivate': OktaIdentityProvider;
	'identityProvider.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'identityProvider.get': OktaIdentityProvider;
	'identityProvider.list': {
		/** This page of results. */
		items: Array<OktaIdentityProvider>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'identityProvider.replace': OktaIdentityProvider;
	'identityProviderKeys.create': OktaIdPKeyCredential;
	'identityProviderKeys.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'identityProviderKeys.get': OktaIdPKeyCredential;
	'identityProviderKeys.list': {
		/** This page of results. */
		items: Array<OktaIdPKeyCredential>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'identityProviderKeys.replace': OktaIdPKeyCredential;
	'identityProviderSigningKeys.clone': OktaIdPKeyCredential;
	'identityProviderSigningKeys.generateCsrForIdentityProvider': OktaIdPCsr;
	'identityProviderSigningKeys.generateIdentityProviderSigningKey': OktaIdPKeyCredential;
	'identityProviderSigningKeys.getCsrForIdentityProvider': OktaIdPCsr;
	'identityProviderSigningKeys.getIdentityProviderSigningKey': OktaIdPKeyCredential;
	'identityProviderSigningKeys.listActiveIdentityProviderSigningKey':
		| Array<OktaIdPKeyCredential>
		| {
				/** Okta accepted the call; it answered with no body. */ success: true;
		  };
	'identityProviderSigningKeys.listCsrsForIdentityProvider': Array<OktaIdPCsr>;
	'identityProviderSigningKeys.listIdentityProviderSigningKeys': Array<OktaIdPKeyCredential>;
	'identityProviderSigningKeys.publish': OktaIdPKeyCredential;
	'identityProviderSigningKeys.revoke': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'identityProviderUsers.get': OktaIdentityProviderApplicationUser;
	'identityProviderUsers.link': OktaIdentityProviderApplicationUser;
	'identityProviderUsers.listIdentityProviderApplicationUsers': {
		/** This page of results. */
		items: Array<OktaIdentityProviderApplicationUser>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'identityProviderUsers.listSocialAuthTokens': Array<OktaSocialAuthToken>;
	'identityProviderUsers.listUserIdentityProviders': Array<OktaIdentityProvider>;
	'identityProviderUsers.unlink': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'identitySource.createIdentitySourceGroups': OktaGroupsResponseSchema;
	'identitySource.createIdentitySourceGroupsMemberships': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'identitySource.createIdentitySourceSession': OktaIdentitySourceSession;
	'identitySource.createIdentitySourceUser': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'identitySource.deleteIdentitySourceGroup': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'identitySource.deleteIdentitySourceGroupMemberships': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'identitySource.deleteIdentitySourceUser': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'identitySource.getIdentitySourceGroup': OktaGroupsResponseSchema;
	'identitySource.getIdentitySourceGroupMemberships': {
		/** This page of results. */
		items: OktaGroupMembershipsResponseSchema;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'identitySource.getIdentitySourceSession': OktaIdentitySourceSession;
	'identitySource.getIdentitySourceUser': OktaUserResponseSchema;
	'identitySource.replace': OktaUserResponseSchema;
	'identitySource.start': OktaIdentitySourceSession;
	'identitySource.updateIdentitySourceGroups': OktaGroupsResponseSchema;
	'identitySource.updateIdentitySourceUsers': OktaUserResponseSchema;
	'identitySource.uploadIdentitySourceDataForDelete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'identitySource.uploadIdentitySourceDataForUpsert': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'identitySource.uploadIdentitySourceGroupMembershipsForDelete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'identitySource.uploadIdentitySourceGroupMembershipsForUpsert': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'identitySource.uploadIdentitySourceGroupsDataForDelete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'identitySource.uploadIdentitySourceGroupsForUpsert': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'inlineHooks.activate': OktaInlineHook;
	'inlineHooks.create': OktaInlineHookCreateResponse;
	'inlineHooks.deactivate': OktaInlineHook;
	'inlineHooks.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'inlineHooks.execute':
		| OktaPasswordImportResponse
		| OktaTelephonyResponse
		| OktaRegistrationInlineHookResponse
		| OktaTokenHookResponse
		| OktaSAMLHookResponse
		| OktaUserImportResponse;
	'inlineHooks.get': OktaInlineHook;
	'inlineHooks.list': Array<OktaInlineHook>;
	'inlineHooks.replace': OktaInlineHook;
	'inlineHooks.update': OktaInlineHook;
	'linkedObject.create': OktaLinkedObject;
	'linkedObject.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'linkedObject.get': OktaLinkedObject;
	'linkedObject.list': Array<OktaLinkedObject>;
	'logStream.activate': OktaLogStreamAws | OktaLogStreamSplunk;
	'logStream.create': OktaLogStreamAws | OktaLogStreamSplunk;
	'logStream.deactivate': OktaLogStreamAws | OktaLogStreamSplunk;
	'logStream.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'logStream.get': OktaLogStreamAws | OktaLogStreamSplunk;
	'logStream.list': {
		/** This page of results. */
		items: Array<OktaLogStreamAws | OktaLogStreamSplunk>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'logStream.replace': OktaLogStreamAws | OktaLogStreamSplunk;
	'networkZone.activate':
		| OktaIPNetworkZone
		| OktaDynamicNetworkZone
		| OktaEnhancedDynamicNetworkZone;
	'networkZone.create':
		| OktaIPNetworkZone
		| OktaDynamicNetworkZone
		| OktaEnhancedDynamicNetworkZone;
	'networkZone.deactivate':
		| OktaIPNetworkZone
		| OktaDynamicNetworkZone
		| OktaEnhancedDynamicNetworkZone;
	'networkZone.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'networkZone.get':
		| OktaIPNetworkZone
		| OktaDynamicNetworkZone
		| OktaEnhancedDynamicNetworkZone;
	'networkZone.list': {
		/** This page of results. */
		items: Array<
			| OktaIPNetworkZone
			| OktaDynamicNetworkZone
			| OktaEnhancedDynamicNetworkZone
		>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'networkZone.replace':
		| OktaIPNetworkZone
		| OktaDynamicNetworkZone
		| OktaEnhancedDynamicNetworkZone;
	'oAuth2ResourceServerCredentialsKeys.activate': OktaOAuth2ResourceServerJsonWebKey;
	'oAuth2ResourceServerCredentialsKeys.add': OktaOAuth2ResourceServerJsonWebKey;
	'oAuth2ResourceServerCredentialsKeys.deactivate': OktaOAuth2ResourceServerJsonWebKey;
	'oAuth2ResourceServerCredentialsKeys.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'oAuth2ResourceServerCredentialsKeys.get': OktaOAuth2ResourceServerJsonWebKey;
	'oAuth2ResourceServerCredentialsKeys.list': Array<OktaOAuth2ResourceServerJsonWebKey>;
	'oktaApplicationSettings.get': OktaAdminConsoleSettings;
	'oktaApplicationSettings.replace': OktaAdminConsoleSettings;
	'oktaManagedUserAccount.create': OktaOktaManagedUserAccountResponse;
	'oktaManagedUserAccount.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'oktaManagedUserAccount.get': OktaOktaManagedUserAccountResponse;
	'oktaManagedUserAccount.list': {
		/** This page of results. */
		items: Array<OktaOktaManagedUserAccountResponse>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'oktaManagedUserAccount.update': OktaOktaManagedUserAccountResponse;
	'orgCreator.create': OktaChildOrg;
	'orgSettingAdmin.assign': OktaClientPrivilegesSetting;
	'orgSettingAdmin.getAutoAssignAdminAppSetting': OktaAutoAssignAdminAppSetting;
	'orgSettingAdmin.getClientPrivilegesSetting': OktaClientPrivilegesSetting;
	'orgSettingAdmin.getThirdPartyAdminSetting': OktaThirdPartyAdminSetting;
	'orgSettingAdmin.updateAutoAssignAdminAppSetting': OktaAutoAssignAdminAppSetting;
	'orgSettingAdmin.updateThirdPartyAdminSetting': OktaThirdPartyAdminSetting;
	'orgSettingCommunication.get': OktaOrgOktaCommunicationSetting;
	'orgSettingCommunication.optInUsersToOktaCommunicationEmails': OktaOrgOktaCommunicationSetting;
	'orgSettingCommunication.optOutUsersFromOktaCommunicationEmails': OktaOrgOktaCommunicationSetting;
	'orgSettingContact.get': OktaOrgContactUser;
	'orgSettingContact.list': Array<
		OktaOrgBillingContactType | OktaOrgTechnicalContactType
	>;
	'orgSettingContact.replace': OktaOrgContactUser;
	'orgSettingCustomization.get': OktaOrgPreferences;
	'orgSettingCustomization.setOrgHideOktaUIFooter': OktaOrgPreferences;
	'orgSettingCustomization.setOrgShowOktaUIFooter': OktaOrgPreferences;
	'orgSettingGeneral.get': OktaOrgSetting;
	'orgSettingGeneral.replace': OktaOrgSetting;
	'orgSettingGeneral.update': OktaOrgSetting;
	'orgSettingMetadata.get': OktaWellKnownOrgMetadata;
	'orgSettingSupport.getAerialConsent': OktaOrgAerialConsentDetails;
	'orgSettingSupport.getOrgOktaSupportSettings': OktaOrgOktaSupportSettingsObj;
	'orgSettingSupport.grant': OktaOrgAerialConsentDetails;
	'orgSettingSupport.list': OktaOktaSupportCases;
	'orgSettingSupport.revoke': OktaOrgAerialConsentRevoked;
	'orgSettingSupport.update': OktaOktaSupportCase;
	'policies.activatePolicy': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'policies.activatePolicyRule': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'policies.clone':
		| OktaAccessPolicy
		| OktaIdpDiscoveryPolicy
		| OktaAuthenticatorEnrollmentPolicy
		| OktaOktaSignOnPolicy
		| OktaPasswordPolicy
		| OktaProfileEnrollmentPolicy
		| OktaPostAuthSessionPolicy
		| OktaEntityRiskPolicy
		| OktaSessionViolationDetectionPolicy
		| OktaDeviceSignalCollectionPolicy
		| OktaClientUpdatePolicy
		| OktaIdentityClaimSourcingPolicy;
	'policies.createPolicy':
		| OktaAccessPolicy
		| OktaAuthenticatorEnrollmentPolicy
		| OktaOktaSignOnPolicy
		| OktaPasswordPolicy
		| OktaProfileEnrollmentPolicy
		| OktaDeviceSignalCollectionPolicy;
	'policies.createPolicyRule':
		| OktaAccessPolicyRule
		| OktaPasswordPolicyRule
		| OktaProfileEnrollmentPolicyRule
		| OktaOktaSignOnPolicyRule
		| OktaIdpDiscoveryPolicyRule
		| OktaPostAuthSessionPolicyRule
		| OktaEntityRiskPolicyRule
		| OktaAuthenticatorEnrollmentPolicyRule
		| OktaSessionViolationDetectionPolicyRule
		| OktaDeviceSignalCollectionPolicyRule
		| OktaClientUpdatePolicyRule
		| OktaIdentityClaimSourcingPolicyRule;
	'policies.createPolicySimulation': OktaSimulatePolicyResponse;
	'policies.deactivatePolicy': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'policies.deactivatePolicyRule': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'policies.deletePolicy': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'policies.deletePolicyResourceMapping': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'policies.deletePolicyRule': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'policies.getPolicy':
		| OktaAccessPolicy
		| OktaIdpDiscoveryPolicy
		| OktaAuthenticatorEnrollmentPolicy
		| OktaOktaSignOnPolicy
		| OktaPasswordPolicy
		| OktaProfileEnrollmentPolicy
		| OktaPostAuthSessionPolicy
		| OktaEntityRiskPolicy
		| OktaSessionViolationDetectionPolicy
		| OktaDeviceSignalCollectionPolicy
		| OktaClientUpdatePolicy
		| OktaIdentityClaimSourcingPolicy;
	'policies.getPolicyMapping': OktaPolicyMapping;
	'policies.getPolicyRule':
		| OktaAccessPolicyRule
		| OktaPasswordPolicyRule
		| OktaProfileEnrollmentPolicyRule
		| OktaOktaSignOnPolicyRule
		| OktaIdpDiscoveryPolicyRule
		| OktaPostAuthSessionPolicyRule
		| OktaEntityRiskPolicyRule
		| OktaAuthenticatorEnrollmentPolicyRule
		| OktaSessionViolationDetectionPolicyRule
		| OktaDeviceSignalCollectionPolicyRule
		| OktaClientUpdatePolicyRule
		| OktaIdentityClaimSourcingPolicyRule;
	'policies.listPolicies': {
		/** This page of results. */
		items: Array<
			| OktaAccessPolicy
			| OktaIdpDiscoveryPolicy
			| OktaAuthenticatorEnrollmentPolicy
			| OktaOktaSignOnPolicy
			| OktaPasswordPolicy
			| OktaProfileEnrollmentPolicy
			| OktaPostAuthSessionPolicy
			| OktaEntityRiskPolicy
			| OktaSessionViolationDetectionPolicy
			| OktaDeviceSignalCollectionPolicy
			| OktaClientUpdatePolicy
			| OktaIdentityClaimSourcingPolicy
		>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'policies.listPolicyMappings': Array<OktaPolicyMapping>;
	'policies.listPolicyRules': Array<
		| OktaAccessPolicyRule
		| OktaPasswordPolicyRule
		| OktaProfileEnrollmentPolicyRule
		| OktaOktaSignOnPolicyRule
		| OktaIdpDiscoveryPolicyRule
		| OktaPostAuthSessionPolicyRule
		| OktaEntityRiskPolicyRule
		| OktaAuthenticatorEnrollmentPolicyRule
		| OktaSessionViolationDetectionPolicyRule
		| OktaDeviceSignalCollectionPolicyRule
		| OktaClientUpdatePolicyRule
		| OktaIdentityClaimSourcingPolicyRule
	>;
	'policies.map': OktaPolicyMapping;
	'policies.replacePolicy':
		| OktaAccessPolicy
		| OktaIdpDiscoveryPolicy
		| OktaAuthenticatorEnrollmentPolicy
		| OktaOktaSignOnPolicy
		| OktaPasswordPolicy
		| OktaProfileEnrollmentPolicy
		| OktaPostAuthSessionPolicy
		| OktaEntityRiskPolicy
		| OktaSessionViolationDetectionPolicy
		| OktaDeviceSignalCollectionPolicy
		| OktaClientUpdatePolicy
		| OktaIdentityClaimSourcingPolicy;
	'policies.replacePolicyRule':
		| OktaAccessPolicyRule
		| OktaPasswordPolicyRule
		| OktaProfileEnrollmentPolicyRule
		| OktaOktaSignOnPolicyRule
		| OktaIdpDiscoveryPolicyRule
		| OktaPostAuthSessionPolicyRule
		| OktaEntityRiskPolicyRule
		| OktaAuthenticatorEnrollmentPolicyRule
		| OktaSessionViolationDetectionPolicyRule
		| OktaDeviceSignalCollectionPolicyRule
		| OktaClientUpdatePolicyRule
		| OktaIdentityClaimSourcingPolicyRule;
	'principalRateLimit.create': OktaPrincipalRateLimitEntity;
	'principalRateLimit.get': OktaPrincipalRateLimitEntity;
	'principalRateLimit.list': {
		/** This page of results. */
		items: Array<OktaPrincipalRateLimitEntity>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'principalRateLimit.replace': OktaPrincipalRateLimitEntity;
	'profileMapping.get': OktaProfileMapping;
	'profileMapping.list': {
		/** This page of results. */
		items: Array<OktaListProfileMappings>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'profileMapping.update': OktaProfileMapping;
	'pushProvider.create': OktaAPNSPushProvider | OktaFCMPushProvider;
	'pushProvider.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'pushProvider.get': OktaAPNSPushProvider | OktaFCMPushProvider;
	'pushProvider.list': Array<OktaAPNSPushProvider | OktaFCMPushProvider>;
	'pushProvider.replace': OktaAPNSPushProvider | OktaFCMPushProvider;
	'rateLimitSettings.getRateLimitSettingsAdminNotifications': OktaRateLimitAdminNotifications;
	'rateLimitSettings.getRateLimitSettingsPerClient': OktaPerClientRateLimitSettings;
	'rateLimitSettings.getRateLimitSettingsWarningThreshold': OktaRateLimitWarningThresholdResponse;
	'rateLimitSettings.replaceRateLimitSettingsAdminNotifications': OktaRateLimitAdminNotifications;
	'rateLimitSettings.replaceRateLimitSettingsPerClient': OktaPerClientRateLimitSettings;
	'rateLimitSettings.replaceRateLimitSettingsWarningThreshold': OktaRateLimitWarningThresholdResponse;
	'realm.create': OktaRealm;
	'realm.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'realm.get': OktaRealm;
	'realm.list': {
		/** This page of results. */
		items: Array<OktaRealm>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'realm.replace': OktaRealm;
	'realmAssignment.activate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'realmAssignment.create': OktaRealmAssignment;
	'realmAssignment.deactivate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'realmAssignment.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'realmAssignment.execute': OktaRealmAssignmentOperationResponse;
	'realmAssignment.get': OktaRealmAssignment;
	'realmAssignment.listRealmAssignmentOperations': {
		/** This page of results. */
		items: Array<OktaRealmAssignmentOperationResponse>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'realmAssignment.listRealmAssignments': {
		/** This page of results. */
		items: Array<OktaRealmAssignment>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'realmAssignment.replace': OktaRealmAssignment;
	'roleAssignmentAUser.assign': OktaStandardRole | OktaCustomRole;
	'roleAssignmentAUser.getRoleAssignmentGovernanceGrant': OktaRoleGovernanceSource;
	'roleAssignmentAUser.getRoleAssignmentGovernanceGrantResources': OktaRoleGovernanceResources;
	'roleAssignmentAUser.getUserAssignedRole': OktaStandardRole | OktaCustomRole;
	'roleAssignmentAUser.getUserAssignedRoleGovernance': OktaRoleGovernance;
	'roleAssignmentAUser.listAssignedRolesForUser': Array<
		OktaStandardRole | OktaCustomRole
	>;
	'roleAssignmentAUser.listUsersWithRoleAssignments': {
		/** This page of results. */
		items: OktaRoleAssignedUsers;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'roleAssignmentAUser.unassign': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleAssignmentBGroup.assign':
		| (OktaStandardRole | OktaCustomRole)
		| {
				/** Okta accepted the call; it answered with no body. */ success: true;
		  };
	'roleAssignmentBGroup.get': OktaStandardRole | OktaCustomRole;
	'roleAssignmentBGroup.list': Array<OktaStandardRole | OktaCustomRole>;
	'roleAssignmentBGroup.unassign': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleAssignmentClient.assign': OktaStandardRole | OktaCustomRole;
	'roleAssignmentClient.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleAssignmentClient.get': OktaStandardRole | OktaCustomRole;
	'roleAssignmentClient.list': Array<OktaStandardRole | OktaCustomRole>;
	'roleBTargetAdmin.assignAllAppsAsTargetToRoleForUser': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetAdmin.assignAppInstanceTargetToAppAdminRoleForUser': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetAdmin.assignAppTargetToAdminRoleForUser': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetAdmin.assignGroupTargetToUserRole': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetAdmin.get': {
		/** This page of results. */
		items: Array<OktaRoleTarget>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'roleBTargetAdmin.listApplicationTargetsForApplicationAdministratorRoleForUser': {
		/** This page of results. */
		items: Array<OktaCatalogApplication>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'roleBTargetAdmin.listGroupTargetsForRole': {
		/** This page of results. */
		items: Array<OktaGroup>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'roleBTargetAdmin.unassignAppInstanceTargetFromAdminRoleForUser': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetAdmin.unassignAppTargetFromAppAdminRoleForUser': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetAdmin.unassignGroupTargetFromUserAdminRole': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetBGroup.assignAppInstanceTargetToAppAdminRoleForGroup': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetBGroup.assignAppTargetToAdminRoleForGroup': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetBGroup.assignGroupTargetToGroupAdminRole': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetBGroup.listApplicationTargetsForApplicationAdministratorRoleForGroup': {
		/** This page of results. */
		items: Array<OktaCatalogApplication>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'roleBTargetBGroup.listGroupTargetsForGroupRole': {
		/** This page of results. */
		items: Array<OktaGroup>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'roleBTargetBGroup.unassignAppInstanceTargetToAppAdminRoleForGroup': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetBGroup.unassignAppTargetToAdminRoleForGroup': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetBGroup.unassignGroupTargetFromGroupAdminRole': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetClient.assignAppTargetInstanceRoleForClient': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetClient.assignAppTargetRoleToClient': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetClient.assignGroupTargetRoleForClient': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetClient.listAppTargetRoleToClient': {
		/** This page of results. */
		items: Array<OktaCatalogApplication>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'roleBTargetClient.listGroupTargetRoleForClient': {
		/** This page of results. */
		items: Array<OktaGroup>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'roleBTargetClient.removeAppTargetInstanceRoleForClient': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetClient.removeAppTargetRoleFromClient': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleBTargetClient.removeGroupTargetRoleFromClient': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleCResourceSet.create': OktaResourceSet;
	'roleCResourceSet.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleCResourceSet.get': OktaResourceSet;
	'roleCResourceSet.list': {
		/** This page of results. */
		items: OktaResourceSets;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'roleCResourceSet.replace': OktaResourceSet;
	'roleCResourceSetResource.addResourceSetResource': OktaResourceSetResource;
	'roleCResourceSetResource.addResourceSetResources': OktaResourceSet;
	'roleCResourceSetResource.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleCResourceSetResource.get': OktaResourceSetResource;
	'roleCResourceSetResource.list': {
		/** This page of results. */
		items: OktaResourceSetResources;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'roleCResourceSetResource.replace': OktaResourceSetResource;
	'roleDResourceSetBinding.create': OktaResourceSetBindingEditResponse;
	'roleDResourceSetBinding.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleDResourceSetBinding.get': OktaResourceSetBindingResponse;
	'roleDResourceSetBinding.list': {
		/** This page of results. */
		items: OktaResourceSetBindings;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'roleDResourceSetBindingMember.add': OktaResourceSetBindingEditResponse;
	'roleDResourceSetBindingMember.get': OktaResourceSetBindingMember;
	'roleDResourceSetBindingMember.list': {
		/** This page of results. */
		items: OktaResourceSetBindingMembers;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'roleDResourceSetBindingMember.unassign': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleECustom.create': OktaIamRole;
	'roleECustom.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleECustom.get': OktaIamRole;
	'roleECustom.list': {
		/** This page of results. */
		items: OktaIamRoles;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'roleECustom.replace': OktaIamRole;
	'roleECustomPermission.create': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleECustomPermission.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'roleECustomPermission.get': OktaPermission;
	'roleECustomPermission.list': OktaPermissions;
	'roleECustomPermission.replace': OktaPermission;
	'sSFReceiver.activate': OktaSecurityEventsProviderResponse;
	'sSFReceiver.create': OktaSecurityEventsProviderResponse;
	'sSFReceiver.deactivate': OktaSecurityEventsProviderResponse;
	'sSFReceiver.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'sSFReceiver.get': OktaSecurityEventsProviderResponse;
	'sSFReceiver.list': Array<OktaSecurityEventsProviderResponse>;
	'sSFReceiver.replace': OktaSecurityEventsProviderResponse;
	'sSFSecurityEventToken.publish': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'sSFTransmitter.create': OktaStreamConfiguration;
	'sSFTransmitter.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'sSFTransmitter.getSsfStreamStatus': OktaStreamStatus;
	'sSFTransmitter.getSsfStreams':
		| Array<OktaStreamConfiguration>
		| OktaStreamConfiguration;
	'sSFTransmitter.getWellknownSsfMetadata': OktaWellKnownSSFMetadata;
	'sSFTransmitter.replace': OktaStreamConfiguration;
	'sSFTransmitter.update': OktaStreamConfiguration;
	'sSFTransmitter.verify': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'schema.getApplicationUserSchema': OktaUserSchema;
	'schema.getGroupSchema': OktaGroupSchema;
	'schema.getLogStreamSchema': OktaLogStreamSchema;
	'schema.getUserSchema': OktaUserSchema;
	'schema.list': Array<OktaLogStreamSchema>;
	'schema.updateApplicationUserProfile': OktaUserSchema;
	'schema.updateGroupSchema': OktaGroupSchema;
	'schema.updateUserProfile': OktaUserSchema;
	'serviceAccount.create': OktaAppServiceAccount;
	'serviceAccount.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'serviceAccount.get': OktaAppServiceAccount;
	'serviceAccount.list': {
		/** This page of results. */
		items: Array<OktaAppServiceAccount>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'serviceAccount.update': OktaAppServiceAccount;
	'session.get': OktaSession;
	'session.refresh': OktaSession;
	'session.revoke': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'subscription.getSubscriptionsNotificationTypeRole': OktaSubscription;
	'subscription.getSubscriptionsNotificationTypeUser': OktaSubscription;
	'subscription.listSubscriptionsRole': Array<OktaSubscription>;
	'subscription.listSubscriptionsUser': Array<OktaSubscription>;
	'subscription.subscribeByNotificationTypeRole': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'subscription.subscribeByNotificationTypeUser': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'subscription.unsubscribeByNotificationTypeRole': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'subscription.unsubscribeByNotificationTypeUser': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'systemLog.list': {
		/** This page of results. */
		items: Array<OktaLogEvent>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'template.create': OktaSmsTemplate;
	'template.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'template.get': OktaSmsTemplate;
	'template.list': Array<OktaSmsTemplate>;
	'template.replace': OktaSmsTemplate;
	'template.update': OktaSmsTemplate;
	'themes.deleteBrandThemeBackgroundImage': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'themes.deleteBrandThemeFavicon': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'themes.deleteBrandThemeLogo': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'themes.get': OktaThemeResponse;
	'themes.list': Array<OktaThemeResponse>;
	'themes.replace': OktaThemeResponse;
	'themes.uploadBrandThemeBackgroundImage': OktaImageUploadResponse;
	'themes.uploadBrandThemeFavicon': OktaImageUploadResponse;
	'themes.uploadBrandThemeLogo': OktaImageUploadResponse;
	'threatInsight.get': OktaThreatInsightConfiguration;
	'threatInsight.update': OktaThreatInsightConfiguration;
	'trustedOrigin.activate': OktaTrustedOrigin;
	'trustedOrigin.create': OktaTrustedOrigin;
	'trustedOrigin.deactivate': OktaTrustedOrigin;
	'trustedOrigin.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'trustedOrigin.get': OktaTrustedOrigin;
	'trustedOrigin.list': {
		/** This page of results. */
		items: Array<OktaTrustedOrigin>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'trustedOrigin.replace': OktaTrustedOrigin;
	'uISchema.create': OktaUISchemasResponseObject;
	'uISchema.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'uISchema.get': OktaUISchemasResponseObject;
	'uISchema.list': Array<OktaUISchemasResponseObject>;
	'uISchema.replace': OktaUISchemasResponseObject;
	'userAuthenticatorEnrollments.createAuthenticatorEnrollment': OktaAuthenticatorEnrollment;
	'userAuthenticatorEnrollments.createTacAuthenticatorEnrollment': OktaTacAuthenticatorEnrollment;
	'userAuthenticatorEnrollments.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'userAuthenticatorEnrollments.get': OktaAuthenticatorEnrollment;
	'userAuthenticatorEnrollments.list': OktaAuthenticatorEnrollment;
	'userClassification.get': OktaUserClassification;
	'userClassification.replace': OktaUserClassification;
	'userCred.changePassword': OktaUserCredentials;
	'userCred.changeRecoveryQuestion': OktaUserCredentials;
	'userCred.expirePassword': OktaUser;
	'userCred.expirePasswordWithTempPassword': OktaTempPassword;
	'userCred.forgotPassword': OktaForgotPasswordResponse;
	'userCred.forgotPasswordSetNewPassword': OktaUserCredentials;
	'userCred.reset': OktaResetPasswordToken;
	'userFactor.activate':
		| OktaUserFactorCall
		| OktaUserFactorEmail
		| OktaUserFactorSMS
		| OktaUserFactorPush
		| OktaUserFactorTokenSoftwareTOTP
		| OktaUserFactorU2F
		| OktaUserFactorWebAuthn;
	'userFactor.enroll':
		| OktaUserFactorCall
		| OktaUserFactorEmail
		| OktaUserFactorPush
		| OktaUserFactorSecurityQuestion
		| OktaUserFactorSMS
		| OktaUserFactorToken
		| OktaUserFactorTokenHardware
		| OktaUserFactorTokenHOTP
		| OktaUserFactorTokenSoftwareTOTP
		| OktaUserFactorU2F
		| OktaUserFactorWeb
		| OktaUserFactorWebAuthn;
	'userFactor.getFactor': OktaUserFactor;
	'userFactor.getFactorTransactionStatus':
		| OktaUserFactorPushTransactionWaitingNoNMC
		| OktaUserFactorPushTransactionWaitingNMC
		| OktaUserFactorPushTransaction
		| OktaUserFactorPushTransactionRejected
		| OktaUserFactorPushTransactionTimeout;
	'userFactor.getYubikeyOtpTokenById': OktaUserFactorYubikeyOtpToken;
	'userFactor.listFactors': Array<
		| OktaUserFactorCall
		| OktaUserFactorEmail
		| OktaUserFactorPush
		| OktaUserFactorSecurityQuestion
		| OktaUserFactorSMS
		| OktaUserFactorToken
		| OktaUserFactorTokenHardware
		| OktaUserFactorTokenHOTP
		| OktaUserFactorTokenSoftwareTOTP
		| OktaUserFactorU2F
		| OktaUserFactorWeb
		| OktaUserFactorWebAuthn
	>;
	'userFactor.listSupportedFactors': Array<OktaUserFactorSupported>;
	'userFactor.listSupportedSecurityQuestions': Array<OktaUserFactorSecurityQuestionProfile>;
	'userFactor.listYubikeyOtpTokens': {
		/** This page of results. */
		items: Array<OktaUserFactorYubikeyOtpToken>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'userFactor.resend':
		| OktaUserFactorCall
		| OktaUserFactorEmail
		| OktaUserFactorSMS;
	'userFactor.unenroll': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'userFactor.upload': OktaUserFactorYubikeyOtpToken;
	'userFactor.verify':
		| OktaUserFactorVerifyResponse
		| OktaUserFactorVerifyResponseWaiting;
	'userGrant.deleteAllGrantsForUserAndClient': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'userGrant.deleteAllUserGrants': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'userGrant.get': OktaOAuth2ScopeConsentGrant;
	'userGrant.listGrantsForUserAndClient': {
		/** This page of results. */
		items: Array<OktaOAuth2ScopeConsentGrant>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'userGrant.listUserGrants': {
		/** This page of results. */
		items: Array<OktaOAuth2ScopeConsentGrant>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'userGrant.revoke': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'userLifecycle.activate': OktaUserActivationToken;
	'userLifecycle.deactivate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'userLifecycle.reactivate': OktaUserActivationToken;
	'userLifecycle.reset': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'userLifecycle.suspend': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'userLifecycle.unlock': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'userLifecycle.unsuspend': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'userLinkedObject.assign': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'userLinkedObject.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'userLinkedObject.list': Array<OktaResponseLinks>;
	'userOAuth.deleteAll': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'userOAuth.get': OktaOAuth2RefreshToken;
	'userOAuth.list': {
		/** This page of results. */
		items: Array<OktaOAuth2RefreshToken>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'userOAuth.revoke': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'userResources.listAppLinks': Array<OktaAssignedAppLink>;
	'userResources.listUserClients': Array<OktaOAuth2Client>;
	'userResources.listUserDevices': Array<OktaUserDevice>;
	'userResources.listUserGroups': Array<OktaGroup>;
	'userRisk.get': OktaUserRiskLevelExists | OktaUserRiskLevelNone;
	'userRisk.upsert': OktaUserRiskPutResponse;
	'userSessions.deleteAll': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'userType.create': OktaUserType;
	'userType.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'userType.get': OktaUserType;
	'userType.list': Array<OktaUserType>;
	'userType.replace': OktaUserType;
	'userType.update': OktaUserType;
	'users.create': OktaUser;
	'users.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': OktaUserGetSingleton;
	'users.list': {
		/** This page of results. */
		items: Array<OktaUser>;
		/** Pass as after to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'users.listUserBlocks': Array<OktaUserBlock>;
	'users.replace': OktaUser;
	'users.update': OktaUser;
	'webAuthnPreregistration.activate': OktaEnrollmentActivationResponse;
	'webAuthnPreregistration.assign': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'webAuthnPreregistration.delete': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'webAuthnPreregistration.enroll': OktaEnrollmentInitializationResponse;
	'webAuthnPreregistration.generate': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
	'webAuthnPreregistration.list': Array<OktaWebAuthnPreregistrationFactor>;
	'webAuthnPreregistration.send': {
		/** Okta accepted the call; it answered with no body. */
		success: true;
	};
};
