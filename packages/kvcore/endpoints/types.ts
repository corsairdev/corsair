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
const moment = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)?$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	);
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const some = <T extends z.ZodType>(schema: T) =>
	schema.refine(
		// An update without a single field would change nothing and still look done.
		(v) => Object.values(v as object).some((x) => x !== undefined),
		'Send at least one field',
	);
// BoldTrail reads 1 and 0 as well as true and false.
const flag = z.union([z.literal(0), z.literal(1), z.boolean()]);
const phone = z.number().int().positive().describe('Digits only, as a number.');
const stamp = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d( ([01]\d|2[0-3]):[0-5]\d:[0-5]\d)?$/)
	.refine(exists, 'Use a date that exists')
	.describe('YYYY-MM-DD or YYYY-MM-DD HH:MM:SS.');
const seconds = z
	.number()
	.int()
	.min(0)
	.max(4_102_444_800)
	.describe('Unix time in seconds.');
const page = z
	.number()
	.int()
	.min(1)
	.optional()
	.describe('Which page, from 1. The reply says how many there are.');
const maybePage = z
	.number()
	.int()
	.min(1)
	.optional()
	.describe(
		'Which page, from 1. BoldTrail does not say if this list has pages: a reply with next_page_url has more.',
	);
const limit = z
	.number()
	.int()
	.min(1)
	.max(500)
	.optional()
	.describe('How many on a page, up to 500.');
const childAccount = identifier
	.optional()
	.describe(
		'Only with a super account token: the child account to work in, from superAccount.listAccounts.',
	);
const childUser = z
	.string()
	.min(1)
	.optional()
	.describe(
		"Only with a super account token: work in the account of the user with this external_id_2. Don't send it together with child_account_id.",
	);
const ids = z.array(z.number().int().positive()).min(1);
// The reference names no fields for these replies, so what comes back is passed on.
const anyRecord = z.looseObject({});
const anyReply = z.union([z.array(anyRecord), anyRecord]);
const openReply = z
	.union([z.array(z.json()), anyRecord, z.string(), z.literal(true)])
	.nullable();

const contactsListInput = z.strictObject({
	email: z
		.string()
		.min(1)
		.optional()
		.describe('Email address, or how it starts.'),
	first_name: z
		.string()
		.min(1)
		.optional()
		.describe('First name, or how it starts.'),
	last_name: z
		.string()
		.min(1)
		.optional()
		.describe('Last name, or how it starts.'),
	updated_since: z
		.union([seconds, stamp])
		.optional()
		.describe(
			'Changed at or after this: a Unix time in seconds, YYYY-MM-DD or YYYY-MM-DD HH:MM:SS.',
		),
	source: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Exact sources, such as Open House.'),
	system_source: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Exact system sources, such as API.'),
	lead_type: z
		.array(z.enum(['buyer', 'seller', 'renter', 'agent', 'vendor']))
		.min(1)
		.optional(),
	registered_after: seconds.optional(),
	registered_before: seconds.optional(),
	status: z
		.array(z.number().int().min(0).max(7))
		.min(1)
		.optional()
		.describe(
			'0 New, 1 Client, 2 Closed, 3 Sphere, 4 Active, 5 Contract, 6 Archived, 7 Prospect.',
		),
	assigned_agent_id: identifier
		.optional()
		.describe('User ID of the agent, from users.list.'),
	hashtags: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Tags on the contact, without #.'),
	include_archived: flag
		.optional()
		.describe('1 also returns archived contacts.'),
	page: page,
	limit: limit,
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsGetInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsCreateInput = z.strictObject({
	body: z.strictObject({
		first_name: z.string().min(1).describe('First name of contact.'),
		last_name: z.string().min(1).describe('Last name of contact.'),
		email: email.describe('Email address for the contact.'),
		cell_phone_1: phone
			.optional()
			.describe(
				'Cell phone for the contact. Will be used as the primary phone.',
			),
		home_phone: phone.optional().describe('Home phone for the contact.'),
		work_phone: phone.optional().describe('Work phone for the contact.'),
		fax: z.string().optional().describe('Fax number for the contact.'),
		deal_type: z
			.string()
			.regex(/^(buyer|seller|renter)(,(buyer|seller|renter))*$/)
			.describe(
				'One or more of buyer, seller and renter, with commas between them.',
			)
			.optional(),
		primary_city: z
			.string()
			.optional()
			.describe('City of the contact lives in.'),
		primary_state: z
			.string()
			.optional()
			.describe('State the contact lives in.'),
		primary_zip: z
			.string()
			.optional()
			.describe('Postal code the contact lives in.'),
		primary_address: z
			.string()
			.optional()
			.describe('Address the contact lives in.'),
		status: z
			.number()
			.int()
			.min(0)
			.max(7)
			.describe(
				'0 New, 1 Client, 2 Closed, 3 Sphere, 4 Active, 5 Contract, 6 Archived, 7 Prospect.',
			)
			.optional(),
		source: z
			.string()
			.optional()
			.describe('Top-level source the contact originated from.'),
		rating: z
			.number()
			.int()
			.min(0)
			.max(5)
			.describe('0 is a poor contact, 5 the best.')
			.optional(),
		capture_method: z
			.string()
			.optional()
			.describe(
				'What method was used to capture the lead. This can be anything, but would be something like "Website Lead Capture" or "Dropbox".',
			),
		assigned_agent_id: identifier
			.transform(String)
			.describe(
				'User ID of the agent. It only works while the contact has no agent.',
			)
			.optional(),
		assigned_agent_external_id: z
			.string()
			.min(1)
			.describe(
				'external_vendor_id of the agent, used when assigned_agent_id is not given. It only works while the contact has no agent.',
			)
			.optional(),
		avg_price: z
			.number()
			.int()
			.optional()
			.describe('Average price of viewed listings.'),
		avg_beds: z
			.number()
			.int()
			.optional()
			.describe('Average number of beds of viewed listings.'),
		avg_baths: z
			.number()
			.int()
			.optional()
			.describe('Average number of baths of viewed listings.'),
		is_private: flag
			.describe(
				'1 hides the contact from team, office and company admins, in accounts with lead privacy.',
			)
			.optional(),
		active_mls_id: identifier
			.optional()
			.describe(
				'If the lead is a seller, then this is the MLS ID of the listing they are selling.',
			),
		signup_mlsid: z
			.string()
			.optional()
			.describe(
				'Optional unique identifier for the MLS (Multiple Listing Service) provided during the signup process. Facilitates the association of the user with a specific MLS, enhancing interactions within the platform. Used for Lead Routing.',
			),
		signup_mls: z
			.number()
			.int()
			.optional()
			.describe(
				'Optional integer identifier to identify the specific mls board for the signup_mlsid. Used when the account has multiple MLS boards. Allows the correct property to be used for Lead Routing.',
			),
		spouse_first_name: z
			.string()
			.optional()
			.describe("First name of the contact's spouse."),
		spouse_last_name: z
			.string()
			.optional()
			.describe("Last name of the contact's spouse."),
		spouse_phone: z
			.string()
			.optional()
			.describe("Phone number of the contact's spouse."),
		spouse_title: z
			.string()
			.optional()
			.describe("Title of the contact's spouse."),
		title: z.string().optional().describe('Title of the contact.'),
		birthday: z.string().optional().describe('Birthday of the contact.'),
		gender: z.string().optional().describe('Gender of the contact.'),
		poi_address: z
			.string()
			.optional()
			.describe('Address of the property of interest.'),
		poi_city: z
			.string()
			.optional()
			.describe('City of the property of interest.'),
		poi_state: z
			.string()
			.optional()
			.describe('State of the property of interest.'),
		poi_zip: z.string().optional().describe('Zip of the property of interest.'),
		second_email: z
			.string()
			.optional()
			.describe('Secondary email for the contact.'),
		external_vendor_id: identifier
			.optional()
			.describe(
				'External ID of the contact that can be set for tracking it in an external system.',
			),
		last_closing_date: z
			.string()
			.optional()
			.describe("The date of contact's last closing."),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsCreateLeadInput = z.strictObject({
	body: z.strictObject({
		first_name: z.string().min(1).describe('First name of contact.'),
		last_name: z.string().min(1).describe('Last name of contact.'),
		email: email.describe('Email address for the contact.'),
		cell_phone_1: phone
			.optional()
			.describe(
				'Cell phone for the contact. Will be used as the primary phone.',
			),
		home_phone: phone.optional().describe('Home phone for the contact.'),
		work_phone: phone.optional().describe('Work phone for the contact.'),
		fax: z.string().optional().describe('Fax number for the contact.'),
		deal_type: z
			.string()
			.regex(/^(buyer|seller|renter)(,(buyer|seller|renter))*$/)
			.describe(
				'One or more of buyer, seller and renter, with commas between them.',
			)
			.optional(),
		primary_city: z
			.string()
			.optional()
			.describe('City of the contact lives in.'),
		primary_state: z
			.string()
			.optional()
			.describe('State the contact lives in.'),
		primary_zip: z
			.string()
			.optional()
			.describe('Postal code the contact lives in.'),
		primary_address: z
			.string()
			.optional()
			.describe('Address the contact lives in.'),
		status: z
			.number()
			.int()
			.min(0)
			.max(7)
			.describe(
				'0 New, 1 Client, 2 Closed, 3 Sphere, 4 Active, 5 Contract, 6 Archived, 7 Prospect.',
			)
			.optional(),
		source: z
			.string()
			.optional()
			.describe('Top-level source the contact originated from.'),
		email_optin: flag.describe(
			'1 when the contact agreed to automated emails, otherwise 0.',
		),
		phone_on: flag
			.describe('1 when the contact may be called, otherwise 0.')
			.optional(),
		text_on: flag.describe(
			'1 when the contact agreed to automated texts, otherwise 0.',
		),
		rating: z
			.number()
			.int()
			.min(0)
			.max(5)
			.describe('0 is a poor contact, 5 the best.')
			.optional(),
		capture_method: z
			.string()
			.optional()
			.describe(
				'What method was used to capture the lead. This can be anything, but would be something like "Website Lead Capture" or "Dropbox".',
			),
		assigned_agent_id: identifier
			.transform(String)
			.describe(
				'User ID of the agent. It only works while the contact has no agent.',
			)
			.optional(),
		assigned_agent_external_id: z
			.string()
			.min(1)
			.describe(
				'external_vendor_id of the agent, used when assigned_agent_id is not given. It only works while the contact has no agent.',
			)
			.optional(),
		tcpa_optin_date: stamp
			.describe(
				'When the contact agreed to automated texts. Send it only when they did.',
			)
			.optional(),
		avg_price: z
			.number()
			.int()
			.optional()
			.describe('Average price of viewed listings.'),
		avg_beds: z
			.number()
			.int()
			.optional()
			.describe('Average number of beds of viewed listings.'),
		avg_baths: z
			.number()
			.int()
			.optional()
			.describe('Average number of baths of viewed listings.'),
		is_private: flag
			.describe(
				'1 hides the contact from team, office and company admins, in accounts with lead privacy.',
			)
			.optional(),
		active_mls_id: identifier
			.optional()
			.describe(
				'If the lead is a seller, then this is the MLS ID of the listing they are selling.',
			),
		signup_mlsid: z
			.string()
			.optional()
			.describe(
				'Optional unique identifier for the MLS (Multiple Listing Service) provided during the signup process. Facilitates the association of the user with a specific MLS, enhancing interactions within the platform. Used for Lead Routing.',
			),
		signup_mls: z
			.number()
			.int()
			.optional()
			.describe(
				'Optional integer identifier to identify the specific mls board for the signup_mlsid. Used when the account has multiple MLS boards. Allows the correct property to be used for Lead Routing.',
			),
		spouse_first_name: z
			.string()
			.optional()
			.describe("First name of the contact's spouse."),
		spouse_last_name: z
			.string()
			.optional()
			.describe("Last name of the contact's spouse."),
		spouse_phone: z
			.string()
			.optional()
			.describe("Phone number of the contact's spouse."),
		spouse_title: z
			.string()
			.optional()
			.describe("Title of the contact's spouse."),
		title: z.string().optional().describe('Title of the contact.'),
		birthday: z.string().optional().describe('Birthday of the contact.'),
		gender: z.string().optional().describe('Gender of the contact.'),
		poi_address: z
			.string()
			.optional()
			.describe('Address of the property of interest.'),
		poi_city: z
			.string()
			.optional()
			.describe('City of the property of interest.'),
		poi_state: z
			.string()
			.optional()
			.describe('State of the property of interest.'),
		poi_zip: z.string().optional().describe('Zip of the property of interest.'),
		second_email: z
			.string()
			.optional()
			.describe('Secondary email for the contact.'),
		external_vendor_id: identifier
			.optional()
			.describe(
				'External ID of the contact that can be set for tracking it in an external system.',
			),
		owned_by_assigned: z
			.boolean()
			.describe('true makes the contact private to its agent.')
			.optional(),
		entity_owner_id: z
			.number()
			.int()
			.positive()
			.describe(
				'ID of the company, office or team that owns the contact. Its routing rules choose the agent.',
			)
			.optional(),
		skip_new_notification: z
			.boolean()
			.describe('false tells the agent about it, true does not.'),
		last_closing_date: z
			.string()
			.optional()
			.describe("The date of contact's last closing."),
		hashtags: z
			.string()
			.min(1)
			.describe('Tags with # before each one. They count for lead matching.')
			.optional(),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsUpdateInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	body: some(
		z.strictObject({
			first_name: z.string().optional().describe('First name of contact.'),
			last_name: z.string().optional().describe('Last name of contact.'),
			email: email.optional().describe('Email address for the contact.'),
			cell_phone_1: phone
				.optional()
				.describe(
					'Cell phone for the contact. Will be used as the primary phone.',
				),
			home_phone: phone.optional().describe('Home phone for the contact.'),
			work_phone: phone.optional().describe('Work phone for the contact.'),
			fax: z.string().optional().describe('Fax number for the contact.'),
			deal_type: z
				.string()
				.regex(/^(buyer|seller|renter)(,(buyer|seller|renter))*$/)
				.describe(
					'One or more of buyer, seller and renter, with commas between them.',
				)
				.optional(),
			primary_city: z
				.string()
				.optional()
				.describe('City of the contact lives in.'),
			primary_state: z
				.string()
				.optional()
				.describe('State the contact lives in.'),
			primary_zip: z
				.string()
				.optional()
				.describe('Postal code the contact lives in.'),
			primary_address: z
				.string()
				.optional()
				.describe('Address the contact lives in.'),
			source: z
				.string()
				.optional()
				.describe('Top-level source the contact originated from.'),
			rating: z
				.number()
				.int()
				.min(0)
				.max(5)
				.describe('0 is a poor contact, 5 the best.')
				.optional(),
			capture_method: z
				.string()
				.optional()
				.describe(
					'What method was used to capture the lead. This can be anything, but would be something like "Website Lead Capture" or "Dropbox".',
				),
			avg_price: z
				.number()
				.int()
				.optional()
				.describe('Average price of viewed listings.'),
			avg_beds: z
				.number()
				.int()
				.optional()
				.describe('Average number of beds of viewed listings.'),
			avg_baths: z
				.number()
				.int()
				.optional()
				.describe('Average number of baths of viewed listings.'),
			active_mls_id: identifier
				.optional()
				.describe(
					'If the lead is a seller, then this is the MLS ID of the listing they are selling.',
				),
			spouse_first_name: z
				.string()
				.optional()
				.describe("First name of the contact's spouse."),
			spouse_last_name: z
				.string()
				.optional()
				.describe("Last name of the contact's spouse."),
			spouse_title: z
				.string()
				.optional()
				.describe("Title of the contact's spouse."),
			spouse_phone: z
				.string()
				.optional()
				.describe("Phone number of the contact's spouse."),
			title: z.string().optional().describe('Title of the contact.'),
			birthday: z.string().optional().describe('Birthday of the contact.'),
			gender: z.string().optional().describe('Gender of the contact.'),
			poi_address: z
				.string()
				.optional()
				.describe('Address of the property of interest.'),
			poi_city: z
				.string()
				.optional()
				.describe('City of the property of interest.'),
			poi_state: z
				.string()
				.optional()
				.describe('State of the property of interest.'),
			poi_zip: z
				.string()
				.optional()
				.describe('Zip of the property of interest.'),
			second_email: z
				.string()
				.optional()
				.describe('Secondary email for the contact.'),
			external_vendor_id: identifier
				.optional()
				.describe(
					'External ID of the contact that can be set for tracking it in an external system.',
				),
			last_closing_date: z
				.string()
				.optional()
				.describe("The date of contact's last closing."),
		}),
	),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsUpdateSettingsInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	body: z.strictObject({
		status: z
			.number()
			.int()
			.min(0)
			.max(7)
			.describe(
				'0 New, 1 Client, 2 Closed, 3 Sphere, 4 Active, 5 Contract, 6 Archived, 7 Prospect.',
			)
			.optional(),
		email_optin: flag
			.describe('1 when the contact agreed to automated emails, otherwise 0.')
			.optional(),
		phone_on: flag
			.describe('1 when the contact may be called, otherwise 0.')
			.optional(),
		text_on: flag
			.describe('1 when the contact agreed to automated texts, otherwise 0.')
			.optional(),
		assigned_agent_id: identifier
			.transform(String)
			.describe(
				'User ID of the agent. It only works while the contact has no agent.',
			)
			.optional(),
		assigned_agent_external_id: z
			.string()
			.min(1)
			.describe(
				'external_vendor_id of the agent, used when assigned_agent_id is not given. It only works while the contact has no agent.',
			)
			.optional(),
		tcpa_optin_date: stamp
			.describe(
				'When the contact agreed to automated texts. Send it only when they did.',
			)
			.optional(),
		is_private: flag
			.describe(
				'1 hides the contact from team, office and company admins, in accounts with lead privacy.',
			)
			.optional(),
		skip_new_notification: z
			.boolean()
			.describe('false tells the agent about it, true does not.'),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsDeleteInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsListListingViewsInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsRecordListingViewInput = z.strictObject({
	body: z.strictObject({
		lead_id: z.number().int().positive().describe('ID of the contact.'),
		mls_id: identifier.describe('The MLSId for the property.'),
		mobile: z
			.boolean()
			.optional()
			.describe('Is this a view from a mobile website or app'),
		comments: z
			.string()
			.optional()
			.describe('Any comments from the contact to the agent.'),
		save: z
			.boolean()
			.optional()
			.describe('Whether the user saved the property or just viewed it.'),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsListMarketReportsInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsListTagsInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsAddTagsInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	body: z.strictObject({
		tags: z
			.array(
				z.strictObject({
					name: z.string().min(1).describe('The tag, without #.'),
					locked: flag
						.optional()
						.describe(
							'1 makes a tag that only admins can remove. Only admins can add one.',
						),
				}),
			)
			.min(1),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsRemoveTagsInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	body: z
		.array(z.string().min(1))
		.min(1)
		.describe('Names of the tags, without #.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsSendEmailInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	body: z.strictObject({
		subject: z.string().min(1).describe('The subject of the email to send.'),
		message: z.string().describe('The message body to send in the email'),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsSendTextInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	body: z.strictObject({
		message: z.string().min(1).describe('Message content to send in the text'),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsScheduleCallInput = z.strictObject({
	body: z.strictObject({
		leadId: z.number().int().positive().describe('ID of the contact.'),
		note: z
			.string()
			.optional()
			.describe('A note for details about the scheduled call.'),
		reminderDate: day.describe(
			'Reminder date for the call in the format YYYY-MM-DD.',
		),
		reminderTime: z
			.string()
			.regex(/^([01]\d|2[0-3]):[0-5]\d$/)
			.describe('HH:MM. BoldTrail does not name the time zone.'),
		repeatTimeframe: z
			.number()
			.int()
			.min(0)
			.describe('The time between repeats. BoldTrail does not name its unit.')
			.optional(),
		repeatTimes: z
			.number()
			.int()
			.min(0)
			.describe('How often the reminder comes again.')
			.optional(),
		repeatCalls: z
			.boolean()
			.optional()
			.describe('Indicates whether to repeat the calls or not.'),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsAskQuestionInput = z.strictObject({
	contact_id: segment.describe(
		'The contactId for the contact asking a question.',
	),
	body: z.strictObject({
		website_id: identifier
			.optional()
			.describe('The WebsiteId that the request came from.'),
		mls_id: identifier.describe(
			'The MLSId for the property that the contact is asking a question about.',
		),
		question: z
			.string()
			.min(1)
			.describe('The question from the contact to the agent.'),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const contactsRequestShowingInput = z.strictObject({
	contact_id: segment.describe(
		'The contactId for the contact requesting the showing.',
	),
	body: z.strictObject({
		mls_id: identifier.describe(
			'The MLSId for the property that the contact is asking a question about.',
		),
		question: z
			.string()
			.min(1)
			.describe('The question from the contact to the agent.'),
		date: stamp.optional().describe('The datetime for the showing request.'),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const notesListInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const notesGetInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	action_id: segment.describe('ID of the action to get.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const notesCreateInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	body: z.strictObject({
		date: stamp
			.optional()
			.describe(
				'Date to specify with the note. Default is the current date/time.',
			),
		title: z
			.string()
			.min(1)
			.refine(
				(v) => !/#\S/.test(v),
				'BoldTrail turns a #word in a note into a tag, which can start a campaign. Leave the # out, and add tags with contacts.addTags',
			)
			.describe('Title of the note. A # before a word is refused.')
			.optional(),
		details: z
			.string()
			.min(1)
			.refine(
				(v) => !/#\S/.test(v),
				'BoldTrail turns a #word in a note into a tag, which can start a campaign. Leave the # out, and add tags with contacts.addTags',
			)
			.describe('The note itself. A # before a word is refused.'),
		action_owner_user_id: identifier
			.transform(String)
			.describe(
				'Whose action it is. Only company admins can set it: for others BoldTrail uses the owner of the token.',
			)
			.optional(),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const notesUpdateInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	action_id: segment.describe('ID of the action to get.'),
	body: z.strictObject({
		date: stamp.describe(
			'Date to specify with the note. Default is the current date/time.',
		),
		title: z
			.string()
			.min(1)
			.refine(
				(v) => !/#\S/.test(v),
				'BoldTrail turns a #word in a note into a tag, which can start a campaign. Leave the # out, and add tags with contacts.addTags',
			)
			.describe('Title of the note. A # before a word is refused.'),
		details: z
			.string()
			.min(1)
			.refine(
				(v) => !/#\S/.test(v),
				'BoldTrail turns a #word in a note into a tag, which can start a campaign. Leave the # out, and add tags with contacts.addTags',
			)
			.describe('The note itself. A # before a word is refused.'),
		action_owner_user_id: identifier
			.transform(String)
			.describe(
				'Whose action it is. Only company admins can set it: for others BoldTrail uses the owner of the token.',
			)
			.optional(),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const callsListInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const callsGetInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	action_id: segment.describe('ID of the action to get.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const callsLogInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	body: z.strictObject({
		date: stamp
			.optional()
			.describe('Date the call took place. Default is the current date/time.'),
		direction: z
			.enum(['outbound', 'inbound'])
			.describe(
				"Options are 'outbound' or 'inbound'. Defaults to 'outbound' if not specified.",
			),
		result: z
			.number()
			.int()
			.min(0)
			.max(3)
			.describe(
				'1 bad number, 2 not home, 3 contacted. BoldTrail lists 0 without a meaning.',
			),
		recording_url: z
			.string()
			.optional()
			.describe('The URL to the call recording audio file.'),
		action_owner_user_id: identifier
			.transform(String)
			.describe(
				'Whose action it is. Only company admins can set it: for others BoldTrail uses the owner of the token.',
			)
			.optional(),
		notes: z
			.string()
			.optional()
			.describe('Notes about the call that was made.'),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const callsLogUnansweredInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	body: z.strictObject({
		date: stamp
			.optional()
			.describe('Date the call took place. Default is the current date/time.'),
		result: z
			.union([z.literal(1), z.literal(2)])
			.describe('1 bad number, 2 not home.'),
		recording_url: z
			.string()
			.optional()
			.describe('The URL to the call recording audio file.'),
		action_owner_user_id: identifier
			.transform(String)
			.describe(
				'Whose action it is. Only company admins can set it: for others BoldTrail uses the owner of the token.',
			)
			.optional(),
		notes: z
			.string()
			.optional()
			.describe('Notes about the call that was made.'),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const callsUpdateInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	action_id: segment.describe('ID of the action to update.'),
	body: z.strictObject({
		date: stamp.describe(
			'Date the call took place. Default is the current date/time.',
		),
		direction: z
			.enum(['outbound', 'inbound'])
			.describe(
				"Options are 'outbound' or 'inbound'. Defaults to 'outbound' if not specified.",
			),
		result: z
			.number()
			.int()
			.min(0)
			.max(3)
			.describe(
				'1 bad number, 2 not home, 3 contacted. BoldTrail lists 0 without a meaning.',
			),
		recording_url: z
			.string()
			.optional()
			.describe('The URL to the call recording audio file.'),
		action_owner_user_id: identifier
			.transform(String)
			.describe(
				'Whose action it is. Only company admins can set it: for others BoldTrail uses the owner of the token.',
			)
			.optional(),
		notes: z
			.string()
			.optional()
			.describe('Notes about the call that was made.'),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const searchAlertsListInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
});
const searchAlertsListResultsInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	number: z
		.union([z.literal(1), z.literal(2), z.literal('1'), z.literal('2')])
		.describe('Which of the two alerts of the contact.'),
});
const searchAlertsCreateInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	body: z
		.strictObject({
			number: z
				.union([z.literal(1), z.literal(2)])
				.describe('Which of the two alerts of the contact.'),
			active: flag.describe('1 sends the alert, 0 keeps it switched off.'),
			areas: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'A blank area field will search for all areas in all MLS feeds attached to the agent CRM.',
				),
			type: z
				.string()
				.min(1)
				.describe(
					'Kind of area, such as zip, city or neighborhood. BoldTrail recommends zip.',
				)
				.optional(),
			name: z
				.string()
				.min(1)
				.describe('The area of that kind, such as 84101.')
				.optional(),
			types: z
				.array(z.string().min(1))
				.min(1)
				.describe(
					'Property types, such as Single Family. listings.listPropertyTypes has the names.',
				),
			options: z
				.array(z.string())
				.describe('Extra wishes. BoldTrail does not list the values.')
				.optional(),
			beds: z.number().int().optional().describe('Minimum number of beds.'),
			baths: z.number().int().optional().describe('Minimum number of baths.'),
			min_price: z
				.number()
				.int()
				.optional()
				.describe('Minimum price of listings included.'),
			max_price: z
				.number()
				.int()
				.optional()
				.describe('Maximum price of listings included.'),
			min_acres: z
				.number()
				.int()
				.optional()
				.describe('Minimum number of acres of the lot.'),
			max_acres: z
				.number()
				.int()
				.optional()
				.describe('Maximum number of acres of the lot.'),
			min_sqft: z
				.number()
				.int()
				.optional()
				.describe('Minimum square feet of the listing.'),
			max_sqft: z
				.number()
				.int()
				.optional()
				.describe('Maximum square feet of the listing.'),
			min_year: z
				.number()
				.int()
				.optional()
				.describe('Minimum year built of the listing.'),
			max_year: z
				.number()
				.int()
				.optional()
				.describe('Maximum year built of the listing.'),
			frequency: z
				.string()
				.min(1)
				.describe(
					'How often results go to the contact. Saved alerts show values such as +1 week.',
				)
				.optional(),
			email_cc: email
				.describe('Somebody else who gets every alert too.')
				.optional(),
		})
		.refine(
			(v) =>
				v.areas !== undefined || (v.type !== undefined && v.name !== undefined),
			{
				path: ['areas'],
				message:
					'Give areas, or type and name. Without them the alert covers every area',
			},
		),
});
const searchAlertsUpdateInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	number: z
		.union([z.literal(1), z.literal(2), z.literal('1'), z.literal('2')])
		.describe('Which of the two alerts of the contact.'),
	body: z
		.strictObject({
			active: flag.describe('1 sends the alert, 0 keeps it switched off.'),
			areas: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'A blank area field will search for all areas in all MLS feeds attached to the agent CRM.',
				),
			type: z
				.string()
				.min(1)
				.describe(
					'Kind of area, such as zip, city or neighborhood. BoldTrail recommends zip.',
				)
				.optional(),
			name: z
				.string()
				.min(1)
				.describe('The area of that kind, such as 84101.')
				.optional(),
			types: z
				.array(z.string().min(1))
				.min(1)
				.describe(
					'Property types, such as Single Family. listings.listPropertyTypes has the names.',
				),
			options: z
				.array(z.string())
				.describe('Extra wishes. BoldTrail does not list the values.')
				.optional(),
			beds: z.number().int().optional().describe('Minimum number of beds.'),
			baths: z.number().int().optional().describe('Minimum number of baths.'),
			min_price: z
				.number()
				.int()
				.optional()
				.describe('Minimum price of listings included.'),
			max_price: z
				.number()
				.int()
				.optional()
				.describe('Maximum price of listings included.'),
			min_acres: z
				.number()
				.int()
				.optional()
				.describe('Minimum number of acres of the lot.'),
			max_acres: z
				.number()
				.int()
				.optional()
				.describe('Maximum number of acres of the lot.'),
			min_sqft: z
				.number()
				.int()
				.optional()
				.describe('Minimum square feet of the listing.'),
			max_sqft: z
				.number()
				.int()
				.optional()
				.describe('Maximum square feet of the listing.'),
			min_year: z
				.number()
				.int()
				.optional()
				.describe('Minimum year built of the listing.'),
			max_year: z
				.number()
				.int()
				.optional()
				.describe('Maximum year built of the listing.'),
			frequency: z
				.string()
				.min(1)
				.describe(
					'How often results go to the contact. Saved alerts show values such as +1 week.',
				)
				.optional(),
			email_cc: email
				.describe('Somebody else who gets every alert too.')
				.optional(),
		})
		.refine(
			(v) =>
				v.areas !== undefined || (v.type !== undefined && v.name !== undefined),
			{
				path: ['areas'],
				message:
					'Give areas, or type and name. Without them the alert covers every area',
			},
		),
});
const searchAlertsDeleteInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	number: z
		.union([z.literal(1), z.literal(2), z.literal('1'), z.literal('2')])
		.describe('Which of the two alerts of the contact.'),
});
const searchAlertsSendInput = z.strictObject({
	contact_id: segment.describe('ID of the contact.'),
	number: z
		.union([z.literal(1), z.literal(2), z.literal('1'), z.literal('2')])
		.describe('Which of the two alerts of the contact.'),
});
const listingsListInput = z.strictObject({
	page: page,
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const listingsGetInput = z.strictObject({
	manual_listing_id: segment.describe(
		'ID of the manual listing. This can be either the generated ID or the external_id specified during creation.',
	),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const listingsListPropertyTypesInput = z.strictObject({
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const listingsCreateInput = z.strictObject({
	body: z.strictObject({
		manualType: z
			.string()
			.optional()
			.describe('Type of manual listing. An example would be "Coming Soon"'),
		type: z
			.number()
			.int()
			.positive()
			.describe('Property type, from listings.listPropertyTypes.')
			.optional(),
		address: z.string().optional().describe('Address for the listing.'),
		city: z.string().optional().describe('City for the listing.'),
		state: z.string().optional().describe('State for the listing.'),
		zip: z.string().optional().describe('Postal code for the listing.'),
		county: z.string().describe('County of the listing.').optional(),
		area: z.string().optional().describe('Area for the listing.'),
		neighborhood: z
			.string()
			.optional()
			.describe('Neighborhood for the listing.'),
		footage: z.string().optional().describe('Footage for the listing.'),
		acerage: z.string().optional().describe('Acerage for the listing.'),
		price: z.number().int().optional().describe('Price for the listing.'),
		taxes: z.string().optional().describe('Tax information for the listing.'),
		yearbuilt: z
			.number()
			.int()
			.optional()
			.describe('Year built for the listing.'),
		lat: z.number().optional().describe('Latitude for the listing.'),
		long: z.number().optional().describe('Longitude for the listing.'),
		walkscore: z
			.number()
			.int()
			.min(0)
			.max(100)
			.optional()
			.describe('Walkscore for the listing. Range from 0 to 100.'),
		virtualtour: z
			.string()
			.optional()
			.describe('Virtual tour URL for the listing.'),
		style: z.string().optional().describe('Style of the listing.'),
		remarks: z
			.string()
			.optional()
			.describe('Seller remarks to show on the listing.'),
		sold_price: z
			.number()
			.int()
			.optional()
			.describe('Price the listing sold at.'),
		sold_date: z.string().optional().describe('Date the listing sold.'),
		elementaryschool: z
			.string()
			.optional()
			.describe(
				'Name of the elementary school the listing is in the boundaries for.',
			),
		highschool: z
			.string()
			.optional()
			.describe(
				'Name of the high school the listing is in the boundaries for.',
			),
		middleschool: z
			.string()
			.optional()
			.describe(
				'Name of the middle school the listing is in the boundaries for.',
			),
		airconditioning: flag
			.optional()
			.describe('1 if the listing has air conditioning; otherwise 0.'),
		basement: flag
			.optional()
			.describe(
				'1 if the listing has a basement; otherwise 0. The default is 0.',
			),
		baths: z
			.number()
			.int()
			.optional()
			.describe('Number of bathrooms in the listing.'),
		beds: z
			.number()
			.int()
			.optional()
			.describe('Number of bedrooms in the listing.'),
		deck: flag.optional().describe('1 if the listing has a deck; otherwise 0.'),
		fireplace: flag
			.optional()
			.describe('1 if the listing has a fireplace; otherwise 0.'),
		foreclosure: flag
			.optional()
			.describe('1 if the listing has a foreclosure; otherwise 0.'),
		furnished: flag
			.optional()
			.describe('1 if the listing has a furnished; otherwise 0.'),
		garage: flag
			.optional()
			.describe('1 if the listing has a garage; otherwise 0.'),
		green: flag
			.optional()
			.describe('1 if the listing is energy efficient; otherwise 0.'),
		halfbaths: z
			.number()
			.int()
			.optional()
			.describe('Number of half bathrooms in the listing.'),
		hoa: flag
			.optional()
			.describe('1 if the listing is part of an HOA; otherwise 0.'),
		horse: flag
			.optional()
			.describe('1 if the listing is a horse property; otherwise 0.'),
		masteronmain: flag
			.optional()
			.describe(
				'1 if the listing has a master bedroom on the main floor; otherwise 0.',
			),
		newconstruction: flag
			.optional()
			.describe('1 if the listing is new construction; otherwise 0.'),
		pets: flag
			.optional()
			.describe('1 if the listing allows pets on the property; otherwise 0.'),
		sellerfinance: flag
			.optional()
			.describe('1 if the listing would be seller financed; otherwise 0.'),
		shortsale: flag
			.optional()
			.describe('1 if the listing is a shortsale; otherwise 0.'),
		stories: z
			.number()
			.int()
			.optional()
			.describe('Number of stories in the listing.'),
		totalrooms: z
			.number()
			.int()
			.optional()
			.describe('Total number of rooms in the listing.'),
		views: z
			.number()
			.int()
			.optional()
			.describe('Number of views the listing has.'),
		adult: flag
			.optional()
			.describe('1 if the listing is in a mature community; otherwise 0.'),
		leasetoown: flag
			.optional()
			.describe('1 if the listing can be leased; otherwise 0.'),
		listingdate: seconds
			.optional()
			.describe('Unix timestamp the listing came on the market.'),
		expiration_date: seconds
			.optional()
			.describe('Unix timestamp the listing expires (goes off market).'),
		status: flag.describe('1 when the listing is on the market, otherwise 0.'),
		mls_id: identifier
			.describe(
				'ID in the MLS. When the manual listing goes off the market, the website sends visitors to that page.',
			)
			.optional(),
		photos: z
			.array(
				z.strictObject({
					url: z.string().min(1).describe('Public address of the image.'),
					hidden: z.boolean().describe('true keeps the photo off the website.'),
				}),
			)
			.optional(),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const listingsUpdateInput = z.strictObject({
	manual_listing_id: segment.describe(
		'ID of the manual listing. This can be either the generated ID or the external_id specified during creation.',
	),
	body: z.strictObject({
		manualType: z
			.string()
			.optional()
			.describe('Type of manual listing. An example would be "Coming Soon"'),
		type: z
			.number()
			.int()
			.positive()
			.describe('Property type, from listings.listPropertyTypes.')
			.optional(),
		address: z.string().optional().describe('Address for the listing.'),
		city: z.string().optional().describe('City for the listing.'),
		state: z.string().optional().describe('State for the listing.'),
		zip: z.string().optional().describe('Postal code for the listing.'),
		county: z.string().describe('County of the listing.').optional(),
		area: z.string().optional().describe('Area for the listing.'),
		neighborhood: z
			.string()
			.optional()
			.describe('Neighborhood for the listing.'),
		footage: z.string().optional().describe('Footage for the listing.'),
		acerage: z.string().optional().describe('Acerage for the listing.'),
		price: z.number().int().optional().describe('Price for the listing.'),
		taxes: z.string().optional().describe('Tax information for the listing.'),
		yearbuilt: z
			.number()
			.int()
			.optional()
			.describe('Year built for the listing.'),
		lat: z.number().optional().describe('Latitude for the listing.'),
		long: z.number().optional().describe('Longitude for the listing.'),
		walkscore: z
			.number()
			.int()
			.min(0)
			.max(100)
			.optional()
			.describe('Walkscore for the listing. Range from 0 to 100.'),
		virtualtour: z
			.string()
			.optional()
			.describe('Virtual tour URL for the listing.'),
		style: z.string().optional().describe('Style of the listing.'),
		remarks: z
			.string()
			.optional()
			.describe('Seller remarks to show on the listing.'),
		sold_price: z
			.number()
			.int()
			.optional()
			.describe('Price the listing sold at.'),
		sold_date: z.string().optional().describe('Date the listing sold.'),
		elementaryschool: z
			.string()
			.optional()
			.describe(
				'Name of the elementary school the listing is in the boundaries for.',
			),
		highschool: z
			.string()
			.optional()
			.describe(
				'Name of the high school the listing is in the boundaries for.',
			),
		middleschool: z
			.string()
			.optional()
			.describe(
				'Name of the middle school the listing is in the boundaries for.',
			),
		airconditioning: flag
			.optional()
			.describe('1 if the listing has air conditioning; otherwise 0.'),
		basement: flag.describe(
			'1 if the listing has a basement; otherwise 0. The default is 0.',
		),
		baths: z
			.number()
			.int()
			.optional()
			.describe('Number of bathrooms in the listing.'),
		beds: z
			.number()
			.int()
			.optional()
			.describe('Number of bedrooms in the listing.'),
		deck: flag.optional().describe('1 if the listing has a deck; otherwise 0.'),
		fireplace: flag
			.optional()
			.describe('1 if the listing has a fireplace; otherwise 0.'),
		foreclosure: flag
			.optional()
			.describe('1 if the listing has a foreclosure; otherwise 0.'),
		furnished: flag
			.optional()
			.describe('1 if the listing has a furnished; otherwise 0.'),
		garage: flag
			.optional()
			.describe('1 if the listing has a garage; otherwise 0.'),
		green: flag
			.optional()
			.describe('1 if the listing is energy efficient; otherwise 0.'),
		halfbaths: z
			.number()
			.int()
			.optional()
			.describe('Number of half bathrooms in the listing.'),
		hoa: flag
			.optional()
			.describe('1 if the listing is part of an HOA; otherwise 0.'),
		horse: flag
			.optional()
			.describe('1 if the listing is a horse property; otherwise 0.'),
		masteronmain: flag
			.optional()
			.describe(
				'1 if the listing has a master bedroom on the main floor; otherwise 0.',
			),
		newconstruction: flag
			.optional()
			.describe('1 if the listing is new construction; otherwise 0.'),
		pets: flag
			.optional()
			.describe('1 if the listing allows pets on the property; otherwise 0.'),
		sellerfinance: flag
			.optional()
			.describe('1 if the listing would be seller financed; otherwise 0.'),
		shortsale: flag
			.optional()
			.describe('1 if the listing is a shortsale; otherwise 0.'),
		stories: z
			.number()
			.int()
			.optional()
			.describe('Number of stories in the listing.'),
		totalrooms: z
			.number()
			.int()
			.optional()
			.describe('Total number of rooms in the listing.'),
		views: z
			.number()
			.int()
			.optional()
			.describe('Number of views the listing has.'),
		adult: flag
			.optional()
			.describe('1 if the listing is in a mature community; otherwise 0.'),
		leasetoown: flag
			.optional()
			.describe('1 if the listing can be leased; otherwise 0.'),
		listingdate: seconds
			.optional()
			.describe('Unix timestamp the listing came on the market.'),
		expiration_date: seconds
			.optional()
			.describe('Unix timestamp the listing expires (goes off market).'),
		status: flag.describe('1 when the listing is on the market, otherwise 0.'),
		mls_id: identifier
			.describe(
				'ID in the MLS. When the manual listing goes off the market, the website sends visitors to that page.',
			)
			.optional(),
		photos: z
			.array(
				z.strictObject({
					url: z.string().min(1).describe('Public address of the image.'),
					hidden: z.boolean().describe('true keeps the photo off the website.'),
				}),
			)
			.optional(),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const listingsDeleteInput = z.strictObject({
	manual_listing_id: segment.describe(
		'ID of the manual listing. This can be either the generated ID or the external_id specified during creation.',
	),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const openHousesListInput = z.strictObject({
	from: day.describe('First day.'),
	to: day.describe('Last day.'),
});
const openHousesListContactsInput = z.strictObject({
	tag: z
		.string()
		.min(1)
		.describe(
			'Tag of the open house from openHouses.list, such as openhouseH6170964-2022-05-04.',
		),
});
const officesListInput = z.strictObject({
	limit: limit
		.optional()
		.describe('Defines the per page limit for pagination. Default is 50.'),
	page: page
		.optional()
		.describe('Specifies the page to return for pagination.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const officesGetInput = z.strictObject({
	office_id: segment.describe('ID of the office.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const officesCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1).describe('The name of the office.'),
		email: z.string().optional().describe('The email address for the office'),
		phone: phone.optional().describe('Phone number for the office'),
		status: flag
			.describe('1 active, 0 not. BoldTrail takes 1 when nothing is said.')
			.optional(),
		tagline: z.string().optional().describe('Tagline for the office'),
		fax: phone.optional().describe('Fax number for the office'),
		visibility: flag.describe(
			'1 shows it on the website, 0 hides it. BoldTrail shows it when nothing is said.',
		),
		photo: z
			.string()
			.optional()
			.describe('Fully qualified URL for office logo'),
		business_photo: z
			.string()
			.optional()
			.describe('Fully qualified URL for office building photo'),
		city: z.string().optional().describe('City of the office'),
		state: z.string().optional().describe('Abbreviated state (2 characters).'),
		address: z.string().optional().describe('Address of the office'),
		zip: z.string().optional().describe('Postal code for the office'),
		location: z.string().optional().describe('Service location for the office'),
		mls_id: z
			.string()
			.min(1)
			.describe('MLS IDs with commas between them, used to find the listings.')
			.optional(),
		about: z.string().optional().describe('Details about the office'),
		about_alt_french: z
			.string()
			.optional()
			.describe('Details about the office in French'),
		show_user_on_site: z
			.number()
			.int()
			.positive()
			.describe('ID of the user shown on the website.')
			.optional(),
		external_vendor_id: identifier
			.optional()
			.describe('External id of the office'),
		docusign_office_id: identifier.optional(),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const officesUpdateInput = z.strictObject({
	office_id: segment.describe('ID of the office.'),
	body: z.strictObject({
		name: z.string().optional().describe('The name of the office.'),
		email: z.string().optional().describe('The email address for the office'),
		phone: phone.optional().describe('Phone number for the office'),
		status: flag
			.describe('1 active, 0 not. BoldTrail takes 1 when nothing is said.')
			.optional(),
		tagline: z.string().optional().describe('Tagline for the office'),
		fax: phone.optional().describe('Fax number for the office'),
		visibility: flag.describe(
			'1 shows it on the website, 0 hides it. BoldTrail shows it when nothing is said.',
		),
		photo: z
			.string()
			.optional()
			.describe('Fully qualified URL for office logo'),
		business_photo: z
			.string()
			.optional()
			.describe('Fully qualified URL for office building photo'),
		city: z.string().optional().describe('City of the office'),
		state: z.string().optional().describe('Abbreviated state (2 characters).'),
		address: z.string().optional().describe('Address of the office'),
		zip: z.string().optional().describe('Postal code for the office'),
		location: z.string().optional().describe('Service location for the office'),
		mls_id: z
			.string()
			.min(1)
			.describe('MLS IDs with commas between them, used to find the listings.')
			.optional(),
		about: z.string().optional().describe('Details about the office'),
		show_user_on_site: z
			.number()
			.int()
			.positive()
			.describe('ID of the user shown on the website.')
			.optional(),
		external_vendor_id: identifier
			.optional()
			.describe('External id of the office'),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const officesDeleteInput = z.strictObject({
	office_id: segment.describe('ID of the office.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const officesAddUserInput = z.strictObject({
	office_id: segment.describe('ID of the office.'),
	body: z.strictObject({
		user_id: z
			.number()
			.int()
			.positive()
			.describe('ID of the user, from users.list.'),
		is_admin: flag.describe('1 makes the user an admin, 0 does not.'),
		is_primary: flag.describe(
			'1 makes this the primary office of the user, instead of the one they have.',
		),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const officesUpdateUserInput = z.strictObject({
	office_id: segment.describe('ID of the office.'),
	body: z.strictObject({
		user_id: z
			.number()
			.int()
			.positive()
			.describe('ID of the user, from users.list.'),
		is_admin: flag.describe('1 makes the user an admin, 0 does not.'),
		is_primary: flag.describe(
			'1 makes this the primary office of the user, instead of the one they have.',
		),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const officesRemoveUserInput = z.strictObject({
	office_id: segment.describe('ID of the office.'),
	user_id: segment.describe('ID of the user.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const teamsListInput = z.strictObject({
	page: maybePage,
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const teamsGetInput = z.strictObject({
	team_id: segment.describe('ID of the team.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const teamsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1).describe('Name of the team'),
		email: email.optional().describe('Email address for the team'),
		phone: phone.optional().describe('Phone number for the team'),
		status: flag
			.describe('1 active, 0 not. BoldTrail takes 1 when nothing is said.')
			.optional(),
		tagline: z.string().optional().describe('Tagline for the team'),
		fax: phone.optional().describe('Fax number for the team'),
		visibility: flag.describe(
			'1 shows it on the website, 0 hides it. BoldTrail shows it when nothing is said.',
		),
		photo: z.string().optional().describe('Fully qualified URL for team logo.'),
		business_photo: z
			.string()
			.optional()
			.describe('Fully qualified URL for team building photo.'),
		city: z.string().optional().describe('City of the team'),
		state: z.string().optional().describe('Abbreviated state (2 characters)'),
		address: z.string().optional().describe('Address of the team'),
		zip: z.string().optional().describe('Postal code for the team'),
		location: z.string().optional().describe('Service location for the team'),
		mls_id: z
			.string()
			.min(1)
			.describe('MLS IDs with commas between them, used to find the listings.')
			.optional(),
		about: z.string().optional().describe('Details about the team'),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const teamsUpdateInput = z.strictObject({
	team_id: segment.describe('ID of the team.'),
	body: z.strictObject({
		name: z.string().min(1).describe('Name of the team'),
		email: email.optional().describe('Email address for the team'),
		phone: phone.optional().describe('Phone number for the team'),
		status: flag.describe(
			'1 active, 0 not. BoldTrail takes 1 when nothing is said.',
		),
		tagline: z.string().optional().describe('Tagline for the team'),
		fax: phone.optional().describe('Fax number for the team'),
		visibility: flag.describe(
			'1 shows it on the website, 0 hides it. BoldTrail shows it when nothing is said.',
		),
		photo: z.string().optional().describe('Fully qualified URL for team logo.'),
		business_photo: z
			.string()
			.optional()
			.describe('Fully qualified URL for team building photo.'),
		city: z.string().optional().describe('City of the team'),
		state: z.string().optional().describe('Abbreviated state (2 characters)'),
		address: z.string().optional().describe('Address of the team'),
		zip: z.string().optional().describe('Postal code for the team'),
		location: z.string().optional().describe('Service location for the team'),
		mls_id: z
			.string()
			.min(1)
			.describe('MLS IDs with commas between them, used to find the listings.')
			.optional(),
		about: z.string().optional().describe('Details about the team'),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const teamsDeleteInput = z.strictObject({
	team_id: segment.describe('ID of the team.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const teamsAddUserInput = z.strictObject({
	team_id: segment.describe('ID of the team.'),
	body: z.strictObject({
		user_id: z
			.number()
			.int()
			.positive()
			.describe('ID of the user, from users.list.'),
		is_admin: flag.describe('1 makes the user an admin, 0 does not.'),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const teamsRemoveUserInput = z.strictObject({
	team_id: segment.describe('ID of the team.'),
	user_id: segment.describe('ID of the user.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersListInput = z.strictObject({
	offices: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Only people of these offices.'),
	lenders: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Only people with one of these default lenders.'),
	teams: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Only people of these teams.'),
	since: stamp.optional().describe('Changed after this moment, in UTC.'),
	before: stamp.optional().describe('Changed before this moment, in UTC.'),
	status: flag.optional().describe('1 active, 0 on the roster only.'),
	mls_id: z
		.string()
		.min(1)
		.optional()
		.describe('MLS IDs of agents, with commas between them.'),
	page: page,
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersGetInput = z.strictObject({
	user_id: segment.describe('ID of the user.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersCreateInput = z.strictObject({
	body: z.strictObject({
		email: email.describe('Email address for the user. This must be unique.'),
		role: z
			.enum(['agent', 'lender'])
			.describe("Can be one of 'agent', 'lender'. The default is agent."),
		status: flag.describe('1 active, 0 not active.'),
		company_admin: flag.describe(
			'1 gives the user full rights over the company, 0 does not.',
		),
		first_name: z.string().optional().describe('First name of the user'),
		last_name: z.string().optional().describe('Last name of the user'),
		cell_phone: phone.optional().describe('Cell phone number for the user'),
		show_cell_phone: flag
			.optional()
			.describe(
				'1 or 0. Set to 1 if the number should be visible on the website; otherwise 0.',
			),
		work_phone: phone.optional().describe('Work phone number for the user'),
		show_work_phone: flag
			.optional()
			.describe(
				'1 or 0. Set to 1 if the number should be visible on the website; otherwise 0.',
			),
		direct_phone: phone.optional().describe('Direct phone number for the user'),
		show_direct_phone: flag
			.optional()
			.describe(
				'1 or 0. Set to 1 if the number should be visible on the website; otherwise 0.',
			),
		registered: stamp
			.optional()
			.describe(
				"Date and time the user registered. Formatted as 'YYYY-mm-dd H:i:s'. Date is expected in UTC.",
			),
		external_vendor_id: identifier
			.optional()
			.describe('External ID if tracked by an external system.'),
		primary_office_id: z
			.number()
			.int()
			.positive()
			.describe(
				'ID of the main office. The website of the user is made on its domain.',
			)
			.optional(),
		visibility: flag.describe('1 shows the user on the website, 0 hides them.'),
		photo: z
			.string()
			.optional()
			.describe(
				'Photo URL for the user. Will default to a specific URL if not provided.',
			),
		facebook_url: z
			.string()
			.optional()
			.describe('Facebook URL for showing on websites.'),
		twitter_url: z
			.string()
			.optional()
			.describe('Twitter URL for showing on websites.'),
		linkedin_url: z.string().optional(),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersUpdateProfileInput = z.strictObject({
	user_id: segment.describe('ID of the user.'),
	body: some(
		z.strictObject({
			first_name: z.string().optional().describe('First name of the user'),
			last_name: z.string().optional().describe('Last name of the user'),
			cell_phone: phone.optional().describe('Cell phone number for the user'),
			work_phone: phone.optional().describe('Work phone number for the user'),
			direct_phone: phone
				.optional()
				.describe('Direct phone number for the user'),
			external_vendor_id: identifier
				.optional()
				.describe('External ID if tracked by an external system.'),
			photo: z
				.string()
				.optional()
				.describe(
					'Photo URL for the user. Will default to a specific URL if not provided.',
				),
			facebook_url: z
				.string()
				.optional()
				.describe('Facebook URL for showing on websites.'),
			twitter_url: z
				.string()
				.optional()
				.describe('Twitter URL for showing on websites.'),
			linkedin_url: z.string().optional(),
		}),
	),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersUpdateInput = z.strictObject({
	user_id: segment.describe('ID of the user.'),
	body: some(
		z.strictObject({
			email: email
				.optional()
				.describe('Email address for the user. This must be unique.'),
			role: z
				.enum(['agent', 'lender'])
				.optional()
				.describe("Can be one of 'agent', 'lender'"),
			status: flag.describe('1 active, 0 not active.').optional(),
			company_admin: flag
				.describe('1 gives the user full rights over the company, 0 does not.')
				.optional(),
			show_cell_phone: flag
				.optional()
				.describe(
					'1 or 0. Set to 1 if the number should be visible on the website; otherwise 0.',
				),
			show_work_phone: flag
				.optional()
				.describe(
					'1 or 0. Set to 1 if the number should be visible on the website; otherwise 0.',
				),
			show_direct_phone: flag
				.optional()
				.describe(
					'1 or 0. Set to 1 if the number should be visible on the website; otherwise 0.',
				),
			registered: stamp
				.optional()
				.describe(
					"Date and time the user registered. Formatted as 'YYYY-mm-dd H:i:s'. Date is expected in UTC.",
				),
			visibility: flag
				.describe('1 shows the user on the website, 0 hides them.')
				.optional(),
		}),
	),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersDeleteInput = z.strictObject({
	user_id: segment.describe('ID of the user to delete.'),
	body: z
		.strictObject({
			assign_to_agent_id: identifier
				.optional()
				.describe('Assigns the deleted users leads to the agent provided.'),
			assign_to_entity_id: identifier
				.optional()
				.describe(
					'Assigns the deleted users leads to the entity provided. The leads will use the entities lead matching rules to re-assign.',
				),
		})
		.refine(
			(v) =>
				(v.assign_to_agent_id === undefined) !==
				(v.assign_to_entity_id === undefined),
			{
				path: ['assign_to_agent_id'],
				message:
					'Say who gets the contacts: an agent or an office, team or company, not both. BoldTrail would spread them over all agents',
			},
		),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersListScheduledDeletionsInput = z.strictObject({});
const usersScheduleDeletionInput = z.strictObject({
	body: z.strictObject({
		user_ids: z
			.array(identifier.transform(String))
			.min(1)
			.describe('IDs of the users that are to be set for future deletion.'),
		delete_date: day.describe('A day in the future.'),
	}),
});
const usersGetVacationInput = z.strictObject({
	user_id: segment.describe('ID of the user.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersSetVacationInput = z.strictObject({
	user_id: segment.describe('ID of the user.'),
	body: z.strictObject({
		vacation: flag.describe('1 on vacation, 0 back at work.'),
		vacation_start_date: stamp
			.optional()
			.describe(
				'Set start date of vacation (YYYY-MM-DD HH:MM:SS). If vacation is set to 0, default is null. If vacation is set to 1, default is current date/time. If future start date is specified, vacation status will be set to 0 until date specified. BoldTrail does not say in which time zone.',
			),
		vacation_end_date: stamp
			.optional()
			.describe(
				'When the vacation period should end (YYYY-MM-DD HH:MM:SS). If omitted then user will be on vacation indefinitely until `vacation` is explicitly set to 0. BoldTrail does not say in which time zone.',
			),
	}),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersGetDetailsInput = z.strictObject({
	user_id: segment.describe('ID of the user.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersUpdateDetailsInput = z.strictObject({
	user_id: segment.describe('ID of the user.'),
	body: some(
		z.strictObject({
			dba_name: z.string().optional(),
			dba_number: z.string().optional(),
			emergency_contact_name: z.string().optional(),
			emergency_contact_phone: z.string().optional(),
			gender: z.string().optional(),
			license_status: z.string().optional(),
			middle_name: z.string().optional(),
			name_1099: z.string().optional(),
			previous_broker_category: z.string().optional(),
			previous_broker_name: z.string().optional(),
			previous_earnings: z.string().optional(),
			previously_employed_with_company: z.string().optional(),
			rental_certification_completed: z.string().optional(),
			spouse_name: z.string().optional(),
			work_status: z.string().optional(),
			source_id: identifier.optional(),
			experience_level: z.string().optional(),
			disabled_veteran: z.string().optional(),
			previous_agci: z.string().optional(),
		}),
	),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersSetSenderInput = z.strictObject({
	user_id: segment.describe('ID of the user.'),
	body: some(
		z.strictObject({
			commission_email: email.optional(),
			vanity_email: email
				.describe('Address that contacts see on emails from BoldTrail.')
				.optional(),
			use_vanity_email_for_notifications: z
				.boolean()
				.optional()
				.describe(
					'Uses vanity email for notifications from KvCore system to agent',
				),
			vanity_from_name: z
				.string()
				.optional()
				.describe('Sender name to appear on emails from KvCore to contacts'),
		}),
	),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersListEntitiesInput = z.strictObject({
	user_id: segment.describe('ID of the user.'),
	page: page,
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersGetWebsiteInput = z.strictObject({
	user_id: segment.describe('ID of the user.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersListTasksInput = z.strictObject({
	user_id: segment.describe('ID of the user.'),
	page: maybePage,
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersListCallsInput = z.strictObject({
	user_id: segment.describe('ID of the user.'),
	page: maybePage,
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersGetPipelineInput = z.strictObject({
	user_id: segment,
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const usersGetCourseStatusInput = z.strictObject({
	user_id: segment.describe('ID of the user.'),
	child_account_id: childAccount,
	child_user_external_id: childUser,
});
const languagesListInput = z.strictObject({
	limit: limit
		.optional()
		.describe('Defines the per page limit for pagination. Default is 100.'),
	page: page
		.optional()
		.describe('Specifies the page to return for pagination.'),
});
const usersListLanguagesInput = z.strictObject({
	user_id: segment.describe('ID of the user.'),
});
const usersAddLanguageInput = z.strictObject({
	body: z.strictObject({
		user_id: identifier.describe("User's kvcore user id"),
		language_id: identifier.describe('ID value of language. The default is 0.'),
	}),
});
const usersRemoveLanguageInput = z.strictObject({
	body: z.strictObject({
		user_id: identifier.describe("User's kvcore user id"),
		language_id: identifier.describe('ID value of language. The default is 0.'),
	}),
});
const websitesGetForOfficeInput = z.strictObject({
	office_id: segment.describe('ID of the office.'),
});
const websitesGetForTeamInput = z.strictObject({
	team_id: segment.describe('ID of the team.'),
});
const testimonialsListInput = z.strictObject({
	website_id: segment.describe('ID of the website.'),
	page: maybePage,
});
const testimonialsGetInput = z.strictObject({
	testimonial_id: segment.describe('ID of the testimonial.'),
});
const testimonialsCreateInput = z.strictObject({
	body: z
		.strictObject({
			who: z.string().min(1).describe('Name of the reviewer.'),
			when: day.describe('Day of the review.'),
			agent_id: z
				.number()
				.int()
				.positive()
				.describe('User ID of the agent. Give this, website_id or both.')
				.optional(),
			website_id: z
				.number()
				.int()
				.positive()
				.describe(
					'Website the review belongs to, from users.getWebsite. Give this, agent_id or both.',
				)
				.optional(),
			source: z.string().min(1).describe('Source of the review.'),
			status: flag.describe('1 shows the review on the website, 0 hides it.'),
			testimonial: z.string().min(1).describe('Content of the review.'),
			rating: z
				.number()
				.int()
				.min(1)
				.max(5)
				.describe('1-5 rating of the review.'),
			language: z
				.string()
				.optional()
				.describe('The language of the testimonial.'),
		})
		.refine((v) => v.agent_id !== undefined || v.website_id !== undefined, {
			path: ['website_id'],
			message: 'Give agent_id, website_id or both',
		}),
});
const testimonialsUpdateInput = z.strictObject({
	testimonial_id: segment.describe('ID of the testimonial to update.'),
	body: z
		.strictObject({
			who: z.string().min(1).describe('Name of the reviewer.'),
			when: day.describe('Day of the review.'),
			agent_id: z
				.number()
				.int()
				.positive()
				.describe('User ID of the agent. Give this, website_id or both.')
				.optional(),
			website_id: z
				.number()
				.int()
				.positive()
				.describe(
					'Website the review belongs to, from users.getWebsite. Give this, agent_id or both.',
				)
				.optional(),
			source: z.string().min(1).describe('Source of the review.'),
			status: flag.describe('1 shows the review on the website, 0 hides it.'),
			testimonial: z.string().min(1).describe('Content of the review.'),
			rating: z
				.number()
				.int()
				.min(1)
				.max(5)
				.describe('1-5 rating of the review.'),
			language: z
				.string()
				.optional()
				.describe('The language of the testimonial.'),
		})
		.refine((v) => v.agent_id !== undefined || v.website_id !== undefined, {
			path: ['website_id'],
			message: 'Give agent_id, website_id or both',
		}),
});
const testimonialsDeleteInput = z.strictObject({
	testimonial_id: segment.describe('ID of the testimonial.'),
});
const transactionsListInput = z.strictObject({ page: maybePage });
const transactionsGetInput = z.strictObject({
	transaction_id: segment.describe('ID of the Transaction.'),
});
const transactionsCreateInput = z.strictObject({
	body: z.strictObject({
		component: z.string().optional(),
		txn_id: identifier.optional(),
		agent_id: z
			.number()
			.int()
			.positive()
			.describe('User ID of the agent.')
			.optional(),
		client_id: identifier.optional(),
		side: z
			.string()
			.optional()
			.describe('The side of the transaction, for example, buy or sell.'),
		url: z
			.string()
			.optional()
			.describe(
				'The URL to the transaction in the connected transaction integration.',
			),
		name: z
			.string()
			.describe('The name of the transaction, usually the full address.'),
		status: z.string().optional().describe('The status of the transaction.'),
		type: z.string().optional().describe('The type of transaction.'),
		listing_address: z
			.string()
			.optional()
			.describe('Street address of the transaction property.'),
		listing_city: z
			.string()
			.optional()
			.describe('The city for the transaction property.'),
		listing_state: z
			.string()
			.optional()
			.describe('The state for the transaction property.'),
		listing_zip: z
			.string()
			.optional()
			.describe('The zip code for the transaction property.'),
		listing_country: z
			.string()
			.optional()
			.describe('The country for the transaction property.'),
		listing_price: z
			.string()
			.optional()
			.describe('The initial listing price of the property.'),
		listing_mls: z.string().optional().describe('The MLS ID for the property.'),
		sale_price: z
			.string()
			.describe('What the property sold for, as text.')
			.optional(),
		current_price: z
			.string()
			.optional()
			.describe('The current price of the property.'),
		commission_rate: z
			.string()
			.optional()
			.describe('The commission rate for the transaction.'),
		buyer_commission_rate: z
			.string()
			.optional()
			.describe('The buyer-specific commission rate for the transaction.'),
		seller_commission_rate: z
			.string()
			.optional()
			.describe('The seller-specific commission rate for the transaction.'),
		outside_referral: z.string().optional(),
		total_tasks: z
			.number()
			.int()
			.optional()
			.describe('The total number of tasks on the transaction.'),
		completed_tasks: z
			.number()
			.int()
			.optional()
			.describe('The number of completed tasks on the transaction.'),
		doc_count: z
			.number()
			.int()
			.optional()
			.describe('The count of documents associated with the transaction.'),
		listing_date: day
			.optional()
			.describe(
				'The initial listing date of the property in the format YYYY-MM-DD.',
			),
		listing_expiration_date: day
			.optional()
			.describe(
				'The expiration date for the listing in the format YYYY-MM-DD.',
			),
		offer_date: day
			.optional()
			.describe(
				'The date of the most recent offer on the property in the format YYYY-MM-DD.',
			),
		offer_expiration_date: day
			.optional()
			.describe(
				"The date of the most recent offer's expiration on the property in the format YYYY-MM-DD.",
			),
		inspection_date: day
			.optional()
			.describe(
				'The date for the inspection of the property in the format YYYY-MM-DD.',
			),
		occupancy_date: day
			.optional()
			.describe(
				'The date the property is available to be occupied in the format YYYY-MM-DD.',
			),
		closing_date: day
			.optional()
			.describe(
				'The closing date of the transaction in the format YYYY-MM-DD.',
			),
		contract_agreement_date: day
			.optional()
			.describe('The date the contract was accepted in the format YYYY-MM-DD.'),
		title_company: z
			.string()
			.optional()
			.describe('The company holding the title of the property.'),
	}),
});
const transactionsUpdateInput = z.strictObject({
	transaction_id: segment.describe('ID of the Transaction to update.'),
	body: some(
		z.strictObject({
			component: z.string().optional(),
			txn_id: identifier.optional(),
			agent_id: z
				.number()
				.int()
				.positive()
				.describe('User ID of the agent.')
				.optional(),
			client_id: identifier.optional(),
			side: z
				.string()
				.optional()
				.describe('The side of the transaction, for example, buy or sell.'),
			url: z
				.string()
				.optional()
				.describe(
					'The URL to the transaction in the connected transaction integration.',
				),
			name: z
				.string()
				.optional()
				.describe('The name of the transaction, usually the full address.'),
			status: z.string().optional().describe('The status of the transaction.'),
			type: z.string().optional().describe('The type of transaction.'),
			listing_address: z
				.string()
				.optional()
				.describe('Street address of the transaction property.'),
			listing_city: z
				.string()
				.optional()
				.describe('The city for the transaction property.'),
			listing_state: z
				.string()
				.optional()
				.describe('The state for the transaction property.'),
			listing_zip: z
				.string()
				.optional()
				.describe('The zip code for the transaction property.'),
			listing_country: z
				.string()
				.optional()
				.describe('The country for the transaction property.'),
			listing_price: z
				.string()
				.optional()
				.describe('The initial listing price of the property.'),
			listing_mls: z
				.string()
				.optional()
				.describe('The MLS ID for the property.'),
			sale_price: z
				.string()
				.describe('What the property sold for, as text.')
				.optional(),
			current_price: z
				.string()
				.optional()
				.describe('The current price of the property.'),
			commission_rate: z
				.string()
				.optional()
				.describe('The commission rate for the transaction.'),
			buyer_commission_rate: z
				.string()
				.optional()
				.describe('The buyer-specific commission rate for the transaction.'),
			seller_commission_rate: z
				.string()
				.optional()
				.describe('The seller-specific commission rate for the transaction.'),
			outside_referral: z.string().optional(),
			total_tasks: z
				.number()
				.int()
				.optional()
				.describe('The total number of tasks on the transaction.'),
			completed_tasks: z
				.number()
				.int()
				.optional()
				.describe('The number of completed tasks on the transaction.'),
			doc_count: z
				.number()
				.int()
				.optional()
				.describe('The count of documents associated with the transaction.'),
			listing_date: day
				.optional()
				.describe(
					'The initial listing date of the property in the format YYYY-MM-DD.',
				),
			listing_expiration_date: day
				.optional()
				.describe(
					'The expiration date for the listing in the format YYYY-MM-DD.',
				),
			offer_date: day
				.optional()
				.describe(
					'The date of the most recent offer on the property in the format YYYY-MM-DD.',
				),
			offer_expiration_date: day
				.optional()
				.describe(
					"The date of the most recent offer's expiration on the property in the format YYYY-MM-DD.",
				),
			inspection_date: day
				.optional()
				.describe(
					'The date for the inspection of the property in the format YYYY-MM-DD.',
				),
			occupancy_date: day
				.optional()
				.describe(
					'The date the property is available to be occupied in the format YYYY-MM-DD.',
				),
			closing_date: day
				.optional()
				.describe(
					'The closing date of the transaction in the format YYYY-MM-DD.',
				),
			contract_agreement_date: day
				.optional()
				.describe(
					'The date the contract was accepted in the format YYYY-MM-DD.',
				),
			title_company: z
				.string()
				.optional()
				.describe('The company holding the title of the property.'),
		}),
	),
});
const transactionsDeleteInput = z.strictObject({
	transaction_id: segment.describe('ID of the Transaction.'),
});
const transactionsListUsersInput = z.strictObject({ page: maybePage });
const transactionsGetUserInput = z.strictObject({
	transaction_user_id: segment.describe(
		'ID of the User/Transaction relationship.',
	),
});
const transactionsAddUserInput = z.strictObject({
	body: z.strictObject({
		user_id: z
			.number()
			.int()
			.positive()
			.describe('The id of the user being updated.'),
		transaction_id: z
			.number()
			.int()
			.positive()
			.describe('ID of the transaction.'),
		role: z.string().min(1).describe('Such as agent.'),
	}),
});
const transactionsUpdateUserInput = z.strictObject({
	transaction_user_id: segment.describe(
		'ID of the User/Transaction relationship to update.',
	),
	body: z.strictObject({
		user_id: z
			.number()
			.int()
			.positive()
			.describe('The id of the user being updated.'),
	}),
});
const transactionsRemoveUserInput = z.strictObject({
	transaction_user_id: segment.describe(
		'ID of the User/Transaction relationship.',
	),
});
const transactionsListContactsInput = z.strictObject({ page: maybePage });
const transactionsGetContactInput = z.strictObject({
	transaction_contact_id: segment.describe(
		'ID of the Contact/Transaction relationship.',
	),
});
const transactionsAddContactInput = z.strictObject({
	body: z.strictObject({
		contact_id: z
			.number()
			.int()
			.positive()
			.describe(
				'The id of the contact that is being added to the transaction.',
			),
		transaction_id: z
			.number()
			.int()
			.positive()
			.describe('ID of the transaction.'),
		role: z.string().min(1).describe('Such as buyer or seller.'),
	}),
});
const transactionsUpdateContactInput = z.strictObject({
	transaction_contact_id: segment.describe(
		'ID of the Contact/Transaction relationship to update.',
	),
	body: z.strictObject({
		contact_id: z
			.number()
			.int()
			.positive()
			.describe('The id of the contact being updated.'),
	}),
});
const transactionsRemoveContactInput = z.strictObject({
	transaction_contact_id: segment.describe(
		'ID of the Contact/Transaction relationship.',
	),
});
const superAccountListAccountsInput = z.strictObject({ page: page });
const superAccountListUsersInput = z.strictObject({
	external_ids: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('IDs from your own system.'),
	external_ids_2: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Second IDs from your own system.'),
	user_ids: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('User IDs in BoldTrail.'),
	account_ids: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Child accounts, from superAccount.listAccounts.'),
	page: page,
});
const superAccountListVacationsInput = z.strictObject({ page: maybePage });
const superAccountTransferContactInput = z.strictObject({
	body: z.strictObject({
		from_account_id: identifier.describe(
			'Child account ID where you are transferring the contact from.',
		),
		to_account_id: identifier.describe(
			'Child account ID where you are transferring the contact to.',
		),
		to_agent_id: identifier.describe(
			'The user ID of the agent the contact will be assigned to in the `to_account`.',
		),
		to_lender_id: identifier
			.optional()
			.describe(
				'The user ID of the lender the contact will be assigned to in the `to_account`. If no lender ID is specified and the contact is currently assigned to a lender in the `from_account`, the contact will no longer be assigned to a lender in the `to_account`.',
			),
		contact_id: identifier.describe(
			'ID of the contact you want to transfer from the `from_account`.',
		),
	}),
});
const superAccountArchiveContactsInput = z.strictObject({
	body: z.strictObject({
		account_id: z
			.number()
			.int()
			.positive()
			.describe('The child account the contacts are in.'),
		contact_ids: ids.describe(
			'Array of contact ids that should be archiveded.',
		),
	}),
});
const superAccountDeleteContactsInput = z.strictObject({
	body: z.strictObject({
		account_id: z
			.number()
			.int()
			.positive()
			.describe('The child account the contacts are in.'),
		contact_ids: ids.describe(
			'Array of contact ids that should be archiveded.',
		),
	}),
});
const superAccountRefreshCampaignsInput = z.strictObject({
	body: z.strictObject({
		account_id: z
			.number()
			.int()
			.positive()
			.describe(
				'The child account. All of them at once is left out on purpose.',
			),
		campaign_ids: ids.describe('Which campaigns.'),
		ignoreLock: z
			.boolean()
			.describe(
				'true gives them the status of the super account campaign. false is sent when you leave it out.',
			)
			.optional(),
		forceStatus: z
			.boolean()
			.describe(
				'true forces them on or off. false is sent when you leave it out.',
			)
			.optional(),
	}),
});
const superAccountRefreshTemplatesInput = z.strictObject({
	body: z.strictObject({
		account_id: ids.describe(
			'The child accounts. BoldTrail would take all of them when this is missing.',
		),
	}),
});
const superAccountSyncScheduledEmailInput = z.strictObject({
	body: z.strictObject({
		scheduledEmailId: identifier.describe(
			'The ID of the scheduled email to sync',
		),
	}),
});
const superAccountSyncScheduledEmailToUsersInput = z.strictObject({
	body: z.strictObject({
		scheduledEmailId: identifier.describe(
			'The ID of the scheduled email to sync',
		),
		user_ids: ids.max(10000).describe('Array of user IDs to sync the email to'),
	}),
});
const superAccountDeleteSyncedEmailInput = z.strictObject({
	body: z.strictObject({
		scheduledEmailId: identifier.describe(
			'The ID of the scheduled email to sync',
		),
	}),
});
export const kvcoreEndpointInputSchemas: {
	'contacts.list': typeof contactsListInput;
	'contacts.get': typeof contactsGetInput;
	'contacts.create': typeof contactsCreateInput;
	'contacts.createLead': typeof contactsCreateLeadInput;
	'contacts.update': typeof contactsUpdateInput;
	'contacts.updateSettings': typeof contactsUpdateSettingsInput;
	'contacts.delete': typeof contactsDeleteInput;
	'contacts.listListingViews': typeof contactsListListingViewsInput;
	'contacts.recordListingView': typeof contactsRecordListingViewInput;
	'contacts.listMarketReports': typeof contactsListMarketReportsInput;
	'contacts.listTags': typeof contactsListTagsInput;
	'contacts.addTags': typeof contactsAddTagsInput;
	'contacts.removeTags': typeof contactsRemoveTagsInput;
	'contacts.sendEmail': typeof contactsSendEmailInput;
	'contacts.sendText': typeof contactsSendTextInput;
	'contacts.scheduleCall': typeof contactsScheduleCallInput;
	'contacts.askQuestion': typeof contactsAskQuestionInput;
	'contacts.requestShowing': typeof contactsRequestShowingInput;
	'notes.list': typeof notesListInput;
	'notes.get': typeof notesGetInput;
	'notes.create': typeof notesCreateInput;
	'notes.update': typeof notesUpdateInput;
	'calls.list': typeof callsListInput;
	'calls.get': typeof callsGetInput;
	'calls.log': typeof callsLogInput;
	'calls.logUnanswered': typeof callsLogUnansweredInput;
	'calls.update': typeof callsUpdateInput;
	'searchAlerts.list': typeof searchAlertsListInput;
	'searchAlerts.listResults': typeof searchAlertsListResultsInput;
	'searchAlerts.create': typeof searchAlertsCreateInput;
	'searchAlerts.update': typeof searchAlertsUpdateInput;
	'searchAlerts.delete': typeof searchAlertsDeleteInput;
	'searchAlerts.send': typeof searchAlertsSendInput;
	'listings.list': typeof listingsListInput;
	'listings.get': typeof listingsGetInput;
	'listings.listPropertyTypes': typeof listingsListPropertyTypesInput;
	'listings.create': typeof listingsCreateInput;
	'listings.update': typeof listingsUpdateInput;
	'listings.delete': typeof listingsDeleteInput;
	'openHouses.list': typeof openHousesListInput;
	'openHouses.listContacts': typeof openHousesListContactsInput;
	'offices.list': typeof officesListInput;
	'offices.get': typeof officesGetInput;
	'offices.create': typeof officesCreateInput;
	'offices.update': typeof officesUpdateInput;
	'offices.delete': typeof officesDeleteInput;
	'offices.addUser': typeof officesAddUserInput;
	'offices.updateUser': typeof officesUpdateUserInput;
	'offices.removeUser': typeof officesRemoveUserInput;
	'teams.list': typeof teamsListInput;
	'teams.get': typeof teamsGetInput;
	'teams.create': typeof teamsCreateInput;
	'teams.update': typeof teamsUpdateInput;
	'teams.delete': typeof teamsDeleteInput;
	'teams.addUser': typeof teamsAddUserInput;
	'teams.removeUser': typeof teamsRemoveUserInput;
	'users.list': typeof usersListInput;
	'users.get': typeof usersGetInput;
	'users.create': typeof usersCreateInput;
	'users.updateProfile': typeof usersUpdateProfileInput;
	'users.update': typeof usersUpdateInput;
	'users.delete': typeof usersDeleteInput;
	'users.listScheduledDeletions': typeof usersListScheduledDeletionsInput;
	'users.scheduleDeletion': typeof usersScheduleDeletionInput;
	'users.getVacation': typeof usersGetVacationInput;
	'users.setVacation': typeof usersSetVacationInput;
	'users.getDetails': typeof usersGetDetailsInput;
	'users.updateDetails': typeof usersUpdateDetailsInput;
	'users.setSender': typeof usersSetSenderInput;
	'users.listEntities': typeof usersListEntitiesInput;
	'users.getWebsite': typeof usersGetWebsiteInput;
	'users.listTasks': typeof usersListTasksInput;
	'users.listCalls': typeof usersListCallsInput;
	'users.getPipeline': typeof usersGetPipelineInput;
	'users.getCourseStatus': typeof usersGetCourseStatusInput;
	'languages.list': typeof languagesListInput;
	'users.listLanguages': typeof usersListLanguagesInput;
	'users.addLanguage': typeof usersAddLanguageInput;
	'users.removeLanguage': typeof usersRemoveLanguageInput;
	'websites.getForOffice': typeof websitesGetForOfficeInput;
	'websites.getForTeam': typeof websitesGetForTeamInput;
	'testimonials.list': typeof testimonialsListInput;
	'testimonials.get': typeof testimonialsGetInput;
	'testimonials.create': typeof testimonialsCreateInput;
	'testimonials.update': typeof testimonialsUpdateInput;
	'testimonials.delete': typeof testimonialsDeleteInput;
	'transactions.list': typeof transactionsListInput;
	'transactions.get': typeof transactionsGetInput;
	'transactions.create': typeof transactionsCreateInput;
	'transactions.update': typeof transactionsUpdateInput;
	'transactions.delete': typeof transactionsDeleteInput;
	'transactions.listUsers': typeof transactionsListUsersInput;
	'transactions.getUser': typeof transactionsGetUserInput;
	'transactions.addUser': typeof transactionsAddUserInput;
	'transactions.updateUser': typeof transactionsUpdateUserInput;
	'transactions.removeUser': typeof transactionsRemoveUserInput;
	'transactions.listContacts': typeof transactionsListContactsInput;
	'transactions.getContact': typeof transactionsGetContactInput;
	'transactions.addContact': typeof transactionsAddContactInput;
	'transactions.updateContact': typeof transactionsUpdateContactInput;
	'transactions.removeContact': typeof transactionsRemoveContactInput;
	'superAccount.listAccounts': typeof superAccountListAccountsInput;
	'superAccount.listUsers': typeof superAccountListUsersInput;
	'superAccount.listVacations': typeof superAccountListVacationsInput;
	'superAccount.transferContact': typeof superAccountTransferContactInput;
	'superAccount.archiveContacts': typeof superAccountArchiveContactsInput;
	'superAccount.deleteContacts': typeof superAccountDeleteContactsInput;
	'superAccount.refreshCampaigns': typeof superAccountRefreshCampaignsInput;
	'superAccount.refreshTemplates': typeof superAccountRefreshTemplatesInput;
	'superAccount.syncScheduledEmail': typeof superAccountSyncScheduledEmailInput;
	'superAccount.syncScheduledEmailToUsers': typeof superAccountSyncScheduledEmailToUsersInput;
	'superAccount.deleteSyncedEmail': typeof superAccountDeleteSyncedEmailInput;
} = {
	'contacts.list': contactsListInput,
	'contacts.get': contactsGetInput,
	'contacts.create': contactsCreateInput,
	'contacts.createLead': contactsCreateLeadInput,
	'contacts.update': contactsUpdateInput,
	'contacts.updateSettings': contactsUpdateSettingsInput,
	'contacts.delete': contactsDeleteInput,
	'contacts.listListingViews': contactsListListingViewsInput,
	'contacts.recordListingView': contactsRecordListingViewInput,
	'contacts.listMarketReports': contactsListMarketReportsInput,
	'contacts.listTags': contactsListTagsInput,
	'contacts.addTags': contactsAddTagsInput,
	'contacts.removeTags': contactsRemoveTagsInput,
	'contacts.sendEmail': contactsSendEmailInput,
	'contacts.sendText': contactsSendTextInput,
	'contacts.scheduleCall': contactsScheduleCallInput,
	'contacts.askQuestion': contactsAskQuestionInput,
	'contacts.requestShowing': contactsRequestShowingInput,
	'notes.list': notesListInput,
	'notes.get': notesGetInput,
	'notes.create': notesCreateInput,
	'notes.update': notesUpdateInput,
	'calls.list': callsListInput,
	'calls.get': callsGetInput,
	'calls.log': callsLogInput,
	'calls.logUnanswered': callsLogUnansweredInput,
	'calls.update': callsUpdateInput,
	'searchAlerts.list': searchAlertsListInput,
	'searchAlerts.listResults': searchAlertsListResultsInput,
	'searchAlerts.create': searchAlertsCreateInput,
	'searchAlerts.update': searchAlertsUpdateInput,
	'searchAlerts.delete': searchAlertsDeleteInput,
	'searchAlerts.send': searchAlertsSendInput,
	'listings.list': listingsListInput,
	'listings.get': listingsGetInput,
	'listings.listPropertyTypes': listingsListPropertyTypesInput,
	'listings.create': listingsCreateInput,
	'listings.update': listingsUpdateInput,
	'listings.delete': listingsDeleteInput,
	'openHouses.list': openHousesListInput,
	'openHouses.listContacts': openHousesListContactsInput,
	'offices.list': officesListInput,
	'offices.get': officesGetInput,
	'offices.create': officesCreateInput,
	'offices.update': officesUpdateInput,
	'offices.delete': officesDeleteInput,
	'offices.addUser': officesAddUserInput,
	'offices.updateUser': officesUpdateUserInput,
	'offices.removeUser': officesRemoveUserInput,
	'teams.list': teamsListInput,
	'teams.get': teamsGetInput,
	'teams.create': teamsCreateInput,
	'teams.update': teamsUpdateInput,
	'teams.delete': teamsDeleteInput,
	'teams.addUser': teamsAddUserInput,
	'teams.removeUser': teamsRemoveUserInput,
	'users.list': usersListInput,
	'users.get': usersGetInput,
	'users.create': usersCreateInput,
	'users.updateProfile': usersUpdateProfileInput,
	'users.update': usersUpdateInput,
	'users.delete': usersDeleteInput,
	'users.listScheduledDeletions': usersListScheduledDeletionsInput,
	'users.scheduleDeletion': usersScheduleDeletionInput,
	'users.getVacation': usersGetVacationInput,
	'users.setVacation': usersSetVacationInput,
	'users.getDetails': usersGetDetailsInput,
	'users.updateDetails': usersUpdateDetailsInput,
	'users.setSender': usersSetSenderInput,
	'users.listEntities': usersListEntitiesInput,
	'users.getWebsite': usersGetWebsiteInput,
	'users.listTasks': usersListTasksInput,
	'users.listCalls': usersListCallsInput,
	'users.getPipeline': usersGetPipelineInput,
	'users.getCourseStatus': usersGetCourseStatusInput,
	'languages.list': languagesListInput,
	'users.listLanguages': usersListLanguagesInput,
	'users.addLanguage': usersAddLanguageInput,
	'users.removeLanguage': usersRemoveLanguageInput,
	'websites.getForOffice': websitesGetForOfficeInput,
	'websites.getForTeam': websitesGetForTeamInput,
	'testimonials.list': testimonialsListInput,
	'testimonials.get': testimonialsGetInput,
	'testimonials.create': testimonialsCreateInput,
	'testimonials.update': testimonialsUpdateInput,
	'testimonials.delete': testimonialsDeleteInput,
	'transactions.list': transactionsListInput,
	'transactions.get': transactionsGetInput,
	'transactions.create': transactionsCreateInput,
	'transactions.update': transactionsUpdateInput,
	'transactions.delete': transactionsDeleteInput,
	'transactions.listUsers': transactionsListUsersInput,
	'transactions.getUser': transactionsGetUserInput,
	'transactions.addUser': transactionsAddUserInput,
	'transactions.updateUser': transactionsUpdateUserInput,
	'transactions.removeUser': transactionsRemoveUserInput,
	'transactions.listContacts': transactionsListContactsInput,
	'transactions.getContact': transactionsGetContactInput,
	'transactions.addContact': transactionsAddContactInput,
	'transactions.updateContact': transactionsUpdateContactInput,
	'transactions.removeContact': transactionsRemoveContactInput,
	'superAccount.listAccounts': superAccountListAccountsInput,
	'superAccount.listUsers': superAccountListUsersInput,
	'superAccount.listVacations': superAccountListVacationsInput,
	'superAccount.transferContact': superAccountTransferContactInput,
	'superAccount.archiveContacts': superAccountArchiveContactsInput,
	'superAccount.deleteContacts': superAccountDeleteContactsInput,
	'superAccount.refreshCampaigns': superAccountRefreshCampaignsInput,
	'superAccount.refreshTemplates': superAccountRefreshTemplatesInput,
	'superAccount.syncScheduledEmail': superAccountSyncScheduledEmailInput,
	'superAccount.syncScheduledEmailToUsers':
		superAccountSyncScheduledEmailToUsersInput,
	'superAccount.deleteSyncedEmail': superAccountDeleteSyncedEmailInput,
};
const contactsListOutput = z.looseObject({
	current_page: numeric.nullish(),
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			external_vendor_id: reference.nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
			status: numeric.nullish(),
			deal_type: z.string().nullish(),
			source: z.string().nullish(),
			registered: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			assigned_agent_id: reference.nullish(),
			assigned_agent_external_id: reference.nullish(),
		}),
	),
	first_page_url: z.string().nullish(),
	from: numeric.nullish(),
	last_page: numeric.nullish(),
	last_page_url: z.string().nullish(),
	next_page_url: z.string().nullish(),
	path: z.string().nullish(),
	per_page: numeric.nullish(),
	prev_page_url: z.string().nullish(),
	to: numeric.nullish(),
	total: numeric.nullish(),
});
const contactsGetOutput = z.looseObject({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	cell_phone_1: numeric.nullish(),
	cell_phone_2: z.json().nullish(),
	home_phone: numeric.nullish(),
	work_phone: numeric.nullish(),
	deal_type: z.string().nullish(),
	status: numeric.nullish(),
	rating: numeric.nullish(),
	source: z.string().nullish(),
	system_source: z.string().nullish(),
	capture_method: z.json().nullish(),
	registered: z.string().nullish(),
	email_optin: numeric.nullish(),
	phone_on: numeric.nullish(),
	text_on: numeric.nullish(),
	tcpa_optin_date: z.json().nullish(),
	avg_price: numeric.nullish(),
	avg_beds: numeric.nullish(),
	avg_baths: numeric.nullish(),
	is_private: numeric.nullish(),
	active_mls_id: reference.nullish(),
	assigned_agent_id: reference.nullish(),
	assigned_agent_external_id: reference.nullish(),
	assigned_agent_external_id_2: z.json().nullish(),
	last_call: z.json().nullish(),
	last_visit: z.json().nullish(),
	referrer: z.json().nullish(),
	external_vendor_id: reference.nullish(),
	owned_by_assigned: z.json().nullish(),
	behavior_alerts_on: numeric.nullish(),
	valuation_optin: numeric.nullish(),
	caslConsentType: z.json().nullish(),
	casl_subscription_date: z.json().nullish(),
	primary_city: z.json().nullish(),
	primary_state: z.json().nullish(),
	primary_zip: z.json().nullish(),
	primary_address: z.json().nullish(),
	spouse_first_name: z.json().nullish(),
	spouse_last_name: z.json().nullish(),
	spouse_phone: z.json().nullish(),
	spouse_birthday: z.json().nullish(),
	spouse_email: z.json().nullish(),
	title: z.json().nullish(),
	birthday: z.json().nullish(),
	gender: z.json().nullish(),
	lang: z.json().nullish(),
	poi_address: z.json().nullish(),
	poi_city: z.json().nullish(),
	poi_state: z.json().nullish(),
	poi_zip: z.json().nullish(),
	second_email: z.json().nullish(),
	idealestate_id: reference.nullish(),
	idealestate_summary: z.json().nullish(),
	ip_address: z.json().nullish(),
	fax: z.json().nullish(),
	last_closing_date: z.json().nullish(),
	spouse_title: z.json().nullish(),
	id: reference.nullish(),
	updated_at: z.string().nullish(),
	created_at: z.string().nullish(),
});
const contactsCreateOutput = z.looseObject({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	cell_phone_1: numeric.nullish(),
	home_phone: numeric.nullish(),
	work_phone: numeric.nullish(),
	deal_type: z.string().nullish(),
	status: numeric.nullish(),
	rating: numeric.nullish(),
	source: z.json().nullish(),
	capture_method: z.json().nullish(),
	email_optin: numeric.nullish(),
	phone_on: numeric.nullish(),
	text_on: numeric.nullish(),
	tcpa_optin_date: z.string().nullish(),
	avg_price: numeric.nullish(),
	avg_beds: numeric.nullish(),
	avg_baths: numeric.nullish(),
	is_private: numeric.nullish(),
	active_mls_id: reference.nullish(),
	assigned_agent_id: reference.nullish(),
	primary_city: z.json().nullish(),
	primary_state: z.json().nullish(),
	primary_zip: z.json().nullish(),
	primary_address: z.json().nullish(),
	spouse_first_name: z.json().nullish(),
	spouse_last_name: z.json().nullish(),
	spouse_phone: z.json().nullish(),
	title: z.json().nullish(),
	birthday: z.json().nullish(),
	gender: z.json().nullish(),
	poi_address: z.json().nullish(),
	poi_city: z.json().nullish(),
	poi_state: z.json().nullish(),
	poi_zip: z.json().nullish(),
	second_email: z.json().nullish(),
	hashtags: z.string().nullish(),
	fax: z.json().nullish(),
	last_closing_date: z.json().nullish(),
	spouse_title: z.json().nullish(),
	id: reference.nullish(),
});
const contactsCreateLeadOutput = z.looseObject({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	cell_phone_1: numeric.nullish(),
	home_phone: numeric.nullish(),
	work_phone: numeric.nullish(),
	deal_type: z.string().nullish(),
	status: numeric.nullish(),
	rating: numeric.nullish(),
	source: z.json().nullish(),
	capture_method: z.json().nullish(),
	email_optin: numeric.nullish(),
	phone_on: numeric.nullish(),
	text_on: numeric.nullish(),
	tcpa_optin_date: z.string().nullish(),
	avg_price: numeric.nullish(),
	avg_beds: numeric.nullish(),
	avg_baths: numeric.nullish(),
	is_private: numeric.nullish(),
	active_mls_id: reference.nullish(),
	assigned_agent_id: reference.nullish(),
	primary_city: z.json().nullish(),
	primary_state: z.json().nullish(),
	primary_zip: z.json().nullish(),
	primary_address: z.json().nullish(),
	spouse_first_name: z.json().nullish(),
	spouse_last_name: z.json().nullish(),
	spouse_phone: z.json().nullish(),
	title: z.json().nullish(),
	birthday: z.json().nullish(),
	gender: z.json().nullish(),
	poi_address: z.json().nullish(),
	poi_city: z.json().nullish(),
	poi_state: z.json().nullish(),
	poi_zip: z.json().nullish(),
	second_email: z.json().nullish(),
	hashtags: z.string().nullish(),
	fax: z.json().nullish(),
	last_closing_date: z.json().nullish(),
	spouse_title: z.json().nullish(),
	id: reference.nullish(),
});
const contactsUpdateOutput = z.looseObject({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	cell_phone_1: numeric.nullish(),
	home_phone: numeric.nullish(),
	work_phone: numeric.nullish(),
	deal_type: z.string().nullish(),
	status: numeric.nullish(),
	rating: numeric.nullish(),
	source: z.json().nullish(),
	capture_method: z.json().nullish(),
	email_optin: numeric.nullish(),
	phone_on: numeric.nullish(),
	text_on: numeric.nullish(),
	tcpa_optin_date: z.string().nullish(),
	avg_price: numeric.nullish(),
	avg_beds: numeric.nullish(),
	avg_baths: numeric.nullish(),
	is_private: numeric.nullish(),
	active_mls_id: reference.nullish(),
	assigned_agent_id: reference.nullish(),
	primary_city: z.json().nullish(),
	primary_state: z.json().nullish(),
	primary_zip: z.json().nullish(),
	primary_address: z.json().nullish(),
	spouse_first_name: z.json().nullish(),
	spouse_last_name: z.json().nullish(),
	spouse_phone: z.json().nullish(),
	title: z.json().nullish(),
	birthday: z.json().nullish(),
	gender: z.json().nullish(),
	poi_address: z.json().nullish(),
	poi_city: z.json().nullish(),
	poi_state: z.json().nullish(),
	poi_zip: z.json().nullish(),
	second_email: z.json().nullish(),
	fax: z.json().nullish(),
	last_closing_date: z.json().nullish(),
	spouse_title: z.json().nullish(),
	id: reference.nullish(),
});
const contactsUpdateSettingsOutput = z.looseObject({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	cell_phone_1: numeric.nullish(),
	home_phone: numeric.nullish(),
	work_phone: numeric.nullish(),
	deal_type: z.string().nullish(),
	status: numeric.nullish(),
	rating: numeric.nullish(),
	source: z.json().nullish(),
	capture_method: z.json().nullish(),
	email_optin: numeric.nullish(),
	phone_on: numeric.nullish(),
	text_on: numeric.nullish(),
	tcpa_optin_date: z.string().nullish(),
	avg_price: numeric.nullish(),
	avg_beds: numeric.nullish(),
	avg_baths: numeric.nullish(),
	is_private: numeric.nullish(),
	active_mls_id: reference.nullish(),
	assigned_agent_id: reference.nullish(),
	primary_city: z.json().nullish(),
	primary_state: z.json().nullish(),
	primary_zip: z.json().nullish(),
	primary_address: z.json().nullish(),
	spouse_first_name: z.json().nullish(),
	spouse_last_name: z.json().nullish(),
	spouse_phone: z.json().nullish(),
	title: z.json().nullish(),
	birthday: z.json().nullish(),
	gender: z.json().nullish(),
	poi_address: z.json().nullish(),
	poi_city: z.json().nullish(),
	poi_state: z.json().nullish(),
	poi_zip: z.json().nullish(),
	second_email: z.json().nullish(),
	fax: z.json().nullish(),
	last_closing_date: z.json().nullish(),
	spouse_title: z.json().nullish(),
	id: reference.nullish(),
});
const contactsDeleteOutput = z.null();
const contactsListListingViewsOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		contact_id: reference.nullish(),
		listing_hash: z.json().nullish(),
		mls_service_id: reference.nullish(),
		mls_id: reference.nullish(),
		saved: numeric.nullish(),
		total_views: numeric.nullish(),
		viewed_date: numeric.nullish(),
		views_today: numeric.nullish(),
		views_this_week: numeric.nullish(),
		onmobile: numeric.nullish(),
		mobile_views: numeric.nullish(),
		comments: z.json().nullish(),
		deleted_at: z.json().nullish(),
	}),
);
const contactsRecordListingViewOutput = z.looseObject({
	lead_id: reference.nullish(),
	mls_id: reference.nullish(),
	mobile: z.boolean().nullish(),
	comments: z.string().nullish(),
	save: z.boolean().nullish(),
});
const contactsListMarketReportsOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		contact_id: reference.nullish(),
		area: z.string().nullish(),
		city: z.json().nullish(),
		state: z.string().nullish(),
		zip: z.json().nullish(),
		county: z.json().nullish(),
		neighborhood: z.json().nullish(),
		category: z.string().nullish(),
		value: z.string().nullish(),
		frequency: numeric.nullish(),
		last_sent: z.json().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		deleted_at: z.json().nullish(),
		saved: numeric.nullish(),
		polygon_key: z.json().nullish(),
	}),
);
const contactsListTagsOutput = z.looseObject({
	contact_id: reference.nullish(),
	tags: z
		.array(
			z.looseObject({ name: z.string().nullish(), locked: numeric.nullish() }),
		)
		.nullish(),
});
const contactsAddTagsOutput = z.looseObject({
	contact_id: reference.nullish(),
	tags: z
		.array(
			z.looseObject({ name: z.string().nullish(), locked: numeric.nullish() }),
		)
		.nullish(),
});
const contactsRemoveTagsOutput = z.looseObject({
	contact_id: reference.nullish(),
	tags: z
		.array(
			z.looseObject({ name: z.string().nullish(), locked: numeric.nullish() }),
		)
		.nullish(),
});
const contactsSendEmailOutput = z.looseObject({
	subject: z.string().nullish(),
	message: z.string().nullish(),
});
const contactsSendTextOutput = z.looseObject({ message: z.string().nullish() });
const contactsScheduleCallOutput = z.looseObject({
	leadId: reference.nullish(),
	note: z.string().nullish(),
	reminderDate: z.string().nullish(),
	reminderTime: z.string().nullish(),
	repeatTimeframe: numeric.nullish(),
	repeatTimes: numeric.nullish(),
	repeatCalls: z.boolean().nullish(),
});
const contactsAskQuestionOutput = z.looseObject({
	website_id: reference.nullish(),
	mls_id: reference.nullish(),
	question: z.string().nullish(),
});
const contactsRequestShowingOutput = z.looseObject({
	mls_id: reference.nullish(),
	question: z.string().nullish(),
	date: z.string().nullish(),
});
const notesListOutput = z.array(
	z.looseObject({
		action_id: reference.nullish(),
		date: z.string().nullish(),
		title: z.string().nullish(),
		details: z.string().nullish(),
		action_owner_user_id: reference.nullish(),
	}),
);
const notesGetOutput = z.looseObject({
	action_id: reference.nullish(),
	date: z.string().nullish(),
	title: z.string().nullish(),
	details: z.string().nullish(),
	action_owner_user_id: reference.nullish(),
});
const notesCreateOutput = z.looseObject({
	action_id: reference.nullish(),
	date: z.string().nullish(),
	title: z.string().nullish(),
	details: z.string().nullish(),
	action_owner_user_id: reference.nullish(),
});
const notesUpdateOutput = z.looseObject({
	action_id: reference.nullish(),
	date: z.string().nullish(),
	title: z.string().nullish(),
	details: z.string().nullish(),
	action_owner_user_id: reference.nullish(),
});
const callsListOutput = z.array(
	z.looseObject({
		action_id: reference.nullish(),
		date: z.string().nullish(),
		action_owner_user_id: reference.nullish(),
		direction: z.string().nullish(),
		result: numeric.nullish(),
		recording_url: z.string().nullish(),
		notes: z.string().nullish(),
	}),
);
const callsGetOutput = z.looseObject({
	action_id: reference.nullish(),
	date: z.string().nullish(),
	action_owner_user_id: reference.nullish(),
	direction: z.string().nullish(),
	result: numeric.nullish(),
	recording_url: z.string().nullish(),
	notes: z.string().nullish(),
});
const callsLogOutput = z.looseObject({
	action_id: reference.nullish(),
	date: z.string().nullish(),
	action_owner_user_id: reference.nullish(),
	direction: z.string().nullish(),
	result: numeric.nullish(),
	recording_url: z.string().nullish(),
	notes: z.string().nullish(),
});
const callsLogUnansweredOutput = z.looseObject({
	action_id: reference.nullish(),
	date: z.string().nullish(),
	action_owner_user_id: reference.nullish(),
	direction: z.string().nullish(),
	result: numeric.nullish(),
	recording_url: z.string().nullish(),
	notes: z.string().nullish(),
});
const callsUpdateOutput = z.looseObject({
	action_id: reference.nullish(),
	date: z.string().nullish(),
	action_owner_user_id: reference.nullish(),
	direction: z.string().nullish(),
	result: numeric.nullish(),
	recording_url: z.string().nullish(),
	notes: z.string().nullish(),
});
const searchAlertsListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		contact_id: reference.nullish(),
		number: numeric.nullish(),
		active: numeric.nullish(),
		mls_service_id: reference.nullish(),
		name: z.json().nullish(),
		areas: z.string().nullish(),
		types: z.string().nullish(),
		options: z.string().nullish(),
		beds: numeric.nullish(),
		baths: numeric.nullish(),
		min_price: numeric.nullish(),
		max_price: numeric.nullish(),
		min_acres: numeric.nullish(),
		max_acres: numeric.nullish(),
		min_sqft: numeric.nullish(),
		max_sqft: numeric.nullish(),
		min_year: numeric.nullish(),
		max_year: numeric.nullish(),
		last_sent: z.json().nullish(),
		last_checked: z.string().nullish(),
		frequency: z.string().nullish(),
		email_cc: z.string().nullish(),
		sent_listings: z.json().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		deleted_at: z.json().nullish(),
		polygons: z.array(z.json()).nullish(),
		include_agency_open_houses: numeric.nullish(),
		half_baths: numeric.nullish(),
		last_updated_by: z.string().nullish(),
		hashtag_searchalert_id: reference.nullish(),
		sold: numeric.nullish(),
	}),
);
const searchAlertsListResultsOutput = anyReply;
const searchAlertsCreateOutput = openReply;
const searchAlertsUpdateOutput = openReply;
const searchAlertsDeleteOutput = openReply;
const searchAlertsSendOutput = openReply;
const listingsListOutput = z.looseObject({
	current_page: numeric.nullish(),
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			manualType: z.string().nullish(),
			type: z.json().nullish(),
			address: z.string().nullish(),
			city: z.string().nullish(),
			state: z.string().nullish(),
			zip: numeric.nullish(),
			county: z.json().nullish(),
			area: z.json().nullish(),
			neighborhood: z.json().nullish(),
			acerage: z.json().nullish(),
			footage: z.json().nullish(),
			price: numeric.nullish(),
			taxes: z.json().nullish(),
			yearbuilt: z.json().nullish(),
			listingdate: numeric.nullish(),
			lat: z.json().nullish(),
			long: z.json().nullish(),
			walkscore: z.json().nullish(),
			virtualtour: z.json().nullish(),
			style: z.json().nullish(),
			remarks: z.json().nullish(),
			coverphoto_thumbnail_url: z.string().nullish(),
			coverphoto_url: z.string().nullish(),
			photos: z
				.array(
					z.looseObject({
						url: z.string().nullish(),
						hidden: z.boolean().nullish(),
					}),
				)
				.nullish(),
			sold_price: z.json().nullish(),
			sold_remarks: z.json().nullish(),
			sold_date: z.json().nullish(),
			elementaryschool: z.json().nullish(),
			highschool: z.json().nullish(),
			middleschool: z.json().nullish(),
			airconditioning: numeric.nullish(),
			basement: numeric.nullish(),
			baths: numeric.nullish(),
			beds: numeric.nullish(),
			deck: numeric.nullish(),
			fireplace: numeric.nullish(),
			fixerupper: numeric.nullish(),
			foreclosure: numeric.nullish(),
			furnished: numeric.nullish(),
			garage: numeric.nullish(),
			golf: numeric.nullish(),
			green: numeric.nullish(),
			halfbaths: numeric.nullish(),
			hoa: numeric.nullish(),
			horse: numeric.nullish(),
			masteronmain: numeric.nullish(),
			newconstruction: numeric.nullish(),
			pets: numeric.nullish(),
			pool: numeric.nullish(),
			sellerfinance: numeric.nullish(),
			shortsale: numeric.nullish(),
			stories: numeric.nullish(),
			totalrooms: numeric.nullish(),
			views: numeric.nullish(),
			adult: numeric.nullish(),
			leasetoown: numeric.nullish(),
			expiration_date: z.json().nullish(),
			mls: z.json().nullish(),
			mls_id: reference.nullish(),
			user_id: reference.nullish(),
			status: numeric.nullish(),
		}),
	),
	first_page_url: z.string().nullish(),
	from: z.json().nullish(),
	last_page: numeric.nullish(),
	last_page_url: z.string().nullish(),
	next_page_url: z.string().nullish(),
	path: z.string().nullish(),
	per_page: numeric.nullish(),
	prev_page_url: z.string().nullish(),
	to: z.json().nullish(),
	total: numeric.nullish(),
});
const listingsGetOutput = z.looseObject({
	id: reference.nullish(),
	manualType: z.string().nullish(),
	type: z.json().nullish(),
	address: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip: numeric.nullish(),
	county: z.json().nullish(),
	area: z.json().nullish(),
	neighborhood: z.json().nullish(),
	acerage: z.json().nullish(),
	footage: z.json().nullish(),
	price: numeric.nullish(),
	taxes: z.json().nullish(),
	yearbuilt: z.json().nullish(),
	listingdate: numeric.nullish(),
	lat: z.json().nullish(),
	long: z.json().nullish(),
	walkscore: z.json().nullish(),
	virtualtour: z.json().nullish(),
	style: z.json().nullish(),
	remarks: z.json().nullish(),
	coverphoto_thumbnail_url: z.string().nullish(),
	coverphoto_url: z.string().nullish(),
	photos: z
		.array(
			z.looseObject({
				url: z.string().nullish(),
				hidden: z.boolean().nullish(),
			}),
		)
		.nullish(),
	sold_price: z.json().nullish(),
	sold_remarks: z.json().nullish(),
	sold_date: z.json().nullish(),
	elementaryschool: z.json().nullish(),
	highschool: z.json().nullish(),
	middleschool: z.json().nullish(),
	airconditioning: numeric.nullish(),
	basement: numeric.nullish(),
	baths: numeric.nullish(),
	beds: numeric.nullish(),
	deck: numeric.nullish(),
	fireplace: numeric.nullish(),
	fixerupper: numeric.nullish(),
	foreclosure: numeric.nullish(),
	furnished: numeric.nullish(),
	garage: numeric.nullish(),
	golf: numeric.nullish(),
	green: numeric.nullish(),
	halfbaths: numeric.nullish(),
	hoa: numeric.nullish(),
	horse: numeric.nullish(),
	masteronmain: numeric.nullish(),
	newconstruction: numeric.nullish(),
	pets: numeric.nullish(),
	pool: numeric.nullish(),
	sellerfinance: numeric.nullish(),
	shortsale: numeric.nullish(),
	stories: numeric.nullish(),
	totalrooms: numeric.nullish(),
	views: numeric.nullish(),
	adult: numeric.nullish(),
	leasetoown: numeric.nullish(),
	expiration_date: z.json().nullish(),
	mls: z.json().nullish(),
	mls_id: reference.nullish(),
	user_id: reference.nullish(),
	status: numeric.nullish(),
});
const listingsListPropertyTypesOutput = z.array(
	z.looseObject({ name: z.string().nullish(), id: reference.nullish() }),
);
const listingsCreateOutput = z.looseObject({
	id: reference.nullish(),
	manualType: z.string().nullish(),
	type: z.json().nullish(),
	address: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip: numeric.nullish(),
	county: z.json().nullish(),
	area: z.json().nullish(),
	neighborhood: z.json().nullish(),
	acerage: z.json().nullish(),
	footage: z.json().nullish(),
	price: numeric.nullish(),
	taxes: z.json().nullish(),
	yearbuilt: z.json().nullish(),
	listingdate: numeric.nullish(),
	lat: z.json().nullish(),
	long: z.json().nullish(),
	walkscore: z.json().nullish(),
	virtualtour: z.json().nullish(),
	style: z.json().nullish(),
	remarks: z.json().nullish(),
	coverphoto_thumbnail_url: z.string().nullish(),
	coverphoto_url: z.string().nullish(),
	photos: z
		.array(
			z.looseObject({
				url: z.string().nullish(),
				hidden: z.boolean().nullish(),
			}),
		)
		.nullish(),
	sold_price: z.json().nullish(),
	sold_remarks: z.json().nullish(),
	sold_date: z.json().nullish(),
	elementaryschool: z.json().nullish(),
	highschool: z.json().nullish(),
	middleschool: z.json().nullish(),
	airconditioning: numeric.nullish(),
	basement: numeric.nullish(),
	baths: numeric.nullish(),
	beds: numeric.nullish(),
	deck: numeric.nullish(),
	fireplace: numeric.nullish(),
	fixerupper: z.json().nullish(),
	foreclosure: numeric.nullish(),
	furnished: numeric.nullish(),
	garage: numeric.nullish(),
	golf: z.json().nullish(),
	green: numeric.nullish(),
	halfbaths: numeric.nullish(),
	hoa: numeric.nullish(),
	horse: numeric.nullish(),
	masteronmain: numeric.nullish(),
	newconstruction: numeric.nullish(),
	pets: numeric.nullish(),
	pool: z.json().nullish(),
	sellerfinance: numeric.nullish(),
	shortsale: numeric.nullish(),
	stories: numeric.nullish(),
	totalrooms: numeric.nullish(),
	views: numeric.nullish(),
	adult: numeric.nullish(),
	leasetoown: numeric.nullish(),
	expiration_date: z.json().nullish(),
	mls: z.json().nullish(),
	mls_id: reference.nullish(),
	user_id: reference.nullish(),
	status: numeric.nullish(),
});
const listingsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	manualType: z.string().nullish(),
	address: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip: numeric.nullish(),
	listingdate: numeric.nullish(),
	photos: z
		.array(
			z.looseObject({
				url: z.string().nullish(),
				hidden: z.boolean().nullish(),
			}),
		)
		.nullish(),
	airconditioning: numeric.nullish(),
	basement: numeric.nullish(),
	baths: numeric.nullish(),
	beds: numeric.nullish(),
	deck: numeric.nullish(),
	fireplace: numeric.nullish(),
	fixerupper: numeric.nullish(),
	foreclosure: numeric.nullish(),
	furnished: numeric.nullish(),
	garage: numeric.nullish(),
	golf: numeric.nullish(),
	green: numeric.nullish(),
	halfbaths: numeric.nullish(),
	hoa: numeric.nullish(),
	horse: numeric.nullish(),
	masteronmain: numeric.nullish(),
	newconstruction: numeric.nullish(),
	pets: numeric.nullish(),
	pool: numeric.nullish(),
	sellerfinance: numeric.nullish(),
	shortsale: numeric.nullish(),
	stories: numeric.nullish(),
	totalrooms: numeric.nullish(),
	views: numeric.nullish(),
	adult: numeric.nullish(),
	leasetoown: numeric.nullish(),
	status: numeric.nullish(),
});
const listingsDeleteOutput = z.null();
const openHousesListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		mlsid: z.string().nullish(),
		user_id: reference.nullish(),
		tag: z.string().nullish(),
		date: z.string().nullish(),
		address: z.string().nullish(),
		guestCount: numeric.nullish(),
	}),
);
const openHousesListContactsOutput = z.array(
	z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
);
const officesListOutput = z.looseObject({
	current_page: numeric.nullish(),
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			external_vendor_id: reference.nullish(),
		}),
	),
	first_page_url: z.string().nullish(),
	from: numeric.nullish(),
	last_page: numeric.nullish(),
	last_page_url: z.string().nullish(),
	next_page_url: z.string().nullish(),
	path: z.string().nullish(),
	per_page: numeric.nullish(),
	prev_page_url: z.string().nullish(),
	to: numeric.nullish(),
	total: numeric.nullish(),
});
const officesGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	phone: numeric.nullish(),
	status: numeric.nullish(),
	tagline: z.string().nullish(),
	fax: numeric.nullish(),
	lat: numeric.nullish(),
	lng: numeric.nullish(),
	visibility: numeric.nullish(),
	photo: z.string().nullish(),
	business_photo: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	address: z.string().nullish(),
	zip: numeric.nullish(),
	location: z.json().nullish(),
	mls_id: reference.nullish(),
	about: z.string().nullish(),
	region: z.json().nullish(),
	division: z.json().nullish(),
	external_vendor_id: reference.nullish(),
	organization_name: z.json().nullish(),
	show_user_on_site: numeric.nullish(),
	docusign_office_id: reference.nullish(),
	about_alt_french: z.json().nullish(),
});
const officesCreateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	phone: numeric.nullish(),
	status: numeric.nullish(),
	tagline: z.string().nullish(),
	fax: numeric.nullish(),
	lat: numeric.nullish(),
	lng: numeric.nullish(),
	visibility: numeric.nullish(),
	photo: z.string().nullish(),
	business_photo: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	address: z.string().nullish(),
	zip: numeric.nullish(),
	location: z.json().nullish(),
	mls_id: reference.nullish(),
	about: z.string().nullish(),
	region: z.json().nullish(),
	division: z.json().nullish(),
	external_vendor_id: reference.nullish(),
	organization_name: z.json().nullish(),
	show_user_on_site: numeric.nullish(),
	docusign_office_id: reference.nullish(),
	about_alt_french: z.json().nullish(),
});
const officesUpdateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	phone: numeric.nullish(),
	status: numeric.nullish(),
	tagline: z.string().nullish(),
	fax: numeric.nullish(),
	lat: numeric.nullish(),
	lng: numeric.nullish(),
	visibility: numeric.nullish(),
	photo: z.string().nullish(),
	business_photo: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	address: z.string().nullish(),
	zip: numeric.nullish(),
	location: z.json().nullish(),
	mls_id: reference.nullish(),
	about: z.string().nullish(),
	region: z.json().nullish(),
	division: z.json().nullish(),
	external_vendor_id: reference.nullish(),
	organization_name: z.json().nullish(),
	show_user_on_site: numeric.nullish(),
	docusign_office_id: reference.nullish(),
	about_alt_french: z.json().nullish(),
});
const officesDeleteOutput = z.null();
const officesAddUserOutput = z.null();
const officesUpdateUserOutput = z.null();
const officesRemoveUserOutput = z.null();
const teamsListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
	}),
);
const teamsGetOutput = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	phone: numeric.nullish(),
	status: numeric.nullish(),
	tagline: z.string().nullish(),
	fax: numeric.nullish(),
	lat: numeric.nullish(),
	lng: numeric.nullish(),
	visibility: numeric.nullish(),
	photo: z.string().nullish(),
	business_photo: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	address: z.string().nullish(),
	zip: numeric.nullish(),
	location: z.json().nullish(),
	mls_id: reference.nullish(),
	about: z.string().nullish(),
	external_vendor_id: reference.nullish(),
	timezone: z.json().nullish(),
	region: z.json().nullish(),
	division: z.json().nullish(),
	show_user_on_site: z.json().nullish(),
	docusign_office_id: reference.nullish(),
	about_alt_french: z.json().nullish(),
});
const teamsCreateOutput = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	phone: numeric.nullish(),
	status: numeric.nullish(),
	tagline: z.string().nullish(),
	fax: numeric.nullish(),
	lat: numeric.nullish(),
	lng: numeric.nullish(),
	visibility: numeric.nullish(),
	photo: z.string().nullish(),
	business_photo: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	address: z.string().nullish(),
	zip: numeric.nullish(),
	location: z.json().nullish(),
	mls_id: reference.nullish(),
	about: z.string().nullish(),
	external_vendor_id: reference.nullish(),
	timezone: z.json().nullish(),
	region: z.json().nullish(),
	division: z.json().nullish(),
	show_user_on_site: z.json().nullish(),
	docusign_office_id: reference.nullish(),
	about_alt_french: z.json().nullish(),
});
const teamsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	phone: numeric.nullish(),
	status: numeric.nullish(),
	tagline: z.string().nullish(),
	fax: numeric.nullish(),
	lat: numeric.nullish(),
	lng: numeric.nullish(),
	visibility: numeric.nullish(),
	photo: z.string().nullish(),
	business_photo: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	address: z.string().nullish(),
	zip: numeric.nullish(),
	location: z.json().nullish(),
	mls_id: reference.nullish(),
	about: z.string().nullish(),
	external_vendor_id: reference.nullish(),
	timezone: z.json().nullish(),
	region: z.json().nullish(),
	division: z.json().nullish(),
	show_user_on_site: z.json().nullish(),
	docusign_office_id: reference.nullish(),
	about_alt_french: z.json().nullish(),
});
const teamsDeleteOutput = z.null();
const teamsAddUserOutput = z.null();
const teamsRemoveUserOutput = z.null();
const usersListOutput = z.looseObject({
	current_page: numeric.nullish(),
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			email: z.string().nullish(),
			external_id: reference.nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			updated_at: z.string().nullish(),
			mls_id: reference.nullish(),
			status: z.string().nullish(),
		}),
	),
	first_page_url: z.string().nullish(),
	from: numeric.nullish(),
	last_page: numeric.nullish(),
	last_page_url: z.string().nullish(),
	next_page_url: z.string().nullish(),
	path: z.string().nullish(),
	per_page: numeric.nullish(),
	prev_page_url: z.string().nullish(),
	to: numeric.nullish(),
	total: numeric.nullish(),
});
const usersGetOutput = z.looseObject({
	external_id_2: z.json().nullish(),
	email: z.string().nullish(),
	name: z.string().nullish(),
	default_account: numeric.nullish(),
	id: reference.nullish(),
	updated_at: z.string().nullish(),
	delete_on: z.json().nullish(),
	user_id: reference.nullish(),
	role: z.string().nullish(),
	company_admin: numeric.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	cell_phone: numeric.nullish(),
	show_cell_phone: numeric.nullish(),
	work_phone: numeric.nullish(),
	show_work_phone: numeric.nullish(),
	direct_phone: numeric.nullish(),
	show_direct_phone: numeric.nullish(),
	status: numeric.nullish(),
	last_login: numeric.nullish(),
	registered: z.json().nullish(),
	visibility: numeric.nullish(),
	photo: z.string().nullish(),
	facebook_url: z.string().nullish(),
	twitter_url: z.string().nullish(),
	linkedin_url: z.string().nullish(),
	tagline: z.string().nullish(),
	title: z.string().nullish(),
	mls_id: reference.nullish(),
	bio: z.string().nullish(),
	signature: z.string().nullish(),
	license_number: z.string().nullish(),
	credentials: z.json().nullish(),
	background: z.json().nullish(),
	experience: z.json().nullish(),
	education: z.json().nullish(),
	achievements: z.array(z.json()).nullish(),
	created_at: z.string().nullish(),
	instagram_url: z.string().nullish(),
	external_vendor_id: reference.nullish(),
	nrdsid: z.json().nullish(),
	pinterest_url: z.string().nullish(),
	vanity_email: z.json().nullish(),
	chargify_customer_id: reference.nullish(),
	designations: z.array(z.json()).nullish(),
	positions: z.array(z.json()).nullish(),
	languages: z.array(z.json()).nullish(),
	website: z.string().nullish(),
});
const usersCreateOutput = z.looseObject({
	external_id_2: z.json().nullish(),
	email: z.string().nullish(),
	name: z.string().nullish(),
	default_account: numeric.nullish(),
	id: reference.nullish(),
	updated_at: z.string().nullish(),
	delete_on: z.json().nullish(),
	user_id: reference.nullish(),
	role: z.string().nullish(),
	company_admin: numeric.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	cell_phone: numeric.nullish(),
	show_cell_phone: numeric.nullish(),
	work_phone: numeric.nullish(),
	show_work_phone: numeric.nullish(),
	direct_phone: numeric.nullish(),
	show_direct_phone: numeric.nullish(),
	status: numeric.nullish(),
	last_login: numeric.nullish(),
	registered: z.json().nullish(),
	visibility: numeric.nullish(),
	photo: z.string().nullish(),
	facebook_url: z.string().nullish(),
	twitter_url: z.string().nullish(),
	linkedin_url: z.string().nullish(),
	tagline: z.string().nullish(),
	title: z.string().nullish(),
	mls_id: reference.nullish(),
	bio: z.string().nullish(),
	signature: z.string().nullish(),
	license_number: z.string().nullish(),
	credentials: z.json().nullish(),
	background: z.json().nullish(),
	experience: z.json().nullish(),
	education: z.json().nullish(),
	achievements: z.array(z.json()).nullish(),
	created_at: z.string().nullish(),
	instagram_url: z.string().nullish(),
	external_vendor_id: reference.nullish(),
	nrdsid: z.json().nullish(),
	pinterest_url: z.string().nullish(),
	vanity_email: z.json().nullish(),
	chargify_customer_id: reference.nullish(),
	designations: z.array(z.json()).nullish(),
	positions: z.array(z.json()).nullish(),
	languages: z.array(z.json()).nullish(),
	website: z.string().nullish(),
});
const usersUpdateProfileOutput = z.looseObject({
	external_id_2: z.json().nullish(),
	email: z.string().nullish(),
	name: z.string().nullish(),
	default_account: numeric.nullish(),
	id: reference.nullish(),
	updated_at: z.string().nullish(),
	delete_on: z.json().nullish(),
	user_id: reference.nullish(),
	role: z.string().nullish(),
	company_admin: numeric.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	cell_phone: numeric.nullish(),
	show_cell_phone: numeric.nullish(),
	work_phone: numeric.nullish(),
	show_work_phone: numeric.nullish(),
	direct_phone: numeric.nullish(),
	show_direct_phone: numeric.nullish(),
	status: numeric.nullish(),
	last_login: numeric.nullish(),
	registered: z.json().nullish(),
	visibility: numeric.nullish(),
	photo: z.string().nullish(),
	facebook_url: z.string().nullish(),
	twitter_url: z.string().nullish(),
	linkedin_url: z.string().nullish(),
	tagline: z.string().nullish(),
	title: z.string().nullish(),
	mls_id: reference.nullish(),
	bio: z.string().nullish(),
	signature: z.string().nullish(),
	license_number: z.string().nullish(),
	credentials: z.json().nullish(),
	background: z.json().nullish(),
	experience: z.json().nullish(),
	education: z.json().nullish(),
	achievements: z.array(z.json()).nullish(),
	created_at: z.string().nullish(),
	instagram_url: z.string().nullish(),
	external_vendor_id: reference.nullish(),
	nrdsid: z.json().nullish(),
	pinterest_url: z.string().nullish(),
	vanity_email: z.json().nullish(),
	chargify_customer_id: reference.nullish(),
	designations: z.array(z.json()).nullish(),
	positions: z.array(z.json()).nullish(),
	languages: z.array(z.json()).nullish(),
	website: z.string().nullish(),
});
const usersUpdateOutput = z.looseObject({
	external_id_2: z.json().nullish(),
	email: z.string().nullish(),
	name: z.string().nullish(),
	default_account: numeric.nullish(),
	id: reference.nullish(),
	updated_at: z.string().nullish(),
	delete_on: z.json().nullish(),
	user_id: reference.nullish(),
	role: z.string().nullish(),
	company_admin: numeric.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	cell_phone: numeric.nullish(),
	show_cell_phone: numeric.nullish(),
	work_phone: numeric.nullish(),
	show_work_phone: numeric.nullish(),
	direct_phone: numeric.nullish(),
	show_direct_phone: numeric.nullish(),
	status: numeric.nullish(),
	last_login: numeric.nullish(),
	registered: z.json().nullish(),
	visibility: numeric.nullish(),
	photo: z.string().nullish(),
	facebook_url: z.string().nullish(),
	twitter_url: z.string().nullish(),
	linkedin_url: z.string().nullish(),
	tagline: z.string().nullish(),
	title: z.string().nullish(),
	mls_id: reference.nullish(),
	bio: z.string().nullish(),
	signature: z.string().nullish(),
	license_number: z.string().nullish(),
	credentials: z.json().nullish(),
	background: z.json().nullish(),
	experience: z.json().nullish(),
	education: z.json().nullish(),
	achievements: z.array(z.json()).nullish(),
	created_at: z.string().nullish(),
	instagram_url: z.string().nullish(),
	external_vendor_id: reference.nullish(),
	nrdsid: z.json().nullish(),
	pinterest_url: z.string().nullish(),
	vanity_email: z.json().nullish(),
	chargify_customer_id: reference.nullish(),
	designations: z.array(z.json()).nullish(),
	positions: z.array(z.json()).nullish(),
	languages: z.array(z.json()).nullish(),
	website: z.string().nullish(),
});
const usersDeleteOutput = z
	.array(z.looseObject({ message: z.string().nullish() }))
	.nullable();
const usersListScheduledDeletionsOutput = z.union([
	z.array(
		z.looseObject({
			name: z.string().nullish(),
			email: z.string().nullish(),
			user_id: reference.nullish(),
			deletion_date: z.string().nullish(),
		}),
	),
	z.looseObject({
		name: z.string().nullish(),
		email: z.string().nullish(),
		user_id: reference.nullish(),
		deletion_date: z.string().nullish(),
	}),
]);
const usersScheduleDeletionOutput = z.union([
	z.array(
		z.looseObject({
			name: z.string().nullish(),
			email: z.string().nullish(),
			user_id: reference.nullish(),
			deletion_date: z.string().nullish(),
		}),
	),
	z.looseObject({
		name: z.string().nullish(),
		email: z.string().nullish(),
		user_id: reference.nullish(),
		deletion_date: z.string().nullish(),
	}),
]);
const usersGetVacationOutput = z.looseObject({
	vacation: numeric.nullish(),
	vacation_start_date: z.json().nullish(),
	vacation_end_date: z.json().nullish(),
});
const usersSetVacationOutput = z.looseObject({
	vacation: numeric.nullish(),
	vacation_start_date: z.string().nullish(),
	vacation_end_date: z.string().nullish(),
});
const usersGetDetailsOutput = z.looseObject({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	signature: z.string().nullish(),
	email: z.string().nullish(),
});
const usersUpdateDetailsOutput = z.looseObject({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	signature: z.string().nullish(),
	email: z.string().nullish(),
});
const usersSetSenderOutput = z.looseObject({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	signature: z.string().nullish(),
	email: z.string().nullish(),
});
const usersListEntitiesOutput = z.looseObject({
	current_page: numeric.nullish(),
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			sub_type: z.json().nullish(),
			name: z.string().nullish(),
			external_id: reference.nullish(),
			is_admin: numeric.nullish(),
			is_primary: numeric.nullish(),
			region: z.json().nullish(),
			division: z.json().nullish(),
			start_date: z.json().nullish(),
			division_start_date: z.json().nullish(),
			division_end_date: z.json().nullish(),
			bo_user_type: z.string().nullish(),
		}),
	),
	first_page_url: z.string().nullish(),
	from: numeric.nullish(),
	last_page: numeric.nullish(),
	last_page_url: z.string().nullish(),
	next_page_url: z.string().nullish(),
	path: z.string().nullish(),
	per_page: numeric.nullish(),
	prev_page_url: z.string().nullish(),
	to: numeric.nullish(),
	total: numeric.nullish(),
});
const usersGetWebsiteOutput = z.looseObject({
	website_id: reference.nullish(),
	domain: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const usersListTasksOutput = z.looseObject({ data: z.array(z.json()) });
const usersListCallsOutput = z.looseObject({ data: z.array(z.json()) });
const usersGetPipelineOutput = anyReply;
const usersGetCourseStatusOutput = z.looseObject({
	agents_success_plan_status: z.string().nullish(),
});
const languagesListOutput = z.array(
	z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
);
const usersListLanguagesOutput = anyReply;
const usersAddLanguageOutput = openReply;
const usersRemoveLanguageOutput = openReply;
const websitesGetForOfficeOutput = z.looseObject({
	status: z.string().nullish(),
	messages: z.string().nullish(),
	data: z.array(
		z.looseObject({
			website_id: reference.nullish(),
			websiteDomain: z.string().nullish(),
			updateAt: z.string().nullish(),
		}),
	),
});
const websitesGetForTeamOutput = z.looseObject({
	status: z.string().nullish(),
	messages: z.string().nullish(),
	data: z.array(
		z.looseObject({
			website_id: reference.nullish(),
			websiteDomain: z.string().nullish(),
			updateAt: z.string().nullish(),
		}),
	),
});
const testimonialsListOutput = anyReply;
const testimonialsGetOutput = z.looseObject({
	id: reference.nullish(),
	who: z.string().nullish(),
	rating: numeric.nullish(),
});
const testimonialsCreateOutput = openReply;
const testimonialsUpdateOutput = openReply;
const testimonialsDeleteOutput = openReply;
const transactionsListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		side: z.string().nullish(),
		status: z.string().nullish(),
		agent_id: reference.nullish(),
		listing_price: numeric.nullish(),
		closing_date: z.string().nullish(),
	}),
);
const transactionsGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	side: z.string().nullish(),
	status: z.string().nullish(),
	agent_id: reference.nullish(),
	listing_price: numeric.nullish(),
	closing_date: z.string().nullish(),
});
const transactionsCreateOutput = openReply;
const transactionsUpdateOutput = openReply;
const transactionsDeleteOutput = openReply;
const transactionsListUsersOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		user_id: reference.nullish(),
		transaction_id: reference.nullish(),
		role: z.string().nullish(),
	}),
);
const transactionsGetUserOutput = z.looseObject({
	id: reference.nullish(),
	user_id: reference.nullish(),
	transaction_id: reference.nullish(),
	role: z.string().nullish(),
});
const transactionsAddUserOutput = openReply;
const transactionsUpdateUserOutput = openReply;
const transactionsRemoveUserOutput = openReply;
const transactionsListContactsOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		contact_id: reference.nullish(),
		transaction_id: reference.nullish(),
		role: z.string().nullish(),
	}),
);
const transactionsGetContactOutput = z.looseObject({
	id: reference.nullish(),
	contact_id: reference.nullish(),
	transaction_id: reference.nullish(),
	role: z.string().nullish(),
});
const transactionsAddContactOutput = z.looseObject({
	contact_id: reference.nullish(),
	transaction_id: reference.nullish(),
	role: z.string().nullish(),
});
const transactionsUpdateContactOutput = openReply;
const transactionsRemoveContactOutput = openReply;
const superAccountListAccountsOutput = z.looseObject({
	current_page: numeric.nullish(),
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			external_vendor_id: reference.nullish(),
			crm_url: z.string().nullish(),
			parent_account_id: reference.nullish(),
			account_name: z.string().nullish(),
			name: z.string().nullish(),
			created_at: z
				.looseObject({
					date: z.string().nullish(),
					timezone_type: numeric.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			updated_at: z
				.looseObject({
					date: z.string().nullish(),
					timezone_type: numeric.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			onboarding_status: z.string().nullish(),
		}),
	),
	first_page_url: z.string().nullish(),
	from: numeric.nullish(),
	last_page: numeric.nullish(),
	last_page_url: z.string().nullish(),
	next_page_url: z.string().nullish(),
	path: z.string().nullish(),
	per_page: numeric.nullish(),
	prev_page_url: z.string().nullish(),
	to: numeric.nullish(),
	total: numeric.nullish(),
});
const superAccountListUsersOutput = z.looseObject({
	current_page: numeric.nullish(),
	data: z.array(
		z.looseObject({
			external_id: reference.nullish(),
			external_id_2: numeric.nullish(),
			id: reference.nullish(),
			account_id: reference.nullish(),
			email: z.string().nullish(),
			updated_at: z.string().nullish(),
			cell_phone: numeric.nullish(),
			photo: z.string().nullish(),
			domain: z.string().nullish(),
		}),
	),
	first_page_url: z.string().nullish(),
	from: numeric.nullish(),
	last_page: numeric.nullish(),
	last_page_url: z.string().nullish(),
	next_page_url: z.string().nullish(),
	path: z.string().nullish(),
	per_page: numeric.nullish(),
	prev_page_url: z.string().nullish(),
	to: numeric.nullish(),
	total: numeric.nullish(),
});
const superAccountListVacationsOutput = anyReply;
const superAccountTransferContactOutput = z.looseObject({
	account_id: reference.nullish(),
	contact_id: reference.nullish(),
	transfered: z
		.looseObject({
			search_alerts: numeric.nullish(),
			actions: numeric.nullish(),
			tags: numeric.nullish(),
		})
		.nullish(),
});
const superAccountArchiveContactsOutput = openReply;
const superAccountDeleteContactsOutput = openReply;
const superAccountRefreshCampaignsOutput = openReply;
const superAccountRefreshTemplatesOutput = openReply;
const superAccountSyncScheduledEmailOutput = z.looseObject({
	message: z.string().nullish(),
});
const superAccountSyncScheduledEmailToUsersOutput = z.looseObject({
	message: z.string().nullish(),
	synced_user_ids: z.array(reference).nullish(),
});
const superAccountDeleteSyncedEmailOutput = z
	.looseObject({ message: z.string().nullish() })
	.nullable();
export const kvcoreEndpointOutputSchemas: {
	'contacts.list': typeof contactsListOutput;
	'contacts.get': typeof contactsGetOutput;
	'contacts.create': typeof contactsCreateOutput;
	'contacts.createLead': typeof contactsCreateLeadOutput;
	'contacts.update': typeof contactsUpdateOutput;
	'contacts.updateSettings': typeof contactsUpdateSettingsOutput;
	'contacts.delete': typeof contactsDeleteOutput;
	'contacts.listListingViews': typeof contactsListListingViewsOutput;
	'contacts.recordListingView': typeof contactsRecordListingViewOutput;
	'contacts.listMarketReports': typeof contactsListMarketReportsOutput;
	'contacts.listTags': typeof contactsListTagsOutput;
	'contacts.addTags': typeof contactsAddTagsOutput;
	'contacts.removeTags': typeof contactsRemoveTagsOutput;
	'contacts.sendEmail': typeof contactsSendEmailOutput;
	'contacts.sendText': typeof contactsSendTextOutput;
	'contacts.scheduleCall': typeof contactsScheduleCallOutput;
	'contacts.askQuestion': typeof contactsAskQuestionOutput;
	'contacts.requestShowing': typeof contactsRequestShowingOutput;
	'notes.list': typeof notesListOutput;
	'notes.get': typeof notesGetOutput;
	'notes.create': typeof notesCreateOutput;
	'notes.update': typeof notesUpdateOutput;
	'calls.list': typeof callsListOutput;
	'calls.get': typeof callsGetOutput;
	'calls.log': typeof callsLogOutput;
	'calls.logUnanswered': typeof callsLogUnansweredOutput;
	'calls.update': typeof callsUpdateOutput;
	'searchAlerts.list': typeof searchAlertsListOutput;
	'searchAlerts.listResults': typeof searchAlertsListResultsOutput;
	'searchAlerts.create': typeof searchAlertsCreateOutput;
	'searchAlerts.update': typeof searchAlertsUpdateOutput;
	'searchAlerts.delete': typeof searchAlertsDeleteOutput;
	'searchAlerts.send': typeof searchAlertsSendOutput;
	'listings.list': typeof listingsListOutput;
	'listings.get': typeof listingsGetOutput;
	'listings.listPropertyTypes': typeof listingsListPropertyTypesOutput;
	'listings.create': typeof listingsCreateOutput;
	'listings.update': typeof listingsUpdateOutput;
	'listings.delete': typeof listingsDeleteOutput;
	'openHouses.list': typeof openHousesListOutput;
	'openHouses.listContacts': typeof openHousesListContactsOutput;
	'offices.list': typeof officesListOutput;
	'offices.get': typeof officesGetOutput;
	'offices.create': typeof officesCreateOutput;
	'offices.update': typeof officesUpdateOutput;
	'offices.delete': typeof officesDeleteOutput;
	'offices.addUser': typeof officesAddUserOutput;
	'offices.updateUser': typeof officesUpdateUserOutput;
	'offices.removeUser': typeof officesRemoveUserOutput;
	'teams.list': typeof teamsListOutput;
	'teams.get': typeof teamsGetOutput;
	'teams.create': typeof teamsCreateOutput;
	'teams.update': typeof teamsUpdateOutput;
	'teams.delete': typeof teamsDeleteOutput;
	'teams.addUser': typeof teamsAddUserOutput;
	'teams.removeUser': typeof teamsRemoveUserOutput;
	'users.list': typeof usersListOutput;
	'users.get': typeof usersGetOutput;
	'users.create': typeof usersCreateOutput;
	'users.updateProfile': typeof usersUpdateProfileOutput;
	'users.update': typeof usersUpdateOutput;
	'users.delete': typeof usersDeleteOutput;
	'users.listScheduledDeletions': typeof usersListScheduledDeletionsOutput;
	'users.scheduleDeletion': typeof usersScheduleDeletionOutput;
	'users.getVacation': typeof usersGetVacationOutput;
	'users.setVacation': typeof usersSetVacationOutput;
	'users.getDetails': typeof usersGetDetailsOutput;
	'users.updateDetails': typeof usersUpdateDetailsOutput;
	'users.setSender': typeof usersSetSenderOutput;
	'users.listEntities': typeof usersListEntitiesOutput;
	'users.getWebsite': typeof usersGetWebsiteOutput;
	'users.listTasks': typeof usersListTasksOutput;
	'users.listCalls': typeof usersListCallsOutput;
	'users.getPipeline': typeof usersGetPipelineOutput;
	'users.getCourseStatus': typeof usersGetCourseStatusOutput;
	'languages.list': typeof languagesListOutput;
	'users.listLanguages': typeof usersListLanguagesOutput;
	'users.addLanguage': typeof usersAddLanguageOutput;
	'users.removeLanguage': typeof usersRemoveLanguageOutput;
	'websites.getForOffice': typeof websitesGetForOfficeOutput;
	'websites.getForTeam': typeof websitesGetForTeamOutput;
	'testimonials.list': typeof testimonialsListOutput;
	'testimonials.get': typeof testimonialsGetOutput;
	'testimonials.create': typeof testimonialsCreateOutput;
	'testimonials.update': typeof testimonialsUpdateOutput;
	'testimonials.delete': typeof testimonialsDeleteOutput;
	'transactions.list': typeof transactionsListOutput;
	'transactions.get': typeof transactionsGetOutput;
	'transactions.create': typeof transactionsCreateOutput;
	'transactions.update': typeof transactionsUpdateOutput;
	'transactions.delete': typeof transactionsDeleteOutput;
	'transactions.listUsers': typeof transactionsListUsersOutput;
	'transactions.getUser': typeof transactionsGetUserOutput;
	'transactions.addUser': typeof transactionsAddUserOutput;
	'transactions.updateUser': typeof transactionsUpdateUserOutput;
	'transactions.removeUser': typeof transactionsRemoveUserOutput;
	'transactions.listContacts': typeof transactionsListContactsOutput;
	'transactions.getContact': typeof transactionsGetContactOutput;
	'transactions.addContact': typeof transactionsAddContactOutput;
	'transactions.updateContact': typeof transactionsUpdateContactOutput;
	'transactions.removeContact': typeof transactionsRemoveContactOutput;
	'superAccount.listAccounts': typeof superAccountListAccountsOutput;
	'superAccount.listUsers': typeof superAccountListUsersOutput;
	'superAccount.listVacations': typeof superAccountListVacationsOutput;
	'superAccount.transferContact': typeof superAccountTransferContactOutput;
	'superAccount.archiveContacts': typeof superAccountArchiveContactsOutput;
	'superAccount.deleteContacts': typeof superAccountDeleteContactsOutput;
	'superAccount.refreshCampaigns': typeof superAccountRefreshCampaignsOutput;
	'superAccount.refreshTemplates': typeof superAccountRefreshTemplatesOutput;
	'superAccount.syncScheduledEmail': typeof superAccountSyncScheduledEmailOutput;
	'superAccount.syncScheduledEmailToUsers': typeof superAccountSyncScheduledEmailToUsersOutput;
	'superAccount.deleteSyncedEmail': typeof superAccountDeleteSyncedEmailOutput;
} = {
	'contacts.list': contactsListOutput,
	'contacts.get': contactsGetOutput,
	'contacts.create': contactsCreateOutput,
	'contacts.createLead': contactsCreateLeadOutput,
	'contacts.update': contactsUpdateOutput,
	'contacts.updateSettings': contactsUpdateSettingsOutput,
	'contacts.delete': contactsDeleteOutput,
	'contacts.listListingViews': contactsListListingViewsOutput,
	'contacts.recordListingView': contactsRecordListingViewOutput,
	'contacts.listMarketReports': contactsListMarketReportsOutput,
	'contacts.listTags': contactsListTagsOutput,
	'contacts.addTags': contactsAddTagsOutput,
	'contacts.removeTags': contactsRemoveTagsOutput,
	'contacts.sendEmail': contactsSendEmailOutput,
	'contacts.sendText': contactsSendTextOutput,
	'contacts.scheduleCall': contactsScheduleCallOutput,
	'contacts.askQuestion': contactsAskQuestionOutput,
	'contacts.requestShowing': contactsRequestShowingOutput,
	'notes.list': notesListOutput,
	'notes.get': notesGetOutput,
	'notes.create': notesCreateOutput,
	'notes.update': notesUpdateOutput,
	'calls.list': callsListOutput,
	'calls.get': callsGetOutput,
	'calls.log': callsLogOutput,
	'calls.logUnanswered': callsLogUnansweredOutput,
	'calls.update': callsUpdateOutput,
	'searchAlerts.list': searchAlertsListOutput,
	'searchAlerts.listResults': searchAlertsListResultsOutput,
	'searchAlerts.create': searchAlertsCreateOutput,
	'searchAlerts.update': searchAlertsUpdateOutput,
	'searchAlerts.delete': searchAlertsDeleteOutput,
	'searchAlerts.send': searchAlertsSendOutput,
	'listings.list': listingsListOutput,
	'listings.get': listingsGetOutput,
	'listings.listPropertyTypes': listingsListPropertyTypesOutput,
	'listings.create': listingsCreateOutput,
	'listings.update': listingsUpdateOutput,
	'listings.delete': listingsDeleteOutput,
	'openHouses.list': openHousesListOutput,
	'openHouses.listContacts': openHousesListContactsOutput,
	'offices.list': officesListOutput,
	'offices.get': officesGetOutput,
	'offices.create': officesCreateOutput,
	'offices.update': officesUpdateOutput,
	'offices.delete': officesDeleteOutput,
	'offices.addUser': officesAddUserOutput,
	'offices.updateUser': officesUpdateUserOutput,
	'offices.removeUser': officesRemoveUserOutput,
	'teams.list': teamsListOutput,
	'teams.get': teamsGetOutput,
	'teams.create': teamsCreateOutput,
	'teams.update': teamsUpdateOutput,
	'teams.delete': teamsDeleteOutput,
	'teams.addUser': teamsAddUserOutput,
	'teams.removeUser': teamsRemoveUserOutput,
	'users.list': usersListOutput,
	'users.get': usersGetOutput,
	'users.create': usersCreateOutput,
	'users.updateProfile': usersUpdateProfileOutput,
	'users.update': usersUpdateOutput,
	'users.delete': usersDeleteOutput,
	'users.listScheduledDeletions': usersListScheduledDeletionsOutput,
	'users.scheduleDeletion': usersScheduleDeletionOutput,
	'users.getVacation': usersGetVacationOutput,
	'users.setVacation': usersSetVacationOutput,
	'users.getDetails': usersGetDetailsOutput,
	'users.updateDetails': usersUpdateDetailsOutput,
	'users.setSender': usersSetSenderOutput,
	'users.listEntities': usersListEntitiesOutput,
	'users.getWebsite': usersGetWebsiteOutput,
	'users.listTasks': usersListTasksOutput,
	'users.listCalls': usersListCallsOutput,
	'users.getPipeline': usersGetPipelineOutput,
	'users.getCourseStatus': usersGetCourseStatusOutput,
	'languages.list': languagesListOutput,
	'users.listLanguages': usersListLanguagesOutput,
	'users.addLanguage': usersAddLanguageOutput,
	'users.removeLanguage': usersRemoveLanguageOutput,
	'websites.getForOffice': websitesGetForOfficeOutput,
	'websites.getForTeam': websitesGetForTeamOutput,
	'testimonials.list': testimonialsListOutput,
	'testimonials.get': testimonialsGetOutput,
	'testimonials.create': testimonialsCreateOutput,
	'testimonials.update': testimonialsUpdateOutput,
	'testimonials.delete': testimonialsDeleteOutput,
	'transactions.list': transactionsListOutput,
	'transactions.get': transactionsGetOutput,
	'transactions.create': transactionsCreateOutput,
	'transactions.update': transactionsUpdateOutput,
	'transactions.delete': transactionsDeleteOutput,
	'transactions.listUsers': transactionsListUsersOutput,
	'transactions.getUser': transactionsGetUserOutput,
	'transactions.addUser': transactionsAddUserOutput,
	'transactions.updateUser': transactionsUpdateUserOutput,
	'transactions.removeUser': transactionsRemoveUserOutput,
	'transactions.listContacts': transactionsListContactsOutput,
	'transactions.getContact': transactionsGetContactOutput,
	'transactions.addContact': transactionsAddContactOutput,
	'transactions.updateContact': transactionsUpdateContactOutput,
	'transactions.removeContact': transactionsRemoveContactOutput,
	'superAccount.listAccounts': superAccountListAccountsOutput,
	'superAccount.listUsers': superAccountListUsersOutput,
	'superAccount.listVacations': superAccountListVacationsOutput,
	'superAccount.transferContact': superAccountTransferContactOutput,
	'superAccount.archiveContacts': superAccountArchiveContactsOutput,
	'superAccount.deleteContacts': superAccountDeleteContactsOutput,
	'superAccount.refreshCampaigns': superAccountRefreshCampaignsOutput,
	'superAccount.refreshTemplates': superAccountRefreshTemplatesOutput,
	'superAccount.syncScheduledEmail': superAccountSyncScheduledEmailOutput,
	'superAccount.syncScheduledEmailToUsers':
		superAccountSyncScheduledEmailToUsersOutput,
	'superAccount.deleteSyncedEmail': superAccountDeleteSyncedEmailOutput,
};
