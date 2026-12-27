import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
export const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
export const reference = z.union([z.number(), z.string()]);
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
// The reference calls many numbers and switches text.
const scalar = z.union([z.string(), z.number(), z.boolean()]);
const seconds = z
	.number()
	.int()
	.min(0)
	.max(4_102_444_800)
	.describe('Unix time in seconds.');
const period = z
	.tuple([seconds, seconds])
	.refine(([from, to]) => from <= to, 'Give the earlier time first')
	.describe('From and to, as Unix times in seconds.');
const phoneNumber = z.strictObject({
	phone: z.string().min(5).describe('The number, such as +13605550123.'),
	kind: z.string().min(1).optional().describe('Such as mobile or office.'),
});
const phonesWithConsent = z
	.array(
		phoneNumber.extend({
			consent_to_text: z
				.boolean()
				.describe('true only when the person agreed to texts at this number.'),
		}),
	)
	.min(1);
const phones = z.array(phoneNumber).min(1);
const texts = z.array(z.string().min(1)).min(1);
const time = z
	.union([day, moment])
	.describe('A day, or a time such as 2027-01-04T12:00:00Z.');
const pageMeta = z.looseObject({
	page_number: numeric.nullish(),
	per_page: numeric.nullish(),
	total_count: numeric.nullish(),
	total_pages: numeric.nullish(),
	total_count_exact: z
		.boolean()
		.nullish()
		.describe(
			'false means that there can be more pages than total_pages says.',
		),
});
// The reference shows data and meta for some lists and only the record for others.
const listOf = <T extends z.ZodType>(item: T) =>
	z.union([
		z.looseObject({ data: z.array(item), meta: pageMeta.nullish() }),
		z.array(item),
	]);
const outCustomField = z.looseObject({
	category: z.string().nullish(),
	created_at: z.string().nullish(),
	data_type: z.string().nullish(),
	key: z.string().nullish(),
	label: z.string().nullish(),
	label_id: reference.nullish(),
	options: z.array(z.json()).nullish(),
	updated_at: z.string().nullish(),
	value: scalar.nullish(),
});
const outAddress = z.looseObject({
	country: scalar.nullish(),
	created_at: z.string().nullish(),
	full_address: z.string().nullish(),
	id: reference.nullish(),
	line_1: z.string().nullish(),
	line_2: z.string().nullish(),
	line_3: z.string().nullish(),
	line_4: z.string().nullish(),
	locality: z.string().nullish(),
	postal_code: z.string().nullish(),
	region: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outUser = z.looseObject({
	created_at: z.string().nullish(),
	email: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	name: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outContact = z.looseObject({
	company_name: z.string().nullish(),
	contact_type: z.string().nullish(),
	created_at: z.string().nullish(),
	custom_fields: z.union([z.array(outCustomField), outCustomField]).nullish(),
	emails: z.json().nullish(),
	first_name: z.string().nullish(),
	id: reference.nullish(),
	last_name: z.string().nullish(),
	link: z.string().nullish(),
	mailing_address: outAddress.nullish(),
	name: z.string().nullish(),
	phone_numbers: z.json().nullish(),
	tags: z.array(z.json()).nullish(),
	updated_at: z.string().nullish(),
});
const outPipeline = z.looseObject({
	created_at: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	name: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outPropertyGroup = z.looseObject({
	created_at: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outProperty = z.looseObject({
	address: z.string().nullish(),
	city: z.string().nullish(),
	created_at: z.string().nullish(),
	custom_fields: z.union([z.array(outCustomField), outCustomField]).nullish(),
	full_address: outAddress.nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	property_groups: z
		.union([z.array(outPropertyGroup), outPropertyGroup])
		.nullish(),
	property_type: z.string().nullish(),
	state: z.string().nullish(),
	tags: z.array(z.json()).nullish(),
	unit: z
		.looseObject({
			amount_receivable: scalar.nullish(),
			created_at: z.string().nullish(),
			current_lease_move_in: scalar.nullish(),
			current_lease_move_out: scalar.nullish(),
			current_rent: scalar.nullish(),
			custom_fields: z.json().nullish(),
			delinquent_rent: scalar.nullish(),
			estimated_rent: scalar.nullish(),
			future_lease_move_in: z.string().nullish(),
			future_lease_move_out: z.string().nullish(),
			id: reference.nullish(),
			lease_end_date: z.string().nullish(),
			lease_start_date: z.string().nullish(),
			market_rent: scalar.nullish(),
			num_bathrooms: scalar.nullish(),
			num_bedrooms: scalar.nullish(),
			occupancy: scalar.nullish(),
			square_feet: scalar.nullish(),
			unit_number: scalar.nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	unit_count: scalar.nullish(),
	updated_at: z.string().nullish(),
	zip_code: z.string().nullish(),
});
const outSource = z.looseObject({
	created_at: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outStage = z.looseObject({
	created_at: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outProcessType = z.looseObject({
	created_at: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	name: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outDeal = z.looseObject({
	assignee: outUser.nullish(),
	closed_at: z.string().nullish(),
	comments: z.string().nullish(),
	contacts: z.union([z.array(outContact), outContact]).nullish(),
	cost: scalar.nullish(),
	created_at: z.string().nullish(),
	custom_fields: z.union([z.array(outCustomField), outCustomField]).nullish(),
	first_contacted_at: z.string().nullish(),
	id: reference.nullish(),
	last_assigned_at: z.string().nullish(),
	last_called_at: z.string().nullish(),
	last_emailed_at: z.string().nullish(),
	last_inbound_touch_at: z.string().nullish(),
	link: z.string().nullish(),
	marketing_gclid: z.string().nullish(),
	marketing_utm_campaign: z.string().nullish(),
	marketing_utm_content: z.string().nullish(),
	marketing_utm_id: reference.nullish(),
	marketing_utm_medium: z.string().nullish(),
	marketing_utm_source: z.string().nullish(),
	marketing_utm_source_platform: z.string().nullish(),
	marketing_utm_term: z.string().nullish(),
	name: z.string().nullish(),
	next_task_due_at: z.string().nullish(),
	next_task_kind: scalar.nullish(),
	num_outbound_calls: scalar.nullish(),
	num_outbound_emails: scalar.nullish(),
	num_outbound_touches: scalar.nullish(),
	num_units: scalar.nullish(),
	pipeline: outPipeline.nullish(),
	pipeline_id: reference.nullish(),
	properties: z.union([z.array(outProperty), outProperty]).nullish(),
	source: outSource.nullish(),
	stage: outStage.nullish(),
	tags: z.array(z.json()).nullish(),
	time_to_close: numeric.nullish(),
	time_to_first_call: numeric.nullish(),
	time_to_first_email: numeric.nullish(),
	time_to_first_touch: numeric.nullish(),
	updated_at: z.string().nullish(),
	value: scalar.nullish(),
});
const outProcess = z.looseObject({
	assignee_roles: z.json().nullish(),
	closed_at: z.string().nullish(),
	comments: z.string().nullish(),
	contact_roles: z.json().nullish(),
	created_at: z.string().nullish(),
	custom_fields: z.union([z.array(outCustomField), outCustomField]).nullish(),
	due_at: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	name: z.string().nullish(),
	process_type: outProcessType.nullish(),
	process_type_id: reference.nullish(),
	properties: z.union([z.array(outProperty), outProperty]).nullish(),
	stage: outStage.nullish(),
	tags: z.array(z.json()).nullish(),
	time_to_close: numeric.nullish(),
	updated_at: z.string().nullish(),
	user: outUser.nullish(),
});
const outCall = z.looseObject({
	created_at: z.string().nullish(),
	deal: outDeal.nullish(),
	description: z.string().nullish(),
	direction: z.string().nullish(),
	duration: numeric.nullish(),
	from: z.string().nullish(),
	id: reference.nullish(),
	manually_added: z.boolean().nullish(),
	originally_dialed_number: z.string().nullish(),
	outcome: z.string().nullish(),
	process: outProcess.nullish(),
	recording_url: z.string().nullish(),
	to: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outEmail = z.looseObject({
	body: z.string().nullish(),
	cc: z.array(z.json()).nullish(),
	created_at: z.string().nullish(),
	from: z.string().nullish(),
	id: reference.nullish(),
	subject: z.string().nullish(),
	to: z.array(z.json()).nullish(),
	updated_at: z.string().nullish(),
});
const outTextMessage = z.looseObject({
	body: z.string().nullish(),
	created_at: z.string().nullish(),
	description: z.string().nullish(),
	direction: z.string().nullish(),
	from: z.string().nullish(),
	id: reference.nullish(),
	manually_added: z.boolean().nullish(),
	to: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outConversation = z.looseObject({
	assigned: z.boolean().nullish(),
	created_at: z.string().nullish(),
	first_call: outCall.nullish(),
	first_email: outEmail.nullish(),
	first_text_message: outTextMessage.nullish(),
	id: reference.nullish(),
	inbox: z.string().nullish(),
	kind: scalar.nullish(),
	last_activity_at: z.string().nullish(),
	link: z.string().nullish(),
	snippet: z.string().nullish(),
	status: z.string().nullish(),
	subject: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outStep = z.looseObject({
	created_at: z.string().nullish(),
	delay_minutes: scalar.nullish(),
	description: z.string().nullish(),
	id: reference.nullish(),
	kind: scalar.nullish(),
	sort_order: scalar.nullish(),
	updated_at: z.string().nullish(),
});

const accountGetInput = z.strictObject({});
const accountGetUserInput = z.strictObject({});
const accountsListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
});
const accountsGetInput = z.strictObject({ account_id: segment });
const usersListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
	search: z
		.string()
		.optional()
		.describe('Naively filter users by email or name'),
});
const dealsListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
	pipeline_id: identifier.optional().describe('Pipeline to filter deals by'),
	search: z
		.string()
		.max(254)
		.optional()
		.describe(
			"Filters deals by name, email, or phone number. We'll include custom fields if this is present in the request.",
		),
	include_custom_fields: z
		.boolean()
		.optional()
		.describe(
			'true adds the custom fields. The request takes longer, and a page holds 100 at most.',
		),
	updated_since: seconds
		.optional()
		.describe('Changed since this Unix time in seconds.'),
});
const dealsGetInput = z.strictObject({
	deal_id: segment,
	include_custom_fields: z
		.boolean()
		.optional()
		.describe(
			'true adds the custom fields. The request takes longer, and a page holds 100 at most.',
		),
});
const dealsCreateInput = z.strictObject({
	body: z.strictObject({
		contact: z
			.strictObject({
				company_name: z
					.string()
					.optional()
					.describe('The company the contact is associated with'),
				email_addresses: texts
					.optional()
					.describe("The contact's email addresses"),
				full_name: z
					.string()
					.min(1)
					.describe('Full name. LeadSimple splits it into first and last name.')
					.optional(),
				mailing_address: z
					.string()
					.optional()
					.describe('The mailing address line 1'),
				mailing_city: z
					.string()
					.optional()
					.describe('The mailing address city'),
				mailing_state: z
					.string()
					.optional()
					.describe('The mailing address state'),
				mailing_zip_code: z
					.string()
					.optional()
					.describe('The mailing address zip code'),
				phone_numbers: phones.optional(),
			})
			.optional(),
		deal: z.strictObject({
			accept_duplicates: z
				.boolean()
				.describe(
					'true also creates a deal when the email or phone is known. false is the default.',
				)
				.optional(),
			assignee_id: identifier
				.describe(
					'User to assign the deal to. Without one the routing of the pipeline decides, and it can tell other people about the lead.',
				)
				.optional(),
			closed_at: time.describe('When the deal was closed at').optional(),
			comments: z.string().optional().describe('Comments related to the deal'),
			cost: z.string().optional().describe('Cost of the deal'),
			create_source_if_new: z
				.boolean()
				.optional()
				.describe(
					'Create source by name, if it does not already exist in the pipeline',
				),
			created_at: time.describe('When the deal was created').optional(),
			marketing_gclid: z
				.string()
				.optional()
				.describe('The Google Click ID, from a PPC click'),
			marketing_utm_campaign: z
				.string()
				.optional()
				.describe("The UTM campaign parameter, ie 'email-campaign-jan-23'"),
			marketing_utm_content: z
				.string()
				.optional()
				.describe('The UTM content parameter'),
			marketing_utm_id: identifier
				.optional()
				.describe('The UTM id parameter, required by GA4'),
			marketing_utm_medium: z
				.string()
				.optional()
				.describe("The UTM medium parameter, ie 'search'"),
			marketing_utm_source: z
				.string()
				.optional()
				.describe("The UTM source parameter, ie 'google'"),
			marketing_utm_source_platform: z
				.string()
				.optional()
				.describe('The UTM source platform parameter, supported by GA4'),
			marketing_utm_term: z
				.string()
				.optional()
				.describe(
					"The UTM campaign term parameter, ie 'property management Austin'",
				),
			name: z.string().optional().describe('The name of the new deal'),
			num_units: z
				.string()
				.optional()
				.describe('The number of units associated with the deal'),
			pipeline_id: identifier.describe('Pipeline to create the deal in'),
			source_id_or_name: z
				.string()
				.min(1)
				.describe(
					'Exact name or ID of the lead source, from pipelines.listSources. A source can mean that the person agreed to texts: then their number is marked that way.',
				)
				.optional(),
			stage_id: identifier
				.describe('Stage to start in, from pipelines.listStages.')
				.optional(),
			tags: texts.optional().describe('Tags to assign to deal'),
			value: z.string().optional().describe('Value of the deal'),
		}),
		property: z
			.strictObject({
				address_city: z
					.string()
					.optional()
					.describe('The property address city'),
				address_line_1: z
					.string()
					.optional()
					.describe('The property address line 1'),
				address_state: z
					.string()
					.optional()
					.describe('The property address state'),
				address_zip_code: z
					.string()
					.optional()
					.describe('The property address zip code'),
				estimated_rent: z.string().optional().describe('The estimated rent'),
				lease_end_date: time.describe('The lease end date').optional(),
				lease_start_date: time.describe('The lease start date').optional(),
				num_bathrooms: z
					.string()
					.optional()
					.describe('The number of bathrooms'),
				num_bedrooms: z.string().optional().describe('The number of bedrooms'),
				occupancy: z.string().optional().describe('The number of occupancy'),
				property_type: z.string().optional().describe('The type of property'),
				square_feet: z
					.string()
					.optional()
					.describe('The number of square feet'),
			})
			.optional(),
	}),
});
const dealsCreateWithTextConsentInput = z.strictObject({
	body: z.strictObject({
		contact: z.strictObject({
			company_name: z
				.string()
				.optional()
				.describe('The company the contact is associated with'),
			email_addresses: texts
				.optional()
				.describe("The contact's email addresses"),
			full_name: z
				.string()
				.min(1)
				.describe('Full name. LeadSimple splits it into first and last name.')
				.optional(),
			mailing_address: z
				.string()
				.optional()
				.describe('The mailing address line 1'),
			mailing_city: z.string().optional().describe('The mailing address city'),
			mailing_state: z
				.string()
				.optional()
				.describe('The mailing address state'),
			mailing_zip_code: z
				.string()
				.optional()
				.describe('The mailing address zip code'),
			phone_numbers: phonesWithConsent,
		}),
		deal: z.strictObject({
			accept_duplicates: z
				.boolean()
				.describe(
					'true also creates a deal when the email or phone is known. false is the default.',
				)
				.optional(),
			assignee_id: identifier
				.describe(
					'User to assign the deal to. Without one the routing of the pipeline decides, and it can tell other people about the lead.',
				)
				.optional(),
			closed_at: time.describe('When the deal was closed at').optional(),
			comments: z.string().optional().describe('Comments related to the deal'),
			cost: z.string().optional().describe('Cost of the deal'),
			create_source_if_new: z
				.boolean()
				.optional()
				.describe(
					'Create source by name, if it does not already exist in the pipeline',
				),
			created_at: time.describe('When the deal was created').optional(),
			marketing_gclid: z
				.string()
				.optional()
				.describe('The Google Click ID, from a PPC click'),
			marketing_utm_campaign: z
				.string()
				.optional()
				.describe("The UTM campaign parameter, ie 'email-campaign-jan-23'"),
			marketing_utm_content: z
				.string()
				.optional()
				.describe('The UTM content parameter'),
			marketing_utm_id: identifier
				.optional()
				.describe('The UTM id parameter, required by GA4'),
			marketing_utm_medium: z
				.string()
				.optional()
				.describe("The UTM medium parameter, ie 'search'"),
			marketing_utm_source: z
				.string()
				.optional()
				.describe("The UTM source parameter, ie 'google'"),
			marketing_utm_source_platform: z
				.string()
				.optional()
				.describe('The UTM source platform parameter, supported by GA4'),
			marketing_utm_term: z
				.string()
				.optional()
				.describe(
					"The UTM campaign term parameter, ie 'property management Austin'",
				),
			name: z.string().optional().describe('The name of the new deal'),
			num_units: z
				.string()
				.optional()
				.describe('The number of units associated with the deal'),
			pipeline_id: identifier.describe('Pipeline to create the deal in'),
			source_id_or_name: z
				.string()
				.min(1)
				.describe(
					'Exact name or ID of the lead source, from pipelines.listSources. A source can mean that the person agreed to texts: then their number is marked that way.',
				)
				.optional(),
			stage_id: identifier
				.describe('Stage to start in, from pipelines.listStages.')
				.optional(),
			tags: texts.optional().describe('Tags to assign to deal'),
			value: z.string().optional().describe('Value of the deal'),
		}),
		property: z
			.strictObject({
				address_city: z
					.string()
					.optional()
					.describe('The property address city'),
				address_line_1: z
					.string()
					.optional()
					.describe('The property address line 1'),
				address_state: z
					.string()
					.optional()
					.describe('The property address state'),
				address_zip_code: z
					.string()
					.optional()
					.describe('The property address zip code'),
				estimated_rent: z.string().optional().describe('The estimated rent'),
				lease_end_date: time.describe('The lease end date').optional(),
				lease_start_date: time.describe('The lease start date').optional(),
				num_bathrooms: z
					.string()
					.optional()
					.describe('The number of bathrooms'),
				num_bedrooms: z.string().optional().describe('The number of bedrooms'),
				occupancy: z.string().optional().describe('The number of occupancy'),
				property_type: z.string().optional().describe('The type of property'),
				square_feet: z
					.string()
					.optional()
					.describe('The number of square feet'),
			})
			.optional(),
	}),
});
const dealsUpdateInput = z.strictObject({
	deal_id: segment,
	body: some(
		z
			.strictObject({
				assignee_id: identifier
					.optional()
					.describe('User to assign the deal to'),
				closed_at: time.describe('When the deal was closed at').optional(),
				comments: z
					.string()
					.optional()
					.describe('Comments related to the deal'),
				contact_ids: texts
					.optional()
					.describe('The IDs of the contacts related to this deal'),
				cost: z.string().optional().describe('Cost of the deal'),
				created_at: time.describe('When the deal was created at').optional(),
				name: z.string().optional().describe('The name of the new deal'),
				num_units: z
					.string()
					.optional()
					.describe('The number of units associated with the deal'),
				property_ids: texts
					.optional()
					.describe('The IDs of the properties related to this deal'),
				remove_tags: z
					.boolean()
					.describe('true takes the tags in tags off, false adds them.')
					.optional(),
				tags: texts.optional().describe('Tags to assign to deal'),
				unit_ids: texts
					.optional()
					.describe('The IDs of the units on the properties to associate'),
				value: z.string().optional().describe('Value of the deal'),
			})
			.refine((v) => (v.tags === undefined) === (v.remove_tags === undefined), {
				path: ['remove_tags'],
				message: 'Send tags together with remove_tags',
			}),
	),
});
const dealsMoveInput = z.strictObject({
	deal_id: segment,
	body: z.strictObject({
		pipeline_id: identifier.describe('Pipeline of the new stage.'),
		stage_id: identifier.describe('The new stage, from pipelines.listStages.'),
	}),
});
const dealsListStageChangesInput = z.strictObject({
	deal_id: segment,
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
	after: z
		.string()
		.min(1)
		.optional()
		.describe(
			'meta.next_cursor of the page before. Keep the other filters the same.',
		),
	since: seconds.optional().describe('From this Unix time in seconds on.'),
	before: seconds.optional().describe('Before this Unix time in seconds.'),
});
const dealsListAllStageChangesInput = z.strictObject({
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
	after: z
		.string()
		.min(1)
		.optional()
		.describe(
			'meta.next_cursor of the page before. Keep the other filters the same.',
		),
	since: seconds.optional().describe('From this Unix time in seconds on.'),
	before: seconds.optional().describe('Before this Unix time in seconds.'),
});
const contactsListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
	search: z
		.string()
		.max(254)
		.optional()
		.describe('Filters contacts by name, email, or phone number'),
	updated_since: seconds
		.optional()
		.describe('Changed since this Unix time in seconds.'),
	include_custom_fields: z
		.boolean()
		.optional()
		.describe(
			'true adds the custom fields. The request takes longer, and a page holds 100 at most.',
		),
});
const contactsCreateInput = z.strictObject({
	body: z
		.strictObject({
			company_name: z
				.string()
				.optional()
				.describe('The company name of the contact'),
			email_addresses: texts
				.optional()
				.describe("The contact's email addresses"),
			first_name: z
				.string()
				.optional()
				.describe('The first name of the contact'),
			last_name: z.string().optional().describe('The last name of the contact'),
			mailing_address: z
				.string()
				.optional()
				.describe('The mailing address line 1'),
			mailing_city: z.string().optional().describe('The mailing address city'),
			mailing_state: z
				.string()
				.optional()
				.describe('The mailing address state'),
			mailing_zip_code: z
				.string()
				.optional()
				.describe('The mailing address zip code'),
			phone_numbers: phones
				.describe('Phone numbers of the contact.')
				.optional(),
			tags: texts.optional().describe('Tags to assign to contact'),
		})
		.refine((v) => [v.first_name, v.last_name, v.company_name].some(Boolean), {
			path: ['first_name'],
			message: 'Give a name or a company',
		}),
});
const contactsUpdateInput = z.strictObject({
	contact_id: segment,
	body: some(
		z.strictObject({
			company_name: z
				.string()
				.optional()
				.describe('The company name of the contact'),
			email_addresses: texts
				.optional()
				.describe("The contact's email addresses"),
			first_name: z
				.string()
				.optional()
				.describe('The first name of the contact'),
			last_name: z.string().optional().describe('The last name of the contact'),
			mailing_address: z
				.string()
				.optional()
				.describe('The mailing address line 1'),
			mailing_city: z.string().optional().describe('The mailing address city'),
			mailing_state: z
				.string()
				.optional()
				.describe('The mailing address state'),
			mailing_zip_code: z
				.string()
				.optional()
				.describe('The mailing address zip code'),
			phone_numbers: phones
				.describe('Phone numbers of the contact.')
				.optional(),
			secondary_name: z
				.string()
				.optional()
				.describe('The secondary or company name of the contact'),
			tags: texts.optional().describe('Tags to assign to contact'),
		}),
	),
});
const pipelinesListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
	account_id: identifier.optional().describe('Account to fetch pipelines for'),
});
const pipelinesGetInput = z.strictObject({ pipeline_id: segment });
const pipelinesListDealsInput = z.strictObject({
	pipeline_id: segment,
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
	updated_since: seconds
		.optional()
		.describe('Changed since this Unix time in seconds.'),
	order_field: z
		.enum(['created_at', 'closed_at', 'updated_at', 'last_touched_at'])
		.optional()
		.describe('The default is created_at.'),
	order_direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('The default is asc.'),
	include_custom_fields: z
		.boolean()
		.optional()
		.describe(
			'true adds the custom fields. The request takes longer, and a page holds 100 at most.',
		),
});
const pipelinesListStagesInput = z.strictObject({
	pipeline_id: segment,
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
});
const pipelinesGetStageInput = z.strictObject({
	pipeline_id: segment,
	stage_id: segment,
});
const pipelinesListStepsInput = z.strictObject({
	pipeline_id: segment,
	stage_id: segment,
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
});
const pipelinesListSourcesInput = z.strictObject({
	pipeline_id: segment,
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
});
const pipelinesListCustomFieldsInput = z.strictObject({
	pipeline_id: segment,
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
});
const pipelinesListUsersInput = z.strictObject({
	pipeline_id: segment,
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
});
const processTypesListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
});
const processTypesGetInput = z.strictObject({ process_type_id: segment });
const processTypesListProcessesInput = z.strictObject({
	process_type_id: segment,
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
	updated_since: seconds
		.optional()
		.describe('Changed since this Unix time in seconds.'),
	order_field: z
		.enum(['created_at', 'closed_at', 'updated_at', 'last_touched_at'])
		.optional()
		.describe('The default is created_at.'),
	order_direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('The default is asc.'),
	include_custom_fields: z
		.boolean()
		.optional()
		.describe(
			'true adds the custom fields. The request takes longer, and a page holds 100 at most.',
		),
});
const processTypesListStagesInput = z.strictObject({
	process_type_id: segment,
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
});
const processTypesGetStageInput = z.strictObject({
	process_type_id: segment,
	stage_id: segment,
});
const processTypesListStepsInput = z.strictObject({
	process_type_id: segment,
	stage_id: segment,
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
});
const processTypesListAssigneeRolesInput = z.strictObject({
	process_type_id: segment,
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
});
const processTypesListContactRolesInput = z.strictObject({
	process_type_id: segment,
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
});
const processTypesListCustomFieldsInput = z.strictObject({
	process_type_id: segment,
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
});
const processTypesListUsersInput = z.strictObject({
	process_type_id: segment,
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
});
const processesListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
	process_type_id: identifier
		.optional()
		.describe('Process type to filter processes by'),
	search: z
		.string()
		.max(254)
		.optional()
		.describe(
			"Filters processes by name, email, or phone number. We'll include custom fields if this is present in the request.",
		),
	include_custom_fields: z
		.boolean()
		.optional()
		.describe(
			'true adds the custom fields. The request takes longer, and a page holds 100 at most.',
		),
	include_property_groups: z
		.boolean()
		.optional()
		.describe('true adds the property groups. The request takes longer.'),
	updated_since: seconds
		.optional()
		.describe('Changed since this Unix time in seconds.'),
});
const processesGetInput = z.strictObject({
	process_id: segment,
	include_custom_fields: z
		.boolean()
		.optional()
		.describe(
			'true adds the custom fields. The request takes longer, and a page holds 100 at most.',
		),
	include_property_groups: z
		.boolean()
		.optional()
		.describe('true adds the property groups. The request takes longer.'),
});
const processesCreateInput = z.strictObject({
	body: z.strictObject({
		contacts_in_roles: z
			.array(
				z.strictObject({
					role_id: identifier.describe(
						'Role, from processTypes.listContactRoles.',
					),
					contact_ids: texts,
				}),
			)
			.min(1)
			.optional(),
		process: z.strictObject({
			comments: z
				.string()
				.optional()
				.describe('Comments related to the process'),
			due_at: time.describe('When the process is due').optional(),
			name: z.string().optional().describe('The name of the new process'),
			process_type_id: identifier.describe(
				'Kind of process, from processTypes.list.',
			),
			stage_id: identifier.describe(
				'Stage to start in, from processTypes.listStages.',
			),
			tags: texts.optional().describe('Tags to assign to process'),
			user_id: identifier.optional().describe('User to assign the process to'),
		}),
		property_ids: texts
			.optional()
			.describe('The IDs of the properties related to this process'),
		unit_ids: texts
			.optional()
			.describe('The IDs of the units on the properties to associate'),
		users_in_roles: z
			.array(
				z.strictObject({
					role_id: identifier.describe(
						'Role, from processTypes.listAssigneeRoles.',
					),
					user_id: identifier,
				}),
			)
			.min(1)
			.optional(),
	}),
});
const processesUpdateInput = z.strictObject({
	process_id: segment,
	body: some(
		z
			.strictObject({
				closed_at: time.describe('When the process is closed').optional(),
				comments: z
					.string()
					.optional()
					.describe('Comments related to the process'),
				created_at: time.describe('When the process was created at').optional(),
				due_at: time.describe('When the process is due').optional(),
				name: z.string().optional().describe('The name of the new process'),
				remove_tags: z
					.boolean()
					.describe('true takes the tags in tags off, false adds them.')
					.optional(),
				tags: texts.optional().describe('Tags to assign to process'),
				user_id: identifier
					.optional()
					.describe('User to assign the process to'),
				users_in_roles: z
					.array(
						z.strictObject({
							role_id: identifier.describe(
								'Role, from processTypes.listAssigneeRoles.',
							),
							user_id: identifier,
						}),
					)
					.min(1)
					.optional(),
			})
			.refine((v) => (v.tags === undefined) === (v.remove_tags === undefined), {
				path: ['remove_tags'],
				message: 'Send tags together with remove_tags',
			}),
	),
});
const processesMoveInput = z.strictObject({
	process_id: segment,
	body: z.strictObject({
		stage_id: identifier.describe(
			'The new stage, from processTypes.listStages.',
		),
	}),
});
const propertiesListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
	search: z
		.string()
		.max(254)
		.optional()
		.describe('Filters properties by name, address line 1, or address city'),
	updated_since: seconds
		.optional()
		.describe('Changed since this Unix time in seconds.'),
	include_custom_fields: z
		.boolean()
		.optional()
		.describe(
			'true adds the custom fields. The request takes longer, and a page holds 100 at most.',
		),
	include_property_groups: z
		.boolean()
		.optional()
		.describe('true adds the property groups. The request takes longer.'),
});
const propertiesGetInput = z.strictObject({ property_id: segment });
const propertiesUpdateInput = z.strictObject({
	property_id: segment,
	body: some(
		z.strictObject({
			address_city: z.string().optional().describe('The property address city'),
			address_line_1: z
				.string()
				.optional()
				.describe('The property address line 1'),
			address_state: z
				.string()
				.optional()
				.describe('The property address state'),
			address_zip_code: z
				.string()
				.optional()
				.describe('The property address zip code'),
			property_type: z.string().optional().describe('The type of property'),
			tags: texts.optional().describe('Tags to assign to property'),
		}),
	),
});
const propertiesListUnitsInput = z.strictObject({
	property_id: segment,
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
	search: z.string().optional().describe('Filters units by unit_number'),
	updated_since: seconds
		.optional()
		.describe('Changed since this Unix time in seconds.'),
});
const propertiesUpdateUnitInput = z.strictObject({
	property_id: segment,
	unit_id: segment,
	body: some(
		z.strictObject({
			delinquent_rent: z.string().optional().describe('Delinquent rent'),
			estimated_rent: z.string().optional().describe('Estimated rent'),
			lease_end_date: time.describe('Lease end date').optional(),
			lease_start_date: time.describe('Lease start date').optional(),
			num_bathrooms: z.string().optional().describe('Number of bathrooms'),
			num_bedrooms: z.string().optional().describe('Number of bedrooms'),
			occupancy: z.string().optional().describe('Property occupancy'),
			square_feet: z.string().optional().describe('Property square feet'),
			unit_number: z.string().optional().describe('Unit number/symbol'),
		}),
	),
});
const propertyGroupsListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
});
const conversationsListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
	updated_since: seconds
		.optional()
		.describe('Changed since this Unix time in seconds.'),
	status: z
		.enum(['open', 'closed', 'snoozed'])
		.optional()
		.describe(
			'Filter conversations by status. Returns all statuses when omitted.',
		),
});
const conversationsListTagsInput = z.strictObject({});
const conversationsUpdateInput = z.strictObject({
	conversation_id: segment,
	body: some(
		z
			.strictObject({
				assignee_id: identifier
					.optional()
					.describe('User to assign the conversation to'),
				snoozed_until: time
					.describe(
						'Until when should the conversation be snoozed. Required when status is `snoozed`.',
					)
					.optional(),
				status: z
					.enum(['open', 'closed', 'snoozed'])
					.optional()
					.describe('New status to change the conversation to'),
			})
			.refine(
				(v) => (v.status === 'snoozed') === (v.snoozed_until !== undefined),
				{
					path: ['snoozed_until'],
					message: 'Send snoozed_until with the status snoozed, and only then',
				},
			),
	),
});
const conversationsTagInput = z.strictObject({
	conversation_id: segment,
	body: z.strictObject({
		tag: z
			.string()
			.min(1)
			.describe(
				'Tag to be applied to the conversation. You are only allowed to use whitelisted tags.',
			),
	}),
});
const callsListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
	updated_since: seconds
		.optional()
		.describe('Changed since this Unix time in seconds.'),
	include_custom_fields: z
		.boolean()
		.optional()
		.describe(
			'true adds the custom fields. The request takes longer, and a page holds 100 at most.',
		),
});
const callsLogInput = z.strictObject({
	body: z.strictObject({
		created_at: time.describe('When the call was created at').optional(),
		description: z.string().optional().describe('Call description of the call'),
		duration: z.number().int().min(0).describe('Length in seconds.').optional(),
		from: z.string().min(1).describe('Number being called from'),
		inbound: z
			.boolean()
			.optional()
			.describe(
				'Whether the call was inbound (if not specified, LeadSimple will try to infer this)',
			),
		outcome: z.enum(['no_answer', 'answered', 'voicemail']).optional(),
		recording_url: z.string().optional().describe('Audio call recording URL'),
		to: z.string().min(1).describe('Number being called'),
		user_email: z
			.string()
			.optional()
			.describe(
				"Email of the user who participated in the call, if you don't have their LeadSimple ID",
			),
		user_id: identifier
			.optional()
			.describe('LeadSimple ID of the user who participated in the call'),
	}),
});
const callsUpdateInput = z.strictObject({
	call_id: segment,
	body: z.strictObject({
		description: z.string().min(1).describe('Description of the call'),
	}),
});
const textMessagesListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
});
const textMessagesGetInput = z.strictObject({ text_message_id: segment });
const textMessagesCreateInput = z.strictObject({
	body: z.strictObject({
		created_at: time.describe('When the call was created at').optional(),
		description: z
			.string()
			.optional()
			.describe('Description of the text message'),
		from: z.string().min(1).describe('Number being texted from'),
		inbound: z
			.boolean()
			.optional()
			.describe(
				'Whether the text message was inbound (if not specified, LeadSimple will try to infer this)',
			),
		to: z.string().min(1).describe('Number being texted'),
		user_email: z
			.string()
			.optional()
			.describe(
				"Email of the user who participated in the text message, if you don't have their LeadSimple ID",
			),
		user_id: identifier
			.optional()
			.describe(
				'LeadSimple ID of the user who participated in the text message',
			),
	}),
});
const textMessagesUpdateInput = z.strictObject({
	text_message_id: segment,
	body: z.strictObject({
		description: z.string().min(1).describe('Description of the text message'),
	}),
});
const notesCreateInput = z.strictObject({
	body: z.strictObject({
		created_at: time
			.describe(
				"When the note was created at. If empty, we'll assume it was created at the time of the request.",
			)
			.optional(),
		description: z.string().min(1).describe('Note to be added to the deal'),
		direction: z
			.enum(['inbound', 'outbound'])
			.optional()
			.describe(
				'Whether this note refers to an inbound/outbound email/call/text',
			),
		kind: z.enum(['email', 'call', 'text']).optional().describe('Kind of note'),
		parent_id: identifier.describe('ID of the deal or process.'),
		parent_type: z
			.enum(['Deal', 'Process'])
			.describe('Whether this note belongs to a Process or a Deal'),
		user_id: identifier
			.optional()
			.describe('User to assign the note activity to'),
	}),
});
const tasksListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
	due_type: z.enum(['upcoming', 'completed']).optional(),
	updated_since: seconds
		.optional()
		.describe('Changed since this Unix time in seconds.'),
	include_custom_fields: z
		.boolean()
		.optional()
		.describe(
			'true adds the custom fields. The request takes longer, and a page holds 100 at most.',
		),
	include_property_groups: z
		.boolean()
		.optional()
		.describe('true adds the property groups. The request takes longer.'),
});
const customFieldsListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'How many on a page, from 1 to 200. LeadSimple takes 25 when you leave it out.',
		),
	category: z
		.enum(['contact', 'property', 'unit', 'deal', 'process'])
		.optional()
		.describe(
			'Filter custom fields by category: `contact`, `property`, `unit`, `deal`, `process`',
		),
});
const customFieldsCreateInput = z.strictObject({
	body: z.strictObject({
		category: z
			.enum(['contact', 'deal', 'process', 'property', 'unit'])
			.describe('The type of resource this custom field is associated with'),
		data_type: z
			.enum([
				'text',
				'number',
				'currency',
				'percentage',
				'choices',
				'date',
				'date_time',
				'url',
			])
			.describe('The type of data this custom field will be storing'),
		label: z.string().min(1).describe('The label/name of this custom field'),
		options: z
			.string()
			.min(1)
			.describe(
				'Default value or allowed values. LeadSimple does not show how several are written, so check the result with customFields.list.',
			)
			.optional(),
		pipeline_ids: texts
			.optional()
			.describe('The pipelines in which this custom field will be available'),
		process_type_ids: texts
			.optional()
			.describe(
				'The process types in which this custom field will be available',
			),
	}),
});
const reportsDealAgingInput = z.strictObject({
	body: z.strictObject({
		filters: z
			.strictObject({
				closed_at: period
					.optional()
					.describe(
						'Filter deals by closed_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				created_at: period
					.optional()
					.describe(
						'Filter deals by created_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				last_touched_at: period
					.optional()
					.describe(
						'Filter deals by last_touched_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				status: z
					.enum(['active', 'passive', 'won', 'lost', 'invalid'])
					.optional()
					.describe('Filter deals by status'),
			})
			.optional(),
		group_by: z.enum(['sources', 'users']),
	}),
});
const reportsDealCostInput = z.strictObject({
	body: z.strictObject({
		filters: z
			.strictObject({
				closed_at: period
					.optional()
					.describe(
						'Filter deals by closed_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				created_at: period
					.optional()
					.describe(
						'Filter deals by created_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				last_touched_at: period
					.optional()
					.describe(
						'Filter deals by last_touched_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				status: z
					.enum(['active', 'passive', 'won', 'lost', 'invalid'])
					.optional()
					.describe('Filter deals by status'),
			})
			.optional(),
		group_by: z.enum(['sources', 'users']),
		metric: z.enum([
			'costs',
			'cost_per_lead',
			'cost_per_valid_lead',
			'cost_per_conversion',
			'values',
			'value_per_conversion',
			'profit',
		]),
	}),
});
const reportsDealCostByMonthInput = z.strictObject({
	body: z.strictObject({
		filters: z
			.strictObject({
				closed_at: period
					.optional()
					.describe(
						'Filter deals by closed_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				created_at: period
					.optional()
					.describe(
						'Filter deals by created_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				last_touched_at: period
					.optional()
					.describe(
						'Filter deals by last_touched_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				status: z
					.enum(['active', 'passive', 'won', 'lost', 'invalid'])
					.optional()
					.describe('Filter deals by status'),
			})
			.optional(),
		group_by: z.enum(['sources', 'users']),
		year: z.number().int().min(2000).max(2100),
	}),
});
const reportsDealPersistenceInput = z.strictObject({
	body: z.strictObject({
		field: z.enum([
			'num_touches',
			'num_outbound_touches',
			'num_outbound_calls',
			'num_outbound_emails',
			'num_outbound_touches_to_close',
		]),
		filters: z
			.strictObject({
				closed_at: period
					.optional()
					.describe(
						'Filter deals by closed_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				created_at: period
					.optional()
					.describe(
						'Filter deals by created_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				last_touched_at: period
					.optional()
					.describe(
						'Filter deals by last_touched_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				status: z
					.enum(['active', 'passive', 'won', 'lost', 'invalid'])
					.optional()
					.describe('Filter deals by status'),
			})
			.optional(),
		group_by: z.enum(['sources', 'users']),
	}),
});
const reportsDealStatusInput = z.strictObject({
	body: z.strictObject({
		filters: z
			.strictObject({
				closed_at: period
					.optional()
					.describe(
						'Filter deals by closed_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				created_at: period
					.optional()
					.describe(
						'Filter deals by created_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				last_touched_at: period
					.optional()
					.describe(
						'Filter deals by last_touched_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				status: z
					.enum(['active', 'passive', 'won', 'lost', 'invalid'])
					.optional()
					.describe('Filter deals by status'),
			})
			.optional(),
		group_by: z.enum(['sources', 'users']),
	}),
});
const reportsDealTimeToCloseInput = z.strictObject({
	body: z.strictObject({
		filters: z
			.strictObject({
				closed_at: period
					.optional()
					.describe(
						'Filter deals by closed_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				created_at: period
					.optional()
					.describe(
						'Filter deals by created_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				last_touched_at: period
					.optional()
					.describe(
						'Filter deals by last_touched_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				status: z
					.enum(['active', 'passive', 'won', 'lost', 'invalid'])
					.optional()
					.describe('Filter deals by status'),
			})
			.optional(),
		group_by: z.enum(['sources', 'users']),
	}),
});
const reportsDealTimeToContactInput = z.strictObject({
	body: z.strictObject({
		field: z.enum([
			'time_to_first_touch',
			'time_to_first_call',
			'time_to_first_email',
		]),
		filters: z
			.strictObject({
				closed_at: period
					.optional()
					.describe(
						'Filter deals by closed_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				created_at: period
					.optional()
					.describe(
						'Filter deals by created_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				last_touched_at: period
					.optional()
					.describe(
						'Filter deals by last_touched_at (minimum and maximum UNIX timestamps, for example [1790812800, 1793491200]).',
					),
				status: z
					.enum(['active', 'passive', 'won', 'lost', 'invalid'])
					.optional()
					.describe('Filter deals by status'),
			})
			.optional(),
		group_by: z.enum(['sources', 'users']),
	}),
});
const webhookSubscriptionsListInput = z.strictObject({});
const webhookSubscriptionsGetInput = z.strictObject({
	webhook_subscription_id: segment,
});
const webhookSubscriptionsCreateInput = z.strictObject({
	body: z.strictObject({
		event_name: z
			.enum([
				'deal/created',
				'deal/changed_stage',
				'deal/changed_pipeline',
				'deal/changed_tags',
				'deal/reassigned',
				'deal/opened_email',
				'task/created',
				'task/reminder_due',
				'task/completed',
				'task/completed/manually',
				'task/completed/automatically',
				'process/created',
				'process/updated',
				'process/changed_stage',
				'process/changed_tags',
				'process/reassigned',
				'call/completed',
				'inbound_conversation/created',
				'outbound_conversation/created',
			])
			.describe('What event to subscribe to'),
		target_url: z
			.url({ protocol: /^https$/ })
			.refine(
				(v) => !v.includes('***'),
				'Give the whole address. Reads show *** in its place',
			)
			.describe(
				'An https address of yours, whole. The *** that reads show in its place is refused.',
			),
	}),
});
const webhookSubscriptionsUpdateInput = z.strictObject({
	webhook_subscription_id: segment,
	body: some(
		z.strictObject({
			event_name: z
				.enum([
					'deal/created',
					'deal/changed_stage',
					'deal/changed_pipeline',
					'deal/changed_tags',
					'deal/reassigned',
					'deal/opened_email',
					'task/created',
					'task/reminder_due',
					'task/completed',
					'task/completed/manually',
					'task/completed/automatically',
					'process/created',
					'process/updated',
					'process/changed_stage',
					'process/changed_tags',
					'process/reassigned',
					'call/completed',
					'inbound_conversation/created',
					'outbound_conversation/created',
				])
				.optional()
				.describe('What event to subscribe to'),
			target_url: z
				.url({ protocol: /^https$/ })
				.refine(
					(v) => !v.includes('***'),
					'Give the whole address. Reads show *** in its place',
				)
				.describe(
					'An https address of yours, whole. The *** that reads show in its place is refused.',
				)
				.optional(),
		}),
	),
});
const webhookSubscriptionsDeleteInput = z.strictObject({
	webhook_subscription_id: segment,
});
export const leadsimpleEndpointInputSchemas: {
	'account.get': typeof accountGetInput;
	'account.getUser': typeof accountGetUserInput;
	'accounts.list': typeof accountsListInput;
	'accounts.get': typeof accountsGetInput;
	'users.list': typeof usersListInput;
	'deals.list': typeof dealsListInput;
	'deals.get': typeof dealsGetInput;
	'deals.create': typeof dealsCreateInput;
	'deals.createWithTextConsent': typeof dealsCreateWithTextConsentInput;
	'deals.update': typeof dealsUpdateInput;
	'deals.move': typeof dealsMoveInput;
	'deals.listStageChanges': typeof dealsListStageChangesInput;
	'deals.listAllStageChanges': typeof dealsListAllStageChangesInput;
	'contacts.list': typeof contactsListInput;
	'contacts.create': typeof contactsCreateInput;
	'contacts.update': typeof contactsUpdateInput;
	'pipelines.list': typeof pipelinesListInput;
	'pipelines.get': typeof pipelinesGetInput;
	'pipelines.listDeals': typeof pipelinesListDealsInput;
	'pipelines.listStages': typeof pipelinesListStagesInput;
	'pipelines.getStage': typeof pipelinesGetStageInput;
	'pipelines.listSteps': typeof pipelinesListStepsInput;
	'pipelines.listSources': typeof pipelinesListSourcesInput;
	'pipelines.listCustomFields': typeof pipelinesListCustomFieldsInput;
	'pipelines.listUsers': typeof pipelinesListUsersInput;
	'processTypes.list': typeof processTypesListInput;
	'processTypes.get': typeof processTypesGetInput;
	'processTypes.listProcesses': typeof processTypesListProcessesInput;
	'processTypes.listStages': typeof processTypesListStagesInput;
	'processTypes.getStage': typeof processTypesGetStageInput;
	'processTypes.listSteps': typeof processTypesListStepsInput;
	'processTypes.listAssigneeRoles': typeof processTypesListAssigneeRolesInput;
	'processTypes.listContactRoles': typeof processTypesListContactRolesInput;
	'processTypes.listCustomFields': typeof processTypesListCustomFieldsInput;
	'processTypes.listUsers': typeof processTypesListUsersInput;
	'processes.list': typeof processesListInput;
	'processes.get': typeof processesGetInput;
	'processes.create': typeof processesCreateInput;
	'processes.update': typeof processesUpdateInput;
	'processes.move': typeof processesMoveInput;
	'properties.list': typeof propertiesListInput;
	'properties.get': typeof propertiesGetInput;
	'properties.update': typeof propertiesUpdateInput;
	'properties.listUnits': typeof propertiesListUnitsInput;
	'properties.updateUnit': typeof propertiesUpdateUnitInput;
	'propertyGroups.list': typeof propertyGroupsListInput;
	'conversations.list': typeof conversationsListInput;
	'conversations.listTags': typeof conversationsListTagsInput;
	'conversations.update': typeof conversationsUpdateInput;
	'conversations.tag': typeof conversationsTagInput;
	'calls.list': typeof callsListInput;
	'calls.log': typeof callsLogInput;
	'calls.update': typeof callsUpdateInput;
	'textMessages.list': typeof textMessagesListInput;
	'textMessages.get': typeof textMessagesGetInput;
	'textMessages.create': typeof textMessagesCreateInput;
	'textMessages.update': typeof textMessagesUpdateInput;
	'notes.create': typeof notesCreateInput;
	'tasks.list': typeof tasksListInput;
	'customFields.list': typeof customFieldsListInput;
	'customFields.create': typeof customFieldsCreateInput;
	'reports.dealAging': typeof reportsDealAgingInput;
	'reports.dealCost': typeof reportsDealCostInput;
	'reports.dealCostByMonth': typeof reportsDealCostByMonthInput;
	'reports.dealPersistence': typeof reportsDealPersistenceInput;
	'reports.dealStatus': typeof reportsDealStatusInput;
	'reports.dealTimeToClose': typeof reportsDealTimeToCloseInput;
	'reports.dealTimeToContact': typeof reportsDealTimeToContactInput;
	'webhookSubscriptions.list': typeof webhookSubscriptionsListInput;
	'webhookSubscriptions.get': typeof webhookSubscriptionsGetInput;
	'webhookSubscriptions.create': typeof webhookSubscriptionsCreateInput;
	'webhookSubscriptions.update': typeof webhookSubscriptionsUpdateInput;
	'webhookSubscriptions.delete': typeof webhookSubscriptionsDeleteInput;
} = {
	'account.get': accountGetInput,
	'account.getUser': accountGetUserInput,
	'accounts.list': accountsListInput,
	'accounts.get': accountsGetInput,
	'users.list': usersListInput,
	'deals.list': dealsListInput,
	'deals.get': dealsGetInput,
	'deals.create': dealsCreateInput,
	'deals.createWithTextConsent': dealsCreateWithTextConsentInput,
	'deals.update': dealsUpdateInput,
	'deals.move': dealsMoveInput,
	'deals.listStageChanges': dealsListStageChangesInput,
	'deals.listAllStageChanges': dealsListAllStageChangesInput,
	'contacts.list': contactsListInput,
	'contacts.create': contactsCreateInput,
	'contacts.update': contactsUpdateInput,
	'pipelines.list': pipelinesListInput,
	'pipelines.get': pipelinesGetInput,
	'pipelines.listDeals': pipelinesListDealsInput,
	'pipelines.listStages': pipelinesListStagesInput,
	'pipelines.getStage': pipelinesGetStageInput,
	'pipelines.listSteps': pipelinesListStepsInput,
	'pipelines.listSources': pipelinesListSourcesInput,
	'pipelines.listCustomFields': pipelinesListCustomFieldsInput,
	'pipelines.listUsers': pipelinesListUsersInput,
	'processTypes.list': processTypesListInput,
	'processTypes.get': processTypesGetInput,
	'processTypes.listProcesses': processTypesListProcessesInput,
	'processTypes.listStages': processTypesListStagesInput,
	'processTypes.getStage': processTypesGetStageInput,
	'processTypes.listSteps': processTypesListStepsInput,
	'processTypes.listAssigneeRoles': processTypesListAssigneeRolesInput,
	'processTypes.listContactRoles': processTypesListContactRolesInput,
	'processTypes.listCustomFields': processTypesListCustomFieldsInput,
	'processTypes.listUsers': processTypesListUsersInput,
	'processes.list': processesListInput,
	'processes.get': processesGetInput,
	'processes.create': processesCreateInput,
	'processes.update': processesUpdateInput,
	'processes.move': processesMoveInput,
	'properties.list': propertiesListInput,
	'properties.get': propertiesGetInput,
	'properties.update': propertiesUpdateInput,
	'properties.listUnits': propertiesListUnitsInput,
	'properties.updateUnit': propertiesUpdateUnitInput,
	'propertyGroups.list': propertyGroupsListInput,
	'conversations.list': conversationsListInput,
	'conversations.listTags': conversationsListTagsInput,
	'conversations.update': conversationsUpdateInput,
	'conversations.tag': conversationsTagInput,
	'calls.list': callsListInput,
	'calls.log': callsLogInput,
	'calls.update': callsUpdateInput,
	'textMessages.list': textMessagesListInput,
	'textMessages.get': textMessagesGetInput,
	'textMessages.create': textMessagesCreateInput,
	'textMessages.update': textMessagesUpdateInput,
	'notes.create': notesCreateInput,
	'tasks.list': tasksListInput,
	'customFields.list': customFieldsListInput,
	'customFields.create': customFieldsCreateInput,
	'reports.dealAging': reportsDealAgingInput,
	'reports.dealCost': reportsDealCostInput,
	'reports.dealCostByMonth': reportsDealCostByMonthInput,
	'reports.dealPersistence': reportsDealPersistenceInput,
	'reports.dealStatus': reportsDealStatusInput,
	'reports.dealTimeToClose': reportsDealTimeToCloseInput,
	'reports.dealTimeToContact': reportsDealTimeToContactInput,
	'webhookSubscriptions.list': webhookSubscriptionsListInput,
	'webhookSubscriptions.get': webhookSubscriptionsGetInput,
	'webhookSubscriptions.create': webhookSubscriptionsCreateInput,
	'webhookSubscriptions.update': webhookSubscriptionsUpdateInput,
	'webhookSubscriptions.delete': webhookSubscriptionsDeleteInput,
};
const accountGetOutput = z.looseObject({
	accounting_software: scalar.nullish(),
	created_at: z.string().nullish(),
	door_count: scalar.nullish(),
	gclid: z.string().nullish(),
	how_did_you_hear: z.string().nullish(),
	how_did_you_hear_other: z.string().nullish(),
	id: reference.nullish(),
	mrr: scalar.nullish(),
	name: z.string().nullish(),
	owner_email: z.string().nullish(),
	owner_name: z.string().nullish(),
	owner_phone: z.string().nullish(),
	plan_name: z.string().nullish(),
	spoke_to_sales: z.boolean().nullish(),
	trial_status: z.boolean().nullish(),
	uid: z.string().nullish(),
	unit_type: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const accountGetUserOutput = z.looseObject({
	created_at: z.string().nullish(),
	email: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	name: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const accountsListOutput = listOf(
	z.looseObject({
		accounting_software: scalar.nullish(),
		created_at: z.string().nullish(),
		door_count: scalar.nullish(),
		gclid: z.string().nullish(),
		how_did_you_hear: z.string().nullish(),
		how_did_you_hear_other: z.string().nullish(),
		id: reference.nullish(),
		mrr: scalar.nullish(),
		name: z.string().nullish(),
		owner_email: z.string().nullish(),
		owner_name: z.string().nullish(),
		owner_phone: z.string().nullish(),
		plan_name: z.string().nullish(),
		spoke_to_sales: z.boolean().nullish(),
		trial_status: z.boolean().nullish(),
		uid: z.string().nullish(),
		unit_type: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const accountsGetOutput = z.looseObject({
	accounting_software: scalar.nullish(),
	created_at: z.string().nullish(),
	door_count: scalar.nullish(),
	gclid: z.string().nullish(),
	how_did_you_hear: z.string().nullish(),
	how_did_you_hear_other: z.string().nullish(),
	id: reference.nullish(),
	mrr: scalar.nullish(),
	name: z.string().nullish(),
	owner_email: z.string().nullish(),
	owner_name: z.string().nullish(),
	owner_phone: z.string().nullish(),
	plan_name: z.string().nullish(),
	spoke_to_sales: z.boolean().nullish(),
	trial_status: z.boolean().nullish(),
	uid: z.string().nullish(),
	unit_type: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const usersListOutput = listOf(
	z.looseObject({
		created_at: z.string().nullish(),
		email: z.string().nullish(),
		id: reference.nullish(),
		link: z.string().nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const dealsListOutput = listOf(
	z.looseObject({
		created_at: z.string().nullish(),
		id: reference.nullish(),
		link: z.string().nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const dealsGetOutput = z.looseObject({
	assignee: z
		.looseObject({
			created_at: z.string().nullish(),
			email: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	closed_at: z.string().nullish(),
	comments: z.string().nullish(),
	contacts: z
		.union([
			z.array(
				z.looseObject({
					company_name: z.string().nullish(),
					contact_type: z.string().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					emails: z.json().nullish(),
					first_name: z.string().nullish(),
					id: reference.nullish(),
					last_name: z.string().nullish(),
					link: z.string().nullish(),
					mailing_address: z
						.looseObject({
							country: scalar.nullish(),
							created_at: z.string().nullish(),
							full_address: z.string().nullish(),
							id: reference.nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							line_3: z.string().nullish(),
							line_4: z.string().nullish(),
							locality: z.string().nullish(),
							postal_code: z.string().nullish(),
							region: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					name: z.string().nullish(),
					phone_numbers: z.json().nullish(),
					tags: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			z.looseObject({
				company_name: z.string().nullish(),
				contact_type: z.string().nullish(),
				created_at: z.string().nullish(),
				custom_fields: z
					.union([
						z.array(
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						),
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					])
					.nullish(),
				emails: z.json().nullish(),
				first_name: z.string().nullish(),
				id: reference.nullish(),
				last_name: z.string().nullish(),
				link: z.string().nullish(),
				mailing_address: z
					.looseObject({
						country: scalar.nullish(),
						created_at: z.string().nullish(),
						full_address: z.string().nullish(),
						id: reference.nullish(),
						line_1: z.string().nullish(),
						line_2: z.string().nullish(),
						line_3: z.string().nullish(),
						line_4: z.string().nullish(),
						locality: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				name: z.string().nullish(),
				phone_numbers: z.json().nullish(),
				tags: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
			}),
		])
		.nullish(),
	cost: scalar.nullish(),
	created_at: z.string().nullish(),
	custom_fields: z
		.union([
			z.array(
				z.looseObject({
					category: z.string().nullish(),
					created_at: z.string().nullish(),
					data_type: z.string().nullish(),
					key: z.string().nullish(),
					label: z.string().nullish(),
					label_id: reference.nullish(),
					options: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
					value: scalar.nullish(),
				}),
			),
			z.looseObject({
				category: z.string().nullish(),
				created_at: z.string().nullish(),
				data_type: z.string().nullish(),
				key: z.string().nullish(),
				label: z.string().nullish(),
				label_id: reference.nullish(),
				options: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
				value: scalar.nullish(),
			}),
		])
		.nullish(),
	first_contacted_at: z.string().nullish(),
	id: reference.nullish(),
	last_assigned_at: z.string().nullish(),
	last_called_at: z.string().nullish(),
	last_emailed_at: z.string().nullish(),
	last_inbound_touch_at: z.string().nullish(),
	link: z.string().nullish(),
	marketing_gclid: z.string().nullish(),
	marketing_utm_campaign: z.string().nullish(),
	marketing_utm_content: z.string().nullish(),
	marketing_utm_id: reference.nullish(),
	marketing_utm_medium: z.string().nullish(),
	marketing_utm_source: z.string().nullish(),
	marketing_utm_source_platform: z.string().nullish(),
	marketing_utm_term: z.string().nullish(),
	name: z.string().nullish(),
	next_task_due_at: z.string().nullish(),
	next_task_kind: scalar.nullish(),
	num_outbound_calls: scalar.nullish(),
	num_outbound_emails: scalar.nullish(),
	num_outbound_touches: scalar.nullish(),
	num_units: scalar.nullish(),
	pipeline: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	pipeline_id: reference.nullish(),
	properties: z
		.union([
			z.array(
				z.looseObject({
					address: z.string().nullish(),
					city: z.string().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					full_address: z
						.looseObject({
							country: scalar.nullish(),
							created_at: z.string().nullish(),
							full_address: z.string().nullish(),
							id: reference.nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							line_3: z.string().nullish(),
							line_4: z.string().nullish(),
							locality: z.string().nullish(),
							postal_code: z.string().nullish(),
							region: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					property_groups: z
						.union([
							z.array(
								z.looseObject({
									created_at: z.string().nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							),
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						])
						.nullish(),
					property_type: z.string().nullish(),
					state: z.string().nullish(),
					tags: z.array(z.json()).nullish(),
					unit: z
						.looseObject({
							amount_receivable: scalar.nullish(),
							created_at: z.string().nullish(),
							current_lease_move_in: scalar.nullish(),
							current_lease_move_out: scalar.nullish(),
							current_rent: scalar.nullish(),
							custom_fields: z.json().nullish(),
							delinquent_rent: scalar.nullish(),
							estimated_rent: scalar.nullish(),
							future_lease_move_in: z.string().nullish(),
							future_lease_move_out: z.string().nullish(),
							id: reference.nullish(),
							lease_end_date: z.string().nullish(),
							lease_start_date: z.string().nullish(),
							market_rent: scalar.nullish(),
							num_bathrooms: scalar.nullish(),
							num_bedrooms: scalar.nullish(),
							occupancy: scalar.nullish(),
							square_feet: scalar.nullish(),
							unit_number: scalar.nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					unit_count: scalar.nullish(),
					updated_at: z.string().nullish(),
					zip_code: z.string().nullish(),
				}),
			),
			z.looseObject({
				address: z.string().nullish(),
				city: z.string().nullish(),
				created_at: z.string().nullish(),
				custom_fields: z
					.union([
						z.array(
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						),
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					])
					.nullish(),
				full_address: z
					.looseObject({
						country: scalar.nullish(),
						created_at: z.string().nullish(),
						full_address: z.string().nullish(),
						id: reference.nullish(),
						line_1: z.string().nullish(),
						line_2: z.string().nullish(),
						line_3: z.string().nullish(),
						line_4: z.string().nullish(),
						locality: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				id: reference.nullish(),
				link: z.string().nullish(),
				property_groups: z
					.union([
						z.array(
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						),
						z.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						}),
					])
					.nullish(),
				property_type: z.string().nullish(),
				state: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				unit: z
					.looseObject({
						amount_receivable: scalar.nullish(),
						created_at: z.string().nullish(),
						current_lease_move_in: scalar.nullish(),
						current_lease_move_out: scalar.nullish(),
						current_rent: scalar.nullish(),
						custom_fields: z.json().nullish(),
						delinquent_rent: scalar.nullish(),
						estimated_rent: scalar.nullish(),
						future_lease_move_in: z.string().nullish(),
						future_lease_move_out: z.string().nullish(),
						id: reference.nullish(),
						lease_end_date: z.string().nullish(),
						lease_start_date: z.string().nullish(),
						market_rent: scalar.nullish(),
						num_bathrooms: scalar.nullish(),
						num_bedrooms: scalar.nullish(),
						occupancy: scalar.nullish(),
						square_feet: scalar.nullish(),
						unit_number: scalar.nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				unit_count: scalar.nullish(),
				updated_at: z.string().nullish(),
				zip_code: z.string().nullish(),
			}),
		])
		.nullish(),
	source: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	stage: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	tags: z.array(z.json()).nullish(),
	time_to_close: numeric.nullish(),
	time_to_first_call: numeric.nullish(),
	time_to_first_email: numeric.nullish(),
	time_to_first_touch: numeric.nullish(),
	updated_at: z.string().nullish(),
	value: scalar.nullish(),
});
const dealsCreateOutput = z.looseObject({
	assignee: z
		.looseObject({
			created_at: z.string().nullish(),
			email: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	closed_at: z.string().nullish(),
	comments: z.string().nullish(),
	contacts: z
		.union([
			z.array(
				z.looseObject({
					company_name: z.string().nullish(),
					contact_type: z.string().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					emails: z.json().nullish(),
					first_name: z.string().nullish(),
					id: reference.nullish(),
					last_name: z.string().nullish(),
					link: z.string().nullish(),
					mailing_address: z
						.looseObject({
							country: scalar.nullish(),
							created_at: z.string().nullish(),
							full_address: z.string().nullish(),
							id: reference.nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							line_3: z.string().nullish(),
							line_4: z.string().nullish(),
							locality: z.string().nullish(),
							postal_code: z.string().nullish(),
							region: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					name: z.string().nullish(),
					phone_numbers: z.json().nullish(),
					tags: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			z.looseObject({
				company_name: z.string().nullish(),
				contact_type: z.string().nullish(),
				created_at: z.string().nullish(),
				custom_fields: z
					.union([
						z.array(
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						),
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					])
					.nullish(),
				emails: z.json().nullish(),
				first_name: z.string().nullish(),
				id: reference.nullish(),
				last_name: z.string().nullish(),
				link: z.string().nullish(),
				mailing_address: z
					.looseObject({
						country: scalar.nullish(),
						created_at: z.string().nullish(),
						full_address: z.string().nullish(),
						id: reference.nullish(),
						line_1: z.string().nullish(),
						line_2: z.string().nullish(),
						line_3: z.string().nullish(),
						line_4: z.string().nullish(),
						locality: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				name: z.string().nullish(),
				phone_numbers: z.json().nullish(),
				tags: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
			}),
		])
		.nullish(),
	cost: scalar.nullish(),
	created_at: z.string().nullish(),
	custom_fields: z
		.union([
			z.array(
				z.looseObject({
					category: z.string().nullish(),
					created_at: z.string().nullish(),
					data_type: z.string().nullish(),
					key: z.string().nullish(),
					label: z.string().nullish(),
					label_id: reference.nullish(),
					options: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
					value: scalar.nullish(),
				}),
			),
			z.looseObject({
				category: z.string().nullish(),
				created_at: z.string().nullish(),
				data_type: z.string().nullish(),
				key: z.string().nullish(),
				label: z.string().nullish(),
				label_id: reference.nullish(),
				options: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
				value: scalar.nullish(),
			}),
		])
		.nullish(),
	first_contacted_at: z.string().nullish(),
	id: reference.nullish(),
	last_assigned_at: z.string().nullish(),
	last_called_at: z.string().nullish(),
	last_emailed_at: z.string().nullish(),
	last_inbound_touch_at: z.string().nullish(),
	link: z.string().nullish(),
	marketing_gclid: z.string().nullish(),
	marketing_utm_campaign: z.string().nullish(),
	marketing_utm_content: z.string().nullish(),
	marketing_utm_id: reference.nullish(),
	marketing_utm_medium: z.string().nullish(),
	marketing_utm_source: z.string().nullish(),
	marketing_utm_source_platform: z.string().nullish(),
	marketing_utm_term: z.string().nullish(),
	name: z.string().nullish(),
	next_task_due_at: z.string().nullish(),
	next_task_kind: scalar.nullish(),
	num_outbound_calls: scalar.nullish(),
	num_outbound_emails: scalar.nullish(),
	num_outbound_touches: scalar.nullish(),
	num_units: scalar.nullish(),
	pipeline: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	pipeline_id: reference.nullish(),
	properties: z
		.union([
			z.array(
				z.looseObject({
					address: z.string().nullish(),
					city: z.string().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					full_address: z
						.looseObject({
							country: scalar.nullish(),
							created_at: z.string().nullish(),
							full_address: z.string().nullish(),
							id: reference.nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							line_3: z.string().nullish(),
							line_4: z.string().nullish(),
							locality: z.string().nullish(),
							postal_code: z.string().nullish(),
							region: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					property_groups: z
						.union([
							z.array(
								z.looseObject({
									created_at: z.string().nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							),
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						])
						.nullish(),
					property_type: z.string().nullish(),
					state: z.string().nullish(),
					tags: z.array(z.json()).nullish(),
					unit: z
						.looseObject({
							amount_receivable: scalar.nullish(),
							created_at: z.string().nullish(),
							current_lease_move_in: scalar.nullish(),
							current_lease_move_out: scalar.nullish(),
							current_rent: scalar.nullish(),
							custom_fields: z.json().nullish(),
							delinquent_rent: scalar.nullish(),
							estimated_rent: scalar.nullish(),
							future_lease_move_in: z.string().nullish(),
							future_lease_move_out: z.string().nullish(),
							id: reference.nullish(),
							lease_end_date: z.string().nullish(),
							lease_start_date: z.string().nullish(),
							market_rent: scalar.nullish(),
							num_bathrooms: scalar.nullish(),
							num_bedrooms: scalar.nullish(),
							occupancy: scalar.nullish(),
							square_feet: scalar.nullish(),
							unit_number: scalar.nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					unit_count: scalar.nullish(),
					updated_at: z.string().nullish(),
					zip_code: z.string().nullish(),
				}),
			),
			z.looseObject({
				address: z.string().nullish(),
				city: z.string().nullish(),
				created_at: z.string().nullish(),
				custom_fields: z
					.union([
						z.array(
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						),
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					])
					.nullish(),
				full_address: z
					.looseObject({
						country: scalar.nullish(),
						created_at: z.string().nullish(),
						full_address: z.string().nullish(),
						id: reference.nullish(),
						line_1: z.string().nullish(),
						line_2: z.string().nullish(),
						line_3: z.string().nullish(),
						line_4: z.string().nullish(),
						locality: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				id: reference.nullish(),
				link: z.string().nullish(),
				property_groups: z
					.union([
						z.array(
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						),
						z.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						}),
					])
					.nullish(),
				property_type: z.string().nullish(),
				state: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				unit: z
					.looseObject({
						amount_receivable: scalar.nullish(),
						created_at: z.string().nullish(),
						current_lease_move_in: scalar.nullish(),
						current_lease_move_out: scalar.nullish(),
						current_rent: scalar.nullish(),
						custom_fields: z.json().nullish(),
						delinquent_rent: scalar.nullish(),
						estimated_rent: scalar.nullish(),
						future_lease_move_in: z.string().nullish(),
						future_lease_move_out: z.string().nullish(),
						id: reference.nullish(),
						lease_end_date: z.string().nullish(),
						lease_start_date: z.string().nullish(),
						market_rent: scalar.nullish(),
						num_bathrooms: scalar.nullish(),
						num_bedrooms: scalar.nullish(),
						occupancy: scalar.nullish(),
						square_feet: scalar.nullish(),
						unit_number: scalar.nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				unit_count: scalar.nullish(),
				updated_at: z.string().nullish(),
				zip_code: z.string().nullish(),
			}),
		])
		.nullish(),
	source: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	stage: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	tags: z.array(z.json()).nullish(),
	time_to_close: numeric.nullish(),
	time_to_first_call: numeric.nullish(),
	time_to_first_email: numeric.nullish(),
	time_to_first_touch: numeric.nullish(),
	updated_at: z.string().nullish(),
	value: scalar.nullish(),
});
const dealsCreateWithTextConsentOutput = z.looseObject({
	assignee: z
		.looseObject({
			created_at: z.string().nullish(),
			email: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	closed_at: z.string().nullish(),
	comments: z.string().nullish(),
	contacts: z
		.union([
			z.array(
				z.looseObject({
					company_name: z.string().nullish(),
					contact_type: z.string().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					emails: z.json().nullish(),
					first_name: z.string().nullish(),
					id: reference.nullish(),
					last_name: z.string().nullish(),
					link: z.string().nullish(),
					mailing_address: z
						.looseObject({
							country: scalar.nullish(),
							created_at: z.string().nullish(),
							full_address: z.string().nullish(),
							id: reference.nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							line_3: z.string().nullish(),
							line_4: z.string().nullish(),
							locality: z.string().nullish(),
							postal_code: z.string().nullish(),
							region: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					name: z.string().nullish(),
					phone_numbers: z.json().nullish(),
					tags: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			z.looseObject({
				company_name: z.string().nullish(),
				contact_type: z.string().nullish(),
				created_at: z.string().nullish(),
				custom_fields: z
					.union([
						z.array(
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						),
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					])
					.nullish(),
				emails: z.json().nullish(),
				first_name: z.string().nullish(),
				id: reference.nullish(),
				last_name: z.string().nullish(),
				link: z.string().nullish(),
				mailing_address: z
					.looseObject({
						country: scalar.nullish(),
						created_at: z.string().nullish(),
						full_address: z.string().nullish(),
						id: reference.nullish(),
						line_1: z.string().nullish(),
						line_2: z.string().nullish(),
						line_3: z.string().nullish(),
						line_4: z.string().nullish(),
						locality: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				name: z.string().nullish(),
				phone_numbers: z.json().nullish(),
				tags: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
			}),
		])
		.nullish(),
	cost: scalar.nullish(),
	created_at: z.string().nullish(),
	custom_fields: z
		.union([
			z.array(
				z.looseObject({
					category: z.string().nullish(),
					created_at: z.string().nullish(),
					data_type: z.string().nullish(),
					key: z.string().nullish(),
					label: z.string().nullish(),
					label_id: reference.nullish(),
					options: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
					value: scalar.nullish(),
				}),
			),
			z.looseObject({
				category: z.string().nullish(),
				created_at: z.string().nullish(),
				data_type: z.string().nullish(),
				key: z.string().nullish(),
				label: z.string().nullish(),
				label_id: reference.nullish(),
				options: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
				value: scalar.nullish(),
			}),
		])
		.nullish(),
	first_contacted_at: z.string().nullish(),
	id: reference.nullish(),
	last_assigned_at: z.string().nullish(),
	last_called_at: z.string().nullish(),
	last_emailed_at: z.string().nullish(),
	last_inbound_touch_at: z.string().nullish(),
	link: z.string().nullish(),
	marketing_gclid: z.string().nullish(),
	marketing_utm_campaign: z.string().nullish(),
	marketing_utm_content: z.string().nullish(),
	marketing_utm_id: reference.nullish(),
	marketing_utm_medium: z.string().nullish(),
	marketing_utm_source: z.string().nullish(),
	marketing_utm_source_platform: z.string().nullish(),
	marketing_utm_term: z.string().nullish(),
	name: z.string().nullish(),
	next_task_due_at: z.string().nullish(),
	next_task_kind: scalar.nullish(),
	num_outbound_calls: scalar.nullish(),
	num_outbound_emails: scalar.nullish(),
	num_outbound_touches: scalar.nullish(),
	num_units: scalar.nullish(),
	pipeline: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	pipeline_id: reference.nullish(),
	properties: z
		.union([
			z.array(
				z.looseObject({
					address: z.string().nullish(),
					city: z.string().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					full_address: z
						.looseObject({
							country: scalar.nullish(),
							created_at: z.string().nullish(),
							full_address: z.string().nullish(),
							id: reference.nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							line_3: z.string().nullish(),
							line_4: z.string().nullish(),
							locality: z.string().nullish(),
							postal_code: z.string().nullish(),
							region: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					property_groups: z
						.union([
							z.array(
								z.looseObject({
									created_at: z.string().nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							),
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						])
						.nullish(),
					property_type: z.string().nullish(),
					state: z.string().nullish(),
					tags: z.array(z.json()).nullish(),
					unit: z
						.looseObject({
							amount_receivable: scalar.nullish(),
							created_at: z.string().nullish(),
							current_lease_move_in: scalar.nullish(),
							current_lease_move_out: scalar.nullish(),
							current_rent: scalar.nullish(),
							custom_fields: z.json().nullish(),
							delinquent_rent: scalar.nullish(),
							estimated_rent: scalar.nullish(),
							future_lease_move_in: z.string().nullish(),
							future_lease_move_out: z.string().nullish(),
							id: reference.nullish(),
							lease_end_date: z.string().nullish(),
							lease_start_date: z.string().nullish(),
							market_rent: scalar.nullish(),
							num_bathrooms: scalar.nullish(),
							num_bedrooms: scalar.nullish(),
							occupancy: scalar.nullish(),
							square_feet: scalar.nullish(),
							unit_number: scalar.nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					unit_count: scalar.nullish(),
					updated_at: z.string().nullish(),
					zip_code: z.string().nullish(),
				}),
			),
			z.looseObject({
				address: z.string().nullish(),
				city: z.string().nullish(),
				created_at: z.string().nullish(),
				custom_fields: z
					.union([
						z.array(
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						),
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					])
					.nullish(),
				full_address: z
					.looseObject({
						country: scalar.nullish(),
						created_at: z.string().nullish(),
						full_address: z.string().nullish(),
						id: reference.nullish(),
						line_1: z.string().nullish(),
						line_2: z.string().nullish(),
						line_3: z.string().nullish(),
						line_4: z.string().nullish(),
						locality: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				id: reference.nullish(),
				link: z.string().nullish(),
				property_groups: z
					.union([
						z.array(
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						),
						z.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						}),
					])
					.nullish(),
				property_type: z.string().nullish(),
				state: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				unit: z
					.looseObject({
						amount_receivable: scalar.nullish(),
						created_at: z.string().nullish(),
						current_lease_move_in: scalar.nullish(),
						current_lease_move_out: scalar.nullish(),
						current_rent: scalar.nullish(),
						custom_fields: z.json().nullish(),
						delinquent_rent: scalar.nullish(),
						estimated_rent: scalar.nullish(),
						future_lease_move_in: z.string().nullish(),
						future_lease_move_out: z.string().nullish(),
						id: reference.nullish(),
						lease_end_date: z.string().nullish(),
						lease_start_date: z.string().nullish(),
						market_rent: scalar.nullish(),
						num_bathrooms: scalar.nullish(),
						num_bedrooms: scalar.nullish(),
						occupancy: scalar.nullish(),
						square_feet: scalar.nullish(),
						unit_number: scalar.nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				unit_count: scalar.nullish(),
				updated_at: z.string().nullish(),
				zip_code: z.string().nullish(),
			}),
		])
		.nullish(),
	source: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	stage: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	tags: z.array(z.json()).nullish(),
	time_to_close: numeric.nullish(),
	time_to_first_call: numeric.nullish(),
	time_to_first_email: numeric.nullish(),
	time_to_first_touch: numeric.nullish(),
	updated_at: z.string().nullish(),
	value: scalar.nullish(),
});
const dealsUpdateOutput = z.looseObject({
	assignee: z
		.looseObject({
			created_at: z.string().nullish(),
			email: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	closed_at: z.string().nullish(),
	comments: z.string().nullish(),
	contacts: z
		.union([
			z.array(
				z.looseObject({
					company_name: z.string().nullish(),
					contact_type: z.string().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					emails: z.json().nullish(),
					first_name: z.string().nullish(),
					id: reference.nullish(),
					last_name: z.string().nullish(),
					link: z.string().nullish(),
					mailing_address: z
						.looseObject({
							country: scalar.nullish(),
							created_at: z.string().nullish(),
							full_address: z.string().nullish(),
							id: reference.nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							line_3: z.string().nullish(),
							line_4: z.string().nullish(),
							locality: z.string().nullish(),
							postal_code: z.string().nullish(),
							region: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					name: z.string().nullish(),
					phone_numbers: z.json().nullish(),
					tags: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			z.looseObject({
				company_name: z.string().nullish(),
				contact_type: z.string().nullish(),
				created_at: z.string().nullish(),
				custom_fields: z
					.union([
						z.array(
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						),
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					])
					.nullish(),
				emails: z.json().nullish(),
				first_name: z.string().nullish(),
				id: reference.nullish(),
				last_name: z.string().nullish(),
				link: z.string().nullish(),
				mailing_address: z
					.looseObject({
						country: scalar.nullish(),
						created_at: z.string().nullish(),
						full_address: z.string().nullish(),
						id: reference.nullish(),
						line_1: z.string().nullish(),
						line_2: z.string().nullish(),
						line_3: z.string().nullish(),
						line_4: z.string().nullish(),
						locality: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				name: z.string().nullish(),
				phone_numbers: z.json().nullish(),
				tags: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
			}),
		])
		.nullish(),
	cost: scalar.nullish(),
	created_at: z.string().nullish(),
	custom_fields: z
		.union([
			z.array(
				z.looseObject({
					category: z.string().nullish(),
					created_at: z.string().nullish(),
					data_type: z.string().nullish(),
					key: z.string().nullish(),
					label: z.string().nullish(),
					label_id: reference.nullish(),
					options: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
					value: scalar.nullish(),
				}),
			),
			z.looseObject({
				category: z.string().nullish(),
				created_at: z.string().nullish(),
				data_type: z.string().nullish(),
				key: z.string().nullish(),
				label: z.string().nullish(),
				label_id: reference.nullish(),
				options: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
				value: scalar.nullish(),
			}),
		])
		.nullish(),
	first_contacted_at: z.string().nullish(),
	id: reference.nullish(),
	last_assigned_at: z.string().nullish(),
	last_called_at: z.string().nullish(),
	last_emailed_at: z.string().nullish(),
	last_inbound_touch_at: z.string().nullish(),
	link: z.string().nullish(),
	marketing_gclid: z.string().nullish(),
	marketing_utm_campaign: z.string().nullish(),
	marketing_utm_content: z.string().nullish(),
	marketing_utm_id: reference.nullish(),
	marketing_utm_medium: z.string().nullish(),
	marketing_utm_source: z.string().nullish(),
	marketing_utm_source_platform: z.string().nullish(),
	marketing_utm_term: z.string().nullish(),
	name: z.string().nullish(),
	next_task_due_at: z.string().nullish(),
	next_task_kind: scalar.nullish(),
	num_outbound_calls: scalar.nullish(),
	num_outbound_emails: scalar.nullish(),
	num_outbound_touches: scalar.nullish(),
	num_units: scalar.nullish(),
	pipeline: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	pipeline_id: reference.nullish(),
	properties: z
		.union([
			z.array(
				z.looseObject({
					address: z.string().nullish(),
					city: z.string().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					full_address: z
						.looseObject({
							country: scalar.nullish(),
							created_at: z.string().nullish(),
							full_address: z.string().nullish(),
							id: reference.nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							line_3: z.string().nullish(),
							line_4: z.string().nullish(),
							locality: z.string().nullish(),
							postal_code: z.string().nullish(),
							region: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					property_groups: z
						.union([
							z.array(
								z.looseObject({
									created_at: z.string().nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							),
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						])
						.nullish(),
					property_type: z.string().nullish(),
					state: z.string().nullish(),
					tags: z.array(z.json()).nullish(),
					unit: z
						.looseObject({
							amount_receivable: scalar.nullish(),
							created_at: z.string().nullish(),
							current_lease_move_in: scalar.nullish(),
							current_lease_move_out: scalar.nullish(),
							current_rent: scalar.nullish(),
							custom_fields: z.json().nullish(),
							delinquent_rent: scalar.nullish(),
							estimated_rent: scalar.nullish(),
							future_lease_move_in: z.string().nullish(),
							future_lease_move_out: z.string().nullish(),
							id: reference.nullish(),
							lease_end_date: z.string().nullish(),
							lease_start_date: z.string().nullish(),
							market_rent: scalar.nullish(),
							num_bathrooms: scalar.nullish(),
							num_bedrooms: scalar.nullish(),
							occupancy: scalar.nullish(),
							square_feet: scalar.nullish(),
							unit_number: scalar.nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					unit_count: scalar.nullish(),
					updated_at: z.string().nullish(),
					zip_code: z.string().nullish(),
				}),
			),
			z.looseObject({
				address: z.string().nullish(),
				city: z.string().nullish(),
				created_at: z.string().nullish(),
				custom_fields: z
					.union([
						z.array(
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						),
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					])
					.nullish(),
				full_address: z
					.looseObject({
						country: scalar.nullish(),
						created_at: z.string().nullish(),
						full_address: z.string().nullish(),
						id: reference.nullish(),
						line_1: z.string().nullish(),
						line_2: z.string().nullish(),
						line_3: z.string().nullish(),
						line_4: z.string().nullish(),
						locality: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				id: reference.nullish(),
				link: z.string().nullish(),
				property_groups: z
					.union([
						z.array(
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						),
						z.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						}),
					])
					.nullish(),
				property_type: z.string().nullish(),
				state: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				unit: z
					.looseObject({
						amount_receivable: scalar.nullish(),
						created_at: z.string().nullish(),
						current_lease_move_in: scalar.nullish(),
						current_lease_move_out: scalar.nullish(),
						current_rent: scalar.nullish(),
						custom_fields: z.json().nullish(),
						delinquent_rent: scalar.nullish(),
						estimated_rent: scalar.nullish(),
						future_lease_move_in: z.string().nullish(),
						future_lease_move_out: z.string().nullish(),
						id: reference.nullish(),
						lease_end_date: z.string().nullish(),
						lease_start_date: z.string().nullish(),
						market_rent: scalar.nullish(),
						num_bathrooms: scalar.nullish(),
						num_bedrooms: scalar.nullish(),
						occupancy: scalar.nullish(),
						square_feet: scalar.nullish(),
						unit_number: scalar.nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				unit_count: scalar.nullish(),
				updated_at: z.string().nullish(),
				zip_code: z.string().nullish(),
			}),
		])
		.nullish(),
	source: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	stage: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	tags: z.array(z.json()).nullish(),
	time_to_close: numeric.nullish(),
	time_to_first_call: numeric.nullish(),
	time_to_first_email: numeric.nullish(),
	time_to_first_touch: numeric.nullish(),
	updated_at: z.string().nullish(),
	value: scalar.nullish(),
});
const dealsMoveOutput = z.looseObject({
	assignee: z
		.looseObject({
			created_at: z.string().nullish(),
			email: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	closed_at: z.string().nullish(),
	comments: z.string().nullish(),
	contacts: z
		.union([
			z.array(
				z.looseObject({
					company_name: z.string().nullish(),
					contact_type: z.string().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					emails: z.json().nullish(),
					first_name: z.string().nullish(),
					id: reference.nullish(),
					last_name: z.string().nullish(),
					link: z.string().nullish(),
					mailing_address: z
						.looseObject({
							country: scalar.nullish(),
							created_at: z.string().nullish(),
							full_address: z.string().nullish(),
							id: reference.nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							line_3: z.string().nullish(),
							line_4: z.string().nullish(),
							locality: z.string().nullish(),
							postal_code: z.string().nullish(),
							region: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					name: z.string().nullish(),
					phone_numbers: z.json().nullish(),
					tags: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			z.looseObject({
				company_name: z.string().nullish(),
				contact_type: z.string().nullish(),
				created_at: z.string().nullish(),
				custom_fields: z
					.union([
						z.array(
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						),
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					])
					.nullish(),
				emails: z.json().nullish(),
				first_name: z.string().nullish(),
				id: reference.nullish(),
				last_name: z.string().nullish(),
				link: z.string().nullish(),
				mailing_address: z
					.looseObject({
						country: scalar.nullish(),
						created_at: z.string().nullish(),
						full_address: z.string().nullish(),
						id: reference.nullish(),
						line_1: z.string().nullish(),
						line_2: z.string().nullish(),
						line_3: z.string().nullish(),
						line_4: z.string().nullish(),
						locality: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				name: z.string().nullish(),
				phone_numbers: z.json().nullish(),
				tags: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
			}),
		])
		.nullish(),
	cost: scalar.nullish(),
	created_at: z.string().nullish(),
	custom_fields: z
		.union([
			z.array(
				z.looseObject({
					category: z.string().nullish(),
					created_at: z.string().nullish(),
					data_type: z.string().nullish(),
					key: z.string().nullish(),
					label: z.string().nullish(),
					label_id: reference.nullish(),
					options: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
					value: scalar.nullish(),
				}),
			),
			z.looseObject({
				category: z.string().nullish(),
				created_at: z.string().nullish(),
				data_type: z.string().nullish(),
				key: z.string().nullish(),
				label: z.string().nullish(),
				label_id: reference.nullish(),
				options: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
				value: scalar.nullish(),
			}),
		])
		.nullish(),
	first_contacted_at: z.string().nullish(),
	id: reference.nullish(),
	last_assigned_at: z.string().nullish(),
	last_called_at: z.string().nullish(),
	last_emailed_at: z.string().nullish(),
	last_inbound_touch_at: z.string().nullish(),
	link: z.string().nullish(),
	marketing_gclid: z.string().nullish(),
	marketing_utm_campaign: z.string().nullish(),
	marketing_utm_content: z.string().nullish(),
	marketing_utm_id: reference.nullish(),
	marketing_utm_medium: z.string().nullish(),
	marketing_utm_source: z.string().nullish(),
	marketing_utm_source_platform: z.string().nullish(),
	marketing_utm_term: z.string().nullish(),
	name: z.string().nullish(),
	next_task_due_at: z.string().nullish(),
	next_task_kind: scalar.nullish(),
	num_outbound_calls: scalar.nullish(),
	num_outbound_emails: scalar.nullish(),
	num_outbound_touches: scalar.nullish(),
	num_units: scalar.nullish(),
	pipeline: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	pipeline_id: reference.nullish(),
	properties: z
		.union([
			z.array(
				z.looseObject({
					address: z.string().nullish(),
					city: z.string().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					full_address: z
						.looseObject({
							country: scalar.nullish(),
							created_at: z.string().nullish(),
							full_address: z.string().nullish(),
							id: reference.nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							line_3: z.string().nullish(),
							line_4: z.string().nullish(),
							locality: z.string().nullish(),
							postal_code: z.string().nullish(),
							region: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					property_groups: z
						.union([
							z.array(
								z.looseObject({
									created_at: z.string().nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							),
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						])
						.nullish(),
					property_type: z.string().nullish(),
					state: z.string().nullish(),
					tags: z.array(z.json()).nullish(),
					unit: z
						.looseObject({
							amount_receivable: scalar.nullish(),
							created_at: z.string().nullish(),
							current_lease_move_in: scalar.nullish(),
							current_lease_move_out: scalar.nullish(),
							current_rent: scalar.nullish(),
							custom_fields: z.json().nullish(),
							delinquent_rent: scalar.nullish(),
							estimated_rent: scalar.nullish(),
							future_lease_move_in: z.string().nullish(),
							future_lease_move_out: z.string().nullish(),
							id: reference.nullish(),
							lease_end_date: z.string().nullish(),
							lease_start_date: z.string().nullish(),
							market_rent: scalar.nullish(),
							num_bathrooms: scalar.nullish(),
							num_bedrooms: scalar.nullish(),
							occupancy: scalar.nullish(),
							square_feet: scalar.nullish(),
							unit_number: scalar.nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					unit_count: scalar.nullish(),
					updated_at: z.string().nullish(),
					zip_code: z.string().nullish(),
				}),
			),
			z.looseObject({
				address: z.string().nullish(),
				city: z.string().nullish(),
				created_at: z.string().nullish(),
				custom_fields: z
					.union([
						z.array(
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						),
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					])
					.nullish(),
				full_address: z
					.looseObject({
						country: scalar.nullish(),
						created_at: z.string().nullish(),
						full_address: z.string().nullish(),
						id: reference.nullish(),
						line_1: z.string().nullish(),
						line_2: z.string().nullish(),
						line_3: z.string().nullish(),
						line_4: z.string().nullish(),
						locality: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				id: reference.nullish(),
				link: z.string().nullish(),
				property_groups: z
					.union([
						z.array(
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						),
						z.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						}),
					])
					.nullish(),
				property_type: z.string().nullish(),
				state: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				unit: z
					.looseObject({
						amount_receivable: scalar.nullish(),
						created_at: z.string().nullish(),
						current_lease_move_in: scalar.nullish(),
						current_lease_move_out: scalar.nullish(),
						current_rent: scalar.nullish(),
						custom_fields: z.json().nullish(),
						delinquent_rent: scalar.nullish(),
						estimated_rent: scalar.nullish(),
						future_lease_move_in: z.string().nullish(),
						future_lease_move_out: z.string().nullish(),
						id: reference.nullish(),
						lease_end_date: z.string().nullish(),
						lease_start_date: z.string().nullish(),
						market_rent: scalar.nullish(),
						num_bathrooms: scalar.nullish(),
						num_bedrooms: scalar.nullish(),
						occupancy: scalar.nullish(),
						square_feet: scalar.nullish(),
						unit_number: scalar.nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				unit_count: scalar.nullish(),
				updated_at: z.string().nullish(),
				zip_code: z.string().nullish(),
			}),
		])
		.nullish(),
	source: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	stage: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	tags: z.array(z.json()).nullish(),
	time_to_close: numeric.nullish(),
	time_to_first_call: numeric.nullish(),
	time_to_first_email: numeric.nullish(),
	time_to_first_touch: numeric.nullish(),
	updated_at: z.string().nullish(),
	value: scalar.nullish(),
});
const dealsListStageChangesOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			created_at: z.string().nullish(),
			deal: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			id: reference.nullish(),
			new_stage: z.string().nullish(),
			pipeline: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			previous_stage: z.string().nullish(),
			trigger: z.string().nullish(),
			user: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
		}),
	),
	meta: z
		.looseObject({
			has_more: z.boolean().nullish(),
			next_cursor: z.string().nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const dealsListAllStageChangesOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			created_at: z.string().nullish(),
			deal: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			id: reference.nullish(),
			new_stage: z.string().nullish(),
			pipeline: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			previous_stage: z.string().nullish(),
			trigger: z.string().nullish(),
			user: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
		}),
	),
	meta: z
		.looseObject({
			has_more: z.boolean().nullish(),
			next_cursor: z.string().nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const contactsListOutput = listOf(
	z.looseObject({
		company_name: z.string().nullish(),
		contact_type: z.string().nullish(),
		created_at: z.string().nullish(),
		custom_fields: z.union([z.array(outCustomField), outCustomField]).nullish(),
		emails: z.json().nullish(),
		first_name: z.string().nullish(),
		id: reference.nullish(),
		last_name: z.string().nullish(),
		link: z.string().nullish(),
		mailing_address: outAddress.nullish(),
		name: z.string().nullish(),
		phone_numbers: z.json().nullish(),
		tags: z.array(z.json()).nullish(),
		updated_at: z.string().nullish(),
	}),
);
const contactsCreateOutput = z.looseObject({
	company_name: z.string().nullish(),
	contact_type: z.string().nullish(),
	created_at: z.string().nullish(),
	custom_fields: z
		.union([
			z.array(
				z.looseObject({
					category: z.string().nullish(),
					created_at: z.string().nullish(),
					data_type: z.string().nullish(),
					key: z.string().nullish(),
					label: z.string().nullish(),
					label_id: reference.nullish(),
					options: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
					value: scalar.nullish(),
				}),
			),
			z.looseObject({
				category: z.string().nullish(),
				created_at: z.string().nullish(),
				data_type: z.string().nullish(),
				key: z.string().nullish(),
				label: z.string().nullish(),
				label_id: reference.nullish(),
				options: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
				value: scalar.nullish(),
			}),
		])
		.nullish(),
	emails: z.json().nullish(),
	first_name: z.string().nullish(),
	id: reference.nullish(),
	last_name: z.string().nullish(),
	link: z.string().nullish(),
	mailing_address: z
		.looseObject({
			country: scalar.nullish(),
			created_at: z.string().nullish(),
			full_address: z.string().nullish(),
			id: reference.nullish(),
			line_1: z.string().nullish(),
			line_2: z.string().nullish(),
			line_3: z.string().nullish(),
			line_4: z.string().nullish(),
			locality: z.string().nullish(),
			postal_code: z.string().nullish(),
			region: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	name: z.string().nullish(),
	phone_numbers: z.json().nullish(),
	tags: z.array(z.json()).nullish(),
	updated_at: z.string().nullish(),
});
const contactsUpdateOutput = z.looseObject({
	company_name: z.string().nullish(),
	contact_type: z.string().nullish(),
	created_at: z.string().nullish(),
	custom_fields: z
		.union([
			z.array(
				z.looseObject({
					category: z.string().nullish(),
					created_at: z.string().nullish(),
					data_type: z.string().nullish(),
					key: z.string().nullish(),
					label: z.string().nullish(),
					label_id: reference.nullish(),
					options: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
					value: scalar.nullish(),
				}),
			),
			z.looseObject({
				category: z.string().nullish(),
				created_at: z.string().nullish(),
				data_type: z.string().nullish(),
				key: z.string().nullish(),
				label: z.string().nullish(),
				label_id: reference.nullish(),
				options: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
				value: scalar.nullish(),
			}),
		])
		.nullish(),
	emails: z.json().nullish(),
	first_name: z.string().nullish(),
	id: reference.nullish(),
	last_name: z.string().nullish(),
	link: z.string().nullish(),
	mailing_address: z
		.looseObject({
			country: scalar.nullish(),
			created_at: z.string().nullish(),
			full_address: z.string().nullish(),
			id: reference.nullish(),
			line_1: z.string().nullish(),
			line_2: z.string().nullish(),
			line_3: z.string().nullish(),
			line_4: z.string().nullish(),
			locality: z.string().nullish(),
			postal_code: z.string().nullish(),
			region: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	name: z.string().nullish(),
	phone_numbers: z.json().nullish(),
	tags: z.array(z.json()).nullish(),
	updated_at: z.string().nullish(),
});
const pipelinesListOutput = listOf(
	z.looseObject({
		created_at: z.string().nullish(),
		id: reference.nullish(),
		link: z.string().nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const pipelinesGetOutput = z.looseObject({
	created_at: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	name: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const pipelinesListDealsOutput = listOf(
	z.looseObject({
		assignee: outUser.nullish(),
		closed_at: z.string().nullish(),
		comments: z.string().nullish(),
		contacts: z.union([z.array(outContact), outContact]).nullish(),
		cost: scalar.nullish(),
		created_at: z.string().nullish(),
		custom_fields: z.union([z.array(outCustomField), outCustomField]).nullish(),
		first_contacted_at: z.string().nullish(),
		id: reference.nullish(),
		last_assigned_at: z.string().nullish(),
		last_called_at: z.string().nullish(),
		last_emailed_at: z.string().nullish(),
		last_inbound_touch_at: z.string().nullish(),
		link: z.string().nullish(),
		marketing_gclid: z.string().nullish(),
		marketing_utm_campaign: z.string().nullish(),
		marketing_utm_content: z.string().nullish(),
		marketing_utm_id: reference.nullish(),
		marketing_utm_medium: z.string().nullish(),
		marketing_utm_source: z.string().nullish(),
		marketing_utm_source_platform: z.string().nullish(),
		marketing_utm_term: z.string().nullish(),
		name: z.string().nullish(),
		next_task_due_at: z.string().nullish(),
		next_task_kind: scalar.nullish(),
		num_outbound_calls: scalar.nullish(),
		num_outbound_emails: scalar.nullish(),
		num_outbound_touches: scalar.nullish(),
		num_units: scalar.nullish(),
		pipeline: outPipeline.nullish(),
		pipeline_id: reference.nullish(),
		properties: z.union([z.array(outProperty), outProperty]).nullish(),
		source: outSource.nullish(),
		stage: outStage.nullish(),
		tags: z.array(z.json()).nullish(),
		time_to_close: numeric.nullish(),
		time_to_first_call: numeric.nullish(),
		time_to_first_email: numeric.nullish(),
		time_to_first_touch: numeric.nullish(),
		updated_at: z.string().nullish(),
		value: scalar.nullish(),
	}),
);
const pipelinesListStagesOutput = listOf(
	z.looseObject({
		created_at: z.string().nullish(),
		id: reference.nullish(),
		link: z.string().nullish(),
		name: z.string().nullish(),
		status: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const pipelinesGetStageOutput = z.looseObject({
	created_at: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const pipelinesListStepsOutput = listOf(
	z.looseObject({
		created_at: z.string().nullish(),
		delay_minutes: scalar.nullish(),
		description: z.string().nullish(),
		id: reference.nullish(),
		kind: scalar.nullish(),
		sort_order: scalar.nullish(),
		updated_at: z.string().nullish(),
	}),
);
const pipelinesListSourcesOutput = listOf(
	z.looseObject({
		created_at: z.string().nullish(),
		id: reference.nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const pipelinesListCustomFieldsOutput = listOf(
	z.looseObject({
		category: z.string().nullish(),
		created_at: z.string().nullish(),
		data_type: z.string().nullish(),
		key: z.string().nullish(),
		label: z.string().nullish(),
		label_id: reference.nullish(),
		options: z.array(z.json()).nullish(),
		updated_at: z.string().nullish(),
		value: scalar.nullish(),
	}),
);
const pipelinesListUsersOutput = listOf(
	z.looseObject({
		created_at: z.string().nullish(),
		email: z.string().nullish(),
		id: reference.nullish(),
		link: z.string().nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const processTypesListOutput = listOf(
	z.looseObject({
		created_at: z.string().nullish(),
		id: reference.nullish(),
		link: z.string().nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const processTypesGetOutput = z.looseObject({
	created_at: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	name: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const processTypesListProcessesOutput = listOf(
	z.looseObject({
		assignee_roles: z.json().nullish(),
		closed_at: z.string().nullish(),
		comments: z.string().nullish(),
		contact_roles: z.json().nullish(),
		created_at: z.string().nullish(),
		custom_fields: z.union([z.array(outCustomField), outCustomField]).nullish(),
		due_at: z.string().nullish(),
		id: reference.nullish(),
		link: z.string().nullish(),
		name: z.string().nullish(),
		process_type: outProcessType.nullish(),
		process_type_id: reference.nullish(),
		properties: z.union([z.array(outProperty), outProperty]).nullish(),
		stage: outStage.nullish(),
		tags: z.array(z.json()).nullish(),
		time_to_close: numeric.nullish(),
		updated_at: z.string().nullish(),
		user: outUser.nullish(),
	}),
);
const processTypesListStagesOutput = listOf(
	z.looseObject({
		created_at: z.string().nullish(),
		id: reference.nullish(),
		link: z.string().nullish(),
		name: z.string().nullish(),
		status: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const processTypesGetStageOutput = z.looseObject({
	created_at: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const processTypesListStepsOutput = listOf(
	z.looseObject({
		created_at: z.string().nullish(),
		delay_minutes: scalar.nullish(),
		description: z.string().nullish(),
		id: reference.nullish(),
		kind: scalar.nullish(),
		sort_order: scalar.nullish(),
		updated_at: z.string().nullish(),
	}),
);
const processTypesListAssigneeRolesOutput = listOf(
	z.looseObject({
		created_at: z.string().nullish(),
		id: reference.nullish(),
		key: z.string().nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
		user: outUser.nullish(),
	}),
);
const processTypesListContactRolesOutput = listOf(
	z.looseObject({
		contacts: z.union([z.array(outContact), outContact]).nullish(),
		created_at: z.string().nullish(),
		id: reference.nullish(),
		key: z.string().nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const processTypesListCustomFieldsOutput = listOf(
	z.looseObject({
		category: z.string().nullish(),
		created_at: z.string().nullish(),
		data_type: z.string().nullish(),
		key: z.string().nullish(),
		label: z.string().nullish(),
		label_id: reference.nullish(),
		options: z.array(z.json()).nullish(),
		updated_at: z.string().nullish(),
		value: scalar.nullish(),
	}),
);
const processTypesListUsersOutput = listOf(
	z.looseObject({
		created_at: z.string().nullish(),
		email: z.string().nullish(),
		id: reference.nullish(),
		link: z.string().nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const processesListOutput = listOf(
	z.looseObject({
		assignee_roles: z.json().nullish(),
		closed_at: z.string().nullish(),
		comments: z.string().nullish(),
		contact_roles: z.json().nullish(),
		created_at: z.string().nullish(),
		custom_fields: z.union([z.array(outCustomField), outCustomField]).nullish(),
		due_at: z.string().nullish(),
		id: reference.nullish(),
		link: z.string().nullish(),
		name: z.string().nullish(),
		process_type: outProcessType.nullish(),
		process_type_id: reference.nullish(),
		properties: z.union([z.array(outProperty), outProperty]).nullish(),
		stage: outStage.nullish(),
		tags: z.array(z.json()).nullish(),
		time_to_close: numeric.nullish(),
		updated_at: z.string().nullish(),
		user: outUser.nullish(),
	}),
);
const processesGetOutput = z.looseObject({
	assignee_roles: z.json().nullish(),
	closed_at: z.string().nullish(),
	comments: z.string().nullish(),
	contact_roles: z.json().nullish(),
	created_at: z.string().nullish(),
	custom_fields: z
		.union([
			z.array(
				z.looseObject({
					category: z.string().nullish(),
					created_at: z.string().nullish(),
					data_type: z.string().nullish(),
					key: z.string().nullish(),
					label: z.string().nullish(),
					label_id: reference.nullish(),
					options: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
					value: scalar.nullish(),
				}),
			),
			z.looseObject({
				category: z.string().nullish(),
				created_at: z.string().nullish(),
				data_type: z.string().nullish(),
				key: z.string().nullish(),
				label: z.string().nullish(),
				label_id: reference.nullish(),
				options: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
				value: scalar.nullish(),
			}),
		])
		.nullish(),
	due_at: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	name: z.string().nullish(),
	process_type: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	process_type_id: reference.nullish(),
	properties: z
		.union([
			z.array(
				z.looseObject({
					address: z.string().nullish(),
					city: z.string().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					full_address: z
						.looseObject({
							country: scalar.nullish(),
							created_at: z.string().nullish(),
							full_address: z.string().nullish(),
							id: reference.nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							line_3: z.string().nullish(),
							line_4: z.string().nullish(),
							locality: z.string().nullish(),
							postal_code: z.string().nullish(),
							region: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					property_groups: z
						.union([
							z.array(
								z.looseObject({
									created_at: z.string().nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							),
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						])
						.nullish(),
					property_type: z.string().nullish(),
					state: z.string().nullish(),
					tags: z.array(z.json()).nullish(),
					unit: z
						.looseObject({
							amount_receivable: scalar.nullish(),
							created_at: z.string().nullish(),
							current_lease_move_in: scalar.nullish(),
							current_lease_move_out: scalar.nullish(),
							current_rent: scalar.nullish(),
							custom_fields: z.json().nullish(),
							delinquent_rent: scalar.nullish(),
							estimated_rent: scalar.nullish(),
							future_lease_move_in: z.string().nullish(),
							future_lease_move_out: z.string().nullish(),
							id: reference.nullish(),
							lease_end_date: z.string().nullish(),
							lease_start_date: z.string().nullish(),
							market_rent: scalar.nullish(),
							num_bathrooms: scalar.nullish(),
							num_bedrooms: scalar.nullish(),
							occupancy: scalar.nullish(),
							square_feet: scalar.nullish(),
							unit_number: scalar.nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					unit_count: scalar.nullish(),
					updated_at: z.string().nullish(),
					zip_code: z.string().nullish(),
				}),
			),
			z.looseObject({
				address: z.string().nullish(),
				city: z.string().nullish(),
				created_at: z.string().nullish(),
				custom_fields: z
					.union([
						z.array(
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						),
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					])
					.nullish(),
				full_address: z
					.looseObject({
						country: scalar.nullish(),
						created_at: z.string().nullish(),
						full_address: z.string().nullish(),
						id: reference.nullish(),
						line_1: z.string().nullish(),
						line_2: z.string().nullish(),
						line_3: z.string().nullish(),
						line_4: z.string().nullish(),
						locality: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				id: reference.nullish(),
				link: z.string().nullish(),
				property_groups: z
					.union([
						z.array(
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						),
						z.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						}),
					])
					.nullish(),
				property_type: z.string().nullish(),
				state: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				unit: z
					.looseObject({
						amount_receivable: scalar.nullish(),
						created_at: z.string().nullish(),
						current_lease_move_in: scalar.nullish(),
						current_lease_move_out: scalar.nullish(),
						current_rent: scalar.nullish(),
						custom_fields: z.json().nullish(),
						delinquent_rent: scalar.nullish(),
						estimated_rent: scalar.nullish(),
						future_lease_move_in: z.string().nullish(),
						future_lease_move_out: z.string().nullish(),
						id: reference.nullish(),
						lease_end_date: z.string().nullish(),
						lease_start_date: z.string().nullish(),
						market_rent: scalar.nullish(),
						num_bathrooms: scalar.nullish(),
						num_bedrooms: scalar.nullish(),
						occupancy: scalar.nullish(),
						square_feet: scalar.nullish(),
						unit_number: scalar.nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				unit_count: scalar.nullish(),
				updated_at: z.string().nullish(),
				zip_code: z.string().nullish(),
			}),
		])
		.nullish(),
	stage: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	tags: z.array(z.json()).nullish(),
	time_to_close: numeric.nullish(),
	updated_at: z.string().nullish(),
	user: z
		.looseObject({
			created_at: z.string().nullish(),
			email: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const processesCreateOutput = z.looseObject({
	assignee_roles: z.json().nullish(),
	closed_at: z.string().nullish(),
	comments: z.string().nullish(),
	contact_roles: z.json().nullish(),
	created_at: z.string().nullish(),
	custom_fields: z
		.union([
			z.array(
				z.looseObject({
					category: z.string().nullish(),
					created_at: z.string().nullish(),
					data_type: z.string().nullish(),
					key: z.string().nullish(),
					label: z.string().nullish(),
					label_id: reference.nullish(),
					options: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
					value: scalar.nullish(),
				}),
			),
			z.looseObject({
				category: z.string().nullish(),
				created_at: z.string().nullish(),
				data_type: z.string().nullish(),
				key: z.string().nullish(),
				label: z.string().nullish(),
				label_id: reference.nullish(),
				options: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
				value: scalar.nullish(),
			}),
		])
		.nullish(),
	due_at: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	name: z.string().nullish(),
	process_type: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	process_type_id: reference.nullish(),
	properties: z
		.union([
			z.array(
				z.looseObject({
					address: z.string().nullish(),
					city: z.string().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					full_address: z
						.looseObject({
							country: scalar.nullish(),
							created_at: z.string().nullish(),
							full_address: z.string().nullish(),
							id: reference.nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							line_3: z.string().nullish(),
							line_4: z.string().nullish(),
							locality: z.string().nullish(),
							postal_code: z.string().nullish(),
							region: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					property_groups: z
						.union([
							z.array(
								z.looseObject({
									created_at: z.string().nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							),
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						])
						.nullish(),
					property_type: z.string().nullish(),
					state: z.string().nullish(),
					tags: z.array(z.json()).nullish(),
					unit: z
						.looseObject({
							amount_receivable: scalar.nullish(),
							created_at: z.string().nullish(),
							current_lease_move_in: scalar.nullish(),
							current_lease_move_out: scalar.nullish(),
							current_rent: scalar.nullish(),
							custom_fields: z.json().nullish(),
							delinquent_rent: scalar.nullish(),
							estimated_rent: scalar.nullish(),
							future_lease_move_in: z.string().nullish(),
							future_lease_move_out: z.string().nullish(),
							id: reference.nullish(),
							lease_end_date: z.string().nullish(),
							lease_start_date: z.string().nullish(),
							market_rent: scalar.nullish(),
							num_bathrooms: scalar.nullish(),
							num_bedrooms: scalar.nullish(),
							occupancy: scalar.nullish(),
							square_feet: scalar.nullish(),
							unit_number: scalar.nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					unit_count: scalar.nullish(),
					updated_at: z.string().nullish(),
					zip_code: z.string().nullish(),
				}),
			),
			z.looseObject({
				address: z.string().nullish(),
				city: z.string().nullish(),
				created_at: z.string().nullish(),
				custom_fields: z
					.union([
						z.array(
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						),
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					])
					.nullish(),
				full_address: z
					.looseObject({
						country: scalar.nullish(),
						created_at: z.string().nullish(),
						full_address: z.string().nullish(),
						id: reference.nullish(),
						line_1: z.string().nullish(),
						line_2: z.string().nullish(),
						line_3: z.string().nullish(),
						line_4: z.string().nullish(),
						locality: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				id: reference.nullish(),
				link: z.string().nullish(),
				property_groups: z
					.union([
						z.array(
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						),
						z.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						}),
					])
					.nullish(),
				property_type: z.string().nullish(),
				state: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				unit: z
					.looseObject({
						amount_receivable: scalar.nullish(),
						created_at: z.string().nullish(),
						current_lease_move_in: scalar.nullish(),
						current_lease_move_out: scalar.nullish(),
						current_rent: scalar.nullish(),
						custom_fields: z.json().nullish(),
						delinquent_rent: scalar.nullish(),
						estimated_rent: scalar.nullish(),
						future_lease_move_in: z.string().nullish(),
						future_lease_move_out: z.string().nullish(),
						id: reference.nullish(),
						lease_end_date: z.string().nullish(),
						lease_start_date: z.string().nullish(),
						market_rent: scalar.nullish(),
						num_bathrooms: scalar.nullish(),
						num_bedrooms: scalar.nullish(),
						occupancy: scalar.nullish(),
						square_feet: scalar.nullish(),
						unit_number: scalar.nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				unit_count: scalar.nullish(),
				updated_at: z.string().nullish(),
				zip_code: z.string().nullish(),
			}),
		])
		.nullish(),
	stage: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	tags: z.array(z.json()).nullish(),
	time_to_close: numeric.nullish(),
	updated_at: z.string().nullish(),
	user: z
		.looseObject({
			created_at: z.string().nullish(),
			email: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const processesUpdateOutput = z.looseObject({
	assignee_roles: z.json().nullish(),
	closed_at: z.string().nullish(),
	comments: z.string().nullish(),
	contact_roles: z.json().nullish(),
	created_at: z.string().nullish(),
	custom_fields: z
		.union([
			z.array(
				z.looseObject({
					category: z.string().nullish(),
					created_at: z.string().nullish(),
					data_type: z.string().nullish(),
					key: z.string().nullish(),
					label: z.string().nullish(),
					label_id: reference.nullish(),
					options: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
					value: scalar.nullish(),
				}),
			),
			z.looseObject({
				category: z.string().nullish(),
				created_at: z.string().nullish(),
				data_type: z.string().nullish(),
				key: z.string().nullish(),
				label: z.string().nullish(),
				label_id: reference.nullish(),
				options: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
				value: scalar.nullish(),
			}),
		])
		.nullish(),
	due_at: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	name: z.string().nullish(),
	process_type: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	process_type_id: reference.nullish(),
	properties: z
		.union([
			z.array(
				z.looseObject({
					address: z.string().nullish(),
					city: z.string().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					full_address: z
						.looseObject({
							country: scalar.nullish(),
							created_at: z.string().nullish(),
							full_address: z.string().nullish(),
							id: reference.nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							line_3: z.string().nullish(),
							line_4: z.string().nullish(),
							locality: z.string().nullish(),
							postal_code: z.string().nullish(),
							region: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					property_groups: z
						.union([
							z.array(
								z.looseObject({
									created_at: z.string().nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							),
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						])
						.nullish(),
					property_type: z.string().nullish(),
					state: z.string().nullish(),
					tags: z.array(z.json()).nullish(),
					unit: z
						.looseObject({
							amount_receivable: scalar.nullish(),
							created_at: z.string().nullish(),
							current_lease_move_in: scalar.nullish(),
							current_lease_move_out: scalar.nullish(),
							current_rent: scalar.nullish(),
							custom_fields: z.json().nullish(),
							delinquent_rent: scalar.nullish(),
							estimated_rent: scalar.nullish(),
							future_lease_move_in: z.string().nullish(),
							future_lease_move_out: z.string().nullish(),
							id: reference.nullish(),
							lease_end_date: z.string().nullish(),
							lease_start_date: z.string().nullish(),
							market_rent: scalar.nullish(),
							num_bathrooms: scalar.nullish(),
							num_bedrooms: scalar.nullish(),
							occupancy: scalar.nullish(),
							square_feet: scalar.nullish(),
							unit_number: scalar.nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					unit_count: scalar.nullish(),
					updated_at: z.string().nullish(),
					zip_code: z.string().nullish(),
				}),
			),
			z.looseObject({
				address: z.string().nullish(),
				city: z.string().nullish(),
				created_at: z.string().nullish(),
				custom_fields: z
					.union([
						z.array(
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						),
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					])
					.nullish(),
				full_address: z
					.looseObject({
						country: scalar.nullish(),
						created_at: z.string().nullish(),
						full_address: z.string().nullish(),
						id: reference.nullish(),
						line_1: z.string().nullish(),
						line_2: z.string().nullish(),
						line_3: z.string().nullish(),
						line_4: z.string().nullish(),
						locality: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				id: reference.nullish(),
				link: z.string().nullish(),
				property_groups: z
					.union([
						z.array(
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						),
						z.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						}),
					])
					.nullish(),
				property_type: z.string().nullish(),
				state: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				unit: z
					.looseObject({
						amount_receivable: scalar.nullish(),
						created_at: z.string().nullish(),
						current_lease_move_in: scalar.nullish(),
						current_lease_move_out: scalar.nullish(),
						current_rent: scalar.nullish(),
						custom_fields: z.json().nullish(),
						delinquent_rent: scalar.nullish(),
						estimated_rent: scalar.nullish(),
						future_lease_move_in: z.string().nullish(),
						future_lease_move_out: z.string().nullish(),
						id: reference.nullish(),
						lease_end_date: z.string().nullish(),
						lease_start_date: z.string().nullish(),
						market_rent: scalar.nullish(),
						num_bathrooms: scalar.nullish(),
						num_bedrooms: scalar.nullish(),
						occupancy: scalar.nullish(),
						square_feet: scalar.nullish(),
						unit_number: scalar.nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				unit_count: scalar.nullish(),
				updated_at: z.string().nullish(),
				zip_code: z.string().nullish(),
			}),
		])
		.nullish(),
	stage: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	tags: z.array(z.json()).nullish(),
	time_to_close: numeric.nullish(),
	updated_at: z.string().nullish(),
	user: z
		.looseObject({
			created_at: z.string().nullish(),
			email: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const processesMoveOutput = z.looseObject({
	assignee_roles: z.json().nullish(),
	closed_at: z.string().nullish(),
	comments: z.string().nullish(),
	contact_roles: z.json().nullish(),
	created_at: z.string().nullish(),
	custom_fields: z
		.union([
			z.array(
				z.looseObject({
					category: z.string().nullish(),
					created_at: z.string().nullish(),
					data_type: z.string().nullish(),
					key: z.string().nullish(),
					label: z.string().nullish(),
					label_id: reference.nullish(),
					options: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
					value: scalar.nullish(),
				}),
			),
			z.looseObject({
				category: z.string().nullish(),
				created_at: z.string().nullish(),
				data_type: z.string().nullish(),
				key: z.string().nullish(),
				label: z.string().nullish(),
				label_id: reference.nullish(),
				options: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
				value: scalar.nullish(),
			}),
		])
		.nullish(),
	due_at: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	name: z.string().nullish(),
	process_type: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	process_type_id: reference.nullish(),
	properties: z
		.union([
			z.array(
				z.looseObject({
					address: z.string().nullish(),
					city: z.string().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					full_address: z
						.looseObject({
							country: scalar.nullish(),
							created_at: z.string().nullish(),
							full_address: z.string().nullish(),
							id: reference.nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							line_3: z.string().nullish(),
							line_4: z.string().nullish(),
							locality: z.string().nullish(),
							postal_code: z.string().nullish(),
							region: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					property_groups: z
						.union([
							z.array(
								z.looseObject({
									created_at: z.string().nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							),
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						])
						.nullish(),
					property_type: z.string().nullish(),
					state: z.string().nullish(),
					tags: z.array(z.json()).nullish(),
					unit: z
						.looseObject({
							amount_receivable: scalar.nullish(),
							created_at: z.string().nullish(),
							current_lease_move_in: scalar.nullish(),
							current_lease_move_out: scalar.nullish(),
							current_rent: scalar.nullish(),
							custom_fields: z.json().nullish(),
							delinquent_rent: scalar.nullish(),
							estimated_rent: scalar.nullish(),
							future_lease_move_in: z.string().nullish(),
							future_lease_move_out: z.string().nullish(),
							id: reference.nullish(),
							lease_end_date: z.string().nullish(),
							lease_start_date: z.string().nullish(),
							market_rent: scalar.nullish(),
							num_bathrooms: scalar.nullish(),
							num_bedrooms: scalar.nullish(),
							occupancy: scalar.nullish(),
							square_feet: scalar.nullish(),
							unit_number: scalar.nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					unit_count: scalar.nullish(),
					updated_at: z.string().nullish(),
					zip_code: z.string().nullish(),
				}),
			),
			z.looseObject({
				address: z.string().nullish(),
				city: z.string().nullish(),
				created_at: z.string().nullish(),
				custom_fields: z
					.union([
						z.array(
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						),
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					])
					.nullish(),
				full_address: z
					.looseObject({
						country: scalar.nullish(),
						created_at: z.string().nullish(),
						full_address: z.string().nullish(),
						id: reference.nullish(),
						line_1: z.string().nullish(),
						line_2: z.string().nullish(),
						line_3: z.string().nullish(),
						line_4: z.string().nullish(),
						locality: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				id: reference.nullish(),
				link: z.string().nullish(),
				property_groups: z
					.union([
						z.array(
							z.looseObject({
								created_at: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								updated_at: z.string().nullish(),
							}),
						),
						z.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						}),
					])
					.nullish(),
				property_type: z.string().nullish(),
				state: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				unit: z
					.looseObject({
						amount_receivable: scalar.nullish(),
						created_at: z.string().nullish(),
						current_lease_move_in: scalar.nullish(),
						current_lease_move_out: scalar.nullish(),
						current_rent: scalar.nullish(),
						custom_fields: z.json().nullish(),
						delinquent_rent: scalar.nullish(),
						estimated_rent: scalar.nullish(),
						future_lease_move_in: z.string().nullish(),
						future_lease_move_out: z.string().nullish(),
						id: reference.nullish(),
						lease_end_date: z.string().nullish(),
						lease_start_date: z.string().nullish(),
						market_rent: scalar.nullish(),
						num_bathrooms: scalar.nullish(),
						num_bedrooms: scalar.nullish(),
						occupancy: scalar.nullish(),
						square_feet: scalar.nullish(),
						unit_number: scalar.nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				unit_count: scalar.nullish(),
				updated_at: z.string().nullish(),
				zip_code: z.string().nullish(),
			}),
		])
		.nullish(),
	stage: z
		.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	tags: z.array(z.json()).nullish(),
	time_to_close: numeric.nullish(),
	updated_at: z.string().nullish(),
	user: z
		.looseObject({
			created_at: z.string().nullish(),
			email: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const propertiesListOutput = listOf(
	z.looseObject({
		address: z.string().nullish(),
		city: z.string().nullish(),
		created_at: z.string().nullish(),
		custom_fields: z.union([z.array(outCustomField), outCustomField]).nullish(),
		full_address: outAddress.nullish(),
		id: reference.nullish(),
		link: z.string().nullish(),
		property_groups: z
			.union([z.array(outPropertyGroup), outPropertyGroup])
			.nullish(),
		property_type: z.string().nullish(),
		state: z.string().nullish(),
		tags: z.array(z.json()).nullish(),
		unit: z
			.looseObject({
				amount_receivable: scalar.nullish(),
				created_at: z.string().nullish(),
				current_lease_move_in: scalar.nullish(),
				current_lease_move_out: scalar.nullish(),
				current_rent: scalar.nullish(),
				custom_fields: z.json().nullish(),
				delinquent_rent: scalar.nullish(),
				estimated_rent: scalar.nullish(),
				future_lease_move_in: z.string().nullish(),
				future_lease_move_out: z.string().nullish(),
				id: reference.nullish(),
				lease_end_date: z.string().nullish(),
				lease_start_date: z.string().nullish(),
				market_rent: scalar.nullish(),
				num_bathrooms: scalar.nullish(),
				num_bedrooms: scalar.nullish(),
				occupancy: scalar.nullish(),
				square_feet: scalar.nullish(),
				unit_number: scalar.nullish(),
				updated_at: z.string().nullish(),
			})
			.nullish(),
		unit_count: scalar.nullish(),
		updated_at: z.string().nullish(),
		zip_code: z.string().nullish(),
	}),
);
const propertiesGetOutput = z.looseObject({
	address: z.string().nullish(),
	city: z.string().nullish(),
	created_at: z.string().nullish(),
	custom_fields: z
		.union([
			z.array(
				z.looseObject({
					category: z.string().nullish(),
					created_at: z.string().nullish(),
					data_type: z.string().nullish(),
					key: z.string().nullish(),
					label: z.string().nullish(),
					label_id: reference.nullish(),
					options: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
					value: scalar.nullish(),
				}),
			),
			z.looseObject({
				category: z.string().nullish(),
				created_at: z.string().nullish(),
				data_type: z.string().nullish(),
				key: z.string().nullish(),
				label: z.string().nullish(),
				label_id: reference.nullish(),
				options: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
				value: scalar.nullish(),
			}),
		])
		.nullish(),
	full_address: z
		.looseObject({
			country: scalar.nullish(),
			created_at: z.string().nullish(),
			full_address: z.string().nullish(),
			id: reference.nullish(),
			line_1: z.string().nullish(),
			line_2: z.string().nullish(),
			line_3: z.string().nullish(),
			line_4: z.string().nullish(),
			locality: z.string().nullish(),
			postal_code: z.string().nullish(),
			region: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	property_groups: z
		.union([
			z.array(
				z.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			z.looseObject({
				created_at: z.string().nullish(),
				id: reference.nullish(),
				name: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		])
		.nullish(),
	property_type: z.string().nullish(),
	state: z.string().nullish(),
	tags: z.array(z.json()).nullish(),
	unit: z
		.looseObject({
			amount_receivable: scalar.nullish(),
			created_at: z.string().nullish(),
			current_lease_move_in: scalar.nullish(),
			current_lease_move_out: scalar.nullish(),
			current_rent: scalar.nullish(),
			custom_fields: z.json().nullish(),
			delinquent_rent: scalar.nullish(),
			estimated_rent: scalar.nullish(),
			future_lease_move_in: z.string().nullish(),
			future_lease_move_out: z.string().nullish(),
			id: reference.nullish(),
			lease_end_date: z.string().nullish(),
			lease_start_date: z.string().nullish(),
			market_rent: scalar.nullish(),
			num_bathrooms: scalar.nullish(),
			num_bedrooms: scalar.nullish(),
			occupancy: scalar.nullish(),
			square_feet: scalar.nullish(),
			unit_number: scalar.nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	unit_count: scalar.nullish(),
	updated_at: z.string().nullish(),
	zip_code: z.string().nullish(),
});
const propertiesUpdateOutput = z.looseObject({
	address: z.string().nullish(),
	city: z.string().nullish(),
	created_at: z.string().nullish(),
	custom_fields: z
		.union([
			z.array(
				z.looseObject({
					category: z.string().nullish(),
					created_at: z.string().nullish(),
					data_type: z.string().nullish(),
					key: z.string().nullish(),
					label: z.string().nullish(),
					label_id: reference.nullish(),
					options: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
					value: scalar.nullish(),
				}),
			),
			z.looseObject({
				category: z.string().nullish(),
				created_at: z.string().nullish(),
				data_type: z.string().nullish(),
				key: z.string().nullish(),
				label: z.string().nullish(),
				label_id: reference.nullish(),
				options: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
				value: scalar.nullish(),
			}),
		])
		.nullish(),
	full_address: z
		.looseObject({
			country: scalar.nullish(),
			created_at: z.string().nullish(),
			full_address: z.string().nullish(),
			id: reference.nullish(),
			line_1: z.string().nullish(),
			line_2: z.string().nullish(),
			line_3: z.string().nullish(),
			line_4: z.string().nullish(),
			locality: z.string().nullish(),
			postal_code: z.string().nullish(),
			region: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	property_groups: z
		.union([
			z.array(
				z.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			z.looseObject({
				created_at: z.string().nullish(),
				id: reference.nullish(),
				name: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		])
		.nullish(),
	property_type: z.string().nullish(),
	state: z.string().nullish(),
	tags: z.array(z.json()).nullish(),
	unit: z
		.looseObject({
			amount_receivable: scalar.nullish(),
			created_at: z.string().nullish(),
			current_lease_move_in: scalar.nullish(),
			current_lease_move_out: scalar.nullish(),
			current_rent: scalar.nullish(),
			custom_fields: z.json().nullish(),
			delinquent_rent: scalar.nullish(),
			estimated_rent: scalar.nullish(),
			future_lease_move_in: z.string().nullish(),
			future_lease_move_out: z.string().nullish(),
			id: reference.nullish(),
			lease_end_date: z.string().nullish(),
			lease_start_date: z.string().nullish(),
			market_rent: scalar.nullish(),
			num_bathrooms: scalar.nullish(),
			num_bedrooms: scalar.nullish(),
			occupancy: scalar.nullish(),
			square_feet: scalar.nullish(),
			unit_number: scalar.nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	unit_count: scalar.nullish(),
	updated_at: z.string().nullish(),
	zip_code: z.string().nullish(),
});
const propertiesListUnitsOutput = listOf(
	z.looseObject({
		address: outAddress.nullish(),
		amount_receivable: scalar.nullish(),
		created_at: z.string().nullish(),
		current_lease_move_in: scalar.nullish(),
		current_lease_move_out: scalar.nullish(),
		current_rent: scalar.nullish(),
		custom_fields: z.union([z.array(outCustomField), outCustomField]).nullish(),
		delinquent_rent: scalar.nullish(),
		estimated_rent: scalar.nullish(),
		future_lease_move_in: z.string().nullish(),
		future_lease_move_out: z.string().nullish(),
		id: reference.nullish(),
		lease_end_date: z.string().nullish(),
		lease_start_date: z.string().nullish(),
		link: z.string().nullish(),
		market_rent: scalar.nullish(),
		num_bathrooms: scalar.nullish(),
		num_bedrooms: scalar.nullish(),
		occupancy: scalar.nullish(),
		square_feet: scalar.nullish(),
		unit_number: scalar.nullish(),
		updated_at: z.string().nullish(),
	}),
);
const propertiesUpdateUnitOutput = z.looseObject({
	address: z
		.looseObject({
			country: scalar.nullish(),
			created_at: z.string().nullish(),
			full_address: z.string().nullish(),
			id: reference.nullish(),
			line_1: z.string().nullish(),
			line_2: z.string().nullish(),
			line_3: z.string().nullish(),
			line_4: z.string().nullish(),
			locality: z.string().nullish(),
			postal_code: z.string().nullish(),
			region: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	amount_receivable: scalar.nullish(),
	created_at: z.string().nullish(),
	current_lease_move_in: scalar.nullish(),
	current_lease_move_out: scalar.nullish(),
	current_rent: scalar.nullish(),
	custom_fields: z
		.union([
			z.array(
				z.looseObject({
					category: z.string().nullish(),
					created_at: z.string().nullish(),
					data_type: z.string().nullish(),
					key: z.string().nullish(),
					label: z.string().nullish(),
					label_id: reference.nullish(),
					options: z.array(z.json()).nullish(),
					updated_at: z.string().nullish(),
					value: scalar.nullish(),
				}),
			),
			z.looseObject({
				category: z.string().nullish(),
				created_at: z.string().nullish(),
				data_type: z.string().nullish(),
				key: z.string().nullish(),
				label: z.string().nullish(),
				label_id: reference.nullish(),
				options: z.array(z.json()).nullish(),
				updated_at: z.string().nullish(),
				value: scalar.nullish(),
			}),
		])
		.nullish(),
	delinquent_rent: scalar.nullish(),
	estimated_rent: scalar.nullish(),
	future_lease_move_in: z.string().nullish(),
	future_lease_move_out: z.string().nullish(),
	id: reference.nullish(),
	lease_end_date: z.string().nullish(),
	lease_start_date: z.string().nullish(),
	link: z.string().nullish(),
	market_rent: scalar.nullish(),
	num_bathrooms: scalar.nullish(),
	num_bedrooms: scalar.nullish(),
	occupancy: scalar.nullish(),
	square_feet: scalar.nullish(),
	unit_number: scalar.nullish(),
	updated_at: z.string().nullish(),
});
const propertyGroupsListOutput = listOf(
	z.looseObject({
		created_at: z.string().nullish(),
		id: reference.nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const conversationsListOutput = listOf(outConversation);
const conversationsListTagsOutput = listOf(
	z.looseObject({
		created_at: z.string().nullish(),
		id: reference.nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const conversationsUpdateOutput = z.looseObject({
	assigned: z.boolean().nullish(),
	created_at: z.string().nullish(),
	first_call: z
		.looseObject({
			created_at: z.string().nullish(),
			deal: z
				.looseObject({
					assignee: z
						.looseObject({
							created_at: z.string().nullish(),
							email: z.string().nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					closed_at: z.string().nullish(),
					comments: z.string().nullish(),
					contacts: z
						.union([
							z.array(
								z.looseObject({
									company_name: z.string().nullish(),
									contact_type: z.string().nullish(),
									created_at: z.string().nullish(),
									custom_fields: z
										.union([
											z.array(
												z.looseObject({
													category: z.string().nullish(),
													created_at: z.string().nullish(),
													data_type: z.string().nullish(),
													key: z.string().nullish(),
													label: z.string().nullish(),
													label_id: reference.nullish(),
													options: z.array(z.json()).nullish(),
													updated_at: z.string().nullish(),
													value: scalar.nullish(),
												}),
											),
											z.looseObject({
												category: z.string().nullish(),
												created_at: z.string().nullish(),
												data_type: z.string().nullish(),
												key: z.string().nullish(),
												label: z.string().nullish(),
												label_id: reference.nullish(),
												options: z.array(z.json()).nullish(),
												updated_at: z.string().nullish(),
												value: scalar.nullish(),
											}),
										])
										.nullish(),
									emails: z.json().nullish(),
									first_name: z.string().nullish(),
									id: reference.nullish(),
									last_name: z.string().nullish(),
									link: z.string().nullish(),
									mailing_address: z
										.looseObject({
											country: scalar.nullish(),
											created_at: z.string().nullish(),
											full_address: z.string().nullish(),
											id: reference.nullish(),
											line_1: z.string().nullish(),
											line_2: z.string().nullish(),
											line_3: z.string().nullish(),
											line_4: z.string().nullish(),
											locality: z.string().nullish(),
											postal_code: z.string().nullish(),
											region: z.string().nullish(),
											updated_at: z.string().nullish(),
										})
										.nullish(),
									name: z.string().nullish(),
									phone_numbers: z.json().nullish(),
									tags: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
								}),
							),
							z.looseObject({
								company_name: z.string().nullish(),
								contact_type: z.string().nullish(),
								created_at: z.string().nullish(),
								custom_fields: z
									.union([
										z.array(
											z.looseObject({
												category: z.string().nullish(),
												created_at: z.string().nullish(),
												data_type: z.string().nullish(),
												key: z.string().nullish(),
												label: z.string().nullish(),
												label_id: reference.nullish(),
												options: z.array(z.json()).nullish(),
												updated_at: z.string().nullish(),
												value: scalar.nullish(),
											}),
										),
										z.looseObject({
											category: z.string().nullish(),
											created_at: z.string().nullish(),
											data_type: z.string().nullish(),
											key: z.string().nullish(),
											label: z.string().nullish(),
											label_id: reference.nullish(),
											options: z.array(z.json()).nullish(),
											updated_at: z.string().nullish(),
											value: scalar.nullish(),
										}),
									])
									.nullish(),
								emails: z.json().nullish(),
								first_name: z.string().nullish(),
								id: reference.nullish(),
								last_name: z.string().nullish(),
								link: z.string().nullish(),
								mailing_address: z
									.looseObject({
										country: scalar.nullish(),
										created_at: z.string().nullish(),
										full_address: z.string().nullish(),
										id: reference.nullish(),
										line_1: z.string().nullish(),
										line_2: z.string().nullish(),
										line_3: z.string().nullish(),
										line_4: z.string().nullish(),
										locality: z.string().nullish(),
										postal_code: z.string().nullish(),
										region: z.string().nullish(),
										updated_at: z.string().nullish(),
									})
									.nullish(),
								name: z.string().nullish(),
								phone_numbers: z.json().nullish(),
								tags: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
							}),
						])
						.nullish(),
					cost: scalar.nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					first_contacted_at: z.string().nullish(),
					id: reference.nullish(),
					last_assigned_at: z.string().nullish(),
					last_called_at: z.string().nullish(),
					last_emailed_at: z.string().nullish(),
					last_inbound_touch_at: z.string().nullish(),
					link: z.string().nullish(),
					marketing_gclid: z.string().nullish(),
					marketing_utm_campaign: z.string().nullish(),
					marketing_utm_content: z.string().nullish(),
					marketing_utm_id: reference.nullish(),
					marketing_utm_medium: z.string().nullish(),
					marketing_utm_source: z.string().nullish(),
					marketing_utm_source_platform: z.string().nullish(),
					marketing_utm_term: z.string().nullish(),
					name: z.string().nullish(),
					next_task_due_at: z.string().nullish(),
					next_task_kind: scalar.nullish(),
					num_outbound_calls: scalar.nullish(),
					num_outbound_emails: scalar.nullish(),
					num_outbound_touches: scalar.nullish(),
					num_units: scalar.nullish(),
					pipeline: z
						.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					pipeline_id: reference.nullish(),
					properties: z
						.union([
							z.array(
								z.looseObject({
									address: z.string().nullish(),
									city: z.string().nullish(),
									created_at: z.string().nullish(),
									custom_fields: z
										.union([
											z.array(
												z.looseObject({
													category: z.string().nullish(),
													created_at: z.string().nullish(),
													data_type: z.string().nullish(),
													key: z.string().nullish(),
													label: z.string().nullish(),
													label_id: reference.nullish(),
													options: z.array(z.json()).nullish(),
													updated_at: z.string().nullish(),
													value: scalar.nullish(),
												}),
											),
											z.looseObject({
												category: z.string().nullish(),
												created_at: z.string().nullish(),
												data_type: z.string().nullish(),
												key: z.string().nullish(),
												label: z.string().nullish(),
												label_id: reference.nullish(),
												options: z.array(z.json()).nullish(),
												updated_at: z.string().nullish(),
												value: scalar.nullish(),
											}),
										])
										.nullish(),
									full_address: z
										.looseObject({
											country: scalar.nullish(),
											created_at: z.string().nullish(),
											full_address: z.string().nullish(),
											id: reference.nullish(),
											line_1: z.string().nullish(),
											line_2: z.string().nullish(),
											line_3: z.string().nullish(),
											line_4: z.string().nullish(),
											locality: z.string().nullish(),
											postal_code: z.string().nullish(),
											region: z.string().nullish(),
											updated_at: z.string().nullish(),
										})
										.nullish(),
									id: reference.nullish(),
									link: z.string().nullish(),
									property_groups: z
										.union([
											z.array(
												z.looseObject({
													created_at: z.string().nullish(),
													id: reference.nullish(),
													name: z.string().nullish(),
													updated_at: z.string().nullish(),
												}),
											),
											z.looseObject({
												created_at: z.string().nullish(),
												id: reference.nullish(),
												name: z.string().nullish(),
												updated_at: z.string().nullish(),
											}),
										])
										.nullish(),
									property_type: z.string().nullish(),
									state: z.string().nullish(),
									tags: z.array(z.json()).nullish(),
									unit: z
										.looseObject({
											amount_receivable: scalar.nullish(),
											created_at: z.string().nullish(),
											current_lease_move_in: scalar.nullish(),
											current_lease_move_out: scalar.nullish(),
											current_rent: scalar.nullish(),
											custom_fields: z.json().nullish(),
											delinquent_rent: scalar.nullish(),
											estimated_rent: scalar.nullish(),
											future_lease_move_in: z.string().nullish(),
											future_lease_move_out: z.string().nullish(),
											id: reference.nullish(),
											lease_end_date: z.string().nullish(),
											lease_start_date: z.string().nullish(),
											market_rent: scalar.nullish(),
											num_bathrooms: scalar.nullish(),
											num_bedrooms: scalar.nullish(),
											occupancy: scalar.nullish(),
											square_feet: scalar.nullish(),
											unit_number: scalar.nullish(),
											updated_at: z.string().nullish(),
										})
										.nullish(),
									unit_count: scalar.nullish(),
									updated_at: z.string().nullish(),
									zip_code: z.string().nullish(),
								}),
							),
							z.looseObject({
								address: z.string().nullish(),
								city: z.string().nullish(),
								created_at: z.string().nullish(),
								custom_fields: z
									.union([
										z.array(
											z.looseObject({
												category: z.string().nullish(),
												created_at: z.string().nullish(),
												data_type: z.string().nullish(),
												key: z.string().nullish(),
												label: z.string().nullish(),
												label_id: reference.nullish(),
												options: z.array(z.json()).nullish(),
												updated_at: z.string().nullish(),
												value: scalar.nullish(),
											}),
										),
										z.looseObject({
											category: z.string().nullish(),
											created_at: z.string().nullish(),
											data_type: z.string().nullish(),
											key: z.string().nullish(),
											label: z.string().nullish(),
											label_id: reference.nullish(),
											options: z.array(z.json()).nullish(),
											updated_at: z.string().nullish(),
											value: scalar.nullish(),
										}),
									])
									.nullish(),
								full_address: z
									.looseObject({
										country: scalar.nullish(),
										created_at: z.string().nullish(),
										full_address: z.string().nullish(),
										id: reference.nullish(),
										line_1: z.string().nullish(),
										line_2: z.string().nullish(),
										line_3: z.string().nullish(),
										line_4: z.string().nullish(),
										locality: z.string().nullish(),
										postal_code: z.string().nullish(),
										region: z.string().nullish(),
										updated_at: z.string().nullish(),
									})
									.nullish(),
								id: reference.nullish(),
								link: z.string().nullish(),
								property_groups: z
									.union([
										z.array(
											z.looseObject({
												created_at: z.string().nullish(),
												id: reference.nullish(),
												name: z.string().nullish(),
												updated_at: z.string().nullish(),
											}),
										),
										z.looseObject({
											created_at: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
											updated_at: z.string().nullish(),
										}),
									])
									.nullish(),
								property_type: z.string().nullish(),
								state: z.string().nullish(),
								tags: z.array(z.json()).nullish(),
								unit: z
									.looseObject({
										amount_receivable: scalar.nullish(),
										created_at: z.string().nullish(),
										current_lease_move_in: scalar.nullish(),
										current_lease_move_out: scalar.nullish(),
										current_rent: scalar.nullish(),
										custom_fields: z.json().nullish(),
										delinquent_rent: scalar.nullish(),
										estimated_rent: scalar.nullish(),
										future_lease_move_in: z.string().nullish(),
										future_lease_move_out: z.string().nullish(),
										id: reference.nullish(),
										lease_end_date: z.string().nullish(),
										lease_start_date: z.string().nullish(),
										market_rent: scalar.nullish(),
										num_bathrooms: scalar.nullish(),
										num_bedrooms: scalar.nullish(),
										occupancy: scalar.nullish(),
										square_feet: scalar.nullish(),
										unit_number: scalar.nullish(),
										updated_at: z.string().nullish(),
									})
									.nullish(),
								unit_count: scalar.nullish(),
								updated_at: z.string().nullish(),
								zip_code: z.string().nullish(),
							}),
						])
						.nullish(),
					source: z
						.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					stage: z
						.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					tags: z.array(z.json()).nullish(),
					time_to_close: numeric.nullish(),
					time_to_first_call: numeric.nullish(),
					time_to_first_email: numeric.nullish(),
					time_to_first_touch: numeric.nullish(),
					updated_at: z.string().nullish(),
					value: scalar.nullish(),
				})
				.nullish(),
			description: z.string().nullish(),
			direction: z.string().nullish(),
			duration: numeric.nullish(),
			from: z.string().nullish(),
			id: reference.nullish(),
			manually_added: z.boolean().nullish(),
			originally_dialed_number: z.string().nullish(),
			outcome: z.string().nullish(),
			process: z
				.looseObject({
					assignee_roles: z.json().nullish(),
					closed_at: z.string().nullish(),
					comments: z.string().nullish(),
					contact_roles: z.json().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					due_at: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					process_type: z
						.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					process_type_id: reference.nullish(),
					properties: z
						.union([
							z.array(
								z.looseObject({
									address: z.string().nullish(),
									city: z.string().nullish(),
									created_at: z.string().nullish(),
									custom_fields: z
										.union([
											z.array(
												z.looseObject({
													category: z.string().nullish(),
													created_at: z.string().nullish(),
													data_type: z.string().nullish(),
													key: z.string().nullish(),
													label: z.string().nullish(),
													label_id: reference.nullish(),
													options: z.array(z.json()).nullish(),
													updated_at: z.string().nullish(),
													value: scalar.nullish(),
												}),
											),
											z.looseObject({
												category: z.string().nullish(),
												created_at: z.string().nullish(),
												data_type: z.string().nullish(),
												key: z.string().nullish(),
												label: z.string().nullish(),
												label_id: reference.nullish(),
												options: z.array(z.json()).nullish(),
												updated_at: z.string().nullish(),
												value: scalar.nullish(),
											}),
										])
										.nullish(),
									full_address: z
										.looseObject({
											country: scalar.nullish(),
											created_at: z.string().nullish(),
											full_address: z.string().nullish(),
											id: reference.nullish(),
											line_1: z.string().nullish(),
											line_2: z.string().nullish(),
											line_3: z.string().nullish(),
											line_4: z.string().nullish(),
											locality: z.string().nullish(),
											postal_code: z.string().nullish(),
											region: z.string().nullish(),
											updated_at: z.string().nullish(),
										})
										.nullish(),
									id: reference.nullish(),
									link: z.string().nullish(),
									property_groups: z
										.union([
											z.array(
												z.looseObject({
													created_at: z.string().nullish(),
													id: reference.nullish(),
													name: z.string().nullish(),
													updated_at: z.string().nullish(),
												}),
											),
											z.looseObject({
												created_at: z.string().nullish(),
												id: reference.nullish(),
												name: z.string().nullish(),
												updated_at: z.string().nullish(),
											}),
										])
										.nullish(),
									property_type: z.string().nullish(),
									state: z.string().nullish(),
									tags: z.array(z.json()).nullish(),
									unit: z
										.looseObject({
											amount_receivable: scalar.nullish(),
											created_at: z.string().nullish(),
											current_lease_move_in: scalar.nullish(),
											current_lease_move_out: scalar.nullish(),
											current_rent: scalar.nullish(),
											custom_fields: z.json().nullish(),
											delinquent_rent: scalar.nullish(),
											estimated_rent: scalar.nullish(),
											future_lease_move_in: z.string().nullish(),
											future_lease_move_out: z.string().nullish(),
											id: reference.nullish(),
											lease_end_date: z.string().nullish(),
											lease_start_date: z.string().nullish(),
											market_rent: scalar.nullish(),
											num_bathrooms: scalar.nullish(),
											num_bedrooms: scalar.nullish(),
											occupancy: scalar.nullish(),
											square_feet: scalar.nullish(),
											unit_number: scalar.nullish(),
											updated_at: z.string().nullish(),
										})
										.nullish(),
									unit_count: scalar.nullish(),
									updated_at: z.string().nullish(),
									zip_code: z.string().nullish(),
								}),
							),
							z.looseObject({
								address: z.string().nullish(),
								city: z.string().nullish(),
								created_at: z.string().nullish(),
								custom_fields: z
									.union([
										z.array(
											z.looseObject({
												category: z.string().nullish(),
												created_at: z.string().nullish(),
												data_type: z.string().nullish(),
												key: z.string().nullish(),
												label: z.string().nullish(),
												label_id: reference.nullish(),
												options: z.array(z.json()).nullish(),
												updated_at: z.string().nullish(),
												value: scalar.nullish(),
											}),
										),
										z.looseObject({
											category: z.string().nullish(),
											created_at: z.string().nullish(),
											data_type: z.string().nullish(),
											key: z.string().nullish(),
											label: z.string().nullish(),
											label_id: reference.nullish(),
											options: z.array(z.json()).nullish(),
											updated_at: z.string().nullish(),
											value: scalar.nullish(),
										}),
									])
									.nullish(),
								full_address: z
									.looseObject({
										country: scalar.nullish(),
										created_at: z.string().nullish(),
										full_address: z.string().nullish(),
										id: reference.nullish(),
										line_1: z.string().nullish(),
										line_2: z.string().nullish(),
										line_3: z.string().nullish(),
										line_4: z.string().nullish(),
										locality: z.string().nullish(),
										postal_code: z.string().nullish(),
										region: z.string().nullish(),
										updated_at: z.string().nullish(),
									})
									.nullish(),
								id: reference.nullish(),
								link: z.string().nullish(),
								property_groups: z
									.union([
										z.array(
											z.looseObject({
												created_at: z.string().nullish(),
												id: reference.nullish(),
												name: z.string().nullish(),
												updated_at: z.string().nullish(),
											}),
										),
										z.looseObject({
											created_at: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
											updated_at: z.string().nullish(),
										}),
									])
									.nullish(),
								property_type: z.string().nullish(),
								state: z.string().nullish(),
								tags: z.array(z.json()).nullish(),
								unit: z
									.looseObject({
										amount_receivable: scalar.nullish(),
										created_at: z.string().nullish(),
										current_lease_move_in: scalar.nullish(),
										current_lease_move_out: scalar.nullish(),
										current_rent: scalar.nullish(),
										custom_fields: z.json().nullish(),
										delinquent_rent: scalar.nullish(),
										estimated_rent: scalar.nullish(),
										future_lease_move_in: z.string().nullish(),
										future_lease_move_out: z.string().nullish(),
										id: reference.nullish(),
										lease_end_date: z.string().nullish(),
										lease_start_date: z.string().nullish(),
										market_rent: scalar.nullish(),
										num_bathrooms: scalar.nullish(),
										num_bedrooms: scalar.nullish(),
										occupancy: scalar.nullish(),
										square_feet: scalar.nullish(),
										unit_number: scalar.nullish(),
										updated_at: z.string().nullish(),
									})
									.nullish(),
								unit_count: scalar.nullish(),
								updated_at: z.string().nullish(),
								zip_code: z.string().nullish(),
							}),
						])
						.nullish(),
					stage: z
						.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					tags: z.array(z.json()).nullish(),
					time_to_close: numeric.nullish(),
					updated_at: z.string().nullish(),
					user: z
						.looseObject({
							created_at: z.string().nullish(),
							email: z.string().nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			recording_url: z.string().nullish(),
			to: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	first_email: z
		.looseObject({
			body: z.string().nullish(),
			cc: z.array(z.json()).nullish(),
			created_at: z.string().nullish(),
			from: z.string().nullish(),
			id: reference.nullish(),
			subject: z.string().nullish(),
			to: z.array(z.json()).nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	first_text_message: z
		.looseObject({
			body: z.string().nullish(),
			created_at: z.string().nullish(),
			description: z.string().nullish(),
			direction: z.string().nullish(),
			from: z.string().nullish(),
			id: reference.nullish(),
			manually_added: z.boolean().nullish(),
			to: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	id: reference.nullish(),
	inbox: z.string().nullish(),
	kind: scalar.nullish(),
	last_activity_at: z.string().nullish(),
	link: z.string().nullish(),
	snippet: z.string().nullish(),
	status: z.string().nullish(),
	subject: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const conversationsTagOutput = z.looseObject({
	assigned: z.boolean().nullish(),
	created_at: z.string().nullish(),
	first_call: z
		.looseObject({
			created_at: z.string().nullish(),
			deal: z
				.looseObject({
					assignee: z
						.looseObject({
							created_at: z.string().nullish(),
							email: z.string().nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					closed_at: z.string().nullish(),
					comments: z.string().nullish(),
					contacts: z
						.union([
							z.array(
								z.looseObject({
									company_name: z.string().nullish(),
									contact_type: z.string().nullish(),
									created_at: z.string().nullish(),
									custom_fields: z
										.union([
											z.array(
												z.looseObject({
													category: z.string().nullish(),
													created_at: z.string().nullish(),
													data_type: z.string().nullish(),
													key: z.string().nullish(),
													label: z.string().nullish(),
													label_id: reference.nullish(),
													options: z.array(z.json()).nullish(),
													updated_at: z.string().nullish(),
													value: scalar.nullish(),
												}),
											),
											z.looseObject({
												category: z.string().nullish(),
												created_at: z.string().nullish(),
												data_type: z.string().nullish(),
												key: z.string().nullish(),
												label: z.string().nullish(),
												label_id: reference.nullish(),
												options: z.array(z.json()).nullish(),
												updated_at: z.string().nullish(),
												value: scalar.nullish(),
											}),
										])
										.nullish(),
									emails: z.json().nullish(),
									first_name: z.string().nullish(),
									id: reference.nullish(),
									last_name: z.string().nullish(),
									link: z.string().nullish(),
									mailing_address: z
										.looseObject({
											country: scalar.nullish(),
											created_at: z.string().nullish(),
											full_address: z.string().nullish(),
											id: reference.nullish(),
											line_1: z.string().nullish(),
											line_2: z.string().nullish(),
											line_3: z.string().nullish(),
											line_4: z.string().nullish(),
											locality: z.string().nullish(),
											postal_code: z.string().nullish(),
											region: z.string().nullish(),
											updated_at: z.string().nullish(),
										})
										.nullish(),
									name: z.string().nullish(),
									phone_numbers: z.json().nullish(),
									tags: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
								}),
							),
							z.looseObject({
								company_name: z.string().nullish(),
								contact_type: z.string().nullish(),
								created_at: z.string().nullish(),
								custom_fields: z
									.union([
										z.array(
											z.looseObject({
												category: z.string().nullish(),
												created_at: z.string().nullish(),
												data_type: z.string().nullish(),
												key: z.string().nullish(),
												label: z.string().nullish(),
												label_id: reference.nullish(),
												options: z.array(z.json()).nullish(),
												updated_at: z.string().nullish(),
												value: scalar.nullish(),
											}),
										),
										z.looseObject({
											category: z.string().nullish(),
											created_at: z.string().nullish(),
											data_type: z.string().nullish(),
											key: z.string().nullish(),
											label: z.string().nullish(),
											label_id: reference.nullish(),
											options: z.array(z.json()).nullish(),
											updated_at: z.string().nullish(),
											value: scalar.nullish(),
										}),
									])
									.nullish(),
								emails: z.json().nullish(),
								first_name: z.string().nullish(),
								id: reference.nullish(),
								last_name: z.string().nullish(),
								link: z.string().nullish(),
								mailing_address: z
									.looseObject({
										country: scalar.nullish(),
										created_at: z.string().nullish(),
										full_address: z.string().nullish(),
										id: reference.nullish(),
										line_1: z.string().nullish(),
										line_2: z.string().nullish(),
										line_3: z.string().nullish(),
										line_4: z.string().nullish(),
										locality: z.string().nullish(),
										postal_code: z.string().nullish(),
										region: z.string().nullish(),
										updated_at: z.string().nullish(),
									})
									.nullish(),
								name: z.string().nullish(),
								phone_numbers: z.json().nullish(),
								tags: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
							}),
						])
						.nullish(),
					cost: scalar.nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					first_contacted_at: z.string().nullish(),
					id: reference.nullish(),
					last_assigned_at: z.string().nullish(),
					last_called_at: z.string().nullish(),
					last_emailed_at: z.string().nullish(),
					last_inbound_touch_at: z.string().nullish(),
					link: z.string().nullish(),
					marketing_gclid: z.string().nullish(),
					marketing_utm_campaign: z.string().nullish(),
					marketing_utm_content: z.string().nullish(),
					marketing_utm_id: reference.nullish(),
					marketing_utm_medium: z.string().nullish(),
					marketing_utm_source: z.string().nullish(),
					marketing_utm_source_platform: z.string().nullish(),
					marketing_utm_term: z.string().nullish(),
					name: z.string().nullish(),
					next_task_due_at: z.string().nullish(),
					next_task_kind: scalar.nullish(),
					num_outbound_calls: scalar.nullish(),
					num_outbound_emails: scalar.nullish(),
					num_outbound_touches: scalar.nullish(),
					num_units: scalar.nullish(),
					pipeline: z
						.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					pipeline_id: reference.nullish(),
					properties: z
						.union([
							z.array(
								z.looseObject({
									address: z.string().nullish(),
									city: z.string().nullish(),
									created_at: z.string().nullish(),
									custom_fields: z
										.union([
											z.array(
												z.looseObject({
													category: z.string().nullish(),
													created_at: z.string().nullish(),
													data_type: z.string().nullish(),
													key: z.string().nullish(),
													label: z.string().nullish(),
													label_id: reference.nullish(),
													options: z.array(z.json()).nullish(),
													updated_at: z.string().nullish(),
													value: scalar.nullish(),
												}),
											),
											z.looseObject({
												category: z.string().nullish(),
												created_at: z.string().nullish(),
												data_type: z.string().nullish(),
												key: z.string().nullish(),
												label: z.string().nullish(),
												label_id: reference.nullish(),
												options: z.array(z.json()).nullish(),
												updated_at: z.string().nullish(),
												value: scalar.nullish(),
											}),
										])
										.nullish(),
									full_address: z
										.looseObject({
											country: scalar.nullish(),
											created_at: z.string().nullish(),
											full_address: z.string().nullish(),
											id: reference.nullish(),
											line_1: z.string().nullish(),
											line_2: z.string().nullish(),
											line_3: z.string().nullish(),
											line_4: z.string().nullish(),
											locality: z.string().nullish(),
											postal_code: z.string().nullish(),
											region: z.string().nullish(),
											updated_at: z.string().nullish(),
										})
										.nullish(),
									id: reference.nullish(),
									link: z.string().nullish(),
									property_groups: z
										.union([
											z.array(
												z.looseObject({
													created_at: z.string().nullish(),
													id: reference.nullish(),
													name: z.string().nullish(),
													updated_at: z.string().nullish(),
												}),
											),
											z.looseObject({
												created_at: z.string().nullish(),
												id: reference.nullish(),
												name: z.string().nullish(),
												updated_at: z.string().nullish(),
											}),
										])
										.nullish(),
									property_type: z.string().nullish(),
									state: z.string().nullish(),
									tags: z.array(z.json()).nullish(),
									unit: z
										.looseObject({
											amount_receivable: scalar.nullish(),
											created_at: z.string().nullish(),
											current_lease_move_in: scalar.nullish(),
											current_lease_move_out: scalar.nullish(),
											current_rent: scalar.nullish(),
											custom_fields: z.json().nullish(),
											delinquent_rent: scalar.nullish(),
											estimated_rent: scalar.nullish(),
											future_lease_move_in: z.string().nullish(),
											future_lease_move_out: z.string().nullish(),
											id: reference.nullish(),
											lease_end_date: z.string().nullish(),
											lease_start_date: z.string().nullish(),
											market_rent: scalar.nullish(),
											num_bathrooms: scalar.nullish(),
											num_bedrooms: scalar.nullish(),
											occupancy: scalar.nullish(),
											square_feet: scalar.nullish(),
											unit_number: scalar.nullish(),
											updated_at: z.string().nullish(),
										})
										.nullish(),
									unit_count: scalar.nullish(),
									updated_at: z.string().nullish(),
									zip_code: z.string().nullish(),
								}),
							),
							z.looseObject({
								address: z.string().nullish(),
								city: z.string().nullish(),
								created_at: z.string().nullish(),
								custom_fields: z
									.union([
										z.array(
											z.looseObject({
												category: z.string().nullish(),
												created_at: z.string().nullish(),
												data_type: z.string().nullish(),
												key: z.string().nullish(),
												label: z.string().nullish(),
												label_id: reference.nullish(),
												options: z.array(z.json()).nullish(),
												updated_at: z.string().nullish(),
												value: scalar.nullish(),
											}),
										),
										z.looseObject({
											category: z.string().nullish(),
											created_at: z.string().nullish(),
											data_type: z.string().nullish(),
											key: z.string().nullish(),
											label: z.string().nullish(),
											label_id: reference.nullish(),
											options: z.array(z.json()).nullish(),
											updated_at: z.string().nullish(),
											value: scalar.nullish(),
										}),
									])
									.nullish(),
								full_address: z
									.looseObject({
										country: scalar.nullish(),
										created_at: z.string().nullish(),
										full_address: z.string().nullish(),
										id: reference.nullish(),
										line_1: z.string().nullish(),
										line_2: z.string().nullish(),
										line_3: z.string().nullish(),
										line_4: z.string().nullish(),
										locality: z.string().nullish(),
										postal_code: z.string().nullish(),
										region: z.string().nullish(),
										updated_at: z.string().nullish(),
									})
									.nullish(),
								id: reference.nullish(),
								link: z.string().nullish(),
								property_groups: z
									.union([
										z.array(
											z.looseObject({
												created_at: z.string().nullish(),
												id: reference.nullish(),
												name: z.string().nullish(),
												updated_at: z.string().nullish(),
											}),
										),
										z.looseObject({
											created_at: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
											updated_at: z.string().nullish(),
										}),
									])
									.nullish(),
								property_type: z.string().nullish(),
								state: z.string().nullish(),
								tags: z.array(z.json()).nullish(),
								unit: z
									.looseObject({
										amount_receivable: scalar.nullish(),
										created_at: z.string().nullish(),
										current_lease_move_in: scalar.nullish(),
										current_lease_move_out: scalar.nullish(),
										current_rent: scalar.nullish(),
										custom_fields: z.json().nullish(),
										delinquent_rent: scalar.nullish(),
										estimated_rent: scalar.nullish(),
										future_lease_move_in: z.string().nullish(),
										future_lease_move_out: z.string().nullish(),
										id: reference.nullish(),
										lease_end_date: z.string().nullish(),
										lease_start_date: z.string().nullish(),
										market_rent: scalar.nullish(),
										num_bathrooms: scalar.nullish(),
										num_bedrooms: scalar.nullish(),
										occupancy: scalar.nullish(),
										square_feet: scalar.nullish(),
										unit_number: scalar.nullish(),
										updated_at: z.string().nullish(),
									})
									.nullish(),
								unit_count: scalar.nullish(),
								updated_at: z.string().nullish(),
								zip_code: z.string().nullish(),
							}),
						])
						.nullish(),
					source: z
						.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					stage: z
						.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					tags: z.array(z.json()).nullish(),
					time_to_close: numeric.nullish(),
					time_to_first_call: numeric.nullish(),
					time_to_first_email: numeric.nullish(),
					time_to_first_touch: numeric.nullish(),
					updated_at: z.string().nullish(),
					value: scalar.nullish(),
				})
				.nullish(),
			description: z.string().nullish(),
			direction: z.string().nullish(),
			duration: numeric.nullish(),
			from: z.string().nullish(),
			id: reference.nullish(),
			manually_added: z.boolean().nullish(),
			originally_dialed_number: z.string().nullish(),
			outcome: z.string().nullish(),
			process: z
				.looseObject({
					assignee_roles: z.json().nullish(),
					closed_at: z.string().nullish(),
					comments: z.string().nullish(),
					contact_roles: z.json().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.union([
							z.array(
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							),
							z.looseObject({
								category: z.string().nullish(),
								created_at: z.string().nullish(),
								data_type: z.string().nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								label_id: reference.nullish(),
								options: z.array(z.json()).nullish(),
								updated_at: z.string().nullish(),
								value: scalar.nullish(),
							}),
						])
						.nullish(),
					due_at: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					process_type: z
						.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					process_type_id: reference.nullish(),
					properties: z
						.union([
							z.array(
								z.looseObject({
									address: z.string().nullish(),
									city: z.string().nullish(),
									created_at: z.string().nullish(),
									custom_fields: z
										.union([
											z.array(
												z.looseObject({
													category: z.string().nullish(),
													created_at: z.string().nullish(),
													data_type: z.string().nullish(),
													key: z.string().nullish(),
													label: z.string().nullish(),
													label_id: reference.nullish(),
													options: z.array(z.json()).nullish(),
													updated_at: z.string().nullish(),
													value: scalar.nullish(),
												}),
											),
											z.looseObject({
												category: z.string().nullish(),
												created_at: z.string().nullish(),
												data_type: z.string().nullish(),
												key: z.string().nullish(),
												label: z.string().nullish(),
												label_id: reference.nullish(),
												options: z.array(z.json()).nullish(),
												updated_at: z.string().nullish(),
												value: scalar.nullish(),
											}),
										])
										.nullish(),
									full_address: z
										.looseObject({
											country: scalar.nullish(),
											created_at: z.string().nullish(),
											full_address: z.string().nullish(),
											id: reference.nullish(),
											line_1: z.string().nullish(),
											line_2: z.string().nullish(),
											line_3: z.string().nullish(),
											line_4: z.string().nullish(),
											locality: z.string().nullish(),
											postal_code: z.string().nullish(),
											region: z.string().nullish(),
											updated_at: z.string().nullish(),
										})
										.nullish(),
									id: reference.nullish(),
									link: z.string().nullish(),
									property_groups: z
										.union([
											z.array(
												z.looseObject({
													created_at: z.string().nullish(),
													id: reference.nullish(),
													name: z.string().nullish(),
													updated_at: z.string().nullish(),
												}),
											),
											z.looseObject({
												created_at: z.string().nullish(),
												id: reference.nullish(),
												name: z.string().nullish(),
												updated_at: z.string().nullish(),
											}),
										])
										.nullish(),
									property_type: z.string().nullish(),
									state: z.string().nullish(),
									tags: z.array(z.json()).nullish(),
									unit: z
										.looseObject({
											amount_receivable: scalar.nullish(),
											created_at: z.string().nullish(),
											current_lease_move_in: scalar.nullish(),
											current_lease_move_out: scalar.nullish(),
											current_rent: scalar.nullish(),
											custom_fields: z.json().nullish(),
											delinquent_rent: scalar.nullish(),
											estimated_rent: scalar.nullish(),
											future_lease_move_in: z.string().nullish(),
											future_lease_move_out: z.string().nullish(),
											id: reference.nullish(),
											lease_end_date: z.string().nullish(),
											lease_start_date: z.string().nullish(),
											market_rent: scalar.nullish(),
											num_bathrooms: scalar.nullish(),
											num_bedrooms: scalar.nullish(),
											occupancy: scalar.nullish(),
											square_feet: scalar.nullish(),
											unit_number: scalar.nullish(),
											updated_at: z.string().nullish(),
										})
										.nullish(),
									unit_count: scalar.nullish(),
									updated_at: z.string().nullish(),
									zip_code: z.string().nullish(),
								}),
							),
							z.looseObject({
								address: z.string().nullish(),
								city: z.string().nullish(),
								created_at: z.string().nullish(),
								custom_fields: z
									.union([
										z.array(
											z.looseObject({
												category: z.string().nullish(),
												created_at: z.string().nullish(),
												data_type: z.string().nullish(),
												key: z.string().nullish(),
												label: z.string().nullish(),
												label_id: reference.nullish(),
												options: z.array(z.json()).nullish(),
												updated_at: z.string().nullish(),
												value: scalar.nullish(),
											}),
										),
										z.looseObject({
											category: z.string().nullish(),
											created_at: z.string().nullish(),
											data_type: z.string().nullish(),
											key: z.string().nullish(),
											label: z.string().nullish(),
											label_id: reference.nullish(),
											options: z.array(z.json()).nullish(),
											updated_at: z.string().nullish(),
											value: scalar.nullish(),
										}),
									])
									.nullish(),
								full_address: z
									.looseObject({
										country: scalar.nullish(),
										created_at: z.string().nullish(),
										full_address: z.string().nullish(),
										id: reference.nullish(),
										line_1: z.string().nullish(),
										line_2: z.string().nullish(),
										line_3: z.string().nullish(),
										line_4: z.string().nullish(),
										locality: z.string().nullish(),
										postal_code: z.string().nullish(),
										region: z.string().nullish(),
										updated_at: z.string().nullish(),
									})
									.nullish(),
								id: reference.nullish(),
								link: z.string().nullish(),
								property_groups: z
									.union([
										z.array(
											z.looseObject({
												created_at: z.string().nullish(),
												id: reference.nullish(),
												name: z.string().nullish(),
												updated_at: z.string().nullish(),
											}),
										),
										z.looseObject({
											created_at: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
											updated_at: z.string().nullish(),
										}),
									])
									.nullish(),
								property_type: z.string().nullish(),
								state: z.string().nullish(),
								tags: z.array(z.json()).nullish(),
								unit: z
									.looseObject({
										amount_receivable: scalar.nullish(),
										created_at: z.string().nullish(),
										current_lease_move_in: scalar.nullish(),
										current_lease_move_out: scalar.nullish(),
										current_rent: scalar.nullish(),
										custom_fields: z.json().nullish(),
										delinquent_rent: scalar.nullish(),
										estimated_rent: scalar.nullish(),
										future_lease_move_in: z.string().nullish(),
										future_lease_move_out: z.string().nullish(),
										id: reference.nullish(),
										lease_end_date: z.string().nullish(),
										lease_start_date: z.string().nullish(),
										market_rent: scalar.nullish(),
										num_bathrooms: scalar.nullish(),
										num_bedrooms: scalar.nullish(),
										occupancy: scalar.nullish(),
										square_feet: scalar.nullish(),
										unit_number: scalar.nullish(),
										updated_at: z.string().nullish(),
									})
									.nullish(),
								unit_count: scalar.nullish(),
								updated_at: z.string().nullish(),
								zip_code: z.string().nullish(),
							}),
						])
						.nullish(),
					stage: z
						.looseObject({
							created_at: z.string().nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
					tags: z.array(z.json()).nullish(),
					time_to_close: numeric.nullish(),
					updated_at: z.string().nullish(),
					user: z
						.looseObject({
							created_at: z.string().nullish(),
							email: z.string().nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							name: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			recording_url: z.string().nullish(),
			to: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	first_email: z
		.looseObject({
			body: z.string().nullish(),
			cc: z.array(z.json()).nullish(),
			created_at: z.string().nullish(),
			from: z.string().nullish(),
			id: reference.nullish(),
			subject: z.string().nullish(),
			to: z.array(z.json()).nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	first_text_message: z
		.looseObject({
			body: z.string().nullish(),
			created_at: z.string().nullish(),
			description: z.string().nullish(),
			direction: z.string().nullish(),
			from: z.string().nullish(),
			id: reference.nullish(),
			manually_added: z.boolean().nullish(),
			to: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	id: reference.nullish(),
	inbox: z.string().nullish(),
	kind: scalar.nullish(),
	last_activity_at: z.string().nullish(),
	link: z.string().nullish(),
	snippet: z.string().nullish(),
	status: z.string().nullish(),
	subject: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const callsListOutput = listOf(
	z.looseObject({
		created_at: z.string().nullish(),
		deal: outDeal.nullish(),
		description: z.string().nullish(),
		direction: z.string().nullish(),
		duration: numeric.nullish(),
		from: z.string().nullish(),
		id: reference.nullish(),
		manually_added: z.boolean().nullish(),
		originally_dialed_number: z.string().nullish(),
		outcome: z.string().nullish(),
		process: outProcess.nullish(),
		recording_url: z.string().nullish(),
		to: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const callsLogOutput = z.looseObject({
	created_at: z.string().nullish(),
	deal: z
		.looseObject({
			assignee: z
				.looseObject({
					created_at: z.string().nullish(),
					email: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			closed_at: z.string().nullish(),
			comments: z.string().nullish(),
			contacts: z
				.union([
					z.array(
						z.looseObject({
							company_name: z.string().nullish(),
							contact_type: z.string().nullish(),
							created_at: z.string().nullish(),
							custom_fields: z
								.union([
									z.array(
										z.looseObject({
											category: z.string().nullish(),
											created_at: z.string().nullish(),
											data_type: z.string().nullish(),
											key: z.string().nullish(),
											label: z.string().nullish(),
											label_id: reference.nullish(),
											options: z.array(z.json()).nullish(),
											updated_at: z.string().nullish(),
											value: scalar.nullish(),
										}),
									),
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								])
								.nullish(),
							emails: z.json().nullish(),
							first_name: z.string().nullish(),
							id: reference.nullish(),
							last_name: z.string().nullish(),
							link: z.string().nullish(),
							mailing_address: z
								.looseObject({
									country: scalar.nullish(),
									created_at: z.string().nullish(),
									full_address: z.string().nullish(),
									id: reference.nullish(),
									line_1: z.string().nullish(),
									line_2: z.string().nullish(),
									line_3: z.string().nullish(),
									line_4: z.string().nullish(),
									locality: z.string().nullish(),
									postal_code: z.string().nullish(),
									region: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							name: z.string().nullish(),
							phone_numbers: z.json().nullish(),
							tags: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
						}),
					),
					z.looseObject({
						company_name: z.string().nullish(),
						contact_type: z.string().nullish(),
						created_at: z.string().nullish(),
						custom_fields: z
							.union([
								z.array(
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								),
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							])
							.nullish(),
						emails: z.json().nullish(),
						first_name: z.string().nullish(),
						id: reference.nullish(),
						last_name: z.string().nullish(),
						link: z.string().nullish(),
						mailing_address: z
							.looseObject({
								country: scalar.nullish(),
								created_at: z.string().nullish(),
								full_address: z.string().nullish(),
								id: reference.nullish(),
								line_1: z.string().nullish(),
								line_2: z.string().nullish(),
								line_3: z.string().nullish(),
								line_4: z.string().nullish(),
								locality: z.string().nullish(),
								postal_code: z.string().nullish(),
								region: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						name: z.string().nullish(),
						phone_numbers: z.json().nullish(),
						tags: z.array(z.json()).nullish(),
						updated_at: z.string().nullish(),
					}),
				])
				.nullish(),
			cost: scalar.nullish(),
			created_at: z.string().nullish(),
			custom_fields: z
				.union([
					z.array(
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					),
					z.looseObject({
						category: z.string().nullish(),
						created_at: z.string().nullish(),
						data_type: z.string().nullish(),
						key: z.string().nullish(),
						label: z.string().nullish(),
						label_id: reference.nullish(),
						options: z.array(z.json()).nullish(),
						updated_at: z.string().nullish(),
						value: scalar.nullish(),
					}),
				])
				.nullish(),
			first_contacted_at: z.string().nullish(),
			id: reference.nullish(),
			last_assigned_at: z.string().nullish(),
			last_called_at: z.string().nullish(),
			last_emailed_at: z.string().nullish(),
			last_inbound_touch_at: z.string().nullish(),
			link: z.string().nullish(),
			marketing_gclid: z.string().nullish(),
			marketing_utm_campaign: z.string().nullish(),
			marketing_utm_content: z.string().nullish(),
			marketing_utm_id: reference.nullish(),
			marketing_utm_medium: z.string().nullish(),
			marketing_utm_source: z.string().nullish(),
			marketing_utm_source_platform: z.string().nullish(),
			marketing_utm_term: z.string().nullish(),
			name: z.string().nullish(),
			next_task_due_at: z.string().nullish(),
			next_task_kind: scalar.nullish(),
			num_outbound_calls: scalar.nullish(),
			num_outbound_emails: scalar.nullish(),
			num_outbound_touches: scalar.nullish(),
			num_units: scalar.nullish(),
			pipeline: z
				.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			pipeline_id: reference.nullish(),
			properties: z
				.union([
					z.array(
						z.looseObject({
							address: z.string().nullish(),
							city: z.string().nullish(),
							created_at: z.string().nullish(),
							custom_fields: z
								.union([
									z.array(
										z.looseObject({
											category: z.string().nullish(),
											created_at: z.string().nullish(),
											data_type: z.string().nullish(),
											key: z.string().nullish(),
											label: z.string().nullish(),
											label_id: reference.nullish(),
											options: z.array(z.json()).nullish(),
											updated_at: z.string().nullish(),
											value: scalar.nullish(),
										}),
									),
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								])
								.nullish(),
							full_address: z
								.looseObject({
									country: scalar.nullish(),
									created_at: z.string().nullish(),
									full_address: z.string().nullish(),
									id: reference.nullish(),
									line_1: z.string().nullish(),
									line_2: z.string().nullish(),
									line_3: z.string().nullish(),
									line_4: z.string().nullish(),
									locality: z.string().nullish(),
									postal_code: z.string().nullish(),
									region: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							property_groups: z
								.union([
									z.array(
										z.looseObject({
											created_at: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
											updated_at: z.string().nullish(),
										}),
									),
									z.looseObject({
										created_at: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										updated_at: z.string().nullish(),
									}),
								])
								.nullish(),
							property_type: z.string().nullish(),
							state: z.string().nullish(),
							tags: z.array(z.json()).nullish(),
							unit: z
								.looseObject({
									amount_receivable: scalar.nullish(),
									created_at: z.string().nullish(),
									current_lease_move_in: scalar.nullish(),
									current_lease_move_out: scalar.nullish(),
									current_rent: scalar.nullish(),
									custom_fields: z.json().nullish(),
									delinquent_rent: scalar.nullish(),
									estimated_rent: scalar.nullish(),
									future_lease_move_in: z.string().nullish(),
									future_lease_move_out: z.string().nullish(),
									id: reference.nullish(),
									lease_end_date: z.string().nullish(),
									lease_start_date: z.string().nullish(),
									market_rent: scalar.nullish(),
									num_bathrooms: scalar.nullish(),
									num_bedrooms: scalar.nullish(),
									occupancy: scalar.nullish(),
									square_feet: scalar.nullish(),
									unit_number: scalar.nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							unit_count: scalar.nullish(),
							updated_at: z.string().nullish(),
							zip_code: z.string().nullish(),
						}),
					),
					z.looseObject({
						address: z.string().nullish(),
						city: z.string().nullish(),
						created_at: z.string().nullish(),
						custom_fields: z
							.union([
								z.array(
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								),
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							])
							.nullish(),
						full_address: z
							.looseObject({
								country: scalar.nullish(),
								created_at: z.string().nullish(),
								full_address: z.string().nullish(),
								id: reference.nullish(),
								line_1: z.string().nullish(),
								line_2: z.string().nullish(),
								line_3: z.string().nullish(),
								line_4: z.string().nullish(),
								locality: z.string().nullish(),
								postal_code: z.string().nullish(),
								region: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						id: reference.nullish(),
						link: z.string().nullish(),
						property_groups: z
							.union([
								z.array(
									z.looseObject({
										created_at: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										updated_at: z.string().nullish(),
									}),
								),
								z.looseObject({
									created_at: z.string().nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							])
							.nullish(),
						property_type: z.string().nullish(),
						state: z.string().nullish(),
						tags: z.array(z.json()).nullish(),
						unit: z
							.looseObject({
								amount_receivable: scalar.nullish(),
								created_at: z.string().nullish(),
								current_lease_move_in: scalar.nullish(),
								current_lease_move_out: scalar.nullish(),
								current_rent: scalar.nullish(),
								custom_fields: z.json().nullish(),
								delinquent_rent: scalar.nullish(),
								estimated_rent: scalar.nullish(),
								future_lease_move_in: z.string().nullish(),
								future_lease_move_out: z.string().nullish(),
								id: reference.nullish(),
								lease_end_date: z.string().nullish(),
								lease_start_date: z.string().nullish(),
								market_rent: scalar.nullish(),
								num_bathrooms: scalar.nullish(),
								num_bedrooms: scalar.nullish(),
								occupancy: scalar.nullish(),
								square_feet: scalar.nullish(),
								unit_number: scalar.nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						unit_count: scalar.nullish(),
						updated_at: z.string().nullish(),
						zip_code: z.string().nullish(),
					}),
				])
				.nullish(),
			source: z
				.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			stage: z
				.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			tags: z.array(z.json()).nullish(),
			time_to_close: numeric.nullish(),
			time_to_first_call: numeric.nullish(),
			time_to_first_email: numeric.nullish(),
			time_to_first_touch: numeric.nullish(),
			updated_at: z.string().nullish(),
			value: scalar.nullish(),
		})
		.nullish(),
	description: z.string().nullish(),
	direction: z.string().nullish(),
	duration: numeric.nullish(),
	from: z.string().nullish(),
	id: reference.nullish(),
	manually_added: z.boolean().nullish(),
	originally_dialed_number: z.string().nullish(),
	outcome: z.string().nullish(),
	process: z
		.looseObject({
			assignee_roles: z.json().nullish(),
			closed_at: z.string().nullish(),
			comments: z.string().nullish(),
			contact_roles: z.json().nullish(),
			created_at: z.string().nullish(),
			custom_fields: z
				.union([
					z.array(
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					),
					z.looseObject({
						category: z.string().nullish(),
						created_at: z.string().nullish(),
						data_type: z.string().nullish(),
						key: z.string().nullish(),
						label: z.string().nullish(),
						label_id: reference.nullish(),
						options: z.array(z.json()).nullish(),
						updated_at: z.string().nullish(),
						value: scalar.nullish(),
					}),
				])
				.nullish(),
			due_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			process_type: z
				.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			process_type_id: reference.nullish(),
			properties: z
				.union([
					z.array(
						z.looseObject({
							address: z.string().nullish(),
							city: z.string().nullish(),
							created_at: z.string().nullish(),
							custom_fields: z
								.union([
									z.array(
										z.looseObject({
											category: z.string().nullish(),
											created_at: z.string().nullish(),
											data_type: z.string().nullish(),
											key: z.string().nullish(),
											label: z.string().nullish(),
											label_id: reference.nullish(),
											options: z.array(z.json()).nullish(),
											updated_at: z.string().nullish(),
											value: scalar.nullish(),
										}),
									),
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								])
								.nullish(),
							full_address: z
								.looseObject({
									country: scalar.nullish(),
									created_at: z.string().nullish(),
									full_address: z.string().nullish(),
									id: reference.nullish(),
									line_1: z.string().nullish(),
									line_2: z.string().nullish(),
									line_3: z.string().nullish(),
									line_4: z.string().nullish(),
									locality: z.string().nullish(),
									postal_code: z.string().nullish(),
									region: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							property_groups: z
								.union([
									z.array(
										z.looseObject({
											created_at: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
											updated_at: z.string().nullish(),
										}),
									),
									z.looseObject({
										created_at: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										updated_at: z.string().nullish(),
									}),
								])
								.nullish(),
							property_type: z.string().nullish(),
							state: z.string().nullish(),
							tags: z.array(z.json()).nullish(),
							unit: z
								.looseObject({
									amount_receivable: scalar.nullish(),
									created_at: z.string().nullish(),
									current_lease_move_in: scalar.nullish(),
									current_lease_move_out: scalar.nullish(),
									current_rent: scalar.nullish(),
									custom_fields: z.json().nullish(),
									delinquent_rent: scalar.nullish(),
									estimated_rent: scalar.nullish(),
									future_lease_move_in: z.string().nullish(),
									future_lease_move_out: z.string().nullish(),
									id: reference.nullish(),
									lease_end_date: z.string().nullish(),
									lease_start_date: z.string().nullish(),
									market_rent: scalar.nullish(),
									num_bathrooms: scalar.nullish(),
									num_bedrooms: scalar.nullish(),
									occupancy: scalar.nullish(),
									square_feet: scalar.nullish(),
									unit_number: scalar.nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							unit_count: scalar.nullish(),
							updated_at: z.string().nullish(),
							zip_code: z.string().nullish(),
						}),
					),
					z.looseObject({
						address: z.string().nullish(),
						city: z.string().nullish(),
						created_at: z.string().nullish(),
						custom_fields: z
							.union([
								z.array(
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								),
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							])
							.nullish(),
						full_address: z
							.looseObject({
								country: scalar.nullish(),
								created_at: z.string().nullish(),
								full_address: z.string().nullish(),
								id: reference.nullish(),
								line_1: z.string().nullish(),
								line_2: z.string().nullish(),
								line_3: z.string().nullish(),
								line_4: z.string().nullish(),
								locality: z.string().nullish(),
								postal_code: z.string().nullish(),
								region: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						id: reference.nullish(),
						link: z.string().nullish(),
						property_groups: z
							.union([
								z.array(
									z.looseObject({
										created_at: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										updated_at: z.string().nullish(),
									}),
								),
								z.looseObject({
									created_at: z.string().nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							])
							.nullish(),
						property_type: z.string().nullish(),
						state: z.string().nullish(),
						tags: z.array(z.json()).nullish(),
						unit: z
							.looseObject({
								amount_receivable: scalar.nullish(),
								created_at: z.string().nullish(),
								current_lease_move_in: scalar.nullish(),
								current_lease_move_out: scalar.nullish(),
								current_rent: scalar.nullish(),
								custom_fields: z.json().nullish(),
								delinquent_rent: scalar.nullish(),
								estimated_rent: scalar.nullish(),
								future_lease_move_in: z.string().nullish(),
								future_lease_move_out: z.string().nullish(),
								id: reference.nullish(),
								lease_end_date: z.string().nullish(),
								lease_start_date: z.string().nullish(),
								market_rent: scalar.nullish(),
								num_bathrooms: scalar.nullish(),
								num_bedrooms: scalar.nullish(),
								occupancy: scalar.nullish(),
								square_feet: scalar.nullish(),
								unit_number: scalar.nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						unit_count: scalar.nullish(),
						updated_at: z.string().nullish(),
						zip_code: z.string().nullish(),
					}),
				])
				.nullish(),
			stage: z
				.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			tags: z.array(z.json()).nullish(),
			time_to_close: numeric.nullish(),
			updated_at: z.string().nullish(),
			user: z
				.looseObject({
					created_at: z.string().nullish(),
					email: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	recording_url: z.string().nullish(),
	to: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const callsUpdateOutput = z.looseObject({
	created_at: z.string().nullish(),
	deal: z
		.looseObject({
			assignee: z
				.looseObject({
					created_at: z.string().nullish(),
					email: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			closed_at: z.string().nullish(),
			comments: z.string().nullish(),
			contacts: z
				.union([
					z.array(
						z.looseObject({
							company_name: z.string().nullish(),
							contact_type: z.string().nullish(),
							created_at: z.string().nullish(),
							custom_fields: z
								.union([
									z.array(
										z.looseObject({
											category: z.string().nullish(),
											created_at: z.string().nullish(),
											data_type: z.string().nullish(),
											key: z.string().nullish(),
											label: z.string().nullish(),
											label_id: reference.nullish(),
											options: z.array(z.json()).nullish(),
											updated_at: z.string().nullish(),
											value: scalar.nullish(),
										}),
									),
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								])
								.nullish(),
							emails: z.json().nullish(),
							first_name: z.string().nullish(),
							id: reference.nullish(),
							last_name: z.string().nullish(),
							link: z.string().nullish(),
							mailing_address: z
								.looseObject({
									country: scalar.nullish(),
									created_at: z.string().nullish(),
									full_address: z.string().nullish(),
									id: reference.nullish(),
									line_1: z.string().nullish(),
									line_2: z.string().nullish(),
									line_3: z.string().nullish(),
									line_4: z.string().nullish(),
									locality: z.string().nullish(),
									postal_code: z.string().nullish(),
									region: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							name: z.string().nullish(),
							phone_numbers: z.json().nullish(),
							tags: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
						}),
					),
					z.looseObject({
						company_name: z.string().nullish(),
						contact_type: z.string().nullish(),
						created_at: z.string().nullish(),
						custom_fields: z
							.union([
								z.array(
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								),
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							])
							.nullish(),
						emails: z.json().nullish(),
						first_name: z.string().nullish(),
						id: reference.nullish(),
						last_name: z.string().nullish(),
						link: z.string().nullish(),
						mailing_address: z
							.looseObject({
								country: scalar.nullish(),
								created_at: z.string().nullish(),
								full_address: z.string().nullish(),
								id: reference.nullish(),
								line_1: z.string().nullish(),
								line_2: z.string().nullish(),
								line_3: z.string().nullish(),
								line_4: z.string().nullish(),
								locality: z.string().nullish(),
								postal_code: z.string().nullish(),
								region: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						name: z.string().nullish(),
						phone_numbers: z.json().nullish(),
						tags: z.array(z.json()).nullish(),
						updated_at: z.string().nullish(),
					}),
				])
				.nullish(),
			cost: scalar.nullish(),
			created_at: z.string().nullish(),
			custom_fields: z
				.union([
					z.array(
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					),
					z.looseObject({
						category: z.string().nullish(),
						created_at: z.string().nullish(),
						data_type: z.string().nullish(),
						key: z.string().nullish(),
						label: z.string().nullish(),
						label_id: reference.nullish(),
						options: z.array(z.json()).nullish(),
						updated_at: z.string().nullish(),
						value: scalar.nullish(),
					}),
				])
				.nullish(),
			first_contacted_at: z.string().nullish(),
			id: reference.nullish(),
			last_assigned_at: z.string().nullish(),
			last_called_at: z.string().nullish(),
			last_emailed_at: z.string().nullish(),
			last_inbound_touch_at: z.string().nullish(),
			link: z.string().nullish(),
			marketing_gclid: z.string().nullish(),
			marketing_utm_campaign: z.string().nullish(),
			marketing_utm_content: z.string().nullish(),
			marketing_utm_id: reference.nullish(),
			marketing_utm_medium: z.string().nullish(),
			marketing_utm_source: z.string().nullish(),
			marketing_utm_source_platform: z.string().nullish(),
			marketing_utm_term: z.string().nullish(),
			name: z.string().nullish(),
			next_task_due_at: z.string().nullish(),
			next_task_kind: scalar.nullish(),
			num_outbound_calls: scalar.nullish(),
			num_outbound_emails: scalar.nullish(),
			num_outbound_touches: scalar.nullish(),
			num_units: scalar.nullish(),
			pipeline: z
				.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			pipeline_id: reference.nullish(),
			properties: z
				.union([
					z.array(
						z.looseObject({
							address: z.string().nullish(),
							city: z.string().nullish(),
							created_at: z.string().nullish(),
							custom_fields: z
								.union([
									z.array(
										z.looseObject({
											category: z.string().nullish(),
											created_at: z.string().nullish(),
											data_type: z.string().nullish(),
											key: z.string().nullish(),
											label: z.string().nullish(),
											label_id: reference.nullish(),
											options: z.array(z.json()).nullish(),
											updated_at: z.string().nullish(),
											value: scalar.nullish(),
										}),
									),
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								])
								.nullish(),
							full_address: z
								.looseObject({
									country: scalar.nullish(),
									created_at: z.string().nullish(),
									full_address: z.string().nullish(),
									id: reference.nullish(),
									line_1: z.string().nullish(),
									line_2: z.string().nullish(),
									line_3: z.string().nullish(),
									line_4: z.string().nullish(),
									locality: z.string().nullish(),
									postal_code: z.string().nullish(),
									region: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							property_groups: z
								.union([
									z.array(
										z.looseObject({
											created_at: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
											updated_at: z.string().nullish(),
										}),
									),
									z.looseObject({
										created_at: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										updated_at: z.string().nullish(),
									}),
								])
								.nullish(),
							property_type: z.string().nullish(),
							state: z.string().nullish(),
							tags: z.array(z.json()).nullish(),
							unit: z
								.looseObject({
									amount_receivable: scalar.nullish(),
									created_at: z.string().nullish(),
									current_lease_move_in: scalar.nullish(),
									current_lease_move_out: scalar.nullish(),
									current_rent: scalar.nullish(),
									custom_fields: z.json().nullish(),
									delinquent_rent: scalar.nullish(),
									estimated_rent: scalar.nullish(),
									future_lease_move_in: z.string().nullish(),
									future_lease_move_out: z.string().nullish(),
									id: reference.nullish(),
									lease_end_date: z.string().nullish(),
									lease_start_date: z.string().nullish(),
									market_rent: scalar.nullish(),
									num_bathrooms: scalar.nullish(),
									num_bedrooms: scalar.nullish(),
									occupancy: scalar.nullish(),
									square_feet: scalar.nullish(),
									unit_number: scalar.nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							unit_count: scalar.nullish(),
							updated_at: z.string().nullish(),
							zip_code: z.string().nullish(),
						}),
					),
					z.looseObject({
						address: z.string().nullish(),
						city: z.string().nullish(),
						created_at: z.string().nullish(),
						custom_fields: z
							.union([
								z.array(
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								),
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							])
							.nullish(),
						full_address: z
							.looseObject({
								country: scalar.nullish(),
								created_at: z.string().nullish(),
								full_address: z.string().nullish(),
								id: reference.nullish(),
								line_1: z.string().nullish(),
								line_2: z.string().nullish(),
								line_3: z.string().nullish(),
								line_4: z.string().nullish(),
								locality: z.string().nullish(),
								postal_code: z.string().nullish(),
								region: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						id: reference.nullish(),
						link: z.string().nullish(),
						property_groups: z
							.union([
								z.array(
									z.looseObject({
										created_at: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										updated_at: z.string().nullish(),
									}),
								),
								z.looseObject({
									created_at: z.string().nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							])
							.nullish(),
						property_type: z.string().nullish(),
						state: z.string().nullish(),
						tags: z.array(z.json()).nullish(),
						unit: z
							.looseObject({
								amount_receivable: scalar.nullish(),
								created_at: z.string().nullish(),
								current_lease_move_in: scalar.nullish(),
								current_lease_move_out: scalar.nullish(),
								current_rent: scalar.nullish(),
								custom_fields: z.json().nullish(),
								delinquent_rent: scalar.nullish(),
								estimated_rent: scalar.nullish(),
								future_lease_move_in: z.string().nullish(),
								future_lease_move_out: z.string().nullish(),
								id: reference.nullish(),
								lease_end_date: z.string().nullish(),
								lease_start_date: z.string().nullish(),
								market_rent: scalar.nullish(),
								num_bathrooms: scalar.nullish(),
								num_bedrooms: scalar.nullish(),
								occupancy: scalar.nullish(),
								square_feet: scalar.nullish(),
								unit_number: scalar.nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						unit_count: scalar.nullish(),
						updated_at: z.string().nullish(),
						zip_code: z.string().nullish(),
					}),
				])
				.nullish(),
			source: z
				.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			stage: z
				.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			tags: z.array(z.json()).nullish(),
			time_to_close: numeric.nullish(),
			time_to_first_call: numeric.nullish(),
			time_to_first_email: numeric.nullish(),
			time_to_first_touch: numeric.nullish(),
			updated_at: z.string().nullish(),
			value: scalar.nullish(),
		})
		.nullish(),
	description: z.string().nullish(),
	direction: z.string().nullish(),
	duration: numeric.nullish(),
	from: z.string().nullish(),
	id: reference.nullish(),
	manually_added: z.boolean().nullish(),
	originally_dialed_number: z.string().nullish(),
	outcome: z.string().nullish(),
	process: z
		.looseObject({
			assignee_roles: z.json().nullish(),
			closed_at: z.string().nullish(),
			comments: z.string().nullish(),
			contact_roles: z.json().nullish(),
			created_at: z.string().nullish(),
			custom_fields: z
				.union([
					z.array(
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					),
					z.looseObject({
						category: z.string().nullish(),
						created_at: z.string().nullish(),
						data_type: z.string().nullish(),
						key: z.string().nullish(),
						label: z.string().nullish(),
						label_id: reference.nullish(),
						options: z.array(z.json()).nullish(),
						updated_at: z.string().nullish(),
						value: scalar.nullish(),
					}),
				])
				.nullish(),
			due_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			process_type: z
				.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			process_type_id: reference.nullish(),
			properties: z
				.union([
					z.array(
						z.looseObject({
							address: z.string().nullish(),
							city: z.string().nullish(),
							created_at: z.string().nullish(),
							custom_fields: z
								.union([
									z.array(
										z.looseObject({
											category: z.string().nullish(),
											created_at: z.string().nullish(),
											data_type: z.string().nullish(),
											key: z.string().nullish(),
											label: z.string().nullish(),
											label_id: reference.nullish(),
											options: z.array(z.json()).nullish(),
											updated_at: z.string().nullish(),
											value: scalar.nullish(),
										}),
									),
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								])
								.nullish(),
							full_address: z
								.looseObject({
									country: scalar.nullish(),
									created_at: z.string().nullish(),
									full_address: z.string().nullish(),
									id: reference.nullish(),
									line_1: z.string().nullish(),
									line_2: z.string().nullish(),
									line_3: z.string().nullish(),
									line_4: z.string().nullish(),
									locality: z.string().nullish(),
									postal_code: z.string().nullish(),
									region: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							property_groups: z
								.union([
									z.array(
										z.looseObject({
											created_at: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
											updated_at: z.string().nullish(),
										}),
									),
									z.looseObject({
										created_at: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										updated_at: z.string().nullish(),
									}),
								])
								.nullish(),
							property_type: z.string().nullish(),
							state: z.string().nullish(),
							tags: z.array(z.json()).nullish(),
							unit: z
								.looseObject({
									amount_receivable: scalar.nullish(),
									created_at: z.string().nullish(),
									current_lease_move_in: scalar.nullish(),
									current_lease_move_out: scalar.nullish(),
									current_rent: scalar.nullish(),
									custom_fields: z.json().nullish(),
									delinquent_rent: scalar.nullish(),
									estimated_rent: scalar.nullish(),
									future_lease_move_in: z.string().nullish(),
									future_lease_move_out: z.string().nullish(),
									id: reference.nullish(),
									lease_end_date: z.string().nullish(),
									lease_start_date: z.string().nullish(),
									market_rent: scalar.nullish(),
									num_bathrooms: scalar.nullish(),
									num_bedrooms: scalar.nullish(),
									occupancy: scalar.nullish(),
									square_feet: scalar.nullish(),
									unit_number: scalar.nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							unit_count: scalar.nullish(),
							updated_at: z.string().nullish(),
							zip_code: z.string().nullish(),
						}),
					),
					z.looseObject({
						address: z.string().nullish(),
						city: z.string().nullish(),
						created_at: z.string().nullish(),
						custom_fields: z
							.union([
								z.array(
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								),
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							])
							.nullish(),
						full_address: z
							.looseObject({
								country: scalar.nullish(),
								created_at: z.string().nullish(),
								full_address: z.string().nullish(),
								id: reference.nullish(),
								line_1: z.string().nullish(),
								line_2: z.string().nullish(),
								line_3: z.string().nullish(),
								line_4: z.string().nullish(),
								locality: z.string().nullish(),
								postal_code: z.string().nullish(),
								region: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						id: reference.nullish(),
						link: z.string().nullish(),
						property_groups: z
							.union([
								z.array(
									z.looseObject({
										created_at: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										updated_at: z.string().nullish(),
									}),
								),
								z.looseObject({
									created_at: z.string().nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							])
							.nullish(),
						property_type: z.string().nullish(),
						state: z.string().nullish(),
						tags: z.array(z.json()).nullish(),
						unit: z
							.looseObject({
								amount_receivable: scalar.nullish(),
								created_at: z.string().nullish(),
								current_lease_move_in: scalar.nullish(),
								current_lease_move_out: scalar.nullish(),
								current_rent: scalar.nullish(),
								custom_fields: z.json().nullish(),
								delinquent_rent: scalar.nullish(),
								estimated_rent: scalar.nullish(),
								future_lease_move_in: z.string().nullish(),
								future_lease_move_out: z.string().nullish(),
								id: reference.nullish(),
								lease_end_date: z.string().nullish(),
								lease_start_date: z.string().nullish(),
								market_rent: scalar.nullish(),
								num_bathrooms: scalar.nullish(),
								num_bedrooms: scalar.nullish(),
								occupancy: scalar.nullish(),
								square_feet: scalar.nullish(),
								unit_number: scalar.nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						unit_count: scalar.nullish(),
						updated_at: z.string().nullish(),
						zip_code: z.string().nullish(),
					}),
				])
				.nullish(),
			stage: z
				.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			tags: z.array(z.json()).nullish(),
			time_to_close: numeric.nullish(),
			updated_at: z.string().nullish(),
			user: z
				.looseObject({
					created_at: z.string().nullish(),
					email: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	recording_url: z.string().nullish(),
	to: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const textMessagesListOutput = listOf(
	z.looseObject({
		body: z.string().nullish(),
		created_at: z.string().nullish(),
		description: z.string().nullish(),
		direction: z.string().nullish(),
		from: z.string().nullish(),
		id: reference.nullish(),
		manually_added: z.boolean().nullish(),
		to: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
const textMessagesGetOutput = z.looseObject({
	body: z.string().nullish(),
	created_at: z.string().nullish(),
	description: z.string().nullish(),
	direction: z.string().nullish(),
	from: z.string().nullish(),
	id: reference.nullish(),
	manually_added: z.boolean().nullish(),
	to: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const textMessagesCreateOutput = z.looseObject({
	body: z.string().nullish(),
	created_at: z.string().nullish(),
	description: z.string().nullish(),
	direction: z.string().nullish(),
	from: z.string().nullish(),
	id: reference.nullish(),
	manually_added: z.boolean().nullish(),
	to: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const textMessagesUpdateOutput = z.looseObject({
	body: z.string().nullish(),
	created_at: z.string().nullish(),
	description: z.string().nullish(),
	direction: z.string().nullish(),
	from: z.string().nullish(),
	id: reference.nullish(),
	manually_added: z.boolean().nullish(),
	to: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const notesCreateOutput = z.looseObject({
	created_at: z.string().nullish(),
	deal: z
		.looseObject({
			assignee: z
				.looseObject({
					created_at: z.string().nullish(),
					email: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			closed_at: z.string().nullish(),
			comments: z.string().nullish(),
			contacts: z
				.union([
					z.array(
						z.looseObject({
							company_name: z.string().nullish(),
							contact_type: z.string().nullish(),
							created_at: z.string().nullish(),
							custom_fields: z
								.union([
									z.array(
										z.looseObject({
											category: z.string().nullish(),
											created_at: z.string().nullish(),
											data_type: z.string().nullish(),
											key: z.string().nullish(),
											label: z.string().nullish(),
											label_id: reference.nullish(),
											options: z.array(z.json()).nullish(),
											updated_at: z.string().nullish(),
											value: scalar.nullish(),
										}),
									),
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								])
								.nullish(),
							emails: z.json().nullish(),
							first_name: z.string().nullish(),
							id: reference.nullish(),
							last_name: z.string().nullish(),
							link: z.string().nullish(),
							mailing_address: z
								.looseObject({
									country: scalar.nullish(),
									created_at: z.string().nullish(),
									full_address: z.string().nullish(),
									id: reference.nullish(),
									line_1: z.string().nullish(),
									line_2: z.string().nullish(),
									line_3: z.string().nullish(),
									line_4: z.string().nullish(),
									locality: z.string().nullish(),
									postal_code: z.string().nullish(),
									region: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							name: z.string().nullish(),
							phone_numbers: z.json().nullish(),
							tags: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
						}),
					),
					z.looseObject({
						company_name: z.string().nullish(),
						contact_type: z.string().nullish(),
						created_at: z.string().nullish(),
						custom_fields: z
							.union([
								z.array(
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								),
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							])
							.nullish(),
						emails: z.json().nullish(),
						first_name: z.string().nullish(),
						id: reference.nullish(),
						last_name: z.string().nullish(),
						link: z.string().nullish(),
						mailing_address: z
							.looseObject({
								country: scalar.nullish(),
								created_at: z.string().nullish(),
								full_address: z.string().nullish(),
								id: reference.nullish(),
								line_1: z.string().nullish(),
								line_2: z.string().nullish(),
								line_3: z.string().nullish(),
								line_4: z.string().nullish(),
								locality: z.string().nullish(),
								postal_code: z.string().nullish(),
								region: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						name: z.string().nullish(),
						phone_numbers: z.json().nullish(),
						tags: z.array(z.json()).nullish(),
						updated_at: z.string().nullish(),
					}),
				])
				.nullish(),
			cost: scalar.nullish(),
			created_at: z.string().nullish(),
			custom_fields: z
				.union([
					z.array(
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					),
					z.looseObject({
						category: z.string().nullish(),
						created_at: z.string().nullish(),
						data_type: z.string().nullish(),
						key: z.string().nullish(),
						label: z.string().nullish(),
						label_id: reference.nullish(),
						options: z.array(z.json()).nullish(),
						updated_at: z.string().nullish(),
						value: scalar.nullish(),
					}),
				])
				.nullish(),
			first_contacted_at: z.string().nullish(),
			id: reference.nullish(),
			last_assigned_at: z.string().nullish(),
			last_called_at: z.string().nullish(),
			last_emailed_at: z.string().nullish(),
			last_inbound_touch_at: z.string().nullish(),
			link: z.string().nullish(),
			marketing_gclid: z.string().nullish(),
			marketing_utm_campaign: z.string().nullish(),
			marketing_utm_content: z.string().nullish(),
			marketing_utm_id: reference.nullish(),
			marketing_utm_medium: z.string().nullish(),
			marketing_utm_source: z.string().nullish(),
			marketing_utm_source_platform: z.string().nullish(),
			marketing_utm_term: z.string().nullish(),
			name: z.string().nullish(),
			next_task_due_at: z.string().nullish(),
			next_task_kind: scalar.nullish(),
			num_outbound_calls: scalar.nullish(),
			num_outbound_emails: scalar.nullish(),
			num_outbound_touches: scalar.nullish(),
			num_units: scalar.nullish(),
			pipeline: z
				.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			pipeline_id: reference.nullish(),
			properties: z
				.union([
					z.array(
						z.looseObject({
							address: z.string().nullish(),
							city: z.string().nullish(),
							created_at: z.string().nullish(),
							custom_fields: z
								.union([
									z.array(
										z.looseObject({
											category: z.string().nullish(),
											created_at: z.string().nullish(),
											data_type: z.string().nullish(),
											key: z.string().nullish(),
											label: z.string().nullish(),
											label_id: reference.nullish(),
											options: z.array(z.json()).nullish(),
											updated_at: z.string().nullish(),
											value: scalar.nullish(),
										}),
									),
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								])
								.nullish(),
							full_address: z
								.looseObject({
									country: scalar.nullish(),
									created_at: z.string().nullish(),
									full_address: z.string().nullish(),
									id: reference.nullish(),
									line_1: z.string().nullish(),
									line_2: z.string().nullish(),
									line_3: z.string().nullish(),
									line_4: z.string().nullish(),
									locality: z.string().nullish(),
									postal_code: z.string().nullish(),
									region: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							property_groups: z
								.union([
									z.array(
										z.looseObject({
											created_at: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
											updated_at: z.string().nullish(),
										}),
									),
									z.looseObject({
										created_at: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										updated_at: z.string().nullish(),
									}),
								])
								.nullish(),
							property_type: z.string().nullish(),
							state: z.string().nullish(),
							tags: z.array(z.json()).nullish(),
							unit: z
								.looseObject({
									amount_receivable: scalar.nullish(),
									created_at: z.string().nullish(),
									current_lease_move_in: scalar.nullish(),
									current_lease_move_out: scalar.nullish(),
									current_rent: scalar.nullish(),
									custom_fields: z.json().nullish(),
									delinquent_rent: scalar.nullish(),
									estimated_rent: scalar.nullish(),
									future_lease_move_in: z.string().nullish(),
									future_lease_move_out: z.string().nullish(),
									id: reference.nullish(),
									lease_end_date: z.string().nullish(),
									lease_start_date: z.string().nullish(),
									market_rent: scalar.nullish(),
									num_bathrooms: scalar.nullish(),
									num_bedrooms: scalar.nullish(),
									occupancy: scalar.nullish(),
									square_feet: scalar.nullish(),
									unit_number: scalar.nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							unit_count: scalar.nullish(),
							updated_at: z.string().nullish(),
							zip_code: z.string().nullish(),
						}),
					),
					z.looseObject({
						address: z.string().nullish(),
						city: z.string().nullish(),
						created_at: z.string().nullish(),
						custom_fields: z
							.union([
								z.array(
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								),
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							])
							.nullish(),
						full_address: z
							.looseObject({
								country: scalar.nullish(),
								created_at: z.string().nullish(),
								full_address: z.string().nullish(),
								id: reference.nullish(),
								line_1: z.string().nullish(),
								line_2: z.string().nullish(),
								line_3: z.string().nullish(),
								line_4: z.string().nullish(),
								locality: z.string().nullish(),
								postal_code: z.string().nullish(),
								region: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						id: reference.nullish(),
						link: z.string().nullish(),
						property_groups: z
							.union([
								z.array(
									z.looseObject({
										created_at: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										updated_at: z.string().nullish(),
									}),
								),
								z.looseObject({
									created_at: z.string().nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							])
							.nullish(),
						property_type: z.string().nullish(),
						state: z.string().nullish(),
						tags: z.array(z.json()).nullish(),
						unit: z
							.looseObject({
								amount_receivable: scalar.nullish(),
								created_at: z.string().nullish(),
								current_lease_move_in: scalar.nullish(),
								current_lease_move_out: scalar.nullish(),
								current_rent: scalar.nullish(),
								custom_fields: z.json().nullish(),
								delinquent_rent: scalar.nullish(),
								estimated_rent: scalar.nullish(),
								future_lease_move_in: z.string().nullish(),
								future_lease_move_out: z.string().nullish(),
								id: reference.nullish(),
								lease_end_date: z.string().nullish(),
								lease_start_date: z.string().nullish(),
								market_rent: scalar.nullish(),
								num_bathrooms: scalar.nullish(),
								num_bedrooms: scalar.nullish(),
								occupancy: scalar.nullish(),
								square_feet: scalar.nullish(),
								unit_number: scalar.nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						unit_count: scalar.nullish(),
						updated_at: z.string().nullish(),
						zip_code: z.string().nullish(),
					}),
				])
				.nullish(),
			source: z
				.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			stage: z
				.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			tags: z.array(z.json()).nullish(),
			time_to_close: numeric.nullish(),
			time_to_first_call: numeric.nullish(),
			time_to_first_email: numeric.nullish(),
			time_to_first_touch: numeric.nullish(),
			updated_at: z.string().nullish(),
			value: scalar.nullish(),
		})
		.nullish(),
	description: z.string().nullish(),
	direction: z.string().nullish(),
	id: reference.nullish(),
	kind: z.string().nullish(),
	process: z
		.looseObject({
			assignee_roles: z.json().nullish(),
			closed_at: z.string().nullish(),
			comments: z.string().nullish(),
			contact_roles: z.json().nullish(),
			created_at: z.string().nullish(),
			custom_fields: z
				.union([
					z.array(
						z.looseObject({
							category: z.string().nullish(),
							created_at: z.string().nullish(),
							data_type: z.string().nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							label_id: reference.nullish(),
							options: z.array(z.json()).nullish(),
							updated_at: z.string().nullish(),
							value: scalar.nullish(),
						}),
					),
					z.looseObject({
						category: z.string().nullish(),
						created_at: z.string().nullish(),
						data_type: z.string().nullish(),
						key: z.string().nullish(),
						label: z.string().nullish(),
						label_id: reference.nullish(),
						options: z.array(z.json()).nullish(),
						updated_at: z.string().nullish(),
						value: scalar.nullish(),
					}),
				])
				.nullish(),
			due_at: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			process_type: z
				.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			process_type_id: reference.nullish(),
			properties: z
				.union([
					z.array(
						z.looseObject({
							address: z.string().nullish(),
							city: z.string().nullish(),
							created_at: z.string().nullish(),
							custom_fields: z
								.union([
									z.array(
										z.looseObject({
											category: z.string().nullish(),
											created_at: z.string().nullish(),
											data_type: z.string().nullish(),
											key: z.string().nullish(),
											label: z.string().nullish(),
											label_id: reference.nullish(),
											options: z.array(z.json()).nullish(),
											updated_at: z.string().nullish(),
											value: scalar.nullish(),
										}),
									),
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								])
								.nullish(),
							full_address: z
								.looseObject({
									country: scalar.nullish(),
									created_at: z.string().nullish(),
									full_address: z.string().nullish(),
									id: reference.nullish(),
									line_1: z.string().nullish(),
									line_2: z.string().nullish(),
									line_3: z.string().nullish(),
									line_4: z.string().nullish(),
									locality: z.string().nullish(),
									postal_code: z.string().nullish(),
									region: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							id: reference.nullish(),
							link: z.string().nullish(),
							property_groups: z
								.union([
									z.array(
										z.looseObject({
											created_at: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
											updated_at: z.string().nullish(),
										}),
									),
									z.looseObject({
										created_at: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										updated_at: z.string().nullish(),
									}),
								])
								.nullish(),
							property_type: z.string().nullish(),
							state: z.string().nullish(),
							tags: z.array(z.json()).nullish(),
							unit: z
								.looseObject({
									amount_receivable: scalar.nullish(),
									created_at: z.string().nullish(),
									current_lease_move_in: scalar.nullish(),
									current_lease_move_out: scalar.nullish(),
									current_rent: scalar.nullish(),
									custom_fields: z.json().nullish(),
									delinquent_rent: scalar.nullish(),
									estimated_rent: scalar.nullish(),
									future_lease_move_in: z.string().nullish(),
									future_lease_move_out: z.string().nullish(),
									id: reference.nullish(),
									lease_end_date: z.string().nullish(),
									lease_start_date: z.string().nullish(),
									market_rent: scalar.nullish(),
									num_bathrooms: scalar.nullish(),
									num_bedrooms: scalar.nullish(),
									occupancy: scalar.nullish(),
									square_feet: scalar.nullish(),
									unit_number: scalar.nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							unit_count: scalar.nullish(),
							updated_at: z.string().nullish(),
							zip_code: z.string().nullish(),
						}),
					),
					z.looseObject({
						address: z.string().nullish(),
						city: z.string().nullish(),
						created_at: z.string().nullish(),
						custom_fields: z
							.union([
								z.array(
									z.looseObject({
										category: z.string().nullish(),
										created_at: z.string().nullish(),
										data_type: z.string().nullish(),
										key: z.string().nullish(),
										label: z.string().nullish(),
										label_id: reference.nullish(),
										options: z.array(z.json()).nullish(),
										updated_at: z.string().nullish(),
										value: scalar.nullish(),
									}),
								),
								z.looseObject({
									category: z.string().nullish(),
									created_at: z.string().nullish(),
									data_type: z.string().nullish(),
									key: z.string().nullish(),
									label: z.string().nullish(),
									label_id: reference.nullish(),
									options: z.array(z.json()).nullish(),
									updated_at: z.string().nullish(),
									value: scalar.nullish(),
								}),
							])
							.nullish(),
						full_address: z
							.looseObject({
								country: scalar.nullish(),
								created_at: z.string().nullish(),
								full_address: z.string().nullish(),
								id: reference.nullish(),
								line_1: z.string().nullish(),
								line_2: z.string().nullish(),
								line_3: z.string().nullish(),
								line_4: z.string().nullish(),
								locality: z.string().nullish(),
								postal_code: z.string().nullish(),
								region: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						id: reference.nullish(),
						link: z.string().nullish(),
						property_groups: z
							.union([
								z.array(
									z.looseObject({
										created_at: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										updated_at: z.string().nullish(),
									}),
								),
								z.looseObject({
									created_at: z.string().nullish(),
									id: reference.nullish(),
									name: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							])
							.nullish(),
						property_type: z.string().nullish(),
						state: z.string().nullish(),
						tags: z.array(z.json()).nullish(),
						unit: z
							.looseObject({
								amount_receivable: scalar.nullish(),
								created_at: z.string().nullish(),
								current_lease_move_in: scalar.nullish(),
								current_lease_move_out: scalar.nullish(),
								current_rent: scalar.nullish(),
								custom_fields: z.json().nullish(),
								delinquent_rent: scalar.nullish(),
								estimated_rent: scalar.nullish(),
								future_lease_move_in: z.string().nullish(),
								future_lease_move_out: z.string().nullish(),
								id: reference.nullish(),
								lease_end_date: z.string().nullish(),
								lease_start_date: z.string().nullish(),
								market_rent: scalar.nullish(),
								num_bathrooms: scalar.nullish(),
								num_bedrooms: scalar.nullish(),
								occupancy: scalar.nullish(),
								square_feet: scalar.nullish(),
								unit_number: scalar.nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						unit_count: scalar.nullish(),
						updated_at: z.string().nullish(),
						zip_code: z.string().nullish(),
					}),
				])
				.nullish(),
			stage: z
				.looseObject({
					created_at: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			tags: z.array(z.json()).nullish(),
			time_to_close: numeric.nullish(),
			updated_at: z.string().nullish(),
			user: z
				.looseObject({
					created_at: z.string().nullish(),
					email: z.string().nullish(),
					id: reference.nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	updated_at: z.string().nullish(),
	user: z
		.looseObject({
			created_at: z.string().nullish(),
			email: z.string().nullish(),
			id: reference.nullish(),
			link: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const tasksListOutput = listOf(
	z.looseObject({
		assignee: outUser.nullish(),
		auto_send: z.boolean().nullish(),
		auto_send_error: z.string().nullish(),
		completed_at: z.string().nullish(),
		created_at: z.string().nullish(),
		deal: outDeal.nullish(),
		description: z.string().nullish(),
		due_at: z.string().nullish(),
		id: reference.nullish(),
		kind: scalar.nullish(),
		process: outProcess.nullish(),
		remind_at: z.string().nullish(),
		skipped: z.boolean().nullish(),
		step: outStep.nullish(),
		updated_at: z.string().nullish(),
	}),
);
const customFieldsListOutput = listOf(
	z.looseObject({
		category: z.string().nullish(),
		created_at: z.string().nullish(),
		data_type: z.string().nullish(),
		key: z.string().nullish(),
		label: z.string().nullish(),
		label_id: reference.nullish(),
		options: z.array(z.json()).nullish(),
		updated_at: z.string().nullish(),
		value: scalar.nullish(),
	}),
);
const customFieldsCreateOutput = z.looseObject({
	category: z.string().nullish(),
	created_at: z.string().nullish(),
	data_type: z.string().nullish(),
	key: z.string().nullish(),
	label: z.string().nullish(),
	label_id: reference.nullish(),
	options: z.array(z.json()).nullish(),
	updated_at: z.string().nullish(),
	value: scalar.nullish(),
});
const reportsDealAgingOutput = listOf(
	z.looseObject({
		'0-7 days': numeric.nullish(),
		'31-90 days': numeric.nullish(),
		'8-30 days': numeric.nullish(),
		'91-365 days': numeric.nullish(),
		id: reference.nullish(),
		name: z.string().nullish(),
		never: scalar.nullish(),
		older: numeric.nullish(),
		total: scalar.nullish(),
	}),
);
const reportsDealCostOutput = listOf(
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		total: scalar.nullish(),
	}),
);
const reportsDealCostByMonthOutput = listOf(
	z.looseObject({
		apr: z.string().nullish(),
		aug: z.string().nullish(),
		dec: z.string().nullish(),
		feb: z.string().nullish(),
		id: reference.nullish(),
		jan: z.string().nullish(),
		jul: z.string().nullish(),
		jun: z.string().nullish(),
		mar: z.string().nullish(),
		may: z.string().nullish(),
		name: z.string().nullish(),
		nov: z.string().nullish(),
		oct: z.string().nullish(),
		sep: z.string().nullish(),
	}),
);
const reportsDealPersistenceOutput = listOf(
	z.looseObject({
		'1-2': numeric.nullish(),
		'11-20': numeric.nullish(),
		'21+': numeric.nullish(),
		'3-5': numeric.nullish(),
		'6-10': numeric.nullish(),
		id: reference.nullish(),
		name: z.string().nullish(),
		no: numeric.nullish(),
		total: scalar.nullish(),
	}),
);
const reportsDealStatusOutput = listOf(
	z.looseObject({
		active: numeric.nullish(),
		id: reference.nullish(),
		invalid: numeric.nullish(),
		lost: numeric.nullish(),
		name: z.string().nullish(),
		passive: numeric.nullish(),
		total: scalar.nullish(),
		won: numeric.nullish(),
	}),
);
const reportsDealTimeToCloseOutput = listOf(
	z.looseObject({
		'1-7 days': numeric.nullish(),
		'30-90 days': numeric.nullish(),
		'7-30 days': numeric.nullish(),
		'90-180 days': numeric.nullish(),
		id: reference.nullish(),
		longer: numeric.nullish(),
		name: z.string().nullish(),
		never: scalar.nullish(),
		total: scalar.nullish(),
	}),
);
const reportsDealTimeToContactOutput = listOf(
	z.looseObject({
		'0-3 minutes': numeric.nullish(),
		'1-3 hours': numeric.nullish(),
		'15 min - 1 hr': numeric.nullish(),
		'3-15 minutes': numeric.nullish(),
		id: reference.nullish(),
		longer: numeric.nullish(),
		name: z.string().nullish(),
		never: scalar.nullish(),
		total: scalar.nullish(),
	}),
);
const webhookSubscriptionsListOutput = listOf(
	z.looseObject({
		created_at: z.string().nullish(),
		event_name: z.string().nullish(),
		id: reference.nullish(),
		target_url: z.string().nullish(),
		updated_at: z.string().nullish(),
		version: scalar.nullish(),
	}),
);
const webhookSubscriptionsGetOutput = z.looseObject({
	created_at: z.string().nullish(),
	event_name: z.string().nullish(),
	id: reference.nullish(),
	target_url: z.string().nullish(),
	updated_at: z.string().nullish(),
	version: scalar.nullish(),
});
const webhookSubscriptionsCreateOutput = z.looseObject({
	created_at: z.string().nullish(),
	event_name: z.string().nullish(),
	id: reference.nullish(),
	target_url: z.string().nullish(),
	updated_at: z.string().nullish(),
	version: scalar.nullish(),
});
const webhookSubscriptionsUpdateOutput = z.looseObject({
	created_at: z.string().nullish(),
	event_name: z.string().nullish(),
	id: reference.nullish(),
	target_url: z.string().nullish(),
	updated_at: z.string().nullish(),
	version: scalar.nullish(),
});
const webhookSubscriptionsDeleteOutput = z.looseObject({
	created_at: z.string().nullish(),
	event_name: z.string().nullish(),
	id: reference.nullish(),
	target_url: z.string().nullish(),
	updated_at: z.string().nullish(),
	version: scalar.nullish(),
});
export const leadsimpleEndpointOutputSchemas: {
	'account.get': typeof accountGetOutput;
	'account.getUser': typeof accountGetUserOutput;
	'accounts.list': typeof accountsListOutput;
	'accounts.get': typeof accountsGetOutput;
	'users.list': typeof usersListOutput;
	'deals.list': typeof dealsListOutput;
	'deals.get': typeof dealsGetOutput;
	'deals.create': typeof dealsCreateOutput;
	'deals.createWithTextConsent': typeof dealsCreateWithTextConsentOutput;
	'deals.update': typeof dealsUpdateOutput;
	'deals.move': typeof dealsMoveOutput;
	'deals.listStageChanges': typeof dealsListStageChangesOutput;
	'deals.listAllStageChanges': typeof dealsListAllStageChangesOutput;
	'contacts.list': typeof contactsListOutput;
	'contacts.create': typeof contactsCreateOutput;
	'contacts.update': typeof contactsUpdateOutput;
	'pipelines.list': typeof pipelinesListOutput;
	'pipelines.get': typeof pipelinesGetOutput;
	'pipelines.listDeals': typeof pipelinesListDealsOutput;
	'pipelines.listStages': typeof pipelinesListStagesOutput;
	'pipelines.getStage': typeof pipelinesGetStageOutput;
	'pipelines.listSteps': typeof pipelinesListStepsOutput;
	'pipelines.listSources': typeof pipelinesListSourcesOutput;
	'pipelines.listCustomFields': typeof pipelinesListCustomFieldsOutput;
	'pipelines.listUsers': typeof pipelinesListUsersOutput;
	'processTypes.list': typeof processTypesListOutput;
	'processTypes.get': typeof processTypesGetOutput;
	'processTypes.listProcesses': typeof processTypesListProcessesOutput;
	'processTypes.listStages': typeof processTypesListStagesOutput;
	'processTypes.getStage': typeof processTypesGetStageOutput;
	'processTypes.listSteps': typeof processTypesListStepsOutput;
	'processTypes.listAssigneeRoles': typeof processTypesListAssigneeRolesOutput;
	'processTypes.listContactRoles': typeof processTypesListContactRolesOutput;
	'processTypes.listCustomFields': typeof processTypesListCustomFieldsOutput;
	'processTypes.listUsers': typeof processTypesListUsersOutput;
	'processes.list': typeof processesListOutput;
	'processes.get': typeof processesGetOutput;
	'processes.create': typeof processesCreateOutput;
	'processes.update': typeof processesUpdateOutput;
	'processes.move': typeof processesMoveOutput;
	'properties.list': typeof propertiesListOutput;
	'properties.get': typeof propertiesGetOutput;
	'properties.update': typeof propertiesUpdateOutput;
	'properties.listUnits': typeof propertiesListUnitsOutput;
	'properties.updateUnit': typeof propertiesUpdateUnitOutput;
	'propertyGroups.list': typeof propertyGroupsListOutput;
	'conversations.list': typeof conversationsListOutput;
	'conversations.listTags': typeof conversationsListTagsOutput;
	'conversations.update': typeof conversationsUpdateOutput;
	'conversations.tag': typeof conversationsTagOutput;
	'calls.list': typeof callsListOutput;
	'calls.log': typeof callsLogOutput;
	'calls.update': typeof callsUpdateOutput;
	'textMessages.list': typeof textMessagesListOutput;
	'textMessages.get': typeof textMessagesGetOutput;
	'textMessages.create': typeof textMessagesCreateOutput;
	'textMessages.update': typeof textMessagesUpdateOutput;
	'notes.create': typeof notesCreateOutput;
	'tasks.list': typeof tasksListOutput;
	'customFields.list': typeof customFieldsListOutput;
	'customFields.create': typeof customFieldsCreateOutput;
	'reports.dealAging': typeof reportsDealAgingOutput;
	'reports.dealCost': typeof reportsDealCostOutput;
	'reports.dealCostByMonth': typeof reportsDealCostByMonthOutput;
	'reports.dealPersistence': typeof reportsDealPersistenceOutput;
	'reports.dealStatus': typeof reportsDealStatusOutput;
	'reports.dealTimeToClose': typeof reportsDealTimeToCloseOutput;
	'reports.dealTimeToContact': typeof reportsDealTimeToContactOutput;
	'webhookSubscriptions.list': typeof webhookSubscriptionsListOutput;
	'webhookSubscriptions.get': typeof webhookSubscriptionsGetOutput;
	'webhookSubscriptions.create': typeof webhookSubscriptionsCreateOutput;
	'webhookSubscriptions.update': typeof webhookSubscriptionsUpdateOutput;
	'webhookSubscriptions.delete': typeof webhookSubscriptionsDeleteOutput;
} = {
	'account.get': accountGetOutput,
	'account.getUser': accountGetUserOutput,
	'accounts.list': accountsListOutput,
	'accounts.get': accountsGetOutput,
	'users.list': usersListOutput,
	'deals.list': dealsListOutput,
	'deals.get': dealsGetOutput,
	'deals.create': dealsCreateOutput,
	'deals.createWithTextConsent': dealsCreateWithTextConsentOutput,
	'deals.update': dealsUpdateOutput,
	'deals.move': dealsMoveOutput,
	'deals.listStageChanges': dealsListStageChangesOutput,
	'deals.listAllStageChanges': dealsListAllStageChangesOutput,
	'contacts.list': contactsListOutput,
	'contacts.create': contactsCreateOutput,
	'contacts.update': contactsUpdateOutput,
	'pipelines.list': pipelinesListOutput,
	'pipelines.get': pipelinesGetOutput,
	'pipelines.listDeals': pipelinesListDealsOutput,
	'pipelines.listStages': pipelinesListStagesOutput,
	'pipelines.getStage': pipelinesGetStageOutput,
	'pipelines.listSteps': pipelinesListStepsOutput,
	'pipelines.listSources': pipelinesListSourcesOutput,
	'pipelines.listCustomFields': pipelinesListCustomFieldsOutput,
	'pipelines.listUsers': pipelinesListUsersOutput,
	'processTypes.list': processTypesListOutput,
	'processTypes.get': processTypesGetOutput,
	'processTypes.listProcesses': processTypesListProcessesOutput,
	'processTypes.listStages': processTypesListStagesOutput,
	'processTypes.getStage': processTypesGetStageOutput,
	'processTypes.listSteps': processTypesListStepsOutput,
	'processTypes.listAssigneeRoles': processTypesListAssigneeRolesOutput,
	'processTypes.listContactRoles': processTypesListContactRolesOutput,
	'processTypes.listCustomFields': processTypesListCustomFieldsOutput,
	'processTypes.listUsers': processTypesListUsersOutput,
	'processes.list': processesListOutput,
	'processes.get': processesGetOutput,
	'processes.create': processesCreateOutput,
	'processes.update': processesUpdateOutput,
	'processes.move': processesMoveOutput,
	'properties.list': propertiesListOutput,
	'properties.get': propertiesGetOutput,
	'properties.update': propertiesUpdateOutput,
	'properties.listUnits': propertiesListUnitsOutput,
	'properties.updateUnit': propertiesUpdateUnitOutput,
	'propertyGroups.list': propertyGroupsListOutput,
	'conversations.list': conversationsListOutput,
	'conversations.listTags': conversationsListTagsOutput,
	'conversations.update': conversationsUpdateOutput,
	'conversations.tag': conversationsTagOutput,
	'calls.list': callsListOutput,
	'calls.log': callsLogOutput,
	'calls.update': callsUpdateOutput,
	'textMessages.list': textMessagesListOutput,
	'textMessages.get': textMessagesGetOutput,
	'textMessages.create': textMessagesCreateOutput,
	'textMessages.update': textMessagesUpdateOutput,
	'notes.create': notesCreateOutput,
	'tasks.list': tasksListOutput,
	'customFields.list': customFieldsListOutput,
	'customFields.create': customFieldsCreateOutput,
	'reports.dealAging': reportsDealAgingOutput,
	'reports.dealCost': reportsDealCostOutput,
	'reports.dealCostByMonth': reportsDealCostByMonthOutput,
	'reports.dealPersistence': reportsDealPersistenceOutput,
	'reports.dealStatus': reportsDealStatusOutput,
	'reports.dealTimeToClose': reportsDealTimeToCloseOutput,
	'reports.dealTimeToContact': reportsDealTimeToContactOutput,
	'webhookSubscriptions.list': webhookSubscriptionsListOutput,
	'webhookSubscriptions.get': webhookSubscriptionsGetOutput,
	'webhookSubscriptions.create': webhookSubscriptionsCreateOutput,
	'webhookSubscriptions.update': webhookSubscriptionsUpdateOutput,
	'webhookSubscriptions.delete': webhookSubscriptionsDeleteOutput,
};
