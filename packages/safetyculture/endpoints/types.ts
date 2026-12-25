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
const moment = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)?$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	);
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const some = <T extends z.ZodType>(schema: T) =>
	schema.refine(
		// An update without a single field would change nothing and still look done.
		(v) => Object.values(v as object).some((x) => x !== undefined),
		'Send at least one field',
	);
// The reference gives no shape for these replies, only that the request worked. A
// blank answer to a finished change is fine too.
const undocumented = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
const ids = z.array(z.string().min(1)).min(1).max(100);
const size = z
	.number()
	.int()
	.min(1)
	.max(100)
	.optional()
	.describe('How many to return, up to 100.');
const next = z
	.string()
	.optional()
	.describe('next_page_token of the page before.');
const uuidValue = z.strictObject({ value: z.string().min(1) });
const person = z.strictObject({
	collaborator_id: z.string().min(1).describe('UUID of the user or group.'),
	collaborator_type: z.enum(['USER', 'GROUP']),
	assigned_role: z.literal('ASSIGNEE'),
});
const among = z.strictObject({
	operator: z.literal('FILTER_OPERATOR_IN'),
	value: ids,
});
const within = z.strictObject({
	from: moment.optional(),
	to: moment.optional(),
});
const answer = z.strictObject({
	item_id: z
		.string()
		.min(1)
		.describe('From items or header_items of the inspection or template.'),
	label: z.string().optional(),
	type: z.enum([
		'text',
		'textsingle',
		'address',
		'datetime',
		'question',
		'list',
		'checkbox',
		'slider',
		'switch',
	]),
	responses: z.strictObject({
		text: z.string().optional(),
		value: z
			.string()
			.optional()
			.describe('For sliders, checkboxes and switches.'),
		datetime: moment.optional(),
		location_text: z.string().optional(),
		selected: z
			.array(z.looseObject({ id: z.string().min(1) }))
			.optional()
			.describe('The chosen options, by ID.'),
		note: z.string().optional(),
	}),
});
const fieldValue = z.strictObject({
	name: z.string().optional(),
	field_id: z.string().optional().describe('From assets.listFields.'),
	string_value: z.string().optional(),
	timestamp_value: moment.optional(),
	money_value: z.record(z.string(), z.json()).optional(),
});
const inShareInspectionRequestShare = z.strictObject({
	id: identifier.describe('The id of the user or group to share with.'),
	permission: z
		.enum(['view', 'edit', 'delete'])
		.describe('The permissions to grant the user or group.'),
});
const inTypeFilter = z.strictObject({
	not: z
		.boolean()
		.optional()
		.describe(
			'Whether to include or exclude the specified value. `not=true` will exclude the filter value from the result set. Deprecated. Support for this field will be removed in future. Use inclusive filtering only.',
		),
	type_id: identifier.optional().describe('Filter by asset type ID.'),
});
const inFieldAttributeFilter = z.strictObject({
	field_id: identifier
		.optional()
		.describe(
			'Field UUID. Stable across renames; preferred for production integrations.',
		),
	field_name: z
		.string()
		.optional()
		.describe(
			"Field name as returned by ListFields. Resolved against the org's field catalogue at request time. Unknown names return InvalidArgument.",
		),
	values: z
		.array(z.string())
		.optional()
		.describe(
			'Values to match. Matched with ANY (OR) semantics — a user is included if they hold any of these values for the specified field. Maximum 100 values. Required unless timestamp_range is set; the two are mutually exclusive.',
		),
	timestamp_range: z
		.strictObject({
			from: moment
				.optional()
				.describe('Inclusive lower bound (>=). Omit for an open lower bound.'),
			to: moment
				.optional()
				.describe('Inclusive upper bound (<=). Omit for an open upper bound.'),
		})
		.optional()
		.describe(
			'Inclusive datetime range for TIMESTAMP fields only. Mutually exclusive with values; at least one of from/to must be set. Bounds are absolute UTC instants compared against the stored value. Caller-timezone / wall-clock ranges are out of scope; use an absolute instant.',
		),
});

const inspectionsSearchInput = z.strictObject({
	field: z
		.array(z.enum(['audit_id', 'modified_at', 'template_id']))
		.min(1)
		.optional()
		.describe('What to return. Left out, only audit_id.')
		.describe(
			'The fields to return. Defaults to just `audit_id`. - audit_id: Include `audit_id` in the response. - modified_at: Include `modified_at` in the response. - template_id: Include `template_id` in the response.',
		),
	order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe(
			'The order to return results in. - asc: Ascending order. - desc: Descending order. The default is asc.',
		),
	modified_after: moment
		.optional()
		.describe('Filter inspections modified after this date time.'),
	modified_before: moment
		.optional()
		.describe('Filter inspections modified before this date time.'),
	template: z
		.array(z.string())
		.min(1)
		.optional()
		.describe('Filter to inspections conducted from these templates.'),
	archived: z
		.enum(['false', 'true', 'both'])
		.optional()
		.describe(
			'Filter results by archived status. Default is `false`. - false: Only unarchived inspections. - true: Only archived inspections. - both: Both unarchived and archived inspections.',
		),
	completed: z
		.enum(['both', 'false', 'true'])
		.optional()
		.describe(
			'Filter results by completed status. Default is `both`. - both: Both complete and incomplete inspections. - false: Only incomplete inspections. - true: Only complete inspections.',
		),
	owner: z
		.enum(['all', 'me', 'other'])
		.optional()
		.describe(
			'Filter results by owner. Default is `all`. - all: Owned by anyone. - me: Only owned by the requesting user - other: Only owned by other users.',
		),
	limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe('Limit the number of results returned. Default is `100`.'),
});
const inspectionsGetDetailsInput = z.strictObject({
	id: segment.describe('The ID for the inspection.'),
});
const inspectionsGetAnswersInput = z.strictObject({
	id: segment.describe('The unique identifier for the inspection'),
});
const inspectionsGetLegacyInput = z.strictObject({
	audit_id: segment.describe('The ID of the inspection to retrieve.'),
});
const inspectionsStartInput = z.strictObject({
	body: z.strictObject({
		template_id: z.string().min(1),
		header_items: z.array(answer).optional(),
		items: z.array(answer).optional(),
	}),
});
const inspectionsSetAnswersInput = z.strictObject({
	audit_id: segment.describe('The ID of the inspection to update.'),
	body: z
		.strictObject({
			archived: z.boolean(),
			header_items: z.array(answer).optional(),
			items: z.array(answer).optional(),
		})
		.refine((v) => Boolean(v.header_items?.length || v.items?.length), {
			path: ['items'],
			message: 'Send at least one answer',
		}),
});
const inspectionsCloneInput = z.strictObject({
	inspection_id: segment.describe('Required. Inspection ID to copy from'),
	body: z.strictObject({}).default({}),
});
const inspectionsCompleteInput = z.strictObject({
	inspection_id: segment.describe(
		'The unique identifier for the inspection to complete.',
	),
	body: z.strictObject({}).default({}),
});
const inspectionsSetSiteInput = z.strictObject({
	inspection_id: segment.describe('The ID of the inspection'),
	body: z.strictObject({ site_id: identifier.describe('The ID of the site') }),
});
const inspectionsSetOwnerInput = z.strictObject({
	inspection_id: segment.describe('The unique identifier for the inspection'),
	body: z.strictObject({
		owner_id: identifier.describe('The unique identifier for the new owner'),
	}),
});
const inspectionsArchiveInput = z.strictObject({
	inspection_id: segment.describe('The unique identifier for the inspection'),
	body: z.strictObject({}).default({}),
});
const inspectionsRestoreInput = z.strictObject({
	inspection_id: segment.describe('The unique identifier for the inspection'),
});
const inspectionsDeleteInput = z.strictObject({
	id: segment.describe('The unique identifier for the inspection'),
});
const inspectionsGetAccessInput = z.strictObject({
	inspection_id: segment.describe('The unique identifier for the inspection'),
});
const inspectionsSetAccessInput = z.strictObject({
	inspection_id: segment.describe('The unique identifier for the inspection'),
	body: z.strictObject({
		owner_id: z.string().min(1),
		permissions: z.array(
			z.strictObject({
				actor: z
					.record(z.string(), z.record(z.string(), z.json()))
					.describe(
						'One of {"user":{"user_id":"…"}}, {"group":{"group_id":"…"}}, {"everyone":{}}, {"selected_site":{}} and {"site_intersection":{"group_id":"…"}}. everyone means the whole organization.',
					),
				access_level: z.enum([
					'ACCESS_LEVEL_NONE',
					'ACCESS_LEVEL_VIEW',
					'ACCESS_LEVEL_VIEW_EDIT',
					'ACCESS_LEVEL_VIEW_EDIT_DELETE',
				]),
			}),
		),
	}),
});
const inspectionsShareInput = z.strictObject({
	audit_id: segment.describe('The id of the inspection to share.'),
	body: z.strictObject({
		shares: z
			.array(inShareInspectionRequestShare)
			.min(1)
			.describe('The users and groups to share with.'),
	}),
});
const inspectionsRemoveAccessInput = z.strictObject({
	inspection_id: segment.describe('The unique identifier for the inspection'),
	removed_user_id: segment.describe(
		'The unique identifier of the user to remove access from',
	),
	new_owner_id: identifier
		.optional()
		.describe(
			'The unique identifier for a new owner of this inspection. Required when removing the current owner (when the inspection is owned by `removed_user_id`). If the inspection is not owned by `removed_user_id`, this field is optional and ownership will not be changed.',
		),
});
const inspectionsGetAppLinkInput = z.strictObject({
	audit_id: segment.describe(
		'The id of the inspection to retrieve a deep link for.',
	),
	body: z.strictObject({}).default({}),
});
const inspectionsRevealReportLinkInput = z.strictObject({
	audit_id: segment.describe(
		'The id of the inspection to retrieve a web report link for.',
	),
});
const inspectionsDeleteReportLinkInput = z.strictObject({
	audit_id: segment.describe(
		'The id of the inspection to delete a web report link for.',
	),
});
const inspectionsExportInput = z.strictObject({
	body: z.strictObject({
		export_data: z
			.array(
				z.strictObject({
					inspection_id: z.string().min(1),
					lang: z.string().optional().describe('Such as en-US.'),
					preference_id: z.string().optional(),
				}),
			)
			.min(1)
			.max(1)
			.describe('List of report configurations'),
		type: z
			.enum(['DOCUMENT_TYPE_PDF', 'DOCUMENT_TYPE_WORD'])
			.describe('The requested file type for the export'),
		timezone: z
			.string()
			.optional()
			.describe('Sets the timezone for bulk exporting file name'),
		regenerate: z
			.boolean()
			.optional()
			.describe(
				'Indicate whether to by pass any caching and regenerate the report from the latest data. This flag would only take effect for authorized user.',
			),
	}),
});
const mediaGetDownloadInput = z.strictObject({
	id: segment.describe('The unique identifier for the media item.'),
	token: z
		.string()
		.min(1)
		.describe('The given token, unique for each media item, to grant access.'),
	download_as_attachment_name: z
		.string()
		.optional()
		.describe(
			'Indicates the object should be downloaded as an attachment and saved with the given name. At the least, the file name should contain a name plus a 3-letter file extension e.g. test.png, conditions.pdf, a.jpg.',
		),
	media_type: z
		.enum([
			'MEDIA_TYPE_IMAGE',
			'MEDIA_TYPE_VIDEO',
			'MEDIA_TYPE_PDF',
			'MEDIA_TYPE_DOCX',
			'MEDIA_TYPE_XLSX',
			'MEDIA_TYPE_PPTX',
			'MEDIA_TYPE_CSV',
			'MEDIA_TYPE_MODEL_3D',
		])
		.optional()
		.describe(
			'The media type associated with the download request. - MEDIA_TYPE_IMAGE: An image file (GIF, JPG, PNG, WEBP). - MEDIA_TYPE_VIDEO: A video file (MP4, MOV). - MEDIA_TYPE_PDF: A PDF document. - MEDIA_TYPE_DOCX: A Microsoft Word document (DOCX, DOC). - MEDIA_TYPE_XLSX: A Microsoft Excel spreadsheet (XLSX, XLS). - MEDIA_TYPE_CSV: A CSV file.',
		),
});
const templatesSearchInput = z.strictObject({
	limit: z
		.number()
		.int()
		.optional()
		.describe('Limit the number of results returned. Default is `1000`.'),
	field: z
		.array(z.enum(['template_id', 'name', 'modified_at', 'created_at']))
		.min(1)
		.optional()
		.describe(
			'The fields to return. Defaults to just `audit_id`. - template_id: Include `template_id` in the response. - name: Include `name` in the response. - modified_at: Include `modified_at` in the response. - created_at: Include `modified_at` in the response.',
		),
	order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe(
			'The order to return results in. - asc: Order by `modified_at` in ascending order. - desc: Order by `modified_at` in descending order. The default is asc.',
		),
	modified_after: moment
		.optional()
		.describe('Filter results modified after this date time.'),
	modified_before: moment
		.optional()
		.describe('Filter results modified before this date time.'),
	archived: z
		.enum(['false', 'true', 'both'])
		.optional()
		.describe(
			'Filter results by archived status. - false: Only include unarchived templates. - true: Only include archived templates. - both: Include both archived and unarchived templates. The default is false.',
		),
	owner: z
		.enum(['all', 'me', 'other'])
		.optional()
		.describe(
			'Filter results by owner. - all: Include all templates. - me: Only include templates owned by the requesting user. - other: Only include templates owned by other users. The default is all.',
		),
});
const templatesGetInput = z.strictObject({
	template_id: segment.describe('Unique template id'),
	locale: z
		.string()
		.optional()
		.describe('The preferred locale of the template.'),
});
const templatesArchiveInput = z.strictObject({
	template_id: segment.describe('The unique identifier for the template'),
	body: z.strictObject({}).default({}),
});
const templatesRestoreInput = z.strictObject({
	template_id: segment.describe('The unique identifier for the template'),
});
const templatesDeleteInput = z.strictObject({
	template_id: segment.describe('The unique identifier for the template'),
});
const actionsListInput = z.strictObject({
	body: z.strictObject({
		page_size: size
			.optional()
			.describe(
				"Optional. Number of actions to be returned in a single request. Maximum 100. Non-positive values are ignored. The presence of `next_page_token` in the response indicates that more results might be available. For example: '20'.",
			),
		page_token: next
			.optional()
			.describe(
				"Optional. If present, then retrieve the next batch of results from the preceding call to this method. `page_token` must be the value of `next_page_token` from the previous response. The values of other method parameters should be identical to those in the previous call. For example: 'ODFBMzQ3MDYtNzQxNy00RDZGLThDNjE1MEFDMkM4MTQ3NDQ='.",
			),
		sort_field: z
			.enum(['PRIORITY', 'DATE_DUE', 'CREATED_AT', 'MODIFIED_AT'])
			.optional()
			.describe('Optional. Which field to use for sorting.'),
		sort_direction: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Optional. Direction for sorting.'),
		task_filters: z
			.array(
				z.strictObject({
					status_id: among.optional(),
					priority_id: among.optional(),
					site_id: among.optional(),
					template_id: among.optional(),
					inspection_id: among.optional(),
					creator_id: among.optional(),
					asset_id: among.optional(),
					label_id: among.optional(),
					task_id: among.optional(),
				}),
			)
			.max(20)
			.optional()
			.describe(
				'Each filter names one field, such as {"status_id":{"operator":"FILTER_OPERATOR_IN","value":["17e793a1-26a3-4ecd-99ca-f38ecc6eaa2e"]}}.',
			)
			.optional()
			.describe(
				'Optional. The array of filters to apply in your request. You can apply multiple filters in a single request.',
			),
		include_custom_field_values: z
			.boolean()
			.optional()
			.describe('Include custom field values for actions'),
	}),
});
const actionsGetInput = z.strictObject({
	id: segment.describe('ID to query data for'),
});
const actionsCreateInput = z.strictObject({
	body: z.strictObject({
		title: z
			.string()
			.min(1)
			.max(255)
			.describe(
				'Required. Title of the action Title is limited to only 255 characters max.',
			),
		description: z
			.string()
			.max(30000)
			.optional()
			.describe('Description of the action (maximum 30000 characters).'),
		collaborators: z
			.array(person)
			.max(50)
			.optional()
			.describe('The collaborators involved into this action.'),
		priority_id: identifier
			.optional()
			.describe(
				"ID of the action's priority If not set, this action will be stored with the default priority(none).",
			),
		status_id: z
			.string()
			.min(1)
			.describe(
				'To do 17e793a1-26a3-4ecd-99ca-f38ecc6eaa2e, in progress 20ce0cb1-387a-47d4-8c34-bc6fd3be0e27, complete 7223d809-553e-4714-a038-62dc98f3fbf3, cannot do 06308884-41c2-4ee0-9da7-5676647d3d75.',
			)
			.optional()
			.describe(
				"ID of the action's status If not set, this action will be stored with the default status(to do).",
			),
		due_at: moment.optional().describe('Date/time this action is due'),
		inspection_id: identifier
			.optional()
			.describe(
				'ID of the inspection the action belongs to If not set, this action is a standalone action and the inspection ID will be null.',
			),
		inspection_item_id: identifier
			.optional()
			.describe('ID of the item in the inspection associated with the action'),
		template_id: identifier
			.optional()
			.describe(
				'If a template ID is provided then an inspection ID must be provided. If not set, this action is a standalone action and the template ID will be null.',
			),
		site_id: identifier
			.optional()
			.describe('ID of the Site associated with the action.'),
		asset_id: identifier
			.optional()
			.describe('ID of the Asset associated with the action'),
		label_ids: z
			.array(identifier)
			.optional()
			.describe('IDs of the labels associated with the action.'),
		suppress_create_notifications: z
			.literal(true)
			.describe(
				'Optional. If true, no notifications are sent for the creation of this action (for example, the notification to assignees). Defaults to false. This only applies to the creation of the action. Due date reminders and notifications for later updates to the action are not affected.',
			),
	}),
});
const actionsCreateAndNotifyInput = z.strictObject({
	body: z.strictObject({
		title: z
			.string()
			.min(1)
			.max(255)
			.describe(
				'Required. Title of the action Title is limited to only 255 characters max.',
			),
		description: z
			.string()
			.max(30000)
			.optional()
			.describe('Description of the action (maximum 30000 characters).'),
		collaborators: z
			.array(person)
			.max(50)
			.optional()
			.describe('The collaborators involved into this action.'),
		priority_id: identifier
			.optional()
			.describe(
				"ID of the action's priority If not set, this action will be stored with the default priority(none).",
			),
		status_id: z
			.string()
			.min(1)
			.describe(
				'To do 17e793a1-26a3-4ecd-99ca-f38ecc6eaa2e, in progress 20ce0cb1-387a-47d4-8c34-bc6fd3be0e27, complete 7223d809-553e-4714-a038-62dc98f3fbf3, cannot do 06308884-41c2-4ee0-9da7-5676647d3d75.',
			)
			.optional()
			.describe(
				"ID of the action's status If not set, this action will be stored with the default status(to do).",
			),
		due_at: moment.optional().describe('Date/time this action is due'),
		inspection_id: identifier
			.optional()
			.describe(
				'ID of the inspection the action belongs to If not set, this action is a standalone action and the inspection ID will be null.',
			),
		inspection_item_id: identifier
			.optional()
			.describe('ID of the item in the inspection associated with the action'),
		template_id: identifier
			.optional()
			.describe(
				'If a template ID is provided then an inspection ID must be provided. If not set, this action is a standalone action and the template ID will be null.',
			),
		site_id: identifier
			.optional()
			.describe('ID of the Site associated with the action.'),
		asset_id: identifier
			.optional()
			.describe('ID of the Asset associated with the action'),
		label_ids: z
			.array(identifier)
			.optional()
			.describe('IDs of the labels associated with the action.'),
		suppress_create_notifications: z
			.literal(false)
			.describe(
				'Optional. If true, no notifications are sent for the creation of this action (for example, the notification to assignees). Defaults to false. This only applies to the creation of the action. Due date reminders and notifications for later updates to the action are not affected.',
			),
	}),
});
const actionsSetTitleInput = z.strictObject({
	task_id: segment.describe('Required. The UUID of the task being updated.'),
	body: z.strictObject({
		title: z
			.string()
			.min(1)
			.max(255)
			.describe(
				'Required. The new title for the task. The title must be between 0 and 255 characters.',
			),
	}),
});
const actionsSetDescriptionInput = z.strictObject({
	task_id: segment.describe('Required. The UUID of the task being updated.'),
	body: z.strictObject({
		description: z
			.string()
			.max(30000)
			.describe('Required. The new description for the task.'),
	}),
});
const actionsSetStatusInput = z.strictObject({
	task_id: segment.describe(
		"Required. The ID of the action or issue you're updating.",
	),
	body: z.strictObject({
		status_id: z
			.string()
			.min(1)
			.describe(
				'To do 17e793a1-26a3-4ecd-99ca-f38ecc6eaa2e, in progress 20ce0cb1-387a-47d4-8c34-bc6fd3be0e27, complete 7223d809-553e-4714-a038-62dc98f3fbf3, cannot do 06308884-41c2-4ee0-9da7-5676647d3d75.',
			)
			.describe(
				'Required. The ID of the status you\'re updating the action or issue to. An issue can be in an "Open" or "Resolved" status, where each status is represented by hardcoded UUID values. Issue statuses: - Open: `547ed646-5e34-4732-bb54-a199d304368a`. - Resolved: `450484b1-56cd-4784-9b49-a3cf97d0c0ad`.',
			),
	}),
});
const actionsSetPriorityInput = z.strictObject({
	task_id: segment.describe('Required. The UUID of the task being updated.'),
	body: z.strictObject({
		priority_id: identifier.describe(
			'Required. The new priority UUID for the task.',
		),
	}),
});
const actionsSetDueDateInput = z.strictObject({
	task_id: segment.describe('Required. The UUID of the task being updated'),
	body: z.strictObject({
		due_at: moment.describe(
			'Optional. Date/time this task is due. If this is empty, "due at" will be unset.',
		),
	}),
});
const actionsSetAssigneesInput = z.strictObject({
	task_id: segment.describe(
		'Required. The unique identifier for the task to be updated.',
	),
	body: z.strictObject({
		assignees: z
			.array(person)
			.describe('Required. The assignees to be assigned to the task.'),
	}),
});
const actionsSetSiteInput = z.strictObject({
	task_id: segment.describe('Required. The UUID of the task being updated.'),
	body: z.strictObject({
		site_id: uuidValue.describe(
			'Optional. The new site UUID for the task. If this is empty, the site will be unset. Use the `GetFolders` endpoint to get the available sites.',
		),
	}),
});
const actionsSetAssetInput = z.strictObject({
	task_id: segment.describe('Required. The UUID of the task being updated.'),
	body: z.strictObject({
		asset_id: uuidValue.describe(
			'Optional. The new asset UUID for the task. If this is empty, the asset will be unset.',
		),
	}),
});
const actionsSetLabelsInput = z.strictObject({
	action_id: segment.describe(
		'action_id is the ID of the action to be updated.',
	),
	body: z.strictObject({
		label_ids: z
			.array(identifier)
			.describe(
				'The list of label IDs to associate with the action. Multiple labels can be added. Note: Sending an empty list for `label_ids` will remove all labels currently associated with the action.',
			),
	}),
});
const actionsListLabelsInput = z.strictObject({});
const actionsListTypesInput = z.strictObject({
	include_stats: z
		.boolean()
		.optional()
		.describe(
			'When true, the response includes active task and schedule counts for each action type. Defaults to false.',
		),
});
const actionsCreateLinkInput = z.strictObject({
	task_id: segment.describe('Required. The unique identifier for the action'),
	body: z.strictObject({}).default({}),
});
const actionsDeleteLinkInput = z.strictObject({
	task_id: segment.describe('Required. The unique identifier for the action'),
});
const actionsDeleteManyInput = z.strictObject({
	body: z.strictObject({
		ids: ids.describe('The list of action ids to be deleted'),
	}),
});
const issuesListInput = z.strictObject({
	body: z.strictObject({
		page_size: size
			.optional()
			.describe(
				'Optional. Number of issues to be returned in a single request. This must be a value between 1 and 100, any values outside of this range will be ignored. The presence of `next_page_token` in the response indicates that more results might be available.',
			),
		page_token: next
			.optional()
			.describe(
				"Optional. If present, then retrieve the next batch of results from the preceding call to this method. `page_token` must be the value of `next_page_token` from the previous response. The values of other method parameters should be identical to those in the previous call. For example: 'ODFBMzQ3MDYtNzQxNy00RDZGLThDNjE1MEFDMkM4MTQ3NDQ='",
			),
		sort_field: z
			.enum([
				'PRIORITY',
				'DATE_DUE',
				'CREATED_AT',
				'MODIFIED_AT',
				'OCCURRED_AT',
			])
			.optional()
			.describe('Optional. Which field to use for sorting.'),
		sort_direction: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Optional. Direction for sorting.'),
		filters: z
			.array(
				z.strictObject({
					status_id: among.optional(),
					priority_id: among.optional(),
					category_id: among.optional(),
					site_id: among.optional(),
					assignee_id: among.optional(),
					creator_id: among.optional(),
					task_id: among.optional(),
					asset_id: among.optional(),
				}),
			)
			.max(20)
			.optional()
			.describe(
				'Each filter names one field, such as {"category_id":{"operator":"FILTER_OPERATOR_IN","value":["…"]}}.',
			)
			.optional()
			.describe(
				'Optional. An array of filters can be provided in the request to filter the issues.',
			),
	}),
});
const issuesGetInput = z.strictObject({
	id: segment.describe(
		'Required. The unique ID of the incident to retrieve. Can either be a uuid or a org level unique incident id. Example: IS-4352',
	),
});
const issuesGetAnswersInput = z.strictObject({
	incident_id: segment.describe('The ID of the issue.'),
});
const issuesListCategoriesInput = z.strictObject({
	search: z
		.string()
		.optional()
		.describe('Search used to search for specific named categories'),
	page_token: z
		.string()
		.optional()
		.describe('Page token used to scroll for the next set of categories'),
	page_size: z
		.number()
		.int()
		.optional()
		.describe('Number of categories to respond with'),
});
const issuesCreateInput = z.strictObject({
	body: z.strictObject({
		title: z
			.string()
			.min(1)
			.max(255)
			.describe(
				'Required. Title of the incident Title is limited to only 255 characters max',
			),
		category_id: identifier.describe(
			"Required. ID of the incident's category If not set, this incident will be stored with the default category(None)",
		),
		site_id: identifier
			.optional()
			.describe(
				'Optional. ID of the site to associate with the incident. If not provided, no site will be associated with the incident.',
			),
		description: z
			.string()
			.max(500)
			.optional()
			.describe('Optional. Description of the issue (maximum 500 characters).'),
		questions_and_answers: z
			.array(
				z.strictObject({
					question_id: z.string().min(1),
					answer_text: z.strictObject({ text: z.string().min(1) }).optional(),
					answer_multiple_choice: z
						.strictObject({
							id: z.string().min(1),
							text: z.string().optional(),
						})
						.optional(),
				}),
			)
			.describe('Answers to the questions of the category.')
			.optional()
			.describe(
				'Optional. An array of all, if any, custom questions that have been answered for this issue.',
			),
		occurred_at: moment
			.optional()
			.describe('Optional. Date and time this incident occurred at'),
		asset_id: identifier
			.optional()
			.describe('Optional. The ID of the asset associated with this incident.'),
	}),
});
const issuesSetTitleInput = z.strictObject({
	task_id: segment.describe('Required. The UUID of the task being updated.'),
	body: z.strictObject({
		title: z
			.string()
			.min(1)
			.max(255)
			.describe(
				'Required. The new title for the task. The title must be between 0 and 255 characters.',
			),
	}),
});
const issuesSetDescriptionInput = z.strictObject({
	task_id: segment.describe('Required. The UUID of the task being updated.'),
	body: z.strictObject({
		description: z
			.string()
			.max(500)
			.describe('Required. The new description for the task.'),
	}),
});
const issuesSetStatusInput = z.strictObject({
	task_id: segment.describe(
		"Required. The ID of the action or issue you're updating.",
	),
	body: z.strictObject({
		status_id: z
			.enum([
				'547ed646-5e34-4732-bb54-a199d304368a',
				'450484b1-56cd-4784-9b49-a3cf97d0c0ad',
			])
			.describe(
				'Open 547ed646-5e34-4732-bb54-a199d304368a, resolved 450484b1-56cd-4784-9b49-a3cf97d0c0ad.',
			)
			.describe(
				'Required. The ID of the status you\'re updating the action or issue to. An issue can be in an "Open" or "Resolved" status, where each status is represented by hardcoded UUID values. Issue statuses: - Open: `547ed646-5e34-4732-bb54-a199d304368a`. - Resolved: `450484b1-56cd-4784-9b49-a3cf97d0c0ad`.',
			),
	}),
});
const issuesSetPriorityInput = z.strictObject({
	task_id: segment.describe('Required. The UUID of the task being updated.'),
	body: z.strictObject({
		priority_id: identifier.describe(
			'Required. The new priority UUID for the task.',
		),
	}),
});
const issuesSetDueDateInput = z.strictObject({
	task_id: segment.describe('Required. The UUID of the task being updated'),
	body: z.strictObject({
		due_at: moment.describe(
			'Optional. Date/time this task is due. If this is empty, "due at" will be unset.',
		),
	}),
});
const issuesSetCategoryInput = z.strictObject({
	task_id: segment.describe('Required. The UUID of the issue being updated.'),
	body: z.strictObject({
		category_id: identifier.describe(
			'Required. The new category UUID for the issue. Call the `GetCategories` endpoint to get the available categories.',
		),
	}),
});
const issuesSetSiteInput = z.strictObject({
	task_id: segment.describe('Required. The UUID of the task being updated.'),
	body: z.strictObject({
		site_id: uuidValue.describe(
			'Optional. The new site UUID for the task. If this is empty, the site will be unset. Use the `GetFolders` endpoint to get the available sites.',
		),
	}),
});
const issuesAddAssigneeInput = z.strictObject({
	task_id: segment.describe('Required. The UUID of the task being updated.'),
	body: z.strictObject({
		collaborators: z
			.array(person)
			.length(1)
			.describe('Required. The collaborators to be added to the task.'),
	}),
});
const issuesRemoveAssigneeInput = z.strictObject({
	task_id: segment.describe('Required. The UUID of the task being updated.'),
	body: z.strictObject({
		collaborators: z
			.array(person)
			.length(1)
			.describe('Required. The collaborators to be removed from the task.'),
	}),
});
const issuesCreateReportLinkInput = z.strictObject({
	task_id: segment.describe(
		'Required. The unique identifier of the issue to create a shareable link for.',
	),
	body: z.strictObject({}).default({}),
});
const issuesDeleteManyInput = z.strictObject({
	body: z.strictObject({
		ids: ids.describe('The list of issue UUIDs to be deleted.'),
	}),
});
const timelineListInput = z.strictObject({
	body: z.strictObject({
		task_id: identifier.describe(
			'Required. The UUID of the task whose timeline will be retrieved.',
		),
	}),
});
const timelineAddCommentInput = z.strictObject({
	body: z.strictObject({
		task_id: identifier.describe(
			'Required. The UUID for the task the comment is being added to.',
		),
		comment: z
			.string()
			.min(1)
			.describe('Required. The content of the comment.'),
	}),
});
const assetsListInput = z.strictObject({
	body: z.strictObject({
		page_token: next
			.optional()
			.describe(
				'OPTIONAL. The value of next_page_token from a previous response. If specified, the API will return the next batch of results following the previous list assets request.',
			),
		page_size: size
			.optional()
			.describe(
				'OPTIONAL. The number of assets to return. By default, each request returns 50 assets. You can specify a page_size value between 1 to 100.',
			),
		search: z
			.string()
			.optional()
			.describe('OPTIONAL. The key words to search for in your request.'),
		asset_filters: z
			.array(
				z.strictObject({
					site_id: z.string().min(1).optional(),
					type_id: z.string().min(1).optional(),
					state: z
						.enum(['ASSET_STATE_ACTIVE', 'ASSET_STATE_ARCHIVED'])
						.optional(),
					parent_id: z.string().min(1).optional(),
				}),
			)
			.max(20)
			.optional()
			.describe(
				'OPTIONAL. The array of asset filters to apply in your request. You can apply multiple filters in a single request.',
			),
		order_by: z
			.strictObject({
				sort_field: z.enum([
					'SORT_FIELD_CREATED_AT',
					'SORT_FIELD_MODIFIED_AT',
					'SORT_FIELD_CODE',
				]),
				sort_direction: z.enum(['SORT_DIRECTION_ASC', 'SORT_DIRECTION_DESC']),
			})
			.optional()
			.describe(
				'OPTIONAL. The sorting order for the assets in the response. By default, assets are sorted by creation date from the most recent to the least recent.',
			),
	}),
});
const assetsGetInput = z.strictObject({
	id: segment.describe('Identifier of asset to retrieve.'),
});
const assetsGetByCodeInput = z.strictObject({
	code: z
		.string()
		.min(1)
		.describe(
			'The user-defined unique ID of the asset to retrieve. This ID is user-generated.',
		),
});
const assetsCreateInput = z.strictObject({
	body: z.strictObject({
		code: z
			.string()
			.min(1)
			.describe('Customer specified identifier for the asset. Unique per org.'),
		fields: z
			.array(fieldValue)
			.max(100)
			.optional()
			.describe('List of fields based on the type of asset.'),
		site: z
			.string()
			.optional()
			.describe('Unique ID of site to be associated with asset.'),
		type_id: identifier.describe('Global unique identifier of the asset type.'),
		parent_id: identifier
			.optional()
			.describe(
				'OPTIONAL. Unique ID of the parent asset to attach this asset to.',
			),
	}),
});
const assetsSetFieldsInput = z.strictObject({
	asset_id: segment.describe('Unique identifier of the asset.'),
	body: z.strictObject({
		fields: z
			.array(fieldValue)
			.min(1)
			.max(100)
			.describe('List of fields being updated on the asset.'),
	}),
});
const assetsMoveInput = z.strictObject({
	id: segment.describe('Identifier of the asset to move.'),
	body: z.strictObject({
		new_parent_id: identifier.describe(
			'OPTIONAL. Identifier of the new parent asset. Omit to detach the asset (and its subtree) to become a root.',
		),
	}),
});
const assetsDetachInput = z.strictObject({
	id: segment.describe('Identifier of the asset to move.'),
	body: z.strictObject({}).default({}),
});
const assetsArchiveInput = z.strictObject({
	id: segment.describe('Identifier of asset to be archived.'),
	body: z.strictObject({}).default({}),
});
const assetsRestoreInput = z.strictObject({
	id: segment.describe('Identifier of an archived asset to be restored.'),
});
const assetsDeleteInput = z.strictObject({
	id: segment.describe('Identifier of an asset to be deleted.'),
});
const assetsListTypesInput = z.strictObject({
	body: z.strictObject({
		page_token: z
			.string()
			.optional()
			.describe(
				'OPTIONAL. The value of next_page_token from a previous response. If specified, the API will return the next batch of results following the previous list asset types request.',
			),
		page_size: z
			.number()
			.int()
			.optional()
			.describe(
				'OPTIONAL. The number of asset types to return. By default, each request returns 50 asset types. You can specify a page_size value between 1 to 100.',
			),
		search: z
			.string()
			.optional()
			.describe('OPTIONAL. The key words to search for in your request.'),
		type_filters: z
			.array(inTypeFilter)
			.optional()
			.describe(
				'OPTIONAL. The array of asset type filters to apply in your request. You can apply multiple filters in a single request.',
			),
	}),
});
const assetsListFieldsInput = z.strictObject({
	body: z.strictObject({
		search: z
			.string()
			.optional()
			.describe('Optional. Filter asset fields by this search term.'),
	}),
});
const maintenanceListInput = z.strictObject({
	body: z.strictObject({
		page_token: next
			.optional()
			.describe(
				'OPTIONAL. The value of next_page_token from a previous response. If specified, the API will return the next batch of results following the previous list assets maintenance details request.',
			),
		page_size: size
			.optional()
			.describe(
				'OPTIONAL. The number of assets to return. By default, each request returns 50 assets maintenance details. You can specify a page_size value between 1 to 100.',
			),
		filter: z
			.strictObject({
				site_ids: ids.optional(),
				asset_ids: ids.optional(),
				program_ids: ids.optional(),
				type_ids: ids.optional(),
				service_statuses: z
					.array(
						z.enum([
							'ASSET_SERVICE_STATUS_OVERDUE',
							'ASSET_SERVICE_STATUS_DUE_SOON',
							'ASSET_SERVICE_STATUS_SCHEDULED',
							'ASSET_SERVICE_STATUS_DATA_MISSING',
						]),
					)
					.min(1)
					.optional(),
			})
			.optional()
			.describe(
				'OPTIONAL. The array of filters to apply in your request. You can apply multiple filters in a single request.',
			),
		search: z
			.string()
			.optional()
			.describe('OPTIONAL. The key words to search for in your request'),
	}),
});
const maintenanceListProgramsInput = z.strictObject({
	body: z.strictObject({
		page_token: next
			.optional()
			.describe(
				'OPTIONAL. The value of next_page_token from a previous response. If specified, the API will return the next batch of results following the previous list maintenance programs request.',
			),
		page_size: size
			.optional()
			.describe(
				'OPTIONAL. The number of assets to return. By default, each request returns 50 program details. You can specify a page_size value between 1 to 100.',
			),
	}),
});
const maintenanceListHistoryInput = z.strictObject({
	asset_id: segment.describe('The identifier of the asset.'),
	body: z.strictObject({
		plan_id: identifier
			.optional()
			.describe('The identifier of the maintenance plan.'),
		page_token: next
			.optional()
			.describe(
				'OPTIONAL. The value of next_page_token from a previous response. If specified, the API will return the next batch of results following the previous list asset service history request.',
			),
		page_size: size
			.optional()
			.describe(
				'OPTIONAL. The number of asset service history to return. By default, each request returns 50 assets service history. You can specify a page_size value between 1 to 100.',
			),
	}),
});
const schedulesGetInput = z.strictObject({
	schedule_id: segment.describe('The schedule ID.'),
});
const schedulesListOccurrencesInput = z.strictObject({
	limit: z
		.number()
		.int()
		.optional()
		.describe(
			'Maximum number of schedule occurrence records to scan (1-1000). • Default: 50 records • Maximum: 1000 records The limit counts scanned occurrences, not returned records or bytes. The number of records returned might be higher than the limit because a schedule occurrence might have multiple assignees.',
		),
	template: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'Filter occurrences by template IDs used to create the schedules. • Provide template IDs to only return occurrences from schedules using those templates. Omit to return occurrences from all templates. For example, ["template_xxx", "template_yyy"].',
		),
	start_date: moment
		.optional()
		.describe(
			'Return occurrences due on or after this timestamp. • Use ISO 8601 format with timezone. For example, `2024-01-28T23:14:23.000Z`. • Default: now - 5 months',
		),
	end_date: moment
		.optional()
		.describe(
			'Return occurrences due on or before this timestamp. • Use ISO 8601 format with timezone For example, `2024-12-31T23:59:59.000Z`. • Default: now + 1 month',
		),
	next_page_token: z
		.string()
		.optional()
		.describe(
			'Page token to retrieve next page. This token is returned in the metadata of previous responses when more data is available. PAGINATION USAGE: - For the first page, omit `next_page_token` or provide an empty string. - For subsequent pages, use `next_page_token` from previous response metadata.',
		),
	include_entity_names: z
		.boolean()
		.optional()
		.describe(
			'Return the names of the users, sites, groups and assets of each record: `assignee_name`, `assignee_from_names`, `completed_by_user_name` and `target_name`. • Default: `false`. The name fields are empty, and the feed responds faster.',
		),
});
const schedulesCreateInput = z.strictObject({
	body: z.strictObject({
		title: z.string().min(1),
		work_type: z.strictObject({
			inspection: z.strictObject({ template_id: z.string().min(1) }),
		}),
		recurrence: z.strictObject({
			dtstart_rrule: z
				.string()
				.regex(/^DTSTART[^\n]*\nRRULE:FREQ=/)
				.describe(
					'Start and rule on two lines, such as DTSTART;TZID=Europe/London:20270104T090000 and RRULE:FREQ=WEEKLY;BYDAY=MO.',
				),
			duration: z
				.string()
				.regex(/^P/)
				.describe('From the start until it is due, such as PT8H or P1D.'),
			use_site_timezone: z.boolean().optional(),
		}),
		completion_rule: z
			.enum(['COMPLETION_RULE_ANY', 'COMPLETION_RULE_ALL'])
			.describe('Whether one person or everyone has to do it.'),
		assignment: z.union([
			z.strictObject({ users: z.strictObject({ user_ids: ids }) }),
			z.strictObject({
				groups: z.strictObject({
					group_ids: z.array(z.string().min(1)).length(1),
				}),
			}),
		]),
	}),
});
const schedulesSetAssigneesInput = z.strictObject({
	schedule_id: segment.describe('ID of the schedule to update.'),
	body: z.union([
		z.strictObject({ users: z.strictObject({ user_ids: ids }) }),
		z.strictObject({
			groups: z.strictObject({
				group_ids: z.array(z.string().min(1)).length(1),
			}),
		}),
	]),
});
const schedulesSetRecurrenceInput = z.strictObject({
	schedule_id: segment.describe('Unique identifier of the schedule to update.'),
	body: z.strictObject({
		recurrence: z.strictObject({
			dtstart_rrule: z
				.string()
				.regex(/^DTSTART[^\n]*\nRRULE:FREQ=/)
				.describe(
					'Start and rule on two lines, such as DTSTART;TZID=Europe/London:20270104T090000 and RRULE:FREQ=WEEKLY;BYDAY=MO.',
				),
			duration: z
				.string()
				.regex(/^P/)
				.describe('From the start until it is due, such as PT8H or P1D.'),
			use_site_timezone: z.boolean().optional(),
		}),
		effective_from: z.enum([
			'UPDATE_EFFECTIVE_FROM_CURRENT_OCCURRENCE',
			'UPDATE_EFFECTIVE_FROM_NEXT_OCCURRENCE',
		]),
	}),
});
const schedulesPauseInput = z.strictObject({
	id: segment.describe('Unique ID of the schedule to pause.'),
	body: z.strictObject({}).default({}),
});
const schedulesResumeInput = z.strictObject({
	id: segment.describe(
		'Unique identifier of the customer schedule to resume or resume sub-schedules for.',
	),
	body: z.strictObject({}).default({}),
});
const schedulesEndInput = z.strictObject({
	id: segment.describe('Unique ID of the schedule.'),
	body: z.strictObject({}).default({}),
});
const schedulesDeleteInput = z.strictObject({
	id: segment.describe('Unique identifier of the schedule to delete.'),
});
const usersListInput = z.strictObject({
	body: z.strictObject({
		filters: z
			.strictObject({
				user_ids: z
					.array(identifier)
					.optional()
					.describe(
						'Filter by user UUID. Maximum 100 IDs. ANY (OR) semantics within the list.',
					),
				usernames: z
					.array(z.string())
					.optional()
					.describe(
						'Filter by exact username (login name). Maximum 100 entries. ANY (OR) semantics within the list.',
					),
				field_attributes: z
					.array(inFieldAttributeFilter)
					.optional()
					.describe(
						"Filter by user field values. Maximum 100 entries. AND semantics across entries; ANY semantics within each entry's values. An unknown field_id or field_name returns InvalidArgument.",
					),
				seat_types: z
					.array(
						z.enum([
							'SUBSCRIPTION_SEAT_TYPE_PREMIUM',
							'SUBSCRIPTION_SEAT_TYPE_COLLABORATOR',
							'SUBSCRIPTION_SEAT_TYPE_LITE',
							'SUBSCRIPTION_SEAT_TYPE_SERVICE_USER',
							'SUBSCRIPTION_SEAT_TYPE_SUPPORT',
						]),
					)
					.optional()
					.describe(
						'Filter by subscription seat type. Maximum 5 entries (one per valid seat type). ANY (OR) semantics within the list. UNSPECIFIED values are ignored.',
					),
				statuses: z
					.array(
						z.enum([
							'USER_ACTIVE_STATUS_ACTIVE',
							'USER_ACTIVE_STATUS_DEACTIVATED',
						]),
					)
					.optional()
					.describe(
						'Filter by user active status. Maximum 2 entries. ANY (OR) semantics within the list. UNSPECIFIED values are ignored.',
					),
				mobile_phone_statuses: z
					.array(
						z.enum([
							'MOBILE_PHONE_STATUS_NONE',
							'MOBILE_PHONE_STATUS_UNVERIFIED',
							'MOBILE_PHONE_STATUS_VERIFIED',
						]),
					)
					.optional()
					.describe(
						'Filter by mobile phone verification status (none, unverified, verified). Maximum 3 entries. ANY (OR) semantics within the list. UNSPECIFIED values are ignored.',
					),
			})
			.optional()
			.describe(
				'Filter criteria. AND semantics across all populated filter fields. At least one filter must be set, or list_all must be true.',
			),
		list_all: z
			.boolean()
			.optional()
			.describe(
				'Set to true to return all active users in the org with no filter applied. Required when filters is empty or absent. Prevents accidental full org scans.',
			),
		page_size: z
			.number()
			.int()
			.optional()
			.describe(
				'Maximum number of users to return per page. Range: 1–200. Defaults to 50.',
			),
		page_token: z
			.string()
			.optional()
			.describe(
				'Opaque pagination cursor returned by a previous ListUsers response. Omit to start from the beginning.',
			),
	}),
});
const usersGetAttributesInput = z.strictObject({
	user_id: segment.describe('Required. The user UUID'),
});
const usersSaveInput = z.strictObject({
	body: z.strictObject({
		users: z
			.array(
				z.strictObject({
					user: z.strictObject({
						username: email.describe(
							'The email address. An existing one changes that user.',
						),
						first_name: z.string().optional(),
						last_name: z.string().optional(),
						seat_type: z
							.enum([
								'SUBSCRIPTION_SEAT_TYPE_PREMIUM',
								'SUBSCRIPTION_SEAT_TYPE_COLLABORATOR',
								'SUBSCRIPTION_SEAT_TYPE_LITE',
							])
							.optional(),
						timezone: z.string().optional(),
						status: z
							.enum([
								'USER_ACTIVE_STATUS_ACTIVE',
								'USER_ACTIVE_STATUS_DEACTIVATED',
							])
							.optional(),
					}),
				}),
			)
			.min(1)
			.max(20),
		validate_only: z.boolean(),
		email_settings: z.strictObject({ send_email: z.boolean() }),
	}),
});
const permissionSetsListInput = z.strictObject({
	body: z.strictObject({
		search: z
			.string()
			.optional()
			.describe('Search input to filter down the permission sets.'),
		limit: z
			.number()
			.int()
			.optional()
			.describe('The maximum number of permission sets to return.'),
		offset: z
			.number()
			.int()
			.optional()
			.describe('The offset of the first permission set to return.'),
	}),
});
const permissionSetsAssignInput = z.strictObject({
	body: z.strictObject({
		id: identifier.describe('Optional. The ID of the permission set.'),
		user_ids: ids.describe('The IDs of the users to assign.'),
	}),
});
const groupsListInput = z.strictObject({});
const groupsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1).describe('The name of the group to be created.'),
	}),
});
const groupsListUsersInput = z.strictObject({
	group_id: segment.describe(
		'The ID of the group or organization to list users for.',
	),
	limit: z
		.number()
		.int()
		.optional()
		.describe('The maximum number of users to return. optional'),
	offset: z
		.number()
		.int()
		.optional()
		.describe('The offset to start listing users from. optional'),
	status: z
		.array(z.enum(['active', 'inactive']))
		.min(1)
		.optional()
		.describe(
			'The status to filter users by. optional - active: Active user. - inactive: Inactive user.',
		),
});
const groupsAddUserInput = z.strictObject({
	group_id: segment.describe('The ID of the group to add the user to.'),
	body: z.strictObject({
		user_id: identifier.describe('The ID of the user to add to the group.'),
	}),
});
const groupsRemoveUserInput = z.strictObject({
	group_id: z
		.string()
		.regex(/^role_[\w-]+$/)
		.describe(
			'Starts with role_. The ID of the organization is refused, because that would remove the user from it.',
		)
		.describe('The ID of the group or organization to remove the user from.'),
	user_id: segment.describe('The ID of the user to remove.'),
});
const sitesListInput = z.strictObject({
	page_size: z
		.number()
		.int()
		.optional()
		.describe(
			'Required. This determines the max number of folders returned in the response.',
		),
	page_token: z
		.string()
		.optional()
		.describe(
			'Optional. base64 encoded. If this field is present, the list of folders returned will start from the row after this token.',
		),
	only_leaf_nodes: z
		.boolean()
		.optional()
		.describe(
			'Optional. When true, GetFolders will only return leaf node folders. leaf nodes are folders that do not have children Defaults to false.',
		),
	with_ancestors: z
		.boolean()
		.optional()
		.describe(
			'Optional. When true, folders will be returned with a list of their ancestors as well. Defaults to false',
		),
});
const sitesGetInput = z.strictObject({
	id: segment.describe('Required. The folder identifier to retrieve info for'),
	with_ancestors: z
		.boolean()
		.optional()
		.describe(
			'When true, an array of the folders ancestors will also be returned.',
		),
	with_all_children_count: z
		.boolean()
		.optional()
		.describe(
			'When true, the total count of all children underneath the folder will be returned. This is a recursive count and will include children of children',
		),
});
const sitesListUsersInput = z.strictObject({
	id: segment.describe(
		'Required. The folder identifier we want to get the users for',
	),
});
const sitesCreateInput = z.strictObject({
	body: z.strictObject({
		name: z
			.string()
			.min(1)
			.max(250)
			.describe(
				'Required. Non-empty folder name. Limited to maximum 250 characters.',
			),
		parent_id: identifier
			.optional()
			.describe(
				'Optional. Parent folder UUID. If unspecified, will be created as a root folder',
			),
		meta_label: z
			.enum(['location', 'area', 'region', 'state', 'country'])
			.describe(
				'Required. Must be one of: "location", "area", "region", "state", or "country". Note that these meta labels may not match custom site hierarchy labels used by the organization.',
			),
	}),
});
const sitesRenameInput = z.strictObject({
	id: segment.describe(
		'Required. The folder identifier of the folder to be updated.',
	),
	body: z.strictObject({
		name: z.strictObject({ val: z.string().min(1).max(250) }),
	}),
});
const sitesMoveInput = z.strictObject({
	body: z.strictObject({
		ids: ids.describe(
			'Required. An array of folder IDs to move under the new parent.',
		),
		parent_id: identifier.describe(
			'Optional. New parent folder ID. If unspecified, the folder will be moved as a root folder',
		),
	}),
});
const sitesSearchInput = z.strictObject({
	body: z.strictObject({
		query: z
			.string()
			.describe(
				'Optional. The search value to query folders with when provided. When not provided, either all of the organisations folders or users folders will be returned in a paginated way',
			),
		filters: z
			.array(
				z.strictObject({
					not: z.boolean().optional(),
					meta_label: z.string().optional(),
					folder_id: z.string().optional(),
				}),
			)
			.max(50)
			.optional()
			.describe(
				"Optional. Filters to apply when getting folders. Used for only returning folders that match the filter setting. i.e. only returning meta_label 'location'. Maximum of 1000 filters allowed.",
			),
		only_leaf_nodes: z
			.boolean()
			.optional()
			.describe(
				'When true, SearchFolders will only search location folders. Defaults to false.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1500)
			.optional()
			.describe(
				'The number of results to be returned. maximum 1500, default 500',
			),
		page_token: z
			.string()
			.optional()
			.describe(
				'The offset used for pagination. The starting number for the next query',
			),
	}),
});
const sitesAddUsersInput = z.strictObject({
	body: z.strictObject({
		assignments: z
			.record(z.string(), z.strictObject({ user_ids: ids }))
			.refine((v) => Object.keys(v).length > 0, 'Name at least one site')
			.describe('Site IDs, each with the users to add.'),
	}),
});
const sitesRemoveUsersInput = z.strictObject({
	id: segment.describe(
		'Required. The folder identifier we want to remove users from',
	),
	user_ids: ids.describe(
		'List of UserIDs for users with an association type of "MEMBER" to be disassociated with the given folder',
	),
});
const sitesDeleteInput = z.strictObject({
	folder_ids: ids.describe('Required. Folder ids of the folders to be deleted'),
});
const investigationsListInput = z.strictObject({
	search: z
		.string()
		.optional()
		.describe('optional. a string to match results against'),
	filters_investigation_ids_values: z
		.array(z.string())
		.min(1)
		.optional()
		.describe('list of values that should match'),
	filters_status_ids_values: z
		.array(z.string())
		.min(1)
		.optional()
		.describe('list of values that should match'),
	filters_site_ids_values: z
		.array(z.string())
		.min(1)
		.optional()
		.describe('list of values that should match'),
	filters_title_term: z.string().optional().describe('The term to search for'),
	filters_title_match_behaviour: z
		.enum(['MatchBehaviourPartial', 'MatchBehaviourExact'])
		.optional()
		.describe(
			'Optional. The matching behaviour of this term - MatchBehaviourPartial: Partially match the term - MatchBehaviourExact: Exactly match the term. The default is MatchBehaviourUnknown.',
		),
	filters_description_term: z
		.string()
		.optional()
		.describe('The term to search for'),
	filters_description_match_behaviour: z
		.enum(['MatchBehaviourPartial', 'MatchBehaviourExact'])
		.optional()
		.describe(
			'Optional. The matching behaviour of this term - MatchBehaviourPartial: Partially match the term - MatchBehaviourExact: Exactly match the term. The default is MatchBehaviourUnknown.',
		),
	filters_created_at_from: moment
		.optional()
		.describe(
			'Optional. The start point for the filter. if not specified, the from component of the range will not apply',
		),
	filters_created_at_to: moment
		.optional()
		.describe(
			'Optional. The end point for the filter. if not specified, the to component of the range will not apply',
		),
	filters_modified_at_from: moment
		.optional()
		.describe(
			'Optional. The start point for the filter. if not specified, the from component of the range will not apply',
		),
	filters_modified_at_to: moment
		.optional()
		.describe(
			'Optional. The end point for the filter. if not specified, the to component of the range will not apply',
		),
	filters_created_by_values: z
		.array(z.string())
		.min(1)
		.optional()
		.describe('list of values that should match'),
	filters_owned_by_values: z
		.array(z.string())
		.min(1)
		.optional()
		.describe('list of values that should match'),
	filters_linked_issue_ids_values: z
		.array(z.string())
		.min(1)
		.optional()
		.describe('list of values that should match'),
	filters_linked_action_ids_values: z
		.array(z.string())
		.min(1)
		.optional()
		.describe('list of values that should match'),
	filters_linked_inspection_ids_values: z
		.array(z.string())
		.min(1)
		.optional()
		.describe('list of values that should match'),
	filters_category_ids_values: z
		.array(z.string())
		.min(1)
		.optional()
		.describe('list of values that should match'),
	sort_field: z
		.enum([
			'InvestigationsSortFieldCreatedAt',
			'InvestigationsSortFieldModifiedAt',
			'InvestigationsSortFieldTitle',
			'InvestigationsSortFieldStatus',
			'InvestigationsSortFieldUniqueID',
			'InvestigationsSortFieldCategoryName',
		])
		.optional()
		.describe('optional. The default is InvestigationsSortFieldUnknown.'),
	sort_order: z
		.enum(['InvestigationsSortOrderAsc', 'InvestigationsSortOrderDesc'])
		.optional()
		.describe(
			'optional. the order to sort results - InvestigationsSortOrderAsc: ascending sort order - InvestigationsSortOrderDesc: descending sort order. The default is InvestigationsSortOrderUnknown.',
		),
	page_size: z
		.number()
		.int()
		.describe('required. The number of results to return'),
	page_token: z
		.string()
		.optional()
		.describe(
			'optional. next page token from a previous response to continue fetching further results',
		),
});
const investigationsGetInput = z.strictObject({
	investigation_id: segment.describe(
		'optional (if sequence_id is set). Investigation UUID to get',
	),
	sequence_id: identifier
		.optional()
		.describe(
			'optional (if investigation_id is set). Investigation sequence ID to fetch',
		),
});
const investigationsListActionsInput = z.strictObject({
	investigation_id: segment.describe(
		'optional (if sequence_id is set). Investigation UUID to get',
	),
	sequence_id: identifier
		.optional()
		.describe(
			'optional (if investigation_id is set). Investigation sequence ID to fetch',
		),
	page_size: z
		.number()
		.int()
		.describe('required. The number of results to return'),
	page_token: z
		.string()
		.optional()
		.describe(
			'optional. next page token from a previous response to continue fetching further results',
		),
	list_mode: z
		.enum([
			'InvestigationLinkListModeAll',
			'InvestigationLinkListModeDirectOnly',
		])
		.optional()
		.describe(
			'optional. the mode to use for linked actions listing. - InvestigationLinkListModeAll: all links mode. default. - InvestigationLinkListModeDirectOnly: direct links only mode.',
		),
});
const investigationsListIssuesInput = z.strictObject({
	investigation_id: segment.describe(
		'optional (if sequence_id is set). Investigation UUID to get',
	),
	sequence_id: identifier
		.optional()
		.describe(
			'optional (if investigation_id is set). Investigation sequence ID to fetch',
		),
	page_size: z
		.number()
		.int()
		.describe('required. The number of results to return'),
	page_token: z
		.string()
		.optional()
		.describe(
			'optional. next page token from a previous response to continue fetching further results',
		),
	list_mode: z
		.enum([
			'InvestigationLinkListModeAll',
			'InvestigationLinkListModeDirectOnly',
		])
		.optional()
		.describe(
			'optional. the mode to use for linked actions listing. - InvestigationLinkListModeAll: all links mode. default. - InvestigationLinkListModeDirectOnly: direct links only mode.',
		),
});
const investigationsListCategoriesInput = z.strictObject({});
const investigationsCreateInput = z.strictObject({
	body: z.strictObject({
		title: z.string().min(1),
		category_id: z.string().min(1),
		originated_from: z
			.array(z.strictObject({ issue_id: z.string().min(1) }))
			.optional(),
	}),
});
const investigationsDeleteInput = z.strictObject({
	investigation_id: segment.describe(
		'required. the ID of the investigation to delete',
	),
});
const companiesListInput = z.strictObject({
	body: z.strictObject({
		filter: z
			.strictObject({
				search: z.string().optional(),
				site_ids: ids.optional(),
				contractor_company_statuses: z
					.array(
						z.enum([
							'CONTRACTOR_COMPANY_STATUS_ACTIVE',
							'CONTRACTOR_COMPANY_STATUS_PENDING',
							'CONTRACTOR_COMPANY_STATUS_DEACTIVATED',
						]),
					)
					.min(1)
					.optional(),
			})
			.optional()
			.describe('Additional filters to apply to the request.'),
		page_size: size
			.optional()
			.describe('The number of companies to return in a single request.'),
		page_token: next
			.optional()
			.describe(
				'If present, will fetch the next page of results. This must be the value of `next_page_token` from the response.',
			),
	}),
});
const companiesGetInput = z.strictObject({
	company_id: identifier.describe(
		'Required. The ID of the contractor company.',
	),
});
const documentsSearchInput = z.strictObject({
	body: z.strictObject({
		page_size: z
			.number()
			.int()
			.min(1)
			.max(25)
			.optional()
			.describe(
				'The number of items (files and folders combined) to return. Max value is 25. Defaults to 25 if not provided.',
			),
		page_token: next
			.optional()
			.describe(
				'The token to retrieve the next page of results. Use the value returned in the `next_page_token`` from the previous response.',
			),
		include_media_url: z
			.boolean()
			.optional()
			.describe(
				'If `true`, includes a temporary media URL for each file so it can be downloaded.',
			),
		archived: z
			.boolean()
			.optional()
			.describe('If `true`, only archived files will be returned.'),
		search_term: z
			.string()
			.min(1)
			.max(130)
			.describe(
				'Search term to match against file or folder names. This is case-insensitive, must be 1-130 characters, and exclude invalid characters.',
			),
	}),
});
const headsUpsListInput = z.strictObject({
	body: z.strictObject({
		page_size: size
			.optional()
			.describe(
				"Optional. Number of HeadsUps to be returned in a single request. Maximum 100. Non-positive values are ignored. The presence of `next_page_token` in the response indicates that more results might be available. For example: '20'",
			),
		page_token: next
			.optional()
			.describe(
				"Optional. If present, then retrieve the next batch of results from the preceding call to this method. `page_token` must be the value of `next_page_token` from the previous response. The values of other method parameters should be identical to those in the previous call. For example: 'ODFBMzQ3MDYtNzQxNy00RDZGLThDNjE1MEFDMkM4MTQ3NDQ='",
			),
		search_value: z
			.string()
			.optional()
			.describe(
				'Optional. Search value that will Search on Title & any other relevant field.',
			),
	}),
});
const headsUpsListUsersInput = z.strictObject({
	body: z.strictObject({
		heads_up_id: identifier.describe('UUID used to look up HeadsUp.'),
		page_size: size
			.optional()
			.describe(
				'Optional. Number of HeadsUps to be returned in a single request. Maximum 100. Non-positive values are ignored.',
			),
		offset: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of users to offset, used with page_size indicates what page is displayed',
			),
	}),
});
const trainingListCoursesInput = z.strictObject({
	pageSize: z
		.number()
		.int()
		.optional()
		.describe(
			'[Optional] The number of items to return. Defaults to 25. You can specify a value between 1 to 1000.',
		),
	page: z
		.number()
		.int()
		.optional()
		.describe(
			'[Optional] The current page number. Default to 1. Must be at least 1.',
		),
	modifiedSince: moment
		.optional()
		.describe('[Optional] The The minimum modified date of the course.'),
	publicationStatus: z
		.enum(['PUBLICATION_STATUS_PUBLISHED'])
		.optional()
		.describe(
			'[Optional] The publication status of the course. - PUBLICATION_STATUS_UNKNOWN: Unknown publication status - PUBLICATION_STATUS_PUBLISHED: course is published',
		),
	courseIds: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'[Optional] Filter by specific course IDs. If empty, all courses matching other filters will be returned.',
		),
	locale: z
		.string()
		.optional()
		.describe('[Optional] The preferred locale of the course.'),
	searchTerm: z
		.string()
		.optional()
		.describe('[Optional] The search term to filter out courses'),
	groupIds: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'[Optional] Filter by group IDs assigned the course directly or through a path. If empty, all courses matching other filters will be returned.',
		),
	siteIds: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'[Optional] Filter by site IDs assigned the course directly or through a path. If empty, all courses matching other filters will be returned.',
		),
	userId: identifier
		.optional()
		.describe(
			'[Optional] Filter by a users enrolled Courses. If empty, all courses matching other filters will be returned.',
		),
});
const trainingListEnrollmentsInput = z.strictObject({
	page_size: z
		.number()
		.int()
		.optional()
		.describe(
			'[Optional] The number of items to return. Defaults to 25. You can specify a value between 1 to 1000.',
		),
	page_token: z
		.string()
		.optional()
		.describe(
			'[Optional] If present, retrieves the next batch of results from the preceding call to this method. Must be the value of `next_page_token` from the previous response, with all other parameters identical to that call.',
		),
	user_id: identifier
		.optional()
		.describe(
			'[Optional] User ID to filter by. Accepts either a UUID or the `user_` prefixed form.',
		),
	course_id: identifier
		.optional()
		.describe(
			'[Optional] Course ID to filter by. When set with `course_external_id`, an enrollment must match both.',
		),
	course_external_id: identifier
		.optional()
		.describe(
			'[Optional] Course external ID to filter by. Matches every course with this external ID. When set with `course_id`, an enrollment must match both.',
		),
});
const trainingListProgressInput = z.strictObject({
	course_id: identifier
		.optional()
		.describe('(optional) Specifies a filter by a specific course id.'),
	course_external_id: identifier
		.optional()
		.describe(
			'(optional) Specifies a filter by a specific external course id.',
		),
	user_id: identifier
		.optional()
		.describe(
			'(optional) Specifies a filter by a specific user id. Accepts either a UUID or the `user_` prefixed form.',
		),
	modified_after: moment
		.optional()
		.describe(
			'(optional) Specifies a filter by a specific timestamp in the Internet Date-Time format. For example, `2014-01-28T23:14:23.000Z`. When provided, returns only entries that were modified after the timestamp.',
		),
	limit: z
		.number()
		.int()
		.optional()
		.describe('(optional) Maximum number of entries to return.'),
	next_page_token: z
		.string()
		.optional()
		.describe(
			'(optional) The page cursor. Must be the value of `next_page_token` from the previous response, with all other parameters identical to that call.',
		),
	completion_status: z
		.enum([
			'COMPLETION_STATUS_ALL',
			'COMPLETION_STATUS_COMPLETED',
			'COMPLETION_STATUS_NON_COMPLETED',
		])
		.optional()
		.describe(
			'(optional) Specifies a filter by a specific completion status. For example, return only completed entries. - COMPLETION_STATUS_UNSPECIFIED: An unspecified status. Treated as COMPLETION_STATUS_ALL. - COMPLETION_STATUS_ALL: Return entries in any completion state. - COMPLETION_STATUS_COMPLETED: Return only completed entries.',
		),
});
const trainingSetAssignmentsInput = z.strictObject({
	courseId: segment.describe(
		'Id of the course that the assignments belongs to',
	),
	body: z.strictObject({
		assignments: z
			.array(
				z.strictObject({
					id: z.string().min(1),
					type: z.enum([
						'ASSIGNMENT_TYPE_USER',
						'ASSIGNMENT_TYPE_GROUP',
						'ASSIGNMENT_TYPE_SITE',
					]),
					isAssigned: z.boolean(),
				}),
			)
			.min(1)
			.max(100),
		keepDescendantAssignments: z
			.boolean()
			.describe(
				'true leaves groups and sites below alone when you take the course away. false takes it from them too.',
			),
	}),
});
const responseSetsListInput = z.strictObject({
	limit: z
		.number()
		.int()
		.optional()
		.describe('The maximum number of results to return.'),
});
const responseSetsGetInput = z.strictObject({
	id: segment.describe('The id of the global response set.'),
});
const responseSetsAddResponseInput = z.strictObject({
	id: segment.describe('The id of the global response set.'),
	body: z.strictObject({
		label: z.string().min(1).describe('The label of the response.'),
		short_label: z.string().min(1).describe('The short label of the response.'),
	}),
});
const responseSetsDeleteResponseInput = z.strictObject({
	id: segment.describe('The id of the global response set.'),
	response_id: segment.describe('The id of response to delete.'),
});
const webhookEndpointsListInput = z.strictObject({});
const webhookEndpointsCreateInput = z.strictObject({
	body: z.strictObject({
		trigger_events: z
			.array(
				z.enum([
					'TRIGGER_EVENT_INSPECTION_STARTED',
					'TRIGGER_EVENT_INSPECTION_UPDATED',
					'TRIGGER_EVENT_INSPECTION_COMPLETED',
					'TRIGGER_EVENT_INSPECTION_ARCHIVED',
					'TRIGGER_EVENT_INSPECTION_UNARCHIVED',
					'TRIGGER_EVENT_INSPECTION',
					'TRIGGER_EVENT_INSPECTION_METADATA',
					'TRIGGER_EVENT_INSPECTION_HAS_STARTED',
					'TRIGGER_EVENT_INSPECTION_CLONED',
					'TRIGGER_EVENT_INSPECTION_COMPLETED_STATUS',
					'TRIGGER_EVENT_INSPECTION_LOCATION',
					'TRIGGER_EVENT_INSPECTION_DURATION',
					'TRIGGER_EVENT_INSPECTION_ARCHIVED_STATUS',
					'TRIGGER_EVENT_INSPECTION_DELETED_STATUS',
					'TRIGGER_EVENT_INSPECTION_OWNER',
					'TRIGGER_EVENT_INSPECTION_ACCESS',
					'TRIGGER_EVENT_INSPECTION_ORGANISATION',
					'TRIGGER_EVENT_INSPECTION_ITEM_UPDATED',
					'TRIGGER_EVENT_INSPECTION_ITEM_SITE',
					'TRIGGER_EVENT_INSPECTION_ITEM_TEXT',
					'TRIGGER_EVENT_INSPECTION_ITEM_TEMPERATURE',
					'TRIGGER_EVENT_INSPECTION_ITEM_ADDRESS',
					'TRIGGER_EVENT_INSPECTION_ITEM_ASSET',
					'TRIGGER_EVENT_INSPECTION_ITEM_DATETIME',
					'TRIGGER_EVENT_INSPECTION_ITEM_CHECKBOX',
					'TRIGGER_EVENT_INSPECTION_ITEM_DYNAMIC_FIELD',
					'TRIGGER_EVENT_INSPECTION_ITEM_LIST',
					'TRIGGER_EVENT_INSPECTION_ITEM_QUESTION',
					'TRIGGER_EVENT_INSPECTION_ITEM_MEDIA',
					'TRIGGER_EVENT_INSPECTION_ITEM_DRAWING',
					'TRIGGER_EVENT_INSPECTION_ITEM_SIGNATURE',
					'TRIGGER_EVENT_INSPECTION_ITEM_SLIDER',
					'TRIGGER_EVENT_INSPECTION_ITEM_NOTE',
					'TRIGGER_EVENT_INSPECTION_APPROVAL_REQUESTED',
					'TRIGGER_EVENT_INSPECTION_APPROVED',
					'TRIGGER_EVENT_INSPECTION_ITEM_TABLE',
					'TRIGGER_EVENT_ACTION_CREATED',
					'TRIGGER_EVENT_ACTION_TITLE_UPDATED',
					'TRIGGER_EVENT_ACTION_DESCRIPTION_UPDATED',
					'TRIGGER_EVENT_ACTION_DATE_DUE_UPDATED',
					'TRIGGER_EVENT_ACTION_STATUS_UPDATED',
					'TRIGGER_EVENT_ACTION_PRIORITY_UPDATED',
					'TRIGGER_EVENT_ACTION_COLLABORATORS_REMOVED',
					'TRIGGER_EVENT_ACTION_COLLABORATORS_ADDED',
					'TRIGGER_EVENT_ACTION_CATEGORY_UPDATED',
					'TRIGGER_EVENT_ACTION_SITE_UPDATED',
					'TRIGGER_EVENT_ACTION_DELETED',
					'TRIGGER_EVENT_ACTION_ORG_UPDATED',
					'TRIGGER_EVENT_ACTION_COLLABORATORS_UPDATED',
					'TRIGGER_EVENT_ACTION_ASSET_UPDATED',
					'TRIGGER_EVENT_ACTION_LABELS_UPDATED',
					'TRIGGER_EVENT_ACTION_UPDATED',
					'TRIGGER_EVENT_INCIDENT_CREATED',
					'TRIGGER_EVENT_INCIDENT_TITLE_UPDATED',
					'TRIGGER_EVENT_INCIDENT_DESCRIPTION_UPDATED',
					'TRIGGER_EVENT_INCIDENT_DATE_DUE_UPDATED',
					'TRIGGER_EVENT_INCIDENT_STATUS_UPDATED',
					'TRIGGER_EVENT_INCIDENT_PRIORITY_UPDATED',
					'TRIGGER_EVENT_INCIDENT_COLLABORATORS_REMOVED',
					'TRIGGER_EVENT_INCIDENT_COLLABORATORS_ADDED',
					'TRIGGER_EVENT_INCIDENT_CATEGORY_UPDATED',
					'TRIGGER_EVENT_INCIDENT_SITE_UPDATED',
					'TRIGGER_EVENT_INCIDENT_DELETED',
					'TRIGGER_EVENT_INCIDENT_ORG_UPDATED',
					'TRIGGER_EVENT_INCIDENT_COLLABORATORS_UPDATED',
					'TRIGGER_EVENT_INCIDENT_UPDATED',
					'TRIGGER_EVENT_MEDIA_UPLOADED',
					'TRIGGER_EVENT_TRAINING_COURSE_OPENED',
					'TRIGGER_EVENT_TRAINING_COURSE_COMPLETED',
					'TRIGGER_EVENT_TRAINING_COURSE_EXPIRED',
					'TRIGGER_EVENT_TRAINING_COURSE_RESET',
					'TRIGGER_EVENT_TRAINING_LESSON_OPENED',
					'TRIGGER_EVENT_TRAINING_LESSON_COMPLETED',
					'TRIGGER_EVENT_TRAINING_COURSE_CREATED',
					'TRIGGER_EVENT_TRAINING_COURSE_UPDATED',
					'TRIGGER_EVENT_TRAINING_COURSE_PUBLISHED',
					'TRIGGER_EVENT_TRAINING_COURSE_REPUBLISHED',
					'TRIGGER_EVENT_TRAINING_COURSE_UNPUBLISHED',
					'TRIGGER_EVENT_TRAINING_COURSE_DELETED',
					'TRIGGER_EVENT_TRAINING_COURSE_ENROLLED',
					'TRIGGER_EVENT_TRAINING_QUIZ_SESSION_STARTED',
					'TRIGGER_EVENT_TRAINING_QUIZ_SESSION_RETRIED',
					'TRIGGER_EVENT_TRAINING_LESSON_CREATED',
					'TRIGGER_EVENT_TRAINING_LESSON_UPDATED',
					'TRIGGER_EVENT_TRAINING_LESSON_PUBLISHED',
					'TRIGGER_EVENT_TRAINING_LESSON_UNPUBLISHED',
					'TRIGGER_EVENT_TRAINING_LESSON_DELETED',
					'TRIGGER_EVENT_ATTENDANCE_SIGNED_ON',
					'TRIGGER_EVENT_ATTENDANCE_SIGNED_OFF',
				]),
			)
			.min(1)
			.describe(
				'The list of event types to trigger the webhook. Cannot be empty.',
			),
		url: z
			.url({ protocol: /^https$/ })
			.describe('The webhook destination URL.'),
	}),
});
const webhookEndpointsDeleteInput = z.strictObject({
	webhook_id: segment.describe('The webhook unique identifier.'),
});
export const safetycultureEndpointInputSchemas: {
	'inspections.search': typeof inspectionsSearchInput;
	'inspections.getDetails': typeof inspectionsGetDetailsInput;
	'inspections.getAnswers': typeof inspectionsGetAnswersInput;
	'inspections.getLegacy': typeof inspectionsGetLegacyInput;
	'inspections.start': typeof inspectionsStartInput;
	'inspections.setAnswers': typeof inspectionsSetAnswersInput;
	'inspections.clone': typeof inspectionsCloneInput;
	'inspections.complete': typeof inspectionsCompleteInput;
	'inspections.setSite': typeof inspectionsSetSiteInput;
	'inspections.setOwner': typeof inspectionsSetOwnerInput;
	'inspections.archive': typeof inspectionsArchiveInput;
	'inspections.restore': typeof inspectionsRestoreInput;
	'inspections.delete': typeof inspectionsDeleteInput;
	'inspections.getAccess': typeof inspectionsGetAccessInput;
	'inspections.setAccess': typeof inspectionsSetAccessInput;
	'inspections.share': typeof inspectionsShareInput;
	'inspections.removeAccess': typeof inspectionsRemoveAccessInput;
	'inspections.getAppLink': typeof inspectionsGetAppLinkInput;
	'inspections.revealReportLink': typeof inspectionsRevealReportLinkInput;
	'inspections.deleteReportLink': typeof inspectionsDeleteReportLinkInput;
	'inspections.export': typeof inspectionsExportInput;
	'media.getDownload': typeof mediaGetDownloadInput;
	'templates.search': typeof templatesSearchInput;
	'templates.get': typeof templatesGetInput;
	'templates.archive': typeof templatesArchiveInput;
	'templates.restore': typeof templatesRestoreInput;
	'templates.delete': typeof templatesDeleteInput;
	'actions.list': typeof actionsListInput;
	'actions.get': typeof actionsGetInput;
	'actions.create': typeof actionsCreateInput;
	'actions.createAndNotify': typeof actionsCreateAndNotifyInput;
	'actions.setTitle': typeof actionsSetTitleInput;
	'actions.setDescription': typeof actionsSetDescriptionInput;
	'actions.setStatus': typeof actionsSetStatusInput;
	'actions.setPriority': typeof actionsSetPriorityInput;
	'actions.setDueDate': typeof actionsSetDueDateInput;
	'actions.setAssignees': typeof actionsSetAssigneesInput;
	'actions.setSite': typeof actionsSetSiteInput;
	'actions.setAsset': typeof actionsSetAssetInput;
	'actions.setLabels': typeof actionsSetLabelsInput;
	'actions.listLabels': typeof actionsListLabelsInput;
	'actions.listTypes': typeof actionsListTypesInput;
	'actions.createLink': typeof actionsCreateLinkInput;
	'actions.deleteLink': typeof actionsDeleteLinkInput;
	'actions.deleteMany': typeof actionsDeleteManyInput;
	'issues.list': typeof issuesListInput;
	'issues.get': typeof issuesGetInput;
	'issues.getAnswers': typeof issuesGetAnswersInput;
	'issues.listCategories': typeof issuesListCategoriesInput;
	'issues.create': typeof issuesCreateInput;
	'issues.setTitle': typeof issuesSetTitleInput;
	'issues.setDescription': typeof issuesSetDescriptionInput;
	'issues.setStatus': typeof issuesSetStatusInput;
	'issues.setPriority': typeof issuesSetPriorityInput;
	'issues.setDueDate': typeof issuesSetDueDateInput;
	'issues.setCategory': typeof issuesSetCategoryInput;
	'issues.setSite': typeof issuesSetSiteInput;
	'issues.addAssignee': typeof issuesAddAssigneeInput;
	'issues.removeAssignee': typeof issuesRemoveAssigneeInput;
	'issues.createReportLink': typeof issuesCreateReportLinkInput;
	'issues.deleteMany': typeof issuesDeleteManyInput;
	'timeline.list': typeof timelineListInput;
	'timeline.addComment': typeof timelineAddCommentInput;
	'assets.list': typeof assetsListInput;
	'assets.get': typeof assetsGetInput;
	'assets.getByCode': typeof assetsGetByCodeInput;
	'assets.create': typeof assetsCreateInput;
	'assets.setFields': typeof assetsSetFieldsInput;
	'assets.move': typeof assetsMoveInput;
	'assets.detach': typeof assetsDetachInput;
	'assets.archive': typeof assetsArchiveInput;
	'assets.restore': typeof assetsRestoreInput;
	'assets.delete': typeof assetsDeleteInput;
	'assets.listTypes': typeof assetsListTypesInput;
	'assets.listFields': typeof assetsListFieldsInput;
	'maintenance.list': typeof maintenanceListInput;
	'maintenance.listPrograms': typeof maintenanceListProgramsInput;
	'maintenance.listHistory': typeof maintenanceListHistoryInput;
	'schedules.get': typeof schedulesGetInput;
	'schedules.listOccurrences': typeof schedulesListOccurrencesInput;
	'schedules.create': typeof schedulesCreateInput;
	'schedules.setAssignees': typeof schedulesSetAssigneesInput;
	'schedules.setRecurrence': typeof schedulesSetRecurrenceInput;
	'schedules.pause': typeof schedulesPauseInput;
	'schedules.resume': typeof schedulesResumeInput;
	'schedules.end': typeof schedulesEndInput;
	'schedules.delete': typeof schedulesDeleteInput;
	'users.list': typeof usersListInput;
	'users.getAttributes': typeof usersGetAttributesInput;
	'users.save': typeof usersSaveInput;
	'permissionSets.list': typeof permissionSetsListInput;
	'permissionSets.assign': typeof permissionSetsAssignInput;
	'groups.list': typeof groupsListInput;
	'groups.create': typeof groupsCreateInput;
	'groups.listUsers': typeof groupsListUsersInput;
	'groups.addUser': typeof groupsAddUserInput;
	'groups.removeUser': typeof groupsRemoveUserInput;
	'sites.list': typeof sitesListInput;
	'sites.get': typeof sitesGetInput;
	'sites.listUsers': typeof sitesListUsersInput;
	'sites.create': typeof sitesCreateInput;
	'sites.rename': typeof sitesRenameInput;
	'sites.move': typeof sitesMoveInput;
	'sites.search': typeof sitesSearchInput;
	'sites.addUsers': typeof sitesAddUsersInput;
	'sites.removeUsers': typeof sitesRemoveUsersInput;
	'sites.delete': typeof sitesDeleteInput;
	'investigations.list': typeof investigationsListInput;
	'investigations.get': typeof investigationsGetInput;
	'investigations.listActions': typeof investigationsListActionsInput;
	'investigations.listIssues': typeof investigationsListIssuesInput;
	'investigations.listCategories': typeof investigationsListCategoriesInput;
	'investigations.create': typeof investigationsCreateInput;
	'investigations.delete': typeof investigationsDeleteInput;
	'companies.list': typeof companiesListInput;
	'companies.get': typeof companiesGetInput;
	'documents.search': typeof documentsSearchInput;
	'headsUps.list': typeof headsUpsListInput;
	'headsUps.listUsers': typeof headsUpsListUsersInput;
	'training.listCourses': typeof trainingListCoursesInput;
	'training.listEnrollments': typeof trainingListEnrollmentsInput;
	'training.listProgress': typeof trainingListProgressInput;
	'training.setAssignments': typeof trainingSetAssignmentsInput;
	'responseSets.list': typeof responseSetsListInput;
	'responseSets.get': typeof responseSetsGetInput;
	'responseSets.addResponse': typeof responseSetsAddResponseInput;
	'responseSets.deleteResponse': typeof responseSetsDeleteResponseInput;
	'webhookEndpoints.list': typeof webhookEndpointsListInput;
	'webhookEndpoints.create': typeof webhookEndpointsCreateInput;
	'webhookEndpoints.delete': typeof webhookEndpointsDeleteInput;
} = {
	'inspections.search': inspectionsSearchInput,
	'inspections.getDetails': inspectionsGetDetailsInput,
	'inspections.getAnswers': inspectionsGetAnswersInput,
	'inspections.getLegacy': inspectionsGetLegacyInput,
	'inspections.start': inspectionsStartInput,
	'inspections.setAnswers': inspectionsSetAnswersInput,
	'inspections.clone': inspectionsCloneInput,
	'inspections.complete': inspectionsCompleteInput,
	'inspections.setSite': inspectionsSetSiteInput,
	'inspections.setOwner': inspectionsSetOwnerInput,
	'inspections.archive': inspectionsArchiveInput,
	'inspections.restore': inspectionsRestoreInput,
	'inspections.delete': inspectionsDeleteInput,
	'inspections.getAccess': inspectionsGetAccessInput,
	'inspections.setAccess': inspectionsSetAccessInput,
	'inspections.share': inspectionsShareInput,
	'inspections.removeAccess': inspectionsRemoveAccessInput,
	'inspections.getAppLink': inspectionsGetAppLinkInput,
	'inspections.revealReportLink': inspectionsRevealReportLinkInput,
	'inspections.deleteReportLink': inspectionsDeleteReportLinkInput,
	'inspections.export': inspectionsExportInput,
	'media.getDownload': mediaGetDownloadInput,
	'templates.search': templatesSearchInput,
	'templates.get': templatesGetInput,
	'templates.archive': templatesArchiveInput,
	'templates.restore': templatesRestoreInput,
	'templates.delete': templatesDeleteInput,
	'actions.list': actionsListInput,
	'actions.get': actionsGetInput,
	'actions.create': actionsCreateInput,
	'actions.createAndNotify': actionsCreateAndNotifyInput,
	'actions.setTitle': actionsSetTitleInput,
	'actions.setDescription': actionsSetDescriptionInput,
	'actions.setStatus': actionsSetStatusInput,
	'actions.setPriority': actionsSetPriorityInput,
	'actions.setDueDate': actionsSetDueDateInput,
	'actions.setAssignees': actionsSetAssigneesInput,
	'actions.setSite': actionsSetSiteInput,
	'actions.setAsset': actionsSetAssetInput,
	'actions.setLabels': actionsSetLabelsInput,
	'actions.listLabels': actionsListLabelsInput,
	'actions.listTypes': actionsListTypesInput,
	'actions.createLink': actionsCreateLinkInput,
	'actions.deleteLink': actionsDeleteLinkInput,
	'actions.deleteMany': actionsDeleteManyInput,
	'issues.list': issuesListInput,
	'issues.get': issuesGetInput,
	'issues.getAnswers': issuesGetAnswersInput,
	'issues.listCategories': issuesListCategoriesInput,
	'issues.create': issuesCreateInput,
	'issues.setTitle': issuesSetTitleInput,
	'issues.setDescription': issuesSetDescriptionInput,
	'issues.setStatus': issuesSetStatusInput,
	'issues.setPriority': issuesSetPriorityInput,
	'issues.setDueDate': issuesSetDueDateInput,
	'issues.setCategory': issuesSetCategoryInput,
	'issues.setSite': issuesSetSiteInput,
	'issues.addAssignee': issuesAddAssigneeInput,
	'issues.removeAssignee': issuesRemoveAssigneeInput,
	'issues.createReportLink': issuesCreateReportLinkInput,
	'issues.deleteMany': issuesDeleteManyInput,
	'timeline.list': timelineListInput,
	'timeline.addComment': timelineAddCommentInput,
	'assets.list': assetsListInput,
	'assets.get': assetsGetInput,
	'assets.getByCode': assetsGetByCodeInput,
	'assets.create': assetsCreateInput,
	'assets.setFields': assetsSetFieldsInput,
	'assets.move': assetsMoveInput,
	'assets.detach': assetsDetachInput,
	'assets.archive': assetsArchiveInput,
	'assets.restore': assetsRestoreInput,
	'assets.delete': assetsDeleteInput,
	'assets.listTypes': assetsListTypesInput,
	'assets.listFields': assetsListFieldsInput,
	'maintenance.list': maintenanceListInput,
	'maintenance.listPrograms': maintenanceListProgramsInput,
	'maintenance.listHistory': maintenanceListHistoryInput,
	'schedules.get': schedulesGetInput,
	'schedules.listOccurrences': schedulesListOccurrencesInput,
	'schedules.create': schedulesCreateInput,
	'schedules.setAssignees': schedulesSetAssigneesInput,
	'schedules.setRecurrence': schedulesSetRecurrenceInput,
	'schedules.pause': schedulesPauseInput,
	'schedules.resume': schedulesResumeInput,
	'schedules.end': schedulesEndInput,
	'schedules.delete': schedulesDeleteInput,
	'users.list': usersListInput,
	'users.getAttributes': usersGetAttributesInput,
	'users.save': usersSaveInput,
	'permissionSets.list': permissionSetsListInput,
	'permissionSets.assign': permissionSetsAssignInput,
	'groups.list': groupsListInput,
	'groups.create': groupsCreateInput,
	'groups.listUsers': groupsListUsersInput,
	'groups.addUser': groupsAddUserInput,
	'groups.removeUser': groupsRemoveUserInput,
	'sites.list': sitesListInput,
	'sites.get': sitesGetInput,
	'sites.listUsers': sitesListUsersInput,
	'sites.create': sitesCreateInput,
	'sites.rename': sitesRenameInput,
	'sites.move': sitesMoveInput,
	'sites.search': sitesSearchInput,
	'sites.addUsers': sitesAddUsersInput,
	'sites.removeUsers': sitesRemoveUsersInput,
	'sites.delete': sitesDeleteInput,
	'investigations.list': investigationsListInput,
	'investigations.get': investigationsGetInput,
	'investigations.listActions': investigationsListActionsInput,
	'investigations.listIssues': investigationsListIssuesInput,
	'investigations.listCategories': investigationsListCategoriesInput,
	'investigations.create': investigationsCreateInput,
	'investigations.delete': investigationsDeleteInput,
	'companies.list': companiesListInput,
	'companies.get': companiesGetInput,
	'documents.search': documentsSearchInput,
	'headsUps.list': headsUpsListInput,
	'headsUps.listUsers': headsUpsListUsersInput,
	'training.listCourses': trainingListCoursesInput,
	'training.listEnrollments': trainingListEnrollmentsInput,
	'training.listProgress': trainingListProgressInput,
	'training.setAssignments': trainingSetAssignmentsInput,
	'responseSets.list': responseSetsListInput,
	'responseSets.get': responseSetsGetInput,
	'responseSets.addResponse': responseSetsAddResponseInput,
	'responseSets.deleteResponse': responseSetsDeleteResponseInput,
	'webhookEndpoints.list': webhookEndpointsListInput,
	'webhookEndpoints.create': webhookEndpointsCreateInput,
	'webhookEndpoints.delete': webhookEndpointsDeleteInput,
};
const inspectionsSearchOutput = z.looseObject({
	count: numeric.nullish(),
	total: numeric.nullish(),
	audits: z
		.array(
			z.looseObject({
				audit_id: reference.nullish(),
				template_id: reference.nullish(),
				modified_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const inspectionsGetDetailsOutput = z.looseObject({
	inspection: z
		.looseObject({
			metadata: z
				.looseObject({
					inspection_id: reference.nullish(),
					inspection_name: z.string().nullish(),
					created_time: z.string().nullish(),
					last_modified_time: z.string().nullish(),
					last_modified_by: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					completed_time: z.string().nullish(),
					is_marked_as_complete: z.boolean().nullish(),
					is_archived: z.boolean().nullish(),
					start_trigger: z.string().nullish(),
					score: z
						.looseObject({
							combined_score_percentage: numeric.nullish(),
							combined_total_score: numeric.nullish(),
							combined_score: numeric.nullish(),
						})
						.nullish(),
					site: z
						.looseObject({
							site_id: reference.nullish(),
							site_name: z.string().nullish(),
						})
						.nullish(),
					owner: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			template: z
				.looseObject({
					template_id: reference.nullish(),
					template_name: z.string().nullish(),
					template_revision_id: reference.nullish(),
				})
				.nullish(),
			items: z
				.array(
					z.looseObject({
						item_id: reference.nullish(),
						type: z.string().nullish(),
						label: z.string().nullish(),
						parent_id: reference.nullish(),
						flagged: z.boolean().nullish(),
						last_modified_time: z.string().nullish(),
						item_score: z
							.looseObject({
								score_percentage: numeric.nullish(),
								max_score: numeric.nullish(),
								score: numeric.nullish(),
							})
							.nullish(),
						combined_item_score: z
							.looseObject({
								combined_score_percentage: numeric.nullish(),
								combined_max_score: numeric.nullish(),
								combined_score: numeric.nullish(),
							})
							.nullish(),
						text_item: z.looseObject({ text: z.string().nullish() }).nullish(),
						datetime_item: z
							.looseObject({ datetime: z.string().nullish() })
							.nullish(),
						address_item: z
							.looseObject({
								location_text: z.string().nullish(),
								location: z
									.looseObject({
										name: z.string().nullish(),
										thoroughfare: z.string().nullish(),
										sub_thoroughfare: z.string().nullish(),
										locality: z.string().nullish(),
										sub_locality: z.string().nullish(),
										administrative_area: z.string().nullish(),
										sub_administrative_area: z.string().nullish(),
										postal_code: z.string().nullish(),
										country: z.string().nullish(),
										iso_country_code: z.string().nullish(),
										geo_position: z
											.looseObject({
												longitude: z.json().nullish(),
												latitude: z.json().nullish(),
												accuracy: z.json().nullish(),
											})
											.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						checkbox_item: z
							.looseObject({ checked: z.boolean().nullish() })
							.nullish(),
						list_items: z
							.looseObject({
								responses: z
									.array(
										z.looseObject({
											id: reference.nullish(),
											value: z.string().nullish(),
										}),
									)
									.nullish(),
								responseset_id: reference.nullish(),
							})
							.nullish(),
						question_item: z
							.looseObject({
								responses: z
									.array(
										z.looseObject({
											id: reference.nullish(),
											value: z.string().nullish(),
										}),
									)
									.nullish(),
								responseset_id: reference.nullish(),
							})
							.nullish(),
						media_item: z
							.looseObject({
								media: z
									.array(
										z.looseObject({
											id: reference.nullish(),
											url: z.string().nullish(),
											media_type: z.string().nullish(),
											filename: z.string().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						drawing_item: z
							.looseObject({
								image: z
									.looseObject({
										id: reference.nullish(),
										url: z.string().nullish(),
										media_type: z.string().nullish(),
										filename: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						signature_item: z
							.looseObject({
								image: z
									.looseObject({
										id: reference.nullish(),
										url: z.string().nullish(),
										media_type: z.string().nullish(),
										filename: z.string().nullish(),
									})
									.nullish(),
								name: z.string().nullish(),
								signed_at_time: z.string().nullish(),
							})
							.nullish(),
						temperature_item: z
							.looseObject({
								temperature: numeric.nullish(),
								scale: z.string().nullish(),
							})
							.nullish(),
						slider_item: z.looseObject({ answer: numeric.nullish() }).nullish(),
						asset_item: z
							.looseObject({ asset_id: reference.nullish() })
							.nullish(),
						site_item: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						page_item: z
							.looseObject({
								approval: z
									.looseObject({
										approval_state: z.string().nullish(),
										requested_at_time: z.string().nullish(),
										requested_by: z
											.looseObject({
												id: z.json().nullish(),
												name: z.json().nullish(),
											})
											.nullish(),
										approved_at_time: z.string().nullish(),
										approved_by: z
											.looseObject({
												id: z.json().nullish(),
												name: z.json().nullish(),
											})
											.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						section_item: z.record(z.string(), z.json()).nullish(),
						repeated_section: z.record(z.string(), z.json()).nullish(),
						repeated_section_prototype_item: z
							.record(z.string(), z.json())
							.nullish(),
						repeated_section_instance_item: z
							.record(z.string(), z.json())
							.nullish(),
						logic_item: z.record(z.string(), z.json()).nullish(),
						company_item: z
							.looseObject({ company_id: reference.nullish() })
							.nullish(),
						table_page_item: z.record(z.string(), z.json()).nullish(),
						table_item: z
							.looseObject({ max_lines: numeric.nullish() })
							.nullish(),
						table_line_item: z.record(z.string(), z.json()).nullish(),
						attachments: z
							.looseObject({
								note: z.string().nullish(),
								media: z
									.array(
										z.looseObject({
											id: reference.nullish(),
											url: z.string().nullish(),
											media_type: z.json().nullish(),
											filename: z.string().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const inspectionsGetAnswersOutput = z.looseObject({
	result: z
		.looseObject({
			question_id: reference.nullish(),
			modified_at: z.string().nullish(),
			text_answer: z
				.looseObject({
					answer: z.string().nullish(),
					attachments: z
						.looseObject({
							note: z.string().nullish(),
							media: z
								.array(
									z.looseObject({
										media: z
											.looseObject({
												id: reference.nullish(),
												token: z.string().nullish(),
												filename: z.string().nullish(),
												media_type: z.string().nullish(),
											})
											.nullish(),
										filename: z.string().nullish(),
										created_at: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			datetime_answer: z
				.looseObject({
					answer: z.string().nullish(),
					attachments: z
						.looseObject({
							note: z.string().nullish(),
							media: z
								.array(
									z.looseObject({
										media: z
											.looseObject({
												id: reference.nullish(),
												token: z.string().nullish(),
												filename: z.string().nullish(),
												media_type: z.string().nullish(),
											})
											.nullish(),
										filename: z.string().nullish(),
										created_at: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			address_answer: z
				.looseObject({
					location_text: z.string().nullish(),
					location: z
						.looseObject({
							name: z.string().nullish(),
							thoroughfare: z.string().nullish(),
							sub_thoroughfare: z.string().nullish(),
							locality: z.string().nullish(),
							sub_locality: z.string().nullish(),
							administrative_area: z.string().nullish(),
							sub_administrative_area: z.string().nullish(),
							postal_code: z.string().nullish(),
							country: z.string().nullish(),
							iso_country_code: z.string().nullish(),
							geo_position: z
								.looseObject({
									longitude: numeric.nullish(),
									latitude: numeric.nullish(),
									accuracy: numeric.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					attachments: z
						.looseObject({
							note: z.string().nullish(),
							media: z
								.array(
									z.looseObject({
										media: z
											.looseObject({
												id: reference.nullish(),
												token: z.string().nullish(),
												filename: z.string().nullish(),
												media_type: z.string().nullish(),
											})
											.nullish(),
										filename: z.string().nullish(),
										created_at: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			checkbox_answer: z
				.looseObject({
					answer: z.boolean().nullish(),
					attachments: z
						.looseObject({
							note: z.string().nullish(),
							media: z
								.array(
									z.looseObject({
										media: z
											.looseObject({
												id: reference.nullish(),
												token: z.string().nullish(),
												filename: z.string().nullish(),
												media_type: z.string().nullish(),
											})
											.nullish(),
										filename: z.string().nullish(),
										created_at: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			dynamicfield_answer: z
				.looseObject({
					items: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								children: z
									.array(
										z.looseObject({
											answer_id: reference.nullish(),
											question_id: reference.nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			list_answer: z
				.looseObject({
					responses: z.array(z.string()).nullish(),
					note: z.string().nullish(),
					media: z
						.array(
							z.looseObject({
								media: z
									.looseObject({
										id: reference.nullish(),
										token: z.string().nullish(),
										filename: z.string().nullish(),
										media_type: z.string().nullish(),
									})
									.nullish(),
								filename: z.string().nullish(),
								created_at: z.string().nullish(),
							}),
						)
						.nullish(),
					attachments: z
						.looseObject({
							note: z.string().nullish(),
							media: z
								.array(
									z.looseObject({
										media: z
											.looseObject({
												id: reference.nullish(),
												token: z.string().nullish(),
												filename: z.string().nullish(),
												media_type: z.string().nullish(),
											})
											.nullish(),
										filename: z.string().nullish(),
										created_at: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			question_answer: z
				.looseObject({
					responses: z.array(z.string()).nullish(),
					note: z.string().nullish(),
					media: z
						.array(
							z.looseObject({
								media: z
									.looseObject({
										id: reference.nullish(),
										token: z.string().nullish(),
										filename: z.string().nullish(),
										media_type: z.string().nullish(),
									})
									.nullish(),
								filename: z.string().nullish(),
								created_at: z.string().nullish(),
							}),
						)
						.nullish(),
					attachments: z
						.looseObject({
							note: z.string().nullish(),
							media: z
								.array(
									z.looseObject({
										media: z
											.looseObject({
												id: reference.nullish(),
												token: z.string().nullish(),
												filename: z.string().nullish(),
												media_type: z.string().nullish(),
											})
											.nullish(),
										filename: z.string().nullish(),
										created_at: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			media_answer: z
				.looseObject({
					media: z
						.array(
							z.looseObject({
								media: z
									.looseObject({
										id: reference.nullish(),
										token: z.string().nullish(),
										filename: z.string().nullish(),
										media_type: z.string().nullish(),
									})
									.nullish(),
								filename: z.string().nullish(),
								created_at: z.string().nullish(),
							}),
						)
						.nullish(),
					attachments: z
						.looseObject({
							note: z.string().nullish(),
							media: z
								.array(
									z.looseObject({
										media: z
											.looseObject({
												id: z.json().nullish(),
												token: z.json().nullish(),
												filename: z.json().nullish(),
												media_type: z.json().nullish(),
											})
											.nullish(),
										filename: z.string().nullish(),
										created_at: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			drawing_answer: z
				.looseObject({
					media: z
						.looseObject({
							id: reference.nullish(),
							token: z.string().nullish(),
							filename: z.string().nullish(),
							media_type: z.string().nullish(),
						})
						.nullish(),
					attachments: z
						.looseObject({
							note: z.string().nullish(),
							media: z
								.array(
									z.looseObject({
										media: z
											.looseObject({
												id: reference.nullish(),
												token: z.string().nullish(),
												filename: z.string().nullish(),
												media_type: z.string().nullish(),
											})
											.nullish(),
										filename: z.string().nullish(),
										created_at: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			signature_answer: z
				.looseObject({
					media: z
						.looseObject({
							id: reference.nullish(),
							token: z.string().nullish(),
							filename: z.string().nullish(),
							media_type: z.string().nullish(),
						})
						.nullish(),
					name: z.string().nullish(),
					signed_at: z.string().nullish(),
					attachments: z
						.looseObject({
							note: z.string().nullish(),
							media: z
								.array(
									z.looseObject({
										media: z
											.looseObject({
												id: reference.nullish(),
												token: z.string().nullish(),
												filename: z.string().nullish(),
												media_type: z.string().nullish(),
											})
											.nullish(),
										filename: z.string().nullish(),
										created_at: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			temperature_answer: z
				.looseObject({
					answer: numeric.nullish(),
					recorded_at: z.string().nullish(),
					attachments: z
						.looseObject({
							note: z.string().nullish(),
							media: z
								.array(
									z.looseObject({
										media: z
											.looseObject({
												id: reference.nullish(),
												token: z.string().nullish(),
												filename: z.string().nullish(),
												media_type: z.string().nullish(),
											})
											.nullish(),
										filename: z.string().nullish(),
										created_at: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			slider_answer: z
				.looseObject({
					answer: numeric.nullish(),
					attachments: z
						.looseObject({
							note: z.string().nullish(),
							media: z
								.array(
									z.looseObject({
										media: z
											.looseObject({
												id: reference.nullish(),
												token: z.string().nullish(),
												filename: z.string().nullish(),
												media_type: z.string().nullish(),
											})
											.nullish(),
										filename: z.string().nullish(),
										created_at: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			site_answer: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					region: z.string().nullish(),
					area: z.string().nullish(),
				})
				.nullish(),
			switch_answer: z.looseObject({ answer: z.boolean().nullish() }).nullish(),
			asset_answer: z
				.looseObject({
					asset_id: reference.nullish(),
					attachments: z
						.looseObject({
							note: z.string().nullish(),
							media: z
								.array(
									z.looseObject({
										media: z
											.looseObject({
												id: reference.nullish(),
												token: z.string().nullish(),
												filename: z.string().nullish(),
												media_type: z.string().nullish(),
											})
											.nullish(),
										filename: z.string().nullish(),
										created_at: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			calculation_answer: z
				.looseObject({
					answer: z
						.looseObject({
							status: z.string().nullish(),
							error_parameters: z.array(z.string()).nullish(),
							single_value: z
								.looseObject({ value: z.string().nullish() })
								.nullish(),
							multiple_value: z
								.looseObject({ values: z.array(z.string()).nullish() })
								.nullish(),
						})
						.nullish(),
					attachments: z
						.looseObject({
							note: z.string().nullish(),
							media: z
								.array(
									z.looseObject({
										media: z
											.looseObject({
												id: reference.nullish(),
												token: z.string().nullish(),
												filename: z.string().nullish(),
												media_type: z.string().nullish(),
											})
											.nullish(),
										filename: z.string().nullish(),
										created_at: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			company_answer: z
				.looseObject({
					company_id: reference.nullish(),
					attachments: z
						.looseObject({
							note: z.string().nullish(),
							media: z
								.array(
									z.looseObject({
										media: z
											.looseObject({
												id: reference.nullish(),
												token: z.string().nullish(),
												filename: z.string().nullish(),
												media_type: z.string().nullish(),
											})
											.nullish(),
										filename: z.string().nullish(),
										created_at: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					company_name: z.string().nullish(),
				})
				.nullish(),
			table_answer: z
				.looseObject({
					lines: z
						.array(
							z.looseObject({
								line_id: reference.nullish(),
								cells: z
									.array(
										z.looseObject({
											repeated_section_question_id: reference.nullish(),
											repeated_section_answer_id: reference.nullish(),
											text_answer: z
												.looseObject({
													answer: z.string().nullish(),
													attachments: z
														.looseObject({
															note: z.json().nullish(),
															media: z.array(z.json()).nullish(),
														})
														.nullish(),
												})
												.nullish(),
											calculation_answer: z
												.looseObject({
													answer: z
														.looseObject({
															status: z.json().nullish(),
															error_parameters: z.array(z.json()).nullish(),
															single_value: z
																.looseObject({ value: z.json().nullish() })
																.nullish(),
															multiple_value: z
																.looseObject({ values: z.json().nullish() })
																.nullish(),
														})
														.nullish(),
													attachments: z
														.looseObject({
															note: z.json().nullish(),
															media: z.array(z.json()).nullish(),
														})
														.nullish(),
												})
												.nullish(),
											temperature_answer: z
												.looseObject({
													answer: numeric.nullish(),
													recorded_at: z.string().nullish(),
													attachments: z
														.looseObject({
															note: z.json().nullish(),
															media: z.array(z.json()).nullish(),
														})
														.nullish(),
												})
												.nullish(),
											checkbox_answer: z
												.looseObject({
													answer: z.boolean().nullish(),
													attachments: z
														.looseObject({
															note: z.json().nullish(),
															media: z.array(z.json()).nullish(),
														})
														.nullish(),
												})
												.nullish(),
											datetime_answer: z
												.looseObject({
													answer: z.string().nullish(),
													attachments: z
														.looseObject({
															note: z.json().nullish(),
															media: z.array(z.json()).nullish(),
														})
														.nullish(),
												})
												.nullish(),
											switch_answer: z
												.looseObject({ answer: z.boolean().nullish() })
												.nullish(),
											media_answer: z
												.looseObject({
													media: z
														.array(
															z.looseObject({
																media: z.json().nullish(),
																filename: z.json().nullish(),
																created_at: z.json().nullish(),
															}),
														)
														.nullish(),
													attachments: z
														.looseObject({
															note: z.json().nullish(),
															media: z.json().nullish(),
														})
														.nullish(),
												})
												.nullish(),
											list_answer: z
												.looseObject({
													responses: z.array(z.json()).nullish(),
													note: z.string().nullish(),
													media: z
														.array(
															z.looseObject({
																media: z.json().nullish(),
																filename: z.json().nullish(),
																created_at: z.json().nullish(),
															}),
														)
														.nullish(),
													attachments: z
														.looseObject({
															note: z.json().nullish(),
															media: z.array(z.json()).nullish(),
														})
														.nullish(),
												})
												.nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			location: z
				.looseObject({
					longitude: numeric.nullish(),
					latitude: numeric.nullish(),
					accuracy: numeric.nullish(),
				})
				.nullish(),
			inactive_state: z
				.looseObject({ inactive: z.boolean().nullish() })
				.nullish(),
		})
		.nullish(),
	error: z
		.looseObject({
			code: numeric.nullish(),
			message: z.string().nullish(),
			details: z
				.array(z.looseObject({ '@type': z.string().nullish() }))
				.nullish(),
		})
		.nullish(),
});
const inspectionsGetLegacyOutput = z.looseObject({
	template_id: reference.nullish(),
	audit_id: reference.nullish(),
	archived: z.boolean().nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
	audit_data: z
		.looseObject({
			score: numeric.nullish(),
			total_score: numeric.nullish(),
			percentage: numeric.nullish(),
			name: z.string().nullish(),
			duration: z.string().nullish(),
			authorship: z
				.looseObject({
					device_id: reference.nullish(),
					owner: z.string().nullish(),
					owner_id: reference.nullish(),
					author: z.string().nullish(),
					author_id: reference.nullish(),
				})
				.nullish(),
			date_completed: z.string().nullish(),
			date_modified: z.string().nullish(),
			date_started: z.string().nullish(),
			site: z.looseObject({ name: z.string().nullish() }).nullish(),
		})
		.nullish(),
	template_data: z
		.looseObject({
			authorship: z
				.looseObject({
					device_id: reference.nullish(),
					owner: z.string().nullish(),
					owner_id: reference.nullish(),
					author: z.string().nullish(),
					author_id: reference.nullish(),
				})
				.nullish(),
			metadata: z
				.looseObject({
					name: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
			response_sets: z
				.record(
					z.string(),
					z.looseObject({
						id: reference.nullish(),
						type: z.string().nullish(),
						responses: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									colour: z.string().nullish(),
									enable_score: z.boolean().nullish(),
									label: z.string().nullish(),
									score: numeric.nullish(),
									short_label: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	header_items: z
		.array(
			z.looseObject({
				item_id: reference.nullish(),
				label: z.string().nullish(),
				type: z.string().nullish(),
				children: z.array(z.string()).nullish(),
				parent_id: reference.nullish(),
				responses: z
					.looseObject({
						text: z.string().nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						time: z.string().nullish(),
						location_text: z.string().nullish(),
						location: z
							.looseObject({
								administrative_area: z.string().nullish(),
								country: z.string().nullish(),
								formatted_address: z.array(z.string()).nullish(),
								geometry: z
									.looseObject({
										type: z.json().nullish(),
										coordinates: z.array(z.json()).nullish(),
									})
									.nullish(),
								iso_country_code: z.string().nullish(),
								locality: z.string().nullish(),
								name: z.string().nullish(),
								postal_code: z.string().nullish(),
								sub_administrative_area: z.string().nullish(),
								sub_locality: z.string().nullish(),
								sub_thoroughfare: z.string().nullish(),
								thoroughfare: z.string().nullish(),
							})
							.nullish(),
						selected: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									colour: z.string().nullish(),
									enable_score: z.boolean().nullish(),
									label: z.string().nullish(),
									score: numeric.nullish(),
									short_label: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
						failed: z.boolean().nullish(),
						media: z
							.array(
								z.looseObject({
									date_created: z.string().nullish(),
									file_ext: z.string().nullish(),
									media_id: reference.nullish(),
									label: z.string().nullish(),
									href: z.string().nullish(),
								}),
							)
							.nullish(),
						image: z
							.looseObject({
								date_created: z.string().nullish(),
								file_ext: z.string().nullish(),
								media_id: reference.nullish(),
								label: z.string().nullish(),
								href: z.string().nullish(),
							})
							.nullish(),
						scoring: z
							.looseObject({
								combined_score: numeric.nullish(),
								combined_max_score: numeric.nullish(),
								combined_score_percentage: numeric.nullish(),
								score: numeric.nullish(),
								max_score: numeric.nullish(),
								score_percentage: numeric.nullish(),
							})
							.nullish(),
						notes: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	items: z
		.array(
			z.looseObject({
				item_id: reference.nullish(),
				label: z.string().nullish(),
				type: z.string().nullish(),
				children: z.array(z.string()).nullish(),
				parent_id: reference.nullish(),
				responses: z
					.looseObject({
						text: z.string().nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						time: z.string().nullish(),
						location_text: z.string().nullish(),
						location: z
							.looseObject({
								administrative_area: z.string().nullish(),
								country: z.string().nullish(),
								formatted_address: z.array(z.string()).nullish(),
								geometry: z
									.looseObject({
										type: z.json().nullish(),
										coordinates: z.array(z.json()).nullish(),
									})
									.nullish(),
								iso_country_code: z.string().nullish(),
								locality: z.string().nullish(),
								name: z.string().nullish(),
								postal_code: z.string().nullish(),
								sub_administrative_area: z.string().nullish(),
								sub_locality: z.string().nullish(),
								sub_thoroughfare: z.string().nullish(),
								thoroughfare: z.string().nullish(),
							})
							.nullish(),
						selected: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									colour: z.string().nullish(),
									enable_score: z.boolean().nullish(),
									label: z.string().nullish(),
									score: numeric.nullish(),
									short_label: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
						failed: z.boolean().nullish(),
						media: z
							.array(
								z.looseObject({
									date_created: z.string().nullish(),
									file_ext: z.string().nullish(),
									media_id: reference.nullish(),
									label: z.string().nullish(),
									href: z.string().nullish(),
								}),
							)
							.nullish(),
						image: z
							.looseObject({
								date_created: z.string().nullish(),
								file_ext: z.string().nullish(),
								media_id: reference.nullish(),
								label: z.string().nullish(),
								href: z.string().nullish(),
							})
							.nullish(),
						scoring: z
							.looseObject({
								combined_score: numeric.nullish(),
								combined_max_score: numeric.nullish(),
								combined_score_percentage: numeric.nullish(),
								score: numeric.nullish(),
								max_score: numeric.nullish(),
								score_percentage: numeric.nullish(),
							})
							.nullish(),
						notes: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const inspectionsStartOutput = z.looseObject({
	template_id: reference.nullish(),
	audit_id: reference.nullish(),
	archived: z.boolean().nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
	audit_data: z
		.looseObject({
			score: numeric.nullish(),
			total_score: numeric.nullish(),
			percentage: numeric.nullish(),
			name: z.string().nullish(),
			duration: z.string().nullish(),
			authorship: z
				.looseObject({
					device_id: reference.nullish(),
					owner: z.string().nullish(),
					owner_id: reference.nullish(),
					author: z.string().nullish(),
					author_id: reference.nullish(),
				})
				.nullish(),
			date_completed: z.string().nullish(),
			date_modified: z.string().nullish(),
			date_started: z.string().nullish(),
			site: z.looseObject({ name: z.string().nullish() }).nullish(),
		})
		.nullish(),
	template_data: z
		.looseObject({
			authorship: z
				.looseObject({
					device_id: reference.nullish(),
					owner: z.string().nullish(),
					owner_id: reference.nullish(),
					author: z.string().nullish(),
					author_id: reference.nullish(),
				})
				.nullish(),
			metadata: z
				.looseObject({
					name: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
			response_sets: z
				.record(
					z.string(),
					z.looseObject({
						id: reference.nullish(),
						type: z.string().nullish(),
						responses: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									colour: z.string().nullish(),
									enable_score: z.boolean().nullish(),
									label: z.string().nullish(),
									score: numeric.nullish(),
									short_label: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	header_items: z
		.array(
			z.looseObject({
				item_id: reference.nullish(),
				label: z.string().nullish(),
				type: z.string().nullish(),
				children: z.array(z.string()).nullish(),
				parent_id: reference.nullish(),
				responses: z
					.looseObject({
						text: z.string().nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						time: z.string().nullish(),
						location_text: z.string().nullish(),
						location: z
							.looseObject({
								administrative_area: z.string().nullish(),
								country: z.string().nullish(),
								formatted_address: z.array(z.string()).nullish(),
								geometry: z
									.looseObject({
										type: z.json().nullish(),
										coordinates: z.array(z.json()).nullish(),
									})
									.nullish(),
								iso_country_code: z.string().nullish(),
								locality: z.string().nullish(),
								name: z.string().nullish(),
								postal_code: z.string().nullish(),
								sub_administrative_area: z.string().nullish(),
								sub_locality: z.string().nullish(),
								sub_thoroughfare: z.string().nullish(),
								thoroughfare: z.string().nullish(),
							})
							.nullish(),
						selected: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									colour: z.string().nullish(),
									enable_score: z.boolean().nullish(),
									label: z.string().nullish(),
									score: numeric.nullish(),
									short_label: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
						failed: z.boolean().nullish(),
						media: z
							.array(
								z.looseObject({
									date_created: z.string().nullish(),
									file_ext: z.string().nullish(),
									media_id: reference.nullish(),
									label: z.string().nullish(),
									href: z.string().nullish(),
								}),
							)
							.nullish(),
						image: z
							.looseObject({
								date_created: z.string().nullish(),
								file_ext: z.string().nullish(),
								media_id: reference.nullish(),
								label: z.string().nullish(),
								href: z.string().nullish(),
							})
							.nullish(),
						scoring: z
							.looseObject({
								combined_score: numeric.nullish(),
								combined_max_score: numeric.nullish(),
								combined_score_percentage: numeric.nullish(),
								score: numeric.nullish(),
								max_score: numeric.nullish(),
								score_percentage: numeric.nullish(),
							})
							.nullish(),
						notes: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	items: z
		.array(
			z.looseObject({
				item_id: reference.nullish(),
				label: z.string().nullish(),
				type: z.string().nullish(),
				children: z.array(z.string()).nullish(),
				parent_id: reference.nullish(),
				responses: z
					.looseObject({
						text: z.string().nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						time: z.string().nullish(),
						location_text: z.string().nullish(),
						location: z
							.looseObject({
								administrative_area: z.string().nullish(),
								country: z.string().nullish(),
								formatted_address: z.array(z.string()).nullish(),
								geometry: z
									.looseObject({
										type: z.json().nullish(),
										coordinates: z.array(z.json()).nullish(),
									})
									.nullish(),
								iso_country_code: z.string().nullish(),
								locality: z.string().nullish(),
								name: z.string().nullish(),
								postal_code: z.string().nullish(),
								sub_administrative_area: z.string().nullish(),
								sub_locality: z.string().nullish(),
								sub_thoroughfare: z.string().nullish(),
								thoroughfare: z.string().nullish(),
							})
							.nullish(),
						selected: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									colour: z.string().nullish(),
									enable_score: z.boolean().nullish(),
									label: z.string().nullish(),
									score: numeric.nullish(),
									short_label: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
						failed: z.boolean().nullish(),
						media: z
							.array(
								z.looseObject({
									date_created: z.string().nullish(),
									file_ext: z.string().nullish(),
									media_id: reference.nullish(),
									label: z.string().nullish(),
									href: z.string().nullish(),
								}),
							)
							.nullish(),
						image: z
							.looseObject({
								date_created: z.string().nullish(),
								file_ext: z.string().nullish(),
								media_id: reference.nullish(),
								label: z.string().nullish(),
								href: z.string().nullish(),
							})
							.nullish(),
						scoring: z
							.looseObject({
								combined_score: numeric.nullish(),
								combined_max_score: numeric.nullish(),
								combined_score_percentage: numeric.nullish(),
								score: numeric.nullish(),
								max_score: numeric.nullish(),
								score_percentage: numeric.nullish(),
							})
							.nullish(),
						notes: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const inspectionsSetAnswersOutput = z.looseObject({
	template_id: reference.nullish(),
	audit_id: reference.nullish(),
	archived: z.boolean().nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
	audit_data: z
		.looseObject({
			score: numeric.nullish(),
			total_score: numeric.nullish(),
			percentage: numeric.nullish(),
			name: z.string().nullish(),
			duration: z.string().nullish(),
			authorship: z
				.looseObject({
					device_id: reference.nullish(),
					owner: z.string().nullish(),
					owner_id: reference.nullish(),
					author: z.string().nullish(),
					author_id: reference.nullish(),
				})
				.nullish(),
			date_completed: z.string().nullish(),
			date_modified: z.string().nullish(),
			date_started: z.string().nullish(),
			site: z.looseObject({ name: z.string().nullish() }).nullish(),
		})
		.nullish(),
	template_data: z
		.looseObject({
			authorship: z
				.looseObject({
					device_id: reference.nullish(),
					owner: z.string().nullish(),
					owner_id: reference.nullish(),
					author: z.string().nullish(),
					author_id: reference.nullish(),
				})
				.nullish(),
			metadata: z
				.looseObject({
					name: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
			response_sets: z
				.record(
					z.string(),
					z.looseObject({
						id: reference.nullish(),
						type: z.string().nullish(),
						responses: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									colour: z.string().nullish(),
									enable_score: z.boolean().nullish(),
									label: z.string().nullish(),
									score: numeric.nullish(),
									short_label: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	header_items: z
		.array(
			z.looseObject({
				item_id: reference.nullish(),
				label: z.string().nullish(),
				type: z.string().nullish(),
				children: z.array(z.string()).nullish(),
				parent_id: reference.nullish(),
				responses: z
					.looseObject({
						text: z.string().nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						time: z.string().nullish(),
						location_text: z.string().nullish(),
						location: z
							.looseObject({
								administrative_area: z.string().nullish(),
								country: z.string().nullish(),
								formatted_address: z.array(z.string()).nullish(),
								geometry: z
									.looseObject({
										type: z.json().nullish(),
										coordinates: z.array(z.json()).nullish(),
									})
									.nullish(),
								iso_country_code: z.string().nullish(),
								locality: z.string().nullish(),
								name: z.string().nullish(),
								postal_code: z.string().nullish(),
								sub_administrative_area: z.string().nullish(),
								sub_locality: z.string().nullish(),
								sub_thoroughfare: z.string().nullish(),
								thoroughfare: z.string().nullish(),
							})
							.nullish(),
						selected: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									colour: z.string().nullish(),
									enable_score: z.boolean().nullish(),
									label: z.string().nullish(),
									score: numeric.nullish(),
									short_label: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
						failed: z.boolean().nullish(),
						media: z
							.array(
								z.looseObject({
									date_created: z.string().nullish(),
									file_ext: z.string().nullish(),
									media_id: reference.nullish(),
									label: z.string().nullish(),
									href: z.string().nullish(),
								}),
							)
							.nullish(),
						image: z
							.looseObject({
								date_created: z.string().nullish(),
								file_ext: z.string().nullish(),
								media_id: reference.nullish(),
								label: z.string().nullish(),
								href: z.string().nullish(),
							})
							.nullish(),
						scoring: z
							.looseObject({
								combined_score: numeric.nullish(),
								combined_max_score: numeric.nullish(),
								combined_score_percentage: numeric.nullish(),
								score: numeric.nullish(),
								max_score: numeric.nullish(),
								score_percentage: numeric.nullish(),
							})
							.nullish(),
						notes: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	items: z
		.array(
			z.looseObject({
				item_id: reference.nullish(),
				label: z.string().nullish(),
				type: z.string().nullish(),
				children: z.array(z.string()).nullish(),
				parent_id: reference.nullish(),
				responses: z
					.looseObject({
						text: z.string().nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						time: z.string().nullish(),
						location_text: z.string().nullish(),
						location: z
							.looseObject({
								administrative_area: z.string().nullish(),
								country: z.string().nullish(),
								formatted_address: z.array(z.string()).nullish(),
								geometry: z
									.looseObject({
										type: z.json().nullish(),
										coordinates: z.array(z.json()).nullish(),
									})
									.nullish(),
								iso_country_code: z.string().nullish(),
								locality: z.string().nullish(),
								name: z.string().nullish(),
								postal_code: z.string().nullish(),
								sub_administrative_area: z.string().nullish(),
								sub_locality: z.string().nullish(),
								sub_thoroughfare: z.string().nullish(),
								thoroughfare: z.string().nullish(),
							})
							.nullish(),
						selected: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									colour: z.string().nullish(),
									enable_score: z.boolean().nullish(),
									label: z.string().nullish(),
									score: numeric.nullish(),
									short_label: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
						failed: z.boolean().nullish(),
						media: z
							.array(
								z.looseObject({
									date_created: z.string().nullish(),
									file_ext: z.string().nullish(),
									media_id: reference.nullish(),
									label: z.string().nullish(),
									href: z.string().nullish(),
								}),
							)
							.nullish(),
						image: z
							.looseObject({
								date_created: z.string().nullish(),
								file_ext: z.string().nullish(),
								media_id: reference.nullish(),
								label: z.string().nullish(),
								href: z.string().nullish(),
							})
							.nullish(),
						scoring: z
							.looseObject({
								combined_score: numeric.nullish(),
								combined_max_score: numeric.nullish(),
								combined_score_percentage: numeric.nullish(),
								score: numeric.nullish(),
								max_score: numeric.nullish(),
								score_percentage: numeric.nullish(),
							})
							.nullish(),
						notes: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const inspectionsCloneOutput = z.looseObject({
	inspection_id: reference.nullish(),
});
const inspectionsCompleteOutput = z.looseObject({
	inspection_identity: z
		.looseObject({
			inspection_id: reference.nullish(),
			organisation_id: reference.nullish(),
		})
		.nullish(),
});
const inspectionsSetSiteOutput = z.looseObject({
	inspection_id: reference.nullish(),
});
const inspectionsSetOwnerOutput = z.looseObject({
	inspection_id: reference.nullish(),
});
const inspectionsArchiveOutput = z.looseObject({
	inspection_id: reference.nullish(),
});
const inspectionsRestoreOutput = z.looseObject({
	inspection_id: reference.nullish(),
});
const inspectionsDeleteOutput = z.looseObject({
	inspection_id: reference.nullish(),
});
const inspectionsGetAccessOutput = z.looseObject({
	inspection_identity: z
		.looseObject({
			inspection_id: reference.nullish(),
			organisation_id: reference.nullish(),
		})
		.nullish(),
	owner_id: reference.nullish(),
	permissions: z
		.array(
			z.looseObject({
				actor: z
					.looseObject({
						user: z.looseObject({ user_id: reference.nullish() }).nullish(),
						group: z.looseObject({ group_id: reference.nullish() }).nullish(),
						organisation: z
							.looseObject({ organisation_id: reference.nullish() })
							.nullish(),
						everyone: z.record(z.string(), z.json()).nullish(),
						selected_site: z.record(z.string(), z.json()).nullish(),
						site_intersection: z
							.looseObject({ group_id: reference.nullish() })
							.nullish(),
						cross_org: z.boolean().nullish(),
						organisation_id: reference.nullish(),
					})
					.nullish(),
				access_level: z.string().nullish(),
			}),
		)
		.nullish(),
});
const inspectionsSetAccessOutput = z.looseObject({
	inspection_identity: z
		.looseObject({
			inspection_id: reference.nullish(),
			organisation_id: reference.nullish(),
		})
		.nullish(),
	owner_id: reference.nullish(),
	permissions: z
		.array(
			z.looseObject({
				actor: z
					.looseObject({
						user: z.looseObject({ user_id: reference.nullish() }).nullish(),
						group: z.looseObject({ group_id: reference.nullish() }).nullish(),
						organisation: z
							.looseObject({ organisation_id: reference.nullish() })
							.nullish(),
						everyone: z.record(z.string(), z.json()).nullish(),
						selected_site: z.record(z.string(), z.json()).nullish(),
						site_intersection: z
							.looseObject({ group_id: reference.nullish() })
							.nullish(),
						cross_org: z.boolean().nullish(),
						organisation_id: reference.nullish(),
					})
					.nullish(),
				access_level: z.string().nullish(),
			}),
		)
		.nullish(),
});
const inspectionsShareOutput = z.looseObject({
	template_id: reference.nullish(),
	audit_id: reference.nullish(),
	archived: z.boolean().nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
	audit_data: z
		.looseObject({
			score: numeric.nullish(),
			total_score: numeric.nullish(),
			percentage: numeric.nullish(),
			name: z.string().nullish(),
			duration: z.string().nullish(),
			authorship: z
				.looseObject({
					device_id: reference.nullish(),
					owner: z.string().nullish(),
					owner_id: reference.nullish(),
					author: z.string().nullish(),
					author_id: reference.nullish(),
				})
				.nullish(),
			date_completed: z.string().nullish(),
			date_modified: z.string().nullish(),
			date_started: z.string().nullish(),
			site: z.looseObject({ name: z.string().nullish() }).nullish(),
		})
		.nullish(),
	template_data: z
		.looseObject({
			authorship: z
				.looseObject({
					device_id: reference.nullish(),
					owner: z.string().nullish(),
					owner_id: reference.nullish(),
					author: z.string().nullish(),
					author_id: reference.nullish(),
				})
				.nullish(),
			metadata: z
				.looseObject({
					name: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
			response_sets: z
				.record(
					z.string(),
					z.looseObject({
						id: reference.nullish(),
						type: z.string().nullish(),
						responses: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									colour: z.string().nullish(),
									enable_score: z.boolean().nullish(),
									label: z.string().nullish(),
									score: numeric.nullish(),
									short_label: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	header_items: z
		.array(
			z.looseObject({
				item_id: reference.nullish(),
				label: z.string().nullish(),
				type: z.string().nullish(),
				children: z.array(z.string()).nullish(),
				parent_id: reference.nullish(),
				responses: z
					.looseObject({
						text: z.string().nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						time: z.string().nullish(),
						location_text: z.string().nullish(),
						location: z
							.looseObject({
								administrative_area: z.string().nullish(),
								country: z.string().nullish(),
								formatted_address: z.array(z.string()).nullish(),
								geometry: z
									.looseObject({
										type: z.json().nullish(),
										coordinates: z.array(z.json()).nullish(),
									})
									.nullish(),
								iso_country_code: z.string().nullish(),
								locality: z.string().nullish(),
								name: z.string().nullish(),
								postal_code: z.string().nullish(),
								sub_administrative_area: z.string().nullish(),
								sub_locality: z.string().nullish(),
								sub_thoroughfare: z.string().nullish(),
								thoroughfare: z.string().nullish(),
							})
							.nullish(),
						selected: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									colour: z.string().nullish(),
									enable_score: z.boolean().nullish(),
									label: z.string().nullish(),
									score: numeric.nullish(),
									short_label: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
						failed: z.boolean().nullish(),
						media: z
							.array(
								z.looseObject({
									date_created: z.string().nullish(),
									file_ext: z.string().nullish(),
									media_id: reference.nullish(),
									label: z.string().nullish(),
									href: z.string().nullish(),
								}),
							)
							.nullish(),
						image: z
							.looseObject({
								date_created: z.string().nullish(),
								file_ext: z.string().nullish(),
								media_id: reference.nullish(),
								label: z.string().nullish(),
								href: z.string().nullish(),
							})
							.nullish(),
						scoring: z
							.looseObject({
								combined_score: numeric.nullish(),
								combined_max_score: numeric.nullish(),
								combined_score_percentage: numeric.nullish(),
								score: numeric.nullish(),
								max_score: numeric.nullish(),
								score_percentage: numeric.nullish(),
							})
							.nullish(),
						notes: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	items: z
		.array(
			z.looseObject({
				item_id: reference.nullish(),
				label: z.string().nullish(),
				type: z.string().nullish(),
				children: z.array(z.string()).nullish(),
				parent_id: reference.nullish(),
				responses: z
					.looseObject({
						text: z.string().nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						time: z.string().nullish(),
						location_text: z.string().nullish(),
						location: z
							.looseObject({
								administrative_area: z.string().nullish(),
								country: z.string().nullish(),
								formatted_address: z.array(z.string()).nullish(),
								geometry: z
									.looseObject({
										type: z.json().nullish(),
										coordinates: z.array(z.json()).nullish(),
									})
									.nullish(),
								iso_country_code: z.string().nullish(),
								locality: z.string().nullish(),
								name: z.string().nullish(),
								postal_code: z.string().nullish(),
								sub_administrative_area: z.string().nullish(),
								sub_locality: z.string().nullish(),
								sub_thoroughfare: z.string().nullish(),
								thoroughfare: z.string().nullish(),
							})
							.nullish(),
						selected: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									colour: z.string().nullish(),
									enable_score: z.boolean().nullish(),
									label: z.string().nullish(),
									score: numeric.nullish(),
									short_label: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
						failed: z.boolean().nullish(),
						media: z
							.array(
								z.looseObject({
									date_created: z.string().nullish(),
									file_ext: z.string().nullish(),
									media_id: reference.nullish(),
									label: z.string().nullish(),
									href: z.string().nullish(),
								}),
							)
							.nullish(),
						image: z
							.looseObject({
								date_created: z.string().nullish(),
								file_ext: z.string().nullish(),
								media_id: reference.nullish(),
								label: z.string().nullish(),
								href: z.string().nullish(),
							})
							.nullish(),
						scoring: z
							.looseObject({
								combined_score: numeric.nullish(),
								combined_max_score: numeric.nullish(),
								combined_score_percentage: numeric.nullish(),
								score: numeric.nullish(),
								max_score: numeric.nullish(),
								score_percentage: numeric.nullish(),
							})
							.nullish(),
						notes: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const inspectionsRemoveAccessOutput = z.looseObject({
	inspection_id: reference.nullish(),
});
const inspectionsGetAppLinkOutput = z.looseObject({
	url: z.string().nullish(),
	web_url: z.string().nullish(),
});
const inspectionsRevealReportLinkOutput = z.looseObject({
	url: z.string().nullish(),
});
const inspectionsDeleteReportLinkOutput = z.null();
const inspectionsExportOutput = z.looseObject({
	url: z.string().nullish(),
	status: z.string().nullish(),
	version: z.string().nullish(),
	info: z
		.array(
			z.looseObject({
				subject: z.string().nullish(),
				details: z.string().nullish(),
			}),
		)
		.nullish(),
});
const mediaGetDownloadOutput = z.looseObject({
	url: z.string().nullish(),
	upload_info: z
		.looseObject({
			multipart_upload: z
				.looseObject({
					upload_id: reference.nullish(),
					upload_bodies: z
						.array(
							z.looseObject({
								url: z.string().nullish(),
								part_number: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	download_info: z
		.looseObject({
			stream_info: z
				.looseObject({
					stream_url: z.string().nullish(),
					cookies: z.array(z.string()).nullish(),
				})
				.nullish(),
			mp4_info: z
				.looseObject({
					url: z.string().nullish(),
					captions_url: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	source: z.string().nullish(),
});
const templatesSearchOutput = z.looseObject({
	count: numeric.nullish(),
	total: numeric.nullish(),
	templates: z
		.array(
			z.looseObject({
				template_id: reference.nullish(),
				name: z.string().nullish(),
				modified_at: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const templatesGetOutput = z.looseObject({
	template: z
		.looseObject({
			id: reference.nullish(),
			revision_id: reference.nullish(),
			name: z.string().nullish(),
			permissions: z
				.looseObject({
					edit: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					view: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					owner: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					delete: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					context: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			items: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						label: z.string().nullish(),
						children: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									label: z.string().nullish(),
									children: z
										.array(
											z.looseObject({
												id: reference.nullish(),
												label: z.string().nullish(),
												children: z
													.array(
														z.looseObject({
															id: z.json().nullish(),
															label: z.json().nullish(),
															children: z.json().nullish(),
															section: z.json().nullish(),
															text: z.json().nullish(),
															list: z.json().nullish(),
															question: z.json().nullish(),
															checkbox: z.json().nullish(),
															logicfield: z.json().nullish(),
															dynamicfield: z.json().nullish(),
															media: z.json().nullish(),
															address: z.json().nullish(),
															datetime: z.json().nullish(),
															textsingle: z.json().nullish(),
															drawing: z.json().nullish(),
															signature: z.json().nullish(),
															category: z.json().nullish(),
															temperature: z.json().nullish(),
															slider: z.json().nullish(),
															instruction: z.json().nullish(),
															switch: z.json().nullish(),
															scanner: z.json().nullish(),
															asset: z.json().nullish(),
															site: z.json().nullish(),
															company: z.json().nullish(),
															table: z.json().nullish(),
															tablesection: z.json().nullish(),
															unsupported: z.json().nullish(),
															invalid: z.json().nullish(),
														}),
													)
													.nullish(),
												section: z
													.looseObject({
														approvers: z.json().nullish(),
														user_defined_approvers: z.json().nullish(),
													})
													.nullish(),
												text: z
													.looseObject({ options: z.json().nullish() })
													.nullish(),
												list: z
													.looseObject({
														options: z.json().nullish(),
														failed_responses: z.array(z.json()).nullish(),
														response_set_id: z.json().nullish(),
														multiple_selection: z.json().nullish(),
														calculation_data: z.json().nullish(),
													})
													.nullish(),
												question: z
													.looseObject({
														options: z.json().nullish(),
														failed_responses: z.array(z.json()).nullish(),
														response_set_id: z.json().nullish(),
														calculation_data: z.json().nullish(),
													})
													.nullish(),
												checkbox: z
													.looseObject({ options: z.json().nullish() })
													.nullish(),
												logicfield: z
													.looseObject({
														text_equal: z
															.looseObject({ value: z.json().nullish() })
															.nullish(),
														text_not_equal: z
															.looseObject({ value: z.json().nullish() })
															.nullish(),
														checkbox_checked: z.json().nullish(),
														checkbox_unchecked: z.json().nullish(),
														response_is_selected: z
															.looseObject({ responses: z.json().nullish() })
															.nullish(),
														response_is_not_selected: z
															.looseObject({ responses: z.json().nullish() })
															.nullish(),
														response_is: z
															.looseObject({ responses: z.json().nullish() })
															.nullish(),
														response_is_not: z
															.looseObject({ responses: z.json().nullish() })
															.nullish(),
														response_is_in: z
															.looseObject({ responses: z.json().nullish() })
															.nullish(),
														response_is_not_in: z
															.looseObject({ responses: z.json().nullish() })
															.nullish(),
														temperature_passes: z.json().nullish(),
														temperature_fails: z.json().nullish(),
														response_is_less_than: z
															.looseObject({ value: z.json().nullish() })
															.nullish(),
														response_is_less_than_or_equal_to: z
															.looseObject({ value: z.json().nullish() })
															.nullish(),
														response_is_equal_to: z
															.looseObject({ value: z.json().nullish() })
															.nullish(),
														response_is_not_equal_to: z
															.looseObject({ value: z.json().nullish() })
															.nullish(),
														response_is_greater_than: z
															.looseObject({ value: z.json().nullish() })
															.nullish(),
														response_is_greater_than_or_equal_to: z
															.looseObject({ value: z.json().nullish() })
															.nullish(),
														response_is_between: z
															.looseObject({
																lower: z.json().nullish(),
																upper: z.json().nullish(),
															})
															.nullish(),
														response_is_not_between: z
															.looseObject({
																lower: z.json().nullish(),
																upper: z.json().nullish(),
															})
															.nullish(),
														switch_is_on: z.json().nullish(),
														switch_is_off: z.json().nullish(),
														signature_exist: z.json().nullish(),
														signature_not_exist: z.json().nullish(),
														require_note: z.json().nullish(),
														require_media: z.json().nullish(),
														require_action: z.json().nullish(),
														skip_to: z
															.looseObject({
																target_item: z.json().nullish(),
																complete: z.json().nullish(),
															})
															.nullish(),
														preset_action_type_ids: z.array(z.json()).nullish(),
														procurement_trigger: z.json().nullish(),
													})
													.nullish(),
												dynamicfield: z
													.looseObject({ options: z.json().nullish() })
													.nullish(),
												media: z
													.looseObject({ options: z.json().nullish() })
													.nullish(),
												address: z
													.looseObject({ options: z.json().nullish() })
													.nullish(),
												datetime: z
													.looseObject({
														options: z.json().nullish(),
														enable_date: z.json().nullish(),
														enable_time: z.json().nullish(),
													})
													.nullish(),
												textsingle: z
													.looseObject({
														options: z.json().nullish(),
														text_format: z.json().nullish(),
														calculation_data: z.json().nullish(),
														reading_config_id: z.json().nullish(),
													})
													.nullish(),
												drawing: z
													.looseObject({
														options: z.json().nullish(),
														media: z.json().nullish(),
													})
													.nullish(),
												signature: z
													.looseObject({ options: z.json().nullish() })
													.nullish(),
												category: z.record(z.string(), z.json()).nullish(),
												temperature: z
													.looseObject({
														options: z
															.looseObject({
																is_mandatory: z.json().nullish(),
																weighting: z.json().nullish(),
															})
															.nullish(),
														display_unit: z.json().nullish(),
														between: z
															.looseObject({
																lower: z.json().nullish(),
																upper: z.json().nullish(),
															})
															.nullish(),
														above: z
															.looseObject({ value: z.json().nullish() })
															.nullish(),
														below: z
															.looseObject({ value: z.json().nullish() })
															.nullish(),
													})
													.nullish(),
												slider: z
													.looseObject({
														options: z
															.looseObject({
																is_mandatory: z.json().nullish(),
																weighting: z.json().nullish(),
															})
															.nullish(),
														max: z.json().nullish(),
														min: z.json().nullish(),
														increment: z.json().nullish(),
													})
													.nullish(),
												instruction: z
													.looseObject({
														text: z.json().nullish(),
														media: z.json().nullish(),
														link: z.json().nullish(),
														document_link: z.json().nullish(),
													})
													.nullish(),
												switch: z
													.looseObject({ options: z.json().nullish() })
													.nullish(),
												scanner: z
													.looseObject({ options: z.json().nullish() })
													.nullish(),
												asset: z
													.looseObject({
														options: z.json().nullish(),
														asset_type_ids: z.array(z.json()).nullish(),
														reading_configs: z.array(z.json()).nullish(),
													})
													.nullish(),
												site: z
													.looseObject({ options: z.json().nullish() })
													.nullish(),
												company: z
													.looseObject({
														options: z.json().nullish(),
														allowed_company_type: z.json().nullish(),
													})
													.nullish(),
												table: z
													.looseObject({
														options: z.json().nullish(),
														max_lines: z.json().nullish(),
													})
													.nullish(),
												tablesection: z.record(z.string(), z.json()).nullish(),
												unsupported: z.record(z.string(), z.json()).nullish(),
												invalid: z.record(z.string(), z.json()).nullish(),
											}),
										)
										.nullish(),
									section: z
										.looseObject({
											approvers: z
												.looseObject({
													users: z.array(z.json()).nullish(),
													groups: z.array(z.json()).nullish(),
													site_intersection_groups: z.array(z.json()).nullish(),
												})
												.nullish(),
											user_defined_approvers: z.boolean().nullish(),
										})
										.nullish(),
									text: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									list: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
											failed_responses: z.array(z.string()).nullish(),
											response_set_id: reference.nullish(),
											multiple_selection: z.boolean().nullish(),
											calculation_data: z
												.looseObject({
													formula: z.json().nullish(),
													autofill_item_id: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									question: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
											failed_responses: z.array(z.string()).nullish(),
											response_set_id: reference.nullish(),
											calculation_data: z
												.looseObject({
													formula: z.json().nullish(),
													autofill_item_id: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									checkbox: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									logicfield: z
										.looseObject({
											text_equal: z
												.looseObject({ value: z.string().nullish() })
												.nullish(),
											text_not_equal: z
												.looseObject({ value: z.string().nullish() })
												.nullish(),
											checkbox_checked: z
												.record(z.string(), z.json())
												.nullish(),
											checkbox_unchecked: z
												.record(z.string(), z.json())
												.nullish(),
											response_is_selected: z
												.looseObject({ responses: z.array(z.json()).nullish() })
												.nullish(),
											response_is_not_selected: z
												.looseObject({ responses: z.array(z.json()).nullish() })
												.nullish(),
											response_is: z
												.looseObject({ responses: z.array(z.json()).nullish() })
												.nullish(),
											response_is_not: z
												.looseObject({ responses: z.array(z.json()).nullish() })
												.nullish(),
											response_is_in: z
												.looseObject({ responses: z.array(z.json()).nullish() })
												.nullish(),
											response_is_not_in: z
												.looseObject({ responses: z.array(z.json()).nullish() })
												.nullish(),
											temperature_passes: z
												.record(z.string(), z.json())
												.nullish(),
											temperature_fails: z
												.record(z.string(), z.json())
												.nullish(),
											response_is_less_than: z
												.looseObject({ value: numeric.nullish() })
												.nullish(),
											response_is_less_than_or_equal_to: z
												.looseObject({ value: numeric.nullish() })
												.nullish(),
											response_is_equal_to: z
												.looseObject({ value: numeric.nullish() })
												.nullish(),
											response_is_not_equal_to: z
												.looseObject({ value: numeric.nullish() })
												.nullish(),
											response_is_greater_than: z
												.looseObject({ value: numeric.nullish() })
												.nullish(),
											response_is_greater_than_or_equal_to: z
												.looseObject({ value: numeric.nullish() })
												.nullish(),
											response_is_between: z
												.looseObject({
													lower: numeric.nullish(),
													upper: numeric.nullish(),
												})
												.nullish(),
											response_is_not_between: z
												.looseObject({
													lower: numeric.nullish(),
													upper: numeric.nullish(),
												})
												.nullish(),
											switch_is_on: z.record(z.string(), z.json()).nullish(),
											switch_is_off: z.record(z.string(), z.json()).nullish(),
											signature_exist: z.record(z.string(), z.json()).nullish(),
											signature_not_exist: z
												.record(z.string(), z.json())
												.nullish(),
											require_note: z.boolean().nullish(),
											require_media: z.boolean().nullish(),
											require_action: z.boolean().nullish(),
											skip_to: z
												.looseObject({
													target_item: z
														.looseObject({
															id: z.json().nullish(),
															category: z.json().nullish(),
														})
														.nullish(),
													complete: z.json().nullish(),
												})
												.nullish(),
											preset_action_type_ids: z.array(reference).nullish(),
											procurement_trigger: z.boolean().nullish(),
										})
										.nullish(),
									dynamicfield: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									media: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									address: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									datetime: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
											enable_date: z.boolean().nullish(),
											enable_time: z.boolean().nullish(),
										})
										.nullish(),
									textsingle: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
											text_format: z.string().nullish(),
											calculation_data: z
												.looseObject({
													formula: z.json().nullish(),
													autofill_item_id: z.json().nullish(),
												})
												.nullish(),
											reading_config_id: reference.nullish(),
										})
										.nullish(),
									drawing: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
											media: z
												.looseObject({
													id: z.json().nullish(),
													token: z.json().nullish(),
													filename: z.json().nullish(),
													media_type: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									signature: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									category: z.record(z.string(), z.json()).nullish(),
									temperature: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.boolean().nullish(),
													weighting: numeric.nullish(),
												})
												.nullish(),
											display_unit: z.string().nullish(),
											between: z
												.looseObject({
													lower: numeric.nullish(),
													upper: numeric.nullish(),
												})
												.nullish(),
											above: z
												.looseObject({ value: numeric.nullish() })
												.nullish(),
											below: z
												.looseObject({ value: numeric.nullish() })
												.nullish(),
										})
										.nullish(),
									slider: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.boolean().nullish(),
													weighting: numeric.nullish(),
												})
												.nullish(),
											max: numeric.nullish(),
											min: numeric.nullish(),
											increment: numeric.nullish(),
										})
										.nullish(),
									instruction: z
										.looseObject({
											text: z.record(z.string(), z.json()).nullish(),
											media: z
												.looseObject({
													id: z.json().nullish(),
													token: z.json().nullish(),
													filename: z.json().nullish(),
													media_type: z.json().nullish(),
												})
												.nullish(),
											link: z
												.looseObject({ link: z.json().nullish() })
												.nullish(),
											document_link: z
												.looseObject({
													link_id: z.json().nullish(),
													document_node_id: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									switch: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									scanner: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									asset: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
											asset_type_ids: z.array(reference).nullish(),
											reading_configs: z
												.array(
													z.looseObject({
														item_id: z.json().nullish(),
														reading_config_id: z.json().nullish(),
													}),
												)
												.nullish(),
										})
										.nullish(),
									site: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									company: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
											allowed_company_type: z
												.looseObject({
													all: z.json().nullish(),
													company_types: z.array(z.json()).nullish(),
												})
												.nullish(),
										})
										.nullish(),
									table: z
										.looseObject({
											options: z
												.looseObject({
													is_mandatory: z.json().nullish(),
													weighting: z.json().nullish(),
												})
												.nullish(),
											max_lines: numeric.nullish(),
										})
										.nullish(),
									tablesection: z.record(z.string(), z.json()).nullish(),
									unsupported: z.record(z.string(), z.json()).nullish(),
									invalid: z.record(z.string(), z.json()).nullish(),
								}),
							)
							.nullish(),
						section: z
							.looseObject({
								approvers: z
									.looseObject({
										users: z.array(z.string()).nullish(),
										groups: z.array(z.string()).nullish(),
										site_intersection_groups: z.array(z.string()).nullish(),
									})
									.nullish(),
								user_defined_approvers: z.boolean().nullish(),
							})
							.nullish(),
						text: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						list: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
								failed_responses: z.array(z.string()).nullish(),
								response_set_id: reference.nullish(),
								multiple_selection: z.boolean().nullish(),
								calculation_data: z
									.looseObject({
										formula: z.string().nullish(),
										autofill_item_id: reference.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						question: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
								failed_responses: z.array(z.string()).nullish(),
								response_set_id: reference.nullish(),
								calculation_data: z
									.looseObject({
										formula: z.string().nullish(),
										autofill_item_id: reference.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						checkbox: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						logicfield: z
							.looseObject({
								text_equal: z
									.looseObject({ value: z.string().nullish() })
									.nullish(),
								text_not_equal: z
									.looseObject({ value: z.string().nullish() })
									.nullish(),
								checkbox_checked: z.record(z.string(), z.json()).nullish(),
								checkbox_unchecked: z.record(z.string(), z.json()).nullish(),
								response_is_selected: z
									.looseObject({ responses: z.array(z.string()).nullish() })
									.nullish(),
								response_is_not_selected: z
									.looseObject({ responses: z.array(z.string()).nullish() })
									.nullish(),
								response_is: z
									.looseObject({ responses: z.array(z.string()).nullish() })
									.nullish(),
								response_is_not: z
									.looseObject({ responses: z.array(z.string()).nullish() })
									.nullish(),
								response_is_in: z
									.looseObject({ responses: z.array(z.string()).nullish() })
									.nullish(),
								response_is_not_in: z
									.looseObject({ responses: z.array(z.string()).nullish() })
									.nullish(),
								temperature_passes: z.record(z.string(), z.json()).nullish(),
								temperature_fails: z.record(z.string(), z.json()).nullish(),
								response_is_less_than: z
									.looseObject({ value: numeric.nullish() })
									.nullish(),
								response_is_less_than_or_equal_to: z
									.looseObject({ value: numeric.nullish() })
									.nullish(),
								response_is_equal_to: z
									.looseObject({ value: numeric.nullish() })
									.nullish(),
								response_is_not_equal_to: z
									.looseObject({ value: numeric.nullish() })
									.nullish(),
								response_is_greater_than: z
									.looseObject({ value: numeric.nullish() })
									.nullish(),
								response_is_greater_than_or_equal_to: z
									.looseObject({ value: numeric.nullish() })
									.nullish(),
								response_is_between: z
									.looseObject({
										lower: numeric.nullish(),
										upper: numeric.nullish(),
									})
									.nullish(),
								response_is_not_between: z
									.looseObject({
										lower: numeric.nullish(),
										upper: numeric.nullish(),
									})
									.nullish(),
								switch_is_on: z.record(z.string(), z.json()).nullish(),
								switch_is_off: z.record(z.string(), z.json()).nullish(),
								signature_exist: z.record(z.string(), z.json()).nullish(),
								signature_not_exist: z.record(z.string(), z.json()).nullish(),
								require_note: z.boolean().nullish(),
								require_media: z.boolean().nullish(),
								require_action: z.boolean().nullish(),
								skip_to: z
									.looseObject({
										target_item: z
											.looseObject({
												id: reference.nullish(),
												category: z.json().nullish(),
											})
											.nullish(),
										complete: z.record(z.string(), z.json()).nullish(),
									})
									.nullish(),
								preset_action_type_ids: z.array(reference).nullish(),
								procurement_trigger: z.boolean().nullish(),
							})
							.nullish(),
						dynamicfield: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						media: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						address: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						datetime: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
								enable_date: z.boolean().nullish(),
								enable_time: z.boolean().nullish(),
							})
							.nullish(),
						textsingle: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
								text_format: z.string().nullish(),
								calculation_data: z
									.looseObject({
										formula: z.string().nullish(),
										autofill_item_id: reference.nullish(),
									})
									.nullish(),
								reading_config_id: reference.nullish(),
							})
							.nullish(),
						drawing: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
								media: z
									.looseObject({
										id: reference.nullish(),
										token: z.string().nullish(),
										filename: z.string().nullish(),
										media_type: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						signature: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						category: z.record(z.string(), z.json()).nullish(),
						temperature: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
								display_unit: z.string().nullish(),
								between: z
									.looseObject({
										lower: numeric.nullish(),
										upper: numeric.nullish(),
									})
									.nullish(),
								above: z.looseObject({ value: numeric.nullish() }).nullish(),
								below: z.looseObject({ value: numeric.nullish() }).nullish(),
							})
							.nullish(),
						slider: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
								max: numeric.nullish(),
								min: numeric.nullish(),
								increment: numeric.nullish(),
							})
							.nullish(),
						instruction: z
							.looseObject({
								text: z.record(z.string(), z.json()).nullish(),
								media: z
									.looseObject({
										id: reference.nullish(),
										token: z.string().nullish(),
										filename: z.string().nullish(),
										media_type: z.string().nullish(),
									})
									.nullish(),
								link: z.looseObject({ link: z.string().nullish() }).nullish(),
								document_link: z
									.looseObject({
										link_id: reference.nullish(),
										document_node_id: reference.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						switch: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						scanner: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						asset: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
								asset_type_ids: z.array(reference).nullish(),
								reading_configs: z
									.array(
										z.looseObject({
											item_id: reference.nullish(),
											reading_config_id: reference.nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						site: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						company: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
								allowed_company_type: z
									.looseObject({
										all: z.boolean().nullish(),
										company_types: z
											.array(z.looseObject({ id: z.json().nullish() }))
											.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						table: z
							.looseObject({
								options: z
									.looseObject({
										is_mandatory: z.boolean().nullish(),
										weighting: numeric.nullish(),
									})
									.nullish(),
								max_lines: numeric.nullish(),
							})
							.nullish(),
						tablesection: z.record(z.string(), z.json()).nullish(),
						unsupported: z.record(z.string(), z.json()).nullish(),
						invalid: z.record(z.string(), z.json()).nullish(),
					}),
				)
				.nullish(),
			response_sets: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						responses: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									label: z.string().nullish(),
									score: numeric.nullish(),
									color: z.string().nullish(),
									score_enabled: z.boolean().nullish(),
									failed: z.boolean().nullish(),
								}),
							)
							.nullish(),
						is_grs: z.boolean().nullish(),
					}),
				)
				.nullish(),
			global_response_sets: z.array(z.string()).nullish(),
			title_rules: z.array(z.string()).nullish(),
			media: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						token: z.string().nullish(),
						filename: z.string().nullish(),
						media_type: z.string().nullish(),
					}),
				)
				.nullish(),
			mandatory_mark_as_complete: z.boolean().nullish(),
			description: z.string().nullish(),
			created_at: z.string().nullish(),
			modified_at: z.string().nullish(),
			author: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			owner: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			archived: z.boolean().nullish(),
			metadata_image: z
				.looseObject({
					id: reference.nullish(),
					token: z.string().nullish(),
					filename: z.string().nullish(),
					media_type: z.string().nullish(),
				})
				.nullish(),
			access_level: z.string().nullish(),
			last_used: z.string().nullish(),
			added_at: z.string().nullish(),
			revision_key: z.string().nullish(),
			support_site_as_question_type: z.boolean().nullish(),
			date_draft_modified: z.string().nullish(),
			draft_author_name: z.string().nullish(),
			origin_information: z
				.looseObject({
					origin: z.string().nullish(),
					origin_id: reference.nullish(),
				})
				.nullish(),
			translation_id: reference.nullish(),
			is_locked_from_shared_library: z.boolean().nullish(),
			settings: z
				.looseObject({
					is_add_note_disabled: z.boolean().nullish(),
					is_attach_media_disabled: z.boolean().nullish(),
					is_create_action_disabled: z.boolean().nullish(),
					is_inspection_completion_dialog_confirmation_disabled: z
						.boolean()
						.nullish(),
				})
				.nullish(),
			document_links: z
				.array(
					z.looseObject({
						link_id: reference.nullish(),
						node_id: reference.nullish(),
						name: z.string().nullish(),
						version_number: numeric.nullish(),
						expiry_date: z.string().nullish(),
						media: z
							.looseObject({
								id: reference.nullish(),
								token: z.string().nullish(),
								filename: z.string().nullish(),
								media_type: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			procurement_order_settings: z
				.looseObject({
					config_identity: z
						.looseObject({
							config_id: reference.nullish(),
							version: numeric.nullish(),
						})
						.nullish(),
					procurement_portable_import: z.boolean().nullish(),
				})
				.nullish(),
			format_version: z.string().nullish(),
		})
		.nullish(),
});
const templatesArchiveOutput = z.null();
const templatesRestoreOutput = z.null();
const templatesDeleteOutput = z.null();
const actionsListOutput = z.looseObject({
	actions: z
		.array(
			z.looseObject({
				task: z
					.looseObject({
						task_id: reference.nullish(),
						creator: z
							.looseObject({
								user_id: reference.nullish(),
								firstname: z.string().nullish(),
								lastname: z.string().nullish(),
							})
							.nullish(),
						title: z.string().nullish(),
						description: z.string().nullish(),
						created_at: z.string().nullish(),
						due_at: z.string().nullish(),
						priority_id: reference.nullish(),
						status_id: reference.nullish(),
						collaborators: z
							.array(
								z.looseObject({
									collaborator_id: reference.nullish(),
									collaborator_type: z.string().nullish(),
									assigned_role: z.string().nullish(),
									user: z
										.looseObject({
											user_id: z.json().nullish(),
											firstname: z.json().nullish(),
											lastname: z.json().nullish(),
										})
										.nullish(),
									group: z
										.looseObject({
											group_id: z.json().nullish(),
											name: z.json().nullish(),
										})
										.nullish(),
									external_user: z
										.looseObject({
											id: z.json().nullish(),
											email: z.json().nullish(),
										})
										.nullish(),
									contributor: z
										.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											email: z.json().nullish(),
											contact: z.json().nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
						template_id: reference.nullish(),
						inspection: z
							.looseObject({
								inspection_id: reference.nullish(),
								inspection_name: z.string().nullish(),
							})
							.nullish(),
						inspection_item: z
							.looseObject({
								inspection_item_id: reference.nullish(),
								inspection_item_name: z.string().nullish(),
								inspection_item_type: z.string().nullish(),
								inspection_item_response_values: z.array(z.string()).nullish(),
							})
							.nullish(),
						site: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								region: z.string().nullish(),
								area: z.string().nullish(),
							})
							.nullish(),
						modified_at: z.string().nullish(),
						references: z
							.array(
								z.looseObject({
									type: z.string().nullish(),
									id: reference.nullish(),
									inspection_context: z
										.looseObject({
											inspection_id: reference.nullish(),
											inspection_name: z.string().nullish(),
											inspection_item_id: reference.nullish(),
											inspection_item_name: z.string().nullish(),
											inspection_item_type: z.string().nullish(),
											inspection_item_path: z.array(z.json()).nullish(),
											inspection_item_attachments: z
												.looseObject({
													note: z.json().nullish(),
													media: z.json().nullish(),
												})
												.nullish(),
											list_answer: z
												.looseObject({ responses: z.array(z.json()).nullish() })
												.nullish(),
											text_answer: z
												.looseObject({
													answer: z.json().nullish(),
													unit_symbol: z.json().nullish(),
													format: z.json().nullish(),
												})
												.nullish(),
											checkbox_answer: z
												.looseObject({ answer: z.json().nullish() })
												.nullish(),
											media_answer: z
												.looseObject({ media: z.array(z.json()).nullish() })
												.nullish(),
											signature_answer: z
												.looseObject({
													media: z.json().nullish(),
													name: z.json().nullish(),
													signed_at: z.json().nullish(),
												})
												.nullish(),
											drawing_answer: z
												.looseObject({ media: z.json().nullish() })
												.nullish(),
											slider_answer: z
												.looseObject({
													answer: z.json().nullish(),
													max: z.json().nullish(),
													min: z.json().nullish(),
												})
												.nullish(),
											datetime_answer: z
												.looseObject({
													answer: z.json().nullish(),
													enable_date: z.json().nullish(),
													enable_time: z.json().nullish(),
												})
												.nullish(),
											address_answer: z
												.looseObject({
													location_text: z.json().nullish(),
													location: z.json().nullish(),
												})
												.nullish(),
											switch_answer: z
												.looseObject({ answer: z.json().nullish() })
												.nullish(),
											temperature_answer: z
												.looseObject({
													temperature: z.json().nullish(),
													display_unit: z.json().nullish(),
													between: z
														.looseObject({
															lower: z.json().nullish(),
															upper: z.json().nullish(),
														})
														.nullish(),
													above: z
														.looseObject({ value: z.json().nullish() })
														.nullish(),
													below: z
														.looseObject({ value: z.json().nullish() })
														.nullish(),
													answer: z.json().nullish(),
												})
												.nullish(),
											inspection_deleted: z.boolean().nullish(),
											is_complete: z.boolean().nullish(),
											is_access_denied: z.boolean().nullish(),
											completed_at: z.string().nullish(),
										})
										.nullish(),
									sensor_alert_context: z
										.looseObject({
											sensor_alert_id: reference.nullish(),
											level: z.json().nullish(),
											created_at: z.string().nullish(),
											detected_at: z.string().nullish(),
											sensor_id: reference.nullish(),
											site_name: z.string().nullish(),
											metric_type: z.json().nullish(),
											sensor_name: z.string().nullish(),
											reading_type: z.string().nullish(),
											reading_name: z.string().nullish(),
										})
										.nullish(),
									sensor_context: z.record(z.string(), z.json()).nullish(),
									incident_context: z
										.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
											creator: z
												.looseObject({
													user_id: z.json().nullish(),
													firstname: z.json().nullish(),
													lastname: z.json().nullish(),
												})
												.nullish(),
											status_id: reference.nullish(),
											category_id: reference.nullish(),
											due_at: z.string().nullish(),
											priority_id: reference.nullish(),
											unique_id: reference.nullish(),
											collaborators: z
												.array(
													z.looseObject({
														collaborator_id: z.json().nullish(),
														collaborator_type: z.json().nullish(),
														assigned_role: z.json().nullish(),
														user: z.json().nullish(),
														group: z.json().nullish(),
														external_user: z.json().nullish(),
														contributor: z.json().nullish(),
													}),
												)
												.nullish(),
										})
										.nullish(),
									action_context: z
										.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
											creator: z
												.looseObject({
													user_id: z.json().nullish(),
													firstname: z.json().nullish(),
													lastname: z.json().nullish(),
												})
												.nullish(),
											status: z
												.looseObject({
													status_id: z.json().nullish(),
													key: z.json().nullish(),
													label: z.json().nullish(),
													display_order: z.json().nullish(),
												})
												.nullish(),
											due_at: z.string().nullish(),
											priority_id: reference.nullish(),
											unique_id: reference.nullish(),
											collaborators: z
												.array(
													z.looseObject({
														collaborator_id: z.json().nullish(),
														collaborator_type: z.json().nullish(),
														assigned_role: z.json().nullish(),
														user: z.json().nullish(),
														group: z.json().nullish(),
														external_user: z.json().nullish(),
														contributor: z.json().nullish(),
													}),
												)
												.nullish(),
											inspection: z
												.looseObject({
													inspection_id: z.json().nullish(),
													inspection_name: z.json().nullish(),
												})
												.nullish(),
											type: z
												.looseObject({
													type: z.json().nullish(),
													id: z.json().nullish(),
													name: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									linked_inspection_context: z
										.looseObject({
											inspection_id: reference.nullish(),
											template_id: reference.nullish(),
											inspection_name: z.string().nullish(),
											is_complete: z.boolean().nullish(),
											is_access_denied: z.boolean().nullish(),
											is_deleted: z.boolean().nullish(),
											created_at: z.string().nullish(),
											completed_at: z.string().nullish(),
											template_name: z.string().nullish(),
										})
										.nullish(),
									asset_maintenance_plan_context: z
										.looseObject({
											maintenance_plan: z
												.looseObject({
													id: z.json().nullish(),
													name: z.json().nullish(),
													state: z.json().nullish(),
												})
												.nullish(),
											maintenance_program: z
												.looseObject({
													id: z.json().nullish(),
													name: z.json().nullish(),
													state: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
						completed_at: z.string().nullish(),
						template_name: z.string().nullish(),
						status: z
							.looseObject({
								status_id: reference.nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								display_order: numeric.nullish(),
							})
							.nullish(),
						asset_id: reference.nullish(),
						asset: z
							.looseObject({
								id: reference.nullish(),
								code: z.string().nullish(),
								type_id: reference.nullish(),
							})
							.nullish(),
						action_label: z
							.array(
								z.looseObject({
									label_id: reference.nullish(),
									label_name: z.string().nullish(),
								}),
							)
							.nullish(),
						unique_id: reference.nullish(),
						type: z.string().nullish(),
						occurred_at: z.string().nullish(),
						task_templates: z
							.array(
								z.looseObject({
									template_id: reference.nullish(),
									name: z.string().nullish(),
									is_deleted: z.boolean().nullish(),
									is_archived: z.boolean().nullish(),
									is_access_denied: z.boolean().nullish(),
									owner_id: reference.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				custom_field_and_values: z
					.array(
						z.looseObject({
							field: z
								.looseObject({
									id: reference.nullish(),
									name: z.string().nullish(),
									description: z.string().nullish(),
									field_category: z.string().nullish(),
									value_type: z.string().nullish(),
									domain: z.string().nullish(),
									field_state: z.string().nullish(),
									select_options: z
										.array(
											z.looseObject({
												id: reference.nullish(),
												label: z.string().nullish(),
												order: numeric.nullish(),
											}),
										)
										.nullish(),
									created_by: z.string().nullish(),
								})
								.nullish(),
							field_value: z
								.looseObject({
									field_id: reference.nullish(),
									string_value: z.string().nullish(),
									money_value: z
										.looseObject({
											currency_code: z.string().nullish(),
											units: z.string().nullish(),
											nanos: numeric.nullish(),
										})
										.nullish(),
									timestamp_value: z.string().nullish(),
									integer_value: z.string().nullish(),
									address_location_value: z
										.looseObject({
											name: z.string().nullish(),
											thoroughfare: z.string().nullish(),
											sub_thoroughfare: z.string().nullish(),
											locality: z.string().nullish(),
											sub_locality: z.string().nullish(),
											administrative_area: z.string().nullish(),
											sub_administrative_area: z.string().nullish(),
											postal_code: z.string().nullish(),
											country: z.string().nullish(),
											iso_country_code: z.string().nullish(),
											geo_position: z
												.looseObject({
													longitude: z.json().nullish(),
													latitude: z.json().nullish(),
													accuracy: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									contact_details_value: z
										.looseObject({
											name: z.string().nullish(),
											phone: z.string().nullish(),
											email: z.string().nullish(),
										})
										.nullish(),
									multi_select_value: z
										.looseObject({
											option_ids: z.array(z.json()).nullish(),
											has_value: z.boolean().nullish(),
										})
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				type: z
					.looseObject({
						type: z.string().nullish(),
						id: reference.nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	next_page_token: z.string().nullish(),
	total: numeric.nullish(),
});
const actionsGetOutput = z.looseObject({
	action: z
		.looseObject({
			task: z
				.looseObject({
					task_id: reference.nullish(),
					creator: z
						.looseObject({
							user_id: reference.nullish(),
							firstname: z.string().nullish(),
							lastname: z.string().nullish(),
						})
						.nullish(),
					title: z.string().nullish(),
					description: z.string().nullish(),
					created_at: z.string().nullish(),
					due_at: z.string().nullish(),
					priority_id: reference.nullish(),
					status_id: reference.nullish(),
					collaborators: z
						.array(
							z.looseObject({
								collaborator_id: reference.nullish(),
								collaborator_type: z.string().nullish(),
								assigned_role: z.string().nullish(),
								user: z
									.looseObject({
										user_id: z.json().nullish(),
										firstname: z.json().nullish(),
										lastname: z.json().nullish(),
									})
									.nullish(),
								group: z
									.looseObject({
										group_id: z.json().nullish(),
										name: z.json().nullish(),
									})
									.nullish(),
								external_user: z
									.looseObject({
										id: z.json().nullish(),
										email: z.json().nullish(),
									})
									.nullish(),
								contributor: z
									.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										email: z.json().nullish(),
										contact: z.json().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					template_id: reference.nullish(),
					inspection: z
						.looseObject({
							inspection_id: reference.nullish(),
							inspection_name: z.string().nullish(),
						})
						.nullish(),
					inspection_item: z
						.looseObject({
							inspection_item_id: reference.nullish(),
							inspection_item_name: z.string().nullish(),
							inspection_item_type: z.string().nullish(),
							inspection_item_response_values: z.array(z.string()).nullish(),
						})
						.nullish(),
					site: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							region: z.string().nullish(),
							area: z.string().nullish(),
						})
						.nullish(),
					modified_at: z.string().nullish(),
					references: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								id: reference.nullish(),
								inspection_context: z
									.looseObject({
										inspection_id: reference.nullish(),
										inspection_name: z.string().nullish(),
										inspection_item_id: reference.nullish(),
										inspection_item_name: z.string().nullish(),
										inspection_item_type: z.string().nullish(),
										inspection_item_path: z.array(z.json()).nullish(),
										inspection_item_attachments: z
											.looseObject({
												note: z.json().nullish(),
												media: z.json().nullish(),
											})
											.nullish(),
										list_answer: z
											.looseObject({ responses: z.array(z.json()).nullish() })
											.nullish(),
										text_answer: z
											.looseObject({
												answer: z.json().nullish(),
												unit_symbol: z.json().nullish(),
												format: z.json().nullish(),
											})
											.nullish(),
										checkbox_answer: z
											.looseObject({ answer: z.json().nullish() })
											.nullish(),
										media_answer: z
											.looseObject({ media: z.array(z.json()).nullish() })
											.nullish(),
										signature_answer: z
											.looseObject({
												media: z.json().nullish(),
												name: z.json().nullish(),
												signed_at: z.json().nullish(),
											})
											.nullish(),
										drawing_answer: z
											.looseObject({ media: z.json().nullish() })
											.nullish(),
										slider_answer: z
											.looseObject({
												answer: z.json().nullish(),
												max: z.json().nullish(),
												min: z.json().nullish(),
											})
											.nullish(),
										datetime_answer: z
											.looseObject({
												answer: z.json().nullish(),
												enable_date: z.json().nullish(),
												enable_time: z.json().nullish(),
											})
											.nullish(),
										address_answer: z
											.looseObject({
												location_text: z.json().nullish(),
												location: z.json().nullish(),
											})
											.nullish(),
										switch_answer: z
											.looseObject({ answer: z.json().nullish() })
											.nullish(),
										temperature_answer: z
											.looseObject({
												temperature: z.json().nullish(),
												display_unit: z.json().nullish(),
												between: z
													.looseObject({
														lower: z.json().nullish(),
														upper: z.json().nullish(),
													})
													.nullish(),
												above: z
													.looseObject({ value: z.json().nullish() })
													.nullish(),
												below: z
													.looseObject({ value: z.json().nullish() })
													.nullish(),
												answer: z.json().nullish(),
											})
											.nullish(),
										inspection_deleted: z.boolean().nullish(),
										is_complete: z.boolean().nullish(),
										is_access_denied: z.boolean().nullish(),
										completed_at: z.string().nullish(),
									})
									.nullish(),
								sensor_alert_context: z
									.looseObject({
										sensor_alert_id: reference.nullish(),
										level: z.json().nullish(),
										created_at: z.string().nullish(),
										detected_at: z.string().nullish(),
										sensor_id: reference.nullish(),
										site_name: z.string().nullish(),
										metric_type: z.json().nullish(),
										sensor_name: z.string().nullish(),
										reading_type: z.string().nullish(),
										reading_name: z.string().nullish(),
									})
									.nullish(),
								sensor_context: z.record(z.string(), z.json()).nullish(),
								incident_context: z
									.looseObject({
										title: z.string().nullish(),
										description: z.string().nullish(),
										creator: z
											.looseObject({
												user_id: z.json().nullish(),
												firstname: z.json().nullish(),
												lastname: z.json().nullish(),
											})
											.nullish(),
										status_id: reference.nullish(),
										category_id: reference.nullish(),
										due_at: z.string().nullish(),
										priority_id: reference.nullish(),
										unique_id: reference.nullish(),
										collaborators: z
											.array(
												z.looseObject({
													collaborator_id: z.json().nullish(),
													collaborator_type: z.json().nullish(),
													assigned_role: z.json().nullish(),
													user: z.json().nullish(),
													group: z.json().nullish(),
													external_user: z.json().nullish(),
													contributor: z.json().nullish(),
												}),
											)
											.nullish(),
									})
									.nullish(),
								action_context: z
									.looseObject({
										title: z.string().nullish(),
										description: z.string().nullish(),
										creator: z
											.looseObject({
												user_id: z.json().nullish(),
												firstname: z.json().nullish(),
												lastname: z.json().nullish(),
											})
											.nullish(),
										status: z
											.looseObject({
												status_id: z.json().nullish(),
												key: z.json().nullish(),
												label: z.json().nullish(),
												display_order: z.json().nullish(),
											})
											.nullish(),
										due_at: z.string().nullish(),
										priority_id: reference.nullish(),
										unique_id: reference.nullish(),
										collaborators: z
											.array(
												z.looseObject({
													collaborator_id: z.json().nullish(),
													collaborator_type: z.json().nullish(),
													assigned_role: z.json().nullish(),
													user: z.json().nullish(),
													group: z.json().nullish(),
													external_user: z.json().nullish(),
													contributor: z.json().nullish(),
												}),
											)
											.nullish(),
										inspection: z
											.looseObject({
												inspection_id: z.json().nullish(),
												inspection_name: z.json().nullish(),
											})
											.nullish(),
										type: z
											.looseObject({
												type: z.json().nullish(),
												id: z.json().nullish(),
												name: z.json().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								linked_inspection_context: z
									.looseObject({
										inspection_id: reference.nullish(),
										template_id: reference.nullish(),
										inspection_name: z.string().nullish(),
										is_complete: z.boolean().nullish(),
										is_access_denied: z.boolean().nullish(),
										is_deleted: z.boolean().nullish(),
										created_at: z.string().nullish(),
										completed_at: z.string().nullish(),
										template_name: z.string().nullish(),
									})
									.nullish(),
								asset_maintenance_plan_context: z
									.looseObject({
										maintenance_plan: z
											.looseObject({
												id: z.json().nullish(),
												name: z.json().nullish(),
												state: z.json().nullish(),
											})
											.nullish(),
										maintenance_program: z
											.looseObject({
												id: z.json().nullish(),
												name: z.json().nullish(),
												state: z.json().nullish(),
											})
											.nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					completed_at: z.string().nullish(),
					template_name: z.string().nullish(),
					status: z
						.looseObject({
							status_id: reference.nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							display_order: numeric.nullish(),
						})
						.nullish(),
					asset_id: reference.nullish(),
					asset: z
						.looseObject({
							id: reference.nullish(),
							code: z.string().nullish(),
							type_id: reference.nullish(),
						})
						.nullish(),
					action_label: z
						.array(
							z.looseObject({
								label_id: reference.nullish(),
								label_name: z.string().nullish(),
							}),
						)
						.nullish(),
					unique_id: reference.nullish(),
					type: z.string().nullish(),
					occurred_at: z.string().nullish(),
					task_templates: z
						.array(
							z.looseObject({
								template_id: reference.nullish(),
								name: z.string().nullish(),
								is_deleted: z.boolean().nullish(),
								is_archived: z.boolean().nullish(),
								is_access_denied: z.boolean().nullish(),
								owner_id: reference.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			custom_field_and_values: z
				.array(
					z.looseObject({
						field: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								field_category: z.string().nullish(),
								value_type: z.string().nullish(),
								domain: z.string().nullish(),
								field_state: z.string().nullish(),
								select_options: z
									.array(
										z.looseObject({
											id: reference.nullish(),
											label: z.string().nullish(),
											order: numeric.nullish(),
										}),
									)
									.nullish(),
								created_by: z.string().nullish(),
							})
							.nullish(),
						field_value: z
							.looseObject({
								field_id: reference.nullish(),
								string_value: z.string().nullish(),
								money_value: z
									.looseObject({
										currency_code: z.string().nullish(),
										units: z.string().nullish(),
										nanos: numeric.nullish(),
									})
									.nullish(),
								timestamp_value: z.string().nullish(),
								integer_value: z.string().nullish(),
								address_location_value: z
									.looseObject({
										name: z.string().nullish(),
										thoroughfare: z.string().nullish(),
										sub_thoroughfare: z.string().nullish(),
										locality: z.string().nullish(),
										sub_locality: z.string().nullish(),
										administrative_area: z.string().nullish(),
										sub_administrative_area: z.string().nullish(),
										postal_code: z.string().nullish(),
										country: z.string().nullish(),
										iso_country_code: z.string().nullish(),
										geo_position: z
											.looseObject({
												longitude: z.json().nullish(),
												latitude: z.json().nullish(),
												accuracy: z.json().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								contact_details_value: z
									.looseObject({
										name: z.string().nullish(),
										phone: z.string().nullish(),
										email: z.string().nullish(),
									})
									.nullish(),
								multi_select_value: z
									.looseObject({
										option_ids: z.array(z.json()).nullish(),
										has_value: z.boolean().nullish(),
									})
									.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			type: z
				.looseObject({
					type: z.string().nullish(),
					id: reference.nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	read_only: z.boolean().nullish(),
});
const actionsCreateOutput = z.looseObject({ action_id: reference.nullish() });
const actionsCreateAndNotifyOutput = z.looseObject({
	action_id: reference.nullish(),
});
const actionsSetTitleOutput = z.null();
const actionsSetDescriptionOutput = z.null();
const actionsSetStatusOutput = z.null();
const actionsSetPriorityOutput = z.null();
const actionsSetDueDateOutput = z.null();
const actionsSetAssigneesOutput = z.null();
const actionsSetSiteOutput = z.null();
const actionsSetAssetOutput = z.null();
const actionsSetLabelsOutput = z.null();
const actionsListLabelsOutput = z.looseObject({
	labels: z
		.array(
			z.looseObject({
				label_id: reference.nullish(),
				label_name: z.string().nullish(),
			}),
		)
		.nullish(),
});
const actionsListTypesOutput = z.looseObject({
	types: z
		.array(
			z.looseObject({
				type: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						type_category: z.string().nullish(),
						domain: z.string().nullish(),
						stats: z
							.looseObject({ mapping_count: numeric.nullish() })
							.nullish(),
					})
					.nullish(),
				active_task_count: numeric.nullish(),
				active_schedule_count: numeric.nullish(),
			}),
		)
		.nullish(),
});
const actionsCreateLinkOutput = z.looseObject({
	link: z.looseObject({ url: z.string().nullish() }).nullish(),
});
const actionsDeleteLinkOutput = z.null();
const actionsDeleteManyOutput = z.null();
const issuesListOutput = z.looseObject({
	incidents: z
		.array(
			z.looseObject({
				task: z
					.looseObject({
						task_id: reference.nullish(),
						creator: z
							.looseObject({
								user_id: reference.nullish(),
								firstname: z.string().nullish(),
								lastname: z.string().nullish(),
							})
							.nullish(),
						title: z.string().nullish(),
						description: z.string().nullish(),
						created_at: z.string().nullish(),
						due_at: z.string().nullish(),
						priority_id: reference.nullish(),
						status_id: reference.nullish(),
						collaborators: z
							.array(
								z.looseObject({
									collaborator_id: reference.nullish(),
									collaborator_type: z.string().nullish(),
									assigned_role: z.string().nullish(),
									user: z
										.looseObject({
											user_id: z.json().nullish(),
											firstname: z.json().nullish(),
											lastname: z.json().nullish(),
										})
										.nullish(),
									group: z
										.looseObject({
											group_id: z.json().nullish(),
											name: z.json().nullish(),
										})
										.nullish(),
									external_user: z
										.looseObject({
											id: z.json().nullish(),
											email: z.json().nullish(),
										})
										.nullish(),
									contributor: z
										.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											email: z.json().nullish(),
											contact: z.json().nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
						template_id: reference.nullish(),
						inspection: z
							.looseObject({
								inspection_id: reference.nullish(),
								inspection_name: z.string().nullish(),
							})
							.nullish(),
						inspection_item: z
							.looseObject({
								inspection_item_id: reference.nullish(),
								inspection_item_name: z.string().nullish(),
								inspection_item_type: z.string().nullish(),
								inspection_item_response_values: z.array(z.string()).nullish(),
							})
							.nullish(),
						site: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								region: z.string().nullish(),
								area: z.string().nullish(),
							})
							.nullish(),
						modified_at: z.string().nullish(),
						references: z
							.array(
								z.looseObject({
									type: z.string().nullish(),
									id: reference.nullish(),
									inspection_context: z
										.looseObject({
											inspection_id: reference.nullish(),
											inspection_name: z.string().nullish(),
											inspection_item_id: reference.nullish(),
											inspection_item_name: z.string().nullish(),
											inspection_item_type: z.string().nullish(),
											inspection_item_path: z.array(z.json()).nullish(),
											inspection_item_attachments: z
												.looseObject({
													note: z.json().nullish(),
													media: z.json().nullish(),
												})
												.nullish(),
											list_answer: z
												.looseObject({ responses: z.array(z.json()).nullish() })
												.nullish(),
											text_answer: z
												.looseObject({
													answer: z.json().nullish(),
													unit_symbol: z.json().nullish(),
													format: z.json().nullish(),
												})
												.nullish(),
											checkbox_answer: z
												.looseObject({ answer: z.json().nullish() })
												.nullish(),
											media_answer: z
												.looseObject({ media: z.array(z.json()).nullish() })
												.nullish(),
											signature_answer: z
												.looseObject({
													media: z.json().nullish(),
													name: z.json().nullish(),
													signed_at: z.json().nullish(),
												})
												.nullish(),
											drawing_answer: z
												.looseObject({ media: z.json().nullish() })
												.nullish(),
											slider_answer: z
												.looseObject({
													answer: z.json().nullish(),
													max: z.json().nullish(),
													min: z.json().nullish(),
												})
												.nullish(),
											datetime_answer: z
												.looseObject({
													answer: z.json().nullish(),
													enable_date: z.json().nullish(),
													enable_time: z.json().nullish(),
												})
												.nullish(),
											address_answer: z
												.looseObject({
													location_text: z.json().nullish(),
													location: z.json().nullish(),
												})
												.nullish(),
											switch_answer: z
												.looseObject({ answer: z.json().nullish() })
												.nullish(),
											temperature_answer: z
												.looseObject({
													temperature: z.json().nullish(),
													display_unit: z.json().nullish(),
													between: z
														.looseObject({
															lower: z.json().nullish(),
															upper: z.json().nullish(),
														})
														.nullish(),
													above: z
														.looseObject({ value: z.json().nullish() })
														.nullish(),
													below: z
														.looseObject({ value: z.json().nullish() })
														.nullish(),
													answer: z.json().nullish(),
												})
												.nullish(),
											inspection_deleted: z.boolean().nullish(),
											is_complete: z.boolean().nullish(),
											is_access_denied: z.boolean().nullish(),
											completed_at: z.string().nullish(),
										})
										.nullish(),
									sensor_alert_context: z
										.looseObject({
											sensor_alert_id: reference.nullish(),
											level: z.json().nullish(),
											created_at: z.string().nullish(),
											detected_at: z.string().nullish(),
											sensor_id: reference.nullish(),
											site_name: z.string().nullish(),
											metric_type: z.json().nullish(),
											sensor_name: z.string().nullish(),
											reading_type: z.string().nullish(),
											reading_name: z.string().nullish(),
										})
										.nullish(),
									sensor_context: z.record(z.string(), z.json()).nullish(),
									incident_context: z
										.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
											creator: z
												.looseObject({
													user_id: z.json().nullish(),
													firstname: z.json().nullish(),
													lastname: z.json().nullish(),
												})
												.nullish(),
											status_id: reference.nullish(),
											category_id: reference.nullish(),
											due_at: z.string().nullish(),
											priority_id: reference.nullish(),
											unique_id: reference.nullish(),
											collaborators: z
												.array(
													z.looseObject({
														collaborator_id: z.json().nullish(),
														collaborator_type: z.json().nullish(),
														assigned_role: z.json().nullish(),
														user: z.json().nullish(),
														group: z.json().nullish(),
														external_user: z.json().nullish(),
														contributor: z.json().nullish(),
													}),
												)
												.nullish(),
										})
										.nullish(),
									action_context: z
										.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
											creator: z
												.looseObject({
													user_id: z.json().nullish(),
													firstname: z.json().nullish(),
													lastname: z.json().nullish(),
												})
												.nullish(),
											status: z
												.looseObject({
													status_id: z.json().nullish(),
													key: z.json().nullish(),
													label: z.json().nullish(),
													display_order: z.json().nullish(),
												})
												.nullish(),
											due_at: z.string().nullish(),
											priority_id: reference.nullish(),
											unique_id: reference.nullish(),
											collaborators: z
												.array(
													z.looseObject({
														collaborator_id: z.json().nullish(),
														collaborator_type: z.json().nullish(),
														assigned_role: z.json().nullish(),
														user: z.json().nullish(),
														group: z.json().nullish(),
														external_user: z.json().nullish(),
														contributor: z.json().nullish(),
													}),
												)
												.nullish(),
											inspection: z
												.looseObject({
													inspection_id: z.json().nullish(),
													inspection_name: z.json().nullish(),
												})
												.nullish(),
											type: z
												.looseObject({
													type: z.json().nullish(),
													id: z.json().nullish(),
													name: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									linked_inspection_context: z
										.looseObject({
											inspection_id: reference.nullish(),
											template_id: reference.nullish(),
											inspection_name: z.string().nullish(),
											is_complete: z.boolean().nullish(),
											is_access_denied: z.boolean().nullish(),
											is_deleted: z.boolean().nullish(),
											created_at: z.string().nullish(),
											completed_at: z.string().nullish(),
											template_name: z.string().nullish(),
										})
										.nullish(),
									asset_maintenance_plan_context: z
										.looseObject({
											maintenance_plan: z
												.looseObject({
													id: z.json().nullish(),
													name: z.json().nullish(),
													state: z.json().nullish(),
												})
												.nullish(),
											maintenance_program: z
												.looseObject({
													id: z.json().nullish(),
													name: z.json().nullish(),
													state: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
						completed_at: z.string().nullish(),
						template_name: z.string().nullish(),
						status: z
							.looseObject({
								status_id: reference.nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								display_order: numeric.nullish(),
							})
							.nullish(),
						asset_id: reference.nullish(),
						asset: z
							.looseObject({
								id: reference.nullish(),
								code: z.string().nullish(),
								type_id: reference.nullish(),
							})
							.nullish(),
						action_label: z
							.array(
								z.looseObject({
									label_id: reference.nullish(),
									label_name: z.string().nullish(),
								}),
							)
							.nullish(),
						unique_id: reference.nullish(),
						type: z.string().nullish(),
						occurred_at: z.string().nullish(),
						task_templates: z
							.array(
								z.looseObject({
									template_id: reference.nullish(),
									name: z.string().nullish(),
									is_deleted: z.boolean().nullish(),
									is_archived: z.boolean().nullish(),
									is_access_denied: z.boolean().nullish(),
									owner_id: reference.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				category_id: reference.nullish(),
				category: z
					.looseObject({
						id: reference.nullish(),
						key: z.string().nullish(),
						label: z.string().nullish(),
						description: z.string().nullish(),
						display_order: numeric.nullish(),
						is_visible: z.boolean().nullish(),
						use_category_access_whitelist: z.boolean().nullish(),
						items: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									name: z.string().nullish(),
									is_mandatory: z.boolean().nullish(),
									type: z.string().nullish(),
									question_data: z
										.looseObject({
											id: reference.nullish(),
											text: z.string().nullish(),
											type: z.json().nullish(),
											is_mandatory: z.boolean().nullish(),
											multiple_choice_options: z
												.looseObject({ options: z.array(z.json()).nullish() })
												.nullish(),
										})
										.nullish(),
									is_disabled: z.boolean().nullish(),
								}),
							)
							.nullish(),
						notification_detail: z.string().nullish(),
						linked_template_ids: z.array(reference).nullish(),
						visibility_summary: z
							.looseObject({
								users: numeric.nullish(),
								groups: numeric.nullish(),
								sites: numeric.nullish(),
							})
							.nullish(),
						user_access_as_reporter: z.string().nullish(),
						allow_anonymous_creator: z.boolean().nullish(),
					})
					.nullish(),
				media: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							token: z.string().nullish(),
							filename: z.string().nullish(),
							media_type: z.string().nullish(),
						}),
					)
					.nullish(),
				location: z
					.looseObject({
						name: z.string().nullish(),
						thoroughfare: z.string().nullish(),
						sub_thoroughfare: z.string().nullish(),
						locality: z.string().nullish(),
						sub_locality: z.string().nullish(),
						administrative_area: z.string().nullish(),
						sub_administrative_area: z.string().nullish(),
						postal_code: z.string().nullish(),
						country: z.string().nullish(),
						iso_country_code: z.string().nullish(),
						geo_position: z
							.looseObject({
								longitude: numeric.nullish(),
								latitude: numeric.nullish(),
								accuracy: numeric.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				inspections: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							created_at: z.string().nullish(),
							status: z.string().nullish(),
							title: z.string().nullish(),
							template_title: z.string().nullish(),
						}),
					)
					.nullish(),
				items: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							is_mandatory: z.boolean().nullish(),
							type: z.string().nullish(),
							question_data: z
								.looseObject({
									id: reference.nullish(),
									text: z.string().nullish(),
									type: z.string().nullish(),
									is_mandatory: z.boolean().nullish(),
									multiple_choice_options: z
										.looseObject({
											options: z
												.array(
													z.looseObject({
														id: z.json().nullish(),
														text: z.json().nullish(),
													}),
												)
												.nullish(),
										})
										.nullish(),
								})
								.nullish(),
							is_disabled: z.boolean().nullish(),
						}),
					)
					.nullish(),
				question_answers: z
					.array(
						z.looseObject({
							question_id: reference.nullish(),
							answer_set: z
								.array(
									z.looseObject({
										answer_text: z
											.looseObject({ text: z.json().nullish() })
											.nullish(),
										answer_multiple_choice_option: z
											.looseObject({
												id: z.json().nullish(),
												text: z.json().nullish(),
											})
											.nullish(),
										answer_id: reference.nullish(),
										answered_at: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				ai_generated: z.boolean().nullish(),
				ai_marking: z
					.looseObject({
						ai_edited: z.boolean().nullish(),
						human_edited: z.boolean().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	next_page_token: z.string().nullish(),
	total: numeric.nullish(),
});
const issuesGetOutput = z.looseObject({
	incident: z
		.looseObject({
			task: z
				.looseObject({
					task_id: reference.nullish(),
					creator: z
						.looseObject({
							user_id: reference.nullish(),
							firstname: z.string().nullish(),
							lastname: z.string().nullish(),
						})
						.nullish(),
					title: z.string().nullish(),
					description: z.string().nullish(),
					created_at: z.string().nullish(),
					due_at: z.string().nullish(),
					priority_id: reference.nullish(),
					status_id: reference.nullish(),
					collaborators: z
						.array(
							z.looseObject({
								collaborator_id: reference.nullish(),
								collaborator_type: z.string().nullish(),
								assigned_role: z.string().nullish(),
								user: z
									.looseObject({
										user_id: z.json().nullish(),
										firstname: z.json().nullish(),
										lastname: z.json().nullish(),
									})
									.nullish(),
								group: z
									.looseObject({
										group_id: z.json().nullish(),
										name: z.json().nullish(),
									})
									.nullish(),
								external_user: z
									.looseObject({
										id: z.json().nullish(),
										email: z.json().nullish(),
									})
									.nullish(),
								contributor: z
									.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										email: z.json().nullish(),
										contact: z.json().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					template_id: reference.nullish(),
					inspection: z
						.looseObject({
							inspection_id: reference.nullish(),
							inspection_name: z.string().nullish(),
						})
						.nullish(),
					inspection_item: z
						.looseObject({
							inspection_item_id: reference.nullish(),
							inspection_item_name: z.string().nullish(),
							inspection_item_type: z.string().nullish(),
							inspection_item_response_values: z.array(z.string()).nullish(),
						})
						.nullish(),
					site: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							region: z.string().nullish(),
							area: z.string().nullish(),
						})
						.nullish(),
					modified_at: z.string().nullish(),
					references: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								id: reference.nullish(),
								inspection_context: z
									.looseObject({
										inspection_id: reference.nullish(),
										inspection_name: z.string().nullish(),
										inspection_item_id: reference.nullish(),
										inspection_item_name: z.string().nullish(),
										inspection_item_type: z.string().nullish(),
										inspection_item_path: z.array(z.json()).nullish(),
										inspection_item_attachments: z
											.looseObject({
												note: z.json().nullish(),
												media: z.json().nullish(),
											})
											.nullish(),
										list_answer: z
											.looseObject({ responses: z.array(z.json()).nullish() })
											.nullish(),
										text_answer: z
											.looseObject({
												answer: z.json().nullish(),
												unit_symbol: z.json().nullish(),
												format: z.json().nullish(),
											})
											.nullish(),
										checkbox_answer: z
											.looseObject({ answer: z.json().nullish() })
											.nullish(),
										media_answer: z
											.looseObject({ media: z.array(z.json()).nullish() })
											.nullish(),
										signature_answer: z
											.looseObject({
												media: z.json().nullish(),
												name: z.json().nullish(),
												signed_at: z.json().nullish(),
											})
											.nullish(),
										drawing_answer: z
											.looseObject({ media: z.json().nullish() })
											.nullish(),
										slider_answer: z
											.looseObject({
												answer: z.json().nullish(),
												max: z.json().nullish(),
												min: z.json().nullish(),
											})
											.nullish(),
										datetime_answer: z
											.looseObject({
												answer: z.json().nullish(),
												enable_date: z.json().nullish(),
												enable_time: z.json().nullish(),
											})
											.nullish(),
										address_answer: z
											.looseObject({
												location_text: z.json().nullish(),
												location: z.json().nullish(),
											})
											.nullish(),
										switch_answer: z
											.looseObject({ answer: z.json().nullish() })
											.nullish(),
										temperature_answer: z
											.looseObject({
												temperature: z.json().nullish(),
												display_unit: z.json().nullish(),
												between: z
													.looseObject({
														lower: z.json().nullish(),
														upper: z.json().nullish(),
													})
													.nullish(),
												above: z
													.looseObject({ value: z.json().nullish() })
													.nullish(),
												below: z
													.looseObject({ value: z.json().nullish() })
													.nullish(),
												answer: z.json().nullish(),
											})
											.nullish(),
										inspection_deleted: z.boolean().nullish(),
										is_complete: z.boolean().nullish(),
										is_access_denied: z.boolean().nullish(),
										completed_at: z.string().nullish(),
									})
									.nullish(),
								sensor_alert_context: z
									.looseObject({
										sensor_alert_id: reference.nullish(),
										level: z.json().nullish(),
										created_at: z.string().nullish(),
										detected_at: z.string().nullish(),
										sensor_id: reference.nullish(),
										site_name: z.string().nullish(),
										metric_type: z.json().nullish(),
										sensor_name: z.string().nullish(),
										reading_type: z.string().nullish(),
										reading_name: z.string().nullish(),
									})
									.nullish(),
								sensor_context: z.record(z.string(), z.json()).nullish(),
								incident_context: z
									.looseObject({
										title: z.string().nullish(),
										description: z.string().nullish(),
										creator: z
											.looseObject({
												user_id: z.json().nullish(),
												firstname: z.json().nullish(),
												lastname: z.json().nullish(),
											})
											.nullish(),
										status_id: reference.nullish(),
										category_id: reference.nullish(),
										due_at: z.string().nullish(),
										priority_id: reference.nullish(),
										unique_id: reference.nullish(),
										collaborators: z
											.array(
												z.looseObject({
													collaborator_id: z.json().nullish(),
													collaborator_type: z.json().nullish(),
													assigned_role: z.json().nullish(),
													user: z.json().nullish(),
													group: z.json().nullish(),
													external_user: z.json().nullish(),
													contributor: z.json().nullish(),
												}),
											)
											.nullish(),
									})
									.nullish(),
								action_context: z
									.looseObject({
										title: z.string().nullish(),
										description: z.string().nullish(),
										creator: z
											.looseObject({
												user_id: z.json().nullish(),
												firstname: z.json().nullish(),
												lastname: z.json().nullish(),
											})
											.nullish(),
										status: z
											.looseObject({
												status_id: z.json().nullish(),
												key: z.json().nullish(),
												label: z.json().nullish(),
												display_order: z.json().nullish(),
											})
											.nullish(),
										due_at: z.string().nullish(),
										priority_id: reference.nullish(),
										unique_id: reference.nullish(),
										collaborators: z
											.array(
												z.looseObject({
													collaborator_id: z.json().nullish(),
													collaborator_type: z.json().nullish(),
													assigned_role: z.json().nullish(),
													user: z.json().nullish(),
													group: z.json().nullish(),
													external_user: z.json().nullish(),
													contributor: z.json().nullish(),
												}),
											)
											.nullish(),
										inspection: z
											.looseObject({
												inspection_id: z.json().nullish(),
												inspection_name: z.json().nullish(),
											})
											.nullish(),
										type: z
											.looseObject({
												type: z.json().nullish(),
												id: z.json().nullish(),
												name: z.json().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								linked_inspection_context: z
									.looseObject({
										inspection_id: reference.nullish(),
										template_id: reference.nullish(),
										inspection_name: z.string().nullish(),
										is_complete: z.boolean().nullish(),
										is_access_denied: z.boolean().nullish(),
										is_deleted: z.boolean().nullish(),
										created_at: z.string().nullish(),
										completed_at: z.string().nullish(),
										template_name: z.string().nullish(),
									})
									.nullish(),
								asset_maintenance_plan_context: z
									.looseObject({
										maintenance_plan: z
											.looseObject({
												id: z.json().nullish(),
												name: z.json().nullish(),
												state: z.json().nullish(),
											})
											.nullish(),
										maintenance_program: z
											.looseObject({
												id: z.json().nullish(),
												name: z.json().nullish(),
												state: z.json().nullish(),
											})
											.nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					completed_at: z.string().nullish(),
					template_name: z.string().nullish(),
					status: z
						.looseObject({
							status_id: reference.nullish(),
							key: z.string().nullish(),
							label: z.string().nullish(),
							display_order: numeric.nullish(),
						})
						.nullish(),
					asset_id: reference.nullish(),
					asset: z
						.looseObject({
							id: reference.nullish(),
							code: z.string().nullish(),
							type_id: reference.nullish(),
						})
						.nullish(),
					action_label: z
						.array(
							z.looseObject({
								label_id: reference.nullish(),
								label_name: z.string().nullish(),
							}),
						)
						.nullish(),
					unique_id: reference.nullish(),
					type: z.string().nullish(),
					occurred_at: z.string().nullish(),
					task_templates: z
						.array(
							z.looseObject({
								template_id: reference.nullish(),
								name: z.string().nullish(),
								is_deleted: z.boolean().nullish(),
								is_archived: z.boolean().nullish(),
								is_access_denied: z.boolean().nullish(),
								owner_id: reference.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			category_id: reference.nullish(),
			category: z
				.looseObject({
					id: reference.nullish(),
					key: z.string().nullish(),
					label: z.string().nullish(),
					description: z.string().nullish(),
					display_order: numeric.nullish(),
					is_visible: z.boolean().nullish(),
					use_category_access_whitelist: z.boolean().nullish(),
					items: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								is_mandatory: z.boolean().nullish(),
								type: z.string().nullish(),
								question_data: z
									.looseObject({
										id: reference.nullish(),
										text: z.string().nullish(),
										type: z.json().nullish(),
										is_mandatory: z.boolean().nullish(),
										multiple_choice_options: z
											.looseObject({ options: z.array(z.json()).nullish() })
											.nullish(),
									})
									.nullish(),
								is_disabled: z.boolean().nullish(),
							}),
						)
						.nullish(),
					notification_detail: z.string().nullish(),
					linked_template_ids: z.array(reference).nullish(),
					visibility_summary: z
						.looseObject({
							users: numeric.nullish(),
							groups: numeric.nullish(),
							sites: numeric.nullish(),
						})
						.nullish(),
					user_access_as_reporter: z.string().nullish(),
					allow_anonymous_creator: z.boolean().nullish(),
				})
				.nullish(),
			media: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						token: z.string().nullish(),
						filename: z.string().nullish(),
						media_type: z.string().nullish(),
					}),
				)
				.nullish(),
			location: z
				.looseObject({
					name: z.string().nullish(),
					thoroughfare: z.string().nullish(),
					sub_thoroughfare: z.string().nullish(),
					locality: z.string().nullish(),
					sub_locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					sub_administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					iso_country_code: z.string().nullish(),
					geo_position: z
						.looseObject({
							longitude: numeric.nullish(),
							latitude: numeric.nullish(),
							accuracy: numeric.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			inspections: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						created_at: z.string().nullish(),
						status: z.string().nullish(),
						title: z.string().nullish(),
						template_title: z.string().nullish(),
					}),
				)
				.nullish(),
			items: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						is_mandatory: z.boolean().nullish(),
						type: z.string().nullish(),
						question_data: z
							.looseObject({
								id: reference.nullish(),
								text: z.string().nullish(),
								type: z.string().nullish(),
								is_mandatory: z.boolean().nullish(),
								multiple_choice_options: z
									.looseObject({
										options: z
											.array(
												z.looseObject({
													id: z.json().nullish(),
													text: z.json().nullish(),
												}),
											)
											.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						is_disabled: z.boolean().nullish(),
					}),
				)
				.nullish(),
			question_answers: z
				.array(
					z.looseObject({
						question_id: reference.nullish(),
						answer_set: z
							.array(
								z.looseObject({
									answer_text: z
										.looseObject({ text: z.json().nullish() })
										.nullish(),
									answer_multiple_choice_option: z
										.looseObject({
											id: z.json().nullish(),
											text: z.json().nullish(),
										})
										.nullish(),
									answer_id: reference.nullish(),
									answered_at: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			ai_generated: z.boolean().nullish(),
			ai_marking: z
				.looseObject({
					ai_edited: z.boolean().nullish(),
					human_edited: z.boolean().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const issuesGetAnswersOutput = z.looseObject({
	questions_answers: z
		.array(
			z.looseObject({
				question: z
					.looseObject({
						id: reference.nullish(),
						text: z.string().nullish(),
						type: z.string().nullish(),
						is_mandatory: z.boolean().nullish(),
						multiple_choice_options: z
							.looseObject({
								options: z
									.array(
										z.looseObject({
											id: reference.nullish(),
											text: z.string().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				is_answered: z.boolean().nullish(),
				answer_set: z
					.array(
						z.looseObject({
							answer_text: z
								.looseObject({ text: z.string().nullish() })
								.nullish(),
							answer_multiple_choice_option: z
								.looseObject({
									id: reference.nullish(),
									text: z.string().nullish(),
								})
								.nullish(),
							answer_id: reference.nullish(),
							answered_at: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const issuesListCategoriesOutput = z.looseObject({
	categories: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				key: z.string().nullish(),
				label: z.string().nullish(),
				description: z.string().nullish(),
				display_order: numeric.nullish(),
				is_visible: z.boolean().nullish(),
				use_category_access_whitelist: z.boolean().nullish(),
				items: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							is_mandatory: z.boolean().nullish(),
							type: z.string().nullish(),
							question_data: z
								.looseObject({
									id: reference.nullish(),
									text: z.string().nullish(),
									type: z.string().nullish(),
									is_mandatory: z.boolean().nullish(),
									multiple_choice_options: z
										.looseObject({
											options: z
												.array(
													z.looseObject({
														id: z.json().nullish(),
														text: z.json().nullish(),
													}),
												)
												.nullish(),
										})
										.nullish(),
								})
								.nullish(),
							is_disabled: z.boolean().nullish(),
						}),
					)
					.nullish(),
				notification_detail: z.string().nullish(),
				linked_template_ids: z.array(reference).nullish(),
				visibility_summary: z
					.looseObject({
						users: numeric.nullish(),
						groups: numeric.nullish(),
						sites: numeric.nullish(),
					})
					.nullish(),
				user_access_as_reporter: z.string().nullish(),
				allow_anonymous_creator: z.boolean().nullish(),
			}),
		)
		.nullish(),
	next_page_token: z.string().nullish(),
	total: numeric.nullish(),
});
const issuesCreateOutput = z.looseObject({
	incident_id: reference.nullish(),
	unique_id: reference.nullish(),
	has_access: z.boolean().nullish(),
});
const issuesSetTitleOutput = z.null();
const issuesSetDescriptionOutput = z.null();
const issuesSetStatusOutput = z.null();
const issuesSetPriorityOutput = z.null();
const issuesSetDueDateOutput = z.null();
const issuesSetCategoryOutput = z.null();
const issuesSetSiteOutput = z.null();
const issuesAddAssigneeOutput = z.null();
const issuesRemoveAssigneeOutput = z.null();
const issuesCreateReportLinkOutput = z.looseObject({
	url: z.string().nullish(),
});
const issuesDeleteManyOutput = z.null();
const timelineListOutput = z.looseObject({
	timeline_items: z
		.array(
			z.looseObject({
				item_id: reference.nullish(),
				task_id: reference.nullish(),
				creator: z
					.looseObject({
						user_id: reference.nullish(),
						firstname: z.string().nullish(),
						lastname: z.string().nullish(),
					})
					.nullish(),
				timestamp: z.string().nullish(),
				item_type: z.string().nullish(),
				task_created_data: z
					.looseObject({
						task: z
							.looseObject({
								task_id: reference.nullish(),
								creator: z
									.looseObject({
										user_id: z.json().nullish(),
										firstname: z.json().nullish(),
										lastname: z.json().nullish(),
									})
									.nullish(),
								title: z.string().nullish(),
								description: z.string().nullish(),
								created_at: z.string().nullish(),
								due_at: z.string().nullish(),
								priority_id: reference.nullish(),
								status_id: reference.nullish(),
								collaborators: z
									.array(
										z.looseObject({
											collaborator_id: z.json().nullish(),
											collaborator_type: z.json().nullish(),
											assigned_role: z.json().nullish(),
											user: z.json().nullish(),
											group: z.json().nullish(),
											external_user: z.json().nullish(),
											contributor: z.json().nullish(),
										}),
									)
									.nullish(),
								template_id: reference.nullish(),
								inspection: z
									.looseObject({
										inspection_id: z.json().nullish(),
										inspection_name: z.json().nullish(),
									})
									.nullish(),
								inspection_item: z
									.looseObject({
										inspection_item_id: z.json().nullish(),
										inspection_item_name: z.json().nullish(),
										inspection_item_type: z.json().nullish(),
										inspection_item_response_values: z
											.array(z.json())
											.nullish(),
									})
									.nullish(),
								site: z
									.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										region: z.json().nullish(),
										area: z.json().nullish(),
									})
									.nullish(),
								modified_at: z.string().nullish(),
								references: z
									.array(
										z.looseObject({
											type: z.json().nullish(),
											id: z.json().nullish(),
											inspection_context: z
												.looseObject({
													inspection_id: z.json().nullish(),
													inspection_name: z.json().nullish(),
													inspection_item_id: z.json().nullish(),
													inspection_item_name: z.json().nullish(),
													inspection_item_type: z.json().nullish(),
													inspection_item_path: z.json().nullish(),
													inspection_item_attachments: z.json().nullish(),
													list_answer: z.json().nullish(),
													text_answer: z.json().nullish(),
													checkbox_answer: z.json().nullish(),
													media_answer: z.json().nullish(),
													signature_answer: z.json().nullish(),
													drawing_answer: z.json().nullish(),
													slider_answer: z.json().nullish(),
													datetime_answer: z.json().nullish(),
													address_answer: z.json().nullish(),
													switch_answer: z.json().nullish(),
													temperature_answer: z.json().nullish(),
													inspection_deleted: z.json().nullish(),
													is_complete: z.json().nullish(),
													is_access_denied: z.json().nullish(),
													completed_at: z.json().nullish(),
												})
												.nullish(),
											sensor_alert_context: z
												.looseObject({
													sensor_alert_id: z.json().nullish(),
													level: z.json().nullish(),
													created_at: z.json().nullish(),
													detected_at: z.json().nullish(),
													sensor_id: z.json().nullish(),
													site_name: z.json().nullish(),
													metric_type: z.json().nullish(),
													sensor_name: z.json().nullish(),
													reading_type: z.json().nullish(),
													reading_name: z.json().nullish(),
												})
												.nullish(),
											sensor_context: z.json().nullish(),
											incident_context: z
												.looseObject({
													title: z.json().nullish(),
													description: z.json().nullish(),
													creator: z.json().nullish(),
													status_id: z.json().nullish(),
													category_id: z.json().nullish(),
													due_at: z.json().nullish(),
													priority_id: z.json().nullish(),
													unique_id: z.json().nullish(),
													collaborators: z.json().nullish(),
												})
												.nullish(),
											action_context: z
												.looseObject({
													title: z.json().nullish(),
													description: z.json().nullish(),
													creator: z.json().nullish(),
													status: z.json().nullish(),
													due_at: z.json().nullish(),
													priority_id: z.json().nullish(),
													unique_id: z.json().nullish(),
													collaborators: z.json().nullish(),
													inspection: z.json().nullish(),
													type: z.json().nullish(),
												})
												.nullish(),
											linked_inspection_context: z
												.looseObject({
													inspection_id: z.json().nullish(),
													template_id: z.json().nullish(),
													inspection_name: z.json().nullish(),
													is_complete: z.json().nullish(),
													is_access_denied: z.json().nullish(),
													is_deleted: z.json().nullish(),
													created_at: z.json().nullish(),
													completed_at: z.json().nullish(),
													template_name: z.json().nullish(),
												})
												.nullish(),
											asset_maintenance_plan_context: z
												.looseObject({
													maintenance_plan: z.json().nullish(),
													maintenance_program: z.json().nullish(),
												})
												.nullish(),
										}),
									)
									.nullish(),
								completed_at: z.string().nullish(),
								template_name: z.string().nullish(),
								status: z
									.looseObject({
										status_id: z.json().nullish(),
										key: z.json().nullish(),
										label: z.json().nullish(),
										display_order: z.json().nullish(),
									})
									.nullish(),
								asset_id: reference.nullish(),
								asset: z
									.looseObject({
										id: z.json().nullish(),
										code: z.json().nullish(),
										type_id: z.json().nullish(),
									})
									.nullish(),
								action_label: z
									.array(
										z.looseObject({
											label_id: z.json().nullish(),
											label_name: z.json().nullish(),
										}),
									)
									.nullish(),
								unique_id: reference.nullish(),
								type: z.string().nullish(),
								occurred_at: z.string().nullish(),
								task_templates: z
									.array(
										z.looseObject({
											template_id: z.json().nullish(),
											name: z.json().nullish(),
											is_deleted: z.json().nullish(),
											is_archived: z.json().nullish(),
											is_access_denied: z.json().nullish(),
											owner_id: z.json().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				task_assignee_added_data: z
					.looseObject({
						collaborators: z
							.array(
								z.looseObject({
									collaborator_id: reference.nullish(),
									collaborator_type: z.string().nullish(),
									assigned_role: z.string().nullish(),
									user: z
										.looseObject({
											user_id: z.json().nullish(),
											firstname: z.json().nullish(),
											lastname: z.json().nullish(),
										})
										.nullish(),
									group: z
										.looseObject({
											group_id: z.json().nullish(),
											name: z.json().nullish(),
										})
										.nullish(),
									external_user: z
										.looseObject({
											id: z.json().nullish(),
											email: z.json().nullish(),
										})
										.nullish(),
									contributor: z
										.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											email: z.json().nullish(),
											contact: z.json().nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				task_due_at_updated_data: z
					.looseObject({ due_at: z.string().nullish() })
					.nullish(),
				task_status_updated_data: z
					.looseObject({ status_id: reference.nullish() })
					.nullish(),
				task_priority_updated_data: z
					.looseObject({ priority_id: reference.nullish() })
					.nullish(),
				task_comment_added_data: z
					.looseObject({ comment: z.string().nullish() })
					.nullish(),
				task_image_uploaded_data: z
					.looseObject({
						media: z
							.looseObject({
								id: reference.nullish(),
								token: z.string().nullish(),
								filename: z.string().nullish(),
								media_type: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				task_site_updated_data: z
					.looseObject({
						site: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								region: z.string().nullish(),
								area: z.string().nullish(),
							})
							.nullish(),
						site_hierarchy: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									name: z.string().nullish(),
									region: z.string().nullish(),
									area: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				task_category_updated_data: z
					.looseObject({
						category_id: reference.nullish(),
						category: z
							.looseObject({
								id: reference.nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								description: z.string().nullish(),
								display_order: numeric.nullish(),
								is_visible: z.boolean().nullish(),
								use_category_access_whitelist: z.boolean().nullish(),
								items: z
									.array(
										z.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											is_mandatory: z.json().nullish(),
											type: z.json().nullish(),
											question_data: z
												.looseObject({
													id: z.json().nullish(),
													text: z.json().nullish(),
													type: z.json().nullish(),
													is_mandatory: z.json().nullish(),
													multiple_choice_options: z.json().nullish(),
												})
												.nullish(),
											is_disabled: z.json().nullish(),
										}),
									)
									.nullish(),
								notification_detail: z.string().nullish(),
								linked_template_ids: z.array(reference).nullish(),
								visibility_summary: z
									.looseObject({
										users: z.json().nullish(),
										groups: z.json().nullish(),
										sites: z.json().nullish(),
									})
									.nullish(),
								user_access_as_reporter: z.string().nullish(),
								allow_anonymous_creator: z.boolean().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				incident_created_data: z
					.looseObject({
						incident: z
							.looseObject({
								task: z
									.looseObject({
										task_id: z.json().nullish(),
										creator: z.json().nullish(),
										title: z.json().nullish(),
										description: z.json().nullish(),
										created_at: z.json().nullish(),
										due_at: z.json().nullish(),
										priority_id: z.json().nullish(),
										status_id: z.json().nullish(),
										collaborators: z.array(z.json()).nullish(),
										template_id: z.json().nullish(),
										inspection: z.json().nullish(),
										inspection_item: z.json().nullish(),
										site: z.json().nullish(),
										modified_at: z.json().nullish(),
										references: z.array(z.json()).nullish(),
										completed_at: z.json().nullish(),
										template_name: z.json().nullish(),
										status: z.json().nullish(),
										asset_id: z.json().nullish(),
										asset: z.json().nullish(),
										action_label: z.array(z.json()).nullish(),
										unique_id: z.json().nullish(),
										type: z.json().nullish(),
										occurred_at: z.json().nullish(),
										task_templates: z.array(z.json()).nullish(),
									})
									.nullish(),
								category_id: reference.nullish(),
								category: z
									.looseObject({
										id: z.json().nullish(),
										key: z.json().nullish(),
										label: z.json().nullish(),
										description: z.json().nullish(),
										display_order: z.json().nullish(),
										is_visible: z.json().nullish(),
										use_category_access_whitelist: z.json().nullish(),
										items: z.array(z.json()).nullish(),
										notification_detail: z.json().nullish(),
										linked_template_ids: z.array(z.json()).nullish(),
										visibility_summary: z.json().nullish(),
										user_access_as_reporter: z.json().nullish(),
										allow_anonymous_creator: z.json().nullish(),
									})
									.nullish(),
								media: z
									.array(
										z.looseObject({
											id: z.json().nullish(),
											token: z.json().nullish(),
											filename: z.json().nullish(),
											media_type: z.json().nullish(),
										}),
									)
									.nullish(),
								location: z
									.looseObject({
										name: z.json().nullish(),
										thoroughfare: z.json().nullish(),
										sub_thoroughfare: z.json().nullish(),
										locality: z.json().nullish(),
										sub_locality: z.json().nullish(),
										administrative_area: z.json().nullish(),
										sub_administrative_area: z.json().nullish(),
										postal_code: z.json().nullish(),
										country: z.json().nullish(),
										iso_country_code: z.json().nullish(),
										geo_position: z.json().nullish(),
									})
									.nullish(),
								inspections: z
									.array(
										z.looseObject({
											id: z.json().nullish(),
											created_at: z.json().nullish(),
											status: z.json().nullish(),
											title: z.json().nullish(),
											template_title: z.json().nullish(),
										}),
									)
									.nullish(),
								items: z
									.array(
										z.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											is_mandatory: z.json().nullish(),
											type: z.json().nullish(),
											question_data: z
												.looseObject({
													id: z.json().nullish(),
													text: z.json().nullish(),
													type: z.json().nullish(),
													is_mandatory: z.json().nullish(),
													multiple_choice_options: z.json().nullish(),
												})
												.nullish(),
											is_disabled: z.json().nullish(),
										}),
									)
									.nullish(),
								question_answers: z
									.array(
										z.looseObject({
											question_id: z.json().nullish(),
											answer_set: z.array(z.json()).nullish(),
										}),
									)
									.nullish(),
								ai_generated: z.boolean().nullish(),
								ai_marking: z
									.looseObject({
										ai_edited: z.json().nullish(),
										human_edited: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				task_notification_sent_data: z
					.looseObject({
						group_id: z.array(reference).nullish(),
						groups: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									name: z.string().nullish(),
								}),
							)
							.nullish(),
						users: z
							.array(
								z.looseObject({
									user_id: reference.nullish(),
									firstname: z.string().nullish(),
									lastname: z.string().nullish(),
								}),
							)
							.nullish(),
						external_users: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									email: z.string().nullish(),
								}),
							)
							.nullish(),
						site_groups: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									name: z.string().nullish(),
								}),
							)
							.nullish(),
						site: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								region: z.string().nullish(),
								area: z.string().nullish(),
							})
							.nullish(),
						is_critical: z.boolean().nullish(),
					})
					.nullish(),
				task_media_uploaded_data: z
					.looseObject({
						media: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									token: z.string().nullish(),
									filename: z.string().nullish(),
									media_type: z.string().nullish(),
								}),
							)
							.nullish(),
						deleted_ids: z.array(reference).nullish(),
					})
					.nullish(),
				task_assignee_updated_data: z
					.looseObject({
						assignees: z
							.array(
								z.looseObject({
									collaborator_id: reference.nullish(),
									collaborator_type: z.string().nullish(),
									assigned_role: z.string().nullish(),
									user: z
										.looseObject({
											user_id: z.json().nullish(),
											firstname: z.json().nullish(),
											lastname: z.json().nullish(),
										})
										.nullish(),
									group: z
										.looseObject({
											group_id: z.json().nullish(),
											name: z.json().nullish(),
										})
										.nullish(),
									external_user: z
										.looseObject({
											id: z.json().nullish(),
											email: z.json().nullish(),
										})
										.nullish(),
									contributor: z
										.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											email: z.json().nullish(),
											contact: z.json().nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				task_location_added_data: z
					.looseObject({
						location: z
							.looseObject({
								name: z.string().nullish(),
								thoroughfare: z.string().nullish(),
								sub_thoroughfare: z.string().nullish(),
								locality: z.string().nullish(),
								sub_locality: z.string().nullish(),
								administrative_area: z.string().nullish(),
								sub_administrative_area: z.string().nullish(),
								postal_code: z.string().nullish(),
								country: z.string().nullish(),
								iso_country_code: z.string().nullish(),
								geo_position: z
									.looseObject({
										longitude: z.json().nullish(),
										latitude: z.json().nullish(),
										accuracy: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				task_inspection_completed_data: z
					.looseObject({
						inspection_id: reference.nullish(),
						template_title: z.string().nullish(),
					})
					.nullish(),
				task_inspection_deleted_data: z
					.looseObject({
						inspection_id: reference.nullish(),
						template_title: z.string().nullish(),
					})
					.nullish(),
				task_inspection_added_data: z
					.looseObject({
						inspection_id: reference.nullish(),
						template_title: z.string().nullish(),
					})
					.nullish(),
				task_answer_added_data: z
					.looseObject({
						question_text: z.string().nullish(),
						answer_text: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				task_asset_updated_data: z
					.looseObject({
						asset_id: reference.nullish(),
						asset_code: z.string().nullish(),
					})
					.nullish(),
				task_labels_updated_data: z
					.looseObject({ label_texts: z.array(z.string()).nullish() })
					.nullish(),
				task_schedule_updated_data: z
					.looseObject({ schedule_id: reference.nullish() })
					.nullish(),
				task_custom_field_updated_data: z
					.looseObject({
						field_id: reference.nullish(),
						field_name: z.string().nullish(),
					})
					.nullish(),
				task_occurred_at_updated_data: z
					.looseObject({ occurred_at: z.string().nullish() })
					.nullish(),
				task_media_deleted_data: z
					.looseObject({
						media: z
							.looseObject({
								id: reference.nullish(),
								token: z.string().nullish(),
								filename: z.string().nullish(),
								media_type: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				task_action_type_updated_data: z
					.looseObject({
						action_type_id: reference.nullish(),
						action_type_name: z.string().nullish(),
					})
					.nullish(),
				activity_creator: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						creator_type: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const timelineAddCommentOutput = z.null();
const assetsListOutput = z.looseObject({
	assets: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				code: z.string().nullish(),
				type: z
					.looseObject({
						name: z.string().nullish(),
						type_id: reference.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							string_value: z.string().nullish(),
							money_value: z
								.looseObject({
									currency_code: z.string().nullish(),
									units: z.string().nullish(),
									nanos: numeric.nullish(),
								})
								.nullish(),
							timestamp_value: z.string().nullish(),
							field_id: reference.nullish(),
						}),
					)
					.nullish(),
				media: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							token: z.string().nullish(),
							filename: z.string().nullish(),
							media_type: z.string().nullish(),
						}),
					)
					.nullish(),
				created_at: z.string().nullish(),
				modified_at: z.string().nullish(),
				site: z
					.looseObject({ id: reference.nullish(), name: z.string().nullish() })
					.nullish(),
				profile_image: z
					.looseObject({
						id: reference.nullish(),
						token: z.string().nullish(),
						filename: z.string().nullish(),
						media_type: z.string().nullish(),
					})
					.nullish(),
				state: z.string().nullish(),
				inspected_at: z.string().nullish(),
				sourced_from_external_system: z.boolean().nullish(),
				statuses: z
					.array(
						z.looseObject({
							status_option_id: reference.nullish(),
							name: z.string().nullish(),
							status_group_id: reference.nullish(),
							color: z.string().nullish(),
							status_group_name: z.string().nullish(),
						}),
					)
					.nullish(),
				hierarchy_metadata: z
					.looseObject({
						ancestors: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									code: z.string().nullish(),
								}),
							)
							.nullish(),
						depth: numeric.nullish(),
						descendant_count: numeric.nullish(),
						active_descendant_count: numeric.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	next_page_token: z.string().nullish(),
});
const assetsGetOutput = z.looseObject({
	asset: z
		.looseObject({
			id: reference.nullish(),
			code: z.string().nullish(),
			type: z
				.looseObject({
					name: z.string().nullish(),
					type_id: reference.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			fields: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						string_value: z.string().nullish(),
						money_value: z
							.looseObject({
								currency_code: z.string().nullish(),
								units: z.string().nullish(),
								nanos: numeric.nullish(),
							})
							.nullish(),
						timestamp_value: z.string().nullish(),
						field_id: reference.nullish(),
					}),
				)
				.nullish(),
			media: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						token: z.string().nullish(),
						filename: z.string().nullish(),
						media_type: z.string().nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			modified_at: z.string().nullish(),
			site: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			profile_image: z
				.looseObject({
					id: reference.nullish(),
					token: z.string().nullish(),
					filename: z.string().nullish(),
					media_type: z.string().nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			inspected_at: z.string().nullish(),
			sourced_from_external_system: z.boolean().nullish(),
			statuses: z
				.array(
					z.looseObject({
						status_option_id: reference.nullish(),
						name: z.string().nullish(),
						status_group_id: reference.nullish(),
						color: z.string().nullish(),
						status_group_name: z.string().nullish(),
					}),
				)
				.nullish(),
			hierarchy_metadata: z
				.looseObject({
					ancestors: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								code: z.string().nullish(),
							}),
						)
						.nullish(),
					depth: numeric.nullish(),
					descendant_count: numeric.nullish(),
					active_descendant_count: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	sourced_from_external_system: z.boolean().nullish(),
});
const assetsGetByCodeOutput = z.looseObject({
	asset: z
		.looseObject({
			id: reference.nullish(),
			code: z.string().nullish(),
			type: z
				.looseObject({
					name: z.string().nullish(),
					type_id: reference.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			fields: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						string_value: z.string().nullish(),
						money_value: z
							.looseObject({
								currency_code: z.string().nullish(),
								units: z.string().nullish(),
								nanos: numeric.nullish(),
							})
							.nullish(),
						timestamp_value: z.string().nullish(),
						field_id: reference.nullish(),
					}),
				)
				.nullish(),
			media: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						token: z.string().nullish(),
						filename: z.string().nullish(),
						media_type: z.string().nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			modified_at: z.string().nullish(),
			site: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			profile_image: z
				.looseObject({
					id: reference.nullish(),
					token: z.string().nullish(),
					filename: z.string().nullish(),
					media_type: z.string().nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			inspected_at: z.string().nullish(),
			sourced_from_external_system: z.boolean().nullish(),
			statuses: z
				.array(
					z.looseObject({
						status_option_id: reference.nullish(),
						name: z.string().nullish(),
						status_group_id: reference.nullish(),
						color: z.string().nullish(),
						status_group_name: z.string().nullish(),
					}),
				)
				.nullish(),
			hierarchy_metadata: z
				.looseObject({
					ancestors: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								code: z.string().nullish(),
							}),
						)
						.nullish(),
					depth: numeric.nullish(),
					descendant_count: numeric.nullish(),
					active_descendant_count: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const assetsCreateOutput = z.looseObject({ id: reference.nullish() });
const assetsSetFieldsOutput = z.looseObject({
	asset: z
		.looseObject({
			id: reference.nullish(),
			code: z.string().nullish(),
			type: z
				.looseObject({
					name: z.string().nullish(),
					type_id: reference.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			fields: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						string_value: z.string().nullish(),
						money_value: z
							.looseObject({
								currency_code: z.string().nullish(),
								units: z.string().nullish(),
								nanos: numeric.nullish(),
							})
							.nullish(),
						timestamp_value: z.string().nullish(),
						field_id: reference.nullish(),
					}),
				)
				.nullish(),
			media: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						token: z.string().nullish(),
						filename: z.string().nullish(),
						media_type: z.string().nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			modified_at: z.string().nullish(),
			site: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			profile_image: z
				.looseObject({
					id: reference.nullish(),
					token: z.string().nullish(),
					filename: z.string().nullish(),
					media_type: z.string().nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			inspected_at: z.string().nullish(),
			sourced_from_external_system: z.boolean().nullish(),
			statuses: z
				.array(
					z.looseObject({
						status_option_id: reference.nullish(),
						name: z.string().nullish(),
						status_group_id: reference.nullish(),
						color: z.string().nullish(),
						status_group_name: z.string().nullish(),
					}),
				)
				.nullish(),
			hierarchy_metadata: z
				.looseObject({
					ancestors: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								code: z.string().nullish(),
							}),
						)
						.nullish(),
					depth: numeric.nullish(),
					descendant_count: numeric.nullish(),
					active_descendant_count: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const assetsMoveOutput = z.null();
const assetsDetachOutput = z.null();
const assetsArchiveOutput = z.looseObject({
	id: reference.nullish(),
	operation_id: reference.nullish(),
});
const assetsRestoreOutput = z.looseObject({ id: reference.nullish() });
const assetsDeleteOutput = z.looseObject({ id: reference.nullish() });
const assetsListTypesOutput = z.looseObject({
	next_page_token: z.string().nullish(),
	type_list: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
});
const assetsListFieldsOutput = z.looseObject({
	result: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				field_type: z.string().nullish(),
				value_type: z.string().nullish(),
				select_options: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							label: z.string().nullish(),
							order: numeric.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const maintenanceListOutput = z.looseObject({
	details: z
		.array(
			z.looseObject({
				asset_summary: z
					.looseObject({
						id: reference.nullish(),
						label: z.string().nullish(),
						description: z.string().nullish(),
						metadata: z
							.array(
								z.looseObject({
									key: z.string().nullish(),
									value: z.string().nullish(),
								}),
							)
							.nullish(),
						state: z.string().nullish(),
						type: z
							.looseObject({
								name: z.string().nullish(),
								type_id: reference.nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						site: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						display_name: z.string().nullish(),
						profile_image: z
							.looseObject({
								id: reference.nullish(),
								token: z.string().nullish(),
								filename: z.string().nullish(),
								media_type: z.string().nullish(),
							})
							.nullish(),
						user_has_access: z.boolean().nullish(),
					})
					.nullish(),
				program_summary: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						state: z.string().nullish(),
					})
					.nullish(),
				plan_summary: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						interval: z
							.looseObject({
								interval: z
									.looseObject({
										unit_value: z
											.looseObject({
												value: z.json().nullish(),
												unit: z.json().nullish(),
											})
											.nullish(),
										timestamp: z.json().nullish(),
									})
									.nullish(),
								is_recurring: z.boolean().nullish(),
								due_soon: z
									.looseObject({
										unit_value: z
											.looseObject({
												value: z.json().nullish(),
												unit: z.json().nullish(),
											})
											.nullish(),
										timestamp: z.json().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						state: z.string().nullish(),
						description: z.string().nullish(),
					})
					.nullish(),
				last_service: z
					.looseObject({
						unit_value: z
							.looseObject({
								value: numeric.nullish(),
								unit: z.string().nullish(),
							})
							.nullish(),
						timestamp: z.string().nullish(),
					})
					.nullish(),
				next_service: z
					.looseObject({
						unit_value: z
							.looseObject({
								value: numeric.nullish(),
								unit: z.string().nullish(),
							})
							.nullish(),
						timestamp: z.string().nullish(),
					})
					.nullish(),
				current_reading: z
					.looseObject({
						unit_value: z
							.looseObject({
								value: numeric.nullish(),
								unit: z.string().nullish(),
							})
							.nullish(),
						timestamp: z.string().nullish(),
					})
					.nullish(),
				due_in_value: z
					.looseObject({
						unit_value: z
							.looseObject({
								value: numeric.nullish(),
								unit: z.string().nullish(),
							})
							.nullish(),
						timestamp: z.string().nullish(),
					})
					.nullish(),
				service_status: z.string().nullish(),
				last_service_timestamp: z.string().nullish(),
				current_reading_timestamp: z.string().nullish(),
				current_reading_source: z.string().nullish(),
				open_action_count: numeric.nullish(),
			}),
		)
		.nullish(),
	next_page_token: z.string().nullish(),
});
const maintenanceListProgramsOutput = z.looseObject({
	program_details: z
		.array(
			z.looseObject({
				program: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
					})
					.nullish(),
				assets_count: numeric.nullish(),
				plans_count: numeric.nullish(),
			}),
		)
		.nullish(),
	next_page_token: z.string().nullish(),
});
const maintenanceListHistoryOutput = z.looseObject({
	history: z
		.array(
			z.looseObject({
				user: z
					.looseObject({ id: reference.nullish(), name: z.string().nullish() })
					.nullish(),
				service_value: z
					.looseObject({
						unit_value: z
							.looseObject({
								value: numeric.nullish(),
								unit: z.string().nullish(),
							})
							.nullish(),
						timestamp: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				asset_id: reference.nullish(),
				plan_id: reference.nullish(),
				service_date: z.string().nullish(),
			}),
		)
		.nullish(),
	next_page_token: z.string().nullish(),
});
const schedulesGetOutput = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	status: z.string().nullish(),
	work_type: z
		.looseObject({
			inspection: z
				.looseObject({
					template_id: reference.nullish(),
					template_name: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	recurrence: z
		.looseObject({
			dtstart_rrule: z.string().nullish(),
			duration: z.string().nullish(),
			use_site_timezone: z.boolean().nullish(),
			late_submission_rule: z
				.looseObject({
					until_next_occurrence: z.record(z.string(), z.json()).nullish(),
					late_submission_duration: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	completion_rule: z.string().nullish(),
	assignment: z
		.looseObject({
			users: z
				.looseObject({
					users: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			groups: z
				.looseObject({
					groups: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			site_members: z
				.looseObject({ site_assignment_type: z.string().nullish() })
				.nullish(),
			site_members_in_group: z
				.looseObject({
					groups: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					site_assignment_type: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	target_summary: z
		.looseObject({
			target_type: z.string().nullish(),
			total_count: numeric.nullish(),
		})
		.nullish(),
	creator: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	created_at: z.string().nullish(),
	last_modified_by: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	last_modified_at: z.string().nullish(),
	next_occurrence: z
		.looseObject({
			start_time: z.string().nullish(),
			end_time: z.string().nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
});
const schedulesListOccurrencesOutput = z.looseObject({
	metadata: z
		.looseObject({
			next_page: z.string().nullish(),
			next_page_token: z.string().nullish(),
		})
		.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				schedule_id: reference.nullish(),
				scheduleitem_id: reference.nullish(),
				occurrence_id: reference.nullish(),
				template_id: reference.nullish(),
				start_time: z.string().nullish(),
				due_time: z.string().nullish(),
				miss_time: z.string().nullish(),
				occurrence_status: z.string().nullish(),
				audit_id: reference.nullish(),
				inspection_id: reference.nullish(),
				completed_at: z.string().nullish(),
				completion_rule: z.string().nullish(),
				organisation_id: reference.nullish(),
				wont_do_note: z.string().nullish(),
				assignee_id: reference.nullish(),
				assignee_from: z.string().nullish(),
				target_id: reference.nullish(),
				target_type: z.string().nullish(),
				completed_by_user_id: reference.nullish(),
				assignee_status: z.string().nullish(),
				assignee_name: z.string().nullish(),
				assignee_from_names: z.array(z.string()).nullish(),
				completed_by_user_name: z.string().nullish(),
				target_name: z.string().nullish(),
			}),
		)
		.nullish(),
});
const schedulesCreateOutput = z.looseObject({ id: reference.nullish() });
const schedulesSetAssigneesOutput = z.null();
const schedulesSetRecurrenceOutput = z.null();
const schedulesPauseOutput = z.null();
const schedulesResumeOutput = z.null();
const schedulesEndOutput = z.null();
const schedulesDeleteOutput = z.null();
const usersListOutput = z.looseObject({
	users: z
		.array(
			z.looseObject({
				user_id: reference.nullish(),
				org_id: reference.nullish(),
				status: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				email: z.string().nullish(),
				seat_type: z.string().nullish(),
				timezone: z.string().nullish(),
				mobile_phone: z.string().nullish(),
				locale: z.string().nullish(),
				username: z.string().nullish(),
				created_at: z.string().nullish(),
				mobile_phone_verified: z.boolean().nullish(),
				mobile_phone_status: z.string().nullish(),
			}),
		)
		.nullish(),
	next_page_token: z.string().nullish(),
});
const usersGetAttributesOutput = z.looseObject({
	attributes: z
		.array(
			z.looseObject({
				field_id: reference.nullish(),
				attribute_values: z
					.array(
						z.looseObject({
							string_value: z.string().nullish(),
							timestamp_value: z.string().nullish(),
							uuid_value: z.string().nullish(),
						}),
					)
					.nullish(),
				field_name: z.string().nullish(),
				value_type: z.string().nullish(),
			}),
		)
		.nullish(),
});
const usersSaveOutput = z.looseObject({
	users: z
		.array(
			z.looseObject({
				operation: z
					.looseObject({
						action: z.string().nullish(),
						status: z.string().nullish(),
						fields: z.array(z.string()).nullish(),
					})
					.nullish(),
				user: z
					.looseObject({
						id: reference.nullish(),
						username: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						password: z.string().nullish(),
						seat_type: z.string().nullish(),
						timezone: z.string().nullish(),
						status: z.string().nullish(),
						language: z.string().nullish(),
						permission_set: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								valid: z.boolean().nullish(),
								hierarchy: z.array(z.string()).nullish(),
							})
							.nullish(),
						groups: z
							.looseObject({
								remove: z
									.array(
										z.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											valid: z.json().nullish(),
											hierarchy: z.array(z.json()).nullish(),
										}),
									)
									.nullish(),
								add: z
									.array(
										z.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											valid: z.json().nullish(),
											hierarchy: z.array(z.json()).nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						sites: z
							.looseObject({
								remove: z
									.array(
										z.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											valid: z.json().nullish(),
											hierarchy: z.array(z.json()).nullish(),
										}),
									)
									.nullish(),
								add: z
									.array(
										z.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											valid: z.json().nullish(),
											hierarchy: z.array(z.json()).nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						companies: z
							.looseObject({
								remove: z
									.array(
										z.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											valid: z.json().nullish(),
											hierarchy: z.array(z.json()).nullish(),
										}),
									)
									.nullish(),
								add: z
									.array(
										z.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											valid: z.json().nullish(),
											hierarchy: z.array(z.json()).nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						attributes: z
							.array(
								z.looseObject({
									reference: z
										.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											valid: z.json().nullish(),
											hierarchy: z.array(z.json()).nullish(),
										})
										.nullish(),
									values: z
										.array(
											z.looseObject({
												valid: z.json().nullish(),
												string_value: z.json().nullish(),
												timestamp_value: z.json().nullish(),
												uuid_value: z.json().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
						email_settings: z
							.looseObject({ send_email: z.boolean().nullish() })
							.nullish(),
						password_settings: z
							.looseObject({ require_password_reset: z.boolean().nullish() })
							.nullish(),
						mobile_phone: z.string().nullish(),
					})
					.nullish(),
				errors: z
					.array(
						z.looseObject({
							reason: z.string().nullish(),
							field_hint: z.string().nullish(),
							sub_field_reference: z
								.looseObject({
									id: reference.nullish(),
									name: z.string().nullish(),
									valid: z.boolean().nullish(),
									hierarchy: z.array(z.string()).nullish(),
								})
								.nullish(),
							value_hint: z.string().nullish(),
							value_reference: z
								.looseObject({
									id: reference.nullish(),
									name: z.string().nullish(),
									valid: z.boolean().nullish(),
									hierarchy: z.array(z.string()).nullish(),
								})
								.nullish(),
							message: z.string().nullish(),
							level: z.string().nullish(),
							details: z
								.looseObject({
									ambiguous_reference: z
										.looseObject({
											possible_references: z
												.array(
													z.looseObject({
														id: z.json().nullish(),
														name: z.json().nullish(),
														valid: z.json().nullish(),
														hierarchy: z.json().nullish(),
													}),
												)
												.nullish(),
										})
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	seat_usage: z
		.looseObject({
			used: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						value: numeric.nullish(),
					}),
				)
				.nullish(),
			required: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						value: numeric.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const permissionSetsListOutput = z.looseObject({
	permission_sets: z
		.array(
			z.looseObject({
				permission_set: z
					.looseObject({
						identifier: z
							.looseObject({
								id: reference.nullish(),
								type: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								allowed_seat_types: z.array(z.string()).nullish(),
								supports_email_less: z.boolean().nullish(),
							})
							.nullish(),
						modified_at: z.string().nullish(),
						permissions: z
							.looseObject({
								manage_role: z.boolean().nullish(),
								billing: z.boolean().nullish(),
								manage_folders: z.boolean().nullish(),
								create_children: z.boolean().nullish(),
								manage_users: z.boolean().nullish(),
								allow_modify_manage_data: z.boolean().nullish(),
								manage_data: z.boolean().nullish(),
								allow_mobile_data_access_sync: z.boolean().nullish(),
								create_template: z.boolean().nullish(),
								manage_response_sets: z.boolean().nullish(),
								share_public_library: z.boolean().nullish(),
								manage_report_preferences: z.boolean().nullish(),
								create_schedules: z.boolean().nullish(),
								manage_schedules: z.boolean().nullish(),
								manage_incidents: z.boolean().nullish(),
								incident_access: z.boolean().nullish(),
								manage_sensors: z.boolean().nullish(),
								view_sensors: z.boolean().nullish(),
								create_heads_up: z.boolean().nullish(),
								manage_assets: z.boolean().nullish(),
								view_assets: z.boolean().nullish(),
								view_training: z.boolean().nullish(),
								manage_tasks: z.boolean().nullish(),
								new_report_experience: z.boolean().nullish(),
								manage_training: z.boolean().nullish(),
								create_training: z.boolean().nullish(),
								manage_permissions: z.boolean().nullish(),
								view_analytics: z.boolean().nullish(),
								create_analytics: z.boolean().nullish(),
								create_site_analytics: z.boolean().nullish(),
								manage_analytics: z.boolean().nullish(),
								settings_assets: z.boolean().nullish(),
								manage_credentials: z.boolean().nullish(),
								create_course: z.boolean().nullish(),
								admin_resources: z.boolean().nullish(),
								manage_training_teams: z.boolean().nullish(),
								manage_companies: z.boolean().nullish(),
								manage_assets_media: z.boolean().nullish(),
								manage_assets_maintenance: z.boolean().nullish(),
								settings_lone_worker: z.boolean().nullish(),
								manage_lone_worker: z.boolean().nullish(),
								access_lone_worker: z.boolean().nullish(),
								access_investigations: z.boolean().nullish(),
								manage_investigations: z.boolean().nullish(),
								manage_heads_up: z.boolean().nullish(),
								configuration_investigations: z.boolean().nullish(),
								view_investigations: z.boolean().nullish(),
								access_osha: z.boolean().nullish(),
								view_inductions: z.boolean().nullish(),
								access_ai_assistant: z.boolean().nullish(),
								manage_fields: z.boolean().nullish(),
								manage_content_library_publish: z.boolean().nullish(),
								admin_manufacturing: z.boolean().nullish(),
								operator_manufacturing: z.boolean().nullish(),
								read_mcp: z.boolean().nullish(),
								write_mcp: z.boolean().nullish(),
								create_inspection: z.boolean().nullish(),
								create_action: z.boolean().nullish(),
								view_companies: z.boolean().nullish(),
								approve_companies: z.boolean().nullish(),
								view_action: z.boolean().nullish(),
								view_construction: z.boolean().nullish(),
								view_content_library: z.boolean().nullish(),
								view_documents: z.boolean().nullish(),
								view_groups: z.boolean().nullish(),
								view_heads_up: z.boolean().nullish(),
								view_inspection: z.boolean().nullish(),
								view_marketplace: z.boolean().nullish(),
								view_qsr: z.boolean().nullish(),
								view_schedules: z.boolean().nullish(),
								view_sign_on: z.boolean().nullish(),
								view_sites: z.boolean().nullish(),
								view_template: z.boolean().nullish(),
								view_users: z.boolean().nullish(),
								manage_labels: z.boolean().nullish(),
								print_labels: z.boolean().nullish(),
								view_contractors: z.boolean().nullish(),
								access_shared_device: z.boolean().nullish(),
								access_paths: z.boolean().nullish(),
								view_paths: z.boolean().nullish(),
								create_paths: z.boolean().nullish(),
								manage_paths: z.boolean().nullish(),
								view_facilities: z.boolean().nullish(),
								create_facilities: z.boolean().nullish(),
								manage_facilities: z.boolean().nullish(),
							})
							.nullish(),
						default_for_seat_types: z.array(z.string()).nullish(),
						permissions_denylist: z
							.looseObject({
								manage_role: z.boolean().nullish(),
								billing: z.boolean().nullish(),
								manage_folders: z.boolean().nullish(),
								create_children: z.boolean().nullish(),
								manage_users: z.boolean().nullish(),
								allow_modify_manage_data: z.boolean().nullish(),
								manage_data: z.boolean().nullish(),
								allow_mobile_data_access_sync: z.boolean().nullish(),
								create_template: z.boolean().nullish(),
								manage_response_sets: z.boolean().nullish(),
								share_public_library: z.boolean().nullish(),
								manage_report_preferences: z.boolean().nullish(),
								create_schedules: z.boolean().nullish(),
								manage_schedules: z.boolean().nullish(),
								manage_incidents: z.boolean().nullish(),
								incident_access: z.boolean().nullish(),
								manage_sensors: z.boolean().nullish(),
								view_sensors: z.boolean().nullish(),
								create_heads_up: z.boolean().nullish(),
								manage_assets: z.boolean().nullish(),
								view_assets: z.boolean().nullish(),
								view_training: z.boolean().nullish(),
								manage_tasks: z.boolean().nullish(),
								new_report_experience: z.boolean().nullish(),
								manage_training: z.boolean().nullish(),
								create_training: z.boolean().nullish(),
								manage_permissions: z.boolean().nullish(),
								view_analytics: z.boolean().nullish(),
								create_analytics: z.boolean().nullish(),
								create_site_analytics: z.boolean().nullish(),
								manage_analytics: z.boolean().nullish(),
								settings_assets: z.boolean().nullish(),
								manage_credentials: z.boolean().nullish(),
								create_course: z.boolean().nullish(),
								admin_resources: z.boolean().nullish(),
								manage_training_teams: z.boolean().nullish(),
								manage_companies: z.boolean().nullish(),
								manage_assets_media: z.boolean().nullish(),
								manage_assets_maintenance: z.boolean().nullish(),
								settings_lone_worker: z.boolean().nullish(),
								manage_lone_worker: z.boolean().nullish(),
								access_lone_worker: z.boolean().nullish(),
								access_investigations: z.boolean().nullish(),
								manage_investigations: z.boolean().nullish(),
								manage_heads_up: z.boolean().nullish(),
								configuration_investigations: z.boolean().nullish(),
								view_investigations: z.boolean().nullish(),
								access_osha: z.boolean().nullish(),
								view_inductions: z.boolean().nullish(),
								access_ai_assistant: z.boolean().nullish(),
								manage_fields: z.boolean().nullish(),
								manage_content_library_publish: z.boolean().nullish(),
								admin_manufacturing: z.boolean().nullish(),
								operator_manufacturing: z.boolean().nullish(),
								read_mcp: z.boolean().nullish(),
								write_mcp: z.boolean().nullish(),
								create_inspection: z.boolean().nullish(),
								create_action: z.boolean().nullish(),
								view_companies: z.boolean().nullish(),
								approve_companies: z.boolean().nullish(),
								view_action: z.boolean().nullish(),
								view_construction: z.boolean().nullish(),
								view_content_library: z.boolean().nullish(),
								view_documents: z.boolean().nullish(),
								view_groups: z.boolean().nullish(),
								view_heads_up: z.boolean().nullish(),
								view_inspection: z.boolean().nullish(),
								view_marketplace: z.boolean().nullish(),
								view_qsr: z.boolean().nullish(),
								view_schedules: z.boolean().nullish(),
								view_sign_on: z.boolean().nullish(),
								view_sites: z.boolean().nullish(),
								view_template: z.boolean().nullish(),
								view_users: z.boolean().nullish(),
								manage_labels: z.boolean().nullish(),
								print_labels: z.boolean().nullish(),
								view_contractors: z.boolean().nullish(),
								access_shared_device: z.boolean().nullish(),
								access_paths: z.boolean().nullish(),
								view_paths: z.boolean().nullish(),
								create_paths: z.boolean().nullish(),
								manage_paths: z.boolean().nullish(),
								view_facilities: z.boolean().nullish(),
								create_facilities: z.boolean().nullish(),
								manage_facilities: z.boolean().nullish(),
							})
							.nullish(),
						supports_email_less: z.boolean().nullish(),
					})
					.nullish(),
				users: z.array(z.string()).nullish(),
				user_count: numeric.nullish(),
			}),
		)
		.nullish(),
	total_results: numeric.nullish(),
});
const permissionSetsAssignOutput = z.null();
const groupsListOutput = z.looseObject({
	groups: z
		.array(
			z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
		)
		.nullish(),
});
const groupsCreateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
});
const groupsListUsersOutput = z.looseObject({
	total: numeric.nullish(),
	offset: numeric.nullish(),
	limit: numeric.nullish(),
	users: z
		.array(
			z.looseObject({
				user_id: reference.nullish(),
				firstname: z.string().nullish(),
				lastname: z.string().nullish(),
				email: z.string().nullish(),
				status: z.string().nullish(),
				seat_type: z.string().nullish(),
			}),
		)
		.nullish(),
});
const groupsAddUserOutput = z.looseObject({
	users: z.array(z.string()).nullish(),
});
const groupsRemoveUserOutput = z.looseObject({ ok: z.boolean().nullish() });
const sitesListOutput = z.looseObject({
	folders: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				org_id: reference.nullish(),
				creator_id: reference.nullish(),
				created_at: z.string().nullish(),
				modified_at: z.string().nullish(),
				meta_label: z.string().nullish(),
				members_count: numeric.nullish(),
				deleted: z.boolean().nullish(),
			}),
		)
		.nullish(),
	next_page_token: z.string().nullish(),
	folders_with_ancestors: z
		.array(
			z.looseObject({
				folder: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						org_id: reference.nullish(),
						creator_id: reference.nullish(),
						created_at: z.string().nullish(),
						modified_at: z.string().nullish(),
						meta_label: z.string().nullish(),
						members_count: numeric.nullish(),
						deleted: z.boolean().nullish(),
					})
					.nullish(),
				ancestors: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							org_id: reference.nullish(),
							creator_id: reference.nullish(),
							created_at: z.string().nullish(),
							modified_at: z.string().nullish(),
							meta_label: z.string().nullish(),
							members_count: numeric.nullish(),
							deleted: z.boolean().nullish(),
						}),
					)
					.nullish(),
				members_count: numeric.nullish(),
				has_children: z.boolean().nullish(),
			}),
		)
		.nullish(),
	folders_enabled: z.boolean().nullish(),
});
const sitesGetOutput = z.looseObject({
	folder: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			org_id: reference.nullish(),
			creator_id: reference.nullish(),
			created_at: z.string().nullish(),
			modified_at: z.string().nullish(),
			meta_label: z.string().nullish(),
			members_count: numeric.nullish(),
			deleted: z.boolean().nullish(),
		})
		.nullish(),
	ancestors: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				org_id: reference.nullish(),
				creator_id: reference.nullish(),
				created_at: z.string().nullish(),
				modified_at: z.string().nullish(),
				meta_label: z.string().nullish(),
				members_count: numeric.nullish(),
				deleted: z.boolean().nullish(),
			}),
		)
		.nullish(),
	all_children_count: numeric.nullish(),
	member_count: numeric.nullish(),
	deleted: z.boolean().nullish(),
});
const sitesListUsersOutput = z.looseObject({
	user_ids: z.array(reference).nullish(),
});
const sitesCreateOutput = z.looseObject({
	folder: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			org_id: reference.nullish(),
			creator_id: reference.nullish(),
			created_at: z.string().nullish(),
			modified_at: z.string().nullish(),
			meta_label: z.string().nullish(),
			members_count: numeric.nullish(),
			deleted: z.boolean().nullish(),
		})
		.nullish(),
});
const sitesRenameOutput = z.looseObject({
	folder: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			org_id: reference.nullish(),
			creator_id: reference.nullish(),
			created_at: z.string().nullish(),
			modified_at: z.string().nullish(),
			meta_label: z.string().nullish(),
			members_count: numeric.nullish(),
			deleted: z.boolean().nullish(),
		})
		.nullish(),
});
const sitesMoveOutput = z.looseObject({ new_parent_id: reference.nullish() });
const sitesSearchOutput = z.looseObject({
	folders: z
		.array(
			z.looseObject({
				folder: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						org_id: reference.nullish(),
						creator_id: reference.nullish(),
						created_at: z.string().nullish(),
						modified_at: z.string().nullish(),
						meta_label: z.string().nullish(),
						members_count: numeric.nullish(),
						deleted: z.boolean().nullish(),
					})
					.nullish(),
				ancestors: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							org_id: reference.nullish(),
							creator_id: reference.nullish(),
							created_at: z.string().nullish(),
							modified_at: z.string().nullish(),
							meta_label: z.string().nullish(),
							members_count: numeric.nullish(),
							deleted: z.boolean().nullish(),
						}),
					)
					.nullish(),
				members_count: numeric.nullish(),
				has_children: z.boolean().nullish(),
			}),
		)
		.nullish(),
	folder_count: numeric.nullish(),
	next_page_token: z.string().nullish(),
	folders_enabled: z.boolean().nullish(),
});
const sitesAddUsersOutput = z.looseObject({
	assignments: z
		.record(
			z.string(),
			z.looseObject({
				users: z.record(z.string(), z.string()).nullish(),
				manager_status: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
});
const sitesRemoveUsersOutput = z.looseObject({
	user_status: z.record(z.string(), z.string()).nullish(),
	manager_status: z.record(z.string(), z.string()).nullish(),
});
const sitesDeleteOutput = z.looseObject({
	folder_ids: z.array(reference).nullish(),
});
const investigationsListOutput = z.looseObject({
	results: z
		.array(
			z.looseObject({
				investigation_id: reference.nullish(),
				created_at: z.string().nullish(),
				modified_at: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				status: z
					.looseObject({
						status_id: reference.nullish(),
						title: z.string().nullish(),
						badge_color: z.string().nullish(),
						title_localised: z
							.looseObject({
								value: z.string().nullish(),
								lang: z.string().nullish(),
								alternatives: z
									.looseObject({
										strings: z.record(z.string(), z.json()).nullish(),
										order: z.array(z.json()).nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				identifier: z
					.looseObject({
						prefix: z.string().nullish(),
						sequence: numeric.nullish(),
						for_display: z.string().nullish(),
					})
					.nullish(),
				creator: z
					.looseObject({
						user_id: reference.nullish(),
						display_name: z.string().nullish(),
						profile_image: z
							.looseObject({
								id: reference.nullish(),
								token: z.string().nullish(),
								filename: z.string().nullish(),
								media_type: z.string().nullish(),
							})
							.nullish(),
						email: z.string().nullish(),
						seat_type: z.string().nullish(),
						status: z.string().nullish(),
						timezone: z.string().nullish(),
					})
					.nullish(),
				owner: z
					.looseObject({
						user_id: reference.nullish(),
						display_name: z.string().nullish(),
						profile_image: z
							.looseObject({
								id: reference.nullish(),
								token: z.string().nullish(),
								filename: z.string().nullish(),
								media_type: z.string().nullish(),
							})
							.nullish(),
						email: z.string().nullish(),
						seat_type: z.string().nullish(),
						status: z.string().nullish(),
						timezone: z.string().nullish(),
					})
					.nullish(),
				link_counts: z
					.looseObject({
						total_actions: numeric.nullish(),
						open_actions: numeric.nullish(),
						closed_actions: numeric.nullish(),
					})
					.nullish(),
				user_actions: z
					.looseObject({
						set_title: z.boolean().nullish(),
						set_description: z.boolean().nullish(),
						set_status: z.boolean().nullish(),
						list_access: z.boolean().nullish(),
						update_access: z.boolean().nullish(),
						change_owner: z.boolean().nullish(),
						list_actions: z.boolean().nullish(),
						count_actions: z.boolean().nullish(),
						link_action: z.boolean().nullish(),
						unlink_action: z.boolean().nullish(),
						list_issues: z.boolean().nullish(),
						count_issues: z.boolean().nullish(),
						link_issue: z.boolean().nullish(),
						unlink_issue: z.boolean().nullish(),
						list_media: z.boolean().nullish(),
						count_media: z.boolean().nullish(),
						add_media: z.boolean().nullish(),
						remove_media: z.boolean().nullish(),
						list_inspections: z.boolean().nullish(),
						count_inspections: z.boolean().nullish(),
						link_inspection: z.boolean().nullish(),
						unlink_inspection: z.boolean().nullish(),
						generate_pdf_report: z.boolean().nullish(),
						can_delete: z.boolean().nullish(),
						edit_field: z.boolean().nullish(),
						delete_field: z.boolean().nullish(),
					})
					.nullish(),
				modified_by: z
					.looseObject({
						user_id: reference.nullish(),
						display_name: z.string().nullish(),
						profile_image: z
							.looseObject({
								id: reference.nullish(),
								token: z.string().nullish(),
								filename: z.string().nullish(),
								media_type: z.string().nullish(),
							})
							.nullish(),
						email: z.string().nullish(),
						seat_type: z.string().nullish(),
						status: z.string().nullish(),
						timezone: z.string().nullish(),
					})
					.nullish(),
				user_flags: z
					.looseObject({
						read_only: z.boolean().nullish(),
						is_owner: z.boolean().nullish(),
					})
					.nullish(),
				category: z
					.looseObject({
						category_id: reference.nullish(),
						title: z.string().nullish(),
						description: z.string().nullish(),
					})
					.nullish(),
				detail_fields: z
					.array(
						z.looseObject({
							field_id: reference.nullish(),
							title: z.string().nullish(),
							data_type: z.string().nullish(),
							single_select: z
								.looseObject({
									selected: z.string().nullish(),
									options: z.array(z.string()).nullish(),
								})
								.nullish(),
							multi_select: z
								.looseObject({
									selected: z.array(z.string()).nullish(),
									options: z.array(z.string()).nullish(),
								})
								.nullish(),
							date_time: z
								.looseObject({ datetime: z.string().nullish() })
								.nullish(),
							site: z
								.looseObject({
									uuid: reference.nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							multi_site: z
								.looseObject({
									uuid: z.array(reference).nullish(),
									names: z.record(z.string(), z.string()).nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				category_title_at_creation: z.string().nullish(),
			}),
		)
		.nullish(),
	next_page_token: z.string().nullish(),
});
const investigationsGetOutput = z.looseObject({
	investigation: z
		.looseObject({
			investigation_id: reference.nullish(),
			created_at: z.string().nullish(),
			modified_at: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status: z
				.looseObject({
					status_id: reference.nullish(),
					title: z.string().nullish(),
					badge_color: z.string().nullish(),
					title_localised: z
						.looseObject({
							value: z.string().nullish(),
							lang: z.string().nullish(),
							alternatives: z
								.looseObject({
									strings: z.record(z.string(), z.json()).nullish(),
									order: z.array(z.json()).nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			identifier: z
				.looseObject({
					prefix: z.string().nullish(),
					sequence: numeric.nullish(),
					for_display: z.string().nullish(),
				})
				.nullish(),
			creator: z
				.looseObject({
					user_id: reference.nullish(),
					display_name: z.string().nullish(),
					profile_image: z
						.looseObject({
							id: reference.nullish(),
							token: z.string().nullish(),
							filename: z.string().nullish(),
							media_type: z.string().nullish(),
						})
						.nullish(),
					email: z.string().nullish(),
					seat_type: z.string().nullish(),
					status: z.string().nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			owner: z
				.looseObject({
					user_id: reference.nullish(),
					display_name: z.string().nullish(),
					profile_image: z
						.looseObject({
							id: reference.nullish(),
							token: z.string().nullish(),
							filename: z.string().nullish(),
							media_type: z.string().nullish(),
						})
						.nullish(),
					email: z.string().nullish(),
					seat_type: z.string().nullish(),
					status: z.string().nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			fields: z
				.array(
					z.looseObject({
						field_id: reference.nullish(),
						title: z.string().nullish(),
						text: z.looseObject({ text: z.string().nullish() }).nullish(),
					}),
				)
				.nullish(),
			link_counts: z
				.looseObject({
					total_actions: numeric.nullish(),
					open_actions: numeric.nullish(),
					closed_actions: numeric.nullish(),
				})
				.nullish(),
			category: z
				.looseObject({
					category_id: reference.nullish(),
					title: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
			detail_fields: z
				.array(
					z.looseObject({
						field_id: reference.nullish(),
						title: z.string().nullish(),
						data_type: z.string().nullish(),
						single_select: z
							.looseObject({
								selected: z.string().nullish(),
								options: z.array(z.string()).nullish(),
							})
							.nullish(),
						multi_select: z
							.looseObject({
								selected: z.array(z.string()).nullish(),
								options: z.array(z.string()).nullish(),
							})
							.nullish(),
						date_time: z
							.looseObject({ datetime: z.string().nullish() })
							.nullish(),
						site: z
							.looseObject({
								uuid: reference.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						multi_site: z
							.looseObject({
								uuid: z.array(reference).nullish(),
								names: z.record(z.string(), z.string()).nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	actions: z
		.looseObject({
			set_title: z.boolean().nullish(),
			set_description: z.boolean().nullish(),
			set_status: z.boolean().nullish(),
			list_access: z.boolean().nullish(),
			update_access: z.boolean().nullish(),
			change_owner: z.boolean().nullish(),
			list_actions: z.boolean().nullish(),
			count_actions: z.boolean().nullish(),
			link_action: z.boolean().nullish(),
			unlink_action: z.boolean().nullish(),
			list_issues: z.boolean().nullish(),
			count_issues: z.boolean().nullish(),
			link_issue: z.boolean().nullish(),
			unlink_issue: z.boolean().nullish(),
			list_media: z.boolean().nullish(),
			count_media: z.boolean().nullish(),
			add_media: z.boolean().nullish(),
			remove_media: z.boolean().nullish(),
			list_inspections: z.boolean().nullish(),
			count_inspections: z.boolean().nullish(),
			link_inspection: z.boolean().nullish(),
			unlink_inspection: z.boolean().nullish(),
			generate_pdf_report: z.boolean().nullish(),
			can_delete: z.boolean().nullish(),
			edit_field: z.boolean().nullish(),
			delete_field: z.boolean().nullish(),
		})
		.nullish(),
	flags: z
		.looseObject({
			read_only: z.boolean().nullish(),
			is_owner: z.boolean().nullish(),
		})
		.nullish(),
});
const investigationsListActionsOutput = z.looseObject({
	actions: z
		.array(
			z.looseObject({
				linked_at: z.string().nullish(),
				action: z
					.looseObject({
						task: z
							.looseObject({
								task_id: reference.nullish(),
								creator: z
									.looseObject({
										user_id: z.json().nullish(),
										firstname: z.json().nullish(),
										lastname: z.json().nullish(),
									})
									.nullish(),
								title: z.string().nullish(),
								description: z.string().nullish(),
								created_at: z.string().nullish(),
								due_at: z.string().nullish(),
								priority_id: reference.nullish(),
								status_id: reference.nullish(),
								collaborators: z
									.array(
										z.looseObject({
											collaborator_id: z.json().nullish(),
											collaborator_type: z.json().nullish(),
											assigned_role: z.json().nullish(),
											user: z.json().nullish(),
											group: z.json().nullish(),
											external_user: z.json().nullish(),
											contributor: z.json().nullish(),
										}),
									)
									.nullish(),
								template_id: reference.nullish(),
								inspection: z
									.looseObject({
										inspection_id: z.json().nullish(),
										inspection_name: z.json().nullish(),
									})
									.nullish(),
								inspection_item: z
									.looseObject({
										inspection_item_id: z.json().nullish(),
										inspection_item_name: z.json().nullish(),
										inspection_item_type: z.json().nullish(),
										inspection_item_response_values: z
											.array(z.json())
											.nullish(),
									})
									.nullish(),
								site: z
									.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										region: z.json().nullish(),
										area: z.json().nullish(),
									})
									.nullish(),
								modified_at: z.string().nullish(),
								references: z
									.array(
										z.looseObject({
											type: z.json().nullish(),
											id: z.json().nullish(),
											inspection_context: z
												.looseObject({
													inspection_id: z.json().nullish(),
													inspection_name: z.json().nullish(),
													inspection_item_id: z.json().nullish(),
													inspection_item_name: z.json().nullish(),
													inspection_item_type: z.json().nullish(),
													inspection_item_path: z.json().nullish(),
													inspection_item_attachments: z.json().nullish(),
													list_answer: z.json().nullish(),
													text_answer: z.json().nullish(),
													checkbox_answer: z.json().nullish(),
													media_answer: z.json().nullish(),
													signature_answer: z.json().nullish(),
													drawing_answer: z.json().nullish(),
													slider_answer: z.json().nullish(),
													datetime_answer: z.json().nullish(),
													address_answer: z.json().nullish(),
													switch_answer: z.json().nullish(),
													temperature_answer: z.json().nullish(),
													inspection_deleted: z.json().nullish(),
													is_complete: z.json().nullish(),
													is_access_denied: z.json().nullish(),
													completed_at: z.json().nullish(),
												})
												.nullish(),
											sensor_alert_context: z
												.looseObject({
													sensor_alert_id: z.json().nullish(),
													level: z.json().nullish(),
													created_at: z.json().nullish(),
													detected_at: z.json().nullish(),
													sensor_id: z.json().nullish(),
													site_name: z.json().nullish(),
													metric_type: z.json().nullish(),
													sensor_name: z.json().nullish(),
													reading_type: z.json().nullish(),
													reading_name: z.json().nullish(),
												})
												.nullish(),
											sensor_context: z.json().nullish(),
											incident_context: z
												.looseObject({
													title: z.json().nullish(),
													description: z.json().nullish(),
													creator: z.json().nullish(),
													status_id: z.json().nullish(),
													category_id: z.json().nullish(),
													due_at: z.json().nullish(),
													priority_id: z.json().nullish(),
													unique_id: z.json().nullish(),
													collaborators: z.json().nullish(),
												})
												.nullish(),
											action_context: z
												.looseObject({
													title: z.json().nullish(),
													description: z.json().nullish(),
													creator: z.json().nullish(),
													status: z.json().nullish(),
													due_at: z.json().nullish(),
													priority_id: z.json().nullish(),
													unique_id: z.json().nullish(),
													collaborators: z.json().nullish(),
													inspection: z.json().nullish(),
													type: z.json().nullish(),
												})
												.nullish(),
											linked_inspection_context: z
												.looseObject({
													inspection_id: z.json().nullish(),
													template_id: z.json().nullish(),
													inspection_name: z.json().nullish(),
													is_complete: z.json().nullish(),
													is_access_denied: z.json().nullish(),
													is_deleted: z.json().nullish(),
													created_at: z.json().nullish(),
													completed_at: z.json().nullish(),
													template_name: z.json().nullish(),
												})
												.nullish(),
											asset_maintenance_plan_context: z
												.looseObject({
													maintenance_plan: z.json().nullish(),
													maintenance_program: z.json().nullish(),
												})
												.nullish(),
										}),
									)
									.nullish(),
								completed_at: z.string().nullish(),
								template_name: z.string().nullish(),
								status: z
									.looseObject({
										status_id: z.json().nullish(),
										key: z.json().nullish(),
										label: z.json().nullish(),
										display_order: z.json().nullish(),
									})
									.nullish(),
								asset_id: reference.nullish(),
								asset: z
									.looseObject({
										id: z.json().nullish(),
										code: z.json().nullish(),
										type_id: z.json().nullish(),
									})
									.nullish(),
								action_label: z
									.array(
										z.looseObject({
											label_id: z.json().nullish(),
											label_name: z.json().nullish(),
										}),
									)
									.nullish(),
								unique_id: reference.nullish(),
								type: z.string().nullish(),
								occurred_at: z.string().nullish(),
								task_templates: z
									.array(
										z.looseObject({
											template_id: z.json().nullish(),
											name: z.json().nullish(),
											is_deleted: z.json().nullish(),
											is_archived: z.json().nullish(),
											is_access_denied: z.json().nullish(),
											owner_id: z.json().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						custom_field_and_values: z
							.array(
								z.looseObject({
									field: z
										.looseObject({
											id: reference.nullish(),
											name: z.string().nullish(),
											description: z.string().nullish(),
											field_category: z.json().nullish(),
											value_type: z.json().nullish(),
											domain: z.json().nullish(),
											field_state: z.json().nullish(),
											select_options: z
												.array(
													z.looseObject({
														id: z.json().nullish(),
														label: z.json().nullish(),
														order: z.json().nullish(),
													}),
												)
												.nullish(),
											created_by: z.string().nullish(),
										})
										.nullish(),
									field_value: z
										.looseObject({
											field_id: reference.nullish(),
											string_value: z.string().nullish(),
											money_value: z
												.looseObject({
													currency_code: z.json().nullish(),
													units: z.json().nullish(),
													nanos: z.json().nullish(),
												})
												.nullish(),
											timestamp_value: z.string().nullish(),
											integer_value: z.string().nullish(),
											address_location_value: z
												.looseObject({
													name: z.json().nullish(),
													thoroughfare: z.json().nullish(),
													sub_thoroughfare: z.json().nullish(),
													locality: z.json().nullish(),
													sub_locality: z.json().nullish(),
													administrative_area: z.json().nullish(),
													sub_administrative_area: z.json().nullish(),
													postal_code: z.json().nullish(),
													country: z.json().nullish(),
													iso_country_code: z.json().nullish(),
													geo_position: z.json().nullish(),
												})
												.nullish(),
											contact_details_value: z
												.looseObject({
													name: z.json().nullish(),
													phone: z.json().nullish(),
													email: z.json().nullish(),
												})
												.nullish(),
											multi_select_value: z
												.looseObject({
													option_ids: z.json().nullish(),
													has_value: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
						type: z
							.looseObject({
								type: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				is_access_denied: z.boolean().nullish(),
				is_deleted: z.boolean().nullish(),
				originates_from: z
					.looseObject({
						linked_at: z.string().nullish(),
						action: z
							.looseObject({
								linked_at: z.string().nullish(),
								action: z
									.looseObject({
										task: z.json().nullish(),
										custom_field_and_values: z.array(z.json()).nullish(),
										type: z.json().nullish(),
									})
									.nullish(),
								is_access_denied: z.boolean().nullish(),
								is_deleted: z.boolean().nullish(),
								originates_from: z
									.looseObject({
										linked_at: z.json().nullish(),
										action: z.json().nullish(),
										issue: z.json().nullish(),
										inspection: z.json().nullish(),
										media: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						issue: z
							.looseObject({
								linked_at: z.string().nullish(),
								issue: z
									.looseObject({
										task: z.json().nullish(),
										category_id: z.json().nullish(),
										category: z.json().nullish(),
										media: z.array(z.json()).nullish(),
										location: z.json().nullish(),
										inspections: z.array(z.json()).nullish(),
										items: z.array(z.json()).nullish(),
										question_answers: z.array(z.json()).nullish(),
										ai_generated: z.json().nullish(),
										ai_marking: z.json().nullish(),
									})
									.nullish(),
								is_access_denied: z.boolean().nullish(),
								is_deleted: z.boolean().nullish(),
								originates_from: z
									.looseObject({
										linked_at: z.json().nullish(),
										action: z.json().nullish(),
										issue: z.json().nullish(),
										inspection: z.json().nullish(),
										media: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						inspection: z
							.looseObject({
								linked_at: z.string().nullish(),
								inspection: z
									.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										completed: z.json().nullish(),
										archived: z.json().nullish(),
										score_percentage: z.json().nullish(),
										score: z.json().nullish(),
										total_score: z.json().nullish(),
										duration: z.json().nullish(),
										document_number: z.json().nullish(),
										date_started: z.json().nullish(),
										date_modified: z.json().nullish(),
										date_completed: z.json().nullish(),
										date_conducted: z.json().nullish(),
										revision_key: z.json().nullish(),
										metadata_image: z.json().nullish(),
										template: z.json().nullish(),
										location: z.json().nullish(),
										author: z.json().nullish(),
										owner: z.json().nullish(),
										access_level: z.json().nullish(),
										inspection_approval_state: z.json().nullish(),
										date_approved: z.json().nullish(),
										last_approver: z.json().nullish(),
									})
									.nullish(),
								is_access_denied: z.boolean().nullish(),
								is_deleted: z.boolean().nullish(),
								originates_from: z
									.looseObject({
										linked_at: z.json().nullish(),
										action: z.json().nullish(),
										issue: z.json().nullish(),
										inspection: z.json().nullish(),
										media: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						media: z
							.looseObject({
								uploaded_by: z
									.looseObject({
										user_id: z.json().nullish(),
										display_name: z.json().nullish(),
										profile_image: z.json().nullish(),
										email: z.json().nullish(),
										seat_type: z.json().nullish(),
										status: z.json().nullish(),
										timezone: z.json().nullish(),
									})
									.nullish(),
								uploaded_at: z.string().nullish(),
								originates_from: z
									.looseObject({
										linked_at: z.json().nullish(),
										action: z.json().nullish(),
										issue: z.json().nullish(),
										inspection: z.json().nullish(),
										media: z.json().nullish(),
									})
									.nullish(),
								file: z
									.looseObject({
										id: z.json().nullish(),
										token: z.json().nullish(),
										filename: z.json().nullish(),
										media_type: z.json().nullish(),
									})
									.nullish(),
								is_access_denied: z.boolean().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	next_page_token: z.string().nullish(),
});
const investigationsListIssuesOutput = z.looseObject({
	issues: z
		.array(
			z.looseObject({
				linked_at: z.string().nullish(),
				issue: z
					.looseObject({
						task: z
							.looseObject({
								task_id: reference.nullish(),
								creator: z
									.looseObject({
										user_id: z.json().nullish(),
										firstname: z.json().nullish(),
										lastname: z.json().nullish(),
									})
									.nullish(),
								title: z.string().nullish(),
								description: z.string().nullish(),
								created_at: z.string().nullish(),
								due_at: z.string().nullish(),
								priority_id: reference.nullish(),
								status_id: reference.nullish(),
								collaborators: z
									.array(
										z.looseObject({
											collaborator_id: z.json().nullish(),
											collaborator_type: z.json().nullish(),
											assigned_role: z.json().nullish(),
											user: z.json().nullish(),
											group: z.json().nullish(),
											external_user: z.json().nullish(),
											contributor: z.json().nullish(),
										}),
									)
									.nullish(),
								template_id: reference.nullish(),
								inspection: z
									.looseObject({
										inspection_id: z.json().nullish(),
										inspection_name: z.json().nullish(),
									})
									.nullish(),
								inspection_item: z
									.looseObject({
										inspection_item_id: z.json().nullish(),
										inspection_item_name: z.json().nullish(),
										inspection_item_type: z.json().nullish(),
										inspection_item_response_values: z
											.array(z.json())
											.nullish(),
									})
									.nullish(),
								site: z
									.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										region: z.json().nullish(),
										area: z.json().nullish(),
									})
									.nullish(),
								modified_at: z.string().nullish(),
								references: z
									.array(
										z.looseObject({
											type: z.json().nullish(),
											id: z.json().nullish(),
											inspection_context: z
												.looseObject({
													inspection_id: z.json().nullish(),
													inspection_name: z.json().nullish(),
													inspection_item_id: z.json().nullish(),
													inspection_item_name: z.json().nullish(),
													inspection_item_type: z.json().nullish(),
													inspection_item_path: z.json().nullish(),
													inspection_item_attachments: z.json().nullish(),
													list_answer: z.json().nullish(),
													text_answer: z.json().nullish(),
													checkbox_answer: z.json().nullish(),
													media_answer: z.json().nullish(),
													signature_answer: z.json().nullish(),
													drawing_answer: z.json().nullish(),
													slider_answer: z.json().nullish(),
													datetime_answer: z.json().nullish(),
													address_answer: z.json().nullish(),
													switch_answer: z.json().nullish(),
													temperature_answer: z.json().nullish(),
													inspection_deleted: z.json().nullish(),
													is_complete: z.json().nullish(),
													is_access_denied: z.json().nullish(),
													completed_at: z.json().nullish(),
												})
												.nullish(),
											sensor_alert_context: z
												.looseObject({
													sensor_alert_id: z.json().nullish(),
													level: z.json().nullish(),
													created_at: z.json().nullish(),
													detected_at: z.json().nullish(),
													sensor_id: z.json().nullish(),
													site_name: z.json().nullish(),
													metric_type: z.json().nullish(),
													sensor_name: z.json().nullish(),
													reading_type: z.json().nullish(),
													reading_name: z.json().nullish(),
												})
												.nullish(),
											sensor_context: z.json().nullish(),
											incident_context: z
												.looseObject({
													title: z.json().nullish(),
													description: z.json().nullish(),
													creator: z.json().nullish(),
													status_id: z.json().nullish(),
													category_id: z.json().nullish(),
													due_at: z.json().nullish(),
													priority_id: z.json().nullish(),
													unique_id: z.json().nullish(),
													collaborators: z.json().nullish(),
												})
												.nullish(),
											action_context: z
												.looseObject({
													title: z.json().nullish(),
													description: z.json().nullish(),
													creator: z.json().nullish(),
													status: z.json().nullish(),
													due_at: z.json().nullish(),
													priority_id: z.json().nullish(),
													unique_id: z.json().nullish(),
													collaborators: z.json().nullish(),
													inspection: z.json().nullish(),
													type: z.json().nullish(),
												})
												.nullish(),
											linked_inspection_context: z
												.looseObject({
													inspection_id: z.json().nullish(),
													template_id: z.json().nullish(),
													inspection_name: z.json().nullish(),
													is_complete: z.json().nullish(),
													is_access_denied: z.json().nullish(),
													is_deleted: z.json().nullish(),
													created_at: z.json().nullish(),
													completed_at: z.json().nullish(),
													template_name: z.json().nullish(),
												})
												.nullish(),
											asset_maintenance_plan_context: z
												.looseObject({
													maintenance_plan: z.json().nullish(),
													maintenance_program: z.json().nullish(),
												})
												.nullish(),
										}),
									)
									.nullish(),
								completed_at: z.string().nullish(),
								template_name: z.string().nullish(),
								status: z
									.looseObject({
										status_id: z.json().nullish(),
										key: z.json().nullish(),
										label: z.json().nullish(),
										display_order: z.json().nullish(),
									})
									.nullish(),
								asset_id: reference.nullish(),
								asset: z
									.looseObject({
										id: z.json().nullish(),
										code: z.json().nullish(),
										type_id: z.json().nullish(),
									})
									.nullish(),
								action_label: z
									.array(
										z.looseObject({
											label_id: z.json().nullish(),
											label_name: z.json().nullish(),
										}),
									)
									.nullish(),
								unique_id: reference.nullish(),
								type: z.string().nullish(),
								occurred_at: z.string().nullish(),
								task_templates: z
									.array(
										z.looseObject({
											template_id: z.json().nullish(),
											name: z.json().nullish(),
											is_deleted: z.json().nullish(),
											is_archived: z.json().nullish(),
											is_access_denied: z.json().nullish(),
											owner_id: z.json().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						category_id: reference.nullish(),
						category: z
							.looseObject({
								id: reference.nullish(),
								key: z.string().nullish(),
								label: z.string().nullish(),
								description: z.string().nullish(),
								display_order: numeric.nullish(),
								is_visible: z.boolean().nullish(),
								use_category_access_whitelist: z.boolean().nullish(),
								items: z
									.array(
										z.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											is_mandatory: z.json().nullish(),
											type: z.json().nullish(),
											question_data: z
												.looseObject({
													id: z.json().nullish(),
													text: z.json().nullish(),
													type: z.json().nullish(),
													is_mandatory: z.json().nullish(),
													multiple_choice_options: z.json().nullish(),
												})
												.nullish(),
											is_disabled: z.json().nullish(),
										}),
									)
									.nullish(),
								notification_detail: z.string().nullish(),
								linked_template_ids: z.array(reference).nullish(),
								visibility_summary: z
									.looseObject({
										users: z.json().nullish(),
										groups: z.json().nullish(),
										sites: z.json().nullish(),
									})
									.nullish(),
								user_access_as_reporter: z.string().nullish(),
								allow_anonymous_creator: z.boolean().nullish(),
							})
							.nullish(),
						media: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									token: z.string().nullish(),
									filename: z.string().nullish(),
									media_type: z.string().nullish(),
								}),
							)
							.nullish(),
						location: z
							.looseObject({
								name: z.string().nullish(),
								thoroughfare: z.string().nullish(),
								sub_thoroughfare: z.string().nullish(),
								locality: z.string().nullish(),
								sub_locality: z.string().nullish(),
								administrative_area: z.string().nullish(),
								sub_administrative_area: z.string().nullish(),
								postal_code: z.string().nullish(),
								country: z.string().nullish(),
								iso_country_code: z.string().nullish(),
								geo_position: z
									.looseObject({
										longitude: z.json().nullish(),
										latitude: z.json().nullish(),
										accuracy: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						inspections: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									created_at: z.string().nullish(),
									status: z.string().nullish(),
									title: z.string().nullish(),
									template_title: z.string().nullish(),
								}),
							)
							.nullish(),
						items: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									name: z.string().nullish(),
									is_mandatory: z.boolean().nullish(),
									type: z.string().nullish(),
									question_data: z
										.looseObject({
											id: reference.nullish(),
											text: z.string().nullish(),
											type: z.json().nullish(),
											is_mandatory: z.boolean().nullish(),
											multiple_choice_options: z
												.looseObject({ options: z.array(z.json()).nullish() })
												.nullish(),
										})
										.nullish(),
									is_disabled: z.boolean().nullish(),
								}),
							)
							.nullish(),
						question_answers: z
							.array(
								z.looseObject({
									question_id: reference.nullish(),
									answer_set: z
										.array(
											z.looseObject({
												answer_text: z.json().nullish(),
												answer_multiple_choice_option: z.json().nullish(),
												answer_id: z.json().nullish(),
												answered_at: z.json().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
						ai_generated: z.boolean().nullish(),
						ai_marking: z
							.looseObject({
								ai_edited: z.boolean().nullish(),
								human_edited: z.boolean().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				is_access_denied: z.boolean().nullish(),
				is_deleted: z.boolean().nullish(),
				originates_from: z
					.looseObject({
						linked_at: z.string().nullish(),
						action: z
							.looseObject({
								linked_at: z.string().nullish(),
								action: z
									.looseObject({
										task: z.json().nullish(),
										custom_field_and_values: z.array(z.json()).nullish(),
										type: z.json().nullish(),
									})
									.nullish(),
								is_access_denied: z.boolean().nullish(),
								is_deleted: z.boolean().nullish(),
								originates_from: z
									.looseObject({
										linked_at: z.json().nullish(),
										action: z.json().nullish(),
										issue: z.json().nullish(),
										inspection: z.json().nullish(),
										media: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						issue: z
							.looseObject({
								linked_at: z.string().nullish(),
								issue: z
									.looseObject({
										task: z.json().nullish(),
										category_id: z.json().nullish(),
										category: z.json().nullish(),
										media: z.array(z.json()).nullish(),
										location: z.json().nullish(),
										inspections: z.array(z.json()).nullish(),
										items: z.array(z.json()).nullish(),
										question_answers: z.array(z.json()).nullish(),
										ai_generated: z.json().nullish(),
										ai_marking: z.json().nullish(),
									})
									.nullish(),
								is_access_denied: z.boolean().nullish(),
								is_deleted: z.boolean().nullish(),
								originates_from: z
									.looseObject({
										linked_at: z.json().nullish(),
										action: z.json().nullish(),
										issue: z.json().nullish(),
										inspection: z.json().nullish(),
										media: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						inspection: z
							.looseObject({
								linked_at: z.string().nullish(),
								inspection: z
									.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										completed: z.json().nullish(),
										archived: z.json().nullish(),
										score_percentage: z.json().nullish(),
										score: z.json().nullish(),
										total_score: z.json().nullish(),
										duration: z.json().nullish(),
										document_number: z.json().nullish(),
										date_started: z.json().nullish(),
										date_modified: z.json().nullish(),
										date_completed: z.json().nullish(),
										date_conducted: z.json().nullish(),
										revision_key: z.json().nullish(),
										metadata_image: z.json().nullish(),
										template: z.json().nullish(),
										location: z.json().nullish(),
										author: z.json().nullish(),
										owner: z.json().nullish(),
										access_level: z.json().nullish(),
										inspection_approval_state: z.json().nullish(),
										date_approved: z.json().nullish(),
										last_approver: z.json().nullish(),
									})
									.nullish(),
								is_access_denied: z.boolean().nullish(),
								is_deleted: z.boolean().nullish(),
								originates_from: z
									.looseObject({
										linked_at: z.json().nullish(),
										action: z.json().nullish(),
										issue: z.json().nullish(),
										inspection: z.json().nullish(),
										media: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						media: z
							.looseObject({
								uploaded_by: z
									.looseObject({
										user_id: z.json().nullish(),
										display_name: z.json().nullish(),
										profile_image: z.json().nullish(),
										email: z.json().nullish(),
										seat_type: z.json().nullish(),
										status: z.json().nullish(),
										timezone: z.json().nullish(),
									})
									.nullish(),
								uploaded_at: z.string().nullish(),
								originates_from: z
									.looseObject({
										linked_at: z.json().nullish(),
										action: z.json().nullish(),
										issue: z.json().nullish(),
										inspection: z.json().nullish(),
										media: z.json().nullish(),
									})
									.nullish(),
								file: z
									.looseObject({
										id: z.json().nullish(),
										token: z.json().nullish(),
										filename: z.json().nullish(),
										media_type: z.json().nullish(),
									})
									.nullish(),
								is_access_denied: z.boolean().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	next_page_token: z.string().nullish(),
});
const investigationsListCategoriesOutput = z.looseObject({
	results: z
		.array(
			z.looseObject({
				category_id: reference.nullish(),
				created_at: z.string().nullish(),
				modified_at: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				total_investigation_count: numeric.nullish(),
			}),
		)
		.nullish(),
});
const investigationsCreateOutput = z.looseObject({
	result: z
		.looseObject({
			investigation_id: reference.nullish(),
			created_at: z.string().nullish(),
			modified_at: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status: z
				.looseObject({
					status_id: reference.nullish(),
					title: z.string().nullish(),
					badge_color: z.string().nullish(),
					title_localised: z
						.looseObject({
							value: z.string().nullish(),
							lang: z.string().nullish(),
							alternatives: z
								.looseObject({
									strings: z.record(z.string(), z.json()).nullish(),
									order: z.array(z.json()).nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			identifier: z
				.looseObject({
					prefix: z.string().nullish(),
					sequence: numeric.nullish(),
					for_display: z.string().nullish(),
				})
				.nullish(),
			creator: z
				.looseObject({
					user_id: reference.nullish(),
					display_name: z.string().nullish(),
					profile_image: z
						.looseObject({
							id: reference.nullish(),
							token: z.string().nullish(),
							filename: z.string().nullish(),
							media_type: z.string().nullish(),
						})
						.nullish(),
					email: z.string().nullish(),
					seat_type: z.string().nullish(),
					status: z.string().nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			owner: z
				.looseObject({
					user_id: reference.nullish(),
					display_name: z.string().nullish(),
					profile_image: z
						.looseObject({
							id: reference.nullish(),
							token: z.string().nullish(),
							filename: z.string().nullish(),
							media_type: z.string().nullish(),
						})
						.nullish(),
					email: z.string().nullish(),
					seat_type: z.string().nullish(),
					status: z.string().nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			fields: z
				.array(
					z.looseObject({
						field_id: reference.nullish(),
						title: z.string().nullish(),
						text: z.looseObject({ text: z.string().nullish() }).nullish(),
					}),
				)
				.nullish(),
			link_counts: z
				.looseObject({
					total_actions: numeric.nullish(),
					open_actions: numeric.nullish(),
					closed_actions: numeric.nullish(),
				})
				.nullish(),
			category: z
				.looseObject({
					category_id: reference.nullish(),
					title: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
			detail_fields: z
				.array(
					z.looseObject({
						field_id: reference.nullish(),
						title: z.string().nullish(),
						data_type: z.string().nullish(),
						single_select: z
							.looseObject({
								selected: z.string().nullish(),
								options: z.array(z.string()).nullish(),
							})
							.nullish(),
						multi_select: z
							.looseObject({
								selected: z.array(z.string()).nullish(),
								options: z.array(z.string()).nullish(),
							})
							.nullish(),
						date_time: z
							.looseObject({ datetime: z.string().nullish() })
							.nullish(),
						site: z
							.looseObject({
								uuid: reference.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						multi_site: z
							.looseObject({
								uuid: z.array(reference).nullish(),
								names: z.record(z.string(), z.string()).nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const investigationsDeleteOutput = z.null();
const companiesListOutput = z.looseObject({
	contractor_company_list: z
		.array(
			z.looseObject({
				company_id: reference.nullish(),
				attributes: z
					.looseObject({
						name: z.string().nullish(),
						contact_details: z
							.looseObject({
								email: z.string().nullish(),
								phone_number: z.string().nullish(),
								address: z
									.looseObject({
										sub_premise: z.json().nullish(),
										street_number: z.json().nullish(),
										street: z.json().nullish(),
										city: z.json().nullish(),
										administrative_area_level_2: z.json().nullish(),
										administrative_area_level_1: z.json().nullish(),
										postal_code: z.json().nullish(),
										country_code: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						image: z
							.looseObject({
								id: reference.nullish(),
								token: z.string().nullish(),
								filename: z.string().nullish(),
								media_type: z.string().nullish(),
							})
							.nullish(),
						external_reference_id: reference.nullish(),
						status: z.string().nullish(),
						compliance_statistics: z
							.looseObject({
								expired_document_count: numeric.nullish(),
								expiring_soon_document_count: numeric.nullish(),
								pending_approval_document_count: numeric.nullish(),
							})
							.nullish(),
						user_credential_compliance_statistics: z
							.looseObject({
								expired_user_credential_count: numeric.nullish(),
								expiring_soon_user_credential_count: numeric.nullish(),
								pending_approval_user_credential_count: numeric.nullish(),
								total_user_credential_count: numeric.nullish(),
							})
							.nullish(),
						notes: z.string().nullish(),
						site_ids: z.array(reference).nullish(),
						linked_sites: z
							.array(
								z.looseObject({
									site_id: reference.nullish(),
									site_name: z.string().nullish(),
								}),
							)
							.nullish(),
						outstanding_document_request_count: numeric.nullish(),
					})
					.nullish(),
				metadata: z
					.looseObject({
						created_by_user: z
							.looseObject({
								id: reference.nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
							})
							.nullish(),
						created_at: z.string().nullish(),
						last_modified_by_user: z
							.looseObject({
								id: reference.nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
							})
							.nullish(),
						last_modified: z.string().nullish(),
						created_by_user_doc: z
							.looseObject({
								id: reference.nullish(),
								email: z.string().nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								timezone: z.string().nullish(),
								profile_picture: z.string().nullish(),
								status: z.string().nullish(),
								external_mappings: z
									.looseObject({ edapp_id: z.json().nullish() })
									.nullish(),
								seat_type: z.string().nullish(),
								profile_image: z
									.looseObject({
										id: z.json().nullish(),
										token: z.json().nullish(),
										filename: z.json().nullish(),
										media_type: z.json().nullish(),
									})
									.nullish(),
								last_seen: z.string().nullish(),
								email_confirmed: z.boolean().nullish(),
								created_at: z.string().nullish(),
								language: z.string().nullish(),
								phone_number: z.string().nullish(),
							})
							.nullish(),
						last_modified_by_user_doc: z
							.looseObject({
								id: reference.nullish(),
								email: z.string().nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								timezone: z.string().nullish(),
								profile_picture: z.string().nullish(),
								status: z.string().nullish(),
								external_mappings: z
									.looseObject({ edapp_id: z.json().nullish() })
									.nullish(),
								seat_type: z.string().nullish(),
								profile_image: z
									.looseObject({
										id: z.json().nullish(),
										token: z.json().nullish(),
										filename: z.json().nullish(),
										media_type: z.json().nullish(),
									})
									.nullish(),
								last_seen: z.string().nullish(),
								email_confirmed: z.boolean().nullish(),
								created_at: z.string().nullish(),
								language: z.string().nullish(),
								phone_number: z.string().nullish(),
							})
							.nullish(),
						notes_updated_by: z.string().nullish(),
						notes_updated_at: z.string().nullish(),
					})
					.nullish(),
				company_type: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						type_category: z.string().nullish(),
						domain: z.string().nullish(),
						stats: z
							.looseObject({ mapping_count: numeric.nullish() })
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	next_page_token: z.string().nullish(),
	total_count: numeric.nullish(),
	total_count_needs_attention: numeric.nullish(),
});
const companiesGetOutput = z.looseObject({
	contractor_company: z
		.looseObject({
			company_id: reference.nullish(),
			attributes: z
				.looseObject({
					name: z.string().nullish(),
					contact_details: z
						.looseObject({
							email: z.string().nullish(),
							phone_number: z.string().nullish(),
							address: z
								.looseObject({
									sub_premise: z.json().nullish(),
									street_number: z.json().nullish(),
									street: z.json().nullish(),
									city: z.json().nullish(),
									administrative_area_level_2: z.json().nullish(),
									administrative_area_level_1: z.json().nullish(),
									postal_code: z.json().nullish(),
									country_code: z.json().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					image: z
						.looseObject({
							id: reference.nullish(),
							token: z.string().nullish(),
							filename: z.string().nullish(),
							media_type: z.string().nullish(),
						})
						.nullish(),
					external_reference_id: reference.nullish(),
					status: z.string().nullish(),
					compliance_statistics: z
						.looseObject({
							expired_document_count: numeric.nullish(),
							expiring_soon_document_count: numeric.nullish(),
							pending_approval_document_count: numeric.nullish(),
						})
						.nullish(),
					user_credential_compliance_statistics: z
						.looseObject({
							expired_user_credential_count: numeric.nullish(),
							expiring_soon_user_credential_count: numeric.nullish(),
							pending_approval_user_credential_count: numeric.nullish(),
							total_user_credential_count: numeric.nullish(),
						})
						.nullish(),
					notes: z.string().nullish(),
					site_ids: z.array(reference).nullish(),
					linked_sites: z
						.array(
							z.looseObject({
								site_id: reference.nullish(),
								site_name: z.string().nullish(),
							}),
						)
						.nullish(),
					outstanding_document_request_count: numeric.nullish(),
				})
				.nullish(),
			metadata: z
				.looseObject({
					created_by_user: z
						.looseObject({
							id: reference.nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
						})
						.nullish(),
					created_at: z.string().nullish(),
					last_modified_by_user: z
						.looseObject({
							id: reference.nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
						})
						.nullish(),
					last_modified: z.string().nullish(),
					created_by_user_doc: z
						.looseObject({
							id: reference.nullish(),
							email: z.string().nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
							timezone: z.string().nullish(),
							profile_picture: z.string().nullish(),
							status: z.string().nullish(),
							external_mappings: z
								.looseObject({ edapp_id: z.json().nullish() })
								.nullish(),
							seat_type: z.string().nullish(),
							profile_image: z
								.looseObject({
									id: z.json().nullish(),
									token: z.json().nullish(),
									filename: z.json().nullish(),
									media_type: z.json().nullish(),
								})
								.nullish(),
							last_seen: z.string().nullish(),
							email_confirmed: z.boolean().nullish(),
							created_at: z.string().nullish(),
							language: z.string().nullish(),
							phone_number: z.string().nullish(),
						})
						.nullish(),
					last_modified_by_user_doc: z
						.looseObject({
							id: reference.nullish(),
							email: z.string().nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
							timezone: z.string().nullish(),
							profile_picture: z.string().nullish(),
							status: z.string().nullish(),
							external_mappings: z
								.looseObject({ edapp_id: z.json().nullish() })
								.nullish(),
							seat_type: z.string().nullish(),
							profile_image: z
								.looseObject({
									id: z.json().nullish(),
									token: z.json().nullish(),
									filename: z.json().nullish(),
									media_type: z.json().nullish(),
								})
								.nullish(),
							last_seen: z.string().nullish(),
							email_confirmed: z.boolean().nullish(),
							created_at: z.string().nullish(),
							language: z.string().nullish(),
							phone_number: z.string().nullish(),
						})
						.nullish(),
					notes_updated_by: z.string().nullish(),
					notes_updated_at: z.string().nullish(),
				})
				.nullish(),
			company_type: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					type_category: z.string().nullish(),
					domain: z.string().nullish(),
					stats: z.looseObject({ mapping_count: numeric.nullish() }).nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const documentsSearchOutput = z.looseObject({
	folders: z
		.array(
			z.looseObject({
				folder_id: reference.nullish(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
				modified_at: z.string().nullish(),
				archived_at: z.string().nullish(),
				archived: z.boolean().nullish(),
				bookmarked: z.boolean().nullish(),
				ancestors: z
					.array(
						z.looseObject({
							folder_id: reference.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				child_count: numeric.nullish(),
				users: z
					.array(
						z.looseObject({
							user_id: reference.nullish(),
							email: z.string().nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
						}),
					)
					.nullish(),
				groups: z
					.array(
						z.looseObject({
							group_id: reference.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	files: z
		.array(
			z.looseObject({
				file_id: reference.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				file_extension: z.string().nullish(),
				file_size: numeric.nullish(),
				version_number: numeric.nullish(),
				download_url: z.string().nullish(),
				labels: z
					.array(
						z.looseObject({
							label_id: reference.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				created_at: z.string().nullish(),
				modified_at: z.string().nullish(),
				archived_at: z.string().nullish(),
				archived: z.boolean().nullish(),
				bookmarked: z.boolean().nullish(),
				ancestors: z
					.array(
						z.looseObject({
							folder_id: reference.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				users: z
					.array(
						z.looseObject({
							user_id: reference.nullish(),
							email: z.string().nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
						}),
					)
					.nullish(),
				groups: z
					.array(
						z.looseObject({
							group_id: reference.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				valid_from: z
					.looseObject({
						year: numeric.nullish(),
						month: numeric.nullish(),
						day: numeric.nullish(),
					})
					.nullish(),
				valid_to: z
					.looseObject({
						year: numeric.nullish(),
						month: numeric.nullish(),
						day: numeric.nullish(),
					})
					.nullish(),
				expiry_status: z.string().nullish(),
				sites: z
					.array(
						z.looseObject({
							site_id: reference.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	total: numeric.nullish(),
	next_page_token: z.string().nullish(),
});
const headsUpsListOutput = z.looseObject({
	heads_ups: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				title: z.string().nullish(),
				published_at: z.string().nullish(),
				author_id: reference.nullish(),
				author_name: z.string().nullish(),
				viewed_count: numeric.nullish(),
				acknowledgement_count: numeric.nullish(),
				has_acknowledgement: z.boolean().nullish(),
				media_type: z.string().nullish(),
				assigned_users_count: numeric.nullish(),
				complete: z.boolean().nullish(),
				message_count: numeric.nullish(),
				is_comments_disabled: z.boolean().nullish(),
				author_profile_image: z
					.looseObject({
						id: reference.nullish(),
						token: z.string().nullish(),
						filename: z.string().nullish(),
						media_type: z.string().nullish(),
					})
					.nullish(),
				is_reactions_disabled: z.boolean().nullish(),
				reaction_count: numeric.nullish(),
			}),
		)
		.nullish(),
	next_page_token: z.string().nullish(),
	total: numeric.nullish(),
});
const headsUpsListUsersOutput = z.looseObject({
	users: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				email: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				profile_picture: z
					.looseObject({
						id: reference.nullish(),
						token: z.string().nullish(),
						filename: z.string().nullish(),
						media_type: z.string().nullish(),
					})
					.nullish(),
				completion_details: z
					.looseObject({
						viewed: z.boolean().nullish(),
						viewed_at: z.string().nullish(),
						acknowledged: z.boolean().nullish(),
						acknowledged_at: z.string().nullish(),
					})
					.nullish(),
				status: z.boolean().nullish(),
			}),
		)
		.nullish(),
	total: numeric.nullish(),
});
const trainingListCoursesOutput = z.looseObject({
	totalCount: numeric.nullish(),
	items: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				externalId: reference.nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				status: z.string().nullish(),
				locale: z.string().nullish(),
				isMandatory: z.boolean().nullish(),
				dueBy: z.string().nullish(),
				duration: numeric.nullish(),
				thumbnailUrl: z.string().nullish(),
				createdDatetime: z.string().nullish(),
				modifiedDatetime: z.string().nullish(),
				translationOriginalCourse: z
					.looseObject({
						id: reference.nullish(),
						externalId: reference.nullish(),
					})
					.nullish(),
				logoUrl: z.string().nullish(),
				brandingImageUrl: z.string().nullish(),
				isPublished: z.boolean().nullish(),
				lessonCount: numeric.nullish(),
				publishedDatetime: z.string().nullish(),
				publishedVersionNumber: numeric.nullish(),
				isRecurring: z.boolean().nullish(),
				assignmentSource: z
					.looseObject({
						isDirectlyAssigned: z.boolean().nullish(),
						isPathAssigned: z.boolean().nullish(),
					})
					.nullish(),
				universalAccess: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const trainingListEnrollmentsOutput = z.looseObject({
	items: z
		.array(
			z.looseObject({
				course_id: reference.nullish(),
				user_id: reference.nullish(),
				start_at: z.string().nullish(),
				due_at: z.string().nullish(),
				completion_expiry_at: z.string().nullish(),
			}),
		)
		.nullish(),
	next_page_token: z.string().nullish(),
});
const trainingListProgressOutput = z.looseObject({
	metadata: z
		.looseObject({
			next_page: z.string().nullish(),
			next_page_token: z.string().nullish(),
		})
		.nullish(),
	data: z
		.array(
			z.looseObject({
				opened_at: z.string().nullish(),
				completed_at: z.string().nullish(),
				total_lessons: numeric.nullish(),
				completed_lessons: numeric.nullish(),
				course_id: reference.nullish(),
				user_id: reference.nullish(),
				progress_percent: numeric.nullish(),
				score: numeric.nullish(),
				time_spent_seconds: numeric.nullish(),
			}),
		)
		.nullish(),
});
const trainingSetAssignmentsOutput = z.looseObject({
	usersUpdated: numeric.nullish(),
	groupsUpdated: numeric.nullish(),
	sitesUpdated: numeric.nullish(),
});
const responseSetsListOutput = z.looseObject({
	response_sets: z
		.array(
			z.looseObject({
				responseset_id: reference.nullish(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const responseSetsGetOutput = z.looseObject({
	responseset_id: reference.nullish(),
	name: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	responses: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				label: z.string().nullish(),
				short_label: z.string().nullish(),
			}),
		)
		.nullish(),
});
const responseSetsAddResponseOutput = z.looseObject({
	response: z
		.looseObject({
			id: reference.nullish(),
			label: z.string().nullish(),
			short_label: z.string().nullish(),
		})
		.nullish(),
});
const responseSetsDeleteResponseOutput = z.looseObject({
	ok: z.boolean().nullish(),
});
const webhookEndpointsListOutput = z.looseObject({
	webhook: z
		.array(
			z.looseObject({
				webhook_id: reference.nullish(),
				trigger_events: z.array(z.string()).nullish(),
				url: z.string().nullish(),
				user_id: reference.nullish(),
				organisation_id: reference.nullish(),
				enabled: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const webhookEndpointsCreateOutput = z.looseObject({
	webhook: z
		.looseObject({
			webhook_id: reference.nullish(),
			trigger_events: z.array(z.string()).nullish(),
			url: z.string().nullish(),
			user_id: reference.nullish(),
			organisation_id: reference.nullish(),
			enabled: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const webhookEndpointsDeleteOutput = z.null();
export const safetycultureEndpointOutputSchemas: {
	'inspections.search': typeof inspectionsSearchOutput;
	'inspections.getDetails': typeof inspectionsGetDetailsOutput;
	'inspections.getAnswers': typeof inspectionsGetAnswersOutput;
	'inspections.getLegacy': typeof inspectionsGetLegacyOutput;
	'inspections.start': typeof inspectionsStartOutput;
	'inspections.setAnswers': typeof inspectionsSetAnswersOutput;
	'inspections.clone': typeof inspectionsCloneOutput;
	'inspections.complete': typeof inspectionsCompleteOutput;
	'inspections.setSite': typeof inspectionsSetSiteOutput;
	'inspections.setOwner': typeof inspectionsSetOwnerOutput;
	'inspections.archive': typeof inspectionsArchiveOutput;
	'inspections.restore': typeof inspectionsRestoreOutput;
	'inspections.delete': typeof inspectionsDeleteOutput;
	'inspections.getAccess': typeof inspectionsGetAccessOutput;
	'inspections.setAccess': typeof inspectionsSetAccessOutput;
	'inspections.share': typeof inspectionsShareOutput;
	'inspections.removeAccess': typeof inspectionsRemoveAccessOutput;
	'inspections.getAppLink': typeof inspectionsGetAppLinkOutput;
	'inspections.revealReportLink': typeof inspectionsRevealReportLinkOutput;
	'inspections.deleteReportLink': typeof inspectionsDeleteReportLinkOutput;
	'inspections.export': typeof inspectionsExportOutput;
	'media.getDownload': typeof mediaGetDownloadOutput;
	'templates.search': typeof templatesSearchOutput;
	'templates.get': typeof templatesGetOutput;
	'templates.archive': typeof templatesArchiveOutput;
	'templates.restore': typeof templatesRestoreOutput;
	'templates.delete': typeof templatesDeleteOutput;
	'actions.list': typeof actionsListOutput;
	'actions.get': typeof actionsGetOutput;
	'actions.create': typeof actionsCreateOutput;
	'actions.createAndNotify': typeof actionsCreateAndNotifyOutput;
	'actions.setTitle': typeof actionsSetTitleOutput;
	'actions.setDescription': typeof actionsSetDescriptionOutput;
	'actions.setStatus': typeof actionsSetStatusOutput;
	'actions.setPriority': typeof actionsSetPriorityOutput;
	'actions.setDueDate': typeof actionsSetDueDateOutput;
	'actions.setAssignees': typeof actionsSetAssigneesOutput;
	'actions.setSite': typeof actionsSetSiteOutput;
	'actions.setAsset': typeof actionsSetAssetOutput;
	'actions.setLabels': typeof actionsSetLabelsOutput;
	'actions.listLabels': typeof actionsListLabelsOutput;
	'actions.listTypes': typeof actionsListTypesOutput;
	'actions.createLink': typeof actionsCreateLinkOutput;
	'actions.deleteLink': typeof actionsDeleteLinkOutput;
	'actions.deleteMany': typeof actionsDeleteManyOutput;
	'issues.list': typeof issuesListOutput;
	'issues.get': typeof issuesGetOutput;
	'issues.getAnswers': typeof issuesGetAnswersOutput;
	'issues.listCategories': typeof issuesListCategoriesOutput;
	'issues.create': typeof issuesCreateOutput;
	'issues.setTitle': typeof issuesSetTitleOutput;
	'issues.setDescription': typeof issuesSetDescriptionOutput;
	'issues.setStatus': typeof issuesSetStatusOutput;
	'issues.setPriority': typeof issuesSetPriorityOutput;
	'issues.setDueDate': typeof issuesSetDueDateOutput;
	'issues.setCategory': typeof issuesSetCategoryOutput;
	'issues.setSite': typeof issuesSetSiteOutput;
	'issues.addAssignee': typeof issuesAddAssigneeOutput;
	'issues.removeAssignee': typeof issuesRemoveAssigneeOutput;
	'issues.createReportLink': typeof issuesCreateReportLinkOutput;
	'issues.deleteMany': typeof issuesDeleteManyOutput;
	'timeline.list': typeof timelineListOutput;
	'timeline.addComment': typeof timelineAddCommentOutput;
	'assets.list': typeof assetsListOutput;
	'assets.get': typeof assetsGetOutput;
	'assets.getByCode': typeof assetsGetByCodeOutput;
	'assets.create': typeof assetsCreateOutput;
	'assets.setFields': typeof assetsSetFieldsOutput;
	'assets.move': typeof assetsMoveOutput;
	'assets.detach': typeof assetsDetachOutput;
	'assets.archive': typeof assetsArchiveOutput;
	'assets.restore': typeof assetsRestoreOutput;
	'assets.delete': typeof assetsDeleteOutput;
	'assets.listTypes': typeof assetsListTypesOutput;
	'assets.listFields': typeof assetsListFieldsOutput;
	'maintenance.list': typeof maintenanceListOutput;
	'maintenance.listPrograms': typeof maintenanceListProgramsOutput;
	'maintenance.listHistory': typeof maintenanceListHistoryOutput;
	'schedules.get': typeof schedulesGetOutput;
	'schedules.listOccurrences': typeof schedulesListOccurrencesOutput;
	'schedules.create': typeof schedulesCreateOutput;
	'schedules.setAssignees': typeof schedulesSetAssigneesOutput;
	'schedules.setRecurrence': typeof schedulesSetRecurrenceOutput;
	'schedules.pause': typeof schedulesPauseOutput;
	'schedules.resume': typeof schedulesResumeOutput;
	'schedules.end': typeof schedulesEndOutput;
	'schedules.delete': typeof schedulesDeleteOutput;
	'users.list': typeof usersListOutput;
	'users.getAttributes': typeof usersGetAttributesOutput;
	'users.save': typeof usersSaveOutput;
	'permissionSets.list': typeof permissionSetsListOutput;
	'permissionSets.assign': typeof permissionSetsAssignOutput;
	'groups.list': typeof groupsListOutput;
	'groups.create': typeof groupsCreateOutput;
	'groups.listUsers': typeof groupsListUsersOutput;
	'groups.addUser': typeof groupsAddUserOutput;
	'groups.removeUser': typeof groupsRemoveUserOutput;
	'sites.list': typeof sitesListOutput;
	'sites.get': typeof sitesGetOutput;
	'sites.listUsers': typeof sitesListUsersOutput;
	'sites.create': typeof sitesCreateOutput;
	'sites.rename': typeof sitesRenameOutput;
	'sites.move': typeof sitesMoveOutput;
	'sites.search': typeof sitesSearchOutput;
	'sites.addUsers': typeof sitesAddUsersOutput;
	'sites.removeUsers': typeof sitesRemoveUsersOutput;
	'sites.delete': typeof sitesDeleteOutput;
	'investigations.list': typeof investigationsListOutput;
	'investigations.get': typeof investigationsGetOutput;
	'investigations.listActions': typeof investigationsListActionsOutput;
	'investigations.listIssues': typeof investigationsListIssuesOutput;
	'investigations.listCategories': typeof investigationsListCategoriesOutput;
	'investigations.create': typeof investigationsCreateOutput;
	'investigations.delete': typeof investigationsDeleteOutput;
	'companies.list': typeof companiesListOutput;
	'companies.get': typeof companiesGetOutput;
	'documents.search': typeof documentsSearchOutput;
	'headsUps.list': typeof headsUpsListOutput;
	'headsUps.listUsers': typeof headsUpsListUsersOutput;
	'training.listCourses': typeof trainingListCoursesOutput;
	'training.listEnrollments': typeof trainingListEnrollmentsOutput;
	'training.listProgress': typeof trainingListProgressOutput;
	'training.setAssignments': typeof trainingSetAssignmentsOutput;
	'responseSets.list': typeof responseSetsListOutput;
	'responseSets.get': typeof responseSetsGetOutput;
	'responseSets.addResponse': typeof responseSetsAddResponseOutput;
	'responseSets.deleteResponse': typeof responseSetsDeleteResponseOutput;
	'webhookEndpoints.list': typeof webhookEndpointsListOutput;
	'webhookEndpoints.create': typeof webhookEndpointsCreateOutput;
	'webhookEndpoints.delete': typeof webhookEndpointsDeleteOutput;
} = {
	'inspections.search': inspectionsSearchOutput,
	'inspections.getDetails': inspectionsGetDetailsOutput,
	'inspections.getAnswers': inspectionsGetAnswersOutput,
	'inspections.getLegacy': inspectionsGetLegacyOutput,
	'inspections.start': inspectionsStartOutput,
	'inspections.setAnswers': inspectionsSetAnswersOutput,
	'inspections.clone': inspectionsCloneOutput,
	'inspections.complete': inspectionsCompleteOutput,
	'inspections.setSite': inspectionsSetSiteOutput,
	'inspections.setOwner': inspectionsSetOwnerOutput,
	'inspections.archive': inspectionsArchiveOutput,
	'inspections.restore': inspectionsRestoreOutput,
	'inspections.delete': inspectionsDeleteOutput,
	'inspections.getAccess': inspectionsGetAccessOutput,
	'inspections.setAccess': inspectionsSetAccessOutput,
	'inspections.share': inspectionsShareOutput,
	'inspections.removeAccess': inspectionsRemoveAccessOutput,
	'inspections.getAppLink': inspectionsGetAppLinkOutput,
	'inspections.revealReportLink': inspectionsRevealReportLinkOutput,
	'inspections.deleteReportLink': inspectionsDeleteReportLinkOutput,
	'inspections.export': inspectionsExportOutput,
	'media.getDownload': mediaGetDownloadOutput,
	'templates.search': templatesSearchOutput,
	'templates.get': templatesGetOutput,
	'templates.archive': templatesArchiveOutput,
	'templates.restore': templatesRestoreOutput,
	'templates.delete': templatesDeleteOutput,
	'actions.list': actionsListOutput,
	'actions.get': actionsGetOutput,
	'actions.create': actionsCreateOutput,
	'actions.createAndNotify': actionsCreateAndNotifyOutput,
	'actions.setTitle': actionsSetTitleOutput,
	'actions.setDescription': actionsSetDescriptionOutput,
	'actions.setStatus': actionsSetStatusOutput,
	'actions.setPriority': actionsSetPriorityOutput,
	'actions.setDueDate': actionsSetDueDateOutput,
	'actions.setAssignees': actionsSetAssigneesOutput,
	'actions.setSite': actionsSetSiteOutput,
	'actions.setAsset': actionsSetAssetOutput,
	'actions.setLabels': actionsSetLabelsOutput,
	'actions.listLabels': actionsListLabelsOutput,
	'actions.listTypes': actionsListTypesOutput,
	'actions.createLink': actionsCreateLinkOutput,
	'actions.deleteLink': actionsDeleteLinkOutput,
	'actions.deleteMany': actionsDeleteManyOutput,
	'issues.list': issuesListOutput,
	'issues.get': issuesGetOutput,
	'issues.getAnswers': issuesGetAnswersOutput,
	'issues.listCategories': issuesListCategoriesOutput,
	'issues.create': issuesCreateOutput,
	'issues.setTitle': issuesSetTitleOutput,
	'issues.setDescription': issuesSetDescriptionOutput,
	'issues.setStatus': issuesSetStatusOutput,
	'issues.setPriority': issuesSetPriorityOutput,
	'issues.setDueDate': issuesSetDueDateOutput,
	'issues.setCategory': issuesSetCategoryOutput,
	'issues.setSite': issuesSetSiteOutput,
	'issues.addAssignee': issuesAddAssigneeOutput,
	'issues.removeAssignee': issuesRemoveAssigneeOutput,
	'issues.createReportLink': issuesCreateReportLinkOutput,
	'issues.deleteMany': issuesDeleteManyOutput,
	'timeline.list': timelineListOutput,
	'timeline.addComment': timelineAddCommentOutput,
	'assets.list': assetsListOutput,
	'assets.get': assetsGetOutput,
	'assets.getByCode': assetsGetByCodeOutput,
	'assets.create': assetsCreateOutput,
	'assets.setFields': assetsSetFieldsOutput,
	'assets.move': assetsMoveOutput,
	'assets.detach': assetsDetachOutput,
	'assets.archive': assetsArchiveOutput,
	'assets.restore': assetsRestoreOutput,
	'assets.delete': assetsDeleteOutput,
	'assets.listTypes': assetsListTypesOutput,
	'assets.listFields': assetsListFieldsOutput,
	'maintenance.list': maintenanceListOutput,
	'maintenance.listPrograms': maintenanceListProgramsOutput,
	'maintenance.listHistory': maintenanceListHistoryOutput,
	'schedules.get': schedulesGetOutput,
	'schedules.listOccurrences': schedulesListOccurrencesOutput,
	'schedules.create': schedulesCreateOutput,
	'schedules.setAssignees': schedulesSetAssigneesOutput,
	'schedules.setRecurrence': schedulesSetRecurrenceOutput,
	'schedules.pause': schedulesPauseOutput,
	'schedules.resume': schedulesResumeOutput,
	'schedules.end': schedulesEndOutput,
	'schedules.delete': schedulesDeleteOutput,
	'users.list': usersListOutput,
	'users.getAttributes': usersGetAttributesOutput,
	'users.save': usersSaveOutput,
	'permissionSets.list': permissionSetsListOutput,
	'permissionSets.assign': permissionSetsAssignOutput,
	'groups.list': groupsListOutput,
	'groups.create': groupsCreateOutput,
	'groups.listUsers': groupsListUsersOutput,
	'groups.addUser': groupsAddUserOutput,
	'groups.removeUser': groupsRemoveUserOutput,
	'sites.list': sitesListOutput,
	'sites.get': sitesGetOutput,
	'sites.listUsers': sitesListUsersOutput,
	'sites.create': sitesCreateOutput,
	'sites.rename': sitesRenameOutput,
	'sites.move': sitesMoveOutput,
	'sites.search': sitesSearchOutput,
	'sites.addUsers': sitesAddUsersOutput,
	'sites.removeUsers': sitesRemoveUsersOutput,
	'sites.delete': sitesDeleteOutput,
	'investigations.list': investigationsListOutput,
	'investigations.get': investigationsGetOutput,
	'investigations.listActions': investigationsListActionsOutput,
	'investigations.listIssues': investigationsListIssuesOutput,
	'investigations.listCategories': investigationsListCategoriesOutput,
	'investigations.create': investigationsCreateOutput,
	'investigations.delete': investigationsDeleteOutput,
	'companies.list': companiesListOutput,
	'companies.get': companiesGetOutput,
	'documents.search': documentsSearchOutput,
	'headsUps.list': headsUpsListOutput,
	'headsUps.listUsers': headsUpsListUsersOutput,
	'training.listCourses': trainingListCoursesOutput,
	'training.listEnrollments': trainingListEnrollmentsOutput,
	'training.listProgress': trainingListProgressOutput,
	'training.setAssignments': trainingSetAssignmentsOutput,
	'responseSets.list': responseSetsListOutput,
	'responseSets.get': responseSetsGetOutput,
	'responseSets.addResponse': responseSetsAddResponseOutput,
	'responseSets.deleteResponse': responseSetsDeleteResponseOutput,
	'webhookEndpoints.list': webhookEndpointsListOutput,
	'webhookEndpoints.create': webhookEndpointsCreateOutput,
	'webhookEndpoints.delete': webhookEndpointsDeleteOutput,
};
