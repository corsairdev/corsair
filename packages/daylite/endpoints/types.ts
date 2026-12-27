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
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	)
	.describe('A time with its offset, such as 2027-01-04T12:00:00Z.');
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
// Daylite names a record by its address, such as /v1/contacts/1000. Its own
// operations take the number too.
export const link = z
	.string()
	.regex(/^\/v1\/[a-z_]+\/[\w-]{1,64}$/)
	.describe('The address of a record, such as /v1/contacts/1000.');
export const idOf = (type: string) =>
	z
		.union([
			z.number().int().min(1),
			z.string().regex(new RegExp('^(/v1/' + type + '/)?[1-9]\\d*$')),
		])
		.transform((v) => String(v).split('/').at(-1)!)
		.describe(
			'Its number, or its whole address such as /v1/' + type + '/1000.',
		);
// A time on the clock of the appointment, so it has no offset.
const clockTime = z
	.string()
	.regex(/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/)
	.refine((v) => exists(v), 'Use a date that exists');
// An array would replace the whole list. Adding and removing leaves the rest.
const change = <T extends z.ZodType>(item: T) =>
	z
		.strictObject({
			add: z.array(item).min(1).optional(),
			remove: z.array(item).min(1).optional(),
		})
		.refine(
			(v) => v.add !== undefined || v.remove !== undefined,
			'Give add, remove or both',
		)
		.describe('Entries to add or to remove. The others stay.');
// Reads write these with a capital, and writes take them without one.
const recordKind = z
	.string()
	.transform((v) => v.toLowerCase())
	.pipe(
		z.enum([
			'contact',
			'company',
			'opportunity',
			'project',
			'task',
			'appointment',
			'group',
			'note',
			'email',
		]),
	);
const created = z.looseObject({ location: z.string() });
// Most updates answer with nothing, some with the address of the record.
const updated = z.looseObject({ location: z.string().nullish() }).nullable();
const some = <T extends z.ZodType>(schema: T) =>
	schema.refine(
		// An update without a single field would change nothing and still look done.
		(v) => Object.values(v as object).some((x) => x !== undefined),
		'Send at least one field',
	);
// Anything Daylite would do with a second operator is to ignore it.
const oneOperator = (v: object) =>
	Object.values(v).filter((x) => x !== undefined).length === 1;
const ONE = 'Use one operator for each field. Daylite ignores the others';
const textIs = z
	.strictObject({
		equal: z.string().optional(),
		not_equal: z.string().optional(),
		equal_ignore_case: z.string().optional(),
		starts_with: z.string().optional(),
		does_not_start_with: z.string().optional(),
		ends_with: z.string().optional(),
		does_not_end_with: z.string().optional(),
		contains: z.string().optional(),
		does_not_contain: z.string().optional(),
		any: z.array(z.string()).min(1).optional(),
		not_any: z.array(z.string()).min(1).optional(),
		any_ignore_case: z.array(z.string()).min(1).optional(),
		blank: z.literal(true).describe('The field is empty.').optional(),
		not_blank: z.literal(true).describe('The field is not empty.').optional(),
	})
	.refine(oneOperator, ONE);
const switchIs = z
	.strictObject({
		equal: z.boolean().optional(),
		not_equal: z.boolean().optional(),
		blank: z.literal(true).describe('The field is empty.').optional(),
		not_blank: z.literal(true).describe('The field is not empty.').optional(),
	})
	.refine(oneOperator, ONE);
const dayIs = z
	.strictObject({
		equal: day.optional(),
		not_equal: day.optional(),
		less_than: day.optional(),
		less_than_equal: day.optional(),
		greater_than: day.optional(),
		greater_than_equal: day.optional(),
		in_range: z.tuple([day, day]).optional(),
		not_in_range: z.tuple([day, day]).optional(),
		any: z.array(day).min(1).optional(),
		not_any: z.array(day).min(1).optional(),
		blank: z.literal(true).describe('The field is empty.').optional(),
		not_blank: z.literal(true).describe('The field is not empty.').optional(),
	})
	.refine(oneOperator, ONE);
const imageIs = z
	.strictObject({
		blank: z.literal(true).describe('The field is empty.').optional(),
		not_blank: z.literal(true).describe('The field is not empty.').optional(),
	})
	.refine(oneOperator, ONE);
const keywordIs = z
	.strictObject({
		equal: z.string().optional(),
		equal_ignore_case: z.string().optional(),
		starts_with: z.string().optional(),
		ends_with: z.string().optional(),
		contains: z.string().optional(),
		any: z.array(z.string()).min(1).optional(),
	})
	.refine(oneOperator, ONE);
const extraIs = z.strictObject({
	equal: z.record(z.string(), z.json()).optional(),
	not_equal: z.record(z.string(), z.json()).optional(),
	equal_ignore_case: z.record(z.string(), z.json()).optional(),
	starts_with: z.record(z.string(), z.json()).optional(),
	does_not_start_with: z.record(z.string(), z.json()).optional(),
	ends_with: z.record(z.string(), z.json()).optional(),
	does_not_end_with: z.record(z.string(), z.json()).optional(),
	contains: z.record(z.string(), z.json()).optional(),
	does_not_contain: z.record(z.string(), z.json()).optional(),
	less_than: z.record(z.string(), z.json()).optional(),
	less_than_equal: z.record(z.string(), z.json()).optional(),
	greater_than: z.record(z.string(), z.json()).optional(),
	greater_than_equal: z.record(z.string(), z.json()).optional(),
});
const partIs = z
	.strictObject({
		any: z.record(z.string(), z.json()).optional(),
		not_any: z.record(z.string(), z.json()).optional(),
		blank: z.literal(true).describe('The field is empty.').optional(),
		not_blank: z.literal(true).describe('The field is not empty.').optional(),
	})
	.refine(oneOperator, ONE);
const linkedIs = z
	.strictObject({ any: z.record(z.string(), z.json()).optional() })
	.refine(oneOperator, ONE);
const textIs2 = z
	.strictObject({
		equal: z.string().optional(),
		not_equal: z.string().optional(),
		equal_ignore_case: z.string().optional(),
		starts_with: z.string().optional(),
		does_not_start_with: z.string().optional(),
		ends_with: z.string().optional(),
		does_not_end_with: z.string().optional(),
		contains: z.string().optional(),
		does_not_contain: z.string().optional(),
		any: z.array(z.string()).min(1).optional(),
		not_any: z.array(z.string()).min(1).optional(),
		blank: z.literal(true).describe('The field is empty.').optional(),
		not_blank: z.literal(true).describe('The field is not empty.').optional(),
	})
	.refine(oneOperator, ONE);
const recordIs = z
	.strictObject({
		equal: z.string().optional(),
		not_equal: z.string().optional(),
	})
	.refine(oneOperator, ONE);
const numberIs = z
	.strictObject({
		equal: z.number().int().optional(),
		not_equal: z.number().int().optional(),
		less_than: z.number().int().optional(),
		less_than_equal: z.number().int().optional(),
		greater_than: z.number().int().optional(),
		greater_than_equal: z.number().int().optional(),
		in_range: z.tuple([z.number().int(), z.number().int()]).optional(),
		not_in_range: z.tuple([z.number().int(), z.number().int()]).optional(),
		any: z.array(z.number().int()).min(1).optional(),
		not_any: z.array(z.number().int()).min(1).optional(),
		blank: z.literal(true).describe('The field is empty.').optional(),
		not_blank: z.literal(true).describe('The field is not empty.').optional(),
	})
	.refine(oneOperator, ONE);
const personIs = z
	.strictObject({
		equal: z.string().optional(),
		not_equal: z.string().optional(),
		any: z.array(z.string()).min(1).optional(),
		not_any: z.array(z.string()).min(1).optional(),
		blank: z.literal(true).describe('The field is empty.').optional(),
		not_blank: z.literal(true).describe('The field is not empty.').optional(),
	})
	.refine(oneOperator, ONE);
const timeIs = z
	.strictObject({
		equal: moment.optional(),
		not_equal: moment.optional(),
		less_than: moment.optional(),
		less_than_equal: moment.optional(),
		greater_than: moment.optional(),
		greater_than_equal: moment.optional(),
		in_range: z.tuple([moment, moment]).optional(),
		not_in_range: z.tuple([moment, moment]).optional(),
		any: z.array(moment).min(1).optional(),
		not_any: z.array(moment).min(1).optional(),
		blank: z.literal(true).describe('The field is empty.').optional(),
		not_blank: z.literal(true).describe('The field is not empty.').optional(),
	})
	.refine(oneOperator, ONE);
const choiceIs = z
	.strictObject({
		equal: z.string().optional(),
		not_equal: z.string().optional(),
		any: z.array(z.string()).min(1).optional(),
		not_any: z.array(z.string()).min(1).optional(),
	})
	.refine(oneOperator, ONE);
const totalIs = z
	.strictObject({
		equal: z.number().int().optional(),
		not_equal: z.number().int().optional(),
		less_than: z.number().int().optional(),
		less_than_equal: z.number().int().optional(),
		greater_than: z.number().int().optional(),
		greater_than_equal: z.number().int().optional(),
		in_range: z.tuple([z.number().int(), z.number().int()]).optional(),
		not_in_range: z.tuple([z.number().int(), z.number().int()]).optional(),
		any: z.array(z.number().int()).min(1).optional(),
		not_any: z.array(z.number().int()).min(1).optional(),
	})
	.refine(oneOperator, ONE);
const oneLinkedIs = z
	.strictObject({
		any: z.record(z.string(), z.json()).optional(),
		blank: z.literal(true).describe('The field is empty.').optional(),
		not_blank: z.literal(true).describe('The field is not empty.').optional(),
	})
	.refine(oneOperator, ONE);
const roleLinkIs = z
	.strictObject({
		equal: z.string().optional(),
		not_equal: z.string().optional(),
		any: z.record(z.string(), z.json()).optional(),
	})
	.refine(oneOperator, ONE);
const keywordsEntry = z.string();
const emailsEntry = z.strictObject({
	label: z
		.string()
		.max(32)
		.optional()
		.describe('Label, e.g. `Work`. Created if it does not exist.'),
	address: z
		.string()
		.describe('Email address. Entries are matched by address.'),
	note: z.string().max(1024).optional().describe('Note.'),
	ordering: z
		.number()
		.int()
		.optional()
		.describe(
			'Position of this entry in the list. `0` (the default) sorts last.',
		),
});
const urlsEntry = z.strictObject({
	label: z
		.string()
		.max(32)
		.optional()
		.describe('Label, e.g. `Work`. Created if it does not exist.'),
	url: z.string().max(1024).describe('URL. Entries are matched by URL.'),
	note: z.string().max(1024).optional().describe('Note.'),
	ordering: z
		.number()
		.int()
		.optional()
		.describe(
			'Position of this entry in the list. `0` (the default) sorts last.',
		),
});
const socialProfilesEntry = z.strictObject({
	label: z
		.string()
		.max(32)
		.optional()
		.describe('Label, e.g. `Personal`. Created if it does not exist.'),
	service: z
		.string()
		.optional()
		.describe(
			'Service name, e.g. `Twitter`, `Facebook`, `LinkedIn`, `Skype`. Any other value is stored as a custom service.',
		),
	username: z.string().optional().describe('Username on the service.'),
	ordering: z
		.number()
		.int()
		.optional()
		.describe(
			'Position of this entry in the list. `0` (the default) sorts last.',
		),
});
const phoneNumbersEntry = z.strictObject({
	label: z
		.string()
		.max(32)
		.optional()
		.describe('Label, e.g. `Mobile`. Created if it does not exist.'),
	number: z
		.string()
		.max(32)
		.describe('Phone number. Entries are matched by number.'),
	format: z
		.enum(['E.164', 'free-form'])
		.optional()
		.describe(
			'`E.164` or `free-form`. Detected automatically when omitted. `E.164` numbers are stored in international format.',
		),
	note: z.string().optional().describe('Note.'),
	ordering: z
		.number()
		.int()
		.optional()
		.describe(
			'Position of this entry in the list. `0` (the default) sorts last.',
		),
});
const addressesEntry = z.strictObject({
	label: z
		.string()
		.max(32)
		.optional()
		.describe('Label, e.g. `Work`. Created if it does not exist.'),
	street: z.string().max(128).optional().describe('Street.'),
	city: z.string().max(128).optional().describe('City.'),
	state: z.string().max(128).optional().describe('State or province.'),
	postal_code: z.string().max(32).optional().describe('Postal or ZIP code.'),
	country: z.string().max(128).optional().describe('Country.'),
	note: z.string().optional().describe('Note.'),
	ordering: z
		.number()
		.int()
		.optional()
		.describe(
			'Position of this entry in the list. `0` (the default) sorts last.',
		),
});
const companiesEntry = z.strictObject({
	company: link.describe('Reference, e.g. `/v1/companies/1000`. Required.'),
	title: z.string().max(128).optional().describe('Job title at the company.'),
	department: z.string().max(128).optional().describe('Department.'),
	role: z
		.string()
		.optional()
		.describe('Role name, e.g. `Employee`. Created if it does not exist.'),
	default: z
		.boolean()
		.optional()
		.describe("Whether this is the contact's default company."),
});
const opportunitiesEntry = z.strictObject({
	opportunity: link.describe(
		'Reference, e.g. `/v1/opportunities/1000`. Required.',
	),
	title: z.string().max(128).optional().describe('Title on the opportunity.'),
	role: z
		.string()
		.optional()
		.describe(
			'Role name, e.g. `Decision Maker`. Created if it does not exist.',
		),
});
const projectsEntry = z.strictObject({
	project: link.describe('Reference, e.g. `/v1/projects/1000`. Required.'),
	title: z.string().max(128).optional().describe('Title on the project.'),
	role: z
		.string()
		.optional()
		.describe('Role name. Created if it does not exist.'),
});
const contactsEntry = z.strictObject({
	contact: link.describe('Reference, e.g. `/v1/contacts/1001`. Required.'),
	relationship_type: link
		.optional()
		.describe(
			'Optional relationship type reference, e.g. `/v1/relationship_types/3000`.',
		),
});
const appointmentsEntry = z.strictObject({
	appointment: link.describe('Reference, e.g. `/v1/appointments/1000`.'),
});
const groupsEntry = z.strictObject({
	group: link.describe('Reference, e.g. `/v1/groups/1000`.'),
});
const notesEntry = z.strictObject({
	note: link.describe('Reference, e.g. `/v1/notes/1000`.'),
});
const tasksEntry = z.strictObject({
	task: link.describe('Reference, e.g. `/v1/tasks/1000`.'),
});
const formsEntry = z.strictObject({
	form: link.describe('Reference, e.g. `/v1/forms/1000`.'),
});
const emailMessagesEntry = z.strictObject({
	email_message: link.describe('Reference, e.g. `/v1/emails/1000`.'),
});
const emailsEntry2 = z.strictObject({
	label: z.string().optional(),
	address: z.string(),
	note: z.string().optional(),
});
const urlsEntry2 = z.strictObject({
	label: z.string().optional(),
	url: z.string(),
	note: z.string().optional(),
});
const socialProfilesEntry2 = z.strictObject({
	label: z.string().optional(),
	service: z.string().optional(),
	username: z.string().optional(),
});
const phoneNumbersEntry2 = z.strictObject({
	label: z.string().optional(),
	format: z.string().optional().describe('`free-form` or `E.164`'),
	number: z.string().describe('+18008675309'),
	note: z.string().optional(),
});
const addressesEntry2 = z.strictObject({
	label: z.string().optional(),
	street: z.string().optional(),
	city: z.string().optional(),
	state: z.string().optional(),
	postal_code: z.string().optional(),
	country: z.string().optional(),
	note: z.string().optional(),
});
const contactsEntry2 = z.strictObject({
	contact: link.describe('Example: `/v1/contacts/5001`'),
	role: z.string().optional(),
	title: z.string().optional(),
	department: z.string().optional(),
});
const opportunitiesEntry2 = z.strictObject({
	opportunity: link.describe('opportunity reference'),
	title: z.string().optional(),
	role: z.string().optional(),
});
const projectsEntry2 = z.strictObject({
	project: link.describe('project reference'),
	title: z.string().optional(),
	role: z.string().optional(),
});
const companiesEntry2 = z.strictObject({
	company: link.describe('Company reference'),
	direction: z
		.string()
		.optional()
		.describe('Direction of the link. Example: `forward`'),
});
const appointmentsEntry2 = z.strictObject({
	appointment: link.describe('appointment reference'),
});
const formsEntry2 = z.strictObject({ form: link.describe('form reference') });
const notesEntry2 = z.strictObject({ note: link.describe('note reference') });
const tasksEntry2 = z.strictObject({ task: link.describe('task reference') });
const groupsEntry2 = z.strictObject({
	group: link.describe('group reference'),
});
const contactsEntry3 = z.strictObject({
	contact: link.describe('Contact reference'),
	role: z.string().optional(),
	title: z.string().optional(),
});
const companiesEntry3 = z.strictObject({
	company: link.describe('Company reference'),
	role: z.string().optional(),
	title: z.string().optional(),
});
const contactsEntry4 = z.strictObject({
	contact: link.describe('Reference, e.g. `/v1/contacts/1000`.'),
});
const companiesEntry4 = z.strictObject({
	company: link.describe('Reference, e.g. `/v1/companies/1000`.'),
});
const opportunitiesEntry3 = z.strictObject({
	opportunity: link.describe('Reference, e.g. `/v1/opportunities/1000`.'),
});
const projectsEntry3 = z.strictObject({
	project: link.describe('Reference, e.g. `/v1/projects/1000`.'),
});
const valuesEntry = z.strictObject({
	name: z
		.string()
		.optional()
		.describe(
			'Name of the field, as defined in the form definition. Required.',
		),
	value: z
		.json()
		.optional()
		.describe(
			'The value for text, number, decimal, currency, date, time, date & time and checkbox fields. Numbers must be JSON numbers, not strings.',
		),
	values: z
		.array(z.string())
		.optional()
		.describe(
			"Option names for popup, combo box and multiple-checkbox fields. Use options from the field's definition.",
		),
});
const invitationsEntry = z.strictObject({
	invitee: link.describe(
		'Reference of the user or contact to invite, e.g. `/v1/users/1000` or `/v1/contacts/2000`. Required.',
	),
	status: z
		.enum(['unsent', 'pending', 'accepted', 'declined'])
		.optional()
		.describe('Response status. Defaults to `pending` for users.'),
	note: z.string().optional().describe('Note for the invitee.'),
});
const formField = z.strictObject({
	name: z.string().max(256).describe('Field name. Required.'),
	type: z
		.enum([
			'text',
			'number',
			'float',
			'money',
			'date',
			'time',
			'date_time',
			'checkbox',
			'option',
			'combo',
			'multiple_checkboxes',
		])
		.describe('Field type. Required.'),
	description: z.string().optional().describe('Description of the field.'),
	options: z
		.array(z.string())
		.optional()
		.describe(
			'Option names, for `option` (popup), `combo` and `multiple_checkboxes` fields.',
		),
	default: z
		.json()
		.optional()
		.describe(
			'Default value. For option fields, the name of the default option.',
		),
});
const contactsFilter = z.strictObject({
	prefix: textIs.optional(),
	first_name: textIs.optional(),
	middle_name: textIs.optional(),
	last_name: textIs.optional(),
	full_name: textIs.optional(),
	suffix: textIs.optional(),
	alias: textIs.optional(),
	nickname: textIs.optional(),
	tagline: textIs.optional(),
	flagged: switchIs.optional(),
	birthday: dayIs.optional(),
	anniversary: dayIs.optional(),
	image: imageIs.optional(),
	category: textIs.optional(),
	keywords: keywordIs.optional(),
	extra_fields: extraIs.optional(),
	email_addresses: partIs.optional(),
	urls: partIs.optional(),
	social_profiles: partIs.optional(),
	phone_numbers: partIs.optional(),
	addresses: partIs.optional(),
	companies: linkedIs.optional(),
	opportunities: linkedIs.optional(),
	projects: linkedIs.optional(),
	role: textIs2.optional(),
	appointments: linkedIs.optional(),
	notes: linkedIs.optional(),
	tasks: linkedIs.optional(),
	groups: linkedIs.optional(),
	forms: linkedIs.optional(),
	email_messages: linkedIs.optional(),
	contact: recordIs.optional(),
	contact_id: numberIs.optional(),
	user: personIs.optional(),
	owner: personIs.optional(),
	creator: personIs.optional(),
	create_date: timeIs.optional(),
	modify_date: timeIs.optional(),
});
const companiesFilter = z.strictObject({
	name: textIs.optional(),
	tagline: textIs.optional(),
	ticker_symbol: textIs.optional(),
	sic_code: textIs.optional(),
	number_of_employees: numberIs.optional(),
	flagged: switchIs.optional(),
	image: imageIs.optional(),
	category: textIs.optional(),
	keywords: keywordIs.optional(),
	type: textIs.optional(),
	industry: textIs.optional(),
	region: textIs.optional(),
	extra_fields: extraIs.optional(),
	email_addresses: partIs.optional(),
	urls: partIs.optional(),
	social_profiles: partIs.optional(),
	phone_numbers: partIs.optional(),
	addresses: partIs.optional(),
	contacts: linkedIs.optional(),
	opportunities: linkedIs.optional(),
	projects: linkedIs.optional(),
	role: textIs2.optional(),
	appointments: linkedIs.optional(),
	notes: linkedIs.optional(),
	tasks: linkedIs.optional(),
	groups: linkedIs.optional(),
	forms: linkedIs.optional(),
	email_messages: linkedIs.optional(),
	company: recordIs.optional(),
	company_id: numberIs.optional(),
	owner: personIs.optional(),
	creator: personIs.optional(),
	create_date: timeIs.optional(),
	modify_date: timeIs.optional(),
});
const opportunitiesFilter = z.strictObject({
	name: textIs.optional(),
	state: choiceIs.optional(),
	type: textIs.optional(),
	probability: numberIs.optional(),
	priority: numberIs.optional(),
	total: totalIs.optional(),
	forecasted: timeIs.optional(),
	start: timeIs.optional(),
	end: timeIs.optional(),
	category: textIs.optional(),
	keywords: keywordIs.optional(),
	extra_fields: extraIs.optional(),
	contacts: linkedIs.optional(),
	companies: linkedIs.optional(),
	role: textIs2.optional(),
	appointments: linkedIs.optional(),
	notes: linkedIs.optional(),
	tasks: linkedIs.optional(),
	groups: linkedIs.optional(),
	forms: linkedIs.optional(),
	email_messages: linkedIs.optional(),
	opportunity: recordIs.optional(),
	opportunity_id: numberIs.optional(),
	owner: personIs.optional(),
	creator: personIs.optional(),
	create_date: timeIs.optional(),
	modify_date: timeIs.optional(),
});
const projectsFilter = z.strictObject({
	name: textIs.optional(),
	status: choiceIs.optional(),
	priority: numberIs.optional(),
	estimated_time: numberIs.optional(),
	due: timeIs.optional(),
	started: timeIs.optional(),
	completed: timeIs.optional(),
	category: textIs.optional(),
	keywords: keywordIs.optional(),
	extra_fields: extraIs.optional(),
	contacts: linkedIs.optional(),
	companies: linkedIs.optional(),
	opportunity: oneLinkedIs.optional(),
	role: textIs2.optional(),
	appointments: linkedIs.optional(),
	notes: linkedIs.optional(),
	tasks: linkedIs.optional(),
	groups: linkedIs.optional(),
	forms: linkedIs.optional(),
	email_messages: linkedIs.optional(),
	project: recordIs.optional(),
	project_id: numberIs.optional(),
	owner: personIs.optional(),
	creator: personIs.optional(),
	create_date: timeIs.optional(),
	modify_date: timeIs.optional(),
});
const tasksFilter = z.strictObject({
	title: textIs.optional(),
	details: textIs.optional(),
	location: textIs.optional(),
	type: choiceIs.optional(),
	status: choiceIs.optional(),
	priority: choiceIs.optional(),
	due: timeIs.optional(),
	started: timeIs.optional(),
	completed: timeIs.optional(),
	estimated_time: numberIs.optional(),
	category: textIs.optional(),
	keywords: keywordIs.optional(),
	appointments: linkedIs.optional(),
	contacts: linkedIs.optional(),
	companies: linkedIs.optional(),
	opportunities: linkedIs.optional(),
	projects: linkedIs.optional(),
	groups: linkedIs.optional(),
	notes: linkedIs.optional(),
	forms: linkedIs.optional(),
	email_messages: linkedIs.optional(),
	task: recordIs.optional(),
	task_id: numberIs.optional(),
	owner: personIs.optional(),
	creator: personIs.optional(),
	create_date: timeIs.optional(),
	modify_date: timeIs.optional(),
});
const appointmentsFilter = z.strictObject({
	subject: textIs.optional(),
	location: textIs.optional(),
	type: choiceIs.optional(),
	status: choiceIs.optional(),
	utc_start: timeIs.optional(),
	utc_end: timeIs.optional(),
	category: textIs.optional(),
	keywords: keywordIs.optional(),
	invitations: partIs.optional(),
	resources: linkedIs.optional(),
	contacts: linkedIs.optional(),
	companies: linkedIs.optional(),
	opportunities: linkedIs.optional(),
	projects: linkedIs.optional(),
	tasks: linkedIs.optional(),
	groups: linkedIs.optional(),
	notes: linkedIs.optional(),
	forms: linkedIs.optional(),
	email_messages: linkedIs.optional(),
	appointment: recordIs.optional(),
	appointment_id: numberIs.optional(),
	owner: personIs.optional(),
	creator: personIs.optional(),
	create_date: timeIs.optional(),
	modify_date: timeIs.optional(),
});
const notesFilter = z.strictObject({
	title: textIs.optional(),
	category: textIs.optional(),
	keywords: keywordIs.optional(),
	appointments: linkedIs.optional(),
	contacts: linkedIs.optional(),
	companies: linkedIs.optional(),
	opportunities: linkedIs.optional(),
	projects: linkedIs.optional(),
	tasks: linkedIs.optional(),
	groups: linkedIs.optional(),
	forms: linkedIs.optional(),
	email_messages: linkedIs.optional(),
	note: recordIs.optional(),
	note_id: numberIs.optional(),
	owner: personIs.optional(),
	creator: personIs.optional(),
	create_date: timeIs.optional(),
	modify_date: timeIs.optional(),
});
const groupsFilter = z.strictObject({
	name: textIs.optional(),
	details: textIs.optional(),
	category: textIs.optional(),
	keywords: keywordIs.optional(),
	extra_fields: extraIs.optional(),
	appointments: linkedIs.optional(),
	contacts: linkedIs.optional(),
	companies: linkedIs.optional(),
	opportunities: linkedIs.optional(),
	projects: linkedIs.optional(),
	tasks: linkedIs.optional(),
	notes: linkedIs.optional(),
	forms: linkedIs.optional(),
	email_messages: linkedIs.optional(),
	group: recordIs.optional(),
	group_id: numberIs.optional(),
	owner: personIs.optional(),
	creator: personIs.optional(),
	create_date: timeIs.optional(),
	modify_date: timeIs.optional(),
});
const formsFilter = z.strictObject({
	keywords: keywordIs.optional(),
	form_definition: linkedIs.optional(),
	form_values: linkedIs.optional(),
	appointments: linkedIs.optional(),
	contacts: linkedIs.optional(),
	companies: linkedIs.optional(),
	opportunities: linkedIs.optional(),
	projects: linkedIs.optional(),
	tasks: linkedIs.optional(),
	groups: linkedIs.optional(),
	notes: linkedIs.optional(),
	email_messages: linkedIs.optional(),
	form: recordIs.optional(),
	form_id: numberIs.optional(),
	owner: personIs.optional(),
	create_date: timeIs.optional(),
	modify_date: timeIs.optional(),
});
const filesFilter = z.strictObject({
	name: textIs.optional(),
	title: textIs.optional(),
	extension: textIs.optional(),
	note: textIs.optional(),
	size: numberIs.optional(),
	email_messages: linkedIs.optional(),
	owner: personIs.optional(),
	create_date: timeIs.optional(),
	modify_date: timeIs.optional(),
});
const emailsFilter = z.strictObject({
	subject: textIs.optional(),
	message_id: textIs.optional(),
	date: timeIs.optional(),
	category: textIs.optional(),
	keywords: keywordIs.optional(),
	appointments: linkedIs.optional(),
	contacts: linkedIs.optional(),
	companies: linkedIs.optional(),
	opportunities: linkedIs.optional(),
	projects: linkedIs.optional(),
	tasks: linkedIs.optional(),
	groups: linkedIs.optional(),
	notes: linkedIs.optional(),
	forms: linkedIs.optional(),
	email_message: recordIs.optional(),
	email_id: numberIs.optional(),
	owner: personIs.optional(),
	creator: personIs.optional(),
	create_date: timeIs.optional(),
	modify_date: timeIs.optional(),
});
const rolesFilter = z.strictObject({
	title: textIs.optional(),
	department: textIs.optional(),
	contact: roleLinkIs.optional(),
	company: roleLinkIs.optional(),
	opportunity: roleLinkIs.optional(),
	project: roleLinkIs.optional(),
	type: roleLinkIs.optional(),
	role_id: numberIs.optional(),
});
const roleTypesFilter = z.strictObject({
	role_name: textIs.optional(),
	is_active: switchIs.optional(),
	for_contact: switchIs.optional(),
	for_company: switchIs.optional(),
	for_opportunity: switchIs.optional(),
	for_project: switchIs.optional(),
});
const relationshipsFilter = z.strictObject({
	source_contact: recordIs.optional(),
	destination_contact: recordIs.optional(),
	source_company: recordIs.optional(),
	destination_company: recordIs.optional(),
	relationship_type: oneLinkedIs.optional(),
	details: textIs.optional(),
	relationship_id: numberIs.optional(),
});
const relationshipTypesFilter = z.strictObject({
	forward: textIs.optional(),
	reverse: textIs.optional(),
	forward_title: textIs.optional(),
	reverse_title: textIs.optional(),
	is_active: switchIs.optional(),
	for_contact: switchIs.optional(),
	for_company: switchIs.optional(),
});
const resourcesFilter = z.strictObject({
	name: textIs.optional(),
	location: textIs.optional(),
	details: textIs.optional(),
	is_active: switchIs.optional(),
	resource_id: numberIs.optional(),
});
const usersFilter = z.strictObject({
	login: textIs.optional(),
	is_active: switchIs.optional(),
	contact: oneLinkedIs.optional(),
	user_id: numberIs.optional(),
});
// The fields differ by type, and each search has them written out.
const filterOf = z.record(z.string(), z.record(z.string(), z.json()));
export const fits = (type: string, id: string | number) =>
	!String(id).startsWith('/') || String(id).startsWith('/v1/' + type + '/');
export const numberOf = (id: string | number) => String(id).split('/').at(-1)!;

const accountGetInput = z.strictObject({});
const contactsListInput = z.strictObject({
	include_trash: z
		.boolean()
		.optional()
		.describe('Set to `true` to include contacts that are in the trash.'),
});
const contactsGetInput = z.strictObject({
	id: idOf('contacts'),
	short_mode: z
		.boolean()
		.optional()
		.describe(
			'Return a smaller version of the record that leaves out lists and linked records.',
		),
});
const contactsSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([contactsFilter, z.array(contactsFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const contactsCreateInput = z.strictObject({
	body: z
		.strictObject({
			prefix: z
				.string()
				.max(128)
				.optional()
				.describe('Salutation, e.g. "Mr." or "Dr.".'),
			individual_salutation: z
				.string()
				.max(512)
				.optional()
				.describe('How to address the contact in letters, e.g. "Dear John".'),
			first_name: z.string().max(256).optional().describe('First name.'),
			middle_name: z.string().max(256).optional().describe('Middle name(s).'),
			last_name: z.string().max(256).optional().describe('Last name.'),
			suffix: z
				.string()
				.max(64)
				.optional()
				.describe('Name suffix, e.g. "Jr." or "PhD".'),
			alias: z.string().max(512).optional().describe('Legal alias.'),
			nickname: z.string().max(256).optional().describe('Casual nickname.'),
			birthday: day
				.optional()
				.describe(
					'Birthday as `YYYY-MM-DD`. Use `0000` as the year when it is unknown, e.g. `0000-06-03`.',
				),
			anniversary: day
				.optional()
				.describe(
					'Anniversary as `YYYY-MM-DD`. Use `0000` as the year when it is unknown.',
				),
			flagged: z
				.boolean()
				.optional()
				.describe('Whether the contact is flagged.'),
			tagline: z.string().max(512).optional().describe('Tagline.'),
			hobbies: z.string().max(1024).optional().describe('Hobbies.'),
			category: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Category name. Created if it does not exist. null clears it.',
				),
			keywords: z
				.array(keywordsEntry)
				.min(1)
				.optional()
				.describe(
					'List of keyword names (max 64). Keywords that do not exist are created.',
				),
			extra_fields: z
				.strictObject({
					'com.marketcircle.daylite/extra1': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra2': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra3': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra4': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra5': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra6': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra7': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra8': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra9': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra10': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra11': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra12': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra_date_1': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_2': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_3': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_4': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
				})
				.nullable()
				.optional()
				.describe(
					"Extra (custom) field values, keyed by the field's default identifier even if it has been renamed. Each value is an object with a `value` key. Fields you leave out are not changed; send `null` or `{}` to clear all of them.",
				),
			emails: z
				.array(emailsEntry)
				.min(1)
				.optional()
				.describe('Email addresses of the contact.'),
			urls: z
				.array(urlsEntry)
				.min(1)
				.optional()
				.describe('Websites of the contact.'),
			social_profiles: z
				.array(socialProfilesEntry)
				.min(1)
				.optional()
				.describe('Social profiles of the contact.'),
			phone_numbers: z
				.array(phoneNumbersEntry)
				.min(1)
				.optional()
				.describe('Phone numbers of the contact.'),
			addresses: z
				.array(addressesEntry)
				.min(1)
				.optional()
				.describe('Postal addresses of the contact.'),
			details: z
				.string()
				.max(8000)
				.optional()
				.describe(
					'Short notes about the contact. For longer text, link a note.',
				),
			companies: z
				.array(companiesEntry)
				.min(1)
				.optional()
				.describe('Companies the contact works for (roles).'),
			opportunities: z
				.array(opportunitiesEntry)
				.min(1)
				.optional()
				.describe('Opportunities the contact is involved in (roles).'),
			projects: z
				.array(projectsEntry)
				.min(1)
				.optional()
				.describe('Projects the contact is involved in (roles).'),
			contacts: z
				.array(contactsEntry)
				.min(1)
				.optional()
				.describe('Other contacts this contact is related to.'),
			appointments: z
				.array(appointmentsEntry)
				.min(1)
				.optional()
				.describe('Appointments linked to the contact.'),
			groups: z
				.array(groupsEntry)
				.min(1)
				.optional()
				.describe('Groups linked to the contact.'),
			notes: z
				.array(notesEntry)
				.min(1)
				.optional()
				.describe('Notes linked to the contact.'),
			tasks: z
				.array(tasksEntry)
				.min(1)
				.optional()
				.describe('Tasks linked to the contact.'),
			forms: z
				.array(formsEntry)
				.min(1)
				.optional()
				.describe('Forms linked to the contact.'),
			email_messages: z
				.array(emailMessagesEntry)
				.min(1)
				.optional()
				.describe(
					'Emails to link to the contact. Write-only: linked emails are not returned on the contact; use `{type}/{id}/emails` instead.',
				),
			owner: link
				.optional()
				.describe(
					'Reference to the user responsible for the contact, e.g. `/v1/users/1000`. Defaults to the user making the request.',
				),
		})
		.refine((v) => Object.values(v).some((x) => x !== undefined), {
			path: [],
			message: 'Send at least one field',
		})
		.optional(),
});
const contactsUpdateInput = z.strictObject({
	id: idOf('contacts'),
	body: some(
		z.strictObject({
			prefix: z
				.string()
				.max(128)
				.optional()
				.describe('Salutation, e.g. "Mr." or "Dr.".'),
			individual_salutation: z
				.string()
				.max(512)
				.optional()
				.describe('How to address the contact in letters, e.g. "Dear John".'),
			first_name: z.string().max(256).optional().describe('First name.'),
			middle_name: z.string().max(256).optional().describe('Middle name(s).'),
			last_name: z.string().max(256).optional().describe('Last name.'),
			suffix: z
				.string()
				.max(64)
				.optional()
				.describe('Name suffix, e.g. "Jr." or "PhD".'),
			alias: z.string().max(512).optional().describe('Legal alias.'),
			nickname: z.string().max(256).optional().describe('Casual nickname.'),
			birthday: day
				.optional()
				.describe(
					'Birthday as `YYYY-MM-DD`. Use `0000` as the year when it is unknown, e.g. `0000-06-03`.',
				),
			anniversary: day
				.optional()
				.describe(
					'Anniversary as `YYYY-MM-DD`. Use `0000` as the year when it is unknown.',
				),
			flagged: z
				.boolean()
				.optional()
				.describe('Whether the contact is flagged.'),
			tagline: z.string().max(512).optional().describe('Tagline.'),
			hobbies: z.string().max(1024).optional().describe('Hobbies.'),
			category: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Category name. Created if it does not exist. null clears it.',
				),
			keywords: change(keywordsEntry)
				.optional()
				.describe(
					'List of keyword names (max 64). Keywords that do not exist are created.',
				),
			extra_fields: z
				.strictObject({
					'com.marketcircle.daylite/extra1': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra2': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra3': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra4': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra5': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra6': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra7': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra8': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra9': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra10': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra11': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra12': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra_date_1': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_2': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_3': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_4': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
				})
				.nullable()
				.optional()
				.describe(
					"Extra (custom) field values, keyed by the field's default identifier even if it has been renamed. Each value is an object with a `value` key. Fields you leave out are not changed; send `null` or `{}` to clear all of them.",
				),
			emails: change(emailsEntry)
				.optional()
				.describe('Email addresses of the contact.'),
			urls: change(urlsEntry).optional().describe('Websites of the contact.'),
			social_profiles: change(socialProfilesEntry)
				.optional()
				.describe('Social profiles of the contact.'),
			phone_numbers: change(phoneNumbersEntry)
				.optional()
				.describe('Phone numbers of the contact.'),
			addresses: change(addressesEntry)
				.optional()
				.describe('Postal addresses of the contact.'),
			details: z
				.string()
				.max(8000)
				.optional()
				.describe(
					'Short notes about the contact. For longer text, link a note.',
				),
			companies: change(companiesEntry)
				.optional()
				.describe('Companies the contact works for (roles).'),
			opportunities: change(opportunitiesEntry)
				.optional()
				.describe('Opportunities the contact is involved in (roles).'),
			projects: change(projectsEntry)
				.optional()
				.describe('Projects the contact is involved in (roles).'),
			contacts: change(contactsEntry)
				.optional()
				.describe('Other contacts this contact is related to.'),
			appointments: change(appointmentsEntry)
				.optional()
				.describe('Appointments linked to the contact.'),
			groups: change(groupsEntry)
				.optional()
				.describe('Groups linked to the contact.'),
			notes: change(notesEntry)
				.optional()
				.describe('Notes linked to the contact.'),
			tasks: change(tasksEntry)
				.optional()
				.describe('Tasks linked to the contact.'),
			forms: change(formsEntry)
				.optional()
				.describe('Forms linked to the contact.'),
			email_messages: change(emailMessagesEntry)
				.optional()
				.describe(
					'Emails to link to the contact. Write-only: linked emails are not returned on the contact; use `{type}/{id}/emails` instead.',
				),
		}),
	),
});
const contactsDeleteInput = z.strictObject({ id: idOf('contacts') });
const companiesListInput = z.strictObject({
	include_trash: z
		.boolean()
		.optional()
		.describe('includes companies that are in the trash in list results'),
});
const companiesGetInput = z.strictObject({ id: idOf('companies') });
const companiesSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([companiesFilter, z.array(companiesFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const companiesCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().describe('Name'),
		number_of_employees: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('number of employees'),
		flagged: z.boolean().optional().describe('company is flagged'),
		tagline: z.string().optional().describe('Tagline for the company'),
		ticker_symbol: z
			.string()
			.optional()
			.describe('Ticker Symbol for the company'),
		sic_code: z.string().optional(),
		category: z.string().optional().describe('Category name'),
		keywords: z
			.array(keywordsEntry)
			.min(1)
			.optional()
			.describe('Keywords. Ones that are not there yet are made.'),
		extra_fields: z
			.strictObject({
				'com.marketcircle.daylite/extra1': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra2': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra3': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra4': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra5': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra6': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra7': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra8': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra9': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra10': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra11': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra12': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra_date_1': z
					.strictObject({ value: moment.optional() })
					.optional()
					.describe(''),
				'com.marketcircle.daylite/extra_date_2': z
					.strictObject({ value: moment.optional() })
					.optional()
					.describe(''),
				'com.marketcircle.daylite/extra_date_3': z
					.strictObject({ value: moment.optional() })
					.optional()
					.describe(''),
				'com.marketcircle.daylite/extra_date_4': z
					.strictObject({ value: moment.optional() })
					.optional()
					.describe(''),
			})
			.optional()
			.describe(
				'Each extra field will use its default name even if you have customized it',
			),
		type: z.string().optional().describe('A Company Type name'),
		industry: z.string().optional().describe('Industry name'),
		region: z.string().optional().describe('Region name'),
		emails: z
			.array(emailsEntry2)
			.min(1)
			.optional()
			.describe('List of E-mail addresses'),
		urls: z.array(urlsEntry2).min(1).optional().describe('List of URLs'),
		social_profiles: z
			.array(socialProfilesEntry2)
			.min(1)
			.optional()
			.describe('List of Social Profiles'),
		phone_numbers: z
			.array(phoneNumbersEntry2)
			.min(1)
			.optional()
			.describe('List of Phone Numbers'),
		addresses: z
			.array(addressesEntry2)
			.min(1)
			.optional()
			.describe('List of Addresses'),
		details: z
			.string()
			.optional()
			.describe('Additional misc. notes or details about the company'),
		contacts: z
			.array(contactsEntry2)
			.min(1)
			.optional()
			.describe('List of Contact Roles Example: `/v1/contacts/1001`'),
		opportunities: z
			.array(opportunitiesEntry2)
			.min(1)
			.optional()
			.describe('List of Opportunities Example: `/v1/opportunities/1001`'),
		projects: z
			.array(projectsEntry2)
			.min(1)
			.optional()
			.describe('List of Projects Example: `/v1/projects/1001`'),
		companies: z
			.array(companiesEntry2)
			.min(1)
			.optional()
			.describe('List of Company Roles Example: `/v1/companies/1001`'),
		appointments: z
			.array(appointmentsEntry2)
			.min(1)
			.optional()
			.describe('List of Appointments Example: `/v1/appointments/1001`'),
		forms: z
			.array(formsEntry2)
			.min(1)
			.optional()
			.describe('List of Forms Example: `/v1/forms/1001`'),
		notes: z
			.array(notesEntry2)
			.min(1)
			.optional()
			.describe('List of Notes Example: `/v1/notes/1001`'),
		tasks: z
			.array(tasksEntry2)
			.min(1)
			.optional()
			.describe('List of Tasks Example: `/v1/tasks/1001`'),
		groups: z
			.array(groupsEntry2)
			.min(1)
			.optional()
			.describe('List of Groups Example: `/v1/groups/1001`'),
		owner: z
			.string()
			.optional()
			.describe('URL of the User that is responsible for the company'),
	}),
});
const companiesUpdateInput = z.strictObject({
	id: idOf('companies'),
	body: some(
		z.strictObject({
			name: z.string().optional().describe('Name'),
			number_of_employees: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('number of employees'),
			flagged: z.boolean().optional().describe('company is flagged'),
			tagline: z.string().optional().describe('Tagline for the company'),
			ticker_symbol: z
				.string()
				.optional()
				.describe('Ticker Symbol for the company'),
			sic_code: z.string().optional(),
			category: z.string().optional().describe('Category name'),
			keywords: change(keywordsEntry)
				.optional()
				.describe('Keywords. Ones that are not there yet are made.'),
			extra_fields: z
				.strictObject({
					'com.marketcircle.daylite/extra1': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra2': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra3': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra4': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra5': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra6': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra7': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra8': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra9': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra10': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra11': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra12': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra_date_1': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_2': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_3': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_4': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
				})
				.optional()
				.describe(
					'Each extra field will use its default name even if you have customized it',
				),
			type: z.string().optional().describe('A Company Type name'),
			industry: z.string().optional().describe('Industry name'),
			region: z.string().optional().describe('Region name'),
			emails: change(emailsEntry2)
				.optional()
				.describe('List of E-mail addresses'),
			urls: change(urlsEntry2).optional().describe('List of URLs'),
			social_profiles: change(socialProfilesEntry2)
				.optional()
				.describe('List of Social Profiles'),
			phone_numbers: change(phoneNumbersEntry2)
				.optional()
				.describe('List of Phone Numbers'),
			addresses: change(addressesEntry2)
				.optional()
				.describe('List of Addresses'),
			details: z
				.string()
				.optional()
				.describe('Additional misc. notes or details about the company'),
			contacts: change(contactsEntry2)
				.optional()
				.describe('List of Contact Roles Example: `/v1/contacts/1001`'),
			opportunities: change(opportunitiesEntry2)
				.optional()
				.describe('List of Opportunities Example: `/v1/opportunities/1001`'),
			projects: change(projectsEntry2)
				.optional()
				.describe('List of Projects Example: `/v1/projects/1001`'),
			companies: change(companiesEntry2)
				.optional()
				.describe('List of Company Roles Example: `/v1/companies/1001`'),
			appointments: change(appointmentsEntry2)
				.optional()
				.describe('List of Appointments Example: `/v1/appointments/1001`'),
			forms: change(formsEntry2)
				.optional()
				.describe('List of Forms Example: `/v1/forms/1001`'),
			notes: change(notesEntry2)
				.optional()
				.describe('List of Notes Example: `/v1/notes/1001`'),
			tasks: change(tasksEntry2)
				.optional()
				.describe('List of Tasks Example: `/v1/tasks/1001`'),
			groups: change(groupsEntry2)
				.optional()
				.describe('List of Groups Example: `/v1/groups/1001`'),
		}),
	),
});
const companiesDeleteInput = z.strictObject({ id: idOf('companies') });
const opportunitiesListInput = z.strictObject({
	include_trash: z
		.boolean()
		.optional()
		.describe('includes opportunities that are in the trash in list results'),
});
const opportunitiesGetInput = z.strictObject({ id: idOf('opportunities') });
const opportunitiesSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([opportunitiesFilter, z.array(opportunitiesFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const opportunitiesCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().describe('Name of the Opportunity'),
		state: z
			.enum(['open', 'won', 'lost', 'suspended', 'abandoned'])
			.optional()
			.describe('The current state of the opportunity.'),
		type: z.string().optional(),
		probability: z
			.number()
			.int()
			.min(0)
			.max(100)
			.optional()
			.describe('Likelihood of the winning the opportunity (percentage)'),
		forecasted: moment
			.optional()
			.describe('Expected closing date of the opportunity.'),
		start: moment.optional().describe('Start date of the opportunity'),
		end: moment.optional().describe('End date of the opportunity'),
		details: z.string().optional().describe('Details of the opportunity'),
		priority: z
			.number()
			.int()
			.min(0)
			.max(10)
			.optional()
			.describe('From 0 (lowest) to 10 (highest).'),
		category: z
			.string()
			.optional()
			.describe('Category assigned to the opportunity'),
		keywords: z
			.array(keywordsEntry)
			.min(1)
			.optional()
			.describe('Keywords. Ones that are not there yet are made.'),
		extra_fields: z
			.strictObject({
				'com.marketcircle.daylite/extra1': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra2': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra3': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra4': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra5': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra6': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra7': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra8': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra9': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra10': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra11': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra12': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra_date_1': z
					.strictObject({ value: moment.optional() })
					.optional()
					.describe(''),
				'com.marketcircle.daylite/extra_date_2': z
					.strictObject({ value: moment.optional() })
					.optional()
					.describe(''),
				'com.marketcircle.daylite/extra_date_3': z
					.strictObject({ value: moment.optional() })
					.optional()
					.describe(''),
				'com.marketcircle.daylite/extra_date_4': z
					.strictObject({ value: moment.optional() })
					.optional()
					.describe(''),
			})
			.optional()
			.describe(
				'Each extra field will use its default name even if you have customized it',
			),
		contacts: z
			.array(contactsEntry3)
			.min(1)
			.optional()
			.describe('List of Contact Roles Example: `/v1/contacts/1001`'),
		companies: z
			.array(companiesEntry3)
			.min(1)
			.optional()
			.describe('List of Company Roles Example: `/v1/companies/1001`'),
		appointments: z
			.array(appointmentsEntry2)
			.min(1)
			.optional()
			.describe('List of Appointments Example: `/v1/appointments/1001`'),
		forms: z
			.array(formsEntry2)
			.min(1)
			.optional()
			.describe('List of Forms Example: `/v1/forms/1001`'),
		notes: z
			.array(notesEntry2)
			.min(1)
			.optional()
			.describe('List of Notes Example: `/v1/notes/1001`'),
		tasks: z
			.array(tasksEntry2)
			.min(1)
			.optional()
			.describe('List of Tasks Example: `/v1/tasks/1001`'),
		groups: z
			.array(groupsEntry2)
			.min(1)
			.optional()
			.describe('List of Groups Example: `/v1/groups/1001`'),
		owner: z.string().optional(),
	}),
});
const opportunitiesUpdateInput = z.strictObject({
	id: idOf('opportunities'),
	body: some(
		z.strictObject({
			name: z.string().optional().describe('Name of the Opportunity'),
			state: z
				.enum(['open', 'won', 'lost', 'suspended', 'abandoned'])
				.optional()
				.describe('The current state of the opportunity.'),
			type: z.string().optional(),
			probability: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('Likelihood of the winning the opportunity (percentage)'),
			forecasted: moment
				.optional()
				.describe('Expected closing date of the opportunity.'),
			start: moment.optional().describe('Start date of the opportunity'),
			end: moment.optional().describe('End date of the opportunity'),
			details: z.string().optional().describe('Details of the opportunity'),
			priority: z
				.number()
				.int()
				.min(0)
				.max(10)
				.optional()
				.describe('From 0 (lowest) to 10 (highest).'),
			category: z
				.string()
				.optional()
				.describe('Category assigned to the opportunity'),
			keywords: change(keywordsEntry)
				.optional()
				.describe('Keywords. Ones that are not there yet are made.'),
			extra_fields: z
				.strictObject({
					'com.marketcircle.daylite/extra1': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra2': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra3': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra4': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra5': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra6': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra7': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra8': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra9': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra10': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra11': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra12': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra_date_1': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_2': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_3': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_4': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
				})
				.optional()
				.describe(
					'Each extra field will use its default name even if you have customized it',
				),
			contacts: change(contactsEntry3)
				.optional()
				.describe('List of Contact Roles Example: `/v1/contacts/1001`'),
			companies: change(companiesEntry3)
				.optional()
				.describe('List of Company Roles Example: `/v1/companies/1001`'),
			appointments: change(appointmentsEntry2)
				.optional()
				.describe('List of Appointments Example: `/v1/appointments/1001`'),
			forms: change(formsEntry2)
				.optional()
				.describe('List of Forms Example: `/v1/forms/1001`'),
			notes: change(notesEntry2)
				.optional()
				.describe('List of Notes Example: `/v1/notes/1001`'),
			tasks: change(tasksEntry2)
				.optional()
				.describe('List of Tasks Example: `/v1/tasks/1001`'),
			groups: change(groupsEntry2)
				.optional()
				.describe('List of Groups Example: `/v1/groups/1001`'),
		}),
	),
});
const opportunitiesDeleteInput = z.strictObject({ id: idOf('opportunities') });
const projectsListInput = z.strictObject({
	include_trash: z
		.boolean()
		.optional()
		.describe('Set to `true` to include projects that are in the trash.'),
});
const projectsGetInput = z.strictObject({
	id: idOf('projects'),
	include_trash: z
		.boolean()
		.optional()
		.describe('includes projects that are in the trash in list results'),
});
const projectsSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([projectsFilter, z.array(projectsFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const projectsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().describe('Name of the Project'),
		category: z.string().optional().describe('Category name'),
		keywords: z
			.array(keywordsEntry)
			.min(1)
			.optional()
			.describe('Keywords. Ones that are not there yet are made.'),
		extra_fields: z
			.strictObject({
				'com.marketcircle.daylite/extra1': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra2': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra3': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra4': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra5': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra6': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra7': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra8': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra9': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra10': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra11': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra12': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra_date_1': z
					.strictObject({ value: moment.optional() })
					.optional()
					.describe(''),
				'com.marketcircle.daylite/extra_date_2': z
					.strictObject({ value: moment.optional() })
					.optional()
					.describe(''),
				'com.marketcircle.daylite/extra_date_3': z
					.strictObject({ value: moment.optional() })
					.optional()
					.describe(''),
				'com.marketcircle.daylite/extra_date_4': z
					.strictObject({ value: moment.optional() })
					.optional()
					.describe(''),
			})
			.optional()
			.describe(
				'Each extra field will use its default name even if you have customized it',
			),
		status: z
			.enum([
				'new_status',
				'in_progress',
				'done',
				'abandoned',
				'cancelled',
				'deferred',
			])
			.optional()
			.describe(
				'The current status of the project. The default is new_status.',
			),
		due: moment.optional().describe('Due date of the project.'),
		started: moment.optional().describe('Start date of the project.'),
		completed: moment.optional().describe('End date of the project.'),
		details: z.string().optional().describe('Details of the opportunity'),
		priority: z
			.number()
			.int()
			.min(0)
			.max(10)
			.optional()
			.describe('From 0 (lowest) to 10 (highest).'),
		estimated_time: z
			.number()
			.int()
			.optional()
			.describe('Estimated time in minutes'),
		contacts: z
			.array(contactsEntry3)
			.min(1)
			.optional()
			.describe('List of Contact Roles Example: `/v1/contacts/1001`'),
		companies: z
			.array(companiesEntry3)
			.min(1)
			.optional()
			.describe('List of Company Roles Example: `/v1/companies/1001`'),
		appointments: z
			.array(appointmentsEntry2)
			.min(1)
			.optional()
			.describe('List of Appointments Example: `/v1/appointments/1001`'),
		forms: z
			.array(formsEntry2)
			.min(1)
			.optional()
			.describe('List of Forms Example: `/v1/forms/1001`'),
		notes: z
			.array(notesEntry2)
			.min(1)
			.optional()
			.describe('List of Notes Example: `/v1/notes/1001`'),
		tasks: z
			.array(tasksEntry2)
			.min(1)
			.optional()
			.describe('List of Tasks Example: `/v1/tasks/1001`'),
		groups: z
			.array(groupsEntry2)
			.min(1)
			.optional()
			.describe('List of Groups Example: `/v1/groups/1001`'),
		owner: link
			.optional()
			.describe('URL of the User Example: `/v1/users/1000`'),
	}),
});
const projectsUpdateInput = z.strictObject({
	id: idOf('projects'),
	body: some(
		z.strictObject({
			name: z.string().optional().describe('Name of the Project'),
			category: z.string().optional().describe('Category name'),
			keywords: change(keywordsEntry)
				.optional()
				.describe('Keywords. Ones that are not there yet are made.'),
			extra_fields: z
				.strictObject({
					'com.marketcircle.daylite/extra1': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra2': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra3': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra4': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra5': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra6': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra7': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra8': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra9': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra10': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra11': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra12': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra_date_1': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_2': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_3': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_4': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
				})
				.optional()
				.describe(
					'Each extra field will use its default name even if you have customized it',
				),
			status: z
				.enum([
					'new_status',
					'in_progress',
					'done',
					'abandoned',
					'cancelled',
					'deferred',
				])
				.optional()
				.describe(
					'The current status of the project. The default is new_status.',
				),
			due: moment.optional().describe('Due date of the project.'),
			started: moment.optional().describe('Start date of the project.'),
			completed: moment.optional().describe('End date of the project.'),
			details: z.string().optional().describe('Details of the opportunity'),
			priority: z
				.number()
				.int()
				.min(0)
				.max(10)
				.optional()
				.describe('From 0 (lowest) to 10 (highest).'),
			estimated_time: z
				.number()
				.int()
				.optional()
				.describe('Estimated time in minutes'),
			contacts: change(contactsEntry3)
				.optional()
				.describe('List of Contact Roles Example: `/v1/contacts/1001`'),
			companies: change(companiesEntry3)
				.optional()
				.describe('List of Company Roles Example: `/v1/companies/1001`'),
			appointments: change(appointmentsEntry2)
				.optional()
				.describe('List of Appointments Example: `/v1/appointments/1001`'),
			forms: change(formsEntry2)
				.optional()
				.describe('List of Forms Example: `/v1/forms/1001`'),
			notes: change(notesEntry2)
				.optional()
				.describe('List of Notes Example: `/v1/notes/1001`'),
			tasks: change(tasksEntry2)
				.optional()
				.describe('List of Tasks Example: `/v1/tasks/1001`'),
			groups: change(groupsEntry2)
				.optional()
				.describe('List of Groups Example: `/v1/groups/1001`'),
		}),
	),
});
const projectsDeleteInput = z.strictObject({ id: idOf('projects') });
const tasksListInput = z.strictObject({
	include_trash: z
		.boolean()
		.optional()
		.describe('Set to `true` to include tasks that are in the trash.'),
});
const tasksGetInput = z.strictObject({
	id: idOf('tasks'),
	short_mode: z
		.boolean()
		.optional()
		.describe(
			'Return a smaller version of the record that leaves out lists and linked records.',
		),
});
const tasksSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([tasksFilter, z.array(tasksFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const tasksCreateInput = z.strictObject({
	body: z.strictObject({
		title: z.string().max(512).describe('Title. Required.'),
		details: z.string().max(2048).optional().describe('Details.'),
		category: z
			.string()
			.nullable()
			.optional()
			.describe('Category name. Created if it does not exist. null clears it.'),
		keywords: z
			.array(keywordsEntry)
			.min(1)
			.optional()
			.describe(
				'List of keyword names (max 64). Keywords that do not exist are created.',
			),
		due: moment
			.optional()
			.describe('Due date, e.g. `2025-03-31T17:00:00.000Z`.'),
		location: z.string().max(2048).optional().describe('Location.'),
		type: z
			.enum([
				'todo',
				'inbound_call',
				'outbound_call',
				'fax',
				'email',
				'mail',
				'print',
			])
			.optional()
			.describe('Task type. Defaults to `todo`.'),
		status: z
			.enum(['open', 'pending', 'deferred', 'in_progress', 'done', 'cancelled'])
			.optional()
			.describe('Task status. Defaults to `open`.'),
		priority: z
			.enum(['no_priority', 'high', 'medium', 'low'])
			.optional()
			.describe('Task priority. Defaults to `no_priority`.'),
		started: moment
			.optional()
			.describe('When the task was started. Must not be after `completed`.'),
		completed: moment.optional().describe('When the task was completed.'),
		estimated_time: z
			.number()
			.int()
			.optional()
			.describe('Estimated time in seconds.'),
		parent_task: link
			.nullable()
			.optional()
			.describe(
				'Reference of the parent task, e.g. `/v1/tasks/1001`. Send `null` to make this a top-level task. If the parent is done, this task is marked done too.',
			),
		appointments: z
			.array(appointmentsEntry)
			.min(1)
			.optional()
			.describe('Appointments linked to the task.'),
		contacts: z
			.array(contactsEntry4)
			.min(1)
			.optional()
			.describe('Contacts linked to the task.'),
		companies: z
			.array(companiesEntry4)
			.min(1)
			.optional()
			.describe('Companies linked to the task.'),
		opportunities: z
			.array(opportunitiesEntry3)
			.min(1)
			.optional()
			.describe('Opportunities linked to the task.'),
		projects: z
			.array(projectsEntry3)
			.min(1)
			.optional()
			.describe('Projects linked to the task.'),
		groups: z
			.array(groupsEntry)
			.min(1)
			.optional()
			.describe('Groups linked to the task.'),
		notes: z
			.array(notesEntry)
			.min(1)
			.optional()
			.describe('Notes linked to the task.'),
		forms: z
			.array(formsEntry)
			.min(1)
			.optional()
			.describe('Forms linked to the task.'),
		email_messages: z
			.array(emailMessagesEntry)
			.min(1)
			.optional()
			.describe(
				'Emails to link to the task. Write-only: use `tasks/{id}/emails` to list them.',
			),
		owner: link
			.optional()
			.describe(
				'Reference to the user responsible for the task, e.g. `/v1/users/1000`. Defaults to the user making the request.',
			),
	}),
});
const tasksUpdateInput = z.strictObject({
	id: idOf('tasks'),
	body: some(
		z.strictObject({
			title: z.string().max(512).optional().describe('Title.'),
			details: z.string().max(2048).optional().describe('Details.'),
			category: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Category name. Created if it does not exist. null clears it.',
				),
			keywords: change(keywordsEntry)
				.optional()
				.describe(
					'List of keyword names (max 64). Keywords that do not exist are created.',
				),
			due: moment
				.optional()
				.describe('Due date, e.g. `2025-03-31T17:00:00.000Z`.'),
			location: z.string().max(2048).optional().describe('Location.'),
			type: z
				.enum([
					'todo',
					'inbound_call',
					'outbound_call',
					'fax',
					'email',
					'mail',
					'print',
				])
				.optional()
				.describe('Task type.'),
			status: z
				.enum([
					'open',
					'pending',
					'deferred',
					'in_progress',
					'done',
					'cancelled',
				])
				.optional()
				.describe('Task status.'),
			priority: z
				.enum(['no_priority', 'high', 'medium', 'low'])
				.optional()
				.describe('Task priority.'),
			started: moment
				.optional()
				.describe('When the task was started. Must not be after `completed`.'),
			completed: moment.optional().describe('When the task was completed.'),
			estimated_time: z
				.number()
				.int()
				.optional()
				.describe('Estimated time in seconds.'),
			parent_task: link
				.nullable()
				.optional()
				.describe(
					'Reference of the parent task, e.g. `/v1/tasks/1001`. Send `null` to make this a top-level task. If the parent is done, this task is marked done too.',
				),
			appointments: change(appointmentsEntry)
				.optional()
				.describe('Appointments linked to the task.'),
			contacts: change(contactsEntry4)
				.optional()
				.describe('Contacts linked to the task.'),
			companies: change(companiesEntry4)
				.optional()
				.describe('Companies linked to the task.'),
			opportunities: change(opportunitiesEntry3)
				.optional()
				.describe('Opportunities linked to the task.'),
			projects: change(projectsEntry3)
				.optional()
				.describe('Projects linked to the task.'),
			groups: change(groupsEntry)
				.optional()
				.describe('Groups linked to the task.'),
			notes: change(notesEntry)
				.optional()
				.describe('Notes linked to the task.'),
			forms: change(formsEntry)
				.optional()
				.describe('Forms linked to the task.'),
			email_messages: change(emailMessagesEntry)
				.optional()
				.describe(
					'Emails to link to the task. Write-only: use `tasks/{id}/emails` to list them.',
				),
		}),
	),
});
const tasksDeleteInput = z.strictObject({ id: idOf('tasks') });
const appointmentsListInput = z.strictObject({
	include_trash: z
		.boolean()
		.optional()
		.describe('Set to `true` to include appointments that are in the trash.'),
});
const appointmentsGetInput = z.strictObject({
	id: idOf('appointments'),
	short_mode: z
		.boolean()
		.optional()
		.describe(
			'Return a smaller version of the record that leaves out lists and linked records.',
		),
});
const appointmentsSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([appointmentsFilter, z.array(appointmentsFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const appointmentsCreateInput = z.strictObject({
	body: z
		.strictObject({
			subject: z.string().max(2048).describe('Subject. Required.'),
			location: z.string().max(2048).optional().describe('Location.'),
			details: z.string().max(8192).optional().describe('Details.'),
			category: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Category name. Created if it does not exist. null clears it.',
				),
			keywords: z
				.array(keywordsEntry)
				.min(1)
				.optional()
				.describe(
					'List of keyword names (max 64). Keywords that do not exist are created.',
				),
			type: z
				.enum([
					'appointment',
					'event',
					'outbound_call',
					'inbound_call',
					'chat',
					'vacation',
					'meeting',
					'video',
				])
				.optional()
				.describe('Appointment type. Defaults to `appointment`.'),
			status: z
				.enum([
					'other',
					'tentative',
					'confirmed',
					'postponed',
					'completed',
					'cancelled',
				])
				.optional()
				.describe('Appointment status. Defaults to `other`.'),
			all_day: z
				.boolean()
				.optional()
				.describe('Whether this is an all-day appointment.'),
			show_as: z
				.enum(['busy', 'free'])
				.optional()
				.describe('Show the time as `busy` or `free`. Defaults to `free`.'),
			timezone: z
				.string()
				.optional()
				.describe(
					'IANA time zone name, e.g. `America/Toronto`, or `floating` for an appointment at the same clock time in every time zone.',
				),
			utc_start: moment
				.optional()
				.describe(
					'Start time in UTC, e.g. `2025-04-10T13:15:00Z`. Required unless `local_start` is given.',
				),
			utc_end: moment
				.optional()
				.describe(
					'End time in UTC, e.g. `2025-04-10T14:15:00Z`. Must be after the start. Required unless `local_end` is given.',
				),
			local_start: clockTime
				.optional()
				.describe(
					"Start time in the appointment's `timezone`, without an offset, e.g. `2025-04-10T09:15:00`. Ignored if `utc_start` is also sent.",
				),
			local_end: clockTime
				.optional()
				.describe(
					"End time in the appointment's `timezone`, without an offset, e.g. `2025-04-10T10:15:00`. Ignored if `utc_end` is also sent.",
				),
			resources: z
				.array(keywordsEntry)
				.min(1)
				.optional()
				.describe(
					'References of the resources booked for the appointment, e.g. `["/v1/resources/1000"]`. At most 10, and all must be active.',
				),
			contacts: z
				.array(contactsEntry4)
				.min(1)
				.optional()
				.describe('Contacts linked to the appointment.'),
			companies: z
				.array(companiesEntry4)
				.min(1)
				.optional()
				.describe('Companies linked to the appointment.'),
			opportunities: z
				.array(opportunitiesEntry3)
				.min(1)
				.optional()
				.describe('Opportunities linked to the appointment.'),
			projects: z
				.array(projectsEntry3)
				.min(1)
				.optional()
				.describe('Projects linked to the appointment.'),
			tasks: z
				.array(tasksEntry)
				.min(1)
				.optional()
				.describe('Tasks linked to the appointment.'),
			groups: z
				.array(groupsEntry)
				.min(1)
				.optional()
				.describe('Groups linked to the appointment.'),
			notes: z
				.array(notesEntry)
				.min(1)
				.optional()
				.describe('Notes linked to the appointment.'),
			forms: z
				.array(formsEntry)
				.min(1)
				.optional()
				.describe('Forms linked to the appointment.'),
			email_messages: z
				.array(emailMessagesEntry)
				.min(1)
				.optional()
				.describe(
					'Emails to link to the appointment. Write-only: use `appointments/{id}/emails` to list them.',
				),
			owner: link
				.optional()
				.describe(
					'Reference to the user responsible for the appointment, e.g. `/v1/users/1000`. Defaults to the user making the request.',
				),
		})
		.refine(
			(v) =>
				(v.utc_start !== undefined && v.utc_end !== undefined) ||
				(v.local_start !== undefined &&
					v.local_end !== undefined &&
					v.timezone !== undefined),
			{
				path: ['utc_start'],
				message:
					'Give utc_start and utc_end, or local_start, local_end and a timezone',
			},
		),
});
const appointmentsUpdateInput = z.strictObject({
	id: idOf('appointments'),
	body: some(
		z.strictObject({
			subject: z.string().max(2048).optional().describe('Subject.'),
			location: z.string().max(2048).optional().describe('Location.'),
			details: z.string().max(8192).optional().describe('Details.'),
			category: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Category name. Created if it does not exist. null clears it.',
				),
			keywords: change(keywordsEntry)
				.optional()
				.describe(
					'List of keyword names (max 64). Keywords that do not exist are created.',
				),
			type: z
				.enum([
					'appointment',
					'event',
					'outbound_call',
					'inbound_call',
					'chat',
					'vacation',
					'meeting',
					'video',
				])
				.optional()
				.describe('Appointment type.'),
			status: z
				.enum([
					'other',
					'tentative',
					'confirmed',
					'postponed',
					'completed',
					'cancelled',
				])
				.optional()
				.describe('Appointment status.'),
			all_day: z
				.boolean()
				.optional()
				.describe('Whether this is an all-day appointment.'),
			show_as: z
				.enum(['busy', 'free'])
				.optional()
				.describe('Show the time as `busy` or `free`.'),
			timezone: z
				.string()
				.optional()
				.describe(
					'IANA time zone name, e.g. `America/Toronto`, or `floating` for an appointment at the same clock time in every time zone.',
				),
			utc_start: moment
				.optional()
				.describe('Start time in UTC, e.g. `2025-04-10T13:15:00Z`.'),
			utc_end: moment
				.optional()
				.describe(
					'End time in UTC, e.g. `2025-04-10T14:15:00Z`. Must be after the start.',
				),
			local_start: clockTime
				.optional()
				.describe(
					"Start time in the appointment's `timezone`, without an offset, e.g. `2025-04-10T09:15:00`. Ignored if `utc_start` is also sent.",
				),
			local_end: clockTime
				.optional()
				.describe(
					"End time in the appointment's `timezone`, without an offset, e.g. `2025-04-10T10:15:00`. Ignored if `utc_end` is also sent.",
				),
			resources: change(keywordsEntry)
				.optional()
				.describe(
					'References of the resources booked for the appointment, e.g. `["/v1/resources/1000"]`. At most 10, and all must be active.',
				),
			contacts: change(contactsEntry4)
				.optional()
				.describe('Contacts linked to the appointment.'),
			companies: change(companiesEntry4)
				.optional()
				.describe('Companies linked to the appointment.'),
			opportunities: change(opportunitiesEntry3)
				.optional()
				.describe('Opportunities linked to the appointment.'),
			projects: change(projectsEntry3)
				.optional()
				.describe('Projects linked to the appointment.'),
			tasks: change(tasksEntry)
				.optional()
				.describe('Tasks linked to the appointment.'),
			groups: change(groupsEntry)
				.optional()
				.describe('Groups linked to the appointment.'),
			notes: change(notesEntry)
				.optional()
				.describe('Notes linked to the appointment.'),
			forms: change(formsEntry)
				.optional()
				.describe('Forms linked to the appointment.'),
			email_messages: change(emailMessagesEntry)
				.optional()
				.describe(
					'Emails to link to the appointment. Write-only: use `appointments/{id}/emails` to list them.',
				),
		}),
	),
});
const appointmentsDeleteInput = z.strictObject({ id: idOf('appointments') });
const notesListInput = z.strictObject({
	include_trash: z
		.boolean()
		.optional()
		.describe('Set to `true` to include notes that are in the trash.'),
});
const notesGetInput = z.strictObject({
	id: idOf('notes'),
	short_mode: z
		.boolean()
		.optional()
		.describe(
			'Return a smaller version of the record that leaves out lists and linked records.',
		),
});
const notesSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([notesFilter, z.array(notesFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const notesCreateInput = z.strictObject({
	body: z
		.strictObject({
			title: z
				.string()
				.max(512)
				.optional()
				.describe('Title. Defaults to `Untitled Note`.'),
			details: z
				.string()
				.optional()
				.describe(
					'The text of the note, as plain text. Send `""` to clear it; `null` is rejected.',
				),
			category: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Category name. Created if it does not exist. null clears it.',
				),
			keywords: z
				.array(keywordsEntry)
				.min(1)
				.optional()
				.describe(
					'List of keyword names (max 64). Keywords that do not exist are created.',
				),
			appointments: z
				.array(appointmentsEntry)
				.min(1)
				.optional()
				.describe('Appointments linked to the note.'),
			contacts: z
				.array(contactsEntry4)
				.min(1)
				.optional()
				.describe('Contacts linked to the note.'),
			companies: z
				.array(companiesEntry4)
				.min(1)
				.optional()
				.describe('Companies linked to the note.'),
			opportunities: z
				.array(opportunitiesEntry3)
				.min(1)
				.optional()
				.describe('Opportunities linked to the note.'),
			projects: z
				.array(projectsEntry3)
				.min(1)
				.optional()
				.describe('Projects linked to the note.'),
			tasks: z
				.array(tasksEntry)
				.min(1)
				.optional()
				.describe('Tasks linked to the note.'),
			groups: z
				.array(groupsEntry)
				.min(1)
				.optional()
				.describe('Groups linked to the note.'),
			forms: z
				.array(formsEntry)
				.min(1)
				.optional()
				.describe('Forms linked to the note.'),
			email_messages: z
				.array(emailMessagesEntry)
				.min(1)
				.optional()
				.describe(
					'Emails to link to the note. Write-only: use `notes/{id}/emails` to list them.',
				),
			owner: link
				.optional()
				.describe(
					'Reference to the user responsible for the note, e.g. `/v1/users/1000`. Defaults to the user making the request.',
				),
		})
		.refine((v) => Object.values(v).some((x) => x !== undefined), {
			path: [],
			message: 'Send at least one field',
		})
		.optional(),
});
const notesUpdateInput = z.strictObject({
	id: idOf('notes'),
	body: some(
		z.strictObject({
			title: z.string().max(512).optional().describe('Title.'),
			details: z
				.string()
				.optional()
				.describe(
					'The text of the note, as plain text. Send `""` to clear it; `null` is rejected.',
				),
			category: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Category name. Created if it does not exist. null clears it.',
				),
			keywords: change(keywordsEntry)
				.optional()
				.describe(
					'List of keyword names (max 64). Keywords that do not exist are created.',
				),
			appointments: change(appointmentsEntry)
				.optional()
				.describe('Appointments linked to the note.'),
			contacts: change(contactsEntry4)
				.optional()
				.describe('Contacts linked to the note.'),
			companies: change(companiesEntry4)
				.optional()
				.describe('Companies linked to the note.'),
			opportunities: change(opportunitiesEntry3)
				.optional()
				.describe('Opportunities linked to the note.'),
			projects: change(projectsEntry3)
				.optional()
				.describe('Projects linked to the note.'),
			tasks: change(tasksEntry)
				.optional()
				.describe('Tasks linked to the note.'),
			groups: change(groupsEntry)
				.optional()
				.describe('Groups linked to the note.'),
			forms: change(formsEntry)
				.optional()
				.describe('Forms linked to the note.'),
			email_messages: change(emailMessagesEntry)
				.optional()
				.describe(
					'Emails to link to the note. Write-only: use `notes/{id}/emails` to list them.',
				),
		}),
	),
});
const notesDeleteInput = z.strictObject({ id: idOf('notes') });
const groupsListInput = z.strictObject({
	include_trash: z
		.boolean()
		.optional()
		.describe('Set to `true` to include groups that are in the trash.'),
});
const groupsGetInput = z.strictObject({
	id: idOf('groups'),
	short_mode: z
		.boolean()
		.optional()
		.describe(
			'Return a smaller version of the record that leaves out lists and linked records.',
		),
});
const groupsSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([groupsFilter, z.array(groupsFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const groupsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1).max(512).describe('Name. Required.'),
		details: z.string().max(2048).optional().describe('Details.'),
		priority: z
			.number()
			.int()
			.min(0)
			.max(10)
			.optional()
			.describe('Priority from `0` (none) to `10`.'),
		category: z
			.string()
			.nullable()
			.optional()
			.describe('Category name. Created if it does not exist. null clears it.'),
		keywords: z
			.array(keywordsEntry)
			.min(1)
			.optional()
			.describe(
				'List of keyword names (max 64). Keywords that do not exist are created.',
			),
		extra_fields: z
			.strictObject({
				'com.marketcircle.daylite/extra1': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra2': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra3': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra4': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra5': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra6': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra7': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra8': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra9': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra10': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra11': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra12': z
					.strictObject({ value: z.string().optional() })
					.optional(),
				'com.marketcircle.daylite/extra_date_1': z
					.strictObject({ value: moment.optional() })
					.optional()
					.describe(''),
				'com.marketcircle.daylite/extra_date_2': z
					.strictObject({ value: moment.optional() })
					.optional()
					.describe(''),
				'com.marketcircle.daylite/extra_date_3': z
					.strictObject({ value: moment.optional() })
					.optional()
					.describe(''),
				'com.marketcircle.daylite/extra_date_4': z
					.strictObject({ value: moment.optional() })
					.optional()
					.describe(''),
			})
			.nullable()
			.optional()
			.describe(
				"Extra (custom) field values of the group, keyed by the field's default identifier even if it has been renamed. Each value is an object with a `value` key. Fields you leave out are not changed; send `null` or `{}` to clear all of them.",
			),
		start: moment
			.optional()
			.describe(
				'Start date, e.g. `2025-04-01T00:00:00Z`. Required if `end` is set.',
			),
		end: moment.optional().describe('End date. Must be after `start`.'),
		parent_group: link
			.nullable()
			.optional()
			.describe(
				'Reference of the parent group, e.g. `/v1/groups/1001`. Send `null` to make this a top-level group.',
			),
		appointments: z
			.array(appointmentsEntry)
			.min(1)
			.optional()
			.describe('Appointments linked to the group.'),
		contacts: z
			.array(contactsEntry4)
			.min(1)
			.optional()
			.describe('Contacts linked to the group.'),
		companies: z
			.array(companiesEntry4)
			.min(1)
			.optional()
			.describe('Companies linked to the group.'),
		opportunities: z
			.array(opportunitiesEntry3)
			.min(1)
			.optional()
			.describe('Opportunities linked to the group.'),
		projects: z
			.array(projectsEntry3)
			.min(1)
			.optional()
			.describe('Projects linked to the group.'),
		tasks: z
			.array(tasksEntry)
			.min(1)
			.optional()
			.describe('Tasks linked to the group.'),
		notes: z
			.array(notesEntry)
			.min(1)
			.optional()
			.describe('Notes linked to the group.'),
		forms: z
			.array(formsEntry)
			.min(1)
			.optional()
			.describe('Forms linked to the group.'),
		email_messages: z
			.array(emailMessagesEntry)
			.min(1)
			.optional()
			.describe(
				'Emails to link to the group. Write-only: use `groups/{id}/emails` to list them.',
			),
		owner: link
			.optional()
			.describe(
				'Reference to the user responsible for the group, e.g. `/v1/users/1000`. Defaults to the user making the request.',
			),
	}),
});
const groupsUpdateInput = z.strictObject({
	id: idOf('groups'),
	body: some(
		z.strictObject({
			name: z.string().max(512).optional().describe('Name.'),
			details: z.string().max(2048).optional().describe('Details.'),
			priority: z
				.number()
				.int()
				.min(0)
				.max(10)
				.optional()
				.describe('Priority from `0` (none) to `10`.'),
			category: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Category name. Created if it does not exist. null clears it.',
				),
			keywords: change(keywordsEntry)
				.optional()
				.describe(
					'List of keyword names (max 64). Keywords that do not exist are created.',
				),
			extra_fields: z
				.strictObject({
					'com.marketcircle.daylite/extra1': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra2': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra3': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra4': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra5': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra6': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra7': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra8': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra9': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra10': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra11': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra12': z
						.strictObject({ value: z.string().optional() })
						.optional(),
					'com.marketcircle.daylite/extra_date_1': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_2': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_3': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
					'com.marketcircle.daylite/extra_date_4': z
						.strictObject({ value: moment.optional() })
						.optional()
						.describe(''),
				})
				.nullable()
				.optional()
				.describe(
					"Extra (custom) field values of the group, keyed by the field's default identifier even if it has been renamed. Each value is an object with a `value` key. Fields you leave out are not changed; send `null` or `{}` to clear all of them.",
				),
			start: moment
				.optional()
				.describe(
					'Start date, e.g. `2025-04-01T00:00:00Z`. Required if `end` is set.',
				),
			end: moment.optional().describe('End date. Must be after `start`.'),
			parent_group: link
				.nullable()
				.optional()
				.describe(
					'Reference of the parent group, e.g. `/v1/groups/1001`. Send `null` to make this a top-level group.',
				),
			appointments: change(appointmentsEntry)
				.optional()
				.describe('Appointments linked to the group.'),
			contacts: change(contactsEntry4)
				.optional()
				.describe('Contacts linked to the group.'),
			companies: change(companiesEntry4)
				.optional()
				.describe('Companies linked to the group.'),
			opportunities: change(opportunitiesEntry3)
				.optional()
				.describe('Opportunities linked to the group.'),
			projects: change(projectsEntry3)
				.optional()
				.describe('Projects linked to the group.'),
			tasks: change(tasksEntry)
				.optional()
				.describe('Tasks linked to the group.'),
			notes: change(notesEntry)
				.optional()
				.describe('Notes linked to the group.'),
			forms: change(formsEntry)
				.optional()
				.describe('Forms linked to the group.'),
			email_messages: change(emailMessagesEntry)
				.optional()
				.describe(
					'Emails to link to the group. Write-only: use `groups/{id}/emails` to list them.',
				),
		}),
	),
});
const groupsDeleteInput = z.strictObject({ id: idOf('groups') });
const formsListInput = z.strictObject({
	include_trash: z
		.boolean()
		.optional()
		.describe('Set to `true` to include forms that are in the trash.'),
});
const formsGetInput = z.strictObject({
	id: idOf('forms'),
	short_mode: z
		.boolean()
		.optional()
		.describe(
			'Return a smaller version of the record that leaves out lists and linked records.',
		),
});
const formsSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([formsFilter, z.array(formsFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const formsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().optional().describe('Name of the form.'),
		definition: link.describe(
			"Reference of the form definition to base the form on, e.g. `/v1/form_definitions/1000`. Required; it can't be changed after the form is created.",
		),
		values: z
			.array(valuesEntry)
			.min(1)
			.optional()
			.describe(
				'Field values, each identified by the field `name`. Use `value` for single values and `values` (an array of option names) for option, combo box and checkbox-list fields. See Form Values. Sending an array only replaces the fields it names; other fields keep their values. Send `{"add": [...], "remove": [...]}` to add or clear specific fields.',
			),
		keywords: z
			.array(keywordsEntry)
			.min(1)
			.optional()
			.describe(
				'List of keyword names (max 64). Keywords that do not exist are created.',
			),
		appointments: z
			.array(appointmentsEntry)
			.min(1)
			.optional()
			.describe('Appointments linked to the form.'),
		contacts: z
			.array(contactsEntry4)
			.min(1)
			.optional()
			.describe('Contacts linked to the form.'),
		companies: z
			.array(companiesEntry4)
			.min(1)
			.optional()
			.describe('Companies linked to the form.'),
		opportunities: z
			.array(opportunitiesEntry3)
			.min(1)
			.optional()
			.describe('Opportunities linked to the form.'),
		projects: z
			.array(projectsEntry3)
			.min(1)
			.optional()
			.describe('Projects linked to the form.'),
		tasks: z
			.array(tasksEntry)
			.min(1)
			.optional()
			.describe('Tasks linked to the form.'),
		groups: z
			.array(groupsEntry)
			.min(1)
			.optional()
			.describe('Groups linked to the form.'),
		notes: z
			.array(notesEntry)
			.min(1)
			.optional()
			.describe('Notes linked to the form.'),
		email_messages: z
			.array(emailMessagesEntry)
			.min(1)
			.optional()
			.describe(
				'Emails to link to the form. Write-only: use `forms/{id}/emails` to list them.',
			),
		owner: link
			.optional()
			.describe(
				'Reference to the user responsible for the form, e.g. `/v1/users/1000`. Defaults to the user making the request.',
			),
	}),
});
const formsUpdateInput = z.strictObject({
	id: idOf('forms'),
	body: some(
		z.strictObject({
			name: z.string().optional().describe('Name of the form.'),
			values: change(valuesEntry)
				.optional()
				.describe(
					'Field values, each identified by the field `name`. Use `value` for single values and `values` (an array of option names) for option, combo box and checkbox-list fields. See Form Values. Sending an array only replaces the fields it names; other fields keep their values. Send `{"add": [...], "remove": [...]}` to add or clear specific fields.',
				),
			keywords: change(keywordsEntry)
				.optional()
				.describe(
					'List of keyword names (max 64). Keywords that do not exist are created.',
				),
			appointments: change(appointmentsEntry)
				.optional()
				.describe('Appointments linked to the form.'),
			contacts: change(contactsEntry4)
				.optional()
				.describe('Contacts linked to the form.'),
			companies: change(companiesEntry4)
				.optional()
				.describe('Companies linked to the form.'),
			opportunities: change(opportunitiesEntry3)
				.optional()
				.describe('Opportunities linked to the form.'),
			projects: change(projectsEntry3)
				.optional()
				.describe('Projects linked to the form.'),
			tasks: change(tasksEntry)
				.optional()
				.describe('Tasks linked to the form.'),
			groups: change(groupsEntry)
				.optional()
				.describe('Groups linked to the form.'),
			notes: change(notesEntry)
				.optional()
				.describe('Notes linked to the form.'),
			email_messages: change(emailMessagesEntry)
				.optional()
				.describe(
					'Emails to link to the form. Write-only: use `forms/{id}/emails` to list them.',
				),
		}),
	),
});
const formsDeleteInput = z.strictObject({ id: idOf('forms') });
const filesListInput = z.strictObject({
	include_trash: z
		.boolean()
		.optional()
		.describe('Set to `true` to include files that are in the trash.'),
});
const filesGetInput = z.strictObject({
	id: idOf('files'),
	short_mode: z
		.boolean()
		.optional()
		.describe(
			'Return a smaller version of the record that leaves out lists and linked records.',
		),
});
const filesSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([filesFilter, z.array(filesFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const filesUpdateInput = z.strictObject({
	id: idOf('files'),
	body: some(
		z.strictObject({
			name: z
				.string()
				.optional()
				.describe(
					'File name, including the extension, e.g. `proposal.pdf`. Used as the file name when the content is downloaded.',
				),
			title: z.string().optional().describe('Title shown in Daylite.'),
			extension: z
				.string()
				.optional()
				.describe(
					'File extension without the dot, e.g. `pdf`. Sets the content type when the file is downloaded.',
				),
			note: z.string().optional().describe('Description of the file.'),
			appointments: change(appointmentsEntry)
				.optional()
				.describe('Appointments linked to the file.'),
			contacts: change(contactsEntry4)
				.optional()
				.describe('Contacts linked to the file.'),
			companies: change(companiesEntry4)
				.optional()
				.describe('Companies linked to the file.'),
			opportunities: change(opportunitiesEntry3)
				.optional()
				.describe('Opportunities linked to the file.'),
			projects: change(projectsEntry3)
				.optional()
				.describe('Projects linked to the file.'),
			tasks: change(tasksEntry)
				.optional()
				.describe('Tasks linked to the file.'),
			groups: change(groupsEntry)
				.optional()
				.describe('Groups linked to the file.'),
			notes: change(notesEntry)
				.optional()
				.describe('Notes linked to the file.'),
			forms: change(formsEntry)
				.optional()
				.describe('Forms linked to the file.'),
			email_messages: change(emailMessagesEntry)
				.optional()
				.describe(
					'Emails to link to the file. Write-only: use `files/{id}/emails` to list them.',
				),
		}),
	),
});
const filesDeleteInput = z.strictObject({ id: idOf('files') });
const emailsListInput = z.strictObject({
	include_trash: z
		.boolean()
		.optional()
		.describe('Set to `true` to include emails that are in the trash.'),
});
const emailsGetInput = z.strictObject({
	id: idOf('emails'),
	short_mode: z
		.boolean()
		.optional()
		.describe(
			'Return a smaller version of the record that leaves out lists and linked records.',
		),
});
const emailsSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([emailsFilter, z.array(emailsFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const emailsCreateInput = z.strictObject({
	body: z.strictObject({
		message_id: identifier.describe(
			"The email's `Message-ID` header, e.g. `<CAF5678@mail.example.com>`. Must be unique for each email: the Daylite app and Daylite Mail Assistant rely on it to identify emails, and replies refer to it through `parent_message_id`. The API does not check this, so make sure you don't reuse a value. Required.",
		),
		subject: z.string().max(512).optional().describe('Subject.'),
		from: z
			.string()
			.min(1)
			.describe('Sender, e.g. `Jane Smith <jane@example.com>`. Required.'),
		to: z
			.string()
			.optional()
			.describe(
				'Recipients as one comma-separated string, e.g. `a@example.com, Bob <b@example.com>`.',
			),
		cc: z
			.string()
			.optional()
			.describe('CC recipients as one comma-separated string.'),
		bcc: z
			.string()
			.optional()
			.describe('BCC recipients as one comma-separated string.'),
		date: moment
			.optional()
			.describe(
				'When the email was sent, e.g. `2025-03-04T17:45:57Z`. Can only be set when creating the email.',
			),
		parent_message_id: identifier
			.optional()
			.describe('The `Message-ID` of the email this one replies to.'),
		category: z
			.string()
			.nullable()
			.optional()
			.describe('Category name. Created if it does not exist. null clears it.'),
		keywords: z
			.array(keywordsEntry)
			.min(1)
			.optional()
			.describe(
				'List of keyword names (max 64). Keywords that do not exist are created.',
			),
		appointments: z
			.array(appointmentsEntry)
			.min(1)
			.optional()
			.describe('Appointments linked to the email.'),
		contacts: z
			.array(contactsEntry4)
			.min(1)
			.optional()
			.describe('Contacts linked to the email.'),
		companies: z
			.array(companiesEntry4)
			.min(1)
			.optional()
			.describe('Companies linked to the email.'),
		opportunities: z
			.array(opportunitiesEntry3)
			.min(1)
			.optional()
			.describe('Opportunities linked to the email.'),
		projects: z
			.array(projectsEntry3)
			.min(1)
			.optional()
			.describe('Projects linked to the email.'),
		tasks: z
			.array(tasksEntry)
			.min(1)
			.optional()
			.describe('Tasks linked to the email.'),
		groups: z
			.array(groupsEntry)
			.min(1)
			.optional()
			.describe('Groups linked to the email.'),
		notes: z
			.array(notesEntry)
			.min(1)
			.optional()
			.describe('Notes linked to the email.'),
		forms: z
			.array(formsEntry)
			.min(1)
			.optional()
			.describe('Forms linked to the email.'),
		owner: link
			.optional()
			.describe(
				'Reference to the user responsible for the email, e.g. `/v1/users/1000`. Defaults to the user making the request.',
			),
	}),
});
const emailsUpdateInput = z.strictObject({
	id: idOf('emails'),
	body: some(
		z.strictObject({
			subject: z
				.string()
				.max(512)
				.optional()
				.describe(
					'Subject. Only editable when the Daylite setting that allows editing email content is on; otherwise the update returns `read_only` for this attribute.',
				),
			from: z
				.string()
				.optional()
				.describe(
					'Sender, e.g. `Jane Smith <jane@example.com>`. Only editable when the Daylite setting that allows editing email content is on; otherwise the update returns `read_only` for this attribute.',
				),
			to: z
				.string()
				.optional()
				.describe(
					'Recipients as one comma-separated string, e.g. `a@example.com, Bob <b@example.com>`. Only editable when the Daylite setting that allows editing email content is on; otherwise the update returns `read_only` for this attribute.',
				),
			cc: z
				.string()
				.optional()
				.describe(
					'CC recipients as one comma-separated string. Only editable when the Daylite setting that allows editing email content is on; otherwise the update returns `read_only` for this attribute.',
				),
			bcc: z
				.string()
				.optional()
				.describe(
					'BCC recipients as one comma-separated string. Only editable when the Daylite setting that allows editing email content is on; otherwise the update returns `read_only` for this attribute.',
				),
			message_id: identifier
				.optional()
				.describe(
					"The email's `Message-ID` header, e.g. `<CAF5678@mail.example.com>`. Must be unique for each email: the Daylite app and Daylite Mail Assistant rely on it to identify emails, and replies refer to it through `parent_message_id`. The API does not check this, so make sure you don't reuse a value.",
				),
			parent_message_id: identifier
				.optional()
				.describe('The `Message-ID` of the email this one replies to.'),
			category: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Category name. Created if it does not exist. null clears it.',
				),
			keywords: change(keywordsEntry)
				.optional()
				.describe(
					'List of keyword names (max 64). Keywords that do not exist are created.',
				),
			appointments: change(appointmentsEntry)
				.optional()
				.describe('Appointments linked to the email.'),
			contacts: change(contactsEntry4)
				.optional()
				.describe('Contacts linked to the email.'),
			companies: change(companiesEntry4)
				.optional()
				.describe('Companies linked to the email.'),
			opportunities: change(opportunitiesEntry3)
				.optional()
				.describe('Opportunities linked to the email.'),
			projects: change(projectsEntry3)
				.optional()
				.describe('Projects linked to the email.'),
			tasks: change(tasksEntry)
				.optional()
				.describe('Tasks linked to the email.'),
			groups: change(groupsEntry)
				.optional()
				.describe('Groups linked to the email.'),
			notes: change(notesEntry)
				.optional()
				.describe('Notes linked to the email.'),
			forms: change(formsEntry)
				.optional()
				.describe('Forms linked to the email.'),
		}),
	),
});
const emailsDeleteInput = z.strictObject({ id: idOf('emails') });
const appointmentsChangeInvitationsInput = z.strictObject({
	id: idOf('appointments'),
	body: z.strictObject({
		invitations: change(invitationsEntry).describe(
			'People invited to the appointment.',
		),
	}),
});
const groupsChangeSubgroupsInput = z.strictObject({
	id: idOf('groups'),
	body: z.strictObject({
		subgroups: change(link).describe(
			'References of groups to make subgroups of this group, e.g. `{"add": ["/v1/groups/2001"]}` (max 32 subgroups, nested at most 5 levels deep). To detach a subgroup, set that group\'s `parent_group` to `null`.',
		),
	}),
});
const tasksChangeSubtasksInput = z.strictObject({
	id: idOf('tasks'),
	body: z.strictObject({
		subtasks: change(link).describe(
			'References of tasks to make subtasks of this task, e.g. `{"add": ["/v1/tasks/2001"]}` (max 32 subtasks, nested at most 5 levels deep). To detach a subtask, set that task\'s `parent_task` to `null`.',
		),
	}),
});
const recordsCountInput = z.strictObject({
	type: z.enum([
		'appointments',
		'companies',
		'contacts',
		'emails',
		'files',
		'forms',
		'groups',
		'notes',
		'opportunities',
		'projects',
		'relationships',
		'relationship_types',
		'resources',
		'roles',
		'role_types',
		'tasks',
		'users',
	]),
	body: z.union([filterOf, z.array(filterOf)]),
});
const recordsListEmailsInput = z
	.strictObject({
		type: z.enum([
			'appointments',
			'companies',
			'contacts',
			'files',
			'forms',
			'groups',
			'notes',
			'opportunities',
			'projects',
			'tasks',
		]),
		id: z
			.union([
				z.number().int().min(1),
				z.string().regex(/^(\/v1\/[a-z_]+\/)?[1-9]\d*$/),
			])
			.describe('The number or the address of the record.'),
		full_records: z
			.boolean()
			.optional()
			.describe('true returns whole records.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
			),
		start: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Where the page starts. Take it from next.'),
	})
	.refine(({ type, id }) => fits(type, id), {
		path: ['id'],
		message: 'The address belongs to another type of record',
	})
	.transform((v) => ({ ...v, id: numberOf(v.id) }));
const recordsSetOwnerInput = z
	.strictObject({
		type: z.enum([
			'appointments',
			'companies',
			'contacts',
			'emails',
			'files',
			'forms',
			'groups',
			'notes',
			'opportunities',
			'projects',
			'tasks',
		]),
		id: z
			.union([
				z.number().int().min(1),
				z.string().regex(/^(\/v1\/[a-z_]+\/)?[1-9]\d*$/),
			])
			.describe('The number or the address of the record.'),
		body: z.strictObject({ owner: link }),
	})
	.refine(({ type, id }) => fits(type, id), {
		path: ['id'],
		message: 'The address belongs to another type of record',
	})
	.transform((v) => ({ ...v, id: numberOf(v.id) }));
const trashListInput = z.strictObject({
	type: z.enum([
		'appointments',
		'companies',
		'contacts',
		'emails',
		'files',
		'form_definitions',
		'forms',
		'groups',
		'notes',
		'opportunities',
		'projects',
		'tasks',
	]),
});
const trashGetInput = z
	.strictObject({
		type: z.enum([
			'appointments',
			'companies',
			'contacts',
			'emails',
			'files',
			'form_definitions',
			'forms',
			'groups',
			'notes',
			'opportunities',
			'projects',
			'tasks',
		]),
		id: z
			.union([
				z.number().int().min(1),
				z.string().regex(/^(\/v1\/[a-z_]+\/)?[1-9]\d*$/),
			])
			.describe('The number or the address of the record.'),
	})
	.refine(({ type, id }) => fits(type, id), {
		path: ['id'],
		message: 'The address belongs to another type of record',
	})
	.transform((v) => ({ ...v, id: numberOf(v.id) }));
const trashRestoreInput = z
	.strictObject({
		type: z.enum([
			'appointments',
			'companies',
			'contacts',
			'emails',
			'files',
			'form_definitions',
			'forms',
			'groups',
			'notes',
			'opportunities',
			'projects',
			'tasks',
		]),
		id: z
			.union([
				z.number().int().min(1),
				z.string().regex(/^(\/v1\/[a-z_]+\/)?[1-9]\d*$/),
			])
			.describe('The number or the address of the record.'),
	})
	.refine(({ type, id }) => fits(type, id), {
		path: ['id'],
		message: 'The address belongs to another type of record',
	})
	.transform((v) => ({ ...v, id: numberOf(v.id) }));
const extraFieldsListInput = z.strictObject({
	type: z.enum([
		'companies',
		'contacts',
		'groups',
		'opportunities',
		'projects',
	]),
});
const extraFieldsRenameInput = z.strictObject({
	type: z.enum([
		'companies',
		'contacts',
		'groups',
		'opportunities',
		'projects',
	]),
	body: z.strictObject({
		extra_fields: some(
			z.partialRecord(
				z.enum([
					'com.marketcircle.daylite/extra1',
					'com.marketcircle.daylite/extra2',
					'com.marketcircle.daylite/extra3',
					'com.marketcircle.daylite/extra4',
					'com.marketcircle.daylite/extra5',
					'com.marketcircle.daylite/extra6',
					'com.marketcircle.daylite/extra7',
					'com.marketcircle.daylite/extra8',
					'com.marketcircle.daylite/extra9',
					'com.marketcircle.daylite/extra10',
					'com.marketcircle.daylite/extra11',
					'com.marketcircle.daylite/extra12',
					'com.marketcircle.daylite/extra_date_1',
					'com.marketcircle.daylite/extra_date_2',
					'com.marketcircle.daylite/extra_date_3',
					'com.marketcircle.daylite/extra_date_4',
				]),
				z.strictObject({ display_name: z.string().min(1) }),
			),
		),
	}),
});
const imagesDeleteInput = z
	.strictObject({
		type: z.enum(['contacts', 'companies']),
		id: z
			.union([
				z.number().int().min(1),
				z.string().regex(/^(\/v1\/[a-z_]+\/)?[1-9]\d*$/),
			])
			.describe('The number or the address of the record.'),
	})
	.refine(({ type, id }) => fits(type, id), {
		path: ['id'],
		message: 'The address belongs to another type of record',
	})
	.transform((v) => ({ ...v, id: numberOf(v.id) }));
const emailsSearchBodiesInput = z.strictObject({
	body: z.strictObject({
		body: z.strictObject({ fuzzy_contains: z.string().min(1) }),
	}),
	languages: z
		.string()
		.regex(/^(en|fr|de|es|nl)(, ?(en|fr|de|es|nl))*$/)
		.optional()
		.describe('Languages of the texts: en, fr, de, es, nl, with commas.'),
});
const emailsGetTotalsInput = z.strictObject({});
const rolesListInput = z.strictObject({});
const rolesGetInput = z.strictObject({ id: idOf('roles') });
const rolesSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([rolesFilter, z.array(rolesFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const rolesCreateInput = z.strictObject({
	body: z
		.strictObject({
			contact: link
				.optional()
				.describe('Reference of the contact, e.g. `/v1/contacts/1000`.'),
			company: link
				.optional()
				.describe('Reference of the company, e.g. `/v1/companies/1000`.'),
			opportunity: link
				.optional()
				.describe(
					'Reference of the opportunity, e.g. `/v1/opportunities/1000`.',
				),
			project: link
				.optional()
				.describe('Reference of the project, e.g. `/v1/projects/1000`.'),
			type: link
				.optional()
				.describe(
					'Reference of the role type, e.g. `/v1/role_types/1000`. Optional.',
				),
			title: z
				.string()
				.max(128)
				.optional()
				.describe('Title, e.g. a job title.'),
			department: z
				.string()
				.max(128)
				.optional()
				.describe(
					'Department. Only allowed on roles between a contact and a company.',
				),
		})
		.refine(
			(v) =>
				[v.contact, v.company, v.opportunity, v.project].filter(
					(x) => x !== undefined,
				).length === 2,
			{ path: ['contact'], message: 'Give the two records this links' },
		)
		.optional(),
});
const rolesUpdateInput = z.strictObject({
	id: idOf('roles'),
	body: some(
		z.strictObject({
			contact: link
				.optional()
				.describe('Reference of the contact, e.g. `/v1/contacts/1000`.'),
			company: link
				.optional()
				.describe('Reference of the company, e.g. `/v1/companies/1000`.'),
			opportunity: link
				.optional()
				.describe(
					'Reference of the opportunity, e.g. `/v1/opportunities/1000`.',
				),
			project: link
				.optional()
				.describe('Reference of the project, e.g. `/v1/projects/1000`.'),
			type: link
				.optional()
				.describe(
					'Reference of the role type, e.g. `/v1/role_types/1000`. Optional.',
				),
			title: z
				.string()
				.max(128)
				.optional()
				.describe('Title, e.g. a job title.'),
			department: z
				.string()
				.max(128)
				.optional()
				.describe(
					'Department. Only allowed on roles between a contact and a company.',
				),
		}),
	),
});
const rolesDeleteInput = z.strictObject({ id: idOf('roles') });
const roleTypesListInput = z.strictObject({
	entity: z
		.enum(['contact', 'company', 'opportunity', 'project'])
		.optional()
		.describe('Only return role types enabled for this type of record'),
	is_active: z
		.boolean()
		.optional()
		.describe(
			'`true` for only active role types, `false` for only inactive ones',
		),
});
const roleTypesGetInput = z.strictObject({ id: idOf('role_types') });
const roleTypesSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([roleTypesFilter, z.array(roleTypesFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const roleTypesCreateInput = z.strictObject({
	body: z.strictObject({
		role_name: z
			.string()
			.min(1)
			.max(128)
			.describe('Name of the role type, e.g. `Decision Maker`. Required.'),
		entities: z
			.array(z.enum(['Contact', 'Company', 'Opportunity', 'Project']))
			.optional()
			.describe(
				'The types of record the role type can be used with. Replaces the current list. Defaults to all four.',
			),
		is_active: z
			.boolean()
			.optional()
			.describe('Whether the role type can be assigned. Defaults to `true`.'),
	}),
});
const roleTypesUpdateInput = z.strictObject({
	id: idOf('role_types'),
	body: some(
		z.strictObject({
			role_name: z
				.string()
				.max(128)
				.optional()
				.describe('Name of the role type, e.g. `Decision Maker`.'),
			entities: z
				.array(z.enum(['Contact', 'Company', 'Opportunity', 'Project']))
				.optional()
				.describe(
					'The types of record the role type can be used with. Replaces the current list.',
				),
			is_active: z
				.boolean()
				.optional()
				.describe('Whether the role type can be assigned.'),
		}),
	),
});
const roleTypesDeleteInput = z.strictObject({ id: idOf('role_types') });
const relationshipsListInput = z.strictObject({});
const relationshipsGetInput = z.strictObject({ id: idOf('relationships') });
const relationshipsSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([relationshipsFilter, z.array(relationshipsFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const relationshipsCreateInput = z.strictObject({
	body: z
		.strictObject({
			source_contact: link
				.optional()
				.describe('Reference of the source contact, e.g. `/v1/contacts/1000`.'),
			destination_contact: link
				.optional()
				.describe(
					'Reference of the destination contact, e.g. `/v1/contacts/1001`.',
				),
			source_company: link
				.optional()
				.describe(
					'Reference of the source company, e.g. `/v1/companies/1000`.',
				),
			destination_company: link
				.optional()
				.describe(
					'Reference of the destination company, e.g. `/v1/companies/1001`.',
				),
			relationship_type: link
				.nullable()
				.optional()
				.describe(
					'Reference of the relationship type, e.g. `/v1/relationship_types/1000`. Optional; send `null` to remove it.',
				),
			details: z.string().max(512).optional().describe('Details.'),
		})
		.refine(
			(v) =>
				(v.source_contact !== undefined &&
					v.destination_contact !== undefined) !==
				(v.source_company !== undefined && v.destination_company !== undefined),
			{
				path: ['source_contact'],
				message: 'Give two contacts or two companies',
			},
		)
		.optional(),
});
const relationshipsUpdateInput = z.strictObject({
	id: idOf('relationships'),
	body: some(
		z.strictObject({
			source_contact: link
				.optional()
				.describe('Reference of the source contact, e.g. `/v1/contacts/1000`.'),
			destination_contact: link
				.optional()
				.describe(
					'Reference of the destination contact, e.g. `/v1/contacts/1001`.',
				),
			source_company: link
				.optional()
				.describe(
					'Reference of the source company, e.g. `/v1/companies/1000`.',
				),
			destination_company: link
				.optional()
				.describe(
					'Reference of the destination company, e.g. `/v1/companies/1001`.',
				),
			relationship_type: link
				.nullable()
				.optional()
				.describe(
					'Reference of the relationship type, e.g. `/v1/relationship_types/1000`. Optional; send `null` to remove it.',
				),
			details: z.string().max(512).optional().describe('Details.'),
		}),
	),
});
const relationshipsDeleteInput = z.strictObject({ id: idOf('relationships') });
const relationshipTypesListInput = z.strictObject({
	entity: z
		.enum(['contact', 'company'])
		.optional()
		.describe('Only return relationship types enabled for this type of record'),
	is_active: z
		.boolean()
		.optional()
		.describe(
			'`true` for only active relationship types, `false` for only inactive ones',
		),
});
const relationshipTypesGetInput = z.strictObject({
	id: idOf('relationship_types'),
});
const relationshipTypesSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([relationshipTypesFilter, z.array(relationshipTypesFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const relationshipTypesCreateInput = z.strictObject({
	body: z.strictObject({
		forward: z
			.string()
			.max(512)
			.describe(
				'Text that reads from the source to the destination, e.g. `is the parent company of`.',
			),
		reverse: z
			.string()
			.max(512)
			.describe(
				'Text that reads from the destination back to the source, e.g. `is the subsidiary of`.',
			),
		forward_title: z
			.string()
			.max(256)
			.optional()
			.describe('Short name for the source, e.g. `Parent Company`.'),
		reverse_title: z
			.string()
			.max(256)
			.optional()
			.describe('Short name for the destination, e.g. `Subsidiary`.'),
		for_contact: z
			.boolean()
			.optional()
			.describe(
				'Whether the type can be used between contacts. Defaults to `true`.',
			),
		for_company: z
			.boolean()
			.optional()
			.describe(
				'Whether the type can be used between companies. Defaults to `true`.',
			),
	}),
});
const relationshipTypesUpdateInput = z.strictObject({
	id: idOf('relationship_types'),
	body: some(
		z.strictObject({
			forward: z
				.string()
				.max(512)
				.optional()
				.describe(
					'Text that reads from the source to the destination, e.g. `is the parent company of`.',
				),
			reverse: z
				.string()
				.max(512)
				.optional()
				.describe(
					'Text that reads from the destination back to the source, e.g. `is the subsidiary of`.',
				),
			forward_title: z
				.string()
				.max(256)
				.optional()
				.describe('Short name for the source, e.g. `Parent Company`.'),
			reverse_title: z
				.string()
				.max(256)
				.optional()
				.describe('Short name for the destination, e.g. `Subsidiary`.'),
			for_contact: z
				.boolean()
				.optional()
				.describe('Whether the type can be used between contacts.'),
			for_company: z
				.boolean()
				.optional()
				.describe('Whether the type can be used between companies.'),
		}),
	),
});
const resourcesListInput = z.strictObject({});
const resourcesGetInput = z.strictObject({ id: idOf('resources') });
const resourcesSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([resourcesFilter, z.array(resourcesFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const resourcesCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().max(256).describe('Name, e.g. `Boardroom`.'),
		location: z.string().max(256).optional().describe('Where the resource is.'),
		details: z.string().max(512).optional().describe('Details.'),
		hex_colour: z
			.string()
			.optional()
			.describe(
				'Colour as `#rrggbb`, e.g. `#036903`. An alpha value is ignored; colours are always returned with `ff`.',
			),
		is_active: z
			.boolean()
			.optional()
			.describe('Whether the resource can be booked. Defaults to `true`.'),
	}),
});
const resourcesUpdateInput = z.strictObject({
	id: idOf('resources'),
	body: some(
		z.strictObject({
			name: z.string().max(256).optional().describe('Name, e.g. `Boardroom`.'),
			location: z
				.string()
				.max(256)
				.optional()
				.describe('Where the resource is.'),
			details: z.string().max(512).optional().describe('Details.'),
			hex_colour: z
				.string()
				.optional()
				.describe(
					'Colour as `#rrggbb`, e.g. `#036903`. An alpha value is ignored; colours are always returned with `ff`.',
				),
			is_active: z
				.boolean()
				.optional()
				.describe('Whether the resource can be booked.'),
		}),
	),
});
const resourcesDeleteInput = z.strictObject({ id: idOf('resources') });
const formDefinitionsListInput = z.strictObject({
	include_trash: z
		.boolean()
		.optional()
		.describe(
			'Set to `true` to include form definitions that are in the trash.',
		),
	entity: z
		.enum([
			'contact',
			'company',
			'opportunity',
			'project',
			'task',
			'appointment',
			'group',
			'note',
			'email',
		])
		.optional()
		.describe('Only return definitions enabled for this type of record'),
	is_active: z
		.boolean()
		.optional()
		.describe(
			'`true` for only active definitions, `false` for only inactive ones',
		),
});
const formDefinitionsGetInput = z.strictObject({
	id: idOf('form_definitions'),
	short_mode: z
		.boolean()
		.optional()
		.describe(
			'Return a smaller version of the record that leaves out lists and linked records.',
		),
});
const formDefinitionsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1).describe('Name of the form definition. Required.'),
		description: z.string().optional().describe('Description.'),
		is_active: z
			.boolean()
			.optional()
			.describe(
				'Whether new forms can be made from this definition. Defaults to `true`.',
			),
		entities: z
			.array(recordKind)
			.min(1)
			.describe(
				'The types of record it can be added to: contact, company, opportunity, project, task, appointment, group, note, email.',
			)
			.optional(),
		key_definitions: z
			.array(formField)
			.min(1)
			.max(64)
			.optional()
			.describe(
				'The fields on the form (max 64), each identified by `name`. Sending an array replaces the fields it names and adds new ones. Send `{"add": [...], "remove": [{"name": "..."}]}` to add or remove specific fields.',
			),
	}),
});
const formDefinitionsUpdateInput = z.strictObject({
	id: idOf('form_definitions'),
	body: some(
		z.strictObject({
			name: z.string().optional().describe('Name of the form definition.'),
			description: z.string().optional().describe('Description.'),
			is_active: z
				.boolean()
				.optional()
				.describe('Whether new forms can be made from this definition.'),
			entities: z
				.array(recordKind)
				.min(1)
				.describe(
					'The types of record it can be added to: contact, company, opportunity, project, task, appointment, group, note, email.',
				)
				.optional(),
			key_definitions: change(formField.partial({ type: true }))
				.optional()
				.describe(
					'The fields on the form (max 64), each identified by `name`. Sending an array replaces the fields it names and adds new ones. Send `{"add": [...], "remove": [{"name": "..."}]}` to add or remove specific fields.',
				),
		}),
	),
});
const formDefinitionsDeleteInput = z.strictObject({
	id: idOf('form_definitions'),
});
const usersListInput = z.strictObject({});
const usersGetInput = z.strictObject({
	id: idOf('users'),
	short_mode: z
		.boolean()
		.optional()
		.describe(
			'Return a smaller version of the record that leaves out lists and linked records.',
		),
});
const teamsListInput = z.strictObject({});
const teamsGetInput = z.strictObject({ id: idOf('teams') });
const pipelinesListInput = z.strictObject({});
const pipelinesGetInput = z.strictObject({ id: idOf('pipelines') });
const pipelineStagesListInput = z.strictObject({});
const pipelineStagesGetInput = z.strictObject({ id: idOf('pipeline_stages') });
const usersSearchInput = z.strictObject({
	full_records: z.boolean().optional().describe('true returns whole records.'),
	body: z.union([usersFilter, z.array(usersFilter)]),
	limit: z
		.number()
		.int()
		.min(1)
		.max(250)
		.optional()
		.describe(
			'Records on a page, 250 at most. The default is 50, or 10 with full_records.',
		),
	start: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Where the page starts. Take it from next.'),
});
const categoriesListInput = z.strictObject({
	entity: z
		.enum([
			'contact',
			'company',
			'project',
			'opportunity',
			'task',
			'appointment',
			'group',
			'note',
			'email',
		])
		.optional()
		.describe('Only return categories enabled for this type of record'),
	is_active: z
		.boolean()
		.optional()
		.describe(
			'`true` for only active categories, `false` for only inactive ones',
		),
});
const categoriesGetInput = z.strictObject({ id: idOf('categories') });
const categoriesDeleteInput = z.strictObject({ id: idOf('categories') });
const keywordsListInput = z.strictObject({
	entity: z
		.enum([
			'contact',
			'company',
			'project',
			'opportunity',
			'task',
			'appointment',
			'group',
			'note',
			'email',
			'form',
		])
		.optional()
		.describe('Only return keywords enabled for this type of record'),
	is_active: z
		.boolean()
		.optional()
		.describe(
			'`true` for only active keywords, `false` for only inactive ones',
		),
});
const keywordsGetInput = z.strictObject({ id: idOf('keywords') });
const keywordsDeleteInput = z.strictObject({ id: idOf('keywords') });
const labelsListInput = z.strictObject({
	label_type: z
		.enum(['social_profiles', 'emails', 'urls', 'phone_numbers', 'addresses'])
		.describe(
			'Which labels to list: `social_profiles`, `emails`, `urls`, `phone_numbers` or `addresses`',
		),
});
const companyTypesListInput = z.strictObject({});
const industriesListInput = z.strictObject({});
const regionsListInput = z.strictObject({});
const opportunityTypesListInput = z.strictObject({});
const webhookSubscriptionsListInput = z.strictObject({});
const webhookSubscriptionsGetInput = z.strictObject({
	id: z
		.string()
		.regex(/^(\/v1\/subscriptions\/)?[0-9a-f-]{36}$/)
		.transform((v) => v.split('/').at(-1)!)
		.describe('The id at the end of its address, or the whole address.'),
});
const webhookSubscriptionsCreateInput = z.strictObject({
	body: z.strictObject({
		target_url: z
			.url({ protocol: /^https$/ })
			.refine(
				(v) => new URL(v).pathname.length > 1 && !v.includes('***'),
				'Use a whole HTTPS address with a path',
			)
			.describe(
				'The HTTPS URL to notify, including a path, e.g. `https://example.com/daylite/contact-created`.',
			),
		event: z
			.enum([
				'appointment.insert',
				'appointment.update',
				'appointment.trash',
				'appointment.delete',
				'category.insert',
				'category.update',
				'category.delete',
				'company.insert',
				'company.update',
				'company.trash',
				'company.delete',
				'contact.insert',
				'contact.update',
				'contact.trash',
				'contact.delete',
				'email.insert',
				'email.update',
				'email.trash',
				'email.delete',
				'form.insert',
				'form.update',
				'form.trash',
				'form.delete',
				'form_definition.insert',
				'form_definition.update',
				'form_definition.trash',
				'form_definition.delete',
				'group.insert',
				'group.update',
				'group.trash',
				'group.delete',
				'keyword.insert',
				'keyword.update',
				'keyword.delete',
				'note.insert',
				'note.update',
				'note.trash',
				'note.delete',
				'opportunity.insert',
				'opportunity.update',
				'opportunity.trash',
				'opportunity.delete',
				'project.insert',
				'project.update',
				'project.trash',
				'project.delete',
				'relationship.insert',
				'relationship.update',
				'relationship.delete',
				'resource.insert',
				'resource.update',
				'resource.delete',
				'role.insert',
				'role.update',
				'role.trash',
				'role.delete',
				'role_type.insert',
				'role_type.update',
				'role_type.delete',
				'task.insert',
				'task.update',
				'task.trash',
				'task.delete',
				'team.insert',
				'team.update',
				'team.delete',
				'user.insert',
				'user.update',
			])
			.describe(
				'The record type and operation, as `type.operation`, e.g. `contact.insert`. Types: `appointment`, `category`, `company`, `contact`, `email`, `form`, `form_definition`, `group`, `keyword`, `note`, `opportunity`, `project`, `relationship`, `resource`, `role`, `role_type`, `task`, `team`, `user`. Operations: `insert` (created), `update` (changed), `trash` (moved to the trash) and `delete` (permanently deleted).',
			),
	}),
});
const webhookSubscriptionsDeleteInput = z.strictObject({
	id: z
		.string()
		.regex(/^(\/v1\/subscriptions\/)?[0-9a-f-]{36}$/)
		.transform((v) => v.split('/').at(-1)!)
		.describe('The id at the end of its address, or the whole address.'),
});
export const dayliteEndpointInputSchemas: {
	'account.get': typeof accountGetInput;
	'contacts.list': typeof contactsListInput;
	'contacts.get': typeof contactsGetInput;
	'contacts.search': typeof contactsSearchInput;
	'contacts.create': typeof contactsCreateInput;
	'contacts.update': typeof contactsUpdateInput;
	'contacts.delete': typeof contactsDeleteInput;
	'companies.list': typeof companiesListInput;
	'companies.get': typeof companiesGetInput;
	'companies.search': typeof companiesSearchInput;
	'companies.create': typeof companiesCreateInput;
	'companies.update': typeof companiesUpdateInput;
	'companies.delete': typeof companiesDeleteInput;
	'opportunities.list': typeof opportunitiesListInput;
	'opportunities.get': typeof opportunitiesGetInput;
	'opportunities.search': typeof opportunitiesSearchInput;
	'opportunities.create': typeof opportunitiesCreateInput;
	'opportunities.update': typeof opportunitiesUpdateInput;
	'opportunities.delete': typeof opportunitiesDeleteInput;
	'projects.list': typeof projectsListInput;
	'projects.get': typeof projectsGetInput;
	'projects.search': typeof projectsSearchInput;
	'projects.create': typeof projectsCreateInput;
	'projects.update': typeof projectsUpdateInput;
	'projects.delete': typeof projectsDeleteInput;
	'tasks.list': typeof tasksListInput;
	'tasks.get': typeof tasksGetInput;
	'tasks.search': typeof tasksSearchInput;
	'tasks.create': typeof tasksCreateInput;
	'tasks.update': typeof tasksUpdateInput;
	'tasks.delete': typeof tasksDeleteInput;
	'appointments.list': typeof appointmentsListInput;
	'appointments.get': typeof appointmentsGetInput;
	'appointments.search': typeof appointmentsSearchInput;
	'appointments.create': typeof appointmentsCreateInput;
	'appointments.update': typeof appointmentsUpdateInput;
	'appointments.delete': typeof appointmentsDeleteInput;
	'notes.list': typeof notesListInput;
	'notes.get': typeof notesGetInput;
	'notes.search': typeof notesSearchInput;
	'notes.create': typeof notesCreateInput;
	'notes.update': typeof notesUpdateInput;
	'notes.delete': typeof notesDeleteInput;
	'groups.list': typeof groupsListInput;
	'groups.get': typeof groupsGetInput;
	'groups.search': typeof groupsSearchInput;
	'groups.create': typeof groupsCreateInput;
	'groups.update': typeof groupsUpdateInput;
	'groups.delete': typeof groupsDeleteInput;
	'forms.list': typeof formsListInput;
	'forms.get': typeof formsGetInput;
	'forms.search': typeof formsSearchInput;
	'forms.create': typeof formsCreateInput;
	'forms.update': typeof formsUpdateInput;
	'forms.delete': typeof formsDeleteInput;
	'files.list': typeof filesListInput;
	'files.get': typeof filesGetInput;
	'files.search': typeof filesSearchInput;
	'files.update': typeof filesUpdateInput;
	'files.delete': typeof filesDeleteInput;
	'emails.list': typeof emailsListInput;
	'emails.get': typeof emailsGetInput;
	'emails.search': typeof emailsSearchInput;
	'emails.create': typeof emailsCreateInput;
	'emails.update': typeof emailsUpdateInput;
	'emails.delete': typeof emailsDeleteInput;
	'appointments.changeInvitations': typeof appointmentsChangeInvitationsInput;
	'groups.changeSubgroups': typeof groupsChangeSubgroupsInput;
	'tasks.changeSubtasks': typeof tasksChangeSubtasksInput;
	'records.count': typeof recordsCountInput;
	'records.listEmails': typeof recordsListEmailsInput;
	'records.setOwner': typeof recordsSetOwnerInput;
	'trash.list': typeof trashListInput;
	'trash.get': typeof trashGetInput;
	'trash.restore': typeof trashRestoreInput;
	'extraFields.list': typeof extraFieldsListInput;
	'extraFields.rename': typeof extraFieldsRenameInput;
	'images.delete': typeof imagesDeleteInput;
	'emails.searchBodies': typeof emailsSearchBodiesInput;
	'emails.getTotals': typeof emailsGetTotalsInput;
	'roles.list': typeof rolesListInput;
	'roles.get': typeof rolesGetInput;
	'roles.search': typeof rolesSearchInput;
	'roles.create': typeof rolesCreateInput;
	'roles.update': typeof rolesUpdateInput;
	'roles.delete': typeof rolesDeleteInput;
	'roleTypes.list': typeof roleTypesListInput;
	'roleTypes.get': typeof roleTypesGetInput;
	'roleTypes.search': typeof roleTypesSearchInput;
	'roleTypes.create': typeof roleTypesCreateInput;
	'roleTypes.update': typeof roleTypesUpdateInput;
	'roleTypes.delete': typeof roleTypesDeleteInput;
	'relationships.list': typeof relationshipsListInput;
	'relationships.get': typeof relationshipsGetInput;
	'relationships.search': typeof relationshipsSearchInput;
	'relationships.create': typeof relationshipsCreateInput;
	'relationships.update': typeof relationshipsUpdateInput;
	'relationships.delete': typeof relationshipsDeleteInput;
	'relationshipTypes.list': typeof relationshipTypesListInput;
	'relationshipTypes.get': typeof relationshipTypesGetInput;
	'relationshipTypes.search': typeof relationshipTypesSearchInput;
	'relationshipTypes.create': typeof relationshipTypesCreateInput;
	'relationshipTypes.update': typeof relationshipTypesUpdateInput;
	'resources.list': typeof resourcesListInput;
	'resources.get': typeof resourcesGetInput;
	'resources.search': typeof resourcesSearchInput;
	'resources.create': typeof resourcesCreateInput;
	'resources.update': typeof resourcesUpdateInput;
	'resources.delete': typeof resourcesDeleteInput;
	'formDefinitions.list': typeof formDefinitionsListInput;
	'formDefinitions.get': typeof formDefinitionsGetInput;
	'formDefinitions.create': typeof formDefinitionsCreateInput;
	'formDefinitions.update': typeof formDefinitionsUpdateInput;
	'formDefinitions.delete': typeof formDefinitionsDeleteInput;
	'users.list': typeof usersListInput;
	'users.get': typeof usersGetInput;
	'teams.list': typeof teamsListInput;
	'teams.get': typeof teamsGetInput;
	'pipelines.list': typeof pipelinesListInput;
	'pipelines.get': typeof pipelinesGetInput;
	'pipelineStages.list': typeof pipelineStagesListInput;
	'pipelineStages.get': typeof pipelineStagesGetInput;
	'users.search': typeof usersSearchInput;
	'categories.list': typeof categoriesListInput;
	'categories.get': typeof categoriesGetInput;
	'categories.delete': typeof categoriesDeleteInput;
	'keywords.list': typeof keywordsListInput;
	'keywords.get': typeof keywordsGetInput;
	'keywords.delete': typeof keywordsDeleteInput;
	'labels.list': typeof labelsListInput;
	'companyTypes.list': typeof companyTypesListInput;
	'industries.list': typeof industriesListInput;
	'regions.list': typeof regionsListInput;
	'opportunityTypes.list': typeof opportunityTypesListInput;
	'webhookSubscriptions.list': typeof webhookSubscriptionsListInput;
	'webhookSubscriptions.get': typeof webhookSubscriptionsGetInput;
	'webhookSubscriptions.create': typeof webhookSubscriptionsCreateInput;
	'webhookSubscriptions.delete': typeof webhookSubscriptionsDeleteInput;
} = {
	'account.get': accountGetInput,
	'contacts.list': contactsListInput,
	'contacts.get': contactsGetInput,
	'contacts.search': contactsSearchInput,
	'contacts.create': contactsCreateInput,
	'contacts.update': contactsUpdateInput,
	'contacts.delete': contactsDeleteInput,
	'companies.list': companiesListInput,
	'companies.get': companiesGetInput,
	'companies.search': companiesSearchInput,
	'companies.create': companiesCreateInput,
	'companies.update': companiesUpdateInput,
	'companies.delete': companiesDeleteInput,
	'opportunities.list': opportunitiesListInput,
	'opportunities.get': opportunitiesGetInput,
	'opportunities.search': opportunitiesSearchInput,
	'opportunities.create': opportunitiesCreateInput,
	'opportunities.update': opportunitiesUpdateInput,
	'opportunities.delete': opportunitiesDeleteInput,
	'projects.list': projectsListInput,
	'projects.get': projectsGetInput,
	'projects.search': projectsSearchInput,
	'projects.create': projectsCreateInput,
	'projects.update': projectsUpdateInput,
	'projects.delete': projectsDeleteInput,
	'tasks.list': tasksListInput,
	'tasks.get': tasksGetInput,
	'tasks.search': tasksSearchInput,
	'tasks.create': tasksCreateInput,
	'tasks.update': tasksUpdateInput,
	'tasks.delete': tasksDeleteInput,
	'appointments.list': appointmentsListInput,
	'appointments.get': appointmentsGetInput,
	'appointments.search': appointmentsSearchInput,
	'appointments.create': appointmentsCreateInput,
	'appointments.update': appointmentsUpdateInput,
	'appointments.delete': appointmentsDeleteInput,
	'notes.list': notesListInput,
	'notes.get': notesGetInput,
	'notes.search': notesSearchInput,
	'notes.create': notesCreateInput,
	'notes.update': notesUpdateInput,
	'notes.delete': notesDeleteInput,
	'groups.list': groupsListInput,
	'groups.get': groupsGetInput,
	'groups.search': groupsSearchInput,
	'groups.create': groupsCreateInput,
	'groups.update': groupsUpdateInput,
	'groups.delete': groupsDeleteInput,
	'forms.list': formsListInput,
	'forms.get': formsGetInput,
	'forms.search': formsSearchInput,
	'forms.create': formsCreateInput,
	'forms.update': formsUpdateInput,
	'forms.delete': formsDeleteInput,
	'files.list': filesListInput,
	'files.get': filesGetInput,
	'files.search': filesSearchInput,
	'files.update': filesUpdateInput,
	'files.delete': filesDeleteInput,
	'emails.list': emailsListInput,
	'emails.get': emailsGetInput,
	'emails.search': emailsSearchInput,
	'emails.create': emailsCreateInput,
	'emails.update': emailsUpdateInput,
	'emails.delete': emailsDeleteInput,
	'appointments.changeInvitations': appointmentsChangeInvitationsInput,
	'groups.changeSubgroups': groupsChangeSubgroupsInput,
	'tasks.changeSubtasks': tasksChangeSubtasksInput,
	'records.count': recordsCountInput,
	'records.listEmails': recordsListEmailsInput,
	'records.setOwner': recordsSetOwnerInput,
	'trash.list': trashListInput,
	'trash.get': trashGetInput,
	'trash.restore': trashRestoreInput,
	'extraFields.list': extraFieldsListInput,
	'extraFields.rename': extraFieldsRenameInput,
	'images.delete': imagesDeleteInput,
	'emails.searchBodies': emailsSearchBodiesInput,
	'emails.getTotals': emailsGetTotalsInput,
	'roles.list': rolesListInput,
	'roles.get': rolesGetInput,
	'roles.search': rolesSearchInput,
	'roles.create': rolesCreateInput,
	'roles.update': rolesUpdateInput,
	'roles.delete': rolesDeleteInput,
	'roleTypes.list': roleTypesListInput,
	'roleTypes.get': roleTypesGetInput,
	'roleTypes.search': roleTypesSearchInput,
	'roleTypes.create': roleTypesCreateInput,
	'roleTypes.update': roleTypesUpdateInput,
	'roleTypes.delete': roleTypesDeleteInput,
	'relationships.list': relationshipsListInput,
	'relationships.get': relationshipsGetInput,
	'relationships.search': relationshipsSearchInput,
	'relationships.create': relationshipsCreateInput,
	'relationships.update': relationshipsUpdateInput,
	'relationships.delete': relationshipsDeleteInput,
	'relationshipTypes.list': relationshipTypesListInput,
	'relationshipTypes.get': relationshipTypesGetInput,
	'relationshipTypes.search': relationshipTypesSearchInput,
	'relationshipTypes.create': relationshipTypesCreateInput,
	'relationshipTypes.update': relationshipTypesUpdateInput,
	'resources.list': resourcesListInput,
	'resources.get': resourcesGetInput,
	'resources.search': resourcesSearchInput,
	'resources.create': resourcesCreateInput,
	'resources.update': resourcesUpdateInput,
	'resources.delete': resourcesDeleteInput,
	'formDefinitions.list': formDefinitionsListInput,
	'formDefinitions.get': formDefinitionsGetInput,
	'formDefinitions.create': formDefinitionsCreateInput,
	'formDefinitions.update': formDefinitionsUpdateInput,
	'formDefinitions.delete': formDefinitionsDeleteInput,
	'users.list': usersListInput,
	'users.get': usersGetInput,
	'teams.list': teamsListInput,
	'teams.get': teamsGetInput,
	'pipelines.list': pipelinesListInput,
	'pipelines.get': pipelinesGetInput,
	'pipelineStages.list': pipelineStagesListInput,
	'pipelineStages.get': pipelineStagesGetInput,
	'users.search': usersSearchInput,
	'categories.list': categoriesListInput,
	'categories.get': categoriesGetInput,
	'categories.delete': categoriesDeleteInput,
	'keywords.list': keywordsListInput,
	'keywords.get': keywordsGetInput,
	'keywords.delete': keywordsDeleteInput,
	'labels.list': labelsListInput,
	'companyTypes.list': companyTypesListInput,
	'industries.list': industriesListInput,
	'regions.list': regionsListInput,
	'opportunityTypes.list': opportunityTypesListInput,
	'webhookSubscriptions.list': webhookSubscriptionsListInput,
	'webhookSubscriptions.get': webhookSubscriptionsGetInput,
	'webhookSubscriptions.create': webhookSubscriptionsCreateInput,
	'webhookSubscriptions.delete': webhookSubscriptionsDeleteInput,
};
const accountGetOutput = z.looseObject({
	application_identifier: z.string().nullish(),
	ip_address: z.string().nullish(),
	scopes: z.array(z.string()).nullish(),
	user: z.string().nullish(),
	customer: numeric.nullish(),
});
const contactsListOutput = z.array(
	z.looseObject({
		self: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		middle_name: z.string().nullish(),
	}),
);
const contactsGetOutput = z.looseObject({
	self: z.string().nullish(),
	prefix: z.string().nullish(),
	first_name: z.string().nullish(),
	middle_name: z.string().nullish(),
	last_name: z.string().nullish(),
	full_name: z.string().nullish(),
	birthday: z.string().nullish(),
	flagged: z.boolean().nullish(),
	category: z.string().nullish(),
	keywords: z.array(z.string()).nullish(),
	extra_fields: z
		.record(
			z.string(),
			z.looseObject({
				value: z.string().nullish(),
				display_name: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				address: z.string().nullish(),
				ordering: numeric.nullish(),
			}),
		)
		.nullish(),
	phone_numbers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				format: z.string().nullish(),
				number: z.string().nullish(),
				ordering: numeric.nullish(),
			}),
		)
		.nullish(),
	addresses: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				street: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				postal_code: z.string().nullish(),
				country: z.string().nullish(),
				ordering: numeric.nullish(),
			}),
		)
		.nullish(),
	details: z.string().nullish(),
	companies: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				department: z.string().nullish(),
				role: z.string().nullish(),
				default: z.boolean().nullish(),
				company: z.string().nullish(),
			}),
		)
		.nullish(),
	opportunities: z
		.array(
			z.looseObject({
				role: z.string().nullish(),
				opportunity: z.string().nullish(),
			}),
		)
		.nullish(),
	contacts: z
		.array(
			z.looseObject({
				contact: z.string().nullish(),
				relationship_type: z
					.looseObject({
						self: z.string().nullish(),
						description: z.string().nullish(),
					})
					.nullish(),
				direction: z.string().nullish(),
			}),
		)
		.nullish(),
	tasks: z.array(z.looseObject({ task: z.string().nullish() })).nullish(),
	owner: z.string().nullish(),
	creator: z.string().nullish(),
	trashed: z.boolean().nullish(),
	create_date: z.string().nullish(),
	modify_date: z.string().nullish(),
});
const contactsSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({
			self: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
		}),
	),
	next: z.string().nullish(),
});
const contactsCreateOutput = created;
const contactsUpdateOutput = updated;
const contactsDeleteOutput = z.null();
const companiesListOutput = z.array(
	z.looseObject({ self: z.string().nullish(), name: z.string().nullish() }),
);
const companiesGetOutput = z.looseObject({
	self: z.string().nullish(),
	name: z.string().nullish(),
	category: z.string().nullish(),
	keywords: z.array(z.string()).nullish(),
	type: z.string().nullish(),
	industry: z.string().nullish(),
	region: z.string().nullish(),
	details: z.string().nullish(),
	contacts: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				department: z.string().nullish(),
				role: z.string().nullish(),
				contact: z.string().nullish(),
			}),
		)
		.nullish(),
	owner: z.string().nullish(),
	creator: z.string().nullish(),
	create_date: z.string().nullish(),
	modify_date: z.string().nullish(),
});
const companiesSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({ self: z.string().nullish(), name: z.string().nullish() }),
	),
	next: z.string().nullish(),
});
const companiesCreateOutput = created;
const companiesUpdateOutput = updated;
const companiesDeleteOutput = z.null();
const opportunitiesListOutput = z.array(
	z.looseObject({ self: z.string().nullish(), name: z.string().nullish() }),
);
const opportunitiesGetOutput = z.looseObject({
	self: z.string().nullish(),
	name: z.string().nullish(),
	category: z.string().nullish(),
	keywords: z.array(z.string()).nullish(),
	state: z.string().nullish(),
	probability: numeric.nullish(),
	forecasted: z.string().nullish(),
	start: z.string().nullish(),
	details: z.string().nullish(),
	contacts: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				role: z.string().nullish(),
				department: z.string().nullish(),
				contact: z.string().nullish(),
			}),
		)
		.nullish(),
	companies: z
		.array(
			z.looseObject({
				role: z.string().nullish(),
				contact: z.string().nullish(),
			}),
		)
		.nullish(),
	owner: z.string().nullish(),
	creator: z.string().nullish(),
	create_date: z.string().nullish(),
	modify_date: z.string().nullish(),
});
const opportunitiesSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({ self: z.string().nullish(), name: z.string().nullish() }),
	),
	next: z.string().nullish(),
});
const opportunitiesCreateOutput = created;
const opportunitiesUpdateOutput = updated;
const opportunitiesDeleteOutput = z.null();
const projectsListOutput = z.array(
	z.looseObject({ self: z.string().nullish(), name: z.string().nullish() }),
);
const projectsGetOutput = z.looseObject({
	self: z.string().nullish(),
	name: z.string().nullish(),
	category: z.string().nullish(),
	keywords: z.array(z.string()).nullish(),
	status: z.string().nullish(),
	due: z.string().nullish(),
	started: z.string().nullish(),
	details: z.string().nullish(),
	owner: z.string().nullish(),
	creator: z.string().nullish(),
	create_date: z.string().nullish(),
	modify_date: z.string().nullish(),
});
const projectsSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({ self: z.string().nullish(), name: z.string().nullish() }),
	),
	next: z.string().nullish(),
});
const projectsCreateOutput = created;
const projectsUpdateOutput = updated;
const projectsDeleteOutput = z.null();
const tasksListOutput = z.array(
	z.looseObject({ self: z.string().nullish(), title: z.string().nullish() }),
);
const tasksGetOutput = z.looseObject({
	self: z.string().nullish(),
	title: z.string().nullish(),
	details: z.string().nullish(),
	category: z.string().nullish(),
	keywords: z.array(z.string()).nullish(),
	due: z.string().nullish(),
	type: z.string().nullish(),
	status: z.string().nullish(),
	priority: z.string().nullish(),
	estimated_time: numeric.nullish(),
	subtasks: z.array(z.string()).nullish(),
	contacts: z.array(z.looseObject({ contact: z.string().nullish() })).nullish(),
	opportunities: z
		.array(z.looseObject({ opportunity: z.string().nullish() }))
		.nullish(),
	owner: z.string().nullish(),
	creator: z.string().nullish(),
	trashed: z.boolean().nullish(),
	create_date: z.string().nullish(),
	modify_date: z.string().nullish(),
});
const tasksSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({ self: z.string().nullish(), title: z.string().nullish() }),
	),
	next: z.string().nullish(),
});
const tasksCreateOutput = created;
const tasksUpdateOutput = updated;
const tasksDeleteOutput = z.null();
const appointmentsListOutput = z.array(
	z.looseObject({ self: z.string().nullish(), subject: z.string().nullish() }),
);
const appointmentsGetOutput = z.looseObject({
	self: z.string().nullish(),
	subject: z.string().nullish(),
	timezone: z.string().nullish(),
	all_day: z.boolean().nullish(),
	local_start: z.string().nullish(),
	local_end: z.string().nullish(),
	utc_start: z.string().nullish(),
	utc_end: z.string().nullish(),
	show_as: z.string().nullish(),
	category: z.string().nullish(),
	resources: z.array(z.string()).nullish(),
	keywords: z.array(z.string()).nullish(),
	invitations: z
		.array(
			z.looseObject({
				invitee: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	contacts: z.array(z.looseObject({ contact: z.string().nullish() })).nullish(),
	projects: z.array(z.looseObject({ project: z.string().nullish() })).nullish(),
	type: z.string().nullish(),
	status: z.string().nullish(),
	location: z.string().nullish(),
	owner: z.string().nullish(),
	creator: z.string().nullish(),
	trashed: z.boolean().nullish(),
	create_date: z.string().nullish(),
	modify_date: z.string().nullish(),
});
const appointmentsSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({
			self: z.string().nullish(),
			subject: z.string().nullish(),
		}),
	),
	next: z.string().nullish(),
});
const appointmentsCreateOutput = created;
const appointmentsUpdateOutput = updated;
const appointmentsDeleteOutput = z.null();
const notesListOutput = z.array(
	z.looseObject({ self: z.string().nullish(), title: z.string().nullish() }),
);
const notesGetOutput = z.looseObject({
	self: z.string().nullish(),
	title: z.string().nullish(),
	details: z.string().nullish(),
	category: z.string().nullish(),
	keywords: z.array(z.string()).nullish(),
	contacts: z.array(z.looseObject({ contact: z.string().nullish() })).nullish(),
	owner: z.string().nullish(),
	creator: z.string().nullish(),
	trashed: z.boolean().nullish(),
	create_date: z.string().nullish(),
	modify_date: z.string().nullish(),
});
const notesSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({ self: z.string().nullish(), title: z.string().nullish() }),
	),
	next: z.string().nullish(),
});
const notesCreateOutput = created;
const notesUpdateOutput = updated;
const notesDeleteOutput = z.null();
const groupsListOutput = z.array(
	z.looseObject({ self: z.string().nullish(), name: z.string().nullish() }),
);
const groupsGetOutput = z.looseObject({
	self: z.string().nullish(),
	name: z.string().nullish(),
	details: z.string().nullish(),
	priority: numeric.nullish(),
	category: z.string().nullish(),
	keywords: z.array(z.string()).nullish(),
	extra_fields: z
		.record(
			z.string(),
			z.looseObject({
				value: z.string().nullish(),
				display_name: z.string().nullish(),
			}),
		)
		.nullish(),
	contacts: z.array(z.looseObject({ contact: z.string().nullish() })).nullish(),
	companies: z
		.array(z.looseObject({ company: z.string().nullish() }))
		.nullish(),
	subgroups: z.array(z.string()).nullish(),
	start: z.string().nullish(),
	end: z.string().nullish(),
	owner: z.string().nullish(),
	creator: z.string().nullish(),
	trashed: z.boolean().nullish(),
	create_date: z.string().nullish(),
	modify_date: z.string().nullish(),
});
const groupsSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({ self: z.string().nullish(), name: z.string().nullish() }),
	),
	next: z.string().nullish(),
});
const groupsCreateOutput = created;
const groupsUpdateOutput = updated;
const groupsDeleteOutput = z.null();
const formsListOutput = z.array(
	z.looseObject({ self: z.string().nullish(), name: z.string().nullish() }),
);
const formsGetOutput = z.looseObject({
	self: z.string().nullish(),
	name: z.string().nullish(),
	keywords: z.array(z.string()).nullish(),
	definition: z
		.looseObject({
			name: z.string().nullish(),
			definition: z.string().nullish(),
		})
		.nullish(),
	contacts: z.array(z.looseObject({ contact: z.string().nullish() })).nullish(),
	values: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				value: z.json().nullish(),
				values: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
	owner: z.string().nullish(),
	trashed: z.boolean().nullish(),
	create_date: z.string().nullish(),
	modify_date: z.string().nullish(),
});
const formsSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({ self: z.string().nullish(), name: z.string().nullish() }),
	),
	next: z.string().nullish(),
});
const formsCreateOutput = created;
const formsUpdateOutput = updated;
const formsDeleteOutput = z.null();
const filesListOutput = z.array(
	z.looseObject({
		self: z.string().nullish(),
		name: z.string().nullish(),
		title: z.string().nullish(),
	}),
);
const filesGetOutput = z.looseObject({
	self: z.string().nullish(),
	name: z.string().nullish(),
	title: z.string().nullish(),
	size: numeric.nullish(),
	extension: z.string().nullish(),
	note: z.string().nullish(),
	is_uploaded: z.boolean().nullish(),
	contacts: z.array(z.looseObject({ contact: z.string().nullish() })).nullish(),
	opportunities: z
		.array(z.looseObject({ opportunity: z.string().nullish() }))
		.nullish(),
	owner: z.string().nullish(),
	trashed: z.boolean().nullish(),
	create_date: z.string().nullish(),
	modify_date: z.string().nullish(),
});
const filesSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({
			self: z.string().nullish(),
			name: z.string().nullish(),
			title: z.string().nullish(),
		}),
	),
	next: z.string().nullish(),
});
const filesUpdateOutput = updated;
const filesDeleteOutput = z.null();
const emailsListOutput = z.array(
	z.looseObject({ self: z.string().nullish(), subject: z.string().nullish() }),
);
const emailsGetOutput = z.looseObject({
	self: z.string().nullish(),
	parent_message_id: reference.nullish(),
	date: z.string().nullish(),
	subject: z.string().nullish(),
	message_id: reference.nullish(),
	from: z.string().nullish(),
	to: z.array(z.string()).nullish(),
	cc: z.array(z.string()).nullish(),
	contacts: z.array(z.looseObject({ contact: z.string().nullish() })).nullish(),
	opportunities: z
		.array(z.looseObject({ opportunity: z.string().nullish() }))
		.nullish(),
	body: z.string().nullish(),
	category: z.string().nullish(),
	keywords: z.array(z.string()).nullish(),
	owner: z.string().nullish(),
	creator: z.string().nullish(),
	trashed: z.boolean().nullish(),
	create_date: z.string().nullish(),
	modify_date: z.string().nullish(),
});
const emailsSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({
			self: z.string().nullish(),
			subject: z.string().nullish(),
		}),
	),
	next: z.string().nullish(),
});
const emailsCreateOutput = created;
const emailsUpdateOutput = updated;
const emailsDeleteOutput = z.null();
const appointmentsChangeInvitationsOutput = updated;
const groupsChangeSubgroupsOutput = updated;
const tasksChangeSubtasksOutput = updated;
const recordsCountOutput = z.looseObject({ count: z.number() });
const recordsListEmailsOutput = z.looseObject({
	results: z.array(z.looseObject({ self: z.string().nullish() })),
	next: z.string().nullish(),
});
const recordsSetOwnerOutput = updated;
const trashListOutput = z.array(z.looseObject({ self: z.string().nullish() }));
const trashGetOutput = z.looseObject({ self: z.string().nullish() });
const trashRestoreOutput = updated;
const extraFieldsListOutput = z.looseObject({
	extra_fields: z
		.record(
			z.string(),
			z.looseObject({
				display_name: z.string().nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
});
const extraFieldsRenameOutput = z.null();
const imagesDeleteOutput = z.null();
const emailsSearchBodiesOutput = z.array(z.string());
const emailsGetTotalsOutput = z.looseObject({
	count: numeric.nullish(),
	body_size_estimate: numeric.nullish(),
});
const rolesListOutput = z.array(
	z.looseObject({ self: z.string().nullish(), title: z.string().nullish() }),
);
const rolesGetOutput = z.looseObject({
	self: z.string().nullish(),
	title: z.string().nullish(),
	department: z.string().nullish(),
	company: z.string().nullish(),
	contact: z.string().nullish(),
	type: z.string().nullish(),
	role: z.string().nullish(),
	create_date: z.string().nullish(),
	trashed: z.boolean().nullish(),
});
const rolesSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({ self: z.string().nullish(), title: z.string().nullish() }),
	),
	next: z.string().nullish(),
});
const rolesCreateOutput = created;
const rolesUpdateOutput = updated;
const rolesDeleteOutput = z.null();
const roleTypesListOutput = z.array(
	z.looseObject({
		self: z.string().nullish(),
		role_name: z.string().nullish(),
		is_active: z.boolean().nullish(),
	}),
);
const roleTypesGetOutput = z.looseObject({
	self: z.string().nullish(),
	role_name: z.string().nullish(),
	is_active: z.boolean().nullish(),
	entities: z.array(z.string()).nullish(),
	create_date: z.string().nullish(),
});
const roleTypesSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({
			self: z.string().nullish(),
			role_name: z.string().nullish(),
			is_active: z.boolean().nullish(),
		}),
	),
	next: z.string().nullish(),
});
const roleTypesCreateOutput = created;
const roleTypesUpdateOutput = updated;
const roleTypesDeleteOutput = z.null();
const relationshipsListOutput = z.array(
	z.looseObject({
		self: z.string().nullish(),
		source: z.string().nullish(),
		destination: z.string().nullish(),
		relationship_type: z.string().nullish(),
	}),
);
const relationshipsGetOutput = z.looseObject({
	self: z.string().nullish(),
	source_contact: z.string().nullish(),
	destination_contact: z.string().nullish(),
	relationship_type: z.string().nullish(),
	details: z.string().nullish(),
	create_date: z.string().nullish(),
});
const relationshipsSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({
			self: z.string().nullish(),
			source: z.string().nullish(),
			destination: z.string().nullish(),
			relationship_type: z.string().nullish(),
		}),
	),
	next: z.string().nullish(),
});
const relationshipsCreateOutput = created;
const relationshipsUpdateOutput = updated;
const relationshipsDeleteOutput = z.null();
const relationshipTypesListOutput = z.array(
	z.looseObject({
		self: z.string().nullish(),
		forward: z.string().nullish(),
		reverse: z.string().nullish(),
	}),
);
const relationshipTypesGetOutput = z.looseObject({
	self: z.string().nullish(),
	forward: z.string().nullish(),
	reverse: z.string().nullish(),
	forward_title: z.string().nullish(),
	reverse_title: z.string().nullish(),
	for_contact: z.boolean().nullish(),
	for_company: z.boolean().nullish(),
	is_active: z.boolean().nullish(),
	create_date: z.string().nullish(),
});
const relationshipTypesSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({
			self: z.string().nullish(),
			forward: z.string().nullish(),
			reverse: z.string().nullish(),
		}),
	),
	next: z.string().nullish(),
});
const relationshipTypesCreateOutput = created;
const relationshipTypesUpdateOutput = updated;
const resourcesListOutput = z.array(
	z.looseObject({ self: z.string().nullish(), name: z.string().nullish() }),
);
const resourcesGetOutput = z.looseObject({
	self: z.string().nullish(),
	name: z.string().nullish(),
	details: z.string().nullish(),
	location: z.string().nullish(),
	hex_colour: z.string().nullish(),
	is_active: z.boolean().nullish(),
	create_date: z.string().nullish(),
});
const resourcesSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({ self: z.string().nullish(), name: z.string().nullish() }),
	),
	next: z.string().nullish(),
});
const resourcesCreateOutput = created;
const resourcesUpdateOutput = updated;
const resourcesDeleteOutput = z.null();
const formDefinitionsListOutput = z.array(
	z.looseObject({ self: z.string().nullish(), name: z.string().nullish() }),
);
const formDefinitionsGetOutput = z.looseObject({
	self: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	is_active: z.boolean().nullish(),
	entities: z.array(z.string()).nullish(),
	key_definitions: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				type: z.string().nullish(),
				default: numeric.nullish(),
				options: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
	trashed: z.boolean().nullish(),
	create_date: z.string().nullish(),
});
const formDefinitionsCreateOutput = created;
const formDefinitionsUpdateOutput = updated;
const formDefinitionsDeleteOutput = z.null();
const usersListOutput = z.array(
	z.looseObject({
		self: z.string().nullish(),
		login: z.string().nullish(),
		is_active: z.boolean().nullish(),
		contact: z.string().nullish(),
	}),
);
const usersGetOutput = z.looseObject({
	self: z.string().nullish(),
	login: z.string().nullish(),
	is_active: z.boolean().nullish(),
	contact: z.string().nullish(),
	access_level: z.string().nullish(),
	access_level_options: z
		.looseObject({
			copy_information_from_lists: z.boolean().nullish(),
			manage_reports: z.boolean().nullish(),
			run_scripts: z.boolean().nullish(),
			delete_items: z.boolean().nullish(),
			import_export_information: z.boolean().nullish(),
			change_all_preferences: z.boolean().nullish(),
		})
		.nullish(),
	hex_colour: z.string().nullish(),
	private_team: z.string().nullish(),
	create_date: z.string().nullish(),
	modify_date: z.string().nullish(),
});
const teamsListOutput = z.array(
	z.looseObject({
		self: z.string().nullish(),
		name: z.string().nullish(),
		is_private: z.boolean().nullish(),
	}),
);
const teamsGetOutput = z.looseObject({
	self: z.string().nullish(),
	name: z.string().nullish(),
	is_private: z.boolean().nullish(),
	users: z
		.array(
			z.looseObject({
				user: z.string().nullish(),
				login: z.string().nullish(),
			}),
		)
		.nullish(),
	create_date: z.string().nullish(),
	modify_date: z.string().nullish(),
});
const pipelinesListOutput = z.array(
	z.looseObject({ self: z.string().nullish(), name: z.string().nullish() }),
);
const pipelinesGetOutput = z.looseObject({
	self: z.string().nullish(),
	name: z.string().nullish(),
	note: z.string().nullish(),
	stages: z
		.array(
			z.looseObject({
				stage: z.string().nullish(),
				name: z.string().nullish(),
				ordering: numeric.nullish(),
			}),
		)
		.nullish(),
	create_date: z.string().nullish(),
	modify_date: z.string().nullish(),
});
const pipelineStagesListOutput = z.array(
	z.looseObject({ self: z.string().nullish(), name: z.string().nullish() }),
);
const pipelineStagesGetOutput = z.looseObject({
	self: z.string().nullish(),
	name: z.string().nullish(),
	ordering: numeric.nullish(),
	create_date: z.string().nullish(),
	modify_date: z.string().nullish(),
});
const usersSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({
			self: z.string().nullish(),
			login: z.string().nullish(),
			is_active: z.boolean().nullish(),
			contact: z.string().nullish(),
		}),
	),
	next: z.string().nullish(),
});
const categoriesListOutput = z.array(
	z.looseObject({
		self: z.string().nullish(),
		name: z.string().nullish(),
		hex_colour: z.string().nullish(),
		is_active: z.boolean().nullish(),
	}),
);
const categoriesGetOutput = z.looseObject({
	self: z.string().nullish(),
	name: z.string().nullish(),
	hex_colour: z.string().nullish(),
	is_active: z.boolean().nullish(),
	create_date: z.string().nullish(),
	modify_date: z.string().nullish(),
});
const categoriesDeleteOutput = z.null();
const keywordsListOutput = z.array(
	z.looseObject({
		self: z.string().nullish(),
		name: z.string().nullish(),
		is_active: z.boolean().nullish(),
	}),
);
const keywordsGetOutput = z.looseObject({
	self: z.string().nullish(),
	name: z.string().nullish(),
	is_active: z.boolean().nullish(),
	create_date: z.string().nullish(),
});
const keywordsDeleteOutput = z.null();
const labelsListOutput = z.array(z.string());
const companyTypesListOutput = z.array(z.string());
const industriesListOutput = z.array(z.string());
const regionsListOutput = z.array(z.string());
const opportunityTypesListOutput = z.array(z.string());
const webhookSubscriptionsListOutput = z.array(
	z.looseObject({
		self: z.string().nullish(),
		target_url: z.string().nullish(),
		application_identifier: z.string().nullish(),
		event: z.string().nullish(),
	}),
);
const webhookSubscriptionsGetOutput = z.looseObject({
	self: z.string().nullish(),
	target_url: z.string().nullish(),
	application_identifier: z.string().nullish(),
	event: z.string().nullish(),
});
const webhookSubscriptionsCreateOutput = z.looseObject({ self: z.string() });
const webhookSubscriptionsDeleteOutput = z.null();
export const dayliteEndpointOutputSchemas: {
	'account.get': typeof accountGetOutput;
	'contacts.list': typeof contactsListOutput;
	'contacts.get': typeof contactsGetOutput;
	'contacts.search': typeof contactsSearchOutput;
	'contacts.create': typeof contactsCreateOutput;
	'contacts.update': typeof contactsUpdateOutput;
	'contacts.delete': typeof contactsDeleteOutput;
	'companies.list': typeof companiesListOutput;
	'companies.get': typeof companiesGetOutput;
	'companies.search': typeof companiesSearchOutput;
	'companies.create': typeof companiesCreateOutput;
	'companies.update': typeof companiesUpdateOutput;
	'companies.delete': typeof companiesDeleteOutput;
	'opportunities.list': typeof opportunitiesListOutput;
	'opportunities.get': typeof opportunitiesGetOutput;
	'opportunities.search': typeof opportunitiesSearchOutput;
	'opportunities.create': typeof opportunitiesCreateOutput;
	'opportunities.update': typeof opportunitiesUpdateOutput;
	'opportunities.delete': typeof opportunitiesDeleteOutput;
	'projects.list': typeof projectsListOutput;
	'projects.get': typeof projectsGetOutput;
	'projects.search': typeof projectsSearchOutput;
	'projects.create': typeof projectsCreateOutput;
	'projects.update': typeof projectsUpdateOutput;
	'projects.delete': typeof projectsDeleteOutput;
	'tasks.list': typeof tasksListOutput;
	'tasks.get': typeof tasksGetOutput;
	'tasks.search': typeof tasksSearchOutput;
	'tasks.create': typeof tasksCreateOutput;
	'tasks.update': typeof tasksUpdateOutput;
	'tasks.delete': typeof tasksDeleteOutput;
	'appointments.list': typeof appointmentsListOutput;
	'appointments.get': typeof appointmentsGetOutput;
	'appointments.search': typeof appointmentsSearchOutput;
	'appointments.create': typeof appointmentsCreateOutput;
	'appointments.update': typeof appointmentsUpdateOutput;
	'appointments.delete': typeof appointmentsDeleteOutput;
	'notes.list': typeof notesListOutput;
	'notes.get': typeof notesGetOutput;
	'notes.search': typeof notesSearchOutput;
	'notes.create': typeof notesCreateOutput;
	'notes.update': typeof notesUpdateOutput;
	'notes.delete': typeof notesDeleteOutput;
	'groups.list': typeof groupsListOutput;
	'groups.get': typeof groupsGetOutput;
	'groups.search': typeof groupsSearchOutput;
	'groups.create': typeof groupsCreateOutput;
	'groups.update': typeof groupsUpdateOutput;
	'groups.delete': typeof groupsDeleteOutput;
	'forms.list': typeof formsListOutput;
	'forms.get': typeof formsGetOutput;
	'forms.search': typeof formsSearchOutput;
	'forms.create': typeof formsCreateOutput;
	'forms.update': typeof formsUpdateOutput;
	'forms.delete': typeof formsDeleteOutput;
	'files.list': typeof filesListOutput;
	'files.get': typeof filesGetOutput;
	'files.search': typeof filesSearchOutput;
	'files.update': typeof filesUpdateOutput;
	'files.delete': typeof filesDeleteOutput;
	'emails.list': typeof emailsListOutput;
	'emails.get': typeof emailsGetOutput;
	'emails.search': typeof emailsSearchOutput;
	'emails.create': typeof emailsCreateOutput;
	'emails.update': typeof emailsUpdateOutput;
	'emails.delete': typeof emailsDeleteOutput;
	'appointments.changeInvitations': typeof appointmentsChangeInvitationsOutput;
	'groups.changeSubgroups': typeof groupsChangeSubgroupsOutput;
	'tasks.changeSubtasks': typeof tasksChangeSubtasksOutput;
	'records.count': typeof recordsCountOutput;
	'records.listEmails': typeof recordsListEmailsOutput;
	'records.setOwner': typeof recordsSetOwnerOutput;
	'trash.list': typeof trashListOutput;
	'trash.get': typeof trashGetOutput;
	'trash.restore': typeof trashRestoreOutput;
	'extraFields.list': typeof extraFieldsListOutput;
	'extraFields.rename': typeof extraFieldsRenameOutput;
	'images.delete': typeof imagesDeleteOutput;
	'emails.searchBodies': typeof emailsSearchBodiesOutput;
	'emails.getTotals': typeof emailsGetTotalsOutput;
	'roles.list': typeof rolesListOutput;
	'roles.get': typeof rolesGetOutput;
	'roles.search': typeof rolesSearchOutput;
	'roles.create': typeof rolesCreateOutput;
	'roles.update': typeof rolesUpdateOutput;
	'roles.delete': typeof rolesDeleteOutput;
	'roleTypes.list': typeof roleTypesListOutput;
	'roleTypes.get': typeof roleTypesGetOutput;
	'roleTypes.search': typeof roleTypesSearchOutput;
	'roleTypes.create': typeof roleTypesCreateOutput;
	'roleTypes.update': typeof roleTypesUpdateOutput;
	'roleTypes.delete': typeof roleTypesDeleteOutput;
	'relationships.list': typeof relationshipsListOutput;
	'relationships.get': typeof relationshipsGetOutput;
	'relationships.search': typeof relationshipsSearchOutput;
	'relationships.create': typeof relationshipsCreateOutput;
	'relationships.update': typeof relationshipsUpdateOutput;
	'relationships.delete': typeof relationshipsDeleteOutput;
	'relationshipTypes.list': typeof relationshipTypesListOutput;
	'relationshipTypes.get': typeof relationshipTypesGetOutput;
	'relationshipTypes.search': typeof relationshipTypesSearchOutput;
	'relationshipTypes.create': typeof relationshipTypesCreateOutput;
	'relationshipTypes.update': typeof relationshipTypesUpdateOutput;
	'resources.list': typeof resourcesListOutput;
	'resources.get': typeof resourcesGetOutput;
	'resources.search': typeof resourcesSearchOutput;
	'resources.create': typeof resourcesCreateOutput;
	'resources.update': typeof resourcesUpdateOutput;
	'resources.delete': typeof resourcesDeleteOutput;
	'formDefinitions.list': typeof formDefinitionsListOutput;
	'formDefinitions.get': typeof formDefinitionsGetOutput;
	'formDefinitions.create': typeof formDefinitionsCreateOutput;
	'formDefinitions.update': typeof formDefinitionsUpdateOutput;
	'formDefinitions.delete': typeof formDefinitionsDeleteOutput;
	'users.list': typeof usersListOutput;
	'users.get': typeof usersGetOutput;
	'teams.list': typeof teamsListOutput;
	'teams.get': typeof teamsGetOutput;
	'pipelines.list': typeof pipelinesListOutput;
	'pipelines.get': typeof pipelinesGetOutput;
	'pipelineStages.list': typeof pipelineStagesListOutput;
	'pipelineStages.get': typeof pipelineStagesGetOutput;
	'users.search': typeof usersSearchOutput;
	'categories.list': typeof categoriesListOutput;
	'categories.get': typeof categoriesGetOutput;
	'categories.delete': typeof categoriesDeleteOutput;
	'keywords.list': typeof keywordsListOutput;
	'keywords.get': typeof keywordsGetOutput;
	'keywords.delete': typeof keywordsDeleteOutput;
	'labels.list': typeof labelsListOutput;
	'companyTypes.list': typeof companyTypesListOutput;
	'industries.list': typeof industriesListOutput;
	'regions.list': typeof regionsListOutput;
	'opportunityTypes.list': typeof opportunityTypesListOutput;
	'webhookSubscriptions.list': typeof webhookSubscriptionsListOutput;
	'webhookSubscriptions.get': typeof webhookSubscriptionsGetOutput;
	'webhookSubscriptions.create': typeof webhookSubscriptionsCreateOutput;
	'webhookSubscriptions.delete': typeof webhookSubscriptionsDeleteOutput;
} = {
	'account.get': accountGetOutput,
	'contacts.list': contactsListOutput,
	'contacts.get': contactsGetOutput,
	'contacts.search': contactsSearchOutput,
	'contacts.create': contactsCreateOutput,
	'contacts.update': contactsUpdateOutput,
	'contacts.delete': contactsDeleteOutput,
	'companies.list': companiesListOutput,
	'companies.get': companiesGetOutput,
	'companies.search': companiesSearchOutput,
	'companies.create': companiesCreateOutput,
	'companies.update': companiesUpdateOutput,
	'companies.delete': companiesDeleteOutput,
	'opportunities.list': opportunitiesListOutput,
	'opportunities.get': opportunitiesGetOutput,
	'opportunities.search': opportunitiesSearchOutput,
	'opportunities.create': opportunitiesCreateOutput,
	'opportunities.update': opportunitiesUpdateOutput,
	'opportunities.delete': opportunitiesDeleteOutput,
	'projects.list': projectsListOutput,
	'projects.get': projectsGetOutput,
	'projects.search': projectsSearchOutput,
	'projects.create': projectsCreateOutput,
	'projects.update': projectsUpdateOutput,
	'projects.delete': projectsDeleteOutput,
	'tasks.list': tasksListOutput,
	'tasks.get': tasksGetOutput,
	'tasks.search': tasksSearchOutput,
	'tasks.create': tasksCreateOutput,
	'tasks.update': tasksUpdateOutput,
	'tasks.delete': tasksDeleteOutput,
	'appointments.list': appointmentsListOutput,
	'appointments.get': appointmentsGetOutput,
	'appointments.search': appointmentsSearchOutput,
	'appointments.create': appointmentsCreateOutput,
	'appointments.update': appointmentsUpdateOutput,
	'appointments.delete': appointmentsDeleteOutput,
	'notes.list': notesListOutput,
	'notes.get': notesGetOutput,
	'notes.search': notesSearchOutput,
	'notes.create': notesCreateOutput,
	'notes.update': notesUpdateOutput,
	'notes.delete': notesDeleteOutput,
	'groups.list': groupsListOutput,
	'groups.get': groupsGetOutput,
	'groups.search': groupsSearchOutput,
	'groups.create': groupsCreateOutput,
	'groups.update': groupsUpdateOutput,
	'groups.delete': groupsDeleteOutput,
	'forms.list': formsListOutput,
	'forms.get': formsGetOutput,
	'forms.search': formsSearchOutput,
	'forms.create': formsCreateOutput,
	'forms.update': formsUpdateOutput,
	'forms.delete': formsDeleteOutput,
	'files.list': filesListOutput,
	'files.get': filesGetOutput,
	'files.search': filesSearchOutput,
	'files.update': filesUpdateOutput,
	'files.delete': filesDeleteOutput,
	'emails.list': emailsListOutput,
	'emails.get': emailsGetOutput,
	'emails.search': emailsSearchOutput,
	'emails.create': emailsCreateOutput,
	'emails.update': emailsUpdateOutput,
	'emails.delete': emailsDeleteOutput,
	'appointments.changeInvitations': appointmentsChangeInvitationsOutput,
	'groups.changeSubgroups': groupsChangeSubgroupsOutput,
	'tasks.changeSubtasks': tasksChangeSubtasksOutput,
	'records.count': recordsCountOutput,
	'records.listEmails': recordsListEmailsOutput,
	'records.setOwner': recordsSetOwnerOutput,
	'trash.list': trashListOutput,
	'trash.get': trashGetOutput,
	'trash.restore': trashRestoreOutput,
	'extraFields.list': extraFieldsListOutput,
	'extraFields.rename': extraFieldsRenameOutput,
	'images.delete': imagesDeleteOutput,
	'emails.searchBodies': emailsSearchBodiesOutput,
	'emails.getTotals': emailsGetTotalsOutput,
	'roles.list': rolesListOutput,
	'roles.get': rolesGetOutput,
	'roles.search': rolesSearchOutput,
	'roles.create': rolesCreateOutput,
	'roles.update': rolesUpdateOutput,
	'roles.delete': rolesDeleteOutput,
	'roleTypes.list': roleTypesListOutput,
	'roleTypes.get': roleTypesGetOutput,
	'roleTypes.search': roleTypesSearchOutput,
	'roleTypes.create': roleTypesCreateOutput,
	'roleTypes.update': roleTypesUpdateOutput,
	'roleTypes.delete': roleTypesDeleteOutput,
	'relationships.list': relationshipsListOutput,
	'relationships.get': relationshipsGetOutput,
	'relationships.search': relationshipsSearchOutput,
	'relationships.create': relationshipsCreateOutput,
	'relationships.update': relationshipsUpdateOutput,
	'relationships.delete': relationshipsDeleteOutput,
	'relationshipTypes.list': relationshipTypesListOutput,
	'relationshipTypes.get': relationshipTypesGetOutput,
	'relationshipTypes.search': relationshipTypesSearchOutput,
	'relationshipTypes.create': relationshipTypesCreateOutput,
	'relationshipTypes.update': relationshipTypesUpdateOutput,
	'resources.list': resourcesListOutput,
	'resources.get': resourcesGetOutput,
	'resources.search': resourcesSearchOutput,
	'resources.create': resourcesCreateOutput,
	'resources.update': resourcesUpdateOutput,
	'resources.delete': resourcesDeleteOutput,
	'formDefinitions.list': formDefinitionsListOutput,
	'formDefinitions.get': formDefinitionsGetOutput,
	'formDefinitions.create': formDefinitionsCreateOutput,
	'formDefinitions.update': formDefinitionsUpdateOutput,
	'formDefinitions.delete': formDefinitionsDeleteOutput,
	'users.list': usersListOutput,
	'users.get': usersGetOutput,
	'teams.list': teamsListOutput,
	'teams.get': teamsGetOutput,
	'pipelines.list': pipelinesListOutput,
	'pipelines.get': pipelinesGetOutput,
	'pipelineStages.list': pipelineStagesListOutput,
	'pipelineStages.get': pipelineStagesGetOutput,
	'users.search': usersSearchOutput,
	'categories.list': categoriesListOutput,
	'categories.get': categoriesGetOutput,
	'categories.delete': categoriesDeleteOutput,
	'keywords.list': keywordsListOutput,
	'keywords.get': keywordsGetOutput,
	'keywords.delete': keywordsDeleteOutput,
	'labels.list': labelsListOutput,
	'companyTypes.list': companyTypesListOutput,
	'industries.list': industriesListOutput,
	'regions.list': regionsListOutput,
	'opportunityTypes.list': opportunityTypesListOutput,
	'webhookSubscriptions.list': webhookSubscriptionsListOutput,
	'webhookSubscriptions.get': webhookSubscriptionsGetOutput,
	'webhookSubscriptions.create': webhookSubscriptionsCreateOutput,
	'webhookSubscriptions.delete': webhookSubscriptionsDeleteOutput,
};
