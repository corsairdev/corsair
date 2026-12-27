import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values that depend on the account: custom fields, filters and report charts.
const open = z.json();
// Names and values the account chose.
const map = z.record(z.string(), z.json());

/** Ortto names a field by type, source and name: str::email, or str:cm:job-title for one of your own. */
const fieldId = z
	.string()
	.regex(
		/^[a-z0-9]{1,8}:[a-z0-9]*:\S/,
		'Give field IDs such as str::email or str:cm:job-title',
	);
// The value of a field depends on its type: text, a number, a phone number in two parts, a place.
const fields = z
	.record(fieldId, open)
	.refine((value) => Object.keys(value).length > 0, 'Give at least one field');
/** Permission to email, text or track a person, with the notes Ortto keeps about it. */
const CONSENT = [
	'bol::p',
	'bol::sp',
	'bol::at',
	'bol::gdpr',
	'str::u-ctx',
	'str::s-ctx',
	'str::soi-ctx',
	'str::soo-ctx',
	'str::at-ctx',
];
const NO_CONSENT =
	'Permissions (bol::p, bol::sp, bol::at, bol::gdpr) are changed with people.merge or audiences.setSubscriptions';
const plainFields = fields.refine(
	(value) => CONSENT.every((name) => !(name in value)),
	NO_CONSENT,
);
const plainValues = z
	.record(fieldId, open)
	.refine((value) => CONSENT.every((name) => !(name in value)), NO_CONSENT);
const mappedField = z
	.string()
	.refine((value) => !CONSENT.includes(value.trim()), NO_CONSENT);
const place = z
	.strictObject({
		source_ip: z.string().nullish(),
		custom: open.nullish(),
		address: open.nullish(),
	})
	.nullable();
const names = z.array(z.string().min(1)).min(1);
// What a field holds depends on its type, and only whether it is there counts here.
type Row = {
	fields: Record<string, unknown>;
	tags?: string[];
	unset_tags?: string[];
};
/** Each record has one of the fields it is found by, and no tag is added and taken off at once. */
const found = (rows: readonly Row[], by: readonly string[]) =>
	rows.every((row) => by.some((name) => (row.fields[name] ?? '') !== ''));
const tidy = (rows: readonly Row[]) =>
	rows.every((row) => {
		const off = new Set(row.unset_tags);
		return !row.tags?.some((tag) => off.has(tag));
	});

const contact = z.looseObject({
	id: text,
	fields: z.record(z.string(), open).nullish(),
});
const meta = z.looseObject({
	total_contacts: count.nullish(),
	total_accounts: count.nullish(),
	total_matches: count.nullish(),
	total_subscribers: count.nullish(),
});
const paging = {
	meta: meta.nullish(),
	offset: count.nullish(),
	next_offset: count.nullish(),
	cursor_id: text.nullish(),
	has_more: flag.nullish(),
};
/** One line for each record that was sent, in the same order. */
const outcome = z.looseObject({
	person_id: text.nullish(),
	account_id: text.nullish(),
	status: text.nullish(),
	error: text.nullish(),
});
const recorded = z.looseObject({
	activities: z.array(
		z.looseObject({
			person_id: text.nullish(),
			status: text.nullish(),
			person_status: text.nullish(),
			activity_id: text.nullish(),
		}),
	),
});
const customField = z.looseObject({
	id: text,
	name: text.nullish(),
	display_type: text.nullish(),
	liquid_name: text.nullish(),
	dic_items: z.array(open).nullish(),
});
const savedField = z.looseObject({
	field_id: text,
	name: text.nullish(),
	display_type: text.nullish(),
	values: z.array(text).nullish(),
	track_changes: flag.nullish(),
});
const definition = z.looseObject({
	custom_activity: z.looseObject({
		activity_field_id: text,
		name: text.nullish(),
		state: text.nullish(),
		attributes: z
			.array(
				z.looseObject({
					name: text.nullish(),
					field_id: text.nullish(),
					display_type: text.nullish(),
					liquid_name: text.nullish(),
				}),
			)
			.nullish(),
		icon_id: text.nullish(),
		created_at: text.nullish(),
		edited_at: text.nullish(),
	}),
});
/** With async, Ortto only confirms that it queued the change. */
const queued = z.looseObject({ status: z.literal('queued') });
/** One line for each person who was written to. "queued" means accepted, not arrived. */
const mailed = z.looseObject({
	emails: z.array(
		z.looseObject({
			email_status: text,
			contact_status: text.nullish(),
			person_id: text.nullish(),
			message_id: text.nullish(),
			email_name: text.nullish(),
		}),
	),
});
/** Ortto shows no reply for an SMS. This is the one for an email, with the name of the list in the request. */
const texted = z.looseObject({
	smses: z.array(
		z.looseObject({
			person_id: text.nullish(),
			contact_status: text.nullish(),
			message_id: text.nullish(),
		}),
	),
});
const settled = z.looseObject({
	audience_id: text.nullish(),
	people: z.array(
		z.looseObject({
			status: text,
			person_status: text.nullish(),
			person_id: text.nullish(),
		}),
	),
});
const article = z.looseObject({
	id: text,
	title: text.nullish(),
	description: text.nullish(),
	html: text.nullish(),
});

export const orttoEndpointInputSchemas = {
	'people.list': z
		.strictObject({
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('People to give, 1 to 500. Left out, Ortto uses 50.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Number of people to skip: next_offset of the reply.'),
			cursor_id: id
				.optional()
				.describe('cursor_id of the last reply, to go on from there.'),
			sort_by_field_id: id.optional().describe('Field ID to sort by.'),
			sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe(
					'asc or desc. Counts only with sort_by_field_id. Left out, Ortto uses desc.',
				),
			fields: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'Field IDs to give for each record. Without them only the id comes back.',
				),
			q: z.string().min(1).optional().describe('Words to search for.'),
			type: z
				.enum(['archived'])
				.optional()
				.describe(
					'archived gives archived people. Then only q works next to it.',
				),
			filter: map
				.optional()
				.describe(
					'A filter of Ortto: one condition such as {"$str::is": {"field_id": "str::email", "value": "ana@example.com"}}, or several inside $and or $or. $has_any_value and $has_no_value take only a field_id.',
				),
		})
		.refine(
			({ type, q: _, ...rest }) =>
				type === undefined || Object.keys(rest).length === 0,
			'With type archived only q works',
		),
	'people.getByIds': z.strictObject({
		contact_ids: z.array(id).min(1).describe('Ids of people.'),
		fields: z
			.array(z.string().min(1))
			.min(1)
			.max(150)
			.describe('Field IDs to give, at most 150.'),
	}),
	'people.getSubscriptions': z.strictObject({
		people: z
			.array(
				z
					.strictObject({
						person_id: z.string().min(1).optional(),
						email: z.string().min(1).optional(),
						external_id: z
							.string()
							.min(1)
							.optional()
							.describe('Your own id for the person.'),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Give person_id, email or external_id',
					),
			)
			.min(1)
			.describe('People to look up, each by person_id, email or external_id.'),
	}),
	'people.listActivities': z.strictObject({
		person_id: id.describe('Id of the person.'),
		activities: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Activity IDs to give, such as act::o for opened emails and act::c for clicks.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(40)
			.optional()
			.describe('Activities to give, 1 to 40. Left out, Ortto uses 40.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of activities to skip: next_offset of the reply.'),
		timeframe: z
			.strictObject({
				type: z
					.enum([
						'last-24-hours',
						'last-48-hours',
						'last-7-days',
						'last-14-days',
						'last-30-days',
						'last-90-days',
						'today',
						'yesterday',
						'this-week',
						'last-week',
						'this-month',
						'last-month',
						'this-quarter',
						'last-quarter',
						'this-year',
						'last-year',
						'all',
					])
					.describe('A period up to now.'),
			})
			.optional()
			.describe(
				'Only this period. Ortto keeps 90 days unless data retention is on.',
			),
		use_data_retention: z
			.boolean()
			.optional()
			.describe(
				'true gives only activities older than 90 days, for activities with data retention.',
			),
	}),
	'people.update': z
		.strictObject({
			people: z
				.array(
					z.strictObject({
						fields: plainFields,
						location: place
							.optional()
							.describe(
								'Where the person is: source_ip, or custom or address with a full address.',
							),
						tags: names
							.optional()
							.describe('Tags to add. A new tag is made when needed.'),
						unset_tags: names.optional().describe('Tags to take off.'),
					}),
				)
				.min(1)
				.max(100)
				.describe('1 to 100 people.'),
			merge_by: z
				.array(fieldId)
				.min(1)
				.max(3)
				.describe(
					'Field IDs that find the record, at most three. With str::person_id it has to be the only one.',
				),
			merge_strategy: z
				.literal([1, 2])
				.optional()
				.describe(
					'1 fills in empty fields only, 2 overwrites. Left out, Ortto uses 2.',
				),
			find_strategy: z
				.literal([0, 1, 2])
				.optional()
				.describe(
					'How several merge_by fields work together. 0: the first one that finds someone. 1: the next one only where the first is empty. 2: all have to fit. Left out, Ortto uses 0.',
				),
			async: z
				.boolean()
				.optional()
				.describe(
					'true only queues the change. The reply then says queued, and not whether it worked.',
				),
		})
		.refine(
			(value) => found(value.people, value.merge_by),
			'Each record needs a value for one of the fields in merge_by',
		)
		.refine(
			(value) =>
				value.merge_by.length === 1 ||
				!value.merge_by.includes('str::person_id'),
			'str::person_id has to be the only field in merge_by',
		)
		.refine(
			(value) => tidy(value.people),
			'A tag is in tags and unset_tags at once',
		),
	'people.merge': z
		.strictObject({
			people: z
				.array(
					z.strictObject({
						fields: fields,
						location: place
							.optional()
							.describe(
								'Where the person is: source_ip, or custom or address with a full address.',
							),
						tags: names
							.optional()
							.describe('Tags to add. A new tag is made when needed.'),
						unset_tags: names.optional().describe('Tags to take off.'),
					}),
				)
				.min(1)
				.max(100)
				.describe('1 to 100 people.'),
			merge_by: z
				.array(fieldId)
				.min(1)
				.max(3)
				.describe(
					'Field IDs that find the record, at most three. With str::person_id it has to be the only one.',
				),
			merge_strategy: z
				.literal([1, 2, 3])
				.optional()
				.describe(
					'What happens to a person who exists. 1 fills in empty fields only, 2 overwrites, 3 leaves them as they are. A multi_select field keeps its old choices beside the new ones: to replace them, send null for it first, then the new choices in a second call. Left out, Ortto uses 2.',
				),
			find_strategy: z
				.literal([0, 1, 2])
				.optional()
				.describe(
					'How several merge_by fields work together. 0: the first one that finds someone. 1: the next one only where the first is empty. 2: all have to fit. Left out, Ortto uses 0.',
				),
			skip_non_existing: z
				.boolean()
				.optional()
				.describe(
					'true leaves out people Ortto does not know. Left out, it creates a contact for them, subscribed to email.',
				),
			suppression_list_field_id: id
				.optional()
				.describe(
					'Field with the email, mostly str::email. Ortto then skips new people whose email is on the suppression list.',
				),
			async: z
				.boolean()
				.optional()
				.describe(
					'true only queues the change. The reply then says queued, and not whether it worked.',
				),
		})
		.refine(
			(value) => found(value.people, value.merge_by),
			'Each record needs a value for one of the fields in merge_by',
		)
		.refine(
			(value) =>
				value.merge_by.length === 1 ||
				!value.merge_by.includes('str::person_id'),
			'str::person_id has to be the only field in merge_by',
		)
		.refine(
			(value) => tidy(value.people),
			'A tag is in tags and unset_tags at once',
		),
	'people.archive': z.strictObject({
		inclusion_ids: z
			.array(id)
			.min(1)
			.max(100)
			.describe('Ids of the people, at most 100.'),
	}),
	'people.restore': z.strictObject({
		inclusion_ids: z
			.array(id)
			.min(1)
			.max(100)
			.describe('Ids of the people, at most 100.'),
	}),
	'people.delete': z.strictObject({
		inclusion_ids: z
			.array(id)
			.min(1)
			.max(100)
			.describe('Ids of the people, at most 100.'),
	}),
	'accounts.archive': z.strictObject({
		inclusion_ids: z
			.array(id)
			.min(1)
			.max(100)
			.describe('Ids of the accounts, at most 100.'),
	}),
	'accounts.restore': z.strictObject({
		inclusion_ids: z
			.array(id)
			.min(1)
			.max(100)
			.describe('Ids of the accounts, at most 100.'),
	}),
	'accounts.delete': z.strictObject({
		inclusion_ids: z
			.array(id)
			.min(1)
			.max(100)
			.describe('Ids of the accounts, at most 100.'),
	}),
	'accounts.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Accounts to give, 1 to 500. Left out, Ortto uses 50.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of accounts to skip: next_offset of the reply.'),
		cursor_id: id
			.optional()
			.describe('cursor_id of the last reply, to go on from there.'),
		sort_by_field_id: id.optional().describe('Field ID to sort by.'),
		sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'asc or desc. Counts only with sort_by_field_id. Left out, Ortto uses desc.',
			),
		fields: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Field IDs to give for each record. Without them only the id comes back.',
			),
		q: z.string().min(1).optional().describe('Part of the name of an account.'),
		filter: map
			.optional()
			.describe(
				'A filter of Ortto: one condition such as {"$str::is": {"field_id": "str:o:name", "value": "Acme"}}, or several inside $and or $or. $has_any_value and $has_no_value take only a field_id.',
			),
		inclusion_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Only these accounts.'),
		exclusion_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Without these accounts.'),
	}),
	'accounts.getByIds': z.strictObject({
		account_ids: z.array(id).min(1).describe('Ids of accounts.'),
		fields: z
			.array(z.string().min(1))
			.min(1)
			.describe('Field IDs to give, such as str:o:name.'),
	}),
	'accounts.merge': z
		.strictObject({
			accounts: z
				.array(
					z.strictObject({
						fields: fields,
						tags: names
							.optional()
							.describe('Tags to add. A new tag is made when needed.'),
						unset_tags: names.optional().describe('Tags to take off.'),
					}),
				)
				.min(1)
				.max(100)
				.describe('1 to 100 accounts.'),
			merge_by: z
				.array(fieldId)
				.min(1)
				.max(2)
				.describe(
					'One or two field IDs that find the account, mostly str:o:name.',
				),
			merge_strategy: z
				.literal([1, 2, 3])
				.optional()
				.describe(
					'What happens to an account that exists. 1 fills in empty fields only, 2 overwrites, 3 leaves it as it is. A multi_select field keeps its old choices beside the new ones: to replace them, send null for it first, then the new choices in a second call. Left out, Ortto uses 2.',
				),
			find_strategy: z
				.literal([0, 1])
				.optional()
				.describe(
					'How two merge_by fields work together. 0: the first one that finds an account. 1: the second one only where the first is empty. Left out, Ortto uses 0.',
				),
			async: z
				.boolean()
				.optional()
				.describe(
					'true only queues the change. The reply then says queued, and not whether it worked.',
				),
		})
		.refine(
			(value) => found(value.accounts, value.merge_by),
			'Each record needs a value for one of the fields in merge_by',
		)
		.refine(
			(value) => tidy(value.accounts),
			'A tag is in tags and unset_tags at once',
		),
	'accounts.addPeople': z.strictObject({
		inclusion_ids: z.array(id).min(1).describe('Ids of the people.'),
		accounts_id: id.describe('Id of the account.'),
	}),
	'accounts.removePeople': z.strictObject({
		inclusion_ids: z.array(id).min(1).describe('Ids of the people.'),
		accounts_id: id.describe('Id of the account.'),
	}),
	'personFields.list': z.strictObject({}),
	'personFields.create': z
		.strictObject({
			type: z
				.enum([
					'text',
					'large_text',
					'integer',
					'decimal',
					'currency',
					'price',
					'date',
					'time',
					'bool',
					'phone',
					'single_select',
					'multi_select',
					'link',
					'object',
				])
				.describe(
					'Kind of field. price is an amount with a currency of its own, currency uses that of the account.',
				),
			name: z
				.string()
				.min(1)
				.describe('Name of the field. Each name can be used once.'),
			values: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Choices of a single_select or multi_select field.'),
			track_changes: z
				.boolean()
				.optional()
				.describe(
					'Record each change of the field as an activity. Not for multi_select.',
				),
		})
		.refine(
			(value) =>
				['single_select', 'multi_select'].includes(value.type) ===
				(value.values !== undefined),
			'values goes with single_select and multi_select',
		)
		.refine(
			(value) => value.type !== 'multi_select' || !value.track_changes,
			'Changes of a multi_select field cannot be recorded',
		),
	'personFields.addOptions': z.strictObject({
		field_id: id.describe('ID of the field, such as str:cm:brand.'),
		add_values: z.array(z.string().min(1)).min(1).describe('Choices to add.'),
		track_changes: z
			.boolean()
			.describe(
				'Whether changes of the field are recorded. Ortto does not say what it does without this, so give the present value.',
			),
	}),
	'personFields.removeOptions': z.strictObject({
		field_id: id.describe('ID of the field, such as str:cm:brand.'),
		remove_values: z
			.array(z.string().min(1))
			.min(1)
			.describe('Choices to take away.'),
		track_changes: z
			.boolean()
			.describe(
				'Whether changes of the field are recorded. Ortto does not say what it does without this, so give the present value.',
			),
	}),
	'personFields.replaceOptions': z.strictObject({
		field_id: id.describe('ID of the field, such as str:cm:brand.'),
		replace_values: z
			.array(z.string().min(1))
			.min(1)
			.describe('All choices of the field from now on.'),
		track_changes: z
			.boolean()
			.describe(
				'Whether changes of the field are recorded. Ortto does not say what it does without this, so give the present value.',
			),
	}),
	'accountFields.list': z.strictObject({}),
	'accountFields.create': z
		.strictObject({
			type: z
				.enum([
					'text',
					'large_text',
					'integer',
					'decimal',
					'currency',
					'price',
					'date',
					'time',
					'bool',
					'phone',
					'single_select',
					'multi_select',
					'link',
					'object',
				])
				.describe(
					'Kind of field. price is an amount with a currency of its own, currency uses that of the account.',
				),
			name: z
				.string()
				.min(1)
				.describe('Name of the field. Each name can be used once.'),
			values: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Choices of a single_select or multi_select field.'),
		})
		.refine(
			(value) =>
				['single_select', 'multi_select'].includes(value.type) ===
				(value.values !== undefined),
			'values goes with single_select and multi_select',
		),
	'accountFields.addOptions': z.strictObject({
		field_id: id.describe(
			'ID of the field, such as str:oc:industry, from accountFields.list.',
		),
		add_values: z.array(z.string().min(1)).min(1).describe('Choices to add.'),
	}),
	'accountFields.removeOptions': z.strictObject({
		field_id: id.describe(
			'ID of the field, such as str:oc:industry, from accountFields.list.',
		),
		remove_values: z
			.array(z.string().min(1))
			.min(1)
			.describe('Choices to take away.'),
	}),
	'accountFields.replaceOptions': z.strictObject({
		field_id: id.describe(
			'ID of the field, such as str:oc:industry, from accountFields.list.',
		),
		replace_values: z
			.array(z.string().min(1))
			.min(1)
			.describe('All choices of the field from now on.'),
	}),
	'tags.list': z.strictObject({
		q: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Words that all have to be in the name of the tag, in any order.',
			),
	}),
	'audiences.list': z.strictObject({
		search_term: z.string().min(1).optional().describe('Part of the name.'),
		with_filter: z
			.boolean()
			.optional()
			.describe(
				'Also give the conditions people enter by. Left out, Ortto uses false.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(40)
			.optional()
			.describe('Audiences to give, 1 to 40. Left out, Ortto uses 40.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of audiences to skip: next_offset of the reply.'),
		archived: z.boolean().optional().describe('true gives archived audiences.'),
		retention: z
			.boolean()
			.optional()
			.describe('true gives retention audiences.'),
	}),
	'audiences.setSubscriptions': z
		.strictObject({
			audience_id: id.describe('Id of the audience.'),
			people: z
				.array(
					z.strictObject({
						person_id: id.optional().describe('Id of a member.'),
						email: z.email().optional().describe('Email of a member.'),
						external_id: id.optional().describe('Your own id for a member.'),
						subscribed: z
							.boolean()
							.optional()
							.describe(
								'Email from this audience: true subscribes, false unsubscribes.',
							),
						sms_opted_in: z
							.boolean()
							.optional()
							.describe(
								'SMS from this audience: true subscribes, false unsubscribes. Ortto ignores it for someone whose SMS permission is off: see sms_permissions in people.getSubscriptions.',
							),
					}),
				)
				.min(1)
				.max(1000)
				.describe(
					'1 to 1,000 members of the audience, each by person_id, email or external_id.',
				),
			async: z
				.boolean()
				.optional()
				.describe(
					'true only queues the change. The reply then says queued, and not whether it worked.',
				),
		})
		.refine(
			(value) =>
				value.people.every(
					(person) =>
						[person.person_id, person.email, person.external_id].filter(Boolean)
							.length === 1,
				),
			'Name each person by one of person_id, email and external_id',
		)
		.refine(
			(value) =>
				value.people.every(
					(person) =>
						person.subscribed !== undefined ||
						person.sms_opted_in !== undefined,
				),
			'Give subscribed or sms_opted_in for each person',
		),
	'activities.create': z.strictObject({
		activities: z
			.array(
				z.strictObject({
					activity_id: fieldId.describe(
						'ID of the activity, such as act:cm:flight-booked.',
					),
					person_id: z
						.string()
						.min(1)
						.describe('Id of the person, from people.list.'),
					attributes: plainValues
						.optional()
						.describe(
							'Values by attribute ID. int::v is what the activity is worth, times 1000: 15300 is 15.30.',
						),
					location: place.optional().describe('Where the person was.'),
					created: z.iso
						.datetime({ offset: true })
						.optional()
						.describe(
							'When it happened, at most 90 days ago unless data retention is on.',
						),
					key: z
						.string()
						.min(1)
						.optional()
						.describe(
							'Your own id for the event. The same key and created are recorded once.',
						),
				}),
			)
			.min(1)
			.max(100)
			.describe('1 to 100 activities.'),
		async: z
			.boolean()
			.optional()
			.describe(
				'true only queues the change. The reply then says queued, and not whether it worked.',
			),
	}),
	'activities.createWithPerson': z
		.strictObject({
			activities: z
				.array(
					z.strictObject({
						activity_id: fieldId.describe(
							'ID of the activity, such as act:cm:flight-booked.',
						),
						fields: fields.describe('The person, by field ID.'),
						attributes: plainValues
							.optional()
							.describe(
								'Values by attribute ID. int::v is what the activity is worth, times 1000: 15300 is 15.30.',
							),
						location: place.optional().describe('Where the person was.'),
						created: z.iso
							.datetime({ offset: true })
							.optional()
							.describe(
								'When it happened, at most 90 days ago unless data retention is on.',
							),
						key: z
							.string()
							.min(1)
							.optional()
							.describe(
								'Your own id for the event. The same key and created are recorded once.',
							),
					}),
				)
				.min(1)
				.max(100)
				.describe('1 to 100 activities.'),
			merge_by: z
				.array(fieldId)
				.min(1)
				.max(2)
				.optional()
				.describe(
					'One or two field IDs that find the person, mostly str::email. Left out, the setting of the API key counts.',
				),
			merge_strategy: z
				.literal([1, 2, 3])
				.optional()
				.describe(
					'What happens to a person who exists. 1 fills in empty fields only, 2 overwrites, 3 leaves them as they are. Left out, the setting of the API key counts.',
				),
			async: z
				.boolean()
				.optional()
				.describe(
					'true only queues the change. The reply then says queued, and not whether it worked.',
				),
		})
		.refine(
			(value) => !value.merge_by || found(value.activities, value.merge_by),
			'Each record needs a value for one of the fields in merge_by',
		),
	'activityDefinitions.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.describe('Name of the activity. Each name can be used once.'),
		icon_id: z
			.string()
			.optional()
			.describe(
				'A picture such as happy-illustration-icon, calendar-illustration-icon or moneys-illustration-icon.',
			),
		track_conversion_value: z
			.boolean()
			.optional()
			.describe('The activity can carry an amount.'),
		touch: z
			.boolean()
			.optional()
			.describe(
				'It counts as a visit: first and last seen of the person move.',
			),
		filterable: z
			.boolean()
			.optional()
			.describe('It can be used in filters and reports.'),
		visible_in_feeds: z.boolean().optional().describe('It shows up in feeds.'),
		display_style: z
			.strictObject({
				type: z
					.enum(['activity', 'activity_attribute', 'activity_template'])
					.describe(
						'activity shows the name, activity_attribute the name and one value, activity_template your own text.',
					),
				title: z
					.string()
					.optional()
					.describe(
						'Text for activity_template, such as Placed order {{attribute.order_id}}.',
					),
				attribute_name: z
					.string()
					.optional()
					.describe('The attribute to show.'),
				attribute_field_id: z
					.string()
					.optional()
					.describe('ID of that attribute.'),
			})
			.optional()
			.describe('How it looks in a feed.'),
		attributes: z
			.array(
				z.strictObject({
					name: z.string().min(1).describe('Name of the attribute.'),
					display_type: z
						.enum([
							'email',
							'text',
							'large_text',
							'integer',
							'decimal',
							'currency',
							'date',
							'time',
							'bool',
							'phone',
							'single_select',
							'multi_select',
							'link',
							'object',
						])
						.describe('Kind of value.'),
					field_id: mappedField
						.optional()
						.describe(
							'Field of the person this value belongs to, such as str::first. Ortto describes both directions: each event writes its value into that field of the person, and the field can fill the value. do-not-map or nothing keeps them apart. Permission fields are refused.',
						),
				}),
			)
			.optional()
			.describe('Values an event can carry.'),
	}),
	'activityDefinitions.replace': z.strictObject({
		activity_field_id: id.describe('ID of the activity, such as act:cm:act1.'),
		name: z
			.string()
			.min(1)
			.describe('Name of the activity. Each name can be used once.'),
		icon_id: z
			.string()
			.describe(
				'A picture such as happy-illustration-icon, calendar-illustration-icon or moneys-illustration-icon.',
			),
		track_conversion_value: z
			.boolean()
			.describe('The activity can carry an amount.'),
		touch: z
			.boolean()
			.describe(
				'It counts as a visit: first and last seen of the person move.',
			),
		filterable: z.boolean().describe('It can be used in filters and reports.'),
		visible_in_feeds: z.boolean().describe('It shows up in feeds.'),
		display_style: z
			.strictObject({
				type: z
					.enum(['activity', 'activity_attribute', 'activity_template'])
					.describe(
						'activity shows the name, activity_attribute the name and one value, activity_template your own text.',
					),
				title: z
					.string()
					.optional()
					.describe(
						'Text for activity_template, such as Placed order {{attribute.order_id}}.',
					),
				attribute_name: z
					.string()
					.optional()
					.describe('The attribute to show.'),
				attribute_field_id: z
					.string()
					.optional()
					.describe('ID of that attribute.'),
			})
			.describe('How it looks in a feed.'),
		attributes: z
			.array(
				z.strictObject({
					name: z.string().min(1).describe('Name of the attribute.'),
					display_type: z
						.enum([
							'email',
							'text',
							'large_text',
							'integer',
							'decimal',
							'currency',
							'date',
							'time',
							'bool',
							'phone',
							'single_select',
							'multi_select',
							'link',
							'object',
						])
						.describe('Kind of value.'),
					field_id: mappedField
						.optional()
						.describe(
							'Field of the person this value belongs to, such as str::first. Ortto describes both directions: each event writes its value into that field of the person, and the field can fill the value. do-not-map or nothing keeps them apart. Permission fields are refused.',
						),
				}),
			)
			.describe('Values an event can carry.'),
		state: z
			.string()
			.min(1)
			.describe(
				'awaiting_implementation until the first event, live after it.',
			),
	}),
	'activityDefinitions.archive': z.strictObject({
		activity_field_id: id.describe('ID of the activity, such as act:cm:act1.'),
	}),
	'account.getSchema': z.strictObject({
		namespaces: z
			.array(z.string())
			.describe(
				'Which parts to give: cm for custom fields and activities, o for accounts, sh for Shopify and so on. An empty list gives all, which can be a lot.',
			),
	}),
	'campaigns.listSent': z
		.strictObject({
			start: z
				.strictObject({
					year: z
						.number()
						.int()
						.min(2000)
						.max(2100)
						.describe('Year, such as 2026.'),
					month: z.number().int().min(1).max(12).describe('Month, 1 to 12.'),
				})
				.describe('First month.'),
			end: z
				.strictObject({
					year: z
						.number()
						.int()
						.min(2000)
						.max(2100)
						.describe('Year, such as 2026.'),
					month: z.number().int().min(1).max(12).describe('Month, 1 to 12.'),
				})
				.describe('Last month.'),
			timezone: z
				.string()
				.min(1)
				.describe('Time zone, such as Europe/Amsterdam.'),
		})
		.refine(
			({ start, end }) =>
				start.year * 12 + start.month <= end.year * 12 + end.month,
			'end is before start',
		),
	'campaigns.getReport': z.strictObject({
		campaign_id: id.describe('Id of the campaign, from campaigns.listSent.'),
		asset_id: id
			.optional()
			.describe(
				'Id of one message, such as variant_a_asset_id of an A/B test or resend.',
			),
		shape_id: id.optional().describe('Id of a shape in a journey.'),
		message_id: id.optional().describe('Id of a message in a playbook.'),
		timeframe: z
			.string()
			.min(1)
			.optional()
			.describe(
				'For journeys and playbooks, such as last-7-days or last-quarter. Left out, it is the last month. Single campaigns always count from the start.',
			),
	}),
	'assets.getEmailHtml': z.strictObject({
		asset_id: id.describe(
			'Id of an email: asset_id in campaigns.listSent, or in the address of its page.',
		),
	}),
	'assets.getSms': z
		.strictObject({
			asset_id: id.describe('Id of an SMS.'),
			contact_id: id
				.optional()
				.describe('Fill it in for this person. Left out, Ortto takes anyone.'),
			show_fallbacks: z
				.boolean()
				.optional()
				.describe(
					'Show the text used where a value is missing. Left out, Ortto uses false.',
				),
			raw: z
				.boolean()
				.optional()
				.describe('Show the tags themselves. Left out, Ortto uses false.'),
			use_published: z
				.boolean()
				.optional()
				.describe(
					'true for the published version, false for the latest draft.',
				),
		})
		.refine(
			(value) =>
				value.contact_id === undefined || (!value.show_fallbacks && !value.raw),
			'contact_id does not go with show_fallbacks or raw',
		),
	'articles.list': z.strictObject({
		status: z
			.enum(['on', 'off'])
			.optional()
			.describe(
				'on for published articles, off for the others. Left out, both.',
			),
		q: z
			.string()
			.min(1)
			.optional()
			.describe('Words in the title or description.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Articles to give, 1 to 50. Left out, Ortto uses 50.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of articles to skip: next_offset of the reply.'),
	}),
	'articles.get': z.strictObject({
		id: id.describe('Id of the article, from articles.list.'),
	}),
	'conversations.create': z
		.strictObject({
			fields: fields.describe(
				'Values by field ID, such as {"str::email": "ana@example.com", "str:cm:job-title": "Engineer"}.',
			),
			merge_by: z
				.array(fieldId)
				.min(1)
				.max(2)
				.describe(
					'One or two field IDs that find the person, such as str::email.',
				),
			conversation: z.strictObject({
				subject: z.string().min(1).describe('What it is about.'),
				messages: z
					.array(
						z.strictObject({
							type: z.enum(['text', 'html']).describe('text or html.'),
							body: z.string().min(1).describe('The message.'),
						}),
					)
					.min(1)
					.describe('Messages, in order.'),
			}),
		})
		.refine(
			(value) => found([value], value.merge_by),
			'The person needs a value for one of the fields in merge_by',
		),
	'messages.sendEmail': z
		.strictObject({
			asset: z
				.strictObject({
					campaign_id: id
						.optional()
						.describe('Use the content of this email campaign.'),
					asset_id: id
						.optional()
						.describe('Use the content of this email from the asset manager.'),
					from_email: z
						.email()
						.optional()
						.describe('Sender. Use a domain that is set up in Ortto.'),
					from_name: z
						.string()
						.min(1)
						.optional()
						.describe('Name of the sender.'),
					reply_to: z.email().optional().describe('Address for answers.'),
					cc: z
						.array(z.email())
						.min(1)
						.max(5)
						.optional()
						.describe('Up to 5 addresses that get a copy of each email.'),
					subject: z
						.string()
						.min(1)
						.optional()
						.describe(
							'Subject. It can hold Liquid tags such as {{ people.first-name }}.',
						),
					email_name: z
						.string()
						.min(1)
						.optional()
						.describe('Name for this email in reports.'),
					html_body: z
						.string()
						.min(1)
						.optional()
						.describe('The whole email as HTML.'),
					no_click_tracks: z
						.boolean()
						.optional()
						.describe(
							'Leave links as they are. Left out, Ortto rewrites them to count clicks.',
						),
					no_opens_tracks: z
						.boolean()
						.optional()
						.describe(
							'Leave out the picture that counts opens. The examples of Ortto use this name, and its table says no_open_tracks.',
						),
					liquid_syntax_enabled: z
						.boolean()
						.optional()
						.describe(
							'false sends Liquid tags as they are written. Left out, Ortto uses true.',
						),
					attachments: z
						.array(FileInputSchema)
						.min(1)
						.max(5)
						.optional()
						.describe(
							'Up to 5 files, each at most 750 KB, and 4 MB for the whole call.',
						),
				})
				.describe(
					'The email: campaign_id, asset_id, or from_email, subject and html_body.',
				),
			static_json_values: map
				.optional()
				.describe(
					'Values that are the same for everyone, for {{ json.destination }} in the email.',
				),
			emails: z
				.array(
					z.strictObject({
						fields: plainFields.describe(
							'Values by field ID, such as {"str::email": "ana@example.com", "str:cm:job-title": "Engineer"}. Permission fields are refused.',
						),
						json_values: map
							.optional()
							.describe(
								'Values for this person alone, for {{ json.plan }} in the email.',
							),
						location: place
							.optional()
							.describe(
								'Where the person is: source_ip, or custom or address with a full address.',
							),
						asset: z
							.strictObject({
								campaign_id: id
									.optional()
									.describe('Use the content of this email campaign.'),
								asset_id: id
									.optional()
									.describe(
										'Use the content of this email from the asset manager.',
									),
								from_email: z
									.email()
									.optional()
									.describe('Sender. Use a domain that is set up in Ortto.'),
								from_name: z
									.string()
									.min(1)
									.optional()
									.describe('Name of the sender.'),
								reply_to: z.email().optional().describe('Address for answers.'),
								cc: z
									.array(z.email())
									.min(1)
									.max(5)
									.optional()
									.describe('Up to 5 addresses that get a copy of each email.'),
								subject: z
									.string()
									.min(1)
									.optional()
									.describe(
										'Subject. It can hold Liquid tags such as {{ people.first-name }}.',
									),
								email_name: z
									.string()
									.min(1)
									.optional()
									.describe('Name for this email in reports.'),
								html_body: z
									.string()
									.min(1)
									.optional()
									.describe('The whole email as HTML.'),
								no_click_tracks: z
									.boolean()
									.optional()
									.describe(
										'Leave links as they are. Left out, Ortto rewrites them to count clicks.',
									),
								no_opens_tracks: z
									.boolean()
									.optional()
									.describe(
										'Leave out the picture that counts opens. The examples of Ortto use this name, and its table says no_open_tracks.',
									),
								liquid_syntax_enabled: z
									.boolean()
									.optional()
									.describe(
										'false sends Liquid tags as they are written. Left out, Ortto uses true.',
									),
								attachments: z
									.array(FileInputSchema)
									.min(1)
									.max(5)
									.optional()
									.describe(
										'Up to 5 files, each at most 750 KB, and 4 MB for the whole call.',
									),
							})
							.optional()
							.describe('What is different for this person.'),
					}),
				)
				.min(1)
				.max(100)
				.describe('1 to 100 people to write to.'),
			merge_by: z
				.array(fieldId)
				.min(1)
				.max(3)
				.describe('Field IDs that find the contact, such as str::email.'),
			non_transactional: z
				.boolean()
				.describe(
					'false for a transactional message. Ortto sends it to people who unsubscribed as well, so it holds nothing promotional, and Ortto has to approve the use. true for marketing: only for people who are subscribed, with an unsubscribe link.',
				),
			merge_strategy: z
				.literal([1, 2, 3])
				.optional()
				.describe(
					'What happens to the fields of a contact who exists. 1 fills in empty ones only, 2 overwrites, 3 leaves them as they are. Left out, Ortto uses 2.',
				),
			find_strategy: z
				.literal([0, 1, 2])
				.optional()
				.describe(
					'How several merge_by fields work together. 0: the first one that finds someone. 1: the next one only where the first is empty. 2: all have to fit. Left out, Ortto uses 0.',
				),
			skip_non_existing: z
				.boolean()
				.describe(
					'true sends only to people who are contacts already. false also creates a contact for the others, subscribed to email.',
				),
		})
		.refine(
			(value) => found(value.emails, value.merge_by),
			'Each record needs a value for one of the fields in merge_by',
		)
		.refine(
			({ asset }) =>
				asset.campaign_id ||
				asset.asset_id ||
				(asset.html_body && asset.subject && asset.from_email),
			'Give campaign_id, asset_id, or html_body with subject and from_email',
		),
	'messages.sendSms': z
		.strictObject({
			asset: z
				.strictObject({
					asset_id: id
						.optional()
						.describe('Use the content of this SMS from the asset manager.'),
					sms_body: z
						.string()
						.min(1)
						.optional()
						.describe(
							'The message. Ortto adds a way to opt out, which counts for the length.',
						),
					sms_name: z
						.string()
						.min(1)
						.optional()
						.describe('Name for this SMS in reports.'),
					no_click_tracks: z
						.boolean()
						.optional()
						.describe(
							'Leave links as they are. Left out, Ortto rewrites them to count clicks.',
						),
					add_utm_tracking: z
						.boolean()
						.optional()
						.describe('Add UTM values to links that have none.'),
					preferred_phones: z
						.record(z.string(), z.array(z.string()))
						.optional()
						.describe(
							'Number to send from, by country: {"au": ["+61111111111"]}.',
						),
				})
				.describe('The SMS: asset_id or sms_body.'),
			smses: z
				.array(
					z.strictObject({
						fields: plainFields.describe(
							'Values by field ID, such as {"str::email": "ana@example.com", "str:cm:job-title": "Engineer"}. Permission fields are refused.',
						),
						location: place
							.optional()
							.describe(
								'Where the person is: source_ip, or custom or address with a full address.',
							),
					}),
				)
				.min(1)
				.max(100)
				.describe('1 to 100 people to text.'),
			merge_by: z
				.array(fieldId)
				.min(1)
				.max(3)
				.describe('Field IDs that find the contact, such as str::email.'),
			non_transactional: z
				.boolean()
				.describe(
					'false for a transactional message, which holds nothing promotional and which Ortto has to approve. true for marketing. For both, text only people who agreed to SMS.',
				),
			merge_strategy: z
				.literal([1, 2, 3])
				.optional()
				.describe(
					'What happens to the fields of a contact who exists. 1 fills in empty ones only, 2 overwrites, 3 leaves them as they are. Left out, Ortto uses 2.',
				),
			find_strategy: z
				.literal([0, 1, 2])
				.optional()
				.describe(
					'How several merge_by fields work together. 0: the first one that finds someone. 1: the next one only where the first is empty. 2: all have to fit. Left out, Ortto uses 0.',
				),
			skip_non_existing: z
				.boolean()
				.describe(
					'true sends only to people who are contacts already. false also creates a contact for the others, subscribed to email.',
				),
		})
		.refine(
			(value) => found(value.smses, value.merge_by),
			'Each record needs a value for one of the fields in merge_by',
		)
		.refine(
			({ asset }) => Boolean(asset.asset_id) !== Boolean(asset.sms_body),
			'Give asset_id or sms_body',
		),
};

export const orttoEndpointOutputSchemas = {
	'people.list': z.looseObject({ contacts: z.array(contact), ...paging }),
	'people.getByIds': z.looseObject({
		contacts: z.union([z.array(contact), z.record(z.string(), contact)]),
		...paging,
	}),
	'people.getSubscriptions': z.looseObject({
		people: z.array(
			z.looseObject({
				person_id: text.nullish(),
				person_status: text.nullish(),
				subscriptions: z
					.array(
						z.looseObject({
							audience_id: text,
							audience_name: text.nullish(),
							member_from: text.nullish(),
							subscribed: flag.nullish(),
							subscribed_from: text.nullish(),
							unsubscribed_from: text.nullish(),
							sms_opted_in: flag.nullish(),
							sms_opted_out_from: text.nullish(),
						}),
					)
					.nullish(),
				email_permissions: flag.nullish(),
				sms_permissions: flag.nullish(),
			}),
		),
	}),
	'people.listActivities': z.looseObject({
		activities: z.array(
			z.looseObject({
				id: text,
				field_id: text.nullish(),
				created_at: text.nullish(),
				attr: z.record(z.string(), open).nullish(),
			}),
		),
		meta: z
			.looseObject({
				total_activities: count.nullish(),
				has_more: flag.nullish(),
			})
			.nullish(),
		offset: count.nullish(),
		next_offset: count.nullish(),
	}),
	'people.update': z
		.union([z.looseObject({ people: z.array(outcome) }), queued])
		.nullable(),
	'people.merge': z
		.union([z.looseObject({ people: z.array(outcome) }), queued])
		.nullable(),
	'people.archive': z
		.looseObject({
			scheduled_contacts: count.nullish(),
			archived_contacts: count.nullish(),
		})
		.refine(
			(value) =>
				value.scheduled_contacts !== undefined ||
				value.archived_contacts !== undefined,
			'no count',
		),
	'people.restore': z
		.looseObject({
			scheduled_contacts: count.nullish(),
			restored_contacts: count.nullish(),
		})
		.refine(
			(value) =>
				value.scheduled_contacts !== undefined ||
				value.restored_contacts !== undefined,
			'no count',
		),
	'people.delete': z
		.looseObject({
			scheduled_contacts: count.nullish(),
			deleted_contacts: count.nullish(),
		})
		.refine(
			(value) =>
				value.scheduled_contacts !== undefined ||
				value.deleted_contacts !== undefined,
			'no count',
		),
	'accounts.archive': z
		.looseObject({
			scheduled_accounts: count.nullish(),
			archived_accounts: count.nullish(),
		})
		.refine(
			(value) =>
				value.scheduled_accounts !== undefined ||
				value.archived_accounts !== undefined,
			'no count',
		),
	'accounts.restore': z
		.looseObject({
			scheduled_accounts: count.nullish(),
			restored_accounts: count.nullish(),
		})
		.refine(
			(value) =>
				value.scheduled_accounts !== undefined ||
				value.restored_accounts !== undefined,
			'no count',
		),
	'accounts.delete': z
		.looseObject({
			scheduled_accounts: count.nullish(),
			deleted_accounts: count.nullish(),
		})
		.refine(
			(value) =>
				value.scheduled_accounts !== undefined ||
				value.deleted_accounts !== undefined,
			'no count',
		),
	'accounts.list': z.looseObject({ accounts: z.array(contact), ...paging }),
	'accounts.getByIds': z.looseObject({
		accounts: z.union([z.array(contact), z.record(z.string(), contact)]),
		...paging,
	}),
	'accounts.merge': z
		.union([z.looseObject({ accounts: z.array(outcome) }), queued])
		.nullable(),
	'accounts.addPeople': z.strictObject({}).nullable(),
	'accounts.removePeople': z.strictObject({}).nullable(),
	'personFields.list': z.looseObject({
		fields: z.array(
			z.looseObject({ field: customField, tracked_value: flag.nullish() }),
		),
	}),
	'personFields.create': savedField,
	'personFields.addOptions': savedField,
	'personFields.removeOptions': savedField,
	'personFields.replaceOptions': savedField,
	'accountFields.list': z.looseObject({ fields: z.array(customField) }),
	'accountFields.create': savedField,
	'accountFields.addOptions': savedField,
	'accountFields.removeOptions': savedField,
	'accountFields.replaceOptions': savedField,
	'tags.list': z.array(
		z.looseObject({
			id: text,
			name: text.nullish(),
			type: text.nullish(),
			source: text.nullish(),
			count: count.nullish(),
			subscribers: count.nullish(),
			sms_opted_in: count.nullish(),
			created_at: text.nullish(),
			last_used: text.nullish(),
		}),
	),
	'audiences.list': z.array(
		z.looseObject({
			id: text,
			name: text.nullish(),
			type: text.nullish(),
			ready: flag.nullish(),
			members: count.nullish(),
			subscribers: count.nullish(),
			sms_opted_in: count.nullish(),
			added_last_30_days: count.nullish(),
			is_public: flag.nullish(),
			public_name: text.nullish(),
			filter: open.nullish(),
			created: text.nullish(),
			edited_at: text.nullish(),
		}),
	),
	'audiences.setSubscriptions': z.union([settled, queued]).nullable(),
	'activities.create': z.union([recorded, queued]).nullable(),
	'activities.createWithPerson': z.union([recorded, queued]).nullable(),
	'activityDefinitions.create': definition,
	'activityDefinitions.replace': definition,
	'activityDefinitions.archive': z.looseObject({ archived_activity: text }),
	'account.getSchema': z.looseObject({
		namespaces: z.record(
			z.string(),
			z.looseObject({
				id: text.nullish(),
				fields: z.record(z.string(), open).nullish(),
			}),
		),
	}),
	'campaigns.listSent': z.looseObject({
		campaigns: z.array(
			z.looseObject({
				id: text,
				name: text.nullish(),
				type: text.nullish(),
				state: text.nullish(),
				asset_id: text.nullish(),
				resend: text.nullish(),
				a_b_testing: open.nullish(),
				audience: open.nullish(),
				sending_at: text.nullish(),
				published_at: text.nullish(),
				sent_at: text.nullish(),
			}),
		),
		meta: z
			.looseObject({
				total_campaigns: count.nullish(),
				total_active_campaigns: count.nullish(),
			})
			.nullish(),
		today: text.nullish(),
	}),
	'campaigns.getReport': z.looseObject({
		reports: z.record(z.string(), open),
		report_type: text.nullish(),
		timeframe: open.nullish(),
		last_updated: text.nullish(),
	}),
	'assets.getEmailHtml': z.looseObject({
		html: z.string(),
		from_email: text.nullish(),
		from_name: text.nullish(),
		subject: text.nullish(),
		preview: text.nullish(),
		reply_to: text.nullish(),
	}),
	'assets.getSms': z.looseObject({
		body: z.string(),
		encoding: text.nullish(),
		chars_count: count.nullish(),
		segments: count.nullish(),
		mapped_links: open.nullish(),
	}),
	'articles.list': z.looseObject({
		articles: z.array(article),
		total: count.nullish(),
		offset: count.nullish(),
		next_offset: count.nullish(),
		has_more: flag.nullish(),
	}),
	'articles.get': article.extend({ html: z.string() }),
	'conversations.create': z.looseObject({
		conversation_id: text,
		person_id: text.nullish(),
		person_status: text.nullish(),
	}),
	'messages.sendEmail': mailed.nullable(),
	'messages.sendSms': texted.nullable(),
};
