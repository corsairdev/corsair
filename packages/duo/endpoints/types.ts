// Contracts from https://duo.com/docs/adminapi
import { z } from 'zod';

const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine((s) => s !== '.' && s !== '..' && !/[\\/?#%\u0000-\u001f]/.test(s));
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
	'registeredDevices.get': z.strictObject({ compkey: pathId }),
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
	'registeredDevices.get': z.looseObject({
		stat: z.literal('OK'),
		response: record.extend({ compkey: z.string() }),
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
};
