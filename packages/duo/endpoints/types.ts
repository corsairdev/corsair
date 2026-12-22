// Contracts from https://duo.com/docs/adminapi
import { z } from 'zod';

const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine(
		(s) => s !== '.' && s !== '..' && !/[\\/\u0000-\u001f\u007f]/.test(s),
	);
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);
const record = z.looseObject({
	user_id: z.string().nullish(),
	group_id: z.string().nullish(),
	phone_id: z.string().nullish(),
	admin_id: z.string().nullish(),
	name: z.string().nullish(),
	username: z.string().nullish(),
	status: z.string().nullish(),
});
const metadata = z
	.looseObject({
		next_offset: numeric.nullish(),
		total_objects: numeric.nullish(),
	})
	.nullish();
const success = z.looseObject({
	stat: z.literal('OK'),
	response: z.union([
		z.string(),
		z.record(z.string(), z.unknown()),
		z.array(z.record(z.string(), z.unknown())),
	]),
	metadata: z.record(z.string(), z.unknown()).nullish(),
});

const ssoSettings = z.looseObject({
	saml_config: z
		.looseObject({
			acs_urls: z
				.array(
					z.looseObject({
						url: z.url(),
						binding: z.string().optional(),
						index: z.number().int().nonnegative().optional(),
						isDefault: z.boolean().optional(),
					}),
				)
				.optional(),
			entity_id: z.string().optional(),
			nameid_attribute: z.string().optional(),
			nameid_format: z.string().optional(),
			sign_assertion: z.boolean().optional(),
			sign_response: z.boolean().optional(),
		})
		.optional(),
	oidc_config: z
		.looseObject({
			grant_types: z
				.looseObject({
					authorization_code: z
						.looseObject({
							access_token_lifespan: z.number().int().optional(),
							allow_pkce_only: z.boolean().optional(),
						})
						.optional(),
					refresh_token: z.record(z.string(), z.unknown()).optional(),
				})
				.optional(),
			redirect_uris: z.array(z.string()).optional(),
		})
		.optional(),
	oauth_config: z
		.looseObject({
			clients: z.array(z.record(z.string(), z.unknown())).optional(),
		})
		.optional(),
});
const groupAssignments = z.looseObject({
	apply_user_group_list: z.array(pathId).optional(),
	replace_user_group_list: z.array(pathId).optional(),
	unassign_user_group_list: z.array(pathId).optional(),
	user_group_apply_order: z.enum(['top', 'bottom', 'existing']).optional(),
});
const appGroups = z.array(
	z.looseObject({
		app_integration_key: pathId,
		group_id_list: z.array(pathId),
	}),
);
const appGroupAssignments = z.looseObject({
	apply_group_policies_list: appGroups.optional(),
	replace_group_policies_list: appGroups.optional(),
	unassign_group_policies_list: appGroups.optional(),
	group_policy_apply_order: z.enum(['top', 'bottom', 'existing']).optional(),
});
const apps = z.array(
	z.union([
		pathId,
		z.looseObject({ app_integration_key: pathId }),
		z.looseObject({ integration_key: pathId }),
	]),
);
const appAssignments = z.looseObject({
	affect_all_apps: z
		.enum(['inactive', 'replace-policy', 'apply-policy', 'unassign-policy'])
		.optional(),
	apply_list: apps.optional(),
	replace_list: apps.optional(),
	unassign_list: apps.optional(),
});

export const duoEndpointInputSchemas = {
	'users.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		user_id_list: z.string().min(1).optional(),
		username_list: z.string().min(1).optional(),
		username: z.string().min(1).optional(),
		email: z.string().min(1).optional(),
	}),
	'users.get': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'users.listGroups': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'users.listPhones': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'groups.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		group_id_list: z.string().min(1).optional(),
	}),
	'groups.get': z.strictObject({
		group_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'groups.listUsers': z.strictObject({
		group_id: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'phones.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		number: z.string().min(1).optional(),
		extension: z.string().optional(),
	}),
	'phones.get': z.strictObject({
		phone_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'endpoints.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'endpoints.get': z.strictObject({ epkey: pathId }),
	'registeredDevices.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'registeredDevices.listBlocked': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'admins.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'admins.get': z.strictObject({
		admin_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'admins.getAllowedAuthMethods': z.strictObject({}),
	'administrativeUnits.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		admin_id: z.string().min(1).optional(),
		group_id: z.string().min(1).optional(),
		integration_key: z.string().min(1).optional(),
	}),
	'administrativeUnits.get': z.strictObject({
		admin_unit_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'info.getSummary': z.strictObject({}),
	'info.getDashboardSummary': z.strictObject({
		maxtime: z.number().int().nonnegative().optional(),
		mintime: z.number().int().nonnegative().optional(),
	}),
	'info.getTelephonyCreditsUsed': z.strictObject({
		maxtime: z.number().int().nonnegative().optional(),
		mintime: z.number().int().nonnegative().optional(),
	}),
	'registeredDevices.getBlocked': z.strictObject({ compkey: pathId }),
	'users.create': z.strictObject({
		body: z.looseObject({
			username: z.string(),
			aliases: z.record(z.string(), z.unknown()).optional(),
			date_of_birth: z.string().optional(),
			email: z.string().optional(),
			enable_auto_prompt: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			firstname: z.string().optional(),
			lastname: z.string().optional(),
			notes: z.string().optional(),
			realname: z.string().optional(),
			status: z.string().optional(),
		}),
	}),
	'users.restoreMany': z.strictObject({
		body: z.looseObject({ user_id_list: z.array(pathId).min(1) }),
	}),
	'users.trashMany': z.strictObject({
		body: z.looseObject({ user_id_list: z.array(pathId).min(1) }),
	}),
	'users.update': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			aliases: z.record(z.string(), z.unknown()).optional(),
			date_of_birth: z.string().optional(),
			email: z.string().optional(),
			enable_auto_prompt: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			firstname: z.string().optional(),
			lastname: z.string().optional(),
			notes: z.string().optional(),
			realname: z.string().optional(),
			status: z.string().optional(),
			username: z.string().optional(),
		}),
	}),
	'users.remove': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'users.enroll': z.strictObject({
		body: z.looseObject({
			username: z.string(),
			email: z.string(),
			valid_secs: z.number().int().nonnegative().optional(),
		}),
	}),
	'users.joinGroup': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({ group_id: z.string() }),
	}),
	'users.removeGroups': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
		group_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'users.assignPhone': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({ phone_id: z.string() }),
	}),
	'users.removePhones': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
		phone_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'users.listTokens': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'users.assignToken': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({ token_id: z.string() }),
	}),
	'users.removeTokens': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
		token_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'users.listWebAuthnCredentials': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'users.listDesktopAuthenticators': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'users.listDirectorySyncs': z.strictObject({}),
	'users.syncUser': z.strictObject({
		directory_key: pathId,
		body: z.looseObject({ username: z.string() }),
	}),
	'groups.create': z.strictObject({
		body: z.looseObject({
			name: z.string(),
			desc: z.string().optional(),
			push_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			sms_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			voice_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			mobile_otp_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			status: z.string().optional(),
		}),
	}),
	'groups.update': z.strictObject({
		group_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			name: z.string().optional(),
			desc: z.string().optional(),
			push_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			sms_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			voice_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			mobile_otp_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			status: z.string().optional(),
		}),
	}),
	'groups.remove': z.strictObject({
		group_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'identityVerification.getStatus': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'identityVerification.cancel': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({ inquiry_id: z.string() }),
	}),
	'phones.create': z.strictObject({
		body: z.looseObject({
			number: z.string().optional(),
			name: z.string().optional(),
			extension: z.string().optional(),
			type: z.string().optional(),
			platform: z.string().optional(),
			predelay: z.string().optional(),
			postdelay: z.string().optional(),
		}),
	}),
	'phones.update': z.strictObject({
		phone_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			number: z.string().optional(),
			name: z.string().optional(),
			extension: z.string().optional(),
			type: z.string().optional(),
			platform: z.string().optional(),
			predelay: z.string().optional(),
			postdelay: z.string().optional(),
		}),
	}),
	'phones.setQuarantineStatus': z.strictObject({
		phone_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			quarantine_status: z.enum(['true', 'false']),
			quarantine_status_reason: z.string().max(1024).optional(),
		}),
	}),
	'phones.remove': z.strictObject({
		phone_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'phones.sendSmsActivation': z.strictObject({
		phone_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			valid_secs: z.number().int().nonnegative().optional(),
			install: z.union([z.boolean(), z.literal(0), z.literal(1)]).optional(),
			installation_msg: z.string().optional(),
			activation_msg: z.string().optional(),
		}),
	}),
	'phones.sendSmsInstallation': z.strictObject({
		phone_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({ installation_msg: z.string().optional() }),
	}),
	'tokens.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		type: z.string().min(1).optional(),
		serial: z.string().min(1).optional(),
	}),
	'tokens.create': z.strictObject({
		body: z.looseObject({
			type: z.string(),
			serial: z.string(),
			counter: z.number().int().nonnegative().optional(),
			secret: z.string().min(1).optional(),
			aes_key: z.string().min(1).optional(),
			private_id: z.string().min(1).optional(),
		}),
	}),
	'tokens.get': z.strictObject({
		token_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'tokens.remove': z.strictObject({
		token_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'desktopAuthenticators.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'desktopAuthenticators.get': z.strictObject({ dakey: pathId }),
	'desktopAuthenticators.remove': z.strictObject({ dakey: pathId }),
	'desktopAuthenticators.listSharedDeviceAuth': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'desktopAuthenticators.getSharedDeviceAuth': z.strictObject({
		shared_device_key: pathId,
	}),
	'desktopAuthenticators.createSharedDeviceAuth': z.strictObject({
		body: z.looseObject({
			group_id_list: z.array(pathId).min(1),
			trusted_endpoint_integration_id_list: z.array(pathId).min(1),
			active: z.string().optional(),
			name: z.string().optional(),
		}),
	}),
	'desktopAuthenticators.updateSharedDeviceAuth': z.strictObject({
		shared_device_key: pathId,
		body: z.looseObject({
			active: z.string().optional(),
			group_id_list: z.array(pathId).min(1).optional(),
			name: z.string().optional(),
			trusted_endpoint_integration_id_list: z.array(pathId).min(1).optional(),
		}),
	}),
	'desktopAuthenticators.removeSharedDeviceAuth': z.strictObject({
		shared_device_key: pathId,
	}),
	'integrations.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		NO_USERS: z.string().min(1).optional(),
	}),
	'integrations.create': z.strictObject({
		body: z.looseObject({
			name: z.string(),
			type: z.string(),
			adminapi_admins: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_admins_read: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_allow_to_set_permissions: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_identity_verification_read: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_identity_verification_write: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_info: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_integrations: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_read_log: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_read_resource: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_settings: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_write_resource: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			enroll_policy: z.string().optional(),
			greeting: z.string().optional(),
			groups_allowed: z.array(pathId).min(1).optional(),
			ip_whitelist: z.string().optional(),
			ip_whitelist_enroll_policy: z.string().optional(),
			networks_for_api_access: z.string().optional(),
			notes: z.string().optional(),
			self_service_allowed: z.string().optional(),
			sso: ssoSettings.optional(),
			trusted_device_days: z.string().optional(),
			user_access: z.string().optional(),
			username_normalization_policy: z.string().optional(),
			adminapi_subaccount_accounts: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_subaccount_accounts_read: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_subaccount_admins: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_subaccount_admins_read: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_subaccount_allow_to_set_permissions: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_subaccount_identity_verification_read: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_subaccount_identity_verification_write: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_subaccount_info: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_subaccount_integrations: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_subaccount_read_log: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_subaccount_read_resource: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_subaccount_settings: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_subaccount_settings_read: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_subaccount_user_limits: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_subaccount_user_limits_read: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_subaccount_write_resource: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
		}),
	}),
	'integrations.get': z.strictObject({ integration_key: pathId }),
	'integrations.update': z.strictObject({
		integration_key: pathId,
		body: z.looseObject({
			adminapi_admins: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_admins_read: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_allow_to_set_permissions: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_identity_verification_read: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_identity_verification_write: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_info: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_integrations: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_read_log: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_read_resource: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_settings: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_write_resource: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			trusted_device_days: z.string().optional(),
			enroll_policy: z.string().optional(),
			greeting: z.string().optional(),
			groups_allowed: z.array(pathId).min(1).optional(),
			ip_whitelist: z.string().optional(),
			ip_whitelist_enroll_policy: z.string().optional(),
			name: z.string().optional(),
			networks_for_api_access: z.string().optional(),
			notes: z.string().optional(),
			policy_key: z.string().optional(),
			prompt_v4_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			self_service_allowed: z.string().optional(),
			sso: ssoSettings.optional(),
			user_access: z.string().optional(),
			adminapi_subaccount_identity_verification_read: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			adminapi_subaccount_identity_verification_write: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
		}),
	}),
	'integrations.remove': z.strictObject({ integration_key: pathId }),
	'policies.getSummary': z.strictObject({}),
	'policies.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'policies.get': z.strictObject({ policy_key: pathId }),
	'policies.getGlobal': z.strictObject({}),
	'policies.calculate': z.strictObject({
		user_id: z.string().min(1),
		integration_key: z.string().min(1),
	}),
	'policies.copy': z.strictObject({
		body: z.looseObject({
			policy_key: z.string(),
			new_policy_names_list: z.array(pathId).min(1).optional(),
		}),
	}),
	'policies.create': z.strictObject({
		body: z.looseObject({
			policy_name: z.string(),
			apply_to_apps: appAssignments.optional(),
			apply_to_groups_in_apps: appGroupAssignments.optional(),
			apply_to_user_groups: groupAssignments.optional(),
			sections: z.record(z.string(), z.unknown()).optional(),
		}),
	}),
	'policies.updateMany': z.strictObject({
		body: z.strictObject({
			policies_to_update: z
				.strictObject({
					edit_all_policies: z.boolean().optional(),
					edit_list: z.array(pathId).min(1).optional(),
				})
				.refine((v) => v.edit_all_policies || v.edit_list !== undefined),
			policy_changes: z
				.looseObject({
					sections: z.record(z.string(), z.unknown()).optional(),
					sections_to_delete: z.array(z.string().min(1)).optional(),
				})
				.refine(
					(v) =>
						v.sections !== undefined || Boolean(v.sections_to_delete?.length),
				),
		}),
	}),
	'policies.update': z.strictObject({
		policy_key: pathId,
		body: z.looseObject({
			apply_to_apps: appAssignments.optional(),
			apply_to_groups_in_apps: appGroupAssignments.optional(),
			apply_to_user_groups: groupAssignments.optional(),
			policy_name: z.string().optional(),
			sections: z.record(z.string(), z.unknown()).optional(),
			sections_to_delete: z.array(z.string().min(1)).optional(),
		}),
	}),
	'policies.remove': z.strictObject({ policy_key: pathId }),
	'agentClasses.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		include_deleted: z.string().min(1).optional(),
		query: z.string().min(1).optional(),
		registration_state: z.string().min(1).optional(),
	}),
	'agentClasses.get': z.strictObject({ agent_class_key: pathId }),
	'agentInstances.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		include_deleted: z.string().min(1).optional(),
		query: z.string().min(1).optional(),
		registration_state: z.string().min(1).optional(),
	}),
	'agentClasses.listAgentInstances': z.strictObject({
		agent_class_key: pathId,
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		query: z.string().min(1).optional(),
		registration_state: z.string().min(1).optional(),
	}),
	'agentClientInstances.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		include_deleted: z.string().min(1).optional(),
		query: z.string().min(1).optional(),
		registration_state: z.string().min(1).optional(),
	}),
	'agentClasses.listAgentClientInstances': z.strictObject({
		agent_class_key: pathId,
		agent_instance_key: pathId,
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		registration_state: z.string().min(1).optional(),
	}),
	'agentClientInstances.get': z.strictObject({
		agent_client_instance_key: pathId,
	}),
	'registeredDevices.remove': z.strictObject({ compkey: pathId }),
	'registeredDevices.get': z.strictObject({ compkey: pathId }),
	'registeredDevices.block': z.strictObject({
		body: z.looseObject({ registered_device_key_list: z.array(pathId).min(1) }),
	}),
	'registeredDevices.unblockMany': z.strictObject({
		registered_device_key_list: z.string().min(1),
	}),
	'registeredDevices.unblock': z.strictObject({ compkey: pathId }),
	'nonHumanIdentities.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		client_ids: z.string().min(1).optional(),
		client_names: z.string().min(1).optional(),
		created_by_aakeys: z.string().min(1).optional(),
		created_by_ukeys: z.string().min(1).optional(),
		ikeys: z.string().min(1).optional(),
		nhi_keys: z.string().min(1).optional(),
	}),
	'nonHumanIdentities.get': z.strictObject({ nhi_key: pathId }),
	'passport.getConfig': z.strictObject({}),
	'passport.updateConfig': z.strictObject({
		body: z.strictObject({
			enabled_status: z.enum(['disabled', 'enabled', 'enabled-for-groups']),
			enabled_groups: z.array(
				z.strictObject({ group_id: pathId, group_name: z.string().min(1) }),
			),
			custom_supported_browsers: z.strictObject({
				macos: z.array(z.strictObject({ team_id: pathId })),
				windows: z.array(z.strictObject({ common_name: z.string().min(1) })),
			}),
		}),
	}),
	'admins.create': z.strictObject({
		body: z.looseObject({
			email: z.string(),
			name: z.string(),
			phone: z.string().optional(),
			role: z.string().optional(),
			role_id: z.string().optional(),
			restricted_by_admin_units: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			send_email: z.union([z.boolean(), z.literal(0), z.literal(1)]).optional(),
			subaccount_role: z.string().optional(),
			subaccount_role_id: z.string().optional(),
			token_id: z.string().optional(),
			valid_days: z.number().int().nonnegative().optional(),
		}),
	}),
	'admins.update': z.strictObject({
		admin_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			name: z.string().optional(),
			phone: z.string().optional(),
			role: z.string().optional(),
			role_id: z.string().optional(),
			restricted_by_admin_units: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			status: z.string().optional(),
			subaccount_role: z.string().optional(),
			subaccount_role_id: z.string().optional(),
			token_id: z.string().optional(),
		}),
	}),
	'admins.remove': z.strictObject({
		admin_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'admins.reset': z.strictObject({
		admin_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({}),
	}),
	'admins.clearInactivity': z.strictObject({
		admin_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({}),
	}),
	'admins.sendActivationEmail': z.strictObject({
		admin_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({}),
	}),
	'admins.invite': z.strictObject({
		body: z.strictObject({
			email: z.string().min(1),
			admin_name: z.string().optional(),
			admin_role: z.string().optional(),
			admin_role_id: pathId.optional(),
			valid_days: z.number().int().min(1).max(31).optional(),
			send_email: z.literal(1).default(1),
		}),
	}),
	'admins.listActivations': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'admins.revokeInvitation': z.strictObject({
		admin_activation_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'admins.syncAdmin': z.strictObject({
		directory_key: pathId,
		body: z.looseObject({ email: z.string() }),
	}),
	'admins.setAllowedAuthMethods': z.strictObject({
		body: z.looseObject({
			hardware_token_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			mobile_otp_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			push_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			sms_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			verified_push_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			verified_push_length: z.string().optional(),
			voice_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			webauthn_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			yubikey_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
		}),
	}),
	'adminRoles.list': z.strictObject({}),
	'adminRoles.get': z.strictObject({
		role_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'administrativeUnits.create': z.strictObject({
		body: z.looseObject({
			name: z.string(),
			description: z.string(),
			restrict_by_groups: z.string(),
			restrict_by_integrations: z.string().optional(),
			admins: z.string().optional(),
			groups: z.string().optional(),
			integrations: z.string().optional(),
		}),
	}),
	'administrativeUnits.update': z.strictObject({
		admin_unit_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			name: z.string().optional(),
			description: z.string().optional(),
			restrict_by_groups: z.string().optional(),
			restrict_by_integrations: z.string().optional(),
			admins: z.string().optional(),
			groups: z.string().optional(),
			integrations: z.string().optional(),
		}),
	}),
	'administrativeUnits.updateAdmin': z.strictObject({
		admin_unit_id: z.union([pathId, z.number().int().nonnegative()]),
		admin_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({}),
	}),
	'administrativeUnits.removeAdmin': z.strictObject({
		admin_unit_id: z.union([pathId, z.number().int().nonnegative()]),
		admin_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'administrativeUnits.updateGroup': z.strictObject({
		admin_unit_id: z.union([pathId, z.number().int().nonnegative()]),
		group_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({}),
	}),
	'administrativeUnits.removeGroup': z.strictObject({
		admin_unit_id: z.union([pathId, z.number().int().nonnegative()]),
		group_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'administrativeUnits.updateIntegration': z.strictObject({
		admin_unit_id: z.union([pathId, z.number().int().nonnegative()]),
		integration_key: pathId,
		body: z.looseObject({}),
	}),
	'administrativeUnits.removeIntegration': z.strictObject({
		admin_unit_id: z.union([pathId, z.number().int().nonnegative()]),
		integration_key: pathId,
	}),
	'administrativeUnits.remove': z.strictObject({
		admin_unit_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'logs.getAuthentication': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		next_offset: z.string().min(1).optional(),
		sort: z.string().min(1).optional(),
		mintime: z.number().int().nonnegative(),
		maxtime: z.number().int().nonnegative(),
		applications: z.string().min(1).optional(),
		users: z.string().min(1).optional(),
		assessment: z.string().min(1).optional(),
		detections: z.string().min(1).optional(),
		event_types: z.string().min(1).optional(),
		factors: z.string().min(1).optional(),
		formatter: z.string().min(1).optional(),
		groups: z.string().min(1).optional(),
		phone_numbers: z.string().min(1).optional(),
		reasons: z.string().min(1).optional(),
		results: z.string().min(1).optional(),
		tokens: z.string().min(1).optional(),
	}),
	'logs.getAuthorization': z.strictObject({
		mintime: z.number().int().nonnegative(),
		maxtime: z.number().int().nonnegative(),
		limit: z.number().int().nonnegative().optional(),
		next_offset: z.string().min(1).optional(),
		sort: z.string().min(1).optional(),
	}),
	'logs.getActivity': z.strictObject({
		mintime: z.number().int().nonnegative(),
		maxtime: z.number().int().nonnegative(),
		limit: z.number().int().nonnegative().optional(),
		next_offset: z.string().min(1).optional(),
		sort: z.string().min(1).optional(),
	}),
	'logs.getAdministrator': z.strictObject({
		mintime: z.number().int().nonnegative().optional(),
	}),
	'logs.getTelephony': z.strictObject({
		mintime: z.number().int().nonnegative(),
		maxtime: z.number().int().nonnegative(),
		limit: z.number().int().nonnegative().optional(),
		next_offset: z.string().min(1).optional(),
		sort: z.string().min(1).optional(),
		user: z.string().min(1).optional(),
	}),
	'logs.getOfflineEnrollment': z.strictObject({
		mintime: z.number().int().nonnegative().optional(),
	}),
	'trustMonitor.listEvents': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		mintime: z.number().int().nonnegative(),
		maxtime: z.number().int().nonnegative(),
		formatter: z.string().min(1).optional(),
		type: z.string().min(1).optional(),
	}),
	'settings.get': z.strictObject({
		helpdesk_bypass: z.string().min(1).optional(),
		helpdesk_bypass_expiration: z.string().min(1).optional(),
		helpdesk_can_send_enroll_email: z.string().min(1).optional(),
		helpdesk_clear_step_up: z.string().min(1).optional(),
		user_managers_can_put_users_in_bypass: z.string().min(1).optional(),
	}),
	'settings.update': z.strictObject({
		body: z.looseObject({
			caller_id: z.string().optional(),
			duo_mobile_otp_type: z.string().optional(),
			email_activity_notification_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			enrollment_universal_prompt_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			fraud_email: z.string().optional(),
			fraud_email_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			global_ssp_policy_enforced: z.string().optional(),
			helpdesk_message: z.string().optional(),
			inactive_user_expiration: z.string().optional(),
			instant_restore_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			keypress_confirm: z.string().optional(),
			keypress_fraud: z.string().optional(),
			language: z.string().optional(),
			lockout_expire_duration: z.string().optional(),
			lockout_threshold: z.string().optional(),
			log_retention_days: z.string().optional(),
			mobile_otp_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			muted_push_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			name: z.string().optional(),
			pending_deletion_days: z.string().optional(),
			push_activity_notification_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			push_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			security_checkup_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			sms_batch: z.string().optional(),
			sms_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			sms_expiration: z.string().optional(),
			sms_message: z.string().optional(),
			sms_refresh: z.string().optional(),
			telephony_warning_min: z.string().optional(),
			timezone: z.string().optional(),
			u2f_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
			unenrolled_user_lockout_threshold: z.string().optional(),
			user_telephony_cost_max: z.string().optional(),
			voice_enabled: z
				.union([z.boolean(), z.literal(0), z.literal(1)])
				.optional(),
		}),
	}),
	'branding.get': z.strictObject({}),
	'branding.update': z.strictObject({
		body: z.looseObject({
			background_img: z.string().optional(),
			card_accent_color: z.string().optional(),
			logo: z.string().optional(),
			page_background_color: z.string().optional(),
			powered_by_duo: z.string().optional(),
			sso_custom_username_label: z.string().optional(),
		}),
	}),
	'branding.getDraft': z.strictObject({}),
	'branding.saveDraft': z.strictObject({
		body: z.looseObject({
			background_img: z.string().optional(),
			card_accent_color: z.string().optional(),
			logo: z.string().optional(),
			page_background_color: z.string().optional(),
			powered_by_duo: z.string().optional(),
			sso_custom_username_label: z.string().optional(),
			user_ids: z.array(pathId).min(1).optional(),
		}),
	}),
	'branding.updateUsers': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({}),
	}),
	'branding.removeUsers': z.strictObject({
		user_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'branding.publish': z.strictObject({ body: z.looseObject({}) }),
	'branding.getCustomMessaging': z.strictObject({}),
	'branding.setCustomMessaging': z.strictObject({
		body: z
			.strictObject({
				help_links: z.string().optional(),
				help_text: z.string().optional(),
				locale: z.string().optional(),
			})
			.refine((v) => v.help_text === undefined || !!v.locale),
	}),
	'info.getAuthenticationAttempts': z.strictObject({
		maxtime: z.number().int().nonnegative().optional(),
		mintime: z.number().int().nonnegative().optional(),
	}),
	'info.getUserAuthenticationAttempts': z.strictObject({
		maxtime: z.number().int().nonnegative().optional(),
		mintime: z.number().int().nonnegative().optional(),
	}),
	'admins.setExternalPassword': z.strictObject({
		admin_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z
			.strictObject({
				password: z.string().min(1).optional(),
				has_external_password_mgmt: z.boolean().optional(),
			})
			.refine(
				(b) =>
					b.password !== undefined ||
					b.has_external_password_mgmt !== undefined,
			),
	}),
	'admins.listExternalPasswordStatus': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'admins.getExternalPasswordStatus': z.strictObject({
		admin_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'registeredDevices.blockOne': z.strictObject({
		compkey: pathId,
		body: z.looseObject({}),
	}),
	'webauthnCredentials.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'webauthnCredentials.get': z.strictObject({ webauthnkey: pathId }),
	'webauthnCredentials.remove': z.strictObject({ webauthnkey: pathId }),
};
export const duoEndpointOutputSchemas = {
	'users.list': z.union([
		z.looseObject({
			stat: z.literal('OK'),
			response: z.array(record.extend({ user_id: z.string() })),
			metadata,
		}),
		z.strictObject({}),
	]),
	'users.get': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ user_id: z.string() }),
		metadata,
	}),
	'users.listGroups': z.union([
		z.looseObject({
			stat: z.literal('OK'),
			response: z.array(record.extend({ group_id: z.string() })),
			metadata,
		}),
		z.strictObject({}),
	]),
	'users.listPhones': z.union([
		z.looseObject({
			stat: z.literal('OK'),
			response: z.array(record.extend({ phone_id: z.string() })),
			metadata,
		}),
		z.strictObject({}),
	]),
	'groups.list': z.union([
		z.looseObject({
			stat: z.literal('OK'),
			response: z.array(record.extend({ group_id: z.string() })),
			metadata,
		}),
		z.strictObject({}),
	]),
	'groups.get': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ group_id: z.string() }),
		metadata,
	}),
	'groups.listUsers': z.union([
		z.looseObject({
			stat: z.literal('OK'),
			response: z.array(record.extend({ user_id: z.string() })),
			metadata,
		}),
		z.strictObject({}),
	]),
	'phones.list': z.union([
		z.looseObject({
			stat: z.literal('OK'),
			response: z.array(record.extend({ phone_id: z.string() })),
			metadata,
		}),
		z.strictObject({}),
	]),
	'phones.get': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ phone_id: z.string() }),
		metadata,
	}),
	'endpoints.list': z.union([
		z.looseObject({
			stat: z.literal('OK'),
			response: z.array(record.extend({ epkey: z.string() })),
			metadata,
		}),
		z.strictObject({}),
	]),
	'endpoints.get': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ epkey: z.string() }),
		metadata,
	}),
	'registeredDevices.list': z.union([
		z.looseObject({
			stat: z.literal('OK'),
			response: z.array(record.extend({ compkey: z.string() })),
			metadata,
		}),
		z.strictObject({}),
	]),
	'registeredDevices.listBlocked': z.union([
		z.looseObject({
			stat: z.literal('OK'),
			response: z.array(record.extend({ compkey: z.string() })),
			metadata,
		}),
		z.strictObject({}),
	]),
	'admins.list': z.union([
		z.looseObject({
			stat: z.literal('OK'),
			response: z.array(record.extend({ admin_id: z.string() })),
			metadata,
		}),
		z.strictObject({}),
	]),
	'admins.get': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ admin_id: z.string() }),
		metadata,
	}),
	'admins.getAllowedAuthMethods': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ push_enabled: z.boolean() }),
		metadata,
	}),
	'administrativeUnits.list': z.union([
		z.looseObject({
			stat: z.literal('OK'),
			response: z.array(record.extend({ admin_unit_id: z.string() })),
			metadata,
		}),
		z.strictObject({}),
	]),
	'administrativeUnits.get': z.looseObject({
		stat: z.literal('OK'),
		response: z.array(record.extend({ admin_unit_id: z.string() })),
		metadata,
	}),
	'info.getSummary': z.looseObject({
		stat: z.literal('OK'),
		response: z.looseObject({
			admin_count: numeric,
			edition: z.string().nullish(),
			user_count: numeric.nullish(),
		}),
		metadata,
	}),
	'info.getDashboardSummary': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ account_id: z.string() }),
		metadata,
	}),
	'info.getTelephonyCreditsUsed': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ telephony_credits_used: numeric }),
		metadata,
	}),
	'registeredDevices.getBlocked': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ compkey: z.string() }),
		metadata,
	}),
	'users.create': success,
	'users.restoreMany': success,
	'users.trashMany': success,
	'users.update': success,
	'users.remove': success,
	'users.enroll': success,
	'users.joinGroup': success,
	'users.removeGroups': success,
	'users.assignPhone': success,
	'users.removePhones': success,
	'users.listTokens': z.union([success, z.strictObject({})]),
	'users.assignToken': success,
	'users.removeTokens': success,
	'users.listWebAuthnCredentials': z.union([success, z.strictObject({})]),
	'users.listDesktopAuthenticators': z.union([success, z.strictObject({})]),
	'users.listDirectorySyncs': z.union([success, z.strictObject({})]),
	'users.syncUser': success,
	'groups.create': success,
	'groups.update': success,
	'groups.remove': success,
	'identityVerification.getStatus': success,
	'identityVerification.cancel': success,
	'phones.create': success,
	'phones.update': success,
	'phones.setQuarantineStatus': success,
	'phones.remove': success,
	'phones.sendSmsActivation': success,
	'phones.sendSmsInstallation': success,
	'tokens.list': z.union([success, z.strictObject({})]),
	'tokens.create': success,
	'tokens.get': success,
	'tokens.remove': success,
	'desktopAuthenticators.list': z.union([success, z.strictObject({})]),
	'desktopAuthenticators.get': success,
	'desktopAuthenticators.remove': success,
	'desktopAuthenticators.listSharedDeviceAuth': z.union([
		success,
		z.strictObject({}),
	]),
	'desktopAuthenticators.getSharedDeviceAuth': success,
	'desktopAuthenticators.createSharedDeviceAuth': success,
	'desktopAuthenticators.updateSharedDeviceAuth': success,
	'desktopAuthenticators.removeSharedDeviceAuth': success,
	'integrations.list': z.union([success, z.strictObject({})]),
	'integrations.create': success,
	'integrations.get': success,
	'integrations.update': success,
	'integrations.remove': success,
	'policies.getSummary': success,
	'policies.list': z.union([success, z.strictObject({})]),
	'policies.get': success,
	'policies.getGlobal': success,
	'policies.calculate': success,
	'policies.copy': success,
	'policies.create': success,
	'policies.updateMany': success,
	'policies.update': success,
	'policies.remove': success,
	'agentClasses.list': z.union([success, z.strictObject({})]),
	'agentClasses.get': success,
	'agentInstances.list': z.union([success, z.strictObject({})]),
	'agentClasses.listAgentInstances': z.union([success, z.strictObject({})]),
	'agentClientInstances.list': z.union([success, z.strictObject({})]),
	'agentClasses.listAgentClientInstances': z.union([
		success,
		z.strictObject({}),
	]),
	'agentClientInstances.get': success,
	'registeredDevices.remove': success,
	'registeredDevices.get': success,
	'registeredDevices.block': success,
	'registeredDevices.unblockMany': success,
	'registeredDevices.unblock': success,
	'nonHumanIdentities.list': z.union([success, z.strictObject({})]),
	'nonHumanIdentities.get': success,
	'passport.getConfig': success,
	'passport.updateConfig': success,
	'admins.create': success,
	'admins.update': success,
	'admins.remove': success,
	'admins.reset': success,
	'admins.clearInactivity': success,
	'admins.sendActivationEmail': success,
	'admins.invite': success,
	'admins.listActivations': z.union([success, z.strictObject({})]),
	'admins.revokeInvitation': success,
	'admins.syncAdmin': success,
	'admins.setAllowedAuthMethods': success,
	'adminRoles.list': z.union([success, z.strictObject({})]),
	'adminRoles.get': success,
	'administrativeUnits.create': success,
	'administrativeUnits.update': success,
	'administrativeUnits.updateAdmin': success,
	'administrativeUnits.removeAdmin': success,
	'administrativeUnits.updateGroup': success,
	'administrativeUnits.removeGroup': success,
	'administrativeUnits.updateIntegration': success,
	'administrativeUnits.removeIntegration': success,
	'administrativeUnits.remove': success,
	'logs.getAuthentication': success,
	'logs.getAuthorization': success,
	'logs.getActivity': success,
	'logs.getAdministrator': success,
	'logs.getTelephony': success,
	'logs.getOfflineEnrollment': success,
	'trustMonitor.listEvents': z.union([success, z.strictObject({})]),
	'settings.get': success,
	'settings.update': success,
	'branding.get': success,
	'branding.update': success,
	'branding.getDraft': success,
	'branding.saveDraft': success,
	'branding.updateUsers': success,
	'branding.removeUsers': success,
	'branding.publish': success,
	'branding.getCustomMessaging': success,
	'branding.setCustomMessaging': success,
	'info.getAuthenticationAttempts': success,
	'info.getUserAuthenticationAttempts': success,
	'admins.setExternalPassword': success,
	'admins.listExternalPasswordStatus': z.union([success, z.strictObject({})]),
	'admins.getExternalPasswordStatus': success,
	'registeredDevices.blockOne': success,
	'webauthnCredentials.list': z.union([success, z.strictObject({})]),
	'webauthnCredentials.get': success,
	'webauthnCredentials.remove': success,
};
