import { z } from 'zod';

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One path segment. encodeURIComponent handles the rest.
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) && !/[\\/\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// Below, z.json() and open records stand where the reference gives no fixed shape,
// or where the keys are the customer's own.
// A record holds the columns of the customer's own table, by field slug.
const record = z.record(z.string(), z.json());
const slug = z.string().min(1);
const filter = z.strictObject({
	operator: z.enum(['and', 'or']),
	fields: z.array(
		z.strictObject({
			field: slug,
			comparison: z
				.string()
				.min(1)
				.describe(
					'Depends on the field type: is, is_not, contains, is_empty, is_equal_to, is_greater_than, is_any_of, has_any_of, is_on_or_after and more.',
				),
			value: z
				.json()
				.optional()
				.describe(
					'For a date: {"date_mode":"exact_date","date_mode_value":"2027-02-01"}.',
				),
		}),
	),
});
const sort = z.array(
	z.strictObject({ field: slug, direction: z.enum(['asc', 'desc']) }),
);
// SmartSuite's own requests send an empty filter for all records.
const query = z.strictObject({
	filter: z.union([filter, z.strictObject({})]).optional(),
	sort: sort.optional(),
});
const limit = z
	.number()
	.int()
	.min(1)
	.max(1000)
	.optional()
	.describe('100 by default.');
const offset = z
	.number()
	.int()
	.min(0)
	.optional()
	.describe('How many to skip: add up the pages you have read.');
const page = z.looseObject({
	total: z.number(),
	offset: z.number().nullish(),
	limit: z.number().nullish(),
	items: z.array(record),
});
const field = z.strictObject({
	slug: slug.describe('For a new field, 10 letters and digits you make up.'),
	label: z.string().min(1).describe('The name people see.'),
	field_type: z
		.string()
		.regex(/^[a-z]+field$/)
		.describe(
			'Such as textfield, numberfield, datefield, singleselectfield or linkedrecordfield.',
		),
	icon: z.string().optional(),
	params: record.describe('Settings of this field type, such as choices.'),
});
// With `fields`, SmartSuite returns only those, so even the ID can be missing.
const table = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	solution: z.string().nullish(),
	structure: z
		.array(
			z.looseObject({
				slug: z.string(),
				label: z.string().nullish(),
				field_type: z.string().nullish(),
				params: record.nullish(),
			}),
		)
		.nullish(),
	primary_field: z.string().nullish(),
	permissions: record.nullish(),
});
const solution = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	permissions: record.nullish(),
	records_count: z.number().nullish(),
	last_access: z.string().nullish(),
});
const comment = z.looseObject({
	id: z.string(),
	record: z.string().nullish(),
	member: z.string().nullish(),
	message: record.nullish(),
	parent_comment: z.string().nullish(),
	assigned_to: z.string().nullish(),
	created_on: z.string().nullish(),
	followers: z.array(z.string()).nullish(),
});
const message = z.union([
	z.strictObject({ html: z.string().min(1) }),
	z.strictObject({ data: record.describe('A SmartDoc document.') }),
]);
const kinds = z
	.array(z.enum(['RECORD_CREATED', 'RECORD_UPDATED', 'RECORD_DELETED']))
	.min(1);
const scope = z
	.union([
		z.strictObject({ solution: z.strictObject({}) }),
		z.strictObject({
			applications: z.strictObject({ application_ids: z.array(slug).min(1) }),
		}),
		z.strictObject({
			application: z.strictObject({
				application_id: slug,
				field_ids: z.array(slug).min(1),
			}),
		}),
	])
	.describe(
		'{"solution":{}} for the whole solution, or some tables, or some fields of one table.',
	);
const status = z
	.union([
		z.strictObject({
			enabled: z.strictObject({
				url: z
					.url({ protocol: /^https$/ })
					.refine((v) => !v.includes('***'), 'Send the real address'),
			}),
		}),
		z.strictObject({ disabled: z.strictObject({}) }),
	])
	.optional()
	.describe(
		'Where SmartSuite pings, or {"disabled":{}} to only collect events.',
	);
const webhook = z.looseObject({
	webhook_id: z.string(),
	locator: record.nullish(),
	filter: record.nullish(),
	kinds: z.array(z.string()).nullish(),
	notification_status: record.nullish(),
	system_status: record.nullish(),
});
const hookPage = {
	page_size: z
		.string()
		.regex(/^\d+$/)
		.optional()
		.describe('Text, such as "50".'),
	page_token: z.string().optional(),
};

export const smartsuiteEndpointInputSchemas = {
	'solutions.list': z.strictObject({
		fields: z
			.array(slug)
			.min(1)
			.optional()
			.describe('Only these properties, such as id and name.'),
	}),
	'solutions.get': z.strictObject({ solutionId: segment }),
	'solutions.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			logo_icon: z.string().optional(),
			logo_color: z
				.string()
				.regex(/^#[0-9A-F]{6}$/)
				.optional()
				.describe('One of the colors of SmartSuite, such as #3A86FF.'),
		}),
	}),
	'solutions.isNameFree': z.strictObject({
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'solutions.duplicate': z.strictObject({
		body: z.strictObject({
			solution_id: slug,
			name: z.string().min(1),
			copy_records: z.boolean(),
			copy_comments: z.boolean(),
		}),
	}),
	'solutions.copyToWorkspace': z.strictObject({
		body: z.strictObject({
			solution_id: slug,
			name: z.string().min(1),
			copy_records: z.boolean(),
			copy_comments: z.boolean(),
			to_workspace: z
				.string()
				.regex(/^\w{8}$/)
				.describe('The ID of the other workspace.'),
		}),
	}),
	'tables.list': z.strictObject({
		solution: slug.optional().describe('The solution ID.'),
		fields: z
			.array(slug)
			.min(1)
			.optional()
			.describe('Only these properties, such as id, name and solution.'),
	}),
	'tables.get': z.strictObject({
		tableId: segment.describe('The table ID.'),
		fields: z.array(slug).min(1).optional(),
	}),
	'tables.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			solution: slug.describe('The solution ID.'),
			structure: z.array(field.extend({ params: record.optional() })).min(1),
		}),
	}),
	'fields.create': z.strictObject({
		tableId: segment.describe('The table ID.'),
		body: z.strictObject({ field }),
	}),
	'fields.createMany': z.strictObject({
		tableId: segment.describe('The table ID.'),
		body: z.strictObject({
			fields: z.array(field).min(1),
			set_as_visible_fields_in_reports: z
				.array(slug)
				.optional()
				.describe('IDs of views that should show them.'),
		}),
	}),
	'fields.update': z.strictObject({
		tableId: segment.describe('The table ID.'),
		set_is_migrating: z
			.literal(1)
			.optional()
			.describe(
				'Needed when the field type changes. Without it the call succeeds and changes nothing.',
			),
		body: field,
	}),
	'fields.delete': z.strictObject({
		tableId: segment.describe('The table ID.'),
		body: z.strictObject({ slug }),
	}),
	'records.list': z.strictObject({
		tableId: segment.describe('The table ID.'),
		limit: limit,
		offset: offset,
		all: z.boolean().optional().describe('Also deleted records.'),
		body: query
			.extend({
				hydrated: z
					.boolean()
					.optional()
					.describe('Names instead of IDs for people, choices and links.'),
			})
			.default({}),
	}),
	'records.get': z.strictObject({
		tableId: segment.describe('The table ID.'),
		recordId: segment,
		hydrated: z.boolean().optional().describe('Names instead of IDs.'),
	}),
	'records.listDeleted': z.strictObject({
		preview: z.boolean().optional().describe('Only a few fields of each.'),
		body: z.strictObject({ solution_id: slug }),
	}),
	'records.create': z.strictObject({
		tableId: segment.describe('The table ID.'),
		body: record.refine(
			(v) => Object.keys(v).length > 0,
			'Send at least one field',
		),
	}),
	'records.createMany': z.strictObject({
		tableId: segment.describe('The table ID.'),
		body: z.strictObject({
			items: z
				.array(
					record.refine(
						(v) => Object.keys(v).length > 0,
						'Send at least one field',
					),
				)
				.min(1)
				.max(25),
		}),
	}),
	'records.update': z.strictObject({
		tableId: segment.describe('The table ID.'),
		recordId: segment,
		body: record.refine(
			(v) => Object.keys(v).length > 0,
			'Send at least one field',
		),
	}),
	'records.updateMany': z.strictObject({
		tableId: segment.describe('The table ID.'),
		body: z.strictObject({
			items: z
				.array(
					record.refine((v) => typeof v.id === 'string' && v.id !== '', {
						path: ['id'],
						message: 'Each record needs its ID',
					}),
				)
				.min(1)
				.max(25),
		}),
	}),
	'records.replace': z.strictObject({
		tableId: segment.describe('The table ID.'),
		recordId: segment,
		body: record.refine(
			(v) => Object.keys(v).length > 0,
			'Send at least one field',
		),
	}),
	'records.replaceMany': z.strictObject({
		tableId: segment.describe('The table ID.'),
		body: z.strictObject({
			items: z
				.array(
					record.refine((v) => typeof v.id === 'string' && v.id !== '', {
						path: ['id'],
						message: 'Each record needs its ID',
					}),
				)
				.min(1)
				.max(25),
		}),
	}),
	'records.delete': z.strictObject({
		tableId: segment.describe('The table ID.'),
		recordId: segment,
	}),
	'records.deleteMany': z.strictObject({
		tableId: segment.describe('The table ID.'),
		fields: z
			.array(slug)
			.min(1)
			.optional()
			.describe('Only these fields in the reply, such as id.'),
		body: z.strictObject({
			items: z.array(slug).min(1).max(25).describe('Record IDs.'),
		}),
	}),
	'records.restore': z.strictObject({
		tableId: segment.describe('The table ID.'),
		recordId: segment,
	}),
	'files.attach': z.strictObject({
		tableId: segment.describe('The table ID.'),
		recordId: segment,
		field: slug.describe('The slug of a files and images field.'),
		urls: z.array(z.url({ protocol: /^https$/ })).min(1),
	}),
	'files.createPublicUrl': z.strictObject({
		fileHandle: segment.describe(
			'The handle of the file, from a files field of a record.',
		),
	}),
	'comments.list': z.strictObject({
		record: slug.optional(),
		application: slug.optional().describe('The table ID.'),
		solution: slug.optional(),
		next: z
			.string()
			.regex(/^https:\/\/app\.smartsuite\.com\/api\/v1\/comments\/\?/)
			.optional()
			.describe('next of the page before. Send it alone.'),
	}),
	'comments.create': z.strictObject({
		body: z.strictObject({
			application: slug.describe('The table ID.'),
			record: slug,
			message,
			parent_comment: slug.optional().describe('The comment this answers.'),
		}),
	}),
	'comments.assign': z.strictObject({
		body: z.strictObject({
			application: slug.describe('The table ID.'),
			record: slug,
			message,
			parent_comment: slug.optional().describe('The comment this answers.'),
			assigned_to: slug.describe('The member ID.'),
		}),
	}),
	'views.create': z.strictObject({
		body: z.strictObject({
			application: slug.describe('The table ID.'),
			solution: slug,
			label: z.string().min(1).describe('The name of the view.'),
			view_mode: z.string().min(1).describe('The kind of view, such as grid.'),
			description: z.string().optional(),
			autosave: z.boolean().optional(),
			is_locked: z.boolean().optional(),
			order: z.number().optional(),
			map_state: record.optional(),
			state: record
				.optional()
				.describe('Filter, sort, grouping and visible fields.'),
			is_private: z.boolean().optional(),
		}),
	}),
	'views.createShared': z.strictObject({
		body: z.strictObject({
			application: slug.describe('The table ID.'),
			solution: slug,
			label: z.string().min(1).describe('The name of the view.'),
			view_mode: z.string().min(1).describe('The kind of view, such as grid.'),
			description: z.string().optional(),
			autosave: z.boolean().optional(),
			is_locked: z.boolean().optional(),
			order: z.number().optional(),
			map_state: record.optional(),
			state: record
				.optional()
				.describe('Filter, sort, grouping and visible fields.'),
			sharing_enabled: z.literal(true),
			sharing_allow_copy: z.boolean().optional(),
			sharing_allow_export: z.boolean().optional(),
			sharing_allow_open_record: z.boolean().optional(),
			sharing_allow_all_fields: z.boolean().optional(),
			sharing_show_toolbar: z.boolean().optional(),
		}),
	}),
	'views.listRecords': z.strictObject({
		tableId: segment.describe('The table ID.'),
		report: slug.describe('The view ID. It is in the address of the view.'),
		with_empty_values: z.boolean().optional(),
	}),
	'members.list': z.strictObject({
		limit: limit,
		offset: offset,
		body: query.default({}),
	}),
	'members.updateProfile': z.strictObject({
		memberId: segment,
		body: z
			.strictObject({
				job_title: z.string().optional(),
				department: z.string().optional(),
				company_name: z.string().optional(),
				about_me: z.string().optional(),
				timezone: z.string().optional(),
				language: z.string().optional(),
				locale: z.string().optional(),
				skills: z.array(z.string()).optional(),
				hobbies: z.array(z.string()).optional(),
				certifications: z.array(z.string()).optional(),
				linkedin: z.array(z.string()).optional(),
				twitter: z.array(z.string()).optional(),
				facebook: z.array(z.string()).optional(),
				instagram: z.array(z.string()).optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'members.update': z.strictObject({
		memberId: segment,
		body: record.refine(
			(v) => Object.keys(v).length > 0,
			'Send at least one field',
		),
	}),
	'teams.list': z.strictObject({
		limit: limit,
		offset: offset,
		body: query.default({}),
	}),
	'teams.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			owners: z.array(slug).min(1).describe('Member IDs.'),
			members: z.array(slug).default([]),
			color: z
				.string()
				.regex(/^#[0-9A-Fa-f]{6}$/)
				.default('#0C41F3'),
		}),
	}),
	'webhooks.list': z.strictObject({
		body: z.strictObject({ solution_id: slug, ...hookPage }),
	}),
	'webhooks.get': z.strictObject({
		body: z.strictObject({ webhook_id: slug }),
	}),
	'webhooks.listEvents': z.strictObject({
		body: z.strictObject({ webhook_id: slug, ...hookPage }),
	}),
	'webhooks.create': z.strictObject({
		body: z.strictObject({
			webhook: z.strictObject({
				locator: z.strictObject({ solution_id: slug }),
				kinds,
				filter: scope,
				notification_status: status,
			}),
		}),
	}),
	'webhooks.update': z.strictObject({
		body: z.strictObject({
			webhook: z.strictObject({
				webhook_id: slug,
				locator: z.strictObject({ solution_id: slug }),
				kinds,
				filter: scope,
				notification_status: status,
			}),
		}),
	}),
	'webhooks.delete': z.strictObject({
		body: z.strictObject({ webhook_id: slug }),
	}),
};
export const smartsuiteEndpointOutputSchemas = {
	'solutions.list': z.array(solution),
	'solutions.get': solution,
	'solutions.create': solution,
	'solutions.isNameFree': z.looseObject({ is_unique: z.boolean() }),
	'solutions.duplicate': z.null(),
	'solutions.copyToWorkspace': z.null(),
	'tables.list': z.array(table),
	'tables.get': table,
	'tables.create': table,
	'fields.create': z.null(),
	'fields.createMany': z.null(),
	'fields.update': z.null(),
	'fields.delete': table,
	'records.list': page,
	'records.get': record,
	'records.listDeleted': z.array(record),
	'records.create': record,
	'records.createMany': z.array(record),
	'records.update': record,
	'records.updateMany': z.array(record),
	'records.replace': record,
	'records.replaceMany': z.array(record),
	'records.delete': record,
	'records.deleteMany': z.array(record),
	'records.restore': record,
	'files.attach': record,
	'files.createPublicUrl': z.looseObject({ url: z.string() }),
	'comments.list': z.looseObject({
		count: z.number().nullish(),
		next: z.string().nullish(),
		previous: z.string().nullish(),
		results: z.array(comment),
	}),
	'comments.create': comment,
	'comments.assign': comment,
	'views.create': z.looseObject({
		id: z.string(),
		label: z.string().nullish(),
	}),
	'views.createShared': z.looseObject({
		id: z.string(),
		label: z.string().nullish(),
	}),
	'views.listRecords': z.looseObject({
		records: z.array(record),
		related_records: z.array(record).nullish(),
		fields: z.array(z.string()).nullish(),
		total_records_count: z.number().nullish(),
	}),
	'members.list': page,
	'members.updateProfile': record,
	'members.update': record,
	'teams.list': page,
	'teams.create': record,
	'webhooks.list': z.looseObject({
		webhooks: z.array(webhook).nullish(),
		next_page_token: z.string().nullish(),
	}),
	'webhooks.get': z.looseObject({ webhook }),
	'webhooks.listEvents': z.looseObject({
		events: z
			.array(
				z.looseObject({
					event_id: z.string(),
					kind: z.string().nullish(),
					event_at: z.string().nullish(),
					record_event_data: record.nullish(),
				}),
			)
			.nullish(),
		next_page_token: z.string().nullish(),
	}),
	'webhooks.create': z.looseObject({ webhook }),
	'webhooks.update': z.looseObject({ webhook: webhook.nullish() }),
	'webhooks.delete': z.null(),
};
