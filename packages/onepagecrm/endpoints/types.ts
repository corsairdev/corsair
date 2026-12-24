import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

// OnePageCRM leaves these shapes open: custom field values and saved filters.
const value = z.unknown();
const map = z.record(z.string(), z.unknown());
const id = z.union([z.string().min(1), z.number().int()]);
const number = z.union([z.number(), z.string()]);
const User = z.looseObject({
	id: number.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	company_name: z.string().nullish(),
	account_rights: z.array(z.string()).nullish(),
	photo_url: z.string().nullish(),
	country_code: z.string().nullish(),
	bcc_email: z.string().nullish(),
	google_contacts_email: z.string().nullish(),
});
const Reminder = z.looseObject({
	type: z.string().nullish(),
	hour: number.nullish(),
});
const Deal_stage = z.looseObject({
	stage: number.nullish(),
	label: z.string().nullish(),
});
const Pipeline = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	default: z.boolean().nullish(),
	won_column_enabled: z.boolean().nullish(),
	won_column_name: z.string().nullish(),
	stages: z.array(Deal_stage).nullish(),
});
const Settings = z.looseObject({
	reminder: Reminder.nullish(),
	time_zone: z.string().nullish(),
	not_working_days: z.string().nullish(),
	date_format: z.string().nullish(),
	time_with_ampm: z.boolean().nullish(),
	listing_size: number.nullish(),
	currency: z.string().nullish(),
	currency_symbol: z.string().nullish(),
	separator: z.string().nullish(),
	delimiter: z.string().nullish(),
	popular_countries: z.array(z.string()).nullish(),
	deal_stages: z.array(Deal_stage).nullish(),
	pipelines: z.array(z.looseObject({ pipeline: Pipeline.nullish() })).nullish(),
	default_contact_type: z.string().nullish(),
	show_tidy_stream: z.boolean().nullish(),
	show_company_fields_with_contact: z.boolean().nullish(),
	company_phone_enabled: z.boolean().nullish(),
	company_url_enabled: z.boolean().nullish(),
	company_address_enabled: z.boolean().nullish(),
	company_description_enabled: z.boolean().nullish(),
	send_push_notifications: z.boolean().nullish(),
	clipper_beta: z.boolean().nullish(),
	bcc_email_enabled: z.boolean().nullish(),
});
const Cost_setup = z.looseObject({
	cost_enabled: z.boolean().nullish(),
	cost_required: z.boolean().nullish(),
	commission_base: z.string().nullish(),
	commission_percentage: number.nullish(),
});
const Custom_field = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	position: number.nullish(),
	choices: z.array(z.string()).nullish(),
});
const Company_field = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	position: number.nullish(),
	choices: z.array(z.string()).nullish(),
});
const Deal_field = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	position: number.nullish(),
	choices: z.array(z.string()).nullish(),
});
const Filter = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	conditions: z.array(z.array(z.string())).nullish(),
});
const Predefined_action = z.looseObject({
	id: number.nullish(),
	text: z.string().nullish(),
	days: number.nullish(),
});
const Bootstrap = z.looseObject({
	user_id: number.nullish(),
	user: User.nullish(),
	team: z.array(User).nullish(),
	account_type: z.string().nullish(),
	settings: Settings.nullish(),
	cost_setup: Cost_setup.nullish(),
	custom_fields: z.array(Custom_field).nullish(),
	company_fields: z.array(Company_field).nullish(),
	deal_fields: z.array(Deal_field).nullish(),
	filters: z.array(Filter).nullish(),
	call_results: map.nullish(),
	call_results_order: z.array(z.string()).nullish(),
	next_action_dates: z
		.array(
			z.looseObject({ number: number.nullish(), period: z.string().nullish() }),
		)
		.nullish(),
	predefined_actions: z.array(Predefined_action).nullish(),
	contact_titles: z.array(z.string()).nullish(),
});
const Lead_source = z.looseObject({
	id: number.nullish(),
	text: z.string().nullish(),
	counts: number.nullish(),
	total_count: number.nullish(),
	action_stream_count: number.nullish(),
	team_counts: z
		.array(
			z.looseObject({ user_id: number.nullish(), counts: number.nullish() }),
		)
		.nullish(),
});
const Status = z.looseObject({
	id: number.nullish(),
	status: z.string().nullish(),
	text: z.string().nullish(),
	description: z.string().nullish(),
	color: z.string().nullish(),
	counts: number.nullish(),
	total_count: number.nullish(),
	action_stream_count: number.nullish(),
	team_counts: z
		.array(
			z.looseObject({ user_id: number.nullish(), counts: number.nullish() }),
		)
		.nullish(),
});
const Tag = z.looseObject({
	name: z.string().nullish(),
	counts: number.nullish(),
	total_count: number.nullish(),
	action_stream_count: number.nullish(),
});
const Contacts_count = z.looseObject({
	all: z
		.looseObject({
			'1': number.nullish(),
			a: number.nullish(),
			b: number.nullish(),
			c: number.nullish(),
			d: number.nullish(),
			e: number.nullish(),
			f: number.nullish(),
			g: number.nullish(),
			h: number.nullish(),
			i: number.nullish(),
			j: number.nullish(),
			k: number.nullish(),
			l: number.nullish(),
			m: number.nullish(),
			n: number.nullish(),
			o: number.nullish(),
			p: number.nullish(),
			q: number.nullish(),
			r: number.nullish(),
			s: number.nullish(),
			t: number.nullish(),
			u: number.nullish(),
			v: number.nullish(),
			w: number.nullish(),
			x: number.nullish(),
			y: number.nullish(),
			z: number.nullish(),
			total_count: number.nullish(),
		})
		.nullish(),
	users: z
		.array(
			z.looseObject({
				'1': number.nullish(),
				a: number.nullish(),
				b: number.nullish(),
				c: number.nullish(),
				d: number.nullish(),
				e: number.nullish(),
				f: number.nullish(),
				g: number.nullish(),
				h: number.nullish(),
				i: number.nullish(),
				j: number.nullish(),
				k: number.nullish(),
				l: number.nullish(),
				m: number.nullish(),
				n: number.nullish(),
				o: number.nullish(),
				p: number.nullish(),
				q: number.nullish(),
				r: number.nullish(),
				s: number.nullish(),
				t: number.nullish(),
				u: number.nullish(),
				v: number.nullish(),
				w: number.nullish(),
				x: number.nullish(),
				y: number.nullish(),
				z: number.nullish(),
				total_count: number.nullish(),
				user_id: number.nullish(),
			}),
		)
		.nullish(),
});
const Team_stream = z.looseObject({
	all: number.nullish(),
	users: z
		.array(
			z.looseObject({ user_id: number.nullish(), counts: number.nullish() }),
		)
		.nullish(),
});
const Typed_address = z.looseObject({
	address: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip_code: z.string().nullish(),
	country_code: z.string().nullish(),
	type: z.string().nullish(),
});
const Contact = z.looseObject({
	id: number.nullish(),
	title: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	job_title: z.string().nullish(),
	starred: z.boolean().nullish(),
	photo_url: z.string().nullish(),
	company_id: number.nullish(),
	company_name: z.string().nullish(),
	urls: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				value: z.string().nullish(),
			}),
		)
		.nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				value: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				value: z.string().nullish(),
			}),
		)
		.nullish(),
	address_list: z.array(Typed_address).nullish(),
	status: z.string().nullish(),
	status_id: number.nullish(),
	tags: z.array(z.string()).nullish(),
	lead_source_id: number.nullish(),
	lead_source: z.string().nullish(),
	background: z.string().nullish(),
	owner_id: number.nullish(),
	custom_fields: z
		.array(
			z.looseObject({
				custom_field: Custom_field.nullish(),
				value: z.string().nullish(),
			}),
		)
		.nullish(),
	letter: z.string().nullish(),
	pending_deal: z.boolean().nullish(),
	total_pendings: number.nullish(),
	total_deals_count: number.nullish(),
	company_size: number.nullish(),
	sales_closed_for: z.array(z.string()).nullish(),
	closed_sales: z
		.array(
			z.looseObject({
				user_id: number.nullish(),
				closed_at: number.nullish(),
				comment: z.string().nullish(),
			}),
		)
		.nullish(),
	google_contacts_data: z
		.looseObject({
			account_email: z.string().nullish(),
			id: number.nullish(),
			saved_at: number.nullish(),
		})
		.nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
});
const Action = z.looseObject({
	id: number.nullish(),
	assignee_id: number.nullish(),
	contact_id: number.nullish(),
	text: z.string().nullish(),
	status: z.string().nullish(),
	date: z.string().nullish(),
	exact_time: number.nullish(),
	position: number.nullish(),
	done: z.boolean().nullish(),
	done_at: z.string().nullish(),
	externally_controlled: z.boolean().nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
});
const Address = z.looseObject({
	address: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip_code: z.string().nullish(),
	country_code: z.string().nullish(),
});
const Deal_item = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	cost: number.nullish(),
	price: number.nullish(),
	amount: number.nullish(),
	qty: number.nullish(),
	deal_id: number.nullish(),
	predefined_item_id: number.nullish(),
	position: number.nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
});
const Attachment = z.looseObject({
	id: number.nullish(),
	filename: z.string().nullish(),
	custom_filename: z.string().nullish(),
	pinned: z.boolean().nullish(),
	pinned_at: z.string().nullish(),
	size: number.nullish(),
	storage_provider: z.string().nullish(),
	url: z.string().nullish(),
	url_expires_at: z.string().nullish(),
	thumbnail: z.looseObject({ url: z.string().nullish() }).nullish(),
});
const Deal = z.looseObject({
	id: number.nullish(),
	contact_id: number.nullish(),
	owner_id: number.nullish(),
	pipeline_id: number.nullish(),
	sales_pipeline_id: number.nullish(),
	name: z.string().nullish(),
	text: z.string().nullish(),
	stage: number.nullish(),
	status: z.string().nullish(),
	expected_close_date: z.string().nullish(),
	close_date: z.string().nullish(),
	date: z.string().nullish(),
	amount: number.nullish(),
	months: number.nullish(),
	cost: number.nullish(),
	margin: number.nullish(),
	total_amount: number.nullish(),
	total_cost: number.nullish(),
	commission_base: z.string().nullish(),
	commission_type: z.string().nullish(),
	commission: number.nullish(),
	commission_percentage: number.nullish(),
	reason_lost_id: number.nullish(),
	deal_fields: z
		.array(
			z.looseObject({
				deal_field: Deal_field.nullish(),
				value: z.string().nullish(),
			}),
		)
		.nullish(),
	has_deal_items: z.boolean().nullish(),
	deal_items: z.array(Deal_item).nullish(),
	author: z.string().nullish(),
	has_related_notes: z.boolean().nullish(),
	attachments: z.array(Attachment).nullish(),
	contact_info: z
		.looseObject({
			contact_name: z.string().nullish(),
			company: z.string().nullish(),
		})
		.nullish(),
	owner: z
		.looseObject({
			id: number.nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
		})
		.nullish(),
	previous_pipeline_stages: map.nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
	linked_contacts: z
		.array(
			z.looseObject({
				id: number.nullish(),
				contact_name: z.string().nullish(),
				company: z.string().nullish(),
				photo_url: z.string().nullish(),
			}),
		)
		.nullish(),
});
const Company = z.looseObject({
	id: number.nullish(),
	image: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	phone: z.string().nullish(),
	photo_url: z.string().nullish(),
	url: z.string().nullish(),
	address: Address.nullish(),
	company_fields: z
		.array(
			z.looseObject({
				company_field: Company_field.nullish(),
				value: z.string().nullish(),
			}),
		)
		.nullish(),
	syncing_status: z.boolean().nullish(),
	synced_status_id: number.nullish(),
	syncing_tags: z.boolean().nullish(),
	synced_tags: z.array(z.string()).nullish(),
	contacts_count: number.nullish(),
	won_deals_count: number.nullish(),
	total_won_amount: number.nullish(),
	pending_deals_count: number.nullish(),
	total_pending_amount: number.nullish(),
	contacts: z
		.array(
			z.looseObject({
				contact: Contact.nullish(),
				next_actions: z.array(Action).nullish(),
				next_action: Action.nullish(),
				queued_actions: z.array(Action).nullish(),
				next_action_conflicts: z.array(value).nullish(),
			}),
		)
		.nullish(),
	pending_deals: z.array(z.looseObject({ deal: Deal.nullish() })).nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
});
const Note = z.looseObject({
	id: number.nullish(),
	contact_id: number.nullish(),
	text: z.string().nullish(),
	date: z.string().nullish(),
	linked_deal_id: number.nullish(),
	linked_deal_name: z.string().nullish(),
	author: z.string().nullish(),
	attachments: z.array(Attachment).nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
});
const Call = z.looseObject({
	id: number.nullish(),
	contact_id: number.nullish(),
	text: z.string().nullish(),
	call_result: z.string().nullish(),
	call_time_int: number.nullish(),
	via: z.string().nullish(),
	phone_number: z.string().nullish(),
	recording_link: z.string().nullish(),
	author: z.string().nullish(),
	attachments: z.array(Attachment).nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
	index: number.nullish(),
});
const Meeting = z.looseObject({
	id: number.nullish(),
	contact_id: number.nullish(),
	text: z.string().nullish(),
	meeting_time_int: number.nullish(),
	place: z.string().nullish(),
	author: z.string().nullish(),
	attachments: z.array(Attachment).nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
	index: number.nullish(),
});
const typed_addressInput = z.strictObject({
	address: z
		.string()
		.optional()
		.describe('Property name/number and street name'),
	city: z.string().optional().describe('Name of the city'),
	state: z.string().optional().describe('Name of the state'),
	zip_code: z.string().optional().describe('Zip code'),
	country_code: z.string().optional().describe('ISO-3166 country code'),
	type: z
		.enum(['work', 'home', 'billing', 'delivery', 'other'])
		.optional()
		.describe('Type of the address'),
});
const Relationship = z.looseObject({
	id: number.nullish(),
	relationship_type_id: number.nullish(),
	related_contacts: z
		.array(
			z.looseObject({
				variant_id: number.nullish(),
				variant_name: z.string().nullish(),
				contact_id: number.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				photo_url: z.string().nullish(),
				company_id: number.nullish(),
				company_name: z.string().nullish(),
				owner_id: number.nullish(),
			}),
		)
		.nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
});
const Relationship_Type = z.looseObject({
	id: number.nullish(),
	symmetrical: z.boolean().nullish(),
	relationship_variants: z
		.array(z.looseObject({ id: number.nullish(), name: z.string().nullish() }))
		.nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
});
const Companies_count = z.looseObject({
	all: z
		.looseObject({
			'1': number.nullish(),
			a: number.nullish(),
			b: number.nullish(),
			c: number.nullish(),
			d: number.nullish(),
			e: number.nullish(),
			f: number.nullish(),
			g: number.nullish(),
			h: number.nullish(),
			i: number.nullish(),
			j: number.nullish(),
			k: number.nullish(),
			l: number.nullish(),
			m: number.nullish(),
			n: number.nullish(),
			o: number.nullish(),
			p: number.nullish(),
			q: number.nullish(),
			r: number.nullish(),
			s: number.nullish(),
			t: number.nullish(),
			u: number.nullish(),
			v: number.nullish(),
			w: number.nullish(),
			x: number.nullish(),
			y: number.nullish(),
			z: number.nullish(),
			total_count: number.nullish(),
		})
		.nullish(),
});
const Notification = z.looseObject({
	id: number.nullish(),
	type: z.string().nullish(),
	by: z.string().nullish(),
	read: z.boolean().nullish(),
	user_id: number.nullish(),
	contact_id: number.nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
	mobile_data: z
		.looseObject({
			title: z.string().nullish(),
			body: z.string().nullish(),
			action_type: z.string().nullish(),
		})
		.nullish(),
});
const statusInput = z.strictObject({
	text: z.string().max(20).describe('Display text of the status'),
	description: z
		.string()
		.max(33)
		.optional()
		.describe('Longer description of what the status is for'),
	color: z
		.enum([
			'666666',
			'3399ff',
			'cc0000',
			'f96600',
			'000000',
			'ff00ff',
			'009900',
		])
		.describe('The color of the status (six character hex value)'),
});
const lead_sourceInput = z.strictObject({
	text: z.string().max(40).describe('Description of the lead source'),
});
const custom_fieldInput = z.strictObject({
	name: z.string().max(60).describe('Name of the custom field'),
	type: z
		.enum([
			'anniversary',
			'date',
			'multi_line_text',
			'multiple_choice',
			'number',
			'select_box',
			'single_line_text',
			'external_id',
			'section_divider',
		])
		.describe('Type of the custom field.'),
	position: z
		.number()
		.int()
		.optional()
		.describe('The position of the custom field in the list'),
	choices: z
		.array(z.string())
		.max(60)
		.optional()
		.describe(
			'A list of possible choices (for fields of type multiple_choice or select_box)',
		),
});
const company_fieldInput = z.strictObject({
	name: z.string().max(60).describe('Name of the company field'),
	type: z
		.enum([
			'date',
			'multi_line_text',
			'multiple_choice',
			'number',
			'select_box',
			'single_line_text',
			'external_id',
			'section_divider',
		])
		.describe('Type of the company field.'),
	position: z
		.number()
		.int()
		.optional()
		.describe('The position of the company field in the list'),
	choices: z
		.array(z.string())
		.max(60)
		.optional()
		.describe(
			'A list of possible choices (for fields of type multiple_choice or select_box)',
		),
});
const deal_fieldInput = z.strictObject({
	name: z.string().max(60).describe('Name of the deal field'),
	type: z
		.enum([
			'date',
			'multi_line_text',
			'multiple_choice',
			'number',
			'select_box',
			'single_line_text',
			'external_id',
			'section_divider',
		])
		.describe('Type of the deal field.'),
	position: z
		.number()
		.int()
		.optional()
		.describe('The position of the deal field in the list'),
	choices: z
		.array(z.string())
		.max(60)
		.optional()
		.describe(
			'A list of possible choices (for fields of type multiple_choice or select_box)',
		),
});
const predefined_actionInput = z.strictObject({
	text: z.string().describe('Description text of the predefined action'),
	days: z
		.number()
		.int()
		.describe('Suggested number of days until the action becomes due'),
});
const Predefined_action_group = z.looseObject({
	id: number.nullish(),
	text: z.string().nullish(),
	position: number.nullish(),
	action_ids: z.array(number).nullish(),
});
const Predefined_item = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	cost: number.nullish(),
	price: number.nullish(),
	position: number.nullish(),
	item_group_id: number.nullish(),
});
const Predefined_item_group = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	position: number.nullish(),
	count: number.nullish(),
	item_ids: z.array(number).nullish(),
});
const Webhook = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	hook_url: z.string().nullish(),
});

export const onepagecrmEndpointInputSchemas = {
	'account.getSettings': z.strictObject({}),
	'users.list': z.strictObject({}),
	'users.get': z.strictObject({ user_id: id.describe('User ID') }),
	'users.update': z.strictObject({
		user_id: id.describe('User ID'),
		body: z.strictObject({
			first_name: z.string().optional().describe('First name of the user'),
			last_name: z.string().optional().describe('Last name of the user'),
			company_name: z
				.string()
				.optional()
				.describe('Name of the company that the user works for'),
		}),
	}),
	'contacts.list': z.strictObject({
		team: z
			.boolean()
			.optional()
			.describe('Include contacts owned by other users'),
		search: z
			.string()
			.optional()
			.describe(
				'Search contacts by contact name, company name or phone number',
			),
		phone: z.string().optional().describe('Search contacts by phone number'),
		url: z.string().optional().describe('Search contacts by web address'),
		action_stream: z
			.boolean()
			.optional()
			.describe('Only return results that are also in action stream'),
		has_actions: z
			.boolean()
			.optional()
			.describe(
				'Only return contacts who are owned by the logged user, and have actions for any user (can not query by has_actions and has_actions_for_me at the same time)',
			),
		has_actions_for_me: z
			.boolean()
			.optional()
			.describe(
				'Only return contacts who are owned by, and have actions for, the logged user (can not query by has_actions and has_actions_for_me at the same time)',
			),
		has_actions_today: z
			.boolean()
			.optional()
			.describe(
				'Only return contacts who are owned by, and have actions today for, the logged user',
			),
		pending_deal: z
			.boolean()
			.optional()
			.describe('Only return contacts who have a pending deal'),
		starred: z
			.boolean()
			.optional()
			.describe('Only return contacts who are starred'),
		waiting: z
			.boolean()
			.optional()
			.describe(
				'Only return contacts, for whom I have a next action, of status waiting',
			),
		email: z
			.string()
			.optional()
			.describe(
				'Return contacts whose email matches that provided with this query param',
			),
		letter: z
			.string()
			.optional()
			.describe(
				'Return contacts whose last name begins with specified letter (or company name, if last name not present)',
			),
		custom_field_id: id
			.optional()
			.describe(
				'Filter contacts by custom field value (combine with custom_field_value)',
			),
		custom_field_value: z
			.string()
			.optional()
			.describe(
				'Filter contacts by custom field value (combine with custom_field_id)',
			),
		lead_source: z
			.string()
			.optional()
			.describe(
				'Return contacts of a specific lead source (only use one of lead_source and lead_source_id at a time)',
			),
		lead_source_id: id
			.optional()
			.describe(
				'Return contacts of a specific lead source (only use one of lead_source and lead_source_id at a time)',
			),
		status_id: id.optional().describe('Return contacts of a particular status'),
		not_linked_with: z
			.string()
			.optional()
			.describe(
				"Only return contacts who are not linked to a particular company (company's id expected here - cannot be used in conjunction with company_id param)",
			),
		owner_id: id
			.optional()
			.describe('Return contacts owned by a specific user'),
		company_id: id
			.optional()
			.describe(
				'Return contacts from a specific company (only use one of company_id, tag or filter_id at a time)',
			),
		tag: z
			.string()
			.optional()
			.describe(
				'Filter contacts by tag (only use one of company_id, tag or filter_id at a time)',
			),
		filter_id: id
			.optional()
			.describe(
				'Apply filter to contact listing (only use one of company_id, tag or filter_id at a time)',
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Include related resources alongside each contact in the response.',
			),
		date_filter: z
			.enum(['created_at', 'modified_at', 'updated_at'])
			.optional()
			.describe(
				'Signals which date field to be used for only returning resources, added or edited, in a specified date range (only to be used with since and/or until, not with...',
			),
		since: z
			.string()
			.optional()
			.describe(
				'Specifies the start of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		until: z
			.string()
			.optional()
			.describe(
				'Specifies the end of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		modified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were modified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		unmodified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were unmodified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		sort_by: z
			.enum([
				'created_at',
				'modified_at',
				'first_name',
				'last_name',
				'company_name',
				'name',
			])
			.optional()
			.describe(
				'Specify field by which to order the results (use in conjunction with order)',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Specify the order (ascending or descending) of the sort of the results (use in conjunction with sort_by)',
			),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'contacts.get': z.strictObject({ contact_id: id.describe('Contact ID') }),
	'contacts.create': z.strictObject({
		body: z.strictObject({
			title: z
				.enum(['Mr', 'Mrs', 'Ms'])
				.optional()
				.describe('The title of the contact'),
			first_name: z
				.string()
				.max(25)
				.optional()
				.describe('First name of the contact'),
			last_name: z
				.string()
				.max(25)
				.optional()
				.describe('Last name of the contact'),
			job_title: z
				.string()
				.max(1000)
				.optional()
				.describe('Job title of the contact'),
			starred: z.boolean().optional().describe('Is the contact starred?'),
			company_name: z
				.string()
				.max(55)
				.optional()
				.describe('Name of the company, to whom the contact belongs'),
			urls: z
				.array(
					z.strictObject({
						type: z
							.enum([
								'website',
								'blog',
								'twitter',
								'linkedin',
								'xing',
								'facebook',
								'google_plus',
								'other',
							])
							.optional()
							.describe('The type of URL'),
						value: z
							.string()
							.optional()
							.describe('The URL associated with the contact'),
					}),
				)
				.optional()
				.describe('URLs associated with the contact'),
			phones: z
				.array(
					z.strictObject({
						type: z
							.enum([
								'work',
								'mobile',
								'home',
								'direct',
								'fax',
								'company',
								'other',
							])
							.optional()
							.describe('The type of phone number'),
						value: z
							.string()
							.optional()
							.describe('The phone number associated with the contact'),
					}),
				)
				.optional()
				.describe('Phone numbers associated with the contact'),
			emails: z
				.array(
					z.strictObject({
						type: z
							.enum(['work', 'home', 'other'])
							.optional()
							.describe('The type of email address'),
						value: z
							.string()
							.optional()
							.describe('The email address associated with the contact'),
					}),
				)
				.optional()
				.describe('Email addresses associated with the contact'),
			address_list: z
				.array(typed_addressInput)
				.max(2)
				.optional()
				.describe('An array of contact addresses.'),
			status_id: id.optional().describe('ID of the status of the contact'),
			tags: z
				.array(z.string())
				.optional()
				.describe(
					"Tags on the contact — free-form strings from the account's tag list.",
				),
			background: z
				.string()
				.max(10240)
				.optional()
				.describe('Background infomation about the contact'),
			owner_id: id
				.optional()
				.describe('ID of the user, to whom the contact belongs.'),
			custom_fields: z
				.array(
					z.strictObject({
						custom_field: z
							.strictObject({
								id: id.optional().describe('ID of the custom field'),
							})
							.optional(),
						value: z.string().optional().describe('Value for the custom field'),
					}),
				)
				.optional()
				.describe('Extra user-configurable data fields for Contacts.'),
			next_action_name: z
				.string()
				.max(140)
				.optional()
				.describe('The first next action of the contact.'),
			next_action_date: z
				.string()
				.optional()
				.describe('asap, waiting or a date such as 2026-12-28.'),
		}),
	}),
	'contacts.update': z.strictObject({
		contact_id: id.describe('Contact ID'),
		body: z.strictObject({
			title: z
				.enum(['Mr', 'Mrs', 'Ms'])
				.optional()
				.describe('The title of the contact'),
			first_name: z
				.string()
				.max(25)
				.optional()
				.describe('First name of the contact'),
			last_name: z
				.string()
				.max(25)
				.optional()
				.describe('Last name of the contact'),
			job_title: z
				.string()
				.max(1000)
				.optional()
				.describe('Job title of the contact'),
			starred: z.boolean().optional().describe('Is the contact starred?'),
			company_id: id
				.optional()
				.describe('ID of the company, to which the contact belongs'),
			company_name: z
				.string()
				.max(55)
				.optional()
				.describe('Name of the company, to whom the contact belongs'),
			urls: z
				.array(
					z.strictObject({
						type: z
							.enum([
								'website',
								'blog',
								'twitter',
								'linkedin',
								'xing',
								'facebook',
								'google_plus',
								'other',
							])
							.optional()
							.describe('The type of URL'),
						value: z
							.string()
							.optional()
							.describe('The URL associated with the contact'),
					}),
				)
				.optional()
				.describe('URLs associated with the contact'),
			phones: z
				.array(
					z.strictObject({
						type: z
							.enum([
								'work',
								'mobile',
								'home',
								'direct',
								'fax',
								'company',
								'other',
							])
							.optional()
							.describe('The type of phone number'),
						value: z
							.string()
							.optional()
							.describe('The phone number associated with the contact'),
					}),
				)
				.optional()
				.describe('Phone numbers associated with the contact'),
			emails: z
				.array(
					z.strictObject({
						type: z
							.enum(['work', 'home', 'other'])
							.optional()
							.describe('The type of email address'),
						value: z
							.string()
							.optional()
							.describe('The email address associated with the contact'),
					}),
				)
				.optional()
				.describe('Email addresses associated with the contact'),
			address_list: z
				.array(typed_addressInput)
				.max(2)
				.optional()
				.describe('An array of contact addresses.'),
			status_id: id.optional().describe('ID of the status of the contact'),
			tags: z
				.array(z.string())
				.optional()
				.describe(
					"Tags on the contact — free-form strings from the account's tag list.",
				),
			background: z
				.string()
				.max(10240)
				.optional()
				.describe('Background infomation about the contact'),
			owner_id: id
				.optional()
				.describe('ID of the user, to whom the contact belongs.'),
			custom_fields: z
				.array(
					z.strictObject({
						custom_field: z
							.strictObject({
								id: id.optional().describe('ID of the custom field'),
							})
							.optional(),
						value: z.string().optional().describe('Value for the custom field'),
					}),
				)
				.optional()
				.describe('Extra user-configurable data fields for Contacts.'),
		}),
	}),
	'contacts.delete': z.strictObject({ contact_id: id.describe('Contact ID') }),
	'contacts.deleteMany': z.strictObject({
		ids: id.describe('Comma separated list of contact IDs, to be deleted'),
	}),
	'contacts.listAll': z.strictObject({}),
	'contacts.listAllAfter': z.strictObject({
		last_id: id.describe('Contact ID'),
	}),
	'contacts.addTag': z.strictObject({
		contact_id: id.describe('Contact ID'),
		tag_name: z.string().describe('Tag name'),
	}),
	'contacts.removeTag': z.strictObject({
		contact_id: id.describe('Contact ID'),
		tag_name: z.string().describe('Tag name'),
	}),
	'contacts.setStatus': z.strictObject({
		contact_id: id.describe('Contact ID'),
		status_id: id.describe('Status ID'),
	}),
	'contacts.setOwner': z.strictObject({
		contact_id: id.describe('Contact ID'),
		owner_id: id.describe('Owner ID'),
	}),
	'contacts.star': z.strictObject({ contact_id: id.describe('Contact ID') }),
	'contacts.unstar': z.strictObject({ contact_id: id.describe('Contact ID') }),
	'contacts.closeSalesCycle': z.strictObject({
		contact_id: id.describe('Contact ID'),
		body: z.strictObject({ comment: z.string().max(140).optional() }),
	}),
	'contacts.forceCloseSalesCycle': z.strictObject({
		contact_id: id.describe('Contact ID'),
		body: z.strictObject({ comment: z.string().max(140).optional() }),
	}),
	'contacts.reopenSalesCycle': z.strictObject({
		contact_id: id.describe('Contact ID'),
	}),
	'contacts.moveOutOfCompany': z.strictObject({
		contact_id: id.describe('Contact ID'),
		body: z.strictObject({
			company_name: z
				.string()
				.max(55)
				.optional()
				.describe(
					'The name of the company the contact is joining (leave blank to remain without a company)',
				),
		}),
	}),
	'contacts.deletePhoto': z.strictObject({
		contact_id: id.describe('Contact ID'),
	}),
	'contacts.saveToGoogleContacts': z.strictObject({
		contact_id: id.describe('Contact ID'),
	}),
	'contacts.listPinnedFiles': z.strictObject({
		contact_id: id.describe('Contact ID'),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'actionStream.list': z.strictObject({
		team: z
			.boolean()
			.optional()
			.describe('Include contacts owned by other users'),
		search: z
			.string()
			.optional()
			.describe(
				'Search contacts by contact name, company name or phone number',
			),
		phone: z.string().optional().describe('Search contacts by phone number'),
		url: z.string().optional().describe('Search contacts by web address'),
		action_stream: z
			.boolean()
			.optional()
			.describe('Only return results that are also in action stream'),
		has_actions: z
			.boolean()
			.optional()
			.describe(
				'Only return contacts who are owned by the logged user, and have actions for any user (can not query by has_actions and has_actions_for_me at the same time)',
			),
		has_actions_for_me: z
			.boolean()
			.optional()
			.describe(
				'Only return contacts who are owned by, and have actions for, the logged user (can not query by has_actions and has_actions_for_me at the same time)',
			),
		pending_deal: z
			.boolean()
			.optional()
			.describe('Only return contacts who have a pending deal'),
		starred: z
			.boolean()
			.optional()
			.describe('Only return contacts who are starred'),
		waiting: z
			.boolean()
			.optional()
			.describe(
				'Only return contacts, for whom I have a next action, of status waiting',
			),
		email: z
			.string()
			.optional()
			.describe(
				'Return contacts whose email matches that provided with this query param',
			),
		letter: z
			.string()
			.optional()
			.describe(
				'Return contacts whose last name begins with specified letter (or company name, if last name not present)',
			),
		custom_field_id: id
			.optional()
			.describe(
				'Filter contacts by custom field value (combine with custom_field_value)',
			),
		custom_field_value: z
			.string()
			.optional()
			.describe(
				'Filter contacts by custom field value (combine with custom_field_id)',
			),
		lead_source: z
			.string()
			.optional()
			.describe(
				'Return contacts of a specific lead source (only use one of lead_source and lead_source_id at a time)',
			),
		lead_source_id: id
			.optional()
			.describe(
				'Return contacts of a specific lead source (only use one of lead_source and lead_source_id at a time)',
			),
		status_id: id.optional().describe('Return contacts of a particular status'),
		owner_id: id
			.optional()
			.describe('Return contacts owned by a specific user'),
		company_id: id
			.optional()
			.describe(
				'Return contacts from a specific company (only use one of company_id, tag or filter_id at a time)',
			),
		tag: z
			.string()
			.optional()
			.describe(
				'Filter contacts by tag (only use one of company_id, tag or filter_id at a time)',
			),
		filter_id: id
			.optional()
			.describe(
				'Apply filter to contact listing (only use one of company_id, tag or filter_id at a time)',
			),
		date_filter: z
			.enum(['created_at', 'modified_at', 'updated_at'])
			.optional()
			.describe(
				'Signals which date field to be used for only returning resources, added or edited, in a specified date range (only to be used with since and/or until, not with...',
			),
		since: z
			.string()
			.optional()
			.describe(
				'Specifies the start of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		until: z
			.string()
			.optional()
			.describe(
				'Specifies the end of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		modified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were modified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		unmodified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were unmodified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		sort_by: z
			.enum([
				'created_at',
				'modified_at',
				'first_name',
				'last_name',
				'company_name',
				'name',
			])
			.optional()
			.describe(
				'Specify field by which to order the results (use in conjunction with order)',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Specify the order (ascending or descending) of the sort of the results (use in conjunction with sort_by)',
			),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'actionStream.listForTeam': z.strictObject({
		user_id: id
			.optional()
			.describe(
				'Get the action stream of another user (leave blank for entire account in a single list)',
			),
		team: z
			.boolean()
			.optional()
			.describe('Include contacts owned by other users'),
		search: z
			.string()
			.optional()
			.describe(
				'Search contacts by contact name, company name or phone number',
			),
		phone: z.string().optional().describe('Search contacts by phone number'),
		url: z.string().optional().describe('Search contacts by web address'),
		action_stream: z
			.boolean()
			.optional()
			.describe('Only return results that are also in action stream'),
		has_actions: z
			.boolean()
			.optional()
			.describe(
				'Only return contacts who are owned by the logged user, and have actions for any user (can not query by has_actions and has_actions_for_me at the same time)',
			),
		has_actions_for_me: z
			.boolean()
			.optional()
			.describe(
				'Only return contacts who are owned by, and have actions for, the logged user (can not query by has_actions and has_actions_for_me at the same time)',
			),
		pending_deal: z
			.boolean()
			.optional()
			.describe('Only return contacts who have a pending deal'),
		starred: z
			.boolean()
			.optional()
			.describe('Only return contacts who are starred'),
		waiting: z
			.boolean()
			.optional()
			.describe(
				'Only return contacts, for whom I have a next action, of status waiting',
			),
		email: z
			.string()
			.optional()
			.describe(
				'Return contacts whose email matches that provided with this query param',
			),
		letter: z
			.string()
			.optional()
			.describe(
				'Return contacts whose last name begins with specified letter (or company name, if last name not present)',
			),
		custom_field_id: id
			.optional()
			.describe(
				'Filter contacts by custom field value (combine with custom_field_value)',
			),
		custom_field_value: z
			.string()
			.optional()
			.describe(
				'Filter contacts by custom field value (combine with custom_field_id)',
			),
		lead_source: z
			.string()
			.optional()
			.describe(
				'Return contacts of a specific lead source (only use one of lead_source and lead_source_id at a time)',
			),
		lead_source_id: id
			.optional()
			.describe(
				'Return contacts of a specific lead source (only use one of lead_source and lead_source_id at a time)',
			),
		status_id: id.optional().describe('Return contacts of a particular status'),
		owner_id: id
			.optional()
			.describe('Return contacts owned by a specific user'),
		company_id: id
			.optional()
			.describe(
				'Return contacts from a specific company (only use one of company_id, tag or filter_id at a time)',
			),
		tag: z
			.string()
			.optional()
			.describe(
				'Filter contacts by tag (only use one of company_id, tag or filter_id at a time)',
			),
		filter_id: id
			.optional()
			.describe(
				'Apply filter to contact listing (only use one of company_id, tag or filter_id at a time)',
			),
		date_filter: z
			.enum(['created_at', 'modified_at', 'updated_at'])
			.optional()
			.describe(
				'Signals which date field to be used for only returning resources, added or edited, in a specified date range (only to be used with since and/or until, not with...',
			),
		since: z
			.string()
			.optional()
			.describe(
				'Specifies the start of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		until: z
			.string()
			.optional()
			.describe(
				'Specifies the end of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		modified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were modified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		unmodified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were unmodified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		sort_by: z
			.enum([
				'created_at',
				'modified_at',
				'first_name',
				'last_name',
				'company_name',
				'name',
			])
			.optional()
			.describe(
				'Specify field by which to order the results (use in conjunction with order)',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Specify the order (ascending or descending) of the sort of the results (use in conjunction with sort_by)',
			),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'relationships.list': z.strictObject({
		contact_id: id.describe('Contact ID'),
		relationship_type_id: id
			.optional()
			.describe('Return relationships of a specific type'),
		contact_id_filter: z
			.string()
			.optional()
			.describe(
				'Return relationships in which the provided contact participate',
			),
		variant_id_filter: z
			.string()
			.optional()
			.describe(
				'Return relationships in which the provided variant participate',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Search relationships by contact name or relationship-variant name',
			),
		symmetrical: z
			.boolean()
			.optional()
			.describe('Filter only symmetrical/non-symmetrical relationship types'),
		date_filter: z
			.enum(['created_at', 'modified_at', 'updated_at'])
			.optional()
			.describe(
				'Signals which date field to be used for only returning resources, added or edited, in a specified date range (only to be used with since and/or until, not with...',
			),
		since: z
			.string()
			.optional()
			.describe(
				'Specifies the start of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		until: z
			.string()
			.optional()
			.describe(
				'Specifies the end of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		modified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were modified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		unmodified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were unmodified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		sort_by: z
			.enum(['created_at', 'modified_at'])
			.optional()
			.describe(
				'Specify field by which to order the results (use in conjunction with order)',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Specify the order (ascending or descending) of the sort of the results (use in conjunction with sort_by)',
			),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'relationships.get': z.strictObject({
		contact_id: id.describe('Contact ID'),
		relationship_id: id.describe('Relationship ID'),
	}),
	'relationships.create': z.strictObject({
		contact_id: id.describe('Contact ID'),
		body: z.strictObject({
			relationship_type_id: id
				.optional()
				.describe('ID of the relationship type'),
			related_contacts: z
				.array(
					z.strictObject({
						contact_id: id.optional().describe('ID of the contact'),
						variant_id: id
							.optional()
							.describe('ID of the relationship variant'),
					}),
				)
				.min(2)
				.max(2)
				.optional()
				.describe('Related contacts with relationship variant names'),
		}),
	}),
	'relationships.replace': z.strictObject({
		contact_id: id.describe('Contact ID'),
		relationship_id: id.describe('Relationship ID'),
		body: z.strictObject({
			relationship_type_id: id
				.optional()
				.describe('ID of the relationship type'),
			related_contacts: z
				.array(
					z.strictObject({
						contact_id: id.optional().describe('ID of the contact'),
						variant_id: id
							.optional()
							.describe('ID of the relationship variant'),
					}),
				)
				.min(2)
				.max(2)
				.optional()
				.describe('Related contacts with relationship variant names'),
		}),
	}),
	'relationships.delete': z.strictObject({
		contact_id: id.describe('Contact ID'),
		relationship_id: id.describe('Relationship ID'),
	}),
	'relationshipTypes.list': z.strictObject({
		search: z
			.string()
			.optional()
			.describe('Search relationship types by relationship variants'),
		symmetrical: z
			.boolean()
			.optional()
			.describe('Filter only symmetrical/non-symmetrical relationship types'),
		date_filter: z
			.enum(['created_at', 'modified_at', 'updated_at'])
			.optional()
			.describe(
				'Signals which date field to be used for only returning resources, added or edited, in a specified date range (only to be used with since and/or until, not with...',
			),
		since: z
			.string()
			.optional()
			.describe(
				'Specifies the start of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		until: z
			.string()
			.optional()
			.describe(
				'Specifies the end of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		modified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were modified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		unmodified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were unmodified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		sort_by: z
			.enum(['created_at', 'modified_at'])
			.optional()
			.describe(
				'Specify field by which to order the results (use in conjunction with order)',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Specify the order (ascending or descending) of the sort of the results (use in conjunction with sort_by)',
			),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'relationshipTypes.get': z.strictObject({
		relationship_type_id: id.describe('Relationship type ID'),
	}),
	'relationshipTypes.create': z.strictObject({
		body: z.strictObject({
			variants: z
				.array(
					z.strictObject({
						name: z
							.string()
							.optional()
							.describe('The relationship variant name.'),
					}),
				)
				.optional()
				.describe('The relationship variants.'),
		}),
	}),
	'relationshipTypes.rename': z.strictObject({
		relationship_type_id: id.describe('Relationship type ID'),
		body: z.strictObject({
			variants: z
				.array(
					z.strictObject({
						id: id.optional().describe('ID of the relationship variant'),
						name: z
							.string()
							.optional()
							.describe('The relationship variant name.'),
					}),
				)
				.optional()
				.describe('The relationship variants.'),
		}),
	}),
	'relationshipTypes.delete': z.strictObject({
		relationship_type_id: id.describe('Relationship type ID'),
	}),
	'companies.list': z.strictObject({
		name: z.string().optional().describe('Search companies by name'),
		phone: z.string().optional().describe('Search companies by phone number'),
		letter: z
			.string()
			.optional()
			.describe('Return company whose name begins with specified letter'),
		team: z
			.boolean()
			.optional()
			.describe(
				'Include contacts owned by other users in the contact filters.',
			),
		owner_id: id
			.optional()
			.describe(
				'Return companies with at least one contact owned by a specific user',
			),
		status_id: id
			.optional()
			.describe(
				'Return companies with at least one contact of a particular status',
			),
		tag: z
			.string()
			.optional()
			.describe('Return companies with at least one contact with this tag'),
		lead_source: z
			.string()
			.optional()
			.describe(
				'Return companies with at least one contact of a specific lead source (only use one of lead_source and lead_source_id at a time)',
			),
		lead_source_id: id
			.optional()
			.describe(
				'Return companies with at least one contact of a specific lead source (only use one of lead_source and lead_source_id at a time)',
			),
		starred: z
			.boolean()
			.optional()
			.describe(
				'Return companies with at least one contact you starred (or, with false, one you have not starred)',
			),
		filter_id: id
			.optional()
			.describe(
				'Return companies with at least one contact matching a saved contact filter',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Return companies with at least one contact matching the search (contact name, company name or phone number)',
			),
		sort_by: z
			.enum(['created_at', 'modified_at', 'name'])
			.optional()
			.describe(
				'Specify field by which to order the results (use in conjunction with order)',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Specify the order (ascending or descending) of the sort of the results (use in conjunction with sort_by)',
			),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'companies.get': z.strictObject({ company_id: id.describe('Company ID') }),
	'companies.update': z.strictObject({
		company_id: id.describe('Company ID'),
		body: z.strictObject({
			name: z.string().max(55).optional().describe('Name of the company'),
			description: z
				.string()
				.max(10240)
				.optional()
				.describe('Description of the company'),
			url: z.string().optional().describe('URL of the company'),
			phone: z.string().optional().describe('Phone number of the company'),
			address: z
				.strictObject({
					address: z
						.string()
						.optional()
						.describe('Property name/number and street name'),
					city: z.string().optional().describe('Name of the city'),
					state: z.string().optional().describe('Name of the state'),
					zip_code: z.string().optional().describe('Zip code'),
					country_code: z.string().optional().describe('ISO-3166 country code'),
				})
				.optional()
				.describe('The physical address of a contact or company.'),
			company_fields: z
				.array(
					z.strictObject({
						company_field: z
							.strictObject({
								id: id.optional().describe('ID of the company field'),
							})
							.optional(),
						value: z
							.string()
							.optional()
							.describe('Value for the company field'),
					}),
				)
				.optional()
				.describe('Extra user-configurable data fields for Companies.'),
		}),
	}),
	'companies.listLinkedContacts': z.strictObject({
		company_id: id.describe('Company ID'),
		sort_by: z
			.enum([
				'created_at',
				'modified_at',
				'first_name',
				'last_name',
				'company_name',
				'name',
			])
			.optional()
			.describe(
				'Specify field by which to order the results (use in conjunction with order)',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Specify the order (ascending or descending) of the sort of the results (use in conjunction with sort_by)',
			),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'companies.linkContact': z.strictObject({
		company_id: id.describe('Company ID'),
		body: z.strictObject({
			contact_id: id.describe('The ID of the contact to link with the company'),
		}),
	}),
	'companies.unlinkContact': z.strictObject({
		company_id: id.describe('Company ID'),
		contact_id: id.describe(
			'ID of the contact to be un-linked, from the company',
		),
	}),
	'companies.syncStatus': z.strictObject({
		company_id: id.describe('Company ID'),
		body: z.strictObject({
			status_id: id
				.optional()
				.describe(
					'ID of the status, that all contacts within this company are synced to',
				),
		}),
	}),
	'companies.stopStatusSync': z.strictObject({
		company_id: id.describe('Company ID'),
	}),
	'companies.listPinnedFiles': z.strictObject({
		company_id: id.describe('Company ID'),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'companies.deleteLogo': z.strictObject({
		company_id: id.describe('Company ID'),
	}),
	'deals.list': z.strictObject({
		name: z.string().optional().describe('Search deals by name'),
		search: z
			.string()
			.optional()
			.describe('Search deals by deal name, contact name or company name'),
		status: z
			.string()
			.optional()
			.describe(
				'Return deals of a particular status (i.e. pending, won, lost, or closed)',
			),
		stage: z
			.number()
			.int()
			.optional()
			.describe('Return deals (of status pending) with specified deal stage'),
		pipeline_id: id
			.optional()
			.describe('Return deals from the specified pipeline only'),
		sales_pipeline_id: id
			.optional()
			.describe('Return deals referencing a specified sales pipeline only'),
		owner_id: id.optional().describe('Return deals owned by a specific user'),
		contact_id: id
			.optional()
			.describe(
				'Return deals for a specific contact (only use one of contact_id, company_id, tag or filter_id at a time)',
			),
		company_id: id
			.optional()
			.describe(
				'Return deals for a specific company (only use one of contact_id, company_id, tag or filter_id at a time)',
			),
		tag: z
			.string()
			.optional()
			.describe(
				'Filter deals by tag (only use one of contact_id, company_id, tag or filter_id at a time)',
			),
		filter_id: id
			.optional()
			.describe(
				'Apply filter to deal listing (only use one of contact_id, company_id, tag or filter_id at a time)',
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Include related resources alongside each deal in the response.',
			),
		date_filter: z
			.enum([
				'created_at',
				'modified_at',
				'updated_at',
				'date',
				'close_date',
				'expected_close_date',
			])
			.optional()
			.describe(
				'Signals which date field to be used for only returning resources, added or edited, in a specified date range (only to be used with since and/or until, not with...',
			),
		since: z
			.string()
			.optional()
			.describe(
				'Specifies the start of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		until: z
			.string()
			.optional()
			.describe(
				'Specifies the end of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		modified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were modified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		unmodified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were unmodified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		include_history: z
			.boolean()
			.optional()
			.describe(
				"Returns deal stages history, i.e. the most recent stages for each pipeline for the deal This field is returned only when 'include_history=true' param is...",
			),
		sort_by: z
			.enum([
				'created_at',
				'modified_at',
				'date',
				'close_date',
				'expected_close_date',
			])
			.optional()
			.describe(
				'Specify field by which to order the results (use in conjunction with order)',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Specify the order (ascending or descending) of the sort of the results (use in conjunction with sort_by)',
			),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'deals.get': z.strictObject({
		deal_id: id.describe('Deal ID'),
		include_history: z
			.boolean()
			.optional()
			.describe(
				"Returns deal stages history, i.e. the most recent stages for each pipeline for the deal This field is returned only when 'include_history=true' param is...",
			),
	}),
	'deals.create': z.strictObject({
		body: z.strictObject({
			contact_id: id
				.optional()
				.describe('ID of the contact, to whom the deal belongs'),
			owner_id: id
				.optional()
				.describe('ID of the user, to whom the deal belongs.'),
			pipeline_id: id
				.optional()
				.describe('ID of a pipeline the deal belongs to'),
			sales_pipeline_id: id
				.optional()
				.describe('ID of a sales pipeline the deal belongs to'),
			name: z.string().max(60).optional().describe('Name of the deal'),
			text: z
				.string()
				.max(7168)
				.optional()
				.describe(
					'Extra notes related to the deal (supports [b]bold[/b] and [i]italic[/i] formatting)',
				),
			stage: z
				.number()
				.int()
				.optional()
				.describe(
					'A numerical representation of the progress of a pending deal (number ranging from 0 to 100 exclusive)',
				),
			status: z
				.enum(['pending', 'won', 'lost'])
				.optional()
				.describe('Status of the deal'),
			expected_close_date: z
				.string()
				.optional()
				.describe(
					'The date the deal is expected to close (status should be pending).',
				),
			close_date: z
				.string()
				.optional()
				.describe(
					'The date the deal actually closed (status should be won or lost).',
				),
			date: z.string().optional().describe('Creation date of the deal.'),
			amount: z
				.number()
				.optional()
				.describe(
					'The monitary value of the deal (per month, if multi-month deal)',
				),
			months: z
				.number()
				.int()
				.optional()
				.describe(
					'Number of months the deal is to be paid for (1 for regular deals, 2+ for multi-month)',
				),
			cost: z.number().optional().describe('The monitary cost of the deal'),
			commission_base: z
				.enum(['amount', 'margin'])
				.optional()
				.describe('Base used to calculate the commission of the deal'),
			commission_type: z
				.enum(['none', 'percentage', 'absolute'])
				.optional()
				.describe('Type of commission for the deal'),
			commission: z
				.number()
				.optional()
				.describe('Commission payable for the deal'),
			commission_percentage: z
				.number()
				.optional()
				.describe('Commission percentage for the deal'),
			deal_fields: z
				.array(
					z.strictObject({
						deal_field: z
							.strictObject({
								id: id.optional().describe('ID of the deal field'),
							})
							.optional(),
						value: z.string().optional().describe('Value for the deal field'),
					}),
				)
				.optional()
				.describe('Extra user-configurable data fields for Deals.'),
			has_deal_items: z
				.boolean()
				.optional()
				.describe(
					'Must to be true to create or keep deal items (if false, deal items will be removed)',
				),
			deal_items: z
				.array(
					z.strictObject({
						name: z.string().describe('Name of the deal item'),
						description: z
							.string()
							.describe('Description text of the deal item'),
						cost: z.number().describe('Cost of the deal item'),
						price: z.number().describe('Price of the deal item'),
						qty: z.number().int().describe('Quantity of deal items'),
						predefined_item_id: id
							.optional()
							.describe(
								'ID of the predefined item used for deal item creation (can be empty)',
							),
					}),
				)
				.optional()
				.describe('List of deal items associated with the deal'),
		}),
	}),
	'deals.update': z.strictObject({
		deal_id: id.describe('Deal ID'),
		body: z.strictObject({
			owner_id: id
				.optional()
				.describe('ID of the user, to whom the deal belongs.'),
			pipeline_id: id
				.optional()
				.describe('ID of a pipeline the deal belongs to'),
			sales_pipeline_id: id
				.optional()
				.describe('ID of a sales pipeline the deal belongs to'),
			name: z.string().max(60).optional().describe('Name of the deal'),
			text: z
				.string()
				.max(7168)
				.optional()
				.describe(
					'Extra notes related to the deal (supports [b]bold[/b] and [i]italic[/i] formatting)',
				),
			stage: z
				.number()
				.int()
				.optional()
				.describe(
					'A numerical representation of the progress of a pending deal (number ranging from 0 to 100 exclusive)',
				),
			status: z
				.enum(['pending', 'won', 'lost'])
				.optional()
				.describe('Status of the deal'),
			expected_close_date: z
				.string()
				.optional()
				.describe(
					'The date the deal is expected to close (status should be pending).',
				),
			close_date: z
				.string()
				.optional()
				.describe(
					'The date the deal actually closed (status should be won or lost).',
				),
			date: z.string().optional().describe('Creation date of the deal.'),
			amount: z
				.number()
				.optional()
				.describe(
					'The monitary value of the deal (per month, if multi-month deal)',
				),
			months: z
				.number()
				.int()
				.optional()
				.describe(
					'Number of months the deal is to be paid for (1 for regular deals, 2+ for multi-month)',
				),
			cost: z.number().optional().describe('The monitary cost of the deal'),
			commission_base: z
				.enum(['amount', 'margin'])
				.optional()
				.describe('Base used to calculate the commission of the deal'),
			commission_type: z
				.enum(['none', 'percentage', 'absolute'])
				.optional()
				.describe('Type of commission for the deal'),
			commission: z
				.number()
				.optional()
				.describe('Commission payable for the deal'),
			commission_percentage: z
				.number()
				.optional()
				.describe('Commission percentage for the deal'),
			deal_fields: z
				.array(
					z.strictObject({
						deal_field: z
							.strictObject({
								id: id.optional().describe('ID of the deal field'),
							})
							.optional(),
						value: z.string().optional().describe('Value for the deal field'),
					}),
				)
				.optional()
				.describe('Extra user-configurable data fields for Deals.'),
			has_deal_items: z
				.boolean()
				.optional()
				.describe(
					'Must to be true to create or keep deal items (if false, deal items will be removed)',
				),
			deal_items: z
				.array(
					z.strictObject({
						name: z.string().describe('Name of the deal item'),
						description: z
							.string()
							.describe('Description text of the deal item'),
						cost: z.number().describe('Cost of the deal item'),
						price: z.number().describe('Price of the deal item'),
						qty: z.number().int().describe('Quantity of deal items'),
						predefined_item_id: id
							.optional()
							.describe(
								'ID of the predefined item used for deal item creation (can be empty)',
							),
					}),
				)
				.optional()
				.describe('List of deal items associated with the deal'),
		}),
	}),
	'deals.delete': z.strictObject({ deal_id: id.describe('Deal ID') }),
	'pipelines.list': z.strictObject({}),
	'pipelines.get': z.strictObject({ pipeline_id: id.describe('Pipeline ID') }),
	'actions.list': z.strictObject({
		done: z
			.boolean()
			.optional()
			.describe(
				'Should only return completed actions (i.e. have status done)?',
			),
		status: z
			.string()
			.optional()
			.describe(
				'Return actions of a particular status (i.e. asap, date, date_time, waiting, queued, queued_with_date, or done)',
			),
		assignee_id: id
			.optional()
			.describe('Return actions assigned to a specific user'),
		contact_id: id
			.optional()
			.describe(
				'Return actions for a specific contact (only use one of contact_id or company_id at a time)',
			),
		company_id: id
			.optional()
			.describe(
				'Return actions for a specific company (only use one of contact_id or company_id at a time)',
			),
		date_filter: z
			.enum(['created_at', 'modified_at', 'updated_at', 'date', 'close_date'])
			.optional()
			.describe(
				'Signals which date field to be used for only returning resources, added or edited, in a specified date range (only to be used with since and/or until, not with...',
			),
		since: z
			.string()
			.optional()
			.describe(
				'Specifies the start of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		until: z
			.string()
			.optional()
			.describe(
				'Specifies the end of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		modified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were modified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		unmodified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were unmodified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		sort_by: z
			.enum(['created_at', 'modified_at'])
			.optional()
			.describe(
				'Specify field by which to order the results (use in conjunction with order)',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Specify the order (ascending or descending) of the sort of the results (use in conjunction with sort_by)',
			),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'actions.get': z.strictObject({ action_id: id.describe('Action ID') }),
	'actions.create': z.strictObject({
		body: z.strictObject({
			contact_id: id
				.optional()
				.describe('ID of the contact, with whom the action is associated'),
			assignee_id: id
				.optional()
				.describe('ID of the user, to whom the action is assigned.'),
			status: z
				.enum([
					'asap',
					'date',
					'date_time',
					'waiting',
					'queued',
					'queued_with_date',
					'done',
				])
				.optional()
				.describe('Status of the action'),
			text: z
				.string()
				.max(140)
				.optional()
				.describe('The main text/description of the action'),
			date: z
				.string()
				.optional()
				.describe(
					'Due date for the action (status must be one of date, date_time or queued_with_date).',
				),
			exact_time: z
				.number()
				.int()
				.optional()
				.describe(
					'The UNIX Epoch time in seconds the action is due (status must be date_time)',
				),
			position: z
				.number()
				.int()
				.optional()
				.describe('The position of the action (in the list of queued actions)'),
		}),
	}),
	'actions.update': z.strictObject({
		action_id: id.describe('Action ID'),
		body: z.strictObject({
			assignee_id: id
				.optional()
				.describe('ID of the user, to whom the action is assigned.'),
			status: z
				.enum([
					'asap',
					'date',
					'date_time',
					'waiting',
					'queued',
					'queued_with_date',
					'done',
				])
				.optional()
				.describe('Status of the action'),
			text: z
				.string()
				.max(140)
				.optional()
				.describe('The main text/description of the action'),
			date: z
				.string()
				.optional()
				.describe(
					'Due date for the action (status must be one of date, date_time or queued_with_date).',
				),
			exact_time: z
				.number()
				.int()
				.optional()
				.describe(
					'The UNIX Epoch time in seconds the action is due (status must be date_time)',
				),
			position: z
				.number()
				.int()
				.optional()
				.describe('The position of the action (in the list of queued actions)'),
		}),
	}),
	'actions.delete': z.strictObject({ action_id: id.describe('Action ID') }),
	'actions.complete': z.strictObject({ action_id: id.describe('Action ID') }),
	'actions.reopen': z.strictObject({ action_id: id.describe('Action ID') }),
	'actions.unassign': z.strictObject({ action_id: id.describe('Action ID') }),
	'actions.unlinkFromCalendar': z.strictObject({
		action_id: id.describe('Action ID'),
	}),
	'actions.makeNextAction': z.strictObject({
		action_id: id.describe('Action ID'),
	}),
	'actions.swapWithNextAction': z.strictObject({
		action_id: id.describe('Action ID'),
	}),
	'notes.list': z.strictObject({
		contact_id: id
			.optional()
			.describe(
				'Return notes for a specific contact (only use one of contact_id or company_id at a time)',
			),
		company_id: id
			.optional()
			.describe(
				'Return notes for a specific company (only use one of contact_id or company_id at a time)',
			),
		date_filter: z
			.enum(['created_at', 'modified_at', 'updated_at', 'date'])
			.optional()
			.describe(
				'Signals which date field to be used for only returning resources, added or edited, in a specified date range (only to be used with since and/or until, not with...',
			),
		since: z
			.string()
			.optional()
			.describe(
				'Specifies the start of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		until: z
			.string()
			.optional()
			.describe(
				'Specifies the end of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		modified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were modified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		unmodified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were unmodified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		sort_by: z
			.enum(['created_at', 'modified_at', 'updated_at', 'date'])
			.optional()
			.describe(
				'Specify field by which to order the results (use in conjunction with order)',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Specify the order (ascending or descending) of the sort of the results (use in conjunction with sort_by)',
			),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'notes.get': z.strictObject({ note_id: id.describe('Note ID') }),
	'notes.create': z.strictObject({
		body: z.strictObject({
			contact_id: id
				.optional()
				.describe('ID of the contact, to whom the note belongs'),
			text: z
				.string()
				.max(7168)
				.optional()
				.describe(
					'Extra details related to the note(supports [b]bold[/b] and [i]italic[/i] formatting)',
				),
			date: z.string().optional().describe('Creation date of the note.'),
			linked_deal_id: id.nullable().optional(),
		}),
	}),
	'notes.update': z.strictObject({
		note_id: id.describe('Note ID'),
		body: z.strictObject({
			contact_id: id
				.optional()
				.describe('ID of the contact, to whom the note belongs'),
			text: z
				.string()
				.max(7168)
				.optional()
				.describe(
					'Extra details related to the note(supports [b]bold[/b] and [i]italic[/i] formatting)',
				),
			date: z.string().optional().describe('Creation date of the note.'),
			linked_deal_id: id.nullable().optional(),
		}),
	}),
	'notes.delete': z.strictObject({ note_id: id.describe('Note ID') }),
	'calls.list': z.strictObject({
		contact_id: id
			.optional()
			.describe(
				'Return calls for a specific contact (only use one of contact_id or company_id at a time)',
			),
		company_id: id
			.optional()
			.describe(
				'Return calls for a specific company (only use one of contact_id or company_id at a time)',
			),
		date_filter: z
			.enum(['created_at', 'modified_at', 'updated_at', 'call_time'])
			.optional()
			.describe(
				'Signals which date field to be used for only returning resources, added or edited, in a specified date range (only to be used with since and/or until, not with...',
			),
		since: z
			.string()
			.optional()
			.describe(
				'Specifies the start of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		until: z
			.string()
			.optional()
			.describe(
				'Specifies the end of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		modified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were modified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		unmodified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were unmodified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		sort_by: z
			.enum(['created_at', 'modified_at', 'updated_at'])
			.optional()
			.describe(
				'Specify field by which to order the results (use in conjunction with order)',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Specify the order (ascending or descending) of the sort of the results (use in conjunction with sort_by)',
			),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'calls.get': z.strictObject({ call_id: id.describe('Call ID') }),
	'calls.create': z.strictObject({
		body: z.strictObject({
			contact_id: id
				.optional()
				.describe('ID of the contact, to whom the call belongs'),
			call_time_int: z
				.number()
				.int()
				.optional()
				.describe(
					'Time the call occurred in UNIX Epoch time in seconds (defaults to current time, if left blank).',
				),
			text: z
				.string()
				.max(7168)
				.optional()
				.describe(
					'Extra details related to the call (supports [b]bold[/b] and [i]italic[/i] formatting)',
				),
			phone_number: z
				.string()
				.optional()
				.describe('Phone number used to make the call'),
			call_result: z
				.string()
				.optional()
				.describe(
					'Key of the call_result which best describes the result of the call',
				),
			via: z
				.enum(['unknown', 'jabber', 'talkdesk', 'phone'])
				.optional()
				.describe('Through which application did the call take place'),
			recording_link: z
				.string()
				.nullable()
				.optional()
				.describe('URL of the recording of the call conversation'),
		}),
	}),
	'calls.update': z.strictObject({
		call_id: id.describe('Call ID'),
		body: z.strictObject({
			contact_id: id
				.optional()
				.describe('ID of the contact, to whom the call belongs'),
			call_time_int: z
				.number()
				.int()
				.optional()
				.describe(
					'Time the call occurred in UNIX Epoch time in seconds (defaults to current time, if left blank).',
				),
			text: z
				.string()
				.max(7168)
				.optional()
				.describe(
					'Extra details related to the call (supports [b]bold[/b] and [i]italic[/i] formatting)',
				),
			phone_number: z
				.string()
				.optional()
				.describe('Phone number used to make the call'),
			call_result: z
				.string()
				.optional()
				.describe(
					'Key of the call_result which best describes the result of the call',
				),
			via: z
				.enum(['unknown', 'jabber', 'talkdesk', 'phone'])
				.optional()
				.describe('Through which application did the call take place'),
			recording_link: z
				.string()
				.nullable()
				.optional()
				.describe('URL of the recording of the call conversation'),
		}),
	}),
	'calls.delete': z.strictObject({ call_id: id.describe('Call ID') }),
	'calls.listResults': z.strictObject({}),
	'meetings.list': z.strictObject({
		contact_id: id
			.optional()
			.describe(
				'Return meetings for a specific contact (only use one of contact_id or company_id at a time)',
			),
		company_id: id
			.optional()
			.describe(
				'Return meetings for a specific company (only use one of contact_id or company_id at a time)',
			),
		date_filter: z
			.enum(['created_at', 'modified_at', 'updated_at', 'meeting_time'])
			.optional()
			.describe(
				'Signals which date field to be used for only returning resources, added or edited, in a specified date range (only to be used with since and/or until, not with...',
			),
		since: z
			.string()
			.optional()
			.describe(
				'Specifies the start of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		until: z
			.string()
			.optional()
			.describe(
				'Specifies the end of the date range to filter resources, which have been added or edited (use with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		modified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were modified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		unmodified_since: z
			.string()
			.optional()
			.describe(
				'Return only resources that were unmodified since specified time (cannot be used with date_filter - date must be in format YYYY-MM-DD or UNIX timestamp)',
			),
		sort_by: z
			.enum(['created_at', 'modified_at', 'updated_at'])
			.optional()
			.describe(
				'Specify field by which to order the results (use in conjunction with order)',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Specify the order (ascending or descending) of the sort of the results (use in conjunction with sort_by)',
			),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'meetings.get': z.strictObject({ meeting_id: id.describe('Meeting ID') }),
	'meetings.create': z.strictObject({
		body: z.strictObject({
			contact_id: id
				.optional()
				.describe('ID of the contact, to whom the meeting belongs'),
			meeting_time_int: z
				.number()
				.int()
				.optional()
				.describe(
					'Time the meeting occurred in UNIX Epoch time (defaults to current time, if left blank)',
				),
			place: z
				.string()
				.max(100)
				.optional()
				.describe('The place in which the meeting take place'),
			text: z
				.string()
				.max(7168)
				.optional()
				.describe(
					'Extra details related to the meeting (supports [b]bold[/b] and [i]italic[/i] formatting)',
				),
		}),
	}),
	'meetings.update': z.strictObject({
		meeting_id: id.describe('Meeting ID'),
		body: z.strictObject({
			contact_id: id
				.optional()
				.describe('ID of the contact, to whom the meeting belongs'),
			meeting_time_int: z
				.number()
				.int()
				.optional()
				.describe(
					'Time the meeting occurred in UNIX Epoch time (defaults to current time, if left blank)',
				),
			place: z
				.string()
				.max(100)
				.optional()
				.describe('The place in which the meeting take place'),
			text: z
				.string()
				.max(7168)
				.optional()
				.describe(
					'Extra details related to the meeting (supports [b]bold[/b] and [i]italic[/i] formatting)',
				),
		}),
	}),
	'meetings.delete': z.strictObject({ meeting_id: id.describe('Meeting ID') }),
	'attachments.addLink': z.strictObject({
		body: z.strictObject({
			reference_id: id
				.optional()
				.describe('ID of the note associated with the attachment'),
			reference_type: z
				.enum(['deal', 'note', 'call', 'meeting'])
				.describe('Type of resource is associated with the attachment'),
			contact_id: id
				.optional()
				.describe('ID of the contact, to whom the note belongs'),
			name: z.string().optional().describe('Name of the attachment file'),
			link_type: z
				.enum(['dropbox', 'google_drive', 'evernote'])
				.nullable()
				.optional()
				.describe('Type of external link (for external storage_providers)'),
			external_url: z
				.string()
				.nullable()
				.optional()
				.describe('URL for the file (for use with external storage_providers)'),
		}),
	}),
	'attachments.rename': z.strictObject({
		attachment_id: id.describe('Attachment ID'),
		body: z.strictObject({
			attachment: z
				.strictObject({
					custom_filename: z
						.string()
						.describe('Custom name of the attachment file'),
				})
				.optional(),
		}),
	}),
	'attachments.pin': z.strictObject({
		attachment_id: id.describe('Attachment ID'),
	}),
	'attachments.unpin': z.strictObject({
		attachment_id: id.describe('Attachment ID'),
	}),
	'attachments.delete': z.strictObject({
		attachment_id: id.describe('Attachment ID'),
	}),
	'filters.list': z.strictObject({
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'filters.run': z.strictObject({ filter_id: id.describe('Filter ID') }),
	'notifications.list': z.strictObject({
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'notifications.get': z.strictObject({
		notification_id: id.describe('Notification ID'),
	}),
	'notifications.markRead': z.strictObject({
		notification_id: id.describe('Notification ID'),
	}),
	'notifications.markAllRead': z.strictObject({}),
	'statuses.list': z.strictObject({}),
	'statuses.get': z.strictObject({ status_id: id.describe('Status ID') }),
	'statuses.create': z.strictObject({ body: statusInput }),
	'statuses.update': z.strictObject({
		status_id: id.describe('Status ID'),
		body: z.strictObject({
			text: z
				.string()
				.max(20)
				.optional()
				.describe('Display text of the status'),
			description: z
				.string()
				.max(33)
				.optional()
				.describe('Longer description of what the status is for'),
			color: z
				.enum([
					'666666',
					'3399ff',
					'cc0000',
					'f96600',
					'000000',
					'ff00ff',
					'009900',
				])
				.optional()
				.describe('The color of the status (six character hex value)'),
		}),
	}),
	'statuses.delete': z.strictObject({ status_id: id.describe('Status ID') }),
	'leadSources.list': z.strictObject({}),
	'leadSources.get': z.strictObject({
		lead_source_id: id.describe('Lead Source ID'),
	}),
	'leadSources.create': z.strictObject({ body: lead_sourceInput }),
	'leadSources.update': z.strictObject({
		lead_source_id: id.describe('Lead Source ID'),
		body: lead_sourceInput,
	}),
	'leadSources.delete': z.strictObject({
		lead_source_id: id.describe('Lead Source ID'),
	}),
	'contactFields.list': z.strictObject({
		sort_by: z
			.enum(['created_at', 'modified_at', 'updated_at', 'position'])
			.optional()
			.describe(
				'Specify field by which to order the results (use in conjunction with order)',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Specify the order (ascending or descending) of the sort of the results (use in conjunction with sort_by)',
			),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'contactFields.get': z.strictObject({
		custom_field_id: id.describe('Custom Field ID'),
	}),
	'contactFields.create': z.strictObject({ body: custom_fieldInput }),
	'contactFields.update': z.strictObject({
		custom_field_id: id.describe('Custom Field ID'),
		body: z.strictObject({
			name: z.string().max(60).describe('Name of the custom field'),
			type: z
				.enum([
					'anniversary',
					'date',
					'multi_line_text',
					'multiple_choice',
					'number',
					'select_box',
					'single_line_text',
					'external_id',
					'section_divider',
				])
				.describe('Type of the custom field.'),
			position: z
				.number()
				.int()
				.optional()
				.describe('The position of the custom field in the list'),
		}),
	}),
	'contactFields.delete': z.strictObject({
		custom_field_id: id.describe('Custom Field ID'),
	}),
	'companyFields.list': z.strictObject({
		sort_by: z
			.enum(['created_at', 'modified_at', 'updated_at', 'position'])
			.optional()
			.describe(
				'Specify field by which to order the results (use in conjunction with order)',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Specify the order (ascending or descending) of the sort of the results (use in conjunction with sort_by)',
			),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'companyFields.get': z.strictObject({
		company_field_id: id.describe('Company Field ID'),
	}),
	'companyFields.create': z.strictObject({ body: company_fieldInput }),
	'companyFields.update': z.strictObject({
		company_field_id: id.describe('Company Field ID'),
		body: z.strictObject({
			name: z.string().max(60).describe('Name of the company field'),
			type: z
				.enum([
					'date',
					'multi_line_text',
					'multiple_choice',
					'number',
					'select_box',
					'single_line_text',
					'external_id',
					'section_divider',
				])
				.describe('Type of the company field.'),
			position: z
				.number()
				.int()
				.optional()
				.describe('The position of the company field in the list'),
		}),
	}),
	'companyFields.delete': z.strictObject({
		company_field_id: id.describe('Company Field ID'),
	}),
	'dealFields.list': z.strictObject({
		sort_by: z
			.enum(['created_at', 'modified_at', 'updated_at', 'position'])
			.optional()
			.describe(
				'Specify field by which to order the results (use in conjunction with order)',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Specify the order (ascending or descending) of the sort of the results (use in conjunction with sort_by)',
			),
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'dealFields.get': z.strictObject({
		deal_field_id: id.describe('Deal Field ID'),
	}),
	'dealFields.create': z.strictObject({ body: deal_fieldInput }),
	'dealFields.update': z.strictObject({
		deal_field_id: id.describe('Deal Field ID'),
		body: z.strictObject({
			name: z.string().max(60).describe('Name of the deal field'),
			type: z
				.enum([
					'date',
					'multi_line_text',
					'multiple_choice',
					'number',
					'select_box',
					'single_line_text',
					'external_id',
					'section_divider',
				])
				.describe('Type of the deal field.'),
			position: z
				.number()
				.int()
				.optional()
				.describe('The position of the deal field in the list'),
		}),
	}),
	'dealFields.delete': z.strictObject({
		deal_field_id: id.describe('Deal Field ID'),
	}),
	'predefinedActions.list': z.strictObject({}),
	'predefinedActions.get': z.strictObject({
		predefined_action_id: id.describe('Predefined Action ID'),
	}),
	'predefinedActions.create': z.strictObject({ body: predefined_actionInput }),
	'predefinedActions.update': z.strictObject({
		predefined_action_id: id.describe('Predefined Action ID'),
		body: z.strictObject({
			text: z.string().describe('Description text of the predefined action'),
			days: z
				.number()
				.int()
				.describe('Suggested number of days until the action becomes due'),
			position: z.number().int().optional().describe('Place in the list.'),
		}),
	}),
	'predefinedActions.delete': z.strictObject({
		predefined_action_id: id.describe('Predefined Action ID'),
	}),
	'predefinedActionGroups.list': z.strictObject({}),
	'predefinedActionGroups.get': z.strictObject({
		predefined_action_group_id: id.describe('Predefined Action Group ID'),
	}),
	'predefinedActionGroups.create': z.strictObject({
		body: z.strictObject({
			text: z
				.string()
				.optional()
				.describe('Name of the predefined action group'),
			position: z
				.number()
				.int()
				.optional()
				.describe(
					'Position of the group in the list of predefined action groups',
				),
			action_ids: z
				.array(id)
				.optional()
				.describe(
					'List of IDs of the predefined actions in the predefined action group',
				),
		}),
	}),
	'predefinedActionGroups.update': z.strictObject({
		predefined_action_group_id: id.describe('Predefined Action Group ID'),
		body: z.strictObject({
			text: z
				.string()
				.optional()
				.describe('Name of the predefined action group'),
			position: z
				.number()
				.int()
				.optional()
				.describe(
					'Position of the group in the list of predefined action groups',
				),
			action_ids: z
				.array(id)
				.optional()
				.describe(
					'List of IDs of the predefined actions in the predefined action group',
				),
		}),
	}),
	'predefinedActionGroups.delete': z.strictObject({
		predefined_action_group_id: id.describe('Predefined Action Group ID'),
	}),
	'predefinedItems.list': z.strictObject({
		page: z.number().int().optional().describe('Page number. Starts from 1.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return.'),
	}),
	'predefinedItems.get': z.strictObject({
		predefined_item_id: id.describe('Predefined Item ID'),
	}),
	'predefinedItems.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional().describe('Name of the predefined item'),
			description: z
				.string()
				.optional()
				.describe('Description text of the predefined item'),
			cost: z
				.number()
				.optional()
				.describe('Cost of the predefined item (if deals costs are enabled)'),
			price: z.number().optional().describe('Price of the predefined item'),
		}),
	}),
	'predefinedItems.update': z.strictObject({
		predefined_item_id: id.describe('Predefined Item ID'),
		body: z.strictObject({
			name: z.string().optional().describe('Name of the predefined item'),
			description: z
				.string()
				.optional()
				.describe('Description text of the predefined item'),
			cost: z
				.number()
				.optional()
				.describe('Cost of the predefined item (if deals costs are enabled)'),
			price: z.number().optional().describe('Price of the predefined item'),
		}),
	}),
	'predefinedItems.delete': z.strictObject({
		predefined_item_id: id.describe('Predefined Item ID'),
	}),
	'predefinedItemGroups.list': z.strictObject({
		include_items: z
			.boolean()
			.optional()
			.describe('Include the items of each group.'),
	}),
	'predefinedItemGroups.get': z.strictObject({
		predefined_item_group_id: id.describe('Predefined Item Group ID'),
	}),
	'predefinedItemGroups.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional().describe('Name of the predefined item group'),
			deal_items: z
				.array(z.string())
				.optional()
				.describe(
					'List of IDs of the predefined/deal items in the predefined item group',
				),
			items_ids: z
				.array(id)
				.max(200)
				.optional()
				.describe('Ids of the predefined items in the group.'),
		}),
	}),
	'predefinedItemGroups.delete': z.strictObject({
		predefined_item_group_id: id.describe('Predefined Item Group ID'),
	}),
	'webhookSubscriptions.list': z.strictObject({}),
	'webhookSubscriptions.get': z.strictObject({
		webhook_id: id.describe('Webhook ID'),
	}),
	'webhookSubscriptions.delete': z.strictObject({
		webhook_id: id.describe('Webhook ID'),
	}),
	'account.listCountries': z.strictObject({}),
	'notes.createAndNotify': z.strictObject({
		body: z.strictObject({
			contact_id: id
				.optional()
				.describe('ID of the contact, to whom the note belongs'),
			text: z
				.string()
				.max(7168)
				.optional()
				.describe(
					'Extra details related to the note(supports [b]bold[/b] and [i]italic[/i] formatting)',
				),
			date: z.string().optional().describe('Creation date of the note.'),
			linked_deal_id: id.nullable().optional(),
			user_ids_to_notify: z
				.array(z.string())
				.describe('A list of user IDs to notify'),
		}),
	}),
	'calls.createAndNotify': z.strictObject({
		body: z.strictObject({
			contact_id: id
				.optional()
				.describe('ID of the contact, to whom the call belongs'),
			call_time_int: z
				.number()
				.int()
				.optional()
				.describe(
					'Time the call occurred in UNIX Epoch time in seconds (defaults to current time, if left blank).',
				),
			text: z
				.string()
				.max(7168)
				.optional()
				.describe(
					'Extra details related to the call (supports [b]bold[/b] and [i]italic[/i] formatting)',
				),
			phone_number: z
				.string()
				.optional()
				.describe('Phone number used to make the call'),
			call_result: z
				.string()
				.optional()
				.describe(
					'Key of the call_result which best describes the result of the call',
				),
			via: z
				.enum(['unknown', 'jabber', 'talkdesk', 'phone'])
				.optional()
				.describe('Through which application did the call take place'),
			recording_link: z
				.string()
				.nullable()
				.optional()
				.describe('URL of the recording of the call conversation'),
			user_ids_to_notify: z
				.array(z.string())
				.describe('A list of user IDs to notify'),
		}),
	}),
	'meetings.createAndNotify': z.strictObject({
		body: z.strictObject({
			contact_id: id
				.optional()
				.describe('ID of the contact, to whom the meeting belongs'),
			meeting_time_int: z
				.number()
				.int()
				.optional()
				.describe(
					'Time the meeting occurred in UNIX Epoch time (defaults to current time, if left blank)',
				),
			place: z
				.string()
				.max(100)
				.optional()
				.describe('The place in which the meeting take place'),
			text: z
				.string()
				.max(7168)
				.optional()
				.describe(
					'Extra details related to the meeting (supports [b]bold[/b] and [i]italic[/i] formatting)',
				),
			user_ids_to_notify: z
				.array(z.string())
				.describe('A list of user IDs to notify'),
		}),
	}),
	'contacts.restore': z.strictObject({ contact_id: id.describe('Contact ID') }),
	'actions.restore': z.strictObject({ action_id: id.describe('Action ID') }),
	'relationships.restore': z.strictObject({
		contact_id: id.describe('Contact ID'),
		relationship_id: id.describe('Relationship ID'),
	}),
	'contactFields.replaceChoices': z.strictObject({
		custom_field_id: id.describe('Custom Field ID'),
		body: z.strictObject({
			choices: z
				.array(z.string())
				.max(60)
				.describe(
					'A list of possible choices (for fields of type multiple_choice or select_box)',
				),
		}),
	}),
	'companyFields.replaceChoices': z.strictObject({
		company_field_id: id.describe('Company Field ID'),
		body: z.strictObject({
			choices: z
				.array(z.string())
				.max(60)
				.describe(
					'A list of possible choices (for fields of type multiple_choice or select_box)',
				),
		}),
	}),
	'dealFields.replaceChoices': z.strictObject({
		deal_field_id: id.describe('Deal Field ID'),
		body: z.strictObject({
			choices: z
				.array(z.string())
				.max(60)
				.describe(
					'A list of possible choices (for fields of type multiple_choice or select_box)',
				),
		}),
	}),
	'contacts.setPhoto': z.strictObject({
		contact_id: id,
		file: FileInputSchema,
	}),
	'companies.setLogo': z.strictObject({
		company_id: id,
		file: FileInputSchema,
	}),
	'attachments.upload': z.strictObject({
		contact_id: id,
		reference_type: z.enum(['deal', 'note', 'call', 'meeting']),
		reference_id: id,
		file: FileInputSchema,
	}),
} as const;
export const onepagecrmEndpointOutputSchemas = {
	'account.getSettings': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: Bootstrap.nullish(),
			lead_sources: Lead_source.nullish(),
			statuses: Status.nullish(),
			tags: z
				.looseObject({
					tags: z.array(Tag).nullish(),
					system_tags: z.array(Tag).nullish(),
				})
				.nullish(),
			contacts_count: Contacts_count.nullish(),
			team_stream: Team_stream.nullish(),
		})
		.extend({ data: Bootstrap }),
	'users.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.array(z.looseObject({ user: User.nullish() })).nullish(),
		})
		.extend({ data: z.array(z.looseObject({ user: User.nullish() })) }),
	'users.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ user: User.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ user: User.nullish() }) }),
	'users.update': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ user: User.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ user: User.nullish() }) }),
	'contacts.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contacts: z
						.array(
							z.looseObject({
								contact: Contact.nullish(),
								next_actions: z.array(Action).nullish(),
								next_action: Action.nullish(),
								queued_actions: z.array(Action).nullish(),
								next_action_conflicts: z.array(value).nullish(),
								company: Company.nullish(),
								deals: z.array(Deal).nullish(),
								notes: z.array(Note).nullish(),
								calls: z.array(Call).nullish(),
								meetings: z.array(Meeting).nullish(),
								pinned_attachments: z.array(Attachment).nullish(),
							}),
						)
						.nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
			lead_sources: z.array(Lead_source).nullish(),
			statuses: z.array(z.looseObject({ status: Status.nullish() })).nullish(),
			tags: z
				.looseObject({
					tags: z.array(Tag).nullish(),
					system_tags: z.array(Tag).nullish(),
				})
				.nullish(),
			contacts_count: Contacts_count.nullish(),
			team_stream: Team_stream.nullish(),
		})
		.extend({
			data: z.looseObject({
				contacts: z
					.array(
						z.looseObject({
							contact: Contact.nullish(),
							next_actions: z.array(Action).nullish(),
							next_action: Action.nullish(),
							queued_actions: z.array(Action).nullish(),
							next_action_conflicts: z.array(value).nullish(),
							company: Company.nullish(),
							deals: z.array(Deal).nullish(),
							notes: z.array(Note).nullish(),
							calls: z.array(Call).nullish(),
							meetings: z.array(Meeting).nullish(),
							pinned_attachments: z.array(Attachment).nullish(),
						}),
					)
					.nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'contacts.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contact: Contact.nullish(),
					next_actions: z.array(Action).nullish(),
					next_action: Action.nullish(),
					queued_actions: z.array(Action).nullish(),
					next_action_conflicts: z.array(value).nullish(),
					company: Company.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				contact: Contact.nullish(),
				next_actions: z.array(Action).nullish(),
				next_action: Action.nullish(),
				queued_actions: z.array(Action).nullish(),
				next_action_conflicts: z.array(value).nullish(),
				company: Company.nullish(),
			}),
		}),
	'contacts.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contact: Contact.nullish(),
					next_actions: z.array(Action).nullish(),
					next_action: Action.nullish(),
					queued_actions: z.array(Action).nullish(),
					next_action_conflicts: z.array(value).nullish(),
					company: Company.nullish(),
				})
				.nullish(),
			lead_sources: z.array(Lead_source).nullish(),
			statuses: z.array(z.looseObject({ status: Status.nullish() })).nullish(),
			tags: z
				.looseObject({
					tags: z.array(Tag).nullish(),
					system_tags: z.array(Tag).nullish(),
				})
				.nullish(),
			contacts_count: Contacts_count.nullish(),
			team_stream: Team_stream.nullish(),
		})
		.extend({
			data: z.looseObject({
				contact: Contact.nullish(),
				next_actions: z.array(Action).nullish(),
				next_action: Action.nullish(),
				queued_actions: z.array(Action).nullish(),
				next_action_conflicts: z.array(value).nullish(),
				company: Company.nullish(),
			}),
		}),
	'contacts.update': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contact: Contact.nullish(),
					next_actions: z.array(Action).nullish(),
					next_action: Action.nullish(),
					queued_actions: z.array(Action).nullish(),
					next_action_conflicts: z.array(value).nullish(),
					company: Company.nullish(),
				})
				.nullish(),
			lead_sources: z.array(Lead_source).nullish(),
			statuses: z.array(z.looseObject({ status: Status.nullish() })).nullish(),
			tags: z
				.looseObject({
					tags: z.array(Tag).nullish(),
					system_tags: z.array(Tag).nullish(),
				})
				.nullish(),
			contacts_count: Contacts_count.nullish(),
			team_stream: Team_stream.nullish(),
		})
		.extend({
			data: z.looseObject({
				contact: Contact.nullish(),
				next_actions: z.array(Action).nullish(),
				next_action: Action.nullish(),
				queued_actions: z.array(Action).nullish(),
				next_action_conflicts: z.array(value).nullish(),
				company: Company.nullish(),
			}),
		}),
	'contacts.delete': z.looseObject({
		status: number.nullish(),
		message: z.string().nullish(),
		timestamp: number.nullish(),
		data: map.nullish(),
		lead_sources: z.array(Lead_source).nullish(),
		statuses: z.array(z.looseObject({ status: Status.nullish() })).nullish(),
		tags: z
			.looseObject({
				tags: z.array(Tag).nullish(),
				system_tags: z.array(Tag).nullish(),
			})
			.nullish(),
		contacts_count: Contacts_count.nullish(),
		team_stream: Team_stream.nullish(),
	}),
	'contacts.deleteMany': z.looseObject({
		status: number.nullish(),
		message: z.string().nullish(),
		timestamp: number.nullish(),
		data: map.nullish(),
		lead_sources: z.array(Lead_source).nullish(),
		statuses: z.array(z.looseObject({ status: Status.nullish() })).nullish(),
		tags: z
			.looseObject({
				tags: z.array(Tag).nullish(),
				system_tags: z.array(Tag).nullish(),
			})
			.nullish(),
		contacts_count: Contacts_count.nullish(),
		team_stream: Team_stream.nullish(),
	}),
	'contacts.listAll': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contacts: z
						.array(
							z.looseObject({
								contact: Contact.nullish(),
								next_actions: z.array(Action).nullish(),
								next_action: Action.nullish(),
								queued_actions: z.array(Action).nullish(),
								next_action_conflicts: z.array(value).nullish(),
								company: Company.nullish(),
							}),
						)
						.nullish(),
					items_left: number.nullish(),
					next_set_url: z.string().nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				contacts: z
					.array(
						z.looseObject({
							contact: Contact.nullish(),
							next_actions: z.array(Action).nullish(),
							next_action: Action.nullish(),
							queued_actions: z.array(Action).nullish(),
							next_action_conflicts: z.array(value).nullish(),
							company: Company.nullish(),
						}),
					)
					.nullish(),
				items_left: number.nullish(),
				next_set_url: z.string().nullish(),
			}),
		}),
	'contacts.listAllAfter': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contacts: z
						.array(
							z.looseObject({
								contact: Contact.nullish(),
								next_actions: z.array(Action).nullish(),
								next_action: Action.nullish(),
								queued_actions: z.array(Action).nullish(),
								next_action_conflicts: z.array(value).nullish(),
								company: Company.nullish(),
							}),
						)
						.nullish(),
					items_left: number.nullish(),
					next_set_url: z.string().nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				contacts: z
					.array(
						z.looseObject({
							contact: Contact.nullish(),
							next_actions: z.array(Action).nullish(),
							next_action: Action.nullish(),
							queued_actions: z.array(Action).nullish(),
							next_action_conflicts: z.array(value).nullish(),
							company: Company.nullish(),
						}),
					)
					.nullish(),
				items_left: number.nullish(),
				next_set_url: z.string().nullish(),
			}),
		}),
	'contacts.addTag': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: map.nullish(),
			lead_sources: z.array(Lead_source).nullish(),
			statuses: z.array(z.looseObject({ status: Status.nullish() })).nullish(),
			tags: z
				.looseObject({
					tags: z.array(Tag).nullish(),
					system_tags: z.array(Tag).nullish(),
				})
				.nullish(),
			contacts_count: Contacts_count.nullish(),
			team_stream: Team_stream.nullish(),
		})
		.extend({ data: map }),
	'contacts.removeTag': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: map.nullish(),
			lead_sources: z.array(Lead_source).nullish(),
			statuses: z.array(z.looseObject({ status: Status.nullish() })).nullish(),
			tags: z
				.looseObject({
					tags: z.array(Tag).nullish(),
					system_tags: z.array(Tag).nullish(),
				})
				.nullish(),
			contacts_count: Contacts_count.nullish(),
			team_stream: Team_stream.nullish(),
		})
		.extend({ data: map }),
	'contacts.setStatus': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contact: Contact.nullish(),
					next_actions: z.array(Action).nullish(),
					next_action: Action.nullish(),
					queued_actions: z.array(Action).nullish(),
					next_action_conflicts: z.array(value).nullish(),
					company: Company.nullish(),
				})
				.nullish(),
			lead_sources: z.array(Lead_source).nullish(),
			statuses: z.array(z.looseObject({ status: Status.nullish() })).nullish(),
			tags: z
				.looseObject({
					tags: z.array(Tag).nullish(),
					system_tags: z.array(Tag).nullish(),
				})
				.nullish(),
			contacts_count: Contacts_count.nullish(),
			team_stream: Team_stream.nullish(),
		})
		.extend({
			data: z.looseObject({
				contact: Contact.nullish(),
				next_actions: z.array(Action).nullish(),
				next_action: Action.nullish(),
				queued_actions: z.array(Action).nullish(),
				next_action_conflicts: z.array(value).nullish(),
				company: Company.nullish(),
			}),
		}),
	'contacts.setOwner': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contact: Contact.nullish(),
					next_actions: z.array(Action).nullish(),
					next_action: Action.nullish(),
					queued_actions: z.array(Action).nullish(),
					next_action_conflicts: z.array(value).nullish(),
					company: Company.nullish(),
				})
				.nullish(),
			lead_sources: z.array(Lead_source).nullish(),
			statuses: z.array(z.looseObject({ status: Status.nullish() })).nullish(),
			tags: z
				.looseObject({
					tags: z.array(Tag).nullish(),
					system_tags: z.array(Tag).nullish(),
				})
				.nullish(),
			contacts_count: Contacts_count.nullish(),
			team_stream: Team_stream.nullish(),
		})
		.extend({
			data: z.looseObject({
				contact: Contact.nullish(),
				next_actions: z.array(Action).nullish(),
				next_action: Action.nullish(),
				queued_actions: z.array(Action).nullish(),
				next_action_conflicts: z.array(value).nullish(),
				company: Company.nullish(),
			}),
		}),
	'contacts.star': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contact: Contact.nullish(),
					next_actions: z.array(Action).nullish(),
					next_action: Action.nullish(),
					queued_actions: z.array(Action).nullish(),
					next_action_conflicts: z.array(value).nullish(),
					company: Company.nullish(),
				})
				.nullish(),
			lead_sources: z.array(Lead_source).nullish(),
			statuses: z.array(z.looseObject({ status: Status.nullish() })).nullish(),
			tags: z
				.looseObject({
					tags: z.array(Tag).nullish(),
					system_tags: z.array(Tag).nullish(),
				})
				.nullish(),
			contacts_count: Contacts_count.nullish(),
			team_stream: Team_stream.nullish(),
		})
		.extend({
			data: z.looseObject({
				contact: Contact.nullish(),
				next_actions: z.array(Action).nullish(),
				next_action: Action.nullish(),
				queued_actions: z.array(Action).nullish(),
				next_action_conflicts: z.array(value).nullish(),
				company: Company.nullish(),
			}),
		}),
	'contacts.unstar': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contact: Contact.nullish(),
					next_actions: z.array(Action).nullish(),
					next_action: Action.nullish(),
					queued_actions: z.array(Action).nullish(),
					next_action_conflicts: z.array(value).nullish(),
					company: Company.nullish(),
				})
				.nullish(),
			lead_sources: z.array(Lead_source).nullish(),
			statuses: z.array(z.looseObject({ status: Status.nullish() })).nullish(),
			tags: z
				.looseObject({
					tags: z.array(Tag).nullish(),
					system_tags: z.array(Tag).nullish(),
				})
				.nullish(),
			contacts_count: Contacts_count.nullish(),
			team_stream: Team_stream.nullish(),
		})
		.extend({
			data: z.looseObject({
				contact: Contact.nullish(),
				next_actions: z.array(Action).nullish(),
				next_action: Action.nullish(),
				queued_actions: z.array(Action).nullish(),
				next_action_conflicts: z.array(value).nullish(),
				company: Company.nullish(),
			}),
		}),
	'contacts.closeSalesCycle': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contact: Contact.nullish(),
					next_actions: z.array(Action).nullish(),
					next_action: Action.nullish(),
					queued_actions: z.array(Action).nullish(),
					next_action_conflicts: z.array(value).nullish(),
					company: Company.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				contact: Contact.nullish(),
				next_actions: z.array(Action).nullish(),
				next_action: Action.nullish(),
				queued_actions: z.array(Action).nullish(),
				next_action_conflicts: z.array(value).nullish(),
				company: Company.nullish(),
			}),
		}),
	'contacts.forceCloseSalesCycle': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contact: Contact.nullish(),
					next_actions: z.array(Action).nullish(),
					next_action: Action.nullish(),
					queued_actions: z.array(Action).nullish(),
					next_action_conflicts: z.array(value).nullish(),
					company: Company.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				contact: Contact.nullish(),
				next_actions: z.array(Action).nullish(),
				next_action: Action.nullish(),
				queued_actions: z.array(Action).nullish(),
				next_action_conflicts: z.array(value).nullish(),
				company: Company.nullish(),
			}),
		}),
	'contacts.reopenSalesCycle': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contact: Contact.nullish(),
					next_actions: z.array(Action).nullish(),
					next_action: Action.nullish(),
					queued_actions: z.array(Action).nullish(),
					next_action_conflicts: z.array(value).nullish(),
					company: Company.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				contact: Contact.nullish(),
				next_actions: z.array(Action).nullish(),
				next_action: Action.nullish(),
				queued_actions: z.array(Action).nullish(),
				next_action_conflicts: z.array(value).nullish(),
				company: Company.nullish(),
			}),
		}),
	'contacts.moveOutOfCompany': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contact: Contact.nullish(),
					next_actions: z.array(Action).nullish(),
					next_action: Action.nullish(),
					queued_actions: z.array(Action).nullish(),
					next_action_conflicts: z.array(value).nullish(),
					company: Company.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				contact: Contact.nullish(),
				next_actions: z.array(Action).nullish(),
				next_action: Action.nullish(),
				queued_actions: z.array(Action).nullish(),
				next_action_conflicts: z.array(value).nullish(),
				company: Company.nullish(),
			}),
		}),
	'contacts.deletePhoto': z.looseObject({
		status: number.nullish(),
		message: z.string().nullish(),
		timestamp: number.nullish(),
		data: z.looseObject({ contact: Contact.nullish() }).nullish(),
	}),
	'contacts.saveToGoogleContacts': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contact: Contact.nullish(),
					next_actions: z.array(Action).nullish(),
					next_action: Action.nullish(),
					queued_actions: z.array(Action).nullish(),
					next_action_conflicts: z.array(Action).nullish(),
					company: Company.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				contact: Contact.nullish(),
				next_actions: z.array(Action).nullish(),
				next_action: Action.nullish(),
				queued_actions: z.array(Action).nullish(),
				next_action_conflicts: z.array(Action).nullish(),
				company: Company.nullish(),
			}),
		}),
	'contacts.listPinnedFiles': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({ pinned_attachments: z.array(Attachment).nullish() })
				.nullish(),
			total_count: number.nullish(),
			page: number.nullish(),
			per_page: number.nullish(),
			max_page: number.nullish(),
		})
		.extend({
			data: z.looseObject({
				pinned_attachments: z.array(Attachment).nullish(),
			}),
		}),
	'actionStream.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contacts: z
						.array(
							z.looseObject({
								contact: Contact.nullish(),
								next_actions: z.array(Action).nullish(),
								next_action: Action.nullish(),
								queued_actions: z.array(Action).nullish(),
								next_action_conflicts: z.array(value).nullish(),
								company: Company.nullish(),
							}),
						)
						.nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				contacts: z
					.array(
						z.looseObject({
							contact: Contact.nullish(),
							next_actions: z.array(Action).nullish(),
							next_action: Action.nullish(),
							queued_actions: z.array(Action).nullish(),
							next_action_conflicts: z.array(value).nullish(),
							company: Company.nullish(),
						}),
					)
					.nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'actionStream.listForTeam': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contacts: z
						.array(
							z.looseObject({
								contact: Contact.nullish(),
								next_actions: z.array(Action).nullish(),
								next_action: Action.nullish(),
								queued_actions: z.array(Action).nullish(),
								next_action_conflicts: z.array(value).nullish(),
								company: Company.nullish(),
							}),
						)
						.nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				contacts: z
					.array(
						z.looseObject({
							contact: Contact.nullish(),
							next_actions: z.array(Action).nullish(),
							next_action: Action.nullish(),
							queued_actions: z.array(Action).nullish(),
							next_action_conflicts: z.array(value).nullish(),
							company: Company.nullish(),
						}),
					)
					.nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'relationships.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					relationships: z
						.array(z.looseObject({ relationship: Relationship.nullish() }))
						.nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				relationships: z
					.array(z.looseObject({ relationship: Relationship.nullish() }))
					.nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'relationships.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ relationship: Relationship.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ relationship: Relationship.nullish() }) }),
	'relationships.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ relationship: Relationship.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ relationship: Relationship.nullish() }) }),
	'relationships.replace': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ relationship: Relationship.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ relationship: Relationship.nullish() }) }),
	'relationships.delete': z.null(),
	'relationshipTypes.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					relationship_types: z
						.array(
							z.looseObject({ relationship_type: Relationship_Type.nullish() }),
						)
						.nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				relationship_types: z
					.array(
						z.looseObject({ relationship_type: Relationship_Type.nullish() }),
					)
					.nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'relationshipTypes.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({ relationship_type: Relationship_Type.nullish() })
				.nullish(),
		})
		.extend({
			data: z.looseObject({ relationship_type: Relationship_Type.nullish() }),
		}),
	'relationshipTypes.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					relationship_types: z
						.array(
							z.looseObject({ relationship_type: Relationship_Type.nullish() }),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				relationship_types: z
					.array(
						z.looseObject({ relationship_type: Relationship_Type.nullish() }),
					)
					.nullish(),
			}),
		}),
	'relationshipTypes.rename': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({ relationship_type: Relationship_Type.nullish() })
				.nullish(),
		})
		.extend({
			data: z.looseObject({ relationship_type: Relationship_Type.nullish() }),
		}),
	'relationshipTypes.delete': z.null(),
	'companies.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					companies: z
						.array(z.looseObject({ company: Company.nullish() }))
						.nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
			companies_count: Companies_count.nullish(),
		})
		.extend({
			data: z.looseObject({
				companies: z
					.array(z.looseObject({ company: Company.nullish() }))
					.nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'companies.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ company: Company.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ company: Company.nullish() }) }),
	'companies.update': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ company: Company.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ company: Company.nullish() }) }),
	'companies.listLinkedContacts': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					linked_contacts: z
						.array(
							z.looseObject({
								linked_contact: z
									.looseObject({
										contact: Contact.nullish(),
										next_actions: z.array(Action).nullish(),
										next_action: Action.nullish(),
										queued_actions: z.array(Action).nullish(),
										next_action_conflicts: z.array(value).nullish(),
										company: Company.nullish(),
										linked_with: z.array(z.string()).nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				linked_contacts: z
					.array(
						z.looseObject({
							linked_contact: z
								.looseObject({
									contact: Contact.nullish(),
									next_actions: z.array(Action).nullish(),
									next_action: Action.nullish(),
									queued_actions: z.array(Action).nullish(),
									next_action_conflicts: z.array(value).nullish(),
									company: Company.nullish(),
									linked_with: z.array(z.string()).nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'companies.linkContact': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					linked_contact: z
						.looseObject({
							contact: Contact.nullish(),
							next_actions: z.array(Action).nullish(),
							next_action: Action.nullish(),
							queued_actions: z.array(Action).nullish(),
							next_action_conflicts: z.array(value).nullish(),
							company: Company.nullish(),
							linked_with: z.array(z.string()).nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				linked_contact: z
					.looseObject({
						contact: Contact.nullish(),
						next_actions: z.array(Action).nullish(),
						next_action: Action.nullish(),
						queued_actions: z.array(Action).nullish(),
						next_action_conflicts: z.array(value).nullish(),
						company: Company.nullish(),
						linked_with: z.array(z.string()).nullish(),
					})
					.nullish(),
			}),
		}),
	'companies.unlinkContact': z.null(),
	'companies.syncStatus': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ company: Company.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ company: Company.nullish() }) }),
	'companies.stopStatusSync': z.looseObject({
		status: number.nullish(),
		message: z.string().nullish(),
		timestamp: number.nullish(),
		data: z.looseObject({ company: Company.nullish() }).nullish(),
	}),
	'companies.listPinnedFiles': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({ pinned_attachments: z.array(Attachment).nullish() })
				.nullish(),
			total_count: number.nullish(),
			page: number.nullish(),
			per_page: number.nullish(),
			max_page: number.nullish(),
		})
		.extend({
			data: z.looseObject({
				pinned_attachments: z.array(Attachment).nullish(),
			}),
		}),
	'companies.deleteLogo': z.looseObject({
		status: number.nullish(),
		message: z.string().nullish(),
		timestamp: number.nullish(),
		data: z.looseObject({ company: Company.nullish() }).nullish(),
	}),
	'deals.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					deals: z
						.array(
							z.looseObject({
								deal: Deal.nullish(),
								contacts: z.array(Contact).nullish(),
							}),
						)
						.nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				deals: z
					.array(
						z.looseObject({
							deal: Deal.nullish(),
							contacts: z.array(Contact).nullish(),
						}),
					)
					.nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'deals.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ deal: Deal.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ deal: Deal.nullish() }) }),
	'deals.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ deal: Deal.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ deal: Deal.nullish() }) }),
	'deals.update': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ deal: Deal.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ deal: Deal.nullish() }) }),
	'deals.delete': z.null(),
	'pipelines.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					pipelines: z
						.array(z.looseObject({ pipeline: Pipeline.nullish() }))
						.nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				pipelines: z
					.array(z.looseObject({ pipeline: Pipeline.nullish() }))
					.nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'pipelines.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ pipeline: Pipeline.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ pipeline: Pipeline.nullish() }) }),
	'actions.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					actions: z
						.array(z.looseObject({ action: Action.nullish() }))
						.nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				actions: z.array(z.looseObject({ action: Action.nullish() })).nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'actions.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ action: Action.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ action: Action.nullish() }) }),
	'actions.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ action: Action.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ action: Action.nullish() }) }),
	'actions.update': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ action: Action.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ action: Action.nullish() }) }),
	'actions.delete': z.null(),
	'actions.complete': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ action: Action.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ action: Action.nullish() }) }),
	'actions.reopen': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ action: Action.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ action: Action.nullish() }) }),
	'actions.unassign': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ action: Action.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ action: Action.nullish() }) }),
	'actions.unlinkFromCalendar': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ action: Action.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ action: Action.nullish() }) }),
	'actions.makeNextAction': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ action: Action.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ action: Action.nullish() }) }),
	'actions.swapWithNextAction': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ action: Action.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ action: Action.nullish() }) }),
	'notes.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					notes: z.array(z.looseObject({ note: Note.nullish() })).nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				notes: z.array(z.looseObject({ note: Note.nullish() })).nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'notes.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ note: Note.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ note: Note.nullish() }) }),
	'notes.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ note: Note.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ note: Note.nullish() }) }),
	'notes.update': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ note: Note.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ note: Note.nullish() }) }),
	'notes.delete': z.null(),
	'calls.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					calls: z.array(z.looseObject({ call: Call.nullish() })).nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				calls: z.array(z.looseObject({ call: Call.nullish() })).nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'calls.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ call: Call.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ call: Call.nullish() }) }),
	'calls.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ call: Call.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ call: Call.nullish() }) }),
	'calls.update': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ call: Call.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ call: Call.nullish() }) }),
	'calls.delete': z.null(),
	'calls.listResults': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.array(
					z.looseObject({
						call_result: z
							.looseObject({
								result: z.string().nullish(),
								text: z.string().nullish(),
								counts: number.nullish(),
								total_counts: number.nullish(),
								team_counts: z
									.array(
										z.looseObject({
											user_id: number.nullish(),
											counts: number.nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.extend({
			data: z.array(
				z.looseObject({
					call_result: z
						.looseObject({
							result: z.string().nullish(),
							text: z.string().nullish(),
							counts: number.nullish(),
							total_counts: number.nullish(),
							team_counts: z
								.array(
									z.looseObject({
										user_id: number.nullish(),
										counts: number.nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
	'meetings.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					meetings: z
						.array(z.looseObject({ meeting: Meeting.nullish() }))
						.nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				meetings: z
					.array(z.looseObject({ meeting: Meeting.nullish() }))
					.nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'meetings.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ meeting: Meeting.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ meeting: Meeting.nullish() }) }),
	'meetings.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ meeting: Meeting.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ meeting: Meeting.nullish() }) }),
	'meetings.update': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ meeting: Meeting.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ meeting: Meeting.nullish() }) }),
	'meetings.delete': z.null(),
	'attachments.addLink': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ attachment: Attachment.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ attachment: Attachment.nullish() }) }),
	'attachments.rename': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: Attachment.nullish(),
		})
		.extend({ data: Attachment }),
	'attachments.pin': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: Attachment.nullish(),
		})
		.extend({ data: Attachment }),
	'attachments.unpin': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: Attachment.nullish(),
		})
		.extend({ data: Attachment }),
	'attachments.delete': z.null(),
	'filters.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					filters: z
						.array(z.looseObject({ filter: Filter.nullish() }))
						.nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				filters: z.array(z.looseObject({ filter: Filter.nullish() })).nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'filters.run': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					filter: Filter.nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
					contacts: z
						.array(z.looseObject({ contact: Contact.nullish() }))
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				filter: Filter.nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
				contacts: z
					.array(z.looseObject({ contact: Contact.nullish() }))
					.nullish(),
			}),
		}),
	'notifications.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					notifications: z
						.array(z.looseObject({ notification: Notification.nullish() }))
						.nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				notifications: z
					.array(z.looseObject({ notification: Notification.nullish() }))
					.nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'notifications.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ notification: Notification.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ notification: Notification.nullish() }) }),
	'notifications.markRead': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ notification: Notification.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ notification: Notification.nullish() }) }),
	'notifications.markAllRead': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: map.nullish(),
		})
		.extend({ data: map }),
	'statuses.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.array(z.looseObject({ status: Status.nullish() })).nullish(),
		})
		.extend({ data: z.array(z.looseObject({ status: Status.nullish() })) }),
	'statuses.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ status: Status.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ status: Status.nullish() }) }),
	'statuses.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ status: Status.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ status: Status.nullish() }) }),
	'statuses.update': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ status: Status.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ status: Status.nullish() }) }),
	'statuses.delete': z.null(),
	'leadSources.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.array(Lead_source).nullish(),
		})
		.extend({ data: z.array(Lead_source) }),
	'leadSources.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: Lead_source.nullish(),
		})
		.extend({ data: Lead_source }),
	'leadSources.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: Lead_source.nullish(),
		})
		.extend({ data: Lead_source }),
	'leadSources.update': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: Lead_source.nullish(),
		})
		.extend({ data: Lead_source }),
	'leadSources.delete': z.null(),
	'contactFields.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					custom_fields: z
						.array(z.looseObject({ custom_field: Custom_field.nullish() }))
						.nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				custom_fields: z
					.array(z.looseObject({ custom_field: Custom_field.nullish() }))
					.nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'contactFields.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ custom_field: Custom_field.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ custom_field: Custom_field.nullish() }) }),
	'contactFields.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ custom_field: Custom_field.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ custom_field: Custom_field.nullish() }) }),
	'contactFields.update': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ custom_field: Custom_field.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ custom_field: Custom_field.nullish() }) }),
	'contactFields.delete': z.null(),
	'companyFields.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					company_fields: z
						.array(z.looseObject({ company_field: Company_field.nullish() }))
						.nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				company_fields: z
					.array(z.looseObject({ company_field: Company_field.nullish() }))
					.nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'companyFields.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ company_field: Company_field.nullish() }).nullish(),
		})
		.extend({
			data: z.looseObject({ company_field: Company_field.nullish() }),
		}),
	'companyFields.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ company_field: Company_field.nullish() }).nullish(),
		})
		.extend({
			data: z.looseObject({ company_field: Company_field.nullish() }),
		}),
	'companyFields.update': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ company_field: Company_field.nullish() }).nullish(),
		})
		.extend({
			data: z.looseObject({ company_field: Company_field.nullish() }),
		}),
	'companyFields.delete': z.null(),
	'dealFields.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					deal_fields: z
						.array(
							z.looseObject({
								deal_field: Deal_field.nullish(),
								total_count: number.nullish(),
								page: number.nullish(),
								per_page: number.nullish(),
								max_page: number.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				deal_fields: z
					.array(
						z.looseObject({
							deal_field: Deal_field.nullish(),
							total_count: number.nullish(),
							page: number.nullish(),
							per_page: number.nullish(),
							max_page: number.nullish(),
						}),
					)
					.nullish(),
			}),
		}),
	'dealFields.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ deal_field: Deal_field.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ deal_field: Deal_field.nullish() }) }),
	'dealFields.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ deal_field: Deal_field.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ deal_field: Deal_field.nullish() }) }),
	'dealFields.update': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ deal_field: Deal_field.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ deal_field: Deal_field.nullish() }) }),
	'dealFields.delete': z.null(),
	'predefinedActions.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					predefined_actions: z
						.array(
							z.looseObject({ predefined_action: Predefined_action.nullish() }),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				predefined_actions: z
					.array(
						z.looseObject({ predefined_action: Predefined_action.nullish() }),
					)
					.nullish(),
			}),
		}),
	'predefinedActions.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({ predefined_action: Predefined_action.nullish() })
				.nullish(),
		})
		.extend({
			data: z.looseObject({ predefined_action: Predefined_action.nullish() }),
		}),
	'predefinedActions.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({ predefined_action: Predefined_action.nullish() })
				.nullish(),
		})
		.extend({
			data: z.looseObject({ predefined_action: Predefined_action.nullish() }),
		}),
	'predefinedActions.update': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({ predefined_action: Predefined_action.nullish() })
				.nullish(),
		})
		.extend({
			data: z.looseObject({ predefined_action: Predefined_action.nullish() }),
		}),
	'predefinedActions.delete': z.null(),
	'predefinedActionGroups.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					predefined_action_groups: z
						.array(
							z.looseObject({
								predefined_action_group: Predefined_action_group.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				predefined_action_groups: z
					.array(
						z.looseObject({
							predefined_action_group: Predefined_action_group.nullish(),
						}),
					)
					.nullish(),
			}),
		}),
	'predefinedActionGroups.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					predefined_action_group: Predefined_action_group.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				predefined_action_group: Predefined_action_group.nullish(),
			}),
		}),
	'predefinedActionGroups.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					predefined_action_group: Predefined_action_group.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				predefined_action_group: Predefined_action_group.nullish(),
			}),
		}),
	'predefinedActionGroups.update': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					predefined_action_group: Predefined_action_group.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				predefined_action_group: Predefined_action_group.nullish(),
			}),
		}),
	'predefinedActionGroups.delete': z.null(),
	'predefinedItems.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					predefined_items: z
						.array(
							z.looseObject({ predefined_item: Predefined_item.nullish() }),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				predefined_items: z
					.array(z.looseObject({ predefined_item: Predefined_item.nullish() }))
					.nullish(),
			}),
		}),
	'predefinedItems.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({ predefined_item: Predefined_item.nullish() })
				.nullish(),
		})
		.extend({
			data: z.looseObject({ predefined_item: Predefined_item.nullish() }),
		}),
	'predefinedItems.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({ predefined_item: Predefined_item.nullish() })
				.nullish(),
		})
		.extend({
			data: z.looseObject({ predefined_item: Predefined_item.nullish() }),
		}),
	'predefinedItems.update': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({ predefined_item: Predefined_item.nullish() })
				.nullish(),
		})
		.extend({
			data: z.looseObject({ predefined_item: Predefined_item.nullish() }),
		}),
	'predefinedItems.delete': z.null(),
	'predefinedItemGroups.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					predefined_item_groups: z
						.array(
							z.looseObject({
								predefined_item_group: Predefined_item_group.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				predefined_item_groups: z
					.array(
						z.looseObject({
							predefined_item_group: Predefined_item_group.nullish(),
						}),
					)
					.nullish(),
			}),
		}),
	'predefinedItemGroups.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({ predefined_item_group: Predefined_item_group.nullish() })
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				predefined_item_group: Predefined_item_group.nullish(),
			}),
		}),
	'predefinedItemGroups.create': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({ predefined_item: Predefined_item_group.nullish() })
				.nullish(),
		})
		.extend({
			data: z.looseObject({ predefined_item: Predefined_item_group.nullish() }),
		}),
	'predefinedItemGroups.delete': z.null(),
	'webhookSubscriptions.list': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					webhooks: z.array(Webhook).nullish(),
					total_count: number.nullish(),
					page: number.nullish(),
					per_page: number.nullish(),
					max_page: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				webhooks: z.array(Webhook).nullish(),
				total_count: number.nullish(),
				page: number.nullish(),
				per_page: number.nullish(),
				max_page: number.nullish(),
			}),
		}),
	'webhookSubscriptions.get': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: Webhook.nullish(),
		})
		.extend({ data: Webhook }),
	'webhookSubscriptions.delete': z.null(),
	'account.listCountries': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					countries: z
						.array(
							z.looseObject({
								country: z
									.looseObject({
										name: z.string().nullish(),
										code: z.string().nullish(),
										phone_prefix: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				countries: z
					.array(
						z.looseObject({
							country: z
								.looseObject({
									name: z.string().nullish(),
									code: z.string().nullish(),
									phone_prefix: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		}),
	'notes.createAndNotify': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ note: Note.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ note: Note.nullish() }) }),
	'calls.createAndNotify': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ call: Call.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ call: Call.nullish() }) }),
	'meetings.createAndNotify': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ meeting: Meeting.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ meeting: Meeting.nullish() }) }),
	'contacts.restore': z.looseObject({
		status: number.nullish(),
		message: z.string().nullish(),
		timestamp: number.nullish(),
		data: map.nullish(),
		lead_sources: z.array(Lead_source).nullish(),
		statuses: z.array(z.looseObject({ status: Status.nullish() })).nullish(),
		tags: z
			.looseObject({
				tags: z.array(Tag).nullish(),
				system_tags: z.array(Tag).nullish(),
			})
			.nullish(),
		contacts_count: Contacts_count.nullish(),
		team_stream: Team_stream.nullish(),
	}),
	'actions.restore': z.null(),
	'relationships.restore': z.null(),
	'contactFields.replaceChoices': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ custom_field: Custom_field.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ custom_field: Custom_field.nullish() }) }),
	'companyFields.replaceChoices': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ company_field: Company_field.nullish() }).nullish(),
		})
		.extend({
			data: z.looseObject({ company_field: Company_field.nullish() }),
		}),
	'dealFields.replaceChoices': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ deal_field: Deal_field.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ deal_field: Deal_field.nullish() }) }),
	'contacts.setPhoto': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z
				.looseObject({
					contact: Contact.nullish(),
					next_actions: z.array(Action).nullish(),
					next_action: Action.nullish(),
					queued_actions: z.array(Action).nullish(),
					next_action_conflicts: z.array(value).nullish(),
					company: Company.nullish(),
				})
				.nullish(),
		})
		.extend({
			data: z.looseObject({
				contact: Contact.nullish(),
				next_actions: z.array(Action).nullish(),
				next_action: Action.nullish(),
				queued_actions: z.array(Action).nullish(),
				next_action_conflicts: z.array(value).nullish(),
				company: Company.nullish(),
			}),
		}),
	'companies.setLogo': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ company: Company.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ company: Company.nullish() }) }),
	'attachments.upload': z
		.looseObject({
			status: number.nullish(),
			message: z.string().nullish(),
			timestamp: number.nullish(),
			data: z.looseObject({ attachment: Attachment.nullish() }).nullish(),
		})
		.extend({ data: z.looseObject({ attachment: Attachment.nullish() }) }),
} as const;
