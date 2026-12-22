import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

const numeric = z.union([z.number(), z.string()]);
const modelRealmRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	realm: z.string().nullish(),
	displayName: z.string().nullish(),
	enabled: z.boolean().nullish(),
});
const modelAuthenticationFlowRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	alias: z.string().nullish(),
	description: z.string().nullish(),
	providerId: z.union([z.string().min(1), z.number().int()]).nullish(),
	topLevel: z.boolean().nullish(),
	builtIn: z.boolean().nullish(),
});
const modelAuthenticationExecutionInfoRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	requirement: z.string().nullish(),
	displayName: z.string().nullish(),
	alias: z.string().nullish(),
	description: z.string().nullish(),
	requirementChoices: z.array(z.string()).nullish(),
	configurable: z.boolean().nullish(),
	authenticationFlow: z.boolean().nullish(),
	providerId: z.union([z.string().min(1), z.number().int()]).nullish(),
	authenticationConfig: z.string().nullish(),
	flowId: z.union([z.string().min(1), z.number().int()]).nullish(),
	level: numeric.nullish(),
	index: numeric.nullish(),
	priority: numeric.nullish(),
});
const modelClientScopeRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	protocol: z.string().nullish(),
});
const modelRoleRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	composite: z.boolean().nullish(),
	clientRole: z.boolean().nullish(),
	containerId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const modelClientRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	clientId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	enabled: z.boolean().nullish(),
	serviceAccountsEnabled: z.boolean().nullish(),
	publicClient: z.boolean().nullish(),
	protocol: z.string().nullish(),
});
const modelSamlExampleResponse = z.looseObject({
	samlResponse: z.string().nullish(),
});
const modelGroupRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	path: z.string().nullish(),
	parentId: z.union([z.string().min(1), z.number().int()]).nullish(),
	subGroupCount: numeric.nullish(),
});
const modelUserRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	username: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	emailVerified: z.boolean().nullish(),
	enabled: z.boolean().nullish(),
	createdTimestamp: numeric.nullish(),
});
const modelGlobalRequestResult = z.looseObject({
	successRequests: z.array(z.string()).nullish(),
	failedRequests: z.array(z.string()).nullish(),
});
const modelUserSessionRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	username: z.string().nullish(),
	userId: z.union([z.string().min(1), z.number().int()]).nullish(),
	ipAddress: z.string().nullish(),
	start: numeric.nullish(),
	lastAccess: numeric.nullish(),
	rememberMe: z.boolean().nullish(),
	transientUser: z.boolean().nullish(),
});
const modelRoleRepresentation1 = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	composite: z.boolean().nullish(),
	clientRole: z.boolean().nullish(),
	containerId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const modelMappingsRepresentation = z.looseObject({
	realmMappings: z.array(modelRoleRepresentation1).nullish(),
});
const modelOrganizationDomainRepresentation1 = z.looseObject({
	name: z.string().nullish(),
	verified: z.boolean().nullish(),
	identityProviderAlias: z.string().nullish(),
	autoRedirect: z.boolean().nullish(),
});
const modelUserVerifiableCredentialRepresentation2 = z.looseObject({
	credentialConfigurationId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	revision: z.string().nullish(),
	createdDate: numeric.nullish(),
	updatedDate: numeric.nullish(),
});
const modelIssuedVerifiableCredentialRepresentation2 = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	userId: z.union([z.string().min(1), z.number().int()]).nullish(),
	credentialType: z.string().nullish(),
	issuedAt: numeric.nullish(),
	expiresAt: numeric.nullish(),
	clientId: z.union([z.string().min(1), z.number().int()]).nullish(),
	clientName: z.string().nullish(),
	clientBaseUrl: z.string().nullish(),
	revision: z.string().nullish(),
});
const modelMemberRepresentation1 = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	username: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	email: z.string().nullish(),
	emailVerified: z.boolean().nullish(),
	enabled: z.boolean().nullish(),
	self: z.string().nullish(),
	origin: z.string().nullish(),
	createdTimestamp: numeric.nullish(),
	totp: z.boolean().nullish(),
	federationLink: z.string().nullish(),
	serviceAccountClientId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	disableableCredentialTypes: z.array(z.string()).nullish(),
	requiredActions: z.array(z.string()).nullish(),
	verifiableCredentials: z
		.array(modelUserVerifiableCredentialRepresentation2)
		.nullish(),
	issuedVerifiableCredentials: z
		.array(modelIssuedVerifiableCredentialRepresentation2)
		.nullish(),
	membershipType: z.string().nullish(),
});
const modelOrganizationRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	alias: z.string().nullish(),
	enabled: z.boolean().nullish(),
	description: z.string().nullish(),
	redirectUrl: z.string().nullish(),
	domains: z.array(modelOrganizationDomainRepresentation1).nullish(),
	members: z.array(modelMemberRepresentation1).nullish(),
});
const modelUserVerifiableCredentialRepresentation1 = z.looseObject({
	credentialConfigurationId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	revision: z.string().nullish(),
	createdDate: numeric.nullish(),
	updatedDate: numeric.nullish(),
});
const modelIssuedVerifiableCredentialRepresentation1 = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	userId: z.union([z.string().min(1), z.number().int()]).nullish(),
	credentialType: z.string().nullish(),
	issuedAt: numeric.nullish(),
	expiresAt: numeric.nullish(),
	clientId: z.union([z.string().min(1), z.number().int()]).nullish(),
	clientName: z.string().nullish(),
	clientBaseUrl: z.string().nullish(),
	revision: z.string().nullish(),
});
const modelMemberRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	username: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	email: z.string().nullish(),
	emailVerified: z.boolean().nullish(),
	enabled: z.boolean().nullish(),
	self: z.string().nullish(),
	origin: z.string().nullish(),
	createdTimestamp: numeric.nullish(),
	totp: z.boolean().nullish(),
	federationLink: z.string().nullish(),
	serviceAccountClientId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	disableableCredentialTypes: z.array(z.string()).nullish(),
	requiredActions: z.array(z.string()).nullish(),
	verifiableCredentials: z
		.array(modelUserVerifiableCredentialRepresentation1)
		.nullish(),
	issuedVerifiableCredentials: z
		.array(modelIssuedVerifiableCredentialRepresentation1)
		.nullish(),
	membershipType: z.string().nullish(),
});
const modelOrganizationInvitationRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	email: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	sentDate: numeric.nullish(),
	expiresAt: numeric.nullish(),
	status: z.string().nullish(),
});

const jsonValue = z.json();
const jsonObject = z.record(z.string(), jsonValue);
const requestRealmRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	realm: z.string().optional(),
	displayName: z.string().optional(),
	displayNameHtml: z.string().optional(),
	notBefore: z.number().int().optional(),
	defaultSignatureAlgorithm: z.string().optional(),
	revokeRefreshToken: z.boolean().optional(),
	refreshTokenMaxReuse: z.number().int().optional(),
	accessTokenLifespan: z.number().int().optional(),
	accessTokenLifespanForImplicitFlow: z.number().int().optional(),
	ssoSessionIdleTimeout: z.number().int().optional(),
	ssoSessionMaxLifespan: z.number().int().optional(),
	ssoSessionIdleTimeoutRememberMe: z.number().int().optional(),
	ssoSessionMaxLifespanRememberMe: z.number().int().optional(),
	offlineSessionIdleTimeout: z.number().int().optional(),
	offlineSessionMaxLifespanEnabled: z.boolean().optional(),
	offlineSessionMaxLifespan: z.number().int().optional(),
	clientSessionIdleTimeout: z.number().int().optional(),
	clientSessionMaxLifespan: z.number().int().optional(),
	clientOfflineSessionIdleTimeout: z.number().int().optional(),
	clientOfflineSessionMaxLifespan: z.number().int().optional(),
	accessCodeLifespan: z.number().int().optional(),
	accessCodeLifespanUserAction: z.number().int().optional(),
	accessCodeLifespanLogin: z.number().int().optional(),
	actionTokenGeneratedByAdminLifespan: z.number().int().optional(),
	actionTokenGeneratedByUserLifespan: z.number().int().optional(),
	oauth2DeviceCodeLifespan: z.number().int().optional(),
	oauth2DevicePollingInterval: z.number().int().optional(),
	enabled: z.boolean().optional(),
	sslRequired: z.string().optional(),
	passwordCredentialGrantAllowed: z.boolean().optional(),
	registrationAllowed: z.boolean().optional(),
	registrationEmailAsUsername: z.boolean().optional(),
	rememberMe: z.boolean().optional(),
	verifyEmail: z.boolean().optional(),
	loginWithEmailAllowed: z.boolean().optional(),
	duplicateEmailsAllowed: z.boolean().optional(),
	resetPasswordAllowed: z.boolean().optional(),
	editUsernameAllowed: z.boolean().optional(),
	userCacheEnabled: z.boolean().optional(),
	realmCacheEnabled: z.boolean().optional(),
	bruteForceProtected: z.boolean().optional(),
	permanentLockout: z.boolean().optional(),
	maxTemporaryLockouts: z.number().int().optional(),
	bruteForceStrategy: z.enum(['LINEAR', 'MULTIPLE']).optional(),
	maxFailureWaitSeconds: z.number().int().optional(),
	minimumQuickLoginWaitSeconds: z.number().int().optional(),
	waitIncrementSeconds: z.number().int().optional(),
	quickLoginCheckMilliSeconds: z.number().int().optional(),
	maxDeltaTimeSeconds: z.number().int().optional(),
	failureFactor: z.number().int().optional(),
	maxSecondaryAuthFailures: z.number().int().optional(),
	privateKey: z.string().optional(),
	publicKey: z.string().optional(),
	certificate: z.string().optional(),
	codeSecret: z.string().optional(),
	roles: jsonObject.optional(),
	groups: z.array(jsonObject).optional(),
	defaultRoles: z.array(z.string()).optional(),
	defaultRole: jsonObject.optional(),
	adminPermissionsClient: jsonObject.optional(),
	defaultGroups: z.array(z.string()).optional(),
	requiredCredentials: z.array(z.string()).optional(),
	passwordPolicy: z.string().optional(),
	otpPolicyType: z.string().optional(),
	otpPolicyAlgorithm: z.string().optional(),
	otpPolicyInitialCounter: z.number().int().optional(),
	otpPolicyDigits: z.number().int().optional(),
	otpPolicyLookAheadWindow: z.number().int().optional(),
	otpPolicyPeriod: z.number().int().optional(),
	otpPolicyCodeReusable: z.boolean().optional(),
	otpSupportedApplications: z.array(z.string()).optional(),
	localizationTexts: jsonObject.optional(),
	webAuthnPolicyRpEntityName: z.string().optional(),
	webAuthnPolicySignatureAlgorithms: z.array(z.string()).optional(),
	webAuthnPolicyRpId: z.string().optional(),
	webAuthnPolicyAttestationConveyancePreference: z.string().optional(),
	webAuthnPolicyAuthenticatorAttachment: z.string().optional(),
	webAuthnPolicyRequireResidentKey: z.string().optional(),
	webAuthnPolicyResidentKey: z.string().optional(),
	webAuthnPolicyUserVerificationRequirement: z.string().optional(),
	webAuthnPolicyCreateTimeout: z.number().int().optional(),
	webAuthnPolicyAvoidSameAuthenticatorRegister: z.boolean().optional(),
	webAuthnPolicyAcceptableAaguids: z.array(z.string()).optional(),
	webAuthnPolicyExtraOrigins: z.array(z.string()).optional(),
	webAuthnPolicyPasswordlessRpEntityName: z.string().optional(),
	webAuthnPolicyPasswordlessSignatureAlgorithms: z.array(z.string()).optional(),
	webAuthnPolicyPasswordlessRpId: z.string().optional(),
	webAuthnPolicyPasswordlessAttestationConveyancePreference: z
		.string()
		.optional(),
	webAuthnPolicyPasswordlessAuthenticatorAttachment: z.string().optional(),
	webAuthnPolicyPasswordlessRequireResidentKey: z.string().optional(),
	webAuthnPolicyPasswordlessResidentKey: z.string().optional(),
	webAuthnPolicyPasswordlessUserVerificationRequirement: z.string().optional(),
	webAuthnPolicyPasswordlessCreateTimeout: z.number().int().optional(),
	webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: z
		.boolean()
		.optional(),
	webAuthnPolicyPasswordlessAcceptableAaguids: z.array(z.string()).optional(),
	webAuthnPolicyPasswordlessExtraOrigins: z.array(z.string()).optional(),
	webAuthnPolicyPasswordlessPasskeysEnabled: z.boolean().optional(),
	webAuthnPolicyPasswordlessMediation: z.string().optional(),
	clientProfiles: jsonObject.optional(),
	clientPolicies: jsonObject.optional(),
	users: z.array(jsonObject).optional(),
	federatedUsers: z.array(jsonObject).optional(),
	scopeMappings: z.array(jsonObject).optional(),
	clientScopeMappings: jsonObject.optional(),
	clients: z.array(jsonObject).optional(),
	clientScopes: z.array(jsonObject).optional(),
	defaultDefaultClientScopes: z.array(z.string()).optional(),
	defaultOptionalClientScopes: z.array(z.string()).optional(),
	browserSecurityHeaders: jsonObject.optional(),
	smtpServer: jsonObject.optional(),
	userFederationProviders: z.array(jsonObject).optional(),
	userFederationMappers: z.array(jsonObject).optional(),
	loginTheme: z.string().optional(),
	accountTheme: z.string().optional(),
	adminTheme: z.string().optional(),
	emailTheme: z.string().optional(),
	eventsEnabled: z.boolean().optional(),
	eventsExpiration: z.number().int().optional(),
	eventsListeners: z.array(z.string()).optional(),
	enabledEventTypes: z.array(z.string()).optional(),
	adminEventsEnabled: z.boolean().optional(),
	adminEventsDetailsEnabled: z.boolean().optional(),
	identityProviders: z.array(jsonObject).optional(),
	identityProviderMappers: z.array(jsonObject).optional(),
	protocolMappers: z.array(jsonObject).optional(),
	components: jsonObject.optional(),
	internationalizationEnabled: z.boolean().optional(),
	supportedLocales: z.array(z.string()).optional(),
	defaultLocale: z.string().optional(),
	authenticationFlows: z.array(jsonObject).optional(),
	authenticatorConfig: z.array(jsonObject).optional(),
	requiredActions: z.array(jsonObject).optional(),
	browserFlow: z.string().optional(),
	registrationFlow: z.string().optional(),
	directGrantFlow: z.string().optional(),
	resetCredentialsFlow: z.string().optional(),
	clientAuthenticationFlow: z.string().optional(),
	dockerAuthenticationFlow: z.string().optional(),
	firstBrokerLoginFlow: z.string().optional(),
	attributes: jsonObject.optional(),
	keycloakVersion: z.string().optional(),
	userManagedAccessAllowed: z.boolean().optional(),
	organizationsEnabled: z.boolean().optional(),
	organizations: z.array(jsonObject).optional(),
	verifiableCredentialsEnabled: z.boolean().optional(),
	adminPermissionsEnabled: z.boolean().optional(),
	social: z.boolean().optional(),
	updateProfileOnInitialSocialLogin: z.boolean().optional(),
	socialProviders: jsonObject.optional(),
	applicationScopeMappings: jsonObject.optional(),
	applications: z.array(jsonObject).optional(),
	oauthClients: z.array(jsonObject).optional(),
	clientTemplates: z.array(jsonObject).optional(),
	scimApiEnabled: z.boolean().optional(),
});
const responseAuthenticatorConfigInfoRepresentation = z.looseObject({
	name: z.string().nullish(),
	providerId: z.union([z.string().min(1), z.number().int()]).nullish(),
	helpText: z.string().nullish(),
	properties: z.array(jsonObject).nullish(),
});
const responseAuthenticatorConfigRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	alias: z.string().nullish(),
	config: jsonObject.nullish(),
});
const requestAuthenticatorConfigRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	alias: z.string().optional(),
	config: jsonObject.optional(),
});
const requestAuthenticationExecutionRepresentation = z.looseObject({
	authenticatorConfig: z.string().optional(),
	authenticator: z.string().optional(),
	authenticatorFlow: z.boolean().optional(),
	requirement: z.string().optional(),
	priority: z.number().int().optional(),
	autheticatorFlow: z.boolean().optional(),
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	flowId: z.union([z.string().min(1), z.number().int()]).optional(),
	parentFlow: z.string().optional(),
});
const responseAuthenticationExecutionRepresentation = z.looseObject({
	authenticatorConfig: z.string().nullish(),
	authenticator: z.string().nullish(),
	authenticatorFlow: z.boolean().nullish(),
	requirement: z.string().nullish(),
	priority: numeric.nullish(),
	autheticatorFlow: z.boolean().nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	flowId: z.union([z.string().min(1), z.number().int()]).nullish(),
	parentFlow: z.string().nullish(),
});
const requestAuthenticationFlowRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	alias: z.string().optional(),
	description: z.string().optional(),
	providerId: z.union([z.string().min(1), z.number().int()]).optional(),
	topLevel: z.boolean().optional(),
	builtIn: z.boolean().optional(),
	authenticationExecutions: z.array(jsonObject).optional(),
});
const requestAuthenticationExecutionInfoRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	requirement: z.string().optional(),
	displayName: z.string().optional(),
	alias: z.string().optional(),
	description: z.string().optional(),
	requirementChoices: z.array(z.string()).optional(),
	configurable: z.boolean().optional(),
	authenticationFlow: z.boolean().optional(),
	providerId: z.union([z.string().min(1), z.number().int()]).optional(),
	authenticationConfig: z.string().optional(),
	flowId: z.union([z.string().min(1), z.number().int()]).optional(),
	level: z.number().int().optional(),
	index: z.number().int().optional(),
	priority: z.number().int().optional(),
});
const responseRequiredActionProviderRepresentation = z.looseObject({
	alias: z.string().nullish(),
	name: z.string().nullish(),
	providerId: z.union([z.string().min(1), z.number().int()]).nullish(),
	enabled: z.boolean().nullish(),
	defaultAction: z.boolean().nullish(),
	priority: numeric.nullish(),
	config: jsonObject.nullish(),
});
const requestRequiredActionProviderRepresentation = z.looseObject({
	alias: z.string().optional(),
	name: z.string().optional(),
	providerId: z.union([z.string().min(1), z.number().int()]).optional(),
	enabled: z.boolean().optional(),
	defaultAction: z.boolean().optional(),
	priority: z.number().int().optional(),
	config: jsonObject.optional(),
});
const responseRequiredActionConfigRepresentation = z.looseObject({
	config: jsonObject.nullish(),
});
const requestRequiredActionConfigRepresentation = z.looseObject({
	config: jsonObject.optional(),
});
const responseRequiredActionConfigInfoRepresentation = z.looseObject({
	properties: z.array(jsonObject).nullish(),
});
const responseClientRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	clientId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	type: z.string().nullish(),
	rootUrl: z.string().nullish(),
	adminUrl: z.string().nullish(),
	baseUrl: z.string().nullish(),
	surrogateAuthRequired: z.boolean().nullish(),
	enabled: z.boolean().nullish(),
	alwaysDisplayInConsole: z.boolean().nullish(),
	clientAuthenticatorType: z.string().nullish(),
	defaultRoles: z.array(z.string()).nullish(),
	redirectUris: z.array(z.string()).nullish(),
	webOrigins: z.array(z.string()).nullish(),
	notBefore: numeric.nullish(),
	bearerOnly: z.boolean().nullish(),
	consentRequired: z.boolean().nullish(),
	standardFlowEnabled: z.boolean().nullish(),
	implicitFlowEnabled: z.boolean().nullish(),
	directAccessGrantsEnabled: z.boolean().nullish(),
	serviceAccountsEnabled: z.boolean().nullish(),
	directGrantsOnly: z.boolean().nullish(),
	publicClient: z.boolean().nullish(),
	frontchannelLogout: z.boolean().nullish(),
	protocol: z.string().nullish(),
	attributes: jsonObject.nullish(),
	authenticationFlowBindingOverrides: jsonObject.nullish(),
	fullScopeAllowed: z.boolean().nullish(),
	nodeReRegistrationTimeout: numeric.nullish(),
	registeredNodes: jsonObject.nullish(),
	protocolMappers: z.array(jsonObject).nullish(),
	clientTemplate: z.string().nullish(),
	useTemplateConfig: z.boolean().nullish(),
	useTemplateScope: z.boolean().nullish(),
	useTemplateMappers: z.boolean().nullish(),
	defaultClientScopes: z.array(z.string()).nullish(),
	optionalClientScopes: z.array(z.string()).nullish(),
	access: jsonObject.nullish(),
	origin: z.string().nullish(),
});
const responseClientPoliciesRepresentation = z.looseObject({
	policies: z.array(jsonObject).nullish(),
	globalPolicies: z.array(jsonObject).nullish(),
});
const requestClientPoliciesRepresentation = z.looseObject({
	policies: z.array(jsonObject).optional(),
	globalPolicies: z.array(jsonObject).optional(),
});
const responseClientProfilesRepresentation = z.looseObject({
	profiles: z.array(jsonObject).nullish(),
	globalProfiles: z.array(jsonObject).nullish(),
});
const requestClientProfilesRepresentation = z.looseObject({
	profiles: z.array(jsonObject).optional(),
	globalProfiles: z.array(jsonObject).optional(),
});
const requestClientScopeRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	description: z.string().optional(),
	protocol: z.string().optional(),
	attributes: jsonObject.optional(),
	protocolMappers: z.array(jsonObject).optional(),
});
const requestProtocolMapperRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	protocol: z.string().optional(),
	protocolMapper: z.string().optional(),
	consentRequired: z.boolean().optional(),
	consentText: z.string().optional(),
	config: jsonObject.optional(),
});
const responseProtocolMapperRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	protocol: z.string().nullish(),
	protocolMapper: z.string().nullish(),
	consentRequired: z.boolean().nullish(),
	consentText: z.string().nullish(),
	config: jsonObject.nullish(),
});
const responseClientTypesRepresentation = z.looseObject({
	'client-types': z.array(jsonObject).nullish(),
	'global-client-types': z.array(jsonObject).nullish(),
});
const requestClientTypesRepresentation = z.looseObject({
	'client-types': z.array(jsonObject).optional(),
	'global-client-types': z.array(jsonObject).optional(),
});
const requestClientRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	clientId: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	description: z.string().optional(),
	type: z.string().optional(),
	rootUrl: z.string().optional(),
	adminUrl: z.string().optional(),
	baseUrl: z.string().optional(),
	surrogateAuthRequired: z.boolean().optional(),
	enabled: z.boolean().optional(),
	alwaysDisplayInConsole: z.boolean().optional(),
	clientAuthenticatorType: z.string().optional(),
	secret: z.string().optional(),
	registrationAccessToken: z.string().optional(),
	defaultRoles: z.array(z.string()).optional(),
	redirectUris: z.array(z.string()).optional(),
	webOrigins: z.array(z.string()).optional(),
	notBefore: z.number().int().optional(),
	bearerOnly: z.boolean().optional(),
	consentRequired: z.boolean().optional(),
	standardFlowEnabled: z.boolean().optional(),
	implicitFlowEnabled: z.boolean().optional(),
	directAccessGrantsEnabled: z.boolean().optional(),
	serviceAccountsEnabled: z.boolean().optional(),
	authorizationServicesEnabled: z.boolean().optional(),
	directGrantsOnly: z.boolean().optional(),
	publicClient: z.boolean().optional(),
	frontchannelLogout: z.boolean().optional(),
	protocol: z.string().optional(),
	attributes: jsonObject.optional(),
	authenticationFlowBindingOverrides: jsonObject.optional(),
	fullScopeAllowed: z.boolean().optional(),
	nodeReRegistrationTimeout: z.number().int().optional(),
	registeredNodes: jsonObject.optional(),
	protocolMappers: z.array(jsonObject).optional(),
	clientTemplate: z.string().optional(),
	useTemplateConfig: z.boolean().optional(),
	useTemplateScope: z.boolean().optional(),
	useTemplateMappers: z.boolean().optional(),
	defaultClientScopes: z.array(z.string()).optional(),
	optionalClientScopes: z.array(z.string()).optional(),
	authorizationSettings: jsonObject.optional(),
	access: jsonObject.optional(),
	origin: z.string().optional(),
});
const responseManagementPermissionReference = z.looseObject({
	enabled: z.boolean().nullish(),
	resource: z.string().nullish(),
	scopePermissions: jsonObject.nullish(),
});
const requestManagementPermissionReference = z.looseObject({
	enabled: z.boolean().optional(),
	resource: z.string().optional(),
	scopePermissions: jsonObject.optional(),
});
const responseGlobalRequestResult = z.looseObject({
	successRequests: z.array(z.string()).nullish(),
	failedRequests: z.array(z.string()).nullish(),
});
const requestRoleRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	description: z.string().optional(),
	scopeParamRequired: z.boolean().optional(),
	composite: z.boolean().optional(),
	composites: jsonObject.optional(),
	clientRole: z.boolean().optional(),
	containerId: z.union([z.string().min(1), z.number().int()]).optional(),
	attributes: jsonObject.optional(),
});
const requestComponentRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	providerId: z.union([z.string().min(1), z.number().int()]).optional(),
	providerType: z.string().optional(),
	parentId: z.union([z.string().min(1), z.number().int()]).optional(),
	subType: z.string().optional(),
	config: jsonObject.optional(),
});
const responseComponentRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	providerId: z.union([z.string().min(1), z.number().int()]).nullish(),
	providerType: z.string().nullish(),
	parentId: z.union([z.string().min(1), z.number().int()]).nullish(),
	subType: z.string().nullish(),
	config: jsonObject.nullish(),
});
const responseRealmEventsConfigRepresentation = z.looseObject({
	eventsEnabled: z.boolean().nullish(),
	eventsExpiration: numeric.nullish(),
	eventsListeners: z.array(z.string()).nullish(),
	enabledEventTypes: z.array(z.string()).nullish(),
	adminEventsEnabled: z.boolean().nullish(),
	adminEventsDetailsEnabled: z.boolean().nullish(),
});
const requestRealmEventsConfigRepresentation = z.looseObject({
	eventsEnabled: z.boolean().optional(),
	eventsExpiration: z.number().int().optional(),
	eventsListeners: z.array(z.string()).optional(),
	enabledEventTypes: z.array(z.string()).optional(),
	adminEventsEnabled: z.boolean().optional(),
	adminEventsDetailsEnabled: z.boolean().optional(),
});
const responseGroupRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	path: z.string().nullish(),
	parentId: z.union([z.string().min(1), z.number().int()]).nullish(),
	subGroupCount: numeric.nullish(),
	subGroups: z.array(jsonObject).nullish(),
	attributes: jsonObject.nullish(),
	realmRoles: z.array(z.string()).nullish(),
	clientRoles: jsonObject.nullish(),
	access: jsonObject.nullish(),
});
const requestGroupRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	description: z.string().optional(),
	path: z.string().optional(),
	parentId: z.union([z.string().min(1), z.number().int()]).optional(),
	subGroupCount: z.number().int().optional(),
	subGroups: z.array(jsonObject).optional(),
	attributes: jsonObject.optional(),
	realmRoles: z.array(z.string()).optional(),
	clientRoles: jsonObject.optional(),
	access: jsonObject.optional(),
});
const requestIdentityProviderRepresentation = z.looseObject({
	alias: z.string().optional(),
	displayName: z.string().optional(),
	internalId: z.union([z.string().min(1), z.number().int()]).optional(),
	providerId: z.union([z.string().min(1), z.number().int()]).optional(),
	enabled: z.boolean().optional(),
	updateProfileFirstLoginMode: z.string().optional(),
	trustEmail: z.boolean().optional(),
	storeToken: z.boolean().optional(),
	addReadTokenRoleOnCreate: z.boolean().optional(),
	authenticateByDefault: z.boolean().optional(),
	linkOnly: z.boolean().optional(),
	hideOnLogin: z.boolean().optional(),
	firstBrokerLoginFlowAlias: z.string().optional(),
	postBrokerLoginFlowAlias: z.string().optional(),
	organizationLinks: z.array(jsonObject).optional(),
	config: jsonObject.optional(),
	types: z.array(z.string()).optional(),
	updateProfileFirstLogin: z.boolean().optional(),
	organizationId: z.union([z.string().min(1), z.number().int()]).optional(),
});
const responseIdentityProviderRepresentation = z.looseObject({
	alias: z.string().nullish(),
	displayName: z.string().nullish(),
	internalId: z.union([z.string().min(1), z.number().int()]).nullish(),
	providerId: z.union([z.string().min(1), z.number().int()]).nullish(),
	enabled: z.boolean().nullish(),
	updateProfileFirstLoginMode: z.string().nullish(),
	trustEmail: z.boolean().nullish(),
	authenticateByDefault: z.boolean().nullish(),
	linkOnly: z.boolean().nullish(),
	hideOnLogin: z.boolean().nullish(),
	firstBrokerLoginFlowAlias: z.string().nullish(),
	postBrokerLoginFlowAlias: z.string().nullish(),
	organizationLinks: z.array(jsonObject).nullish(),
	config: jsonObject.nullish(),
	types: z.array(z.string()).nullish(),
	updateProfileFirstLogin: z.boolean().nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const requestIdentityProviderMapperRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	identityProviderAlias: z.string().optional(),
	identityProviderMapper: z.string().optional(),
	config: jsonObject.optional(),
});
const responseIdentityProviderMapperRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	identityProviderAlias: z.string().nullish(),
	identityProviderMapper: z.string().nullish(),
	config: jsonObject.nullish(),
});
const responseCertificateRepresentation = z.looseObject({
	publicKey: z.string().nullish(),
	certificate: z.string().nullish(),
	kid: z.string().nullish(),
	jwks: z.string().nullish(),
});
const requestOrganizationRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	alias: z.string().optional(),
	enabled: z.boolean().optional(),
	description: z.string().optional(),
	redirectUrl: z.string().optional(),
	attributes: jsonObject.optional(),
	domains: z.array(jsonObject).optional(),
	members: z.array(jsonObject).optional(),
	identityProviders: z.array(jsonObject).optional(),
	groups: z.array(jsonObject).optional(),
});
const requestOrganizationIdentityProviderLinkRepresentation = z.looseObject({
	organizationId: z.union([z.string().min(1), z.number().int()]).optional(),
	autoMembership: z.boolean().optional(),
	membershipType: z.string().optional(),
});
const requestUserRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	username: z.string().optional(),
	firstName: z.string().optional(),
	lastName: z.string().optional(),
	email: z.string().optional(),
	emailVerified: z.boolean().optional(),
	attributes: jsonObject.optional(),
	userProfileMetadata: jsonObject.optional(),
	enabled: z.boolean().optional(),
	self: z.string().optional(),
	origin: z.string().optional(),
	createdTimestamp: z.number().int().optional(),
	totp: z.boolean().optional(),
	federationLink: z.string().optional(),
	serviceAccountClientId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	credentials: z.array(jsonObject).optional(),
	disableableCredentialTypes: z.array(z.string()).optional(),
	requiredActions: z.array(z.string()).optional(),
	federatedIdentities: z.array(jsonObject).optional(),
	realmRoles: z.array(z.string()).optional(),
	clientRoles: jsonObject.optional(),
	clientConsents: z.array(jsonObject).optional(),
	notBefore: z.number().int().optional(),
	verifiableCredentials: z.array(jsonObject).optional(),
	issuedVerifiableCredentials: z.array(jsonObject).optional(),
	applicationRoles: jsonObject.optional(),
	socialLinks: z.array(jsonObject).optional(),
	groups: z.array(z.string()).optional(),
	access: jsonObject.optional(),
});
const responseUPConfig = z.looseObject({
	attributes: z.array(jsonObject).nullish(),
	groups: z.array(jsonObject).nullish(),
	unmanagedAttributePolicy: z.string().nullish(),
});
const requestUPConfig = z.looseObject({
	attributes: z.array(jsonObject).optional(),
	groups: z.array(jsonObject).optional(),
	unmanagedAttributePolicy: z
		.enum(['ENABLED', 'ADMIN_VIEW', 'ADMIN_EDIT'])
		.optional(),
});
const responseUserProfileMetadata = z.looseObject({
	attributes: z.array(jsonObject).nullish(),
	groups: z.array(jsonObject).nullish(),
});
const requestFederatedIdentityRepresentation = z.looseObject({
	identityProvider: z.string().optional(),
	userId: z.union([z.string().min(1), z.number().int()]).optional(),
	userName: z.string().optional(),
});
const responseWorkflowRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	enabled: z.boolean().nullish(),
	on: z.string().nullish(),
	schedule: jsonObject.nullish(),
	concurrency: jsonObject.nullish(),
	if: z.string().nullish(),
	steps: z.array(jsonObject).nullish(),
	state: jsonObject.nullish(),
	with: jsonObject.nullish(),
	cancelInProgress: z.string().nullish(),
	restartInProgress: z.string().nullish(),
});
const requestWorkflowRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	enabled: z.boolean().optional(),
	on: z.string().optional(),
	schedule: jsonObject.optional(),
	concurrency: jsonObject.optional(),
	if: z.string().optional(),
	steps: z.array(jsonObject).optional(),
	state: jsonObject.optional(),
	with: jsonObject.optional(),
	cancelInProgress: z.string().optional(),
	restartInProgress: z.string().optional(),
});
const responseResourceServerRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	clientId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	allowRemoteResourceManagement: z.boolean().nullish(),
	policyEnforcementMode: z.string().nullish(),
	resources: z.array(jsonObject).nullish(),
	policies: z.array(jsonObject).nullish(),
	scopes: z.array(jsonObject).nullish(),
	decisionStrategy: z.string().nullish(),
});
const requestResourceServerRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	clientId: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	allowRemoteResourceManagement: z.boolean().optional(),
	policyEnforcementMode: z
		.enum(['ENFORCING', 'PERMISSIVE', 'DISABLED'])
		.optional(),
	resources: z.array(jsonObject).optional(),
	policies: z.array(jsonObject).optional(),
	scopes: z.array(jsonObject).optional(),
	decisionStrategy: z
		.enum(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS'])
		.optional(),
	authorizationSchema: jsonObject.optional(),
});
const requestPolicyEvaluationRequest = z.looseObject({
	context: jsonObject.optional(),
	resources: z.array(jsonObject).optional(),
	resourceType: z.string().optional(),
	clientId: z.union([z.string().min(1), z.number().int()]).optional(),
	userId: z.union([z.string().min(1), z.number().int()]).optional(),
	roleIds: z.array(z.string()).optional(),
	entitlements: z.boolean().optional(),
});
const responsePolicyEvaluationResponse = z.looseObject({
	results: z.array(jsonObject).nullish(),
	entitlements: z.boolean().nullish(),
	status: z.string().nullish(),
	rpt: jsonObject.nullish(),
});
const responseAbstractPolicyRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	type: z.string().nullish(),
	policies: z.array(z.string()).nullish(),
	resources: z.array(z.string()).nullish(),
	scopes: z.array(z.string()).nullish(),
	logic: z.string().nullish(),
	decisionStrategy: z.string().nullish(),
	owner: z.string().nullish(),
	resourceType: z.string().nullish(),
	resourcesData: z.array(jsonObject).nullish(),
	scopesData: z.array(jsonObject).nullish(),
});
const requestResourceRepresentation = z.looseObject({
	_id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	uris: z.array(z.string()).optional(),
	type: z.string().optional(),
	scopes: z.array(jsonObject).optional(),
	icon_uri: z.string().optional(),
	ownerManagedAccess: z.boolean().optional(),
	displayName: z.string().optional(),
	attributes: jsonObject.optional(),
	uri: z.string().optional(),
	scopesUma: z.array(jsonObject).optional(),
});
const responseResourceRepresentation = z.looseObject({
	_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	uris: z.array(z.string()).nullish(),
	type: z.string().nullish(),
	scopes: z.array(jsonObject).nullish(),
	icon_uri: z.string().nullish(),
	owner: jsonObject.nullish(),
	ownerManagedAccess: z.boolean().nullish(),
	displayName: z.string().nullish(),
	attributes: jsonObject.nullish(),
	uri: z.string().nullish(),
	scopesUma: z.array(jsonObject).nullish(),
});
const requestScopeRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	iconUri: z.string().optional(),
	policies: z.array(jsonObject).optional(),
	resources: z.array(jsonObject).optional(),
	displayName: z.string().optional(),
});
const responseScopeRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	iconUri: z.string().nullish(),
	policies: z.array(jsonObject).nullish(),
	resources: z.array(jsonObject).nullish(),
	displayName: z.string().nullish(),
});

const requestCredentialRepresentation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	type: z.string().optional(),
	userLabel: z.string().optional(),
	createdDate: z.number().int().optional(),
	secretData: z.string().optional(),
	credentialData: z.string().optional(),
	priority: z.number().int().optional(),
	value: z.string().optional(),
	temporary: z.boolean().optional(),
	device: z.string().optional(),
	hashedSaltedValue: z.string().optional(),
	salt: z.string().optional(),
	hashIterations: z.number().int().optional(),
	counter: z.number().int().optional(),
	algorithm: z.string().optional(),
	digits: z.number().int().optional(),
	period: z.number().int().optional(),
	config: jsonObject.optional(),
	federationLink: z.string().optional(),
});

export const keycloakEndpointInputSchemas = {
	'realms.list': z.strictObject({
		briefRepresentation: z.boolean().optional(),
	}),
	'realms.get': z.strictObject({ realm: z.string().min(1) }),
	'authentication.listFlows': z.strictObject({ realm: z.string().min(1) }),
	'authentication.listFlowsExecutions': z.strictObject({
		realm: z.string().min(1),
		flowAlias: z.string().min(1),
	}),
	'authentication.getFlows': z.strictObject({
		realm: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'clientScopes.list': z.strictObject({ realm: z.string().min(1) }),
	'clientScopes.get': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'clientScopes.getScopeMappingsClients': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
		client: z.string().min(1),
	}),
	'clientScopes.listScopeMappingsClientsAvailable': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
		client: z.string().min(1),
	}),
	'clientScopes.listScopeMappingsClientsComposite': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
		client: z.string().min(1),
		briefRepresentation: z.boolean().optional(),
	}),
	'clientScopes.listScopeMappingsRealm': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'clientScopes.listScopeMappingsRealmAvailable': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'clientScopes.listScopeMappingsRealmComposite': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
		briefRepresentation: z.boolean().optional(),
	}),
	'clients.list': z.strictObject({
		realm: z.string().min(1),
		clientId: z.union([z.string().min(1), z.number().int()]).optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		q: z.string().min(1).optional(),
		search: z.boolean().optional(),
		viewableOnly: z.boolean().optional(),
	}),
	'clients.get': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'clients.listAvailableClientScopes': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'clients.listDefaultClientScopes': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'clients.listEvaluateScopesGenerateExampleSamlResponse': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		audience: z.string().min(1).optional(),
		scope: z.string().min(1).optional(),
		userId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'clients.listEvaluateScopesScopeMappingsGranted': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		roleContainerId: z.union([z.string().min(1), z.number().int()]),
		scope: z.string().min(1).optional(),
	}),
	'clients.listEvaluateScopesScopeMappingsNotGranted': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		roleContainerId: z.union([z.string().min(1), z.number().int()]),
		scope: z.string().min(1).optional(),
	}),
	'clients.listOptionalClientScopes': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'clients.listRoles': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		briefRepresentation: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		search: z.string().min(1).optional(),
	}),
	'clients.getRoles': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'role-name': z.string().min(1),
	}),
	'clients.listRolesComposites': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'role-name': z.string().min(1),
	}),
	'clients.getRolesCompositesClients': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'role-name': z.string().min(1),
		targetClientUuid: z.union([z.string().min(1), z.number().int()]),
	}),
	'clients.listRolesCompositesRealm': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'role-name': z.string().min(1),
	}),
	'clients.listRolesGroups': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'role-name': z.string().min(1),
		briefRepresentation: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
	}),
	'clients.listRolesUsers': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'role-name': z.string().min(1),
		briefRepresentation: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
	}),
	'clients.getScopeMappingsClients': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		client: z.string().min(1),
	}),
	'clients.listScopeMappingsClientsAvailable': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		client: z.string().min(1),
	}),
	'clients.listScopeMappingsClientsComposite': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		client: z.string().min(1),
		briefRepresentation: z.boolean().optional(),
	}),
	'clients.listScopeMappingsRealm': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'clients.listScopeMappingsRealmAvailable': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'clients.listScopeMappingsRealmComposite': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		briefRepresentation: z.boolean().optional(),
	}),
	'clients.listServiceAccountUser': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'clients.listTestNodesAvailable': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'clients.listUserSessions': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
	}),
	'defaultGroups.list': z.strictObject({ realm: z.string().min(1) }),
	'groups.list': z.strictObject({
		realm: z.string().min(1),
		briefRepresentation: z.boolean().optional(),
		exact: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		populateHierarchy: z.boolean().optional(),
		q: z.string().min(1).optional(),
		search: z.string().min(1).optional(),
		subGroupsCount: z.boolean().optional(),
	}),
	'groups.get': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'groups.listChildren': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		briefRepresentation: z.boolean().optional(),
		exact: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		search: z.string().min(1).optional(),
		subGroupsCount: z.boolean().optional(),
	}),
	'groups.listMembers': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		briefRepresentation: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
	}),
	'groups.listRoleMappings': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'groups.getRoleMappingsClients': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		'client-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'groups.listRoleMappingsClientsAvailable': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		'client-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'groups.listRoleMappingsClientsComposite': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		'client-id': z.union([z.string().min(1), z.number().int()]),
		briefRepresentation: z.boolean().optional(),
	}),
	'groups.listRoleMappingsRealm': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'groups.listRoleMappingsRealmAvailable': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'groups.listRoleMappingsRealmComposite': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		briefRepresentation: z.boolean().optional(),
	}),
	'organizations.list': z.strictObject({
		realm: z.string().min(1),
		briefRepresentation: z.boolean().optional(),
		exact: z.boolean().optional(),
		first: z.number().int().optional(),
		identityProvider: z.string().min(1).optional(),
		max: z.number().int().optional(),
		q: z.string().min(1).optional(),
		search: z.string().min(1).optional(),
	}),
	'organizations.listCount': z.strictObject({
		realm: z.string().min(1),
		exact: z.boolean().optional(),
		identityProvider: z.string().min(1).optional(),
		q: z.string().min(1).optional(),
		search: z.string().min(1).optional(),
	}),
	'organizations.listMembersOrganizations': z.strictObject({
		realm: z.string().min(1),
		'member-id': z.union([z.string().min(1), z.number().int()]),
		briefRepresentation: z.boolean().optional(),
	}),
	'organizations.get': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.listGroups': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		briefRepresentation: z.boolean().optional(),
		exact: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		populateHierarchy: z.boolean().optional(),
		q: z.string().min(1).optional(),
		search: z.string().min(1).optional(),
		subGroupsCount: z.boolean().optional(),
	}),
	'organizations.getGroupByPath': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		path: z.string().min(1),
		briefRepresentation: z.boolean().optional(),
		subGroupsCount: z.boolean().optional(),
	}),
	'organizations.getGroups': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		subGroupsCount: z.boolean().optional(),
	}),
	'organizations.listGroupsChildren': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		exact: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		search: z.string().min(1).optional(),
		subGroupsCount: z.boolean().optional(),
	}),
	'organizations.listGroupsMembers': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		briefRepresentation: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
	}),
	'organizations.listGroupsRoleMappings': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.getGroupsRoleMappingsClients': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		'client-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.listGroupsRoleMappingsClientsAvailable': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		'client-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.listGroupsRoleMappingsClientsComposite': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		'client-id': z.union([z.string().min(1), z.number().int()]),
		briefRepresentation: z.boolean().optional(),
	}),
	'organizations.listGroupsRoleMappingsRealm': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.listGroupsRoleMappingsRealmAvailable': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.listGroupsRoleMappingsRealmComposite': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		briefRepresentation: z.boolean().optional(),
	}),
	'organizations.listInvitations': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		email: z.string().min(1).optional(),
		first: z.number().int().optional(),
		firstName: z.string().min(1).optional(),
		lastName: z.string().min(1).optional(),
		max: z.number().int().optional(),
		search: z.string().min(1).optional(),
		status: z.string().min(1).optional(),
	}),
	'organizations.getInvitations': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.listMembers': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		briefRepresentation: z.boolean().optional(),
		exact: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		membershipType: z.string().min(1).optional(),
		search: z.string().min(1).optional(),
	}),
	'organizations.listMembersCount': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.getMembers': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'member-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.listMembersGroups': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'member-id': z.union([z.string().min(1), z.number().int()]),
		briefRepresentation: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		search: z.string().min(1).optional(),
	}),
	'roles.list': z.strictObject({
		realm: z.string().min(1),
		briefRepresentation: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		search: z.string().min(1).optional(),
	}),
	'rolesById.get': z.strictObject({
		realm: z.string().min(1),
		'role-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'rolesById.listComposites': z.strictObject({
		realm: z.string().min(1),
		'role-id': z.union([z.string().min(1), z.number().int()]),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		search: z.string().min(1).optional(),
	}),
	'rolesById.getCompositesClients': z.strictObject({
		realm: z.string().min(1),
		clientUuid: z.union([z.string().min(1), z.number().int()]),
		'role-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'rolesById.listCompositesRealm': z.strictObject({
		realm: z.string().min(1),
		'role-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'roles.get': z.strictObject({
		realm: z.string().min(1),
		'role-name': z.string().min(1),
	}),
	'roles.listComposites': z.strictObject({
		realm: z.string().min(1),
		'role-name': z.string().min(1),
	}),
	'roles.getCompositesClients': z.strictObject({
		realm: z.string().min(1),
		'role-name': z.string().min(1),
		targetClientUuid: z.union([z.string().min(1), z.number().int()]),
	}),
	'roles.listCompositesRealm': z.strictObject({
		realm: z.string().min(1),
		'role-name': z.string().min(1),
	}),
	'roles.listGroups': z.strictObject({
		realm: z.string().min(1),
		'role-name': z.string().min(1),
		briefRepresentation: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
	}),
	'roles.listUsers': z.strictObject({
		realm: z.string().min(1),
		'role-name': z.string().min(1),
		briefRepresentation: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
	}),
	'users.list': z.strictObject({
		realm: z.string().min(1),
		briefRepresentation: z.boolean().optional(),
		createdAfter: z.string().min(1).optional(),
		createdBefore: z.string().min(1).optional(),
		email: z.string().min(1).optional(),
		emailVerified: z.boolean().optional(),
		enabled: z.boolean().optional(),
		exact: z.boolean().optional(),
		first: z.number().int().optional(),
		firstName: z.string().min(1).optional(),
		idpAlias: z.string().min(1).optional(),
		idpUserId: z.union([z.string().min(1), z.number().int()]).optional(),
		lastName: z.string().min(1).optional(),
		max: z.number().int().optional(),
		q: z.string().min(1).optional(),
		search: z.string().min(1).optional(),
		username: z.string().min(1).optional(),
	}),
	'users.listCount': z.strictObject({
		realm: z.string().min(1),
		createdAfter: z.string().min(1).optional(),
		createdBefore: z.string().min(1).optional(),
		email: z.string().min(1).optional(),
		emailVerified: z.boolean().optional(),
		enabled: z.boolean().optional(),
		exact: z.boolean().optional(),
		firstName: z.string().min(1).optional(),
		idpAlias: z.string().min(1).optional(),
		idpUserId: z.union([z.string().min(1), z.number().int()]).optional(),
		lastName: z.string().min(1).optional(),
		q: z.string().min(1).optional(),
		search: z.string().min(1).optional(),
		username: z.string().min(1).optional(),
	}),
	'users.get': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		userProfileMetadata: z.boolean().optional(),
	}),
	'users.listGroups': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		briefRepresentation: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		search: z.string().min(1).optional(),
	}),
	'users.listRoleMappings': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'users.getRoleMappingsClients': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		'client-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'users.listRoleMappingsClientsAvailable': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		'client-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'users.listRoleMappingsClientsComposite': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		'client-id': z.union([z.string().min(1), z.number().int()]),
		briefRepresentation: z.boolean().optional(),
	}),
	'users.listRoleMappingsRealm': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'users.listRoleMappingsRealmAvailable': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'users.listRoleMappingsRealmComposite': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		briefRepresentation: z.boolean().optional(),
	}),
	'users.listSessions': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'users.logout': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'sessions.remove': z.strictObject({
		realm: z.string().min(1),
		session: z.string().min(1),
		isOffline: z.boolean().optional(),
	}),
	'realms.create': z.strictObject({
		body: requestRealmRepresentation.extend({ realm: z.string().min(1) }),
	}),
	'realms.update': z.strictObject({
		realm: z.string().min(1),
		body: requestRealmRepresentation,
	}),
	'realms.remove': z.strictObject({ realm: z.string().min(1) }),
	'adminEvents.list': z.strictObject({
		realm: z.string().min(1),
		authClient: z.string().optional(),
		authIpAddress: z.string().optional(),
		authRealm: z.string().optional(),
		authUser: z.string().optional(),
		dateFrom: z.string().optional(),
		dateTo: z.string().optional(),
		direction: z.string().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		operationTypes: z.array(z.string()).optional(),
		resourcePath: z.string().optional(),
		resourceTypes: z.array(z.string()).optional(),
	}),
	'adminEvents.remove': z.strictObject({ realm: z.string().min(1) }),
	'attackDetection.clearAllFailures': z.strictObject({
		realm: z.string().min(1),
	}),
	'attackDetection.getFailures': z.strictObject({
		realm: z.string().min(1),
		userId: z.union([z.string().min(1), z.number().int()]),
	}),
	'attackDetection.clearFailures': z.strictObject({
		realm: z.string().min(1),
		userId: z.union([z.string().min(1), z.number().int()]),
	}),
	'authentication.listAuthenticatorProviders': z.strictObject({
		realm: z.string().min(1),
	}),
	'authentication.listClientAuthenticatorProviders': z.strictObject({
		realm: z.string().min(1),
	}),
	'authentication.getConfigDescription': z.strictObject({
		realm: z.string().min(1),
		providerId: z.union([z.string().min(1), z.number().int()]),
	}),
	'authentication.getConfig': z.strictObject({
		realm: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'authentication.updateConfig': z.strictObject({
		realm: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestAuthenticatorConfigRepresentation,
	}),
	'authentication.removeConfig': z.strictObject({
		realm: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'authentication.createExecutions': z.strictObject({
		realm: z.string().min(1),
		body: requestAuthenticationExecutionRepresentation,
	}),
	'authentication.getExecutions': z.strictObject({
		realm: z.string().min(1),
		executionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'authentication.removeExecutions': z.strictObject({
		realm: z.string().min(1),
		executionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'authentication.createExecutionsConfig': z.strictObject({
		realm: z.string().min(1),
		executionId: z.union([z.string().min(1), z.number().int()]),
		body: requestAuthenticatorConfigRepresentation,
	}),
	'authentication.createExecutionsLowerPriority': z.strictObject({
		realm: z.string().min(1),
		executionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'authentication.createExecutionsRaisePriority': z.strictObject({
		realm: z.string().min(1),
		executionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'authentication.createFlows': z.strictObject({
		realm: z.string().min(1),
		body: requestAuthenticationFlowRepresentation,
	}),
	'authentication.createFlowsCopy': z.strictObject({
		realm: z.string().min(1),
		flowAlias: z.string().min(1),
		body: jsonObject,
	}),
	'authentication.updateFlowsExecutions': z.strictObject({
		realm: z.string().min(1),
		flowAlias: z.string().min(1),
		body: requestAuthenticationExecutionInfoRepresentation,
	}),
	'authentication.createFlowsExecutionsExecution': z.strictObject({
		realm: z.string().min(1),
		flowAlias: z.string().min(1),
		body: jsonObject,
	}),
	'authentication.createFlowsExecutionsFlow': z.strictObject({
		realm: z.string().min(1),
		flowAlias: z.string().min(1),
		body: jsonObject,
	}),
	'authentication.updateFlows': z.strictObject({
		realm: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestAuthenticationFlowRepresentation,
	}),
	'authentication.removeFlows': z.strictObject({
		realm: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'authentication.listFormActionProviders': z.strictObject({
		realm: z.string().min(1),
	}),
	'authentication.listFormProviders': z.strictObject({
		realm: z.string().min(1),
	}),
	'authentication.getPerClientConfigDescription': z.strictObject({
		realm: z.string().min(1),
	}),
	'authentication.createRegisterRequiredAction': z.strictObject({
		realm: z.string().min(1),
		body: jsonObject,
	}),
	'authentication.listRequiredActions': z.strictObject({
		realm: z.string().min(1),
	}),
	'authentication.getRequiredActions': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
	}),
	'authentication.updateRequiredActions': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
		body: requestRequiredActionProviderRepresentation,
	}),
	'authentication.removeRequiredActions': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
	}),
	'authentication.getRequiredActionsConfig': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
	}),
	'authentication.updateRequiredActionsConfig': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
		body: requestRequiredActionConfigRepresentation,
	}),
	'authentication.removeRequiredActionsConfig': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
	}),
	'authentication.getRequiredActionsConfigDescription': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
	}),
	'authentication.createRequiredActionsLowerPriority': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
	}),
	'authentication.createRequiredActionsRaisePriority': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
	}),
	'authentication.listUnregisteredRequiredActions': z.strictObject({
		realm: z.string().min(1),
	}),
	'clients.convertDescription': z.strictObject({
		realm: z.string().min(1),
		body: z.union([jsonObject, z.string().min(1)]),
	}),
	'clientPolicies.getPolicies': z.strictObject({
		realm: z.string().min(1),
		'include-global-policies': z.boolean().optional(),
	}),
	'clientPolicies.updatePolicies': z.strictObject({
		realm: z.string().min(1),
		body: requestClientPoliciesRepresentation,
	}),
	'clientPolicies.getProfiles': z.strictObject({
		realm: z.string().min(1),
		'include-global-profiles': z.boolean().optional(),
	}),
	'clientPolicies.updateProfiles': z.strictObject({
		realm: z.string().min(1),
		body: requestClientProfilesRepresentation,
	}),
	'clientRegistrationPolicy.listProviders': z.strictObject({
		realm: z.string().min(1),
	}),
	'clientScopes.create': z.strictObject({
		realm: z.string().min(1),
		body: requestClientScopeRepresentation,
	}),
	'clientScopes.update': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
		body: requestClientScopeRepresentation,
	}),
	'clientScopes.remove': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'clientScopes.createProtocolMappersAddModels': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'clientScopes.listProtocolMappersModels': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'clientScopes.createProtocolMappersModels': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
		body: requestProtocolMapperRepresentation,
	}),
	'clientScopes.getProtocolMappersModels': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'clientScopes.updateProtocolMappersModels': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestProtocolMapperRepresentation,
	}),
	'clientScopes.removeProtocolMappersModels': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'clientScopes.getProtocolMappersProtocol': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
		protocol: z.string().min(1),
	}),
	'clientScopes.createScopeMappingsClients': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
		client: z.string().min(1),
		body: z.array(jsonObject),
	}),
	'clientScopes.removeScopeMappingsClients': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
		client: z.string().min(1),
		body: z.array(jsonObject),
	}),
	'clientScopes.createScopeMappingsRealm': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'clientScopes.removeScopeMappingsRealm': z.strictObject({
		realm: z.string().min(1),
		'client-scope-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'clientSessionStats.list': z.strictObject({ realm: z.string().min(1) }),
	'clientTypes.get': z.strictObject({ realm: z.string().min(1) }),
	'clientTypes.update': z.strictObject({
		realm: z.string().min(1),
		body: requestClientTypesRepresentation,
	}),
	'clients.create': z.strictObject({
		realm: z.string().min(1),
		body: requestClientRepresentation,
	}),
	'clients.update': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		body: requestClientRepresentation,
	}),
	'clients.remove': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'clients.updateDefaultClientScopes': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		clientScopeId: z.union([z.string().min(1), z.number().int()]),
	}),
	'clients.removeDefaultClientScopes': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		clientScopeId: z.union([z.string().min(1), z.number().int()]),
	}),
	'clients.getEvaluateScopesGenerateExampleUserinfo': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		scope: z.string().optional(),
		userId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'clients.listEvaluateScopesProtocolMappers': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		scope: z.string().optional(),
	}),
	'clients.getManagementPermissions': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'clients.updateManagementPermissions': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		body: requestManagementPermissionReference,
	}),
	'clients.createNodes': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		body: jsonObject,
	}),
	'clients.removeNodes': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		node: z.string().min(1),
	}),
	'clients.getOfflineSessionCount': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'clients.getOfflineSessions': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
	}),
	'clients.updateOptionalClientScopes': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		clientScopeId: z.union([z.string().min(1), z.number().int()]),
	}),
	'clients.removeOptionalClientScopes': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		clientScopeId: z.union([z.string().min(1), z.number().int()]),
	}),
	'clients.createProtocolMappersAddModels': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		body: z.array(jsonObject),
	}),
	'clients.listProtocolMappersModels': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'clients.createProtocolMappersModels': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		body: requestProtocolMapperRepresentation,
	}),
	'clients.getProtocolMappersModels': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'clients.updateProtocolMappersModels': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestProtocolMapperRepresentation,
	}),
	'clients.removeProtocolMappersModels': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'clients.getProtocolMappersProtocol': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		protocol: z.string().min(1),
	}),
	'clients.createPushRevocation': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'clients.createRoles': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		body: requestRoleRepresentation,
	}),
	'clients.updateRoles': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'role-name': z.string().min(1),
		body: requestRoleRepresentation,
	}),
	'clients.removeRoles': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'role-name': z.string().min(1),
	}),
	'clients.createRolesComposites': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'role-name': z.string().min(1),
		body: z.array(jsonObject),
	}),
	'clients.removeRolesComposites': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'role-name': z.string().min(1),
		body: z.array(jsonObject),
	}),
	'clients.getRolesManagementPermissions': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'role-name': z.string().min(1),
	}),
	'clients.updateRolesManagementPermissions': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'role-name': z.string().min(1),
		body: requestManagementPermissionReference,
	}),
	'clients.createScopeMappingsClients': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		client: z.string().min(1),
		body: z.array(jsonObject),
	}),
	'clients.removeScopeMappingsClients': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		client: z.string().min(1),
		body: z.array(jsonObject),
	}),
	'clients.createScopeMappingsRealm': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		body: z.array(jsonObject),
	}),
	'clients.removeScopeMappingsRealm': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		body: z.array(jsonObject),
	}),
	'clients.getSessionCount': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'components.list': z.strictObject({
		realm: z.string().min(1),
		name: z.string().optional(),
		parent: z.string().optional(),
		providerId: z.union([z.string().min(1), z.number().int()]).optional(),
		type: z.string().optional(),
	}),
	'components.create': z.strictObject({
		realm: z.string().min(1),
		body: requestComponentRepresentation,
	}),
	'components.get': z.strictObject({
		realm: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'components.update': z.strictObject({
		realm: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestComponentRepresentation,
	}),
	'components.remove': z.strictObject({
		realm: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'components.getSubComponentTypes': z.strictObject({
		realm: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
		type: z.string().optional(),
	}),
	'credentialRegistrators.list': z.strictObject({ realm: z.string().min(1) }),
	'defaultDefaultClientScopes.list': z.strictObject({
		realm: z.string().min(1),
	}),
	'defaultDefaultClientScopes.update': z.strictObject({
		realm: z.string().min(1),
		clientScopeId: z.union([z.string().min(1), z.number().int()]),
	}),
	'defaultDefaultClientScopes.remove': z.strictObject({
		realm: z.string().min(1),
		clientScopeId: z.union([z.string().min(1), z.number().int()]),
	}),
	'defaultGroups.update': z.strictObject({
		realm: z.string().min(1),
		groupId: z.union([z.string().min(1), z.number().int()]),
	}),
	'defaultGroups.remove': z.strictObject({
		realm: z.string().min(1),
		groupId: z.union([z.string().min(1), z.number().int()]),
	}),
	'defaultOptionalClientScopes.list': z.strictObject({
		realm: z.string().min(1),
	}),
	'defaultOptionalClientScopes.update': z.strictObject({
		realm: z.string().min(1),
		clientScopeId: z.union([z.string().min(1), z.number().int()]),
	}),
	'defaultOptionalClientScopes.remove': z.strictObject({
		realm: z.string().min(1),
		clientScopeId: z.union([z.string().min(1), z.number().int()]),
	}),
	'events.list': z.strictObject({
		realm: z.string().min(1),
		client: z.string().optional(),
		dateFrom: z.string().optional(),
		dateTo: z.string().optional(),
		direction: z.string().optional(),
		first: z.number().int().optional(),
		ipAddress: z.string().optional(),
		max: z.number().int().optional(),
		type: z.array(z.string()).optional(),
		user: z.string().optional(),
	}),
	'events.remove': z.strictObject({ realm: z.string().min(1) }),
	'events.getConfig': z.strictObject({ realm: z.string().min(1) }),
	'events.updateConfig': z.strictObject({
		realm: z.string().min(1),
		body: requestRealmEventsConfigRepresentation,
	}),
	'groupByPath.get': z.strictObject({
		realm: z.string().min(1),
		path: z.string().min(1),
	}),
	'groups.create': z.strictObject({
		realm: z.string().min(1),
		body: requestGroupRepresentation,
	}),
	'groups.getCount': z.strictObject({
		realm: z.string().min(1),
		search: z.string().optional(),
		top: z.boolean().optional(),
	}),
	'groups.update': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		body: requestGroupRepresentation,
	}),
	'groups.remove': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'groups.createChildren': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		body: requestGroupRepresentation,
	}),
	'groups.getManagementPermissions': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'groups.updateManagementPermissions': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		body: requestManagementPermissionReference,
	}),
	'groups.createRoleMappingsClients': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		'client-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'groups.removeRoleMappingsClients': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		'client-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'groups.createRoleMappingsRealm': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'groups.removeRoleMappingsRealm': z.strictObject({
		realm: z.string().min(1),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'identityProviders.listInstances': z.strictObject({
		realm: z.string().min(1),
		briefRepresentation: z.boolean().optional(),
		capability: z.string().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		realmOnly: z.boolean().optional(),
		search: z.string().optional(),
		type: z.string().optional(),
	}),
	'identityProviders.createInstances': z.strictObject({
		realm: z.string().min(1),
		body: requestIdentityProviderRepresentation,
	}),
	'identityProviders.getInstances': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
	}),
	'identityProviders.updateInstances': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
		body: requestIdentityProviderRepresentation,
	}),
	'identityProviders.removeInstances': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
	}),
	'identityProviders.getInstancesExport': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
		format: z.string().optional(),
	}),
	'identityProviders.getInstancesManagementPermissions': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
	}),
	'identityProviders.updateInstancesManagementPermissions': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
		body: requestManagementPermissionReference,
	}),
	'identityProviders.getInstancesMapperTypes': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
	}),
	'identityProviders.listInstancesMappers': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
	}),
	'identityProviders.createInstancesMappers': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
		body: requestIdentityProviderMapperRepresentation,
	}),
	'identityProviders.getInstancesMappers': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'identityProviders.updateInstancesMappers': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestIdentityProviderMapperRepresentation,
	}),
	'identityProviders.removeInstancesMappers': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'identityProviders.getInstancesReloadKeys': z.strictObject({
		realm: z.string().min(1),
		alias: z.string().min(1),
	}),
	'identityProviders.getProviders': z.strictObject({
		realm: z.string().min(1),
		provider_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'identityProviders.createUploadCertificate': z.strictObject({
		realm: z.string().min(1),
		body: z.strictObject({
			file: FileInputSchema,
			keystoreFormat: z.string().min(1),
			keyAlias: z.string().optional(),
			storePassword: z.string().optional(),
		}),
	}),
	'localization.listLocales': z.strictObject({ realm: z.string().min(1) }),
	'localization.getLocale': z.strictObject({
		realm: z.string().min(1),
		locale: z.string().min(1),
	}),
	'localization.create': z.strictObject({
		realm: z.string().min(1),
		locale: z.string().min(1),
		body: jsonObject,
	}),
	'localization.deleteLocale': z.strictObject({
		realm: z.string().min(1),
		locale: z.string().min(1),
	}),
	'localization.getTranslation': z.strictObject({
		realm: z.string().min(1),
		key: z.string().min(1),
		locale: z.string().min(1),
	}),
	'localization.update': z.strictObject({
		realm: z.string().min(1),
		key: z.string().min(1),
		locale: z.string().min(1),
		body: z.string(),
	}),
	'localization.deleteTranslation': z.strictObject({
		realm: z.string().min(1),
		key: z.string().min(1),
		locale: z.string().min(1),
	}),
	'sessions.logoutAll': z.strictObject({ realm: z.string().min(1) }),
	'organizations.create': z.strictObject({
		realm: z.string().min(1),
		body: requestOrganizationRepresentation,
	}),
	'organizations.update': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		body: requestOrganizationRepresentation,
	}),
	'organizations.remove': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.createGroups': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		body: requestGroupRepresentation,
	}),
	'organizations.updateGroups': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		body: requestGroupRepresentation,
	}),
	'organizations.removeGroups': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.createGroupsChildren': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		body: requestGroupRepresentation,
	}),
	'organizations.updateGroupsMembers': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		userId: z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.removeGroupsMembers': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		userId: z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.createGroupsRoleMappingsClients': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		'client-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'organizations.removeGroupsRoleMappingsClients': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		'client-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'organizations.createGroupsRoleMappingsRealm': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'organizations.removeGroupsRoleMappingsRealm': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'group-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'organizations.listIdentityProviders': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.createIdentityProviders': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		body: z.string().min(1),
	}),
	'organizations.getIdentityProviders': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		alias: z.string().min(1),
	}),
	'organizations.updateIdentityProviders': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		alias: z.string().min(1),
		body: requestOrganizationIdentityProviderLinkRepresentation,
	}),
	'organizations.removeIdentityProviders': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		alias: z.string().min(1),
	}),
	'organizations.getIdentityProvidersGroups': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		alias: z.string().min(1),
		briefRepresentation: z.boolean().optional(),
		exact: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		q: z.string().optional(),
		search: z.string().optional(),
		subGroupsCount: z.boolean().optional(),
	}),
	'organizations.removeInvitations': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.createInvitationsResend': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.createMembers': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		body: z.string().min(1),
	}),
	'organizations.createMembersInviteExistingUser': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		client_id: z.union([z.string().min(1), z.number().int()]).optional(),
		body: z.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		}),
	}),
	'organizations.createMembersInviteUser': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		client_id: z.union([z.string().min(1), z.number().int()]).optional(),
		body: z.looseObject({
			email: z.string().optional(),
			firstName: z.string().optional(),
			lastName: z.string().optional(),
		}),
	}),
	'organizations.removeMembers': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'member-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.updateMembersMembershipType': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'member-id': z.union([z.string().min(1), z.number().int()]),
		body: z.enum(['UNMANAGED', 'MANAGED']),
	}),
	'organizations.getMembersOrganizations': z.strictObject({
		realm: z.string().min(1),
		'org-id': z.union([z.string().min(1), z.number().int()]),
		'member-id': z.union([z.string().min(1), z.number().int()]),
		briefRepresentation: z.boolean().optional(),
	}),
	'partialImport.create': z.strictObject({
		realm: z.string().min(1),
		body: jsonObject,
	}),
	'pushRevocation.create': z.strictObject({ realm: z.string().min(1) }),
	'roles.create': z.strictObject({
		realm: z.string().min(1),
		body: requestRoleRepresentation,
	}),
	'rolesById.updateRoles': z.strictObject({
		realm: z.string().min(1),
		'role-id': z.union([z.string().min(1), z.number().int()]),
		body: requestRoleRepresentation,
	}),
	'rolesById.removeRoles': z.strictObject({
		realm: z.string().min(1),
		'role-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'rolesById.createComposites': z.strictObject({
		realm: z.string().min(1),
		'role-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'rolesById.removeComposites': z.strictObject({
		realm: z.string().min(1),
		'role-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'rolesById.getManagementPermissions': z.strictObject({
		realm: z.string().min(1),
		'role-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'rolesById.updateManagementPermissions': z.strictObject({
		realm: z.string().min(1),
		'role-id': z.union([z.string().min(1), z.number().int()]),
		body: requestManagementPermissionReference,
	}),
	'roles.update': z.strictObject({
		realm: z.string().min(1),
		'role-name': z.string().min(1),
		body: requestRoleRepresentation,
	}),
	'roles.remove': z.strictObject({
		realm: z.string().min(1),
		'role-name': z.string().min(1),
	}),
	'roles.createComposites': z.strictObject({
		realm: z.string().min(1),
		'role-name': z.string().min(1),
		body: z.array(jsonObject),
	}),
	'roles.removeComposites': z.strictObject({
		realm: z.string().min(1),
		'role-name': z.string().min(1),
		body: z.array(jsonObject),
	}),
	'roles.getManagementPermissions': z.strictObject({
		realm: z.string().min(1),
		'role-name': z.string().min(1),
	}),
	'roles.updateManagementPermissions': z.strictObject({
		realm: z.string().min(1),
		'role-name': z.string().min(1),
		body: requestManagementPermissionReference,
	}),
	'users.create': z.strictObject({
		realm: z.string().min(1),
		body: requestUserRepresentation,
	}),
	'usersManagementPermissions.get': z.strictObject({
		realm: z.string().min(1),
	}),
	'usersManagementPermissions.update': z.strictObject({
		realm: z.string().min(1),
		body: requestManagementPermissionReference,
	}),
	'users.getProfile': z.strictObject({ realm: z.string().min(1) }),
	'users.updateProfile': z.strictObject({
		realm: z.string().min(1),
		body: requestUPConfig,
	}),
	'users.getProfileMetadata': z.strictObject({ realm: z.string().min(1) }),
	'users.update': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		body: requestUserRepresentation,
	}),
	'users.remove': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'users.getConfiguredUserStorageCredentialTypes': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'users.getConsents': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'users.removeConsents': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		client: z.string().min(1),
	}),
	'users.updateDisableCredentialTypes': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(z.string()),
	}),
	'users.updateExecuteActionsEmail': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		client_id: z.union([z.string().min(1), z.number().int()]).optional(),
		lifespan: z.number().int().optional(),
		redirect_uri: z.string().optional(),
		body: z.array(z.string()),
	}),
	'users.getFederatedIdentity': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'users.getFederatedIdentityLinks': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		first: z.number().int().optional(),
		linked: z.boolean().optional(),
		max: z.number().int().optional(),
		search: z.string().optional(),
	}),
	'users.createFederatedIdentity': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		provider: z.string().min(1),
		body: requestFederatedIdentityRepresentation,
	}),
	'users.removeFederatedIdentity': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		provider: z.string().min(1),
	}),
	'users.getGroupsCount': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		search: z.string().optional(),
	}),
	'users.updateGroups': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		groupId: z.union([z.string().min(1), z.number().int()]),
	}),
	'users.removeGroups': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		groupId: z.union([z.string().min(1), z.number().int()]),
	}),
	'users.getOfflineSessions': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		clientUuid: z.union([z.string().min(1), z.number().int()]),
	}),
	'users.createRoleMappingsClients': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		'client-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'users.removeRoleMappingsClients': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		'client-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'users.createRoleMappingsRealm': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'users.removeRoleMappingsRealm': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		body: z.array(jsonObject),
	}),
	'users.updateSendVerifyEmail': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		client_id: z.union([z.string().min(1), z.number().int()]).optional(),
		lifespan: z.number().int().optional(),
		redirect_uri: z.string().optional(),
	}),
	'users.getUnmanagedAttributes': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'workflows.list': z.strictObject({
		realm: z.string().min(1),
		exact: z.boolean().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		search: z.string().optional(),
	}),
	'workflows.create': z.strictObject({
		realm: z.string().min(1),
		body: requestWorkflowRepresentation,
	}),
	'workflows.migrate': z.strictObject({
		realm: z.string().min(1),
		from: z.string().min(1),
		to: z.string().min(1),
	}),
	'workflows.getScheduled': z.strictObject({
		realm: z.string().min(1),
		'resource-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'workflows.get': z.strictObject({
		realm: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
		includeId: z.boolean().optional(),
	}),
	'workflows.update': z.strictObject({
		realm: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestWorkflowRepresentation,
	}),
	'workflows.remove': z.strictObject({
		realm: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'workflows.createActivate': z.strictObject({
		realm: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
		resourceId: z.union([z.string().min(1), z.number().int()]),
		type: z.string().min(1),
		notBefore: z.string().optional(),
	}),
	'workflows.createDeactivate': z.strictObject({
		realm: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int()]),
		resourceId: z.union([z.string().min(1), z.number().int()]),
		type: z.string().min(1),
	}),
	'clients.getAuthzResourceServer': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'clients.updateAuthzResourceServer': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		body: requestResourceServerRepresentation,
	}),
	'clients.createAuthzResourceServerImport': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		body: requestResourceServerRepresentation,
	}),
	'clients.getAuthzResourceServerPermission': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		fields: z.string().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		name: z.string().optional(),
		owner: z.string().optional(),
		permission: z.boolean().optional(),
		policyId: z.union([z.string().min(1), z.number().int()]).optional(),
		resource: z.string().optional(),
		resourceType: z.string().optional(),
		scope: z.string().optional(),
		type: z.string().optional(),
	}),
	'clients.createAuthzResourceServerPermission': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		body: jsonObject,
	}),
	'clients.createAuthzResourceServerPermissionEvaluate': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		body: requestPolicyEvaluationRequest,
	}),
	'clients.listAuthzResourceServerPermissionProviders': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'clients.getAuthzResourceServerPermissionSearch': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		fields: z.string().optional(),
		name: z.string().optional(),
	}),
	'clients.getAuthzResourceServerPolicy': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		fields: z.string().optional(),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		name: z.string().optional(),
		owner: z.string().optional(),
		permission: z.boolean().optional(),
		policyId: z.union([z.string().min(1), z.number().int()]).optional(),
		resource: z.string().optional(),
		resourceType: z.string().optional(),
		scope: z.string().optional(),
		type: z.string().optional(),
	}),
	'clients.createAuthzResourceServerPolicy': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		body: jsonObject,
	}),
	'clients.createAuthzResourceServerPolicyEvaluate': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		body: requestPolicyEvaluationRequest,
	}),
	'clients.listAuthzResourceServerPolicyProviders': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'clients.getAuthzResourceServerPolicySearch': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		fields: z.string().optional(),
		name: z.string().optional(),
	}),
	'clients.listAuthzResourceServerResource': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		_id: z.union([z.string().min(1), z.number().int()]).optional(),
		deep: z.boolean().optional(),
		exactName: z.boolean().optional(),
		first: z.number().int().optional(),
		matchingUri: z.boolean().optional(),
		max: z.number().int().optional(),
		name: z.string().optional(),
		owner: z.string().optional(),
		scope: z.string().optional(),
		type: z.string().optional(),
		uri: z.string().optional(),
	}),
	'clients.createAuthzResourceServerResource': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		_id: z.union([z.string().min(1), z.number().int()]).optional(),
		deep: z.boolean().optional(),
		exactName: z.boolean().optional(),
		first: z.number().int().optional(),
		matchingUri: z.boolean().optional(),
		max: z.number().int().optional(),
		name: z.string().optional(),
		owner: z.string().optional(),
		scope: z.string().optional(),
		type: z.string().optional(),
		uri: z.string().optional(),
		body: requestResourceRepresentation,
	}),
	'clients.getAuthzResourceServerResourceSearch': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		_id: z.union([z.string().min(1), z.number().int()]).optional(),
		deep: z.boolean().optional(),
		exactName: z.boolean().optional(),
		first: z.number().int().optional(),
		matchingUri: z.boolean().optional(),
		max: z.number().int().optional(),
		name: z.string().optional(),
		owner: z.string().optional(),
		scope: z.string().optional(),
		type: z.string().optional(),
		uri: z.string().optional(),
	}),
	'clients.getAuthzResourceServerResource': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		_id: z.union([z.string().min(1), z.number().int()]).optional(),
		deep: z.boolean().optional(),
		exactName: z.boolean().optional(),
		first: z.number().int().optional(),
		matchingUri: z.boolean().optional(),
		max: z.number().int().optional(),
		name: z.string().optional(),
		owner: z.string().optional(),
		scope: z.string().optional(),
		type: z.string().optional(),
		uri: z.string().optional(),
		'resource-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'clients.updateAuthzResourceServerResource': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		_id: z.union([z.string().min(1), z.number().int()]).optional(),
		deep: z.boolean().optional(),
		exactName: z.boolean().optional(),
		first: z.number().int().optional(),
		matchingUri: z.boolean().optional(),
		max: z.number().int().optional(),
		name: z.string().optional(),
		owner: z.string().optional(),
		scope: z.string().optional(),
		type: z.string().optional(),
		uri: z.string().optional(),
		'resource-id': z.union([z.string().min(1), z.number().int()]),
		body: requestResourceRepresentation,
	}),
	'clients.removeAuthzResourceServerResource': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		_id: z.union([z.string().min(1), z.number().int()]).optional(),
		deep: z.boolean().optional(),
		exactName: z.boolean().optional(),
		first: z.number().int().optional(),
		matchingUri: z.boolean().optional(),
		max: z.number().int().optional(),
		name: z.string().optional(),
		owner: z.string().optional(),
		scope: z.string().optional(),
		type: z.string().optional(),
		uri: z.string().optional(),
		'resource-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'clients.getAuthzResourceServerResourceAttributes': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		_id: z.union([z.string().min(1), z.number().int()]).optional(),
		deep: z.boolean().optional(),
		exactName: z.boolean().optional(),
		first: z.number().int().optional(),
		matchingUri: z.boolean().optional(),
		max: z.number().int().optional(),
		name: z.string().optional(),
		owner: z.string().optional(),
		scope: z.string().optional(),
		type: z.string().optional(),
		uri: z.string().optional(),
		'resource-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'clients.getAuthzResourceServerResourcePermissions': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		_id: z.union([z.string().min(1), z.number().int()]).optional(),
		deep: z.boolean().optional(),
		exactName: z.boolean().optional(),
		first: z.number().int().optional(),
		matchingUri: z.boolean().optional(),
		max: z.number().int().optional(),
		name: z.string().optional(),
		owner: z.string().optional(),
		scope: z.string().optional(),
		type: z.string().optional(),
		uri: z.string().optional(),
		'resource-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'clients.listAuthzResourceServerResourceScopes': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		_id: z.union([z.string().min(1), z.number().int()]).optional(),
		deep: z.boolean().optional(),
		exactName: z.boolean().optional(),
		first: z.number().int().optional(),
		matchingUri: z.boolean().optional(),
		max: z.number().int().optional(),
		name: z.string().optional(),
		owner: z.string().optional(),
		scope: z.string().optional(),
		type: z.string().optional(),
		uri: z.string().optional(),
		'resource-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'clients.listAuthzResourceServerScope': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		first: z.number().int().optional(),
		max: z.number().int().optional(),
		name: z.string().optional(),
		scopeId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'clients.createAuthzResourceServerScope': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		body: requestScopeRepresentation,
	}),
	'clients.getAuthzResourceServerScopeSearch': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		name: z.string().optional(),
	}),
	'clients.getAuthzResourceServerScope': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'scope-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'clients.updateAuthzResourceServerScope': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'scope-id': z.union([z.string().min(1), z.number().int()]),
		body: requestScopeRepresentation,
	}),
	'clients.removeAuthzResourceServerScope': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'scope-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'clients.getAuthzResourceServerScopePermissions': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'scope-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'clients.listAuthzResourceServerScopeResources': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
		'scope-id': z.union([z.string().min(1), z.number().int()]),
	}),
	'clients.getAuthzResourceServerSettings': z.strictObject({
		realm: z.string().min(1),
		'client-uuid': z.string().min(1),
	}),
	'users.resetPassword': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		body: z.strictObject({
			type: z.literal('password'),
			value: z.string().min(1),
			temporary: z.boolean(),
		}),
	}),
	'users.deleteCredential': z.strictObject({
		realm: z.string().min(1),
		'user-id': z.union([z.string().min(1), z.number().int()]),
		credentialId: z.union([z.string().min(1), z.number().int()]),
	}),
};
export const keycloakEndpointOutputSchemas = {
	'realms.list': z.array(modelRealmRepresentation),
	'realms.get': modelRealmRepresentation,
	'authentication.listFlows': z.array(modelAuthenticationFlowRepresentation),
	'authentication.listFlowsExecutions': z.array(
		modelAuthenticationExecutionInfoRepresentation,
	),
	'authentication.getFlows': modelAuthenticationFlowRepresentation,
	'clientScopes.list': z.array(modelClientScopeRepresentation),
	'clientScopes.get': modelClientScopeRepresentation,
	'clientScopes.getScopeMappingsClients': z.array(modelRoleRepresentation),
	'clientScopes.listScopeMappingsClientsAvailable': z.array(
		modelRoleRepresentation,
	),
	'clientScopes.listScopeMappingsClientsComposite': z.array(
		modelRoleRepresentation,
	),
	'clientScopes.listScopeMappingsRealm': z.array(modelRoleRepresentation),
	'clientScopes.listScopeMappingsRealmAvailable': z.array(
		modelRoleRepresentation,
	),
	'clientScopes.listScopeMappingsRealmComposite': z.array(
		modelRoleRepresentation,
	),
	'clients.list': z.array(modelClientRepresentation),
	'clients.get': modelClientRepresentation,
	'clients.listAvailableClientScopes': z.array(modelClientScopeRepresentation),
	'clients.listDefaultClientScopes': z.array(modelClientScopeRepresentation),
	'clients.listEvaluateScopesGenerateExampleSamlResponse':
		modelSamlExampleResponse.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'clients.listEvaluateScopesScopeMappingsGranted': z.array(
		modelRoleRepresentation,
	),
	'clients.listEvaluateScopesScopeMappingsNotGranted': z.array(
		modelRoleRepresentation,
	),
	'clients.listOptionalClientScopes': z.array(modelClientScopeRepresentation),
	'clients.listRoles': z.array(modelRoleRepresentation),
	'clients.getRoles': modelRoleRepresentation,
	'clients.listRolesComposites': z.array(modelRoleRepresentation),
	'clients.getRolesCompositesClients': z.array(modelRoleRepresentation),
	'clients.listRolesCompositesRealm': z.array(modelRoleRepresentation),
	'clients.listRolesGroups': z.array(modelGroupRepresentation),
	'clients.listRolesUsers': z.array(modelUserRepresentation),
	'clients.getScopeMappingsClients': z.array(modelRoleRepresentation),
	'clients.listScopeMappingsClientsAvailable': z.array(modelRoleRepresentation),
	'clients.listScopeMappingsClientsComposite': z.array(modelRoleRepresentation),
	'clients.listScopeMappingsRealm': z.array(modelRoleRepresentation),
	'clients.listScopeMappingsRealmAvailable': z.array(modelRoleRepresentation),
	'clients.listScopeMappingsRealmComposite': z.array(modelRoleRepresentation),
	'clients.listServiceAccountUser': modelUserRepresentation.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'clients.listTestNodesAvailable': modelGlobalRequestResult.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'clients.listUserSessions': z.array(modelUserSessionRepresentation),
	'defaultGroups.list': z.array(modelGroupRepresentation),
	'groups.list': z.array(modelGroupRepresentation),
	'groups.get': modelGroupRepresentation,
	'groups.listChildren': z.array(modelGroupRepresentation),
	'groups.listMembers': z.array(modelUserRepresentation),
	'groups.listRoleMappings': modelMappingsRepresentation.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'groups.getRoleMappingsClients': z.array(modelRoleRepresentation),
	'groups.listRoleMappingsClientsAvailable': z.array(modelRoleRepresentation),
	'groups.listRoleMappingsClientsComposite': z.array(modelRoleRepresentation),
	'groups.listRoleMappingsRealm': z.array(modelRoleRepresentation),
	'groups.listRoleMappingsRealmAvailable': z.array(modelRoleRepresentation),
	'groups.listRoleMappingsRealmComposite': z.array(modelRoleRepresentation),
	'organizations.list': z.array(modelOrganizationRepresentation),
	'organizations.listCount': numeric,
	'organizations.listMembersOrganizations': z.array(
		modelOrganizationRepresentation,
	),
	'organizations.get': modelOrganizationRepresentation,
	'organizations.listGroups': z.array(modelGroupRepresentation),
	'organizations.getGroupByPath': modelGroupRepresentation,
	'organizations.getGroups': modelGroupRepresentation,
	'organizations.listGroupsChildren': z.array(modelGroupRepresentation),
	'organizations.listGroupsMembers': z.array(modelMemberRepresentation),
	'organizations.listGroupsRoleMappings': modelMappingsRepresentation.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'organizations.getGroupsRoleMappingsClients': z.array(
		modelRoleRepresentation,
	),
	'organizations.listGroupsRoleMappingsClientsAvailable': z.array(
		modelRoleRepresentation,
	),
	'organizations.listGroupsRoleMappingsClientsComposite': z.array(
		modelRoleRepresentation,
	),
	'organizations.listGroupsRoleMappingsRealm': z.array(modelRoleRepresentation),
	'organizations.listGroupsRoleMappingsRealmAvailable': z.array(
		modelRoleRepresentation,
	),
	'organizations.listGroupsRoleMappingsRealmComposite': z.array(
		modelRoleRepresentation,
	),
	'organizations.listInvitations': z.array(
		modelOrganizationInvitationRepresentation,
	),
	'organizations.getInvitations': modelOrganizationInvitationRepresentation,
	'organizations.listMembers': z.array(modelMemberRepresentation),
	'organizations.listMembersCount': numeric,
	'organizations.getMembers': modelMemberRepresentation,
	'organizations.listMembersGroups': z.array(modelGroupRepresentation),
	'roles.list': z.array(modelRoleRepresentation),
	'rolesById.get': modelRoleRepresentation,
	'rolesById.listComposites': z.array(modelRoleRepresentation),
	'rolesById.getCompositesClients': z.array(modelRoleRepresentation),
	'rolesById.listCompositesRealm': z.array(modelRoleRepresentation),
	'roles.get': modelRoleRepresentation,
	'roles.listComposites': z.array(modelRoleRepresentation),
	'roles.getCompositesClients': z.array(modelRoleRepresentation),
	'roles.listCompositesRealm': z.array(modelRoleRepresentation),
	'roles.listGroups': z.array(modelGroupRepresentation),
	'roles.listUsers': z.array(modelUserRepresentation),
	'users.list': z.array(modelUserRepresentation),
	'users.listCount': numeric,
	'users.get': modelUserRepresentation,
	'users.listGroups': z.array(modelGroupRepresentation),
	'users.listRoleMappings': modelMappingsRepresentation.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'users.getRoleMappingsClients': z.array(modelRoleRepresentation),
	'users.listRoleMappingsClientsAvailable': z.array(modelRoleRepresentation),
	'users.listRoleMappingsClientsComposite': z.array(modelRoleRepresentation),
	'users.listRoleMappingsRealm': z.array(modelRoleRepresentation),
	'users.listRoleMappingsRealmAvailable': z.array(modelRoleRepresentation),
	'users.listRoleMappingsRealmComposite': z.array(modelRoleRepresentation),
	'users.listSessions': z.array(modelUserSessionRepresentation),
	'users.logout': z.null(),
	'sessions.remove': z.null(),
	'realms.create': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'realms.update': z.null(),
	'realms.remove': z.null(),
	'adminEvents.list': z.array(jsonObject),
	'adminEvents.remove': z.null(),
	'attackDetection.clearAllFailures': z.null(),
	'attackDetection.getFailures': jsonObject,
	'attackDetection.clearFailures': z.null(),
	'authentication.listAuthenticatorProviders': z.array(jsonObject),
	'authentication.listClientAuthenticatorProviders': z.array(jsonObject),
	'authentication.getConfigDescription':
		responseAuthenticatorConfigInfoRepresentation,
	'authentication.getConfig': responseAuthenticatorConfigRepresentation,
	'authentication.updateConfig': z.null(),
	'authentication.removeConfig': z.null(),
	'authentication.createExecutions': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'authentication.getExecutions': responseAuthenticationExecutionRepresentation,
	'authentication.removeExecutions': z.null(),
	'authentication.createExecutionsConfig': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'authentication.createExecutionsLowerPriority': z.null(),
	'authentication.createExecutionsRaisePriority': z.null(),
	'authentication.createFlows': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'authentication.createFlowsCopy': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'authentication.updateFlowsExecutions': z.null(),
	'authentication.createFlowsExecutionsExecution': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'authentication.createFlowsExecutionsFlow': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'authentication.updateFlows': z.null(),
	'authentication.removeFlows': z.null(),
	'authentication.listFormActionProviders': z.array(jsonObject),
	'authentication.listFormProviders': z.array(jsonObject),
	'authentication.getPerClientConfigDescription': jsonObject,
	'authentication.createRegisterRequiredAction': z.null(),
	'authentication.listRequiredActions': z.array(jsonObject),
	'authentication.getRequiredActions':
		responseRequiredActionProviderRepresentation,
	'authentication.updateRequiredActions': z.null(),
	'authentication.removeRequiredActions': z.null(),
	'authentication.getRequiredActionsConfig':
		responseRequiredActionConfigRepresentation,
	'authentication.updateRequiredActionsConfig': z.null(),
	'authentication.removeRequiredActionsConfig': z.null(),
	'authentication.getRequiredActionsConfigDescription':
		responseRequiredActionConfigInfoRepresentation,
	'authentication.createRequiredActionsLowerPriority': z.null(),
	'authentication.createRequiredActionsRaisePriority': z.null(),
	'authentication.listUnregisteredRequiredActions': z.array(jsonObject),
	'clients.convertDescription': responseClientRepresentation,
	'clientPolicies.getPolicies': responseClientPoliciesRepresentation,
	'clientPolicies.updatePolicies': z.null(),
	'clientPolicies.getProfiles': responseClientProfilesRepresentation,
	'clientPolicies.updateProfiles': z.null(),
	'clientRegistrationPolicy.listProviders': z.array(jsonObject),
	'clientScopes.create': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'clientScopes.update': z.null(),
	'clientScopes.remove': z.null(),
	'clientScopes.createProtocolMappersAddModels': z.null(),
	'clientScopes.listProtocolMappersModels': z.array(jsonObject),
	'clientScopes.createProtocolMappersModels': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'clientScopes.getProtocolMappersModels': responseProtocolMapperRepresentation,
	'clientScopes.updateProtocolMappersModels': z.null(),
	'clientScopes.removeProtocolMappersModels': z.null(),
	'clientScopes.getProtocolMappersProtocol': z.array(jsonObject),
	'clientScopes.createScopeMappingsClients': z.null(),
	'clientScopes.removeScopeMappingsClients': z.null(),
	'clientScopes.createScopeMappingsRealm': z.null(),
	'clientScopes.removeScopeMappingsRealm': z.null(),
	'clientSessionStats.list': z.array(jsonObject),
	'clientTypes.get': responseClientTypesRepresentation,
	'clientTypes.update': z.null(),
	'clients.create': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'clients.update': z.null(),
	'clients.remove': z.null(),
	'clients.updateDefaultClientScopes': z.null(),
	'clients.removeDefaultClientScopes': z.null(),
	'clients.getEvaluateScopesGenerateExampleUserinfo': jsonObject,
	'clients.listEvaluateScopesProtocolMappers': z.array(jsonObject),
	'clients.getManagementPermissions': responseManagementPermissionReference,
	'clients.updateManagementPermissions': responseManagementPermissionReference,
	'clients.createNodes': z.null(),
	'clients.removeNodes': z.null(),
	'clients.getOfflineSessionCount': jsonObject,
	'clients.getOfflineSessions': z.array(jsonObject),
	'clients.updateOptionalClientScopes': z.null(),
	'clients.removeOptionalClientScopes': z.null(),
	'clients.createProtocolMappersAddModels': z.null(),
	'clients.listProtocolMappersModels': z.array(jsonObject),
	'clients.createProtocolMappersModels': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'clients.getProtocolMappersModels': responseProtocolMapperRepresentation,
	'clients.updateProtocolMappersModels': z.null(),
	'clients.removeProtocolMappersModels': z.null(),
	'clients.getProtocolMappersProtocol': z.array(jsonObject),
	'clients.createPushRevocation': z.union([
		responseGlobalRequestResult,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'clients.createRoles': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'clients.updateRoles': z.null(),
	'clients.removeRoles': z.null(),
	'clients.createRolesComposites': z.null(),
	'clients.removeRolesComposites': z.null(),
	'clients.getRolesManagementPermissions':
		responseManagementPermissionReference,
	'clients.updateRolesManagementPermissions':
		responseManagementPermissionReference,
	'clients.createScopeMappingsClients': z.null(),
	'clients.removeScopeMappingsClients': z.null(),
	'clients.createScopeMappingsRealm': z.null(),
	'clients.removeScopeMappingsRealm': z.null(),
	'clients.getSessionCount': jsonObject,
	'components.list': z.array(jsonObject),
	'components.create': z.null(),
	'components.get': responseComponentRepresentation,
	'components.update': z.null(),
	'components.remove': z.null(),
	'components.getSubComponentTypes': z.array(jsonObject),
	'credentialRegistrators.list': z.array(z.string()),
	'defaultDefaultClientScopes.list': z.array(jsonObject),
	'defaultDefaultClientScopes.update': z.null(),
	'defaultDefaultClientScopes.remove': z.null(),
	'defaultGroups.update': z.null(),
	'defaultGroups.remove': z.null(),
	'defaultOptionalClientScopes.list': z.array(jsonObject),
	'defaultOptionalClientScopes.update': z.null(),
	'defaultOptionalClientScopes.remove': z.null(),
	'events.list': z.array(jsonObject),
	'events.remove': z.null(),
	'events.getConfig': responseRealmEventsConfigRepresentation,
	'events.updateConfig': z.null(),
	'groupByPath.get': responseGroupRepresentation,
	'groups.create': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'groups.getCount': jsonObject,
	'groups.update': z.null(),
	'groups.remove': z.null(),
	'groups.createChildren': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'groups.getManagementPermissions': responseManagementPermissionReference,
	'groups.updateManagementPermissions': responseManagementPermissionReference,
	'groups.createRoleMappingsClients': z.null(),
	'groups.removeRoleMappingsClients': z.null(),
	'groups.createRoleMappingsRealm': z.null(),
	'groups.removeRoleMappingsRealm': z.null(),
	'identityProviders.listInstances': z.array(jsonObject),
	'identityProviders.createInstances': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'identityProviders.getInstances': responseIdentityProviderRepresentation,
	'identityProviders.updateInstances': z.null(),
	'identityProviders.removeInstances': z.null(),
	'identityProviders.getInstancesExport': z.union([jsonObject, z.string()]),
	'identityProviders.getInstancesManagementPermissions':
		responseManagementPermissionReference,
	'identityProviders.updateInstancesManagementPermissions':
		responseManagementPermissionReference,
	'identityProviders.getInstancesMapperTypes': jsonObject,
	'identityProviders.listInstancesMappers': z.array(jsonObject),
	'identityProviders.createInstancesMappers': z.null(),
	'identityProviders.getInstancesMappers':
		responseIdentityProviderMapperRepresentation,
	'identityProviders.updateInstancesMappers': z.null(),
	'identityProviders.removeInstancesMappers': z.null(),
	'identityProviders.getInstancesReloadKeys': z.boolean(),
	'identityProviders.getProviders': jsonObject,
	'identityProviders.createUploadCertificate': z.union([
		responseCertificateRepresentation,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'localization.listLocales': z.array(z.string()),
	'localization.getLocale': jsonObject,
	'localization.create': z.null(),
	'localization.deleteLocale': z.null(),
	'localization.getTranslation': z.string(),
	'localization.update': z.null(),
	'localization.deleteTranslation': z.null(),
	'sessions.logoutAll': z.union([
		responseGlobalRequestResult,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'organizations.create': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'organizations.update': z.null(),
	'organizations.remove': z.null(),
	'organizations.createGroups': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'organizations.updateGroups': z.null(),
	'organizations.removeGroups': z.null(),
	'organizations.createGroupsChildren': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'organizations.updateGroupsMembers': z.null(),
	'organizations.removeGroupsMembers': z.null(),
	'organizations.createGroupsRoleMappingsClients': z.null(),
	'organizations.removeGroupsRoleMappingsClients': z.null(),
	'organizations.createGroupsRoleMappingsRealm': z.null(),
	'organizations.removeGroupsRoleMappingsRealm': z.null(),
	'organizations.listIdentityProviders': z.array(jsonObject),
	'organizations.createIdentityProviders': z.null(),
	'organizations.getIdentityProviders': responseIdentityProviderRepresentation,
	'organizations.updateIdentityProviders': z.null(),
	'organizations.removeIdentityProviders': z.null(),
	'organizations.getIdentityProvidersGroups': z.array(jsonObject),
	'organizations.removeInvitations': z.null(),
	'organizations.createInvitationsResend': z.null(),
	'organizations.createMembers': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'organizations.createMembersInviteExistingUser': z.null(),
	'organizations.createMembersInviteUser': z.null(),
	'organizations.removeMembers': z.null(),
	'organizations.updateMembersMembershipType': z.null(),
	'organizations.getMembersOrganizations': z.array(jsonObject),
	'partialImport.create': z.union([
		jsonObject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'pushRevocation.create': z.union([
		responseGlobalRequestResult,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'roles.create': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'rolesById.updateRoles': z.null(),
	'rolesById.removeRoles': z.null(),
	'rolesById.createComposites': z.null(),
	'rolesById.removeComposites': z.null(),
	'rolesById.getManagementPermissions': responseManagementPermissionReference,
	'rolesById.updateManagementPermissions':
		responseManagementPermissionReference,
	'roles.update': z.null(),
	'roles.remove': z.null(),
	'roles.createComposites': z.null(),
	'roles.removeComposites': z.null(),
	'roles.getManagementPermissions': responseManagementPermissionReference,
	'roles.updateManagementPermissions': responseManagementPermissionReference,
	'users.create': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'usersManagementPermissions.get': responseManagementPermissionReference,
	'usersManagementPermissions.update': responseManagementPermissionReference,
	'users.getProfile': responseUPConfig,
	'users.updateProfile': responseUPConfig,
	'users.getProfileMetadata': responseUserProfileMetadata,
	'users.update': z.null(),
	'users.remove': z.null(),
	'users.getConfiguredUserStorageCredentialTypes': z.array(z.string()),
	'users.getConsents': z.array(jsonObject),
	'users.removeConsents': z.null(),
	'users.updateDisableCredentialTypes': z.null(),
	'users.updateExecuteActionsEmail': z.null(),
	'users.getFederatedIdentity': z.array(jsonObject),
	'users.getFederatedIdentityLinks': z.array(jsonObject),
	'users.createFederatedIdentity': z.null(),
	'users.removeFederatedIdentity': z.null(),
	'users.getGroupsCount': jsonObject,
	'users.updateGroups': z.null(),
	'users.removeGroups': z.null(),
	'users.getOfflineSessions': z.array(jsonObject),
	'users.createRoleMappingsClients': z.null(),
	'users.removeRoleMappingsClients': z.null(),
	'users.createRoleMappingsRealm': z.null(),
	'users.removeRoleMappingsRealm': z.null(),
	'users.updateSendVerifyEmail': z.null(),
	'users.getUnmanagedAttributes': jsonObject,
	'workflows.list': z.array(jsonObject),
	'workflows.create': z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
		})
		.nullable(),
	'workflows.migrate': z.null(),
	'workflows.getScheduled': z.array(jsonObject),
	'workflows.get': responseWorkflowRepresentation,
	'workflows.update': z.null(),
	'workflows.remove': z.null(),
	'workflows.createActivate': z.null(),
	'workflows.createDeactivate': z.null(),
	'clients.getAuthzResourceServer': responseResourceServerRepresentation,
	'clients.updateAuthzResourceServer': z.null(),
	'clients.createAuthzResourceServerImport': z.null(),
	'clients.getAuthzResourceServerPermission': z
		.array(jsonObject)
		.nullable()
		.nullable(),
	'clients.createAuthzResourceServerPermission': z.union([
		z
			.looseObject({
				id: z.union([z.string().min(1), z.number().int()]).optional(),
				name: z.string().optional(),
			})
			.nullable(),
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'clients.createAuthzResourceServerPermissionEvaluate':
		responsePolicyEvaluationResponse,
	'clients.listAuthzResourceServerPermissionProviders': z.array(jsonObject),
	'clients.getAuthzResourceServerPermissionSearch':
		responseAbstractPolicyRepresentation.nullable().nullable(),
	'clients.getAuthzResourceServerPolicy': z
		.array(jsonObject)
		.nullable()
		.nullable(),
	'clients.createAuthzResourceServerPolicy': z.union([
		z
			.looseObject({
				id: z.union([z.string().min(1), z.number().int()]).optional(),
				name: z.string().optional(),
			})
			.nullable(),
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'clients.createAuthzResourceServerPolicyEvaluate':
		responsePolicyEvaluationResponse,
	'clients.listAuthzResourceServerPolicyProviders': z.array(jsonObject),
	'clients.getAuthzResourceServerPolicySearch':
		responseAbstractPolicyRepresentation.nullable().nullable(),
	'clients.listAuthzResourceServerResource': z.array(jsonObject),
	'clients.createAuthzResourceServerResource': z.union([
		responseResourceRepresentation,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'clients.getAuthzResourceServerResourceSearch': responseResourceRepresentation
		.nullable()
		.nullable(),
	'clients.getAuthzResourceServerResource': responseResourceRepresentation,
	'clients.updateAuthzResourceServerResource': z.null(),
	'clients.removeAuthzResourceServerResource': z.null(),
	'clients.getAuthzResourceServerResourceAttributes': z.union([
		jsonObject,
		z.array(jsonValue),
	]),
	'clients.getAuthzResourceServerResourcePermissions': z.array(jsonObject),
	'clients.listAuthzResourceServerResourceScopes': z.array(jsonObject),
	'clients.listAuthzResourceServerScope': z.array(jsonObject),
	'clients.createAuthzResourceServerScope': z.union([
		z
			.looseObject({
				id: z.union([z.string().min(1), z.number().int()]).optional(),
				name: z.string().optional(),
			})
			.nullable(),
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'clients.getAuthzResourceServerScopeSearch': z
		.array(jsonObject)
		.nullable()
		.nullable(),
	'clients.getAuthzResourceServerScope': responseScopeRepresentation,
	'clients.updateAuthzResourceServerScope': z.null(),
	'clients.removeAuthzResourceServerScope': z.null(),
	'clients.getAuthzResourceServerScopePermissions': z.array(jsonObject),
	'clients.listAuthzResourceServerScopeResources': z.array(jsonObject),
	'clients.getAuthzResourceServerSettings':
		responseResourceServerRepresentation,
	'users.resetPassword': z.null(),
	'users.deleteCredential': z.null(),
};
