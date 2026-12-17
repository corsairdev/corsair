# @corsair-dev/descope

Manage Descope users, tenants, roles, permissions, sessions and project resources.

## Install

```bash
pnpm add @corsair-dev/descope
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agentic.blockXAAAgenticIdentities` | `descope.api.agentic.blockXAAAgenticIdentities` | `destructive` | Block XAA agentic identities |
| `agentic.createGovernanceAccessRequest` | `descope.api.agentic.createGovernanceAccessRequest` | `destructive` | Create governance access request |
| `agentic.getGovernanceAccessRequest` | `descope.api.agentic.getGovernanceAccessRequest` | `read` | Get governance access request |
| `agentic.getGovernanceSettings` | `descope.api.agentic.getGovernanceSettings` | `read` | Get governance settings |
| `agentic.resolveGovernanceAccessRequest` | `descope.api.agentic.resolveGovernanceAccessRequest` | `destructive` | Resolve governance access request |
| `agentic.revokeAgenticIdentities` | `descope.api.agentic.revokeAgenticIdentities` | `destructive` | Revoke agentic identities |
| `agentic.searchAgenticIdentities` | `descope.api.agentic.searchAgenticIdentities` | `read` | Search agentic identities |
| `agentic.searchGovernanceAccessRequests` | `descope.api.agentic.searchGovernanceAccessRequests` | `read` | Search governance access requests |
| `agentic.setGovernanceSettings` | `descope.api.agentic.setGovernanceSettings` | `destructive` | Update governance settings |
| `agentic.unblockXAAAgenticIdentities` | `descope.api.agentic.unblockXAAAgenticIdentities` | `destructive` | Unblock XAA agentic identities |
| `analytics.searchAnalytics` | `descope.api.analytics.searchAnalytics` | `read` | Search Analytics |
| `audit.createAuditEvent` | `descope.api.audit.createAuditEvent` | `write` | Create Audit Event |
| `audit.searchAudit` | `descope.api.audit.searchAudit` | `read` | Search Audit |
| `company.createCompanyAuditConnector` | `descope.api.company.createCompanyAuditConnector` | `write` | Create company audit connector |
| `company.deleteCompanyAuditConnector` | `descope.api.company.deleteCompanyAuditConnector` | `destructive` | Delete company audit connector |
| `company.getCompanyAuditConnector` | `descope.api.company.getCompanyAuditConnector` | `read` | Get company audit connector |
| `company.loadAllCompanyAuditConnectors` | `descope.api.company.loadAllCompanyAuditConnectors` | `read` | Load all company audit connectors |
| `company.updateCompanyAuditConnector` | `descope.api.company.updateCompanyAuditConnector` | `write` | Update company audit connector |
| `descoper.createDescoperRole` | `descope.api.descoper.createDescoperRole` | `destructive` | Create Descoper Role |
| `descoper.createDescopers` | `descope.api.descoper.createDescopers` | `destructive` | Create Descoper |
| `descoper.getDescoper` | `descope.api.descoper.getDescoper` | `read` | Get Descoper |
| `descoper.listDescoperRolePermissionGroups` | `descope.api.descoper.listDescoperRolePermissionGroups` | `read` | List Descoper Role Permission Groups |
| `descoper.listDescoperRoles` | `descope.api.descoper.listDescoperRoles` | `read` | List Descoper Roles |
| `descoper.updateDescoper` | `descope.api.descoper.updateDescoper` | `destructive` | Update Descoper |
| `descoper.updateDescoperRole` | `descope.api.descoper.updateDescoperRole` | `destructive` | Update Descoper Role |
| `emailverification.getEmailVerificationSettings` | `descope.api.emailverification.getEmailVerificationSettings` | `read` | Get email verification settings |
| `emailverification.setEmailVerificationSettings` | `descope.api.emailverification.setEmailVerificationSettings` | `write` | Set email verification settings |
| `engine.createEngine` | `descope.api.engine.createEngine` | `write` | Create engine |
| `engine.loadEngine` | `descope.api.engine.loadEngine` | `read` | Load engine by ID |
| `engine.updateEngine` | `descope.api.engine.updateEngine` | `write` | Update engine |
| `engines.loadEngines` | `descope.api.engines.loadEngines` | `read` | Load all engines |
| `family.createFamily` | `descope.api.family.createFamily` | `write` | Create Family |
| `family.createFamilyCustomAttribute` | `descope.api.family.createFamilyCustomAttribute` | `write` | Create Family Custom Attribute |
| `family.createFamilyDependent` | `descope.api.family.createFamilyDependent` | `write` | Create Family Dependent |
| `family.deleteFamilyCustomAttribute` | `descope.api.family.deleteFamilyCustomAttribute` | `destructive` | Delete Family Custom Attribute |
| `family.getFamilyCustomAttributes` | `descope.api.family.getFamilyCustomAttributes` | `read` | Get Family Custom Attributes |
| `family.getFamilySettings` | `descope.api.family.getFamilySettings` | `read` | Get Family Settings |
| `family.searchFamilies` | `descope.api.family.searchFamilies` | `read` | Search Families |
| `family.setFamilySettings` | `descope.api.family.setFamilySettings` | `write` | Set Family Settings |
| `family.updateFamily` | `descope.api.family.updateFamily` | `write` | Update Family |
| `fga.authZenActionSearch` | `descope.api.fga.authZenActionSearch` | `write` | AuthZEN Action Search |
| `fga.authZenEvaluation` | `descope.api.fga.authZenEvaluation` | `write` | AuthZEN Access Evaluation |
| `fga.authZenEvaluations` | `descope.api.fga.authZenEvaluations` | `write` | AuthZEN Access Evaluations |
| `fga.authZenResourceSearch` | `descope.api.fga.authZenResourceSearch` | `write` | AuthZEN Resource Search |
| `fga.authZenSubjectSearch` | `descope.api.fga.authZenSubjectSearch` | `write` | AuthZEN Subject Search |
| `fga.check` | `descope.api.fga.check` | `read` | Check FGA Permission |
| `fga.dryRunSchema` | `descope.api.fga.dryRunSchema` | `write` | Validate an authz schema and preview the changes |
| `fga.getFGABackup` | `descope.api.fga.getFGABackup` | `read` | Get FGA Backup |
| `fga.getFGAMappableSchema` | `descope.api.fga.getFGAMappableSchema` | `read` | Get Mappable Schema |
| `fga.getFGASchema` | `descope.api.fga.getFGASchema` | `read` | Get FGA Schema |
| `fga.listFGABackups` | `descope.api.fga.listFGABackups` | `read` | List FGA Backups |
| `fga.loadResourcesDetails` | `descope.api.fga.loadResourcesDetails` | `read` | Load FGA Resources |
| `fga.restoreFGABackup` | `descope.api.fga.restoreFGABackup` | `destructive` | Restore FGA Backup |
| `fga.searchFGAMappableResources` | `descope.api.fga.searchFGAMappableResources` | `read` | Search for FGA mappable resources |
| `list.addIPsToList` | `descope.api.list.addIPsToList` | `write` | Add IPs to List |
| `list.addTextsToList` | `descope.api.list.addTextsToList` | `write` | Add Texts to List |
| `list.checkIPInList` | `descope.api.list.checkIPInList` | `read` | Check IP in List |
| `list.checkTextInList` | `descope.api.list.checkTextInList` | `read` | Check Text in List |
| `list.clearList` | `descope.api.list.clearList` | `destructive` | Clear List |
| `list.createList` | `descope.api.list.createList` | `write` | Create List |
| `list.deleteList` | `descope.api.list.deleteList` | `destructive` | Delete List |
| `list.getAllLists` | `descope.api.list.getAllLists` | `read` | Get All Lists |
| `list.getList` | `descope.api.list.getList` | `read` | Get List |
| `list.getListByName` | `descope.api.list.getListByName` | `read` | Get List By Name |
| `list.removeIPsFromList` | `descope.api.list.removeIPsFromList` | `destructive` | Remove IPs from List |
| `list.removeTextsFromList` | `descope.api.list.removeTextsFromList` | `destructive` | Remove Texts from List |
| `list.updateList` | `descope.api.list.updateList` | `write` | Update List |
| `permission.createPermission` | `descope.api.permission.createPermission` | `destructive` | Create Permission |
| `permission.createPermissions` | `descope.api.permission.createPermissions` | `destructive` | Bulk Create Permissions |
| `permission.deletePermission` | `descope.api.permission.deletePermission` | `destructive` | Delete Permission |
| `permission.deletePermissions` | `descope.api.permission.deletePermissions` | `destructive` | Bulk Delete Permissions |
| `permission.loadAllPermissions` | `descope.api.permission.loadAllPermissions` | `read` | Load All Permission |
| `permission.updatePermission` | `descope.api.permission.updatePermission` | `destructive` | Update Permission |
| `permission.updatePermissions` | `descope.api.permission.updatePermissions` | `destructive` | Bulk Update Permissions |
| `policies.createPolicyRule` | `descope.api.policies.createPolicyRule` | `write` | Create policy rule |
| `policies.deletePolicyRule` | `descope.api.policies.deletePolicyRule` | `destructive` | Delete policy rule |
| `policies.loadPolicyRule` | `descope.api.policies.loadPolicyRule` | `read` | Load policy rule |
| `policies.reorderPolicyRule` | `descope.api.policies.reorderPolicyRule` | `write` | Reorder a policy rule |
| `policies.searchPolicyRules` | `descope.api.policies.searchPolicyRules` | `read` | Search policy rules |
| `policies.updatePolicyRule` | `descope.api.policies.updatePolicyRule` | `write` | Update policy rule |
| `policies.updatePolicyRuleSettings` | `descope.api.policies.updatePolicyRuleSettings` | `write` | Update policy rule settings |
| `project.createProject` | `descope.api.project.createProject` | `write` | Create Project |
| `project.deleteProject` | `descope.api.project.deleteProject` | `destructive` | Delete Project |
| `project.deleteProjectV1` | `descope.api.project.deleteProjectV1` | `destructive` | Delete Project |
| `project.getProjectOIDCSettings` | `descope.api.project.getProjectOIDCSettings` | `read` | Get project OIDC settings |
| `project.getProjectSettings` | `descope.api.project.getProjectSettings` | `read` | Get project settings |
| `project.loadProject` | `descope.api.project.loadProject` | `read` | Load Project |
| `project.setProjectSettings` | `descope.api.project.setProjectSettings` | `write` | Set project settings |
| `project.updateProject` | `descope.api.project.updateProject` | `write` | Update Project |
| `project.updateProjectName` | `descope.api.project.updateProjectName` | `write` | Rename Project |
| `project.updateProjectOIDCSettings` | `descope.api.project.updateProjectOIDCSettings` | `write` | Update project OIDC settings |
| `project.updateProjectTags` | `descope.api.project.updateProjectTags` | `write` | Update Project Tags |
| `resource.createDynamicRegistrationTemplate` | `descope.api.resource.createDynamicRegistrationTemplate` | `write` | Create dynamic registration template |
| `resource.createResource` | `descope.api.resource.createResource` | `write` | Create resource |
| `resource.deleteDynamicRegistrationTemplate` | `descope.api.resource.deleteDynamicRegistrationTemplate` | `destructive` | Delete dynamic registration template |
| `resource.deleteDynamicRegistrationTemplates` | `descope.api.resource.deleteDynamicRegistrationTemplates` | `destructive` | Delete dynamic registration templates |
| `resource.deleteResource` | `descope.api.resource.deleteResource` | `destructive` | Delete resource |
| `resource.deleteResources` | `descope.api.resource.deleteResources` | `destructive` | Delete resources batch |
| `resource.loadAllDynamicRegistrationTemplates` | `descope.api.resource.loadAllDynamicRegistrationTemplates` | `read` | Load all dynamic registration templates |
| `resource.loadDynamicRegistrationTemplate` | `descope.api.resource.loadDynamicRegistrationTemplate` | `read` | Load dynamic registration template |
| `resource.loadResource` | `descope.api.resource.loadResource` | `read` | Load resource by ID |
| `resource.loadResourceByURI` | `descope.api.resource.loadResourceByURI` | `read` | Load resource by URI |
| `resource.updateDynamicRegistrationTemplate` | `descope.api.resource.updateDynamicRegistrationTemplate` | `write` | Update dynamic registration template |
| `resource.updateResource` | `descope.api.resource.updateResource` | `write` | Update resource |
| `resources.loadAllResources` | `descope.api.resources.loadAllResources` | `read` | Load all resources |
| `role.createRole` | `descope.api.role.createRole` | `destructive` | Create Role |
| `role.createRoles` | `descope.api.role.createRoles` | `destructive` | Bulk Create Roles |
| `role.deleteRole` | `descope.api.role.deleteRole` | `destructive` | Delete Role |
| `role.deleteRoles` | `descope.api.role.deleteRoles` | `destructive` | Batch Delete Roles |
| `role.loadAllRoles` | `descope.api.role.loadAllRoles` | `read` | Load All Roles |
| `role.searchRoles` | `descope.api.role.searchRoles` | `read` | Search Roles |
| `role.updateRole` | `descope.api.role.updateRole` | `destructive` | Update Role |
| `role.updateRoles` | `descope.api.role.updateRoles` | `destructive` | Bulk Update Roles |
| `scopeClaimMapping.deleteScopeClaimMapping` | `descope.api.scopeClaimMapping.deleteScopeClaimMapping` | `destructive` | Delete Scope Claim Mapping |
| `scopeClaimMapping.getScopeClaimMapping` | `descope.api.scopeClaimMapping.getScopeClaimMapping` | `read` | Get Scope Claim Mapping |
| `scopeClaimMapping.setScopeClaimMapping` | `descope.api.scopeClaimMapping.setScopeClaimMapping` | `write` | Set Scope Claim Mapping |
| `sessionclassification.deleteSessionClassification` | `descope.api.sessionclassification.deleteSessionClassification` | `destructive` | Delete session classification |
| `sessionclassification.getSessionClassification` | `descope.api.sessionclassification.getSessionClassification` | `read` | Get session classification |
| `sessionclassification.loadAllSessionClassifications` | `descope.api.sessionclassification.loadAllSessionClassifications` | `read` | Load all session classifications |
| `sessionclassification.setSessionClassification` | `descope.api.sessionclassification.setSessionClassification` | `write` | Set session classification |
| `sso.configureSSOAuthType` | `descope.api.sso.configureSSOAuthType` | `destructive` | Enable or disable an SSO configuration |
| `sso.configureSSOOIDCSettings` | `descope.api.sso.configureSSOOIDCSettings` | `destructive` | Set Tenant's OIDC Settings |
| `sso.configureSSORedirectURL` | `descope.api.sso.configureSSORedirectURL` | `destructive` | Configure SSO Redirect URL |
| `sso.configureSSOSAMLSettings` | `descope.api.sso.configureSSOSAMLSettings` | `destructive` | Set Tenant's SAML Settings |
| `sso.configureSSOSAMLSettingsByMetadata` | `descope.api.sso.configureSSOSAMLSettingsByMetadata` | `destructive` | Set Tenant's SAML Settings via Metadata URL |
| `sso.createSSOApplicationCustomAttribute` | `descope.api.sso.createSSOApplicationCustomAttribute` | `destructive` | Create SSO application custom attribute definitions |
| `sso.createSSOApplicationPermission` | `descope.api.sso.createSSOApplicationPermission` | `destructive` | Create SSO application permission |
| `sso.createSSOApplicationRole` | `descope.api.sso.createSSOApplicationRole` | `destructive` | Create SSO application role |
| `sso.createSSOOIDCApplication` | `descope.api.sso.createSSOOIDCApplication` | `destructive` | Create OIDC Application |
| `sso.createSSOSAMLApplication` | `descope.api.sso.createSSOSAMLApplication` | `destructive` | Create SAML Application |
| `sso.createSSOWSFedApplication` | `descope.api.sso.createSSOWSFedApplication` | `destructive` | Create SSO WS-Fed IDP application |
| `sso.deleteSSOApplication` | `descope.api.sso.deleteSSOApplication` | `destructive` | Delete Application |
| `sso.deleteSSOApplicationCustomAttribute` | `descope.api.sso.deleteSSOApplicationCustomAttribute` | `destructive` | Delete SSO application custom attribute definitions |
| `sso.deleteSSOApplicationPermission` | `descope.api.sso.deleteSSOApplicationPermission` | `destructive` | Delete SSO application permission |
| `sso.deleteSSOApplicationRole` | `descope.api.sso.deleteSSOApplicationRole` | `destructive` | Delete SSO application role |
| `sso.deleteSSOSettings` | `descope.api.sso.deleteSSOSettings` | `destructive` | Delete Tenant's SAML/OIDC Settings |
| `sso.getSSOApplicationPermission` | `descope.api.sso.getSSOApplicationPermission` | `read` | Get SSO application permission |
| `sso.getSSOApplicationRole` | `descope.api.sso.getSSOApplicationRole` | `read` | Get SSO application role |
| `sso.loadAllSSOApplications` | `descope.api.sso.loadAllSSOApplications` | `read` | Load All Applications |
| `sso.loadAllSSOSettings` | `descope.api.sso.loadAllSSOSettings` | `read` | Load all SSO Settings for a tenant |
| `sso.loadSSOApplication` | `descope.api.sso.loadSSOApplication` | `read` | Load Application by ID |
| `sso.loadSSOSettings` | `descope.api.sso.loadSSOSettings` | `read` | Get Tenant's SAML/OIDC Settings |
| `sso.newSSOSettingsRequest` | `descope.api.sso.newSSOSettingsRequest` | `destructive` | Create New SSO Settings |
| `sso.rotateSSOApplicationSecret` | `descope.api.sso.rotateSSOApplicationSecret` | `destructive` | Rotate SSO application secret by application ID |
| `sso.sSOApplicationCustomAttributes` | `descope.api.sso.sSOApplicationCustomAttributes` | `read` | Get SSO application custom attribute definitions |
| `sso.updateSSOApplicationPermission` | `descope.api.sso.updateSSOApplicationPermission` | `destructive` | Update SSO application permission |
| `sso.updateSSOApplicationRole` | `descope.api.sso.updateSSOApplicationRole` | `destructive` | Update SSO application role |
| `sso.updateSSOOIDCApplication` | `descope.api.sso.updateSSOOIDCApplication` | `destructive` | Update OIDC Application |
| `sso.updateSSOProviderIDs` | `descope.api.sso.updateSSOProviderIDs` | `destructive` | Update SSO Provider IDs |
| `sso.updateSSOSAMLApplication` | `descope.api.sso.updateSSOSAMLApplication` | `destructive` | Update SAML Application |
| `sso.updateSSOWSFedApplication` | `descope.api.sso.updateSSOWSFedApplication` | `destructive` | Update SSO WS-Fed IDP application |
| `template.createMessagingTemplate` | `descope.api.template.createMessagingTemplate` | `write` | Create template |
| `template.deleteMessagingTemplate` | `descope.api.template.deleteMessagingTemplate` | `destructive` | Delete template |
| `template.getMessagingTemplate` | `descope.api.template.getMessagingTemplate` | `read` | Get template |
| `template.updateMessagingTemplate` | `descope.api.template.updateMessagingTemplate` | `write` | Update template |
| `tenant.configureTenantSettings` | `descope.api.tenant.configureTenantSettings` | `write` | Update Tenant Session Settings |
| `tenant.createTenant` | `descope.api.tenant.createTenant` | `write` | Create Tenant |
| `tenant.createTenantsBatch` | `descope.api.tenant.createTenantsBatch` | `destructive` | Create Tenants Batch |
| `tenant.deleteTenant` | `descope.api.tenant.deleteTenant` | `destructive` | Delete Tenant |
| `tenant.deleteTenantAttribute` | `descope.api.tenant.deleteTenantAttribute` | `destructive` | Delete tenant attribute |
| `tenant.deleteTenantsBatch` | `descope.api.tenant.deleteTenantsBatch` | `destructive` | Delete Tenants Batch |
| `tenant.getTenantAttribute` | `descope.api.tenant.getTenantAttribute` | `read` | Get tenant attribute |
| `tenant.getTenantSettings` | `descope.api.tenant.getTenantSettings` | `read` | Get Tenant Session Settings |
| `tenant.loadAllTenants` | `descope.api.tenant.loadAllTenants` | `read` | Load All Tenants |
| `tenant.loadTenant` | `descope.api.tenant.loadTenant` | `read` | Load Tenant By ID |
| `tenant.moveTenant` | `descope.api.tenant.moveTenant` | `destructive` | Move Tenant |
| `tenant.patchTenant` | `descope.api.tenant.patchTenant` | `write` | Patch Tenant |
| `tenant.removeSSOSuffixFromExternalId` | `descope.api.tenant.removeSSOSuffixFromExternalId` | `destructive` | Remove SSO User from Tenant |
| `tenant.searchTenants` | `descope.api.tenant.searchTenants` | `read` | Search Tenants |
| `tenant.setTenantAttribute` | `descope.api.tenant.setTenantAttribute` | `write` | Set tenant attribute |
| `tenant.updateTenant` | `descope.api.tenant.updateTenant` | `write` | Update Tenant |
| `tenant.updateTenantDefaultRoles` | `descope.api.tenant.updateTenantDefaultRoles` | `destructive` | Update Tenant Default Roles |
| `tenant.updateTenantsBatch` | `descope.api.tenant.updateTenantsBatch` | `destructive` | Update Tenants Batch |
| `theme.deleteTenantTheme` | `descope.api.theme.deleteTenantTheme` | `destructive` | Delete Tenant Theme |
| `theme.getTenantTheme` | `descope.api.theme.getTenantTheme` | `read` | Get Tenant Theme |
| `theme.setTenantTheme` | `descope.api.theme.setTenantTheme` | `write` | Set Tenant Theme |
| `user.createUser` | `descope.api.user.createUser` | `destructive` | Create User |
| `user.createUserCustomAttribute` | `descope.api.user.createUserCustomAttribute` | `destructive` | Create a Custom Attributes |
| `user.createUserFamilyScopedCustomAttribute` | `descope.api.user.createUserFamilyScopedCustomAttribute` | `destructive` | Create Family-Scoped User Custom Attribute |
| `user.createUsers` | `descope.api.user.createUsers` | `destructive` | Batch Create Users |
| `user.deleteLogoutSessionsRange` | `descope.api.user.deleteLogoutSessionsRange` | `destructive` | Delete Logout Sessions Rule |
| `user.deleteUser` | `descope.api.user.deleteUser` | `destructive` | Delete User |
| `user.deleteUserAttribute` | `descope.api.user.deleteUserAttribute` | `destructive` | Delete user attribute |
| `user.deleteUserCustomAttribute` | `descope.api.user.deleteUserCustomAttribute` | `destructive` | Delete a Custom Attributes |
| `user.deleteUserFamilyScopedCustomAttribute` | `descope.api.user.deleteUserFamilyScopedCustomAttribute` | `destructive` | Delete Family-Scoped User Custom Attribute |
| `user.deleteUsers` | `descope.api.user.deleteUsers` | `destructive` | Batch Delete Users |
| `user.expireUserPassword` | `descope.api.user.expireUserPassword` | `destructive` | Expire User Passwsord |
| `user.getUserAttribute` | `descope.api.user.getUserAttribute` | `read` | Get user attribute |
| `user.getUserFamilyScopedCustomAttributes` | `descope.api.user.getUserFamilyScopedCustomAttributes` | `read` | Get Family-Scoped User Custom Attributes |
| `user.listLogoutSessionsRanges` | `descope.api.user.listLogoutSessionsRanges` | `read` | List Logout Sessions Rules |
| `user.listTrustedDevicesForUsers` | `descope.api.user.listTrustedDevicesForUsers` | `read` | List Trusted Devices |
| `user.listUserPasskeys` | `descope.api.user.listUserPasskeys` | `read` | List User Passkeys |
| `user.loadUser` | `descope.api.user.loadUser` | `read` | Load User |
| `user.logoutAllUserDevices` | `descope.api.user.logoutAllUserDevices` | `destructive` | Log user out of all sessions |
| `user.logoutAllUsersDevices` | `descope.api.user.logoutAllUsersDevices` | `destructive` | Logout Users from All Devices |
| `user.logoutSessionsCreatedInRange` | `descope.api.user.logoutSessionsCreatedInRange` | `destructive` | Logout Sessions Created in a Time Range |
| `user.logoutUserSession` | `descope.api.user.logoutUserSession` | `destructive` | Logout User from a Single Session |
| `user.patchUser` | `descope.api.user.patchUser` | `destructive` | Patch User |
| `user.patchUserBatch` | `descope.api.user.patchUserBatch` | `destructive` | Patch Users Batch |
| `user.removeUserPasskey` | `descope.api.user.removeUserPasskey` | `destructive` | Remove User Passkey |
| `user.removeUserPasskeys` | `descope.api.user.removeUserPasskeys` | `destructive` | Delete User's Passkeys |
| `user.removeUserRecoveryCodes` | `descope.api.user.removeUserRecoveryCodes` | `destructive` | Remove User Recovery Codes |
| `user.removeUserTOTP` | `descope.api.user.removeUserTOTP` | `destructive` | Delete User's TOTP Seed |
| `user.searchUsers` | `descope.api.user.searchUsers` | `read` | Search Users |
| `user.setUserAttribute` | `descope.api.user.setUserAttribute` | `destructive` | Set user attribute |
| `user.updateUser` | `descope.api.user.updateUser` | `destructive` | Update User |
| `user.updateUserAddFamilies` | `descope.api.user.updateUserAddFamilies` | `destructive` | Update User Add Families |
| `user.updateUserAddRoles` | `descope.api.user.updateUserAddRoles` | `destructive` | Update User Add Roles |
| `user.updateUserAddRolesV2` | `descope.api.user.updateUserAddRolesV2` | `destructive` | Update User Add Roles |
| `user.updateUserAddSSOApps` | `descope.api.user.updateUserAddSSOApps` | `destructive` | Add Application to User |
| `user.updateUserAddTenant` | `descope.api.user.updateUserAddTenant` | `destructive` | Update User Add Tenant |
| `user.updateUserCustomAttribute` | `descope.api.user.updateUserCustomAttribute` | `destructive` | Update User Custom Attribute |
| `user.updateUserDisplayName` | `descope.api.user.updateUserDisplayName` | `destructive` | Update User Display Name |
| `user.updateUserEmail` | `descope.api.user.updateUserEmail` | `destructive` | Update User Email |
| `user.updateUserLoginID` | `descope.api.user.updateUserLoginID` | `destructive` | Update User Login ID |
| `user.updateUserPhone` | `descope.api.user.updateUserPhone` | `destructive` | Update User Phone |
| `user.updateUserPicture` | `descope.api.user.updateUserPicture` | `destructive` | Update User Picture |
| `user.updateUserRecoveryEmail` | `descope.api.user.updateUserRecoveryEmail` | `destructive` | Update User Recovery Email |
| `user.updateUserRecoveryPhone` | `descope.api.user.updateUserRecoveryPhone` | `destructive` | Update User Recovery Phone |
| `user.updateUserRemoveFamilies` | `descope.api.user.updateUserRemoveFamilies` | `destructive` | Update User Remove Families |
| `user.updateUserRemoveRoles` | `descope.api.user.updateUserRemoveRoles` | `destructive` | Update User Remove Roles |
| `user.updateUserRemoveSSOApps` | `descope.api.user.updateUserRemoveSSOApps` | `destructive` | Remove Application to User |
| `user.updateUserRemoveTenant` | `descope.api.user.updateUserRemoveTenant` | `destructive` | Update User Remove Tenant |
| `user.updateUserRemoveTrustedDevices` | `descope.api.user.updateUserRemoveTrustedDevices` | `destructive` | Delete Trusted Devices |
| `user.updateUserSetRoles` | `descope.api.user.updateUserSetRoles` | `destructive` | Set User's Roles |
| `user.updateUserSetSSOApps` | `descope.api.user.updateUserSetSSOApps` | `destructive` | Set Applications to User |
| `user.updateUserStatus` | `descope.api.user.updateUserStatus` | `destructive` | Update User Status |
| `user.userCustomAttributes` | `descope.api.user.userCustomAttributes` | `read` | Get Available Custom Attributes |
| `user.usersAuthHistoryV2` | `descope.api.user.usersAuthHistoryV2` | `destructive` | Users Authentication History V2 |
| `users.loadUsers` | `descope.api.users.loadUsers` | `read` | Load Users |
| `wellknown.getWellKnownSettings` | `descope.api.wellknown.getWellKnownSettings` | `read` | Get well-known settings |
| `wellknown.setWellKnownSettings` | `descope.api.wellknown.setWellKnownSettings` | `write` | Update well-known settings |
| `widget.deleteWidget` | `descope.api.widget.deleteWidget` | `destructive` | Delete widget |
| `widget.getWidget` | `descope.api.widget.getWidget` | `read` | Get widget |
| `widget.listWidgets` | `descope.api.widget.listWidgets` | `read` | List all widgets |
| `widget.setWidget` | `descope.api.widget.setWidget` | `write` | Set widget |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/descope

## License

Apache-2.0
