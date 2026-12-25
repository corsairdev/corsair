import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** Date and time as SlickText writes it, checked against the calendar. */
const stamp = () =>
	z.string().refine((value) => {
		const at = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(value)
			? new Date(`${value.replace(' ', 'T')}Z`)
			: undefined;
		// JavaScript turns 30 February into 1 March.
		return (
			at !== undefined &&
			!Number.isNaN(at.getTime()) &&
			at.toISOString().slice(0, 19).replace('T', ' ') === value
		);
	}, 'Use a real date and time such as 2027-01-15 10:00:00');
const phone = () =>
	z
		.string()
		.refine(
			(value) =>
				/^[+\d ().-]+$/.test(value) && value.replace(/\D/g, '').length >= 10,
			'Give the number with at least 10 digits, such as +16155553338',
		);

const brandReply = z.looseObject({
	brand_id: id.nullish(),
	_account_id: id.nullish(),
	tax_id: id.nullish(),
	legal_name: text.nullish(),
	name: text.nullish(),
	short_name: text.nullish(),
	logo: text.nullish(),
	website: text.nullish(),
	address: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	zip: text.nullish(),
	country: text.nullish(),
	contact_first_name: text.nullish(),
	contact_last_name: text.nullish(),
	contact_email: text.nullish(),
	contact_phone: text.nullish(),
	industry: text.nullish(),
	use_case: text.nullish(),
	prohibited_content: text.nullish(),
	message_credit_limit: text.nullish(),
	message_credit_limit_percentage: text.nullish(),
	age_requirement: text.nullish(),
	age_requirement_message: text.nullish(),
	age_requirement_ineligible_message: text.nullish(),
	force_double_opt_in: text.nullish(),
	double_opt_in_message: text.nullish(),
	opt_in_message: text.nullish(),
	opt_in_exists_message: text.nullish(),
	re_opt_in_message: text.nullish(),
	terms_link: text.nullish(),
	inbox_enabled: text.nullish(),
	opt_out_intel_enabled: text.nullish(),
	opt_out_intel_action: text.nullish(),
	opt_out_intel_message: text.nullish(),
	time_to_cart_abandonment_value: text.nullish(),
	time_to_cart_abandonment_unit: text.nullish(),
	attribution_model: text.nullish(),
	message_view_attribution_value: text.nullish(),
	message_view_attribution_unit: text.nullish(),
	message_click_attribution_value: text.nullish(),
	message_click_attribution_unit: text.nullish(),
	delete_bad_numbers: text.nullish(),
	delete_bad_numbers_failures: text.nullish(),
	created: text.nullish(),
	last_updated: text.nullish(),
});
const usageReply = z.looseObject({
	brand_id: id.nullish(),
	brand_name: text.nullish(),
	total_credits: count.nullish(),
	credits_used: count.nullish(),
	credits_available: count.nullish(),
	message_credit_limit: count.nullish(),
	message_credit_limit_percentage: count.nullish(),
});
const audienceReply = z.looseObject({
	campaign_audience_id: id.nullish(),
	_campaign_id: id.nullish(),
	all_contacts: text.nullish(),
	_contact_list_id: id.nullish(),
	_segment_id: id.nullish(),
	size: count.nullish(),
	created: text.nullish(),
});
const campaignReply = z.looseObject({
	campaign_id: id.nullish(),
	_brand_id: id.nullish(),
	_created_by_user_id: id.nullish(),
	name: text.nullish(),
	body: text.nullish(),
	media_url: text.nullish(),
	audience_size: count.nullish(),
	status: text.nullish(),
	status_detail: text.nullish(),
	status_date: text.nullish(),
	completion_percentage: count.nullish(),
	created: text.nullish(),
	scheduled: text.nullish(),
	started: text.nullish(),
	finished: text.nullish(),
	last_updated: text.nullish(),
	audience: z.array(audienceReply).nullish(),
});
const pagingReply = z.looseObject({
	prevPage: text.nullish(),
	currentPage: text.nullish(),
	nextPage: text.nullish(),
	currentPageString: text.nullish(),
	hasMore: flag.nullish(),
});
const contactReply = z.looseObject({
	contact_id: id.nullish(),
	_brand_id: id.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
	mobile_number: text.nullish(),
	mobile_number_carrier: text.nullish(),
	email: text.nullish(),
	birthdate: text.nullish(),
	address: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	zip: text.nullish(),
	country: text.nullish(),
	source: text.nullish(),
	_source_id: id.nullish(),
	sub_source: text.nullish(),
	_sub_source_id: id.nullish(),
	custom_fields: open.nullish(),
	timezone: text.nullish(),
	language: text.nullish(),
	opt_in_status: text.nullish(),
	last_opt_in_status_change: text.nullish(),
	created: text.nullish(),
	last_updated: text.nullish(),
});
const customFieldReply = z.looseObject({
	custom_field_id: id.nullish(),
	_brand_id: id.nullish(),
	name: text.nullish(),
	internal_name: text.nullish(),
	description: text.nullish(),
	data_type: text.nullish(),
	created: text.nullish(),
	last_updated: text.nullish(),
});
const keywordReply = z.looseObject({
	keyword_id: id.nullish(),
	_brand_id: id.nullish(),
	deleted: text.nullish(),
	word: text.nullish(),
	description: text.nullish(),
	create_contacts: text.nullish(),
	use_alternate_responses: text.nullish(),
	double_opt_in: text.nullish(),
	auto_response_message: text.nullish(),
	auto_response_message_media_url: text.nullish(),
	opt_in_exists_message: text.nullish(),
	re_opt_in_message: text.nullish(),
	double_opt_in_message: text.nullish(),
	active: text.nullish(),
	created: text.nullish(),
	last_updated: text.nullish(),
	contact_list_ids: z.array(open).nullish(),
});
const listReply = z.looseObject({
	contact_list_id: id.nullish(),
	_brand_id: id.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	created: text.nullish(),
});
const segmentReply = z.looseObject({
	segment_id: id.nullish(),
	_brand_id: id.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	created: text.nullish(),
	last_updated: text.nullish(),
});
const textNumberReply = z.looseObject({
	_brand_id: id.nullish(),
	text_number_id: id.nullish(),
	type: text.nullish(),
	registration_status: text.nullish(),
});
const brandRefReply = z.looseObject({ brand_id: id.nullish() });
const contactRefReply = z.looseObject({ contact_id: id.nullish() });
const userRefReply = z.looseObject({ user_id: id.nullish() });
const messageReply = z.looseObject({
	_id: id.nullish(),
	to: text.nullish(),
	from: text.nullish(),
	body: text.nullish(),
	direction: text.nullish(),
	channel: text.nullish(),
	source: text.nullish(),
	_source_id: id.nullish(),
	is_gsm: text.nullish(),
	message_credits: count.nullish(),
	campaign_completion_percentage: count.nullish(),
	text_number: textNumberReply.nullish(),
	brand: brandRefReply.nullish(),
	contact: contactRefReply.nullish(),
	user: userRefReply.nullish(),
	status: text.nullish(),
	created: text.nullish(),
	created_micro: count.nullish(),
	updated: text.nullish(),
});
const linkReply = z.looseObject({
	link_id: id.nullish(),
	_brand_id: id.nullish(),
	_contact_id: id.nullish(),
	name: text.nullish(),
	url: text.nullish(),
	type: text.nullish(),
	source: text.nullish(),
	_source_id: id.nullish(),
	sub_source: text.nullish(),
	_sub_source_id: id.nullish(),
	clicks: count.nullish(),
	unique_clicks: count.nullish(),
	bot_clicks: count.nullish(),
	active: text.nullish(),
	created: text.nullish(),
	expires: text.nullish(),
});
const popupReply = z.looseObject({
	website_popup_id: id.nullish(),
	_brand_id: id.nullish(),
	name: text.nullish(),
	deleted: text.nullish(),
	description: text.nullish(),
	min_page_views: text.nullish(),
	show_event: text.nullish(),
	show_delay_seconds: text.nullish(),
	show_inactivity_seconds: text.nullish(),
	show_scroll_percent: text.nullish(),
	show_scroll_text: text.nullish(),
	hide_from_known_contacts: text.nullish(),
	start_minimized: text.nullish(),
	reopen_value: text.nullish(),
	reopen_unit: text.nullish(),
	url_show_rules: open.nullish(),
	url_hide_rules: open.nullish(),
	show_date: text.nullish(),
	hide_date: text.nullish(),
	show_desktop: text.nullish(),
	show_tablet: text.nullish(),
	show_mobile: text.nullish(),
	html_build: text.nullish(),
	html_display: text.nullish(),
	website_preview_url: text.nullish(),
	double_opt_in_message: text.nullish(),
	opt_in_message: text.nullish(),
	opt_in_message_media_url: text.nullish(),
	active: text.nullish(),
	created: text.nullish(),
	last_updated: text.nullish(),
});
const workflowReply = z.looseObject({
	workflow_id: id.nullish(),
	_brand_id: id.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	entry_rule: text.nullish(),
	entry_rule_time_value: text.nullish(),
	entry_rule_time_unit: text.nullish(),
	active: text.nullish(),
	created: text.nullish(),
	last_updated: text.nullish(),
	last_activated: text.nullish(),
	last_deactivated: text.nullish(),
	last_cleared: text.nullish(),
});
const conversationReply = z.looseObject({
	_id: id.nullish(),
	_brand_id: id.nullish(),
	_contact_id: id.nullish(),
	status: text.nullish(),
	_last_message_id: id.nullish(),
	last_message: text.nullish(),
	last_message_direction: text.nullish(),
	last_message_sent: text.nullish(),
	_assigned_to_user_id: id.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	unread: text.nullish(),
	_inbox_tag_ids: z.array(open).nullish(),
});
const inboxTagReply = z.looseObject({
	inbox_tag_id: id.nullish(),
	_brand_id: id.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	color: text.nullish(),
	untag_on_thread_close: text.nullish(),
	created: text.nullish(),
});
const seriesReply = z.looseObject({
	name: text.nullish(),
	total: count.nullish(),
	average: count.nullish(),
	period: z.record(z.string(), count).nullish(),
});
const campaignReportReply = z.looseObject({
	totals: z
		.looseObject({
			contacts: count.nullish(),
			clicks: count.nullish(),
			click_rate: count.nullish(),
			unique_clicks: count.nullish(),
			unique_click_rate: count.nullish(),
			unsubscribes: count.nullish(),
			unsubscribe_rate: count.nullish(),
			orders: count.nullish(),
			revenue: count.nullish(),
			average_order_value: count.nullish(),
			revenue_per_message: count.nullish(),
		})
		.nullish(),
	campaign: campaignReply.nullish(),
	audiences: z.record(z.string(), audienceReply).nullish(),
	links: z.array(linkReply).nullish(),
});
const userReportReply = z.looseObject({
	user_id: id.nullish(),
	name: text.nullish(),
	avatar_content: text.nullish(),
	assignments: count.nullish(),
	closures: count.nullish(),
	average_first_response_time: count.nullish(),
	average_resolution_time: count.nullish(),
	average_handle_time: count.nullish(),
});
const tagReportReply = z.looseObject({
	inbox_tag_id: id.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	additions: count.nullish(),
	closures: count.nullish(),
	average_first_response_time: count.nullish(),
	average_resolution_time: count.nullish(),
	average_handle_time: count.nullish(),
});
const workflowReportReply = z.looseObject({
	totals: z
		.looseObject({
			entrances: count.nullish(),
			current: count.nullish(),
			exits: count.nullish(),
			messages: count.nullish(),
			clicks: count.nullish(),
			click_rate: count.nullish(),
			unique_clicks: count.nullish(),
			unique_click_rate: count.nullish(),
			unsubscribes: count.nullish(),
			unsubscribe_rate: count.nullish(),
			orders: count.nullish(),
			revenue: count.nullish(),
			average_order_value: count.nullish(),
			revenue_per_entrance: count.nullish(),
		})
		.nullish(),
	workflow: workflowReply.nullish(),
	links: z.array(linkReply).nullish(),
});

export const slicktextEndpointInputSchemas = {
	'brand.get': z.strictObject({}),
	'brand.getUsage': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'campaigns.list': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		status: z
			.string()
			.optional()
			.describe(
				'Exact match, capitals count, such as sent, scheduled or draft',
			),
		name: z.string().optional().describe('Exact match, capitals count'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('50 without it'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagingData.hasMore is true or, without pagingData, until a page is empty',
			),
	}),
	'campaigns.createDraft': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		name: z.string().describe('Name of the campaign, for your team'),
		body: z.string().describe('Text of the message'),
		media_url: z
			.url({ protocol: /^https?$/ })
			.optional()
			.describe('Address of a picture or other media to send along'),
		contact_list_ids: z
			.array(id)
			.min(1)
			.max(100)
			.optional()
			.describe('Lists to text, from lists.list'),
		segment_ids: z
			.array(id)
			.min(1)
			.max(100)
			.optional()
			.describe('Segments to text, from segments.list'),
	}),
	'campaigns.createAndSchedule': z
		.strictObject({
			brand_id: segment
				.optional()
				.describe(
					'Id of the brand. Without it, the brand of the key is looked up',
				),
			name: z.string().describe('Name of the campaign, for your team'),
			body: z.string().describe('Text of the message'),
			media_url: z
				.url({ protocol: /^https?$/ })
				.optional()
				.describe('Address of a picture or other media to send along'),
			scheduled: stamp().describe(
				'Date and time such as 2027-01-15 10:00:00. SlickText does not document the time zone, so compare it with the dashboard',
			),
			contact_list_ids: z
				.array(id)
				.min(1)
				.max(100)
				.optional()
				.describe('Lists to text, from lists.list'),
			segment_ids: z
				.array(id)
				.min(1)
				.max(100)
				.optional()
				.describe('Segments to text, from segments.list'),
		})
		.refine(
			({ contact_list_ids, segment_ids }) =>
				contact_list_ids !== undefined || segment_ids !== undefined,
			'Give contact_list_ids, segment_ids or both',
		),
	'campaigns.createAndSend': z
		.strictObject({
			brand_id: segment
				.optional()
				.describe(
					'Id of the brand. Without it, the brand of the key is looked up',
				),
			name: z.string().describe('Name of the campaign, for your team'),
			body: z.string().describe('Text of the message'),
			media_url: z
				.url({ protocol: /^https?$/ })
				.optional()
				.describe('Address of a picture or other media to send along'),
			contact_list_ids: z
				.array(id)
				.min(1)
				.max(100)
				.optional()
				.describe('Lists to text, from lists.list'),
			segment_ids: z
				.array(id)
				.min(1)
				.max(100)
				.optional()
				.describe('Segments to text, from segments.list'),
		})
		.refine(
			({ contact_list_ids, segment_ids }) =>
				contact_list_ids !== undefined || segment_ids !== undefined,
			'Give contact_list_ids, segment_ids or both',
		),
	'campaigns.get': z.strictObject({
		id: segment.describe('Id of the campaign, from campaigns.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'campaigns.update': z
		.strictObject({
			id: segment.describe('Id of the campaign, from campaigns.list'),
			brand_id: segment
				.optional()
				.describe(
					'Id of the brand. Without it, the brand of the key is looked up',
				),
			name: z
				.string()
				.optional()
				.describe('Name of the campaign, for your team'),
			body: z.string().optional().describe('Text of the message'),
			media_url: z
				.url({ protocol: /^https?$/ })
				.optional()
				.describe('Address of a picture or other media to send along'),
			contact_list_ids: z
				.array(id)
				.min(1)
				.max(100)
				.optional()
				.describe('Lists to text, from lists.list'),
			segment_ids: z
				.array(id)
				.min(1)
				.max(100)
				.optional()
				.describe('Segments to text, from segments.list'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'brand_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'campaigns.schedule': z.strictObject({
		id: segment.describe('Id of the campaign, from campaigns.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		scheduled: stamp().describe(
			'Date and time such as 2027-01-15 10:00:00. SlickText does not document the time zone, so compare it with the dashboard',
		),
	}),
	'campaigns.send': z.strictObject({
		id: segment.describe('Id of the campaign, from campaigns.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'campaigns.moveToDraft': z.strictObject({
		id: segment.describe('Id of the campaign, from campaigns.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'campaigns.delete': z.strictObject({
		id: segment.describe('Id of the campaign, from campaigns.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'contacts.list': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		opt_in_status: z
			.enum(['not subscribed', 'subscribed', 'unsubscribed', 'blocked'])
			.optional(),
		mobile_number: z
			.string()
			.optional()
			.describe('With the country code, such as +16155553338'),
		email: z.string().optional(),
		first_name: z.string().optional(),
		last_name: z.string().optional(),
		city: z.string().optional(),
		state: z.string().optional(),
		zip: z.string().optional(),
		source: z
			.string()
			.optional()
			.describe('How the contact came in, such as api, manual or Keyword'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('50 without it'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagingData.hasMore is true or, without pagingData, until a page is empty',
			),
		custom_fields: z
			.record(z.string(), z.union([z.string().min(1), z.number(), z.boolean()]))
			.optional()
			.describe(
				'Filter on your own fields by internal_name, as listed by customFields.list',
			),
	}),
	'contacts.create': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		mobile_number: phone().describe('US phone number with at least 10 digits'),
		first_name: z.string().optional(),
		last_name: z.string().optional(),
		email: z.email().optional(),
		birthdate: z.iso.date().optional().describe('YYYY-MM-DD'),
		address: z.string().optional().describe('Street and number'),
		city: z.string().optional(),
		state: z.string().optional(),
		zip: z.string().optional(),
		country: z.string().optional(),
		timezone: z
			.enum([
				'America/New_York',
				'America/Chicago',
				'America/Denver',
				'America/Los_Angeles',
			])
			.optional(),
		language: z.string().optional(),
		custom_fields: map
			.optional()
			.describe(
				'Values of your own fields by internal_name, as listed by customFields.list',
			),
	}),
	'contacts.createWithOptInText': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		mobile_number: phone().describe('US phone number with at least 10 digits'),
		first_name: z.string().optional(),
		last_name: z.string().optional(),
		email: z.email().optional(),
		birthdate: z.iso.date().optional().describe('YYYY-MM-DD'),
		address: z.string().optional().describe('Street and number'),
		city: z.string().optional(),
		state: z.string().optional(),
		zip: z.string().optional(),
		country: z.string().optional(),
		timezone: z
			.enum([
				'America/New_York',
				'America/Chicago',
				'America/Denver',
				'America/Los_Angeles',
			])
			.optional(),
		language: z.string().optional(),
		custom_fields: map
			.optional()
			.describe(
				'Values of your own fields by internal_name, as listed by customFields.list',
			),
	}),
	'contacts.createSubscribed': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		mobile_number: phone().describe('US phone number with at least 10 digits'),
		first_name: z.string().optional(),
		last_name: z.string().optional(),
		email: z.email().optional(),
		birthdate: z.iso.date().optional().describe('YYYY-MM-DD'),
		address: z.string().optional().describe('Street and number'),
		city: z.string().optional(),
		state: z.string().optional(),
		zip: z.string().optional(),
		country: z.string().optional(),
		timezone: z
			.enum([
				'America/New_York',
				'America/Chicago',
				'America/Denver',
				'America/Los_Angeles',
			])
			.optional(),
		language: z.string().optional(),
		custom_fields: map
			.optional()
			.describe(
				'Values of your own fields by internal_name, as listed by customFields.list',
			),
	}),
	'contacts.get': z.strictObject({
		id: segment.describe('Id of the contact, from contacts.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'contacts.update': z
		.strictObject({
			id: segment.describe(
				'Id of the contact, or the mobile number such as +16155553338',
			),
			brand_id: segment
				.optional()
				.describe(
					'Id of the brand. Without it, the brand of the key is looked up',
				),
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			email: z.email().optional(),
			birthdate: z.iso.date().optional().describe('YYYY-MM-DD'),
			address: z.string().optional().describe('Street and number'),
			city: z.string().optional(),
			state: z.string().optional(),
			zip: z.string().optional(),
			country: z.string().optional(),
			timezone: z
				.enum([
					'America/New_York',
					'America/Chicago',
					'America/Denver',
					'America/Los_Angeles',
				])
				.optional(),
			language: z.string().optional(),
			custom_fields: map
				.optional()
				.describe(
					'Values of your own fields by internal_name, as listed by customFields.list',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'brand_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'contacts.setMobileNumber': z.strictObject({
		id: segment.describe(
			'Id of the contact, or the mobile number such as +16155553338',
		),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		mobile_number: phone().describe('US phone number with at least 10 digits'),
	}),
	'contacts.setOptInStatus': z.strictObject({
		id: segment.describe(
			'Id of the contact, or the mobile number such as +16155553338',
		),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		opt_in_status: z.enum([
			'not subscribed',
			'subscribed',
			'unsubscribed',
			'blocked',
		]),
	}),
	'contacts.delete': z.strictObject({
		id: segment.describe('Id of the contact, from contacts.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'customFields.list': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		data_type: z.enum(['string', 'boolean', 'date', 'number']).optional(),
		internal_name: z
			.string()
			.optional()
			.describe('Exact match, capitals count'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('50 without it'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagingData.hasMore is true or, without pagingData, until a page is empty',
			),
	}),
	'customFields.create': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		name: z.string(),
		data_type: z
			.enum(['string', 'boolean', 'date', 'number'])
			.describe(
				'Only used to check values that are entered. Stored values stay as they are',
			),
		description: z.string().optional(),
	}),
	'customFields.get': z.strictObject({
		id: segment.describe('Id of the field, from customFields.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'customFields.update': z
		.strictObject({
			id: segment.describe('Id of the field, from customFields.list'),
			brand_id: segment
				.optional()
				.describe(
					'Id of the brand. Without it, the brand of the key is looked up',
				),
			name: z.string().optional(),
			data_type: z
				.enum(['string', 'boolean', 'date', 'number'])
				.optional()
				.describe(
					'Only used to check values that are entered. Stored values stay as they are',
				),
			description: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'brand_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'customFields.delete': z.strictObject({
		id: segment.describe('Id of the field, from customFields.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'keywords.list': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		active: z.literal([0, 1]).optional(),
		word: z.string().optional().describe('Exact match, capitals count'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('50 without it'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagingData.hasMore is true or, without pagingData, until a page is empty',
			),
	}),
	'keywords.get': z.strictObject({
		id: segment.describe('Id of the keyword, from keywords.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'keywords.delete': z.strictObject({
		id: segment.describe('Id of the keyword, from keywords.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'lists.list': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		name: z.string().optional().describe('Exact match, capitals count'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('50 without it'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagingData.hasMore is true or, without pagingData, until a page is empty',
			),
	}),
	'lists.create': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		name: z.string(),
		description: z.string().optional(),
	}),
	'lists.get': z.strictObject({
		id: segment.describe('Id of the list, from lists.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'lists.update': z
		.strictObject({
			id: segment.describe('Id of the list, from lists.list'),
			brand_id: segment
				.optional()
				.describe(
					'Id of the brand. Without it, the brand of the key is looked up',
				),
			name: z.string().optional(),
			description: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'brand_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'lists.delete': z.strictObject({
		id: segment.describe('Id of the list, from lists.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'lists.countContacts': z.strictObject({
		id: segment.describe('Id of the list, from lists.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'lists.listContacts': z.strictObject({
		id: segment.describe('Id of the list, from lists.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('50 without it'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagingData.hasMore is true or, without pagingData, until a page is empty',
			),
	}),
	'lists.addContacts': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		contacts: z
			.array(
				z.strictObject({ contact_id: id, lists: z.array(id).min(1).max(100) }),
			)
			.min(1)
			.max(250)
			.describe('Contacts, each with the lists meant for them'),
	}),
	'lists.removeContacts': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		contacts: z
			.array(
				z.strictObject({ contact_id: id, lists: z.array(id).min(1).max(100) }),
			)
			.min(1)
			.max(250)
			.describe('Contacts, each with the lists meant for them'),
	}),
	'segments.list': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		name: z.string().optional().describe('Exact match, capitals count'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('50 without it'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagingData.hasMore is true or, without pagingData, until a page is empty',
			),
	}),
	'segments.get': z.strictObject({
		id: segment.describe('Id of the segment, from segments.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'segments.update': z
		.strictObject({
			id: segment.describe('Id of the segment, from segments.list'),
			brand_id: segment
				.optional()
				.describe(
					'Id of the brand. Without it, the brand of the key is looked up',
				),
			name: z.string().optional(),
			description: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'brand_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'segments.delete': z.strictObject({
		id: segment.describe('Id of the segment, from segments.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'segments.countContacts': z.strictObject({
		id: segment.describe('Id of the segment, from segments.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'segments.listContacts': z.strictObject({
		id: segment.describe('Id of the segment, from segments.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('50 without it'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagingData.hasMore is true or, without pagingData, until a page is empty',
			),
	}),
	'messages.list': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		status: z
			.string()
			.optional()
			.describe('Such as delivered, undelivered or processed'),
		direction: z.enum(['incoming', 'outgoing']).optional(),
		source: z
			.string()
			.optional()
			.describe('Such as Campaign, Keyword, InboxThread or API'),
		source_id: id
			.optional()
			.describe('Id of the source, such as the id of the campaign'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('50 without it'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagingData.hasMore is true or, without pagingData, until a page is empty',
			),
	}),
	'links.list': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		active: z.literal([0, 1]).optional(),
		name: z.string().optional().describe('Exact match, capitals count'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('50 without it'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagingData.hasMore is true or, without pagingData, until a page is empty',
			),
	}),
	'links.create': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		name: z.string(),
		url: z.url({ protocol: /^https?$/ }).describe('Where the link leads'),
		active: z
			.literal([0, 1])
			.optional()
			.describe('1 when it works, 0 when it is off'),
	}),
	'links.get': z.strictObject({
		id: segment.describe('Id of the link, from links.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'links.update': z
		.strictObject({
			id: segment.describe('Id of the link, from links.list'),
			brand_id: segment
				.optional()
				.describe(
					'Id of the brand. Without it, the brand of the key is looked up',
				),
			name: z.string().optional(),
			url: z
				.url({ protocol: /^https?$/ })
				.optional()
				.describe('Where the link leads'),
			active: z
				.literal([0, 1])
				.optional()
				.describe('1 when it works, 0 when it is off'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'brand_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'links.delete': z.strictObject({
		id: segment.describe('Id of the link, from links.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'popups.list': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		active: z.literal([0, 1]).optional(),
		name: z.string().optional().describe('Exact match, capitals count'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('50 without it'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagingData.hasMore is true or, without pagingData, until a page is empty',
			),
	}),
	'popups.get': z.strictObject({
		id: segment.describe('Id of the popup, from popups.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'popups.update': z
		.strictObject({
			id: segment.describe('Id of the popup, from popups.list'),
			brand_id: segment
				.optional()
				.describe(
					'Id of the brand. Without it, the brand of the key is looked up',
				),
			name: z.string().optional(),
			description: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'brand_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'popups.setActive': z.strictObject({
		id: segment.describe('Id of the popup, from popups.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		active: z.literal([0, 1]).describe('1 to show it, 0 to stop'),
	}),
	'popups.delete': z.strictObject({
		id: segment.describe('Id of the popup, from popups.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'workflows.list': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		active: z.literal([0, 1]).optional(),
		name: z.string().optional().describe('Exact match, capitals count'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('50 without it'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagingData.hasMore is true or, without pagingData, until a page is empty',
			),
	}),
	'workflows.get': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'workflows.update': z
		.strictObject({
			id: segment.describe('Id of the workflow, from workflows.list'),
			brand_id: segment
				.optional()
				.describe(
					'Id of the brand. Without it, the brand of the key is looked up',
				),
			name: z.string().optional(),
			description: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'brand_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'workflows.setEntryRule': z
		.strictObject({
			id: segment.describe('Id of the workflow, from workflows.list'),
			brand_id: segment
				.optional()
				.describe(
					'Id of the brand. Without it, the brand of the key is looked up',
				),
			entry_rule: z
				.enum(['once', 'oneAtTime', 'onceInTime', 'multiple'])
				.describe(
					'once: one time ever. oneAtTime: again after the contact has left it. onceInTime: once in the given time. multiple: no limit',
				),
			entry_rule_time_value: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Length of the time, for onceInTime'),
			entry_rule_time_unit: z
				.enum(['second', 'minute', 'hour', 'day'])
				.optional()
				.describe('For onceInTime'),
		})
		.refine(
			(value) =>
				(value.entry_rule === 'onceInTime') ===
					(value.entry_rule_time_value !== undefined) &&
				(value.entry_rule_time_value === undefined) ===
					(value.entry_rule_time_unit === undefined),
			'Give the time and its unit for onceInTime, and leave both out otherwise',
		),
	'workflows.setActive': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		active: z.literal([0, 1]).describe('1 to turn it on, 0 to turn it off'),
	}),
	'workflows.delete': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'conversations.list': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		status: z.enum(['open', 'pending', 'closed']).optional(),
		_contact_id: id.optional().describe('Id of the contact'),
		_assigned_to_user_id: id.optional().describe('Id of the teammate'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('50 without it'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagingData.hasMore is true or, without pagingData, until a page is empty',
			),
	}),
	'conversations.get': z.strictObject({
		id: segment.describe('Id of the conversation, from conversations.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'conversations.update': z
		.strictObject({
			id: segment.describe('Id of the conversation, from conversations.list'),
			brand_id: segment
				.optional()
				.describe(
					'Id of the brand. Without it, the brand of the key is looked up',
				),
			_assigned_to_user_id: id.optional().describe('Id of the teammate'),
			_inbox_tag_ids: z
				.array(id)
				.max(100)
				.optional()
				.describe(
					'Ids from inboxTags.list. List all tags the conversation should have. An empty list takes them all off',
				),
			status: z.enum(['open', 'pending', 'closed']).optional(),
			unread: z.literal([0, 1]).optional().describe('1 for unread, 0 for read'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'brand_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'inboxTags.list': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		name: z.string().optional().describe('Exact match, capitals count'),
		untag_on_thread_close: z.literal([0, 1]).optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('50 without it'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagingData.hasMore is true or, without pagingData, until a page is empty',
			),
	}),
	'inboxTags.get': z.strictObject({
		id: segment.describe('Id of the tag, from inboxTags.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'inboxTags.update': z
		.strictObject({
			id: segment.describe('Id of the tag, from inboxTags.list'),
			brand_id: segment
				.optional()
				.describe(
					'Id of the brand. Without it, the brand of the key is looked up',
				),
			name: z.string().optional(),
			description: z.string().optional(),
			color: z.string().optional(),
			untag_on_thread_close: z
				.literal([0, 1])
				.optional()
				.describe('1 to take the tag off when a conversation is closed'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'brand_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'inboxTags.delete': z.strictObject({
		id: segment.describe('Id of the tag, from inboxTags.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
	'analytics.countContacts': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		group: z.enum(['opt_in_status', 'source']).optional(),
	}),
	'analytics.getContactGrowth': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		group: z.enum(['contact_source']).optional(),
		compare: z
			.enum(['YoY', 'QoQ', 'MoM', 'WoW', 'DoD', 'PoP'])
			.optional()
			.describe(
				'Compare with the year, quarter, month, week or day before, or the period before (PoP)',
			),
		start: stamp().optional().describe('Such as 2027-01-15 10:00:00'),
		end: stamp().optional().describe('Such as 2027-01-31 23:59:59'),
		frequency: z.enum(['hour', 'day', 'month', 'year']).optional(),
	}),
	'analytics.getContactChanges': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		group: z.enum(['type', 'contact_source']).optional(),
		compare: z
			.enum(['YoY', 'QoQ', 'MoM', 'WoW', 'DoD', 'PoP'])
			.optional()
			.describe(
				'Compare with the year, quarter, month, week or day before, or the period before (PoP)',
			),
		start: stamp().optional().describe('Such as 2027-01-15 10:00:00'),
		end: stamp().optional().describe('Such as 2027-01-31 23:59:59'),
		frequency: z.enum(['hour', 'day', 'month', 'year']).optional(),
	}),
	'analytics.getOptInChanges': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		group: z
			.enum(['opt_in_status', 'contact_source', 'contact_unsubscribe_source'])
			.optional(),
		compare: z
			.enum(['YoY', 'QoQ', 'MoM', 'WoW', 'DoD', 'PoP'])
			.optional()
			.describe(
				'Compare with the year, quarter, month, week or day before, or the period before (PoP)',
			),
		start: stamp().optional().describe('Such as 2027-01-15 10:00:00'),
		end: stamp().optional().describe('Such as 2027-01-31 23:59:59'),
		frequency: z.enum(['hour', 'day', 'month', 'year']).optional(),
	}),
	'analytics.getCampaigns': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		group: z.enum(['contact_source']).optional(),
		compare: z
			.enum(['YoY', 'QoQ', 'MoM', 'WoW', 'DoD', 'PoP'])
			.optional()
			.describe(
				'Compare with the year, quarter, month, week or day before, or the period before (PoP)',
			),
		start: stamp().optional().describe('Such as 2027-01-15 10:00:00'),
		end: stamp().optional().describe('Such as 2027-01-31 23:59:59'),
		frequency: z.enum(['hour', 'day', 'month', 'year']).optional(),
	}),
	'analytics.getCampaign': z.strictObject({
		campaign_id: segment.describe('From campaigns.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		group: z.enum(['source']).optional(),
		compare: z
			.enum(['YoY', 'QoQ', 'MoM', 'WoW', 'DoD', 'PoP'])
			.optional()
			.describe(
				'Compare with the year, quarter, month, week or day before, or the period before (PoP)',
			),
		start: stamp().optional().describe('Such as 2027-01-15 10:00:00'),
		end: stamp().optional().describe('Such as 2027-01-31 23:59:59'),
		frequency: z.enum(['hour', 'day', 'month', 'year']).optional(),
	}),
	'analytics.getMessages': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		group: z.enum(['direction', 'source', 'status', 'weekday']).optional(),
		compare: z
			.enum(['YoY', 'QoQ', 'MoM', 'WoW', 'DoD', 'PoP'])
			.optional()
			.describe(
				'Compare with the year, quarter, month, week or day before, or the period before (PoP)',
			),
		start: stamp().optional().describe('Such as 2027-01-15 10:00:00'),
		end: stamp().optional().describe('Such as 2027-01-31 23:59:59'),
		frequency: z.enum(['hour', 'day', 'month', 'year']).optional(),
	}),
	'analytics.getCredits': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		group: z.enum(['source', 'status']).optional(),
		compare: z
			.enum(['YoY', 'QoQ', 'MoM', 'WoW', 'DoD', 'PoP'])
			.optional()
			.describe(
				'Compare with the year, quarter, month, week or day before, or the period before (PoP)',
			),
		start: stamp().optional().describe('Such as 2027-01-15 10:00:00'),
		end: stamp().optional().describe('Such as 2027-01-31 23:59:59'),
		frequency: z.enum(['hour', 'day', 'month', 'year']).optional(),
	}),
	'analytics.getInboxUsers': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		compare: z
			.enum(['YoY', 'QoQ', 'MoM', 'WoW', 'DoD', 'PoP'])
			.optional()
			.describe(
				'Compare with the year, quarter, month, week or day before, or the period before (PoP)',
			),
		start: stamp().optional().describe('Such as 2027-01-15 10:00:00'),
		end: stamp().optional().describe('Such as 2027-01-31 23:59:59'),
	}),
	'analytics.getInboxTags': z.strictObject({
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
		compare: z
			.enum(['YoY', 'QoQ', 'MoM', 'WoW', 'DoD', 'PoP'])
			.optional()
			.describe(
				'Compare with the year, quarter, month, week or day before, or the period before (PoP)',
			),
		start: stamp().optional().describe('Such as 2027-01-15 10:00:00'),
		end: stamp().optional().describe('Such as 2027-01-31 23:59:59'),
	}),
	'analytics.getWorkflow': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list'),
		brand_id: segment
			.optional()
			.describe(
				'Id of the brand. Without it, the brand of the key is looked up',
			),
	}),
};

export const slicktextEndpointOutputSchemas = {
	'brand.get': brandReply,
	'brand.getUsage': usageReply,
	'campaigns.list': z.looseObject({
		data: z.array(campaignReply),
		pagingData: pagingReply.nullish(),
	}),
	'campaigns.createDraft': z.looseObject({
		campaign_id: id,
		_brand_id: id.nullish(),
		_created_by_user_id: id.nullish(),
		name: text.nullish(),
		body: text.nullish(),
		media_url: text.nullish(),
		audience_size: count.nullish(),
		status: text.nullish(),
		status_detail: text.nullish(),
		status_date: text.nullish(),
		completion_percentage: count.nullish(),
		created: text.nullish(),
		scheduled: text.nullish(),
		started: text.nullish(),
		finished: text.nullish(),
		last_updated: text.nullish(),
		audience: z.array(audienceReply).nullish(),
	}),
	'campaigns.createAndSchedule': z.looseObject({
		campaign_id: id,
		_brand_id: id.nullish(),
		_created_by_user_id: id.nullish(),
		name: text.nullish(),
		body: text.nullish(),
		media_url: text.nullish(),
		audience_size: count.nullish(),
		status: text.nullish(),
		status_detail: text.nullish(),
		status_date: text.nullish(),
		completion_percentage: count.nullish(),
		created: text.nullish(),
		scheduled: text.nullish(),
		started: text.nullish(),
		finished: text.nullish(),
		last_updated: text.nullish(),
		audience: z.array(audienceReply).nullish(),
	}),
	'campaigns.createAndSend': z.looseObject({
		campaign_id: id,
		_brand_id: id.nullish(),
		_created_by_user_id: id.nullish(),
		name: text.nullish(),
		body: text.nullish(),
		media_url: text.nullish(),
		audience_size: count.nullish(),
		status: text.nullish(),
		status_detail: text.nullish(),
		status_date: text.nullish(),
		completion_percentage: count.nullish(),
		created: text.nullish(),
		scheduled: text.nullish(),
		started: text.nullish(),
		finished: text.nullish(),
		last_updated: text.nullish(),
		audience: z.array(audienceReply).nullish(),
	}),
	'campaigns.get': campaignReply,
	'campaigns.update': z.looseObject({
		campaign_id: id,
		_brand_id: id.nullish(),
		_created_by_user_id: id.nullish(),
		name: text.nullish(),
		body: text.nullish(),
		media_url: text.nullish(),
		audience_size: count.nullish(),
		status: text.nullish(),
		status_detail: text.nullish(),
		status_date: text.nullish(),
		completion_percentage: count.nullish(),
		created: text.nullish(),
		scheduled: text.nullish(),
		started: text.nullish(),
		finished: text.nullish(),
		last_updated: text.nullish(),
		audience: z.array(audienceReply).nullish(),
	}),
	'campaigns.schedule': z.looseObject({
		campaign_id: id,
		_brand_id: id.nullish(),
		_created_by_user_id: id.nullish(),
		name: text.nullish(),
		body: text.nullish(),
		media_url: text.nullish(),
		audience_size: count.nullish(),
		status: text.nullish(),
		status_detail: text.nullish(),
		status_date: text.nullish(),
		completion_percentage: count.nullish(),
		created: text.nullish(),
		scheduled: text.nullish(),
		started: text.nullish(),
		finished: text.nullish(),
		last_updated: text.nullish(),
		audience: z.array(audienceReply).nullish(),
	}),
	'campaigns.send': z.looseObject({
		campaign_id: id,
		_brand_id: id.nullish(),
		_created_by_user_id: id.nullish(),
		name: text.nullish(),
		body: text.nullish(),
		media_url: text.nullish(),
		audience_size: count.nullish(),
		status: text.nullish(),
		status_detail: text.nullish(),
		status_date: text.nullish(),
		completion_percentage: count.nullish(),
		created: text.nullish(),
		scheduled: text.nullish(),
		started: text.nullish(),
		finished: text.nullish(),
		last_updated: text.nullish(),
		audience: z.array(audienceReply).nullish(),
	}),
	'campaigns.moveToDraft': z.looseObject({
		campaign_id: id,
		_brand_id: id.nullish(),
		_created_by_user_id: id.nullish(),
		name: text.nullish(),
		body: text.nullish(),
		media_url: text.nullish(),
		audience_size: count.nullish(),
		status: text.nullish(),
		status_detail: text.nullish(),
		status_date: text.nullish(),
		completion_percentage: count.nullish(),
		created: text.nullish(),
		scheduled: text.nullish(),
		started: text.nullish(),
		finished: text.nullish(),
		last_updated: text.nullish(),
		audience: z.array(audienceReply).nullish(),
	}),
	'campaigns.delete': z.array(z.never()).nullable(),
	'contacts.list': z.looseObject({
		data: z.array(contactReply),
		pagingData: pagingReply.nullish(),
	}),
	'contacts.create': z.looseObject({
		contact_id: id,
		_brand_id: id.nullish(),
		first_name: text.nullish(),
		last_name: text.nullish(),
		mobile_number: text.nullish(),
		mobile_number_carrier: text.nullish(),
		email: text.nullish(),
		birthdate: text.nullish(),
		address: text.nullish(),
		city: text.nullish(),
		state: text.nullish(),
		zip: text.nullish(),
		country: text.nullish(),
		source: text.nullish(),
		_source_id: id.nullish(),
		sub_source: text.nullish(),
		_sub_source_id: id.nullish(),
		custom_fields: open.nullish(),
		timezone: text.nullish(),
		language: text.nullish(),
		opt_in_status: text.nullish(),
		last_opt_in_status_change: text.nullish(),
		created: text.nullish(),
		last_updated: text.nullish(),
	}),
	'contacts.createWithOptInText': z.looseObject({
		contact_id: id,
		_brand_id: id.nullish(),
		first_name: text.nullish(),
		last_name: text.nullish(),
		mobile_number: text.nullish(),
		mobile_number_carrier: text.nullish(),
		email: text.nullish(),
		birthdate: text.nullish(),
		address: text.nullish(),
		city: text.nullish(),
		state: text.nullish(),
		zip: text.nullish(),
		country: text.nullish(),
		source: text.nullish(),
		_source_id: id.nullish(),
		sub_source: text.nullish(),
		_sub_source_id: id.nullish(),
		custom_fields: open.nullish(),
		timezone: text.nullish(),
		language: text.nullish(),
		opt_in_status: text.nullish(),
		last_opt_in_status_change: text.nullish(),
		created: text.nullish(),
		last_updated: text.nullish(),
	}),
	'contacts.createSubscribed': z.looseObject({
		contact_id: id,
		_brand_id: id.nullish(),
		first_name: text.nullish(),
		last_name: text.nullish(),
		mobile_number: text.nullish(),
		mobile_number_carrier: text.nullish(),
		email: text.nullish(),
		birthdate: text.nullish(),
		address: text.nullish(),
		city: text.nullish(),
		state: text.nullish(),
		zip: text.nullish(),
		country: text.nullish(),
		source: text.nullish(),
		_source_id: id.nullish(),
		sub_source: text.nullish(),
		_sub_source_id: id.nullish(),
		custom_fields: open.nullish(),
		timezone: text.nullish(),
		language: text.nullish(),
		opt_in_status: text.nullish(),
		last_opt_in_status_change: text.nullish(),
		created: text.nullish(),
		last_updated: text.nullish(),
	}),
	'contacts.get': contactReply,
	'contacts.update': z.looseObject({
		contact_id: id,
		_brand_id: id.nullish(),
		first_name: text.nullish(),
		last_name: text.nullish(),
		mobile_number: text.nullish(),
		mobile_number_carrier: text.nullish(),
		email: text.nullish(),
		birthdate: text.nullish(),
		address: text.nullish(),
		city: text.nullish(),
		state: text.nullish(),
		zip: text.nullish(),
		country: text.nullish(),
		source: text.nullish(),
		_source_id: id.nullish(),
		sub_source: text.nullish(),
		_sub_source_id: id.nullish(),
		custom_fields: open.nullish(),
		timezone: text.nullish(),
		language: text.nullish(),
		opt_in_status: text.nullish(),
		last_opt_in_status_change: text.nullish(),
		created: text.nullish(),
		last_updated: text.nullish(),
	}),
	'contacts.setMobileNumber': z.looseObject({
		contact_id: id,
		_brand_id: id.nullish(),
		first_name: text.nullish(),
		last_name: text.nullish(),
		mobile_number: text.nullish(),
		mobile_number_carrier: text.nullish(),
		email: text.nullish(),
		birthdate: text.nullish(),
		address: text.nullish(),
		city: text.nullish(),
		state: text.nullish(),
		zip: text.nullish(),
		country: text.nullish(),
		source: text.nullish(),
		_source_id: id.nullish(),
		sub_source: text.nullish(),
		_sub_source_id: id.nullish(),
		custom_fields: open.nullish(),
		timezone: text.nullish(),
		language: text.nullish(),
		opt_in_status: text.nullish(),
		last_opt_in_status_change: text.nullish(),
		created: text.nullish(),
		last_updated: text.nullish(),
	}),
	'contacts.setOptInStatus': z.looseObject({
		contact_id: id,
		_brand_id: id.nullish(),
		first_name: text.nullish(),
		last_name: text.nullish(),
		mobile_number: text.nullish(),
		mobile_number_carrier: text.nullish(),
		email: text.nullish(),
		birthdate: text.nullish(),
		address: text.nullish(),
		city: text.nullish(),
		state: text.nullish(),
		zip: text.nullish(),
		country: text.nullish(),
		source: text.nullish(),
		_source_id: id.nullish(),
		sub_source: text.nullish(),
		_sub_source_id: id.nullish(),
		custom_fields: open.nullish(),
		timezone: text.nullish(),
		language: text.nullish(),
		opt_in_status: text.nullish(),
		last_opt_in_status_change: text.nullish(),
		created: text.nullish(),
		last_updated: text.nullish(),
	}),
	'contacts.delete': z.array(z.never()).nullable(),
	'customFields.list': z.looseObject({
		data: z.array(customFieldReply),
		pagingData: pagingReply.nullish(),
	}),
	'customFields.create': z.looseObject({
		custom_field_id: id,
		_brand_id: id.nullish(),
		name: text.nullish(),
		internal_name: text.nullish(),
		description: text.nullish(),
		data_type: text.nullish(),
		created: text.nullish(),
		last_updated: text.nullish(),
	}),
	'customFields.get': customFieldReply,
	'customFields.update': z.looseObject({
		custom_field_id: id,
		_brand_id: id.nullish(),
		name: text.nullish(),
		internal_name: text.nullish(),
		description: text.nullish(),
		data_type: text.nullish(),
		created: text.nullish(),
		last_updated: text.nullish(),
	}),
	'customFields.delete': z.array(z.never()).nullable(),
	'keywords.list': z.looseObject({
		data: z.array(keywordReply),
		pagingData: pagingReply.nullish(),
	}),
	'keywords.get': keywordReply,
	'keywords.delete': z.array(z.never()).nullable(),
	'lists.list': z.looseObject({
		data: z.array(listReply),
		pagingData: pagingReply.nullish(),
	}),
	'lists.create': z.looseObject({
		contact_list_id: id,
		_brand_id: id.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		created: text.nullish(),
	}),
	'lists.get': listReply,
	'lists.update': z.looseObject({
		contact_list_id: id,
		_brand_id: id.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		created: text.nullish(),
	}),
	'lists.delete': z.array(z.never()).nullable(),
	'lists.countContacts': count,
	'lists.listContacts': z.looseObject({
		data: z.array(contactReply),
		pagingData: pagingReply.nullish(),
	}),
	'lists.addContacts': z.looseObject({ count: count }),
	'lists.removeContacts': z.looseObject({ count: count }),
	'segments.list': z.looseObject({
		data: z.array(segmentReply),
		pagingData: pagingReply.nullish(),
	}),
	'segments.get': segmentReply,
	'segments.update': z.looseObject({
		segment_id: id,
		_brand_id: id.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		created: text.nullish(),
		last_updated: text.nullish(),
	}),
	'segments.delete': z.array(z.never()).nullable(),
	'segments.countContacts': count,
	'segments.listContacts': z.looseObject({
		data: z.array(contactReply),
		pagingData: pagingReply.nullish(),
	}),
	'messages.list': z.looseObject({
		data: z.array(messageReply),
		pagingData: pagingReply.nullish(),
	}),
	'links.list': z.looseObject({ data: z.array(linkReply) }),
	'links.create': z.looseObject({
		link_id: id,
		_brand_id: id.nullish(),
		_contact_id: id.nullish(),
		name: text.nullish(),
		url: text.nullish(),
		type: text.nullish(),
		source: text.nullish(),
		_source_id: id.nullish(),
		sub_source: text.nullish(),
		_sub_source_id: id.nullish(),
		clicks: count.nullish(),
		unique_clicks: count.nullish(),
		bot_clicks: count.nullish(),
		active: text.nullish(),
		created: text.nullish(),
		expires: text.nullish(),
	}),
	'links.get': linkReply,
	'links.update': z.looseObject({
		link_id: id,
		_brand_id: id.nullish(),
		_contact_id: id.nullish(),
		name: text.nullish(),
		url: text.nullish(),
		type: text.nullish(),
		source: text.nullish(),
		_source_id: id.nullish(),
		sub_source: text.nullish(),
		_sub_source_id: id.nullish(),
		clicks: count.nullish(),
		unique_clicks: count.nullish(),
		bot_clicks: count.nullish(),
		active: text.nullish(),
		created: text.nullish(),
		expires: text.nullish(),
	}),
	'links.delete': z.array(z.never()).nullable(),
	'popups.list': z.looseObject({
		data: z.array(popupReply),
		pagingData: pagingReply.nullish(),
	}),
	'popups.get': popupReply,
	'popups.update': z.looseObject({
		website_popup_id: id,
		_brand_id: id.nullish(),
		name: text.nullish(),
		deleted: text.nullish(),
		description: text.nullish(),
		min_page_views: text.nullish(),
		show_event: text.nullish(),
		show_delay_seconds: text.nullish(),
		show_inactivity_seconds: text.nullish(),
		show_scroll_percent: text.nullish(),
		show_scroll_text: text.nullish(),
		hide_from_known_contacts: text.nullish(),
		start_minimized: text.nullish(),
		reopen_value: text.nullish(),
		reopen_unit: text.nullish(),
		url_show_rules: open.nullish(),
		url_hide_rules: open.nullish(),
		show_date: text.nullish(),
		hide_date: text.nullish(),
		show_desktop: text.nullish(),
		show_tablet: text.nullish(),
		show_mobile: text.nullish(),
		html_build: text.nullish(),
		html_display: text.nullish(),
		website_preview_url: text.nullish(),
		double_opt_in_message: text.nullish(),
		opt_in_message: text.nullish(),
		opt_in_message_media_url: text.nullish(),
		active: text.nullish(),
		created: text.nullish(),
		last_updated: text.nullish(),
	}),
	'popups.setActive': z.looseObject({
		website_popup_id: id,
		_brand_id: id.nullish(),
		name: text.nullish(),
		deleted: text.nullish(),
		description: text.nullish(),
		min_page_views: text.nullish(),
		show_event: text.nullish(),
		show_delay_seconds: text.nullish(),
		show_inactivity_seconds: text.nullish(),
		show_scroll_percent: text.nullish(),
		show_scroll_text: text.nullish(),
		hide_from_known_contacts: text.nullish(),
		start_minimized: text.nullish(),
		reopen_value: text.nullish(),
		reopen_unit: text.nullish(),
		url_show_rules: open.nullish(),
		url_hide_rules: open.nullish(),
		show_date: text.nullish(),
		hide_date: text.nullish(),
		show_desktop: text.nullish(),
		show_tablet: text.nullish(),
		show_mobile: text.nullish(),
		html_build: text.nullish(),
		html_display: text.nullish(),
		website_preview_url: text.nullish(),
		double_opt_in_message: text.nullish(),
		opt_in_message: text.nullish(),
		opt_in_message_media_url: text.nullish(),
		active: text.nullish(),
		created: text.nullish(),
		last_updated: text.nullish(),
	}),
	'popups.delete': z.array(z.never()).nullable(),
	'workflows.list': z.looseObject({
		data: z.array(workflowReply),
		pagingData: pagingReply.nullish(),
	}),
	'workflows.get': workflowReply,
	'workflows.update': z.looseObject({
		workflow_id: id,
		_brand_id: id.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		entry_rule: text.nullish(),
		entry_rule_time_value: text.nullish(),
		entry_rule_time_unit: text.nullish(),
		active: text.nullish(),
		created: text.nullish(),
		last_updated: text.nullish(),
		last_activated: text.nullish(),
		last_deactivated: text.nullish(),
		last_cleared: text.nullish(),
	}),
	'workflows.setEntryRule': z.looseObject({
		workflow_id: id,
		_brand_id: id.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		entry_rule: text.nullish(),
		entry_rule_time_value: text.nullish(),
		entry_rule_time_unit: text.nullish(),
		active: text.nullish(),
		created: text.nullish(),
		last_updated: text.nullish(),
		last_activated: text.nullish(),
		last_deactivated: text.nullish(),
		last_cleared: text.nullish(),
	}),
	'workflows.setActive': z.looseObject({
		workflow_id: id,
		_brand_id: id.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		entry_rule: text.nullish(),
		entry_rule_time_value: text.nullish(),
		entry_rule_time_unit: text.nullish(),
		active: text.nullish(),
		created: text.nullish(),
		last_updated: text.nullish(),
		last_activated: text.nullish(),
		last_deactivated: text.nullish(),
		last_cleared: text.nullish(),
	}),
	'workflows.delete': z.array(z.never()).nullable(),
	'conversations.list': z.looseObject({
		data: z.array(conversationReply),
		pagingData: pagingReply.nullish(),
	}),
	'conversations.get': conversationReply,
	'conversations.update': z.looseObject({
		_id: id,
		_brand_id: id.nullish(),
		_contact_id: id.nullish(),
		status: text.nullish(),
		_last_message_id: id.nullish(),
		last_message: text.nullish(),
		last_message_direction: text.nullish(),
		last_message_sent: text.nullish(),
		_assigned_to_user_id: id.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		unread: text.nullish(),
		_inbox_tag_ids: z.array(open).nullish(),
	}),
	'inboxTags.list': z.looseObject({
		data: z.array(inboxTagReply),
		pagingData: pagingReply.nullish(),
	}),
	'inboxTags.get': inboxTagReply,
	'inboxTags.update': z.looseObject({
		inbox_tag_id: id,
		_brand_id: id.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		color: text.nullish(),
		untag_on_thread_close: text.nullish(),
		created: text.nullish(),
	}),
	'inboxTags.delete': z.array(z.never()).nullable(),
	'analytics.countContacts': z.looseObject({
		totals: z
			.looseObject({ total: count.nullish(), average: count.nullish() })
			.nullish(),
		groups: z.array(seriesReply),
	}),
	'analytics.getContactGrowth': z.looseObject({
		totals: z
			.looseObject({ total: count.nullish(), average: count.nullish() })
			.nullish(),
		groups: z.array(seriesReply),
	}),
	'analytics.getContactChanges': z.looseObject({
		totals: z
			.looseObject({ total: count.nullish(), average: count.nullish() })
			.nullish(),
		groups: z.array(seriesReply),
	}),
	'analytics.getOptInChanges': z.looseObject({
		totals: z
			.looseObject({ total: count.nullish(), average: count.nullish() })
			.nullish(),
		groups: z.array(seriesReply),
	}),
	'analytics.getCampaigns': z.looseObject({
		totals: z
			.looseObject({ total: count.nullish(), average: count.nullish() })
			.nullish(),
		groups: z.array(seriesReply),
	}),
	'analytics.getCampaign': campaignReportReply,
	'analytics.getMessages': z.looseObject({
		totals: z
			.looseObject({ total: count.nullish(), average: count.nullish() })
			.nullish(),
		groups: z.array(seriesReply),
	}),
	'analytics.getCredits': z.looseObject({
		totals: z
			.looseObject({ total: count.nullish(), average: count.nullish() })
			.nullish(),
		groups: z.array(seriesReply),
	}),
	'analytics.getInboxUsers': z.looseObject({
		data: z.array(userReportReply),
		pagingData: pagingReply.nullish(),
	}),
	'analytics.getInboxTags': z.looseObject({
		data: z.array(tagReportReply),
		pagingData: pagingReply.nullish(),
	}),
	'analytics.getWorkflow': workflowReportReply,
};
