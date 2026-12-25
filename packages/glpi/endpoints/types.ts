import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** The server counts its records from 1. A number is taken as text too, so an id from a reply works as it is. */
const whole = z.union([
	z.number().int().min(1),
	z.string().regex(/^[1-9]\d{0,14}$/),
]);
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

/** The id of another record. The server takes 0 for none, so only a real one passes. */
const ref = z.number().int().min(1);
type Kind = 'number' | 'text' | 'date' | 'yesNo';
// Gets the value of a condition before its kind is known.
const VALUES: Record<Kind, (value: unknown) => boolean> = {
	number: (value) => typeof value === 'number',
	text: (value) => typeof value === 'string' && value !== '',
	date: (value) =>
		z.iso.date().safeParse(value).success ||
		(z.iso.datetime({ local: true }).safeParse(value).success &&
			!String(value).endsWith('Z')),
	yesNo: (value) => typeof value === 'boolean',
};
const NAMES: Record<Kind, string> = {
	number: 'a number',
	text: 'a text',
	date: 'a date such as 2027-01-15 or 2027-01-15T10:00:00, without a time zone',
	yesNo: 'true or false',
};
/** The server skips a field it does not know and then gives everything, so only fields it filters on pass. */
const filters = (fields: Record<string, Kind>) =>
	z
		.array(
			z
				.strictObject({
					field: z.enum(Object.keys(fields) as [string, ...string[]]),
					op: z.enum([
						'eq',
						'ne',
						'lt',
						'lte',
						'gt',
						'gte',
						'contains',
						'in',
						'isEmpty',
						'isNotEmpty',
					]),
					value: z
						.union([
							z.string(),
							z.number(),
							z.boolean(),
							z
								.array(z.union([z.string(), z.number()]))
								.min(1)
								.max(200),
						])
						.optional(),
				})
				.superRefine(({ field, op, value }, ctx) => {
					const say = (message: string) =>
						ctx.addIssue({ code: 'custom', message, path: ['value'] });
					const kind = fields[field];
					if (!kind) return;
					if (op === 'isEmpty' || op === 'isNotEmpty') {
						if (value !== undefined) say(`${op} takes no value`);
						return;
					}
					if (op === 'contains') {
						if (kind !== 'text') return say('contains works on texts only');
						if (!VALUES.text(value)) say('contains needs a text');
						return;
					}
					if (op === 'in') {
						if (kind === 'date' || kind === 'yesNo')
							return say('in works on numbers and texts only');
						if (!Array.isArray(value) || !value.every(VALUES[kind]))
							say(`in needs a list, and each value has to be ${NAMES[kind]}`);
						return;
					}
					if (kind === 'yesNo' && op !== 'eq' && op !== 'ne')
						return say('Use eq or ne here');
					if (!VALUES[kind](value)) say(`This field needs ${NAMES[kind]}`);
				}),
		)
		.min(1)
		.max(20);
const sortable = (fields: Record<string, Kind>) =>
	z.enum(Object.keys(fields) as [string, ...string[]]);
/** GLPI drops a time zone without a word, so none is taken. */
const clock = z.iso
	.datetime({ local: true })
	.regex(
		/T\d\d:\d\d:\d\d$/,
		'Give a time such as 2027-01-15T10:00:00, without a time zone',
	);
const ticketFields = {
	id: 'number',
	name: 'text',
	'user_recipient.id': 'number',
	'user_recipient.name': 'text',
	is_deleted: 'yesNo',
	'category.id': 'number',
	'category.name': 'text',
	'location.id': 'number',
	'location.name': 'text',
	urgency: 'number',
	impact: 'number',
	priority: 'number',
	actiontime: 'number',
	resolution_date: 'date',
	date_creation: 'date',
	date_mod: 'date',
	date: 'date',
	date_solve: 'date',
	date_close: 'date',
	type: 'number',
	external_id: 'text',
	'request_type.id': 'number',
	'request_type.name': 'text',
	'sla_ttr.id': 'number',
	'sla_ttr.name': 'text',
	'sla_tto.id': 'number',
	'sla_tto.name': 'text',
	global_validation: 'number',
	'status.id': 'number',
	'entity.id': 'number',
	'entity.name': 'text',
} as const;
const changeFields = {
	id: 'number',
	name: 'text',
	'user_recipient.id': 'number',
	'user_recipient.name': 'text',
	is_deleted: 'yesNo',
	'category.id': 'number',
	'category.name': 'text',
	'location.id': 'number',
	'location.name': 'text',
	urgency: 'number',
	impact: 'number',
	priority: 'number',
	actiontime: 'number',
	resolution_date: 'date',
	date_creation: 'date',
	date_mod: 'date',
	date: 'date',
	date_solve: 'date',
	date_close: 'date',
	global_validation: 'number',
	'status.id': 'number',
	'entity.id': 'number',
	'entity.name': 'text',
} as const;
const problemFields = {
	id: 'number',
	name: 'text',
	'user_recipient.id': 'number',
	'user_recipient.name': 'text',
	is_deleted: 'yesNo',
	'category.id': 'number',
	'category.name': 'text',
	'location.id': 'number',
	'location.name': 'text',
	urgency: 'number',
	impact: 'number',
	priority: 'number',
	actiontime: 'number',
	resolution_date: 'date',
	date_creation: 'date',
	date_mod: 'date',
	date: 'date',
	date_solve: 'date',
	date_close: 'date',
	'status.id': 'number',
	'entity.id': 'number',
	'entity.name': 'text',
} as const;
const userFields = {
	id: 'number',
	username: 'text',
	realname: 'text',
	firstname: 'text',
	middlename: 'text',
	phone: 'text',
	phone2: 'text',
	mobile: 'text',
	'emails.id': 'number',
	'emails.email': 'text',
	'emails.is_default': 'yesNo',
	'emails.is_dynamic': 'yesNo',
	comment: 'text',
	is_active: 'yesNo',
	is_deleted: 'yesNo',
	date_password_change: 'date',
	'location.id': 'number',
	'location.name': 'text',
	last_login: 'date',
	'default_profile.id': 'number',
	'default_profile.name': 'text',
	'default_entity.id': 'number',
	'default_entity.name': 'text',
	date_creation: 'date',
	date_mod: 'date',
	'title.id': 'number',
	'title.name': 'text',
	'category.id': 'number',
	'category.name': 'text',
	registration_number: 'text',
	begin_date: 'date',
	end_date: 'date',
	nickname: 'text',
} as const;
const groupFields = {
	id: 'number',
	name: 'text',
	comment: 'text',
	completename: 'text',
	'parent.id': 'number',
	'parent.name': 'text',
	level: 'number',
	'entity.id': 'number',
	'entity.name': 'text',
	code: 'text',
	recursive_membership: 'yesNo',
	date_creation: 'date',
	date_mod: 'date',
} as const;
const entityFields = {
	id: 'number',
	name: 'text',
	comment: 'text',
	completename: 'text',
	'parent.id': 'number',
	'parent.name': 'text',
	level: 'number',
	registration_number: 'text',
	address: 'text',
	postcode: 'text',
	city: 'text',
	state: 'text',
	country: 'text',
	website: 'text',
	phone: 'text',
	fax: 'text',
	email: 'text',
	mail_domain: 'text',
	date_creation: 'date',
	date_mod: 'date',
} as const;
const profileFields = {
	id: 'number',
	name: 'text',
	comment: 'text',
	is_default: 'yesNo',
} as const;
const commonAssetFields = {
	id: 'number',
	name: 'text',
	comment: 'text',
	'status.id': 'number',
	'status.name': 'text',
	'entity.id': 'number',
	'entity.name': 'text',
	is_recursive: 'yesNo',
	'manufacturer.id': 'number',
	'manufacturer.name': 'text',
	'user.id': 'number',
	'user.name': 'text',
	'user_tech.id': 'number',
	'user_tech.name': 'text',
	contact: 'text',
	contact_num: 'text',
	serial: 'text',
	otherserial: 'text',
	is_deleted: 'yesNo',
	date_creation: 'date',
	date_mod: 'date',
	'group.id': 'number',
	'group.name': 'text',
	'group_tech.id': 'number',
	'group_tech.name': 'text',
} as const;
const certificateFields = {
	id: 'number',
	name: 'text',
	comment: 'text',
	'status.id': 'number',
	'status.name': 'text',
	'entity.id': 'number',
	'entity.name': 'text',
	is_recursive: 'yesNo',
	'manufacturer.id': 'number',
	'manufacturer.name': 'text',
	'user.id': 'number',
	'user.name': 'text',
	'user_tech.id': 'number',
	'user_tech.name': 'text',
	contact: 'text',
	contact_num: 'text',
	serial: 'text',
	otherserial: 'text',
	is_deleted: 'yesNo',
	date_creation: 'date',
	date_mod: 'date',
	'location.id': 'number',
	'location.name': 'text',
	'type.id': 'number',
	'type.name': 'text',
	'group.id': 'number',
	'group.name': 'text',
	'group_tech.id': 'number',
	'group_tech.name': 'text',
	dns_name: 'text',
	dns_suffix: 'text',
	is_selfsign: 'yesNo',
	date_expiration: 'date',
} as const;
const softwareFields = {
	id: 'number',
	name: 'text',
	comment: 'text',
	'entity.id': 'number',
	'entity.name': 'text',
	is_recursive: 'yesNo',
	'location.id': 'number',
	'location.name': 'text',
	'category.id': 'number',
	'category.name': 'text',
	'manufacturer.id': 'number',
	'manufacturer.name': 'text',
	'parent.id': 'number',
	'parent.name': 'text',
	is_helpdesk_visible: 'yesNo',
	'user.id': 'number',
	'user.name': 'text',
	'group.id': 'number',
	'group.name': 'text',
	'user_tech.id': 'number',
	'user_tech.name': 'text',
	'group_tech.id': 'number',
	'group_tech.name': 'text',
	is_deleted: 'yesNo',
	date_creation: 'date',
	date_mod: 'date',
} as const;
const licenseFields = {
	id: 'number',
	name: 'text',
	comment: 'text',
	'status.id': 'number',
	'status.name': 'text',
	'location.id': 'number',
	'location.name': 'text',
	'entity.id': 'number',
	'entity.name': 'text',
	is_recursive: 'yesNo',
	date_creation: 'date',
	date_mod: 'date',
	'type.id': 'number',
	'type.name': 'text',
	'manufacturer.id': 'number',
	'manufacturer.name': 'text',
	'user_tech.id': 'number',
	'user_tech.name': 'text',
	'group_tech.id': 'number',
	'group_tech.name': 'text',
	'user.id': 'number',
	'user.name': 'text',
	'group.id': 'number',
	'group.name': 'text',
	contact: 'text',
	contact_num: 'text',
	serial: 'text',
	otherserial: 'text',
	is_deleted: 'yesNo',
	completename: 'text',
	level: 'number',
} as const;
const contractFields = {
	id: 'number',
	name: 'text',
	comment: 'text',
	'status.id': 'number',
	'status.name': 'text',
	'entity.id': 'number',
	'entity.name': 'text',
	date_creation: 'date',
	date_mod: 'date',
	'type.id': 'number',
	'type.name': 'text',
	is_deleted: 'yesNo',
	number: 'text',
	'location.id': 'number',
	'location.name': 'text',
	date_begin: 'date',
	duration: 'number',
	notice_period: 'number',
	renewal_period: 'number',
	invoice_period: 'number',
	accounting_number: 'text',
	alert: 'number',
	renewal_type: 'number',
} as const;
const supplierFields = {
	id: 'number',
	name: 'text',
	comment: 'text',
	'entity.id': 'number',
	'entity.name': 'text',
	date_creation: 'date',
	date_mod: 'date',
	'type.id': 'number',
	'type.name': 'text',
	is_deleted: 'yesNo',
} as const;
const budgetFields = {
	id: 'number',
	name: 'text',
	comment: 'text',
	'location.id': 'number',
	'location.name': 'text',
	'entity.id': 'number',
	'entity.name': 'text',
	'type.id': 'number',
	'type.name': 'text',
	is_deleted: 'yesNo',
	value: 'number',
	date_begin: 'date',
	date_end: 'date',
	date_creation: 'date',
	date_mod: 'date',
} as const;
const domainFields = {
	id: 'number',
	name: 'text',
	comment: 'text',
	'entity.id': 'number',
	'entity.name': 'text',
	date_creation: 'date',
	date_mod: 'date',
	'type.id': 'number',
	'type.name': 'text',
	'user_tech.id': 'number',
	'user_tech.name': 'text',
	'group_tech.id': 'number',
	'group_tech.name': 'text',
	'user.id': 'number',
	'user.name': 'text',
	'group.id': 'number',
	'group.name': 'text',
	is_deleted: 'yesNo',
	date_domain_creation: 'date',
	date_expiration: 'date',
	is_active: 'yesNo',
	is_recursive: 'yesNo',
} as const;
const documentFields = {
	id: 'number',
	name: 'text',
	comment: 'text',
	'entity.id': 'number',
	'entity.name': 'text',
	date_creation: 'date',
	date_mod: 'date',
	is_deleted: 'yesNo',
	filename: 'text',
	mime: 'text',
	'category.id': 'number',
	'category.name': 'text',
	link: 'text',
	'user.id': 'number',
	'user.name': 'text',
} as const;
const projectFields = {
	id: 'number',
	name: 'text',
	comment: 'text',
	code: 'text',
	priority: 'number',
	'entity.id': 'number',
	'entity.name': 'text',
	'status.id': 'number',
	'status.name': 'text',
	is_recursive: 'yesNo',
	'parent.id': 'number',
	'parent.name': 'text',
	'type.id': 'number',
	'type.name': 'text',
	date: 'date',
	date_creation: 'date',
	date_mod: 'date',
	'user.id': 'number',
	'user.name': 'text',
	'group.id': 'number',
	'group.name': 'text',
	plan_start_date: 'date',
	plan_end_date: 'date',
	real_start_date: 'date',
	real_end_date: 'date',
	percent_done: 'number',
	auto_percent_done: 'yesNo',
	is_deleted: 'yesNo',
	'team.id': 'number',
	'team.itemtype': 'text',
	'team.items_id': 'number',
} as const;
const projectTaskFields = {
	id: 'number',
	name: 'text',
	comment: 'text',
	'project.id': 'number',
	'project.name': 'text',
	'parent_task.id': 'number',
	'parent_task.name': 'text',
	'status.id': 'number',
	'status.name': 'text',
	'entity.id': 'number',
	'entity.name': 'text',
	is_recursive: 'yesNo',
	is_deleted: 'yesNo',
	date_creation: 'date',
	date_mod: 'date',
	plan_start_date: 'date',
	plan_end_date: 'date',
	real_start_date: 'date',
	real_end_date: 'date',
	auto_status: 'yesNo',
	'type.id': 'number',
	'type.name': 'text',
	'user.id': 'number',
	'user.name': 'text',
	percent_done: 'number',
	auto_percent_done: 'yesNo',
	is_milestone: 'yesNo',
	'team.id': 'number',
	'team.itemtype': 'text',
	'team.items_id': 'number',
} as const;
const kBArticleFields = {
	id: 'number',
	name: 'text',
	'categories.id': 'number',
	'categories.name': 'text',
	is_faq: 'yesNo',
	'entity.id': 'number',
	'entity.name': 'text',
	is_recursive: 'yesNo',
	'user.id': 'number',
	'user.name': 'text',
	date_creation: 'date',
	date_mod: 'date',
	date_begin: 'date',
	date_end: 'date',
} as const;
const kBCategoryFields = {
	id: 'number',
	name: 'text',
	'entity.id': 'number',
	'entity.name': 'text',
	is_recursive: 'yesNo',
	date_creation: 'date',
	date_mod: 'date',
} as const;
const locationFields = {
	id: 'number',
	name: 'text',
	completename: 'text',
	code: 'text',
	alias: 'text',
	comment: 'text',
	'entity.id': 'number',
	'entity.name': 'text',
	is_recursive: 'yesNo',
	'parent.id': 'number',
	'parent.name': 'text',
	level: 'number',
	room: 'text',
	building: 'text',
	address: 'text',
	town: 'text',
	postcode: 'text',
	state: 'text',
	country: 'text',
	date_creation: 'date',
	date_mod: 'date',
} as const;
const iTILCategoryFields = {
	id: 'number',
	name: 'text',
	completename: 'text',
	level: 'number',
	comment: 'text',
	'entity.id': 'number',
	'entity.name': 'text',
	is_recursive: 'yesNo',
	'parent.id': 'number',
	'parent.name': 'text',
	'user.id': 'number',
	'user.name': 'text',
	'group.id': 'number',
	'group.name': 'text',
	code: 'text',
	is_helpdesk_visible: 'yesNo',
	is_incident_visible: 'yesNo',
	is_request_visible: 'yesNo',
	is_change_visible: 'yesNo',
	is_problem_visible: 'yesNo',
	'knowbase_category.id': 'number',
	'knowbase_category.name': 'text',
	date_creation: 'date',
	date_mod: 'date',
} as const;
const sLAFields = {
	id: 'number',
	name: 'text',
	'slm.id': 'number',
	'slm.name': 'text',
	'entity.id': 'number',
	'entity.name': 'text',
	is_recursive: 'yesNo',
	type: 'number',
	comment: 'text',
	time: 'number',
	time_unit: 'text',
	date_creation: 'date',
	date_mod: 'date',
} as const;
const assetFields = {
	id: 'number',
	name: 'text',
	comment: 'text',
	'status.id': 'number',
	'status.name': 'text',
	'entity.id': 'number',
	'entity.name': 'text',
	is_recursive: 'yesNo',
	'manufacturer.id': 'number',
	'manufacturer.name': 'text',
	'user.id': 'number',
	'user.name': 'text',
	'user_tech.id': 'number',
	'user_tech.name': 'text',
	contact: 'text',
	contact_num: 'text',
	serial: 'text',
	otherserial: 'text',
	is_deleted: 'yesNo',
	date_creation: 'date',
	date_mod: 'date',
	'location.id': 'number',
	'location.name': 'text',
	'type.id': 'number',
	'type.name': 'text',
	'model.id': 'number',
	'model.name': 'text',
	'group.id': 'number',
	'group.name': 'text',
	'group_tech.id': 'number',
	'group_tech.name': 'text',
} as const;
const dropdownValueFields = { id: 'number', name: 'text' } as const;

const sessionReply = z.looseObject({
	current_time: text.nullish(),
	user_id: id.nullish(),
	use_mode: count.nullish(),
	friendly_name: text.nullish(),
	name: text.nullish(),
	real_name: text.nullish(),
	first_name: text.nullish(),
	default_entity: count.nullish(),
	profiles: open.nullish(),
	active_entities: open.nullish(),
	active_profile: z
		.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			interface: text.nullish(),
			rights: z
				.looseObject({
					agent: count.nullish(),
					appliance: count.nullish(),
					backup: count.nullish(),
					bookmark_public: count.nullish(),
					budget: count.nullish(),
					cable_management: count.nullish(),
					calendar: count.nullish(),
					cartridge: count.nullish(),
					certificate: count.nullish(),
					change: count.nullish(),
					changevalidation: count.nullish(),
					cluster: count.nullish(),
					computer: count.nullish(),
					config: count.nullish(),
					consumable: count.nullish(),
					contact_enterprise: count.nullish(),
					contract: count.nullish(),
					dashboard: count.nullish(),
					database: count.nullish(),
					datacenter: count.nullish(),
					device: count.nullish(),
					devicesimcard_pinpuk: count.nullish(),
					document: count.nullish(),
					domain: count.nullish(),
					dropdown: count.nullish(),
					enclosure: count.nullish(),
					entity: count.nullish(),
					externalevent: count.nullish(),
					followup: count.nullish(),
					form: count.nullish(),
					global_validation: count.nullish(),
					group: count.nullish(),
					infocom: count.nullish(),
					internet: count.nullish(),
					inventory: count.nullish(),
					itilcategory: count.nullish(),
					itilfollowuptemplate: count.nullish(),
					itiltemplate: count.nullish(),
					itilvalidationtemplate: count.nullish(),
					knowbase: count.nullish(),
					license: count.nullish(),
					line: count.nullish(),
					lineoperator: count.nullish(),
					link: count.nullish(),
					location: count.nullish(),
					locked_field: count.nullish(),
					logs: count.nullish(),
					monitor: count.nullish(),
					networking: count.nullish(),
					notification: count.nullish(),
					oauth_client: count.nullish(),
					password_update: count.nullish(),
					pendingreason: count.nullish(),
					peripheral: count.nullish(),
					personalization: count.nullish(),
					phone: count.nullish(),
					planning: count.nullish(),
					printer: count.nullish(),
					problem: count.nullish(),
					profile: count.nullish(),
					project: count.nullish(),
					projecttask: count.nullish(),
					queuednotification: count.nullish(),
					recurrentchange: count.nullish(),
					refusedequipment: count.nullish(),
					reminder_public: count.nullish(),
					reports: count.nullish(),
					reservation: count.nullish(),
					rssfeed_public: count.nullish(),
					rule_asset: count.nullish(),
					rule_change: count.nullish(),
					rule_dictionnary_dropdown: count.nullish(),
					rule_dictionnary_printer: count.nullish(),
					rule_dictionnary_software: count.nullish(),
					rule_import: count.nullish(),
					rule_ldap: count.nullish(),
					rule_location: count.nullish(),
					rule_mailcollector: count.nullish(),
					rule_problem: count.nullish(),
					rule_softwarecategories: count.nullish(),
					rule_ticket: count.nullish(),
					search_config: count.nullish(),
					show_group_hardware: count.nullish(),
					slm: count.nullish(),
					snmpcredential: count.nullish(),
					software: count.nullish(),
					solutiontemplate: count.nullish(),
					state: count.nullish(),
					statistic: count.nullish(),
					system_logs: count.nullish(),
					task: count.nullish(),
					taskcategory: count.nullish(),
					tasktemplate: count.nullish(),
					ticket: count.nullish(),
					ticketcost: count.nullish(),
					ticketrecurrent: count.nullish(),
					ticketvalidation: count.nullish(),
					transfer: count.nullish(),
					typedoc: count.nullish(),
					unmanaged: count.nullish(),
					user: count.nullish(),
				})
				.nullish(),
			helpdesk_hardware: count.nullish(),
			helpdesk_item_type: text.nullish(),
			managed_domainrecordtypes: text.nullish(),
			ticket_status: text.nullish(),
			change_status: text.nullish(),
			problem_status: text.nullish(),
		})
		.nullish(),
	active_entity: z
		.looseObject({
			id: id.nullish(),
			short_name: text.nullish(),
			complete_name: text.nullish(),
			recursive: count.nullish(),
		})
		.nullish(),
	groups: open.nullish(),
});
const entityReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	comment: text.nullish(),
	completename: text.nullish(),
	parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	level: count.nullish(),
	registration_number: text.nullish(),
	address: text.nullish(),
	postcode: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	country: text.nullish(),
	latitude: text.nullish(),
	longitude: text.nullish(),
	altitude: text.nullish(),
	website: text.nullish(),
	phone: text.nullish(),
	fax: text.nullish(),
	email: text.nullish(),
	admin_email: text.nullish(),
	admin_email_name: text.nullish(),
	from_email: text.nullish(),
	from_email_name: text.nullish(),
	noreply_email: text.nullish(),
	noreply_email_name: text.nullish(),
	replyto_email: text.nullish(),
	replyto_email_name: text.nullish(),
	notification_subject_tag: text.nullish(),
	ldap_dn: text.nullish(),
	tag: text.nullish(),
	authldap: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	mail_domain: text.nullish(),
	entity_ldapfilter: text.nullish(),
	mailing_signature: text.nullish(),
	url_base: text.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
});
const ticketReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	content: text.nullish(),
	user_recipient: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	user_editor: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	is_deleted: flag.nullish(),
	category: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	location: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	urgency: count.nullish(),
	impact: count.nullish(),
	priority: count.nullish(),
	actiontime: count.nullish(),
	begin_waiting_date: text.nullish(),
	waiting_duration: count.nullish(),
	resolution_duration: count.nullish(),
	close_duration: count.nullish(),
	resolution_date: text.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	date: text.nullish(),
	date_solve: text.nullish(),
	date_close: text.nullish(),
	type: count.nullish(),
	external_id: text.nullish(),
	request_type: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	take_into_account_date: text.nullish(),
	take_into_account_duration: count.nullish(),
	sla_ttr: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	sla_tto: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	sla_level_ttr: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	ola_level_ttr: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	sla_waiting_duration: count.nullish(),
	ola_waiting_duration: count.nullish(),
	ola_ttr_begin_date: text.nullish(),
	ola_tto_begin_date: text.nullish(),
	internal_resolution_date: text.nullish(),
	internal_take_into_account_date: text.nullish(),
	global_validation: count.nullish(),
	status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	entity: z
		.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			completename: text.nullish(),
		})
		.nullish(),
	team: z
		.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				role: text.nullish(),
			}),
		)
		.nullish(),
	costs: z.array(z.looseObject({ id: id.nullish() })).nullish(),
});
const changeReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	content: text.nullish(),
	user_recipient: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	user_editor: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	is_deleted: flag.nullish(),
	category: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	location: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	urgency: count.nullish(),
	impact: count.nullish(),
	priority: count.nullish(),
	actiontime: count.nullish(),
	begin_waiting_date: text.nullish(),
	waiting_duration: count.nullish(),
	resolution_duration: count.nullish(),
	close_duration: count.nullish(),
	resolution_date: text.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	date: text.nullish(),
	date_solve: text.nullish(),
	date_close: text.nullish(),
	global_validation: count.nullish(),
	status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	entity: z
		.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			completename: text.nullish(),
		})
		.nullish(),
	team: z
		.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				role: text.nullish(),
			}),
		)
		.nullish(),
	costs: z.array(z.looseObject({ id: id.nullish() })).nullish(),
});
const problemReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	content: text.nullish(),
	user_recipient: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	user_editor: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	is_deleted: flag.nullish(),
	category: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	location: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	urgency: count.nullish(),
	impact: count.nullish(),
	priority: count.nullish(),
	actiontime: count.nullish(),
	begin_waiting_date: text.nullish(),
	waiting_duration: count.nullish(),
	resolution_duration: count.nullish(),
	close_duration: count.nullish(),
	resolution_date: text.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	date: text.nullish(),
	date_solve: text.nullish(),
	date_close: text.nullish(),
	status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	entity: z
		.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			completename: text.nullish(),
		})
		.nullish(),
	team: z
		.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				role: text.nullish(),
			}),
		)
		.nullish(),
	costs: z.array(z.looseObject({ id: id.nullish() })).nullish(),
});
const timelineEntryReply = z.looseObject({
	type: text.nullish(),
	item: map.nullish(),
});
const followupReply = z.looseObject({
	id: id.nullish(),
	itemtype: text.nullish(),
	items_id: id.nullish(),
	content: text.nullish(),
	is_private: flag.nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	user_editor: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	request_type: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	date: text.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	timeline_position: count.nullish(),
	source_item_id: id.nullish(),
	source_of_item_id: id.nullish(),
});
const taskReply = z.looseObject({
	id: id.nullish(),
	uuid: text.nullish(),
	content: text.nullish(),
	is_private: flag.nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	user_editor: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	user_tech: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	group_tech: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	date: text.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	duration: count.nullish(),
	planned_begin: text.nullish(),
	planned_end: text.nullish(),
	state: count.nullish(),
	category: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	timeline_position: count.nullish(),
	tickets_id: id.nullish(),
	source_item_id: id.nullish(),
	source_of_item_id: id.nullish(),
	changes_id: id.nullish(),
	problems_id: id.nullish(),
});
const solutionReply = z.looseObject({
	id: id.nullish(),
	itemtype: text.nullish(),
	items_id: id.nullish(),
	type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	content: text.nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	user_editor: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	approver: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	status: count.nullish(),
	approval_followup: z.looseObject({ id: id.nullish() }).nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	date_approval: text.nullish(),
});
const approvalReply = z.looseObject({
	id: id.nullish(),
	requester: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	approver: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	requested_approver_type: text.nullish(),
	requested_approver_id: id.nullish(),
	submission_comment: text.nullish(),
	approval_comment: text.nullish(),
	status: count.nullish(),
	submission_date: text.nullish(),
	approval_date: text.nullish(),
	timeline_position: count.nullish(),
	tickets_id: id.nullish(),
	changes_id: id.nullish(),
});
const itemDocumentReply = z.looseObject({
	id: id.nullish(),
	itemtype: text.nullish(),
	items_id: id.nullish(),
	documents_id: id.nullish(),
	document: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	filepath: text.nullish(),
	timeline_position: count.nullish(),
	is_private: flag.nullish(),
	date_creation: text.nullish(),
	date: text.nullish(),
});
const teamMemberReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	role: text.nullish(),
});
const costReply = z.looseObject({
	id: id.nullish(),
	ticket: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	name: text.nullish(),
	comment: text.nullish(),
	date_begin: text.nullish(),
	date_end: text.nullish(),
	duration: count.nullish(),
	cost_time: count.nullish(),
	cost_fixed: count.nullish(),
	cost_material: count.nullish(),
	budget: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	change: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	problem: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
});
const linkedArticleReply = z.looseObject({
	id: id.nullish(),
	kbarticle: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	itemtype: text.nullish(),
	items_id: id.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
});
const statReportReply = z.looseObject({
	assistance_type: text.nullish(),
	report_type: text.nullish(),
	report_title: text.nullish(),
	report_group_fields: open.nullish(),
});
const globalStatsReply = z.looseObject({
	sample_dates: z.array(text).nullish(),
	number_open: z.array(count).nullish(),
	number_solved: z.array(count).nullish(),
	number_late: z.array(count).nullish(),
	number_closed: z.array(count).nullish(),
	satisfaction_surveys_open: z.array(count).nullish(),
	satisfaction_surveys_answered: z.array(count).nullish(),
	satisfaction_surveys_avg_rating: z.array(count).nullish(),
	time_solve_avg: z.array(count).nullish(),
	time_close_avg: z.array(count).nullish(),
	time_treatment_avg: z.array(count).nullish(),
});
const itilstatsReply = z.looseObject({
	item: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	number_open: count.nullish(),
	number_solved: count.nullish(),
	number_late: count.nullish(),
	number_closed: count.nullish(),
	satisfaction_surveys_open: count.nullish(),
	satisfaction_surveys_answered: count.nullish(),
	satisfaction_surveys_avg_rating: count.nullish(),
	time_take_into_account_avg: count.nullish(),
	time_solve_avg: count.nullish(),
	time_close_avg: count.nullish(),
	time_treatment_avg: count.nullish(),
	time_treatment_total: count.nullish(),
});
const assetStatsReply = z.looseObject({
	item: z
		.looseObject({
			itemtype: text.nullish(),
			id: id.nullish(),
			name: text.nullish(),
			entity: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
			is_deleted: flag.nullish(),
		})
		.nullish(),
	number_open: count.nullish(),
});
const assetCharacteristicsStatsReply = z.looseObject({
	item: z
		.looseObject({
			itemtype: text.nullish(),
			id: id.nullish(),
			name: text.nullish(),
		})
		.nullish(),
	number_open: count.nullish(),
	number_solved: count.nullish(),
	number_late: count.nullish(),
	number_closed: count.nullish(),
	satisfaction_surveys_open: count.nullish(),
	satisfaction_surveys_answered: count.nullish(),
	satisfaction_surveys_avg_rating: count.nullish(),
	time_take_into_account_avg: count.nullish(),
	time_solve_avg: count.nullish(),
	time_close_avg: count.nullish(),
	time_treatment_avg: count.nullish(),
	time_treatment_total: count.nullish(),
});
const userReply = z.looseObject({
	id: id.nullish(),
	username: text.nullish(),
	realname: text.nullish(),
	firstname: text.nullish(),
	middlename: text.nullish(),
	phone: text.nullish(),
	phone2: text.nullish(),
	mobile: text.nullish(),
	emails: z
		.array(
			z.looseObject({
				id: id.nullish(),
				email: text.nullish(),
				is_default: flag.nullish(),
				is_dynamic: flag.nullish(),
			}),
		)
		.nullish(),
	comment: text.nullish(),
	is_active: flag.nullish(),
	is_deleted: flag.nullish(),
	picture: text.nullish(),
	date_password_change: text.nullish(),
	location: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	authtype: count.nullish(),
	last_login: text.nullish(),
	default_profile: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	default_entity: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	date_sync: text.nullish(),
	title: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	category: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	registration_number: text.nullish(),
	begin_date: text.nullish(),
	end_date: text.nullish(),
	nickname: text.nullish(),
	substitution_start_date: text.nullish(),
	substitution_end_date: text.nullish(),
});
const heldItemReply = z.looseObject({
	_itemtype: text.nullish(),
	id: id.nullish(),
});
const groupReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	comment: text.nullish(),
	completename: text.nullish(),
	parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	level: count.nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	code: text.nullish(),
	ldap_field: text.nullish(),
	ldap_value: text.nullish(),
	ldap_group_dn: text.nullish(),
	maybe_requester: flag.nullish(),
	maybe_observer: flag.nullish(),
	maybe_assigned: flag.nullish(),
	maybe_assigned_task: flag.nullish(),
	maybe_notified: flag.nullish(),
	may_contain_items: flag.nullish(),
	may_contain_users: flag.nullish(),
	maybe_manager: flag.nullish(),
	recursive_membership: flag.nullish(),
	mfa_enforced: flag.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
});
const profileReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	comment: text.nullish(),
	is_default: flag.nullish(),
	helpdesk_hardware: count.nullish(),
	helpdesk_item_type: text.nullish(),
	managed_domainrecordtypes: text.nullish(),
	mfa_enforced: flag.nullish(),
});
const anyAssetReply = z.looseObject({
	_itemtype: text.nullish(),
	id: id.nullish(),
	name: text.nullish(),
	comment: text.nullish(),
	status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	entity: z
		.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			completename: text.nullish(),
		})
		.nullish(),
	is_recursive: flag.nullish(),
	manufacturer: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	user_tech: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	contact: text.nullish(),
	contact_num: text.nullish(),
	serial: text.nullish(),
	otherserial: text.nullish(),
	is_deleted: flag.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	group: z
		.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
		.nullish(),
	group_tech: z
		.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
		.nullish(),
});
const assetReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	comment: text.nullish(),
	status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	entity: z
		.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			completename: text.nullish(),
		})
		.nullish(),
	is_recursive: flag.nullish(),
	manufacturer: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	user_tech: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	contact: text.nullish(),
	contact_num: text.nullish(),
	serial: text.nullish(),
	otherserial: text.nullish(),
	is_deleted: flag.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	location: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	model: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	group: z
		.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
		.nullish(),
	group_tech: z
		.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
		.nullish(),
	uuid: text.nullish(),
	network: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	autoupdatesystem: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	is_template: flag.nullish(),
	template_name: text.nullish(),
	is_dynamic: flag.nullish(),
	ticket_tco: count.nullish(),
	last_inventory_update: text.nullish(),
	last_boot: text.nullish(),
	size: count.nullish(),
	has_microphone: flag.nullish(),
	has_speaker: flag.nullish(),
	has_subd: flag.nullish(),
	has_bnc: flag.nullish(),
	has_dvi: flag.nullish(),
	has_pivot: flag.nullish(),
	has_hdmi: flag.nullish(),
	has_displayport: flag.nullish(),
	is_global: flag.nullish(),
	ram: count.nullish(),
	sysdescr: text.nullish(),
	cpu: count.nullish(),
	snmp_credential: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	brand: text.nullish(),
	power_supply: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	number_line: text.nullish(),
	have_headset: flag.nullish(),
	have_hp: flag.nullish(),
	has_serial: flag.nullish(),
	has_parallel: flag.nullish(),
	has_usb: flag.nullish(),
	has_wifi: flag.nullish(),
	has_ethernet: flag.nullish(),
	environment: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	external_id: text.nullish(),
	is_helpdesk_visible: flag.nullish(),
});
const softwareInstallationReply = z.looseObject({
	id: id.nullish(),
	itemtype: text.nullish(),
	items_id: id.nullish(),
	softwareversion: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	date_install: text.nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_dynamic: flag.nullish(),
});
const volumeReply = z.looseObject({
	id: id.nullish(),
	itemtype: text.nullish(),
	items_id: id.nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	name: text.nullish(),
	device: text.nullish(),
	mount_point: text.nullish(),
	filesystem: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	total_size: count.nullish(),
	free_size: count.nullish(),
	is_deleted: flag.nullish(),
	is_dynamic: flag.nullish(),
	encryption_status: count.nullish(),
	encryption_tool: text.nullish(),
	encryption_algorithm: text.nullish(),
	encryption_type: text.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
});
const osinstallationReply = z.looseObject({
	id: id.nullish(),
	itemtype: text.nullish(),
	items_id: id.nullish(),
	operatingsystem: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	version: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	edition: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	servicepack: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	architecture: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	kernel_version: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	license_number: text.nullish(),
	licenseid: text.nullish(),
	company: text.nullish(),
	owner: text.nullish(),
	hostid: text.nullish(),
	date_install: text.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	is_deleted: flag.nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_recursive: flag.nullish(),
});
const antivirusReply = z.looseObject({
	id: id.nullish(),
	itemtype: text.nullish(),
	items_id: id.nullish(),
	name: text.nullish(),
	manufacturer: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	antivirus_version: text.nullish(),
	signature_version: text.nullish(),
	is_active: flag.nullish(),
	is_deleted: flag.nullish(),
	is_up_to_date: flag.nullish(),
	is_dynamic: flag.nullish(),
	date_expiration: text.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
});
const virtualMachineReply = z.looseObject({
	id: id.nullish(),
	itemtype: text.nullish(),
	items_id: id.nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	name: text.nullish(),
	state: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	system: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	uuid: text.nullish(),
	vcpu: count.nullish(),
	ram: count.nullish(),
	is_deleted: flag.nullish(),
	is_dynamic: flag.nullish(),
	comment: text.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
});
const componentItemReply = z.looseObject({
	id: id.nullish(),
	itemtype: text.nullish(),
	items_id: id.nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_recursive: flag.nullish(),
	serial: text.nullish(),
	otherserial: text.nullish(),
	location: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_deleted: flag.nullish(),
	is_dynamic: flag.nullish(),
	busID: text.nullish(),
	size: count.nullish(),
});
const linkedContractReply = z.looseObject({
	id: id.nullish(),
	contract: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	itemtype: text.nullish(),
	items_id: id.nullish(),
});
const softwareReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	comment: text.nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_recursive: flag.nullish(),
	location: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	category: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	manufacturer: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_helpdesk_visible: flag.nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	group: z
		.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
		.nullish(),
	user_tech: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	group_tech: z
		.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
		.nullish(),
	is_deleted: flag.nullish(),
	is_update: flag.nullish(),
	is_valid: flag.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	is_template: flag.nullish(),
	template_name: text.nullish(),
	ticket_tco: count.nullish(),
});
const softwareVersionReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	arch: text.nullish(),
	comment: text.nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_recursive: flag.nullish(),
	software: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	state: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	operating_system: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
});
const licenseReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	comment: text.nullish(),
	status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	location: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_recursive: flag.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	manufacturer: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	user_tech: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	group_tech: z
		.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
		.nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	group: z
		.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
		.nullish(),
	contact: text.nullish(),
	contact_num: text.nullish(),
	serial: text.nullish(),
	otherserial: text.nullish(),
	is_deleted: flag.nullish(),
	completename: text.nullish(),
	level: count.nullish(),
});
const contractReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	comment: text.nullish(),
	status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_deleted: flag.nullish(),
	costs: z.array(z.looseObject({ id: id.nullish() })).nullish(),
	number: text.nullish(),
	location: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	date_begin: text.nullish(),
	duration: count.nullish(),
	notice_period: count.nullish(),
	renewal_period: count.nullish(),
	invoice_period: count.nullish(),
	accounting_number: text.nullish(),
	week_begin_hour: text.nullish(),
	week_end_hour: text.nullish(),
	saturday_begin_hour: text.nullish(),
	saturday_end_hour: text.nullish(),
	sunday_begin_hour: text.nullish(),
	sunday_end_hour: text.nullish(),
	use_saturday: flag.nullish(),
	use_sunday: flag.nullish(),
	max_links_allowed: count.nullish(),
	alert: count.nullish(),
	renewal_type: count.nullish(),
	template_name: text.nullish(),
	is_template: flag.nullish(),
});
const supplierReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	comment: text.nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_deleted: flag.nullish(),
});
const budgetReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	comment: text.nullish(),
	location: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_deleted: flag.nullish(),
	value: count.nullish(),
	date_begin: text.nullish(),
	date_end: text.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
});
const domainReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	comment: text.nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	user_tech: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	group_tech: z
		.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
		.nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	group: z
		.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
		.nullish(),
	is_deleted: flag.nullish(),
	date_domain_creation: text.nullish(),
	date_expiration: text.nullish(),
	template_name: text.nullish(),
	is_template: flag.nullish(),
	is_active: flag.nullish(),
	is_recursive: flag.nullish(),
});
const documentReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	comment: text.nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	is_deleted: flag.nullish(),
	filename: text.nullish(),
	filepath: text.nullish(),
	download_url: text.nullish(),
	mime: text.nullish(),
	sha1sum: text.nullish(),
	category: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	link: text.nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	checksum_sha1: text.nullish(),
	is_import_denied: flag.nullish(),
	tag: text.nullish(),
});
const certificateReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	comment: text.nullish(),
	status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	entity: z
		.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			completename: text.nullish(),
		})
		.nullish(),
	is_recursive: flag.nullish(),
	manufacturer: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	user_tech: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	contact: text.nullish(),
	contact_num: text.nullish(),
	serial: text.nullish(),
	otherserial: text.nullish(),
	is_deleted: flag.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	location: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	group: z
		.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
		.nullish(),
	group_tech: z
		.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
		.nullish(),
	template_name: text.nullish(),
	is_template: flag.nullish(),
	dns_name: text.nullish(),
	dns_suffix: text.nullish(),
	is_selfsign: flag.nullish(),
	date_expiration: text.nullish(),
	command: text.nullish(),
	certificate_request: text.nullish(),
	certificate_item: text.nullish(),
});
const dropdownValueReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	completename: text.nullish(),
	is_active: flag.nullish(),
	parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_recursive: flag.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	comment: text.nullish(),
	content: text.nullish(),
});
const locationReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	completename: text.nullish(),
	code: text.nullish(),
	alias: text.nullish(),
	comment: text.nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_recursive: flag.nullish(),
	parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	level: count.nullish(),
	room: text.nullish(),
	building: text.nullish(),
	address: text.nullish(),
	town: text.nullish(),
	postcode: text.nullish(),
	state: text.nullish(),
	country: text.nullish(),
	latitude: text.nullish(),
	longitude: text.nullish(),
	altitude: text.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
});
const itilcategoryReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	completename: text.nullish(),
	level: count.nullish(),
	comment: text.nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_recursive: flag.nullish(),
	parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	group: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	code: text.nullish(),
	is_helpdesk_visible: flag.nullish(),
	ticket_incident_template: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	ticket_request_template: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	change_template: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	problem_template: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	is_incident_visible: flag.nullish(),
	is_request_visible: flag.nullish(),
	is_change_visible: flag.nullish(),
	is_problem_visible: flag.nullish(),
	knowbase_category: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
});
const projectReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	comment: text.nullish(),
	content: text.nullish(),
	code: text.nullish(),
	priority: count.nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	tasks: z
		.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				comment: text.nullish(),
				content: text.nullish(),
			}),
		)
		.nullish(),
	costs: z.array(z.looseObject({ id: id.nullish() })).nullish(),
	status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_recursive: flag.nullish(),
	parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	date: text.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	group: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	plan_start_date: text.nullish(),
	plan_end_date: text.nullish(),
	real_start_date: text.nullish(),
	real_end_date: text.nullish(),
	percent_done: count.nullish(),
	auto_percent_done: flag.nullish(),
	show_on_global_gantt: flag.nullish(),
	is_deleted: flag.nullish(),
	template_name: text.nullish(),
	is_template: flag.nullish(),
	tickets: z.array(z.looseObject({ id: id.nullish() })).nullish(),
	changes: z.array(z.looseObject({ id: id.nullish() })).nullish(),
	problems: z.array(z.looseObject({ id: id.nullish() })).nullish(),
	team: z
		.array(
			z.looseObject({
				id: id.nullish(),
				itemtype: text.nullish(),
				items_id: id.nullish(),
			}),
		)
		.nullish(),
});
const projectTaskReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	comment: text.nullish(),
	content: text.nullish(),
	project: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	parent_task: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_recursive: flag.nullish(),
	is_deleted: flag.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	plan_start_date: text.nullish(),
	plan_end_date: text.nullish(),
	real_start_date: text.nullish(),
	real_end_date: text.nullish(),
	planned_duration: count.nullish(),
	real_duration: count.nullish(),
	auto_status: flag.nullish(),
	type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	percent_done: count.nullish(),
	auto_percent_done: flag.nullish(),
	is_milestone: flag.nullish(),
	team: z
		.array(
			z.looseObject({
				id: id.nullish(),
				itemtype: text.nullish(),
				items_id: id.nullish(),
			}),
		)
		.nullish(),
});
const projectTeamMemberReply = z.looseObject({
	id: id.nullish(),
	project: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	itemtype: text.nullish(),
	items_id: id.nullish(),
});
const projectLinkReply = z.looseObject({
	id: id.nullish(),
	project: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	itemtype: text.nullish(),
	items_id: id.nullish(),
});
const articleReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	content: text.nullish(),
	categories: z
		.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
		.nullish(),
	is_faq: flag.nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_recursive: flag.nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	views: count.nullish(),
	show_in_service_catalog: flag.nullish(),
	description: text.nullish(),
	illustration: text.nullish(),
	is_pinned: flag.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
	date_begin: text.nullish(),
	date_end: text.nullish(),
	revisions: z
		.array(
			z.looseObject({
				id: id.nullish(),
				revision: count.nullish(),
				language: text.nullish(),
				date: text.nullish(),
			}),
		)
		.nullish(),
	translations: z
		.array(
			z.looseObject({
				id: id.nullish(),
				language: text.nullish(),
				name: text.nullish(),
			}),
		)
		.nullish(),
});
const articleCommentReply = z.looseObject({
	id: id.nullish(),
	kbarticle: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	language: text.nullish(),
	comment: text.nullish(),
	parent: z.looseObject({ id: id.nullish() }).nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
});
const articleRevisionReply = z.looseObject({
	id: id.nullish(),
	kbarticle: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	revision: count.nullish(),
	name: text.nullish(),
	content: text.nullish(),
	language: text.nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	date: text.nullish(),
});
const articleCategoryReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	completename: text.nullish(),
	comment: text.nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_recursive: flag.nullish(),
	parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	level: count.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
});
const noteReply = z.looseObject({
	id: id.nullish(),
	itemtype: text.nullish(),
	items_id: id.nullish(),
	user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	user_editor: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	content: text.nullish(),
	visible_from_ticket: flag.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
});
const slaReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	slm: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	is_recursive: flag.nullish(),
	type: count.nullish(),
	comment: text.nullish(),
	time: count.nullish(),
	time_unit: text.nullish(),
	use_ticket_calendar: flag.nullish(),
	calendar: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	end_of_working_day: flag.nullish(),
	date_creation: text.nullish(),
	date_mod: text.nullish(),
});

export const glpiEndpointInputSchemas = {
	'session.get': z.strictObject({}),
	'entities.list': z.strictObject({
		filter: filters(entityFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(entityFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'entities.get': z.strictObject({
		id: z
			.union([z.number().int().min(0), z.string().regex(/^(0|[1-9]\d{0,14})$/)])
			.describe('Id from entities.list. 0 is the root entity'),
	}),
	'tickets.list': z.strictObject({
		filter: filters(ticketFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment. status.id: 1 new, 2 assigned, 3 planned, 4 pending, 5 solved, 6 closed',
			),
		sort: sortable(ticketFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'tickets.create': z.strictObject({
		name: z.string().min(1).describe('Title'),
		content: z.string().min(1).describe('Description. HTML, or plain text'),
		category: ref
			.optional()
			.describe('Id of the category, from itilCategories.list'),
		location: ref
			.optional()
			.describe('Id of the location, from locations.list'),
		urgency: z
			.literal([1, 2, 3, 4, 5])
			.optional()
			.describe(
				'How urgent it is for the person who asked: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
			),
		impact: z
			.literal([1, 2, 3, 4, 5])
			.optional()
			.describe(
				'How many people or how much work it touches: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
			),
		priority: z
			.literal([1, 2, 3, 4, 5])
			.optional()
			.describe(
				'Left out, GLPI works it out from urgency and impact: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
			),
		status: z
			.literal([1, 2, 3, 4, 5, 6])
			.optional()
			.describe(
				'State: 1 new, 2 assigned, 3 planned, 4 pending, 5 solved, 6 closed',
			),
		date: clock.optional().describe('When it was opened. Left out, now'),
		resolution_date: clock
			.optional()
			.describe('Until when it should be solved'),
		type: z.literal([1, 2]).optional().describe('1 incident, 2 request'),
		request_type: ref
			.optional()
			.describe('Id of how it came in, from dropdowns.list with RequestType'),
		external_id: z.string().optional().describe('Number in another system'),
		sla_ttr: ref
			.optional()
			.describe('Id of the SLA with the time to resolve, from slas.list'),
		sla_tto: ref
			.optional()
			.describe('Id of the SLA with the time to own, from slas.list'),
		entity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Id of the entity it belongs to, from entities.list. 0 is the root entity. Left out, the default entity of the account',
			),
	}),
	'tickets.get': z.strictObject({ id: whole.describe('Id from tickets.list') }),
	'tickets.update': z
		.strictObject({
			id: whole.describe('Id from tickets.list'),
			name: z.string().min(1).optional().describe('Title'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe('Description. HTML, or plain text'),
			category: ref
				.nullable()
				.optional()
				.describe(
					'Id of the category, from itilCategories.list. null empties it',
				),
			location: ref
				.nullable()
				.optional()
				.describe('Id of the location, from locations.list. null empties it'),
			urgency: z
				.literal([1, 2, 3, 4, 5])
				.optional()
				.describe(
					'How urgent it is for the person who asked: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
				),
			impact: z
				.literal([1, 2, 3, 4, 5])
				.optional()
				.describe(
					'How many people or how much work it touches: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
				),
			priority: z
				.literal([1, 2, 3, 4, 5])
				.optional()
				.describe(
					'Left out, a new urgency or impact changes it too: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
				),
			status: z
				.literal([1, 2, 3, 4, 5, 6])
				.optional()
				.describe(
					'State: 1 new, 2 assigned, 3 planned, 4 pending, 5 solved, 6 closed',
				),
			date: clock.optional().describe('When it was opened'),
			resolution_date: clock
				.optional()
				.describe('Until when it should be solved'),
			type: z.literal([1, 2]).optional().describe('1 incident, 2 request'),
			request_type: ref
				.nullable()
				.optional()
				.describe(
					'Id of how it came in, from dropdowns.list with RequestType. null empties it',
				),
			external_id: z.string().optional().describe('Number in another system'),
			sla_ttr: ref
				.nullable()
				.optional()
				.describe(
					'Id of the SLA with the time to resolve, from slas.list. null empties it',
				),
			sla_tto: ref
				.nullable()
				.optional()
				.describe(
					'Id of the SLA with the time to own, from slas.list. null empties it',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'tickets.delete': z.strictObject({
		id: whole.describe('Id from tickets.list'),
	}),
	'changes.list': z.strictObject({
		filter: filters(changeFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment. status.id: 1 new, 9 evaluation, 10 approval, 7 accepted, 4 pending, 11 testing, 12 qualification, 5 applied, 8 review, 6 closed, 13 refused, 14 cancelled',
			),
		sort: sortable(changeFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'changes.create': z.strictObject({
		name: z.string().min(1).describe('Title'),
		content: z.string().min(1).describe('Description. HTML, or plain text'),
		category: ref
			.optional()
			.describe('Id of the category, from itilCategories.list'),
		location: ref
			.optional()
			.describe('Id of the location, from locations.list'),
		urgency: z
			.literal([1, 2, 3, 4, 5])
			.optional()
			.describe(
				'How urgent it is for the person who asked: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
			),
		impact: z
			.literal([1, 2, 3, 4, 5])
			.optional()
			.describe(
				'How many people or how much work it touches: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
			),
		priority: z
			.literal([1, 2, 3, 4, 5])
			.optional()
			.describe(
				'Left out, GLPI works it out from urgency and impact: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
			),
		status: z
			.literal([1, 9, 10, 7, 4, 11, 12, 5, 8, 6, 13, 14])
			.optional()
			.describe(
				'State: 1 new, 9 evaluation, 10 approval, 7 accepted, 4 pending, 11 testing, 12 qualification, 5 applied, 8 review, 6 closed, 13 refused, 14 cancelled',
			),
		date: clock.optional().describe('When it was opened. Left out, now'),
		resolution_date: clock
			.optional()
			.describe('Until when it should be solved'),
		entity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Id of the entity it belongs to, from entities.list. 0 is the root entity. Left out, the default entity of the account',
			),
	}),
	'changes.get': z.strictObject({ id: whole.describe('Id from changes.list') }),
	'changes.update': z
		.strictObject({
			id: whole.describe('Id from changes.list'),
			name: z.string().min(1).optional().describe('Title'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe('Description. HTML, or plain text'),
			category: ref
				.nullable()
				.optional()
				.describe(
					'Id of the category, from itilCategories.list. null empties it',
				),
			location: ref
				.nullable()
				.optional()
				.describe('Id of the location, from locations.list. null empties it'),
			urgency: z
				.literal([1, 2, 3, 4, 5])
				.optional()
				.describe(
					'How urgent it is for the person who asked: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
				),
			impact: z
				.literal([1, 2, 3, 4, 5])
				.optional()
				.describe(
					'How many people or how much work it touches: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
				),
			priority: z
				.literal([1, 2, 3, 4, 5])
				.optional()
				.describe(
					'A new urgency or impact does not change it: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
				),
			status: z
				.literal([1, 9, 10, 7, 4, 11, 12, 5, 8, 6, 13, 14])
				.optional()
				.describe(
					'State: 1 new, 9 evaluation, 10 approval, 7 accepted, 4 pending, 11 testing, 12 qualification, 5 applied, 8 review, 6 closed, 13 refused, 14 cancelled',
				),
			date: clock.optional().describe('When it was opened'),
			resolution_date: clock
				.optional()
				.describe('Until when it should be solved'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'changes.delete': z.strictObject({
		id: whole.describe('Id from changes.list'),
	}),
	'problems.list': z.strictObject({
		filter: filters(problemFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment. status.id: 1 new, 7 accepted, 2 assigned, 3 planned, 4 pending, 5 solved, 8 under observation, 6 closed',
			),
		sort: sortable(problemFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'problems.create': z.strictObject({
		name: z.string().min(1).describe('Title'),
		content: z.string().min(1).describe('Description. HTML, or plain text'),
		category: ref
			.optional()
			.describe('Id of the category, from itilCategories.list'),
		location: ref
			.optional()
			.describe('Id of the location, from locations.list'),
		urgency: z
			.literal([1, 2, 3, 4, 5])
			.optional()
			.describe(
				'How urgent it is for the person who asked: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
			),
		impact: z
			.literal([1, 2, 3, 4, 5])
			.optional()
			.describe(
				'How many people or how much work it touches: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
			),
		priority: z
			.literal([1, 2, 3, 4, 5])
			.optional()
			.describe(
				'Left out, GLPI works it out from urgency and impact: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
			),
		status: z
			.literal([1, 7, 2, 3, 4, 5, 8, 6])
			.optional()
			.describe(
				'State: 1 new, 7 accepted, 2 assigned, 3 planned, 4 pending, 5 solved, 8 under observation, 6 closed',
			),
		date: clock.optional().describe('When it was opened. Left out, now'),
		resolution_date: clock
			.optional()
			.describe('Until when it should be solved'),
		entity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Id of the entity it belongs to, from entities.list. 0 is the root entity. Left out, the default entity of the account',
			),
	}),
	'problems.get': z.strictObject({
		id: whole.describe('Id from problems.list'),
	}),
	'problems.update': z
		.strictObject({
			id: whole.describe('Id from problems.list'),
			name: z.string().min(1).optional().describe('Title'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe('Description. HTML, or plain text'),
			category: ref
				.nullable()
				.optional()
				.describe(
					'Id of the category, from itilCategories.list. null empties it',
				),
			location: ref
				.nullable()
				.optional()
				.describe('Id of the location, from locations.list. null empties it'),
			urgency: z
				.literal([1, 2, 3, 4, 5])
				.optional()
				.describe(
					'How urgent it is for the person who asked: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
				),
			impact: z
				.literal([1, 2, 3, 4, 5])
				.optional()
				.describe(
					'How many people or how much work it touches: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
				),
			priority: z
				.literal([1, 2, 3, 4, 5])
				.optional()
				.describe(
					'A new urgency or impact does not change it: 1 very low, 2 low, 3 medium, 4 high, 5 very high',
				),
			status: z
				.literal([1, 7, 2, 3, 4, 5, 8, 6])
				.optional()
				.describe(
					'State: 1 new, 7 accepted, 2 assigned, 3 planned, 4 pending, 5 solved, 8 under observation, 6 closed',
				),
			date: clock.optional().describe('When it was opened'),
			resolution_date: clock
				.optional()
				.describe('Until when it should be solved'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'problems.delete': z.strictObject({
		id: whole.describe('Id from problems.list'),
	}),
	'timeline.list': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
	}),
	'followups.list': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
	}),
	'followups.create': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
		content: z.string().min(1).describe('Text. HTML, or plain text'),
		is_private: z
			.boolean()
			.describe(
				'true shows it to technicians only, false also to the person who asked',
			),
	}),
	'followups.get': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
		id: whole.describe('Id from followups.list'),
	}),
	'followups.update': z
		.strictObject({
			itemtype: z
				.enum(['Ticket', 'Change', 'Problem'])
				.describe('Type of the record'),
			items_id: whole.describe('Id of the ticket, change or problem'),
			id: whole.describe('Id from followups.list'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe('Text. HTML, or plain text'),
			is_private: z
				.boolean()
				.optional()
				.describe(
					'true shows it to technicians only, false also to the person who asked',
				),
		})
		.refine(
			({ itemtype: _0, items_id: _1, id: _2, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'followups.delete': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
		id: whole.describe('Id from followups.list'),
	}),
	'ticketTasks.list': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
	}),
	'ticketTasks.create': z
		.strictObject({
			itemtype: z
				.enum(['Ticket', 'Change', 'Problem'])
				.describe('Type of the record'),
			items_id: whole.describe('Id of the ticket, change or problem'),
			content: z.string().min(1).describe('What is to do. HTML, or plain text'),
			is_private: z
				.boolean()
				.describe(
					'true shows it to technicians only, false also to the person who asked',
				),
			state: z
				.literal([0, 1, 2])
				.optional()
				.describe('0 information, 1 to do, 2 done'),
			user_tech: ref
				.optional()
				.describe('Id of the technician who does it, from users.list'),
			group_tech: ref
				.optional()
				.describe('Id of the group that does it, from groups.list'),
			category: ref
				.optional()
				.describe('Id of the category, from dropdowns.list with TaskCategory'),
			duration: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Time spent in seconds'),
			planned_begin: clock
				.optional()
				.describe('Planned start, for the calendar. Needs planned_end'),
			planned_end: clock
				.optional()
				.describe('Planned end. Needs planned_begin'),
		})
		.refine(
			(value) =>
				(value.planned_begin === undefined) ===
				(value.planned_end === undefined),
			'Give planned_begin and planned_end together',
		),
	'ticketTasks.get': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
		id: whole.describe('Id from ticketTasks.list'),
	}),
	'ticketTasks.update': z
		.strictObject({
			itemtype: z
				.enum(['Ticket', 'Change', 'Problem'])
				.describe('Type of the record'),
			items_id: whole.describe('Id of the ticket, change or problem'),
			id: whole.describe('Id from ticketTasks.list'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe('What is to do. HTML, or plain text'),
			is_private: z
				.boolean()
				.optional()
				.describe(
					'true shows it to technicians only, false also to the person who asked',
				),
			state: z
				.literal([0, 1, 2])
				.optional()
				.describe('0 information, 1 to do, 2 done'),
			user_tech: ref
				.nullable()
				.optional()
				.describe(
					'Id of the technician who does it, from users.list. null empties it',
				),
			group_tech: ref
				.nullable()
				.optional()
				.describe(
					'Id of the group that does it, from groups.list. null empties it',
				),
			category: ref
				.nullable()
				.optional()
				.describe(
					'Id of the category, from dropdowns.list with TaskCategory. null empties it',
				),
			duration: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Time spent in seconds'),
			planned_begin: clock
				.optional()
				.describe('Planned start, for the calendar. Needs planned_end'),
			planned_end: clock
				.optional()
				.describe('Planned end. Needs planned_begin'),
		})
		.refine(
			({ itemtype: _0, items_id: _1, id: _2, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				(value.planned_begin === undefined) ===
				(value.planned_end === undefined),
			'Give planned_begin and planned_end together',
		),
	'ticketTasks.delete': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
		id: whole.describe('Id from ticketTasks.list'),
	}),
	'solutions.list': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
	}),
	'solutions.create': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
		content: z.string().min(1).describe('What solved it. HTML, or plain text'),
		type: ref
			.optional()
			.describe('Id of the type, from dropdowns.list with SolutionType'),
	}),
	'solutions.get': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
		id: whole.describe('Id from solutions.list'),
	}),
	'solutions.update': z
		.strictObject({
			itemtype: z
				.enum(['Ticket', 'Change', 'Problem'])
				.describe('Type of the record'),
			items_id: whole.describe('Id of the ticket, change or problem'),
			id: whole.describe('Id from solutions.list'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe('What solved it. HTML, or plain text'),
			type: ref
				.nullable()
				.optional()
				.describe(
					'Id of the type, from dropdowns.list with SolutionType. null empties it',
				),
		})
		.refine(
			({ itemtype: _0, items_id: _1, id: _2, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'solutions.delete': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
		id: whole.describe('Id from solutions.list'),
	}),
	'approvals.list': z.strictObject({
		itemtype: z.enum(['Ticket', 'Change']).describe('Type of the record'),
		items_id: whole.describe('Id of the ticket or change'),
	}),
	'approvals.request': z.strictObject({
		itemtype: z.enum(['Ticket', 'Change']).describe('Type of the record'),
		items_id: whole.describe('Id of the ticket or change'),
		requested_approver_type: z.enum(['User', 'Group']).describe('Who is asked'),
		requested_approver_id: ref.describe(
			'Id of the person or group, from users.list or groups.list',
		),
		submission_comment: z
			.string()
			.min(1)
			.describe('What to approve. HTML, or plain text'),
	}),
	'approvals.get': z.strictObject({
		itemtype: z.enum(['Ticket', 'Change']).describe('Type of the record'),
		items_id: whole.describe('Id of the ticket or change'),
		id: whole.describe('Id from approvals.list'),
	}),
	'approvals.answer': z.strictObject({
		itemtype: z.enum(['Ticket', 'Change']).describe('Type of the record'),
		items_id: whole.describe('Id of the ticket or change'),
		id: whole.describe('Id from approvals.list'),
		decision: z.enum(['accept', 'refuse']).describe('Your answer'),
		approval_comment: z
			.string()
			.min(1)
			.optional()
			.describe('Why, which is best given with a refusal. HTML, or plain text'),
	}),
	'approvals.delete': z.strictObject({
		itemtype: z.enum(['Ticket', 'Change']).describe('Type of the record'),
		items_id: whole.describe('Id of the ticket or change'),
		id: whole.describe('Id from approvals.list'),
	}),
	'attachments.list': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
	}),
	'team.list': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
	}),
	'team.add': z
		.strictObject({
			itemtype: z
				.enum(['Ticket', 'Change', 'Problem'])
				.describe('Type of the record'),
			items_id: whole.describe('Id of the ticket, change or problem'),
			member_type: z
				.enum(['User', 'Group', 'Supplier'])
				.describe('What the member is. A supplier can only be assigned'),
			member_id: ref.describe('Id of the person, group or supplier'),
			role: z
				.enum(['assigned', 'requester', 'observer'])
				.describe(
					'requester asked for it, assigned works on it, observer follows it',
				),
		})
		.refine(
			(value) => value.member_type !== 'Supplier' || value.role === 'assigned',
			'A supplier can only be assigned',
		),
	'team.remove': z
		.strictObject({
			itemtype: z
				.enum(['Ticket', 'Change', 'Problem'])
				.describe('Type of the record'),
			items_id: whole.describe('Id of the ticket, change or problem'),
			member_type: z
				.enum(['User', 'Group', 'Supplier'])
				.describe('What the member is. A supplier can only be assigned'),
			member_id: ref.describe('Id of the person, group or supplier'),
			role: z
				.enum(['assigned', 'requester', 'observer'])
				.describe(
					'requester asked for it, assigned works on it, observer follows it',
				),
		})
		.refine(
			(value) => value.member_type !== 'Supplier' || value.role === 'assigned',
			'A supplier can only be assigned',
		),
	'costs.list': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'costs.create': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
		name: z.string().min(1).describe('Name'),
		cost_fixed: z
			.number()
			.min(0)
			.optional()
			.describe('Fixed cost, in the currency your GLPI is kept in'),
		cost_material: z.number().min(0).optional().describe('Cost of material'),
		cost_time: z
			.number()
			.min(0)
			.optional()
			.describe('Cost of one hour of work'),
		duration: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Work in seconds, for cost_time'),
		date_begin: z.iso.date().optional().describe('First day'),
		date_end: z.iso.date().optional().describe('Last day'),
		budget: ref.optional().describe('Id of the budget, from budgets.list'),
		comment: z.string().optional().describe('Comment'),
	}),
	'costs.get': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
		id: whole.describe('Id from costs.list'),
	}),
	'costs.update': z
		.strictObject({
			itemtype: z
				.enum(['Ticket', 'Change', 'Problem'])
				.describe('Type of the record'),
			items_id: whole.describe('Id of the ticket, change or problem'),
			id: whole.describe('Id from costs.list'),
			name: z.string().min(1).optional().describe('Name'),
			cost_fixed: z
				.number()
				.min(0)
				.optional()
				.describe('Fixed cost, in the currency your GLPI is kept in'),
			cost_material: z.number().min(0).optional().describe('Cost of material'),
			cost_time: z
				.number()
				.min(0)
				.optional()
				.describe('Cost of one hour of work'),
			duration: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Work in seconds, for cost_time'),
			date_begin: z.iso.date().optional().describe('First day'),
			date_end: z.iso.date().optional().describe('Last day'),
			budget: ref
				.nullable()
				.optional()
				.describe('Id of the budget, from budgets.list. null empties it'),
			comment: z.string().optional().describe('Comment'),
		})
		.refine(
			({ itemtype: _0, items_id: _1, id: _2, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'costs.delete': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
		id: whole.describe('Id from costs.list'),
	}),
	'linkedArticles.list': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'linkedArticles.link': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
		kbarticle: ref.describe('Id of the article, from articles.list'),
	}),
	'linkedArticles.unlink': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
		id: whole.describe('Id of the link, from linkedArticles.list'),
	}),
	'pendingReasons.get': z.strictObject({
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
	}),
	'stats.listReports': z.strictObject({}),
	'stats.getOverTime': z
		.strictObject({
			itemtype: z
				.enum(['Ticket', 'Change', 'Problem'])
				.describe('Type of the record'),
			date_start: z.iso
				.date()
				.optional()
				.describe('First day. Left out, a year before date_end'),
			date_end: z.iso.date().optional().describe('Last day. Left out, today'),
		})
		.refine(
			(value) =>
				value.date_start === undefined ||
				value.date_end === undefined ||
				value.date_start <= value.date_end,
			'date_start is after date_end',
		),
	'stats.groupByField': z
		.strictObject({
			itemtype: z
				.enum(['Ticket', 'Change', 'Problem'])
				.describe('Type of the record'),
			date_start: z.iso
				.date()
				.optional()
				.describe('First day. Left out, a year before date_end'),
			date_end: z.iso.date().optional().describe('Last day. Left out, today'),
			field: z
				.enum([
					'technician',
					'technician_followup',
					'groups_id_assign',
					'groups_tree_assign',
					'suppliers_id_assign',
					'user',
					'users_id_recipient',
					'group',
					'group_tree',
					'usertitles_id',
					'usercategories_id',
					'itilcategories_id',
					'itilcategories_tree',
					'urgency',
					'impact',
					'priority',
					'solutiontypes_id',
				])
				.describe('What to group by. stats.listReports explains the fields'),
		})
		.refine(
			(value) =>
				value.date_start === undefined ||
				value.date_end === undefined ||
				value.date_start <= value.date_end,
			'date_start is after date_end',
		),
	'stats.groupByAsset': z
		.strictObject({
			itemtype: z
				.enum(['Ticket', 'Change', 'Problem'])
				.describe('Type of the record'),
			date_start: z.iso
				.date()
				.optional()
				.describe('First day. Left out, a year before date_end'),
			date_end: z.iso.date().optional().describe('Last day. Left out, today'),
		})
		.refine(
			(value) =>
				value.date_start === undefined ||
				value.date_end === undefined ||
				value.date_start <= value.date_end,
			'date_start is after date_end',
		),
	'stats.groupByAssetField': z
		.strictObject({
			itemtype: z
				.enum(['Ticket', 'Change', 'Problem'])
				.describe('Type of the record'),
			date_start: z.iso
				.date()
				.optional()
				.describe('First day. Left out, a year before date_end'),
			date_end: z.iso.date().optional().describe('Last day. Left out, today'),
			field: z
				.enum([
					'ComputerType',
					'ComputerModel',
					'OperatingSystem',
					'Location',
					'DeviceBattery',
					'DeviceCamera',
					'DeviceCase',
					'DeviceControl',
					'DeviceDrive',
					'DeviceFirmware',
					'DeviceGeneric',
					'DeviceGraphicCard',
					'DeviceHardDrive',
					'DeviceMemory',
					'DeviceNetworkCard',
					'DevicePci',
					'DevicePowerSupply',
					'DeviceProcessor',
					'DeviceSensor',
					'DeviceSimcard',
					'DeviceSoundCard',
					'DeviceMotherboard',
				])
				.describe('What to group by. stats.listReports explains the fields'),
		})
		.refine(
			(value) =>
				value.date_start === undefined ||
				value.date_end === undefined ||
				value.date_start <= value.date_end,
			'date_start is after date_end',
		),
	'users.list': z.strictObject({
		filter: filters(userFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(userFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'users.create': z.strictObject({
		username: z.string().min(1).describe('Name for the sign-in'),
		realname: z.string().optional().describe('Last name'),
		firstname: z.string().optional().describe('First name'),
		nickname: z.string().max(50).optional().describe('Nickname'),
		phone: z.string().optional().describe('Phone number'),
		phone2: z.string().optional().describe('Second phone number'),
		mobile: z.string().optional().describe('Mobile number'),
		registration_number: z.string().optional().describe('Staff number'),
		location: ref
			.optional()
			.describe('Id of the location, from locations.list'),
		comment: z.string().optional().describe('Comment'),
	}),
	'users.get': z.strictObject({ id: whole.describe('Id from users.list') }),
	'users.update': z
		.strictObject({
			id: whole.describe('Id from users.list'),
			realname: z.string().optional().describe('Last name'),
			firstname: z.string().optional().describe('First name'),
			nickname: z.string().max(50).optional().describe('Nickname'),
			phone: z.string().optional().describe('Phone number'),
			phone2: z.string().optional().describe('Second phone number'),
			mobile: z.string().optional().describe('Mobile number'),
			registration_number: z.string().optional().describe('Staff number'),
			location: ref
				.nullable()
				.optional()
				.describe('Id of the location, from locations.list. null empties it'),
			comment: z.string().optional().describe('Comment'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'users.setActive': z.strictObject({
		id: whole.describe('Id from users.list'),
		is_active: z
			.boolean()
			.describe('false locks the account, true opens it again'),
	}),
	'users.delete': z.strictObject({ id: whole.describe('Id from users.list') }),
	'users.listUsedItems': z.strictObject({
		id: whole.describe('Id from users.list'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'users.listManagedItems': z.strictObject({
		id: whole.describe('Id from users.list'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'groups.list': z.strictObject({
		filter: filters(groupFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(groupFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'groups.get': z.strictObject({ id: whole.describe('Id from groups.list') }),
	'profiles.list': z.strictObject({
		filter: filters(profileFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(profileFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'assets.search': z.strictObject({
		filter: filters(commonAssetFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'assets.list': z.strictObject({
		itemtype: z
			.enum([
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
			])
			.describe('Type of the record'),
		filter: filters(assetFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(assetFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'assets.create': z
		.strictObject({
			itemtype: z
				.enum([
					'Computer',
					'Monitor',
					'NetworkEquipment',
					'Peripheral',
					'Phone',
					'Printer',
					'Appliance',
				])
				.describe('Type of the record'),
			name: z.string().min(1).describe('Name'),
			serial: z.string().optional().describe('Serial number'),
			otherserial: z.string().optional().describe('Inventory number'),
			status: ref
				.optional()
				.describe('Id of the status, from dropdowns.list with State'),
			location: ref
				.optional()
				.describe('Id of the location, from locations.list'),
			manufacturer: ref
				.optional()
				.describe(
					'Id of the manufacturer, from dropdowns.list with Manufacturer',
				),
			type: ref
				.optional()
				.describe(
					'Id of the type, from dropdowns.list with ComputerType, MonitorType and so on',
				),
			model: ref
				.optional()
				.describe(
					'Id of the model, from dropdowns.list with ComputerModel, MonitorModel and so on. An appliance has none',
				),
			user: ref
				.optional()
				.describe('Id of the person who uses it, from users.list'),
			user_tech: ref
				.optional()
				.describe('Id of the technician in charge, from users.list'),
			contact: z
				.string()
				.optional()
				.describe('Name of the person who uses it, as text'),
			contact_num: z
				.string()
				.optional()
				.describe('Phone number or other number of that person'),
			comment: z.string().optional().describe('Comment'),
			is_recursive: z
				.boolean()
				.optional()
				.describe('true shows it in the entities below too'),
			entity: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Id of the entity it belongs to, from entities.list. 0 is the root entity. Left out, the default entity of the account',
				),
		})
		.refine(
			(value) => value.itemtype !== 'Appliance' || value.model === undefined,
			'An appliance has no model',
		),
	'assets.get': z.strictObject({
		itemtype: z
			.enum([
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
			])
			.describe('Type of the record'),
		id: whole.describe('Id from assets.list'),
	}),
	'assets.update': z
		.strictObject({
			itemtype: z
				.enum([
					'Computer',
					'Monitor',
					'NetworkEquipment',
					'Peripheral',
					'Phone',
					'Printer',
					'Appliance',
				])
				.describe('Type of the record'),
			id: whole.describe('Id from assets.list'),
			name: z.string().optional().describe('Name'),
			serial: z.string().optional().describe('Serial number'),
			otherserial: z.string().optional().describe('Inventory number'),
			status: ref
				.nullable()
				.optional()
				.describe(
					'Id of the status, from dropdowns.list with State. null empties it',
				),
			location: ref
				.nullable()
				.optional()
				.describe('Id of the location, from locations.list. null empties it'),
			manufacturer: ref
				.nullable()
				.optional()
				.describe(
					'Id of the manufacturer, from dropdowns.list with Manufacturer. null empties it',
				),
			type: ref
				.nullable()
				.optional()
				.describe(
					'Id of the type, from dropdowns.list with ComputerType, MonitorType and so on. null empties it',
				),
			model: ref
				.nullable()
				.optional()
				.describe(
					'Id of the model, from dropdowns.list with ComputerModel, MonitorModel and so on. An appliance has none. null empties it',
				),
			user: ref
				.nullable()
				.optional()
				.describe(
					'Id of the person who uses it, from users.list. null empties it',
				),
			user_tech: ref
				.nullable()
				.optional()
				.describe(
					'Id of the technician in charge, from users.list. null empties it',
				),
			contact: z
				.string()
				.optional()
				.describe('Name of the person who uses it, as text'),
			contact_num: z
				.string()
				.optional()
				.describe('Phone number or other number of that person'),
			comment: z.string().optional().describe('Comment'),
		})
		.refine(
			({ itemtype: _0, id: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) => value.itemtype !== 'Appliance' || value.model === undefined,
			'An appliance has no model',
		),
	'assets.delete': z.strictObject({
		itemtype: z
			.enum([
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
			])
			.describe('Type of the record'),
		id: whole.describe('Id from assets.list'),
	}),
	'installations.list': z.strictObject({
		itemtype: z
			.enum([
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
			])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the asset'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'installations.add': z.strictObject({
		itemtype: z
			.enum([
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
			])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the asset'),
		softwareversion: ref.describe(
			'Id of the version, from softwareVersions.list',
		),
		date_install: z.iso.date().optional().describe('Day it was installed'),
	}),
	'installations.remove': z.strictObject({
		itemtype: z
			.enum([
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
			])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the asset'),
		id: whole.describe('Id of the entry, from installations.list'),
	}),
	'assetDetails.listVolumes': z.strictObject({
		itemtype: z
			.enum([
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
			])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the asset'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'assetDetails.listOperatingSystems': z.strictObject({
		itemtype: z
			.enum([
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
			])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the asset'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'assetDetails.listAntivirus': z.strictObject({
		itemtype: z
			.enum([
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
			])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the asset'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'assetDetails.listVirtualMachines': z.strictObject({
		itemtype: z
			.enum([
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
			])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the asset'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'assetDetails.listComponents': z.strictObject({
		itemtype: z
			.enum([
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
			])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the asset'),
		component: z
			.enum([
				'Battery',
				'Camera',
				'Case',
				'Controller',
				'Drive',
				'Firmware',
				'GenericDevice',
				'GraphicCard',
				'HardDrive',
				'Memory',
				'NetworkCard',
				'PCIDevice',
				'PowerSupply',
				'Processor',
				'Sensor',
				'SoundCard',
				'Systemboard',
			])
			.describe('Kind of part'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'financials.get': z.strictObject({
		itemtype: z
			.enum([
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
				'Software',
				'Certificate',
			])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the record'),
	}),
	'financials.create': z
		.strictObject({
			itemtype: z
				.enum([
					'Computer',
					'Monitor',
					'NetworkEquipment',
					'Peripheral',
					'Phone',
					'Printer',
					'Appliance',
					'Software',
					'Certificate',
				])
				.describe('Type of the record'),
			items_id: whole.describe('Id of the record'),
			value: z
				.number()
				.min(0)
				.optional()
				.describe('Price, in the currency your GLPI is kept in'),
			supplier: ref
				.optional()
				.describe('Id of the supplier, from suppliers.list'),
			budget: ref.optional().describe('Id of the budget, from budgets.list'),
			order_number: z.string().optional().describe('Order number'),
			delivery_number: z
				.string()
				.optional()
				.describe('Number of the delivery note'),
			invoice_number: z.string().optional().describe('Invoice number'),
			immo_number: z.string().optional().describe('Number in the asset ledger'),
			date_order: z.iso.date().optional().describe('Day it was ordered'),
			date_buy: z.iso.date().optional().describe('Day it was bought'),
			date_delivery: z.iso.date().optional().describe('Day it came'),
			date_use: z.iso.date().optional().describe('First day in use'),
			date_inventory: z.iso
				.date()
				.optional()
				.describe('Day of the last stocktaking'),
			date_decommission: z.iso
				.date()
				.optional()
				.describe('Day it was taken out of use'),
			date_warranty: z.iso
				.date()
				.optional()
				.describe('First day of the warranty'),
			warranty_duration: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('Warranty in months. -1 is for life'),
			warranty_info: z.string().optional().describe('About the warranty'),
			warranty_value: z
				.number()
				.min(0)
				.optional()
				.describe('Price of the warranty'),
			comment: z.string().optional().describe('Comment'),
		})
		.refine(
			({ itemtype: _0, items_id: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value',
		),
	'financials.update': z
		.strictObject({
			itemtype: z
				.enum([
					'Computer',
					'Monitor',
					'NetworkEquipment',
					'Peripheral',
					'Phone',
					'Printer',
					'Appliance',
					'Software',
					'Certificate',
				])
				.describe('Type of the record'),
			items_id: whole.describe('Id of the record'),
			value: z
				.number()
				.min(0)
				.optional()
				.describe('Price, in the currency your GLPI is kept in'),
			supplier: ref
				.nullable()
				.optional()
				.describe('Id of the supplier, from suppliers.list. null empties it'),
			budget: ref
				.nullable()
				.optional()
				.describe('Id of the budget, from budgets.list. null empties it'),
			order_number: z.string().optional().describe('Order number'),
			delivery_number: z
				.string()
				.optional()
				.describe('Number of the delivery note'),
			invoice_number: z.string().optional().describe('Invoice number'),
			immo_number: z.string().optional().describe('Number in the asset ledger'),
			date_order: z.iso.date().optional().describe('Day it was ordered'),
			date_buy: z.iso.date().optional().describe('Day it was bought'),
			date_delivery: z.iso.date().optional().describe('Day it came'),
			date_use: z.iso.date().optional().describe('First day in use'),
			date_inventory: z.iso
				.date()
				.optional()
				.describe('Day of the last stocktaking'),
			date_decommission: z.iso
				.date()
				.optional()
				.describe('Day it was taken out of use'),
			date_warranty: z.iso
				.date()
				.optional()
				.describe('First day of the warranty'),
			warranty_duration: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe('Warranty in months. -1 is for life'),
			warranty_info: z.string().optional().describe('About the warranty'),
			warranty_value: z
				.number()
				.min(0)
				.optional()
				.describe('Price of the warranty'),
			comment: z.string().optional().describe('Comment'),
		})
		.refine(
			({ itemtype: _0, items_id: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'financials.delete': z.strictObject({
		itemtype: z
			.enum([
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
				'Software',
				'Certificate',
			])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the record'),
	}),
	'assetContracts.list': z.strictObject({
		itemtype: z
			.enum([
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
				'Software',
				'Certificate',
			])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the record'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'assetContracts.link': z.strictObject({
		itemtype: z
			.enum([
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
				'Software',
				'Certificate',
			])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the record'),
		contract: ref.describe('Id of the contract, from contracts.list'),
	}),
	'assetContracts.unlink': z.strictObject({
		itemtype: z
			.enum([
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
				'Software',
				'Certificate',
			])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the record'),
		id: whole.describe('Id of the link, from assetContracts.list'),
	}),
	'software.list': z.strictObject({
		filter: filters(softwareFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(softwareFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'software.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		manufacturer: ref
			.optional()
			.describe(
				'Id of the manufacturer, from dropdowns.list with Manufacturer',
			),
		location: ref
			.optional()
			.describe('Id of the location, from locations.list'),
		user: ref
			.optional()
			.describe('Id of the person who uses it, from users.list'),
		user_tech: ref
			.optional()
			.describe('Id of the technician in charge, from users.list'),
		comment: z.string().optional().describe('Comment'),
		is_recursive: z
			.boolean()
			.optional()
			.describe('true shows it in the entities below too'),
		entity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Id of the entity it belongs to, from entities.list. 0 is the root entity. Left out, the default entity of the account',
			),
	}),
	'software.get': z.strictObject({
		id: whole.describe('Id from software.list'),
	}),
	'software.update': z
		.strictObject({
			id: whole.describe('Id from software.list'),
			name: z.string().min(1).optional().describe('Name'),
			manufacturer: ref
				.nullable()
				.optional()
				.describe(
					'Id of the manufacturer, from dropdowns.list with Manufacturer. null empties it',
				),
			location: ref
				.nullable()
				.optional()
				.describe('Id of the location, from locations.list. null empties it'),
			user: ref
				.nullable()
				.optional()
				.describe(
					'Id of the person who uses it, from users.list. null empties it',
				),
			user_tech: ref
				.nullable()
				.optional()
				.describe(
					'Id of the technician in charge, from users.list. null empties it',
				),
			comment: z.string().optional().describe('Comment'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'software.delete': z.strictObject({
		id: whole.describe('Id from software.list'),
	}),
	'softwareVersions.list': z.strictObject({
		software_id: whole.describe('Id of the software title, from software.list'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'softwareVersions.create': z.strictObject({
		software_id: whole.describe('Id of the software title, from software.list'),
		name: z.string().min(1).describe('Name'),
		arch: z.string().optional().describe('Architecture'),
		state: ref
			.optional()
			.describe('Id of the status, from dropdowns.list with State'),
		comment: z.string().optional().describe('Comment'),
	}),
	'softwareVersions.update': z
		.strictObject({
			software_id: whole.describe(
				'Id of the software title, from software.list',
			),
			id: whole.describe('Id from softwareVersions.list'),
			name: z.string().min(1).optional().describe('Name'),
			arch: z.string().optional().describe('Architecture'),
			state: ref
				.nullable()
				.optional()
				.describe(
					'Id of the status, from dropdowns.list with State. null empties it',
				),
			comment: z.string().optional().describe('Comment'),
		})
		.refine(
			({ software_id: _0, id: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'softwareVersions.delete': z.strictObject({
		software_id: whole.describe('Id of the software title, from software.list'),
		id: whole.describe('Id from softwareVersions.list'),
	}),
	'licenses.list': z.strictObject({
		filter: filters(licenseFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(licenseFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'licenses.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		type: ref
			.optional()
			.describe('Id of the type, from dropdowns.list with LicenseType'),
		serial: z.string().optional().describe('Serial number'),
		otherserial: z.string().optional().describe('Inventory number'),
		status: ref
			.optional()
			.describe('Id of the status, from dropdowns.list with State'),
		location: ref
			.optional()
			.describe('Id of the location, from locations.list'),
		manufacturer: ref
			.optional()
			.describe(
				'Id of the manufacturer, from dropdowns.list with Manufacturer',
			),
		user: ref
			.optional()
			.describe('Id of the person who uses it, from users.list'),
		user_tech: ref
			.optional()
			.describe('Id of the technician in charge, from users.list'),
		contact: z
			.string()
			.optional()
			.describe('Name of the person who uses it, as text'),
		contact_num: z
			.string()
			.optional()
			.describe('Phone number or other number of that person'),
		comment: z.string().optional().describe('Comment'),
		entity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Id of the entity it belongs to, from entities.list. 0 is the root entity. Left out, the default entity of the account',
			),
	}),
	'licenses.get': z.strictObject({
		id: whole.describe('Id from licenses.list'),
	}),
	'licenses.update': z
		.strictObject({
			id: whole.describe('Id from licenses.list'),
			name: z.string().min(1).optional().describe('Name'),
			type: ref
				.nullable()
				.optional()
				.describe(
					'Id of the type, from dropdowns.list with LicenseType. null empties it',
				),
			serial: z.string().optional().describe('Serial number'),
			otherserial: z.string().optional().describe('Inventory number'),
			status: ref
				.nullable()
				.optional()
				.describe(
					'Id of the status, from dropdowns.list with State. null empties it',
				),
			location: ref
				.nullable()
				.optional()
				.describe('Id of the location, from locations.list. null empties it'),
			manufacturer: ref
				.nullable()
				.optional()
				.describe(
					'Id of the manufacturer, from dropdowns.list with Manufacturer. null empties it',
				),
			user: ref
				.nullable()
				.optional()
				.describe(
					'Id of the person who uses it, from users.list. null empties it',
				),
			user_tech: ref
				.nullable()
				.optional()
				.describe(
					'Id of the technician in charge, from users.list. null empties it',
				),
			contact: z
				.string()
				.optional()
				.describe('Name of the person who uses it, as text'),
			contact_num: z
				.string()
				.optional()
				.describe('Phone number or other number of that person'),
			comment: z.string().optional().describe('Comment'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'licenses.delete': z.strictObject({
		id: whole.describe('Id from licenses.list'),
	}),
	'contracts.list': z.strictObject({
		filter: filters(contractFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(contractFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'contracts.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		number: z.string().optional().describe('Number of the contract'),
		type: ref
			.optional()
			.describe('Id of the type, from dropdowns.list with ContractType'),
		status: ref
			.optional()
			.describe('Id of the status, from dropdowns.list with State'),
		location: ref
			.optional()
			.describe('Id of the location, from locations.list'),
		date_begin: z.iso.date().optional().describe('First day'),
		duration: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How long it runs, in months'),
		notice_period: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Notice period in months'),
		renewal_period: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Length of a renewal in months'),
		invoice_period: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Time between two invoices in months'),
		renewal_type: z
			.literal([0, 1, 2])
			.optional()
			.describe('0 does not renew, 1 renews by itself, 2 is renewed by hand'),
		accounting_number: z.string().optional().describe('Account in the books'),
		comment: z.string().optional().describe('Comment'),
		entity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Id of the entity it belongs to, from entities.list. 0 is the root entity. Left out, the default entity of the account',
			),
	}),
	'contracts.get': z.strictObject({
		id: whole.describe('Id from contracts.list'),
	}),
	'contracts.update': z
		.strictObject({
			id: whole.describe('Id from contracts.list'),
			name: z.string().min(1).optional().describe('Name'),
			number: z.string().optional().describe('Number of the contract'),
			type: ref
				.nullable()
				.optional()
				.describe(
					'Id of the type, from dropdowns.list with ContractType. null empties it',
				),
			status: ref
				.nullable()
				.optional()
				.describe(
					'Id of the status, from dropdowns.list with State. null empties it',
				),
			location: ref
				.nullable()
				.optional()
				.describe('Id of the location, from locations.list. null empties it'),
			date_begin: z.iso.date().optional().describe('First day'),
			duration: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How long it runs, in months'),
			notice_period: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Notice period in months'),
			renewal_period: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Length of a renewal in months'),
			invoice_period: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Time between two invoices in months'),
			renewal_type: z
				.literal([0, 1, 2])
				.optional()
				.describe('0 does not renew, 1 renews by itself, 2 is renewed by hand'),
			accounting_number: z.string().optional().describe('Account in the books'),
			comment: z.string().optional().describe('Comment'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'contracts.delete': z.strictObject({
		id: whole.describe('Id from contracts.list'),
	}),
	'suppliers.list': z.strictObject({
		filter: filters(supplierFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(supplierFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'suppliers.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		type: ref
			.optional()
			.describe('Id of the type, from dropdowns.list with SupplierType'),
		comment: z.string().optional().describe('Comment'),
		entity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Id of the entity it belongs to, from entities.list. 0 is the root entity. Left out, the default entity of the account',
			),
	}),
	'suppliers.get': z.strictObject({
		id: whole.describe('Id from suppliers.list'),
	}),
	'suppliers.update': z
		.strictObject({
			id: whole.describe('Id from suppliers.list'),
			name: z.string().min(1).optional().describe('Name'),
			type: ref
				.nullable()
				.optional()
				.describe(
					'Id of the type, from dropdowns.list with SupplierType. null empties it',
				),
			comment: z.string().optional().describe('Comment'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'suppliers.delete': z.strictObject({
		id: whole.describe('Id from suppliers.list'),
	}),
	'budgets.list': z.strictObject({
		filter: filters(budgetFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(budgetFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'budgets.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		value: z
			.number()
			.min(0)
			.optional()
			.describe('Amount, in the currency your GLPI is kept in'),
		date_begin: z.iso.date().optional().describe('First day'),
		date_end: z.iso.date().optional().describe('Last day'),
		type: ref
			.optional()
			.describe('Id of the type, from dropdowns.list with BudgetType'),
		location: ref
			.optional()
			.describe('Id of the location, from locations.list'),
		comment: z.string().optional().describe('Comment'),
		entity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Id of the entity it belongs to, from entities.list. 0 is the root entity. Left out, the default entity of the account',
			),
	}),
	'budgets.get': z.strictObject({ id: whole.describe('Id from budgets.list') }),
	'budgets.update': z
		.strictObject({
			id: whole.describe('Id from budgets.list'),
			name: z.string().min(1).optional().describe('Name'),
			value: z
				.number()
				.min(0)
				.optional()
				.describe('Amount, in the currency your GLPI is kept in'),
			date_begin: z.iso.date().optional().describe('First day'),
			date_end: z.iso.date().optional().describe('Last day'),
			type: ref
				.nullable()
				.optional()
				.describe(
					'Id of the type, from dropdowns.list with BudgetType. null empties it',
				),
			location: ref
				.nullable()
				.optional()
				.describe('Id of the location, from locations.list. null empties it'),
			comment: z.string().optional().describe('Comment'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'budgets.delete': z.strictObject({
		id: whole.describe('Id from budgets.list'),
	}),
	'domains.list': z.strictObject({
		filter: filters(domainFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(domainFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'domains.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		type: ref
			.optional()
			.describe('Id of the type, from dropdowns.list with DomainType'),
		date_domain_creation: z.iso
			.date()
			.optional()
			.describe('Day it was registered'),
		date_expiration: z.iso.date().optional().describe('Day it runs out'),
		is_active: z.boolean().optional().describe('true if it is in use'),
		user: ref
			.optional()
			.describe('Id of the person who uses it, from users.list'),
		user_tech: ref
			.optional()
			.describe('Id of the technician in charge, from users.list'),
		comment: z.string().optional().describe('Comment'),
		is_recursive: z
			.boolean()
			.optional()
			.describe('true shows it in the entities below too'),
		entity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Id of the entity it belongs to, from entities.list. 0 is the root entity. Left out, the default entity of the account',
			),
	}),
	'domains.get': z.strictObject({ id: whole.describe('Id from domains.list') }),
	'domains.update': z
		.strictObject({
			id: whole.describe('Id from domains.list'),
			name: z.string().min(1).optional().describe('Name'),
			type: ref
				.nullable()
				.optional()
				.describe(
					'Id of the type, from dropdowns.list with DomainType. null empties it',
				),
			date_domain_creation: z.iso
				.date()
				.optional()
				.describe('Day it was registered'),
			date_expiration: z.iso.date().optional().describe('Day it runs out'),
			is_active: z.boolean().optional().describe('true if it is in use'),
			user: ref
				.nullable()
				.optional()
				.describe(
					'Id of the person who uses it, from users.list. null empties it',
				),
			user_tech: ref
				.nullable()
				.optional()
				.describe(
					'Id of the technician in charge, from users.list. null empties it',
				),
			comment: z.string().optional().describe('Comment'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'domains.delete': z.strictObject({
		id: whole.describe('Id from domains.list'),
	}),
	'documents.list': z.strictObject({
		filter: filters(documentFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(documentFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'documents.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		link: z
			.url({ protocol: /^https?$/ })
			.max(255)
			.describe('Address of the document'),
		category: ref
			.optional()
			.describe(
				'Id of the category, from dropdowns.list with DocumentCategory',
			),
		comment: z.string().optional().describe('Comment'),
		entity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Id of the entity it belongs to, from entities.list. 0 is the root entity. Left out, the default entity of the account',
			),
	}),
	'documents.get': z.strictObject({
		id: whole.describe('Id from documents.list'),
	}),
	'documents.update': z
		.strictObject({
			id: whole.describe('Id from documents.list'),
			name: z.string().min(1).optional().describe('Name'),
			link: z
				.url({ protocol: /^https?$/ })
				.max(255)
				.optional()
				.describe('Address of the document'),
			category: ref
				.nullable()
				.optional()
				.describe(
					'Id of the category, from dropdowns.list with DocumentCategory. null empties it',
				),
			comment: z.string().optional().describe('Comment'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'documents.delete': z.strictObject({
		id: whole.describe('Id from documents.list'),
	}),
	'certificates.list': z.strictObject({
		filter: filters(certificateFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(certificateFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'certificates.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		type: ref
			.optional()
			.describe('Id of the type, from dropdowns.list with CertificateType'),
		date_expiration: z.iso.date().optional().describe('Last day it is valid'),
		dns_name: z.string().optional().describe('Name in the DNS'),
		dns_suffix: z.string().optional().describe('Domain in the DNS'),
		is_selfsign: z.boolean().optional().describe('true if it is self-signed'),
		serial: z.string().optional().describe('Serial number'),
		otherserial: z.string().optional().describe('Inventory number'),
		status: ref
			.optional()
			.describe('Id of the status, from dropdowns.list with State'),
		location: ref
			.optional()
			.describe('Id of the location, from locations.list'),
		manufacturer: ref
			.optional()
			.describe(
				'Id of the manufacturer, from dropdowns.list with Manufacturer',
			),
		user: ref
			.optional()
			.describe('Id of the person who uses it, from users.list'),
		user_tech: ref
			.optional()
			.describe('Id of the technician in charge, from users.list'),
		contact: z
			.string()
			.optional()
			.describe('Name of the person who uses it, as text'),
		contact_num: z
			.string()
			.optional()
			.describe('Phone number or other number of that person'),
		comment: z.string().optional().describe('Comment'),
		is_recursive: z
			.boolean()
			.optional()
			.describe('true shows it in the entities below too'),
		entity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Id of the entity it belongs to, from entities.list. 0 is the root entity. Left out, the default entity of the account',
			),
	}),
	'certificates.get': z.strictObject({
		id: whole.describe('Id from certificates.list'),
	}),
	'certificates.update': z
		.strictObject({
			id: whole.describe('Id from certificates.list'),
			name: z.string().min(1).optional().describe('Name'),
			type: ref
				.nullable()
				.optional()
				.describe(
					'Id of the type, from dropdowns.list with CertificateType. null empties it',
				),
			date_expiration: z.iso.date().optional().describe('Last day it is valid'),
			dns_name: z.string().optional().describe('Name in the DNS'),
			dns_suffix: z.string().optional().describe('Domain in the DNS'),
			is_selfsign: z.boolean().optional().describe('true if it is self-signed'),
			serial: z.string().optional().describe('Serial number'),
			otherserial: z.string().optional().describe('Inventory number'),
			status: ref
				.nullable()
				.optional()
				.describe(
					'Id of the status, from dropdowns.list with State. null empties it',
				),
			location: ref
				.nullable()
				.optional()
				.describe('Id of the location, from locations.list. null empties it'),
			manufacturer: ref
				.nullable()
				.optional()
				.describe(
					'Id of the manufacturer, from dropdowns.list with Manufacturer. null empties it',
				),
			user: ref
				.nullable()
				.optional()
				.describe(
					'Id of the person who uses it, from users.list. null empties it',
				),
			user_tech: ref
				.nullable()
				.optional()
				.describe(
					'Id of the technician in charge, from users.list. null empties it',
				),
			contact: z
				.string()
				.optional()
				.describe('Name of the person who uses it, as text'),
			contact_num: z
				.string()
				.optional()
				.describe('Phone number or other number of that person'),
			comment: z.string().optional().describe('Comment'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'certificates.delete': z.strictObject({
		id: whole.describe('Id from certificates.list'),
	}),
	'documents.download': z.strictObject({
		id: whole.describe('Id from documents.list'),
	}),
	'dropdowns.list': z.strictObject({
		itemtype: z
			.enum([
				'State',
				'Manufacturer',
				'RequestType',
				'TaskCategory',
				'SolutionType',
				'DocumentCategory',
				'BusinessCriticity',
				'Network',
				'ComputerType',
				'ComputerModel',
				'MonitorType',
				'MonitorModel',
				'NetworkEquipmentType',
				'NetworkEquipmentModel',
				'PeripheralType',
				'PeripheralModel',
				'PhoneType',
				'PhoneModel',
				'PrinterType',
				'PrinterModel',
				'ApplianceType',
				'ApplianceEnvironment',
				'CertificateType',
				'ContractType',
				'DomainType',
				'LicenseType',
				'SupplierType',
				'BudgetType',
				'ProjectType',
				'ProjectTaskType',
				'FollowupTemplate',
				'TaskTemplate',
				'SolutionTemplate',
			])
			.describe('Which list'),
		filter: filters(dropdownValueFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(dropdownValueFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'dropdowns.create': z
		.strictObject({
			itemtype: z
				.enum([
					'State',
					'Manufacturer',
					'RequestType',
					'TaskCategory',
					'SolutionType',
					'DocumentCategory',
					'BusinessCriticity',
					'Network',
					'ComputerType',
					'ComputerModel',
					'MonitorType',
					'MonitorModel',
					'NetworkEquipmentType',
					'NetworkEquipmentModel',
					'PeripheralType',
					'PeripheralModel',
					'PhoneType',
					'PhoneModel',
					'PrinterType',
					'PrinterModel',
					'ApplianceType',
					'ApplianceEnvironment',
					'CertificateType',
					'ContractType',
					'DomainType',
					'LicenseType',
					'SupplierType',
					'BudgetType',
					'ProjectType',
					'ProjectTaskType',
					'FollowupTemplate',
					'TaskTemplate',
					'SolutionTemplate',
				])
				.describe('Which list'),
			name: z.string().min(1).describe('Name'),
			comment: z
				.string()
				.optional()
				.describe('Comment. A TaskCategory has none'),
		})
		.refine(
			(value) =>
				value.itemtype !== 'TaskCategory' || value.comment === undefined,
			'A TaskCategory has no comment',
		),
	'dropdowns.get': z.strictObject({
		itemtype: z
			.enum([
				'State',
				'Manufacturer',
				'RequestType',
				'TaskCategory',
				'SolutionType',
				'DocumentCategory',
				'BusinessCriticity',
				'Network',
				'ComputerType',
				'ComputerModel',
				'MonitorType',
				'MonitorModel',
				'NetworkEquipmentType',
				'NetworkEquipmentModel',
				'PeripheralType',
				'PeripheralModel',
				'PhoneType',
				'PhoneModel',
				'PrinterType',
				'PrinterModel',
				'ApplianceType',
				'ApplianceEnvironment',
				'CertificateType',
				'ContractType',
				'DomainType',
				'LicenseType',
				'SupplierType',
				'BudgetType',
				'ProjectType',
				'ProjectTaskType',
				'FollowupTemplate',
				'TaskTemplate',
				'SolutionTemplate',
			])
			.describe('Which list'),
		id: whole.describe('Id from dropdowns.list'),
	}),
	'dropdowns.update': z
		.strictObject({
			itemtype: z
				.enum([
					'State',
					'Manufacturer',
					'RequestType',
					'TaskCategory',
					'SolutionType',
					'DocumentCategory',
					'BusinessCriticity',
					'Network',
					'ComputerType',
					'ComputerModel',
					'MonitorType',
					'MonitorModel',
					'NetworkEquipmentType',
					'NetworkEquipmentModel',
					'PeripheralType',
					'PeripheralModel',
					'PhoneType',
					'PhoneModel',
					'PrinterType',
					'PrinterModel',
					'ApplianceType',
					'ApplianceEnvironment',
					'CertificateType',
					'ContractType',
					'DomainType',
					'LicenseType',
					'SupplierType',
					'BudgetType',
					'ProjectType',
					'ProjectTaskType',
					'FollowupTemplate',
					'TaskTemplate',
					'SolutionTemplate',
				])
				.describe('Which list'),
			id: whole.describe('Id from dropdowns.list'),
			name: z.string().min(1).optional().describe('Name'),
			comment: z
				.string()
				.optional()
				.describe('Comment. A TaskCategory has none'),
		})
		.refine(
			({ itemtype: _0, id: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.itemtype !== 'TaskCategory' || value.comment === undefined,
			'A TaskCategory has no comment',
		),
	'dropdowns.delete': z.strictObject({
		itemtype: z
			.enum([
				'State',
				'Manufacturer',
				'RequestType',
				'TaskCategory',
				'SolutionType',
				'DocumentCategory',
				'BusinessCriticity',
				'Network',
				'ComputerType',
				'ComputerModel',
				'MonitorType',
				'MonitorModel',
				'NetworkEquipmentType',
				'NetworkEquipmentModel',
				'PeripheralType',
				'PeripheralModel',
				'PhoneType',
				'PhoneModel',
				'PrinterType',
				'PrinterModel',
				'ApplianceType',
				'ApplianceEnvironment',
				'CertificateType',
				'ContractType',
				'DomainType',
				'LicenseType',
				'SupplierType',
				'BudgetType',
				'ProjectType',
				'ProjectTaskType',
				'FollowupTemplate',
				'TaskTemplate',
				'SolutionTemplate',
			])
			.describe('Which list'),
		id: whole.describe('Id from dropdowns.list'),
	}),
	'locations.list': z.strictObject({
		filter: filters(locationFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(locationFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'locations.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		code: z.string().optional().describe('Short code'),
		alias: z.string().optional().describe('Other name'),
		parent: ref.optional().describe('Id of the location it is part of'),
		building: z.string().optional().describe('Building'),
		room: z.string().optional().describe('Room'),
		address: z.string().optional().describe('Street and number'),
		postcode: z.string().optional().describe('Postcode'),
		town: z.string().optional().describe('Town'),
		state: z.string().optional().describe('State or region'),
		country: z.string().optional().describe('Country'),
		comment: z.string().optional().describe('Comment'),
		is_recursive: z
			.boolean()
			.optional()
			.describe('true shows it in the entities below too'),
		entity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Id of the entity it belongs to, from entities.list. 0 is the root entity. Left out, the default entity of the account',
			),
	}),
	'locations.get': z.strictObject({
		id: whole.describe('Id from locations.list'),
	}),
	'locations.update': z
		.strictObject({
			id: whole.describe('Id from locations.list'),
			name: z.string().min(1).optional().describe('Name'),
			code: z.string().optional().describe('Short code'),
			alias: z.string().optional().describe('Other name'),
			parent: ref
				.nullable()
				.optional()
				.describe('Id of the location it is part of. null empties it'),
			building: z.string().optional().describe('Building'),
			room: z.string().optional().describe('Room'),
			address: z.string().optional().describe('Street and number'),
			postcode: z.string().optional().describe('Postcode'),
			town: z.string().optional().describe('Town'),
			state: z.string().optional().describe('State or region'),
			country: z.string().optional().describe('Country'),
			comment: z.string().optional().describe('Comment'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'locations.delete': z.strictObject({
		id: whole.describe('Id from locations.list'),
	}),
	'itilCategories.list': z.strictObject({
		filter: filters(iTILCategoryFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(iTILCategoryFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'itilCategories.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		code: z.string().optional().describe('Short code'),
		parent: ref.optional().describe('Id of the category it is under'),
		comment: z.string().optional().describe('Comment'),
		is_recursive: z
			.boolean()
			.optional()
			.describe('true shows it in the entities below too'),
		entity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Id of the entity it belongs to, from entities.list. 0 is the root entity. Left out, the default entity of the account',
			),
	}),
	'itilCategories.get': z.strictObject({
		id: whole.describe('Id from itilCategories.list'),
	}),
	'itilCategories.update': z
		.strictObject({
			id: whole.describe('Id from itilCategories.list'),
			name: z.string().min(1).optional().describe('Name'),
			code: z.string().optional().describe('Short code'),
			parent: ref
				.nullable()
				.optional()
				.describe('Id of the category it is under. null empties it'),
			comment: z.string().optional().describe('Comment'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'itilCategories.setAssignee': z
		.strictObject({
			id: whole.describe('Id from itilCategories.list'),
			user: ref
				.nullable()
				.optional()
				.describe(
					'Id of the technician who gets its tickets, from users.list. null empties it',
				),
			group: ref
				.nullable()
				.optional()
				.describe(
					'Id of the group that gets its tickets, from groups.list. null empties it',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'itilCategories.delete': z.strictObject({
		id: whole.describe('Id from itilCategories.list'),
	}),
	'projects.list': z.strictObject({
		filter: filters(projectFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(projectFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'projects.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		code: z.string().optional().describe('Short code'),
		content: z
			.string()
			.min(1)
			.optional()
			.describe('Description. HTML, or plain text'),
		comment: z.string().optional().describe('Comment'),
		priority: z
			.literal([1, 2, 3, 4, 5, 6])
			.optional()
			.describe('1 very low, 2 low, 3 medium, 4 high, 5 very high, 6 major'),
		status: ref
			.optional()
			.describe('Id of the project state, as other projects show it'),
		type: ref
			.optional()
			.describe('Id of the type, from dropdowns.list with ProjectType'),
		parent: ref.optional().describe('Id of the project it is part of'),
		user: ref.optional().describe('Id of the manager, from users.list'),
		group: ref
			.optional()
			.describe('Id of the group in charge, from groups.list'),
		plan_start_date: clock.optional().describe('Planned start'),
		plan_end_date: clock.optional().describe('Planned end'),
		real_start_date: clock.optional().describe('Real start'),
		real_end_date: clock.optional().describe('Real end'),
		percent_done: z
			.number()
			.int()
			.min(0)
			.max(100)
			.optional()
			.describe('How much is done, in percent'),
		is_recursive: z
			.boolean()
			.optional()
			.describe('true shows it in the entities below too'),
		entity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Id of the entity it belongs to, from entities.list. 0 is the root entity. Left out, the default entity of the account',
			),
	}),
	'projects.get': z.strictObject({
		id: whole.describe('Id from projects.list'),
	}),
	'projects.update': z
		.strictObject({
			id: whole.describe('Id from projects.list'),
			name: z.string().min(1).optional().describe('Name'),
			code: z.string().optional().describe('Short code'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe('Description. HTML, or plain text'),
			comment: z.string().optional().describe('Comment'),
			priority: z
				.literal([1, 2, 3, 4, 5, 6])
				.optional()
				.describe('1 very low, 2 low, 3 medium, 4 high, 5 very high, 6 major'),
			status: ref
				.nullable()
				.optional()
				.describe(
					'Id of the project state, as other projects show it. null empties it',
				),
			type: ref
				.nullable()
				.optional()
				.describe(
					'Id of the type, from dropdowns.list with ProjectType. null empties it',
				),
			parent: ref
				.nullable()
				.optional()
				.describe('Id of the project it is part of. null empties it'),
			user: ref
				.nullable()
				.optional()
				.describe('Id of the manager, from users.list. null empties it'),
			group: ref
				.nullable()
				.optional()
				.describe(
					'Id of the group in charge, from groups.list. null empties it',
				),
			plan_start_date: clock.optional().describe('Planned start'),
			plan_end_date: clock.optional().describe('Planned end'),
			real_start_date: clock.optional().describe('Real start'),
			real_end_date: clock.optional().describe('Real end'),
			percent_done: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('How much is done, in percent'),
			is_recursive: z
				.boolean()
				.optional()
				.describe('true shows it in the entities below too'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'projects.delete': z.strictObject({
		id: whole.describe('Id from projects.list'),
	}),
	'projectTasks.list': z.strictObject({
		filter: filters(projectTaskFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(projectTaskFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'projectTasks.create': z.strictObject({
		project: ref.describe('Id of the project, from projects.list'),
		name: z.string().min(1).describe('Name'),
		content: z
			.string()
			.min(1)
			.optional()
			.describe('Description. HTML, or plain text'),
		comment: z.string().optional().describe('Comment'),
		parent_task: ref.optional().describe('Id of the task it is part of'),
		status: ref
			.optional()
			.describe('Id of the project state, as other projects show it'),
		type: ref
			.optional()
			.describe('Id of the type, from dropdowns.list with ProjectTaskType'),
		plan_start_date: clock.optional().describe('Planned start'),
		plan_end_date: clock.optional().describe('Planned end'),
		real_start_date: clock.optional().describe('Real start'),
		real_end_date: clock.optional().describe('Real end'),
		planned_duration: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Planned work in seconds'),
		percent_done: z
			.number()
			.int()
			.min(0)
			.max(100)
			.optional()
			.describe('How much is done, in percent'),
		is_milestone: z.boolean().optional().describe('true makes it a milestone'),
	}),
	'projectTasks.get': z.strictObject({
		id: whole.describe('Id from projectTasks.list'),
	}),
	'projectTasks.update': z
		.strictObject({
			id: whole.describe('Id from projectTasks.list'),
			name: z.string().min(1).optional().describe('Name'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe('Description. HTML, or plain text'),
			comment: z.string().optional().describe('Comment'),
			parent_task: ref
				.nullable()
				.optional()
				.describe('Id of the task it is part of. null empties it'),
			status: ref
				.nullable()
				.optional()
				.describe(
					'Id of the project state, as other projects show it. null empties it',
				),
			type: ref
				.nullable()
				.optional()
				.describe(
					'Id of the type, from dropdowns.list with ProjectTaskType. null empties it',
				),
			plan_start_date: clock.optional().describe('Planned start'),
			plan_end_date: clock.optional().describe('Planned end'),
			real_start_date: clock.optional().describe('Real start'),
			real_end_date: clock.optional().describe('Real end'),
			planned_duration: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Planned work in seconds'),
			percent_done: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('How much is done, in percent'),
			is_milestone: z
				.boolean()
				.optional()
				.describe('true makes it a milestone'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'projectTasks.delete': z.strictObject({
		id: whole.describe('Id from projectTasks.list'),
	}),
	'projectTeam.list': z.strictObject({
		project_id: whole.describe('Id of the project'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'projectTeam.add': z.strictObject({
		project_id: whole.describe('Id of the project'),
		itemtype: z
			.enum(['User', 'Group', 'Supplier'])
			.describe('What the member is'),
		items_id: ref.describe('Id of the person, group or supplier'),
	}),
	'projectTeam.remove': z.strictObject({
		project_id: whole.describe('Id of the project'),
		id: whole.describe('Id of the membership, from projectTeam.list'),
	}),
	'projectItems.list': z.strictObject({
		project_id: whole.describe('Id of the project'),
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'projectItems.link': z.strictObject({
		project_id: whole.describe('Id of the project'),
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: ref.describe('Id of the ticket, change or problem'),
	}),
	'projectItems.unlink': z.strictObject({
		project_id: whole.describe('Id of the project'),
		itemtype: z
			.enum(['Ticket', 'Change', 'Problem'])
			.describe('Type of the record'),
		items_id: whole.describe('Id of the ticket, change or problem'),
	}),
	'articles.list': z.strictObject({
		filter: filters(kBArticleFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(kBArticleFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'articles.create': z.strictObject({
		name: z.string().min(1).describe('Title'),
		content: z.string().min(1).describe('Text. HTML, or plain text'),
		date_begin: clock
			.optional()
			.describe('When it becomes visible to its readers. Left out, at once'),
		date_end: clock
			.optional()
			.describe('When it stops being visible. Left out, never'),
		is_recursive: z
			.boolean()
			.optional()
			.describe('true shows it in the entities below too'),
		entity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Id of the entity it belongs to, from entities.list. 0 is the root entity. Left out, the default entity of the account',
			),
	}),
	'articles.get': z.strictObject({
		id: whole.describe('Id from articles.list'),
	}),
	'articles.update': z
		.strictObject({
			id: whole.describe('Id from articles.list'),
			name: z.string().min(1).optional().describe('Title'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe('Text. HTML, or plain text'),
			date_begin: clock
				.optional()
				.describe('When it becomes visible to its readers'),
			date_end: clock.optional().describe('When it stops being visible'),
			is_recursive: z
				.boolean()
				.optional()
				.describe('true shows it in the entities below too'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'articles.setFaq': z.strictObject({
		id: whole.describe('Id from articles.list'),
		is_faq: z
			.boolean()
			.describe('true puts it into the FAQ, false takes it out'),
	}),
	'articles.delete': z.strictObject({
		id: whole.describe('Id from articles.list'),
	}),
	'articleComments.list': z.strictObject({
		article_id: whole.describe('Id of the article, from articles.list'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'articleComments.create': z.strictObject({
		article_id: whole.describe('Id of the article, from articles.list'),
		comment: z.string().min(1).describe('Text'),
		parent: ref.optional().describe('Id of the comment this one answers'),
	}),
	'articleComments.get': z.strictObject({
		article_id: whole.describe('Id of the article, from articles.list'),
		id: whole.describe('Id from articleComments.list'),
	}),
	'articleComments.update': z.strictObject({
		article_id: whole.describe('Id of the article, from articles.list'),
		id: whole.describe('Id from articleComments.list'),
		comment: z.string().min(1).describe('The whole new text'),
	}),
	'articleComments.delete': z.strictObject({
		article_id: whole.describe('Id of the article, from articles.list'),
		id: whole.describe('Id from articleComments.list'),
	}),
	'articleRevisions.list': z.strictObject({
		article_id: whole.describe('Id of the article, from articles.list'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'articleRevisions.get': z.strictObject({
		article_id: whole.describe('Id of the article, from articles.list'),
		revision: whole.describe(
			'Number of the version, from articleRevisions.list',
		),
	}),
	'articleCategories.list': z.strictObject({
		filter: filters(kBCategoryFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(kBCategoryFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'notes.list': z
		.strictObject({
			itemtype: z
				.enum([
					'Computer',
					'Monitor',
					'NetworkEquipment',
					'Peripheral',
					'Phone',
					'Printer',
					'Appliance',
					'Software',
					'SoftwareLicense',
					'Certificate',
					'Supplier',
					'Budget',
					'Change',
					'Problem',
					'Project',
					'ProjectTask',
					'Group',
					'Entity',
				])
				.describe('Type of the record'),
			items_id: z
				.union([
					z.number().int().min(0),
					z.string().regex(/^(0|[1-9]\d{0,14})$/),
				])
				.describe('Id of the record. 0 is the root entity'),
			start: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'How many records to skip. For the next page, add the number of items you got',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Records on one page. Left out, 100'),
		})
		.refine(
			(value) => value.itemtype === 'Entity' || String(value.items_id) !== '0',
			'Only an Entity can have the id 0',
		),
	'notes.create': z
		.strictObject({
			itemtype: z
				.enum([
					'Computer',
					'Monitor',
					'NetworkEquipment',
					'Peripheral',
					'Phone',
					'Printer',
					'Appliance',
					'Software',
					'SoftwareLicense',
					'Certificate',
					'Supplier',
					'Budget',
					'Change',
					'Problem',
					'Project',
					'ProjectTask',
					'Group',
					'Entity',
				])
				.describe('Type of the record'),
			items_id: z
				.union([
					z.number().int().min(0),
					z.string().regex(/^(0|[1-9]\d{0,14})$/),
				])
				.describe('Id of the record. 0 is the root entity'),
			content: z.string().min(1).describe('Text. HTML, or plain text'),
		})
		.refine(
			(value) => value.itemtype === 'Entity' || String(value.items_id) !== '0',
			'Only an Entity can have the id 0',
		),
	'notes.get': z
		.strictObject({
			itemtype: z
				.enum([
					'Computer',
					'Monitor',
					'NetworkEquipment',
					'Peripheral',
					'Phone',
					'Printer',
					'Appliance',
					'Software',
					'SoftwareLicense',
					'Certificate',
					'Supplier',
					'Budget',
					'Change',
					'Problem',
					'Project',
					'ProjectTask',
					'Group',
					'Entity',
				])
				.describe('Type of the record'),
			items_id: z
				.union([
					z.number().int().min(0),
					z.string().regex(/^(0|[1-9]\d{0,14})$/),
				])
				.describe('Id of the record. 0 is the root entity'),
			id: whole.describe('Id from notes.list'),
		})
		.refine(
			(value) => value.itemtype === 'Entity' || String(value.items_id) !== '0',
			'Only an Entity can have the id 0',
		),
	'notes.update': z
		.strictObject({
			itemtype: z
				.enum([
					'Computer',
					'Monitor',
					'NetworkEquipment',
					'Peripheral',
					'Phone',
					'Printer',
					'Appliance',
					'Software',
					'SoftwareLicense',
					'Certificate',
					'Supplier',
					'Budget',
					'Change',
					'Problem',
					'Project',
					'ProjectTask',
					'Group',
					'Entity',
				])
				.describe('Type of the record'),
			items_id: z
				.union([
					z.number().int().min(0),
					z.string().regex(/^(0|[1-9]\d{0,14})$/),
				])
				.describe('Id of the record. 0 is the root entity'),
			id: whole.describe('Id from notes.list'),
			content: z
				.string()
				.min(1)
				.describe('The whole new text. HTML, or plain text'),
		})
		.refine(
			(value) => value.itemtype === 'Entity' || String(value.items_id) !== '0',
			'Only an Entity can have the id 0',
		),
	'notes.delete': z
		.strictObject({
			itemtype: z
				.enum([
					'Computer',
					'Monitor',
					'NetworkEquipment',
					'Peripheral',
					'Phone',
					'Printer',
					'Appliance',
					'Software',
					'SoftwareLicense',
					'Certificate',
					'Supplier',
					'Budget',
					'Change',
					'Problem',
					'Project',
					'ProjectTask',
					'Group',
					'Entity',
				])
				.describe('Type of the record'),
			items_id: z
				.union([
					z.number().int().min(0),
					z.string().regex(/^(0|[1-9]\d{0,14})$/),
				])
				.describe('Id of the record. 0 is the root entity'),
			id: whole.describe('Id from notes.list'),
		})
		.refine(
			(value) => value.itemtype === 'Entity' || String(value.items_id) !== '0',
			'Only an Entity can have the id 0',
		),
	'slas.list': z.strictObject({
		filter: filters(sLAFields)
			.optional()
			.describe(
				'Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A date without a time means its first moment',
			),
		sort: sortable(sLAFields).optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many records to skip. For the next page, add the number of items you got',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
	}),
	'trash.restore': z.strictObject({
		itemtype: z
			.enum([
				'Ticket',
				'Change',
				'Problem',
				'User',
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
				'Software',
				'License',
				'Certificate',
				'Contract',
				'Supplier',
				'Budget',
				'Domain',
				'Document',
				'Project',
				'ProjectTask',
			])
			.describe('What it is'),
		id: whole.describe('Id of the record'),
	}),
	'trash.purge': z.strictObject({
		itemtype: z
			.enum([
				'Ticket',
				'Change',
				'Problem',
				'User',
				'Computer',
				'Monitor',
				'NetworkEquipment',
				'Peripheral',
				'Phone',
				'Printer',
				'Appliance',
				'Software',
				'License',
				'Certificate',
				'Contract',
				'Supplier',
				'Budget',
				'Domain',
				'Document',
				'Project',
				'ProjectTask',
			])
			.describe('What it is'),
		id: whole.describe('Id of the record'),
	}),
};

export const glpiEndpointOutputSchemas = {
	'session.get': sessionReply,
	'entities.list': z.looseObject({
		items: z.array(entityReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'entities.get': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		completename: text.nullish(),
		parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		level: count.nullish(),
		registration_number: text.nullish(),
		address: text.nullish(),
		postcode: text.nullish(),
		city: text.nullish(),
		state: text.nullish(),
		country: text.nullish(),
		latitude: text.nullish(),
		longitude: text.nullish(),
		altitude: text.nullish(),
		website: text.nullish(),
		phone: text.nullish(),
		fax: text.nullish(),
		email: text.nullish(),
		admin_email: text.nullish(),
		admin_email_name: text.nullish(),
		from_email: text.nullish(),
		from_email_name: text.nullish(),
		noreply_email: text.nullish(),
		noreply_email_name: text.nullish(),
		replyto_email: text.nullish(),
		replyto_email_name: text.nullish(),
		notification_subject_tag: text.nullish(),
		ldap_dn: text.nullish(),
		tag: text.nullish(),
		authldap: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		mail_domain: text.nullish(),
		entity_ldapfilter: text.nullish(),
		mailing_signature: text.nullish(),
		url_base: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
	}),
	'tickets.list': z.looseObject({
		items: z.array(ticketReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'tickets.create': z.looseObject({ id: id, href: text.nullish() }),
	'tickets.get': z.looseObject({
		id: id,
		name: text.nullish(),
		content: text.nullish(),
		user_recipient: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user_editor: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		is_deleted: flag.nullish(),
		category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		urgency: count.nullish(),
		impact: count.nullish(),
		priority: count.nullish(),
		actiontime: count.nullish(),
		begin_waiting_date: text.nullish(),
		waiting_duration: count.nullish(),
		resolution_duration: count.nullish(),
		close_duration: count.nullish(),
		resolution_date: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		date: text.nullish(),
		date_solve: text.nullish(),
		date_close: text.nullish(),
		type: count.nullish(),
		external_id: text.nullish(),
		request_type: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		take_into_account_date: text.nullish(),
		take_into_account_duration: count.nullish(),
		sla_ttr: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		sla_tto: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		sla_level_ttr: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		ola_level_ttr: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		sla_waiting_duration: count.nullish(),
		ola_waiting_duration: count.nullish(),
		ola_ttr_begin_date: text.nullish(),
		ola_tto_begin_date: text.nullish(),
		internal_resolution_date: text.nullish(),
		internal_take_into_account_date: text.nullish(),
		global_validation: count.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z
			.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				completename: text.nullish(),
			})
			.nullish(),
		team: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					type: text.nullish(),
					role: text.nullish(),
				}),
			)
			.nullish(),
		costs: z.array(z.looseObject({ id: id.nullish() })).nullish(),
	}),
	'tickets.update': z.looseObject({
		id: id,
		name: text.nullish(),
		content: text.nullish(),
		user_recipient: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user_editor: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		is_deleted: flag.nullish(),
		category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		urgency: count.nullish(),
		impact: count.nullish(),
		priority: count.nullish(),
		actiontime: count.nullish(),
		begin_waiting_date: text.nullish(),
		waiting_duration: count.nullish(),
		resolution_duration: count.nullish(),
		close_duration: count.nullish(),
		resolution_date: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		date: text.nullish(),
		date_solve: text.nullish(),
		date_close: text.nullish(),
		type: count.nullish(),
		external_id: text.nullish(),
		request_type: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		take_into_account_date: text.nullish(),
		take_into_account_duration: count.nullish(),
		sla_ttr: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		sla_tto: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		sla_level_ttr: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		ola_level_ttr: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		sla_waiting_duration: count.nullish(),
		ola_waiting_duration: count.nullish(),
		ola_ttr_begin_date: text.nullish(),
		ola_tto_begin_date: text.nullish(),
		internal_resolution_date: text.nullish(),
		internal_take_into_account_date: text.nullish(),
		global_validation: count.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z
			.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				completename: text.nullish(),
			})
			.nullish(),
		team: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					type: text.nullish(),
					role: text.nullish(),
				}),
			)
			.nullish(),
		costs: z.array(z.looseObject({ id: id.nullish() })).nullish(),
	}),
	'tickets.delete': z.null(),
	'changes.list': z.looseObject({
		items: z.array(changeReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'changes.create': z.looseObject({ id: id, href: text.nullish() }),
	'changes.get': z.looseObject({
		id: id,
		name: text.nullish(),
		content: text.nullish(),
		user_recipient: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user_editor: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		is_deleted: flag.nullish(),
		category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		urgency: count.nullish(),
		impact: count.nullish(),
		priority: count.nullish(),
		actiontime: count.nullish(),
		begin_waiting_date: text.nullish(),
		waiting_duration: count.nullish(),
		resolution_duration: count.nullish(),
		close_duration: count.nullish(),
		resolution_date: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		date: text.nullish(),
		date_solve: text.nullish(),
		date_close: text.nullish(),
		global_validation: count.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z
			.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				completename: text.nullish(),
			})
			.nullish(),
		team: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					type: text.nullish(),
					role: text.nullish(),
				}),
			)
			.nullish(),
		costs: z.array(z.looseObject({ id: id.nullish() })).nullish(),
	}),
	'changes.update': z.looseObject({
		id: id,
		name: text.nullish(),
		content: text.nullish(),
		user_recipient: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user_editor: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		is_deleted: flag.nullish(),
		category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		urgency: count.nullish(),
		impact: count.nullish(),
		priority: count.nullish(),
		actiontime: count.nullish(),
		begin_waiting_date: text.nullish(),
		waiting_duration: count.nullish(),
		resolution_duration: count.nullish(),
		close_duration: count.nullish(),
		resolution_date: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		date: text.nullish(),
		date_solve: text.nullish(),
		date_close: text.nullish(),
		global_validation: count.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z
			.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				completename: text.nullish(),
			})
			.nullish(),
		team: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					type: text.nullish(),
					role: text.nullish(),
				}),
			)
			.nullish(),
		costs: z.array(z.looseObject({ id: id.nullish() })).nullish(),
	}),
	'changes.delete': z.null(),
	'problems.list': z.looseObject({
		items: z.array(problemReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'problems.create': z.looseObject({ id: id, href: text.nullish() }),
	'problems.get': z.looseObject({
		id: id,
		name: text.nullish(),
		content: text.nullish(),
		user_recipient: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user_editor: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		is_deleted: flag.nullish(),
		category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		urgency: count.nullish(),
		impact: count.nullish(),
		priority: count.nullish(),
		actiontime: count.nullish(),
		begin_waiting_date: text.nullish(),
		waiting_duration: count.nullish(),
		resolution_duration: count.nullish(),
		close_duration: count.nullish(),
		resolution_date: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		date: text.nullish(),
		date_solve: text.nullish(),
		date_close: text.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z
			.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				completename: text.nullish(),
			})
			.nullish(),
		team: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					type: text.nullish(),
					role: text.nullish(),
				}),
			)
			.nullish(),
		costs: z.array(z.looseObject({ id: id.nullish() })).nullish(),
	}),
	'problems.update': z.looseObject({
		id: id,
		name: text.nullish(),
		content: text.nullish(),
		user_recipient: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user_editor: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		is_deleted: flag.nullish(),
		category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		urgency: count.nullish(),
		impact: count.nullish(),
		priority: count.nullish(),
		actiontime: count.nullish(),
		begin_waiting_date: text.nullish(),
		waiting_duration: count.nullish(),
		resolution_duration: count.nullish(),
		close_duration: count.nullish(),
		resolution_date: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		date: text.nullish(),
		date_solve: text.nullish(),
		date_close: text.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z
			.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				completename: text.nullish(),
			})
			.nullish(),
		team: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					type: text.nullish(),
					role: text.nullish(),
				}),
			)
			.nullish(),
		costs: z.array(z.looseObject({ id: id.nullish() })).nullish(),
	}),
	'problems.delete': z.null(),
	'timeline.list': z.looseObject({
		items: z.array(timelineEntryReply),
		start: count.nullish(),
		total: count.nullish(),
		unread: z.array(text).nullish(),
	}),
	'followups.list': z.looseObject({
		items: z.array(followupReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'followups.create': z.looseObject({ id: id, href: text.nullish() }),
	'followups.get': z.looseObject({
		id: id,
		itemtype: text.nullish(),
		items_id: id.nullish(),
		content: text.nullish(),
		is_private: flag.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user_editor: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		request_type: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		date: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		timeline_position: count.nullish(),
		source_item_id: id.nullish(),
		source_of_item_id: id.nullish(),
	}),
	'followups.update': z.looseObject({
		id: id,
		itemtype: text.nullish(),
		items_id: id.nullish(),
		content: text.nullish(),
		is_private: flag.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user_editor: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		request_type: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		date: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		timeline_position: count.nullish(),
		source_item_id: id.nullish(),
		source_of_item_id: id.nullish(),
	}),
	'followups.delete': z.null(),
	'ticketTasks.list': z.looseObject({
		items: z.array(taskReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'ticketTasks.create': z.looseObject({ id: id, href: text.nullish() }),
	'ticketTasks.get': z.looseObject({
		id: id,
		uuid: text.nullish(),
		content: text.nullish(),
		is_private: flag.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user_editor: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user_tech: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		group_tech: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		date: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		duration: count.nullish(),
		planned_begin: text.nullish(),
		planned_end: text.nullish(),
		state: count.nullish(),
		category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		timeline_position: count.nullish(),
		tickets_id: id.nullish(),
		source_item_id: id.nullish(),
		source_of_item_id: id.nullish(),
		changes_id: id.nullish(),
		problems_id: id.nullish(),
	}),
	'ticketTasks.update': z.looseObject({
		id: id,
		uuid: text.nullish(),
		content: text.nullish(),
		is_private: flag.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user_editor: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user_tech: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		group_tech: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		date: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		duration: count.nullish(),
		planned_begin: text.nullish(),
		planned_end: text.nullish(),
		state: count.nullish(),
		category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		timeline_position: count.nullish(),
		tickets_id: id.nullish(),
		source_item_id: id.nullish(),
		source_of_item_id: id.nullish(),
		changes_id: id.nullish(),
		problems_id: id.nullish(),
	}),
	'ticketTasks.delete': z.null(),
	'solutions.list': z.looseObject({
		items: z.array(solutionReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'solutions.create': z.looseObject({ id: id, href: text.nullish() }),
	'solutions.get': z.looseObject({
		id: id,
		itemtype: text.nullish(),
		items_id: id.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		content: text.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user_editor: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		approver: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		status: count.nullish(),
		approval_followup: z.looseObject({ id: id.nullish() }).nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		date_approval: text.nullish(),
	}),
	'solutions.update': z.looseObject({
		id: id,
		itemtype: text.nullish(),
		items_id: id.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		content: text.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user_editor: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		approver: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		status: count.nullish(),
		approval_followup: z.looseObject({ id: id.nullish() }).nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		date_approval: text.nullish(),
	}),
	'solutions.delete': z.null(),
	'approvals.list': z.looseObject({
		items: z.array(approvalReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'approvals.request': z.looseObject({ id: id, href: text.nullish() }),
	'approvals.get': z.looseObject({
		id: id,
		requester: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		approver: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		requested_approver_type: text.nullish(),
		requested_approver_id: id.nullish(),
		submission_comment: text.nullish(),
		approval_comment: text.nullish(),
		status: count.nullish(),
		submission_date: text.nullish(),
		approval_date: text.nullish(),
		timeline_position: count.nullish(),
		tickets_id: id.nullish(),
		changes_id: id.nullish(),
	}),
	'approvals.answer': z.looseObject({
		id: id,
		requester: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		approver: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		requested_approver_type: text.nullish(),
		requested_approver_id: id.nullish(),
		submission_comment: text.nullish(),
		approval_comment: text.nullish(),
		status: count.nullish(),
		submission_date: text.nullish(),
		approval_date: text.nullish(),
		timeline_position: count.nullish(),
		tickets_id: id.nullish(),
		changes_id: id.nullish(),
	}),
	'approvals.delete': z.null(),
	'attachments.list': z.looseObject({
		items: z.array(itemDocumentReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'team.list': z.looseObject({
		items: z.array(teamMemberReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'team.add': z.null(),
	'team.remove': z.null(),
	'costs.list': z.looseObject({
		items: z.array(costReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'costs.create': z.looseObject({ id: id, href: text.nullish() }),
	'costs.get': z.looseObject({
		id: id,
		ticket: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		name: text.nullish(),
		comment: text.nullish(),
		date_begin: text.nullish(),
		date_end: text.nullish(),
		duration: count.nullish(),
		cost_time: count.nullish(),
		cost_fixed: count.nullish(),
		cost_material: count.nullish(),
		budget: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		change: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		problem: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
	}),
	'costs.update': z.looseObject({
		id: id,
		ticket: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		name: text.nullish(),
		comment: text.nullish(),
		date_begin: text.nullish(),
		date_end: text.nullish(),
		duration: count.nullish(),
		cost_time: count.nullish(),
		cost_fixed: count.nullish(),
		cost_material: count.nullish(),
		budget: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		change: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		problem: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
	}),
	'costs.delete': z.null(),
	'linkedArticles.list': z.looseObject({
		items: z.array(linkedArticleReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'linkedArticles.link': z.looseObject({ id: id, href: text.nullish() }),
	'linkedArticles.unlink': z.null(),
	'pendingReasons.get': open,
	'stats.listReports': z.looseObject({
		items: z.array(statReportReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'stats.getOverTime': globalStatsReply,
	'stats.groupByField': z.looseObject({
		items: z.array(itilstatsReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'stats.groupByAsset': z.looseObject({
		items: z.array(assetStatsReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'stats.groupByAssetField': z.looseObject({
		items: z.array(assetCharacteristicsStatsReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'users.list': z.looseObject({
		items: z.array(userReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'users.create': z.looseObject({ id: id, href: text.nullish() }),
	'users.get': z.looseObject({
		id: id,
		username: text.nullish(),
		realname: text.nullish(),
		firstname: text.nullish(),
		middlename: text.nullish(),
		phone: text.nullish(),
		phone2: text.nullish(),
		mobile: text.nullish(),
		emails: z
			.array(
				z.looseObject({
					id: id.nullish(),
					email: text.nullish(),
					is_default: flag.nullish(),
					is_dynamic: flag.nullish(),
				}),
			)
			.nullish(),
		comment: text.nullish(),
		is_active: flag.nullish(),
		is_deleted: flag.nullish(),
		picture: text.nullish(),
		date_password_change: text.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		authtype: count.nullish(),
		last_login: text.nullish(),
		default_profile: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		default_entity: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		date_sync: text.nullish(),
		title: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		registration_number: text.nullish(),
		begin_date: text.nullish(),
		end_date: text.nullish(),
		nickname: text.nullish(),
		substitution_start_date: text.nullish(),
		substitution_end_date: text.nullish(),
	}),
	'users.update': z.looseObject({
		id: id,
		username: text.nullish(),
		realname: text.nullish(),
		firstname: text.nullish(),
		middlename: text.nullish(),
		phone: text.nullish(),
		phone2: text.nullish(),
		mobile: text.nullish(),
		emails: z
			.array(
				z.looseObject({
					id: id.nullish(),
					email: text.nullish(),
					is_default: flag.nullish(),
					is_dynamic: flag.nullish(),
				}),
			)
			.nullish(),
		comment: text.nullish(),
		is_active: flag.nullish(),
		is_deleted: flag.nullish(),
		picture: text.nullish(),
		date_password_change: text.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		authtype: count.nullish(),
		last_login: text.nullish(),
		default_profile: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		default_entity: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		date_sync: text.nullish(),
		title: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		registration_number: text.nullish(),
		begin_date: text.nullish(),
		end_date: text.nullish(),
		nickname: text.nullish(),
		substitution_start_date: text.nullish(),
		substitution_end_date: text.nullish(),
	}),
	'users.setActive': z.looseObject({
		id: id,
		username: text.nullish(),
		realname: text.nullish(),
		firstname: text.nullish(),
		middlename: text.nullish(),
		phone: text.nullish(),
		phone2: text.nullish(),
		mobile: text.nullish(),
		emails: z
			.array(
				z.looseObject({
					id: id.nullish(),
					email: text.nullish(),
					is_default: flag.nullish(),
					is_dynamic: flag.nullish(),
				}),
			)
			.nullish(),
		comment: text.nullish(),
		is_active: flag.nullish(),
		is_deleted: flag.nullish(),
		picture: text.nullish(),
		date_password_change: text.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		authtype: count.nullish(),
		last_login: text.nullish(),
		default_profile: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		default_entity: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		date_sync: text.nullish(),
		title: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		registration_number: text.nullish(),
		begin_date: text.nullish(),
		end_date: text.nullish(),
		nickname: text.nullish(),
		substitution_start_date: text.nullish(),
		substitution_end_date: text.nullish(),
	}),
	'users.delete': z.null(),
	'users.listUsedItems': z.looseObject({
		items: z.array(heldItemReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'users.listManagedItems': z.looseObject({
		items: z.array(heldItemReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'groups.list': z.looseObject({
		items: z.array(groupReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'groups.get': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		completename: text.nullish(),
		parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		level: count.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		code: text.nullish(),
		ldap_field: text.nullish(),
		ldap_value: text.nullish(),
		ldap_group_dn: text.nullish(),
		maybe_requester: flag.nullish(),
		maybe_observer: flag.nullish(),
		maybe_assigned: flag.nullish(),
		maybe_assigned_task: flag.nullish(),
		maybe_notified: flag.nullish(),
		may_contain_items: flag.nullish(),
		may_contain_users: flag.nullish(),
		maybe_manager: flag.nullish(),
		recursive_membership: flag.nullish(),
		mfa_enforced: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
	}),
	'profiles.list': z.looseObject({
		items: z.array(profileReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'assets.search': z.looseObject({
		items: z.array(anyAssetReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'assets.list': z.looseObject({
		items: z.array(assetReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'assets.create': z.looseObject({ id: id, href: text.nullish() }),
	'assets.get': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z
			.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				completename: text.nullish(),
			})
			.nullish(),
		is_recursive: flag.nullish(),
		manufacturer: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user_tech: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		contact: text.nullish(),
		contact_num: text.nullish(),
		serial: text.nullish(),
		otherserial: text.nullish(),
		is_deleted: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		model: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		group: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		group_tech: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		uuid: text.nullish(),
		network: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		autoupdatesystem: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		is_template: flag.nullish(),
		template_name: text.nullish(),
		is_dynamic: flag.nullish(),
		ticket_tco: count.nullish(),
		last_inventory_update: text.nullish(),
		last_boot: text.nullish(),
		size: count.nullish(),
		has_microphone: flag.nullish(),
		has_speaker: flag.nullish(),
		has_subd: flag.nullish(),
		has_bnc: flag.nullish(),
		has_dvi: flag.nullish(),
		has_pivot: flag.nullish(),
		has_hdmi: flag.nullish(),
		has_displayport: flag.nullish(),
		is_global: flag.nullish(),
		ram: count.nullish(),
		sysdescr: text.nullish(),
		cpu: count.nullish(),
		snmp_credential: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		brand: text.nullish(),
		power_supply: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		number_line: text.nullish(),
		have_headset: flag.nullish(),
		have_hp: flag.nullish(),
		has_serial: flag.nullish(),
		has_parallel: flag.nullish(),
		has_usb: flag.nullish(),
		has_wifi: flag.nullish(),
		has_ethernet: flag.nullish(),
		environment: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		external_id: text.nullish(),
		is_helpdesk_visible: flag.nullish(),
	}),
	'assets.update': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z
			.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				completename: text.nullish(),
			})
			.nullish(),
		is_recursive: flag.nullish(),
		manufacturer: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user_tech: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		contact: text.nullish(),
		contact_num: text.nullish(),
		serial: text.nullish(),
		otherserial: text.nullish(),
		is_deleted: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		model: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		group: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		group_tech: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		uuid: text.nullish(),
		network: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		autoupdatesystem: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		is_template: flag.nullish(),
		template_name: text.nullish(),
		is_dynamic: flag.nullish(),
		ticket_tco: count.nullish(),
		last_inventory_update: text.nullish(),
		last_boot: text.nullish(),
		size: count.nullish(),
		has_microphone: flag.nullish(),
		has_speaker: flag.nullish(),
		has_subd: flag.nullish(),
		has_bnc: flag.nullish(),
		has_dvi: flag.nullish(),
		has_pivot: flag.nullish(),
		has_hdmi: flag.nullish(),
		has_displayport: flag.nullish(),
		is_global: flag.nullish(),
		ram: count.nullish(),
		sysdescr: text.nullish(),
		cpu: count.nullish(),
		snmp_credential: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		brand: text.nullish(),
		power_supply: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		number_line: text.nullish(),
		have_headset: flag.nullish(),
		have_hp: flag.nullish(),
		has_serial: flag.nullish(),
		has_parallel: flag.nullish(),
		has_usb: flag.nullish(),
		has_wifi: flag.nullish(),
		has_ethernet: flag.nullish(),
		environment: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		external_id: text.nullish(),
		is_helpdesk_visible: flag.nullish(),
	}),
	'assets.delete': z.null(),
	'installations.list': z.looseObject({
		items: z.array(softwareInstallationReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'installations.add': z.looseObject({ id: id, href: text.nullish() }),
	'installations.remove': z.null(),
	'assetDetails.listVolumes': z.looseObject({
		items: z.array(volumeReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'assetDetails.listOperatingSystems': z.looseObject({
		items: z.array(osinstallationReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'assetDetails.listAntivirus': z.looseObject({
		items: z.array(antivirusReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'assetDetails.listVirtualMachines': z.looseObject({
		items: z.array(virtualMachineReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'assetDetails.listComponents': z.looseObject({
		items: z.array(componentItemReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'financials.get': z.looseObject({
		id: id,
		itemtype: text.nullish(),
		items_id: id.nullish(),
		comment: text.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		date_buy: text.nullish(),
		date_use: text.nullish(),
		date_order: text.nullish(),
		date_delivery: text.nullish(),
		date_inventory: text.nullish(),
		date_warranty: text.nullish(),
		date_decommission: text.nullish(),
		warranty_info: text.nullish(),
		warranty_value: count.nullish(),
		warranty_duration: count.nullish(),
		budget: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		supplier: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		order_number: text.nullish(),
		delivery_number: text.nullish(),
		immo_number: text.nullish(),
		invoice_number: text.nullish(),
		value: count.nullish(),
		amortization_type: text.nullish(),
		amortization_time: count.nullish(),
		amortization_coeff: count.nullish(),
		business_criticity: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
	}),
	'financials.create': z.looseObject({ id: id, href: text.nullish() }),
	'financials.update': z.looseObject({
		id: id,
		itemtype: text.nullish(),
		items_id: id.nullish(),
		comment: text.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		date_buy: text.nullish(),
		date_use: text.nullish(),
		date_order: text.nullish(),
		date_delivery: text.nullish(),
		date_inventory: text.nullish(),
		date_warranty: text.nullish(),
		date_decommission: text.nullish(),
		warranty_info: text.nullish(),
		warranty_value: count.nullish(),
		warranty_duration: count.nullish(),
		budget: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		supplier: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		order_number: text.nullish(),
		delivery_number: text.nullish(),
		immo_number: text.nullish(),
		invoice_number: text.nullish(),
		value: count.nullish(),
		amortization_type: text.nullish(),
		amortization_time: count.nullish(),
		amortization_coeff: count.nullish(),
		business_criticity: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
	}),
	'financials.delete': z.null(),
	'assetContracts.list': z.looseObject({
		items: z.array(linkedContractReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'assetContracts.link': z.looseObject({ id: id, href: text.nullish() }),
	'assetContracts.unlink': z.null(),
	'software.list': z.looseObject({
		items: z.array(softwareReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'software.create': z.looseObject({ id: id, href: text.nullish() }),
	'software.get': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		manufacturer: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_helpdesk_visible: flag.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		group: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		user_tech: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		group_tech: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		is_deleted: flag.nullish(),
		is_update: flag.nullish(),
		is_valid: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		is_template: flag.nullish(),
		template_name: text.nullish(),
		ticket_tco: count.nullish(),
	}),
	'software.update': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		manufacturer: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_helpdesk_visible: flag.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		group: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		user_tech: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		group_tech: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		is_deleted: flag.nullish(),
		is_update: flag.nullish(),
		is_valid: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		is_template: flag.nullish(),
		template_name: text.nullish(),
		ticket_tco: count.nullish(),
	}),
	'software.delete': z.null(),
	'softwareVersions.list': z.looseObject({
		items: z.array(softwareVersionReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'softwareVersions.create': z.looseObject({ id: id, href: text.nullish() }),
	'softwareVersions.update': z.looseObject({
		id: id,
		name: text.nullish(),
		arch: text.nullish(),
		comment: text.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		software: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		state: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		operating_system: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
	}),
	'softwareVersions.delete': z.null(),
	'licenses.list': z.looseObject({
		items: z.array(licenseReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'licenses.create': z.looseObject({ id: id, href: text.nullish() }),
	'licenses.get': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		manufacturer: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user_tech: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		group_tech: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		group: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		contact: text.nullish(),
		contact_num: text.nullish(),
		serial: text.nullish(),
		otherserial: text.nullish(),
		is_deleted: flag.nullish(),
		completename: text.nullish(),
		level: count.nullish(),
	}),
	'licenses.update': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		manufacturer: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user_tech: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		group_tech: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		group: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		contact: text.nullish(),
		contact_num: text.nullish(),
		serial: text.nullish(),
		otherserial: text.nullish(),
		is_deleted: flag.nullish(),
		completename: text.nullish(),
		level: count.nullish(),
	}),
	'licenses.delete': z.null(),
	'contracts.list': z.looseObject({
		items: z.array(contractReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'contracts.create': z.looseObject({ id: id, href: text.nullish() }),
	'contracts.get': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_deleted: flag.nullish(),
		costs: z.array(z.looseObject({ id: id.nullish() })).nullish(),
		number: text.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		date_begin: text.nullish(),
		duration: count.nullish(),
		notice_period: count.nullish(),
		renewal_period: count.nullish(),
		invoice_period: count.nullish(),
		accounting_number: text.nullish(),
		week_begin_hour: text.nullish(),
		week_end_hour: text.nullish(),
		saturday_begin_hour: text.nullish(),
		saturday_end_hour: text.nullish(),
		sunday_begin_hour: text.nullish(),
		sunday_end_hour: text.nullish(),
		use_saturday: flag.nullish(),
		use_sunday: flag.nullish(),
		max_links_allowed: count.nullish(),
		alert: count.nullish(),
		renewal_type: count.nullish(),
		template_name: text.nullish(),
		is_template: flag.nullish(),
	}),
	'contracts.update': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_deleted: flag.nullish(),
		costs: z.array(z.looseObject({ id: id.nullish() })).nullish(),
		number: text.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		date_begin: text.nullish(),
		duration: count.nullish(),
		notice_period: count.nullish(),
		renewal_period: count.nullish(),
		invoice_period: count.nullish(),
		accounting_number: text.nullish(),
		week_begin_hour: text.nullish(),
		week_end_hour: text.nullish(),
		saturday_begin_hour: text.nullish(),
		saturday_end_hour: text.nullish(),
		sunday_begin_hour: text.nullish(),
		sunday_end_hour: text.nullish(),
		use_saturday: flag.nullish(),
		use_sunday: flag.nullish(),
		max_links_allowed: count.nullish(),
		alert: count.nullish(),
		renewal_type: count.nullish(),
		template_name: text.nullish(),
		is_template: flag.nullish(),
	}),
	'contracts.delete': z.null(),
	'suppliers.list': z.looseObject({
		items: z.array(supplierReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'suppliers.create': z.looseObject({ id: id, href: text.nullish() }),
	'suppliers.get': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_deleted: flag.nullish(),
	}),
	'suppliers.update': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_deleted: flag.nullish(),
	}),
	'suppliers.delete': z.null(),
	'budgets.list': z.looseObject({
		items: z.array(budgetReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'budgets.create': z.looseObject({ id: id, href: text.nullish() }),
	'budgets.get': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_deleted: flag.nullish(),
		value: count.nullish(),
		date_begin: text.nullish(),
		date_end: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
	}),
	'budgets.update': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_deleted: flag.nullish(),
		value: count.nullish(),
		date_begin: text.nullish(),
		date_end: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
	}),
	'budgets.delete': z.null(),
	'domains.list': z.looseObject({
		items: z.array(domainReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'domains.create': z.looseObject({ id: id, href: text.nullish() }),
	'domains.get': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user_tech: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		group_tech: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		group: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		is_deleted: flag.nullish(),
		date_domain_creation: text.nullish(),
		date_expiration: text.nullish(),
		template_name: text.nullish(),
		is_template: flag.nullish(),
		is_active: flag.nullish(),
		is_recursive: flag.nullish(),
	}),
	'domains.update': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user_tech: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		group_tech: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		group: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		is_deleted: flag.nullish(),
		date_domain_creation: text.nullish(),
		date_expiration: text.nullish(),
		template_name: text.nullish(),
		is_template: flag.nullish(),
		is_active: flag.nullish(),
		is_recursive: flag.nullish(),
	}),
	'domains.delete': z.null(),
	'documents.list': z.looseObject({
		items: z.array(documentReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'documents.create': z.looseObject({ id: id, href: text.nullish() }),
	'documents.get': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		is_deleted: flag.nullish(),
		filename: text.nullish(),
		filepath: text.nullish(),
		download_url: text.nullish(),
		mime: text.nullish(),
		sha1sum: text.nullish(),
		category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		link: text.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		checksum_sha1: text.nullish(),
		is_import_denied: flag.nullish(),
		tag: text.nullish(),
	}),
	'documents.update': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		is_deleted: flag.nullish(),
		filename: text.nullish(),
		filepath: text.nullish(),
		download_url: text.nullish(),
		mime: text.nullish(),
		sha1sum: text.nullish(),
		category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		link: text.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		checksum_sha1: text.nullish(),
		is_import_denied: flag.nullish(),
		tag: text.nullish(),
	}),
	'documents.delete': z.null(),
	'certificates.list': z.looseObject({
		items: z.array(certificateReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'certificates.create': z.looseObject({ id: id, href: text.nullish() }),
	'certificates.get': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z
			.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				completename: text.nullish(),
			})
			.nullish(),
		is_recursive: flag.nullish(),
		manufacturer: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user_tech: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		contact: text.nullish(),
		contact_num: text.nullish(),
		serial: text.nullish(),
		otherserial: text.nullish(),
		is_deleted: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		group: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		group_tech: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		template_name: text.nullish(),
		is_template: flag.nullish(),
		dns_name: text.nullish(),
		dns_suffix: text.nullish(),
		is_selfsign: flag.nullish(),
		date_expiration: text.nullish(),
		command: text.nullish(),
		certificate_request: text.nullish(),
		certificate_item: text.nullish(),
	}),
	'certificates.update': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z
			.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				completename: text.nullish(),
			})
			.nullish(),
		is_recursive: flag.nullish(),
		manufacturer: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user_tech: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		contact: text.nullish(),
		contact_num: text.nullish(),
		serial: text.nullish(),
		otherserial: text.nullish(),
		is_deleted: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		location: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		group: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		group_tech: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		template_name: text.nullish(),
		is_template: flag.nullish(),
		dns_name: text.nullish(),
		dns_suffix: text.nullish(),
		is_selfsign: flag.nullish(),
		date_expiration: text.nullish(),
		command: text.nullish(),
		certificate_request: text.nullish(),
		certificate_item: text.nullish(),
	}),
	'certificates.delete': z.null(),
	'documents.download': FileOutputSchema,
	'dropdowns.list': z.looseObject({
		items: z.array(dropdownValueReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'dropdowns.create': z.looseObject({ id: id, href: text.nullish() }),
	'dropdowns.get': z.looseObject({
		id: id,
		name: text.nullish(),
		completename: text.nullish(),
		is_active: flag.nullish(),
		parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		comment: text.nullish(),
		content: text.nullish(),
	}),
	'dropdowns.update': z.looseObject({
		id: id,
		name: text.nullish(),
		completename: text.nullish(),
		is_active: flag.nullish(),
		parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		comment: text.nullish(),
		content: text.nullish(),
	}),
	'dropdowns.delete': z.null(),
	'locations.list': z.looseObject({
		items: z.array(locationReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'locations.create': z.looseObject({ id: id, href: text.nullish() }),
	'locations.get': z.looseObject({
		id: id,
		name: text.nullish(),
		completename: text.nullish(),
		code: text.nullish(),
		alias: text.nullish(),
		comment: text.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		level: count.nullish(),
		room: text.nullish(),
		building: text.nullish(),
		address: text.nullish(),
		town: text.nullish(),
		postcode: text.nullish(),
		state: text.nullish(),
		country: text.nullish(),
		latitude: text.nullish(),
		longitude: text.nullish(),
		altitude: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
	}),
	'locations.update': z.looseObject({
		id: id,
		name: text.nullish(),
		completename: text.nullish(),
		code: text.nullish(),
		alias: text.nullish(),
		comment: text.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		level: count.nullish(),
		room: text.nullish(),
		building: text.nullish(),
		address: text.nullish(),
		town: text.nullish(),
		postcode: text.nullish(),
		state: text.nullish(),
		country: text.nullish(),
		latitude: text.nullish(),
		longitude: text.nullish(),
		altitude: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
	}),
	'locations.delete': z.null(),
	'itilCategories.list': z.looseObject({
		items: z.array(itilcategoryReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'itilCategories.create': z.looseObject({ id: id, href: text.nullish() }),
	'itilCategories.get': z.looseObject({
		id: id,
		name: text.nullish(),
		completename: text.nullish(),
		level: count.nullish(),
		comment: text.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		group: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		code: text.nullish(),
		is_helpdesk_visible: flag.nullish(),
		ticket_incident_template: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		ticket_request_template: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		change_template: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		problem_template: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		is_incident_visible: flag.nullish(),
		is_request_visible: flag.nullish(),
		is_change_visible: flag.nullish(),
		is_problem_visible: flag.nullish(),
		knowbase_category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
	}),
	'itilCategories.update': z.looseObject({
		id: id,
		name: text.nullish(),
		completename: text.nullish(),
		level: count.nullish(),
		comment: text.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		group: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		code: text.nullish(),
		is_helpdesk_visible: flag.nullish(),
		ticket_incident_template: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		ticket_request_template: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		change_template: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		problem_template: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		is_incident_visible: flag.nullish(),
		is_request_visible: flag.nullish(),
		is_change_visible: flag.nullish(),
		is_problem_visible: flag.nullish(),
		knowbase_category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
	}),
	'itilCategories.setAssignee': z.looseObject({
		id: id,
		name: text.nullish(),
		completename: text.nullish(),
		level: count.nullish(),
		comment: text.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		group: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		code: text.nullish(),
		is_helpdesk_visible: flag.nullish(),
		ticket_incident_template: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		ticket_request_template: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		change_template: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		problem_template: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		is_incident_visible: flag.nullish(),
		is_request_visible: flag.nullish(),
		is_change_visible: flag.nullish(),
		is_problem_visible: flag.nullish(),
		knowbase_category: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
	}),
	'itilCategories.delete': z.null(),
	'projects.list': z.looseObject({
		items: z.array(projectReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'projects.create': z.looseObject({ id: id, href: text.nullish() }),
	'projects.get': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		content: text.nullish(),
		code: text.nullish(),
		priority: count.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		tasks: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					comment: text.nullish(),
					content: text.nullish(),
				}),
			)
			.nullish(),
		costs: z.array(z.looseObject({ id: id.nullish() })).nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		date: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		group: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		plan_start_date: text.nullish(),
		plan_end_date: text.nullish(),
		real_start_date: text.nullish(),
		real_end_date: text.nullish(),
		percent_done: count.nullish(),
		auto_percent_done: flag.nullish(),
		show_on_global_gantt: flag.nullish(),
		is_deleted: flag.nullish(),
		template_name: text.nullish(),
		is_template: flag.nullish(),
		tickets: z.array(z.looseObject({ id: id.nullish() })).nullish(),
		changes: z.array(z.looseObject({ id: id.nullish() })).nullish(),
		problems: z.array(z.looseObject({ id: id.nullish() })).nullish(),
		team: z
			.array(
				z.looseObject({
					id: id.nullish(),
					itemtype: text.nullish(),
					items_id: id.nullish(),
				}),
			)
			.nullish(),
	}),
	'projects.update': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		content: text.nullish(),
		code: text.nullish(),
		priority: count.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		tasks: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					comment: text.nullish(),
					content: text.nullish(),
				}),
			)
			.nullish(),
		costs: z.array(z.looseObject({ id: id.nullish() })).nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		date: text.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		group: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		plan_start_date: text.nullish(),
		plan_end_date: text.nullish(),
		real_start_date: text.nullish(),
		real_end_date: text.nullish(),
		percent_done: count.nullish(),
		auto_percent_done: flag.nullish(),
		show_on_global_gantt: flag.nullish(),
		is_deleted: flag.nullish(),
		template_name: text.nullish(),
		is_template: flag.nullish(),
		tickets: z.array(z.looseObject({ id: id.nullish() })).nullish(),
		changes: z.array(z.looseObject({ id: id.nullish() })).nullish(),
		problems: z.array(z.looseObject({ id: id.nullish() })).nullish(),
		team: z
			.array(
				z.looseObject({
					id: id.nullish(),
					itemtype: text.nullish(),
					items_id: id.nullish(),
				}),
			)
			.nullish(),
	}),
	'projects.delete': z.null(),
	'projectTasks.list': z.looseObject({
		items: z.array(projectTaskReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'projectTasks.create': z.looseObject({ id: id, href: text.nullish() }),
	'projectTasks.get': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		content: text.nullish(),
		project: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		parent_task: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		is_deleted: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		plan_start_date: text.nullish(),
		plan_end_date: text.nullish(),
		real_start_date: text.nullish(),
		real_end_date: text.nullish(),
		planned_duration: count.nullish(),
		real_duration: count.nullish(),
		auto_status: flag.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		percent_done: count.nullish(),
		auto_percent_done: flag.nullish(),
		is_milestone: flag.nullish(),
		team: z
			.array(
				z.looseObject({
					id: id.nullish(),
					itemtype: text.nullish(),
					items_id: id.nullish(),
				}),
			)
			.nullish(),
	}),
	'projectTasks.update': z.looseObject({
		id: id,
		name: text.nullish(),
		comment: text.nullish(),
		content: text.nullish(),
		project: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		parent_task: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		is_deleted: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		plan_start_date: text.nullish(),
		plan_end_date: text.nullish(),
		real_start_date: text.nullish(),
		real_end_date: text.nullish(),
		planned_duration: count.nullish(),
		real_duration: count.nullish(),
		auto_status: flag.nullish(),
		type: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		percent_done: count.nullish(),
		auto_percent_done: flag.nullish(),
		is_milestone: flag.nullish(),
		team: z
			.array(
				z.looseObject({
					id: id.nullish(),
					itemtype: text.nullish(),
					items_id: id.nullish(),
				}),
			)
			.nullish(),
	}),
	'projectTasks.delete': z.null(),
	'projectTeam.list': z.looseObject({
		items: z.array(projectTeamMemberReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'projectTeam.add': z.looseObject({ id: id, href: text.nullish() }),
	'projectTeam.remove': z.null(),
	'projectItems.list': z.looseObject({
		items: z.array(projectLinkReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'projectItems.link': z.looseObject({ id: id, href: text.nullish() }),
	'projectItems.unlink': z.null(),
	'articles.list': z.looseObject({
		items: z.array(articleReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'articles.create': z.looseObject({ id: id, href: text.nullish() }),
	'articles.get': z.looseObject({
		id: id,
		name: text.nullish(),
		content: text.nullish(),
		categories: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		is_faq: flag.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		views: count.nullish(),
		show_in_service_catalog: flag.nullish(),
		description: text.nullish(),
		illustration: text.nullish(),
		is_pinned: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		date_begin: text.nullish(),
		date_end: text.nullish(),
		revisions: z
			.array(
				z.looseObject({
					id: id.nullish(),
					revision: count.nullish(),
					language: text.nullish(),
					date: text.nullish(),
				}),
			)
			.nullish(),
		translations: z
			.array(
				z.looseObject({
					id: id.nullish(),
					language: text.nullish(),
					name: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'articles.update': z.looseObject({
		id: id,
		name: text.nullish(),
		content: text.nullish(),
		categories: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		is_faq: flag.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		views: count.nullish(),
		show_in_service_catalog: flag.nullish(),
		description: text.nullish(),
		illustration: text.nullish(),
		is_pinned: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		date_begin: text.nullish(),
		date_end: text.nullish(),
		revisions: z
			.array(
				z.looseObject({
					id: id.nullish(),
					revision: count.nullish(),
					language: text.nullish(),
					date: text.nullish(),
				}),
			)
			.nullish(),
		translations: z
			.array(
				z.looseObject({
					id: id.nullish(),
					language: text.nullish(),
					name: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'articles.setFaq': z.looseObject({
		id: id,
		name: text.nullish(),
		content: text.nullish(),
		categories: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		is_faq: flag.nullish(),
		entity: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		is_recursive: flag.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		views: count.nullish(),
		show_in_service_catalog: flag.nullish(),
		description: text.nullish(),
		illustration: text.nullish(),
		is_pinned: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
		date_begin: text.nullish(),
		date_end: text.nullish(),
		revisions: z
			.array(
				z.looseObject({
					id: id.nullish(),
					revision: count.nullish(),
					language: text.nullish(),
					date: text.nullish(),
				}),
			)
			.nullish(),
		translations: z
			.array(
				z.looseObject({
					id: id.nullish(),
					language: text.nullish(),
					name: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'articles.delete': z.null(),
	'articleComments.list': z.looseObject({
		items: z.array(articleCommentReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'articleComments.create': z.looseObject({ id: id, href: text.nullish() }),
	'articleComments.get': z.looseObject({
		id: id,
		kbarticle: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		language: text.nullish(),
		comment: text.nullish(),
		parent: z.looseObject({ id: id.nullish() }).nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
	}),
	'articleComments.update': z.looseObject({
		id: id,
		kbarticle: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		language: text.nullish(),
		comment: text.nullish(),
		parent: z.looseObject({ id: id.nullish() }).nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
	}),
	'articleComments.delete': z.null(),
	'articleRevisions.list': z.looseObject({
		items: z.array(articleRevisionReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'articleRevisions.get': z.looseObject({
		id: id,
		kbarticle: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		revision: count.nullish(),
		name: text.nullish(),
		content: text.nullish(),
		language: text.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		date: text.nullish(),
	}),
	'articleCategories.list': z.looseObject({
		items: z.array(articleCategoryReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'notes.list': z.looseObject({
		items: z.array(noteReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'notes.create': z.looseObject({ id: id, href: text.nullish() }),
	'notes.get': z.looseObject({
		id: id,
		itemtype: text.nullish(),
		items_id: id.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user_editor: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		content: text.nullish(),
		visible_from_ticket: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
	}),
	'notes.update': z.looseObject({
		id: id,
		itemtype: text.nullish(),
		items_id: id.nullish(),
		user: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		user_editor: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		content: text.nullish(),
		visible_from_ticket: flag.nullish(),
		date_creation: text.nullish(),
		date_mod: text.nullish(),
	}),
	'notes.delete': z.null(),
	'slas.list': z.looseObject({
		items: z.array(slaReply),
		start: count.nullish(),
		total: count.nullish(),
	}),
	'trash.restore': z.looseObject({
		id: id,
		name: text.nullish(),
		is_deleted: flag.nullish(),
	}),
	'trash.purge': z.null(),
};
