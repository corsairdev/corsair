# @corsair-dev/okta

Manage Okta users, groups, applications, policies and other organization resources through the Okta Management API.

## Install

```bash
pnpm add @corsair-dev/okta
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agentPools.list` | `okta.api.agentPools.list` | `read` | List all agent pools. |
| `agentPools.updates.activate` | `okta.api.agentPools.updates.activate` | `write` | Activate an agent pool update. |
| `agentPools.updates.create` | `okta.api.agentPools.updates.create` | `destructive` | Create an agent pool update. |
| `agentPools.updates.deactivate` | `okta.api.agentPools.updates.deactivate` | `destructive` | Deactivate an agent pool update. |
| `agentPools.updates.delete` | `okta.api.agentPools.updates.delete` | `destructive` | Delete an agent pool update. |
| `agentPools.updates.get` | `okta.api.agentPools.updates.get` | `read` | Retrieve an agent pool update by ID. |
| `agentPools.updates.list` | `okta.api.agentPools.updates.list` | `read` | List all agent pool updates. |
| `agentPools.updates.pause` | `okta.api.agentPools.updates.pause` | `write` | Pause an agent pool update. |
| `agentPools.updates.resume` | `okta.api.agentPools.updates.resume` | `write` | Resume an agent pool update. |
| `agentPools.updates.retry` | `okta.api.agentPools.updates.retry` | `write` | Retry an agent pool update. |
| `agentPools.updates.stop` | `okta.api.agentPools.updates.stop` | `write` | Stop an agent pool update. |
| `agentPools.updates.update` | `okta.api.agentPools.updates.update` | `destructive` | Update an agent pool update by ID. |
| `agentPools.updatesSettings.get` | `okta.api.agentPools.updatesSettings.get` | `read` | Retrieve an agent pool update's settings. |
| `agentPools.updatesSettings.update` | `okta.api.agentPools.updatesSettings.update` | `write` | Update an agent pool update settings. |
| `apiServiceIntegrations.create` | `okta.api.apiServiceIntegrations.create` | `write` | Create an API service integration instance. |
| `apiServiceIntegrations.credentialsSecrets.activate` | `okta.api.apiServiceIntegrations.credentialsSecrets.activate` | `destructive` | Activate an API service integration instance secret. |
| `apiServiceIntegrations.credentialsSecrets.create` | `okta.api.apiServiceIntegrations.credentialsSecrets.create` | `destructive` | Create an API service integration instance secret. |
| `apiServiceIntegrations.credentialsSecrets.deactivate` | `okta.api.apiServiceIntegrations.credentialsSecrets.deactivate` | `destructive` | Deactivate an API service integration instance secret. |
| `apiServiceIntegrations.credentialsSecrets.delete` | `okta.api.apiServiceIntegrations.credentialsSecrets.delete` | `destructive` | Delete an API service integration instance secret. |
| `apiServiceIntegrations.credentialsSecrets.list` | `okta.api.apiServiceIntegrations.credentialsSecrets.list` | `read` | List all API service integration instance secrets. |
| `apiServiceIntegrations.delete` | `okta.api.apiServiceIntegrations.delete` | `destructive` | Delete an API service integration instance. |
| `apiServiceIntegrations.get` | `okta.api.apiServiceIntegrations.get` | `read` | Retrieve an API service integration instance. |
| `apiServiceIntegrations.list` | `okta.api.apiServiceIntegrations.list` | `read` | List all API service integration instances. |
| `apiTokens.current.revoke` | `okta.api.apiTokens.current.revoke` | `destructive` | Revoke the current API token. |
| `apiTokens.get` | `okta.api.apiTokens.get` | `read` | Retrieve an API token's metadata. |
| `apiTokens.list` | `okta.api.apiTokens.list` | `read` | List all API token metadata. |
| `apiTokens.revoke` | `okta.api.apiTokens.revoke` | `destructive` | Revoke an API token (DELETE /api/v1/api-tokens/{apiTokenId}). |
| `apiTokens.upsert` | `okta.api.apiTokens.upsert` | `destructive` | Upsert an API token network condition. |
| `applications.activate` | `okta.api.applications.activate` | `write` | Activate an application. |
| `applications.connectionsDefault.activate` | `okta.api.applications.connectionsDefault.activate` | `write` | Activate the default provisioning connection. |
| `applications.connectionsDefault.deactivate` | `okta.api.applications.connectionsDefault.deactivate` | `destructive` | Deactivate the default provisioning connection. |
| `applications.connectionsDefault.get` | `okta.api.applications.connectionsDefault.get` | `read` | Retrieve the default provisioning connection. |
| `applications.connectionsDefault.update` | `okta.api.applications.connectionsDefault.update` | `write` | Update the default provisioning connection. |
| `applications.connectionsDefaultJwks.get` | `okta.api.applications.connectionsDefaultJwks.get` | `read` | Retrieve a JSON Web Key Set (JWKS) for the default provisioning connection. |
| `applications.create` | `okta.api.applications.create` | `write` | Create an application. |
| `applications.credentialsCsrs.generate` | `okta.api.applications.credentialsCsrs.generate` | `write` | Generate a certificate signing request. |
| `applications.credentialsCsrs.get` | `okta.api.applications.credentialsCsrs.get` | `read` | Retrieve a certificate signing request. |
| `applications.credentialsCsrs.list` | `okta.api.applications.credentialsCsrs.list` | `read` | List all certificate signing requests. |
| `applications.credentialsCsrs.publish` | `okta.api.applications.credentialsCsrs.publish` | `destructive` | Publish a certificate signing request. |
| `applications.credentialsCsrs.revoke` | `okta.api.applications.credentialsCsrs.revoke` | `destructive` | Revoke a certificate signing request. |
| `applications.credentialsJwks.activate` | `okta.api.applications.credentialsJwks.activate` | `write` | Activate an OAuth 2.0 client JSON Web Key. |
| `applications.credentialsJwks.create` | `okta.api.applications.credentialsJwks.create` | `write` | Add a JSON Web Key (POST /api/v1/apps/{appId}/credentials/jwks). |
| `applications.credentialsJwks.deactivate` | `okta.api.applications.credentialsJwks.deactivate` | `destructive` | Deactivate an OAuth 2.0 client JSON Web Key. |
| `applications.credentialsJwks.delete` | `okta.api.applications.credentialsJwks.delete` | `destructive` | Delete an OAuth 2.0 client JSON Web Key. |
| `applications.credentialsJwks.get` | `okta.api.applications.credentialsJwks.get` | `read` | Retrieve an OAuth 2.0 client JSON Web Key. |
| `applications.credentialsJwks.list` | `okta.api.applications.credentialsJwks.list` | `read` | List all the OAuth 2.0 client JSON Web Keys. |
| `applications.credentialsKeys.clone` | `okta.api.applications.credentialsKeys.clone` | `destructive` | Clone a key credential. |
| `applications.credentialsKeys.generate` | `okta.api.applications.credentialsKeys.generate` | `destructive` | Generate a key credential. |
| `applications.credentialsKeys.get` | `okta.api.applications.credentialsKeys.get` | `read` | Retrieve a key credential. |
| `applications.credentialsKeys.list` | `okta.api.applications.credentialsKeys.list` | `read` | List all key credentials. |
| `applications.credentialsSecrets.activate` | `okta.api.applications.credentialsSecrets.activate` | `destructive` | Activate an OAuth 2.0 client secret. |
| `applications.credentialsSecrets.create` | `okta.api.applications.credentialsSecrets.create` | `destructive` | Create an OAuth 2.0 client secret. |
| `applications.credentialsSecrets.deactivate` | `okta.api.applications.credentialsSecrets.deactivate` | `destructive` | Deactivate an OAuth 2.0 client secret. |
| `applications.credentialsSecrets.delete` | `okta.api.applications.credentialsSecrets.delete` | `destructive` | Delete an OAuth 2.0 client secret. |
| `applications.credentialsSecrets.reveal` | `okta.api.applications.credentialsSecrets.reveal` | `destructive` | Retrieve an OAuth 2.0 client secret. |
| `applications.credentialsSecrets.revealAll` | `okta.api.applications.credentialsSecrets.revealAll` | `destructive` | List all OAuth 2.0 client secrets. |
| `applications.deactivate` | `okta.api.applications.deactivate` | `destructive` | Deactivate an application. |
| `applications.delete` | `okta.api.applications.delete` | `destructive` | Delete an application. |
| `applications.features.get` | `okta.api.applications.features.get` | `read` | Retrieve a feature (GET /api/v1/apps/{appId}/features/{featureName}). |
| `applications.features.list` | `okta.api.applications.features.list` | `read` | List all features (GET /api/v1/apps/{appId}/features). |
| `applications.features.update` | `okta.api.applications.features.update` | `write` | Update a feature (PUT /api/v1/apps/{appId}/features/{featureName}). |
| `applications.federatedClaims.create` | `okta.api.applications.federatedClaims.create` | `write` | Create a federated claim. |
| `applications.federatedClaims.delete` | `okta.api.applications.federatedClaims.delete` | `destructive` | Delete a federated claim. |
| `applications.federatedClaims.get` | `okta.api.applications.federatedClaims.get` | `read` | Retrieve a federated claim. |
| `applications.federatedClaims.list` | `okta.api.applications.federatedClaims.list` | `read` | List all configured federated claims. |
| `applications.federatedClaims.replace` | `okta.api.applications.federatedClaims.replace` | `write` | Replace a federated claim. |
| `applications.get` | `okta.api.applications.get` | `read` | Retrieve an application. |
| `applications.grants.get` | `okta.api.applications.grants.get` | `read` | Retrieve an app grant. |
| `applications.grants.grant` | `okta.api.applications.grants.grant` | `write` | Grant consent to scope. |
| `applications.grants.list` | `okta.api.applications.grants.list` | `read` | List all app grants (GET /api/v1/apps/{appId}/grants). |
| `applications.grants.revoke` | `okta.api.applications.grants.revoke` | `destructive` | Revoke an app grant (DELETE /api/v1/apps/{appId}/grants/{grantId}). |
| `applications.groupPushMappings.create` | `okta.api.applications.groupPushMappings.create` | `write` | Create a group push mapping. |
| `applications.groupPushMappings.delete` | `okta.api.applications.groupPushMappings.delete` | `destructive` | Delete a group push mapping. |
| `applications.groupPushMappings.get` | `okta.api.applications.groupPushMappings.get` | `read` | Retrieve a group push mapping. |
| `applications.groupPushMappings.list` | `okta.api.applications.groupPushMappings.list` | `read` | List all group push mappings. |
| `applications.groupPushMappings.update` | `okta.api.applications.groupPushMappings.update` | `write` | Update a group push mapping. |
| `applications.groups.assign` | `okta.api.applications.groups.assign` | `write` | Assign an application group. |
| `applications.groups.get` | `okta.api.applications.groups.get` | `read` | Retrieve an application group. |
| `applications.groups.list` | `okta.api.applications.groups.list` | `read` | List all application groups. |
| `applications.groups.unassign` | `okta.api.applications.groups.unassign` | `destructive` | Unassign an application group. |
| `applications.groups.update` | `okta.api.applications.groups.update` | `write` | Update an application group. |
| `applications.interclientAllowedApps.create` | `okta.api.applications.interclientAllowedApps.create` | `destructive` | Create an allowed app mapping for a target app. |
| `applications.interclientAllowedApps.delete` | `okta.api.applications.interclientAllowedApps.delete` | `destructive` | Delete an interclient trust mapping. |
| `applications.interclientAllowedApps.list` | `okta.api.applications.interclientAllowedApps.list` | `read` | List all allowed apps for a target app. |
| `applications.interclientTargetApps.list` | `okta.api.applications.interclientTargetApps.list` | `read` | List all target apps for an allowed app. |
| `applications.list` | `okta.api.applications.list` | `read` | List all applications. |
| `applications.logo.upload` | `okta.api.applications.logo.upload` | `write` | Upload an application logo. |
| `applications.oauth2Callback.verify` | `okta.api.applications.oauth2Callback.verify` | `write` | Verify the provisioning connection. |
| `applications.policies.assign` | `okta.api.applications.policies.assign` | `destructive` | Assign an app sign-in policy. |
| `applications.replace` | `okta.api.applications.replace` | `write` | Replace an application. |
| `applications.ssoSamlMetadata.get` | `okta.api.applications.ssoSamlMetadata.get` | `read` | Preview the application SAML metadata. |
| `applications.tokens.deleteAll` | `okta.api.applications.tokens.deleteAll` | `destructive` | Revoke all application tokens. |
| `applications.tokens.get` | `okta.api.applications.tokens.get` | `read` | Retrieve an application token. |
| `applications.tokens.list` | `okta.api.applications.tokens.list` | `read` | List all application refresh tokens. |
| `applications.tokens.revoke` | `okta.api.applications.tokens.revoke` | `destructive` | Revoke an application token. |
| `applications.users.assign` | `okta.api.applications.users.assign` | `write` | Assign an application user. |
| `applications.users.get` | `okta.api.applications.users.get` | `read` | Retrieve an application user. |
| `applications.users.list` | `okta.api.applications.users.list` | `read` | List all application users. |
| `applications.users.unassign` | `okta.api.applications.users.unassign` | `destructive` | Unassign an application user. |
| `applications.users.update` | `okta.api.applications.users.update` | `write` | Update an application user. |
| `authenticators.aaguids.create` | `okta.api.authenticators.aaguids.create` | `write` | Create a custom AAGUID. |
| `authenticators.aaguids.delete` | `okta.api.authenticators.aaguids.delete` | `destructive` | Delete a custom AAGUID. |
| `authenticators.aaguids.get` | `okta.api.authenticators.aaguids.get` | `read` | Retrieve a custom AAGUID. |
| `authenticators.aaguids.list` | `okta.api.authenticators.aaguids.list` | `read` | List all custom AAGUIDs. |
| `authenticators.aaguids.replace` | `okta.api.authenticators.aaguids.replace` | `write` | Replace a custom AAGUID. |
| `authenticators.aaguids.update` | `okta.api.authenticators.aaguids.update` | `write` | Update a custom AAGUID. |
| `authenticators.activate` | `okta.api.authenticators.activate` | `write` | Activate an authenticator. |
| `authenticators.create` | `okta.api.authenticators.create` | `write` | Create an authenticator. |
| `authenticators.deactivate` | `okta.api.authenticators.deactivate` | `destructive` | Deactivate an authenticator. |
| `authenticators.get` | `okta.api.authenticators.get` | `read` | Retrieve an authenticator. |
| `authenticators.list` | `okta.api.authenticators.list` | `read` | List all authenticators. |
| `authenticators.methods.activate` | `okta.api.authenticators.methods.activate` | `write` | Activate an authenticator method. |
| `authenticators.methods.deactivate` | `okta.api.authenticators.methods.deactivate` | `destructive` | Deactivate an authenticator method. |
| `authenticators.methods.get` | `okta.api.authenticators.methods.get` | `read` | Retrieve an authenticator method. |
| `authenticators.methods.list` | `okta.api.authenticators.methods.list` | `read` | List all methods of an authenticator. |
| `authenticators.methods.replace` | `okta.api.authenticators.methods.replace` | `write` | Replace an authenticator method. |
| `authenticators.methods.verifyRpIdDomain` | `okta.api.authenticators.methods.verifyRpIdDomain` | `write` | Verify a Relying Party ID domain. |
| `authenticators.replace` | `okta.api.authenticators.replace` | `write` | Replace an authenticator. |
| `authenticatorSettings.get` | `okta.api.authenticatorSettings.get` | `read` | Retrieve the authenticator settings. |
| `authenticatorSettings.replace` | `okta.api.authenticatorSettings.replace` | `write` | Replace the authenticator settings. |
| `authorizationServers.activate` | `okta.api.authorizationServers.activate` | `write` | Activate an authorization server. |
| `authorizationServers.associatedServers.create` | `okta.api.authorizationServers.associatedServers.create` | `write` | Create an associated authorization server. |
| `authorizationServers.associatedServers.delete` | `okta.api.authorizationServers.associatedServers.delete` | `destructive` | Delete an associated authorization server. |
| `authorizationServers.associatedServers.list` | `okta.api.authorizationServers.associatedServers.list` | `read` | List all associated authorization servers. |
| `authorizationServers.claims.create` | `okta.api.authorizationServers.claims.create` | `destructive` | Create a custom token claim. |
| `authorizationServers.claims.delete` | `okta.api.authorizationServers.claims.delete` | `destructive` | Delete a custom token claim. |
| `authorizationServers.claims.get` | `okta.api.authorizationServers.claims.get` | `read` | Retrieve a custom token claim. |
| `authorizationServers.claims.list` | `okta.api.authorizationServers.claims.list` | `read` | List all custom token claims. |
| `authorizationServers.claims.replace` | `okta.api.authorizationServers.claims.replace` | `destructive` | Replace a custom token claim. |
| `authorizationServers.clients.list` | `okta.api.authorizationServers.clients.list` | `read` | List all client resources for an authorization server. |
| `authorizationServers.clientsTokens.deleteAll` | `okta.api.authorizationServers.clientsTokens.deleteAll` | `destructive` | Revoke all refresh tokens for a client. |
| `authorizationServers.clientsTokens.get` | `okta.api.authorizationServers.clientsTokens.get` | `read` | Retrieve a refresh token for a client. |
| `authorizationServers.clientsTokens.list` | `okta.api.authorizationServers.clientsTokens.list` | `read` | List all refresh tokens for a client. |
| `authorizationServers.clientsTokens.revoke` | `okta.api.authorizationServers.clientsTokens.revoke` | `destructive` | Revoke a refresh token for a client. |
| `authorizationServers.create` | `okta.api.authorizationServers.create` | `write` | Create an authorization server. |
| `authorizationServers.credentialsKeyRotate.rotate` | `okta.api.authorizationServers.credentialsKeyRotate.rotate` | `destructive` | Rotate all credential keys. |
| `authorizationServers.credentialsKeys.get` | `okta.api.authorizationServers.credentialsKeys.get` | `read` | Retrieve an authorization server key. |
| `authorizationServers.credentialsKeys.list` | `okta.api.authorizationServers.credentialsKeys.list` | `read` | List all credential keys. |
| `authorizationServers.deactivate` | `okta.api.authorizationServers.deactivate` | `destructive` | Deactivate an authorization server. |
| `authorizationServers.delete` | `okta.api.authorizationServers.delete` | `destructive` | Delete an authorization server. |
| `authorizationServers.get` | `okta.api.authorizationServers.get` | `read` | Retrieve an authorization server. |
| `authorizationServers.list` | `okta.api.authorizationServers.list` | `read` | List all authorization servers. |
| `authorizationServers.policies.activate` | `okta.api.authorizationServers.policies.activate` | `destructive` | Activate a policy (POST /api/v1/authorizationServers/{authServerId}/policies/{policyId}/lifecycle/activate). |
| `authorizationServers.policies.create` | `okta.api.authorizationServers.policies.create` | `destructive` | Create a policy (POST /api/v1/authorizationServers/{authServerId}/policies). |
| `authorizationServers.policies.deactivate` | `okta.api.authorizationServers.policies.deactivate` | `destructive` | Deactivate a policy (POST /api/v1/authorizationServers/{authServerId}/policies/{policyId}/lifecycle/deactivate). |
| `authorizationServers.policies.delete` | `okta.api.authorizationServers.policies.delete` | `destructive` | Delete a policy (DELETE /api/v1/authorizationServers/{authServerId}/policies/{policyId}). |
| `authorizationServers.policies.get` | `okta.api.authorizationServers.policies.get` | `read` | Retrieve a policy (GET /api/v1/authorizationServers/{authServerId}/policies/{policyId}). |
| `authorizationServers.policies.list` | `okta.api.authorizationServers.policies.list` | `read` | List all policies (GET /api/v1/authorizationServers/{authServerId}/policies). |
| `authorizationServers.policies.replace` | `okta.api.authorizationServers.policies.replace` | `destructive` | Replace a policy (PUT /api/v1/authorizationServers/{authServerId}/policies/{policyId}). |
| `authorizationServers.policiesRules.activate` | `okta.api.authorizationServers.policiesRules.activate` | `destructive` | Activate a policy rule. |
| `authorizationServers.policiesRules.create` | `okta.api.authorizationServers.policiesRules.create` | `destructive` | Create a policy rule. |
| `authorizationServers.policiesRules.deactivate` | `okta.api.authorizationServers.policiesRules.deactivate` | `destructive` | Deactivate a policy rule. |
| `authorizationServers.policiesRules.delete` | `okta.api.authorizationServers.policiesRules.delete` | `destructive` | Delete a policy rule. |
| `authorizationServers.policiesRules.get` | `okta.api.authorizationServers.policiesRules.get` | `read` | Retrieve a policy rule. |
| `authorizationServers.policiesRules.list` | `okta.api.authorizationServers.policiesRules.list` | `read` | List all policy rules. |
| `authorizationServers.policiesRules.replace` | `okta.api.authorizationServers.policiesRules.replace` | `destructive` | Replace a policy rule. |
| `authorizationServers.replace` | `okta.api.authorizationServers.replace` | `write` | Replace an authorization server. |
| `authorizationServers.resourceservercredentialsKeys.activate` | `okta.api.authorizationServers.resourceservercredentialsKeys.activate` | `write` | Activate a Custom Authorization Server Public JSON Web Key. |
| `authorizationServers.resourceservercredentialsKeys.create` | `okta.api.authorizationServers.resourceservercredentialsKeys.create` | `write` | Add a JSON Web Key (POST /api/v1/authorizationServers/{authServerId}/resourceservercredentials/keys). |
| `authorizationServers.resourceservercredentialsKeys.deactivate` | `okta.api.authorizationServers.resourceservercredentialsKeys.deactivate` | `destructive` | Deactivate a Custom Authorization Server Public JSON Web Key. |
| `authorizationServers.resourceservercredentialsKeys.delete` | `okta.api.authorizationServers.resourceservercredentialsKeys.delete` | `destructive` | Delete a Custom Authorization Server Public JSON Web Key. |
| `authorizationServers.resourceservercredentialsKeys.get` | `okta.api.authorizationServers.resourceservercredentialsKeys.get` | `read` | Retrieve a Custom Authorization Server Public JSON Web Key. |
| `authorizationServers.resourceservercredentialsKeys.list` | `okta.api.authorizationServers.resourceservercredentialsKeys.list` | `read` | List all Custom Authorization Server Public JSON Web Keys. |
| `authorizationServers.scopes.create` | `okta.api.authorizationServers.scopes.create` | `destructive` | Create a custom token scope. |
| `authorizationServers.scopes.delete` | `okta.api.authorizationServers.scopes.delete` | `destructive` | Delete a custom token scope. |
| `authorizationServers.scopes.get` | `okta.api.authorizationServers.scopes.get` | `read` | Retrieve a custom token scope. |
| `authorizationServers.scopes.list` | `okta.api.authorizationServers.scopes.list` | `read` | List all custom token scopes. |
| `authorizationServers.scopes.replace` | `okta.api.authorizationServers.scopes.replace` | `destructive` | Replace a custom token scope. |
| `behaviors.activate` | `okta.api.behaviors.activate` | `write` | Activate a behavior detection rule. |
| `behaviors.create` | `okta.api.behaviors.create` | `write` | Create a behavior detection rule. |
| `behaviors.deactivate` | `okta.api.behaviors.deactivate` | `destructive` | Deactivate a behavior detection rule. |
| `behaviors.delete` | `okta.api.behaviors.delete` | `destructive` | Delete a behavior detection rule. |
| `behaviors.get` | `okta.api.behaviors.get` | `read` | Retrieve a behavior detection rule. |
| `behaviors.list` | `okta.api.behaviors.list` | `read` | List all behavior detection rules. |
| `behaviors.replace` | `okta.api.behaviors.replace` | `write` | Replace a behavior detection rule. |
| `botProtection.configuration.get` | `okta.api.botProtection.configuration.get` | `read` | Retrieve the bot protection configuration. |
| `botProtection.configuration.update` | `okta.api.botProtection.configuration.update` | `write` | Update the bot protection configuration. |
| `brands.create` | `okta.api.brands.create` | `write` | Create a brand (POST /api/v1/brands). |
| `brands.delete` | `okta.api.brands.delete` | `destructive` | Delete a brand (DELETE /api/v1/brands/{brandId}). |
| `brands.domains.list` | `okta.api.brands.domains.list` | `read` | List all domains associated with a brand. |
| `brands.get` | `okta.api.brands.get` | `read` | Retrieve a brand (GET /api/v1/brands/{brandId}). |
| `brands.list` | `okta.api.brands.list` | `read` | List all brands (GET /api/v1/brands). |
| `brands.pagesError.get` | `okta.api.brands.pagesError.get` | `read` | Retrieve the error page sub-resources. |
| `brands.pagesErrorCustomized.delete` | `okta.api.brands.pagesErrorCustomized.delete` | `destructive` | Delete the customized error page. |
| `brands.pagesErrorCustomized.get` | `okta.api.brands.pagesErrorCustomized.get` | `read` | Retrieve the customized error page. |
| `brands.pagesErrorCustomized.replace` | `okta.api.brands.pagesErrorCustomized.replace` | `write` | Replace the customized error page. |
| `brands.pagesErrorDefault.get` | `okta.api.brands.pagesErrorDefault.get` | `read` | Retrieve the default error page. |
| `brands.pagesErrorPreview.delete` | `okta.api.brands.pagesErrorPreview.delete` | `destructive` | Delete the preview error page. |
| `brands.pagesErrorPreview.get` | `okta.api.brands.pagesErrorPreview.get` | `read` | Retrieve the preview error page preview. |
| `brands.pagesErrorPreview.replace` | `okta.api.brands.pagesErrorPreview.replace` | `write` | Replace the preview error page. |
| `brands.pagesSignIn.get` | `okta.api.brands.pagesSignIn.get` | `read` | Retrieve the sign-in page sub-resources. |
| `brands.pagesSignInCustomized.delete` | `okta.api.brands.pagesSignInCustomized.delete` | `destructive` | Delete the customized sign-in page. |
| `brands.pagesSignInCustomized.get` | `okta.api.brands.pagesSignInCustomized.get` | `read` | Retrieve the customized sign-in page. |
| `brands.pagesSignInCustomized.replace` | `okta.api.brands.pagesSignInCustomized.replace` | `destructive` | Replace the customized sign-in page. |
| `brands.pagesSignInDefault.get` | `okta.api.brands.pagesSignInDefault.get` | `read` | Retrieve the default sign-in page. |
| `brands.pagesSignInPreview.delete` | `okta.api.brands.pagesSignInPreview.delete` | `destructive` | Delete the preview sign-in page. |
| `brands.pagesSignInPreview.get` | `okta.api.brands.pagesSignInPreview.get` | `read` | Retrieve the preview sign-in page preview. |
| `brands.pagesSignInPreview.replace` | `okta.api.brands.pagesSignInPreview.replace` | `destructive` | Replace the preview sign-in page. |
| `brands.pagesSignInWidgetVersions.list` | `okta.api.brands.pagesSignInWidgetVersions.list` | `read` | List all Sign-In Widget versions. |
| `brands.pagesSignOutCustomized.get` | `okta.api.brands.pagesSignOutCustomized.get` | `read` | Retrieve the sign-out page settings. |
| `brands.pagesSignOutCustomized.replace` | `okta.api.brands.pagesSignOutCustomized.replace` | `write` | Replace the sign-out page settings. |
| `brands.replace` | `okta.api.brands.replace` | `destructive` | Replace a brand (PUT /api/v1/brands/{brandId}). |
| `brands.templatesEmail.get` | `okta.api.brands.templatesEmail.get` | `read` | Retrieve an email template. |
| `brands.templatesEmail.list` | `okta.api.brands.templatesEmail.list` | `read` | List all email templates. |
| `brands.templatesEmailCustomizations.create` | `okta.api.brands.templatesEmailCustomizations.create` | `destructive` | Create an email customization. |
| `brands.templatesEmailCustomizations.delete` | `okta.api.brands.templatesEmailCustomizations.delete` | `destructive` | Delete an email customization. |
| `brands.templatesEmailCustomizations.deleteAll` | `okta.api.brands.templatesEmailCustomizations.deleteAll` | `destructive` | Delete all email customizations. |
| `brands.templatesEmailCustomizations.get` | `okta.api.brands.templatesEmailCustomizations.get` | `read` | Retrieve an email customization. |
| `brands.templatesEmailCustomizations.list` | `okta.api.brands.templatesEmailCustomizations.list` | `read` | List all email customizations. |
| `brands.templatesEmailCustomizations.replace` | `okta.api.brands.templatesEmailCustomizations.replace` | `destructive` | Replace an email customization. |
| `brands.templatesEmailCustomizationsPreview.get` | `okta.api.brands.templatesEmailCustomizationsPreview.get` | `read` | Retrieve a preview of an email customization. |
| `brands.templatesEmailDefaultContent.get` | `okta.api.brands.templatesEmailDefaultContent.get` | `read` | Retrieve an email template default content. |
| `brands.templatesEmailDefaultContentPreview.get` | `okta.api.brands.templatesEmailDefaultContentPreview.get` | `read` | Retrieve a preview of the email template default content. |
| `brands.templatesEmailSettings.get` | `okta.api.brands.templatesEmailSettings.get` | `read` | Retrieve the email template settings. |
| `brands.templatesEmailSettings.replace` | `okta.api.brands.templatesEmailSettings.replace` | `destructive` | Replace the email template settings. |
| `brands.templatesEmailTest.send` | `okta.api.brands.templatesEmailTest.send` | `destructive` | Send a test email (POST /api/v1/brands/{brandId}/templates/email/{templateName}/test). |
| `brands.themes.get` | `okta.api.brands.themes.get` | `read` | Retrieve a theme (GET /api/v1/brands/{brandId}/themes/{themeId}). |
| `brands.themes.list` | `okta.api.brands.themes.list` | `read` | List all themes (GET /api/v1/brands/{brandId}/themes). |
| `brands.themes.replace` | `okta.api.brands.themes.replace` | `destructive` | Replace a theme (PUT /api/v1/brands/{brandId}/themes/{themeId}). |
| `brands.themesBackgroundImage.delete` | `okta.api.brands.themesBackgroundImage.delete` | `destructive` | Delete the background image. |
| `brands.themesBackgroundImage.upload` | `okta.api.brands.themesBackgroundImage.upload` | `write` | Upload the background image. |
| `brands.themesFavicon.delete` | `okta.api.brands.themesFavicon.delete` | `destructive` | Delete the favicon (DELETE /api/v1/brands/{brandId}/themes/{themeId}/favicon). |
| `brands.themesFavicon.upload` | `okta.api.brands.themesFavicon.upload` | `write` | Upload the favicon (POST /api/v1/brands/{brandId}/themes/{themeId}/favicon). |
| `brands.themesLogo.delete` | `okta.api.brands.themesLogo.delete` | `destructive` | Delete the logo (DELETE /api/v1/brands/{brandId}/themes/{themeId}/logo). |
| `brands.themesLogo.upload` | `okta.api.brands.themesLogo.upload` | `write` | Upload the logo (POST /api/v1/brands/{brandId}/themes/{themeId}/logo). |
| `brands.wellKnownUris.get` | `okta.api.brands.wellKnownUris.get` | `read` | Retrieve the well-known URI of a specific brand. |
| `brands.wellKnownUris.list` | `okta.api.brands.wellKnownUris.list` | `read` | Retrieve all the well-known URIs. |
| `brands.wellKnownUrisCustomized.get` | `okta.api.brands.wellKnownUrisCustomized.get` | `read` | Retrieve the customized content of the specified well-known URI. |
| `brands.wellKnownUrisCustomized.replace` | `okta.api.brands.wellKnownUrisCustomized.replace` | `write` | Replace the customized well-known URI of the specific path. |
| `captchas.create` | `okta.api.captchas.create` | `write` | Create a CAPTCHA instance. |
| `captchas.delete` | `okta.api.captchas.delete` | `destructive` | Delete a CAPTCHA instance. |
| `captchas.get` | `okta.api.captchas.get` | `read` | Retrieve a CAPTCHA instance. |
| `captchas.list` | `okta.api.captchas.list` | `read` | List all CAPTCHA instances. |
| `captchas.replace` | `okta.api.captchas.replace` | `write` | Replace a CAPTCHA instance. |
| `captchas.update` | `okta.api.captchas.update` | `write` | Update a CAPTCHA instance. |
| `clients.roles.assign` | `okta.api.clients.roles.assign` | `destructive` | Assign a client role. |
| `clients.roles.delete` | `okta.api.clients.roles.delete` | `destructive` | Unassign a client role. |
| `clients.roles.get` | `okta.api.clients.roles.get` | `read` | Retrieve a client role. |
| `clients.roles.list` | `okta.api.clients.roles.list` | `read` | List all client role assignments. |
| `clients.rolesTargetsCatalogApps.assign` | `okta.api.clients.rolesTargetsCatalogApps.assign` | `destructive` | Assign a client role app target. |
| `clients.rolesTargetsCatalogApps.assignInstance` | `okta.api.clients.rolesTargetsCatalogApps.assignInstance` | `destructive` | Assign a client role app instance target. |
| `clients.rolesTargetsCatalogApps.list` | `okta.api.clients.rolesTargetsCatalogApps.list` | `read` | List all client role app targets. |
| `clients.rolesTargetsCatalogApps.remove` | `okta.api.clients.rolesTargetsCatalogApps.remove` | `destructive` | Unassign a client role app target. |
| `clients.rolesTargetsCatalogApps.removeInstance` | `okta.api.clients.rolesTargetsCatalogApps.removeInstance` | `destructive` | Unassign a client role app instance target. |
| `clients.rolesTargetsGroups.assign` | `okta.api.clients.rolesTargetsGroups.assign` | `destructive` | Assign a client role group target. |
| `clients.rolesTargetsGroups.list` | `okta.api.clients.rolesTargetsGroups.list` | `read` | List all client role group targets. |
| `clients.rolesTargetsGroups.remove` | `okta.api.clients.rolesTargetsGroups.remove` | `destructive` | Unassign a client role group target. |
| `deviceAssurances.create` | `okta.api.deviceAssurances.create` | `destructive` | Create a device assurance policy. |
| `deviceAssurances.delete` | `okta.api.deviceAssurances.delete` | `destructive` | Delete a device assurance policy. |
| `deviceAssurances.get` | `okta.api.deviceAssurances.get` | `read` | Retrieve a device assurance policy. |
| `deviceAssurances.list` | `okta.api.deviceAssurances.list` | `read` | List all device assurance policies. |
| `deviceAssurances.replace` | `okta.api.deviceAssurances.replace` | `destructive` | Replace a device assurance policy. |
| `deviceIntegrations.activate` | `okta.api.deviceIntegrations.activate` | `write` | Activate a device integration. |
| `deviceIntegrations.deactivate` | `okta.api.deviceIntegrations.deactivate` | `destructive` | Deactivate a device integration. |
| `deviceIntegrations.get` | `okta.api.deviceIntegrations.get` | `read` | Retrieve a device integration. |
| `deviceIntegrations.list` | `okta.api.deviceIntegrations.list` | `read` | List all device integrations. |
| `devicePostureChecks.create` | `okta.api.devicePostureChecks.create` | `write` | Create a device posture check. |
| `devicePostureChecks.default.list` | `okta.api.devicePostureChecks.default.list` | `read` | List all default device posture checks. |
| `devicePostureChecks.delete` | `okta.api.devicePostureChecks.delete` | `destructive` | Delete a device posture check. |
| `devicePostureChecks.get` | `okta.api.devicePostureChecks.get` | `read` | Retrieve a device posture check. |
| `devicePostureChecks.list` | `okta.api.devicePostureChecks.list` | `read` | List all device posture checks. |
| `devicePostureChecks.replace` | `okta.api.devicePostureChecks.replace` | `write` | Replace a device posture check. |
| `devices.activate` | `okta.api.devices.activate` | `write` | Activate a device (POST /api/v1/devices/{deviceId}/lifecycle/activate). |
| `devices.deactivate` | `okta.api.devices.deactivate` | `destructive` | Deactivate a device (POST /api/v1/devices/{deviceId}/lifecycle/deactivate). |
| `devices.delete` | `okta.api.devices.delete` | `destructive` | Delete a device (DELETE /api/v1/devices/{deviceId}). |
| `devices.get` | `okta.api.devices.get` | `read` | Retrieve a device (GET /api/v1/devices/{deviceId}). |
| `devices.list` | `okta.api.devices.list` | `read` | List all devices (GET /api/v1/devices). |
| `devices.osAccounts.get` | `okta.api.devices.osAccounts.get` | `read` | Retrieve an OS account. |
| `devices.osAccounts.list` | `okta.api.devices.osAccounts.list` | `read` | List all OS accounts for a device. |
| `devices.suspend` | `okta.api.devices.suspend` | `destructive` | Suspend a Device (POST /api/v1/devices/{deviceId}/lifecycle/suspend). |
| `devices.unsuspend` | `okta.api.devices.unsuspend` | `destructive` | Unsuspend a Device (POST /api/v1/devices/{deviceId}/lifecycle/unsuspend). |
| `devices.users.list` | `okta.api.devices.users.list` | `read` | List all users for a device. |
| `directories.groupsModify.update` | `okta.api.directories.groupsModify.update` | `write` | Update an external directory group membership. |
| `directories.groupsQuery.get` | `okta.api.directories.groupsQuery.get` | `read` | Retrieve the results of an AD group query. |
| `directories.groupsQuery.submit` | `okta.api.directories.groupsQuery.submit` | `write` | Submit a query for AD Group. |
| `disasterRecovery.startFailback` | `okta.api.disasterRecovery.startFailback` | `destructive` | Start the failback of your org. |
| `disasterRecovery.startFailover` | `okta.api.disasterRecovery.startFailover` | `destructive` | Start the failover of your org. |
| `disasterRecovery.status.get` | `okta.api.disasterRecovery.status.get` | `read` | Retrieve the disaster recovery status for all domains. |
| `disasterRecovery.status.getByDomain` | `okta.api.disasterRecovery.status.getByDomain` | `read` | Retrieve the disaster recovery status for a domain. |
| `domains.certificate.upsert` | `okta.api.domains.certificate.upsert` | `write` | Upsert the custom domain's certificate. |
| `domains.create` | `okta.api.domains.create` | `write` | Create a custom domain. |
| `domains.delete` | `okta.api.domains.delete` | `destructive` | Delete a custom domain. |
| `domains.get` | `okta.api.domains.get` | `read` | Retrieve a custom domain. |
| `domains.list` | `okta.api.domains.list` | `read` | List all custom domains. |
| `domains.replace` | `okta.api.domains.replace` | `write` | Replace a custom domain's brand. |
| `domains.verify` | `okta.api.domains.verify` | `write` | Verify a custom domain. |
| `emailDomains.create` | `okta.api.emailDomains.create` | `destructive` | Create an email domain. |
| `emailDomains.delete` | `okta.api.emailDomains.delete` | `destructive` | Delete an email domain. |
| `emailDomains.get` | `okta.api.emailDomains.get` | `read` | Retrieve an email domain. |
| `emailDomains.list` | `okta.api.emailDomains.list` | `read` | List all email domains. |
| `emailDomains.replace` | `okta.api.emailDomains.replace` | `destructive` | Replace an email domain. |
| `emailDomains.verify` | `okta.api.emailDomains.verify` | `destructive` | Verify an email domain. |
| `emailServers.create` | `okta.api.emailServers.create` | `destructive` | Create a custom SMTP server. |
| `emailServers.delete` | `okta.api.emailServers.delete` | `destructive` | Delete an SMTP server configuration. |
| `emailServers.get` | `okta.api.emailServers.get` | `read` | Retrieve an SMTP server configuration. |
| `emailServers.list` | `okta.api.emailServers.list` | `read` | List all enrolled SMTP servers. |
| `emailServers.test` | `okta.api.emailServers.test` | `destructive` | Test an SMTP server configuration. |
| `emailServers.update` | `okta.api.emailServers.update` | `destructive` | Update an SMTP server configuration. |
| `eventHooks.activate` | `okta.api.eventHooks.activate` | `write` | Activate an event hook. |
| `eventHooks.create` | `okta.api.eventHooks.create` | `write` | Create an event hook. |
| `eventHooks.deactivate` | `okta.api.eventHooks.deactivate` | `destructive` | Deactivate an event hook. |
| `eventHooks.delete` | `okta.api.eventHooks.delete` | `destructive` | Delete an event hook. |
| `eventHooks.get` | `okta.api.eventHooks.get` | `read` | Retrieve an event hook. |
| `eventHooks.list` | `okta.api.eventHooks.list` | `read` | List all event hooks. |
| `eventHooks.replace` | `okta.api.eventHooks.replace` | `write` | Replace an event hook. |
| `eventHooks.verify` | `okta.api.eventHooks.verify` | `write` | Verify an event hook. |
| `features.dependencies.list` | `okta.api.features.dependencies.list` | `read` | List all dependencies. |
| `features.dependents.list` | `okta.api.features.dependents.list` | `read` | List all dependents (GET /api/v1/features/{featureId}/dependents). |
| `features.get` | `okta.api.features.get` | `read` | Retrieve a feature (GET /api/v1/features/{featureId}). |
| `features.list` | `okta.api.features.list` | `read` | List all features (GET /api/v1/features). |
| `features.update` | `okta.api.features.update` | `write` | Update a feature lifecycle. |
| `firstPartyAppSettings.get` | `okta.api.firstPartyAppSettings.get` | `read` | Retrieve the Okta application settings. |
| `firstPartyAppSettings.replace` | `okta.api.firstPartyAppSettings.replace` | `write` | Replace the Okta application settings. |
| `groups.apps.list` | `okta.api.groups.apps.list` | `read` | List all assigned apps. |
| `groups.create` | `okta.api.groups.create` | `write` | Add a group (POST /api/v1/groups). |
| `groups.delete` | `okta.api.groups.delete` | `destructive` | Delete a group (DELETE /api/v1/groups/{groupId}). |
| `groups.get` | `okta.api.groups.get` | `read` | Retrieve a group (GET /api/v1/groups/{groupId}). |
| `groups.list` | `okta.api.groups.list` | `read` | List all groups (GET /api/v1/groups). |
| `groups.owners.assign` | `okta.api.groups.owners.assign` | `write` | Assign a group owner. |
| `groups.owners.delete` | `okta.api.groups.owners.delete` | `destructive` | Delete a group owner. |
| `groups.owners.list` | `okta.api.groups.owners.list` | `read` | List all group owners. |
| `groups.replace` | `okta.api.groups.replace` | `write` | Replace a group (PUT /api/v1/groups/{groupId}). |
| `groups.roles.assign` | `okta.api.groups.roles.assign` | `destructive` | Assign a role to a group. |
| `groups.roles.get` | `okta.api.groups.roles.get` | `read` | Retrieve a group role assignment. |
| `groups.roles.list` | `okta.api.groups.roles.list` | `read` | List all group role assignments. |
| `groups.roles.unassign` | `okta.api.groups.roles.unassign` | `destructive` | Unassign a group role. |
| `groups.rolesTargetsCatalogApps.assign` | `okta.api.groups.rolesTargetsCatalogApps.assign` | `destructive` | Assign a group role app target. |
| `groups.rolesTargetsCatalogApps.assignInstance` | `okta.api.groups.rolesTargetsCatalogApps.assignInstance` | `destructive` | Assign a group role app instance target. |
| `groups.rolesTargetsCatalogApps.list` | `okta.api.groups.rolesTargetsCatalogApps.list` | `read` | List all group role app targets. |
| `groups.rolesTargetsCatalogApps.unassign` | `okta.api.groups.rolesTargetsCatalogApps.unassign` | `destructive` | Unassign a group role app target. |
| `groups.rolesTargetsCatalogApps.unassignInstance` | `okta.api.groups.rolesTargetsCatalogApps.unassignInstance` | `destructive` | Unassign a group role app instance target. |
| `groups.rolesTargetsGroups.assign` | `okta.api.groups.rolesTargetsGroups.assign` | `destructive` | Assign a group role group target. |
| `groups.rolesTargetsGroups.list` | `okta.api.groups.rolesTargetsGroups.list` | `read` | List all group role group targets. |
| `groups.rolesTargetsGroups.unassign` | `okta.api.groups.rolesTargetsGroups.unassign` | `destructive` | Unassign a group role group target. |
| `groups.rules.activate` | `okta.api.groups.rules.activate` | `write` | Activate a group rule. |
| `groups.rules.create` | `okta.api.groups.rules.create` | `write` | Create a group rule (POST /api/v1/groups/rules). |
| `groups.rules.deactivate` | `okta.api.groups.rules.deactivate` | `destructive` | Deactivate a group rule. |
| `groups.rules.delete` | `okta.api.groups.rules.delete` | `destructive` | Delete a group rule (DELETE /api/v1/groups/rules/{groupRuleId}). |
| `groups.rules.get` | `okta.api.groups.rules.get` | `read` | Retrieve a group rule. |
| `groups.rules.list` | `okta.api.groups.rules.list` | `read` | List all group rules. |
| `groups.rules.replace` | `okta.api.groups.rules.replace` | `write` | Replace a group rule. |
| `groups.users.assign` | `okta.api.groups.users.assign` | `write` | Assign a user to a group. |
| `groups.users.list` | `okta.api.groups.users.list` | `read` | List all member users. |
| `groups.users.unassign` | `okta.api.groups.users.unassign` | `destructive` | Unassign a user from a group. |
| `hookKeys.create` | `okta.api.hookKeys.create` | `write` | Create a key (POST /api/v1/hook-keys). |
| `hookKeys.delete` | `okta.api.hookKeys.delete` | `destructive` | Delete a key (DELETE /api/v1/hook-keys/{id}). |
| `hookKeys.get` | `okta.api.hookKeys.get` | `read` | Retrieve a key by ID. |
| `hookKeys.list` | `okta.api.hookKeys.list` | `read` | List all keys (GET /api/v1/hook-keys). |
| `hookKeys.public.get` | `okta.api.hookKeys.public.get` | `read` | Retrieve a public key. |
| `hookKeys.replace` | `okta.api.hookKeys.replace` | `write` | Replace a key (PUT /api/v1/hook-keys/{id}). |
| `iam.assigneesUsers.list` | `okta.api.iam.assigneesUsers.list` | `read` | List all users with role assignments. |
| `iam.governance.optIn` | `okta.api.iam.governance.optIn` | `write` | Opt in the Admin Console to entitlement management. |
| `iam.governance.optOut` | `okta.api.iam.governance.optOut` | `write` | Opt out the Admin Console from entitlement management. |
| `iam.governanceBundles.create` | `okta.api.iam.governanceBundles.create` | `write` | Create a governance bundle. |
| `iam.governanceBundles.delete` | `okta.api.iam.governanceBundles.delete` | `destructive` | Delete a governance bundle. |
| `iam.governanceBundles.get` | `okta.api.iam.governanceBundles.get` | `read` | Retrieve a governance bundle. |
| `iam.governanceBundles.list` | `okta.api.iam.governanceBundles.list` | `read` | List all governance bundles. |
| `iam.governanceBundles.replace` | `okta.api.iam.governanceBundles.replace` | `write` | Replace a governance bundle. |
| `iam.governanceBundlesEntitlements.list` | `okta.api.iam.governanceBundlesEntitlements.list` | `read` | List all entitlements for a governance bundle. |
| `iam.governanceBundlesEntitlementsValues.list` | `okta.api.iam.governanceBundlesEntitlementsValues.list` | `read` | List all values for a governance bundle entitlement. |
| `iam.governanceOptIn.get` | `okta.api.iam.governanceOptIn.get` | `read` | Retrieve the Admin Console opt-in status. |
| `iam.resourceSets.create` | `okta.api.iam.resourceSets.create` | `write` | Create a resource set. |
| `iam.resourceSets.delete` | `okta.api.iam.resourceSets.delete` | `destructive` | Delete a resource set. |
| `iam.resourceSets.get` | `okta.api.iam.resourceSets.get` | `read` | Retrieve a resource set. |
| `iam.resourceSets.list` | `okta.api.iam.resourceSets.list` | `read` | List all resource sets. |
| `iam.resourceSets.replace` | `okta.api.iam.resourceSets.replace` | `write` | Replace a resource set. |
| `iam.resourceSetsBindings.create` | `okta.api.iam.resourceSetsBindings.create` | `destructive` | Create a role resource set binding. |
| `iam.resourceSetsBindings.delete` | `okta.api.iam.resourceSetsBindings.delete` | `destructive` | Delete a role resource set binding. |
| `iam.resourceSetsBindings.get` | `okta.api.iam.resourceSetsBindings.get` | `read` | Retrieve a role resource set binding. |
| `iam.resourceSetsBindings.list` | `okta.api.iam.resourceSetsBindings.list` | `read` | List all role resource set bindings. |
| `iam.resourceSetsBindingsMembers.create` | `okta.api.iam.resourceSetsBindingsMembers.create` | `destructive` | Add more role resource set binding members. |
| `iam.resourceSetsBindingsMembers.get` | `okta.api.iam.resourceSetsBindingsMembers.get` | `read` | Retrieve a role resource set binding member. |
| `iam.resourceSetsBindingsMembers.list` | `okta.api.iam.resourceSetsBindingsMembers.list` | `read` | List all role resource set binding members. |
| `iam.resourceSetsBindingsMembers.unassign` | `okta.api.iam.resourceSetsBindingsMembers.unassign` | `destructive` | Unassign a role resource set binding member. |
| `iam.resourceSetsResources.addMany` | `okta.api.iam.resourceSetsResources.addMany` | `write` | Add more resources to a resource set. |
| `iam.resourceSetsResources.create` | `okta.api.iam.resourceSetsResources.create` | `write` | Add a resource set resource with conditions. |
| `iam.resourceSetsResources.delete` | `okta.api.iam.resourceSetsResources.delete` | `destructive` | Delete a resource set resource. |
| `iam.resourceSetsResources.get` | `okta.api.iam.resourceSetsResources.get` | `read` | Retrieve a resource set resource. |
| `iam.resourceSetsResources.list` | `okta.api.iam.resourceSetsResources.list` | `read` | List all resource set resources. |
| `iam.resourceSetsResources.replace` | `okta.api.iam.resourceSetsResources.replace` | `write` | Replace the resource set resource conditions. |
| `iam.roles.create` | `okta.api.iam.roles.create` | `destructive` | Create a custom role. |
| `iam.roles.delete` | `okta.api.iam.roles.delete` | `destructive` | Delete a custom role. |
| `iam.roles.get` | `okta.api.iam.roles.get` | `read` | Retrieve a role (GET /api/v1/iam/roles/{roleIdOrLabel}). |
| `iam.roles.list` | `okta.api.iam.roles.list` | `read` | List all custom roles. |
| `iam.roles.replace` | `okta.api.iam.roles.replace` | `destructive` | Replace a custom role. |
| `iam.rolesPermissions.create` | `okta.api.iam.rolesPermissions.create` | `destructive` | Create a custom role permission. |
| `iam.rolesPermissions.delete` | `okta.api.iam.rolesPermissions.delete` | `destructive` | Delete a custom role permission. |
| `iam.rolesPermissions.get` | `okta.api.iam.rolesPermissions.get` | `read` | Retrieve a custom role permission. |
| `iam.rolesPermissions.list` | `okta.api.iam.rolesPermissions.list` | `read` | List all custom role permissions. |
| `iam.rolesPermissions.replace` | `okta.api.iam.rolesPermissions.replace` | `destructive` | Replace a custom role permission. |
| `identityProviders.activate` | `okta.api.identityProviders.activate` | `write` | Activate an IdP (POST /api/v1/idps/{idpId}/lifecycle/activate). |
| `identityProviders.create` | `okta.api.identityProviders.create` | `destructive` | Create an IdP (POST /api/v1/idps). |
| `identityProviders.credentialsCsrs.generate` | `okta.api.identityProviders.credentialsCsrs.generate` | `write` | Generate a certificate signing request. |
| `identityProviders.credentialsCsrs.get` | `okta.api.identityProviders.credentialsCsrs.get` | `read` | Retrieve a certificate signing request. |
| `identityProviders.credentialsCsrs.list` | `okta.api.identityProviders.credentialsCsrs.list` | `read` | List all certificate signing requests. |
| `identityProviders.credentialsCsrs.publish` | `okta.api.identityProviders.credentialsCsrs.publish` | `destructive` | Publish a certificate signing request. |
| `identityProviders.credentialsCsrs.revoke` | `okta.api.identityProviders.credentialsCsrs.revoke` | `destructive` | Revoke a certificate signing request. |
| `identityProviders.credentialsKeys.clone` | `okta.api.identityProviders.credentialsKeys.clone` | `destructive` | Clone a signing key credential for IdP. |
| `identityProviders.credentialsKeys.create` | `okta.api.identityProviders.credentialsKeys.create` | `destructive` | Create an IdP key credential. |
| `identityProviders.credentialsKeys.delete` | `okta.api.identityProviders.credentialsKeys.delete` | `destructive` | Delete an IdP key credential. |
| `identityProviders.credentialsKeys.generate` | `okta.api.identityProviders.credentialsKeys.generate` | `destructive` | Generate a new signing key credential for IdP. |
| `identityProviders.credentialsKeys.get` | `okta.api.identityProviders.credentialsKeys.get` | `read` | Retrieve a signing key credential for IdP. |
| `identityProviders.credentialsKeys.list` | `okta.api.identityProviders.credentialsKeys.list` | `read` | List all signing key credentials for IdP. |
| `identityProviders.credentialsKeys.replace` | `okta.api.identityProviders.credentialsKeys.replace` | `destructive` | Replace an IdP key credential. |
| `identityProviders.credentialsKeysActive.list` | `okta.api.identityProviders.credentialsKeysActive.list` | `read` | List the active signing key credential for IdP. |
| `identityProviders.deactivate` | `okta.api.identityProviders.deactivate` | `destructive` | Deactivate an IdP (POST /api/v1/idps/{idpId}/lifecycle/deactivate). |
| `identityProviders.delete` | `okta.api.identityProviders.delete` | `destructive` | Delete an IdP (DELETE /api/v1/idps/{idpId}). |
| `identityProviders.get` | `okta.api.identityProviders.get` | `read` | Retrieve an IdP (GET /api/v1/idps/{idpId}). |
| `identityProviders.list` | `okta.api.identityProviders.list` | `read` | List all IdPs (GET /api/v1/idps). |
| `identityProviders.orgCredentialKeys.get` | `okta.api.identityProviders.orgCredentialKeys.get` | `read` | Retrieve an IdP key credential. |
| `identityProviders.orgCredentialKeys.list` | `okta.api.identityProviders.orgCredentialKeys.list` | `read` | List all IdP key credentials. |
| `identityProviders.replace` | `okta.api.identityProviders.replace` | `destructive` | Replace an IdP (PUT /api/v1/idps/{idpId}). |
| `identityProviders.users.get` | `okta.api.identityProviders.users.get` | `read` | Retrieve a user for IdP. |
| `identityProviders.users.link` | `okta.api.identityProviders.users.link` | `write` | Link a user to IdP (POST /api/v1/idps/{idpId}/users/{userId}). |
| `identityProviders.users.list` | `okta.api.identityProviders.users.list` | `read` | List all users for IdP. |
| `identityProviders.users.unlink` | `okta.api.identityProviders.users.unlink` | `destructive` | Unlink a user from IdP. |
| `identityProviders.usersCredentialsTokens.revealAll` | `okta.api.identityProviders.usersCredentialsTokens.revealAll` | `destructive` | List all tokens from OIDC IdP. |
| `identitySources.groups.create` | `okta.api.identitySources.groups.create` | `write` | Create an identity source group. |
| `identitySources.groups.delete` | `okta.api.identitySources.groups.delete` | `destructive` | Delete an identity source group. |
| `identitySources.groups.get` | `okta.api.identitySources.groups.get` | `read` | Retrieve an identity source group. |
| `identitySources.groups.update` | `okta.api.identitySources.groups.update` | `write` | Update an identity source group. |
| `identitySources.groupsMembership.create` | `okta.api.identitySources.groupsMembership.create` | `write` | Create the memberships for the given identity source group. |
| `identitySources.groupsMembership.delete` | `okta.api.identitySources.groupsMembership.delete` | `destructive` | Delete the memberships for the specified identity source group. |
| `identitySources.groupsMembership.get` | `okta.api.identitySources.groupsMembership.get` | `read` | Retrieve the memberships for the given identity source group. |
| `identitySources.sessions.create` | `okta.api.identitySources.sessions.create` | `destructive` | Create an identity source session. |
| `identitySources.sessions.get` | `okta.api.identitySources.sessions.get` | `read` | Retrieve an identity source session. |
| `identitySources.sessions.startImport` | `okta.api.identitySources.sessions.startImport` | `write` | Start the import from the identity source. |
| `identitySources.sessionsBulkDelete.upload` | `okta.api.identitySources.sessionsBulkDelete.upload` | `destructive` | Upload the data to be deleted in Okta. |
| `identitySources.sessionsBulkGroupMembershipsDelete.upload` | `okta.api.identitySources.sessionsBulkGroupMembershipsDelete.upload` | `destructive` | Upload the group memberships to be deleted in Okta. |
| `identitySources.sessionsBulkGroupMembershipsUpsert.upload` | `okta.api.identitySources.sessionsBulkGroupMembershipsUpsert.upload` | `write` | Upload the group memberships to be upserted in Okta. |
| `identitySources.sessionsBulkGroupsDelete.upload` | `okta.api.identitySources.sessionsBulkGroupsDelete.upload` | `destructive` | Upload the group external IDs to be deleted in Okta. |
| `identitySources.sessionsBulkGroupsUpsert.upload` | `okta.api.identitySources.sessionsBulkGroupsUpsert.upload` | `write` | Upload the group profiles without memberships to be upserted in Okta. |
| `identitySources.sessionsBulkUpsert.upload` | `okta.api.identitySources.sessionsBulkUpsert.upload` | `write` | Upload the data to be upserted in Okta. |
| `identitySources.users.create` | `okta.api.identitySources.users.create` | `write` | Create an identity source user. |
| `identitySources.users.delete` | `okta.api.identitySources.users.delete` | `destructive` | Delete an identity source user. |
| `identitySources.users.get` | `okta.api.identitySources.users.get` | `read` | Retrieve an identity source user. |
| `identitySources.users.replace` | `okta.api.identitySources.users.replace` | `write` | Replace an existing identity source user. |
| `identitySources.users.update` | `okta.api.identitySources.users.update` | `write` | Update an identity source user. |
| `inlineHooks.activate` | `okta.api.inlineHooks.activate` | `write` | Activate an inline hook. |
| `inlineHooks.create` | `okta.api.inlineHooks.create` | `write` | Create an inline hook. |
| `inlineHooks.deactivate` | `okta.api.inlineHooks.deactivate` | `destructive` | Deactivate an inline hook. |
| `inlineHooks.delete` | `okta.api.inlineHooks.delete` | `destructive` | Delete an inline hook. |
| `inlineHooks.execute` | `okta.api.inlineHooks.execute` | `write` | Execute an inline hook. |
| `inlineHooks.get` | `okta.api.inlineHooks.get` | `read` | Retrieve an inline hook. |
| `inlineHooks.list` | `okta.api.inlineHooks.list` | `read` | List all inline hooks. |
| `inlineHooks.replace` | `okta.api.inlineHooks.replace` | `write` | Replace an inline hook. |
| `inlineHooks.update` | `okta.api.inlineHooks.update` | `write` | Update an inline hook. |
| `logStreams.activate` | `okta.api.logStreams.activate` | `write` | Activate a log stream. |
| `logStreams.create` | `okta.api.logStreams.create` | `write` | Create a log stream (POST /api/v1/logStreams). |
| `logStreams.deactivate` | `okta.api.logStreams.deactivate` | `destructive` | Deactivate a log stream. |
| `logStreams.delete` | `okta.api.logStreams.delete` | `destructive` | Delete a log stream (DELETE /api/v1/logStreams/{logStreamId}). |
| `logStreams.get` | `okta.api.logStreams.get` | `read` | Retrieve a log stream. |
| `logStreams.list` | `okta.api.logStreams.list` | `read` | List all log streams. |
| `logStreams.replace` | `okta.api.logStreams.replace` | `write` | Replace a log stream. |
| `mappings.get` | `okta.api.mappings.get` | `read` | Retrieve a profile mapping. |
| `mappings.list` | `okta.api.mappings.list` | `read` | List all profile mappings. |
| `mappings.update` | `okta.api.mappings.update` | `write` | Update a profile mapping. |
| `meta.schemasAppsDefault.get` | `okta.api.meta.schemasAppsDefault.get` | `read` | Retrieve the default app user schema for an app. |
| `meta.schemasAppsDefault.update` | `okta.api.meta.schemasAppsDefault.update` | `write` | Update the app user profile schema for an app. |
| `meta.schemasGroupDefault.get` | `okta.api.meta.schemasGroupDefault.get` | `read` | Retrieve the default group schema. |
| `meta.schemasGroupDefault.update` | `okta.api.meta.schemasGroupDefault.update` | `write` | Update the group profile schema. |
| `meta.schemasLogStream.get` | `okta.api.meta.schemasLogStream.get` | `read` | Retrieve the log stream schema for the schema type. |
| `meta.schemasLogStream.list` | `okta.api.meta.schemasLogStream.list` | `read` | List the log stream schemas. |
| `meta.schemasUser.get` | `okta.api.meta.schemasUser.get` | `read` | Retrieve a user schema. |
| `meta.schemasUser.update` | `okta.api.meta.schemasUser.update` | `write` | Update a user schema. |
| `meta.schemasUserLinkedObjects.create` | `okta.api.meta.schemasUserLinkedObjects.create` | `write` | Create a linked object definition. |
| `meta.schemasUserLinkedObjects.delete` | `okta.api.meta.schemasUserLinkedObjects.delete` | `destructive` | Delete a linked object definition. |
| `meta.schemasUserLinkedObjects.get` | `okta.api.meta.schemasUserLinkedObjects.get` | `read` | Retrieve a linked object definition. |
| `meta.schemasUserLinkedObjects.list` | `okta.api.meta.schemasUserLinkedObjects.list` | `read` | List all linked object definitions. |
| `meta.typesUser.create` | `okta.api.meta.typesUser.create` | `write` | Create a user type (POST /api/v1/meta/types/user). |
| `meta.typesUser.delete` | `okta.api.meta.typesUser.delete` | `destructive` | Delete a user type (DELETE /api/v1/meta/types/user/{typeId}). |
| `meta.typesUser.get` | `okta.api.meta.typesUser.get` | `read` | Retrieve a user type. |
| `meta.typesUser.list` | `okta.api.meta.typesUser.list` | `read` | List all user types (GET /api/v1/meta/types/user). |
| `meta.typesUser.replace` | `okta.api.meta.typesUser.replace` | `write` | Replace a user type (PUT /api/v1/meta/types/user/{typeId}). |
| `meta.typesUser.update` | `okta.api.meta.typesUser.update` | `write` | Update a user type (POST /api/v1/meta/types/user/{typeId}). |
| `meta.uischemas.create` | `okta.api.meta.uischemas.create` | `write` | Create a UI schema (POST /api/v1/meta/uischemas). |
| `meta.uischemas.delete` | `okta.api.meta.uischemas.delete` | `destructive` | Delete a UI schema (DELETE /api/v1/meta/uischemas/{id}). |
| `meta.uischemas.get` | `okta.api.meta.uischemas.get` | `read` | Retrieve a UI schema. |
| `meta.uischemas.list` | `okta.api.meta.uischemas.list` | `read` | List all UI schemas (GET /api/v1/meta/uischemas). |
| `meta.uischemas.replace` | `okta.api.meta.uischemas.replace` | `write` | Replace a UI schema (PUT /api/v1/meta/uischemas/{id}). |
| `networkZones.activate` | `okta.api.networkZones.activate` | `write` | Activate a network zone. |
| `networkZones.create` | `okta.api.networkZones.create` | `write` | Create a network zone. |
| `networkZones.deactivate` | `okta.api.networkZones.deactivate` | `destructive` | Deactivate a network zone. |
| `networkZones.delete` | `okta.api.networkZones.delete` | `destructive` | Delete a network zone. |
| `networkZones.get` | `okta.api.networkZones.get` | `read` | Retrieve a network zone. |
| `networkZones.list` | `okta.api.networkZones.list` | `read` | List all network zones. |
| `networkZones.replace` | `okta.api.networkZones.replace` | `write` | Replace a network zone. |
| `oktaServiceAccounts.create` | `okta.api.oktaServiceAccounts.create` | `write` | Create an Okta managed user account. |
| `oktaServiceAccounts.delete` | `okta.api.oktaServiceAccounts.delete` | `destructive` | Delete an Okta managed user account. |
| `oktaServiceAccounts.get` | `okta.api.oktaServiceAccounts.get` | `read` | Retrieve an Okta managed user account. |
| `oktaServiceAccounts.list` | `okta.api.oktaServiceAccounts.list` | `read` | List all Okta managed user accounts. |
| `oktaServiceAccounts.update` | `okta.api.oktaServiceAccounts.update` | `write` | Update an Okta managed user account. |
| `org.captcha.delete` | `okta.api.org.captcha.delete` | `destructive` | Delete the org-wide CAPTCHA settings. |
| `org.captcha.get` | `okta.api.org.captcha.get` | `read` | Retrieve the org-wide CAPTCHA settings. |
| `org.captcha.replace` | `okta.api.org.captcha.replace` | `write` | Replace the org-wide CAPTCHA settings. |
| `org.contacts.get` | `okta.api.org.contacts.get` | `read` | Retrieve the contact type user. |
| `org.contacts.list` | `okta.api.org.contacts.list` | `read` | List all org contact types. |
| `org.contacts.replace` | `okta.api.org.contacts.replace` | `write` | Replace the contact type user. |
| `org.emailBouncesRemoveList.createMany` | `okta.api.org.emailBouncesRemoveList.createMany` | `destructive` | Remove bounced emails. |
| `org.factorsYubikeyTokenTokens.get` | `okta.api.org.factorsYubikeyTokenTokens.get` | `read` | Retrieve a YubiKey OTP token. |
| `org.factorsYubikeyTokenTokens.list` | `okta.api.org.factorsYubikeyTokenTokens.list` | `read` | List all YubiKey OTP tokens. |
| `org.factorsYubikeyTokenTokens.upload` | `okta.api.org.factorsYubikeyTokenTokens.upload` | `destructive` | Upload a YubiKey OTP seed. |
| `org.get` | `okta.api.org.get` | `read` | Retrieve the Org general settings. |
| `org.orgSettingsThirdPartyAdminSetting.get` | `okta.api.org.orgSettingsThirdPartyAdminSetting.get` | `read` | Retrieve the org third-party admin setting. |
| `org.orgSettingsThirdPartyAdminSetting.update` | `okta.api.org.orgSettingsThirdPartyAdminSetting.update` | `write` | Update the org third-party admin setting. |
| `org.preferences.get` | `okta.api.org.preferences.get` | `read` | Retrieve the org preferences. |
| `org.preferencesHideEndUserFooter.set` | `okta.api.org.preferencesHideEndUserFooter.set` | `write` | Set the hide dashboard footer preference. |
| `org.preferencesShowEndUserFooter.set` | `okta.api.org.preferencesShowEndUserFooter.set` | `write` | Set the show dashboard footer preference. |
| `org.privacyAerial.get` | `okta.api.org.privacyAerial.get` | `read` | Retrieve Okta Aerial consent for your org. |
| `org.privacyAerial.grant` | `okta.api.org.privacyAerial.grant` | `write` | Grant Okta Aerial access to your org. |
| `org.privacyAerial.revoke` | `okta.api.org.privacyAerial.revoke` | `destructive` | Revoke Okta Aerial access to your org. |
| `org.privacyOktaCommunication.get` | `okta.api.org.privacyOktaCommunication.get` | `read` | Retrieve the Okta communication settings. |
| `org.privacyOktaCommunication.optIn` | `okta.api.org.privacyOktaCommunication.optIn` | `write` | Opt in to Okta user communication emails. |
| `org.privacyOktaCommunication.optOut` | `okta.api.org.privacyOktaCommunication.optOut` | `write` | Opt out of Okta user communication emails. |
| `org.privacyOktaSupport.get` | `okta.api.org.privacyOktaSupport.get` | `read` | Retrieve the Okta Support settings. |
| `org.privacyOktaSupportCases.list` | `okta.api.org.privacyOktaSupportCases.list` | `read` | List all Okta Support cases. |
| `org.privacyOktaSupportCases.update` | `okta.api.org.privacyOktaSupportCases.update` | `write` | Update an Okta Support case. |
| `org.replace` | `okta.api.org.replace` | `write` | Replace the Org general settings. |
| `org.settingsAutoAssignAdminAppSetting.get` | `okta.api.org.settingsAutoAssignAdminAppSetting.get` | `read` | Retrieve the Okta Admin Console assignment setting. |
| `org.settingsAutoAssignAdminAppSetting.update` | `okta.api.org.settingsAutoAssignAdminAppSetting.update` | `write` | Update the Okta Admin Console assignment setting. |
| `org.settingsClientPrivilegesSetting.assign` | `okta.api.org.settingsClientPrivilegesSetting.assign` | `destructive` | Assign the default public client app role setting. |
| `org.settingsClientPrivilegesSetting.get` | `okta.api.org.settingsClientPrivilegesSetting.get` | `read` | Retrieve the default public client app role setting. |
| `org.update` | `okta.api.org.update` | `write` | Update the Org general settings. |
| `orgs.create` | `okta.api.orgs.create` | `write` | Create an org (POST /api/v1/orgs). |
| `policies.activate` | `okta.api.policies.activate` | `destructive` | Activate a policy (POST /api/v1/policies/{policyId}/lifecycle/activate). |
| `policies.clone` | `okta.api.policies.clone` | `destructive` | Clone an existing policy. |
| `policies.create` | `okta.api.policies.create` | `destructive` | Create a policy (POST /api/v1/policies). |
| `policies.deactivate` | `okta.api.policies.deactivate` | `destructive` | Deactivate a policy (POST /api/v1/policies/{policyId}/lifecycle/deactivate). |
| `policies.delete` | `okta.api.policies.delete` | `destructive` | Delete a policy (DELETE /api/v1/policies/{policyId}). |
| `policies.get` | `okta.api.policies.get` | `read` | Retrieve a policy (GET /api/v1/policies/{policyId}). |
| `policies.list` | `okta.api.policies.list` | `read` | List all policies (GET /api/v1/policies). |
| `policies.mappings.delete` | `okta.api.policies.mappings.delete` | `destructive` | Delete a policy resource mapping. |
| `policies.mappings.get` | `okta.api.policies.mappings.get` | `read` | Retrieve a policy resource mapping. |
| `policies.mappings.list` | `okta.api.policies.mappings.list` | `read` | List all resources mapped to a policy. |
| `policies.mappings.map` | `okta.api.policies.mappings.map` | `destructive` | Map a resource to a policy. |
| `policies.replace` | `okta.api.policies.replace` | `destructive` | Replace a policy (PUT /api/v1/policies/{policyId}). |
| `policies.rules.activate` | `okta.api.policies.rules.activate` | `destructive` | Activate a policy rule. |
| `policies.rules.create` | `okta.api.policies.rules.create` | `destructive` | Create a policy rule. |
| `policies.rules.deactivate` | `okta.api.policies.rules.deactivate` | `destructive` | Deactivate a policy rule. |
| `policies.rules.delete` | `okta.api.policies.rules.delete` | `destructive` | Delete a policy rule. |
| `policies.rules.get` | `okta.api.policies.rules.get` | `read` | Retrieve a policy rule. |
| `policies.rules.list` | `okta.api.policies.rules.list` | `read` | List all policy rules. |
| `policies.rules.replace` | `okta.api.policies.rules.replace` | `destructive` | Replace a policy rule. |
| `policies.simulate.create` | `okta.api.policies.simulate.create` | `destructive` | Create a policy simulation. |
| `principalRateLimits.create` | `okta.api.principalRateLimits.create` | `write` | Create a principal rate limit. |
| `principalRateLimits.get` | `okta.api.principalRateLimits.get` | `read` | Retrieve a principal rate limit. |
| `principalRateLimits.list` | `okta.api.principalRateLimits.list` | `read` | List all principal rate limits. |
| `principalRateLimits.replace` | `okta.api.principalRateLimits.replace` | `write` | Replace a principal rate limit. |
| `pushProviders.create` | `okta.api.pushProviders.create` | `write` | Create a push provider. |
| `pushProviders.delete` | `okta.api.pushProviders.delete` | `destructive` | Delete a push provider. |
| `pushProviders.get` | `okta.api.pushProviders.get` | `read` | Retrieve a push provider. |
| `pushProviders.list` | `okta.api.pushProviders.list` | `read` | List all push providers. |
| `pushProviders.replace` | `okta.api.pushProviders.replace` | `write` | Replace a push provider. |
| `rateLimitSettings.adminNotifications.get` | `okta.api.rateLimitSettings.adminNotifications.get` | `read` | Retrieve the rate limit admin notification settings. |
| `rateLimitSettings.adminNotifications.replace` | `okta.api.rateLimitSettings.adminNotifications.replace` | `write` | Replace the rate limit admin notification settings. |
| `rateLimitSettings.perClient.get` | `okta.api.rateLimitSettings.perClient.get` | `read` | Retrieve the per-client rate limit settings. |
| `rateLimitSettings.perClient.replace` | `okta.api.rateLimitSettings.perClient.replace` | `write` | Replace the per-client rate limit settings. |
| `rateLimitSettings.warningThreshold.get` | `okta.api.rateLimitSettings.warningThreshold.get` | `read` | Retrieve the rate limit warning threshold percentage. |
| `rateLimitSettings.warningThreshold.replace` | `okta.api.rateLimitSettings.warningThreshold.replace` | `write` | Replace the rate limit warning threshold percentage. |
| `realmAssignments.activate` | `okta.api.realmAssignments.activate` | `write` | Activate a realm assignment. |
| `realmAssignments.create` | `okta.api.realmAssignments.create` | `write` | Create a realm assignment. |
| `realmAssignments.deactivate` | `okta.api.realmAssignments.deactivate` | `destructive` | Deactivate a realm assignment. |
| `realmAssignments.delete` | `okta.api.realmAssignments.delete` | `destructive` | Delete a realm assignment. |
| `realmAssignments.get` | `okta.api.realmAssignments.get` | `read` | Retrieve a realm assignment. |
| `realmAssignments.list` | `okta.api.realmAssignments.list` | `read` | List all realm assignments. |
| `realmAssignments.operations.execute` | `okta.api.realmAssignments.operations.execute` | `write` | Execute a realm assignment. |
| `realmAssignments.operations.list` | `okta.api.realmAssignments.operations.list` | `read` | List all realm assignment operations. |
| `realmAssignments.replace` | `okta.api.realmAssignments.replace` | `write` | Replace a realm assignment. |
| `realms.create` | `okta.api.realms.create` | `write` | Create a realm (POST /api/v1/realms). |
| `realms.delete` | `okta.api.realms.delete` | `destructive` | Delete a realm (DELETE /api/v1/realms/{realmId}). |
| `realms.get` | `okta.api.realms.get` | `read` | Retrieve a realm (GET /api/v1/realms/{realmId}). |
| `realms.list` | `okta.api.realms.list` | `read` | List all realms (GET /api/v1/realms). |
| `realms.replace` | `okta.api.realms.replace` | `write` | Replace the realm profile. |
| `roles.subscriptions.get` | `okta.api.roles.subscriptions.get` | `read` | Retrieve a subscription for a role. |
| `roles.subscriptions.list` | `okta.api.roles.subscriptions.list` | `read` | List all subscriptions for a role. |
| `roles.subscriptions.subscribe` | `okta.api.roles.subscriptions.subscribe` | `destructive` | Subscribe a role to a specific notification type. |
| `roles.subscriptions.unsubscribe` | `okta.api.roles.subscriptions.unsubscribe` | `destructive` | Unsubscribe a role from a specific notification type. |
| `securityEvents.publish` | `okta.api.securityEvents.publish` | `destructive` | Publish a security event token. |
| `securityEventsProviders.activate` | `okta.api.securityEventsProviders.activate` | `write` | Activate a security events provider. |
| `securityEventsProviders.create` | `okta.api.securityEventsProviders.create` | `write` | Create a security events provider. |
| `securityEventsProviders.deactivate` | `okta.api.securityEventsProviders.deactivate` | `destructive` | Deactivate a security events provider. |
| `securityEventsProviders.delete` | `okta.api.securityEventsProviders.delete` | `destructive` | Delete a security events provider. |
| `securityEventsProviders.get` | `okta.api.securityEventsProviders.get` | `read` | Retrieve the security events provider. |
| `securityEventsProviders.list` | `okta.api.securityEventsProviders.list` | `read` | List all security events providers. |
| `securityEventsProviders.replace` | `okta.api.securityEventsProviders.replace` | `write` | Replace a security events provider. |
| `serviceAccounts.create` | `okta.api.serviceAccounts.create` | `write` | Create an app service account. |
| `serviceAccounts.delete` | `okta.api.serviceAccounts.delete` | `destructive` | Delete an app service account. |
| `serviceAccounts.get` | `okta.api.serviceAccounts.get` | `read` | Retrieve an app service account. |
| `serviceAccounts.list` | `okta.api.serviceAccounts.list` | `read` | List all app service accounts. |
| `serviceAccounts.update` | `okta.api.serviceAccounts.update` | `write` | Update an existing app service account. |
| `sessions.get` | `okta.api.sessions.get` | `read` | Retrieve a session (GET /api/v1/sessions/{sessionId}). |
| `sessions.refresh` | `okta.api.sessions.refresh` | `destructive` | Refresh a session (POST /api/v1/sessions/{sessionId}/lifecycle/refresh). |
| `sessions.revoke` | `okta.api.sessions.revoke` | `destructive` | Revoke a session (DELETE /api/v1/sessions/{sessionId}). |
| `ssf.stream.create` | `okta.api.ssf.stream.create` | `write` | Create an SSF stream. |
| `ssf.stream.delete` | `okta.api.ssf.stream.delete` | `destructive` | Delete an SSF stream. |
| `ssf.stream.list` | `okta.api.ssf.stream.list` | `read` | Retrieve the SSF stream configuration(s). |
| `ssf.stream.replace` | `okta.api.ssf.stream.replace` | `write` | Replace an SSF stream. |
| `ssf.stream.update` | `okta.api.ssf.stream.update` | `write` | Update an SSF stream. |
| `ssf.streamStatus.get` | `okta.api.ssf.streamStatus.get` | `read` | Retrieve the SSF stream status. |
| `ssf.streamVerification.verify` | `okta.api.ssf.streamVerification.verify` | `write` | Verify an SSF stream. |
| `systemLog.list` | `okta.api.systemLog.list` | `read` | List all System Log events. |
| `telephonyProviders.activate` | `okta.api.telephonyProviders.activate` | `destructive` | Activate a custom telephony provider. |
| `telephonyProviders.create` | `okta.api.telephonyProviders.create` | `destructive` | Create a custom telephony provider. |
| `telephonyProviders.deactivate` | `okta.api.telephonyProviders.deactivate` | `destructive` | Deactivate a custom telephony provider. |
| `telephonyProviders.delete` | `okta.api.telephonyProviders.delete` | `destructive` | Delete a custom telephony provider. |
| `telephonyProviders.get` | `okta.api.telephonyProviders.get` | `read` | Retrieve a custom telephony provider. |
| `telephonyProviders.list` | `okta.api.telephonyProviders.list` | `read` | List all custom telephony providers. |
| `telephonyProviders.setAsPrimary` | `okta.api.telephonyProviders.setAsPrimary` | `destructive` | Set a custom telephony provider as a primary telephony provider. |
| `telephonyProviders.test.send` | `okta.api.telephonyProviders.test.send` | `destructive` | Send a test message from a custom telephony provider. |
| `telephonyProviders.update` | `okta.api.telephonyProviders.update` | `destructive` | Update a custom telephony provider credential. |
| `templates.sms.create` | `okta.api.templates.sms.create` | `write` | Create an SMS template. |
| `templates.sms.delete` | `okta.api.templates.sms.delete` | `destructive` | Delete an SMS template. |
| `templates.sms.get` | `okta.api.templates.sms.get` | `read` | Retrieve an SMS template. |
| `templates.sms.list` | `okta.api.templates.sms.list` | `read` | List all SMS templates. |
| `templates.sms.replace` | `okta.api.templates.sms.replace` | `write` | Replace an SMS template. |
| `templates.sms.update` | `okta.api.templates.sms.update` | `write` | Update an SMS template. |
| `threats.configuration.get` | `okta.api.threats.configuration.get` | `read` | Retrieve the ThreatInsight configuration. |
| `threats.configuration.update` | `okta.api.threats.configuration.update` | `write` | Update the ThreatInsight configuration. |
| `trustedOrigins.activate` | `okta.api.trustedOrigins.activate` | `destructive` | Activate a trusted origin. |
| `trustedOrigins.create` | `okta.api.trustedOrigins.create` | `destructive` | Create a trusted origin. |
| `trustedOrigins.deactivate` | `okta.api.trustedOrigins.deactivate` | `destructive` | Deactivate a trusted origin. |
| `trustedOrigins.delete` | `okta.api.trustedOrigins.delete` | `destructive` | Delete a trusted origin. |
| `trustedOrigins.get` | `okta.api.trustedOrigins.get` | `read` | Retrieve a trusted origin. |
| `trustedOrigins.list` | `okta.api.trustedOrigins.list` | `read` | List all trusted origins. |
| `trustedOrigins.replace` | `okta.api.trustedOrigins.replace` | `destructive` | Replace a trusted origin. |
| `userLockoutSettings.get` | `okta.api.userLockoutSettings.get` | `read` | Retrieve the user lockout settings. |
| `userLockoutSettings.replace` | `okta.api.userLockoutSettings.replace` | `write` | Replace the user lockout settings. |
| `users.activate` | `okta.api.users.activate` | `destructive` | Activate a user (POST /api/v1/users/{id}/lifecycle/activate). |
| `users.appLinks.list` | `okta.api.users.appLinks.list` | `read` | List all assigned app links. |
| `users.authenticatorEnrollments.delete` | `okta.api.users.authenticatorEnrollments.delete` | `destructive` | Delete an authenticator enrollment. |
| `users.authenticatorEnrollments.get` | `okta.api.users.authenticatorEnrollments.get` | `read` | Retrieve an authenticator enrollment. |
| `users.authenticatorEnrollments.list` | `okta.api.users.authenticatorEnrollments.list` | `read` | List all authenticator enrollments. |
| `users.authenticatorEnrollmentsPhone.create` | `okta.api.users.authenticatorEnrollmentsPhone.create` | `write` | Create an auto-activated Phone authenticator enrollment. |
| `users.authenticatorEnrollmentsTac.create` | `okta.api.users.authenticatorEnrollmentsTac.create` | `write` | Create an auto-activated TAC authenticator enrollment. |
| `users.blocks.list` | `okta.api.users.blocks.list` | `read` | List all user blocks. |
| `users.classification.get` | `okta.api.users.classification.get` | `read` | Retrieve a user's classification. |
| `users.classification.replace` | `okta.api.users.classification.replace` | `write` | Replace the user's classification. |
| `users.clients.list` | `okta.api.users.clients.list` | `read` | List all clients (GET /api/v1/users/{userId}/clients). |
| `users.clientsGrants.deleteAll` | `okta.api.users.clientsGrants.deleteAll` | `destructive` | Revoke all grants for a client. |
| `users.clientsGrants.list` | `okta.api.users.clientsGrants.list` | `read` | List all grants for a client. |
| `users.clientsTokens.deleteAll` | `okta.api.users.clientsTokens.deleteAll` | `destructive` | Revoke all refresh tokens for a client. |
| `users.clientsTokens.get` | `okta.api.users.clientsTokens.get` | `read` | Retrieve a refresh token for a client. |
| `users.clientsTokens.list` | `okta.api.users.clientsTokens.list` | `read` | List all refresh tokens for a client. |
| `users.clientsTokens.revoke` | `okta.api.users.clientsTokens.revoke` | `destructive` | Revoke a token for a client. |
| `users.create` | `okta.api.users.create` | `destructive` | Create a user (POST /api/v1/users). |
| `users.credentials.changePassword` | `okta.api.users.credentials.changePassword` | `destructive` | Update password (POST /api/v1/users/{userId}/credentials/change_password). |
| `users.credentials.changeRecoveryQuestion` | `okta.api.users.credentials.changeRecoveryQuestion` | `write` | Update recovery question. |
| `users.credentialsForgotPassword.recover` | `okta.api.users.credentialsForgotPassword.recover` | `destructive` | Start forgot password flow. |
| `users.credentialsForgotPasswordRecoveryQuestion.recover` | `okta.api.users.credentialsForgotPasswordRecoveryQuestion.recover` | `destructive` | Reset password with recovery question. |
| `users.deactivate` | `okta.api.users.deactivate` | `destructive` | Deactivate a user (POST /api/v1/users/{id}/lifecycle/deactivate). |
| `users.delete` | `okta.api.users.delete` | `destructive` | Delete a user (DELETE /api/v1/users/{id}). |
| `users.devices.list` | `okta.api.users.devices.list` | `read` | List all devices for an enrolled user. |
| `users.expirePassword` | `okta.api.users.expirePassword` | `destructive` | Expire the password (POST /api/v1/users/{id}/lifecycle/expire_password). |
| `users.expirePasswordWithTempPassword` | `okta.api.users.expirePasswordWithTempPassword` | `destructive` | Expire the password with a temporary password. |
| `users.factors.activate` | `okta.api.users.factors.activate` | `destructive` | Activate a factor (POST /api/v1/users/{userId}/factors/{factorId}/lifecycle/activate). |
| `users.factors.enroll` | `okta.api.users.factors.enroll` | `destructive` | Enroll a factor (POST /api/v1/users/{userId}/factors). |
| `users.factors.get` | `okta.api.users.factors.get` | `read` | Retrieve a factor (GET /api/v1/users/{userId}/factors/{factorId}). |
| `users.factors.list` | `okta.api.users.factors.list` | `read` | List all enrolled factors. |
| `users.factors.resend` | `okta.api.users.factors.resend` | `destructive` | Resend a factor enrollment. |
| `users.factors.unenroll` | `okta.api.users.factors.unenroll` | `destructive` | Unenroll a factor (DELETE /api/v1/users/{userId}/factors/{factorId}). |
| `users.factors.verify` | `okta.api.users.factors.verify` | `destructive` | Verify a factor (POST /api/v1/users/{userId}/factors/{factorId}/verify). |
| `users.factorsCatalog.list` | `okta.api.users.factorsCatalog.list` | `read` | List all supported factors. |
| `users.factorsQuestions.list` | `okta.api.users.factorsQuestions.list` | `read` | List all supported security questions. |
| `users.factorsTransactions.get` | `okta.api.users.factorsTransactions.get` | `read` | Retrieve a factor transaction status. |
| `users.get` | `okta.api.users.get` | `read` | Retrieve a user (GET /api/v1/users/{id}). |
| `users.grants.deleteAll` | `okta.api.users.grants.deleteAll` | `destructive` | Revoke all user grants. |
| `users.grants.get` | `okta.api.users.grants.get` | `read` | Retrieve a user grant. |
| `users.grants.list` | `okta.api.users.grants.list` | `read` | List all user grants. |
| `users.grants.revoke` | `okta.api.users.grants.revoke` | `destructive` | Revoke a user grant (DELETE /api/v1/users/{userId}/grants/{grantId}). |
| `users.groups.list` | `okta.api.users.groups.list` | `read` | List all groups (GET /api/v1/users/{id}/groups). |
| `users.idps.list` | `okta.api.users.idps.list` | `read` | List all IdPs for user. |
| `users.linkedObjects.assign` | `okta.api.users.linkedObjects.assign` | `write` | Assign a linked object value for primary. |
| `users.linkedObjects.delete` | `okta.api.users.linkedObjects.delete` | `destructive` | Delete a linked object value. |
| `users.linkedObjects.list` | `okta.api.users.linkedObjects.list` | `read` | List the primary or all of the associated linked object values. |
| `users.list` | `okta.api.users.list` | `read` | List all users (GET /api/v1/users). |
| `users.reactivate` | `okta.api.users.reactivate` | `destructive` | Reactivate a user (POST /api/v1/users/{id}/lifecycle/reactivate). |
| `users.replace` | `okta.api.users.replace` | `write` | Replace a user (PUT /api/v1/users/{id}). |
| `users.resetFactors` | `okta.api.users.resetFactors` | `destructive` | Reset the factors (POST /api/v1/users/{id}/lifecycle/reset_factors). |
| `users.resetPassword` | `okta.api.users.resetPassword` | `destructive` | Reset a password (POST /api/v1/users/{id}/lifecycle/reset_password). |
| `users.risk.get` | `okta.api.users.risk.get` | `read` | Retrieve the user's risk. |
| `users.risk.upsert` | `okta.api.users.risk.upsert` | `write` | Upsert the user's risk. |
| `users.roleGovernanceGrants.get` | `okta.api.users.roleGovernanceGrants.get` | `read` | Retrieve a user role governance source. |
| `users.roleGovernanceGrants.list` | `okta.api.users.roleGovernanceGrants.list` | `read` | Retrieve all user role governance sources. |
| `users.roles.assign` | `okta.api.users.roles.assign` | `destructive` | Assign a user role (POST /api/v1/users/{userId}/roles). |
| `users.roles.get` | `okta.api.users.roles.get` | `read` | Retrieve a user role assignment. |
| `users.roles.list` | `okta.api.users.roles.list` | `read` | List all user role assignments. |
| `users.roles.unassign` | `okta.api.users.roles.unassign` | `destructive` | Unassign a user role. |
| `users.rolesGovernanceResources.get` | `okta.api.users.rolesGovernanceResources.get` | `read` | Retrieve the user role governance source resources. |
| `users.rolesTargets.get` | `okta.api.users.rolesTargets.get` | `read` | Retrieve a role target by assignment type. |
| `users.rolesTargetsCatalogApps.assign` | `okta.api.users.rolesTargetsCatalogApps.assign` | `destructive` | Assign an admin role app target. |
| `users.rolesTargetsCatalogApps.assignAll` | `okta.api.users.rolesTargetsCatalogApps.assignAll` | `destructive` | Assign all apps as target to admin role. |
| `users.rolesTargetsCatalogApps.assignInstance` | `okta.api.users.rolesTargetsCatalogApps.assignInstance` | `destructive` | Assign an admin role app instance target. |
| `users.rolesTargetsCatalogApps.list` | `okta.api.users.rolesTargetsCatalogApps.list` | `read` | List all admin role app targets. |
| `users.rolesTargetsCatalogApps.unassign` | `okta.api.users.rolesTargetsCatalogApps.unassign` | `destructive` | Unassign an admin role app target. |
| `users.rolesTargetsCatalogApps.unassignInstance` | `okta.api.users.rolesTargetsCatalogApps.unassignInstance` | `destructive` | Unassign an admin role app instance target. |
| `users.rolesTargetsGroups.assign` | `okta.api.users.rolesTargetsGroups.assign` | `destructive` | Assign an admin role group target. |
| `users.rolesTargetsGroups.list` | `okta.api.users.rolesTargetsGroups.list` | `read` | List all admin role group targets. |
| `users.rolesTargetsGroups.unassign` | `okta.api.users.rolesTargetsGroups.unassign` | `destructive` | Unassign an admin role group target. |
| `users.sessions.deleteAll` | `okta.api.users.sessions.deleteAll` | `destructive` | Revoke all user sessions. |
| `users.subscriptions.get` | `okta.api.users.subscriptions.get` | `read` | Retrieve a subscription for a user. |
| `users.subscriptions.list` | `okta.api.users.subscriptions.list` | `read` | List all subscriptions for a user. |
| `users.subscriptions.subscribe` | `okta.api.users.subscriptions.subscribe` | `write` | Subscribe a user to a specific notification type. |
| `users.subscriptions.unsubscribe` | `okta.api.users.subscriptions.unsubscribe` | `write` | Unsubscribe a user from a specific notification type. |
| `users.suspend` | `okta.api.users.suspend` | `destructive` | Suspend a user (POST /api/v1/users/{id}/lifecycle/suspend). |
| `users.unlock` | `okta.api.users.unlock` | `destructive` | Unlock a user (POST /api/v1/users/{id}/lifecycle/unlock). |
| `users.unsuspend` | `okta.api.users.unsuspend` | `destructive` | Unsuspend a user (POST /api/v1/users/{id}/lifecycle/unsuspend). |
| `users.update` | `okta.api.users.update` | `write` | Update a user (POST /api/v1/users/{id}). |
| `webauthnPreregistrations.activate` | `okta.api.webauthnPreregistrations.activate` | `destructive` | Activate a preregistered WebAuthn factor. |
| `webauthnPreregistrations.delete` | `okta.api.webauthnPreregistrations.delete` | `destructive` | Delete a WebAuthn preregistration factor. |
| `webauthnPreregistrations.enroll` | `okta.api.webauthnPreregistrations.enroll` | `destructive` | Enroll a preregistered WebAuthn factor. |
| `webauthnPreregistrations.list` | `okta.api.webauthnPreregistrations.list` | `read` | List all WebAuthn preregistration factors. |
| `webauthnPreregistrations.markError` | `okta.api.webauthnPreregistrations.markError` | `destructive` | Assign the fulfillment error status to a WebAuthn preregistration factor. |
| `webauthnPreregistrations.sendPin` | `okta.api.webauthnPreregistrations.sendPin` | `destructive` | Send a PIN to user (POST /webauthn-registration/api/v1/send-pin). |
| `webauthnPreregistrations.startFulfillment` | `okta.api.webauthnPreregistrations.startFulfillment` | `write` | Generate a fulfillment request. |
| `wellKnown.appAuthenticatorConfiguration.get` | `okta.api.wellKnown.appAuthenticatorConfiguration.get` | `read` | Retrieve the well-known app authenticator configuration. |
| `wellKnown.appleAppSiteAssociation.get` | `okta.api.wellKnown.appleAppSiteAssociation.get` | `read` | Retrieve the customized apple-app-site-association URI content. |
| `wellKnown.assetlinksJson.get` | `okta.api.wellKnown.assetlinksJson.get` | `read` | Retrieve the customized assetlinks.json URI content. |
| `wellKnown.oktaOrganization.get` | `okta.api.wellKnown.oktaOrganization.get` | `read` | Retrieve the Org metadata. |
| `wellKnown.ssfConfiguration.get` | `okta.api.wellKnown.ssfConfiguration.get` | `read` | Retrieve the SSF transmitter metadata. |
| `wellKnown.webauthn.get` | `okta.api.wellKnown.webauthn.get` | `read` | Retrieve the customized webauthn URI content. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/okta

## License

Apache-2.0
