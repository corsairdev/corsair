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

export const duoEndpointInputSchemas = {
	'billing.edition': z.strictObject({}),
	'billing.telephonyCredits': z.strictObject({}),
	'billing.userLimit': z.strictObject({}),
	'users.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		user_id_list: z.string().min(1).optional(),
		username_list: z.string().min(1).optional(),
		username: z.string().min(1).optional(),
		email: z.string().min(1).optional(),
	}),
	'users.get': z.strictObject({ user_id: pathId }),
	'users.groups': z.strictObject({
		user_id: pathId,
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'users.phones': z.strictObject({
		user_id: pathId,
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'groups.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		group_id_list: z.string().min(1).optional(),
	}),
	'groups.get': z.strictObject({ group_id: pathId }),
	'groups.users': z.strictObject({
		group_id: pathId,
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'phones.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'phones.get': z.strictObject({ phone_id: pathId }),
	'endpoints.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'endpoints.get': z.strictObject({ epkey: pathId }),
	'registeredDevices.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'registeredDevices.blocked': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'admins.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'admins.get': z.strictObject({ admin_id: pathId }),
	'admins.allowedAuthMethods': z.strictObject({}),
	'administrativeUnits.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		admin_id: z.string().min(1).optional(),
		group_id: z.string().min(1).optional(),
		integration_key: z.string().min(1).optional(),
	}),
	'administrativeUnits.get': z.strictObject({ admin_unit_id: pathId }),
	'info.summary': z.strictObject({}),
	'info.dashboardSummary': z.strictObject({
		maxtime: z.number().int().nonnegative().optional(),
		mintime: z.number().int().nonnegative().optional(),
	}),
	'info.telephonyCreditsUsed': z.strictObject({
		maxtime: z.number().int().nonnegative().optional(),
		mintime: z.number().int().nonnegative().optional(),
	}),
	'registeredDevices.getBlocked': z.strictObject({ compkey: pathId }),
	'users.create': z.strictObject({
		body: z.looseObject({
			username: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			aliases: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			date_of_birth: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			email: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			enable_auto_prompt: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			firstname: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			lastname: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			notes: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			realname: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			status: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'users.createBulkRestore': z.strictObject({
		body: z.looseObject({
			user_id_list: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
		}),
	}),
	'users.createBulkSendToTrash': z.strictObject({
		body: z.looseObject({
			user_id_list: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
		}),
	}),
	'users.update': z.strictObject({
		user_id: pathId,
		body: z.looseObject({
			aliases: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			date_of_birth: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			email: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			enable_auto_prompt: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			firstname: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			lastname: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			notes: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			realname: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			status: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			username: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'users.remove': z.strictObject({ user_id: pathId }),
	'users.enroll': z.strictObject({
		body: z.looseObject({
			username: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			email: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			valid_secs: z.number().int().nonnegative().optional(),
		}),
	}),
	'users.createGroups': z.strictObject({
		user_id: pathId,
		body: z.looseObject({
			group_id: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
		}),
	}),
	'users.removeGroups': z.strictObject({ user_id: pathId, group_id: pathId }),
	'users.createPhones': z.strictObject({
		user_id: pathId,
		body: z.looseObject({
			phone_id: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
		}),
	}),
	'users.removePhones': z.strictObject({ user_id: pathId, phone_id: pathId }),
	'users.listTokens': z.strictObject({
		user_id: pathId,
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'users.createTokens': z.strictObject({
		user_id: pathId,
		body: z.looseObject({
			token_id: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
		}),
	}),
	'users.removeTokens': z.strictObject({ user_id: pathId, token_id: pathId }),
	'users.listWebauthncredentials': z.strictObject({ user_id: pathId }),
	'users.listDesktopauthenticators': z.strictObject({
		user_id: pathId,
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'users.listDirectorysync': z.strictObject({}),
	'users.createSyncuser': z.strictObject({
		directory_key: pathId,
		body: z.looseObject({
			username: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
		}),
	}),
	'groups.create': z.strictObject({
		body: z.looseObject({
			name: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			desc: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			push_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			sms_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			voice_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			mobile_otp_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			status: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'groups.update': z.strictObject({
		group_id: pathId,
		body: z.looseObject({
			name: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			desc: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			push_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			sms_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			voice_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			mobile_otp_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			status: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'groups.remove': z.strictObject({ group_id: pathId }),
	'identityVerification.listStatus': z.strictObject({ user_id: pathId }),
	'identityVerification.createCancel': z.strictObject({
		user_id: pathId,
		body: z.looseObject({
			inquiry_id: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
		}),
	}),
	'phones.create': z.strictObject({
		body: z.looseObject({
			number: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			name: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			extension: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			type: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			platform: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			predelay: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			postdelay: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'phones.update': z.strictObject({
		phone_id: pathId,
		body: z.looseObject({
			number: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			name: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			extension: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			type: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			platform: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			predelay: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			postdelay: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'phones.createQuarantineStatus': z.strictObject({
		phone_id: pathId,
		body: z.looseObject({
			quarantine_status: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			quarantine_status_reason: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'phones.remove': z.strictObject({ phone_id: pathId }),
	'phones.createSendSmsActivation': z.strictObject({
		phone_id: pathId,
		body: z.looseObject({
			valid_secs: z.number().int().nonnegative().optional(),
			install: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			installation_msg: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			activation_msg: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'phones.createSendSmsInstallation': z.strictObject({
		phone_id: pathId,
		body: z.looseObject({
			installation_msg: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'tokens.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
		type: z.string().min(1).optional(),
		serial: z.string().min(1).optional(),
	}),
	'tokens.create': z.strictObject({
		body: z.looseObject({
			type: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			serial: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			counter: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			secret: z.string().min(1).optional(),
			aes_key: z.string().min(1).optional(),
			private_id: z.string().min(1).optional(),
		}),
	}),
	'tokens.get': z.strictObject({ token_id: pathId }),
	'tokens.remove': z.strictObject({ token_id: pathId }),
	'webauthncredentials.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'webauthncredentials.get': z.strictObject({ webauthnkey: pathId }),
	'webauthncredentials.remove': z.strictObject({ webauthnkey: pathId }),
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
			group_id_list: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			trusted_endpoint_integration_id_list: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			active: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			name: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'desktopAuthenticators.updateSharedDeviceAuth': z.strictObject({
		shared_device_key: pathId,
		body: z.looseObject({
			active: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			group_id_list: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			name: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			trusted_endpoint_integration_id_list: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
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
			name: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			type: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			adminapi_admins: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_admins_read: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_allow_to_set_permissions: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_identity_verification_read: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_identity_verification_write: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_info: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_integrations: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_read_log: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_read_resource: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_settings: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_write_resource: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			enroll_policy: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			greeting: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			groups_allowed: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			ip_whitelist: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			ip_whitelist_enroll_policy: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			networks_for_api_access: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			notes: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			self_service_allowed: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			sso: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			trusted_device_days: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			user_access: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			username_normalization_policy: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_accounts: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_accounts_read: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_admins: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_admins_read: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_allow_to_set_permissions: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_identity_verification_read: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_identity_verification_write: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_info: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_integrations: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_read_log: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_read_resource: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_settings: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_settings_read: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_user_limits: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_user_limits_read: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_write_resource: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'integrations.get': z.strictObject({ integration_key: pathId }),
	'integrations.update': z.strictObject({
		integration_key: pathId,
		body: z.looseObject({
			adminapi_admins: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_admins_read: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_allow_to_set_permissions: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_identity_verification_read: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_identity_verification_write: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_info: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_integrations: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_read_log: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_read_resource: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_settings: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_write_resource: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			trusted_device_days: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			enroll_policy: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			greeting: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			groups_allowed: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			ip_whitelist: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			ip_whitelist_enroll_policy: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			name: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			networks_for_api_access: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			notes: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			policy_key: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			prompt_v4_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			self_service_allowed: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			sso: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			user_access: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_identity_verification_read: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			adminapi_subaccount_identity_verification_write: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'integrations.remove': z.strictObject({ integration_key: pathId }),
	'policies.listSummary': z.strictObject({}),
	'policies.list': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'policies.get': z.strictObject({ policy_key: pathId }),
	'policies.listGlobal': z.strictObject({}),
	'policies.listCalculate': z.strictObject({
		user_id: z.string().min(1),
		integration_key: z.string().min(1),
	}),
	'policies.createCopy': z.strictObject({
		body: z.looseObject({
			policy_key: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			new_policy_names_list: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'policies.create': z.strictObject({
		body: z.looseObject({
			policy_name: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			apply_to_apps: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			apply_to_groups_in_apps: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			apply_to_user_groups: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			sections: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'policies.updateUpdate': z.strictObject({
		body: z.looseObject({
			policies_to_update: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			policy_changes: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
		}),
	}),
	'policies.update': z.strictObject({
		policy_key: pathId,
		body: z.looseObject({
			apply_to_apps: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			apply_to_groups_in_apps: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			apply_to_user_groups: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			policy_name: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			sections: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			sections_to_delete: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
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
	'registeredDevices.createBlocked': z.strictObject({
		body: z.looseObject({
			registered_device_key_list: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
		}),
	}),
	'registeredDevices.updateBlocked': z.strictObject({
		compkey: pathId,
		body: z.looseObject({}),
	}),
	'registeredDevices.removeBlocked': z.strictObject({
		registered_device_key_list: z.string().min(1),
	}),
	'registeredDevices.removeBlocked6': z.strictObject({ compkey: pathId }),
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
	'passport.listConfig': z.strictObject({}),
	'passport.createConfig': z.strictObject({
		body: z.looseObject({
			enabled_groups: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			enabled_status: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			custom_supported_browsers: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
		}),
	}),
	'admins.create': z.strictObject({
		body: z.looseObject({
			email: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			name: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			phone: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			role: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			role_id: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			restricted_by_admin_units: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			send_email: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			subaccount_role: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			subaccount_role_id: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			token_id: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			valid_days: z.number().int().nonnegative().optional(),
		}),
	}),
	'admins.update': z.strictObject({
		admin_id: pathId,
		body: z.looseObject({
			name: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			phone: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			role: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			role_id: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			restricted_by_admin_units: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			status: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			subaccount_role: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			subaccount_role_id: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			token_id: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'admins.remove': z.strictObject({ admin_id: pathId }),
	'admins.createReset': z.strictObject({
		admin_id: pathId,
		body: z.looseObject({}),
	}),
	'admins.createClearInactivity': z.strictObject({
		admin_id: pathId,
		body: z.looseObject({}),
	}),
	'admins.createEmail': z.strictObject({
		admin_id: pathId,
		body: z.looseObject({}),
	}),
	'admins.createActivations': z.strictObject({
		body: z.looseObject({
			email: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			admin_name: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			admin_role: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			admin_role_id: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			send_email: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			valid_days: z.number().int().nonnegative().optional(),
		}),
	}),
	'admins.listActivations': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'admins.removeActivations': z.strictObject({ admin_activation_id: pathId }),
	'admins.createSyncadmin': z.strictObject({
		directory_key: pathId,
		body: z.looseObject({
			email: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
		}),
	}),
	'admins.listPasswordMgmt': z.strictObject({
		limit: z.number().int().nonnegative().optional(),
		offset: z.number().int().nonnegative().optional(),
	}),
	'admins.listPasswordMgmt6': z.strictObject({ admin_id: pathId }),
	'admins.createPasswordMgmt': z.strictObject({
		admin_id: pathId,
		body: z.looseObject({}),
	}),
	'admins.createAllowedAuthMethods': z.strictObject({
		body: z.looseObject({
			hardware_token_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			mobile_otp_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			push_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			sms_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			verified_push_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			verified_push_length: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			voice_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			webauthn_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			yubikey_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'adminRoles.list': z.strictObject({}),
	'adminRoles.get': z.strictObject({ role_id: pathId }),
	'administrativeUnits.create': z.strictObject({
		body: z.looseObject({
			name: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			description: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			restrict_by_groups: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
			restrict_by_integrations: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			admins: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			groups: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			integrations: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'administrativeUnits.update': z.strictObject({
		admin_unit_id: pathId,
		body: z.looseObject({
			name: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			description: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			restrict_by_groups: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			restrict_by_integrations: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			admins: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			groups: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			integrations: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'administrativeUnits.updateAdmin': z.strictObject({
		admin_unit_id: pathId,
		admin_id: pathId,
		body: z.looseObject({}),
	}),
	'administrativeUnits.removeAdmin': z.strictObject({
		admin_unit_id: pathId,
		admin_id: pathId,
	}),
	'administrativeUnits.updateGroup': z.strictObject({
		admin_unit_id: pathId,
		group_id: pathId,
		body: z.looseObject({}),
	}),
	'administrativeUnits.removeGroup': z.strictObject({
		admin_unit_id: pathId,
		group_id: pathId,
	}),
	'administrativeUnits.updateIntegration': z.strictObject({
		admin_unit_id: pathId,
		integration_key: pathId,
		body: z.looseObject({}),
	}),
	'administrativeUnits.removeIntegration': z.strictObject({
		admin_unit_id: pathId,
		integration_key: pathId,
	}),
	'administrativeUnits.remove': z.strictObject({ admin_unit_id: pathId }),
	'logs.authentication': z.strictObject({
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
	'logs.authorization': z.strictObject({
		mintime: z.number().int().nonnegative(),
		maxtime: z.number().int().nonnegative(),
		limit: z.number().int().nonnegative().optional(),
		next_offset: z.string().min(1).optional(),
		sort: z.string().min(1).optional(),
	}),
	'logs.activity': z.strictObject({
		mintime: z.number().int().nonnegative(),
		maxtime: z.number().int().nonnegative(),
		limit: z.number().int().nonnegative().optional(),
		next_offset: z.string().min(1).optional(),
		sort: z.string().min(1).optional(),
	}),
	'logs.administrator': z.strictObject({
		mintime: z.number().int().nonnegative().optional(),
	}),
	'logs.telephony': z.strictObject({
		mintime: z.number().int().nonnegative(),
		maxtime: z.number().int().nonnegative(),
		limit: z.number().int().nonnegative().optional(),
		next_offset: z.string().min(1).optional(),
		sort: z.string().min(1).optional(),
		user: z.string().min(1).optional(),
	}),
	'logs.offlineEnrollment': z.strictObject({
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
	'settings.list': z.strictObject({
		helpdesk_bypass: z.string().min(1).optional(),
		helpdesk_bypass_expiration: z.string().min(1).optional(),
		helpdesk_can_send_enroll_email: z.string().min(1).optional(),
		helpdesk_clear_step_up: z.string().min(1).optional(),
		user_managers_can_put_users_in_bypass: z.string().min(1).optional(),
	}),
	'settings.create': z.strictObject({
		body: z.looseObject({
			caller_id: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			duo_mobile_otp_type: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			email_activity_notification_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			enrollment_universal_prompt_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			fraud_email: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			fraud_email_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			global_ssp_policy_enforced: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			helpdesk_message: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			inactive_user_expiration: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			instant_restore_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			keypress_confirm: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			keypress_fraud: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			language: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			lockout_expire_duration: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			lockout_threshold: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			log_retention_days: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			mobile_otp_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			muted_push_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			name: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			pending_deletion_days: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			push_activity_notification_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			push_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			security_checkup_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			sms_batch: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			sms_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			sms_expiration: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			sms_message: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			sms_refresh: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			telephony_warning_min: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			timezone: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			u2f_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			unenrolled_user_lockout_threshold: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			user_telephony_cost_max: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			voice_enabled: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'branding.list': z.strictObject({}),
	'branding.create': z.strictObject({
		body: z.looseObject({
			background_img: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			card_accent_color: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			logo: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			page_background_color: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			powered_by_duo: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			sso_custom_username_label: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'branding.listDraft': z.strictObject({}),
	'branding.createDraft': z.strictObject({
		body: z.looseObject({
			background_img: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			card_accent_color: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			logo: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			page_background_color: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			powered_by_duo: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			sso_custom_username_label: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			user_ids: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
		}),
	}),
	'branding.updateUsers': z.strictObject({
		user_id: pathId,
		body: z.looseObject({}),
	}),
	'branding.removeUsers': z.strictObject({ user_id: pathId }),
	'branding.createPublish': z.strictObject({ body: z.looseObject({}) }),
	'branding.listCustomMessaging': z.strictObject({}),
	'branding.createCustomMessaging': z.strictObject({
		body: z.looseObject({
			help_links: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			help_text: z
				.union([
					z.string(),
					z.boolean(),
					z.number(),
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			locale: z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.unknown()),
				z.record(z.string(), z.unknown()),
			]),
		}),
	}),
	'info.authenticationAttempts': z.strictObject({
		maxtime: z.number().int().nonnegative().optional(),
		mintime: z.number().int().nonnegative().optional(),
	}),
	'info.userAuthenticationAttempts': z.strictObject({
		maxtime: z.number().int().nonnegative().optional(),
		mintime: z.number().int().nonnegative().optional(),
	}),
};
export const duoEndpointOutputSchemas = {
	'billing.edition': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ edition: z.string() }),
		metadata,
	}),
	'billing.telephonyCredits': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ credits: numeric }),
		metadata,
	}),
	'billing.userLimit': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ user_limit: z.string() }),
		metadata,
	}),
	'users.list': z.looseObject({
		stat: z.literal('OK'),
		response: z.array(record.extend({ user_id: z.string() })),
		metadata,
	}),
	'users.get': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ user_id: z.string() }),
		metadata,
	}),
	'users.groups': z.looseObject({
		stat: z.literal('OK'),
		response: z.array(record.extend({ group_id: z.string() })),
		metadata,
	}),
	'users.phones': z.looseObject({
		stat: z.literal('OK'),
		response: z.array(record.extend({ phone_id: z.string() })),
		metadata,
	}),
	'groups.list': z.looseObject({
		stat: z.literal('OK'),
		response: z.array(record.extend({ group_id: z.string() })),
		metadata,
	}),
	'groups.get': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ group_id: z.string() }),
		metadata,
	}),
	'groups.users': z.looseObject({
		stat: z.literal('OK'),
		response: z.array(record.extend({ user_id: z.string() })),
		metadata,
	}),
	'phones.list': z.looseObject({
		stat: z.literal('OK'),
		response: z.array(record.extend({ phone_id: z.string() })),
		metadata,
	}),
	'phones.get': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ phone_id: z.string() }),
		metadata,
	}),
	'endpoints.list': z.looseObject({
		stat: z.literal('OK'),
		response: z.array(record.extend({ epkey: z.string() })),
		metadata,
	}),
	'endpoints.get': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ epkey: z.string() }),
		metadata,
	}),
	'registeredDevices.list': z.looseObject({
		stat: z.literal('OK'),
		response: z.array(record.extend({ compkey: z.string() })),
		metadata,
	}),
	'registeredDevices.blocked': z.looseObject({
		stat: z.literal('OK'),
		response: z.array(record.extend({ compkey: z.string() })),
		metadata,
	}),
	'admins.list': z.looseObject({
		stat: z.literal('OK'),
		response: z.array(record.extend({ admin_id: z.string() })),
		metadata,
	}),
	'admins.get': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ admin_id: z.string() }),
		metadata,
	}),
	'admins.allowedAuthMethods': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ push_enabled: z.boolean() }),
		metadata,
	}),
	'administrativeUnits.list': z.looseObject({
		stat: z.literal('OK'),
		response: z.array(record.extend({ admin_unit_id: z.string() })),
		metadata,
	}),
	'administrativeUnits.get': z.looseObject({
		stat: z.literal('OK'),
		response: z.array(record.extend({ admin_unit_id: z.string() })),
		metadata,
	}),
	'info.summary': z.looseObject({
		stat: z.literal('OK'),
		response: z.looseObject({
			admin_count: numeric,
			edition: z.string().nullish(),
			user_count: numeric.nullish(),
		}),
		metadata,
	}),
	'info.dashboardSummary': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ account_id: z.string() }),
		metadata,
	}),
	'info.telephonyCreditsUsed': z.looseObject({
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
	'users.createBulkRestore': success,
	'users.createBulkSendToTrash': success,
	'users.update': success,
	'users.remove': success,
	'users.enroll': success,
	'users.createGroups': success,
	'users.removeGroups': success,
	'users.createPhones': success,
	'users.removePhones': success,
	'users.listTokens': success,
	'users.createTokens': success,
	'users.removeTokens': success,
	'users.listWebauthncredentials': success,
	'users.listDesktopauthenticators': success,
	'users.listDirectorysync': success,
	'users.createSyncuser': success,
	'groups.create': success,
	'groups.update': success,
	'groups.remove': success,
	'identityVerification.listStatus': success,
	'identityVerification.createCancel': success,
	'phones.create': success,
	'phones.update': success,
	'phones.createQuarantineStatus': success,
	'phones.remove': success,
	'phones.createSendSmsActivation': success,
	'phones.createSendSmsInstallation': success,
	'tokens.list': success,
	'tokens.create': success,
	'tokens.get': success,
	'tokens.remove': success,
	'webauthncredentials.list': success,
	'webauthncredentials.get': success,
	'webauthncredentials.remove': success,
	'desktopAuthenticators.list': success,
	'desktopAuthenticators.get': success,
	'desktopAuthenticators.remove': success,
	'desktopAuthenticators.listSharedDeviceAuth': success,
	'desktopAuthenticators.getSharedDeviceAuth': success,
	'desktopAuthenticators.createSharedDeviceAuth': success,
	'desktopAuthenticators.updateSharedDeviceAuth': success,
	'desktopAuthenticators.removeSharedDeviceAuth': success,
	'integrations.list': success,
	'integrations.create': success,
	'integrations.get': success,
	'integrations.update': success,
	'integrations.remove': success,
	'policies.listSummary': success,
	'policies.list': success,
	'policies.get': success,
	'policies.listGlobal': success,
	'policies.listCalculate': success,
	'policies.createCopy': success,
	'policies.create': success,
	'policies.updateUpdate': success,
	'policies.update': success,
	'policies.remove': success,
	'agentClasses.list': success,
	'agentClasses.get': success,
	'agentInstances.list': success,
	'agentClasses.listAgentInstances': success,
	'agentClientInstances.list': success,
	'agentClasses.listAgentClientInstances': success,
	'agentClientInstances.get': success,
	'registeredDevices.remove': success,
	'registeredDevices.get': success,
	'registeredDevices.createBlocked': success,
	'registeredDevices.updateBlocked': success,
	'registeredDevices.removeBlocked': success,
	'registeredDevices.removeBlocked6': success,
	'nonHumanIdentities.list': success,
	'nonHumanIdentities.get': success,
	'passport.listConfig': success,
	'passport.createConfig': success,
	'admins.create': success,
	'admins.update': success,
	'admins.remove': success,
	'admins.createReset': success,
	'admins.createClearInactivity': success,
	'admins.createEmail': success,
	'admins.createActivations': success,
	'admins.listActivations': success,
	'admins.removeActivations': success,
	'admins.createSyncadmin': success,
	'admins.listPasswordMgmt': success,
	'admins.listPasswordMgmt6': success,
	'admins.createPasswordMgmt': success,
	'admins.createAllowedAuthMethods': success,
	'adminRoles.list': success,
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
	'logs.authentication': success,
	'logs.authorization': success,
	'logs.activity': success,
	'logs.administrator': success,
	'logs.telephony': success,
	'logs.offlineEnrollment': success,
	'trustMonitor.listEvents': success,
	'settings.list': success,
	'settings.create': success,
	'branding.list': success,
	'branding.create': success,
	'branding.listDraft': success,
	'branding.createDraft': success,
	'branding.updateUsers': success,
	'branding.removeUsers': success,
	'branding.createPublish': success,
	'branding.listCustomMessaging': success,
	'branding.createCustomMessaging': success,
	'info.authenticationAttempts': success,
	'info.userAuthenticationAttempts': success,
};
