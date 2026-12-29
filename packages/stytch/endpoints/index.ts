import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { StytchContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		StytchContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Stytch input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Stytch response. ' +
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

const responseapiconnectedappsv1ConnectedApp = z.looseObject({
	client_id: z.string(),
	client_name: z.string(),
	client_description: z.string(),
	status: z.string(),
	full_access_allowed: z.boolean(),
	client_type: z.string(),
	redirect_urls: z.array(z.string()),
	post_logout_redirect_urls: z.array(z.string()),
	bypass_consent_for_offline_access: z.boolean(),
	creation_method: z.string(),
	id_token_template_content: z.string(),
	logo_url: z.string().nullish(),
	client_id_metadata_url: z.string().nullish(),
});
const responseapiconnectedappsv1connectedappsclientsGetResponse = z.looseObject(
	{
		request_id: z.string(),
		connected_app: responseapiconnectedappsv1ConnectedApp,
		status_code: z.int(),
	},
);
const requestapiconnectedappsv1connectedappsclientsUpdateRequest =
	z.strictObject({
		client_name: z.string().optional(),
		client_description: z.string().optional(),
		redirect_urls: z.array(z.string()).optional(),
		full_access_allowed: z.boolean().optional(),
		access_token_expiry_minutes: z.int().optional(),
		access_token_custom_audience: z.string().optional(),
		access_token_template_content: z.string().optional(),
		post_logout_redirect_urls: z.array(z.string()).optional(),
		logo_url: z.string().optional(),
		bypass_consent_for_offline_access: z.boolean().optional(),
		id_token_template_content: z.string().optional(),
	});
const responseapiconnectedappsv1connectedappsclientsUpdateResponse =
	z.looseObject({
		request_id: z.string(),
		connected_app: responseapiconnectedappsv1ConnectedApp,
		status_code: z.int(),
	});
const responseapiconnectedappsv1connectedappsclientsDeleteResponse =
	z.looseObject({
		request_id: z.string(),
		client_id: z.string(),
		status_code: z.int(),
	});
const requestapiconnectedappsv1connectedappsclientsSearchRequest =
	z.strictObject({ cursor: z.string().optional(), limit: z.int().optional() });
const responseapiconnectedappsv1ResultsMetadata = z.looseObject({
	total: z.int(),
	next_cursor: z.string().nullish(),
});
const responseapiconnectedappsv1connectedappsclientsSearchResponse =
	z.looseObject({
		request_id: z.string(),
		connected_apps: z.array(responseapiconnectedappsv1ConnectedApp),
		results_metadata: responseapiconnectedappsv1ResultsMetadata,
		status_code: z.int(),
	});
const requestapib2bscimv1scimconnectionUpdateRequestIdentityProvider = z.enum([
	'generic',
	'okta',
	'microsoft-entra',
	'cyberark',
	'jumpcloud',
	'onelogin',
	'pingfederate',
	'rippling',
]);
const requestapib2bscimv1SCIMGroupImplicitRoleAssignments = z.strictObject({
	role_id: z.string(),
	group_id: z.string(),
	group_name: z.string(),
});
const requestapib2bscimv1b2bscimconnectionUpdateRequest = z.strictObject({
	display_name: z.string().optional(),
	identity_provider:
		requestapib2bscimv1scimconnectionUpdateRequestIdentityProvider.optional(),
	scim_group_implicit_role_assignments: z
		.array(requestapib2bscimv1SCIMGroupImplicitRoleAssignments)
		.optional(),
});
const responseapib2bscimv1SCIMGroupImplicitRoleAssignments = z.looseObject({
	role_id: z.string(),
	group_id: z.string(),
	group_name: z.string(),
});
const responseapib2bscimv1SCIMConnection = z.looseObject({
	organization_id: z.string(),
	connection_id: z.string(),
	status: z.string(),
	display_name: z.string(),
	identity_provider: z.string(),
	base_url: z.string(),
	scim_group_implicit_role_assignments: z.array(
		responseapib2bscimv1SCIMGroupImplicitRoleAssignments,
	),
});
const responseapib2bscimv1b2bscimconnectionUpdateResponse = z.looseObject({
	request_id: z.string(),
	status_code: z.int(),
	connection: responseapib2bscimv1SCIMConnection.nullish(),
});
const responseapib2bscimv1b2bscimconnectionDeleteResponse = z.looseObject({
	request_id: z.string(),
	connection_id: z.string(),
	status_code: z.int(),
});
const responseapib2bscimv1SCIMGroup = z.looseObject({
	group_id: z.string(),
	group_name: z.string(),
	organization_id: z.string(),
	connection_id: z.string(),
});
const responseapib2bscimv1b2bscimconnectionGetGroupsResponse = z.looseObject({
	scim_groups: z.array(responseapib2bscimv1SCIMGroup),
	status_code: z.int(),
	next_cursor: z.string().nullish(),
});
const responseapib2bscimv1b2bscimconnectionGetResponse = z.looseObject({
	request_id: z.string(),
	status_code: z.int(),
	connection: responseapib2bscimv1SCIMConnection.nullish(),
});
const requestapiorganizationv1EmailImplicitRoleAssignment = z.strictObject({
	domain: z.string(),
	role_id: z.string(),
});
const requestapiorganizationv1CreateRequest = z.strictObject({
	organization_name: z.string(),
	organization_slug: z.string().optional(),
	organization_logo_url: z.string().optional(),
	trusted_metadata: z.record(z.string(), z.json()).optional(),
	organization_external_id: z.string().optional(),
	sso_jit_provisioning: z.string().optional(),
	email_allowed_domains: z.array(z.string()).optional(),
	email_jit_provisioning: z.string().optional(),
	email_invites: z.string().optional(),
	auth_methods: z.string().optional(),
	allowed_auth_methods: z.array(z.string()).optional(),
	mfa_policy: z.string().optional(),
	rbac_email_implicit_role_assignments: z
		.array(requestapiorganizationv1EmailImplicitRoleAssignment)
		.optional(),
	mfa_methods: z.string().optional(),
	allowed_mfa_methods: z.array(z.string()).optional(),
	oauth_tenant_jit_provisioning: z.string().optional(),
	allowed_oauth_tenants: z.record(z.string(), z.json()).optional(),
	claimed_email_domains: z.array(z.string()).optional(),
	first_party_connected_apps_allowed_type: z
		.enum(['ALL_ALLOWED', 'RESTRICTED', 'NOT_ALLOWED'])
		.optional(),
	allowed_first_party_connected_apps: z.array(z.string()).optional(),
	third_party_connected_apps_allowed_type: z
		.enum(['ALL_ALLOWED', 'RESTRICTED', 'NOT_ALLOWED'])
		.optional(),
	allowed_third_party_connected_apps: z.array(z.string()).optional(),
});
const responseapiorganizationv1ActiveSSOConnection = z.looseObject({
	connection_id: z.string(),
	display_name: z.string(),
	identity_provider: z.string(),
});
const responseapiorganizationv1CustomRolePermission = z.looseObject({
	resource_id: z.string(),
	actions: z.array(z.json()),
});
const responseapiorganizationv1CustomRole = z.looseObject({
	role_id: z.string(),
	description: z.string(),
	permissions: z.array(responseapiorganizationv1CustomRolePermission),
});
const responseapiorganizationv1ActiveSCIMConnection = z.looseObject({
	connection_id: z.string(),
	display_name: z.string(),
});
const responseapiorganizationv1Organization = z.looseObject({
	organization_id: z.string(),
	organization_name: z.string(),
	organization_logo_url: z.string(),
	organization_slug: z.string(),
	sso_jit_provisioning: z.string(),
	sso_jit_provisioning_allowed_connections: z.array(z.string()),
	sso_active_connections: z.array(responseapiorganizationv1ActiveSSOConnection),
	email_allowed_domains: z.array(z.string()),
	email_jit_provisioning: z.string(),
	email_invites: z.string(),
	auth_methods: z.string(),
	allowed_auth_methods: z.array(z.string()),
	mfa_policy: z.string(),
	rbac_email_implicit_role_assignments: z.array(
		z.looseObject({ domain: z.string(), role_id: z.string() }),
	),
	mfa_methods: z.string(),
	allowed_mfa_methods: z.array(z.string()),
	oauth_tenant_jit_provisioning: z.string(),
	claimed_email_domains: z.array(z.string()),
	first_party_connected_apps_allowed_type: z.string(),
	allowed_first_party_connected_apps: z.array(z.string()),
	third_party_connected_apps_allowed_type: z.string(),
	allowed_third_party_connected_apps: z.array(z.string()),
	custom_roles: z.array(responseapiorganizationv1CustomRole),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	organization_external_id: z.string().nullish(),
	sso_default_connection_id: z.string().nullish(),
	scim_active_connection:
		responseapiorganizationv1ActiveSCIMConnection.nullish(),
	allowed_oauth_tenants: z.record(z.string(), z.json()).nullish(),
});
const responseapiorganizationv1CreateResponse = z.looseObject({
	request_id: z.string(),
	organization: responseapiorganizationv1Organization,
	status_code: z.int(),
});
const responseapiorganizationv1GetResponse = z.looseObject({
	request_id: z.string(),
	organization: responseapiorganizationv1Organization,
	status_code: z.int(),
});
const requestapiorganizationv1UpdateRequest = z.strictObject({
	organization_name: z.string().optional(),
	organization_slug: z.string().optional(),
	organization_logo_url: z.string().optional(),
	trusted_metadata: z.record(z.string(), z.json()).optional(),
	organization_external_id: z.string().optional(),
	sso_default_connection_id: z.string().optional(),
	sso_jit_provisioning: z.string().optional(),
	sso_jit_provisioning_allowed_connections: z.array(z.string()).optional(),
	email_allowed_domains: z.array(z.string()).optional(),
	email_jit_provisioning: z.string().optional(),
	email_invites: z.string().optional(),
	auth_methods: z.string().optional(),
	allowed_auth_methods: z.array(z.string()).optional(),
	mfa_policy: z.string().optional(),
	rbac_email_implicit_role_assignments: z
		.array(requestapiorganizationv1EmailImplicitRoleAssignment)
		.optional(),
	mfa_methods: z.string().optional(),
	allowed_mfa_methods: z.array(z.string()).optional(),
	oauth_tenant_jit_provisioning: z.string().optional(),
	allowed_oauth_tenants: z.record(z.string(), z.json()).optional(),
	claimed_email_domains: z.array(z.string()).optional(),
	first_party_connected_apps_allowed_type: z
		.enum(['ALL_ALLOWED', 'RESTRICTED', 'NOT_ALLOWED'])
		.optional(),
	allowed_first_party_connected_apps: z.array(z.string()).optional(),
	third_party_connected_apps_allowed_type: z
		.enum(['ALL_ALLOWED', 'RESTRICTED', 'NOT_ALLOWED'])
		.optional(),
	allowed_third_party_connected_apps: z.array(z.string()).optional(),
});
const responseapiorganizationv1UpdateResponse = z.looseObject({
	request_id: z.string(),
	organization: responseapiorganizationv1Organization,
	status_code: z.int(),
});
const responseapiorganizationv1DeleteResponse = z.looseObject({
	request_id: z.string(),
	organization_id: z.string(),
	status_code: z.int(),
});
const requestapiorganizationv1SearchQuery = z.strictObject({
	operator: z.enum(['OR', 'AND']),
	operands: z.array(z.record(z.string(), z.json())),
});
const requestapiorganizationv1SearchRequest = z.strictObject({
	cursor: z.string().optional(),
	limit: z.int().optional(),
	query: requestapiorganizationv1SearchQuery.optional(),
});
const responseapiorganizationv1ResultsMetadata = z.looseObject({
	total: z.int(),
	next_cursor: z.string().nullish(),
});
const responseapiorganizationv1SearchResponse = z.looseObject({
	request_id: z.string(),
	organizations: z.array(responseapiorganizationv1Organization),
	results_metadata: responseapiorganizationv1ResultsMetadata,
	status_code: z.int(),
});
const responseapiorganizationv1MetricsResponse = z.looseObject({
	request_id: z.string(),
	member_count: z.int(),
	status_code: z.int(),
});
const responseapiorganizationv1OrganizationConnectedApp = z.looseObject({
	connected_app_id: z.string(),
	name: z.string(),
	description: z.string(),
	client_type: z.string(),
	logo_url: z.string().nullish(),
});
const responseapiorganizationv1ConnectedAppsResponse = z.looseObject({
	request_id: z.string(),
	connected_apps: z.array(responseapiorganizationv1OrganizationConnectedApp),
	status_code: z.int(),
});
const responseapiorganizationv1OrganizationConnectedAppActiveMember =
	z.looseObject({
		member_id: z.string(),
		granted_scopes: z.array(z.string()),
	});
const responseapiorganizationv1GetConnectedAppResponse = z.looseObject({
	connected_app_id: z.string(),
	name: z.string(),
	description: z.string(),
	client_type: z.string(),
	active_members: z.array(
		responseapiorganizationv1OrganizationConnectedAppActiveMember,
	),
	status_code: z.int(),
	logo_url: z.string().nullish(),
});
const responseapiorganizationv1DeleteExternalIdResponse = z.looseObject({
	request_id: z.string(),
	organization: responseapiorganizationv1Organization,
	status_code: z.int(),
});
const requestapiorganizationv1organizationsmembersUpdateRequest =
	z.strictObject({
		name: z.string().optional(),
		trusted_metadata: z.record(z.string(), z.json()).optional(),
		untrusted_metadata: z.record(z.string(), z.json()).optional(),
		is_breakglass: z.boolean().optional(),
		mfa_phone_number: z.string().optional(),
		mfa_enrolled: z.boolean().optional(),
		roles: z.array(z.string()).optional(),
		preserve_existing_sessions: z.boolean().optional(),
		default_mfa_method: z.string().optional(),
		email_address: z.string().optional(),
		external_id: z.string().optional(),
		unlink_email: z.boolean().optional(),
	});
const responseapiorganizationv1SSORegistration = z.looseObject({
	connection_id: z.string(),
	external_id: z.string(),
	registration_id: z.string(),
	sso_attributes: z.record(z.string(), z.json()).nullish(),
});
const responseapiorganizationv1OAuthRegistration = z.looseObject({
	provider_type: z.string(),
	provider_subject: z.string(),
	member_oauth_registration_id: z.string(),
	profile_picture_url: z.string().nullish(),
	locale: z.string().nullish(),
});
const responseapiorganizationv1RetiredEmail = z.looseObject({
	email_id: z.string(),
	email_address: z.string(),
});
const responseapiorganizationv1MemberRoleSource = z.looseObject({
	type: z.string(),
	details: z.record(z.string(), z.json()).nullish(),
});
const responseapiorganizationv1MemberRole = z.looseObject({
	role_id: z.string(),
	sources: z.array(responseapiorganizationv1MemberRoleSource),
});
const responseapib2bscimv1Email = z.looseObject({
	value: z.string(),
	type: z.string(),
	primary: z.boolean(),
});
const responseapib2bscimv1PhoneNumber = z.looseObject({
	value: z.string(),
	type: z.string(),
	primary: z.boolean(),
});
const responseapib2bscimv1Address = z.looseObject({
	formatted: z.string(),
	street_address: z.string(),
	locality: z.string(),
	region: z.string(),
	postal_code: z.string(),
	country: z.string(),
	type: z.string(),
	primary: z.boolean(),
});
const responseapib2bscimv1IMs = z.looseObject({
	value: z.string(),
	type: z.string(),
	primary: z.boolean(),
});
const responseapib2bscimv1Photo = z.looseObject({
	value: z.string(),
	type: z.string(),
	primary: z.boolean(),
});
const responseapib2bscimv1Entitlement = z.looseObject({
	value: z.string(),
	type: z.string(),
	primary: z.boolean(),
});
const responseapib2bscimv1Role = z.looseObject({
	value: z.string(),
	type: z.string(),
	primary: z.boolean(),
});
const responseapib2bscimv1X509Certificate = z.looseObject({
	value: z.string(),
	type: z.string(),
	primary: z.boolean(),
});
const responseapib2bscimv1Name = z.looseObject({
	formatted: z.string(),
	family_name: z.string(),
	given_name: z.string(),
	middle_name: z.string(),
	honorific_prefix: z.string(),
	honorific_suffix: z.string(),
});
const responseapib2bscimv1Manager = z.looseObject({
	value: z.string(),
	ref: z.string(),
	display_name: z.string(),
});
const responseapib2bscimv1EnterpriseExtension = z.looseObject({
	employee_number: z.string(),
	cost_center: z.string(),
	division: z.string(),
	department: z.string(),
	organization: z.string(),
	manager: responseapib2bscimv1Manager.nullish(),
});
const responseapib2bscimv1SCIMAttributes = z.looseObject({
	user_name: z.string(),
	id: z.string(),
	external_id: z.string(),
	active: z.boolean(),
	groups: z.array(z.looseObject({ value: z.string(), display: z.string() })),
	display_name: z.string(),
	nick_name: z.string(),
	profile_url: z.string(),
	user_type: z.string(),
	title: z.string(),
	preferred_language: z.string(),
	locale: z.string(),
	timezone: z.string(),
	emails: z.array(responseapib2bscimv1Email),
	phone_numbers: z.array(responseapib2bscimv1PhoneNumber),
	addresses: z.array(responseapib2bscimv1Address),
	ims: z.array(responseapib2bscimv1IMs),
	photos: z.array(responseapib2bscimv1Photo),
	entitlements: z.array(responseapib2bscimv1Entitlement),
	roles: z.array(responseapib2bscimv1Role),
	x509certificates: z.array(responseapib2bscimv1X509Certificate),
	name: responseapib2bscimv1Name.nullish(),
	enterprise_extension: responseapib2bscimv1EnterpriseExtension.nullish(),
});
const responseapiorganizationv1SCIMRegistration = z.looseObject({
	connection_id: z.string(),
	registration_id: z.string(),
	external_id: z.string().nullish(),
	scim_attributes: responseapib2bscimv1SCIMAttributes.nullish(),
});
const responseapiorganizationv1Member = z.looseObject({
	organization_id: z.string(),
	member_id: z.string(),
	email_address: z.string(),
	status: z.string(),
	name: z.string(),
	sso_registrations: z.array(responseapiorganizationv1SSORegistration),
	is_breakglass: z.boolean(),
	member_password_id: z.string(),
	oauth_registrations: z.array(responseapiorganizationv1OAuthRegistration),
	email_address_verified: z.boolean(),
	mfa_phone_number_verified: z.boolean(),
	is_admin: z.boolean(),
	totp_registration_id: z.string(),
	retired_email_addresses: z.array(responseapiorganizationv1RetiredEmail),
	is_locked: z.boolean(),
	mfa_enrolled: z.boolean(),
	mfa_phone_number: z.string(),
	default_mfa_method: z.string(),
	roles: z.array(responseapiorganizationv1MemberRole),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	scim_registration: responseapiorganizationv1SCIMRegistration.nullish(),
	external_id: z.string().nullish(),
	lock_created_at: z.string().nullish(),
	lock_expires_at: z.string().nullish(),
});
const responseapiorganizationv1organizationsmembersUpdateResponse =
	z.looseObject({
		request_id: z.string(),
		member_id: z.string(),
		member: responseapiorganizationv1Member,
		organization: responseapiorganizationv1Organization,
		status_code: z.int(),
	});
const responseapiorganizationv1organizationsmembersDeleteResponse =
	z.looseObject({
		request_id: z.string(),
		member_id: z.string(),
		status_code: z.int(),
	});
const responseapiorganizationv1organizationsmembersReactivateResponse =
	z.looseObject({
		request_id: z.string(),
		member_id: z.string(),
		member: responseapiorganizationv1Member,
		organization: responseapiorganizationv1Organization,
		status_code: z.int(),
	});
const responseapiorganizationv1organizationsmembersDeleteMFAPhoneNumberResponse =
	z.looseObject({
		request_id: z.string(),
		member_id: z.string(),
		member: responseapiorganizationv1Member,
		organization: responseapiorganizationv1Organization,
		status_code: z.int(),
	});
const responseapiorganizationv1organizationsmembersDeleteTOTPResponse =
	z.looseObject({
		request_id: z.string(),
		member_id: z.string(),
		member: responseapiorganizationv1Member,
		organization: responseapiorganizationv1Organization,
		status_code: z.int(),
	});
const requestapiorganizationv1organizationsmembersSearchRequest =
	z.strictObject({
		organization_ids: z.array(z.string()),
		cursor: z.string().optional(),
		limit: z.int().optional(),
		query: requestapiorganizationv1SearchQuery.optional(),
	});
const responseapiorganizationv1organizationsmembersSearchResponse =
	z.looseObject({
		request_id: z.string(),
		members: z.array(responseapiorganizationv1Member),
		results_metadata: responseapiorganizationv1ResultsMetadata,
		organizations: z.record(z.string(), responseapiorganizationv1Organization),
		status_code: z.int(),
	});
const responseapiorganizationv1organizationsmembersDeletePasswordResponse =
	z.looseObject({
		request_id: z.string(),
		member_id: z.string(),
		member: responseapiorganizationv1Member,
		organization: responseapiorganizationv1Organization,
		status_code: z.int(),
	});
const requestapiorganizationv1organizationsmembersUnlinkRetiredEmailRequest =
	z.strictObject({
		email_id: z.string().optional(),
		email_address: z.string().optional(),
	});
const responseapiorganizationv1organizationsmembersUnlinkRetiredEmailResponse =
	z.looseObject({
		request_id: z.string(),
		member_id: z.string(),
		organization_id: z.string(),
		member: responseapiorganizationv1Member,
		organization: responseapiorganizationv1Organization,
		status_code: z.int(),
	});
const requestapiorganizationv1organizationsmembersStartEmailUpdateRequest =
	z.strictObject({
		email_address: z.string(),
		login_redirect_url: z.string().optional(),
		locale: z.enum(['en', 'es', 'pt-br', 'fr']).optional(),
		login_template_id: z.string().optional(),
		delivery_method: z.enum(['EMAIL_MAGIC_LINK', 'EMAIL_OTP']).optional(),
	});
const responseapiorganizationv1organizationsmembersStartEmailUpdateResponse =
	z.looseObject({
		request_id: z.string(),
		member_id: z.string(),
		member: responseapiorganizationv1Member,
		organization: responseapiorganizationv1Organization,
		status_code: z.int(),
	});
const responseapiorganizationv1MemberConnectedApp = z.looseObject({
	connected_app_id: z.string(),
	name: z.string(),
	description: z.string(),
	client_type: z.string(),
	scopes_granted: z.string(),
	logo_url: z.string().nullish(),
});
const responseapiorganizationv1organizationsmembersGetConnectedAppsResponse =
	z.looseObject({
		request_id: z.string(),
		connected_apps: z.array(responseapiorganizationv1MemberConnectedApp),
		status_code: z.int(),
	});
const responseapiorganizationv1organizationsmembersDeleteExternalIdResponse =
	z.looseObject({
		request_id: z.string(),
		member_id: z.string(),
		member: responseapiorganizationv1Member,
		organization: responseapiorganizationv1Organization,
		status_code: z.int(),
	});
const requestapiorganizationv1organizationsmembersCreateRequest =
	z.strictObject({
		email_address: z.string(),
		name: z.string().optional(),
		trusted_metadata: z.record(z.string(), z.json()).optional(),
		untrusted_metadata: z.record(z.string(), z.json()).optional(),
		create_member_as_pending: z.boolean().optional(),
		is_breakglass: z.boolean().optional(),
		mfa_phone_number: z.string().optional(),
		mfa_enrolled: z.boolean().optional(),
		roles: z.array(z.string()).optional(),
		external_id: z.string().optional(),
	});
const responseapiorganizationv1organizationsmembersCreateResponse =
	z.looseObject({
		request_id: z.string(),
		member_id: z.string(),
		member: responseapiorganizationv1Member,
		organization: responseapiorganizationv1Organization,
		status_code: z.int(),
	});
const responseapiorganizationv1organizationsmembersGetResponse = z.looseObject({
	request_id: z.string(),
	member_id: z.string(),
	member: responseapiorganizationv1Member,
	organization: responseapiorganizationv1Organization,
	status_code: z.int(),
});
const responseapiorganizationv1organizationsmembersconnectedappsRevokeResponse =
	z.looseObject({ request_id: z.string(), status_code: z.int() });
const requestapiuserv1Name = z.strictObject({
	first_name: z.string().optional(),
	middle_name: z.string().optional(),
	last_name: z.string().optional(),
});
const requestapiattributev1Attributes = z.strictObject({
	ip_address: z.string().optional(),
	user_agent: z.string().optional(),
});
const requestapiuserv1CreateRequest = z.strictObject({
	email: z.string().optional(),
	name: requestapiuserv1Name.optional(),
	attributes: requestapiattributev1Attributes.optional(),
	phone_number: z.string().optional(),
	create_user_as_pending: z.boolean().optional(),
	trusted_metadata: z.record(z.string(), z.json()).optional(),
	untrusted_metadata: z.record(z.string(), z.json()).optional(),
	external_id: z.string().optional(),
	roles: z.array(z.string()).optional(),
});
const responseapiuserv1Email = z.looseObject({
	email_id: z.string(),
	email: z.string(),
	verified: z.boolean(),
});
const responseapiuserv1PhoneNumber = z.looseObject({
	phone_id: z.string(),
	phone_number: z.string(),
	verified: z.boolean(),
});
const responseapiuserv1WebAuthnRegistration = z.looseObject({
	webauthn_registration_id: z.string(),
	domain: z.string(),
	user_agent: z.string(),
	verified: z.boolean(),
	authenticator_type: z.string(),
	name: z.string(),
});
const responseapiuserv1OAuthProvider = z.looseObject({
	provider_type: z.string(),
	provider_subject: z.string(),
	profile_picture_url: z.string(),
	locale: z.string(),
	oauth_user_registration_id: z.string(),
});
const responseapiuserv1CryptoWallet = z.looseObject({
	crypto_wallet_id: z.string(),
	crypto_wallet_address: z.string(),
	crypto_wallet_type: z.string(),
	verified: z.boolean(),
});
const responseapiuserv1BiometricRegistration = z.looseObject({
	biometric_registration_id: z.string(),
	verified: z.boolean(),
});
const responseapiuserv1Name = z.looseObject({
	first_name: z.string().nullish(),
	middle_name: z.string().nullish(),
	last_name: z.string().nullish(),
});
const responseapiuserv1User = z.looseObject({
	user_id: z.string(),
	emails: z.array(responseapiuserv1Email),
	status: z.string(),
	phone_numbers: z.array(responseapiuserv1PhoneNumber),
	webauthn_registrations: z.array(responseapiuserv1WebAuthnRegistration),
	providers: z.array(responseapiuserv1OAuthProvider),
	totps: z.array(z.looseObject({ totp_id: z.string(), verified: z.boolean() })),
	crypto_wallets: z.array(responseapiuserv1CryptoWallet),
	biometric_registrations: z.array(responseapiuserv1BiometricRegistration),
	is_locked: z.boolean(),
	roles: z.array(z.string()),
	name: responseapiuserv1Name.nullish(),
	created_at: z.string().nullish(),
	external_id: z.string().nullish(),
	lock_created_at: z.string().nullish(),
	lock_expires_at: z.string().nullish(),
});
const responseapiuserv1CreateResponse = z.looseObject({
	request_id: z.string(),
	user_id: z.string(),
	email_id: z.string(),
	status: z.string(),
	phone_id: z.string(),
	user: responseapiuserv1User,
	status_code: z.int(),
});
const responseapiuserv1GetResponse = z.looseObject({
	request_id: z.string(),
	user_id: z.string(),
	emails: z.array(responseapiuserv1Email),
	status: z.string(),
	phone_numbers: z.array(responseapiuserv1PhoneNumber),
	webauthn_registrations: z.array(responseapiuserv1WebAuthnRegistration),
	providers: z.array(responseapiuserv1OAuthProvider),
	totps: z.array(z.looseObject({ totp_id: z.string(), verified: z.boolean() })),
	crypto_wallets: z.array(responseapiuserv1CryptoWallet),
	biometric_registrations: z.array(responseapiuserv1BiometricRegistration),
	is_locked: z.boolean(),
	roles: z.array(z.string()),
	status_code: z.int(),
	name: responseapiuserv1Name.nullish(),
	created_at: z.string().nullish(),
	external_id: z.string().nullish(),
	lock_created_at: z.string().nullish(),
	lock_expires_at: z.string().nullish(),
});
const requestapiuserv1UpdateRequest = z.strictObject({
	name: requestapiuserv1Name.optional(),
	attributes: requestapiattributev1Attributes.optional(),
	trusted_metadata: z.record(z.string(), z.json()).optional(),
	untrusted_metadata: z.record(z.string(), z.json()).optional(),
	external_id: z.string().optional(),
	roles: z.array(z.string()).optional(),
});
const responseapiuserv1UpdateResponse = z.looseObject({
	request_id: z.string(),
	user_id: z.string(),
	emails: z.array(responseapiuserv1Email),
	phone_numbers: z.array(responseapiuserv1PhoneNumber),
	crypto_wallets: z.array(responseapiuserv1CryptoWallet),
	user: responseapiuserv1User,
	status_code: z.int(),
});
const responseapiuserv1DeleteResponse = z.looseObject({
	request_id: z.string(),
	user_id: z.string(),
	status_code: z.int(),
});
const requestapiuserv1SearchUsersQuery = z.strictObject({
	operator: z.enum(['OR', 'AND']),
	operands: z.array(z.record(z.string(), z.json())),
});
const requestapiuserv1SearchRequest = z.strictObject({
	cursor: z.string().optional(),
	limit: z.int().optional(),
	query: requestapiuserv1SearchUsersQuery.optional(),
});
const responseapiuserv1ResultsMetadata = z.looseObject({
	total: z.int(),
	next_cursor: z.string().nullish(),
});
const responseapiuserv1SearchResponse = z.looseObject({
	request_id: z.string(),
	results: z.array(responseapiuserv1User),
	results_metadata: responseapiuserv1ResultsMetadata,
	status_code: z.int(),
});
const responseapiuserv1DeleteEmailResponse = z.looseObject({
	request_id: z.string(),
	user_id: z.string(),
	user: responseapiuserv1User,
	status_code: z.int(),
});
const responseapiuserv1DeletePhoneNumberResponse = z.looseObject({
	request_id: z.string(),
	user_id: z.string(),
	user: responseapiuserv1User,
	status_code: z.int(),
});
const responseapiuserv1DeleteWebAuthnRegistrationResponse = z.looseObject({
	request_id: z.string(),
	user_id: z.string(),
	user: responseapiuserv1User,
	status_code: z.int(),
});
const responseapiuserv1DeleteBiometricRegistrationResponse = z.looseObject({
	request_id: z.string(),
	user_id: z.string(),
	user: responseapiuserv1User,
	status_code: z.int(),
});
const responseapiuserv1DeleteTOTPResponse = z.looseObject({
	request_id: z.string(),
	user_id: z.string(),
	user: responseapiuserv1User,
	status_code: z.int(),
});
const responseapiuserv1DeleteCryptoWalletResponse = z.looseObject({
	request_id: z.string(),
	user_id: z.string(),
	user: responseapiuserv1User,
	status_code: z.int(),
});
const responseapiuserv1DeletePasswordResponse = z.looseObject({
	request_id: z.string(),
	user_id: z.string(),
	user: responseapiuserv1User,
	status_code: z.int(),
});
const responseapiuserv1DeleteOAuthRegistrationResponse = z.looseObject({
	request_id: z.string(),
	user_id: z.string(),
	user: responseapiuserv1User,
	status_code: z.int(),
});
const responseapiuserv1DeleteExternalIdResponse = z.looseObject({
	request_id: z.string(),
	user_id: z.string(),
	user: responseapiuserv1User,
	status_code: z.int(),
});
const responseapiuserv1UserConnectedApp = z.looseObject({
	connected_app_id: z.string(),
	name: z.string(),
	description: z.string(),
	client_type: z.string(),
	scopes_granted: z.string(),
	logo_url: z.string().nullish(),
});
const responseapiuserv1ConnectedAppsResponse = z.looseObject({
	request_id: z.string(),
	connected_apps: z.array(responseapiuserv1UserConnectedApp),
	status_code: z.int(),
});
const responseapiuserv1RevokeResponse = z.looseObject({
	request_id: z.string(),
	status_code: z.int(),
});
const responseapisessionv1sessionsAuthenticationFactorType = z.enum([
	'magic_link',
	'otp',
	'oauth',
	'webauthn',
	'totp',
	'crypto',
	'password',
	'signature_challenge',
	'sso',
	'imported',
	'recovery_codes',
	'email_otp',
	'impersonated',
	'trusted_auth_token',
]);
const responseapisessionv1sessionsAuthenticationFactorDeliveryMethod = z.enum([
	'email',
	'sms',
	'whatsapp',
	'embedded',
	'oauth_google',
	'oauth_microsoft',
	'oauth_apple',
	'webauthn_registration',
	'authenticator_app',
	'oauth_github',
	'recovery_code',
	'oauth_facebook',
	'crypto_wallet',
	'oauth_amazon',
	'oauth_bitbucket',
	'oauth_coinbase',
	'oauth_discord',
	'oauth_figma',
	'oauth_gitlab',
	'oauth_instagram',
	'oauth_linkedin',
	'oauth_shopify',
	'oauth_slack',
	'oauth_snapchat',
	'oauth_spotify',
	'oauth_steam',
	'oauth_tiktok',
	'oauth_twitch',
	'oauth_twitter',
	'knowledge',
	'biometric',
	'sso_saml',
	'sso_oidc',
	'oauth_salesforce',
	'oauth_yahoo',
	'oauth_hubspot',
	'imported_auth0',
	'oauth_exchange_slack',
	'oauth_exchange_hubspot',
	'oauth_exchange_github',
	'oauth_exchange_google',
	'impersonation',
	'oauth_access_token_exchange',
	'trusted_token_exchange',
]);
const responseapisessionv1EmailFactor = z.looseObject({
	email_id: z.string(),
	email_address: z.string(),
});
const responseapisessionv1PhoneNumberFactor = z.looseObject({
	phone_id: z.string(),
	phone_number: z.string(),
});
const responseapisessionv1GoogleOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1MicrosoftOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1AppleOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1WebAuthnFactor = z.looseObject({
	webauthn_registration_id: z.string(),
	domain: z.string(),
	user_agent: z.string().nullish(),
});
const responseapisessionv1GithubOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1FacebookOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1CryptoWalletFactor = z.looseObject({
	crypto_wallet_id: z.string(),
	crypto_wallet_address: z.string(),
	crypto_wallet_type: z.string(),
});
const responseapisessionv1AmazonOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1BitbucketOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1CoinbaseOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1DiscordOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1FigmaOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1GitLabOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1InstagramOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1LinkedInOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1ShopifyOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1SlackOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1SnapchatOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1SpotifyOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1SteamOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1TikTokOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1TwitchOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1TwitterOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1SAMLSSOFactor = z.looseObject({
	id: z.string(),
	provider_id: z.string(),
	external_id: z.string(),
});
const responseapisessionv1OIDCSSOFactor = z.looseObject({
	id: z.string(),
	provider_id: z.string(),
	external_id: z.string(),
});
const responseapisessionv1SalesforceOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1YahooOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1HubspotOAuthFactor = z.looseObject({
	id: z.string(),
	provider_subject: z.string(),
	email_id: z.string().nullish(),
});
const responseapisessionv1ImpersonatedFactor = z.looseObject({
	impersonator_id: z.string(),
	impersonator_email_address: z.string(),
});
const responseapisessionv1AuthenticationFactor = z.looseObject({
	type: responseapisessionv1sessionsAuthenticationFactorType,
	delivery_method:
		responseapisessionv1sessionsAuthenticationFactorDeliveryMethod,
	last_authenticated_at: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	email_factor: responseapisessionv1EmailFactor.nullish(),
	phone_number_factor: responseapisessionv1PhoneNumberFactor.nullish(),
	google_oauth_factor: responseapisessionv1GoogleOAuthFactor.nullish(),
	microsoft_oauth_factor: responseapisessionv1MicrosoftOAuthFactor.nullish(),
	apple_oauth_factor: responseapisessionv1AppleOAuthFactor.nullish(),
	webauthn_factor: responseapisessionv1WebAuthnFactor.nullish(),
	authenticator_app_factor: z.looseObject({ totp_id: z.string() }).nullish(),
	github_oauth_factor: responseapisessionv1GithubOAuthFactor.nullish(),
	facebook_oauth_factor: responseapisessionv1FacebookOAuthFactor.nullish(),
	crypto_wallet_factor: responseapisessionv1CryptoWalletFactor.nullish(),
	amazon_oauth_factor: responseapisessionv1AmazonOAuthFactor.nullish(),
	bitbucket_oauth_factor: responseapisessionv1BitbucketOAuthFactor.nullish(),
	coinbase_oauth_factor: responseapisessionv1CoinbaseOAuthFactor.nullish(),
	discord_oauth_factor: responseapisessionv1DiscordOAuthFactor.nullish(),
	figma_oauth_factor: responseapisessionv1FigmaOAuthFactor.nullish(),
	git_lab_oauth_factor: responseapisessionv1GitLabOAuthFactor.nullish(),
	instagram_oauth_factor: responseapisessionv1InstagramOAuthFactor.nullish(),
	linked_in_oauth_factor: responseapisessionv1LinkedInOAuthFactor.nullish(),
	shopify_oauth_factor: responseapisessionv1ShopifyOAuthFactor.nullish(),
	slack_oauth_factor: responseapisessionv1SlackOAuthFactor.nullish(),
	snapchat_oauth_factor: responseapisessionv1SnapchatOAuthFactor.nullish(),
	spotify_oauth_factor: responseapisessionv1SpotifyOAuthFactor.nullish(),
	steam_oauth_factor: responseapisessionv1SteamOAuthFactor.nullish(),
	tik_tok_oauth_factor: responseapisessionv1TikTokOAuthFactor.nullish(),
	twitch_oauth_factor: responseapisessionv1TwitchOAuthFactor.nullish(),
	twitter_oauth_factor: responseapisessionv1TwitterOAuthFactor.nullish(),
	embeddable_magic_link_factor: z
		.looseObject({ embedded_id: z.string() })
		.nullish(),
	biometric_factor: z
		.looseObject({ biometric_registration_id: z.string() })
		.nullish(),
	saml_sso_factor: responseapisessionv1SAMLSSOFactor.nullish(),
	oidc_sso_factor: responseapisessionv1OIDCSSOFactor.nullish(),
	salesforce_oauth_factor: responseapisessionv1SalesforceOAuthFactor.nullish(),
	yahoo_oauth_factor: responseapisessionv1YahooOAuthFactor.nullish(),
	hubspot_oauth_factor: responseapisessionv1HubspotOAuthFactor.nullish(),
	slack_oauth_exchange_factor: z
		.looseObject({ email_id: z.string() })
		.nullish(),
	hubspot_oauth_exchange_factor: z
		.looseObject({ email_id: z.string() })
		.nullish(),
	github_oauth_exchange_factor: z
		.looseObject({ email_id: z.string() })
		.nullish(),
	google_oauth_exchange_factor: z
		.looseObject({ email_id: z.string() })
		.nullish(),
	impersonated_factor: responseapisessionv1ImpersonatedFactor.nullish(),
	trusted_auth_token_factor: z.looseObject({ token_id: z.string() }).nullish(),
});
const responseapiattributev1Attributes = z.looseObject({
	ip_address: z.string().nullish(),
	user_agent: z.string().nullish(),
});
const responseapisessionv1Session = z.looseObject({
	session_id: z.string(),
	user_id: z.string(),
	authentication_factors: z.array(responseapisessionv1AuthenticationFactor),
	roles: z.array(z.string()),
	started_at: z.string().nullish(),
	last_accessed_at: z.string().nullish(),
	expires_at: z.string().nullish(),
	attributes: responseapiattributev1Attributes.nullish(),
});
const responseapisessionv1GetResponse = z.looseObject({
	request_id: z.string(),
	sessions: z.array(responseapisessionv1Session),
	status_code: z.int(),
});
const responseapisessionv1RevokeResponse = z.looseObject({
	request_id: z.string(),
	status_code: z.int(),
});
const responseapib2bsessionv1MemberSession = z.looseObject({
	member_session_id: z.string(),
	member_id: z.string(),
	started_at: z.string(),
	last_accessed_at: z.string(),
	expires_at: z.string(),
	authentication_factors: z.array(responseapisessionv1AuthenticationFactor),
	organization_id: z.string(),
	roles: z.array(z.string()),
	organization_slug: z.string(),
});
const responseapib2bsessionv1GetResponse = z.looseObject({
	request_id: z.string(),
	member_sessions: z.array(responseapib2bsessionv1MemberSession),
	status_code: z.int(),
});
const responseapib2bsessionv1RevokeResponse = z.looseObject({
	request_id: z.string(),
	status_code: z.int(),
});
const responseapib2brbacv1PolicyRolePermission = z.looseObject({
	resource_id: z.string(),
	actions: z.array(z.json()),
});
const responseapib2brbacv1PolicyRole = z.looseObject({
	role_id: z.string(),
	description: z.string(),
	permissions: z.array(responseapib2brbacv1PolicyRolePermission),
});
const responseapib2brbacv1PolicyResource = z.looseObject({
	resource_id: z.string(),
	description: z.string(),
	actions: z.array(z.string()),
});
const responseapib2brbacv1PolicyScopePermission = z.looseObject({
	resource_id: z.string(),
	actions: z.array(z.json()),
});
const responseapib2brbacv1PolicyScope = z.looseObject({
	scope: z.string(),
	description: z.string(),
	permissions: z.array(responseapib2brbacv1PolicyScopePermission),
});
const responseapib2brbacv1Policy = z.looseObject({
	roles: z.array(responseapib2brbacv1PolicyRole),
	resources: z.array(responseapib2brbacv1PolicyResource),
	scopes: z.array(responseapib2brbacv1PolicyScope),
});
const responseapib2brbacv1PolicyResponse = z.looseObject({
	request_id: z.string(),
	status_code: z.int(),
	policy: responseapib2brbacv1Policy.nullish(),
});
const responseapib2brbacv1OrgPolicy = z.looseObject({
	roles: z.array(responseapib2brbacv1PolicyRole),
});
const responseapib2brbacv1b2brbacorganizationsGetOrgPolicyResponse =
	z.looseObject({
		request_id: z.string(),
		org_policy: responseapib2brbacv1OrgPolicy,
		status_code: z.int(),
	});
const requestapib2brbacv1PolicyRolePermission = z.strictObject({
	resource_id: z.string(),
	actions: z.array(z.json()),
});
const requestapib2brbacv1PolicyRole = z.strictObject({
	role_id: z.string(),
	description: z.string(),
	permissions: z.array(requestapib2brbacv1PolicyRolePermission),
});
const requestapib2brbacv1OrgPolicy = z.strictObject({
	roles: z.array(requestapib2brbacv1PolicyRole),
});
const requestapib2brbacv1b2brbacorganizationsSetOrgPolicyRequest =
	z.strictObject({ org_policy: requestapib2brbacv1OrgPolicy });
const responseapib2brbacv1b2brbacorganizationsSetOrgPolicyResponse =
	z.looseObject({
		request_id: z.string(),
		org_policy: responseapib2brbacv1OrgPolicy,
		status_code: z.int(),
	});
const responseapiconsumerrbacv1PolicyRolePermission = z.looseObject({
	resource_id: z.string(),
	actions: z.array(z.json()),
});
const responseapiconsumerrbacv1PolicyRole = z.looseObject({
	role_id: z.string(),
	description: z.string(),
	permissions: z.array(responseapiconsumerrbacv1PolicyRolePermission),
});
const responseapiconsumerrbacv1PolicyResource = z.looseObject({
	resource_id: z.string(),
	description: z.string(),
	actions: z.array(z.string()),
});
const responseapiconsumerrbacv1PolicyScopePermission = z.looseObject({
	resource_id: z.string(),
	actions: z.array(z.json()),
});
const responseapiconsumerrbacv1PolicyScope = z.looseObject({
	scope: z.string(),
	description: z.string(),
	permissions: z.array(responseapiconsumerrbacv1PolicyScopePermission),
});
const responseapiconsumerrbacv1Policy = z.looseObject({
	roles: z.array(responseapiconsumerrbacv1PolicyRole),
	resources: z.array(responseapiconsumerrbacv1PolicyResource),
	scopes: z.array(responseapiconsumerrbacv1PolicyScope),
});
const responseapiconsumerrbacv1PolicyResponse = z.looseObject({
	request_id: z.string(),
	status_code: z.int(),
	policy: responseapiconsumerrbacv1Policy.nullish(),
});
const responseapidebugv1WhoamiResponse = z.looseObject({
	request_id: z.string(),
	project_id: z.string(),
	name: z.string(),
	status_code: z.int(),
});
const responseapim2mv1M2MClient = z.looseObject({
	client_id: z.string(),
	client_name: z.string(),
	client_description: z.string(),
	status: z.string(),
	scopes: z.array(z.string()),
});
const responseapim2mv1m2mclientsGetResponse = z.looseObject({
	request_id: z.string(),
	m2m_client: responseapim2mv1M2MClient,
	status_code: z.int(),
});
const requestapim2mv1m2mclientsUpdateRequest = z.strictObject({
	client_name: z.string().optional(),
	client_description: z.string().optional(),
	status: z.enum(['active', 'inactive']).optional(),
	scopes: z.array(z.string()).optional(),
	trusted_metadata: z.record(z.string(), z.json()).optional(),
});
const responseapim2mv1m2mclientsUpdateResponse = z.looseObject({
	request_id: z.string(),
	m2m_client: responseapim2mv1M2MClient,
	status_code: z.int(),
});
const responseapim2mv1m2mclientsDeleteResponse = z.looseObject({
	request_id: z.string(),
	client_id: z.string(),
	status_code: z.int(),
});
const requestapim2mv1M2MSearchQuery = z.strictObject({
	operator: z.enum(['OR', 'AND']),
	operands: z.array(z.record(z.string(), z.json())),
});
const requestapim2mv1m2mclientsSearchRequest = z.strictObject({
	cursor: z.string().optional(),
	limit: z.int().optional(),
	query: requestapim2mv1M2MSearchQuery.optional(),
});
const responseapim2mv1ResultsMetadata = z.looseObject({
	total: z.int(),
	next_cursor: z.string().nullish(),
});
const responseapim2mv1m2mclientsSearchResponse = z.looseObject({
	request_id: z.string(),
	m2m_clients: z.array(responseapim2mv1M2MClient),
	results_metadata: responseapim2mv1ResultsMetadata,
	status_code: z.int(),
});
const requestapimagicv1magiclinksemailInviteRequest = z.strictObject({
	email: z.string(),
	invite_template_id: z.string().optional(),
	attributes: requestapiattributev1Attributes.optional(),
	name: requestapiuserv1Name.optional(),
	invite_magic_link_url: z.string().optional(),
	invite_expiration_minutes: z.int().optional(),
	locale: z.enum(['en', 'es', 'pt-br', 'fr']).optional(),
	trusted_metadata: z.record(z.string(), z.json()).optional(),
	untrusted_metadata: z.record(z.string(), z.json()).optional(),
});
const responseapimagicv1magiclinksemailInviteResponse = z.looseObject({
	request_id: z.string(),
	user_id: z.string(),
	email_id: z.string(),
	status_code: z.int(),
});
const responseapimagicv1magiclinksemailRevokeInviteResponse = z.looseObject({
	request_id: z.string(),
	status_code: z.int(),
});
const requestapib2bmagicv1b2bmagiclinksemailInviteRequest = z.strictObject({
	organization_id: z.string(),
	email_address: z.string(),
	invite_redirect_url: z.string().optional(),
	invited_by_member_id: z.string().optional(),
	name: z.string().optional(),
	trusted_metadata: z.record(z.string(), z.json()).optional(),
	untrusted_metadata: z.record(z.string(), z.json()).optional(),
	invite_template_id: z.string().optional(),
	locale: z.enum(['en', 'es', 'pt-br', 'fr']).optional(),
	roles: z.array(z.string()).optional(),
	invite_expiration_minutes: z.int().optional(),
});
const responseapib2bmagicv1b2bmagiclinksemailInviteResponse = z.looseObject({
	request_id: z.string(),
	member_id: z.string(),
	member: responseapiorganizationv1Member,
	organization: responseapiorganizationv1Organization,
	status_code: z.int(),
});
const requestapib2bpasswordv1b2bpasswordsemailRequireResetRequest =
	z.strictObject({
		email_address: z.string(),
		organization_id: z.string().optional(),
		member_id: z.string().optional(),
	});
const responseapib2bpasswordv1b2bpasswordsemailRequireResetResponse =
	z.looseObject({
		request_id: z.string(),
		status_code: z.int(),
		member_id: z.string().nullish(),
		member: responseapiorganizationv1Member.nullish(),
		organization: responseapiorganizationv1Organization.nullish(),
	});
const responseapiprojectv1projectProjectMetricMetricType = z.enum([
	'UNKNOWN',
	'USER_COUNT',
	'ORGANIZATION_COUNT',
	'MEMBER_COUNT',
	'M2M_CLIENT_COUNT',
]);
const responseapiprojectv1ProjectMetric = z.looseObject({
	metric_type: responseapiprojectv1projectProjectMetricMetricType,
	count: z.int(),
});
const responseapiprojectv1MetricsResponse = z.looseObject({
	request_id: z.string(),
	project_id: z.string(),
	metrics: z.array(responseapiprojectv1ProjectMetric),
	status_code: z.int(),
});
const responseapissov1X509Certificate = z.looseObject({
	certificate_id: z.string(),
	certificate: z.string(),
	issuer: z.string(),
	created_at: z.string().nullish(),
	expires_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const responseapissov1SAMLConnection = z.looseObject({
	organization_id: z.string(),
	connection_id: z.string(),
	status: z.string(),
	idp_entity_id: z.string(),
	display_name: z.string(),
	idp_sso_url: z.string(),
	acs_url: z.string(),
	audience_uri: z.string(),
	signing_certificates: z.array(responseapissov1X509Certificate),
	verification_certificates: z.array(responseapissov1X509Certificate),
	saml_connection_implicit_role_assignments: z.array(
		z.looseObject({ role_id: z.string() }),
	),
	saml_group_implicit_role_assignments: z.array(
		z.looseObject({ role_id: z.string(), group: z.string() }),
	),
	alternative_audience_uri: z.string(),
	identity_provider: z.string(),
	nameid_format: z.string(),
	alternative_acs_url: z.string(),
	idp_initiated_auth_disabled: z.boolean(),
	allow_gateway_callback: z.boolean(),
	attribute_mapping: z.record(z.string(), z.json()).nullish(),
});
const responseapissov1OIDCConnection = z.looseObject({
	organization_id: z.string(),
	connection_id: z.string(),
	status: z.string(),
	display_name: z.string(),
	redirect_url: z.string(),
	client_id: z.string(),
	issuer: z.string(),
	authorization_url: z.string(),
	token_url: z.string(),
	userinfo_url: z.string(),
	jwks_url: z.string(),
	identity_provider: z.string(),
	custom_scopes: z.string(),
	attribute_mapping: z.record(z.string(), z.json()).nullish(),
});
const responseapissov1Connection = z.looseObject({
	organization_id: z.string(),
	connection_id: z.string(),
	external_organization_id: z.string(),
	external_connection_id: z.string(),
	display_name: z.string(),
	status: z.string(),
	external_connection_implicit_role_assignments: z.array(
		z.looseObject({ role_id: z.string() }),
	),
	external_group_implicit_role_assignments: z.array(
		z.looseObject({ role_id: z.string(), group: z.string() }),
	),
});
const responseapissov1GetConnectionsResponse = z.looseObject({
	request_id: z.string(),
	saml_connections: z.array(responseapissov1SAMLConnection),
	oidc_connections: z.array(responseapissov1OIDCConnection),
	external_connections: z.array(responseapissov1Connection),
	status_code: z.int(),
});
const responseapissov1DeleteConnectionResponse = z.looseObject({
	request_id: z.string(),
	connection_id: z.string(),
	status_code: z.int(),
});
const requestapissov1ssooidcCreateConnectionRequestIdentityProvider = z.enum([
	'classlink',
	'cyberark',
	'duo',
	'generic',
	'google-workspace',
	'jumpcloud',
	'keycloak',
	'miniorange',
	'microsoft-entra',
	'okta',
	'onelogin',
	'pingfederate',
	'rippling',
	'salesforce',
	'shibboleth',
]);
const requestapissov1ssooidcCreateConnectionRequest = z.strictObject({
	display_name: z.string().optional(),
	identity_provider:
		requestapissov1ssooidcCreateConnectionRequestIdentityProvider.optional(),
});
const responseapissov1ssooidcCreateConnectionResponse = z.looseObject({
	request_id: z.string(),
	status_code: z.int(),
	connection: responseapissov1OIDCConnection.nullish(),
});
const requestapissov1ssooidcUpdateConnectionRequestIdentityProvider = z.enum([
	'classlink',
	'cyberark',
	'duo',
	'generic',
	'google-workspace',
	'jumpcloud',
	'keycloak',
	'miniorange',
	'microsoft-entra',
	'okta',
	'onelogin',
	'pingfederate',
	'rippling',
	'salesforce',
	'shibboleth',
]);
const requestapissov1ssooidcUpdateConnectionRequest = z.strictObject({
	display_name: z.string().optional(),
	client_id: z.string().optional(),
	client_secret: z.string().optional(),
	issuer: z.string().optional(),
	authorization_url: z.string().optional(),
	token_url: z.string().optional(),
	userinfo_url: z.string().optional(),
	jwks_url: z.string().optional(),
	identity_provider:
		requestapissov1ssooidcUpdateConnectionRequestIdentityProvider.optional(),
	custom_scopes: z.string().optional(),
	attribute_mapping: z.record(z.string(), z.json()).optional(),
});
const responseapissov1ssooidcUpdateConnectionResponse = z.looseObject({
	request_id: z.string(),
	status_code: z.int(),
	connection: responseapissov1OIDCConnection.nullish(),
	warning: z.string().nullish(),
});
const requestapissov1ssosamlCreateConnectionRequestIdentityProvider = z.enum([
	'classlink',
	'cyberark',
	'duo',
	'generic',
	'google-workspace',
	'jumpcloud',
	'keycloak',
	'miniorange',
	'microsoft-entra',
	'okta',
	'onelogin',
	'pingfederate',
	'rippling',
	'salesforce',
	'shibboleth',
]);
const requestapissov1ssosamlCreateConnectionRequest = z.strictObject({
	display_name: z.string().optional(),
	identity_provider:
		requestapissov1ssosamlCreateConnectionRequestIdentityProvider.optional(),
});
const responseapissov1ssosamlCreateConnectionResponse = z.looseObject({
	request_id: z.string(),
	status_code: z.int(),
	connection: responseapissov1SAMLConnection.nullish(),
});
const requestapissov1SAMLGroupImplicitRoleAssignment = z.strictObject({
	role_id: z.string(),
	group: z.string(),
});
const requestapissov1ssosamlUpdateConnectionRequestIdentityProvider = z.enum([
	'classlink',
	'cyberark',
	'duo',
	'generic',
	'google-workspace',
	'jumpcloud',
	'keycloak',
	'miniorange',
	'microsoft-entra',
	'okta',
	'onelogin',
	'pingfederate',
	'rippling',
	'salesforce',
	'shibboleth',
]);
const requestapissov1ssosamlUpdateConnectionRequest = z.strictObject({
	idp_entity_id: z.string().optional(),
	display_name: z.string().optional(),
	attribute_mapping: z.record(z.string(), z.json()).optional(),
	x509_certificate: z.string().optional(),
	idp_sso_url: z.string().optional(),
	saml_connection_implicit_role_assignments: z
		.array(z.strictObject({ role_id: z.string() }))
		.optional(),
	saml_group_implicit_role_assignments: z
		.array(requestapissov1SAMLGroupImplicitRoleAssignment)
		.optional(),
	alternative_audience_uri: z.string().optional(),
	identity_provider:
		requestapissov1ssosamlUpdateConnectionRequestIdentityProvider.optional(),
	signing_private_key: z.string().optional(),
	nameid_format: z.string().optional(),
	alternative_acs_url: z.string().optional(),
	idp_initiated_auth_disabled: z.boolean().optional(),
	saml_encryption_private_key: z.string().optional(),
	allow_gateway_callback: z.boolean().optional(),
});
const responseapissov1ssosamlUpdateConnectionResponse = z.looseObject({
	request_id: z.string(),
	status_code: z.int(),
	connection: responseapissov1SAMLConnection.nullish(),
});
const responseapissov1ssosamlUpdateByURLResponse = z.looseObject({
	request_id: z.string(),
	status_code: z.int(),
	connection: responseapissov1SAMLConnection.nullish(),
});
const responseapissov1ssosamlDeleteVerificationCertificateResponse =
	z.looseObject({
		request_id: z.string(),
		certificate_id: z.string(),
		status_code: z.int(),
	});
const responseapissov1ssosamlDeleteEncryptionPrivateKeyResponse = z.looseObject(
	{
		request_id: z.string(),
		private_key_id: z.string(),
		status_code: z.int(),
	},
);
const requestapissov1ssoexternalCreateConnectionRequest = z.strictObject({
	external_organization_id: z.string(),
	external_connection_id: z.string(),
	display_name: z.string().optional(),
	connection_implicit_role_assignments: z
		.array(z.strictObject({ role_id: z.string() }))
		.optional(),
	group_implicit_role_assignments: z
		.array(requestapissov1SAMLGroupImplicitRoleAssignment)
		.optional(),
});
const responseapissov1ssoexternalCreateConnectionResponse = z.looseObject({
	request_id: z.string(),
	status_code: z.int(),
	connection: responseapissov1Connection.nullish(),
});
const requestapissov1GroupImplicitRoleAssignment = z.strictObject({
	role_id: z.string(),
	group: z.string(),
});
const requestapissov1ssoexternalUpdateConnectionRequest = z.strictObject({
	display_name: z.string().optional(),
	external_connection_implicit_role_assignments: z
		.array(z.strictObject({ role_id: z.string() }))
		.optional(),
	external_group_implicit_role_assignments: z
		.array(requestapissov1GroupImplicitRoleAssignment)
		.optional(),
});
const responseapissov1ssoexternalUpdateConnectionResponse = z.looseObject({
	request_id: z.string(),
	status_code: z.int(),
	connection: responseapissov1Connection.nullish(),
});
const operations = {
	'debug.whoami': operation(
		'Whoami debug',
		'read',
		z.strictObject({}),
		responseapidebugv1WhoamiResponse,
		(a) => ({ path: `/v1/debug/whoami` }),
	),
	'connectedapps.get': operation(
		'Get connectedapps',
		'read',
		z.strictObject({ client_id: segment }),
		responseapiconnectedappsv1connectedappsclientsGetResponse,
		(a) => ({
			path: `/v1/connected_apps/clients/${encodeURIComponent(a['client_id'])}`,
		}),
	),
	'connectedapps.search': operation(
		'Search connectedapps',
		'read',
		z.strictObject({
			body: requestapiconnectedappsv1connectedappsclientsSearchRequest,
		}),
		responseapiconnectedappsv1connectedappsclientsSearchResponse,
		(a) => ({
			path: `/v1/connected_apps/clients/search`,
			method: 'POST',
			body: a.body,
		}),
	),
	'b2bScim.getGroups': operation(
		'Get Groups b2b scim',
		'read',
		z.strictObject({
			organization_id: segment,
			connection_id: segment,
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		responseapib2bscimv1b2bscimconnectionGetGroupsResponse,
		(a) => ({
			path: `/v1/b2b/scim/${encodeURIComponent(a['organization_id'])}/connection/${encodeURIComponent(a['connection_id'])}`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'b2bScim.get': operation(
		'Get b2b scim',
		'read',
		z.strictObject({ organization_id: segment }),
		responseapib2bscimv1b2bscimconnectionGetResponse,
		(a) => ({
			path: `/v1/b2b/scim/${encodeURIComponent(a['organization_id'])}/connection`,
		}),
	),
	'organization.get': operation(
		'Get organization',
		'read',
		z.strictObject({ organization_id: segment }),
		responseapiorganizationv1GetResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}`,
		}),
	),
	'organization.search': operation(
		'Search organization',
		'read',
		z.strictObject({ body: requestapiorganizationv1SearchRequest }),
		responseapiorganizationv1SearchResponse,
		(a) => ({
			path: `/v1/b2b/organizations/search`,
			method: 'POST',
			body: a.body,
		}),
	),
	'organization.metrics': operation(
		'Metrics organization',
		'read',
		z.strictObject({ organization_id: segment }),
		responseapiorganizationv1MetricsResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/metrics`,
		}),
	),
	'organization.connectedApps': operation(
		'Connected Apps organization',
		'read',
		z.strictObject({ organization_id: segment }),
		responseapiorganizationv1ConnectedAppsResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/connected_apps`,
		}),
	),
	'organization.getConnectedApp': operation(
		'Get Connected App organization',
		'read',
		z.strictObject({ organization_id: segment, connected_app_id: segment }),
		responseapiorganizationv1GetConnectedAppResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/connected_apps/${encodeURIComponent(a['connected_app_id'])}`,
		}),
	),
	'members.search': operation(
		'Search members',
		'read',
		z.strictObject({
			body: requestapiorganizationv1organizationsmembersSearchRequest,
		}),
		responseapiorganizationv1organizationsmembersSearchResponse,
		(a) => ({
			path: `/v1/b2b/organizations/members/search`,
			method: 'POST',
			body: a.body,
		}),
	),
	'members.getConnectedApps': operation(
		'Get Connected Apps members',
		'read',
		z.strictObject({ organization_id: segment, member_id: segment }),
		responseapiorganizationv1organizationsmembersGetConnectedAppsResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/members/${encodeURIComponent(a['member_id'])}/connected_apps`,
		}),
	),
	'members.get': operation(
		'Get members',
		'read',
		z
			.strictObject({
				organization_id: segment,
				member_id: z.string().trim().min(1).optional(),
				email_address: z.string().trim().min(1).optional(),
			})
			.refine((v) => !!(v.member_id || v.email_address)),
		responseapiorganizationv1organizationsmembersGetResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/member`,
			query: { member_id: a['member_id'], email_address: a['email_address'] },
		}),
	),
	'user.get': operation(
		'Get user',
		'read',
		z.strictObject({ user_id: segment }),
		responseapiuserv1GetResponse,
		(a) => ({ path: `/v1/users/${encodeURIComponent(a['user_id'])}` }),
	),
	'user.search': operation(
		'Search user',
		'read',
		z.strictObject({ body: requestapiuserv1SearchRequest }),
		responseapiuserv1SearchResponse,
		(a) => ({ path: `/v1/users/search`, method: 'POST', body: a.body }),
	),
	'user.connectedApps': operation(
		'Connected Apps user',
		'read',
		z.strictObject({ user_id: segment }),
		responseapiuserv1ConnectedAppsResponse,
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['user_id'])}/connected_apps`,
		}),
	),
	'session.get': operation(
		'Get session',
		'read',
		z.strictObject({ user_id: z.string() }),
		responseapisessionv1GetResponse,
		(a) => ({ path: `/v1/sessions`, query: { user_id: a['user_id'] } }),
	),
	'b2bSession.get': operation(
		'Get b2b session',
		'read',
		z.strictObject({ organization_id: z.string(), member_id: z.string() }),
		responseapib2bsessionv1GetResponse,
		(a) => ({
			path: `/v1/b2b/sessions`,
			query: {
				organization_id: a['organization_id'],
				member_id: a['member_id'],
			},
		}),
	),
	'b2bRbac.policy': operation(
		'Policy b2b rbac',
		'read',
		z.strictObject({}),
		responseapib2brbacv1PolicyResponse,
		(a) => ({ path: `/v1/b2b/rbac/policy` }),
	),
	'b2bRbac.getOrgPolicy': operation(
		'Get Org Policy b2b rbac',
		'read',
		z.strictObject({ organization_id: segment }),
		responseapib2brbacv1b2brbacorganizationsGetOrgPolicyResponse,
		(a) => ({
			path: `/v1/b2b/rbac/organizations/${encodeURIComponent(a['organization_id'])}`,
		}),
	),
	'consumerRbac.policy': operation(
		'Policy consumer rbac',
		'read',
		z.strictObject({}),
		responseapiconsumerrbacv1PolicyResponse,
		(a) => ({ path: `/v1/rbac/policy` }),
	),
	'm2m.get': operation(
		'Get m2m',
		'read',
		z.strictObject({ client_id: segment }),
		responseapim2mv1m2mclientsGetResponse,
		(a) => ({ path: `/v1/m2m/clients/${encodeURIComponent(a['client_id'])}` }),
	),
	'm2m.search': operation(
		'Search m2m',
		'read',
		z.strictObject({ body: requestapim2mv1m2mclientsSearchRequest }),
		responseapim2mv1m2mclientsSearchResponse,
		(a) => ({ path: `/v1/m2m/clients/search`, method: 'POST', body: a.body }),
	),
	'project.metrics': operation(
		'Metrics project',
		'read',
		z.strictObject({}),
		responseapiprojectv1MetricsResponse,
		(a) => ({ path: `/v1/projects/metrics` }),
	),
	'sso.getConnections': operation(
		'Get Connections sso',
		'read',
		z.strictObject({ organization_id: segment }),
		responseapissov1GetConnectionsResponse,
		(a) => ({
			path: `/v1/b2b/sso/${encodeURIComponent(a['organization_id'])}`,
		}),
	),
	'connectedapps.update': operation(
		'Update connectedapps',
		'destructive',
		z.strictObject({
			client_id: segment,
			body: requestapiconnectedappsv1connectedappsclientsUpdateRequest,
		}),
		responseapiconnectedappsv1connectedappsclientsUpdateResponse,
		(a) => ({
			path: `/v1/connected_apps/clients/${encodeURIComponent(a['client_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'connectedapps.delete': operation(
		'Delete connectedapps',
		'destructive',
		z.strictObject({ client_id: segment }),
		responseapiconnectedappsv1connectedappsclientsDeleteResponse,
		(a) => ({
			path: `/v1/connected_apps/clients/${encodeURIComponent(a['client_id'])}`,
			method: 'DELETE',
		}),
	),
	'b2bScim.update': operation(
		'Update b2b scim',
		'destructive',
		z.strictObject({
			organization_id: segment,
			connection_id: segment,
			body: requestapib2bscimv1b2bscimconnectionUpdateRequest,
		}),
		responseapib2bscimv1b2bscimconnectionUpdateResponse,
		(a) => ({
			path: `/v1/b2b/scim/${encodeURIComponent(a['organization_id'])}/connection/${encodeURIComponent(a['connection_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'b2bScim.delete': operation(
		'Delete b2b scim',
		'destructive',
		z.strictObject({ organization_id: segment, connection_id: segment }),
		responseapib2bscimv1b2bscimconnectionDeleteResponse,
		(a) => ({
			path: `/v1/b2b/scim/${encodeURIComponent(a['organization_id'])}/connection/${encodeURIComponent(a['connection_id'])}`,
			method: 'DELETE',
		}),
	),
	'organization.create': operation(
		'Create organization',
		'destructive',
		z.strictObject({ body: requestapiorganizationv1CreateRequest }),
		responseapiorganizationv1CreateResponse,
		(a) => ({ path: `/v1/b2b/organizations`, method: 'POST', body: a.body }),
	),
	'organization.update': operation(
		'Update organization',
		'destructive',
		z.strictObject({
			organization_id: segment,
			body: requestapiorganizationv1UpdateRequest,
		}),
		responseapiorganizationv1UpdateResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'organization.delete': operation(
		'Delete organization',
		'destructive',
		z.strictObject({ organization_id: segment }),
		responseapiorganizationv1DeleteResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}`,
			method: 'DELETE',
		}),
	),
	'organization.deleteExternalId': operation(
		'Delete External Id organization',
		'destructive',
		z.strictObject({ organization_id: segment }),
		responseapiorganizationv1DeleteExternalIdResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/external_id`,
			method: 'DELETE',
		}),
	),
	'members.update': operation(
		'Update members',
		'destructive',
		z.strictObject({
			organization_id: segment,
			member_id: segment,
			body: requestapiorganizationv1organizationsmembersUpdateRequest,
		}),
		responseapiorganizationv1organizationsmembersUpdateResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/members/${encodeURIComponent(a['member_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'members.delete': operation(
		'Delete members',
		'destructive',
		z.strictObject({ organization_id: segment, member_id: segment }),
		responseapiorganizationv1organizationsmembersDeleteResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/members/${encodeURIComponent(a['member_id'])}`,
			method: 'DELETE',
		}),
	),
	'members.reactivate': operation(
		'Reactivate members',
		'destructive',
		z.strictObject({
			organization_id: segment,
			member_id: segment,
			body: z.record(z.string(), z.json()),
		}),
		responseapiorganizationv1organizationsmembersReactivateResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/members/${encodeURIComponent(a['member_id'])}/reactivate`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'members.deleteMFAPhoneNumber': operation(
		'Delete MFAPhone Number members',
		'destructive',
		z.strictObject({ organization_id: segment, member_id: segment }),
		responseapiorganizationv1organizationsmembersDeleteMFAPhoneNumberResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/members/mfa_phone_numbers/${encodeURIComponent(a['member_id'])}`,
			method: 'DELETE',
		}),
	),
	'members.deleteTOTP': operation(
		'Delete TOTP members',
		'destructive',
		z.strictObject({ organization_id: segment, member_id: segment }),
		responseapiorganizationv1organizationsmembersDeleteTOTPResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/members/${encodeURIComponent(a['member_id'])}/totp`,
			method: 'DELETE',
		}),
	),
	'members.deletePassword': operation(
		'Delete Password members',
		'destructive',
		z.strictObject({ organization_id: segment, member_password_id: segment }),
		responseapiorganizationv1organizationsmembersDeletePasswordResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/members/passwords/${encodeURIComponent(a['member_password_id'])}`,
			method: 'DELETE',
		}),
	),
	'members.unlinkRetiredEmail': operation(
		'Unlink Retired Email members',
		'destructive',
		z.strictObject({
			organization_id: segment,
			member_id: segment,
			body: requestapiorganizationv1organizationsmembersUnlinkRetiredEmailRequest,
		}),
		responseapiorganizationv1organizationsmembersUnlinkRetiredEmailResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/members/${encodeURIComponent(a['member_id'])}/unlink_retired_email`,
			method: 'POST',
			body: a.body,
		}),
	),
	'members.startEmailUpdate': operation(
		'Start Email Update members',
		'destructive',
		z.strictObject({
			organization_id: segment,
			member_id: segment,
			body: requestapiorganizationv1organizationsmembersStartEmailUpdateRequest,
		}),
		responseapiorganizationv1organizationsmembersStartEmailUpdateResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/members/${encodeURIComponent(a['member_id'])}/start_email_update`,
			method: 'POST',
			body: a.body,
		}),
	),
	'members.deleteExternalId': operation(
		'Delete External Id members',
		'destructive',
		z.strictObject({ organization_id: segment, member_id: segment }),
		responseapiorganizationv1organizationsmembersDeleteExternalIdResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/members/${encodeURIComponent(a['member_id'])}/external_id`,
			method: 'DELETE',
		}),
	),
	'members.create': operation(
		'Create members',
		'destructive',
		z.strictObject({
			organization_id: segment,
			body: requestapiorganizationv1organizationsmembersCreateRequest,
		}),
		responseapiorganizationv1organizationsmembersCreateResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/members`,
			method: 'POST',
			body: a.body,
		}),
	),
	'members.revoke': operation(
		'Revoke members',
		'destructive',
		z.strictObject({
			organization_id: segment,
			member_id: segment,
			connected_app_id: segment,
			body: z.record(z.string(), z.json()),
		}),
		responseapiorganizationv1organizationsmembersconnectedappsRevokeResponse,
		(a) => ({
			path: `/v1/b2b/organizations/${encodeURIComponent(a['organization_id'])}/members/${encodeURIComponent(a['member_id'])}/connected_apps/${encodeURIComponent(a['connected_app_id'])}/revoke`,
			method: 'POST',
			body: a.body,
		}),
	),
	'user.update': operation(
		'Update user',
		'destructive',
		z.strictObject({ user_id: segment, body: requestapiuserv1UpdateRequest }),
		responseapiuserv1UpdateResponse,
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['user_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'user.delete': operation(
		'Delete user',
		'destructive',
		z.strictObject({ user_id: segment }),
		responseapiuserv1DeleteResponse,
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['user_id'])}`,
			method: 'DELETE',
		}),
	),
	'user.deleteEmail': operation(
		'Delete Email user',
		'destructive',
		z.strictObject({ email_id: segment }),
		responseapiuserv1DeleteEmailResponse,
		(a) => ({
			path: `/v1/users/emails/${encodeURIComponent(a['email_id'])}`,
			method: 'DELETE',
		}),
	),
	'user.deletePhoneNumber': operation(
		'Delete Phone Number user',
		'destructive',
		z.strictObject({ phone_id: segment }),
		responseapiuserv1DeletePhoneNumberResponse,
		(a) => ({
			path: `/v1/users/phone_numbers/${encodeURIComponent(a['phone_id'])}`,
			method: 'DELETE',
		}),
	),
	'user.deleteWebAuthnRegistration': operation(
		'Delete Web Authn Registration user',
		'destructive',
		z.strictObject({ webauthn_registration_id: segment }),
		responseapiuserv1DeleteWebAuthnRegistrationResponse,
		(a) => ({
			path: `/v1/users/webauthn_registrations/${encodeURIComponent(a['webauthn_registration_id'])}`,
			method: 'DELETE',
		}),
	),
	'user.deleteBiometricRegistration': operation(
		'Delete Biometric Registration user',
		'destructive',
		z.strictObject({ biometric_registration_id: segment }),
		responseapiuserv1DeleteBiometricRegistrationResponse,
		(a) => ({
			path: `/v1/users/biometric_registrations/${encodeURIComponent(a['biometric_registration_id'])}`,
			method: 'DELETE',
		}),
	),
	'user.deleteTOTP': operation(
		'Delete TOTP user',
		'destructive',
		z.strictObject({ totp_id: segment }),
		responseapiuserv1DeleteTOTPResponse,
		(a) => ({
			path: `/v1/users/totps/${encodeURIComponent(a['totp_id'])}`,
			method: 'DELETE',
		}),
	),
	'user.deleteCryptoWallet': operation(
		'Delete Crypto Wallet user',
		'destructive',
		z.strictObject({ crypto_wallet_id: segment }),
		responseapiuserv1DeleteCryptoWalletResponse,
		(a) => ({
			path: `/v1/users/crypto_wallets/${encodeURIComponent(a['crypto_wallet_id'])}`,
			method: 'DELETE',
		}),
	),
	'user.deletePassword': operation(
		'Delete Password user',
		'destructive',
		z.strictObject({ password_id: segment }),
		responseapiuserv1DeletePasswordResponse,
		(a) => ({
			path: `/v1/users/passwords/${encodeURIComponent(a['password_id'])}`,
			method: 'DELETE',
		}),
	),
	'user.deleteOAuthRegistration': operation(
		'Delete OAuth Registration user',
		'destructive',
		z.strictObject({ oauth_user_registration_id: segment }),
		responseapiuserv1DeleteOAuthRegistrationResponse,
		(a) => ({
			path: `/v1/users/oauth/${encodeURIComponent(a['oauth_user_registration_id'])}`,
			method: 'DELETE',
		}),
	),
	'user.deleteExternalId': operation(
		'Delete External Id user',
		'destructive',
		z.strictObject({ user_id: segment }),
		responseapiuserv1DeleteExternalIdResponse,
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['user_id'])}/external_id`,
			method: 'DELETE',
		}),
	),
	'user.revoke': operation(
		'Revoke user',
		'destructive',
		z.strictObject({
			user_id: segment,
			connected_app_id: segment,
			body: z.record(z.string(), z.json()),
		}),
		responseapiuserv1RevokeResponse,
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['user_id'])}/connected_apps/${encodeURIComponent(a['connected_app_id'])}/revoke`,
			method: 'POST',
			body: a.body,
		}),
	),
	'session.revoke': operation(
		'Revoke session',
		'destructive',
		z.strictObject({ body: z.strictObject({ session_id: z.string() }) }),
		responseapisessionv1RevokeResponse,
		(a) => ({ path: `/v1/sessions/revoke`, method: 'POST', body: a.body }),
	),
	'b2bSession.revoke': operation(
		'Revoke b2b session',
		'destructive',
		z.strictObject({ body: z.strictObject({ member_session_id: z.string() }) }),
		responseapib2bsessionv1RevokeResponse,
		(a) => ({ path: `/v1/b2b/sessions/revoke`, method: 'POST', body: a.body }),
	),
	'b2bRbac.setOrgPolicy': operation(
		'Set Org Policy b2b rbac',
		'destructive',
		z.strictObject({
			organization_id: segment,
			body: requestapib2brbacv1b2brbacorganizationsSetOrgPolicyRequest,
		}),
		responseapib2brbacv1b2brbacorganizationsSetOrgPolicyResponse,
		(a) => ({
			path: `/v1/b2b/rbac/organizations/${encodeURIComponent(a['organization_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'm2m.update': operation(
		'Update m2m',
		'destructive',
		z.strictObject({
			client_id: segment,
			body: requestapim2mv1m2mclientsUpdateRequest,
		}),
		responseapim2mv1m2mclientsUpdateResponse,
		(a) => ({
			path: `/v1/m2m/clients/${encodeURIComponent(a['client_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'm2m.delete': operation(
		'Delete m2m',
		'destructive',
		z.strictObject({ client_id: segment }),
		responseapim2mv1m2mclientsDeleteResponse,
		(a) => ({
			path: `/v1/m2m/clients/${encodeURIComponent(a['client_id'])}`,
			method: 'DELETE',
		}),
	),
	'magic.invite': operation(
		'Invite magic',
		'destructive',
		z.strictObject({ body: requestapimagicv1magiclinksemailInviteRequest }),
		responseapimagicv1magiclinksemailInviteResponse,
		(a) => ({
			path: `/v1/magic_links/email/invite`,
			method: 'POST',
			body: a.body,
		}),
	),
	'magic.revokeInvite': operation(
		'Revoke Invite magic',
		'destructive',
		z.strictObject({ body: z.strictObject({ email: z.string() }) }),
		responseapimagicv1magiclinksemailRevokeInviteResponse,
		(a) => ({
			path: `/v1/magic_links/email/revoke_invite`,
			method: 'POST',
			body: a.body,
		}),
	),
	'b2bMagic.invite': operation(
		'Invite b2b magic',
		'destructive',
		z.strictObject({
			body: requestapib2bmagicv1b2bmagiclinksemailInviteRequest,
		}),
		responseapib2bmagicv1b2bmagiclinksemailInviteResponse,
		(a) => ({
			path: `/v1/b2b/magic_links/email/invite`,
			method: 'POST',
			body: a.body,
		}),
	),
	'b2bPassword.requireReset': operation(
		'Require Reset b2b password',
		'destructive',
		z.strictObject({
			body: requestapib2bpasswordv1b2bpasswordsemailRequireResetRequest,
		}),
		responseapib2bpasswordv1b2bpasswordsemailRequireResetResponse,
		(a) => ({
			path: `/v1/b2b/passwords/email/require_reset`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sso.deleteConnection': operation(
		'Delete Connection sso',
		'destructive',
		z.strictObject({ organization_id: segment, connection_id: segment }),
		responseapissov1DeleteConnectionResponse,
		(a) => ({
			path: `/v1/b2b/sso/${encodeURIComponent(a['organization_id'])}/connections/${encodeURIComponent(a['connection_id'])}`,
			method: 'DELETE',
		}),
	),
	'ssoOidc.createConnection': operation(
		'Create Connection sso oidc',
		'destructive',
		z.strictObject({
			organization_id: segment,
			body: requestapissov1ssooidcCreateConnectionRequest,
		}),
		responseapissov1ssooidcCreateConnectionResponse,
		(a) => ({
			path: `/v1/b2b/sso/oidc/${encodeURIComponent(a['organization_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'ssoOidc.updateConnection': operation(
		'Update Connection sso oidc',
		'destructive',
		z.strictObject({
			organization_id: segment,
			connection_id: segment,
			body: requestapissov1ssooidcUpdateConnectionRequest,
		}),
		responseapissov1ssooidcUpdateConnectionResponse,
		(a) => ({
			path: `/v1/b2b/sso/oidc/${encodeURIComponent(a['organization_id'])}/connections/${encodeURIComponent(a['connection_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'ssoSaml.createConnection': operation(
		'Create Connection sso saml',
		'destructive',
		z.strictObject({
			organization_id: segment,
			body: requestapissov1ssosamlCreateConnectionRequest,
		}),
		responseapissov1ssosamlCreateConnectionResponse,
		(a) => ({
			path: `/v1/b2b/sso/saml/${encodeURIComponent(a['organization_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'ssoSaml.updateConnection': operation(
		'Update Connection sso saml',
		'destructive',
		z.strictObject({
			organization_id: segment,
			connection_id: segment,
			body: requestapissov1ssosamlUpdateConnectionRequest,
		}),
		responseapissov1ssosamlUpdateConnectionResponse,
		(a) => ({
			path: `/v1/b2b/sso/saml/${encodeURIComponent(a['organization_id'])}/connections/${encodeURIComponent(a['connection_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'ssoSaml.updateByURL': operation(
		'Update By URL sso saml',
		'destructive',
		z.strictObject({
			organization_id: segment,
			connection_id: segment,
			body: z.strictObject({ metadata_url: z.string() }),
		}),
		responseapissov1ssosamlUpdateByURLResponse,
		(a) => ({
			path: `/v1/b2b/sso/saml/${encodeURIComponent(a['organization_id'])}/connections/${encodeURIComponent(a['connection_id'])}/url`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'ssoSaml.deleteVerificationCertificate': operation(
		'Delete Verification Certificate sso saml',
		'destructive',
		z.strictObject({
			organization_id: segment,
			connection_id: segment,
			certificate_id: segment,
		}),
		responseapissov1ssosamlDeleteVerificationCertificateResponse,
		(a) => ({
			path: `/v1/b2b/sso/saml/${encodeURIComponent(a['organization_id'])}/connections/${encodeURIComponent(a['connection_id'])}/verification_certificates/${encodeURIComponent(a['certificate_id'])}`,
			method: 'DELETE',
		}),
	),
	'ssoSaml.deleteEncryptionPrivateKey': operation(
		'Delete Encryption Private Key sso saml',
		'destructive',
		z.strictObject({
			organization_id: segment,
			connection_id: segment,
			private_key_id: segment,
		}),
		responseapissov1ssosamlDeleteEncryptionPrivateKeyResponse,
		(a) => ({
			path: `/v1/b2b/sso/saml/${encodeURIComponent(a['organization_id'])}/connections/${encodeURIComponent(a['connection_id'])}/encryption_private_keys/${encodeURIComponent(a['private_key_id'])}`,
			method: 'DELETE',
		}),
	),
	'ssoExternal.createConnection': operation(
		'Create Connection sso external',
		'destructive',
		z.strictObject({
			organization_id: segment,
			body: requestapissov1ssoexternalCreateConnectionRequest,
		}),
		responseapissov1ssoexternalCreateConnectionResponse,
		(a) => ({
			path: `/v1/b2b/sso/external/${encodeURIComponent(a['organization_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'ssoExternal.updateConnection': operation(
		'Update Connection sso external',
		'destructive',
		z.strictObject({
			organization_id: segment,
			connection_id: segment,
			body: requestapissov1ssoexternalUpdateConnectionRequest,
		}),
		responseapissov1ssoexternalUpdateConnectionResponse,
		(a) => ({
			path: `/v1/b2b/sso/external/${encodeURIComponent(a['organization_id'])}/connections/${encodeURIComponent(a['connection_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'user.create': operation(
		'Create user',
		'destructive',
		z.strictObject({ body: requestapiuserv1CreateRequest }),
		responseapiuserv1CreateResponse,
		(a) => ({ path: `/v1/users`, method: 'POST', body: a.body }),
	),
};
export const stytchEndpoints = {
	debug: { whoami: operations['debug.whoami'].endpoint },
	connectedapps: {
		get: operations['connectedapps.get'].endpoint,
		search: operations['connectedapps.search'].endpoint,
		update: operations['connectedapps.update'].endpoint,
		delete: operations['connectedapps.delete'].endpoint,
	},
	b2bScim: {
		getGroups: operations['b2bScim.getGroups'].endpoint,
		get: operations['b2bScim.get'].endpoint,
		update: operations['b2bScim.update'].endpoint,
		delete: operations['b2bScim.delete'].endpoint,
	},
	organization: {
		get: operations['organization.get'].endpoint,
		search: operations['organization.search'].endpoint,
		metrics: operations['organization.metrics'].endpoint,
		connectedApps: operations['organization.connectedApps'].endpoint,
		getConnectedApp: operations['organization.getConnectedApp'].endpoint,
		create: operations['organization.create'].endpoint,
		update: operations['organization.update'].endpoint,
		delete: operations['organization.delete'].endpoint,
		deleteExternalId: operations['organization.deleteExternalId'].endpoint,
	},
	members: {
		search: operations['members.search'].endpoint,
		getConnectedApps: operations['members.getConnectedApps'].endpoint,
		get: operations['members.get'].endpoint,
		update: operations['members.update'].endpoint,
		delete: operations['members.delete'].endpoint,
		reactivate: operations['members.reactivate'].endpoint,
		deleteMFAPhoneNumber: operations['members.deleteMFAPhoneNumber'].endpoint,
		deleteTOTP: operations['members.deleteTOTP'].endpoint,
		deletePassword: operations['members.deletePassword'].endpoint,
		unlinkRetiredEmail: operations['members.unlinkRetiredEmail'].endpoint,
		startEmailUpdate: operations['members.startEmailUpdate'].endpoint,
		deleteExternalId: operations['members.deleteExternalId'].endpoint,
		create: operations['members.create'].endpoint,
		revoke: operations['members.revoke'].endpoint,
	},
	user: {
		get: operations['user.get'].endpoint,
		search: operations['user.search'].endpoint,
		connectedApps: operations['user.connectedApps'].endpoint,
		update: operations['user.update'].endpoint,
		delete: operations['user.delete'].endpoint,
		deleteEmail: operations['user.deleteEmail'].endpoint,
		deletePhoneNumber: operations['user.deletePhoneNumber'].endpoint,
		deleteWebAuthnRegistration:
			operations['user.deleteWebAuthnRegistration'].endpoint,
		deleteBiometricRegistration:
			operations['user.deleteBiometricRegistration'].endpoint,
		deleteTOTP: operations['user.deleteTOTP'].endpoint,
		deleteCryptoWallet: operations['user.deleteCryptoWallet'].endpoint,
		deletePassword: operations['user.deletePassword'].endpoint,
		deleteOAuthRegistration:
			operations['user.deleteOAuthRegistration'].endpoint,
		deleteExternalId: operations['user.deleteExternalId'].endpoint,
		revoke: operations['user.revoke'].endpoint,
		create: operations['user.create'].endpoint,
	},
	session: {
		get: operations['session.get'].endpoint,
		revoke: operations['session.revoke'].endpoint,
	},
	b2bSession: {
		get: operations['b2bSession.get'].endpoint,
		revoke: operations['b2bSession.revoke'].endpoint,
	},
	b2bRbac: {
		policy: operations['b2bRbac.policy'].endpoint,
		getOrgPolicy: operations['b2bRbac.getOrgPolicy'].endpoint,
		setOrgPolicy: operations['b2bRbac.setOrgPolicy'].endpoint,
	},
	consumerRbac: { policy: operations['consumerRbac.policy'].endpoint },
	m2m: {
		get: operations['m2m.get'].endpoint,
		search: operations['m2m.search'].endpoint,
		update: operations['m2m.update'].endpoint,
		delete: operations['m2m.delete'].endpoint,
	},
	project: { metrics: operations['project.metrics'].endpoint },
	sso: {
		getConnections: operations['sso.getConnections'].endpoint,
		deleteConnection: operations['sso.deleteConnection'].endpoint,
	},
	magic: {
		invite: operations['magic.invite'].endpoint,
		revokeInvite: operations['magic.revokeInvite'].endpoint,
	},
	b2bMagic: { invite: operations['b2bMagic.invite'].endpoint },
	b2bPassword: {
		requireReset: operations['b2bPassword.requireReset'].endpoint,
	},
	ssoOidc: {
		createConnection: operations['ssoOidc.createConnection'].endpoint,
		updateConnection: operations['ssoOidc.updateConnection'].endpoint,
	},
	ssoSaml: {
		createConnection: operations['ssoSaml.createConnection'].endpoint,
		updateConnection: operations['ssoSaml.updateConnection'].endpoint,
		updateByURL: operations['ssoSaml.updateByURL'].endpoint,
		deleteVerificationCertificate:
			operations['ssoSaml.deleteVerificationCertificate'].endpoint,
		deleteEncryptionPrivateKey:
			operations['ssoSaml.deleteEncryptionPrivateKey'].endpoint,
	},
	ssoExternal: {
		createConnection: operations['ssoExternal.createConnection'].endpoint,
		updateConnection: operations['ssoExternal.updateConnection'].endpoint,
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
export const stytchEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const stytchEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const stytchEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const stytchEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
