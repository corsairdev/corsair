import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) =>
			!/^\.{1,2}$|[\\/%?#;\s\u0000-\u001f\u007f]|\[set\]/i.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Named values the form owner defines.
const map = z.record(z.string(), z.json());

const ruleInput = z.strictObject({
	type: z
		.string()
		.describe(
			"create_all, read_all, update_all, delete_all, or the same with _own for a person's own entries.",
		),
	roles: z
		.array(z.string())
		.describe('Ids of roles. 000000000000000000000000 is everyone.'),
});
const ruleReply = z.looseObject({
	type: text.nullish(),
	roles: z.array(text).nullish(),
});
const formReply = z.looseObject({
	_id: id.nullish(),
	title: text.nullish(),
	name: text.nullish(),
	path: text.nullish(),
	type: text.nullish(),
	display: text.nullish(),
	action: text.nullish(),
	owner: text.nullish(),
	machineName: text.nullish(),
	revisions: text.nullish(),
	submissionRevisions: text.nullish(),
	created: text.nullish(),
	modified: text.nullish(),
	tags: z.array(text).nullish(),
	components: z.array(map).nullish(),
	access: z.array(ruleReply).nullish(),
	submissionAccess: z.array(ruleReply).nullish(),
	settings: map.nullish(),
	properties: map.nullish(),
});
const submissionReply = z.looseObject({
	_id: id.nullish(),
	form: text.nullish(),
	created: text.nullish(),
	modified: text.nullish(),
	owner: text.nullish(),
	roles: z.array(text).nullish(),
	access: z.array(map).nullish(),
	metadata: map.nullish(),
	data: map.nullish(),
});
const actionReply = z.looseObject({
	_id: id.nullish(),
	title: text.nullish(),
	name: text.nullish(),
	priority: count.nullish(),
	form: text.nullish(),
	machineName: text.nullish(),
	handler: z.array(text).nullish(),
	method: z.array(text).nullish(),
	settings: map.nullish(),
});
const roleReply = z.looseObject({
	_id: id.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	default: flag.nullish(),
	admin: flag.nullish(),
	machineName: text.nullish(),
	created: text.nullish(),
	modified: text.nullish(),
});

export const formioEndpointInputSchemas = {
	'forms.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many, 10 without it.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. When fewer than limit come back, that was the last page.',
			),
		sort: z
			.string()
			.optional()
			.describe('Fields to sort by, comma-separated. A minus sorts downwards.'),
		select: z
			.string()
			.optional()
			.describe('Comma-separated fields to return, all of them without it.'),
		filter: z
			.record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
			.optional()
			.describe(
				'What to match, by field: title, name, path, type (form or resource), tags, display, owner, created or modified. Add __ne, __gt, __gte, __lt, __lte, __in, __nin (comma-separated values), __exists (true or false) or __regex to a name.',
			),
	}),
	'forms.create': z.strictObject({
		title: z.string(),
		name: z
			.string()
			.describe('Unique name in letters, digits, hyphens and slashes.'),
		path: z
			.string()
			.describe('Unique path of the form, in the same characters.'),
		type: z.enum(['form', 'resource']).optional().describe('form without it.'),
		display: z
			.enum(['form', 'wizard', 'pdf'])
			.optional()
			.describe('wizard shows each panel as a page.'),
		components: z
			.array(map)
			.describe(
				'Fields of the form, each with type, key, label and input true. Types include textfield, textarea, number, email, checkbox, select, radio, datetime, file, container, datagrid and button. Add a button with action submit.',
			),
		tags: z.array(z.string()).optional(),
		properties: map.optional().describe('Own values to keep with the form.'),
	}),
	'forms.get': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
	}),
	'forms.update': z
		.strictObject({
			formId: segment.describe(
				'Id of the form or resource, the _id in forms.list.',
			),
			title: z.string().optional(),
			tags: z
				.array(z.string())
				.optional()
				.describe('All tags the form should have.'),
			properties: map
				.optional()
				.describe('All own values the form should have.'),
		})
		.refine(
			({ formId: _, ...rest }) =>
				Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'forms.configure': z
		.strictObject({
			formId: segment.describe(
				'Id of the form or resource, the _id in forms.list.',
			),
			components: z
				.array(map)
				.optional()
				.describe(
					'Fields of the form, each with type, key, label and input true. Types include textfield, textarea, number, email, checkbox, select, radio, datetime, file, container, datagrid and button. Add a button with action submit.',
				),
			name: z.string().optional(),
			path: z
				.string()
				.optional()
				.describe('Links to the old path stop working.'),
			display: z.enum(['form', 'wizard', 'pdf']).optional(),
			access: z
				.array(ruleInput)
				.optional()
				.describe(
					'Who can read, change and delete the form itself. This is the complete list: a rule that is left out is gone, so read forms.get first.',
				),
			submissionAccess: z
				.array(ruleInput)
				.optional()
				.describe(
					'Who can create, read, change and delete entries. This is the complete list: a rule that is left out is gone, so read forms.get first.',
				),
			fieldMatchAccess: map
				.optional()
				.describe('Rules that depend on the value of a field.'),
			settings: map.optional().describe('All settings of the form.'),
			action: z
				.string()
				.optional()
				.describe('Address that gets the entries in place of this server.'),
			owner: z.string().optional(),
			revisions: z
				.enum(['current', 'original'])
				.optional()
				.describe('Keep versions of the form, Enterprise only.'),
			submissionRevisions: z
				.enum(['true'])
				.optional()
				.describe('Keep versions of entries, Enterprise only.'),
			_vnote: z
				.string()
				.optional()
				.describe('Note for the version, Enterprise only.'),
		})
		.refine(
			({ formId: _, ...rest }) =>
				Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'forms.delete': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
	}),
	'forms.getFields': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
	}),
	'forms.getDraft': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
	}),
	'forms.saveDraft': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
		title: z.string(),
		components: z
			.array(map)
			.describe(
				'Fields of the form, each with type, key, label and input true. Types include textfield, textarea, number, email, checkbox, select, radio, datetime, file, container, datagrid and button. Add a button with action submit.',
			),
		_vnote: z.string().optional().describe('Note for the draft.'),
	}),
	'forms.listVersions': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
	}),
	'forms.getVersion': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
		version: segment.describe(
			'Number of the version, the _vid in forms.listVersions.',
		),
	}),
	'submissions.list': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many, 10 without it.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. When fewer than limit come back, that was the last page.',
			),
		sort: z
			.string()
			.optional()
			.describe('Fields to sort by, comma-separated. A minus sorts downwards.'),
		select: z
			.string()
			.optional()
			.describe('Comma-separated fields to return, all of them without it.'),
		filter: z
			.record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
			.optional()
			.describe(
				'What to match, by field: data.KEY, such as data.email, metadata.KEY, owner, roles, created or modified. Add __ne, __gt, __gte, __lt, __lte, __in, __nin (comma-separated values), __exists (true or false) or __regex to a name.',
			),
	}),
	'submissions.check': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
		data: map.describe('Values by field key. forms.get shows the fields.'),
	}),
	'submissions.create': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
		data: map.describe('Values by field key. forms.get shows the fields.'),
		metadata: map
			.optional()
			.describe(
				'Own values to keep beside the entry, such as where it came from.',
			),
	}),
	'submissions.submit': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
		data: map.describe('Values by field key. forms.get shows the fields.'),
		metadata: map
			.optional()
			.describe(
				'Own values to keep beside the entry, such as where it came from.',
			),
		owner: z
			.string()
			.optional()
			.describe('Id of the entry of the person who owns it.'),
		access: z
			.array(map)
			.optional()
			.describe('Who else can use this entry, each with type and resources.'),
	}),
	'submissions.deleteAll': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
	}),
	'submissions.get': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
		submissionId: segment.describe(
			'Id of the entry, the _id in submissions.list.',
		),
	}),
	'submissions.replace': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
		submissionId: segment.describe(
			'Id of the entry, the _id in submissions.list.',
		),
		data: map.describe('All values of the entry, by field key.'),
		metadata: map.optional().describe('All own values beside the entry.'),
		owner: z.string().optional(),
		access: z.array(map).optional(),
		roles: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Roles the account keeps. Others are taken away, and new ones can not be added here. The server ignores an empty list, so the last role can not be taken away.',
			),
	}),
	'submissions.update': z
		.strictObject({
			formId: segment.describe(
				'Id of the form or resource, the _id in forms.list.',
			),
			submissionId: segment.describe(
				'Id of the entry, the _id in submissions.list.',
			),
			data: map.describe('Values by field key. forms.get shows the fields.'),
		})
		.refine(
			(value) => Object.keys(value.data).length > 0,
			'Give at least one value to change',
		),
	'submissions.delete': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
		submissionId: segment.describe(
			'Id of the entry, the _id in submissions.list.',
		),
	}),
	'submissions.export': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
		format: z.enum(['json', 'csv']).optional().describe('json without it.'),
		filter: z
			.record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
			.optional()
			.describe(
				'What to match, by field: data.KEY, metadata.KEY, owner, roles, created or modified. Add __ne, __gt, __gte, __lt, __lte, __in, __nin (comma-separated values), __exists (true or false) or __regex to a name.',
			),
	}),
	'submissions.createMany': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
		entries: z
			.array(z.strictObject({ data: map, metadata: map.optional() }))
			.min(1)
			.describe('The entries.'),
	}),
	'submissions.replaceMany': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
		entries: z
			.array(
				z.strictObject({
					_id: id.optional(),
					data: map,
					metadata: map.optional(),
				}),
			)
			.min(1)
			.describe('The entries.'),
	}),
	'submissions.listVersions': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
		submissionId: segment.describe(
			'Id of the entry, the _id in submissions.list.',
		),
	}),
	'actions.listTypes': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
	}),
	'actions.getType': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
		name: segment.describe('Name of the kind, from actions.listTypes.'),
	}),
	'actions.list': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
	}),
	'actions.create': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
		name: z.string().describe('Kind of action, from actions.listTypes.'),
		title: z.string(),
		handler: z
			.array(z.enum(['before', 'after']))
			.describe('When to run: before or after the entry is saved.'),
		method: z
			.array(z.enum(['create', 'update', 'delete', 'read', 'index', 'form']))
			.describe('What it reacts to.'),
		priority: z.number().int().optional().describe('Higher runs first.'),
		settings: map
			.optional()
			.describe('Settings of the action, as actions.getType shows them.'),
		condition: map
			.optional()
			.describe('When to run it, by the values of the entry.'),
	}),
	'actions.update': z
		.strictObject({
			formId: segment.describe(
				'Id of the form or resource, the _id in forms.list.',
			),
			actionId: segment.describe('Id of the action.'),
			title: z.string().optional(),
			handler: z
				.array(z.enum(['before', 'after']))
				.optional()
				.describe('When to run: before or after the entry is saved.'),
			method: z
				.array(z.enum(['create', 'update', 'delete', 'read', 'index', 'form']))
				.optional()
				.describe('What it reacts to.'),
			priority: z.number().int().optional(),
			settings: map
				.optional()
				.describe('Settings of the action, as actions.getType shows them.'),
			condition: map.optional(),
		})
		.refine(
			({ formId: _, actionId: __, ...rest }) =>
				Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'actions.delete': z.strictObject({
		formId: segment.describe(
			'Id of the form or resource, the _id in forms.list.',
		),
		actionId: segment.describe('Id of the action.'),
	}),
	'roles.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many, 10 without it.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. When fewer than limit come back, that was the last page.',
			),
		sort: z
			.string()
			.optional()
			.describe('Fields to sort by, comma-separated. A minus sorts downwards.'),
	}),
	'roles.create': z.strictObject({
		title: z.string().describe('Unique title.'),
		description: z.string().optional(),
	}),
	'roles.get': z.strictObject({
		roleId: segment.describe('Id of the role, the _id in roles.list.'),
	}),
	'roles.update': z
		.strictObject({
			roleId: segment.describe('Id of the role, the _id in roles.list.'),
			title: z.string().optional(),
			description: z.string().optional(),
			admin: z.boolean().optional(),
			default: z.boolean().optional(),
		})
		.refine(
			({ roleId: _, ...rest }) =>
				Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'roles.delete': z.strictObject({
		roleId: segment.describe('Id of the role, the _id in roles.list.'),
	}),
	'access.get': z.strictObject({}),
	'project.export': z.strictObject({}),
	'project.import': z.strictObject({
		template: z.strictObject({
			title: z.string(),
			version: z.string(),
			name: z.string(),
			roles: map.describe('The roles by name, as project.export gives them.'),
			forms: map.describe('The forms by name, as project.export gives them.'),
			resources: map.describe(
				'The resources by name, as project.export gives them.',
			),
			actions: map.describe(
				'The actions by name, as project.export gives them.',
			),
		}),
		withoutSaving: z
			.boolean()
			.optional()
			.describe(
				'Has to be true when a form in the template would store no entries: it has no Save Submission action with create in method, before in handler and no resource in settings.',
			),
	}),
	'tokens.create': z.strictObject({
		allow: z
			.array(
				z.object({
					method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
					path: z
						.string()
						.regex(/^\/form\/[a-f0-9]{24}(\/[A-Za-z0-9/]*)?$/)
						.describe(
							'Path such as /form/FORM_ID/submission. Only this path, not what is below it.',
						),
				}),
			)
			.min(1)
			.describe('What the token opens.'),
		seconds: z
			.int()
			.min(1)
			.max(86400)
			.optional()
			.describe('How long it works, 3600 without it.'),
	}),
	'reports.run': z.strictObject({
		pipeline: z
			.array(map)
			.min(1)
			.describe('The stages. Start with a $match on form, the id of a form.'),
	}),
};

export const formioEndpointOutputSchemas = {
	'forms.list': z.array(formReply),
	'forms.create': z.looseObject({
		_id: id,
		title: text.nullish(),
		name: text.nullish(),
		path: text.nullish(),
		type: text.nullish(),
		display: text.nullish(),
		action: text.nullish(),
		owner: text.nullish(),
		machineName: text.nullish(),
		revisions: text.nullish(),
		submissionRevisions: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
		tags: z.array(text).nullish(),
		components: z.array(map).nullish(),
		access: z.array(ruleReply).nullish(),
		submissionAccess: z.array(ruleReply).nullish(),
		settings: map.nullish(),
		properties: map.nullish(),
	}),
	'forms.get': formReply,
	'forms.update': z.looseObject({
		_id: id,
		title: text.nullish(),
		name: text.nullish(),
		path: text.nullish(),
		type: text.nullish(),
		display: text.nullish(),
		action: text.nullish(),
		owner: text.nullish(),
		machineName: text.nullish(),
		revisions: text.nullish(),
		submissionRevisions: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
		tags: z.array(text).nullish(),
		components: z.array(map).nullish(),
		access: z.array(ruleReply).nullish(),
		submissionAccess: z.array(ruleReply).nullish(),
		settings: map.nullish(),
		properties: map.nullish(),
	}),
	'forms.configure': z.looseObject({
		_id: id,
		title: text.nullish(),
		name: text.nullish(),
		path: text.nullish(),
		type: text.nullish(),
		display: text.nullish(),
		action: text.nullish(),
		owner: text.nullish(),
		machineName: text.nullish(),
		revisions: text.nullish(),
		submissionRevisions: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
		tags: z.array(text).nullish(),
		components: z.array(map).nullish(),
		access: z.array(ruleReply).nullish(),
		submissionAccess: z.array(ruleReply).nullish(),
		settings: map.nullish(),
		properties: map.nullish(),
	}),
	'forms.delete': z.string(),
	'forms.getFields': z.array(
		z.looseObject({
			key: text.nullish(),
			type: text.nullish(),
			label: text.nullish(),
			input: flag.nullish(),
		}),
	),
	'forms.getDraft': formReply,
	'forms.saveDraft': z.looseObject({
		_id: id,
		title: text.nullish(),
		name: text.nullish(),
		path: text.nullish(),
		type: text.nullish(),
		display: text.nullish(),
		action: text.nullish(),
		owner: text.nullish(),
		machineName: text.nullish(),
		revisions: text.nullish(),
		submissionRevisions: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
		tags: z.array(text).nullish(),
		components: z.array(map).nullish(),
		access: z.array(ruleReply).nullish(),
		submissionAccess: z.array(ruleReply).nullish(),
		settings: map.nullish(),
		properties: map.nullish(),
	}),
	'forms.listVersions': z.array(formReply),
	'forms.getVersion': formReply,
	'submissions.list': z.array(submissionReply),
	'submissions.check': z.looseObject({ data: map }),
	'submissions.create': z.looseObject({
		_id: id,
		form: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
		owner: text.nullish(),
		roles: z.array(text).nullish(),
		access: z.array(map).nullish(),
		metadata: map.nullish(),
		data: map.nullish(),
	}),
	'submissions.submit': z.looseObject({
		_id: id.nullish(),
		form: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
		owner: text.nullish(),
		roles: z.array(text).nullish(),
		access: z.array(map).nullish(),
		metadata: map.nullish(),
		data: map,
	}),
	'submissions.deleteAll': z.null(),
	'submissions.get': submissionReply,
	'submissions.replace': z.looseObject({
		_id: id,
		form: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
		owner: text.nullish(),
		roles: z.array(text).nullish(),
		access: z.array(map).nullish(),
		metadata: map.nullish(),
		data: map.nullish(),
	}),
	'submissions.update': z.looseObject({
		_id: id,
		form: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
		owner: text.nullish(),
		roles: z.array(text).nullish(),
		access: z.array(map).nullish(),
		metadata: map.nullish(),
		data: map.nullish(),
	}),
	'submissions.delete': z.null(),
	'submissions.export': FileOutputSchema,
	'submissions.createMany': z.looseObject({
		insertedCount: count,
		successes: z
			.array(
				z.looseObject({
					submission: z.looseObject({ _id: id.nullish() }).nullish(),
				}),
			)
			.nullish(),
		failures: z
			.array(
				z.looseObject({
					originalIndex: count.nullish(),
					errors: z.array(map).nullish(),
				}),
			)
			.nullish(),
	}),
	'submissions.replaceMany': z.looseObject({
		upsertedCount: count.nullish(),
		modifiedCount: count,
		upserted: z
			.array(
				z.looseObject({
					submission: z.looseObject({ _id: id.nullish() }).nullish(),
				}),
			)
			.nullish(),
		modified: z
			.array(
				z.looseObject({
					submission: z.looseObject({ _id: id.nullish() }).nullish(),
				}),
			)
			.nullish(),
		failures: z
			.array(
				z.looseObject({
					originalIndex: count.nullish(),
					errors: z.array(map).nullish(),
				}),
			)
			.nullish(),
	}),
	'submissions.listVersions': z.array(submissionReply),
	'actions.listTypes': z.array(
		z.looseObject({
			name: text.nullish(),
			title: text.nullish(),
			description: text.nullish(),
			priority: count.nullish(),
			defaults: map.nullish(),
		}),
	),
	'actions.getType': z.looseObject({
		name: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		defaults: map.nullish(),
		settingsForm: map.nullish(),
	}),
	'actions.list': z.array(actionReply),
	'actions.create': z.looseObject({
		_id: id,
		title: text.nullish(),
		name: text.nullish(),
		priority: count.nullish(),
		form: text.nullish(),
		machineName: text.nullish(),
		handler: z.array(text).nullish(),
		method: z.array(text).nullish(),
		settings: map.nullish(),
	}),
	'actions.update': z.looseObject({
		_id: id,
		title: text.nullish(),
		name: text.nullish(),
		priority: count.nullish(),
		form: text.nullish(),
		machineName: text.nullish(),
		handler: z.array(text).nullish(),
		method: z.array(text).nullish(),
		settings: map.nullish(),
	}),
	'actions.delete': z.string(),
	'roles.list': z.array(roleReply),
	'roles.create': z.looseObject({
		_id: id,
		title: text.nullish(),
		description: text.nullish(),
		default: flag.nullish(),
		admin: flag.nullish(),
		machineName: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
	}),
	'roles.get': roleReply,
	'roles.update': z.looseObject({
		_id: id,
		title: text.nullish(),
		description: text.nullish(),
		default: flag.nullish(),
		admin: flag.nullish(),
		machineName: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
	}),
	'roles.delete': z.string(),
	'access.get': z.looseObject({
		roles: z.record(z.string(), roleReply),
		forms: z.record(z.string(), formReply),
	}),
	'project.export': z.looseObject({
		title: text.nullish(),
		name: text.nullish(),
		version: text.nullish(),
		roles: map.nullish(),
		forms: map.nullish(),
		resources: map.nullish(),
		actions: map.nullish(),
	}),
	'project.import': z.string(),
	'tokens.create': z.looseObject({ token: text }),
	'reports.run': z.array(map),
};
