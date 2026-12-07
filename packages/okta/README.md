# @corsair-dev/okta

Manage Okta users, groups, applications, policies and other organization resources through the Okta Management API.

## Install

```bash
pnpm add @corsair-dev/okta
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agentPools.activate` | `okta.api.agentPools.activate` | `write` | Activate an agent pool update. |
| `agentPools.create` | `okta.api.agentPools.create` | `destructive` | Create an agent pool update. |
| `agentPools.deactivate` | `okta.api.agentPools.deactivate` | `destructive` | Deactivate an agent pool update. |
| `agentPools.delete` | `okta.api.agentPools.delete` | `destructive` | Delete an agent pool update. |
| `agentPools.getAgentPoolsUpdateInstance` | `okta.api.agentPools.getAgentPoolsUpdateInstance` | `read` | Retrieve an agent pool update by ID. |
| `agentPools.getAgentPoolsUpdateSettings` | `okta.api.agentPools.getAgentPoolsUpdateSettings` | `read` | Retrieve an agent pool update's settings. |
| `agentPools.listAgentPools` | `okta.api.agentPools.listAgentPools` | `read` | List all agent pools. |
| `agentPools.listAgentPoolsUpdates` | `okta.api.agentPools.listAgentPoolsUpdates` | `read` | List all agent pool updates. |
| `agentPools.pause` | `okta.api.agentPools.pause` | `write` | Pause an agent pool update. |
| `agentPools.resume` | `okta.api.agentPools.resume` | `write` | Resume an agent pool update. |
| `agentPools.retry` | `okta.api.agentPools.retry` | `write` | Retry an agent pool update. |
| `agentPools.stop` | `okta.api.agentPools.stop` | `write` | Stop an agent pool update. |
| `agentPools.updateAgentPoolsUpdate` | `okta.api.agentPools.updateAgentPoolsUpdate` | `destructive` | Update an agent pool update by ID. |
| `agentPools.updateAgentPoolsUpdateSettings` | `okta.api.agentPools.updateAgentPoolsUpdateSettings` | `write` | Update an agent pool update settings. |
| `apiServiceIntegrations.activate` | `okta.api.apiServiceIntegrations.activate` | `destructive` | Activate an API service integration instance secret. |
| `apiServiceIntegrations.createApiServiceIntegrationInstance` | `okta.api.apiServiceIntegrations.createApiServiceIntegrationInstance` | `write` | Create an API service integration instance. |
| `apiServiceIntegrations.createApiServiceIntegrationInstanceSecret` | `okta.api.apiServiceIntegrations.createApiServiceIntegrationInstanceSecret` | `destructive` | Create an API service integration instance secret. |
| `apiServiceIntegrations.deactivate` | `okta.api.apiServiceIntegrations.deactivate` | `destructive` | Deactivate an API service integration instance secret. |
| `apiServiceIntegrations.deleteApiServiceIntegrationInstance` | `okta.api.apiServiceIntegrations.deleteApiServiceIntegrationInstance` | `destructive` | Delete an API service integration instance. |
| `apiServiceIntegrations.deleteApiServiceIntegrationInstanceSecret` | `okta.api.apiServiceIntegrations.deleteApiServiceIntegrationInstanceSecret` | `destructive` | Delete an API service integration instance secret. |
| `apiServiceIntegrations.get` | `okta.api.apiServiceIntegrations.get` | `read` | Retrieve an API service integration instance. |
| `apiServiceIntegrations.listApiServiceIntegrationInstances` | `okta.api.apiServiceIntegrations.listApiServiceIntegrationInstances` | `read` | List all API service integration instances. |
| `apiServiceIntegrations.listApiServiceIntegrationInstanceSecrets` | `okta.api.apiServiceIntegrations.listApiServiceIntegrationInstanceSecrets` | `read` | List all API service integration instance secrets. |
| `apiTokens.get` | `okta.api.apiTokens.get` | `read` | Retrieve an API token's metadata. |
| `apiTokens.list` | `okta.api.apiTokens.list` | `read` | List all API token metadata. |
| `apiTokens.revokeApiToken` | `okta.api.apiTokens.revokeApiToken` | `destructive` | Revoke an API token (DELETE /api/v1/api-tokens/{apiTokenId}). |
| `apiTokens.revokeCurrentApiToken` | `okta.api.apiTokens.revokeCurrentApiToken` | `destructive` | Revoke the current API token. |
| `apiTokens.upsert` | `okta.api.apiTokens.upsert` | `destructive` | Upsert an API token network condition. |
| `applicationConnections.activate` | `okta.api.applicationConnections.activate` | `write` | Activate the default provisioning connection. |
| `applicationConnections.deactivate` | `okta.api.applicationConnections.deactivate` | `destructive` | Deactivate the default provisioning connection. |
| `applicationConnections.getDefaultProvisioningConnectionForApplication` | `okta.api.applicationConnections.getDefaultProvisioningConnectionForApplication` | `read` | Retrieve the default provisioning connection. |
| `applicationConnections.getUserProvisioningConnectionJWKS` | `okta.api.applicationConnections.getUserProvisioningConnectionJWKS` | `read` | Retrieve a JSON Web Key Set (JWKS) for the default provisioning connection. |
| `applicationConnections.update` | `okta.api.applicationConnections.update` | `write` | Update the default provisioning connection. |
| `applicationConnections.verify` | `okta.api.applicationConnections.verify` | `write` | Verify the provisioning connection. |
| `applicationFeatures.get` | `okta.api.applicationFeatures.get` | `read` | Retrieve a feature (GET /api/v1/apps/{appId}/features/{featureName}). |
| `applicationFeatures.list` | `okta.api.applicationFeatures.list` | `read` | List all features (GET /api/v1/apps/{appId}/features). |
| `applicationFeatures.update` | `okta.api.applicationFeatures.update` | `write` | Update a feature (PUT /api/v1/apps/{appId}/features/{featureName}). |
| `applicationGrants.get` | `okta.api.applicationGrants.get` | `read` | Retrieve an app grant. |
| `applicationGrants.grant` | `okta.api.applicationGrants.grant` | `write` | Grant consent to scope. |
| `applicationGrants.list` | `okta.api.applicationGrants.list` | `read` | List all app grants (GET /api/v1/apps/{appId}/grants). |
| `applicationGrants.revoke` | `okta.api.applicationGrants.revoke` | `destructive` | Revoke an app grant (DELETE /api/v1/apps/{appId}/grants/{grantId}). |
| `applicationGroups.assign` | `okta.api.applicationGroups.assign` | `write` | Assign an application group. |
| `applicationGroups.get` | `okta.api.applicationGroups.get` | `read` | Retrieve an application group. |
| `applicationGroups.list` | `okta.api.applicationGroups.list` | `read` | List all application groups. |
| `applicationGroups.unassign` | `okta.api.applicationGroups.unassign` | `destructive` | Unassign an application group. |
| `applicationGroups.update` | `okta.api.applicationGroups.update` | `write` | Update an application group. |
| `applicationInterclientTrustMappings.create` | `okta.api.applicationInterclientTrustMappings.create` | `destructive` | Create an allowed app mapping for a target app. |
| `applicationInterclientTrustMappings.delete` | `okta.api.applicationInterclientTrustMappings.delete` | `destructive` | Delete an interclient trust mapping. |
| `applicationInterclientTrustMappings.listInterclientAllowedApplications` | `okta.api.applicationInterclientTrustMappings.listInterclientAllowedApplications` | `read` | List all allowed apps for a target app. |
| `applicationInterclientTrustMappings.listInterclientTargetApplications` | `okta.api.applicationInterclientTrustMappings.listInterclientTargetApplications` | `read` | List all target apps for an allowed app. |
| `applicationLogos.upload` | `okta.api.applicationLogos.upload` | `write` | Upload an application logo. |
| `applicationPolicies.assign` | `okta.api.applicationPolicies.assign` | `destructive` | Assign an app sign-in policy. |
| `applications.activate` | `okta.api.applications.activate` | `write` | Activate an application. |
| `applications.create` | `okta.api.applications.create` | `write` | Create an application. |
| `applications.deactivate` | `okta.api.applications.deactivate` | `destructive` | Deactivate an application. |
| `applications.delete` | `okta.api.applications.delete` | `destructive` | Delete an application. |
| `applications.get` | `okta.api.applications.get` | `read` | Retrieve an application. |
| `applications.list` | `okta.api.applications.list` | `read` | List all applications. |
| `applications.replace` | `okta.api.applications.replace` | `write` | Replace an application. |
| `applicationSSO.preview` | `okta.api.applicationSSO.preview` | `read` | Preview the application SAML metadata. |
| `applicationSSOCredentialKey.clone` | `okta.api.applicationSSOCredentialKey.clone` | `destructive` | Clone a key credential. |
| `applicationSSOCredentialKey.generateApplicationKey` | `okta.api.applicationSSOCredentialKey.generateApplicationKey` | `destructive` | Generate a key credential. |
| `applicationSSOCredentialKey.generateCsrForApplication` | `okta.api.applicationSSOCredentialKey.generateCsrForApplication` | `write` | Generate a certificate signing request. |
| `applicationSSOCredentialKey.getApplicationKey` | `okta.api.applicationSSOCredentialKey.getApplicationKey` | `read` | Retrieve a key credential. |
| `applicationSSOCredentialKey.getCsrForApplication` | `okta.api.applicationSSOCredentialKey.getCsrForApplication` | `read` | Retrieve a certificate signing request. |
| `applicationSSOCredentialKey.listApplicationKeys` | `okta.api.applicationSSOCredentialKey.listApplicationKeys` | `read` | List all key credentials. |
| `applicationSSOCredentialKey.listCsrsForApplication` | `okta.api.applicationSSOCredentialKey.listCsrsForApplication` | `read` | List all certificate signing requests. |
| `applicationSSOCredentialKey.publish` | `okta.api.applicationSSOCredentialKey.publish` | `destructive` | Publish a certificate signing request. |
| `applicationSSOCredentialKey.revoke` | `okta.api.applicationSSOCredentialKey.revoke` | `destructive` | Revoke a certificate signing request. |
| `applicationSSOFederatedClaims.create` | `okta.api.applicationSSOFederatedClaims.create` | `write` | Create a federated claim. |
| `applicationSSOFederatedClaims.delete` | `okta.api.applicationSSOFederatedClaims.delete` | `destructive` | Delete a federated claim. |
| `applicationSSOFederatedClaims.get` | `okta.api.applicationSSOFederatedClaims.get` | `read` | Retrieve a federated claim. |
| `applicationSSOFederatedClaims.list` | `okta.api.applicationSSOFederatedClaims.list` | `read` | List all configured federated claims. |
| `applicationSSOFederatedClaims.replace` | `okta.api.applicationSSOFederatedClaims.replace` | `write` | Replace a federated claim. |
| `applicationSSOPublicKeys.activateOAuth2ClientJsonWebKey` | `okta.api.applicationSSOPublicKeys.activateOAuth2ClientJsonWebKey` | `write` | Activate an OAuth 2.0 client JSON Web Key. |
| `applicationSSOPublicKeys.activateOAuth2ClientSecret` | `okta.api.applicationSSOPublicKeys.activateOAuth2ClientSecret` | `destructive` | Activate an OAuth 2.0 client secret. |
| `applicationSSOPublicKeys.add` | `okta.api.applicationSSOPublicKeys.add` | `write` | Add a JSON Web Key (POST /api/v1/apps/{appId}/credentials/jwks). |
| `applicationSSOPublicKeys.create` | `okta.api.applicationSSOPublicKeys.create` | `destructive` | Create an OAuth 2.0 client secret. |
| `applicationSSOPublicKeys.deactivateOAuth2ClientJsonWebKey` | `okta.api.applicationSSOPublicKeys.deactivateOAuth2ClientJsonWebKey` | `destructive` | Deactivate an OAuth 2.0 client JSON Web Key. |
| `applicationSSOPublicKeys.deactivateOAuth2ClientSecret` | `okta.api.applicationSSOPublicKeys.deactivateOAuth2ClientSecret` | `destructive` | Deactivate an OAuth 2.0 client secret. |
| `applicationSSOPublicKeys.delete` | `okta.api.applicationSSOPublicKeys.delete` | `destructive` | Delete an OAuth 2.0 client secret. |
| `applicationSSOPublicKeys.deletejwk` | `okta.api.applicationSSOPublicKeys.deletejwk` | `destructive` | Delete an OAuth 2.0 client JSON Web Key. |
| `applicationSSOPublicKeys.getJwk` | `okta.api.applicationSSOPublicKeys.getJwk` | `read` | Retrieve an OAuth 2.0 client JSON Web Key. |
| `applicationSSOPublicKeys.getOAuth2ClientSecret` | `okta.api.applicationSSOPublicKeys.getOAuth2ClientSecret` | `read` | Retrieve an OAuth 2.0 client secret. |
| `applicationSSOPublicKeys.listJwk` | `okta.api.applicationSSOPublicKeys.listJwk` | `read` | List all the OAuth 2.0 client JSON Web Keys. |
| `applicationSSOPublicKeys.listOAuth2ClientSecrets` | `okta.api.applicationSSOPublicKeys.listOAuth2ClientSecrets` | `read` | List all OAuth 2.0 client secrets. |
| `applicationTokens.deleteAll` | `okta.api.applicationTokens.deleteAll` | `destructive` | Revoke all application tokens. |
| `applicationTokens.get` | `okta.api.applicationTokens.get` | `read` | Retrieve an application token. |
| `applicationTokens.list` | `okta.api.applicationTokens.list` | `read` | List all application refresh tokens. |
| `applicationTokens.revoke` | `okta.api.applicationTokens.revoke` | `destructive` | Revoke an application token. |
| `applicationUsers.assign` | `okta.api.applicationUsers.assign` | `write` | Assign an application user. |
| `applicationUsers.get` | `okta.api.applicationUsers.get` | `read` | Retrieve an application user. |
| `applicationUsers.list` | `okta.api.applicationUsers.list` | `read` | List all application users. |
| `applicationUsers.unassign` | `okta.api.applicationUsers.unassign` | `destructive` | Unassign an application user. |
| `applicationUsers.update` | `okta.api.applicationUsers.update` | `write` | Update an application user. |
| `associatedDomainCustomizations.getAllWellKnownURIs` | `okta.api.associatedDomainCustomizations.getAllWellKnownURIs` | `read` | Retrieve all the well-known URIs. |
| `associatedDomainCustomizations.getAppleAppSiteAssociationWellKnownURI` | `okta.api.associatedDomainCustomizations.getAppleAppSiteAssociationWellKnownURI` | `read` | Retrieve the customized apple-app-site-association URI content. |
| `associatedDomainCustomizations.getAssetLinksWellKnownURI` | `okta.api.associatedDomainCustomizations.getAssetLinksWellKnownURI` | `read` | Retrieve the customized assetlinks.json URI content. |
| `associatedDomainCustomizations.getBrandWellKnownURI` | `okta.api.associatedDomainCustomizations.getBrandWellKnownURI` | `read` | Retrieve the customized content of the specified well-known URI. |
| `associatedDomainCustomizations.getRootBrandWellKnownURI` | `okta.api.associatedDomainCustomizations.getRootBrandWellKnownURI` | `read` | Retrieve the well-known URI of a specific brand. |
| `associatedDomainCustomizations.getWebAuthnWellKnownURI` | `okta.api.associatedDomainCustomizations.getWebAuthnWellKnownURI` | `read` | Retrieve the customized webauthn URI content. |
| `associatedDomainCustomizations.replace` | `okta.api.associatedDomainCustomizations.replace` | `write` | Replace the customized well-known URI of the specific path. |
| `attackProtection.getAuthenticatorSettings` | `okta.api.attackProtection.getAuthenticatorSettings` | `read` | Retrieve the authenticator settings. |
| `attackProtection.getUserLockoutSettings` | `okta.api.attackProtection.getUserLockoutSettings` | `read` | Retrieve the user lockout settings. |
| `attackProtection.replaceAuthenticatorSettings` | `okta.api.attackProtection.replaceAuthenticatorSettings` | `write` | Replace the authenticator settings. |
| `attackProtection.replaceUserLockoutSettings` | `okta.api.attackProtection.replaceUserLockoutSettings` | `write` | Replace the user lockout settings. |
| `authenticator.activateAuthenticator` | `okta.api.authenticator.activateAuthenticator` | `write` | Activate an authenticator. |
| `authenticator.activateAuthenticatorMethod` | `okta.api.authenticator.activateAuthenticatorMethod` | `write` | Activate an authenticator method. |
| `authenticator.createAuthenticator` | `okta.api.authenticator.createAuthenticator` | `write` | Create an authenticator. |
| `authenticator.createCustomAAGUID` | `okta.api.authenticator.createCustomAAGUID` | `write` | Create a custom AAGUID. |
| `authenticator.deactivateAuthenticator` | `okta.api.authenticator.deactivateAuthenticator` | `destructive` | Deactivate an authenticator. |
| `authenticator.deactivateAuthenticatorMethod` | `okta.api.authenticator.deactivateAuthenticatorMethod` | `destructive` | Deactivate an authenticator method. |
| `authenticator.delete` | `okta.api.authenticator.delete` | `destructive` | Delete a custom AAGUID. |
| `authenticator.getAuthenticator` | `okta.api.authenticator.getAuthenticator` | `read` | Retrieve an authenticator. |
| `authenticator.getAuthenticatorMethod` | `okta.api.authenticator.getAuthenticatorMethod` | `read` | Retrieve an authenticator method. |
| `authenticator.getCustomAAGUID` | `okta.api.authenticator.getCustomAAGUID` | `read` | Retrieve a custom AAGUID. |
| `authenticator.getWellKnownAppAuthenticatorConfiguration` | `okta.api.authenticator.getWellKnownAppAuthenticatorConfiguration` | `read` | Retrieve the well-known app authenticator configuration. |
| `authenticator.listAllCustomAAGUIDs` | `okta.api.authenticator.listAllCustomAAGUIDs` | `read` | List all custom AAGUIDs. |
| `authenticator.listAuthenticatorMethods` | `okta.api.authenticator.listAuthenticatorMethods` | `read` | List all methods of an authenticator. |
| `authenticator.listAuthenticators` | `okta.api.authenticator.listAuthenticators` | `read` | List all authenticators. |
| `authenticator.replaceAuthenticator` | `okta.api.authenticator.replaceAuthenticator` | `write` | Replace an authenticator. |
| `authenticator.replaceAuthenticatorMethod` | `okta.api.authenticator.replaceAuthenticatorMethod` | `write` | Replace an authenticator method. |
| `authenticator.replaceCustomAAGUID` | `okta.api.authenticator.replaceCustomAAGUID` | `write` | Replace a custom AAGUID. |
| `authenticator.update` | `okta.api.authenticator.update` | `write` | Update a custom AAGUID. |
| `authenticator.verify` | `okta.api.authenticator.verify` | `write` | Verify a Relying Party ID domain. |
| `authorizationServer.activate` | `okta.api.authorizationServer.activate` | `write` | Activate an authorization server. |
| `authorizationServer.create` | `okta.api.authorizationServer.create` | `write` | Create an authorization server. |
| `authorizationServer.deactivate` | `okta.api.authorizationServer.deactivate` | `destructive` | Deactivate an authorization server. |
| `authorizationServer.delete` | `okta.api.authorizationServer.delete` | `destructive` | Delete an authorization server. |
| `authorizationServer.get` | `okta.api.authorizationServer.get` | `read` | Retrieve an authorization server. |
| `authorizationServer.list` | `okta.api.authorizationServer.list` | `read` | List all authorization servers. |
| `authorizationServer.replace` | `okta.api.authorizationServer.replace` | `write` | Replace an authorization server. |
| `authorizationServerAssoc.create` | `okta.api.authorizationServerAssoc.create` | `write` | Create an associated authorization server. |
| `authorizationServerAssoc.delete` | `okta.api.authorizationServerAssoc.delete` | `destructive` | Delete an associated authorization server. |
| `authorizationServerAssoc.list` | `okta.api.authorizationServerAssoc.list` | `read` | List all associated authorization servers. |
| `authorizationServerClaims.create` | `okta.api.authorizationServerClaims.create` | `destructive` | Create a custom token claim. |
| `authorizationServerClaims.delete` | `okta.api.authorizationServerClaims.delete` | `destructive` | Delete a custom token claim. |
| `authorizationServerClaims.get` | `okta.api.authorizationServerClaims.get` | `read` | Retrieve a custom token claim. |
| `authorizationServerClaims.list` | `okta.api.authorizationServerClaims.list` | `read` | List all custom token claims. |
| `authorizationServerClaims.replace` | `okta.api.authorizationServerClaims.replace` | `destructive` | Replace a custom token claim. |
| `authorizationServerClients.deleteAll` | `okta.api.authorizationServerClients.deleteAll` | `destructive` | Revoke all refresh tokens for a client. |
| `authorizationServerClients.get` | `okta.api.authorizationServerClients.get` | `read` | Retrieve a refresh token for a client. |
| `authorizationServerClients.listOAuth2ClientsForAuthorizationServer` | `okta.api.authorizationServerClients.listOAuth2ClientsForAuthorizationServer` | `read` | List all client resources for an authorization server. |
| `authorizationServerClients.listRefreshTokensForAuthorizationServerAndClient` | `okta.api.authorizationServerClients.listRefreshTokensForAuthorizationServerAndClient` | `read` | List all refresh tokens for a client. |
| `authorizationServerClients.revoke` | `okta.api.authorizationServerClients.revoke` | `destructive` | Revoke a refresh token for a client. |
| `authorizationServerKeys.get` | `okta.api.authorizationServerKeys.get` | `read` | Retrieve an authorization server key. |
| `authorizationServerKeys.list` | `okta.api.authorizationServerKeys.list` | `read` | List all credential keys. |
| `authorizationServerKeys.rotate` | `okta.api.authorizationServerKeys.rotate` | `destructive` | Rotate all credential keys. |
| `authorizationServerPolicies.activate` | `okta.api.authorizationServerPolicies.activate` | `destructive` | Activate a policy (POST /api/v1/authorizationServers/{authServerId}/policies/{policyId}/lifecycle/activate). |
| `authorizationServerPolicies.create` | `okta.api.authorizationServerPolicies.create` | `destructive` | Create a policy (POST /api/v1/authorizationServers/{authServerId}/policies). |
| `authorizationServerPolicies.deactivate` | `okta.api.authorizationServerPolicies.deactivate` | `destructive` | Deactivate a policy (POST /api/v1/authorizationServers/{authServerId}/policies/{policyId}/lifecycle/deactivate). |
| `authorizationServerPolicies.delete` | `okta.api.authorizationServerPolicies.delete` | `destructive` | Delete a policy (DELETE /api/v1/authorizationServers/{authServerId}/policies/{policyId}). |
| `authorizationServerPolicies.get` | `okta.api.authorizationServerPolicies.get` | `read` | Retrieve a policy (GET /api/v1/authorizationServers/{authServerId}/policies/{policyId}). |
| `authorizationServerPolicies.list` | `okta.api.authorizationServerPolicies.list` | `read` | List all policies (GET /api/v1/authorizationServers/{authServerId}/policies). |
| `authorizationServerPolicies.replace` | `okta.api.authorizationServerPolicies.replace` | `destructive` | Replace a policy (PUT /api/v1/authorizationServers/{authServerId}/policies/{policyId}). |
| `authorizationServerRules.activate` | `okta.api.authorizationServerRules.activate` | `destructive` | Activate a policy rule. |
| `authorizationServerRules.create` | `okta.api.authorizationServerRules.create` | `destructive` | Create a policy rule. |
| `authorizationServerRules.deactivate` | `okta.api.authorizationServerRules.deactivate` | `destructive` | Deactivate a policy rule. |
| `authorizationServerRules.delete` | `okta.api.authorizationServerRules.delete` | `destructive` | Delete a policy rule. |
| `authorizationServerRules.get` | `okta.api.authorizationServerRules.get` | `read` | Retrieve a policy rule. |
| `authorizationServerRules.list` | `okta.api.authorizationServerRules.list` | `read` | List all policy rules. |
| `authorizationServerRules.replace` | `okta.api.authorizationServerRules.replace` | `destructive` | Replace a policy rule. |
| `authorizationServerScopes.create` | `okta.api.authorizationServerScopes.create` | `destructive` | Create a custom token scope. |
| `authorizationServerScopes.delete` | `okta.api.authorizationServerScopes.delete` | `destructive` | Delete a custom token scope. |
| `authorizationServerScopes.get` | `okta.api.authorizationServerScopes.get` | `read` | Retrieve a custom token scope. |
| `authorizationServerScopes.list` | `okta.api.authorizationServerScopes.list` | `read` | List all custom token scopes. |
| `authorizationServerScopes.replace` | `okta.api.authorizationServerScopes.replace` | `destructive` | Replace a custom token scope. |
| `behavior.activate` | `okta.api.behavior.activate` | `write` | Activate a behavior detection rule. |
| `behavior.create` | `okta.api.behavior.create` | `write` | Create a behavior detection rule. |
| `behavior.deactivate` | `okta.api.behavior.deactivate` | `destructive` | Deactivate a behavior detection rule. |
| `behavior.delete` | `okta.api.behavior.delete` | `destructive` | Delete a behavior detection rule. |
| `behavior.get` | `okta.api.behavior.get` | `read` | Retrieve a behavior detection rule. |
| `behavior.list` | `okta.api.behavior.list` | `read` | List all behavior detection rules. |
| `behavior.replace` | `okta.api.behavior.replace` | `write` | Replace a behavior detection rule. |
| `botProtection.get` | `okta.api.botProtection.get` | `read` | Retrieve the bot protection configuration. |
| `botProtection.update` | `okta.api.botProtection.update` | `write` | Update the bot protection configuration. |
| `brands.create` | `okta.api.brands.create` | `write` | Create a brand (POST /api/v1/brands). |
| `brands.delete` | `okta.api.brands.delete` | `destructive` | Delete a brand (DELETE /api/v1/brands/{brandId}). |
| `brands.get` | `okta.api.brands.get` | `read` | Retrieve a brand (GET /api/v1/brands/{brandId}). |
| `brands.listBrandDomains` | `okta.api.brands.listBrandDomains` | `read` | List all domains associated with a brand. |
| `brands.listBrands` | `okta.api.brands.listBrands` | `read` | List all brands (GET /api/v1/brands). |
| `brands.replace` | `okta.api.brands.replace` | `destructive` | Replace a brand (PUT /api/v1/brands/{brandId}). |
| `captcha.create` | `okta.api.captcha.create` | `write` | Create a CAPTCHA instance. |
| `captcha.deleteCaptchaInstance` | `okta.api.captcha.deleteCaptchaInstance` | `destructive` | Delete a CAPTCHA instance. |
| `captcha.deleteOrgCaptchaSettings` | `okta.api.captcha.deleteOrgCaptchaSettings` | `destructive` | Delete the org-wide CAPTCHA settings. |
| `captcha.getCaptchaInstance` | `okta.api.captcha.getCaptchaInstance` | `read` | Retrieve a CAPTCHA instance. |
| `captcha.getOrgCaptchaSettings` | `okta.api.captcha.getOrgCaptchaSettings` | `read` | Retrieve the org-wide CAPTCHA settings. |
| `captcha.list` | `okta.api.captcha.list` | `read` | List all CAPTCHA instances. |
| `captcha.replace` | `okta.api.captcha.replace` | `write` | Replace a CAPTCHA instance. |
| `captcha.replaces` | `okta.api.captcha.replaces` | `write` | Replace the org-wide CAPTCHA settings. |
| `captcha.update` | `okta.api.captcha.update` | `write` | Update a CAPTCHA instance. |
| `customDomain.create` | `okta.api.customDomain.create` | `write` | Create a custom domain. |
| `customDomain.delete` | `okta.api.customDomain.delete` | `destructive` | Delete a custom domain. |
| `customDomain.get` | `okta.api.customDomain.get` | `read` | Retrieve a custom domain. |
| `customDomain.list` | `okta.api.customDomain.list` | `read` | List all custom domains. |
| `customDomain.replace` | `okta.api.customDomain.replace` | `write` | Replace a custom domain's brand. |
| `customDomain.upsert` | `okta.api.customDomain.upsert` | `write` | Upsert the custom domain's certificate. |
| `customDomain.verify` | `okta.api.customDomain.verify` | `write` | Verify a custom domain. |
| `customPages.deleteCustomizedErrorPage` | `okta.api.customPages.deleteCustomizedErrorPage` | `destructive` | Delete the customized error page. |
| `customPages.deleteCustomizedSignInPage` | `okta.api.customPages.deleteCustomizedSignInPage` | `destructive` | Delete the customized sign-in page. |
| `customPages.deletePreviewErrorPage` | `okta.api.customPages.deletePreviewErrorPage` | `destructive` | Delete the preview error page. |
| `customPages.deletePreviewSignInPage` | `okta.api.customPages.deletePreviewSignInPage` | `destructive` | Delete the preview sign-in page. |
| `customPages.getCustomizedErrorPage` | `okta.api.customPages.getCustomizedErrorPage` | `read` | Retrieve the customized error page. |
| `customPages.getCustomizedSignInPage` | `okta.api.customPages.getCustomizedSignInPage` | `read` | Retrieve the customized sign-in page. |
| `customPages.getDefaultErrorPage` | `okta.api.customPages.getDefaultErrorPage` | `read` | Retrieve the default error page. |
| `customPages.getDefaultSignInPage` | `okta.api.customPages.getDefaultSignInPage` | `read` | Retrieve the default sign-in page. |
| `customPages.getErrorPage` | `okta.api.customPages.getErrorPage` | `read` | Retrieve the error page sub-resources. |
| `customPages.getPreviewErrorPage` | `okta.api.customPages.getPreviewErrorPage` | `read` | Retrieve the preview error page preview. |
| `customPages.getPreviewSignInPage` | `okta.api.customPages.getPreviewSignInPage` | `read` | Retrieve the preview sign-in page preview. |
| `customPages.getSignInPage` | `okta.api.customPages.getSignInPage` | `read` | Retrieve the sign-in page sub-resources. |
| `customPages.getSignOutPageSettings` | `okta.api.customPages.getSignOutPageSettings` | `read` | Retrieve the sign-out page settings. |
| `customPages.list` | `okta.api.customPages.list` | `read` | List all Sign-In Widget versions. |
| `customPages.replaceCustomizedErrorPage` | `okta.api.customPages.replaceCustomizedErrorPage` | `write` | Replace the customized error page. |
| `customPages.replaceCustomizedSignInPage` | `okta.api.customPages.replaceCustomizedSignInPage` | `destructive` | Replace the customized sign-in page. |
| `customPages.replacePreviewErrorPage` | `okta.api.customPages.replacePreviewErrorPage` | `write` | Replace the preview error page. |
| `customPages.replacePreviewSignInPage` | `okta.api.customPages.replacePreviewSignInPage` | `destructive` | Replace the preview sign-in page. |
| `customPages.replaceSignOutPageSettings` | `okta.api.customPages.replaceSignOutPageSettings` | `write` | Replace the sign-out page settings. |
| `customTelephonyProvider.activate` | `okta.api.customTelephonyProvider.activate` | `destructive` | Activate a custom telephony provider. |
| `customTelephonyProvider.create` | `okta.api.customTelephonyProvider.create` | `destructive` | Create a custom telephony provider. |
| `customTelephonyProvider.deactivate` | `okta.api.customTelephonyProvider.deactivate` | `destructive` | Deactivate a custom telephony provider. |
| `customTelephonyProvider.delete` | `okta.api.customTelephonyProvider.delete` | `destructive` | Delete a custom telephony provider. |
| `customTelephonyProvider.get` | `okta.api.customTelephonyProvider.get` | `read` | Retrieve a custom telephony provider. |
| `customTelephonyProvider.list` | `okta.api.customTelephonyProvider.list` | `read` | List all custom telephony providers. |
| `customTelephonyProvider.send` | `okta.api.customTelephonyProvider.send` | `destructive` | Send a test message from a custom telephony provider. |
| `customTelephonyProvider.set` | `okta.api.customTelephonyProvider.set` | `destructive` | Set a custom telephony provider as a primary telephony provider. |
| `customTelephonyProvider.update` | `okta.api.customTelephonyProvider.update` | `destructive` | Update a custom telephony provider credential. |
| `customTemplates.create` | `okta.api.customTemplates.create` | `destructive` | Create an email customization. |
| `customTemplates.delete` | `okta.api.customTemplates.delete` | `destructive` | Delete an email customization. |
| `customTemplates.deleteAll` | `okta.api.customTemplates.deleteAll` | `destructive` | Delete all email customizations. |
| `customTemplates.getCustomizationPreview` | `okta.api.customTemplates.getCustomizationPreview` | `read` | Retrieve a preview of an email customization. |
| `customTemplates.getEmailCustomization` | `okta.api.customTemplates.getEmailCustomization` | `read` | Retrieve an email customization. |
| `customTemplates.getEmailDefaultContent` | `okta.api.customTemplates.getEmailDefaultContent` | `read` | Retrieve an email template default content. |
| `customTemplates.getEmailDefaultPreview` | `okta.api.customTemplates.getEmailDefaultPreview` | `read` | Retrieve a preview of the email template default content. |
| `customTemplates.getEmailSettings` | `okta.api.customTemplates.getEmailSettings` | `read` | Retrieve the email template settings. |
| `customTemplates.getEmailTemplate` | `okta.api.customTemplates.getEmailTemplate` | `read` | Retrieve an email template. |
| `customTemplates.listEmailCustomizations` | `okta.api.customTemplates.listEmailCustomizations` | `read` | List all email customizations. |
| `customTemplates.listEmailTemplates` | `okta.api.customTemplates.listEmailTemplates` | `read` | List all email templates. |
| `customTemplates.replaceEmailCustomization` | `okta.api.customTemplates.replaceEmailCustomization` | `destructive` | Replace an email customization. |
| `customTemplates.replaceEmailSettings` | `okta.api.customTemplates.replaceEmailSettings` | `destructive` | Replace the email template settings. |
| `customTemplates.send` | `okta.api.customTemplates.send` | `destructive` | Send a test email (POST /api/v1/brands/{brandId}/templates/email/{templateName}/test). |
| `device.activate` | `okta.api.device.activate` | `write` | Activate a device (POST /api/v1/devices/{deviceId}/lifecycle/activate). |
| `device.deactivate` | `okta.api.device.deactivate` | `destructive` | Deactivate a device (POST /api/v1/devices/{deviceId}/lifecycle/deactivate). |
| `device.delete` | `okta.api.device.delete` | `destructive` | Delete a device (DELETE /api/v1/devices/{deviceId}). |
| `device.getDevice` | `okta.api.device.getDevice` | `read` | Retrieve a device (GET /api/v1/devices/{deviceId}). |
| `device.getDeviceOSAccount` | `okta.api.device.getDeviceOSAccount` | `read` | Retrieve an OS account. |
| `device.listDeviceOSAccounts` | `okta.api.device.listDeviceOSAccounts` | `read` | List all OS accounts for a device. |
| `device.listDevices` | `okta.api.device.listDevices` | `read` | List all devices (GET /api/v1/devices). |
| `device.listDeviceUsers` | `okta.api.device.listDeviceUsers` | `read` | List all users for a device. |
| `device.suspend` | `okta.api.device.suspend` | `destructive` | Suspend a Device (POST /api/v1/devices/{deviceId}/lifecycle/suspend). |
| `device.unsuspend` | `okta.api.device.unsuspend` | `destructive` | Unsuspend a Device (POST /api/v1/devices/{deviceId}/lifecycle/unsuspend). |
| `deviceAssurance.create` | `okta.api.deviceAssurance.create` | `destructive` | Create a device assurance policy. |
| `deviceAssurance.delete` | `okta.api.deviceAssurance.delete` | `destructive` | Delete a device assurance policy. |
| `deviceAssurance.get` | `okta.api.deviceAssurance.get` | `read` | Retrieve a device assurance policy. |
| `deviceAssurance.list` | `okta.api.deviceAssurance.list` | `read` | List all device assurance policies. |
| `deviceAssurance.replace` | `okta.api.deviceAssurance.replace` | `destructive` | Replace a device assurance policy. |
| `deviceIntegrations.activate` | `okta.api.deviceIntegrations.activate` | `write` | Activate a device integration. |
| `deviceIntegrations.deactivate` | `okta.api.deviceIntegrations.deactivate` | `destructive` | Deactivate a device integration. |
| `deviceIntegrations.get` | `okta.api.deviceIntegrations.get` | `read` | Retrieve a device integration. |
| `deviceIntegrations.list` | `okta.api.deviceIntegrations.list` | `read` | List all device integrations. |
| `devicePostureCheck.create` | `okta.api.devicePostureCheck.create` | `write` | Create a device posture check. |
| `devicePostureCheck.delete` | `okta.api.devicePostureCheck.delete` | `destructive` | Delete a device posture check. |
| `devicePostureCheck.get` | `okta.api.devicePostureCheck.get` | `read` | Retrieve a device posture check. |
| `devicePostureCheck.listDefaultDevicePostureChecks` | `okta.api.devicePostureCheck.listDefaultDevicePostureChecks` | `read` | List all default device posture checks. |
| `devicePostureCheck.listDevicePostureChecks` | `okta.api.devicePostureCheck.listDevicePostureChecks` | `read` | List all device posture checks. |
| `devicePostureCheck.replace` | `okta.api.devicePostureCheck.replace` | `write` | Replace a device posture check. |
| `directoriesIntegration.get` | `okta.api.directoriesIntegration.get` | `read` | Retrieve the results of an AD group query. |
| `directoriesIntegration.submit` | `okta.api.directoriesIntegration.submit` | `write` | Submit a query for AD Group. |
| `directoriesIntegration.update` | `okta.api.directoriesIntegration.update` | `write` | Update an external directory group membership. |
| `disasterRecovery.getDRStatus` | `okta.api.disasterRecovery.getDRStatus` | `read` | Retrieve the disaster recovery status for all domains. |
| `disasterRecovery.getDRStatusForDomain` | `okta.api.disasterRecovery.getDRStatusForDomain` | `read` | Retrieve the disaster recovery status for a domain. |
| `disasterRecovery.startOrgFailback` | `okta.api.disasterRecovery.startOrgFailback` | `write` | Start the failback of your org. |
| `disasterRecovery.startOrgFailover` | `okta.api.disasterRecovery.startOrgFailover` | `write` | Start the failover of your org. |
| `emailCustomization.bulk` | `okta.api.emailCustomization.bulk` | `destructive` | Remove bounced emails. |
| `emailDomain.create` | `okta.api.emailDomain.create` | `destructive` | Create an email domain. |
| `emailDomain.delete` | `okta.api.emailDomain.delete` | `destructive` | Delete an email domain. |
| `emailDomain.get` | `okta.api.emailDomain.get` | `read` | Retrieve an email domain. |
| `emailDomain.list` | `okta.api.emailDomain.list` | `read` | List all email domains. |
| `emailDomain.replace` | `okta.api.emailDomain.replace` | `destructive` | Replace an email domain. |
| `emailDomain.verify` | `okta.api.emailDomain.verify` | `destructive` | Verify an email domain. |
| `emailServer.create` | `okta.api.emailServer.create` | `destructive` | Create a custom SMTP server. |
| `emailServer.delete` | `okta.api.emailServer.delete` | `destructive` | Delete an SMTP server configuration. |
| `emailServer.get` | `okta.api.emailServer.get` | `read` | Retrieve an SMTP server configuration. |
| `emailServer.list` | `okta.api.emailServer.list` | `read` | List all enrolled SMTP servers. |
| `emailServer.test` | `okta.api.emailServer.test` | `destructive` | Test an SMTP server configuration. |
| `emailServer.update` | `okta.api.emailServer.update` | `destructive` | Update an SMTP server configuration. |
| `eventHooks.activate` | `okta.api.eventHooks.activate` | `write` | Activate an event hook. |
| `eventHooks.create` | `okta.api.eventHooks.create` | `write` | Create an event hook. |
| `eventHooks.deactivate` | `okta.api.eventHooks.deactivate` | `destructive` | Deactivate an event hook. |
| `eventHooks.delete` | `okta.api.eventHooks.delete` | `destructive` | Delete an event hook. |
| `eventHooks.get` | `okta.api.eventHooks.get` | `read` | Retrieve an event hook. |
| `eventHooks.list` | `okta.api.eventHooks.list` | `read` | List all event hooks. |
| `eventHooks.replace` | `okta.api.eventHooks.replace` | `write` | Replace an event hook. |
| `eventHooks.verify` | `okta.api.eventHooks.verify` | `write` | Verify an event hook. |
| `feature.get` | `okta.api.feature.get` | `read` | Retrieve a feature (GET /api/v1/features/{featureId}). |
| `feature.listFeatureDependencies` | `okta.api.feature.listFeatureDependencies` | `read` | List all dependencies. |
| `feature.listFeatureDependents` | `okta.api.feature.listFeatureDependents` | `read` | List all dependents (GET /api/v1/features/{featureId}/dependents). |
| `feature.listFeatures` | `okta.api.feature.listFeatures` | `read` | List all features (GET /api/v1/features). |
| `feature.update` | `okta.api.feature.update` | `write` | Update a feature lifecycle. |
| `governanceBundle.create` | `okta.api.governanceBundle.create` | `write` | Create a governance bundle. |
| `governanceBundle.delete` | `okta.api.governanceBundle.delete` | `destructive` | Delete a governance bundle. |
| `governanceBundle.getGovernanceBundle` | `okta.api.governanceBundle.getGovernanceBundle` | `read` | Retrieve a governance bundle. |
| `governanceBundle.getOptInStatus` | `okta.api.governanceBundle.getOptInStatus` | `read` | Retrieve the Admin Console opt-in status. |
| `governanceBundle.listBundleEntitlements` | `okta.api.governanceBundle.listBundleEntitlements` | `read` | List all entitlements for a governance bundle. |
| `governanceBundle.listBundleEntitlementValues` | `okta.api.governanceBundle.listBundleEntitlementValues` | `read` | List all values for a governance bundle entitlement. |
| `governanceBundle.listGovernanceBundles` | `okta.api.governanceBundle.listGovernanceBundles` | `read` | List all governance bundles. |
| `governanceBundle.optIn` | `okta.api.governanceBundle.optIn` | `write` | Opt in the Admin Console to entitlement management. |
| `governanceBundle.optOut` | `okta.api.governanceBundle.optOut` | `write` | Opt out the Admin Console from entitlement management. |
| `governanceBundle.replace` | `okta.api.governanceBundle.replace` | `write` | Replace a governance bundle. |
| `groupOwner.assign` | `okta.api.groupOwner.assign` | `write` | Assign a group owner. |
| `groupOwner.delete` | `okta.api.groupOwner.delete` | `destructive` | Delete a group owner. |
| `groupOwner.list` | `okta.api.groupOwner.list` | `read` | List all group owners. |
| `groupPushMapping.create` | `okta.api.groupPushMapping.create` | `write` | Create a group push mapping. |
| `groupPushMapping.delete` | `okta.api.groupPushMapping.delete` | `destructive` | Delete a group push mapping. |
| `groupPushMapping.get` | `okta.api.groupPushMapping.get` | `read` | Retrieve a group push mapping. |
| `groupPushMapping.list` | `okta.api.groupPushMapping.list` | `read` | List all group push mappings. |
| `groupPushMapping.update` | `okta.api.groupPushMapping.update` | `write` | Update a group push mapping. |
| `groupRule.activate` | `okta.api.groupRule.activate` | `write` | Activate a group rule. |
| `groupRule.create` | `okta.api.groupRule.create` | `write` | Create a group rule (POST /api/v1/groups/rules). |
| `groupRule.deactivate` | `okta.api.groupRule.deactivate` | `destructive` | Deactivate a group rule. |
| `groupRule.delete` | `okta.api.groupRule.delete` | `destructive` | Delete a group rule (DELETE /api/v1/groups/rules/{groupRuleId}). |
| `groupRule.get` | `okta.api.groupRule.get` | `read` | Retrieve a group rule. |
| `groupRule.list` | `okta.api.groupRule.list` | `read` | List all group rules. |
| `groupRule.replace` | `okta.api.groupRule.replace` | `write` | Replace a group rule. |
| `groups.add` | `okta.api.groups.add` | `write` | Add a group (POST /api/v1/groups). |
| `groups.assign` | `okta.api.groups.assign` | `write` | Assign a user to a group. |
| `groups.delete` | `okta.api.groups.delete` | `destructive` | Delete a group (DELETE /api/v1/groups/{groupId}). |
| `groups.get` | `okta.api.groups.get` | `read` | Retrieve a group (GET /api/v1/groups/{groupId}). |
| `groups.list` | `okta.api.groups.list` | `read` | List all groups (GET /api/v1/groups). |
| `groups.listAssignedApplicationsForGroup` | `okta.api.groups.listAssignedApplicationsForGroup` | `read` | List all assigned apps. |
| `groups.listGroupUsers` | `okta.api.groups.listGroupUsers` | `read` | List all member users. |
| `groups.replace` | `okta.api.groups.replace` | `write` | Replace a group (PUT /api/v1/groups/{groupId}). |
| `groups.unassign` | `okta.api.groups.unassign` | `destructive` | Unassign a user from a group. |
| `hookKey.create` | `okta.api.hookKey.create` | `write` | Create a key (POST /api/v1/hook-keys). |
| `hookKey.delete` | `okta.api.hookKey.delete` | `destructive` | Delete a key (DELETE /api/v1/hook-keys/{id}). |
| `hookKey.getHookKey` | `okta.api.hookKey.getHookKey` | `read` | Retrieve a key by ID. |
| `hookKey.getPublicKey` | `okta.api.hookKey.getPublicKey` | `read` | Retrieve a public key. |
| `hookKey.list` | `okta.api.hookKey.list` | `read` | List all keys (GET /api/v1/hook-keys). |
| `hookKey.replace` | `okta.api.hookKey.replace` | `write` | Replace a key (PUT /api/v1/hook-keys/{id}). |
| `identityProvider.activate` | `okta.api.identityProvider.activate` | `write` | Activate an IdP (POST /api/v1/idps/{idpId}/lifecycle/activate). |
| `identityProvider.create` | `okta.api.identityProvider.create` | `destructive` | Create an IdP (POST /api/v1/idps). |
| `identityProvider.deactivate` | `okta.api.identityProvider.deactivate` | `destructive` | Deactivate an IdP (POST /api/v1/idps/{idpId}/lifecycle/deactivate). |
| `identityProvider.delete` | `okta.api.identityProvider.delete` | `destructive` | Delete an IdP (DELETE /api/v1/idps/{idpId}). |
| `identityProvider.get` | `okta.api.identityProvider.get` | `read` | Retrieve an IdP (GET /api/v1/idps/{idpId}). |
| `identityProvider.list` | `okta.api.identityProvider.list` | `read` | List all IdPs (GET /api/v1/idps). |
| `identityProvider.replace` | `okta.api.identityProvider.replace` | `destructive` | Replace an IdP (PUT /api/v1/idps/{idpId}). |
| `identityProviderKeys.create` | `okta.api.identityProviderKeys.create` | `destructive` | Create an IdP key credential. |
| `identityProviderKeys.delete` | `okta.api.identityProviderKeys.delete` | `destructive` | Delete an IdP key credential. |
| `identityProviderKeys.get` | `okta.api.identityProviderKeys.get` | `read` | Retrieve an IdP key credential. |
| `identityProviderKeys.list` | `okta.api.identityProviderKeys.list` | `read` | List all IdP key credentials. |
| `identityProviderKeys.replace` | `okta.api.identityProviderKeys.replace` | `destructive` | Replace an IdP key credential. |
| `identityProviderSigningKeys.clone` | `okta.api.identityProviderSigningKeys.clone` | `destructive` | Clone a signing key credential for IdP. |
| `identityProviderSigningKeys.generateCsrForIdentityProvider` | `okta.api.identityProviderSigningKeys.generateCsrForIdentityProvider` | `write` | Generate a certificate signing request. |
| `identityProviderSigningKeys.generateIdentityProviderSigningKey` | `okta.api.identityProviderSigningKeys.generateIdentityProviderSigningKey` | `destructive` | Generate a new signing key credential for IdP. |
| `identityProviderSigningKeys.getCsrForIdentityProvider` | `okta.api.identityProviderSigningKeys.getCsrForIdentityProvider` | `read` | Retrieve a certificate signing request. |
| `identityProviderSigningKeys.getIdentityProviderSigningKey` | `okta.api.identityProviderSigningKeys.getIdentityProviderSigningKey` | `read` | Retrieve a signing key credential for IdP. |
| `identityProviderSigningKeys.listActiveIdentityProviderSigningKey` | `okta.api.identityProviderSigningKeys.listActiveIdentityProviderSigningKey` | `read` | List the active signing key credential for IdP. |
| `identityProviderSigningKeys.listCsrsForIdentityProvider` | `okta.api.identityProviderSigningKeys.listCsrsForIdentityProvider` | `read` | List all certificate signing requests. |
| `identityProviderSigningKeys.listIdentityProviderSigningKeys` | `okta.api.identityProviderSigningKeys.listIdentityProviderSigningKeys` | `read` | List all signing key credentials for IdP. |
| `identityProviderSigningKeys.publish` | `okta.api.identityProviderSigningKeys.publish` | `destructive` | Publish a certificate signing request. |
| `identityProviderSigningKeys.revoke` | `okta.api.identityProviderSigningKeys.revoke` | `destructive` | Revoke a certificate signing request. |
| `identityProviderUsers.get` | `okta.api.identityProviderUsers.get` | `read` | Retrieve a user for IdP. |
| `identityProviderUsers.link` | `okta.api.identityProviderUsers.link` | `write` | Link a user to IdP (POST /api/v1/idps/{idpId}/users/{userId}). |
| `identityProviderUsers.listIdentityProviderApplicationUsers` | `okta.api.identityProviderUsers.listIdentityProviderApplicationUsers` | `read` | List all users for IdP. |
| `identityProviderUsers.listSocialAuthTokens` | `okta.api.identityProviderUsers.listSocialAuthTokens` | `read` | List all tokens from OIDC IdP. |
| `identityProviderUsers.listUserIdentityProviders` | `okta.api.identityProviderUsers.listUserIdentityProviders` | `read` | List all IdPs for user. |
| `identityProviderUsers.unlink` | `okta.api.identityProviderUsers.unlink` | `destructive` | Unlink a user from IdP. |
| `identitySource.createIdentitySourceGroups` | `okta.api.identitySource.createIdentitySourceGroups` | `write` | Create an identity source group. |
| `identitySource.createIdentitySourceGroupsMemberships` | `okta.api.identitySource.createIdentitySourceGroupsMemberships` | `write` | Create the memberships for the given identity source group. |
| `identitySource.createIdentitySourceSession` | `okta.api.identitySource.createIdentitySourceSession` | `destructive` | Create an identity source session. |
| `identitySource.createIdentitySourceUser` | `okta.api.identitySource.createIdentitySourceUser` | `write` | Create an identity source user. |
| `identitySource.deleteIdentitySourceGroup` | `okta.api.identitySource.deleteIdentitySourceGroup` | `destructive` | Delete an identity source group. |
| `identitySource.deleteIdentitySourceGroupMemberships` | `okta.api.identitySource.deleteIdentitySourceGroupMemberships` | `destructive` | Delete the memberships for the specified identity source group. |
| `identitySource.deleteIdentitySourceUser` | `okta.api.identitySource.deleteIdentitySourceUser` | `destructive` | Delete an identity source user. |
| `identitySource.getIdentitySourceGroup` | `okta.api.identitySource.getIdentitySourceGroup` | `read` | Retrieve an identity source group. |
| `identitySource.getIdentitySourceGroupMemberships` | `okta.api.identitySource.getIdentitySourceGroupMemberships` | `read` | Retrieve the memberships for the given identity source group. |
| `identitySource.getIdentitySourceSession` | `okta.api.identitySource.getIdentitySourceSession` | `read` | Retrieve an identity source session. |
| `identitySource.getIdentitySourceUser` | `okta.api.identitySource.getIdentitySourceUser` | `read` | Retrieve an identity source user. |
| `identitySource.replace` | `okta.api.identitySource.replace` | `write` | Replace an existing identity source user. |
| `identitySource.start` | `okta.api.identitySource.start` | `write` | Start the import from the identity source. |
| `identitySource.updateIdentitySourceGroups` | `okta.api.identitySource.updateIdentitySourceGroups` | `write` | Update an identity source group. |
| `identitySource.updateIdentitySourceUsers` | `okta.api.identitySource.updateIdentitySourceUsers` | `write` | Update an identity source user. |
| `identitySource.uploadIdentitySourceDataForDelete` | `okta.api.identitySource.uploadIdentitySourceDataForDelete` | `destructive` | Upload the data to be deleted in Okta. |
| `identitySource.uploadIdentitySourceDataForUpsert` | `okta.api.identitySource.uploadIdentitySourceDataForUpsert` | `write` | Upload the data to be upserted in Okta. |
| `identitySource.uploadIdentitySourceGroupMembershipsForDelete` | `okta.api.identitySource.uploadIdentitySourceGroupMembershipsForDelete` | `destructive` | Upload the group memberships to be deleted in Okta. |
| `identitySource.uploadIdentitySourceGroupMembershipsForUpsert` | `okta.api.identitySource.uploadIdentitySourceGroupMembershipsForUpsert` | `write` | Upload the group memberships to be upserted in Okta. |
| `identitySource.uploadIdentitySourceGroupsDataForDelete` | `okta.api.identitySource.uploadIdentitySourceGroupsDataForDelete` | `destructive` | Upload the group external IDs to be deleted in Okta. |
| `identitySource.uploadIdentitySourceGroupsForUpsert` | `okta.api.identitySource.uploadIdentitySourceGroupsForUpsert` | `write` | Upload the group profiles without memberships to be upserted in Okta. |
| `inlineHooks.activate` | `okta.api.inlineHooks.activate` | `write` | Activate an inline hook. |
| `inlineHooks.create` | `okta.api.inlineHooks.create` | `write` | Create an inline hook. |
| `inlineHooks.deactivate` | `okta.api.inlineHooks.deactivate` | `destructive` | Deactivate an inline hook. |
| `inlineHooks.delete` | `okta.api.inlineHooks.delete` | `destructive` | Delete an inline hook. |
| `inlineHooks.execute` | `okta.api.inlineHooks.execute` | `write` | Execute an inline hook. |
| `inlineHooks.get` | `okta.api.inlineHooks.get` | `read` | Retrieve an inline hook. |
| `inlineHooks.list` | `okta.api.inlineHooks.list` | `read` | List all inline hooks. |
| `inlineHooks.replace` | `okta.api.inlineHooks.replace` | `write` | Replace an inline hook. |
| `inlineHooks.update` | `okta.api.inlineHooks.update` | `write` | Update an inline hook. |
| `linkedObject.create` | `okta.api.linkedObject.create` | `write` | Create a linked object definition. |
| `linkedObject.delete` | `okta.api.linkedObject.delete` | `destructive` | Delete a linked object definition. |
| `linkedObject.get` | `okta.api.linkedObject.get` | `read` | Retrieve a linked object definition. |
| `linkedObject.list` | `okta.api.linkedObject.list` | `read` | List all linked object definitions. |
| `logStream.activate` | `okta.api.logStream.activate` | `write` | Activate a log stream. |
| `logStream.create` | `okta.api.logStream.create` | `write` | Create a log stream (POST /api/v1/logStreams). |
| `logStream.deactivate` | `okta.api.logStream.deactivate` | `destructive` | Deactivate a log stream. |
| `logStream.delete` | `okta.api.logStream.delete` | `destructive` | Delete a log stream (DELETE /api/v1/logStreams/{logStreamId}). |
| `logStream.get` | `okta.api.logStream.get` | `read` | Retrieve a log stream. |
| `logStream.list` | `okta.api.logStream.list` | `read` | List all log streams. |
| `logStream.replace` | `okta.api.logStream.replace` | `write` | Replace a log stream. |
| `networkZone.activate` | `okta.api.networkZone.activate` | `write` | Activate a network zone. |
| `networkZone.create` | `okta.api.networkZone.create` | `write` | Create a network zone. |
| `networkZone.deactivate` | `okta.api.networkZone.deactivate` | `destructive` | Deactivate a network zone. |
| `networkZone.delete` | `okta.api.networkZone.delete` | `destructive` | Delete a network zone. |
| `networkZone.get` | `okta.api.networkZone.get` | `read` | Retrieve a network zone. |
| `networkZone.list` | `okta.api.networkZone.list` | `read` | List all network zones. |
| `networkZone.replace` | `okta.api.networkZone.replace` | `write` | Replace a network zone. |
| `oAuth2ResourceServerCredentialsKeys.activate` | `okta.api.oAuth2ResourceServerCredentialsKeys.activate` | `write` | Activate a Custom Authorization Server Public JSON Web Key. |
| `oAuth2ResourceServerCredentialsKeys.add` | `okta.api.oAuth2ResourceServerCredentialsKeys.add` | `write` | Add a JSON Web Key (POST /api/v1/authorizationServers/{authServerId}/resourceservercredentials/keys). |
| `oAuth2ResourceServerCredentialsKeys.deactivate` | `okta.api.oAuth2ResourceServerCredentialsKeys.deactivate` | `destructive` | Deactivate a Custom Authorization Server Public JSON Web Key. |
| `oAuth2ResourceServerCredentialsKeys.delete` | `okta.api.oAuth2ResourceServerCredentialsKeys.delete` | `destructive` | Delete a Custom Authorization Server Public JSON Web Key. |
| `oAuth2ResourceServerCredentialsKeys.get` | `okta.api.oAuth2ResourceServerCredentialsKeys.get` | `read` | Retrieve a Custom Authorization Server Public JSON Web Key. |
| `oAuth2ResourceServerCredentialsKeys.list` | `okta.api.oAuth2ResourceServerCredentialsKeys.list` | `read` | List all Custom Authorization Server Public JSON Web Keys. |
| `oktaApplicationSettings.get` | `okta.api.oktaApplicationSettings.get` | `read` | Retrieve the Okta application settings. |
| `oktaApplicationSettings.replace` | `okta.api.oktaApplicationSettings.replace` | `write` | Replace the Okta application settings. |
| `oktaManagedUserAccount.create` | `okta.api.oktaManagedUserAccount.create` | `write` | Create an Okta managed user account. |
| `oktaManagedUserAccount.delete` | `okta.api.oktaManagedUserAccount.delete` | `destructive` | Delete an Okta managed user account. |
| `oktaManagedUserAccount.get` | `okta.api.oktaManagedUserAccount.get` | `read` | Retrieve an Okta managed user account. |
| `oktaManagedUserAccount.list` | `okta.api.oktaManagedUserAccount.list` | `read` | List all Okta managed user accounts. |
| `oktaManagedUserAccount.update` | `okta.api.oktaManagedUserAccount.update` | `write` | Update an Okta managed user account. |
| `orgCreator.create` | `okta.api.orgCreator.create` | `write` | Create an org (POST /api/v1/orgs). |
| `orgSettingAdmin.assign` | `okta.api.orgSettingAdmin.assign` | `destructive` | Assign the default public client app role setting. |
| `orgSettingAdmin.getAutoAssignAdminAppSetting` | `okta.api.orgSettingAdmin.getAutoAssignAdminAppSetting` | `read` | Retrieve the Okta Admin Console assignment setting. |
| `orgSettingAdmin.getClientPrivilegesSetting` | `okta.api.orgSettingAdmin.getClientPrivilegesSetting` | `read` | Retrieve the default public client app role setting. |
| `orgSettingAdmin.getThirdPartyAdminSetting` | `okta.api.orgSettingAdmin.getThirdPartyAdminSetting` | `read` | Retrieve the org third-party admin setting. |
| `orgSettingAdmin.updateAutoAssignAdminAppSetting` | `okta.api.orgSettingAdmin.updateAutoAssignAdminAppSetting` | `write` | Update the Okta Admin Console assignment setting. |
| `orgSettingAdmin.updateThirdPartyAdminSetting` | `okta.api.orgSettingAdmin.updateThirdPartyAdminSetting` | `write` | Update the org third-party admin setting. |
| `orgSettingCommunication.get` | `okta.api.orgSettingCommunication.get` | `read` | Retrieve the Okta communication settings. |
| `orgSettingCommunication.optInUsersToOktaCommunicationEmails` | `okta.api.orgSettingCommunication.optInUsersToOktaCommunicationEmails` | `write` | Opt in to Okta user communication emails. |
| `orgSettingCommunication.optOutUsersFromOktaCommunicationEmails` | `okta.api.orgSettingCommunication.optOutUsersFromOktaCommunicationEmails` | `write` | Opt out of Okta user communication emails. |
| `orgSettingContact.get` | `okta.api.orgSettingContact.get` | `read` | Retrieve the contact type user. |
| `orgSettingContact.list` | `okta.api.orgSettingContact.list` | `read` | List all org contact types. |
| `orgSettingContact.replace` | `okta.api.orgSettingContact.replace` | `write` | Replace the contact type user. |
| `orgSettingCustomization.get` | `okta.api.orgSettingCustomization.get` | `read` | Retrieve the org preferences. |
| `orgSettingCustomization.setOrgHideOktaUIFooter` | `okta.api.orgSettingCustomization.setOrgHideOktaUIFooter` | `write` | Set the hide dashboard footer preference. |
| `orgSettingCustomization.setOrgShowOktaUIFooter` | `okta.api.orgSettingCustomization.setOrgShowOktaUIFooter` | `write` | Set the show dashboard footer preference. |
| `orgSettingGeneral.get` | `okta.api.orgSettingGeneral.get` | `read` | Retrieve the Org general settings. |
| `orgSettingGeneral.replace` | `okta.api.orgSettingGeneral.replace` | `write` | Replace the Org general settings. |
| `orgSettingGeneral.update` | `okta.api.orgSettingGeneral.update` | `write` | Update the Org general settings. |
| `orgSettingMetadata.get` | `okta.api.orgSettingMetadata.get` | `read` | Retrieve the Org metadata. |
| `orgSettingSupport.getAerialConsent` | `okta.api.orgSettingSupport.getAerialConsent` | `read` | Retrieve Okta Aerial consent for your org. |
| `orgSettingSupport.getOrgOktaSupportSettings` | `okta.api.orgSettingSupport.getOrgOktaSupportSettings` | `read` | Retrieve the Okta Support settings. |
| `orgSettingSupport.grant` | `okta.api.orgSettingSupport.grant` | `write` | Grant Okta Aerial access to your org. |
| `orgSettingSupport.list` | `okta.api.orgSettingSupport.list` | `read` | List all Okta Support cases. |
| `orgSettingSupport.revoke` | `okta.api.orgSettingSupport.revoke` | `destructive` | Revoke Okta Aerial access to your org. |
| `orgSettingSupport.update` | `okta.api.orgSettingSupport.update` | `write` | Update an Okta Support case. |
| `policies.activatePolicy` | `okta.api.policies.activatePolicy` | `destructive` | Activate a policy (POST /api/v1/policies/{policyId}/lifecycle/activate). |
| `policies.activatePolicyRule` | `okta.api.policies.activatePolicyRule` | `destructive` | Activate a policy rule. |
| `policies.clone` | `okta.api.policies.clone` | `destructive` | Clone an existing policy. |
| `policies.createPolicy` | `okta.api.policies.createPolicy` | `destructive` | Create a policy (POST /api/v1/policies). |
| `policies.createPolicyRule` | `okta.api.policies.createPolicyRule` | `destructive` | Create a policy rule. |
| `policies.createPolicySimulation` | `okta.api.policies.createPolicySimulation` | `destructive` | Create a policy simulation. |
| `policies.deactivatePolicy` | `okta.api.policies.deactivatePolicy` | `destructive` | Deactivate a policy (POST /api/v1/policies/{policyId}/lifecycle/deactivate). |
| `policies.deactivatePolicyRule` | `okta.api.policies.deactivatePolicyRule` | `destructive` | Deactivate a policy rule. |
| `policies.deletePolicy` | `okta.api.policies.deletePolicy` | `destructive` | Delete a policy (DELETE /api/v1/policies/{policyId}). |
| `policies.deletePolicyResourceMapping` | `okta.api.policies.deletePolicyResourceMapping` | `destructive` | Delete a policy resource mapping. |
| `policies.deletePolicyRule` | `okta.api.policies.deletePolicyRule` | `destructive` | Delete a policy rule. |
| `policies.getPolicy` | `okta.api.policies.getPolicy` | `read` | Retrieve a policy (GET /api/v1/policies/{policyId}). |
| `policies.getPolicyMapping` | `okta.api.policies.getPolicyMapping` | `read` | Retrieve a policy resource mapping. |
| `policies.getPolicyRule` | `okta.api.policies.getPolicyRule` | `read` | Retrieve a policy rule. |
| `policies.listPolicies` | `okta.api.policies.listPolicies` | `read` | List all policies (GET /api/v1/policies). |
| `policies.listPolicyMappings` | `okta.api.policies.listPolicyMappings` | `read` | List all resources mapped to a policy. |
| `policies.listPolicyRules` | `okta.api.policies.listPolicyRules` | `read` | List all policy rules. |
| `policies.map` | `okta.api.policies.map` | `destructive` | Map a resource to a policy. |
| `policies.replacePolicy` | `okta.api.policies.replacePolicy` | `destructive` | Replace a policy (PUT /api/v1/policies/{policyId}). |
| `policies.replacePolicyRule` | `okta.api.policies.replacePolicyRule` | `destructive` | Replace a policy rule. |
| `principalRateLimit.create` | `okta.api.principalRateLimit.create` | `write` | Create a principal rate limit. |
| `principalRateLimit.get` | `okta.api.principalRateLimit.get` | `read` | Retrieve a principal rate limit. |
| `principalRateLimit.list` | `okta.api.principalRateLimit.list` | `read` | List all principal rate limits. |
| `principalRateLimit.replace` | `okta.api.principalRateLimit.replace` | `write` | Replace a principal rate limit. |
| `profileMapping.get` | `okta.api.profileMapping.get` | `read` | Retrieve a profile mapping. |
| `profileMapping.list` | `okta.api.profileMapping.list` | `read` | List all profile mappings. |
| `profileMapping.update` | `okta.api.profileMapping.update` | `write` | Update a profile mapping. |
| `pushProvider.create` | `okta.api.pushProvider.create` | `write` | Create a push provider. |
| `pushProvider.delete` | `okta.api.pushProvider.delete` | `destructive` | Delete a push provider. |
| `pushProvider.get` | `okta.api.pushProvider.get` | `read` | Retrieve a push provider. |
| `pushProvider.list` | `okta.api.pushProvider.list` | `read` | List all push providers. |
| `pushProvider.replace` | `okta.api.pushProvider.replace` | `write` | Replace a push provider. |
| `rateLimitSettings.getRateLimitSettingsAdminNotifications` | `okta.api.rateLimitSettings.getRateLimitSettingsAdminNotifications` | `read` | Retrieve the rate limit admin notification settings. |
| `rateLimitSettings.getRateLimitSettingsPerClient` | `okta.api.rateLimitSettings.getRateLimitSettingsPerClient` | `read` | Retrieve the per-client rate limit settings. |
| `rateLimitSettings.getRateLimitSettingsWarningThreshold` | `okta.api.rateLimitSettings.getRateLimitSettingsWarningThreshold` | `read` | Retrieve the rate limit warning threshold percentage. |
| `rateLimitSettings.replaceRateLimitSettingsAdminNotifications` | `okta.api.rateLimitSettings.replaceRateLimitSettingsAdminNotifications` | `write` | Replace the rate limit admin notification settings. |
| `rateLimitSettings.replaceRateLimitSettingsPerClient` | `okta.api.rateLimitSettings.replaceRateLimitSettingsPerClient` | `write` | Replace the per-client rate limit settings. |
| `rateLimitSettings.replaceRateLimitSettingsWarningThreshold` | `okta.api.rateLimitSettings.replaceRateLimitSettingsWarningThreshold` | `write` | Replace the rate limit warning threshold percentage. |
| `realm.create` | `okta.api.realm.create` | `write` | Create a realm (POST /api/v1/realms). |
| `realm.delete` | `okta.api.realm.delete` | `destructive` | Delete a realm (DELETE /api/v1/realms/{realmId}). |
| `realm.get` | `okta.api.realm.get` | `read` | Retrieve a realm (GET /api/v1/realms/{realmId}). |
| `realm.list` | `okta.api.realm.list` | `read` | List all realms (GET /api/v1/realms). |
| `realm.replace` | `okta.api.realm.replace` | `write` | Replace the realm profile. |
| `realmAssignment.activate` | `okta.api.realmAssignment.activate` | `write` | Activate a realm assignment. |
| `realmAssignment.create` | `okta.api.realmAssignment.create` | `write` | Create a realm assignment. |
| `realmAssignment.deactivate` | `okta.api.realmAssignment.deactivate` | `destructive` | Deactivate a realm assignment. |
| `realmAssignment.delete` | `okta.api.realmAssignment.delete` | `destructive` | Delete a realm assignment. |
| `realmAssignment.execute` | `okta.api.realmAssignment.execute` | `write` | Execute a realm assignment. |
| `realmAssignment.get` | `okta.api.realmAssignment.get` | `read` | Retrieve a realm assignment. |
| `realmAssignment.listRealmAssignmentOperations` | `okta.api.realmAssignment.listRealmAssignmentOperations` | `read` | List all realm assignment operations. |
| `realmAssignment.listRealmAssignments` | `okta.api.realmAssignment.listRealmAssignments` | `read` | List all realm assignments. |
| `realmAssignment.replace` | `okta.api.realmAssignment.replace` | `write` | Replace a realm assignment. |
| `roleAssignmentAUser.assign` | `okta.api.roleAssignmentAUser.assign` | `destructive` | Assign a user role (POST /api/v1/users/{userId}/roles). |
| `roleAssignmentAUser.getRoleAssignmentGovernanceGrant` | `okta.api.roleAssignmentAUser.getRoleAssignmentGovernanceGrant` | `read` | Retrieve a user role governance source. |
| `roleAssignmentAUser.getRoleAssignmentGovernanceGrantResources` | `okta.api.roleAssignmentAUser.getRoleAssignmentGovernanceGrantResources` | `read` | Retrieve the user role governance source resources. |
| `roleAssignmentAUser.getUserAssignedRole` | `okta.api.roleAssignmentAUser.getUserAssignedRole` | `read` | Retrieve a user role assignment. |
| `roleAssignmentAUser.getUserAssignedRoleGovernance` | `okta.api.roleAssignmentAUser.getUserAssignedRoleGovernance` | `read` | Retrieve all user role governance sources. |
| `roleAssignmentAUser.listAssignedRolesForUser` | `okta.api.roleAssignmentAUser.listAssignedRolesForUser` | `read` | List all user role assignments. |
| `roleAssignmentAUser.listUsersWithRoleAssignments` | `okta.api.roleAssignmentAUser.listUsersWithRoleAssignments` | `read` | List all users with role assignments. |
| `roleAssignmentAUser.unassign` | `okta.api.roleAssignmentAUser.unassign` | `destructive` | Unassign a user role. |
| `roleAssignmentBGroup.assign` | `okta.api.roleAssignmentBGroup.assign` | `destructive` | Assign a role to a group. |
| `roleAssignmentBGroup.get` | `okta.api.roleAssignmentBGroup.get` | `read` | Retrieve a group role assignment. |
| `roleAssignmentBGroup.list` | `okta.api.roleAssignmentBGroup.list` | `read` | List all group role assignments. |
| `roleAssignmentBGroup.unassign` | `okta.api.roleAssignmentBGroup.unassign` | `destructive` | Unassign a group role. |
| `roleAssignmentClient.assign` | `okta.api.roleAssignmentClient.assign` | `destructive` | Assign a client role. |
| `roleAssignmentClient.delete` | `okta.api.roleAssignmentClient.delete` | `destructive` | Unassign a client role. |
| `roleAssignmentClient.get` | `okta.api.roleAssignmentClient.get` | `read` | Retrieve a client role. |
| `roleAssignmentClient.list` | `okta.api.roleAssignmentClient.list` | `read` | List all client role assignments. |
| `roleBTargetAdmin.assignAllAppsAsTargetToRoleForUser` | `okta.api.roleBTargetAdmin.assignAllAppsAsTargetToRoleForUser` | `destructive` | Assign all apps as target to admin role. |
| `roleBTargetAdmin.assignAppInstanceTargetToAppAdminRoleForUser` | `okta.api.roleBTargetAdmin.assignAppInstanceTargetToAppAdminRoleForUser` | `destructive` | Assign an admin role app instance target. |
| `roleBTargetAdmin.assignAppTargetToAdminRoleForUser` | `okta.api.roleBTargetAdmin.assignAppTargetToAdminRoleForUser` | `destructive` | Assign an admin role app target. |
| `roleBTargetAdmin.assignGroupTargetToUserRole` | `okta.api.roleBTargetAdmin.assignGroupTargetToUserRole` | `destructive` | Assign an admin role group target. |
| `roleBTargetAdmin.get` | `okta.api.roleBTargetAdmin.get` | `read` | Retrieve a role target by assignment type. |
| `roleBTargetAdmin.listApplicationTargetsForApplicationAdministratorRoleForUser` | `okta.api.roleBTargetAdmin.listApplicationTargetsForApplicationAdministratorRoleForUser` | `read` | List all admin role app targets. |
| `roleBTargetAdmin.listGroupTargetsForRole` | `okta.api.roleBTargetAdmin.listGroupTargetsForRole` | `read` | List all admin role group targets. |
| `roleBTargetAdmin.unassignAppInstanceTargetFromAdminRoleForUser` | `okta.api.roleBTargetAdmin.unassignAppInstanceTargetFromAdminRoleForUser` | `destructive` | Unassign an admin role app instance target. |
| `roleBTargetAdmin.unassignAppTargetFromAppAdminRoleForUser` | `okta.api.roleBTargetAdmin.unassignAppTargetFromAppAdminRoleForUser` | `destructive` | Unassign an admin role app target. |
| `roleBTargetAdmin.unassignGroupTargetFromUserAdminRole` | `okta.api.roleBTargetAdmin.unassignGroupTargetFromUserAdminRole` | `destructive` | Unassign an admin role group target. |
| `roleBTargetBGroup.assignAppInstanceTargetToAppAdminRoleForGroup` | `okta.api.roleBTargetBGroup.assignAppInstanceTargetToAppAdminRoleForGroup` | `destructive` | Assign a group role app instance target. |
| `roleBTargetBGroup.assignAppTargetToAdminRoleForGroup` | `okta.api.roleBTargetBGroup.assignAppTargetToAdminRoleForGroup` | `destructive` | Assign a group role app target. |
| `roleBTargetBGroup.assignGroupTargetToGroupAdminRole` | `okta.api.roleBTargetBGroup.assignGroupTargetToGroupAdminRole` | `destructive` | Assign a group role group target. |
| `roleBTargetBGroup.listApplicationTargetsForApplicationAdministratorRoleForGroup` | `okta.api.roleBTargetBGroup.listApplicationTargetsForApplicationAdministratorRoleForGroup` | `read` | List all group role app targets. |
| `roleBTargetBGroup.listGroupTargetsForGroupRole` | `okta.api.roleBTargetBGroup.listGroupTargetsForGroupRole` | `read` | List all group role group targets. |
| `roleBTargetBGroup.unassignAppInstanceTargetToAppAdminRoleForGroup` | `okta.api.roleBTargetBGroup.unassignAppInstanceTargetToAppAdminRoleForGroup` | `destructive` | Unassign a group role app instance target. |
| `roleBTargetBGroup.unassignAppTargetToAdminRoleForGroup` | `okta.api.roleBTargetBGroup.unassignAppTargetToAdminRoleForGroup` | `destructive` | Unassign a group role app target. |
| `roleBTargetBGroup.unassignGroupTargetFromGroupAdminRole` | `okta.api.roleBTargetBGroup.unassignGroupTargetFromGroupAdminRole` | `destructive` | Unassign a group role group target. |
| `roleBTargetClient.assignAppTargetInstanceRoleForClient` | `okta.api.roleBTargetClient.assignAppTargetInstanceRoleForClient` | `destructive` | Assign a client role app instance target. |
| `roleBTargetClient.assignAppTargetRoleToClient` | `okta.api.roleBTargetClient.assignAppTargetRoleToClient` | `destructive` | Assign a client role app target. |
| `roleBTargetClient.assignGroupTargetRoleForClient` | `okta.api.roleBTargetClient.assignGroupTargetRoleForClient` | `destructive` | Assign a client role group target. |
| `roleBTargetClient.listAppTargetRoleToClient` | `okta.api.roleBTargetClient.listAppTargetRoleToClient` | `read` | List all client role app targets. |
| `roleBTargetClient.listGroupTargetRoleForClient` | `okta.api.roleBTargetClient.listGroupTargetRoleForClient` | `read` | List all client role group targets. |
| `roleBTargetClient.removeAppTargetInstanceRoleForClient` | `okta.api.roleBTargetClient.removeAppTargetInstanceRoleForClient` | `destructive` | Unassign a client role app instance target. |
| `roleBTargetClient.removeAppTargetRoleFromClient` | `okta.api.roleBTargetClient.removeAppTargetRoleFromClient` | `destructive` | Unassign a client role app target. |
| `roleBTargetClient.removeGroupTargetRoleFromClient` | `okta.api.roleBTargetClient.removeGroupTargetRoleFromClient` | `destructive` | Unassign a client role group target. |
| `roleCResourceSet.create` | `okta.api.roleCResourceSet.create` | `write` | Create a resource set. |
| `roleCResourceSet.delete` | `okta.api.roleCResourceSet.delete` | `destructive` | Delete a resource set. |
| `roleCResourceSet.get` | `okta.api.roleCResourceSet.get` | `read` | Retrieve a resource set. |
| `roleCResourceSet.list` | `okta.api.roleCResourceSet.list` | `read` | List all resource sets. |
| `roleCResourceSet.replace` | `okta.api.roleCResourceSet.replace` | `write` | Replace a resource set. |
| `roleCResourceSetResource.addResourceSetResource` | `okta.api.roleCResourceSetResource.addResourceSetResource` | `write` | Add a resource set resource with conditions. |
| `roleCResourceSetResource.addResourceSetResources` | `okta.api.roleCResourceSetResource.addResourceSetResources` | `write` | Add more resources to a resource set. |
| `roleCResourceSetResource.delete` | `okta.api.roleCResourceSetResource.delete` | `destructive` | Delete a resource set resource. |
| `roleCResourceSetResource.get` | `okta.api.roleCResourceSetResource.get` | `read` | Retrieve a resource set resource. |
| `roleCResourceSetResource.list` | `okta.api.roleCResourceSetResource.list` | `read` | List all resource set resources. |
| `roleCResourceSetResource.replace` | `okta.api.roleCResourceSetResource.replace` | `write` | Replace the resource set resource conditions. |
| `roleDResourceSetBinding.create` | `okta.api.roleDResourceSetBinding.create` | `destructive` | Create a role resource set binding. |
| `roleDResourceSetBinding.delete` | `okta.api.roleDResourceSetBinding.delete` | `destructive` | Delete a role resource set binding. |
| `roleDResourceSetBinding.get` | `okta.api.roleDResourceSetBinding.get` | `read` | Retrieve a role resource set binding. |
| `roleDResourceSetBinding.list` | `okta.api.roleDResourceSetBinding.list` | `read` | List all role resource set bindings. |
| `roleDResourceSetBindingMember.add` | `okta.api.roleDResourceSetBindingMember.add` | `destructive` | Add more role resource set binding members. |
| `roleDResourceSetBindingMember.get` | `okta.api.roleDResourceSetBindingMember.get` | `read` | Retrieve a role resource set binding member. |
| `roleDResourceSetBindingMember.list` | `okta.api.roleDResourceSetBindingMember.list` | `read` | List all role resource set binding members. |
| `roleDResourceSetBindingMember.unassign` | `okta.api.roleDResourceSetBindingMember.unassign` | `destructive` | Unassign a role resource set binding member. |
| `roleECustom.create` | `okta.api.roleECustom.create` | `destructive` | Create a custom role. |
| `roleECustom.delete` | `okta.api.roleECustom.delete` | `destructive` | Delete a custom role. |
| `roleECustom.get` | `okta.api.roleECustom.get` | `read` | Retrieve a role (GET /api/v1/iam/roles/{roleIdOrLabel}). |
| `roleECustom.list` | `okta.api.roleECustom.list` | `read` | List all custom roles. |
| `roleECustom.replace` | `okta.api.roleECustom.replace` | `destructive` | Replace a custom role. |
| `roleECustomPermission.create` | `okta.api.roleECustomPermission.create` | `destructive` | Create a custom role permission. |
| `roleECustomPermission.delete` | `okta.api.roleECustomPermission.delete` | `destructive` | Delete a custom role permission. |
| `roleECustomPermission.get` | `okta.api.roleECustomPermission.get` | `read` | Retrieve a custom role permission. |
| `roleECustomPermission.list` | `okta.api.roleECustomPermission.list` | `read` | List all custom role permissions. |
| `roleECustomPermission.replace` | `okta.api.roleECustomPermission.replace` | `destructive` | Replace a custom role permission. |
| `schema.getApplicationUserSchema` | `okta.api.schema.getApplicationUserSchema` | `read` | Retrieve the default app user schema for an app. |
| `schema.getGroupSchema` | `okta.api.schema.getGroupSchema` | `read` | Retrieve the default group schema. |
| `schema.getLogStreamSchema` | `okta.api.schema.getLogStreamSchema` | `read` | Retrieve the log stream schema for the schema type. |
| `schema.getUserSchema` | `okta.api.schema.getUserSchema` | `read` | Retrieve a user schema. |
| `schema.list` | `okta.api.schema.list` | `read` | List the log stream schemas. |
| `schema.updateApplicationUserProfile` | `okta.api.schema.updateApplicationUserProfile` | `write` | Update the app user profile schema for an app. |
| `schema.updateGroupSchema` | `okta.api.schema.updateGroupSchema` | `write` | Update the group profile schema. |
| `schema.updateUserProfile` | `okta.api.schema.updateUserProfile` | `write` | Update a user schema. |
| `serviceAccount.create` | `okta.api.serviceAccount.create` | `write` | Create an app service account. |
| `serviceAccount.delete` | `okta.api.serviceAccount.delete` | `destructive` | Delete an app service account. |
| `serviceAccount.get` | `okta.api.serviceAccount.get` | `read` | Retrieve an app service account. |
| `serviceAccount.list` | `okta.api.serviceAccount.list` | `read` | List all app service accounts. |
| `serviceAccount.update` | `okta.api.serviceAccount.update` | `write` | Update an existing app service account. |
| `session.get` | `okta.api.session.get` | `read` | Retrieve a session (GET /api/v1/sessions/{sessionId}). |
| `session.refresh` | `okta.api.session.refresh` | `destructive` | Refresh a session (POST /api/v1/sessions/{sessionId}/lifecycle/refresh). |
| `session.revoke` | `okta.api.session.revoke` | `destructive` | Revoke a session (DELETE /api/v1/sessions/{sessionId}). |
| `sSFReceiver.activate` | `okta.api.sSFReceiver.activate` | `write` | Activate a security events provider. |
| `sSFReceiver.create` | `okta.api.sSFReceiver.create` | `write` | Create a security events provider. |
| `sSFReceiver.deactivate` | `okta.api.sSFReceiver.deactivate` | `destructive` | Deactivate a security events provider. |
| `sSFReceiver.delete` | `okta.api.sSFReceiver.delete` | `destructive` | Delete a security events provider. |
| `sSFReceiver.get` | `okta.api.sSFReceiver.get` | `read` | Retrieve the security events provider. |
| `sSFReceiver.list` | `okta.api.sSFReceiver.list` | `read` | List all security events providers. |
| `sSFReceiver.replace` | `okta.api.sSFReceiver.replace` | `write` | Replace a security events provider. |
| `sSFSecurityEventToken.publish` | `okta.api.sSFSecurityEventToken.publish` | `destructive` | Publish a security event token. |
| `sSFTransmitter.create` | `okta.api.sSFTransmitter.create` | `write` | Create an SSF stream. |
| `sSFTransmitter.delete` | `okta.api.sSFTransmitter.delete` | `destructive` | Delete an SSF stream. |
| `sSFTransmitter.getSsfStreams` | `okta.api.sSFTransmitter.getSsfStreams` | `read` | Retrieve the SSF stream configuration(s). |
| `sSFTransmitter.getSsfStreamStatus` | `okta.api.sSFTransmitter.getSsfStreamStatus` | `read` | Retrieve the SSF stream status. |
| `sSFTransmitter.getWellknownSsfMetadata` | `okta.api.sSFTransmitter.getWellknownSsfMetadata` | `read` | Retrieve the SSF transmitter metadata. |
| `sSFTransmitter.replace` | `okta.api.sSFTransmitter.replace` | `write` | Replace an SSF stream. |
| `sSFTransmitter.update` | `okta.api.sSFTransmitter.update` | `write` | Update an SSF stream. |
| `sSFTransmitter.verify` | `okta.api.sSFTransmitter.verify` | `write` | Verify an SSF stream. |
| `subscription.getSubscriptionsNotificationTypeRole` | `okta.api.subscription.getSubscriptionsNotificationTypeRole` | `read` | Retrieve a subscription for a role. |
| `subscription.getSubscriptionsNotificationTypeUser` | `okta.api.subscription.getSubscriptionsNotificationTypeUser` | `read` | Retrieve a subscription for a user. |
| `subscription.listSubscriptionsRole` | `okta.api.subscription.listSubscriptionsRole` | `read` | List all subscriptions for a role. |
| `subscription.listSubscriptionsUser` | `okta.api.subscription.listSubscriptionsUser` | `read` | List all subscriptions for a user. |
| `subscription.subscribeByNotificationTypeRole` | `okta.api.subscription.subscribeByNotificationTypeRole` | `destructive` | Subscribe a role to a specific notification type. |
| `subscription.subscribeByNotificationTypeUser` | `okta.api.subscription.subscribeByNotificationTypeUser` | `write` | Subscribe a user to a specific notification type. |
| `subscription.unsubscribeByNotificationTypeRole` | `okta.api.subscription.unsubscribeByNotificationTypeRole` | `destructive` | Unsubscribe a role from a specific notification type. |
| `subscription.unsubscribeByNotificationTypeUser` | `okta.api.subscription.unsubscribeByNotificationTypeUser` | `write` | Unsubscribe a user from a specific notification type. |
| `systemLog.list` | `okta.api.systemLog.list` | `read` | List all System Log events. |
| `template.create` | `okta.api.template.create` | `write` | Create an SMS template. |
| `template.delete` | `okta.api.template.delete` | `destructive` | Delete an SMS template. |
| `template.get` | `okta.api.template.get` | `read` | Retrieve an SMS template. |
| `template.list` | `okta.api.template.list` | `read` | List all SMS templates. |
| `template.replace` | `okta.api.template.replace` | `write` | Replace an SMS template. |
| `template.update` | `okta.api.template.update` | `write` | Update an SMS template. |
| `themes.deleteBrandThemeBackgroundImage` | `okta.api.themes.deleteBrandThemeBackgroundImage` | `destructive` | Delete the background image. |
| `themes.deleteBrandThemeFavicon` | `okta.api.themes.deleteBrandThemeFavicon` | `destructive` | Delete the favicon (DELETE /api/v1/brands/{brandId}/themes/{themeId}/favicon). |
| `themes.deleteBrandThemeLogo` | `okta.api.themes.deleteBrandThemeLogo` | `destructive` | Delete the logo (DELETE /api/v1/brands/{brandId}/themes/{themeId}/logo). |
| `themes.get` | `okta.api.themes.get` | `read` | Retrieve a theme (GET /api/v1/brands/{brandId}/themes/{themeId}). |
| `themes.list` | `okta.api.themes.list` | `read` | List all themes (GET /api/v1/brands/{brandId}/themes). |
| `themes.replace` | `okta.api.themes.replace` | `destructive` | Replace a theme (PUT /api/v1/brands/{brandId}/themes/{themeId}). |
| `themes.uploadBrandThemeBackgroundImage` | `okta.api.themes.uploadBrandThemeBackgroundImage` | `write` | Upload the background image. |
| `themes.uploadBrandThemeFavicon` | `okta.api.themes.uploadBrandThemeFavicon` | `write` | Upload the favicon (POST /api/v1/brands/{brandId}/themes/{themeId}/favicon). |
| `themes.uploadBrandThemeLogo` | `okta.api.themes.uploadBrandThemeLogo` | `write` | Upload the logo (POST /api/v1/brands/{brandId}/themes/{themeId}/logo). |
| `threatInsight.get` | `okta.api.threatInsight.get` | `read` | Retrieve the ThreatInsight configuration. |
| `threatInsight.update` | `okta.api.threatInsight.update` | `write` | Update the ThreatInsight configuration. |
| `trustedOrigin.activate` | `okta.api.trustedOrigin.activate` | `destructive` | Activate a trusted origin. |
| `trustedOrigin.create` | `okta.api.trustedOrigin.create` | `destructive` | Create a trusted origin. |
| `trustedOrigin.deactivate` | `okta.api.trustedOrigin.deactivate` | `destructive` | Deactivate a trusted origin. |
| `trustedOrigin.delete` | `okta.api.trustedOrigin.delete` | `destructive` | Delete a trusted origin. |
| `trustedOrigin.get` | `okta.api.trustedOrigin.get` | `read` | Retrieve a trusted origin. |
| `trustedOrigin.list` | `okta.api.trustedOrigin.list` | `read` | List all trusted origins. |
| `trustedOrigin.replace` | `okta.api.trustedOrigin.replace` | `destructive` | Replace a trusted origin. |
| `uISchema.create` | `okta.api.uISchema.create` | `write` | Create a UI schema (POST /api/v1/meta/uischemas). |
| `uISchema.delete` | `okta.api.uISchema.delete` | `destructive` | Delete a UI schema (DELETE /api/v1/meta/uischemas/{id}). |
| `uISchema.get` | `okta.api.uISchema.get` | `read` | Retrieve a UI schema. |
| `uISchema.list` | `okta.api.uISchema.list` | `read` | List all UI schemas (GET /api/v1/meta/uischemas). |
| `uISchema.replace` | `okta.api.uISchema.replace` | `write` | Replace a UI schema (PUT /api/v1/meta/uischemas/{id}). |
| `userAuthenticatorEnrollments.createAuthenticatorEnrollment` | `okta.api.userAuthenticatorEnrollments.createAuthenticatorEnrollment` | `write` | Create an auto-activated Phone authenticator enrollment. |
| `userAuthenticatorEnrollments.createTacAuthenticatorEnrollment` | `okta.api.userAuthenticatorEnrollments.createTacAuthenticatorEnrollment` | `write` | Create an auto-activated TAC authenticator enrollment. |
| `userAuthenticatorEnrollments.delete` | `okta.api.userAuthenticatorEnrollments.delete` | `destructive` | Delete an authenticator enrollment. |
| `userAuthenticatorEnrollments.get` | `okta.api.userAuthenticatorEnrollments.get` | `read` | Retrieve an authenticator enrollment. |
| `userAuthenticatorEnrollments.list` | `okta.api.userAuthenticatorEnrollments.list` | `read` | List all authenticator enrollments. |
| `userClassification.get` | `okta.api.userClassification.get` | `read` | Retrieve a user's classification. |
| `userClassification.replace` | `okta.api.userClassification.replace` | `write` | Replace the user's classification. |
| `userCred.changePassword` | `okta.api.userCred.changePassword` | `destructive` | Update password (POST /api/v1/users/{userId}/credentials/change_password). |
| `userCred.changeRecoveryQuestion` | `okta.api.userCred.changeRecoveryQuestion` | `write` | Update recovery question. |
| `userCred.expirePassword` | `okta.api.userCred.expirePassword` | `destructive` | Expire the password (POST /api/v1/users/{id}/lifecycle/expire_password). |
| `userCred.expirePasswordWithTempPassword` | `okta.api.userCred.expirePasswordWithTempPassword` | `destructive` | Expire the password with a temporary password. |
| `userCred.forgotPassword` | `okta.api.userCred.forgotPassword` | `destructive` | Start forgot password flow. |
| `userCred.forgotPasswordSetNewPassword` | `okta.api.userCred.forgotPasswordSetNewPassword` | `destructive` | Reset password with recovery question. |
| `userCred.reset` | `okta.api.userCred.reset` | `destructive` | Reset a password (POST /api/v1/users/{id}/lifecycle/reset_password). |
| `userFactor.activate` | `okta.api.userFactor.activate` | `destructive` | Activate a factor (POST /api/v1/users/{userId}/factors/{factorId}/lifecycle/activate). |
| `userFactor.enroll` | `okta.api.userFactor.enroll` | `destructive` | Enroll a factor (POST /api/v1/users/{userId}/factors). |
| `userFactor.getFactor` | `okta.api.userFactor.getFactor` | `read` | Retrieve a factor (GET /api/v1/users/{userId}/factors/{factorId}). |
| `userFactor.getFactorTransactionStatus` | `okta.api.userFactor.getFactorTransactionStatus` | `read` | Retrieve a factor transaction status. |
| `userFactor.getYubikeyOtpTokenById` | `okta.api.userFactor.getYubikeyOtpTokenById` | `read` | Retrieve a YubiKey OTP token. |
| `userFactor.listFactors` | `okta.api.userFactor.listFactors` | `read` | List all enrolled factors. |
| `userFactor.listSupportedFactors` | `okta.api.userFactor.listSupportedFactors` | `read` | List all supported factors. |
| `userFactor.listSupportedSecurityQuestions` | `okta.api.userFactor.listSupportedSecurityQuestions` | `read` | List all supported security questions. |
| `userFactor.listYubikeyOtpTokens` | `okta.api.userFactor.listYubikeyOtpTokens` | `read` | List all YubiKey OTP tokens. |
| `userFactor.resend` | `okta.api.userFactor.resend` | `destructive` | Resend a factor enrollment. |
| `userFactor.unenroll` | `okta.api.userFactor.unenroll` | `destructive` | Unenroll a factor (DELETE /api/v1/users/{userId}/factors/{factorId}). |
| `userFactor.upload` | `okta.api.userFactor.upload` | `destructive` | Upload a YubiKey OTP seed. |
| `userFactor.verify` | `okta.api.userFactor.verify` | `destructive` | Verify a factor (POST /api/v1/users/{userId}/factors/{factorId}/verify). |
| `userGrant.deleteAllGrantsForUserAndClient` | `okta.api.userGrant.deleteAllGrantsForUserAndClient` | `destructive` | Revoke all grants for a client. |
| `userGrant.deleteAllUserGrants` | `okta.api.userGrant.deleteAllUserGrants` | `destructive` | Revoke all user grants. |
| `userGrant.get` | `okta.api.userGrant.get` | `read` | Retrieve a user grant. |
| `userGrant.listGrantsForUserAndClient` | `okta.api.userGrant.listGrantsForUserAndClient` | `read` | List all grants for a client. |
| `userGrant.listUserGrants` | `okta.api.userGrant.listUserGrants` | `read` | List all user grants. |
| `userGrant.revoke` | `okta.api.userGrant.revoke` | `destructive` | Revoke a user grant (DELETE /api/v1/users/{userId}/grants/{grantId}). |
| `userLifecycle.activate` | `okta.api.userLifecycle.activate` | `write` | Activate a user (POST /api/v1/users/{id}/lifecycle/activate). |
| `userLifecycle.deactivate` | `okta.api.userLifecycle.deactivate` | `destructive` | Deactivate a user (POST /api/v1/users/{id}/lifecycle/deactivate). |
| `userLifecycle.reactivate` | `okta.api.userLifecycle.reactivate` | `destructive` | Reactivate a user (POST /api/v1/users/{id}/lifecycle/reactivate). |
| `userLifecycle.reset` | `okta.api.userLifecycle.reset` | `destructive` | Reset the factors (POST /api/v1/users/{id}/lifecycle/reset_factors). |
| `userLifecycle.suspend` | `okta.api.userLifecycle.suspend` | `destructive` | Suspend a user (POST /api/v1/users/{id}/lifecycle/suspend). |
| `userLifecycle.unlock` | `okta.api.userLifecycle.unlock` | `destructive` | Unlock a user (POST /api/v1/users/{id}/lifecycle/unlock). |
| `userLifecycle.unsuspend` | `okta.api.userLifecycle.unsuspend` | `destructive` | Unsuspend a user (POST /api/v1/users/{id}/lifecycle/unsuspend). |
| `userLinkedObject.assign` | `okta.api.userLinkedObject.assign` | `write` | Assign a linked object value for primary. |
| `userLinkedObject.delete` | `okta.api.userLinkedObject.delete` | `destructive` | Delete a linked object value. |
| `userLinkedObject.list` | `okta.api.userLinkedObject.list` | `read` | List the primary or all of the associated linked object values. |
| `userOAuth.deleteAll` | `okta.api.userOAuth.deleteAll` | `destructive` | Revoke all refresh tokens for a client. |
| `userOAuth.get` | `okta.api.userOAuth.get` | `read` | Retrieve a refresh token for a client. |
| `userOAuth.list` | `okta.api.userOAuth.list` | `read` | List all refresh tokens for a client. |
| `userOAuth.revoke` | `okta.api.userOAuth.revoke` | `destructive` | Revoke a token for a client. |
| `userResources.listAppLinks` | `okta.api.userResources.listAppLinks` | `read` | List all assigned app links. |
| `userResources.listUserClients` | `okta.api.userResources.listUserClients` | `read` | List all clients (GET /api/v1/users/{userId}/clients). |
| `userResources.listUserDevices` | `okta.api.userResources.listUserDevices` | `read` | List all devices for an enrolled user. |
| `userResources.listUserGroups` | `okta.api.userResources.listUserGroups` | `read` | List all groups (GET /api/v1/users/{id}/groups). |
| `userRisk.get` | `okta.api.userRisk.get` | `read` | Retrieve the user's risk. |
| `userRisk.upsert` | `okta.api.userRisk.upsert` | `write` | Upsert the user's risk. |
| `users.create` | `okta.api.users.create` | `destructive` | Create a user (POST /api/v1/users). |
| `users.delete` | `okta.api.users.delete` | `destructive` | Delete a user (DELETE /api/v1/users/{id}). |
| `users.get` | `okta.api.users.get` | `read` | Retrieve a user (GET /api/v1/users/{id}). |
| `users.list` | `okta.api.users.list` | `read` | List all users (GET /api/v1/users). |
| `users.listUserBlocks` | `okta.api.users.listUserBlocks` | `read` | List all user blocks. |
| `users.replace` | `okta.api.users.replace` | `write` | Replace a user (PUT /api/v1/users/{id}). |
| `users.update` | `okta.api.users.update` | `write` | Update a user (POST /api/v1/users/{id}). |
| `userSessions.deleteAll` | `okta.api.userSessions.deleteAll` | `destructive` | Revoke all user sessions. |
| `userType.create` | `okta.api.userType.create` | `write` | Create a user type (POST /api/v1/meta/types/user). |
| `userType.delete` | `okta.api.userType.delete` | `destructive` | Delete a user type (DELETE /api/v1/meta/types/user/{typeId}). |
| `userType.get` | `okta.api.userType.get` | `read` | Retrieve a user type. |
| `userType.list` | `okta.api.userType.list` | `read` | List all user types (GET /api/v1/meta/types/user). |
| `userType.replace` | `okta.api.userType.replace` | `write` | Replace a user type (PUT /api/v1/meta/types/user/{typeId}). |
| `userType.update` | `okta.api.userType.update` | `write` | Update a user type (POST /api/v1/meta/types/user/{typeId}). |
| `webAuthnPreregistration.activate` | `okta.api.webAuthnPreregistration.activate` | `destructive` | Activate a preregistered WebAuthn factor. |
| `webAuthnPreregistration.assign` | `okta.api.webAuthnPreregistration.assign` | `destructive` | Assign the fulfillment error status to a WebAuthn preregistration factor. |
| `webAuthnPreregistration.delete` | `okta.api.webAuthnPreregistration.delete` | `destructive` | Delete a WebAuthn preregistration factor. |
| `webAuthnPreregistration.enroll` | `okta.api.webAuthnPreregistration.enroll` | `destructive` | Enroll a preregistered WebAuthn factor. |
| `webAuthnPreregistration.generate` | `okta.api.webAuthnPreregistration.generate` | `write` | Generate a fulfillment request. |
| `webAuthnPreregistration.list` | `okta.api.webAuthnPreregistration.list` | `read` | List all WebAuthn preregistration factors. |
| `webAuthnPreregistration.send` | `okta.api.webAuthnPreregistration.send` | `destructive` | Send a PIN to user (POST /webauthn-registration/api/v1/send-pin). |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/okta

## License

Apache-2.0
