// Generated from MicrosoftEntraId's OpenAPI spec (https://github.com/microsoftgraph/msgraph-metadata/blob/060cc9c14be4c609042c96681794009353d936a6/openapi/v1.0/openapi.yaml,
// fetched 2026-12-08); microsoftentraid-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type MicrosoftEntraIdJsonValue =
	| null
	| boolean
	| number
	| string
	| MicrosoftEntraIdJsonValue[]
	| { [key: string]: MicrosoftEntraIdJsonValue | undefined };

export const MICROSOFTENTRAID_OPERATION_IDS = [
	'applications.addOwner',
	'applications.create',
	'applications.delete',
	'applications.delta',
	'applications.get',
	'applications.list',
	'applications.listOwners',
	'applications.removeOwner',
	'applications.update',
	'conditionalAccessPolicies.create',
	'conditionalAccessPolicies.delete',
	'conditionalAccessPolicies.get',
	'conditionalAccessPolicies.list',
	'conditionalAccessPolicies.update',
	'directoryRoles.activate',
	'directoryRoles.addMember',
	'directoryRoles.delta',
	'directoryRoles.get',
	'directoryRoles.list',
	'directoryRoles.listMembers',
	'directoryRoles.removeMember',
	'groups.addMember',
	'groups.addOwner',
	'groups.create',
	'groups.delete',
	'groups.delta',
	'groups.get',
	'groups.list',
	'groups.listMembers',
	'groups.listMemberships',
	'groups.listOwners',
	'groups.listTransitiveMembers',
	'groups.listTransitiveMemberships',
	'groups.removeMember',
	'groups.removeOwner',
	'groups.update',
	'servicePrincipals.addOwner',
	'servicePrincipals.create',
	'servicePrincipals.delete',
	'servicePrincipals.delta',
	'servicePrincipals.get',
	'servicePrincipals.list',
	'servicePrincipals.listMemberships',
	'servicePrincipals.listOwners',
	'servicePrincipals.listTransitiveMemberships',
	'servicePrincipals.removeOwner',
	'servicePrincipals.update',
	'users.create',
	'users.delete',
	'users.delta',
	'users.get',
	'users.list',
	'users.listMemberships',
	'users.listTransitiveMemberships',
	'users.update',
] as const;

export type MicrosoftEntraIdOperationId =
	(typeof MICROSOFTENTRAID_OPERATION_IDS)[number];

export type MicrosoftEntraIdMicrosoftGraphApiApplicationInput = {
	/** When true, allows an application to use claims mapping without specifying a custom signing key. */
	acceptMappedClaims?: boolean | null;
	/** Used for bundling consent if you have a solution that contains two parts: a client app and a custom web API app. If you set the appID of the client app to this value, the user only consents once to the client app. Microsoft Entra ID knows that consenting to the client means implicitly consenting… */
	knownClientApplications?: Array<string | null>;
	/** The definition of the delegated permissions exposed by the web API represented by this application registration. These delegated permissions may be requested by a client application, and may be granted by users or administrators during consent. Delegated permissions are sometimes referred to as… */
	oauth2PermissionScopes?: Array<MicrosoftEntraIdMicrosoftGraphPermissionScopeInput>;
	/** Lists the client applications that are preauthorized with the specified delegated permissions to access this application's APIs. Users aren't required to consent to any preauthorized application (for the permissions specified). However, any other permissions not listed in… */
	preAuthorizedApplications?: Array<MicrosoftEntraIdMicrosoftGraphPreAuthorizedApplicationInput>;
	/** Specifies the access token version expected by this resource. This changes the version and format of the JWT produced independent of the endpoint or client used to request the access token. The endpoint used, v1.0 or v2.0, is chosen by the client and only impacts the version of id_tokens.… */
	requestedAccessTokenVersion?: number | null;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphAppRoleInput = {
	/** Specifies whether this app role can be assigned to users and groups (by setting to ['User']), to other application's (by setting to ['Application'], or both (by setting to ['User', 'Application']). App roles supporting assignment to other applications' service principals are also known as… */
	allowedMemberTypes?: Array<string>;
	/** The description for the app role. This is displayed when the app role is being assigned and, if the app role functions as an application permission, during consent experiences. */
	description?: string | null;
	/** Display name for the permission that appears in the app role assignment and consent experiences. */
	displayName?: string | null;
	/** Unique role identifier inside the appRoles collection. When creating a new app role, a new GUID identifier must be provided. */
	id?: string;
	/** When creating or updating an app role, this must be set to true (which is the default). To delete a role, this must first be set to false. At that point, in a subsequent call, this role may be removed. */
	isEnabled?: boolean;
	/** Specifies if the app role is defined on the application object or on the servicePrincipal entity. Must not be included in any POST or PATCH requests. Read-only. */
	origin?: string | null;
	/** Specifies the value to include in the roles claim in ID tokens and access tokens authenticating an assigned user or service principal. Must not exceed 120 characters in length. Allowed characters are : ! # $ % & ' ( ) * + , - . / : ; = ? @ [ ] ^ + _ { } ~, and characters in the ranges 0-9, A-Z… */
	value?: string | null;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphApplicationEnforcedRestrictionsSessionControlInput =
	MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControlInput & {
		'@odata.type'?: string;
	};

export type MicrosoftEntraIdMicrosoftGraphAuthenticationCombinationConfigurationInput =
	MicrosoftEntraIdMicrosoftGraphEntityInput & {
		/** Which authentication method combinations this configuration applies to. Must be an allowedCombinations object, part of the authenticationStrengthPolicy. The only possible value for fido2combinationConfigurations is 'fido2'. */
		appliesToCombinations?: Array<MicrosoftEntraIdMicrosoftGraphAuthenticationMethodModesInput>;
		'@odata.type'?: string;
	};

export type MicrosoftEntraIdMicrosoftGraphAuthenticationMethodModesInput =
	| 'password'
	| 'voice'
	| 'hardwareOath'
	| 'softwareOath'
	| 'sms'
	| 'fido2'
	| 'windowsHelloForBusiness'
	| 'microsoftAuthenticatorPush'
	| 'deviceBasedPush'
	| 'temporaryAccessPassOneTime'
	| 'temporaryAccessPassMultiUse'
	| 'email'
	| 'x509CertificateSingleFactor'
	| 'x509CertificateMultiFactor'
	| 'federatedSingleFactor'
	| 'federatedMultiFactor'
	| 'unknownFutureValue'
	| 'qrCodePin';

export type MicrosoftEntraIdMicrosoftGraphAuthenticationStrengthPolicyInput =
	MicrosoftEntraIdMicrosoftGraphEntityInput & {
		/** A collection of authentication method modes that are required be used to satify this authentication strength. */
		allowedCombinations?: Array<MicrosoftEntraIdMicrosoftGraphAuthenticationMethodModesInput>;
		/** The datetime when this policy was created. */
		createdDateTime?: string;
		/** The human-readable description of this policy. */
		description?: string | null;
		/** The human-readable display name of this policy. Supports $filter (eq, ne, not , and in). */
		displayName?: string;
		/** The datetime when this policy was last modified. */
		modifiedDateTime?: string;
		policyType?: MicrosoftEntraIdMicrosoftGraphAuthenticationStrengthPolicyTypeInput;
		requirementsSatisfied?: MicrosoftEntraIdMicrosoftGraphAuthenticationStrengthRequirementsInput;
		/** Settings that may be used to require specific types or instances of an authentication method to be used when authenticating with a specified combination of authentication methods. */
		combinationConfigurations?: Array<MicrosoftEntraIdMicrosoftGraphAuthenticationCombinationConfigurationInput>;
		'@odata.type'?: string;
	};

export type MicrosoftEntraIdMicrosoftGraphAuthenticationStrengthPolicyTypeInput =
	| 'builtIn'
	| 'custom'
	| 'unknownFutureValue';

export type MicrosoftEntraIdMicrosoftGraphAuthenticationStrengthRequirementsInput =
	| 'none'
	| 'mfa'
	| 'unknownFutureValue';

export type MicrosoftEntraIdMicrosoftGraphCloudAppSecuritySessionControlInput =
	MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControlInput & {
		/** The possible values are: mcasConfigured, monitorOnly, blockDownloads, unknownFutureValue. For more information, see Deploy Conditional Access App Control for featured apps. */
		cloudAppSecurityType?:
			| MicrosoftEntraIdMicrosoftGraphCloudAppSecuritySessionControlTypeInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		'@odata.type'?: string;
	};

export type MicrosoftEntraIdMicrosoftGraphCloudAppSecuritySessionControlTypeInput =
	| 'mcasConfigured'
	| 'monitorOnly'
	| 'blockDownloads'
	| 'unknownFutureValue';

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessApplicationsInput = {
	/** Filter that defines the dynamic-application-syntax rule to include/exclude cloud applications. A filter can use custom security attributes to include/exclude applications. */
	applicationFilter?:
		| MicrosoftEntraIdMicrosoftGraphConditionalAccessFilterInput
		| Record<string, MicrosoftEntraIdJsonValue>
		| null;
	/** Can be one of the following: The list of client IDs (appId) explicitly excluded from the policy. Office365 - For the list of apps included in Office365, see Apps included in Conditional Access Office 365 app suite MicrosoftAdminPortals - For more information, see Conditional Access Target… */
	excludeApplications?: Array<string>;
	/** Can be one of the following: The list of client IDs (appId) the policy applies to, unless explicitly excluded (in excludeApplications) All Office365 - For the list of apps included in Office365, see Apps included in Conditional Access Office 365 app suite MicrosoftAdminPortals - For more… */
	includeApplications?: Array<string>;
	includeAuthenticationContextClassReferences?: Array<string>;
	/** User actions to include. Supported values are urn:user:registersecurityinfo and urn:user:registerdevice */
	includeUserActions?: Array<string>;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessAuthenticationFlowsInput =
	{
		transferMethods?: MicrosoftEntraIdMicrosoftGraphConditionalAccessTransferMethodsInput;
		'@odata.type'?: string;
	};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessClientAppInput =
	| 'all'
	| 'browser'
	| 'mobileAppsAndDesktopClients'
	| 'exchangeActiveSync'
	| 'easSupported'
	| 'other'
	| 'unknownFutureValue';

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessClientApplicationsInput =
	{
		/** Service principal IDs excluded from the policy scope. */
		excludeServicePrincipals?: Array<string>;
		/** Service principal IDs included in the policy scope, or ServicePrincipalsInMyTenant. */
		includeServicePrincipals?: Array<string>;
		/** Filter that defines the dynamic-servicePrincipal-syntax rule to include/exclude service principals. A filter can use custom security attributes to include/exclude service principals. */
		servicePrincipalFilter?:
			| MicrosoftEntraIdMicrosoftGraphConditionalAccessFilterInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		'@odata.type'?: string;
	};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessConditionSetInput = {
	/** Applications and user actions included in and excluded from the policy. Required. */
	applications?:
		| MicrosoftEntraIdMicrosoftGraphConditionalAccessApplicationsInput
		| Record<string, MicrosoftEntraIdJsonValue>
		| null;
	/** Authentication flows included in the policy scope. */
	authenticationFlows?:
		| MicrosoftEntraIdMicrosoftGraphConditionalAccessAuthenticationFlowsInput
		| Record<string, MicrosoftEntraIdJsonValue>
		| null;
	/** Client applications (service principals and workload identities) included in and excluded from the policy. Either users or clientApplications is required. */
	clientApplications?:
		| MicrosoftEntraIdMicrosoftGraphConditionalAccessClientApplicationsInput
		| Record<string, MicrosoftEntraIdJsonValue>
		| null;
	/** Client application types included in the policy. The possible values are: all, browser, mobileAppsAndDesktopClients, exchangeActiveSync, easSupported, other. Required. The easUnsupported enumeration member will be deprecated in favor of exchangeActiveSync, which includes EAS supported and… */
	clientAppTypes?: Array<MicrosoftEntraIdMicrosoftGraphConditionalAccessClientAppInput>;
	/** Devices in the policy. */
	devices?:
		| MicrosoftEntraIdMicrosoftGraphConditionalAccessDevicesInput
		| Record<string, MicrosoftEntraIdJsonValue>
		| null;
	/** Insider risk levels included in the policy. The possible values are: minor, moderate, elevated, unknownFutureValue. */
	insiderRiskLevels?:
		| MicrosoftEntraIdMicrosoftGraphConditionalAccessInsiderRiskLevelsInput
		| Record<string, MicrosoftEntraIdJsonValue>
		| null;
	/** Locations included in and excluded from the policy. */
	locations?:
		| MicrosoftEntraIdMicrosoftGraphConditionalAccessLocationsInput
		| Record<string, MicrosoftEntraIdJsonValue>
		| null;
	/** Platforms included in and excluded from the policy. */
	platforms?:
		| MicrosoftEntraIdMicrosoftGraphConditionalAccessPlatformsInput
		| Record<string, MicrosoftEntraIdJsonValue>
		| null;
	/** Service principal risk levels included in the policy. The possible values are: low, medium, high, none, unknownFutureValue. */
	servicePrincipalRiskLevels?: Array<MicrosoftEntraIdMicrosoftGraphRiskLevelInput>;
	/** Sign-in risk levels included in the policy. The possible values are: low, medium, high, hidden, none, unknownFutureValue. Required. */
	signInRiskLevels?: Array<MicrosoftEntraIdMicrosoftGraphRiskLevelInput>;
	/** User risk levels included in the policy. The possible values are: low, medium, high, hidden, none, unknownFutureValue. Required. */
	userRiskLevels?: Array<MicrosoftEntraIdMicrosoftGraphRiskLevelInput>;
	/** Users, groups, and roles included in and excluded from the policy. Either users or clientApplications is required. */
	users?:
		| MicrosoftEntraIdMicrosoftGraphConditionalAccessUsersInput
		| Record<string, MicrosoftEntraIdJsonValue>
		| null;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessDevicePlatformInput =
	| 'android'
	| 'iOS'
	| 'windows'
	| 'windowsPhone'
	| 'macOS'
	| 'all'
	| 'unknownFutureValue'
	| 'linux';

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessDevicesInput = {
	/** Filter that defines the dynamic-device-syntax rule to include/exclude devices. A filter can use device properties (such as extension attributes) to include/exclude them. */
	deviceFilter?:
		| MicrosoftEntraIdMicrosoftGraphConditionalAccessFilterInput
		| Record<string, MicrosoftEntraIdJsonValue>
		| null;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessExternalTenantsInput =
	{
		/** The membership kind. The possible values are: all, enumerated, unknownFutureValue. The enumerated member references an conditionalAccessEnumeratedExternalTenants object. */
		membershipKind?:
			| MicrosoftEntraIdMicrosoftGraphConditionalAccessExternalTenantsMembershipKindInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		'@odata.type'?: string;
	};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessExternalTenantsMembershipKindInput =
	| 'all'
	| 'enumerated'
	| 'unknownFutureValue';

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessFilterInput = {
	mode?: MicrosoftEntraIdMicrosoftGraphFilterModeInput;
	/** Rule syntax is similar to that used for membership rules for groups in Microsoft Entra ID. For details, see rules with multiple expressions */
	rule?: string;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessGrantControlInput =
	| 'block'
	| 'mfa'
	| 'compliantDevice'
	| 'domainJoinedDevice'
	| 'approvedApplication'
	| 'compliantApplication'
	| 'passwordChange'
	| 'unknownFutureValue'
	| 'riskRemediation';

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessGrantControlsInput =
	{
		/** List of values of built-in controls required by the policy. Possible values: block, mfa, compliantDevice, domainJoinedDevice, approvedApplication, compliantApplication, passwordChange, unknownFutureValue, riskRemediation. Use the Prefer: include-unknown-enum-members request header to get the… */
		builtInControls?: Array<MicrosoftEntraIdMicrosoftGraphConditionalAccessGrantControlInput>;
		/** List of custom controls IDs required by the policy. For more information, see Custom controls. */
		customAuthenticationFactors?: Array<string>;
		/** Defines the relationship of the grant controls. Possible values: AND, OR. */
		operator?: string | null;
		/** List of terms of use IDs required by the policy. */
		termsOfUse?: Array<string>;
		authenticationStrength?:
			| MicrosoftEntraIdMicrosoftGraphAuthenticationStrengthPolicyInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		'@odata.type'?: string;
	};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessGuestOrExternalUserTypesInput =
	| 'none'
	| 'internalGuest'
	| 'b2bCollaborationGuest'
	| 'b2bCollaborationMember'
	| 'b2bDirectConnectUser'
	| 'otherExternalUser'
	| 'serviceProvider'
	| 'unknownFutureValue';

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessGuestsOrExternalUsersInput =
	{
		/** The tenant IDs of the selected types of external users. Either all B2B tenant or a collection of tenant IDs. External tenants can be specified only when the property guestOrExternalUserTypes isn't null or an empty String. */
		externalTenants?:
			| MicrosoftEntraIdMicrosoftGraphConditionalAccessExternalTenantsInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		guestOrExternalUserTypes?: MicrosoftEntraIdMicrosoftGraphConditionalAccessGuestOrExternalUserTypesInput;
		'@odata.type'?: string;
	};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessInsiderRiskLevelsInput =
	| 'minor'
	| 'moderate'
	| 'elevated'
	| 'unknownFutureValue';

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessLocationsInput = {
	/** Location IDs excluded from scope of policy. */
	excludeLocations?: Array<string>;
	/** Location IDs in scope of policy unless explicitly excluded, All, or AllTrusted. */
	includeLocations?: Array<string>;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessPlatformsInput = {
	/** The possible values are: android, iOS, windows, windowsPhone, macOS, linux, all, unknownFutureValue. */
	excludePlatforms?: Array<MicrosoftEntraIdMicrosoftGraphConditionalAccessDevicePlatformInput>;
	/** The possible values are: android, iOS, windows, windowsPhone, macOS, linux, all, unknownFutureValue. */
	includePlatforms?: Array<MicrosoftEntraIdMicrosoftGraphConditionalAccessDevicePlatformInput>;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessPolicyStateInput =
	| 'enabled'
	| 'disabled'
	| 'enabledForReportingButNotEnforced';

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControlInput =
	{
		/** Specifies whether the session control is enabled. */
		isEnabled?: boolean | null;
		'@odata.type'?: string;
	};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControlsInput =
	{
		/** Session control to enforce application restrictions. Only Exchange Online and Sharepoint Online support this session control. */
		applicationEnforcedRestrictions?:
			| MicrosoftEntraIdMicrosoftGraphApplicationEnforcedRestrictionsSessionControlInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** Session control to apply cloud app security. */
		cloudAppSecurity?:
			| MicrosoftEntraIdMicrosoftGraphCloudAppSecuritySessionControlInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** Session control that determines whether it is acceptable for Microsoft Entra ID to extend existing sessions based on information collected prior to an outage or not. */
		disableResilienceDefaults?: boolean | null;
		/** Session control to define whether to persist cookies or not. All apps should be selected for this session control to work correctly. */
		persistentBrowser?:
			| MicrosoftEntraIdMicrosoftGraphPersistentBrowserSessionControlInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		secureSignInSession?:
			| MicrosoftEntraIdMicrosoftGraphSecureSignInSessionControlInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** Session control to enforce signin frequency. */
		signInFrequency?:
			| MicrosoftEntraIdMicrosoftGraphSignInFrequencySessionControlInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		'@odata.type'?: string;
	};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessTransferMethodsInput =
	| 'none'
	| 'deviceCodeFlow'
	| 'authenticationTransfer'
	| 'unknownFutureValue';

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessUsersInput = {
	/** Group IDs excluded from scope of policy. */
	excludeGroups?: Array<string>;
	/** Internal guests or external users excluded from the policy scope. Optionally populated. */
	excludeGuestsOrExternalUsers?:
		| MicrosoftEntraIdMicrosoftGraphConditionalAccessGuestsOrExternalUsersInput
		| Record<string, MicrosoftEntraIdJsonValue>
		| null;
	/** Role IDs excluded from scope of policy. */
	excludeRoles?: Array<string>;
	/** User IDs excluded from scope of policy and/or GuestsOrExternalUsers. */
	excludeUsers?: Array<string>;
	/** Group IDs in scope of policy unless explicitly excluded. */
	includeGroups?: Array<string>;
	/** Internal guests or external users included in the policy scope. Optionally populated. */
	includeGuestsOrExternalUsers?:
		| MicrosoftEntraIdMicrosoftGraphConditionalAccessGuestsOrExternalUsersInput
		| Record<string, MicrosoftEntraIdJsonValue>
		| null;
	/** Role IDs in scope of policy unless explicitly excluded. */
	includeRoles?: Array<string>;
	/** User IDs in scope of policy unless explicitly excluded, None, All, or GuestsOrExternalUsers. */
	includeUsers?: Array<string>;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphEntityInput = {
	/** The unique identifier for an entity. Read-only. */
	id?: string;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphFilterModeInput =
	| 'include'
	| 'exclude';

export type MicrosoftEntraIdMicrosoftGraphImplicitGrantSettingsInput = {
	/** Specifies whether this web application can request an access token using the OAuth 2.0 implicit flow. */
	enableAccessTokenIssuance?: boolean | null;
	/** Specifies whether this web application can request an ID token using the OAuth 2.0 implicit flow. */
	enableIdTokenIssuance?: boolean | null;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphInformationalUrlInput = {
	/** CDN URL to the application's logo, Read-only. */
	logoUrl?: string | null;
	/** Link to the application's marketing page. For example, https://www.contoso.com/app/marketing */
	marketingUrl?: string | null;
	/** Link to the application's privacy statement. For example, https://www.contoso.com/app/privacy */
	privacyStatementUrl?: string | null;
	/** Link to the application's support page. For example, https://www.contoso.com/app/support */
	supportUrl?: string | null;
	/** Link to the application's terms of service statement. For example, https://www.contoso.com/app/termsofservice */
	termsOfServiceUrl?: string | null;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphOptionalClaimInput = {
	/** Additional properties of the claim. If a property exists in this collection, it modifies the behavior of the optional claim specified in the name property. */
	additionalProperties?: Array<string | null>;
	/** If the value is true, the claim specified by the client is necessary to ensure a smooth authorization experience for the specific task requested by the end user. The default value is false. */
	essential?: boolean;
	/** The name of the optional claim. */
	name?: string;
	/** The source (directory object) of the claim. There are predefined claims and user-defined claims from extension properties. If the source value is null, the claim is a predefined optional claim. If the source value is user, the value in the name property is the extension property from the user… */
	source?: string | null;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphOptionalClaimsInput = {
	/** The optional claims returned in the JWT access token. */
	accessToken?: Array<MicrosoftEntraIdMicrosoftGraphOptionalClaimInput>;
	/** The optional claims returned in the JWT ID token. */
	idToken?: Array<MicrosoftEntraIdMicrosoftGraphOptionalClaimInput>;
	/** Optional claims that control group SID resolution for Kerberos tickets. The supported claim name is groups. */
	kerberosTicket?: Array<MicrosoftEntraIdMicrosoftGraphOptionalClaimInput>;
	/** The optional claims returned in the SAML token. */
	saml2Token?: Array<MicrosoftEntraIdMicrosoftGraphOptionalClaimInput>;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphPasswordProfileInput = {
	/** true if the user must change their password on the next sign-in; otherwise false. */
	forceChangePasswordNextSignIn?: boolean | null;
	/** If true, at next sign-in, the user must perform a multifactor authentication (MFA) before being forced to change their password. The behavior is identical to forceChangePasswordNextSignIn except that the user is required to first perform a multifactor authentication before password change. After… */
	forceChangePasswordNextSignInWithMfa?: boolean | null;
	/** The password for the user. This property is required when a user is created. It can be updated, but the user will be required to change the password on the next sign-in. The password must satisfy minimum requirements as specified by the user's passwordPolicies property. By default, a strong… */
	password?: string | null;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphPermissionScopeInput = {
	/** A description of the delegated permissions, intended to be read by an administrator granting the permission on behalf of all users. This text appears in tenant-wide admin consent experiences. */
	adminConsentDescription?: string | null;
	/** The permission's title, intended to be read by an administrator granting the permission on behalf of all users. */
	adminConsentDisplayName?: string | null;
	/** Unique delegated permission identifier inside the collection of delegated permissions defined for a resource application. */
	id?: string;
	/** When you create or update a permission, this property must be set to true (which is the default). To delete a permission, this property must first be set to false. At that point, in a subsequent call, the permission may be removed. */
	isEnabled?: boolean;
	origin?: string | null;
	/** The possible values are: User and Admin. Specifies whether this delegated permission should be considered safe for non-admin users to consent to on behalf of themselves, or whether an administrator consent should always be required. While Microsoft Graph defines the default consent requirement… */
	type?: string | null;
	/** A description of the delegated permissions, intended to be read by a user granting the permission on their own behalf. This text appears in consent experiences where the user is consenting only on behalf of themselves. */
	userConsentDescription?: string | null;
	/** A title for the permission, intended to be read by a user granting the permission on their own behalf. This text appears in consent experiences where the user is consenting only on behalf of themselves. */
	userConsentDisplayName?: string | null;
	/** Specifies the value to include in the scp (scope) claim in access tokens. Must not exceed 120 characters in length. Allowed characters are : ! # $ % & ' ( ) * + , - . / : ; = ? @ [ ] ^ + _ { } ~, and characters in the ranges 0-9, A-Z and a-z. Any other character, including the space character,… */
	value?: string | null;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphPersistentBrowserSessionControlInput =
	MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControlInput & {
		/** The possible values are: always, never. */
		mode?:
			| MicrosoftEntraIdMicrosoftGraphPersistentBrowserSessionModeInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		'@odata.type'?: string;
	};

export type MicrosoftEntraIdMicrosoftGraphPersistentBrowserSessionModeInput =
	| 'always'
	| 'never';

export type MicrosoftEntraIdMicrosoftGraphPreAuthorizedApplicationInput = {
	/** The unique identifier for the application. */
	appId?: string | null;
	/** The unique identifier for the oauth2PermissionScopes the application requires. */
	delegatedPermissionIds?: Array<string>;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphPublicClientApplicationInput = {
	/** Specifies the URLs where user tokens are sent for sign-in, or the redirect URIs where OAuth 2.0 authorization codes and access tokens are sent. For iOS and macOS apps, specify the value following the syntax msauth.{BUNDLEID}://auth, replacing '{BUNDLEID}'. For example, if the bundle ID is… */
	redirectUris?: Array<string>;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphRedirectUriSettingsInput = {
	index?: number | null;
	uri?: string | null;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphRequiredResourceAccessInput = {
	/** The list of OAuth2.0 permission scopes and app roles that the application requires from the specified resource. */
	resourceAccess?: Array<MicrosoftEntraIdMicrosoftGraphResourceAccessInput>;
	/** The unique identifier for the resource that the application requires access to. This should be equal to the appId declared on the target resource application. */
	resourceAppId?: string;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphResourceAccessInput = {
	/** The unique identifier of an app role or delegated permission exposed by the resource application. For delegated permissions, this should match the id property of one of the delegated permissions in the oauth2PermissionScopes collection of the resource application's service principal. For app… */
	id?: string;
	/** Specifies whether the id property references a delegated permission or an app role (application permission). The possible values are: Scope (for delegated permissions) or Role (for app roles). */
	type?: string | null;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphRiskLevelInput =
	| 'low'
	| 'medium'
	| 'high'
	| 'hidden'
	| 'none'
	| 'unknownFutureValue';

export type MicrosoftEntraIdMicrosoftGraphSecureSignInSessionControlInput =
	MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControlInput & {
		'@odata.type'?: string;
	};

export type MicrosoftEntraIdMicrosoftGraphSignInFrequencyAuthenticationTypeInput =
	| 'primaryAndSecondaryAuthentication'
	| 'secondaryAuthentication'
	| 'unknownFutureValue';

export type MicrosoftEntraIdMicrosoftGraphSignInFrequencyIntervalInput =
	| 'timeBased'
	| 'everyTime'
	| 'unknownFutureValue';

export type MicrosoftEntraIdMicrosoftGraphSignInFrequencySessionControlInput =
	MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControlInput & {
		/** The possible values are primaryAndSecondaryAuthentication, secondaryAuthentication, unknownFutureValue. This property isn't required when using frequencyInterval with the value of timeBased. */
		authenticationType?:
			| MicrosoftEntraIdMicrosoftGraphSignInFrequencyAuthenticationTypeInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** The possible values are timeBased, everyTime, unknownFutureValue. Sign-in frequency of everyTime is available for risky users, risky sign-ins, and Intune device enrollment. For more information, see Require reauthentication every time. */
		frequencyInterval?:
			| MicrosoftEntraIdMicrosoftGraphSignInFrequencyIntervalInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** The possible values are: days, hours. */
		type?:
			| MicrosoftEntraIdMicrosoftGraphSigninFrequencyTypeInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** The number of days or hours. */
		value?: number | null;
		'@odata.type'?: string;
	};

export type MicrosoftEntraIdMicrosoftGraphSigninFrequencyTypeInput =
	| 'days'
	| 'hours';

export type MicrosoftEntraIdMicrosoftGraphSpaApplicationInput = {
	/** Specifies the URLs where user tokens are sent for sign-in, or the redirect URIs where OAuth 2.0 authorization codes and access tokens are sent. */
	redirectUris?: Array<string>;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdMicrosoftGraphWebApplicationInput = {
	/** Home page or landing page of the application. */
	homePageUrl?: string | null;
	/** Specifies whether this web application can request tokens using the OAuth 2.0 implicit flow. */
	implicitGrantSettings?:
		| MicrosoftEntraIdMicrosoftGraphImplicitGrantSettingsInput
		| Record<string, MicrosoftEntraIdJsonValue>
		| null;
	/** Specifies the URL that is used by Microsoft's authorization service to log out a user using front-channel, back-channel or SAML logout protocols. */
	logoutUrl?: string | null;
	/** Specifies the URLs where user tokens are sent for sign-in, or the redirect URIs where OAuth 2.0 authorization codes and access tokens are sent. */
	redirectUris?: Array<string>;
	redirectUriSettings?: Array<MicrosoftEntraIdMicrosoftGraphRedirectUriSettingsInput>;
	'@odata.type'?: string;
};

export type MicrosoftEntraIdBaseCollectionPaginationCountResponse = {
	'@odata.count'?: number | null;
	'@odata.nextLink'?: string | null;
};

export type MicrosoftEntraIdBaseDeltaFunctionResponse = {
	'@odata.nextLink'?: string | null;
	'@odata.deltaLink'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphApiApplication = {
	/** When true, allows an application to use claims mapping without specifying a custom signing key. */
	acceptMappedClaims?: boolean | null;
	/** Used for bundling consent if you have a solution that contains two parts: a client app and a custom web API app. If you set the appID of the client app to this value, the user only consents once to the client app. Microsoft Entra ID knows that consenting to the client means implicitly consenting… */
	knownClientApplications?: Array<string | null> | null;
	/** The definition of the delegated permissions exposed by the web API represented by this application registration. These delegated permissions may be requested by a client application, and may be granted by users or administrators during consent. Delegated permissions are sometimes referred to as… */
	oauth2PermissionScopes?: Array<MicrosoftEntraIdMicrosoftGraphPermissionScope> | null;
	/** Lists the client applications that are preauthorized with the specified delegated permissions to access this application's APIs. Users aren't required to consent to any preauthorized application (for the permissions specified). However, any other permissions not listed in… */
	preAuthorizedApplications?: Array<MicrosoftEntraIdMicrosoftGraphPreAuthorizedApplication> | null;
	/** Specifies the access token version expected by this resource. This changes the version and format of the JWT produced independent of the endpoint or client used to request the access token. The endpoint used, v1.0 or v2.0, is chosen by the client and only impacts the version of id_tokens.… */
	requestedAccessTokenVersion?: number | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphAppRole = {
	/** Specifies whether this app role can be assigned to users and groups (by setting to ['User']), to other application's (by setting to ['Application'], or both (by setting to ['User', 'Application']). App roles supporting assignment to other applications' service principals are also known as… */
	allowedMemberTypes?: Array<string> | null;
	/** The description for the app role. This is displayed when the app role is being assigned and, if the app role functions as an application permission, during consent experiences. */
	description?: string | null;
	/** Display name for the permission that appears in the app role assignment and consent experiences. */
	displayName?: string | null;
	/** Unique role identifier inside the appRoles collection. When creating a new app role, a new GUID identifier must be provided. */
	id?: string | null;
	/** When creating or updating an app role, this must be set to true (which is the default). To delete a role, this must first be set to false. At that point, in a subsequent call, this role may be removed. */
	isEnabled?: boolean | null;
	/** Specifies if the app role is defined on the application object or on the servicePrincipal entity. Must not be included in any POST or PATCH requests. Read-only. */
	origin?: string | null;
	/** Specifies the value to include in the roles claim in ID tokens and access tokens authenticating an assigned user or service principal. Must not exceed 120 characters in length. Allowed characters are : ! # $ % & ' ( ) * + , - . / : ; = ? @ [ ] ^ + _ { } ~, and characters in the ranges 0-9, A-Z… */
	value?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphApplication =
	MicrosoftEntraIdMicrosoftGraphDirectoryObject & {
		/** Specifies settings for an application that implements a web API. */
		api?:
			| (
					| MicrosoftEntraIdMicrosoftGraphApiApplication
					| Record<string, MicrosoftEntraIdJsonValue>
					| null
			  )
			| null;
		/** The unique identifier for the application that is assigned to an application by Microsoft Entra ID. Not nullable. Read-only. Alternate key. Supports $filter (eq). */
		appId?: string | null;
		/** Unique identifier of the applicationTemplate. Supports $filter (eq, not, ne). Read-only. null if the app wasn't created from an application template. */
		applicationTemplateId?: string | null;
		/** The collection of roles defined for the application. With app role assignments, these roles can be assigned to users, groups, or service principals associated with other applications. Not nullable. App roles and exposed delegated permission scopes (api.oauth2PermissionScopes) share a default… */
		appRoles?: Array<MicrosoftEntraIdMicrosoftGraphAppRole> | null;
		/** The appId of the application that created this application. Set internally by Microsoft Entra ID. Read-only. */
		createdByAppId?: string | null;
		/** The date and time the application was registered. The DateTimeOffset type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. Read-only. Supports $filter (eq, ne, not, ge, le, in, and eq on null… */
		createdDateTime?: string | null;
		defaultRedirectUri?: string | null;
		/** Free text field to provide a description of the application object to end users. The maximum allowed size is 1,024 characters. Supports $filter (eq, ne, not, ge, le, startsWith) and $search. */
		description?: string | null;
		/** Specifies whether Microsoft has disabled the registered application. The possible values are: null (default value), NotDisabled, and DisabledDueToViolationOfServicesAgreement (reasons include suspicious, abusive, or malicious activity, or a violation of the Microsoft Services Agreement).… */
		disabledByMicrosoftStatus?: string | null;
		/** The display name for the application. Maximum length is 256 characters. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values), $search, and $orderby. */
		displayName?: string | null;
		/** Configures the groups claim issued in a user or OAuth 2.0 access token that the application expects. To set this attribute, use one of the following valid string values: None, SecurityGroup (for security groups and Microsoft Entra roles), All (this gets all of the security groups, distribution… */
		groupMembershipClaims?: string | null;
		/** Also known as App ID URI, this value is set when an application is used as a resource app. The identifierUris acts as the prefix for the scopes you reference in your API's code, and it must be globally unique across Microsoft Entra ID. For more information on valid identifierUris patterns and… */
		identifierUris?: Array<string> | null;
		/** Basic profile information of the application such as app's marketing, support, terms of service and privacy statement URLs. The terms of service and privacy statement are surfaced to users through the user consent experience. For more info, see How to: Add Terms of service and privacy statement… */
		info?:
			| (
					| MicrosoftEntraIdMicrosoftGraphInformationalUrl
					| Record<string, MicrosoftEntraIdJsonValue>
					| null
			  )
			| null;
		/** Specifies whether this application supports device authentication without a user. The default is false. */
		isDeviceOnlyAuthSupported?: boolean | null;
		isDisabled?: boolean | null;
		/** Specifies the fallback application type as public client, such as an installed application running on a mobile device. The default value is false, which means the fallback application type is confidential client such as a web app. There are certain scenarios where Microsoft Entra ID can't… */
		isFallbackPublicClient?: boolean | null;
		/** The main logo for the application. Not nullable. */
		logo?: string | null;
		/** A collection of application IDs for Microsoft first-party applications designated as managers. Manager applications can create service principals, agent identities, and agent users for managed agent blueprints. Limited to a maximum of 10 entries. Not nullable. Only supported on… */
		managerApplications?: Array<string> | null;
		/** Notes relevant for the management of the application. */
		notes?: string | null;
		oauth2RequirePostResponse?: boolean | null;
		/** Application developers can configure optional claims in their Microsoft Entra applications to specify the claims that are sent to their application by the Microsoft security token service. For more information, see How to: Provide optional claims to your app. */
		optionalClaims?:
			| (
					| MicrosoftEntraIdMicrosoftGraphOptionalClaims
					| Record<string, MicrosoftEntraIdJsonValue>
					| null
			  )
			| null;
		/** Specifies settings for installed clients such as desktop or mobile devices. */
		publicClient?:
			| (
					| MicrosoftEntraIdMicrosoftGraphPublicClientApplication
					| Record<string, MicrosoftEntraIdJsonValue>
					| null
			  )
			| null;
		/** The verified publisher domain for the application. Read-only. For more information, see How to: Configure an application's publisher domain. Supports $filter (eq, ne, ge, le, startsWith). */
		publisherDomain?: string | null;
		/** Specifies the resources that the application needs to access. This property also specifies the set of delegated permissions and application roles that it needs for each of those resources. This configuration of access to the required resources drives the consent experience. No more than 50… */
		requiredResourceAccess?: Array<MicrosoftEntraIdMicrosoftGraphRequiredResourceAccess> | null;
		/** The URL where the service exposes SAML metadata for federation. This property is valid only for single-tenant applications. Nullable. */
		samlMetadataUrl?: string | null;
		/** References application or service contact information from a Service or Asset Management database. Nullable. */
		serviceManagementReference?: string | null;
		/** Specifies the Microsoft accounts that are supported for the current application. The possible values are: AzureADMyOrg (default), AzureADMultipleOrgs, AzureADandPersonalMicrosoftAccount, and PersonalMicrosoftAccount. See more in the table. The value of this object also limits the number of… */
		signInAudience?: string | null;
		/** Specifies settings for a single-page application, including sign out URLs and redirect URIs for authorization codes and access tokens. */
		spa?:
			| (
					| MicrosoftEntraIdMicrosoftGraphSpaApplication
					| Record<string, MicrosoftEntraIdJsonValue>
					| null
			  )
			| null;
		/** Custom strings that can be used to categorize and identify the application. Not nullable. Strings added here will also appear in the tags property of any associated service principals.Supports $filter (eq, not, ge, le, startsWith) and $search. */
		tags?: Array<string> | null;
		/** Specifies the keyId of a public key from the keyCredentials collection. When configured, Microsoft Entra ID encrypts all the tokens it emits by using the key this property points to. The application code that receives the encrypted token must use the matching private key to decrypt the token… */
		tokenEncryptionKeyId?: string | null;
		/** The unique identifier that can be assigned to an application and used as an alternate key. Immutable. Read-only. */
		uniqueName?: string | null;
		/** Specifies settings for a web application. */
		web?:
			| (
					| MicrosoftEntraIdMicrosoftGraphWebApplication
					| Record<string, MicrosoftEntraIdJsonValue>
					| null
			  )
			| null;
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphApplicationCollectionResponse =
	MicrosoftEntraIdBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftEntraIdMicrosoftGraphApplication> | null;
	};

export type MicrosoftEntraIdMicrosoftGraphApplicationEnforcedRestrictionsSessionControl =
	MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControl & {
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphAuthenticationCombinationConfiguration =
	MicrosoftEntraIdMicrosoftGraphEntity & {
		/** Which authentication method combinations this configuration applies to. Must be an allowedCombinations object, part of the authenticationStrengthPolicy. The only possible value for fido2combinationConfigurations is 'fido2'. */
		appliesToCombinations?: Array<MicrosoftEntraIdMicrosoftGraphAuthenticationMethodModes> | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphAuthenticationMethodModes = string;

export type MicrosoftEntraIdMicrosoftGraphAuthenticationStrengthPolicy =
	MicrosoftEntraIdMicrosoftGraphEntity & {
		/** A collection of authentication method modes that are required be used to satify this authentication strength. */
		allowedCombinations?: Array<MicrosoftEntraIdMicrosoftGraphAuthenticationMethodModes> | null;
		/** The datetime when this policy was created. */
		createdDateTime?: string | null;
		/** The human-readable description of this policy. */
		description?: string | null;
		/** The human-readable display name of this policy. Supports $filter (eq, ne, not , and in). */
		displayName?: string | null;
		/** The datetime when this policy was last modified. */
		modifiedDateTime?: string | null;
		policyType?: MicrosoftEntraIdMicrosoftGraphAuthenticationStrengthPolicyType | null;
		requirementsSatisfied?: MicrosoftEntraIdMicrosoftGraphAuthenticationStrengthRequirements | null;
		/** Settings that may be used to require specific types or instances of an authentication method to be used when authenticating with a specified combination of authentication methods. */
		combinationConfigurations?: Array<MicrosoftEntraIdMicrosoftGraphAuthenticationCombinationConfiguration> | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphAuthenticationStrengthPolicyType =
	string;

export type MicrosoftEntraIdMicrosoftGraphAuthenticationStrengthRequirements =
	string;

export type MicrosoftEntraIdMicrosoftGraphCloudAppSecuritySessionControl =
	MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControl & {
		/** The possible values are: mcasConfigured, monitorOnly, blockDownloads, unknownFutureValue. For more information, see Deploy Conditional Access App Control for featured apps. */
		cloudAppSecurityType?:
			| (
					| MicrosoftEntraIdMicrosoftGraphCloudAppSecuritySessionControlType
					| Record<string, MicrosoftEntraIdJsonValue>
					| null
			  )
			| null;
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphCloudAppSecuritySessionControlType =
	string;

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessApplications = {
	/** Filter that defines the dynamic-application-syntax rule to include/exclude cloud applications. A filter can use custom security attributes to include/exclude applications. */
	applicationFilter?:
		| (
				| MicrosoftEntraIdMicrosoftGraphConditionalAccessFilter
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	/** Can be one of the following: The list of client IDs (appId) explicitly excluded from the policy. Office365 - For the list of apps included in Office365, see Apps included in Conditional Access Office 365 app suite MicrosoftAdminPortals - For more information, see Conditional Access Target… */
	excludeApplications?: Array<string> | null;
	/** Can be one of the following: The list of client IDs (appId) the policy applies to, unless explicitly excluded (in excludeApplications) All Office365 - For the list of apps included in Office365, see Apps included in Conditional Access Office 365 app suite MicrosoftAdminPortals - For more… */
	includeApplications?: Array<string> | null;
	includeAuthenticationContextClassReferences?: Array<string> | null;
	/** User actions to include. Supported values are urn:user:registersecurityinfo and urn:user:registerdevice */
	includeUserActions?: Array<string> | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessAuthenticationFlows =
	{
		transferMethods?: MicrosoftEntraIdMicrosoftGraphConditionalAccessTransferMethods | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessClientApp = string;

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessClientApplications =
	{
		/** Service principal IDs excluded from the policy scope. */
		excludeServicePrincipals?: Array<string> | null;
		/** Service principal IDs included in the policy scope, or ServicePrincipalsInMyTenant. */
		includeServicePrincipals?: Array<string> | null;
		/** Filter that defines the dynamic-servicePrincipal-syntax rule to include/exclude service principals. A filter can use custom security attributes to include/exclude service principals. */
		servicePrincipalFilter?:
			| (
					| MicrosoftEntraIdMicrosoftGraphConditionalAccessFilter
					| Record<string, MicrosoftEntraIdJsonValue>
					| null
			  )
			| null;
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessConditionSet = {
	/** Applications and user actions included in and excluded from the policy. Required. */
	applications?:
		| (
				| MicrosoftEntraIdMicrosoftGraphConditionalAccessApplications
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	/** Authentication flows included in the policy scope. */
	authenticationFlows?:
		| (
				| MicrosoftEntraIdMicrosoftGraphConditionalAccessAuthenticationFlows
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	/** Client applications (service principals and workload identities) included in and excluded from the policy. Either users or clientApplications is required. */
	clientApplications?:
		| (
				| MicrosoftEntraIdMicrosoftGraphConditionalAccessClientApplications
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	/** Client application types included in the policy. The possible values are: all, browser, mobileAppsAndDesktopClients, exchangeActiveSync, easSupported, other. Required. The easUnsupported enumeration member will be deprecated in favor of exchangeActiveSync, which includes EAS supported and… */
	clientAppTypes?: Array<MicrosoftEntraIdMicrosoftGraphConditionalAccessClientApp> | null;
	/** Devices in the policy. */
	devices?:
		| (
				| MicrosoftEntraIdMicrosoftGraphConditionalAccessDevices
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	/** Insider risk levels included in the policy. The possible values are: minor, moderate, elevated, unknownFutureValue. */
	insiderRiskLevels?:
		| (
				| MicrosoftEntraIdMicrosoftGraphConditionalAccessInsiderRiskLevels
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	/** Locations included in and excluded from the policy. */
	locations?:
		| (
				| MicrosoftEntraIdMicrosoftGraphConditionalAccessLocations
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	/** Platforms included in and excluded from the policy. */
	platforms?:
		| (
				| MicrosoftEntraIdMicrosoftGraphConditionalAccessPlatforms
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	/** Service principal risk levels included in the policy. The possible values are: low, medium, high, none, unknownFutureValue. */
	servicePrincipalRiskLevels?: Array<MicrosoftEntraIdMicrosoftGraphRiskLevel> | null;
	/** Sign-in risk levels included in the policy. The possible values are: low, medium, high, hidden, none, unknownFutureValue. Required. */
	signInRiskLevels?: Array<MicrosoftEntraIdMicrosoftGraphRiskLevel> | null;
	/** User risk levels included in the policy. The possible values are: low, medium, high, hidden, none, unknownFutureValue. Required. */
	userRiskLevels?: Array<MicrosoftEntraIdMicrosoftGraphRiskLevel> | null;
	/** Users, groups, and roles included in and excluded from the policy. Either users or clientApplications is required. */
	users?:
		| (
				| MicrosoftEntraIdMicrosoftGraphConditionalAccessUsers
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessDevicePlatform =
	string;

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessDevices = {
	/** Filter that defines the dynamic-device-syntax rule to include/exclude devices. A filter can use device properties (such as extension attributes) to include/exclude them. */
	deviceFilter?:
		| (
				| MicrosoftEntraIdMicrosoftGraphConditionalAccessFilter
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessExternalTenants = {
	/** The membership kind. The possible values are: all, enumerated, unknownFutureValue. The enumerated member references an conditionalAccessEnumeratedExternalTenants object. */
	membershipKind?:
		| (
				| MicrosoftEntraIdMicrosoftGraphConditionalAccessExternalTenantsMembershipKind
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessExternalTenantsMembershipKind =
	string;

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessFilter = {
	mode?: MicrosoftEntraIdMicrosoftGraphFilterMode | null;
	/** Rule syntax is similar to that used for membership rules for groups in Microsoft Entra ID. For details, see rules with multiple expressions */
	rule?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessGrantControl =
	string;

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessGrantControls = {
	/** List of values of built-in controls required by the policy. Possible values: block, mfa, compliantDevice, domainJoinedDevice, approvedApplication, compliantApplication, passwordChange, unknownFutureValue, riskRemediation. Use the Prefer: include-unknown-enum-members request header to get the… */
	builtInControls?: Array<MicrosoftEntraIdMicrosoftGraphConditionalAccessGrantControl> | null;
	/** List of custom controls IDs required by the policy. For more information, see Custom controls. */
	customAuthenticationFactors?: Array<string> | null;
	/** Defines the relationship of the grant controls. Possible values: AND, OR. */
	operator?: string | null;
	/** List of terms of use IDs required by the policy. */
	termsOfUse?: Array<string> | null;
	authenticationStrength?:
		| (
				| MicrosoftEntraIdMicrosoftGraphAuthenticationStrengthPolicy
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessGuestOrExternalUserTypes =
	string;

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessGuestsOrExternalUsers =
	{
		/** The tenant IDs of the selected types of external users. Either all B2B tenant or a collection of tenant IDs. External tenants can be specified only when the property guestOrExternalUserTypes isn't null or an empty String. */
		externalTenants?:
			| (
					| MicrosoftEntraIdMicrosoftGraphConditionalAccessExternalTenants
					| Record<string, MicrosoftEntraIdJsonValue>
					| null
			  )
			| null;
		guestOrExternalUserTypes?: MicrosoftEntraIdMicrosoftGraphConditionalAccessGuestOrExternalUserTypes | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessInsiderRiskLevels =
	string;

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessLocations = {
	/** Location IDs excluded from scope of policy. */
	excludeLocations?: Array<string> | null;
	/** Location IDs in scope of policy unless explicitly excluded, All, or AllTrusted. */
	includeLocations?: Array<string> | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessPlatforms = {
	/** The possible values are: android, iOS, windows, windowsPhone, macOS, linux, all, unknownFutureValue. */
	excludePlatforms?: Array<MicrosoftEntraIdMicrosoftGraphConditionalAccessDevicePlatform> | null;
	/** The possible values are: android, iOS, windows, windowsPhone, macOS, linux, all, unknownFutureValue. */
	includePlatforms?: Array<MicrosoftEntraIdMicrosoftGraphConditionalAccessDevicePlatform> | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessPolicy =
	MicrosoftEntraIdMicrosoftGraphPolicyDeletableItem & {
		conditions?: MicrosoftEntraIdMicrosoftGraphConditionalAccessConditionSet | null;
		/** The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. Read-only. */
		createdDateTime?: string | null;
		description?: string | null;
		/** Specifies a display name for the conditionalAccessPolicy object. */
		displayName?: string | null;
		/** Specifies the grant controls that must be fulfilled to pass the policy. */
		grantControls?:
			| (
					| MicrosoftEntraIdMicrosoftGraphConditionalAccessGrantControls
					| Record<string, MicrosoftEntraIdJsonValue>
					| null
			  )
			| null;
		/** Specifies the identifier of a conditionalAccessPolicy object. Read-only. */
		id?: string | null;
		/** The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. Read-only. */
		modifiedDateTime?: string | null;
		/** Specifies the session controls that are enforced after sign-in. */
		sessionControls?:
			| (
					| MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControls
					| Record<string, MicrosoftEntraIdJsonValue>
					| null
			  )
			| null;
		state?: MicrosoftEntraIdMicrosoftGraphConditionalAccessPolicyState | null;
		/** Specifies the unique identifier of a Conditional Access template. Inherited from entity. */
		templateId?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessPolicyCollectionResponse =
	MicrosoftEntraIdBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftEntraIdMicrosoftGraphConditionalAccessPolicy> | null;
	};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessPolicyState = string;

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControl = {
	/** Specifies whether the session control is enabled. */
	isEnabled?: boolean | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControls = {
	/** Session control to enforce application restrictions. Only Exchange Online and Sharepoint Online support this session control. */
	applicationEnforcedRestrictions?:
		| (
				| MicrosoftEntraIdMicrosoftGraphApplicationEnforcedRestrictionsSessionControl
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	/** Session control to apply cloud app security. */
	cloudAppSecurity?:
		| (
				| MicrosoftEntraIdMicrosoftGraphCloudAppSecuritySessionControl
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	/** Session control that determines whether it is acceptable for Microsoft Entra ID to extend existing sessions based on information collected prior to an outage or not. */
	disableResilienceDefaults?: boolean | null;
	/** Session control to define whether to persist cookies or not. All apps should be selected for this session control to work correctly. */
	persistentBrowser?:
		| (
				| MicrosoftEntraIdMicrosoftGraphPersistentBrowserSessionControl
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	secureSignInSession?:
		| (
				| MicrosoftEntraIdMicrosoftGraphSecureSignInSessionControl
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	/** Session control to enforce signin frequency. */
	signInFrequency?:
		| (
				| MicrosoftEntraIdMicrosoftGraphSignInFrequencySessionControl
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessTransferMethods =
	string;

export type MicrosoftEntraIdMicrosoftGraphConditionalAccessUsers = {
	/** Group IDs excluded from scope of policy. */
	excludeGroups?: Array<string> | null;
	/** Internal guests or external users excluded from the policy scope. Optionally populated. */
	excludeGuestsOrExternalUsers?:
		| (
				| MicrosoftEntraIdMicrosoftGraphConditionalAccessGuestsOrExternalUsers
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	/** Role IDs excluded from scope of policy. */
	excludeRoles?: Array<string> | null;
	/** User IDs excluded from scope of policy and/or GuestsOrExternalUsers. */
	excludeUsers?: Array<string> | null;
	/** Group IDs in scope of policy unless explicitly excluded. */
	includeGroups?: Array<string> | null;
	/** Internal guests or external users included in the policy scope. Optionally populated. */
	includeGuestsOrExternalUsers?:
		| (
				| MicrosoftEntraIdMicrosoftGraphConditionalAccessGuestsOrExternalUsers
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	/** Role IDs in scope of policy unless explicitly excluded. */
	includeRoles?: Array<string> | null;
	/** User IDs in scope of policy unless explicitly excluded, None, All, or GuestsOrExternalUsers. */
	includeUsers?: Array<string> | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphDirectoryObject =
	MicrosoftEntraIdMicrosoftGraphEntity & {
		/** Date and time when this object was deleted. Always null when the object hasn't been deleted. */
		deletedDateTime?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphDirectoryObjectCollectionResponse =
	MicrosoftEntraIdBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftEntraIdMicrosoftGraphDirectoryObject> | null;
	};

export type MicrosoftEntraIdMicrosoftGraphDirectoryRole =
	MicrosoftEntraIdMicrosoftGraphDirectoryObject & {
		/** The description for the directory role. Read-only. Supports $filter (eq), $search, $select. */
		description?: string | null;
		/** The display name for the directory role. Read-only. Supports $filter (eq), $search, $select. */
		displayName?: string | null;
		/** The id of the directoryRoleTemplate that this role is based on. The property must be specified when activating a directory role in a tenant with a POST operation. After the directory role has been activated, the property is read-only. Supports $filter (eq), $select. */
		roleTemplateId?: string | null;
		/** Users that are members of this directory role. HTTP Methods: GET, POST, DELETE. Read-only. Nullable. Supports $expand. */
		members?: Array<MicrosoftEntraIdMicrosoftGraphDirectoryObject> | null;
		/** Members of this directory role that are scoped to administrative units. Read-only. Nullable. */
		scopedMembers?: Array<MicrosoftEntraIdMicrosoftGraphScopedRoleMembership> | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphDirectoryRoleCollectionResponse =
	MicrosoftEntraIdBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftEntraIdMicrosoftGraphDirectoryRole> | null;
	};

export type MicrosoftEntraIdMicrosoftGraphEntity = {
	/** The unique identifier for an entity. Read-only. */
	id?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphFilterMode = string;

export type MicrosoftEntraIdMicrosoftGraphGroup =
	MicrosoftEntraIdMicrosoftGraphDirectoryObject & {
		/** Indicates if people external to the organization can send messages to the group. The default value is false. Requires $select to retrieve. Supported only on the Get group API (GET /groups/{ID}). */
		allowExternalSenders?: boolean | null;
		/** Indicates if new members added to the group are autosubscribed to receive email notifications. You can set this property in a PATCH request for the group; don't set it in the initial POST request that creates the group. Default value is false. Requires $select to retrieve. Supported only on the… */
		autoSubscribeNewMembers?: boolean | null;
		/** Describes a classification for the group (such as low, medium, or high business impact). Valid values for this property are defined by creating a ClassificationList setting value, based on the template definition.Returned by default. Supports $filter (eq, ne, not, ge, le, startsWith). */
		classification?: string | null;
		/** Timestamp of when the group was created. The value can't be modified and is automatically populated when the group is created. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on January 1, 2014 is… */
		createdDateTime?: string | null;
		/** An optional description for the group. Returned by default. Supports $filter (eq, ne, not, ge, le, startsWith) and $search. */
		description?: string | null;
		/** The display name for the group. This property is required when a group is created and can't be cleared during updates. Maximum length is 256 characters. Returned by default. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values), $search, and $orderby. */
		displayName?: string | null;
		/** Timestamp of when the group is set to expire. It's null for security groups, but for Microsoft 365 groups, it represents when the group is set to expire as defined in the groupLifecyclePolicy. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC. For… */
		expirationDateTime?: string | null;
		/** Specifies the group type and its membership. If the collection contains Unified, the group is a Microsoft 365 group; otherwise, it's either a security group or a distribution group. For details, see groups overview.If the collection includes DynamicMembership, the group has dynamic membership;… */
		groupTypes?: Array<string> | null;
		/** Indicates whether there are members in this group that have license errors from its group-based license assignment. This property is never returned on a GET operation. You can use it as a $filter argument to get groups that have members with license errors (that is, filter for this property… */
		hasMembersWithLicenseErrors?: boolean | null;
		/** True if the group isn't displayed in certain parts of the Outlook UI: the Address Book, address lists for selecting message recipients, and the Browse Groups dialog for searching groups; otherwise, false. The default value is false. Requires $select to retrieve. Supported only on the Get group… */
		hideFromAddressLists?: boolean | null;
		/** True if the group isn't displayed in Outlook clients, such as Outlook for Windows and Outlook on the web; otherwise, false. The default value is false. Requires $select to retrieve. Supported only on the Get group API (GET /groups/{ID}). */
		hideFromOutlookClients?: boolean | null;
		infoCatalogs?: Array<string> | null;
		/** When a group is associated with a team, this property determines whether the team is in read-only mode.To read this property, use the /group/{groupId}/team endpoint or the Get team API. To update this property, use the archiveTeam and unarchiveTeam APIs. */
		isArchived?: boolean | null;
		/** Indicates whether this group can be assigned to a Microsoft Entra role. Optional. This property can only be set while creating the group and is immutable. If set to true, the securityEnabled property must also be set to true, visibility must be Hidden, and the group can't be a dynamic group… */
		isAssignableToRole?: boolean | null;
		/** Indicates whether the user marked the group as favorite. Requires $select to retrieve. Supported only on the Get group API (GET /groups/{ID}). */
		isFavorite?: boolean | null;
		/** Indicates whether the group is a member of a restricted management administrative unit. If not set, the default value is null and the default behavior is false. Read-only. To manage a group member of a restricted management administrative unit, the administrator or calling app must be assigned a… */
		isManagementRestricted?: boolean | null;
		/** Indicates whether the signed-in user is subscribed to receive email conversations. The default value is true. Requires $select to retrieve. Supported only on the Get group API (GET /groups/{ID}). */
		isSubscribedByMail?: boolean | null;
		/** The SMTP address for the group, for example, 'serviceadmins@contoso.com'. Returned by default. Read-only. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		mail?: string | null;
		/** Specifies whether the group is mail-enabled. Required. Returned by default. Supports $filter (eq, ne, not). */
		mailEnabled?: boolean | null;
		/** The mail alias for the group, unique for Microsoft 365 groups in the organization. Maximum length is 64 characters. This property can contain only characters in the ASCII character set 0 - 127 except the following characters: @ () / [] ' ; : <> , SPACE. Required. Returned by default. Supports… */
		mailNickname?: string | null;
		/** The rule that determines members for this group if the group is a dynamic group (groupTypes contains DynamicMembership). For more information about the syntax of the membership rule, see Membership Rules syntax. Returned by default. Supports $filter (eq, ne, not, ge, le, startsWith). */
		membershipRule?: string | null;
		/** Indicates whether the dynamic membership processing is on or paused. Possible values are On or Paused. Returned by default. Supports $filter (eq, ne, not, in). */
		membershipRuleProcessingState?: string | null;
		/** Contains the on-premises domain FQDN, also called dnsDomainName synchronized from the on-premises directory. The property is only populated for customers synchronizing their on-premises directory to Microsoft Entra ID via Microsoft Entra Connect.Returned by default. Read-only. */
		onPremisesDomainName?: string | null;
		/** Indicates the last time at which the group was synced with the on-premises directory. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on January 1, 2014 is 2014-01-01T00:00:00Z. Returned by default. Read-only.… */
		onPremisesLastSyncDateTime?: string | null;
		/** Contains the on-premises netBios name synchronized from the on-premises directory. The property is only populated for customers synchronizing their on-premises directory to Microsoft Entra ID via Microsoft Entra Connect.Returned by default. Read-only. */
		onPremisesNetBiosName?: string | null;
		/** Contains the on-premises SAM account name synchronized from the on-premises directory. The property is only populated for customers synchronizing their on-premises directory to Microsoft Entra ID via Microsoft Entra Connect.Returned by default. Supports $filter (eq, ne, not, ge, le, in,… */
		onPremisesSamAccountName?: string | null;
		/** Contains the on-premises security identifier (SID) for the group synchronized from on-premises to the cloud. Read-only. Returned by default. Supports $filter (eq including on null values). */
		onPremisesSecurityIdentifier?: string | null;
		/** true if this group is synced from an on-premises directory; false if this group was originally synced from an on-premises directory but is no longer synced; null if this object has never synced from an on-premises directory (default). Returned by default. Read-only. Supports $filter (eq, ne,… */
		onPremisesSyncEnabled?: boolean | null;
		organizationId?: string | null;
		/** The preferred data location for the Microsoft 365 group. By default, the group inherits the group creator's preferred data location. To set this property, the calling app must be granted the Directory.ReadWrite.All permission and the user be assigned at least one of the following Microsoft Entra… */
		preferredDataLocation?: string | null;
		/** The preferred language for a Microsoft 365 group. Should follow ISO 639-1 Code; for example, en-US. Returned by default. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		preferredLanguage?: string | null;
		/** Email addresses for the group that direct to the same group mailbox. For example: ['SMTP: bob@contoso.com', 'smtp: bob@sales.contoso.com']. The any operator is required to filter expressions on multi-valued properties. Returned by default. Read-only. Not nullable. Supports $filter (eq, not, ge,… */
		proxyAddresses?: Array<string> | null;
		/** Timestamp of when the group was last renewed. This value can't be modified directly and is only updated via the renew service action. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on January 1, 2014 is… */
		renewedDateTime?: string | null;
		/** Specifies the group behaviors that can be set for a Microsoft 365 group during creation. This property can be set only as part of creation (POST). For the list of possible values, see Microsoft 365 group behaviors and provisioning options. */
		resourceBehaviorOptions?: Array<string> | null;
		/** Specifies the group resources that are associated with the Microsoft 365 group. The possible value is Team. For more information, see Microsoft 365 group behaviors and provisioning options. Returned by default. Supports $filter (eq, not, startsWith). */
		resourceProvisioningOptions?: Array<string> | null;
		/** Specifies whether the group is a security group. Required. Returned by default. Supports $filter (eq, ne, not, in). */
		securityEnabled?: boolean | null;
		/** Security identifier of the group, used in Windows scenarios. Read-only. Returned by default. */
		securityIdentifier?: string | null;
		/** Specifies a Microsoft 365 group's color theme. Possible values are Teal, Purple, Green, Blue, Pink, Orange, or Red. Returned by default. */
		theme?: string | null;
		/** The unique identifier that can be assigned to a group and used as an alternate key. Immutable. Read-only. */
		uniqueName?: string | null;
		/** Count of conversations that have had one or more new posts delivered since the signed-in user's last visit to the group. This property is the same as unseenCount. Requires $select to retrieve. Supported only on the Get group API (GET /groups/{ID}). */
		unseenConversationsCount?: number | null;
		/** Count of conversations that have received new posts since the signed-in user last visited the group. This property is the same as unseenConversationsCount.Requires $select to retrieve. Supported only on the Get group API (GET /groups/{ID}). */
		unseenCount?: number | null;
		/** Count of new posts that have been delivered to the group's conversations since the signed-in user's last visit to the group. Requires $select to retrieve. Supported only on the Get group API (GET /groups/{ID}). */
		unseenMessagesCount?: number | null;
		/** Specifies the group join policy and group content visibility for groups. The possible values are: Private, Public, or HiddenMembership. HiddenMembership can be set only for Microsoft 365 groups when the groups are created. It can't be updated later. Other values of visibility can be updated… */
		visibility?: string | null;
		welcomeMessageEnabled?: boolean | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphGroupCollectionResponse =
	MicrosoftEntraIdBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftEntraIdMicrosoftGraphGroup> | null;
	};

export type MicrosoftEntraIdMicrosoftGraphIdentity = {
	/** The display name of the identity.For drive items, the display name might not always be available or up to date. For example, if a user changes their display name the API might show the new value in a future response, but the items associated with the user don't show up as changed when using delta. */
	displayName?: string | null;
	/** Unique identifier for the identity or actor. For example, in the access reviews decisions API, this property might record the id of the principal, that is, the group, user, or application that's subject to review. */
	id?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphImplicitGrantSettings = {
	/** Specifies whether this web application can request an access token using the OAuth 2.0 implicit flow. */
	enableAccessTokenIssuance?: boolean | null;
	/** Specifies whether this web application can request an ID token using the OAuth 2.0 implicit flow. */
	enableIdTokenIssuance?: boolean | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphInformationalUrl = {
	/** CDN URL to the application's logo, Read-only. */
	logoUrl?: string | null;
	/** Link to the application's marketing page. For example, https://www.contoso.com/app/marketing */
	marketingUrl?: string | null;
	/** Link to the application's privacy statement. For example, https://www.contoso.com/app/privacy */
	privacyStatementUrl?: string | null;
	/** Link to the application's support page. For example, https://www.contoso.com/app/support */
	supportUrl?: string | null;
	/** Link to the application's terms of service statement. For example, https://www.contoso.com/app/termsofservice */
	termsOfServiceUrl?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphOptionalClaim = {
	/** Additional properties of the claim. If a property exists in this collection, it modifies the behavior of the optional claim specified in the name property. */
	additionalProperties?: Array<string | null> | null;
	/** If the value is true, the claim specified by the client is necessary to ensure a smooth authorization experience for the specific task requested by the end user. The default value is false. */
	essential?: boolean | null;
	/** The name of the optional claim. */
	name?: string | null;
	/** The source (directory object) of the claim. There are predefined claims and user-defined claims from extension properties. If the source value is null, the claim is a predefined optional claim. If the source value is user, the value in the name property is the extension property from the user… */
	source?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphOptionalClaims = {
	/** The optional claims returned in the JWT access token. */
	accessToken?: Array<MicrosoftEntraIdMicrosoftGraphOptionalClaim> | null;
	/** The optional claims returned in the JWT ID token. */
	idToken?: Array<MicrosoftEntraIdMicrosoftGraphOptionalClaim> | null;
	/** Optional claims that control group SID resolution for Kerberos tickets. The supported claim name is groups. */
	kerberosTicket?: Array<MicrosoftEntraIdMicrosoftGraphOptionalClaim> | null;
	/** The optional claims returned in the SAML token. */
	saml2Token?: Array<MicrosoftEntraIdMicrosoftGraphOptionalClaim> | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphPasswordProfile = {
	/** true if the user must change their password on the next sign-in; otherwise false. */
	forceChangePasswordNextSignIn?: boolean | null;
	/** If true, at next sign-in, the user must perform a multifactor authentication (MFA) before being forced to change their password. The behavior is identical to forceChangePasswordNextSignIn except that the user is required to first perform a multifactor authentication before password change. After… */
	forceChangePasswordNextSignInWithMfa?: boolean | null;
	/** The password for the user. This property is required when a user is created. It can be updated, but the user will be required to change the password on the next sign-in. The password must satisfy minimum requirements as specified by the user's passwordPolicies property. By default, a strong… */
	password?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphPermissionScope = {
	/** A description of the delegated permissions, intended to be read by an administrator granting the permission on behalf of all users. This text appears in tenant-wide admin consent experiences. */
	adminConsentDescription?: string | null;
	/** The permission's title, intended to be read by an administrator granting the permission on behalf of all users. */
	adminConsentDisplayName?: string | null;
	/** Unique delegated permission identifier inside the collection of delegated permissions defined for a resource application. */
	id?: string | null;
	/** When you create or update a permission, this property must be set to true (which is the default). To delete a permission, this property must first be set to false. At that point, in a subsequent call, the permission may be removed. */
	isEnabled?: boolean | null;
	origin?: string | null;
	/** The possible values are: User and Admin. Specifies whether this delegated permission should be considered safe for non-admin users to consent to on behalf of themselves, or whether an administrator consent should always be required. While Microsoft Graph defines the default consent requirement… */
	type?: string | null;
	/** A description of the delegated permissions, intended to be read by a user granting the permission on their own behalf. This text appears in consent experiences where the user is consenting only on behalf of themselves. */
	userConsentDescription?: string | null;
	/** A title for the permission, intended to be read by a user granting the permission on their own behalf. This text appears in consent experiences where the user is consenting only on behalf of themselves. */
	userConsentDisplayName?: string | null;
	/** Specifies the value to include in the scp (scope) claim in access tokens. Must not exceed 120 characters in length. Allowed characters are : ! # $ % & ' ( ) * + , - . / : ; = ? @ [ ] ^ + _ { } ~, and characters in the ranges 0-9, A-Z and a-z. Any other character, including the space character,… */
	value?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphPersistentBrowserSessionControl =
	MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControl & {
		/** The possible values are: always, never. */
		mode?:
			| (
					| MicrosoftEntraIdMicrosoftGraphPersistentBrowserSessionMode
					| Record<string, MicrosoftEntraIdJsonValue>
					| null
			  )
			| null;
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphPersistentBrowserSessionMode = string;

export type MicrosoftEntraIdMicrosoftGraphPolicyDeletableItem = {
	deletedDateTime?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphPreAuthorizedApplication = {
	/** The unique identifier for the application. */
	appId?: string | null;
	/** The unique identifier for the oauth2PermissionScopes the application requires. */
	delegatedPermissionIds?: Array<string> | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphPublicClientApplication = {
	/** Specifies the URLs where user tokens are sent for sign-in, or the redirect URIs where OAuth 2.0 authorization codes and access tokens are sent. For iOS and macOS apps, specify the value following the syntax msauth.{BUNDLEID}://auth, replacing '{BUNDLEID}'. For example, if the bundle ID is… */
	redirectUris?: Array<string> | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphRedirectUriSettings = {
	index?: number | null;
	uri?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphRequiredResourceAccess = {
	/** The list of OAuth2.0 permission scopes and app roles that the application requires from the specified resource. */
	resourceAccess?: Array<MicrosoftEntraIdMicrosoftGraphResourceAccess> | null;
	/** The unique identifier for the resource that the application requires access to. This should be equal to the appId declared on the target resource application. */
	resourceAppId?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphResourceAccess = {
	/** The unique identifier of an app role or delegated permission exposed by the resource application. For delegated permissions, this should match the id property of one of the delegated permissions in the oauth2PermissionScopes collection of the resource application's service principal. For app… */
	id?: string | null;
	/** Specifies whether the id property references a delegated permission or an app role (application permission). The possible values are: Scope (for delegated permissions) or Role (for app roles). */
	type?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphRiskLevel = string;

export type MicrosoftEntraIdMicrosoftGraphScopedRoleMembership =
	MicrosoftEntraIdMicrosoftGraphEntity & {
		/** Unique identifier for the administrative unit that the directory role is scoped to */
		administrativeUnitId?: string | null;
		/** Unique identifier for the directory role that the member is in. */
		roleId?: string | null;
		roleMemberInfo?: MicrosoftEntraIdMicrosoftGraphIdentity | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphSecureSignInSessionControl =
	MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControl & {
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphServicePrincipal =
	MicrosoftEntraIdMicrosoftGraphDirectoryObject & {
		/** true if the service principal account is enabled; otherwise, false. If set to false, then no users are able to sign in to this app, even if they're assigned to it. Supports $filter (eq, ne, not, in). */
		accountEnabled?: boolean | null;
		/** Used to retrieve service principals by subscription, identify resource group and full resource IDs for managed identities. Supports $filter (eq, not, ge, le, startsWith). */
		alternativeNames?: Array<string> | null;
		/** The description exposed by the associated application. */
		appDescription?: string | null;
		/** The display name exposed by the associated application. Maximum length is 256 characters. */
		appDisplayName?: string | null;
		/** The unique identifier for the associated application (its appId property). Alternate key. Supports $filter (eq, ne, not, in, startsWith). */
		appId?: string | null;
		/** Unique identifier of the applicationTemplate. Supports $filter (eq, not, ne). Read-only. null if the service principal wasn't created from an application template. */
		applicationTemplateId?: string | null;
		/** Contains the tenant ID where the application is registered. This is applicable only to service principals backed by applications. Supports $filter (eq, ne, NOT, ge, le). */
		appOwnerOrganizationId?: string | null;
		/** Specifies whether users or other service principals need to be granted an app role assignment for this service principal before users can sign in or apps can get tokens. The default value is false. Not nullable. Supports $filter (eq, ne, NOT). */
		appRoleAssignmentRequired?: boolean | null;
		/** The appId of the application that created this service principal. Set internally by Microsoft Entra ID. Read-only. */
		createdByAppId?: string | null;
		/** Free text field to provide an internal end-user facing description of the service principal. End-user portals such MyApps displays the application description in this field. The maximum allowed size is 1,024 characters. Supports $filter (eq, ne, not, ge, le, startsWith) and $search. */
		description?: string | null;
		/** Specifies whether Microsoft has disabled the registered application. The possible values are: null (default value), NotDisabled, and DisabledDueToViolationOfServicesAgreement (reasons include suspicious, abusive, or malicious activity, or a violation of the Microsoft Services Agreement).… */
		disabledByMicrosoftStatus?: string | null;
		/** The display name for the service principal. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values), $search, and $orderby. */
		displayName?: string | null;
		/** Home page or landing page of the application. */
		homepage?: string | null;
		isDisabled?: boolean | null;
		/** Specifies the URL where the service provider redirects the user to Microsoft Entra ID to authenticate. Microsoft Entra ID uses the URL to launch the application from Microsoft 365 or the Microsoft Entra My Apps. When blank, Microsoft Entra ID performs IdP-initiated sign-on for applications… */
		loginUrl?: string | null;
		/** Specifies the URL that the Microsoft's authorization service uses to sign out a user using OpenID Connect front-channel, back-channel, or SAML sign out protocols. */
		logoutUrl?: string | null;
		/** Free text field to capture information about the service principal, typically used for operational purposes. Maximum allowed size is 1,024 characters. */
		notes?: string | null;
		/** Specifies the list of email addresses where Microsoft Entra ID sends a notification when the active certificate is near the expiration date. This is only for the certificates used to sign the SAML token issued for Microsoft Entra Gallery applications. */
		notificationEmailAddresses?: Array<string> | null;
		/** Specifies the single sign-on mode configured for this application. Microsoft Entra ID uses the preferred single sign-on mode to launch the application from Microsoft 365 or the My Apps portal. The supported values are password, saml, notSupported, and oidc. Note: This field might be null for… */
		preferredSingleSignOnMode?: string | null;
		/** This property can be used on SAML applications (apps that have preferredSingleSignOnMode set to saml) to control which certificate is used to sign the SAML responses. For applications that aren't SAML, don't write or otherwise rely on this property. */
		preferredTokenSigningKeyThumbprint?: string | null;
		/** The URLs that user tokens are sent to for sign in with the associated application, or the redirect URIs that OAuth 2.0 authorization codes and access tokens are sent to for the associated application. Not nullable. */
		replyUrls?: Array<string> | null;
		/** Contains the list of identifiersUris, copied over from the associated application. Additional values can be added to hybrid applications. These values can be used to identify the permissions exposed by this app within Microsoft Entra ID. For example,Client apps can specify a resource URI that is… */
		servicePrincipalNames?: Array<string> | null;
		/** Identifies whether the service principal represents an application, a managed identity, or a legacy application. This property is set by Microsoft Entra ID internally. The servicePrincipalType property can be set to three different values: Application - A service principal that represents an… */
		servicePrincipalType?: string | null;
		/** Specifies the Microsoft accounts that are supported for the current application. Read-only. Supported values are:AzureADMyOrg: Users with a Microsoft work or school account in my organization's Microsoft Entra tenant (single-tenant).AzureADMultipleOrgs: Users with a Microsoft work or school… */
		signInAudience?: string | null;
		/** Custom strings that can be used to categorize and identify the service principal. Not nullable. The value is the union of strings set here and on the associated application entity's tags property.Supports $filter (eq, not, ge, le, startsWith). */
		tags?: Array<string> | null;
		/** Specifies the keyId of a public key from the keyCredentials collection. When configured, Microsoft Entra ID issues tokens for this application encrypted using the key specified by this property. The application code that receives the encrypted token must use the matching private key to decrypt… */
		tokenEncryptionKeyId?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphServicePrincipalCollectionResponse =
	MicrosoftEntraIdBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftEntraIdMicrosoftGraphServicePrincipal> | null;
	};

export type MicrosoftEntraIdMicrosoftGraphSignInFrequencyAuthenticationType =
	string;

export type MicrosoftEntraIdMicrosoftGraphSignInFrequencyInterval = string;

export type MicrosoftEntraIdMicrosoftGraphSignInFrequencySessionControl =
	MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControl & {
		/** The possible values are primaryAndSecondaryAuthentication, secondaryAuthentication, unknownFutureValue. This property isn't required when using frequencyInterval with the value of timeBased. */
		authenticationType?:
			| (
					| MicrosoftEntraIdMicrosoftGraphSignInFrequencyAuthenticationType
					| Record<string, MicrosoftEntraIdJsonValue>
					| null
			  )
			| null;
		/** The possible values are timeBased, everyTime, unknownFutureValue. Sign-in frequency of everyTime is available for risky users, risky sign-ins, and Intune device enrollment. For more information, see Require reauthentication every time. */
		frequencyInterval?:
			| (
					| MicrosoftEntraIdMicrosoftGraphSignInFrequencyInterval
					| Record<string, MicrosoftEntraIdJsonValue>
					| null
			  )
			| null;
		/** The possible values are: days, hours. */
		type?:
			| (
					| MicrosoftEntraIdMicrosoftGraphSigninFrequencyType
					| Record<string, MicrosoftEntraIdJsonValue>
					| null
			  )
			| null;
		/** The number of days or hours. */
		value?: number | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphSigninFrequencyType = string;

export type MicrosoftEntraIdMicrosoftGraphSpaApplication = {
	/** Specifies the URLs where user tokens are sent for sign-in, or the redirect URIs where OAuth 2.0 authorization codes and access tokens are sent. */
	redirectUris?: Array<string> | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdMicrosoftGraphUser =
	MicrosoftEntraIdMicrosoftGraphDirectoryObject & {
		/** A freeform text entry field for the user to describe themselves. Requires $select to retrieve. */
		aboutMe?: string | null;
		/** true if the account is enabled; otherwise, false. This property is required when a user is created. Requires $select to retrieve. Supports $filter (eq, ne, not, and in). This property is subject to sensitive action restrictions; only specific privileged administrator roles can update it. */
		accountEnabled?: boolean | null;
		/** Sets the age group of the user. Allowed values: null, Minor, NotAdult, and Adult. For more information, see legal age group property definitions. Requires $select to retrieve. Supports $filter (eq, ne, not, and in). */
		ageGroup?: string | null;
		/** The birthday of the user. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014, is 2014-01-01T00:00:00Z. Requires $select to retrieve. */
		birthday?: string | null;
		/** The telephone numbers for the user. NOTE: Although it's a string collection, only one number can be set for this property. Read-only for users synced from the on-premises directory. Returned by default. Supports $filter (eq, not, ge, le, startsWith). This property is subject to sensitive action… */
		businessPhones?: Array<string> | null;
		/** The city where the user is located. Maximum length is 128 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		city?: string | null;
		/** The name of the company that the user is associated with. This property can be useful for describing the company that a guest comes from. The maximum length is 64 characters.Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		companyName?: string | null;
		/** Sets whether consent was obtained for minors. Allowed values: null, Granted, Denied, and NotRequired. For more information, see legal age group property definitions. Requires $select to retrieve. Supports $filter (eq, ne, not, and in). */
		consentProvidedForMinor?: string | null;
		/** The country or region where the user is located; for example, US or UK. Maximum length is 128 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		country?: string | null;
		/** The date and time the user was created, in ISO 8601 format and UTC. The value can't be modified and is automatically populated when the entity is created. Nullable. For on-premises users, the value represents when they were first created in Microsoft Entra ID. Property is null for some users… */
		createdDateTime?: string | null;
		/** Indicates whether the user account was created through one of the following methods: As a regular school or work account (null). As an external account (Invitation). As a local account for an Azure Active Directory B2C tenant (LocalAccount). Through self-service sign-up by an internal user using… */
		creationType?: string | null;
		/** The name of the department in which the user works. Maximum length is 64 characters. Requires $select to retrieve. Supports $filter (eq, ne, not , ge, le, in, and eq on null values). */
		department?: string | null;
		/** The limit on the maximum number of devices that the user is permitted to enroll. Allowed values are 5 or 1000. */
		deviceEnrollmentLimit?: number | null;
		/** The name displayed in the address book for the user. This value is usually the combination of the user's first name, middle initial, and family name. This property is required when a user is created and it can't be cleared during updates. Maximum length is 256 characters. Returned by default.… */
		displayName?: string | null;
		/** The date and time when the user was hired or will start work in a future hire. Requires $select to retrieve. Supports $filter (eq, ne, not , ge, le, in). */
		employeeHireDate?: string | null;
		/** The employee identifier assigned to the user by the organization. The maximum length is 16 characters. Requires $select to retrieve. Supports $filter (eq, ne, not , ge, le, in, startsWith, and eq on null values). */
		employeeId?: string | null;
		/** The date and time when the user left or will leave the organization. To read this property, the calling app must be assigned the User-LifeCycleInfo.Read.All permission. To write this property, the calling app must be assigned the User.Read.All and User-LifeCycleInfo.ReadWrite.All permissions. To… */
		employeeLeaveDateTime?: string | null;
		/** Captures enterprise worker type. For example, Employee, Contractor, Consultant, or Vendor. Requires $select to retrieve. Supports $filter (eq, ne, not , ge, le, in, startsWith). */
		employeeType?: string | null;
		/** For a guest invited to the tenant using the invitation API, this property represents the invited user's invitation status. For invited users, the state can be PendingAcceptance or Accepted, or null for all other users. Requires $select to retrieve. Supports $filter (eq, ne, not , in). */
		externalUserState?: string | null;
		/** Shows the timestamp for the latest change to the externalUserState property. Requires $select to retrieve. Supports $filter (eq, ne, not , in). */
		externalUserStateChangeDateTime?: string | null;
		/** The fax number of the user. Requires $select to retrieve. Supports $filter (eq, ne, not , ge, le, in, startsWith, and eq on null values). */
		faxNumber?: string | null;
		/** The given name (first name) of the user. Maximum length is 64 characters. Returned by default. Supports $filter (eq, ne, not , ge, le, in, startsWith, and eq on null values). */
		givenName?: string | null;
		/** The hire date of the user. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014, is 2014-01-01T00:00:00Z. Requires $select to retrieve. Note: This property is specific to SharePoint in Microsoft 365. We… */
		hireDate?: string | null;
		identityParentId?: string | null;
		/** The instant message voice-over IP (VOIP) session initiation protocol (SIP) addresses for the user. Read-only. Requires $select to retrieve. Supports $filter (eq, not, ge, le, startsWith). */
		imAddresses?: Array<string | null> | null;
		/** A list for the user to describe their interests. Requires $select to retrieve. */
		interests?: Array<string | null> | null;
		/** true if the user is a member of a restricted management administrative unit. If not set, the default value is null and the default behavior is false. Read-only. To manage a user who is a member of a restricted management administrative unit, the administrator or calling app must be assigned a… */
		isManagementRestricted?: boolean | null;
		/** Don't use – reserved for future use. */
		isResourceAccount?: boolean | null;
		/** The user's job title. Maximum length is 128 characters. Returned by default. Supports $filter (eq, ne, not , ge, le, in, startsWith, and eq on null values). */
		jobTitle?: string | null;
		/** The time when this Microsoft Entra user last changed their password or when their password was created, whichever date the latest action was performed. The date and time information uses ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z.… */
		lastPasswordChangeDateTime?: string | null;
		/** Used by enterprise applications to determine the legal age group of the user. This property is read-only and calculated based on ageGroup and consentProvidedForMinor properties. Allowed values: null, Undefined, MinorWithOutParentalConsent, MinorWithParentalConsent,… */
		legalAgeGroupClassification?: string | null;
		/** The SMTP address for the user, for example, jeff@contoso.com. Changes to this property update the user's proxyAddresses collection to include the value as an SMTP address. This property can't contain accent characters. NOTE: We don't recommend updating this property for Azure AD B2C user… */
		mail?: string | null;
		/** The mail alias for the user. This property must be specified when a user is created. Maximum length is 64 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		mailNickname?: string | null;
		/** The primary cellular telephone number for the user. Read-only for users synced from the on-premises directory. Maximum length is 64 characters. Returned by default. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values) and $search. This property is subject to sensitive… */
		mobilePhone?: string | null;
		/** The URL for the user's site. Requires $select to retrieve. */
		mySite?: string | null;
		/** The office location in the user's place of business. Returned by default. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		officeLocation?: string | null;
		/** Contains the on-premises Active Directory distinguished name or DN. The property is only populated for customers who are synchronizing their on-premises directory to Microsoft Entra ID via Microsoft Entra Connect. Read-only. Requires $select to retrieve. */
		onPremisesDistinguishedName?: string | null;
		/** Contains the on-premises domainFQDN, also called dnsDomainName synchronized from the on-premises directory. The property is only populated for customers who are synchronizing their on-premises directory to Microsoft Entra ID via Microsoft Entra Connect. Read-only. Requires $select to retrieve. */
		onPremisesDomainName?: string | null;
		/** This property is used to associate an on-premises Active Directory user account to their Microsoft Entra user object. This property must be specified when creating a new user account in the Graph if you're using a federated domain for the user's userPrincipalName (UPN) property. NOTE: The $ and… */
		onPremisesImmutableId?: string | null;
		/** Indicates the last time at which the object was synced with the on-premises directory; for example: 2013-02-16T03:04:54Z. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z.… */
		onPremisesLastSyncDateTime?: string | null;
		/** Contains the on-premises samAccountName synchronized from the on-premises directory. The property is only populated for customers who are synchronizing their on-premises directory to Microsoft Entra ID via Microsoft Entra Connect. Read-only. Requires $select to retrieve. Supports $filter (eq,… */
		onPremisesSamAccountName?: string | null;
		/** Contains the on-premises security identifier (SID) for the user that was synchronized from on-premises to the cloud. Read-only. Requires $select to retrieve. Supports $filter (eq including on null values). */
		onPremisesSecurityIdentifier?: string | null;
		/** true if this user object is currently being synced from an on-premises Active Directory (AD); otherwise the user isn't being synced and can be managed in Microsoft Entra ID. Read-only. Requires $select to retrieve. Supports $filter (eq, ne, not, in, and eq on null values). */
		onPremisesSyncEnabled?: boolean | null;
		/** Contains the on-premises userPrincipalName synchronized from the on-premises directory. The property is only populated for customers who are synchronizing their on-premises directory to Microsoft Entra ID via Microsoft Entra Connect. Read-only. Requires $select to retrieve. Supports $filter (eq,… */
		onPremisesUserPrincipalName?: string | null;
		/** A list of other email addresses for the user; for example: ['bob@contoso.com', 'Robert@fabrikam.com']. Can store up to 250 values, each with a limit of 250 characters. NOTE: This property can't contain accent characters. Requires $select to retrieve. Supports $filter (eq, not, ge, le, in,… */
		otherMails?: Array<string> | null;
		/** Specifies password policies for the user. This value is an enumeration with one possible value being DisableStrongPassword, which allows weaker passwords than the default policy to be specified. DisablePasswordExpiration can also be specified. The two might be specified together; for example:… */
		passwordPolicies?: string | null;
		/** Specifies the password profile for the user. The profile contains the user's password. This property is required when a user is created. The password in the profile must satisfy minimum requirements as specified by the passwordPolicies property. By default, a strong password is required.… */
		passwordProfile?:
			| (
					| MicrosoftEntraIdMicrosoftGraphPasswordProfile
					| Record<string, MicrosoftEntraIdJsonValue>
					| null
			  )
			| null;
		/** A list for the user to enumerate their past projects. Requires $select to retrieve. */
		pastProjects?: Array<string | null> | null;
		/** The postal code for the user's postal address. The postal code is specific to the user's country or region. In the United States of America, this attribute contains the ZIP code. Maximum length is 40 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith,… */
		postalCode?: string | null;
		/** The preferred data location for the user. For more information, see OneDrive Online Multi-Geo. */
		preferredDataLocation?: string | null;
		/** The preferred language for the user. The preferred language format is based on RFC 4646. The name is a combination of an ISO 639 two-letter lowercase culture code associated with the language, and an ISO 3166 two-letter uppercase subculture code associated with the country or region. Example:… */
		preferredLanguage?: string | null;
		/** The preferred name for the user. Not Supported. This attribute returns an empty string.Requires $select to retrieve. */
		preferredName?: string | null;
		/** For example: ['SMTP: bob@contoso.com', 'smtp: bob@sales.contoso.com']. Changes to the mail property update this collection to include the value as an SMTP address. For more information, see mail and proxyAddresses properties. The proxy address prefixed with SMTP (capitalized) is the primary… */
		proxyAddresses?: Array<string> | null;
		/** A list for the user to enumerate their responsibilities. Requires $select to retrieve. */
		responsibilities?: Array<string | null> | null;
		/** A list for the user to enumerate the schools they attended. Requires $select to retrieve. */
		schools?: Array<string | null> | null;
		/** Security identifier (SID) of the user, used in Windows scenarios. Read-only. Returned by default. Supports $select and $filter (eq, not, ge, le, startsWith). */
		securityIdentifier?: string | null;
		/** Do not use in Microsoft Graph. Manage this property through the Microsoft 365 admin center instead. Represents whether the user should be included in the Outlook global address list. See Known issue. */
		showInAddressList?: boolean | null;
		/** Any refresh tokens or session tokens (session cookies) issued before this time are invalid. Applications get an error when using an invalid refresh or session token to acquire a delegated access token (to access APIs such as Microsoft Graph). If this happens, the application needs to acquire a… */
		signInSessionsValidFromDateTime?: string | null;
		/** A list for the user to enumerate their skills. Requires $select to retrieve. */
		skills?: Array<string | null> | null;
		/** The state or province in the user's address. Maximum length is 128 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		state?: string | null;
		/** The street address of the user's place of business. Maximum length is 1,024 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		streetAddress?: string | null;
		/** The user's surname (family name or last name). Maximum length is 64 characters. Returned by default. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		surname?: string | null;
		/** A two-letter country code (ISO standard 3166). Required for users that are assigned licenses due to legal requirements to check for availability of services in countries/regions. Examples include: US, JP, and GB. Not nullable. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le,… */
		usageLocation?: string | null;
		/** The user principal name (UPN) of the user. The UPN is an Internet-style sign-in name for the user based on the Internet standard RFC 822. By convention, this value should map to the user's email name. The general format is alias@domain, where the domain must be present in the tenant's collection… */
		userPrincipalName?: string | null;
		/** A string value that can be used to classify user types in your directory. The possible values are Member and Guest. Requires $select to retrieve. Supports $filter (eq, ne, not, in, and eq on null values). NOTE: For more information about the permissions for members and guests, see What are the… */
		userType?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftEntraIdMicrosoftGraphUserCollectionResponse =
	MicrosoftEntraIdBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftEntraIdMicrosoftGraphUser> | null;
	};

export type MicrosoftEntraIdMicrosoftGraphWebApplication = {
	/** Home page or landing page of the application. */
	homePageUrl?: string | null;
	/** Specifies whether this web application can request tokens using the OAuth 2.0 implicit flow. */
	implicitGrantSettings?:
		| (
				| MicrosoftEntraIdMicrosoftGraphImplicitGrantSettings
				| Record<string, MicrosoftEntraIdJsonValue>
				| null
		  )
		| null;
	/** Specifies the URL that is used by Microsoft's authorization service to log out a user using front-channel, back-channel or SAML logout protocols. */
	logoutUrl?: string | null;
	/** Specifies the URLs where user tokens are sent for sign-in, or the redirect URIs where OAuth 2.0 authorization codes and access tokens are sent. */
	redirectUris?: Array<string> | null;
	redirectUriSettings?: Array<MicrosoftEntraIdMicrosoftGraphRedirectUriSettings> | null;
	'@odata.type'?: string | null;
};

export type MicrosoftEntraIdOperationInputs = {
	'applications.addOwner': {
		/** The unique identifier of application */
		applicationId: string;
		'@odata.id': string;
	};
	'applications.create': {
		/** Specifies settings for an application that implements a web API. */
		api?:
			| MicrosoftEntraIdMicrosoftGraphApiApplicationInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** The collection of roles defined for the application. With app role assignments, these roles can be assigned to users, groups, or service principals associated with other applications. Not nullable. App roles and exposed delegated permission scopes (api.oauth2PermissionScopes) share a default… */
		appRoles?: Array<MicrosoftEntraIdMicrosoftGraphAppRoleInput>;
		/** Free text field to provide a description of the application object to end users. The maximum allowed size is 1,024 characters. Supports $filter (eq, ne, not, ge, le, startsWith) and $search. */
		description?: string | null;
		/** The display name for the application. Maximum length is 256 characters. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values), $search, and $orderby. */
		displayName: string | null;
		/** Configures the groups claim issued in a user or OAuth 2.0 access token that the application expects. To set this attribute, use one of the following valid string values: None, SecurityGroup (for security groups and Microsoft Entra roles), All (this gets all of the security groups, distribution… */
		groupMembershipClaims?: string | null;
		/** Also known as App ID URI, this value is set when an application is used as a resource app. The identifierUris acts as the prefix for the scopes you reference in your API's code, and it must be globally unique across Microsoft Entra ID. For more information on valid identifierUris patterns and… */
		identifierUris?: Array<string>;
		/** Basic profile information of the application such as app's marketing, support, terms of service and privacy statement URLs. The terms of service and privacy statement are surfaced to users through the user consent experience. For more info, see How to: Add Terms of service and privacy statement… */
		info?:
			| MicrosoftEntraIdMicrosoftGraphInformationalUrlInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** Specifies the fallback application type as public client, such as an installed application running on a mobile device. The default value is false, which means the fallback application type is confidential client such as a web app. There are certain scenarios where Microsoft Entra ID can't… */
		isFallbackPublicClient?: boolean | null;
		/** Application developers can configure optional claims in their Microsoft Entra applications to specify the claims that are sent to their application by the Microsoft security token service. For more information, see How to: Provide optional claims to your app. */
		optionalClaims?:
			| MicrosoftEntraIdMicrosoftGraphOptionalClaimsInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** Specifies settings for installed clients such as desktop or mobile devices. */
		publicClient?:
			| MicrosoftEntraIdMicrosoftGraphPublicClientApplicationInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** Specifies the resources that the application needs to access. This property also specifies the set of delegated permissions and application roles that it needs for each of those resources. This configuration of access to the required resources drives the consent experience. No more than 50… */
		requiredResourceAccess?: Array<MicrosoftEntraIdMicrosoftGraphRequiredResourceAccessInput>;
		/** Specifies the Microsoft accounts that are supported for the current application. The possible values are: AzureADMyOrg (default), AzureADMultipleOrgs, AzureADandPersonalMicrosoftAccount, and PersonalMicrosoftAccount. See more in the table. The value of this object also limits the number of… */
		signInAudience?: string | null;
		/** Specifies settings for a single-page application, including sign out URLs and redirect URIs for authorization codes and access tokens. */
		spa?:
			| MicrosoftEntraIdMicrosoftGraphSpaApplicationInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** Custom strings that can be used to categorize and identify the application. Not nullable. Strings added here will also appear in the tags property of any associated service principals.Supports $filter (eq, not, ge, le, startsWith) and $search. */
		tags?: Array<string>;
		/** Specifies settings for a web application. */
		web?:
			| MicrosoftEntraIdMicrosoftGraphWebApplicationInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
	};
	'applications.delete': {
		/** The unique identifier of application */
		applicationId: string;
		/** ETag */
		ifMatch?: string;
	};
	'applications.delta': {
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'applications.get': {
		/** The unique identifier of application */
		applicationId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'applications.list': {
		/** Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries */
		consistencyLevel?: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'applications.listOwners': {
		/** The unique identifier of application */
		applicationId: string;
		/** Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries */
		consistencyLevel?: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'applications.removeOwner': {
		/** The unique identifier of application */
		applicationId: string;
		/** The unique identifier of directoryObject */
		directoryObjectId: string;
		/** ETag */
		ifMatch?: string;
	};
	'applications.update': {
		/** The unique identifier of application */
		applicationId: string;
		/** Specifies settings for an application that implements a web API. */
		api?:
			| MicrosoftEntraIdMicrosoftGraphApiApplicationInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** The collection of roles defined for the application. With app role assignments, these roles can be assigned to users, groups, or service principals associated with other applications. Not nullable. App roles and exposed delegated permission scopes (api.oauth2PermissionScopes) share a default… */
		appRoles?: Array<MicrosoftEntraIdMicrosoftGraphAppRoleInput>;
		/** Free text field to provide a description of the application object to end users. The maximum allowed size is 1,024 characters. Supports $filter (eq, ne, not, ge, le, startsWith) and $search. */
		description?: string | null;
		/** The display name for the application. Maximum length is 256 characters. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values), $search, and $orderby. */
		displayName?: string | null;
		/** Configures the groups claim issued in a user or OAuth 2.0 access token that the application expects. To set this attribute, use one of the following valid string values: None, SecurityGroup (for security groups and Microsoft Entra roles), All (this gets all of the security groups, distribution… */
		groupMembershipClaims?: string | null;
		/** Also known as App ID URI, this value is set when an application is used as a resource app. The identifierUris acts as the prefix for the scopes you reference in your API's code, and it must be globally unique across Microsoft Entra ID. For more information on valid identifierUris patterns and… */
		identifierUris?: Array<string>;
		/** Basic profile information of the application such as app's marketing, support, terms of service and privacy statement URLs. The terms of service and privacy statement are surfaced to users through the user consent experience. For more info, see How to: Add Terms of service and privacy statement… */
		info?:
			| MicrosoftEntraIdMicrosoftGraphInformationalUrlInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** Specifies the fallback application type as public client, such as an installed application running on a mobile device. The default value is false, which means the fallback application type is confidential client such as a web app. There are certain scenarios where Microsoft Entra ID can't… */
		isFallbackPublicClient?: boolean | null;
		/** Application developers can configure optional claims in their Microsoft Entra applications to specify the claims that are sent to their application by the Microsoft security token service. For more information, see How to: Provide optional claims to your app. */
		optionalClaims?:
			| MicrosoftEntraIdMicrosoftGraphOptionalClaimsInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** Specifies settings for installed clients such as desktop or mobile devices. */
		publicClient?:
			| MicrosoftEntraIdMicrosoftGraphPublicClientApplicationInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** Specifies the resources that the application needs to access. This property also specifies the set of delegated permissions and application roles that it needs for each of those resources. This configuration of access to the required resources drives the consent experience. No more than 50… */
		requiredResourceAccess?: Array<MicrosoftEntraIdMicrosoftGraphRequiredResourceAccessInput>;
		/** Specifies the Microsoft accounts that are supported for the current application. The possible values are: AzureADMyOrg (default), AzureADMultipleOrgs, AzureADandPersonalMicrosoftAccount, and PersonalMicrosoftAccount. See more in the table. The value of this object also limits the number of… */
		signInAudience?: string | null;
		/** Specifies settings for a single-page application, including sign out URLs and redirect URIs for authorization codes and access tokens. */
		spa?:
			| MicrosoftEntraIdMicrosoftGraphSpaApplicationInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** Custom strings that can be used to categorize and identify the application. Not nullable. Strings added here will also appear in the tags property of any associated service principals.Supports $filter (eq, not, ge, le, startsWith) and $search. */
		tags?: Array<string>;
		/** Specifies settings for a web application. */
		web?:
			| MicrosoftEntraIdMicrosoftGraphWebApplicationInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
	};
	'conditionalAccessPolicies.create': {
		conditions: MicrosoftEntraIdMicrosoftGraphConditionalAccessConditionSetInput;
		/** Specifies a display name for the conditionalAccessPolicy object. */
		displayName: string;
		/** Specifies the grant controls that must be fulfilled to pass the policy. */
		grantControls?:
			| MicrosoftEntraIdMicrosoftGraphConditionalAccessGrantControlsInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** Specifies the session controls that are enforced after sign-in. */
		sessionControls?:
			| MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControlsInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		state: MicrosoftEntraIdMicrosoftGraphConditionalAccessPolicyStateInput;
	};
	'conditionalAccessPolicies.delete': {
		/** The unique identifier of conditionalAccessPolicy */
		conditionalAccessPolicyId: string;
		/** ETag */
		ifMatch?: string;
	};
	'conditionalAccessPolicies.get': {
		/** The unique identifier of conditionalAccessPolicy */
		conditionalAccessPolicyId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'conditionalAccessPolicies.list': {
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'conditionalAccessPolicies.update': {
		/** The unique identifier of conditionalAccessPolicy */
		conditionalAccessPolicyId: string;
		conditions?: MicrosoftEntraIdMicrosoftGraphConditionalAccessConditionSetInput;
		/** Specifies a display name for the conditionalAccessPolicy object. */
		displayName?: string;
		/** Specifies the grant controls that must be fulfilled to pass the policy. */
		grantControls?:
			| MicrosoftEntraIdMicrosoftGraphConditionalAccessGrantControlsInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** Specifies the session controls that are enforced after sign-in. */
		sessionControls?:
			| MicrosoftEntraIdMicrosoftGraphConditionalAccessSessionControlsInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		state?: MicrosoftEntraIdMicrosoftGraphConditionalAccessPolicyStateInput;
	};
	'directoryRoles.activate': {
		roleTemplateId: string;
	};
	'directoryRoles.addMember': {
		/** The unique identifier of directoryRole */
		directoryRoleId: string;
		'@odata.id': string;
	};
	'directoryRoles.delta': {
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'directoryRoles.get': {
		/** The unique identifier of directoryRole */
		directoryRoleId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'directoryRoles.list': {
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'directoryRoles.listMembers': {
		/** The unique identifier of directoryRole */
		directoryRoleId: string;
		/** Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries */
		consistencyLevel?: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'directoryRoles.removeMember': {
		/** The unique identifier of directoryRole */
		directoryRoleId: string;
		/** The unique identifier of directoryObject */
		directoryObjectId: string;
		/** ETag */
		ifMatch?: string;
	};
	'groups.addMember': {
		/** The unique identifier of group */
		groupId: string;
		'@odata.id': string;
	};
	'groups.addOwner': {
		/** The unique identifier of group */
		groupId: string;
		'@odata.id': string;
	};
	'groups.create': {
		/** An optional description for the group. Returned by default. Supports $filter (eq, ne, not, ge, le, startsWith) and $search. */
		description?: string | null;
		/** The display name for the group. This property is required when a group is created and can't be cleared during updates. Maximum length is 256 characters. Returned by default. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values), $search, and $orderby. */
		displayName: string | null;
		/** Specifies the group type and its membership. If the collection contains Unified, the group is a Microsoft 365 group; otherwise, it's either a security group or a distribution group. For details, see groups overview.If the collection includes DynamicMembership, the group has dynamic membership;… */
		groupTypes?: Array<string>;
		/** Specifies whether the group is mail-enabled. Required. Returned by default. Supports $filter (eq, ne, not). */
		mailEnabled: boolean | null;
		/** The mail alias for the group, unique for Microsoft 365 groups in the organization. Maximum length is 64 characters. This property can contain only characters in the ASCII character set 0 - 127 except the following characters: @ () / [] ' ; : <> , SPACE. Required. Returned by default. Supports… */
		mailNickname: string | null;
		/** The rule that determines members for this group if the group is a dynamic group (groupTypes contains DynamicMembership). For more information about the syntax of the membership rule, see Membership Rules syntax. Returned by default. Supports $filter (eq, ne, not, ge, le, startsWith). */
		membershipRule?: string | null;
		/** Indicates whether the dynamic membership processing is on or paused. Possible values are On or Paused. Returned by default. Supports $filter (eq, ne, not, in). */
		membershipRuleProcessingState?: string | null;
		/** Specifies whether the group is a security group. Required. Returned by default. Supports $filter (eq, ne, not, in). */
		securityEnabled: boolean | null;
		/** Specifies the group join policy and group content visibility for groups. The possible values are: Private, Public, or HiddenMembership. HiddenMembership can be set only for Microsoft 365 groups when the groups are created. It can't be updated later. Other values of visibility can be updated… */
		visibility?: string | null;
	};
	'groups.delete': {
		/** The unique identifier of group */
		groupId: string;
		/** ETag */
		ifMatch?: string;
	};
	'groups.delta': {
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'groups.get': {
		/** The unique identifier of group */
		groupId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'groups.list': {
		/** Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries */
		consistencyLevel?: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'groups.listMembers': {
		/** The unique identifier of group */
		groupId: string;
		/** Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries */
		consistencyLevel?: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'groups.listMemberships': {
		/** The unique identifier of group */
		groupId: string;
		/** Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries */
		consistencyLevel?: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'groups.listOwners': {
		/** The unique identifier of group */
		groupId: string;
		/** Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries */
		consistencyLevel?: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'groups.listTransitiveMembers': {
		/** The unique identifier of group */
		groupId: string;
		/** Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries */
		consistencyLevel?: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'groups.listTransitiveMemberships': {
		/** The unique identifier of group */
		groupId: string;
		/** Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries */
		consistencyLevel?: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'groups.removeMember': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of directoryObject */
		directoryObjectId: string;
		/** ETag */
		ifMatch?: string;
	};
	'groups.removeOwner': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of directoryObject */
		directoryObjectId: string;
		/** ETag */
		ifMatch?: string;
	};
	'groups.update': {
		/** The unique identifier of group */
		groupId: string;
		/** An optional description for the group. Returned by default. Supports $filter (eq, ne, not, ge, le, startsWith) and $search. */
		description?: string | null;
		/** The display name for the group. This property is required when a group is created and can't be cleared during updates. Maximum length is 256 characters. Returned by default. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values), $search, and $orderby. */
		displayName?: string | null;
		/** Specifies the group type and its membership. If the collection contains Unified, the group is a Microsoft 365 group; otherwise, it's either a security group or a distribution group. For details, see groups overview.If the collection includes DynamicMembership, the group has dynamic membership;… */
		groupTypes?: Array<string>;
		/** Specifies whether the group is mail-enabled. Required. Returned by default. Supports $filter (eq, ne, not). */
		mailEnabled?: boolean | null;
		/** The mail alias for the group, unique for Microsoft 365 groups in the organization. Maximum length is 64 characters. This property can contain only characters in the ASCII character set 0 - 127 except the following characters: @ () / [] ' ; : <> , SPACE. Required. Returned by default. Supports… */
		mailNickname?: string | null;
		/** The rule that determines members for this group if the group is a dynamic group (groupTypes contains DynamicMembership). For more information about the syntax of the membership rule, see Membership Rules syntax. Returned by default. Supports $filter (eq, ne, not, ge, le, startsWith). */
		membershipRule?: string | null;
		/** Indicates whether the dynamic membership processing is on or paused. Possible values are On or Paused. Returned by default. Supports $filter (eq, ne, not, in). */
		membershipRuleProcessingState?: string | null;
		/** Specifies whether the group is a security group. Required. Returned by default. Supports $filter (eq, ne, not, in). */
		securityEnabled?: boolean | null;
		/** Specifies the group join policy and group content visibility for groups. The possible values are: Private, Public, or HiddenMembership. HiddenMembership can be set only for Microsoft 365 groups when the groups are created. It can't be updated later. Other values of visibility can be updated… */
		visibility?: string | null;
	};
	'servicePrincipals.addOwner': {
		/** The unique identifier of servicePrincipal */
		servicePrincipalId: string;
		'@odata.id': string;
	};
	'servicePrincipals.create': {
		/** true if the service principal account is enabled; otherwise, false. If set to false, then no users are able to sign in to this app, even if they're assigned to it. Supports $filter (eq, ne, not, in). */
		accountEnabled?: boolean | null;
		/** The unique identifier for the associated application (its appId property). Alternate key. Supports $filter (eq, ne, not, in, startsWith). */
		appId: string | null;
		/** Specifies whether users or other service principals need to be granted an app role assignment for this service principal before users can sign in or apps can get tokens. The default value is false. Not nullable. Supports $filter (eq, ne, NOT). */
		appRoleAssignmentRequired?: boolean;
		/** Free text field to provide an internal end-user facing description of the service principal. End-user portals such MyApps displays the application description in this field. The maximum allowed size is 1,024 characters. Supports $filter (eq, ne, not, ge, le, startsWith) and $search. */
		description?: string | null;
		/** The display name for the service principal. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values), $search, and $orderby. */
		displayName?: string | null;
		/** Specifies the URL where the service provider redirects the user to Microsoft Entra ID to authenticate. Microsoft Entra ID uses the URL to launch the application from Microsoft 365 or the Microsoft Entra My Apps. When blank, Microsoft Entra ID performs IdP-initiated sign-on for applications… */
		loginUrl?: string | null;
		/** Free text field to capture information about the service principal, typically used for operational purposes. Maximum allowed size is 1,024 characters. */
		notes?: string | null;
		/** Specifies the list of email addresses where Microsoft Entra ID sends a notification when the active certificate is near the expiration date. This is only for the certificates used to sign the SAML token issued for Microsoft Entra Gallery applications. */
		notificationEmailAddresses?: Array<string>;
		/** Specifies the single sign-on mode configured for this application. Microsoft Entra ID uses the preferred single sign-on mode to launch the application from Microsoft 365 or the My Apps portal. The supported values are password, saml, notSupported, and oidc. Note: This field might be null for… */
		preferredSingleSignOnMode?: string | null;
		/** The URLs that user tokens are sent to for sign in with the associated application, or the redirect URIs that OAuth 2.0 authorization codes and access tokens are sent to for the associated application. Not nullable. */
		replyUrls?: Array<string>;
		/** Contains the list of identifiersUris, copied over from the associated application. Additional values can be added to hybrid applications. These values can be used to identify the permissions exposed by this app within Microsoft Entra ID. For example,Client apps can specify a resource URI that is… */
		servicePrincipalNames?: Array<string>;
		/** Custom strings that can be used to categorize and identify the service principal. Not nullable. The value is the union of strings set here and on the associated application entity's tags property.Supports $filter (eq, not, ge, le, startsWith). */
		tags?: Array<string>;
	};
	'servicePrincipals.delete': {
		/** The unique identifier of servicePrincipal */
		servicePrincipalId: string;
		/** ETag */
		ifMatch?: string;
	};
	'servicePrincipals.delta': {
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'servicePrincipals.get': {
		/** The unique identifier of servicePrincipal */
		servicePrincipalId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'servicePrincipals.list': {
		/** Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries */
		consistencyLevel?: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'servicePrincipals.listMemberships': {
		/** The unique identifier of servicePrincipal */
		servicePrincipalId: string;
		/** Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries */
		consistencyLevel?: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'servicePrincipals.listOwners': {
		/** The unique identifier of servicePrincipal */
		servicePrincipalId: string;
		/** Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries */
		consistencyLevel?: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'servicePrincipals.listTransitiveMemberships': {
		/** The unique identifier of servicePrincipal */
		servicePrincipalId: string;
		/** Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries */
		consistencyLevel?: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'servicePrincipals.removeOwner': {
		/** The unique identifier of servicePrincipal */
		servicePrincipalId: string;
		/** The unique identifier of directoryObject */
		directoryObjectId: string;
		/** ETag */
		ifMatch?: string;
	};
	'servicePrincipals.update': {
		/** The unique identifier of servicePrincipal */
		servicePrincipalId: string;
		/** true if the service principal account is enabled; otherwise, false. If set to false, then no users are able to sign in to this app, even if they're assigned to it. Supports $filter (eq, ne, not, in). */
		accountEnabled?: boolean | null;
		/** Specifies whether users or other service principals need to be granted an app role assignment for this service principal before users can sign in or apps can get tokens. The default value is false. Not nullable. Supports $filter (eq, ne, NOT). */
		appRoleAssignmentRequired?: boolean;
		/** Free text field to provide an internal end-user facing description of the service principal. End-user portals such MyApps displays the application description in this field. The maximum allowed size is 1,024 characters. Supports $filter (eq, ne, not, ge, le, startsWith) and $search. */
		description?: string | null;
		/** The display name for the service principal. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values), $search, and $orderby. */
		displayName?: string | null;
		/** Specifies the URL where the service provider redirects the user to Microsoft Entra ID to authenticate. Microsoft Entra ID uses the URL to launch the application from Microsoft 365 or the Microsoft Entra My Apps. When blank, Microsoft Entra ID performs IdP-initiated sign-on for applications… */
		loginUrl?: string | null;
		/** Free text field to capture information about the service principal, typically used for operational purposes. Maximum allowed size is 1,024 characters. */
		notes?: string | null;
		/** Specifies the list of email addresses where Microsoft Entra ID sends a notification when the active certificate is near the expiration date. This is only for the certificates used to sign the SAML token issued for Microsoft Entra Gallery applications. */
		notificationEmailAddresses?: Array<string>;
		/** Specifies the single sign-on mode configured for this application. Microsoft Entra ID uses the preferred single sign-on mode to launch the application from Microsoft 365 or the My Apps portal. The supported values are password, saml, notSupported, and oidc. Note: This field might be null for… */
		preferredSingleSignOnMode?: string | null;
		/** The URLs that user tokens are sent to for sign in with the associated application, or the redirect URIs that OAuth 2.0 authorization codes and access tokens are sent to for the associated application. Not nullable. */
		replyUrls?: Array<string>;
		/** Contains the list of identifiersUris, copied over from the associated application. Additional values can be added to hybrid applications. These values can be used to identify the permissions exposed by this app within Microsoft Entra ID. For example,Client apps can specify a resource URI that is… */
		servicePrincipalNames?: Array<string>;
		/** Custom strings that can be used to categorize and identify the service principal. Not nullable. The value is the union of strings set here and on the associated application entity's tags property.Supports $filter (eq, not, ge, le, startsWith). */
		tags?: Array<string>;
	};
	'users.create': {
		/** true if the account is enabled; otherwise, false. This property is required when a user is created. Requires $select to retrieve. Supports $filter (eq, ne, not, and in). This property is subject to sensitive action restrictions; only specific privileged administrator roles can update it. */
		accountEnabled: boolean | null;
		/** The telephone numbers for the user. NOTE: Although it's a string collection, only one number can be set for this property. Read-only for users synced from the on-premises directory. Returned by default. Supports $filter (eq, not, ge, le, startsWith). This property is subject to sensitive action… */
		businessPhones?: Array<string>;
		/** The city where the user is located. Maximum length is 128 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		city?: string | null;
		/** The name of the company that the user is associated with. This property can be useful for describing the company that a guest comes from. The maximum length is 64 characters.Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		companyName?: string | null;
		/** The country or region where the user is located; for example, US or UK. Maximum length is 128 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		country?: string | null;
		/** The name of the department in which the user works. Maximum length is 64 characters. Requires $select to retrieve. Supports $filter (eq, ne, not , ge, le, in, and eq on null values). */
		department?: string | null;
		/** The name displayed in the address book for the user. This value is usually the combination of the user's first name, middle initial, and family name. This property is required when a user is created and it can't be cleared during updates. Maximum length is 256 characters. Returned by default.… */
		displayName: string | null;
		/** The employee identifier assigned to the user by the organization. The maximum length is 16 characters. Requires $select to retrieve. Supports $filter (eq, ne, not , ge, le, in, startsWith, and eq on null values). */
		employeeId?: string | null;
		/** The given name (first name) of the user. Maximum length is 64 characters. Returned by default. Supports $filter (eq, ne, not , ge, le, in, startsWith, and eq on null values). */
		givenName?: string | null;
		/** The user's job title. Maximum length is 128 characters. Returned by default. Supports $filter (eq, ne, not , ge, le, in, startsWith, and eq on null values). */
		jobTitle?: string | null;
		/** The mail alias for the user. This property must be specified when a user is created. Maximum length is 64 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		mailNickname: string | null;
		/** The primary cellular telephone number for the user. Read-only for users synced from the on-premises directory. Maximum length is 64 characters. Returned by default. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values) and $search. This property is subject to sensitive… */
		mobilePhone?: string | null;
		/** The office location in the user's place of business. Returned by default. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		officeLocation?: string | null;
		/** Specifies the password profile for the user. The profile contains the user's password. This property is required when a user is created. The password in the profile must satisfy minimum requirements as specified by the passwordPolicies property. By default, a strong password is required.… */
		passwordProfile:
			| MicrosoftEntraIdMicrosoftGraphPasswordProfileInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** The postal code for the user's postal address. The postal code is specific to the user's country or region. In the United States of America, this attribute contains the ZIP code. Maximum length is 40 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith,… */
		postalCode?: string | null;
		/** The preferred language for the user. The preferred language format is based on RFC 4646. The name is a combination of an ISO 639 two-letter lowercase culture code associated with the language, and an ISO 3166 two-letter uppercase subculture code associated with the country or region. Example:… */
		preferredLanguage?: string | null;
		/** The state or province in the user's address. Maximum length is 128 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		state?: string | null;
		/** The street address of the user's place of business. Maximum length is 1,024 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		streetAddress?: string | null;
		/** The user's surname (family name or last name). Maximum length is 64 characters. Returned by default. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		surname?: string | null;
		/** A two-letter country code (ISO standard 3166). Required for users that are assigned licenses due to legal requirements to check for availability of services in countries/regions. Examples include: US, JP, and GB. Not nullable. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le,… */
		usageLocation?: string | null;
		/** The user principal name (UPN) of the user. The UPN is an Internet-style sign-in name for the user based on the Internet standard RFC 822. By convention, this value should map to the user's email name. The general format is alias@domain, where the domain must be present in the tenant's collection… */
		userPrincipalName: string | null;
	};
	'users.delete': {
		/** The unique identifier of user */
		userId: string;
		/** ETag */
		ifMatch?: string;
	};
	'users.delta': {
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'users.get': {
		/** The unique identifier of user */
		userId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'users.list': {
		/** Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries */
		consistencyLevel?: string;
		/** Show only the first n items */
		top?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'users.listMemberships': {
		/** The unique identifier of user */
		userId: string;
		/** Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries */
		consistencyLevel?: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'users.listTransitiveMemberships': {
		/** The unique identifier of user */
		userId: string;
		/** Indicates the requested consistency level. Documentation URL: https://docs.microsoft.com/graph/aad-advanced-queries */
		consistencyLevel?: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'users.update': {
		/** The unique identifier of user */
		userId: string;
		/** true if the account is enabled; otherwise, false. This property is required when a user is created. Requires $select to retrieve. Supports $filter (eq, ne, not, and in). This property is subject to sensitive action restrictions; only specific privileged administrator roles can update it. */
		accountEnabled?: boolean | null;
		/** The telephone numbers for the user. NOTE: Although it's a string collection, only one number can be set for this property. Read-only for users synced from the on-premises directory. Returned by default. Supports $filter (eq, not, ge, le, startsWith). This property is subject to sensitive action… */
		businessPhones?: Array<string>;
		/** The city where the user is located. Maximum length is 128 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		city?: string | null;
		/** The name of the company that the user is associated with. This property can be useful for describing the company that a guest comes from. The maximum length is 64 characters.Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		companyName?: string | null;
		/** The country or region where the user is located; for example, US or UK. Maximum length is 128 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		country?: string | null;
		/** The name of the department in which the user works. Maximum length is 64 characters. Requires $select to retrieve. Supports $filter (eq, ne, not , ge, le, in, and eq on null values). */
		department?: string | null;
		/** The name displayed in the address book for the user. This value is usually the combination of the user's first name, middle initial, and family name. This property is required when a user is created and it can't be cleared during updates. Maximum length is 256 characters. Returned by default.… */
		displayName?: string | null;
		/** The employee identifier assigned to the user by the organization. The maximum length is 16 characters. Requires $select to retrieve. Supports $filter (eq, ne, not , ge, le, in, startsWith, and eq on null values). */
		employeeId?: string | null;
		/** The given name (first name) of the user. Maximum length is 64 characters. Returned by default. Supports $filter (eq, ne, not , ge, le, in, startsWith, and eq on null values). */
		givenName?: string | null;
		/** The user's job title. Maximum length is 128 characters. Returned by default. Supports $filter (eq, ne, not , ge, le, in, startsWith, and eq on null values). */
		jobTitle?: string | null;
		/** The mail alias for the user. This property must be specified when a user is created. Maximum length is 64 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		mailNickname?: string | null;
		/** The primary cellular telephone number for the user. Read-only for users synced from the on-premises directory. Maximum length is 64 characters. Returned by default. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values) and $search. This property is subject to sensitive… */
		mobilePhone?: string | null;
		/** The office location in the user's place of business. Returned by default. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		officeLocation?: string | null;
		/** Specifies the password profile for the user. The profile contains the user's password. This property is required when a user is created. The password in the profile must satisfy minimum requirements as specified by the passwordPolicies property. By default, a strong password is required.… */
		passwordProfile?:
			| MicrosoftEntraIdMicrosoftGraphPasswordProfileInput
			| Record<string, MicrosoftEntraIdJsonValue>
			| null;
		/** The postal code for the user's postal address. The postal code is specific to the user's country or region. In the United States of America, this attribute contains the ZIP code. Maximum length is 40 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith,… */
		postalCode?: string | null;
		/** The preferred language for the user. The preferred language format is based on RFC 4646. The name is a combination of an ISO 639 two-letter lowercase culture code associated with the language, and an ISO 3166 two-letter uppercase subculture code associated with the country or region. Example:… */
		preferredLanguage?: string | null;
		/** The state or province in the user's address. Maximum length is 128 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		state?: string | null;
		/** The street address of the user's place of business. Maximum length is 1,024 characters. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		streetAddress?: string | null;
		/** The user's surname (family name or last name). Maximum length is 64 characters. Returned by default. Supports $filter (eq, ne, not, ge, le, in, startsWith, and eq on null values). */
		surname?: string | null;
		/** A two-letter country code (ISO standard 3166). Required for users that are assigned licenses due to legal requirements to check for availability of services in countries/regions. Examples include: US, JP, and GB. Not nullable. Requires $select to retrieve. Supports $filter (eq, ne, not, ge, le,… */
		usageLocation?: string | null;
		/** The user principal name (UPN) of the user. The UPN is an Internet-style sign-in name for the user based on the Internet standard RFC 822. By convention, this value should map to the user's email name. The general format is alias@domain, where the domain must be present in the tenant's collection… */
		userPrincipalName?: string | null;
	};
};

export type MicrosoftEntraIdOperationOutputs = {
	'applications.addOwner': {
		/** MicrosoftEntraId accepted the call; it answered with no body. */
		success: true;
	};
	'applications.create': MicrosoftEntraIdMicrosoftGraphApplication;
	'applications.delete': {
		/** MicrosoftEntraId accepted the call; it answered with no body. */
		success: true;
	};
	'applications.delta': MicrosoftEntraIdBaseDeltaFunctionResponse & {
		value?: Array<MicrosoftEntraIdMicrosoftGraphApplication> | null;
	};
	'applications.get': MicrosoftEntraIdMicrosoftGraphApplication;
	'applications.list': MicrosoftEntraIdMicrosoftGraphApplicationCollectionResponse;
	'applications.listOwners': MicrosoftEntraIdMicrosoftGraphDirectoryObjectCollectionResponse;
	'applications.removeOwner': {
		/** MicrosoftEntraId accepted the call; it answered with no body. */
		success: true;
	};
	'applications.update': MicrosoftEntraIdMicrosoftGraphApplication;
	'conditionalAccessPolicies.create': MicrosoftEntraIdMicrosoftGraphConditionalAccessPolicy;
	'conditionalAccessPolicies.delete': {
		/** MicrosoftEntraId accepted the call; it answered with no body. */
		success: true;
	};
	'conditionalAccessPolicies.get': MicrosoftEntraIdMicrosoftGraphConditionalAccessPolicy;
	'conditionalAccessPolicies.list': MicrosoftEntraIdMicrosoftGraphConditionalAccessPolicyCollectionResponse;
	'conditionalAccessPolicies.update': MicrosoftEntraIdMicrosoftGraphConditionalAccessPolicy;
	'directoryRoles.activate': MicrosoftEntraIdMicrosoftGraphDirectoryRole;
	'directoryRoles.addMember': {
		/** MicrosoftEntraId accepted the call; it answered with no body. */
		success: true;
	};
	'directoryRoles.delta': MicrosoftEntraIdBaseDeltaFunctionResponse & {
		value?: Array<MicrosoftEntraIdMicrosoftGraphDirectoryRole> | null;
	};
	'directoryRoles.get': MicrosoftEntraIdMicrosoftGraphDirectoryRole;
	'directoryRoles.list': MicrosoftEntraIdMicrosoftGraphDirectoryRoleCollectionResponse;
	'directoryRoles.listMembers': MicrosoftEntraIdMicrosoftGraphDirectoryObjectCollectionResponse;
	'directoryRoles.removeMember': {
		/** MicrosoftEntraId accepted the call; it answered with no body. */
		success: true;
	};
	'groups.addMember': {
		/** MicrosoftEntraId accepted the call; it answered with no body. */
		success: true;
	};
	'groups.addOwner': {
		/** MicrosoftEntraId accepted the call; it answered with no body. */
		success: true;
	};
	'groups.create': MicrosoftEntraIdMicrosoftGraphGroup;
	'groups.delete': {
		/** MicrosoftEntraId accepted the call; it answered with no body. */
		success: true;
	};
	'groups.delta': MicrosoftEntraIdBaseDeltaFunctionResponse & {
		value?: Array<MicrosoftEntraIdMicrosoftGraphGroup> | null;
	};
	'groups.get': MicrosoftEntraIdMicrosoftGraphGroup;
	'groups.list': MicrosoftEntraIdMicrosoftGraphGroupCollectionResponse;
	'groups.listMembers': MicrosoftEntraIdMicrosoftGraphDirectoryObjectCollectionResponse;
	'groups.listMemberships': MicrosoftEntraIdMicrosoftGraphDirectoryObjectCollectionResponse;
	'groups.listOwners': MicrosoftEntraIdMicrosoftGraphDirectoryObjectCollectionResponse;
	'groups.listTransitiveMembers': MicrosoftEntraIdMicrosoftGraphDirectoryObjectCollectionResponse;
	'groups.listTransitiveMemberships': MicrosoftEntraIdMicrosoftGraphDirectoryObjectCollectionResponse;
	'groups.removeMember': {
		/** MicrosoftEntraId accepted the call; it answered with no body. */
		success: true;
	};
	'groups.removeOwner': {
		/** MicrosoftEntraId accepted the call; it answered with no body. */
		success: true;
	};
	'groups.update': MicrosoftEntraIdMicrosoftGraphGroup;
	'servicePrincipals.addOwner': {
		/** MicrosoftEntraId accepted the call; it answered with no body. */
		success: true;
	};
	'servicePrincipals.create': MicrosoftEntraIdMicrosoftGraphServicePrincipal;
	'servicePrincipals.delete': {
		/** MicrosoftEntraId accepted the call; it answered with no body. */
		success: true;
	};
	'servicePrincipals.delta': MicrosoftEntraIdBaseDeltaFunctionResponse & {
		value?: Array<MicrosoftEntraIdMicrosoftGraphServicePrincipal> | null;
	};
	'servicePrincipals.get': MicrosoftEntraIdMicrosoftGraphServicePrincipal;
	'servicePrincipals.list': MicrosoftEntraIdMicrosoftGraphServicePrincipalCollectionResponse;
	'servicePrincipals.listMemberships': MicrosoftEntraIdMicrosoftGraphDirectoryObjectCollectionResponse;
	'servicePrincipals.listOwners': MicrosoftEntraIdMicrosoftGraphDirectoryObjectCollectionResponse;
	'servicePrincipals.listTransitiveMemberships': MicrosoftEntraIdMicrosoftGraphDirectoryObjectCollectionResponse;
	'servicePrincipals.removeOwner': {
		/** MicrosoftEntraId accepted the call; it answered with no body. */
		success: true;
	};
	'servicePrincipals.update': MicrosoftEntraIdMicrosoftGraphServicePrincipal;
	'users.create': MicrosoftEntraIdMicrosoftGraphUser;
	'users.delete': {
		/** MicrosoftEntraId accepted the call; it answered with no body. */
		success: true;
	};
	'users.delta': MicrosoftEntraIdBaseDeltaFunctionResponse & {
		value?: Array<MicrosoftEntraIdMicrosoftGraphUser> | null;
	};
	'users.get': MicrosoftEntraIdMicrosoftGraphUser;
	'users.list': MicrosoftEntraIdMicrosoftGraphUserCollectionResponse;
	'users.listMemberships': MicrosoftEntraIdMicrosoftGraphDirectoryObjectCollectionResponse;
	'users.listTransitiveMemberships': MicrosoftEntraIdMicrosoftGraphDirectoryObjectCollectionResponse;
	'users.update': MicrosoftEntraIdMicrosoftGraphUser;
};
