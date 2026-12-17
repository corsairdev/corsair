import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { DescopeContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		DescopeContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Descope input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Descope response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const segment = z
	.string()
	.min(1)
	.refine((v) => !['.', '..'].includes(v) && !/[\/\\\x00-\x1f]/.test(v));

const requestUpdateProjectRequest = z.strictObject({
	name: z.string().optional(),
	environment: z.enum(['production', '']).optional(),
	tags: z.json().optional(),
});
const requestCreateProjectRequest = z.strictObject({
	name: z.string(),
	environment: z.enum(['production', '']).optional(),
	tags: z.array(z.string()).optional(),
});
const responseExternalAuthUserMappingItem = z.object({
	externalKey: z.string(),
	descopeKey: z.string(),
});
const requestExternalAuthUserMappingItem = z.strictObject({
	externalKey: z.string(),
	descopeKey: z.string(),
});
const requestProjectSettings = z.strictObject({
	appUrl: z.string().optional(),
	customDomain: z.string().optional(),
	trustedDomains: z.string().optional(),
	defaultNoSSOApps: z.boolean().optional(),
	tenantUserIsolation: z.boolean().optional(),
	testUserRegex: z.string().optional(),
	testUserAllowFixedAuth: z.boolean().optional(),
	testUserFixedAuthVerifierRegex: z.string().optional(),
	allowAuthHostingIframeEmbedding: z.boolean().optional(),
	disableAuthHosting: z.boolean().optional(),
	appsCustomDomain: z.string().optional(),
	userTemplateId: z.string().optional(),
	keyTemplateId: z.string().optional(),
	rotateJwt: z.boolean().optional(),
	enableInactivity: z.boolean().optional(),
	inactivityTime: z.int().optional(),
	inactivityTimeUnit: z
		.enum(['seconds', 'minutes', 'hours', 'days', 'weeks', ''])
		.optional(),
	maxConcurrentSessions: z.int().optional(),
	enableInboundAppInactivity: z.boolean().optional(),
	sessionMigration: z
		.strictObject({
			vendor: z.enum(['', 'auth0', 'okta']).optional(),
			clientId: z.string().optional(),
			domain: z.string().optional(),
			audience: z.string().optional(),
			issuer: z.string().optional(),
			userSyncType: z.enum(['matchOnly', 'jit', '']).optional(),
			loginIdExternalUserSources: z.array(z.string()).optional(),
			userMapping: z.array(requestExternalAuthUserMappingItem).optional(),
		})
		.optional(),
	projectSelfProvisioning: z.boolean().optional(),
	inviteUrl: z.string().optional(),
	inviteExpireUser: z.boolean().optional(),
	inviteExpirationTime: z.int().optional(),
	inviteExpirationTimeUnit: z
		.enum(['seconds', 'minutes', 'hours', 'days', 'weeks', ''])
		.optional(),
	inviteMagicLink: z.boolean().optional(),
	inviteSendEmail: z.boolean().optional(),
	inviteSendSms: z.boolean().optional(),
	inviteEmailConnectorId: z.string().optional(),
	inviteEmailTemplateId: z.string().optional(),
	inviteReminderEnabled: z.boolean().optional(),
	inviteReminderInterval: z.int().optional(),
	inviteReminderIntervalUnit: z
		.enum(['seconds', 'minutes', 'hours', 'days', 'weeks', ''])
		.optional(),
	inviteReminderMaxCount: z.int().optional(),
	inviteReminderEmailTemplateId: z.string().optional(),
	inviteReminderSmsTemplateId: z.string().optional(),
	trustedDeviceExtendOnTrustedLogin: z.boolean().optional(),
});
const responsemanagementv1McpServerDynamicClientRegistration = z.object({
	enabled: z.boolean().nullish(),
	disableApprovedScopesAsDefault: z.boolean().nullish(),
	flowId: z.string().nullish(),
});
const responseCIMDDomainPolicy = z.object({
	domainPattern: z.string(),
	enabled: z.boolean().nullish(),
});
const responseCIMDDomainPolicies = z.object({
	policies: z.array(responseCIMDDomainPolicy).nullish(),
});
const requestmanagementv1McpServerDynamicClientRegistration = z.strictObject({
	enabled: z.boolean().optional(),
	disableApprovedScopesAsDefault: z.boolean().optional(),
	flowId: z.string().optional(),
});
const requestCIMDDomainPolicy = z.strictObject({
	domainPattern: z.string(),
	enabled: z.boolean().optional(),
});
const requestCIMDDomainPolicies = z.strictObject({
	policies: z.array(requestCIMDDomainPolicy).optional(),
});
const requestProjectOIDCSettings = z.strictObject({
	dynamicRegistration:
		requestmanagementv1McpServerDynamicClientRegistration.optional(),
	cimdSettings: z
		.strictObject({
			enabled: z.boolean().optional(),
			domainPolicies: requestCIMDDomainPolicies.optional(),
		})
		.optional(),
	dynamicRegistrationTemplateId: z.string().optional(),
	poppyDomains: z.json().optional(),
	errorRedirectUrl: z.string().optional(),
	inboundAuthorizationResponseIssDisabled: z.boolean().optional(),
	federatedAuthorizationResponseIss: z.boolean().optional(),
});
const requestAgenticGovernanceSettings = z.strictObject({
	configured: z.boolean().optional(),
	autoApproval: z.boolean().optional(),
	suiteDisabled: z.boolean().optional(),
});
const requestSearchField = z.strictObject({
	field: z.string().optional(),
	valArr: z.array(z.string()).optional(),
	valStr: z.string().optional(),
	negative: z.boolean().optional(),
	valType: z.string().optional(),
});
const requestprojectv1SortField = z.strictObject({
	field: z.string(),
	desc: z.boolean().optional(),
});
const requestSearchGovernanceAccessRequestsRequest = z.strictObject({
	limit: z.int().optional(),
	page: z.int().optional(),
	searchFields: z.array(requestSearchField).optional(),
	sort: z.array(requestprojectv1SortField).optional(),
	text: z.string().optional(),
});
const responseGovernanceAccessRequestTarget = z.object({
	name: z.string().nullish(),
	kind: z.string().nullish(),
	targetId: z.string().nullish(),
	scopes: z.array(z.string()).nullish(),
	allScopes: z.boolean().nullish(),
});
const responseGovernanceAccessRequest = z.object({
	id: z.string().nullish(),
	requestorUserId: z.string().nullish(),
	requestorName: z.string().nullish(),
	clientType: z.string().nullish(),
	grantTypes: z.array(z.string()).nullish(),
	targets: z.array(responseGovernanceAccessRequestTarget).nullish(),
	scopes: z.array(z.string()).nullish(),
	justification: z.string().nullish(),
	status: z.string().nullish(),
	resolvedByUserId: z.string().nullish(),
	resolvedByName: z.string().nullish(),
	resolutionNote: z.string().nullish(),
	clientId: z.string().nullish(),
	clientAppId: z.string().nullish(),
	createdTime: z.string().nullish(),
	modifiedTime: z.string().nullish(),
	clientName: z.string().nullish(),
	clientDeleted: z.boolean().nullish(),
});
const requestResolveGovernanceAccessRequestRequest = z.strictObject({
	id: z.string(),
	action: z.string(),
	resolutionNote: z.string().optional(),
});
const requestGovernanceAccessRequestTarget = z.strictObject({
	name: z.string().optional(),
	kind: z.string().optional(),
	targetId: z.string().optional(),
	scopes: z.array(z.string()).optional(),
	allScopes: z.boolean().optional(),
});
const requestCreateGovernanceAccessRequestRequest = z.strictObject({
	requestorUserId: z.string(),
	clientName: z.string().optional(),
	clientType: z.string().optional(),
	grantTypes: z
		.array(z.enum(['authCode', 'clientCredentials', 'jwtBearer', 'ciba']))
		.optional(),
	targets: z.array(requestGovernanceAccessRequestTarget).optional(),
	scopes: z.array(z.string()).optional(),
	justification: z.string().optional(),
});
const requestSearchAgenticIdentitiesRequest = z.strictObject({
	userId: z.string().optional(),
	clientId: z.string().optional(),
	resourceId: z.string().optional(),
	consentId: z.string().optional(),
	page: z.int().optional(),
	limit: z.int().optional(),
});
const responseThirdPartyApplicationConsent = z.object({
	id: z.string(),
	appId: z.string(),
	userId: z.string().nullish(),
	scopes: z.array(z.string()).nullish(),
	grantedBy: z.string().nullish(),
	createdTime: z.int().nullish(),
	tenantId: z.string().nullish(),
	ExpireTime: z.int().nullish(),
	modifiedTime: z.int().nullish(),
	authMethod: z.string().nullish(),
	blocked: z.boolean().nullish(),
});
const responseAgenticIdentity = z.object({
	consent: responseThirdPartyApplicationConsent.nullish(),
	agentName: z.string().nullish(),
	resourceId: z.string().nullish(),
	clientId: z.string().nullish(),
	createdBy: z.string().nullish(),
	resourceIds: z.array(z.string()).nullish(),
});
const requestRevokeAgenticIdentitiesRequest = z.strictObject({
	userId: z.string().optional(),
	clientId: z.string().optional(),
	resourceId: z.string().optional(),
	consentId: z.string().optional(),
});
const requestSearchAuditRequest = z.strictObject({
	from: z.string().optional(),
	to: z.string().optional(),
	userIds: z.array(z.string()).optional(),
	actions: z.array(z.string()).optional(),
	devices: z.array(z.string()).optional(),
	methods: z.array(z.string()).optional(),
	geos: z.array(z.string()).optional(),
	remoteAddresses: z.array(z.string()).optional(),
	externalIds: z.array(z.string()).optional(),
	tenants: z.array(z.string()).optional(),
	noTenants: z.boolean().optional(),
	text: z.string().optional(),
	excludedActions: z.array(z.string()).optional(),
	actorIds: z.array(z.string()).optional(),
	size: z.int().optional(),
	page: z.int().optional(),
	searchFields: z.array(requestSearchField).optional(),
	oldestFirst: z.boolean().optional(),
	loginIdsContain: z.array(z.string()).optional(),
	loginIdsNotContain: z.array(z.string()).optional(),
	excludedExternalIds: z.array(z.string()).optional(),
	auditTypes: z.array(z.enum(['info', 'warn', 'error', ''])).optional(),
	levels: z.array(z.enum(['company', 'project', ''])).optional(),
});
const responseAudit = z.object({
	ID: z.string().nullish(),
	projectId: z.string().nullish(),
	userId: z.string().nullish(),
	action: z.string().nullish(),
	occurred: z.string().nullish(),
	device: z.string().nullish(),
	method: z.string().nullish(),
	geo: z.string().nullish(),
	remoteAddress: z.string().nullish(),
	externalIds: z.array(z.string()).nullish(),
	tenants: z.array(z.string()).nullish(),
	data: z.record(z.string(), z.json()).nullish(),
	type: z.string().nullish(),
	actorId: z.string().nullish(),
});
const requestCreateAuditRequest = z.strictObject({
	userId: z.string().optional(),
	action: z.string(),
	tenantId: z.string(),
	type: z.enum(['info', 'warn', 'error']),
	actorId: z.string(),
	data: z.record(z.string(), z.json()).optional(),
});
const requestSearchAnalyticsRequest = z.strictObject({
	from: z.string().optional(),
	to: z.string().optional(),
	actions: z.array(z.string()).optional(),
	devices: z.array(z.string()).optional(),
	methods: z.array(z.string()).optional(),
	geos: z.array(z.string()).optional(),
	tenants: z.array(z.string()).optional(),
	groupByAction: z.boolean().optional(),
	groupByDevice: z.boolean().optional(),
	groupByMethod: z.boolean().optional(),
	groupByGeo: z.boolean().optional(),
	groupByTenant: z.boolean().optional(),
	groupByCreated: z.enum(['h', 'd', 'w', 'm', 'q', '']).optional(),
	excludedActions: z.array(z.string()).optional(),
	groupByReferrer: z.boolean().optional(),
});
const responseAnalytic = z.object({
	projectId: z.string().nullish(),
	action: z.string().nullish(),
	created: z.string().nullish(),
	device: z.string().nullish(),
	method: z.string().nullish(),
	geo: z.string().nullish(),
	tenant: z.string().nullish(),
	cnt: z.string().nullish(),
	referrer: z.string().nullish(),
});
const responseUserTenants = z.object({
	tenantId: z.string().nullish(),
	roleNames: z.array(z.string()).nullish(),
	tenantName: z.string().nullish(),
	permissions: z.array(z.string()).nullish(),
	roleIds: z.array(z.string()).nullish(),
	customAttributes: z.record(z.string(), z.string()).nullish(),
});
const responseUserFamilies = z.object({
	familyId: z.string().nullish(),
	roleNames: z.array(z.string()).nullish(),
	permissions: z.array(z.string()).nullish(),
	familyScopedAttributes: z.record(z.string(), z.json()).nullish(),
});
const responseResponseUser = z.object({
	loginIds: z.array(z.string()).nullish(),
	userId: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	verifiedEmail: z.boolean().nullish(),
	verifiedPhone: z.boolean().nullish(),
	roleNames: z.array(z.string()).nullish(),
	userTenants: z.array(responseUserTenants).nullish(),
	status: z.string().nullish(),
	externalIds: z.array(z.string()).nullish(),
	picture: z.string().nullish(),
	test: z.boolean().nullish(),
	customAttributes: z.record(z.string(), z.string()).nullish(),
	createdTime: z.int().nullish(),
	TOTP: z.boolean().nullish(),
	SAML: z.boolean().nullish(),
	OAuth: z.record(z.string(), z.boolean()).nullish(),
	webauthn: z.boolean().nullish(),
	ssoAppIds: z.array(z.string()).nullish(),
	givenName: z.string().nullish(),
	middleName: z.string().nullish(),
	familyName: z.string().nullish(),
	SCIM: z.boolean().nullish(),
	push: z.boolean().nullish(),
	permissions: z.array(z.string()).nullish(),
	OIDC: z.boolean().nullish(),
	consentExpiration: z.int().nullish(),
	recoveryEmail: z.string().nullish(),
	verifiedRecoveryEmail: z.boolean().nullish(),
	recoveryPhone: z.string().nullish(),
	verifiedRecoveryPhone: z.boolean().nullish(),
	modifiedTime: z.int().nullish(),
	roleIds: z.array(z.string()).nullish(),
	dependent: z.boolean().nullish(),
	userFamilies: z.array(responseUserFamilies).nullish(),
	lockReason: z.string().nullish(),
	tempLockExpiration: z.int().nullish(),
	scimTenantId: z.string().nullish(),
	samlTenantId: z.string().nullish(),
	oidcTenantId: z.string().nullish(),
	consentTenantId: z.string().nullish(),
	lastLoginTime: z.int().nullish(),
});
const responseCustomAttributeOption = z.object({
	value: z.string().nullish(),
	label: z.string().nullish(),
});
const responsecustomattributesv1CustomAttribute = z.object({
	name: z.string(),
	type: z.int(),
	options: z.array(responseCustomAttributeOption).nullish(),
	displayName: z.string().nullish(),
	defaultValue: z.object({ '@type': z.string().nullish() }).nullish(),
	viewPermissions: z.array(z.string()).nullish(),
	editPermissions: z.array(z.string()).nullish(),
	tenantLevel: z.boolean().nullish(),
});
const requestCustomAttributeOption = z.strictObject({
	value: z.string().optional(),
	label: z.string().optional(),
});
const requestCustomAttributeDefinition = z.strictObject({
	name: z.string(),
	type: z.int(),
	options: z.array(requestCustomAttributeOption).optional(),
	displayName: z.string().optional(),
	viewPermissions: z.array(z.string()).optional(),
	editPermissions: z.array(z.string()).optional(),
	defaultValue: z.json().optional(),
	tenantLevel: z.boolean().optional(),
});
const requestCreateCustomAttributesRequest = z.strictObject({
	attributes: z.array(requestCustomAttributeDefinition).optional(),
});
const requestLoadUsersRequest = z.strictObject({
	userIds: z.array(z.string()).optional(),
	includeInvalidUsers: z.boolean().optional(),
});
const requestDeleteCustomAttributesRequest = z.strictObject({
	names: z.array(z.string()).optional(),
});
const requestmanagementv1SortField = z.strictObject({
	field: z.string(),
	desc: z.boolean().optional(),
});
const requestStringArray = z.strictObject({
	values: z.array(z.string()).optional(),
	and: z.boolean().optional(),
});
const requestSearchUsersRequest = z.strictObject({
	loginId: z.string().optional(),
	tenantIds: z.array(z.string()).optional(),
	roleNames: z.array(z.string()).optional(),
	limit: z.int().optional(),
	text: z.string().optional(),
	page: z.int().optional(),
	ssoOnly: z.boolean().optional(),
	withTestUser: z.boolean().optional(),
	testUsersOnly: z.boolean().optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
	statuses: z
		.array(z.enum(['enabled', 'disabled', 'invited', 'expired']))
		.optional(),
	emails: z.array(z.string()).optional(),
	phones: z.array(z.string()).optional(),
	ssoAppIds: z.array(z.string()).optional(),
	sort: z.array(requestmanagementv1SortField).optional(),
	loginIds: z.array(z.string()).optional(),
	fromCreatedTime: z.string().optional(),
	toCreatedTime: z.string().optional(),
	fromModifiedTime: z.string().optional(),
	toModifiedTime: z.string().optional(),
	userIds: z.array(z.string()).optional(),
	scimOnly: z.boolean().optional(),
	tenantRoleIds: z.record(z.string(), requestStringArray).optional(),
	tenantRoleNames: z.record(z.string(), requestStringArray).optional(),
	includeSubTenants: z.boolean().optional(),
	password: z.boolean().optional(),
	totp: z.boolean().optional(),
	webauthn: z.boolean().optional(),
	scim: z.boolean().optional(),
	verifiedEmail: z.boolean().optional(),
	verifiedPhone: z.boolean().optional(),
	offset: z.int().optional(),
	recoveryEmails: z.array(z.string()).optional(),
	recoveryPhones: z.array(z.string()).optional(),
	verifiedRecoveryEmail: z.boolean().optional(),
	verifiedRecoveryPhone: z.boolean().optional(),
	fromLastLoginTime: z.string().optional(),
	toLastLoginTime: z.string().optional(),
	familyIds: z.array(z.string()).optional(),
	dependent: z.boolean().optional(),
	lockReasons: z
		.array(z.enum(['password', 'totp', 'recovery_codes', 'security_questions']))
		.optional(),
	tempLockReasons: z
		.array(z.enum(['password', 'recovery_codes', 'security_questions']))
		.optional(),
});
const requestmanagementv1AssociatedTenant = z.strictObject({
	tenantId: z.string(),
	roleNames: z.array(z.json()).optional(),
	customAttributes: z.record(z.string(), z.json()).optional(),
});
const requestAssociatedFamily = z.strictObject({
	familyId: z.string(),
	roleNames: z.array(z.json()).optional(),
	familyScopedAttributes: z.record(z.string(), z.json()).optional(),
});
const requestPatchUserRequest = z.strictObject({
	loginId: z.string().optional(),
	email: z.string().optional(),
	phone: z.string().optional(),
	verifiedEmail: z.boolean().optional(),
	verifiedPhone: z.boolean().optional(),
	name: z.string().optional(),
	roleNames: z.array(z.string()).optional(),
	status: z.string().optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
	picture: z.string().optional(),
	givenName: z.string().optional(),
	middleName: z.string().optional(),
	familyName: z.string().optional(),
	ssoAppIds: z.array(z.string()).optional(),
	additionalIdentifiers: z.array(z.string()).optional(),
	recoveryEmail: z.string().optional(),
	recoveryPhone: z.string().optional(),
	verifiedRecoveryEmail: z.boolean().optional(),
	verifiedRecoveryPhone: z.boolean().optional(),
	sessionClassification: z.string().optional(),
	strict: z.boolean().optional(),
	userTenantsList: z
		.strictObject({
			items: z.array(requestmanagementv1AssociatedTenant).optional(),
		})
		.optional(),
	familyAssociationsList: z
		.strictObject({ items: z.array(requestAssociatedFamily).optional() })
		.optional(),
	tenantCustomAttributes: z
		.record(z.string(), z.record(z.string(), z.json()))
		.optional(),
});
const requestPatchUserBatchRequest = z.strictObject({
	users: z.array(requestPatchUserRequest).optional(),
	strict: z.boolean().optional(),
});
const responsePatchUserBatchFailureResponse = z.object({
	failure: z.string().nullish(),
	user: responseResponseUser.nullish(),
});
const requestPasswordImportFirebase = z.strictObject({
	hash: z.string(),
	salt: z.string(),
	saltSeparator: z.string(),
	signerKey: z.string(),
	memory: z.int(),
	rounds: z.int(),
});
const requestPasswordImportPbkdf2 = z.strictObject({
	hash: z.string(),
	salt: z.string(),
	iterations: z.int(),
	type: z.enum(['sha1', 'sha256', 'sha512']),
});
const requestPasswordImportPhpass = z.strictObject({
	hash: z.string(),
	salt: z.string(),
	iterations: z.int(),
	type: z.enum(['md5', 'sha512']),
});
const requestPasswordImportArgon2 = z.strictObject({
	hash: z.string(),
	salt: z.string(),
	iterations: z.int(),
	memory: z.int(),
	threads: z.int(),
	type: z.enum(['argon2id', 'argon2i', '']).optional(),
});
const requestPasswordImportSha = z.strictObject({
	hash: z.string(),
	type: z.enum(['sha1', 'sha256', 'sha512']),
	salt: z.string().optional(),
	saltPosition: z.enum(['prefix', 'suffix', '']).optional(),
});
const requestPasswordImport = z.strictObject({
	bcrypt: z.strictObject({ hash: z.string() }).optional(),
	django: z.strictObject({ hash: z.string() }).optional(),
	firebase: requestPasswordImportFirebase.optional(),
	pbkdf2: requestPasswordImportPbkdf2.optional(),
	phpass: requestPasswordImportPhpass.optional(),
	md5: z.strictObject({ hash: z.string() }).optional(),
	bach: z.strictObject({ hash: z.string(), key: z.string() }).optional(),
	argon2: requestPasswordImportArgon2.optional(),
	sha: requestPasswordImportSha.optional(),
	buddyauth: z.strictObject({ hash: z.string() }).optional(),
});
const requestCreateUserRequest = z.strictObject({
	loginId: z.string(),
	email: z.string().optional(),
	phone: z.string().optional(),
	verifiedEmail: z.boolean().optional(),
	verifiedPhone: z.boolean().optional(),
	name: z.string().optional(),
	roleNames: z.array(z.string()).optional(),
	userTenants: z.array(requestmanagementv1AssociatedTenant).optional(),
	invite: z.boolean().optional(),
	test: z.boolean().optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
	picture: z.string().optional(),
	sendMail: z.boolean().optional(),
	sendSMS: z.boolean().optional(),
	additionalIdentifiers: z.array(z.string()).optional(),
	inviteUrl: z.string().optional(),
	password: z.string().optional(),
	hashedPassword: requestPasswordImport.optional(),
	givenName: z.string().optional(),
	middleName: z.string().optional(),
	familyName: z.string().optional(),
	ssoAppIds: z.array(z.string()).optional(),
	templateOptions: z.record(z.string(), z.string()).optional(),
	status: z.enum(['enabled', 'disabled', 'invited', 'expired']).optional(),
	recoveryEmail: z.string().optional(),
	recoveryPhone: z.string().optional(),
	verifiedRecoveryEmail: z.boolean().optional(),
	verifiedRecoveryPhone: z.boolean().optional(),
	locale: z.string().optional(),
	familyAssociations: z.array(requestAssociatedFamily).optional(),
	strict: z.boolean().optional(),
});
const requestCreateUsers = z.strictObject({
	loginId: z.string(),
	email: z.string().optional(),
	phone: z.string().optional(),
	verifiedEmail: z.boolean().optional(),
	verifiedPhone: z.boolean().optional(),
	name: z.string().optional(),
	roleNames: z.array(z.string()).optional(),
	userTenants: z.array(requestmanagementv1AssociatedTenant).optional(),
	test: z.boolean().optional(),
	picture: z.string().optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
	additionalIdentifiers: z.array(z.string()).optional(),
	givenName: z.string().optional(),
	middleName: z.string().optional(),
	familyName: z.string().optional(),
	ssoAppIds: z.array(z.string()).optional(),
	seed: z.string().optional(),
	status: z.enum(['enabled', 'disabled', 'invited', 'expired']).optional(),
	createdTime: z.int().optional(),
	recoveryEmail: z.string().optional(),
	recoveryPhone: z.string().optional(),
	verifiedRecoveryEmail: z.boolean().optional(),
	verifiedRecoveryPhone: z.boolean().optional(),
	familyAssociations: z.array(requestAssociatedFamily).optional(),
	strict: z.boolean().optional(),
});
const requestCreateUsersRequest = z.strictObject({
	users: z.array(requestCreateUsers).optional(),
	invite: z.boolean().optional(),
	sendMail: z.boolean().optional(),
	sendSMS: z.boolean().optional(),
	inviteUrl: z.string().optional(),
	templateOptions: z.record(z.string(), z.string()).optional(),
	locale: z.string().optional(),
	strict: z.boolean().optional(),
});
const responseCreateUsersFailureResponse = z.object({
	failure: z.string().nullish(),
	user: responseResponseUser.nullish(),
});
const requestUpdateUserRequest = z.strictObject({
	loginId: z.string().optional(),
	email: z.string().optional(),
	phone: z.string().optional(),
	verifiedEmail: z.boolean().optional(),
	verifiedPhone: z.boolean().optional(),
	name: z.string().optional(),
	roleNames: z.array(z.string()).optional(),
	userTenants: z.array(requestmanagementv1AssociatedTenant).optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
	picture: z.string().optional(),
	additionalIdentifiers: z.array(z.string()).optional(),
	givenName: z.string().optional(),
	middleName: z.string().optional(),
	familyName: z.string().optional(),
	ssoAppIds: z.array(z.string()).optional(),
	status: z.enum(['enabled', 'disabled', 'invited', 'expired', '']).optional(),
	recoveryEmail: z.string().optional(),
	recoveryPhone: z.string().optional(),
	verifiedRecoveryEmail: z.boolean().optional(),
	verifiedRecoveryPhone: z.boolean().optional(),
	familyAssociations: z.array(requestAssociatedFamily).optional(),
	sessionClassification: z.string().optional(),
	strict: z.boolean().optional(),
});
const requestUpdateUserRecoveryEmailRequest = z.strictObject({
	loginId: z.string().optional(),
	recoveryEmail: z.string().optional(),
	verified: z.boolean().optional(),
});
const requestUpdateUserRecoveryPhoneRequest = z.strictObject({
	loginId: z.string().optional(),
	recoveryPhone: z.string().optional(),
	verified: z.boolean().optional(),
});
const requestUpdateUserStatusRequest = z.strictObject({
	loginId: z.string().optional(),
	status: z.enum(['enabled', 'disabled', 'invited', 'expired']),
});
const requestUpdateUserEmailRequest = z.strictObject({
	loginId: z.string().optional(),
	email: z.string().optional(),
	verified: z.boolean().optional(),
	failOnConflict: z.boolean().optional(),
});
const requestUpdateUserLoginIDRequest = z.strictObject({
	loginId: z.string(),
	newLoginId: z.string().optional(),
});
const requestUpdateUserPhoneRequest = z.strictObject({
	loginId: z.string().optional(),
	phone: z.string().optional(),
	verified: z.boolean().optional(),
	failOnConflict: z.boolean().optional(),
});
const requestUpdateUserDisplayNameRequest = z.strictObject({
	loginId: z.string().optional(),
	name: z.string().optional(),
	givenName: z.string().optional(),
	middleName: z.string().optional(),
	familyName: z.string().optional(),
});
const requestUpdateUserRolesRequest = z.strictObject({
	loginId: z.string().optional(),
	tenantId: z.string().optional(),
	roleNames: z.array(z.string()).optional(),
});
const requestUpdateUserPictureRequest = z.strictObject({
	loginId: z.string(),
	picture: z.string().optional(),
});
const requestUpdateUserCustomAttributeRequest = z.strictObject({
	loginId: z.string(),
	attributeKey: z.string(),
	attributeValue: z.json().optional(),
	strict: z.boolean().optional(),
	tenantId: z.string().optional(),
});
const requestUsersAuthHistoryRequest = z.strictObject({
	userIds: z.array(z.string()).optional(),
});
const responseUserAuthHistory = z.object({
	userId: z.string().nullish(),
	loginTime: z.int().nullish(),
	city: z.string().nullish(),
	country: z.string().nullish(),
	ip: z.string().nullish(),
	selectedTenant: z.string().nullish(),
});
const requestListTrustedDevicesForUsersRequest = z.strictObject({
	identifiers: z.array(z.string()).optional(),
});
const responseTrustedDevice = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	deviceType: z.string().nullish(),
	userId: z.string().nullish(),
	lastLoginTime: z.string().nullish(),
	expirationTime: z.string().nullish(),
	lastLocation: z.string().nullish(),
});
const requestRemoveUserPasskeyRequest = z.strictObject({
	loginId: z.string(),
	credentialId: z.string(),
});
const responseUserPasskey = z.object({
	id: z.string().nullish(),
	rpId: z.string().nullish(),
	kind: z.string().nullish(),
	displayName: z.string().nullish(),
	createdTime: z.int().nullish(),
});
const requestUpdateUserRemoveTrustedDevicesRequest = z.strictObject({
	loginId: z.string().optional(),
	deviceIds: z.array(z.string()).optional(),
});
const requestUpdateUserAddFamiliesRequest = z.strictObject({
	loginId: z.string().optional(),
	familyAssociations: z.array(requestAssociatedFamily),
});
const requestUsersLogoutRequest = z.strictObject({
	identifiers: z.array(z.string()),
	sessionTypes: z.array(z.string()).optional(),
});
const requestUpdateUserRemoveFamiliesRequest = z.strictObject({
	loginId: z.string().optional(),
	familyIds: z.array(z.string()),
});
const requestUpdateUserTenantRequest = z.strictObject({
	loginId: z.string().optional(),
	tenantId: z.string(),
});
const requestSessionsLogoutRequest = z.strictObject({
	sessionsCreatedAfter: z.string().optional(),
	sessionsCreatedBefore: z.string().optional(),
	sessionTypes: z.array(z.string()).optional(),
});
const responseSessionsLogoutResponse = z.object({
	after: z.string().nullish(),
	before: z.string().nullish(),
	sessionTypes: z.array(z.string()).nullish(),
	id: z.string().nullish(),
	createdTime: z.string().nullish(),
	createdBy: z.string().nullish(),
	expireTime: z.string().nullish(),
});
const requestUserSessionLogoutRequest = z.strictObject({
	loginId: z.string().optional(),
	userId: z.string().optional(),
	sessionId: z.string(),
});
const requestUpdateUserSSOAppsRequest = z.strictObject({
	loginId: z.string().optional(),
	ssoAppIds: z.array(z.string()).optional(),
});
const requestUserLogoutRequest = z.strictObject({
	loginId: z.string().optional(),
	userId: z.string().optional(),
	sessionTypes: z.array(z.string()).optional(),
});
const requestRemoveUserPasskeysRequest = z.strictObject({
	loginId: z.string(),
	credentialId: z.string().optional(),
});
const requestDeleteUserRequest = z.strictObject({
	loginId: z.string().optional(),
	userId: z.string().optional(),
});
const requestDeleteUsersRequest = z.strictObject({
	userIds: z.array(z.string()).optional(),
});
const requestmanagementv1CustomAttribute = z.strictObject({
	name: z.string(),
	displayName: z.string(),
	type: z.enum([
		'string',
		'number',
		'boolean',
		'singleselect',
		'multiselect',
		'date',
		'monthday',
	]),
	options: z.json().optional(),
	viewPermissions: z.json().optional(),
	editPermissions: z.json().optional(),
	tenantLevel: z.boolean().optional(),
});
const requestCreateFamilyRequest = z.strictObject({
	name: z.string(),
	customAttributes: z.record(z.string(), z.string()).optional(),
	photo: z.string().optional(),
	disabled: z.boolean().optional(),
	familyId: z.string().optional(),
});
const responseFamily = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	customAttributes: z.record(z.string(), z.string()).nullish(),
	disabled: z.boolean().nullish(),
	photo: z.string().nullish(),
	createdTime: z.int().nullish(),
});
const requestCreateFamilyDependentRequest = z.strictObject({
	familyId: z.string(),
	loginId: z.string().optional(),
	name: z.string().optional(),
	email: z.string().optional(),
	phone: z.string().optional(),
	givenName: z.string().optional(),
	middleName: z.string().optional(),
	familyName: z.string().optional(),
	picture: z.string().optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
	familyScopedAttributes: z
		.record(z.string(), z.record(z.string(), z.json()))
		.optional(),
});
const requestSearchFamiliesRequest = z.strictObject({
	familyIds: z.array(z.string()).optional(),
	freeText: z.string().optional(),
	familyNames: z.array(z.string()).optional(),
	page: z.int().optional(),
	size: z.int().optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
});
const requestSetFamilySettingsRequest = z.strictObject({
	enabled: z.boolean().optional(),
	maxFamilyMembers: z.int().optional(),
	allowMultipleFamiliesUsers: z.boolean().optional(),
});
const requestUpdateFamilyRequest = z.strictObject({
	id: z.string(),
	name: z.string().optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
	photo: z.string().optional(),
	disabled: z.boolean().optional(),
});
const responseSaveSchemaDryDeletes = z.object({
	hasDeletes: z.boolean().nullish(),
	relations: z.array(z.string()).nullish(),
	types: z.array(z.string()).nullish(),
	deletedTupleCount: z.int().nullish(),
	tupleCountCapped: z.boolean().nullish(),
});
const requestConnector = z.strictObject({
	id: z.string().optional(),
	name: z.string(),
	type: z.string(),
	status: z.enum(['enabled', 'disabled', '']).optional(),
	description: z.string().optional(),
	configuration: z.record(z.string(), z.json()).optional(),
});
const responseConnector = z.object({
	id: z.string().nullish(),
	name: z.string(),
	type: z.string(),
	status: z.enum(['enabled', 'disabled', '']).nullish(),
	description: z.string().nullish(),
	configuration: z.record(z.string(), z.json()).nullish(),
});
const responseDescoperAttributes = z.object({
	displayName: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
});
const responseDescoperTagRole = z.object({
	tags: z.array(z.string()).nullish(),
	role: z.enum(['admin', 'developer', 'support', 'auditor']),
});
const responseDescoperProjectRole = z.object({
	projectIds: z.array(z.string()).nullish(),
	role: z.enum(['admin', 'developer', 'support', 'auditor']),
});
const responseDescoperCustomProjectRole = z.object({
	role: z.string(),
	projectIds: z.array(z.json()),
});
const responseDescoperRBAC = z.object({
	isCompanyAdmin: z.boolean().nullish(),
	tags: z.array(responseDescoperTagRole).nullish(),
	projects: z.array(responseDescoperProjectRole).nullish(),
	customRoles: z
		.object({
			projects: z.array(responseDescoperCustomProjectRole).nullish(),
			tags: z
				.array(z.object({ role: z.string(), tags: z.array(z.json()) }))
				.nullish(),
		})
		.nullish(),
});
const responseDescoper = z.object({
	id: z.string().nullish(),
	attributes: responseDescoperAttributes,
	rbac: responseDescoperRBAC,
	status: z.enum(['enabled', 'disabled', 'invited', 'expired']),
	loginIDs: z.array(z.string()).nullish(),
});
const requestDescoperAttributes = z.strictObject({
	displayName: z.string().optional(),
	email: z.string().optional(),
	phone: z.string().optional(),
});
const requestDescoperTagRole = z.strictObject({
	tags: z.array(z.json()).optional(),
	role: z.enum(['admin', 'developer', 'support', 'auditor']),
});
const requestDescoperProjectRole = z.strictObject({
	projectIds: z.array(z.json()).optional(),
	role: z.enum(['admin', 'developer', 'support', 'auditor']),
});
const requestDescoperRBAC = z.strictObject({
	isCompanyAdmin: z.boolean().optional(),
	tags: z.array(requestDescoperTagRole).optional(),
	projects: z.array(requestDescoperProjectRole).optional(),
	customRoles: z
		.strictObject({
			projects: z
				.array(z.strictObject({ role: z.json(), projectIds: z.json() }))
				.optional(),
			tags: z
				.array(z.strictObject({ role: z.json(), tags: z.json() }))
				.optional(),
		})
		.optional(),
});
const requestDescoperCreate = z.strictObject({
	loginId: z.string(),
	attributes: requestDescoperAttributes.optional(),
	sendInvite: z.boolean().optional(),
	rbac: requestDescoperRBAC,
});
const requestCreateDescopersRequest = z.strictObject({
	descopers: z.array(requestDescoperCreate),
});
const requestUpdateDescoperRequest = z.strictObject({
	id: z.string(),
	attributes: z
		.strictObject({
			displayName: z.string().optional(),
			email: z.string().optional(),
			phone: z.string().optional(),
		})
		.optional(),
	rbac: requestDescoperRBAC.optional(),
});
const responseDescoperRoleInfo = z.object({
	name: z.string().nullish(),
	permissionGroups: z.array(z.string()).nullish(),
	permissions: z.array(z.string()).nullish(),
	builtIn: z.boolean().nullish(),
});
const responseDescoperPermissionGroup = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	permissions: z.array(z.string()).nullish(),
});
const requestCreateDescoperRoleRequest = z.strictObject({
	name: z.string(),
	permissionGroups: z.array(z.string()),
});
const requestUpdateDescoperRoleRequest = z.strictObject({
	name: z.string(),
	permissionGroups: z.array(z.string()),
});
const responseEngine = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	createdTime: z.int().nullish(),
});
const requestTuple = z.strictObject({
	resource: z.string(),
	resourceType: z.string(),
	relation: z.string(),
	target: z.string(),
	targetType: z.string().optional(),
});
const requestCheckTuple = z.strictObject({
	tuple: requestTuple,
	context: z.record(z.string(), z.json()).optional(),
});
const requestCheckRequest = z.strictObject({
	tuples: z.array(requestTuple).optional(),
	context: z.record(z.string(), z.json()).optional(),
	checkTuples: z.array(requestCheckTuple).optional(),
	listConditions: z.boolean().optional(),
});
const responseTuple = z.object({
	resource: z.string(),
	resourceType: z.string(),
	relation: z.string(),
	target: z.string(),
	targetType: z.string().nullish(),
});
const responseCheckResponseInfo = z.object({
	direct: z.boolean().nullish(),
	conditional: z.boolean().nullish(),
	missingContext: z.array(z.string()).nullish(),
	conditionalErr: z.string().nullish(),
	error: z
		.object({ status: z.int().nullish(), message: z.string().nullish() })
		.nullish(),
	factUsed: z.boolean().nullish(),
	trueConditions: z.array(z.int()).nullish(),
	falseConditions: z.array(z.int()).nullish(),
});
const responseCheckResponseTuple = z.object({
	allowed: z.boolean().nullish(),
	tuple: responseTuple.nullish(),
	info: responseCheckResponseInfo.nullish(),
});
const requestMappableResourceQuery = z.strictObject({
	type: z.string().optional(),
	queries: z.array(z.string()).optional(),
});
const requestSearchFGAMappableResourcesRequest = z.strictObject({
	tenantId: z.string(),
	resourcesQueries: z.array(requestMappableResourceQuery).optional(),
	resourcesLimit: z.string().optional(),
});
const responseMappableResource = z.object({
	resource: z.string().nullish(),
	displayName: z.string().nullish(),
});
const responseMappableResources = z.object({
	type: z.string().nullish(),
	resources: z.array(responseMappableResource).nullish(),
});
const requestAuthZenSubject = z.strictObject({
	type: z.string(),
	id: z.string().optional(),
});
const requestAuthZenResource = z.strictObject({
	type: z.string(),
	id: z.string().optional(),
});
const requestAuthZenEvaluationRequest = z.strictObject({
	subject: requestAuthZenSubject,
	resource: requestAuthZenResource,
	action: z.strictObject({ name: z.string() }),
	context: z.record(z.string(), z.json()).optional(),
});
const responseRelationDefinition = z.object({
	name: z.string(),
	complexDefinition: z
		.object({
			nType: z.json(),
			children: z.json().nullish(),
			expression: z.json().nullish(),
		})
		.nullish(),
});
const responseNamespace = z.object({
	name: z.string(),
	relationDefinitions: z.array(responseRelationDefinition).nullish(),
});
const responseCondition = z.object({
	name: z.string(),
	params: z.array(z.object({ name: z.string(), type: z.string() })).nullish(),
	expression: z.string().nullish(),
	builtin: z.boolean().nullish(),
	checkedExpr: z.string().nullish(),
	id: z.int().nullish(),
});
const responseSchema = z.object({
	namespaces: z.array(responseNamespace).nullish(),
	name: z.string().nullish(),
	conditions: z.array(responseCondition).nullish(),
});
const requestAuthZenEvaluationItem = z.strictObject({
	subject: requestAuthZenSubject.optional(),
	resource: requestAuthZenResource.optional(),
	action: z.strictObject({ name: z.string() }).optional(),
	context: z.record(z.string(), z.json()).optional(),
});
const requestAuthZenEvaluationsOptions = z.strictObject({
	evaluations_semantic: z.string().optional(),
});
const requestAuthZenEvaluationsRequest = z.strictObject({
	subject: z
		.strictObject({ type: z.string(), id: z.string().optional() })
		.optional(),
	resource: requestAuthZenResource.optional(),
	action: z.strictObject({ name: z.string() }).optional(),
	context: z.record(z.string(), z.json()).optional(),
	evaluations: z.array(requestAuthZenEvaluationItem).optional(),
	options: requestAuthZenEvaluationsOptions.optional(),
});
const responseAuthZenEvaluationResponse = z.object({
	decision: z.boolean().nullish(),
	context: z.record(z.string(), z.json()).nullish(),
});
const requestAuthZenSubjectSearchRequest = z.strictObject({
	subject: z.strictObject({ type: z.string(), id: z.string().optional() }),
	action: z.strictObject({ name: z.string() }),
	resource: requestAuthZenResource,
	context: z.record(z.string(), z.json()).optional(),
});
const requestAuthZenResourceSearchRequest = z.strictObject({
	subject: requestAuthZenSubject,
	action: z.strictObject({ name: z.string() }),
	resource: z.strictObject({ type: z.string(), id: z.string().optional() }),
	context: z.record(z.string(), z.json()).optional(),
});
const requestAuthZenActionSearchRequest = z.strictObject({
	subject: requestAuthZenSubject,
	resource: requestAuthZenResource,
	context: z.record(z.string(), z.json()).optional(),
});
const requestResourceIdentifier = z.strictObject({
	resourceId: z.string(),
	resourceType: z.string(),
});
const requestLoadResourcesDetailsRequest = z.strictObject({
	resourceIdentifiers: z.array(requestResourceIdentifier),
});
const responseResourceDetails = z.object({
	resourceId: z.string(),
	resourceType: z.string(),
	displayName: z.string(),
});
const responseBackup = z.object({
	id: z.string().nullish(),
	projectId: z.string().nullish(),
	status: z.string().nullish(),
	schemaVersion: z.int().nullish(),
	tupleCount: z.int().nullish(),
	createdAt: z.int().nullish(),
	completedAt: z.int().nullish(),
	errorMessage: z.string().nullish(),
});
const responseWidget = z.object({
	widgetId: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	disabled: z.boolean().nullish(),
	requiredPermissions: z.array(z.string()).nullish(),
});
const responseFilterCondition = z.object({
	key: z.string().nullish(),
	value: z.array(z.string()).nullish(),
	operator: z.string().nullish(),
	type: z.string().nullish(),
	valueStr: z.string().nullish(),
});
const responseExportedWidgetTranslation = z.object({
	enabled: z.boolean().nullish(),
	connectorId: z.string().nullish(),
	sourceLanguage: z.string().nullish(),
	targetLanguages: z.array(z.string()).nullish(),
});
const responseExportedWidgetMetadata = z.object({
	name: z.string(),
	description: z.string().nullish(),
	type: z.string().nullish(),
	components: z.array(z.string()).nullish(),
	columns: z.array(z.string()).nullish(),
	flowsIds: z.array(z.string()).nullish(),
	allowSubTenants: z.boolean().nullish(),
	eventActions: z.array(z.string()).nullish(),
	editMultiTenantUsers: z.boolean().nullish(),
	forAppUsers: z.boolean().nullish(),
	forTenantUsers: z.boolean().nullish(),
	eventExcludeFields: z.array(z.string()).nullish(),
	eventFilter: z.array(responseFilterCondition).nullish(),
	translation: responseExportedWidgetTranslation.nullish(),
	requiredPermissions: z.array(z.string()).nullish(),
	ssoAppIds: z.array(z.string()).nullish(),
	flowTarget: z.enum(['', 'modal', 'popup']).nullish(),
});
const responseInteraction = z.object({
	id: z.string().nullish(),
	type: z.string().nullish(),
	label: z.string().nullish(),
	icon: z.string().nullish(),
	subType: z.string().nullish(),
});
const responseExportedWidgetScreen = z.object({
	screenId: z.string(),
	interactions: z.array(responseInteraction).nullish(),
	contents: z.record(z.string(), z.json()),
	componentsConditions: z
		.object({ values: z.array(z.json()).nullish() })
		.nullish(),
});
const responseExportedFlowTranslation = z.object({
	enabled: z.boolean().nullish(),
	connectorId: z.string().nullish(),
	sourceLanguage: z.string().nullish(),
	targetLanguages: z.array(z.string()).nullish(),
});
const responseManagementConfigTriggers = z.object({
	enabled: z.boolean().nullish(),
	triggerType: z.enum(['schedule', 'event', '']).nullish(),
	eventTriggers: z
		.object({ triggeringEventTypes: z.json().nullish() })
		.nullish(),
	scheduleTriggers: z
		.object({
			type: z.json().nullish(),
			interval: z.json().nullish(),
			intervalUnit: z.json().nullish(),
			startTime: z.json().nullish(),
		})
		.nullish(),
});
const responseManagementConfig = z.object({
	triggers: responseManagementConfigTriggers.nullish(),
});
const responseExportedFlowMetadata = z.object({
	name: z.string(),
	description: z.string().nullish(),
	componentsVersion: z.string().nullish(),
	disabled: z.boolean().nullish(),
	fingerprint: z.boolean().nullish(),
	widget: z.boolean().nullish(),
	translation: responseExportedFlowTranslation.nullish(),
	sharedInteractions: z.array(responseInteraction).nullish(),
	management: z.boolean().nullish(),
	managementConfig: responseManagementConfig.nullish(),
	clientValidationTracking: z.boolean().nullish(),
	autoAuditOptIn: z.boolean().nullish(),
});
const responseExportedScreen = z.object({
	screenId: z.string().nullish(),
	interactions: z.array(responseInteraction).nullish(),
	contents: z.record(z.string(), z.json()).nullish(),
});
const responseProjectReferences = z.object({
	connectors: z.record(z.string(), z.string()).nullish(),
	oauth: z.array(z.string()).nullish(),
	omitted: z.array(z.string()).nullish(),
	roles: z.record(z.string(), z.string()).nullish(),
	userAttributes: z.array(z.string()).nullish(),
	tenantAttributes: z.array(z.string()).nullish(),
});
const responseExportedFlow = z.object({
	flowId: z.string(),
	metadata: responseExportedFlowMetadata,
	contents: z.record(z.string(), z.json()),
	screens: z.array(responseExportedScreen).nullish(),
	references: responseProjectReferences.nullish(),
});
const requestFilterCondition = z.strictObject({
	key: z.string().optional(),
	value: z.array(z.string()).optional(),
	operator: z.string().optional(),
	type: z.string().optional(),
	valueStr: z.string().optional(),
});
const requestExportedWidgetTranslation = z.strictObject({
	enabled: z.boolean().optional(),
	connectorId: z.string().optional(),
	sourceLanguage: z.string().optional(),
	targetLanguages: z.array(z.string()).optional(),
});
const requestExportedWidgetMetadata = z.strictObject({
	name: z.string(),
	description: z.string().optional(),
	type: z.string().optional(),
	components: z.array(z.string()).optional(),
	columns: z.array(z.string()).optional(),
	flowsIds: z.array(z.string()).optional(),
	allowSubTenants: z.boolean().optional(),
	eventActions: z.array(z.string()).optional(),
	editMultiTenantUsers: z.boolean().optional(),
	forAppUsers: z.boolean().optional(),
	forTenantUsers: z.boolean().optional(),
	eventExcludeFields: z.array(z.string()).optional(),
	eventFilter: z.array(requestFilterCondition).optional(),
	translation: requestExportedWidgetTranslation.optional(),
	requiredPermissions: z.array(z.string()).optional(),
	ssoAppIds: z.array(z.string()).optional(),
	flowTarget: z.enum(['', 'modal', 'popup']).optional(),
});
const requestInteraction = z.strictObject({
	id: z.string().optional(),
	type: z.string().optional(),
	label: z.string().optional(),
	icon: z.string().optional(),
	subType: z.string().optional(),
});
const requestExportedWidgetScreen = z.strictObject({
	screenId: z.string(),
	interactions: z.array(requestInteraction).optional(),
	contents: z.record(z.string(), z.json()),
	componentsConditions: z
		.strictObject({ values: z.array(z.json()).optional() })
		.optional(),
});
const requestExportedFlowTranslation = z.strictObject({
	enabled: z.boolean().optional(),
	connectorId: z.string().optional(),
	sourceLanguage: z.string().optional(),
	targetLanguages: z.array(z.string()).optional(),
});
const requestManagementConfigEventTriggers = z.strictObject({
	triggeringEventTypes: z.json().optional(),
});
const requestManagementConfigTriggers = z.strictObject({
	enabled: z.boolean().optional(),
	triggerType: z.enum(['schedule', 'event', '']).optional(),
	eventTriggers: requestManagementConfigEventTriggers.optional(),
	scheduleTriggers: z
		.strictObject({
			type: z.json().optional(),
			interval: z.json().optional(),
			intervalUnit: z.json().optional(),
			startTime: z.json().optional(),
		})
		.optional(),
});
const requestManagementConfig = z.strictObject({
	triggers: requestManagementConfigTriggers.optional(),
});
const requestExportedFlowMetadata = z.strictObject({
	name: z.string(),
	description: z.string().optional(),
	componentsVersion: z.string().optional(),
	disabled: z.boolean().optional(),
	fingerprint: z.boolean().optional(),
	widget: z.boolean().optional(),
	translation: requestExportedFlowTranslation.optional(),
	sharedInteractions: z.array(requestInteraction).optional(),
	management: z.boolean().optional(),
	managementConfig: requestManagementConfig.optional(),
	clientValidationTracking: z.boolean().optional(),
	autoAuditOptIn: z.boolean().optional(),
});
const requestExportedScreen = z.strictObject({
	screenId: z.string().optional(),
	interactions: z.array(requestInteraction).optional(),
	contents: z.record(z.string(), z.json()).optional(),
});
const requestProjectReferences = z.strictObject({
	connectors: z.record(z.string(), z.string()).optional(),
	oauth: z.array(z.string()).optional(),
	omitted: z.array(z.string()).optional(),
	roles: z.record(z.string(), z.string()).optional(),
	userAttributes: z.array(z.string()).optional(),
	tenantAttributes: z.array(z.string()).optional(),
});
const requestExportedFlow = z.strictObject({
	flowId: z.string(),
	metadata: requestExportedFlowMetadata,
	contents: z.record(z.string(), z.json()),
	screens: z.array(requestExportedScreen).optional(),
	references: requestProjectReferences.optional(),
});
const requestExportedWidget = z.strictObject({
	widgetId: z.string(),
	metadata: requestExportedWidgetMetadata,
	screens: z.array(requestExportedWidgetScreen).optional(),
	flows: z.array(requestExportedFlow).optional(),
});
const requestTenantTheme = z.strictObject({
	styles: z.record(z.string(), z.json()),
	componentsVersion: z.string().optional(),
});
const requestCreateListRequest = z.strictObject({
	name: z.string(),
	description: z.string().optional(),
	type: z.enum(['texts', 'ips', 'json', '']).optional(),
	data: z.json().optional(),
});
const responseList = z.object({
	id: z.string().nullish(),
	name: z.string(),
	description: z.string().nullish(),
	type: z.enum(['texts', 'ips', 'json', '']).nullish(),
	data: z.json().nullish(),
});
const requestUpdateListRequest = z.strictObject({
	id: z.string(),
	name: z.string().optional(),
	description: z.string().optional(),
	type: z.enum(['texts', 'ips', 'json', '']).optional(),
	data: z.json().optional(),
});
const requestAddIPsToListRequest = z.strictObject({
	id: z.string(),
	ips: z.array(z.string()),
});
const requestRemoveIPsFromListRequest = z.strictObject({
	id: z.string(),
	ips: z.array(z.string()),
});
const requestAddTextsToListRequest = z.strictObject({
	id: z.string(),
	texts: z.array(z.string()),
});
const requestRemoveTextsFromListRequest = z.strictObject({
	id: z.string(),
	texts: z.array(z.string()),
});
const requestCheckTextInListRequest = z.strictObject({
	id: z.string(),
	text: z.string().optional(),
	texts: z.array(z.string()).optional(),
	matchAll: z.boolean().optional(),
});
const requestWellKnownSettings = z.strictObject({
	enabled: z.boolean().optional(),
	hiddenFields: z.json().optional(),
	removedValues: z.json().optional(),
	scopesSupported: z
		.strictObject({
			extra: z.array(z.string()).optional(),
			excluded: z.array(z.string()).optional(),
		})
		.optional(),
	claimsSupported: z
		.strictObject({
			extra: z.array(z.string()).optional(),
			excluded: z.array(z.string()).optional(),
		})
		.optional(),
});
const responsePermission = z.object({
	name: z.string().nullish(),
	description: z.string().nullish(),
	systemDefault: z.boolean().nullish(),
	id: z.string().nullish(),
});
const requestCreatePermissionRequest = z.strictObject({
	name: z.string(),
	description: z.string().optional(),
});
const requestUpdatePermissionRequest = z.strictObject({
	name: z.string().optional(),
	newName: z.string(),
	description: z.string().optional(),
	id: z.string().optional(),
});
const requestDeletePermissionRequest = z.strictObject({
	name: z.string().optional(),
	id: z.string().optional(),
});
const requestCreatePermissionsRequest = z.strictObject({
	permissions: z.array(requestCreatePermissionRequest).optional(),
});
const requestUpdatePermissionsRequest = z.strictObject({
	permissions: z.array(requestUpdatePermissionRequest).optional(),
});
const requestDeletePermissionsRequest = z.strictObject({
	names: z.array(z.string()).optional(),
	ids: z.array(z.string()).optional(),
});
const requestRuleResourceTarget = z.strictObject({
	type: z.string(),
	allOfType: z.boolean().optional(),
	ids: z.array(z.string()).optional(),
});
const requestPolicyRuleGrant = z.strictObject({
	scopes: z.array(z.string()).optional(),
	allowedAudiences: z.array(z.string()).optional(),
	allScopes: z.boolean().optional(),
});
const requestPolicyRuleCondition = z.strictObject({
	key: z.string(),
	operator: z.string().optional(),
	value: z.json().optional(),
});
const requestPolicyRule = z.strictObject({
	id: z.string().optional(),
	version: z.string().optional(),
	name: z.string(),
	description: z.string().optional(),
	enabled: z.boolean().optional(),
	ruleFamily: z.string().optional(),
	actionKinds: z.array(z.string()).optional(),
	effect: z.string().optional(),
	principalType: z.string().optional(),
	principalSelector: z.array(z.string()).optional(),
	resourceTargets: z.array(requestRuleResourceTarget).optional(),
	grants: z.array(requestPolicyRuleGrant).optional(),
	conditions: z.array(requestPolicyRuleCondition).optional(),
	createdTime: z.int().optional(),
	modifiedTime: z.int().optional(),
	evaluationOrder: z.int().optional(),
	expireTime: z.int().optional(),
});
const requestCreatePolicyRuleRequest = z.strictObject({
	policyRule: requestPolicyRule.optional(),
});
const responseRuleResourceTarget = z.object({
	type: z.string(),
	allOfType: z.boolean().nullish(),
	ids: z.array(z.string()).nullish(),
});
const responsePolicyRuleGrant = z.object({
	scopes: z.array(z.string()).nullish(),
	allowedAudiences: z.array(z.string()).nullish(),
	allScopes: z.boolean().nullish(),
});
const responsePolicyRuleCondition = z.object({
	key: z.string(),
	operator: z.string().nullish(),
	value: z.json().nullish(),
});
const responsePolicyRule = z.object({
	id: z.string().nullish(),
	version: z.string().nullish(),
	name: z.string(),
	description: z.string().nullish(),
	enabled: z.boolean().nullish(),
	ruleFamily: z.string().nullish(),
	actionKinds: z.array(z.string()).nullish(),
	effect: z.string().nullish(),
	principalType: z.string().nullish(),
	principalSelector: z.array(z.string()).nullish(),
	resourceTargets: z.array(responseRuleResourceTarget).nullish(),
	grants: z.array(responsePolicyRuleGrant).nullish(),
	conditions: z.array(responsePolicyRuleCondition).nullish(),
	createdTime: z.int().nullish(),
	modifiedTime: z.int().nullish(),
	evaluationOrder: z.int().nullish(),
	expireTime: z.int().nullish(),
});
const requestUpdatePolicyRuleRequest = z.strictObject({
	policyRule: z.strictObject({
		id: z.string().optional(),
		version: z.string().optional(),
		name: z.string(),
		description: z.string().optional(),
		enabled: z.boolean().optional(),
		ruleFamily: z.string().optional(),
		actionKinds: z.array(z.string()).optional(),
		effect: z.string().optional(),
		principalType: z.string().optional(),
		principalSelector: z.array(z.string()).optional(),
		resourceTargets: z.array(requestRuleResourceTarget).optional(),
		grants: z.array(requestPolicyRuleGrant).optional(),
		conditions: z.array(requestPolicyRuleCondition).optional(),
		createdTime: z.int().optional(),
		modifiedTime: z.int().optional(),
		evaluationOrder: z.int().optional(),
		expireTime: z.int().optional(),
	}),
});
const requestSearchPolicyRulesRequest = z.strictObject({
	searchFields: z.array(requestSearchField).optional(),
	batchSize: z.int().optional(),
	page: z.int().optional(),
	text: z.string().optional(),
	sort: z.array(requestprojectv1SortField).optional(),
	ruleFamily: z.array(z.string()).optional(),
	actionKind: z.array(z.string()).optional(),
	effect: z.array(z.string()).optional(),
	principalType: z.array(z.string()).optional(),
	resourceType: z.array(z.string()).optional(),
	enabled: z.boolean().optional(),
});
const requestReorderPolicyRuleRequest = z.strictObject({
	ruleId: z.string(),
	position: z.int(),
});
const requestPolicyRuleSettings = z.strictObject({
	defaultAction: z.enum(['', 'allow', 'block']),
	version: z.string().optional(),
});
const responsePolicyRuleSettings = z.object({
	defaultAction: z.enum(['', 'allow', 'block']),
	version: z.string().nullish(),
});
const requestprojectv1ApplicationScope = z.strictObject({
	name: z.string(),
	description: z.string().optional(),
	optional: z.boolean().optional(),
	values: z.array(z.string()).optional(),
});
const requestDynamicClientRegistrationApprovedScopes = z.strictObject({
	permissionsScopes: z.array(requestprojectv1ApplicationScope).optional(),
	attributesScopes: z.array(requestprojectv1ApplicationScope).optional(),
	connectionsScopes: z.array(requestprojectv1ApplicationScope).optional(),
});
const requestprojectv1ThirdPartyApplicationSessionSettings = z.strictObject({
	enabled: z.boolean().optional(),
	userTemplateId: z.string().optional(),
	keyTemplateId: z.string().optional(),
	enableInactivity: z.boolean().optional(),
	inactivityTime: z.int().optional(),
	inactivityTimeUnit: z
		.enum(['seconds', 'minutes', 'hours', 'days', 'weeks', ''])
		.optional(),
});
const requestprojectv1IssuerSettings = z.strictObject({
	jwksUri: z.json().optional(),
	signAlgorithm: z.json().optional(),
	userInfoUri: z.json().optional(),
	externalIdFieldName: z.json().optional(),
	jitDisabled: z.json().optional(),
	attributeMapping: z.json().optional(),
});
const requestprojectv1ThirdPartyApplicationCIBASettings = z.strictObject({
	enabled: z.boolean().optional(),
	expirationTime: z.int().optional(),
	expirationTimeUnit: z
		.enum(['seconds', 'minutes', 'hours', 'days', 'weeks', ''])
		.optional(),
	emailServiceProvider: z.string().optional(),
	emailServiceProviderFallback: z.string().optional(),
	emailServiceTemplateId: z.string().optional(),
	loginPageURL: z.string().optional(),
	notificationMethod: z.enum(['', 'email', 'push']).optional(),
	pushAppleServiceProvider: z.string().optional(),
	pushAndroidServiceProvider: z.string().optional(),
	pushEmailFallback: z.boolean().optional(),
});
const requestDynamicRegistrationGrantPolicy = z.strictObject({
	authorizationCodeEnabled: z.boolean().optional(),
	jwtBearerEnabled: z.boolean().optional(),
	cibaEnabled: z.boolean().optional(),
	allowedTenants: z.array(z.string()).optional(),
	jwtBearerSettings: z
		.strictObject({
			issuers: z.record(z.string(), requestprojectv1IssuerSettings).optional(),
			jwtBearerGrantTypeAudienceToUse: z.string().optional(),
			jwtBearerGrantTypeScopeToUse: z.string().optional(),
			jwtBearerGrantTypeCustomClaimsToUse: z.string().optional(),
		})
		.optional(),
	cibaSettings: requestprojectv1ThirdPartyApplicationCIBASettings.optional(),
	authorizationCodeAlwaysGranted: z.boolean().optional(),
	jwtBearerAlwaysGranted: z.boolean().optional(),
	cibaAlwaysGranted: z.boolean().optional(),
});
const requestDynamicRegistrationGrantPolicies = z.strictObject({
	confidential: z
		.strictObject({
			authorizationCodeEnabled: z.boolean().optional(),
			jwtBearerEnabled: z.boolean().optional(),
			cibaEnabled: z.boolean().optional(),
			allowedTenants: z.array(z.string()).optional(),
			jwtBearerSettings: z
				.strictObject({
					issuers: z
						.record(z.string(), requestprojectv1IssuerSettings)
						.optional(),
					jwtBearerGrantTypeAudienceToUse: z.string().optional(),
					jwtBearerGrantTypeScopeToUse: z.string().optional(),
					jwtBearerGrantTypeCustomClaimsToUse: z.string().optional(),
				})
				.optional(),
			cibaSettings:
				requestprojectv1ThirdPartyApplicationCIBASettings.optional(),
			authorizationCodeAlwaysGranted: z.boolean().optional(),
			jwtBearerAlwaysGranted: z.boolean().optional(),
			cibaAlwaysGranted: z.boolean().optional(),
		})
		.optional(),
	nonConfidential: requestDynamicRegistrationGrantPolicy.optional(),
});
const requestIdJagTargetSettings = z.strictObject({
	authorizationServer: z.string(),
	targetTenant: z.string().optional(),
});
const requestRARTypeSchema = z.strictObject({
	type: z.string(),
	schema: z.record(z.string(), z.json()).optional(),
});
const requestThirdPartyApplicationRARSettings = z.strictObject({
	schemas: z.array(requestRARTypeSchema).optional(),
});
const requestCreateResourceRequest = z.strictObject({
	name: z.string(),
	scopes: requestDynamicClientRegistrationApprovedScopes.optional(),
	userAccess: z.enum(['allow', 'deny', 'allowViaPolicy', '']).optional(),
	clientAccess: z.enum(['allow', 'deny', 'allowViaPolicy', '']).optional(),
	description: z.string().optional(),
	uri: z.string().optional(),
	type: z.enum(['api', 'mcp', '']).optional(),
	dynamicRegistrationSettings: z
		.strictObject({
			dynamicRegistration: z
				.strictObject({
					enabled: z.boolean().optional(),
					disableApprovedScopesAsDefault: z.boolean().optional(),
					flowId: z.string().optional(),
				})
				.optional(),
			cimdSettings: z
				.strictObject({
					enabled: z.boolean().optional(),
					domainPolicies: requestCIMDDomainPolicies.optional(),
				})
				.optional(),
			dynamicRegistrationTemplateId: z.string().optional(),
			useTemplate: z.boolean().optional(),
			loginPageURL: z.string().optional(),
			skipConsentScreen: z.boolean().optional(),
			forceAddAllAuthorizationInfo: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
			sessionSettings:
				requestprojectv1ThirdPartyApplicationSessionSettings.optional(),
			fallbackClientLogo: z.string().optional(),
			overrideProjectSettings: z.boolean().optional(),
			issuerType: z.enum(['project', 'mcpServer', '']).optional(),
			dcrGrants: z
				.strictObject({
					confidential: z
						.strictObject({
							authorizationCodeEnabled: z.boolean().optional(),
							jwtBearerEnabled: z.boolean().optional(),
							cibaEnabled: z.boolean().optional(),
							allowedTenants: z.array(z.string()).optional(),
							jwtBearerSettings: z
								.strictObject({
									issuers: z
										.record(z.string(), requestprojectv1IssuerSettings)
										.optional(),
									jwtBearerGrantTypeAudienceToUse: z.string().optional(),
									jwtBearerGrantTypeScopeToUse: z.string().optional(),
									jwtBearerGrantTypeCustomClaimsToUse: z.string().optional(),
								})
								.optional(),
							cibaSettings:
								requestprojectv1ThirdPartyApplicationCIBASettings.optional(),
							authorizationCodeAlwaysGranted: z.boolean().optional(),
							jwtBearerAlwaysGranted: z.boolean().optional(),
							cibaAlwaysGranted: z.boolean().optional(),
						})
						.optional(),
					nonConfidential: requestDynamicRegistrationGrantPolicy.optional(),
				})
				.optional(),
			cimdGrants: requestDynamicRegistrationGrantPolicies.optional(),
		})
		.optional(),
	idJagTarget: requestIdJagTargetSettings.optional(),
	rarSettings: requestThirdPartyApplicationRARSettings.optional(),
	translate: z.boolean().optional(),
	translateConnectorID: z.string().optional(),
	translateSourceLang: z.string().optional(),
	translateTargetLangs: z.array(z.string()).optional(),
	uris: z.array(z.string()).optional(),
	sessionSettings: z
		.strictObject({
			enabled: z.boolean().optional(),
			keyTemplateId: z.string().optional(),
		})
		.optional(),
});
const responseprojectv1ApplicationScope = z.object({
	name: z.string(),
	description: z.string().nullish(),
	optional: z.boolean().nullish(),
	values: z.array(z.string()).nullish(),
});
const responseDynamicClientRegistrationApprovedScopes = z.object({
	permissionsScopes: z.array(responseprojectv1ApplicationScope).nullish(),
	attributesScopes: z.array(responseprojectv1ApplicationScope).nullish(),
	connectionsScopes: z.array(responseprojectv1ApplicationScope).nullish(),
});
const responseprojectv1ThirdPartyApplicationSessionSettings = z.object({
	enabled: z.boolean().nullish(),
	userTemplateId: z.string().nullish(),
	keyTemplateId: z.string().nullish(),
	enableInactivity: z.boolean().nullish(),
	inactivityTime: z.int().nullish(),
	inactivityTimeUnit: z
		.enum(['seconds', 'minutes', 'hours', 'days', 'weeks', ''])
		.nullish(),
});
const responseprojectv1ThirdPartyApplicationCIBASettings = z.object({
	enabled: z.boolean().nullish(),
	expirationTime: z.int().nullish(),
	expirationTimeUnit: z
		.enum(['seconds', 'minutes', 'hours', 'days', 'weeks', ''])
		.nullish(),
	emailServiceProvider: z.string().nullish(),
	emailServiceProviderFallback: z.string().nullish(),
	emailServiceTemplateId: z.string().nullish(),
	loginPageURL: z.string().nullish(),
	notificationMethod: z.enum(['', 'email', 'push']).nullish(),
	pushAppleServiceProvider: z.string().nullish(),
	pushAndroidServiceProvider: z.string().nullish(),
	pushEmailFallback: z.boolean().nullish(),
});
const responseDynamicRegistrationGrantPolicy = z.object({
	authorizationCodeEnabled: z.boolean().nullish(),
	jwtBearerEnabled: z.boolean().nullish(),
	cibaEnabled: z.boolean().nullish(),
	allowedTenants: z.array(z.string()).nullish(),
	jwtBearerSettings: z
		.object({
			issuers: z.record(z.string(), z.json()).nullish(),
			jwtBearerGrantTypeAudienceToUse: z.string().nullish(),
			jwtBearerGrantTypeScopeToUse: z.string().nullish(),
			jwtBearerGrantTypeCustomClaimsToUse: z.string().nullish(),
		})
		.nullish(),
	cibaSettings: responseprojectv1ThirdPartyApplicationCIBASettings.nullish(),
	authorizationCodeAlwaysGranted: z.boolean().nullish(),
	jwtBearerAlwaysGranted: z.boolean().nullish(),
	cibaAlwaysGranted: z.boolean().nullish(),
});
const responseDynamicRegistrationGrantPolicies = z.object({
	confidential: z
		.object({
			authorizationCodeEnabled: z.boolean().nullish(),
			jwtBearerEnabled: z.boolean().nullish(),
			cibaEnabled: z.boolean().nullish(),
			allowedTenants: z.array(z.string()).nullish(),
			jwtBearerSettings: z
				.object({
					issuers: z.record(z.string(), z.json()).nullish(),
					jwtBearerGrantTypeAudienceToUse: z.string().nullish(),
					jwtBearerGrantTypeScopeToUse: z.string().nullish(),
					jwtBearerGrantTypeCustomClaimsToUse: z.string().nullish(),
				})
				.nullish(),
			cibaSettings:
				responseprojectv1ThirdPartyApplicationCIBASettings.nullish(),
			authorizationCodeAlwaysGranted: z.boolean().nullish(),
			jwtBearerAlwaysGranted: z.boolean().nullish(),
			cibaAlwaysGranted: z.boolean().nullish(),
		})
		.nullish(),
	nonConfidential: responseDynamicRegistrationGrantPolicy.nullish(),
});
const responseIdJagTargetSettings = z.object({
	authorizationServer: z.string(),
	targetTenant: z.string().nullish(),
});
const responseRARTypeSchema = z.object({
	type: z.string(),
	schema: z.record(z.string(), z.json()).nullish(),
});
const responseThirdPartyApplicationRARSettings = z.object({
	schemas: z.array(responseRARTypeSchema).nullish(),
});
const responseResource = z.object({
	id: z.string(),
	version: z.string().nullish(),
	name: z.string(),
	scopes: responseDynamicClientRegistrationApprovedScopes.nullish(),
	createdTime: z.string().nullish(),
	modifiedTime: z.string().nullish(),
	userAccess: z.enum(['allow', 'deny', 'allowViaPolicy', '']).nullish(),
	clientAccess: z.enum(['allow', 'deny', 'allowViaPolicy', '']).nullish(),
	description: z.string().nullish(),
	uri: z.string().nullish(),
	type: z.enum(['api', 'mcp', '']).nullish(),
	dynamicRegistrationSettings: z
		.object({
			dynamicRegistration: z
				.object({
					enabled: z.boolean().nullish(),
					disableApprovedScopesAsDefault: z.boolean().nullish(),
					flowId: z.string().nullish(),
				})
				.nullish(),
			cimdSettings: z
				.object({
					enabled: z.boolean().nullish(),
					domainPolicies: responseCIMDDomainPolicies.nullish(),
				})
				.nullish(),
			dynamicRegistrationTemplateId: z.string().nullish(),
			useTemplate: z.boolean().nullish(),
			loginPageURL: z.string().nullish(),
			skipConsentScreen: z.boolean().nullish(),
			forceAddAllAuthorizationInfo: z.boolean().nullish(),
			tags: z.array(z.string()).nullish(),
			sessionSettings:
				responseprojectv1ThirdPartyApplicationSessionSettings.nullish(),
			fallbackClientLogo: z.string().nullish(),
			overrideProjectSettings: z.boolean().nullish(),
			issuerType: z.enum(['project', 'mcpServer', '']).nullish(),
			dcrGrants: z
				.object({
					confidential: z
						.object({
							authorizationCodeEnabled: z.boolean().nullish(),
							jwtBearerEnabled: z.boolean().nullish(),
							cibaEnabled: z.boolean().nullish(),
							allowedTenants: z.array(z.string()).nullish(),
							jwtBearerSettings: z
								.object({
									issuers: z.record(z.string(), z.json()).nullish(),
									jwtBearerGrantTypeAudienceToUse: z.string().nullish(),
									jwtBearerGrantTypeScopeToUse: z.string().nullish(),
									jwtBearerGrantTypeCustomClaimsToUse: z.string().nullish(),
								})
								.nullish(),
							cibaSettings:
								responseprojectv1ThirdPartyApplicationCIBASettings.nullish(),
							authorizationCodeAlwaysGranted: z.boolean().nullish(),
							jwtBearerAlwaysGranted: z.boolean().nullish(),
							cibaAlwaysGranted: z.boolean().nullish(),
						})
						.nullish(),
					nonConfidential: responseDynamicRegistrationGrantPolicy.nullish(),
				})
				.nullish(),
			cimdGrants: responseDynamicRegistrationGrantPolicies.nullish(),
		})
		.nullish(),
	idJagTarget: responseIdJagTargetSettings.nullish(),
	uris: z.array(z.string()).nullish(),
	rarSettings: responseThirdPartyApplicationRARSettings.nullish(),
	translate: z.boolean().nullish(),
	translateConnectorID: z.string().nullish(),
	translateSourceLang: z.string().nullish(),
	translateTargetLangs: z.array(z.string()).nullish(),
	sessionSettings: z
		.object({
			enabled: z.boolean().nullish(),
			keyTemplateId: z.string().nullish(),
		})
		.nullish(),
});
const requestResource = z.strictObject({
	id: z.string(),
	version: z.string().optional(),
	name: z.string(),
	scopes: requestDynamicClientRegistrationApprovedScopes.optional(),
	createdTime: z.string().optional(),
	modifiedTime: z.string().optional(),
	userAccess: z.enum(['allow', 'deny', 'allowViaPolicy', '']).optional(),
	clientAccess: z.enum(['allow', 'deny', 'allowViaPolicy', '']).optional(),
	description: z.string().optional(),
	uri: z.string().optional(),
	type: z.enum(['api', 'mcp', '']).optional(),
	dynamicRegistrationSettings: z
		.strictObject({
			dynamicRegistration: z
				.strictObject({
					enabled: z.boolean().optional(),
					disableApprovedScopesAsDefault: z.boolean().optional(),
					flowId: z.string().optional(),
				})
				.optional(),
			cimdSettings: z
				.strictObject({
					enabled: z.boolean().optional(),
					domainPolicies: requestCIMDDomainPolicies.optional(),
				})
				.optional(),
			dynamicRegistrationTemplateId: z.string().optional(),
			useTemplate: z.boolean().optional(),
			loginPageURL: z.string().optional(),
			skipConsentScreen: z.boolean().optional(),
			forceAddAllAuthorizationInfo: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
			sessionSettings:
				requestprojectv1ThirdPartyApplicationSessionSettings.optional(),
			fallbackClientLogo: z.string().optional(),
			overrideProjectSettings: z.boolean().optional(),
			issuerType: z.enum(['project', 'mcpServer', '']).optional(),
			dcrGrants: z
				.strictObject({
					confidential: z
						.strictObject({
							authorizationCodeEnabled: z.boolean().optional(),
							jwtBearerEnabled: z.boolean().optional(),
							cibaEnabled: z.boolean().optional(),
							allowedTenants: z.array(z.string()).optional(),
							jwtBearerSettings: z
								.strictObject({
									issuers: z.record(z.string(), z.json()).optional(),
									jwtBearerGrantTypeAudienceToUse: z.string().optional(),
									jwtBearerGrantTypeScopeToUse: z.string().optional(),
									jwtBearerGrantTypeCustomClaimsToUse: z.string().optional(),
								})
								.optional(),
							cibaSettings:
								requestprojectv1ThirdPartyApplicationCIBASettings.optional(),
							authorizationCodeAlwaysGranted: z.boolean().optional(),
							jwtBearerAlwaysGranted: z.boolean().optional(),
							cibaAlwaysGranted: z.boolean().optional(),
						})
						.optional(),
					nonConfidential: requestDynamicRegistrationGrantPolicy.optional(),
				})
				.optional(),
			cimdGrants: requestDynamicRegistrationGrantPolicies.optional(),
		})
		.optional(),
	idJagTarget: requestIdJagTargetSettings.optional(),
	uris: z.array(z.string()).optional(),
	rarSettings: requestThirdPartyApplicationRARSettings.optional(),
	translate: z.boolean().optional(),
	translateConnectorID: z.string().optional(),
	translateSourceLang: z.string().optional(),
	translateTargetLangs: z.array(z.string()).optional(),
	sessionSettings: z
		.strictObject({
			enabled: z.boolean().optional(),
			keyTemplateId: z.string().optional(),
		})
		.optional(),
});
const requestCreateDynamicRegistrationTemplateRequest = z.strictObject({
	name: z.string(),
	description: z.string().optional(),
	loginPageURL: z.string().optional(),
	sessionSettings:
		requestprojectv1ThirdPartyApplicationSessionSettings.optional(),
	skipConsentScreen: z.boolean().optional(),
	forceAddAllAuthorizationInfo: z.boolean().optional(),
	tags: z.array(z.string()).optional(),
	fallbackClientLogo: z.string().optional(),
	dcrGrants: requestDynamicRegistrationGrantPolicies.optional(),
	cimdGrants: requestDynamicRegistrationGrantPolicies.optional(),
});
const responseDynamicRegistrationTemplate = z.object({
	id: z.string(),
	version: z.string().nullish(),
	name: z.string(),
	description: z.string().nullish(),
	loginPageURL: z.string().nullish(),
	sessionSettings:
		responseprojectv1ThirdPartyApplicationSessionSettings.nullish(),
	skipConsentScreen: z.boolean().nullish(),
	forceAddAllAuthorizationInfo: z.boolean().nullish(),
	tags: z.array(z.string()).nullish(),
	createdTime: z.string().nullish(),
	modifiedTime: z.string().nullish(),
	fallbackClientLogo: z.string().nullish(),
	dcrGrants: responseDynamicRegistrationGrantPolicies.nullish(),
	cimdGrants: responseDynamicRegistrationGrantPolicies.nullish(),
});
const requestDynamicRegistrationTemplate = z.strictObject({
	id: z.string(),
	version: z.string().optional(),
	name: z.string(),
	description: z.string().optional(),
	loginPageURL: z.string().optional(),
	sessionSettings:
		requestprojectv1ThirdPartyApplicationSessionSettings.optional(),
	skipConsentScreen: z.boolean().optional(),
	forceAddAllAuthorizationInfo: z.boolean().optional(),
	tags: z.array(z.string()).optional(),
	createdTime: z.string().optional(),
	modifiedTime: z.string().optional(),
	fallbackClientLogo: z.string().optional(),
	dcrGrants: requestDynamicRegistrationGrantPolicies.optional(),
	cimdGrants: requestDynamicRegistrationGrantPolicies.optional(),
});
const requestUpdateDynamicRegistrationTemplateRequest = z.strictObject({
	template: requestDynamicRegistrationTemplate,
});
const responseRole = z.object({
	name: z.string().nullish(),
	description: z.string().nullish(),
	permissionNames: z.array(z.string()).nullish(),
	createdTime: z.int().nullish(),
	tenantId: z.string().nullish(),
	default: z.boolean().nullish(),
	private: z.boolean().nullish(),
	id: z.string().nullish(),
});
const requestSearchRolesRequest = z.strictObject({
	tenantIds: z.array(z.string()).optional(),
	roleNames: z.array(z.string()).optional(),
	roleNameLike: z.string().optional(),
	permissionNames: z.array(z.string()).optional(),
	text: z.string().optional(),
	sort: z.array(requestmanagementv1SortField).optional(),
	includeProjectRoles: z.boolean().optional(),
	roleIds: z.array(z.string()).optional(),
});
const requestCreateRoleRequest = z.strictObject({
	name: z.string(),
	description: z.string().optional(),
	permissionNames: z.array(z.string()).optional(),
	tenantId: z.string().optional(),
	default: z.boolean().optional(),
	private: z.boolean().optional(),
});
const requestUpdateRoleRequest = z.strictObject({
	name: z.string().optional(),
	newName: z.string(),
	description: z.string().optional(),
	permissionNames: z.array(z.string()).optional(),
	tenantId: z.string().optional(),
	default: z.boolean().optional(),
	private: z.boolean().optional(),
	id: z.string().optional(),
});
const requestDeleteRoleRequest = z.strictObject({
	name: z.string().optional(),
	tenantId: z.string().optional(),
	id: z.string().optional(),
});
const requestCreateRolesRequest = z.strictObject({
	roles: z.array(requestCreateRoleRequest).optional(),
});
const requestDeleteRolesRequest = z.strictObject({
	roleNames: z.array(z.string()).optional(),
	tenantId: z.string().optional(),
	roleIds: z.array(z.string()).optional(),
});
const requestUpdateRolesRequest = z.strictObject({
	roles: z.array(requestUpdateRoleRequest).optional(),
});
const responseScopeClaimMappingEntry = z.object({
	scope: z.string().nullish(),
	claims: z.record(z.string(), z.string()).nullish(),
	description: z.string().nullish(),
	claimTargets: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
	addToNewApplications: z.boolean().nullish(),
});
const requestScopeClaimMappingEntry = z.strictObject({
	scope: z.string().optional(),
	claims: z.record(z.string(), z.string()).optional(),
	description: z.string().optional(),
	claimTargets: z.record(z.string(), z.record(z.string(), z.json())).optional(),
	addToNewApplications: z.boolean().optional(),
});
const requestSetScopeClaimMappingRequest = z.strictObject({
	mappings: z.array(requestScopeClaimMappingEntry).optional(),
});
const requestSessionClassification = z.strictObject({
	name: z.string(),
	description: z.string().optional(),
	sessionTimeLimitRule: z
		.enum([
			'SESSION_TIME_LIMIT_RULE_UNSPECIFIED',
			'SESSION_TIME_LIMIT_RULE_MIN_OF_TENANTS',
			'SESSION_TIME_LIMIT_RULE_PROJECT_SETTINGS',
			'SESSION_TIME_LIMIT_RULE_CURRENT_TENANT',
		])
		.optional(),
	accessAllTenants: z.boolean().optional(),
	maxConcurrentSessions: z.int().optional(),
	createdTime: z.int().optional(),
	modifiedTime: z.int().optional(),
	version: z.int().optional(),
});
const responseSessionClassification = z.object({
	name: z.string(),
	description: z.string().nullish(),
	sessionTimeLimitRule: z
		.enum([
			'SESSION_TIME_LIMIT_RULE_UNSPECIFIED',
			'SESSION_TIME_LIMIT_RULE_MIN_OF_TENANTS',
			'SESSION_TIME_LIMIT_RULE_PROJECT_SETTINGS',
			'SESSION_TIME_LIMIT_RULE_CURRENT_TENANT',
		])
		.nullish(),
	accessAllTenants: z.boolean().nullish(),
	maxConcurrentSessions: z.int().nullish(),
	createdTime: z.int().nullish(),
	modifiedTime: z.int().nullish(),
	version: z.int().nullish(),
});
const requestSAMLIDPAttributeMappingInfo = z.strictObject({
	name: z.string().optional(),
	type: z.string().optional(),
	value: z.string().optional(),
});
const requestSAMLIDPRoleGroupMappingInfo = z.strictObject({
	id: z.string().optional(),
	name: z.string().optional(),
});
const requestSAMLIDPGroupsMappingInfo = z.strictObject({
	name: z.string().optional(),
	type: z.string().optional(),
	filterType: z.string().optional(),
	value: z.string().optional(),
	roles: z.array(requestSAMLIDPRoleGroupMappingInfo).optional(),
});
const requestCreateUpdateSSOWSFedApplicationRequest = z.strictObject({
	id: z.string().optional(),
	name: z.string(),
	description: z.string().optional(),
	enabled: z.boolean().optional(),
	logo: z.string().optional(),
	loginPageUrl: z.string().optional(),
	realm: z.string().optional(),
	replyUrl: z.string().optional(),
	attributeMapping: z.array(requestSAMLIDPAttributeMappingInfo).optional(),
	groupsMapping: z.array(requestSAMLIDPGroupsMappingInfo).optional(),
	forceAuthentication: z.boolean().optional(),
	logoutRedirectUrl: z.string().optional(),
	errorRedirectUrl: z.string().optional(),
	replyAllowedCallbacks: z.array(z.string()).optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
	darkLogo: z.string().optional(),
	assignedRoleIds: z.array(z.string()).optional(),
});
const responseSAMLIDPAttributeMappingInfo = z.object({
	name: z.string().nullish(),
	type: z.string().nullish(),
	value: z.string().nullish(),
});
const responseSAMLIDPGroupsMappingInfo = z.object({
	name: z.string().nullish(),
	type: z.string().nullish(),
	filterType: z.string().nullish(),
	value: z.string().nullish(),
	roles: z.array(z.json()).nullish(),
});
const responseSSOApplicationSAMLSettings = z.object({
	loginPageUrl: z.string().nullish(),
	idpCert: z.string().nullish(),
	useMetadataInfo: z.boolean().nullish(),
	metadataUrl: z.string().nullish(),
	entityId: z.string().nullish(),
	acsUrl: z.string().nullish(),
	certificate: z.string().nullish(),
	attributeMapping: z.array(responseSAMLIDPAttributeMappingInfo).nullish(),
	groupsMapping: z.array(responseSAMLIDPGroupsMappingInfo).nullish(),
	idpMetadataUrl: z.string().nullish(),
	idpEntityId: z.string().nullish(),
	idpSsoUrl: z.string().nullish(),
	acsAllowedCallbacks: z.array(z.string()).nullish(),
	subjectNameIdType: z.string().nullish(),
	subjectNameIdFormat: z
		.enum([
			'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
			'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
			'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
			'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
			'',
		])
		.nullish(),
	defaultRelayState: z.string().nullish(),
	idpInitiatedUrl: z.string().nullish(),
	forceAuthentication: z.boolean().nullish(),
	idpLogoutUrl: z.string().nullish(),
	logoutRedirectUrl: z.string().nullish(),
	errorRedirectUrl: z.string().nullish(),
	defaultSignatureAlgorithm: z.enum(['', 'sha256']).nullish(),
	singleLogoutEnabled: z.boolean().nullish(),
	spSingleLogoutUrl: z.string().nullish(),
	spSingleLogoutBinding: z.enum(['', 'redirect', 'post', 'soap']).nullish(),
	singleLogoutPropagation: z.enum(['', 'allApps', 'none']).nullish(),
	singleLogoutScope: z.enum(['', 'session', 'allSessions']).nullish(),
	notifyOnForceLogout: z.boolean().nullish(),
});
const responsemanagementv1IssuerSettings = z.object({
	jwksUri: z.json().nullish(),
	signAlgorithm: z.json().nullish(),
	userInfoUri: z.json().nullish(),
	externalIdFieldName: z.json().nullish(),
	jitDisabled: z.json().nullish(),
	attributeMapping: z.json().nullish(),
});
const responsemanagementv1JWTBearerSettings = z.object({
	issuers: z.record(z.string(), responsemanagementv1IssuerSettings).nullish(),
	jwtBearerGrantTypeAudienceToUse: z.string().nullish(),
	jwtBearerGrantTypeScopeToUse: z.string().nullish(),
	jwtBearerGrantTypeCustomClaimsToUse: z.string().nullish(),
});
const responsemanagementv1ThirdPartyApplicationSessionSettings = z.object({
	enabled: z.boolean().nullish(),
	userTemplateId: z.string().nullish(),
	keyTemplateId: z.string().nullish(),
	enableInactivity: z.boolean().nullish(),
	inactivityTime: z.int().nullish(),
	inactivityTimeUnit: z
		.enum(['seconds', 'minutes', 'hours', 'days', 'weeks', ''])
		.nullish(),
});
const responseAppScopeClaimMappingEntry = z.object({
	scope: z.string().nullish(),
	claims: z.record(z.string(), z.json()).nullish(),
	description: z.string().nullish(),
	useProjectMapping: z.boolean().nullish(),
	mandatory: z.boolean().nullish(),
	claimTargets: z.record(z.string(), z.json()).nullish(),
});
const responseMTLSClientAuthenticationMethods = z.object({
	tlsClientAuth: z.record(z.string(), z.json()).nullish(),
	selfSignedTlsClientAuth: z.record(z.string(), z.json()).nullish(),
});
const responseWellKnownValueDelta = z.object({
	extra: z.array(z.json()).nullish(),
	excluded: z.array(z.json()).nullish(),
});
const responseWellKnownCustomization = z.object({
	id: z.string().nullish(),
	version: z.string().nullish(),
	hiddenFields: z.array(z.string()).nullish(),
	removedValues: z
		.record(z.string(), z.object({ values: z.json().nullish() }))
		.nullish(),
	scopesSupported: responseWellKnownValueDelta.nullish(),
	claimsSupported: responseWellKnownValueDelta.nullish(),
	enabled: z.boolean().nullish(),
});
const responseSSOApplicationOIDCSettings = z.object({
	loginPageUrl: z.string().nullish(),
	issuer: z.string().nullish(),
	discoveryUrl: z.string().nullish(),
	claims: z.array(z.string()).nullish(),
	forceAuthentication: z.boolean().nullish(),
	jwtBearerSettings: responsemanagementv1JWTBearerSettings.nullish(),
	backChannelLogoutUrl: z.string().nullish(),
	customIdpInitiatedLoginPageUrl: z.string().nullish(),
	sessionSettings:
		responsemanagementv1ThirdPartyApplicationSessionSettings.nullish(),
	clientId: z.string().nullish(),
	clientType: z.enum(['', 'confidential', 'public']).nullish(),
	approvedRedirectUrls: z.array(z.string()).nullish(),
	authorizationCodeDisabled: z.boolean().nullish(),
	jwtBearerDisabled: z.boolean().nullish(),
	deviceCodeDisabled: z.boolean().nullish(),
	forcePkce: z.boolean().nullish(),
	defaultAudience: z
		.enum(['', 'projectId', 'clientId', 'appId', 'empty'])
		.nullish(),
	scopeClaimMapping: z.array(responseAppScopeClaimMappingEntry).nullish(),
	trustedAppsAudience: z
		.enum(['', 'projectId', 'clientId', 'appId', 'empty'])
		.nullish(),
	mtlsClientAuthMethods: responseMTLSClientAuthenticationMethods.nullish(),
	wellKnownCustomization: responseWellKnownCustomization.nullish(),
	forceDpop: z.boolean().nullish(),
	logoutPropagation: z.enum(['', 'allApps', 'none']).nullish(),
	notifyOnForceLogout: z.boolean().nullish(),
	noScopeBehavior: z
		.enum(['legacyNoScopePolicy', 'grantDefaultScopes', 'grantAllScopes'])
		.nullish(),
	defaultScopes: z.array(z.string()).nullish(),
});
const responseSSOApplicationCustomSettings = z.object({
	loginPageUrl: z.string().nullish(),
	sessionSettings:
		responsemanagementv1ThirdPartyApplicationSessionSettings.nullish(),
});
const responseSSOApplicationWSFedSettings = z.object({
	loginPageUrl: z.string().nullish(),
	realm: z.string().nullish(),
	replyUrl: z.string().nullish(),
	attributeMapping: z.array(responseSAMLIDPAttributeMappingInfo).nullish(),
	groupsMapping: z.array(responseSAMLIDPGroupsMappingInfo).nullish(),
	forceAuthentication: z.boolean().nullish(),
	logoutRedirectUrl: z.string().nullish(),
	errorRedirectUrl: z.string().nullish(),
	idpCert: z.string().nullish(),
	idpInitiatedUrl: z.string().nullish(),
	idpMetadataUrl: z.string().nullish(),
	idpEntityId: z.string().nullish(),
	idpSsoUrl: z.string().nullish(),
	idpLogoutUrl: z.string().nullish(),
	replyAllowedCallbacks: z.array(z.string()).nullish(),
});
const responseSSOAppServiceAccountRole = z.object({
	targetAppId: z.string(),
	roleIds: z.array(z.string()).nullish(),
});
const responseSSOApplication = z.object({
	id: z.string(),
	name: z.string(),
	description: z.string().nullish(),
	enabled: z.boolean().nullish(),
	logo: z.string().nullish(),
	appType: z.enum(['saml', 'oidc', 'custom', 'wsfed']),
	samlSettings: responseSSOApplicationSAMLSettings.nullish(),
	oidcSettings: responseSSOApplicationOIDCSettings.nullish(),
	customSettings: responseSSOApplicationCustomSettings.nullish(),
	wsfedSettings: responseSSOApplicationWSFedSettings.nullish(),
	trustedAppIds: z.array(z.string()).nullish(),
	customAttributes: z.record(z.string(), z.string()).nullish(),
	serviceAccountRoles: z.array(responseSSOAppServiceAccountRole).nullish(),
	createdTime: z.int().nullish(),
	darkLogo: z.string().nullish(),
	assignedRoleIds: z.array(z.string()).nullish(),
});
const requestAttributeMapping = z.strictObject({
	name: z.string().optional(),
	email: z.string().optional(),
	group: z.string().optional(),
	givenName: z.string().optional(),
	middleName: z.string().optional(),
	familyName: z.string().optional(),
	picture: z.string().optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
});
const requestmanagementv1IssuerSettings = z.strictObject({
	jwksUri: z.string().optional(),
	signAlgorithm: z.enum(['RS256', 'ES256', 'ES384', 'ES512', '']).optional(),
	userInfoUri: z.string().optional(),
	externalIdFieldName: z.string().optional(),
	jitDisabled: z.boolean().optional(),
	attributeMapping: requestAttributeMapping.optional(),
});
const requestSSOAppServiceAccountRole = z.strictObject({
	targetAppId: z.string(),
	roleIds: z.array(z.string()).optional(),
});
const requestMTLSClientAuthenticationMethods = z.strictObject({
	tlsClientAuth: z.record(z.string(), z.json()).optional(),
	selfSignedTlsClientAuth: z.record(z.string(), z.json()).optional(),
});
const requestWellKnownValueList = z.strictObject({
	values: z.array(z.string()).optional(),
});
const requestWellKnownValueDelta = z.strictObject({
	extra: z.array(z.string()).optional(),
	excluded: z.array(z.string()).optional(),
});
const requestWellKnownCustomization = z.strictObject({
	id: z.string().optional(),
	version: z.string().optional(),
	hiddenFields: z.array(z.string()).optional(),
	removedValues: z.record(z.string(), requestWellKnownValueList).optional(),
	scopesSupported: requestWellKnownValueDelta.optional(),
	claimsSupported: requestWellKnownValueDelta.optional(),
	enabled: z.boolean().optional(),
});
const requestCreateUpdateSSOOIDCApplicationRequest = z.strictObject({
	id: z.string().optional(),
	name: z.string(),
	description: z.string().optional(),
	enabled: z.boolean().optional(),
	logo: z.string().optional(),
	loginPageUrl: z.string().optional(),
	claims: z.array(z.string()).optional(),
	forceAuthentication: z.boolean().optional(),
	backChannelLogoutUrl: z.string().optional(),
	jwtBearerSettings: z
		.strictObject({
			issuers: z
				.record(z.string(), requestmanagementv1IssuerSettings)
				.optional(),
			jwtBearerGrantTypeAudienceToUse: z.string().optional(),
			jwtBearerGrantTypeScopeToUse: z.string().optional(),
			jwtBearerGrantTypeCustomClaimsToUse: z.string().optional(),
		})
		.optional(),
	customIdpInitiatedLoginPageUrl: z.string().optional(),
	sessionSettings: z
		.strictObject({
			enabled: z.boolean().optional(),
			userTemplateId: z.string().optional(),
			keyTemplateId: z.string().optional(),
			enableInactivity: z.boolean().optional(),
			inactivityTime: z.int().optional(),
			inactivityTimeUnit: z
				.enum(['seconds', 'minutes', 'hours', 'days', 'weeks', ''])
				.optional(),
		})
		.optional(),
	clientType: z.enum(['', 'confidential', 'public']).optional(),
	approvedRedirectUrls: z.array(z.string()).optional(),
	authorizationCodeDisabled: z.boolean().optional(),
	clientCredentialsDisabled: z.boolean().optional(),
	refreshTokenDisabled: z.boolean().optional(),
	jwtBearerDisabled: z.boolean().optional(),
	deviceCodeDisabled: z.boolean().optional(),
	forcePkce: z.boolean().optional(),
	clientId: z.string().optional(),
	clientSecret: z.string().optional(),
	defaultAudience: z
		.enum(['', 'projectId', 'clientId', 'appId', 'empty'])
		.optional(),
	trustedAppIds: z.array(z.string()).optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
	trustedAppsAudience: z
		.enum(['', 'projectId', 'clientId', 'appId', 'empty'])
		.optional(),
	serviceAccountRoles: z.array(requestSSOAppServiceAccountRole).optional(),
	mtlsClientAuthMethods: requestMTLSClientAuthenticationMethods.optional(),
	darkLogo: z.string().optional(),
	wellKnownCustomization: requestWellKnownCustomization.optional(),
	assignedRoleIds: z.array(z.string()).optional(),
	forceDpop: z.boolean().optional(),
	logoutPropagation: z.enum(['', 'allApps', 'none']).optional(),
	notifyOnForceLogout: z.boolean().optional(),
	noScopeBehavior: z
		.enum(['legacyNoScopePolicy', 'grantDefaultScopes', 'grantAllScopes'])
		.optional(),
	defaultScopes: z.array(z.string()).optional(),
});
const requestCreateUpdateSSOSAMLApplicationRequest = z.strictObject({
	id: z.string().optional(),
	name: z.string(),
	description: z.string().optional(),
	enabled: z.boolean().optional(),
	logo: z.string().optional(),
	loginPageUrl: z.string().optional(),
	useMetadataInfo: z.boolean().optional(),
	metadataUrl: z.string().optional(),
	entityId: z.string().optional(),
	acsUrl: z.string().optional(),
	certificate: z.string().optional(),
	attributeMapping: z.array(requestSAMLIDPAttributeMappingInfo).optional(),
	groupsMapping: z.array(requestSAMLIDPGroupsMappingInfo).optional(),
	acsAllowedCallbacks: z.array(z.string()).optional(),
	subjectNameIdType: z.string().optional(),
	subjectNameIdFormat: z
		.enum([
			'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
			'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
			'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
			'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
			'',
		])
		.optional(),
	defaultRelayState: z.string().optional(),
	forceAuthentication: z.boolean().optional(),
	logoutRedirectUrl: z.string().optional(),
	errorRedirectUrl: z.string().optional(),
	defaultSignatureAlgorithm: z.enum(['', 'sha256']).optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
	darkLogo: z.string().optional(),
	assignedRoleIds: z.array(z.string()).optional(),
	singleLogoutEnabled: z.boolean().optional(),
	spSingleLogoutUrl: z.string().optional(),
	spSingleLogoutBinding: z.enum(['', 'redirect', 'post', 'soap']).optional(),
	singleLogoutPropagation: z.enum(['', 'allApps', 'none']).optional(),
	singleLogoutScope: z.enum(['', 'session', 'allSessions']).optional(),
	notifyOnForceLogout: z.boolean().optional(),
});
const requestSSOApplicationPermission = z.strictObject({
	appId: z.string(),
	id: z.string().optional(),
	name: z.string(),
	description: z.string().optional(),
});
const requestSSOApplicationRole = z.strictObject({
	appId: z.string(),
	id: z.string().optional(),
	name: z.string(),
	description: z.string().optional(),
	permissionIds: z.array(z.string()).optional(),
	roleMappings: z.array(z.string()).optional(),
});
const responseAdditionalSSOConfiguration = z.object({
	ssoId: z.string().nullish(),
	name: z.string().nullish(),
	authType: z.enum(['none', 'saml', 'oidc', '']).nullish(),
});
const responseTenant = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	customAttributes: z.record(z.string(), z.string()).nullish(),
	selfProvisioningDomains: z.array(z.string()).nullish(),
	authType: z.string().nullish(),
	domains: z.array(z.string()).nullish(),
	createdTime: z.int().nullish(),
	disabled: z.boolean().nullish(),
	enforceSSO: z.boolean().nullish(),
	enforceSSOExclusions: z.array(z.string()).nullish(),
	federatedAppIds: z.array(z.string()).nullish(),
	parent: z.string().nullish(),
	successors: z.array(z.string()).nullish(),
	defaultRoles: z.array(z.string()).nullish(),
	roleInheritance: z.string().nullish(),
	additionalSSOConfigs: z.array(responseAdditionalSSOConfiguration).nullish(),
	approvedDomains: z.array(z.string()).nullish(),
	enforceSSOExclusionPermissions: z.array(z.string()).nullish(),
	permittedIps: z.array(z.string()).nullish(),
});
const responseUserMapping = z.object({
	name: z.string().nullish(),
	email: z.string().nullish(),
	username: z.string().nullish(),
	group: z.string().nullish(),
	givenName: z.string().nullish(),
	middleName: z.string().nullish(),
	familyName: z.string().nullish(),
	picture: z.string().nullish(),
	customAttributes: z.record(z.string(), z.string()).nullish(),
	verifiedEmail: z.string().nullish(),
	verifiedPhone: z.string().nullish(),
});
const responseRoleItem = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
});
const responseGroupsMapping = z.object({
	role: responseRoleItem.nullish(),
	groups: z.array(z.string()).nullish(),
});
const responseReBACGroupsMappingRelation = z.object({
	resource: z.string(),
	relationDefinition: z.string(),
	namespace: z.string(),
});
const responseReBACGroupsMapping = z.object({
	relations: z.array(responseReBACGroupsMappingRelation).nullish(),
});
const responseSamlSettingsResponse = z.object({
	idpEntityId: z.string().nullish(),
	idpSSOUrl: z.string().nullish(),
	idpCertificate: z.string().nullish(),
	idpMetadataUrl: z.string().nullish(),
	spEntityId: z.string().nullish(),
	spACSUrl: z.string().nullish(),
	spCertificate: z.string().nullish(),
	attributeMapping: responseUserMapping.nullish(),
	groupsMapping: z.array(responseGroupsMapping).nullish(),
	redirectUrl: z.string().nullish(),
	spSignCertificate: z.string().nullish(),
	subjectNameIdFormat: z.string().nullish(),
	defaultSSORoles: z.array(z.string()).nullish(),
	fgaMappings: z.record(z.string(), responseReBACGroupsMapping).nullish(),
	providerID: z.string().nullish(),
	scimProviderID: z.string().nullish(),
	configFGATenantIDResourcePrefix: z.string().nullish(),
	configFGATenantIDResourceSuffix: z.string().nullish(),
	idpAdditionalCertificates: z.array(z.string()).nullish(),
	groupsPriority: z.array(z.string()).nullish(),
	lastSuccessTestTime: z.int().nullish(),
	disableSignRequest: z.boolean().nullish(),
	acceptedAudiences: z.array(z.string()).nullish(),
	defaultFgaRelations: z.array(responseReBACGroupsMappingRelation).nullish(),
	singleLogoutEnabled: z.boolean().nullish(),
	idpSingleLogoutUrl: z.string().nullish(),
	spSingleLogoutUrl: z.string().nullish(),
});
const responseOAuthUserDataClaimsMapping = z.object({
	loginId: z.string().nullish(),
	username: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	verifiedEmail: z.string().nullish(),
	verifiedPhone: z.string().nullish(),
	picture: z.string().nullish(),
	givenName: z.string().nullish(),
	middleName: z.string().nullish(),
	familyName: z.string().nullish(),
	customAttributes: z.record(z.string(), z.string()).nullish(),
	group: z.string().nullish(),
});
const responseRoleMapping = z.object({
	groups: z.array(z.string()),
	roleName: z.string(),
});
const responseSSOOIDCSettings = z.object({
	name: z.string(),
	clientId: z.string(),
	redirectUrl: z.string().nullish(),
	authUrl: z.string(),
	userDataUrl: z.string().nullish(),
	scope: z.array(z.string()).nullish(),
	JWKsUrl: z.string().nullish(),
	userAttrMapping: responseOAuthUserDataClaimsMapping.nullish(),
	callbackDomain: z.string().nullish(),
	prompt: z
		.array(z.enum(['none', 'login', 'consent', 'select_account']))
		.nullish(),
	grantType: z.enum(['authorization_code', 'implicit', '']).nullish(),
	issuer: z.string().nullish(),
	groupsMapping: z.array(responseGroupsMapping).nullish(),
	defaultSSORoles: z.array(z.string()).nullish(),
	fgaMappings: z.record(z.string(), responseReBACGroupsMapping).nullish(),
	roleMappings: z.array(responseRoleMapping).nullish(),
	providerID: z.string().nullish(),
	scimProviderID: z.string().nullish(),
	groupsPriority: z.array(z.string()).nullish(),
	lastSuccessTestTime: z.int().nullish(),
	authenticationOnly: z.boolean().nullish(),
	replaceDefaultSSORoles: z.boolean().nullish(),
	usePkce: z.boolean().nullish(),
	jitDisabled: z.boolean().nullish(),
	defaultFgaRelations: z.array(responseReBACGroupsMappingRelation).nullish(),
	replaceDefaultFgaRelations: z.boolean().nullish(),
});
const responseLoadSSOSettingsResponse = z.object({
	tenant: responseTenant.nullish(),
	saml: responseSamlSettingsResponse.nullish(),
	oidc: responseSSOOIDCSettings.nullish(),
	ssoId: z.string().nullish(),
	name: z.string().nullish(),
	authenticationOnly: z.boolean().nullish(),
	jitDisabled: z.boolean().nullish(),
});
const requestConfigureSSORedirectURLRequest = z.strictObject({
	tenantId: z.string(),
	samlRedirectUrl: z.string().optional(),
	oauthRedirectUrl: z.string().optional(),
	ssoId: z.string().optional(),
});
const requestRoleMapping = z.strictObject({
	groups: z.array(z.string()),
	roleName: z.string(),
});
const requestReBACGroupsMappingRelation = z.strictObject({
	resource: z.string(),
	relationDefinition: z.string(),
	namespace: z.string(),
});
const requestReBACGroupsMapping = z.strictObject({
	relations: z.array(requestReBACGroupsMappingRelation).optional(),
});
const requestSSOSAMLSettings = z.strictObject({
	idpUrl: z.string(),
	entityId: z.string(),
	idpCert: z.string(),
	roleMappings: z.array(requestRoleMapping).optional(),
	attributeMapping: requestAttributeMapping.optional(),
	spEncryptionKey: z.string().optional(),
	spSignKey: z.string().optional(),
	subjectNameIdFormat: z
		.enum([
			'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
			'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
			'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
			'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
			'',
		])
		.optional(),
	spACSUrl: z.string().optional(),
	spEntityId: z.string().optional(),
	defaultSSORoles: z.array(z.string()).optional(),
	fgaMappings: z.record(z.string(), requestReBACGroupsMapping).optional(),
	configFGATenantIDResourcePrefix: z.string().optional(),
	configFGATenantIDResourceSuffix: z.string().optional(),
	idpAdditionalCerts: z.array(z.string()).optional(),
	groupsPriority: z.array(z.string()).optional(),
	disableSignRequest: z.boolean().optional(),
	authenticationOnly: z.boolean().optional(),
	replaceDefaultSSORoles: z.boolean().optional(),
	jitDisabled: z.boolean().optional(),
	acceptedAudiences: z.array(z.string()).optional(),
	replaceAcceptedAudiences: z.boolean().optional(),
	defaultFgaRelations: z.array(requestReBACGroupsMappingRelation).optional(),
	replaceDefaultFgaRelations: z.boolean().optional(),
	singleLogoutEnabled: z.boolean().optional(),
	idpSingleLogoutUrl: z.string().optional(),
});
const requestConfigureSSOSAMLSettingsRequest = z.strictObject({
	tenantId: z.string(),
	settings: requestSSOSAMLSettings,
	redirectUrl: z.string().optional(),
	domains: z.array(z.string()).optional(),
	ssoId: z.string().optional(),
});
const requestSSOSAMLByMetadataSettings = z.strictObject({
	idpMetadataUrl: z.string(),
	roleMappings: z.array(requestRoleMapping).optional(),
	attributeMapping: requestAttributeMapping.optional(),
	spEncryptionKey: z.string().optional(),
	spSignKey: z.string().optional(),
	subjectNameIdFormat: z
		.enum([
			'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
			'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
			'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
			'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
			'',
		])
		.optional(),
	spACSUrl: z.string().optional(),
	spEntityId: z.string().optional(),
	defaultSSORoles: z.array(z.string()).optional(),
	fgaMappings: z.record(z.string(), requestReBACGroupsMapping).optional(),
	configFGATenantIDResourcePrefix: z.string().optional(),
	configFGATenantIDResourceSuffix: z.string().optional(),
	groupsPriority: z.array(z.string()).optional(),
	entityId: z.string().optional(),
	disableSignRequest: z.boolean().optional(),
	authenticationOnly: z.boolean().optional(),
	replaceDefaultSSORoles: z.boolean().optional(),
	jitDisabled: z.boolean().optional(),
	acceptedAudiences: z.array(z.string()).optional(),
	replaceAcceptedAudiences: z.boolean().optional(),
	defaultFgaRelations: z.array(requestReBACGroupsMappingRelation).optional(),
	replaceDefaultFgaRelations: z.boolean().optional(),
	singleLogoutEnabled: z.boolean().optional(),
	idpSingleLogoutUrl: z.string().optional(),
});
const requestConfigureSSOSAMLSettingsByMetadataRequest = z.strictObject({
	tenantId: z.string(),
	settings: requestSSOSAMLByMetadataSettings,
	redirectUrl: z.string().optional(),
	domains: z.array(z.string()).optional(),
	ssoId: z.string().optional(),
});
const requestConfigureSSOAuthTypeRequest = z.strictObject({
	tenantId: z.string(),
	authType: z.enum(['none', 'saml', 'oidc']),
	ssoId: z.string().optional(),
});
const requestOAuthUserDataClaimsMapping = z.strictObject({
	loginId: z.string().optional(),
	username: z.string().optional(),
	name: z.string().optional(),
	email: z.string().optional(),
	verifiedEmail: z.string().optional(),
	verifiedPhone: z.string().optional(),
	picture: z.string().optional(),
	givenName: z.string().optional(),
	middleName: z.string().optional(),
	familyName: z.string().optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
	group: z.string().optional(),
});
const requestRoleItem = z.strictObject({
	id: z.string().optional(),
	name: z.string().optional(),
});
const requestGroupsMapping = z.strictObject({
	role: requestRoleItem.optional(),
	groups: z.array(z.string()).optional(),
});
const requestSSOOIDCSettings = z.strictObject({
	name: z.string(),
	clientId: z.string(),
	redirectUrl: z.string().optional(),
	authUrl: z.string(),
	userDataUrl: z.string().optional(),
	scope: z.array(z.string()).optional(),
	JWKsUrl: z.string().optional(),
	userAttrMapping: requestOAuthUserDataClaimsMapping.optional(),
	callbackDomain: z.string().optional(),
	prompt: z
		.array(z.enum(['none', 'login', 'consent', 'select_account']))
		.optional(),
	grantType: z.enum(['authorization_code', 'implicit', '']).optional(),
	issuer: z.string().optional(),
	groupsMapping: z.array(requestGroupsMapping).optional(),
	defaultSSORoles: z.array(z.string()).optional(),
	fgaMappings: z.record(z.string(), requestReBACGroupsMapping).optional(),
	roleMappings: z.array(requestRoleMapping).optional(),
	providerID: z.string().optional(),
	scimProviderID: z.string().optional(),
	groupsPriority: z.array(z.string()).optional(),
	lastSuccessTestTime: z.int().optional(),
	authenticationOnly: z.boolean().optional(),
	replaceDefaultSSORoles: z.boolean().optional(),
	usePkce: z.boolean().optional(),
	jitDisabled: z.boolean().optional(),
	defaultFgaRelations: z.array(requestReBACGroupsMappingRelation).optional(),
	replaceDefaultFgaRelations: z.boolean().optional(),
});
const requestConfigureSSOOIDCSettingsRequest = z.strictObject({
	tenantId: z.string(),
	settings: requestSSOOIDCSettings,
	domains: z.array(z.string()).optional(),
	ssoId: z.string().optional(),
});
const requestNewSSOSettingsRequest = z.strictObject({
	tenantId: z.string(),
	ssoId: z.string().optional(),
	displayName: z.string(),
});
const requestUpdateSSOProviderIDsRequest = z.strictObject({
	tenantId: z.string(),
	ssoId: z.string().optional(),
	samlProviderId: z
		.enum([
			'google',
			'okta',
			'entraid',
			'adfs',
			'pingfederate',
			'pingone',
			'onelogin',
			'keycloak',
			'jumpcloud',
			'auth0',
			'classlink',
			'cyberark',
			'descope',
			'duo',
			'lastpass',
			'miniorange',
			'salesforce',
		])
		.optional(),
	samlScimProviderId: z
		.enum([
			'google',
			'okta',
			'entraid',
			'adfs',
			'pingfederate',
			'pingone',
			'onelogin',
			'keycloak',
			'jumpcloud',
			'auth0',
			'classlink',
			'cyberark',
			'descope',
			'duo',
			'lastpass',
			'miniorange',
			'salesforce',
		])
		.optional(),
	oidcProviderId: z
		.enum([
			'google',
			'okta',
			'entraid',
			'adfs',
			'pingfederate',
			'pingone',
			'onelogin',
			'keycloak',
			'jumpcloud',
			'auth0',
			'classlink',
			'cyberark',
			'descope',
			'duo',
			'lastpass',
			'miniorange',
			'salesforce',
		])
		.optional(),
	oidcScimProviderId: z
		.enum([
			'google',
			'okta',
			'entraid',
			'adfs',
			'pingfederate',
			'pingone',
			'onelogin',
			'keycloak',
			'jumpcloud',
			'auth0',
			'classlink',
			'cyberark',
			'descope',
			'duo',
			'lastpass',
			'miniorange',
			'salesforce',
		])
		.optional(),
	xaaProviderId: z
		.enum([
			'google',
			'okta',
			'entraid',
			'adfs',
			'pingfederate',
			'pingone',
			'onelogin',
			'keycloak',
			'jumpcloud',
			'auth0',
			'classlink',
			'cyberark',
			'descope',
			'duo',
			'lastpass',
			'miniorange',
			'salesforce',
		])
		.optional(),
});
const requestMessagingTemplate = z.strictObject({
	type: z.enum(['email', 'text', 'voice']),
	method: z.string(),
	id: z.string().optional(),
	name: z.string(),
	body: z.string().optional(),
	subject: z.string().optional(),
	bodyPlainText: z.string().optional(),
	useBodyPlainText: z.boolean().optional(),
});
const requestCreateTenantRequest = z.strictObject({
	name: z.string(),
	id: z.string().optional(),
	selfProvisioningDomains: z.array(z.string()).optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
	authType: z.enum(['none', 'saml', 'oidc', '']).optional(),
	disabled: z.boolean().optional(),
	enforceSSO: z.boolean().optional(),
	enforceSSOExclusions: z.array(z.string()).optional(),
	federatedAppIds: z.array(z.string()).optional(),
	parent: z.string().optional(),
	roleInheritance: z.enum(['none', 'userOnly', '']).optional(),
	approvedDomains: z.array(z.string()).optional(),
	enforceSSOExclusionPermissions: z.array(z.string()).optional(),
	strict: z.boolean().optional(),
	permittedIps: z.array(z.string()).optional(),
});
const requestCreateTenantsBatchRequest = z.strictObject({
	tenants: z.array(requestCreateTenantRequest),
	strict: z.boolean().optional(),
});
const responseCreatedTenantResponse = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
});
const responseCreateTenantRequest = z.object({
	name: z.string(),
	id: z.string().nullish(),
	selfProvisioningDomains: z.array(z.string()).nullish(),
	customAttributes: z.record(z.string(), z.string()).nullish(),
	authType: z.enum(['none', 'saml', 'oidc', '']).nullish(),
	disabled: z.boolean().nullish(),
	enforceSSO: z.boolean().nullish(),
	enforceSSOExclusions: z.array(z.string()).nullish(),
	federatedAppIds: z.array(z.string()).nullish(),
	parent: z.string().nullish(),
	roleInheritance: z.enum(['none', 'userOnly', '']).nullish(),
	approvedDomains: z.array(z.string()).nullish(),
	enforceSSOExclusionPermissions: z.array(z.string()).nullish(),
	strict: z.boolean().nullish(),
	permittedIps: z.array(z.string()).nullish(),
});
const responseCreateTenantBatchFailureResponse = z.object({
	failure: z.string().nullish(),
	tenant: responseCreateTenantRequest.nullish(),
});
const requestUpdateTenantRequest = z.strictObject({
	id: z.string(),
	name: z.string(),
	selfProvisioningDomains: z.array(z.string()).optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
	authType: z.enum(['none', 'saml', 'oidc', '']).optional(),
	disabled: z.boolean().optional(),
	enforceSSO: z.boolean().optional(),
	enforceSSOExclusions: z.array(z.string()).optional(),
	federatedAppIds: z.array(z.string()).optional(),
	roleInheritance: z.enum(['none', 'userOnly', '']).optional(),
	approvedDomains: z.array(z.string()).optional(),
	enforceSSOExclusionPermissions: z.array(z.string()).optional(),
	strict: z.boolean().optional(),
	permittedIps: z.array(z.string()).optional(),
});
const requestUpdateTenantsBatchRequest = z.strictObject({
	tenants: z.array(requestUpdateTenantRequest),
	strict: z.boolean().optional(),
});
const responseUpdateTenantRequest = z.object({
	id: z.string(),
	name: z.string(),
	selfProvisioningDomains: z.array(z.string()).nullish(),
	customAttributes: z.record(z.string(), z.string()).nullish(),
	authType: z.enum(['none', 'saml', 'oidc', '']).nullish(),
	disabled: z.boolean().nullish(),
	enforceSSO: z.boolean().nullish(),
	enforceSSOExclusions: z.array(z.string()).nullish(),
	federatedAppIds: z.array(z.string()).nullish(),
	roleInheritance: z.enum(['none', 'userOnly', '']).nullish(),
	approvedDomains: z.array(z.string()).nullish(),
	enforceSSOExclusionPermissions: z.array(z.string()).nullish(),
	strict: z.boolean().nullish(),
	permittedIps: z.array(z.string()).nullish(),
});
const responseUpdateTenantBatchFailureResponse = z.object({
	failure: z.string().nullish(),
	tenant: responseUpdateTenantRequest.nullish(),
});
const requestPatchTenantRequest = z.strictObject({
	id: z.string().optional(),
	name: z.string().optional(),
	selfProvisioningDomains: z.array(z.string()).optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
	authType: z.string().optional(),
	disabled: z.boolean().optional(),
	enforceSSO: z.boolean().optional(),
	enforceSSOExclusions: z.array(z.string()).optional(),
	federatedAppIds: z.array(z.string()).optional(),
	roleInheritance: z.string().optional(),
	approvedDomains: z.array(z.string()).optional(),
	enforceSSOExclusionPermissions: z.array(z.string()).optional(),
	strict: z.boolean().optional(),
	permittedIps: z.array(z.string()).optional(),
});
const requestMoveTenantRequest = z.strictObject({
	id: z.string(),
	parentId: z.string().optional(),
});
const requestSearchTenantsRequest = z.strictObject({
	tenantIds: z.array(z.string()).optional(),
	tenantNames: z.array(z.string()).optional(),
	tenantSelfProvisioningDomains: z.array(z.string()).optional(),
	customAttributes: z.record(z.string(), z.string()).optional(),
	authType: z.enum(['none', 'saml', 'oidc', '']).optional(),
	tenantSSODomains: z.array(z.string()).optional(),
	parentTenantId: z.string().optional(),
	topLevelOnly: z.boolean().optional(),
});
const requestDeleteTenantsBatchRequest = z.strictObject({
	ids: z.array(z.string()),
	cascade: z.boolean().optional(),
});
const responseDeleteTenantBatchFailureResponse = z.object({
	failure: z.string().nullish(),
	id: z.string().nullish(),
});
const requestUpdateTenantDefaultRolesRequest = z.strictObject({
	id: z.string(),
	defaultRoles: z.array(z.string()).optional(),
});
const requestDeleteTenantRequest = z.strictObject({
	id: z.string(),
	cascade: z.boolean().optional(),
});
const responseSSOSetupSuiteSettingsDisabledFeatures = z.object({
	saml: z.boolean().nullish(),
	oidc: z.boolean().nullish(),
	scim: z.boolean().nullish(),
	ssoDomains: z.boolean().nullish(),
	groupMapping: z.boolean().nullish(),
	roleMapping: z.boolean().nullish(),
	fgaMapping: z.boolean().nullish(),
	sso: z.boolean().nullish(),
	audit: z.boolean().nullish(),
});
const responseSSOSetupSuiteSettings = z.object({
	enabled: z.boolean().nullish(),
	styleId: z.string().nullish(),
	disabledFeatures: responseSSOSetupSuiteSettingsDisabledFeatures.nullish(),
});
const requestSSOSetupSuiteSettingsDisabledFeatures = z.strictObject({
	saml: z.boolean().optional(),
	oidc: z.boolean().optional(),
	scim: z.boolean().optional(),
	ssoDomains: z.boolean().optional(),
	groupMapping: z.boolean().optional(),
	roleMapping: z.boolean().optional(),
	fgaMapping: z.boolean().optional(),
	sso: z.boolean().optional(),
	audit: z.boolean().optional(),
});
const requestSSOSetupSuiteSettings = z.strictObject({
	enabled: z.boolean().optional(),
	styleId: z.string().optional(),
	disabledFeatures: requestSSOSetupSuiteSettingsDisabledFeatures.optional(),
});
const requestConfigureTenantSettingsRequest = z.strictObject({
	tenantId: z.string(),
	domains: z.array(z.string()).optional(),
	selfProvisioningDomains: z.array(z.string()).optional(),
	authType: z.string().optional(),
	enabled: z.boolean().optional(),
	refreshTokenExpiration: z.int().optional(),
	refreshTokenExpirationUnit: z.string().optional(),
	sessionTokenExpiration: z.int().optional(),
	sessionTokenExpirationUnit: z.string().optional(),
	stepupTokenExpiration: z.int().optional(),
	stepupTokenExpirationUnit: z.string().optional(),
	enableInactivity: z.boolean().optional(),
	inactivityTime: z.int().optional(),
	inactivityTimeUnit: z.string().optional(),
	JITDisabled: z.boolean().optional(),
	ssoSetupSuiteSettings: requestSSOSetupSuiteSettings.optional(),
});
const operations = {
	'role.loadAllRoles': operation(
		'Load All Roles',
		'read',
		z.strictObject({}),
		z.object({ roles: z.array(responseRole) }),
		(a) => ({ path: `/v1/mgmt/role/all` }),
	),
	'project.loadProject': operation(
		'Load Project',
		'read',
		z.strictObject({}),
		z
			.object({
				id: z.string().nullish(),
				name: z.string().nullish(),
				tag: z.string().nullish(),
				environment: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['id', 'name', 'tag', 'environment', 'tags'].includes(k),
				),
			),
		(a) => ({ path: `/v1/mgmt/project` }),
	),
	'project.getProjectSettings': operation(
		'Get project settings',
		'read',
		z.strictObject({}),
		z
			.object({
				appUrl: z.string().nullish(),
				customDomain: z.string().nullish(),
				trustedDomains: z.string().nullish(),
				defaultNoSSOApps: z.boolean().nullish(),
				tenantUserIsolation: z.boolean().nullish(),
				testUserRegex: z.string().nullish(),
				testUserAllowFixedAuth: z.boolean().nullish(),
				testUserFixedAuthVerifierRegex: z.string().nullish(),
				allowAuthHostingIframeEmbedding: z.boolean().nullish(),
				disableAuthHosting: z.boolean().nullish(),
				appsCustomDomain: z.string().nullish(),
				userTemplateId: z.string().nullish(),
				keyTemplateId: z.string().nullish(),
				rotateJwt: z.boolean().nullish(),
				enableInactivity: z.boolean().nullish(),
				inactivityTime: z.int().nullish(),
				inactivityTimeUnit: z
					.enum(['seconds', 'minutes', 'hours', 'days', 'weeks', ''])
					.nullish(),
				maxConcurrentSessions: z.int().nullish(),
				enableInboundAppInactivity: z.boolean().nullish(),
				sessionMigration: z
					.object({
						vendor: z.enum(['', 'auth0', 'okta']).nullish(),
						clientId: z.string().nullish(),
						domain: z.string().nullish(),
						audience: z.string().nullish(),
						issuer: z.string().nullish(),
						userSyncType: z.enum(['matchOnly', 'jit', '']).nullish(),
						loginIdExternalUserSources: z.array(z.string()).nullish(),
						userMapping: z.array(responseExternalAuthUserMappingItem).nullish(),
					})
					.nullish(),
				projectSelfProvisioning: z.boolean().nullish(),
				inviteUrl: z.string().nullish(),
				inviteExpireUser: z.boolean().nullish(),
				inviteExpirationTime: z.int().nullish(),
				inviteExpirationTimeUnit: z
					.enum(['seconds', 'minutes', 'hours', 'days', 'weeks', ''])
					.nullish(),
				inviteMagicLink: z.boolean().nullish(),
				inviteSendEmail: z.boolean().nullish(),
				inviteSendSms: z.boolean().nullish(),
				inviteEmailConnectorId: z.string().nullish(),
				inviteEmailTemplateId: z.string().nullish(),
				inviteReminderEnabled: z.boolean().nullish(),
				inviteReminderInterval: z.int().nullish(),
				inviteReminderIntervalUnit: z
					.enum(['seconds', 'minutes', 'hours', 'days', 'weeks', ''])
					.nullish(),
				inviteReminderMaxCount: z.int().nullish(),
				inviteReminderEmailTemplateId: z.string().nullish(),
				inviteReminderSmsTemplateId: z.string().nullish(),
				trustedDeviceExtendOnTrustedLogin: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'appUrl',
						'customDomain',
						'trustedDomains',
						'defaultNoSSOApps',
						'tenantUserIsolation',
						'testUserRegex',
						'testUserAllowFixedAuth',
						'testUserFixedAuthVerifierRegex',
						'allowAuthHostingIframeEmbedding',
						'disableAuthHosting',
						'appsCustomDomain',
						'userTemplateId',
						'keyTemplateId',
						'rotateJwt',
						'enableInactivity',
						'inactivityTime',
						'inactivityTimeUnit',
						'maxConcurrentSessions',
						'enableInboundAppInactivity',
						'sessionMigration',
						'projectSelfProvisioning',
						'inviteUrl',
						'inviteExpireUser',
						'inviteExpirationTime',
						'inviteExpirationTimeUnit',
						'inviteMagicLink',
						'inviteSendEmail',
						'inviteSendSms',
						'inviteEmailConnectorId',
						'inviteEmailTemplateId',
						'inviteReminderEnabled',
						'inviteReminderInterval',
						'inviteReminderIntervalUnit',
						'inviteReminderMaxCount',
						'inviteReminderEmailTemplateId',
						'inviteReminderSmsTemplateId',
						'trustedDeviceExtendOnTrustedLogin',
					].includes(k),
				),
			),
		(a) => ({ path: `/v1/mgmt/project/settings` }),
	),
	'project.getProjectOIDCSettings': operation(
		'Get project OIDC settings',
		'read',
		z.strictObject({}),
		z
			.object({
				dynamicRegistration:
					responsemanagementv1McpServerDynamicClientRegistration.nullish(),
				cimdSettings: z
					.object({
						enabled: z.boolean().nullish(),
						domainPolicies: responseCIMDDomainPolicies.nullish(),
					})
					.nullish(),
				dynamicRegistrationTemplateId: z.string().nullish(),
				poppyDomains: z.json().nullish(),
				errorRedirectUrl: z.string().nullish(),
				inboundAuthorizationResponseIssDisabled: z.boolean().nullish(),
				federatedAuthorizationResponseIss: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'dynamicRegistration',
						'cimdSettings',
						'dynamicRegistrationTemplateId',
						'poppyDomains',
						'errorRedirectUrl',
						'inboundAuthorizationResponseIssDisabled',
						'federatedAuthorizationResponseIss',
					].includes(k),
				),
			),
		(a) => ({ path: `/v1/mgmt/project/oidc/settings` }),
	),
	'agentic.getGovernanceSettings': operation(
		'Get governance settings',
		'read',
		z.strictObject({}),
		z
			.object({
				configured: z.boolean().nullish(),
				autoApproval: z.boolean().nullish(),
				suiteDisabled: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['configured', 'autoApproval', 'suiteDisabled'].includes(k),
				),
			),
		(a) => ({ path: `/v1/mgmt/agentic/governance/settings` }),
	),
	'agentic.searchGovernanceAccessRequests': operation(
		'Search governance access requests',
		'read',
		z.strictObject({ body: requestSearchGovernanceAccessRequestsRequest }),
		z
			.object({
				requests: z.array(responseGovernanceAccessRequest).nullish(),
				total: z.int().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['requests', 'total'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/agentic/governance/requests/search`,
			method: 'POST',
			body: a.body,
		}),
	),
	'agentic.getGovernanceAccessRequest': operation(
		'Get governance access request',
		'read',
		z.strictObject({ body: z.strictObject({ id: z.string() }) }),
		z
			.object({
				id: z.string().nullish(),
				requestorUserId: z.string().nullish(),
				requestorName: z.string().nullish(),
				clientType: z.string().nullish(),
				grantTypes: z.array(z.string()).nullish(),
				targets: z.array(responseGovernanceAccessRequestTarget).nullish(),
				scopes: z.array(z.string()).nullish(),
				justification: z.string().nullish(),
				status: z.string().nullish(),
				resolvedByUserId: z.string().nullish(),
				resolvedByName: z.string().nullish(),
				resolutionNote: z.string().nullish(),
				clientId: z.string().nullish(),
				clientAppId: z.string().nullish(),
				createdTime: z.string().nullish(),
				modifiedTime: z.string().nullish(),
				clientName: z.string().nullish(),
				clientDeleted: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'id',
						'requestorUserId',
						'requestorName',
						'clientType',
						'grantTypes',
						'targets',
						'scopes',
						'justification',
						'status',
						'resolvedByUserId',
						'resolvedByName',
						'resolutionNote',
						'clientId',
						'clientAppId',
						'createdTime',
						'modifiedTime',
						'clientName',
						'clientDeleted',
					].includes(k),
				),
			),
		(a) => ({
			path: `/v1/mgmt/agentic/governance/requests/get`,
			method: 'POST',
			body: a.body,
		}),
	),
	'agentic.searchAgenticIdentities': operation(
		'Search agentic identities',
		'read',
		z.strictObject({ body: requestSearchAgenticIdentitiesRequest }),
		z
			.object({
				identities: z.array(responseAgenticIdentity).nullish(),
				total: z.int().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['identities', 'total'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/agentic/identities/search`,
			method: 'POST',
			body: a.body,
		}),
	),
	'audit.searchAudit': operation(
		'Search Audit',
		'read',
		z.strictObject({ body: requestSearchAuditRequest }),
		z
			.object({
				audits: z.array(responseAudit).nullish(),
				total: z.int().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['audits', 'total'].includes(k)),
			),
		(a) => ({ path: `/v1/mgmt/audit/search`, method: 'POST', body: a.body }),
	),
	'analytics.searchAnalytics': operation(
		'Search Analytics',
		'read',
		z.strictObject({ body: requestSearchAnalyticsRequest }),
		z.object({ analytics: z.array(responseAnalytic) }),
		(a) => ({
			path: `/v1/mgmt/analytics/search`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.loadUser': operation(
		'Load User',
		'read',
		z.strictObject({
			loginId: z.string().optional(),
			userId: z.string().optional(),
		}),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user`,
			query: { loginId: a['loginId'], userId: a['userId'] },
		}),
	),
	'user.userCustomAttributes': operation(
		'Get Available Custom Attributes',
		'read',
		z.strictObject({}),
		z
			.object({
				data: z.array(responsecustomattributesv1CustomAttribute).nullish(),
				total: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['data', 'total'].includes(k))),
		(a) => ({ path: `/v1/mgmt/user/customattributes` }),
	),
	'users.loadUsers': operation(
		'Load Users',
		'read',
		z.strictObject({ body: requestLoadUsersRequest }),
		z
			.object({
				users: z.array(responseResponseUser).nullish(),
				total: z.int().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['users', 'total'].includes(k)),
			),
		(a) => ({ path: `/v1/mgmt/users/load`, method: 'POST', body: a.body }),
	),
	'user.searchUsers': operation(
		'Search Users',
		'read',
		z.strictObject({ body: requestSearchUsersRequest }),
		z
			.object({
				users: z.array(responseResponseUser).nullish(),
				total: z.int().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['users', 'total'].includes(k)),
			),
		(a) => ({ path: `/v2/mgmt/user/search`, method: 'POST', body: a.body }),
	),
	'user.listTrustedDevicesForUsers': operation(
		'List Trusted Devices',
		'read',
		z.strictObject({ body: requestListTrustedDevicesForUsersRequest }),
		z.object({ devices: z.array(responseTrustedDevice) }),
		(a) => ({
			path: `/v1/mgmt/user/trusteddevices/list`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.listUserPasskeys': operation(
		'List User Passkeys',
		'read',
		z.strictObject({ body: z.strictObject({ loginId: z.string() }) }),
		z.object({ passkeys: z.array(responseUserPasskey) }),
		(a) => ({
			path: `/v1/mgmt/user/passkeys/list`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.listLogoutSessionsRanges': operation(
		'List Logout Sessions Rules',
		'read',
		z.strictObject({}),
		z.object({ ranges: z.array(responseSessionsLogoutResponse) }),
		(a) => ({ path: `/v1/mgmt/user/logout/sessions/list`, method: 'POST' }),
	),
	'user.getUserAttribute': operation(
		'Get user attribute',
		'read',
		z.strictObject({ name: z.string() }),
		z.object({
			name: z.string(),
			displayName: z.string(),
			type: z.enum([
				'string',
				'number',
				'boolean',
				'singleselect',
				'multiselect',
				'date',
				'monthday',
			]),
			options: z.json().nullish(),
			viewPermissions: z.json().nullish(),
			editPermissions: z.json().nullish(),
			tenantLevel: z.boolean().nullish(),
		}),
		(a) => ({ path: `/v1/mgmt/user/attribute`, query: { name: a['name'] } }),
	),
	'family.getFamilyCustomAttributes': operation(
		'Get Family Custom Attributes',
		'read',
		z.strictObject({}),
		z
			.object({
				data: z.array(responsecustomattributesv1CustomAttribute).nullish(),
				total: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['data', 'total'].includes(k))),
		(a) => ({ path: `/v1/mgmt/family/customattributes` }),
	),
	'family.searchFamilies': operation(
		'Search Families',
		'read',
		z.strictObject({ body: requestSearchFamiliesRequest }),
		z.object({ families: z.array(responseFamily) }),
		(a) => ({ path: `/v1/mgmt/family/search`, method: 'POST', body: a.body }),
	),
	'family.getFamilySettings': operation(
		'Get Family Settings',
		'read',
		z.strictObject({}),
		z
			.object({
				enabled: z.boolean().nullish(),
				maxFamilyMembers: z.int().nullish(),
				allowMultipleFamiliesUsers: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'enabled',
						'maxFamilyMembers',
						'allowMultipleFamiliesUsers',
					].includes(k),
				),
			),
		(a) => ({ path: `/v1/mgmt/family/settings` }),
	),
	'user.getUserFamilyScopedCustomAttributes': operation(
		'Get Family-Scoped User Custom Attributes',
		'read',
		z.strictObject({}),
		z
			.object({
				data: z.array(responsecustomattributesv1CustomAttribute).nullish(),
				total: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['data', 'total'].includes(k))),
		(a) => ({ path: `/v1/mgmt/user/families/customattributes` }),
	),
	'company.getCompanyAuditConnector': operation(
		'Get company audit connector',
		'read',
		z.strictObject({ id: z.string() }),
		z.object({
			id: z.string().nullish(),
			name: z.string(),
			type: z.string(),
			status: z.enum(['enabled', 'disabled', '']).nullish(),
			description: z.string().nullish(),
			configuration: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/v1/mgmt/company/audit/connector`,
			query: { id: a['id'] },
		}),
	),
	'company.loadAllCompanyAuditConnectors': operation(
		'Load all company audit connectors',
		'read',
		z.strictObject({}),
		z.object({ connectors: z.array(responseConnector) }),
		(a) => ({ path: `/v1/mgmt/company/audit/connectors` }),
	),
	'descoper.getDescoper': operation(
		'Get Descoper',
		'read',
		z.strictObject({ id: z.string() }),
		z.object({ descoper: responseDescoper }),
		(a) => ({ path: `/v1/mgmt/descoper`, query: { id: a['id'] } }),
	),
	'descoper.listDescoperRoles': operation(
		'List Descoper Roles',
		'read',
		z.strictObject({ includeBuiltIn: z.boolean().optional() }),
		z.object({ roles: z.array(responseDescoperRoleInfo) }),
		(a) => ({
			path: `/v1/mgmt/descoper/roles`,
			query: { includeBuiltIn: a['includeBuiltIn'] },
		}),
	),
	'descoper.listDescoperRolePermissionGroups': operation(
		'List Descoper Role Permission Groups',
		'read',
		z.strictObject({}),
		z.object({ permissionGroups: z.array(responseDescoperPermissionGroup) }),
		(a) => ({ path: `/v1/mgmt/descoper/roles/permissiongroups` }),
	),
	'emailverification.getEmailVerificationSettings': operation(
		'Get email verification settings',
		'read',
		z.strictObject({}),
		z.object({ enabled: z.boolean() }),
		(a) => ({ path: `/v1/mgmt/emailverification/settings` }),
	),
	'engine.loadEngine': operation(
		'Load engine by ID',
		'read',
		z.strictObject({ id: z.string() }),
		z.object({ engine: responseEngine }),
		(a) => ({ path: `/v1/mgmt/engine/load`, query: { id: a['id'] } }),
	),
	'engines.loadEngines': operation(
		'Load all engines',
		'read',
		z.strictObject({}),
		z.object({ engines: z.array(responseEngine) }),
		(a) => ({ path: `/v1/mgmt/engines/load` }),
	),
	'fga.check': operation(
		'Check FGA Permission',
		'read',
		z.strictObject({ body: requestCheckRequest }),
		z
			.object({
				tuples: z.array(responseCheckResponseTuple).nullish(),
				schemaVersion: z.string().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['tuples', 'schemaVersion'].includes(k)),
			),
		(a) => ({ path: `/v1/mgmt/fga/check`, method: 'POST', body: a.body }),
	),
	'fga.searchFGAMappableResources': operation(
		'Search for FGA mappable resources',
		'read',
		z.strictObject({ body: requestSearchFGAMappableResourcesRequest }),
		z.object({ mappableResources: z.array(responseMappableResources) }),
		(a) => ({
			path: `/v1/mgmt/fga/mappable/resources`,
			method: 'POST',
			body: a.body,
		}),
	),
	'fga.getFGASchema': operation(
		'Get FGA Schema',
		'read',
		z.strictObject({}),
		z
			.object({
				dsl: z.string().nullish(),
				schema: responseSchema.nullish(),
				version: z.string().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['dsl', 'schema', 'version'].includes(k)),
			),
		(a) => ({ path: `/v1/mgmt/fga/schema` }),
	),
	'fga.getFGAMappableSchema': operation(
		'Get Mappable Schema',
		'read',
		z.strictObject({
			tenantId: z.string(),
			resourcesLimit: z.string().optional(),
		}),
		z
			.object({
				schema: responseSchema.nullish(),
				mappableResources: z.array(responseMappableResources).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['schema', 'mappableResources'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/fga/mappable/schema`,
			query: { tenantId: a['tenantId'], resourcesLimit: a['resourcesLimit'] },
		}),
	),
	'fga.loadResourcesDetails': operation(
		'Load FGA Resources',
		'read',
		z.strictObject({ body: requestLoadResourcesDetailsRequest }),
		z.object({ resourcesDetails: z.array(responseResourceDetails) }),
		(a) => ({
			path: `/v1/mgmt/fga/resources/load`,
			method: 'POST',
			body: a.body,
		}),
	),
	'fga.getFGABackup': operation(
		'Get FGA Backup',
		'read',
		z.strictObject({ backupId: segment }),
		z.object({ backup: responseBackup }),
		(a) => ({
			path: `/v1/mgmt/fga/backup/${encodeURIComponent(a['backupId'])}`,
		}),
	),
	'fga.listFGABackups': operation(
		'List FGA Backups',
		'read',
		z.strictObject({}),
		z.object({ backups: z.array(responseBackup) }),
		(a) => ({ path: `/v1/mgmt/fga/backups` }),
	),
	'widget.listWidgets': operation(
		'List all widgets',
		'read',
		z.strictObject({}),
		z.object({ widgets: z.array(responseWidget) }),
		(a) => ({ path: `/v1/mgmt/widget/list` }),
	),
	'widget.getWidget': operation(
		'Get widget',
		'read',
		z.strictObject({ id: z.string() }),
		z.object({
			widgetId: z.string(),
			metadata: responseExportedWidgetMetadata,
			screens: z.array(responseExportedWidgetScreen).nullish(),
			flows: z.array(responseExportedFlow).nullish(),
		}),
		(a) => ({ path: `/v1/mgmt/widget`, query: { id: a['id'] } }),
	),
	'theme.getTenantTheme': operation(
		'Get Tenant Theme',
		'read',
		z.strictObject({ tenantId: segment }),
		z.object({
			styles: z.record(z.string(), z.json()),
			componentsVersion: z.string().nullish(),
		}),
		(a) => ({
			path: `/v1/mgmt/theme/tenant/${encodeURIComponent(a['tenantId'])}`,
		}),
	),
	'list.getList': operation(
		'Get List',
		'read',
		z.strictObject({ id: segment }),
		z.object({ list: responseList }),
		(a) => ({ path: `/v1/mgmt/list/${encodeURIComponent(a['id'])}` }),
	),
	'list.getListByName': operation(
		'Get List By Name',
		'read',
		z.strictObject({ name: segment }),
		z.object({ list: responseList }),
		(a) => ({ path: `/v1/mgmt/list/name/${encodeURIComponent(a['name'])}` }),
	),
	'list.getAllLists': operation(
		'Get All Lists',
		'read',
		z.strictObject({}),
		z.object({ lists: z.array(responseList) }),
		(a) => ({ path: `/v1/mgmt/list/all` }),
	),
	'list.checkIPInList': operation(
		'Check IP in List',
		'read',
		z.strictObject({
			body: z.strictObject({ id: z.string(), ip: z.string() }),
		}),
		z.object({ exists: z.boolean() }),
		(a) => ({ path: `/v1/mgmt/list/ip/check`, method: 'POST', body: a.body }),
	),
	'list.checkTextInList': operation(
		'Check Text in List',
		'read',
		z.strictObject({ body: requestCheckTextInListRequest }),
		z.object({ exists: z.boolean() }),
		(a) => ({ path: `/v1/mgmt/list/text/check`, method: 'POST', body: a.body }),
	),
	'wellknown.getWellKnownSettings': operation(
		'Get well-known settings',
		'read',
		z.strictObject({}),
		z
			.object({
				enabled: z.boolean().nullish(),
				hiddenFields: z.json().nullish(),
				removedValues: z.json().nullish(),
				scopesSupported: z
					.object({
						extra: z.array(z.string()).nullish(),
						excluded: z.array(z.string()).nullish(),
					})
					.nullish(),
				claimsSupported: z
					.object({
						extra: z.array(z.string()).nullish(),
						excluded: z.array(z.string()).nullish(),
					})
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'enabled',
						'hiddenFields',
						'removedValues',
						'scopesSupported',
						'claimsSupported',
					].includes(k),
				),
			),
		(a) => ({ path: `/v1/mgmt/wellknown/settings` }),
	),
	'permission.loadAllPermissions': operation(
		'Load All Permission',
		'read',
		z.strictObject({}),
		z.object({ permissions: z.array(responsePermission) }),
		(a) => ({ path: `/v1/mgmt/permission/all` }),
	),
	'policies.loadPolicyRule': operation(
		'Load policy rule',
		'read',
		z.strictObject({ body: z.strictObject({ id: z.string() }) }),
		z.object({ policyRule: responsePolicyRule }),
		(a) => ({
			path: `/v1/mgmt/policies/rule/load`,
			method: 'POST',
			body: a.body,
		}),
	),
	'policies.searchPolicyRules': operation(
		'Search policy rules',
		'read',
		z.strictObject({ body: requestSearchPolicyRulesRequest }),
		z
			.object({
				policyRules: z.array(responsePolicyRule).nullish(),
				total: z.int().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['policyRules', 'total'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/policies/rule/search`,
			method: 'POST',
			body: a.body,
		}),
	),
	'resource.loadResource': operation(
		'Load resource by ID',
		'read',
		z.strictObject({ id: z.string().optional() }),
		z.object({ resource: responseResource }),
		(a) => ({ path: `/v1/mgmt/resource/load`, query: { id: a['id'] } }),
	),
	'resource.loadResourceByURI': operation(
		'Load resource by URI',
		'read',
		z.strictObject({ uri: z.string() }),
		z.object({ resource: responseResource }),
		(a) => ({ path: `/v1/mgmt/resource/load/uri`, query: { uri: a['uri'] } }),
	),
	'resources.loadAllResources': operation(
		'Load all resources',
		'read',
		z.strictObject({}),
		z
			.object({
				resources: z.array(responseResource).nullish(),
				total: z.int().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['resources', 'total'].includes(k)),
			),
		(a) => ({ path: `/v1/mgmt/resources/load` }),
	),
	'resource.loadDynamicRegistrationTemplate': operation(
		'Load dynamic registration template',
		'read',
		z.strictObject({ id: z.string() }),
		z.object({ template: responseDynamicRegistrationTemplate }),
		(a) => ({
			path: `/v1/mgmt/resource/dynamic-registration-template/load`,
			query: { id: a['id'] },
		}),
	),
	'resource.loadAllDynamicRegistrationTemplates': operation(
		'Load all dynamic registration templates',
		'read',
		z.strictObject({}),
		z
			.object({
				templates: z.array(responseDynamicRegistrationTemplate).nullish(),
				total: z.int().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['templates', 'total'].includes(k)),
			),
		(a) => ({ path: `/v1/mgmt/resource/dynamic-registration-templates/load` }),
	),
	'role.searchRoles': operation(
		'Search Roles',
		'read',
		z.strictObject({ body: requestSearchRolesRequest }),
		z.object({ roles: z.array(responseRole) }),
		(a) => ({ path: `/v1/mgmt/role/search`, method: 'POST', body: a.body }),
	),
	'scopeClaimMapping.getScopeClaimMapping': operation(
		'Get Scope Claim Mapping',
		'read',
		z.strictObject({}),
		z.object({ mappings: z.array(responseScopeClaimMappingEntry) }),
		(a) => ({ path: `/v1/mgmt/scopeClaimMapping/get`, method: 'POST' }),
	),
	'sessionclassification.getSessionClassification': operation(
		'Get session classification',
		'read',
		z.strictObject({ name: z.string() }),
		z.object({
			name: z.string(),
			description: z.string().nullish(),
			sessionTimeLimitRule: z
				.enum([
					'SESSION_TIME_LIMIT_RULE_UNSPECIFIED',
					'SESSION_TIME_LIMIT_RULE_MIN_OF_TENANTS',
					'SESSION_TIME_LIMIT_RULE_PROJECT_SETTINGS',
					'SESSION_TIME_LIMIT_RULE_CURRENT_TENANT',
				])
				.nullish(),
			accessAllTenants: z.boolean().nullish(),
			maxConcurrentSessions: z.int().nullish(),
			createdTime: z.int().nullish(),
			modifiedTime: z.int().nullish(),
			version: z.int().nullish(),
		}),
		(a) => ({
			path: `/v1/mgmt/sessionclassification`,
			query: { name: a['name'] },
		}),
	),
	'sessionclassification.loadAllSessionClassifications': operation(
		'Load all session classifications',
		'read',
		z.strictObject({}),
		z.object({ classifications: z.array(responseSessionClassification) }),
		(a) => ({ path: `/v1/mgmt/sessionclassification/all` }),
	),
	'sso.loadAllSSOApplications': operation(
		'Load All Applications',
		'read',
		z.strictObject({}),
		z.object({ apps: z.array(responseSSOApplication) }),
		(a) => ({ path: `/v1/mgmt/sso/idp/apps/load` }),
	),
	'sso.loadSSOApplication': operation(
		'Load Application by ID',
		'read',
		z.strictObject({ id: z.string() }),
		z.object({
			id: z.string(),
			name: z.string(),
			description: z.string().nullish(),
			enabled: z.boolean().nullish(),
			logo: z.string().nullish(),
			appType: z.enum(['saml', 'oidc', 'custom', 'wsfed']),
			samlSettings: responseSSOApplicationSAMLSettings.nullish(),
			oidcSettings: responseSSOApplicationOIDCSettings.nullish(),
			customSettings: responseSSOApplicationCustomSettings.nullish(),
			wsfedSettings: responseSSOApplicationWSFedSettings.nullish(),
			trustedAppIds: z.array(z.string()).nullish(),
			customAttributes: z.record(z.string(), z.string()).nullish(),
			serviceAccountRoles: z.array(responseSSOAppServiceAccountRole).nullish(),
			createdTime: z.int().nullish(),
			darkLogo: z.string().nullish(),
			assignedRoleIds: z.array(z.string()).nullish(),
		}),
		(a) => ({ path: `/v1/mgmt/sso/idp/app/load`, query: { id: a['id'] } }),
	),
	'sso.sSOApplicationCustomAttributes': operation(
		'Get SSO application custom attribute definitions',
		'read',
		z.strictObject({}),
		z
			.object({
				data: z.array(responsecustomattributesv1CustomAttribute).nullish(),
				total: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['data', 'total'].includes(k))),
		(a) => ({ path: `/v1/mgmt/sso/idp/app/customattributes` }),
	),
	'sso.getSSOApplicationPermission': operation(
		'Get SSO application permission',
		'read',
		z.strictObject({ appId: z.string(), id: z.string() }),
		z.object({
			appId: z.string(),
			id: z.string().nullish(),
			name: z.string(),
			description: z.string().nullish(),
		}),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/permission`,
			query: { appId: a['appId'], id: a['id'] },
		}),
	),
	'sso.getSSOApplicationRole': operation(
		'Get SSO application role',
		'read',
		z.strictObject({ appId: z.string(), id: z.string() }),
		z.object({
			appId: z.string(),
			id: z.string().nullish(),
			name: z.string(),
			description: z.string().nullish(),
			permissionIds: z.array(z.string()).nullish(),
			roleMappings: z.array(z.string()).nullish(),
		}),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/role`,
			query: { appId: a['appId'], id: a['id'] },
		}),
	),
	'sso.loadSSOSettings': operation(
		"Get Tenant's SAML/OIDC Settings",
		'read',
		z.strictObject({ tenantId: z.string(), ssoId: z.string().optional() }),
		z
			.object({
				tenant: responseTenant.nullish(),
				saml: responseSamlSettingsResponse.nullish(),
				oidc: responseSSOOIDCSettings.nullish(),
				ssoId: z.string().nullish(),
				name: z.string().nullish(),
				authenticationOnly: z.boolean().nullish(),
				jitDisabled: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'tenant',
						'saml',
						'oidc',
						'ssoId',
						'name',
						'authenticationOnly',
						'jitDisabled',
					].includes(k),
				),
			),
		(a) => ({
			path: `/v2/mgmt/sso/settings`,
			query: { tenantId: a['tenantId'], ssoId: a['ssoId'] },
		}),
	),
	'sso.loadAllSSOSettings': operation(
		'Load all SSO Settings for a tenant',
		'read',
		z.strictObject({ tenantId: z.string() }),
		z.object({ SSOSettings: z.array(responseLoadSSOSettingsResponse) }),
		(a) => ({
			path: `/v2/mgmt/sso/settings/all`,
			query: { tenantId: a['tenantId'] },
		}),
	),
	'template.getMessagingTemplate': operation(
		'Get template',
		'read',
		z.strictObject({
			type: z.enum(['email', 'text', 'voice', '']),
			method: z.string(),
			id: z.string(),
		}),
		z.object({
			type: z.enum(['email', 'text', 'voice']),
			method: z.string(),
			id: z.string().nullish(),
			name: z.string(),
			body: z.string().nullish(),
			subject: z.string().nullish(),
			bodyPlainText: z.string().nullish(),
			useBodyPlainText: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/v1/mgmt/template`,
			query: { type: a['type'], method: a['method'], id: a['id'] },
		}),
	),
	'tenant.loadAllTenants': operation(
		'Load All Tenants',
		'read',
		z.strictObject({}),
		z.object({ tenants: z.array(responseTenant) }),
		(a) => ({ path: `/v1/mgmt/tenant/all` }),
	),
	'tenant.loadTenant': operation(
		'Load Tenant By ID',
		'read',
		z.strictObject({ id: z.string() }),
		z
			.object({
				id: z.string().nullish(),
				name: z.string().nullish(),
				customAttributes: z.record(z.string(), z.string()).nullish(),
				selfProvisioningDomains: z.array(z.string()).nullish(),
				authType: z.string().nullish(),
				domains: z.array(z.string()).nullish(),
				createdTime: z.int().nullish(),
				disabled: z.boolean().nullish(),
				enforceSSO: z.boolean().nullish(),
				enforceSSOExclusions: z.array(z.string()).nullish(),
				federatedAppIds: z.array(z.string()).nullish(),
				parent: z.string().nullish(),
				successors: z.array(z.string()).nullish(),
				defaultRoles: z.array(z.string()).nullish(),
				roleInheritance: z.string().nullish(),
				additionalSSOConfigs: z
					.array(responseAdditionalSSOConfiguration)
					.nullish(),
				approvedDomains: z.array(z.string()).nullish(),
				enforceSSOExclusionPermissions: z.array(z.string()).nullish(),
				permittedIps: z.array(z.string()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'id',
						'name',
						'customAttributes',
						'selfProvisioningDomains',
						'authType',
						'domains',
						'createdTime',
						'disabled',
						'enforceSSO',
						'enforceSSOExclusions',
						'federatedAppIds',
						'parent',
						'successors',
						'defaultRoles',
						'roleInheritance',
						'additionalSSOConfigs',
						'approvedDomains',
						'enforceSSOExclusionPermissions',
						'permittedIps',
					].includes(k),
				),
			),
		(a) => ({ path: `/v1/mgmt/tenant`, query: { id: a['id'] } }),
	),
	'tenant.searchTenants': operation(
		'Search Tenants',
		'read',
		z.strictObject({ body: requestSearchTenantsRequest }),
		z.object({ tenants: z.array(responseTenant) }),
		(a) => ({ path: `/v1/mgmt/tenant/search`, method: 'POST', body: a.body }),
	),
	'tenant.getTenantAttribute': operation(
		'Get tenant attribute',
		'read',
		z.strictObject({ name: z.string() }),
		z.object({
			name: z.string(),
			displayName: z.string(),
			type: z.enum([
				'string',
				'number',
				'boolean',
				'singleselect',
				'multiselect',
				'date',
				'monthday',
			]),
			options: z.json().nullish(),
			viewPermissions: z.json().nullish(),
			editPermissions: z.json().nullish(),
			tenantLevel: z.boolean().nullish(),
		}),
		(a) => ({ path: `/v1/mgmt/tenant/attribute`, query: { name: a['name'] } }),
	),
	'tenant.getTenantSettings': operation(
		'Get Tenant Session Settings',
		'read',
		z.strictObject({ id: z.string() }),
		z
			.object({
				domains: z.array(z.string()).nullish(),
				selfProvisioningDomains: z.array(z.string()).nullish(),
				authType: z.string().nullish(),
				enabled: z.boolean().nullish(),
				enableInactivity: z.boolean().nullish(),
				inactivityTime: z.int().nullish(),
				inactivityTimeUnit: z.string().nullish(),
				JITDisabled: z.boolean().nullish(),
				ssoSetupSuiteSettings: responseSSOSetupSuiteSettings.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'domains',
						'selfProvisioningDomains',
						'authType',
						'enabled',
						'enableInactivity',
						'inactivityTime',
						'inactivityTimeUnit',
						'JITDisabled',
						'ssoSetupSuiteSettings',
					].includes(k),
				),
			),
		(a) => ({ path: `/v1/mgmt/tenant/settings`, query: { id: a['id'] } }),
	),
	'project.updateProject': operation(
		'Update Project',
		'write',
		z.strictObject({ body: requestUpdateProjectRequest }),
		z
			.object({
				id: z.string().nullish(),
				name: z.string().nullish(),
				tag: z.string().nullish(),
				environment: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['id', 'name', 'tag', 'environment', 'tags'].includes(k),
				),
			),
		(a) => ({ path: `/v1/mgmt/project`, method: 'PUT', body: a.body }),
	),
	'project.createProject': operation(
		'Create Project',
		'write',
		z.strictObject({ body: requestCreateProjectRequest }),
		z
			.object({
				id: z.string().nullish(),
				name: z.string().nullish(),
				tag: z.string().nullish(),
				environment: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['id', 'name', 'tag', 'environment', 'tags'].includes(k),
				),
			),
		(a) => ({ path: `/v1/mgmt/project`, method: 'POST', body: a.body }),
	),
	'project.deleteProject': operation(
		'Delete Project',
		'destructive',
		z.strictObject({}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({ path: `/v1/mgmt/project`, method: 'DELETE', receipt: 200 }),
	),
	'project.updateProjectName': operation(
		'Rename Project',
		'write',
		z.strictObject({ body: z.strictObject({ name: z.string() }) }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/project/update/name`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'project.deleteProjectV1': operation(
		'Delete Project',
		'destructive',
		z.strictObject({}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({ path: `/v1/mgmt/project/delete`, method: 'POST', receipt: 200 }),
	),
	'project.updateProjectTags': operation(
		'Update Project Tags',
		'write',
		z.strictObject({
			body: z.strictObject({ tags: z.array(z.string()).optional() }),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/project/update/tags`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'project.setProjectSettings': operation(
		'Set project settings',
		'write',
		z.strictObject({ body: requestProjectSettings }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/project/settings`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'project.updateProjectOIDCSettings': operation(
		'Update project OIDC settings',
		'write',
		z.strictObject({ body: requestProjectOIDCSettings }),
		z
			.object({
				dynamicRegistration:
					responsemanagementv1McpServerDynamicClientRegistration.nullish(),
				cimdSettings: z
					.object({
						enabled: z.boolean().nullish(),
						domainPolicies: responseCIMDDomainPolicies.nullish(),
					})
					.nullish(),
				dynamicRegistrationTemplateId: z.string().nullish(),
				poppyDomains: z.json().nullish(),
				errorRedirectUrl: z.string().nullish(),
				inboundAuthorizationResponseIssDisabled: z.boolean().nullish(),
				federatedAuthorizationResponseIss: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'dynamicRegistration',
						'cimdSettings',
						'dynamicRegistrationTemplateId',
						'poppyDomains',
						'errorRedirectUrl',
						'inboundAuthorizationResponseIssDisabled',
						'federatedAuthorizationResponseIss',
					].includes(k),
				),
			),
		(a) => ({
			path: `/v1/mgmt/project/oidc/settings`,
			method: 'POST',
			body: a.body,
		}),
	),
	'agentic.setGovernanceSettings': operation(
		'Update governance settings',
		'destructive',
		z.strictObject({ body: requestAgenticGovernanceSettings }),
		z
			.object({
				configured: z.boolean().nullish(),
				autoApproval: z.boolean().nullish(),
				suiteDisabled: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['configured', 'autoApproval', 'suiteDisabled'].includes(k),
				),
			),
		(a) => ({
			path: `/v1/mgmt/agentic/governance/settings`,
			method: 'POST',
			body: a.body,
		}),
	),
	'agentic.resolveGovernanceAccessRequest': operation(
		'Resolve governance access request',
		'destructive',
		z.strictObject({ body: requestResolveGovernanceAccessRequestRequest }),
		z
			.object({
				id: z.string().nullish(),
				requestorUserId: z.string().nullish(),
				requestorName: z.string().nullish(),
				clientType: z.string().nullish(),
				grantTypes: z.array(z.string()).nullish(),
				targets: z.array(responseGovernanceAccessRequestTarget).nullish(),
				scopes: z.array(z.string()).nullish(),
				justification: z.string().nullish(),
				status: z.string().nullish(),
				resolvedByUserId: z.string().nullish(),
				resolvedByName: z.string().nullish(),
				resolutionNote: z.string().nullish(),
				clientId: z.string().nullish(),
				clientAppId: z.string().nullish(),
				createdTime: z.string().nullish(),
				modifiedTime: z.string().nullish(),
				clientName: z.string().nullish(),
				clientDeleted: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'id',
						'requestorUserId',
						'requestorName',
						'clientType',
						'grantTypes',
						'targets',
						'scopes',
						'justification',
						'status',
						'resolvedByUserId',
						'resolvedByName',
						'resolutionNote',
						'clientId',
						'clientAppId',
						'createdTime',
						'modifiedTime',
						'clientName',
						'clientDeleted',
					].includes(k),
				),
			),
		(a) => ({
			path: `/v1/mgmt/agentic/governance/requests/resolve`,
			method: 'POST',
			body: a.body,
		}),
	),
	'agentic.createGovernanceAccessRequest': operation(
		'Create governance access request',
		'destructive',
		z.strictObject({ body: requestCreateGovernanceAccessRequestRequest }),
		z
			.object({
				id: z.string().nullish(),
				requestorUserId: z.string().nullish(),
				requestorName: z.string().nullish(),
				clientType: z.string().nullish(),
				grantTypes: z.array(z.string()).nullish(),
				targets: z.array(responseGovernanceAccessRequestTarget).nullish(),
				scopes: z.array(z.string()).nullish(),
				justification: z.string().nullish(),
				status: z.string().nullish(),
				resolvedByUserId: z.string().nullish(),
				resolvedByName: z.string().nullish(),
				resolutionNote: z.string().nullish(),
				clientId: z.string().nullish(),
				clientAppId: z.string().nullish(),
				createdTime: z.string().nullish(),
				modifiedTime: z.string().nullish(),
				clientName: z.string().nullish(),
				clientDeleted: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'id',
						'requestorUserId',
						'requestorName',
						'clientType',
						'grantTypes',
						'targets',
						'scopes',
						'justification',
						'status',
						'resolvedByUserId',
						'resolvedByName',
						'resolutionNote',
						'clientId',
						'clientAppId',
						'createdTime',
						'modifiedTime',
						'clientName',
						'clientDeleted',
					].includes(k),
				),
			),
		(a) => ({
			path: `/v1/mgmt/agentic/governance/requests/create`,
			method: 'POST',
			body: a.body,
		}),
	),
	'agentic.revokeAgenticIdentities': operation(
		'Revoke agentic identities',
		'destructive',
		z.strictObject({ body: requestRevokeAgenticIdentitiesRequest }),
		z.object({ revoked: z.int() }),
		(a) => ({
			path: `/v1/mgmt/agentic/identities/revoke`,
			method: 'POST',
			body: a.body,
		}),
	),
	'agentic.blockXAAAgenticIdentities': operation(
		'Block XAA agentic identities',
		'destructive',
		z.strictObject({
			body: z.strictObject({ consentIds: z.array(z.string()) }),
		}),
		z
			.object({
				identities: z.array(responseAgenticIdentity).nullish(),
				skippedConsentIds: z.array(z.string()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['identities', 'skippedConsentIds'].includes(k),
				),
			),
		(a) => ({
			path: `/v1/mgmt/agentic/identities/xaa/block`,
			method: 'POST',
			body: a.body,
		}),
	),
	'agentic.unblockXAAAgenticIdentities': operation(
		'Unblock XAA agentic identities',
		'destructive',
		z.strictObject({
			body: z.strictObject({ consentIds: z.array(z.string()) }),
		}),
		z
			.object({
				identities: z.array(responseAgenticIdentity).nullish(),
				skippedConsentIds: z.array(z.string()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['identities', 'skippedConsentIds'].includes(k),
				),
			),
		(a) => ({
			path: `/v1/mgmt/agentic/identities/xaa/unblock`,
			method: 'POST',
			body: a.body,
		}),
	),
	'audit.createAuditEvent': operation(
		'Create Audit Event',
		'write',
		z.strictObject({ body: requestCreateAuditRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/audit/event`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'user.createUserCustomAttribute': operation(
		'Create a Custom Attributes',
		'destructive',
		z.strictObject({ body: requestCreateCustomAttributesRequest }),
		z
			.object({
				data: z.array(responsecustomattributesv1CustomAttribute).nullish(),
				total: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['data', 'total'].includes(k))),
		(a) => ({
			path: `/v1/mgmt/user/customattribute/create`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.deleteUserCustomAttribute': operation(
		'Delete a Custom Attributes',
		'destructive',
		z.strictObject({ body: requestDeleteCustomAttributesRequest }),
		z
			.object({
				data: z.array(responsecustomattributesv1CustomAttribute).nullish(),
				total: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['data', 'total'].includes(k))),
		(a) => ({
			path: `/v1/mgmt/user/customattribute/delete`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.patchUserBatch': operation(
		'Patch Users Batch',
		'destructive',
		z.strictObject({ body: requestPatchUserBatchRequest }),
		z
			.object({
				patchedUsers: z.array(responseResponseUser).nullish(),
				failedUsers: z.array(responsePatchUserBatchFailureResponse).nullish(),
				additionalErrors: z.record(z.string(), z.string()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['patchedUsers', 'failedUsers', 'additionalErrors'].includes(k),
				),
			),
		(a) => ({
			path: `/v1/mgmt/user/patch/batch`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'user.createUser': operation(
		'Create User',
		'destructive',
		z.strictObject({ body: requestCreateUserRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({ path: `/v1/mgmt/user/create`, method: 'POST', body: a.body }),
	),
	'user.createUsers': operation(
		'Batch Create Users',
		'destructive',
		z.strictObject({ body: requestCreateUsersRequest }),
		z
			.object({
				createdUsers: z.array(responseResponseUser).nullish(),
				failedUsers: z.array(responseCreateUsersFailureResponse).nullish(),
				additionalErrors: z.record(z.string(), z.string()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['createdUsers', 'failedUsers', 'additionalErrors'].includes(k),
				),
			),
		(a) => ({
			path: `/v1/mgmt/user/create/batch`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUser': operation(
		'Update User',
		'destructive',
		z.strictObject({ body: requestUpdateUserRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({ path: `/v1/mgmt/user/update`, method: 'POST', body: a.body }),
	),
	'user.updateUserRecoveryEmail': operation(
		'Update User Recovery Email',
		'destructive',
		z.strictObject({ body: requestUpdateUserRecoveryEmailRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/recovery/email`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUserRecoveryPhone': operation(
		'Update User Recovery Phone',
		'destructive',
		z.strictObject({ body: requestUpdateUserRecoveryPhoneRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/recovery/phone`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.patchUser': operation(
		'Patch User',
		'destructive',
		z.strictObject({ body: requestPatchUserRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({ path: `/v1/mgmt/user/patch`, method: 'PATCH', body: a.body }),
	),
	'user.updateUserStatus': operation(
		'Update User Status',
		'destructive',
		z.strictObject({ body: requestUpdateUserStatusRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/status`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUserEmail': operation(
		'Update User Email',
		'destructive',
		z.strictObject({ body: requestUpdateUserEmailRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/email`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUserLoginID': operation(
		'Update User Login ID',
		'destructive',
		z.strictObject({ body: requestUpdateUserLoginIDRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/loginid`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUserPhone': operation(
		'Update User Phone',
		'destructive',
		z.strictObject({ body: requestUpdateUserPhoneRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/phone`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUserDisplayName': operation(
		'Update User Display Name',
		'destructive',
		z.strictObject({ body: requestUpdateUserDisplayNameRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/name`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUserAddRoles': operation(
		'Update User Add Roles',
		'destructive',
		z.strictObject({ body: requestUpdateUserRolesRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/role/add`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUserPicture': operation(
		'Update User Picture',
		'destructive',
		z.strictObject({ body: requestUpdateUserPictureRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/picture`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUserCustomAttribute': operation(
		'Update User Custom Attribute',
		'destructive',
		z.strictObject({ body: requestUpdateUserCustomAttributeRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/customAttribute`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.usersAuthHistoryV2': operation(
		'Users Authentication History V2',
		'destructive',
		z.strictObject({ body: requestUsersAuthHistoryRequest }),
		z.object({ usersAuthHistory: z.array(responseUserAuthHistory) }),
		(a) => ({ path: `/v2/mgmt/user/history`, method: 'POST', body: a.body }),
	),
	'user.expireUserPassword': operation(
		'Expire User Passwsord',
		'destructive',
		z.strictObject({
			body: z.strictObject({ loginId: z.string().optional() }),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/user/password/expire`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'user.removeUserPasskey': operation(
		'Remove User Passkey',
		'destructive',
		z.strictObject({ body: requestRemoveUserPasskeyRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/user/passkey/delete`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'user.removeUserRecoveryCodes': operation(
		'Remove User Recovery Codes',
		'destructive',
		z.strictObject({
			body: z.strictObject({ loginId: z.string().optional() }),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/user/recovery-codes/delete`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'user.updateUserRemoveTrustedDevices': operation(
		'Delete Trusted Devices',
		'destructive',
		z.strictObject({ body: requestUpdateUserRemoveTrustedDevicesRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/user/trusteddevices/remove`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'user.removeUserTOTP': operation(
		"Delete User's TOTP Seed",
		'destructive',
		z.strictObject({ body: z.strictObject({ loginId: z.string() }) }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/user/totp/delete`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'user.updateUserAddFamilies': operation(
		'Update User Add Families',
		'destructive',
		z.strictObject({ body: requestUpdateUserAddFamiliesRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/family/add`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.logoutAllUsersDevices': operation(
		'Logout Users from All Devices',
		'destructive',
		z.strictObject({ body: requestUsersLogoutRequest }),
		z.object({ notFoundIdentifiers: z.array(z.string()) }),
		(a) => ({
			path: `/v1/mgmt/user/logout/batch`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUserRemoveFamilies': operation(
		'Update User Remove Families',
		'destructive',
		z.strictObject({ body: requestUpdateUserRemoveFamiliesRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/family/remove`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUserAddTenant': operation(
		'Update User Add Tenant',
		'destructive',
		z.strictObject({ body: requestUpdateUserTenantRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/tenant/add`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.logoutSessionsCreatedInRange': operation(
		'Logout Sessions Created in a Time Range',
		'destructive',
		z.strictObject({ body: requestSessionsLogoutRequest }),
		z
			.object({
				after: z.string().nullish(),
				before: z.string().nullish(),
				sessionTypes: z.array(z.string()).nullish(),
				id: z.string().nullish(),
				createdTime: z.string().nullish(),
				createdBy: z.string().nullish(),
				expireTime: z.string().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'after',
						'before',
						'sessionTypes',
						'id',
						'createdTime',
						'createdBy',
						'expireTime',
					].includes(k),
				),
			),
		(a) => ({
			path: `/v1/mgmt/user/logout/sessions`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUserRemoveTenant': operation(
		'Update User Remove Tenant',
		'destructive',
		z.strictObject({ body: requestUpdateUserTenantRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/tenant/remove`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUserAddRolesV2': operation(
		'Update User Add Roles',
		'destructive',
		z.strictObject({ body: requestUpdateUserRolesRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v2/mgmt/user/update/role/add`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.deleteLogoutSessionsRange': operation(
		'Delete Logout Sessions Rule',
		'destructive',
		z.strictObject({ body: z.strictObject({ id: z.string() }) }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/user/logout/sessions/delete`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'user.updateUserSetRoles': operation(
		"Set User's Roles",
		'destructive',
		z.strictObject({ body: requestUpdateUserRolesRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/role/set`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.logoutUserSession': operation(
		'Logout User from a Single Session',
		'destructive',
		z.strictObject({ body: requestUserSessionLogoutRequest }),
		z.object({ alreadyRevoked: z.boolean() }),
		(a) => ({
			path: `/v1/mgmt/user/logout/session`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUserRemoveRoles': operation(
		'Update User Remove Roles',
		'destructive',
		z.strictObject({ body: requestUpdateUserRolesRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/role/remove`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUserAddSSOApps': operation(
		'Add Application to User',
		'destructive',
		z.strictObject({ body: requestUpdateUserSSOAppsRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/ssoapp/add`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUserSetSSOApps': operation(
		'Set Applications to User',
		'destructive',
		z.strictObject({ body: requestUpdateUserSSOAppsRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/ssoapp/set`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.updateUserRemoveSSOApps': operation(
		'Remove Application to User',
		'destructive',
		z.strictObject({ body: requestUpdateUserSSOAppsRequest }),
		z
			.object({
				user: responseResponseUser.nullish(),
				created: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['user', 'created'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/user/update/ssoapp/remove`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.logoutAllUserDevices': operation(
		'Log user out of all sessions',
		'destructive',
		z.strictObject({ body: requestUserLogoutRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/user/logout`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'user.removeUserPasskeys': operation(
		"Delete User's Passkeys",
		'destructive',
		z.strictObject({ body: requestRemoveUserPasskeysRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/user/passkeys/delete`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'user.deleteUser': operation(
		'Delete User',
		'destructive',
		z.strictObject({ body: requestDeleteUserRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/user/delete`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'user.deleteUsers': operation(
		'Batch Delete Users',
		'destructive',
		z.strictObject({ body: requestDeleteUsersRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/user/delete/batch`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'user.setUserAttribute': operation(
		'Set user attribute',
		'destructive',
		z.strictObject({ body: requestmanagementv1CustomAttribute }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/user/attribute`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'user.deleteUserAttribute': operation(
		'Delete user attribute',
		'destructive',
		z.strictObject({ name: z.string() }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/user/attribute`,
			method: 'DELETE',
			query: { name: a['name'] },
			receipt: 200,
		}),
	),
	'family.createFamily': operation(
		'Create Family',
		'write',
		z.strictObject({ body: requestCreateFamilyRequest }),
		z.object({ family: responseFamily }),
		(a) => ({ path: `/v1/mgmt/family/create`, method: 'POST', body: a.body }),
	),
	'family.createFamilyCustomAttribute': operation(
		'Create Family Custom Attribute',
		'write',
		z.strictObject({ body: requestCreateCustomAttributesRequest }),
		z
			.object({
				data: z.array(responsecustomattributesv1CustomAttribute).nullish(),
				total: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['data', 'total'].includes(k))),
		(a) => ({
			path: `/v1/mgmt/family/customattribute/create`,
			method: 'POST',
			body: a.body,
		}),
	),
	'family.deleteFamilyCustomAttribute': operation(
		'Delete Family Custom Attribute',
		'destructive',
		z.strictObject({ body: requestDeleteCustomAttributesRequest }),
		z
			.object({
				data: z.array(responsecustomattributesv1CustomAttribute).nullish(),
				total: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['data', 'total'].includes(k))),
		(a) => ({
			path: `/v1/mgmt/family/customattribute/delete`,
			method: 'POST',
			body: a.body,
		}),
	),
	'family.createFamilyDependent': operation(
		'Create Family Dependent',
		'write',
		z.strictObject({ body: requestCreateFamilyDependentRequest }),
		z.object({ user: responseResponseUser }),
		(a) => ({
			path: `/v1/mgmt/family/dependent/create`,
			method: 'POST',
			body: a.body,
		}),
	),
	'family.setFamilySettings': operation(
		'Set Family Settings',
		'write',
		z.strictObject({ body: requestSetFamilySettingsRequest }),
		z
			.object({
				enabled: z.boolean().nullish(),
				maxFamilyMembers: z.int().nullish(),
				allowMultipleFamiliesUsers: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'enabled',
						'maxFamilyMembers',
						'allowMultipleFamiliesUsers',
					].includes(k),
				),
			),
		(a) => ({ path: `/v1/mgmt/family/settings`, method: 'POST', body: a.body }),
	),
	'family.updateFamily': operation(
		'Update Family',
		'write',
		z.strictObject({ body: requestUpdateFamilyRequest }),
		z.object({ family: responseFamily }),
		(a) => ({ path: `/v1/mgmt/family/update`, method: 'POST', body: a.body }),
	),
	'user.createUserFamilyScopedCustomAttribute': operation(
		'Create Family-Scoped User Custom Attribute',
		'destructive',
		z.strictObject({ body: requestCreateCustomAttributesRequest }),
		z
			.object({
				data: z.array(responsecustomattributesv1CustomAttribute).nullish(),
				total: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['data', 'total'].includes(k))),
		(a) => ({
			path: `/v1/mgmt/user/families/customattribute/create`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.deleteUserFamilyScopedCustomAttribute': operation(
		'Delete Family-Scoped User Custom Attribute',
		'destructive',
		z.strictObject({ body: requestDeleteCustomAttributesRequest }),
		z
			.object({
				data: z.array(responsecustomattributesv1CustomAttribute).nullish(),
				total: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['data', 'total'].includes(k))),
		(a) => ({
			path: `/v1/mgmt/user/families/customattribute/delete`,
			method: 'POST',
			body: a.body,
		}),
	),
	'fga.dryRunSchema': operation(
		'Validate an authz schema and preview the changes',
		'write',
		z.strictObject({ body: z.strictObject({ dsl: z.string() }) }),
		z.object({ deletesPreview: responseSaveSchemaDryDeletes }),
		(a) => ({
			path: `/v1/mgmt/fga/schema/dryrun`,
			method: 'POST',
			body: a.body,
		}),
	),
	'company.updateCompanyAuditConnector': operation(
		'Update company audit connector',
		'write',
		z.strictObject({ body: requestConnector }),
		z.object({
			id: z.string().nullish(),
			name: z.string(),
			type: z.string(),
			status: z.enum(['enabled', 'disabled', '']).nullish(),
			description: z.string().nullish(),
			configuration: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/v1/mgmt/company/audit/connector`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'company.createCompanyAuditConnector': operation(
		'Create company audit connector',
		'write',
		z.strictObject({ body: requestConnector }),
		z.object({
			id: z.string().nullish(),
			name: z.string(),
			type: z.string(),
			status: z.enum(['enabled', 'disabled', '']).nullish(),
			description: z.string().nullish(),
			configuration: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/v1/mgmt/company/audit/connector`,
			method: 'POST',
			body: a.body,
		}),
	),
	'company.deleteCompanyAuditConnector': operation(
		'Delete company audit connector',
		'destructive',
		z.strictObject({ id: z.string() }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/company/audit/connector`,
			method: 'DELETE',
			query: { id: a['id'] },
			receipt: 200,
		}),
	),
	'descoper.createDescopers': operation(
		'Create Descoper',
		'destructive',
		z.strictObject({ body: requestCreateDescopersRequest }),
		z
			.object({
				descopers: z.array(responseDescoper).nullish(),
				total: z.int().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['descopers', 'total'].includes(k)),
			),
		(a) => ({ path: `/v1/mgmt/descoper`, method: 'PUT', body: a.body }),
	),
	'descoper.updateDescoper': operation(
		'Update Descoper',
		'destructive',
		z.strictObject({ body: requestUpdateDescoperRequest }),
		z.object({ descoper: responseDescoper }),
		(a) => ({ path: `/v1/mgmt/descoper`, method: 'PATCH', body: a.body }),
	),
	'descoper.createDescoperRole': operation(
		'Create Descoper Role',
		'destructive',
		z.strictObject({ body: requestCreateDescoperRoleRequest }),
		z.object({ role: responseDescoperRoleInfo }),
		(a) => ({ path: `/v1/mgmt/descoper/role`, method: 'PUT', body: a.body }),
	),
	'descoper.updateDescoperRole': operation(
		'Update Descoper Role',
		'destructive',
		z.strictObject({ body: requestUpdateDescoperRoleRequest }),
		z.object({ role: responseDescoperRoleInfo }),
		(a) => ({ path: `/v1/mgmt/descoper/role`, method: 'PATCH', body: a.body }),
	),
	'emailverification.setEmailVerificationSettings': operation(
		'Set email verification settings',
		'write',
		z.strictObject({ body: z.strictObject({ enabled: z.boolean() }) }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/emailverification/settings`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'engine.createEngine': operation(
		'Create engine',
		'write',
		z.strictObject({ body: z.strictObject({ name: z.string() }) }),
		z.object({ engine: responseEngine }),
		(a) => ({ path: `/v1/mgmt/engine/create`, method: 'POST', body: a.body }),
	),
	'engine.updateEngine': operation(
		'Update engine',
		'write',
		z.strictObject({
			body: z.strictObject({ id: z.string(), name: z.string() }),
		}),
		z.object({ engine: responseEngine }),
		(a) => ({ path: `/v1/mgmt/engine/update`, method: 'POST', body: a.body }),
	),
	'fga.authZenEvaluation': operation(
		'AuthZEN Access Evaluation',
		'write',
		z.strictObject({ body: requestAuthZenEvaluationRequest }),
		z
			.object({
				decision: z.boolean().nullish(),
				context: z.record(z.string(), z.json()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['decision', 'context'].includes(k)),
			),
		(a) => ({
			path: `/v1/mgmt/fga/authzen/access/v1/evaluation`,
			method: 'POST',
			body: a.body,
		}),
	),
	'fga.authZenEvaluations': operation(
		'AuthZEN Access Evaluations',
		'write',
		z.strictObject({ body: requestAuthZenEvaluationsRequest }),
		z.object({ evaluations: z.array(responseAuthZenEvaluationResponse) }),
		(a) => ({
			path: `/v1/mgmt/fga/authzen/access/v1/evaluations`,
			method: 'POST',
			body: a.body,
		}),
	),
	'fga.authZenSubjectSearch': operation(
		'AuthZEN Subject Search',
		'write',
		z.strictObject({ body: requestAuthZenSubjectSearchRequest }),
		z.object({
			results: z.array(
				z.object({ type: z.string(), id: z.string().nullish() }),
			),
		}),
		(a) => ({
			path: `/v1/mgmt/fga/authzen/access/v1/search/subject`,
			method: 'POST',
			body: a.body,
		}),
	),
	'fga.authZenResourceSearch': operation(
		'AuthZEN Resource Search',
		'write',
		z.strictObject({ body: requestAuthZenResourceSearchRequest }),
		z.object({
			results: z.array(
				z.object({ type: z.string(), id: z.string().nullish() }),
			),
		}),
		(a) => ({
			path: `/v1/mgmt/fga/authzen/access/v1/search/resource`,
			method: 'POST',
			body: a.body,
		}),
	),
	'fga.authZenActionSearch': operation(
		'AuthZEN Action Search',
		'write',
		z.strictObject({ body: requestAuthZenActionSearchRequest }),
		z.object({ results: z.array(z.object({ name: z.string() })) }),
		(a) => ({
			path: `/v1/mgmt/fga/authzen/access/v1/search/action`,
			method: 'POST',
			body: a.body,
		}),
	),
	'fga.restoreFGABackup': operation(
		'Restore FGA Backup',
		'destructive',
		z.strictObject({
			backupId: segment,
			body: z.strictObject({ backupId: z.string().optional() }),
		}),
		z.object({ autoBackupId: z.string() }),
		(a) => ({
			path: `/v1/mgmt/fga/backup/${encodeURIComponent(a['backupId'])}/restore`,
			method: 'POST',
			body: a.body,
		}),
	),
	'widget.setWidget': operation(
		'Set widget',
		'write',
		z.strictObject({ body: requestExportedWidget }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/widget`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'widget.deleteWidget': operation(
		'Delete widget',
		'destructive',
		z.strictObject({ id: z.string() }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/widget`,
			method: 'DELETE',
			query: { id: a['id'] },
			receipt: 200,
		}),
	),
	'theme.setTenantTheme': operation(
		'Set Tenant Theme',
		'write',
		z.strictObject({ tenantId: segment, body: requestTenantTheme }),
		z.object({
			styles: z.record(z.string(), z.json()),
			componentsVersion: z.string().nullish(),
		}),
		(a) => ({
			path: `/v1/mgmt/theme/tenant/${encodeURIComponent(a['tenantId'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'theme.deleteTenantTheme': operation(
		'Delete Tenant Theme',
		'destructive',
		z.strictObject({ tenantId: segment }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/theme/tenant/${encodeURIComponent(a['tenantId'])}`,
			method: 'DELETE',
			receipt: 200,
		}),
	),
	'list.createList': operation(
		'Create List',
		'write',
		z.strictObject({ body: requestCreateListRequest }),
		z.object({ list: responseList }),
		(a) => ({ path: `/v1/mgmt/list`, method: 'POST', body: a.body }),
	),
	'list.updateList': operation(
		'Update List',
		'write',
		z.strictObject({ body: requestUpdateListRequest }),
		z.object({ list: responseList }),
		(a) => ({ path: `/v1/mgmt/list/update`, method: 'POST', body: a.body }),
	),
	'list.deleteList': operation(
		'Delete List',
		'destructive',
		z.strictObject({ body: z.strictObject({ id: z.string() }) }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/list/delete`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'list.addIPsToList': operation(
		'Add IPs to List',
		'write',
		z.strictObject({ body: requestAddIPsToListRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/list/ip/add`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'list.removeIPsFromList': operation(
		'Remove IPs from List',
		'destructive',
		z.strictObject({ body: requestRemoveIPsFromListRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/list/ip/remove`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'list.clearList': operation(
		'Clear List',
		'destructive',
		z.strictObject({ body: z.strictObject({ id: z.string() }) }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/list/clear`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'list.addTextsToList': operation(
		'Add Texts to List',
		'write',
		z.strictObject({ body: requestAddTextsToListRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/list/text/add`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'list.removeTextsFromList': operation(
		'Remove Texts from List',
		'destructive',
		z.strictObject({ body: requestRemoveTextsFromListRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/list/text/remove`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'wellknown.setWellKnownSettings': operation(
		'Update well-known settings',
		'write',
		z.strictObject({ body: requestWellKnownSettings }),
		z
			.object({
				enabled: z.boolean().nullish(),
				hiddenFields: z.json().nullish(),
				removedValues: z.json().nullish(),
				scopesSupported: z
					.object({
						extra: z.array(z.string()).nullish(),
						excluded: z.array(z.string()).nullish(),
					})
					.nullish(),
				claimsSupported: z
					.object({
						extra: z.array(z.string()).nullish(),
						excluded: z.array(z.string()).nullish(),
					})
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'enabled',
						'hiddenFields',
						'removedValues',
						'scopesSupported',
						'claimsSupported',
					].includes(k),
				),
			),
		(a) => ({
			path: `/v1/mgmt/wellknown/settings`,
			method: 'POST',
			body: a.body,
		}),
	),
	'permission.createPermission': operation(
		'Create Permission',
		'destructive',
		z.strictObject({ body: requestCreatePermissionRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/permission/create`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'permission.updatePermission': operation(
		'Update Permission',
		'destructive',
		z.strictObject({ body: requestUpdatePermissionRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/permission/update`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'permission.deletePermission': operation(
		'Delete Permission',
		'destructive',
		z.strictObject({ body: requestDeletePermissionRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/permission/delete`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'permission.createPermissions': operation(
		'Bulk Create Permissions',
		'destructive',
		z.strictObject({ body: requestCreatePermissionsRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/permission/create/batch`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'permission.updatePermissions': operation(
		'Bulk Update Permissions',
		'destructive',
		z.strictObject({ body: requestUpdatePermissionsRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/permission/update/batch`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'permission.deletePermissions': operation(
		'Bulk Delete Permissions',
		'destructive',
		z.strictObject({ body: requestDeletePermissionsRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/permission/delete/batch`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'policies.createPolicyRule': operation(
		'Create policy rule',
		'write',
		z.strictObject({ body: requestCreatePolicyRuleRequest }),
		z.object({ policyRule: responsePolicyRule }),
		(a) => ({
			path: `/v1/mgmt/policies/rule/create`,
			method: 'POST',
			body: a.body,
		}),
	),
	'policies.updatePolicyRule': operation(
		'Update policy rule',
		'write',
		z.strictObject({ body: requestUpdatePolicyRuleRequest }),
		z.object({ policyRule: responsePolicyRule }),
		(a) => ({
			path: `/v1/mgmt/policies/rule/update`,
			method: 'POST',
			body: a.body,
		}),
	),
	'policies.deletePolicyRule': operation(
		'Delete policy rule',
		'destructive',
		z.strictObject({ body: z.strictObject({ id: z.string() }) }),
		z.object({ id: z.string() }),
		(a) => ({
			path: `/v1/mgmt/policies/rule/delete`,
			method: 'POST',
			body: a.body,
		}),
	),
	'policies.reorderPolicyRule': operation(
		'Reorder a policy rule',
		'write',
		z.strictObject({ body: requestReorderPolicyRuleRequest }),
		z.object({ policyRules: z.array(responsePolicyRule) }),
		(a) => ({
			path: `/v1/mgmt/policies/rule/reorder`,
			method: 'POST',
			body: a.body,
		}),
	),
	'policies.updatePolicyRuleSettings': operation(
		'Update policy rule settings',
		'write',
		z.strictObject({
			body: z.strictObject({ settings: requestPolicyRuleSettings }),
		}),
		z.object({ settings: responsePolicyRuleSettings }),
		(a) => ({
			path: `/v1/mgmt/policies/settings/update`,
			method: 'POST',
			body: a.body,
		}),
	),
	'resource.createResource': operation(
		'Create resource',
		'write',
		z.strictObject({ body: requestCreateResourceRequest }),
		z.object({ resource: responseResource }),
		(a) => ({ path: `/v1/mgmt/resource/create`, method: 'POST', body: a.body }),
	),
	'resource.updateResource': operation(
		'Update resource',
		'write',
		z.strictObject({ body: z.strictObject({ resource: requestResource }) }),
		z.object({ resource: responseResource }),
		(a) => ({ path: `/v1/mgmt/resource/update`, method: 'POST', body: a.body }),
	),
	'resource.deleteResource': operation(
		'Delete resource',
		'destructive',
		z.strictObject({ body: z.strictObject({ id: z.string() }) }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/resource/delete`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'resource.deleteResources': operation(
		'Delete resources batch',
		'destructive',
		z.strictObject({
			body: z.strictObject({ ids: z.array(z.string()).optional() }),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/resource/delete/batch`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'resource.createDynamicRegistrationTemplate': operation(
		'Create dynamic registration template',
		'write',
		z.strictObject({ body: requestCreateDynamicRegistrationTemplateRequest }),
		z.object({ template: responseDynamicRegistrationTemplate }),
		(a) => ({
			path: `/v1/mgmt/resource/dynamic-registration-template/create`,
			method: 'POST',
			body: a.body,
		}),
	),
	'resource.updateDynamicRegistrationTemplate': operation(
		'Update dynamic registration template',
		'write',
		z.strictObject({ body: requestUpdateDynamicRegistrationTemplateRequest }),
		z.object({ template: responseDynamicRegistrationTemplate }),
		(a) => ({
			path: `/v1/mgmt/resource/dynamic-registration-template/update`,
			method: 'POST',
			body: a.body,
		}),
	),
	'resource.deleteDynamicRegistrationTemplate': operation(
		'Delete dynamic registration template',
		'destructive',
		z.strictObject({ body: z.strictObject({ id: z.string() }) }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/resource/dynamic-registration-template/delete`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'resource.deleteDynamicRegistrationTemplates': operation(
		'Delete dynamic registration templates',
		'destructive',
		z.strictObject({
			body: z.strictObject({ ids: z.array(z.string()).optional() }),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/resource/dynamic-registration-templates/delete`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'role.updateRole': operation(
		'Update Role',
		'destructive',
		z.strictObject({ body: requestUpdateRoleRequest }),
		z
			.object({
				name: z.string().nullish(),
				description: z.string().nullish(),
				permissionNames: z.array(z.string()).nullish(),
				createdTime: z.int().nullish(),
				tenantId: z.string().nullish(),
				default: z.boolean().nullish(),
				private: z.boolean().nullish(),
				id: z.string().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'name',
						'description',
						'permissionNames',
						'createdTime',
						'tenantId',
						'default',
						'private',
						'id',
					].includes(k),
				),
			),
		(a) => ({ path: `/v1/mgmt/role/update`, method: 'POST', body: a.body }),
	),
	'role.deleteRole': operation(
		'Delete Role',
		'destructive',
		z.strictObject({ body: requestDeleteRoleRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/role/delete`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'role.createRoles': operation(
		'Bulk Create Roles',
		'destructive',
		z.strictObject({ body: requestCreateRolesRequest }),
		z.object({ roles: z.array(responseRole) }),
		(a) => ({
			path: `/v1/mgmt/role/create/batch`,
			method: 'POST',
			body: a.body,
		}),
	),
	'role.deleteRoles': operation(
		'Batch Delete Roles',
		'destructive',
		z.strictObject({ body: requestDeleteRolesRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/role/delete/batch`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'role.updateRoles': operation(
		'Bulk Update Roles',
		'destructive',
		z.strictObject({ body: requestUpdateRolesRequest }),
		z.object({ roles: z.array(responseRole) }),
		(a) => ({
			path: `/v1/mgmt/role/update/batch`,
			method: 'POST',
			body: a.body,
		}),
	),
	'scopeClaimMapping.deleteScopeClaimMapping': operation(
		'Delete Scope Claim Mapping',
		'destructive',
		z.strictObject({}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/scopeClaimMapping/delete`,
			method: 'POST',
			receipt: 200,
		}),
	),
	'scopeClaimMapping.setScopeClaimMapping': operation(
		'Set Scope Claim Mapping',
		'write',
		z.strictObject({ body: requestSetScopeClaimMappingRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/scopeClaimMapping/set`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'sessionclassification.setSessionClassification': operation(
		'Set session classification',
		'write',
		z.strictObject({ body: requestSessionClassification }),
		z.object({
			name: z.string(),
			description: z.string().nullish(),
			sessionTimeLimitRule: z
				.enum([
					'SESSION_TIME_LIMIT_RULE_UNSPECIFIED',
					'SESSION_TIME_LIMIT_RULE_MIN_OF_TENANTS',
					'SESSION_TIME_LIMIT_RULE_PROJECT_SETTINGS',
					'SESSION_TIME_LIMIT_RULE_CURRENT_TENANT',
				])
				.nullish(),
			accessAllTenants: z.boolean().nullish(),
			maxConcurrentSessions: z.int().nullish(),
			createdTime: z.int().nullish(),
			modifiedTime: z.int().nullish(),
			version: z.int().nullish(),
		}),
		(a) => ({
			path: `/v1/mgmt/sessionclassification`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sessionclassification.deleteSessionClassification': operation(
		'Delete session classification',
		'destructive',
		z.strictObject({ name: z.string() }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/sessionclassification`,
			method: 'DELETE',
			query: { name: a['name'] },
			receipt: 200,
		}),
	),
	'sso.createSSOWSFedApplication': operation(
		'Create SSO WS-Fed IDP application',
		'destructive',
		z.strictObject({ body: requestCreateUpdateSSOWSFedApplicationRequest }),
		z.object({ id: z.string() }),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/wsfed/create`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sso.updateSSOWSFedApplication': operation(
		'Update SSO WS-Fed IDP application',
		'destructive',
		z.strictObject({ body: requestCreateUpdateSSOWSFedApplicationRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/wsfed/update`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'sso.createSSOOIDCApplication': operation(
		'Create OIDC Application',
		'destructive',
		z.strictObject({ body: requestCreateUpdateSSOOIDCApplicationRequest }),
		z.object({ id: z.string() }),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/oidc/create`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sso.updateSSOOIDCApplication': operation(
		'Update OIDC Application',
		'destructive',
		z.strictObject({ body: requestCreateUpdateSSOOIDCApplicationRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/oidc/update`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'sso.createSSOSAMLApplication': operation(
		'Create SAML Application',
		'destructive',
		z.strictObject({ body: requestCreateUpdateSSOSAMLApplicationRequest }),
		z.object({ id: z.string() }),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/saml/create`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sso.rotateSSOApplicationSecret': operation(
		'Rotate SSO application secret by application ID',
		'destructive',
		z.strictObject({ body: z.strictObject({ id: z.string() }) }),
		z.object({ cleartext: z.string() }),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/rotate`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sso.updateSSOSAMLApplication': operation(
		'Update SAML Application',
		'destructive',
		z.strictObject({ body: requestCreateUpdateSSOSAMLApplicationRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/saml/update`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'sso.createSSOApplicationCustomAttribute': operation(
		'Create SSO application custom attribute definitions',
		'destructive',
		z.strictObject({ body: requestCreateCustomAttributesRequest }),
		z
			.object({
				data: z.array(responsecustomattributesv1CustomAttribute).nullish(),
				total: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['data', 'total'].includes(k))),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/customattribute/create`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sso.deleteSSOApplication': operation(
		'Delete Application',
		'destructive',
		z.strictObject({ body: z.strictObject({ id: z.string() }) }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/delete`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'sso.deleteSSOApplicationCustomAttribute': operation(
		'Delete SSO application custom attribute definitions',
		'destructive',
		z.strictObject({ body: requestDeleteCustomAttributesRequest }),
		z
			.object({
				data: z.array(responsecustomattributesv1CustomAttribute).nullish(),
				total: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['data', 'total'].includes(k))),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/customattribute/delete`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sso.updateSSOApplicationPermission': operation(
		'Update SSO application permission',
		'destructive',
		z.strictObject({ body: requestSSOApplicationPermission }),
		z.object({
			appId: z.string(),
			id: z.string().nullish(),
			name: z.string(),
			description: z.string().nullish(),
		}),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/permission`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'sso.createSSOApplicationPermission': operation(
		'Create SSO application permission',
		'destructive',
		z.strictObject({ body: requestSSOApplicationPermission }),
		z.object({
			appId: z.string(),
			id: z.string().nullish(),
			name: z.string(),
			description: z.string().nullish(),
		}),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/permission`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sso.deleteSSOApplicationPermission': operation(
		'Delete SSO application permission',
		'destructive',
		z.strictObject({ appId: z.string(), id: z.string() }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/permission`,
			method: 'DELETE',
			query: { appId: a['appId'], id: a['id'] },
			receipt: 200,
		}),
	),
	'sso.updateSSOApplicationRole': operation(
		'Update SSO application role',
		'destructive',
		z.strictObject({ body: requestSSOApplicationRole }),
		z.object({
			appId: z.string(),
			id: z.string().nullish(),
			name: z.string(),
			description: z.string().nullish(),
			permissionIds: z.array(z.string()).nullish(),
			roleMappings: z.array(z.string()).nullish(),
		}),
		(a) => ({ path: `/v1/mgmt/sso/idp/app/role`, method: 'PUT', body: a.body }),
	),
	'sso.createSSOApplicationRole': operation(
		'Create SSO application role',
		'destructive',
		z.strictObject({ body: requestSSOApplicationRole }),
		z.object({
			appId: z.string(),
			id: z.string().nullish(),
			name: z.string(),
			description: z.string().nullish(),
			permissionIds: z.array(z.string()).nullish(),
			roleMappings: z.array(z.string()).nullish(),
		}),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/role`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sso.deleteSSOApplicationRole': operation(
		'Delete SSO application role',
		'destructive',
		z.strictObject({ appId: z.string(), id: z.string() }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/sso/idp/app/role`,
			method: 'DELETE',
			query: { appId: a['appId'], id: a['id'] },
			receipt: 200,
		}),
	),
	'sso.configureSSORedirectURL': operation(
		'Configure SSO Redirect URL',
		'destructive',
		z.strictObject({ body: requestConfigureSSORedirectURLRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/sso/redirect`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'sso.configureSSOSAMLSettings': operation(
		"Set Tenant's SAML Settings",
		'destructive',
		z.strictObject({ body: requestConfigureSSOSAMLSettingsRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/sso/saml`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'sso.configureSSOSAMLSettingsByMetadata': operation(
		"Set Tenant's SAML Settings via Metadata URL",
		'destructive',
		z.strictObject({ body: requestConfigureSSOSAMLSettingsByMetadataRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/sso/saml/metadata`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'sso.configureSSOAuthType': operation(
		'Enable or disable an SSO configuration',
		'destructive',
		z.strictObject({ body: requestConfigureSSOAuthTypeRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/sso/settings/authtype`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'sso.configureSSOOIDCSettings': operation(
		"Set Tenant's OIDC Settings",
		'destructive',
		z.strictObject({ body: requestConfigureSSOOIDCSettingsRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/sso/oidc`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'sso.newSSOSettingsRequest': operation(
		'Create New SSO Settings',
		'destructive',
		z.strictObject({ body: requestNewSSOSettingsRequest }),
		z
			.object({
				tenant: responseTenant.nullish(),
				saml: responseSamlSettingsResponse.nullish(),
				oidc: responseSSOOIDCSettings.nullish(),
				ssoId: z.string().nullish(),
				name: z.string().nullish(),
				authenticationOnly: z.boolean().nullish(),
				jitDisabled: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'tenant',
						'saml',
						'oidc',
						'ssoId',
						'name',
						'authenticationOnly',
						'jitDisabled',
					].includes(k),
				),
			),
		(a) => ({
			path: `/v1/mgmt/sso/settings/new`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sso.deleteSSOSettings': operation(
		"Delete Tenant's SAML/OIDC Settings",
		'destructive',
		z.strictObject({ tenantId: z.string(), ssoId: z.string().optional() }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/sso/settings`,
			method: 'DELETE',
			query: { tenantId: a['tenantId'], ssoId: a['ssoId'] },
			receipt: 200,
		}),
	),
	'sso.updateSSOProviderIDs': operation(
		'Update SSO Provider IDs',
		'destructive',
		z.strictObject({ body: requestUpdateSSOProviderIDsRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/sso/provider-ids`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'template.updateMessagingTemplate': operation(
		'Update template',
		'write',
		z.strictObject({ body: requestMessagingTemplate }),
		z.object({
			type: z.enum(['email', 'text', 'voice']),
			method: z.string(),
			id: z.string().nullish(),
			name: z.string(),
			body: z.string().nullish(),
			subject: z.string().nullish(),
			bodyPlainText: z.string().nullish(),
			useBodyPlainText: z.boolean().nullish(),
		}),
		(a) => ({ path: `/v1/mgmt/template`, method: 'PUT', body: a.body }),
	),
	'template.createMessagingTemplate': operation(
		'Create template',
		'write',
		z.strictObject({ body: requestMessagingTemplate }),
		z.object({
			type: z.enum(['email', 'text', 'voice']),
			method: z.string(),
			id: z.string().nullish(),
			name: z.string(),
			body: z.string().nullish(),
			subject: z.string().nullish(),
			bodyPlainText: z.string().nullish(),
			useBodyPlainText: z.boolean().nullish(),
		}),
		(a) => ({ path: `/v1/mgmt/template`, method: 'POST', body: a.body }),
	),
	'template.deleteMessagingTemplate': operation(
		'Delete template',
		'destructive',
		z.strictObject({
			type: z.enum(['email', 'text', 'voice', '']),
			method: z.string(),
			id: z.string(),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/template`,
			method: 'DELETE',
			query: { type: a['type'], method: a['method'], id: a['id'] },
			receipt: 200,
		}),
	),
	'tenant.createTenantsBatch': operation(
		'Create Tenants Batch',
		'destructive',
		z.strictObject({ body: requestCreateTenantsBatchRequest }),
		z
			.object({
				createdTenants: z.array(responseCreatedTenantResponse).nullish(),
				failedTenants: z
					.array(responseCreateTenantBatchFailureResponse)
					.nullish(),
				additionalErrors: z.record(z.string(), z.string()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['createdTenants', 'failedTenants', 'additionalErrors'].includes(k),
				),
			),
		(a) => ({
			path: `/v1/mgmt/tenant/create/batch`,
			method: 'POST',
			body: a.body,
		}),
	),
	'tenant.updateTenantsBatch': operation(
		'Update Tenants Batch',
		'destructive',
		z.strictObject({ body: requestUpdateTenantsBatchRequest }),
		z
			.object({
				updatedTenantIds: z.array(z.string()).nullish(),
				failedTenants: z
					.array(responseUpdateTenantBatchFailureResponse)
					.nullish(),
				additionalErrors: z.record(z.string(), z.string()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['updatedTenantIds', 'failedTenants', 'additionalErrors'].includes(k),
				),
			),
		(a) => ({
			path: `/v1/mgmt/tenant/update/batch`,
			method: 'POST',
			body: a.body,
		}),
	),
	'tenant.patchTenant': operation(
		'Patch Tenant',
		'write',
		z.strictObject({ body: requestPatchTenantRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/tenant/patch`,
			method: 'PATCH',
			body: a.body,
			receipt: 200,
		}),
	),
	'tenant.moveTenant': operation(
		'Move Tenant',
		'destructive',
		z.strictObject({ body: requestMoveTenantRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/tenant/move`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'tenant.deleteTenantsBatch': operation(
		'Delete Tenants Batch',
		'destructive',
		z.strictObject({ body: requestDeleteTenantsBatchRequest }),
		z
			.object({
				deletedTenantIds: z.array(z.string()).nullish(),
				failedTenants: z
					.array(responseDeleteTenantBatchFailureResponse)
					.nullish(),
				additionalErrors: z.record(z.string(), z.string()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['deletedTenantIds', 'failedTenants', 'additionalErrors'].includes(k),
				),
			),
		(a) => ({
			path: `/v1/mgmt/tenant/delete/batch`,
			method: 'POST',
			body: a.body,
		}),
	),
	'tenant.updateTenantDefaultRoles': operation(
		'Update Tenant Default Roles',
		'destructive',
		z.strictObject({ body: requestUpdateTenantDefaultRolesRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/tenant/updateDefaultRoles`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'tenant.createTenant': operation(
		'Create Tenant',
		'write',
		z.strictObject({ body: requestCreateTenantRequest }),
		z.object({ id: z.string() }),
		(a) => ({ path: `/v1/mgmt/tenant/create`, method: 'POST', body: a.body }),
	),
	'tenant.updateTenant': operation(
		'Update Tenant',
		'write',
		z.strictObject({ body: requestUpdateTenantRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/tenant/update`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'tenant.deleteTenant': operation(
		'Delete Tenant',
		'destructive',
		z.strictObject({ body: requestDeleteTenantRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/tenant/delete`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'tenant.removeSSOSuffixFromExternalId': operation(
		'Remove SSO User from Tenant',
		'destructive',
		z.strictObject({ body: z.strictObject({ tenantId: z.string() }) }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/tenant/sso-user-remove`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'tenant.setTenantAttribute': operation(
		'Set tenant attribute',
		'write',
		z.strictObject({ body: requestmanagementv1CustomAttribute }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/tenant/attribute`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'tenant.deleteTenantAttribute': operation(
		'Delete tenant attribute',
		'destructive',
		z.strictObject({ name: z.string() }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/tenant/attribute`,
			method: 'DELETE',
			query: { name: a['name'] },
			receipt: 200,
		}),
	),
	'tenant.configureTenantSettings': operation(
		'Update Tenant Session Settings',
		'write',
		z.strictObject({ body: requestConfigureTenantSettingsRequest }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/mgmt/tenant/settings`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'role.createRole': operation(
		'Create Role',
		'destructive',
		z.strictObject({ body: requestCreateRoleRequest }),
		z
			.object({
				name: z.string().nullish(),
				description: z.string().nullish(),
				permissionNames: z.array(z.string()).nullish(),
				createdTime: z.int().nullish(),
				tenantId: z.string().nullish(),
				default: z.boolean().nullish(),
				private: z.boolean().nullish(),
				id: z.string().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'name',
						'description',
						'permissionNames',
						'createdTime',
						'tenantId',
						'default',
						'private',
						'id',
					].includes(k),
				),
			),
		(a) => ({ path: `/v1/mgmt/role/create`, method: 'POST', body: a.body }),
	),
};
export const descopeEndpoints = {
	role: {
		loadAllRoles: operations['role.loadAllRoles'].endpoint,
		searchRoles: operations['role.searchRoles'].endpoint,
		updateRole: operations['role.updateRole'].endpoint,
		deleteRole: operations['role.deleteRole'].endpoint,
		createRoles: operations['role.createRoles'].endpoint,
		deleteRoles: operations['role.deleteRoles'].endpoint,
		updateRoles: operations['role.updateRoles'].endpoint,
		createRole: operations['role.createRole'].endpoint,
	},
	project: {
		loadProject: operations['project.loadProject'].endpoint,
		getProjectSettings: operations['project.getProjectSettings'].endpoint,
		getProjectOIDCSettings:
			operations['project.getProjectOIDCSettings'].endpoint,
		updateProject: operations['project.updateProject'].endpoint,
		createProject: operations['project.createProject'].endpoint,
		deleteProject: operations['project.deleteProject'].endpoint,
		updateProjectName: operations['project.updateProjectName'].endpoint,
		deleteProjectV1: operations['project.deleteProjectV1'].endpoint,
		updateProjectTags: operations['project.updateProjectTags'].endpoint,
		setProjectSettings: operations['project.setProjectSettings'].endpoint,
		updateProjectOIDCSettings:
			operations['project.updateProjectOIDCSettings'].endpoint,
	},
	agentic: {
		getGovernanceSettings: operations['agentic.getGovernanceSettings'].endpoint,
		searchGovernanceAccessRequests:
			operations['agentic.searchGovernanceAccessRequests'].endpoint,
		getGovernanceAccessRequest:
			operations['agentic.getGovernanceAccessRequest'].endpoint,
		searchAgenticIdentities:
			operations['agentic.searchAgenticIdentities'].endpoint,
		setGovernanceSettings: operations['agentic.setGovernanceSettings'].endpoint,
		resolveGovernanceAccessRequest:
			operations['agentic.resolveGovernanceAccessRequest'].endpoint,
		createGovernanceAccessRequest:
			operations['agentic.createGovernanceAccessRequest'].endpoint,
		revokeAgenticIdentities:
			operations['agentic.revokeAgenticIdentities'].endpoint,
		blockXAAAgenticIdentities:
			operations['agentic.blockXAAAgenticIdentities'].endpoint,
		unblockXAAAgenticIdentities:
			operations['agentic.unblockXAAAgenticIdentities'].endpoint,
	},
	audit: {
		searchAudit: operations['audit.searchAudit'].endpoint,
		createAuditEvent: operations['audit.createAuditEvent'].endpoint,
	},
	analytics: {
		searchAnalytics: operations['analytics.searchAnalytics'].endpoint,
	},
	user: {
		loadUser: operations['user.loadUser'].endpoint,
		userCustomAttributes: operations['user.userCustomAttributes'].endpoint,
		searchUsers: operations['user.searchUsers'].endpoint,
		listTrustedDevicesForUsers:
			operations['user.listTrustedDevicesForUsers'].endpoint,
		listUserPasskeys: operations['user.listUserPasskeys'].endpoint,
		listLogoutSessionsRanges:
			operations['user.listLogoutSessionsRanges'].endpoint,
		getUserAttribute: operations['user.getUserAttribute'].endpoint,
		getUserFamilyScopedCustomAttributes:
			operations['user.getUserFamilyScopedCustomAttributes'].endpoint,
		createUserCustomAttribute:
			operations['user.createUserCustomAttribute'].endpoint,
		deleteUserCustomAttribute:
			operations['user.deleteUserCustomAttribute'].endpoint,
		patchUserBatch: operations['user.patchUserBatch'].endpoint,
		createUser: operations['user.createUser'].endpoint,
		createUsers: operations['user.createUsers'].endpoint,
		updateUser: operations['user.updateUser'].endpoint,
		updateUserRecoveryEmail:
			operations['user.updateUserRecoveryEmail'].endpoint,
		updateUserRecoveryPhone:
			operations['user.updateUserRecoveryPhone'].endpoint,
		patchUser: operations['user.patchUser'].endpoint,
		updateUserStatus: operations['user.updateUserStatus'].endpoint,
		updateUserEmail: operations['user.updateUserEmail'].endpoint,
		updateUserLoginID: operations['user.updateUserLoginID'].endpoint,
		updateUserPhone: operations['user.updateUserPhone'].endpoint,
		updateUserDisplayName: operations['user.updateUserDisplayName'].endpoint,
		updateUserAddRoles: operations['user.updateUserAddRoles'].endpoint,
		updateUserPicture: operations['user.updateUserPicture'].endpoint,
		updateUserCustomAttribute:
			operations['user.updateUserCustomAttribute'].endpoint,
		usersAuthHistoryV2: operations['user.usersAuthHistoryV2'].endpoint,
		expireUserPassword: operations['user.expireUserPassword'].endpoint,
		removeUserPasskey: operations['user.removeUserPasskey'].endpoint,
		removeUserRecoveryCodes:
			operations['user.removeUserRecoveryCodes'].endpoint,
		updateUserRemoveTrustedDevices:
			operations['user.updateUserRemoveTrustedDevices'].endpoint,
		removeUserTOTP: operations['user.removeUserTOTP'].endpoint,
		updateUserAddFamilies: operations['user.updateUserAddFamilies'].endpoint,
		logoutAllUsersDevices: operations['user.logoutAllUsersDevices'].endpoint,
		updateUserRemoveFamilies:
			operations['user.updateUserRemoveFamilies'].endpoint,
		updateUserAddTenant: operations['user.updateUserAddTenant'].endpoint,
		logoutSessionsCreatedInRange:
			operations['user.logoutSessionsCreatedInRange'].endpoint,
		updateUserRemoveTenant: operations['user.updateUserRemoveTenant'].endpoint,
		updateUserAddRolesV2: operations['user.updateUserAddRolesV2'].endpoint,
		deleteLogoutSessionsRange:
			operations['user.deleteLogoutSessionsRange'].endpoint,
		updateUserSetRoles: operations['user.updateUserSetRoles'].endpoint,
		logoutUserSession: operations['user.logoutUserSession'].endpoint,
		updateUserRemoveRoles: operations['user.updateUserRemoveRoles'].endpoint,
		updateUserAddSSOApps: operations['user.updateUserAddSSOApps'].endpoint,
		updateUserSetSSOApps: operations['user.updateUserSetSSOApps'].endpoint,
		updateUserRemoveSSOApps:
			operations['user.updateUserRemoveSSOApps'].endpoint,
		logoutAllUserDevices: operations['user.logoutAllUserDevices'].endpoint,
		removeUserPasskeys: operations['user.removeUserPasskeys'].endpoint,
		deleteUser: operations['user.deleteUser'].endpoint,
		deleteUsers: operations['user.deleteUsers'].endpoint,
		setUserAttribute: operations['user.setUserAttribute'].endpoint,
		deleteUserAttribute: operations['user.deleteUserAttribute'].endpoint,
		createUserFamilyScopedCustomAttribute:
			operations['user.createUserFamilyScopedCustomAttribute'].endpoint,
		deleteUserFamilyScopedCustomAttribute:
			operations['user.deleteUserFamilyScopedCustomAttribute'].endpoint,
	},
	users: { loadUsers: operations['users.loadUsers'].endpoint },
	family: {
		getFamilyCustomAttributes:
			operations['family.getFamilyCustomAttributes'].endpoint,
		searchFamilies: operations['family.searchFamilies'].endpoint,
		getFamilySettings: operations['family.getFamilySettings'].endpoint,
		createFamily: operations['family.createFamily'].endpoint,
		createFamilyCustomAttribute:
			operations['family.createFamilyCustomAttribute'].endpoint,
		deleteFamilyCustomAttribute:
			operations['family.deleteFamilyCustomAttribute'].endpoint,
		createFamilyDependent: operations['family.createFamilyDependent'].endpoint,
		setFamilySettings: operations['family.setFamilySettings'].endpoint,
		updateFamily: operations['family.updateFamily'].endpoint,
	},
	company: {
		getCompanyAuditConnector:
			operations['company.getCompanyAuditConnector'].endpoint,
		loadAllCompanyAuditConnectors:
			operations['company.loadAllCompanyAuditConnectors'].endpoint,
		updateCompanyAuditConnector:
			operations['company.updateCompanyAuditConnector'].endpoint,
		createCompanyAuditConnector:
			operations['company.createCompanyAuditConnector'].endpoint,
		deleteCompanyAuditConnector:
			operations['company.deleteCompanyAuditConnector'].endpoint,
	},
	descoper: {
		getDescoper: operations['descoper.getDescoper'].endpoint,
		listDescoperRoles: operations['descoper.listDescoperRoles'].endpoint,
		listDescoperRolePermissionGroups:
			operations['descoper.listDescoperRolePermissionGroups'].endpoint,
		createDescopers: operations['descoper.createDescopers'].endpoint,
		updateDescoper: operations['descoper.updateDescoper'].endpoint,
		createDescoperRole: operations['descoper.createDescoperRole'].endpoint,
		updateDescoperRole: operations['descoper.updateDescoperRole'].endpoint,
	},
	emailverification: {
		getEmailVerificationSettings:
			operations['emailverification.getEmailVerificationSettings'].endpoint,
		setEmailVerificationSettings:
			operations['emailverification.setEmailVerificationSettings'].endpoint,
	},
	engine: {
		loadEngine: operations['engine.loadEngine'].endpoint,
		createEngine: operations['engine.createEngine'].endpoint,
		updateEngine: operations['engine.updateEngine'].endpoint,
	},
	engines: { loadEngines: operations['engines.loadEngines'].endpoint },
	fga: {
		check: operations['fga.check'].endpoint,
		searchFGAMappableResources:
			operations['fga.searchFGAMappableResources'].endpoint,
		getFGASchema: operations['fga.getFGASchema'].endpoint,
		getFGAMappableSchema: operations['fga.getFGAMappableSchema'].endpoint,
		loadResourcesDetails: operations['fga.loadResourcesDetails'].endpoint,
		getFGABackup: operations['fga.getFGABackup'].endpoint,
		listFGABackups: operations['fga.listFGABackups'].endpoint,
		dryRunSchema: operations['fga.dryRunSchema'].endpoint,
		authZenEvaluation: operations['fga.authZenEvaluation'].endpoint,
		authZenEvaluations: operations['fga.authZenEvaluations'].endpoint,
		authZenSubjectSearch: operations['fga.authZenSubjectSearch'].endpoint,
		authZenResourceSearch: operations['fga.authZenResourceSearch'].endpoint,
		authZenActionSearch: operations['fga.authZenActionSearch'].endpoint,
		restoreFGABackup: operations['fga.restoreFGABackup'].endpoint,
	},
	widget: {
		listWidgets: operations['widget.listWidgets'].endpoint,
		getWidget: operations['widget.getWidget'].endpoint,
		setWidget: operations['widget.setWidget'].endpoint,
		deleteWidget: operations['widget.deleteWidget'].endpoint,
	},
	theme: {
		getTenantTheme: operations['theme.getTenantTheme'].endpoint,
		setTenantTheme: operations['theme.setTenantTheme'].endpoint,
		deleteTenantTheme: operations['theme.deleteTenantTheme'].endpoint,
	},
	list: {
		getList: operations['list.getList'].endpoint,
		getListByName: operations['list.getListByName'].endpoint,
		getAllLists: operations['list.getAllLists'].endpoint,
		checkIPInList: operations['list.checkIPInList'].endpoint,
		checkTextInList: operations['list.checkTextInList'].endpoint,
		createList: operations['list.createList'].endpoint,
		updateList: operations['list.updateList'].endpoint,
		deleteList: operations['list.deleteList'].endpoint,
		addIPsToList: operations['list.addIPsToList'].endpoint,
		removeIPsFromList: operations['list.removeIPsFromList'].endpoint,
		clearList: operations['list.clearList'].endpoint,
		addTextsToList: operations['list.addTextsToList'].endpoint,
		removeTextsFromList: operations['list.removeTextsFromList'].endpoint,
	},
	wellknown: {
		getWellKnownSettings: operations['wellknown.getWellKnownSettings'].endpoint,
		setWellKnownSettings: operations['wellknown.setWellKnownSettings'].endpoint,
	},
	permission: {
		loadAllPermissions: operations['permission.loadAllPermissions'].endpoint,
		createPermission: operations['permission.createPermission'].endpoint,
		updatePermission: operations['permission.updatePermission'].endpoint,
		deletePermission: operations['permission.deletePermission'].endpoint,
		createPermissions: operations['permission.createPermissions'].endpoint,
		updatePermissions: operations['permission.updatePermissions'].endpoint,
		deletePermissions: operations['permission.deletePermissions'].endpoint,
	},
	policies: {
		loadPolicyRule: operations['policies.loadPolicyRule'].endpoint,
		searchPolicyRules: operations['policies.searchPolicyRules'].endpoint,
		createPolicyRule: operations['policies.createPolicyRule'].endpoint,
		updatePolicyRule: operations['policies.updatePolicyRule'].endpoint,
		deletePolicyRule: operations['policies.deletePolicyRule'].endpoint,
		reorderPolicyRule: operations['policies.reorderPolicyRule'].endpoint,
		updatePolicyRuleSettings:
			operations['policies.updatePolicyRuleSettings'].endpoint,
	},
	resource: {
		loadResource: operations['resource.loadResource'].endpoint,
		loadResourceByURI: operations['resource.loadResourceByURI'].endpoint,
		loadDynamicRegistrationTemplate:
			operations['resource.loadDynamicRegistrationTemplate'].endpoint,
		loadAllDynamicRegistrationTemplates:
			operations['resource.loadAllDynamicRegistrationTemplates'].endpoint,
		createResource: operations['resource.createResource'].endpoint,
		updateResource: operations['resource.updateResource'].endpoint,
		deleteResource: operations['resource.deleteResource'].endpoint,
		deleteResources: operations['resource.deleteResources'].endpoint,
		createDynamicRegistrationTemplate:
			operations['resource.createDynamicRegistrationTemplate'].endpoint,
		updateDynamicRegistrationTemplate:
			operations['resource.updateDynamicRegistrationTemplate'].endpoint,
		deleteDynamicRegistrationTemplate:
			operations['resource.deleteDynamicRegistrationTemplate'].endpoint,
		deleteDynamicRegistrationTemplates:
			operations['resource.deleteDynamicRegistrationTemplates'].endpoint,
	},
	resources: {
		loadAllResources: operations['resources.loadAllResources'].endpoint,
	},
	scopeClaimMapping: {
		getScopeClaimMapping:
			operations['scopeClaimMapping.getScopeClaimMapping'].endpoint,
		deleteScopeClaimMapping:
			operations['scopeClaimMapping.deleteScopeClaimMapping'].endpoint,
		setScopeClaimMapping:
			operations['scopeClaimMapping.setScopeClaimMapping'].endpoint,
	},
	sessionclassification: {
		getSessionClassification:
			operations['sessionclassification.getSessionClassification'].endpoint,
		loadAllSessionClassifications:
			operations['sessionclassification.loadAllSessionClassifications']
				.endpoint,
		setSessionClassification:
			operations['sessionclassification.setSessionClassification'].endpoint,
		deleteSessionClassification:
			operations['sessionclassification.deleteSessionClassification'].endpoint,
	},
	sso: {
		loadAllSSOApplications: operations['sso.loadAllSSOApplications'].endpoint,
		loadSSOApplication: operations['sso.loadSSOApplication'].endpoint,
		sSOApplicationCustomAttributes:
			operations['sso.sSOApplicationCustomAttributes'].endpoint,
		getSSOApplicationPermission:
			operations['sso.getSSOApplicationPermission'].endpoint,
		getSSOApplicationRole: operations['sso.getSSOApplicationRole'].endpoint,
		loadSSOSettings: operations['sso.loadSSOSettings'].endpoint,
		loadAllSSOSettings: operations['sso.loadAllSSOSettings'].endpoint,
		createSSOWSFedApplication:
			operations['sso.createSSOWSFedApplication'].endpoint,
		updateSSOWSFedApplication:
			operations['sso.updateSSOWSFedApplication'].endpoint,
		createSSOOIDCApplication:
			operations['sso.createSSOOIDCApplication'].endpoint,
		updateSSOOIDCApplication:
			operations['sso.updateSSOOIDCApplication'].endpoint,
		createSSOSAMLApplication:
			operations['sso.createSSOSAMLApplication'].endpoint,
		rotateSSOApplicationSecret:
			operations['sso.rotateSSOApplicationSecret'].endpoint,
		updateSSOSAMLApplication:
			operations['sso.updateSSOSAMLApplication'].endpoint,
		createSSOApplicationCustomAttribute:
			operations['sso.createSSOApplicationCustomAttribute'].endpoint,
		deleteSSOApplication: operations['sso.deleteSSOApplication'].endpoint,
		deleteSSOApplicationCustomAttribute:
			operations['sso.deleteSSOApplicationCustomAttribute'].endpoint,
		updateSSOApplicationPermission:
			operations['sso.updateSSOApplicationPermission'].endpoint,
		createSSOApplicationPermission:
			operations['sso.createSSOApplicationPermission'].endpoint,
		deleteSSOApplicationPermission:
			operations['sso.deleteSSOApplicationPermission'].endpoint,
		updateSSOApplicationRole:
			operations['sso.updateSSOApplicationRole'].endpoint,
		createSSOApplicationRole:
			operations['sso.createSSOApplicationRole'].endpoint,
		deleteSSOApplicationRole:
			operations['sso.deleteSSOApplicationRole'].endpoint,
		configureSSORedirectURL: operations['sso.configureSSORedirectURL'].endpoint,
		configureSSOSAMLSettings:
			operations['sso.configureSSOSAMLSettings'].endpoint,
		configureSSOSAMLSettingsByMetadata:
			operations['sso.configureSSOSAMLSettingsByMetadata'].endpoint,
		configureSSOAuthType: operations['sso.configureSSOAuthType'].endpoint,
		configureSSOOIDCSettings:
			operations['sso.configureSSOOIDCSettings'].endpoint,
		newSSOSettingsRequest: operations['sso.newSSOSettingsRequest'].endpoint,
		deleteSSOSettings: operations['sso.deleteSSOSettings'].endpoint,
		updateSSOProviderIDs: operations['sso.updateSSOProviderIDs'].endpoint,
	},
	template: {
		getMessagingTemplate: operations['template.getMessagingTemplate'].endpoint,
		updateMessagingTemplate:
			operations['template.updateMessagingTemplate'].endpoint,
		createMessagingTemplate:
			operations['template.createMessagingTemplate'].endpoint,
		deleteMessagingTemplate:
			operations['template.deleteMessagingTemplate'].endpoint,
	},
	tenant: {
		loadAllTenants: operations['tenant.loadAllTenants'].endpoint,
		loadTenant: operations['tenant.loadTenant'].endpoint,
		searchTenants: operations['tenant.searchTenants'].endpoint,
		getTenantAttribute: operations['tenant.getTenantAttribute'].endpoint,
		getTenantSettings: operations['tenant.getTenantSettings'].endpoint,
		createTenantsBatch: operations['tenant.createTenantsBatch'].endpoint,
		updateTenantsBatch: operations['tenant.updateTenantsBatch'].endpoint,
		patchTenant: operations['tenant.patchTenant'].endpoint,
		moveTenant: operations['tenant.moveTenant'].endpoint,
		deleteTenantsBatch: operations['tenant.deleteTenantsBatch'].endpoint,
		updateTenantDefaultRoles:
			operations['tenant.updateTenantDefaultRoles'].endpoint,
		createTenant: operations['tenant.createTenant'].endpoint,
		updateTenant: operations['tenant.updateTenant'].endpoint,
		deleteTenant: operations['tenant.deleteTenant'].endpoint,
		removeSSOSuffixFromExternalId:
			operations['tenant.removeSSOSuffixFromExternalId'].endpoint,
		setTenantAttribute: operations['tenant.setTenantAttribute'].endpoint,
		deleteTenantAttribute: operations['tenant.deleteTenantAttribute'].endpoint,
		configureTenantSettings:
			operations['tenant.configureTenantSettings'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const descopeEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const descopeEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const descopeEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const descopeEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
