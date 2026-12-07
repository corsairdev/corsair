// Generated from WorkOS's OpenAPI spec (https://github.com/workos/openapi-spec/blob/ff350a0701469d0752ef9165ad493f94a83baedb/spec/open-api-spec.yaml,
// fetched 2026-12-08); workos-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type WorkOSJsonValue =
	| null
	| boolean
	| number
	| string
	| WorkOSJsonValue[]
	| { [key: string]: WorkOSJsonValue | undefined };

export const WORKOS_OPERATION_IDS = [
	'agents.blueprints.create',
	'agents.blueprints.delete',
	'agents.blueprints.get',
	'agents.blueprints.list',
	'agents.blueprints.tokens.create',
	'agents.blueprints.tokens.validate',
	'agents.blueprints.update',
	'agents.claims.attempts.update',
	'agents.credentials.validate',
	'agents.instances.delete',
	'agents.instances.get',
	'agents.instances.list',
	'agents.registrations.get',
	'agents.registrations.list',
	'agents.registrations.revoke',
	'agents.sessions.get',
	'agents.sessions.list',
	'agents.sessions.revoke',
	'apiKeys.delete',
	'apiKeys.expire.create',
	'apiKeys.validations.create',
	'auditLogs.actions.list',
	'auditLogs.actions.schemas.create',
	'auditLogs.actions.schemas.list',
	'auditLogs.events.create',
	'auditLogs.exports.create',
	'auditLogs.exports.get',
	'auth.challenges.verify',
	'auth.factors.challenge.create',
	'auth.factors.delete',
	'auth.factors.enroll.create',
	'auth.factors.get',
	'authenticate.create',
	'authkit.oauth2.complete.create',
	'authkitOauthResources.create',
	'authkitOauthResources.delete',
	'authkitOauthResources.list',
	'authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignment',
	'authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignments',
	'authorization.groups.roleAssignments.create',
	'authorization.groups.roleAssignments.get',
	'authorization.groups.roleAssignments.list',
	'authorization.groups.roleAssignments.replace',
	'authorization.groups.roleAssignments.update',
	'authorization.organizationMemberships.check.create',
	'authorization.organizationMemberships.resources.list',
	'authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissions',
	'authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissionsByExternalId',
	'authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleByCriteria',
	'authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleById',
	'authorization.organizationMemberships.roleAssignments.create',
	'authorization.organizationMemberships.roleAssignments.list',
	'authorization.organizationMemberships.roleAssignments.update',
	'authorization.organizations.resources.delete',
	'authorization.organizations.resources.get',
	'authorization.organizations.resources.organizationMemberships.list',
	'authorization.organizations.resources.roleAssignments.list',
	'authorization.organizations.resources.update',
	'authorization.organizations.roles.create',
	'authorization.organizations.roles.delete',
	'authorization.organizations.roles.get',
	'authorization.organizations.roles.list',
	'authorization.organizations.roles.permissions.create',
	'authorization.organizations.roles.permissions.delete',
	'authorization.organizations.roles.permissions.replace',
	'authorization.organizations.roles.update',
	'authorization.permissions.create',
	'authorization.permissions.delete',
	'authorization.permissions.get',
	'authorization.permissions.list',
	'authorization.permissions.update',
	'authorization.resources.create',
	'authorization.resources.delete',
	'authorization.resources.get',
	'authorization.resources.list',
	'authorization.resources.organizationMemberships.list',
	'authorization.resources.roleAssignments.list',
	'authorization.resources.update',
	'authorization.roles.create',
	'authorization.roles.get',
	'authorization.roles.list',
	'authorization.roles.permissions.create',
	'authorization.roles.permissions.replace',
	'authorization.roles.update',
	'client.token.create',
	'connect.applications.clientSecrets.create',
	'connect.applications.clientSecrets.list',
	'connect.applications.create',
	'connect.applications.delete',
	'connect.applications.get',
	'connect.applications.list',
	'connect.applications.replace',
	'connect.clientSecrets.delete',
	'connections.create',
	'connections.delete',
	'connections.get',
	'connections.list',
	'connections.samlIdpSigningCerts.create',
	'connections.samlIdpSigningCerts.delete',
	'connections.samlIdpSigningCerts.list',
	'connections.samlSpEncryptionCerts.create',
	'connections.samlSpEncryptionCerts.delete',
	'connections.samlSpEncryptionCerts.list',
	'connections.samlSpSigningCert.create',
	'connections.samlSpSigningCert.delete',
	'connections.samlSpSigningCert.get',
	'connections.update',
	'corsOrigins.create',
	'corsOrigins.delete',
	'corsOrigins.list',
	'dataIntegrations.apiKey.create',
	'dataIntegrations.apiKey.replace',
	'dataIntegrations.authorize.create',
	'dataIntegrations.clientCredentials.create',
	'dataIntegrations.clientCredentials.replace',
	'dataIntegrations.create',
	'dataIntegrations.credentials.create',
	'dataIntegrations.delete',
	'dataIntegrations.finish.create',
	'dataIntegrations.get',
	'dataIntegrations.list',
	'dataIntegrations.organization.delete',
	'dataIntegrations.organization.get',
	'dataIntegrations.organization.replace',
	'dataIntegrations.replace',
	'dataIntegrations.token.create',
	'directories.delete',
	'directories.get',
	'directories.groups.get',
	'directories.groups.list',
	'directories.list',
	'directories.sync.create',
	'directories.users.get',
	'directories.users.list',
	'emailVerification.get',
	'events.list',
	'featureFlags.disable.replace',
	'featureFlags.enable.replace',
	'featureFlags.get',
	'featureFlags.list',
	'featureFlags.targets.create',
	'featureFlags.targets.delete',
	'invitations.accept.create',
	'invitations.byToken.get',
	'invitations.create',
	'invitations.get',
	'invitations.list',
	'invitations.resend.create',
	'invitations.revoke',
	'jwtTemplate.list',
	'jwtTemplate.replace',
	'logoutUris.create',
	'logoutUris.delete',
	'logoutUris.list',
	'magicAuth.create',
	'magicAuth.get',
	'organizationDomains.create',
	'organizationDomains.delete',
	'organizationDomains.get',
	'organizationDomains.verify',
	'organizationMemberships.create',
	'organizationMemberships.deactivate.replace',
	'organizationMemberships.delete',
	'organizationMemberships.get',
	'organizationMemberships.groups.list',
	'organizationMemberships.list',
	'organizationMemberships.reactivate.replace',
	'organizationMemberships.replace',
	'organizations.apiKeys.create',
	'organizations.apiKeys.list',
	'organizations.auditLogConfiguration.get',
	'organizations.auditLogsRetention.get',
	'organizations.auditLogsRetention.replace',
	'organizations.authorizedApplications.list',
	'organizations.connectedAccounts.create',
	'organizations.connectedAccounts.delete',
	'organizations.connectedAccounts.get',
	'organizations.connectedAccounts.replace',
	'organizations.create',
	'organizations.dataIntegrationConfigurations.list',
	'organizations.dataIntegrationConfigurations.replace',
	'organizations.dataProviders.list',
	'organizations.delete',
	'organizations.externalId.get',
	'organizations.featureFlags.list',
	'organizations.get',
	'organizations.groups.create',
	'organizations.groups.delete',
	'organizations.groups.get',
	'organizations.groups.list',
	'organizations.groups.organizationMemberships.create',
	'organizations.groups.organizationMemberships.delete',
	'organizations.groups.organizationMemberships.list',
	'organizations.groups.organizationMemberships.update',
	'organizations.groups.update',
	'organizations.issuerTrusts.create',
	'organizations.issuerTrusts.delete',
	'organizations.issuerTrusts.get',
	'organizations.issuerTrusts.list',
	'organizations.issuerTrusts.update',
	'organizations.itContacts.create',
	'organizations.itContacts.delete',
	'organizations.itContacts.invite.create',
	'organizations.itContacts.list',
	'organizations.itContacts.revoke',
	'organizations.list',
	'organizations.replace',
	'passwordReset.confirm.create',
	'passwordReset.create',
	'passwordReset.get',
	'platform.teams.create',
	'platform.teams.get',
	'portal.generateLink.create',
	'portal.revokeLink.create',
	'protectedResources.agentBlueprints.delete',
	'protectedResources.agentBlueprints.replace',
	'protectedResources.create',
	'protectedResources.delete',
	'protectedResources.get',
	'protectedResources.indicators.delete',
	'protectedResources.indicators.list',
	'protectedResources.indicators.replace',
	'protectedResources.list',
	'protectedResources.permissions.create',
	'protectedResources.permissions.delete',
	'protectedResources.permissions.list',
	'protectedResources.permissions.replace',
	'protectedResources.update',
	'radar.attempts.create',
	'radar.attempts.replace',
	'radar.detections.get',
	'radar.lists.create',
	'radar.lists.delete',
	'radarChallenges.create',
	'radarChallenges.get',
	'redirectUris.create',
	'redirectUris.delete',
	'redirectUris.get',
	'redirectUris.list',
	'redirectUris.update',
	'sessions.revoke',
	'sso.logout.authorize.create',
	'users.apiKeys.create',
	'users.apiKeys.list',
	'users.authFactors.create',
	'users.authFactors.list',
	'users.authorizedApplications.delete',
	'users.authorizedApplications.list',
	'users.connectedAccounts.create',
	'users.connectedAccounts.delete',
	'users.connectedAccounts.get',
	'users.connectedAccounts.replace',
	'users.create',
	'users.dataProviders.list',
	'users.delete',
	'users.emailChange.confirm.create',
	'users.emailChange.send',
	'users.emailVerification.confirm.create',
	'users.emailVerification.send',
	'users.externalId.get',
	'users.featureFlags.list',
	'users.get',
	'users.identities.userlandUserIdentitiesControllerGet',
	'users.identities.userlandUserIdentitiesControllerGetByIdentity',
	'users.list',
	'users.sessions.list',
	'users.update',
	'vault.v1.keys.dataKey.create',
	'vault.v1.keys.decrypt.create',
	'vault.v1.keys.delete',
	'vault.v1.keys.get',
	'vault.v1.keys.list',
	'vault.v1.keys.metadata.replace',
	'vault.v1.keys.rekey.create',
	'vault.v1.keys.replace',
	'vault.v1.kv.create',
	'vault.v1.kv.delete',
	'vault.v1.kv.get',
	'vault.v1.kv.list',
	'vault.v1.kv.metadata.get',
	'vault.v1.kv.name.get',
	'vault.v1.kv.replace',
	'vault.v1.kv.versions.list',
	'waitlistEntries.approve.create',
	'waitlistEntries.delete',
	'waitlistEntries.deny.create',
	'waitlists.entries.create',
	'waitlists.entries.list',
	'waitlists.get',
	'waitlists.list',
	'webhookEndpoints.create',
	'webhookEndpoints.delete',
	'webhookEndpoints.get',
	'webhookEndpoints.list',
	'webhookEndpoints.update',
	'widgets.token.create',
] as const;

export type WorkOSOperationId = (typeof WORKOS_OPERATION_IDS)[number];

export type WorkOSApiKeyInstallationDtoInput = {
	/** The API key secret to store for the tenant. */
	secret: string;
	/** The User identifier the API key is installed for. */
	user_id: string;
	/** An Organization identifier to scope the installation to a specific organization. */
	organization_id?: string;
};

export type WorkOSAuditLogEventActorDtoInput = {
	/** Actor identifier. */
	id: string;
	/** Actor type. */
	type: string;
	/** Optional actor name. */
	name?: string;
	/** Additional data associated with the event or entity. */
	metadata?: Record<string, WorkOSJsonValue>;
};

export type WorkOSAuditLogEventContextDtoInput = {
	/** IP Address or some other geolocation identifier. */
	location: string;
	/** User agent string. */
	user_agent?: string;
};

export type WorkOSAuditLogEventDtoInput = {
	/** Identifier of what happened. */
	action: string;
	/** ISO-8601 timestamp of when the action occurred. When omitted, defaults to the time WorkOS receives the event. Explicit JSON null is rejected. */
	occurred_at?: string;
	/** The entity that performed the action. */
	actor: WorkOSAuditLogEventActorDtoInput;
	/** The resources affected by the action. */
	targets: Array<WorkOSAuditLogEventTargetDtoInput>;
	/** Additional context about where and how the action occurred. */
	context: WorkOSAuditLogEventContextDtoInput;
	/** Additional data associated with the event or entity. */
	metadata?: Record<string, WorkOSJsonValue>;
	/** What schema version the event is associated with. */
	version?: number;
};

export type WorkOSAuditLogEventTargetDtoInput = {
	/** Target identifier. */
	id: string;
	/** Target type. */
	type: string;
	/** Optional target name. */
	name?: string;
	/** Additional data associated with the event or entity. */
	metadata?: Record<string, WorkOSJsonValue>;
};

export type WorkOSAuditLogSchemaActorDtoInput = {
	/** JSON schema for actor metadata. */
	metadata: Record<string, WorkOSJsonValue>;
};

export type WorkOSAuditLogSchemaTargetDtoInput = {
	/** The type of the target resource. */
	type: string;
	/** Optional JSON schema for target metadata. */
	metadata?: Record<string, WorkOSJsonValue>;
};

export type WorkOSCreateConnectionAttributeMapsDtoInput = {
	/** How IdP attributes or claims map onto the standard WorkOS profile fields. Provided fields override the defaults for the connection type. */
	standard_attributes?: WorkOSCreateConnectionStandardAttributesDtoInput;
	/** How IdP attributes or claims map onto custom attributes, keyed by custom attribute name. Custom attributes must already be defined in the WorkOS dashboard. */
	custom_attributes?: { [key: string]: string };
};

export type WorkOSCreateConnectionKeyPairDtoInput = {
	/** The PEM-encoded private key. */
	key: string;
	/** The PEM-encoded X.509 certificate for the key. */
	cert: string;
};

export type WorkOSCreateConnectionOidcOptionsDtoInput = {
	/** The OIDC discovery endpoint. */
	discovery_endpoint: string;
	/** The OIDC client ID. */
	client_id: string;
	/** The OIDC client secret. Required for `client_secret_basic` and `client_secret_post`, and rejected for `private_key_jwt`, which authenticates with a key pair instead. This value is write-only and is never returned. */
	client_secret?: string;
	/** A custom OAuth callback URL override. When omitted, the standard WorkOS-generated redirect URI is used. */
	redirect_uri?: string;
	/** Whether PKCE is enabled for the connection. */
	pkce?: boolean;
	/** The token-endpoint client authentication method. */
	token_authentication_method?:
		| 'client_secret_post'
		| 'client_secret_basic'
		| 'private_key_jwt';
	/** A key pair for WorkOS to sign `private_key_jwt` client assertions with. Only accepted when `token_authentication_method` is `private_key_jwt`; when omitted, WorkOS generates one and returns its certificate in `oidc_options.jwt_signing_certs`. */
	jwt_signing_key_pair?: WorkOSCreateConnectionKeyPairDtoInput;
	/** The ID-token signing algorithm. */
	id_token_signature_algorithm?:
		| 'ES256'
		| 'ES384'
		| 'ES512'
		| 'EdDSA'
		| 'HS256'
		| 'HS384'
		| 'HS512'
		| 'PS256'
		| 'PS384'
		| 'PS512'
		| 'RS256'
		| 'RS384'
		| 'RS512';
	/** Whether to fetch additional profile attributes from the userinfo endpoint. */
	fetch_user_info?: boolean;
};

export type WorkOSCreateConnectionSamlOptionsDtoInput = {
	/** The Identity Provider metadata URL. When provided, the IdP fields and signing certificates are imported from the metadata document. Mutually exclusive with the manual IdP fields. */
	idp_metadata_url?: string;
	/** A custom Assertion Consumer Service (ACS) URL override. When omitted, the standard WorkOS-generated ACS URL is used. */
	acs_url?: string;
	/** A custom Service Provider Entity ID (audience) override. When omitted, the connection external key is used. */
	sp_entity_id?: string;
	/** The Identity Provider Entity ID. */
	idp_entity_id?: string;
	/** The Identity Provider SSO URL. Required when configuring the connection with manual IdP fields. */
	idp_sso_url?: string;
	/** The X.509 certificates used to verify signed SAML responses from the Identity Provider. Required when configuring the connection with manual IdP fields. */
	idp_signing_certs?: Array<string>;
	/** The customer-owned key pair used to sign SAML requests sent to the Identity Provider. When omitted, WorkOS generates and manages the signing key pair. */
	sp_signing_key_pair?: WorkOSCreateConnectionKeyPairDtoInput;
	/** The customer-owned key pairs used to decrypt encrypted SAML responses from the Identity Provider. When omitted, WorkOS generates and manages the encryption key pair. */
	sp_encryption_key_pairs?: Array<WorkOSCreateConnectionKeyPairDtoInput>;
};

export type WorkOSCreateConnectionStandardAttributesDtoInput = {
	/** The IdP attribute or claim the profile's `idp_id` is mapped from. When omitted, the default for the connection type is used. */
	idp_id?: string;
	/** The IdP attribute or claim the profile's `email` is mapped from. When omitted, the default for the connection type is used. */
	email?: string;
	/** The IdP attribute or claim the profile's `first_name` is mapped from. When omitted, the default for the connection type is used. */
	first_name?: string;
	/** The IdP attribute or claim the profile's `last_name` is mapped from. When omitted, the default for the connection type is used. */
	last_name?: string;
	/** The IdP attribute or claim the profile's `groups` are mapped from. `null` leaves the mapping unset. */
	groups?: string | null;
	/** The IdP attribute or claim the profile's `name` is mapped from. `null` leaves the mapping unset. */
	name?: string | null;
};

export type WorkOSCustomProviderDefinitionDtoInput = {
	/** A descriptive name for the custom provider. */
	name: string;
	/** The provider's OAuth authorization endpoint. Required for OAuth providers; omit for `api_key` providers. Must be a static URL: `${config.…}` placeholders are resolved against a provider's declared config fields, which custom providers cannot declare. */
	authorization_url?: string;
	/** The provider's OAuth token endpoint. Required for OAuth and `client_credentials` providers; omit for `api_key` providers. Must be a static URL: `${config.…}` placeholders are resolved against a provider's declared config fields, which custom providers cannot declare. */
	token_url?: string;
	/** The endpoint used to refresh tokens, if different from the token endpoint. Must be a static URL, like the other endpoints. */
	refresh_token_url?: string | null;
	/** Whether PKCE is used during the authorization code flow. Defaults to `true`. */
	pkce_enabled?: boolean;
	/** The separator used to join requested scopes. Defaults to a space. */
	request_scope_separator?: string;
	/** Whether at least one scope must be selected when connecting an account. Defaults to `false`. */
	scopes_required?: boolean;
	/** Whether a client secret is required for this provider. Defaults to `true`. */
	client_secret_required?: boolean;
	/** Additional static query parameters appended to the authorization request. */
	additional_authorization_parameters?: { [key: string]: string };
	/** The Content-Type used when exchanging the token request. */
	token_body_content_type?: string;
	/** How client credentials are sent when exchanging authorization codes and refreshing tokens. Use `none` for public OAuth clients with PKCE and no client secret. */
	authenticate_via?: 'request_body' | 'basic_auth_header' | 'none';
};

export type WorkOSDataIntegrationCredentialsDtoInput = {
	/** The credentials type. `custom` uses your own OAuth app credentials; `organization` has each organization supply its own credentials (configured per-organization). */
	type: 'custom' | 'organization';
	/** OAuth client ID for the provider app. Required when `type` is `custom`; omit for `organization`. */
	client_id?: string;
	/** OAuth client secret for the provider app. Omit for eligible public OAuth clients or `organization` credentials. */
	client_secret?: string;
};

export type WorkOSOrganizationDomainDataDtoInput = {
	/** The domain value. */
	domain: string;
	/** The verification state of the domain. */
	state: 'pending' | 'verified';
};

export type WorkOSPaginationOrderInput = 'normal' | 'desc' | 'asc';

export type WorkOSPatchConnectionAttributeMapsDtoInput = {
	/** How IdP attributes or claims map onto the standard WorkOS profile fields. Only the provided fields are updated. */
	standard_attributes?: WorkOSPatchConnectionStandardAttributesDtoInput;
	/** How IdP attributes or claims map onto custom attributes, keyed by custom attribute name. Custom attributes must already be defined in the WorkOS dashboard. Only the provided keys are updated; a `null` value unsets that mapping. */
	custom_attributes?: { [key: string]: string | null };
};

export type WorkOSPatchConnectionOidcOptionsDtoInput = {
	/** The OIDC discovery endpoint. */
	discovery_endpoint?: string;
	/** The OIDC client ID. */
	client_id?: string;
	/** The OIDC client secret. Required when moving the connection to `client_secret_basic` or `client_secret_post`, and rejected for `private_key_jwt`, which authenticates with a key pair instead. This value is write-only and is never returned. */
	client_secret?: string;
	/** A custom OAuth callback URL override. Set to `null` to revert to the standard WorkOS-generated redirect URI. */
	redirect_uri?: string | null;
	/** Whether PKCE is enabled for the connection. */
	pkce?: boolean;
	/** The token-endpoint client authentication method. Moving to `private_key_jwt` generates a signing key pair if the connection has none; its certificate is returned in `oidc_options.jwt_signing_certs` and must be registered at the Identity Provider. */
	token_authentication_method?:
		| 'client_secret_post'
		| 'client_secret_basic'
		| 'private_key_jwt';
	/** The ID-token signing algorithm. */
	id_token_signature_algorithm?:
		| 'ES256'
		| 'ES384'
		| 'ES512'
		| 'EdDSA'
		| 'HS256'
		| 'HS384'
		| 'HS512'
		| 'PS256'
		| 'PS384'
		| 'PS512'
		| 'RS256'
		| 'RS384'
		| 'RS512';
	/** Whether to fetch additional profile attributes from the userinfo endpoint. */
	fetch_user_info?: boolean;
};

export type WorkOSPatchConnectionSamlOptionsDtoInput = {
	/** The Identity Provider metadata URL. When provided, the IdP fields and signing certificates are re-imported from the metadata document, replacing the current set. Mutually exclusive with the manual IdP fields. Set to `null` to stop tracking a metadata URL. */
	idp_metadata_url?: string | null;
	/** A custom Assertion Consumer Service (ACS) URL override. Set to `null` to revert to the standard WorkOS-generated ACS URL. */
	acs_url?: string | null;
	/** A custom Service Provider Entity ID (audience) override. Set to `null` to revert to the connection external key. */
	sp_entity_id?: string | null;
	/** The Identity Provider Entity ID. */
	idp_entity_id?: string;
	/** The Identity Provider SSO URL. */
	idp_sso_url?: string;
};

export type WorkOSPatchConnectionStandardAttributesDtoInput = {
	/** The IdP attribute or claim the profile's `idp_id` is mapped from. */
	idp_id?: string;
	/** The IdP attribute or claim the profile's `email` is mapped from. */
	email?: string;
	/** The IdP attribute or claim the profile's `first_name` is mapped from. */
	first_name?: string;
	/** The IdP attribute or claim the profile's `last_name` is mapped from. */
	last_name?: string;
	/** The IdP attribute or claim the profile's `groups` are mapped from. Set to `null` to unset the mapping. */
	groups?: string | null;
	/** The IdP attribute or claim the profile's `name` is mapped from. Set to `null` to unset the mapping. */
	name?: string | null;
};

export type WorkOSPatchRoleAssignmentEntryDtoInput = {
	/** The slug of the role. */
	role_slug: string;
} & (
	| {
			/** The ID of the resource. Mutually exclusive with `resource_external_id` and `resource_type_slug`. */
			resource_id: string;
	  }
	| {
			/** The external ID of the resource. Required with `resource_type_slug`. Mutually exclusive with `resource_id`. */
			resource_external_id: string;
			/** The resource type slug. Required with `resource_external_id`. Mutually exclusive with `resource_id`. */
			resource_type_slug: string;
	  }
);

export type WorkOSRedirectUriDtoInput = {
	/** The redirect URI. */
	uri: string;
	/** Whether this is the default redirect URI. */
	default?: boolean | null;
};

export type WorkOSReplaceGroupRoleAssignmentEntryDtoInput = {
	/** The slug of the role to assign to the group. */
	role_slug: string;
	/** The ID of the resource. Omit along with the external-id fields to target the organization itself. */
	resource_id?: string;
	/** The external ID of the resource. */
	resource_external_id?: string;
	/** The resource type slug. */
	resource_type_slug?: string;
};

export type WorkOSUpdateCustomProviderDefinitionDtoInput = {
	/** A descriptive name for the custom provider. */
	name?: string;
	/** The provider's OAuth authorization endpoint. Must be a static URL: `${config.…}` placeholders are resolved against a provider's declared config fields, which custom providers cannot declare. */
	authorization_url?: string;
	/** The provider's OAuth token endpoint. Must be a static URL: `${config.…}` placeholders are resolved against a provider's declared config fields, which custom providers cannot declare. */
	token_url?: string;
	/** The endpoint used to refresh tokens, if different from the token endpoint. Must be a static URL, like the other endpoints. */
	refresh_token_url?: string | null;
	/** Whether PKCE is used during the authorization code flow. */
	pkce_enabled?: boolean;
	/** The separator used to join requested scopes. */
	request_scope_separator?: string;
	/** Whether at least one scope must be selected when connecting an account. */
	scopes_required?: boolean;
	/** Whether a client secret is required for this provider. */
	client_secret_required?: boolean;
	/** Additional static query parameters appended to the authorization request. */
	additional_authorization_parameters?: { [key: string]: string };
	/** The Content-Type used when exchanging the token request. */
	token_body_content_type?: string;
	/** How client credentials are sent when exchanging authorization codes and refreshing tokens. */
	authenticate_via?: 'request_body' | 'basic_auth_header' | 'none';
};

export type WorkOSUserConsentOptionInput = {
	/** The claim name for this consent option. */
	claim: string;
	/** The type of consent option. */
	type: 'enum';
	/** A human-readable label for this consent option. */
	label: string;
	/** The available choices for this consent option. */
	choices: Array<{
		/** The value of this choice. */
		value?: string;
		/** A human-readable label for this choice. */
		label?: string;
	}>;
};

export type WorkOSUserObjectInput = {
	/** Your application's user identifier, which will be stored as an [`external_id`](/authkit/metadata/external-identifiers). Used for upserting and deduplication. */
	id: string;
	/** The user's email address. */
	email: string;
	/** The user's first name. */
	first_name?: string;
	/** The user's last name. */
	last_name?: string;
	/** The user's full name. */
	name?: string;
	/** A set of key-value pairs to attach to the user. */
	metadata?: { [key: string]: string };
};

/** The user or API key that performed an action. */
export type WorkOSActor = {
	/** Unique identifier of the actor. */
	id?: string | null;
	/** Display name of the actor. */
	name?: string | null;
};

export type WorkOSAgentBlueprint = {
	/** Distinguishes the agent blueprint object. */
	object?: string | null;
	/** Unique identifier of the agent blueprint. */
	id?: string | null;
	/** Human-readable name of the agent blueprint. */
	name?: string | null;
	/** Human-readable description of the agent blueprint. */
	description?: string | null;
	/** How delegated access token permissions are derived: `rbac` keeps only the permissions the user's current roles still hold, `static` keeps every delegated permission regardless of the user's roles. */
	permissions_enforcement?: string | null;
	/** Authorization methods that may mint grants or sessions for this blueprint, within what the environment allows: `api_key`, `mcp`, `ema`, and/or `agent_registration`. */
	allowed_auth_methods?: Array<string> | null;
	/** Deprecated: use `scoped_permissions`. Slugs of every permission in the ceiling, across all instance types. */
	permissions?: Array<string> | null;
	/** Permissions forming the ceiling on what sessions minted from this blueprint may do, with the instance types that receive each one. */
	scoped_permissions?: Array<{
		/** Slug of the permission. */
		slug?: string | null;
		/** Instance types whose sessions receive the permission: any of `delegated`, `autonomous`, and `anonymous`. */
		instance_types?: Array<string> | null;
	}> | null;
	/** Who may mint sessions from this blueprint. */
	invocable_by?: {
		/** Role slugs whose members may mint user-delegated sessions from this blueprint. */
		role_slugs?: Array<string> | null;
		/** Organizations in which sessions may be minted from this blueprint, enforced on user-delegated, autonomous, and agent-delegated mints. */
		organization_ids?: Array<string> | null;
	} | null;
	/** How sessions may be minted from this blueprint. */
	invocable_as?: {
		/** Instance types that may be minted from this blueprint: any of `delegated`, `autonomous`, and `anonymous`. */
		instance_types?: Array<string> | null;
	} | null;
	/** Token and session lifetimes for sessions minted from this blueprint. */
	session_settings?: {
		/** Maximum lifetime of a session in seconds; refreshes never extend a session past this. */
		max_age_seconds?: number | null;
		/** Lifetime of each minted access token in seconds. */
		access_token_ttl_seconds?: number | null;
		/** Lifetime of each rotated refresh token in seconds. */
		refresh_token_ttl_seconds?: number | null;
	} | null;
	/** Timestamp when the agent blueprint was created. */
	created_at?: string | null;
	/** Timestamp when the agent blueprint was last updated. */
	updated_at?: string | null;
};

export type WorkOSAgentCredentialValidation = {
	/** Whether the presented credential is valid. */
	valid?: boolean | null;
	/** Identifier of the agent registration the credential belongs to, or `null` when the credential is invalid. */
	registration_id?: string | null;
	/** The timestamp when the credential expires, or `null` when the credential is invalid. */
	expires_at?: string | null;
};

export type WorkOSAgentInstance = {
	/** Distinguishes the agent instance object. */
	object?: string | null;
	/** Unique identifier of the agent instance. */
	id?: string | null;
	/** The blueprint this instance was minted from. */
	agent_blueprint_id?: string | null;
	/** The organization the instance acts within. */
	organization_id?: string | null;
	/** The organization membership of the delegating user; `null` for autonomous instances. */
	organization_membership_id?: string | null;
	/** Whether the instance acts on behalf of a specific user (`delegated`), as itself (`autonomous`), or for no user through an unclaimed agent registration (`anonymous`). */
	type?: string | null;
	/** Timestamp when the agent instance was created. */
	created_at?: string | null;
	/** Timestamp when the agent instance was last updated. */
	updated_at?: string | null;
};

export type WorkOSAgentInstanceSession = {
	/** Distinguishes the agent instance session object. */
	object?: string | null;
	/** Unique identifier of the agent instance session. */
	id?: string | null;
	/** The agent instance the session belongs to. */
	agent_instance_id?: string | null;
	/** Derived from `revoked_at` and `expires_at` at read time; a revoked session stays `revoked` even after it expires. */
	status?: string | null;
	/** Timestamp when the session expires. */
	expires_at?: string | null;
	/** Timestamp when the session was revoked; `null` if it has not been revoked. */
	revoked_at?: string | null;
	/** Timestamp when the session was created. */
	created_at?: string | null;
	/** Timestamp when the session was last updated. */
	updated_at?: string | null;
};

export type WorkOSAgentRegistration = {
	/** Unique identifier of the agent registration. */
	id?: string | null;
	/** The agent identity associated with this registration. */
	agent_identity?: {
		/** Unique identifier of the agent identity. */
		id?: string | null;
		/** Identifier of the AuthKit user the agent identity is bound to, or `null` when the agent is not associated with a user. */
		userland_user_id?: string | null;
		/** The timestamp when the agent identity was created. */
		created_at?: string | null;
		/** The timestamp when the agent identity was last updated. */
		updated_at?: string | null;
	} | null;
	/** Identifier of the organization the agent is registered to. */
	organization_id?: string | null;
	/** The current verification status of the registration. */
	status?: string | null;
	/** The timestamp when the registration was revoked, or `null` if it has not been revoked. */
	revoked_at?: string | null;
	/** The kind of agent registration. */
	kind?: string | null;
	/** The claim associated with this registration, or `null` if the registration has no claim. */
	claim?: {
		/** Unique identifier of the claim. */
		id?: string | null;
		/** The completion record for the claim, or `null` if the claim has not been completed. */
		claim_completion?: {
			/** Unique identifier of the claim completion. */
			id?: string | null;
			/** The timestamp when the claim completion was created. */
			created_at?: string | null;
			/** The timestamp when the claim completion was last updated. */
			updated_at?: string | null;
			/** The timestamp when the claim completion expires. */
			expires_at?: string | null;
			/** The timestamp when the claim was completed. */
			claimed_at?: string | null;
		} | null;
		/** The timestamp when the claim was created. */
		created_at?: string | null;
		/** The timestamp when the claim was last updated. */
		updated_at?: string | null;
		/** The timestamp when the claim expires. */
		expires_at?: string | null;
	} | null;
	/** The timestamp when the registration was created. */
	created_at?: string | null;
	/** The timestamp when the registration was last updated. */
	updated_at?: string | null;
};

export type WorkOSAgentToken = {
	/** The agent access token (a JWT) carrying the effective permissions. */
	access_token?: string | null;
	/** Always `Bearer`. */
	token_type?: string | null;
	/** Number of seconds until the access token expires. */
	expires_in?: number | null;
	/** Single-use refresh token for rotating the access token within the session lifetime. */
	refresh_token?: string | null;
	/** The agent instance the session belongs to. */
	agent_instance_id?: string | null;
	/** Whether this mint created the agent instance: `true` only for the mint that inserted the row, `false` when an existing instance was reused (including when a concurrent mint inserted it first). */
	new_instance?: boolean | null;
	/** The backing agent instance session. */
	agent_instance_session_id?: string | null;
	/** The effective permission slugs carried by the token. */
	permissions?: Array<string> | null;
};

export type WorkOSAgentTokenValidation = {
	/** Always `true`: an invalid token is reported as an error with a stable code, never as a `200`. */
	valid?: boolean | null;
	/** The agent instance the token was minted for. */
	agent_instance_id?: string | null;
	/** The agent instance session backing the token. */
	agent_instance_session_id?: string | null;
	/** The application grant backing the token, or `null` when the token is backed by an agent instance session. */
	application_grant_id?: string | null;
	/** The organization the agent acts within. */
	organization_id?: string | null;
	/** The effective permission slugs carried by the token. */
	permissions?: Array<string> | null;
	/** The caller-supplied context echoed into the token at mint time, or `null` when none was given. */
	intent?: string | null;
	/** The delegating user carried in the `act.sub` claim of the token, or `null` for autonomous sessions. */
	acting_user_id?: string | null;
	/** When the backing agent instance session expires. */
	session_expires_at?: string | null;
};

export type WorkOSApiKey = {
	/** Distinguishes the API Key object. */
	object?: string | null;
	/** Unique identifier of the API Key. */
	id?: string | null;
	/** The entity that owns the API Key. */
	owner?:
		| (
				| {
						/** The type of the API Key owner. */
						type?: string | null;
						/** Unique identifier of the API Key owner. */
						id?: string | null;
				  }
				| {
						/** The type of the API Key owner. */
						type?: string | null;
						/** Unique identifier of the API Key owner. */
						id?: string | null;
						/** Unique identifier of the organization the API Key can access. */
						organization_id?: string | null;
				  }
		  )
		| null;
	/** A descriptive name for the API Key. */
	name?: string | null;
	/** An obfuscated representation of the API Key value. */
	obfuscated_value?: string | null;
	/** Timestamp of when the API Key was last used. */
	last_used_at?: string | null;
	/** Timestamp when the API Key expires. Null means the key does not expire. */
	expires_at?: string | null;
	/** The permission slugs assigned to the API Key. */
	permissions?: Array<string> | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSApiKeyValidationResponse = {
	api_key?: WorkOSApiKey | null;
	/** The ID of the agent registration this API Key was issued for. Present only when the API Key is assigned to an agent registration. */
	agent_registration_id?: string | null;
};

export type WorkOSAuditLogActionJson = {
	/** Distinguishes the Audit Log Action object. */
	object?: string | null;
	/** Identifier of what action was taken. */
	name?: string | null;
	/** The schema associated with the action. */
	schema?: WorkOSAuditLogSchemaJson | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSAuditLogConfiguration = {
	/** Unique identifier of the Organization. */
	organization_id?: string | null;
	/** The number of days Audit Log events will be retained before being permanently deleted. */
	retention_period_in_days?: number | null;
	/** The current state of the audit log configuration for the organization. */
	state?: string | null;
	/** The Audit Log Stream currently configured for the organization, if any. */
	log_stream?: {
		/** Unique identifier of the Audit Log Stream. */
		id?: string | null;
		/** The type of the Audit Log Stream destination. */
		type?: string | null;
		/** The current state of the Audit Log Stream. */
		state?: string | null;
		/** ISO-8601 timestamp of when the last event was successfully synced, or null if no events have been synced. */
		last_synced_at?: string | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
	} | null;
};

export type WorkOSAuditLogEventCreateResponse = {
	/** Whether the Audit Log event was created successfully. */
	success?: boolean | null;
};

export type WorkOSAuditLogExportJson = {
	/** Distinguishes the Audit Log Export object. */
	object?: string | null;
	/** The unique ID of the Audit Log Export. */
	id?: string | null;
	/** The state of the export. Possible values: pending, ready, error, expired. */
	state?: string | null;
	/** A URL to the CSV file. Only defined when the Audit Log Export is ready. */
	url?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSAuditLogSchemaJson = {
	/** Distinguishes the Audit Log Schema object. */
	object?: string | null;
	/** The version of the schema. */
	version?: number | null;
	/** The metadata schema for the actor. */
	actor?: {
		/** The JSON Schema definition for actor metadata. */
		metadata?: Record<string, WorkOSJsonValue> | null;
	} | null;
	/** The list of targets for the schema. */
	targets?: Array<{
		/** The type of the target resource. */
		type?: string | null;
		/** Additional data associated with the event or entity. */
		metadata?: Record<string, WorkOSJsonValue> | null;
	}> | null;
	/** Additional data associated with the event or entity. */
	metadata?: Record<string, WorkOSJsonValue> | null;
	/** The timestamp when the Audit Log Schema was created. */
	created_at?: string | null;
};

export type WorkOSAuditLogsRetentionJson = {
	/** The number of days Audit Log events will be retained before being permanently deleted. Valid values are 30 through 330 in 30-day increments and 365 through 3650 in 365-day increments. */
	retention_period_in_days?: number | null;
};

export type WorkOSAuthenticationChallenge = {
	/** Distinguishes the authentication challenge object. */
	object?: string | null;
	/** The unique ID of the authentication challenge. */
	id?: string | null;
	/** The timestamp when the challenge will expire. Does not apply to TOTP factors. */
	expires_at?: string | null;
	/** The one-time code for the challenge. */
	code?: string | null;
	/** The unique ID of the authentication factor the challenge belongs to. */
	authentication_factor_id?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSAuthenticationChallengeVerifyResponse = {
	/** The authentication challenge object. */
	challenge?: WorkOSAuthenticationChallenge | null;
	/** Whether the code was valid. */
	valid?: boolean | null;
};

export type WorkOSAuthenticationFactor = {
	/** Distinguishes the authentication factor object. */
	object?: string | null;
	/** The unique ID of the factor. */
	id?: string | null;
	/** The type of the factor to enroll. */
	type?: string | null;
	/** The ID of the [user](/reference/authkit/user). */
	user_id?: string | null;
	/** SMS-based authentication factor details. */
	sms?: {
		/** The user's phone number for SMS-based authentication. */
		phone_number?: string | null;
	} | null;
	/** TOTP-based authentication factor details. */
	totp?: {
		/** Your application or company name displayed in the user's authenticator app. Defaults to your WorkOS team name. */
		issuer?: string | null;
		/** The user's account name displayed in their authenticator app. Defaults to the user's email. */
		user?: string | null;
	} | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSAuthenticationFactorEnrolled = {
	/** Distinguishes the authentication factor object. */
	object?: string | null;
	/** The unique ID of the factor. */
	id?: string | null;
	/** The type of the factor to enroll. */
	type?: string | null;
	/** The ID of the [user](/reference/authkit/user). */
	user_id?: string | null;
	/** SMS-based authentication factor details. */
	sms?: {
		/** The user's phone number for SMS-based authentication. */
		phone_number?: string | null;
	} | null;
	/** TOTP-based authentication factor details. Includes enrollment secrets only available at creation time. */
	totp?: {
		/** Your application or company name displayed in the user's authenticator app. Defaults to your WorkOS team name. */
		issuer?: string | null;
		/** The user's account name displayed in their authenticator app. Defaults to the user's email. */
		user?: string | null;
		/** TOTP secret that can be manually entered into some authenticator apps in place of scanning a QR code. */
		secret?: string | null;
		/** Base64 encoded image containing scannable QR code. */
		qr_code?: string | null;
		/** The `otpauth` URI that is encoded by the provided `qr_code`. */
		uri?: string | null;
	} | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSAuthkitOauthResource = {
	/** The object type. */
	object?: string | null;
	/** The ID of the MCP resource indicator. */
	id?: string | null;
	/** The resource URI. */
	uri?: string | null;
	/** Whether this is the default MCP resource indicator for the environment. */
	default?: boolean | null;
	/** The timestamp when the MCP resource indicator was created. */
	created_at?: string | null;
	/** The timestamp when the MCP resource indicator was last updated. */
	updated_at?: string | null;
};

export type WorkOSAuthorizationCheck = {
	/** Whether the organization membership has the specified permission on the resource. */
	authorized?: boolean | null;
};

export type WorkOSAuthorizationPermission = {
	/** Distinguishes the Permission object. */
	object?: string | null;
	/** Unique identifier of the Permission. */
	id?: string | null;
	/** A unique key to reference the permission. Must be lowercase and contain only letters, numbers, hyphens, underscores, colons, periods, and asterisks. */
	slug?: string | null;
	/** A descriptive name for the Permission. */
	name?: string | null;
	/** An optional description of the Permission. */
	description?: string | null;
	/** Whether the permission is a system permission. System permissions are managed by WorkOS and cannot be deleted. */
	system?: boolean | null;
	/** The slug of the resource type associated with the permission. */
	resource_type_slug?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSAuthorizationPermissionList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSAuthorizationPermission> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSAuthorizationResource = {
	/** Distinguishes the Resource object. */
	object?: string | null;
	/** A human-readable name for the Resource. */
	name?: string | null;
	/** An optional description of the Resource. */
	description?: string | null;
	/** The ID of the organization that owns the resource. */
	organization_id?: string | null;
	/** The ID of the parent resource, if this resource is nested. */
	parent_resource_id?: string | null;
	/** The unique ID of the Resource. */
	id?: string | null;
	/** An identifier you provide to reference the resource in your system. */
	external_id?: string | null;
	/** The slug of the resource type this resource belongs to. */
	resource_type_slug?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSAuthorizationResourceList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSAuthorizationResource> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSAuthorizedConnectApplicationList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<{
		/** Distinguishes the authorized connect application object. */
		object?: string | null;
		/** The unique ID of the authorized connect application. */
		id?: string | null;
		/** The scopes granted by the user to the application. */
		granted_scopes?: Array<string> | null;
		/** The OAuth resource associated with the authorized connect application, if one was requested. */
		oauth_resource?: string | null;
		application?: WorkOSConnectApplication | null;
	}> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSClaimViewResponse = {
	/** The agent registration ID. */
	id?: string | null;
	/** Current status of the agent registration. */
	status?: string | null;
	/** The user code the agent needs to complete the claim. Null while the user must first consent at claim/approve. */
	user_code?: string | null;
	/** Organizations the user belongs to, offered as placement choices. */
	organizations?: Array<{
		/** The organization ID. */
		id?: string | null;
		/** The organization name. */
		name?: string | null;
	}> | null;
	/** The agent client asking for access. Present when consent is required. */
	agent_client?: {
		/** The agent client application ID. */
		id?: string | null;
		/** The agent client name. */
		name?: string | null;
	} | null;
	/** The resource the agent asks to access. Present when consent is required. */
	resource?: {
		/** The URI of the resource the agent asks to access. */
		uri?: string | null;
	} | null;
	/** The selected (or only) organization. Null while the user must choose one. Present when consent is required. */
	organization?: {
		/** The organization ID. */
		id?: string | null;
		/** The organization name. */
		name?: string | null;
	} | null;
	/** Agent profiles the user may grant in the organization. Empty when none is eligible. Present when consent is required. */
	agent_profiles?: Array<{
		/** The agent blueprint ID. */
		id?: string | null;
		/** The agent blueprint name. */
		name?: string | null;
		/** How the profile enforces its permissions. */
		permissions_enforcement?: string | null;
		/** Permission slugs the user may grant. */
		permissions?: Array<string> | null;
	}> | null;
};

export type WorkOSClientApiTokenResponse = {
	/** The Widgets API token. */
	token?: string | null;
};

export type WorkOSConnectApplication = {
	/** Distinguishes the connect application object. */
	object?: string | null;
	/** The unique ID of the connect application. */
	id?: string | null;
	/** The client ID of the connect application. */
	client_id?: string | null;
	/** A description of the connect application. */
	description?: string | null;
	/** The name of the connect application. */
	name?: string | null;
	/** The scopes available for this application. */
	scopes?: Array<string> | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
} & (
	| ({
			/** The type of the application. */
			application_type?: string | null;
			/** The redirect URIs configured for this application. */
			redirect_uris?: Array<{
				/** The redirect URI for the application. */
				uri?: string | null;
				/** Whether this is the default redirect URI. */
				default?: boolean | null;
			}> | null;
			/** The CORS origins allowed to call the OAuth token endpoint for this application from a browser. */
			cors_origins?: Array<string> | null;
			/** Whether the application uses PKCE for authorization. */
			uses_pkce?: boolean | null;
	  } & (
			| {
					/** Whether the application is a first-party application. */
					is_first_party?: boolean | null;
			  }
			| {
					/** Whether the application is a first-party application. */
					is_first_party?: boolean | null;
					/** Whether the application was dynamically registered. */
					was_dynamically_registered?: boolean | null;
					/** The ID of the organization the application belongs to. */
					organization_id?: string | null;
			  }
			| {
					/** Whether the application is a first-party application. */
					is_first_party?: boolean | null;
					/** Whether the application was dynamically registered. */
					was_dynamically_registered?: boolean | null;
			  }
	  ))
	| {
			/** The type of the application. */
			application_type?: string | null;
			/** The ID of the organization the application belongs to. */
			organization_id?: string | null;
	  }
);

export type WorkOSConnectApplicationList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSConnectApplication> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSConnectedAccount = {
	/** Distinguishes the connected account object. */
	object?: string | null;
	/** The unique identifier of the connected account. */
	id?: string | null;
	/** Whether this row is the compatibility connection visible to undeclared clients or a standard peer for plural-aware clients. The role does not indicate preference or creation order. */
	connection_role?: string | null;
	/** A best-effort identifier for the provider account this connection points at. It is correlation metadata, not the connection identifier or a selector. */
	account_identifier?: string | null;
	/** A mutable, non-unique display name for the provider account connection. */
	account_display_name?: string | null;
	/** The [User](/reference/authkit/user) identifier associated with this connection. */
	user_id?: string | null;
	/** The [Organization](/reference/organization) identifier associated with this connection, or `null` if not scoped to an organization. */
	organization_id?: string | null;
	/** The OAuth scopes granted for this connection. */
	scopes?: Array<string> | null;
	/** The authentication method used for this connection (`oauth`, `api_key`, or `client_credentials`). Defaults to `oauth` if absent. */
	auth_method?: string | null;
	/** The last four characters of the API key, or `null` for OAuth connections. */
	api_key_last_4?: string | null;
	/** The client ID supplied for this connection. Only present when `auth_method` is `client_credentials`. */
	client_id?: string | null;
	/** The last four characters of the client secret supplied for this connection, or `null` when it can't be read. Only present when `auth_method` is `client_credentials`. */
	client_secret_last_4?: string | null;
	/** The connection-level configuration values stored for this connection — the fields the provider declares at `installation` scope, excluding secret and undeclared fields. Returned for every authentication method; empty when no stored values can be disclosed. */
	config?: { [key: string]: string } | null;
	/** The state of the connected account: - `connected`: The connection is active and tokens are valid. - `needs_reauthorization`: The user needs to reauthorize the connection, typically because required scopes have changed. `state_reason` explains why when WorkOS invalidated the connection itself. -… */
	state?: string | null;
	/** The [User](/reference/authkit/user) whose authorization established this connection. `null` when the connection is developer-managed or its establisher is unknown, and when the establishing member lost access to the organization — in which case `state_reason` is… */
	established_by_user_id?: string | null;
	/** Why WorkOS put the connection in its current `state`, or `null` when there is no WorkOS-recorded reason: - `establishing_member_membership_ended`: The member who established this organization-owned connection is no longer an active member of the organization, so its credentials were cleared. An… */
	state_reason?: string | null;
	/** The timestamp when the connection was created. */
	created_at?: string | null;
	/** The timestamp when the connection was last updated. */
	updated_at?: string | null;
	/** Non-blocking warnings about an explicitly supplied label. Only writes return it, and only when another connection already uses the label; reads omit it. */
	warnings?: Array<{
		code?: string | null;
		/** A human-readable explanation of the non-blocking warning. */
		message?: string | null;
	}> | null;
};

export type WorkOSConnection = {
	/** Distinguishes the Connection object. */
	object?: string | null;
	/** Unique identifier for the Connection. */
	id?: string | null;
	/** Unique identifier for the Organization in which the Connection resides. */
	organization_id?: string | null;
	/** The type of the SSO Connection used to authenticate the user. The Connection type may be used to dynamically generate authorization URLs. */
	connection_type?: string | null;
	/** A human-readable name for the Connection. This will most commonly be the organization's name. */
	name?: string | null;
	/** Indicates whether a Connection is able to authenticate users. */
	state?: string | null;
	/** Deprecated. Use `state` instead. */
	status?: string | null;
	/** List of Organization Domains. */
	domains?: Array<{
		/** Unique identifier for the Connection Domain. */
		id?: string | null;
		/** Distinguishes the Connection Domain object. */
		object?: string | null;
		/** The domain value. */
		domain?: string | null;
	}> | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSConnectionList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSConnection> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSCorsOriginResponse = {
	/** Distinguishes the CORS origin object. */
	object?: string | null;
	/** Unique identifier of the CORS origin. */
	id?: string | null;
	/** The origin URL. */
	origin?: string | null;
	/** Timestamp when the CORS origin was created. */
	created_at?: string | null;
	/** Timestamp when the CORS origin was last updated. */
	updated_at?: string | null;
};

export type WorkOSCreateDataKeyResponse = {
	/** Map of values used to determine the encryption key. */
	context?: { [key: string]: string } | null;
	/** Base64-encoded data encryption key. */
	data_key?: string | null;
	/** Base64-encoded encrypted data key blob. */
	encrypted_keys?: string | null;
	/** Unique identifier for the generated data key. */
	id?: string | null;
};

export type WorkOSDataIntegration = {
	/** Distinguishes the Data Integration object. */
	object?: string | null;
	/** Unique identifier of the Data Integration. */
	id?: string | null;
	/** The provider slug for this Data Integration. */
	slug?: string | null;
	/** The integration type derived from the provider. */
	integration_type?: string | null;
	/** Who owns the Data Integration: `user` when users connect their own accounts, `organization` when organizations connect. Fixed at creation. */
	ownership?: string | null;
	/** An optional description of the Data Integration. */
	description?: string | null;
	/** Whether the Data Integration is enabled. */
	enabled?: boolean | null;
	/** The state of the Data Integration. */
	state?: string | null;
	/** The OAuth scopes configured for the Data Integration. `null` when the provider's configured scopes are used. */
	scopes?: Array<string> | null;
	/** The OAuth redirect URI to register with the provider when configuring the custom application. Empty for `api_key` and `client_credentials` integrations, which run no authorization redirect. */
	redirect_uri?: string | null;
	/** How accounts authenticate with the provider for this Data Integration. */
	auth_methods?: Array<string> | null;
	/** The integration-level OAuth app credentials. `null` for `api_key` and `client_credentials` integrations, which hold no integration-level credentials (secrets are installed per-tenant). */
	credentials?: {
		/** The credentials type. `custom` uses your own OAuth app credentials; `organization` has each organization supply its own credentials (so `client_id`/`redacted_client_secret` are null on the integration itself). */
		type?: string | null;
		/** The OAuth client ID configured for the provider app. Null for `organization` credentials. */
		client_id?: string | null;
		/** The last four characters of the OAuth client secret. The full secret is never returned. Null for `organization` credentials. */
		redacted_client_secret?: string | null;
	} | null;
	/** The tenant installation created when an API key was supplied at creation time; `null` otherwise. Not populated on list/get responses. */
	installation?: {
		/** Unique identifier of the installation. */
		id?: string | null;
		/** Whether this is the compatibility connection visible to undeclared clients or a standard connection for plural-aware clients. */
		connection_role?: string | null;
		/** A best-effort provider account identifier used for correlation, not connection selection. */
		account_identifier?: string | null;
		/** A mutable, non-unique display name for this connection. */
		account_display_name?: string | null;
		/** The User the API key was installed for. Null on an `organization`-owned integration, whose installations belong to the organization. */
		user_id?: string | null;
		/** The Organization the installation is scoped to (or owned by, on an `organization`-owned integration), or null when unscoped. */
		organization_id?: string | null;
		/** The last four characters of the stored API key. The full key is never returned. */
		api_key_last_4?: string | null;
	} | null;
	/** Provider-specific config values set on the Data Integration (e.g. a Snowflake `account`), keyed by config field. Only fields the provider declares are accepted. */
	config?: { [key: string]: string } | null;
	/** The OAuth definition when this is a custom provider; `null` for built-in providers. */
	custom_provider?: {
		/** A descriptive name for the custom provider. */
		name?: string | null;
		/** The provider's OAuth authorization endpoint. */
		authorization_url?: string | null;
		/** The provider's OAuth token endpoint. */
		token_url?: string | null;
		/** The endpoint used to refresh tokens, if different from the token endpoint. */
		refresh_token_url?: string | null;
		/** Whether PKCE is used during the authorization code flow. */
		pkce_enabled?: boolean | null;
		/** The separator used to join requested scopes. */
		request_scope_separator?: string | null;
		/** Whether at least one scope must be selected when connecting an account. */
		scopes_required?: boolean | null;
		/** Whether a client secret is required for this provider. */
		client_secret_required?: boolean | null;
		/** Additional static query parameters appended to the authorization request. */
		additional_authorization_parameters?: { [key: string]: string } | null;
		/** The Content-Type used when exchanging the token request. */
		token_body_content_type?: string | null;
		/** How client credentials are sent when exchanging authorization codes and refreshing tokens. */
		authenticate_via?: string | null;
	} | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSDataIntegrationAccessTokenResponse =
	| {
			/** Indicates whether the access token is valid and ready for use, or if reauthorization is required. */
			active?: boolean | null;
			/** The [access token](/reference/pipes/access-token) object, present when `active` is `true`. */
			access_token?: {
				/** Distinguishes the access token object. */
				object?: string | null;
				/** The OAuth access token for the connected integration. */
				access_token?: string | null;
				/** The ISO-8601 formatted timestamp indicating when the access token expires. */
				expires_at?: string | null;
				/** The scopes granted to the access token. */
				scopes?: Array<string> | null;
				/** If the integration has requested scopes that aren't present on the access token, they're listed here. */
				missing_scopes?: Array<string> | null;
			} | null;
	  }
	| {
			/** Indicates whether the access token is valid and ready for use, or if reauthorization is required. */
			active?: boolean | null;
			/** - `"not_installed"`: The user does not have the integration installed. - `"needs_reauthorization"`: The user needs to reauthorize the integration. */
			error?: string | null;
	  };

export type WorkOSDataIntegrationAuthorizeUrlResponse = {
	/** The OAuth authorization URL to redirect the user to. */
	url?: string | null;
	/** Identifies this authorization. WorkOS adds it to `return_to` alongside `connect_code` or `error`. Store it in the user's session with the `code_verifier` and compare it when the user returns. */
	state?: string | null;
	/** `finish_required` when the request included `code_challenge`: the connection will be held until your app finishes it. Omitted otherwise. If you sent `code_challenge` and this is missing, don't redirect the user. */
	completion?: string | null;
};

export type WorkOSDataIntegrationConfigurationListResponse = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** A list of data integration configurations for the organization. */
	data?: Array<WorkOSDataIntegrationConfigurationResponse> | null;
};

export type WorkOSDataIntegrationConfigurationResponse = {
	/** Distinguishes the data integration configuration object. */
	object?: string | null;
	/** The unique identifier of the data integration. */
	id?: string | null;
	/** The [Organization](/reference/organization) this configuration applies to. */
	organization_id?: string | null;
	/** The slug identifier of the provider (e.g., `github`, `slack`, `notion`). */
	slug?: string | null;
	/** The display name of the data integration. */
	name?: string | null;
	/** Whether the integration is enabled for this organization. Reflects the organization override when one exists, otherwise the provider default. */
	enabled?: boolean | null;
	/** The OAuth scopes in effect for this organization. Reflects the organization override when one is set, otherwise the provider scopes, or `null` when none are configured. */
	scopes?: Array<string> | null;
	/** The provider-specific config values in effect for this organization, keyed by config field. Reflects the organization override for organization-credential providers, otherwise the provider root. Empty when none are configured. */
	config?: { [key: string]: string } | null;
	/** The timestamp when the configuration was created. */
	created_at?: string | null;
	/** The timestamp when the configuration was last updated. */
	updated_at?: string | null;
	credentials?: WorkOSDataIntegrationCredentials | null;
};

/** Organization-managed OAuth credential configuration. Present only for integrations whose credentials are supplied by the organization; absent otherwise. */
export type WorkOSDataIntegrationCredentials = {
	/** The credentials type for this integration (e.g., `shared`, `custom`, or `organization`). */
	credentials_type?: string | null;
	/** Whether the organization has supplied OAuth credentials for this integration. */
	has_credentials?: boolean | null;
	/** The OAuth client ID supplied by the organization, or `null` when none is configured. */
	client_id?: string | null;
	/** The last four characters of the organization-supplied OAuth client secret, or `null` when none is configured. */
	client_secret_last_four?: string | null;
	/** The redirect URI to register with the provider when configuring the organization-managed OAuth application. */
	redirect_uri?: string | null;
};

export type WorkOSDataIntegrationCredentialsResponse =
	| {
			/** Indicates credentials are available. */
			active?: boolean | null;
			/** The credential object containing the vended secret. */
			credential?: WorkOSDataIntegrationVendedCredential | null;
	  }
	| {
			/** Indicates credentials are not available. */
			active?: boolean | null;
			/** The reason credentials are unavailable. Additional values may be added in the future; handle unknown values gracefully. - `"not_installed"`: The user does not have the integration installed. - `"needs_reauthorization"`: The user needs to reauthorize the integration. */
			error?: string | null;
	  };

export type WorkOSDataIntegrationFinishConnectionResponse = {
	/** The connected account that was saved. */
	connected_account?: WorkOSConnectedAccount | null;
};

export type WorkOSDataIntegrationList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSDataIntegration> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSDataIntegrationVendedCredential =
	| {
			/** Distinguishes the credential object. */
			object?: string | null;
			/** The authentication method for this credential. Additional values may be added in the future; handle unknown values gracefully. */
			auth_method?: string | null;
			/** The vended secret. An OAuth access token when `auth_method` is `oauth`, the API key when `api_key`, or the client-credentials access token when `client_credentials`. */
			value?: string | null;
			/** The ISO-8601 formatted timestamp indicating when the credential expires, or `null` if it does not expire. Present for `oauth` and `client_credentials` credentials; absent for `api_key`. */
			expires_at?: string | null;
			/** The scopes granted to the access token. Present for `oauth` and `client_credentials` credentials; absent for `api_key`. */
			scopes?: Array<string> | null;
			/** If the integration has requested scopes that aren't present on the access token, they're listed here. Present for `oauth` and `client_credentials` credentials; absent for `api_key`. */
			missing_scopes?: Array<string> | null;
			/** Non-sensitive fields captured from the provider token response (e.g. Salesforce `instance_url`), as configured for the provider. Captured on OAuth code exchange and refresh, and on each `client_credentials` mint. A field a later OAuth refresh omits keeps its stored value. Present for `oauth` and… */
			metadata?: Record<string, WorkOSJsonValue> | null;
			/** Provider-declared, non-secret config from the installation snapshot, with current defaults for unset fields. Includes both integration- and installation-scope fields; omits undeclared fields and fields marked secret. Use these values to address a per-tenant host, such as Snowflake's `account` or… */
			config?: { [key: string]: string } | null;
	  }
	| {
			/** Distinguishes the credential object. */
			object?: string | null;
			/** The authentication method for this credential. Additional values may be added in the future; handle unknown values gracefully. */
			auth_method?: string | null;
			/** The API key secret. */
			value?: string | null;
			/** Provider-declared, non-secret config from the installation snapshot, with current defaults for unset fields. Includes both integration- and installation-scope fields; omits undeclared fields and fields marked secret. Use these values to address a per-tenant host, such as Snowflake's `account` or… */
			config?: { [key: string]: string } | null;
	  }
	| {
			/** Distinguishes the credential object. */
			object?: string | null;
			/** The authentication method for this credential. Additional values may be added in the future; handle unknown values gracefully. */
			auth_method?: string | null;
			/** The client-credentials access token. */
			value?: string | null;
			/** The ISO-8601 formatted timestamp indicating when the credential expires. */
			expires_at?: string | null;
			/** The scopes granted to the access token. */
			scopes?: Array<string> | null;
			/** If the integration has requested scopes that aren't present on the access token, they're listed here. The scopes granted to a client-credentials token are governed by the connected organization's client application, so the integration's configured scopes are requests or defaults rather than… */
			missing_scopes?: Array<string> | null;
			/** Non-sensitive fields captured from the provider token response (e.g. Salesforce `instance_url`), as configured for the provider. Captured on OAuth code exchange and refresh, and on each `client_credentials` mint. A field a later OAuth refresh omits keeps its stored value. Present for `oauth` and… */
			metadata?: Record<string, WorkOSJsonValue> | null;
			/** Provider-declared, non-secret config from the installation snapshot, with current defaults for unset fields. Includes both integration- and installation-scope fields; omits undeclared fields and fields marked secret. Use these values to address a per-tenant host, such as Snowflake's `account` or… */
			config?: { [key: string]: string } | null;
	  };

export type WorkOSDataIntegrationsListResponse = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** A list of [providers](/reference/pipes/provider), each including the legacy `connected_account` field and the additive `connected_accounts` collection. */
	data?: Array<{
		/** Distinguishes the data provider object. */
		object?: string | null;
		/** The unique identifier of the provider. */
		id?: string | null;
		/** The display name of the provider (e.g., "GitHub", "Slack"). */
		name?: string | null;
		/** A description of the provider explaining how it will be used, if configured. */
		description?: string | null;
		/** The slug identifier used in API calls (e.g., `github`, `slack`, `notion`). */
		slug?: string | null;
		/** The type of integration (e.g., `github`, `slack`). */
		integration_type?: string | null;
		/** The type of credentials used by the provider (e.g., `oauth2`). */
		credentials_type?: string | null;
		/** The OAuth scopes configured for this provider, or `null` if none are configured. */
		scopes?: Array<string> | null;
		/** The authentication methods supported by this provider (`oauth`, `api_key`, `client_credentials`, or a combination). Defaults to `["oauth"]` if absent. */
		auth_methods?: Array<string> | null;
		/** Who owns connections made through this provider: `user` for connections owned by individual users, or `organization` for a connection shared by every member of the organization. A provider row can exist before any connected account does. */
		connection_owner?: string | null;
		/** Use `connection_owner` instead. Legacy spelling of the same value: `userland_user` corresponds to `connection_owner: "user"` and `organization` to `connection_owner: "organization"`. */
		ownership?: string | null;
		/** The timestamp when the provider was created. */
		created_at?: string | null;
		/** The timestamp when the provider was last updated. */
		updated_at?: string | null;
		/** Use integration_type instead. */
		integrationType?: string | null;
		/** Use credentials_type instead. */
		credentialsType?: string | null;
		/** Use created_at instead. */
		createdAt?: string | null;
		/** Use updated_at instead. */
		updatedAt?: string | null;
		/** The user's compatibility [connected account](/reference/pipes/connected-account) for this provider, or `null` when the compatibility slot is empty. This legacy field never selects a standard connection. */
		connected_account?: {
			/** Distinguishes the connected account object. */
			object?: string | null;
			/** The unique identifier of the connected account. */
			id?: string | null;
			/** Whether this row is the compatibility connection visible to undeclared clients or a standard peer for plural-aware clients. The role does not indicate preference or creation order. */
			connection_role?: string | null;
			/** A best-effort identifier for the provider account this connection points at. It is correlation metadata, not the connection identifier or a selector. */
			account_identifier?: string | null;
			/** A mutable, non-unique display name for the provider account connection. */
			account_display_name?: string | null;
			/** The [User](/reference/authkit/user) identifier associated with this connection. */
			user_id?: string | null;
			/** The [Organization](/reference/organization) identifier associated with this connection, or `null` if not scoped to an organization. */
			organization_id?: string | null;
			/** The OAuth scopes granted for this connection. */
			scopes?: Array<string> | null;
			/** The authentication method used for this connection (`oauth`, `api_key`, or `client_credentials`). Defaults to `oauth` if absent. */
			auth_method?: string | null;
			/** The last four characters of the API key, or `null` for OAuth connections. */
			api_key_last_4?: string | null;
			/** The client ID supplied for this connection. Only present when `auth_method` is `client_credentials`. */
			client_id?: string | null;
			/** The last four characters of the client secret supplied for this connection, or `null` when it can't be read. Only present when `auth_method` is `client_credentials`. */
			client_secret_last_4?: string | null;
			/** The connection-level configuration values stored for this connection — the fields the provider declares at `installation` scope, excluding secret and undeclared fields. Returned for every authentication method; empty when no stored values can be disclosed. */
			config?: { [key: string]: string } | null;
			/** The state of the connected account: - `connected`: The connection is active and tokens are valid. - `needs_reauthorization`: The user needs to reauthorize the connection, typically because required scopes have changed. `state_reason` explains why when WorkOS invalidated the connection itself. -… */
			state?: string | null;
			/** The [User](/reference/authkit/user) whose authorization established this connection. `null` when the connection is developer-managed or its establisher is unknown, and when the establishing member lost access to the organization — in which case `state_reason` is… */
			established_by_user_id?: string | null;
			/** Why WorkOS put the connection in its current `state`, or `null` when there is no WorkOS-recorded reason: - `establishing_member_membership_ended`: The member who established this organization-owned connection is no longer an active member of the organization, so its credentials were cleared. An… */
			state_reason?: string | null;
			/** The timestamp when the connection was created. */
			created_at?: string | null;
			/** The timestamp when the connection was last updated. */
			updated_at?: string | null;
			/** Non-blocking warnings about an explicitly supplied label. Only writes return it, and only when another connection already uses the label; reads omit it. */
			warnings?: Array<{
				code?: string | null;
				/** A human-readable explanation of the non-blocking warning. */
				message?: string | null;
			}> | null;
			/** Use `user_id` instead. */
			userlandUserId?: string | null;
			/** Use `organization_id` instead. */
			organizationId?: string | null;
			/** Use `created_at` instead. */
			createdAt?: string | null;
			/** Use `updated_at` instead. */
			updatedAt?: string | null;
		} | null;
		/** The user's connected accounts for this provider in the requested ownership context. This contains only the compatibility connection unless `supports_multiple_connections` is `true`. */
		connected_accounts?: Array<{
			/** Distinguishes the connected account object. */
			object?: string | null;
			/** The unique identifier of the connected account. */
			id?: string | null;
			/** Whether this row is the compatibility connection visible to undeclared clients or a standard peer for plural-aware clients. The role does not indicate preference or creation order. */
			connection_role?: string | null;
			/** A best-effort identifier for the provider account this connection points at. It is correlation metadata, not the connection identifier or a selector. */
			account_identifier?: string | null;
			/** A mutable, non-unique display name for the provider account connection. */
			account_display_name?: string | null;
			/** The [User](/reference/authkit/user) identifier associated with this connection. */
			user_id?: string | null;
			/** The [Organization](/reference/organization) identifier associated with this connection, or `null` if not scoped to an organization. */
			organization_id?: string | null;
			/** The OAuth scopes granted for this connection. */
			scopes?: Array<string> | null;
			/** The authentication method used for this connection (`oauth`, `api_key`, or `client_credentials`). Defaults to `oauth` if absent. */
			auth_method?: string | null;
			/** The last four characters of the API key, or `null` for OAuth connections. */
			api_key_last_4?: string | null;
			/** The client ID supplied for this connection. Only present when `auth_method` is `client_credentials`. */
			client_id?: string | null;
			/** The last four characters of the client secret supplied for this connection, or `null` when it can't be read. Only present when `auth_method` is `client_credentials`. */
			client_secret_last_4?: string | null;
			/** The connection-level configuration values stored for this connection — the fields the provider declares at `installation` scope, excluding secret and undeclared fields. Returned for every authentication method; empty when no stored values can be disclosed. */
			config?: { [key: string]: string } | null;
			/** The state of the connected account: - `connected`: The connection is active and tokens are valid. - `needs_reauthorization`: The user needs to reauthorize the connection, typically because required scopes have changed. `state_reason` explains why when WorkOS invalidated the connection itself. -… */
			state?: string | null;
			/** The [User](/reference/authkit/user) whose authorization established this connection. `null` when the connection is developer-managed or its establisher is unknown, and when the establishing member lost access to the organization — in which case `state_reason` is… */
			established_by_user_id?: string | null;
			/** Why WorkOS put the connection in its current `state`, or `null` when there is no WorkOS-recorded reason: - `establishing_member_membership_ended`: The member who established this organization-owned connection is no longer an active member of the organization, so its credentials were cleared. An… */
			state_reason?: string | null;
			/** The timestamp when the connection was created. */
			created_at?: string | null;
			/** The timestamp when the connection was last updated. */
			updated_at?: string | null;
			/** Non-blocking warnings about an explicitly supplied label. Only writes return it, and only when another connection already uses the label; reads omit it. */
			warnings?: Array<{
				code?: string | null;
				/** A human-readable explanation of the non-blocking warning. */
				message?: string | null;
			}> | null;
			/** Use `user_id` instead. */
			userlandUserId?: string | null;
			/** Use `organization_id` instead. */
			organizationId?: string | null;
			/** Use `created_at` instead. */
			createdAt?: string | null;
			/** Use `updated_at` instead. */
			updatedAt?: string | null;
		}> | null;
	}> | null;
};

export type WorkOSDecryptResponse = {
	/** Base64-encoded decrypted data key. */
	data_key?: string | null;
	/** Unique identifier of the decrypted data key. */
	id?: string | null;
};

export type WorkOSDeleteObjectResponse = {
	/** Name of the deleted object. */
	name?: string | null;
	/** Whether the deletion succeeded. */
	success?: boolean | null;
};

export type WorkOSDeleteVaultKeyResponse = {
	/** Timestamp after which the key material is destroyed. This can be more than 7 days away. */
	scheduled_deletion?: string | null;
	/** Whether the deletion was scheduled. */
	success?: boolean | null;
};

export type WorkOSDirectory = {
	/** Distinguishes the Directory object. */
	object?: string | null;
	/** Unique identifier for the Directory. */
	id?: string | null;
	/** The unique identifier for the Organization in which the directory resides. */
	organization_id?: string | null;
	/** External Key for the Directory. */
	external_key?: string | null;
	/** The type of external Directory Provider integrated with. */
	type?: string | null;
	/** Describes whether the Directory has been successfully connected to an external provider. */
	state?: string | null;
	/** The name of the directory. */
	name?: string | null;
	/** The URL associated with an Enterprise Client. */
	domain?: string | null;
	/** Aggregate counts of directory users and groups synced from the provider. */
	metadata?: {
		/** Counts of active and inactive directory users. */
		users?: {
			/** Count of active directory users. */
			active?: number | null;
			/** Count of inactive directory users. */
			inactive?: number | null;
		} | null;
		/** Count of directory groups. */
		groups?: number | null;
	} | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSDirectoryGroup = {
	/** Distinguishes the Directory Group object. */
	object?: string | null;
	/** Unique identifier for the Directory Group. */
	id?: string | null;
	/** Unique identifier for the group, assigned by the Directory Provider. Different Directory Providers use different ID formats. */
	idp_id?: string | null;
	/** The identifier of the Directory the Directory Group belongs to. */
	directory_id?: string | null;
	/** The identifier for the Organization in which the Directory resides. */
	organization_id?: string | null;
	/** The name of the Directory Group. */
	name?: string | null;
	/** The raw attributes received from the directory provider. */
	raw_attributes?: Record<string, WorkOSJsonValue> | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSDirectoryList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSDirectory> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSDirectorySyncResponse = {
	/** The sync request was queued for asynchronous processing. This does not indicate that the sync has started or completed. */
	status?: string | null;
};

export type WorkOSDirectoryUser = {
	/** Distinguishes the Directory User object. */
	object?: string | null;
	/** Unique identifier for the Directory User. */
	id?: string | null;
	/** The identifier of the Directory the Directory User belongs to. */
	directory_id?: string | null;
	/** The identifier for the Organization in which the Directory resides. */
	organization_id?: string | null;
	/** Unique identifier for the user, assigned by the Directory Provider. Different Directory Providers use different ID formats. */
	idp_id?: string | null;
	/** The email address of the user. */
	email?: string | null;
	/** The first name of the user. */
	first_name?: string | null;
	/** The last name of the user. */
	last_name?: string | null;
	/** The full name of the user. */
	name?: string | null;
	/** A list of email addresses for the user. */
	emails?: Array<{
		/** Whether this is the primary email address. */
		primary?: boolean | null;
		/** The type of email address. */
		type?: string | null;
		/** The email address value. */
		value?: string | null;
	}> | null;
	/** The job title of the user. */
	job_title?: string | null;
	/** The username of the user. */
	username?: string | null;
	/** The state of the user. */
	state?: string | null;
	/** The raw attributes received from the directory provider. */
	raw_attributes?: Record<string, WorkOSJsonValue> | null;
	/** An object containing the custom attribute mapping for the Directory Provider. */
	custom_attributes?: Record<string, WorkOSJsonValue> | null;
	role?: WorkOSSlimRole | null;
	/** All roles assigned to the user. */
	roles?: Array<WorkOSSlimRole> | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSEmailChange = {
	/** Distinguishes the email change object. */
	object?: string | null;
	user?: WorkOSUserlandUser | null;
	/** The new email address the user is changing to. */
	new_email?: string | null;
	/** The timestamp when the email change code expires. */
	expires_at?: string | null;
	/** The timestamp when the email change challenge was created. */
	created_at?: string | null;
};

export type WorkOSEmailVerification = {
	/** Distinguishes the email verification object. */
	object?: string | null;
	/** The unique ID of the email verification code. */
	id?: string | null;
	/** The unique ID of the user. */
	user_id?: string | null;
	/** The email address of the user. */
	email?: string | null;
	/** The timestamp when the email verification code expires. */
	expires_at?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
	/** The code used to verify the email. */
	code?: string | null;
};

/** The actor who performed the action. */
export type WorkOSEventContextActorDto = {
	/** Unique identifier of the actor. */
	id?: string | null;
	/** The source of the actor that performed the action. */
	source?: string | null;
	/** The name of the actor. */
	name?: string | null;
};

/** Additional context about the event. */
export type WorkOSEventContextDto = {
	/** The Google Analytics client ID. */
	google_analytics_client_id?: string | null;
	/** The Google Analytics sessions associated with the event. */
	google_analytics_sessions?: Array<{
		/** The Google Analytics container ID. */
		containerId?: string | null;
		/** The Google Analytics session ID. */
		sessionId?: string | null;
		/** The Google Analytics session number. */
		sessionNumber?: string | null;
	}> | null;
	/** The anonymous ID from analytics. */
	ajs_anonymous_id?: string | null;
	/** The client ID associated with the event. */
	client_id?: string | null;
	actor?: WorkOSEventContextActorDto | null;
	/** Attributes that changed from their previous values. */
	previous_attributes?: Record<string, WorkOSJsonValue> | null;
};

export type WorkOSEventList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSEventSchema> | null;
	/** Pagination cursor for navigating to the next page of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

/** An event emitted by WorkOS. */
export type WorkOSEventSchema = {
	/** Distinguishes the Event object. */
	object?: string | null;
	/** Unique identifier for the Event. */
	id?: string | null;
	/** The type of event that occurred. */
	event?: string | null;
	/** The event payload. */
	data?: Record<string, WorkOSJsonValue> | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** Additional context about the event. */
	context?: Record<string, WorkOSJsonValue> | null;
} & (
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The ID of the action endpoint. */
				action_endpoint_id?: string | null;
				/** The ID of the action execution. */
				action_execution_id?: string | null;
				/** The type of action that was denied. */
				type?: string | null;
				/** The verdict of the action. */
				verdict?: string | null;
				/** The ID of the user. */
				user_id?: string | null;
				/** The ID of the organization. */
				organization_id?: string | null;
				/** The email address of the user. */
				email?: string | null;
				/** The IP address of the request. */
				ip_address?: string | null;
				/** The user agent of the request. */
				user_agent?: string | null;
			} | null;
			context?: WorkOSEventContextDto | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The ID of the action endpoint. */
				action_endpoint_id?: string | null;
				/** The ID of the action execution. */
				action_execution_id?: string | null;
				/** The type of action that was denied. */
				type?: string | null;
				/** The verdict of the action. */
				verdict?: string | null;
				/** The ID of the organization. */
				organization_id?: string | null;
				/** The email address of the user. */
				email?: string | null;
				/** The IP address of the request. */
				ip_address?: string | null;
				/** The user agent of the request. */
				user_agent?: string | null;
			} | null;
			context?: WorkOSEventContextDto | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the agent blueprint object. */
				object?: string | null;
				/** Unique identifier of the agent blueprint. */
				id?: string | null;
				/** Human-readable name of the agent blueprint. */
				name?: string | null;
				/** Human-readable description of the agent blueprint. */
				description?: string | null;
				/** How delegated access token permissions are derived: `rbac` keeps only the permissions the user's current roles still hold, `static` keeps every delegated permission regardless of the user's roles. Absent from events emitted before this field was added. */
				permissions_enforcement?: string | null;
				/** Authorization methods that may mint grants or sessions for this blueprint: `api_key`, `mcp`, `ema`, and/or `agent_registration`. Absent from events emitted before this field was added. */
				allowed_auth_methods?: Array<string> | null;
				/** Deprecated: use `scoped_permissions`. Slugs of every permission in the ceiling, across all instance types. */
				permissions?: Array<string> | null;
				/** Permissions forming the ceiling on what sessions minted from this blueprint may do, with the instance types that receive each one. Absent from events emitted before this field was added. */
				scoped_permissions?: Array<{
					/** Slug of the permission. */
					slug?: string | null;
					/** Instance types whose sessions receive the permission: any of `delegated`, `autonomous`, and `anonymous`. */
					instance_types?: Array<string> | null;
				}> | null;
				/** Who may mint sessions from this blueprint. */
				invocable_by?: {
					/** Role slugs whose members may mint user-delegated sessions from this blueprint. */
					role_slugs?: Array<string> | null;
					/** Organizations in which autonomous sessions may be minted from this blueprint. */
					organization_ids?: Array<string> | null;
				} | null;
				/** How sessions may be minted from this blueprint. */
				invocable_as?: {
					/** Instance types that may be minted from this blueprint: `delegated` (acting for a user) and/or `autonomous` (acting as the agent itself). */
					instance_types?: Array<string> | null;
				} | null;
				/** Token and session lifetimes for sessions minted from this blueprint. */
				session_settings?: {
					/** Maximum lifetime of a session in seconds; refreshes never extend a session past this. */
					max_age_seconds?: number | null;
					/** Lifetime of each minted access token in seconds. */
					access_token_ttl_seconds?: number | null;
					/** Lifetime of each rotated refresh token in seconds. */
					refresh_token_ttl_seconds?: number | null;
				} | null;
				/** The timestamp when the agent blueprint was created. */
				created_at?: string | null;
				/** The timestamp when the agent blueprint was last updated. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the agent blueprint object. */
				object?: string | null;
				/** Unique identifier of the agent blueprint. */
				id?: string | null;
				/** Human-readable name of the agent blueprint. */
				name?: string | null;
				/** The timestamp when the agent blueprint was created. */
				created_at?: string | null;
				/** The timestamp when the agent blueprint was last updated. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the agent identity object. */
				object?: string | null;
				/** The ID of the agent identity that was deleted. This includes identities that were kept as tombstones after a merge. */
				id?: string | null;
				/** The ID of the environment the identity belonged to. */
				environment_id?: string | null;
				/** The timestamp when the agent identity was deleted. */
				deleted_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the agent identity merge object. */
				object?: string | null;
				/** The ID of the agent identity that was merged away. It is kept as a tombstone and no longer takes registrations. */
				from_agent_identity_id?: string | null;
				/** The ID of the surviving agent identity. */
				to_agent_identity_id?: string | null;
				/** The ID of the agent registration whose claim caused the merge. It now belongs to the surviving identity. */
				agent_registration_id?: string | null;
				/** The ID of the environment both identities belong to. */
				environment_id?: string | null;
				/** The timestamp when the identities were merged. */
				merged_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the agent instance object. */
				object?: string | null;
				/** Unique identifier of the agent instance. */
				id?: string | null;
				/** The agent blueprint this instance was minted from. */
				agent_blueprint_id?: string | null;
				/** The organization the instance acts within. */
				organization_id?: string | null;
				/** The organization membership the instance acts on behalf of; `null` for an autonomous instance. */
				organization_membership_id?: string | null;
				/** Whether the instance acts on behalf of a user (`delegated`), as itself within an organization (`autonomous`), or for no user through an unclaimed agent registration (`anonymous`). */
				type?: string | null;
				/** The timestamp when the agent instance was created. */
				created_at?: string | null;
				/** The timestamp when the agent instance was last updated. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the agent instance session object. */
				object?: string | null;
				/** Unique identifier of the agent instance session. */
				id?: string | null;
				/** The agent instance the session belongs to. */
				agent_instance_id?: string | null;
				/** The organization the owning agent instance belongs to. */
				organization_id?: string | null;
				/** Timestamp when the session expires. */
				expires_at?: string | null;
				/** Timestamp when the session was revoked; `null` if it has not been revoked. */
				revoked_at?: string | null;
				/** The timestamp when the session was created. */
				created_at?: string | null;
				/** The timestamp when the session was last updated. */
				updated_at?: string | null;
				/** The permissions granted to the session at mint time. */
				permission_slugs?: Array<string> | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the agent instance session object. */
				object?: string | null;
				/** Unique identifier of the agent instance session. */
				id?: string | null;
				/** The agent instance the session belongs to. */
				agent_instance_id?: string | null;
				/** The organization the owning agent instance belongs to. */
				organization_id?: string | null;
				/** Timestamp when the session expires. */
				expires_at?: string | null;
				/** Timestamp when the session was revoked; `null` if it has not been revoked. */
				revoked_at?: string | null;
				/** The timestamp when the session was created. */
				created_at?: string | null;
				/** The timestamp when the session was last updated. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the agent registration claim attempt object. */
				object?: string | null;
				/** Unique identifier of the agent registration claim attempt. */
				id?: string | null;
				/** The ID of the agent registration. */
				agent_registration_id?: string | null;
				/** The ID of the agent registration claim. */
				agent_registration_claim_id?: string | null;
				/** The login hint for the claim attempt. */
				login_hint?: string | null;
				/** The timestamp when the claim attempt expires. */
				expires_at?: string | null;
				/** The timestamp when the claim attempt was created. */
				created_at?: string | null;
				/** The timestamp when the claim attempt was last updated. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the agent registration claim object. */
				object?: string | null;
				/** Unique identifier of the agent registration claim. */
				id?: string | null;
				/** The ID of the agent registration. */
				agent_registration_id?: string | null;
				/** The ID of the organization the registration belongs to. */
				organization_id?: string | null;
				/** The ID of the agent identity the registration belongs to after the claim. */
				agent_identity_id?: string | null;
				/** Whether this claim merged the registration's agent identity into an existing identity that already owned the claim email. When `true`, an `agent.identity.merged` event is also emitted. */
				agent_identity_merged?: boolean | null;
				/** The ID of the claim attempt that completed the claim. */
				completed_by_attempt_id?: string | null;
				/** The user who completed the claim. */
				claimed_by?: {
					/** The ID of the user who completed the claim. */
					user_id?: string | null;
					/** The ID of the organization the claiming user belongs to. */
					organization_id?: (string | string | null) | null;
				} | null;
				/** The timestamp when the claim was completed. */
				completed_at?: string | null;
				/** The timestamp when the claim was created. */
				created_at?: string | null;
				/** The timestamp when the claim was last updated. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the agent registration object. */
				object?: string | null;
				/** Unique identifier of the agent registration. */
				id?: string | null;
				/** The agent identity for this registration. */
				agent_identity?: {
					/** Distinguishes the agent identity object. */
					object?: string | null;
					/** Unique identifier of the agent identity. */
					id?: string | null;
					/** The ID of the userland user bound to this agent identity. */
					userland_user_id?: (string | string | null) | null;
				} | null;
				/** The ID of the organization the registration belongs to. */
				organization_id?: string | null;
				/** The current status of the registration. */
				status?: string | null;
				/** The kind of the registration. */
				kind?: string | null;
				/** The authentication method of the registration. */
				method?: string | null;
				/** The timestamp when the registration was created. */
				created_at?: string | null;
				/** The timestamp when the registration was last updated. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the agent registration credential object. */
				object?: string | null;
				/** Unique identifier of the agent registration credential. */
				id?: string | null;
				/** The ID of the agent registration. */
				agent_registration_id?: string | null;
				/** Details of the issued credential. */
				detail?:
					| (
							| {
									/** The kind of credential issued. */
									kind?: string | null;
									/** The ID of the issued API key. */
									api_key_id?: string | null;
							  }
							| {
									/** The kind of credential issued. */
									kind?: string | null;
									/** The JWT ID of the issued access token. */
									jti?: string | null;
									/** The timestamp when the access token expires. */
									expires_at?: (string | string | null) | null;
							  }
					  )
					| null;
				/** The timestamp when the credential was issued. */
				created_at?: string | null;
				/** The timestamp when the credential was last updated. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The agent registration that was deleted. */
				agent_registration_id?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The agent registration that expired. */
				agent_registration_id?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The agent registration that was moved. */
				agent_registration_id?: string | null;
				/** The agent-created organization the registration is moving off of. Migrate its resources to `to_organization_id`, then delete it. */
				from_organization_id?: string | null;
				/** The organization the registration now belongs to. */
				to_organization_id?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The agent registration whose identity assertion was refreshed. */
				agent_registration_id?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The agent registration that was revoked. */
				agent_registration_id?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the API key object. */
				object?: string | null;
				/** Unique identifier of the API key. */
				id?: string | null;
				/** The owner of the API key. */
				owner?:
					| (
							| {
									/** The type of the API key owner. */
									type?: string | null;
									/** The unique identifier of the API key owner. */
									id?: string | null;
							  }
							| {
									/** The type of the API key owner. */
									type?: string | null;
									/** The unique identifier of the user who owns the API key. */
									id?: string | null;
									/** The unique identifier of the organization the API key belongs to. */
									organization_id?: string | null;
							  }
					  )
					| null;
				/** The name of the API key. */
				name?: string | null;
				/** The obfuscated value of the API key. */
				obfuscated_value?: string | null;
				/** The timestamp when the API key was last used. */
				last_used_at?: string | null;
				/** Timestamp when the API Key expires. Null means the key does not expire. */
				expires_at?: string | null;
				/** The permissions granted to the API key. */
				permissions?: Array<string> | null;
				/** The timestamp when the API key was created. */
				created_at?: string | null;
				/** The timestamp when the API key was last updated. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the API key object. */
				object?: string | null;
				/** Unique identifier of the API key. */
				id?: string | null;
				/** The owner of the API key. */
				owner?:
					| (
							| {
									/** The type of the API key owner. */
									type?: string | null;
									/** The unique identifier of the API key owner. */
									id?: string | null;
							  }
							| {
									/** The type of the API key owner. */
									type?: string | null;
									/** The unique identifier of the user who owns the API key. */
									id?: string | null;
									/** The unique identifier of the organization the API key belongs to. */
									organization_id?: string | null;
							  }
					  )
					| null;
				/** The name of the API key. */
				name?: string | null;
				/** The obfuscated value of the API key. */
				obfuscated_value?: string | null;
				/** The timestamp when the API key was last used. */
				last_used_at?: string | null;
				/** Timestamp when the API Key expires. Null means the key does not expire. */
				expires_at?: string | null;
				/** The permissions granted to the API key. */
				permissions?: Array<string> | null;
				/** The timestamp when the API key was created. */
				created_at?: string | null;
				/** The timestamp when the API key was last updated. */
				updated_at?: string | null;
				/** Previous API key attributes before the update. */
				previous_attributes?: {
					/** The previous timestamp when the API Key expired. Null means the key did not expire. */
					expires_at?: string | null;
				} | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The client ID of the application that was refused. For a client identified by a metadata document URL, the client ID is that URL. */
				client_id?: string | null;
				/** The name of the application that was refused. */
				client_name?: string | null;
				/** How the client came to be known: `cimd` for a client identified by a metadata document URL, `dcr` for a dynamically registered client, and `customer_application` for an application registered in WorkOS. */
				client_kind?: string | null;
				/** The ID of the protected resource that refused the client. */
				protected_resource_id?: string | null;
				/** Where the client was refused: `authorize` for an authorization request, `authorization_code` for an authorization code exchange, and `jwt_bearer` or `claude_id_jag` for a token exchange. */
				point?: string | null;
				/** Which clients the protected resource admitted when it refused this one: `any`, `verified`, `specific`, or `verified_or_specific`. `any` appears only with the reason `disallowed`. */
				allowed_clients?: string | null;
				/** Why the protected resource refused the client, read together with `allowed_clients`: `disallowed`, `no_document_url`, `not_listed`, or `not_verified`. `disallowed` says the environment's trusted client list holds the client as disallowed, which refuses it whatever `allowed_clients` is. */
				reason?: string | null;
				/** The slug of the family the known client list holds the client in, whether or not that family is verified. `null` when the list does not hold the client or was not consulted. */
				known_client_family?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the application grant object. */
				object?: string | null;
				/** Unique identifier of the application grant. */
				id?: string | null;
				/** The application the grant was issued to. */
				application_id?: string | null;
				/** The application actor that holds the grant. */
				application_actor?: {
					/** Unique identifier of the application actor. */
					id?: string | null;
					/** The kind of principal the application actor represents. */
					kind?: string | null;
					/** The user the actor represents; `null` for application and agent actors. */
					user_id?: string | null;
					/** The organization membership the actor represents; `null` unless `kind` is `organization_membership`. */
					organization_membership_id?: string | null;
					/** The agent instance the actor represents; `null` unless `kind` is `agent`. */
					agent_instance_id?: string | null;
				} | null;
				/** How the grant was obtained. */
				kind?: string | null;
				/** The application actor's organization: the membership's organization for `organization_membership` actors, the application's organization for `application` actors, and `null` for `user` and `agent` actors. */
				organization_id?: string | null;
				/** The consent the grant was issued under; `null` for kinds without a consent. */
				application_consent_id?: string | null;
				/** The authorization the application presented to obtain the grant. Exactly one source ID, the one `kind` names, is set. */
				application_authorization?: {
					/** Unique identifier of the authorization the application presented to obtain the grant. */
					id?: string | null;
					/** The kind of authorization the application presented. */
					kind?: string | null;
					/** The authorization code exchanged; `null` unless `kind` is `authorization_code`. */
					authkit_authorization_code_id?: string | null;
					/** The device authorization completed; `null` unless `kind` is `device_code`. */
					device_authorization_id?: string | null;
					/** The refresh token presented; `null` unless `kind` is `legacy_refresh_token`. */
					session_refresh_token_id?: string | null;
					/** The connection the user signed in through; `null` unless `kind` is `idp_connection`. */
					connection_id?: string | null;
					/** The trusted issuer whose assertion was presented; `null` unless `kind` is `issuer_trust`. */
					issuer_trust_id?: string | null;
					/** The client credential presented; `null` unless `kind` is `client_credential`. */
					application_credential_id?: string | null;
					/** The grant whose token was exchanged; `null` unless `kind` is `token_exchange`. */
					parent_application_grant_id?: string | null;
					/** The user session presented; `null` unless `kind` is `session`. */
					session_id?: string | null;
					/** The WorkOS API key presented; `null` unless `kind` is `workos_api_key`. */
					workos_api_key_id?: string | null;
					/** The agent registration presented; `null` unless `kind` is `agent_registration`. Absent from events recorded before agent registrations could authorize grants. */
					agent_registration_id?: string | null;
				} | null;
				/** The OAuth resource that tokens issued under the grant are for. */
				authkit_oauth_resource?: {
					/** Unique identifier of the OAuth resource. */
					id?: string | null;
					/** Whether the resource is customer-registered, the environment itself, or an unregistered audience. */
					kind?: string | null;
					/** The URI of the resource. */
					uri?: string | null;
				} | null;
				/** The scopes the grant currently holds: OIDC scopes plus permission slugs. */
				scopes?: Array<string> | null;
				/** Timestamp when the grant was revoked; `null` if it has not been revoked. */
				revoked_at?: string | null;
				/** The timestamp when the grant was created. */
				created_at?: string | null;
				/** The timestamp when the grant was last updated. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the application grant object. */
				object?: string | null;
				/** Unique identifier of the application grant. */
				id?: string | null;
				/** How the grant was obtained. */
				kind?: string | null;
				/** The application the grant was issued to. */
				application_id?: string | null;
				/** The application actor's organization: the membership's organization for `organization_membership` actors, the application's organization for `application` actors, and `null` for `user` and `agent` actors. */
				organization_id?: string | null;
				/** The consent the grant was issued under; `null` for kinds without a consent. */
				application_consent_id?: string | null;
				/** The application actor that held the grant. */
				application_actor_id?: string | null;
				/** The authorization the application presented to obtain the grant. */
				application_authorization_id?: string | null;
				/** The OAuth resource that tokens issued under the grant were for. */
				authkit_oauth_resource_id?: string | null;
				/** The permission slugs removed from the grant. Tokens issued under the grant no longer carry them. */
				removed_scopes?: Array<string> | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the application grant object. */
				object?: string | null;
				/** Unique identifier of the application grant. */
				id?: string | null;
				/** How the grant was obtained. */
				kind?: string | null;
				/** The application the grant was issued to. */
				application_id?: string | null;
				/** The application actor's organization: the membership's organization for `organization_membership` actors, the application's organization for `application` actors, and `null` for `user` and `agent` actors. */
				organization_id?: string | null;
				/** The consent the grant was issued under; `null` for kinds without a consent. */
				application_consent_id?: string | null;
				/** Timestamp when the grant was revoked; `null` if it has not been revoked. */
				revoked_at?: string | null;
				/** The application actor that held the grant. */
				application_actor_id?: string | null;
				/** The authorization the application presented to obtain the grant. */
				application_authorization_id?: string | null;
				/** The OAuth resource that tokens issued under the grant were for. */
				authkit_oauth_resource_id?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The OAuth grant type of the token request that presented the token to exchange. */
				grant_type?: string | null;
				/** The client ID of the application that made the token request. */
				client_id?: string | null;
				/** The issuer the presented token claims. It is verified only when `signature_verified` is `true`, and is `null` when the token could not be read. */
				issuer?: string | null;
				/** The domain of the email address the presented token names. WorkOS has not verified the domain, and it is `null` when the token could not be read or names no email address. */
				unverified_email_domain?: string | null;
				/** Whether the signature of the presented token was verified before the exchange failed. */
				signature_verified?: boolean | null;
				/** Why the token exchange failed. */
				error?: {
					/** The OAuth error code returned to the application. */
					code?: string | null;
					/** A human-readable description of the error. */
					message?: string | null;
				} | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The OAuth grant type of the token request that presented the token to exchange. */
				grant_type?: string | null;
				/** The client ID of the application that made the token request. */
				client_id?: string | null;
				/** The ID of the user the access token was issued for. */
				user_id?: string | null;
				/** The email address of the user. */
				email?: string | null;
				/** The ID of the organization the access token is scoped to. */
				organization_id?: string | null;
				/** The issuer of the token that was exchanged. */
				issuer?: string | null;
				/** The ID of the SSO connection whose identity provider issued the exchanged token. `null` when the AI client issued it. */
				connection_id?: string | null;
				/** The `jti` claim of the access token that was issued. */
				jti?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				type?: string | null;
				status?: string | null;
				/** The IP address of the request. */
				ip_address?: string | null;
				/** The user agent of the request. */
				user_agent?: string | null;
				/** The ID of the user. */
				user_id?: string | null;
				/** The email address of the user. */
				email?: string | null;
				/** Details about the authentication error. */
				error?: {
					/** The error code. */
					code?: string | null;
					/** A human-readable error message. */
					message?: string | null;
					/** The ID of the Radar detection that blocked the authentication. Retrieve the detection with `GET /radar/detections/:id` to see why Radar acted. Only set on `policy_denied` errors that a Radar detection caused. */
					radar_detection_id?: string | null;
				} | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				type?: string | null;
				status?: string | null;
				/** The IP address of the request. */
				ip_address?: string | null;
				/** The user agent of the request. */
				user_agent?: string | null;
				/** The ID of the user. */
				user_id?: string | null;
				/** The email address of the user. */
				email?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				type?: string | null;
				status?: string | null;
				/** The IP address of the request. */
				ip_address?: string | null;
				/** The user agent of the request. */
				user_agent?: string | null;
				/** The ID of the user. */
				user_id?: string | null;
				/** The email address of the user. */
				email?: string | null;
				/** Details about the authentication error. */
				error?: {
					/** The error code. */
					code?: string | null;
					/** A human-readable error message. */
					message?: string | null;
					/** The ID of the Radar detection that blocked the authentication. Retrieve the detection with `GET /radar/detections/:id` to see why Radar acted. Only set on `policy_denied` errors that a Radar detection caused. */
					radar_detection_id?: string | null;
				} | null;
				/** The OAuth provider used for authentication. */
				provider?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				type?: string | null;
				status?: string | null;
				/** The IP address of the request. */
				ip_address?: string | null;
				/** The user agent of the request. */
				user_agent?: string | null;
				/** The ID of the user. */
				user_id?: string | null;
				/** The email address of the user. */
				email?: string | null;
				/** The OAuth provider used for authentication. */
				provider?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The authentication method used. */
				auth_method?: string | null;
				action?: string | null;
				/** The Radar control that detected the risk. */
				control?: string | null;
				/** The type of blocklist that triggered the risk detection. */
				blocklist_type?: string | null;
				/** The IP address of the request. */
				ip_address?: string | null;
				/** The user agent of the request. */
				user_agent?: string | null;
				/** The ID of the user. */
				user_id?: string | null;
				/** The email address of the user. */
				email?: string | null;
				/** The ID of the Radar detection that challenged the authentication. Retrieve the detection with `GET /radar/detections/:id` to see why Radar acted. */
				radar_detection_id?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				type?: string | null;
				status?: string | null;
				/** The IP address of the request. */
				ip_address?: string | null;
				/** The user agent of the request. */
				user_agent?: string | null;
				/** The ID of the user. */
				user_id?: string | null;
				/** The email address of the user. */
				email?: string | null;
				/** SSO connection details. */
				sso?: {
					/** The ID of the organization. */
					organization_id?: string | null;
					/** The ID of the SSO connection. */
					connection_id?: string | null;
					/** The ID of the SSO session. */
					session_id?: string | null;
				} | null;
				/** Details about the authentication error. */
				error?: {
					/** The error code. */
					code?: string | null;
					/** A human-readable error message. */
					message?: string | null;
					/** The ID of the Radar detection that blocked the authentication. Retrieve the detection with `GET /radar/detections/:id` to see why Radar acted. Only set on `policy_denied` errors that a Radar detection caused. */
					radar_detection_id?: string | null;
				} | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				type?: string | null;
				status?: string | null;
				/** The IP address of the request. */
				ip_address?: string | null;
				/** The user agent of the request. */
				user_agent?: string | null;
				/** The ID of the user. */
				user_id?: string | null;
				/** The email address of the user. */
				email?: string | null;
				/** SSO connection details. */
				sso?: {
					/** The ID of the organization. */
					organization_id?: string | null;
					/** The ID of the SSO connection. */
					connection_id?: string | null;
					/** The ID of the SSO session. */
					session_id?: string | null;
				} | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the connection object. */
				object?: string | null;
				/** Unique identifier of the connection. */
				id?: string | null;
				/** The current state of the connection. */
				state?: string | null;
				/** The name of the connection. */
				name?: string | null;
				/** The type of the connection. */
				connection_type?: string | null;
				/** The ID of the organization the connection belongs to. */
				organization_id?: string | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
				/** The external key of the connection. */
				external_key?: string | null;
				/** Deprecated. Use state instead. */
				status?: string | null;
				/** The domains associated with the connection. */
				domains?: Array<{
					/** Distinguishes the connection domain object. */
					object?: string | null;
					/** Unique identifier of the connection domain. */
					id?: string | null;
					/** The domain value. */
					domain?: string | null;
				}> | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the connection object. */
				object?: string | null;
				/** Unique identifier of the connection. */
				id?: string | null;
				/** The current state of the connection. */
				state?: string | null;
				/** The name of the connection. */
				name?: string | null;
				/** The type of the connection. */
				connection_type?: string | null;
				/** The ID of the organization the connection belongs to. */
				organization_id?: string | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The connection with the expiring certificate. */
				connection?: {
					/** Unique identifier of the connection. */
					id?: string | null;
					/** The ID of the organization the connection belongs to. */
					organization_id?: string | null;
				} | null;
				/** The SAML certificate details. */
				certificate?: {
					/** The type of the SAML certificate. */
					certificate_type?: string | null;
					/** An ISO 8601 timestamp. */
					expiry_date?: string | null;
					/** Whether the certificate has already expired. */
					is_expired?: boolean | null;
				} | null;
				/** The number of days until the certificate expires. */
				days_until_expiry?: number | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The connection with the renewed certificate. */
				connection?: {
					/** Unique identifier of the connection. */
					id?: string | null;
					/** The ID of the organization the connection belongs to. */
					organization_id?: string | null;
				} | null;
				/** The renewed SAML certificate details. */
				certificate?: {
					/** The type of the SAML certificate. */
					certificate_type?: string | null;
					/** An ISO 8601 timestamp. */
					expiry_date?: string | null;
				} | null;
				/** An ISO 8601 timestamp. */
				renewed_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The connection with the replaced certificate. */
				connection?: {
					/** Unique identifier of the connection. */
					id?: string | null;
					/** The ID of the organization the connection belongs to. */
					organization_id?: string | null;
				} | null;
				/** The new SAML certificate details. */
				certificate?: {
					/** The type of the SAML certificate. */
					certificate_type?: string | null;
					/** An ISO 8601 timestamp. */
					expiry_date?: string | null;
					/** The expiry date of the certificate that was replaced. Absent when the connection had no certificate of this type. */
					previous_expiry_date?: string | null;
				} | null;
				/** An ISO 8601 timestamp. */
				replaced_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the directory object. */
				object?: string | null;
				/** Unique identifier of the directory. */
				id?: string | null;
				/** The ID of the organization the directory belongs to. */
				organization_id?: string | null;
				/** The type of the directory. */
				type?: string | null;
				/** The current state of the directory. */
				state?: string | null;
				/** The name of the directory. */
				name?: string | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
				/** The external key of the directory. */
				external_key?: string | null;
				/** The domains associated with the directory. */
				domains?: Array<{
					/** Distinguishes the organization domain object. */
					object?: string | null;
					/** Unique identifier of the organization domain. */
					id?: string | null;
					/** The domain value. */
					domain?: string | null;
				}> | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the directory object. */
				object?: string | null;
				/** Unique identifier of the directory. */
				id?: string | null;
				/** The ID of the organization the directory belongs to. */
				organization_id?: string | null;
				/** The type of the directory. */
				type?: string | null;
				/** The current state of the directory. */
				state?: string | null;
				/** The name of the directory. */
				name?: string | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: WorkOSDirectoryGroup | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the Directory Group object. */
				object?: string | null;
				/** Unique identifier for the Directory Group. */
				id?: string | null;
				/** Unique identifier for the group, assigned by the Directory Provider. Different Directory Providers use different ID formats. */
				idp_id?: string | null;
				/** The identifier of the Directory the Directory Group belongs to. */
				directory_id?: string | null;
				/** The identifier for the Organization in which the Directory resides. */
				organization_id?: string | null;
				/** The name of the Directory Group. */
				name?: string | null;
				/** The raw attributes received from the directory provider. */
				raw_attributes?: Record<string, WorkOSJsonValue> | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
				previous_attributes?: Record<string, WorkOSJsonValue> | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the directory token object. */
				object?: string | null;
				/** Unique identifier of the directory token. */
				id?: string | null;
				/** The ID of the directory the token authenticates to. */
				directory_id?: string | null;
				/** The ID of the organization the directory belongs to. */
				organization_id?: string | null;
				/** The trailing characters of the bearer token, for identification only. The full token value is never included in events. */
				token_suffix?: string | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The ID of the directory. */
				directory_id?: string | null;
				/** The directory user added to the group. */
				user?: WorkOSDirectoryUser | null;
				/** The directory group the user was added to. */
				group?: WorkOSDirectoryGroup | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: WorkOSDirectoryUser | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The ID of the directory. */
				directory_id?: string | null;
				/** The directory user removed from the group. */
				user?: WorkOSDirectoryUser | null;
				/** The directory group the user was removed from. */
				group?: WorkOSDirectoryGroup | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the Directory User object. */
				object?: string | null;
				/** Unique identifier for the Directory User. */
				id?: string | null;
				/** The identifier of the Directory the Directory User belongs to. */
				directory_id?: string | null;
				/** The identifier for the Organization in which the Directory resides. */
				organization_id?: string | null;
				/** Unique identifier for the user, assigned by the Directory Provider. Different Directory Providers use different ID formats. */
				idp_id?: string | null;
				/** The email address of the user. */
				email?: string | null;
				/** The first name of the user. */
				first_name?: string | null;
				/** The last name of the user. */
				last_name?: string | null;
				/** The full name of the user. */
				name?: string | null;
				/** A list of email addresses for the user. */
				emails?: Array<{
					/** Whether this is the primary email address. */
					primary?: boolean | null;
					/** The type of email address. */
					type?: string | null;
					/** The email address value. */
					value?: string | null;
				}> | null;
				/** The job title of the user. */
				job_title?: string | null;
				/** The username of the user. */
				username?: string | null;
				/** The state of the user. */
				state?: string | null;
				/** The raw attributes received from the directory provider. */
				raw_attributes?: Record<string, WorkOSJsonValue> | null;
				/** An object containing the custom attribute mapping for the Directory Provider. */
				custom_attributes?: Record<string, WorkOSJsonValue> | null;
				role?: WorkOSSlimRole | null;
				/** All roles assigned to the user. */
				roles?: Array<WorkOSSlimRole> | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
				previous_attributes?: Record<string, WorkOSJsonValue> | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the email verification object. */
				object?: string | null;
				/** The unique ID of the email verification code. */
				id?: string | null;
				/** The unique ID of the user. */
				user_id?: string | null;
				/** The email address of the user. */
				email?: string | null;
				/** The timestamp when the email verification code expires. */
				expires_at?: string | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				object?: string | null;
				/** Unique identifier of the Feature Flag. */
				id?: string | null;
				/** The ID of the environment the Feature Flag belongs to. */
				environment_id?: string | null;
				/** A unique key to reference the Feature Flag. */
				slug?: string | null;
				/** A descriptive name for the Feature Flag. */
				name?: string | null;
				/** A description for the Feature Flag. */
				description?: string | null;
				/** The owner of the Feature Flag. */
				owner?: {
					/** The email address of the flag owner. */
					email?: string | null;
					/** The first name of the flag owner. */
					first_name?: string | null;
					/** The last name of the flag owner. */
					last_name?: string | null;
				} | null;
				/** Labels assigned to the Feature Flag for categorizing and filtering. */
				tags?: Array<string> | null;
				/** Specifies whether the Feature Flag is active for the current environment. */
				enabled?: boolean | null;
				/** The value returned for users and organizations who don't match any configured targeting rules. */
				default_value?: boolean | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			/** Additional context about the event. */
			context?: {
				/** The client ID associated with the flag event. */
				client_id?: string | null;
				/** The actor who performed the action. */
				actor?: {
					/** Unique identifier of the actor. */
					id?: string | null;
					/** The source of the actor that performed the action. */
					source?: string | null;
					/** The name of the actor. */
					name?: string | null;
				} | null;
			} | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: WorkOSFlagRule | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			/** Additional context about the event. */
			context?: {
				/** The client ID associated with the flag event. */
				client_id?: string | null;
				/** The actor who performed the action. */
				actor?: {
					/** Unique identifier of the actor. */
					id?: string | null;
					/** The source of the actor that performed the action. */
					source?: string | null;
					/** The name of the actor. */
					name?: string | null;
				} | null;
			} | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: WorkOSFlagRule | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			/** Additional context about the event. */
			context?: {
				/** The client ID associated with the flag event. */
				client_id?: string | null;
				/** The actor who performed the action. */
				actor?: {
					/** Unique identifier of the actor. */
					id?: string | null;
					/** The source of the actor that performed the action. */
					source?: string | null;
					/** The name of the actor. */
					name?: string | null;
				} | null;
				/** Attributes that changed from their previous values. */
				previous_attributes?: {
					/** The previous data attributes of the flag rule. */
					data?: {
						/** The value the rule served before the update. */
						value?: boolean | null;
					} | null;
				} | null;
			} | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				object?: string | null;
				/** Unique identifier of the Feature Flag. */
				id?: string | null;
				/** The ID of the environment the Feature Flag belongs to. */
				environment_id?: string | null;
				/** A unique key to reference the Feature Flag. */
				slug?: string | null;
				/** A descriptive name for the Feature Flag. */
				name?: string | null;
				/** A description for the Feature Flag. */
				description?: string | null;
				/** The owner of the Feature Flag. */
				owner?: {
					/** The email address of the flag owner. */
					email?: string | null;
					/** The first name of the flag owner. */
					first_name?: string | null;
					/** The last name of the flag owner. */
					last_name?: string | null;
				} | null;
				/** Labels assigned to the Feature Flag for categorizing and filtering. */
				tags?: Array<string> | null;
				/** Specifies whether the Feature Flag is active for the current environment. */
				enabled?: boolean | null;
				/** The value returned for users and organizations who don't match any configured targeting rules. */
				default_value?: boolean | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			/** Additional context about the event. */
			context?: {
				/** The client ID associated with the flag event. */
				client_id?: string | null;
				/** The actor who performed the action. */
				actor?: {
					/** Unique identifier of the actor. */
					id?: string | null;
					/** The source of the actor that performed the action. */
					source?: string | null;
					/** The name of the actor. */
					name?: string | null;
				} | null;
				/** Attributes that changed from their previous values. */
				previous_attributes?: {
					/** The previous data attributes of the flag. */
					data?: {
						/** The previous name of the flag. */
						name?: string | null;
						/** The previous description of the flag. */
						description?: string | null;
						/** The previous tags of the flag. */
						tags?: Array<string> | null;
						/** The previous owner of the flag, or `null` if it had none. */
						owner?: {
							/** The email address of the flag owner. */
							email?: string | null;
							/** The first name of the flag owner. */
							first_name?: string | null;
							/** The last name of the flag owner. */
							last_name?: string | null;
						} | null;
						/** Whether the flag was previously enabled. */
						enabled?: boolean | null;
						/** The previous default value of the flag. */
						default_value?: boolean | null;
					} | null;
				} | null;
			} | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				object?: string | null;
				/** Unique identifier of the Feature Flag. */
				id?: string | null;
				/** The ID of the environment the Feature Flag belongs to. */
				environment_id?: string | null;
				/** A unique key to reference the Feature Flag. */
				slug?: string | null;
				/** A descriptive name for the Feature Flag. */
				name?: string | null;
				/** A description for the Feature Flag. */
				description?: string | null;
				/** The owner of the Feature Flag. */
				owner?: {
					/** The email address of the flag owner. */
					email?: string | null;
					/** The first name of the flag owner. */
					first_name?: string | null;
					/** The last name of the flag owner. */
					last_name?: string | null;
				} | null;
				/** Labels assigned to the Feature Flag for categorizing and filtering. */
				tags?: Array<string> | null;
				/** Specifies whether the Feature Flag is active for the current environment. */
				enabled?: boolean | null;
				/** The value returned for users and organizations who don't match any configured targeting rules. */
				default_value?: boolean | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			/** Additional context about the event. */
			context?: {
				/** The client ID associated with the flag event. */
				client_id?: string | null;
				/** The actor who performed the action. */
				actor?: {
					/** Unique identifier of the actor. */
					id?: string | null;
					source?: string | null;
					/** The name of the actor. */
					name?: string | null;
				} | null;
				/** The access type of the flag rule. */
				access_type?: string | null;
				/** The configured targets for the flag rule. */
				configured_targets?: {
					/** The organizations targeted by the flag rule. */
					organizations?: Array<{
						/** The ID of the organization. */
						id?: string | null;
						/** The name of the organization. */
						name?: string | null;
					}> | null;
					/** The users targeted by the flag rule. */
					users?: Array<{
						/** The ID of the user. */
						id?: string | null;
						/** The email of the user. */
						email?: string | null;
					}> | null;
				} | null;
				/** Attributes that changed from their previous values. */
				previous_attributes?: {
					/** The previous data attributes of the flag. */
					data?: {
						/** Whether the flag was previously enabled. */
						enabled?: boolean | null;
						/** The previous default value of the flag. */
						default_value?: boolean | null;
					} | null;
					/** The previous context attributes of the flag rule. */
					context?: {
						/** The previous access type of the flag rule. */
						access_type?: string | null;
						/** The previous configured targets for the flag rule. */
						configured_targets?: {
							/** The organizations targeted by the flag rule. */
							organizations?: Array<{
								/** The ID of the organization. */
								id?: string | null;
								/** The name of the organization. */
								name?: string | null;
							}> | null;
							/** The users targeted by the flag rule. */
							users?: Array<{
								/** The ID of the user. */
								id?: string | null;
								/** The email of the user. */
								email?: string | null;
							}> | null;
						} | null;
					} | null;
				} | null;
			} | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: WorkOSFlagTarget | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			/** Additional context about the event. */
			context?: {
				/** The client ID associated with the flag event. */
				client_id?: string | null;
				/** The actor who performed the action. */
				actor?: {
					/** Unique identifier of the actor. */
					id?: string | null;
					/** The source of the actor that performed the action. */
					source?: string | null;
					/** The name of the actor. */
					name?: string | null;
				} | null;
			} | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: WorkOSGroup | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The ID of the Group. */
				group_id?: string | null;
				/** The ID of the OrganizationMembership. */
				organization_membership_id?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the invitation object. */
				object?: string | null;
				/** The unique ID of the invitation. */
				id?: string | null;
				/** The email address of the recipient. */
				email?: string | null;
				/** The state of the invitation. */
				state?: string | null;
				/** The timestamp when the invitation was accepted, or null if not yet accepted. */
				accepted_at?: string | null;
				/** The timestamp when the invitation was revoked, or null if not revoked. */
				revoked_at?: string | null;
				/** The timestamp when the invitation expires. */
				expires_at?: string | null;
				/** The ID of the [organization](/reference/organization) that the recipient will join. */
				organization_id?: string | null;
				/** The ID of the user who invited the recipient, if provided. */
				inviter_user_id?: string | null;
				/** The ID of the user who accepted the invitation, once accepted. */
				accepted_user_id?: string | null;
				/** Slug of the role the invitee will be assigned on acceptance. Reflects the current role on the invitee's organization membership. null when the invitation has no associated organization. */
				role_slug?: string | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: WorkOSIssuerTrust | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the Magic Auth object. */
				object?: string | null;
				/** The unique ID of the Magic Auth code. */
				id?: string | null;
				/** The unique ID of the user. */
				user_id?: string | null;
				/** The email address of the user. */
				email?: string | null;
				/** The timestamp when the Magic Auth code expires. */
				expires_at?: string | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the Organization object. */
				object?: string | null;
				/** Unique identifier of the Organization. */
				id?: string | null;
				/** A descriptive name for the Organization. This field does not need to be unique. */
				name?: string | null;
				/** List of Organization Domains. */
				domains?: Array<{
					/** Distinguishes the organization domain object. */
					object?: string | null;
					/** Unique identifier of the organization domain. */
					id?: string | null;
					/** ID of the parent Organization. */
					organization_id?: string | null;
					/** Domain for the organization domain. */
					domain?: string | null;
					/** Verification state of the domain. */
					state?: string | null;
					/** The prefix used in DNS verification. */
					verification_prefix?: string | null;
					/** Validation token to be used in DNS TXT record. */
					verification_token?: string | null;
					/** Strategy used to verify the domain. */
					verification_strategy?: string | null;
					/** An ISO 8601 timestamp. */
					created_at?: string | null;
					/** An ISO 8601 timestamp. */
					updated_at?: string | null;
				}> | null;
				/** Object containing [metadata](/authkit/metadata) key/value pairs associated with the Organization. */
				metadata?: { [key: string]: string } | null;
				/** The external ID of the Organization. */
				external_id?: string | null;
				/** The Stripe customer ID of the Organization. */
				stripe_customer_id?: string | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the organization domain object. */
				object?: string | null;
				/** Unique identifier of the organization domain. */
				id?: string | null;
				/** ID of the parent Organization. */
				organization_id?: string | null;
				/** Domain for the organization domain. */
				domain?: string | null;
				/** Verification state of the domain. */
				state?: string | null;
				/** The prefix used in DNS verification. */
				verification_prefix?: string | null;
				/** Validation token to be used in DNS TXT record. */
				verification_token?: string | null;
				/** Strategy used to verify the domain. */
				verification_strategy?: string | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The reason the domain verification failed. */
				reason?: string | null;
				/** The organization domain that failed verification. */
				organization_domain?: {
					/** Distinguishes the organization domain object. */
					object?: string | null;
					/** Unique identifier of the organization domain. */
					id?: string | null;
					/** ID of the parent Organization. */
					organization_id?: string | null;
					/** Domain for the organization domain. */
					domain?: string | null;
					/** Verification state of the domain. */
					state?: string | null;
					/** The prefix used in DNS verification. */
					verification_prefix?: string | null;
					/** Validation token to be used in DNS TXT record. */
					verification_token?: string | null;
					/** Strategy used to verify the domain. */
					verification_strategy?: string | null;
					/** An ISO 8601 timestamp. */
					created_at?: string | null;
					/** An ISO 8601 timestamp. */
					updated_at?: string | null;
				} | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the organization membership object. */
				object?: string | null;
				/** Unique identifier of the organization membership. */
				id?: string | null;
				/** The ID of the user. */
				user_id?: string | null;
				/** The ID of the organization. */
				organization_id?: string | null;
				/** The status of the organization membership. */
				status?: string | null;
				/** The role associated with the membership. */
				role?: WorkOSSlimRole | null;
				/** The roles associated with the membership. */
				roles?: Array<WorkOSSlimRole> | null;
				/** Custom attributes associated with the membership. */
				custom_attributes?: Record<string, WorkOSJsonValue> | null;
				/** Whether the membership is managed by a directory sync provider. */
				directory_managed?: boolean | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the organization role object. */
				object?: string | null;
				/** The ID of the organization the role belongs to. */
				organization_id?: string | null;
				/** The slug identifier of the role. */
				slug?: string | null;
				/** The name of the role. */
				name?: string | null;
				/** A description of the role. */
				description?: string | null;
				/** The slug of the resource type the role applies to. */
				resource_type_slug?: string | null;
				/** The permissions granted by the role. */
				permissions?: Array<string> | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the password reset object. */
				object?: string | null;
				/** The unique ID of the password reset object. */
				id?: string | null;
				/** The unique ID of the user. */
				user_id?: string | null;
				/** The email address of the user. */
				email?: string | null;
				/** The timestamp when the password reset token expires. */
				expires_at?: string | null;
				/** The timestamp when the password reset token was created. */
				created_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the permission object. */
				object?: string | null;
				/** Unique identifier of the permission. */
				id?: string | null;
				/** The slug identifier of the permission. */
				slug?: string | null;
				/** The name of the permission. */
				name?: string | null;
				/** A description of the permission. */
				description?: string | null;
				/** Whether the permission is a system permission. */
				system?: boolean | null;
				/** The slug of the resource type the permission applies to. */
				resource_type_slug?: string | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The object type. */
				object?: string | null;
				/** The unique ID of the data integration. */
				data_integration_id?: string | null;
				/** The provider slug for this connection attempt. */
				provider_slug?: string | null;
				/** The ID of the User the connection attempt belongs to. */
				user_id?: string | null;
				/** The ID of the Organization the connection attempt belongs to. */
				organization_id?: string | null;
				/** A best-effort identifier for the provider account involved in the attempt. It is not a connection identifier or selector. Historical events may omit this field. */
				account_identifier?: string | null;
				/** A machine-readable error code for the failure. */
				error_code?: string | null;
				/** A human-readable explanation of the failure. */
				error_reason?: string | null;
				/** The raw error code returned by the OAuth provider. */
				provider_error?: string | null;
				/** The raw error description returned by the OAuth provider. */
				provider_error_description?: string | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: WorkOSPipesConnectedAccount | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: WorkOSProtectedResource | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The type of the Radar challenge. */
				type?: string | null;
				/** The ID of the Radar challenge. */
				radar_challenge_id?: string | null;
				/** The ID of the user. */
				user_id?: string | null;
				/** The email address of the user. */
				email?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The ID of the resource export. */
				id?: string | null;
				/** The type of resource being exported. */
				resource_type?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the role object. */
				object?: string | null;
				/** The slug identifier of the role. */
				slug?: string | null;
				/** The slug of the resource type the role applies to. */
				resource_type_slug?: string | null;
				/** The permissions granted by the role. */
				permissions?: Array<string> | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** Distinguishes the session object. */
				object?: string | null;
				/** The unique ID of the session. */
				id?: string | null;
				/** Information about the impersonator if this session was created via impersonation. */
				impersonator?: {
					/** The email address of the WorkOS Dashboard user who is impersonating the user. */
					email?: string | null;
					/** The justification the impersonator gave for impersonating the user. */
					reason?: string | null;
				} | null;
				/** The IP address from which the session was created. */
				ip_address?: string | null;
				/** The ID of the organization this session is associated with. */
				organization_id?: string | null;
				/** The user agent string from the device that created the session. */
				user_agent?: string | null;
				/** The ID of the user this session belongs to. */
				user_id?: string | null;
				/** The authentication method used to create this session. */
				auth_method?: string | null;
				/** The current status of the session. */
				status?: string | null;
				/** The timestamp when the session expires. */
				expires_at?: string | null;
				/** The timestamp when the session ended. */
				ended_at?: string | null;
				/** An ISO 8601 timestamp. */
				created_at?: string | null;
				/** An ISO 8601 timestamp. */
				updated_at?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: WorkOSUserlandUser | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The unique identifier of the organization. */
				organization_id?: string | null;
				key_provider?: WorkOSVaultByokKeyProvider | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The unique identifier of the organization. */
				organization_id?: string | null;
				key_provider?: WorkOSVaultByokKeyProvider | null;
				/** Whether the BYOK key verification completed successfully. */
				verified?: boolean | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The unique identifier of the actor. */
				actor_id?: string | null;
				actor_source?: string | null;
				/** The name of the actor. */
				actor_name?: string | null;
				/** The name of the key-value store. */
				kv_name?: string | null;
				/** The unique identifier of the encryption key. */
				key_id?: string | null;
				key_context?: { [key: string]: string } | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The unique identifier of the actor. */
				actor_id?: string | null;
				actor_source?: string | null;
				/** The name of the actor. */
				actor_name?: string | null;
				/** The name of the key-value store. */
				kv_name?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The unique identifier of the actor. */
				actor_id?: string | null;
				actor_source?: string | null;
				/** The name of the actor. */
				actor_name?: string | null;
				/** The name of the key-value store. */
				kv_name?: string | null;
				/** The unique identifier of the encryption key. */
				key_id?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The unique identifier of the actor. */
				actor_id?: string | null;
				actor_source?: string | null;
				/** The name of the actor. */
				actor_name?: string | null;
				/** The unique identifier of the data encryption key. */
				key_id?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The unique identifier of the actor. */
				actor_id?: string | null;
				actor_source?: string | null;
				/** The name of the actor. */
				actor_name?: string | null;
				/** The unique identifiers of the data encryption keys. */
				key_ids?: Array<string> | null;
				key_context?: { [key: string]: string } | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The unique identifier of the actor. */
				actor_id?: string | null;
				actor_source?: string | null;
				/** The name of the actor. */
				actor_name?: string | null;
				/** The unique identifiers of the re-encrypted data encryption keys. */
				key_ids?: Array<string> | null;
				key_context?: { [key: string]: string } | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The unique identifier of the actor. */
				actor_id?: string | null;
				actor_source?: string | null;
				/** The name of the actor. */
				actor_name?: string | null;
				/** The name of the key encryption key. */
				key_name?: string | null;
				/** The unique identifier of the key encryption key. */
				key_id?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: {
				/** The unique identifier of the actor. */
				actor_id?: string | null;
				actor_source?: string | null;
				/** The name of the actor. */
				actor_name?: string | null;
			} | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
	| {
			/** Unique identifier for the event. */
			id?: string | null;
			event?: string | null;
			/** The event payload. */
			data?: WorkOSWaitlistUser | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			context?: WorkOSEventContextDto | null;
			/** Distinguishes the Event object. */
			object?: string | null;
	  }
);

export type WorkOSExternalAuthCompleteResponse = {
	/** URI to redirect the user back to AuthKit to complete the OAuth flow. */
	redirect_uri?: string | null;
};

export type WorkOSFlag = {
	/** Distinguishes the Feature Flag object. */
	object?: string | null;
	/** Unique identifier of the Feature Flag. */
	id?: string | null;
	/** A unique key to reference the Feature Flag. */
	slug?: string | null;
	/** A descriptive name for the Feature Flag. This field does not need to be unique. */
	name?: string | null;
	/** A description for the Feature Flag. */
	description?: string | null;
	/** The owner of the Feature Flag. */
	owner?: {
		/** The email address of the flag owner. */
		email?: string | null;
		/** The first name of the flag owner. */
		first_name?: string | null;
		/** The last name of the flag owner. */
		last_name?: string | null;
	} | null;
	/** Labels assigned to the Feature Flag for categorizing and filtering. */
	tags?: Array<string> | null;
	/** Specifies whether the Feature Flag is active for the current environment. */
	enabled?: boolean | null;
	/** The value returned for users and organizations who don't match any configured targeting rules. */
	default_value?: boolean | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSFlagList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSFlag> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSFlagRule = {
	object?: string | null;
	/** Unique identifier of the Flag Rule. */
	id?: string | null;
	/** The ID of the Feature Flag the rule belongs to. */
	flag_id?: string | null;
	/** The slug of the Feature Flag the rule belongs to. */
	flag_slug?: string | null;
	/** The ID of the environment the Flag Rule belongs to. */
	environment_id?: string | null;
	/** The target type slug, if the rule targets a specific type. */
	target_type?: string | null;
	/** The zero-based position of the rule in evaluation order. */
	position?: number | null;
	value_type?: string | null;
	/** The value the Feature Flag evaluates to when the rule matches. */
	value?: boolean | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSFlagTarget =
	| {
			/** Distinguishes the Flag Target object. */
			object?: string | null;
			/** Unique identifier of the Flag Target. */
			id?: string | null;
			/** The ID of the Feature Flag the target belongs to. */
			flag_id?: string | null;
			/** The slug of the Feature Flag the target belongs to, which is how the Feature Flag endpoints address it. */
			flag_slug?: string | null;
			/** The ID of the environment the Flag Target belongs to. */
			environment_id?: string | null;
			/** The type of the target: `organization`, `user`, or a custom target type slug. */
			target_type?: string | null;
			/** The ID of the targeted entity. */
			target_id?: string | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			/** An ISO 8601 timestamp. */
			updated_at?: string | null;
			/** The ID of the rule this target belongs to. */
			rule_id?: string | null;
	  }
	| {
			/** Distinguishes the Flag Target object. */
			object?: string | null;
			/** Unique identifier of the Flag Target. */
			id?: string | null;
			/** The ID of the Feature Flag the target belongs to. */
			flag_id?: string | null;
			/** The slug of the Feature Flag the target belongs to, which is how the Feature Flag endpoints address it. */
			flag_slug?: string | null;
			/** The ID of the environment the Flag Target belongs to. */
			environment_id?: string | null;
			/** The type of the target: `organization`, `user`, or a custom target type slug. */
			target_type?: string | null;
			/** The ID of the targeted entity. */
			target_id?: string | null;
			/** The type of `value`. Only `boolean` is supported today; additional types are reserved for future multivariate Feature Flags. */
			value_type?: string | null;
			/** The value the Feature Flag evaluates to for this target. */
			value?: boolean | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			/** An ISO 8601 timestamp. */
			updated_at?: string | null;
	  };

export type WorkOSGroup = {
	/** The Group object. */
	object?: string | null;
	/** The unique ID of the Group. */
	id?: string | null;
	/** The ID of the Organization the Group belongs to. */
	organization_id?: string | null;
	/** The name of the Group. */
	name?: string | null;
	/** An optional description of the Group. */
	description?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSGroupList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSGroup> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSGroupRoleAssignment = {
	/** Distinguishes the group role assignment object. */
	object?: string | null;
	/** Unique identifier of the group role assignment. */
	id?: string | null;
	/** The ID of the group the role is assigned to. */
	group_id?: string | null;
	/** The role included in the assignment. */
	role?: WorkOSSlimRole | null;
	/** The resource the role is assigned on. */
	resource?: {
		/** The unique ID of the Resource. */
		id?: string | null;
		/** An identifier you provide to reference the resource in your system. */
		external_id?: string | null;
		/** The slug of the resource type this resource belongs to. */
		resource_type_slug?: string | null;
	} | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSGroupRoleAssignmentList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSGroupRoleAssignment> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSIssuerTrust = {
	/** The Issuer Trust object. */
	object?: string | null;
	/** The unique ID of the Issuer Trust. */
	id?: string | null;
	/** The ID of the Organization that trusts the issuer. */
	organization_id?: string | null;
	/** The type of issuer, which identifies who operates it. */
	type?: string | null;
	/** The issuer URL. ID-JAGs whose `iss` claim equals this URL are exchanged for access tokens scoped to the Organization. */
	issuer?: string | null;
	/** Whether ID-JAGs from the issuer are accepted. A trust is created disabled. */
	enabled?: boolean | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSIssuerTrustList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSIssuerTrust> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSItContact = {
	/** The IT Contact object. */
	object?: string | null;
	/** The unique ID of the IT Contact. */
	id?: string | null;
	/** The email address of the IT Contact. */
	email?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSItContactList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSItContact> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSJwtTemplate = {
	/** The object type. */
	object?: string | null;
	/** The JWT template content as a Liquid template string. */
	content?: string | null;
	/** The timestamp when the JWT template was created. */
	created_at?: string | null;
	/** The timestamp when the JWT template was last updated. */
	updated_at?: string | null;
};

/** Cursor-based pagination metadata. */
export type WorkOSListMetadata = {
	/** Cursor for the next page of results. */
	after?: string | null;
	/** Cursor for the previous page of results. */
	before?: string | null;
};

export type WorkOSLogoutUri = {
	/** The object type. */
	object?: string | null;
	/** The ID of the logout URI. */
	id?: string | null;
	/** The logout URI. */
	uri?: string | null;
	/** Whether this is the default logout URI. Users are redirected to the default when a logout request does not name another allowed logout URI. */
	default?: boolean | null;
	/** The timestamp when the logout URI was created. */
	created_at?: string | null;
	/** The timestamp when the logout URI was last updated. */
	updated_at?: string | null;
};

export type WorkOSMagicAuth = {
	/** Distinguishes the Magic Auth object. */
	object?: string | null;
	/** The unique ID of the Magic Auth code. */
	id?: string | null;
	/** The unique ID of the user. */
	user_id?: string | null;
	/** The email address of the user. */
	email?: string | null;
	/** The timestamp when the Magic Auth code expires. */
	expires_at?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
	/** The code used to verify the Magic Auth code. */
	code?: string | null;
};

export type WorkOSNewConnectApplicationSecret = {
	/** Distinguishes the connect application secret object. */
	object?: string | null;
	/** The unique ID of the client secret. */
	id?: string | null;
	/** A hint showing the last few characters of the secret value. */
	secret_hint?: string | null;
	/** The timestamp when the client secret was last used, or null if never used. */
	last_used_at?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
	/** The plaintext secret value. Only returned at creation time and cannot be retrieved later. */
	secret?: string | null;
};

/** An encrypted object with its decrypted value and metadata. */
export type WorkOSObject = {
	/** Unique identifier of the object. */
	id?: string | null;
	metadata?: WorkOSObjectMetadata | null;
	/** Unique name of the object. */
	name?: string | null;
	/** Decrypted plaintext value. */
	value?: string | null;
};

export type WorkOSObjectListResponse = {
	/** List of object summaries. */
	data?: Array<WorkOSObjectSummary> | null;
	list_metadata?: WorkOSListMetadata | null;
};

/** Metadata for a stored encrypted object. */
export type WorkOSObjectMetadata = {
	/** Map of values used to determine the encryption key. */
	context?: { [key: string]: string } | null;
	/** Environment the object belongs to. */
	environment_id?: string | null;
	/** Unique identifier of the object. */
	id?: string | null;
	/** Encryption key identifier. */
	key_id?: string | null;
	/** Timestamp of the last update. */
	updated_at?: string | null;
	updated_by?: WorkOSActor | null;
	/** Current version identifier of the object. */
	version_id?: string | null;
};

/** Summary of an encrypted object returned in list responses. */
export type WorkOSObjectSummary = {
	/** Unique identifier of the object. */
	id?: string | null;
	/** Unique name of the object. */
	name?: string | null;
	/** Timestamp of the last update. */
	updated_at?: string | null;
};

/** A static snapshot of an encrypted object. */
export type WorkOSObjectVersion = {
	/** Timestamp when the version was created. */
	created_at?: string | null;
	/** Whether this is the active version. */
	current_version?: boolean | null;
	/** Hash of the object value. */
	etag?: string | null;
	/** Unique identifier of the version. */
	id?: string | null;
	/** Number of bytes of stored data. */
	size?: number | null;
};

/** An encrypted object's metadata (value excluded). */
export type WorkOSObjectWithoutValue = {
	/** Unique identifier of the object. */
	id?: string | null;
	metadata?: WorkOSObjectMetadata | null;
	/** Unique name of the object. */
	name?: string | null;
};

export type WorkOSOrganization = {
	/** Distinguishes the Organization object. */
	object?: string | null;
	/** Unique identifier of the Organization. */
	id?: string | null;
	/** A descriptive name for the Organization. This field does not need to be unique. */
	name?: string | null;
	/** List of Organization Domains. */
	domains?: Array<{
		/** Distinguishes the organization domain object. */
		object?: string | null;
		/** Unique identifier of the organization domain. */
		id?: string | null;
		/** ID of the parent Organization. */
		organization_id?: string | null;
		/** Domain for the organization domain. */
		domain?: string | null;
		/** Verification state of the domain. */
		state?: string | null;
		/** The prefix used in DNS verification. */
		verification_prefix?: string | null;
		/** Validation token to be used in DNS TXT record. */
		verification_token?: string | null;
		/** Strategy used to verify the domain. */
		verification_strategy?: string | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	}> | null;
	/** Object containing [metadata](/authkit/metadata) key/value pairs associated with the Organization. */
	metadata?: { [key: string]: string } | null;
	/** The external ID of the Organization. */
	external_id?: string | null;
	/** The Stripe customer ID of the Organization. */
	stripe_customer_id?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
	/** Whether the Organization allows profiles outside of its managed domains. */
	allow_profiles_outside_organization?: boolean | null;
};

export type WorkOSOrganizationApiKey = {
	/** Distinguishes the API Key object. */
	object?: string | null;
	/** Unique identifier of the API Key. */
	id?: string | null;
	/** The entity that owns the API Key. */
	owner?: {
		/** The type of the API Key owner. */
		type?: string | null;
		/** Unique identifier of the API Key owner. */
		id?: string | null;
	} | null;
	/** A descriptive name for the API Key. */
	name?: string | null;
	/** An obfuscated representation of the API Key value. */
	obfuscated_value?: string | null;
	/** Timestamp of when the API Key was last used. */
	last_used_at?: string | null;
	/** Timestamp when the API Key expires. Null means the key does not expire. */
	expires_at?: string | null;
	/** The permission slugs assigned to the API Key. */
	permissions?: Array<string> | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSOrganizationApiKeyList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSOrganizationApiKey> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSOrganizationApiKeyWithValue = {
	/** Distinguishes the API Key object. */
	object?: string | null;
	/** Unique identifier of the API Key. */
	id?: string | null;
	/** The entity that owns the API Key. */
	owner?: {
		/** The type of the API Key owner. */
		type?: string | null;
		/** Unique identifier of the API Key owner. */
		id?: string | null;
	} | null;
	/** A descriptive name for the API Key. */
	name?: string | null;
	/** An obfuscated representation of the API Key value. */
	obfuscated_value?: string | null;
	/** Timestamp of when the API Key was last used. */
	last_used_at?: string | null;
	/** Timestamp when the API Key expires. Null means the key does not expire. */
	expires_at?: string | null;
	/** The permission slugs assigned to the API Key. */
	permissions?: Array<string> | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
	/** The full API Key value. Only returned once at creation time. */
	value?: string | null;
};

export type WorkOSOrganizationAuthorizedConnectApplicationList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<{
		/** Distinguishes the authorized connect application object. */
		object?: string | null;
		/** The unique ID of the authorized connect application. */
		id?: string | null;
		/** The scopes granted by the user to the application. */
		granted_scopes?: Array<string> | null;
		/** The OAuth resource associated with the authorized connect application, if one was requested. */
		oauth_resource?: string | null;
		application?: WorkOSConnectApplication | null;
		/** The ID of the user who authorized the application. */
		user_id?: string | null;
	}> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSOrganizationDomainStandAlone = {
	/** Distinguishes the organization domain object. */
	object?: string | null;
	/** Unique identifier of the organization domain. */
	id?: string | null;
	/** ID of the parent Organization. */
	organization_id?: string | null;
	/** Domain for the organization domain. */
	domain?: string | null;
	/** Verification state of the domain. */
	state?: string | null;
	/** The prefix used in DNS verification. */
	verification_prefix?: string | null;
	/** Validation token to be used in DNS TXT record. */
	verification_token?: string | null;
	/** Strategy used to verify the domain. */
	verification_strategy?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSOrganizationList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSOrganization> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSPasswordReset = {
	/** Distinguishes the password reset object. */
	object?: string | null;
	/** The unique ID of the password reset object. */
	id?: string | null;
	/** The unique ID of the user. */
	user_id?: string | null;
	/** The email address of the user. */
	email?: string | null;
	/** The timestamp when the password reset token expires. */
	expires_at?: string | null;
	/** The timestamp when the password reset token was created. */
	created_at?: string | null;
	/** The token used to reset the password. */
	password_reset_token?: string | null;
	/** The URL where the user can reset their password. */
	password_reset_url?: string | null;
};

export type WorkOSPipesConnectedAccount = {
	/** The connected account object. */
	object?: string | null;
	/** The unique ID of the connected account. */
	id?: string | null;
	/** Whether this is the compatibility connection visible to undeclared clients or a standard connection for plural-aware clients. Historical events may omit this field. */
	connection_role?: string | null;
	/** A best-effort identifier for the provider account this connection points at. It is not the connection identifier or a selector. Historical events may omit this field. */
	account_identifier?: string | null;
	/** A mutable, non-unique display name for the provider account connection. Historical events may omit this field. */
	account_display_name?: string | null;
	/** The unique ID of the data integration. */
	data_integration_id?: string | null;
	/** The provider slug for this connected account. */
	provider_slug?: string | null;
	/** The ID of the User the connected account belongs to. */
	user_id?: string | null;
	/** The ID of the Organization the connected account belongs to. */
	organization_id?: string | null;
	/** The OAuth scopes granted for this connected account. */
	scopes?: Array<string> | null;
	/** How the connection authenticates. Historical events may omit this field. */
	auth_method?: string | null;
	/** The last four characters of the API key, or null for other authentication methods. Historical events may omit this field. */
	api_key_last_4?: string | null;
	/** The state of the connected account. */
	state?: string | null;
	/** The ID of the User whose authorization established the connected account, or null when it is developer-managed, its establisher is unknown, or the establishing member left the organization. Historical events may omit this field. */
	established_by_user_id?: string | null;
	/** Why WorkOS put the connected account in its current state, or null when there is no WorkOS-recorded reason. `establishing_member_membership_ended` means the member who established an organization-owned connection is no longer an active member. Additional values may be added. Historical events… */
	state_reason?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSPortalLinkResponse = {
	/** An ephemeral link to initiate the Admin Portal. */
	link?: string | null;
};

export type WorkOSProtectedResource = {
	/** The Protected Resource object. */
	object?: string | null;
	/** The unique ID of the Protected Resource. */
	id?: string | null;
	/** The kind of resource being protected: an MCP server or an API. */
	kind?: string | null;
	/** The name of the Protected Resource. */
	name?: string | null;
	/** An identifier derived from the name when the Protected Resource is created, unique within the environment. It does not change when the Protected Resource is renamed. */
	slug?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSProtectedResourceList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSProtectedResource> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSProtectedResourcePermission = {
	/** The Protected Resource Permission object. */
	object?: string | null;
	/** The unique ID of the linked Permission. */
	permission_id?: string | null;
	/** The slug of the linked Permission. */
	permission_slug?: string | null;
	/** How the Permission is granted: `static` grants it to every caller of the Protected Resource; `rbac` grants it only to callers whose roles include it. */
	kind?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSProtectedResourcePermissionList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSProtectedResourcePermission> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSRadarChallenge = {
	/** Distinguishes the Radar Challenge object. */
	object?: string | null;
	/** The unique ID of the Radar Challenge. */
	id?: string | null;
	/** The type of the Radar challenge. */
	type?: string | null;
	/** The unique ID of the user. */
	user_id?: string | null;
	/** The email address of the user. */
	email?: string | null;
	/** The timestamp when the Radar Challenge code expires. */
	expires_at?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
	/** The code used to verify the Radar Challenge. */
	code?: string | null;
};

export type WorkOSRadarDetection = {
	/** Distinguishes the Radar detection object. */
	object?: string | null;
	/** The unique ID of the detection. */
	id?: string | null;
	/** The ID of the authentication attempt. */
	attempt_id?: string | null;
	/** The Radar control that determined the verdict. */
	control?: string | null;
	/** The verdict Radar reached for the attempt. */
	verdict?: string | null;
	/** The challenge Radar issued, if the verdict is `challenge`. */
	challenge_type?: string | null;
	/** Why Radar fired. `null` for detections recorded before evidence was captured. */
	evidence?: WorkOSRadarDetectionEvidence | null;
	/** The IP address of the attempt. */
	ip_address?: string | null;
	/** Where the IP address is located. */
	location?: {
		/** The city the IP address is located in. */
		city?: string | null;
		/** ISO 3166-1 alpha-2 country code. */
		country?: string | null;
	} | null;
	/** The user agent of the attempt. */
	user_agent?: string | null;
	/** The email address used in the attempt. */
	email?: string | null;
	/** The ID of the user, if one exists. */
	user_id?: string | null;
	/** Whether the attempt was a sign-up or a sign-in, as on the `authentication.radar_risk_detected` event. `null` if unknown. */
	action?: string | null;
	/** The authentication method used for the attempt. */
	auth_method?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSRadarDetectionAllowedBy = {
	/** The ID of the matched list. */
	list_id?: string | null;
	/** The list as it is now. `null` if the list has since been deleted. */
	list?: WorkOSRadarDetectionList | null;
	/** The list entry that matched. */
	entry?: string | null;
};

export type WorkOSRadarDetectionBotDetectionDetails = {
	/** Every bot detection signal that fired. */
	signals?: Array<WorkOSRadarDetectionBotDetectionSignal> | null;
	/** The signal that determined the verdict. */
	decided_by?: string | null;
	/** Why the IP address is risky. */
	ip_risk?: Array<string> | null;
	/** Why the email address looks suspicious. */
	email_pattern?: Array<string> | null;
	/** Why the browser looks automated. */
	browser_signals?: Array<string> | null;
	/** Recent sign-ups from this IP address. */
	ip_sign_ups?: WorkOSRadarDetectionIpSignUps | null;
	/** Recent sign-ups from this email domain. */
	domain_sign_ups?: WorkOSRadarDetectionDomainSignUps | null;
};

export type WorkOSRadarDetectionBotDetectionSignal = {
	signal?: string | null;
	/** The action this signal would take on its own. */
	action?: string | null;
};

export type WorkOSRadarDetectionBruteForceAttackDetails = {
	/** The number of sign-in attempts. */
	attempts?: number | null;
	/** The window the attempts were counted in. */
	window_minutes?: number | null;
	matched_on?: string | null;
};

export type WorkOSRadarDetectionDomainProtectionsDetails = {
	/** The ID of the matched list. */
	list_id?: string | null;
	/** The list as it is now. `null` if the list has since been deleted. */
	list?: WorkOSRadarDetectionList | null;
	/** The IDs of other lists the domain is on. */
	also_matched_list_ids?: Array<string> | null;
	/** Other lists the domain is on. */
	also_matched_lists?: Array<WorkOSRadarDetectionList | null> | null;
	/** The domain that matched the list. */
	matched_domain?: string | null;
};

export type WorkOSRadarDetectionDomainSignUps = {
	/** The root domain of the email address. */
	root_domain?: string | null;
	/** The number of sign-ups. */
	count?: number | null;
};

export type WorkOSRadarDetectionEvidence = {
	/** A human-readable explanation of why Radar fired. */
	summary?: string | null;
	/** The allowlist that overrode the verdict. Only present when an allowlist allowed the attempt. */
	allowed_by?: WorkOSRadarDetectionAllowedBy | null;
} & (
	| {
			/** The control the evidence is for. Always the same as the detection's `control`. */
			control?: string | null;
			/** Facts specific to the control. See the [Radar detection object](/reference/radar/detections#evidence-details) for the fields each control reports. */
			details?: WorkOSRadarDetectionBotDetectionDetails | null;
	  }
	| {
			/** The control the evidence is for. Always the same as the detection's `control`. */
			control?: string | null;
			/** Facts specific to the control. See the [Radar detection object](/reference/radar/detections#evidence-details) for the fields each control reports. */
			details?: WorkOSRadarDetectionBruteForceAttackDetails | null;
	  }
	| {
			/** The control the evidence is for. Always the same as the detection's `control`. */
			control?: string | null;
			/** Facts specific to the control. See the [Radar detection object](/reference/radar/detections#evidence-details) for the fields each control reports. */
			details?: WorkOSRadarDetectionDomainProtectionsDetails | null;
	  }
	| {
			/** The control the evidence is for. Always the same as the detection's `control`. */
			control?: string | null;
			/** Facts specific to the control. See the [Radar detection object](/reference/radar/detections#evidence-details) for the fields each control reports. */
			details?: WorkOSRadarDetectionImpossibleTravelDetails | null;
	  }
	| {
			/** The control the evidence is for. Always the same as the detection's `control`. */
			control?: string | null;
			/** Facts specific to the control. See the [Radar detection object](/reference/radar/detections#evidence-details) for the fields each control reports. */
			details?: WorkOSRadarDetectionRepeatSignUpDetails | null;
	  }
	| {
			/** The control the evidence is for. Always the same as the detection's `control`. */
			control?: string | null;
			/** Facts specific to the control. See the [Radar detection object](/reference/radar/detections#evidence-details) for the fields each control reports. */
			details?: WorkOSRadarDetectionStaleAccountDetails | null;
	  }
	| {
			/** The control the evidence is for. Always the same as the detection's `control`. */
			control?: string | null;
			/** Facts specific to the control. See the [Radar detection object](/reference/radar/detections#evidence-details) for the fields each control reports. */
			details?: WorkOSRadarDetectionUnrecognizedDeviceDetails | null;
	  }
	| {
			/** The control the evidence is for. Always the same as the detection's `control`. */
			control?: string | null;
			/** Facts specific to the control. See the [Radar detection object](/reference/radar/detections#evidence-details) for the fields each control reports. */
			details?: WorkOSRadarDetectionRestrictionDetails | null;
	  }
);

export type WorkOSRadarDetectionImpossibleTravelDetails = {
	/** The previous successful sign-in. */
	previous?: WorkOSRadarDetectionPreviousAttempt | null;
	/** The distance from the previous sign-in, in kilometers. */
	distance_km?: number | null;
	/** The speed needed to travel that distance, in km per second. */
	speed_km_per_s?: number | null;
};

export type WorkOSRadarDetectionIpSignUps = {
	/** The number of sign-ups. */
	count?: number | null;
	/** The window the sign-ups were counted in. */
	window_minutes?: number | null;
};

export type WorkOSRadarDetectionList = {
	/** The type of values the list holds. */
	type?: string | null;
	/** The action the list applies to matching values. `null` for WorkOS-managed lists. */
	action?: string | null;
	/** The name of the list. */
	name?: string | null;
	/** Whether WorkOS maintains the list. */
	workos_managed?: boolean | null;
};

export type WorkOSRadarDetectionPreviousAttempt = {
	/** The ID of the authentication attempt. */
	attempt_id?: string | null;
	/** The IP address of the earlier attempt. */
	ip_address?: string | null;
	/** The user agent of the earlier attempt. */
	user_agent?: string | null;
	/** Where the IP address of the earlier attempt is located. */
	location?: {
		/** The city the IP address is located in. */
		city?: string | null;
		/** ISO 3166-1 alpha-2 country code. */
		country?: string | null;
	} | null;
	/** When that earlier sign-in happened. */
	created_at?: string | null;
};

export type WorkOSRadarDetectionRepeatSignUpDetails = Record<
	string,
	WorkOSJsonValue
> &
	(
		| {
				matched_on?: string | null;
				/** The number of earlier sign-ups. */
				prior_sign_ups?: number | null;
				/** The window the sign-ups were counted in. */
				window_days?: number | null;
		  }
		| {
				matched_on?: string | null;
				/** The existing user whose email this sign-up is an alias of. */
				matched_user_id?: string | null;
		  }
	);

export type WorkOSRadarDetectionRestrictionDetails = Record<
	string,
	WorkOSJsonValue
> &
	(
		| {
				type?: string | null;
				/** The ID of the matched list. */
				list_id?: string | null;
				/** The list as it is now. `null` if the list has since been deleted. */
				list?: WorkOSRadarDetectionList | null;
				/** The list entry that matched. */
				entry?: string | null;
		  }
		| {
				type?: string | null;
		  }
		| {
				type?: string | null;
				/** Why SMS sign-in was restricted. */
				trigger?: string | null;
				/** The country of the phone number. Only when `trigger` is `country_mismatch`. */
				phone_country?: string | null;
				/** The line type of the phone number. Only when `trigger` is `non_mobile_line`. */
				line_type?: string | null;
				/** The phone number, masked to its last four digits. */
				masked_phone_number?: string | null;
		  }
	);

export type WorkOSRadarDetectionStaleAccountDetails = {
	/** When the user was last active. `null` if unknown. */
	last_activity_at?: string | null;
};

export type WorkOSRadarDetectionUnrecognizedDeviceDetails = {
	/** The device the user last signed in from. */
	previous_device?: WorkOSRadarDetectionPreviousAttempt | null;
};

export type WorkOSRadarListEntryAlreadyPresentResponse = {
	/** A message indicating the entry already exists. */
	message?: string | null;
};

export type WorkOSRadarStandaloneResponse = {
	/** The verdict of the risk assessment. */
	verdict?: string | null;
	/** A human-readable reason for the verdict. */
	reason?: string | null;
	/** Unique identifier of the authentication attempt. */
	attempt_id?: string | null;
	/** The Radar control that triggered the verdict. Only present if the verdict is `block` or `challenge`. */
	control?: string | null;
	/** The type of blocklist entry that triggered the verdict. Only present if the control is `restriction`. */
	blocklist_type?: string | null;
};

export type WorkOSRedirectUri = {
	/** The object type. */
	object?: string | null;
	/** The ID of the redirect URI. */
	id?: string | null;
	/** The redirect URI. */
	uri?: string | null;
	/** Whether this is the default redirect URI. */
	default?: boolean | null;
	/** The timestamp when the redirect URI was created. */
	created_at?: string | null;
	/** The timestamp when the redirect URI was last updated. */
	updated_at?: string | null;
};

export type WorkOSResetPasswordResponse = {
	/** The user whose password was reset. */
	user?: WorkOSUserlandUser | null;
};

export type WorkOSRole = {
	/** A unique slug for the role. */
	slug?: string | null;
	/** Distinguishes the role object. */
	object?: string | null;
	/** Unique identifier of the role. */
	id?: string | null;
	/** A descriptive name for the role. */
	name?: string | null;
	/** An optional description of the role. */
	description?: string | null;
	/** Whether the role is scoped to the environment or an organization (custom role). */
	type?: string | null;
	/** The slug of the resource type the role is scoped to. */
	resource_type_slug?: string | null;
	/** The permission slugs assigned to the role. */
	permissions?: Array<string> | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSRoleList = {
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSRole> | null;
};

export type WorkOSSamlIdpSigningCertificate = {
	/** Distinguishes the SAML Identity Provider signing certificate object. */
	object?: string | null;
	/** Unique identifier for the Identity Provider signing certificate. */
	id?: string | null;
	/** The PEM-encoded public X.509 certificate. */
	value?: string | null;
	/** When the certificate becomes valid. */
	not_before?: string | null;
	/** When the certificate expires. */
	not_after?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
};

export type WorkOSSamlIdpSigningCertificateList = {
	object?: string | null;
	/** Every Identity Provider signing certificate on the Connection, including expired ones, oldest first. */
	data?: Array<WorkOSSamlIdpSigningCertificate> | null;
};

export type WorkOSSamlSpEncryptionCertificate = {
	/** Distinguishes the SAML Service Provider encryption certificate object. */
	object?: string | null;
	/** Unique identifier for the Service Provider encryption key pair. WorkOS holds the corresponding private key, which is never exposed. */
	id?: string | null;
	/** The PEM-encoded public X.509 certificate. */
	value?: string | null;
	/** When the certificate becomes valid. */
	not_before?: string | null;
	/** When the certificate expires. */
	not_after?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
};

export type WorkOSSamlSpEncryptionCertificateList = {
	object?: string | null;
	/** Every Service Provider encryption certificate on the Connection, including expired ones. */
	data?: Array<WorkOSSamlSpEncryptionCertificate> | null;
};

export type WorkOSSamlSpSigningCertificate = {
	/** Distinguishes the SAML Service Provider signing certificate object. */
	object?: string | null;
	/** Unique identifier for the Service Provider signing key pair. WorkOS holds the corresponding private key, which is never exposed. */
	id?: string | null;
	/** The PEM-encoded public X.509 certificate. */
	value?: string | null;
	/** When the certificate becomes valid. */
	not_before?: string | null;
	/** When the certificate expires. */
	not_after?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
};

export type WorkOSSendRadarSmsChallengeResponse = {
	/** The ID of the SMS verification. Pass this to the authenticate endpoint to verify the code. */
	verification_id?: string | null;
	/** The phone number the verification code was sent to. */
	phone_number?: string | null;
};

export type WorkOSSendVerificationEmailResponse = {
	/** The user to whom the verification email was sent. */
	user?: WorkOSUserlandUser | null;
};

/** The primary role assigned to the user. */
export type WorkOSSlimRole = {
	/** The slug of the assigned role. */
	slug?: string | null;
};

export type WorkOSSsoLogoutAuthorizeResponse = {
	/** The URL to redirect the user to in order to log out ([Logout Redirect](/reference/sso/logout) endpoint ready to use). */
	logout_url?: string | null;
	/** The logout token to be used in the [Logout Redirect](/reference/sso/logout) endpoint. */
	logout_token?: string | null;
};

export type WorkOSTeam = {
	/** Distinguishes the team object. */
	object?: string | null;
	/** Unique identifier of the team. */
	id?: string | null;
	/** The name of the team. */
	name?: string | null;
	/** Whether the team can host production environments. `Active` means billing is set up. `Inactive` means a team admin must add a payment method in the WorkOS Dashboard. `Suspended` and `Deleting` mean the team can't be provisioned into. */
	production_state?: string | null;
	/** The timestamp when production was enabled for the team, or `null` if it never has been. */
	production_enabled_at?: string | null;
	/** The timestamp when the team was created. */
	created_at?: string | null;
	/** The timestamp when the team was last updated. */
	updated_at?: string | null;
};

export type WorkOSUpdateVaultKeyResponse = {
	/** Whether the rotation period was updated. */
	success?: boolean | null;
};

export type WorkOSUserApiKey = {
	/** Distinguishes the API Key object. */
	object?: string | null;
	/** Unique identifier of the API Key. */
	id?: string | null;
	/** The entity that owns the API Key. */
	owner?: {
		/** The type of the API Key owner. */
		type?: string | null;
		/** Unique identifier of the API Key owner. */
		id?: string | null;
		/** Unique identifier of the organization the API Key can access. */
		organization_id?: string | null;
	} | null;
	/** A descriptive name for the API Key. */
	name?: string | null;
	/** An obfuscated representation of the API Key value. */
	obfuscated_value?: string | null;
	/** Timestamp of when the API Key was last used. */
	last_used_at?: string | null;
	/** Timestamp when the API Key expires. Null means the key does not expire. */
	expires_at?: string | null;
	/** The permission slugs assigned to the API Key. */
	permissions?: Array<string> | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSUserApiKeyList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSUserApiKey> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSUserApiKeyWithValue = {
	/** Distinguishes the API Key object. */
	object?: string | null;
	/** Unique identifier of the API Key. */
	id?: string | null;
	/** The entity that owns the API Key. */
	owner?: {
		/** The type of the API Key owner. */
		type?: string | null;
		/** Unique identifier of the API Key owner. */
		id?: string | null;
		/** Unique identifier of the organization the API Key can access. */
		organization_id?: string | null;
	} | null;
	/** A descriptive name for the API Key. */
	name?: string | null;
	/** An obfuscated representation of the API Key value. */
	obfuscated_value?: string | null;
	/** Timestamp of when the API Key was last used. */
	last_used_at?: string | null;
	/** Timestamp when the API Key expires. Null means the key does not expire. */
	expires_at?: string | null;
	/** The permission slugs assigned to the API Key. */
	permissions?: Array<string> | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
	/** The full API Key value. Only returned once at creation time. */
	value?: string | null;
};

export type WorkOSUserRoleAssignment = {
	/** Distinguishes the role assignment object. */
	object?: string | null;
	/** Unique identifier of the role assignment. */
	id?: string | null;
	/** The ID of the organization membership the role is assigned to. */
	organization_membership_id?: string | null;
	/** The role included in the assignment. */
	role?: WorkOSSlimRole | null;
	/** The resource the role is assigned on. */
	resource?: {
		/** The unique ID of the Resource. */
		id?: string | null;
		/** An identifier you provide to reference the resource in your system. */
		external_id?: string | null;
		/** The slug of the resource type this resource belongs to. */
		resource_type_slug?: string | null;
	} | null;
	/** The origin of the role assignment. */
	source?: {
		/** Whether the role was assigned directly or derived from a group. */
		type?: string | null;
		/** The ID of the group role assignment the role was derived from, or null if direct. */
		group_role_assignment_id?: string | null;
		/** The group the role was derived from, or null if direct. */
		group?: {
			/** The unique ID of the Group the role was derived from. */
			id?: string | null;
			/** The name of the Group the role was derived from. */
			name?: string | null;
		} | null;
	} | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSUserRoleAssignmentList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSUserRoleAssignment> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSUserlandAuthenticateResponse = {
	/** The corresponding [user](/reference/authkit/user) object. */
	user?: WorkOSUserlandUser | null;
	/** The ID of the organization the user selected to sign in to. */
	organization_id?: string | null;
	/** An authorization code that can be exchanged for tokens by a different application. */
	authkit_authorization_code?: string | null;
	/** A JWT containing information about the current session. */
	access_token?: string | null;
	/** [Exchange this token](/reference/authkit/authentication/refresh-token) for a new access token. */
	refresh_token?: string | null;
	/** The authentication method used to initiate the session. */
	authentication_method?: string | null;
	/** Information about the impersonator if this session was created via impersonation. */
	impersonator?: {
		/** The email address of the WorkOS Dashboard user who is impersonating the user. */
		email?: string | null;
		/** The justification the impersonator gave for impersonating the user. */
		reason?: string | null;
	} | null;
	/** The OAuth tokens from the identity provider, if applicable. */
	oauth_tokens?: {
		/** The OAuth provider used for authentication. */
		provider?: string | null;
		/** The refresh token from the OAuth provider. */
		refresh_token?: string | null;
		/** The access token from the OAuth provider. */
		access_token?: string | null;
		/** The timestamp at which the access token expires. */
		expires_at?: number | null;
		/** A list of OAuth scopes for which the access token is authorized. */
		scopes?: Array<string> | null;
	} | null;
};

/** The user object. */
export type WorkOSUserlandUser = {
	/** Distinguishes the user object. */
	object?: string | null;
	/** The unique ID of the user. */
	id?: string | null;
	/** The first name of the user. */
	first_name?: string | null;
	/** The last name of the user. */
	last_name?: string | null;
	/** The user's full name. */
	name?: string | null;
	/** A URL reference to an image representing the user. */
	profile_picture_url?: string | null;
	/** The email address of the user. */
	email?: string | null;
	/** Whether the user's email has been verified. */
	email_verified?: boolean | null;
	/** The external ID of the user. */
	external_id?: string | null;
	/** Object containing metadata key/value pairs associated with the user. */
	metadata?: { [key: string]: string } | null;
	/** The timestamp when the user last signed in. */
	last_sign_in_at?: string | null;
	/** The user's preferred locale. */
	locale?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSUserlandUserAuthenticationFactorEnrollResponse = {
	/** The [authentication factor](/reference/authkit/mfa/authentication-factor) object that represents the additional authentication method used on top of the existing authentication strategy. */
	authentication_factor?: WorkOSAuthenticationFactorEnrolled | null;
	/** The [authentication challenge](/reference/authkit/mfa/authentication-challenge) object that is used to complete the authentication process. */
	authentication_challenge?: WorkOSAuthenticationChallenge | null;
};

export type WorkOSUserlandUserAuthenticationFactorList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSAuthenticationFactor> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSUserlandUserInvite = {
	/** Distinguishes the invitation object. */
	object?: string | null;
	/** The unique ID of the invitation. */
	id?: string | null;
	/** The email address of the recipient. */
	email?: string | null;
	/** The state of the invitation. */
	state?: string | null;
	/** The timestamp when the invitation was accepted, or null if not yet accepted. */
	accepted_at?: string | null;
	/** The timestamp when the invitation was revoked, or null if not revoked. */
	revoked_at?: string | null;
	/** The timestamp when the invitation expires. */
	expires_at?: string | null;
	/** The ID of the [organization](/reference/organization) that the recipient will join. */
	organization_id?: string | null;
	/** The ID of the user who invited the recipient, if provided. */
	inviter_user_id?: string | null;
	/** The ID of the user who accepted the invitation, once accepted. */
	accepted_user_id?: string | null;
	/** Slug of the role the invitee will be assigned on acceptance. Reflects the current role on the invitee's organization membership. null when the invitation has no associated organization. */
	role_slug?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
	/** The token used to accept the invitation. */
	token?: string | null;
	/** The URL where the recipient can accept the invitation. */
	accept_invitation_url?: string | null;
};

export type WorkOSUserlandUserInviteList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSUserlandUserInvite> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSUserlandUserList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSUserlandUser> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSUserlandUserOrganizationMembership = {
	/** Distinguishes the organization membership object. */
	object?: string | null;
	/** The unique ID of the organization membership. */
	id?: string | null;
	/** The ID of the user. */
	user_id?: string | null;
	/** The ID of the organization which the user belongs to. */
	organization_id?: string | null;
	/** The status of the organization membership. One of `active`, `inactive`, or `pending`. */
	status?: string | null;
	/** Whether this organization membership is managed by a directory sync connection. */
	directory_managed?: boolean | null;
	/** The name of the organization which the user belongs to. */
	organization_name?: string | null;
	/** An object containing IdP-sourced attributes from the linked [Directory User](/reference/directory-sync/directory-user) or [SSO Profile](/reference/sso/profile). Directory User attributes take precedence when both are linked. */
	custom_attributes?: Record<string, WorkOSJsonValue> | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
	/** The primary role assigned to the user within the organization. */
	role?: WorkOSSlimRole | null;
	/** The list of roles assigned to the user within the organization. */
	roles?: Array<WorkOSSlimRole> | null;
	/** The user that belongs to the organization through this membership. */
	user?: WorkOSUserlandUser | null;
};

export type WorkOSUserlandUserOrganizationMembershipBaseList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<{
		/** Distinguishes the organization membership object. */
		object?: string | null;
		/** The unique ID of the organization membership. */
		id?: string | null;
		/** The ID of the user. */
		user_id?: string | null;
		/** The ID of the organization which the user belongs to. */
		organization_id?: string | null;
		/** The status of the organization membership. One of `active`, `inactive`, or `pending`. */
		status?: string | null;
		/** Whether this organization membership is managed by a directory sync connection. */
		directory_managed?: boolean | null;
		/** The name of the organization which the user belongs to. */
		organization_name?: string | null;
		/** An object containing IdP-sourced attributes from the linked [Directory User](/reference/directory-sync/directory-user) or [SSO Profile](/reference/sso/profile). Directory User attributes take precedence when both are linked. */
		custom_attributes?: Record<string, WorkOSJsonValue> | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	}> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSUserlandUserOrganizationMembershipBaseWithUser = {
	/** Distinguishes the organization membership object. */
	object?: string | null;
	/** The unique ID of the organization membership. */
	id?: string | null;
	/** The ID of the user. */
	user_id?: string | null;
	/** The ID of the organization which the user belongs to. */
	organization_id?: string | null;
	/** The status of the organization membership. One of `active`, `inactive`, or `pending`. */
	status?: string | null;
	/** Whether this organization membership is managed by a directory sync connection. */
	directory_managed?: boolean | null;
	/** The name of the organization which the user belongs to. */
	organization_name?: string | null;
	/** An object containing IdP-sourced attributes from the linked [Directory User](/reference/directory-sync/directory-user) or [SSO Profile](/reference/sso/profile). Directory User attributes take precedence when both are linked. */
	custom_attributes?: Record<string, WorkOSJsonValue> | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
	/** The user that belongs to the organization through this membership. */
	user?: WorkOSUserlandUser | null;
};

export type WorkOSUserlandUserOrganizationMembershipBaseWithUserList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSUserlandUserOrganizationMembershipBaseWithUser> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSUserlandUserOrganizationMembershipList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSUserlandUserOrganizationMembership> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

/** The external key provider used for BYOK. */
export type WorkOSVaultByokKeyProvider = string;

/** Metadata for an encryption key managed by WorkOS Vault. */
export type WorkOSVaultKey = {
	/** The key context the key was created for. */
	context?: { [key: string]: string } | null;
	/** Timestamp when the key was created. */
	created_at?: string | null;
	/** Description of the key, or `null` if it has none. */
	description?: string | null;
	/** Unique identifier of the key. */
	id?: string | null;
	key_rotation?: WorkOSVaultKeyRotation | null;
	/** Where the key is held. `wos_vault` is a key managed by WorkOS Vault; `aws_kms` is an externally managed (BYOK) key in AWS KMS. */
	provider?: string | null;
	/** Whether the key can currently be used to encrypt and decrypt data keys. */
	ready?: boolean | null;
	/** Timestamps of the key's past rotations. */
	rotations?: Array<string> | null;
	/** Timestamp after which the key material is destroyed, when the key is scheduled for deletion. */
	scheduled_deletion?: string | null;
	/** Current state of the key, such as `enabled`, `disabled`, `pending_deletion` or `pending_replica_deletion`. A key scheduled for deletion is in `pending_deletion` or `pending_replica_deletion`. */
	state?: string | null;
	/** Encryption algorithm of the key. */
	type?: string | null;
};

export type WorkOSVaultKeyListResponse = {
	/** List of key summaries. */
	data?: Array<WorkOSVaultKeySummary> | null;
	list_metadata?: WorkOSListMetadata | null;
};

/** The keys found for the key context, keyed by key ID. A key-value pair with no key is left out. */
export type WorkOSVaultKeyMetadataResponse = { [key: string]: WorkOSVaultKey };

/** Automatic rotation settings of a key. */
export type WorkOSVaultKeyRotation = {
	/** Whether automatic rotation is enabled. */
	enabled?: boolean | null;
	/** Timestamp of the next scheduled rotation. */
	next_rotation?: string | null;
	/** Number of days between automatic rotations. */
	rotation_period?: number | null;
} | null;

/** Summary of an encryption key returned in list responses. */
export type WorkOSVaultKeySummary = {
	/** The key context the key was created for. */
	context?: { [key: string]: string } | null;
	/** Timestamp when the key was created. */
	created_at?: string | null;
	/** Unique identifier of the key. */
	id?: string | null;
	/** Where the key is held. */
	provider?: string | null;
};

export type WorkOSVerifyEmailResponse = {
	/** The user whose email was verified. */
	user?: WorkOSUserlandUser | null;
};

export type WorkOSVersionListResponse = {
	/** List of object versions. */
	data?: Array<WorkOSObjectVersion> | null;
	list_metadata?: WorkOSListMetadata | null;
};

export type WorkOSWaitlist = {
	/** Distinguishes the Waitlist object. */
	object?: string | null;
	/** The unique ID of the Waitlist. */
	id?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSWaitlistEntry = {
	/** The unique ID of the waitlist entry. */
	id?: string | null;
	/** The email address of the user on the waitlist. */
	email?: string | null;
	/** The state of the waitlist entry. */
	state?: string | null;
	/** The timestamp when the entry was approved, or null if not yet approved. */
	approved_at?: string | null;
	/** Additional fields submitted when the user joined the waitlist. Values are user-provided — treat them as untrusted input when rendering or exporting. */
	additional_fields?: { [key: string]: string } | null;
	/** The unique ID of the waitlist the entry belongs to. */
	waitlist_id?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
	/** Distinguishes the Waitlist Entry object. */
	object?: string | null;
};

export type WorkOSWaitlistUser = {
	/** The unique ID of the waitlist entry. */
	id?: string | null;
	/** The email address of the user on the waitlist. */
	email?: string | null;
	/** The state of the waitlist entry. */
	state?: string | null;
	/** The timestamp when the entry was approved, or null if not yet approved. */
	approved_at?: string | null;
	/** Additional fields submitted when the user joined the waitlist. Values are user-provided — treat them as untrusted input when rendering or exporting. */
	additional_fields?: { [key: string]: string } | null;
	/** The unique ID of the waitlist the entry belongs to. */
	waitlist_id?: string | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
	/** Distinguishes the Waitlist User object. */
	object?: string | null;
};

export type WorkOSWebhookEndpointJson = {
	/** Distinguishes the Webhook Endpoint object. */
	object?: string | null;
	/** Unique identifier of the Webhook Endpoint. */
	id?: string | null;
	/** The URL to which webhooks are sent. */
	endpoint_url?: string | null;
	/** The secret used to sign webhook payloads. */
	secret?: string | null;
	/** Whether the Webhook Endpoint is enabled or disabled. */
	status?: string | null;
	/** The events that the Webhook Endpoint is subscribed to. */
	events?: Array<string> | null;
	/** An ISO 8601 timestamp. */
	created_at?: string | null;
	/** An ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type WorkOSWebhookEndpointList = {
	/** Indicates this is a list response. */
	object?: string | null;
	/** The list of records for the current page. */
	data?: Array<WorkOSWebhookEndpointJson> | null;
	/** Pagination cursors for navigating between pages of results. */
	list_metadata?: {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
		before?: string | null;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string | null;
	} | null;
};

export type WorkOSWidgetSessionTokenResponse = {
	/** The widget session token. */
	token?: string | null;
};

export type WorkOSOperationInputs = {
	'agents.blueprints.create': {
		/** Human-readable name of the agent blueprint. */
		name: string;
		/** Human-readable description of the agent blueprint. */
		description?: string;
		/** How delegated access token permissions are derived: `rbac` keeps only the permissions the user's current roles still hold, `static` keeps every delegated permission regardless of the user's roles. Defaults to `rbac`. `static` is only available to teams in the protected resources beta. */
		permissions_enforcement?: 'rbac' | 'static';
		/** Authorization methods that may mint grants or sessions for this blueprint, within what the environment allows: `api_key`, `mcp`, `ema`, and `agent_registration`. Defaults to `api_key`, `mcp` and `ema`. An empty list allows none. */
		allowed_auth_methods?: Array<
			'api_key' | 'mcp' | 'ema' | 'agent_registration'
		>;
		/** Permissions forming the ceiling on what sessions minted from this blueprint may do. Each slug must exist in the environment and may appear once. */
		permissions?: Array<
			| {
					/** Slug of a permission in the environment. */
					slug: string;
					/** Instance types whose sessions receive the permission: any of `delegated`, `autonomous`, and `anonymous`. Agent-delegated chaining and refreshes use the type of the presenting instance. */
					instance_types: Array<'delegated' | 'autonomous' | 'anonymous'>;
			  }
			| string
		>;
		/** Who may mint sessions from this blueprint. */
		invocable_by?: {
			/** Role slugs whose members may mint user-delegated sessions from this blueprint. An empty list allows any member. */
			role_slugs?: Array<string>;
			/** Organizations in which sessions may be minted from this blueprint, enforced on user-delegated, autonomous, and agent-delegated mints. An empty list allows any organization in the environment. */
			organization_ids?: Array<string>;
		};
		/** How sessions may be minted from this blueprint. */
		invocable_as?: {
			/** Instance types that may be minted from this blueprint: `delegated` (a user-delegated session, minted with a user access token) and/or `autonomous` (a session acting as the agent itself, minted with an agent registration credential), and/or `anonymous` (a session for no user, from an unclaimed… */
			instance_types?: Array<'delegated' | 'autonomous' | 'anonymous'>;
		};
		/** Token and session lifetimes for sessions minted from this blueprint. */
		session_settings?: {
			/** Maximum lifetime of a session in seconds; refreshes never extend a session past this. At most 31,536,000 (365 days). */
			max_age_seconds: number;
			/** Lifetime of each minted access token in seconds. At most 3,600 (1 hour). */
			access_token_ttl_seconds: number;
			/** Lifetime of each rotated refresh token in seconds. At most 5,184,000 (60 days). */
			refresh_token_ttl_seconds: number;
		};
	};
	'agents.blueprints.delete': {
		/** The unique ID of the agent blueprint. */
		agent_blueprint_id: string;
	};
	'agents.blueprints.get': {
		/** The unique ID of the agent blueprint. */
		agent_blueprint_id: string;
	};
	'agents.blueprints.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'agents.blueprints.tokens.create': {
		/** The unique ID of the agent blueprint. */
		agent_blueprint_id: string;
		/** How the session is minted: `user_delegated`, `autonomous`, `agent_delegated`, or `refresh`. */
		type: 'user_delegated' | 'autonomous' | 'agent_delegated' | 'refresh';
		/** The access token of the user delegating to the agent. The token identifies the user and organization; effective permissions are resolved server-side. */
		user_access_token?: string;
		/** Optional caller-supplied context, echoed as an object with a `text` field in the `intent` claim of the minted access token. */
		intent?: string;
		/** The organization the agent acts within when operating as itself. */
		organization_id?: string;
		/** The agent's own access token to exchange for a new session on the same instance. The token must have been minted from this blueprint; permissions are re-derived from current authority. */
		agent_access_token?: string;
		/** The refresh token issued with a previous agent access token. Refresh tokens are single-use: each refresh rotates it. */
		refresh_token?: string;
	};
	'agents.blueprints.tokens.validate': {
		/** The unique ID of the agent blueprint. */
		agent_blueprint_id: string;
		/** The agent access token (a JWT) to validate. */
		agent_access_token: string;
	};
	'agents.blueprints.update': {
		/** The unique ID of the agent blueprint. */
		agent_blueprint_id: string;
		/** Human-readable name of the agent blueprint. */
		name?: string;
		/** Human-readable description of the agent blueprint. Pass `null` to clear it. */
		description?: string | null;
		/** How delegated access token permissions are derived: `rbac` keeps only the permissions the user's current roles still hold, `static` keeps every delegated permission regardless of the user's roles. `static` is only available to teams in the protected resources beta. */
		permissions_enforcement?: 'rbac' | 'static';
		/** Authorization methods that may mint grants or sessions for this blueprint. Removing a method refuses new grants and sessions through it at once; grants already issued through it stay live unless `revoke_existing_grants` is `true`. */
		allowed_auth_methods?: Array<
			'api_key' | 'mcp' | 'ema' | 'agent_registration'
		>;
		/** When `true`, revokes the live grants of this blueprint's agents that were issued through an authorization method the blueprint no longer allows after this update. Defaults to `false`. */
		revoke_existing_grants?: boolean;
		/** Permissions forming the ceiling on what sessions minted from this blueprint may do. Each slug must exist in the environment and may appear once. */
		permissions?: Array<
			| {
					/** Slug of a permission in the environment. */
					slug: string;
					/** Instance types whose sessions receive the permission: any of `delegated`, `autonomous`, and `anonymous`. Agent-delegated chaining and refreshes use the type of the presenting instance. */
					instance_types: Array<'delegated' | 'autonomous' | 'anonymous'>;
			  }
			| string
		>;
		/** Who may mint sessions from this blueprint. Omitted lists are left unchanged. */
		invocable_by?: {
			/** Role slugs whose members may mint user-delegated sessions from this blueprint. An empty list allows any member. */
			role_slugs?: Array<string>;
			/** Organizations in which sessions may be minted from this blueprint, enforced on user-delegated, autonomous, and agent-delegated mints. An empty list allows any organization in the environment. */
			organization_ids?: Array<string>;
		};
		/** How sessions may be minted from this blueprint. Omitted lists are left unchanged. */
		invocable_as?: {
			/** Instance types that may be minted from this blueprint: any of `delegated`, `autonomous`, and `anonymous`. At least one is required; existing sessions of a removed type are refused at their next refresh. */
			instance_types?: Array<'delegated' | 'autonomous' | 'anonymous'>;
		};
		/** Token and session lifetimes for sessions minted from this blueprint. Omitted fields are left unchanged. */
		session_settings?: {
			/** Maximum lifetime of a session in seconds; refreshes never extend a session past this. At most 31,536,000 (365 days). */
			max_age_seconds?: number;
			/** Lifetime of each minted access token in seconds. At most 3,600 (1 hour). */
			access_token_ttl_seconds?: number;
			/** Lifetime of each rotated refresh token in seconds. At most 5,184,000 (60 days). */
			refresh_token_ttl_seconds?: number;
		};
	};
	'agents.claims.attempts.update': {
		/** The operation to perform on the claim attempt. Currently only `link_external_user` is supported. */
		type: 'link_external_user';
		/** The token identifying the claim attempt. */
		claim_attempt_token: string;
		/** The user to attach to the claim attempt, identified by email and external ID. */
		user: {
			/** The email address of the user. */
			email: string;
			/** The external ID of the user. */
			external_id: string;
		};
		/** The organization to place the agent in. Required when the user belongs to more than one organization. */
		organization_id?: string;
	};
	'agents.credentials.validate': {
		/** The kind of credential being validated — an agent API key or an agent access token. */
		type: 'api_key' | 'access_token';
		credential: string;
		/** When provided, the access token's `aud` claim is verified against this value. Tokens issued for a different resource are rejected. */
		audience?: string;
	};
	'agents.instances.delete': {
		/** The unique ID of the agent instance. */
		agent_instance_id: string;
	};
	'agents.instances.get': {
		/** The unique ID of the agent instance. */
		agent_instance_id: string;
	};
	'agents.instances.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** Only return instances acting within this organization. */
		organization_id?: string;
		/** Only return instances minted from this blueprint. */
		agent_blueprint_id?: string;
	};
	'agents.registrations.get': {
		/** The unique ID of the agent registration. */
		id: string;
	};
	'agents.registrations.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** Only return registrations whose agent identity is bound to this user. */
		user_id?: string;
		/** Only return registrations belonging to this organization. */
		organization_id?: string;
	};
	'agents.registrations.revoke': {
		/** The unique ID of the agent registration. */
		id: string;
	};
	'agents.sessions.get': {
		/** The unique ID of the agent instance session. */
		agent_instance_session_id: string;
	};
	'agents.sessions.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** Only return sessions of instances acting within this organization. */
		organization_id?: string;
		/** Only return sessions of instances minted from this blueprint. */
		agent_blueprint_id?: string;
		/** Only return sessions belonging to this agent instance. */
		agent_instance_id?: string;
	};
	'agents.sessions.revoke': {
		/** The unique ID of the agent instance session. */
		agent_instance_session_id: string;
	};
	'apiKeys.delete': {
		/** The unique ID of the API key. */
		id: string;
	};
	'apiKeys.expire.create': {
		/** The unique ID of the API key. */
		id: string;
		/** When the API key should expire. If omitted or in the past, the key expires immediately. Use null to clear a scheduled future expiration. */
		expires_at?: string | null;
	};
	'apiKeys.validations.create': {
		/** The value for an API key. */
		value: string;
	};
	'auditLogs.actions.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'auditLogs.actions.schemas.create': {
		/** The name of the Audit Log action. */
		actionName: string;
		/** The metadata schema for the actor. */
		actor?: WorkOSAuditLogSchemaActorDtoInput;
		/** The list of targets for the schema. */
		targets: Array<WorkOSAuditLogSchemaTargetDtoInput>;
		/** Optional JSON schema for event metadata. */
		metadata?: Record<string, WorkOSJsonValue>;
	};
	'auditLogs.actions.schemas.list': {
		/** The name of the Audit Log action. */
		actionName: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'auditLogs.events.create': {
		/** A unique string to prevent duplicate requests. Each subsequent request matching this unique string will return the same response. We suggest using v4 UUIDs. */
		idempotencyKey?: string;
		/** The unique ID of the Organization. */
		organization_id: string;
		/** The audit log event to create. */
		event: WorkOSAuditLogEventDtoInput;
	};
	'auditLogs.exports.create': {
		/** The unique ID of the Organization. */
		organization_id: string;
		/** ISO-8601 value for start of the export range. The range must span no more than 31 days. */
		range_start: string;
		/** ISO-8601 value for end of the export range. Must be no more than 31 days after the start. */
		range_end: string;
		/** List of actions to filter against. */
		actions?: Array<string>;
		/** Deprecated. Use `actor_names` instead. */
		actors?: Array<string>;
		/** List of actor names to filter against. */
		actor_names?: Array<string>;
		/** List of actor IDs to filter against. */
		actor_ids?: Array<string>;
		/** List of target types to filter against. */
		targets?: Array<string>;
	};
	'auditLogs.exports.get': {
		/** The unique ID of the Audit Log Export. */
		auditLogExportId: string;
	};
	'auth.challenges.verify': {
		/** The unique ID of the Authentication Challenge. */
		id: string;
		/** The one-time code to verify. */
		code: string;
	};
	'auth.factors.challenge.create': {
		/** The unique ID of the Authentication Factor to be challenged. */
		id: string;
		/** A custom template for the SMS message. Use the {{code}} placeholder to include the verification code. Must not contain URLs or domain names. */
		sms_template?: string;
	};
	'auth.factors.delete': {
		/** The unique ID of the Factor. */
		id: string;
	};
	'auth.factors.enroll.create': {
		/** The type of factor to enroll. */
		type: 'generic_otp' | 'sms' | 'totp';
		/** Required when type is 'sms'. */
		phone_number?: string;
		/** Required when type is 'totp'. */
		totp_issuer?: string;
		/** Required when type is 'totp'. */
		totp_user?: string;
		/** The ID of the user to associate the factor with. */
		user_id?: string;
	};
	'auth.factors.get': {
		/** The unique ID of the Factor. */
		id: string;
	};
	'authenticate.create': {
		/** The client ID of the application. */
		client_id: string;
		client_secret?: string;
		grant_type:
			| 'authorization_code'
			| 'password'
			| 'refresh_token'
			| 'urn:workos:oauth:grant-type:magic-auth:code'
			| 'urn:workos:oauth:grant-type:email-verification:code'
			| 'urn:workos:oauth:grant-type:mfa-totp'
			| 'urn:workos:oauth:grant-type:email-completion'
			| 'urn:workos:oauth:grant-type:organization-selection'
			| 'urn:workos:oauth:grant-type:radar-email-challenge:code'
			| 'urn:workos:oauth:grant-type:radar-sms-challenge:code'
			| 'urn:ietf:params:oauth:grant-type:device_code';
		code?: string;
		/** The PKCE code verifier used to derive the code challenge passed to the authorization URL. */
		code_verifier?: string;
		/** An invitation token to accept during authentication. */
		invitation_token?: string;
		ip_address?: string;
		/** A unique identifier for the device. */
		device_id?: string;
		/** The user agent string from the user's browser. */
		user_agent?: string;
		/** An optional Radar signals ID to correlate client-side signals with this authentication attempt. */
		signals_id?: string;
		email?: string;
		/** The user's password. */
		password?: string;
		/** The ID of an existing Radar authentication attempt to associate with this authentication. */
		radar_auth_attempt_id?: string;
		/** The refresh token to exchange for new tokens. */
		refresh_token?: string;
		organization_id?: string;
		/** The pending authentication token from a previous authentication attempt. */
		pending_authentication_token?: string;
		/** The ID of the MFA authentication challenge. */
		authentication_challenge_id?: string;
		/** The token from the `email_completion_required` response. */
		email_completion_token?: string;
		/** The ID of the Radar email challenge being verified. */
		radar_challenge_id?: string;
		/** The ID of the Radar SMS verification being confirmed. Required for sign-up challenges; omitted for sign-in challenges, where the verification is resolved server-side. */
		verification_id?: string;
		/** The phone number the Radar SMS challenge was sent to. Required for sign-up challenges; omitted for sign-in challenges, where the phone number on file is resolved server-side. */
		phone_number?: string;
		/** The device verification code. */
		device_code?: string;
	};
	'authkit.oauth2.complete.create': {
		/** Identifier provided when AuthKit redirected to your login page. */
		external_auth_id: string;
		/** The user to create or update in AuthKit. */
		user: WorkOSUserObjectInput;
		/** Array of [User Consent Options](/reference/workos-connect/standalone/user-consent-options) to store with the session. */
		user_consent_options?: Array<WorkOSUserConsentOptionInput>;
		/** The ID of the organization to bind the authorization to. The user must be an active member of it, and the organization picker is not shown. */
		organization_id?: string;
	};
	'authkitOauthResources.create': {
		/** The resource URI. May be a wildcard pattern with a single `*`, either in the leftmost hostname label or as the final path segment, where enabled for the environment. */
		uri: string;
		/** Whether the resource being created becomes the environment default, clearing any previous default. Applies at creation only — this API has no update endpoint yet, so changing the default on an existing resource is done from the dashboard. A wildcard pattern cannot be the default. */
		default?: boolean;
	};
	'authkitOauthResources.delete': {
		/** The ID of the MCP resource indicator to delete. */
		id: string;
	};
	'authkitOauthResources.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignment': {
		/** The ID of the group. */
		group_id: string;
		/** The ID of the group role assignment to remove. */
		role_assignment_id: string;
	};
	'authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignments': {
		/** The ID of the group. */
		group_id: string;
		/** The slug of the role to remove assignments for. */
		role_slug: string;
		/** The ID of the resource. Mutually exclusive with `resource_external_id` and `resource_type_slug`. */
		resource_id?: string;
		/** The external ID of the resource. */
		resource_external_id?: string;
		/** The resource type slug. */
		resource_type_slug?: string;
	};
	'authorization.groups.roleAssignments.create': {
		/** The ID of the group. */
		group_id: string;
		/** The slug of the role to assign to the group. */
		role_slug: string;
		/** The ID of the resource. Omit along with the external-id fields to target the organization itself. */
		resource_id?: string;
		/** The external ID of the resource. */
		resource_external_id?: string;
		/** The resource type slug. */
		resource_type_slug?: string;
	};
	'authorization.groups.roleAssignments.get': {
		/** The ID of the group. */
		group_id: string;
		/** The ID of the group role assignment. */
		role_assignment_id: string;
	};
	'authorization.groups.roleAssignments.list': {
		/** The ID of the group. */
		group_id: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'authorization.groups.roleAssignments.replace': {
		/** The ID of the group. */
		group_id: string;
		/** The list of role assignments that should exist for the group. All existing assignments will be replaced. */
		role_assignments: Array<WorkOSReplaceGroupRoleAssignmentEntryDtoInput>;
	};
	'authorization.groups.roleAssignments.update': {
		/** The ID of the group. */
		group_id: string;
		/** Role assignments to add to the group. Assignments that already exist are skipped. */
		add?: Array<WorkOSReplaceGroupRoleAssignmentEntryDtoInput>;
		/** Role assignments to remove from the group. Entries that match no assignment are skipped. */
		remove?: Array<WorkOSReplaceGroupRoleAssignmentEntryDtoInput>;
	};
	'authorization.organizationMemberships.check.create': {
		/** The ID of the organization membership to check. */
		organization_membership_id: string;
		/** The slug of the permission to check. */
		permission_slug: string;
		/** The ID of the resource. Mutually exclusive with `resource_external_id` and `resource_type_slug`. */
		resource_id?: string;
		/** The external ID of the resource. Required with `resource_type_slug`. Mutually exclusive with `resource_id`. */
		resource_external_id?: string;
		/** The slug of the resource type. Required with `resource_external_id`. Mutually exclusive with `resource_id`. */
		resource_type_slug?: string;
	};
	'authorization.organizationMemberships.resources.list': {
		/** The ID of the organization membership. */
		organization_membership_id: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** The permission slug to filter by. Only child resources where the organization membership has this permission are returned. */
		permission_slug: string;
		/** The WorkOS ID of the parent resource. Provide this or both `parent_resource_external_id` and `parent_resource_type_slug`, but not both. Mutually exclusive with `parent_resource_type_slug` and `parent_resource_external_id`. */
		parent_resource_id?: string;
		/** The slug of the parent resource type. Must be provided together with `parent_resource_external_id`. Required with `parent_resource_external_id`. Mutually exclusive with `parent_resource_id`. */
		parent_resource_type_slug?: string;
		/** The application-specific external identifier of the parent resource. Must be provided together with `parent_resource_type_slug`. Required with `parent_resource_type_slug`. Mutually exclusive with `parent_resource_id`. */
		parent_resource_external_id?: string;
	};
	'authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissions': {
		/** The ID of the organization membership. */
		organization_membership_id: string;
		/** The ID of the authorization resource. */
		resource_id: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissionsByExternalId': {
		/** The ID of the organization membership. */
		organization_membership_id: string;
		/** The slug of the resource type. */
		resource_type_slug: string;
		/** An identifier you provide to reference the resource in your system. */
		external_id: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleByCriteria': {
		/** The ID of the organization membership. */
		organization_membership_id: string;
		/** The slug of the role to remove. */
		role_slug: string;
		/** The ID of the resource. Mutually exclusive with `resource_external_id` and `resource_type_slug`. */
		resource_id?: string;
		/** The external ID of the resource. Required with `resource_type_slug`. Mutually exclusive with `resource_id`. */
		resource_external_id?: string;
		/** The resource type slug. Required with `resource_external_id`. Mutually exclusive with `resource_id`. */
		resource_type_slug?: string;
	};
	'authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleById': {
		/** The ID of the organization membership. */
		organization_membership_id: string;
		/** The ID of the role assignment to remove. */
		role_assignment_id: string;
	};
	'authorization.organizationMemberships.roleAssignments.create': {
		/** The ID of the organization membership. */
		organization_membership_id: string;
		/** The slug of the role to assign. */
		role_slug: string;
		/** The ID of the resource. Mutually exclusive with `resource_external_id` and `resource_type_slug`. */
		resource_id?: string;
		/** The external ID of the resource. Required with `resource_type_slug`. Mutually exclusive with `resource_id`. */
		resource_external_id?: string;
		/** The resource type slug. Required with `resource_external_id`. Mutually exclusive with `resource_id`. */
		resource_type_slug?: string;
	};
	'authorization.organizationMemberships.roleAssignments.list': {
		/** The ID of the organization membership. */
		organization_membership_id: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** Filter assignments by the ID of the resource. */
		resource_id?: string;
		/** Filter assignments by the external ID of the resource. */
		resource_external_id?: string;
		/** Filter assignments by the slug of the resource type. */
		resource_type_slug?: string;
	};
	'authorization.organizationMemberships.roleAssignments.update': {
		/** The ID of the organization membership. */
		organization_membership_id: string;
		/** Role assignments to add to the organization membership. Assignments that already exist are skipped. */
		add?: Array<WorkOSPatchRoleAssignmentEntryDtoInput>;
		/** Role assignments to remove from the organization membership. Entries that match no assignment are skipped. Roles granted through a group cannot be removed. */
		remove?: Array<WorkOSPatchRoleAssignmentEntryDtoInput>;
	};
	'authorization.organizations.resources.delete': {
		/** The ID of the organization that owns the resource. */
		organization_id: string;
		/** The slug of the resource type. */
		resource_type_slug: string;
		/** An identifier you provide to reference the resource in your system. */
		external_id: string;
		/** If true, deletes all descendant resources and role assignments. If not set and the resource has children or assignments, the request will fail. */
		cascade_delete?: boolean;
	};
	'authorization.organizations.resources.get': {
		/** The ID of the organization that owns the resource. */
		organization_id: string;
		/** The slug of the resource type. */
		resource_type_slug: string;
		/** An identifier you provide to reference the resource in your system. */
		external_id: string;
	};
	'authorization.organizations.resources.organizationMemberships.list': {
		/** The ID of the organization that owns the resource. */
		organization_id: string;
		/** The slug of the resource type this resource belongs to. */
		resource_type_slug: string;
		/** An identifier you provide to reference the resource in your system. */
		external_id: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** The permission slug to filter by. Only users with this permission on the resource are returned. */
		permission_slug: string;
		/** Filter by assignment type. Use "direct" for direct assignments only, or "indirect" to include inherited assignments. */
		assignment?: 'direct' | 'indirect';
	};
	'authorization.organizations.resources.roleAssignments.list': {
		/** The ID of the organization that owns the resource. */
		organization_id: string;
		/** The slug of the resource type. */
		resource_type_slug: string;
		/** An identifier you provide to reference the resource in your system. */
		external_id: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** Filter assignments by the slug of the role. */
		role_slug?: string;
	};
	'authorization.organizations.resources.update': {
		/** The ID of the organization that owns the resource. */
		organization_id: string;
		/** The slug of the resource type. */
		resource_type_slug: string;
		/** An identifier you provide to reference the resource in your system. */
		external_id: string;
		/** A display name for the resource. */
		name?: string;
		/** An optional description of the resource. */
		description?: string | null;
		/** The ID of the parent resource. Mutually exclusive with `parent_resource_external_id` and `parent_resource_type_slug`. */
		parent_resource_id?: string;
		/** The external ID of the parent resource. Required with `parent_resource_type_slug`. Mutually exclusive with `parent_resource_id`. */
		parent_resource_external_id?: string;
		/** The resource type slug of the parent resource. Required with `parent_resource_external_id`. Mutually exclusive with `parent_resource_id`. */
		parent_resource_type_slug?: string;
	};
	'authorization.organizations.roles.create': {
		/** The ID of the organization. */
		organizationId: string;
		/** A unique identifier for the role within the organization. When provided, must begin with 'org-' and contain only lowercase letters, numbers, hyphens, and underscores. When omitted, a slug is auto-generated from the role name and a random suffix. */
		slug?: string;
		/** A descriptive name for the role. */
		name: string;
		/** An optional description of the role's purpose. */
		description?: string | null;
		/** The slug of the resource type the role is scoped to. */
		resource_type_slug?: string;
	};
	'authorization.organizations.roles.delete': {
		/** The ID of the organization. */
		organizationId: string;
		/** The slug of the role. */
		slug: string;
	};
	'authorization.organizations.roles.get': {
		/** The ID of the organization. */
		organizationId: string;
		/** The slug of the role. */
		slug: string;
	};
	'authorization.organizations.roles.list': {
		/** The ID of the organization. */
		organizationId: string;
	};
	'authorization.organizations.roles.permissions.create': {
		/** The ID of the organization. */
		organizationId: string;
		/** The slug of the role. */
		slug: string;
	};
	'authorization.organizations.roles.permissions.delete': {
		/** The ID of the organization. */
		organizationId: string;
		/** The slug of the role. */
		slug: string;
		/** The slug of the permission to remove. */
		permissionSlug: string;
	};
	'authorization.organizations.roles.permissions.replace': {
		/** The ID of the organization. */
		organizationId: string;
		/** The slug of the role. */
		slug: string;
		/** The permission slugs to assign to the role. */
		permissions: Array<string>;
	};
	'authorization.organizations.roles.update': {
		/** The ID of the organization. */
		organizationId: string;
		/** The slug of the role. */
		slug: string;
		/** A descriptive name for the role. */
		name?: string;
		/** An optional description of the role's purpose. */
		description?: string | null;
	};
	'authorization.permissions.create': {
		/** A unique key to reference the permission. Must be lowercase and contain only letters, numbers, hyphens, underscores, colons, periods, and asterisks. */
		slug: string;
		/** A descriptive name for the Permission. */
		name: string;
		/** An optional description of the Permission. */
		description?: string | null;
		/** The slug of the resource type this permission is scoped to. */
		resource_type_slug?: string;
	};
	'authorization.permissions.delete': {
		/** A unique key to reference the permission. Must be lowercase and contain only letters, numbers, hyphens, underscores, colons, periods, and asterisks. */
		slug: string;
	};
	'authorization.permissions.get': {
		/** A unique key to reference the permission. Must be lowercase and contain only letters, numbers, hyphens, underscores, colons, periods, and asterisks. */
		slug: string;
	};
	'authorization.permissions.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'authorization.permissions.update': {
		/** A unique key to reference the permission. Must be lowercase and contain only letters, numbers, hyphens, underscores, colons, periods, and asterisks. */
		slug: string;
		/** A descriptive name for the Permission. */
		name?: string;
		/** An optional description of the Permission. */
		description?: string | null;
	};
	'authorization.resources.create': {
		/** An external identifier for the resource. */
		external_id: string;
		/** A display name for the resource. */
		name: string;
		/** An optional description of the resource. */
		description?: string | null;
		/** The slug of the resource type. */
		resource_type_slug: string;
		/** The ID of the organization this resource belongs to. */
		organization_id: string;
		/** The ID of the parent resource. Mutually exclusive with `parent_resource_external_id` and `parent_resource_type_slug`. */
		parent_resource_id?: string | null;
		/** The external ID of the parent resource. Required with `parent_resource_type_slug`. Mutually exclusive with `parent_resource_id`. */
		parent_resource_external_id?: string;
		/** The resource type slug of the parent resource. Required with `parent_resource_external_id`. Mutually exclusive with `parent_resource_id`. */
		parent_resource_type_slug?: string;
	};
	'authorization.resources.delete': {
		/** The ID of the authorization resource. */
		resource_id: string;
		/** If true, deletes all descendant resources and role assignments. If not set and the resource has children or assignments, the request will fail. */
		cascade_delete?: boolean;
	};
	'authorization.resources.get': {
		/** The ID of the authorization resource. */
		resource_id: string;
	};
	'authorization.resources.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** Filter resources by organization ID. */
		organization_id?: string;
		/** Filter resources by resource type slug. */
		resource_type_slug?: string;
		/** Filter resources by external ID. */
		resource_external_id?: string;
		/** Filter resources by parent resource ID. Mutually exclusive with `parent_resource_type_slug` and `parent_external_id`. */
		parent_resource_id?: string;
		/** Filter resources by parent resource type slug. Required with `parent_external_id`. Mutually exclusive with `parent_resource_id`. */
		parent_resource_type_slug?: string;
		/** Filter resources by parent external ID. Required with `parent_resource_type_slug`. Mutually exclusive with `parent_resource_id`. */
		parent_external_id?: string;
	};
	'authorization.resources.organizationMemberships.list': {
		/** The ID of the authorization resource. */
		resource_id: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** The permission slug to filter by. Only users with this permission on the resource are returned. */
		permission_slug: string;
		/** Filter by assignment type. Use `direct` for direct assignments only, or `indirect` to include inherited assignments. */
		assignment?: 'direct' | 'indirect';
	};
	'authorization.resources.roleAssignments.list': {
		/** The ID of the authorization resource. */
		resource_id: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** Filter assignments by the slug of the role. */
		role_slug?: string;
	};
	'authorization.resources.update': {
		/** The ID of the authorization resource. */
		resource_id: string;
		/** A display name for the resource. */
		name?: string;
		/** An optional description of the resource. */
		description?: string | null;
		/** The ID of the parent resource. Mutually exclusive with `parent_resource_external_id` and `parent_resource_type_slug`. */
		parent_resource_id?: string;
		/** The external ID of the parent resource. Required with `parent_resource_type_slug`. Mutually exclusive with `parent_resource_id`. */
		parent_resource_external_id?: string;
		/** The resource type slug of the parent resource. Required with `parent_resource_external_id`. Mutually exclusive with `parent_resource_id`. */
		parent_resource_type_slug?: string;
	};
	'authorization.roles.create': {
		/** A unique slug for the role. */
		slug: string;
		/** A descriptive name for the role. */
		name: string;
		/** An optional description of the role. */
		description?: string | null;
		/** The slug of the resource type the role is scoped to. */
		resource_type_slug?: string;
	};
	'authorization.roles.get': {
		/** The slug of the environment role. */
		slug: string;
	};
	'authorization.roles.list': Record<string, never>;
	'authorization.roles.permissions.create': {
		/** The slug of the environment role. */
		slug: string;
	};
	'authorization.roles.permissions.replace': {
		/** The slug of the environment role. */
		slug: string;
		/** The permission slugs to assign to the role. */
		permissions: Array<string>;
	};
	'authorization.roles.update': {
		/** The slug of the environment role. */
		slug: string;
		/** A descriptive name for the role. */
		name?: string;
		/** An optional description of the role. */
		description?: string | null;
	};
	'client.token.create': {
		/** The ID of the organization to scope the Widgets API token to. */
		organization_id: string;
		/** The ID of the user to issue the Widgets API token for. */
		user_id: string;
	};
	'connect.applications.clientSecrets.create': {
		/** The application ID or client ID of the Connect Application. */
		id: string;
	};
	'connect.applications.clientSecrets.list': {
		/** The application ID or client ID of the Connect Application. */
		id: string;
	};
	'connect.applications.create': {
		/** The name of the application. */
		name: string;
		/** The type of application to create. */
		application_type: 'oauth' | 'm2m';
		/** A description for the application. */
		description?: string | null;
		/** The OAuth scopes granted to the application. */
		scopes?: Array<string> | null;
		/** Redirect URIs for the application. */
		redirect_uris?: Array<WorkOSRedirectUriDtoInput> | null;
		/** Origins allowed to call the OAuth token endpoint for this application from a browser. */
		cors_origins?: Array<string> | null;
		/** Whether the application uses PKCE (Proof Key for Code Exchange). */
		uses_pkce?: boolean | null;
		/** Whether this is a first-party application. Third-party applications require an organization_id. */
		is_first_party?: boolean;
		organization_id?: string | null | string;
	};
	'connect.applications.delete': {
		/** The application ID or client ID of the Connect Application. */
		id: string;
	};
	'connect.applications.get': {
		/** The application ID or client ID of the Connect Application. */
		id: string;
	};
	'connect.applications.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** Filter Connect Applications by registration type. Specify multiple as a comma-separated list (e.g. `registration_types=dynamic,authenticated`). Defaults to `authenticated` only when not specified. */
		registration_types?: Array<'dynamic' | 'authenticated'>;
		/** Filter Connect Applications by organization ID. */
		organization_id?: string;
	};
	'connect.applications.replace': {
		/** The application ID or client ID of the Connect Application. */
		id: string;
		/** The name of the application. */
		name?: string;
		/** A description for the application. */
		description?: string | null;
		/** The OAuth scopes granted to the application. */
		scopes?: Array<string> | null;
		/** Updated redirect URIs for the application. OAuth applications only. */
		redirect_uris?: Array<WorkOSRedirectUriDtoInput> | null;
		/** Updated origins allowed to call the OAuth token endpoint for this application from a browser. Replaces the existing list. OAuth applications only. */
		cors_origins?: Array<string> | null;
	};
	'connect.clientSecrets.delete': {
		/** The unique ID of the client secret. */
		id: string;
	};
	'connections.create': {
		/** Unique identifier for the Organization in which the Connection resides. */
		organization_id: string;
		/** A human-readable name for the Connection. This will most commonly be the organization's name. */
		name?: string;
		/** The customer-owned identifier for the Connection. */
		external_id?: string;
		/** The type of the Connection. Only SAML and OIDC connection types may be created. When omitted, the type is inferred from the provided options. */
		connection_type?: string;
		/** How IdP attributes or claims map onto WorkOS profile fields. Provided fields override the defaults for the connection type. */
		attribute_maps?: WorkOSCreateConnectionAttributeMapsDtoInput;
		/** Protocol configuration for SAML connections. Mutually exclusive with `oidc_options`. */
		saml_options?: WorkOSCreateConnectionSamlOptionsDtoInput;
		/** Protocol configuration for OIDC connections. Mutually exclusive with `saml_options`. */
		oidc_options?: WorkOSCreateConnectionOidcOptionsDtoInput;
	};
	'connections.delete': {
		/** Unique identifier for the Connection. */
		id: string;
	};
	'connections.get': {
		/** Unique identifier for the Connection. */
		id: string;
	};
	'connections.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** Filter Connections by their type. */
		connection_type?:
			| 'ADFSSAML'
			| 'AdpOidc'
			| 'AppleOAuth'
			| 'Auth0SAML'
			| 'AzureSAML'
			| 'BitbucketOAuth'
			| 'CasSAML'
			| 'CloudflareSAML'
			| 'ClassLinkSAML'
			| 'CleverOIDC'
			| 'CyberArkSAML'
			| 'DuoSAML'
			| 'EntraIdOIDC'
			| 'GenericOIDC'
			| 'GenericSAML'
			| 'GithubOAuth'
			| 'GitLabOAuth'
			| 'GoogleOAuth'
			| 'GoogleOIDC'
			| 'GoogleSAML'
			| 'IntuitOAuth'
			| 'JumpCloudSAML'
			| 'KeycloakSAML'
			| 'LastPassSAML'
			| 'LinkedInOAuth'
			| 'LoginGovOidc'
			| 'MagicLink'
			| 'MicrosoftOAuth'
			| 'MiniOrangeSAML'
			| 'NetIqSAML'
			| 'OktaOIDC'
			| 'OktaSAML'
			| 'OneLoginSAML'
			| 'OracleSAML'
			| 'PingFederateSAML'
			| 'PingOneSAML'
			| 'RipplingSAML'
			| 'SalesforceSAML'
			| 'ShibbolethGenericSAML'
			| 'ShibbolethSAML'
			| 'SimpleSamlPhpSAML'
			| 'SalesforceOAuth'
			| 'SlackOAuth'
			| 'VercelMarketplaceOAuth'
			| 'VercelOAuth'
			| 'VMwareSAML'
			| 'XeroOAuth';
		/** Filter Connections by their associated domain. */
		domain?: string;
		/** Filter Connections by their associated organization. */
		organization_id?: string;
		/** Searchable text to match against Connection names. */
		search?: string;
		/** Filter Connections by their state. */
		state?: 'active' | 'inactive' | 'validating';
	};
	'connections.samlIdpSigningCerts.create': {
		/** Unique identifier for the Connection. */
		connectionId: string;
		/** The PEM-encoded X.509 certificate. */
		value: string;
	};
	'connections.samlIdpSigningCerts.delete': {
		/** Unique identifier for the Connection. */
		connectionId: string;
		/** Unique identifier for the Identity Provider signing certificate. */
		certificateId: string;
	};
	'connections.samlIdpSigningCerts.list': {
		/** Unique identifier for the Connection. */
		connectionId: string;
	};
	'connections.samlSpEncryptionCerts.create': {
		/** Unique identifier for the Connection. */
		connectionId: string;
	};
	'connections.samlSpEncryptionCerts.delete': {
		/** Unique identifier for the Connection. */
		connectionId: string;
		/** Unique identifier for the Service Provider encryption key pair. WorkOS holds the corresponding private key, which is never exposed. */
		certificateId: string;
	};
	'connections.samlSpEncryptionCerts.list': {
		/** Unique identifier for the Connection. */
		connectionId: string;
	};
	'connections.samlSpSigningCert.create': {
		/** Unique identifier for the Connection. */
		connectionId: string;
	};
	'connections.samlSpSigningCert.delete': {
		/** Unique identifier for the Connection. */
		connectionId: string;
		/** Unique identifier for the Service Provider signing key pair. WorkOS holds the corresponding private key, which is never exposed. */
		certificateId: string;
	};
	'connections.samlSpSigningCert.get': {
		/** Unique identifier for the Connection. */
		connectionId: string;
	};
	'connections.update': {
		/** Unique identifier for the Connection. */
		id: string;
		/** A human-readable name for the Connection. */
		name?: string;
		/** The customer-owned identifier for the Connection. Set to `null` to stop tracking one. */
		external_id?: string | null;
		/** The type of the Connection. Immutable after creation — it may be sent, but only with the Connection current type. */
		connection_type?: string;
		/** How IdP attributes or claims map onto WorkOS profile fields. Only the provided fields are updated. */
		attribute_maps?: WorkOSPatchConnectionAttributeMapsDtoInput;
		/** Protocol configuration for SAML connections. Only the provided fields are updated. Mutually exclusive with `oidc_options`. */
		saml_options?: WorkOSPatchConnectionSamlOptionsDtoInput;
		/** Protocol configuration for OIDC connections. Only the provided fields are updated. Mutually exclusive with `saml_options`. */
		oidc_options?: WorkOSPatchConnectionOidcOptionsDtoInput;
	};
	'corsOrigins.create': {
		/** The origin URL to allow for CORS requests. */
		origin: string;
	};
	'corsOrigins.delete': {
		/** The ID of the CORS origin to delete. */
		id: string;
	};
	'corsOrigins.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'dataIntegrations.apiKey.create': {
		/** The identifier of the integration. */
		slug: string;
		/** Makes retries of this explicit add return the connection the first attempt created instead of creating another. Reuse the same key for every retry of one request. A matching retry within 24 hours returns the existing connection; reusing the key for a different owner, integration, or… */
		idempotencyKey?: string;
		/** A mutable, non-unique label. Omit to preserve an existing label; null clears it. Labels are never account identifiers. */
		account_display_name?: string | null;
		/** A developer-attested provider account identifier, never inferred from a label or credential. Omit to preserve an existing identifier; null clears it. */
		account_identifier?: string | null;
		/** A [User](/reference/authkit/user) identifier. */
		user_id: string;
		/** An [Organization](/reference/organization) identifier. Optional parameter to scope the connection to a specific organization. Required when `connection_owner` is `organization`. */
		organization_id?: string;
		/** Whose connection to create or rotate. `user` (the default) addresses the connection owned by `user_id`. `organization` addresses the connection shared by every member of `organization_id`; `user_id` then identifies the member performing the request and must be an active member of the organization. */
		connection_owner?: 'user' | 'organization';
		/** The API key secret to store for this integration. */
		secret: string;
		/** Must be `add`: this endpoint only creates another connection. The first connection for an owner shape fills the compatibility slot; later connections are standard. */
		connection_intent: 'add';
	};
	'dataIntegrations.apiKey.replace': {
		/** The identifier of the integration. */
		slug: string;
		/** A mutable, non-unique label. Omit to preserve an existing label; null clears it. Labels are never account identifiers. */
		account_display_name?: string | null;
		/** A developer-attested provider account identifier, never inferred from a label or credential. Omit to preserve an existing identifier; null clears it. */
		account_identifier?: string | null;
		/** A [User](/reference/authkit/user) identifier. */
		user_id: string;
		/** An [Organization](/reference/organization) identifier. Optional parameter to scope the connection to a specific organization. Required when `connection_owner` is `organization`. */
		organization_id?: string;
		/** Whose connection to create or rotate. `user` (the default) addresses the connection owned by `user_id`. `organization` addresses the connection shared by every member of `organization_id`; `user_id` then identifies the member performing the request and must be an active member of the organization. */
		connection_owner?: 'user' | 'organization';
		/** The API key secret to store for this integration. */
		secret: string;
		/** Send `reauthorize` with `connected_account_id` to reauthorize one exact connection. Omit it to use the compatibility connection; creating another connection lives on the POST route. */
		connection_intent?: 'reauthorize';
		/** The exact connected account to reauthorize. Required with `connection_intent: reauthorize`; it may also be sent on its own to reauthorize that connection. */
		connected_account_id?: string;
	};
	'dataIntegrations.authorize.create': {
		/** The slug identifier of the provider (e.g., `github`, `slack`, `notion`). */
		slug: string;
		/** A mutable, non-unique label. Omit to preserve an existing label; null clears it. Labels are never account identifiers. */
		account_display_name?: string | null;
		/** The ID of the user to authorize. When `connection_owner` is `organization`, this is the user authorizing on behalf of the organization; they must be an active member of the organization and do not become the owner of the resulting connected account. */
		user_id: string;
		/** An organization ID to scope the authorization to a specific organization. Required when `connection_owner` is `organization`. */
		organization_id?: string;
		/** Who will own the connected account. `user` (the default) connects the user's own account. `organization` connects the organization's shared account and requires `organization_id`. */
		connection_owner?: 'user' | 'organization';
		/** The URL to redirect the user to after authorization. Required with `code_challenge`, and must then exactly match a redirect URI registered on one of the environment's applications. Loopback URLs match on any port; wildcard redirect URIs are not honored, and a `return_to` with a query string or… */
		return_to?: string;
		/** A PKCE-style code challenge: the base64url-encoded SHA-256 of a `code_verifier` your app keeps. When set, the connection isn't saved when the user finishes authorizing. Instead, the user is redirected to `return_to` with a `connect_code` and `state`, and your app must call [Finish… */
		code_challenge?: string;
		/** The method used to derive `code_challenge`. Only `S256` is supported, and it is the default. Requires `code_challenge`. */
		code_challenge_method?: 'S256';
		/** Connect-time config values for the provider-declared `installation`-scope fields (e.g. a Zendesk `subdomain`), keyed by the config field. Only fields the provider declares may be supplied, and required fields must be provided unless already pinned on the integration. */
		config?: { [key: string]: string };
		/** Which connection the request targets. Omit it to use the compatibility connection. Send `add` to create another connection: the first connection for an owner shape fills the compatibility slot, and later connections are standard. Send `reauthorize` with `connected_account_id` to reauthorize one… */
		connection_intent?: 'add' | 'reauthorize';
		/** The exact connected account to reauthorize. Required with `connection_intent: reauthorize` and not accepted otherwise. */
		connected_account_id?: string;
	};
	'dataIntegrations.clientCredentials.create': {
		/** The identifier of the integration. */
		slug: string;
		/** Makes retries of this explicit add return the connection the first attempt created instead of creating another. Reuse the same key for every retry of one request. A matching retry within 24 hours returns the existing connection; reusing the key for a different owner, integration, or… */
		idempotencyKey?: string;
		/** A mutable, non-unique label. Omit to preserve an existing label; null clears it. Labels are never account identifiers. */
		account_display_name?: string | null;
		/** A developer-attested provider account identifier, never inferred from a label or credential. Omit to preserve an existing identifier; null clears it. */
		account_identifier?: string | null;
		/** A [User](/reference/authkit/user) identifier. */
		user_id: string;
		/** An [Organization](/reference/organization) identifier. Optional parameter to scope the connection to a specific organization. Required when `connection_owner` is `organization`. */
		organization_id?: string;
		/** Whose connection to create or rotate. `user` (the default) addresses the connection owned by `user_id`. `organization` addresses the connection shared by every member of `organization_id`; `user_id` then identifies the member performing the request and must be an active member of the organization. */
		connection_owner?: 'user' | 'organization';
		/** The OAuth client ID to store for this integration. */
		client_id: string;
		/** The OAuth client secret to store for this integration. */
		client_secret: string;
		/** Provider-specific configuration values collected for this installation, keyed by the provider's config field descriptors. */
		config?: { [key: string]: string };
		/** Must be `add`: this endpoint only creates another connection. The first connection for an owner shape fills the compatibility slot; later connections are standard. */
		connection_intent: 'add';
	};
	'dataIntegrations.clientCredentials.replace': {
		/** The identifier of the integration. */
		slug: string;
		/** A mutable, non-unique label. Omit to preserve an existing label; null clears it. Labels are never account identifiers. */
		account_display_name?: string | null;
		/** A developer-attested provider account identifier, never inferred from a label or credential. Omit to preserve an existing identifier; null clears it. */
		account_identifier?: string | null;
		/** A [User](/reference/authkit/user) identifier. */
		user_id: string;
		/** An [Organization](/reference/organization) identifier. Optional parameter to scope the connection to a specific organization. Required when `connection_owner` is `organization`. */
		organization_id?: string;
		/** Whose connection to create or rotate. `user` (the default) addresses the connection owned by `user_id`. `organization` addresses the connection shared by every member of `organization_id`; `user_id` then identifies the member performing the request and must be an active member of the organization. */
		connection_owner?: 'user' | 'organization';
		/** The OAuth client ID to store for this integration. */
		client_id: string;
		/** The OAuth client secret to store for this integration. */
		client_secret: string;
		/** Provider-specific configuration values collected for this installation, keyed by the provider's config field descriptors. */
		config?: { [key: string]: string };
		/** Send `reauthorize` with `connected_account_id` to reauthorize one exact connection. Omit it to use the compatibility connection; creating another connection lives on the POST route. */
		connection_intent?: 'reauthorize';
		/** The exact connected account to reauthorize. Required with `connection_intent: reauthorize`; it may also be sent on its own to reauthorize that connection. */
		connected_account_id?: string;
	};
	'dataIntegrations.create': {
		/** The provider to create a Data Integration for. For a built-in provider use its slug (e.g. `github`, `slack`). For a custom provider, this is the new provider slug and `custom_provider` must be supplied. A custom provider slug cannot shadow an existing global provider slug. */
		provider: string;
		/** Who owns the Data Integration. `user` (the default) creates the integration users connect their own accounts to; `organization` creates the root organizations connect to. Ownership is fixed at creation, and one integration of each ownership may exist per provider. Independent of `credentials.type`. */
		ownership?: 'user' | 'organization';
		/** An optional description of the Data Integration. */
		description?: string | null;
		/** Whether the Data Integration is enabled. Defaults to `false`. */
		enabled?: boolean;
		/** The OAuth scopes to request for the Data Integration. Defaults to the provider's configured scopes when omitted. */
		scopes?: Array<string> | null;
		/** How accounts authenticate with the provider. Defaults to `["oauth"]`. Use `["api_key"]` to declare an API key integration; `credentials` is then not required and keys are supplied per-tenant (optionally via `api_key` on this request). Use `["client_credentials"]` to declare a client-credentials… */
		auth_methods?: Array<'oauth' | 'api_key' | 'client_credentials'>;
		/** Provider-specific config values (e.g. a Snowflake `account`), keyed by the config field. Only fields the built-in provider declares are accepted. */
		config?: { [key: string]: string };
		/** The OAuth credentials to configure for the Data Integration. Required for OAuth integrations; omit when `auth_methods` is `["api_key"]`. */
		credentials?: WorkOSDataIntegrationCredentialsDtoInput;
		/** An optional API key to install for the first tenant on an `api_key` integration. Omit to declare a keyless integration; tenants can be added later via the per-installation API key path. */
		api_key?: WorkOSApiKeyInstallationDtoInput;
		/** The OAuth definition for a custom provider. Supply this to define a custom provider; omit it to create an integration for a built-in provider. */
		custom_provider?: WorkOSCustomProviderDefinitionDtoInput;
	};
	'dataIntegrations.credentials.create': {
		/** The identifier of the integration. */
		slug: string;
		/** A [User](/reference/authkit/user) identifier. When `connection_owner` is `organization`, this is the user the credentials are vended on behalf of; they must be an active member of the organization. */
		user_id: string;
		/** An [Organization](/reference/organization) identifier. Optional parameter to scope the connection to a specific organization. Required when `connection_owner` is `organization`. */
		organization_id?: string;
		/** A [connected account](/reference/pipes/connected-account) identifier. Use this to select a specific connection when the user has several for this provider. */
		connected_account_id?: string;
		/** Which connection to vend from. `user` (the default) vends the user's own connection and requires `user_id`. `organization` vends the organization's shared connection and requires `organization_id`. */
		connection_owner?: 'user' | 'organization';
		/** Set to `true` to use the plural connection contract. If no `connected_account_id` is supplied and several connections match, the request returns `account_selection_required`. When omitted or `false`, only the compatibility connection is considered. */
		supports_multiple_connections?: boolean;
	};
	'dataIntegrations.delete': {
		/** The slug identifier of the data integration. */
		slug: string;
	};
	'dataIntegrations.finish.create': {
		/** The `connect_code` WorkOS added to `return_to` when the user finished authorizing. It can be used once and expires 90 seconds after the redirect. */
		connect_code: string;
		/** The code verifier `code_challenge` was derived from: 43 to 128 characters from `A-Z`, `a-z`, `0-9`, `-`, `.`, `_` and `~`. A wrong verifier uses up the `connect_code`, and the user has to connect again. */
		code_verifier: string;
		/** The `state` WorkOS added to `return_to` alongside `connect_code`. Optional; it is only used to correlate the request in logs. */
		state?: string;
	};
	'dataIntegrations.get': {
		/** The slug identifier of the data integration. */
		slug: string;
	};
	'dataIntegrations.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** Only return Data Integrations with this ownership: `user` for the integrations users connect their own accounts to, or `organization` for the roots organizations connect to. Omit to return both. */
		ownership?: 'user' | 'organization';
	};
	'dataIntegrations.organization.delete': {
		/** The slug identifier of the data integration. */
		slug: string;
	};
	'dataIntegrations.organization.get': {
		/** The slug identifier of the data integration. */
		slug: string;
	};
	'dataIntegrations.organization.replace': {
		/** The slug identifier of the data integration. */
		slug: string;
		/** An optional description of the Data Integration. */
		description?: string | null;
		/** Whether the Data Integration is enabled. */
		enabled?: boolean;
		/** The OAuth scopes to request for the Data Integration. Pass `null` to reset to the provider's configured scopes. */
		scopes?: Array<string> | null;
		/** New OAuth credentials for the Data Integration. When provided, rotates the stored client secret. Mutually exclusive with `api_key`. */
		credentials?: WorkOSDataIntegrationCredentialsDtoInput;
		/** An API key to install or rotate for a tenant on an `api_key` integration. Upserts the tenant installation identified by `user_id` (and optional `organization_id`). */
		api_key?: WorkOSApiKeyInstallationDtoInput;
		/** Updates to a custom provider's OAuth definition. Only valid for custom-provider integrations. */
		custom_provider?: WorkOSUpdateCustomProviderDefinitionDtoInput;
	};
	'dataIntegrations.replace': {
		/** The slug identifier of the data integration. */
		slug: string;
		/** An optional description of the Data Integration. */
		description?: string | null;
		/** Whether the Data Integration is enabled. */
		enabled?: boolean;
		/** The OAuth scopes to request for the Data Integration. Pass `null` to reset to the provider's configured scopes. */
		scopes?: Array<string> | null;
		/** New OAuth credentials for the Data Integration. When provided, rotates the stored client secret. Mutually exclusive with `api_key`. */
		credentials?: WorkOSDataIntegrationCredentialsDtoInput;
		/** An API key to install or rotate for a tenant on an `api_key` integration. Upserts the tenant installation identified by `user_id` (and optional `organization_id`). */
		api_key?: WorkOSApiKeyInstallationDtoInput;
		/** Updates to a custom provider's OAuth definition. Only valid for custom-provider integrations. */
		custom_provider?: WorkOSUpdateCustomProviderDefinitionDtoInput;
	};
	'dataIntegrations.token.create': {
		/** The identifier of the integration. */
		slug: string;
		/** A [User](/reference/authkit/user) identifier. When `connection_owner` is `organization`, this is the user the credentials are vended on behalf of; they must be an active member of the organization. */
		user_id: string;
		/** An [Organization](/reference/organization) identifier. Optional parameter to scope the connection to a specific organization. Required when `connection_owner` is `organization`. */
		organization_id?: string;
		/** A [connected account](/reference/pipes/connected-account) identifier. Use this to select a specific connection when the user has several for this provider. */
		connected_account_id?: string;
		/** Which connection to vend from. `user` (the default) vends the user's own connection and requires `user_id`. `organization` vends the organization's shared connection and requires `organization_id`. */
		connection_owner?: 'user' | 'organization';
		/** Set to `true` to use the plural connection contract. If no `connected_account_id` is supplied and several connections match, the request returns `account_selection_required`. When omitted or `false`, only the compatibility connection is considered. */
		supports_multiple_connections?: boolean;
	};
	'directories.delete': {
		/** Unique identifier for the Directory. */
		id: string;
	};
	'directories.get': {
		/** Unique identifier for the Directory. */
		id: string;
	};
	'directories.groups.get': {
		/** Unique identifier of the Directory. */
		directoryId: string;
		/** Unique identifier for the Directory Group. */
		groupId: string;
	};
	'directories.groups.list': {
		/** Unique identifier of the Directory. */
		directoryId: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** Filter Directory Groups to those this Directory User belongs to. */
		user?: string;
	};
	'directories.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** Filter Directories by their associated organization. */
		organization_id?: string;
		/** Searchable text to match against Directory names. */
		search?: string;
		/** Filter Directories by their associated domain. */
		domain?: string;
	};
	'directories.sync.create': {
		/** Unique identifier for the Directory. */
		id: string;
	};
	'directories.users.get': {
		/** Unique identifier of the Directory. */
		directoryId: string;
		/** Unique identifier for the Directory User. */
		userId: string;
	};
	'directories.users.list': {
		/** Unique identifier of the Directory. */
		directoryId: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** Filter Directory Users to the members of this Directory Group. */
		group?: string;
		/** Filter Directory Users by the identity provider's unique identifier (`idp_id`). */
		idp_id?: string;
		/** Filter Directory Users by their primary email address. */
		email?: string;
	};
	'emailVerification.get': {
		/** The ID of the email verification code. */
		id: string;
	};
	'events.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Filter events by one or more event types (e.g. `dsync.user.created`). */
		events: Array<string>;
		/** ISO 8601 UTC timestamp with a `Z` suffix to filter events created after this date. Timezone offsets such as `+00:00` are not accepted. */
		range_start?: string;
		/** ISO 8601 UTC timestamp with a `Z` suffix to filter events created before this date. Timezone offsets such as `+00:00` are not accepted. */
		range_end?: string;
		/** Filter events by the [Organization](/reference/organization) that the event is associated with. */
		organization_id?: string;
	};
	'featureFlags.disable.replace': {
		/** A unique key to reference the Feature Flag. */
		slug: string;
	};
	'featureFlags.enable.replace': {
		/** A unique key to reference the Feature Flag. */
		slug: string;
	};
	'featureFlags.get': {
		/** A unique key to reference the Feature Flag. */
		slug: string;
	};
	'featureFlags.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'featureFlags.targets.create': {
		/** The resource ID in format "user_<id>" or "org_<id>". */
		resourceId: string;
		/** The unique slug identifier of the feature flag. */
		slug: string;
	};
	'featureFlags.targets.delete': {
		/** The resource ID in format "user_<id>" or "org_<id>". */
		resourceId: string;
		/** The unique slug identifier of the feature flag. */
		slug: string;
	};
	'invitations.accept.create': {
		/** The unique ID of the invitation. */
		id: string;
	};
	'invitations.byToken.get': {
		/** The token used to accept the invitation. */
		token: string;
	};
	'invitations.create': {
		/** The email address of the recipient. */
		email: string;
		/** The ID of the [organization](/reference/organization) that the recipient will join. */
		organization_id?: string;
		/** The [role](/authkit/roles) that the recipient will receive when they join the organization in the invitation. */
		role_slug?: string;
		/** How many days the invitations will be valid for. Must be between 1 and 30 days. Defaults to 7 days if not specified. */
		expires_in_days?: number;
		/** The ID of the [user](/reference/authkit/user) who invites the recipient. The invitation email will mention the name of this user. */
		inviter_user_id?: string;
		/** The locale to use when rendering the invitation email. Defaults to the environment's default locale. See [supported locales](/authkit/hosted-ui#localization). */
		locale?:
			| 'af'
			| 'am'
			| 'ar'
			| 'bg'
			| 'bn'
			| 'bs'
			| 'ca'
			| 'cs'
			| 'da'
			| 'de'
			| 'de-DE'
			| 'el'
			| 'en'
			| 'en-AU'
			| 'en-CA'
			| 'en-GB'
			| 'en-US'
			| 'es'
			| 'es-419'
			| 'es-ES'
			| 'es-US'
			| 'et'
			| 'fa'
			| 'fi'
			| 'fil'
			| 'fr'
			| 'fr-BE'
			| 'fr-CA'
			| 'fr-FR'
			| 'fy'
			| 'gl'
			| 'gu'
			| 'ha'
			| 'he'
			| 'hi'
			| 'hr'
			| 'hu'
			| 'hy'
			| 'id'
			| 'is'
			| 'it'
			| 'it-IT'
			| 'ja'
			| 'jv'
			| 'ka'
			| 'kk'
			| 'km'
			| 'kn'
			| 'ko'
			| 'lt'
			| 'lv'
			| 'mk'
			| 'ml'
			| 'mn'
			| 'mr'
			| 'ms'
			| 'my'
			| 'nb'
			| 'ne'
			| 'nl'
			| 'nl-BE'
			| 'nl-NL'
			| 'nn'
			| 'no'
			| 'pa'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sk'
			| 'sl'
			| 'sq'
			| 'sr'
			| 'sv'
			| 'sw'
			| 'ta'
			| 'te'
			| 'th'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'uz'
			| 'vi'
			| 'zh'
			| 'zh-CN'
			| 'zh-HK'
			| 'zh-TW'
			| 'zu';
	};
	'invitations.get': {
		/** The unique ID of the invitation. */
		id: string;
	};
	'invitations.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `desc`. */
		order?: WorkOSPaginationOrderInput;
		/** The ID of the [organization](/reference/organization) that the recipient will join. */
		organization_id?: string;
		/** The email address of the recipient. */
		email?: string;
	};
	'invitations.resend.create': {
		/** The unique ID of the invitation. */
		id: string;
		/** The locale to use when rendering the invitation email. Defaults to the environment's default locale. See [supported locales](/authkit/hosted-ui#localization). */
		locale?:
			| 'af'
			| 'am'
			| 'ar'
			| 'bg'
			| 'bn'
			| 'bs'
			| 'ca'
			| 'cs'
			| 'da'
			| 'de'
			| 'de-DE'
			| 'el'
			| 'en'
			| 'en-AU'
			| 'en-CA'
			| 'en-GB'
			| 'en-US'
			| 'es'
			| 'es-419'
			| 'es-ES'
			| 'es-US'
			| 'et'
			| 'fa'
			| 'fi'
			| 'fil'
			| 'fr'
			| 'fr-BE'
			| 'fr-CA'
			| 'fr-FR'
			| 'fy'
			| 'gl'
			| 'gu'
			| 'ha'
			| 'he'
			| 'hi'
			| 'hr'
			| 'hu'
			| 'hy'
			| 'id'
			| 'is'
			| 'it'
			| 'it-IT'
			| 'ja'
			| 'jv'
			| 'ka'
			| 'kk'
			| 'km'
			| 'kn'
			| 'ko'
			| 'lt'
			| 'lv'
			| 'mk'
			| 'ml'
			| 'mn'
			| 'mr'
			| 'ms'
			| 'my'
			| 'nb'
			| 'ne'
			| 'nl'
			| 'nl-BE'
			| 'nl-NL'
			| 'nn'
			| 'no'
			| 'pa'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sk'
			| 'sl'
			| 'sq'
			| 'sr'
			| 'sv'
			| 'sw'
			| 'ta'
			| 'te'
			| 'th'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'uz'
			| 'vi'
			| 'zh'
			| 'zh-CN'
			| 'zh-HK'
			| 'zh-TW'
			| 'zu';
	};
	'invitations.revoke': {
		/** The unique ID of the invitation. */
		id: string;
	};
	'jwtTemplate.list': Record<string, never>;
	'jwtTemplate.replace': {
		/** The JWT template content as a Liquid template string. */
		content: string;
	};
	'logoutUris.create': {
		/** The logout URI to create. */
		uri: string;
	};
	'logoutUris.delete': {
		/** The ID of the logout URI to delete. */
		id: string;
	};
	'logoutUris.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'magicAuth.create': {
		/** The email address to send the magic code to. */
		email: string;
		/** The invitation token to associate with this magic code. */
		invitation_token?: string;
		/** The IP address of the user's request. Required when Radar is in Decision mode. */
		ip_address?: string;
		/** The user agent string from the user's request. */
		user_agent?: string;
		/** The ID of an existing Radar authentication attempt to associate with this request. */
		radar_auth_attempt_id?: string;
		/** An optional Radar signals ID to correlate client-side signals with this request. */
		signals_id?: string;
		/** The locale to use when rendering the Magic Auth email. Defaults to the environment's default locale. See [supported locales](/authkit/hosted-ui#localization). */
		locale?:
			| 'af'
			| 'am'
			| 'ar'
			| 'bg'
			| 'bn'
			| 'bs'
			| 'ca'
			| 'cs'
			| 'da'
			| 'de'
			| 'de-DE'
			| 'el'
			| 'en'
			| 'en-AU'
			| 'en-CA'
			| 'en-GB'
			| 'en-US'
			| 'es'
			| 'es-419'
			| 'es-ES'
			| 'es-US'
			| 'et'
			| 'fa'
			| 'fi'
			| 'fil'
			| 'fr'
			| 'fr-BE'
			| 'fr-CA'
			| 'fr-FR'
			| 'fy'
			| 'gl'
			| 'gu'
			| 'ha'
			| 'he'
			| 'hi'
			| 'hr'
			| 'hu'
			| 'hy'
			| 'id'
			| 'is'
			| 'it'
			| 'it-IT'
			| 'ja'
			| 'jv'
			| 'ka'
			| 'kk'
			| 'km'
			| 'kn'
			| 'ko'
			| 'lt'
			| 'lv'
			| 'mk'
			| 'ml'
			| 'mn'
			| 'mr'
			| 'ms'
			| 'my'
			| 'nb'
			| 'ne'
			| 'nl'
			| 'nl-BE'
			| 'nl-NL'
			| 'nn'
			| 'no'
			| 'pa'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sk'
			| 'sl'
			| 'sq'
			| 'sr'
			| 'sv'
			| 'sw'
			| 'ta'
			| 'te'
			| 'th'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'uz'
			| 'vi'
			| 'zh'
			| 'zh-CN'
			| 'zh-HK'
			| 'zh-TW'
			| 'zu';
	};
	'magicAuth.get': {
		/** The unique ID of the Magic Auth code. */
		id: string;
	};
	'organizationDomains.create': {
		/** The domain to add to the organization. */
		domain: string;
		/** The ID of the organization to add the domain to. */
		organization_id: string;
	};
	'organizationDomains.delete': {
		/** Unique identifier of the organization domain. */
		id: string;
	};
	'organizationDomains.get': {
		/** Unique identifier of the organization domain. */
		id: string;
	};
	'organizationDomains.verify': {
		/** Unique identifier of the organization domain. */
		id: string;
	};
	'organizationMemberships.create': {
		/** The ID of the [user](/reference/authkit/user). */
		user_id: string;
		/** The ID of the [organization](/reference/organization) which the user belongs to. */
		organization_id: string;
		/** A single role identifier. Defaults to `member` or the explicit default role. Mutually exclusive with `role_slugs`. */
		role_slug?: string;
		/** An array of role identifiers. Limited to one role when Multiple Roles is disabled. Mutually exclusive with `role_slug`. */
		role_slugs?: Array<string>;
	};
	'organizationMemberships.deactivate.replace': {
		/** The unique ID of the organization membership. */
		id: string;
	};
	'organizationMemberships.delete': {
		/** The unique ID of the organization membership. */
		id: string;
	};
	'organizationMemberships.get': {
		/** The unique ID of the organization membership. */
		id: string;
	};
	'organizationMemberships.groups.list': {
		/** Unique identifier of the Organization Membership. */
		omId: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'organizationMemberships.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `desc`. */
		order?: WorkOSPaginationOrderInput;
		/** The ID of the [organization](/reference/organization) which the user belongs to. */
		organization_id?: string;
		/** Filter by the status of the organization membership. Array including any of `active`, `inactive`, or `pending`. */
		statuses?: Array<'active' | 'inactive' | 'pending'>;
		/** The ID of the [user](/reference/authkit/user). */
		user_id?: string;
	};
	'organizationMemberships.reactivate.replace': {
		/** The unique ID of the organization membership. */
		id: string;
	};
	'organizationMemberships.replace': {
		/** The unique ID of the organization membership. */
		id: string;
		/** A single role identifier. Defaults to `member` or the explicit default role. Mutually exclusive with `role_slugs`. */
		role_slug?: string;
		/** An array of role identifiers. Limited to one role when Multiple Roles is disabled. Mutually exclusive with `role_slug`. */
		role_slugs?: Array<string>;
	};
	'organizations.apiKeys.create': {
		/** Unique identifier of the Organization. */
		organizationId: string;
		/** The name for the API key. */
		name: string;
		/** The permission slugs to assign to the API key. */
		permissions?: Array<string>;
		/** The timestamp when the API key should expire. Must be a future timestamp. If omitted, the key does not expire. */
		expires_at?: string;
	};
	'organizations.apiKeys.list': {
		/** Unique identifier of the Organization. */
		organizationId: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'organizations.auditLogConfiguration.get': {
		/** Unique identifier of the Organization. */
		id: string;
	};
	'organizations.auditLogsRetention.get': {
		/** Unique identifier of the Organization. */
		id: string;
	};
	'organizations.auditLogsRetention.replace': {
		/** Unique identifier of the Organization. */
		id: string;
		/** The period Audit Log events will be retained. Valid values are `1_MONTH` through `11_MONTHS` in one-month increments and `1_YEAR` through `10_YEARS` in one-year increments. Mutually exclusive with `retention_period_in_days`. */
		retention_period?:
			| '1_MONTH'
			| '2_MONTHS'
			| '3_MONTHS'
			| '4_MONTHS'
			| '5_MONTHS'
			| '6_MONTHS'
			| '7_MONTHS'
			| '8_MONTHS'
			| '9_MONTHS'
			| '10_MONTHS'
			| '11_MONTHS'
			| '1_YEAR'
			| '2_YEARS'
			| '3_YEARS'
			| '4_YEARS'
			| '5_YEARS'
			| '6_YEARS'
			| '7_YEARS'
			| '8_YEARS'
			| '9_YEARS'
			| '10_YEARS';
		/** The number of days Audit Log events will be retained. Valid values are `30` through `330` in 30-day increments and `365` through `3650` in 365-day increments. Deprecated: use `retention_period` instead. Mutually exclusive with `retention_period`. */
		retention_period_in_days?: number;
	};
	'organizations.authorizedApplications.list': {
		/** The ID of the organization. */
		organization_id: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'organizations.connectedAccounts.create': {
		/** An [Organization](/reference/organization) identifier. */
		organization_id: string;
		/** The slug identifier of the provider (e.g., `github`, `slack`, `notion`). */
		slug: string;
		/** Makes retries of this explicit add return the connection the first attempt created instead of creating another. Reuse the same key for every retry of one request. A matching retry within 24 hours returns the existing connection; reusing the key for a different owner, integration, or… */
		idempotencyKey?: string;
		/** A mutable, non-unique connection label; null clears it. Not an account identifier. */
		account_display_name?: string | null;
		/** A developer-attested account identifier; null clears it. */
		account_identifier?: string | null;
		/** Installation-scoped provider configuration for this connection, such as Salesforce salesforce_host. Imports apply supplied values over installation-scoped integration pins and inherit other config from the credential source. Credential-bearing imports must satisfy required configuration even… */
		config?: { [key: string]: string };
		/** The OAuth access token for the connected account. */
		access_token?: string;
		/** The OAuth refresh token for the connected account. */
		refresh_token?: string;
		/** The ISO-8601 timestamp when the access token expires. Required when `access_token` is provided for tokens that expire. */
		expires_at?: string;
		/** The OAuth scopes granted for this connection. */
		scopes?: Array<string>;
		/** Explicitly set the state of the connected account. When omitted, the state is derived from the token combination provided. */
		state?: 'connected' | 'needs_reauthorization';
		/** The [User](/reference/authkit/user) identifier of the organization member on whose behalf the connected account is being imported or updated. The user must be an active member of the organization. */
		user_id: string;
		/** Provider token-response metadata to preserve during import, such as Salesforce instance_url. Only allowlisted, non-sensitive scalar fields from this provider are accepted, including nested fields. Provider refresh responses can update these values. Not accepted on update. */
		metadata?: Record<string, WorkOSJsonValue>;
		/** Set to `add` to create another connected account. Omit this field for permanent compatibility behavior. */
		connection_intent?: 'add';
	};
	'organizations.connectedAccounts.delete': {
		/** An [Organization](/reference/organization) identifier. */
		organization_id: string;
		/** The slug identifier of the provider (e.g., `github`, `slack`, `notion`). */
		slug: string;
		/** Set to `true` to use the plural connection contract. When omitted or `false`, only the compatibility connection is considered. */
		supports_multiple_connections?: boolean;
		/** A [connected account](/reference/pipes/connected-account) identifier. Use this to select the connection to delete. */
		connected_account_id?: string;
	};
	'organizations.connectedAccounts.get': {
		/** An [Organization](/reference/organization) identifier. */
		organization_id: string;
		/** The slug identifier of the provider (e.g., `github`, `slack`, `notion`). */
		slug: string;
		/** Set to `true` to use the plural connection contract. When omitted or `false`, only the compatibility connection is considered. */
		supports_multiple_connections?: boolean;
		/** A [connected account](/reference/pipes/connected-account) identifier. Use this to select a specific connection when the organization has several for this provider. */
		connected_account_id?: string;
	};
	'organizations.connectedAccounts.replace': {
		/** An [Organization](/reference/organization) identifier. */
		organization_id: string;
		/** The slug identifier of the provider (e.g., `github`, `slack`, `notion`). */
		slug: string;
		/** Accepted for compatibility; does not change update targeting. Omit intent and selector to update the compatibility connection, or supply `connected_account_id` to update an exact connection. */
		supports_multiple_connections?: boolean;
		/** A [connected account](/reference/pipes/connected-account) identifier. Use this to select the connection to update. */
		connected_account_id?: string;
		/** Set to `reauthorize` with `connected_account_id` to update one exact connection. The intent may be omitted when supplying an ID. Omit both for permanent compatibility behavior. */
		connection_intent?: 'reauthorize';
		/** A mutable, non-unique connection label; null clears it. Not an account identifier. */
		account_display_name?: string | null;
		/** A developer-attested account identifier; null clears it. */
		account_identifier?: string | null;
		/** Installation-scoped provider configuration for this connection, such as Salesforce salesforce_host. Imports apply supplied values over installation-scoped integration pins and inherit other config from the credential source. Credential-bearing imports must satisfy required configuration even… */
		config?: { [key: string]: string };
		/** The OAuth access token for the connected account. */
		access_token?: string;
		/** The OAuth refresh token for the connected account. */
		refresh_token?: string;
		/** The ISO-8601 timestamp when the access token expires. Required when `access_token` is provided for tokens that expire. */
		expires_at?: string;
		/** The OAuth scopes granted for this connection. */
		scopes?: Array<string>;
		/** Explicitly set the state of the connected account. When omitted, the state is derived from the token combination provided. */
		state?: 'connected' | 'needs_reauthorization';
		/** The [User](/reference/authkit/user) identifier of the organization member on whose behalf the connected account is being imported or updated. The user must be an active member of the organization. */
		user_id: string;
	};
	'organizations.create': {
		/** The name of the organization. */
		name: string;
		/** Whether the organization allows profiles from outside the organization to sign in. */
		allow_profiles_outside_organization?: boolean;
		/** The domains associated with the organization. Deprecated in favor of `domain_data`. */
		domains?: Array<string>;
		/** The domains associated with the organization, including verification state. */
		domain_data?: Array<WorkOSOrganizationDomainDataDtoInput>;
		/** Object containing [metadata](/authkit/metadata) key/value pairs associated with the Organization. */
		metadata?: { [key: string]: string } | null;
		/** An external identifier for the Organization. */
		external_id?: string | null;
	};
	'organizations.dataIntegrationConfigurations.list': {
		/** An [Organization](/reference/organization) identifier to list provider configurations for. */
		organizationId: string;
		/** Select the provider configuration for `user` connections or `organization` shared connections. Defaults to `user`; never falls back to the other ownership. */
		ownership?: 'user' | 'organization';
	};
	'organizations.dataIntegrationConfigurations.replace': {
		/** An [Organization](/reference/organization) identifier to configure the provider for. */
		organizationId: string;
		/** The slug identifier of the provider to configure (e.g., `github`, `slack`, `notion`). */
		slug: string;
		/** Select the provider configuration for `user` connections or `organization` shared connections. Defaults to `user`; never falls back to the other ownership. */
		ownership?: 'user' | 'organization';
		/** Whether the provider is enabled for the organization. */
		enabled?: boolean;
		/** The OAuth scopes to request for the organization. Pass `null` to inherit the provider scopes. */
		scopes?: Array<string> | null;
		/** The OAuth client ID of the organization's own application. Providing it replaces the stored credentials. Omit both fields to preserve them. Only accepted for providers whose credentials are supplied by the organization. */
		client_id?: string;
		/** The OAuth client secret of the organization's own application. Requires `client_id`. Omit it for eligible public OAuth clients. */
		client_secret?: string;
		/** Provider-specific config values to set for the organization, keyed by config field. Only fields the provider declares are accepted, and each value must match that field's pattern. Accepted only for providers whose credentials are organization-managed; for shared or custom credential providers,… */
		config?: { [key: string]: string };
	};
	'organizations.dataProviders.list': {
		/** An [Organization](/reference/organization) identifier to list providers and connected accounts for. */
		organization_id: string;
		/** Set to `true` to use the plural connection contract. When omitted or `false`, only the compatibility connection is considered. */
		supports_multiple_connections?: boolean;
	};
	'organizations.delete': {
		/** Unique identifier of the Organization. */
		id: string;
	};
	'organizations.externalId.get': {
		/** The external ID of the Organization. */
		external_id: string;
	};
	'organizations.featureFlags.list': {
		/** Unique identifier of the Organization. */
		organizationId: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Defaults to `desc`. */
		order?: WorkOSPaginationOrderInput;
	};
	'organizations.get': {
		/** Unique identifier of the Organization. */
		id: string;
	};
	'organizations.groups.create': {
		/** The ID of the organization. */
		organizationId: string;
		/** The name of the Group. */
		name: string;
		/** An optional description of the Group. */
		description?: string | null;
	};
	'organizations.groups.delete': {
		/** The ID of the organization. */
		organizationId: string;
		/** The ID of the group. */
		groupId: string;
	};
	'organizations.groups.get': {
		/** The ID of the organization. */
		organizationId: string;
		/** The ID of the group. */
		groupId: string;
	};
	'organizations.groups.list': {
		/** The ID of the organization. */
		organizationId: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** Search groups by name or by group ID. */
		search?: string;
	};
	'organizations.groups.organizationMemberships.create': {
		/** Unique identifier of the Organization. */
		organizationId: string;
		/** Unique identifier of the Group. */
		groupId: string;
		/** The ID of the Organization Membership to add to the group. */
		organization_membership_id: string;
	};
	'organizations.groups.organizationMemberships.delete': {
		/** Unique identifier of the Organization. */
		organizationId: string;
		/** Unique identifier of the Group. */
		groupId: string;
		/** Unique identifier of the Organization Membership. */
		omId: string;
	};
	'organizations.groups.organizationMemberships.list': {
		/** Unique identifier of the Organization. */
		organizationId: string;
		/** Unique identifier of the Group. */
		groupId: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'organizations.groups.organizationMemberships.update': {
		/** Unique identifier of the Organization. */
		organizationId: string;
		/** Unique identifier of the Group. */
		groupId: string;
		/** The IDs of the organization memberships to add to the group. Adding a membership that's already in the group has no effect. */
		add?: Array<string>;
		/** The IDs of the organization memberships to remove from the group. Removing a membership that isn't in the group has no effect. */
		remove?: Array<string>;
	};
	'organizations.groups.update': {
		/** The ID of the organization. */
		organizationId: string;
		/** The ID of the group. */
		groupId: string;
		/** The name of the Group. */
		name?: string;
		/** An optional description of the Group. */
		description?: string | null;
	};
	'organizations.issuerTrusts.create': {
		/** The ID of the organization. */
		organization_id: string;
		/** The type of issuer, which identifies who operates it. */
		type: 'claude';
		/** The issuer URL. WorkOS fetches the issuer's OpenID configuration to confirm it before creating the trust. */
		issuer: string;
	};
	'organizations.issuerTrusts.delete': {
		/** The ID of the organization. */
		organization_id: string;
		/** The ID of the issuer trust. */
		id: string;
	};
	'organizations.issuerTrusts.get': {
		/** The ID of the organization. */
		organization_id: string;
		/** The ID of the issuer trust. */
		id: string;
	};
	'organizations.issuerTrusts.list': {
		/** The ID of the organization. */
		organization_id: string;
	};
	'organizations.issuerTrusts.update': {
		/** The ID of the organization. */
		organization_id: string;
		/** The ID of the issuer trust. */
		id: string;
		/** Whether ID-JAGs from the issuer are accepted. */
		enabled?: boolean;
	};
	'organizations.itContacts.create': {
		/** The ID of the organization. */
		organization_id: string;
		/** The email address of the IT contact. */
		email: string;
	};
	'organizations.itContacts.delete': {
		/** The ID of the organization. */
		organization_id: string;
		/** The ID of the IT contact. */
		contact_id: string;
	};
	'organizations.itContacts.invite.create': {
		/** The ID of the organization. */
		organization_id: string;
		/** The ID of the IT contact. */
		contact_id: string;
		/** The Admin Portal features that the IT contact can configure. */
		intents: Array<
			| 'sso'
			| 'directory_sync'
			| 'log_streams'
			| 'domain_verification'
			| 'bring_your_own_key'
		>;
	};
	'organizations.itContacts.list': {
		/** The ID of the organization. */
		organization_id: string;
	};
	'organizations.itContacts.revoke': {
		/** The ID of the organization. */
		organization_id: string;
		/** The ID of the IT contact. */
		contact_id: string;
	};
	'organizations.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** The domains of an Organization. Any Organization with a matching domain will be returned. */
		domains?: Array<string>;
		/** Searchable text for an Organization. Matches against the organization name. */
		search?: string;
	};
	'organizations.replace': {
		/** Unique identifier of the Organization. */
		id: string;
		/** The name of the organization. */
		name?: string;
		/** Whether the organization allows profiles from outside the organization to sign in. */
		allow_profiles_outside_organization?: boolean;
		/** The domains associated with the organization. Deprecated in favor of `domain_data`. */
		domains?: Array<string>;
		/** The domains associated with the organization, including verification state. */
		domain_data?: Array<WorkOSOrganizationDomainDataDtoInput>;
		/** The Stripe customer ID associated with the organization. */
		stripe_customer_id?: string;
		/** Object containing [metadata](/authkit/metadata) key/value pairs associated with the Organization. */
		metadata?: { [key: string]: string } | null;
		/** An external identifier for the Organization. */
		external_id?: string | null;
	};
	'passwordReset.confirm.create': {
		/** The password reset token. */
		token: string;
		/** The new password to set for the user. */
		new_password: string;
	};
	'passwordReset.create': {
		/** The email address of the user requesting a password reset. */
		email: string;
		/** The locale to use when rendering the password reset email. Defaults to the environment's default locale. See [supported locales](/authkit/hosted-ui#localization). */
		locale?:
			| 'af'
			| 'am'
			| 'ar'
			| 'bg'
			| 'bn'
			| 'bs'
			| 'ca'
			| 'cs'
			| 'da'
			| 'de'
			| 'de-DE'
			| 'el'
			| 'en'
			| 'en-AU'
			| 'en-CA'
			| 'en-GB'
			| 'en-US'
			| 'es'
			| 'es-419'
			| 'es-ES'
			| 'es-US'
			| 'et'
			| 'fa'
			| 'fi'
			| 'fil'
			| 'fr'
			| 'fr-BE'
			| 'fr-CA'
			| 'fr-FR'
			| 'fy'
			| 'gl'
			| 'gu'
			| 'ha'
			| 'he'
			| 'hi'
			| 'hr'
			| 'hu'
			| 'hy'
			| 'id'
			| 'is'
			| 'it'
			| 'it-IT'
			| 'ja'
			| 'jv'
			| 'ka'
			| 'kk'
			| 'km'
			| 'kn'
			| 'ko'
			| 'lt'
			| 'lv'
			| 'mk'
			| 'ml'
			| 'mn'
			| 'mr'
			| 'ms'
			| 'my'
			| 'nb'
			| 'ne'
			| 'nl'
			| 'nl-BE'
			| 'nl-NL'
			| 'nn'
			| 'no'
			| 'pa'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sk'
			| 'sl'
			| 'sq'
			| 'sr'
			| 'sv'
			| 'sw'
			| 'ta'
			| 'te'
			| 'th'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'uz'
			| 'vi'
			| 'zh'
			| 'zh-CN'
			| 'zh-HK'
			| 'zh-TW'
			| 'zu';
	};
	'passwordReset.get': {
		/** The ID of the password reset token. */
		id: string;
	};
	'platform.teams.create': {
		/** The email address of the person who will administer the team. An invitation is sent to this address. */
		admin_email: string;
		/** Name of the team. */
		name: string;
	};
	'platform.teams.get': {
		/** The ID of the team. */
		team_id: string;
	};
	'portal.generateLink.create': {
		/** The URL to go to when an admin clicks on your logo in the Admin Portal. If not specified, the return URL configured on the [Admin Portal](https://dashboard.workos.com/admin-portal) page will be used. */
		return_url?: string;
		/** The URL to redirect the admin to when they finish setup. If not specified, the success URL configured on the [Admin Portal](https://dashboard.workos.com/admin-portal) page will be used. */
		success_url?: string;
		/** An [Organization](/reference/organization) identifier. */
		organization: string;
		/** The ID of the user in your application the link is generated for. The link and any Admin Portal sessions started from it can later be revoked by this ID, for example when that user is deprovisioned from your application. */
		external_user_id?: string;
		/** The intent of the Admin Portal. - `sso` - Launch Admin Portal for creating SSO connections - `dsync` - Launch Admin Portal for creating Directory Sync connections - `audit_logs` - Launch Admin Portal for viewing Audit Logs - `log_streams` - Launch Admin Portal for creating Log Streams -… */
		intent?:
			| 'sso'
			| 'dsync'
			| 'audit_logs'
			| 'log_streams'
			| 'domain_verification'
			| 'certificate_renewal'
			| 'bring_your_own_key';
		/** The email addresses of the IT contacts to grant access to the Admin Portal for the given organization. Accepts up to 20 emails. */
		it_contact_emails?: Array<string>;
	};
	'portal.revokeLink.create': {
		/** An [Organization](/reference/organization) identifier. */
		organization: string;
		/** The `external_user_id` the Portal Links were generated with for this organization. Every matching link is revoked, along with any Admin Portal sessions started from those links. */
		external_user_id: string;
	};
	'protectedResources.agentBlueprints.delete': {
		/** The unique ID of the Protected Resource. */
		id: string;
		/** The ID of an Agent Blueprint in the environment. */
		agent_blueprint_id: string;
	};
	'protectedResources.agentBlueprints.replace': {
		/** The unique ID of the Protected Resource. */
		id: string;
		/** The ID of an Agent Blueprint in the environment. */
		agent_blueprint_id: string;
	};
	'protectedResources.create': {
		/** The name of the Protected Resource. Its slug is derived from the name, so it must contain at least one letter or digit, and no other Protected Resource in the environment may have the same slug. */
		name: string;
		/** The kind of resource being protected: an MCP server or an API. */
		kind: 'mcp' | 'api';
		/** Permissions to link, by slug, at most 500. Each slug may be listed once. A Permission already linked with another kind has its kind changed. */
		permissions?: Array<{
			/** The slug of a Permission in the environment. */
			slug: string;
			/** How the Permission is granted: `static` grants it to every caller of the Protected Resource; `rbac` grants it only to callers whose roles include it. */
			kind: 'static' | 'rbac';
		}>;
	};
	'protectedResources.delete': {
		/** The unique ID of the Protected Resource. */
		id: string;
	};
	'protectedResources.get': {
		/** The unique ID of the Protected Resource. */
		id: string;
	};
	'protectedResources.indicators.delete': {
		/** The unique ID of the Protected Resource. */
		id: string;
		/** The ID of the MCP resource indicator or template, as listed by `/user_management/authkit_oauth_resources`. */
		indicator_id: string;
	};
	'protectedResources.indicators.list': {
		/** The unique ID of the Protected Resource. */
		id: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'protectedResources.indicators.replace': {
		/** The unique ID of the Protected Resource. */
		id: string;
		/** The ID of the MCP resource indicator or template, as listed by `/user_management/authkit_oauth_resources`. */
		indicator_id: string;
	};
	'protectedResources.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'protectedResources.permissions.create': {
		/** The unique ID of the Protected Resource. */
		id: string;
		/** Permissions to link, by slug, at most 500. Each slug may be listed once. A Permission already linked with another kind has its kind changed. */
		permissions: Array<{
			/** The slug of a Permission in the environment. */
			slug: string;
			/** How the Permission is granted: `static` grants it to every caller of the Protected Resource; `rbac` grants it only to callers whose roles include it. */
			kind: 'static' | 'rbac';
		}>;
	};
	'protectedResources.permissions.delete': {
		/** The unique ID of the Protected Resource. */
		id: string;
		/** The slug of a Permission in the environment. */
		permission_slug: string;
	};
	'protectedResources.permissions.list': {
		/** The unique ID of the Protected Resource. */
		id: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'protectedResources.permissions.replace': {
		/** The unique ID of the Protected Resource. */
		id: string;
		/** The slug of a Permission in the environment. */
		permission_slug: string;
		/** How the Permission is granted: `static` grants it to every caller of the Protected Resource; `rbac` grants it only to callers whose roles include it. */
		kind: 'static' | 'rbac';
	};
	'protectedResources.update': {
		/** The unique ID of the Protected Resource. */
		id: string;
		/** The new name of the Protected Resource. Renaming does not change its slug. */
		name: string;
	};
	'radar.attempts.create': {
		/** The IP address of the request to assess. */
		ip_address: string;
		/** The user agent string of the request to assess. */
		user_agent: string;
		/** The email address of the user making the request. */
		email: string;
		/** The authentication method being used. */
		auth_method:
			| 'Password'
			| 'Passkey'
			| 'Authenticator'
			| 'SMS_OTP'
			| 'Email_OTP'
			| 'Social'
			| 'SSO'
			| 'Other';
		/** The action being performed. */
		action: 'sign-up' | 'sign-in';
		/** An optional Radar signals ID for the request. */
		signals_id?: string;
	};
	'radar.attempts.replace': {
		/** The unique identifier of the Radar attempt to update. */
		id: string;
		/** Set to `"success"` to mark the challenge as completed. */
		challenge_status?: 'success';
		/** Set to `"success"` to mark the authentication attempt as successful. */
		attempt_status?: 'success';
	};
	'radar.detections.get': {
		/** The unique ID of the Radar detection. */
		id: string;
	};
	'radar.lists.create': {
		/** The type of the Radar list (e.g. ip_address, domain, email). */
		type:
			| 'ip_address'
			| 'domain'
			| 'email'
			| 'device'
			| 'user_agent'
			| 'device_fingerprint'
			| 'country';
		/** The list action indicating whether to add the entry to the allow or block list. */
		action: 'block' | 'allow';
		/** The value to add to the list. Must match the format of the list type (e.g. a valid IP address for `ip_address`, a valid email for `email`). */
		entry: string;
	};
	'radar.lists.delete': {
		/** The type of the Radar list (e.g. ip_address, domain, email). */
		type:
			| 'ip_address'
			| 'domain'
			| 'email'
			| 'device'
			| 'user_agent'
			| 'device_fingerprint'
			| 'country';
		/** The list action indicating whether to remove the entry from the allow or block list. */
		action: 'block' | 'allow';
		/** The value to remove from the list. Must match an existing entry. */
		entry: string;
	};
	'radarChallenges.create': {
		/** The ID of the user to send the SMS challenge to. */
		user_id: string;
		/** The pending authentication token from a previous authentication attempt that triggered the Radar challenge. */
		pending_authentication_token: string;
		/** The phone number to send the SMS verification code to. */
		phone_number: string;
		/** The IP address of the user's request. */
		ip_address?: string;
		/** The user agent string from the user's request. */
		user_agent?: string;
	};
	'radarChallenges.get': {
		/** The unique ID of the Radar Challenge. */
		id: string;
	};
	'redirectUris.create': {
		/** The redirect URI to create. */
		uri: string;
	};
	'redirectUris.delete': {
		/** The ID of the redirect URI to delete. */
		id: string;
	};
	'redirectUris.get': {
		/** The ID of the redirect URI. */
		id: string;
	};
	'redirectUris.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'redirectUris.update': {
		/** The ID of the redirect URI to update. */
		id: string;
		/** Whether this is the application's default redirect URI. Setting it to `true` replaces the previous default. */
		default?: boolean;
	};
	'sessions.revoke': {
		/** The ID of the session to revoke. This can be extracted from the `sid` claim of the access token. */
		session_id: string;
	};
	'sso.logout.authorize.create': {
		/** The unique ID of the profile to log out. */
		profile_id: string;
	};
	'users.apiKeys.create': {
		/** Unique identifier of the user. */
		userId: string;
		/** A descriptive name for the API key. */
		name: string;
		/** The ID of the organization the user API key is associated with. The user must have an active membership in this organization. */
		organization_id: string;
		/** The permission slugs to assign to the API key. Each permission must be enabled for user API keys. */
		permissions?: Array<string>;
		/** The timestamp when the API key should expire. Must be a future timestamp. If omitted, the key does not expire. */
		expires_at?: string;
	};
	'users.apiKeys.list': {
		/** Unique identifier of the user. */
		userId: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** The ID of the organization to filter user API keys by. When provided, only API keys created against that organization membership are returned. */
		organization_id?: string;
	};
	'users.authFactors.create': {
		/** The ID of the [user](/reference/authkit/user). */
		userlandUserId: string;
		/** The type of the factor to enroll. */
		type: 'totp';
		/** Your application or company name displayed in the user's authenticator app. */
		totp_issuer?: string;
		/** The user's account name displayed in their authenticator app. */
		totp_user?: string;
		/** The Base32-encoded shared secret for TOTP factors. This can be provided when creating the auth factor, otherwise it will be generated. The algorithm used to derive TOTP codes is SHA-1, the code length is 6 digits, and the timestep is 30 seconds – the secret must be compatible with these parameters. */
		totp_secret?: string;
	};
	'users.authFactors.list': {
		/** The ID of the [user](/reference/authkit/user). */
		userlandUserId: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'users.authorizedApplications.delete': {
		/** The ID or client ID of the application. */
		application_id: string;
		/** The ID of the user. */
		user_id: string;
	};
	'users.authorizedApplications.list': {
		/** The ID of the user. */
		user_id: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'users.connectedAccounts.create': {
		/** A [User](/reference/authkit/user) identifier. */
		user_id: string;
		/** The slug identifier of the provider (e.g., `github`, `slack`, `notion`). */
		slug: string;
		/** An [Organization](/reference/organization) identifier. Optional parameter if the connection is scoped to an organization. */
		organization_id?: string;
		/** Makes retries of this explicit add return the connection the first attempt created instead of creating another. Reuse the same key for every retry of one request. A matching retry within 24 hours returns the existing connection; reusing the key for a different owner, integration, or… */
		idempotencyKey?: string;
		/** A mutable, non-unique connection label; null clears it. Not an account identifier. */
		account_display_name?: string | null;
		/** A developer-attested account identifier; null clears it. */
		account_identifier?: string | null;
		/** Installation-scoped provider configuration for this connection, such as Salesforce salesforce_host. Imports apply supplied values over installation-scoped integration pins and inherit other config from the credential source. Credential-bearing imports must satisfy required configuration even… */
		config?: { [key: string]: string };
		/** The OAuth access token for the connected account. */
		access_token?: string;
		/** The OAuth refresh token for the connected account. */
		refresh_token?: string;
		/** The ISO-8601 timestamp when the access token expires. Required when `access_token` is provided for tokens that expire. */
		expires_at?: string;
		/** The OAuth scopes granted for this connection. */
		scopes?: Array<string>;
		/** Explicitly set the state of the connected account. When omitted, the state is derived from the token combination provided. */
		state?: 'connected' | 'needs_reauthorization';
		/** Provider token-response metadata to preserve during import, such as Salesforce instance_url. Only allowlisted, non-sensitive scalar fields from this provider are accepted, including nested fields. Provider refresh responses can update these values. Not accepted on update. */
		metadata?: Record<string, WorkOSJsonValue>;
		/** Set to `add` to create another connected account. Omit this field for permanent compatibility behavior. */
		connection_intent?: 'add';
	};
	'users.connectedAccounts.delete': {
		/** A [User](/reference/authkit/user) identifier. */
		user_id: string;
		/** The slug identifier of the provider (e.g., `github`, `slack`, `notion`). */
		slug: string;
		/** An [Organization](/reference/organization) identifier. Optional parameter if the connection is scoped to an organization. */
		organization_id?: string;
		/** Set to `true` to use the plural connection contract. When omitted or `false`, only the compatibility connection is considered. */
		supports_multiple_connections?: boolean;
		/** A [connected account](/reference/pipes/connected-account) identifier. Use this to select the connection to delete. */
		connected_account_id?: string;
	};
	'users.connectedAccounts.get': {
		/** A [User](/reference/authkit/user) identifier. */
		user_id: string;
		/** The slug identifier of the provider (e.g., `github`, `slack`, `notion`). */
		slug: string;
		/** An [Organization](/reference/organization) identifier. Optional parameter if the connection is scoped to an organization. */
		organization_id?: string;
		/** Set to `true` to use the plural connection contract. When omitted or `false`, only the compatibility connection is considered. */
		supports_multiple_connections?: boolean;
		/** A [connected account](/reference/pipes/connected-account) identifier. Use this to select a specific connection when the user has several for this provider. */
		connected_account_id?: string;
	};
	'users.connectedAccounts.replace': {
		/** A [User](/reference/authkit/user) identifier. */
		user_id: string;
		/** The slug identifier of the provider (e.g., `github`, `slack`, `notion`). */
		slug: string;
		/** An [Organization](/reference/organization) identifier. Optional parameter if the connection is scoped to an organization. */
		organization_id?: string;
		/** Accepted for compatibility; does not change update targeting. Omit intent and selector to update the compatibility connection, or supply `connected_account_id` to update an exact connection. */
		supports_multiple_connections?: boolean;
		/** A [connected account](/reference/pipes/connected-account) identifier. Use this to select the connection to update. */
		connected_account_id?: string;
		/** Set to `reauthorize` with `connected_account_id` to update one exact connection. The intent may be omitted when supplying an ID. Omit both for permanent compatibility behavior. */
		connection_intent?: 'reauthorize';
		/** A mutable, non-unique connection label; null clears it. Not an account identifier. */
		account_display_name?: string | null;
		/** A developer-attested account identifier; null clears it. */
		account_identifier?: string | null;
		/** Installation-scoped provider configuration for this connection, such as Salesforce salesforce_host. Imports apply supplied values over installation-scoped integration pins and inherit other config from the credential source. Credential-bearing imports must satisfy required configuration even… */
		config?: { [key: string]: string };
		/** The OAuth access token for the connected account. */
		access_token?: string;
		/** The OAuth refresh token for the connected account. */
		refresh_token?: string;
		/** The ISO-8601 timestamp when the access token expires. Required when `access_token` is provided for tokens that expire. */
		expires_at?: string;
		/** The OAuth scopes granted for this connection. */
		scopes?: Array<string>;
		/** Explicitly set the state of the connected account. When omitted, the state is derived from the token combination provided. */
		state?: 'connected' | 'needs_reauthorization';
	};
	'users.create': {
		/** The email address of the user. WorkOS trims whitespace and converts the address to lowercase before storing it. */
		email: string;
		/** The first name of the user. */
		first_name?: string | null;
		/** The last name of the user. */
		last_name?: string | null;
		/** The user's full name. */
		name?: string | null;
		/** Whether the user's email has been verified. */
		email_verified?: boolean | null;
		/** Object containing metadata key/value pairs associated with the user. */
		metadata?: { [key: string]: string } | null;
		/** The external ID of the user. */
		external_id?: string | null;
		/** The IP address of the user's request. Required when Radar is in Decision mode. */
		ip_address?: string | null;
		/** The user agent string from the user's request. */
		user_agent?: string | null;
		/** An optional Radar signals ID to correlate client-side signals with this request. */
		signals_id?: string;
		/** The password to set for the user. Mutually exclusive with `password_hash`, `password_hash_type`, and `password_salt_position`. */
		password?: string | null;
		/** The hashed password to set for the user. Required with `password_hash_type`. Mutually exclusive with `password`. */
		password_hash?: string;
		/** The algorithm originally used to hash the password, used when providing a `password_hash`. Required with `password_hash`. Mutually exclusive with `password`. */
		password_hash_type?:
			| 'bcrypt'
			| 'firebase-scrypt'
			| 'ssha'
			| 'ssha256'
			| 'scrypt'
			| 'pbkdf2'
			| 'argon2';
		/** The position of the salt relative to the password when the `password_hash` digest was computed: `prefix` for `hash(salt + password)` or `suffix` for `hash(password + salt)`. Only supported with the `ssha256` hash type and only valid when a `password_hash` is provided. Defaults to `suffix`.… */
		password_salt_position?: 'prefix' | 'suffix';
	};
	'users.dataProviders.list': {
		/** A [User](/reference/authkit/user) identifier to list providers and connected accounts for. */
		user_id: string;
		/** An [Organization](/reference/organization) identifier. Optional parameter to filter connections for a specific organization. */
		organization_id?: string;
		/** Set to `true` to use the plural connection contract. When omitted or `false`, only the compatibility connection is considered. */
		supports_multiple_connections?: boolean;
	};
	'users.delete': {
		/** The unique ID of the user. */
		id: string;
	};
	'users.emailChange.confirm.create': {
		/** The unique ID of the user. */
		id: string;
		/** The one-time code used to confirm the email change. */
		code: string;
	};
	'users.emailChange.send': {
		/** The unique ID of the user. */
		id: string;
		/** The new email address to change to. */
		new_email: string;
		/** The locale to use when rendering the email change email. Defaults to the environment's default locale. See [supported locales](/authkit/hosted-ui#localization). */
		locale?:
			| 'af'
			| 'am'
			| 'ar'
			| 'bg'
			| 'bn'
			| 'bs'
			| 'ca'
			| 'cs'
			| 'da'
			| 'de'
			| 'de-DE'
			| 'el'
			| 'en'
			| 'en-AU'
			| 'en-CA'
			| 'en-GB'
			| 'en-US'
			| 'es'
			| 'es-419'
			| 'es-ES'
			| 'es-US'
			| 'et'
			| 'fa'
			| 'fi'
			| 'fil'
			| 'fr'
			| 'fr-BE'
			| 'fr-CA'
			| 'fr-FR'
			| 'fy'
			| 'gl'
			| 'gu'
			| 'ha'
			| 'he'
			| 'hi'
			| 'hr'
			| 'hu'
			| 'hy'
			| 'id'
			| 'is'
			| 'it'
			| 'it-IT'
			| 'ja'
			| 'jv'
			| 'ka'
			| 'kk'
			| 'km'
			| 'kn'
			| 'ko'
			| 'lt'
			| 'lv'
			| 'mk'
			| 'ml'
			| 'mn'
			| 'mr'
			| 'ms'
			| 'my'
			| 'nb'
			| 'ne'
			| 'nl'
			| 'nl-BE'
			| 'nl-NL'
			| 'nn'
			| 'no'
			| 'pa'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sk'
			| 'sl'
			| 'sq'
			| 'sr'
			| 'sv'
			| 'sw'
			| 'ta'
			| 'te'
			| 'th'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'uz'
			| 'vi'
			| 'zh'
			| 'zh-CN'
			| 'zh-HK'
			| 'zh-TW'
			| 'zu';
	};
	'users.emailVerification.confirm.create': {
		/** The ID of the user. */
		id: string;
		/** The one-time email verification code. */
		code: string;
	};
	'users.emailVerification.send': {
		/** The ID of the user. */
		id: string;
		/** The locale to use when rendering the verification email. Defaults to the environment's default locale. See [supported locales](/authkit/hosted-ui#localization). */
		locale?:
			| 'af'
			| 'am'
			| 'ar'
			| 'bg'
			| 'bn'
			| 'bs'
			| 'ca'
			| 'cs'
			| 'da'
			| 'de'
			| 'de-DE'
			| 'el'
			| 'en'
			| 'en-AU'
			| 'en-CA'
			| 'en-GB'
			| 'en-US'
			| 'es'
			| 'es-419'
			| 'es-ES'
			| 'es-US'
			| 'et'
			| 'fa'
			| 'fi'
			| 'fil'
			| 'fr'
			| 'fr-BE'
			| 'fr-CA'
			| 'fr-FR'
			| 'fy'
			| 'gl'
			| 'gu'
			| 'ha'
			| 'he'
			| 'hi'
			| 'hr'
			| 'hu'
			| 'hy'
			| 'id'
			| 'is'
			| 'it'
			| 'it-IT'
			| 'ja'
			| 'jv'
			| 'ka'
			| 'kk'
			| 'km'
			| 'kn'
			| 'ko'
			| 'lt'
			| 'lv'
			| 'mk'
			| 'ml'
			| 'mn'
			| 'mr'
			| 'ms'
			| 'my'
			| 'nb'
			| 'ne'
			| 'nl'
			| 'nl-BE'
			| 'nl-NL'
			| 'nn'
			| 'no'
			| 'pa'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sk'
			| 'sl'
			| 'sq'
			| 'sr'
			| 'sv'
			| 'sw'
			| 'ta'
			| 'te'
			| 'th'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'uz'
			| 'vi'
			| 'zh'
			| 'zh-CN'
			| 'zh-HK'
			| 'zh-TW'
			| 'zu';
	};
	'users.externalId.get': {
		/** The external ID of the user. */
		external_id: string;
	};
	'users.featureFlags.list': {
		/** The ID of the user. */
		userId: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Defaults to `desc`. */
		order?: WorkOSPaginationOrderInput;
	};
	'users.get': {
		/** The unique ID of the user. */
		id: string;
	};
	'users.identities.userlandUserIdentitiesControllerGet': {
		/** The unique ID of the user. */
		id: string;
	};
	'users.identities.userlandUserIdentitiesControllerGetByIdentity': {
		/** The OAuth provider of the identity, the same value you pass as `provider` to [Get authorization URL](/reference/authkit/authentication/get-authorization-url) (case-insensitive). */
		provider: string;
		/** The unique ID of the user in the external identity provider. */
		idp_id: string;
	};
	'users.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `desc`. */
		order?: WorkOSPaginationOrderInput;
		/** Filter users by the organization they are a member of. Deprecated in favor of `organization_id`. */
		organization?: string;
		/** Filter users by the organization they are a member of. */
		organization_id?: string;
		/** Filter users by their email address. */
		email?: string;
	};
	'users.sessions.list': {
		/** The ID of the user. */
		id: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `desc`. */
		order?: WorkOSPaginationOrderInput;
	};
	'users.update': {
		/** The unique ID of the user. */
		id: string;
		/** The email address of the user. */
		email?: string;
		/** The first name of the user. */
		first_name?: string;
		/** The last name of the user. */
		last_name?: string;
		/** The user's full name. */
		name?: string;
		/** Whether the user's email has been verified. */
		email_verified?: boolean;
		/** Object containing metadata key/value pairs associated with the user. */
		metadata?: { [key: string]: string } | null;
		/** The external ID of the user. */
		external_id?: string | null;
		/** The user's preferred locale. */
		locale?: string | null;
		/** The password to set for the user. Mutually exclusive with `password_hash`, `password_hash_type`, and `password_salt_position`. */
		password?: string;
		/** The hashed password to set for the user. Required with `password_hash_type`. Mutually exclusive with `password`. */
		password_hash?: string;
		/** The algorithm originally used to hash the password, used when providing a `password_hash`. Required with `password_hash`. Mutually exclusive with `password`. */
		password_hash_type?:
			| 'bcrypt'
			| 'firebase-scrypt'
			| 'ssha'
			| 'ssha256'
			| 'scrypt'
			| 'pbkdf2'
			| 'argon2';
		/** The position of the salt relative to the password when the `password_hash` digest was computed: `prefix` for `hash(salt + password)` or `suffix` for `hash(password + salt)`. Only supported with the `ssha256` hash type and only valid when a `password_hash` is provided. Defaults to `suffix`.… */
		password_salt_position?: 'prefix' | 'suffix';
	};
	'vault.v1.keys.dataKey.create': {
		/** Map of values used to determine the encryption key. */
		context: { [key: string]: string };
	};
	'vault.v1.keys.decrypt.create': {
		/** Base64-encoded encrypted data key to decrypt. */
		keys: string;
	};
	'vault.v1.keys.delete': {
		/** Unique identifier of the key. */
		id: string;
	};
	'vault.v1.keys.get': {
		/** Unique identifier of the key. */
		id: string;
	};
	'vault.v1.keys.list': {
		/** Upper limit on the number of keys to return. */
		limit?: number;
		/** Cursor for the previous page of results. */
		before?: string;
		/** Cursor for the next page of results. */
		after?: string;
		/** JSON array of key context filters. Each filter has a `key` of `context_key`, `context_value` or `search` (either one) and a `value` to match, case-insensitively and in part. Values can contain only letters, numbers, `/`, `_` and `-`. Filters with different keys must all match; filters with the… */
		search?: string;
	};
	'vault.v1.keys.metadata.replace': {
		/** The key context to look up, with at most 10 key-value pairs. Each pair is looked up on its own. */
		key_context: { [key: string]: string };
	};
	'vault.v1.keys.rekey.create': {
		/** Map of values used to determine the new encryption key. */
		context: { [key: string]: string };
		/** Base64-encoded encrypted data key blob to re-encrypt. */
		encrypted_keys: string;
	};
	'vault.v1.keys.replace': {
		/** Unique identifier of the key. */
		id: string;
		/** Number of days between automatic rotations, from 90 to 2560. */
		rotation_period: number;
	};
	'vault.v1.kv.create': {
		/** Map of values used to determine the encryption key. */
		key_context: { [key: string]: string };
		/** Unique name for the object. */
		name: string;
		/** Plaintext data to encrypt and store. */
		value: string;
	};
	'vault.v1.kv.delete': {
		/** Unique identifier of the object. */
		id: string;
		/** Expected current version for optimistic locking. */
		version_check?: string;
	};
	'vault.v1.kv.get': {
		/** Unique identifier of the object. */
		id: string;
	};
	'vault.v1.kv.list': {
		/** Upper limit on the number of objects to return. */
		limit?: number;
		/** Cursor for the previous page of results. */
		before?: string;
		/** Cursor for the next page of results. */
		after?: string;
		/** Sort direction for results. */
		order?: 'asc' | 'desc';
		/** Filter results by name or structured search JSON. */
		search?: string;
		/** ISO 8601 timestamp to filter by last modified time. */
		updatedAfter?: string;
	};
	'vault.v1.kv.metadata.get': {
		/** Unique identifier of the object. */
		id: string;
	};
	'vault.v1.kv.name.get': {
		/** Unique name of the object. */
		name: string;
	};
	'vault.v1.kv.replace': {
		/** Unique identifier of the object. */
		id: string;
		/** New plaintext value. */
		value: string;
		/** ID of the expected current version for optimistic locking. */
		version_check?: string | null;
	};
	'vault.v1.kv.versions.list': {
		/** Unique identifier of the object. */
		id: string;
	};
	'waitlistEntries.approve.create': {
		/** The unique ID of the waitlist entry. */
		id: string;
	};
	'waitlistEntries.delete': {
		/** The unique ID of the waitlist entry. */
		id: string;
	};
	'waitlistEntries.deny.create': {
		/** The unique ID of the waitlist entry. */
		id: string;
	};
	'waitlists.entries.create': {
		/** The unique ID of the waitlist, or the literal `default` for the environment's default waitlist. Use `default` when adding the first entry — the default waitlist is created automatically. */
		id: string;
		/** The email address of the user joining the waitlist. */
		email: string;
		/** Object containing additional key/value pairs collected with the waitlist entry. Supports up to 50 string pairs, with keys up to 40 characters and values up to 600 characters. Values are user-provided — treat them as untrusted input when rendering or exporting. */
		additional_fields?: { [key: string]: string };
		/** Whether to send the waitlist confirmation email to the user. Defaults to `false`. No email is sent when the waitlist confirmation email is disabled in the environment, even if `send_confirmation_email` is `true`. */
		send_confirmation_email?: boolean;
	};
	'waitlists.entries.list': {
		/** The unique ID of the waitlist, or the literal `default` for the environment's default waitlist. The default waitlist is created when its first entry is added, so read requests for `default` return a `404` until then. */
		id: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
		/** Filter waitlist entries by their state. */
		state?: 'pending' | 'approved' | 'denied';
		/** Filter waitlist entries by their exact email address. */
		email?: string;
	};
	'waitlists.get': {
		/** The unique ID of the waitlist, or the literal `default` for the environment's default waitlist. The default waitlist is created when its first entry is added, so read requests for `default` return a `404` until then. */
		id: string;
	};
	'waitlists.list': Record<string, never>;
	'webhookEndpoints.create': {
		/** The HTTPS URL where webhooks will be sent. */
		endpoint_url: string;
		/** The events that the Webhook Endpoint is subscribed to. */
		events: Array<
			| 'agent.blueprint.created'
			| 'agent.blueprint.deleted'
			| 'agent.blueprint.updated'
			| 'agent.identity.deleted'
			| 'agent.identity.merged'
			| 'agent.instance.created'
			| 'agent.instance.deleted'
			| 'agent.instance.session.created'
			| 'agent.instance.session.revoked'
			| 'agent.registration.created'
			| 'agent.registration.claim.attempt.created'
			| 'agent.registration.claim.completed'
			| 'agent.registration.credential.issued'
			| 'agent.registration.deleted'
			| 'agent.registration.refreshed'
			| 'agent.registration.expired'
			| 'agent.registration.organization.switched'
			| 'agent.registration.revoked'
			| 'authentication.email_verification_succeeded'
			| 'authentication.magic_auth_failed'
			| 'authentication.magic_auth_succeeded'
			| 'authentication.mfa_succeeded'
			| 'authentication.oauth_failed'
			| 'authentication.oauth_succeeded'
			| 'authentication.password_failed'
			| 'authentication.password_succeeded'
			| 'authentication.passkey_failed'
			| 'authentication.passkey_succeeded'
			| 'authentication.sso_failed'
			| 'authentication.sso_started'
			| 'authentication.sso_succeeded'
			| 'authentication.sso_timed_out'
			| 'radar.challenge_created'
			| 'authentication.radar_risk_detected'
			| 'authentication.reauthentication_succeeded'
			| 'api_key.created'
			| 'api_key.revoked'
			| 'api_key.updated'
			| 'application.token_exchange_failed'
			| 'application.token_exchange_succeeded'
			| 'connection.activated'
			| 'connection.deactivated'
			| 'connection.saml_certificate_renewal_required'
			| 'connection.saml_certificate_renewed'
			| 'connection.saml_certificate_replaced'
			| 'connection.deleted'
			| 'dsync.activated'
			| 'dsync.deleted'
			| 'dsync.group.created'
			| 'dsync.group.deleted'
			| 'dsync.group.updated'
			| 'dsync.group.user_added'
			| 'dsync.group.user_removed'
			| 'dsync.user.created'
			| 'dsync.user.deleted'
			| 'dsync.user.updated'
			| 'email_verification.created'
			| 'group.created'
			| 'group.deleted'
			| 'group.member_added'
			| 'group.member_removed'
			| 'group.updated'
			| 'flag.created'
			| 'flag.deleted'
			| 'flag.updated'
			| 'flag.rule_updated'
			| 'feature_flags.flag.created'
			| 'feature_flags.flag.updated'
			| 'feature_flags.flag.deleted'
			| 'feature_flags.flag_rule.created'
			| 'feature_flags.flag_rule.updated'
			| 'feature_flags.flag_target.created'
			| 'feature_flags.flag_rule.deleted'
			| 'feature_flags.flag_target.deleted'
			| 'invitation.accepted'
			| 'invitation.created'
			| 'invitation.resent'
			| 'invitation.revoked'
			| 'issuer_trust.created'
			| 'issuer_trust.deleted'
			| 'issuer_trust.updated'
			| 'magic_auth.created'
			| 'organization.created'
			| 'organization.deleted'
			| 'organization.updated'
			| 'organization_domain.created'
			| 'organization_domain.deleted'
			| 'organization_domain.updated'
			| 'organization_domain.verified'
			| 'organization_domain.verification_failed'
			| 'password_reset.created'
			| 'password_reset.succeeded'
			| 'user.created'
			| 'user.updated'
			| 'user.deleted'
			| 'organization_membership.created'
			| 'organization_membership.deleted'
			| 'organization_membership.updated'
			| 'role.created'
			| 'role.deleted'
			| 'role.updated'
			| 'organization_role.created'
			| 'organization_role.deleted'
			| 'organization_role.updated'
			| 'permission.created'
			| 'permission.deleted'
			| 'permission.updated'
			| 'pipes.account_connection.add_failed'
			| 'pipes.account_connection.connected'
			| 'pipes.account_connection.connection_failed'
			| 'pipes.account_connection.disconnected'
			| 'pipes.account_connection.reauthorization_needed'
			| 'pipes.connected_account.connected'
			| 'pipes.connected_account.connection_failed'
			| 'pipes.connected_account.disconnected'
			| 'pipes.connected_account.reauthorization_needed'
			| 'protected_resource.created'
			| 'protected_resource.deleted'
			| 'protected_resource.updated'
			| 'session.created'
			| 'session.revoked'
			| 'waitlist_user.approved'
			| 'waitlist_user.created'
			| 'waitlist_user.denied'
		>;
	};
	'webhookEndpoints.delete': {
		/** Unique identifier of the Webhook Endpoint. */
		id: string;
	};
	'webhookEndpoints.get': {
		/** Unique identifier of the Webhook Endpoint. */
		id: string;
	};
	'webhookEndpoints.list': {
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `before="obj_123"` to fetch a new batch of objects before… */
		before?: string;
		/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. For example, if you make a list request and receive 100 objects, ending with `"obj_123"`, your subsequent call can include `after="obj_123"` to fetch a new batch of objects after… */
		after?: string;
		/** Upper limit on the number of objects to return, between `1` and `100`. */
		limit?: number;
		/** Order the results by the creation time. Supported values are `"asc"` (ascending), `"desc"` (descending), and `"normal"` (descending with reversed cursor semantics where `before` fetches older records and `after` fetches newer records). Defaults to `normal`. */
		order?: WorkOSPaginationOrderInput;
	};
	'webhookEndpoints.update': {
		/** Unique identifier of the Webhook Endpoint. */
		id: string;
		/** The HTTPS URL where webhooks will be sent. */
		endpoint_url?: string;
		/** Whether the Webhook Endpoint is enabled or disabled. */
		status?: 'enabled' | 'disabled';
		/** The events that the Webhook Endpoint is subscribed to. */
		events?: Array<
			| 'agent.blueprint.created'
			| 'agent.blueprint.deleted'
			| 'agent.blueprint.updated'
			| 'agent.identity.deleted'
			| 'agent.identity.merged'
			| 'agent.instance.created'
			| 'agent.instance.deleted'
			| 'agent.instance.session.created'
			| 'agent.instance.session.revoked'
			| 'agent.registration.created'
			| 'agent.registration.claim.attempt.created'
			| 'agent.registration.claim.completed'
			| 'agent.registration.credential.issued'
			| 'agent.registration.deleted'
			| 'agent.registration.refreshed'
			| 'agent.registration.expired'
			| 'agent.registration.organization.switched'
			| 'agent.registration.revoked'
			| 'authentication.email_verification_succeeded'
			| 'authentication.magic_auth_failed'
			| 'authentication.magic_auth_succeeded'
			| 'authentication.mfa_succeeded'
			| 'authentication.oauth_failed'
			| 'authentication.oauth_succeeded'
			| 'authentication.password_failed'
			| 'authentication.password_succeeded'
			| 'authentication.passkey_failed'
			| 'authentication.passkey_succeeded'
			| 'authentication.sso_failed'
			| 'authentication.sso_started'
			| 'authentication.sso_succeeded'
			| 'authentication.sso_timed_out'
			| 'radar.challenge_created'
			| 'authentication.radar_risk_detected'
			| 'authentication.reauthentication_succeeded'
			| 'api_key.created'
			| 'api_key.revoked'
			| 'api_key.updated'
			| 'application.token_exchange_failed'
			| 'application.token_exchange_succeeded'
			| 'connection.activated'
			| 'connection.deactivated'
			| 'connection.saml_certificate_renewal_required'
			| 'connection.saml_certificate_renewed'
			| 'connection.saml_certificate_replaced'
			| 'connection.deleted'
			| 'dsync.activated'
			| 'dsync.deleted'
			| 'dsync.group.created'
			| 'dsync.group.deleted'
			| 'dsync.group.updated'
			| 'dsync.group.user_added'
			| 'dsync.group.user_removed'
			| 'dsync.user.created'
			| 'dsync.user.deleted'
			| 'dsync.user.updated'
			| 'email_verification.created'
			| 'group.created'
			| 'group.deleted'
			| 'group.member_added'
			| 'group.member_removed'
			| 'group.updated'
			| 'flag.created'
			| 'flag.deleted'
			| 'flag.updated'
			| 'flag.rule_updated'
			| 'feature_flags.flag.created'
			| 'feature_flags.flag.updated'
			| 'feature_flags.flag.deleted'
			| 'feature_flags.flag_rule.created'
			| 'feature_flags.flag_rule.updated'
			| 'feature_flags.flag_target.created'
			| 'feature_flags.flag_rule.deleted'
			| 'feature_flags.flag_target.deleted'
			| 'invitation.accepted'
			| 'invitation.created'
			| 'invitation.resent'
			| 'invitation.revoked'
			| 'issuer_trust.created'
			| 'issuer_trust.deleted'
			| 'issuer_trust.updated'
			| 'magic_auth.created'
			| 'organization.created'
			| 'organization.deleted'
			| 'organization.updated'
			| 'organization_domain.created'
			| 'organization_domain.deleted'
			| 'organization_domain.updated'
			| 'organization_domain.verified'
			| 'organization_domain.verification_failed'
			| 'password_reset.created'
			| 'password_reset.succeeded'
			| 'user.created'
			| 'user.updated'
			| 'user.deleted'
			| 'organization_membership.created'
			| 'organization_membership.deleted'
			| 'organization_membership.updated'
			| 'role.created'
			| 'role.deleted'
			| 'role.updated'
			| 'organization_role.created'
			| 'organization_role.deleted'
			| 'organization_role.updated'
			| 'permission.created'
			| 'permission.deleted'
			| 'permission.updated'
			| 'pipes.account_connection.add_failed'
			| 'pipes.account_connection.connected'
			| 'pipes.account_connection.connection_failed'
			| 'pipes.account_connection.disconnected'
			| 'pipes.account_connection.reauthorization_needed'
			| 'pipes.connected_account.connected'
			| 'pipes.connected_account.connection_failed'
			| 'pipes.connected_account.disconnected'
			| 'pipes.connected_account.reauthorization_needed'
			| 'protected_resource.created'
			| 'protected_resource.deleted'
			| 'protected_resource.updated'
			| 'session.created'
			| 'session.revoked'
			| 'waitlist_user.approved'
			| 'waitlist_user.created'
			| 'waitlist_user.denied'
		>;
	};
	'widgets.token.create': {
		/** The ID of the organization to scope the widget session to. Required when scopes are provided. Optional when issuing a token for user-only widgets (e.g. `UserProfile`, `UserSecurity`) that do not require organization context. */
		organization_id?: string;
		/** The ID of the user to issue the widget session token for. */
		user_id?: string;
		/** The scopes to grant the widget session. */
		scopes?: Array<
			| 'widgets:users-table:manage'
			| 'widgets:user-api-keys:manage-self'
			| 'widgets:user-api-keys:manage-all'
			| 'widgets:domain-verification:manage'
			| 'widgets:sso:manage'
			| 'widgets:api-keys:manage'
			| 'widgets:dsync:manage'
			| 'widgets:audit-log-streaming:manage'
			| 'widgets:pipes:manage'
		>;
	};
};

export type WorkOSOperationOutputs = {
	'agents.blueprints.create': WorkOSAgentBlueprint;
	'agents.blueprints.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'agents.blueprints.get': WorkOSAgentBlueprint;
	'agents.blueprints.list': {
		/** Indicates this is a list response. */
		object?: string | null;
		/** Pagination cursors for navigating between pages of results. */
		list_metadata?: {
			/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
			before?: string | null;
			/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
			after?: string | null;
		} | null;
	} & {
		/** The list of records for the current page. */
		data?: Array<WorkOSAgentBlueprint> | null;
	};
	'agents.blueprints.tokens.create': WorkOSAgentToken;
	'agents.blueprints.tokens.validate': WorkOSAgentTokenValidation;
	'agents.blueprints.update': WorkOSAgentBlueprint;
	'agents.claims.attempts.update': WorkOSClaimViewResponse;
	'agents.credentials.validate': WorkOSAgentCredentialValidation;
	'agents.instances.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'agents.instances.get': WorkOSAgentInstance;
	'agents.instances.list': {
		/** Indicates this is a list response. */
		object?: string | null;
		/** Pagination cursors for navigating between pages of results. */
		list_metadata?: {
			/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
			before?: string | null;
			/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
			after?: string | null;
		} | null;
	} & {
		/** The list of records for the current page. */
		data?: Array<WorkOSAgentInstance> | null;
	};
	'agents.registrations.get': WorkOSAgentRegistration;
	'agents.registrations.list': {
		/** Indicates this is a list response. */
		object?: string | null;
		/** Pagination cursors for navigating between pages of results. */
		list_metadata?: {
			/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
			before?: string | null;
			/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
			after?: string | null;
		} | null;
	} & {
		/** The list of records for the current page. */
		data?: Array<WorkOSAgentRegistration> | null;
	};
	'agents.registrations.revoke': WorkOSAgentRegistration;
	'agents.sessions.get': WorkOSAgentInstanceSession;
	'agents.sessions.list': {
		/** Indicates this is a list response. */
		object?: string | null;
		/** Pagination cursors for navigating between pages of results. */
		list_metadata?: {
			/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
			before?: string | null;
			/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
			after?: string | null;
		} | null;
	} & {
		/** The list of records for the current page. */
		data?: Array<WorkOSAgentInstanceSession> | null;
	};
	'agents.sessions.revoke': WorkOSAgentInstanceSession;
	'apiKeys.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'apiKeys.expire.create': WorkOSApiKey;
	'apiKeys.validations.create': WorkOSApiKeyValidationResponse;
	'auditLogs.actions.list': {
		/** Indicates this is a list response. */
		object?: string | null;
		/** Pagination cursors for navigating between pages of results. */
		list_metadata?: {
			/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
			before?: string | null;
			/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
			after?: string | null;
		} | null;
	} & {
		/** The list of records for the current page. */
		data?: Array<WorkOSAuditLogActionJson> | null;
	};
	'auditLogs.actions.schemas.create': WorkOSAuditLogSchemaJson;
	'auditLogs.actions.schemas.list': {
		/** Indicates this is a list response. */
		object?: string | null;
		/** Pagination cursors for navigating between pages of results. */
		list_metadata?: {
			/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
			before?: string | null;
			/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
			after?: string | null;
		} | null;
	} & {
		/** The list of records for the current page. */
		data?: Array<WorkOSAuditLogSchemaJson> | null;
	};
	'auditLogs.events.create': WorkOSAuditLogEventCreateResponse;
	'auditLogs.exports.create': WorkOSAuditLogExportJson;
	'auditLogs.exports.get': WorkOSAuditLogExportJson;
	'auth.challenges.verify': WorkOSAuthenticationChallengeVerifyResponse;
	'auth.factors.challenge.create': WorkOSAuthenticationChallenge;
	'auth.factors.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'auth.factors.enroll.create': WorkOSAuthenticationFactorEnrolled;
	'auth.factors.get': WorkOSAuthenticationFactor;
	'authenticate.create': WorkOSUserlandAuthenticateResponse;
	'authkit.oauth2.complete.create': WorkOSExternalAuthCompleteResponse;
	'authkitOauthResources.create': WorkOSAuthkitOauthResource;
	'authkitOauthResources.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'authkitOauthResources.list': {
		/** Indicates this is a list response. */
		object?: string | null;
		/** Pagination cursors for navigating between pages of results. */
		list_metadata?: {
			/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
			before?: string | null;
			/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
			after?: string | null;
		} | null;
	} & {
		/** The list of records for the current page. */
		data?: Array<WorkOSAuthkitOauthResource> | null;
	};
	'authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignment': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignments': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'authorization.groups.roleAssignments.create': WorkOSGroupRoleAssignment;
	'authorization.groups.roleAssignments.get': WorkOSGroupRoleAssignment;
	'authorization.groups.roleAssignments.list': WorkOSGroupRoleAssignmentList;
	'authorization.groups.roleAssignments.replace': WorkOSGroupRoleAssignmentList;
	'authorization.groups.roleAssignments.update': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'authorization.organizationMemberships.check.create': WorkOSAuthorizationCheck;
	'authorization.organizationMemberships.resources.list': WorkOSAuthorizationResourceList;
	'authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissions': WorkOSAuthorizationPermissionList;
	'authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissionsByExternalId': WorkOSAuthorizationPermissionList;
	'authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleByCriteria': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleById': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'authorization.organizationMemberships.roleAssignments.create': WorkOSUserRoleAssignment;
	'authorization.organizationMemberships.roleAssignments.list': WorkOSUserRoleAssignmentList;
	'authorization.organizationMemberships.roleAssignments.update': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'authorization.organizations.resources.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'authorization.organizations.resources.get': WorkOSAuthorizationResource;
	'authorization.organizations.resources.organizationMemberships.list': WorkOSUserlandUserOrganizationMembershipBaseWithUserList;
	'authorization.organizations.resources.roleAssignments.list': WorkOSUserRoleAssignmentList;
	'authorization.organizations.resources.update': {
		/** Distinguishes the Resource object. */
		object?: string | null;
		/** A human-readable name for the Resource. */
		name?: string | null;
		/** An optional description of the Resource. */
		description?: string | null;
		/** The ID of the organization that owns the resource. */
		organization_id?: string | null;
		/** The ID of the parent resource, if this resource is nested. */
		parent_resource_id?: string | null;
		/** The unique ID of the Resource. */
		id?: string | null;
		/** An identifier you provide to reference the resource in your system. */
		external_id?: string | null;
		/** The slug of the resource type this resource belongs to. */
		resource_type_slug?: string | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	};
	'authorization.organizations.roles.create': {
		/** A unique slug for the role. */
		slug?: string | null;
		/** Distinguishes the role object. */
		object?: string | null;
		/** Unique identifier of the role. */
		id?: string | null;
		/** A descriptive name for the role. */
		name?: string | null;
		/** An optional description of the role. */
		description?: string | null;
		/** Whether the role is scoped to the environment or an organization (custom role). */
		type?: string | null;
		/** The slug of the resource type the role is scoped to. */
		resource_type_slug?: string | null;
		/** The permission slugs assigned to the role. */
		permissions?: Array<string> | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	};
	'authorization.organizations.roles.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'authorization.organizations.roles.get': {
		/** A unique slug for the role. */
		slug?: string | null;
		/** Distinguishes the role object. */
		object?: string | null;
		/** Unique identifier of the role. */
		id?: string | null;
		/** A descriptive name for the role. */
		name?: string | null;
		/** An optional description of the role. */
		description?: string | null;
		/** Whether the role is scoped to the environment or an organization (custom role). */
		type?: string | null;
		/** The slug of the resource type the role is scoped to. */
		resource_type_slug?: string | null;
		/** The permission slugs assigned to the role. */
		permissions?: Array<string> | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	};
	'authorization.organizations.roles.list': WorkOSRoleList;
	'authorization.organizations.roles.permissions.create': {
		/** A unique slug for the role. */
		slug?: string | null;
		/** Distinguishes the role object. */
		object?: string | null;
		/** Unique identifier of the role. */
		id?: string | null;
		/** A descriptive name for the role. */
		name?: string | null;
		/** An optional description of the role. */
		description?: string | null;
		/** Whether the role is scoped to the environment or an organization (custom role). */
		type?: string | null;
		/** The slug of the resource type the role is scoped to. */
		resource_type_slug?: string | null;
		/** The permission slugs assigned to the role. */
		permissions?: Array<string> | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	};
	'authorization.organizations.roles.permissions.delete': WorkOSRole;
	'authorization.organizations.roles.permissions.replace': {
		/** A unique slug for the role. */
		slug?: string | null;
		/** Distinguishes the role object. */
		object?: string | null;
		/** Unique identifier of the role. */
		id?: string | null;
		/** A descriptive name for the role. */
		name?: string | null;
		/** An optional description of the role. */
		description?: string | null;
		/** Whether the role is scoped to the environment or an organization (custom role). */
		type?: string | null;
		/** The slug of the resource type the role is scoped to. */
		resource_type_slug?: string | null;
		/** The permission slugs assigned to the role. */
		permissions?: Array<string> | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	};
	'authorization.organizations.roles.update': {
		/** A unique slug for the role. */
		slug?: string | null;
		/** Distinguishes the role object. */
		object?: string | null;
		/** Unique identifier of the role. */
		id?: string | null;
		/** A descriptive name for the role. */
		name?: string | null;
		/** An optional description of the role. */
		description?: string | null;
		/** Whether the role is scoped to the environment or an organization (custom role). */
		type?: string | null;
		/** The slug of the resource type the role is scoped to. */
		resource_type_slug?: string | null;
		/** The permission slugs assigned to the role. */
		permissions?: Array<string> | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	};
	'authorization.permissions.create': {
		/** Distinguishes the Permission object. */
		object?: string | null;
		/** Unique identifier of the Permission. */
		id?: string | null;
		/** A unique key to reference the permission. Must be lowercase and contain only letters, numbers, hyphens, underscores, colons, periods, and asterisks. */
		slug?: string | null;
		/** A descriptive name for the Permission. */
		name?: string | null;
		/** An optional description of the Permission. */
		description?: string | null;
		/** Whether the permission is a system permission. System permissions are managed by WorkOS and cannot be deleted. */
		system?: boolean | null;
		/** The slug of the resource type associated with the permission. */
		resource_type_slug?: string | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	};
	'authorization.permissions.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'authorization.permissions.get': WorkOSAuthorizationPermission;
	'authorization.permissions.list': WorkOSAuthorizationPermissionList;
	'authorization.permissions.update': WorkOSAuthorizationPermission;
	'authorization.resources.create': {
		/** Distinguishes the Resource object. */
		object?: string | null;
		/** A human-readable name for the Resource. */
		name?: string | null;
		/** An optional description of the Resource. */
		description?: string | null;
		/** The ID of the organization that owns the resource. */
		organization_id?: string | null;
		/** The ID of the parent resource, if this resource is nested. */
		parent_resource_id?: string | null;
		/** The unique ID of the Resource. */
		id?: string | null;
		/** An identifier you provide to reference the resource in your system. */
		external_id?: string | null;
		/** The slug of the resource type this resource belongs to. */
		resource_type_slug?: string | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	};
	'authorization.resources.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'authorization.resources.get': WorkOSAuthorizationResource;
	'authorization.resources.list': WorkOSAuthorizationResourceList;
	'authorization.resources.organizationMemberships.list': WorkOSUserlandUserOrganizationMembershipBaseWithUserList;
	'authorization.resources.roleAssignments.list': WorkOSUserRoleAssignmentList;
	'authorization.resources.update': {
		/** Distinguishes the Resource object. */
		object?: string | null;
		/** A human-readable name for the Resource. */
		name?: string | null;
		/** An optional description of the Resource. */
		description?: string | null;
		/** The ID of the organization that owns the resource. */
		organization_id?: string | null;
		/** The ID of the parent resource, if this resource is nested. */
		parent_resource_id?: string | null;
		/** The unique ID of the Resource. */
		id?: string | null;
		/** An identifier you provide to reference the resource in your system. */
		external_id?: string | null;
		/** The slug of the resource type this resource belongs to. */
		resource_type_slug?: string | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	};
	'authorization.roles.create': {
		/** A unique slug for the role. */
		slug?: string | null;
		/** Distinguishes the role object. */
		object?: string | null;
		/** Unique identifier of the role. */
		id?: string | null;
		/** A descriptive name for the role. */
		name?: string | null;
		/** An optional description of the role. */
		description?: string | null;
		/** Whether the role is scoped to the environment or an organization (custom role). */
		type?: string | null;
		/** The slug of the resource type the role is scoped to. */
		resource_type_slug?: string | null;
		/** The permission slugs assigned to the role. */
		permissions?: Array<string> | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	};
	'authorization.roles.get': WorkOSRole;
	'authorization.roles.list': WorkOSRoleList;
	'authorization.roles.permissions.create': {
		/** A unique slug for the role. */
		slug?: string | null;
		/** Distinguishes the role object. */
		object?: string | null;
		/** Unique identifier of the role. */
		id?: string | null;
		/** A descriptive name for the role. */
		name?: string | null;
		/** An optional description of the role. */
		description?: string | null;
		/** Whether the role is scoped to the environment or an organization (custom role). */
		type?: string | null;
		/** The slug of the resource type the role is scoped to. */
		resource_type_slug?: string | null;
		/** The permission slugs assigned to the role. */
		permissions?: Array<string> | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	};
	'authorization.roles.permissions.replace': {
		/** A unique slug for the role. */
		slug?: string | null;
		/** Distinguishes the role object. */
		object?: string | null;
		/** Unique identifier of the role. */
		id?: string | null;
		/** A descriptive name for the role. */
		name?: string | null;
		/** An optional description of the role. */
		description?: string | null;
		/** Whether the role is scoped to the environment or an organization (custom role). */
		type?: string | null;
		/** The slug of the resource type the role is scoped to. */
		resource_type_slug?: string | null;
		/** The permission slugs assigned to the role. */
		permissions?: Array<string> | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	};
	'authorization.roles.update': {
		/** A unique slug for the role. */
		slug?: string | null;
		/** Distinguishes the role object. */
		object?: string | null;
		/** Unique identifier of the role. */
		id?: string | null;
		/** A descriptive name for the role. */
		name?: string | null;
		/** An optional description of the role. */
		description?: string | null;
		/** Whether the role is scoped to the environment or an organization (custom role). */
		type?: string | null;
		/** The slug of the resource type the role is scoped to. */
		resource_type_slug?: string | null;
		/** The permission slugs assigned to the role. */
		permissions?: Array<string> | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	};
	'client.token.create': WorkOSClientApiTokenResponse;
	'connect.applications.clientSecrets.create': WorkOSNewConnectApplicationSecret;
	'connect.applications.clientSecrets.list': Array<{
		/** Distinguishes the connect application secret object. */
		object?: string | null;
		/** The unique ID of the client secret. */
		id?: string | null;
		/** A hint showing the last few characters of the secret value. */
		secret_hint?: string | null;
		/** The timestamp when the client secret was last used, or null if never used. */
		last_used_at?: string | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	}>;
	'connect.applications.create': WorkOSConnectApplication;
	'connect.applications.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'connect.applications.get': WorkOSConnectApplication;
	'connect.applications.list': WorkOSConnectApplicationList;
	'connect.applications.replace': WorkOSConnectApplication;
	'connect.clientSecrets.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'connections.create': WorkOSConnection;
	'connections.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'connections.get': WorkOSConnection;
	'connections.list': WorkOSConnectionList;
	'connections.samlIdpSigningCerts.create': WorkOSSamlIdpSigningCertificate;
	'connections.samlIdpSigningCerts.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'connections.samlIdpSigningCerts.list': WorkOSSamlIdpSigningCertificateList;
	'connections.samlSpEncryptionCerts.create': WorkOSSamlSpEncryptionCertificate;
	'connections.samlSpEncryptionCerts.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'connections.samlSpEncryptionCerts.list': WorkOSSamlSpEncryptionCertificateList;
	'connections.samlSpSigningCert.create': WorkOSSamlSpSigningCertificate;
	'connections.samlSpSigningCert.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'connections.samlSpSigningCert.get': WorkOSSamlSpSigningCertificate;
	'connections.update': WorkOSConnection;
	'corsOrigins.create': WorkOSCorsOriginResponse;
	'corsOrigins.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'corsOrigins.list': {
		/** Indicates this is a list response. */
		object?: string | null;
		/** Pagination cursors for navigating between pages of results. */
		list_metadata?: {
			/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
			before?: string | null;
			/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
			after?: string | null;
		} | null;
	} & {
		/** The list of records for the current page. */
		data?: Array<WorkOSCorsOriginResponse> | null;
	};
	'dataIntegrations.apiKey.create': WorkOSConnectedAccount;
	'dataIntegrations.apiKey.replace': WorkOSConnectedAccount;
	'dataIntegrations.authorize.create': WorkOSDataIntegrationAuthorizeUrlResponse;
	'dataIntegrations.clientCredentials.create': WorkOSConnectedAccount;
	'dataIntegrations.clientCredentials.replace': WorkOSConnectedAccount;
	'dataIntegrations.create': WorkOSDataIntegration;
	'dataIntegrations.credentials.create': WorkOSDataIntegrationCredentialsResponse;
	'dataIntegrations.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'dataIntegrations.finish.create': WorkOSDataIntegrationFinishConnectionResponse;
	'dataIntegrations.get': WorkOSDataIntegration;
	'dataIntegrations.list': WorkOSDataIntegrationList;
	'dataIntegrations.organization.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'dataIntegrations.organization.get': WorkOSDataIntegration;
	'dataIntegrations.organization.replace': WorkOSDataIntegration;
	'dataIntegrations.replace': WorkOSDataIntegration;
	'dataIntegrations.token.create': WorkOSDataIntegrationAccessTokenResponse;
	'directories.delete':
		| WorkOSJsonValue
		| {
				/** WorkOS accepted the call; it answered with no body. */ success: true;
		  };
	'directories.get': WorkOSDirectory;
	'directories.groups.get': WorkOSDirectoryGroup;
	'directories.groups.list': {
		/** Indicates this is a list response. */
		object?: string | null;
		/** Pagination cursors for navigating between pages of results. */
		list_metadata?: {
			/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
			before?: string | null;
			/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
			after?: string | null;
		} | null;
	} & {
		/** The list of records for the current page. */
		data?: Array<WorkOSDirectoryGroup> | null;
	};
	'directories.list': WorkOSDirectoryList;
	'directories.sync.create': WorkOSDirectorySyncResponse;
	'directories.users.get': WorkOSDirectoryUser;
	'directories.users.list': {
		/** Indicates this is a list response. */
		object?: string | null;
		/** Pagination cursors for navigating between pages of results. */
		list_metadata?: {
			/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
			before?: string | null;
			/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
			after?: string | null;
		} | null;
	} & {
		/** The list of records for the current page. */
		data?: Array<WorkOSDirectoryUser> | null;
	};
	'emailVerification.get': WorkOSEmailVerification;
	'events.list': WorkOSEventList;
	'featureFlags.disable.replace': {
		/** Distinguishes the Feature Flag object. */
		object?: string | null;
		/** Unique identifier of the Feature Flag. */
		id?: string | null;
		/** A unique key to reference the Feature Flag. */
		slug?: string | null;
		/** A descriptive name for the Feature Flag. This field does not need to be unique. */
		name?: string | null;
		/** A description for the Feature Flag. */
		description?: string | null;
		/** The owner of the Feature Flag. */
		owner?: {
			/** The email address of the flag owner. */
			email?: string | null;
			/** The first name of the flag owner. */
			first_name?: string | null;
			/** The last name of the flag owner. */
			last_name?: string | null;
		} | null;
		/** Labels assigned to the Feature Flag for categorizing and filtering. */
		tags?: Array<string> | null;
		/** Specifies whether the Feature Flag is active for the current environment. */
		enabled?: boolean | null;
		/** The value returned for users and organizations who don't match any configured targeting rules. */
		default_value?: boolean | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	};
	'featureFlags.enable.replace': {
		/** Distinguishes the Feature Flag object. */
		object?: string | null;
		/** Unique identifier of the Feature Flag. */
		id?: string | null;
		/** A unique key to reference the Feature Flag. */
		slug?: string | null;
		/** A descriptive name for the Feature Flag. This field does not need to be unique. */
		name?: string | null;
		/** A description for the Feature Flag. */
		description?: string | null;
		/** The owner of the Feature Flag. */
		owner?: {
			/** The email address of the flag owner. */
			email?: string | null;
			/** The first name of the flag owner. */
			first_name?: string | null;
			/** The last name of the flag owner. */
			last_name?: string | null;
		} | null;
		/** Labels assigned to the Feature Flag for categorizing and filtering. */
		tags?: Array<string> | null;
		/** Specifies whether the Feature Flag is active for the current environment. */
		enabled?: boolean | null;
		/** The value returned for users and organizations who don't match any configured targeting rules. */
		default_value?: boolean | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	};
	'featureFlags.get': WorkOSFlag;
	'featureFlags.list': WorkOSFlagList;
	'featureFlags.targets.create': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'featureFlags.targets.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'invitations.accept.create': {
		/** Distinguishes the invitation object. */
		object?: string | null;
		/** The unique ID of the invitation. */
		id?: string | null;
		/** The email address of the recipient. */
		email?: string | null;
		/** The state of the invitation. */
		state?: string | null;
		/** The timestamp when the invitation was accepted, or null if not yet accepted. */
		accepted_at?: string | null;
		/** The timestamp when the invitation was revoked, or null if not revoked. */
		revoked_at?: string | null;
		/** The timestamp when the invitation expires. */
		expires_at?: string | null;
		/** The ID of the [organization](/reference/organization) that the recipient will join. */
		organization_id?: string | null;
		/** The ID of the user who invited the recipient, if provided. */
		inviter_user_id?: string | null;
		/** The ID of the user who accepted the invitation, once accepted. */
		accepted_user_id?: string | null;
		/** Slug of the role the invitee will be assigned on acceptance. Reflects the current role on the invitee's organization membership. null when the invitation has no associated organization. */
		role_slug?: string | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
		/** The token used to accept the invitation. */
		token?: string | null;
		/** The URL where the recipient can accept the invitation. */
		accept_invitation_url?: string | null;
	};
	'invitations.byToken.get': WorkOSUserlandUserInvite;
	'invitations.create': WorkOSUserlandUserInvite;
	'invitations.get': WorkOSUserlandUserInvite;
	'invitations.list': WorkOSUserlandUserInviteList;
	'invitations.resend.create': WorkOSUserlandUserInvite;
	'invitations.revoke': {
		/** Distinguishes the invitation object. */
		object?: string | null;
		/** The unique ID of the invitation. */
		id?: string | null;
		/** The email address of the recipient. */
		email?: string | null;
		/** The state of the invitation. */
		state?: string | null;
		/** The timestamp when the invitation was accepted, or null if not yet accepted. */
		accepted_at?: string | null;
		/** The timestamp when the invitation was revoked, or null if not revoked. */
		revoked_at?: string | null;
		/** The timestamp when the invitation expires. */
		expires_at?: string | null;
		/** The ID of the [organization](/reference/organization) that the recipient will join. */
		organization_id?: string | null;
		/** The ID of the user who invited the recipient, if provided. */
		inviter_user_id?: string | null;
		/** The ID of the user who accepted the invitation, once accepted. */
		accepted_user_id?: string | null;
		/** Slug of the role the invitee will be assigned on acceptance. Reflects the current role on the invitee's organization membership. null when the invitation has no associated organization. */
		role_slug?: string | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
		/** The token used to accept the invitation. */
		token?: string | null;
		/** The URL where the recipient can accept the invitation. */
		accept_invitation_url?: string | null;
	};
	'jwtTemplate.list': WorkOSJwtTemplate;
	'jwtTemplate.replace': WorkOSJwtTemplate;
	'logoutUris.create': WorkOSLogoutUri;
	'logoutUris.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'logoutUris.list': {
		/** Indicates this is a list response. */
		object?: string | null;
		/** Pagination cursors for navigating between pages of results. */
		list_metadata?: {
			/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
			before?: string | null;
			/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
			after?: string | null;
		} | null;
	} & {
		/** The list of records for the current page. */
		data?: Array<WorkOSLogoutUri> | null;
	};
	'magicAuth.create': WorkOSMagicAuth & {
		/** The ID of the Radar authentication attempt created for this request when Radar is enabled. Pass this value to the authenticate endpoint to associate the subsequent authentication with this Radar attempt. */
		radar_auth_attempt_id?: string | null;
	};
	'magicAuth.get': WorkOSMagicAuth;
	'organizationDomains.create': {
		/** Distinguishes the organization domain object. */
		object?: string | null;
		/** Unique identifier of the organization domain. */
		id?: string | null;
		/** ID of the parent Organization. */
		organization_id?: string | null;
		/** Domain for the organization domain. */
		domain?: string | null;
		/** Verification state of the domain. */
		state?: string | null;
		/** The prefix used in DNS verification. */
		verification_prefix?: string | null;
		/** Validation token to be used in DNS TXT record. */
		verification_token?: string | null;
		/** Strategy used to verify the domain. */
		verification_strategy?: string | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
	};
	'organizationDomains.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'organizationDomains.get': WorkOSOrganizationDomainStandAlone;
	'organizationDomains.verify': WorkOSOrganizationDomainStandAlone;
	'organizationMemberships.create': {
		/** Distinguishes the organization membership object. */
		object?: string | null;
		/** The unique ID of the organization membership. */
		id?: string | null;
		/** The ID of the user. */
		user_id?: string | null;
		/** The ID of the organization which the user belongs to. */
		organization_id?: string | null;
		/** The status of the organization membership. One of `active`, `inactive`, or `pending`. */
		status?: string | null;
		/** Whether this organization membership is managed by a directory sync connection. */
		directory_managed?: boolean | null;
		/** The name of the organization which the user belongs to. */
		organization_name?: string | null;
		/** An object containing IdP-sourced attributes from the linked [Directory User](/reference/directory-sync/directory-user) or [SSO Profile](/reference/sso/profile). Directory User attributes take precedence when both are linked. */
		custom_attributes?: Record<string, WorkOSJsonValue> | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
		/** The primary role assigned to the user within the organization. */
		role?: WorkOSSlimRole | null;
		/** The list of roles assigned to the user within the organization. */
		roles?: Array<WorkOSSlimRole> | null;
		/** The user that belongs to the organization through this membership. */
		user?: WorkOSUserlandUser | null;
	};
	'organizationMemberships.deactivate.replace': {
		/** Distinguishes the organization membership object. */
		object?: string | null;
		/** The unique ID of the organization membership. */
		id?: string | null;
		/** The ID of the user. */
		user_id?: string | null;
		/** The ID of the organization which the user belongs to. */
		organization_id?: string | null;
		/** The status of the organization membership. One of `active`, `inactive`, or `pending`. */
		status?: string | null;
		/** Whether this organization membership is managed by a directory sync connection. */
		directory_managed?: boolean | null;
		/** The name of the organization which the user belongs to. */
		organization_name?: string | null;
		/** An object containing IdP-sourced attributes from the linked [Directory User](/reference/directory-sync/directory-user) or [SSO Profile](/reference/sso/profile). Directory User attributes take precedence when both are linked. */
		custom_attributes?: Record<string, WorkOSJsonValue> | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
		/** The primary role assigned to the user within the organization. */
		role?: WorkOSSlimRole | null;
		/** The list of roles assigned to the user within the organization. */
		roles?: Array<WorkOSSlimRole> | null;
		/** The user that belongs to the organization through this membership. */
		user?: WorkOSUserlandUser | null;
	};
	'organizationMemberships.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'organizationMemberships.get': WorkOSUserlandUserOrganizationMembership;
	'organizationMemberships.groups.list': WorkOSGroupList;
	'organizationMemberships.list': WorkOSUserlandUserOrganizationMembershipList;
	'organizationMemberships.reactivate.replace': WorkOSUserlandUserOrganizationMembership;
	'organizationMemberships.replace': WorkOSUserlandUserOrganizationMembership;
	'organizations.apiKeys.create': WorkOSOrganizationApiKeyWithValue;
	'organizations.apiKeys.list': WorkOSOrganizationApiKeyList;
	'organizations.auditLogConfiguration.get': WorkOSAuditLogConfiguration;
	'organizations.auditLogsRetention.get': WorkOSAuditLogsRetentionJson;
	'organizations.auditLogsRetention.replace': WorkOSAuditLogsRetentionJson;
	'organizations.authorizedApplications.list': WorkOSOrganizationAuthorizedConnectApplicationList;
	'organizations.connectedAccounts.create': WorkOSConnectedAccount;
	'organizations.connectedAccounts.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.connectedAccounts.get': WorkOSConnectedAccount;
	'organizations.connectedAccounts.replace': WorkOSConnectedAccount;
	'organizations.create': WorkOSOrganization;
	'organizations.dataIntegrationConfigurations.list': WorkOSDataIntegrationConfigurationListResponse;
	'organizations.dataIntegrationConfigurations.replace': WorkOSDataIntegrationConfigurationResponse;
	'organizations.dataProviders.list': WorkOSDataIntegrationsListResponse;
	'organizations.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.externalId.get': WorkOSOrganization;
	'organizations.featureFlags.list': WorkOSFlagList;
	'organizations.get': WorkOSOrganization;
	'organizations.groups.create': WorkOSGroup;
	'organizations.groups.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.groups.get': WorkOSGroup;
	'organizations.groups.list': WorkOSGroupList;
	'organizations.groups.organizationMemberships.create': WorkOSGroup;
	'organizations.groups.organizationMemberships.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.groups.organizationMemberships.list': WorkOSUserlandUserOrganizationMembershipBaseList;
	'organizations.groups.organizationMemberships.update': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.groups.update': WorkOSGroup;
	'organizations.issuerTrusts.create': WorkOSIssuerTrust;
	'organizations.issuerTrusts.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.issuerTrusts.get': WorkOSIssuerTrust;
	'organizations.issuerTrusts.list': WorkOSIssuerTrustList;
	'organizations.issuerTrusts.update': WorkOSIssuerTrust;
	'organizations.itContacts.create': WorkOSItContact;
	'organizations.itContacts.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.itContacts.invite.create': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.itContacts.list': WorkOSItContactList;
	'organizations.itContacts.revoke': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.list': WorkOSOrganizationList;
	'organizations.replace': WorkOSOrganization;
	'passwordReset.confirm.create': WorkOSResetPasswordResponse;
	'passwordReset.create': WorkOSPasswordReset;
	'passwordReset.get': WorkOSPasswordReset;
	'platform.teams.create': WorkOSTeam;
	'platform.teams.get': WorkOSTeam;
	'portal.generateLink.create': WorkOSPortalLinkResponse;
	'portal.revokeLink.create': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'protectedResources.agentBlueprints.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'protectedResources.agentBlueprints.replace': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'protectedResources.create': WorkOSProtectedResource;
	'protectedResources.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'protectedResources.get': WorkOSProtectedResource;
	'protectedResources.indicators.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'protectedResources.indicators.list': {
		/** Indicates this is a list response. */
		object?: string | null;
		/** Pagination cursors for navigating between pages of results. */
		list_metadata?: {
			/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
			before?: string | null;
			/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
			after?: string | null;
		} | null;
	} & {
		/** The list of records for the current page. */
		data?: Array<WorkOSAuthkitOauthResource> | null;
	};
	'protectedResources.indicators.replace': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'protectedResources.list': WorkOSProtectedResourceList;
	'protectedResources.permissions.create': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'protectedResources.permissions.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'protectedResources.permissions.list': WorkOSProtectedResourcePermissionList;
	'protectedResources.permissions.replace': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'protectedResources.update': WorkOSProtectedResource;
	'radar.attempts.create': WorkOSRadarStandaloneResponse;
	'radar.attempts.replace': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'radar.detections.get': WorkOSRadarDetection;
	'radar.lists.create':
		| WorkOSRadarListEntryAlreadyPresentResponse
		| {
				/** WorkOS accepted the call; it answered with no body. */ success: true;
		  };
	'radar.lists.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'radarChallenges.create': WorkOSSendRadarSmsChallengeResponse;
	'radarChallenges.get': WorkOSRadarChallenge;
	'redirectUris.create': WorkOSRedirectUri;
	'redirectUris.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'redirectUris.get': WorkOSRedirectUri;
	'redirectUris.list': {
		/** Indicates this is a list response. */
		object?: string | null;
		/** Pagination cursors for navigating between pages of results. */
		list_metadata?: {
			/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
			before?: string | null;
			/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
			after?: string | null;
		} | null;
	} & {
		/** The list of records for the current page. */
		data?: Array<WorkOSRedirectUri> | null;
	};
	'redirectUris.update': WorkOSRedirectUri;
	'sessions.revoke': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'sso.logout.authorize.create':
		| WorkOSSsoLogoutAuthorizeResponse
		| {
				/** WorkOS accepted the call; it answered with no body. */ success: true;
		  };
	'users.apiKeys.create': WorkOSUserApiKeyWithValue;
	'users.apiKeys.list': WorkOSUserApiKeyList;
	'users.authFactors.create': WorkOSUserlandUserAuthenticationFactorEnrollResponse;
	'users.authFactors.list': WorkOSUserlandUserAuthenticationFactorList;
	'users.authorizedApplications.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'users.authorizedApplications.list': WorkOSAuthorizedConnectApplicationList;
	'users.connectedAccounts.create': WorkOSConnectedAccount;
	'users.connectedAccounts.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'users.connectedAccounts.get': WorkOSConnectedAccount;
	'users.connectedAccounts.replace': WorkOSConnectedAccount;
	'users.create': WorkOSUserlandUser & {
		/** The ID of the Radar authentication attempt created for this request when Radar is enabled. Pass this value to the authenticate endpoint to associate the subsequent authentication with this Radar attempt. */
		radar_auth_attempt_id?: string | null;
	};
	'users.dataProviders.list': WorkOSDataIntegrationsListResponse;
	'users.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'users.emailChange.confirm.create': {
		/** Distinguishes the email change confirmation object. */
		object?: string | null;
		/** The user object. */
		user?: {
			/** Distinguishes the user object. */
			object?: string | null;
			/** The unique ID of the user. */
			id?: string | null;
			/** The first name of the user. */
			first_name?: string | null;
			/** The last name of the user. */
			last_name?: string | null;
			/** The user's full name. */
			name?: string | null;
			/** A URL reference to an image representing the user. */
			profile_picture_url?: string | null;
			/** The email address of the user. */
			email?: string | null;
			/** Whether the user's email has been verified. */
			email_verified?: boolean | null;
			/** The external ID of the user. */
			external_id?: string | null;
			/** Object containing metadata key/value pairs associated with the user. */
			metadata?: { [key: string]: string } | null;
			/** The timestamp when the user last signed in. */
			last_sign_in_at?: string | null;
			/** The user's preferred locale. */
			locale?: string | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			/** An ISO 8601 timestamp. */
			updated_at?: string | null;
		} | null;
	};
	'users.emailChange.send': WorkOSEmailChange;
	'users.emailVerification.confirm.create': WorkOSVerifyEmailResponse;
	'users.emailVerification.send': WorkOSSendVerificationEmailResponse;
	'users.externalId.get': WorkOSUserlandUser;
	'users.featureFlags.list': WorkOSFlagList;
	'users.get': WorkOSUserlandUser;
	'users.identities.userlandUserIdentitiesControllerGet': Array<{
		/** The unique ID of the user in the external identity provider. */
		idp_id?: string | null;
		/** The type of the identity. */
		type?: string | null;
		/** The type of OAuth provider for the identity. */
		provider?: string | null;
	}>;
	'users.identities.userlandUserIdentitiesControllerGetByIdentity': WorkOSUserlandUser;
	'users.list': WorkOSUserlandUserList;
	'users.sessions.list': {
		/** Indicates this is a list response. */
		object?: string | null;
		/** Pagination cursors for navigating between pages of results. */
		list_metadata?: {
			/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
			before?: string | null;
			/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
			after?: string | null;
		} | null;
	} & {
		/** The list of records for the current page. */
		data?: Array<{
			/** Distinguishes the session object. */
			object?: string | null;
			/** The unique ID of the session. */
			id?: string | null;
			/** Information about the impersonator if this session was created via impersonation. */
			impersonator?: {
				/** The email address of the WorkOS Dashboard user who is impersonating the user. */
				email?: string | null;
				/** The justification the impersonator gave for impersonating the user. */
				reason?: string | null;
			} | null;
			/** The IP address from which the session was created. */
			ip_address?: string | null;
			/** The ID of the organization this session is associated with. */
			organization_id?: string | null;
			/** The user agent string from the device that created the session. */
			user_agent?: string | null;
			/** The ID of the user this session belongs to. */
			user_id?: string | null;
			/** The authentication method used to create this session. */
			auth_method?: string | null;
			/** The current status of the session. */
			status?: string | null;
			/** The timestamp when the session expires. */
			expires_at?: string | null;
			/** The timestamp when the session ended. */
			ended_at?: string | null;
			/** An ISO 8601 timestamp. */
			created_at?: string | null;
			/** An ISO 8601 timestamp. */
			updated_at?: string | null;
		}> | null;
	};
	'users.update': WorkOSUserlandUser;
	'vault.v1.keys.dataKey.create': WorkOSCreateDataKeyResponse;
	'vault.v1.keys.decrypt.create': WorkOSDecryptResponse;
	'vault.v1.keys.delete': WorkOSDeleteVaultKeyResponse;
	'vault.v1.keys.get': WorkOSVaultKey;
	'vault.v1.keys.list': WorkOSVaultKeyListResponse;
	'vault.v1.keys.metadata.replace': WorkOSVaultKeyMetadataResponse;
	'vault.v1.keys.rekey.create': WorkOSCreateDataKeyResponse;
	'vault.v1.keys.replace': WorkOSUpdateVaultKeyResponse;
	'vault.v1.kv.create': WorkOSObjectMetadata;
	'vault.v1.kv.delete': WorkOSDeleteObjectResponse;
	'vault.v1.kv.get': WorkOSObject;
	'vault.v1.kv.list': WorkOSObjectListResponse;
	'vault.v1.kv.metadata.get': WorkOSObjectWithoutValue;
	'vault.v1.kv.name.get': WorkOSObject;
	'vault.v1.kv.replace': WorkOSObjectWithoutValue;
	'vault.v1.kv.versions.list': WorkOSVersionListResponse;
	'waitlistEntries.approve.create': {
		/** The unique ID of the waitlist entry. */
		id?: string | null;
		/** The email address of the user on the waitlist. */
		email?: string | null;
		/** The state of the waitlist entry. */
		state?: string | null;
		/** The timestamp when the entry was approved, or null if not yet approved. */
		approved_at?: string | null;
		/** Additional fields submitted when the user joined the waitlist. Values are user-provided — treat them as untrusted input when rendering or exporting. */
		additional_fields?: { [key: string]: string } | null;
		/** The unique ID of the waitlist the entry belongs to. */
		waitlist_id?: string | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
		/** Distinguishes the Waitlist Entry object. */
		object?: string | null;
	};
	'waitlistEntries.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'waitlistEntries.deny.create': {
		/** The unique ID of the waitlist entry. */
		id?: string | null;
		/** The email address of the user on the waitlist. */
		email?: string | null;
		/** The state of the waitlist entry. */
		state?: string | null;
		/** The timestamp when the entry was approved, or null if not yet approved. */
		approved_at?: string | null;
		/** Additional fields submitted when the user joined the waitlist. Values are user-provided — treat them as untrusted input when rendering or exporting. */
		additional_fields?: { [key: string]: string } | null;
		/** The unique ID of the waitlist the entry belongs to. */
		waitlist_id?: string | null;
		/** An ISO 8601 timestamp. */
		created_at?: string | null;
		/** An ISO 8601 timestamp. */
		updated_at?: string | null;
		/** Distinguishes the Waitlist Entry object. */
		object?: string | null;
	};
	'waitlists.entries.create': WorkOSWaitlistEntry;
	'waitlists.entries.list': {
		/** Indicates this is a list response. */
		object?: string | null;
		/** Pagination cursors for navigating between pages of results. */
		list_metadata?: {
			/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
			before?: string | null;
			/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
			after?: string | null;
		} | null;
	} & {
		/** The list of records for the current page. */
		data?: Array<WorkOSWaitlistEntry> | null;
	};
	'waitlists.get': WorkOSWaitlist;
	'waitlists.list': {
		/** Indicates this is a list response. */
		object?: string | null;
		/** The list of records for the current page. */
		data?: Array<WorkOSWaitlist> | null;
		/** Pagination cursors for navigating between pages of results. */
		list_metadata?: {
			/** An object ID that defines your place in the list. When the ID is not present, you are at the start of the list. */
			before?: string | null;
			/** An object ID that defines your place in the list. When the ID is not present, you are at the end of the list. */
			after?: string | null;
		} | null;
	};
	'webhookEndpoints.create': WorkOSWebhookEndpointJson;
	'webhookEndpoints.delete': {
		/** WorkOS accepted the call; it answered with no body. */
		success: true;
	};
	'webhookEndpoints.get': WorkOSWebhookEndpointJson;
	'webhookEndpoints.list': WorkOSWebhookEndpointList;
	'webhookEndpoints.update': WorkOSWebhookEndpointJson;
	'widgets.token.create': WorkOSWidgetSessionTokenResponse;
};
