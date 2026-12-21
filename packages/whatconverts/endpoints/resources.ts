import { z } from 'zod';

const text = z.string().nullish();
const num = z.union([z.number(), z.string().regex(/^-?\d+(?:\.\d+)?$/)]);
const scalar = z.union([z.number(), z.string()]).nullish();
const flag = z
	.union([
		z.boolean(),
		z.literal(0),
		z.literal(1),
		z.literal('0'),
		z.literal('1'),
	])
	.nullish();
const page = { page_number: num.nullish(), total_pages: num.nullish() };
const profile = z.object({
	profile_id: num,
	profile_name: text,
	date_created: text,
});
const account = z.object({
	account_id: num,
	account_name: text,
	date_created: text,
	profiles: z.array(profile).nullish(),
});
const user = z.object({
	user_id: num,
	email: text,
	user_type: text,
	pending_activation: flag,
	date_created: text,
	role_name: text,
	role_id: num.nullish(),
	new_account_notifications: z.record(z.string(), flag).nullish(),
	accounts: z
		.array(
			z.object({
				account_id: num,
				account_name: text,
				role_id: num.nullish(),
				role_name: text,
				notifications: z
					.object({
						chats: flag,
						emails: flag,
						events: flag,
						other: flag,
						phone_calls: flag,
						text_messages: flag,
						transactions: flag,
						web_forms: flag,
						reports: flag,
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const role = z.object({
	role_id: num,
	role_name: text,
	role_type: text,
	lead_notifications: flag,
	permissions: z
		.record(z.string(), z.union([z.string(), z.boolean()]))
		.nullish(),
});
const common = {
	account_id: num.nullish(),
	profile_id: num.nullish(),
	profile: text,
};
const tracking = z.object({
	...common,
	phone_number_id: num,
	phone_name: text,
	tracking_number: scalar,
	tracking_number_iso_country: text,
	destination_number: scalar,
	destination_number_iso_country: text,
	swap_number: scalar,
	call_flow: scalar,
	trigger: text,
	source: text,
	medium: text,
	last_used: text,
	call_recording: flag,
	voice: flag,
	messaging: flag,
	pending_activation: flag,
});
const form = z.object({
	...common,
	form_id: num,
	form_name: text,
	attribute_type: text,
	attribute_type_value: text,
	submit_attribute_type: text,
	submit_attribute_type_value: text,
});
const attribution = {
	lead_source: text,
	lead_medium: text,
	lead_campaign: text,
	lead_content: text,
	lead_keyword: text,
	gclid: text,
	msclkid: text,
	fbclid: text,
};
const metadata = z
	// Custom lead data varies by account and may be encoded as a map or list.
	.union([z.record(z.string(), z.unknown()), z.array(z.unknown())])
	.nullish();
const journey = z.object({
	...attribution,
	type: text,
	date_created: text,
	lead_id: num.nullish(),
	lead_type: text,
	page_views: z.array(z.object({ order: num.nullish() })).nullish(),
});
// Recording, voicemail and landing URLs can carry access grants or visitor tokens.
const lead = z.object({
	...common,
	...attribution,
	lead_id: num,
	lead_type: text,
	lead_status: text,
	date_created: text,
	quotable: text,
	quote_value: scalar,
	sales_value: scalar,
	spotted_keywords: text,
	lead_score: scalar,
	lead_state: text,
	spam: flag,
	duplicate: flag,
	ip_address: text,
	notes: text,
	contact_name: text,
	contact_company_name: text,
	contact_email_address: text,
	contact_phone_number: scalar,
	email_address: text,
	phone_number: scalar,
	user_id: scalar,
	operating_system: text,
	browser: text,
	device_type: text,
	device_make: text,
	phone_name: text,
	tracking_number: scalar,
	destination_number: scalar,
	caller_number: scalar,
	caller_name: text,
	call_duration: text,
	call_duration_seconds: scalar,
	city: text,
	state: text,
	zip: scalar,
	country: text,
	answer_status: text,
	call_status: text,
	line_type: text,
	call_transcription: text,
	voicemail_transcription: text,
	message: text,
	chat_status: text,
	event_category: text,
	event_action: text,
	event_label: text,
	transaction_id: scalar,
	transaction_tax: scalar,
	transaction_shipping: scalar,
	sender_name: text,
	email_subject: text,
	email_message: text,
	last_updated: text,
	lead_analysis: metadata,
	additional_fields: metadata,
	field_mappings: metadata,
	custom_fields: metadata,
	customer_journey: z
		.union([z.array(journey), z.record(z.string(), journey)])
		.nullish(),
});
export const leads = z.object({
	...page,
	leads_per_page: num.nullish(),
	total_leads: num.nullish(),
	leads: z.array(lead),
});
export const profiles = z.object({
	...page,
	profiles_per_page: num.nullish(),
	total_profiles: num.nullish(),
	profiles: z.array(profile),
});
export const accounts = z.object({
	...page,
	accounts_per_page: num.nullish(),
	total_accounts: num.nullish(),
	accounts: z.array(account),
});
export const users = z.object({
	...page,
	users_per_page: num.nullish(),
	total_users: num.nullish(),
	users: z.array(user),
});
export const roles = z.object({
	...page,
	roles_per_page: num.nullish(),
	total_roles: num.nullish(),
	roles: z.array(role),
});
export const numbers = z.object({
	...page,
	numbers_per_page: num.nullish(),
	total_numbers: num.nullish(),
	numbers: z.array(tracking),
});
export const forms = z.object({
	...page,
	forms_per_page: num.nullish(),
	total_forms: num.nullish(),
	forms: z.array(form),
});
// Single-resource reads may use the list envelope. The role detail example uses "users".
export const roleDetail = z.union([
	role,
	roles,
	z.object({
		...page,
		roles_per_page: num.nullish(),
		total_roles: num.nullish(),
		users: z.array(role),
	}),
]);
export { account, profile, user, lead };
