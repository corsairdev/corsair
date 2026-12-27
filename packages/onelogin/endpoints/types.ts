import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const moment = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	)
	.describe('A time with its offset, such as 2027-01-04T12:00:00Z.');
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const some = <T extends z.ZodType>(schema: T) =>
	schema.refine(
		// An update without a single field would change nothing and still look done.
		(v) => Object.values(v as object).some((x) => x !== undefined),
		'Send at least one field',
	);
const ids = z.array(z.number().int().positive()).min(1);
// A list that a call replaces as a whole can be empty on purpose.
const allIds = z.array(z.number().int().positive());
const rule = {
	name: z.string().min(1),
	match: z
		.enum(['all', 'any'])
		.describe('all: every condition has to be met. any: one is enough.'),
	enabled: z.boolean().describe('Whether it works from now on.'),
	position: z
		.number()
		.int()
		.min(1)
		.nullable()
		.describe('Its place in the order. null puts it last.'),
	conditions: z
		.array(
			z.strictObject({
				source: z.string().min(1),
				operator: z.string().min(1),
				value: z.union([z.string(), z.number()]),
			}),
		)
		.min(1, 'Without a condition it fits everybody. Name at least one')
		.describe(
			'Who it is for. At least one, because without a condition it fits everybody.',
		),
};
const mappingActions = z
	.array(
		z.strictObject({ action: z.string().min(1), value: z.array(z.string()) }),
	)
	.min(1);
const appActions = z
	.array(
		z.strictObject({
			action: z.string().min(1),
			value: z.union([z.string(), z.array(z.string())]).optional(),
			expression: z.string().optional(),
			scriptlet: z.string().optional(),
			macro: z.string().optional(),
		}),
	)
	.min(1);
const statement = z.strictObject({
	Effect: z.literal('Allow'),
	Action: z
		.array(z.string().min(1))
		.min(1)
		.describe(
			'Such as users:Get and users:Unlock. All of one statement have to be of the same kind. * allows everything.',
		),
	Scope: z
		.array(z.string().min(1))
		.min(1)
		.describe('Such as * for everything or roles/123.'),
});
const privilege = z.strictObject({
	Version: z.literal('2018-05-18'),
	Statement: z.array(statement).min(1),
});
const customAttributes = z
	.record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.null()]))
	.describe(
		'Values by the shortname of each attribute, from users.listCustomAttributes.',
	);
const person = {
	firstname: z.string().optional(),
	lastname: z.string().optional(),
	title: z.string().optional(),
	department: z.string().optional(),
	company: z.string().optional(),
	comment: z.string().optional(),
	phone: z
		.string()
		.optional()
		.describe('With the country code, such as +15125550100.'),
	group_id: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Decides which security policy applies.'),
	directory_id: z.number().int().nullable().optional(),
	trusted_idp_id: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Another service that signs this person in.'),
	manager_user_id: z.number().int().nullable().optional(),
	manager_ad_id: z.union([z.string(), z.number().int()]).nullable().optional(),
	samaccountname: z.string().optional(),
	member_of: z.string().optional(),
	userprincipalname: z.string().optional(),
	distinguished_name: z.string().optional(),
	external_id: z.string().optional(),
	preferred_locale_code: z.string().optional(),
	custom_attributes: customAttributes.optional(),
};
// Everybody who signs in from these addresses skips the second factor.
const number4 = (address: string) =>
	/^\d{1,3}(\.\d{1,3}){3}$/.test(address)
		? address.split('.').reduce((sum, part) => sum * 256 + Number(part), 0)
		: Number.NaN;
const bypass = z
	.array(
		z
			.string()
			.regex(
				/^\d{1,3}(\.\d{1,3}){3}(-\d{1,3}(\.\d{1,3}){3})?$/,
				'Use an address such as 192.0.2.1 or a range such as 192.0.2.1-192.0.2.9',
			)
			.refine((v) => {
				const [from, to = from] = v.split('-').map(number4) as [
					number,
					number?,
				];
				return (
					to! >= from &&
					to! - from < 65_536 &&
					v.split(/[.-]/).every((part) => Number(part) < 256)
				);
			}, 'A range goes up and holds 65,536 addresses at most, because everybody in it skips the second factor'),
	)
	.max(200);
const runtime = z
	.string()
	.regex(
		/^nodejs(2[2-9]|[3-9]\d)\.x$/,
		'OneLogin takes nodejs22.x or nodejs24.x. Older ones are refused',
	);
const mappingRuns = z
	.enum(['async', 'sync', 'disabled'])
	.optional()
	.describe(
		'When the user mappings run: async after the answer (the default), sync before it, disabled not at all.',
	);
const statusIn = z.union([
	z.literal(0),
	z.literal(1),
	z.literal(2),
	z.literal(3),
	z.literal(4),
	z.literal(5),
	z.literal(7),
]);
const policySettings = {
	minimum_password_length: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Minimum password length. Allowed values: 5, 6, 8, 10, 12, 16.'),
	password_complexity_requirements: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Complexity requirement level: 0 = none, 1 = letters+digits, 2 = mixed-case+digits, 3 = +special character, 4 = three-of-four character classes.',
		),
	passwords_remembered: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Number of prior passwords disallowed for reuse. Allowed values: 0, 3, 5.',
		),
	password_expiration_days: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Days until password expires (0 = never).'),
	invite_expiration_time_value: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Length of the invite expiration window. Default: 24.'),
	invite_expiration_time_unit: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Unit for the invite expiration window: 0 = Minutes, 1 = Hours. Default: 1.',
		),
	maximum_invalid_login_attempts: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Number of failed logins before lockout. Range 3–10, or 0 = no limit.',
		),
	lock_effective_minutes: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Lockout duration in minutes: 15, 30, 60, or 0.'),
	session_timeout_minutes: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Idle session timeout in minutes.'),
	session_timeout_by_fixed_time_value: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Fixed maximum session duration value, paired with session_timeout_by_fixed_time_unit.',
		),
	session_timeout_by_fixed_time_unit: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Unit for session_timeout_by_fixed_time_value: 0 = Minutes, 1 = Hours.',
		),
	authentication_factor_ids: allIds
		.optional()
		.describe(
			'Enabled MFA factor IDs. Full-replace on update; send [] to clear.',
		),
	reset_password_authentication_factor_ids: allIds
		.optional()
		.describe(
			'MFA factor IDs allowed for password reset. Full-replace on update.',
		),
	ip_addresses: bypass
		.optional()
		.describe(
			'Addresses where nobody is asked for a second factor. The list replaces the saved one, and an empty one clears it.',
		),
	mfa_registration_enabled: z
		.boolean()
		.optional()
		.describe('Whether MFA registration is enabled.'),
	voluntary_mfa_registration_enabled: z
		.boolean()
		.optional()
		.describe('Whether users may voluntarily register MFA factors.'),
	ip_addr_restriction: z
		.string()
		.optional()
		.describe('Allowed IP ranges. This is free-form text, not a JSON array.'),
	ignore_xff: z
		.boolean()
		.optional()
		.describe(
			'Whether to ignore the X-Forwarded-For header when evaluating IP restriction.',
		),
	browser_cert_required: z
		.boolean()
		.optional()
		.describe('Require a browser certificate for device trust.'),
	self_install_cert: z
		.boolean()
		.optional()
		.describe('Allow self-installed certificates.'),
	third_party_device_trust: z
		.boolean()
		.optional()
		.describe('Allow third-party device trust providers.'),
	gdt_required: z.boolean().optional().describe('Require Global Device Trust.'),
	trusted_device_login_enabled: z
		.boolean()
		.optional()
		.describe('Enable trusted-device login.'),
	trusted_device_login_mfa_allowed: z
		.boolean()
		.optional()
		.describe('Allow MFA bypass on trusted-device login.'),
	browser_pki_expiration: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Days until the browser PKI/device certificate expires (also governs "remember device" duration).',
		),
	new_portal_setting: z.enum(['required', 'allowed', 'forbidden']).optional(),
	allow_add_company_app: z
		.boolean()
		.optional()
		.describe('Allow users to add company apps from the portal.'),
	allow_add_personal_app: z
		.boolean()
		.optional()
		.describe('Allow users to add personal apps from the portal.'),
	enable_browser_extensions: z
		.boolean()
		.optional()
		.describe('Enable browser extension support.'),
	disable_browser_password_manager: z
		.boolean()
		.optional()
		.describe("Disable the browser's native password manager."),
	enable_email_hint: z
		.boolean()
		.optional()
		.describe('Show an email hint on the login page.'),
	social_sign_in: z
		.boolean()
		.optional()
		.describe('Master switch for social identity provider sign-in.'),
	google: z.boolean().optional().describe('Enable Google sign-in.'),
	facebook: z.boolean().optional().describe('Enable Facebook sign-in.'),
	linkedin: z.boolean().optional().describe('Enable LinkedIn sign-in.'),
	twitter: z
		.boolean()
		.optional()
		.describe('Enable Twitter sign-in.Advanced / Risk Attributes'),
	euba_enabled: z
		.boolean()
		.optional()
		.describe('Enable entity/user behavior analytics-based risk checks.'),
	euba_risk_threshold: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Risk threshold for EUBA-based challenges.'),
	enable_smart_access: z
		.boolean()
		.optional()
		.describe('Enable Smart Access risk-based authentication.'),
	smart_access_risk_threshold: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Risk threshold for Smart Access challenges.'),
	force_authn: z
		.boolean()
		.optional()
		.describe('Force re-authentication for this app.'),
	app_otp_offset_enabled: z
		.boolean()
		.optional()
		.describe('Enable an OTP offset window for this app.'),
	app_otp_offset: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('OTP offset value, when enabled.'),
	app_force_authn_offset: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Force-authentication offset for this app.'),
	admin_policy_id: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'ID of an app-kind policy on the same account, applied as a step-up policy for admin/secure areas. 422 if it references a policy of a different kind or a different account.',
		),
	profile_policy_id: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'ID of an app-kind policy on the same account, applied as a step-up policy for profile/secure areas. Same validation as admin_policy_id.',
		),
	secure_area_otp_timeout_minutes: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('OTP timeout, in minutes, for secure area step-up challenges.'),
	terms_and_conditions: z
		.strictObject({ enabled: z.boolean(), content: z.string() })
		.optional()
		.describe(
			'An object of shape { "enabled": Boolean, "content": String }, not a single boolean.',
		),
	otp_auth_enabled: z
		.boolean()
		.optional()
		.describe('Require MFA. For both kinds.'),
	preferred_auth_state_machine: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Login flow: 1=password then MFA (standard), 2=MFA then password, 3=MFA only (passwordless), 4=password then MFA then PKI. Only for a user policy.',
		),
	dynamic_blacklist_attributes: z
		.array(z.string())
		.optional()
		.describe(
			'User attribute names whose values may not appear in a password (e.g. ["firstname","lastname"]). Only for a user policy.',
		),
	enforce_account_password_blacklist: z
		.boolean()
		.optional()
		.describe(
			'Reject passwords on the account blacklist. Only for a user policy.',
		),
	enforce_compromised_credentials_check: z
		.boolean()
		.optional()
		.describe(
			'Check passwords against known-breached credentials. Only for a user policy.',
		),
	password_redirect_enabled: z
		.boolean()
		.optional()
		.describe(
			'Send password changes to an external URL instead of OneLogin. Only for a user policy.',
		),
	password_redirect_url: z
		.string()
		.optional()
		.describe(
			'Where to send users to change their password. Only for a user policy.',
		),
	password_redirect_message: z
		.string()
		.optional()
		.describe(
			'Message shown alongside the password redirect link. Only for a user policy.',
		),
	enable_password_change: z
		.boolean()
		.optional()
		.describe('Let users change their own password. Only for a user policy.'),
	enable_unlock_via_password_reset: z
		.boolean()
		.optional()
		.describe(
			'A successful password reset also unlocks a locked account. Only for a user policy.',
		),
	enable_email_password_reset: z
		.boolean()
		.optional()
		.describe('Allow self-service reset by email. Only for a user policy.'),
	enable_sms_password_reset: z
		.boolean()
		.optional()
		.describe(
			'Allow self-service reset by SMS. Requires the Password Reset - SMS feature. Only for a user policy.',
		),
	enable_question_password_reset: z
		.boolean()
		.optional()
		.describe(
			'Allow self-service reset via security questions. Requires the Password Reset - Questions feature. Only for a user policy.',
		),
	require_security_questions: z
		.boolean()
		.optional()
		.describe('Make users set security questions. Only for a user policy.'),
	session_timeout_by_inactivity_value: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Idle timeout. 0 means never. Pair with session_timeout_by_inactivity_unit. Only for a user policy.',
		),
	session_timeout_by_inactivity_unit: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Unit for the idle timeout: 0=minutes, 1=hours. Only for a user policy.',
		),
	session_timeout_type: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Legacy companion to session_timeout_minutes: 0=by inactivity, 1=by fixed time. Server-derived when the session_timeout_by_* fields are set. Only for a user policy.',
		),
	persistent_session_enabled: z
		.boolean()
		.optional()
		.describe(
			'Allow "keep me signed in" across browser restarts. Only for a user policy.',
		),
	otp_config: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Who MFA applies to: 0=administrators only, 1=configured users only, 2=all users. Only for a user policy.',
		),
	otp_trigger_condition: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'When to prompt for MFA: 0=every login, 1=unknown browser only. Only for a user policy.',
		),
	otp_security_token_expiration_days: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Days a remembered-device MFA token stays valid (1-99999). Only for a user policy.',
		),
	user_phone_update_allowed: z
		.boolean()
		.optional()
		.describe(
			'Let users change the phone number on an MFA factor. Only for a user policy.',
		),
	disable_protect_push_notifications: z
		.boolean()
		.optional()
		.describe(
			'Turn off OneLogin Protect push, forcing manual OTP entry. Only for a user policy.',
		),
	disable_protect_push_recovery: z
		.boolean()
		.optional()
		.describe(
			'Turn off OneLogin Protect push for account recovery. Only for a user policy.',
		),
	enable_number_match: z
		.boolean()
		.optional()
		.describe(
			'Require number matching on OneLogin Protect push (anti push-fatigue). Only for a user policy.',
		),
	secure_admin: z
		.boolean()
		.optional()
		.describe(
			'Require step-up authentication to reach the admin console. Only for a user policy.',
		),
	secure_profile: z
		.boolean()
		.optional()
		.describe(
			'Require step-up authentication to reach the user profile page. Only for a user policy.',
		),
	track_inactive_users: z
		.boolean()
		.optional()
		.describe('Track and report inactive users. Only for a user policy.'),
	enable_system_use_notification: z
		.boolean()
		.optional()
		.describe(
			'Show a system use notification before login. Only for a user policy.',
		),
	system_use_notification: z
		.string()
		.optional()
		.describe('Text of the system use notification. Only for a user policy.'),
};
const enrolment = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
	device_id: reference.nullish(),
	auth_factor_name: z.string().nullish(),
	type_display_name: z.string().nullish(),
	user_display_name: z.string().nullish(),
	expires_at: z.string().nullish(),
});
const shownEnrolment = enrolment.extend({
	factor_data: z
		.looseObject({
			verification_token: z.string().nullish(),
			totp_url: z.string().nullish(),
		})
		.nullish(),
});
const challenge = z.looseObject({
	id: reference,
	device_id: reference.nullish(),
	user_id: reference.nullish(),
	auth_factor_name: z.string().nullish(),
	type_display_name: z.string().nullish(),
	user_display_name: z.string().nullish(),
	expires_at: z.string().nullish(),
});

const usersListInput = z
	.strictObject({
		email: z.string().min(1).optional(),
		firstname: z.string().min(1).optional(),
		lastname: z.string().min(1).optional(),
		username: z.string().min(1).optional(),
		samaccountname: z.string().min(1).optional(),
		external_id: z.string().min(1).optional(),
		directory_id: z.string().min(1).optional(),
		app_id: z.string().min(1).optional(),
		user_ids: z.array(identifier).min(1).optional(),
		created_since: moment.optional(),
		created_until: moment.optional(),
		updated_since: moment.optional(),
		updated_until: moment.optional(),
		last_login_since: moment.optional(),
		last_login_until: moment.optional(),
		custom_attribute: z
			.record(z.string().regex(/^\w+$/), z.string())
			.optional()
			.describe('Filter by your own attributes, such as {"employee_id":"42"}.'),
		fields: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only these fields, such as id, email and last_login.'),
		limit: z.number().int().min(1).max(50).optional(),
		page: z.number().int().min(1).optional(),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'next_cursor or previous_cursor of the reply before. Give the same filters again, but no limit and no page.',
			),
	})
	.refine(
		(v) =>
			v.cursor === undefined || (v.limit === undefined && v.page === undefined),
		{ path: ['cursor'], message: 'A cursor goes without limit and page' },
	);
const usersGetInput = z.strictObject({ user_id: segment });
const usersCreateInput = z.strictObject({
	mappings: mappingRuns,
	body: z.strictObject({
		username: z.string().min(1),
		email: email,
		...person,
		role_ids: allIds.optional().describe('Each role gives access to its apps.'),
	}),
});
const usersUpdateInput = z.strictObject({
	user_id: segment,
	mappings: mappingRuns,
	body: some(
		z.strictObject({
			username: z.string().min(1).optional(),
			email: email.optional(),
			...person,
			state: z
				.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
				.optional()
				.describe('0 unapproved, 1 approved, 2 rejected, 3 unlicensed.'),
			status: z
				.union([
					z.literal(0),
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(7),
					z.literal(8),
				])
				.optional()
				.describe(
					'0 not activated, 1 active, 2 suspended, 3 locked, 4 password expired, 5 password reset, 7 waits for a password, 8 needs security questions.',
				),
		}),
	),
});
const usersDeleteInput = z.strictObject({ user_id: segment });
const usersUnlockInput = z.strictObject({ user_id: segment });
const usersLockInput = z.strictObject({
	user_id: segment,
	body: z.strictObject({
		locked_until: z
			.number()
			.int()
			.min(0)
			.describe('Minutes. Not less than the lock time of the policy.'),
	}),
});
const usersLogOutInput = z.strictObject({ user_id: segment });
const usersLogOutManyInput = z.strictObject({
	body: z.union([
		z.strictObject({ all: z.literal(true) }),
		z
			.strictObject({
				role_id: z.number().int().positive().optional(),
				group_id: z.number().int().positive().optional(),
				status: statusIn.optional(),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Name a role, a group or a status, or say all',
			),
	]),
});
const usersSetStateInput = z.strictObject({
	user_id: segment,
	body: z.strictObject({
		state: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
	}),
});
const usersAddRolesInput = z.strictObject({
	user_id: segment,
	body: z.strictObject({ role_id_array: ids }),
});
const usersRemoveRolesInput = z.strictObject({
	user_id: segment,
	body: z.strictObject({ role_id_array: ids }),
});
const usersSendInviteInput = z.strictObject({
	body: z.strictObject({ email: email, personal_email: email.optional() }),
});
const usersListAppsInput = z.strictObject({
	user_id: segment,
	ignore_visibility: z.boolean().optional(),
});
const usersListPrivilegesInput = z.strictObject({ user_id: segment });
const usersListEffectivePrivilegesInput = z.strictObject({ user_id: segment });
const usersListCustomAttributesInput = z.strictObject({});
const usersGetCustomAttributeInput = z.strictObject({ attribute_id: segment });
const usersCreateCustomAttributeInput = z.strictObject({
	body: z.strictObject({
		user_field: z.strictObject({
			name: z.string().min(1),
			shortname: z
				.string()
				.regex(/^\w+$/)
				.describe('Letters, digits and underscores.'),
			position: z.number().int().nullable().optional(),
		}),
	}),
});
const usersUpdateCustomAttributeInput = z.strictObject({
	attribute_id: segment,
	body: z.strictObject({
		user_field: z.strictObject({
			name: z.string().min(1).optional(),
			shortname: z
				.string()
				.regex(/^\w+$/)
				.describe('Letters, digits and underscores.')
				.optional(),
			position: z.number().int().nullable().optional(),
		}),
	}),
});
const usersDeleteCustomAttributeInput = z.strictObject({
	attribute_id: segment,
});
const groupsListInput = z
	.strictObject({
		name: z.string().min(1).optional(),
		policy_id: identifier.optional(),
		limit: z.number().int().min(1).max(650).optional(),
		page: z.number().int().min(1).optional(),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'next_cursor or previous_cursor of the reply before. Give the same filters again, but no limit and no page.',
			),
	})
	.refine(
		(v) =>
			v.cursor === undefined || (v.limit === undefined && v.page === undefined),
		{ path: ['cursor'], message: 'A cursor goes without limit and page' },
	);
const groupsGetInput = z.strictObject({ group_id: segment });
const groupsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		policy_id: z.number().int().positive().optional(),
		reference: z
			.string()
			.optional()
			.describe('Your own ID for it. OneLogin never shows it again.'),
	}),
});
const groupsUpdateInput = z.strictObject({
	group_id: segment,
	body: some(
		z.strictObject({
			name: z.string().min(1).optional(),
			policy_id: z.number().int().positive().optional(),
			reference: z.string().optional(),
		}),
	),
});
const groupsDeleteInput = z.strictObject({ group_id: segment });
const rolesListInput = z
	.strictObject({
		name: z.string().min(1).optional(),
		app_id: identifier.optional(),
		app_name: z.string().min(1).optional(),
		fields: z
			.array(z.enum(['apps', 'users', 'admins']))
			.min(1)
			.optional()
			.describe('Add these to each role.'),
		limit: z.number().int().min(1).max(650).optional(),
		page: z.number().int().min(1).optional(),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'next_cursor or previous_cursor of the reply before. Give the same filters again, but no limit and no page.',
			),
	})
	.refine(
		(v) =>
			v.cursor === undefined || (v.limit === undefined && v.page === undefined),
		{ path: ['cursor'], message: 'A cursor goes without limit and page' },
	);
const rolesGetInput = z.strictObject({ role_id: segment });
const rolesCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		apps: allIds.optional(),
		users: allIds.optional(),
		admins: allIds.optional(),
	}),
});
const rolesRenameInput = z.strictObject({
	role_id: segment,
	body: z.strictObject({ name: z.string().min(1) }),
});
const rolesDeleteInput = z.strictObject({ role_id: segment });
const rolesListAppsInput = z
	.strictObject({
		role_id: segment,
		assigned: z.boolean().optional(),
		limit: z.number().int().min(1).max(650).optional(),
		page: z.number().int().min(1).optional(),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'next_cursor or previous_cursor of the reply before. Give the same filters again, but no limit and no page.',
			),
	})
	.refine(
		(v) =>
			v.cursor === undefined || (v.limit === undefined && v.page === undefined),
		{ path: ['cursor'], message: 'A cursor goes without limit and page' },
	);
const rolesSetAppsInput = z.strictObject({ role_id: segment, body: allIds });
const rolesListUsersInput = z
	.strictObject({
		role_id: segment,
		name: z
			.string()
			.min(1)
			.optional()
			.describe('Part of a name, username or email address.'),
		include_unassigned: z.boolean().optional(),
		limit: z.number().int().min(1).max(650).optional(),
		page: z.number().int().min(1).optional(),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'next_cursor or previous_cursor of the reply before. Give the same filters again, but no limit and no page.',
			),
	})
	.refine(
		(v) =>
			v.cursor === undefined || (v.limit === undefined && v.page === undefined),
		{ path: ['cursor'], message: 'A cursor goes without limit and page' },
	);
const rolesAddUsersInput = z.strictObject({ role_id: segment, body: ids });
const rolesRemoveUsersInput = z.strictObject({ role_id: segment, body: ids });
const rolesListAdminsInput = z
	.strictObject({
		role_id: segment,
		name: z
			.string()
			.min(1)
			.optional()
			.describe('Part of a name, username or email address.'),
		include_unassigned: z.boolean().optional(),
		limit: z.number().int().min(1).max(650).optional(),
		page: z.number().int().min(1).optional(),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'next_cursor or previous_cursor of the reply before. Give the same filters again, but no limit and no page.',
			),
	})
	.refine(
		(v) =>
			v.cursor === undefined || (v.limit === undefined && v.page === undefined),
		{ path: ['cursor'], message: 'A cursor goes without limit and page' },
	);
const rolesAddAdminsInput = z.strictObject({ role_id: segment, body: ids });
const rolesRemoveAdminsInput = z.strictObject({ role_id: segment, body: ids });
const appsListInput = z
	.strictObject({
		name: z.string().min(1).optional(),
		connector_id: identifier.optional(),
		auth_method: z.number().int().min(0).max(8).optional(),
		limit: z.number().int().min(1).max(1000).optional(),
		page: z.number().int().min(1).optional(),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'next_cursor or previous_cursor of the reply before. Give the same filters again, but no limit and no page.',
			),
	})
	.refine(
		(v) =>
			v.cursor === undefined || (v.limit === undefined && v.page === undefined),
		{ path: ['cursor'], message: 'A cursor goes without limit and page' },
	);
const appsGetInput = z.strictObject({ app_id: segment });
const appsCreateInput = z.strictObject({
	body: z.strictObject({
		connector_id: z.number().int().positive(),
		name: z.string().min(1),
		description: z.string().optional(),
		notes: z.string().optional(),
		visible: z
			.boolean()
			.optional()
			.describe('Whether people see it in their portal.'),
		policy_id: z.number().int().nullable().optional(),
		allow_assumed_signin: z
			.boolean()
			.optional()
			.describe('Whether admins may open it as somebody else.'),
		tab_id: z.number().int().nullable().optional(),
		brand_id: z.number().int().nullable().optional(),
		configuration: z
			.record(z.string(), z.json())
			.describe(
				'Settings that depend on the connector. apps.get on an app of the same kind shows them.',
			)
			.optional(),
		parameters: z
			.record(z.string(), z.json())
			.describe(
				'Settings that depend on the connector. apps.get on an app of the same kind shows them.',
			)
			.optional(),
	}),
});
const appsUpdateInput = z.strictObject({
	app_id: segment,
	body: some(
		z.strictObject({
			name: z.string().min(1).optional(),
			description: z.string().optional(),
			notes: z.string().optional(),
			visible: z
				.boolean()
				.optional()
				.describe('Whether people see it in their portal.'),
			policy_id: z.number().int().nullable().optional(),
			allow_assumed_signin: z
				.boolean()
				.optional()
				.describe('Whether admins may open it as somebody else.'),
			tab_id: z.number().int().nullable().optional(),
			brand_id: z.number().int().nullable().optional(),
			configuration: z
				.record(z.string(), z.json())
				.describe(
					'Settings that depend on the connector. apps.get on an app of the same kind shows them.',
				)
				.optional(),
			parameters: z
				.record(z.string(), z.json())
				.describe(
					'Settings that depend on the connector. apps.get on an app of the same kind shows them.',
				)
				.optional(),
		}),
	),
});
const appsDeleteInput = z.strictObject({ app_id: segment });
const appsDeleteParameterInput = z.strictObject({
	app_id: segment,
	param_id: segment,
});
const appsListUsersInput = z
	.strictObject({
		app_id: segment,
		limit: z.number().int().min(1).max(1000).optional(),
		page: z.number().int().min(1).optional(),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'next_cursor or previous_cursor of the reply before. Give the same filters again, but no limit and no page.',
			),
	})
	.refine(
		(v) =>
			v.cursor === undefined || (v.limit === undefined && v.page === undefined),
		{ path: ['cursor'], message: 'A cursor goes without limit and page' },
	);
const connectorsListInput = z
	.strictObject({
		name: z.string().min(1).optional(),
		auth_method: z.number().int().min(0).max(8).optional(),
		limit: z.number().int().min(1).max(1000).optional(),
		page: z.number().int().min(1).optional(),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'next_cursor or previous_cursor of the reply before. Give the same filters again, but no limit and no page.',
			),
	})
	.refine(
		(v) =>
			v.cursor === undefined || (v.limit === undefined && v.page === undefined),
		{ path: ['cursor'], message: 'A cursor goes without limit and page' },
	);
const appRulesListInput = z.strictObject({
	app_id: segment,
	enabled: z.boolean().optional(),
	has_condition_type: z
		.enum(['builtin', 'custom', 'none'])
		.optional()
		.describe('none finds the ones without a condition, which fit everybody.'),
	has_condition: z
		.string()
		.min(1)
		.optional()
		.describe('Only the ones with this condition, such as member_of:*.'),
});
const appRulesGetInput = z.strictObject({ app_id: segment, rule_id: segment });
const appRulesCreateInput = z.strictObject({
	app_id: segment,
	body: z.strictObject({ ...rule, actions: appActions }),
});
const appRulesUpdateInput = z.strictObject({
	app_id: segment,
	rule_id: segment,
	body: z.strictObject({ ...rule, actions: appActions }),
});
const appRulesDeleteInput = z.strictObject({
	app_id: segment,
	rule_id: segment,
});
const appRulesSortInput = z.strictObject({ app_id: segment, body: ids });
const appRulesListConditionsInput = z.strictObject({ app_id: segment });
const appRulesListOperatorsInput = z.strictObject({
	app_id: segment,
	source: segment,
});
const appRulesListConditionValuesInput = z.strictObject({
	app_id: segment,
	source: segment,
});
const appRulesListActionsInput = z.strictObject({ app_id: segment });
const appRulesListActionValuesInput = z.strictObject({
	app_id: segment,
	action: segment,
});
const mappingsListInput = z.strictObject({
	enabled: z.boolean().optional(),
	has_condition_type: z
		.enum(['builtin', 'custom', 'none'])
		.optional()
		.describe('none finds the ones without a condition, which fit everybody.'),
	has_condition: z
		.string()
		.min(1)
		.optional()
		.describe('Only the ones with this condition, such as member_of:*.'),
});
const mappingsGetInput = z.strictObject({ mapping_id: segment });
const mappingsCreateInput = z.strictObject({
	body: z.strictObject({ ...rule, actions: mappingActions }),
});
const mappingsUpdateInput = z.strictObject({
	mapping_id: segment,
	body: z.strictObject({ ...rule, actions: mappingActions }),
});
const mappingsDeleteInput = z.strictObject({ mapping_id: segment });
const mappingsSortInput = z.strictObject({ body: ids });
const mappingsListConditionsInput = z.strictObject({});
const mappingsListOperatorsInput = z.strictObject({ source: segment });
const mappingsListConditionValuesInput = z.strictObject({ source: segment });
const mappingsListActionsInput = z.strictObject({});
const mappingsListActionValuesInput = z.strictObject({ action: segment });
const mappingsTestInput = z.strictObject({ mapping_id: segment, body: ids });
const policiesListInput = z.strictObject({
	kind: z.enum(['user', 'app']).optional(),
	name: z.string().min(1).optional(),
	limit: z.number().int().min(1).max(650).optional(),
	page: z.number().int().min(1).optional(),
});
const policiesGetInput = z.strictObject({ policy_id: segment });
const policiesCreateInput = z.strictObject({
	body: z.strictObject({
		kind: z
			.enum(['user', 'app'])
			.describe(
				'user: for people and groups. app: for apps. It cannot be changed later.',
			),
		name: z.string().min(1),
		...policySettings,
	}),
});
const policiesUpdateInput = z.strictObject({
	policy_id: segment,
	body: some(
		z.strictObject({ name: z.string().min(1).optional(), ...policySettings }),
	),
});
const policiesSetDefaultInput = z.strictObject({ policy_id: segment });
const policiesDeleteInput = z.strictObject({ policy_id: segment });
const mfaListFactorsInput = z.strictObject({});
const mfaListAvailableInput = z.strictObject({ user_id: segment });
const mfaListDevicesInput = z.strictObject({ user_id: segment });
const mfaEnrollInput = z.strictObject({
	user_id: segment,
	body: z.strictObject({
		factor_id: z.number().int().positive().describe('From mfa.listAvailable.'),
		display_name: z.string().min(1),
		verified: z
			.boolean()
			.optional()
			.describe('true skips the check that it is really theirs.'),
		expires_in: z
			.number()
			.int()
			.min(120)
			.max(900)
			.optional()
			.describe('Seconds the code is good for. The default is 120.'),
		redirect_to: z.url().optional(),
		custom_message: z.string().max(160).optional(),
	}),
});
const mfaEnrollAndShowInput = z.strictObject({
	user_id: segment,
	body: z.strictObject({
		factor_id: z.number().int().positive().describe('From mfa.listAvailable.'),
		display_name: z.string().min(1),
		verified: z
			.boolean()
			.optional()
			.describe('true skips the check that it is really theirs.'),
		expires_in: z
			.number()
			.int()
			.min(120)
			.max(900)
			.optional()
			.describe('Seconds the code is good for. The default is 120.'),
		redirect_to: z.url().optional(),
		custom_message: z.string().max(160).optional(),
	}),
});
const mfaConfirmEnrollmentInput = z.strictObject({
	user_id: segment,
	registration_id: segment,
	body: z.strictObject({
		otp: z.union([z.string().regex(/^\d{4,10}$/), z.number().int()]),
	}),
});
const mfaGetEnrollmentInput = z.strictObject({
	user_id: segment,
	registration_id: segment,
});
const mfaRemoveDeviceInput = z.strictObject({
	user_id: segment,
	device_id: segment,
});
const mfaSendChallengeInput = z.strictObject({
	user_id: segment,
	body: z.strictObject({
		device_id: identifier.describe('From mfa.listDevices.'),
		expires_in: z
			.number()
			.int()
			.min(120)
			.max(900)
			.optional()
			.describe('Seconds the code is good for. The default is 120.'),
		redirect_to: z.url().optional(),
		custom_message: z
			.string()
			.max(160)
			.optional()
			.describe('Only for a text message. {{otp_code}} stands for the code.'),
	}),
});
const mfaCheckCodeInput = z.strictObject({
	user_id: segment,
	challenge_id: segment,
	body: z.strictObject({
		otp: z.string().regex(/^\d{4,10}$/),
		device_id: identifier
			.optional()
			.describe(
				'The device the code comes from, needed for an authenticator app.',
			),
	}),
});
const mfaGetChallengeInput = z.strictObject({
	user_id: segment,
	challenge_id: segment,
});
const hardwareTokensListInput = z
	.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		page: z.number().int().min(1).optional(),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'next_cursor or previous_cursor of the reply before. Give the same filters again, but no limit and no page.',
			),
	})
	.refine(
		(v) =>
			v.cursor === undefined || (v.limit === undefined && v.page === undefined),
		{ path: ['cursor'], message: 'A cursor goes without limit and page' },
	);
const hardwareTokensGetInput = z.strictObject({ token_id: segment });
const hardwareTokensDeleteInput = z.strictObject({ token_id: segment });
const eventsListInput = z
	.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('The default is 50.'),
		after_cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before. Give the same filters again.'),
		event_type_id: z
			.array(identifier)
			.min(1)
			.max(100)
			.optional()
			.describe('From events.listTypes. 5 is a sign-in, 6 a failed one.'),
		user_id: identifier.optional(),
		app_id: identifier.optional(),
		role_id: identifier.optional(),
		group_id: identifier.optional(),
		directory_id: identifier.optional(),
		resource_type_id: identifier.optional(),
		client_id: z.string().optional(),
		actor_system: z.string().optional(),
		resolution: z
			.union([z.literal(0), z.literal(1), z.literal(2)])
			.optional()
			.describe('Only problems: 0 open, 1 ignored, 2 unlocked.'),
		since: moment.optional(),
		until: moment.optional(),
		ip: z.string().optional(),
		risk_score_min: z.number().int().min(0).max(100).optional(),
		risk_score_max: z.number().int().min(0).max(100).optional(),
		search: z.string().min(2).max(255).optional(),
	})
	.refine(
		(v) =>
			v.risk_score_min === undefined ||
			v.risk_score_max === undefined ||
			v.risk_score_min <= v.risk_score_max,
		{
			path: ['risk_score_max'],
			message: 'risk_score_max is below risk_score_min',
		},
	);
const eventsGetInput = z.strictObject({ event_id: segment });
const eventsListTypesInput = z.strictObject({});
const reportsListInput = z
	.strictObject({
		limit: z.number().int().min(1).max(650).optional(),
		page: z.number().int().min(1).optional(),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'next_cursor or previous_cursor of the reply before. Give the same filters again, but no limit and no page.',
			),
	})
	.refine(
		(v) =>
			v.cursor === undefined || (v.limit === undefined && v.page === undefined),
		{ path: ['cursor'], message: 'A cursor goes without limit and page' },
	);
const reportsRunInput = z.strictObject({ report_id: segment });
const reportsEmailResultInput = z.strictObject({
	report_id: segment,
	body: z.strictObject({ email: email }),
});
const riskRulesListInput = z.strictObject({});
const riskRulesGetInput = z.strictObject({ risk_rule_id: segment });
const riskRulesCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		description: z.string().optional(),
		type: z
			.enum(['blacklist', 'whitelist'])
			.describe(
				'blacklist gives the highest risk score, whitelist overrules it.',
			),
		target: z.enum(['location.ip', 'location.address.country_iso_code']),
		filters: z
			.array(z.string().min(1))
			.min(1)
			.describe(
				'IP addresses, ranges such as 192.0.2.0/24, or country codes such as NZ.',
			),
		source: z
			.string()
			.optional()
			.describe('Only for this group or person, by your own ID.'),
	}),
});
const riskRulesUpdateInput = z.strictObject({
	risk_rule_id: segment,
	body: some(
		z.strictObject({
			name: z.string().min(1).optional(),
			description: z.string().optional(),
			type: z
				.enum(['blacklist', 'whitelist'])
				.optional()
				.describe(
					'blacklist gives the highest risk score, whitelist overrules it.',
				),
			target: z
				.enum(['location.ip', 'location.address.country_iso_code'])
				.optional(),
			filters: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'IP addresses, ranges such as 192.0.2.0/24, or country codes such as NZ.',
				),
			source: z
				.string()
				.optional()
				.describe('Only for this group or person, by your own ID.'),
		}),
	),
});
const riskRulesDeleteInput = z.strictObject({ risk_rule_id: segment });
const riskRulesGetScoresInput = z.strictObject({
	after: moment.optional(),
	before: moment.optional(),
});
const privilegesListInput = z.strictObject({});
const privilegesGetInput = z.strictObject({ privilege_id: segment });
const privilegesCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		description: z.string().optional(),
		privilege,
	}),
});
const privilegesUpdateInput = z.strictObject({
	privilege_id: segment,
	body: z.strictObject({
		name: z.string().min(1),
		description: z.string().optional(),
		privilege,
	}),
});
const privilegesDeleteInput = z.strictObject({ privilege_id: segment });
const privilegesListRolesInput = z.strictObject({
	privilege_id: segment,
	after_cursor: z
		.string()
		.min(1)
		.optional()
		.describe('afterCursor of the page before.'),
});
const privilegesAddRolesInput = z.strictObject({
	privilege_id: segment,
	body: z.strictObject({ roles: ids }),
});
const privilegesRemoveRoleInput = z.strictObject({
	privilege_id: segment,
	role_id: segment,
});
const privilegesListUsersInput = z.strictObject({
	privilege_id: segment,
	after_cursor: z
		.string()
		.min(1)
		.optional()
		.describe('afterCursor of the page before.'),
});
const privilegesAddUsersInput = z.strictObject({
	privilege_id: segment,
	body: z.strictObject({ users: ids }),
});
const privilegesRemoveUserInput = z.strictObject({
	privilege_id: segment,
	user_id: segment,
});
const hooksListInput = z
	.strictObject({
		limit: z.number().int().min(1).max(1000).optional(),
		page: z.number().int().min(1).optional(),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'next_cursor or previous_cursor of the reply before. Give the same filters again, but no limit and no page.',
			),
	})
	.refine(
		(v) =>
			v.cursor === undefined || (v.limit === undefined && v.page === undefined),
		{ path: ['cursor'], message: 'A cursor goes without limit and page' },
	);
const hooksGetInput = z.strictObject({ hook_id: segment });
const hooksCreateInput = z.strictObject({
	body: z.strictObject({
		type: z
			.literal('pre-authentication')
			.describe(
				'Code that runs before a sign-in. A user-migration hook gets passwords, so it can only be set up in OneLogin.',
			),
		function: z.string().min(1).describe('The JavaScript code in base64.'),
		disabled: z
			.boolean()
			.describe('false runs it for every sign-in from now on.'),
		runtime: runtime.describe('nodejs22.x or nodejs24.x.'),
		context_version: z.string().optional(),
		timeout: z
			.number()
			.int()
			.min(1)
			.max(10)
			.describe('Seconds. OneLogin allows 1 here.'),
		retries: z.number().int().min(0).max(4),
		env_vars: z
			.array(z.string())
			.describe('Names of variables from hooks.listVariables.'),
		packages: z
			.record(z.string(), z.string())
			.describe(
				'npm packages with an exact version, such as {"axios":"1.7.2"}.',
			),
		options: z.record(z.string(), z.boolean()).optional(),
		conditions: z
			.array(
				z.strictObject({
					source: z.string(),
					operator: z.string(),
					value: z.string(),
				}),
			)
			.optional()
			.describe(
				'Only for some roles. Left out, a pre-authentication hook runs for everybody.',
			),
	}),
});
const hooksUpdateInput = z.strictObject({
	hook_id: segment,
	body: z.strictObject({
		type: z
			.literal('pre-authentication')
			.describe(
				'Code that runs before a sign-in. A user-migration hook gets passwords, so it can only be set up in OneLogin.',
			),
		function: z.string().min(1).describe('The JavaScript code in base64.'),
		disabled: z
			.boolean()
			.describe('false runs it for every sign-in from now on.'),
		runtime: runtime.describe('nodejs22.x or nodejs24.x.'),
		context_version: z.string().optional(),
		timeout: z
			.number()
			.int()
			.min(1)
			.max(10)
			.describe('Seconds. OneLogin allows 1 here.'),
		retries: z.number().int().min(0).max(4),
		env_vars: z
			.array(z.string())
			.describe('Names of variables from hooks.listVariables.'),
		packages: z
			.record(z.string(), z.string())
			.describe(
				'npm packages with an exact version, such as {"axios":"1.7.2"}.',
			),
		options: z.record(z.string(), z.boolean()).optional(),
		conditions: z
			.array(
				z.strictObject({
					source: z.string(),
					operator: z.string(),
					value: z.string(),
				}),
			)
			.optional()
			.describe(
				'Only for some roles. Left out, a pre-authentication hook runs for everybody.',
			),
	}),
});
const hooksDeleteInput = z.strictObject({ hook_id: segment });
const hooksListVariablesInput = z.strictObject({});
const hooksCreateVariableInput = z.strictObject({
	body: z.strictObject({ name: z.string().min(1), value: z.string().min(1) }),
});
const hooksSetVariableInput = z.strictObject({
	env_id: segment,
	body: z.strictObject({ value: z.string().min(1) }),
});
const hooksDeleteVariableInput = z.strictObject({ env_id: segment });
const authServersListInput = z.strictObject({
	name: z.string().min(1).optional(),
});
const authServersGetInput = z.strictObject({ server_id: segment });
const authServersCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		description: z.string().optional(),
		configuration: z.strictObject({
			resource_identifier: z.string().min(1),
			audiences: z.array(z.string().min(1)).min(1),
			access_token_expiration_minutes: z.number().int().min(1).optional(),
			refresh_token_expiration_minutes: z.number().int().min(1).optional(),
		}),
	}),
});
const authServersUpdateInput = z.strictObject({
	server_id: segment,
	body: z.strictObject({
		name: z.string().min(1),
		description: z.string().optional(),
		configuration: z.strictObject({
			resource_identifier: z.string().min(1),
			audiences: z.array(z.string().min(1)).min(1),
			access_token_expiration_minutes: z.number().int().min(1).optional(),
			refresh_token_expiration_minutes: z.number().int().min(1).optional(),
		}),
	}),
});
const authServersDeleteInput = z.strictObject({ server_id: segment });
const authServersListScopesInput = z.strictObject({ server_id: segment });
const authServersAddScopeInput = z.strictObject({
	server_id: segment,
	body: z.strictObject({
		value: z.string().regex(/^\S+$/),
		description: z.string().min(1),
	}),
});
const authServersUpdateScopeInput = z.strictObject({
	server_id: segment,
	scope_id: segment,
	body: z.strictObject({
		value: z.string().regex(/^\S+$/),
		description: z.string().min(1),
	}),
});
const authServersDeleteScopeInput = z.strictObject({
	server_id: segment,
	scope_id: segment,
});
const authServersListClaimsInput = z.strictObject({ server_id: segment });
const authServersAddClaimInput = z.strictObject({
	server_id: segment,
	body: z.strictObject({
		name: z.string().min(1),
		user_attribute_mappings: z
			.string()
			.optional()
			.describe(
				'The user field it comes from, such as email, roles or custom_attribute_employee_id. _macro_ uses user_attribute_macros.',
			),
		user_attribute_macros: z.string().optional(),
		attributes_transformations: z.string().optional(),
	}),
});
const authServersUpdateClaimInput = z.strictObject({
	server_id: segment,
	claim_id: segment,
	body: z.strictObject({
		name: z.string().min(1),
		user_attribute_mappings: z
			.string()
			.optional()
			.describe(
				'The user field it comes from, such as email, roles or custom_attribute_employee_id. _macro_ uses user_attribute_macros.',
			),
		user_attribute_macros: z.string().optional(),
		attributes_transformations: z.string().optional(),
	}),
});
const authServersDeleteClaimInput = z.strictObject({
	server_id: segment,
	claim_id: segment,
});
const authServersListClientsInput = z.strictObject({ server_id: segment });
const authServersAddClientInput = z.strictObject({
	server_id: segment,
	body: z.strictObject({
		app_id: z.number().int().positive(),
		scopes: ids.describe('IDs from authServers.listScopes.'),
	}),
});
const authServersUpdateClientInput = z.strictObject({
	server_id: segment,
	client_app_id: segment,
	body: z.strictObject({ scopes: allIds }),
});
const authServersRemoveClientInput = z.strictObject({
	server_id: segment,
	client_app_id: segment,
});
const brandsListInput = z.strictObject({});
const brandsGetInput = z.strictObject({ brand_id: segment });
const brandsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		enabled: z.boolean().optional(),
		custom_support_enabled: z.boolean().optional(),
		custom_color: z.string().optional(),
		custom_accent_color: z.string().optional(),
		custom_masking_color: z.string().optional(),
		custom_masking_opacity: z.number().int().min(0).max(100).optional(),
		enable_custom_label_for_login_screen: z.boolean().optional(),
		custom_label_text_for_login_screen: z.string().optional(),
		login_instruction_title: z.string().optional(),
		login_instruction: z.string().optional(),
		hide_onelogin_footer: z.boolean().optional(),
		show_help_on_mfa: z.boolean().optional(),
		show_support_on_mfa: z.boolean().optional(),
		show_additional_links_on_mfa: z.boolean().optional(),
		mfa_enrollment_message: z.string().optional(),
		background: z.string().optional().describe('A JPG or PNG in base64.'),
		logo: z.string().optional().describe('A PNG in base64.'),
	}),
});
const brandsUpdateInput = z.strictObject({
	brand_id: segment,
	body: some(
		z.strictObject({
			name: z.string().min(1).optional(),
			enabled: z.boolean().optional(),
			custom_support_enabled: z.boolean().optional(),
			custom_color: z.string().optional(),
			custom_accent_color: z.string().optional(),
			custom_masking_color: z.string().optional(),
			custom_masking_opacity: z.number().int().min(0).max(100).optional(),
			enable_custom_label_for_login_screen: z.boolean().optional(),
			custom_label_text_for_login_screen: z.string().optional(),
			login_instruction_title: z.string().optional(),
			login_instruction: z.string().optional(),
			hide_onelogin_footer: z.boolean().optional(),
			show_help_on_mfa: z.boolean().optional(),
			show_support_on_mfa: z.boolean().optional(),
			show_additional_links_on_mfa: z.boolean().optional(),
			mfa_enrollment_message: z.string().optional(),
			background: z.string().optional().describe('A JPG or PNG in base64.'),
			logo: z.string().optional().describe('A PNG in base64.'),
		}),
	),
});
const brandsDeleteInput = z.strictObject({ brand_id: segment });
const brandsListAppsInput = z.strictObject({ brand_id: segment });
const messageTemplatesListInput = z.strictObject({ brand_id: segment });
const messageTemplatesGetInput = z.strictObject({
	brand_id: segment,
	template_id: segment,
});
const messageTemplatesCreateInput = z.strictObject({
	brand_id: segment,
	body: z.strictObject({
		type: z.string().regex(/^(email|sms|voice)_\w+$/),
		locale: z.string().min(2),
		template: z
			.union([
				z.strictObject({
					subject: z.string().min(1),
					html: z.string().min(1),
					plain: z.string().min(1),
				}),
				z.strictObject({ message: z.string().min(1).max(160) }),
			])
			.describe(
				'subject, html and plain for an email, message for a text message. {{otp_code}} stands for the code and {{url}} for the link: without it people cannot sign in.',
			),
	}),
});
const messageTemplatesUpdateInput = z.strictObject({
	brand_id: segment,
	template_id: segment,
	body: z.strictObject({
		locale: z.string().min(2).optional(),
		template: z
			.union([
				z.strictObject({
					subject: z.string().min(1),
					html: z.string().min(1),
					plain: z.string().min(1),
				}),
				z.strictObject({ message: z.string().min(1).max(160) }),
			])
			.describe(
				'subject, html and plain for an email, message for a text message. {{otp_code}} stands for the code and {{url}} for the link: without it people cannot sign in.',
			),
	}),
});
const messageTemplatesDeleteInput = z.strictObject({
	brand_id: segment,
	template_id: segment,
});
const signUpFormsListInput = z
	.strictObject({
		limit: z.number().int().min(1).max(50).optional(),
		page: z.number().int().min(1).optional(),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'next_cursor or previous_cursor of the reply before. Give the same filters again, but no limit and no page.',
			),
	})
	.refine(
		(v) =>
			v.cursor === undefined || (v.limit === undefined && v.page === undefined),
		{ path: ['cursor'], message: 'A cursor goes without limit and page' },
	);
const signUpFormsGetInput = z.strictObject({ profile_id: segment });
const signUpFormsCreateInput = z.strictObject({
	body: z.strictObject({
		url: z.string().min(1).describe('The last part of its address.'),
		name: z.string().min(1),
		enabled: z
			.boolean()
			.describe('true opens it to everybody who has the address.'),
		moderated: z
			.boolean()
			.describe(
				'true: an admin approves each person. false: they get in once their email address is checked.',
			),
		default_role_id: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Everybody who registers gets this role and its apps.'),
		default_group_id: z.number().int().nullable().optional(),
		helptext: z.string().optional(),
		thankyou_message: z.string().optional(),
		domain_whitelist: z.string().optional(),
		domain_blacklist: z.string().optional(),
		domain_list_strategy: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe(
				'0 refuses the domains of domain_blacklist, 1 takes only the ones of domain_whitelist.',
			),
		email_verification_type: z
			.enum(['Email MagicLink', 'Email OTP'])
			.optional(),
	}),
});
const signUpFormsUpdateInput = z.strictObject({
	profile_id: segment,
	body: some(
		z.strictObject({
			url: z
				.string()
				.min(1)
				.optional()
				.describe('The last part of its address.'),
			name: z.string().min(1).optional(),
			enabled: z
				.boolean()
				.optional()
				.describe('true opens it to everybody who has the address.'),
			moderated: z
				.boolean()
				.optional()
				.describe(
					'true: an admin approves each person. false: they get in once their email address is checked.',
				),
			default_role_id: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Everybody who registers gets this role and its apps.'),
			default_group_id: z.number().int().nullable().optional(),
			helptext: z.string().optional(),
			thankyou_message: z.string().optional(),
			domain_whitelist: z.string().optional(),
			domain_blacklist: z.string().optional(),
			domain_list_strategy: z
				.union([z.literal(0), z.literal(1)])
				.optional()
				.describe(
					'0 refuses the domains of domain_blacklist, 1 takes only the ones of domain_whitelist.',
				),
			email_verification_type: z
				.enum(['Email MagicLink', 'Email OTP'])
				.optional(),
		}),
	),
});
const signUpFormsDeleteInput = z.strictObject({ profile_id: segment });
const signUpFormsAddFieldInput = z.strictObject({
	profile_id: segment,
	body: z.strictObject({ custom_attribute_id: z.number().int().positive() }),
});
const signUpFormsRemoveFieldInput = z.strictObject({
	profile_id: segment,
	field_id: segment,
});
const childAccountsListInput = z.strictObject({});
const childAccountsGetInput = z.strictObject({ account_id: segment });
const childAccountsUpdateInput = z.strictObject({
	account_id: segment,
	body: z.strictObject({
		account: some(
			z.strictObject({
				name: z.string().optional(),
				address1: z.string().optional(),
				address2: z.string().optional(),
				city: z.string().optional(),
				state: z.string().optional(),
				zip: z.string().optional(),
				country: z.string().optional(),
				phone: z.string().optional(),
				homepage: z.string().optional(),
				notes: z.string().optional(),
			}),
		),
	}),
});
const accountGetRateLimitInput = z.strictObject({});
export const oneloginEndpointInputSchemas: {
	'users.list': typeof usersListInput;
	'users.get': typeof usersGetInput;
	'users.create': typeof usersCreateInput;
	'users.update': typeof usersUpdateInput;
	'users.delete': typeof usersDeleteInput;
	'users.unlock': typeof usersUnlockInput;
	'users.lock': typeof usersLockInput;
	'users.logOut': typeof usersLogOutInput;
	'users.logOutMany': typeof usersLogOutManyInput;
	'users.setState': typeof usersSetStateInput;
	'users.addRoles': typeof usersAddRolesInput;
	'users.removeRoles': typeof usersRemoveRolesInput;
	'users.sendInvite': typeof usersSendInviteInput;
	'users.listApps': typeof usersListAppsInput;
	'users.listPrivileges': typeof usersListPrivilegesInput;
	'users.listEffectivePrivileges': typeof usersListEffectivePrivilegesInput;
	'users.listCustomAttributes': typeof usersListCustomAttributesInput;
	'users.getCustomAttribute': typeof usersGetCustomAttributeInput;
	'users.createCustomAttribute': typeof usersCreateCustomAttributeInput;
	'users.updateCustomAttribute': typeof usersUpdateCustomAttributeInput;
	'users.deleteCustomAttribute': typeof usersDeleteCustomAttributeInput;
	'groups.list': typeof groupsListInput;
	'groups.get': typeof groupsGetInput;
	'groups.create': typeof groupsCreateInput;
	'groups.update': typeof groupsUpdateInput;
	'groups.delete': typeof groupsDeleteInput;
	'roles.list': typeof rolesListInput;
	'roles.get': typeof rolesGetInput;
	'roles.create': typeof rolesCreateInput;
	'roles.rename': typeof rolesRenameInput;
	'roles.delete': typeof rolesDeleteInput;
	'roles.listApps': typeof rolesListAppsInput;
	'roles.setApps': typeof rolesSetAppsInput;
	'roles.listUsers': typeof rolesListUsersInput;
	'roles.addUsers': typeof rolesAddUsersInput;
	'roles.removeUsers': typeof rolesRemoveUsersInput;
	'roles.listAdmins': typeof rolesListAdminsInput;
	'roles.addAdmins': typeof rolesAddAdminsInput;
	'roles.removeAdmins': typeof rolesRemoveAdminsInput;
	'apps.list': typeof appsListInput;
	'apps.get': typeof appsGetInput;
	'apps.create': typeof appsCreateInput;
	'apps.update': typeof appsUpdateInput;
	'apps.delete': typeof appsDeleteInput;
	'apps.deleteParameter': typeof appsDeleteParameterInput;
	'apps.listUsers': typeof appsListUsersInput;
	'connectors.list': typeof connectorsListInput;
	'appRules.list': typeof appRulesListInput;
	'appRules.get': typeof appRulesGetInput;
	'appRules.create': typeof appRulesCreateInput;
	'appRules.update': typeof appRulesUpdateInput;
	'appRules.delete': typeof appRulesDeleteInput;
	'appRules.sort': typeof appRulesSortInput;
	'appRules.listConditions': typeof appRulesListConditionsInput;
	'appRules.listOperators': typeof appRulesListOperatorsInput;
	'appRules.listConditionValues': typeof appRulesListConditionValuesInput;
	'appRules.listActions': typeof appRulesListActionsInput;
	'appRules.listActionValues': typeof appRulesListActionValuesInput;
	'mappings.list': typeof mappingsListInput;
	'mappings.get': typeof mappingsGetInput;
	'mappings.create': typeof mappingsCreateInput;
	'mappings.update': typeof mappingsUpdateInput;
	'mappings.delete': typeof mappingsDeleteInput;
	'mappings.sort': typeof mappingsSortInput;
	'mappings.listConditions': typeof mappingsListConditionsInput;
	'mappings.listOperators': typeof mappingsListOperatorsInput;
	'mappings.listConditionValues': typeof mappingsListConditionValuesInput;
	'mappings.listActions': typeof mappingsListActionsInput;
	'mappings.listActionValues': typeof mappingsListActionValuesInput;
	'mappings.test': typeof mappingsTestInput;
	'policies.list': typeof policiesListInput;
	'policies.get': typeof policiesGetInput;
	'policies.create': typeof policiesCreateInput;
	'policies.update': typeof policiesUpdateInput;
	'policies.setDefault': typeof policiesSetDefaultInput;
	'policies.delete': typeof policiesDeleteInput;
	'mfa.listFactors': typeof mfaListFactorsInput;
	'mfa.listAvailable': typeof mfaListAvailableInput;
	'mfa.listDevices': typeof mfaListDevicesInput;
	'mfa.enroll': typeof mfaEnrollInput;
	'mfa.enrollAndShow': typeof mfaEnrollAndShowInput;
	'mfa.confirmEnrollment': typeof mfaConfirmEnrollmentInput;
	'mfa.getEnrollment': typeof mfaGetEnrollmentInput;
	'mfa.removeDevice': typeof mfaRemoveDeviceInput;
	'mfa.sendChallenge': typeof mfaSendChallengeInput;
	'mfa.checkCode': typeof mfaCheckCodeInput;
	'mfa.getChallenge': typeof mfaGetChallengeInput;
	'hardwareTokens.list': typeof hardwareTokensListInput;
	'hardwareTokens.get': typeof hardwareTokensGetInput;
	'hardwareTokens.delete': typeof hardwareTokensDeleteInput;
	'events.list': typeof eventsListInput;
	'events.get': typeof eventsGetInput;
	'events.listTypes': typeof eventsListTypesInput;
	'reports.list': typeof reportsListInput;
	'reports.run': typeof reportsRunInput;
	'reports.emailResult': typeof reportsEmailResultInput;
	'riskRules.list': typeof riskRulesListInput;
	'riskRules.get': typeof riskRulesGetInput;
	'riskRules.create': typeof riskRulesCreateInput;
	'riskRules.update': typeof riskRulesUpdateInput;
	'riskRules.delete': typeof riskRulesDeleteInput;
	'riskRules.getScores': typeof riskRulesGetScoresInput;
	'privileges.list': typeof privilegesListInput;
	'privileges.get': typeof privilegesGetInput;
	'privileges.create': typeof privilegesCreateInput;
	'privileges.update': typeof privilegesUpdateInput;
	'privileges.delete': typeof privilegesDeleteInput;
	'privileges.listRoles': typeof privilegesListRolesInput;
	'privileges.addRoles': typeof privilegesAddRolesInput;
	'privileges.removeRole': typeof privilegesRemoveRoleInput;
	'privileges.listUsers': typeof privilegesListUsersInput;
	'privileges.addUsers': typeof privilegesAddUsersInput;
	'privileges.removeUser': typeof privilegesRemoveUserInput;
	'hooks.list': typeof hooksListInput;
	'hooks.get': typeof hooksGetInput;
	'hooks.create': typeof hooksCreateInput;
	'hooks.update': typeof hooksUpdateInput;
	'hooks.delete': typeof hooksDeleteInput;
	'hooks.listVariables': typeof hooksListVariablesInput;
	'hooks.createVariable': typeof hooksCreateVariableInput;
	'hooks.setVariable': typeof hooksSetVariableInput;
	'hooks.deleteVariable': typeof hooksDeleteVariableInput;
	'authServers.list': typeof authServersListInput;
	'authServers.get': typeof authServersGetInput;
	'authServers.create': typeof authServersCreateInput;
	'authServers.update': typeof authServersUpdateInput;
	'authServers.delete': typeof authServersDeleteInput;
	'authServers.listScopes': typeof authServersListScopesInput;
	'authServers.addScope': typeof authServersAddScopeInput;
	'authServers.updateScope': typeof authServersUpdateScopeInput;
	'authServers.deleteScope': typeof authServersDeleteScopeInput;
	'authServers.listClaims': typeof authServersListClaimsInput;
	'authServers.addClaim': typeof authServersAddClaimInput;
	'authServers.updateClaim': typeof authServersUpdateClaimInput;
	'authServers.deleteClaim': typeof authServersDeleteClaimInput;
	'authServers.listClients': typeof authServersListClientsInput;
	'authServers.addClient': typeof authServersAddClientInput;
	'authServers.updateClient': typeof authServersUpdateClientInput;
	'authServers.removeClient': typeof authServersRemoveClientInput;
	'brands.list': typeof brandsListInput;
	'brands.get': typeof brandsGetInput;
	'brands.create': typeof brandsCreateInput;
	'brands.update': typeof brandsUpdateInput;
	'brands.delete': typeof brandsDeleteInput;
	'brands.listApps': typeof brandsListAppsInput;
	'messageTemplates.list': typeof messageTemplatesListInput;
	'messageTemplates.get': typeof messageTemplatesGetInput;
	'messageTemplates.create': typeof messageTemplatesCreateInput;
	'messageTemplates.update': typeof messageTemplatesUpdateInput;
	'messageTemplates.delete': typeof messageTemplatesDeleteInput;
	'signUpForms.list': typeof signUpFormsListInput;
	'signUpForms.get': typeof signUpFormsGetInput;
	'signUpForms.create': typeof signUpFormsCreateInput;
	'signUpForms.update': typeof signUpFormsUpdateInput;
	'signUpForms.delete': typeof signUpFormsDeleteInput;
	'signUpForms.addField': typeof signUpFormsAddFieldInput;
	'signUpForms.removeField': typeof signUpFormsRemoveFieldInput;
	'childAccounts.list': typeof childAccountsListInput;
	'childAccounts.get': typeof childAccountsGetInput;
	'childAccounts.update': typeof childAccountsUpdateInput;
	'account.getRateLimit': typeof accountGetRateLimitInput;
} = {
	'users.list': usersListInput,
	'users.get': usersGetInput,
	'users.create': usersCreateInput,
	'users.update': usersUpdateInput,
	'users.delete': usersDeleteInput,
	'users.unlock': usersUnlockInput,
	'users.lock': usersLockInput,
	'users.logOut': usersLogOutInput,
	'users.logOutMany': usersLogOutManyInput,
	'users.setState': usersSetStateInput,
	'users.addRoles': usersAddRolesInput,
	'users.removeRoles': usersRemoveRolesInput,
	'users.sendInvite': usersSendInviteInput,
	'users.listApps': usersListAppsInput,
	'users.listPrivileges': usersListPrivilegesInput,
	'users.listEffectivePrivileges': usersListEffectivePrivilegesInput,
	'users.listCustomAttributes': usersListCustomAttributesInput,
	'users.getCustomAttribute': usersGetCustomAttributeInput,
	'users.createCustomAttribute': usersCreateCustomAttributeInput,
	'users.updateCustomAttribute': usersUpdateCustomAttributeInput,
	'users.deleteCustomAttribute': usersDeleteCustomAttributeInput,
	'groups.list': groupsListInput,
	'groups.get': groupsGetInput,
	'groups.create': groupsCreateInput,
	'groups.update': groupsUpdateInput,
	'groups.delete': groupsDeleteInput,
	'roles.list': rolesListInput,
	'roles.get': rolesGetInput,
	'roles.create': rolesCreateInput,
	'roles.rename': rolesRenameInput,
	'roles.delete': rolesDeleteInput,
	'roles.listApps': rolesListAppsInput,
	'roles.setApps': rolesSetAppsInput,
	'roles.listUsers': rolesListUsersInput,
	'roles.addUsers': rolesAddUsersInput,
	'roles.removeUsers': rolesRemoveUsersInput,
	'roles.listAdmins': rolesListAdminsInput,
	'roles.addAdmins': rolesAddAdminsInput,
	'roles.removeAdmins': rolesRemoveAdminsInput,
	'apps.list': appsListInput,
	'apps.get': appsGetInput,
	'apps.create': appsCreateInput,
	'apps.update': appsUpdateInput,
	'apps.delete': appsDeleteInput,
	'apps.deleteParameter': appsDeleteParameterInput,
	'apps.listUsers': appsListUsersInput,
	'connectors.list': connectorsListInput,
	'appRules.list': appRulesListInput,
	'appRules.get': appRulesGetInput,
	'appRules.create': appRulesCreateInput,
	'appRules.update': appRulesUpdateInput,
	'appRules.delete': appRulesDeleteInput,
	'appRules.sort': appRulesSortInput,
	'appRules.listConditions': appRulesListConditionsInput,
	'appRules.listOperators': appRulesListOperatorsInput,
	'appRules.listConditionValues': appRulesListConditionValuesInput,
	'appRules.listActions': appRulesListActionsInput,
	'appRules.listActionValues': appRulesListActionValuesInput,
	'mappings.list': mappingsListInput,
	'mappings.get': mappingsGetInput,
	'mappings.create': mappingsCreateInput,
	'mappings.update': mappingsUpdateInput,
	'mappings.delete': mappingsDeleteInput,
	'mappings.sort': mappingsSortInput,
	'mappings.listConditions': mappingsListConditionsInput,
	'mappings.listOperators': mappingsListOperatorsInput,
	'mappings.listConditionValues': mappingsListConditionValuesInput,
	'mappings.listActions': mappingsListActionsInput,
	'mappings.listActionValues': mappingsListActionValuesInput,
	'mappings.test': mappingsTestInput,
	'policies.list': policiesListInput,
	'policies.get': policiesGetInput,
	'policies.create': policiesCreateInput,
	'policies.update': policiesUpdateInput,
	'policies.setDefault': policiesSetDefaultInput,
	'policies.delete': policiesDeleteInput,
	'mfa.listFactors': mfaListFactorsInput,
	'mfa.listAvailable': mfaListAvailableInput,
	'mfa.listDevices': mfaListDevicesInput,
	'mfa.enroll': mfaEnrollInput,
	'mfa.enrollAndShow': mfaEnrollAndShowInput,
	'mfa.confirmEnrollment': mfaConfirmEnrollmentInput,
	'mfa.getEnrollment': mfaGetEnrollmentInput,
	'mfa.removeDevice': mfaRemoveDeviceInput,
	'mfa.sendChallenge': mfaSendChallengeInput,
	'mfa.checkCode': mfaCheckCodeInput,
	'mfa.getChallenge': mfaGetChallengeInput,
	'hardwareTokens.list': hardwareTokensListInput,
	'hardwareTokens.get': hardwareTokensGetInput,
	'hardwareTokens.delete': hardwareTokensDeleteInput,
	'events.list': eventsListInput,
	'events.get': eventsGetInput,
	'events.listTypes': eventsListTypesInput,
	'reports.list': reportsListInput,
	'reports.run': reportsRunInput,
	'reports.emailResult': reportsEmailResultInput,
	'riskRules.list': riskRulesListInput,
	'riskRules.get': riskRulesGetInput,
	'riskRules.create': riskRulesCreateInput,
	'riskRules.update': riskRulesUpdateInput,
	'riskRules.delete': riskRulesDeleteInput,
	'riskRules.getScores': riskRulesGetScoresInput,
	'privileges.list': privilegesListInput,
	'privileges.get': privilegesGetInput,
	'privileges.create': privilegesCreateInput,
	'privileges.update': privilegesUpdateInput,
	'privileges.delete': privilegesDeleteInput,
	'privileges.listRoles': privilegesListRolesInput,
	'privileges.addRoles': privilegesAddRolesInput,
	'privileges.removeRole': privilegesRemoveRoleInput,
	'privileges.listUsers': privilegesListUsersInput,
	'privileges.addUsers': privilegesAddUsersInput,
	'privileges.removeUser': privilegesRemoveUserInput,
	'hooks.list': hooksListInput,
	'hooks.get': hooksGetInput,
	'hooks.create': hooksCreateInput,
	'hooks.update': hooksUpdateInput,
	'hooks.delete': hooksDeleteInput,
	'hooks.listVariables': hooksListVariablesInput,
	'hooks.createVariable': hooksCreateVariableInput,
	'hooks.setVariable': hooksSetVariableInput,
	'hooks.deleteVariable': hooksDeleteVariableInput,
	'authServers.list': authServersListInput,
	'authServers.get': authServersGetInput,
	'authServers.create': authServersCreateInput,
	'authServers.update': authServersUpdateInput,
	'authServers.delete': authServersDeleteInput,
	'authServers.listScopes': authServersListScopesInput,
	'authServers.addScope': authServersAddScopeInput,
	'authServers.updateScope': authServersUpdateScopeInput,
	'authServers.deleteScope': authServersDeleteScopeInput,
	'authServers.listClaims': authServersListClaimsInput,
	'authServers.addClaim': authServersAddClaimInput,
	'authServers.updateClaim': authServersUpdateClaimInput,
	'authServers.deleteClaim': authServersDeleteClaimInput,
	'authServers.listClients': authServersListClientsInput,
	'authServers.addClient': authServersAddClientInput,
	'authServers.updateClient': authServersUpdateClientInput,
	'authServers.removeClient': authServersRemoveClientInput,
	'brands.list': brandsListInput,
	'brands.get': brandsGetInput,
	'brands.create': brandsCreateInput,
	'brands.update': brandsUpdateInput,
	'brands.delete': brandsDeleteInput,
	'brands.listApps': brandsListAppsInput,
	'messageTemplates.list': messageTemplatesListInput,
	'messageTemplates.get': messageTemplatesGetInput,
	'messageTemplates.create': messageTemplatesCreateInput,
	'messageTemplates.update': messageTemplatesUpdateInput,
	'messageTemplates.delete': messageTemplatesDeleteInput,
	'signUpForms.list': signUpFormsListInput,
	'signUpForms.get': signUpFormsGetInput,
	'signUpForms.create': signUpFormsCreateInput,
	'signUpForms.update': signUpFormsUpdateInput,
	'signUpForms.delete': signUpFormsDeleteInput,
	'signUpForms.addField': signUpFormsAddFieldInput,
	'signUpForms.removeField': signUpFormsRemoveFieldInput,
	'childAccounts.list': childAccountsListInput,
	'childAccounts.get': childAccountsGetInput,
	'childAccounts.update': childAccountsUpdateInput,
	'account.getRateLimit': accountGetRateLimitInput,
};
const usersListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			activated_at: z.json().nullish(),
			distinguished_name: z.json().nullish(),
			external_id: z.json().nullish(),
			firstname: z.string().nullish(),
			last_login: z.string().nullish(),
			lastname: z.string().nullish(),
			directory_id: z.json().nullish(),
			invitation_sent_at: z.json().nullish(),
			member_of: z.json().nullish(),
			updated_at: z.string().nullish(),
			created_at: z.string().nullish(),
			id: reference.nullish(),
			invalid_login_attempts: numeric.nullish(),
			locked_until: z.json().nullish(),
			username: z.json().nullish(),
			email: z.string().nullish(),
			phone: z.json().nullish(),
			state: numeric.nullish(),
			group_id: z.json().nullish(),
			password_changed_at: z.string().nullish(),
			status: numeric.nullish(),
			samaccountname: z.json().nullish(),
			profile_picture_url: z.json().nullish(),
		}),
	),
	total: z.number().optional().describe('How many there are on all pages.'),
	page: z.number().optional(),
	pages: z.number().optional(),
	next_cursor: z
		.string()
		.optional()
		.describe('Pass it as cursor for the next page. Missing on the last one.'),
	previous_cursor: z.string().optional(),
});
const usersGetOutput = z.looseObject({
	activated_at: z.string().nullish(),
	distinguished_name: z.json().nullish(),
	external_id: z.json().nullish(),
	firstname: z.string().nullish(),
	last_login: z.string().nullish(),
	lastname: z.string().nullish(),
	company: z.string().nullish(),
	directory_id: z.json().nullish(),
	invitation_sent_at: z.json().nullish(),
	member_of: z.json().nullish(),
	updated_at: z.string().nullish(),
	preferred_locale_code: z.json().nullish(),
	created_at: z.string().nullish(),
	userprincipalname: z.json().nullish(),
	trusted_idp_id: z.json().nullish(),
	comment: z.string().nullish(),
	title: z.string().nullish(),
	role_ids: z.array(reference).nullish(),
	department: z.string().nullish(),
	id: reference.nullish(),
	custom_attributes: z
		.looseObject({
			employeenumber: z.json().nullish(),
			food: z.string().nullish(),
		})
		.nullish(),
	invalid_login_attempts: numeric.nullish(),
	manager_user_id: z.json().nullish(),
	locked_until: z.string().nullish(),
	username: z.string().nullish(),
	manager_ad_id: z.json().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	state: numeric.nullish(),
	group_id: z.json().nullish(),
	password_changed_at: z.string().nullish(),
	status: numeric.nullish(),
	samaccountname: z.json().nullish(),
});
const usersCreateOutput = z.looseObject({
	created_at: z.string().nullish(),
	id: reference.nullish(),
	state: numeric.nullish(),
	department: z.json().nullish(),
	email: z.json().nullish(),
	last_login: z.json().nullish(),
	password_changed_at: z.string().nullish(),
	preferred_locale_code: z.json().nullish(),
	firstname: z.string().nullish(),
	status: numeric.nullish(),
	userprincipalname: z.json().nullish(),
	title: z.json().nullish(),
	role_ids: z.array(z.json()).nullish(),
	custom_attributes: z
		.looseObject({
			food: z.json().nullish(),
			employeenumber: z.json().nullish(),
		})
		.nullish(),
	lastname: z.string().nullish(),
	updated_at: z.string().nullish(),
	member_of: z.json().nullish(),
	phone: z.json().nullish(),
	company: z.json().nullish(),
	username: z.string().nullish(),
	manager_ad_id: z.json().nullish(),
	activated_at: z.json().nullish(),
	samaccountname: z.json().nullish(),
	directory_id: z.json().nullish(),
	external_id: z.json().nullish(),
	group_id: z.json().nullish(),
	invalid_login_attempts: numeric.nullish(),
	invitation_sent_at: z.json().nullish(),
	trusted_idp_id: z.json().nullish(),
	comment: z.json().nullish(),
	distinguished_name: z.json().nullish(),
	locked_until: z.json().nullish(),
	manager_user_id: z.json().nullish(),
});
const usersUpdateOutput = z.looseObject({
	created_at: z.string().nullish(),
	id: reference.nullish(),
	state: numeric.nullish(),
	department: z.json().nullish(),
	email: z.json().nullish(),
	last_login: z.json().nullish(),
	password_changed_at: z.string().nullish(),
	preferred_locale_code: z.json().nullish(),
	firstname: z.string().nullish(),
	status: numeric.nullish(),
	userprincipalname: z.json().nullish(),
	title: z.json().nullish(),
	role_ids: z.array(z.json()).nullish(),
	custom_attributes: z
		.looseObject({
			food: z.json().nullish(),
			employeenumber: z.json().nullish(),
		})
		.nullish(),
	lastname: z.string().nullish(),
	updated_at: z.string().nullish(),
	member_of: z.json().nullish(),
	phone: z.json().nullish(),
	company: z.json().nullish(),
	username: z.string().nullish(),
	manager_ad_id: z.json().nullish(),
	activated_at: z.json().nullish(),
	samaccountname: z.json().nullish(),
	directory_id: z.json().nullish(),
	external_id: z.json().nullish(),
	group_id: z.json().nullish(),
	invalid_login_attempts: numeric.nullish(),
	invitation_sent_at: z.json().nullish(),
	trusted_idp_id: z.json().nullish(),
	comment: z.json().nullish(),
	distinguished_name: z.json().nullish(),
	locked_until: z.json().nullish(),
	manager_user_id: z.json().nullish(),
});
const usersDeleteOutput = z.null();
const usersUnlockOutput = z.looseObject({ message: z.string() });
const usersLockOutput = z.looseObject({
	status: z
		.looseObject({
			type: z.string().nullish(),
			code: numeric.nullish(),
			message: z.string().nullish(),
			error: z.boolean().nullish(),
		})
		.nullish(),
});
const usersLogOutOutput = z.looseObject({
	status: z
		.looseObject({
			code: numeric.nullish(),
			error: z.boolean().nullish(),
			message: z.string().nullish(),
			type: z.string().nullish(),
		})
		.nullish(),
});
const usersLogOutManyOutput = z.looseObject({ message: z.string().nullish() });
const usersSetStateOutput = z.looseObject({
	status: z
		.looseObject({
			type: z.string().nullish(),
			code: numeric.nullish(),
			message: z.string().nullish(),
			error: z.boolean().nullish(),
		})
		.nullish(),
});
const usersAddRolesOutput = z.looseObject({
	status: z
		.looseObject({
			type: z.string().nullish(),
			code: numeric.nullish(),
			message: z.string().nullish(),
			error: z.boolean().nullish(),
		})
		.nullish(),
});
const usersRemoveRolesOutput = z.looseObject({
	status: z
		.looseObject({
			type: z.string().nullish(),
			code: numeric.nullish(),
			message: z.string().nullish(),
			error: z.boolean().nullish(),
		})
		.nullish(),
});
const usersSendInviteOutput = z.looseObject({
	status: z
		.looseObject({
			type: z.string().nullish(),
			message: z.string().nullish(),
			error: z.boolean().nullish(),
			code: numeric.nullish(),
		})
		.nullish(),
});
const usersListAppsOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		icon_url: z.string().nullish(),
		extension: z.boolean().nullish(),
		login_id: reference.nullish(),
		name: z.string().nullish(),
		provisioning_status: z.string().nullish(),
		provisioning_state: z.string().nullish(),
		provisioning_enabled: z.boolean().nullish(),
	}),
);
const usersListPrivilegesOutput = z.array(
	z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
);
const usersListEffectivePrivilegesOutput = z.array(
	z.looseObject({
		description: z.string().nullish(),
		id: reference.nullish(),
		name: z.string().nullish(),
	}),
);
const usersListCustomAttributesOutput = z.array(
	z.looseObject({
		name: z.string().nullish(),
		id: reference.nullish(),
		position: numeric.nullish(),
		shortname: z.string().nullish(),
	}),
);
const usersGetCustomAttributeOutput = z.looseObject({
	shortname: z.string().nullish(),
	position: numeric.nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
});
const usersCreateCustomAttributeOutput = z.looseObject({
	id: reference.nullish(),
	position: z.json().nullish(),
	name: z.string().nullish(),
	shortname: z.string().nullish(),
});
const usersUpdateCustomAttributeOutput = z.looseObject({
	id: reference.nullish(),
	position: z.json().nullish(),
	name: z.string().nullish(),
	shortname: z.string().nullish(),
});
const usersDeleteCustomAttributeOutput = z.null();
const groupsListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			policy_id: reference.nullish(),
			total_users: numeric.nullish(),
		}),
	),
	total: z.number().optional().describe('How many there are on all pages.'),
	page: z.number().optional(),
	pages: z.number().optional(),
	next_cursor: z
		.string()
		.optional()
		.describe('Pass it as cursor for the next page. Missing on the last one.'),
	previous_cursor: z.string().optional(),
});
const groupsGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	policy: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	admins: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				email: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
			}),
		)
		.nullish(),
	users: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				email: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
			}),
		)
		.nullish(),
});
const groupsCreateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	policy: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	admins: z.array(z.json()).nullish(),
	users: z.array(z.json()).nullish(),
});
const groupsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	policy: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	admins: z.array(z.json()).nullish(),
	users: z.array(z.json()).nullish(),
});
const groupsDeleteOutput = z.null();
const rolesListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			apps: z.array(numeric).nullish(),
		}),
	),
	total: z.number().optional().describe('How many there are on all pages.'),
	page: z.number().optional(),
	pages: z.number().optional(),
	next_cursor: z
		.string()
		.optional()
		.describe('Pass it as cursor for the next page. Missing on the last one.'),
	previous_cursor: z.string().optional(),
});
const rolesGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
});
const rolesCreateOutput = z.array(z.looseObject({ id: reference.nullish() }));
const rolesRenameOutput = z.looseObject({ id: reference.nullish() });
const rolesDeleteOutput = z.null();
const rolesListAppsOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			icon_url: z.string().nullish(),
		}),
	),
	total: z.number().optional().describe('How many there are on all pages.'),
	page: z.number().optional(),
	pages: z.number().optional(),
	next_cursor: z
		.string()
		.optional()
		.describe('Pass it as cursor for the next page. Missing on the last one.'),
	previous_cursor: z.string().optional(),
});
const rolesSetAppsOutput = z.array(z.looseObject({ id: reference.nullish() }));
const rolesListUsersOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			username: z.string().nullish(),
			added_by: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			added_at: z.string().nullish(),
			assigned: z.boolean().nullish(),
		}),
	),
	total: z.number().optional().describe('How many there are on all pages.'),
	page: z.number().optional(),
	pages: z.number().optional(),
	next_cursor: z
		.string()
		.optional()
		.describe('Pass it as cursor for the next page. Missing on the last one.'),
	previous_cursor: z.string().optional(),
});
const rolesAddUsersOutput = z.array(z.looseObject({ id: reference.nullish() }));
const rolesRemoveUsersOutput = z.null();
const rolesListAdminsOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			username: z.string().nullish(),
			added_by: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			added_at: z.string().nullish(),
			assigned: z.boolean().nullish(),
		}),
	),
	total: z.number().optional().describe('How many there are on all pages.'),
	page: z.number().optional(),
	pages: z.number().optional(),
	next_cursor: z
		.string()
		.optional()
		.describe('Pass it as cursor for the next page. Missing on the last one.'),
	previous_cursor: z.string().optional(),
});
const rolesAddAdminsOutput = z.array(
	z.looseObject({ id: reference.nullish() }),
);
const rolesRemoveAdminsOutput = z.null();
const appsListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			connector_id: reference.nullish(),
			auth_method: numeric.nullish(),
			auth_method_description: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_at: z.string().nullish(),
			visible: z.boolean().nullish(),
		}),
	),
	total: z.number().optional().describe('How many there are on all pages.'),
	page: z.number().optional(),
	pages: z.number().optional(),
	next_cursor: z
		.string()
		.optional()
		.describe('Pass it as cursor for the next page. Missing on the last one.'),
	previous_cursor: z.string().optional(),
});
const appsGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	visible: z.boolean().nullish(),
	description: z.string().nullish(),
	notes: z.string().nullish(),
	icon_url: z.string().nullish(),
	auth_method: numeric.nullish(),
	policy_id: z.json().nullish(),
	provisioning: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
	allow_assumed_signin: z.boolean().nullish(),
	tab_id: reference.nullish(),
	connector_id: reference.nullish(),
	sso: z
		.looseObject({
			metadata_url: z.string().nullish(),
			acs_url: z.string().nullish(),
			sls_url: z.string().nullish(),
			issuer: z.string().nullish(),
			certificate: z
				.looseObject({
					value: z.string().nullish(),
					id: reference.nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			client_id: reference.nullish(),
		})
		.nullish(),
	configuration: z
		.looseObject({
			provider_arn: z.json().nullish(),
			signature_algorithm: z.string().nullish(),
			redirect_uri: z.string().nullish(),
			refresh_token_expiration_minutes: numeric.nullish(),
			login_url: z.string().nullish(),
			oidc_application_type: numeric.nullish(),
			token_endpoint_auth_method: numeric.nullish(),
			access_token_expiration_minutes: numeric.nullish(),
		})
		.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	role_ids: z.array(reference).nullish(),
	parameters: z.record(z.string(), z.json()).nullish(),
});
const appsCreateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	visible: z.boolean().nullish(),
	description: z.string().nullish(),
	notes: z.json().nullish(),
	icon_url: z.string().nullish(),
	auth_method: numeric.nullish(),
	policy_id: reference.nullish(),
	provisioning: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
	allow_assumed_signin: z.boolean().nullish(),
	tab_id: z.json().nullish(),
	connector_id: reference.nullish(),
	sso: z
		.looseObject({
			client_secret: z.string().nullish(),
			client_id: reference.nullish(),
		})
		.nullish(),
	configuration: z
		.looseObject({
			redirect_uri: z.string().nullish(),
			refresh_token_expiration_minutes: numeric.nullish(),
			login_url: z.string().nullish(),
			oidc_encryption_key: z.string().nullish(),
			oidc_application_type: numeric.nullish(),
			token_endpoint_auth_method: numeric.nullish(),
			access_token_expiration_minutes: numeric.nullish(),
		})
		.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	parameters: z
		.looseObject({
			groups: z
				.looseObject({
					values: z.json().nullish(),
					user_attribute_mappings: z.json().nullish(),
					provisioned_entitlements: z.boolean().nullish(),
					skip_if_blank: z.boolean().nullish(),
					id: reference.nullish(),
					default_values: z.json().nullish(),
					attributes_transformations: z.json().nullish(),
					label: z.string().nullish(),
					user_attribute_macros: z.json().nullish(),
					include_in_saml_assertion: z.boolean().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const appsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	visible: z.boolean().nullish(),
	description: z.string().nullish(),
	notes: z.json().nullish(),
	icon_url: z.string().nullish(),
	auth_method: numeric.nullish(),
	policy_id: reference.nullish(),
	provisioning: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
	allow_assumed_signin: z.boolean().nullish(),
	tab_id: z.json().nullish(),
	connector_id: reference.nullish(),
	sso: z
		.looseObject({
			client_secret: z.string().nullish(),
			client_id: reference.nullish(),
		})
		.nullish(),
	configuration: z
		.looseObject({
			redirect_uri: z.string().nullish(),
			refresh_token_expiration_minutes: numeric.nullish(),
			login_url: z.string().nullish(),
			oidc_encryption_key: z.string().nullish(),
			oidc_application_type: numeric.nullish(),
			token_endpoint_auth_method: numeric.nullish(),
			access_token_expiration_minutes: numeric.nullish(),
		})
		.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	parameters: z
		.looseObject({
			groups: z
				.looseObject({
					values: z.json().nullish(),
					user_attribute_mappings: z.json().nullish(),
					provisioned_entitlements: z.boolean().nullish(),
					skip_if_blank: z.boolean().nullish(),
					id: reference.nullish(),
					default_values: z.json().nullish(),
					attributes_transformations: z.json().nullish(),
					label: z.string().nullish(),
					user_attribute_macros: z.json().nullish(),
					include_in_saml_assertion: z.boolean().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const appsDeleteOutput = z.null();
const appsDeleteParameterOutput = z.null();
const appsListUsersOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			firstname: z.string().nullish(),
			id: reference.nullish(),
			email: z.string().nullish(),
			lastname: z.string().nullish(),
			username: z.string().nullish(),
		}),
	),
	total: z.number().optional().describe('How many there are on all pages.'),
	page: z.number().optional(),
	pages: z.number().optional(),
	next_cursor: z
		.string()
		.optional()
		.describe('Pass it as cursor for the next page. Missing on the last one.'),
	previous_cursor: z.string().optional(),
});
const connectorsListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			auth_method: numeric.nullish(),
			allows_new_parameters: z.boolean().nullish(),
			icon_url: z.string().nullish(),
		}),
	),
	total: z.number().optional().describe('How many there are on all pages.'),
	page: z.number().optional(),
	pages: z.number().optional(),
	next_cursor: z
		.string()
		.optional()
		.describe('Pass it as cursor for the next page. Missing on the last one.'),
	previous_cursor: z.string().optional(),
});
const appRulesListOutput = z.array(
	z.looseObject({
		name: z.string().nullish(),
		match: z.string().nullish(),
		enabled: z.boolean().nullish(),
		position: z.json().nullish(),
		conditions: z
			.array(
				z.looseObject({
					source: z.string().nullish(),
					operator: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
		id: reference.nullish(),
		actions: z
			.array(
				z.looseObject({
					action: z.string().nullish(),
					value: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
	}),
);
const appRulesGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	match: z.string().nullish(),
	enabled: z.boolean().nullish(),
	position: numeric.nullish(),
	conditions: z
		.array(
			z.looseObject({
				source: z.string().nullish(),
				operator: z.string().nullish(),
				value: z.string().nullish(),
			}),
		)
		.nullish(),
	actions: z
		.array(
			z.looseObject({
				action: z.string().nullish(),
				value: z.array(z.string()).nullish(),
				expression: z.string().nullish(),
			}),
		)
		.nullish(),
});
const appRulesCreateOutput = z.looseObject({ id: reference.nullish() });
const appRulesUpdateOutput = z.looseObject({ id: reference.nullish() });
const appRulesDeleteOutput = z.null();
const appRulesSortOutput = z.array(numeric);
const appRulesListConditionsOutput = z.array(
	z.looseObject({ name: z.string().nullish(), value: z.string().nullish() }),
);
const appRulesListOperatorsOutput = z.array(
	z.looseObject({ name: z.string().nullish(), value: z.string().nullish() }),
);
const appRulesListConditionValuesOutput = z.array(
	z.looseObject({ name: z.string().nullish(), value: numeric.nullish() }),
);
const appRulesListActionsOutput = z.array(
	z.looseObject({ name: z.string().nullish(), value: z.string().nullish() }),
);
const appRulesListActionValuesOutput = z.array(
	z.looseObject({ name: z.string().nullish(), value: numeric.nullish() }),
);
const mappingsListOutput = z.array(
	z.looseObject({
		name: z.string().nullish(),
		match: z.string().nullish(),
		enabled: z.boolean().nullish(),
		position: z.json().nullish(),
		conditions: z
			.array(
				z.looseObject({
					source: z.string().nullish(),
					operator: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
		id: reference.nullish(),
		actions: z
			.array(
				z.looseObject({
					action: z.string().nullish(),
					value: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
	}),
);
const mappingsGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	match: z.string().nullish(),
	enabled: z.boolean().nullish(),
	position: numeric.nullish(),
	conditions: z
		.array(
			z.looseObject({
				source: z.string().nullish(),
				operator: z.string().nullish(),
				value: z.string().nullish(),
			}),
		)
		.nullish(),
	actions: z
		.array(
			z.looseObject({
				action: z.string().nullish(),
				value: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
});
const mappingsCreateOutput = z.looseObject({ id: reference.nullish() });
const mappingsUpdateOutput = z.looseObject({ id: reference.nullish() });
const mappingsDeleteOutput = z.null();
const mappingsSortOutput = z.array(numeric);
const mappingsListConditionsOutput = z.array(
	z.looseObject({ name: z.string().nullish(), value: z.string().nullish() }),
);
const mappingsListOperatorsOutput = z.array(
	z.looseObject({ name: z.string().nullish(), value: z.string().nullish() }),
);
const mappingsListConditionValuesOutput = z.array(
	z.looseObject({ name: z.string().nullish(), value: numeric.nullish() }),
);
const mappingsListActionsOutput = z.array(
	z.looseObject({ name: z.string().nullish(), value: z.string().nullish() }),
);
const mappingsListActionValuesOutput = z.array(
	z.looseObject({ name: z.string().nullish(), value: numeric.nullish() }),
);
const mappingsTestOutput = z.array(
	z.looseObject({
		user: z.looseObject({ id: reference.nullish() }).nullish(),
		mapped: z.boolean().nullish(),
	}),
);
const policiesListOutput = z.looseObject({
	status: z
		.looseObject({
			error: z.boolean().nullish(),
			code: numeric.nullish(),
			type: z.string().nullish(),
			message: z.string().nullish(),
		})
		.nullish(),
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			kind: z.string().nullish(),
			is_default: z.boolean().nullish(),
		}),
	),
});
const policiesGetOutput = z.looseObject({
	status: z
		.looseObject({
			error: z.boolean().nullish(),
			code: numeric.nullish(),
			type: z.string().nullish(),
			message: z.string().nullish(),
		})
		.nullish(),
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			kind: z.string().nullish(),
			is_default: z.boolean().nullish(),
			minimum_password_length: numeric.nullish(),
		}),
	),
});
const policiesCreateOutput = z.looseObject({
	status: z
		.looseObject({
			error: z.boolean().nullish(),
			code: numeric.nullish(),
			type: z.string().nullish(),
			message: z.string().nullish(),
		})
		.nullish(),
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			kind: z.string().nullish(),
			is_default: z.boolean().nullish(),
			minimum_password_length: numeric.nullish(),
		}),
	),
});
const policiesUpdateOutput = z.looseObject({
	status: z
		.looseObject({
			error: z.boolean().nullish(),
			code: numeric.nullish(),
			type: z.string().nullish(),
			message: z.string().nullish(),
		})
		.nullish(),
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			kind: z.string().nullish(),
			is_default: z.boolean().nullish(),
			minimum_password_length: numeric.nullish(),
		}),
	),
});
const policiesSetDefaultOutput = z.looseObject({
	status: z
		.looseObject({
			error: z.boolean().nullish(),
			code: numeric.nullish(),
			type: z.string().nullish(),
			message: z.string().nullish(),
		})
		.nullish(),
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			kind: z.string().nullish(),
			is_default: z.boolean().nullish(),
		}),
	),
});
const policiesDeleteOutput = z.null();
const mfaListFactorsOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
	}),
);
const mfaListAvailableOutput = z.array(
	z.looseObject({
		factor_id: reference.nullish(),
		name: z.string().nullish(),
		auth_factor_name: z.string().nullish(),
	}),
);
const mfaListDevicesOutput = z.array(
	z.looseObject({
		device_id: reference.nullish(),
		user_display_name: z.string().nullish(),
		type_display_name: z.string().nullish(),
		auth_factor_name: z.string().nullish(),
		default: z.boolean().nullish(),
	}),
);
const mfaEnrollOutput = z.union([enrolment, z.array(enrolment)]);
const mfaEnrollAndShowOutput = z.union([
	shownEnrolment,
	z.array(shownEnrolment),
]);
const mfaConfirmEnrollmentOutput = z.union([enrolment, z.array(enrolment)]);
const mfaGetEnrollmentOutput = z.union([enrolment, z.array(enrolment)]);
const mfaRemoveDeviceOutput = z.null();
const mfaSendChallengeOutput = z.union([challenge, z.array(challenge)]);
const mfaCheckCodeOutput = z.looseObject({
	status: z
		.looseObject({
			type: z.string().nullish(),
			code: numeric.nullish(),
			message: z.string().nullish(),
			error: z.boolean().nullish(),
		})
		.nullish(),
});
const mfaGetChallengeOutput = z
	.array(
		z.looseObject({
			id: reference.nullish(),
			status: z.string().describe('pending, accepted or rejected.'),
			device_id: reference.nullish(),
		}),
	)
	.min(1);
const hardwareTokensListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			identifier: z.string().nullish(),
			time_interval: numeric.nullish(),
			otp_digits: numeric.nullish(),
			seed: z.string().nullish(),
		}),
	),
	total: z.number().optional().describe('How many there are on all pages.'),
	page: z.number().optional(),
	pages: z.number().optional(),
	next_cursor: z
		.string()
		.optional()
		.describe('Pass it as cursor for the next page. Missing on the last one.'),
	previous_cursor: z.string().optional(),
});
const hardwareTokensGetOutput = z.looseObject({
	id: reference.nullish(),
	identifier: z.string().nullish(),
	time_interval: numeric.nullish(),
	otp_digits: numeric.nullish(),
	seed: z.string().nullish(),
});
const hardwareTokensDeleteOutput = z.null();
const eventsListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			created_at: z.string().nullish(),
			account_id: reference.nullish(),
			user_id: reference.nullish(),
			event_type_id: reference.nullish(),
			notes: z.string().nullish(),
			ipaddr: z.string().nullish(),
			actor_user_id: reference.nullish(),
			assuming_acting_user_id: z.json().nullish(),
			role_id: z.json().nullish(),
			app_id: z.json().nullish(),
			group_id: z.json().nullish(),
			otp_device_id: z.json().nullish(),
			policy_id: z.json().nullish(),
			actor_system: z.string().nullish(),
			custom_message: z.json().nullish(),
			role_name: z.json().nullish(),
			app_name: z.json().nullish(),
			group_name: z.json().nullish(),
			actor_user_name: z.string().nullish(),
			user_name: z.string().nullish(),
			policy_name: z.json().nullish(),
			otp_device_name: z.json().nullish(),
			directory_sync_run_id: z.json().nullish(),
			directory_id: z.json().nullish(),
			resolution: z.json().nullish(),
			client_id: reference.nullish(),
			api_credential_name: z.string().nullish(),
			resource_type_id: z.json().nullish(),
			error_description: z.json().nullish(),
			proxy_ip: z.json().nullish(),
			risk_score: numeric.nullish(),
			risk_reasons: z.string().nullish(),
			risk_cookie_id: reference.nullish(),
			browser_fingerprint: z.string().nullish(),
			privilege_id: z.json().nullish(),
			privilege_name: z.json().nullish(),
		}),
	),
	pagination: z
		.looseObject({
			next_cursor: z.string().nullish(),
			has_more: z.boolean().nullish(),
			size: numeric.nullish(),
			limit: numeric.nullish(),
		})
		.nullish(),
});
const eventsGetOutput = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	account_id: reference.nullish(),
	user_id: reference.nullish(),
	event_type_id: reference.nullish(),
	notes: z.string().nullish(),
	ipaddr: z.string().nullish(),
	actor_user_id: reference.nullish(),
	assuming_acting_user_id: z.json().nullish(),
	role_id: z.json().nullish(),
	app_id: reference.nullish(),
	group_id: z.json().nullish(),
	otp_device_id: z.json().nullish(),
	policy_id: z.json().nullish(),
	actor_system: z.string().nullish(),
	custom_message: z.json().nullish(),
	role_name: z.json().nullish(),
	app_name: z.string().nullish(),
	group_name: z.json().nullish(),
	actor_user_name: z.string().nullish(),
	user_name: z.string().nullish(),
	policy_name: z.json().nullish(),
	otp_device_name: z.json().nullish(),
	directory_sync_run_id: z.json().nullish(),
	directory_id: z.json().nullish(),
	resolution: z.json().nullish(),
	client_id: z.json().nullish(),
	api_credential_name: z.json().nullish(),
	resource_type_id: z.json().nullish(),
	error_description: z.json().nullish(),
	proxy_ip: z.json().nullish(),
	risk_score: numeric.nullish(),
	risk_reasons: z.string().nullish(),
	risk_cookie_id: reference.nullish(),
	browser_fingerprint: z.string().nullish(),
	privilege_id: z.json().nullish(),
	privilege_name: z.json().nullish(),
});
const eventsListTypesOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
	}),
);
const reportsListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			report_type: z.string().nullish(),
		}),
	),
	total: z.number().optional().describe('How many there are on all pages.'),
	page: z.number().optional(),
	pages: z.number().optional(),
	next_cursor: z
		.string()
		.optional()
		.describe('Pass it as cursor for the next page. Missing on the last one.'),
	previous_cursor: z.string().optional(),
});
const reportsRunOutput = z.looseObject({
	report: z.array(z.record(z.string(), z.json())),
});
const reportsEmailResultOutput = z
	.looseObject({ message: z.string().nullish() })
	.nullable();
const riskRulesListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		type: z.string().nullish(),
		target: z.string().nullish(),
		source: z.string().nullish(),
		filters: z.string().nullish(),
	}),
);
const riskRulesGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	type: z.string().nullish(),
	target: z.string().nullish(),
	source: z.string().nullish(),
	filters: z.string().nullish(),
});
const riskRulesCreateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	type: z.string().nullish(),
	target: z.string().nullish(),
	source: z.string().nullish(),
	filters: z.array(z.string()).nullish(),
});
const riskRulesUpdateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	type: z.string().nullish(),
	target: z.string().nullish(),
	source: z.string().nullish(),
	filters: z.array(z.string()).nullish(),
});
const riskRulesDeleteOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	type: z.string().nullish(),
	target: z.string().nullish(),
	source: z.string().nullish(),
	filters: z.string().nullish(),
});
const riskRulesGetScoresOutput = z.looseObject({
	scores: z
		.looseObject({
			minimal: numeric.nullish(),
			low: numeric.nullish(),
			medium: numeric.nullish(),
			high: numeric.nullish(),
			very_high: numeric.nullish(),
		})
		.nullish(),
	total: numeric.nullish(),
});
const privilegesListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		privilege: z
			.looseObject({
				Version: z.string().nullish(),
				Statement: z
					.array(
						z.looseObject({
							Effect: z.string().nullish(),
							Action: z.array(z.string()).nullish(),
							Scope: z.array(z.string()).nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
);
const privilegesGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	privilege: z
		.looseObject({
			Version: z.string().nullish(),
			Statement: z
				.array(
					z.looseObject({
						Effect: z.string().nullish(),
						Action: z.array(z.string()).nullish(),
						Scope: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const privilegesCreateOutput = z.looseObject({ id: reference.nullish() });
const privilegesUpdateOutput = z.looseObject({ id: reference.nullish() });
const privilegesDeleteOutput = z.null();
const privilegesListRolesOutput = z.looseObject({
	total: numeric.nullish(),
	roles: z.array(numeric).nullish(),
	beforeCursor: z.json().nullish(),
	previousLink: z.json().nullish(),
	afterCursor: z.json().nullish(),
	nextLink: z.json().nullish(),
});
const privilegesAddRolesOutput = z.looseObject({
	success: z.boolean().nullish(),
});
const privilegesRemoveRoleOutput = z.null();
const privilegesListUsersOutput = z.looseObject({
	total: numeric.nullish(),
	users: z.array(numeric).nullish(),
	beforeCursor: z.json().nullish(),
	previousLink: z.json().nullish(),
	afterCursor: z.json().nullish(),
	nextLink: z.json().nullish(),
});
const privilegesAddUsersOutput = z.looseObject({
	success: z.boolean().nullish(),
});
const privilegesRemoveUserOutput = z.null();
const hooksListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			packages: z.record(z.string(), z.json()).nullish(),
			runtime: z.string().nullish(),
			context_version: z.string().nullish(),
			retries: numeric.nullish(),
			timeout: numeric.nullish(),
			disabled: z.boolean().nullish(),
			status: z.string().nullish(),
			env_vars: z.array(z.string()).nullish(),
			options: z
				.looseObject({
					location_enabled: z.boolean().nullish(),
					risk_enabled: z.boolean().nullish(),
					mfa_device_info_enabled: z.boolean().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	total: z.number().optional().describe('How many there are on all pages.'),
	page: z.number().optional(),
	pages: z.number().optional(),
	next_cursor: z
		.string()
		.optional()
		.describe('Pass it as cursor for the next page. Missing on the last one.'),
	previous_cursor: z.string().optional(),
});
const hooksGetOutput = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	packages: z.record(z.string(), z.json()).nullish(),
	runtime: z.string().nullish(),
	context_version: z.string().nullish(),
	retries: numeric.nullish(),
	timeout: numeric.nullish(),
	disabled: z.boolean().nullish(),
	status: z.string().nullish(),
	env_vars: z.array(z.string()).nullish(),
	options: z
		.looseObject({
			location_enabled: z.boolean().nullish(),
			risk_enabled: z.boolean().nullish(),
			mfa_device_info_enabled: z.boolean().nullish(),
		})
		.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	function: z.string().nullish(),
});
const hooksCreateOutput = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	packages: z.record(z.string(), z.json()).nullish(),
	runtime: z.string().nullish(),
	retries: numeric.nullish(),
	timeout: numeric.nullish(),
	disabled: z.boolean().nullish(),
	status: z.string().nullish(),
	env_vars: z.array(z.json()).nullish(),
	options: z
		.looseObject({
			location_enabled: z.boolean().nullish(),
			risk_enabled: z.boolean().nullish(),
			mfa_device_info_enabled: z.boolean().nullish(),
		})
		.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	function: z.string().nullish(),
	name: z.string().nullish(),
	message: z.string().nullish(),
});
const hooksUpdateOutput = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	packages: z.record(z.string(), z.json()).nullish(),
	runtime: z.string().nullish(),
	retries: numeric.nullish(),
	timeout: numeric.nullish(),
	disabled: z.boolean().nullish(),
	status: z.string().nullish(),
	env_vars: z.array(z.json()).nullish(),
	options: z
		.looseObject({
			location_enabled: z.boolean().nullish(),
			risk_enabled: z.boolean().nullish(),
			mfa_device_info_enabled: z.boolean().nullish(),
		})
		.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	function: z.string().nullish(),
	name: z.string().nullish(),
	message: z.string().nullish(),
});
const hooksDeleteOutput = z.null();
const hooksListVariablesOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const hooksCreateVariableOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	message: z.string().nullish(),
});
const hooksSetVariableOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	message: z.string().nullish(),
});
const hooksDeleteVariableOutput = z.null();
const authServersListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		configuration: z
			.looseObject({
				resource_identifier: z.string().nullish(),
				audiences: z.array(z.string()).nullish(),
			})
			.nullish(),
		description: z.string().nullish(),
	}),
);
const authServersGetOutput = z.looseObject({
	configuration: z
		.looseObject({
			audiences: z.array(z.string()).nullish(),
			refresh_token_expiration_minutes: numeric.nullish(),
			resource_identifier: z.string().nullish(),
			access_token_expiration_minutes: numeric.nullish(),
		})
		.nullish(),
	id: reference.nullish(),
	description: z.string().nullish(),
	name: z.string().nullish(),
});
const authServersCreateOutput = z.looseObject({ id: reference.nullish() });
const authServersUpdateOutput = z.looseObject({ id: reference.nullish() });
const authServersDeleteOutput = z.null();
const authServersListScopesOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		value: z.string().nullish(),
		description: z.string().nullish(),
	}),
);
const authServersAddScopeOutput = z.looseObject({ id: reference.nullish() });
const authServersUpdateScopeOutput = z.looseObject({ id: reference.nullish() });
const authServersDeleteScopeOutput = z.null();
const authServersListClaimsOutput = z.array(
	z.looseObject({
		attributes_transformations: z.json().nullish(),
		skip_if_blank: z.json().nullish(),
		user_attribute_mappings: z.string().nullish(),
		provisioned_entitlements: z.json().nullish(),
		default_values: z.json().nullish(),
		safe_entitlements_enabled: z.json().nullish(),
		label: z.string().nullish(),
		name: z.string().nullish(),
		user_attribute_macros: z.json().nullish(),
		values: z.json().nullish(),
		id: reference.nullish(),
	}),
);
const authServersAddClaimOutput = z.looseObject({ id: reference.nullish() });
const authServersUpdateClaimOutput = z.looseObject({ id: reference.nullish() });
const authServersDeleteClaimOutput = z.null();
const authServersListClientsOutput = z.array(
	z.looseObject({
		scopes: z
			.array(
				z.looseObject({
					description: z.string().nullish(),
					value: z.string().nullish(),
					id: reference.nullish(),
				}),
			)
			.nullish(),
		app_id: reference.nullish(),
		name: z.string().nullish(),
		api_auth_id: reference.nullish(),
	}),
);
const authServersAddClientOutput = z.looseObject({
	app_id: reference.nullish(),
	api_auth_id: reference.nullish(),
});
const authServersUpdateClientOutput = z.looseObject({
	app_id: reference.nullish(),
	api_auth_id: reference.nullish(),
});
const authServersRemoveClientOutput = z.null();
const brandsListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		enabled: z.boolean().nullish(),
		name: z.string().nullish(),
	}),
);
const brandsGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	enabled: z.boolean().nullish(),
	custom_color: z.string().nullish(),
	custom_accent_color: z.string().nullish(),
	login_instruction_title: z.string().nullish(),
	hide_onelogin_footer: z.boolean().nullish(),
});
const brandsCreateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	enabled: z.boolean().nullish(),
	custom_color: z.string().nullish(),
	custom_accent_color: z.string().nullish(),
	login_instruction_title: z.string().nullish(),
	hide_onelogin_footer: z.boolean().nullish(),
});
const brandsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	enabled: z.boolean().nullish(),
	custom_color: z.string().nullish(),
	custom_accent_color: z.string().nullish(),
	login_instruction_title: z.string().nullish(),
	hide_onelogin_footer: z.boolean().nullish(),
});
const brandsDeleteOutput = z.null();
const brandsListAppsOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		connector_id: reference.nullish(),
	}),
);
const messageTemplatesListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		type: z.string().nullish(),
		locale: z.string().nullish(),
	}),
);
const messageTemplatesGetOutput = z.looseObject({
	id: reference.nullish(),
	account_id: reference.nullish(),
	locale: z.string().nullish(),
	type: z.string().nullish(),
	template_class: z.string().nullish(),
	template: z
		.looseObject({
			subject: z.string().nullish(),
			html: z.string().nullish(),
			plain: z.string().nullish(),
		})
		.nullish(),
	updated_at: z.string().nullish(),
	brand_id: reference.nullish(),
});
const messageTemplatesCreateOutput = z.looseObject({
	id: reference.nullish(),
	account_id: reference.nullish(),
	locale: z.string().nullish(),
	type: z.string().nullish(),
	template_class: z.string().nullish(),
	template: z
		.looseObject({
			subject: z.string().nullish(),
			html: z.string().nullish(),
			plain: z.string().nullish(),
		})
		.nullish(),
	updated_at: z.string().nullish(),
	brand_id: reference.nullish(),
});
const messageTemplatesUpdateOutput = z.looseObject({
	id: reference.nullish(),
	account_id: reference.nullish(),
	locale: z.string().nullish(),
	type: z.string().nullish(),
	template_class: z.string().nullish(),
	template: z
		.looseObject({
			subject: z.string().nullish(),
			html: z.string().nullish(),
			plain: z.string().nullish(),
		})
		.nullish(),
	updated_at: z.string().nullish(),
	brand_id: reference.nullish(),
});
const messageTemplatesDeleteOutput = z.null();
const signUpFormsListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			activated_at: z.json().nullish(),
			distinguished_name: z.json().nullish(),
			external_id: z.json().nullish(),
			firstname: z.string().nullish(),
			last_login: z.string().nullish(),
			lastname: z.string().nullish(),
			directory_id: z.json().nullish(),
			invitation_sent_at: z.json().nullish(),
			member_of: z.json().nullish(),
			updated_at: z.string().nullish(),
			created_at: z.string().nullish(),
			id: reference.nullish(),
			invalid_login_attempts: numeric.nullish(),
			locked_until: z.json().nullish(),
			username: z.json().nullish(),
			email: z.string().nullish(),
			phone: z.json().nullish(),
			state: numeric.nullish(),
			group_id: z.json().nullish(),
			password_changed_at: z.string().nullish(),
			status: numeric.nullish(),
			samaccountname: z.json().nullish(),
			profile_picture_url: z.json().nullish(),
		}),
	),
	total: z.number().optional().describe('How many there are on all pages.'),
	page: z.number().optional(),
	pages: z.number().optional(),
	next_cursor: z
		.string()
		.optional()
		.describe('Pass it as cursor for the next page. Missing on the last one.'),
	previous_cursor: z.string().optional(),
});
const signUpFormsGetOutput = z.looseObject({
	activated_at: z.string().nullish(),
	distinguished_name: z.json().nullish(),
	external_id: z.json().nullish(),
	firstname: z.string().nullish(),
	last_login: z.string().nullish(),
	lastname: z.string().nullish(),
	company: z.string().nullish(),
	directory_id: z.json().nullish(),
	invitation_sent_at: z.json().nullish(),
	member_of: z.json().nullish(),
	updated_at: z.string().nullish(),
	preferred_locale_code: z.json().nullish(),
	created_at: z.string().nullish(),
	userprincipalname: z.json().nullish(),
	trusted_idp_id: z.json().nullish(),
	comment: z.string().nullish(),
	title: z.string().nullish(),
	role_ids: z.array(reference).nullish(),
	department: z.string().nullish(),
	id: reference.nullish(),
	custom_attributes: z
		.looseObject({
			employeenumber: z.json().nullish(),
			food: z.string().nullish(),
		})
		.nullish(),
	invalid_login_attempts: numeric.nullish(),
	manager_user_id: z.json().nullish(),
	locked_until: z.string().nullish(),
	username: z.string().nullish(),
	manager_ad_id: z.json().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	state: numeric.nullish(),
	group_id: z.json().nullish(),
	password_changed_at: z.string().nullish(),
	status: numeric.nullish(),
	samaccountname: z.json().nullish(),
});
const signUpFormsCreateOutput = z.looseObject({
	created_at: z.string().nullish(),
	url: z.string().nullish(),
	name: z.string().nullish(),
	enabled: z.boolean().nullish(),
	moderated: z.boolean().nullish(),
	default_role_id: reference.nullish(),
	default_group_id: reference.nullish(),
	helptext: z.string().nullish(),
	thankyou_message: z.string().nullish(),
	domain_whitelist: z.string().nullish(),
	domain_list_strategy: numeric.nullish(),
	email_verification_type: z.string().nullish(),
});
const signUpFormsUpdateOutput = z.looseObject({
	created_at: z.string().nullish(),
	url: z.string().nullish(),
	name: z.string().nullish(),
	enabled: z.boolean().nullish(),
	moderated: z.boolean().nullish(),
	default_role_id: reference.nullish(),
	default_group_id: reference.nullish(),
	helptext: z.string().nullish(),
	thankyou_message: z.string().nullish(),
	domain_blacklist: z.string().nullish(),
	domain_list_strategy: numeric.nullish(),
	email_verification_type: z.string().nullish(),
});
const signUpFormsDeleteOutput = z.null();
const signUpFormsAddFieldOutput = z.looseObject({
	custom_attribute_id: reference.nullish(),
});
const signUpFormsRemoveFieldOutput = z.null();
const childAccountsListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		address1: z.string().nullish(),
		address2: z.string().nullish(),
		city: z.string().nullish(),
		state: z.string().nullish(),
		zip: z.string().nullish(),
		country: z.string().nullish(),
		phone: z.string().nullish(),
		homepage: z.string().nullish(),
		notes: z.json().nullish(),
		remotetoken: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const childAccountsGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip: z.string().nullish(),
	country: z.string().nullish(),
	phone: z.string().nullish(),
	homepage: z.string().nullish(),
	notes: z.json().nullish(),
	remotetoken: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	roles: z
		.array(
			z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
		)
		.nullish(),
});
const childAccountsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	address1: z.string().nullish(),
	address2: z.json().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip: z.string().nullish(),
	country: z.string().nullish(),
	phone: z.string().nullish(),
	homepage: z.json().nullish(),
	notes: z.json().nullish(),
	remotetoken: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	api_credential: z
		.looseObject({
			client_id: reference.nullish(),
			client_secret: z.string().nullish(),
			permission: z.string().nullish(),
			display_name: z.string().nullish(),
		})
		.nullish(),
});
const accountGetRateLimitOutput = z.looseObject({
	status: z
		.looseObject({
			error: z.boolean().nullish(),
			code: numeric.nullish(),
			type: z.string().nullish(),
			message: z.string().nullish(),
		})
		.nullish(),
	data: z.record(z.string(), z.json()),
});
export const oneloginEndpointOutputSchemas: {
	'users.list': typeof usersListOutput;
	'users.get': typeof usersGetOutput;
	'users.create': typeof usersCreateOutput;
	'users.update': typeof usersUpdateOutput;
	'users.delete': typeof usersDeleteOutput;
	'users.unlock': typeof usersUnlockOutput;
	'users.lock': typeof usersLockOutput;
	'users.logOut': typeof usersLogOutOutput;
	'users.logOutMany': typeof usersLogOutManyOutput;
	'users.setState': typeof usersSetStateOutput;
	'users.addRoles': typeof usersAddRolesOutput;
	'users.removeRoles': typeof usersRemoveRolesOutput;
	'users.sendInvite': typeof usersSendInviteOutput;
	'users.listApps': typeof usersListAppsOutput;
	'users.listPrivileges': typeof usersListPrivilegesOutput;
	'users.listEffectivePrivileges': typeof usersListEffectivePrivilegesOutput;
	'users.listCustomAttributes': typeof usersListCustomAttributesOutput;
	'users.getCustomAttribute': typeof usersGetCustomAttributeOutput;
	'users.createCustomAttribute': typeof usersCreateCustomAttributeOutput;
	'users.updateCustomAttribute': typeof usersUpdateCustomAttributeOutput;
	'users.deleteCustomAttribute': typeof usersDeleteCustomAttributeOutput;
	'groups.list': typeof groupsListOutput;
	'groups.get': typeof groupsGetOutput;
	'groups.create': typeof groupsCreateOutput;
	'groups.update': typeof groupsUpdateOutput;
	'groups.delete': typeof groupsDeleteOutput;
	'roles.list': typeof rolesListOutput;
	'roles.get': typeof rolesGetOutput;
	'roles.create': typeof rolesCreateOutput;
	'roles.rename': typeof rolesRenameOutput;
	'roles.delete': typeof rolesDeleteOutput;
	'roles.listApps': typeof rolesListAppsOutput;
	'roles.setApps': typeof rolesSetAppsOutput;
	'roles.listUsers': typeof rolesListUsersOutput;
	'roles.addUsers': typeof rolesAddUsersOutput;
	'roles.removeUsers': typeof rolesRemoveUsersOutput;
	'roles.listAdmins': typeof rolesListAdminsOutput;
	'roles.addAdmins': typeof rolesAddAdminsOutput;
	'roles.removeAdmins': typeof rolesRemoveAdminsOutput;
	'apps.list': typeof appsListOutput;
	'apps.get': typeof appsGetOutput;
	'apps.create': typeof appsCreateOutput;
	'apps.update': typeof appsUpdateOutput;
	'apps.delete': typeof appsDeleteOutput;
	'apps.deleteParameter': typeof appsDeleteParameterOutput;
	'apps.listUsers': typeof appsListUsersOutput;
	'connectors.list': typeof connectorsListOutput;
	'appRules.list': typeof appRulesListOutput;
	'appRules.get': typeof appRulesGetOutput;
	'appRules.create': typeof appRulesCreateOutput;
	'appRules.update': typeof appRulesUpdateOutput;
	'appRules.delete': typeof appRulesDeleteOutput;
	'appRules.sort': typeof appRulesSortOutput;
	'appRules.listConditions': typeof appRulesListConditionsOutput;
	'appRules.listOperators': typeof appRulesListOperatorsOutput;
	'appRules.listConditionValues': typeof appRulesListConditionValuesOutput;
	'appRules.listActions': typeof appRulesListActionsOutput;
	'appRules.listActionValues': typeof appRulesListActionValuesOutput;
	'mappings.list': typeof mappingsListOutput;
	'mappings.get': typeof mappingsGetOutput;
	'mappings.create': typeof mappingsCreateOutput;
	'mappings.update': typeof mappingsUpdateOutput;
	'mappings.delete': typeof mappingsDeleteOutput;
	'mappings.sort': typeof mappingsSortOutput;
	'mappings.listConditions': typeof mappingsListConditionsOutput;
	'mappings.listOperators': typeof mappingsListOperatorsOutput;
	'mappings.listConditionValues': typeof mappingsListConditionValuesOutput;
	'mappings.listActions': typeof mappingsListActionsOutput;
	'mappings.listActionValues': typeof mappingsListActionValuesOutput;
	'mappings.test': typeof mappingsTestOutput;
	'policies.list': typeof policiesListOutput;
	'policies.get': typeof policiesGetOutput;
	'policies.create': typeof policiesCreateOutput;
	'policies.update': typeof policiesUpdateOutput;
	'policies.setDefault': typeof policiesSetDefaultOutput;
	'policies.delete': typeof policiesDeleteOutput;
	'mfa.listFactors': typeof mfaListFactorsOutput;
	'mfa.listAvailable': typeof mfaListAvailableOutput;
	'mfa.listDevices': typeof mfaListDevicesOutput;
	'mfa.enroll': typeof mfaEnrollOutput;
	'mfa.enrollAndShow': typeof mfaEnrollAndShowOutput;
	'mfa.confirmEnrollment': typeof mfaConfirmEnrollmentOutput;
	'mfa.getEnrollment': typeof mfaGetEnrollmentOutput;
	'mfa.removeDevice': typeof mfaRemoveDeviceOutput;
	'mfa.sendChallenge': typeof mfaSendChallengeOutput;
	'mfa.checkCode': typeof mfaCheckCodeOutput;
	'mfa.getChallenge': typeof mfaGetChallengeOutput;
	'hardwareTokens.list': typeof hardwareTokensListOutput;
	'hardwareTokens.get': typeof hardwareTokensGetOutput;
	'hardwareTokens.delete': typeof hardwareTokensDeleteOutput;
	'events.list': typeof eventsListOutput;
	'events.get': typeof eventsGetOutput;
	'events.listTypes': typeof eventsListTypesOutput;
	'reports.list': typeof reportsListOutput;
	'reports.run': typeof reportsRunOutput;
	'reports.emailResult': typeof reportsEmailResultOutput;
	'riskRules.list': typeof riskRulesListOutput;
	'riskRules.get': typeof riskRulesGetOutput;
	'riskRules.create': typeof riskRulesCreateOutput;
	'riskRules.update': typeof riskRulesUpdateOutput;
	'riskRules.delete': typeof riskRulesDeleteOutput;
	'riskRules.getScores': typeof riskRulesGetScoresOutput;
	'privileges.list': typeof privilegesListOutput;
	'privileges.get': typeof privilegesGetOutput;
	'privileges.create': typeof privilegesCreateOutput;
	'privileges.update': typeof privilegesUpdateOutput;
	'privileges.delete': typeof privilegesDeleteOutput;
	'privileges.listRoles': typeof privilegesListRolesOutput;
	'privileges.addRoles': typeof privilegesAddRolesOutput;
	'privileges.removeRole': typeof privilegesRemoveRoleOutput;
	'privileges.listUsers': typeof privilegesListUsersOutput;
	'privileges.addUsers': typeof privilegesAddUsersOutput;
	'privileges.removeUser': typeof privilegesRemoveUserOutput;
	'hooks.list': typeof hooksListOutput;
	'hooks.get': typeof hooksGetOutput;
	'hooks.create': typeof hooksCreateOutput;
	'hooks.update': typeof hooksUpdateOutput;
	'hooks.delete': typeof hooksDeleteOutput;
	'hooks.listVariables': typeof hooksListVariablesOutput;
	'hooks.createVariable': typeof hooksCreateVariableOutput;
	'hooks.setVariable': typeof hooksSetVariableOutput;
	'hooks.deleteVariable': typeof hooksDeleteVariableOutput;
	'authServers.list': typeof authServersListOutput;
	'authServers.get': typeof authServersGetOutput;
	'authServers.create': typeof authServersCreateOutput;
	'authServers.update': typeof authServersUpdateOutput;
	'authServers.delete': typeof authServersDeleteOutput;
	'authServers.listScopes': typeof authServersListScopesOutput;
	'authServers.addScope': typeof authServersAddScopeOutput;
	'authServers.updateScope': typeof authServersUpdateScopeOutput;
	'authServers.deleteScope': typeof authServersDeleteScopeOutput;
	'authServers.listClaims': typeof authServersListClaimsOutput;
	'authServers.addClaim': typeof authServersAddClaimOutput;
	'authServers.updateClaim': typeof authServersUpdateClaimOutput;
	'authServers.deleteClaim': typeof authServersDeleteClaimOutput;
	'authServers.listClients': typeof authServersListClientsOutput;
	'authServers.addClient': typeof authServersAddClientOutput;
	'authServers.updateClient': typeof authServersUpdateClientOutput;
	'authServers.removeClient': typeof authServersRemoveClientOutput;
	'brands.list': typeof brandsListOutput;
	'brands.get': typeof brandsGetOutput;
	'brands.create': typeof brandsCreateOutput;
	'brands.update': typeof brandsUpdateOutput;
	'brands.delete': typeof brandsDeleteOutput;
	'brands.listApps': typeof brandsListAppsOutput;
	'messageTemplates.list': typeof messageTemplatesListOutput;
	'messageTemplates.get': typeof messageTemplatesGetOutput;
	'messageTemplates.create': typeof messageTemplatesCreateOutput;
	'messageTemplates.update': typeof messageTemplatesUpdateOutput;
	'messageTemplates.delete': typeof messageTemplatesDeleteOutput;
	'signUpForms.list': typeof signUpFormsListOutput;
	'signUpForms.get': typeof signUpFormsGetOutput;
	'signUpForms.create': typeof signUpFormsCreateOutput;
	'signUpForms.update': typeof signUpFormsUpdateOutput;
	'signUpForms.delete': typeof signUpFormsDeleteOutput;
	'signUpForms.addField': typeof signUpFormsAddFieldOutput;
	'signUpForms.removeField': typeof signUpFormsRemoveFieldOutput;
	'childAccounts.list': typeof childAccountsListOutput;
	'childAccounts.get': typeof childAccountsGetOutput;
	'childAccounts.update': typeof childAccountsUpdateOutput;
	'account.getRateLimit': typeof accountGetRateLimitOutput;
} = {
	'users.list': usersListOutput,
	'users.get': usersGetOutput,
	'users.create': usersCreateOutput,
	'users.update': usersUpdateOutput,
	'users.delete': usersDeleteOutput,
	'users.unlock': usersUnlockOutput,
	'users.lock': usersLockOutput,
	'users.logOut': usersLogOutOutput,
	'users.logOutMany': usersLogOutManyOutput,
	'users.setState': usersSetStateOutput,
	'users.addRoles': usersAddRolesOutput,
	'users.removeRoles': usersRemoveRolesOutput,
	'users.sendInvite': usersSendInviteOutput,
	'users.listApps': usersListAppsOutput,
	'users.listPrivileges': usersListPrivilegesOutput,
	'users.listEffectivePrivileges': usersListEffectivePrivilegesOutput,
	'users.listCustomAttributes': usersListCustomAttributesOutput,
	'users.getCustomAttribute': usersGetCustomAttributeOutput,
	'users.createCustomAttribute': usersCreateCustomAttributeOutput,
	'users.updateCustomAttribute': usersUpdateCustomAttributeOutput,
	'users.deleteCustomAttribute': usersDeleteCustomAttributeOutput,
	'groups.list': groupsListOutput,
	'groups.get': groupsGetOutput,
	'groups.create': groupsCreateOutput,
	'groups.update': groupsUpdateOutput,
	'groups.delete': groupsDeleteOutput,
	'roles.list': rolesListOutput,
	'roles.get': rolesGetOutput,
	'roles.create': rolesCreateOutput,
	'roles.rename': rolesRenameOutput,
	'roles.delete': rolesDeleteOutput,
	'roles.listApps': rolesListAppsOutput,
	'roles.setApps': rolesSetAppsOutput,
	'roles.listUsers': rolesListUsersOutput,
	'roles.addUsers': rolesAddUsersOutput,
	'roles.removeUsers': rolesRemoveUsersOutput,
	'roles.listAdmins': rolesListAdminsOutput,
	'roles.addAdmins': rolesAddAdminsOutput,
	'roles.removeAdmins': rolesRemoveAdminsOutput,
	'apps.list': appsListOutput,
	'apps.get': appsGetOutput,
	'apps.create': appsCreateOutput,
	'apps.update': appsUpdateOutput,
	'apps.delete': appsDeleteOutput,
	'apps.deleteParameter': appsDeleteParameterOutput,
	'apps.listUsers': appsListUsersOutput,
	'connectors.list': connectorsListOutput,
	'appRules.list': appRulesListOutput,
	'appRules.get': appRulesGetOutput,
	'appRules.create': appRulesCreateOutput,
	'appRules.update': appRulesUpdateOutput,
	'appRules.delete': appRulesDeleteOutput,
	'appRules.sort': appRulesSortOutput,
	'appRules.listConditions': appRulesListConditionsOutput,
	'appRules.listOperators': appRulesListOperatorsOutput,
	'appRules.listConditionValues': appRulesListConditionValuesOutput,
	'appRules.listActions': appRulesListActionsOutput,
	'appRules.listActionValues': appRulesListActionValuesOutput,
	'mappings.list': mappingsListOutput,
	'mappings.get': mappingsGetOutput,
	'mappings.create': mappingsCreateOutput,
	'mappings.update': mappingsUpdateOutput,
	'mappings.delete': mappingsDeleteOutput,
	'mappings.sort': mappingsSortOutput,
	'mappings.listConditions': mappingsListConditionsOutput,
	'mappings.listOperators': mappingsListOperatorsOutput,
	'mappings.listConditionValues': mappingsListConditionValuesOutput,
	'mappings.listActions': mappingsListActionsOutput,
	'mappings.listActionValues': mappingsListActionValuesOutput,
	'mappings.test': mappingsTestOutput,
	'policies.list': policiesListOutput,
	'policies.get': policiesGetOutput,
	'policies.create': policiesCreateOutput,
	'policies.update': policiesUpdateOutput,
	'policies.setDefault': policiesSetDefaultOutput,
	'policies.delete': policiesDeleteOutput,
	'mfa.listFactors': mfaListFactorsOutput,
	'mfa.listAvailable': mfaListAvailableOutput,
	'mfa.listDevices': mfaListDevicesOutput,
	'mfa.enroll': mfaEnrollOutput,
	'mfa.enrollAndShow': mfaEnrollAndShowOutput,
	'mfa.confirmEnrollment': mfaConfirmEnrollmentOutput,
	'mfa.getEnrollment': mfaGetEnrollmentOutput,
	'mfa.removeDevice': mfaRemoveDeviceOutput,
	'mfa.sendChallenge': mfaSendChallengeOutput,
	'mfa.checkCode': mfaCheckCodeOutput,
	'mfa.getChallenge': mfaGetChallengeOutput,
	'hardwareTokens.list': hardwareTokensListOutput,
	'hardwareTokens.get': hardwareTokensGetOutput,
	'hardwareTokens.delete': hardwareTokensDeleteOutput,
	'events.list': eventsListOutput,
	'events.get': eventsGetOutput,
	'events.listTypes': eventsListTypesOutput,
	'reports.list': reportsListOutput,
	'reports.run': reportsRunOutput,
	'reports.emailResult': reportsEmailResultOutput,
	'riskRules.list': riskRulesListOutput,
	'riskRules.get': riskRulesGetOutput,
	'riskRules.create': riskRulesCreateOutput,
	'riskRules.update': riskRulesUpdateOutput,
	'riskRules.delete': riskRulesDeleteOutput,
	'riskRules.getScores': riskRulesGetScoresOutput,
	'privileges.list': privilegesListOutput,
	'privileges.get': privilegesGetOutput,
	'privileges.create': privilegesCreateOutput,
	'privileges.update': privilegesUpdateOutput,
	'privileges.delete': privilegesDeleteOutput,
	'privileges.listRoles': privilegesListRolesOutput,
	'privileges.addRoles': privilegesAddRolesOutput,
	'privileges.removeRole': privilegesRemoveRoleOutput,
	'privileges.listUsers': privilegesListUsersOutput,
	'privileges.addUsers': privilegesAddUsersOutput,
	'privileges.removeUser': privilegesRemoveUserOutput,
	'hooks.list': hooksListOutput,
	'hooks.get': hooksGetOutput,
	'hooks.create': hooksCreateOutput,
	'hooks.update': hooksUpdateOutput,
	'hooks.delete': hooksDeleteOutput,
	'hooks.listVariables': hooksListVariablesOutput,
	'hooks.createVariable': hooksCreateVariableOutput,
	'hooks.setVariable': hooksSetVariableOutput,
	'hooks.deleteVariable': hooksDeleteVariableOutput,
	'authServers.list': authServersListOutput,
	'authServers.get': authServersGetOutput,
	'authServers.create': authServersCreateOutput,
	'authServers.update': authServersUpdateOutput,
	'authServers.delete': authServersDeleteOutput,
	'authServers.listScopes': authServersListScopesOutput,
	'authServers.addScope': authServersAddScopeOutput,
	'authServers.updateScope': authServersUpdateScopeOutput,
	'authServers.deleteScope': authServersDeleteScopeOutput,
	'authServers.listClaims': authServersListClaimsOutput,
	'authServers.addClaim': authServersAddClaimOutput,
	'authServers.updateClaim': authServersUpdateClaimOutput,
	'authServers.deleteClaim': authServersDeleteClaimOutput,
	'authServers.listClients': authServersListClientsOutput,
	'authServers.addClient': authServersAddClientOutput,
	'authServers.updateClient': authServersUpdateClientOutput,
	'authServers.removeClient': authServersRemoveClientOutput,
	'brands.list': brandsListOutput,
	'brands.get': brandsGetOutput,
	'brands.create': brandsCreateOutput,
	'brands.update': brandsUpdateOutput,
	'brands.delete': brandsDeleteOutput,
	'brands.listApps': brandsListAppsOutput,
	'messageTemplates.list': messageTemplatesListOutput,
	'messageTemplates.get': messageTemplatesGetOutput,
	'messageTemplates.create': messageTemplatesCreateOutput,
	'messageTemplates.update': messageTemplatesUpdateOutput,
	'messageTemplates.delete': messageTemplatesDeleteOutput,
	'signUpForms.list': signUpFormsListOutput,
	'signUpForms.get': signUpFormsGetOutput,
	'signUpForms.create': signUpFormsCreateOutput,
	'signUpForms.update': signUpFormsUpdateOutput,
	'signUpForms.delete': signUpFormsDeleteOutput,
	'signUpForms.addField': signUpFormsAddFieldOutput,
	'signUpForms.removeField': signUpFormsRemoveFieldOutput,
	'childAccounts.list': childAccountsListOutput,
	'childAccounts.get': childAccountsGetOutput,
	'childAccounts.update': childAccountsUpdateOutput,
	'account.getRateLimit': accountGetRateLimitOutput,
};
