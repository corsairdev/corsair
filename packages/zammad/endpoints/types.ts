import { FileInputSchema, FileOutputSchema } from 'corsair/http';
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

/** Zammad takes a condition, or a group of conditions, that is empty for every record. */
// Conditions are nested as deep as people build them.
const filters = (value: unknown): boolean => {
	const { conditions } = Object(value);
	return Array.isArray(conditions)
		? conditions.length > 0 && conditions.every(filters)
		: Object.keys(Object(value)).length > 0;
};

const firstArticleInput = z.strictObject({
	body: z.string(),
	subject: z.string().optional(),
	type: z
		.enum(['note', 'phone'])
		.optional()
		.describe('How it came in. note without it'),
	content_type: z
		.enum(['text/plain', 'text/html'])
		.optional()
		.describe('Kind of text in body. text/plain without it'),
	attachments: z
		.array(FileInputSchema)
		.min(1)
		.max(10)
		.optional()
		.describe('Files to attach, 20 MB in total at most'),
	time_unit: z
		.number()
		.optional()
		.describe('Time spent, in the unit of the account'),
});
const firstPublicArticleInput = z.strictObject({
	body: z.string(),
	subject: z.string().optional(),
	type: z
		.enum(['note', 'phone', 'web'])
		.optional()
		.describe('How it came in. note without it'),
	sender: z
		.enum(['Agent', 'Customer'])
		.optional()
		.describe('Who wrote it. Agent without it'),
	content_type: z
		.enum(['text/plain', 'text/html'])
		.optional()
		.describe('Kind of text in body. text/plain without it'),
	attachments: z
		.array(FileInputSchema)
		.min(1)
		.max(10)
		.optional()
		.describe('Files to attach, 20 MB in total at most'),
	time_unit: z
		.number()
		.optional()
		.describe('Time spent, in the unit of the account'),
});
const ticketChangeInput = z.strictObject({
	state: z.string().optional().describe('Name of the state from states.list'),
	state_id: id.optional().describe('Alternative to state'),
	priority: z
		.string()
		.optional()
		.describe('Name of the priority from priorities.list'),
	priority_id: id.optional().describe('Alternative to priority'),
	owner_id: id.optional().describe('Agent who works on it. 1 means nobody'),
	pending_time: z.iso
		.datetime({ offset: true })
		.optional()
		.describe(
			'Reminder or closing time, needed for a pending state. ISO 8601 with a time zone, such as 2027-01-15T09:00:00Z',
		),
});
const categoryChangeInput = z.strictObject({
	id: id
		.optional()
		.describe(
			'Id of a translation to change. Without it a new language is added',
		),
	kb_locale_id: id.optional().describe('For a new language'),
	title: z.string().optional(),
});
const categoryTextInput = z.strictObject({
	kb_locale_id: id.describe('Language from knowledgeBase.load'),
	title: z.string(),
});
const answerChangeInput = z.strictObject({
	id: id
		.optional()
		.describe(
			'Id of a translation to change. Without it a new language is added',
		),
	kb_locale_id: id.optional().describe('For a new language'),
	title: z.string().optional(),
	body: z.string().optional().describe('HTML. Replaces the whole text'),
});
const answerTextInput = z.strictObject({
	kb_locale_id: id.describe('Language from knowledgeBase.load'),
	title: z.string(),
	body: z.string().describe('HTML'),
});
const ticketReply = z.looseObject({
	id: id.nullish(),
	number: text.nullish(),
	title: text.nullish(),
	group_id: id.nullish(),
	group: text.nullish(),
	state_id: id.nullish(),
	state: text.nullish(),
	priority_id: id.nullish(),
	priority: text.nullish(),
	owner_id: id.nullish(),
	owner: text.nullish(),
	customer_id: id.nullish(),
	customer: text.nullish(),
	organization_id: id.nullish(),
	organization: text.nullish(),
	note: text.nullish(),
	type: text.nullish(),
	pending_time: text.nullish(),
	escalation_at: text.nullish(),
	first_response_at: text.nullish(),
	close_at: text.nullish(),
	last_contact_at: text.nullish(),
	last_contact_agent_at: text.nullish(),
	last_contact_customer_at: text.nullish(),
	article_count: count.nullish(),
	article_ids: z.array(open).nullish(),
	time_unit: count.nullish(),
	create_article_type: text.nullish(),
	create_article_sender: text.nullish(),
	preferences: open.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const attachmentReply = z.looseObject({
	id: id.nullish(),
	filename: text.nullish(),
	size: text.nullish(),
	store_file_id: id.nullish(),
	preferences: open.nullish(),
});
const articleReply = z.looseObject({
	id: id.nullish(),
	ticket_id: id.nullish(),
	type_id: id.nullish(),
	type: text.nullish(),
	sender_id: id.nullish(),
	sender: text.nullish(),
	from: text.nullish(),
	to: text.nullish(),
	cc: text.nullish(),
	subject: text.nullish(),
	body: text.nullish(),
	content_type: text.nullish(),
	reply_to: text.nullish(),
	in_reply_to: text.nullish(),
	message_id: id.nullish(),
	internal: flag.nullish(),
	origin_by_id: id.nullish(),
	time_unit: count.nullish(),
	attachments: z.array(attachmentReply).nullish(),
	preferences: open.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const tagReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	count: count.nullish(),
});
const linkRefReply = z.looseObject({
	link_type: text.nullish(),
	link_object: text.nullish(),
	link_object_value: text.nullish(),
});
const linkReply = z.looseObject({
	id: id.nullish(),
	link_type_id: id.nullish(),
	link_object_source_id: id.nullish(),
	link_object_source_value: text.nullish(),
	link_object_target_id: id.nullish(),
	link_object_target_value: text.nullish(),
	created_at: text.nullish(),
});
const mentionReply = z.looseObject({
	id: id.nullish(),
	mentionable_type: text.nullish(),
	mentionable_id: id.nullish(),
	user_id: id.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const timeAccountingReply = z.looseObject({
	id: id.nullish(),
	ticket_id: id.nullish(),
	ticket_article_id: id.nullish(),
	time_unit: text.nullish(),
	type_id: id.nullish(),
	type: text.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const byActivityReply = z.looseObject({
	time_unit: count.nullish(),
	ticket: open.nullish(),
	type: text.nullish(),
	agent: text.nullish(),
	created_at: text.nullish(),
	customer: open.nullish(),
	organization: open.nullish(),
});
const byTicketReply = z.looseObject({
	time_unit: count.nullish(),
	ticket: open.nullish(),
	agent: text.nullish(),
	customer: open.nullish(),
	organization: open.nullish(),
});
const byCustomerReply = z.looseObject({
	time_unit: count.nullish(),
	customer: open.nullish(),
	organization: open.nullish(),
});
const byOrganizationReply = z.looseObject({
	time_unit: count.nullish(),
	organization: open.nullish(),
});
const timeTypeReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	active: flag.nullish(),
	note: text.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const userReply = z.looseObject({
	id: id.nullish(),
	login: text.nullish(),
	firstname: text.nullish(),
	lastname: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	mobile: text.nullish(),
	fax: text.nullish(),
	web: text.nullish(),
	department: text.nullish(),
	street: text.nullish(),
	zip: text.nullish(),
	city: text.nullish(),
	country: text.nullish(),
	address: text.nullish(),
	organization_id: id.nullish(),
	organization: text.nullish(),
	organization_ids: z.array(open).nullish(),
	role_ids: z.array(open).nullish(),
	roles: z.array(open).nullish(),
	group_ids: open.nullish(),
	active: flag.nullish(),
	vip: flag.nullish(),
	verified: flag.nullish(),
	note: text.nullish(),
	last_login: text.nullish(),
	out_of_office: flag.nullish(),
	out_of_office_start_at: text.nullish(),
	out_of_office_end_at: text.nullish(),
	out_of_office_replacement_id: id.nullish(),
	preferences: open.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const organizationReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	shared: flag.nullish(),
	sharing_mode: text.nullish(),
	domain: text.nullish(),
	domain_assignment: flag.nullish(),
	active: flag.nullish(),
	vip: flag.nullish(),
	note: text.nullish(),
	member_ids: z.array(open).nullish(),
	members: z.array(open).nullish(),
	secondary_member_ids: z.array(open).nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const groupReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	name_last: text.nullish(),
	parent_id: id.nullish(),
	signature_id: id.nullish(),
	email_address_id: id.nullish(),
	assignment_timeout: count.nullish(),
	follow_up_possible: text.nullish(),
	reopen_time_in_days: count.nullish(),
	follow_up_assignment: flag.nullish(),
	shared_drafts: flag.nullish(),
	active: flag.nullish(),
	note: text.nullish(),
	user_ids: z.array(open).nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const roleReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	permission_ids: z.array(open).nullish(),
	permissions: z.array(open).nullish(),
	group_ids: open.nullish(),
	default_at_signup: flag.nullish(),
	active: flag.nullish(),
	note: text.nullish(),
	preferences: open.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const stateReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	state_type_id: id.nullish(),
	next_state_id: id.nullish(),
	ignore_escalation: flag.nullish(),
	default_create: flag.nullish(),
	default_follow_up: flag.nullish(),
	active: flag.nullish(),
	note: text.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const priorityReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	default_create: flag.nullish(),
	ui_icon: text.nullish(),
	ui_color: text.nullish(),
	active: flag.nullish(),
	note: text.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const overviewReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	link: text.nullish(),
	prio: count.nullish(),
	condition: open.nullish(),
	order: open.nullish(),
	group_by: text.nullish(),
	group_direction: text.nullish(),
	organization_shared: flag.nullish(),
	out_of_office: flag.nullish(),
	view: open.nullish(),
	role_ids: z.array(open).nullish(),
	user_ids: z.array(open).nullish(),
	active: flag.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const macroReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	perform: open.nullish(),
	ux_flow_next_up: text.nullish(),
	group_ids: z.array(open).nullish(),
	active: flag.nullish(),
	note: text.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const triggerReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	condition: open.nullish(),
	perform: open.nullish(),
	activator: text.nullish(),
	execution_condition_mode: text.nullish(),
	disable_notification: flag.nullish(),
	localization: text.nullish(),
	timezone: text.nullish(),
	active: flag.nullish(),
	note: text.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const jobReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	timeplan: open.nullish(),
	object: text.nullish(),
	condition: open.nullish(),
	perform: open.nullish(),
	disable_notification: flag.nullish(),
	last_run_at: text.nullish(),
	next_run_at: text.nullish(),
	running: flag.nullish(),
	processed: count.nullish(),
	matching: count.nullish(),
	active: flag.nullish(),
	note: text.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const slaReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	calendar_id: id.nullish(),
	first_response_time: count.nullish(),
	response_time: count.nullish(),
	update_time: count.nullish(),
	solution_time: count.nullish(),
	condition: open.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const calendarReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	timezone: text.nullish(),
	business_hours: open.nullish(),
	default: flag.nullish(),
	ical_url: text.nullish(),
	public_holidays: open.nullish(),
	last_log: text.nullish(),
	last_sync: text.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const textModuleReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	keywords: text.nullish(),
	content: text.nullish(),
	group_ids: z.array(open).nullish(),
	active: flag.nullish(),
	note: text.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const templateReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	options: open.nullish(),
	active: flag.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const webhookReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	endpoint: text.nullish(),
	http_method: text.nullish(),
	signature_token: text.nullish(),
	ssl_verify: flag.nullish(),
	basic_auth_username: text.nullish(),
	basic_auth_password: text.nullish(),
	bearer_token: text.nullish(),
	pre_defined_webhook_type: text.nullish(),
	customized_payload: flag.nullish(),
	custom_payload: text.nullish(),
	active: flag.nullish(),
	note: text.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const reportProfileReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	condition: open.nullish(),
	role_ids: z.array(open).nullish(),
	active: flag.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const workflowReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	object: text.nullish(),
	condition_saved: open.nullish(),
	condition_selected: open.nullish(),
	perform: open.nullish(),
	priority: count.nullish(),
	stop_after_match: flag.nullish(),
	changeable: flag.nullish(),
	active: flag.nullish(),
	preferences: open.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const signatureReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	body: text.nullish(),
	active: flag.nullish(),
	note: text.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const emailAddressReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	channel_id: id.nullish(),
	active: flag.nullish(),
	note: text.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const attributeReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	object: text.nullish(),
	object_lookup_id: id.nullish(),
	display: text.nullish(),
	data_type: text.nullish(),
	data_option: open.nullish(),
	data_option_new: open.nullish(),
	screens: open.nullish(),
	position: count.nullish(),
	editable: flag.nullish(),
	active: flag.nullish(),
	to_create: flag.nullish(),
	to_migrate: flag.nullish(),
	to_delete: flag.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const notificationReply = z.looseObject({
	id: id.nullish(),
	o_id: id.nullish(),
	object: text.nullish(),
	object_lookup_id: id.nullish(),
	type: text.nullish(),
	type_lookup_id: id.nullish(),
	seen: flag.nullish(),
	user_id: id.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const checklistTemplateReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	active: flag.nullish(),
	item_ids: z.array(open).nullish(),
	sorted_item_ids: z.array(open).nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const kbHitReply = z.looseObject({ id: id.nullish(), type: text.nullish() });
const kbDetailReply = z.looseObject({
	id: id.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	body: text.nullish(),
	url: text.nullish(),
	icon: text.nullish(),
	date: text.nullish(),
	tags: z.array(open).nullish(),
});
const kbPermissionReply = z.looseObject({
	id: id.nullish(),
	access: text.nullish(),
	role_id: id.nullish(),
});
const roleRefReply = z.looseObject({ id: id.nullish(), name: text.nullish() });
const auditLogReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	user_fullname: text.nullish(),
	action_type: text.nullish(),
	auditable_type: text.nullish(),
	auditable_id: id.nullish(),
	auditable_name: text.nullish(),
	value_from: open.nullish(),
	value_to: open.nullish(),
	source_ip: text.nullish(),
	preferences: open.nullish(),
	created_at: text.nullish(),
});
const privacyTaskReply = z.looseObject({
	id: id.nullish(),
	state: text.nullish(),
	deletable_type: text.nullish(),
	deletable_id: id.nullish(),
	preferences: open.nullish(),
	updated_by_id: id.nullish(),
	created_by_id: id.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});

export const zammadEndpointInputSchemas = {
	'tickets.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('100 without it, 100 at most. A shorter page is the last one'),
	}),
	'tickets.create': z
		.strictObject({
			title: z.string(),
			group: z
				.string()
				.optional()
				.describe(
					'Name of the group that works on it, with its parents for a subgroup',
				),
			group_id: id.optional().describe('Alternative to group'),
			customer_id: id.optional().describe('Id of the user it is for'),
			customer_email: z
				.email()
				.optional()
				.describe('Alternative to customer_id'),
			article: firstArticleInput,
			state: z
				.string()
				.optional()
				.describe('Name of the state from states.list'),
			state_id: id.optional().describe('Alternative to state'),
			priority: z
				.string()
				.optional()
				.describe('Name of the priority from priorities.list'),
			priority_id: id.optional().describe('Alternative to priority'),
			owner_id: id.optional().describe('Agent who works on it. 1 means nobody'),
			pending_time: z.iso
				.datetime({ offset: true })
				.optional()
				.describe(
					'Reminder or closing time, needed for a pending state. ISO 8601 with a time zone, such as 2027-01-15T09:00:00Z',
				),
			tags: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Tags without a comma'),
			type: z
				.string()
				.optional()
				.describe('Ticket type, when the account uses types'),
			note: z.string().optional().describe('Short note on the ticket itself'),
			custom_fields: map
				.optional()
				.describe(
					'Values of your own fields, by their internal name, as listed by objects.list',
				),
		})
		.refine(
			(value) => (value.group === undefined) !== (value.group_id === undefined),
			'Give group or group_id',
		)
		.refine(
			(value) =>
				(value.customer_id === undefined) !==
				(value.customer_email === undefined),
			'Give customer_id or customer_email',
		),
	'tickets.createPublic': z
		.strictObject({
			title: z.string(),
			group: z
				.string()
				.optional()
				.describe(
					'Name of the group that works on it, with its parents for a subgroup',
				),
			group_id: id.optional().describe('Alternative to group'),
			customer_id: id.optional().describe('Id of the user it is for'),
			customer_email: z
				.email()
				.optional()
				.describe('Alternative to customer_id'),
			article: firstPublicArticleInput,
			state: z
				.string()
				.optional()
				.describe('Name of the state from states.list'),
			state_id: id.optional().describe('Alternative to state'),
			priority: z
				.string()
				.optional()
				.describe('Name of the priority from priorities.list'),
			priority_id: id.optional().describe('Alternative to priority'),
			owner_id: id.optional().describe('Agent who works on it. 1 means nobody'),
			pending_time: z.iso
				.datetime({ offset: true })
				.optional()
				.describe(
					'Reminder or closing time, needed for a pending state. ISO 8601 with a time zone, such as 2027-01-15T09:00:00Z',
				),
			tags: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Tags without a comma'),
			type: z
				.string()
				.optional()
				.describe('Ticket type, when the account uses types'),
			note: z.string().optional().describe('Short note on the ticket itself'),
			custom_fields: map
				.optional()
				.describe(
					'Values of your own fields, by their internal name, as listed by objects.list',
				),
		})
		.refine(
			(value) => (value.group === undefined) !== (value.group_id === undefined),
			'Give group or group_id',
		)
		.refine(
			(value) =>
				(value.customer_id === undefined) !==
				(value.customer_email === undefined),
			'Give customer_id or customer_email',
		),
	'tickets.createWithEmail': z
		.strictObject({
			title: z.string().describe('Also the subject of the email'),
			group: z
				.string()
				.optional()
				.describe(
					'Name of the group that sends it, with its parents for a subgroup',
				),
			group_id: id.optional().describe('Alternative to group'),
			customer_email: z.email().describe('Who gets the email'),
			cc: z
				.array(z.email())
				.max(20)
				.optional()
				.describe('More addresses that get a copy'),
			body: z.string(),
			content_type: z
				.enum(['text/plain', 'text/html'])
				.optional()
				.describe('Kind of text in body. text/plain without it'),
			attachments: z
				.array(FileInputSchema)
				.min(1)
				.max(10)
				.optional()
				.describe('Files to attach, 20 MB in total at most'),
			state: z
				.string()
				.optional()
				.describe('Name of the state from states.list'),
			state_id: id.optional().describe('Alternative to state'),
			priority: z
				.string()
				.optional()
				.describe('Name of the priority from priorities.list'),
			priority_id: id.optional().describe('Alternative to priority'),
			owner_id: id.optional().describe('Agent who works on it. 1 means nobody'),
			pending_time: z.iso
				.datetime({ offset: true })
				.optional()
				.describe(
					'Reminder or closing time, needed for a pending state. ISO 8601 with a time zone, such as 2027-01-15T09:00:00Z',
				),
			tags: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Tags without a comma'),
		})
		.refine(
			(value) => (value.group === undefined) !== (value.group_id === undefined),
			'Give group or group_id',
		),
	'tickets.search': z.strictObject({
		query: z
			.string()
			.describe(
				'Text, or fields as in state.name:open AND priority.id:3 when the server has Elasticsearch',
			),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('50 without it, 200 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'tickets.filter': z
		.strictObject({
			condition: map.describe(
				'All of these must match. Fields with an operator and a value',
			),
			page: z.number().int().min(1).optional().describe('Starts at 1'),
			per_page: z
				.number()
				.int()
				.min(1)
				.max(200)
				.optional()
				.describe('50 without it, 200 at most. A shorter page is the last one'),
			sort_by: z.string().optional().describe('Field to sort by'),
			order_by: z.enum(['asc', 'desc']).optional(),
		})
		.refine(
			({ condition }) => condition === undefined || filters(condition),
			'An empty condition would match every record',
		),
	'tickets.get': z.strictObject({ id: segment }),
	'tickets.update': z
		.strictObject({
			id: segment,
			title: z.string().optional(),
			state: z
				.string()
				.optional()
				.describe('Name of the state from states.list'),
			state_id: id.optional().describe('Alternative to state'),
			priority: z
				.string()
				.optional()
				.describe('Name of the priority from priorities.list'),
			priority_id: id.optional().describe('Alternative to priority'),
			owner_id: id.optional().describe('Agent who works on it. 1 means nobody'),
			pending_time: z.iso
				.datetime({ offset: true })
				.optional()
				.describe(
					'Reminder or closing time, needed for a pending state. ISO 8601 with a time zone, such as 2027-01-15T09:00:00Z',
				),
			type: z.string().optional(),
			note: z.string().optional(),
			custom_fields: map
				.optional()
				.describe(
					'Values of your own fields, by their internal name, as listed by objects.list',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'tickets.moveToGroup': z
		.strictObject({
			id: segment,
			group: z
				.string()
				.optional()
				.describe('Name of the group, with its parents for a subgroup'),
			group_id: id.optional().describe('Alternative to group'),
		})
		.refine(
			(value) => (value.group === undefined) !== (value.group_id === undefined),
			'Give group or group_id',
		),
	'tickets.setCustomer': z.strictObject({
		id: segment,
		customer_id: id.describe('Id of the user'),
		organization_id: id
			.optional()
			.describe(
				'Organization of that user. The main one of the user without it',
			),
	}),
	'tickets.delete': z.strictObject({ id: segment }),
	'tickets.getHistory': z.strictObject({ id: segment }),
	'tickets.listByCustomer': z.strictObject({
		customer_id: id.describe('Id of the user'),
	}),
	'tickets.getStats': z
		.strictObject({
			user_id: id
				.optional()
				.describe('Id of a user. Give this or organization_id'),
			organization_id: id.optional().describe('Id of an organization'),
		})
		.refine(
			(value) =>
				(value.user_id === undefined) !== (value.organization_id === undefined),
			'Give user_id or organization_id',
		),
	'tickets.updateMany': z
		.strictObject({
			ticket_ids: z.array(id).min(1).max(100).describe('Ids of the tickets'),
			attributes: ticketChangeInput,
		})
		.refine(
			({ attributes }) =>
				Object.values(attributes).some((v) => v !== undefined && v !== ''),
			'Give at least one value to change',
		),
	'tickets.applyMacro': z.strictObject({
		ticket_ids: z.array(id).min(1).max(100).describe('Ids of the tickets'),
		macro_id: id.describe('Id from macros.list'),
	}),
	'tickets.merge': z.strictObject({
		source_ticket_id: segment.describe('Id of the ticket that goes away'),
		target_ticket_number: segment.describe(
			'Number, not id, of the ticket that stays',
		),
	}),
	'tickets.summarize': z.strictObject({ id: segment }),
	'articles.listByTicket': z.strictObject({
		id: segment.describe('Id of the ticket, not its number'),
	}),
	'articles.get': z.strictObject({ id: segment }),
	'articles.setVisibility': z.strictObject({
		id: segment,
		internal: z.boolean().describe('true hides it from the customer'),
	}),
	'articles.delete': z.strictObject({ id: segment }),
	'articles.addNote': z.strictObject({
		ticket_id: id.describe('Id of the ticket, not its number'),
		subject: z.string().optional(),
		body: z.string(),
		content_type: z
			.enum(['text/plain', 'text/html'])
			.optional()
			.describe('Kind of text in body. text/plain without it'),
		attachments: z
			.array(FileInputSchema)
			.min(1)
			.max(10)
			.optional()
			.describe('Files to attach, 20 MB in total at most'),
		time_unit: z
			.number()
			.optional()
			.describe('Time spent, in the unit of the account'),
		type: z.enum(['note', 'phone']).optional().describe('note without it'),
	}),
	'articles.addPublic': z.strictObject({
		ticket_id: id.describe('Id of the ticket, not its number'),
		subject: z.string().optional(),
		body: z.string(),
		content_type: z
			.enum(['text/plain', 'text/html'])
			.optional()
			.describe('Kind of text in body. text/plain without it'),
		attachments: z
			.array(FileInputSchema)
			.min(1)
			.max(10)
			.optional()
			.describe('Files to attach, 20 MB in total at most'),
		time_unit: z
			.number()
			.optional()
			.describe('Time spent, in the unit of the account'),
		type: z
			.enum(['note', 'phone', 'web'])
			.optional()
			.describe('note without it'),
		sender: z
			.enum(['Agent', 'Customer'])
			.optional()
			.describe('Who wrote it. Agent without it'),
	}),
	'articles.sendEmail': z.strictObject({
		ticket_id: id.describe('Id of the ticket, not its number'),
		subject: z.string().optional(),
		body: z.string(),
		content_type: z
			.enum(['text/plain', 'text/html'])
			.optional()
			.describe('Kind of text in body. text/plain without it'),
		attachments: z
			.array(FileInputSchema)
			.min(1)
			.max(10)
			.optional()
			.describe('Files to attach, 20 MB in total at most'),
		time_unit: z
			.number()
			.optional()
			.describe('Time spent, in the unit of the account'),
		to: z.array(z.email()).min(1).max(20).describe('Addresses'),
		cc: z.array(z.email()).max(20).optional(),
		in_reply_to: z
			.string()
			.optional()
			.describe('message_id of the email it answers'),
	}),
	'articles.sendMessage': z
		.strictObject({
			ticket_id: id.describe('Id of the ticket, not its number'),
			type: z.enum(['sms', 'whatsapp message', 'telegram personal-message']),
			body: z.string(),
			to: z.string().optional().describe('Phone number, for sms'),
		})
		.refine(
			({ type, to }) => (type === 'sms') === (to !== undefined),
			'Give to for sms, and leave it out otherwise',
		)
		.refine(
			({ type, body }) => type !== 'sms' || body.length <= 160,
			'An SMS has 160 characters at most',
		),
	'articles.getAttachment': z.strictObject({
		ticket_id: segment,
		article_id: segment,
		id: segment.describe('Id of the attachment'),
	}),
	'articles.getRawEmail': z.strictObject({
		id: segment.describe('Id of the message'),
	}),
	'tags.list': z.strictObject({
		object: z
			.enum(['Ticket', 'KnowledgeBaseAnswer'])
			.describe('Kind of record'),
		o_id: id.describe('Id of the ticket or answer'),
	}),
	'tags.add': z.strictObject({
		object: z.enum(['Ticket', 'KnowledgeBaseAnswer']),
		o_id: id.describe('Id of the ticket or answer'),
		item: z.string().min(1).describe('One tag'),
	}),
	'tags.remove': z.strictObject({
		object: z.enum(['Ticket', 'KnowledgeBaseAnswer']),
		o_id: id.describe('Id of the ticket or answer'),
		item: z.string().min(1).describe('One tag'),
	}),
	'tags.search': z.strictObject({
		term: z.string().describe('Part of the tag'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'10 without it. There are no pages, so ask for more when you get as many as this',
			),
	}),
	'tags.listAll': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'5000 without it. There are no pages, so ask for more when you get as many as this',
			),
	}),
	'tags.create': z.strictObject({ name: z.string() }),
	'tags.rename': z.strictObject({ id: segment, name: z.string() }),
	'tags.delete': z.strictObject({ id: segment }),
	'links.list': z.strictObject({
		link_object: z
			.enum(['Ticket', 'KnowledgeBase::Answer::Translation'])
			.describe('Kind of record'),
		link_object_value: z.string().describe('Its id'),
	}),
	'links.add': z.strictObject({
		link_type: z
			.enum(['normal', 'parent', 'child'])
			.describe('What the source is to the target'),
		link_object_source: z.enum([
			'Ticket',
			'KnowledgeBase::Answer::Translation',
		]),
		link_object_source_number: z
			.string()
			.describe(
				'The number of a ticket, not its id. For an answer, the id of its translation',
			),
		link_object_target: z.enum([
			'Ticket',
			'KnowledgeBase::Answer::Translation',
		]),
		link_object_target_value: z.string().describe('The id, not the number'),
	}),
	'links.remove': z.strictObject({
		link_type: z
			.enum(['normal', 'parent', 'child'])
			.describe('What the source is to the target'),
		link_object_source: z.enum([
			'Ticket',
			'KnowledgeBase::Answer::Translation',
		]),
		link_object_source_value: z.string().describe('The id, not the number'),
		link_object_target: z.enum([
			'Ticket',
			'KnowledgeBase::Answer::Translation',
		]),
		link_object_target_value: z.string().describe('The id, not the number'),
	}),
	'mentions.list': z.strictObject({
		mentionable_type: z.enum(['Ticket']).describe('Always Ticket'),
		mentionable_id: id.describe('Id of the ticket'),
	}),
	'mentions.follow': z.strictObject({
		mentionable_type: z.enum(['Ticket']),
		mentionable_id: id.describe('Id of the ticket'),
	}),
	'mentions.unfollow': z.strictObject({ id: segment }),
	'timeEntries.list': z.strictObject({
		ticket_id: segment.describe('Id of the ticket'),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
	}),
	'timeEntries.create': z.strictObject({
		ticket_id: segment.describe('Id of the ticket'),
		time_unit: z.number().describe('Time spent, in the unit of the account'),
		type_id: id.optional().describe('Activity type from timeTypes.list'),
	}),
	'timeEntries.get': z.strictObject({
		ticket_id: segment.describe('Id of the ticket'),
		id: segment,
	}),
	'timeEntries.update': z
		.strictObject({
			ticket_id: segment.describe('Id of the ticket'),
			id: segment,
			time_unit: z
				.number()
				.optional()
				.describe('Time spent, in the unit of the account'),
			type_id: id.optional().describe('Activity type from timeTypes.list'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'timeEntries.delete': z.strictObject({
		ticket_id: segment.describe('Id of the ticket'),
		id: segment,
	}),
	'timeReports.byActivity': z.strictObject({
		year: segment,
		month: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Only the last ones. All of them without it'),
	}),
	'timeReports.byTicket': z.strictObject({
		year: segment,
		month: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Only the last ones. All of them without it'),
	}),
	'timeReports.byCustomer': z.strictObject({
		year: segment,
		month: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Only the last ones. All of them without it'),
	}),
	'timeReports.byOrganization': z.strictObject({
		year: segment,
		month: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Only the last ones. All of them without it'),
	}),
	'timeTypes.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'timeTypes.create': z.strictObject({
		name: z.string(),
		active: z.boolean().optional(),
		note: z.string().optional(),
	}),
	'timeTypes.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			active: z.boolean().optional(),
			note: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'users.getMe': z.strictObject({}),
	'users.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
	}),
	'users.create': z
		.strictObject({
			email: z.email().optional(),
			login: z.string().optional().describe('The email address without it'),
			firstname: z.string().optional(),
			lastname: z.string().optional(),
			phone: z.string().optional(),
			mobile: z.string().optional(),
			fax: z.string().optional(),
			web: z.string().optional(),
			department: z.string().optional(),
			street: z.string().optional(),
			zip: z.string().optional(),
			city: z.string().optional(),
			country: z.string().optional(),
			address: z.string().optional(),
			vip: z.boolean().optional(),
			note: z.string().optional().describe('Only agents see it'),
			custom_fields: map
				.optional()
				.describe(
					'Values of your own fields, by their internal name, as listed by objects.list',
				),
		})
		.refine(
			({ firstname, lastname, email, login, phone, mobile }) =>
				Boolean(firstname || lastname || email || login || phone || mobile),
			'Give a name, an email address or a phone number',
		),
	'users.invite': z.strictObject({
		email: z.email(),
		firstname: z.string().optional(),
		lastname: z.string().optional(),
	}),
	'users.search': z.strictObject({
		query: z
			.string()
			.describe(
				'Text to look for, or fields as in email:sam@example.org when the server has Elasticsearch',
			),
		role_ids: z.array(id).optional().describe('Only with one of these roles'),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('50 without it, 200 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'users.get': z.strictObject({ id: segment }),
	'users.update': z
		.strictObject({
			id: segment,
			firstname: z.string().optional(),
			lastname: z.string().optional(),
			phone: z.string().optional(),
			mobile: z.string().optional(),
			fax: z.string().optional(),
			web: z.string().optional(),
			department: z.string().optional(),
			street: z.string().optional(),
			zip: z.string().optional(),
			city: z.string().optional(),
			country: z.string().optional(),
			address: z.string().optional(),
			vip: z.boolean().optional(),
			note: z.string().optional().describe('Only agents see it'),
			custom_fields: map
				.optional()
				.describe(
					'Values of your own fields, by their internal name, as listed by objects.list',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'users.setLogin': z
		.strictObject({
			id: segment,
			email: z.email().optional(),
			login: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'users.setActive': z.strictObject({ id: segment, active: z.boolean() }),
	'users.setRoles': z.strictObject({
		id: segment,
		role_ids: z.array(id).min(1).describe('Ids from roles.list'),
	}),
	'users.setGroups': z.strictObject({
		id: segment,
		group_ids: z
			.record(
				z.string(),
				z
					.array(z.enum(['full', 'read', 'create', 'change', 'overview']))
					.min(1),
			)
			.describe('Rights by group id'),
	}),
	'users.setOrganizations': z
		.strictObject({
			id: segment,
			organization_id: id
				.nullable()
				.optional()
				.describe('Main organization. null takes the user out of it'),
			organization_ids: z
				.array(id)
				.optional()
				.describe('All further ones. Those you leave out are removed'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'users.delete': z.strictObject({ id: segment }),
	'users.getHistory': z.strictObject({ id: segment }),
	'organizations.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'organizations.create': z.strictObject({
		name: z.string(),
		vip: z.boolean().optional(),
		note: z.string().optional(),
		custom_fields: map
			.optional()
			.describe(
				'Values of your own fields, by their internal name, as listed by objects.list',
			),
		domain: z.string().optional().describe('Email domain of its people'),
	}),
	'organizations.search': z.strictObject({
		query: z.string().describe('Text to look for'),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('50 without it, 200 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'organizations.get': z.strictObject({ id: segment }),
	'organizations.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			vip: z.boolean().optional(),
			note: z.string().optional(),
			custom_fields: map
				.optional()
				.describe(
					'Values of your own fields, by their internal name, as listed by objects.list',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'organizations.setSharing': z
		.strictObject({
			id: segment,
			domain: z.string().optional().describe('Email domain of its people'),
			shared: z
				.boolean()
				.optional()
				.describe('true: every member sees all tickets of the organization'),
			domain_assignment: z
				.boolean()
				.optional()
				.describe('true: new users with its domain join it'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'organizations.setMembers': z.strictObject({
		id: segment,
		member_ids: z.array(id).describe('Ids of users'),
	}),
	'organizations.setActive': z.strictObject({
		id: segment,
		active: z.boolean(),
	}),
	'organizations.delete': z.strictObject({ id: segment }),
	'organizations.getHistory': z.strictObject({ id: segment }),
	'groups.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'groups.create': z.strictObject({
		name: z.string().describe('Name, with its parents as in Sales::Europe'),
		email_address_id: id
			.optional()
			.describe('Address it sends from, from emailAddresses.list'),
		signature_id: id.optional().describe('Signature from signatures.list'),
		assignment_timeout: z
			.number()
			.int()
			.optional()
			.describe('Minutes until an untouched ticket is free again'),
		follow_up_possible: z
			.enum(['yes', 'no', 'new_ticket', 'new_ticket_after_certain_time'])
			.optional()
			.describe('What an answer to a closed ticket does'),
		reopen_time_in_days: z.number().int().optional(),
		follow_up_assignment: z
			.boolean()
			.optional()
			.describe('The last agent keeps a ticket that is opened again'),
		shared_drafts: z.boolean().optional(),
		active: z.boolean().optional(),
		note: z.string().optional(),
	}),
	'groups.search': z.strictObject({
		query: z.string().describe('Text to look for'),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('50 without it, 200 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'groups.get': z.strictObject({ id: segment }),
	'groups.update': z
		.strictObject({
			id: segment,
			name: z
				.string()
				.optional()
				.describe('Name, with its parents as in Sales::Europe'),
			email_address_id: id
				.optional()
				.describe('Address it sends from, from emailAddresses.list'),
			signature_id: id.optional().describe('Signature from signatures.list'),
			assignment_timeout: z
				.number()
				.int()
				.optional()
				.describe('Minutes until an untouched ticket is free again'),
			follow_up_possible: z
				.enum(['yes', 'no', 'new_ticket', 'new_ticket_after_certain_time'])
				.optional()
				.describe('What an answer to a closed ticket does'),
			reopen_time_in_days: z.number().int().optional(),
			follow_up_assignment: z
				.boolean()
				.optional()
				.describe('The last agent keeps a ticket that is opened again'),
			shared_drafts: z.boolean().optional(),
			active: z.boolean().optional(),
			note: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'groups.delete': z.strictObject({ id: segment }),
	'roles.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'roles.create': z.strictObject({
		name: z.string(),
		permission_ids: z
			.array(id)
			.optional()
			.describe('Ids of all permissions it gives, as other roles list them'),
		group_ids: z
			.record(
				z.string(),
				z
					.array(z.enum(['full', 'read', 'create', 'change', 'overview']))
					.min(1),
			)
			.optional()
			.describe('Rights by group id'),
		default_at_signup: z.boolean().optional().describe('New users get it'),
		active: z.boolean().optional(),
		note: z.string().optional(),
	}),
	'roles.search': z.strictObject({
		query: z.string().describe('Text to look for'),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('50 without it, 200 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'roles.get': z.strictObject({ id: segment }),
	'roles.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			permission_ids: z
				.array(id)
				.optional()
				.describe('Ids of all permissions it gives, as other roles list them'),
			group_ids: z
				.record(
					z.string(),
					z
						.array(z.enum(['full', 'read', 'create', 'change', 'overview']))
						.min(1),
				)
				.optional()
				.describe('Rights by group id'),
			default_at_signup: z.boolean().optional().describe('New users get it'),
			active: z.boolean().optional(),
			note: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'states.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'states.create': z.strictObject({
		name: z.string(),
		state_type_id: id.describe('Kind of state, as other states have it'),
		next_state_id: id
			.optional()
			.describe('State a pending ticket gets when its time is over'),
		ignore_escalation: z
			.boolean()
			.optional()
			.describe('Stops the clock of the SLA'),
		note: z.string().optional(),
		active: z.boolean().optional(),
	}),
	'states.get': z.strictObject({ id: segment }),
	'states.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			state_type_id: id
				.optional()
				.describe('Kind of state, as other states have it'),
			next_state_id: id
				.optional()
				.describe('State a pending ticket gets when its time is over'),
			ignore_escalation: z
				.boolean()
				.optional()
				.describe('Stops the clock of the SLA'),
			note: z.string().optional(),
			active: z.boolean().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'states.delete': z.strictObject({ id: segment }),
	'priorities.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'priorities.create': z.strictObject({
		name: z.string(),
		ui_icon: z.string().optional(),
		ui_color: z.string().optional(),
		note: z.string().optional(),
		active: z.boolean().optional(),
	}),
	'priorities.get': z.strictObject({ id: segment }),
	'priorities.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			ui_icon: z.string().optional(),
			ui_color: z.string().optional(),
			note: z.string().optional(),
			active: z.boolean().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'priorities.delete': z.strictObject({ id: segment }),
	'overviews.listMine': z.strictObject({}),
	'overviews.getTickets': z.strictObject({
		view: z.string().describe('link from overviews.listMine'),
	}),
	'overviews.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'overviews.create': z.strictObject({
		name: z.string(),
		condition: map.describe(
			'Which tickets it shows. Fields with an operator and a value',
		),
		order: z
			.strictObject({ by: z.string(), direction: z.enum(['ASC', 'DESC']) })
			.describe('Sorting'),
		view: map.describe(
			'Columns: d for the table, s for the short list, m for the one with previews',
		),
		group_by: z.string().optional(),
		role_ids: z.array(id).min(1).describe('Who sees it. Replaces the list'),
		user_ids: z
			.array(id)
			.optional()
			.describe('Only these users of the roles. Replaces the list'),
		organization_shared: z.boolean().optional(),
		active: z.boolean().optional(),
	}),
	'overviews.search': z.strictObject({
		query: z.string().describe('Text to look for'),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('50 without it, 200 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'overviews.get': z.strictObject({ id: segment }),
	'overviews.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			condition: map
				.optional()
				.describe(
					'Which tickets it shows. Fields with an operator and a value',
				),
			order: z
				.strictObject({ by: z.string(), direction: z.enum(['ASC', 'DESC']) })
				.optional()
				.describe('Sorting'),
			view: map
				.optional()
				.describe(
					'Columns: d for the table, s for the short list, m for the one with previews',
				),
			group_by: z.string().optional(),
			role_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('Who sees it. Replaces the list'),
			user_ids: z
				.array(id)
				.optional()
				.describe('Only these users of the roles. Replaces the list'),
			organization_shared: z.boolean().optional(),
			active: z.boolean().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'overviews.delete': z.strictObject({ id: segment }),
	'overviews.reorder': z.strictObject({
		prios: z
			.array(z.array(z.number().int()).min(2).max(2))
			.min(1)
			.describe('Pairs of an id and its place'),
	}),
	'macros.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'macros.create': z.strictObject({
		name: z.string(),
		perform: map.describe('What it does, by field or action'),
		ux_flow_next_up: z
			.enum(['none', 'next_task', 'next_task_on_close', 'next_from_overview'])
			.optional()
			.describe('Where the agent goes next'),
		group_ids: z
			.array(id)
			.optional()
			.describe('Only for tickets of these groups. Replaces the list'),
		active: z.boolean().optional(),
		note: z.string().optional(),
	}),
	'macros.search': z.strictObject({
		query: z.string().describe('Text to look for'),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('50 without it, 200 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'macros.get': z.strictObject({ id: segment }),
	'macros.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			perform: map.optional().describe('What it does, by field or action'),
			ux_flow_next_up: z
				.enum(['none', 'next_task', 'next_task_on_close', 'next_from_overview'])
				.optional()
				.describe('Where the agent goes next'),
			group_ids: z
				.array(id)
				.optional()
				.describe('Only for tickets of these groups. Replaces the list'),
			active: z.boolean().optional(),
			note: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'macros.delete': z.strictObject({ id: segment }),
	'triggers.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'triggers.create': z
		.strictObject({
			name: z.string(),
			condition: map.describe(
				'Which tickets it is for. Fields with an operator and a value',
			),
			perform: map.describe('What it does, by field or action'),
			activator: z
				.enum(['action', 'time'])
				.optional()
				.describe(
					'action: on a change. time: when a reminder or escalation is due',
				),
			execution_condition_mode: z
				.enum(['selective', 'always'])
				.optional()
				.describe('selective: only when a field of the condition changed'),
			disable_notification: z.boolean().optional(),
			localization: z.string().optional(),
			timezone: z.string().optional(),
			active: z
				.boolean()
				.optional()
				.describe('true without it, so it starts at once'),
			note: z.string().optional(),
		})
		.refine(
			({ condition }) => condition === undefined || filters(condition),
			'An empty condition would match every record',
		),
	'triggers.search': z.strictObject({
		query: z.string().describe('Text to look for'),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('50 without it, 200 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'triggers.get': z.strictObject({ id: segment }),
	'triggers.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			condition: map
				.optional()
				.describe(
					'Which tickets it is for. Fields with an operator and a value',
				),
			perform: map.optional().describe('What it does, by field or action'),
			activator: z
				.enum(['action', 'time'])
				.optional()
				.describe(
					'action: on a change. time: when a reminder or escalation is due',
				),
			execution_condition_mode: z
				.enum(['selective', 'always'])
				.optional()
				.describe('selective: only when a field of the condition changed'),
			disable_notification: z.boolean().optional(),
			localization: z.string().optional(),
			timezone: z.string().optional(),
			active: z.boolean().optional(),
			note: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		)
		.refine(
			({ condition }) => condition === undefined || filters(condition),
			'An empty condition would match every record',
		),
	'triggers.delete': z.strictObject({ id: segment }),
	'jobs.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'jobs.create': z
		.strictObject({
			name: z.string(),
			object: z
				.enum(['Ticket', 'User', 'Organization'])
				.describe('What it changes'),
			timeplan: z
				.strictObject({ days: map, hours: map, minutes: map })
				.describe('When it runs'),
			condition: map.describe(
				'Which records it is for. Fields with an operator and a value',
			),
			perform: map.describe('What it does, by field or action'),
			disable_notification: z.boolean().optional(),
			localization: z.string().optional(),
			timezone: z.string().optional(),
			active: z.boolean().optional().describe('false without it'),
			note: z.string().optional(),
		})
		.refine(
			({ condition }) => condition === undefined || filters(condition),
			'An empty condition would match every record',
		),
	'jobs.search': z.strictObject({
		query: z.string().describe('Text to look for'),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('50 without it, 200 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'jobs.get': z.strictObject({ id: segment }),
	'jobs.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			object: z
				.enum(['Ticket', 'User', 'Organization'])
				.optional()
				.describe('What it changes'),
			timeplan: z
				.strictObject({ days: map, hours: map, minutes: map })
				.optional()
				.describe('When it runs'),
			condition: map
				.optional()
				.describe(
					'Which records it is for. Fields with an operator and a value',
				),
			perform: map.optional().describe('What it does, by field or action'),
			disable_notification: z.boolean().optional(),
			localization: z.string().optional(),
			timezone: z.string().optional(),
			active: z.boolean().optional(),
			note: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		)
		.refine(
			({ condition }) => condition === undefined || filters(condition),
			'An empty condition would match every record',
		),
	'jobs.delete': z.strictObject({ id: segment }),
	'jobs.run': z.strictObject({ id: segment }),
	'slas.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'slas.create': z.strictObject({
		name: z.string(),
		calendar_id: id.describe('Business hours from calendars.list'),
		first_response_time: z
			.number()
			.int()
			.optional()
			.describe('Minutes until the first answer'),
		response_time: z
			.number()
			.int()
			.optional()
			.describe(
				'Minutes for each further answer. Not together with update_time',
			),
		update_time: z
			.number()
			.int()
			.optional()
			.describe('Minutes between updates'),
		solution_time: z
			.number()
			.int()
			.optional()
			.describe('Minutes until it is closed'),
		condition: map
			.optional()
			.describe(
				'Which tickets it is for. Without it, all tickets that no other SLA covers. Fields with an operator and a value',
			),
	}),
	'slas.get': z.strictObject({ id: segment }),
	'slas.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			calendar_id: id.optional().describe('Business hours from calendars.list'),
			first_response_time: z
				.number()
				.int()
				.optional()
				.describe('Minutes until the first answer'),
			response_time: z
				.number()
				.int()
				.optional()
				.describe(
					'Minutes for each further answer. Not together with update_time',
				),
			update_time: z
				.number()
				.int()
				.optional()
				.describe('Minutes between updates'),
			solution_time: z
				.number()
				.int()
				.optional()
				.describe('Minutes until it is closed'),
			condition: map
				.optional()
				.describe(
					'Which tickets it is for. Fields with an operator and a value',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'slas.delete': z.strictObject({ id: segment }),
	'calendars.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'calendars.create': z.strictObject({
		name: z.string(),
		timezone: z.string(),
		business_hours: map.describe('Hours by day, mon to sun'),
		public_holidays: map.optional().describe('Holidays by date'),
		ical_url: z.string().optional().describe('Address of a feed with holidays'),
	}),
	'calendars.get': z.strictObject({ id: segment }),
	'calendars.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			timezone: z.string().optional(),
			business_hours: map.optional().describe('Hours by day, mon to sun'),
			public_holidays: map.optional().describe('Holidays by date'),
			ical_url: z
				.string()
				.optional()
				.describe('Address of a feed with holidays'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'calendars.delete': z.strictObject({ id: segment }),
	'textModules.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'textModules.create': z.strictObject({
		name: z.string(),
		keywords: z.string().optional().describe('Shortcut an agent types'),
		content: z
			.string()
			.describe('HTML, with placeholders such as #{ticket.customer.firstname}'),
		group_ids: z
			.array(id)
			.optional()
			.describe('Only in these groups. Replaces the list'),
		active: z.boolean().optional(),
		note: z.string().optional(),
	}),
	'textModules.search': z.strictObject({
		query: z.string().describe('Text to look for'),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('50 without it, 200 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'textModules.get': z.strictObject({ id: segment }),
	'textModules.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			keywords: z.string().optional().describe('Shortcut an agent types'),
			content: z
				.string()
				.optional()
				.describe(
					'HTML, with placeholders such as #{ticket.customer.firstname}',
				),
			group_ids: z
				.array(id)
				.optional()
				.describe('Only in these groups. Replaces the list'),
			active: z.boolean().optional(),
			note: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'textModules.delete': z.strictObject({ id: segment }),
	'templates.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'templates.create': z.strictObject({
		name: z.string(),
		options: map.describe('Values for a new ticket, by field'),
		active: z.boolean().optional(),
	}),
	'templates.search': z.strictObject({
		query: z.string().describe('Text to look for'),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('50 without it, 200 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'templates.get': z.strictObject({ id: segment }),
	'templates.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			options: map.optional().describe('Values for a new ticket, by field'),
			active: z.boolean().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'templates.delete': z.strictObject({ id: segment }),
	'webhooks.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'webhooks.create': z.strictObject({
		name: z.string(),
		endpoint: z.string().describe('Address that gets the data'),
		http_method: z.enum(['post', 'put', 'patch', 'delete']).optional(),
		signature_token: z
			.string()
			.optional()
			.describe('Secret that signs each delivery'),
		ssl_verify: z
			.boolean()
			.optional()
			.describe('Check the certificate. true without it'),
		basic_auth_username: z.string().optional(),
		basic_auth_password: z.string().optional(),
		bearer_token: z.string().optional(),
		customized_payload: z
			.boolean()
			.optional()
			.describe('Send custom_payload in place of the standard data'),
		custom_payload: z
			.string()
			.optional()
			.describe('JSON text with placeholders'),
		active: z.boolean().optional(),
		note: z.string().optional(),
	}),
	'webhooks.search': z.strictObject({
		query: z.string().describe('Text to look for'),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('50 without it, 200 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'webhooks.get': z.strictObject({ id: segment }),
	'webhooks.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			endpoint: z.string().optional().describe('Address that gets the data'),
			http_method: z.enum(['post', 'put', 'patch', 'delete']).optional(),
			signature_token: z
				.string()
				.optional()
				.describe('Secret that signs each delivery'),
			ssl_verify: z.boolean().optional().describe('Check the certificate'),
			basic_auth_username: z.string().optional(),
			basic_auth_password: z.string().optional(),
			bearer_token: z.string().optional(),
			customized_payload: z
				.boolean()
				.optional()
				.describe('Send custom_payload in place of the standard data'),
			custom_payload: z
				.string()
				.optional()
				.describe('JSON text with placeholders'),
			active: z.boolean().optional(),
			note: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'webhooks.delete': z.strictObject({ id: segment }),
	'webhooks.preview': z.strictObject({}),
	'reportProfiles.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'reportProfiles.create': z.strictObject({
		name: z.string(),
		condition: map.describe(
			'Which tickets it counts. Fields with an operator and a value',
		),
		role_ids: z
			.array(id)
			.optional()
			.describe('Who may use it. Replaces the list'),
		active: z.boolean().optional(),
	}),
	'reportProfiles.search': z.strictObject({
		query: z.string().describe('Text to look for'),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('50 without it, 200 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'reportProfiles.get': z.strictObject({ id: segment }),
	'reportProfiles.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			condition: map
				.optional()
				.describe(
					'Which tickets it counts. Fields with an operator and a value',
				),
			role_ids: z
				.array(id)
				.optional()
				.describe('Who may use it. Replaces the list'),
			active: z.boolean().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'reportProfiles.delete': z.strictObject({ id: segment }),
	'workflows.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'workflows.create': z.strictObject({
		name: z.string(),
		object: z.enum(['Ticket', 'User', 'Group', 'Organization', 'Sla']),
		condition_saved: map.optional().describe('Conditions on the saved record'),
		condition_selected: map
			.optional()
			.describe('Conditions on what is chosen in the form'),
		perform: map.describe('What happens to the fields of the form'),
		priority: z.number().int().optional().describe('Lower ones run first'),
		stop_after_match: z.boolean().optional(),
		active: z.boolean().optional(),
	}),
	'workflows.search': z.strictObject({
		query: z.string().describe('Text to look for'),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('50 without it, 200 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'workflows.get': z.strictObject({ id: segment }),
	'workflows.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			object: z
				.enum(['Ticket', 'User', 'Group', 'Organization', 'Sla'])
				.optional(),
			condition_saved: map
				.optional()
				.describe('Conditions on the saved record'),
			condition_selected: map
				.optional()
				.describe('Conditions on what is chosen in the form'),
			perform: map
				.optional()
				.describe('What happens to the fields of the form'),
			priority: z.number().int().optional().describe('Lower ones run first'),
			stop_after_match: z.boolean().optional(),
			active: z.boolean().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'workflows.delete': z.strictObject({ id: segment }),
	'signatures.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'signatures.create': z.strictObject({
		name: z.string(),
		body: z
			.string()
			.describe('HTML, with placeholders such as #{user.firstname}'),
		active: z.boolean().optional(),
		note: z.string().optional(),
	}),
	'signatures.get': z.strictObject({ id: segment }),
	'signatures.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			body: z
				.string()
				.optional()
				.describe('HTML, with placeholders such as #{user.firstname}'),
			active: z.boolean().optional(),
			note: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'emailAddresses.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'emailAddresses.create': z.strictObject({
		name: z.string().describe('Name people see'),
		email: z.string(),
		channel_id: id
			.optional()
			.describe('Email channel that sends for it, as other addresses have it'),
		active: z.boolean().optional(),
		note: z.string().optional(),
	}),
	'emailAddresses.get': z.strictObject({ id: segment }),
	'emailAddresses.update': z
		.strictObject({
			id: segment,
			name: z.string().optional().describe('Name people see'),
			email: z.string().optional(),
			channel_id: id
				.optional()
				.describe(
					'Email channel that sends for it, as other addresses have it',
				),
			active: z.boolean().optional(),
			note: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'emailAddresses.delete': z.strictObject({ id: segment }),
	'objects.list': z.strictObject({}),
	'objects.create': z.strictObject({
		object: z.enum(['Ticket', 'User', 'Organization', 'Group']),
		name: z.string().describe('Internal name: small letters, digits and _'),
		display: z.string().describe('Label'),
		data_type: z.enum([
			'input',
			'textarea',
			'integer',
			'boolean',
			'select',
			'multiselect',
			'tree_select',
			'multi_tree_select',
			'date',
			'datetime',
			'autocompletion_ajax_external_data_source',
		]),
		data_option: map.describe(
			'Settings of its type, such as maxlength or options',
		),
		screens: map.describe('Where it is shown and required, by screen and role'),
		position: z.number().int(),
		active: z.boolean().optional(),
	}),
	'objects.get': z.strictObject({ id: segment }),
	'objects.update': z.strictObject({
		id: segment,
		object: z.enum(['Ticket', 'User', 'Organization', 'Group']),
		name: z.string().describe('Internal name: small letters, digits and _'),
		display: z.string().describe('Label'),
		data_type: z.enum([
			'input',
			'textarea',
			'integer',
			'boolean',
			'select',
			'multiselect',
			'tree_select',
			'multi_tree_select',
			'date',
			'datetime',
			'autocompletion_ajax_external_data_source',
		]),
		data_option: map.describe(
			'Settings of its type, such as maxlength or options',
		),
		screens: map.describe('Where it is shown and required, by screen and role'),
		position: z.number().int(),
		active: z.boolean().optional(),
	}),
	'objects.delete': z.strictObject({ id: segment }),
	'objects.applyChanges': z.strictObject({}),
	'objects.discardChanges': z.strictObject({}),
	'notifications.list': z.strictObject({}),
	'notifications.get': z.strictObject({ id: segment }),
	'notifications.setSeen': z.strictObject({ id: segment, seen: z.boolean() }),
	'notifications.delete': z.strictObject({ id: segment }),
	'notifications.markAllRead': z.strictObject({}),
	'notifications.deleteAll': z.strictObject({}),
	'checklists.get': z.strictObject({ id: segment }),
	'checklists.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			sorted_item_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('All item ids in their new order'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'checklists.delete': z.strictObject({ id: segment }),
	'checklists.create': z.strictObject({
		ticket_id: id,
		template_id: id.optional().describe('Id from checklistTemplates.list'),
	}),
	'checklistItems.get': z.strictObject({ id: segment }),
	'checklistItems.update': z
		.strictObject({
			id: segment,
			text: z.string().optional(),
			checked: z.boolean().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'checklistItems.delete': z.strictObject({ id: segment }),
	'checklistItems.create': z
		.strictObject({
			text: z.string(),
			checklist_id: id.optional(),
			ticket_id: id.optional().describe('Alternative to checklist_id'),
			checked: z.boolean().optional(),
		})
		.refine(
			(value) =>
				(value.checklist_id === undefined) !== (value.ticket_id === undefined),
			'Give checklist_id or ticket_id',
		),
	'checklistItems.createMany': z
		.strictObject({
			items: z
				.array(
					z.strictObject({ text: z.string(), checked: z.boolean().optional() }),
				)
				.min(1)
				.max(100),
			checklist_id: id.optional(),
			ticket_id: id.optional().describe('Alternative to checklist_id'),
		})
		.refine(
			(value) =>
				(value.checklist_id === undefined) !== (value.ticket_id === undefined),
			'Give checklist_id or ticket_id',
		),
	'checklistTemplates.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
	}),
	'checklistTemplates.create': z.strictObject({
		name: z.string(),
		active: z.boolean().optional(),
		items: z.array(z.string()).min(1).describe('Texts of all its items'),
	}),
	'checklistTemplates.get': z.strictObject({ id: segment }),
	'checklistTemplates.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			active: z.boolean().optional(),
			items: z
				.array(z.string())
				.min(1)
				.optional()
				.describe('Texts of all its items'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'checklistTemplates.delete': z.strictObject({ id: segment }),
	'sharedDrafts.get': z.strictObject({
		ticket_id: segment.describe('Id of the ticket'),
	}),
	'sharedDrafts.set': z.strictObject({
		ticket_id: segment.describe('Id of the ticket'),
		new_article: z
			.strictObject({
				body: z.string(),
				subject: z.string().optional(),
				type: z
					.enum(['note', 'phone', 'email'])
					.optional()
					.describe('What it becomes when an agent sends it'),
				to: z.string().optional(),
				cc: z.string().optional(),
				internal: z.boolean().optional(),
				content_type: z
					.enum(['text/plain', 'text/html'])
					.optional()
					.describe('Kind of text in body. text/plain without it'),
			})
			.describe('The drafted message'),
		ticket_attributes: map
			.optional()
			.describe('Ticket values an agent sets with it, as ids'),
	}),
	'sharedDrafts.delete': z.strictObject({
		ticket_id: segment.describe('Id of the ticket'),
	}),
	'knowledgeBase.load': z.strictObject({}),
	'knowledgeBase.get': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
	}),
	'knowledgeBase.search': z.strictObject({
		query: z.string(),
		knowledge_base_id: id.optional(),
		locale: z.string().optional().describe('Language'),
		flavor: z
			.enum(['public', 'agent'])
			.optional()
			.describe('agent also finds internal answers'),
		index: z
			.enum([
				'KnowledgeBase::Answer::Translation',
				'KnowledgeBase::Category::Translation',
				'KnowledgeBase::Translation',
			])
			.optional()
			.describe('Only this kind'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Starts at 1. Stop after a page shorter than limit, because Zammad fails on one after the end',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'100 without it, 100 at most. Zammad looks at 99 times as many hits of each kind, so a small limit can miss some',
			),
	}),
	'knowledgeBase.update': z
		.strictObject({
			kb: segment.describe('Id of the knowledge base'),
			show_feed_icon: z.boolean().optional(),
			custom_address: z
				.string()
				.optional()
				.describe('Domain or path where it is shown'),
			color_highlight: z.string().optional(),
			color_header: z.string().optional(),
			homepage_layout: z.enum(['grid', 'list']).optional(),
			category_layout: z.enum(['grid', 'list']).optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'knowledgeBase.getPermissions': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
	}),
	'knowledgeBase.setPermissions': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		permissions: z
			.record(z.string(), z.enum(['editor', 'reader', 'none']))
			.describe('Right by role id. Roles you leave out lose their own setting'),
	}),
	'kbCategories.get': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		id: segment,
	}),
	'kbCategories.update': z
		.strictObject({
			kb: segment.describe('Id of the knowledge base'),
			id: segment,
			translations: z
				.array(categoryChangeInput)
				.min(1)
				.optional()
				.describe('Title in each language'),
			category_icon: z.string().optional().describe('Code of the icon'),
			parent_id: id.optional().describe('Category it is in'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'kbCategories.delete': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		id: segment,
	}),
	'kbCategories.create': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		translations: z
			.array(categoryTextInput)
			.min(1)
			.describe('Title in each language'),
		category_icon: z.string().describe('Code of the icon'),
		parent_id: id.optional().describe('Category it is in'),
	}),
	'kbCategories.getPermissions': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		id: segment,
	}),
	'kbCategories.setPermissions': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		id: segment,
		permissions: z
			.record(z.string(), z.enum(['editor', 'reader', 'none']))
			.describe('Right by role id. Roles you leave out lose their own setting'),
	}),
	'kbCategories.reorderRoot': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		ordered_ids: z
			.array(id)
			.min(1)
			.describe('All ids at this place, in their new order'),
	}),
	'kbCategories.reorderChildren': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		id: segment,
		ordered_ids: z
			.array(id)
			.min(1)
			.describe('All ids at this place, in their new order'),
	}),
	'kbCategories.reorderAnswers': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		id: segment,
		ordered_ids: z
			.array(id)
			.min(1)
			.describe('All ids at this place, in their new order'),
	}),
	'kbAnswers.get': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		id: segment,
		include_contents: z
			.array(z.string())
			.optional()
			.describe('Ids of contents to send along'),
	}),
	'kbAnswers.update': z
		.strictObject({
			kb: segment.describe('Id of the knowledge base'),
			id: segment,
			translations: z
				.array(answerChangeInput)
				.min(1)
				.optional()
				.describe('Title and text in each language'),
			category_id: id.optional(),
			promoted: z.boolean().optional().describe('Shown on the first page'),
			internal_note: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['id', 'kb', 'ticket_id'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'kbAnswers.delete': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		id: segment,
	}),
	'kbAnswers.create': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		translations: z
			.array(answerTextInput)
			.min(1)
			.describe('Title and text in each language'),
		category_id: id,
		promoted: z.boolean().optional().describe('Shown on the first page'),
		internal_note: z.string().optional(),
	}),
	'kbAnswers.publish': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		id: segment,
	}),
	'kbAnswers.makeInternal': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		id: segment,
	}),
	'kbAnswers.archive': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		id: segment,
	}),
	'kbAnswers.unarchive': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		id: segment,
	}),
	'kbAnswers.addAttachment': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		answer: segment,
		file: FileInputSchema,
	}),
	'kbAnswers.deleteAttachment': z.strictObject({
		kb: segment.describe('Id of the knowledge base'),
		answer: segment,
		id: segment,
	}),
	'search.all': z.strictObject({
		query: z.string().describe('Text to look for'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many of each kind. 10 without it, 100 at most'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip this many of each kind, to read on'),
	}),
	'auditLogs.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'auditLogs.search': z.strictObject({
		query: z
			.string()
			.describe('Text, or fields as in auditable_type:Setting AND user_id:3'),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('50 without it, 200 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'auditLogs.get': z.strictObject({ id: segment }),
	'privacyTasks.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 without it, 500 at most. A shorter page is the last one'),
		sort_by: z.string().optional().describe('Field to sort by'),
		order_by: z.enum(['asc', 'desc']).optional(),
	}),
	'privacyTasks.create': z.strictObject({
		deletable_type: z.enum(['User', 'Ticket']),
		deletable_id: id.describe('Id of the user or ticket'),
	}),
	'privacyTasks.get': z.strictObject({ id: segment }),
};

export const zammadEndpointOutputSchemas = {
	'tickets.list': z.array(ticketReply),
	'tickets.create': z.looseObject({
		id: id,
		number: text.nullish(),
		title: text.nullish(),
		group_id: id.nullish(),
		group: text.nullish(),
		state_id: id.nullish(),
		state: text.nullish(),
		priority_id: id.nullish(),
		priority: text.nullish(),
		owner_id: id.nullish(),
		owner: text.nullish(),
		customer_id: id.nullish(),
		customer: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		note: text.nullish(),
		type: text.nullish(),
		pending_time: text.nullish(),
		escalation_at: text.nullish(),
		first_response_at: text.nullish(),
		close_at: text.nullish(),
		last_contact_at: text.nullish(),
		last_contact_agent_at: text.nullish(),
		last_contact_customer_at: text.nullish(),
		article_count: count.nullish(),
		article_ids: z.array(open).nullish(),
		time_unit: count.nullish(),
		create_article_type: text.nullish(),
		create_article_sender: text.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'tickets.createPublic': z.looseObject({
		id: id,
		number: text.nullish(),
		title: text.nullish(),
		group_id: id.nullish(),
		group: text.nullish(),
		state_id: id.nullish(),
		state: text.nullish(),
		priority_id: id.nullish(),
		priority: text.nullish(),
		owner_id: id.nullish(),
		owner: text.nullish(),
		customer_id: id.nullish(),
		customer: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		note: text.nullish(),
		type: text.nullish(),
		pending_time: text.nullish(),
		escalation_at: text.nullish(),
		first_response_at: text.nullish(),
		close_at: text.nullish(),
		last_contact_at: text.nullish(),
		last_contact_agent_at: text.nullish(),
		last_contact_customer_at: text.nullish(),
		article_count: count.nullish(),
		article_ids: z.array(open).nullish(),
		time_unit: count.nullish(),
		create_article_type: text.nullish(),
		create_article_sender: text.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'tickets.createWithEmail': z.looseObject({
		id: id,
		number: text.nullish(),
		title: text.nullish(),
		group_id: id.nullish(),
		group: text.nullish(),
		state_id: id.nullish(),
		state: text.nullish(),
		priority_id: id.nullish(),
		priority: text.nullish(),
		owner_id: id.nullish(),
		owner: text.nullish(),
		customer_id: id.nullish(),
		customer: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		note: text.nullish(),
		type: text.nullish(),
		pending_time: text.nullish(),
		escalation_at: text.nullish(),
		first_response_at: text.nullish(),
		close_at: text.nullish(),
		last_contact_at: text.nullish(),
		last_contact_agent_at: text.nullish(),
		last_contact_customer_at: text.nullish(),
		article_count: count.nullish(),
		article_ids: z.array(open).nullish(),
		time_unit: count.nullish(),
		create_article_type: text.nullish(),
		create_article_sender: text.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'tickets.search': z.looseObject({
		records: z.array(ticketReply),
		total_count: count.nullish(),
	}),
	'tickets.filter': z.looseObject({
		records: z.array(ticketReply),
		total_count: count.nullish(),
	}),
	'tickets.get': z.looseObject({
		id: id,
		number: text.nullish(),
		title: text.nullish(),
		group_id: id.nullish(),
		group: text.nullish(),
		state_id: id.nullish(),
		state: text.nullish(),
		priority_id: id.nullish(),
		priority: text.nullish(),
		owner_id: id.nullish(),
		owner: text.nullish(),
		customer_id: id.nullish(),
		customer: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		note: text.nullish(),
		type: text.nullish(),
		pending_time: text.nullish(),
		escalation_at: text.nullish(),
		first_response_at: text.nullish(),
		close_at: text.nullish(),
		last_contact_at: text.nullish(),
		last_contact_agent_at: text.nullish(),
		last_contact_customer_at: text.nullish(),
		article_count: count.nullish(),
		article_ids: z.array(open).nullish(),
		time_unit: count.nullish(),
		create_article_type: text.nullish(),
		create_article_sender: text.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'tickets.update': z.looseObject({
		id: id,
		number: text.nullish(),
		title: text.nullish(),
		group_id: id.nullish(),
		group: text.nullish(),
		state_id: id.nullish(),
		state: text.nullish(),
		priority_id: id.nullish(),
		priority: text.nullish(),
		owner_id: id.nullish(),
		owner: text.nullish(),
		customer_id: id.nullish(),
		customer: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		note: text.nullish(),
		type: text.nullish(),
		pending_time: text.nullish(),
		escalation_at: text.nullish(),
		first_response_at: text.nullish(),
		close_at: text.nullish(),
		last_contact_at: text.nullish(),
		last_contact_agent_at: text.nullish(),
		last_contact_customer_at: text.nullish(),
		article_count: count.nullish(),
		article_ids: z.array(open).nullish(),
		time_unit: count.nullish(),
		create_article_type: text.nullish(),
		create_article_sender: text.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'tickets.moveToGroup': z.looseObject({
		id: id,
		number: text.nullish(),
		title: text.nullish(),
		group_id: id.nullish(),
		group: text.nullish(),
		state_id: id.nullish(),
		state: text.nullish(),
		priority_id: id.nullish(),
		priority: text.nullish(),
		owner_id: id.nullish(),
		owner: text.nullish(),
		customer_id: id.nullish(),
		customer: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		note: text.nullish(),
		type: text.nullish(),
		pending_time: text.nullish(),
		escalation_at: text.nullish(),
		first_response_at: text.nullish(),
		close_at: text.nullish(),
		last_contact_at: text.nullish(),
		last_contact_agent_at: text.nullish(),
		last_contact_customer_at: text.nullish(),
		article_count: count.nullish(),
		article_ids: z.array(open).nullish(),
		time_unit: count.nullish(),
		create_article_type: text.nullish(),
		create_article_sender: text.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'tickets.setCustomer': z.looseObject({
		id: id,
		number: text.nullish(),
		title: text.nullish(),
		group_id: id.nullish(),
		group: text.nullish(),
		state_id: id.nullish(),
		state: text.nullish(),
		priority_id: id.nullish(),
		priority: text.nullish(),
		owner_id: id.nullish(),
		owner: text.nullish(),
		customer_id: id.nullish(),
		customer: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		note: text.nullish(),
		type: text.nullish(),
		pending_time: text.nullish(),
		escalation_at: text.nullish(),
		first_response_at: text.nullish(),
		close_at: text.nullish(),
		last_contact_at: text.nullish(),
		last_contact_agent_at: text.nullish(),
		last_contact_customer_at: text.nullish(),
		article_count: count.nullish(),
		article_ids: z.array(open).nullish(),
		time_unit: count.nullish(),
		create_article_type: text.nullish(),
		create_article_sender: text.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'tickets.delete': z.null(),
	'tickets.getHistory': z.looseObject({
		history: z.array(
			z.looseObject({
				id: id.nullish(),
				type: text.nullish(),
				object: text.nullish(),
				attribute: text.nullish(),
				o_id: id.nullish(),
				value_from: text.nullish(),
				value_to: text.nullish(),
				created_by_id: id.nullish(),
				created_at: text.nullish(),
			}),
		),
		assets: open.nullish(),
	}),
	'tickets.listByCustomer': z.looseObject({
		ticket_ids_open: z.array(text),
		ticket_ids_closed: z.array(text),
		assets: open.nullish(),
	}),
	'tickets.getStats': map,
	'tickets.updateMany': z.looseObject({
		ticket_ids: z.array(id),
		assets: open.nullish(),
	}),
	'tickets.applyMacro': z.looseObject({
		ticket_ids: z.array(id),
		assets: open.nullish(),
	}),
	'tickets.merge': z.looseObject({
		result: text,
		target_ticket: ticketReply.nullish(),
		source_ticket: ticketReply.nullish(),
	}),
	'tickets.summarize': z.looseObject({ result: open }),
	'articles.listByTicket': z.array(articleReply),
	'articles.get': z.looseObject({
		id: id,
		ticket_id: id.nullish(),
		type_id: id.nullish(),
		type: text.nullish(),
		sender_id: id.nullish(),
		sender: text.nullish(),
		from: text.nullish(),
		to: text.nullish(),
		cc: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		content_type: text.nullish(),
		reply_to: text.nullish(),
		in_reply_to: text.nullish(),
		message_id: id.nullish(),
		internal: flag.nullish(),
		origin_by_id: id.nullish(),
		time_unit: count.nullish(),
		attachments: z.array(attachmentReply).nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'articles.setVisibility': z.looseObject({
		id: id,
		ticket_id: id.nullish(),
		type_id: id.nullish(),
		type: text.nullish(),
		sender_id: id.nullish(),
		sender: text.nullish(),
		from: text.nullish(),
		to: text.nullish(),
		cc: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		content_type: text.nullish(),
		reply_to: text.nullish(),
		in_reply_to: text.nullish(),
		message_id: id.nullish(),
		internal: flag.nullish(),
		origin_by_id: id.nullish(),
		time_unit: count.nullish(),
		attachments: z.array(attachmentReply).nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'articles.delete': z.strictObject({}).nullable(),
	'articles.addNote': z.looseObject({
		id: id,
		ticket_id: id.nullish(),
		type_id: id.nullish(),
		type: text.nullish(),
		sender_id: id.nullish(),
		sender: text.nullish(),
		from: text.nullish(),
		to: text.nullish(),
		cc: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		content_type: text.nullish(),
		reply_to: text.nullish(),
		in_reply_to: text.nullish(),
		message_id: id.nullish(),
		internal: flag.nullish(),
		origin_by_id: id.nullish(),
		time_unit: count.nullish(),
		attachments: z.array(attachmentReply).nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'articles.addPublic': z.looseObject({
		id: id,
		ticket_id: id.nullish(),
		type_id: id.nullish(),
		type: text.nullish(),
		sender_id: id.nullish(),
		sender: text.nullish(),
		from: text.nullish(),
		to: text.nullish(),
		cc: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		content_type: text.nullish(),
		reply_to: text.nullish(),
		in_reply_to: text.nullish(),
		message_id: id.nullish(),
		internal: flag.nullish(),
		origin_by_id: id.nullish(),
		time_unit: count.nullish(),
		attachments: z.array(attachmentReply).nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'articles.sendEmail': z.looseObject({
		id: id,
		ticket_id: id.nullish(),
		type_id: id.nullish(),
		type: text.nullish(),
		sender_id: id.nullish(),
		sender: text.nullish(),
		from: text.nullish(),
		to: text.nullish(),
		cc: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		content_type: text.nullish(),
		reply_to: text.nullish(),
		in_reply_to: text.nullish(),
		message_id: id.nullish(),
		internal: flag.nullish(),
		origin_by_id: id.nullish(),
		time_unit: count.nullish(),
		attachments: z.array(attachmentReply).nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'articles.sendMessage': z.looseObject({
		id: id,
		ticket_id: id.nullish(),
		type_id: id.nullish(),
		type: text.nullish(),
		sender_id: id.nullish(),
		sender: text.nullish(),
		from: text.nullish(),
		to: text.nullish(),
		cc: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		content_type: text.nullish(),
		reply_to: text.nullish(),
		in_reply_to: text.nullish(),
		message_id: id.nullish(),
		internal: flag.nullish(),
		origin_by_id: id.nullish(),
		time_unit: count.nullish(),
		attachments: z.array(attachmentReply).nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'articles.getAttachment': FileOutputSchema,
	'articles.getRawEmail': FileOutputSchema,
	'tags.list': z.looseObject({ tags: z.array(text) }),
	'tags.add': z.literal(true).nullable(),
	'tags.remove': z.literal(true).nullable(),
	'tags.search': z.array(
		z.looseObject({ id: id.nullish(), value: text.nullish() }),
	),
	'tags.listAll': z.array(tagReply),
	'tags.create': z.strictObject({}).nullable(),
	'tags.rename': z.strictObject({}).nullable(),
	'tags.delete': z.strictObject({}).nullable(),
	'links.list': z.looseObject({
		links: z.array(linkRefReply),
		assets: open.nullish(),
	}),
	'links.add': z.looseObject({
		id: id,
		link_type_id: id.nullish(),
		link_object_source_id: id.nullish(),
		link_object_source_value: text.nullish(),
		link_object_target_id: id.nullish(),
		link_object_target_value: text.nullish(),
		created_at: text.nullish(),
	}),
	'links.remove': z.array(linkReply),
	'mentions.list': z.looseObject({ mentions: z.array(mentionReply) }),
	'mentions.follow': z.literal(true).nullable(),
	'mentions.unfollow': z.literal(true).nullable(),
	'timeEntries.list': z.array(timeAccountingReply),
	'timeEntries.create': z.looseObject({
		id: id,
		ticket_id: id.nullish(),
		ticket_article_id: id.nullish(),
		time_unit: text.nullish(),
		type_id: id.nullish(),
		type: text.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'timeEntries.get': z.looseObject({
		id: id,
		ticket_id: id.nullish(),
		ticket_article_id: id.nullish(),
		time_unit: text.nullish(),
		type_id: id.nullish(),
		type: text.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'timeEntries.update': z.looseObject({
		id: id,
		ticket_id: id.nullish(),
		ticket_article_id: id.nullish(),
		time_unit: text.nullish(),
		type_id: id.nullish(),
		type: text.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'timeEntries.delete': z.strictObject({}).nullable(),
	'timeReports.byActivity': z.array(byActivityReply),
	'timeReports.byTicket': z.array(byTicketReply),
	'timeReports.byCustomer': z.array(byCustomerReply),
	'timeReports.byOrganization': z.array(byOrganizationReply),
	'timeTypes.list': z.array(timeTypeReply),
	'timeTypes.create': z.looseObject({
		id: id,
		name: text.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'timeTypes.update': z.looseObject({
		id: id,
		name: text.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'users.getMe': z.looseObject({
		id: id,
		login: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		mobile: text.nullish(),
		fax: text.nullish(),
		web: text.nullish(),
		department: text.nullish(),
		street: text.nullish(),
		zip: text.nullish(),
		city: text.nullish(),
		country: text.nullish(),
		address: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		organization_ids: z.array(open).nullish(),
		role_ids: z.array(open).nullish(),
		roles: z.array(open).nullish(),
		group_ids: open.nullish(),
		active: flag.nullish(),
		vip: flag.nullish(),
		verified: flag.nullish(),
		note: text.nullish(),
		last_login: text.nullish(),
		out_of_office: flag.nullish(),
		out_of_office_start_at: text.nullish(),
		out_of_office_end_at: text.nullish(),
		out_of_office_replacement_id: id.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'users.list': z.array(userReply),
	'users.create': z.looseObject({
		id: id,
		login: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		mobile: text.nullish(),
		fax: text.nullish(),
		web: text.nullish(),
		department: text.nullish(),
		street: text.nullish(),
		zip: text.nullish(),
		city: text.nullish(),
		country: text.nullish(),
		address: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		organization_ids: z.array(open).nullish(),
		role_ids: z.array(open).nullish(),
		roles: z.array(open).nullish(),
		group_ids: open.nullish(),
		active: flag.nullish(),
		vip: flag.nullish(),
		verified: flag.nullish(),
		note: text.nullish(),
		last_login: text.nullish(),
		out_of_office: flag.nullish(),
		out_of_office_start_at: text.nullish(),
		out_of_office_end_at: text.nullish(),
		out_of_office_replacement_id: id.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'users.invite': z.looseObject({
		id: id,
		login: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		mobile: text.nullish(),
		fax: text.nullish(),
		web: text.nullish(),
		department: text.nullish(),
		street: text.nullish(),
		zip: text.nullish(),
		city: text.nullish(),
		country: text.nullish(),
		address: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		organization_ids: z.array(open).nullish(),
		role_ids: z.array(open).nullish(),
		roles: z.array(open).nullish(),
		group_ids: open.nullish(),
		active: flag.nullish(),
		vip: flag.nullish(),
		verified: flag.nullish(),
		note: text.nullish(),
		last_login: text.nullish(),
		out_of_office: flag.nullish(),
		out_of_office_start_at: text.nullish(),
		out_of_office_end_at: text.nullish(),
		out_of_office_replacement_id: id.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'users.search': z.looseObject({
		records: z.array(userReply),
		total_count: count.nullish(),
	}),
	'users.get': z.looseObject({
		id: id,
		login: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		mobile: text.nullish(),
		fax: text.nullish(),
		web: text.nullish(),
		department: text.nullish(),
		street: text.nullish(),
		zip: text.nullish(),
		city: text.nullish(),
		country: text.nullish(),
		address: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		organization_ids: z.array(open).nullish(),
		role_ids: z.array(open).nullish(),
		roles: z.array(open).nullish(),
		group_ids: open.nullish(),
		active: flag.nullish(),
		vip: flag.nullish(),
		verified: flag.nullish(),
		note: text.nullish(),
		last_login: text.nullish(),
		out_of_office: flag.nullish(),
		out_of_office_start_at: text.nullish(),
		out_of_office_end_at: text.nullish(),
		out_of_office_replacement_id: id.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'users.update': z.looseObject({
		id: id,
		login: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		mobile: text.nullish(),
		fax: text.nullish(),
		web: text.nullish(),
		department: text.nullish(),
		street: text.nullish(),
		zip: text.nullish(),
		city: text.nullish(),
		country: text.nullish(),
		address: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		organization_ids: z.array(open).nullish(),
		role_ids: z.array(open).nullish(),
		roles: z.array(open).nullish(),
		group_ids: open.nullish(),
		active: flag.nullish(),
		vip: flag.nullish(),
		verified: flag.nullish(),
		note: text.nullish(),
		last_login: text.nullish(),
		out_of_office: flag.nullish(),
		out_of_office_start_at: text.nullish(),
		out_of_office_end_at: text.nullish(),
		out_of_office_replacement_id: id.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'users.setLogin': z.looseObject({
		id: id,
		login: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		mobile: text.nullish(),
		fax: text.nullish(),
		web: text.nullish(),
		department: text.nullish(),
		street: text.nullish(),
		zip: text.nullish(),
		city: text.nullish(),
		country: text.nullish(),
		address: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		organization_ids: z.array(open).nullish(),
		role_ids: z.array(open).nullish(),
		roles: z.array(open).nullish(),
		group_ids: open.nullish(),
		active: flag.nullish(),
		vip: flag.nullish(),
		verified: flag.nullish(),
		note: text.nullish(),
		last_login: text.nullish(),
		out_of_office: flag.nullish(),
		out_of_office_start_at: text.nullish(),
		out_of_office_end_at: text.nullish(),
		out_of_office_replacement_id: id.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'users.setActive': z.looseObject({
		id: id,
		login: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		mobile: text.nullish(),
		fax: text.nullish(),
		web: text.nullish(),
		department: text.nullish(),
		street: text.nullish(),
		zip: text.nullish(),
		city: text.nullish(),
		country: text.nullish(),
		address: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		organization_ids: z.array(open).nullish(),
		role_ids: z.array(open).nullish(),
		roles: z.array(open).nullish(),
		group_ids: open.nullish(),
		active: flag.nullish(),
		vip: flag.nullish(),
		verified: flag.nullish(),
		note: text.nullish(),
		last_login: text.nullish(),
		out_of_office: flag.nullish(),
		out_of_office_start_at: text.nullish(),
		out_of_office_end_at: text.nullish(),
		out_of_office_replacement_id: id.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'users.setRoles': z.looseObject({
		id: id,
		login: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		mobile: text.nullish(),
		fax: text.nullish(),
		web: text.nullish(),
		department: text.nullish(),
		street: text.nullish(),
		zip: text.nullish(),
		city: text.nullish(),
		country: text.nullish(),
		address: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		organization_ids: z.array(open).nullish(),
		role_ids: z.array(open).nullish(),
		roles: z.array(open).nullish(),
		group_ids: open.nullish(),
		active: flag.nullish(),
		vip: flag.nullish(),
		verified: flag.nullish(),
		note: text.nullish(),
		last_login: text.nullish(),
		out_of_office: flag.nullish(),
		out_of_office_start_at: text.nullish(),
		out_of_office_end_at: text.nullish(),
		out_of_office_replacement_id: id.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'users.setGroups': z.looseObject({
		id: id,
		login: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		mobile: text.nullish(),
		fax: text.nullish(),
		web: text.nullish(),
		department: text.nullish(),
		street: text.nullish(),
		zip: text.nullish(),
		city: text.nullish(),
		country: text.nullish(),
		address: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		organization_ids: z.array(open).nullish(),
		role_ids: z.array(open).nullish(),
		roles: z.array(open).nullish(),
		group_ids: open.nullish(),
		active: flag.nullish(),
		vip: flag.nullish(),
		verified: flag.nullish(),
		note: text.nullish(),
		last_login: text.nullish(),
		out_of_office: flag.nullish(),
		out_of_office_start_at: text.nullish(),
		out_of_office_end_at: text.nullish(),
		out_of_office_replacement_id: id.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'users.setOrganizations': z.looseObject({
		id: id,
		login: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		mobile: text.nullish(),
		fax: text.nullish(),
		web: text.nullish(),
		department: text.nullish(),
		street: text.nullish(),
		zip: text.nullish(),
		city: text.nullish(),
		country: text.nullish(),
		address: text.nullish(),
		organization_id: id.nullish(),
		organization: text.nullish(),
		organization_ids: z.array(open).nullish(),
		role_ids: z.array(open).nullish(),
		roles: z.array(open).nullish(),
		group_ids: open.nullish(),
		active: flag.nullish(),
		vip: flag.nullish(),
		verified: flag.nullish(),
		note: text.nullish(),
		last_login: text.nullish(),
		out_of_office: flag.nullish(),
		out_of_office_start_at: text.nullish(),
		out_of_office_end_at: text.nullish(),
		out_of_office_replacement_id: id.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'users.delete': z.strictObject({}).nullable(),
	'users.getHistory': z.looseObject({
		history: z.array(
			z.looseObject({
				id: id.nullish(),
				type: text.nullish(),
				object: text.nullish(),
				attribute: text.nullish(),
				value_from: text.nullish(),
				value_to: text.nullish(),
				created_by_id: id.nullish(),
				created_at: text.nullish(),
			}),
		),
		assets: open.nullish(),
	}),
	'organizations.list': z.array(organizationReply),
	'organizations.create': z.looseObject({
		id: id,
		name: text.nullish(),
		shared: flag.nullish(),
		sharing_mode: text.nullish(),
		domain: text.nullish(),
		domain_assignment: flag.nullish(),
		active: flag.nullish(),
		vip: flag.nullish(),
		note: text.nullish(),
		member_ids: z.array(open).nullish(),
		members: z.array(open).nullish(),
		secondary_member_ids: z.array(open).nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'organizations.search': z.looseObject({
		records: z.array(organizationReply),
		total_count: count.nullish(),
	}),
	'organizations.get': z.looseObject({
		id: id,
		name: text.nullish(),
		shared: flag.nullish(),
		sharing_mode: text.nullish(),
		domain: text.nullish(),
		domain_assignment: flag.nullish(),
		active: flag.nullish(),
		vip: flag.nullish(),
		note: text.nullish(),
		member_ids: z.array(open).nullish(),
		members: z.array(open).nullish(),
		secondary_member_ids: z.array(open).nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'organizations.update': z.looseObject({
		id: id,
		name: text.nullish(),
		shared: flag.nullish(),
		sharing_mode: text.nullish(),
		domain: text.nullish(),
		domain_assignment: flag.nullish(),
		active: flag.nullish(),
		vip: flag.nullish(),
		note: text.nullish(),
		member_ids: z.array(open).nullish(),
		members: z.array(open).nullish(),
		secondary_member_ids: z.array(open).nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'organizations.setSharing': z.looseObject({
		id: id,
		name: text.nullish(),
		shared: flag.nullish(),
		sharing_mode: text.nullish(),
		domain: text.nullish(),
		domain_assignment: flag.nullish(),
		active: flag.nullish(),
		vip: flag.nullish(),
		note: text.nullish(),
		member_ids: z.array(open).nullish(),
		members: z.array(open).nullish(),
		secondary_member_ids: z.array(open).nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'organizations.setMembers': z.looseObject({
		id: id,
		name: text.nullish(),
		shared: flag.nullish(),
		sharing_mode: text.nullish(),
		domain: text.nullish(),
		domain_assignment: flag.nullish(),
		active: flag.nullish(),
		vip: flag.nullish(),
		note: text.nullish(),
		member_ids: z.array(open).nullish(),
		members: z.array(open).nullish(),
		secondary_member_ids: z.array(open).nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'organizations.setActive': z.looseObject({
		id: id,
		name: text.nullish(),
		shared: flag.nullish(),
		sharing_mode: text.nullish(),
		domain: text.nullish(),
		domain_assignment: flag.nullish(),
		active: flag.nullish(),
		vip: flag.nullish(),
		note: text.nullish(),
		member_ids: z.array(open).nullish(),
		members: z.array(open).nullish(),
		secondary_member_ids: z.array(open).nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'organizations.delete': z.strictObject({}).nullable(),
	'organizations.getHistory': z.looseObject({
		history: z.array(
			z.looseObject({
				id: id.nullish(),
				type: text.nullish(),
				object: text.nullish(),
				attribute: text.nullish(),
				value_from: text.nullish(),
				value_to: text.nullish(),
				created_by_id: id.nullish(),
				created_at: text.nullish(),
			}),
		),
		assets: open.nullish(),
	}),
	'groups.list': z.array(groupReply),
	'groups.create': z.looseObject({
		id: id,
		name: text.nullish(),
		name_last: text.nullish(),
		parent_id: id.nullish(),
		signature_id: id.nullish(),
		email_address_id: id.nullish(),
		assignment_timeout: count.nullish(),
		follow_up_possible: text.nullish(),
		reopen_time_in_days: count.nullish(),
		follow_up_assignment: flag.nullish(),
		shared_drafts: flag.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		user_ids: z.array(open).nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'groups.search': z.looseObject({
		records: z.array(groupReply),
		total_count: count.nullish(),
	}),
	'groups.get': z.looseObject({
		id: id,
		name: text.nullish(),
		name_last: text.nullish(),
		parent_id: id.nullish(),
		signature_id: id.nullish(),
		email_address_id: id.nullish(),
		assignment_timeout: count.nullish(),
		follow_up_possible: text.nullish(),
		reopen_time_in_days: count.nullish(),
		follow_up_assignment: flag.nullish(),
		shared_drafts: flag.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		user_ids: z.array(open).nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'groups.update': z.looseObject({
		id: id,
		name: text.nullish(),
		name_last: text.nullish(),
		parent_id: id.nullish(),
		signature_id: id.nullish(),
		email_address_id: id.nullish(),
		assignment_timeout: count.nullish(),
		follow_up_possible: text.nullish(),
		reopen_time_in_days: count.nullish(),
		follow_up_assignment: flag.nullish(),
		shared_drafts: flag.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		user_ids: z.array(open).nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'groups.delete': z.strictObject({}).nullable(),
	'roles.list': z.array(roleReply),
	'roles.create': z.looseObject({
		id: id,
		name: text.nullish(),
		permission_ids: z.array(open).nullish(),
		permissions: z.array(open).nullish(),
		group_ids: open.nullish(),
		default_at_signup: flag.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'roles.search': z.looseObject({
		records: z.array(roleReply),
		total_count: count.nullish(),
	}),
	'roles.get': z.looseObject({
		id: id,
		name: text.nullish(),
		permission_ids: z.array(open).nullish(),
		permissions: z.array(open).nullish(),
		group_ids: open.nullish(),
		default_at_signup: flag.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'roles.update': z.looseObject({
		id: id,
		name: text.nullish(),
		permission_ids: z.array(open).nullish(),
		permissions: z.array(open).nullish(),
		group_ids: open.nullish(),
		default_at_signup: flag.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'states.list': z.array(stateReply),
	'states.create': z.looseObject({
		id: id,
		name: text.nullish(),
		state_type_id: id.nullish(),
		next_state_id: id.nullish(),
		ignore_escalation: flag.nullish(),
		default_create: flag.nullish(),
		default_follow_up: flag.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'states.get': z.looseObject({
		id: id,
		name: text.nullish(),
		state_type_id: id.nullish(),
		next_state_id: id.nullish(),
		ignore_escalation: flag.nullish(),
		default_create: flag.nullish(),
		default_follow_up: flag.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'states.update': z.looseObject({
		id: id,
		name: text.nullish(),
		state_type_id: id.nullish(),
		next_state_id: id.nullish(),
		ignore_escalation: flag.nullish(),
		default_create: flag.nullish(),
		default_follow_up: flag.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'states.delete': z.strictObject({}).nullable(),
	'priorities.list': z.array(priorityReply),
	'priorities.create': z.looseObject({
		id: id,
		name: text.nullish(),
		default_create: flag.nullish(),
		ui_icon: text.nullish(),
		ui_color: text.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'priorities.get': z.looseObject({
		id: id,
		name: text.nullish(),
		default_create: flag.nullish(),
		ui_icon: text.nullish(),
		ui_color: text.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'priorities.update': z.looseObject({
		id: id,
		name: text.nullish(),
		default_create: flag.nullish(),
		ui_icon: text.nullish(),
		ui_color: text.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'priorities.delete': z.strictObject({}).nullable(),
	'overviews.listMine': z.array(
		z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			prio: count.nullish(),
			link: text.nullish(),
			count: count.nullish(),
		}),
	),
	'overviews.getTickets': z.looseObject({
		index: z.looseObject({
			tickets: z
				.array(z.looseObject({ id: id.nullish(), updated_at: text.nullish() }))
				.nullish(),
			overview: open.nullish(),
			count: count.nullish(),
		}),
		assets: open.nullish(),
	}),
	'overviews.list': z.array(overviewReply),
	'overviews.create': z.looseObject({
		id: id,
		name: text.nullish(),
		link: text.nullish(),
		prio: count.nullish(),
		condition: open.nullish(),
		order: open.nullish(),
		group_by: text.nullish(),
		group_direction: text.nullish(),
		organization_shared: flag.nullish(),
		out_of_office: flag.nullish(),
		view: open.nullish(),
		role_ids: z.array(open).nullish(),
		user_ids: z.array(open).nullish(),
		active: flag.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'overviews.search': z.looseObject({
		records: z.array(overviewReply),
		total_count: count.nullish(),
	}),
	'overviews.get': z.looseObject({
		id: id,
		name: text.nullish(),
		link: text.nullish(),
		prio: count.nullish(),
		condition: open.nullish(),
		order: open.nullish(),
		group_by: text.nullish(),
		group_direction: text.nullish(),
		organization_shared: flag.nullish(),
		out_of_office: flag.nullish(),
		view: open.nullish(),
		role_ids: z.array(open).nullish(),
		user_ids: z.array(open).nullish(),
		active: flag.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'overviews.update': z.looseObject({
		id: id,
		name: text.nullish(),
		link: text.nullish(),
		prio: count.nullish(),
		condition: open.nullish(),
		order: open.nullish(),
		group_by: text.nullish(),
		group_direction: text.nullish(),
		organization_shared: flag.nullish(),
		out_of_office: flag.nullish(),
		view: open.nullish(),
		role_ids: z.array(open).nullish(),
		user_ids: z.array(open).nullish(),
		active: flag.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'overviews.delete': z.strictObject({}).nullable(),
	'overviews.reorder': z.strictObject({ success: z.literal(true) }).nullable(),
	'macros.list': z.array(macroReply),
	'macros.create': z.looseObject({
		id: id,
		name: text.nullish(),
		perform: open.nullish(),
		ux_flow_next_up: text.nullish(),
		group_ids: z.array(open).nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'macros.search': z.looseObject({
		records: z.array(macroReply),
		total_count: count.nullish(),
	}),
	'macros.get': z.looseObject({
		id: id,
		name: text.nullish(),
		perform: open.nullish(),
		ux_flow_next_up: text.nullish(),
		group_ids: z.array(open).nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'macros.update': z.looseObject({
		id: id,
		name: text.nullish(),
		perform: open.nullish(),
		ux_flow_next_up: text.nullish(),
		group_ids: z.array(open).nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'macros.delete': z.strictObject({}).nullable(),
	'triggers.list': z.array(triggerReply),
	'triggers.create': z.looseObject({
		id: id,
		name: text.nullish(),
		condition: open.nullish(),
		perform: open.nullish(),
		activator: text.nullish(),
		execution_condition_mode: text.nullish(),
		disable_notification: flag.nullish(),
		localization: text.nullish(),
		timezone: text.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'triggers.search': z.looseObject({
		records: z.array(triggerReply),
		total_count: count.nullish(),
	}),
	'triggers.get': z.looseObject({
		id: id,
		name: text.nullish(),
		condition: open.nullish(),
		perform: open.nullish(),
		activator: text.nullish(),
		execution_condition_mode: text.nullish(),
		disable_notification: flag.nullish(),
		localization: text.nullish(),
		timezone: text.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'triggers.update': z.looseObject({
		id: id,
		name: text.nullish(),
		condition: open.nullish(),
		perform: open.nullish(),
		activator: text.nullish(),
		execution_condition_mode: text.nullish(),
		disable_notification: flag.nullish(),
		localization: text.nullish(),
		timezone: text.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'triggers.delete': z.strictObject({}).nullable(),
	'jobs.list': z.array(jobReply),
	'jobs.create': z.looseObject({
		id: id,
		name: text.nullish(),
		timeplan: open.nullish(),
		object: text.nullish(),
		condition: open.nullish(),
		perform: open.nullish(),
		disable_notification: flag.nullish(),
		last_run_at: text.nullish(),
		next_run_at: text.nullish(),
		running: flag.nullish(),
		processed: count.nullish(),
		matching: count.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'jobs.search': z.looseObject({
		records: z.array(jobReply),
		total_count: count.nullish(),
	}),
	'jobs.get': z.looseObject({
		id: id,
		name: text.nullish(),
		timeplan: open.nullish(),
		object: text.nullish(),
		condition: open.nullish(),
		perform: open.nullish(),
		disable_notification: flag.nullish(),
		last_run_at: text.nullish(),
		next_run_at: text.nullish(),
		running: flag.nullish(),
		processed: count.nullish(),
		matching: count.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'jobs.update': z.looseObject({
		id: id,
		name: text.nullish(),
		timeplan: open.nullish(),
		object: text.nullish(),
		condition: open.nullish(),
		perform: open.nullish(),
		disable_notification: flag.nullish(),
		last_run_at: text.nullish(),
		next_run_at: text.nullish(),
		running: flag.nullish(),
		processed: count.nullish(),
		matching: count.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'jobs.delete': z.strictObject({}).nullable(),
	'jobs.run': z.strictObject({}).nullable(),
	'slas.list': z.array(slaReply),
	'slas.create': z.looseObject({
		id: id,
		name: text.nullish(),
		calendar_id: id.nullish(),
		first_response_time: count.nullish(),
		response_time: count.nullish(),
		update_time: count.nullish(),
		solution_time: count.nullish(),
		condition: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'slas.get': z.looseObject({
		id: id,
		name: text.nullish(),
		calendar_id: id.nullish(),
		first_response_time: count.nullish(),
		response_time: count.nullish(),
		update_time: count.nullish(),
		solution_time: count.nullish(),
		condition: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'slas.update': z.looseObject({
		id: id,
		name: text.nullish(),
		calendar_id: id.nullish(),
		first_response_time: count.nullish(),
		response_time: count.nullish(),
		update_time: count.nullish(),
		solution_time: count.nullish(),
		condition: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'slas.delete': z.strictObject({}).nullable(),
	'calendars.list': z.array(calendarReply),
	'calendars.create': z.looseObject({
		id: id,
		name: text.nullish(),
		timezone: text.nullish(),
		business_hours: open.nullish(),
		default: flag.nullish(),
		ical_url: text.nullish(),
		public_holidays: open.nullish(),
		last_log: text.nullish(),
		last_sync: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'calendars.get': z.looseObject({
		id: id,
		name: text.nullish(),
		timezone: text.nullish(),
		business_hours: open.nullish(),
		default: flag.nullish(),
		ical_url: text.nullish(),
		public_holidays: open.nullish(),
		last_log: text.nullish(),
		last_sync: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'calendars.update': z.looseObject({
		id: id,
		name: text.nullish(),
		timezone: text.nullish(),
		business_hours: open.nullish(),
		default: flag.nullish(),
		ical_url: text.nullish(),
		public_holidays: open.nullish(),
		last_log: text.nullish(),
		last_sync: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'calendars.delete': z.strictObject({}).nullable(),
	'textModules.list': z.array(textModuleReply),
	'textModules.create': z.looseObject({
		id: id,
		name: text.nullish(),
		keywords: text.nullish(),
		content: text.nullish(),
		group_ids: z.array(open).nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'textModules.search': z.looseObject({
		records: z.array(textModuleReply),
		total_count: count.nullish(),
	}),
	'textModules.get': z.looseObject({
		id: id,
		name: text.nullish(),
		keywords: text.nullish(),
		content: text.nullish(),
		group_ids: z.array(open).nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'textModules.update': z.looseObject({
		id: id,
		name: text.nullish(),
		keywords: text.nullish(),
		content: text.nullish(),
		group_ids: z.array(open).nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'textModules.delete': z.strictObject({}).nullable(),
	'templates.list': z.array(templateReply),
	'templates.create': z.looseObject({
		id: id,
		name: text.nullish(),
		options: open.nullish(),
		active: flag.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'templates.search': z.looseObject({
		records: z.array(templateReply),
		total_count: count.nullish(),
	}),
	'templates.get': z.looseObject({
		id: id,
		name: text.nullish(),
		options: open.nullish(),
		active: flag.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'templates.update': z.looseObject({
		id: id,
		name: text.nullish(),
		options: open.nullish(),
		active: flag.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'templates.delete': z.strictObject({}).nullable(),
	'webhooks.list': z.array(webhookReply),
	'webhooks.create': z.looseObject({
		id: id,
		name: text.nullish(),
		endpoint: text.nullish(),
		http_method: text.nullish(),
		signature_token: text.nullish(),
		ssl_verify: flag.nullish(),
		basic_auth_username: text.nullish(),
		basic_auth_password: text.nullish(),
		bearer_token: text.nullish(),
		pre_defined_webhook_type: text.nullish(),
		customized_payload: flag.nullish(),
		custom_payload: text.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'webhooks.search': z.looseObject({
		records: z.array(webhookReply),
		total_count: count.nullish(),
	}),
	'webhooks.get': z.looseObject({
		id: id,
		name: text.nullish(),
		endpoint: text.nullish(),
		http_method: text.nullish(),
		signature_token: text.nullish(),
		ssl_verify: flag.nullish(),
		basic_auth_username: text.nullish(),
		basic_auth_password: text.nullish(),
		bearer_token: text.nullish(),
		pre_defined_webhook_type: text.nullish(),
		customized_payload: flag.nullish(),
		custom_payload: text.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'webhooks.update': z.looseObject({
		id: id,
		name: text.nullish(),
		endpoint: text.nullish(),
		http_method: text.nullish(),
		signature_token: text.nullish(),
		ssl_verify: flag.nullish(),
		basic_auth_username: text.nullish(),
		basic_auth_password: text.nullish(),
		bearer_token: text.nullish(),
		pre_defined_webhook_type: text.nullish(),
		customized_payload: flag.nullish(),
		custom_payload: text.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'webhooks.delete': z.strictObject({}).nullable(),
	'webhooks.preview': z.looseObject({ ticket: open, article: open.nullish() }),
	'reportProfiles.list': z.array(reportProfileReply),
	'reportProfiles.create': z.looseObject({
		id: id,
		name: text.nullish(),
		condition: open.nullish(),
		role_ids: z.array(open).nullish(),
		active: flag.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'reportProfiles.search': z.looseObject({
		records: z.array(reportProfileReply),
		total_count: count.nullish(),
	}),
	'reportProfiles.get': z.looseObject({
		id: id,
		name: text.nullish(),
		condition: open.nullish(),
		role_ids: z.array(open).nullish(),
		active: flag.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'reportProfiles.update': z.looseObject({
		id: id,
		name: text.nullish(),
		condition: open.nullish(),
		role_ids: z.array(open).nullish(),
		active: flag.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'reportProfiles.delete': z.strictObject({}).nullable(),
	'workflows.list': z.array(workflowReply),
	'workflows.create': z.looseObject({
		id: id,
		name: text.nullish(),
		object: text.nullish(),
		condition_saved: open.nullish(),
		condition_selected: open.nullish(),
		perform: open.nullish(),
		priority: count.nullish(),
		stop_after_match: flag.nullish(),
		changeable: flag.nullish(),
		active: flag.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'workflows.search': z.looseObject({
		records: z.array(workflowReply),
		total_count: count.nullish(),
	}),
	'workflows.get': z.looseObject({
		id: id,
		name: text.nullish(),
		object: text.nullish(),
		condition_saved: open.nullish(),
		condition_selected: open.nullish(),
		perform: open.nullish(),
		priority: count.nullish(),
		stop_after_match: flag.nullish(),
		changeable: flag.nullish(),
		active: flag.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'workflows.update': z.looseObject({
		id: id,
		name: text.nullish(),
		object: text.nullish(),
		condition_saved: open.nullish(),
		condition_selected: open.nullish(),
		perform: open.nullish(),
		priority: count.nullish(),
		stop_after_match: flag.nullish(),
		changeable: flag.nullish(),
		active: flag.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'workflows.delete': z.strictObject({}).nullable(),
	'signatures.list': z.array(signatureReply),
	'signatures.create': z.looseObject({
		id: id,
		name: text.nullish(),
		body: text.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'signatures.get': z.looseObject({
		id: id,
		name: text.nullish(),
		body: text.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'signatures.update': z.looseObject({
		id: id,
		name: text.nullish(),
		body: text.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'emailAddresses.list': z.array(emailAddressReply),
	'emailAddresses.create': z.looseObject({
		id: id,
		name: text.nullish(),
		email: text.nullish(),
		channel_id: id.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'emailAddresses.get': z.looseObject({
		id: id,
		name: text.nullish(),
		email: text.nullish(),
		channel_id: id.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'emailAddresses.update': z.looseObject({
		id: id,
		name: text.nullish(),
		email: text.nullish(),
		channel_id: id.nullish(),
		active: flag.nullish(),
		note: text.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'emailAddresses.delete': z.strictObject({}).nullable(),
	'objects.list': z.array(attributeReply),
	'objects.create': z.looseObject({
		id: id,
		name: text.nullish(),
		object: text.nullish(),
		object_lookup_id: id.nullish(),
		display: text.nullish(),
		data_type: text.nullish(),
		data_option: open.nullish(),
		data_option_new: open.nullish(),
		screens: open.nullish(),
		position: count.nullish(),
		editable: flag.nullish(),
		active: flag.nullish(),
		to_create: flag.nullish(),
		to_migrate: flag.nullish(),
		to_delete: flag.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'objects.get': z.looseObject({
		id: id,
		name: text.nullish(),
		object: text.nullish(),
		object_lookup_id: id.nullish(),
		display: text.nullish(),
		data_type: text.nullish(),
		data_option: open.nullish(),
		data_option_new: open.nullish(),
		screens: open.nullish(),
		position: count.nullish(),
		editable: flag.nullish(),
		active: flag.nullish(),
		to_create: flag.nullish(),
		to_migrate: flag.nullish(),
		to_delete: flag.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'objects.update': z.looseObject({
		id: id,
		name: text.nullish(),
		object: text.nullish(),
		object_lookup_id: id.nullish(),
		display: text.nullish(),
		data_type: text.nullish(),
		data_option: open.nullish(),
		data_option_new: open.nullish(),
		screens: open.nullish(),
		position: count.nullish(),
		editable: flag.nullish(),
		active: flag.nullish(),
		to_create: flag.nullish(),
		to_migrate: flag.nullish(),
		to_delete: flag.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'objects.delete': z.strictObject({}).nullable(),
	'objects.applyChanges': z.strictObject({}).nullable(),
	'objects.discardChanges': z.strictObject({}).nullable(),
	'notifications.list': z.array(notificationReply),
	'notifications.get': z.looseObject({
		id: id,
		o_id: id.nullish(),
		object: text.nullish(),
		object_lookup_id: id.nullish(),
		type: text.nullish(),
		type_lookup_id: id.nullish(),
		seen: flag.nullish(),
		user_id: id.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'notifications.setSeen': z.looseObject({
		id: id,
		o_id: id.nullish(),
		object: text.nullish(),
		object_lookup_id: id.nullish(),
		type: text.nullish(),
		type_lookup_id: id.nullish(),
		seen: flag.nullish(),
		user_id: id.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'notifications.delete': z.strictObject({}).nullable(),
	'notifications.markAllRead': z.strictObject({}).nullable(),
	'notifications.deleteAll': z.strictObject({}).nullable(),
	'checklists.get': z.looseObject({
		id: id,
		name: text.nullish(),
		ticket_id: id.nullish(),
		item_ids: z.array(open).nullish(),
		sorted_item_ids: z.array(open).nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'checklists.update': z.looseObject({
		id: id,
		name: text.nullish(),
		ticket_id: id.nullish(),
		item_ids: z.array(open).nullish(),
		sorted_item_ids: z.array(open).nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'checklists.delete': z.strictObject({}).nullable(),
	'checklists.create': z.looseObject({ id: id, assets: open.nullish() }),
	'checklistItems.get': z.looseObject({
		id: id,
		text: text.nullish(),
		checked: flag.nullish(),
		checklist_id: id.nullish(),
		ticket_id: id.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'checklistItems.update': z.looseObject({
		id: id,
		text: text.nullish(),
		checked: flag.nullish(),
		checklist_id: id.nullish(),
		ticket_id: id.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'checklistItems.delete': z.strictObject({}).nullable(),
	'checklistItems.create': z.looseObject({
		id: id,
		text: text.nullish(),
		checked: flag.nullish(),
		checklist_id: id.nullish(),
		ticket_id: id.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'checklistItems.createMany': z.looseObject({
		success: flag.nullish(),
		checklist_item_ids: z.array(id),
	}),
	'checklistTemplates.list': z.array(checklistTemplateReply),
	'checklistTemplates.create': z.looseObject({
		id: id,
		name: text.nullish(),
		active: flag.nullish(),
		item_ids: z.array(open).nullish(),
		sorted_item_ids: z.array(open).nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'checklistTemplates.get': z.looseObject({
		id: id,
		name: text.nullish(),
		active: flag.nullish(),
		item_ids: z.array(open).nullish(),
		sorted_item_ids: z.array(open).nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'checklistTemplates.update': z.looseObject({
		id: id,
		name: text.nullish(),
		active: flag.nullish(),
		item_ids: z.array(open).nullish(),
		sorted_item_ids: z.array(open).nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'checklistTemplates.delete': z.strictObject({}).nullable(),
	'sharedDrafts.get': z.looseObject({
		shared_draft_id: id.nullable(),
		assets: open.nullish(),
	}),
	'sharedDrafts.set': z.looseObject({
		shared_draft_id: id,
		assets: open.nullish(),
	}),
	'sharedDrafts.delete': z.strictObject({ shared_draft_id: id }).nullable(),
	'knowledgeBase.load': map,
	'knowledgeBase.get': map,
	'knowledgeBase.search': z.looseObject({
		result: z.array(kbHitReply),
		details: z.array(kbDetailReply).nullish(),
	}),
	'knowledgeBase.update': map,
	'knowledgeBase.getPermissions': z.looseObject({
		permissions: z.array(kbPermissionReply),
		inherited: z.array(kbPermissionReply).nullish(),
		roles_reader: z.array(roleRefReply).nullish(),
		roles_editor: z.array(roleRefReply).nullish(),
	}),
	'knowledgeBase.setPermissions': z.looseObject({
		permissions: z.array(kbPermissionReply),
		inherited: z.array(kbPermissionReply).nullish(),
		roles_reader: z.array(roleRefReply).nullish(),
		roles_editor: z.array(roleRefReply).nullish(),
	}),
	'kbCategories.get': map,
	'kbCategories.update': map,
	'kbCategories.delete': z.strictObject({}).nullable(),
	'kbCategories.create': map,
	'kbCategories.getPermissions': z.looseObject({
		permissions: z.array(kbPermissionReply),
		inherited: z.array(kbPermissionReply).nullish(),
		roles_reader: z.array(roleRefReply).nullish(),
		roles_editor: z.array(roleRefReply).nullish(),
	}),
	'kbCategories.setPermissions': z.looseObject({
		permissions: z.array(kbPermissionReply),
		inherited: z.array(kbPermissionReply).nullish(),
		roles_reader: z.array(roleRefReply).nullish(),
		roles_editor: z.array(roleRefReply).nullish(),
	}),
	'kbCategories.reorderRoot': map,
	'kbCategories.reorderChildren': map,
	'kbCategories.reorderAnswers': map,
	'kbAnswers.get': z.looseObject({ id: id, assets: open.nullish() }),
	'kbAnswers.update': z.looseObject({ id: id, assets: open.nullish() }),
	'kbAnswers.delete': z.strictObject({}).nullable(),
	'kbAnswers.create': z.looseObject({ id: id, assets: open.nullish() }),
	'kbAnswers.publish': z.looseObject({ id: id, assets: map }).nullable(),
	'kbAnswers.makeInternal': z.looseObject({ id: id, assets: map }).nullable(),
	'kbAnswers.archive': z.looseObject({ id: id, assets: map }).nullable(),
	'kbAnswers.unarchive': z.looseObject({ id: id, assets: map }).nullable(),
	'kbAnswers.addAttachment': map.nullable(),
	'kbAnswers.deleteAttachment': map.nullable(),
	'search.all': z.looseObject({
		result: z.array(z.looseObject({ type: text.nullish(), id: id.nullish() })),
		assets: open.nullish(),
	}),
	'auditLogs.list': z.array(auditLogReply),
	'auditLogs.search': z.looseObject({
		records: z.array(auditLogReply),
		total_count: count.nullish(),
	}),
	'auditLogs.get': z.looseObject({
		id: id,
		user_id: id.nullish(),
		user_fullname: text.nullish(),
		action_type: text.nullish(),
		auditable_type: text.nullish(),
		auditable_id: id.nullish(),
		auditable_name: text.nullish(),
		value_from: open.nullish(),
		value_to: open.nullish(),
		source_ip: text.nullish(),
		preferences: open.nullish(),
		created_at: text.nullish(),
	}),
	'privacyTasks.list': z.array(privacyTaskReply),
	'privacyTasks.create': z.looseObject({
		id: id,
		state: text.nullish(),
		deletable_type: text.nullish(),
		deletable_id: id.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'privacyTasks.get': z.looseObject({
		id: id,
		state: text.nullish(),
		deletable_type: text.nullish(),
		deletable_id: id.nullish(),
		preferences: open.nullish(),
		updated_by_id: id.nullish(),
		created_by_id: id.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
};
