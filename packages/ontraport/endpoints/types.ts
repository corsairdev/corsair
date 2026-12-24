import { z } from 'zod';

const identifier = z.union([z.string().min(1), z.number().int()]);
const value = z.union([z.string(), z.number()]);
// Ontraport can send amounts as numbers or as text.
const numeric = z.union([z.number(), z.string()]);
const text = z.union([z.string(), z.number(), z.boolean()]);
// An empty object arrives as an empty list.
const none = z.array(z.unknown()).max(0);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// What Ontraport confirms a change with: a word, a number, the changed fields, or nothing.
const Done = z
	.union([z.looseObject({ id: value.nullish() }), z.array(z.unknown()), text])
	.nullable();
// Conditions nest AND, OR and comparisons, so only the outer list is checked.
const condition = z
	.union([z.string().min(1), z.array(z.unknown()).min(1)])
	.describe(
		'Conditions, as a list or JSON text, such as [{"field":{"field":"email"},"op":"=","value":{"value":"alex@example.org"}}]',
	);
// Ontraport takes the ID 0 as every record there is, so a list of IDs never holds it.
const recordId = identifier.refine(
	(id) => /^(?!0+$)\d+(_\d+)*$/.test(String(id).trim()),
	'Name each record by its ID',
);
const recordIds = z.array(recordId).min(1);
const idList = z
	.union([
		z
			.string()
			.refine(
				(ids) => recordIds.safeParse(ids.split(',')).success,
				'Name each record by its ID',
			),
		recordIds,
	])
	.describe('Record IDs, as a list or separated by commas');
// Consent, sequences and the target of the call have operations or inputs of their own.
const reserved = [
	'objectID',
	'id',
	'bulk_mail',
	'bulk_sms',
	'updateSequence',
	'updateCampaign',
];
// Field names are the customer's own, and values follow each field's type.
const fieldValues = z
	.record(
		z.string().min(1),
		z.union([z.string(), z.number(), z.boolean(), z.null()]),
	)
	.refine((fields) => !reserved.some((name) => name in fields), {
		message: `Not here: ${reserved.join(', ')}`,
	});
/** A condition can be a list or its JSON text. One that compares no field is no filter. */
function filters(condition: unknown) {
	try {
		const rows =
			typeof condition === 'string' ? JSON.parse(condition) : condition;
		return Array.isArray(rows) && JSON.stringify(rows).includes('"field":');
	} catch {
		return false;
	}
}
/** Bulk calls name their records. Without a target Ontraport would take every one. */
const targeted = (input: {
	ids?: unknown;
	performAll?: unknown;
	group_id?: unknown;
	condition?: unknown;
	search?: unknown;
}) =>
	input.ids !== undefined ||
	(input.performAll === 1 &&
		(Boolean(Number(input.group_id)) ||
			filters(input.condition) ||
			Boolean(String(input.search ?? '').trim())));
const target = {
	message: 'Send ids, or performAll 1 with a group_id, condition or search',
	path: ['ids'],
};

export const ontraportEndpointInputSchemas = {
	'objects.list': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'objects.get': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		id: identifier,
	}),
	'objects.listByTag': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		tag_id: identifier.optional(),
		tag_name: z.string().describe('Used when tag_id is missing').optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'objects.findByEmail': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		email: z.string().min(1),
		all: z.number().int().min(0).max(1).optional(),
	}),
	'objects.getByUniqueId': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		unique_id: identifier,
	}),
	'objects.getFields': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000')
			.optional(),
		format: z
			.enum(['byId', 'byName'])
			.describe('Key the reply by object type ID or by name')
			.optional(),
		sections: z
			.boolean()
			.describe('Add tabs and sections in display order')
			.optional(),
	}),
	'objects.count': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
	}),
	'objects.listSections': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		section: z.string().describe('Section name').optional(),
		field: z.string().describe('Field name, such as f1234').optional(),
	}),
	'objects.create': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		fields: fieldValues.describe('Field values by field name'),
	}),
	'objects.update': z
		.strictObject({
			objectID: z
				.number()
				.int()
				.min(0)
				.describe('Object type: 0 is contacts, custom objects start at 10000'),
			id: identifier.optional(),
			unique_id: identifier.optional(),
			fields: fieldValues.describe('New values by field name'),
		})
		.refine((v) => v.id !== undefined || v.unique_id !== undefined, {
			message: 'Send id or unique_id',
			path: ['id'],
		}),
	'objects.saveOrUpdate': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		unique_id: identifier.optional(),
		ignore_blanks: z
			.boolean()
			.describe(
				'true keeps existing values where you send an empty text. By default empty text overwrites them',
			)
			.optional(),
		fields: fieldValues.describe('Values by field name, with the unique field'),
	}),
	'customObjects.create': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(10000)
			.describe('Object type of a custom object, 10000 or higher'),
		fields: fieldValues.describe('Field values by field name'),
	}),
	'customObjects.update': z
		.strictObject({
			objectID: z
				.number()
				.int()
				.min(10000)
				.describe('Object type of a custom object, 10000 or higher'),
			id: identifier.optional(),
			unique_id: identifier.optional(),
			fields: fieldValues.describe('New values by field name'),
		})
		.refine((v) => v.id !== undefined || v.unique_id !== undefined, {
			message: 'Send id or unique_id',
			path: ['id'],
		}),
	'customObjects.saveOrUpdate': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(10000)
			.describe('Object type of a custom object, 10000 or higher'),
		unique_id: identifier.optional(),
		ignore_blanks: z
			.boolean()
			.describe(
				'true keeps existing values where you send an empty text. By default empty text overwrites them',
			)
			.optional(),
		fields: fieldValues.describe('Values by field name, with the unique field'),
	}),
	'objects.delete': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		id: identifier,
	}),
	'objects.deleteMany': z
		.strictObject({
			objectID: z
				.number()
				.int()
				.min(0)
				.describe('Object type: 0 is contacts, custom objects start at 10000'),
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
			start: z.number().int().min(0).describe('Records to skip').optional(),
			range: z
				.number()
				.int()
				.min(1)
				.describe('Most records to change')
				.optional(),
		})
		.refine(targeted, target),
	'objects.addFields': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		name: z.string().min(1).describe('Section name'),
		fields: z
			.array(
				z.array(
					z.strictObject({
						alias: z.string().describe('Label of the field'),
						type: z
							.string()
							.describe(
								'check, country, fulldate, list, longtext, numeric, price, phone, state, drop, text, email, sms, address, timestamp, file, image, related_data and others',
							),
						required: z.number().int().min(0).max(1).optional(),
						unique: z.number().int().min(0).max(1).optional(),
						options: z
							.record(z.string(), z.unknown())
							.describe(
								'For drop and list fields: { "add": ["first", "second"] }',
							)
							.optional(),
					}),
				),
			)
			.min(1)
			.max(3)
			.describe('Up to three columns, each a list of fields'),
	}),
	'objects.updateFields': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		name: z.string().min(1).describe('Section name. It must exist').optional(),
		description: z.string().optional(),
		fields: z
			.array(
				z.array(
					z.strictObject({
						field: z
							.string()
							.describe(
								'Field name, such as f1234. Needed unless alias is sent',
							)
							.optional(),
						alias: z
							.string()
							.describe('Label. With field, it renames the field')
							.optional(),
						type: z
							.string()
							.describe('Only to turn text into longtext')
							.optional(),
						options: z
							.record(z.string(), z.unknown())
							.describe(
								'For drop and list fields: add, remove or replace, each a list of names',
							)
							.optional(),
					}),
				),
			)
			.min(1)
			.max(3)
			.describe('Up to three columns, each a list of fields'),
	}),
	'objects.deleteField': z
		.strictObject({
			objectID: z
				.number()
				.int()
				.min(0)
				.describe('Object type: 0 is contacts, custom objects start at 10000'),
			section: z.string().min(1).optional(),
			field: z.string().min(1).describe('Field name, such as f1234').optional(),
		})
		.refine((v) => (v.section === undefined) !== (v.field === undefined), {
			message: 'Send section or field',
			path: ['field'],
		}),
	'objects.addTags': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		add_list: idList,
		ids: idList,
	}),
	'objects.addTagsInBulk': z
		.strictObject({
			objectID: z
				.number()
				.int()
				.min(0)
				.describe('Object type: 0 is contacts, custom objects start at 10000'),
			add_list: idList,
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
			start: z.number().int().min(0).describe('Records to skip').optional(),
			range: z
				.number()
				.int()
				.min(1)
				.describe('Most records to change')
				.optional(),
		})
		.refine(targeted, target),
	'objects.addTagsByName': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		add_names: z.array(z.string().min(1)).min(1),
		ids: recordIds,
	}),
	'objects.subscribe': z
		.strictObject({
			objectID: z
				.number()
				.int()
				.min(0)
				.describe('Object type: 0 is contacts, custom objects start at 10000'),
			add_list: idList,
			sub_type: z
				.enum(['Campaign', 'Sequence'])
				.describe('Campaign is an automation, and the default')
				.optional(),
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
		})
		.refine(targeted, target),
	'objects.addToSequences': z
		.strictObject({
			objectID: z
				.number()
				.int()
				.min(0)
				.describe('Object type: 0 is contacts, custom objects start at 10000'),
			add_list: idList,
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
			start: z.number().int().min(0).describe('Records to skip').optional(),
			range: z
				.number()
				.int()
				.min(1)
				.describe('Most records to change')
				.optional(),
		})
		.refine(targeted, target),
	'objects.removeTags': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		remove_list: idList,
		ids: idList,
	}),
	'objects.removeTagsInBulk': z
		.strictObject({
			objectID: z
				.number()
				.int()
				.min(0)
				.describe('Object type: 0 is contacts, custom objects start at 10000'),
			remove_list: idList,
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
			start: z.number().int().min(0).describe('Records to skip').optional(),
			range: z
				.number()
				.int()
				.min(1)
				.describe('Most records to change')
				.optional(),
		})
		.refine(targeted, target),
	'objects.removeTagsByName': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		remove_names: z.array(z.string().min(1)).min(1),
		ids: recordIds,
	}),
	'objects.unsubscribe': z
		.strictObject({
			objectID: z
				.number()
				.int()
				.min(0)
				.describe('Object type: 0 is contacts, custom objects start at 10000'),
			remove_list: idList,
			sub_type: z
				.enum(['Campaign', 'Sequence'])
				.describe('Campaign is an automation, and the default')
				.optional(),
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
		})
		.refine(targeted, target),
	'objects.removeFromSequences': z
		.strictObject({
			objectID: z
				.number()
				.int()
				.min(0)
				.describe('Object type: 0 is contacts, custom objects start at 10000'),
			remove_list: idList,
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
			start: z.number().int().min(0).describe('Records to skip').optional(),
			range: z
				.number()
				.int()
				.min(1)
				.describe('Most records to change')
				.optional(),
		})
		.refine(targeted, target),
	'objects.pause': z
		.strictObject({
			objectID: z
				.number()
				.int()
				.min(0)
				.describe(
					'Object type of the rules or sequences, see objects.getFields',
				),
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
			start: z.number().int().min(0).describe('Records to skip').optional(),
			range: z
				.number()
				.int()
				.min(1)
				.describe('Most records to change')
				.optional(),
		})
		.refine(targeted, target),
	'objects.unpause': z
		.strictObject({
			objectID: z
				.number()
				.int()
				.min(0)
				.describe(
					'Object type of the rules or sequences, see objects.getFields',
				),
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
			start: z.number().int().min(0).describe('Records to skip').optional(),
			range: z
				.number()
				.int()
				.min(1)
				.describe('Most records to change')
				.optional(),
		})
		.refine(targeted, target),
	'calendarEvents.list': z.strictObject({
		start_time: z
			.number()
			.int()
			.describe(
				'The timestamp you would like to begin retrieving events from. Calendar event pagination is different from regular event pagination, and is controlled by changing the start time.',
			),
		search: z
			.string()
			.describe(
				'A string to search your calendar event objects for. Search fields include: title, location, description, start_time, and end_time. Additionally, in subcollection mode, guest_status can be searched.',
			)
			.optional(),
		group_id: identifier
			.describe('The group ID of calendar events to retrieve.')
			.optional(),
		calendarEventOwner: z
			.string()
			.describe(
				'Which staff member or staff members to retrieve events for. Options are as follows: all : Retrieve all events regardless of owner. me : Retrieve only the events belonging to the owner of your API keys.',
			)
			.optional(),
		mode: z
			.string()
			.describe(
				'Calendar events can be retrieved in slightly different ways to mimic the behavior of the Ontraport app. Options are as follows: events : This is the default option.',
			)
			.optional(),
		relative_paginate: z
			.string()
			.describe(
				'This option can only be used with mode set to subcollection , and is a set of controls that allows skipping to the previous or next page, all the way to the beginning, or all the way to the end of the event collection.',
			)
			.optional(),
		guestsearch: z
			.string()
			.describe(
				'The composite ID of a guest to search for. This option is necessary when mode is set to subcollection.',
			)
			.optional(),
	}),
	'calendarEvents.get': z.strictObject({
		id: identifier.describe('Event ID, such as 6_1625248800'),
	}),
	'calendarTemplates.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'calendarTemplates.get': z.strictObject({ id: identifier }),
	'calendarEventTypes.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'calendarEventTypes.get': z.strictObject({ id: identifier }),
	'automations.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'automations.get': z.strictObject({ id: identifier }),
	'contacts.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'contacts.get': z.strictObject({ id: identifier }),
	'commissions.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'commissions.get': z.strictObject({ id: identifier }),
	'creditCards.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'creditCards.get': z.strictObject({ id: identifier }),
	'forms.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'forms.get': z.strictObject({ id: identifier }),
	'groups.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'groups.get': z.strictObject({ id: identifier }),
	'inboxes.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
		user_readable: z
			.enum(['CSV', 'RAW'])
			.describe('CSV returns names in place of IDs')
			.optional(),
	}),
	'inboxes.get': z.strictObject({ id: identifier }),
	'channels.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
		user_readable: z
			.enum(['CSV', 'RAW'])
			.describe('CSV returns names in place of IDs')
			.optional(),
	}),
	'channels.get': z.strictObject({ id: identifier }),
	'conversations.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
		user_readable: z
			.enum(['CSV', 'RAW'])
			.describe('CSV returns names in place of IDs')
			.optional(),
	}),
	'conversations.get': z.strictObject({ id: identifier }),
	'spamConversations.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
		user_readable: z
			.enum(['CSV', 'RAW'])
			.describe('CSV returns names in place of IDs')
			.optional(),
	}),
	'spamConversations.get': z.strictObject({ id: identifier }),
	'landingPages.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'landingPages.get': z.strictObject({ id: identifier }),
	'messages.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'messages.get': z.strictObject({ id: identifier }),
	'offers.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'offers.get': z.strictObject({ id: identifier }),
	'openOrders.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'openOrders.get': z.strictObject({ id: identifier }),
	'orders.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'orders.get': z.strictObject({ id: identifier }),
	'products.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'products.get': z.strictObject({ id: identifier }),
	'purchaseLogs.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'purchaseLogs.get': z.strictObject({ id: identifier }),
	'purchases.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'purchases.get': z.strictObject({ id: identifier }),
	'rules.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'rules.get': z.strictObject({ id: identifier }),
	'sites.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'sites.get': z.strictObject({ id: identifier }),
	'siteMembers.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'siteMembers.get': z.strictObject({ id: identifier }),
	'transactions.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'transactions.get': z.strictObject({ id: identifier }),
	'tags.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'tags.get': z.strictObject({ id: identifier }),
	'tagSubscribers.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'tagSubscribers.get': z.strictObject({ id: identifier }),
	'tasks.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'tasks.get': z.strictObject({ id: identifier }),
	'webhooks.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'webhooks.get': z.strictObject({ id: identifier }),
	'webhookLogs.list': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		sort: z.string().describe('Field to sort by').optional(),
		sortDir: z.enum(['asc', 'desc']).optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		searchNotes: z
			.boolean()
			.describe('Also search notes. Only with search')
			.optional(),
		group_id: identifier
			.describe('Only records of this saved group')
			.optional(),
		externs: z
			.string()
			.describe('Related fields to add, such as owner//firstname')
			.optional(),
		listFields: z
			.string()
			.describe('Fields to return, separated by commas')
			.optional(),
	}),
	'webhookLogs.get': z.strictObject({ id: identifier }),
	'contacts.create': z.strictObject({
		firstname: z.string().describe("The contact's first name.").optional(),
		lastname: z.string().describe("The contact's last name.").optional(),
		email: z.string().describe("The contact's email address.").optional(),
		freferrer: z
			.number()
			.int()
			.describe('The affiliate ID of the first affiliate to refer the contact.')
			.optional(),
		lreferrer: z
			.number()
			.int()
			.describe('The affiliate ID of the last affiliate to refer the contact.')
			.optional(),
		address: z.string().describe("The contact's postal address.").optional(),
		address2: z
			.string()
			.describe(
				'A second address field which is generally used for storing suite or unit numbers.',
			)
			.optional(),
		city: z.string().describe("The contact's city.").optional(),
		state: z.string().describe("The contact's state.").optional(),
		zip: z.string().describe("The contact's postal code.").optional(),
		country: z.string().describe("The contact's country.").optional(),
		birthday: z
			.number()
			.int()
			.describe(
				"The contact's birthday, measured in seconds from the Unix Epoch.",
			)
			.optional(),
		priority: z
			.number()
			.int()
			.describe(
				"The contact's priority. High => 8 Medium => 9 Low => 10 None => 0",
			)
			.optional(),
		status: z
			.number()
			.int()
			.describe(
				"The contact's Sales Stage. Integer codes map as follows: 1 => Closed - Lost 2 => Closed - Won 3 => Committed 4 => Consideration 5 => Demo Scheduled 6 => Qualified Lead 7 => New Prospect",
			)
			.optional(),
		cell_phone: z
			.string()
			.describe("The contact's mobile phone number.")
			.optional(),
		home_phone: z
			.string()
			.describe("The contact's home phone number.")
			.optional(),
		sms_number: z
			.string()
			.describe(
				'The mobile number where the contact prefers receive text messages.',
			)
			.optional(),
		office_phone: z
			.string()
			.describe("The contact's office phone number.")
			.optional(),
		fax: z.string().describe("The contact's fax number.").optional(),
		company: z
			.string()
			.describe('The company the contact is affiliated with.')
			.optional(),
		title: z.string().describe("The contact's job title.").optional(),
		website: z.string().describe("The contact's website.").optional(),
		n_lead_source: z
			.union([z.string(), z.number()])
			.describe(
				'The lead source for the first tracking URL the contact arrived from. This field accepts the lead source name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		n_content: z
			.union([z.string(), z.number()])
			.describe(
				'The content for the first tracking URL the contact arrived from. This field accepts the content name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		n_medium: z
			.union([z.string(), z.number()])
			.describe(
				'The medium for the first tracking URL the contact arrived from. This field accepts the medium name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		n_campaign: z
			.union([z.string(), z.number()])
			.describe(
				'The tracking campaign for the first tracking URL the contact arrived from. This field accepts the tracking campaign name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		n_term: z
			.union([z.string(), z.number()])
			.describe(
				'The term for the first tracking URL the contact arrived from. This field accepts the tracking campaign name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		l_lead_source: z
			.union([z.string(), z.number()])
			.describe(
				'The lead source for the last tracking URL the contact arrived from. This field accepts the lead source name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		l_content: z
			.union([z.string(), z.number()])
			.describe(
				'The content for the last tracking URL the contact arrived from. This field accepts the content name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		l_medium: z
			.union([z.string(), z.number()])
			.describe(
				'The medium for the last tracking URL the contact arrived from. This field accepts the medium name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		l_campaign: z
			.union([z.string(), z.number()])
			.describe(
				'The tracking campaign for the last tracking URL the contact arrived from. This field accepts the tracking campaign name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		l_term: z
			.union([z.string(), z.number()])
			.describe(
				'The term for the last tracking URL the contact arrived from. This field accepts the tracking campaign name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		use_utm_names: z
			.boolean()
			.describe(
				'Used to indicate that utm variables will be passed by name rather than ID. Defaults to false.',
			)
			.optional(),
		referral_page: z
			.string()
			.describe('The page the contact was referred from.')
			.optional(),
		program_id: identifier
			.describe('For affiliates, the partner program ID.')
			.optional(),
		aff_paypal: z
			.string()
			.describe('Affiliate email address for Paypal payments.')
			.optional(),
		timezone: z.string().describe("The contact's timezone.").optional(),
		custom_fields: fieldValues
			.describe('Other fields by name, such as f1500. See objects.getFields')
			.optional(),
	}),
	'contacts.update': z
		.strictObject({
			id: identifier.optional(),
			unique_id: identifier
				.describe(
					"A unique identifier for the contact. This field is system generated and can't be updated. If the unique_id sent matches a contact in the account, that contact's data will be updated. Either id or unique_id are required. If both are sent, unique_id will be ignored.",
				)
				.optional(),
			firstname: z.string().describe("The contact's first name.").optional(),
			lastname: z.string().describe("The contact's last name.").optional(),
			email: z.string().describe("The contact's email address.").optional(),
			freferrer: z
				.number()
				.int()
				.describe(
					'The affiliate ID of the first affiliate to refer the contact.',
				)
				.optional(),
			lreferrer: z
				.number()
				.int()
				.describe(
					'The affiliate ID of the last affiliate to refer the contact.',
				)
				.optional(),
			address: z.string().describe("The contact's postal address.").optional(),
			address2: z
				.string()
				.describe(
					'A second address field which is generally used for storing suite or unit numbers.',
				)
				.optional(),
			city: z.string().describe("The contact's city.").optional(),
			state: z.string().describe("The contact's state.").optional(),
			zip: z.string().describe("The contact's postal code.").optional(),
			country: z.string().describe("The contact's country.").optional(),
			timezone: z.string().describe("The contact's timezone.").optional(),
			birthday: z
				.number()
				.int()
				.describe(
					"The contact's birthday, measured in seconds from the Unix Epoch.",
				)
				.optional(),
			priority: z
				.number()
				.int()
				.describe(
					"The contact's priority. High => 8 Medium => 9 Low => 10 None => 0",
				)
				.optional(),
			status: z
				.number()
				.int()
				.describe(
					"The contact's Sales Stage. Integer codes map as follows: 1 => Closed - Lost 2 => Closed - Won 3 => Committed 4 => Consideration 5 => Demo Scheduled 6 => Qualified Lead 7 => New Prospect",
				)
				.optional(),
			cell_phone: z
				.string()
				.describe("The contact's mobile phone number.")
				.optional(),
			home_phone: z
				.string()
				.describe("The contact's home phone number.")
				.optional(),
			sms_number: z
				.string()
				.describe(
					'The mobile number where the contact prefers receive text messages.',
				)
				.optional(),
			office_phone: z
				.string()
				.describe("The contact's office phone number.")
				.optional(),
			fax: z.string().describe("The contact's fax number.").optional(),
			company: z
				.string()
				.describe('The company the contact is affiliated with.')
				.optional(),
			title: z.string().describe("The contact's job title.").optional(),
			website: z.string().describe("The contact's website.").optional(),
			n_lead_source: z
				.union([z.string(), z.number()])
				.describe(
					'The lead source for the first tracking URL the contact arrived from. This field accepts the lead source name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
				)
				.optional(),
			n_content: z
				.union([z.string(), z.number()])
				.describe(
					'The content for the first tracking URL the contact arrived from. This field accepts the content name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
				)
				.optional(),
			n_medium: z
				.union([z.string(), z.number()])
				.describe(
					'The medium for the first tracking URL the contact arrived from. This field accepts the medium name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
				)
				.optional(),
			n_campaign: z
				.union([z.string(), z.number()])
				.describe(
					'The tracking campaign for the first tracking URL the contact arrived from. This field accepts the tracking campaign name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
				)
				.optional(),
			n_term: z
				.union([z.string(), z.number()])
				.describe(
					'The term for the first tracking URL the contact arrived from. This field accepts the tracking campaign name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
				)
				.optional(),
			l_lead_source: z
				.union([z.string(), z.number()])
				.describe(
					'The lead source for the last tracking URL the contact arrived from. This field accepts the lead source name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
				)
				.optional(),
			l_content: z
				.union([z.string(), z.number()])
				.describe(
					'The content for the last tracking URL the contact arrived from. This field accepts the content name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
				)
				.optional(),
			l_medium: z
				.union([z.string(), z.number()])
				.describe(
					'The medium for the last tracking URL the contact arrived from. This field accepts the medium name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
				)
				.optional(),
			l_campaign: z
				.union([z.string(), z.number()])
				.describe(
					'The tracking campaign for the last tracking URL the contact arrived from. This field accepts the tracking campaign name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
				)
				.optional(),
			l_term: z
				.union([z.string(), z.number()])
				.describe(
					'The term for the last tracking URL the contact arrived from. This field accepts the tracking campaign name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
				)
				.optional(),
			use_utm_names: z
				.boolean()
				.describe(
					'Used to indicate that utm variables will be passed by name rather than ID. Defaults to false.',
				)
				.optional(),
			referral_page: z
				.string()
				.describe('The page the contact was referred from.')
				.optional(),
			program_id: identifier
				.describe('For affiliates, the partner program ID.')
				.optional(),
			aff_paypal: z
				.string()
				.describe('Affiliate email address for Paypal payments.')
				.optional(),
			custom_fields: fieldValues
				.describe('Other fields by name, such as f1500. See objects.getFields')
				.optional(),
		})
		.refine((v) => v.id !== undefined || v.unique_id !== undefined, {
			message: 'Send id or unique_id',
			path: ['id'],
		}),
	'contacts.saveOrUpdate': z.strictObject({
		firstname: z.string().describe("The contact's first name.").optional(),
		lastname: z.string().describe("The contact's last name.").optional(),
		email: z.string().describe("The contact's email address.").optional(),
		unique_id: identifier
			.describe(
				"A unique identifier for the contact. This field is system generated and can't be updated. If a unique_id is sent that matches a contact in the account, that contact's data will be updated.",
			)
			.optional(),
		freferrer: z
			.number()
			.int()
			.describe('The affiliate ID of the first affiliate to refer the contact.')
			.optional(),
		lreferrer: z
			.number()
			.int()
			.describe('The affiliate ID of the last affiliate to refer the contact.')
			.optional(),
		address: z.string().describe("The contact's postal address.").optional(),
		address2: z
			.string()
			.describe(
				'A second address field which is generally used for storing suite or unit numbers.',
			)
			.optional(),
		city: z.string().describe("The contact's city.").optional(),
		state: z.string().describe("The contact's state.").optional(),
		zip: z.string().describe("The contact's postal code.").optional(),
		country: z.string().describe("The contact's country.").optional(),
		timezone: z.string().describe("The contact's timezone.").optional(),
		birthday: z
			.number()
			.int()
			.describe(
				"The contact's birthday, measured in seconds from the Unix Epoch.",
			)
			.optional(),
		priority: z
			.number()
			.int()
			.describe(
				"The contact's priority. High => 8 Medium => 9 Low => 10 None => 0",
			)
			.optional(),
		status: z
			.number()
			.int()
			.describe(
				"The contact's Sales Stage. Integer codes map as follows: 1 => Closed - Lost 2 => Closed - Won 3 => Committed 4 => Consideration 5 => Demo Scheduled 6 => Qualified Lead 7 => New Prospect",
			)
			.optional(),
		cell_phone: z
			.string()
			.describe("The contact's mobile phone number.")
			.optional(),
		home_phone: z
			.string()
			.describe("The contact's home phone number.")
			.optional(),
		sms_number: z
			.string()
			.describe(
				'The mobile number where the contact prefers receive text messages.',
			)
			.optional(),
		office_phone: z
			.string()
			.describe("The contact's office phone number.")
			.optional(),
		fax: z.string().describe("The contact's fax number.").optional(),
		company: z
			.string()
			.describe('The company the contact is affiliated with.')
			.optional(),
		title: z.string().describe("The contact's job title.").optional(),
		website: z.string().describe("The contact's website.").optional(),
		n_lead_source: z
			.number()
			.int()
			.describe(
				'The lead source ID for the tracking URL the contact arrived from.',
			)
			.optional(),
		n_content: z
			.union([z.string(), z.number()])
			.describe(
				'The content for the first tracking URL the contact arrived from. This field accepts the content name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		n_medium: z
			.union([z.string(), z.number()])
			.describe(
				'The medium for the first tracking URL the contact arrived from. This field accepts the medium name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		n_campaign: z
			.union([z.string(), z.number()])
			.describe(
				'The tracking campaign for the first tracking URL the contact arrived from. This field accepts the tracking campaign name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		n_term: z
			.union([z.string(), z.number()])
			.describe(
				'The term for the first tracking URL the contact arrived from. This field accepts the tracking campaign name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		l_lead_source: z
			.union([z.string(), z.number()])
			.describe(
				'The lead source for the last tracking URL the contact arrived from. This field accepts the lead source name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		l_content: z
			.union([z.string(), z.number()])
			.describe(
				'The content for the last tracking URL the contact arrived from. This field accepts the content name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		l_medium: z
			.union([z.string(), z.number()])
			.describe(
				'The medium for the last tracking URL the contact arrived from. This field accepts the medium name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		l_campaign: z
			.union([z.string(), z.number()])
			.describe(
				'The tracking campaign for the last tracking URL the contact arrived from. This field accepts the tracking campaign name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		l_term: z
			.union([z.string(), z.number()])
			.describe(
				'The term for the last tracking URL the contact arrived from. This field accepts the tracking campaign name if use_utm_names has a value of true, and ID if it is not passed or has a value of false. Utm variables passed by name will be created if they do not exist.',
			)
			.optional(),
		use_utm_names: z
			.boolean()
			.describe(
				'Used to indicate that utm variables will be passed by name rather than ID. Defaults to false.',
			)
			.optional(),
		referral_page: z
			.string()
			.describe('The page the contact was referred from.')
			.optional(),
		program_id: identifier
			.describe('For affiliates, the partner program ID.')
			.optional(),
		aff_paypal: z
			.string()
			.describe('Affiliate email address for Paypal payments.')
			.optional(),
		custom_fields: fieldValues
			.describe('Other fields by name, such as f1500. See objects.getFields')
			.optional(),
	}),
	'contacts.setConsent': z.strictObject({
		id: identifier,
		bulk_mail: z
			.literal(0)
			.describe('0 leaves only transactional email')
			.optional(),
		bulk_sms: z.literal(-3).describe('-3 unsubscribes from texts').optional(),
	}),
	'contacts.delete': z.strictObject({ id: identifier }),
	'contacts.deleteMany': z
		.strictObject({
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
			start: z.number().int().min(0).describe('Records to skip').optional(),
			range: z
				.number()
				.int()
				.min(1)
				.describe('Most records to change')
				.optional(),
		})
		.refine(targeted, target),
	'calendarEvents.create': z.strictObject({
		location: z.string().describe('The event location.').optional(),
		title: z.string().describe('The event title.').optional(),
		start_time: z
			.number()
			.int()
			.describe(
				"The UNIX timestamp of the event's start time. If the event is recurring, this represents the start time of the first event in the series.",
			)
			.optional(),
		end_time: z
			.number()
			.int()
			.describe(
				"The UNIX timestamp of the event's end time. If the event is recurring, this represents the end time of the first event in the series.",
			)
			.optional(),
		description: z.string().describe('A description of the event.').optional(),
		duration: z
			.number()
			.int()
			.describe('The length of the event, in seconds.')
			.optional(),
		repeat_every_count: z
			.number()
			.int()
			.describe(
				'For recurring events, given a frequency like weekly, the interval the event should repeat. For example, 1 for every week, 3 for every third week.',
			)
			.optional(),
		repeat_every_frequency: z
			.number()
			.int()
			.describe(
				'How often a recurring event should repeat. Integer codes are mapped as follows: 0 => Yearly 1 => Monthly 2 => Weekly 3 => Daily. Ontraport does not support finer granularity than daily.',
			)
			.optional(),
		repeat_monthly_modifier: z
			.number()
			.int()
			.describe(
				'For monthly recurring events, an indicator of what type of monthly repeat. Repeats can be based on the ordinal day of the month (e.g. the 5th of every month) or a specific day of the week (e.g. the 3rd Tuesday).',
			)
			.optional(),
		repeat_on_days: z
			.union([z.string(), z.number()])
			.describe(
				'For a recurring event, either a comma-separated list of the the day(s) of the week (for weekly recurring events or monthly recurring events on a particular day of the week) or the day number of the month (for monthly',
			)
			.optional(),
		repeat_end_type: z
			.number()
			.int()
			.describe(
				'The indicator for when a recurring event should end. Integer codes are mapped as follows: 0 => Never 1 => After a number of recurrences 2 => On a specific date.',
			)
			.optional(),
		repeat_end_date: z
			.number()
			.int()
			.describe(
				'If the repeat_end_type is on a specific date, the UNIX timestamp for the date the recurring event should end.',
			)
			.optional(),
		repeat_end_modifier: z
			.number()
			.int()
			.describe(
				'If the repeat_end_type is after a certain number of recurrences, the number of occurrences.',
			)
			.optional(),
		is_recurring: z
			.number()
			.int()
			.describe(
				'A binary integer flag indicating whether or not the event is recurring.',
			)
			.optional(),
		is_repeat_custom: z
			.number()
			.int()
			.describe(
				'A binary integer flag indicating whether or not this event contains custom recurrence settings.',
			)
			.optional(),
		is_all_day: z
			.number()
			.int()
			.describe(
				'A binary integer flag indicating whether or not this event lasts all day.',
			)
			.optional(),
		staff_id: identifier
			.describe('The user ID for the owner of this event.')
			.optional(),
		type_id: identifier
			.describe('The event type ID for this event.')
			.optional(),
		event_template: z
			.number()
			.int()
			.describe('The template ID for this event.')
			.optional(),
		calendar_id: identifier
			.describe('The calendar ID (synced or local) for this event.')
			.optional(),
	}),
	'calendarEvents.update': z.strictObject({
		id: identifier.describe('Event ID, such as 6_1625248800'),
		location: z.string().describe('The event location.').optional(),
		title: z.string().describe('The event title.').optional(),
		start_time: z
			.number()
			.int()
			.describe(
				"The UNIX timestamp of the event's start time. If the event is recurring, this represents the start time of the first event in the series.",
			)
			.optional(),
		end_time: z
			.number()
			.int()
			.describe(
				"The UNIX timestamp of the event's end time. If the event is recurring, this represents the end time of the first event in the series.",
			)
			.optional(),
		description: z.string().describe('A description of the event.').optional(),
		duration: z
			.number()
			.int()
			.describe('The length of the event, in seconds.')
			.optional(),
		repeat_every_count: z
			.number()
			.int()
			.describe(
				'For recurring events, given a frequency like weekly, the interval the event should repeat. For example, 1 for every week, 3 for every third week.',
			)
			.optional(),
		repeat_every_frequency: z
			.number()
			.int()
			.describe(
				'How often a recurring event should repeat. Integer codes are mapped as follows: 0 => Yearly 1 => Monthly 2 => Weekly 3 => Daily. Ontraport does not support finer granularity than daily.',
			)
			.optional(),
		repeat_monthly_modifier: z
			.number()
			.int()
			.describe(
				'For monthly recurring events, an indicator of what type of monthly repeat. Repeats can be based on the ordinal day of the month (e.g. the 5th of every month) or a specific day of the week (e.g. the 3rd Tuesday).',
			)
			.optional(),
		repeat_on_days: z
			.union([z.string(), z.number()])
			.describe(
				'For a recurring event, either a comma-separated list of the the day(s) of the week (for weekly recurring events or monthly recurring events on a particular day of the week) or the day number of the month (for monthly',
			)
			.optional(),
		repeat_end_type: z
			.number()
			.int()
			.describe(
				'The indicator for when a recurring event should end. Integer codes are mapped as follows: 0 => Never 1 => After a number of recurrences 2 => On a specific date.',
			)
			.optional(),
		repeat_end_date: z
			.number()
			.int()
			.describe(
				'If the repeat_end_type is on a specific date, the UNIX timestamp for the date the recurring event should end.',
			)
			.optional(),
		repeat_end_modifier: z
			.number()
			.int()
			.describe(
				'If the repeat_end_type is after a certain number of recurrences, the number of occurrences.',
			)
			.optional(),
		is_recurring: z
			.number()
			.int()
			.describe(
				'A binary integer flag indicating whether or not the event is recurring.',
			)
			.optional(),
		is_repeat_custom: z
			.number()
			.int()
			.describe(
				'A binary integer flag indicating whether or not this event contains custom recurrence settings.',
			)
			.optional(),
		is_all_day: z
			.number()
			.int()
			.describe(
				'A binary integer flag indicating whether or not this event lasts all day.',
			)
			.optional(),
		staff_id: identifier
			.describe('The user ID for the owner of this event.')
			.optional(),
		type_id: identifier
			.describe('The event type ID for this event.')
			.optional(),
		event_template: z
			.number()
			.int()
			.describe('The template ID for this event.')
			.optional(),
		calendar_id: identifier
			.describe('The calendar ID (synced or local) for this event.')
			.optional(),
		notifications: z
			.union([z.string(), z.record(z.string(), z.unknown())])
			.describe(
				'Reminder rules, as an object or JSON text with event_notification',
			)
			.optional(),
		guestInfo: z
			.record(z.string(), z.unknown())
			.describe('guestList and removedList, as the reference describes them')
			.optional(),
		edit_scope: z
			.number()
			.int()
			.describe(
				'For recurring events, the scope of the recurrences to be edited. Integer codes are mapped as follows: 0 => This event 1 => This and following events 2 => All events Default is all events.',
			)
			.optional(),
	}),
	'calendarEvents.setGuestStatus': z
		.strictObject({
			guest_id: identifier.describe('Guest ID, such as 0_1'),
			ids: idList.optional(),
			advanced_ids: idList.optional(),
			status: z.number().int().min(0).max(3),
		})
		.refine((v) => v.ids !== undefined || v.advanced_ids !== undefined, {
			message: 'Send ids or advanced_ids',
			path: ['ids'],
		}),
	'calendarEvents.removeGuest': z
		.strictObject({
			guest_id: identifier.describe('Guest ID, such as 0_1'),
			ids: idList.optional(),
			advanced_ids: idList.optional(),
		})
		.refine((v) => v.ids !== undefined || v.advanced_ids !== undefined, {
			message: 'Send ids or advanced_ids',
			path: ['ids'],
		}),
	'calendarEvents.delete': z.strictObject({
		id: identifier,
		edit_scope: z
			.number()
			.int()
			.min(0)
			.max(2)
			.describe('0 this event, 1 this and later ones, 2 all')
			.optional(),
		notify_event_guests: z.number().int().min(0).max(1).optional(),
	}),
	'calendarEvents.listGuests': z.strictObject({
		ids: idList.optional(),
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		condition: condition.optional(),
		search: z.string().describe('Text to look for').optional(),
		event_id: identifier.describe('Event ID, such as 6_1625248800').optional(),
	}),
	'calendarEvents.listPotentialGuests': z.strictObject({
		start: z.number().int().min(0).describe('Records to skip').optional(),
		range: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Records to return, 50 at most')
			.optional(),
		search: z.string().describe('Text to look for').optional(),
		guestmode: z
			.number()
			.int()
			.describe(
				'A binary integer flag indicating a change in the data returned. If this value is 1, email and object type will be returned in the data.',
			)
			.optional(),
	}),
	'calendarTemplates.create': z.strictObject({
		location: z.string().describe('The event location.').optional(),
		name: z.string().describe('The template name.'),
		title: z.string().describe('The event title.').optional(),
		description: z.string().describe('A description of the event.').optional(),
		staff_id: identifier
			.describe('The user ID for the owner of this event.')
			.optional(),
		type_id: identifier
			.describe('The event type ID for this event.')
			.optional(),
		notifications: z
			.union([z.string(), z.record(z.string(), z.unknown())])
			.describe(
				'Reminder rules, as an object or JSON text with event_notification',
			)
			.optional(),
	}),
	'calendarTemplates.update': z.strictObject({
		id: identifier,
		location: z.string().describe('The event location.').optional(),
		name: z.string().describe('The template name.').optional(),
		title: z.string().describe('The event title.').optional(),
		description: z.string().describe('A description of the event.').optional(),
		staff_id: identifier
			.describe('The user ID for the owner of this event.')
			.optional(),
		type_id: identifier
			.describe('The event type ID for this event.')
			.optional(),
		notifications: z
			.union([z.string(), z.record(z.string(), z.unknown())])
			.describe(
				'Reminder rules, as an object or JSON text with event_notification',
			)
			.optional(),
	}),
	'calendarTemplates.delete': z.strictObject({ id: identifier }),
	'calendarEventTypes.create': z.strictObject({ name: z.string().min(1) }),
	'calendarEventTypes.delete': z.strictObject({ id: identifier }),
	'creditCards.setDefault': z.strictObject({ id: identifier }),
	'forms.getHtml': z.strictObject({ id: identifier }),
	'forms.listBlocks': z.strictObject({
		page: z.number().int().min(0).describe('Page number, from 0').optional(),
	}),
	'forms.listBlocksByName': z.strictObject({ name: z.string().min(1) }),
	'forms.save': z.strictObject({
		id: identifier.optional(),
		name: z.string().max(300).optional(),
		object_type_id: identifier.optional(),
		fields: z
			.array(
				z.strictObject({
					name: z.string().describe('Field name'),
					label: z.string().optional(),
					required: z.boolean().optional(),
				}),
			)
			.min(1)
			.optional(),
		settings: z
			.strictObject({
				redirect: z.string().describe('"default" or a full address').optional(),
				notification_email: z
					.string()
					.describe('Address told about each submission')
					.optional(),
				tags: z.array(identifier).optional(),
				campaigns: z
					.array(identifier)
					.describe('Automations to add the contact to')
					.optional(),
				owner: identifier.optional(),
				opt_in_settings: z
					.enum(['single', 'double_optional', 'double_required'])
					.optional(),
			})
			.describe(
				'What happens on a submission. Settings you leave out stay as they are',
			)
			.optional(),
	}),
	'landingPages.getHostedUrl': z.strictObject({ id: identifier }),
	'groups.delete': z.strictObject({ id: identifier }),
	'inboxes.create': z.strictObject({
		name: z.string().min(1),
		default_assignee: identifier.describe('User ID'),
	}),
	'inboxes.update': z.strictObject({
		id: identifier,
		name: z.string().min(1).optional(),
		default_assignee: identifier.describe('User ID').optional(),
	}),
	'inboxes.delete': z.strictObject({ id: identifier }),
	'inboxes.deleteMany': z
		.strictObject({
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
			start: z.number().int().min(0).describe('Records to skip').optional(),
			range: z
				.number()
				.int()
				.min(1)
				.describe('Most records to change')
				.optional(),
		})
		.refine(targeted, target),
	'channels.create': z.strictObject({
		name: z.string().min(1),
		channel_type: z.enum(['sms', 'email']),
		sms_number: identifier.describe('ID of the SMS number').optional(),
		default_routing: identifier.describe('Inbox ID'),
	}),
	'channels.update': z.strictObject({
		id: identifier,
		name: z.string().min(1),
	}),
	'channels.delete': z.strictObject({ id: identifier }),
	'channels.deleteMany': z
		.strictObject({
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
			start: z.number().int().min(0).describe('Records to skip').optional(),
			range: z
				.number()
				.int()
				.min(1)
				.describe('Most records to change')
				.optional(),
		})
		.refine(targeted, target),
	'conversations.create': z.strictObject({
		contact_id: identifier,
		channel_id: identifier,
	}),
	'conversations.listMessages': z.strictObject({
		id: identifier,
		date: z
			.number()
			.int()
			.describe('The unix timestamp indicating the start date for messages.')
			.optional(),
		direction: z
			.number()
			.int()
			.describe('The direction to fetch from indicated date (0 back in time')
			.optional(),
		message_id: identifier
			.describe('A specific message ID to start from.')
			.optional(),
		include_logs: z
			.number()
			.int()
			.describe(
				"1 (the default) includes the contact's activity log entries with the messages; 0 returns messages only.",
			)
			.optional(),
	}),
	'conversations.getCounts': z.strictObject({ inboxID: identifier }),
	'conversations.open': z.strictObject({ id: identifier }),
	'conversations.close': z.strictObject({ id: identifier }),
	'conversations.markRead': z.strictObject({ id: identifier }),
	'conversations.markUnread': z.strictObject({ id: identifier }),
	'conversations.markSpam': z.strictObject({ id: identifier }),
	'conversations.unmarkSpam': z.strictObject({ id: identifier }),
	'conversations.delete': z.strictObject({ id: identifier }),
	'conversations.deleteMany': z
		.strictObject({
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
			start: z.number().int().min(0).describe('Records to skip').optional(),
			range: z
				.number()
				.int()
				.min(1)
				.describe('Most records to change')
				.optional(),
		})
		.refine(targeted, target),
	'conversations.saveDraft': z.strictObject({
		id: identifier,
		body: z.string().describe('Plain text'),
		base_version: z.string(),
		subject: z.string().describe('Only before the first message').optional(),
	}),
	'conversations.send': z.strictObject({
		id: identifier,
		draft_version: z.string().min(1),
		review_token: z.string().min(1),
	}),
	'spamConversations.restore': z.strictObject({ ids: idList }),
	'messages.create': z.strictObject({
		alias: z.string().describe('The message name.').optional(),
		type: z
			.string()
			.describe(
				'The message type. Types names map as follows: e-mail => legacy email template => ONTRAmail sms => text message task => task messages Postcard messages can be retrieved but not created through the API.',
			),
		transactional_email: z
			.number()
			.int()
			.describe(
				'A binary integer flag indicating whether or not this message is transactional email. Values are mapped as follows: 0 => false 1 => true Transactional email is NOT marketing email. When you set this flag to 1, the email will be sent even if a contact has already unsubscribed.',
			)
			.optional(),
		subject: z.string().describe('The email subject line.').optional(),
		object_type_id: identifier
			.describe(
				'The ID of the object type associated with the message. The default is 0 for contact objects. This field should only be changed if you are using custom objects.',
			)
			.optional(),
		from: z
			.string()
			.describe(
				'Who the message will be sent from. Options are owner , custom , or the desired user ID.',
			)
			.optional(),
		send_out_name: z
			.string()
			.describe(
				'If the from field is set to custom , the name the message should come from.',
			)
			.optional(),
		reply_to_email: z
			.string()
			.describe('The "reply to" email address.')
			.optional(),
		plaintext: z
			.string()
			.describe(
				'For email messages, the plain text version of your email. For SMS messages, the content to be sent.',
			)
			.optional(),
		send_from: z
			.string()
			.describe(
				'Emails are automatically sent from your default email address. If you would like to send from another email address, this field can contain any validated email address.',
			)
			.optional(),
		send_to: z
			.string()
			.describe(
				'Used only with custom objects and SMS messages. In custom objects, you can use this field to send to another email in a parent/child relationship.',
			)
			.optional(),
		message_body: z
			.string()
			.describe('For legacy emails only; the HTML content of the message.')
			.optional(),
		resource: z
			.string()
			.describe(
				'For ONTRAmail messages only; the content of the message. Note that this can be extremely complex, so you should start by inspecting the resource that is sent when saving a message from inside the app.',
			)
			.optional(),
		task_data: z
			.string()
			.describe('For task messages only; the content of the message.')
			.optional(),
		due_date: z
			.string()
			.describe(
				'For task messages only; the number of days after assignment the task will be due.',
			)
			.optional(),
		task_owner: z
			.number()
			.int()
			.describe('The ID of the staff user having ownership of the task.')
			.optional(),
		task_form: z
			.number()
			.int()
			.describe(
				'The ID of the form to be filled out upon task completion. The form must already exist and cannot be created with this endpoint.',
			)
			.optional(),
		utm_tracking: z
			.number()
			.int()
			.describe(
				'A binary flag indicating whether or not the message contains UTM tracking information.',
			)
			.optional(),
	}),
	'messages.update': z.strictObject({
		id: identifier,
		alias: z.string().describe('The message name.').optional(),
		type: z
			.string()
			.describe(
				'The message type. Types names map as follows: e-mail => legacy email template => ONTRAmail sms => text message task => task messages Postcard messages can be retrieved but not created through the API.',
			)
			.optional(),
		transactional_email: z
			.number()
			.int()
			.describe(
				'A binary integer flag indicating whether or not this message is transactional email. Values are mapped as follows: 0 => false 1 => true Transactional email is NOT marketing email. When you set this flag to 1, the email will be sent even if a contact has already unsubscribed.',
			)
			.optional(),
		subject: z.string().describe('The email subject line.').optional(),
		object_type_id: identifier
			.describe(
				'The ID of the object type associated with the message. The default is 0 for contact objects. This field should only be changed if you are using custom objects.',
			)
			.optional(),
		from: z
			.string()
			.describe(
				'Who the message will be sent from. Options are owner , custom , or the desired user ID.',
			)
			.optional(),
		send_out_name: z
			.string()
			.describe(
				'If the from field is set to custom , the name the message should come from.',
			)
			.optional(),
		reply_to_email: z
			.string()
			.describe('The "reply to" email address.')
			.optional(),
		plaintext: z
			.string()
			.describe(
				'For email messages, the plain text version of your email. For SMS messages, the content to be sent.',
			)
			.optional(),
		send_from: z
			.string()
			.describe(
				'Emails are automatically sent from your default email address. If you would like to send from another email address, this field can contain any validated email address.',
			)
			.optional(),
		send_to: z
			.string()
			.describe(
				'Used only with custom objects and SMS messages. In custom objects, you can use this field to send to another email in a parent/child relationship.',
			)
			.optional(),
		message_body: z
			.string()
			.describe('For legacy emails only; the HTML content of the message.')
			.optional(),
		resource: z
			.string()
			.describe(
				'For ONTRAmail messages only; the content of the message. Note that this can be extremely complex, so you should start by inspecting the resource that is sent when saving a message from inside the app.',
			)
			.optional(),
		task_data: z
			.string()
			.describe('For task messages only; the content of the message.')
			.optional(),
		due_date: z
			.string()
			.describe(
				'For task messages only; the number of days after assignment the task will be due.',
			)
			.optional(),
		task_owner: z
			.number()
			.int()
			.describe('The ID of the staff user having ownership of the task.')
			.optional(),
		task_form: z
			.number()
			.int()
			.describe(
				'The ID of the form to be filled out upon task completion. The form must already exist and cannot be created with this endpoint.',
			)
			.optional(),
		utm_tracking: z
			.number()
			.int()
			.describe(
				'A binary flag indicating whether or not the message contains UTM tracking information.',
			)
			.optional(),
	}),
	'messages.send': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		criteria: z
			.union([
				z.strictObject({ ids: recordIds }),
				z.strictObject({ group_id: identifier, performAll: z.literal(1) }),
			])
			.describe(
				'Who gets it: ids, or group_id with performAll 1. group_id 0 is everyone',
			),
		message: z
			.strictObject({
				id: identifier.describe('Saved message to send').optional(),
				type: z.enum(['e-mail', 'sms']).optional(),
				number: identifier
					.describe('ID of the SMS number to send from. Needed for sms')
					.optional(),
				subject: z.string().optional(),
				from: z.string().optional(),
				send_from: z.string().optional(),
				send_out_name: z.string().optional(),
				reply_to_email: z.string().optional(),
				message_body: z.string().optional(),
				plaintext: z.string().optional(),
			})
			.describe('A saved message by id, or the content itself'),
	}),
	'offers.create': z.strictObject({
		name: z.string().min(1),
		public: z
			.number()
			.int()
			.min(0)
			.max(1)
			.describe('1 lets your team use it for manual transactions')
			.optional(),
		data: z
			.union([z.string(), z.record(z.string(), z.unknown())])
			.describe(
				'Products, taxes and shipping of the offer, as an object or JSON text',
			),
	}),
	'offers.update': z.strictObject({
		id: identifier,
		name: z.string().min(1).optional(),
		public: z
			.number()
			.int()
			.min(0)
			.max(1)
			.describe('1 lets your team use it for manual transactions')
			.optional(),
		data: z
			.union([z.string(), z.record(z.string(), z.unknown())])
			.describe(
				'Products, taxes and shipping of the offer, as an object or JSON text',
			)
			.optional(),
	}),
	'products.create': z.strictObject({
		name: z.string().min(1),
		price: z.number().min(0),
		custom_fields: fieldValues
			.describe('Other product fields by name, such as sku or description')
			.optional(),
	}),
	'products.update': z.strictObject({
		id: identifier,
		name: z.string().min(1),
		price: z.number().min(0).optional(),
		custom_fields: fieldValues
			.describe('Other product fields by name')
			.optional(),
	}),
	'products.delete': z.strictObject({ id: identifier }),
	'products.deleteMany': z
		.strictObject({
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
			start: z.number().int().min(0).describe('Records to skip').optional(),
			range: z
				.number()
				.int()
				.min(1)
				.describe('Most records to change')
				.optional(),
		})
		.refine(targeted, target),
	'orders.delete': z.strictObject({ id: identifier }),
	'orders.deleteMany': z
		.strictObject({
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
			start: z.number().int().min(0).describe('Records to skip').optional(),
			range: z
				.number()
				.int()
				.min(1)
				.describe('Most records to change')
				.optional(),
		})
		.refine(targeted, target),
	'rules.create': z.strictObject({
		id: identifier.describe('The rule ID..').optional(),
		tags: z.string().describe('The rule tags.').optional(),
		name: z.string().describe("The rule's name."),
		events: z
			.string()
			.describe("The rule's triggers, events that set the rule to act."),
		conditions: z
			.string()
			.describe(
				'The criteria that must be met for the rule to act after it is triggered.',
			)
			.optional(),
		actions: z
			.string()
			.describe('The action to perform when rule is triggered.'),
		object_type_id: identifier.describe(
			'Object ID of object rule is related to.',
		),
	}),
	'rules.update': z.strictObject({
		id: identifier,
		pause: z
			.number()
			.int()
			.describe(
				'A binary integer flag indicating whether or not the rule is paused. Marked as follows: 0 => Live 1 => Paused',
			)
			.optional(),
		tags: z.string().describe('The rule tags.').optional(),
		name: z.string().describe("The rule's name.").optional(),
		events: z
			.string()
			.describe("The rule's triggers, events that set the rule to act.")
			.optional(),
		conditions: z
			.string()
			.describe(
				'The criteria that must be met for the rule to act after it is triggered.',
			)
			.optional(),
		actions: z
			.string()
			.describe('The action to perform when rule is triggered.')
			.optional(),
		object_type_id: identifier
			.describe('Object ID of object rule is related to.')
			.optional(),
	}),
	'rules.delete': z.strictObject({ id: identifier }),
	'rules.deleteMany': z
		.strictObject({
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
			start: z.number().int().min(0).describe('Records to skip').optional(),
			range: z
				.number()
				.int()
				.min(1)
				.describe('Most records to change')
				.optional(),
		})
		.refine(targeted, target),
	'tags.create': z.strictObject({
		tag_name: z.string().min(1),
		object_type_id: identifier
			.describe('0 for contacts, the default')
			.optional(),
	}),
	'tags.rename': z.strictObject({
		id: identifier,
		tag_name: z.string().min(1),
	}),
	'tags.delete': z.strictObject({ id: identifier }),
	'tags.deleteMany': z
		.strictObject({
			ids: idList.optional(),
			performAll: z
				.literal(1)
				.describe(
					'1 applies the change to every record the group, condition or search finds',
				)
				.optional(),
			group_id: identifier.describe('Saved group of the records').optional(),
			condition: condition.optional(),
			search: z.string().describe('Text the records must contain').optional(),
			start: z.number().int().min(0).describe('Records to skip').optional(),
			range: z
				.number()
				.int()
				.min(1)
				.describe('Most records to change')
				.optional(),
		})
		.refine(targeted, target),
	'tasks.update': z.strictObject({
		id: identifier,
		owner: identifier.describe('User ID').optional(),
		date_due: z.number().int().describe('Seconds since 1970').optional(),
		status: z.number().int().min(0).max(2).optional(),
	}),
	'tasks.assign': z.strictObject({
		object_type_id: identifier.describe(
			'0 for contacts. It must match the task message',
		),
		ids: recordIds,
		message: z
			.strictObject({
				id: identifier.describe('ID of a task message, see messages.list'),
				type: z.string().optional(),
				due_date: z.number().int().describe('Days until it is due').optional(),
				task_owner: identifier.describe('User ID').optional(),
			})
			.describe('The task message'),
	}),
	'tasks.cancel': z.strictObject({
		objectID: z
			.number()
			.int()
			.min(0)
			.describe('Object type: 0 is contacts, custom objects start at 10000'),
		ids: recordIds.describe('Task IDs'),
	}),
	'tasks.complete': z
		.strictObject({
			object_type_id: identifier,
			ids: recordIds.describe('Task IDs'),
			data: z
				.looseObject({
					outcome: z
						.string()
						.describe('Outcome name after :=, such as :=signed')
						.optional(),
					followup: z
						.strictObject({
							message_id: identifier.optional(),
							due_date: z.number().int().describe('Days from now').optional(),
							task_owner: identifier.optional(),
						})
						.optional(),
				})
				.describe('Outcome and follow-up')
				.optional(),
		})
		.refine(
			(v) =>
				!JSON.stringify(v.data ?? {}).includes('task_notification_checkbox'),
			{ message: 'Email notifications are not supported here', path: ['data'] },
		),
	'tasks.reschedule': z.strictObject({
		id: identifier,
		newtime: z.number().int().describe('Seconds since 1970'),
	}),
	'webhooks.subscribe': z.strictObject({
		url: z.string().min(1),
		event: z.string().min(1),
		data: z
			.union([z.string(), z.record(z.string(), z.unknown())])
			.describe('Payload format, such as {"format":"notify"}')
			.optional(),
	}),
	'webhooks.unsubscribe': z.strictObject({ id: identifier }),
	'transactions.charge': z.strictObject({
		contact_id: identifier,
		gateway_id: identifier.describe('ID of the payment gateway'),
		invoice_template: identifier.describe(
			'Invoice template, 1 is the default one',
		),
		cc_id: identifier
			.describe('Saved card, otherwise the default one')
			.optional(),
		offer: z
			.looseObject({
				products: z
					.array(
						z.looseObject({
							id: identifier.describe('Product ID'),
							quantity: z.number().int().min(1),
							total: z.number().optional(),
							type: z
								.string()
								.describe('one_time, subscription or payment_plan')
								.optional(),
							price: z
								.array(
									z.strictObject({
										price: z.number(),
										payment_count: z.number().int().optional(),
										unit: z
											.enum(['day', 'week', 'month', 'quarter', 'year'])
											.optional(),
										id: identifier.optional(),
									}),
								)
								.optional(),
							shipping: z.boolean().optional(),
							tax: z.boolean().optional(),
							owner: identifier.optional(),
							trial_period_unit: z.string().optional(),
							trial_period_count: z.number().int().optional(),
							trial_price: z.number().optional(),
							setup_fee: z.number().optional(),
						}),
					)
					.min(1),
				taxes: z.array(z.record(z.string(), z.unknown())).optional(),
				shipping: z.array(z.record(z.string(), z.unknown())).optional(),
				coupon: z.strictObject({ code: z.string() }).optional(),
				delay: z
					.number()
					.int()
					.describe('Days to wait before it starts')
					.optional(),
				subTotal: z.number().optional(),
				grandTotal: z.number().optional(),
				hasTaxes: z.boolean().optional(),
				hasShipping: z.boolean().optional(),
				send_recurring_invoice: z.boolean().optional(),
				currency_code: z.string().optional(),
			})
			.describe(
				'Products and prices. The reference lists more keys, which are passed on',
			),
		trans_date: z
			.number()
			.int()
			.describe('Time of the transaction, in milliseconds since 1970')
			.optional(),
		external_order_id: identifier.optional(),
		create_open_order_on_decline: z
			.boolean()
			.describe('Default: true')
			.optional(),
		billing_address: z
			.strictObject({
				address: z.string(),
				address2: z.string().optional(),
				city: z.string(),
				state: z.string(),
				zip: z.string(),
				country: z.string(),
			})
			.describe('Needed when the contact has none on file')
			.optional(),
		payer: z
			.strictObject({
				pci_card_token: z.string().optional(),
				pci_cvc_token: z.string().optional(),
			})
			.describe(
				"A card token from Ontraport's tokenization form. Card numbers are not accepted",
			)
			.optional(),
		customer_note: z.string().describe('Shown to the customer').optional(),
		internal_note: z.string().optional(),
	}),
	'transactions.log': z.strictObject({
		contact_id: identifier,
		offer: z
			.looseObject({
				products: z
					.array(
						z.looseObject({
							id: identifier.describe('Product ID'),
							quantity: z.number().int().min(1),
							total: z.number().optional(),
							type: z
								.string()
								.describe('one_time, subscription or payment_plan')
								.optional(),
							price: z
								.array(
									z.strictObject({
										price: z.number(),
										payment_count: z.number().int().optional(),
										unit: z
											.enum(['day', 'week', 'month', 'quarter', 'year'])
											.optional(),
										id: identifier.optional(),
									}),
								)
								.optional(),
							shipping: z.boolean().optional(),
							tax: z.boolean().optional(),
							owner: identifier.optional(),
							trial_period_unit: z.string().optional(),
							trial_period_count: z.number().int().optional(),
							trial_price: z.number().optional(),
							setup_fee: z.number().optional(),
						}),
					)
					.min(1),
				taxes: z.array(z.record(z.string(), z.unknown())).optional(),
				shipping: z.array(z.record(z.string(), z.unknown())).optional(),
				coupon: z.strictObject({ code: z.string() }).optional(),
				delay: z
					.number()
					.int()
					.describe('Days to wait before it starts')
					.optional(),
				subTotal: z.number().optional(),
				grandTotal: z.number().optional(),
				hasTaxes: z.boolean().optional(),
				hasShipping: z.boolean().optional(),
				send_recurring_invoice: z.boolean().optional(),
				currency_code: z.string().optional(),
			})
			.describe(
				'Products and prices. The reference lists more keys, which are passed on',
			),
		invoice_template: identifier.describe('-1 sends no invoice').optional(),
		log_method: z
			.number()
			.int()
			.min(1)
			.max(4)
			.describe('1 bank transfer, 2 card offline, 3 check, 4 other')
			.optional(),
		log_details: z
			.string()
			.describe('Such as the processor and a reference')
			.optional(),
		trans_date: z
			.number()
			.int()
			.describe('Time of the transaction, in milliseconds since 1970')
			.optional(),
		external_order_id: identifier.optional(),
		customer_note: z.string().describe('Shown to the customer').optional(),
		internal_note: z.string().optional(),
	}),
	'transactions.createInvoice': z.strictObject({
		contact_id: identifier,
		gateway_id: identifier.describe('Gateway of the payment page'),
		offer: z
			.looseObject({
				products: z
					.array(
						z.looseObject({
							id: identifier.describe('Product ID'),
							quantity: z.number().int().min(1),
							total: z.number().optional(),
							type: z
								.string()
								.describe('one_time, subscription or payment_plan')
								.optional(),
							price: z
								.array(
									z.strictObject({
										price: z.number(),
										payment_count: z.number().int().optional(),
										unit: z
											.enum(['day', 'week', 'month', 'quarter', 'year'])
											.optional(),
										id: identifier.optional(),
									}),
								)
								.optional(),
							shipping: z.boolean().optional(),
							tax: z.boolean().optional(),
							owner: identifier.optional(),
							trial_period_unit: z.string().optional(),
							trial_period_count: z.number().int().optional(),
							trial_price: z.number().optional(),
							setup_fee: z.number().optional(),
						}),
					)
					.min(1),
				taxes: z.array(z.record(z.string(), z.unknown())).optional(),
				shipping: z.array(z.record(z.string(), z.unknown())).optional(),
				coupon: z.strictObject({ code: z.string() }).optional(),
				delay: z
					.number()
					.int()
					.describe('Days to wait before it starts')
					.optional(),
				subTotal: z.number().optional(),
				grandTotal: z.number().optional(),
				hasTaxes: z.boolean().optional(),
				hasShipping: z.boolean().optional(),
				send_recurring_invoice: z.boolean().optional(),
				currency_code: z.string().optional(),
			})
			.describe(
				'Products and prices. The reference lists more keys, which are passed on',
			),
		send_invoice: z.boolean(),
		due_on: z.number().int().describe('Days until it is due').optional(),
		trans_date: z
			.number()
			.int()
			.describe('Time of the transaction, in milliseconds since 1970')
			.optional(),
		to_field: z.string().describe('Email field of the contact').optional(),
		from_fields: z.record(z.string(), z.unknown()).optional(),
		customer_note: z.string().describe('Shown to the customer').optional(),
		internal_note: z.string().optional(),
	}),
	'transactions.payInvoice': z.strictObject({
		invoice_id: identifier,
		cc_id: identifier.optional(),
		payer: z
			.strictObject({
				pci_card_token: z.string().optional(),
				pci_cvc_token: z.string().optional(),
			})
			.describe(
				"A card token from Ontraport's tokenization form. Card numbers are not accepted",
			)
			.optional(),
	}),
	'transactions.refund': z.strictObject({
		ids: recordIds.describe('Transaction IDs from transactions.list'),
	}),
	'transactions.rerun': z.strictObject({
		ids: recordIds.describe('Transaction IDs from transactions.list'),
	}),
	'transactions.rerunCommissions': z.strictObject({
		ids: recordIds.describe('Transaction IDs from transactions.list'),
	}),
	'transactions.resendInvoice': z.strictObject({
		ids: recordIds.describe('Transaction IDs from transactions.list'),
	}),
	'transactions.void': z.strictObject({
		ids: recordIds.describe('Transaction IDs from transactions.list'),
	}),
	'transactions.writeOff': z.strictObject({
		ids: recordIds.describe('Transaction IDs from transactions.list'),
	}),
	'transactions.sendToCollections': z.strictObject({ id: identifier }),
	'transactions.markDeclined': z.strictObject({ id: identifier }),
	'transactions.markPaid': z.strictObject({
		id: identifier,
		type: z.number().int().min(0).max(4).optional(),
	}),
	'transactions.listInvoicePayments': z.strictObject({
		invoice_id: identifier,
	}),
	'openOrders.getDetails': z.strictObject({ id: identifier }),
	'openOrders.update': z.strictObject({
		offer: z
			.looseObject({
				products: z
					.array(
						z.looseObject({
							id: identifier,
							quantity: z.number().int().optional(),
							price: z
								.array(
									z.strictObject({
										price: z.number(),
										payment_count: z.number().int().optional(),
										unit: z
											.enum(['day', 'week', 'month', 'quarter', 'year'])
											.optional(),
										id: identifier.optional(),
									}),
								)
								.optional(),
						}),
					)
					.min(1),
				order_id: identifier,
				offer_id: identifier,
				cc_id: identifier.describe('Card to charge from now on'),
				gateway_id: identifier.optional(),
			})
			.describe(
				'The whole new content of the order. Start from openOrders.getDetails',
			),
	}),
} as const;

export const ontraportEndpointOutputSchemas = {
	'objects.list': z.array(
		z.looseObject({
			id: value.nullish(),
			firstname: text.nullish(),
			lastname: text.nullish(),
			email: text.nullish(),
			owner: text.nullish(),
		}),
	),
	'objects.get': z.looseObject({
		tag_id: value.nullish(),
		tag_name: text.nullish(),
		group_id: value.nullish(),
		object_type_id: value.nullish(),
	}),
	'objects.listByTag': z.array(
		z.looseObject({
			id: value.nullish(),
			owner: text.nullish(),
			firstname: text.nullish(),
			lastname: text.nullish(),
			email: text.nullish(),
		}),
	),
	'objects.findByEmail': z.union([
		z.looseObject({ id: value.nullish(), ids: z.array(value).nullish() }),
		z.array(z.unknown()),
	]),
	'objects.getByUniqueId': z.looseObject({
		id: value.nullish(),
		owner: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		email: text.nullish(),
		address: z.unknown().nullish(),
		city: text.nullish(),
		state: text.nullish(),
		zip: text.nullish(),
		birthday: z.unknown().nullish(),
		date: text.nullish(),
	}),
	'objects.getFields': z.record(
		z.string(),
		z.looseObject({
			name: z.string().nullish(),
			fields: z.record(z.string(), z.unknown()).nullish(),
		}),
	),
	'objects.count': z.looseObject({
		listFields: z.array(text).nullish(),
		listFieldSettings: z.array(z.unknown()).nullish(),
		count: text.nullish(),
	}),
	'objects.listSections': z.union([
		z.looseObject({
			id: value.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			fields: z.unknown().optional(),
		}),
		z.array(z.unknown()),
	]),
	'objects.create': z.union([
		z.looseObject({
			firstname: text.nullish(),
			lastname: text.nullish(),
			email: text.nullish(),
			id: value.nullish(),
			owner: text.nullish(),
			address: z.unknown().nullish(),
			city: z.unknown().nullish(),
			state: z.unknown().nullish(),
			zip: z.unknown().nullish(),
			birthday: z.unknown().nullish(),
			date: text.nullish(),
			cell_phone: z.unknown().nullish(),
			home_phone: z.unknown().nullish(),
			sms_number: z.unknown().nullish(),
			dla: text.nullish(),
			contact_cat: text.nullish(),
			bulk_mail: text.nullish(),
			bulk_sms: text.nullish(),
			office_phone: z.unknown().nullish(),
			fax: z.unknown().nullish(),
			dlm: text.nullish(),
			company: z.unknown().nullish(),
			address2: z.unknown().nullish(),
			title: z.unknown().nullish(),
			website: z.unknown().nullish(),
			country: z.unknown().nullish(),
			system_source: text.nullish(),
			source_location: z.unknown().nullish(),
			import_id: value.nullish(),
			ip_addy: z.unknown().nullish(),
			ip_addy_display: z.unknown().nullish(),
			visits: text.nullish(),
			freferrer: text.nullish(),
			lreferrer: text.nullish(),
			n_lead_source: text.nullish(),
			n_content: text.nullish(),
			n_term: text.nullish(),
			n_media: text.nullish(),
			n_medium: text.nullish(),
			n_campaign: text.nullish(),
			referral_page: z.unknown().nullish(),
			aff_sales: text.nullish(),
			aff_amount: text.nullish(),
			program_id: value.nullish(),
			aff_paypal: z.unknown().nullish(),
			fb_birthday: text.nullish(),
			fb_gender: z.unknown().nullish(),
			fb_likes: z.unknown().nullish(),
			fb_groups: z.unknown().nullish(),
			fb_website: z.unknown().nullish(),
			fb_hometown: z.unknown().nullish(),
			fb_location: z.unknown().nullish(),
			mrcAmount: text.nullish(),
			mrcUnpaid: text.nullish(),
			mriInvoiceNum: text.nullish(),
			mriInvoiceTotal: text.nullish(),
			ccType: text.nullish(),
			ccExpirationMonth: text.nullish(),
			ccExpirationYear: text.nullish(),
			ccExpirationDate: text.nullish(),
			ccNumber: z.unknown().nullish(),
			mrcResult: text.nullish(),
			last_inbound_sms: z.unknown().nullish(),
			spent: z.unknown().nullish(),
			num_purchased: z.unknown().nullish(),
			updateSequence: text.nullish(),
			updateCampaign: text.nullish(),
			grade: text.nullish(),
		}),
		Done,
	]),
	'objects.update': z.looseObject({
		attrs: z.looseObject({ id: value.nullish() }).nullish(),
		id: value.nullish(),
	}),
	'objects.saveOrUpdate': z.looseObject({
		attrs: z.looseObject({ id: value.nullish() }).nullish(),
		id: value.nullish(),
	}),
	'customObjects.create': z.union([
		z.looseObject({
			firstname: text.nullish(),
			lastname: text.nullish(),
			email: text.nullish(),
			id: value.nullish(),
			owner: text.nullish(),
			address: z.unknown().nullish(),
			city: z.unknown().nullish(),
			state: z.unknown().nullish(),
			zip: z.unknown().nullish(),
			birthday: z.unknown().nullish(),
			date: text.nullish(),
			cell_phone: z.unknown().nullish(),
			home_phone: z.unknown().nullish(),
			sms_number: z.unknown().nullish(),
			dla: text.nullish(),
			contact_cat: text.nullish(),
			bulk_mail: text.nullish(),
			bulk_sms: text.nullish(),
			office_phone: z.unknown().nullish(),
			fax: z.unknown().nullish(),
			dlm: text.nullish(),
			company: z.unknown().nullish(),
			address2: z.unknown().nullish(),
			title: z.unknown().nullish(),
			website: z.unknown().nullish(),
			country: z.unknown().nullish(),
			system_source: text.nullish(),
			source_location: z.unknown().nullish(),
			import_id: value.nullish(),
			ip_addy: z.unknown().nullish(),
			ip_addy_display: z.unknown().nullish(),
			visits: text.nullish(),
			freferrer: text.nullish(),
			lreferrer: text.nullish(),
			n_lead_source: text.nullish(),
			n_content: text.nullish(),
			n_term: text.nullish(),
			n_media: text.nullish(),
			n_medium: text.nullish(),
			n_campaign: text.nullish(),
			referral_page: z.unknown().nullish(),
			aff_sales: text.nullish(),
			aff_amount: text.nullish(),
			program_id: value.nullish(),
			aff_paypal: z.unknown().nullish(),
			fb_birthday: text.nullish(),
			fb_gender: z.unknown().nullish(),
			fb_likes: z.unknown().nullish(),
			fb_groups: z.unknown().nullish(),
			fb_website: z.unknown().nullish(),
			fb_hometown: z.unknown().nullish(),
			fb_location: z.unknown().nullish(),
			mrcAmount: text.nullish(),
			mrcUnpaid: text.nullish(),
			mriInvoiceNum: text.nullish(),
			mriInvoiceTotal: text.nullish(),
			ccType: text.nullish(),
			ccExpirationMonth: text.nullish(),
			ccExpirationYear: text.nullish(),
			ccExpirationDate: text.nullish(),
			ccNumber: z.unknown().nullish(),
			mrcResult: text.nullish(),
			last_inbound_sms: z.unknown().nullish(),
			spent: z.unknown().nullish(),
			num_purchased: z.unknown().nullish(),
			updateSequence: text.nullish(),
			updateCampaign: text.nullish(),
			grade: text.nullish(),
		}),
		Done,
	]),
	'customObjects.update': z.looseObject({
		attrs: z.looseObject({ id: value.nullish() }).nullish(),
		id: value.nullish(),
	}),
	'customObjects.saveOrUpdate': z.looseObject({
		attrs: z.looseObject({ id: value.nullish() }).nullish(),
		id: value.nullish(),
	}),
	'objects.delete': Done,
	'objects.deleteMany': Done,
	'objects.addFields': z.union([
		z.looseObject({
			success: z
				.array(z.looseObject({ f1558: text.nullish(), f1559: text.nullish() }))
				.nullish(),
			error: z.array(z.unknown()).nullish(),
		}),
		Done,
	]),
	'objects.updateFields': z.union([
		z.looseObject({
			success: z.array(z.looseObject({ f1558: text.nullish() })).nullish(),
		}),
		Done,
	]),
	'objects.deleteField': Done,
	'objects.addTags': Done,
	'objects.addTagsInBulk': Done,
	'objects.addTagsByName': Done,
	'objects.subscribe': Done,
	'objects.addToSequences': Done,
	'objects.removeTags': Done,
	'objects.removeTagsInBulk': Done,
	'objects.removeTagsByName': Done,
	'objects.unsubscribe': Done,
	'objects.removeFromSequences': Done,
	'objects.pause': Done,
	'objects.unpause': Done,
	'calendarEvents.list': z.array(
		z.looseObject({
			id: value.nullish(),
			actual_id: value.nullish(),
			staff_id: value.nullish(),
			type_id: value.nullish(),
			title: text.nullish(),
			description: text.nullish(),
			location: text.nullish(),
			start_time: numeric.nullish(),
			end_time: numeric.nullish(),
			duration: text.nullish(),
			dla: text.nullish(),
			dlm: text.nullish(),
			is_recurring: text.nullish(),
			repeat_every_count: text.nullish(),
			repeat_every_frequency: text.nullish(),
			repeat_on_days: text.nullish(),
			repeat_end_type: text.nullish(),
			repeat_end_modifier: text.nullish(),
			is_repeat_custom: text.nullish(),
			is_all_day: text.nullish(),
			status: text.nullish(),
			repeat_end_date: text.nullish(),
			owner: text.nullish(),
			guest_status: z.unknown().nullish(),
			guests: z.unknown().nullish(),
			calendar_id: value.nullish(),
			remote_start_timezone: text.nullish(),
			remote_end_timezone: text.nullish(),
		}),
	),
	'calendarEvents.get': z.looseObject({
		id: value.nullish(),
		recurrence_timestamp: text.nullish(),
		location: text.nullish(),
		title: text.nullish(),
		start_time: numeric.nullish(),
		end_time: numeric.nullish(),
		description: text.nullish(),
		duration: text.nullish(),
		status: text.nullish(),
		repeat_every_count: text.nullish(),
		repeat_every_frequency: text.nullish(),
		repeat_monthly_modifier: text.nullish(),
		repeat_on_days: text.nullish(),
		repeat_end_type: text.nullish(),
		repeat_end_date: text.nullish(),
		repeat_end_modifier: text.nullish(),
		computed_end_date: text.nullish(),
		is_recurring: text.nullish(),
		is_repeat_custom: text.nullish(),
		is_all_day: text.nullish(),
		staff_id: value.nullish(),
		type_id: value.nullish(),
		event_template: text.nullish(),
		calendar_id: value.nullish(),
		repeat_rule_string_rfc5545: text.nullish(),
		visibility: text.nullish(),
		notifications: text.nullish(),
		remote_id: value.nullish(),
		remote_parent_id: value.nullish(),
		dla: text.nullish(),
		dlm: text.nullish(),
		remote_start_timezone: text.nullish(),
		remote_end_timezone: text.nullish(),
		repeat: text.nullish(),
		calendar_read_only: numeric.nullish(),
		is_remote: numeric.nullish(),
		calendar_access_role: text.nullish(),
	}),
	'calendarTemplates.list': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			title: text.nullish(),
			staff_id: value.nullish(),
			location: text.nullish(),
			description: text.nullish(),
			notifications: text.nullish(),
			date: text.nullish(),
			dlm: text.nullish(),
			deleted: text.nullish(),
			type_id: value.nullish(),
		}),
	),
	'calendarTemplates.get': z.looseObject({
		name: text.nullish(),
		title: text.nullish(),
		date: numeric.nullish(),
		dlm: numeric.nullish(),
		location: text.nullish(),
		staff_id: value.nullish(),
		type_id: value.nullish(),
		notifications: text.nullish(),
		description: text.nullish(),
		id: value.nullish(),
		owner: text.nullish(),
	}),
	'calendarEventTypes.list': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			deleted: text.nullish(),
		}),
	),
	'calendarEventTypes.get': z.looseObject({
		id: value.nullish(),
		name: text.nullish(),
		deleted: text.nullish(),
	}),
	'automations.list': z.array(
		z.looseObject({ id: value.nullish(), name: text.nullish() }),
	),
	'automations.get': z.looseObject({
		id: value.nullish(),
		name: text.nullish(),
		date: text.nullish(),
		dlm: text.nullish(),
		object_type_id: value.nullish(),
		pause: text.nullish(),
		deleted: text.nullish(),
	}),
	'contacts.list': z.array(
		z.looseObject({
			firstname: text.nullish(),
			lastname: text.nullish(),
			email: text.nullish(),
			id: value.nullish(),
			owner: text.nullish(),
		}),
	),
	'contacts.get': z.looseObject({
		id: value.nullish(),
		owner: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		email: text.nullish(),
		address: text.nullish(),
		city: text.nullish(),
		state: text.nullish(),
		zip: text.nullish(),
		birthday: text.nullish(),
		date: text.nullish(),
		priority: text.nullish(),
		status: z.unknown().nullish(),
		cell_phone: z.unknown().nullish(),
		home_phone: z.unknown().nullish(),
		sms_number: text.nullish(),
		dla: text.nullish(),
		contact_cat: text.nullish(),
		bulk_mail: text.nullish(),
		bulk_sms: text.nullish(),
		office_phone: text.nullish(),
		fax: z.unknown().nullish(),
		dlm: text.nullish(),
		company: text.nullish(),
		address2: text.nullish(),
		title: text.nullish(),
		website: text.nullish(),
		country: text.nullish(),
		system_source: text.nullish(),
		source_location: z.unknown().nullish(),
		import_id: value.nullish(),
		ip_addy: z.unknown().nullish(),
		ip_addy_display: z.unknown().nullish(),
		freferrer: text.nullish(),
		lreferrer: text.nullish(),
		n_lead_source: text.nullish(),
		n_content: text.nullish(),
		n_term: text.nullish(),
		n_media: text.nullish(),
		n_medium: text.nullish(),
		n_campaign: text.nullish(),
		referral_page: z.unknown().nullish(),
		aff_sales: text.nullish(),
		aff_amount: text.nullish(),
		program_id: value.nullish(),
		aff_paypal: z.unknown().nullish(),
		fb_gender: z.unknown().nullish(),
		mrcAmount: text.nullish(),
		mrcUnpaid: text.nullish(),
		mriInvoiceNum: text.nullish(),
		mriInvoiceTotal: text.nullish(),
		ccType: text.nullish(),
		ccExpirationMonth: text.nullish(),
		ccExpirationYear: text.nullish(),
		ccExpirationDate: text.nullish(),
		ccNumber: z.unknown().nullish(),
		mrcResult: text.nullish(),
		last_inbound_sms: z.unknown().nullish(),
		time_since_dla: text.nullish(),
		spent: z.unknown().nullish(),
		num_purchased: z.unknown().nullish(),
		updateSequence: text.nullish(),
		grade: text.nullish(),
		unique_id: value.nullish(),
	}),
	'commissions.list': z.array(
		z.looseObject({
			id: value.nullish(),
			purchase_id: value.nullish(),
			affiliate_id: value.nullish(),
			contact_id: value.nullish(),
			product_id: value.nullish(),
			program_id: value.nullish(),
			subid: text.nullish(),
			date: text.nullish(),
			date_processed: text.nullish(),
			date_paid: text.nullish(),
			dlm: text.nullish(),
			commission: text.nullish(),
			total: text.nullish(),
			status: text.nullish(),
			type: text.nullish(),
		}),
	),
	'commissions.get': z.looseObject({
		id: value.nullish(),
		purchase_id: value.nullish(),
		affiliate_id: value.nullish(),
		contact_id: value.nullish(),
		product_id: value.nullish(),
		program_id: value.nullish(),
		subid: text.nullish(),
		date: text.nullish(),
		date_processed: text.nullish(),
		date_paid: text.nullish(),
		dlm: text.nullish(),
		commission: text.nullish(),
		total: text.nullish(),
		status: text.nullish(),
		type: text.nullish(),
	}),
	'creditCards.list': z.array(
		z.looseObject({
			contact_id: value.nullish(),
			last4: text.nullish(),
			exp_month: text.nullish(),
			exp_year: text.nullish(),
			status: text.nullish(),
			id: value.nullish(),
		}),
	),
	'creditCards.get': z.looseObject({
		id: value.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		contact_id: value.nullish(),
		last4: text.nullish(),
		type: text.nullish(),
		exp_month: text.nullish(),
		exp_year: text.nullish(),
		address: text.nullish(),
		address2: text.nullish(),
		city: text.nullish(),
		state: text.nullish(),
		zip: text.nullish(),
		country: text.nullish(),
		status: text.nullish(),
		recent_sale: text.nullish(),
		invoice_id: value.nullish(),
	}),
	'forms.list': z.array(
		z.looseObject({
			form_id: value.nullish(),
			formname: text.nullish(),
			type: text.nullish(),
			owner: text.nullish(),
		}),
	),
	'forms.get': z.looseObject({
		form_id: value.nullish(),
		formname: text.nullish(),
		type: text.nullish(),
		tags: z.unknown().nullish(),
		sequences: z.unknown().nullish(),
		campaigns: z.unknown().nullish(),
		redirect: z.unknown().nullish(),
		owner: text.nullish(),
		captcha: text.nullish(),
		notif: z.unknown().nullish(),
		fillouts: text.nullish(),
		json_raw_object: text.nullish(),
		deleted: text.nullish(),
		object_type_id: value.nullish(),
		responsive: text.nullish(),
		visits: text.nullish(),
		unique_visits: text.nullish(),
		revenue: text.nullish(),
		date: text.nullish(),
		dlm: text.nullish(),
	}),
	'groups.list': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			type: text.nullish(),
			owner: text.nullish(),
			listfields: text.nullish(),
			public_view: text.nullish(),
			is_public: text.nullish(),
		}),
	),
	'groups.get': z.looseObject({
		id: value.nullish(),
		name: text.nullish(),
		type: text.nullish(),
		owner: text.nullish(),
		listfields: text.nullish(),
		public_view: text.nullish(),
		is_public: text.nullish(),
	}),
	'inboxes.list': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			default_assignee: text.nullish(),
			is_default: text.nullish(),
			date: text.nullish(),
			dlm: text.nullish(),
		}),
	),
	'inboxes.get': z.looseObject({
		id: value.nullish(),
		name: text.nullish(),
		default_assignee: text.nullish(),
		is_default: text.nullish(),
		date: text.nullish(),
		dlm: text.nullish(),
	}),
	'channels.list': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			channel_type: text.nullish(),
			sms_number: text.nullish(),
			default_routing: text.nullish(),
			date: numeric.nullish(),
			dlm: numeric.nullish(),
		}),
	),
	'channels.get': z.looseObject({
		id: value.nullish(),
		name: text.nullish(),
		channel_type: text.nullish(),
		sms_number: text.nullish(),
		default_routing: text.nullish(),
		date: numeric.nullish(),
		dlm: numeric.nullish(),
	}),
	'conversations.list': z.array(
		z.looseObject({
			id: value.nullish(),
			owner: text.nullish(),
			date: text.nullish(),
			dla: text.nullish(),
			dlm: text.nullish(),
			system_source: text.nullish(),
			source_location: z.unknown().nullish(),
			ip_addy: z.unknown().nullish(),
			ip_addy_display: z.unknown().nullish(),
			import_id: value.nullish(),
			contact_cat: text.nullish(),
			bulk_mail: text.nullish(),
			bulk_sms: text.nullish(),
			bindex: text.nullish(),
			profile_image: z.unknown().nullish(),
			title: text.nullish(),
			inbox_id: value.nullish(),
			send_field: text.nullish(),
			channel_id: value.nullish(),
			status: text.nullish(),
			conversation_last_message_id: value.nullish(),
			time_to_response: text.nullish(),
			time_to_close: text.nullish(),
			time_closed_log: text.nullish(),
			sla_warning: text.nullish(),
			is_spam: text.nullish(),
			contact_id: value.nullish(),
			time_since_last_inbound: text.nullish(),
			time_since_last_outbound: text.nullish(),
			channel_type: z.unknown().nullish(),
			last_inbound_message: text.nullish(),
			last_outbound_message: text.nullish(),
			last_inbound_date: text.nullish(),
			last_outbound_date: text.nullish(),
			last_outbound_user: text.nullish(),
			last_message: text.nullish(),
			last_message_direction: text.nullish(),
			unique_id: value.nullish(),
			updateSequence: text.nullish(),
			updateCampaign: text.nullish(),
			is_read: numeric.nullish(),
			last_read: numeric.nullish(),
			draft: text.nullish(),
		}),
	),
	'conversations.get': z.looseObject({
		id: value.nullish(),
		owner: text.nullish(),
		date: text.nullish(),
		dla: text.nullish(),
		dlm: text.nullish(),
		system_source: text.nullish(),
		source_location: z.unknown().nullish(),
		ip_addy: z.unknown().nullish(),
		ip_addy_display: z.unknown().nullish(),
		import_id: value.nullish(),
		contact_cat: text.nullish(),
		bulk_mail: text.nullish(),
		bulk_sms: text.nullish(),
		bindex: text.nullish(),
		profile_image: z.unknown().nullish(),
		title: text.nullish(),
		inbox_id: value.nullish(),
		send_field: text.nullish(),
		channel_id: value.nullish(),
		status: text.nullish(),
		conversation_last_message_id: value.nullish(),
		time_to_response: text.nullish(),
		time_to_close: text.nullish(),
		time_closed_log: text.nullish(),
		sla_warning: text.nullish(),
		is_spam: text.nullish(),
		contact_id: value.nullish(),
		time_since_last_inbound: text.nullish(),
		time_since_last_outbound: text.nullish(),
		channel_type: z.unknown().nullish(),
		last_inbound_message: text.nullish(),
		last_outbound_message: text.nullish(),
		last_inbound_date: text.nullish(),
		last_outbound_date: text.nullish(),
		last_outbound_user: text.nullish(),
		last_message: text.nullish(),
		last_message_direction: text.nullish(),
		unique_id: value.nullish(),
		updateSequence: text.nullish(),
		updateCampaign: text.nullish(),
		is_read: numeric.nullish(),
		last_read: numeric.nullish(),
		draft: text.nullish(),
	}),
	'spamConversations.list': z.array(
		z.looseObject({
			id: value.nullish(),
			conversation_id: value.nullish(),
			marked_by: text.nullish(),
			marked_date: text.nullish(),
		}),
	),
	'spamConversations.get': z.looseObject({
		id: value.nullish(),
		conversation_id: value.nullish(),
		marked_by: text.nullish(),
		marked_date: text.nullish(),
	}),
	'landingPages.list': z.array(
		z.looseObject({ id: value.nullish(), name: text.nullish() }),
	),
	'landingPages.get': z.looseObject({
		id: value.nullish(),
		uri_id: z.unknown().nullish(),
		resource: text.nullish(),
		design_type: text.nullish(),
		name: text.nullish(),
		seo_settings: text.nullish(),
		rotation: text.nullish(),
		last_save: text.nullish(),
		last_auto: text.nullish(),
		autosave: text.nullish(),
		visits_0: text.nullish(),
		visits_1: text.nullish(),
		visits_2: text.nullish(),
		visits_3: text.nullish(),
		unique_visits_0: text.nullish(),
		unique_visits_1: text.nullish(),
		unique_visits_2: text.nullish(),
		unique_visits_3: text.nullish(),
		convert_0: text.nullish(),
		convert_1: text.nullish(),
		convert_2: text.nullish(),
		convert_3: text.nullish(),
		unique_convert_0: text.nullish(),
		unique_convert_1: text.nullish(),
		unique_convert_2: text.nullish(),
		unique_convert_3: text.nullish(),
		platform: text.nullish(),
		domain: z.unknown().nullish(),
		ssl_enabled: text.nullish(),
		date: text.nullish(),
		dlm: text.nullish(),
	}),
	'messages.list': z.array(
		z.looseObject({
			id: value.nullish(),
			alias: text.nullish(),
			type: text.nullish(),
		}),
	),
	'messages.get': z.looseObject({
		id: value.nullish(),
		alias: text.nullish(),
		type: text.nullish(),
		last_save: text.nullish(),
		last_auto: text.nullish(),
		autosave: text.nullish(),
		date: text.nullish(),
		mcsent: text.nullish(),
		mcopened: text.nullish(),
		mcclicked: text.nullish(),
		mcabuse: text.nullish(),
		mcunsub: text.nullish(),
		spam_score: text.nullish(),
		subject: text.nullish(),
		object_type_id: value.nullish(),
		dlm: text.nullish(),
		owner: text.nullish(),
		topic: text.nullish(),
		due_date: text.nullish(),
		task_data: text.nullish(),
		task_notification: text.nullish(),
		task_form: text.nullish(),
		task_owner: text.nullish(),
		task_notification_checkbox: text.nullish(),
	}),
	'offers.list': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			public: text.nullish(),
			data: text.nullish(),
		}),
	),
	'offers.get': z.looseObject({
		data: text.nullish(),
		name: text.nullish(),
		public: numeric.nullish(),
		id: value.nullish(),
		owner: text.nullish(),
	}),
	'openOrders.list': z.array(
		z.looseObject({
			id: value.nullish(),
			hidden: text.nullish(),
			type: text.nullish(),
			contact_id: value.nullish(),
			product_id: value.nullish(),
			order_id: value.nullish(),
			gateway_id: value.nullish(),
			invoice_id: value.nullish(),
			quantity: text.nullish(),
			billing_status: text.nullish(),
			final_trial_date: text.nullish(),
			cancellation_date: text.nullish(),
			date: text.nullish(),
			payment_next_date: text.nullish(),
			orig_month_date: text.nullish(),
			payment_due_amount: z.unknown().nullish(),
			payment_amount: text.nullish(),
			trial_amount: text.nullish(),
			payment_made: text.nullish(),
			payment_remaining: text.nullish(),
			payment_total: text.nullish(),
			unit: text.nullish(),
			count: text.nullish(),
			oprid: text.nullish(),
			length_of_sub: text.nullish(),
			total_price: text.nullish(),
			payment_remaning: text.nullish(),
			'product_id//name': text.nullish(),
		}),
	),
	'openOrders.get': z.looseObject({
		id: value.nullish(),
		hidden: text.nullish(),
		type: text.nullish(),
		contact_id: value.nullish(),
		product_id: value.nullish(),
		order_id: value.nullish(),
		gateway_id: value.nullish(),
		invoice_id: value.nullish(),
		quantity: text.nullish(),
		billing_status: text.nullish(),
		final_trial_date: text.nullish(),
		cancellation_date: text.nullish(),
		date: text.nullish(),
		payment_next_date: text.nullish(),
		orig_month_date: text.nullish(),
		payment_due_amount: z.unknown().nullish(),
		payment_amount: text.nullish(),
		trial_amount: text.nullish(),
		payment_made: text.nullish(),
		payment_remaining: text.nullish(),
		payment_total: text.nullish(),
		unit: text.nullish(),
		count: text.nullish(),
		oprid: text.nullish(),
		length_of_sub: text.nullish(),
		total_price: text.nullish(),
		payment_remaning: text.nullish(),
		'product_id//name': text.nullish(),
	}),
	'orders.list': z.array(
		z.looseObject({
			id: value.nullish(),
			contact_id: value.nullish(),
			offer_id: value.nullish(),
			affiliate: text.nullish(),
			cc_id: value.nullish(),
			name: text.nullish(),
			payment_next_date: text.nullish(),
			orig_month_date: text.nullish(),
			unit: text.nullish(),
			count: text.nullish(),
			gateway_id: value.nullish(),
			shipping_address: text.nullish(),
			shipping_city: text.nullish(),
			shipping_state: text.nullish(),
			shipping_zip: text.nullish(),
			shipping_country: text.nullish(),
			shipping_last_charge: text.nullish(),
			shipping_service: z.unknown().nullish(),
			status: text.nullish(),
			hidden: text.nullish(),
			dlm: text.nullish(),
			order_form_json: text.nullish(),
			cancellation_date: text.nullish(),
			next_sub: text.nullish(),
			tax: text.nullish(),
			shipping: text.nullish(),
			next_charge: text.nullish(),
			transactions: text.nullish(),
			transactions_remaining: text.nullish(),
			charged: text.nullish(),
		}),
	),
	'orders.get': z.looseObject({
		id: value.nullish(),
		contact_id: value.nullish(),
		offer_id: value.nullish(),
		affiliate: text.nullish(),
		cc_id: value.nullish(),
		name: text.nullish(),
		payment_next_date: text.nullish(),
		orig_month_date: text.nullish(),
		unit: text.nullish(),
		count: text.nullish(),
		gateway_id: value.nullish(),
		shipping_address: text.nullish(),
		shipping_city: text.nullish(),
		shipping_state: text.nullish(),
		shipping_zip: text.nullish(),
		shipping_country: text.nullish(),
		shipping_last_charge: text.nullish(),
		shipping_service: z.unknown().nullish(),
		status: text.nullish(),
		hidden: text.nullish(),
		dlm: text.nullish(),
		order_form_json: text.nullish(),
		cancellation_date: text.nullish(),
		next_sub: text.nullish(),
		tax: text.nullish(),
		shipping: text.nullish(),
		next_charge: text.nullish(),
		transactions: text.nullish(),
		transactions_remaining: text.nullish(),
		charged: text.nullish(),
	}),
	'products.list': z.array(
		z.looseObject({
			id: value.nullish(),
			price: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			date: text.nullish(),
			dlm: text.nullish(),
			external_id: z.unknown().nullish(),
			product_group: z.unknown().nullish(),
			sku: z.unknown().nullish(),
			taxable: z.unknown().nullish(),
			deleted: text.nullish(),
			total_income: text.nullish(),
			total_purchases: text.nullish(),
		}),
	),
	'products.get': z.looseObject({
		id: value.nullish(),
		price: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		date: text.nullish(),
		dlm: text.nullish(),
		external_id: z.unknown().nullish(),
		product_group: z.unknown().nullish(),
		sku: z.unknown().nullish(),
		taxable: z.unknown().nullish(),
		deleted: text.nullish(),
		total_income: z.unknown().nullish(),
		total_purchases: z.unknown().nullish(),
	}),
	'purchaseLogs.list': z.array(
		z.looseObject({
			id: value.nullish(),
			purchase_id: value.nullish(),
			date: text.nullish(),
			author: text.nullish(),
			details: text.nullish(),
			status: text.nullish(),
		}),
	),
	'purchaseLogs.get': z.looseObject({
		id: value.nullish(),
		purchase_id: value.nullish(),
		date: text.nullish(),
		author: text.nullish(),
		details: text.nullish(),
		status: text.nullish(),
	}),
	'purchases.list': z.array(
		z.looseObject({
			id: value.nullish(),
			contact_id: value.nullish(),
			affiliate_id: value.nullish(),
			product_id: value.nullish(),
			owner: text.nullish(),
			package_id: value.nullish(),
			invoice_id: value.nullish(),
			subscription_id: value.nullish(),
			order_id: value.nullish(),
			oprid: text.nullish(),
			sku: z.unknown().nullish(),
			description: text.nullish(),
			history: text.nullish(),
			date: text.nullish(),
			dlm: text.nullish(),
			price: text.nullish(),
			name: text.nullish(),
			quantity: text.nullish(),
			coupon_id: value.nullish(),
			coupon_code_id: value.nullish(),
			discount: text.nullish(),
			type: text.nullish(),
			status: text.nullish(),
			level1: text.nullish(),
			level2: text.nullish(),
			total_price: text.nullish(),
			affiliate: z.unknown().nullish(),
			coupon_name: z.unknown().nullish(),
			coupon_code: z.unknown().nullish(),
		}),
	),
	'purchases.get': z.looseObject({
		id: value.nullish(),
		contact_id: value.nullish(),
		affiliate_id: value.nullish(),
		product_id: value.nullish(),
		owner: text.nullish(),
		package_id: value.nullish(),
		invoice_id: value.nullish(),
		subscription_id: value.nullish(),
		order_id: value.nullish(),
		oprid: text.nullish(),
		sku: z.unknown().nullish(),
		description: text.nullish(),
		history: text.nullish(),
		date: text.nullish(),
		dlm: text.nullish(),
		price: text.nullish(),
		name: text.nullish(),
		quantity: text.nullish(),
		coupon_id: value.nullish(),
		coupon_code_id: value.nullish(),
		discount: text.nullish(),
		type: text.nullish(),
		status: text.nullish(),
		level1: text.nullish(),
		level2: text.nullish(),
		total_price: text.nullish(),
		affiliate: z.unknown().nullish(),
		coupon_name: z.unknown().nullish(),
		coupon_code: z.unknown().nullish(),
	}),
	'rules.list': z.array(
		z.looseObject({
			events: text.nullish(),
			object_type_id: value.nullish(),
			name: text.nullish(),
			id: value.nullish(),
		}),
	),
	'rules.get': z.looseObject({
		id: value.nullish(),
		drip_id: z.unknown().nullish(),
		events: text.nullish(),
		conditions: text.nullish(),
		actions: text.nullish(),
		name: text.nullish(),
		pause: text.nullish(),
		last_action: text.nullish(),
		object_type_id: value.nullish(),
		date: text.nullish(),
		dlm: text.nullish(),
	}),
	'sites.list': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			domain: text.nullish(),
			total_members: text.nullish(),
			active: text.nullish(),
		}),
	),
	'sites.get': z.looseObject({
		id: value.nullish(),
		name: text.nullish(),
		domain: text.nullish(),
		description: text.nullish(),
		total_members: text.nullish(),
		active: text.nullish(),
		suspended: text.nullish(),
		disabled: text.nullish(),
		total_logins: text.nullish(),
		date: text.nullish(),
		dlm: text.nullish(),
	}),
	'siteMembers.list': z.array(
		z.looseObject({
			id: value.nullish(),
			contact_id: value.nullish(),
			site_id: value.nullish(),
			status: text.nullish(),
			username: text.nullish(),
			site_name: text.nullish(),
			contact_name: text.nullish(),
		}),
	),
	'siteMembers.get': z.looseObject({
		id: value.nullish(),
		contact_id: value.nullish(),
		site_id: value.nullish(),
		status: text.nullish(),
		username: text.nullish(),
		last_login: text.nullish(),
		total_logins: text.nullish(),
		site_name: text.nullish(),
		contact_name: text.nullish(),
		date: text.nullish(),
		dlm: text.nullish(),
	}),
	'transactions.list': z.array(
		z.looseObject({
			id: value.nullish(),
			contact_id: value.nullish(),
			total: text.nullish(),
			date: numeric.nullish(),
			status: numeric.nullish(),
		}),
	),
	'transactions.get': z.looseObject({
		id: value.nullish(),
		hidden: text.nullish(),
		status: numeric.nullish(),
		contact_id: value.nullish(),
		order_id: value.nullish(),
		form_id: value.nullish(),
		lp_id: z.unknown().nullish(),
		cc_id: value.nullish(),
		gateway_id: value.nullish(),
		date: text.nullish(),
		template_id: value.nullish(),
		subtotal: text.nullish(),
		tax: text.nullish(),
		shipping: text.nullish(),
		total: text.nullish(),
		zip: text.nullish(),
		city: z.unknown().nullish(),
		state: z.unknown().nullish(),
		county: z.unknown().nullish(),
		tax_city: text.nullish(),
		tax_state: text.nullish(),
		tax_county: text.nullish(),
		external_order_id: value.nullish(),
		oprid: text.nullish(),
		offer_data: text.nullish(),
		last_recharge_date: text.nullish(),
		recharge_attempts: text.nullish(),
		recharge: z.unknown().nullish(),
		contact_name: text.nullish(),
	}),
	'tags.list': z.array(
		z.looseObject({
			tag_id: value.nullish(),
			tag_name: text.nullish(),
			object_type_id: value.nullish(),
		}),
	),
	'tags.get': z.looseObject({
		tag_id: value.nullish(),
		tag_name: text.nullish(),
		object_type_id: value.nullish(),
	}),
	'tagSubscribers.list': z.array(
		z.looseObject({
			id: value.nullish(),
			object_id: value.nullish(),
			tag_id: value.nullish(),
		}),
	),
	'tagSubscribers.get': z.looseObject({
		id: value.nullish(),
		object_id: value.nullish(),
		tag_id: value.nullish(),
	}),
	'tasks.list': z.array(
		z.looseObject({
			id: value.nullish(),
			subject: text.nullish(),
			date_due: text.nullish(),
			owner: text.nullish(),
		}),
	),
	'tasks.get': z.looseObject({
		id: value.nullish(),
		owner: text.nullish(),
		drip_id: value.nullish(),
		contact_id: value.nullish(),
		step_num: text.nullish(),
		subject: text.nullish(),
		date_assigned: text.nullish(),
		date_due: text.nullish(),
		date_complete: z.unknown().nullish(),
		status: text.nullish(),
		type: text.nullish(),
		details: text.nullish(),
		hidden: text.nullish(),
		call_outcome_id: value.nullish(),
		item_id: value.nullish(),
		notifications: text.nullish(),
		rules: z.unknown().nullish(),
		object_type_id: value.nullish(),
		object_name: text.nullish(),
	}),
	'webhooks.list': z.array(
		z.looseObject({
			id: value.nullish(),
			event: text.nullish(),
			url: text.nullish(),
		}),
	),
	'webhooks.get': z.looseObject({
		id: value.nullish(),
		event: text.nullish(),
		data: text.nullish(),
		url: text.nullish(),
		last_hook: numeric.nullish(),
		last_code: numeric.nullish(),
		last_payload: text.nullish(),
	}),
	'webhookLogs.list': z.array(
		z.looseObject({
			id: value.nullish(),
			date: text.nullish(),
			request: text.nullish(),
			response_code: text.nullish(),
			response_data: text.nullish(),
			name: text.nullish(),
			origin_object: text.nullish(),
			webhook_type: text.nullish(),
			webhook_id: z.unknown().nullish(),
		}),
	),
	'webhookLogs.get': z.looseObject({
		id: value.nullish(),
		date: text.nullish(),
		request: text.nullish(),
		response_code: text.nullish(),
		response_data: text.nullish(),
		name: text.nullish(),
		origin_object: text.nullish(),
		webhook_type: text.nullish(),
		webhook_id: z.unknown().nullish(),
	}),
	'contacts.create': z.union([
		z.looseObject({
			firstname: text.nullish(),
			lastname: text.nullish(),
			email: text.nullish(),
			id: value.nullish(),
			owner: text.nullish(),
			address: z.unknown().nullish(),
			city: z.unknown().nullish(),
			state: z.unknown().nullish(),
			zip: z.unknown().nullish(),
			birthday: z.unknown().nullish(),
			date: text.nullish(),
			status: z.unknown().nullish(),
			priority: text.nullish(),
			home_phone: z.unknown().nullish(),
			sms_number: z.unknown().nullish(),
			dla: text.nullish(),
			contact_cat: text.nullish(),
			bulk_mail: text.nullish(),
			bulk_sms: text.nullish(),
			office_phone: z.unknown().nullish(),
			fax: z.unknown().nullish(),
			dlm: text.nullish(),
			company: z.unknown().nullish(),
			address2: z.unknown().nullish(),
			title: z.unknown().nullish(),
			website: z.unknown().nullish(),
			country: z.unknown().nullish(),
			system_source: text.nullish(),
			source_location: z.unknown().nullish(),
			import_id: value.nullish(),
			ip_addy: z.unknown().nullish(),
			ip_addy_display: z.unknown().nullish(),
			freferrer: text.nullish(),
			lreferrer: text.nullish(),
			n_lead_source: text.nullish(),
			n_content: text.nullish(),
			n_term: text.nullish(),
			n_media: text.nullish(),
			n_medium: text.nullish(),
			n_campaign: text.nullish(),
			l_lead_source: text.nullish(),
			l_content: text.nullish(),
			l_term: text.nullish(),
			l_medium: text.nullish(),
			l_campaign: text.nullish(),
			referral_page: z.unknown().nullish(),
			aff_sales: text.nullish(),
			aff_amount: text.nullish(),
			program_id: value.nullish(),
			aff_paypal: z.unknown().nullish(),
			fb_gender: z.unknown().nullish(),
			mrcAmount: text.nullish(),
			mrcUnpaid: text.nullish(),
			mriInvoiceNum: text.nullish(),
			mriInvoiceTotal: text.nullish(),
			ccType: text.nullish(),
			ccExpirationMonth: text.nullish(),
			ccExpirationYear: text.nullish(),
			ccExpirationDate: text.nullish(),
			ccNumber: z.unknown().nullish(),
			mrcResult: text.nullish(),
			last_inbound_sms: z.unknown().nullish(),
			timezone: z.unknown().nullish(),
			time_since_dla: text.nullish(),
			spent: z.unknown().nullish(),
			num_purchased: z.unknown().nullish(),
			updateSequence: text.nullish(),
			grade: text.nullish(),
			unique_id: value.nullish(),
		}),
		Done,
	]),
	'contacts.update': z.looseObject({
		attrs: z.looseObject({ id: value.nullish() }).nullish(),
		id: value.nullish(),
	}),
	'contacts.saveOrUpdate': z.union([
		z.looseObject({
			firstname: text.nullish(),
			id: value.nullish(),
			owner: text.nullish(),
			lastname: text.nullish(),
			email: text.nullish(),
			address: z.unknown().nullish(),
			city: z.unknown().nullish(),
			state: z.unknown().nullish(),
			zip: z.unknown().nullish(),
			birthday: z.unknown().nullish(),
			date: text.nullish(),
			priority: text.nullish(),
			status: z.unknown().nullish(),
			home_phone: z.unknown().nullish(),
			sms_number: z.unknown().nullish(),
			dla: text.nullish(),
			contact_cat: text.nullish(),
			bulk_mail: text.nullish(),
			bulk_sms: text.nullish(),
			office_phone: z.unknown().nullish(),
			fax: z.unknown().nullish(),
			dlm: text.nullish(),
			company: z.unknown().nullish(),
			address2: z.unknown().nullish(),
			title: z.unknown().nullish(),
			website: z.unknown().nullish(),
			country: z.unknown().nullish(),
			system_source: text.nullish(),
			source_location: z.unknown().nullish(),
			import_id: value.nullish(),
			ip_addy: z.unknown().nullish(),
			ip_addy_display: z.unknown().nullish(),
			freferrer: text.nullish(),
			lreferrer: text.nullish(),
			n_lead_source: text.nullish(),
			n_content: text.nullish(),
			n_term: text.nullish(),
			n_media: text.nullish(),
			n_medium: text.nullish(),
			n_campaign: text.nullish(),
			l_lead_source: text.nullish(),
			l_content: text.nullish(),
			l_term: text.nullish(),
			l_medium: text.nullish(),
			l_campaign: text.nullish(),
			referral_page: z.unknown().nullish(),
			aff_sales: text.nullish(),
			aff_amount: text.nullish(),
			program_id: value.nullish(),
			aff_paypal: z.unknown().nullish(),
			fb_gender: z.unknown().nullish(),
			mrcAmount: text.nullish(),
			mrcUnpaid: text.nullish(),
			mriInvoiceNum: text.nullish(),
			mriInvoiceTotal: text.nullish(),
			ccType: text.nullish(),
			ccExpirationMonth: text.nullish(),
			ccExpirationYear: text.nullish(),
			ccExpirationDate: text.nullish(),
			ccNumber: z.unknown().nullish(),
			mrcResult: text.nullish(),
			last_inbound_sms: z.unknown().nullish(),
			timezone: z.unknown().nullish(),
			time_since_dla: text.nullish(),
			spent: z.unknown().nullish(),
			num_purchased: z.unknown().nullish(),
			updateSequence: text.nullish(),
			grade: text.nullish(),
			unique_id: value.nullish(),
		}),
		Done,
	]),
	'contacts.setConsent': z.looseObject({
		attrs: z.looseObject({ id: value.nullish() }).nullish(),
		id: value.nullish(),
	}),
	'contacts.delete': Done,
	'contacts.deleteMany': Done,
	'calendarEvents.create': z.union([
		z.looseObject({
			objectID: value.nullish(),
			title: text.nullish(),
			start_time: numeric.nullish(),
			duration: numeric.nullish(),
			location: text.nullish(),
			description: text.nullish(),
			repeat_every_frequency: numeric.nullish(),
			repeat_end_type: numeric.nullish(),
			repeat_end_modifier: numeric.nullish(),
			is_recurring: numeric.nullish(),
			staff_id: value.nullish(),
			guestInfo: z
				.union([
					z.looseObject({
						guestList: z
							.array(
								z.looseObject({
									id: value.nullish(),
									fieldUpdates: z
										.union([z.looseObject({ status: numeric.nullish() }), none])
										.nullish(),
								}),
							)
							.nullish(),
					}),
					none,
				])
				.nullish(),
			timezone: text.nullish(),
			repeat_on_days: text.nullish(),
			repeat_end_date: text.nullish(),
			end_time: numeric.nullish(),
			status: numeric.nullish(),
			repeat_every_count: numeric.nullish(),
			is_multi_day: numeric.nullish(),
			repeat_rule_string_rfc5545: text.nullish(),
			computed_end_date: numeric.nullish(),
			id: value.nullish(),
			calendar_read_only: numeric.nullish(),
			is_remote: numeric.nullish(),
			calendar_access_role: text.nullish(),
		}),
		Done,
	]),
	'calendarEvents.update': z.union([
		z.looseObject({
			id: value.nullish(),
			recurrence_timestamp: text.nullish(),
			location: text.nullish(),
			title: text.nullish(),
			start_time: numeric.nullish(),
			end_time: numeric.nullish(),
			description: text.nullish(),
			duration: text.nullish(),
			status: text.nullish(),
			repeat_every_count: text.nullish(),
			repeat_every_frequency: text.nullish(),
			repeat_monthly_modifier: text.nullish(),
			repeat_on_days: text.nullish(),
			repeat_end_type: text.nullish(),
			repeat_end_date: text.nullish(),
			repeat_end_modifier: text.nullish(),
			computed_end_date: text.nullish(),
			is_recurring: text.nullish(),
			is_repeat_custom: text.nullish(),
			is_all_day: text.nullish(),
			staff_id: value.nullish(),
			type_id: value.nullish(),
			event_template: text.nullish(),
			calendar_id: value.nullish(),
			repeat_rule_string_rfc5545: text.nullish(),
			visibility: text.nullish(),
			notifications: text.nullish(),
			remote_id: value.nullish(),
			remote_parent_id: value.nullish(),
			dla: text.nullish(),
			dlm: text.nullish(),
			remote_start_timezone: text.nullish(),
			remote_end_timezone: text.nullish(),
			repeat: text.nullish(),
			calendar_read_only: numeric.nullish(),
			is_remote: numeric.nullish(),
			calendar_access_role: text.nullish(),
			objectID: value.nullish(),
			edit_scope: numeric.nullish(),
			guest_ids: z
				.union([
					z.looseObject({
						remove: z
							.union([z.looseObject({ '0_1': text.nullish() }), none])
							.nullish(),
						all: z.array(z.unknown()).nullish(),
					}),
					none,
				])
				.nullish(),
			timezone: text.nullish(),
			is_multi_day: numeric.nullish(),
		}),
		Done,
	]),
	'calendarEvents.setGuestStatus': z.union([
		z.looseObject({
			guest_id: value.nullish(),
			event_ids: z.array(value).nullish(),
			status: text.nullish(),
		}),
		Done,
	]),
	'calendarEvents.removeGuest': z.union([
		z.looseObject({
			guest_id: value.nullish(),
			event_ids: z.array(value).nullish(),
		}),
		Done,
	]),
	'calendarEvents.delete': z.union([
		z.looseObject({
			id: value.nullish(),
			notify_event_guests: flag.nullish(),
			isMultipleEvents: flag.nullish(),
		}),
		Done,
	]),
	'calendarEvents.listGuests': z.array(
		z.looseObject({
			id: value.nullish(),
			guest_id: value.nullish(),
			owner: text.nullish(),
			name: text.nullish(),
			firstname: text.nullish(),
			lastname: text.nullish(),
			email: text.nullish(),
			sms_number: z.unknown().nullish(),
			bulk_mail: text.nullish(),
			bulk_sms: text.nullish(),
			object_type_id: value.nullish(),
			object_id: value.nullish(),
			contact_id: value.nullish(),
			staff_id: value.nullish(),
			event_id: value.nullish(),
			event_recurrence_ts: text.nullish(),
			recurrence_flag: text.nullish(),
			external_id: value.nullish(),
			gcal_email: text.nullish(),
			date: text.nullish(),
			dlm: text.nullish(),
			deleted: text.nullish(),
			status: text.nullish(),
		}),
	),
	'calendarEvents.listPotentialGuests': z.array(
		z.looseObject({
			type: text.nullish(),
			value: text.nullish(),
			label: text.nullish(),
		}),
	),
	'calendarTemplates.create': z.union([
		z.looseObject({
			name: text.nullish(),
			title: text.nullish(),
			location: text.nullish(),
			staff_id: value.nullish(),
			type_id: value.nullish(),
			notifications: text.nullish(),
			description: text.nullish(),
			id: value.nullish(),
			date: text.nullish(),
			dlm: text.nullish(),
			deleted: text.nullish(),
		}),
		Done,
	]),
	'calendarTemplates.update': z.looseObject({
		attrs: z.looseObject({ id: value.nullish() }).nullish(),
		id: value.nullish(),
	}),
	'calendarTemplates.delete': Done,
	'calendarEventTypes.create': z.union([
		z.looseObject({
			name: text.nullish(),
			id: value.nullish(),
			deleted: text.nullish(),
		}),
		Done,
	]),
	'calendarEventTypes.delete': Done,
	'creditCards.setDefault': z.union([
		z.looseObject({ id: value.nullish(), status: numeric.nullish() }),
		Done,
	]),
	'forms.getHtml': z.string(),
	'forms.listBlocks': z.union([
		z.record(z.string(), z.unknown()),
		z.array(z.unknown()),
	]),
	'forms.listBlocksByName': z.looseObject({
		block_ids: z.array(value).nullish(),
	}),
	'forms.save': z.union([
		z.looseObject({
			form_id: value.nullish(),
			name: text.nullish(),
			object_type_id: value.nullish(),
			uid: text.nullish(),
			submit_url: text.nullish(),
			fields: z
				.array(
					z.looseObject({
						name: text.nullish(),
						input_name: text.nullish(),
						required: flag.nullish(),
					}),
				)
				.nullish(),
		}),
		Done,
	]),
	'landingPages.getHostedUrl': z.string(),
	'groups.delete': Done,
	'inboxes.create': z.union([
		z.looseObject({
			name: text.nullish(),
			default_assignee: text.nullish(),
			id: value.nullish(),
			is_default: text.nullish(),
			date: text.nullish(),
			dlm: text.nullish(),
		}),
		Done,
	]),
	'inboxes.update': z.looseObject({
		attrs: z.looseObject({ id: value.nullish() }).nullish(),
		id: value.nullish(),
	}),
	'inboxes.delete': Done,
	'inboxes.deleteMany': Done,
	'channels.create': z.union([
		z.looseObject({
			name: text.nullish(),
			channel_type: text.nullish(),
			sms_number: text.nullish(),
			default_routing: text.nullish(),
			id: value.nullish(),
			date: numeric.nullish(),
			dlm: numeric.nullish(),
		}),
		Done,
	]),
	'channels.update': z.looseObject({
		attrs: z.looseObject({ id: value.nullish() }).nullish(),
		id: value.nullish(),
	}),
	'channels.delete': Done,
	'channels.deleteMany': Done,
	'conversations.create': z.union([
		z.looseObject({
			contact_id: value.nullish(),
			channel_id: value.nullish(),
			send_field: text.nullish(),
			inbox_id: value.nullish(),
			id: value.nullish(),
			owner: text.nullish(),
			date: text.nullish(),
			dla: text.nullish(),
			dlm: text.nullish(),
			system_source: text.nullish(),
			source_location: z.unknown().nullish(),
			ip_addy: z.unknown().nullish(),
			ip_addy_display: z.unknown().nullish(),
			import_id: value.nullish(),
			contact_cat: text.nullish(),
			bulk_mail: text.nullish(),
			bulk_sms: text.nullish(),
			bindex: text.nullish(),
			profile_image: z.unknown().nullish(),
			title: text.nullish(),
			status: text.nullish(),
			conversation_last_message_id: value.nullish(),
			time_to_response: text.nullish(),
			time_to_close: text.nullish(),
			time_closed_log: text.nullish(),
			sla_warning: text.nullish(),
			is_spam: text.nullish(),
			conversation_id: z.unknown().nullish(),
			last_inbound_message: z.unknown().nullish(),
			last_outbound_message: z.unknown().nullish(),
			last_inbound_date: z.unknown().nullish(),
			last_outbound_date: z.unknown().nullish(),
			last_message_direction: z.unknown().nullish(),
			last_outbound_user: z.unknown().nullish(),
			last_message: z.unknown().nullish(),
			is_read: z.unknown().nullish(),
			last_read: z.unknown().nullish(),
			draft: z.unknown().nullish(),
			updateSequence: text.nullish(),
			updateCampaign: text.nullish(),
			unique_id: value.nullish(),
		}),
		Done,
	]),
	'conversations.listMessages': z.looseObject({
		id: value.nullish(),
		date: text.nullish(),
		max_date: text.nullish(),
		hasNext: flag.nullish(),
		hasPrev: flag.nullish(),
		messages: z
			.array(
				z.looseObject({
					id: value.nullish(),
					user_id: value.nullish(),
					contact_id: value.nullish(),
					item_id: value.nullish(),
					merge_data: text.nullish(),
					vtype: text.nullish(),
					status: text.nullish(),
					type: text.nullish(),
					date: text.nullish(),
					uid: text.nullish(),
					object_type_id: value.nullish(),
					topic: text.nullish(),
					resource: text.nullish(),
				}),
			)
			.nullish(),
		count: numeric.nullish(),
	}),
	'conversations.getCounts': z.looseObject({
		all_open: text.nullish(),
		all_closed: text.nullish(),
		all_spam: text.nullish(),
		all_mine: text.nullish(),
		my_open: text.nullish(),
		my_closed: text.nullish(),
		my_spam: text.nullish(),
		unassigned: text.nullish(),
		my_unread: text.nullish(),
		all_unread: text.nullish(),
		all: text.nullish(),
	}),
	'conversations.open': Done,
	'conversations.close': Done,
	'conversations.markRead': z.union([
		z.looseObject({
			conversation_id: value.nullish(),
			user_id: value.nullish(),
			is_read: numeric.nullish(),
			last_read: numeric.nullish(),
			id: value.nullish(),
		}),
		Done,
	]),
	'conversations.markUnread': z.union([
		z.looseObject({
			conversation_id: value.nullish(),
			user_id: value.nullish(),
			is_read: numeric.nullish(),
			last_read: numeric.nullish(),
			id: value.nullish(),
		}),
		Done,
	]),
	'conversations.markSpam': Done,
	'conversations.unmarkSpam': Done,
	'conversations.delete': Done,
	'conversations.deleteMany': Done,
	'conversations.saveDraft': z.union([
		z.looseObject({
			status: text.nullish(),
			conversation_id: value.nullish(),
			channel: text.nullish(),
			recipient: z
				.union([
					z.looseObject({
						contact_id: value.nullish(),
						name: text.nullish(),
						address: text.nullish(),
					}),
					none,
				])
				.nullish(),
			draft_version: text.nullish(),
			review_token: text.nullish(),
			subject: text.nullish(),
			body: text.nullish(),
			cc: z.array(z.unknown()).nullish(),
			attachment_count: numeric.nullish(),
		}),
		Done,
	]),
	'conversations.send': z.union([
		z.looseObject({
			status: text.nullish(),
			conversation_id: value.nullish(),
			temp_uid: text.nullish(),
			channel: text.nullish(),
			recipient: z
				.union([
					z.looseObject({
						contact_id: value.nullish(),
						name: text.nullish(),
						address: text.nullish(),
					}),
					none,
				])
				.nullish(),
			subject: text.nullish(),
			body: text.nullish(),
			cc: z.array(z.unknown()).nullish(),
			attachment_count: numeric.nullish(),
		}),
		Done,
	]),
	'spamConversations.restore': Done,
	'messages.create': z.union([
		z.looseObject({ id: value.nullish(), date: text.nullish() }),
		Done,
	]),
	'messages.update': z.union([
		z.looseObject({ id: value.nullish(), date: text.nullish() }),
		Done,
	]),
	'messages.send': Done,
	'offers.create': z.union([
		z.looseObject({
			data: text.nullish(),
			name: text.nullish(),
			public: numeric.nullish(),
			id: value.nullish(),
		}),
		Done,
	]),
	'offers.update': z.looseObject({
		attrs: z.looseObject({ id: value.nullish() }).nullish(),
		id: value.nullish(),
	}),
	'products.create': z.union([
		z.looseObject({
			name: text.nullish(),
			price: text.nullish(),
			id: value.nullish(),
			description: text.nullish(),
			date: text.nullish(),
			dlm: text.nullish(),
			external_id: z.unknown().nullish(),
			product_group: z.unknown().nullish(),
			sku: z.unknown().nullish(),
			taxable: z.unknown().nullish(),
			deleted: text.nullish(),
			total_income: z.unknown().nullish(),
			total_purchases: z.unknown().nullish(),
		}),
		Done,
	]),
	'products.update': z.looseObject({
		attrs: z.looseObject({ id: value.nullish() }).nullish(),
		id: value.nullish(),
	}),
	'products.delete': Done,
	'products.deleteMany': Done,
	'orders.delete': Done,
	'orders.deleteMany': Done,
	'rules.create': z.union([
		z.looseObject({
			name: text.nullish(),
			events: text.nullish(),
			actions: text.nullish(),
			object_type_id: value.nullish(),
			id: value.nullish(),
			drip_id: z.unknown().nullish(),
			conditions: text.nullish(),
			pause: text.nullish(),
			last_action: text.nullish(),
			date: text.nullish(),
			dlm: text.nullish(),
		}),
		Done,
	]),
	'rules.update': z.looseObject({
		attrs: z.looseObject({ id: value.nullish() }).nullish(),
		id: value.nullish(),
	}),
	'rules.delete': Done,
	'rules.deleteMany': Done,
	'tags.create': z.union([
		z.looseObject({
			tag_name: text.nullish(),
			object_type_id: value.nullish(),
			tag_id: value.nullish(),
		}),
		Done,
	]),
	'tags.rename': z.looseObject({
		attrs: z.looseObject({ id: value.nullish() }).nullish(),
		id: value.nullish(),
	}),
	'tags.delete': Done,
	'tags.deleteMany': Done,
	'tasks.update': z.looseObject({
		attrs: z.looseObject({ id: value.nullish() }).nullish(),
		id: value.nullish(),
	}),
	'tasks.assign': Done,
	'tasks.cancel': Done,
	'tasks.complete': Done,
	'tasks.reschedule': Done,
	'webhooks.subscribe': z.union([
		z.looseObject({
			url: text.nullish(),
			event: text.nullish(),
			id: value.nullish(),
			owner: text.nullish(),
		}),
		Done,
	]),
	'webhooks.unsubscribe': Done,
	'transactions.charge': z.union([
		z.looseObject({
			result_code: numeric.nullish(),
			transaction_id: value.nullish(),
			external_txn: text.nullish(),
			message: text.nullish(),
			invoice_id: value.nullish(),
		}),
		Done,
	]),
	'transactions.log': z.union([
		z.looseObject({ invoice_id: value.nullish() }),
		Done,
	]),
	'transactions.createInvoice': z.union([
		z.looseObject({ invoice_id: value.nullish() }),
		Done,
	]),
	'transactions.payInvoice': z.union([
		z.looseObject({ invoice_id: value.nullish() }),
		Done,
	]),
	'transactions.refund': Done,
	'transactions.rerun': Done,
	'transactions.rerunCommissions': Done,
	'transactions.resendInvoice': Done,
	'transactions.void': Done,
	'transactions.writeOff': Done,
	'transactions.sendToCollections': Done,
	'transactions.markDeclined': Done,
	'transactions.markPaid': Done,
	'transactions.listInvoicePayments': z.array(
		z.looseObject({
			payment_id: value.nullish(),
			invoice_id: value.nullish(),
			applied_amount: text.nullish(),
			total: text.nullish(),
			total_paid: text.nullish(),
			status: text.nullish(),
			type: text.nullish(),
			payment_method: text.nullish(),
			date: text.nullish(),
			contact_id: value.nullish(),
			cc_id: value.nullish(),
			gateway_id: value.nullish(),
		}),
	),
	'openOrders.getDetails': z.looseObject({
		products: z.array(z.unknown()).nullish(),
		shipping: text.nullish(),
		delay: text.nullish(),
		invoice_template: text.nullish(),
		subTotal: text.nullish(),
		grandTotal: text.nullish(),
		hasTaxes: text.nullish(),
		hasShipping: text.nullish(),
		paypalValid: text.nullish(),
		offerCoupon: text.nullish(),
		coupon: text.nullish(),
		shipping_charge_reoccurring_orders: text.nullish(),
		resorted: text.nullish(),
		name: text.nullish(),
		data: text.nullish(),
		public: text.nullish(),
		referenced: text.nullish(),
		id: value.nullish(),
		offer_id: value.nullish(),
		order_id: value.nullish(),
		payment_next_date: text.nullish(),
		status: text.nullish(),
		gateway_id: value.nullish(),
		affiliate_id: value.nullish(),
	}),
	'openOrders.update': z.union([
		z.looseObject({
			id: value.nullish(),
			contact_id: value.nullish(),
			offer_id: value.nullish(),
			affiliate: text.nullish(),
			cc_id: value.nullish(),
			name: text.nullish(),
			payment_next_date: text.nullish(),
			orig_month_date: text.nullish(),
			unit: text.nullish(),
			count: text.nullish(),
			gateway_id: value.nullish(),
			shipping_address: z.unknown().nullish(),
			shipping_city: z.unknown().nullish(),
			shipping_state: z.unknown().nullish(),
			shipping_zip: z.unknown().nullish(),
			shipping_country: z.unknown().nullish(),
			shipping_last_charge: text.nullish(),
			shipping_service: z.unknown().nullish(),
			status: text.nullish(),
			hidden: text.nullish(),
			dlm: text.nullish(),
			order_form_json: z.unknown().nullish(),
			cancellation_date: text.nullish(),
			next_sub: text.nullish(),
			tax: text.nullish(),
			shipping: text.nullish(),
			next_charge: text.nullish(),
			transactions: text.nullish(),
			transactions_remaining: text.nullish(),
			charged: text.nullish(),
		}),
		Done,
	]),
} as const;
