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
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const id = z.union([
	z.number().int().positive(),
	z.string().regex(/^[1-9]\d*$/),
]);
// PhoneBurner sends the same number, flag or ID as text in one place and as a number in another.
const loose = z.union([z.string(), z.number()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
const page = z.number().int().min(1).optional();
const page_size = z
	.number()
	.int()
	.min(1)
	.max(1000)
	.optional()
	.describe(
		'How many to return. The default is 25. total_pages in the reply says if there are more.',
	);
const leadId = z
	.string()
	.regex(/^[A-Za-z0-9]+$/)
	.describe(
		'Letters and digits only. PhoneBurner finds nothing for a lead ID with any other character.',
	);
const dialed = z
	.string()
	.regex(/^\+?\d{10,15}$/)
	.describe('Digits only, such as 5125550143.');
const text = z.string().min(1);
const phone = z
	.string()
	.regex(/^[^A-Za-z*]{8,}$/)
	.describe('At least 8 digits, such as 5125550143.');
const phoneType = z
	.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
	.describe('1 home, 2 work, 3 mobile, 4 fax, 5 other.');
// On a change, -- deletes the value. contactFields.clear does that, with approval.
const fieldValue = z
	.union([z.string(), z.number().int()])
	.refine(
		(v) => String(v).trim() !== '--',
		'Use contactFields.clear to delete a value',
	);
const optIn = z
	.union([z.literal(1), z.literal(2), z.literal(3)])
	.optional()
	.describe(
		'What the person agreed to: 1 restricted, 2 limited, 3 confirmed. Send it with every email, because PhoneBurner takes 3 when it is left out. Use 3 only for someone who confirmed.',
	);
const hasOptIn = (v: { email?: string; email_double_opt_status?: number }) =>
	v.email === undefined || v.email_double_opt_status !== undefined;
const optInMissing = {
	path: ['email_double_opt_status'],
	message: 'Send it with email',
};
const some = <T extends z.ZodRawShape>(shape: T) =>
	z
		.strictObject(shape)
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		);
const person = {
	last_name: z.string().optional(),
	address1: z.string().optional(),
	address2: z.string().optional(),
	city: z.string().optional(),
	state: z.string().optional().describe('Two letters for a US state.'),
	state_other: z
		.string()
		.optional()
		.describe('State or province outside the US.'),
	zip: z.string().optional(),
	country: z.string().optional(),
	company_name: z
		.string()
		.optional()
		.describe('Links the contact to this company, and creates it if needed.'),
	company_title: z.string().optional(),
	description: z.string().optional(),
	notes: z
		.string()
		.optional()
		.describe('Adds a note to the history of the contact.'),
	call_result: z
		.string()
		.optional()
		.describe('The disposition, one of dispositions.list.'),
	rating: z.number().int().min(0).max(5).optional().describe('0 clears it.'),
	category_id: id
		.optional()
		.describe(
			'Folder, from folders.list. With an ID that is not a folder of the owner, the contact goes to their default folder.',
		),
	tags: z
		.array(text)
		.optional()
		.describe('Tag names to add. The ones already there stay.'),
	follow_up_date: day.nullable().optional().describe('null clears it.'),
	consent_date: day.optional(),
	external_id: z
		.string()
		.optional()
		.describe('The ID of this contact in your own system.'),
	custom_fields: z
		.array(
			z
				.strictObject({
					id: id
						.optional()
						.describe('From customFields.list. Safer than the name.'),
					name: text
						.optional()
						.describe(
							'Its name. With a type as well, a name that does not exist becomes a new field in the account.',
						),
					type: z
						.union([
							z.literal(1),
							z.literal(2),
							z.literal(3),
							z.literal(6),
							z.literal(7),
						])
						.optional()
						.describe(
							'Only to make a new field: 1 text, 2 checkbox, 3 date, 6 dropdown, 7 number. Without it, PhoneBurner refuses a name it does not know.',
						),
					value: fieldValue,
				})
				.refine((v) => (v.id === undefined) !== (v.name === undefined), {
					path: ['id'],
					message: 'Send the id or the name',
				}),
		)
		.optional()
		.describe('Values for custom fields. They replace what is there.'),
};
const known = {
	phone,
	phone_type: phoneType.optional(),
	phone_label: z.string().max(32).optional(),
	additional_phone: z
		.array(
			z.strictObject({
				number: phone,
				phone_type: phoneType.optional(),
				phone_label: z.string().max(32).optional(),
			}),
		)
		.optional()
		.describe('More numbers. They are added to the ones already there.'),
	email: email.optional(),
	email_double_opt_status: optIn,
	lead_id: z
		.string()
		.optional()
		.describe(
			"Your own or your lead vendor's ID. It always counts when looking for duplicates.",
		),
};
const checks = {
	allow_duplicates: z
		.boolean()
		.optional()
		.describe(
			'true skips the check on phone and email. Lead ID and external ID are always checked.',
		),
	duplicate_scrubbing_policy: z
		.union([z.literal(0), z.literal(1), z.literal(2)])
		.optional()
		.describe(
			'Where to look for duplicates: 0 the account of the owner, 1 their direct team, 2 their whole team.',
		),
};
// Both are cleared when an update leaves them out, so an update has to name them.
const keep = {
	first_name: z
		.string()
		.describe(
			'PhoneBurner clears it when it is left out, so send the present one to keep it.',
		),
	ad_code: z
		.string()
		.describe(
			'The promo code of the contact. PhoneBurner clears it when it is left out: send the present one, or an empty text if there is none.',
		),
};
const onePrimary = (list: { is_primary: boolean }[]) =>
	list.filter((v) => v.is_primary).length === 1;
const oneOnly = 'Mark exactly one as primary';
const hookUrl = z
	.url({ protocol: /^https$/ })
	.refine(
		(v) => !v.includes('***'),
		'Enter the real address. *** stands for a hidden part',
	);
const hookBody = z
	.strictObject({
		type: z.enum([
			'contact_unsubscribed',
			'contact_sms_opt_out',
			'contact_activity',
			'sms_message',
		]),
		uri: hookUrl,
		activities: z
			.array(text)
			.min(1)
			.optional()
			.describe(
				'For contact_activity: the activities to send. It replaces the list for all contact_activity URLs of the user.',
			),
	})
	.refine(
		(v) => (v.type === 'contact_activity') === (v.activities !== undefined),
		{
			path: ['activities'],
			message:
				'contact_activity needs activities, and the other types take none',
		},
	);
const outHalLink = z.looseObject({
	self: z.looseObject({ href: loose.nullish() }).nullish(),
});
const outMemberOauth = z.looseObject({
	bearer_token: loose.nullish(),
	expires: loose.nullish(),
});
const outMember = z.looseObject({
	member_user_id: reference.nullish(),
	user_id: reference.nullish(),
	username: loose.nullish(),
	first_name: loose.nullish(),
	last_name: loose.nullish(),
	email_address: loose.nullish(),
	date_added: loose.nullish(),
	phone: loose.nullish(),
	display_name: loose.nullish(),
	billing_item_id: reference.nullish(),
	subscription_status: loose.nullish(),
	external_user_id: reference.nullish(),
	admin_id: reference.nullish(),
	usage_mode: loose.nullish(),
	can_dial: flag.nullish(),
	dial_blocked_reason: loose.nullish(),
	oauth: outMemberOauth.nullish(),
	_link: outHalLink.nullish(),
});
const outMemberCurrentResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	members: z.looseObject({ members: outMember.nullish() }).nullish(),
});
const outContactPrimaryEmail = z.looseObject({
	email_address: loose.nullish(),
	status: loose.nullish(),
	status_description: loose.nullish(),
	soft_bounce_count: loose.nullish(),
	hard_bounce_count: loose.nullish(),
	double_opt_status: loose.nullish(),
	type: loose.nullish(),
});
const outContactEmailSummary = z.looseObject({
	email_address: loose.nullish(),
	status: loose.nullish(),
	status_description: loose.nullish(),
});
const outContactPhoneDetail = z.looseObject({
	user_phone_id: reference.nullish(),
	phone: loose.nullish(),
	raw_phone: loose.nullish(),
	type: loose.nullish(),
	label: loose.nullish(),
	do_not_call: loose.nullish(),
	is_global_dnc: loose.nullish(),
});
const outContactName = z.looseObject({
	first_name: loose.nullish(),
	last_name: loose.nullish(),
});
const outContactAddress = z.looseObject({
	address: loose.nullish(),
	address_2: loose.nullish(),
	city: loose.nullish(),
	state: loose.nullish(),
	state_other: loose.nullish(),
	zip: loose.nullish(),
	country: loose.nullish(),
	type: loose.nullish(),
});
const outContactRecordDetails = z.looseObject({
	contact_id: reference.nullish(),
	user_id: reference.nullish(),
	contact_owner_id: reference.nullish(),
	site_id: reference.nullish(),
	archived: loose.nullish(),
	trashed: loose.nullish(),
	removed: loose.nullish(),
	viewed: loose.nullish(),
	rating: loose.nullish(),
	vendor_id: reference.nullish(),
	contact_num: loose.nullish(),
	contacted: loose.nullish(),
	date_updated: loose.nullish(),
	date_trashed: loose.nullish(),
	original_category_id: reference.nullish(),
});
const outContactCustomFieldValue = z.looseObject({
	custom_field_id: reference.nullish(),
	name: loose.nullish(),
	type: loose.nullish(),
	value: loose.nullish(),
});
const outContactExternalCrm = z.looseObject({
	crm_id: reference.nullish(),
	crm_name: loose.nullish(),
});
const outContactFolderRef = z.looseObject({
	category_id: reference.nullish(),
	name: loose.nullish(),
	description: loose.nullish(),
});
const outContactTagRef = z.looseObject({
	id: reference.nullish(),
	title: loose.nullish(),
});
const outContactEventSummary = z.looseObject({
	title: loose.nullish(),
	event_start: loose.nullish(),
	event_end: loose.nullish(),
});
const outContactEvents = z.looseObject({
	last_event: outContactEventSummary.nullish(),
	next_event: outContactEventSummary.nullish(),
});
const outContact = z.looseObject({
	user_id: reference.nullish(),
	first_name: loose.nullish(),
	last_name: loose.nullish(),
	date_added: loose.nullish(),
	owner_id: reference.nullish(),
	original_ip: loose.nullish(),
	ad_code: loose.nullish(),
	source_code: loose.nullish(),
	language: loose.nullish(),
	region: loose.nullish(),
	time_zone: loose.nullish(),
	location_name: loose.nullish(),
	latitude: loose.nullish(),
	longitude: loose.nullish(),
	raw_zip: loose.nullish(),
	raw_phone: loose.nullish(),
	last_login: loose.nullish(),
	do_not_call: loose.nullish(),
	call_result: loose.nullish(),
	date_updated: loose.nullish(),
	notes: z.looseObject({ notes: loose.nullish() }).nullish(),
	primary_email: outContactPrimaryEmail.nullish(),
	emails: z.array(outContactEmailSummary).nullish(),
	primary_phone: outContactPhoneDetail.nullish(),
	names: z.array(outContactName).nullish(),
	phones: z.array(outContactPhoneDetail).nullish(),
	primary_address: outContactAddress.nullish(),
	addresses: z.array(outContactAddress).nullish(),
	contact: outContactRecordDetails.nullish(),
	last_call_time: loose.nullish(),
	total_calls: loose.nullish(),
	contact_owner_id: reference.nullish(),
	archived: loose.nullish(),
	trashed: loose.nullish(),
	removed: loose.nullish(),
	viewed: loose.nullish(),
	rating: loose.nullish(),
	vendor_id: reference.nullish(),
	follow_up_date: loose.nullish(),
	contact_user_id: reference.nullish(),
	date_modified: loose.nullish(),
	entities: z.array(z.json()).nullish(),
	description: loose.nullish(),
	custom_fields: z.array(outContactCustomFieldValue).nullish(),
	lead_id: reference.nullish(),
	external_crm_data: z.array(outContactExternalCrm).nullish(),
	category: outContactFolderRef.nullish(),
	tags: z.array(outContactTagRef).nullish(),
	events: outContactEvents.nullish(),
});
const outContactListResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	contacts: z
		.looseObject({
			contacts: z.array(outContact).nullish(),
			member_user_id: reference.nullish(),
			user_id: reference.nullish(),
			page: loose.nullish(),
			page_size: flag.nullish(),
			total_results: flag.nullish(),
			total_pages: loose.nullish(),
		})
		.nullish(),
});
const outContactGetResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	contacts: z
		.looseObject({
			contacts: z.array(outContact).nullish(),
			total_results: loose.nullish(),
			page: loose.nullish(),
			page_size: loose.nullish(),
			total_pages: loose.nullish(),
		})
		.nullish(),
});
const outContactLookupPageLink = z.looseObject({ href: loose.nullish() });
const outContactLookupLink = z.looseObject({
	href: loose.nullish(),
	title: loose.nullish(),
	trashed: flag.nullish(),
	removed: flag.nullish(),
	contact_id: reference.nullish(),
	owner_id: reference.nullish(),
});
const outContactLookupResult = z.looseObject({
	page: loose.nullish(),
	page_size: loose.nullish(),
	total: loose.nullish(),
	total_pages: loose.nullish(),
	_links: z
		.looseObject({
			self: z.looseObject({ href: loose.nullish() }).nullish(),
			first: outContactLookupPageLink.nullish(),
			last: outContactLookupPageLink.nullish(),
			next: outContactLookupPageLink.nullish(),
			prev: outContactLookupPageLink.nullish(),
			contacts: z.array(outContactLookupLink).nullish(),
		})
		.nullish(),
});
const outContactLeadIdRecord = z.looseObject({
	user_id: reference.nullish(),
	first_name: loose.nullish(),
	last_name: loose.nullish(),
	date_added: loose.nullish(),
	owner_id: reference.nullish(),
	original_ip: loose.nullish(),
	time_zone: loose.nullish(),
	location_name: loose.nullish(),
	latitude: loose.nullish(),
	longitude: loose.nullish(),
	raw_zip: loose.nullish(),
	raw_phone: loose.nullish(),
	do_not_call: loose.nullish(),
	call_result: loose.nullish(),
	date_updated: loose.nullish(),
	last_called: loose.nullish(),
	notes: z.array(z.json()).nullish(),
	category: z.record(loose, z.json()).nullish(),
	events: z
		.looseObject({
			last_event: z.record(loose, z.json()).nullish(),
			next_event: z.record(loose, z.json()).nullish(),
		})
		.nullish(),
	primary_email: z.record(loose, z.json()).nullish(),
	primary_phone: z.record(loose, z.json()).nullish(),
	primary_address: z.record(loose, z.json()).nullish(),
	rating: loose.nullish(),
	entities: z.array(z.json()).nullish(),
	total_calls: loose.nullish(),
	contact_owner_id: reference.nullish(),
	archived: loose.nullish(),
	trashed: loose.nullish(),
	removed: loose.nullish(),
	viewed: loose.nullish(),
	date_trashed: loose.nullish(),
	first_call: loose.nullish(),
	last_call: loose.nullish(),
	custom_fields: z
		.array(
			z.looseObject({
				name: loose.nullish(),
				type: loose.nullish(),
				value: loose.nullish(),
			}),
		)
		.nullish(),
});
const outContactCreateResult = z.looseObject({
	user_id: reference.nullish(),
	first_name: loose.nullish(),
	last_name: loose.nullish(),
	email_address: loose.nullish(),
	phone: loose.nullish(),
	date_added: loose.nullish(),
	notes: loose.nullish(),
	lead_id: reference.nullish(),
	external_crm_data: z.array(outContactExternalCrm).nullish(),
	contact_user_id: reference.nullish(),
	import_result: loose.nullish(),
});
const outContactCreateResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	contacts: z
		.looseObject({
			contacts: outContactCreateResult.nullish(),
			additional_messages: z.array(loose).nullish(),
			total_results: loose.nullish(),
			page: loose.nullish(),
			page_size: loose.nullish(),
			total_pages: loose.nullish(),
		})
		.nullish(),
});
const outContactBatchCreateResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	contact: z
		.looseObject({
			contacts: z
				.array(
					z.looseObject({
						contact: outContactCreateResult.nullish(),
						additional_messages: z.array(loose).nullish(),
					}),
				)
				.nullish(),
			errors: z.array(loose).nullish(),
			duplicates: z
				.union([z.record(loose, z.array(loose)), z.array(z.array(loose))])
				.nullish(),
			total_results: loose.nullish(),
			page: loose.nullish(),
			page_size: loose.nullish(),
			total_pages: loose.nullish(),
		})
		.nullish(),
});
const outContactUpdateResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	contacts: z
		.looseObject({
			contacts: z.array(outContact).nullish(),
			additional_messages: z.array(loose).nullish(),
			total_results: loose.nullish(),
			page: loose.nullish(),
			page_size: loose.nullish(),
			total_pages: loose.nullish(),
		})
		.nullish(),
});
const outContactActivity = z.looseObject({
	user_activity_id: reference.nullish(),
	activity_id: reference.nullish(),
	code: loose.nullish(),
	activity: loose.nullish(),
	date: loose.nullish(),
	member: z.looseObject({ id: reference.nullish() }).nullish(),
});
const outContactActivityFeedItem = z.looseObject({
	contact_activity_id: reference.nullish(),
	contact_id: reference.nullish(),
	activity_id: reference.nullish(),
	code: loose.nullish(),
	date_happened: loose.nullish(),
	activity: loose.nullish(),
	member: z.looseObject({ id: reference.nullish() }).nullish(),
});
const outContactAuditLogEntry = z.looseObject({
	contact_id: reference.nullish(),
	member_id: reference.nullish(),
	action: loose.nullish(),
	data_type: loose.nullish(),
	old: loose.nullish(),
	new: loose.nullish(),
	date_added: loose.nullish(),
});
const outContactAuditLogFeedItem = z.looseObject({
	contact_id: reference.nullish(),
	action: loose.nullish(),
	data_type: loose.nullish(),
	old: loose.nullish(),
	new: loose.nullish(),
	date_modified: loose.nullish(),
});
const outContactEmail = z.looseObject({
	id: reference.nullish(),
	email_address: loose.nullish(),
	is_primary: flag.nullish(),
});
const outContactEmailSingleResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	email: outContactEmail.nullish(),
});
const outContactPhone = z.looseObject({
	id: reference.nullish(),
	type: loose.nullish(),
	phone_number: loose.nullish(),
	label: loose.nullish(),
	is_primary: flag.nullish(),
});
const outContactPhoneSingleResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	phone: outContactPhone.nullish(),
});
const outContactPhoneSummary = z.looseObject({
	phone_number: loose.nullish(),
	is_primary: flag.nullish(),
	type: loose.nullish(),
});
const outContactTag = z.looseObject({
	id: reference.nullish(),
	title: loose.nullish(),
});
const outContactTagSingleResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	tag: outContactTag.nullish(),
});
const outTag = z.looseObject({ id: reference.nullish(), tag: loose.nullish() });
const outTagSingleResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	tag: outTag.nullish(),
});
const outContactCustomFieldListItem = z.looseObject({
	custom_field_id: reference.nullish(),
	display_name: loose.nullish(),
	type_id: reference.nullish(),
	type_name: loose.nullish(),
	display_order: loose.nullish(),
	value: loose.nullish(),
	_link: outHalLink.nullish(),
});
const outContactCustomField = z.looseObject({
	custom_field_id: reference.nullish(),
	display_name: loose.nullish(),
	type_id: reference.nullish(),
	type_name: loose.nullish(),
	display_order: loose.nullish(),
	value: loose.nullish(),
});
const outContactCustomFieldSingleResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	customfields: z
		.looseObject({ customfields: z.array(outContactCustomField).nullish() })
		.nullish(),
});
const outCustomFieldOption = z.looseObject({
	id: reference.nullish(),
	color: loose.nullish(),
	icon: loose.nullish(),
	display_name: loose.nullish(),
});
const outCustomFieldListItem = z.looseObject({
	custom_field_id: reference.nullish(),
	display_name: loose.nullish(),
	type_id: reference.nullish(),
	type_name: loose.nullish(),
	options: z.array(outCustomFieldOption).nullish(),
	display_order: loose.nullish(),
	_link: outHalLink.nullish(),
});
const outCustomField = z.looseObject({
	custom_field_id: reference.nullish(),
	display_name: loose.nullish(),
	type_id: reference.nullish(),
	type_name: loose.nullish(),
	options: z.array(outCustomFieldOption).nullish(),
	display_order: loose.nullish(),
});
const outCustomFieldListResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	customfields: z
		.union([
			z.looseObject({
				page: loose.nullish(),
				page_size: loose.nullish(),
				total_results: loose.nullish(),
				total_pages: loose.nullish(),
				customfields: z.array(outCustomFieldListItem).nullish(),
			}),
			z.array(outCustomField),
		])
		.nullish(),
});
const outCustomFieldSingleResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	customfields: z
		.looseObject({ customfields: z.array(outCustomField).nullish() })
		.nullish(),
});
const outFolderIndexedList = z.looseObject({
	total_results: loose.nullish(),
	page: loose.nullish(),
	page_size: loose.nullish(),
	total_pages: loose.nullish(),
	'0': z
		.looseObject({
			id: reference.nullish(),
			folder_id: reference.nullish(),
			folder_name: loose.nullish(),
			description: loose.nullish(),
			_links: z
				.looseObject({
					self: z.looseObject({ href: loose.nullish() }).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	'1': z
		.looseObject({
			id: reference.nullish(),
			folder_id: reference.nullish(),
			folder_name: loose.nullish(),
			description: loose.nullish(),
			_links: z
				.looseObject({
					self: z.looseObject({ href: loose.nullish() }).nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outFolder = z.looseObject({
	id: reference.nullish(),
	folder_id: reference.nullish(),
	folder_name: loose.nullish(),
	description: loose.nullish(),
	_links: outHalLink.nullish(),
	_embedded: z.looseObject({ folders: z.array(z.json()).nullish() }).nullish(),
});
const outFolderWriteResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	folders: outFolderIndexedList.nullish(),
});
const outApiRestLink = z.looseObject({
	href: loose.nullish(),
	title: loose.nullish(),
	templated: flag.nullish(),
});
const outContactNoteSelfLink = z.looseObject({
	href: loose.nullish(),
	methods: z.array(loose).nullish(),
});
const outContactNoteMember = z.looseObject({
	name: loose.nullish(),
	first_name: loose.nullish(),
	last_name: loose.nullish(),
	date_added: loose.nullish(),
	_links: z
		.looseObject({
			self: outApiRestLink.nullish(),
			profile_image: z
				.looseObject({ href: loose.nullish(), type: loose.nullish() })
				.nullish(),
		})
		.nullish(),
});
const outContactNote = z.looseObject({
	content: loose.nullish(),
	type: loose.nullish(),
	is_pinned: flag.nullish(),
	date_created: loose.nullish(),
	date_updated: loose.nullish(),
	_links: z
		.looseObject({
			self: outContactNoteSelfLink.nullish(),
			contact: outApiRestLink.nullish(),
			member: outApiRestLink.nullish(),
		})
		.nullish(),
	_embedded: z
		.looseObject({ member: outContactNoteMember.nullish() })
		.nullish(),
});
const outContactNoteList = z.looseObject({
	_links: z
		.looseObject({
			self: outApiRestLink.nullish(),
			first: outApiRestLink.nullish(),
			last: outApiRestLink.nullish(),
			notes: z.array(outContactNoteSelfLink).nullish(),
		})
		.nullish(),
	_embedded: z
		.looseObject({ notes: z.array(outContactNote).nullish() })
		.nullish(),
});
const outDialsessionListItem = z.looseObject({
	dialsession_id: reference.nullish(),
	callerid: loose.nullish(),
	start_when: loose.nullish(),
	end_when: loose.nullish(),
	connected_when: loose.nullish(),
	disconnected_when: loose.nullish(),
	direction: loose.nullish(),
	call_count: loose.nullish(),
	_link: outHalLink.nullish(),
});
const outDialsessionListResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	dialsessions: z
		.looseObject({
			page: loose.nullish(),
			page_size: loose.nullish(),
			total_results: loose.nullish(),
			total_pages: loose.nullish(),
			dialsessions: z.array(outDialsessionListItem).nullish(),
		})
		.nullish(),
});
const outDialsessionCallTranscriptSummary = z.looseObject({
	transcript_id: reference.nullish(),
	summary: loose.nullish(),
	talk_time: z
		.array(
			z.looseObject({
				speaker: loose.nullish(),
				speaker_label: loose.nullish(),
				time: loose.nullish(),
			}),
		)
		.nullish(),
	status: loose.nullish(),
});
const outDialsessionCall = z.looseObject({
	user_id: reference.nullish(),
	call_id: reference.nullish(),
	outbound_caller_id: reference.nullish(),
	phone: loose.nullish(),
	start_when: loose.nullish(),
	end_when: loose.nullish(),
	connected: loose.nullish(),
	voicemail: loose.nullish(),
	voicemail_sent: loose.nullish(),
	email_sent: loose.nullish(),
	email_ok: loose.nullish(),
	hangup_status: loose.nullish(),
	message_id: reference.nullish(),
	note: loose.nullish(),
	disposition: loose.nullish(),
	recording_url: loose.nullish(),
	transcript_id: reference.nullish(),
	transcript: outDialsessionCallTranscriptSummary.nullish(),
});
const outDialsessionWithCalls = z.looseObject({
	dialsession_id: reference.nullish(),
	callerid: loose.nullish(),
	start_when: loose.nullish(),
	end_when: loose.nullish(),
	connected_when: loose.nullish(),
	disconnected_when: loose.nullish(),
	direction: loose.nullish(),
	call_count: loose.nullish(),
	calls: z.array(outDialsessionCall).nullish(),
});
const outDialsessionGetResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	dialsessions: z
		.looseObject({
			page: loose.nullish(),
			page_size: loose.nullish(),
			total_results: loose.nullish(),
			total_pages: loose.nullish(),
			dialsessions: outDialsessionWithCalls.nullish(),
		})
		.nullish(),
});
const outDialsessionCallGetResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	call: z
		.looseObject({
			call: outDialsessionCall.nullish(),
			total_results: loose.nullish(),
			page: loose.nullish(),
			page_size: loose.nullish(),
			total_pages: loose.nullish(),
		})
		.nullish(),
});
const outCallTranscript = z.looseObject({
	summary: loose.nullish(),
	date: loose.nullish(),
	talk_time: z
		.array(
			z.looseObject({
				speaker: loose.nullish(),
				speaker_label: loose.nullish(),
				time: loose.nullish(),
			}),
		)
		.nullish(),
	segments: z
		.array(
			z.looseObject({
				speaker: loose.nullish(),
				speaker_label: loose.nullish(),
				start: loose.nullish(),
				end: loose.nullish(),
				text: loose.nullish(),
			}),
		)
		.nullish(),
	_links: z
		.looseObject({
			self: outApiRestLink.nullish(),
			member: outApiRestLink.nullish(),
			contact: outApiRestLink.nullish(),
			call_recording: outApiRestLink.nullish(),
		})
		.nullish(),
});
const outDialsessionUsageTotals = z.looseObject({
	sessions: loose.nullish(),
	calls: loose.nullish(),
	connected: loose.nullish(),
	voicemail: loose.nullish(),
	emails: loose.nullish(),
	talktime: loose.nullish(),
	avg_talktime: loose.nullish(),
});
const outDialsessionUsageResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	usage: z.record(loose, outDialsessionUsageTotals).nullish(),
});
const outDispositionButton = z.looseObject({
	button_id: reference.nullish(),
	label: loose.nullish(),
	status: loose.nullish(),
});
const outDispositionSet = z.looseObject({
	disposition_set_id: reference.nullish(),
	name: loose.nullish(),
	type: loose.nullish(),
	is_default: flag.nullish(),
	dispositions: z.array(outDispositionButton).nullish(),
});
const outDispositionListResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	dispositions: z
		.looseObject({
			statuses: z.array(loose).nullish(),
			disposition_sets: z.array(outDispositionSet).nullish(),
			total_results: loose.nullish(),
			page: loose.nullish(),
			page_size: loose.nullish(),
			total_pages: loose.nullish(),
		})
		.nullish(),
});
const outDispositionButtonsButton = z.looseObject({
	member_button_id: reference.nullish(),
	name: loose.nullish(),
	disposition: loose.nullish(),
	actions: z.array(loose).nullish(),
	next_action: loose.nullish(),
	has_transfer: flag.nullish(),
	has_voicemail: flag.nullish(),
	color: z
		.looseObject({
			name: loose.nullish(),
			background: loose.nullish(),
			text: loose.nullish(),
		})
		.nullish(),
	_links: z.looseObject({ self: outApiRestLink.nullish() }).nullish(),
});
const outDispositionButtonsSet = z.looseObject({
	name: loose.nullish(),
	_links: z
		.looseObject({
			self: outApiRestLink.nullish(),
			buttons: z.array(outApiRestLink).nullish(),
		})
		.nullish(),
	_embedded: z
		.looseObject({ buttons: z.array(outDispositionButtonsButton).nullish() })
		.nullish(),
});
const outDncLink = z.looseObject({ href: loose.nullish() });
const outDncEntry = z.looseObject({
	phone: loose.nullish(),
	is_global_dnc: flag.nullish(),
	created: loose.nullish(),
	_links: z.looseObject({ self: outDncLink.nullish() }).nullish(),
});
const outDncList = z.looseObject({
	page: loose.nullish(),
	per_page: loose.nullish(),
	total: loose.nullish(),
	total_pages: loose.nullish(),
	include_global: flag.nullish(),
	_links: z
		.looseObject({
			self: outDncLink.nullish(),
			first: outDncLink.nullish(),
			last: outDncLink.nullish(),
			next: outDncLink.nullish(),
			prev: outDncLink.nullish(),
		})
		.nullish(),
	_embedded: z
		.looseObject({ entries: z.array(outDncEntry).nullish() })
		.nullish(),
});
const outDncBulkCheckResult = z.looseObject({
	results: z.record(loose, flag).nullish(),
});
const outDncAddResult = z.looseObject({
	phone: loose.nullish(),
	added: flag.nullish(),
});
const outDncBulkAddResult = z.looseObject({
	results: z.record(loose, loose).nullish(),
});
const outDncRemoveResult = z.looseObject({
	phone: loose.nullish(),
	removed: flag.nullish(),
	still_blocked: flag.nullish(),
});
const outDialerSettingsClickToCall = z.looseObject({
	option: loose.nullish(),
	value: loose.nullish(),
});
const outDialerSettingsCallingHours = z.looseObject({
	mode: loose.nullish(),
	start: loose.nullish(),
	end: loose.nullish(),
	schedule: z
		.record(
			loose,
			z.array(z.looseObject({ start: loose.nullish(), end: loose.nullish() })),
		)
		.nullish(),
});
const outDialerSettingsValues = z.looseObject({
	noise_cancellation: flag.nullish(),
	ringing: flag.nullish(),
	hold_music: flag.nullish(),
	ring_duration_seconds: loose.nullish(),
	dial_session_emails: flag.nullish(),
	remove_duplicate_numbers_in_session: flag.nullish(),
	skip_duplicate_numbers_on_contact: flag.nullish(),
	voicemail_data_retention: loose.nullish(),
	click_to_call_caller_id: outDialerSettingsClickToCall.nullish(),
	calling_hours: outDialerSettingsCallingHours.nullish(),
});
const outDialerSettingsField = z.looseObject({
	label: loose.nullish(),
	editable: flag.nullish(),
	locked_reason: loose.nullish(),
	allowed_values: z.array(flag).nullish(),
});
const outDialerSettingsChoice = z.looseObject({
	value: loose.nullish(),
	label: loose.nullish(),
});
const outDialerSettingsFields = z.looseObject({
	noise_cancellation: outDialerSettingsField.nullish(),
	ringing: outDialerSettingsField.nullish(),
	hold_music: outDialerSettingsField.nullish(),
	ring_duration_seconds: outDialerSettingsField.nullish(),
	dial_session_emails: outDialerSettingsField.nullish(),
	remove_duplicate_numbers_in_session: outDialerSettingsField.nullish(),
	skip_duplicate_numbers_on_contact: outDialerSettingsField.nullish(),
	voicemail_data_retention: outDialerSettingsField.nullish(),
	click_to_call_caller_id: z
		.looseObject({
			label: loose.nullish(),
			editable: flag.nullish(),
			locked_reason: loose.nullish(),
			allowed_values: z.array(flag).nullish(),
			choices: z
				.looseObject({
					verified: z.array(outDialerSettingsChoice).nullish(),
					number_pools: z.array(outDialerSettingsChoice).nullish(),
				})
				.nullish(),
			choices_error: loose.nullish(),
			value_error: loose.nullish(),
		})
		.nullish(),
	calling_hours: outDialerSettingsField.nullish(),
});
const outDialerSettings = z.looseObject({
	_links: outHalLink.nullish(),
	settings: outDialerSettingsValues.nullish(),
	fields: outDialerSettingsFields.nullish(),
});
const outMemberListResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	members: z
		.looseObject({
			page: loose.nullish(),
			page_size: loose.nullish(),
			total_results: loose.nullish(),
			total_pages: loose.nullish(),
			members: z.array(z.union([outMember, z.array(outMember)])).nullish(),
		})
		.nullish(),
});
const outMemberGetResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	members: z
		.looseObject({
			page: loose.nullish(),
			page_size: loose.nullish(),
			total_results: loose.nullish(),
			total_pages: loose.nullish(),
			members: z.array(outMember).nullish(),
		})
		.nullish(),
});
const outMemberSeatLevel = z.looseObject({
	billing_item_id: reference.nullish(),
	name: loose.nullish(),
	total: loose.nullish(),
	used: loose.nullish(),
	remaining: loose.nullish(),
});
const outMemberWriteResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	members: z
		.looseObject({
			page: loose.nullish(),
			page_size: loose.nullish(),
			total_results: loose.nullish(),
			total_pages: loose.nullish(),
			members: outMember.nullish(),
		})
		.nullish(),
});
const outMemberTimezoneResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	members_timezones: z
		.looseObject({
			page: loose.nullish(),
			page_size: loose.nullish(),
			total_results: loose.nullish(),
			total_pages: loose.nullish(),
			members_timezones: z.array(loose.nullable()).nullish(),
		})
		.nullish(),
});
const outTimezoneListResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	timezone: z
		.looseObject({
			page: loose.nullish(),
			page_size: loose.nullish(),
			total_results: loose.nullish(),
			total_pages: loose.nullish(),
			timezone: z.record(loose, loose).nullish(),
		})
		.nullish(),
});
const outTeamMemberList = z.looseObject({
	_links: z
		.looseObject({
			self: outApiRestLink.nullish(),
			members: z.array(outApiRestLink).nullish(),
		})
		.nullish(),
});
const outTeamMember = z.looseObject({
	name: loose.nullish(),
	first_name: loose.nullish(),
	last_name: loose.nullish(),
	date_added: loose.nullish(),
	_links: z
		.looseObject({
			self: outApiRestLink.nullish(),
			profile_image: z
				.looseObject({ href: loose.nullish(), type: loose.nullish() })
				.nullish(),
		})
		.nullish(),
});
const outMemberGroupList = z.looseObject({
	_links: z
		.looseObject({
			self: outApiRestLink.nullish(),
			group: z.array(outApiRestLink).nullish(),
		})
		.nullish(),
});
const outMemberGroup = z.looseObject({
	name: loose.nullish(),
	_links: z
		.looseObject({
			self: outApiRestLink.nullish(),
			member: z.array(outApiRestLink).nullish(),
		})
		.nullish(),
});
const outTransferAgentList = z.looseObject({
	_links: z
		.looseObject({
			self: outApiRestLink.nullish(),
			agents: z.array(outApiRestLink).nullish(),
		})
		.nullish(),
});
const outVoicemail = z.looseObject({
	recording_id: reference.nullish(),
	name: loose.nullish(),
	playback_url: loose.nullish(),
	created_when: loose.nullish(),
});
const outVoicemailListResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	voicemails: z
		.looseObject({
			page: loose.nullish(),
			page_size: loose.nullish(),
			total_results: loose.nullish(),
			total_pages: loose.nullish(),
			voicemails: z.array(outVoicemail).nullish(),
		})
		.nullish(),
});
const outContentItem = z.looseObject({
	cm_content_id: reference.nullish(),
	display_name: loose.nullish(),
	description: loose.nullish(),
	message_id: reference.nullish(),
	display_order: loose.nullish(),
	system_message: loose.nullish(),
});
const outContentListResponse = z.looseObject({
	_link: outHalLink.nullish(),
	_links: outHalLink.nullish(),
	http_status: loose.nullish(),
	status: loose.nullish(),
	content: z
		.looseObject({
			page: loose.nullish(),
			page_size: loose.nullish(),
			total_results: loose.nullish(),
			total_pages: loose.nullish(),
			emails: z.array(outContentItem).nullish(),
		})
		.nullish(),
});
const outNumberSearchLink = z.looseObject({
	href: loose.nullish(),
	title: loose.nullish(),
});
const outNumberSearchResults = z.looseObject({
	_links: z
		.looseObject({
			self: outNumberSearchLink.nullish(),
			numbers: z.array(outNumberSearchLink).nullish(),
		})
		.nullish(),
});
const outNumberSearchLineItem = z.looseObject({
	description: loose.nullish(),
	price: loose.nullish(),
	price_formatted: loose.nullish(),
	detail: loose.nullish(),
});
const outNumberSearchEstimate = z.looseObject({
	number: loose.nullish(),
	npa: loose.nullish(),
	city: loose.nullish(),
	state: loose.nullish(),
	purchase_items: z.array(outNumberSearchLineItem).nullish(),
	total: outNumberSearchLineItem.nullish(),
	taxes_and_fees: outNumberSearchLineItem.nullish(),
	_links: z
		.looseObject({
			self: outNumberSearchLink.nullish(),
			purchase: outNumberSearchLink.nullish(),
		})
		.nullish(),
});
const outWebhookSubscription = z.looseObject({
	uri: loose.nullish(),
	type: loose.nullish(),
	_links: z.looseObject({ self: outApiRestLink.nullish() }).nullish(),
});
const outWebhookSubscriptionList = z.looseObject({
	_links: z
		.looseObject({
			self: outApiRestLink.nullish(),
			webhook: z.union([outApiRestLink, z.array(outApiRestLink)]).nullish(),
		})
		.nullish(),
	_embedded: z
		.looseObject({ webhook: z.array(outWebhookSubscription).nullish() })
		.nullish(),
});

export const phoneburnerEndpointInputSchemas = {
	'members.getCurrent': z.strictObject({}),
	'contacts.list': z.strictObject({
		page: page,
		page_size: page_size,
		category_id: id.optional().describe('Folder, from folders.list.'),
		updated_from: day.optional(),
		updated_to: day.optional(),
		created_from: day.optional(),
		created_to: day.optional(),
		email_address: z.string().optional(),
		include_trashed: z.union([z.literal(0), z.literal(1)]).optional(),
	}),
	'contacts.get': z.strictObject({ contact_id: id }),
	'contacts.find': z.strictObject({
		phone: z.string().min(7).optional(),
		email: z.string().min(3).optional(),
		scope: z
			.literal('team')
			.optional()
			.describe(
				'Needed to search by email, and to search the whole team by phone.',
			),
		page: page,
		page_size: page_size,
	}),
	'contacts.findByLeadId': z.strictObject({ lead_id: leadId }),
	'contacts.create': z.strictObject({
		body: z
			.strictObject({
				first_name: z.string().optional(),
				ad_code: z.string().optional(),
				...person,
				...known,
				...checks,
				owner_id: id
					.optional()
					.describe(
						'The member who gets the contact. Yours if you leave it out.',
					),
			})
			.refine(hasOptIn, optInMissing),
	}),
	'contacts.upsert': z.strictObject({
		body: z
			.strictObject({
				first_name: z.string().optional(),
				ad_code: z.string().optional(),
				...person,
				...known,
				...checks,
				owner_id: id
					.optional()
					.describe(
						'The member who gets the contact. Yours if you leave it out.',
					),
			})
			.refine(hasOptIn, optInMissing),
	}),
	'contacts.update': z.strictObject({
		contact_id: id,
		body: z
			.strictObject({
				...keep,
				...person,
				phone: phone.optional().describe('Replaces the primary phone.'),
				phone_type: phoneType.optional(),
				email: email
					.optional()
					.describe(
						'Replaces the primary email. Needs email_double_opt_status.',
					),
				email_double_opt_status: optIn,
			})
			.refine(hasOptIn, optInMissing),
	}),
	'contacts.transfer': z.strictObject({
		contact_id: id,
		body: z.strictObject({
			...keep,
			transfer_to_user_id: id.describe('The user_id from members.list.'),
		}),
	}),
	'contacts.restore': z.strictObject({
		contact_id: id,
		body: z.strictObject(keep),
	}),
	'contacts.trash': z.strictObject({ contact_id: id }),
	'contacts.trashMany': z.strictObject({
		body: z.strictObject({ contact_user_ids: z.array(id).min(1).max(1000) }),
	}),
	'contacts.deletePermanently': z.strictObject({
		contact_id: id,
		permanent: z.literal(1).describe('Always 1.'),
	}),
	'contacts.listActivities': z.strictObject({
		contact_id: id,
		days: z.number().int().min(0).max(365),
	}),
	'activities.list': z.strictObject({
		date_from: day,
		date_to: day,
		page: page,
		page_size: page_size,
		sort_order: z.enum(['ASC', 'DESC']).optional(),
	}),
	'contacts.listChanges': z.strictObject({
		contact_id: id,
		page: page,
		page_size: page_size,
	}),
	'changes.list': z.strictObject({ page: page, page_size: page_size }),
	'contactEmails.list': z.strictObject({ contact_id: id }),
	'contactEmails.get': z.strictObject({ contact_id: id, email_id: id }),
	'contactEmails.add': z.strictObject({
		contact_id: id,
		body: z.strictObject({ email_address: email, is_primary: z.boolean() }),
	}),
	'contactEmails.update': z.strictObject({
		contact_id: id,
		email_id: id,
		body: z.strictObject({ email_address: email, is_primary: z.boolean() }),
	}),
	'contactEmails.replaceAll': z.strictObject({
		contact_id: id,
		body: z.strictObject({
			emails: z
				.array(
					z.strictObject({ email_address: email, is_primary: z.boolean() }),
				)
				.min(1)
				.refine(onePrimary, oneOnly),
		}),
	}),
	'contactEmails.delete': z.strictObject({ contact_id: id, email_id: id }),
	'contactPhones.list': z.strictObject({ contact_id: id }),
	'contactPhones.get': z.strictObject({ contact_id: id, phone_id: id }),
	'contactPhones.add': z.strictObject({
		contact_id: id,
		body: z.strictObject({
			phone_number: phone,
			type: phoneType,
			phone_label: z.string().max(32).optional(),
			is_primary: z.boolean(),
		}),
	}),
	'contactPhones.update': z.strictObject({
		contact_id: id,
		phone_id: id,
		body: z.strictObject({
			phone_number: phone,
			type: phoneType,
			label: z.string().max(32).optional().describe('An empty text clears it.'),
			is_primary: z
				.boolean()
				.describe(
					'Send what contactPhones.get shows. true on another number leaves the contact with no primary phone.',
				),
		}),
	}),
	'contactPhones.replaceAll': z.strictObject({
		contact_id: id,
		body: z.strictObject({
			phones: z
				.array(
					z.strictObject({
						phone_number: phone,
						type: phoneType,
						phone_label: z.string().max(32).optional(),
						is_primary: z.boolean(),
					}),
				)
				.min(1)
				.refine(onePrimary, oneOnly),
		}),
	}),
	'contactPhones.delete': z.strictObject({ contact_id: id, phone_id: id }),
	'contactTags.list': z.strictObject({ contact_id: id }),
	'contactTags.add': z.strictObject({
		contact_id: id,
		body: z.strictObject({ title: z.string().trim().min(1).max(255) }),
	}),
	'contactTags.remove': z.strictObject({ contact_id: id, tag_id: id }),
	'tags.list': z.strictObject({}),
	'tags.create': z.strictObject({
		body: z.strictObject({ title: z.string().trim().min(1).max(255) }),
	}),
	'tags.rename': z.strictObject({
		tag_id: id,
		body: z.strictObject({ title: z.string().trim().min(1).max(255) }),
	}),
	'tags.delete': z.strictObject({ tag_id: id }),
	'contactFields.list': z.strictObject({ contact_id: id }),
	'contactFields.set': z.strictObject({
		contact_id: id,
		custom_field_id: id,
		body: z.strictObject({
			value: text.refine(
				(v) => v.trim() !== '--',
				'Use contactFields.clear to delete a value',
			),
		}),
	}),
	'contactFields.clear': z.strictObject({
		contact_id: id,
		custom_field_id: id,
	}),
	'customFields.list': z.strictObject({}),
	'customFields.get': z.strictObject({ custom_field_id: id }),
	'customFields.create': z.strictObject({
		body: z.strictObject({
			display_name: text,
			type: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(6),
					z.literal(7),
				])
				.describe('1 text, 2 checkbox, 3 date, 6 dropdown, 7 number.'),
			display_order: z.number().int().optional(),
		}),
	}),
	'customFields.update': z.strictObject({
		custom_field_id: id,
		body: some({
			display_name: text.optional(),
			display_order: z.number().int().optional(),
		}),
	}),
	'customFields.changeType': z.strictObject({
		custom_field_id: id,
		body: z.strictObject({
			type: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.describe('1 text, 2 checkbox, 3 date.'),
		}),
	}),
	'customFields.delete': z.strictObject({ custom_field_id: id }),
	'folders.list': z.strictObject({}),
	'folders.get': z.strictObject({ folder_id: id }),
	'folders.create': z.strictObject({
		body: z.strictObject({
			name: text,
			description: z.string().optional(),
			parent_id: id.optional(),
		}),
	}),
	'folders.update': z.strictObject({
		folder_id: id,
		body: some({
			name: text.optional(),
			description: z.string().optional(),
			parent_id: z
				.union([z.literal(0), id])
				.optional()
				.describe('0 is the top level. An unknown ID moves it there too.'),
		}),
	}),
	'folders.delete': z
		.strictObject({
			folder_id: id,
			move_folder_id: id
				.optional()
				.describe('Where the contacts go. It cannot be the folder you delete.'),
		})
		.refine((v) => String(v.move_folder_id) !== String(v.folder_id), {
			path: ['move_folder_id'],
			message: 'Contacts would be lost in the deleted folder',
		}),
	'notes.list': z.strictObject({ contact_id: id }),
	'notes.listForCall': z.strictObject({ call_id: id }),
	'notes.get': z.strictObject({ note_id: segment }),
	'notes.update': z.strictObject({
		note_id: segment,
		body: some({ content: text.optional(), is_pinned: z.boolean().optional() }),
	}),
	'notes.delete': z.strictObject({ note_id: segment }),
	'dialSessions.list': z.strictObject({
		page: page,
		page_size: page_size,
		date_start: day.optional(),
		date_end: day.optional(),
	}),
	'dialSessions.get': z.strictObject({
		dialsession_id: id,
		page: page,
		page_size: page_size,
		include_recording: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe(
				'1 adds links to the recordings. Anyone with such a link can listen.',
			),
		include_transcript: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe('1 adds the transcripts.'),
	}),
	'calls.get': z.strictObject({
		call_id: id,
		include_recording: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe(
				'1 adds links to the recordings. Anyone with such a link can listen.',
			),
		include_transcript: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe('1 adds the transcripts.'),
	}),
	'calls.getTranscript': z.strictObject({ transcript_id: segment }),
	'dialSessions.getUsage': z.strictObject({ date_start: day, date_end: day }),
	'dialSessions.launch': z.strictObject({
		body: z
			.strictObject({
				contacts: z
					.array(
						z
							.strictObject({
								first_name: z.string().optional(),
								ad_code: z.string().optional(),
								...person,
								...known,
							})
							.refine(hasOptIn, optInMissing),
					)
					.min(1)
					.optional()
					.describe('Contacts to add or update, then dial.'),
				contact_user_ids: z
					.array(id)
					.min(1)
					.optional()
					.describe(
						'Contacts that are already there. PhoneBurner drops an ID it cannot find without saying so.',
					),
				preview_mode: z
					.union([z.literal(0), z.literal(1)])
					.describe(
						'1 waits for the member before each call. 0 dials by itself.',
					),
				custom_data: z
					.record(z.string(), z.json())
					.optional()
					.describe('Comes back in the webhooks of this session.'),
				dialing_disposition_set_id: id
					.optional()
					.describe(
						'Buttons before someone answers, from dispositions.list. If it is left out, the set of the last launch or the default of the member can apply.',
					),
				answer_disposition_set_id: id
					.optional()
					.describe(
						'Buttons for a live answer, from dispositions.list. If it is left out, the set of the last launch or the default of the member can apply.',
					),
				on_duplicate: z
					.enum(['update', 'skip'])
					.optional()
					.describe(
						'skip neither changes nor dials a contact that is already there.',
					),
				...checks,
			})
			.refine(
				(v) => v.contacts !== undefined || v.contact_user_ids !== undefined,
				{ path: ['contacts'], message: 'Send contacts or contact_user_ids' },
			),
	}),
	'dispositions.list': z.strictObject({}),
	'dispositions.getSet': z.strictObject({ button_set_id: id }),
	'dispositions.getButton': z.strictObject({ button_id: id }),
	'doNotCall.list': z.strictObject({
		page: page,
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many to return. The default is 100.'),
	}),
	'doNotCall.check': z.strictObject({ phone: dialed }),
	'doNotCall.checkMany': z.strictObject({
		body: z.strictObject({
			numbers: z.array(z.string().min(1)).min(1).max(500),
		}),
	}),
	'doNotCall.add': z.strictObject({ body: z.strictObject({ phone }) }),
	'doNotCall.addMany': z.strictObject({
		body: z.strictObject({ numbers: z.array(phone).min(1).max(500) }),
	}),
	'doNotCall.remove': z.strictObject({ phone: dialed }),
	'dialer.getSettings': z.strictObject({}),
	'dialer.updateSettings': z.strictObject({
		body: some({
			noise_cancellation: z.boolean().optional(),
			ringing: z.boolean().optional(),
			hold_music: z.boolean().optional(),
			ring_duration_seconds: z
				.number()
				.int()
				.min(25)
				.max(90)
				.multipleOf(5)
				.optional(),
			dial_session_emails: z.boolean().optional(),
			remove_duplicate_numbers_in_session: z.boolean().optional(),
			skip_duplicate_numbers_on_contact: z.boolean().optional(),
			voicemail_data_retention: z
				.enum(['full', 'standard'])
				.optional()
				.describe('standard keeps less.'),
		}),
	}),
	'members.list': z.strictObject({ page: page, page_size: page_size }),
	'members.get': z.strictObject({ user_id: id }),
	'members.listSeats': z.strictObject({}),
	'members.create': z.strictObject({
		body: z.strictObject({
			username: text,
			first_name: text,
			last_name: z.string().optional(),
			email,
			phone: phone.optional(),
			billing_item_id: id.describe('Seat level, from members.listSeats.'),
			external_id: z.string().optional(),
		}),
	}),
	'members.update': z.strictObject({
		user_id: id,
		body: some({
			first_name: text.optional(),
			last_name: z.string().optional(),
			username: text.optional(),
			email: email.optional(),
			phone: phone.optional(),
			external_id: text.optional(),
		}),
	}),
	'members.delete': z.strictObject({ user_id: id }),
	'members.getTimezone': z.strictObject({ user_id: id }),
	'members.setTimezone': z.strictObject({
		user_id: id,
		body: z.strictObject({ time_zone: text.describe('From timezones.list.') }),
	}),
	'timezones.list': z.strictObject({}),
	'team.list': z.strictObject({}),
	'team.get': z.strictObject({ member_uuid: segment }),
	'groups.list': z.strictObject({}),
	'groups.get': z.strictObject({ group_identity: segment }),
	'groups.create': z.strictObject({
		body: z.strictObject({
			name: text,
			member: z
				.array(z.string().regex(/^\/api\/rest\/member\/[\w-]+$/))
				.min(1)
				.optional()
				.describe(
					'Member paths from team.list, such as /api/rest/member/a0b1….',
				),
		}),
	}),
	'groups.rename': z.strictObject({
		group_identity: segment,
		body: z.strictObject({ name: text }),
	}),
	'groups.setMembers': z.strictObject({
		group_identity: segment,
		body: z.strictObject({
			member: z.array(z.string().regex(/^\/api\/rest\/member\/[\w-]+$/)).min(1),
		}),
	}),
	'groups.delete': z.strictObject({ group_identity: segment }),
	'transferAgents.list': z.strictObject({}),
	'voicemails.list': z.strictObject({}),
	'content.list': z.strictObject({
		type: z.enum([
			'onetouch',
			'script',
			'sms',
			'aac_email',
			'add_appt_email',
			'broadcast_email',
			'video_script',
		]),
		list: z.enum(['both', 'user', 'system']).optional(),
	}),
	'numbers.search': z.strictObject({
		areacode: z
			.string()
			.regex(/^\d{3}$/)
			.optional(),
		city: z.string().optional(),
		state: z.string().length(2).optional(),
		count: z.number().int().min(1).optional(),
	}),
	'numbers.getPrice': z.strictObject({
		number_id: z
			.string()
			.regex(/^\+1\d{10}$/)
			.describe(
				'The number in the links of numbers.search, such as +13855550147.',
			),
	}),
	'webhookUrls.list': z.strictObject({}),
	'webhookUrls.get': z.strictObject({ webhook_id: segment }),
	'webhookUrls.create': z.strictObject({ body: hookBody }),
	'webhookUrls.update': z.strictObject({ webhook_id: segment, body: hookBody }),
	'webhookUrls.delete': z.strictObject({ webhook_id: segment }),
};
export const phoneburnerEndpointOutputSchemas = {
	'members.getCurrent': outMemberCurrentResponse,
	'contacts.list': outContactListResponse,
	'contacts.get': outContactGetResponse,
	'contacts.find': outContactLookupResult,
	'contacts.findByLeadId': z.looseObject({
		_link: outHalLink.nullish(),
		_links: outHalLink.nullish(),
		http_status: loose.nullish(),
		status: loose.nullish(),
		contacts_leadids: z
			.looseObject({
				page: loose.nullish(),
				page_size: loose.nullish(),
				total_results: loose.nullish(),
				total_pages: loose.nullish(),
				contacts_leadids: z.array(outContactLeadIdRecord).nullish(),
			})
			.nullish(),
	}),
	'contacts.create': z.union([
		outContactCreateResponse,
		outContactBatchCreateResponse,
	]),
	'contacts.upsert': z.union([
		outContactCreateResponse,
		outContactBatchCreateResponse,
	]),
	'contacts.update': outContactUpdateResponse,
	'contacts.transfer': outContactUpdateResponse,
	'contacts.restore': outContactUpdateResponse,
	'contacts.trash': z.null(),
	'contacts.trashMany': z.null(),
	'contacts.deletePermanently': z.null(),
	'contacts.listActivities': z.looseObject({
		_link: outHalLink.nullish(),
		_links: outHalLink.nullish(),
		http_status: loose.nullish(),
		status: loose.nullish(),
		contact_activities: z
			.looseObject({
				page: loose.nullish(),
				page_size: loose.nullish(),
				total_results: loose.nullish(),
				total_pages: loose.nullish(),
				contact_activities: z.array(outContactActivity).nullish(),
			})
			.nullish(),
	}),
	'activities.list': z.looseObject({
		_link: outHalLink.nullish(),
		_links: outHalLink.nullish(),
		http_status: loose.nullish(),
		status: loose.nullish(),
		activities: z
			.looseObject({
				page: loose.nullish(),
				page_size: loose.nullish(),
				total_results: loose.nullish(),
				total_pages: loose.nullish(),
				activities: z.array(outContactActivityFeedItem).nullish(),
			})
			.nullish(),
	}),
	'contacts.listChanges': z.looseObject({
		_link: outHalLink.nullish(),
		_links: outHalLink.nullish(),
		http_status: loose.nullish(),
		status: loose.nullish(),
		contact_activities: z
			.looseObject({
				contact_activities: z.array(outContactAuditLogEntry).nullish(),
			})
			.nullish(),
	}),
	'changes.list': z.looseObject({
		_link: outHalLink.nullish(),
		_links: outHalLink.nullish(),
		http_status: loose.nullish(),
		status: loose.nullish(),
		auditlog: z
			.looseObject({
				page: loose.nullish(),
				page_size: loose.nullish(),
				total_results: loose.nullish(),
				total_pages: loose.nullish(),
				auditlog: z.array(outContactAuditLogFeedItem).nullish(),
			})
			.nullish(),
	}),
	'contactEmails.list': z.looseObject({
		_link: outHalLink.nullish(),
		_links: outHalLink.nullish(),
		http_status: loose.nullish(),
		status: loose.nullish(),
		emails: z
			.looseObject({
				page: loose.nullish(),
				page_size: loose.nullish(),
				total_results: loose.nullish(),
				total_pages: loose.nullish(),
				emails: z.array(outContactEmail).nullish(),
			})
			.nullish(),
	}),
	'contactEmails.get': outContactEmailSingleResponse,
	'contactEmails.add': outContactEmailSingleResponse,
	'contactEmails.update': outContactEmailSingleResponse,
	'contactEmails.replaceAll': z.looseObject({
		_link: outHalLink.nullish(),
		_links: outHalLink.nullish(),
		http_status: loose.nullish(),
		status: loose.nullish(),
		emails: z.array(outContactEmail).nullish(),
	}),
	'contactEmails.delete': z.null(),
	'contactPhones.list': z.looseObject({
		_link: outHalLink.nullish(),
		_links: outHalLink.nullish(),
		http_status: loose.nullish(),
		status: loose.nullish(),
		phones: z
			.looseObject({
				page: loose.nullish(),
				page_size: loose.nullish(),
				total_results: loose.nullish(),
				total_pages: loose.nullish(),
				phones: z.array(outContactPhone).nullish(),
			})
			.nullish(),
	}),
	'contactPhones.get': outContactPhoneSingleResponse,
	'contactPhones.add': outContactPhoneSingleResponse,
	'contactPhones.update': outContactPhoneSingleResponse,
	'contactPhones.replaceAll': z.looseObject({
		_link: outHalLink.nullish(),
		_links: outHalLink.nullish(),
		http_status: loose.nullish(),
		status: loose.nullish(),
		phones: z.array(outContactPhoneSummary).nullish(),
	}),
	'contactPhones.delete': z.null(),
	'contactTags.list': z.looseObject({
		_link: outHalLink.nullish(),
		_links: outHalLink.nullish(),
		http_status: loose.nullish(),
		status: loose.nullish(),
		tags: z
			.looseObject({
				page: loose.nullish(),
				page_size: loose.nullish(),
				total_results: loose.nullish(),
				total_pages: loose.nullish(),
				tags: z.array(outContactTag).nullish(),
			})
			.nullish(),
	}),
	'contactTags.add': outContactTagSingleResponse,
	'contactTags.remove': z.null(),
	'tags.list': z.looseObject({
		_link: outHalLink.nullish(),
		_links: outHalLink.nullish(),
		http_status: loose.nullish(),
		status: loose.nullish(),
		tags: z
			.looseObject({
				page: loose.nullish(),
				page_size: loose.nullish(),
				total_results: loose.nullish(),
				total_pages: loose.nullish(),
				tags: z.array(outTag).nullish(),
			})
			.nullish(),
	}),
	'tags.create': outTagSingleResponse,
	'tags.rename': outTagSingleResponse,
	'tags.delete': z.null(),
	'contactFields.list': z.looseObject({
		_link: outHalLink.nullish(),
		_links: outHalLink.nullish(),
		http_status: loose.nullish(),
		status: loose.nullish(),
		customfields: z
			.looseObject({
				page: loose.nullish(),
				page_size: loose.nullish(),
				total_results: loose.nullish(),
				total_pages: loose.nullish(),
				customfields: z.array(outContactCustomFieldListItem).nullish(),
			})
			.nullish(),
	}),
	'contactFields.set': outContactCustomFieldSingleResponse,
	'contactFields.clear': z.null(),
	'customFields.list': outCustomFieldListResponse,
	'customFields.get': outCustomFieldSingleResponse,
	'customFields.create': outCustomFieldListResponse,
	'customFields.update': outCustomFieldSingleResponse,
	'customFields.changeType': outCustomFieldSingleResponse,
	'customFields.delete': z.null(),
	'folders.list': z.looseObject({
		_link: outHalLink.nullish(),
		_links: outHalLink.nullish(),
		http_status: loose.nullish(),
		status: loose.nullish(),
		folders: z.union([outFolderIndexedList, z.array(outFolder)]).nullish(),
	}),
	'folders.get': z.looseObject({
		_link: outHalLink.nullish(),
		_links: outHalLink.nullish(),
		http_status: loose.nullish(),
		status: loose.nullish(),
		folders: z
			.looseObject({
				id: reference.nullish(),
				folder_id: reference.nullish(),
				folder_name: loose.nullish(),
				description: loose.nullish(),
				_links: outHalLink.nullish(),
				_embedded: z
					.looseObject({ folders: z.array(outFolder).nullish() })
					.nullish(),
				page: loose.nullish(),
				page_size: loose.nullish(),
				total_results: loose.nullish(),
				total_pages: loose.nullish(),
			})
			.nullish(),
	}),
	'folders.create': outFolderWriteResponse,
	'folders.update': outFolderWriteResponse,
	'folders.delete': z.null(),
	'notes.list': outContactNoteList,
	'notes.listForCall': outContactNoteList,
	'notes.get': outContactNote,
	'notes.update': outContactNote,
	'notes.delete': z.null(),
	'dialSessions.list': outDialsessionListResponse,
	'dialSessions.get': outDialsessionGetResponse,
	'calls.get': outDialsessionCallGetResponse,
	'calls.getTranscript': outCallTranscript,
	'dialSessions.getUsage': outDialsessionUsageResponse,
	'dialSessions.launch': z.looseObject({
		dialsessions: z.looseObject({
			redirect_url: z.url(),
			skipped_contact_count: loose.nullish(),
			contact_limit: loose.nullish(),
			errors: z.array(z.json()).nullish(),
		}),
	}),
	'dispositions.list': outDispositionListResponse,
	'dispositions.getSet': outDispositionButtonsSet,
	'dispositions.getButton': outDispositionButtonsButton,
	'doNotCall.list': outDncList,
	'doNotCall.check': outDncEntry,
	'doNotCall.checkMany': outDncBulkCheckResult,
	'doNotCall.add': outDncAddResult,
	'doNotCall.addMany': outDncBulkAddResult,
	'doNotCall.remove': outDncRemoveResult,
	'dialer.getSettings': outDialerSettings,
	'dialer.updateSettings': outDialerSettings,
	'members.list': outMemberListResponse,
	'members.get': outMemberGetResponse,
	'members.listSeats': z.looseObject({
		_link: outHalLink.nullish(),
		_links: outHalLink.nullish(),
		http_status: loose.nullish(),
		status: loose.nullish(),
		seats: z
			.looseObject({ seats: z.array(outMemberSeatLevel).nullish() })
			.nullish(),
	}),
	'members.create': outMemberWriteResponse,
	'members.update': outMemberWriteResponse,
	'members.delete': z.null(),
	'members.getTimezone': outMemberTimezoneResponse,
	'members.setTimezone': outMemberTimezoneResponse,
	'timezones.list': outTimezoneListResponse,
	'team.list': outTeamMemberList,
	'team.get': outTeamMember,
	'groups.list': outMemberGroupList,
	'groups.get': outMemberGroup,
	'groups.create': outMemberGroup,
	'groups.rename': outMemberGroup,
	'groups.setMembers': outMemberGroup,
	'groups.delete': outMemberGroup,
	'transferAgents.list': outTransferAgentList,
	'voicemails.list': outVoicemailListResponse,
	'content.list': outContentListResponse,
	'numbers.search': outNumberSearchResults,
	'numbers.getPrice': outNumberSearchEstimate,
	'webhookUrls.list': outWebhookSubscriptionList,
	'webhookUrls.get': outWebhookSubscription,
	'webhookUrls.create': outWebhookSubscription,
	'webhookUrls.update': outWebhookSubscription,
	'webhookUrls.delete': z.null(),
};
