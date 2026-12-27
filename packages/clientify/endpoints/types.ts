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
// A record inside a record inside a record. Its own operation has all of it.
const linked = z.looseObject({ id: reference.nullish() });
const fields = z.array(z.string().regex(/^\w+$/)).min(1);
const page = z.number().int().min(1).optional().describe('Which page, from 1.');
const pageSize = z
	.number()
	.int()
	.min(1)
	.max(250)
	.optional()
	.describe(
		'How many on a page. Clientify takes 25 when you leave it out and 250 at most.',
	);
const timeZone = z
	.string()
	.regex(/^\w+(\/[\w+-]+){0,2}$/)
	.optional()
	.describe(
		'Zone of the times in the request and the reply, such as Europe/Madrid. Without it Clientify uses the zone of the user. It ignores a name it does not know.',
	);
const decimal = z
	.string()
	.regex(/^-?\d+(\.\d+)?$/)
	.describe('A number as text, such as 1450.00.');
const from = z
	.union([day, moment])
	.optional()
	.describe('At or after this day or time. A day alone means the whole day.');
const until = z
	.union([day, moment])
	.optional()
	.describe('At or before this day or time. A day alone means the whole day.');
const recordId = z.number().int().positive();
const customValues = z
	.array(
		z.strictObject({
			field: z
				.string()
				.min(1)
				.describe(
					'Name of the field from customFields.list. Clientify ignores a name it does not know.',
				),
			value: z.string(),
		}),
	)
	.min(1);
// The reference names no fields for these replies, so what comes back is passed on.
const openReply = z
	.union([z.array(z.json()), z.looseObject({}), z.string(), z.literal(true)])
	.nullable();
const outContactEmail = z.looseObject({
	id: reference.nullish(),
	type: numeric.nullish(),
	email: z.string().nullish(),
	is_hard_bounce: z.boolean().nullish(),
	double_optin: z.boolean().nullish(),
});
const outContactPhone = z.looseObject({
	id: reference.nullish(),
	type: numeric.nullish(),
	phone: z.string().nullish(),
	whatsapp: z.boolean().nullish(),
	is_hard_bounce: z.boolean().nullish(),
});
const outContactAddress = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	type: numeric.nullish(),
	street: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	country: z.string().nullish(),
	postal_code: z.string().nullish(),
	city_lat: numeric.nullish(),
	city_long: numeric.nullish(),
	address_lat: numeric.nullish(),
	address_long: numeric.nullish(),
});
const outCustomFieldValue = z.looseObject({
	id: reference.nullish(),
	field_id: reference.nullish(),
	field: z.string().nullish(),
	value: z.string().nullish(),
	field_type: z.string().nullish(),
	field_type_display: z.string().nullish(),
	money: z.string().nullish(),
});
const outContactWebsite = z.looseObject({
	id: reference.nullish(),
	type: numeric.nullish(),
	website: z.string().nullish(),
});
const outContactDynamic = z.looseObject({
	id: reference.nullish(),
	owner: z.string().nullish(),
	owner_id: reference.nullish(),
	owner_name: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	full_name: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	status: z.string().nullish(),
	title: z.string().nullish(),
	company_id: reference.nullish(),
	company: z.string().nullish(),
	company_name: z.string().nullish(),
	contact_type: z.string().nullish(),
	contact_source: z.string().nullish(),
	analytics_source: z.string().nullish(),
	gclid: z.string().nullish(),
	fbclid: z.string().nullish(),
	emails: z.array(outContactEmail).nullish(),
	phones: z.array(outContactPhone).nullish(),
	addresses: z.array(outContactAddress).nullish(),
	picture_url: z.string().nullish(),
	custom_fields: z.array(outCustomFieldValue).nullish(),
	other_companies: z.string().nullish(),
	tags: z.string().nullish(),
	description: z.string().nullish(),
	remarks: z.string().nullish(),
	summary: z.string().nullish(),
	message: z.string().nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
	last_contact: z.string().nullish(),
	gdpr_accept: z.boolean().nullish(),
	websites: z.array(outContactWebsite).nullish(),
	medium: z.string().nullish(),
	channel: z.string().nullish(),
	linkedin_url: z.string().nullish(),
	birthday: z.string().nullish(),
	lead_scoring: numeric.nullish(),
	facebook_url: z.string().nullish(),
	twitter_url: z.string().nullish(),
	instagram_url: z.string().nullish(),
	taxpayer_identification_number: z.string().nullish(),
	unsubscribed: z.boolean().nullish(),
	reason_unsubscribed: z.string().nullish(),
	gdpr_acceptance_date: z.string().nullish(),
	country: z.string().nullish(),
	utm_campaign: z.string().nullish(),
	utm_content: z.string().nullish(),
	utm_medium: z.string().nullish(),
	utm_source: z.string().nullish(),
	utm_term: z.string().nullish(),
	contact_sector: z.string().nullish(),
	tags_color: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				tag: z.string().nullish(),
				color: z.string().nullish(),
			}),
		)
		.nullish(),
	last_seen: z.string().nullish(),
	unsubscribed_whatsapp: z.boolean().nullish(),
	timezone: z.string().nullish(),
	referrer: z.string().nullish(),
	facebookads_detail_info: z.record(z.string(), z.json()).nullish(),
	gdpr_revoke_date: z.string().nullish(),
	local_time: z.string().nullish(),
	whatsapp_id: reference.nullish(),
	tiktok_username: z.string().nullish(),
	address_country: z.string().nullish(),
	address_city: z.string().nullish(),
	tag_added_at: z.string().nullish(),
});
const outCallSerializerV2 = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	comment: z.string().nullish(),
	outcome: z.string().nullish(),
	call_date: z.string().nullish(),
	call_time: z.string().nullish(),
	user_phone: z.string().nullish(),
	duration: z.string().nullish(),
	transcription_status: z.string().nullish(),
	transcription_assemblyai_id: reference.nullish(),
	transcription_completed_at: z.string().nullish(),
	transcription_summary: z.string().nullish(),
	transcription_error: z.string().nullish(),
});
const outNote = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	comment: z.string().nullish(),
	parent_note: numeric.nullish(),
});
const outContactTypePublicV2 = z.looseObject({
	name: z.string().nullish(),
	id: reference.nullish(),
});
const outContactSourcePublicV2 = z.looseObject({
	name: z.string().nullish(),
	id: reference.nullish(),
});
const outAttachmentPublicV2 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	link: z.string().nullish(),
	size: numeric.nullish(),
	icon: z.string().nullish(),
	thumbnail: z.string().nullish(),
	owner: numeric.nullish(),
	owner_name: z.string().nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
});
const outAutomationPublicV2 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	workflow: z.boolean().nullish(),
	is_default: z.boolean().nullish(),
	event: z.boolean().nullish(),
	event_date: z.string().nullish(),
	event_type: z.string().nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
});
const outInboxPhoneNumberBase = z.looseObject({
	id: reference.nullish(),
	phone: z.string().nullish(),
	contact: z
		.looseObject({
			id: reference.nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			picture_url: z.string().nullish(),
			company_id: reference.nullish(),
			company_name: z.string().nullish(),
		})
		.nullish(),
});
const outTag = z.looseObject({
	name: z.string().nullish(),
	id: reference.nullish(),
	color: z.string().nullish(),
});
const outOtherCompanies = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	company: numeric.nullish(),
	company_name: z.string().nullish(),
});
const outDealProduct = z.looseObject({
	id: reference.nullish(),
	product_id: reference.nullish(),
	quantity: numeric.nullish(),
	price: z.string().nullish(),
	description: z.string().nullish(),
	name: z.string().nullish(),
	currency: z.string().nullish(),
	picture: z.string().nullish(),
	discount: numeric.nullish(),
	discount_type: z.string().nullish(),
	discounted_price: z.string().nullish(),
});
const outDealDynamic = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	owner_id: reference.nullish(),
	owner: z.string().nullish(),
	owner_name: z.string().nullish(),
	name: z.string().nullish(),
	amount: z.string().nullish(),
	currency: z.string().nullish(),
	contact_id: reference.nullish(),
	contact: z.string().nullish(),
	contact_name: z.string().nullish(),
	contact_email: z.string().nullish(),
	contact_phone: z.string().nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
	expected_closed_date: z.string().nullish(),
	actual_closed_date: z.string().nullish(),
	company_id: reference.nullish(),
	company: z.string().nullish(),
	company_name: z.string().nullish(),
	source: numeric.nullish(),
	deal_source_id: reference.nullish(),
	deal_source: z.string().nullish(),
	status: numeric.nullish(),
	stages_duration: z
		.array(
			z.looseObject({
				stage_id: reference.nullish(),
				stage_name: z.string().nullish(),
				stage_position: numeric.nullish(),
				stage_duration: z
					.looseObject({
						days: numeric.nullish(),
						hours: numeric.nullish(),
						minutes: numeric.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	status_desc: z.string().nullish(),
	probability: numeric.nullish(),
	probability_desc: z.string().nullish(),
	pipeline_stage_id: reference.nullish(),
	pipeline_stage_desc: z.string().nullish(),
	pipeline_id: reference.nullish(),
	pipeline_desc: z.string().nullish(),
	tags: z.string().nullish(),
	tags_color: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				tag: z.string().nullish(),
				color: z.string().nullish(),
			}),
		)
		.nullish(),
	remarks: z.string().nullish(),
	custom_fields: z.array(outCustomFieldValue).nullish(),
	products: z.array(outDealProduct).nullish(),
	lost_reason: z.string().nullish(),
	won_deal_reason: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	relevant_closed_date: z.string().nullish(),
	amount_currency: z.string().nullish(),
	budget: z.string().nullish(),
	creation_source: z.string().nullish(),
	recurrence_frequency: z.string().nullish(),
	recurrence_interval: numeric.nullish(),
});
const outTaskDynamic = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	owner: z.string().nullish(),
	owner_name: z.string().nullish(),
	owner_id: reference.nullish(),
	assigned_to: z.string().nullish(),
	assigned_to_name: z.string().nullish(),
	assigned_to_id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	remarks: z.string().nullish(),
	due_date: z.string().nullish(),
	start_datetime: z.string().nullish(),
	end_datetime: z.string().nullish(),
	duration: numeric.nullish(),
	type: numeric.nullish(),
	status: numeric.nullish(),
	status_desc: z.string().nullish(),
	deals: z.array(z.string()).nullish(),
	task_type: z.string().nullish(),
	type_desc: z.string().nullish(),
	task_stage: z.string().nullish(),
	related_companies: z.array(z.string()).nullish(),
	related_companies_names: z.string().nullish(),
	additional_option: z.string().nullish(),
	location: z.string().nullish(),
	guest_users: z.array(z.string()).nullish(),
	guest_users_ids: reference.nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
	related_contacts: z.array(z.string()).nullish(),
	related_contacts_names: z.string().nullish(),
	priority: numeric.nullish(),
	recurring_type: numeric.nullish(),
	recurring_end_date: z.string().nullish(),
	recurring_interval: numeric.nullish(),
	tags: z.array(z.string()).nullish(),
	activity_type: numeric.nullish(),
	url_meeting: z.string().nullish(),
	related_contacts_data: z.string().nullish(),
	assigned_to_picture: z.string().nullish(),
	related_companies_data: z.string().nullish(),
	related_deals_data: z.string().nullish(),
	parent_task_id: reference.nullish(),
	colors: z.string().nullish(),
	recurring_days_of_week: z.string().nullish(),
	recurring_days_of_month: z.string().nullish(),
	recurring_days_of_year: z.string().nullish(),
	number_of_repetitions: numeric.nullish(),
	outcome: z.string().nullish(),
	meeting_goal: numeric.nullish(),
	is_holiday: z.boolean().nullish(),
	owner_picture: z.string().nullish(),
	not_busy: z.boolean().nullish(),
	all_day: z.boolean().nullish(),
	microsoft_ical_uid: z.string().nullish(),
});
const outCompanyEmail = z.looseObject({
	id: reference.nullish(),
	email: z.string().nullish(),
});
const outCompanyPhone = z.looseObject({
	id: reference.nullish(),
	phone: z.string().nullish(),
});
const outCompanyWebsite = z.looseObject({
	id: reference.nullish(),
	website: z.string().nullish(),
});
const outCompanyAddress = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	type: numeric.nullish(),
	street: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	country: z.string().nullish(),
	postal_code: z.string().nullish(),
	city_lat: numeric.nullish(),
	city_long: numeric.nullish(),
	address_lat: numeric.nullish(),
	address_long: numeric.nullish(),
});
const outCompanyDynamic = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	company_sector: z.string().nullish(),
	business_name: z.string().nullish(),
	taxpayer_identification_number: z.string().nullish(),
	fax: z.string().nullish(),
	number_of_employees: numeric.nullish(),
	number_of_employees_desc: z.string().nullish(),
	owner: z.string().nullish(),
	owner_name: z.string().nullish(),
	who_can_view: numeric.nullish(),
	emails: z.array(outCompanyEmail).nullish(),
	phones: z.array(outCompanyPhone).nullish(),
	websites: z.array(outCompanyWebsite).nullish(),
	addresses: z.array(outCompanyAddress).nullish(),
	custom_fields: z.array(outCustomFieldValue).nullish(),
	picture_url: z.string().nullish(),
	facebook_url: z.string().nullish(),
	linkedin_url: z.string().nullish(),
	twitter_url: z.string().nullish(),
	private: z.boolean().nullish(),
	last_interaction: z.string().nullish(),
	founded: z.string().nullish(),
	annual_revenue: z.string().nullish(),
	description: z.string().nullish(),
	remarks: z.string().nullish(),
	tags: z.string().nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
	youtube_url: z.string().nullish(),
	instagram_url: z.string().nullish(),
	tags_color: z.string().nullish(),
	industry: z.string().nullish(),
	creation_source: z.string().nullish(),
});
const outCompanyDynamicSerializerSub = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	number_of_employees: numeric.nullish(),
	owner: z.string().nullish(),
	owner_name: z.string().nullish(),
});
const outTagSerializerSub = z.looseObject({
	name: z.string().nullish(),
	id: reference.nullish(),
	color: z.string().nullish(),
});
const outCompanyEmployeeContact = z.looseObject({
	id: reference.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	title: z.string().nullish(),
	picture_url: z.string().nullish(),
});
const outCompanySector = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outDealSource = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outDealLossReason = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outDealWonReason = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outCloseDeal = z.looseObject({
	id: reference.nullish(),
	value: z.string().nullish(),
	actual_closed_date: z.string().nullish(),
	amount: z.string().nullish(),
	lost_deal_reason: numeric.nullish(),
	won_deal_reason: numeric.nullish(),
	comment: z.string().nullish(),
	closing_notes: z.string().nullish(),
});
const outStageRequiredField = z.looseObject({
	id: reference.nullish(),
	field_name: z.string().nullish(),
	custom_field_detail: z.string().nullish(),
});
const outDealPipelineStage = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	pipeline: z.string().nullish(),
	pipeline_desc: z.string().nullish(),
	name: z.string().nullish(),
	position: numeric.nullish(),
	probability: numeric.nullish(),
	pipeline_id: reference.nullish(),
	stage_required_fields: z.array(outStageRequiredField).nullish(),
});
const outDealPipeline = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	user_company: z.string().nullish(),
	name: z.string().nullish(),
	stages: z.array(outDealPipelineStage).nullish(),
	is_default: z.boolean().nullish(),
	user_default: z.boolean().nullish(),
	who_can_view: numeric.nullish(),
	authorized_users: z.array(z.string()).nullish(),
	authorized_roles: z.array(z.string()).nullish(),
	authorized_workgroup: z.string().nullish(),
});
const outBudgetProduct = z.looseObject({
	id: reference.nullish(),
	product: numeric.nullish(),
	item: z.string().nullish(),
	name: z.string().nullish(),
	quantity: z.string().nullish(),
	unit_price: z.string().nullish(),
	discount_percentage: z.string().nullish(),
	discount_amount: z.string().nullish(),
	taxes: z.array(numeric).nullish(),
	description: z.string().nullish(),
	tax: z.string().nullish(),
	tax_hidden: z.boolean().nullish(),
	product_logo: z.string().nullish(),
	picture_url: z.string().nullish(),
	payment: z.string().nullish(),
	payment_period: z.string().nullish(),
	term_length: z.string().nullish(),
	sku: z.string().nullish(),
	hide_price: z.boolean().nullish(),
});
const outBudgetDynamic = z.looseObject({
	id: reference.nullish(),
	owner: numeric.nullish(),
	owner_name: z.string().nullish(),
	budget_number: numeric.nullish(),
	name: z.string().nullish(),
	created: z.string().nullish(),
	status: z.string().nullish(),
	expiration_date: z.string().nullish(),
	url: z.string().nullish(),
	preview_url: z.string().nullish(),
	pdf_url: z.string().nullish(),
	contact: z.string().nullish(),
	company: z.string().nullish(),
	deal: z.string().nullish(),
	comments: z.string().nullish(),
	purchase_terms: z.string().nullish(),
	details: z.string().nullish(),
	note: z.string().nullish(),
	items: z.array(outBudgetProduct).nullish(),
	budget_taxes: z.array(numeric).nullish(),
	budget_code: z.string().nullish(),
	currency: z.string().nullish(),
	amount: z.string().nullish(),
	products_picture: z.boolean().nullish(),
	products_description: z.boolean().nullish(),
	owner_email: z.string().nullish(),
	business_name: z.string().nullish(),
	trade_name: z.string().nullish(),
	tax_id: reference.nullish(),
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	country: z.string().nullish(),
	postal_code: z.string().nullish(),
	phone: z.string().nullish(),
	email: z.string().nullish(),
	website: z.string().nullish(),
	template_name: z.string().nullish(),
	template_id: reference.nullish(),
	payment_type: z.string().nullish(),
	business_profile_id: reference.nullish(),
	show_purchase_terms: z.boolean().nullish(),
	global_discount_percentage: z.string().nullish(),
	global_discount_amount: z.string().nullish(),
	allow_response_after_expiry: z.boolean().nullish(),
	owner_id: reference.nullish(),
	business_profile: z.string().nullish(),
});
const outTaskCtf2Dynamic = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	owner: z.string().nullish(),
	owner_name: z.string().nullish(),
	owner_id: reference.nullish(),
	assigned_to: z.string().nullish(),
	assigned_to_name: z.string().nullish(),
	assigned_to_id: reference.nullish(),
	assigned_to_picture: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	remarks: z.string().nullish(),
	due_date: z.string().nullish(),
	start_datetime: z.string().nullish(),
	end_datetime: z.string().nullish(),
	duration: numeric.nullish(),
	type: numeric.nullish(),
	status: numeric.nullish(),
	status_desc: z.string().nullish(),
	deals: z.string().nullish(),
	task_type: z.string().nullish(),
	type_desc: z.string().nullish(),
	task_stage: z.string().nullish(),
	priority: numeric.nullish(),
	related_companies: z.string().nullish(),
	related_companies_names: z.string().nullish(),
	related_companies_data: z.string().nullish(),
	related_contacts: z.string().nullish(),
	related_contacts_names: z.string().nullish(),
	related_contacts_data: z.string().nullish(),
	related_deals_data: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	notes: z.string().nullish(),
	phone_number: z.string().nullish(),
	colors: z.string().nullish(),
	additional_option: z.string().nullish(),
	location: z.string().nullish(),
	guest_users: z.array(z.string()).nullish(),
	guest_users_ids: reference.nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
	completed_date: z.string().nullish(),
	activity_type: numeric.nullish(),
	parent_task: z.string().nullish(),
	parent_task_id: reference.nullish(),
	recurring_days_of_week: z.string().nullish(),
	recurring_days_of_month: z.string().nullish(),
	recurring_days_of_year: z.string().nullish(),
	recurring_type: numeric.nullish(),
	recurring_end_date: z.string().nullish(),
	recurring_interval: numeric.nullish(),
	meeting_goal: numeric.nullish(),
	url_meeting: z.string().nullish(),
	number_of_repetitions: numeric.nullish(),
	outcome: z.string().nullish(),
	is_holiday: z.boolean().nullish(),
	owner_picture: z.string().nullish(),
	not_busy: z.boolean().nullish(),
	not_send_mail: z.boolean().nullish(),
	all_day: z.boolean().nullish(),
});
const outTaskCtf2 = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	owner: z.string().nullish(),
	owner_name: z.string().nullish(),
	owner_id: reference.nullish(),
	assigned_to: z.string().nullish(),
	assigned_to_name: z.string().nullish(),
	assigned_to_id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	remarks: z.string().nullish(),
	due_date: z.string().nullish(),
	start_datetime: z.string().nullish(),
	end_datetime: z.string().nullish(),
	duration: numeric.nullish(),
	type: numeric.nullish(),
	status: numeric.nullish(),
	status_desc: z.string().nullish(),
	task_type: z.string().nullish(),
	type_desc: z.string().nullish(),
	task_stage: z.string().nullish(),
	related_companies_names: z.string().nullish(),
	additional_option: z.string().nullish(),
	location: z.string().nullish(),
	guest_users: z.array(z.string()).nullish(),
	guest_users_ids: reference.nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
	related_contacts_names: z.string().nullish(),
	completed_date: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	related_companies_data: z.string().nullish(),
	related_deals_data: z.string().nullish(),
	priority: numeric.nullish(),
	related_contacts_data: z.string().nullish(),
	phone_number: z.string().nullish(),
	activity_type: numeric.nullish(),
	parent_task_id: reference.nullish(),
	recurring_days_of_week: z.string().nullish(),
	recurring_days_of_month: z.string().nullish(),
	recurring_days_of_year: z.string().nullish(),
	meeting_goal: numeric.nullish(),
	number_of_repetitions: numeric.nullish(),
	outcome: z.string().nullish(),
	is_holiday: z.boolean().nullish(),
	not_busy: z.boolean().nullish(),
	not_send_mail: z.boolean().nullish(),
	url_meeting: z.string().nullish(),
	all_day: z.boolean().nullish(),
});
const outTaskType = z.looseObject({
	id: reference.nullish(),
	url: z.string().nullish(),
	icon: z.string().nullish(),
	name: z.string().nullish(),
	is_default: z.boolean().nullish(),
	include_start_end: z.boolean().nullish(),
	related_task_type: z.string().nullish(),
	active: z.boolean().nullish(),
});
const outTaskStage = z.looseObject({
	url: z.string().nullish(),
	task_type: z.string().nullish(),
	name: z.string().nullish(),
	position: numeric.nullish(),
});
const outCall = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	owner: z.string().nullish(),
	content_object: z.string().nullish(),
	contact_phone: z.string().nullish(),
	type: z.string().nullish(),
	comment: z.string().nullish(),
	outcome: z.string().nullish(),
	audio_url: z.string().nullish(),
	created: z.string().nullish(),
	call_date: z.string().nullish(),
	call_time: z.string().nullish(),
	call_datetime: z.string().nullish(),
	user_phone: z.string().nullish(),
	duration: z.string().nullish(),
	register_date: z.string().nullish(),
	content_type_model: z.string().nullish(),
	content_object_id: reference.nullish(),
	integration_id: reference.nullish(),
	transcription_status: z.string().nullish(),
	transcription_assemblyai_id: reference.nullish(),
	transcription_completed_at: z.string().nullish(),
	transcription_summary: z.string().nullish(),
	transcription_error: z.string().nullish(),
});
const outNotePublicV2 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	comment: z.string().nullish(),
	owner: numeric.nullish(),
	object_type: z.string().nullish(),
	object_id: reference.nullish(),
	created_by_system: z.boolean().nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
});
const outProductDynamic = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	created: z.string().nullish(),
	price: z.string().nullish(),
	currency: z.string().nullish(),
	owner: numeric.nullish(),
	sku: z.string().nullish(),
	modified: z.string().nullish(),
	categories: z.array(z.json()).nullish(),
	sub_categories: z.array(z.json()).nullish(),
	term_length: z.string().nullish(),
	source: z.string().nullish(),
	payment: z.string().nullish(),
	payment_period: z.string().nullish(),
	custom_fields: z.string().nullish(),
	picture_url: z.string().nullish(),
	owner_name: z.string().nullish(),
	product_url: z.string().nullish(),
	tax: z.string().nullish(),
	taxes: z.string().nullish(),
	discount_amount: z.string().nullish(),
	discount_type: z.string().nullish(),
	active: z.boolean().nullish(),
	type: z.string().nullish(),
});
const outProductCustomFieldValue = z.looseObject({
	id: reference.nullish(),
	field: z.string().nullish(),
	field_type_display: z.string().nullish(),
	value: z.string().nullish(),
});
const outProductCategoryDynamic = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	parent: numeric.nullish(),
});
const outItem = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	category: z.string().nullish(),
	sku: z.string().nullish(),
	image_url: z.string().nullish(),
	item_url: z.string().nullish(),
	price: numeric.nullish(),
	quantity: numeric.nullish(),
	discount: numeric.nullish(),
});
const outOrderSerializer2DynamicCft2 = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	company: z.string().nullish(),
	contact: z.string().nullish(),
	status: z.string().nullish(),
	order_date: z.string().nullish(),
	abandoned_date: z.string().nullish(),
	cart_id: reference.nullish(),
	order_id: reference.nullish(),
	visitor_key: z.string().nullish(),
	ecommerce: z.string().nullish(),
	shop_name: z.string().nullish(),
	order_url: z.string().nullish(),
	coupon: numeric.nullish(),
	currency: z.string().nullish(),
	items: z.array(outItem).nullish(),
	order_price: z.string().nullish(),
	store: z.string().nullish(),
	coupon_tags: z.array(z.string()).nullish(),
	order_tags: z.array(z.string()).nullish(),
	contact_data: z.string().nullish(),
	deal_data: z.string().nullish(),
});
const inItemRequest = z.strictObject({
	name: z.string().max(255).optional(),
	description: z.string().max(512).nullable().optional(),
	category: z.string().max(600).optional(),
	sku: z.string().max(100).optional(),
	image_url: z.url().optional(),
	item_url: z.url().optional(),
	price: z.number().optional(),
	quantity: z.number().int().min(-2147483648).max(2147483647).optional(),
	discount: z.number().optional(),
	category_data: z.array(z.json()).optional(),
	product_id: identifier.optional(),
});
const outProposalPublicV2Product = z.looseObject({
	id: reference.nullish(),
	product_id: reference.nullish(),
	name: z.string().nullish(),
	quantity: z.string().nullish(),
	unit_price: z.string().nullish(),
	discount_percentage: z.string().nullish(),
	discount_flat: z.string().nullish(),
	package: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			is_selected: z.boolean().nullish(),
		})
		.nullish(),
});
const outProposalPublicV2 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	amount: z.string().nullish(),
	currency: z.string().nullish(),
	expiration_date: z.string().nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
	contact: z
		.record(z.string(), z.union([z.string(), numeric]).nullable())
		.nullish(),
	contact_id: reference.nullish(),
	company: z
		.record(z.string(), z.union([z.string(), numeric]).nullable())
		.nullish(),
	company_id: reference.nullish(),
	deal: z.record(z.string(), z.union([z.string(), numeric])).nullish(),
	deal_id: reference.nullish(),
	owner: numeric.nullish(),
	owner_id: reference.nullish(),
	products: z.array(outProposalPublicV2Product).nullish(),
	accepted_at: z.string().nullish(),
	paid_at: z.string().nullish(),
	rejected_at: z.string().nullish(),
});
const outSignaturePublicV2Signer = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	contact_id: reference.nullish(),
	contact: z
		.record(z.string(), z.union([z.string(), numeric]).nullable())
		.nullish(),
	company_id: reference.nullish(),
	company: z
		.record(z.string(), z.union([z.string(), numeric]).nullable())
		.nullish(),
	status: z.string().nullish(),
	signed_on_date: z.string().nullish(),
	rejected_on_date: z.string().nullish(),
	reason_rejection: z.string().nullish(),
});
const outSignaturePublicV2 = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	status: z.string().nullish(),
	status_display: z.string().nullish(),
	created: z.string().nullish(),
	total_signers: numeric.nullish(),
	completed_signers: numeric.nullish(),
	owner: z.record(z.string(), z.union([z.string(), numeric])).nullish(),
	signature_deadline: z.string().nullish(),
	date_all_signed: z.string().nullish(),
	rejected_on_date: z.string().nullish(),
	signers: z.array(outSignaturePublicV2Signer).nullish(),
	contacts: z
		.array(z.record(z.string(), z.union([z.string(), numeric]).nullable()))
		.nullish(),
	companies: z
		.array(z.record(z.string(), z.union([z.string(), numeric]).nullable()))
		.nullish(),
});
const outSignatureDownloadFile = z.looseObject({
	url: z.string().nullish(),
	filename: z.string().nullish(),
});
const outSignatureDownloadResponse = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
	signature_mode: z.string().nullish(),
	expires_in: numeric.nullish(),
	expires_at: z.string().nullish(),
	document: outSignatureDownloadFile.nullish(),
	certificate: z
		.looseObject({ url: z.string().nullish(), filename: z.string().nullish() })
		.nullish(),
});
const outCampaignTransmissionDynamic = z.looseObject({
	id: reference.nullish(),
	owner: z.string().nullish(),
	owner_name: z.string().nullish(),
	name: z.string().nullish(),
	subject: z.string().nullish(),
	sent_date: z.string().nullish(),
	scheduled_date: z.string().nullish(),
	from_email: z.string().nullish(),
	from_name: z.string().nullish(),
	status: z.string().nullish(),
	step: numeric.nullish(),
	reply_to: z.string().nullish(),
	preheader: z.string().nullish(),
	subject_resend: z.string().nullish(),
	date_resend: z.string().nullish(),
	utm_source: z.string().nullish(),
	utm_medium: z.string().nullish(),
	utm_campaign: z.string().nullish(),
	sent: numeric.nullish(),
	delivered: numeric.nullish(),
	delivered_percent: numeric.nullish(),
	opens: numeric.nullish(),
	opens_percent: numeric.nullish(),
	clicks: numeric.nullish(),
	clicks_percent: numeric.nullish(),
	unsubscribed: numeric.nullish(),
	unsubscribed_percent: numeric.nullish(),
	bounced: numeric.nullish(),
	bounced_percent: numeric.nullish(),
	spam_complaint: numeric.nullish(),
	spam_complaint_percent: numeric.nullish(),
	is_test_ab: z.boolean().nullish(),
	winner_type: z.string().nullish(),
	end_date: z.string().nullish(),
	sample_percent: numeric.nullish(),
	engagement_timeout: numeric.nullish(),
	template_winner: z.string().nullish(),
	bodies: z.array(numeric).nullish(),
	picture_url: z.string().nullish(),
	body_type: z.string().nullish(),
	owner_first_name: z.string().nullish(),
	owner_last_name: z.string().nullish(),
	created: z.string().nullish(),
	double_optin: z.boolean().nullish(),
});
const outRegularTemplateDynamic = z.looseObject({
	id: reference.nullish(),
	owner: z.string().nullish(),
	owner_name: z.string().nullish(),
	name: z.string().nullish(),
	category: numeric.nullish(),
	description: z.string().nullish(),
	body_type: z.string().nullish(),
	body: z.string().nullish(),
	body_json: z.string().nullish(),
	subject: z.string().nullish(),
	report: z.string().nullish(),
	legacy: z.boolean().nullish(),
	folder: numeric.nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
	body_url: z.string().nullish(),
	category_name: z.string().nullish(),
	picture_url: z.string().nullish(),
	who_can_view: numeric.nullish(),
	authorized_users: z.array(numeric).nullish(),
	authorized_roles: z.array(numeric).nullish(),
});
const outEmailTemplateCreate = z.looseObject({
	id: reference.nullish(),
	owner: numeric.nullish(),
	name: z.string().nullish(),
	body_type: z.string().nullish(),
	body: z.string().nullish(),
	folder: numeric.nullish(),
	category: numeric.nullish(),
	description: z.string().nullish(),
	body_json: z.string().nullish(),
	subject: z.string().nullish(),
	who_can_view: numeric.nullish(),
	authorized_users: z.array(numeric).nullish(),
	authorized_roles: z.array(numeric).nullish(),
});
const outFolderDynamicSerializerSub = z.looseObject({
	id: reference.nullish(),
	owner: numeric.nullish(),
	owner_name: z.string().nullish(),
	name: z.string().nullish(),
	resource_type: z.string().nullish(),
	folder_type: z.string().nullish(),
	description: z.string().nullish(),
	parent_name: z.string().nullish(),
	who_can_view: numeric.nullish(),
	who_can_view_display: z.string().nullish(),
	restricted_by_ancestor: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			who_can_view: numeric.nullish(),
			who_can_view_display: z.string().nullish(),
		})
		.nullish(),
});
const outRegularTemplateCategory = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outSuperFormsDynamicFields = z.looseObject({
	owner_id: reference.nullish(),
	company: numeric.nullish(),
	contacts_created: z.string().nullish(),
	companies_created: z.string().nullish(),
	submits: z.string().nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	impressions: numeric.nullish(),
	webform_type: z.string().nullish(),
});
const outInboxChannelDynamic = z.looseObject({
	pk: numeric.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	source_id: reference.nullish(),
	created: z.string().nullish(),
});
const outChannelExternalWebhookStatus = z.looseObject({
	external_webhook: z.string().nullish(),
	is_active: z.boolean().nullish(),
	external_webhook_filter: z.json().nullish(),
});
const outInboxTag = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	color: z.string().nullish(),
	tag_id: reference.nullish(),
});
const outInboxConversationDynamic = z.looseObject({
	id: reference.nullish(),
	created: z.string().nullish(),
	status: z.string().nullish(),
	is_read: z.boolean().nullish(),
	tags: z.array(outInboxTag).nullish(),
	bot_can_interact: z.boolean().nullish(),
	channel_id: reference.nullish(),
	owner_id: reference.nullish(),
	contact_id: reference.nullish(),
	is_favorite: z.boolean().nullish(),
});
const outInboxMessageDynamic = z.looseObject({
	id: reference.nullish(),
	media: z.string().nullish(),
	created: z.string().nullish(),
	path: z.string().nullish(),
	text: z.string().nullish(),
	type: z.string().nullish(),
	channel_id: reference.nullish(),
	owner_id: reference.nullish(),
	conversation_id: reference.nullish(),
	contact_id: reference.nullish(),
	referral: z.record(z.string(), z.json()).nullish(),
});
const outPaginatedInboxMessageDynamicList = z.looseObject({
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outInboxMessageDynamic).nullish(),
});
const outSendInboxMessageResponse = z.looseObject({
	success: z.boolean().nullish(),
	id: reference.nullish(),
	client_msg_id: reference.nullish(),
});
const outConversationFlags = z.looseObject({
	id: reference.nullish(),
	is_read: z.boolean().nullish(),
	is_favorite: z.boolean().nullish(),
	is_spam: z.boolean().nullish(),
	bot_can_interact: z.boolean().nullish(),
});
const outInboxTagDynamic = z.looseObject({
	id: reference.nullish(),
	tag_id: reference.nullish(),
	name: z.string().nullish(),
	color: z.string().nullish(),
});
const outSavedReplyDynamic = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	body: z.string().nullish(),
});
const outAIAgentPublic = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	kind: z.string().nullish(),
	modality: z.string().nullish(),
	status: z.string().nullish(),
	config: z.json().nullish(),
	knowledge_mode: z.string().nullish(),
	llm_model: z.string().nullish(),
	temperature: numeric.nullish(),
	knowledge_tokens: numeric.nullish(),
	knowledge_tokens_max: numeric.nullish(),
	knowledge_bytes: numeric.nullish(),
	knowledge_bytes_max: numeric.nullish(),
	knowledge_budget: z.record(z.string(), z.json()).nullish(),
	knowledge_sources_over_budget: z.array(z.json()).nullish(),
	knowledge_sources_count: numeric.nullish(),
	knowledge_bases_count: numeric.nullish(),
	channels_count: numeric.nullish(),
	tools_count: numeric.nullish(),
	has_flow: z.boolean().nullish(),
	image_understanding_enabled: z.boolean().nullish(),
	audio_understanding_enabled: z.boolean().nullish(),
	instagram_story_reel_enabled: z.boolean().nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
});
const outCustomFieldDropdownChoice = z.looseObject({
	name: z.string().nullish(),
});
const outCustomField = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	user_company: z.string().nullish(),
	content_type: z.string().nullish(),
	name: z.string().nullish(),
	help_text: z.string().nullish(),
	field_type: numeric.nullish(),
	field_type_display: z.string().nullish(),
	default_value: z.string().nullish(),
	dropdown_choices: z.array(outCustomFieldDropdownChoice).nullish(),
	visible: z.boolean().nullish(),
	auto_number_prefix: z.string().nullish(),
	auto_number_start: numeric.nullish(),
	auto_number_suffix: z.string().nullish(),
	auto_number_next: numeric.nullish(),
	is_ai_generated: z.boolean().nullish(),
	ai_config: z
		.looseObject({
			template: z
				.looseObject({
					id: reference.nullish(),
					category: z.string().nullish(),
					category_display: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					output_field_type: numeric.nullish(),
					default_input_field: z.string().nullish(),
					default_output_name: z.string().nullish(),
					recommended_model: z.string().nullish(),
					example_input: z.string().nullish(),
					example_output: z.string().nullish(),
					prompt: z.string().nullish(),
					is_system: z.boolean().nullish(),
					input_schema: z.json().nullish(),
					usage_count: numeric.nullish(),
					likes_count: numeric.nullish(),
					liked_by_me: z.boolean().nullish(),
					credits_per_record: numeric.nullish(),
					is_featured: z.boolean().nullish(),
				})
				.nullish(),
			input_sources: z.json().nullish(),
			custom_prompt: z.string().nullish(),
			review_enabled: z.boolean().nullish(),
			ai_model: z.string().nullish(),
			ai_criteria: z.json().nullish(),
			overwrite_existing: z.boolean().nullish(),
			conditions: z.json().nullish(),
			auto_update: z.boolean().nullish(),
			input_mapping: z.json().nullish(),
		})
		.nullish(),
});
const inCustomFieldDropdownChoiceRequest = z.strictObject({
	name: z.string().min(1).max(255),
});
const outUserDynamic = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	username: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	is_active: z.boolean().nullish(),
	country: z.string().nullish(),
	phone: z.string().nullish(),
	inbox_user: z.string().nullish(),
	sales_user: z.string().nullish(),
	website: z.string().nullish(),
	language: z.string().nullish(),
	online_status: z.string().nullish(),
	whatsapp_number: z.string().nullish(),
	virtual_meeting_url: z.string().nullish(),
	full_name: z.string().nullish(),
	time_zone: z.string().nullish(),
	email: z.string().nullish(),
	company_id: reference.nullish(),
	company_name: z.string().nullish(),
	short_name: z.string().nullish(),
	full_short_name: z.string().nullish(),
	locale: z.string().nullish(),
	street: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	postal_code: z.string().nullish(),
	account_status: z.string().nullish(),
});
const outHealthCenterIntegration = z.looseObject({
	key: z.string().nullish(),
	name: z.string().nullish(),
	category: z.string().nullish(),
	is_active: z.boolean().nullish(),
	status_source: z.string().nullish(),
	health_error_code: z.string().nullish(),
	health_reported_at: z.string().nullish(),
});
const outWebhookSlot = z.looseObject({
	entity: z.string().nullish(),
	target: z.string().nullish(),
	is_active: z.boolean().nullish(),
	events: z.array(z.string()).nullish(),
});

const contactsListInput = z.strictObject({
	company_industry: z.string().optional(),
	company_number_of_employees: z.number().int().optional(),
	company_number_of_employees_gte: z.number().int().optional(),
	company_number_of_employees_lte: z.number().int().optional(),
	contact_source: z.string().optional(),
	contact_type: z.string().optional(),
	created_gte: from.optional(),
	created_lte: until.optional(),
	deal_id: identifier.optional(),
	has_sepa_mandate: z.enum(['false', 'true']).optional(),
	linkedin_id: identifier.optional(),
	modified_gte: from.optional(),
	modified_lte: until.optional(),
	order_by: z.string().optional(),
	owner: z.number().int().optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	phone: z.string().optional(),
	query: z.string().optional(),
	tag: z
		.string()
		.optional()
		.describe(
			'Exact tag name. If no accessible contacts match, the response is 200 with `results: []`. Without this filter, sorting by `tag_added_at` in either direction keeps the default order.',
		),
	taxpayer_identification_number: z
		.string()
		.optional()
		.describe('NIF/CIF exacto (insensible a mayusculas).'),
	unsubscribed: z.enum(['False', 'True']).optional(),
	custom_field_values: z
		.record(z.string().min(1), z.string())
		.optional()
		.describe(
			'Custom fields and their values, such as {"Sector":"Retail"}. Clientify ignores a name it does not know and then returns everything, so check it with customFields.list.',
		),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const contactsGetInput = z.strictObject({
	contact_id: segment,
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const contactsCreateInput = z.strictObject({
	body: z
		.strictObject({
			first_name: z.string().max(255).optional(),
			last_name: z.string().max(255).optional(),
			email: email.optional(),
			phone: z.string().max(255).optional(),
			status: z
				.string()
				.min(1)
				.describe('One of contacts.listStatuses.')
				.optional(),
			title: z.string().max(500).optional(),
			company_id: recordId.optional(),
			company: z
				.string()
				.min(1)
				.describe('Name of the company, when it has no company_id.')
				.optional(),
			contact_type: z
				.string()
				.min(1)
				.describe('One of contacts.listTypes.')
				.optional(),
			contact_source: z
				.string()
				.min(1)
				.describe('One of contacts.listSources.')
				.optional(),
			analytics_source: z.string().max(255).nullable().optional(),
			gclid: z.string().max(255).nullable().optional(),
			fbclid: z.string().max(255).nullable().optional(),
			custom_fields: customValues.optional(),
			tags: z.array(z.string().min(1)).optional(),
			description: z.string().optional(),
			remarks: z.string().optional(),
			summary: z.string().optional(),
			message: z.string().max(1000).nullable().optional(),
			medium: z
				.enum([
					'direct',
					'email',
					'email-marketing',
					'referral',
					'other-campaigns',
					'paid',
					'search',
					'social',
					'search-paid',
					'social-paid',
					'display',
					'facebook-leads',
				])
				.optional(),
			channel: z.string().max(255).nullable().optional(),
			linkedin_url: z.url().optional(),
			birthday: day.optional(),
			facebook_url: z.url().optional(),
			twitter_url: z.url().optional(),
			instagram_url: z.url().optional(),
			taxpayer_identification_number: z.string().max(100).optional(),
			country: z.string().optional(),
			utm_campaign: z.string().max(255).optional(),
			utm_content: z.string().max(255).optional(),
			utm_medium: z.string().max(255).optional(),
			utm_source: z.string().max(255).optional(),
			utm_term: z.string().max(255).optional(),
			contact_sector: z.string().max(255).optional(),
			timezone: z.string().max(100).nullable().optional(),
			referrer: z.string().max(255).optional(),
			tiktok_username: z.string().max(255).nullable().optional(),
			owner: z
				.string()
				.min(1)
				.describe('Username, email or ID of the user it belongs to.')
				.optional(),
		})
		.optional(),
	time_zone: timeZone,
});
const contactsUpdateInput = z.strictObject({
	contact_id: segment,
	body: some(
		z.strictObject({
			first_name: z.string().max(255).optional(),
			last_name: z.string().max(255).optional(),
			status: z
				.string()
				.min(1)
				.describe('One of contacts.listStatuses.')
				.optional(),
			title: z.string().max(500).optional(),
			company_id: recordId.optional(),
			company: z
				.string()
				.min(1)
				.describe('Name of the company, when it has no company_id.')
				.optional(),
			contact_type: z
				.string()
				.min(1)
				.describe('One of contacts.listTypes.')
				.optional(),
			contact_source: z
				.string()
				.min(1)
				.describe('One of contacts.listSources.')
				.optional(),
			custom_fields: customValues.optional(),
			description: z.string().optional(),
			remarks: z.string().optional(),
			summary: z.string().optional(),
			linkedin_url: z.url().optional(),
			birthday: day.optional(),
			facebook_url: z.url().optional(),
			twitter_url: z.url().optional(),
			instagram_url: z.url().optional(),
			taxpayer_identification_number: z.string().max(100).optional(),
			country: z.string().optional(),
			contact_sector: z.string().max(255).optional(),
			timezone: z.string().max(100).nullable().optional(),
			tiktok_username: z.string().max(255).nullable().optional(),
			owner: z
				.string()
				.min(1)
				.describe('Username, email or ID of the user it belongs to.')
				.optional(),
		}),
	),
	time_zone: timeZone,
});
const contactsSetConsentInput = z.strictObject({
	contact_id: segment,
	body: some(
		z.strictObject({
			gdpr_accept: z.boolean().optional(),
			unsubscribed: z.boolean().optional(),
			reason_unsubscribed: z.string().max(255).nullable().optional(),
			gdpr_acceptance_date: moment.nullable().optional(),
			unsubscribed_whatsapp: z.boolean().optional(),
			gdpr_revoke_date: moment.nullable().optional(),
		}),
	),
	time_zone: timeZone,
});
const contactsSetOwnerInput = z.strictObject({
	contact_id: segment,
	body: z.strictObject({
		owner: z.string().min(1).describe('Username, email or ID of the user.'),
	}),
	time_zone: timeZone,
});
const contactsDeleteInput = z.strictObject({
	contact_id: segment,
	time_zone: timeZone,
});
const contactsMergeInput = z.strictObject({
	body: z.strictObject({
		contacts_id: z
			.array(recordId)
			.min(2)
			.max(5)
			.refine((v) => new Set(v).size === v.length, 'Send each ID once')
			.describe('IDs of the contacts. The first one stays.'),
	}),
	time_zone: timeZone,
});
const contactsLogCallInput = z.strictObject({
	contact_id: segment,
	body: z.strictObject({
		type: z
			.enum(['incoming', 'outgoing'])
			.describe('incoming incoming, outgoing outgoing.'),
		comment: z.string().optional(),
		outcome: z
			.enum([
				'no_answer',
				'busy',
				'left_voicemail',
				'call_later',
				'wrong_number',
				'connected',
				'not_interested',
				'no_money',
				'rejected',
				'failed',
			])
			.optional()
			.describe(
				'no_answer no answer, busy busy, left_voicemail left voice mail, call_later call later, wrong_number wrong number, connected connected, not_interested not interested, no_money no money, rejected Rejected, failed failed.',
			),
		call_date: day.optional(),
		call_time: z.string().optional(),
		user_phone: z.string().max(255).optional(),
		duration: decimal.nullable().optional(),
		owner: z
			.string()
			.min(1)
			.describe('Username, email or ID of the user it belongs to.')
			.optional(),
	}),
	time_zone: timeZone,
});
const contactsAddNoteInput = z.strictObject({
	contact_id: segment,
	body: z.strictObject({
		name: z.string().max(200).optional(),
		comment: z.string().min(1),
		parent_note: z.number().int().nullable().optional(),
		owner: z
			.string()
			.min(1)
			.describe('Username, email or ID of the user it belongs to.')
			.optional(),
	}),
	time_zone: timeZone,
});
const contactsListTypesInput = z.strictObject({
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields
		.default(['name', 'id'])
		.describe(
			'Which fields to return. Clientify needs this list. It names name, id and more.',
		),
	time_zone: timeZone,
});
const contactsListSourcesInput = z.strictObject({
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields
		.default(['name', 'id'])
		.describe(
			'Which fields to return. Clientify needs this list. It names name, id and more.',
		),
	time_zone: timeZone,
});
const contactsListStatusesInput = z.strictObject({
	fields: fields
		.default(['key', 'name', 'description'])
		.describe(
			'Which fields to return. Clientify needs this list. It names key, name, description and more.',
		),
	time_zone: timeZone,
});
const contactsListAttachmentsInput = z.strictObject({
	contact_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	time_zone: timeZone,
});
const contactsListAutomationsInput = z.strictObject({
	contact_id: segment,
	event: z.boolean().optional(),
	ordering: z.string().optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z.string().optional().describe('A search term.'),
	status: z
		.enum(['draft', 'published'])
		.optional()
		.describe('draft Draft, published published.'),
	workflow: z.boolean().optional(),
	time_zone: timeZone,
});
const contactsListPhoneNumbersInput = z.strictObject({
	ordering: z
		.string()
		.optional()
		.describe('Which field to use when ordering the results.'),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	query: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const contactsListEmailsInput = z.strictObject({
	contact_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const contactsAddEmailInput = z.strictObject({
	contact_id: segment,
	body: z.strictObject({
		type: z
			.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
			.optional(),
		email: email,
	}),
	time_zone: timeZone,
});
const contactsUpdateEmailInput = z.strictObject({
	contact_id: segment,
	email_id: segment.describe(
		'A unique integer value identifying this contact email.',
	),
	body: some(
		z.strictObject({
			type: z
				.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
				.optional(),
			email: email.optional(),
		}),
	),
	time_zone: timeZone,
});
const contactsDeleteEmailInput = z.strictObject({
	contact_id: segment,
	email_id: segment.describe(
		'A unique integer value identifying this contact email.',
	),
	time_zone: timeZone,
});
const contactsListPhonesInput = z.strictObject({
	contact_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const contactsAddPhoneInput = z.strictObject({
	contact_id: segment,
	body: z.strictObject({
		type: z
			.union([
				z.literal(1),
				z.literal(2),
				z.literal(3),
				z.literal(4),
				z.literal(5),
				z.literal(6),
			])
			.optional(),
		phone: z.string().max(50),
		whatsapp: z.boolean().nullable().optional(),
	}),
	time_zone: timeZone,
});
const contactsUpdatePhoneInput = z.strictObject({
	contact_id: segment,
	phone_id: segment.describe(
		'A unique integer value identifying this contact phone.',
	),
	body: some(
		z.strictObject({
			type: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
				])
				.optional(),
			phone: z.string().max(50).optional(),
			whatsapp: z.boolean().nullable().optional(),
		}),
	),
	time_zone: timeZone,
});
const contactsDeletePhoneInput = z.strictObject({
	contact_id: segment,
	phone_id: segment.describe(
		'A unique integer value identifying this contact phone.',
	),
	time_zone: timeZone,
});
const contactsListAddressesInput = z.strictObject({
	contact_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const contactsAddAddressInput = z.strictObject({
	contact_id: segment,
	body: z.strictObject({
		name: z.string().max(255).nullable().optional(),
		type: z
			.union([
				z.literal(1),
				z.literal(2),
				z.literal(3),
				z.literal(4),
				z.literal(5),
			])
			.optional(),
		street: z.string().max(100),
		city: z.string().max(100).optional(),
		state: z.string().max(100).optional(),
		country: z.string().max(100).optional(),
		postal_code: z.string().max(100).optional(),
	}),
	time_zone: timeZone,
});
const contactsUpdateAddressInput = z.strictObject({
	contact_id: segment,
	address_id: segment.describe(
		'A unique integer value identifying this contact address.',
	),
	body: some(
		z.strictObject({
			name: z.string().max(255).nullable().optional(),
			type: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				])
				.optional(),
			street: z.string().max(100).optional(),
			city: z.string().max(100).optional(),
			state: z.string().max(100).optional(),
			country: z.string().max(100).optional(),
			postal_code: z.string().max(100).optional(),
		}),
	),
	time_zone: timeZone,
});
const contactsDeleteAddressInput = z.strictObject({
	contact_id: segment,
	address_id: segment.describe(
		'A unique integer value identifying this contact address.',
	),
	time_zone: timeZone,
});
const contactsListWebsitesInput = z.strictObject({
	contact_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const contactsAddWebsiteInput = z.strictObject({
	contact_id: segment,
	body: z.strictObject({
		type: z
			.union([
				z.literal(1),
				z.literal(2),
				z.literal(3),
				z.literal(4),
				z.literal(5),
			])
			.optional(),
		website: z.string().max(500),
	}),
	time_zone: timeZone,
});
const contactsUpdateWebsiteInput = z.strictObject({
	contact_id: segment,
	website_id: segment.describe(
		'A unique integer value identifying this contact website.',
	),
	body: some(
		z.strictObject({
			type: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				])
				.optional(),
			website: z.string().max(500).optional(),
		}),
	),
	time_zone: timeZone,
});
const contactsDeleteWebsiteInput = z.strictObject({
	contact_id: segment,
	website_id: segment.describe(
		'A unique integer value identifying this contact website.',
	),
	time_zone: timeZone,
});
const contactsListCustomValuesInput = z.strictObject({
	contact_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const contactsSetCustomValueInput = z.strictObject({
	contact_id: segment,
	body: z.strictObject({
		field: z.string().min(1).max(255),
		value: z.string().max(10000),
	}),
	time_zone: timeZone,
});
const contactsDeleteCustomValueInput = z.strictObject({
	contact_id: segment,
	value_id: segment,
	time_zone: timeZone,
});
const contactsListTagsInput = z.strictObject({
	contact_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const contactsAddTagInput = z.strictObject({
	contact_id: segment,
	body: z.strictObject({ name: z.string().min(1).max(100) }),
	time_zone: timeZone,
});
const contactsRemoveTagInput = z.strictObject({
	contact_id: segment,
	tag_id: segment,
	time_zone: timeZone,
});
const contactsListCompaniesInput = z.strictObject({
	contact_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const contactsAddCompanyInput = z.strictObject({
	contact_id: segment,
	body: z.strictObject({
		title: z.string().max(500).optional(),
		company: z.number().int().nullable(),
	}),
	time_zone: timeZone,
});
const contactsRemoveCompanyInput = z.strictObject({
	contact_id: segment,
	link_id: segment.describe(
		'A unique integer value identifying this other company.',
	),
	time_zone: timeZone,
});
const contactsListDealsInput = z.strictObject({
	contact_id: segment,
	amount: z.number().optional().describe('Importe exacto.'),
	company_id: identifier.optional(),
	order_by: z.string().optional(),
	ordering: z
		.string()
		.optional()
		.describe('Which field to use when ordering the results.'),
	owner_id: identifier.optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	pipeline_id: identifier.optional(),
	search: z.string().optional().describe('A search term.'),
	status: z.number().int().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const contactsListTasksInput = z.strictObject({
	contact_id: segment,
	activity_type_in: z.string().optional(),
	assigned_to_id: identifier.optional(),
	assigned_to_id_in: z.string().optional(),
	expired: z
		.enum(['false', 'true'])
		.optional()
		.describe('Solo vencidas (`true`) o solo no vencidas (`false`).'),
	order_by: z.string().optional(),
	ordering: z
		.string()
		.optional()
		.describe('Which field to use when ordering the results.'),
	owner_id: identifier.optional(),
	owner_id_in: z.string().optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	priority_in: z.string().optional(),
	related_companies_id: identifier.optional(),
	search: z.string().optional().describe('A search term.'),
	status_in: z.string().optional(),
	task_type_id: identifier.optional(),
	task_type_id_in: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const contactsListMeetingsInput = z.strictObject({
	contact_id: segment,
	assigned_to_id: identifier.optional(),
	expired: z
		.enum(['false', 'true'])
		.optional()
		.describe('Solo vencidas (`true`) o solo no vencidas (`false`).'),
	order_by: z.string().optional(),
	ordering: z
		.string()
		.optional()
		.describe('Which field to use when ordering the results.'),
	owner_id: identifier.optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	related_companies_id: identifier.optional(),
	search: z.string().optional().describe('A search term.'),
	task_type_id: identifier.optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const contactsListHistoryInput = z.strictObject({
	contact_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	type: z.string().optional(),
	type_exclude: z.string().optional(),
	type_in: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const companiesListInput = z.strictObject({
	company_source: z.enum(['facebook', 'linkedin', 'twitter']).optional(),
	created_gte: from.optional(),
	created_lte: until.optional(),
	has_sepa_mandate: z.enum(['false', 'true']).optional(),
	industry: z
		.enum([
			'accounting',
			'agritech',
			'airlines_aviation',
			'alternative_dispute_resolution',
			'alternative_medicine',
			'animation',
			'apparel_fashion',
			'architecture_planning',
			'artificial_intelligence',
			'arts_and_craft',
			'augmented_virtual_reality',
			'automotive',
			'autonomous_vehicles',
			'aviation_aerospace',
			'banking',
			'beauty_wellness',
			'biotechnology',
			'blockchain',
			'broadcast_media',
			'building_materials',
			'business_supplies_equipment',
			'capital_markets',
			'chemicals',
			'child_care',
			'civic_social_organization',
			'civil_engineering',
			'cleantech',
			'cloud_computing',
			'commercial_real_estate',
			'computer_games',
			'computer_hardware',
			'computer_network_security',
			'computer_networking',
			'computer_software',
			'construction',
			'consumer_electronics',
			'consumer_goods',
			'consumer_services',
			'content_creation',
			'cosmetics',
			'cryptocurrency',
			'cybersecurity',
			'dairy',
			'data_analytics',
			'defense_space',
			'design',
			'digital_marketing',
			'drones',
			'e-learning',
			'ecommerce',
			'edtech',
			'education_management',
			'elder_care',
			'electric_vehicles',
			'electrical_electronic_manufacturing',
			'embedded_systems',
			'entertainment',
			'environmental_services',
			'esports',
			'events_services',
			'executive_office',
			'facilities_services',
			'farming',
			'financial_services',
			'fine_art',
			'fintech',
			'fishery',
			'food_beverages',
			'food_production',
			'foodtech',
			'fund-raising',
			'furniture',
			'gambling_casinos',
			'glass_ceramics_concrete',
			'government_administration',
			'government_relations',
			'graphic_design',
			'health_wellness_fitness',
			'healthtech',
			'higher_education',
			'hospital_health_care',
			'hospitality',
			'hrtech',
			'human_resources',
			'impact_investing',
			'import_export',
			'individual_family_services',
			'industrial_automation',
			'information_services',
			'information_technology_services',
			'insurance',
			'insurtech',
			'interior_design',
			'international_affairs',
			'international_trade_development',
			'internet',
			'internet_of_things',
			'investment_banking',
			'investment_management',
			'judiciary',
			'landscape_architecture',
			'law_enforcement',
			'law_practice',
			'legal_services',
			'legaltech',
			'legislative_office',
			'leisure_travel_tourism',
			'libraries',
			'logistics_supply_chain',
			'luxury_goods_jewelry',
			'machinery',
			'management_consulting',
			'maritime',
			'market_research',
			'marketing_advertising',
			'mechanical_industrial_engineering',
			'media_production',
			'medical_devices',
			'medical_practice',
			'medtech',
			'mental_health_care',
			'mental_wellness',
			'microfinance',
			'military',
			'mining_metals',
			'motion_pictures_film',
			'museums_and_institutions',
			'music',
			'nanotechnology',
			'newspapers',
			'nft_web3',
			'nonprofit_organization_management',
			'oil_energy',
			'online_media',
			'outsourcing_offshoring',
			'package_freight_delivery',
			'packaging_containers',
			'paper_forest_products',
			'performing_arts',
			'personal_care',
			'pet_services',
			'pharmaceuticals',
			'philanthropy',
			'photography',
			'plastics',
			'podcasting',
			'political_organization',
			'primary_secondary_education',
			'printing',
			'professional_training_coaching',
			'program_development',
			'proptech',
			'public_policy',
			'public_relations_communications',
			'public_safety',
			'publishing',
			'railroad_manufacture',
			'ranching',
			'real_estate',
			'recreational_facilities_services',
			'religious_institutions',
			'renewables_environment',
			'research',
			'restaurants',
			'retail',
			'robotics',
			'saas',
			'security_investigations',
			'semiconductors',
			'shipbuilding',
			'social_media',
			'space_technology',
			'sporting_goods',
			'sports',
			'staffing_recruiting',
			'streaming_media',
			'supermarkets',
			'supply_chain_technology',
			'sustainability_services',
			'telecommunications',
			'telemedicine',
			'textiles',
			'think_tanks',
			'tobacco',
			'translation_localization',
			'transportation_trucking_railroad',
			'urban_planning',
			'utilities',
			'venture_capital_private_equity',
			'veterinary',
			'warehousing',
			'waste_management',
			'water_treatment',
			'wearable_technology',
			'wholesale',
			'wine_spirits',
			'wireless',
			'writing_editing',
		])
		.nullable()
		.optional(),
	modified_gte: from.optional(),
	modified_lte: until.optional(),
	number_of_employees: z
		.union([
			z.literal(1),
			z.literal(2),
			z.literal(3),
			z.literal(4),
			z.literal(5),
			z.literal(6),
			z.literal(7),
			z.literal(8),
		])
		.nullable()
		.optional()
		.describe(
			'1 1-10, 2 11-50, 3 51-200, 4 201-500, 5 501-1000, 6 1001-5000, 7 5001-10000, 8 10000+.',
		),
	number_of_employees_gte: z.number().int().optional(),
	number_of_employees_lte: z.number().int().optional(),
	order_by: z.string().optional(),
	owner: z.string().optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	query: z.string().optional(),
	taxpayer_identification_number: z.string().optional(),
	custom_field_values: z
		.record(z.string().min(1), z.string())
		.optional()
		.describe(
			'Custom fields and their values, such as {"Sector":"Retail"}. Clientify ignores a name it does not know and then returns everything, so check it with customFields.list.',
		),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const companiesGetInput = z.strictObject({
	company_id: segment,
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const companiesCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().max(1000),
		number_of_employees: z
			.union([
				z.literal(1),
				z.literal(2),
				z.literal(3),
				z.literal(4),
				z.literal(5),
				z.literal(6),
				z.literal(7),
				z.literal(8),
			])
			.nullable()
			.optional(),
		owner: z
			.string()
			.min(1)
			.describe('Username, email or ID of the user it belongs to.')
			.optional(),
	}),
	time_zone: timeZone,
});
const companiesUpdateInput = z.strictObject({
	company_id: segment,
	body: some(
		z.strictObject({
			name: z.string().max(1000).optional(),
			number_of_employees: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
					z.literal(8),
				])
				.nullable()
				.optional(),
			owner: z
				.string()
				.min(1)
				.describe('Username, email or ID of the user it belongs to.')
				.optional(),
		}),
	),
	time_zone: timeZone,
});
const companiesDeleteInput = z.strictObject({
	company_id: segment,
	time_zone: timeZone,
});
const companiesLogCallInput = z.strictObject({
	company_id: segment,
	body: z.strictObject({
		type: z
			.enum(['incoming', 'outgoing'])
			.describe('incoming incoming, outgoing outgoing.'),
		comment: z.string().optional(),
		outcome: z
			.enum([
				'no_answer',
				'busy',
				'left_voicemail',
				'call_later',
				'wrong_number',
				'connected',
				'not_interested',
				'no_money',
				'rejected',
				'failed',
			])
			.optional()
			.describe(
				'no_answer no answer, busy busy, left_voicemail left voice mail, call_later call later, wrong_number wrong number, connected connected, not_interested not interested, no_money no money, rejected Rejected, failed failed.',
			),
		call_date: day.optional(),
		call_time: z.string().optional(),
		user_phone: z.string().max(255).optional(),
		duration: decimal.nullable().optional(),
		owner: z
			.string()
			.min(1)
			.describe('Username, email or ID of the user it belongs to.')
			.optional(),
	}),
	time_zone: timeZone,
});
const companiesAddNoteInput = z.strictObject({
	company_id: segment,
	body: z.strictObject({
		name: z.string().max(200).optional(),
		comment: z.string().min(1),
		parent_note: z.number().int().nullable().optional(),
		owner: z
			.string()
			.min(1)
			.describe('Username, email or ID of the user it belongs to.')
			.optional(),
	}),
	time_zone: timeZone,
});
const companiesListEmailsInput = z.strictObject({
	company_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const companiesAddEmailInput = z.strictObject({
	company_id: segment,
	body: z.strictObject({ email: email }),
	time_zone: timeZone,
});
const companiesUpdateEmailInput = z.strictObject({
	company_id: segment,
	email_id: segment,
	body: some(z.strictObject({ email: email.optional() })),
	time_zone: timeZone,
});
const companiesDeleteEmailInput = z.strictObject({
	company_id: segment,
	email_id: segment,
	time_zone: timeZone,
});
const companiesListPhonesInput = z.strictObject({
	company_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const companiesAddPhoneInput = z.strictObject({
	company_id: segment,
	body: z.strictObject({ phone: z.string().max(20) }),
	time_zone: timeZone,
});
const companiesUpdatePhoneInput = z.strictObject({
	company_id: segment,
	phone_id: segment,
	body: some(z.strictObject({ phone: z.string().max(20).optional() })),
	time_zone: timeZone,
});
const companiesDeletePhoneInput = z.strictObject({
	company_id: segment,
	phone_id: segment,
	time_zone: timeZone,
});
const companiesListAddressesInput = z.strictObject({
	company_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const companiesAddAddressInput = z.strictObject({
	company_id: segment,
	body: z.strictObject({
		name: z.string().max(255).nullable().optional(),
		type: z
			.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
			.optional(),
		street: z.string().max(100),
		city: z.string().max(100).optional(),
		state: z.string().max(100).optional(),
		country: z.string().max(100).optional(),
		postal_code: z.string().max(100).optional(),
	}),
	time_zone: timeZone,
});
const companiesUpdateAddressInput = z.strictObject({
	company_id: segment,
	address_id: segment,
	body: some(
		z.strictObject({
			name: z.string().max(255).nullable().optional(),
			type: z
				.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
				.optional(),
			street: z.string().max(100).optional(),
			city: z.string().max(100).optional(),
			state: z.string().max(100).optional(),
			country: z.string().max(100).optional(),
			postal_code: z.string().max(100).optional(),
		}),
	),
	time_zone: timeZone,
});
const companiesDeleteAddressInput = z.strictObject({
	company_id: segment,
	address_id: segment,
	time_zone: timeZone,
});
const companiesListWebsitesInput = z.strictObject({
	company_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const companiesAddWebsiteInput = z.strictObject({
	company_id: segment,
	body: z.strictObject({ website: z.string().max(500) }),
	time_zone: timeZone,
});
const companiesUpdateWebsiteInput = z.strictObject({
	company_id: segment,
	website_id: segment,
	body: some(z.strictObject({ website: z.string().max(500).optional() })),
	time_zone: timeZone,
});
const companiesDeleteWebsiteInput = z.strictObject({
	company_id: segment,
	website_id: segment,
	time_zone: timeZone,
});
const companiesListCustomValuesInput = z.strictObject({
	company_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const companiesSetCustomValueInput = z.strictObject({
	company_id: segment,
	body: z.strictObject({
		field: z.string().min(1).max(255),
		value: z.string().max(10000),
	}),
	time_zone: timeZone,
});
const companiesDeleteCustomValueInput = z.strictObject({
	company_id: segment,
	value_id: segment,
	time_zone: timeZone,
});
const companiesListTagsInput = z.strictObject({
	company_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const companiesAddTagInput = z.strictObject({
	company_id: segment,
	body: z.strictObject({ name: z.string().min(1).max(100) }),
	time_zone: timeZone,
});
const companiesRemoveTagInput = z.strictObject({
	company_id: segment,
	tag_id: segment,
	time_zone: timeZone,
});
const companiesListEmployeesInput = z.strictObject({
	company_id: segment,
	contact_type: z.string().optional(),
	order_by: z.string().optional(),
	owner: z.string().optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z.string().optional(),
	status: z.string().optional(),
	tags: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const companiesListDealsInput = z.strictObject({
	company_id: segment,
	amount: z.number().optional().describe('Importe exacto.'),
	order_by: z.string().optional(),
	ordering: z
		.string()
		.optional()
		.describe('Which field to use when ordering the results.'),
	owner_id: identifier.optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	pipeline_id: identifier.optional(),
	search: z.string().optional().describe('A search term.'),
	status: z.number().int().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const companiesListTasksInput = z.strictObject({
	company_id: segment,
	activity_type_in: z.string().optional(),
	assigned_to_id: identifier.optional(),
	assigned_to_id_in: z.string().optional(),
	expired: z
		.enum(['false', 'true'])
		.optional()
		.describe('Solo vencidas (`true`) o solo no vencidas (`false`).'),
	order_by: z.string().optional(),
	ordering: z
		.string()
		.optional()
		.describe('Which field to use when ordering the results.'),
	owner_id: identifier.optional(),
	owner_id_in: z.string().optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	priority_in: z.string().optional(),
	related_companies_id: identifier.optional(),
	related_contacts_id: identifier.optional(),
	search: z.string().optional().describe('A search term.'),
	status_in: z.string().optional(),
	task_type_id: identifier.optional(),
	task_type_id_in: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const companiesListMeetingsInput = z.strictObject({
	company_id: segment,
	assigned_to_id: identifier.optional(),
	expired: z
		.enum(['false', 'true'])
		.optional()
		.describe('Solo vencidas (`true`) o solo no vencidas (`false`).'),
	order_by: z.string().optional(),
	ordering: z
		.string()
		.optional()
		.describe('Which field to use when ordering the results.'),
	owner_id: identifier.optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	related_companies_id: identifier.optional(),
	related_contacts_id: identifier.optional(),
	search: z.string().optional().describe('A search term.'),
	task_type_id: identifier.optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const companiesListHistoryInput = z.strictObject({
	company_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	type: z.string().optional(),
	type_exclude: z.string().optional(),
	type_in: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const sectorsListInput = z.strictObject({
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const sectorsCreateInput = z.strictObject({
	body: z.strictObject({ name: z.string().min(1).max(255) }),
	time_zone: timeZone,
});
const sectorsUpdateInput = z.strictObject({
	sector_id: segment.describe(
		'A unique integer value identifying this company sector.',
	),
	body: some(z.strictObject({ name: z.string().min(1).max(255).optional() })),
	time_zone: timeZone,
});
const sectorsDeleteInput = z.strictObject({
	sector_id: segment.describe(
		'A unique integer value identifying this company sector.',
	),
	time_zone: timeZone,
});
const contactTagsListInput = z.strictObject({
	ordering: z
		.string()
		.optional()
		.describe('Which field to use when ordering the results.'),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z.string().optional().describe('A search term.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const contactTagsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1).max(100),
		color: z.string().min(1).optional(),
	}),
	time_zone: timeZone,
});
const contactTagsUpdateInput = z.strictObject({
	tag_id: segment.describe('A unique integer value identifying this tag.'),
	body: some(
		z.strictObject({
			name: z.string().min(1).max(100).optional(),
			color: z.string().min(1).optional(),
		}),
	),
	time_zone: timeZone,
});
const contactTagsDeleteInput = z.strictObject({
	tag_id: segment.describe('A unique integer value identifying this tag.'),
	time_zone: timeZone,
});
const companyTagsListInput = z.strictObject({
	ordering: z
		.string()
		.optional()
		.describe('Which field to use when ordering the results.'),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z.string().optional().describe('A search term.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const companyTagsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1).max(100),
		color: z.string().min(1).optional(),
	}),
	time_zone: timeZone,
});
const companyTagsUpdateInput = z.strictObject({
	tag_id: segment.describe('A unique integer value identifying this tag.'),
	body: some(
		z.strictObject({
			name: z.string().min(1).max(100).optional(),
			color: z.string().min(1).optional(),
		}),
	),
	time_zone: timeZone,
});
const companyTagsDeleteInput = z.strictObject({
	tag_id: segment.describe('A unique integer value identifying this tag.'),
	time_zone: timeZone,
});
const dealTagsListInput = z.strictObject({
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const dealTagsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1).max(100),
		color: z.string().min(1).optional(),
	}),
	time_zone: timeZone,
});
const dealTagsUpdateInput = z.strictObject({
	tag_id: segment.describe('A unique integer value identifying this tag.'),
	body: some(
		z.strictObject({
			name: z.string().min(1).max(100).optional(),
			color: z.string().min(1).optional(),
		}),
	),
	time_zone: timeZone,
});
const dealTagsDeleteInput = z.strictObject({
	tag_id: segment.describe('A unique integer value identifying this tag.'),
	time_zone: timeZone,
});
const dealSourcesListInput = z.strictObject({
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const dealSourcesCreateInput = z.strictObject({
	body: z.strictObject({ name: z.string().min(1).max(255) }),
	time_zone: timeZone,
});
const dealSourcesUpdateInput = z.strictObject({
	source_id: segment,
	body: some(z.strictObject({ name: z.string().min(1).max(255).optional() })),
	time_zone: timeZone,
});
const dealSourcesDeleteInput = z.strictObject({
	source_id: segment,
	time_zone: timeZone,
});
const lossReasonsListInput = z.strictObject({
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const lossReasonsCreateInput = z.strictObject({
	body: z.strictObject({ name: z.string().min(1).max(255) }),
	time_zone: timeZone,
});
const lossReasonsUpdateInput = z.strictObject({
	reason_id: segment,
	body: some(z.strictObject({ name: z.string().min(1).max(255).optional() })),
	time_zone: timeZone,
});
const lossReasonsDeleteInput = z.strictObject({
	reason_id: segment,
	time_zone: timeZone,
});
const winReasonsListInput = z.strictObject({
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const winReasonsCreateInput = z.strictObject({
	body: z.strictObject({ name: z.string().min(1).max(255) }),
	time_zone: timeZone,
});
const winReasonsUpdateInput = z.strictObject({
	reason_id: segment,
	body: some(z.strictObject({ name: z.string().min(1).max(255).optional() })),
	time_zone: timeZone,
});
const winReasonsDeleteInput = z.strictObject({
	reason_id: segment,
	time_zone: timeZone,
});
const dealsListInput = z.strictObject({
	actual_closed_date_gte: from.optional(),
	actual_closed_date_lte: until.optional(),
	amount: z.number().optional().describe('Importe exacto.'),
	amount_gte: decimal.optional().describe('Importe minimo.'),
	amount_lte: decimal.optional().describe('Importe maximo.'),
	closed_date_gte: from.optional(),
	closed_date_lte: until.optional(),
	company_id: identifier.optional(),
	contact_id: identifier.optional(),
	created_gte: from.optional(),
	created_lte: until.optional(),
	currency: z.string().optional(),
	expected_closed_date_gte: from.optional(),
	expected_closed_date_lte: until.optional(),
	last_seen_gte: from.optional(),
	last_seen_lte: until.optional(),
	modified_gte: from.optional(),
	modified_lte: until.optional(),
	order_by: z.string().optional(),
	owner: z.string().optional(),
	owner_name: z.string().optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('How many on a page, up to 100.'),
	pipeline_id: identifier.optional(),
	pipeline_stage_id: identifier.optional(),
	query: z.string().optional(),
	search: z.string().optional(),
	status: z.string().optional(),
	custom_field_values: z
		.record(z.string().min(1), z.string())
		.optional()
		.describe(
			'Custom fields and their values, such as {"Sector":"Retail"}. Clientify ignores a name it does not know and then returns everything, so check it with customFields.list.',
		),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const dealsGetInput = z.strictObject({
	deal_id: segment,
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const dealsCreateInput = z.strictObject({
	body: z
		.strictObject({
			name: z.string().min(1).max(255),
			amount: decimal,
			currency: z.string().min(1).max(3).optional(),
			expected_closed_date: day.optional(),
			source: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
					z.literal(8),
					z.literal(9),
				])
				.nullable()
				.optional(),
			deal_source: z.string().max(255).optional(),
			probability: z
				.union([
					z.literal(0),
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
					z.literal(8),
					z.literal(9),
					z.literal(10),
				])
				.nullable()
				.optional(),
			pipeline_id: recordId
				.describe('Pipeline, from pipelines.list.')
				.optional(),
			tags: z.string().min(1).describe('Tags as text.').optional(),
			remarks: z.string().optional(),
			custom_fields: customValues.optional(),
			products: z
				.array(
					z.strictObject({
						product_id: recordId,
						quantity: z.number().int().min(1).optional(),
						discount: z.number().min(0).optional(),
						discount_type: z.enum(['percentage', 'fixed']).optional(),
					}),
				)
				.min(1)
				.optional(),
			involved_contacts_ids: z.array(recordId).min(1).optional(),
			involved_companies_ids: z.array(recordId).min(1).optional(),
			contact_id: recordId.optional(),
			company_id: recordId.optional(),
			pipeline_stage_desc: z
				.string()
				.min(1)
				.describe(
					'Name of the stage, from pipelines.listStages. It needs pipeline_id too.',
				)
				.optional(),
		})
		.refine(
			(v) => v.pipeline_stage_desc === undefined || v.pipeline_id != null,
			{ path: ['pipeline_id'], message: 'A stage needs its pipeline' },
		),
	time_zone: timeZone,
});
const dealsUpdateInput = z.strictObject({
	deal_id: segment,
	body: some(
		z.strictObject({
			name: z.string().min(1).max(255).optional(),
			amount: decimal.optional(),
			currency: z.string().min(1).max(3).optional(),
			expected_closed_date: day.optional(),
			source: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
					z.literal(8),
					z.literal(9),
				])
				.nullable()
				.optional(),
			deal_source: z.string().max(255).optional(),
			probability: z
				.union([
					z.literal(0),
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
					z.literal(8),
					z.literal(9),
					z.literal(10),
				])
				.nullable()
				.optional(),
			tags: z.string().min(1).describe('Tags as text.').optional(),
			remarks: z.string().optional(),
			custom_fields: customValues.optional(),
			products: z
				.array(
					z.strictObject({
						product_id: recordId,
						quantity: z.number().int().min(1).optional(),
						discount: z.number().min(0).optional(),
						discount_type: z.enum(['percentage', 'fixed']).optional(),
					}),
				)
				.min(1)
				.optional(),
			involved_contacts_ids: z.array(recordId).min(1).optional(),
			involved_companies_ids: z.array(recordId).min(1).optional(),
			contact_id: recordId.optional(),
			company_id: recordId.optional(),
			owner: z
				.string()
				.min(1)
				.describe('Username, email or ID of the user it belongs to.')
				.optional(),
		}),
	),
	time_zone: timeZone,
});
const dealsMoveInput = z.strictObject({
	deal_id: segment,
	body: z.strictObject({
		pipeline_id: recordId.describe('Pipeline, from pipelines.list.'),
		pipeline_stage_desc: z
			.string()
			.min(1)
			.describe(
				'Name of the stage, from pipelines.listStages. It needs pipeline_id too.',
			),
	}),
	time_zone: timeZone,
});
const dealsCloseInput = z.strictObject({
	deal_id: segment,
	body: z.strictObject({
		value: z.enum(['won', 'lost']).describe('won won, lost lost.'),
		actual_closed_date: day.nullable().optional(),
		amount: decimal.optional(),
		lost_deal_reason: recordId.describe('From lossReasons.list.').optional(),
		won_deal_reason: recordId.describe('From winReasons.list.').optional(),
		comment: z.string().max(250).optional(),
		closing_notes: z.string().nullable().optional(),
	}),
	time_zone: timeZone,
});
const dealsDeleteInput = z.strictObject({
	deal_id: segment,
	time_zone: timeZone,
});
const dealsLogCallInput = z.strictObject({
	deal_id: segment,
	body: z.strictObject({
		type: z
			.enum(['incoming', 'outgoing'])
			.describe('incoming incoming, outgoing outgoing.'),
		comment: z.string().optional(),
		outcome: z
			.enum([
				'no_answer',
				'busy',
				'left_voicemail',
				'call_later',
				'wrong_number',
				'connected',
				'not_interested',
				'no_money',
				'rejected',
				'failed',
			])
			.optional()
			.describe(
				'no_answer no answer, busy busy, left_voicemail left voice mail, call_later call later, wrong_number wrong number, connected connected, not_interested not interested, no_money no money, rejected Rejected, failed failed.',
			),
		call_date: day.optional(),
		call_time: z.string().optional(),
		user_phone: z.string().max(255).optional(),
		duration: decimal.nullable().optional(),
		owner: z
			.string()
			.min(1)
			.describe('Username, email or ID of the user it belongs to.')
			.optional(),
	}),
	time_zone: timeZone,
});
const dealsAddNoteInput = z.strictObject({
	deal_id: segment,
	body: z.strictObject({
		name: z.string().max(200).optional(),
		comment: z.string().min(1),
		parent_note: z.number().int().nullable().optional(),
		owner: z
			.string()
			.min(1)
			.describe('Username, email or ID of the user it belongs to.')
			.optional(),
	}),
	time_zone: timeZone,
});
const dealsListCustomValuesInput = z.strictObject({
	deal_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const dealsSetCustomValueInput = z.strictObject({
	deal_id: segment,
	body: z.strictObject({
		field: z.string().min(1).max(255),
		value: z.string().max(10000),
	}),
	time_zone: timeZone,
});
const dealsDeleteCustomValueInput = z.strictObject({
	deal_id: segment,
	value_id: segment,
	time_zone: timeZone,
});
const dealsListTagsInput = z.strictObject({
	deal_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const dealsAddTagInput = z.strictObject({
	deal_id: segment,
	body: z.strictObject({ name: z.string().min(1).max(100) }),
	time_zone: timeZone,
});
const dealsRemoveTagInput = z.strictObject({
	deal_id: segment,
	tag_id: segment,
	time_zone: timeZone,
});
const dealsListContactsInput = z.strictObject({
	deal_id: segment,
	contact_type: z.string().optional(),
	order_by: z.string().optional(),
	owner: z.string().optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z.string().optional(),
	status: z.string().optional(),
	tags: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const dealsListCompaniesInput = z.strictObject({
	deal_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const dealsListProductsInput = z.strictObject({
	deal_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const dealsAddProductInput = z.strictObject({
	deal_id: segment,
	body: z.strictObject({
		product_id: recordId.describe('From products.list.'),
		quantity: z.number().int().min(1).optional(),
		discount: z
			.number()
			.min(0)
			.describe('In percent or as an amount, see discount_type.')
			.optional(),
		discount_type: z.enum(['percentage', 'fixed']).nullable().optional(),
	}),
	time_zone: timeZone,
});
const dealsUpdateProductInput = z.strictObject({
	deal_id: segment,
	line_id: segment.describe(
		'A unique integer value identifying this deal product.',
	),
	body: some(
		z.strictObject({
			quantity: z.number().int().min(1).optional(),
			discount: z
				.number()
				.min(0)
				.describe('In percent or as an amount, see discount_type.')
				.optional(),
			discount_type: z.enum(['percentage', 'fixed']).nullable().optional(),
		}),
	),
	time_zone: timeZone,
});
const dealsRemoveProductInput = z.strictObject({
	deal_id: segment,
	line_id: segment.describe(
		'A unique integer value identifying this deal product.',
	),
	time_zone: timeZone,
});
const dealsListMeetingsInput = z.strictObject({
	deal_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const dealsListHistoryInput = z.strictObject({
	deal_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	type: z.string().optional(),
	type_exclude: z.string().optional(),
	type_in: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const pipelinesListInput = z.strictObject({
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const pipelinesGetInput = z.strictObject({
	pipeline_id: segment.describe(
		'A unique integer value identifying this deal pipeline.',
	),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const pipelinesCreateInput = z.strictObject({
	body: z.strictObject({ name: z.string().min(1).max(255) }),
	time_zone: timeZone,
});
const pipelinesUpdateInput = z.strictObject({
	pipeline_id: segment.describe(
		'A unique integer value identifying this deal pipeline.',
	),
	body: some(z.strictObject({ name: z.string().min(1).max(255).optional() })),
	time_zone: timeZone,
});
const pipelinesDeleteInput = z.strictObject({
	pipeline_id: segment.describe(
		'A unique integer value identifying this deal pipeline.',
	),
	time_zone: timeZone,
});
const pipelinesListStagesInput = z.strictObject({
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	pipeline_id: identifier.optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const pipelinesCreateStageInput = z.strictObject({
	body: z.strictObject({
		pipeline: z
			.string()
			.min(1)
			.describe(
				'The pipeline, written as pipelines.list and deals.get return it.',
			),
		name: z.string().min(1).max(255),
		position: z.number().int().min(-2147483648).max(2147483647).optional(),
		probability: z
			.union([
				z.literal(0),
				z.literal(1),
				z.literal(2),
				z.literal(3),
				z.literal(4),
				z.literal(5),
				z.literal(6),
				z.literal(7),
				z.literal(8),
				z.literal(9),
				z.literal(10),
			])
			.nullable()
			.optional(),
	}),
	time_zone: timeZone,
});
const pipelinesUpdateStageInput = z.strictObject({
	stage_id: segment.describe(
		'A unique integer value identifying this deal pipeline stage.',
	),
	body: some(
		z.strictObject({
			name: z.string().min(1).max(255).optional(),
			position: z.number().int().min(-2147483648).max(2147483647).optional(),
			probability: z
				.union([
					z.literal(0),
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
					z.literal(8),
					z.literal(9),
					z.literal(10),
				])
				.nullable()
				.optional(),
		}),
	),
	time_zone: timeZone,
});
const pipelinesDeleteStageInput = z.strictObject({
	stage_id: segment.describe(
		'A unique integer value identifying this deal pipeline stage.',
	),
	time_zone: timeZone,
});
const quotesListInput = z.strictObject({
	budget_code: z.string().optional(),
	company: z.string().optional(),
	contact: z.string().optional(),
	deal: z.string().optional(),
	order_by: z.string().optional(),
	ordering: z
		.string()
		.optional()
		.describe('Which field to use when ordering the results.'),
	owner: z.string().optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	query: z.string().optional(),
	search: z.string().optional().describe('A search term.'),
	status: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const quotesGetInput = z.strictObject({
	budget_id: segment.describe(
		'A unique integer value identifying this budget.',
	),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const quotesCreateInput = z.strictObject({
	body: z.strictObject({
		owner: recordId.optional(),
		budget_number: z
			.number()
			.int()
			.min(-2147483648)
			.max(2147483647)
			.nullable()
			.optional(),
		name: z.string().min(1).max(255),
		expiration_date: moment.optional(),
		contact: recordId.optional(),
		company: recordId.optional(),
		deal: recordId.optional(),
		comments: z.string().optional(),
		purchase_terms: z.string().optional(),
		details: z.string().nullable().optional(),
		note: z.string().nullable().optional(),
		items: z
			.array(
				z.strictObject({
					product: recordId
						.nullable()
						.optional()
						.describe('From products.list, or null for a line of its own.'),
					item: z.string().min(1).optional().describe('Name of the line.'),
					description: z.string().optional(),
					quantity: decimal,
					unit_price: decimal,
					discount_percentage: decimal.optional(),
					discount_amount: decimal.optional(),
					taxes: z.array(recordId).optional().describe('IDs of taxes.'),
					payment: z.enum(['one_payment', 'recurring_payment']).optional(),
					payment_period: z
						.enum(['weekly', 'monthly', 'quarterly', 'biannual', 'annual'])
						.optional(),
				}),
			)
			.min(1),
		privacy_policy: z.string().optional(),
		budget_code: z.string().max(255).nullable().optional(),
		currency: z.string().max(3).nullable().optional(),
		products_picture: z.boolean().optional(),
		products_description: z.boolean().optional(),
		hide_discounts: z.boolean().optional(),
		hide_taxes: z.boolean().optional(),
		show_decimals: z.boolean().optional(),
		business_profile_id: recordId.optional(),
		show_privacy_policy: z.boolean().nullable().optional(),
		show_purchase_terms: z.boolean().nullable().optional(),
		show_client_notes: z.boolean().nullable().optional(),
		show_comments: z.boolean().nullable().optional(),
		global_discount_percentage: decimal.nullable().optional(),
		global_discount_amount: decimal.nullable().optional(),
	}),
	time_zone: timeZone,
});
const quotesUpdateInput = z.strictObject({
	budget_id: segment.describe(
		'A unique integer value identifying this budget.',
	),
	body: some(
		z.strictObject({
			owner: recordId.optional(),
			budget_number: z
				.number()
				.int()
				.min(-2147483648)
				.max(2147483647)
				.nullable()
				.optional(),
			name: z.string().min(1).max(255).optional(),
			expiration_date: moment.optional(),
			contact: recordId.optional(),
			company: recordId.optional(),
			deal: recordId.optional(),
			comments: z.string().optional(),
			purchase_terms: z.string().optional(),
			details: z.string().nullable().optional(),
			note: z.string().nullable().optional(),
			items: z
				.array(
					z.strictObject({
						product: recordId
							.nullable()
							.optional()
							.describe('From products.list, or null for a line of its own.'),
						item: z.string().min(1).optional().describe('Name of the line.'),
						description: z.string().optional(),
						quantity: decimal,
						unit_price: decimal,
						discount_percentage: decimal.optional(),
						discount_amount: decimal.optional(),
						taxes: z.array(recordId).optional().describe('IDs of taxes.'),
						payment: z.enum(['one_payment', 'recurring_payment']).optional(),
						payment_period: z
							.enum(['weekly', 'monthly', 'quarterly', 'biannual', 'annual'])
							.optional(),
					}),
				)
				.min(1)
				.optional(),
			privacy_policy: z.string().optional(),
			budget_code: z.string().max(255).nullable().optional(),
			currency: z.string().max(3).nullable().optional(),
			products_picture: z.boolean().optional(),
			products_description: z.boolean().optional(),
			hide_discounts: z.boolean().optional(),
			hide_taxes: z.boolean().optional(),
			show_decimals: z.boolean().optional(),
			business_profile_id: recordId.optional(),
			show_privacy_policy: z.boolean().nullable().optional(),
			show_purchase_terms: z.boolean().nullable().optional(),
			show_client_notes: z.boolean().nullable().optional(),
			show_comments: z.boolean().nullable().optional(),
			global_discount_percentage: decimal.nullable().optional(),
			global_discount_amount: decimal.nullable().optional(),
		}),
	),
	time_zone: timeZone,
});
const quotesDeleteInput = z.strictObject({
	budget_id: segment.describe(
		'A unique integer value identifying this budget.',
	),
	time_zone: timeZone,
});
const quotesAcceptInput = z.strictObject({
	budget_id: segment.describe(
		'A unique integer value identifying this budget.',
	),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const quotesRejectInput = z.strictObject({
	budget_id: segment.describe(
		'A unique integer value identifying this budget.',
	),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const quotesMarkPaidInput = z.strictObject({
	budget_id: segment.describe(
		'A unique integer value identifying this budget.',
	),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const quotesPublishInput = z.strictObject({
	budget_id: segment.describe(
		'A unique integer value identifying this budget.',
	),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const quotesCancelInput = z.strictObject({
	budget_id: segment.describe(
		'A unique integer value identifying this budget.',
	),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const quotesSetPendingInput = z.strictObject({
	budget_id: segment.describe(
		'A unique integer value identifying this budget.',
	),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const quotesSetDraftInput = z.strictObject({
	budget_id: segment.describe(
		'A unique integer value identifying this budget.',
	),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const quotesSendInput = z.strictObject({
	budget_id: segment.describe(
		'A unique integer value identifying this budget.',
	),
	body: z.strictObject({
		owner: recordId.describe(
			'User in whose name it goes out, from users.list.',
		),
		to: z.string().min(3).describe('Email address of the customer.'),
		to_phone: z.string().min(1).max(128).optional(),
		subject: z.string().min(1).max(128),
		body: z.string().min(1),
		from_email: z.string().min(1).max(128).optional(),
		include_pdf: z.boolean().optional(),
		template_id: recordId.optional(),
		inbox_channel_id: recordId
			.describe('WhatsApp channel, from channels.list.')
			.optional(),
		programed_date_time: moment
			.describe('Send it later, at this time.')
			.optional(),
		track_opens: z.boolean().optional().describe('The default is false.'),
		track_clicks: z.boolean().optional().describe('The default is false.'),
		cc: z.string().max(1000).optional(),
		bcc: z.string().max(1000).optional(),
	}),
	time_zone: timeZone,
});
const quotesGetStatsInput = z.strictObject({
	status: z
		.string()
		.min(1)
		.optional()
		.describe(
			'One or more statuses with commas between them, such as accepted,rejected.',
		),
	owner: identifier.optional().describe('Quotes of this user.'),
	contact: identifier.optional().describe('Quotes for this contact.'),
	search: z.string().min(1).optional().describe('Part of the name.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const tasksListInput = z.strictObject({
	activity_type: z.number().int().optional(),
	assigned_to: z.number().int().optional(),
	assigned_to_id: identifier.optional(),
	company_id: identifier.optional(),
	completed_date_gte: from.optional(),
	completed_date_lte: until
		.optional()
		.describe('Completadas hasta esta fecha (inclusive). Mismo formato.'),
	contact_id: identifier.optional(),
	contacts_related: z.string().optional(),
	created_gte: from.optional(),
	created_lte: until.optional(),
	date_range: z.string().optional(),
	deal_id: identifier.optional(),
	deals: z.string().optional(),
	due_date: z.string().optional(),
	due_date_gt: from
		.optional()
		.describe('Vencimiento posterior a esta fecha (estricto).'),
	due_date_lt: until
		.optional()
		.describe('Vencimiento anterior a esta fecha (estricto).'),
	end_date: day.optional(),
	end_datetime_gt: from.optional(),
	end_datetime_lt: until.optional(),
	id: identifier.optional(),
	meeting_goals: z.string().optional(),
	meeting_schedules: z.string().optional(),
	microsoft_ical_uid: z.string().optional(),
	modified_gte: from.optional(),
	modified_lte: until.optional(),
	order_by: z.string().optional(),
	outcome: z.string().optional(),
	owner_id: identifier.optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	priority: z.string().optional(),
	related_companies: z.string().optional(),
	search: z.string().optional(),
	start_date: day.optional(),
	start_datetime_gt: from.optional(),
	start_datetime_lt: until.optional(),
	status_filter: z.string().optional(),
	status_id: identifier.optional(),
	status_id_in: z.string().optional(),
	task_type: z.string().optional(),
	task_type_id: identifier.optional(),
	type: z.string().optional(),
	url_meeting_icontains: z.string().optional(),
	user: z.array(z.number().int()).min(1).optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const tasksGetInput = z.strictObject({
	task_id: segment.describe('A unique integer value identifying this task.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const tasksCreateInput = z.strictObject({
	body: z.strictObject({
		assigned_to_id: recordId
			.describe('User who does it, from users.list.')
			.optional(),
		name: z.string().min(1).max(255),
		description: z.string().optional(),
		remarks: z.string().optional(),
		due_date: moment.optional(),
		start_datetime: moment.optional(),
		end_datetime: moment.optional(),
		duration: z.number().int().min(0).max(2147483647).optional(),
		type: z
			.union([
				z.literal(1),
				z.literal(2),
				z.literal(3),
				z.literal(5),
				z.literal(6),
				z.literal(7),
				z.literal(4),
				z.literal(8),
			])
			.optional(),
		status: z
			.union([
				z.literal(1),
				z.literal(2),
				z.literal(3),
				z.literal(4),
				z.literal(5),
				z.literal(6),
			])
			.optional(),
		task_type_id: recordId.describe('From taskTypes.list.').optional(),
		location: z.string().optional(),
		tags: z.array(z.string().min(1)).optional(),
		priority: z
			.union([z.literal(1), z.literal(2), z.literal(3)])
			.nullable()
			.optional(),
		phone_number: z.string().max(50).nullable().optional(),
		outcome: z
			.enum([
				'none',
				'scheduled',
				'completed',
				'rescheduled',
				'did_not_assist',
				'cancelled',
			])
			.nullable()
			.optional(),
		url_meeting: z.url().nullable().optional(),
		all_day: z.boolean().optional(),
	}),
	time_zone: timeZone,
});
const tasksCreateWithGuestsInput = z.strictObject({
	body: z.strictObject({
		assigned_to_id: recordId
			.describe('User who does it, from users.list.')
			.optional(),
		name: z.string().min(1).max(255),
		description: z.string().optional(),
		remarks: z.string().optional(),
		due_date: moment.optional(),
		start_datetime: moment.optional(),
		end_datetime: moment.optional(),
		duration: z.number().int().min(0).max(2147483647).optional(),
		type: z
			.union([
				z.literal(1),
				z.literal(2),
				z.literal(3),
				z.literal(5),
				z.literal(6),
				z.literal(7),
				z.literal(4),
				z.literal(8),
			])
			.optional(),
		status: z
			.union([
				z.literal(1),
				z.literal(2),
				z.literal(3),
				z.literal(4),
				z.literal(5),
				z.literal(6),
			])
			.optional(),
		task_type_id: recordId.describe('From taskTypes.list.').optional(),
		location: z.string().optional(),
		guest_users: z.array(email).min(1),
		tags: z.array(z.string().min(1)).optional(),
		priority: z
			.union([z.literal(1), z.literal(2), z.literal(3)])
			.nullable()
			.optional(),
		phone_number: z.string().max(50).nullable().optional(),
		outcome: z
			.enum([
				'none',
				'scheduled',
				'completed',
				'rescheduled',
				'did_not_assist',
				'cancelled',
			])
			.nullable()
			.optional(),
		not_send_mail: z
			.boolean()
			.describe('false lets Clientify send emails about it, true does not.'),
		url_meeting: z.url().nullable().optional(),
		all_day: z.boolean().optional(),
	}),
	time_zone: timeZone,
});
const tasksUpdateInput = z.strictObject({
	task_id: segment.describe('A unique integer value identifying this task.'),
	body: some(
		z.strictObject({
			assigned_to_id: recordId
				.describe('User who does it, from users.list.')
				.optional(),
			name: z.string().min(1).max(255).optional(),
			description: z.string().optional(),
			remarks: z.string().optional(),
			due_date: moment.optional(),
			start_datetime: moment.optional(),
			end_datetime: moment.optional(),
			duration: z.number().int().min(0).max(2147483647).optional(),
			type: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(5),
					z.literal(6),
					z.literal(7),
					z.literal(4),
					z.literal(8),
				])
				.optional(),
			status: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
				])
				.optional(),
			task_type_id: recordId.describe('From taskTypes.list.').optional(),
			location: z.string().optional(),
			tags: z.array(z.string().min(1)).optional(),
			priority: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.nullable()
				.optional(),
			phone_number: z.string().max(50).nullable().optional(),
			outcome: z
				.enum([
					'none',
					'scheduled',
					'completed',
					'rescheduled',
					'did_not_assist',
					'cancelled',
				])
				.nullable()
				.optional(),
			url_meeting: z.url().nullable().optional(),
			all_day: z.boolean().optional(),
		}),
	),
	time_zone: timeZone,
});
const tasksSetGuestsInput = z.strictObject({
	task_id: segment.describe('A unique integer value identifying this task.'),
	body: z.strictObject({
		guest_users: z.array(email).min(1),
		not_send_mail: z
			.boolean()
			.describe('false lets Clientify send emails about it, true does not.'),
	}),
	time_zone: timeZone,
});
const tasksCompleteInput = z.strictObject({
	task_id: segment.describe('A unique integer value identifying this task.'),
	body: z.strictObject({
		name: z.string().min(1).max(255),
		remarks: z.string().optional(),
	}),
	time_zone: timeZone,
});
const tasksDeleteInput = z.strictObject({
	task_id: segment.describe('A unique integer value identifying this task.'),
	time_zone: timeZone,
});
const taskTypesListInput = z.strictObject({
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const taskTypesCreateInput = z.strictObject({
	body: z.strictObject({
		icon: z.string().min(1).max(255).optional(),
		name: z.string().min(1).max(255),
		include_start_end: z.boolean().optional(),
		related_task_type: z
			.enum([
				'phone_call',
				'meeting',
				'videoconference',
				'tasks',
				'objective_meeting',
			])
			.nullable()
			.optional(),
		active: z.boolean().nullable().optional(),
	}),
	time_zone: timeZone,
});
const taskTypesUpdateInput = z.strictObject({
	type_id: segment.describe(
		'A unique integer value identifying this task type.',
	),
	body: some(
		z.strictObject({
			icon: z.string().min(1).max(255).optional(),
			name: z.string().min(1).max(255).optional(),
			include_start_end: z.boolean().optional(),
			related_task_type: z
				.enum([
					'phone_call',
					'meeting',
					'videoconference',
					'tasks',
					'objective_meeting',
				])
				.nullable()
				.optional(),
			active: z.boolean().nullable().optional(),
		}),
	),
	time_zone: timeZone,
});
const taskTypesDeleteInput = z.strictObject({
	type_id: segment.describe(
		'A unique integer value identifying this task type.',
	),
	time_zone: timeZone,
});
const taskTypesListStagesInput = z.strictObject({
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const callsListInput = z.strictObject({
	contact_phone: z.string().optional(),
	created_gte: from.optional(),
	created_lte: until.optional(),
	modified_gte: from.optional(),
	modified_lte: until.optional(),
	order_by: z.string().optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	type: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const callsGetInput = z.strictObject({
	call_id: segment.describe('A unique integer value identifying this call.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const callsLogInput = z.strictObject({
	body: z.strictObject({
		contact_phone: z.string().max(255),
		type: z
			.enum(['incoming', 'outgoing'])
			.describe('incoming incoming, outgoing outgoing.'),
		comment: z.string().optional(),
		outcome: z
			.enum([
				'no_answer',
				'busy',
				'left_voicemail',
				'call_later',
				'wrong_number',
				'connected',
				'not_interested',
				'no_money',
				'rejected',
				'failed',
			])
			.optional()
			.describe(
				'no_answer no answer, busy busy, left_voicemail left voice mail, call_later call later, wrong_number wrong number, connected connected, not_interested not interested, no_money no money, rejected Rejected, failed failed.',
			),
		audio_url: z.string().max(1000).optional(),
		call_date: day.optional(),
		call_time: z.string().max(255).optional(),
		call_datetime: moment.optional(),
		user_phone: z.string().max(255).optional(),
		duration: z.string().max(255).optional(),
		register_date: moment.optional(),
		integration_id: identifier.nullable().optional(),
	}),
	time_zone: timeZone,
});
const callsUpdateInput = z.strictObject({
	call_id: segment.describe('A unique integer value identifying this call.'),
	body: some(
		z.strictObject({
			contact_phone: z.string().max(255).optional(),
			type: z
				.enum(['incoming', 'outgoing'])
				.optional()
				.describe('incoming incoming, outgoing outgoing.'),
			comment: z.string().optional(),
			outcome: z
				.enum([
					'no_answer',
					'busy',
					'left_voicemail',
					'call_later',
					'wrong_number',
					'connected',
					'not_interested',
					'no_money',
					'rejected',
					'failed',
				])
				.optional()
				.describe(
					'no_answer no answer, busy busy, left_voicemail left voice mail, call_later call later, wrong_number wrong number, connected connected, not_interested not interested, no_money no money, rejected Rejected, failed failed.',
				),
			audio_url: z.string().max(1000).optional(),
			call_date: day.optional(),
			call_time: z.string().max(255).optional(),
			call_datetime: moment.optional(),
			user_phone: z.string().max(255).optional(),
			duration: z.string().max(255).optional(),
			register_date: moment.optional(),
			integration_id: identifier.nullable().optional(),
		}),
	),
	time_zone: timeZone,
});
const callsDeleteInput = z.strictObject({
	call_id: segment.describe('A unique integer value identifying this call.'),
	time_zone: timeZone,
});
const notesListInput = z.strictObject({
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields
		.default([
			'id',
			'name',
			'comment',
			'owner',
			'object_type',
			'object_id',
			'created_by_system',
			'created',
			'modified',
		])
		.describe(
			'Which fields to return. Clientify needs this list. It names id, name, comment, owner, object_type, object_id, created_by_system, created, modified and more.',
		),
	time_zone: timeZone,
});
const productsListInput = z.strictObject({
	active: z.enum(['0', '1', 'false', 'true']).optional(),
	amount: z.string().optional(),
	currency: z.string().optional(),
	name: z.string().optional(),
	order_by: z.string().optional(),
	owner: z.string().optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z.string().optional().describe('A search term.'),
	source: z.string().optional(),
	taxes: z.string().optional(),
	type: z.enum(['product', 'service']).optional(),
	fields: fields
		.default([
			'id',
			'name',
			'description',
			'sku',
			'price',
			'currency',
			'type',
			'active',
			'categories',
		])
		.describe(
			'Which fields to return. Clientify needs this list. It names id, name, description, sku, price, currency, type, active, categories and more.',
		),
	time_zone: timeZone,
});
const productsGetInput = z.strictObject({
	product_id: segment,
	fields: fields
		.default([
			'id',
			'name',
			'description',
			'sku',
			'price',
			'currency',
			'type',
			'active',
			'categories',
		])
		.describe(
			'Which fields to return. Clientify needs this list. It names id, name, description, sku, price, currency, type, active, categories and more.',
		),
	time_zone: timeZone,
});
const productsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1).max(255),
		description: z.string().optional(),
		price: decimal,
		currency: z.string().min(1).max(3).optional(),
		sku: z.string().max(100).optional(),
		categories: z
			.array(z.string().regex(/^\d+(,\d+)*$/))
			.length(1)
			.describe(
				'One text with the category IDs, such as ["12,13"]. products.listCategories has them.',
			)
			.optional(),
		sub_categories: z
			.array(z.string().regex(/^\d+(,\d+)*$/))
			.length(1)
			.describe(
				'One text with the category IDs, such as ["12,13"]. products.listCategories has them.',
			)
			.optional(),
		term_length: z
			.enum(['unlimited', '1_year', '6_months', '3_months', '30_days'])
			.optional()
			.describe(
				'unlimited Unlimited, 1_year 1 year, 6_months 6 months, 3_months 3 months, 30_days 30 days.',
			),
		payment: z.enum(['one_payment', 'recurring_payment']).optional(),
		payment_period: z
			.enum(['weekly', 'monthly', 'quarterly', 'biannual', 'annual'])
			.optional()
			.describe(
				'weekly Weekly, monthly Monthly, quarterly Quarterly, biannual Biannual, annual Annual.',
			),
		custom_fields: customValues.optional(),
		picture_url: z.string().min(1).optional(),
		product_url_external: z.url().optional(),
		product_url: z.url().optional(),
		tax: decimal.optional(),
		taxes: z.string().min(1).optional(),
		discount_amount: decimal.nullable().optional(),
		discount_type: z.enum(['percentage', 'fixed']).nullable().optional(),
		active: z.boolean().nullable().optional(),
		type: z
			.enum(['product', 'service'])
			.optional()
			.describe('product Product, service Service.'),
	}),
	time_zone: timeZone,
});
const productsUpdateInput = z.strictObject({
	product_id: segment,
	body: some(
		z.strictObject({
			name: z.string().min(1).max(255).optional(),
			description: z.string().optional(),
			price: decimal.optional(),
			currency: z.string().min(1).max(3).optional(),
			sku: z.string().max(100).optional(),
			categories: z
				.array(z.string().regex(/^\d+(,\d+)*$/))
				.length(1)
				.describe(
					'One text with the category IDs, such as ["12,13"]. products.listCategories has them.',
				)
				.optional(),
			sub_categories: z
				.array(z.string().regex(/^\d+(,\d+)*$/))
				.length(1)
				.describe(
					'One text with the category IDs, such as ["12,13"]. products.listCategories has them.',
				)
				.optional(),
			term_length: z
				.enum(['unlimited', '1_year', '6_months', '3_months', '30_days'])
				.optional()
				.describe(
					'unlimited Unlimited, 1_year 1 year, 6_months 6 months, 3_months 3 months, 30_days 30 days.',
				),
			payment: z.enum(['one_payment', 'recurring_payment']).optional(),
			payment_period: z
				.enum(['weekly', 'monthly', 'quarterly', 'biannual', 'annual'])
				.optional()
				.describe(
					'weekly Weekly, monthly Monthly, quarterly Quarterly, biannual Biannual, annual Annual.',
				),
			custom_fields: customValues.optional(),
			picture_url: z.string().min(1).optional(),
			product_url_external: z.url().optional(),
			product_url: z.url().optional(),
			tax: decimal.optional(),
			taxes: z.string().min(1).optional(),
			discount_amount: decimal.nullable().optional(),
			discount_type: z.enum(['percentage', 'fixed']).nullable().optional(),
			active: z.boolean().nullable().optional(),
			type: z
				.enum(['product', 'service'])
				.optional()
				.describe('product Product, service Service.'),
		}),
	),
	time_zone: timeZone,
});
const productsDeleteInput = z.strictObject({
	product_id: segment,
	time_zone: timeZone,
});
const productsListCategoriesInput = z.strictObject({
	ids_in: z
		.string()
		.optional()
		.describe(
			'Comma-separated parent category ids (together with `parent_not_null`).',
		),
	ordering: z.string().optional(),
	page: page.optional(),
	page_size: pageSize.optional(),
	parent: z
		.string()
		.optional()
		.describe('With any value, only top-level categories (no parent).'),
	parent_id: identifier
		.optional()
		.describe('Comma-separated parent category ids: only their subcategories.'),
	parent_not_null: z
		.string()
		.optional()
		.describe(
			'With any value, only subcategories. Together with `ids[in]`, only those of those parents.',
		),
	search: z.string().optional(),
	fields: fields
		.default(['id', 'name', 'parent'])
		.describe(
			'Which fields to return. Clientify needs this list. It names id, name, parent and more.',
		),
	time_zone: timeZone,
});
const ordersListInput = z.strictObject({
	abandoned_date_gte: from.optional(),
	abandoned_date_lte: until.optional(),
	abandoned_date_range: z.string().optional(),
	abandoned_date_from: z.string().optional(),
	abandoned_date_to: z.string().optional(),
	contact: z.number().int().optional(),
	created: z
		.enum([
			'1_year_ago',
			'3_months_ago',
			'6_months_ago',
			'last_30_days',
			'last_7_days',
			'last_month',
			'last_week',
			'this_month',
			'this_week',
			'today',
			'yesterday',
		])
		.optional(),
	currency: z.string().optional(),
	ecommerce: z.string().optional(),
	ecommerce_exclude: z.string().optional(),
	nopage: z.enum(['false', 'true']).optional(),
	order_date_gte: from.optional(),
	order_date_lte: until.optional(),
	order_date_range: z.string().optional(),
	order_date_from: z.string().optional(),
	order_date_to: z.string().optional(),
	order_id: identifier.optional(),
	ordering: z
		.string()
		.optional()
		.describe('Which field to use when ordering the results.'),
	owner: z.number().int().optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	shop_name: z.string().optional(),
	status: z.string().optional(),
	store: z.number().int().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const ordersGetInput = z.strictObject({
	order_id: segment,
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const ordersCreateInput = z.strictObject({
	body: z.strictObject({
		contact: z.number().int().nullable().optional(),
		status: z
			.enum([
				'other',
				'payment-accepted',
				'order-in-progress',
				'shipped',
				'delivered',
				'refund',
				'cancelled',
				'abandoned',
				'abandoned_closed',
				'ordered',
			])
			.optional()
			.describe(
				'other other, payment-accepted payment accepted, order-in-progress order in progress, shipped shipped, delivered delivered, refund refund, cancelled cancelled, abandoned abandoned, abandoned_closed abandoned_closed, ordered ordered.',
			),
		order_date: moment.nullable().optional(),
		abandoned_date: day.nullable().optional(),
		cart_id: identifier.optional(),
		order_id: identifier.optional(),
		visitor_key: z.string().max(255).optional(),
		ecommerce: z.string().max(255).optional(),
		shop_name: z.string().max(255).optional(),
		order_url: z.url().optional(),
		coupon: z.number().optional(),
		currency: z.string().min(1).max(3).optional(),
		items: z.array(inItemRequest),
		order_price: decimal.nullable().optional(),
		coupon_tags: z.array(z.string().min(1)).nullable().optional(),
		order_tags: z.array(z.string().min(1)).nullable().optional(),
	}),
	time_zone: timeZone,
});
const ordersUpdateInput = z.strictObject({
	order_id: segment,
	body: some(
		z.strictObject({
			contact: z.number().int().nullable().optional(),
			status: z
				.enum([
					'other',
					'payment-accepted',
					'order-in-progress',
					'shipped',
					'delivered',
					'refund',
					'cancelled',
					'abandoned',
					'abandoned_closed',
					'ordered',
				])
				.optional()
				.describe(
					'other other, payment-accepted payment accepted, order-in-progress order in progress, shipped shipped, delivered delivered, refund refund, cancelled cancelled, abandoned abandoned, abandoned_closed abandoned_closed, ordered ordered.',
				),
			order_date: moment.nullable().optional(),
			abandoned_date: day.nullable().optional(),
			cart_id: identifier.optional(),
			order_id: identifier.optional(),
			visitor_key: z.string().max(255).optional(),
			ecommerce: z.string().max(255).optional(),
			shop_name: z.string().max(255).optional(),
			order_url: z.url().optional(),
			coupon: z.number().optional(),
			currency: z.string().min(1).max(3).optional(),
			items: z.array(inItemRequest).optional(),
			order_price: decimal.nullable().optional(),
			coupon_tags: z.array(z.string().min(1)).nullable().optional(),
			order_tags: z.array(z.string().min(1)).nullable().optional(),
		}),
	),
	time_zone: timeZone,
});
const ordersDeleteInput = z.strictObject({
	order_id: segment,
	time_zone: timeZone,
});
const proposalsListInput = z.strictObject({
	company: z.number().int().optional().describe('Filter by CRM company ID.'),
	contact: z.number().int().optional().describe('Filter by CRM contact ID.'),
	deal: z.number().int().optional().describe('Filter by deal ID.'),
	ordering: z
		.string()
		.optional()
		.describe(
			"Order by 'created', 'amount' or 'expiration_date'. Prefix with '-' for descending.",
		),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	status: z
		.enum([
			'approved',
			'draft',
			'emited',
			'expired',
			'open',
			'payed',
			'rejected',
			'sent',
		])
		.optional()
		.describe(
			'draft Draft, open Open, approved Approved, payed Payed, rejected Rejected, expired Expired, emited Emited, sent Sent.',
		),
	fields: fields
		.default(['id', 'name', 'status', 'created'])
		.describe(
			'Which fields to return. Clientify needs this list. It names id, name, status, created and more.',
		),
	time_zone: timeZone,
});
const proposalsGetInput = z.strictObject({
	proposal_id: segment.describe(
		'A unique integer value identifying this proposal.',
	),
	fields: fields
		.default(['id', 'name', 'status', 'created'])
		.describe(
			'Which fields to return. Clientify needs this list. It names id, name, status, created and more.',
		),
	time_zone: timeZone,
});
const signaturesListInput = z.strictObject({
	company: z
		.number()
		.int()
		.optional()
		.describe("Filter by the CRM company ID of a signer's contact."),
	contact: z
		.number()
		.int()
		.optional()
		.describe("Filter by a signer's CRM contact ID."),
	ordering: z
		.string()
		.optional()
		.describe(
			"Order by 'created' or 'title'. Prefix with '-' for descending. Default: '-created'.",
		),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z
		.string()
		.optional()
		.describe('Case-insensitive search on the document title.'),
	status: z
		.enum([
			'completed',
			'draft',
			'expired',
			'in_progress',
			'rejected',
			'unsigned',
		])
		.optional()
		.describe('Filter by document status.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const signaturesGetInput = z.strictObject({
	document_id: segment.describe(
		'A unique integer value identifying this signature.',
	),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const signaturesGetDownloadInput = z.strictObject({
	document_id: segment.describe(
		'A unique integer value identifying this signature.',
	),
	time_zone: timeZone,
});
const campaignsListInput = z.strictObject({
	created_gte: from.optional(),
	created_lte: until.optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	q: z.string().optional(),
	sent_date_gte: from.optional(),
	sent_date_lte: until.optional(),
	status: z
		.enum(['completed', 'draft', 'failed', 'scheduled', 'sending', 'testing'])
		.optional()
		.describe(
			'draft Draft, scheduled scheduled, sending sending, completed completed, failed failed, testing testing.',
		),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const campaignsGetInput = z.strictObject({
	campaign_id: segment.describe(
		'A unique integer value identifying this campaign.',
	),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const campaignsListRecipientsInput = z.strictObject({
	campaign_id: segment.describe(
		'A unique integer value identifying this campaign.',
	),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const emailTemplatesListInput = z.strictObject({
	body_type: z
		.enum(['html/raw', 'text/html', 'text/plain', 'text/whatsapp'])
		.optional()
		.describe(
			'text/html html, text/plain text, text/whatsapp whatsapp, html/raw raw html.',
		),
	category_id: identifier.optional(),
	category_name: z.string().optional(),
	folder: z.string().optional(),
	name: z.string().optional(),
	ordering: z.string().optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z.string().optional().describe('A search term.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const emailTemplatesGetInput = z.strictObject({
	template_id: segment.describe(
		'A unique integer value identifying this template.',
	),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const emailTemplatesCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1).max(255),
		body_type: z
			.enum(['text/html', 'text/plain', 'text/whatsapp', 'html/raw'])
			.optional(),
		body: z.string().min(1).optional(),
		folder: z.number().int().nullable().optional(),
		category: z.number().int().nullable().optional(),
		description: z.string().optional(),
		subject: z.string().min(1).max(500).optional(),
	}),
	time_zone: timeZone,
});
const emailTemplatesUpdateInput = z.strictObject({
	template_id: segment.describe(
		'A unique integer value identifying this template.',
	),
	body: some(
		z.strictObject({
			name: z.string().min(1).max(255).optional(),
			body_type: z
				.enum(['text/html', 'text/plain', 'text/whatsapp', 'html/raw'])
				.optional(),
			body: z.string().min(1).optional(),
			folder: z.number().int().nullable().optional(),
			category: z.number().int().nullable().optional(),
			description: z.string().optional(),
			subject: z.string().min(1).max(500).optional(),
		}),
	),
	time_zone: timeZone,
});
const emailTemplatesDeleteInput = z.strictObject({
	template_id: segment.describe(
		'A unique integer value identifying this template.',
	),
	time_zone: timeZone,
});
const emailTemplatesListFoldersInput = z.strictObject({
	ordering: z
		.string()
		.optional()
		.describe('Which field to use when ordering the results.'),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z.string().optional().describe('A search term.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const emailTemplatesCreateFolderInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1).max(255),
		description: z.string().max(40).nullable().optional(),
	}),
	time_zone: timeZone,
});
const emailTemplatesListCategoriesInput = z.strictObject({
	name: z.string().optional(),
	ordering: z
		.string()
		.optional()
		.describe('Which field to use when ordering the results.'),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z.string().optional().describe('A search term.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const emailTemplatesCreateCategoryInput = z.strictObject({
	body: z.strictObject({ name: z.string().min(1).max(255) }),
	time_zone: timeZone,
});
const formsListInput = z.strictObject({
	folder: z.string().optional(),
	new_superform: z.boolean().optional(),
	ordering: z.string().optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z.string().optional().describe('A search term.'),
	status: z
		.enum(['draft', 'published'])
		.optional()
		.describe('draft Draft, published published.'),
	webform_type: z
		.array(z.string())
		.min(1)
		.optional()
		.describe('Multiple values may be separated by commas.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const formsGetInput = z.strictObject({
	form_id: segment.describe('A unique integer value identifying this form.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const automationsListInput = z.strictObject({
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z.string().optional().describe('A search term.'),
	status: z
		.enum(['draft', 'published'])
		.optional()
		.describe('draft Draft, published published.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const automationsGetInput = z.strictObject({
	automation_id: segment.describe(
		'A unique integer value identifying this automation.',
	),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const channelsListInput = z.strictObject({
	owner_id: identifier.optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z.string().optional().describe('A search term.'),
	type: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const channelsListTemplatesInput = z.strictObject({
	channel_id: segment,
	type: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const channelsGetForwardingInput = z.strictObject({
	channel_id: segment,
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const channelsSetForwardingInput = z.strictObject({
	channel_id: segment,
	body: z.strictObject({
		external_webhook: z
			.url({ protocol: /^https$/ })
			.nullable()
			.describe('An https address of yours, or null to stop.'),
		external_webhook_filter: z
			.strictObject({
				directions: z
					.array(z.enum(['incoming', 'outgoing']))
					.min(1)
					.optional(),
				authorships: z
					.array(
						z.enum([
							'human',
							'bot',
							'ai_agent',
							'campaign',
							'automation',
							'external',
						]),
					)
					.min(1)
					.optional(),
			})
			.nullable()
			.describe(
				'Only these messages. null takes a saved filter away and forwards everything.',
			)
			.optional(),
	}),
	time_zone: timeZone,
});
const conversationsListInput = z.strictObject({
	can_call: z.enum(['false', 'true', 'unknown']).optional(),
	channel_id: identifier.optional(),
	contact_id: identifier.optional(),
	created_end: z.string().optional(),
	created_start: z.string().optional(),
	interaction_type: z
		.enum(['ai_agent_only', 'bot_only', 'human_only', 'hybrid'])
		.optional(),
	is_read: z.boolean().optional(),
	ordering: z.string().optional(),
	page: page.optional(),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('How many on a page, up to 100.'),
	search: z.string().optional().describe('A search term.'),
	status: z.string().optional().describe('open, closed, pending'),
	time_zone: timeZone,
	fields: fields.optional().describe('Only these fields, such as id and name.'),
});
const conversationsGetInput = z.strictObject({
	conversation_id: segment,
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const conversationsListMessagesInput = z.strictObject({
	conversation_id: segment,
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const conversationsStartInput = z.strictObject({
	body: z
		.strictObject({
			channel_id: recordId,
			contact_id: recordId,
			phone_number: z
				.string()
				.regex(/^\+\d{6,15}$/)
				.describe('A phone of the contact, such as +34600111222.')
				.optional(),
			message: z.string().min(1).max(4096).optional(),
			template_id: recordId.describe('From channels.listTemplates.').optional(),
		})
		.refine(
			(v) => (v.message === undefined) !== (v.template_id === undefined),
			{ path: ['message'], message: 'Give message or template_id' },
		),
	time_zone: timeZone,
});
const conversationsSendMessageInput = z.strictObject({
	conversation_id: segment,
	body: z
		.strictObject({
			message: z.string().min(1).max(4096).optional(),
			file: z
				.url({ protocol: /^https$/ })
				.describe('Public address of a file to attach.')
				.optional(),
			template_id: recordId.describe('From channels.listTemplates.').optional(),
			location: z
				.strictObject({
					latitude: z.number().min(-90).max(90),
					longitude: z.number().min(-180).max(180),
					name: z.string().optional(),
					address: z.string().optional(),
				})
				.optional()
				.describe('{latitude, longitude, name?, address?}'),
			programed_date_time: moment
				.describe('Send it later, at this time.')
				.optional(),
			client_msg_id: z
				.uuid()
				.describe('Your own ID for the message. It comes back in the reply.')
				.optional(),
			deal_id: recordId
				.describe('Also note the message on this deal.')
				.optional(),
			company_id: recordId
				.describe('Also note the message on this company.')
				.optional(),
		})
		.refine(
			(v) =>
				v.message !== undefined ||
				v.file !== undefined ||
				v.template_id !== undefined ||
				v.location !== undefined,
			{
				path: ['message'],
				message: 'Give a message, file, template or location',
			},
		),
	time_zone: timeZone,
});
const conversationsAddNoteInput = z.strictObject({
	conversation_id: segment,
	body: z.strictObject({ message: z.string().min(1).max(10000) }),
	time_zone: timeZone,
});
const conversationsAssignInput = z.strictObject({
	conversation_id: segment,
	body: z.strictObject({ owner: recordId.describe('From users.list.') }),
	time_zone: timeZone,
});
const conversationsCloseInput = z.strictObject({
	conversation_id: segment,
	time_zone: timeZone,
});
const conversationsReopenInput = z.strictObject({
	conversation_id: segment,
	time_zone: timeZone,
});
const conversationsSnoozeInput = z.strictObject({
	conversation_id: segment,
	body: z.strictObject({
		until: moment.describe('A time in the future with its offset.'),
	}),
	time_zone: timeZone,
});
const conversationsMarkReadInput = z.strictObject({
	conversation_id: segment,
	body: z.strictObject({ is_read: z.boolean() }),
	time_zone: timeZone,
});
const conversationsSetFavoriteInput = z.strictObject({
	conversation_id: segment,
	body: z.strictObject({ is_favorite: z.boolean() }),
	time_zone: timeZone,
});
const conversationsSetSpamInput = z.strictObject({
	conversation_id: segment,
	body: z.strictObject({ is_spam: z.boolean() }),
	time_zone: timeZone,
});
const conversationsSetBotInput = z.strictObject({
	conversation_id: segment,
	body: z.strictObject({ bot_can_interact: z.boolean() }),
	time_zone: timeZone,
});
const conversationsAddTagsInput = z.strictObject({
	conversation_id: segment,
	body: z.strictObject({
		tag_ids: z
			.array(recordId)
			.min(1)
			.max(20)
			.describe('tag_id of each tag, from conversations.listTags.'),
	}),
	time_zone: timeZone,
});
const conversationsRemoveTagInput = z.strictObject({
	conversation_id: segment,
	tag_id: segment,
	time_zone: timeZone,
});
const conversationsListTagsInput = z.strictObject({
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const conversationsListSavedRepliesInput = z.strictObject({
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const conversationsLaunchAgentInput = z.strictObject({
	body: z.strictObject({
		conversation_id: recordId,
		agent_id: recordId.describe('From aiAgents.list.'),
	}),
	time_zone: timeZone,
});
const conversationsLaunchChatbotInput = z.strictObject({
	body: z.strictObject({
		conversation_id: recordId,
		chatbot_id: recordId.describe('From forms.list.'),
	}),
	time_zone: timeZone,
});
const aiAgentsListInput = z.strictObject({
	kind: z.string().optional().describe('conversation|voice'),
	modality: z
		.string()
		.optional()
		.describe('support|sales|general|qualification|custom'),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	status: z.string().optional().describe('draft|training|ready|active|paused'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const aiAgentsGetInput = z.strictObject({
	agent_id: segment,
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const customFieldsListInput = z.strictObject({
	content_type: z.string().optional(),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	search: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const customFieldsGetInput = z.strictObject({
	custom_field_id: segment.describe(
		'A unique integer value identifying this custom field.',
	),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const customFieldsCreateInput = z.strictObject({
	body: z.strictObject({
		content_type: z.string().min(1).max(255),
		name: z.string().min(1).max(255),
		help_text: z.string().optional(),
		field_type: z
			.union([
				z.literal(1),
				z.literal(2),
				z.literal(3),
				z.literal(4),
				z.literal(5),
				z.literal(6),
				z.literal(7),
				z.literal(8),
				z.literal(9),
				z.literal(10),
				z.literal(11),
				z.literal(12),
				z.literal(13),
				z.literal(14),
				z.literal(15),
				z.literal(16),
				z.literal(17),
				z.literal(18),
				z.literal(19),
				z.literal(20),
				z.literal(21),
			])
			.optional(),
		default_value: z.string().max(5000).optional(),
		dropdown_choices: z.array(inCustomFieldDropdownChoiceRequest).optional(),
		visible: z.boolean().optional(),
	}),
	time_zone: timeZone,
});
const customFieldsUpdateInput = z.strictObject({
	custom_field_id: segment.describe(
		'A unique integer value identifying this custom field.',
	),
	body: some(
		z.strictObject({
			name: z.string().min(1).max(255).optional(),
			help_text: z.string().optional(),
			default_value: z.string().max(5000).optional(),
			dropdown_choices: z.array(inCustomFieldDropdownChoiceRequest).optional(),
			visible: z.boolean().optional(),
		}),
	),
	time_zone: timeZone,
});
const customFieldsDeleteInput = z.strictObject({
	custom_field_id: segment.describe(
		'A unique integer value identifying this custom field.',
	),
	time_zone: timeZone,
});
const usersListInput = z.strictObject({
	company_id: identifier.optional(),
	inbox_user: z.boolean().optional(),
	is_active: z.boolean().optional(),
	is_company_admin: z.boolean().optional(),
	is_staff: z.boolean().optional(),
	is_tester: z.boolean().optional(),
	ordering: z
		.string()
		.optional()
		.describe('Which field to use when ordering the results.'),
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	permissions_profile_name: z.string().optional(),
	role_name: z.string().optional(),
	search: z.string().optional().describe('A search term.'),
	username: z.string().optional(),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const integrationsListInput = z.strictObject({
	page: page
		.optional()
		.describe('A page number within the paginated result set.'),
	page_size: pageSize
		.optional()
		.describe('Number of results to return per page.'),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const integrationsGetInput = z.strictObject({
	integration_key: segment,
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const webhooksListInput = z.strictObject({
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const webhooksGetInput = z.strictObject({
	entity: z.enum([
		'contacts',
		'companies',
		'deals',
		'tasks',
		'budgets',
		'products',
	]),
	fields: fields.optional().describe('Only these fields, such as id and name.'),
	time_zone: timeZone,
});
const webhooksSetInput = z.strictObject({
	entity: z.enum([
		'contacts',
		'companies',
		'deals',
		'tasks',
		'budgets',
		'products',
	]),
	body: z.strictObject({
		target: z
			.url({ protocol: /^https$/ })
			.describe('An https address of yours.'),
		headers: z
			.record(z.string().regex(/^[A-Za-z0-9-]{1,64}$/), z.string().min(1))
			.describe(
				'Up to 10 headers for each delivery. A secret in one is the only way to check who sent it.',
			)
			.optional(),
	}),
	time_zone: timeZone,
});
const webhooksClearInput = z.strictObject({
	entity: z.enum([
		'contacts',
		'companies',
		'deals',
		'tasks',
		'budgets',
		'products',
	]),
	time_zone: timeZone,
});
const webhooksActivateInput = z.strictObject({
	entity: z.enum([
		'contacts',
		'companies',
		'deals',
		'tasks',
		'budgets',
		'products',
	]),
	time_zone: timeZone,
});
const webhooksDeactivateInput = z.strictObject({
	entity: z.enum([
		'contacts',
		'companies',
		'deals',
		'tasks',
		'budgets',
		'products',
	]),
	time_zone: timeZone,
});
export const clientifyEndpointInputSchemas: {
	'contacts.list': typeof contactsListInput;
	'contacts.get': typeof contactsGetInput;
	'contacts.create': typeof contactsCreateInput;
	'contacts.update': typeof contactsUpdateInput;
	'contacts.setConsent': typeof contactsSetConsentInput;
	'contacts.setOwner': typeof contactsSetOwnerInput;
	'contacts.delete': typeof contactsDeleteInput;
	'contacts.merge': typeof contactsMergeInput;
	'contacts.logCall': typeof contactsLogCallInput;
	'contacts.addNote': typeof contactsAddNoteInput;
	'contacts.listTypes': typeof contactsListTypesInput;
	'contacts.listSources': typeof contactsListSourcesInput;
	'contacts.listStatuses': typeof contactsListStatusesInput;
	'contacts.listAttachments': typeof contactsListAttachmentsInput;
	'contacts.listAutomations': typeof contactsListAutomationsInput;
	'contacts.listPhoneNumbers': typeof contactsListPhoneNumbersInput;
	'contacts.listEmails': typeof contactsListEmailsInput;
	'contacts.addEmail': typeof contactsAddEmailInput;
	'contacts.updateEmail': typeof contactsUpdateEmailInput;
	'contacts.deleteEmail': typeof contactsDeleteEmailInput;
	'contacts.listPhones': typeof contactsListPhonesInput;
	'contacts.addPhone': typeof contactsAddPhoneInput;
	'contacts.updatePhone': typeof contactsUpdatePhoneInput;
	'contacts.deletePhone': typeof contactsDeletePhoneInput;
	'contacts.listAddresses': typeof contactsListAddressesInput;
	'contacts.addAddress': typeof contactsAddAddressInput;
	'contacts.updateAddress': typeof contactsUpdateAddressInput;
	'contacts.deleteAddress': typeof contactsDeleteAddressInput;
	'contacts.listWebsites': typeof contactsListWebsitesInput;
	'contacts.addWebsite': typeof contactsAddWebsiteInput;
	'contacts.updateWebsite': typeof contactsUpdateWebsiteInput;
	'contacts.deleteWebsite': typeof contactsDeleteWebsiteInput;
	'contacts.listCustomValues': typeof contactsListCustomValuesInput;
	'contacts.setCustomValue': typeof contactsSetCustomValueInput;
	'contacts.deleteCustomValue': typeof contactsDeleteCustomValueInput;
	'contacts.listTags': typeof contactsListTagsInput;
	'contacts.addTag': typeof contactsAddTagInput;
	'contacts.removeTag': typeof contactsRemoveTagInput;
	'contacts.listCompanies': typeof contactsListCompaniesInput;
	'contacts.addCompany': typeof contactsAddCompanyInput;
	'contacts.removeCompany': typeof contactsRemoveCompanyInput;
	'contacts.listDeals': typeof contactsListDealsInput;
	'contacts.listTasks': typeof contactsListTasksInput;
	'contacts.listMeetings': typeof contactsListMeetingsInput;
	'contacts.listHistory': typeof contactsListHistoryInput;
	'companies.list': typeof companiesListInput;
	'companies.get': typeof companiesGetInput;
	'companies.create': typeof companiesCreateInput;
	'companies.update': typeof companiesUpdateInput;
	'companies.delete': typeof companiesDeleteInput;
	'companies.logCall': typeof companiesLogCallInput;
	'companies.addNote': typeof companiesAddNoteInput;
	'companies.listEmails': typeof companiesListEmailsInput;
	'companies.addEmail': typeof companiesAddEmailInput;
	'companies.updateEmail': typeof companiesUpdateEmailInput;
	'companies.deleteEmail': typeof companiesDeleteEmailInput;
	'companies.listPhones': typeof companiesListPhonesInput;
	'companies.addPhone': typeof companiesAddPhoneInput;
	'companies.updatePhone': typeof companiesUpdatePhoneInput;
	'companies.deletePhone': typeof companiesDeletePhoneInput;
	'companies.listAddresses': typeof companiesListAddressesInput;
	'companies.addAddress': typeof companiesAddAddressInput;
	'companies.updateAddress': typeof companiesUpdateAddressInput;
	'companies.deleteAddress': typeof companiesDeleteAddressInput;
	'companies.listWebsites': typeof companiesListWebsitesInput;
	'companies.addWebsite': typeof companiesAddWebsiteInput;
	'companies.updateWebsite': typeof companiesUpdateWebsiteInput;
	'companies.deleteWebsite': typeof companiesDeleteWebsiteInput;
	'companies.listCustomValues': typeof companiesListCustomValuesInput;
	'companies.setCustomValue': typeof companiesSetCustomValueInput;
	'companies.deleteCustomValue': typeof companiesDeleteCustomValueInput;
	'companies.listTags': typeof companiesListTagsInput;
	'companies.addTag': typeof companiesAddTagInput;
	'companies.removeTag': typeof companiesRemoveTagInput;
	'companies.listEmployees': typeof companiesListEmployeesInput;
	'companies.listDeals': typeof companiesListDealsInput;
	'companies.listTasks': typeof companiesListTasksInput;
	'companies.listMeetings': typeof companiesListMeetingsInput;
	'companies.listHistory': typeof companiesListHistoryInput;
	'sectors.list': typeof sectorsListInput;
	'sectors.create': typeof sectorsCreateInput;
	'sectors.update': typeof sectorsUpdateInput;
	'sectors.delete': typeof sectorsDeleteInput;
	'contactTags.list': typeof contactTagsListInput;
	'contactTags.create': typeof contactTagsCreateInput;
	'contactTags.update': typeof contactTagsUpdateInput;
	'contactTags.delete': typeof contactTagsDeleteInput;
	'companyTags.list': typeof companyTagsListInput;
	'companyTags.create': typeof companyTagsCreateInput;
	'companyTags.update': typeof companyTagsUpdateInput;
	'companyTags.delete': typeof companyTagsDeleteInput;
	'dealTags.list': typeof dealTagsListInput;
	'dealTags.create': typeof dealTagsCreateInput;
	'dealTags.update': typeof dealTagsUpdateInput;
	'dealTags.delete': typeof dealTagsDeleteInput;
	'dealSources.list': typeof dealSourcesListInput;
	'dealSources.create': typeof dealSourcesCreateInput;
	'dealSources.update': typeof dealSourcesUpdateInput;
	'dealSources.delete': typeof dealSourcesDeleteInput;
	'lossReasons.list': typeof lossReasonsListInput;
	'lossReasons.create': typeof lossReasonsCreateInput;
	'lossReasons.update': typeof lossReasonsUpdateInput;
	'lossReasons.delete': typeof lossReasonsDeleteInput;
	'winReasons.list': typeof winReasonsListInput;
	'winReasons.create': typeof winReasonsCreateInput;
	'winReasons.update': typeof winReasonsUpdateInput;
	'winReasons.delete': typeof winReasonsDeleteInput;
	'deals.list': typeof dealsListInput;
	'deals.get': typeof dealsGetInput;
	'deals.create': typeof dealsCreateInput;
	'deals.update': typeof dealsUpdateInput;
	'deals.move': typeof dealsMoveInput;
	'deals.close': typeof dealsCloseInput;
	'deals.delete': typeof dealsDeleteInput;
	'deals.logCall': typeof dealsLogCallInput;
	'deals.addNote': typeof dealsAddNoteInput;
	'deals.listCustomValues': typeof dealsListCustomValuesInput;
	'deals.setCustomValue': typeof dealsSetCustomValueInput;
	'deals.deleteCustomValue': typeof dealsDeleteCustomValueInput;
	'deals.listTags': typeof dealsListTagsInput;
	'deals.addTag': typeof dealsAddTagInput;
	'deals.removeTag': typeof dealsRemoveTagInput;
	'deals.listContacts': typeof dealsListContactsInput;
	'deals.listCompanies': typeof dealsListCompaniesInput;
	'deals.listProducts': typeof dealsListProductsInput;
	'deals.addProduct': typeof dealsAddProductInput;
	'deals.updateProduct': typeof dealsUpdateProductInput;
	'deals.removeProduct': typeof dealsRemoveProductInput;
	'deals.listMeetings': typeof dealsListMeetingsInput;
	'deals.listHistory': typeof dealsListHistoryInput;
	'pipelines.list': typeof pipelinesListInput;
	'pipelines.get': typeof pipelinesGetInput;
	'pipelines.create': typeof pipelinesCreateInput;
	'pipelines.update': typeof pipelinesUpdateInput;
	'pipelines.delete': typeof pipelinesDeleteInput;
	'pipelines.listStages': typeof pipelinesListStagesInput;
	'pipelines.createStage': typeof pipelinesCreateStageInput;
	'pipelines.updateStage': typeof pipelinesUpdateStageInput;
	'pipelines.deleteStage': typeof pipelinesDeleteStageInput;
	'quotes.list': typeof quotesListInput;
	'quotes.get': typeof quotesGetInput;
	'quotes.create': typeof quotesCreateInput;
	'quotes.update': typeof quotesUpdateInput;
	'quotes.delete': typeof quotesDeleteInput;
	'quotes.accept': typeof quotesAcceptInput;
	'quotes.reject': typeof quotesRejectInput;
	'quotes.markPaid': typeof quotesMarkPaidInput;
	'quotes.publish': typeof quotesPublishInput;
	'quotes.cancel': typeof quotesCancelInput;
	'quotes.setPending': typeof quotesSetPendingInput;
	'quotes.setDraft': typeof quotesSetDraftInput;
	'quotes.send': typeof quotesSendInput;
	'quotes.getStats': typeof quotesGetStatsInput;
	'tasks.list': typeof tasksListInput;
	'tasks.get': typeof tasksGetInput;
	'tasks.create': typeof tasksCreateInput;
	'tasks.createWithGuests': typeof tasksCreateWithGuestsInput;
	'tasks.update': typeof tasksUpdateInput;
	'tasks.setGuests': typeof tasksSetGuestsInput;
	'tasks.complete': typeof tasksCompleteInput;
	'tasks.delete': typeof tasksDeleteInput;
	'taskTypes.list': typeof taskTypesListInput;
	'taskTypes.create': typeof taskTypesCreateInput;
	'taskTypes.update': typeof taskTypesUpdateInput;
	'taskTypes.delete': typeof taskTypesDeleteInput;
	'taskTypes.listStages': typeof taskTypesListStagesInput;
	'calls.list': typeof callsListInput;
	'calls.get': typeof callsGetInput;
	'calls.log': typeof callsLogInput;
	'calls.update': typeof callsUpdateInput;
	'calls.delete': typeof callsDeleteInput;
	'notes.list': typeof notesListInput;
	'products.list': typeof productsListInput;
	'products.get': typeof productsGetInput;
	'products.create': typeof productsCreateInput;
	'products.update': typeof productsUpdateInput;
	'products.delete': typeof productsDeleteInput;
	'products.listCategories': typeof productsListCategoriesInput;
	'orders.list': typeof ordersListInput;
	'orders.get': typeof ordersGetInput;
	'orders.create': typeof ordersCreateInput;
	'orders.update': typeof ordersUpdateInput;
	'orders.delete': typeof ordersDeleteInput;
	'proposals.list': typeof proposalsListInput;
	'proposals.get': typeof proposalsGetInput;
	'signatures.list': typeof signaturesListInput;
	'signatures.get': typeof signaturesGetInput;
	'signatures.getDownload': typeof signaturesGetDownloadInput;
	'campaigns.list': typeof campaignsListInput;
	'campaigns.get': typeof campaignsGetInput;
	'campaigns.listRecipients': typeof campaignsListRecipientsInput;
	'emailTemplates.list': typeof emailTemplatesListInput;
	'emailTemplates.get': typeof emailTemplatesGetInput;
	'emailTemplates.create': typeof emailTemplatesCreateInput;
	'emailTemplates.update': typeof emailTemplatesUpdateInput;
	'emailTemplates.delete': typeof emailTemplatesDeleteInput;
	'emailTemplates.listFolders': typeof emailTemplatesListFoldersInput;
	'emailTemplates.createFolder': typeof emailTemplatesCreateFolderInput;
	'emailTemplates.listCategories': typeof emailTemplatesListCategoriesInput;
	'emailTemplates.createCategory': typeof emailTemplatesCreateCategoryInput;
	'forms.list': typeof formsListInput;
	'forms.get': typeof formsGetInput;
	'automations.list': typeof automationsListInput;
	'automations.get': typeof automationsGetInput;
	'channels.list': typeof channelsListInput;
	'channels.listTemplates': typeof channelsListTemplatesInput;
	'channels.getForwarding': typeof channelsGetForwardingInput;
	'channels.setForwarding': typeof channelsSetForwardingInput;
	'conversations.list': typeof conversationsListInput;
	'conversations.get': typeof conversationsGetInput;
	'conversations.listMessages': typeof conversationsListMessagesInput;
	'conversations.start': typeof conversationsStartInput;
	'conversations.sendMessage': typeof conversationsSendMessageInput;
	'conversations.addNote': typeof conversationsAddNoteInput;
	'conversations.assign': typeof conversationsAssignInput;
	'conversations.close': typeof conversationsCloseInput;
	'conversations.reopen': typeof conversationsReopenInput;
	'conversations.snooze': typeof conversationsSnoozeInput;
	'conversations.markRead': typeof conversationsMarkReadInput;
	'conversations.setFavorite': typeof conversationsSetFavoriteInput;
	'conversations.setSpam': typeof conversationsSetSpamInput;
	'conversations.setBot': typeof conversationsSetBotInput;
	'conversations.addTags': typeof conversationsAddTagsInput;
	'conversations.removeTag': typeof conversationsRemoveTagInput;
	'conversations.listTags': typeof conversationsListTagsInput;
	'conversations.listSavedReplies': typeof conversationsListSavedRepliesInput;
	'conversations.launchAgent': typeof conversationsLaunchAgentInput;
	'conversations.launchChatbot': typeof conversationsLaunchChatbotInput;
	'aiAgents.list': typeof aiAgentsListInput;
	'aiAgents.get': typeof aiAgentsGetInput;
	'customFields.list': typeof customFieldsListInput;
	'customFields.get': typeof customFieldsGetInput;
	'customFields.create': typeof customFieldsCreateInput;
	'customFields.update': typeof customFieldsUpdateInput;
	'customFields.delete': typeof customFieldsDeleteInput;
	'users.list': typeof usersListInput;
	'integrations.list': typeof integrationsListInput;
	'integrations.get': typeof integrationsGetInput;
	'webhooks.list': typeof webhooksListInput;
	'webhooks.get': typeof webhooksGetInput;
	'webhooks.set': typeof webhooksSetInput;
	'webhooks.clear': typeof webhooksClearInput;
	'webhooks.activate': typeof webhooksActivateInput;
	'webhooks.deactivate': typeof webhooksDeactivateInput;
} = {
	'contacts.list': contactsListInput,
	'contacts.get': contactsGetInput,
	'contacts.create': contactsCreateInput,
	'contacts.update': contactsUpdateInput,
	'contacts.setConsent': contactsSetConsentInput,
	'contacts.setOwner': contactsSetOwnerInput,
	'contacts.delete': contactsDeleteInput,
	'contacts.merge': contactsMergeInput,
	'contacts.logCall': contactsLogCallInput,
	'contacts.addNote': contactsAddNoteInput,
	'contacts.listTypes': contactsListTypesInput,
	'contacts.listSources': contactsListSourcesInput,
	'contacts.listStatuses': contactsListStatusesInput,
	'contacts.listAttachments': contactsListAttachmentsInput,
	'contacts.listAutomations': contactsListAutomationsInput,
	'contacts.listPhoneNumbers': contactsListPhoneNumbersInput,
	'contacts.listEmails': contactsListEmailsInput,
	'contacts.addEmail': contactsAddEmailInput,
	'contacts.updateEmail': contactsUpdateEmailInput,
	'contacts.deleteEmail': contactsDeleteEmailInput,
	'contacts.listPhones': contactsListPhonesInput,
	'contacts.addPhone': contactsAddPhoneInput,
	'contacts.updatePhone': contactsUpdatePhoneInput,
	'contacts.deletePhone': contactsDeletePhoneInput,
	'contacts.listAddresses': contactsListAddressesInput,
	'contacts.addAddress': contactsAddAddressInput,
	'contacts.updateAddress': contactsUpdateAddressInput,
	'contacts.deleteAddress': contactsDeleteAddressInput,
	'contacts.listWebsites': contactsListWebsitesInput,
	'contacts.addWebsite': contactsAddWebsiteInput,
	'contacts.updateWebsite': contactsUpdateWebsiteInput,
	'contacts.deleteWebsite': contactsDeleteWebsiteInput,
	'contacts.listCustomValues': contactsListCustomValuesInput,
	'contacts.setCustomValue': contactsSetCustomValueInput,
	'contacts.deleteCustomValue': contactsDeleteCustomValueInput,
	'contacts.listTags': contactsListTagsInput,
	'contacts.addTag': contactsAddTagInput,
	'contacts.removeTag': contactsRemoveTagInput,
	'contacts.listCompanies': contactsListCompaniesInput,
	'contacts.addCompany': contactsAddCompanyInput,
	'contacts.removeCompany': contactsRemoveCompanyInput,
	'contacts.listDeals': contactsListDealsInput,
	'contacts.listTasks': contactsListTasksInput,
	'contacts.listMeetings': contactsListMeetingsInput,
	'contacts.listHistory': contactsListHistoryInput,
	'companies.list': companiesListInput,
	'companies.get': companiesGetInput,
	'companies.create': companiesCreateInput,
	'companies.update': companiesUpdateInput,
	'companies.delete': companiesDeleteInput,
	'companies.logCall': companiesLogCallInput,
	'companies.addNote': companiesAddNoteInput,
	'companies.listEmails': companiesListEmailsInput,
	'companies.addEmail': companiesAddEmailInput,
	'companies.updateEmail': companiesUpdateEmailInput,
	'companies.deleteEmail': companiesDeleteEmailInput,
	'companies.listPhones': companiesListPhonesInput,
	'companies.addPhone': companiesAddPhoneInput,
	'companies.updatePhone': companiesUpdatePhoneInput,
	'companies.deletePhone': companiesDeletePhoneInput,
	'companies.listAddresses': companiesListAddressesInput,
	'companies.addAddress': companiesAddAddressInput,
	'companies.updateAddress': companiesUpdateAddressInput,
	'companies.deleteAddress': companiesDeleteAddressInput,
	'companies.listWebsites': companiesListWebsitesInput,
	'companies.addWebsite': companiesAddWebsiteInput,
	'companies.updateWebsite': companiesUpdateWebsiteInput,
	'companies.deleteWebsite': companiesDeleteWebsiteInput,
	'companies.listCustomValues': companiesListCustomValuesInput,
	'companies.setCustomValue': companiesSetCustomValueInput,
	'companies.deleteCustomValue': companiesDeleteCustomValueInput,
	'companies.listTags': companiesListTagsInput,
	'companies.addTag': companiesAddTagInput,
	'companies.removeTag': companiesRemoveTagInput,
	'companies.listEmployees': companiesListEmployeesInput,
	'companies.listDeals': companiesListDealsInput,
	'companies.listTasks': companiesListTasksInput,
	'companies.listMeetings': companiesListMeetingsInput,
	'companies.listHistory': companiesListHistoryInput,
	'sectors.list': sectorsListInput,
	'sectors.create': sectorsCreateInput,
	'sectors.update': sectorsUpdateInput,
	'sectors.delete': sectorsDeleteInput,
	'contactTags.list': contactTagsListInput,
	'contactTags.create': contactTagsCreateInput,
	'contactTags.update': contactTagsUpdateInput,
	'contactTags.delete': contactTagsDeleteInput,
	'companyTags.list': companyTagsListInput,
	'companyTags.create': companyTagsCreateInput,
	'companyTags.update': companyTagsUpdateInput,
	'companyTags.delete': companyTagsDeleteInput,
	'dealTags.list': dealTagsListInput,
	'dealTags.create': dealTagsCreateInput,
	'dealTags.update': dealTagsUpdateInput,
	'dealTags.delete': dealTagsDeleteInput,
	'dealSources.list': dealSourcesListInput,
	'dealSources.create': dealSourcesCreateInput,
	'dealSources.update': dealSourcesUpdateInput,
	'dealSources.delete': dealSourcesDeleteInput,
	'lossReasons.list': lossReasonsListInput,
	'lossReasons.create': lossReasonsCreateInput,
	'lossReasons.update': lossReasonsUpdateInput,
	'lossReasons.delete': lossReasonsDeleteInput,
	'winReasons.list': winReasonsListInput,
	'winReasons.create': winReasonsCreateInput,
	'winReasons.update': winReasonsUpdateInput,
	'winReasons.delete': winReasonsDeleteInput,
	'deals.list': dealsListInput,
	'deals.get': dealsGetInput,
	'deals.create': dealsCreateInput,
	'deals.update': dealsUpdateInput,
	'deals.move': dealsMoveInput,
	'deals.close': dealsCloseInput,
	'deals.delete': dealsDeleteInput,
	'deals.logCall': dealsLogCallInput,
	'deals.addNote': dealsAddNoteInput,
	'deals.listCustomValues': dealsListCustomValuesInput,
	'deals.setCustomValue': dealsSetCustomValueInput,
	'deals.deleteCustomValue': dealsDeleteCustomValueInput,
	'deals.listTags': dealsListTagsInput,
	'deals.addTag': dealsAddTagInput,
	'deals.removeTag': dealsRemoveTagInput,
	'deals.listContacts': dealsListContactsInput,
	'deals.listCompanies': dealsListCompaniesInput,
	'deals.listProducts': dealsListProductsInput,
	'deals.addProduct': dealsAddProductInput,
	'deals.updateProduct': dealsUpdateProductInput,
	'deals.removeProduct': dealsRemoveProductInput,
	'deals.listMeetings': dealsListMeetingsInput,
	'deals.listHistory': dealsListHistoryInput,
	'pipelines.list': pipelinesListInput,
	'pipelines.get': pipelinesGetInput,
	'pipelines.create': pipelinesCreateInput,
	'pipelines.update': pipelinesUpdateInput,
	'pipelines.delete': pipelinesDeleteInput,
	'pipelines.listStages': pipelinesListStagesInput,
	'pipelines.createStage': pipelinesCreateStageInput,
	'pipelines.updateStage': pipelinesUpdateStageInput,
	'pipelines.deleteStage': pipelinesDeleteStageInput,
	'quotes.list': quotesListInput,
	'quotes.get': quotesGetInput,
	'quotes.create': quotesCreateInput,
	'quotes.update': quotesUpdateInput,
	'quotes.delete': quotesDeleteInput,
	'quotes.accept': quotesAcceptInput,
	'quotes.reject': quotesRejectInput,
	'quotes.markPaid': quotesMarkPaidInput,
	'quotes.publish': quotesPublishInput,
	'quotes.cancel': quotesCancelInput,
	'quotes.setPending': quotesSetPendingInput,
	'quotes.setDraft': quotesSetDraftInput,
	'quotes.send': quotesSendInput,
	'quotes.getStats': quotesGetStatsInput,
	'tasks.list': tasksListInput,
	'tasks.get': tasksGetInput,
	'tasks.create': tasksCreateInput,
	'tasks.createWithGuests': tasksCreateWithGuestsInput,
	'tasks.update': tasksUpdateInput,
	'tasks.setGuests': tasksSetGuestsInput,
	'tasks.complete': tasksCompleteInput,
	'tasks.delete': tasksDeleteInput,
	'taskTypes.list': taskTypesListInput,
	'taskTypes.create': taskTypesCreateInput,
	'taskTypes.update': taskTypesUpdateInput,
	'taskTypes.delete': taskTypesDeleteInput,
	'taskTypes.listStages': taskTypesListStagesInput,
	'calls.list': callsListInput,
	'calls.get': callsGetInput,
	'calls.log': callsLogInput,
	'calls.update': callsUpdateInput,
	'calls.delete': callsDeleteInput,
	'notes.list': notesListInput,
	'products.list': productsListInput,
	'products.get': productsGetInput,
	'products.create': productsCreateInput,
	'products.update': productsUpdateInput,
	'products.delete': productsDeleteInput,
	'products.listCategories': productsListCategoriesInput,
	'orders.list': ordersListInput,
	'orders.get': ordersGetInput,
	'orders.create': ordersCreateInput,
	'orders.update': ordersUpdateInput,
	'orders.delete': ordersDeleteInput,
	'proposals.list': proposalsListInput,
	'proposals.get': proposalsGetInput,
	'signatures.list': signaturesListInput,
	'signatures.get': signaturesGetInput,
	'signatures.getDownload': signaturesGetDownloadInput,
	'campaigns.list': campaignsListInput,
	'campaigns.get': campaignsGetInput,
	'campaigns.listRecipients': campaignsListRecipientsInput,
	'emailTemplates.list': emailTemplatesListInput,
	'emailTemplates.get': emailTemplatesGetInput,
	'emailTemplates.create': emailTemplatesCreateInput,
	'emailTemplates.update': emailTemplatesUpdateInput,
	'emailTemplates.delete': emailTemplatesDeleteInput,
	'emailTemplates.listFolders': emailTemplatesListFoldersInput,
	'emailTemplates.createFolder': emailTemplatesCreateFolderInput,
	'emailTemplates.listCategories': emailTemplatesListCategoriesInput,
	'emailTemplates.createCategory': emailTemplatesCreateCategoryInput,
	'forms.list': formsListInput,
	'forms.get': formsGetInput,
	'automations.list': automationsListInput,
	'automations.get': automationsGetInput,
	'channels.list': channelsListInput,
	'channels.listTemplates': channelsListTemplatesInput,
	'channels.getForwarding': channelsGetForwardingInput,
	'channels.setForwarding': channelsSetForwardingInput,
	'conversations.list': conversationsListInput,
	'conversations.get': conversationsGetInput,
	'conversations.listMessages': conversationsListMessagesInput,
	'conversations.start': conversationsStartInput,
	'conversations.sendMessage': conversationsSendMessageInput,
	'conversations.addNote': conversationsAddNoteInput,
	'conversations.assign': conversationsAssignInput,
	'conversations.close': conversationsCloseInput,
	'conversations.reopen': conversationsReopenInput,
	'conversations.snooze': conversationsSnoozeInput,
	'conversations.markRead': conversationsMarkReadInput,
	'conversations.setFavorite': conversationsSetFavoriteInput,
	'conversations.setSpam': conversationsSetSpamInput,
	'conversations.setBot': conversationsSetBotInput,
	'conversations.addTags': conversationsAddTagsInput,
	'conversations.removeTag': conversationsRemoveTagInput,
	'conversations.listTags': conversationsListTagsInput,
	'conversations.listSavedReplies': conversationsListSavedRepliesInput,
	'conversations.launchAgent': conversationsLaunchAgentInput,
	'conversations.launchChatbot': conversationsLaunchChatbotInput,
	'aiAgents.list': aiAgentsListInput,
	'aiAgents.get': aiAgentsGetInput,
	'customFields.list': customFieldsListInput,
	'customFields.get': customFieldsGetInput,
	'customFields.create': customFieldsCreateInput,
	'customFields.update': customFieldsUpdateInput,
	'customFields.delete': customFieldsDeleteInput,
	'users.list': usersListInput,
	'integrations.list': integrationsListInput,
	'integrations.get': integrationsGetInput,
	'webhooks.list': webhooksListInput,
	'webhooks.get': webhooksGetInput,
	'webhooks.set': webhooksSetInput,
	'webhooks.clear': webhooksClearInput,
	'webhooks.activate': webhooksActivateInput,
	'webhooks.deactivate': webhooksDeactivateInput,
};
const contactsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outContactDynamic),
});
const contactsGetOutput = z.looseObject({
	id: reference.nullish(),
	owner: z.string().nullish(),
	owner_id: reference.nullish(),
	owner_name: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	full_name: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	status: z.string().nullish(),
	title: z.string().nullish(),
	company_id: reference.nullish(),
	company: z.string().nullish(),
	company_name: z.string().nullish(),
	contact_type: z.string().nullish(),
	contact_source: z.string().nullish(),
	analytics_source: z.string().nullish(),
	gclid: z.string().nullish(),
	fbclid: z.string().nullish(),
	emails: z.array(outContactEmail).nullish(),
	phones: z.array(outContactPhone).nullish(),
	addresses: z.array(outContactAddress).nullish(),
	picture_url: z.string().nullish(),
	custom_fields: z.array(outCustomFieldValue).nullish(),
	other_companies: z.string().nullish(),
	tags: z.string().nullish(),
	description: z.string().nullish(),
	remarks: z.string().nullish(),
	summary: z.string().nullish(),
	message: z.string().nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
	last_contact: z.string().nullish(),
	gdpr_accept: z.boolean().nullish(),
	websites: z.array(outContactWebsite).nullish(),
	medium: z.string().nullish(),
	channel: z.string().nullish(),
	linkedin_url: z.string().nullish(),
	birthday: z.string().nullish(),
	lead_scoring: numeric.nullish(),
	facebook_url: z.string().nullish(),
	twitter_url: z.string().nullish(),
	instagram_url: z.string().nullish(),
	taxpayer_identification_number: z.string().nullish(),
	unsubscribed: z.boolean().nullish(),
	reason_unsubscribed: z.string().nullish(),
	gdpr_acceptance_date: z.string().nullish(),
	country: z.string().nullish(),
	utm_campaign: z.string().nullish(),
	utm_content: z.string().nullish(),
	utm_medium: z.string().nullish(),
	utm_source: z.string().nullish(),
	utm_term: z.string().nullish(),
	contact_sector: z.string().nullish(),
	tags_color: z.array(
		z.looseObject({
			id: reference.nullish(),
			tag: z.string().nullish(),
			color: z.string().nullish(),
		}),
	),
	last_seen: z.string().nullish(),
	unsubscribed_whatsapp: z.boolean().nullish(),
	timezone: z.string().nullish(),
	referrer: z.string().nullish(),
	facebookads_detail_info: z.record(z.string(), z.json()).nullish(),
	gdpr_revoke_date: z.string().nullish(),
	local_time: z.string().nullish(),
	whatsapp_id: reference.nullish(),
	tiktok_username: z.string().nullish(),
	address_country: z.string().nullish(),
	address_city: z.string().nullish(),
	tag_added_at: z.string().nullish(),
});
const contactsCreateOutput = z.looseObject({
	id: reference,
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	full_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	company_id: reference.nullish(),
});
const contactsUpdateOutput = z.looseObject({
	id: reference,
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	full_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	company_id: reference.nullish(),
});
const contactsSetConsentOutput = z.looseObject({
	id: reference,
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	full_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	company_id: reference.nullish(),
});
const contactsSetOwnerOutput = openReply;
const contactsDeleteOutput = z.null();
const contactsMergeOutput = z.looseObject({
	message: z.string().nullish(),
	surviving_contact_id: reference.nullish(),
	merged_contact_ids: z.array(reference),
});
const contactsLogCallOutput = outCallSerializerV2;
const contactsAddNoteOutput = outNote;
const contactsListTypesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outContactTypePublicV2),
});
const contactsListSourcesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outContactSourcePublicV2),
});
const contactsListStatusesOutput = openReply;
const contactsListAttachmentsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outAttachmentPublicV2),
});
const contactsListAutomationsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outAutomationPublicV2),
});
const contactsListPhoneNumbersOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outInboxPhoneNumberBase),
});
const contactsListEmailsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outContactEmail),
});
const contactsAddEmailOutput = outContactEmail;
const contactsUpdateEmailOutput = outContactEmail;
const contactsDeleteEmailOutput = z.null();
const contactsListPhonesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outContactPhone),
});
const contactsAddPhoneOutput = outContactPhone;
const contactsUpdatePhoneOutput = outContactPhone;
const contactsDeletePhoneOutput = z.null();
const contactsListAddressesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outContactAddress),
});
const contactsAddAddressOutput = outContactAddress;
const contactsUpdateAddressOutput = outContactAddress;
const contactsDeleteAddressOutput = z.null();
const contactsListWebsitesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outContactWebsite),
});
const contactsAddWebsiteOutput = outContactWebsite;
const contactsUpdateWebsiteOutput = outContactWebsite;
const contactsDeleteWebsiteOutput = z.null();
const contactsListCustomValuesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCustomFieldValue),
});
const contactsSetCustomValueOutput = outCustomFieldValue;
const contactsDeleteCustomValueOutput = z.null();
const contactsListTagsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outTag),
});
const contactsAddTagOutput = outTag;
const contactsRemoveTagOutput = z.null();
const contactsListCompaniesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outOtherCompanies),
});
const contactsAddCompanyOutput = outOtherCompanies;
const contactsRemoveCompanyOutput = z.null();
const contactsListDealsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outDealDynamic),
});
const contactsListTasksOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outTaskDynamic),
});
const contactsListMeetingsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outTaskDynamic),
});
const contactsListHistoryOutput = z.null();
const companiesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCompanyDynamic),
});
const companiesGetOutput = outCompanyDynamic;
const companiesCreateOutput = outCompanyDynamicSerializerSub;
const companiesUpdateOutput = outCompanyDynamicSerializerSub;
const companiesDeleteOutput = z.null();
const companiesLogCallOutput = outCallSerializerV2;
const companiesAddNoteOutput = outNote;
const companiesListEmailsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCompanyEmail),
});
const companiesAddEmailOutput = outCompanyEmail;
const companiesUpdateEmailOutput = outCompanyEmail;
const companiesDeleteEmailOutput = z.null();
const companiesListPhonesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCompanyPhone),
});
const companiesAddPhoneOutput = outCompanyPhone;
const companiesUpdatePhoneOutput = outCompanyPhone;
const companiesDeletePhoneOutput = z.null();
const companiesListAddressesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCompanyAddress),
});
const companiesAddAddressOutput = outCompanyAddress;
const companiesUpdateAddressOutput = outCompanyAddress;
const companiesDeleteAddressOutput = z.null();
const companiesListWebsitesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCompanyWebsite),
});
const companiesAddWebsiteOutput = outCompanyWebsite;
const companiesUpdateWebsiteOutput = outCompanyWebsite;
const companiesDeleteWebsiteOutput = z.null();
const companiesListCustomValuesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCustomFieldValue),
});
const companiesSetCustomValueOutput = outCustomFieldValue;
const companiesDeleteCustomValueOutput = z.null();
const companiesListTagsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outTag),
});
const companiesAddTagOutput = outTagSerializerSub;
const companiesRemoveTagOutput = z.null();
const companiesListEmployeesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCompanyEmployeeContact),
});
const companiesListDealsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outDealDynamic),
});
const companiesListTasksOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outTaskDynamic),
});
const companiesListMeetingsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outTaskDynamic),
});
const companiesListHistoryOutput = z.null();
const sectorsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCompanySector),
});
const sectorsCreateOutput = outCompanySector;
const sectorsUpdateOutput = outCompanySector;
const sectorsDeleteOutput = z.null();
const contactTagsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outTag),
});
const contactTagsCreateOutput = outTag;
const contactTagsUpdateOutput = outTag;
const contactTagsDeleteOutput = z.null();
const companyTagsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outTag),
});
const companyTagsCreateOutput = outTag;
const companyTagsUpdateOutput = outTag;
const companyTagsDeleteOutput = z.null();
const dealTagsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outTag),
});
const dealTagsCreateOutput = outTag;
const dealTagsUpdateOutput = outTag;
const dealTagsDeleteOutput = z.null();
const dealSourcesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outDealSource),
});
const dealSourcesCreateOutput = outDealSource;
const dealSourcesUpdateOutput = outDealSource;
const dealSourcesDeleteOutput = z.null();
const lossReasonsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outDealLossReason),
});
const lossReasonsCreateOutput = outDealLossReason;
const lossReasonsUpdateOutput = outDealLossReason;
const lossReasonsDeleteOutput = z.null();
const winReasonsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outDealWonReason),
});
const winReasonsCreateOutput = outDealWonReason;
const winReasonsUpdateOutput = outDealWonReason;
const winReasonsDeleteOutput = z.null();
const dealsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outDealDynamic),
});
const dealsGetOutput = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	owner_id: reference.nullish(),
	owner: z.string().nullish(),
	owner_name: z.string().nullish(),
	name: z.string().nullish(),
	amount: z.string().nullish(),
	currency: z.string().nullish(),
	contact_id: reference.nullish(),
	contact: z.string().nullish(),
	contact_name: z.string().nullish(),
	contact_email: z.string().nullish(),
	contact_phone: z.string().nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
	expected_closed_date: z.string().nullish(),
	actual_closed_date: z.string().nullish(),
	company_id: reference.nullish(),
	company: z.string().nullish(),
	company_name: z.string().nullish(),
	source: numeric.nullish(),
	deal_source_id: reference.nullish(),
	deal_source: z.string().nullish(),
	status: numeric.nullish(),
	stages_duration: z.array(
		z.looseObject({
			stage_id: reference.nullish(),
			stage_name: z.string().nullish(),
			stage_position: numeric.nullish(),
			stage_duration: z
				.looseObject({
					days: numeric.nullish(),
					hours: numeric.nullish(),
					minutes: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	status_desc: z.string().nullish(),
	probability: numeric.nullish(),
	probability_desc: z.string().nullish(),
	pipeline_stage_id: reference.nullish(),
	pipeline_stage_desc: z.string().nullish(),
	pipeline_id: reference.nullish(),
	pipeline_desc: z.string().nullish(),
	tags: z.string().nullish(),
	tags_color: z.array(
		z.looseObject({
			id: reference.nullish(),
			tag: z.string().nullish(),
			color: z.string().nullish(),
		}),
	),
	remarks: z.string().nullish(),
	custom_fields: z.array(outCustomFieldValue).nullish(),
	products: z.array(outDealProduct).nullish(),
	lost_reason: z.string().nullish(),
	won_deal_reason: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	relevant_closed_date: z.string().nullish(),
	amount_currency: z.string().nullish(),
	budget: z.string().nullish(),
	creation_source: z.string().nullish(),
	recurrence_frequency: z.string().nullish(),
	recurrence_interval: numeric.nullish(),
});
const dealsCreateOutput = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	owner_id: reference.nullish(),
	owner: z.string().nullish(),
	owner_name: z.string().nullish(),
	name: z.string().nullish(),
	amount: z.string().nullish(),
	currency: z.string().nullish(),
	contact_id: reference.nullish(),
	contact: z.string().nullish(),
	contact_name: z.string().nullish(),
	contact_email: z.string().nullish(),
	contact_phone: z.string().nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
	expected_closed_date: z.string().nullish(),
	actual_closed_date: z.string().nullish(),
	company_id: reference.nullish(),
	company: z.string().nullish(),
	company_name: z.string().nullish(),
	source: numeric.nullish(),
	deal_source_id: reference.nullish(),
	deal_source: z.string().nullish(),
	status: numeric.nullish(),
	stages_duration: z.array(
		z.looseObject({
			stage_id: reference.nullish(),
			stage_name: z.string().nullish(),
			stage_position: numeric.nullish(),
			stage_duration: z
				.looseObject({
					days: numeric.nullish(),
					hours: numeric.nullish(),
					minutes: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	status_desc: z.string().nullish(),
	probability: numeric.nullish(),
	probability_desc: z.string().nullish(),
	pipeline_stage_id: reference.nullish(),
	pipeline_stage_desc: z.string().nullish(),
	pipeline_id: reference.nullish(),
	pipeline_desc: z.string().nullish(),
	tags: z.string().nullish(),
	tags_color: z.array(
		z.looseObject({
			id: reference.nullish(),
			tag: z.string().nullish(),
			color: z.string().nullish(),
		}),
	),
	remarks: z.string().nullish(),
	custom_fields: z.array(outCustomFieldValue).nullish(),
	products: z.array(outDealProduct).nullish(),
	lost_reason: z.string().nullish(),
	won_deal_reason: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	budget: z.string().nullish(),
	creation_source: z.string().nullish(),
});
const dealsUpdateOutput = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	owner_id: reference.nullish(),
	owner: z.string().nullish(),
	owner_name: z.string().nullish(),
	name: z.string().nullish(),
	amount: z.string().nullish(),
	currency: z.string().nullish(),
	contact_id: reference.nullish(),
	contact: z.string().nullish(),
	contact_name: z.string().nullish(),
	contact_email: z.string().nullish(),
	contact_phone: z.string().nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
	expected_closed_date: z.string().nullish(),
	actual_closed_date: z.string().nullish(),
	company_id: reference.nullish(),
	company: z.string().nullish(),
	company_name: z.string().nullish(),
	source: numeric.nullish(),
	deal_source_id: reference.nullish(),
	deal_source: z.string().nullish(),
	status: numeric.nullish(),
	stages_duration: z.array(
		z.looseObject({
			stage_id: reference.nullish(),
			stage_name: z.string().nullish(),
			stage_position: numeric.nullish(),
			stage_duration: z
				.looseObject({
					days: numeric.nullish(),
					hours: numeric.nullish(),
					minutes: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	status_desc: z.string().nullish(),
	probability: numeric.nullish(),
	probability_desc: z.string().nullish(),
	pipeline_stage_id: reference.nullish(),
	pipeline_stage_desc: z.string().nullish(),
	pipeline_id: reference.nullish(),
	pipeline_desc: z.string().nullish(),
	tags: z.string().nullish(),
	tags_color: z.array(
		z.looseObject({
			id: reference.nullish(),
			tag: z.string().nullish(),
			color: z.string().nullish(),
		}),
	),
	remarks: z.string().nullish(),
	custom_fields: z.array(outCustomFieldValue).nullish(),
	products: z.array(outDealProduct).nullish(),
	lost_reason: z.string().nullish(),
	won_deal_reason: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	budget: z.string().nullish(),
	creation_source: z.string().nullish(),
});
const dealsMoveOutput = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	owner_id: reference.nullish(),
	owner: z.string().nullish(),
	owner_name: z.string().nullish(),
	name: z.string().nullish(),
	amount: z.string().nullish(),
	currency: z.string().nullish(),
	contact_id: reference.nullish(),
	contact: z.string().nullish(),
	contact_name: z.string().nullish(),
	contact_email: z.string().nullish(),
	contact_phone: z.string().nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
	expected_closed_date: z.string().nullish(),
	actual_closed_date: z.string().nullish(),
	company_id: reference.nullish(),
	company: z.string().nullish(),
	company_name: z.string().nullish(),
	source: numeric.nullish(),
	deal_source_id: reference.nullish(),
	deal_source: z.string().nullish(),
	status: numeric.nullish(),
	stages_duration: z.array(
		z.looseObject({
			stage_id: reference.nullish(),
			stage_name: z.string().nullish(),
			stage_position: numeric.nullish(),
			stage_duration: z
				.looseObject({
					days: numeric.nullish(),
					hours: numeric.nullish(),
					minutes: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	status_desc: z.string().nullish(),
	probability: numeric.nullish(),
	probability_desc: z.string().nullish(),
	pipeline_stage_id: reference.nullish(),
	pipeline_stage_desc: z.string().nullish(),
	pipeline_id: reference.nullish(),
	pipeline_desc: z.string().nullish(),
	tags: z.string().nullish(),
	tags_color: z.array(
		z.looseObject({
			id: reference.nullish(),
			tag: z.string().nullish(),
			color: z.string().nullish(),
		}),
	),
	remarks: z.string().nullish(),
	custom_fields: z.array(outCustomFieldValue).nullish(),
	products: z.array(outDealProduct).nullish(),
	lost_reason: z.string().nullish(),
	won_deal_reason: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	budget: z.string().nullish(),
	creation_source: z.string().nullish(),
});
const dealsCloseOutput = outCloseDeal;
const dealsDeleteOutput = z.null();
const dealsLogCallOutput = outCallSerializerV2;
const dealsAddNoteOutput = outNote;
const dealsListCustomValuesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCustomFieldValue),
});
const dealsSetCustomValueOutput = outCustomFieldValue;
const dealsDeleteCustomValueOutput = z.null();
const dealsListTagsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outTag),
});
const dealsAddTagOutput = outTagSerializerSub;
const dealsRemoveTagOutput = z.null();
const dealsListContactsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outContactDynamic),
});
const dealsListCompaniesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCompanyDynamic),
});
const dealsListProductsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outDealProduct),
});
const dealsAddProductOutput = outDealProduct;
const dealsUpdateProductOutput = outDealProduct;
const dealsRemoveProductOutput = z.null();
const dealsListMeetingsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outTaskDynamic),
});
const dealsListHistoryOutput = z.null();
const pipelinesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outDealPipeline),
});
const pipelinesGetOutput = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	user_company: z.string().nullish(),
	name: z.string().nullish(),
	stages: z.array(outDealPipelineStage),
	is_default: z.boolean().nullish(),
	user_default: z.boolean().nullish(),
	who_can_view: numeric.nullish(),
	authorized_users: z.array(z.string()).nullish(),
	authorized_roles: z.array(z.string()).nullish(),
	authorized_workgroup: z.string().nullish(),
});
const pipelinesCreateOutput = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	user_company: z.string().nullish(),
	name: z.string().nullish(),
	stages: z.array(outDealPipelineStage),
	is_default: z.boolean().nullish(),
	user_default: z.boolean().nullish(),
	who_can_view: numeric.nullish(),
	authorized_users: z.array(z.string()).nullish(),
	authorized_roles: z.array(z.string()).nullish(),
	authorized_workgroup: z.string().nullish(),
});
const pipelinesUpdateOutput = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	user_company: z.string().nullish(),
	name: z.string().nullish(),
	stages: z.array(outDealPipelineStage),
	is_default: z.boolean().nullish(),
	user_default: z.boolean().nullish(),
	who_can_view: numeric.nullish(),
	authorized_users: z.array(z.string()).nullish(),
	authorized_roles: z.array(z.string()).nullish(),
	authorized_workgroup: z.string().nullish(),
});
const pipelinesDeleteOutput = z.null();
const pipelinesListStagesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outDealPipelineStage),
});
const pipelinesCreateStageOutput = outDealPipelineStage;
const pipelinesUpdateStageOutput = outDealPipelineStage;
const pipelinesDeleteStageOutput = z.null();
const quotesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outBudgetDynamic),
});
const quotesGetOutput = z.looseObject({
	id: reference.nullish(),
	owner: numeric.nullish(),
	owner_name: z.string().nullish(),
	budget_number: numeric.nullish(),
	name: z.string().nullish(),
	created: z.string().nullish(),
	status: z.string().nullish(),
	expiration_date: z.string().nullish(),
	url: z.string().nullish(),
	preview_url: z.string().nullish(),
	pdf_url: z.string().nullish(),
	contact: z.string().nullish(),
	company: z.string().nullish(),
	deal: z.string().nullish(),
	comments: z.string().nullish(),
	purchase_terms: z.string().nullish(),
	details: z.string().nullish(),
	note: z.string().nullish(),
	items: z.array(outBudgetProduct),
	budget_taxes: z.array(numeric).nullish(),
	budget_code: z.string().nullish(),
	currency: z.string().nullish(),
	amount: z.string().nullish(),
	products_picture: z.boolean().nullish(),
	products_description: z.boolean().nullish(),
	owner_email: z.string().nullish(),
	business_name: z.string().nullish(),
	trade_name: z.string().nullish(),
	tax_id: reference.nullish(),
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	country: z.string().nullish(),
	postal_code: z.string().nullish(),
	phone: z.string().nullish(),
	email: z.string().nullish(),
	website: z.string().nullish(),
	template_name: z.string().nullish(),
	template_id: reference.nullish(),
	payment_type: z.string().nullish(),
	business_profile_id: reference.nullish(),
	show_purchase_terms: z.boolean().nullish(),
	global_discount_percentage: z.string().nullish(),
	global_discount_amount: z.string().nullish(),
	allow_response_after_expiry: z.boolean().nullish(),
	owner_id: reference.nullish(),
	business_profile: z.string().nullish(),
});
const quotesCreateOutput = z.looseObject({
	id: reference.nullish(),
	owner: numeric.nullish(),
	owner_name: z.string().nullish(),
	budget_number: numeric.nullish(),
	name: z.string().nullish(),
	created: z.string().nullish(),
	status: z.string().nullish(),
	expiration_date: z.string().nullish(),
	url: z.string().nullish(),
	preview_url: z.string().nullish(),
	pdf_url: z.string().nullish(),
	preview_url_v2: z.string().nullish(),
	contact: numeric.nullish(),
	company: numeric.nullish(),
	deal: numeric.nullish(),
	project: numeric.nullish(),
	comments: z.string().nullish(),
	purchase_terms: z.string().nullish(),
	details: z.string().nullish(),
	note: z.string().nullish(),
	items: z.array(outBudgetProduct),
	privacy_policy: z.string().nullish(),
	budget_taxes: z.array(numeric).nullish(),
	budget_code: z.string().nullish(),
	currency: z.string().nullish(),
	amount: z.string().nullish(),
	amount_user: z.string().nullish(),
	products_picture: z.boolean().nullish(),
	products_description: z.boolean().nullish(),
	hide_discounts: z.boolean().nullish(),
	hide_taxes: z.boolean().nullish(),
	owner_email: z.string().nullish(),
	owner_phone: z.string().nullish(),
	business_name: z.string().nullish(),
	trade_name: z.string().nullish(),
	tax_id: reference.nullish(),
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	country: z.string().nullish(),
	postal_code: z.string().nullish(),
	phone: z.string().nullish(),
	email: z.string().nullish(),
	website: z.string().nullish(),
	logo: z.string().nullish(),
	primary_color: z.string().nullish(),
	secondary_color: z.string().nullish(),
	show_decimals: z.boolean().nullish(),
	template_name_hidden: z.boolean().nullish(),
	template_cant_hidden: z.boolean().nullish(),
	template_price_hidden: z.boolean().nullish(),
	template_discount_hidden: z.boolean().nullish(),
	template_tax_hidden: z.boolean().nullish(),
	template_subtotal_hidden: z.boolean().nullish(),
	template_total_hidden: z.boolean().nullish(),
	template_name: z.string().nullish(),
	template_cant: z.string().nullish(),
	template_price: z.string().nullish(),
	template_discount: z.string().nullish(),
	template_tax: z.string().nullish(),
	template_subtotal: z.string().nullish(),
	template_total: z.string().nullish(),
	orientation_pdf: z.string().nullish(),
	font_pdf: z.string().nullish(),
	template_type: z.string().nullish(),
	template_id: reference.nullish(),
	payment_type: z.string().nullish(),
	create_deal: z.boolean().nullish(),
	id_pipeline: z.string().nullish(),
	id_pipeline_stage: z.string().nullish(),
	payment_budget: z.boolean().nullish(),
	list_permitted_payments: z.string().nullish(),
	business_profile_id: reference.nullish(),
	is_new_budget: z.boolean().nullish(),
	show_privacy_policy: z.boolean().nullish(),
	show_purchase_terms: z.boolean().nullish(),
	show_client_notes: z.boolean().nullish(),
	show_comments: z.boolean().nullish(),
	global_discount_percentage: z.string().nullish(),
	global_discount_amount: z.string().nullish(),
	rejected_description: z.string().nullish(),
	token: z.string().nullish(),
	hide_total: z.boolean().nullish(),
	win_deal_on_accepted: z.boolean().nullish(),
	allow_response_after_expiry: z.boolean().nullish(),
});
const quotesUpdateOutput = z.looseObject({
	id: reference.nullish(),
	owner: numeric.nullish(),
	owner_name: z.string().nullish(),
	budget_number: numeric.nullish(),
	name: z.string().nullish(),
	created: z.string().nullish(),
	status: z.string().nullish(),
	expiration_date: z.string().nullish(),
	url: z.string().nullish(),
	preview_url: z.string().nullish(),
	pdf_url: z.string().nullish(),
	preview_url_v2: z.string().nullish(),
	contact: numeric.nullish(),
	company: numeric.nullish(),
	deal: numeric.nullish(),
	project: numeric.nullish(),
	comments: z.string().nullish(),
	purchase_terms: z.string().nullish(),
	details: z.string().nullish(),
	note: z.string().nullish(),
	items: z.array(outBudgetProduct),
	privacy_policy: z.string().nullish(),
	budget_taxes: z.array(numeric).nullish(),
	budget_code: z.string().nullish(),
	currency: z.string().nullish(),
	amount: z.string().nullish(),
	amount_user: z.string().nullish(),
	products_picture: z.boolean().nullish(),
	products_description: z.boolean().nullish(),
	hide_discounts: z.boolean().nullish(),
	hide_taxes: z.boolean().nullish(),
	owner_email: z.string().nullish(),
	owner_phone: z.string().nullish(),
	business_name: z.string().nullish(),
	trade_name: z.string().nullish(),
	tax_id: reference.nullish(),
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	country: z.string().nullish(),
	postal_code: z.string().nullish(),
	phone: z.string().nullish(),
	email: z.string().nullish(),
	website: z.string().nullish(),
	logo: z.string().nullish(),
	primary_color: z.string().nullish(),
	secondary_color: z.string().nullish(),
	show_decimals: z.boolean().nullish(),
	template_name_hidden: z.boolean().nullish(),
	template_cant_hidden: z.boolean().nullish(),
	template_price_hidden: z.boolean().nullish(),
	template_discount_hidden: z.boolean().nullish(),
	template_tax_hidden: z.boolean().nullish(),
	template_subtotal_hidden: z.boolean().nullish(),
	template_total_hidden: z.boolean().nullish(),
	template_name: z.string().nullish(),
	template_cant: z.string().nullish(),
	template_price: z.string().nullish(),
	template_discount: z.string().nullish(),
	template_tax: z.string().nullish(),
	template_subtotal: z.string().nullish(),
	template_total: z.string().nullish(),
	orientation_pdf: z.string().nullish(),
	font_pdf: z.string().nullish(),
	template_type: z.string().nullish(),
	template_id: reference.nullish(),
	payment_type: z.string().nullish(),
	create_deal: z.boolean().nullish(),
	id_pipeline: z.string().nullish(),
	id_pipeline_stage: z.string().nullish(),
	payment_budget: z.boolean().nullish(),
	list_permitted_payments: z.string().nullish(),
	business_profile_id: reference.nullish(),
	is_new_budget: z.boolean().nullish(),
	show_privacy_policy: z.boolean().nullish(),
	show_purchase_terms: z.boolean().nullish(),
	show_client_notes: z.boolean().nullish(),
	show_comments: z.boolean().nullish(),
	global_discount_percentage: z.string().nullish(),
	global_discount_amount: z.string().nullish(),
	rejected_description: z.string().nullish(),
	token: z.string().nullish(),
	hide_total: z.boolean().nullish(),
	win_deal_on_accepted: z.boolean().nullish(),
	allow_response_after_expiry: z.boolean().nullish(),
});
const quotesDeleteOutput = z.null();
const quotesAcceptOutput = openReply;
const quotesRejectOutput = openReply;
const quotesMarkPaidOutput = openReply;
const quotesPublishOutput = openReply;
const quotesCancelOutput = openReply;
const quotesSetPendingOutput = openReply;
const quotesSetDraftOutput = openReply;
const quotesSendOutput = openReply;
const quotesGetStatsOutput = z.looseObject({
	id: reference.nullish(),
	owner: numeric.nullish(),
	owner_name: z.string().nullish(),
	budget_number: numeric.nullish(),
	name: z.string().nullish(),
	created: z.string().nullish(),
	status: z.string().nullish(),
	expiration_date: z.string().nullish(),
	url: z.string().nullish(),
	preview_url: z.string().nullish(),
	pdf_url: z.string().nullish(),
	contact: z.string().nullish(),
	company: z.string().nullish(),
	deal: z.string().nullish(),
	comments: z.string().nullish(),
	purchase_terms: z.string().nullish(),
	details: z.string().nullish(),
	note: z.string().nullish(),
	items: z.array(outBudgetProduct),
	budget_taxes: z.array(numeric).nullish(),
	budget_code: z.string().nullish(),
	currency: z.string().nullish(),
	amount: z.string().nullish(),
	products_picture: z.boolean().nullish(),
	products_description: z.boolean().nullish(),
	owner_email: z.string().nullish(),
	business_name: z.string().nullish(),
	trade_name: z.string().nullish(),
	tax_id: reference.nullish(),
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	country: z.string().nullish(),
	postal_code: z.string().nullish(),
	phone: z.string().nullish(),
	email: z.string().nullish(),
	website: z.string().nullish(),
	template_name: z.string().nullish(),
	template_id: reference.nullish(),
	payment_type: z.string().nullish(),
	business_profile_id: reference.nullish(),
	show_purchase_terms: z.boolean().nullish(),
	global_discount_percentage: z.string().nullish(),
	global_discount_amount: z.string().nullish(),
	allow_response_after_expiry: z.boolean().nullish(),
	owner_id: reference.nullish(),
	business_profile: z.string().nullish(),
});
const tasksListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outTaskDynamic),
});
const tasksGetOutput = outTaskCtf2Dynamic;
const tasksCreateOutput = outTaskCtf2;
const tasksCreateWithGuestsOutput = outTaskCtf2;
const tasksUpdateOutput = outTaskCtf2;
const tasksSetGuestsOutput = outTaskCtf2;
const tasksCompleteOutput = outTaskDynamic;
const tasksDeleteOutput = z.null();
const taskTypesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outTaskType),
});
const taskTypesCreateOutput = outTaskType;
const taskTypesUpdateOutput = outTaskType;
const taskTypesDeleteOutput = z.null();
const taskTypesListStagesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outTaskStage),
});
const callsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCall),
});
const callsGetOutput = outCall;
const callsLogOutput = outCall;
const callsUpdateOutput = outCall;
const callsDeleteOutput = z.null();
const notesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outNotePublicV2),
});
const productsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outProductDynamic),
});
const productsGetOutput = outProductDynamic;
const productsCreateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	created: z.string().nullish(),
	price: z.string().nullish(),
	currency: z.string().nullish(),
	currency_format: z.string().nullish(),
	owner: numeric.nullish(),
	sku: z.string().nullish(),
	modified: z.string().nullish(),
	categories: z.array(z.json()).nullish(),
	sub_categories: z.array(z.json()).nullish(),
	product_picture_url: z.string().nullish(),
	term_length: z.string().nullish(),
	source: z.string().nullish(),
	payment: z.string().nullish(),
	payment_period: z.string().nullish(),
	custom_fields: z.array(outProductCustomFieldValue).nullish(),
	all_categories: z.array(z.record(z.string(), z.json())),
	all_subcategories: z.array(z.record(z.string(), z.json())),
	logo: z.string().nullish(),
	picture_url: z.string().nullish(),
	owner_name: z.string().nullish(),
	product_url_external: z.string().nullish(),
	product_url: z.string().nullish(),
	tax: z.string().nullish(),
	taxes: z.string().nullish(),
	discount_amount: z.string().nullish(),
	discount_type: z.string().nullish(),
	active: z.boolean().nullish(),
	type: z.string().nullish(),
	owner_picture: z.string().nullish(),
});
const productsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	created: z.string().nullish(),
	price: z.string().nullish(),
	currency: z.string().nullish(),
	currency_format: z.string().nullish(),
	owner: numeric.nullish(),
	sku: z.string().nullish(),
	modified: z.string().nullish(),
	categories: z.array(z.json()).nullish(),
	sub_categories: z.array(z.json()).nullish(),
	product_picture_url: z.string().nullish(),
	term_length: z.string().nullish(),
	source: z.string().nullish(),
	payment: z.string().nullish(),
	payment_period: z.string().nullish(),
	custom_fields: z.array(outProductCustomFieldValue).nullish(),
	all_categories: z.array(z.record(z.string(), z.json())),
	all_subcategories: z.array(z.record(z.string(), z.json())),
	logo: z.string().nullish(),
	picture_url: z.string().nullish(),
	owner_name: z.string().nullish(),
	product_url_external: z.string().nullish(),
	product_url: z.string().nullish(),
	tax: z.string().nullish(),
	taxes: z.string().nullish(),
	discount_amount: z.string().nullish(),
	discount_type: z.string().nullish(),
	active: z.boolean().nullish(),
	type: z.string().nullish(),
	owner_picture: z.string().nullish(),
});
const productsDeleteOutput = z.null();
const productsListCategoriesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outProductCategoryDynamic),
});
const ordersListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outOrderSerializer2DynamicCft2),
});
const ordersGetOutput = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	company: z.string().nullish(),
	contact: numeric.nullish(),
	status: z.string().nullish(),
	order_date: z.string().nullish(),
	abandoned_date: z.string().nullish(),
	cart_id: reference.nullish(),
	order_id: reference.nullish(),
	visitor_key: z.string().nullish(),
	ecommerce: z.string().nullish(),
	shop_name: z.string().nullish(),
	order_url: z.string().nullish(),
	coupon: numeric.nullish(),
	currency: z.string().nullish(),
	items: z.array(outItem),
	order_price: z.string().nullish(),
	store: z.string().nullish(),
	coupon_tags: z.array(z.string()).nullish(),
	order_tags: z.array(z.string()).nullish(),
	contact_data: z.string().nullish(),
	deal_data: z.string().nullish(),
});
const ordersCreateOutput = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	company: z.string().nullish(),
	contact: numeric.nullish(),
	status: z.string().nullish(),
	order_date: z.string().nullish(),
	abandoned_date: z.string().nullish(),
	cart_id: reference.nullish(),
	order_id: reference.nullish(),
	visitor_key: z.string().nullish(),
	ecommerce: z.string().nullish(),
	shop_name: z.string().nullish(),
	order_url: z.string().nullish(),
	coupon: numeric.nullish(),
	currency: z.string().nullish(),
	items: z.array(outItem),
	order_price: z.string().nullish(),
	store: z.string().nullish(),
	coupon_tags: z.array(z.string()).nullish(),
	order_tags: z.array(z.string()).nullish(),
	contact_data: z.string().nullish(),
	deal_data: z.string().nullish(),
});
const ordersUpdateOutput = z.looseObject({
	url: z.string().nullish(),
	id: reference.nullish(),
	company: z.string().nullish(),
	contact: numeric.nullish(),
	status: z.string().nullish(),
	order_date: z.string().nullish(),
	abandoned_date: z.string().nullish(),
	cart_id: reference.nullish(),
	order_id: reference.nullish(),
	visitor_key: z.string().nullish(),
	ecommerce: z.string().nullish(),
	shop_name: z.string().nullish(),
	order_url: z.string().nullish(),
	coupon: numeric.nullish(),
	currency: z.string().nullish(),
	items: z.array(outItem),
	order_price: z.string().nullish(),
	store: z.string().nullish(),
	coupon_tags: z.array(z.string()).nullish(),
	order_tags: z.array(z.string()).nullish(),
	contact_data: z.string().nullish(),
	deal_data: z.string().nullish(),
});
const ordersDeleteOutput = z.null();
const proposalsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outProposalPublicV2),
});
const proposalsGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	amount: z.string().nullish(),
	currency: z.string().nullish(),
	expiration_date: z.string().nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
	contact: z
		.record(z.string(), z.union([z.string(), numeric]).nullable())
		.nullish(),
	contact_id: reference.nullish(),
	company: z
		.record(z.string(), z.union([z.string(), numeric]).nullable())
		.nullish(),
	company_id: reference.nullish(),
	deal: z.record(z.string(), z.union([z.string(), numeric])).nullish(),
	deal_id: reference.nullish(),
	owner: numeric.nullish(),
	owner_id: reference.nullish(),
	products: z.array(outProposalPublicV2Product),
	accepted_at: z.string().nullish(),
	paid_at: z.string().nullish(),
	rejected_at: z.string().nullish(),
});
const signaturesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outSignaturePublicV2),
});
const signaturesGetOutput = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	status: z.string().nullish(),
	status_display: z.string().nullish(),
	created: z.string().nullish(),
	total_signers: numeric.nullish(),
	completed_signers: numeric.nullish(),
	owner: z.record(z.string(), z.union([z.string(), numeric])).nullish(),
	signature_deadline: z.string().nullish(),
	date_all_signed: z.string().nullish(),
	rejected_on_date: z.string().nullish(),
	signers: z.array(outSignaturePublicV2Signer),
	contacts: z.array(
		z.record(z.string(), z.union([z.string(), numeric]).nullable()),
	),
	companies: z.array(
		z.record(z.string(), z.union([z.string(), numeric]).nullable()),
	),
});
const signaturesGetDownloadOutput = outSignatureDownloadResponse;
const campaignsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCampaignTransmissionDynamic),
});
const campaignsGetOutput = z.looseObject({
	id: reference.nullish(),
	owner: z.string().nullish(),
	owner_name: z.string().nullish(),
	name: z.string().nullish(),
	subject: z.string().nullish(),
	sent_date: z.string().nullish(),
	scheduled_date: z.string().nullish(),
	from_email: z.string().nullish(),
	from_name: z.string().nullish(),
	status: z.string().nullish(),
	step: numeric.nullish(),
	reply_to: z.string().nullish(),
	preheader: z.string().nullish(),
	subject_resend: z.string().nullish(),
	date_resend: z.string().nullish(),
	utm_source: z.string().nullish(),
	utm_medium: z.string().nullish(),
	utm_campaign: z.string().nullish(),
	sent: numeric.nullish(),
	delivered: numeric.nullish(),
	delivered_percent: numeric.nullish(),
	opens: numeric.nullish(),
	opens_percent: numeric.nullish(),
	clicks: numeric.nullish(),
	clicks_percent: numeric.nullish(),
	unsubscribed: numeric.nullish(),
	unsubscribed_percent: numeric.nullish(),
	bounced: numeric.nullish(),
	bounced_percent: numeric.nullish(),
	spam_complaint: numeric.nullish(),
	spam_complaint_percent: numeric.nullish(),
	is_test_ab: z.boolean().nullish(),
	winner_type: z.string().nullish(),
	end_date: z.string().nullish(),
	sample_percent: numeric.nullish(),
	engagement_timeout: numeric.nullish(),
	template_winner: z.string().nullish(),
	bodies: z.array(numeric),
	picture_url: z.string().nullish(),
	body_type: z.string().nullish(),
	owner_first_name: z.string().nullish(),
	owner_last_name: z.string().nullish(),
	created: z.string().nullish(),
	double_optin: z.boolean().nullish(),
});
const campaignsListRecipientsOutput = z.looseObject({
	id: reference.nullish(),
	owner: z.string().nullish(),
	owner_name: z.string().nullish(),
	name: z.string().nullish(),
	subject: z.string().nullish(),
	sent_date: z.string().nullish(),
	scheduled_date: z.string().nullish(),
	from_email: z.string().nullish(),
	from_name: z.string().nullish(),
	status: z.string().nullish(),
	step: numeric.nullish(),
	reply_to: z.string().nullish(),
	preheader: z.string().nullish(),
	subject_resend: z.string().nullish(),
	date_resend: z.string().nullish(),
	utm_source: z.string().nullish(),
	utm_medium: z.string().nullish(),
	utm_campaign: z.string().nullish(),
	sent: numeric.nullish(),
	delivered: numeric.nullish(),
	delivered_percent: numeric.nullish(),
	opens: numeric.nullish(),
	opens_percent: numeric.nullish(),
	clicks: numeric.nullish(),
	clicks_percent: numeric.nullish(),
	unsubscribed: numeric.nullish(),
	unsubscribed_percent: numeric.nullish(),
	bounced: numeric.nullish(),
	bounced_percent: numeric.nullish(),
	spam_complaint: numeric.nullish(),
	spam_complaint_percent: numeric.nullish(),
	is_test_ab: z.boolean().nullish(),
	winner_type: z.string().nullish(),
	end_date: z.string().nullish(),
	sample_percent: numeric.nullish(),
	engagement_timeout: numeric.nullish(),
	template_winner: z.string().nullish(),
	bodies: z.array(numeric),
	picture_url: z.string().nullish(),
	body_type: z.string().nullish(),
	owner_first_name: z.string().nullish(),
	owner_last_name: z.string().nullish(),
	created: z.string().nullish(),
	double_optin: z.boolean().nullish(),
});
const emailTemplatesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outRegularTemplateDynamic),
});
const emailTemplatesGetOutput = outRegularTemplateDynamic;
const emailTemplatesCreateOutput = outEmailTemplateCreate;
const emailTemplatesUpdateOutput = outEmailTemplateCreate;
const emailTemplatesDeleteOutput = z.null();
const emailTemplatesListFoldersOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outFolderDynamicSerializerSub),
});
const emailTemplatesCreateFolderOutput = outFolderDynamicSerializerSub;
const emailTemplatesListCategoriesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outRegularTemplateCategory),
});
const emailTemplatesCreateCategoryOutput = outRegularTemplateCategory;
const formsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outSuperFormsDynamicFields),
});
const formsGetOutput = outSuperFormsDynamicFields;
const automationsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outAutomationPublicV2),
});
const automationsGetOutput = outAutomationPublicV2;
const channelsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outInboxChannelDynamic),
});
const channelsListTemplatesOutput = z.union([
	z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			source_id: z.string().nullish(),
		}),
	),
	z.looseObject({ results: z.array(z.looseObject({})).nullish() }),
]);
const channelsGetForwardingOutput = outChannelExternalWebhookStatus;
const channelsSetForwardingOutput = outChannelExternalWebhookStatus;
const conversationsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outInboxConversationDynamic),
});
const conversationsGetOutput = z.looseObject({
	id: reference.nullish(),
	created: z.string().nullish(),
	status: z.string().nullish(),
	is_read: z.boolean().nullish(),
	tags: z.array(outInboxTag),
	bot_can_interact: z.boolean().nullish(),
	channel_id: reference.nullish(),
	owner_id: reference.nullish(),
	contact_id: reference.nullish(),
	is_favorite: z.boolean().nullish(),
});
const conversationsListMessagesOutput = outPaginatedInboxMessageDynamicList;
const conversationsStartOutput = openReply;
const conversationsSendMessageOutput = outSendInboxMessageResponse;
const conversationsAddNoteOutput = openReply;
const conversationsAssignOutput = z.looseObject({
	id: reference.nullish(),
	created: z.string().nullish(),
	status: z.string().nullish(),
	is_read: z.boolean().nullish(),
	tags: z.array(outInboxTag),
	bot_can_interact: z.boolean().nullish(),
	channel_id: reference.nullish(),
	owner_id: reference.nullish(),
	contact_id: reference.nullish(),
	is_favorite: z.boolean().nullish(),
});
const conversationsCloseOutput = z.looseObject({
	id: reference.nullish(),
	created: z.string().nullish(),
	status: z.string().nullish(),
	is_read: z.boolean().nullish(),
	tags: z.array(outInboxTag),
	bot_can_interact: z.boolean().nullish(),
	channel_id: reference.nullish(),
	owner_id: reference.nullish(),
	contact_id: reference.nullish(),
	is_favorite: z.boolean().nullish(),
});
const conversationsReopenOutput = z.looseObject({
	id: reference.nullish(),
	created: z.string().nullish(),
	status: z.string().nullish(),
	is_read: z.boolean().nullish(),
	tags: z.array(outInboxTag),
	bot_can_interact: z.boolean().nullish(),
	channel_id: reference.nullish(),
	owner_id: reference.nullish(),
	contact_id: reference.nullish(),
	is_favorite: z.boolean().nullish(),
});
const conversationsSnoozeOutput = z.looseObject({
	id: reference.nullish(),
	created: z.string().nullish(),
	status: z.string().nullish(),
	is_read: z.boolean().nullish(),
	tags: z.array(outInboxTag),
	bot_can_interact: z.boolean().nullish(),
	channel_id: reference.nullish(),
	owner_id: reference.nullish(),
	contact_id: reference.nullish(),
	is_favorite: z.boolean().nullish(),
});
const conversationsMarkReadOutput = outConversationFlags;
const conversationsSetFavoriteOutput = outConversationFlags;
const conversationsSetSpamOutput = outConversationFlags;
const conversationsSetBotOutput = outConversationFlags;
const conversationsAddTagsOutput = z.looseObject({
	id: reference.nullish(),
	tags: z.array(z.record(z.string(), z.json())),
});
const conversationsRemoveTagOutput = z.null();
const conversationsListTagsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outInboxTagDynamic),
});
const conversationsListSavedRepliesOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outSavedReplyDynamic),
});
const conversationsLaunchAgentOutput = z.looseObject({
	success: z.boolean().nullish(),
	engine: z.string().nullish(),
	agent_id: reference.nullish(),
	agent_name: z.string().nullish(),
	replaced_bot: z.boolean().nullish(),
	first_turn: z.string().nullish(),
});
const conversationsLaunchChatbotOutput = openReply;
const aiAgentsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outAIAgentPublic),
});
const aiAgentsGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	kind: z.string().nullish(),
	modality: z.string().nullish(),
	status: z.string().nullish(),
	config: z.json().nullish(),
	knowledge_mode: z.string().nullish(),
	llm_model: z.string().nullish(),
	temperature: numeric.nullish(),
	knowledge_tokens: numeric.nullish(),
	knowledge_tokens_max: numeric.nullish(),
	knowledge_bytes: numeric.nullish(),
	knowledge_bytes_max: numeric.nullish(),
	knowledge_budget: z.record(z.string(), z.json()).nullish(),
	knowledge_sources_over_budget: z.array(z.json()),
	knowledge_sources_count: numeric.nullish(),
	knowledge_bases_count: numeric.nullish(),
	channels_count: numeric.nullish(),
	tools_count: numeric.nullish(),
	has_flow: z.boolean().nullish(),
	image_understanding_enabled: z.boolean().nullish(),
	audio_understanding_enabled: z.boolean().nullish(),
	instagram_story_reel_enabled: z.boolean().nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
});
const customFieldsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCustomField),
});
const customFieldsGetOutput = outCustomField;
const customFieldsCreateOutput = outCustomField;
const customFieldsUpdateOutput = outCustomField;
const customFieldsDeleteOutput = z.null();
const usersListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outUserDynamic),
});
const integrationsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outHealthCenterIntegration),
});
const integrationsGetOutput = outHealthCenterIntegration;
const webhooksListOutput = z.array(outWebhookSlot);
const webhooksGetOutput = z.looseObject({
	entity: z.string().nullish(),
	target: z.string().nullish(),
	is_active: z.boolean().nullish(),
	events: z.array(z.string()),
});
const webhooksSetOutput = z.looseObject({
	entity: z.string().nullish(),
	target: z.string().nullish(),
	is_active: z.boolean().nullish(),
	events: z.array(z.string()),
});
const webhooksClearOutput = z.null();
const webhooksActivateOutput = z.looseObject({
	entity: z.string().nullish(),
	target: z.string().nullish(),
	is_active: z.boolean().nullish(),
	events: z.array(z.string()),
});
const webhooksDeactivateOutput = z.looseObject({
	entity: z.string().nullish(),
	target: z.string().nullish(),
	is_active: z.boolean().nullish(),
	events: z.array(z.string()),
});
export const clientifyEndpointOutputSchemas: {
	'contacts.list': typeof contactsListOutput;
	'contacts.get': typeof contactsGetOutput;
	'contacts.create': typeof contactsCreateOutput;
	'contacts.update': typeof contactsUpdateOutput;
	'contacts.setConsent': typeof contactsSetConsentOutput;
	'contacts.setOwner': typeof contactsSetOwnerOutput;
	'contacts.delete': typeof contactsDeleteOutput;
	'contacts.merge': typeof contactsMergeOutput;
	'contacts.logCall': typeof contactsLogCallOutput;
	'contacts.addNote': typeof contactsAddNoteOutput;
	'contacts.listTypes': typeof contactsListTypesOutput;
	'contacts.listSources': typeof contactsListSourcesOutput;
	'contacts.listStatuses': typeof contactsListStatusesOutput;
	'contacts.listAttachments': typeof contactsListAttachmentsOutput;
	'contacts.listAutomations': typeof contactsListAutomationsOutput;
	'contacts.listPhoneNumbers': typeof contactsListPhoneNumbersOutput;
	'contacts.listEmails': typeof contactsListEmailsOutput;
	'contacts.addEmail': typeof contactsAddEmailOutput;
	'contacts.updateEmail': typeof contactsUpdateEmailOutput;
	'contacts.deleteEmail': typeof contactsDeleteEmailOutput;
	'contacts.listPhones': typeof contactsListPhonesOutput;
	'contacts.addPhone': typeof contactsAddPhoneOutput;
	'contacts.updatePhone': typeof contactsUpdatePhoneOutput;
	'contacts.deletePhone': typeof contactsDeletePhoneOutput;
	'contacts.listAddresses': typeof contactsListAddressesOutput;
	'contacts.addAddress': typeof contactsAddAddressOutput;
	'contacts.updateAddress': typeof contactsUpdateAddressOutput;
	'contacts.deleteAddress': typeof contactsDeleteAddressOutput;
	'contacts.listWebsites': typeof contactsListWebsitesOutput;
	'contacts.addWebsite': typeof contactsAddWebsiteOutput;
	'contacts.updateWebsite': typeof contactsUpdateWebsiteOutput;
	'contacts.deleteWebsite': typeof contactsDeleteWebsiteOutput;
	'contacts.listCustomValues': typeof contactsListCustomValuesOutput;
	'contacts.setCustomValue': typeof contactsSetCustomValueOutput;
	'contacts.deleteCustomValue': typeof contactsDeleteCustomValueOutput;
	'contacts.listTags': typeof contactsListTagsOutput;
	'contacts.addTag': typeof contactsAddTagOutput;
	'contacts.removeTag': typeof contactsRemoveTagOutput;
	'contacts.listCompanies': typeof contactsListCompaniesOutput;
	'contacts.addCompany': typeof contactsAddCompanyOutput;
	'contacts.removeCompany': typeof contactsRemoveCompanyOutput;
	'contacts.listDeals': typeof contactsListDealsOutput;
	'contacts.listTasks': typeof contactsListTasksOutput;
	'contacts.listMeetings': typeof contactsListMeetingsOutput;
	'contacts.listHistory': typeof contactsListHistoryOutput;
	'companies.list': typeof companiesListOutput;
	'companies.get': typeof companiesGetOutput;
	'companies.create': typeof companiesCreateOutput;
	'companies.update': typeof companiesUpdateOutput;
	'companies.delete': typeof companiesDeleteOutput;
	'companies.logCall': typeof companiesLogCallOutput;
	'companies.addNote': typeof companiesAddNoteOutput;
	'companies.listEmails': typeof companiesListEmailsOutput;
	'companies.addEmail': typeof companiesAddEmailOutput;
	'companies.updateEmail': typeof companiesUpdateEmailOutput;
	'companies.deleteEmail': typeof companiesDeleteEmailOutput;
	'companies.listPhones': typeof companiesListPhonesOutput;
	'companies.addPhone': typeof companiesAddPhoneOutput;
	'companies.updatePhone': typeof companiesUpdatePhoneOutput;
	'companies.deletePhone': typeof companiesDeletePhoneOutput;
	'companies.listAddresses': typeof companiesListAddressesOutput;
	'companies.addAddress': typeof companiesAddAddressOutput;
	'companies.updateAddress': typeof companiesUpdateAddressOutput;
	'companies.deleteAddress': typeof companiesDeleteAddressOutput;
	'companies.listWebsites': typeof companiesListWebsitesOutput;
	'companies.addWebsite': typeof companiesAddWebsiteOutput;
	'companies.updateWebsite': typeof companiesUpdateWebsiteOutput;
	'companies.deleteWebsite': typeof companiesDeleteWebsiteOutput;
	'companies.listCustomValues': typeof companiesListCustomValuesOutput;
	'companies.setCustomValue': typeof companiesSetCustomValueOutput;
	'companies.deleteCustomValue': typeof companiesDeleteCustomValueOutput;
	'companies.listTags': typeof companiesListTagsOutput;
	'companies.addTag': typeof companiesAddTagOutput;
	'companies.removeTag': typeof companiesRemoveTagOutput;
	'companies.listEmployees': typeof companiesListEmployeesOutput;
	'companies.listDeals': typeof companiesListDealsOutput;
	'companies.listTasks': typeof companiesListTasksOutput;
	'companies.listMeetings': typeof companiesListMeetingsOutput;
	'companies.listHistory': typeof companiesListHistoryOutput;
	'sectors.list': typeof sectorsListOutput;
	'sectors.create': typeof sectorsCreateOutput;
	'sectors.update': typeof sectorsUpdateOutput;
	'sectors.delete': typeof sectorsDeleteOutput;
	'contactTags.list': typeof contactTagsListOutput;
	'contactTags.create': typeof contactTagsCreateOutput;
	'contactTags.update': typeof contactTagsUpdateOutput;
	'contactTags.delete': typeof contactTagsDeleteOutput;
	'companyTags.list': typeof companyTagsListOutput;
	'companyTags.create': typeof companyTagsCreateOutput;
	'companyTags.update': typeof companyTagsUpdateOutput;
	'companyTags.delete': typeof companyTagsDeleteOutput;
	'dealTags.list': typeof dealTagsListOutput;
	'dealTags.create': typeof dealTagsCreateOutput;
	'dealTags.update': typeof dealTagsUpdateOutput;
	'dealTags.delete': typeof dealTagsDeleteOutput;
	'dealSources.list': typeof dealSourcesListOutput;
	'dealSources.create': typeof dealSourcesCreateOutput;
	'dealSources.update': typeof dealSourcesUpdateOutput;
	'dealSources.delete': typeof dealSourcesDeleteOutput;
	'lossReasons.list': typeof lossReasonsListOutput;
	'lossReasons.create': typeof lossReasonsCreateOutput;
	'lossReasons.update': typeof lossReasonsUpdateOutput;
	'lossReasons.delete': typeof lossReasonsDeleteOutput;
	'winReasons.list': typeof winReasonsListOutput;
	'winReasons.create': typeof winReasonsCreateOutput;
	'winReasons.update': typeof winReasonsUpdateOutput;
	'winReasons.delete': typeof winReasonsDeleteOutput;
	'deals.list': typeof dealsListOutput;
	'deals.get': typeof dealsGetOutput;
	'deals.create': typeof dealsCreateOutput;
	'deals.update': typeof dealsUpdateOutput;
	'deals.move': typeof dealsMoveOutput;
	'deals.close': typeof dealsCloseOutput;
	'deals.delete': typeof dealsDeleteOutput;
	'deals.logCall': typeof dealsLogCallOutput;
	'deals.addNote': typeof dealsAddNoteOutput;
	'deals.listCustomValues': typeof dealsListCustomValuesOutput;
	'deals.setCustomValue': typeof dealsSetCustomValueOutput;
	'deals.deleteCustomValue': typeof dealsDeleteCustomValueOutput;
	'deals.listTags': typeof dealsListTagsOutput;
	'deals.addTag': typeof dealsAddTagOutput;
	'deals.removeTag': typeof dealsRemoveTagOutput;
	'deals.listContacts': typeof dealsListContactsOutput;
	'deals.listCompanies': typeof dealsListCompaniesOutput;
	'deals.listProducts': typeof dealsListProductsOutput;
	'deals.addProduct': typeof dealsAddProductOutput;
	'deals.updateProduct': typeof dealsUpdateProductOutput;
	'deals.removeProduct': typeof dealsRemoveProductOutput;
	'deals.listMeetings': typeof dealsListMeetingsOutput;
	'deals.listHistory': typeof dealsListHistoryOutput;
	'pipelines.list': typeof pipelinesListOutput;
	'pipelines.get': typeof pipelinesGetOutput;
	'pipelines.create': typeof pipelinesCreateOutput;
	'pipelines.update': typeof pipelinesUpdateOutput;
	'pipelines.delete': typeof pipelinesDeleteOutput;
	'pipelines.listStages': typeof pipelinesListStagesOutput;
	'pipelines.createStage': typeof pipelinesCreateStageOutput;
	'pipelines.updateStage': typeof pipelinesUpdateStageOutput;
	'pipelines.deleteStage': typeof pipelinesDeleteStageOutput;
	'quotes.list': typeof quotesListOutput;
	'quotes.get': typeof quotesGetOutput;
	'quotes.create': typeof quotesCreateOutput;
	'quotes.update': typeof quotesUpdateOutput;
	'quotes.delete': typeof quotesDeleteOutput;
	'quotes.accept': typeof quotesAcceptOutput;
	'quotes.reject': typeof quotesRejectOutput;
	'quotes.markPaid': typeof quotesMarkPaidOutput;
	'quotes.publish': typeof quotesPublishOutput;
	'quotes.cancel': typeof quotesCancelOutput;
	'quotes.setPending': typeof quotesSetPendingOutput;
	'quotes.setDraft': typeof quotesSetDraftOutput;
	'quotes.send': typeof quotesSendOutput;
	'quotes.getStats': typeof quotesGetStatsOutput;
	'tasks.list': typeof tasksListOutput;
	'tasks.get': typeof tasksGetOutput;
	'tasks.create': typeof tasksCreateOutput;
	'tasks.createWithGuests': typeof tasksCreateWithGuestsOutput;
	'tasks.update': typeof tasksUpdateOutput;
	'tasks.setGuests': typeof tasksSetGuestsOutput;
	'tasks.complete': typeof tasksCompleteOutput;
	'tasks.delete': typeof tasksDeleteOutput;
	'taskTypes.list': typeof taskTypesListOutput;
	'taskTypes.create': typeof taskTypesCreateOutput;
	'taskTypes.update': typeof taskTypesUpdateOutput;
	'taskTypes.delete': typeof taskTypesDeleteOutput;
	'taskTypes.listStages': typeof taskTypesListStagesOutput;
	'calls.list': typeof callsListOutput;
	'calls.get': typeof callsGetOutput;
	'calls.log': typeof callsLogOutput;
	'calls.update': typeof callsUpdateOutput;
	'calls.delete': typeof callsDeleteOutput;
	'notes.list': typeof notesListOutput;
	'products.list': typeof productsListOutput;
	'products.get': typeof productsGetOutput;
	'products.create': typeof productsCreateOutput;
	'products.update': typeof productsUpdateOutput;
	'products.delete': typeof productsDeleteOutput;
	'products.listCategories': typeof productsListCategoriesOutput;
	'orders.list': typeof ordersListOutput;
	'orders.get': typeof ordersGetOutput;
	'orders.create': typeof ordersCreateOutput;
	'orders.update': typeof ordersUpdateOutput;
	'orders.delete': typeof ordersDeleteOutput;
	'proposals.list': typeof proposalsListOutput;
	'proposals.get': typeof proposalsGetOutput;
	'signatures.list': typeof signaturesListOutput;
	'signatures.get': typeof signaturesGetOutput;
	'signatures.getDownload': typeof signaturesGetDownloadOutput;
	'campaigns.list': typeof campaignsListOutput;
	'campaigns.get': typeof campaignsGetOutput;
	'campaigns.listRecipients': typeof campaignsListRecipientsOutput;
	'emailTemplates.list': typeof emailTemplatesListOutput;
	'emailTemplates.get': typeof emailTemplatesGetOutput;
	'emailTemplates.create': typeof emailTemplatesCreateOutput;
	'emailTemplates.update': typeof emailTemplatesUpdateOutput;
	'emailTemplates.delete': typeof emailTemplatesDeleteOutput;
	'emailTemplates.listFolders': typeof emailTemplatesListFoldersOutput;
	'emailTemplates.createFolder': typeof emailTemplatesCreateFolderOutput;
	'emailTemplates.listCategories': typeof emailTemplatesListCategoriesOutput;
	'emailTemplates.createCategory': typeof emailTemplatesCreateCategoryOutput;
	'forms.list': typeof formsListOutput;
	'forms.get': typeof formsGetOutput;
	'automations.list': typeof automationsListOutput;
	'automations.get': typeof automationsGetOutput;
	'channels.list': typeof channelsListOutput;
	'channels.listTemplates': typeof channelsListTemplatesOutput;
	'channels.getForwarding': typeof channelsGetForwardingOutput;
	'channels.setForwarding': typeof channelsSetForwardingOutput;
	'conversations.list': typeof conversationsListOutput;
	'conversations.get': typeof conversationsGetOutput;
	'conversations.listMessages': typeof conversationsListMessagesOutput;
	'conversations.start': typeof conversationsStartOutput;
	'conversations.sendMessage': typeof conversationsSendMessageOutput;
	'conversations.addNote': typeof conversationsAddNoteOutput;
	'conversations.assign': typeof conversationsAssignOutput;
	'conversations.close': typeof conversationsCloseOutput;
	'conversations.reopen': typeof conversationsReopenOutput;
	'conversations.snooze': typeof conversationsSnoozeOutput;
	'conversations.markRead': typeof conversationsMarkReadOutput;
	'conversations.setFavorite': typeof conversationsSetFavoriteOutput;
	'conversations.setSpam': typeof conversationsSetSpamOutput;
	'conversations.setBot': typeof conversationsSetBotOutput;
	'conversations.addTags': typeof conversationsAddTagsOutput;
	'conversations.removeTag': typeof conversationsRemoveTagOutput;
	'conversations.listTags': typeof conversationsListTagsOutput;
	'conversations.listSavedReplies': typeof conversationsListSavedRepliesOutput;
	'conversations.launchAgent': typeof conversationsLaunchAgentOutput;
	'conversations.launchChatbot': typeof conversationsLaunchChatbotOutput;
	'aiAgents.list': typeof aiAgentsListOutput;
	'aiAgents.get': typeof aiAgentsGetOutput;
	'customFields.list': typeof customFieldsListOutput;
	'customFields.get': typeof customFieldsGetOutput;
	'customFields.create': typeof customFieldsCreateOutput;
	'customFields.update': typeof customFieldsUpdateOutput;
	'customFields.delete': typeof customFieldsDeleteOutput;
	'users.list': typeof usersListOutput;
	'integrations.list': typeof integrationsListOutput;
	'integrations.get': typeof integrationsGetOutput;
	'webhooks.list': typeof webhooksListOutput;
	'webhooks.get': typeof webhooksGetOutput;
	'webhooks.set': typeof webhooksSetOutput;
	'webhooks.clear': typeof webhooksClearOutput;
	'webhooks.activate': typeof webhooksActivateOutput;
	'webhooks.deactivate': typeof webhooksDeactivateOutput;
} = {
	'contacts.list': contactsListOutput,
	'contacts.get': contactsGetOutput,
	'contacts.create': contactsCreateOutput,
	'contacts.update': contactsUpdateOutput,
	'contacts.setConsent': contactsSetConsentOutput,
	'contacts.setOwner': contactsSetOwnerOutput,
	'contacts.delete': contactsDeleteOutput,
	'contacts.merge': contactsMergeOutput,
	'contacts.logCall': contactsLogCallOutput,
	'contacts.addNote': contactsAddNoteOutput,
	'contacts.listTypes': contactsListTypesOutput,
	'contacts.listSources': contactsListSourcesOutput,
	'contacts.listStatuses': contactsListStatusesOutput,
	'contacts.listAttachments': contactsListAttachmentsOutput,
	'contacts.listAutomations': contactsListAutomationsOutput,
	'contacts.listPhoneNumbers': contactsListPhoneNumbersOutput,
	'contacts.listEmails': contactsListEmailsOutput,
	'contacts.addEmail': contactsAddEmailOutput,
	'contacts.updateEmail': contactsUpdateEmailOutput,
	'contacts.deleteEmail': contactsDeleteEmailOutput,
	'contacts.listPhones': contactsListPhonesOutput,
	'contacts.addPhone': contactsAddPhoneOutput,
	'contacts.updatePhone': contactsUpdatePhoneOutput,
	'contacts.deletePhone': contactsDeletePhoneOutput,
	'contacts.listAddresses': contactsListAddressesOutput,
	'contacts.addAddress': contactsAddAddressOutput,
	'contacts.updateAddress': contactsUpdateAddressOutput,
	'contacts.deleteAddress': contactsDeleteAddressOutput,
	'contacts.listWebsites': contactsListWebsitesOutput,
	'contacts.addWebsite': contactsAddWebsiteOutput,
	'contacts.updateWebsite': contactsUpdateWebsiteOutput,
	'contacts.deleteWebsite': contactsDeleteWebsiteOutput,
	'contacts.listCustomValues': contactsListCustomValuesOutput,
	'contacts.setCustomValue': contactsSetCustomValueOutput,
	'contacts.deleteCustomValue': contactsDeleteCustomValueOutput,
	'contacts.listTags': contactsListTagsOutput,
	'contacts.addTag': contactsAddTagOutput,
	'contacts.removeTag': contactsRemoveTagOutput,
	'contacts.listCompanies': contactsListCompaniesOutput,
	'contacts.addCompany': contactsAddCompanyOutput,
	'contacts.removeCompany': contactsRemoveCompanyOutput,
	'contacts.listDeals': contactsListDealsOutput,
	'contacts.listTasks': contactsListTasksOutput,
	'contacts.listMeetings': contactsListMeetingsOutput,
	'contacts.listHistory': contactsListHistoryOutput,
	'companies.list': companiesListOutput,
	'companies.get': companiesGetOutput,
	'companies.create': companiesCreateOutput,
	'companies.update': companiesUpdateOutput,
	'companies.delete': companiesDeleteOutput,
	'companies.logCall': companiesLogCallOutput,
	'companies.addNote': companiesAddNoteOutput,
	'companies.listEmails': companiesListEmailsOutput,
	'companies.addEmail': companiesAddEmailOutput,
	'companies.updateEmail': companiesUpdateEmailOutput,
	'companies.deleteEmail': companiesDeleteEmailOutput,
	'companies.listPhones': companiesListPhonesOutput,
	'companies.addPhone': companiesAddPhoneOutput,
	'companies.updatePhone': companiesUpdatePhoneOutput,
	'companies.deletePhone': companiesDeletePhoneOutput,
	'companies.listAddresses': companiesListAddressesOutput,
	'companies.addAddress': companiesAddAddressOutput,
	'companies.updateAddress': companiesUpdateAddressOutput,
	'companies.deleteAddress': companiesDeleteAddressOutput,
	'companies.listWebsites': companiesListWebsitesOutput,
	'companies.addWebsite': companiesAddWebsiteOutput,
	'companies.updateWebsite': companiesUpdateWebsiteOutput,
	'companies.deleteWebsite': companiesDeleteWebsiteOutput,
	'companies.listCustomValues': companiesListCustomValuesOutput,
	'companies.setCustomValue': companiesSetCustomValueOutput,
	'companies.deleteCustomValue': companiesDeleteCustomValueOutput,
	'companies.listTags': companiesListTagsOutput,
	'companies.addTag': companiesAddTagOutput,
	'companies.removeTag': companiesRemoveTagOutput,
	'companies.listEmployees': companiesListEmployeesOutput,
	'companies.listDeals': companiesListDealsOutput,
	'companies.listTasks': companiesListTasksOutput,
	'companies.listMeetings': companiesListMeetingsOutput,
	'companies.listHistory': companiesListHistoryOutput,
	'sectors.list': sectorsListOutput,
	'sectors.create': sectorsCreateOutput,
	'sectors.update': sectorsUpdateOutput,
	'sectors.delete': sectorsDeleteOutput,
	'contactTags.list': contactTagsListOutput,
	'contactTags.create': contactTagsCreateOutput,
	'contactTags.update': contactTagsUpdateOutput,
	'contactTags.delete': contactTagsDeleteOutput,
	'companyTags.list': companyTagsListOutput,
	'companyTags.create': companyTagsCreateOutput,
	'companyTags.update': companyTagsUpdateOutput,
	'companyTags.delete': companyTagsDeleteOutput,
	'dealTags.list': dealTagsListOutput,
	'dealTags.create': dealTagsCreateOutput,
	'dealTags.update': dealTagsUpdateOutput,
	'dealTags.delete': dealTagsDeleteOutput,
	'dealSources.list': dealSourcesListOutput,
	'dealSources.create': dealSourcesCreateOutput,
	'dealSources.update': dealSourcesUpdateOutput,
	'dealSources.delete': dealSourcesDeleteOutput,
	'lossReasons.list': lossReasonsListOutput,
	'lossReasons.create': lossReasonsCreateOutput,
	'lossReasons.update': lossReasonsUpdateOutput,
	'lossReasons.delete': lossReasonsDeleteOutput,
	'winReasons.list': winReasonsListOutput,
	'winReasons.create': winReasonsCreateOutput,
	'winReasons.update': winReasonsUpdateOutput,
	'winReasons.delete': winReasonsDeleteOutput,
	'deals.list': dealsListOutput,
	'deals.get': dealsGetOutput,
	'deals.create': dealsCreateOutput,
	'deals.update': dealsUpdateOutput,
	'deals.move': dealsMoveOutput,
	'deals.close': dealsCloseOutput,
	'deals.delete': dealsDeleteOutput,
	'deals.logCall': dealsLogCallOutput,
	'deals.addNote': dealsAddNoteOutput,
	'deals.listCustomValues': dealsListCustomValuesOutput,
	'deals.setCustomValue': dealsSetCustomValueOutput,
	'deals.deleteCustomValue': dealsDeleteCustomValueOutput,
	'deals.listTags': dealsListTagsOutput,
	'deals.addTag': dealsAddTagOutput,
	'deals.removeTag': dealsRemoveTagOutput,
	'deals.listContacts': dealsListContactsOutput,
	'deals.listCompanies': dealsListCompaniesOutput,
	'deals.listProducts': dealsListProductsOutput,
	'deals.addProduct': dealsAddProductOutput,
	'deals.updateProduct': dealsUpdateProductOutput,
	'deals.removeProduct': dealsRemoveProductOutput,
	'deals.listMeetings': dealsListMeetingsOutput,
	'deals.listHistory': dealsListHistoryOutput,
	'pipelines.list': pipelinesListOutput,
	'pipelines.get': pipelinesGetOutput,
	'pipelines.create': pipelinesCreateOutput,
	'pipelines.update': pipelinesUpdateOutput,
	'pipelines.delete': pipelinesDeleteOutput,
	'pipelines.listStages': pipelinesListStagesOutput,
	'pipelines.createStage': pipelinesCreateStageOutput,
	'pipelines.updateStage': pipelinesUpdateStageOutput,
	'pipelines.deleteStage': pipelinesDeleteStageOutput,
	'quotes.list': quotesListOutput,
	'quotes.get': quotesGetOutput,
	'quotes.create': quotesCreateOutput,
	'quotes.update': quotesUpdateOutput,
	'quotes.delete': quotesDeleteOutput,
	'quotes.accept': quotesAcceptOutput,
	'quotes.reject': quotesRejectOutput,
	'quotes.markPaid': quotesMarkPaidOutput,
	'quotes.publish': quotesPublishOutput,
	'quotes.cancel': quotesCancelOutput,
	'quotes.setPending': quotesSetPendingOutput,
	'quotes.setDraft': quotesSetDraftOutput,
	'quotes.send': quotesSendOutput,
	'quotes.getStats': quotesGetStatsOutput,
	'tasks.list': tasksListOutput,
	'tasks.get': tasksGetOutput,
	'tasks.create': tasksCreateOutput,
	'tasks.createWithGuests': tasksCreateWithGuestsOutput,
	'tasks.update': tasksUpdateOutput,
	'tasks.setGuests': tasksSetGuestsOutput,
	'tasks.complete': tasksCompleteOutput,
	'tasks.delete': tasksDeleteOutput,
	'taskTypes.list': taskTypesListOutput,
	'taskTypes.create': taskTypesCreateOutput,
	'taskTypes.update': taskTypesUpdateOutput,
	'taskTypes.delete': taskTypesDeleteOutput,
	'taskTypes.listStages': taskTypesListStagesOutput,
	'calls.list': callsListOutput,
	'calls.get': callsGetOutput,
	'calls.log': callsLogOutput,
	'calls.update': callsUpdateOutput,
	'calls.delete': callsDeleteOutput,
	'notes.list': notesListOutput,
	'products.list': productsListOutput,
	'products.get': productsGetOutput,
	'products.create': productsCreateOutput,
	'products.update': productsUpdateOutput,
	'products.delete': productsDeleteOutput,
	'products.listCategories': productsListCategoriesOutput,
	'orders.list': ordersListOutput,
	'orders.get': ordersGetOutput,
	'orders.create': ordersCreateOutput,
	'orders.update': ordersUpdateOutput,
	'orders.delete': ordersDeleteOutput,
	'proposals.list': proposalsListOutput,
	'proposals.get': proposalsGetOutput,
	'signatures.list': signaturesListOutput,
	'signatures.get': signaturesGetOutput,
	'signatures.getDownload': signaturesGetDownloadOutput,
	'campaigns.list': campaignsListOutput,
	'campaigns.get': campaignsGetOutput,
	'campaigns.listRecipients': campaignsListRecipientsOutput,
	'emailTemplates.list': emailTemplatesListOutput,
	'emailTemplates.get': emailTemplatesGetOutput,
	'emailTemplates.create': emailTemplatesCreateOutput,
	'emailTemplates.update': emailTemplatesUpdateOutput,
	'emailTemplates.delete': emailTemplatesDeleteOutput,
	'emailTemplates.listFolders': emailTemplatesListFoldersOutput,
	'emailTemplates.createFolder': emailTemplatesCreateFolderOutput,
	'emailTemplates.listCategories': emailTemplatesListCategoriesOutput,
	'emailTemplates.createCategory': emailTemplatesCreateCategoryOutput,
	'forms.list': formsListOutput,
	'forms.get': formsGetOutput,
	'automations.list': automationsListOutput,
	'automations.get': automationsGetOutput,
	'channels.list': channelsListOutput,
	'channels.listTemplates': channelsListTemplatesOutput,
	'channels.getForwarding': channelsGetForwardingOutput,
	'channels.setForwarding': channelsSetForwardingOutput,
	'conversations.list': conversationsListOutput,
	'conversations.get': conversationsGetOutput,
	'conversations.listMessages': conversationsListMessagesOutput,
	'conversations.start': conversationsStartOutput,
	'conversations.sendMessage': conversationsSendMessageOutput,
	'conversations.addNote': conversationsAddNoteOutput,
	'conversations.assign': conversationsAssignOutput,
	'conversations.close': conversationsCloseOutput,
	'conversations.reopen': conversationsReopenOutput,
	'conversations.snooze': conversationsSnoozeOutput,
	'conversations.markRead': conversationsMarkReadOutput,
	'conversations.setFavorite': conversationsSetFavoriteOutput,
	'conversations.setSpam': conversationsSetSpamOutput,
	'conversations.setBot': conversationsSetBotOutput,
	'conversations.addTags': conversationsAddTagsOutput,
	'conversations.removeTag': conversationsRemoveTagOutput,
	'conversations.listTags': conversationsListTagsOutput,
	'conversations.listSavedReplies': conversationsListSavedRepliesOutput,
	'conversations.launchAgent': conversationsLaunchAgentOutput,
	'conversations.launchChatbot': conversationsLaunchChatbotOutput,
	'aiAgents.list': aiAgentsListOutput,
	'aiAgents.get': aiAgentsGetOutput,
	'customFields.list': customFieldsListOutput,
	'customFields.get': customFieldsGetOutput,
	'customFields.create': customFieldsCreateOutput,
	'customFields.update': customFieldsUpdateOutput,
	'customFields.delete': customFieldsDeleteOutput,
	'users.list': usersListOutput,
	'integrations.list': integrationsListOutput,
	'integrations.get': integrationsGetOutput,
	'webhooks.list': webhooksListOutput,
	'webhooks.get': webhooksGetOutput,
	'webhooks.set': webhooksSetOutput,
	'webhooks.clear': webhooksClearOutput,
	'webhooks.activate': webhooksActivateOutput,
	'webhooks.deactivate': webhooksDeactivateOutput,
};
