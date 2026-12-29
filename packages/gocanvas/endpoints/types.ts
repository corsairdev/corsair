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
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*]+\.[^\s@*]+$/);
const id = z.union([z.number().int().positive(), z.string().regex(/^\d+$/)]);
const guid = z.string().regex(/^[\w-]{1,100}$/);
const page = z
	.number()
	.int()
	.min(1)
	.optional()
	.describe('The next page while page is below pages.');
// A day, or a time such as 2024-01-30T23:59:59-04:00.
const when = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d(T\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:\d\d)?)?$/)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	);
// GoCanvas writes the day American style: 12/31/2026.
const usDay = (v: string) => {
	// This also runs on text that failed the pattern.
	const [month, day, year] = v.split(' ')[0]!.split('/');
	return Boolean(
		month &&
			day &&
			year &&
			exists([year, month.padStart(2, '0'), day.padStart(2, '0')].join('-')),
	);
};
const slot = z
	.string()
	.regex(
		/^\d{1,2}\/\d{1,2}\/\d{4} (0?[1-9]|1[0-2]):[0-5]\d(:[0-5]\d)? (AM|PM)$/,
	)
	.refine(usDay, 'Use a date that exists')
	.describe('Such as 12/1/2026 8:00:00 AM.');
const listed = <T extends z.ZodType>(item: T) =>
	z.object({
		items: z.array(item),
		page: z.number().optional(),
		pages: z.number().optional(),
		total: z.number().optional(),
	});
const strict = {
	hard_delete: z
		.boolean()
		.optional()
		.describe(
			'Delete it permanently. Without it GoCanvas hides the record and keeps its data.',
		),
};
const contact = {
	contact_role: z.string().optional(),
	contact_first_name: z
		.string()
		.optional()
		.describe('Needed for an individual.'),
	contact_last_name: z
		.string()
		.optional()
		.describe('Needed for an individual.'),
	contact_email: email.optional(),
	contact_phone: z.string().optional(),
	contact_preference: z.string().optional(),
	business_name: z.string().optional().describe('Needed for a business.'),
	notes: z.string().optional(),
	code: z.string().optional().describe('Your own code for the customer.'),
};
const place = {
	address: z.string().optional(),
	city: z.string().optional(),
	state: z.string().optional(),
	zip_code: z.string().optional(),
	country: z.string().length(2).optional().describe('Two letters, such as US.'),
	code: z.string().optional(),
	customer_id: id.optional().describe('Links the site to this customer.'),
};
const job = {
	department_id: id.optional(),
	customer_id: id.optional(),
	site_id: id.optional().describe('A site of that customer.'),
	start_date: when.optional(),
	end_date: when.optional(),
	status: z.enum(['active', 'inactive', 'draft']).optional(),
	notes: z.string().optional(),
	code: z.string().optional(),
};
const answer = z.string().nullable();
const response = z.strictObject({
	entry_id: id.optional().describe('The field, from forms.get.'),
	entry_guid: z
		.string()
		.optional()
		.describe('The field that stays the same across versions of the form.'),
	value: answer.optional(),
	displayed: z.boolean().optional(),
	multi_key: z
		.string()
		.optional()
		.describe('Which row of a loop screen this belongs to.'),
	content_guid: guid
		.optional()
		.describe(
			'A new GUID for a photo or file. Send the file after this with submissions.uploadFile.',
		),
	content_guids: z
		.array(guid)
		.min(1)
		.optional()
		.describe('One GUID for each photo of a multi photo field.'),
});
const field = (v: { entry_id?: string | number; entry_guid?: string }) =>
	v.entry_id !== undefined || v.entry_guid !== undefined;
const responses = z.array(
	response.refine(field, {
		path: ['entry_id'],
		message: 'Send entry_id or entry_guid',
	}),
);
const change = response.omit({ entry_guid: true }).extend({
	value_id: id
		.optional()
		.describe('The id of the response, from submissions.get.'),
	updated: z
		.boolean()
		.optional()
		.describe(
			'false leaves the value and its file as they are. A photo sent again without this or a content_guid is cleared.',
		),
	delete: z.boolean().optional().describe('Remove this response.'),
});
const target = z
	.strictObject({
		id: id.optional(),
		guid: z.string().optional(),
		version: z.number().int().optional(),
	})
	.refine((v) => v.id !== undefined || v.guid !== undefined, {
		path: ['id'],
		message: 'Send id or guid',
	});
const resume = {
	last_sheet_id: id.optional().describe('The sheet a draft was left at.'),
};
const edit_guid = z
	.string()
	.min(1)
	.optional()
	.describe(
		'A GUID for this edit. Send the same one when you try again, and nothing is written twice.',
	);
const workflowStep = z.strictObject({
	handoff_id: id
		.nullable()
		.optional()
		.describe('The step to hand off to. null completes the workflow.'),
	handoff_user_id: id.optional(),
	handoff_email: email.optional(),
	handoff_rejected: z
		.boolean()
		.optional()
		.describe('true sends it back to the step before.'),
	handoff_rejected_note: z.string().optional(),
});
const formBody = {
	name: z.string().min(1),
	description: z.string().nullable().optional(),
	department_id: id
		.optional()
		.describe('Needed when the company uses departments.'),
	// The definition is what forms.get returns with format nested. GoCanvas documents no closed list of its fields.
	sections: z
		.array(z.record(z.string(), z.json()))
		.optional()
		.describe(
			'Sections with sheets and entries, as forms.get returns them with format nested.',
		),
	builder_version: z
		.string()
		.optional()
		.describe('basic for a form made from a PDF.'),
	pdf: z
		.record(z.string(), z.json())
		.optional()
		.describe('For a basic form, what forms.getBasicPdf returns.'),
};
const eventType = z.enum([
	'dispatch_create',
	'submission_create',
	'submission_edit',
	'workflow_handoff_create',
	'submission_custom_status_change',
]);
const callback = z
	.url({ protocol: /^https$/ })
	.refine(
		(v) => !v.includes('***'),
		'Enter the real address. *** stands for a hidden part',
	);
const hook = {
	event_type: eventType,
	format: z
		.enum(['json', 'xml'])
		.describe('xml works for submission_create only.'),
	push_url: callback,
};
const customer = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	customer_type: z.string().nullish(),
	business_name: z.json().nullish(),
	contact_role: z.json().nullish(),
	contact_first_name: z.string().nullish(),
	contact_last_name: z.string().nullish(),
	contact_email: z.string().nullish(),
	contact_phone: z.string().nullish(),
	contact_preference: z.json().nullish(),
	notes: z.json().nullish(),
	default_site_id: reference.nullish(),
	code: z.string().nullish(),
});
const department = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	created_at: z.string().nullish(),
});
const dispatch = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	form_id: reference.nullish(),
	user_id: reference.nullish(),
	department_id: reference.nullish(),
	customer_id: z.json().nullish(),
	project_id: z.json().nullish(),
	site_id: z.json().nullish(),
	submission_id: z.json().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	status: z.string().nullish(),
	scheduled_at: z.string().nullish(),
	scheduled_end: z.string().nullish(),
	sent_at: z.json().nullish(),
	completed_at: z.json().nullish(),
	deleted_at: z.json().nullish(),
	send_calendar_invite: z.boolean().nullish(),
	reminder_interval: numeric.nullish(),
	created_at: z.string().nullish(),
	responses: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				entry_id: reference.nullish(),
				value: z.string().nullish(),
			}),
		)
		.nullish(),
	repeat_dispatch_schedule_id: reference.nullish(),
});
const form = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	status: z.string().nullish(),
	version: numeric.nullish(),
	root_version_id: reference.nullish(),
	dispatch_enabled: z.boolean().nullish(),
	workflow_enabled: z.boolean().nullish(),
	web_form: z.boolean().nullish(),
	email_options: numeric.nullish(),
	view_pdf_mobile: z.boolean().nullish(),
	updated_at: z.string().nullish(),
	image_id: reference.nullish(),
	workflow_id: z.json().nullish(),
	root_version_updated_at: z.string().nullish(),
	builder_version: z.string().nullish(),
	builder_type: z.string().nullish(),
});
const group = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	department_id: reference.nullish(),
	created_at: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	members: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				enabled: z.boolean().nullish(),
				login: z.string().nullish(),
			}),
		)
		.nullish(),
	assigned_forms: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				name: z.string().nullish(),
				description: z.json().nullish(),
				status: z.string().nullish(),
				version: numeric.nullish(),
				root_version_id: reference.nullish(),
			}),
		)
		.nullish(),
});
const project = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	company_id: reference.nullish(),
	department_id: reference.nullish(),
	customer_id: reference.nullish(),
	site_id: reference.nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	status: z.string().nullish(),
	notes: z.string().nullish(),
	code: z.string().nullish(),
});
const site = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	address: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip_code: z.string().nullish(),
	country: z.string().nullish(),
	code: z.string().nullish(),
});
const user = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	created_at: z.string().nullish(),
	enabled: z.boolean().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	login: z.string().nullish(),
	phone: z.string().nullish(),
	address: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip: z.string().nullish(),
	country: z.string().nullish(),
});
const webhook = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	event_type: z.string().nullish(),
	format: z.string().nullish(),
	form_id: reference.nullish(),
	push_url: z.string().nullish(),
	push_tag: z.string().nullish(),
	source: z.string().nullish(),
});
const submission = z.looseObject({
	next_assigned_workflow_user_id: reference
		.nullish()
		.describe('Who holds the submission. null means that it is in the pool.'),
	id: reference.nullish(),
	type: z.string().nullish(),
	client_guid: z.string().nullish(),
	form_id: reference.nullish(),
	submission_number: z.string().nullish(),
	submission_name: z.json().nullish(),
	created_at: z.string().nullish(),
	revision: z.boolean().nullish(),
	revised_at: z.string().nullish(),
	department_id: reference.nullish(),
	user_id: reference.nullish(),
	status: z.string().nullish(),
	device_guid: z.string().nullish(),
	responses: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				entry_id: reference.nullish(),
				value: z.string().nullish(),
				label: z.string().nullish(),
				export_label: z.json().nullish(),
				displayed: z.boolean().nullish(),
				multi_key: z.string().nullish(),
				parent_value_id: reference.nullish(),
			}),
		)
		.nullish(),
	form: z
		.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			description: z.json().nullish(),
			status: z.string().nullish(),
			version: numeric.nullish(),
			root_version_id: reference.nullish(),
		})
		.nullish(),
	department: z
		.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			description: z.json().nullish(),
		})
		.nullish(),
});
const referenceData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	description: z.json().nullish(),
	use_user_groups: z.json().nullish(),
	version: numeric.nullish(),
	department_id: reference.nullish(),
	headers: z.array(z.string().nullable()).nullish(),
	rows: z
		.array(z.array(z.union([z.string(), z.number(), z.boolean()]).nullable()))
		.nullish(),
	column_count: numeric.nullish(),
	columns: z
		.array(
			z.looseObject({ index: numeric.nullish(), name: z.string().nullish() }),
		)
		.nullish(),
});
const task = z.looseObject({
	type: z.string().nullish(),
	client_guid: z.string().nullish(),
	form_id: reference.nullish(),
	form_name: z.string().nullish(),
	name: z.string().nullish(),
	from: z.string().nullish(),
	customer_id: reference.nullish(),
	site_id: reference.nullish(),
	project_id: reference.nullish(),
	dispatch_item_id: reference.nullish(),
	updated_at: z.string().nullish(),
	dispatch_item_scheduled_at: z.string().nullish(),
	dispatch_item_scheduled_end: z.string().nullish(),
});
const workflowSubmission = z.looseObject({
	type: z.string().nullish(),
	client_guid: z.string().nullish(),
	form_id: reference.nullish(),
	form_name: z.string().nullish(),
	name: z.string().nullish(),
	workflow_id: reference.nullish(),
	current_handoff_id: reference.nullish(),
	rejected: z.boolean().nullish(),
	workflow_rejection_note: z.json().nullish(),
	last_workflow_user: z.string().nullish(),
	workflow_rejector: z.json().nullish(),
	customer_id: z.json().nullish(),
	site_id: z.json().nullish(),
	project_id: z.json().nullish(),
	cloud_saved: z.boolean().nullish(),
	dispatch_item_id: z.json().nullish(),
	dispatch_item_scheduled_at: z.json().nullish(),
	dispatch_item_scheduled_end: z.json().nullish(),
});
const workflow = z.looseObject({
	type: z.string().nullish(),
	id: reference.nullish(),
	form_id: reference.nullish(),
	inital_state_name: z.string().nullish(),
	version_number: numeric.nullish(),
	submission_owner_flag: z.string().nullish(),
	completed_notification_receiver: z.string().nullish(),
	completed_notification_type: z.string().nullish(),
	workflow_handoffs: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				id: reference.nullish(),
				state_name: z.string().nullish(),
				sheet_id: reference.nullish(),
				start_after_sheet_id: z.json().nullish(),
				email_field_id: z.json().nullish(),
				workflow_owner: z.boolean().nullish(),
				workflow_id: reference.nullish(),
				can_reject: z.boolean().nullish(),
				can_edit_existing: z.boolean().nullish(),
				users: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							id: reference.nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
							email: z.string().nullish(),
							department_ids: z.array(reference).nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const report = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	form_id: reference.nullish(),
	name: z.string().nullish(),
	definition: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	format: z.string().nullish(),
	default_emailed: z.boolean().nullish(),
});
const assigned = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
});
const member = z.looseObject({
	type: z.string().nullish(),
	user: z
		.looseObject({
			id: reference.nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			email: z.string().nullish(),
			enabled: z.boolean().nullish(),
		})
		.nullish(),
	department_role: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const image = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	filename: z.string().nullish(),
	version: numeric.nullish(),
});
const revision = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	revision_number: numeric.nullish(),
	user_id: reference.nullish(),
	user_email: z.string().nullish(),
	entry_id: reference.nullish(),
	value_id: reference.nullish(),
	previous_data: z.string().nullish(),
	new_data: z.string().nullish(),
	created_at: z.string().nullish(),
});
const save = z.looseObject({
	id: reference.nullish(),
	status: numeric.nullish(),
	submission_id: reference.nullish(),
	updated_at: z.string().nullish(),
	client_guid: z.string().nullish(),
	form_id: reference.nullish(),
	properties: z.string().nullish(),
	last_sheet_id: reference.nullish(),
	device: z.string().nullish(),
	submission_name: z.string().nullish(),
	form_name: z.string().nullish(),
	form_version: numeric.nullish(),
});
const location = z.looseObject({
	id: reference.nullish(),
	user_id: reference.nullish(),
	site_id: z.json().nullish(),
	event_type: z.string().nullish(),
	recorded_at: z.string().nullish(),
	lat: numeric.nullish(),
	lon: numeric.nullish(),
	gps_accuracy: numeric.nullish(),
	speed: numeric.nullish(),
	direction: numeric.nullish(),
	battery: numeric.nullish(),
	device_type: z.string().nullish(),
	version: z.string().nullish(),
	created_at: z.string().nullish(),
	address: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip_code: z.string().nullish(),
	country: z.string().nullish(),
});
const done = z.looseObject({ message: z.string().nullish() });
const blank = (cell?: string | number | null) =>
	cell === null || cell === undefined || String(cell).trim() === '';
// A saved row with nothing in it is as good as deleted, which needs its own approval.
const keepsRows = ({
	headers,
	rows,
}: {
	headers: string[];
	rows: (string | number | null)[][];
}) => {
	// Only the exact name counts as the index. One that GoCanvas might still read as it is refused.
	const named = headers.filter(
		(h) => h.trim().toLowerCase() === 'gc_row_index',
	);
	if (named.length > 1 || (named[0] && named[0] !== 'gc_row_index'))
		return false;
	const at = headers.indexOf('gc_row_index');
	return rows.every(
		(row) =>
			at < 0 ||
			blank(row[at]) ||
			row.some((cell, i) => i !== at && !blank(cell)),
	);
};
const upload = z.looseObject({
	content_guid: z.string().nullish(),
	status: z.string().nullish().describe('missing or processed.'),
	value_id: reference.nullish(),
	entry_id: reference.nullish(),
	entry_type: z.string().nullish(),
});

export const gocanvasEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'account.getCapabilities': z.strictObject({}),
	'customers.list': z.strictObject({ page: page }),
	'customers.get': z.strictObject({ customer_id: segment }),
	'customers.create': z.strictObject({
		body: z
			.strictObject({
				customer_type: z.enum(['individual', 'business']),
				...contact,
			})
			.refine(
				(v) =>
					v.customer_type === 'business'
						? Boolean(v.business_name)
						: Boolean(v.contact_first_name && v.contact_last_name),
				{
					path: ['customer_type'],
					message:
						'A business needs business_name, an individual contact_first_name and contact_last_name',
				},
			),
	}),
	'customers.update': z.strictObject({
		customer_id: segment,
		body: z.strictObject({
			customer_type: z.enum(['individual', 'business']),
			...contact,
			default_site_id: id.optional().describe('The primary site.'),
			site_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('Sites to add to the customer.'),
		}),
	}),
	'customers.delete': z.strictObject({
		customer_id: segment,
		hard_delete: strict.hard_delete,
	}),
	'departments.list': z.strictObject({ page: page }),
	'departments.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1).max(100),
			description: z.string().optional(),
		}),
	}),
	'departments.listUsers': z.strictObject({
		department_id: segment,
		page: page,
	}),
	'departments.addUser': z.strictObject({
		department_id: segment,
		body: z.strictObject({
			user_id: id,
			department_role: z.enum([
				'department_admin',
				'department_reporter',
				'department_user',
				'department_designer',
				'department_dispatcher',
			]),
		}),
	}),
	'dispatches.list': z
		.strictObject({
			user_id: id.optional(),
			department_id: id.optional(),
			form_id: id.optional(),
			project_id: id.optional(),
			status: z
				.enum(['unassigned', 'assigned', 'received', 'ready'])
				.optional(),
			start_date: when.optional().describe('Created from this time.'),
			end_date: when.optional(),
			scheduled_start_date: when
				.optional()
				.describe('Scheduled from this time.'),
			scheduled_end_date: when.optional(),
			page: page,
		})
		.refine(
			(v) =>
				v.user_id !== undefined ||
				v.department_id !== undefined ||
				v.form_id !== undefined,
			{ path: ['form_id'], message: 'Send user_id, department_id or form_id' },
		),
	'dispatches.get': z.strictObject({ dispatch_id: segment }),
	'dispatches.create': z.strictObject({
		body: z
			.strictObject({
				form_id: id,
				assignee_id: id
					.optional()
					.describe('Who gets it. Without it the dispatch stays unassigned.'),
				name: z.string().optional(),
				description: z.string().optional(),
				dispatch_type: z.enum([
					'immediate_dispatch',
					'scheduled_dispatch',
					'recurring_dispatch',
				]),
				department_id: id.optional(),
				customer_id: id.optional(),
				project_id: id.optional(),
				site_id: id.optional(),
				responses: z
					.array(
						response
							.omit({
								content_guid: true,
								content_guids: true,
								displayed: true,
							})
							.refine(field, {
								path: ['entry_id'],
								message: 'Send entry_id or entry_guid',
							}),
					)
					.default([]),
				send_notification: z
					.boolean()
					.optional()
					.describe('Push a notification to the phone.'),
				no_form_assignment: z
					.boolean()
					.optional()
					.describe('Allow someone the form is not assigned to.'),
				scheduled_at: slot.optional(),
				scheduled_end: slot.optional(),
				send_calendar_invite: z
					.boolean()
					.optional()
					.describe('Email a calendar invitation.'),
				reminder_interval: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe('Minutes before the start.'),
				repeat_interval: z
					.enum([
						'daily',
						'weekdays',
						'weekly',
						'monthly_day',
						'monthly_date',
						'yearly',
					])
					.optional(),
				repeat_ends_option: z.enum(['ends_after', 'ends_on']).optional(),
				repeat_ends_on: z
					.string()
					.regex(/^\d{1,2}\/\d{1,2}\/\d{4}$/)
					.refine(usDay, 'Use a date that exists')
					.optional()
					.describe('Such as 12/31/2026.'),
				repeat_occurrences: z.number().int().min(1).optional(),
			})
			.refine(
				(v) =>
					v.dispatch_type === 'immediate_dispatch' ||
					Boolean(v.scheduled_at && v.scheduled_end),
				{
					path: ['scheduled_at'],
					message: 'Send scheduled_at and scheduled_end',
				},
			)
			.refine(
				(v) =>
					v.dispatch_type !== 'recurring_dispatch' ||
					Boolean(
						v.repeat_interval &&
							(v.repeat_ends_option === 'ends_after'
								? v.repeat_occurrences
								: v.repeat_ends_option === 'ends_on' && v.repeat_ends_on),
					),
				{
					path: ['repeat_interval'],
					message: 'Send repeat_interval, repeat_ends_option and when it ends',
				},
			),
	}),
	'dispatches.markReceived': z.strictObject({ dispatch_id: segment }),
	'dispatches.delete': z.strictObject({
		dispatch_id: segment,
		hard_delete: strict.hard_delete,
	}),
	'forms.list': z.strictObject({
		assigned: z
			.boolean()
			.optional()
			.describe('Only the forms assigned to you.'),
		page: page,
	}),
	'forms.get': z.strictObject({
		form_id: segment,
		format: z
			.enum(['nested', 'flat', 'minimal', 'metadata'])
			.default('minimal'),
		version: z.literal('published').optional(),
	}),
	'forms.getBasicPdf': z.strictObject({ form_id: segment }),
	'forms.create': z.strictObject({ body: z.strictObject(formBody) }),
	'forms.update': z.strictObject({
		form_id: segment,
		body: z.strictObject({
			...formBody,
			status: z.enum(['pending', 'published', 'archived']),
		}),
	}),
	'forms.delete': z.strictObject({
		form_id: segment,
		hard_delete: strict.hard_delete,
	}),
	'forms.listAssignedUsers': z.strictObject({ form_id: segment, page: page }),
	'forms.assignUser': z.strictObject({
		form_id: segment,
		body: z.strictObject({
			user_id: id,
			department_id: id
				.optional()
				.describe('Needed when the company uses departments.'),
		}),
	}),
	'forms.unassignUser': z.strictObject({
		form_id: segment,
		user_id: segment,
		department_id: id
			.optional()
			.describe('Needed when the company uses departments.'),
	}),
	'forms.listSharedDepartments': z.strictObject({
		form_id: segment,
		page: page,
	}),
	'forms.shareWithDepartments': z.strictObject({
		form_id: segment,
		body: z.strictObject({ department_ids: z.array(id).min(1).max(50) }),
	}),
	'groups.list': z.strictObject({ department_id: id.optional(), page: page }),
	'groups.get': z.strictObject({ group_id: segment }),
	'groups.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().optional(),
			department_id: id.optional(),
		}),
	}),
	'groups.updateDetails': z.strictObject({
		group_id: segment,
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				description: z.string().optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'groups.replaceAssignments': z.strictObject({
		group_id: segment,
		body: z
			.strictObject({
				members: z
					.array(
						z
							.strictObject({ id: id.optional(), login: email.optional() })
							.refine((v) => v.id !== undefined || v.login !== undefined, {
								path: ['id'],
								message: 'Send id or login',
							}),
					)
					.optional(),
				assigned_forms: z
					.array(
						z
							.strictObject({
								id: id.optional(),
								root_version_id: id
									.optional()
									.describe('Assigns the version that is published now.'),
							})
							.refine(
								(v) => v.id !== undefined || v.root_version_id !== undefined,
								{ path: ['id'], message: 'Send id or root_version_id' },
							),
					)
					.optional(),
				send_notification: z
					.boolean()
					.optional()
					.describe('Tell the people it affects.'),
			})
			.refine((v) => Boolean(v.members || v.assigned_forms), {
				path: ['members'],
				message: 'Send members or assigned_forms',
			}),
	}),
	'groups.delete': z.strictObject({ group_id: segment }),
	'groups.assignForm': z.strictObject({
		group_id: segment,
		body: z
			.strictObject({
				id: id.optional(),
				root_version_id: id
					.optional()
					.describe('Assigns the version that is published now.'),
				send_notification: z
					.boolean()
					.optional()
					.describe('Tell the people it affects.'),
			})
			.refine((v) => v.id !== undefined || v.root_version_id !== undefined, {
				path: ['id'],
				message: 'Send id or root_version_id',
			}),
	}),
	'groups.removeForm': z.strictObject({ group_id: segment, form_id: segment }),
	'groups.addUser': z.strictObject({
		group_id: segment,
		body: z
			.strictObject({
				id: id.optional(),
				login: email.optional(),
				send_notification: z
					.boolean()
					.optional()
					.describe('Tell the people it affects.'),
			})
			.refine((v) => (v.id === undefined) !== (v.login === undefined), {
				path: ['id'],
				message: 'Send either id or login',
			}),
	}),
	'groups.removeUser': z.strictObject({ group_id: segment, user_id: segment }),
	'locations.list': z
		.strictObject({
			user_id: id.optional().describe('Without it you get everyone.'),
			start_date: when,
			end_date: when,
			use_created_at: z
				.boolean()
				.optional()
				.describe('Go by the time of upload instead of the time of the event.'),
			page: page,
		})
		.refine(
			(v) => {
				const days =
					(Date.parse(v.end_date) - Date.parse(v.start_date)) / 86400000;
				return days >= 0 && days <= 7;
			},
			{ path: ['end_date'], message: 'Choose seven days or less' },
		),
	'projects.list': z.strictObject({ page: page }),
	'projects.get': z.strictObject({ project_id: segment }),
	'projects.create': z.strictObject({
		body: z.strictObject({ name: z.string().min(1), ...job }),
	}),
	'projects.update': z.strictObject({
		project_id: segment,
		body: z.strictObject({ name: z.string().min(1), ...job }),
	}),
	'projects.delete': z.strictObject({
		project_id: segment,
		hard_delete: strict.hard_delete,
	}),
	'referenceData.list': z.strictObject({
		department_id: id.optional(),
		assigned: z
			.boolean()
			.optional()
			.describe('Only tables used by forms assigned to you.'),
		page: page,
	}),
	'referenceData.get': z.strictObject({
		reference_data_id: segment,
		format: z.enum(['rows', 'rows_with_index']).default('rows_with_index'),
		columns: z.array(z.number().int().min(0)).min(1).optional(),
	}),
	'referenceData.create': z.strictObject({
		body: z
			.strictObject({
				name: z.string().min(1),
				description: z.string().optional(),
				department_id: id
					.optional()
					.describe('Needed when the company uses departments.'),
				headers: z.array(z.string()).min(1),
				rows: z.array(z.array(z.union([z.string(), z.number()]).nullable())),
			})
			.refine((v) => v.rows.every((r) => r.length === v.headers.length), {
				path: ['rows'],
				message: 'Every row needs one cell for each header',
			}),
	}),
	'referenceData.updateRows': z.strictObject({
		reference_data_id: segment,
		body: z
			.strictObject({
				headers: z.array(z.string()).min(1),
				rows: z
					.array(z.array(z.union([z.string(), z.number()]).nullable()))
					.min(1),
			})
			.refine((v) => v.rows.every((r) => r.length === v.headers.length), {
				path: ['rows'],
				message: 'Every row needs one cell for each header',
			})
			.refine(keepsRows, {
				path: ['rows'],
				message: 'Use referenceData.deleteRows to remove a row',
			}),
	}),
	'referenceData.deleteRows': z.strictObject({
		reference_data_id: segment,
		body: z.strictObject({
			delete_rows: z
				.array(z.union([z.number().int().min(0), z.string().regex(/^\d+$/)]))
				.min(1),
		}),
	}),
	'referenceImages.list': z.strictObject({
		form_id: id.optional(),
		page: page,
	}),
	'reports.list': z.strictObject({ form_id: segment, page: page }),
	'reports.get': z.strictObject({ form_id: segment, report_id: segment }),
	'sites.list': z.strictObject({ page: page }),
	'sites.get': z.strictObject({ site_id: segment }),
	'sites.create': z.strictObject({
		body: z.strictObject({ name: z.string().min(1), ...place }),
	}),
	'sites.update': z.strictObject({
		site_id: segment,
		body: z.strictObject({ name: z.string().min(1), ...place }),
	}),
	'sites.delete': z.strictObject({
		site_id: segment,
		hard_delete: strict.hard_delete,
	}),
	'submissions.list': z
		.strictObject({
			form_id: id.optional().describe('Matches every version of the form.'),
			user_id: id.optional(),
			user_email: email.optional(),
			department_id: id.optional(),
			status: z
				.enum([
					'all',
					'completed',
					'deleted',
					'in-progress',
					'overdue',
					'rejected',
					'handed-off',
					'assigned',
					'unassigned',
					'custom',
					'saved-to-cloud',
					'unfinished',
				])
				.optional(),
			hand_off: z
				.string()
				.optional()
				.describe('The workflow state, for handed-off.'),
			custom_status: z.string().optional().describe('The label, for custom.'),
			start_date: when.optional(),
			end_date: when.optional(),
			page: page,
		})
		.refine(
			(v) => [v.form_id, v.user_id, v.user_email].some((x) => x !== undefined),
			{ path: ['form_id'], message: 'Send form_id, user_id or user_email' },
		)
		.refine((v) => v.user_id === undefined || v.user_email === undefined, {
			path: ['user_email'],
			message: 'Send either user_id or user_email',
		})
		.refine((v) => v.status !== 'handed-off' || Boolean(v.hand_off), {
			path: ['hand_off'],
			message: 'Send the workflow state',
		})
		.refine((v) => v.status !== 'custom' || Boolean(v.custom_status), {
			path: ['custom_status'],
			message: 'Send the label',
		}),
	'submissions.get': z.strictObject({
		submission_id: segment.describe(
			'The number or the GUID of the submission.',
		),
	}),
	'submissions.listRevisions': z.strictObject({
		submission_id: segment.describe(
			'The number or the GUID of the submission.',
		),
		page: page,
	}),
	'submissions.listDrafts': z.strictObject({ page: page }),
	'submissions.listUploads': z.strictObject({
		submission_id: segment.describe(
			'The number or the GUID of the submission.',
		),
		page: page,
	}),
	'submissions.saveNewDraft': z.strictObject({
		body: z.strictObject({
			guid: guid.describe(
				'A new GUID you make up. A second submission with it is refused, so nothing is sent twice.',
			),
			form: target,
			department_id: id.optional(),
			responses,
			...resume,
		}),
	}),
	'submissions.create': z.strictObject({
		body: z.strictObject({
			guid: guid.describe(
				'A new GUID you make up. A second submission with it is refused, so nothing is sent twice.',
			),
			form: target,
			department_id: id.optional(),
			responses,
			...resume,
			recipients: z
				.array(email)
				.optional()
				.describe('Email addresses that get a copy.'),
			next_assigned_workflow_user_id: id
				.nullable()
				.optional()
				.describe(
					'Assign it to this user. null puts it in the pool where anyone assigned to the form can claim it. Your own ID is ignored here, and the submission is finished and sent.',
				),
			workflow: workflowStep
				.omit({ handoff_rejected: true, handoff_rejected_note: true })
				.extend({ workflow_id: id })
				.optional(),
		}),
	}),
	'submissions.saveDraft': z.strictObject({
		submission_id: segment.describe(
			'The number or the GUID of the submission.',
		),
		body: z.strictObject({
			responses: z
				.array(
					change
						.omit({ delete: true })
						.refine(
							(v) => v.value_id !== undefined || v.entry_id !== undefined,
							{ path: ['value_id'], message: 'Send value_id or entry_id' },
						)
						.refine(
							(v) =>
								v.updated !== false ||
								(v.value_id !== undefined &&
									v.value === undefined &&
									!v.content_guid &&
									!v.content_guids),
							{
								path: ['updated'],
								message: 'Send only value_id with updated false',
							},
						),
				)
				.min(1),
			edit_guid,
			...resume,
		}),
	}),
	'submissions.update': z.strictObject({
		submission_id: segment.describe(
			'The number or the GUID of the submission.',
		),
		body: z.strictObject({
			responses: z
				.array(
					change
						.refine(
							(v) => v.value_id !== undefined || v.entry_id !== undefined,
							{ path: ['value_id'], message: 'Send value_id or entry_id' },
						)
						.refine(
							(v) =>
								v.updated !== false ||
								(v.value_id !== undefined &&
									v.value === undefined &&
									!v.content_guid &&
									!v.content_guids &&
									!v.delete),
							{
								path: ['updated'],
								message: 'Send only value_id with updated false',
							},
						),
				)
				.default([]),
			edit_guid,
		}),
	}),
	'submissions.replace': z.strictObject({
		submission_id: segment.describe(
			'The number or the GUID of the submission.',
		),
		body: z.strictObject({
			responses: z.array(
				change
					.refine((v) => v.value_id !== undefined || v.entry_id !== undefined, {
						path: ['value_id'],
						message: 'Send value_id or entry_id',
					})
					.refine(
						(v) =>
							v.updated !== false ||
							(v.value_id !== undefined &&
								v.value === undefined &&
								!v.content_guid &&
								!v.content_guids &&
								!v.delete),
						{
							path: ['updated'],
							message: 'Send only value_id with updated false',
						},
					),
			),
			edit_guid,
		}),
	}),
	'submissions.assign': z.strictObject({
		submission_id: segment.describe(
			'The number or the GUID of the submission.',
		),
		body: z.strictObject({
			next_assigned_workflow_user_id: id.nullable(),
			edit_guid,
		}),
	}),
	'submissions.advanceWorkflow': z.strictObject({
		submission_id: segment.describe(
			'The number or the GUID of the submission.',
		),
		body: z.strictObject({
			workflow: workflowStep.refine(
				(v) => v.handoff_id !== undefined || v.handoff_rejected === true,
				{
					path: ['handoff_id'],
					message: 'Send handoff_id or handoff_rejected',
				},
			),
			responses: z
				.array(
					change
						.refine(
							(v) => v.value_id !== undefined || v.entry_id !== undefined,
							{ path: ['value_id'], message: 'Send value_id or entry_id' },
						)
						.refine(
							(v) =>
								v.updated !== false ||
								(v.value_id !== undefined &&
									v.value === undefined &&
									!v.content_guid &&
									!v.content_guids &&
									!v.delete),
							{
								path: ['updated'],
								message: 'Send only value_id with updated false',
							},
						),
				)
				.optional(),
			edit_guid,
		}),
	}),
	'submissions.delete': z.strictObject({
		submission_id: segment,
		hard_delete: strict.hard_delete,
	}),
	'submissions.deleteValue': z.strictObject({
		submission_id: segment.describe(
			'The number or the GUID of the submission.',
		),
		value_id: segment.describe('The id of the response.'),
	}),
	'users.list': z.strictObject({
		enabled: z
			.boolean()
			.optional()
			.describe('Only users who can sign in, or only those who cannot.'),
		page: page,
	}),
	'users.get': z.strictObject({ user_id: segment }),
	'users.create': z.strictObject({
		body: z.strictObject({
			email,
			first_name: z.string().min(1),
			last_name: z.string().min(1),
			department_role: z.enum([
				'department_admin',
				'department_reporter',
				'department_user',
				'department_designer',
				'department_dispatcher',
			]),
			department_id: id
				.optional()
				.describe('Needed when the company uses departments.'),
			account_role: z.enum(['account_admin', 'account_reporter']).optional(),
			password: z
				.string()
				.min(1)
				.optional()
				.describe('Leave it out and GoCanvas makes one.'),
			phone: z.string().optional(),
			skip_welcome_email: z.boolean().optional(),
		}),
	}),
	'users.update': z.strictObject({
		user_id: segment,
		body: z
			.strictObject({
				first_name: z.string().min(1).optional(),
				last_name: z.string().min(1).optional(),
				phone: z.string().optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'users.setEnabled': z.strictObject({
		user_id: segment,
		body: z.strictObject({ enabled: z.boolean() }),
	}),
	'users.changePassword': z.strictObject({
		user_id: segment,
		body: z.strictObject({ password: z.string().min(1) }),
	}),
	'formWebhooks.list': z.strictObject({ form_id: segment, page: page }),
	'formWebhooks.get': z.strictObject({ form_id: segment, webhook_id: segment }),
	'formWebhooks.create': z.strictObject({
		form_id: segment,
		body: z.strictObject(hook),
	}),
	'formWebhooks.update': z.strictObject({
		form_id: segment,
		webhook_id: segment,
		body: z
			.strictObject({
				event_type: eventType.optional(),
				format: hook.format.optional(),
				push_url: callback.optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'formWebhooks.delete': z.strictObject({
		form_id: segment,
		webhook_id: segment,
		hard_delete: strict.hard_delete,
	}),
	'companyWebhooks.list': z.strictObject({ page: page }),
	'companyWebhooks.get': z.strictObject({ webhook_id: segment }),
	'companyWebhooks.create': z.strictObject({ body: z.strictObject(hook) }),
	'companyWebhooks.update': z.strictObject({
		webhook_id: segment,
		body: z
			.strictObject({
				event_type: eventType.optional(),
				format: hook.format.optional(),
				push_url: callback.optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'companyWebhooks.delete': z.strictObject({
		webhook_id: segment,
		hard_delete: strict.hard_delete,
	}),
	'formWebhooks.sendTest': z.strictObject({
		form_id: segment,
		webhook_id: segment,
	}),
	'workflows.list': z.strictObject({ page: page }),
	'workflows.get': z.strictObject({ workflow_id: segment }),
	'workflows.listSubmissions': z.strictObject({
		form_id: id.optional(),
		workflow_id: id.optional(),
		page: page,
	}),
	'workflows.listAvailableTasks': z.strictObject({ page: page }),
	'workflows.listHistory': z.strictObject({
		filter: z
			.string()
			.min(1)
			.optional()
			.describe('AssignedToMe, AssignedToSomeoneElse or Completed.'),
		page: page,
	}),
};
export const gocanvasEndpointOutputSchemas = {
	'account.get': z.looseObject({
		id: reference.nullish(),
		type: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		login: z.string().nullish(),
		phone: z.string().nullish(),
		address: z.string().nullish(),
		address2: z.string().nullish(),
		city: z.string().nullish(),
		state: z.string().nullish(),
		zip: z.string().nullish(),
		country: z.string().nullish(),
		enabled: z.boolean().nullish(),
		created_at: z.string().nullish(),
		company_id: reference.nullish(),
		company_name: z.string().nullish(),
		default_department_id: reference.nullish(),
		default_department_name: z.string().nullish(),
		default_department_role: z.string().nullish(),
	}),
	'account.getCapabilities': z.looseObject({
		hipaa_compliant: z.boolean().nullish(),
		dispatch_enabled: z.boolean().nullish(),
		workflow_enabled: z.boolean().nullish(),
		assignments_enabled: z.boolean().nullish(),
		mobile_annotations_enabled: z.boolean().nullish(),
		allow_admin_edit: z.boolean().nullish(),
		login_hours: numeric.nullish(),
		app_store: z.boolean().nullish(),
		partial_sign_up: z.boolean().nullish(),
		allow_purchase: z.boolean().nullish(),
		send_logs: z.boolean().nullish(),
		send_log_id: reference.nullish(),
		send_log_type: numeric.nullish(),
		show_workflow_history: z.boolean().nullish(),
		mobile_builder_enabled: z.boolean().nullish(),
		web_signup: z.boolean().nullish(),
		experiment: z.json().nullish(),
		last_sync: z.string().nullish(),
		trial: z.boolean().nullish(),
		logo_image_id: reference.nullish(),
		save_to_cloud_enabled: z.boolean().nullish(),
		follow_up_form_id: reference.nullish(),
		mfa_required: z.boolean().nullish(),
		mfa_factors: z.string().nullish(),
		attachment_size_limit: numeric.nullish(),
		video_size_limit_in_seconds: numeric.nullish(),
		tracking_events_enabled: z.boolean().nullish(),
		tracking_events_odo_capture: z.boolean().nullish(),
		tracker_sync_interval: numeric.nullish(),
		image_chunk_size_limit: numeric.nullish(),
		ref_data_columns_batch_size: numeric.nullish(),
		ref_images_batch_size: numeric.nullish(),
		icon_images_batch_size: numeric.nullish(),
		stc_batch_size: numeric.nullish(),
		handoffs_batch_size: numeric.nullish(),
		departments_enabled: z.boolean().nullish(),
		live_data_enabled: z.boolean().nullish(),
		follow_ups_enabled: z.boolean().nullish(),
	}),
	'customers.list': listed(customer),
	'customers.get': customer,
	'customers.create': customer,
	'customers.update': done,
	'customers.delete': done,
	'departments.list': listed(department),
	'departments.create': department,
	'departments.listUsers': listed(member),
	'departments.addUser': z.looseObject({
		type: z.string().nullish(),
		department_role: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		user_id: reference.nullish(),
		department_id: reference.nullish(),
		already_existed: z.boolean().nullish(),
	}),
	'dispatches.list': listed(dispatch),
	'dispatches.get': dispatch,
	'dispatches.create': dispatch,
	'dispatches.markReceived': dispatch,
	'dispatches.delete': done,
	'forms.list': listed(form),
	'forms.get': form.extend({
		sections: z.array(z.json()).nullish(),
		sheets: z.array(z.json()).nullish(),
		entries: z.array(z.json()).nullish(),
	}),
	'forms.getBasicPdf': z.looseObject({
		id: reference.nullish(),
		form_id: reference.nullish(),
		virus_scan_complete: z.boolean().nullish(),
		base64: z.string().nullish(),
		pages: z.array(z.json()).nullish(),
		elements: z.array(z.json()).nullish(),
		layouts: z.array(z.json()).nullish(),
	}),
	'forms.create': form,
	'forms.update': form,
	'forms.delete': done,
	'forms.listAssignedUsers': listed(assigned),
	'forms.assignUser': z.looseObject({
		type: z.string().nullish(),
		form_id: reference.nullish(),
		user_id: reference.nullish(),
		department_id: reference.nullish(),
	}),
	'forms.unassignUser': done,
	'forms.listSharedDepartments': listed(department),
	'forms.shareWithDepartments': z.array(department),
	'groups.list': listed(group),
	'groups.get': group,
	'groups.create': group,
	'groups.updateDetails': group,
	'groups.replaceAssignments': group,
	'groups.delete': done,
	'groups.assignForm': done,
	'groups.removeForm': done,
	'groups.addUser': done,
	'groups.removeUser': done,
	'locations.list': listed(location),
	'projects.list': listed(project),
	'projects.get': project,
	'projects.create': project,
	'projects.update': done,
	'projects.delete': done,
	'referenceData.list': listed(referenceData),
	'referenceData.get': referenceData,
	'referenceData.create': referenceData,
	'referenceData.updateRows': referenceData,
	'referenceData.deleteRows': referenceData,
	'referenceImages.list': listed(image),
	'reports.list': listed(report),
	'reports.get': report,
	'sites.list': listed(site),
	'sites.get': site,
	'sites.create': site,
	'sites.update': done,
	'sites.delete': done,
	'submissions.list': listed(submission),
	'submissions.get': submission,
	'submissions.listRevisions': listed(revision),
	'submissions.listDrafts': listed(save),
	'submissions.listUploads': z.union([
		listed(upload),
		z.looseObject({
			values: z.array(upload),
			page: z.number().optional(),
			pages: z.number().optional(),
			total: z.number().optional(),
		}),
	]),
	'submissions.saveNewDraft': submission,
	'submissions.create': submission,
	'submissions.saveDraft': submission,
	'submissions.update': submission,
	'submissions.replace': submission,
	'submissions.assign': submission,
	'submissions.advanceWorkflow': submission,
	'submissions.delete': done,
	'submissions.deleteValue': z.null(),
	'users.list': listed(user),
	'users.get': user,
	'users.create': user,
	'users.update': z.union([user, done]),
	'users.setEnabled': z.union([user, done]),
	'users.changePassword': z.null(),
	'formWebhooks.list': listed(webhook),
	'formWebhooks.get': webhook,
	'formWebhooks.create': webhook,
	'formWebhooks.update': done,
	'formWebhooks.delete': done,
	'companyWebhooks.list': listed(webhook),
	'companyWebhooks.get': webhook,
	'companyWebhooks.create': webhook,
	'companyWebhooks.update': done,
	'companyWebhooks.delete': done,
	'formWebhooks.sendTest': z.looseObject({
		message: z.string().nullish(),
		response_code: numeric.nullish(),
		response_body: z.string().nullish(),
		test_payload: z.json().nullish(),
	}),
	'workflows.list': z.looseObject({
		workflows: z.array(workflow),
		available_tasks: z.looseObject({ count: numeric.nullish() }).nullish(),
		page: z.number().optional(),
		pages: z.number().optional(),
		total: z.number().optional(),
	}),
	'workflows.get': workflow,
	'workflows.listSubmissions': listed(workflowSubmission),
	'workflows.listAvailableTasks': listed(task),
	'workflows.listHistory': listed(workflowSubmission),
};
