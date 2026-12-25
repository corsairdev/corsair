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
const columnType = z.enum([
	'text',
	'textarea',
	'email',
	'phone',
	'number',
	'date/time',
	'select',
	'country select',
	'currency',
	'date range',
	'address',
	'file',
]);
const text = z.string().min(1);
const key = z.string().regex(/^[A-Za-z0-9_-]{2,80}$/);
const some = <T extends z.ZodRawShape>(shape: T) =>
	z
		.strictObject(shape)
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		);
const phone = z
	.string()
	.regex(/^[^*]*$/)
	.nullable()
	.optional();
const person = {
	full_name: text.optional(),
	first_name: text.optional(),
	last_name: text.optional(),
	phone,
	salutation: z.string().nullable().optional(),
	language_code: z
		.string()
		.nullable()
		.optional()
		.describe('Language of the emails and pages the client gets, such as en.'),
};
const clients = z
	.array(
		z.strictObject({
			account_id: key.describe('Client ID, from clients.list.'),
			client_company_id: key.optional(),
			primary: z.boolean().optional(),
		}),
	)
	.min(1)
	.max(10);
const fieldType = z.enum([
	'text',
	'textarea',
	'wysiwyg',
	'email',
	'url',
	'address',
	'country select',
	'number',
	'phone',
	'currency',
	'date/time',
	'date range',
	'color picker',
	'icon',
	'button',
	'file',
	'image',
	'table',
	'numeric rating',
	'star rating',
	'slider',
	'calendly',
	'abr verification',
	'checkbox',
	'radio',
	'select',
	'task list',
]);
const settings = z
	.record(z.string(), z.json())
	.optional()
	.describe(
		'Settings for the type of the field, as requests.getPage shows them.',
	);
const newOptions = z
	.array(z.strictObject({ label: text }))
	.min(1)
	.optional()
	.describe('Choices, for checkbox, radio and select fields.');
const field = {
	name: text.optional(),
	instruction_text: z.string().nullable().optional(),
	show_instruction: z.boolean().optional(),
	required: z.boolean().optional(),
	placeholder: z.string().nullable().optional(),
	repeater_enabled: z
		.boolean()
		.optional()
		.describe('Lets the client give several answers.'),
	min_answer_count: z.number().int().min(0).optional(),
	max_answer_count: z.number().int().min(1).nullable().optional(),
	settings,
};
// Your own pages have words of their own for the kinds of fields.
const condition = z.strictObject({
	logical_operator: z.enum(['and', 'or']),
	conditions: z
		.array(
			z
				.strictObject({
					condition: z.enum([
						'contains',
						'equals',
						'does not equal',
						'less than',
						'greater than',
						'is empty',
						'has a value',
					]),
					question_number: z.number().int(),
					value: z.string().nullable().optional(),
				})
				.refine(
					(v) =>
						/^(is empty|has a value)$/.test(v.condition) || Boolean(v.value),
					{ path: ['value'], message: 'Send a value to compare' },
				),
		)
		.min(1),
});
const question = z
	.strictObject({
		question: text.describe('The name of the field.'),
		data_type: z.enum([
			'single-line',
			'text',
			'multi-line text',
			'formatted text',
			'email',
			'url',
			'address',
			'country select',
			'single image upload',
			'multiple image upload',
			'single file upload',
			'multiple file upload',
			'signature',
			'phone',
			'number',
			'currency',
			'date/time',
			'numeric rating',
			'star rating',
			'slider',
			'single select option',
			'multi select options',
			'dropdown',
			'task list',
			'table',
			'date range',
			'button',
			'icon',
			'color picker',
		]),
		question_number: z
			.number()
			.int()
			.describe(
				'A whole number that is unique in the request. Conditions use it.',
			),
		options: z
			.array(text)
			.min(1)
			.optional()
			.describe(
				'Choices. A single select option, multi select options, dropdown or task list needs them.',
			),
		columns: z
			.array(text)
			.min(1)
			.optional()
			.describe('Column names. A table needs them.'),
		instructions: z.string().nullable().optional(),
		required: z
			.boolean()
			.nullable()
			.optional()
			.describe('A table cannot be required.'),
		show_when: condition
			.optional()
			.describe(
				'Show the field only when the conditions match. Not together with hide_when.',
			),
		hide_when: condition
			.optional()
			.describe('Hide the field when the conditions match.'),
	})
	.refine(
		(v) =>
			!/^(single select option|multi select options|dropdown|task list)$/.test(
				v.data_type,
			) || v.options !== undefined,
		{ path: ['options'], message: 'Send the choices' },
	)
	.refine(
		(v) => v.data_type !== 'table' || (v.columns !== undefined && !v.required),
		{ path: ['columns'], message: 'Send the columns, and no required' },
	)
	.refine((v) => v.show_when === undefined || v.hide_when === undefined, {
		path: ['hide_when'],
		message: 'Send show_when or hide_when',
	});
const columnSettings = z
	.strictObject({
		default_country: z.string().nullable().optional(),
		default_currency: z.string().optional(),
		multi_select: z.boolean().optional(),
	})
	.optional();
const column = {
	name: text.optional(),
	required: z.boolean().optional(),
	read_only: z.boolean().optional(),
	settings: columnSettings,
};
const newColumn = z.strictObject({
	type: columnType,
	...column,
	name: text,
	options: newOptions,
});
// A table gets its columns when it is made, and no other field has any.
const columnsFit = (v: { type: string; columns?: object[] }) =>
	(v.type === 'table') === (v.columns !== undefined);
const columnsWrong = {
	path: ['columns'],
	message: 'A table needs columns, other fields have none',
};
const optionChanges = z
	.array(
		z
			.strictObject({
				id: text
					.optional()
					.describe('Option to change. Leave it out to add one.'),
				label: text.optional(),
				position: z.number().int().min(0).optional(),
				remove: z.literal(true).optional(),
			})
			.refine(
				(v) => v.id !== undefined || (v.label !== undefined && !v.remove),
				{
					path: ['id'],
					message: 'Name the option to change, or send a label to add one',
				},
			),
	)
	.min(1);
const answers = z
	.array(
		z.strictObject({
			value: z
				.union([
					z.string(),
					z.number(),
					z.array(z.union([z.string(), z.number()])),
					z.record(z.string(), z.json()),
				])
				.describe(
					'Text or a number, a list of option IDs for a choice, or an object for an address and other types.',
				),
		}),
	)
	.max(500);
const role = z.enum(['admin', 'editor', 'reviewer', 'viewer']);
const event = z.enum([
	'all_fields_completed',
	'client_create_failed',
	'client_created',
	'client_destroy_failed',
	'client_destroyed',
	'client_portal_group_created',
	'client_portal_group_destroyed',
	'client_portal_group_updated',
	'client_portal_viewed',
	'client_update_failed',
	'client_updated',
	'comment_create_failed',
	'comment_created',
	'email_bounced',
	'email_delivered',
	'email_spam_complained',
	'field_approved',
	'field_completed',
	'field_rejected',
	'id_verification_assets_redacted',
	'id_verification_client_mark_reset',
	'id_verification_client_marked_not_proceeding',
	'id_verification_client_marked_proceeding',
	'id_verification_completed',
	'id_verification_monitoring_updated',
	'integration_action_failed',
	'integration_action_succeeded',
	'internal_comment_created',
	'page_completed',
	'product_item_auto_purchase',
	'product_item_exhausted',
	'product_item_manual_purchase',
	'product_item_purchase_failed',
	'product_item_returned',
	'product_item_used',
	'recurring_request_completed',
	'recurring_request_created',
	'recurring_request_destroyed',
	'recurring_request_executed',
	'recurring_request_failed',
	'request_archived',
	'request_archived_failed',
	'request_board_column_change_failed',
	'request_board_column_changed',
	'request_completed',
	'request_completed_failed',
	'request_create_failed',
	'request_created',
	'request_destroy_failed',
	'request_destroyed',
	'request_draft',
	'request_expired',
	'request_exported',
	'request_owner_reassigned',
	'request_published',
	'request_published_failed',
	'request_scheduled',
	'request_update_failed',
	'request_updated',
	'request_viewed',
	'request_waiting_for_approval',
	'scheduled_request_failed_to_publish',
	'scheduled_request_published_but_limits_exceeded',
	'section_completed',
	'signature_completed',
	'sms_delivered',
	'sms_failed',
	'team_member_create_failed',
	'team_member_created',
	'team_member_destroy_failed',
	'team_member_destroyed',
	'team_member_update_failed',
	'team_member_updated',
	'webhook_delivery_failed',
]);
const outCurrentApiIdentity = z.looseObject({
	full_name: z.string().nullish(),
	message: z.string().nullish(),
	credential_type: z.string().nullish(),
	scopes: z.array(z.string()).nullish(),
	expires_at: z.string().nullish(),
});
const outPaginationRequests = z.looseObject({
	limit: numeric.nullish(),
	offset: numeric.nullish(),
	total_count: numeric.nullish(),
	q: z.string().nullish(),
	q_by: z.array(z.string()).nullish(),
	sort_by: z.string().nullish(),
	sort_direction: z.string().nullish(),
	filter_by: z
		.looseObject({ statuses: z.array(z.string()).nullish() })
		.nullish(),
});
const outClientInRequest = z.looseObject({
	avatar: z.string().nullish(),
	company_name: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	full_name: z.string().nullish(),
	id: reference.nullish(),
	last_name: z.string().nullish(),
	phone: z.string().nullish(),
	salutation: z.string().nullish(),
});
const outIndexRequestWithExpand = z.looseObject({
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	updated_at: z.string().nullish(),
	request_template_name: z.string().nullish(),
	owner_email: z.string().nullish(),
	owner_name: z.string().nullish(),
	published_at: z.string().nullish(),
	all_fields_completed_at: z.string().nullish(),
	last_client_field_completed_at: z.string().nullish(),
	last_team_field_reviewed_at: z.string().nullish(),
	fields_count: numeric.nullish(),
	approved_fields_count: numeric.nullish(),
	done_fields_count: numeric.nullish(),
	redo_fields_count: numeric.nullish(),
	clients: z.array(outClientInRequest).nullish(),
});
const outTabInRequest = z.looseObject({
	approved_fields_count: numeric.nullish(),
	done_fields_count: numeric.nullish(),
	fields_count: numeric.nullish(),
	id: reference.nullish(),
	instruction_text: z.string().nullish(),
	is_approved: z.boolean().nullish(),
	is_done: z.boolean().nullish(),
	name: z.string().nullish(),
	redo_fields_count: numeric.nullish(),
	reference_id: reference.nullish(),
	show_instruction: z.boolean().nullish(),
	sorting_position: numeric.nullish(),
});
const outShowRequest = z.looseObject({
	approved_fields_count: numeric.nullish(),
	author_name: z.string().nullish(),
	board_column_id: reference.nullish(),
	board_column_sorting_position: numeric.nullish(),
	build_status: z.string().nullish(),
	clients: z.array(outClientInRequest).nullish(),
	comments_enabled: z.boolean().nullish(),
	communications_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	country_code: z.string().nullish(),
	done_fields_count: numeric.nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	fields_count: numeric.nullish(),
	folder_name: z.string().nullish(),
	has_comments: z.boolean().nullish(),
	id: reference.nullish(),
	instruction_text: z.string().nullish(),
	language_code: z.string().nullish(),
	name: z.string().nullish(),
	owner_id: reference.nullish(),
	owner_name: z.string().nullish(),
	pages: z.array(outTabInRequest).nullish(),
	passcode_enabled: z.boolean().nullish(),
	primary_client_id: reference.nullish(),
	redo_fields_count: numeric.nullish(),
	request_template_name: z.string().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	show_instruction: z.boolean().nullish(),
	status: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outAdditionalField = z.looseObject({
	id: reference.nullish(),
	sorting_position: numeric.nullish(),
	text: z.string().nullish(),
});
const outPartnerFieldOption = z.looseObject({
	id: reference.nullish(),
	label: z.string().nullish(),
	sorting_position: numeric.nullish(),
});
const outImageRepresentation = z.looseObject({
	url: z.string().nullish(),
	width: numeric.nullish(),
	height: numeric.nullish(),
});
const outAttachment = z.looseObject({
	byte_size: numeric.nullish(),
	created_at: z.string().nullish(),
	content_type: z.string().nullish(),
	filename: z.string().nullish(),
	original_filename: z.string().nullish(),
	signed_id: reference.nullish(),
	url: z.string().nullish(),
	image: outImageRepresentation.nullish(),
	thumbnail: outImageRepresentation.nullish(),
});
const outAnswerSegment = z.looseObject({
	field_column_id: reference.nullish(),
	text: z.string().nullish(),
});
const outAnswer = z.looseObject({
	value: z.json().nullish(),
	redacted: z.boolean().nullish(),
	redaction_reason: z.string().nullish(),
	attachment: outAttachment.nullish(),
	id: reference.nullish(),
	field_id: reference.nullish(),
	rejection_comment: z.string().nullish(),
	row: z.array(outAnswerSegment).nullish(),
	sorting_position: numeric.nullish(),
	status: z.string().nullish(),
	text: z.array(z.union([z.string(), numeric])).nullish(),
});
const outPartnerColumnSettings = z.looseObject({
	default_country: z.string().nullish(),
	default_currency: z.string().nullish(),
	multi_select: z.boolean().nullish(),
});
const outPartnerColumnOption = z.looseObject({
	id: reference.nullish(),
	label: z.string().nullish(),
	sorting_position: numeric.nullish(),
});
const outPartnerFieldColumn = z.looseObject({
	id: reference.nullish(),
	settings: outPartnerColumnSettings.nullish(),
	options: z.array(outPartnerColumnOption).nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	read_only: z.boolean().nullish(),
	required: z.boolean().nullish(),
	sorting_position: numeric.nullish(),
});
const outFieldColumn = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	read_only: z.boolean().nullish(),
	required: z.boolean().nullish(),
	sorting_position: numeric.nullish(),
});
const outFieldConfiguration = z.looseObject({
	id: reference.nullish(),
	settings: z.record(z.string(), z.json()).nullish(),
});
const outImage = z.looseObject({
	byte_size: numeric.nullish(),
	created_at: z.string().nullish(),
	content_type: z.string().nullish(),
	filename: z.string().nullish(),
	image: outImageRepresentation.nullish(),
	signed_id: reference.nullish(),
	thumbnail: outImageRepresentation.nullish(),
	url: z.string().nullish(),
});
const outRejectionMessage = z.looseObject({ text: z.string().nullish() });
const outPartnerTableCellAttachment = z.looseObject({
	filename: z.string().nullish(),
	original_filename: z.string().nullish(),
	content_type: z.string().nullish(),
	byte_size: numeric.nullish(),
	url: z.string().nullish(),
});
const outPartnerTableCell = z.looseObject({
	column_id: reference.nullish(),
	value: z.string().nullish(),
	attachments: z.array(outPartnerTableCellAttachment).nullish(),
});
const outPartnerTableRow = z.looseObject({
	cells: z.array(outPartnerTableCell).nullish(),
});
const outPartnerFieldSettings = z.looseObject({
	can_add_rows: z.boolean().nullish(),
	has_time: z.boolean().nullish(),
	has_timezone: z.boolean().nullish(),
	is_selection_disabled: z.boolean().nullish(),
	default_currency: z.string().nullish(),
	default_country: z.string().nullish(),
	country_code: z.string().nullish(),
	restricted_country: z.string().nullish(),
	rating_start: numeric.nullish(),
	rating_end: numeric.nullish(),
	rating_steps: numeric.nullish(),
	amount_of_stars: numeric.nullish(),
	allow_half_stars: z.boolean().nullish(),
	min_value: numeric.nullish(),
	max_value: numeric.nullish(),
	step: numeric.nullish(),
	point_count: numeric.nullish(),
	min_steps_between_points: numeric.nullish(),
	show_tick_labels: z.boolean().nullish(),
	max_ticks: numeric.nullish(),
	tick_label_interval: numeric.nullish(),
	minimum_size: z
		.union([
			z
				.looseObject({
					enabled: z.boolean().nullish(),
					value: numeric.nullish(),
					unit: z.string().nullish(),
				})
				.nullable(),
			z
				.looseObject({
					enabled: z.boolean().nullish(),
					width: numeric.nullish(),
					height: numeric.nullish(),
				})
				.nullable(),
		])
		.nullish(),
	maximum_size: z
		.union([
			z
				.looseObject({
					enabled: z.boolean().nullish(),
					value: numeric.nullish(),
					unit: z.string().nullish(),
				})
				.nullable(),
			z
				.looseObject({
					enabled: z.boolean().nullish(),
					width: numeric.nullish(),
					height: numeric.nullish(),
				})
				.nullable(),
		])
		.nullish(),
	minimum_date: z
		.looseObject({
			enabled: z.boolean().nullish(),
			value: z.string().nullish(),
		})
		.nullish(),
	maximum_date: z
		.looseObject({
			enabled: z.boolean().nullish(),
			value: z.string().nullish(),
		})
		.nullish(),
	maximum_days: z
		.looseObject({ enabled: z.boolean().nullish(), value: numeric.nullish() })
		.nullish(),
	minimum_boxes_selected: z
		.looseObject({ enabled: z.boolean().nullish(), value: numeric.nullish() })
		.nullish(),
	maximum_boxes_selected: z
		.looseObject({ enabled: z.boolean().nullish(), value: numeric.nullish() })
		.nullish(),
	add_other_option: z
		.looseObject({
			enabled: z.boolean().nullish(),
			add_other_text: z.string().nullish(),
			add_other_placeholder: z.string().nullish(),
		})
		.nullish(),
	maximum_file_size: z
		.looseObject({
			enabled: z.boolean().nullish(),
			max_file_size: numeric.nullish(),
		})
		.nullish(),
	restrict_file_types: z
		.looseObject({
			enabled: z.boolean().nullish(),
			allowed_file_types: z.array(numeric).nullish(),
		})
		.nullish(),
	aspect_ratio: z
		.looseObject({
			enabled: z.boolean().nullish(),
			width: numeric.nullish(),
			height: numeric.nullish(),
			tolerance: numeric.nullish(),
		})
		.nullish(),
	exclude_csv_from_export: z.boolean().nullish(),
	url: z.string().nullish(),
	button_text: z.string().nullish(),
	header_text: z.string().nullish(),
	require_active_business: z.boolean().nullish(),
	abr_search_type: z.string().nullish(),
});
const outFieldValueScalar = z.looseObject({ value: z.string().nullish() });
const outFieldValueOptions = z.looseObject({
	values: z.array(z.string()).nullish(),
});
const outFieldValueAbrVerification = z.looseObject({
	identifier: z.string().nullish(),
	type: z.string().nullish(),
	confirmed: z.string().nullish(),
	entity_name: z.string().nullish(),
	location: z.string().nullish(),
	active: z.string().nullish(),
});
const outFieldValueAddress = z.looseObject({
	formatted_address: z.string().nullish(),
	street_number: z.string().nullish(),
	street_address: z.string().nullish(),
	locality: z.string().nullish(),
	administrative_area: z.string().nullish(),
	country: z.string().nullish(),
	post_code: z.string().nullish(),
});
const outFieldValueButton = z.looseObject({
	button_text: z.string().nullish(),
	link_to_url: z.string().nullish(),
});
const outFieldValueCurrency = z.looseObject({
	formatted_value: z.string().nullish(),
	currency_code: z.string().nullish(),
	amount: z.string().nullish(),
});
const outFieldValueDateRange = z.looseObject({
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	number_of_days: numeric.nullish(),
});
const outFieldValueSignature = z.looseObject({
	signed: z.boolean().nullish(),
	user_name: z.string().nullish(),
	ip_address: z.string().nullish(),
	signed_at: z.string().nullish(),
});
const outFieldValueCountry = z.looseObject({
	country_code: z.string().nullish(),
	name: z.string().nullish(),
});
const outFieldValueUpload = z.looseObject({
	filesize: z.string().nullish(),
	width_x_height: z.string().nullish(),
	format: z.string().nullish(),
	uploaded_by: z.string().nullish(),
	original_filename: z.string().nullish(),
	filename: z.string().nullish(),
});
const outFieldValueStarRating = z.looseObject({
	value: numeric.nullish(),
	allow_half_stars: z.string().nullish(),
	amount_of_stars: numeric.nullish(),
});
const outFieldValueNumericRating = z.looseObject({
	rating_start: numeric.nullish(),
	rating_steps: numeric.nullish(),
	rating_end: numeric.nullish(),
});
const outFieldValueSlider = z.looseObject({
	selected_values: z.union([z.array(numeric), z.string()]).nullish(),
	min_value: numeric.nullish(),
	max_value: numeric.nullish(),
	step: numeric.nullish(),
});
const outFieldValueIdentityVerification = z.looseObject({
	service: z.string().nullish(),
	session_id: reference.nullish(),
	verification_date: z.string().nullish(),
	status: z.string().nullish(),
});
const outField = z.looseObject({
	value: z.json().nullish(),
	redacted: z.boolean().nullish(),
	redaction_reason: z.string().nullish(),
	additional_fields: z.array(outAdditionalField).nullish(),
	options: z.array(outPartnerFieldOption).nullish(),
	answers: z.array(outAnswer).nullish(),
	columns: z.array(outPartnerFieldColumn).nullish(),
	field_columns: z.array(outFieldColumn).nullish(),
	field_configuration: outFieldConfiguration.nullish(),
	has_answer: z.boolean().nullish(),
	id: reference.nullish(),
	images: z.array(outImage).nullish(),
	instruction_text: z.string().nullish(),
	internal: z.boolean().nullish(),
	restricted: z.boolean().nullish(),
	min_answer_count: numeric.nullish(),
	max_answer_count: numeric.nullish(),
	name: z.string().nullish(),
	placeholder: z.string().nullish(),
	rejection_message: outRejectionMessage.nullish(),
	repeater_enabled: z.boolean().nullish(),
	required: z.boolean().nullish(),
	rows: z.array(outPartnerTableRow).nullish(),
	settings: outPartnerFieldSettings.nullish(),
	show_instruction: z.boolean().nullish(),
	sorting_position: numeric.nullish(),
	status: z.string().nullish(),
	reference_id: reference.nullish(),
	sub_type: z.string().nullish(),
	type: z.string().nullish(),
	values: z.array(z.union([z.string(), numeric])).nullish(),
	values_flat: z.string().nullish(),
	values_iso8601: z.array(z.string()).nullish(),
	values_structured: z
		.array(
			z.union([
				outFieldValueScalar,
				outFieldValueOptions,
				outFieldValueAbrVerification,
				outFieldValueAddress,
				outFieldValueButton,
				outFieldValueCurrency,
				outFieldValueDateRange,
				outFieldValueSignature,
				outFieldValueCountry,
				outFieldValueUpload,
				outFieldValueStarRating,
				outFieldValueNumericRating,
				outFieldValueSlider,
				outFieldValueIdentityVerification,
			]),
		)
		.nullish(),
});
const outSection = z.looseObject({
	compressed: z.boolean().nullish(),
	fields: z.array(outField).nullish(),
	id: reference.nullish(),
	instruction_text: z.string().nullish(),
	name: z.string().nullish(),
	show_instruction: z.boolean().nullish(),
	sorting_position: numeric.nullish(),
	reference_id: reference.nullish(),
});
const outTab = z.looseObject({
	approved_fields_count: numeric.nullish(),
	done_fields_count: numeric.nullish(),
	fields_count: numeric.nullish(),
	id: reference.nullish(),
	instruction_text: z.string().nullish(),
	is_approved: z.boolean().nullish(),
	is_done: z.boolean().nullish(),
	name: z.string().nullish(),
	redo_fields_count: numeric.nullish(),
	reference_id: reference.nullish(),
	sections: z.array(outSection).nullish(),
	show_instruction: z.boolean().nullish(),
	sorting_position: numeric.nullish(),
});
const outCreatedOrUpdatedRequest = z.looseObject({
	author_name: z.string().nullish(),
	board_column_id: reference.nullish(),
	build_status: z.string().nullish(),
	client_status: z.string().nullish(),
	client: outClientInRequest.nullish(),
	clients: z.array(outClientInRequest).nullish(),
	comments_enabled: z.boolean().nullish(),
	communications_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	id: reference.nullish(),
	instruction_text: z.string().nullish(),
	name: z.string().nullish(),
	owner_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	show_instruction: z.boolean().nullish(),
	status: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outDuplicatedRequest = z.looseObject({
	author_name: z.string().nullish(),
	board_column_id: reference.nullish(),
	build_status: z.string().nullish(),
	client_status: z.string().nullish(),
	client: outClientInRequest.nullish(),
	clients: z.array(outClientInRequest).nullish(),
	comments_enabled: z.boolean().nullish(),
	communications_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	id: reference.nullish(),
	instruction_text: z.string().nullish(),
	name: z.string().nullish(),
	owner_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	show_instruction: z.boolean().nullish(),
	status: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	updated_at: z.string().nullish(),
	answers_not_copied_fields_count: numeric.nullish(),
});
const outReviewedField = z.looseObject({
	answers: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				rejection_comment: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
	id: reference.nullish(),
	rejection_comment: z.string().nullish(),
	status: z.string().nullish(),
});
const outTemplateField = z.looseObject({
	value: z.json().nullish(),
	redacted: z.boolean().nullish(),
	redaction_reason: z.string().nullish(),
	additional_fields: z.array(outAdditionalField).nullish(),
	options: z.array(outPartnerFieldOption).nullish(),
	columns: z.array(outPartnerFieldColumn).nullish(),
	field_columns: z.array(outFieldColumn).nullish(),
	field_configuration: outFieldConfiguration.nullish(),
	has_answer: z.boolean().nullish(),
	id: reference.nullish(),
	images: z.array(outImage).nullish(),
	instruction_text: z.string().nullish(),
	internal: z.boolean().nullish(),
	restricted: z.boolean().nullish(),
	min_answer_count: numeric.nullish(),
	max_answer_count: numeric.nullish(),
	name: z.string().nullish(),
	placeholder: z.string().nullish(),
	rejection_message: outRejectionMessage.nullish(),
	repeater_enabled: z.boolean().nullish(),
	required: z.boolean().nullish(),
	rows: z.array(outPartnerTableRow).nullish(),
	settings: outPartnerFieldSettings.nullish(),
	show_instruction: z.boolean().nullish(),
	sorting_position: numeric.nullish(),
	status: z.string().nullish(),
	reference_id: reference.nullish(),
	sub_type: z.string().nullish(),
	type: z.string().nullish(),
	values: z.array(z.union([z.string(), numeric])).nullish(),
	values_flat: z.string().nullish(),
	values_iso8601: z.array(z.string()).nullish(),
	values_structured: z
		.array(
			z.union([
				outFieldValueScalar,
				outFieldValueOptions,
				outFieldValueAbrVerification,
				outFieldValueAddress,
				outFieldValueButton,
				outFieldValueCurrency,
				outFieldValueDateRange,
				outFieldValueSignature,
				outFieldValueCountry,
				outFieldValueUpload,
				outFieldValueStarRating,
				outFieldValueNumericRating,
				outFieldValueSlider,
				outFieldValueIdentityVerification,
			]),
		)
		.nullish(),
});
const outComment = z.looseObject({
	id: reference.nullish(),
	request_id: reference.nullish(),
	page_id: reference.nullish(),
	section_id: reference.nullish(),
	field_id: reference.nullish(),
	field_name: z.string().nullish(),
	field_type: z.string().nullish(),
	type: z.string().nullish(),
	text: z.string().nullish(),
	author_name: z.string().nullish(),
	author_type: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	unread: z.boolean().nullish(),
});
const outUnreadComment = z.looseObject({
	id: reference.nullish(),
	request_id: reference.nullish(),
	page_id: reference.nullish(),
	section_id: reference.nullish(),
	field_id: reference.nullish(),
	field_name: z.string().nullish(),
	field_type: z.string().nullish(),
	type: z.string().nullish(),
	text: z.string().nullish(),
	author_name: z.string().nullish(),
	author_type: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	unread: z.boolean().nullish(),
	request_name: z.string().nullish(),
	comments_enabled: z.boolean().nullish(),
});
const outCommentCreated = z.looseObject({
	id: reference.nullish(),
	request_id: reference.nullish(),
	page_id: reference.nullish(),
	section_id: reference.nullish(),
	field_id: reference.nullish(),
	field_name: z.string().nullish(),
	field_type: z.string().nullish(),
	type: z.string().nullish(),
	text: z.string().nullish(),
	author_name: z.string().nullish(),
	author_type: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	unread: z.boolean().nullish(),
	marked_read_count: numeric.nullish(),
});
const outPaginationClients = z.looseObject({
	limit: numeric.nullish(),
	offset: numeric.nullish(),
	total_count: numeric.nullish(),
	q: z.string().nullish(),
	q_by: z.array(z.string()).nullish(),
	sort_by: z.string().nullish(),
	sort_direction: z.string().nullish(),
	filter_by: z.record(z.string(), z.json()).nullish(),
});
const outClientCompany = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outClient = z.looseObject({
	avatar: z.string().nullish(),
	client_companies: z
		.array(
			z.union([
				outClientCompany,
				z.looseObject({ id: z.json().nullish(), name: z.string().nullish() }),
			]),
		)
		.nullish(),
	company_name: z.string().nullish(),
	email: z.string().nullish(),
	full_name: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	id: reference.nullish(),
	phone: z.string().nullish(),
	salutation: z.string().nullish(),
	language_code: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outPaginationClientCompanies = z.looseObject({
	limit: numeric.nullish(),
	offset: numeric.nullish(),
	total_count: numeric.nullish(),
	q: z.string().nullish(),
	q_by: z.array(z.string()).nullish(),
	sort_by: z.string().nullish(),
	sort_direction: z.string().nullish(),
});
const outPaginationTemplates = z.looseObject({
	limit: numeric.nullish(),
	offset: numeric.nullish(),
	total_count: numeric.nullish(),
	filter_by: z.looseObject({ source: z.string().nullish() }).nullish(),
});
const outRequestTemplate = z.looseObject({
	description: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	source: z.string().nullish(),
});
const outTemplateSection = z.looseObject({
	compressed: z.boolean().nullish(),
	fields: z.array(outTemplateField).nullish(),
	id: reference.nullish(),
	instruction_text: z.string().nullish(),
	name: z.string().nullish(),
	show_instruction: z.boolean().nullish(),
	sorting_position: numeric.nullish(),
	reference_id: reference.nullish(),
});
const outTemplateTab = z.looseObject({
	approved_fields_count: numeric.nullish(),
	done_fields_count: numeric.nullish(),
	fields_count: numeric.nullish(),
	id: reference.nullish(),
	instruction_text: z.string().nullish(),
	is_approved: z.boolean().nullish(),
	is_done: z.boolean().nullish(),
	name: z.string().nullish(),
	redo_fields_count: numeric.nullish(),
	reference_id: reference.nullish(),
	sections: z.array(outTemplateSection).nullish(),
	show_instruction: z.boolean().nullish(),
	sorting_position: numeric.nullish(),
});
const outRequestTemplateShow = z.looseObject({
	description: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	source: z.string().nullish(),
	content: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			fields_count: numeric.nullish(),
			show_instruction: z.boolean().nullish(),
			instruction_text: z.string().nullish(),
			language_code: z.string().nullish(),
			pages: z.array(outTemplateTab).nullish(),
		})
		.nullish(),
});
const outTabTemplate = z.looseObject({
	description: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	source: z.string().nullish(),
});
const outPageTemplateShow = z.looseObject({
	description: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	source: z.string().nullish(),
	content: z
		.looseObject({
			approved_fields_count: numeric.nullish(),
			done_fields_count: numeric.nullish(),
			fields_count: numeric.nullish(),
			id: reference.nullish(),
			instruction_text: z.string().nullish(),
			is_approved: z.boolean().nullish(),
			is_done: z.boolean().nullish(),
			name: z.string().nullish(),
			redo_fields_count: numeric.nullish(),
			reference_id: reference.nullish(),
			sections: z.array(outTemplateSection).nullish(),
			show_instruction: z.boolean().nullish(),
			sorting_position: numeric.nullish(),
		})
		.nullish(),
});
const outSectionTemplate = z.looseObject({
	description: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	source: z.string().nullish(),
});
const outSectionTemplateShow = z.looseObject({
	description: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	source: z.string().nullish(),
	content: z
		.looseObject({
			compressed: z.boolean().nullish(),
			fields: z.array(outTemplateField).nullish(),
			id: reference.nullish(),
			instruction_text: z.string().nullish(),
			name: z.string().nullish(),
			show_instruction: z.boolean().nullish(),
			sorting_position: numeric.nullish(),
			reference_id: reference.nullish(),
		})
		.nullish(),
});
const outRequestTemplateShare = z.looseObject({
	active: z.boolean().nullish(),
	url: z.string().nullish(),
	resource: outRequestTemplate.nullish(),
});
const outCommunicationTemplate = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	source: z.string().nullish(),
	default: z.boolean().nullish(),
});
const outPagination = z.looseObject({
	limit: numeric.nullish(),
	offset: numeric.nullish(),
	total_count: numeric.nullish(),
});
const outFolder = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outBoardColumn = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	sorting_position: numeric.nullish(),
	protected: z.boolean().nullish(),
});
const outActivity = z.looseObject({
	actor_name: z.string().nullish(),
	actor_type: z.string().nullish(),
	created_at: z.string().nullish(),
	event_name: z.string().nullish(),
	parameters: z.record(z.string(), z.json()).nullish(),
	request_id: reference.nullish(),
});
const outPaginationTeamMembers = z.looseObject({
	limit: numeric.nullish(),
	offset: numeric.nullish(),
	total_count: numeric.nullish(),
	q: z.string().nullish(),
	q_by: z.array(z.string()).nullish(),
	sort_by: z.string().nullish(),
	sort_direction: z.string().nullish(),
});
const outTeamMember = z.looseObject({
	active: z.boolean().nullish(),
	avatar: z.string().nullish(),
	company_name: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	full_name: z.string().nullish(),
	id: reference.nullish(),
	last_name: z.string().nullish(),
	phone: z.string().nullish(),
	role: z.string().nullish(),
	salutation: z.string().nullish(),
});
const outWebhook = z.looseObject({
	include_confidential_content: z.boolean().nullish(),
	enabled: z.boolean().nullish(),
	id: reference.nullish(),
	subscriptions: z.array(z.string()).nullish(),
	type: z.string().nullish(),
	url: z.string().nullish(),
});
const outClientInRequest2 = z.looseObject({
	avatar: z.string().nullish(),
	company_name: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	full_name: z.string().nullish(),
	id: reference.nullish(),
	last_name: z.string().nullish(),
	phone: z.string().nullish(),
	salutation: z.string().nullish(),
});
const outSection2 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	instruction_text: z.string().nullish(),
	fields_count: numeric.nullish(),
	hidden: z.boolean().nullish(),
	toc_order_label: z.string().nullish(),
	reference_id: reference.nullish(),
	page_reference_id: reference.nullish(),
	fields: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				instruction_text: z.string().nullish(),
				hidden: z.boolean().nullish(),
				repeater_enabled: z.boolean().nullish(),
				required: z.boolean().nullish(),
				type: z.string().nullish(),
				values: z.array(z.string()).nullish(),
				values_flat: z.string().nullish(),
				values_structured: z
					.array(
						z.union([
							z.union([
								outFieldValueScalar,
								outFieldValueOptions,
								outFieldValueAbrVerification,
								outFieldValueAddress,
								outFieldValueButton,
								outFieldValueCurrency,
								outFieldValueDateRange,
								outFieldValueSignature,
								outFieldValueCountry,
								outFieldValueUpload,
								outFieldValueStarRating,
								outFieldValueNumericRating,
								outFieldValueSlider,
								outFieldValueIdentityVerification,
							]),
							z.record(z.string(), z.json()),
						]),
					)
					.nullish(),
				value: z.json().nullish(),
				redacted: z.boolean().nullish(),
				redaction_reason: z.string().nullish(),
				confidential: z.boolean().nullish(),
				section_id: reference.nullish(),
				page_id: reference.nullish(),
				reference_id: reference.nullish(),
				section_reference_id: reference.nullish(),
				page_reference_id: reference.nullish(),
				section_name: z.string().nullish(),
				page_name: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outPage = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	instruction_text: z.string().nullish(),
	fields_count: numeric.nullish(),
	toc_order_label: z.string().nullish(),
	reference_id: reference.nullish(),
	sections: z.array(outSection2).nullish(),
});
const outAllFieldsCompleted = z.looseObject({
	event_name: z.string().nullish(),
	request: z
		.looseObject({
			status: z.string().nullish(),
			id: reference.nullish(),
			name: z.string().nullish(),
			wildcards: z
				.record(z.string(), z.union([z.string(), z.array(z.string())]))
				.nullish(),
			url: z.string().nullish(),
			due: z.string().nullish(),
			expires_after_due: z.boolean().nullish(),
			folder_name: z.string().nullish(),
			passcode_enabled: z.boolean().nullish(),
			share_via_link_enabled: z.boolean().nullish(),
			communication_template_name: z.string().nullish(),
			completion_percentage: numeric.nullish(),
			comments_enabled: z.boolean().nullish(),
			request_template_name: z.string().nullish(),
			owner_name: z.string().nullish(),
			author_name: z.string().nullish(),
			client_status: z.string().nullish(),
			due_date: z.string().nullish(),
			pin_code_enabled: z.boolean().nullish(),
			client: outClientInRequest2.nullish(),
			clients: z.array(outClientInRequest2).nullish(),
			pages: z.array(outPage).nullish(),
		})
		.nullish(),
});
const outClientCompany2 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	avatar_url: z.string().nullish(),
});
const outClientCreateFailed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	date_format: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	full_name: z.string().nullish(),
	last_name: z.string().nullish(),
	language_code: z.string().nullish(),
	phone: z.string().nullish(),
	salutation: z.string().nullish(),
	timezone: z.string().nullish(),
	avatar: z.string().nullish(),
	archived: z.boolean().nullish(),
	is_assigned: z.boolean().nullish(),
	client_companies: z.array(outClientCompany2).nullish(),
	errors: z.array(z.string()).nullish(),
});
const outClientCreated = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	date_format: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	full_name: z.string().nullish(),
	last_name: z.string().nullish(),
	language_code: z.string().nullish(),
	phone: z.string().nullish(),
	salutation: z.string().nullish(),
	timezone: z.string().nullish(),
	avatar: z.string().nullish(),
	archived: z.boolean().nullish(),
	is_assigned: z.boolean().nullish(),
	client_companies: z.array(outClientCompany2).nullish(),
});
const outClientDestroyFailed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	date_format: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	full_name: z.string().nullish(),
	last_name: z.string().nullish(),
	language_code: z.string().nullish(),
	phone: z.string().nullish(),
	salutation: z.string().nullish(),
	timezone: z.string().nullish(),
	avatar: z.string().nullish(),
	archived: z.boolean().nullish(),
	is_assigned: z.boolean().nullish(),
	client_companies: z.array(outClientCompany2).nullish(),
	errors: z.array(z.string()).nullish(),
});
const outClientDestroyed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
});
const outClientBaseAttrs = z.looseObject({
	id: reference.nullish(),
	date_format: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	full_name: z.string().nullish(),
	last_name: z.string().nullish(),
	language_code: z.string().nullish(),
	phone: z.string().nullish(),
	salutation: z.string().nullish(),
	timezone: z.string().nullish(),
	avatar: z.string().nullish(),
	archived: z.boolean().nullish(),
	is_assigned: z.boolean().nullish(),
	client_companies: z.array(outClientCompany2).nullish(),
});
const outClientPortalFile = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	author_name: z.string().nullish(),
	attachment: outAttachment.nullish(),
});
const outClientPortalGroupCreated = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	author_id: reference.nullish(),
	name: z.string().nullish(),
	global: z.boolean().nullish(),
	files_count: numeric.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	client_id: reference.nullish(),
	external_client_id: reference.nullish(),
	client: outClientBaseAttrs.nullish(),
	files: z.array(outClientPortalFile).nullish(),
});
const outClientPortalGroupDestroyed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
});
const outClientPortalGroupUpdated = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	author_id: reference.nullish(),
	name: z.string().nullish(),
	global: z.boolean().nullish(),
	files_count: numeric.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	client_id: reference.nullish(),
	external_client_id: reference.nullish(),
	client: outClientBaseAttrs.nullish(),
	files: z.array(outClientPortalFile).nullish(),
});
const outClientPortalViewed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	client: outClientBaseAttrs.nullish(),
});
const outClientUpdateFailed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	date_format: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	full_name: z.string().nullish(),
	last_name: z.string().nullish(),
	language_code: z.string().nullish(),
	phone: z.string().nullish(),
	salutation: z.string().nullish(),
	timezone: z.string().nullish(),
	avatar: z.string().nullish(),
	archived: z.boolean().nullish(),
	is_assigned: z.boolean().nullish(),
	client_companies: z.array(outClientCompany2).nullish(),
	errors: z.array(z.string()).nullish(),
});
const outClientUpdated = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	date_format: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	full_name: z.string().nullish(),
	last_name: z.string().nullish(),
	language_code: z.string().nullish(),
	phone: z.string().nullish(),
	salutation: z.string().nullish(),
	timezone: z.string().nullish(),
	avatar: z.string().nullish(),
	archived: z.boolean().nullish(),
	is_assigned: z.boolean().nullish(),
	client_companies: z.array(outClientCompany2).nullish(),
});
const outCommentCreateFailed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	answer_id: reference.nullish(),
	field_id: reference.nullish(),
	section_id: reference.nullish(),
	tab_id: reference.nullish(),
	request_id: reference.nullish(),
	text: z.string().nullish(),
	type: z.string().nullish(),
	unread: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	reference_meta: z.record(z.string(), z.json()).nullish(),
	account: z
		.looseObject({
			id: reference.nullish(),
			first_name: z.string().nullish(),
			full_name: z.string().nullish(),
			last_name: z.string().nullish(),
			email: z.string().nullish(),
			salutation: z.string().nullish(),
			timezone: z.string().nullish(),
			avatar: z.string().nullish(),
			company_name: z.string().nullish(),
			date_format: z.string().nullish(),
			language_code: z.string().nullish(),
			client_company: outClientCompany2.nullish(),
		})
		.nullish(),
	errors: z.array(z.string()).nullish(),
});
const outCommentCreated2 = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	answer_id: reference.nullish(),
	field_id: reference.nullish(),
	section_id: reference.nullish(),
	tab_id: reference.nullish(),
	request_id: reference.nullish(),
	text: z.string().nullish(),
	type: z.string().nullish(),
	unread: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	reference_meta: z.record(z.string(), z.json()).nullish(),
	account: z
		.looseObject({
			id: reference.nullish(),
			first_name: z.string().nullish(),
			full_name: z.string().nullish(),
			last_name: z.string().nullish(),
			email: z.string().nullish(),
			salutation: z.string().nullish(),
			timezone: z.string().nullish(),
			avatar: z.string().nullish(),
			company_name: z.string().nullish(),
			date_format: z.string().nullish(),
			language_code: z.string().nullish(),
			client_company: outClientCompany2.nullish(),
		})
		.nullish(),
});
const outRequestBaseAttrs = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
});
const outClientInSmsAndEmailAttrs = z.looseObject({
	id: reference.nullish(),
	first_name: z.string().nullish(),
	full_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	salutation: z.string().nullish(),
	timezone: z.string().nullish(),
	avatar: z.string().nullish(),
	company_name: z.string().nullish(),
	date_format: z.string().nullish(),
	language_code: z.string().nullish(),
	client_company: outClientCompany2.nullish(),
});
const outEmailBounced = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	request_id: reference.nullish(),
	account_id: reference.nullish(),
	event_type: z.string().nullish(),
	parameters: z
		.looseObject({
			from: z.string().nullish(),
			email: z.string().nullish(),
			status: z.string().nullish(),
			subject: z.string().nullish(),
			error_messages: z.array(z.string()).nullish(),
		})
		.nullish(),
	request: outRequestBaseAttrs.nullish(),
	client: outClientInSmsAndEmailAttrs.nullish(),
});
const outEmailDelivered = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	request_id: reference.nullish(),
	account_id: reference.nullish(),
	event_type: z.string().nullish(),
	parameters: z
		.looseObject({
			from: z.string().nullish(),
			email: z.string().nullish(),
			status: z.string().nullish(),
			subject: z.string().nullish(),
		})
		.nullish(),
	request: outRequestBaseAttrs.nullish(),
	client: outClientInSmsAndEmailAttrs.nullish(),
});
const outEmailSpamComplained = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	request_id: reference.nullish(),
	account_id: reference.nullish(),
	event_type: z.string().nullish(),
	parameters: z
		.looseObject({
			from: z.string().nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
			status: z.string().nullish(),
			subject: z.string().nullish(),
			error_messages: z.array(z.string()).nullish(),
		})
		.nullish(),
	request: outRequestBaseAttrs.nullish(),
	client: outClientInSmsAndEmailAttrs.nullish(),
});
const outFieldApproved = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	instruction_text: z.string().nullish(),
	hidden: z.boolean().nullish(),
	repeater_enabled: z.boolean().nullish(),
	required: z.boolean().nullish(),
	type: z.string().nullish(),
	values: z.array(z.string()).nullish(),
	values_flat: z.string().nullish(),
	values_structured: z
		.array(
			z.union([
				z.union([
					outFieldValueScalar,
					outFieldValueOptions,
					outFieldValueAbrVerification,
					outFieldValueAddress,
					outFieldValueButton,
					outFieldValueCurrency,
					outFieldValueDateRange,
					outFieldValueSignature,
					outFieldValueCountry,
					outFieldValueUpload,
					outFieldValueStarRating,
					outFieldValueNumericRating,
					outFieldValueSlider,
					outFieldValueIdentityVerification,
				]),
				z.record(z.string(), z.json()),
			]),
		)
		.nullish(),
	value: z.json().nullish(),
	redacted: z.boolean().nullish(),
	redaction_reason: z.string().nullish(),
	confidential: z.boolean().nullish(),
	section_id: reference.nullish(),
	page_id: reference.nullish(),
	reference_id: reference.nullish(),
	section_reference_id: reference.nullish(),
	page_reference_id: reference.nullish(),
	section_name: z.string().nullish(),
	page_name: z.string().nullish(),
	request: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			wildcards: z
				.record(z.string(), z.union([z.string(), z.array(z.string())]))
				.nullish(),
			url: z.string().nullish(),
			due: z.string().nullish(),
			expires_after_due: z.boolean().nullish(),
			folder_name: z.string().nullish(),
			passcode_enabled: z.boolean().nullish(),
			share_via_link_enabled: z.boolean().nullish(),
			communication_template_name: z.string().nullish(),
			completion_percentage: numeric.nullish(),
			comments_enabled: z.boolean().nullish(),
			request_template_name: z.string().nullish(),
			owner_name: z.string().nullish(),
			author_name: z.string().nullish(),
			client_status: z.string().nullish(),
			due_date: z.string().nullish(),
			pin_code_enabled: z.boolean().nullish(),
			client: outClientInRequest2.nullish(),
			clients: z.array(outClientInRequest2).nullish(),
		})
		.nullish(),
});
const outFieldCompleted = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	instruction_text: z.string().nullish(),
	hidden: z.boolean().nullish(),
	repeater_enabled: z.boolean().nullish(),
	required: z.boolean().nullish(),
	type: z.string().nullish(),
	values: z.array(z.string()).nullish(),
	values_flat: z.string().nullish(),
	values_structured: z
		.array(
			z.union([
				z.union([
					outFieldValueScalar,
					outFieldValueOptions,
					outFieldValueAbrVerification,
					outFieldValueAddress,
					outFieldValueButton,
					outFieldValueCurrency,
					outFieldValueDateRange,
					outFieldValueSignature,
					outFieldValueCountry,
					outFieldValueUpload,
					outFieldValueStarRating,
					outFieldValueNumericRating,
					outFieldValueSlider,
					outFieldValueIdentityVerification,
				]),
				z.record(z.string(), z.json()),
			]),
		)
		.nullish(),
	value: z.json().nullish(),
	redacted: z.boolean().nullish(),
	redaction_reason: z.string().nullish(),
	confidential: z.boolean().nullish(),
	section_id: reference.nullish(),
	page_id: reference.nullish(),
	reference_id: reference.nullish(),
	section_reference_id: reference.nullish(),
	page_reference_id: reference.nullish(),
	section_name: z.string().nullish(),
	page_name: z.string().nullish(),
	request: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			wildcards: z
				.record(z.string(), z.union([z.string(), z.array(z.string())]))
				.nullish(),
			url: z.string().nullish(),
			due: z.string().nullish(),
			expires_after_due: z.boolean().nullish(),
			folder_name: z.string().nullish(),
			passcode_enabled: z.boolean().nullish(),
			share_via_link_enabled: z.boolean().nullish(),
			communication_template_name: z.string().nullish(),
			completion_percentage: numeric.nullish(),
			comments_enabled: z.boolean().nullish(),
			request_template_name: z.string().nullish(),
			owner_name: z.string().nullish(),
			author_name: z.string().nullish(),
			client_status: z.string().nullish(),
			due_date: z.string().nullish(),
			pin_code_enabled: z.boolean().nullish(),
			client: outClientInRequest2.nullish(),
			clients: z.array(outClientInRequest2).nullish(),
		})
		.nullish(),
});
const outFieldRejected = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	instruction_text: z.string().nullish(),
	hidden: z.boolean().nullish(),
	repeater_enabled: z.boolean().nullish(),
	required: z.boolean().nullish(),
	type: z.string().nullish(),
	values: z.array(z.string()).nullish(),
	values_flat: z.string().nullish(),
	values_structured: z
		.array(
			z.union([
				z.union([
					outFieldValueScalar,
					outFieldValueOptions,
					outFieldValueAbrVerification,
					outFieldValueAddress,
					outFieldValueButton,
					outFieldValueCurrency,
					outFieldValueDateRange,
					outFieldValueSignature,
					outFieldValueCountry,
					outFieldValueUpload,
					outFieldValueStarRating,
					outFieldValueNumericRating,
					outFieldValueSlider,
					outFieldValueIdentityVerification,
				]),
				z.record(z.string(), z.json()),
			]),
		)
		.nullish(),
	value: z.json().nullish(),
	redacted: z.boolean().nullish(),
	redaction_reason: z.string().nullish(),
	confidential: z.boolean().nullish(),
	section_id: reference.nullish(),
	page_id: reference.nullish(),
	reference_id: reference.nullish(),
	section_reference_id: reference.nullish(),
	page_reference_id: reference.nullish(),
	section_name: z.string().nullish(),
	page_name: z.string().nullish(),
	request: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			wildcards: z
				.record(z.string(), z.union([z.string(), z.array(z.string())]))
				.nullish(),
			url: z.string().nullish(),
			due: z.string().nullish(),
			expires_after_due: z.boolean().nullish(),
			folder_name: z.string().nullish(),
			passcode_enabled: z.boolean().nullish(),
			share_via_link_enabled: z.boolean().nullish(),
			communication_template_name: z.string().nullish(),
			completion_percentage: numeric.nullish(),
			comments_enabled: z.boolean().nullish(),
			request_template_name: z.string().nullish(),
			owner_name: z.string().nullish(),
			author_name: z.string().nullish(),
			client_status: z.string().nullish(),
			due_date: z.string().nullish(),
			pin_code_enabled: z.boolean().nullish(),
			client: outClientInRequest2.nullish(),
			clients: z.array(outClientInRequest2).nullish(),
		})
		.nullish(),
});
const outIdVerificationAssetsRedacted = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	client_name: z.string().nullish(),
	client_email: z.string().nullish(),
	system: z.string().nullish(),
	items: z.array(z.string()).nullish(),
	request_name: z.string().nullish(),
	request_id: reference.nullish(),
	tab_id: reference.nullish(),
	section_id: reference.nullish(),
	field_id: reference.nullish(),
	monitoring_enabled: z.boolean().nullish(),
	checked_at: z.string().nullish(),
	last_recheck_at: z.string().nullish(),
	outcome: z.string().nullish(),
});
const outIdVerificationClientMarkReset = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	client_name: z.string().nullish(),
	client_email: z.string().nullish(),
	reviewer_id: reference.nullish(),
	system: z.string().nullish(),
	public_reference_id: reference.nullish(),
	outcome: z.string().nullish(),
});
const outIdVerificationClientMarkedNotProceeding = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	client_name: z.string().nullish(),
	client_email: z.string().nullish(),
	reviewer_id: reference.nullish(),
	system: z.string().nullish(),
	public_reference_id: reference.nullish(),
	outcome: z.string().nullish(),
});
const outIdVerificationClientMarkedProceeding = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	client_name: z.string().nullish(),
	client_email: z.string().nullish(),
	reviewer_id: reference.nullish(),
	system: z.string().nullish(),
	public_reference_id: reference.nullish(),
	outcome: z.string().nullish(),
});
const outIdVerificationCompleted = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	client_name: z.string().nullish(),
	client_email: z.string().nullish(),
	system: z.string().nullish(),
	items: z.array(z.string()).nullish(),
	request_name: z.string().nullish(),
	request_id: reference.nullish(),
	tab_id: reference.nullish(),
	section_id: reference.nullish(),
	field_id: reference.nullish(),
	monitoring_enabled: z.boolean().nullish(),
	checked_at: z.string().nullish(),
	last_recheck_at: z.string().nullish(),
	outcome: z.string().nullish(),
});
const outIdVerificationMonitoringUpdated = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	client_name: z.string().nullish(),
	client_email: z.string().nullish(),
	system: z.string().nullish(),
	items: z.array(z.string()).nullish(),
	request_name: z.string().nullish(),
	request_id: reference.nullish(),
	tab_id: reference.nullish(),
	section_id: reference.nullish(),
	field_id: reference.nullish(),
	monitoring_enabled: z.boolean().nullish(),
	checked_at: z.string().nullish(),
	last_recheck_at: z.string().nullish(),
	outcome: z.string().nullish(),
});
const outIntegrationActionFailed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	action_type: z.string().nullish(),
	integration_name: z.string().nullish(),
	request_id: reference.nullish(),
	request_name: z.string().nullish(),
	page_id: reference.nullish(),
	page_name: z.string().nullish(),
	section_id: reference.nullish(),
	section_name: z.string().nullish(),
	errors: z.array(z.string()).nullish(),
});
const outIntegrationActionSucceeded = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	action_type: z.string().nullish(),
	integration_name: z.string().nullish(),
	request_id: reference.nullish(),
	request_name: z.string().nullish(),
	page_id: reference.nullish(),
	page_name: z.string().nullish(),
	section_id: reference.nullish(),
	section_name: z.string().nullish(),
});
const outInternalCommentCreated = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	answer_id: reference.nullish(),
	field_id: reference.nullish(),
	section_id: reference.nullish(),
	tab_id: reference.nullish(),
	request_id: reference.nullish(),
	text: z.string().nullish(),
	type: z.string().nullish(),
	unread: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	reference_meta: z.record(z.string(), z.json()).nullish(),
	account: z
		.looseObject({
			id: reference.nullish(),
			first_name: z.string().nullish(),
			full_name: z.string().nullish(),
			last_name: z.string().nullish(),
			email: z.string().nullish(),
			salutation: z.string().nullish(),
			timezone: z.string().nullish(),
			avatar: z.string().nullish(),
			company_name: z.string().nullish(),
			date_format: z.string().nullish(),
			language_code: z.string().nullish(),
			client_company: outClientCompany2.nullish(),
		})
		.nullish(),
});
const outPageCompleted = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	instruction_text: z.string().nullish(),
	fields_count: numeric.nullish(),
	toc_order_label: z.string().nullish(),
	reference_id: reference.nullish(),
	sections: z.array(outSection2).nullish(),
	request: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			wildcards: z
				.record(z.string(), z.union([z.string(), z.array(z.string())]))
				.nullish(),
			url: z.string().nullish(),
			due: z.string().nullish(),
			expires_after_due: z.boolean().nullish(),
			folder_name: z.string().nullish(),
			passcode_enabled: z.boolean().nullish(),
			share_via_link_enabled: z.boolean().nullish(),
			communication_template_name: z.string().nullish(),
			completion_percentage: numeric.nullish(),
			comments_enabled: z.boolean().nullish(),
			request_template_name: z.string().nullish(),
			owner_name: z.string().nullish(),
			author_name: z.string().nullish(),
			client_status: z.string().nullish(),
			due_date: z.string().nullish(),
			pin_code_enabled: z.boolean().nullish(),
			client: outClientInRequest2.nullish(),
			clients: z.array(outClientInRequest2).nullish(),
		})
		.nullish(),
});
const outProductItemAutoPurchase = z.looseObject({
	id: reference.nullish(),
	quantity: numeric.nullish(),
	invoice: z.string().nullish(),
	product: z.string().nullish(),
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	payment_initiator: z.string().nullish(),
});
const outProductItemExhausted = z.looseObject({
	event_name: z.string().nullish(),
	quantity: numeric.nullish(),
	id: reference.nullish(),
	client_full_name: z.string().nullish(),
	client_email: z.string().nullish(),
	request_name: z.string().nullish(),
	product: z.string().nullish(),
	request_id: reference.nullish(),
	page_id: reference.nullish(),
	section_id: reference.nullish(),
	field_id: reference.nullish(),
	account_id: reference.nullish(),
});
const outProductItemManualPurchase = z.looseObject({
	id: reference.nullish(),
	quantity: numeric.nullish(),
	invoice: z.string().nullish(),
	product: z.string().nullish(),
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	account_id: reference.nullish(),
	payment_initiator: z.string().nullish(),
});
const outProductItemPurchaseFailed = z.looseObject({
	id: reference.nullish(),
	quantity: numeric.nullish(),
	invoice: z.string().nullish(),
	product: z.string().nullish(),
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	payment_initiator: z.string().nullish(),
	error_messages: z.string().nullish(),
});
const outProductItemReturned = z.looseObject({
	event_name: z.string().nullish(),
	quantity: numeric.nullish(),
	text: z.string().nullish(),
	id: reference.nullish(),
	client_full_name: z.string().nullish(),
	client_email: z.string().nullish(),
	request_name: z.string().nullish(),
	product: z.string().nullish(),
	request_id: reference.nullish(),
	page_id: reference.nullish(),
	section_id: reference.nullish(),
	field_id: reference.nullish(),
	account_id: reference.nullish(),
});
const outProductItemUsed = z.looseObject({
	event_name: z.string().nullish(),
	quantity: numeric.nullish(),
	id: reference.nullish(),
	client_full_name: z.string().nullish(),
	client_email: z.string().nullish(),
	request_name: z.string().nullish(),
	product: z.string().nullish(),
	request_id: reference.nullish(),
	page_id: reference.nullish(),
	section_id: reference.nullish(),
	field_id: reference.nullish(),
	account_id: reference.nullish(),
});
const outRecurringRequestCompleted = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outRecurringRequestCreated = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outRecurringRequestDestroyed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outRecurringRequestExecuted = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outRecurringRequestFailed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	errors: z.array(z.string()).nullish(),
});
const outRequestArchived = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
	pages: z.array(outPage).nullish(),
});
const outRequestArchivedFailed = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	errors: z.array(z.string()).nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
});
const outRequestBoardColumnChangeFailed = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	errors: z.array(z.string()).nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
});
const outRequestBoardColumn = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	protected: z.boolean().nullish(),
	sorting_position: numeric.nullish(),
});
const outRequestBoardColumnChanged = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
	board_column: outRequestBoardColumn.nullish(),
	board_column_attrs: outRequestBoardColumn.nullish(),
});
const outRequestCompleted = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
	pages: z.array(outPage).nullish(),
});
const outRequestCompletedFailed = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	errors: z.array(z.string()).nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
});
const outRequestCreateFailed = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	errors: z.array(z.string()).nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
});
const outRequestCreated = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
});
const outRequestDestroyFailed = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	errors: z.array(z.string()).nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
});
const outRequestDestroyed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
});
const outRequestDraft = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
});
const outRequestExpired = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
	pages: z.array(outPage).nullish(),
});
const outRequestExported = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
});
const outRequestOwnerReassigned = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
});
const outRequestPublished = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
	pages: z.array(outPage).nullish(),
});
const outRequestPublishedFailed = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	errors: z.array(z.string()).nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
});
const outRequestScheduled = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
	pages: z.array(outPage).nullish(),
});
const outRequestUpdateFailed = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	errors: z.array(z.string()).nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
});
const outRequestUpdated = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
});
const outRequestViewed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	request_id: reference.nullish(),
	account_id: reference.nullish(),
	event_type: z.string().nullish(),
	parameters: z.looseObject({ name: z.string().nullish() }).nullish(),
	client: z
		.looseObject({
			id: reference.nullish(),
			full_name: z.string().nullish(),
			email: z.string().nullish(),
			timezone: z.string().nullish(),
			avatar: z.string().nullish(),
			company_name: z.string().nullish(),
			date_format: z.string().nullish(),
		})
		.nullish(),
	client_company: outClientCompany2.nullish(),
	request: outRequestBaseAttrs.nullish(),
});
const outRequestWaitingForApproval = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
	pages: z.array(outPage).nullish(),
});
const outScheduledRequestFailedToPublish = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	errors: z.array(z.string()).nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
});
const outScheduledRequestPublishedButLimitsExceeded = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	errors: z.array(z.string()).nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	wildcards: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullish(),
	url: z.string().nullish(),
	due: z.string().nullish(),
	expires_after_due: z.boolean().nullish(),
	folder_name: z.string().nullish(),
	passcode_enabled: z.boolean().nullish(),
	share_via_link_enabled: z.boolean().nullish(),
	communication_template_name: z.string().nullish(),
	completion_percentage: numeric.nullish(),
	comments_enabled: z.boolean().nullish(),
	request_template_name: z.string().nullish(),
	owner_name: z.string().nullish(),
	author_name: z.string().nullish(),
	client_status: z.string().nullish(),
	due_date: z.string().nullish(),
	pin_code_enabled: z.boolean().nullish(),
	client: outClientInRequest2.nullish(),
	clients: z.array(outClientInRequest2).nullish(),
});
const outSectionCompleted = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	instruction_text: z.string().nullish(),
	fields_count: numeric.nullish(),
	hidden: z.boolean().nullish(),
	toc_order_label: z.string().nullish(),
	reference_id: reference.nullish(),
	page_reference_id: reference.nullish(),
	fields: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				instruction_text: z.string().nullish(),
				hidden: z.boolean().nullish(),
				repeater_enabled: z.boolean().nullish(),
				required: z.boolean().nullish(),
				type: z.string().nullish(),
				values: z.array(z.string()).nullish(),
				values_flat: z.string().nullish(),
				values_structured: z
					.array(
						z.union([
							z.union([
								outFieldValueScalar,
								outFieldValueOptions,
								outFieldValueAbrVerification,
								outFieldValueAddress,
								outFieldValueButton,
								outFieldValueCurrency,
								outFieldValueDateRange,
								outFieldValueSignature,
								outFieldValueCountry,
								outFieldValueUpload,
								outFieldValueStarRating,
								outFieldValueNumericRating,
								outFieldValueSlider,
								outFieldValueIdentityVerification,
							]),
							z.record(z.string(), z.json()),
						]),
					)
					.nullish(),
				value: z.json().nullish(),
				redacted: z.boolean().nullish(),
				redaction_reason: z.string().nullish(),
				confidential: z.boolean().nullish(),
				section_id: reference.nullish(),
				page_id: reference.nullish(),
				reference_id: reference.nullish(),
				section_reference_id: reference.nullish(),
				page_reference_id: reference.nullish(),
				section_name: z.string().nullish(),
				page_name: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
	page_name: z.string().nullish(),
	page_id: reference.nullish(),
	request: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			wildcards: z
				.record(z.string(), z.union([z.string(), z.array(z.string())]))
				.nullish(),
			url: z.string().nullish(),
			due: z.string().nullish(),
			expires_after_due: z.boolean().nullish(),
			folder_name: z.string().nullish(),
			passcode_enabled: z.boolean().nullish(),
			share_via_link_enabled: z.boolean().nullish(),
			communication_template_name: z.string().nullish(),
			completion_percentage: numeric.nullish(),
			comments_enabled: z.boolean().nullish(),
			request_template_name: z.string().nullish(),
			owner_name: z.string().nullish(),
			author_name: z.string().nullish(),
			client_status: z.string().nullish(),
			due_date: z.string().nullish(),
			pin_code_enabled: z.boolean().nullish(),
			client: outClientInRequest2.nullish(),
			clients: z.array(outClientInRequest2).nullish(),
		})
		.nullish(),
});
const outSignatureCompleted = z.looseObject({
	event_name: z.string().nullish(),
	status: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	instruction_text: z.string().nullish(),
	hidden: z.boolean().nullish(),
	repeater_enabled: z.boolean().nullish(),
	required: z.boolean().nullish(),
	type: z.string().nullish(),
	values: z.array(z.string()).nullish(),
	values_flat: z.string().nullish(),
	values_structured: z
		.array(
			z.union([
				z.union([
					outFieldValueScalar,
					outFieldValueOptions,
					outFieldValueAbrVerification,
					outFieldValueAddress,
					outFieldValueButton,
					outFieldValueCurrency,
					outFieldValueDateRange,
					outFieldValueSignature,
					outFieldValueCountry,
					outFieldValueUpload,
					outFieldValueStarRating,
					outFieldValueNumericRating,
					outFieldValueSlider,
					outFieldValueIdentityVerification,
				]),
				z.record(z.string(), z.json()),
			]),
		)
		.nullish(),
	value: z.json().nullish(),
	redacted: z.boolean().nullish(),
	redaction_reason: z.string().nullish(),
	confidential: z.boolean().nullish(),
	section_id: reference.nullish(),
	page_id: reference.nullish(),
	reference_id: reference.nullish(),
	section_reference_id: reference.nullish(),
	page_reference_id: reference.nullish(),
	section_name: z.string().nullish(),
	page_name: z.string().nullish(),
	request: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			wildcards: z
				.record(z.string(), z.union([z.string(), z.array(z.string())]))
				.nullish(),
			url: z.string().nullish(),
			due: z.string().nullish(),
			expires_after_due: z.boolean().nullish(),
			folder_name: z.string().nullish(),
			passcode_enabled: z.boolean().nullish(),
			share_via_link_enabled: z.boolean().nullish(),
			communication_template_name: z.string().nullish(),
			completion_percentage: numeric.nullish(),
			comments_enabled: z.boolean().nullish(),
			request_template_name: z.string().nullish(),
			owner_name: z.string().nullish(),
			author_name: z.string().nullish(),
			client_status: z.string().nullish(),
			due_date: z.string().nullish(),
			pin_code_enabled: z.boolean().nullish(),
			client: outClientInRequest2.nullish(),
			clients: z.array(outClientInRequest2).nullish(),
		})
		.nullish(),
});
const outSmsDelivered = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	request_id: reference.nullish(),
	account_id: reference.nullish(),
	event_type: z.string().nullish(),
	parameters: z
		.looseObject({
			from: z.string().nullish(),
			phone: z.string().nullish(),
			status: z.string().nullish(),
			subject: z.string().nullish(),
			template_name: z.string().nullish(),
		})
		.nullish(),
	request: outRequestBaseAttrs.nullish(),
	client: outClientInSmsAndEmailAttrs.nullish(),
});
const outSmsFailed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	request_id: reference.nullish(),
	account_id: reference.nullish(),
	event_type: z.string().nullish(),
	parameters: z
		.looseObject({
			from: z.string().nullish(),
			phone: z.string().nullish(),
			status: z.string().nullish(),
			subject: z.string().nullish(),
			template_name: z.string().nullish(),
			error_messages: z.array(z.string()).nullish(),
		})
		.nullish(),
	request: outRequestBaseAttrs.nullish(),
	client: outClientInSmsAndEmailAttrs.nullish(),
});
const outTeamMemberCreateFailed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	date_format: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	full_name: z.string().nullish(),
	last_name: z.string().nullish(),
	language_code: z.string().nullish(),
	phone: z.string().nullish(),
	salutation: z.string().nullish(),
	timezone: z.string().nullish(),
	avatar: z.string().nullish(),
	errors: z.array(z.string()).nullish(),
});
const outTeamMemberCreated = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	date_format: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	full_name: z.string().nullish(),
	last_name: z.string().nullish(),
	language_code: z.string().nullish(),
	phone: z.string().nullish(),
	salutation: z.string().nullish(),
	timezone: z.string().nullish(),
	avatar: z.string().nullish(),
});
const outTeamMemberDestroyFailed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	date_format: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	full_name: z.string().nullish(),
	last_name: z.string().nullish(),
	language_code: z.string().nullish(),
	phone: z.string().nullish(),
	salutation: z.string().nullish(),
	timezone: z.string().nullish(),
	avatar: z.string().nullish(),
	errors: z.array(z.string()).nullish(),
});
const outTeamMemberDestroyed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
});
const outTeamMemberUpdateFailed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	date_format: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	full_name: z.string().nullish(),
	last_name: z.string().nullish(),
	language_code: z.string().nullish(),
	phone: z.string().nullish(),
	salutation: z.string().nullish(),
	timezone: z.string().nullish(),
	avatar: z.string().nullish(),
	errors: z.array(z.string()).nullish(),
});
const outTeamMemberUpdated = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	date_format: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	full_name: z.string().nullish(),
	last_name: z.string().nullish(),
	language_code: z.string().nullish(),
	phone: z.string().nullish(),
	salutation: z.string().nullish(),
	timezone: z.string().nullish(),
	avatar: z.string().nullish(),
});
const outWebhookDeliveryFailed = z.looseObject({
	event_name: z.string().nullish(),
	id: reference.nullish(),
	webhook_id: reference.nullish(),
	webhook_trigger_id: reference.nullish(),
	status: z.string().nullish(),
	error_message: z.string().nullish(),
	webhook_url: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	webhook_trigger: z
		.looseObject({
			id: reference.nullish(),
			rule: z.string().nullish(),
			status: z.string().nullish(),
			executions_count: numeric.nullish(),
			webhook_id: reference.nullish(),
		})
		.nullish(),
});

export const contentsnareEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'requests.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Specifies the maximum number of returned items. Accepted values are 1 through 1000; the default is 200.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Specifies how many items to skip from the beginning. The value must be zero or greater; the default is zero.',
			),
		q: z
			.string()
			.optional()
			.describe(
				'String to search in the values specified in the parameter `q_by[]`',
			),
		q_by: z
			.array(
				z.enum([
					'name',
					'clients.email',
					'clients.full_name',
					'owner.email',
					'owner.full_name',
					'client_companies.name',
					'folder.name',
					'request_template.name',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'Specifies the fields searched by `q`. Omit this parameter to use the default fields. Unknown values return HTTP 422. **Example:** `q_by[]=name&q_by[]=clients.full_name&q_by[]=client_companies.name`',
			),
		filter_by_statuses: z
			.array(
				z.enum([
					'published',
					'scheduled',
					'draft',
					'completed',
					'archived',
					'waiting',
					'expired',
				]),
			)
			.min(1)
			.optional()
			.describe(
				"Filters requests by lifecycle status. A waiting request is published and has reached the company's configured review threshold. Therefore, `published` includes requests returned with `status: waiting`. Use `waiting` to return only that subset.",
			),
		filter_by_due_from: day
			.optional()
			.describe(
				'Earliest due date, `YYYY-MM-DD`, inclusive. A due date has no time and no zone, so the API compares it with no conversion. A request with no due date does not match. A value that is not a date in this form returns HTTP 422.',
			),
		filter_by_due_to: day
			.optional()
			.describe(
				'Latest due date, `YYYY-MM-DD`, inclusive. A due date has no time and no zone, so the API compares it with no conversion. A request with no due date does not match. A value that is not a date in this form returns HTTP 422.',
			),
		filter_by_published_from: day
			.optional()
			.describe(
				'Earliest publish day, `YYYY-MM-DD`, inclusive. The day is in the zone of the token account: the zone of the user, then of the company, then UTC. A request with no publish time does not match. A value that is not a date in this form returns HTTP 422.',
			),
		filter_by_published_to: day
			.optional()
			.describe(
				'Latest publish day, `YYYY-MM-DD`, inclusive. The day is in the zone of the token account: the zone of the user, then of the company, then UTC. A request with no publish time does not match. A value that is not a date in this form returns HTTP 422.',
			),
		filter_by_updated_from: day
			.optional()
			.describe(
				'Earliest day of the last change, `YYYY-MM-DD`, inclusive. The day is in the zone of the token account: the zone of the user, then of the company, then UTC. A change by anyone counts, also a client answer.',
			),
		filter_by_updated_to: day
			.optional()
			.describe(
				'Latest day of the last change, `YYYY-MM-DD`, inclusive. The day is in the zone of the token account: the zone of the user, then of the company, then UTC. A change by anyone counts, also a client answer. A value that is not a date in this form returns HTTP 422.',
			),
		sort_by: z
			.enum(['name', 'due', 'status', 'updated_at'])
			.optional()
			.describe(
				'Specifies the field used for sorting. Unknown values return HTTP 422.',
			),
		sort_direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Specifies direction for sorting'),
		expand: z
			.array(
				z.enum([
					'request_template_name',
					'owner_email',
					'owner_name',
					'published_at',
					'all_fields_completed_at',
					'last_client_field_completed_at',
					'last_team_field_reviewed_at',
					'fields_count',
					'approved_fields_count',
					'done_fields_count',
					'redo_fields_count',
					'clients',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'Includes additional data in the response. Unknown values return HTTP 422.',
			),
	}),
	'requests.get': z.strictObject({ request_id: segment }),
	'requests.getPage': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		page_id: segment,
		include_internal_fields: z
			.boolean()
			.optional()
			.describe(
				'Specifies whether to include fields marked as internal in the response.',
			),
	}),
	'requests.create': z.strictObject({
		body: z
			.strictObject({
				name: text,
				client_assignments: clients,
				request_template_id: key
					.optional()
					.describe('From requestTemplates.list.'),
				pages_data: z
					.array(
						z.strictObject({
							name: text,
							instructions: z.string().nullable().optional(),
							sections_data: z.array(
								z.strictObject({
									name: text,
									instructions: z.string().nullable().optional(),
									questions_data: z
										.array(question)
										.describe(
											'Fields, such as {"question":"Logo","data_type":"single file upload","question_number":1}.',
										),
								}),
							),
						}),
					)
					.min(1)
					.optional()
					.describe('Your own pages, instead of a template.'),
				folder_id: key.optional(),
				owner_id: key
					.optional()
					.describe(
						'Team member, from teamMembers.list. Reminder emails to the client come from them.',
					),
				instruction_text: z.string().optional(),
				due: day.optional().describe('The default is 14 days from now.'),
				comments_enabled: z.boolean().optional(),
			})
			.refine(
				(v) =>
					(v.request_template_id !== undefined) !==
					(v.pages_data !== undefined),
				{
					path: ['request_template_id'],
					message: 'Send request_template_id or pages_data',
				},
			),
	}),
	'requests.duplicate': z.strictObject({
		request_id: segment,
		body: z.strictObject({
			include_answers: z.boolean(),
			name: text.optional(),
			due: day.optional(),
		}),
	}),
	'requests.update': z.strictObject({
		request_id: segment,
		body: some({
			name: text.optional(),
			folder_id: key.optional(),
			board_column_id: key
				.nullable()
				.optional()
				.describe('null takes it off the board.'),
			instruction_text: z.string().optional(),
			show_instruction: z.boolean().optional(),
			comments_enabled: z.boolean().optional(),
		}),
	}),
	'requests.setOwner': z.strictObject({
		request_id: segment,
		body: z.strictObject({
			owner_id: key.describe('Team member, from teamMembers.list.'),
		}),
	}),
	'requests.setSchedule': z.strictObject({
		request_id: segment,
		body: some({
			due: day
				.nullable()
				.optional()
				.describe('null clears it. A published request needs one.'),
			expires_after_due: z
				.boolean()
				.optional()
				.describe(
					'true completes the request once the due date passes, and the client loses access. Publishing it again with a later date reopens it.',
				),
			communication_template_id: key
				.nullable()
				.optional()
				.describe('From communicationSchedules.list.'),
		}),
	}),
	'requests.setClients': z.strictObject({
		request_id: segment,
		body: z.strictObject({ client_assignments: clients }),
	}),
	'requests.setLinkAccess': z.strictObject({
		request_id: segment,
		body: some({
			share_via_link_enabled: z.boolean().optional(),
			passcode_enabled: z.boolean().optional(),
		}),
	}),
	'requests.publish': z.strictObject({
		request_id: segment,
		body: z.strictObject({}).optional(),
	}),
	'requests.unpublish': z.strictObject({
		request_id: segment,
		body: z.strictObject({}).optional(),
	}),
	'requests.complete': z.strictObject({
		request_id: segment,
		body: z.strictObject({}).optional(),
	}),
	'requests.archive': z.strictObject({
		request_id: segment,
		body: z.strictObject({}).optional(),
	}),
	'requests.delete': z.strictObject({ request_id: segment }),
	'requests.addPage': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		body: some({
			name: text.optional(),
			source_template_id: key.optional().describe('From pageTemplates.list.'),
		}),
	}),
	'requests.addSection': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		page_id: segment.describe(
			'Page ID returned by the Partner API. It must begin with `pag_` and belong to the request.',
		),
		body: some({
			name: text.optional(),
			source_template_id: key
				.optional()
				.describe('From sectionTemplates.list.'),
			compressed: z.boolean().optional(),
		}),
	}),
	'review.approveRequest': z.strictObject({ request_id: segment }),
	'review.submitRequest': z.strictObject({ request_id: segment }),
	'review.approvePage': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		page_id: segment,
	}),
	'review.submitPage': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		page_id: segment,
	}),
	'review.approveSection': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		section_id: segment,
	}),
	'review.submitSection': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		section_id: segment,
	}),
	'review.setFieldStatus': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		field_id: segment,
		body: z
			.strictObject({
				status: z.enum(['approved', 'done', 'redo', 'todo']),
				rejection_comment: z
					.string()
					.optional()
					.describe('Only with redo. An empty text removes the comment.'),
			})
			.refine((v) => v.rejection_comment === undefined || v.status === 'redo', {
				path: ['rejection_comment'],
				message: 'Only with status redo',
			}),
	}),
	'requests.runIntegrations': z.strictObject({
		request_id: segment,
		body: z.strictObject({
			force: z
				.boolean()
				.describe(
					'false runs nothing if a client with the same email exists in the other app already, but can miss one. true runs everything without that check, and can create duplicates.',
				),
		}),
	}),
	'requestFields.create': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		section_id: segment.describe(
			'Section ID returned by the Partner API. It must begin with `sec_` and belong to the request.',
		),
		body: z
			.strictObject({
				type: fieldType,
				...field,
				name: text,
				options: newOptions,
				columns: z
					.array(newColumn)
					.min(1)
					.max(50)
					.optional()
					.describe('The columns of a table.'),
				internal: z
					.boolean()
					.optional()
					.describe('true hides it from the client.'),
				restricted: z
					.boolean()
					.optional()
					.describe('true limits who in the team can read the answers.'),
			})
			.refine(columnsFit, columnsWrong),
	}),
	'requestFields.update': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the request.',
		),
		body: some(field),
	}),
	'requestFields.changeOptions': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the request.',
		),
		body: z.strictObject({ options: optionChanges }),
	}),
	'requestFields.setAccess': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the request.',
		),
		body: some({
			internal: z.boolean().optional(),
			restricted: z.boolean().optional(),
		}),
	}),
	'requestFields.setAnswers': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the request.',
		),
		body: z.strictObject({ answers }),
	}),
	'requestFields.delete': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the request.',
		),
		force: z
			.boolean()
			.optional()
			.describe('true deletes it even when it holds answers.'),
	}),
	'requestColumns.create': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		field_id: segment.describe(
			'Table field ID returned by the Partner API. It must begin with `fld_` and belong to the request.',
		),
		body: z.strictObject({
			type: columnType,
			...column,
			name: text,
			options: newOptions,
			position: z.number().int().min(0).optional(),
		}),
	}),
	'requestColumns.update': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		field_id: segment.describe(
			'Table field ID returned by the Partner API. It must begin with `fld_` and belong to the request.',
		),
		column_id: segment.describe(
			'Column ID returned by the Partner API. It must begin with `fcl_` and belong to the table field.',
		),
		body: some(column),
	}),
	'requestColumns.changeOptions': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		field_id: segment.describe(
			'Table field ID returned by the Partner API. It must begin with `fld_` and belong to the request.',
		),
		column_id: segment.describe(
			'Column ID returned by the Partner API. It must begin with `fcl_` and belong to the table field.',
		),
		body: z.strictObject({ options: optionChanges }),
	}),
	'requestColumns.delete': z.strictObject({
		request_id: segment.describe(
			'Live request ID returned by the Partner API. It must begin with `req_`.',
		),
		field_id: segment.describe(
			'Table field ID returned by the Partner API. It must begin with `fld_` and belong to the request.',
		),
		column_id: segment.describe(
			'Column ID returned by the Partner API. It must begin with `fcl_` and belong to the table field.',
		),
		force: z
			.boolean()
			.optional()
			.describe('true deletes it even when it holds answers.'),
	}),
	'requestTemplateFields.create': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		section_id: segment.describe(
			'Section ID returned by the Partner API. It must begin with `sec_` and belong to the template.',
		),
		body: z
			.strictObject({
				type: fieldType,
				...field,
				name: text,
				options: newOptions,
				columns: z
					.array(newColumn)
					.min(1)
					.max(50)
					.optional()
					.describe('The columns of a table.'),
				internal: z
					.boolean()
					.optional()
					.describe('true hides it from the client.'),
				restricted: z
					.boolean()
					.optional()
					.describe('true limits who in the team can read the answers.'),
			})
			.refine(columnsFit, columnsWrong),
	}),
	'requestTemplateFields.update': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		body: some(field),
	}),
	'requestTemplateFields.changeOptions': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		body: z.strictObject({ options: optionChanges }),
	}),
	'requestTemplateFields.setAccess': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		body: some({
			internal: z.boolean().optional(),
			restricted: z.boolean().optional(),
		}),
	}),
	'requestTemplateFields.setAnswers': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		body: z.strictObject({ answers }),
	}),
	'requestTemplateFields.delete': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		force: z
			.boolean()
			.optional()
			.describe('true deletes it even when it holds answers.'),
	}),
	'requestTemplateColumns.create': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Table field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		body: z.strictObject({
			type: columnType,
			...column,
			name: text,
			options: newOptions,
			position: z.number().int().min(0).optional(),
		}),
	}),
	'requestTemplateColumns.update': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Table field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		column_id: segment.describe(
			'Column ID returned by the Partner API. It must begin with `fcl_` and belong to the table field.',
		),
		body: some(column),
	}),
	'requestTemplateColumns.changeOptions': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Table field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		column_id: segment.describe(
			'Column ID returned by the Partner API. It must begin with `fcl_` and belong to the table field.',
		),
		body: z.strictObject({ options: optionChanges }),
	}),
	'requestTemplateColumns.delete': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Table field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		column_id: segment.describe(
			'Column ID returned by the Partner API. It must begin with `fcl_` and belong to the table field.',
		),
		force: z
			.boolean()
			.optional()
			.describe('true deletes it even when it holds answers.'),
	}),
	'pageTemplateFields.create': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		section_id: segment.describe(
			'Section ID returned by the Partner API. It must begin with `sec_` and belong to the template.',
		),
		body: z
			.strictObject({
				type: fieldType,
				...field,
				name: text,
				options: newOptions,
				columns: z
					.array(newColumn)
					.min(1)
					.max(50)
					.optional()
					.describe('The columns of a table.'),
				internal: z
					.boolean()
					.optional()
					.describe('true hides it from the client.'),
				restricted: z
					.boolean()
					.optional()
					.describe('true limits who in the team can read the answers.'),
			})
			.refine(columnsFit, columnsWrong),
	}),
	'pageTemplateFields.update': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		body: some(field),
	}),
	'pageTemplateFields.changeOptions': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		body: z.strictObject({ options: optionChanges }),
	}),
	'pageTemplateFields.setAccess': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		body: some({
			internal: z.boolean().optional(),
			restricted: z.boolean().optional(),
		}),
	}),
	'pageTemplateFields.setAnswers': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		body: z.strictObject({ answers }),
	}),
	'pageTemplateFields.delete': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		force: z
			.boolean()
			.optional()
			.describe('true deletes it even when it holds answers.'),
	}),
	'pageTemplateColumns.create': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Table field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		body: z.strictObject({
			type: columnType,
			...column,
			name: text,
			options: newOptions,
			position: z.number().int().min(0).optional(),
		}),
	}),
	'pageTemplateColumns.update': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Table field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		column_id: segment.describe(
			'Column ID returned by the Partner API. It must begin with `fcl_` and belong to the table field.',
		),
		body: some(column),
	}),
	'pageTemplateColumns.changeOptions': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Table field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		column_id: segment.describe(
			'Column ID returned by the Partner API. It must begin with `fcl_` and belong to the table field.',
		),
		body: z.strictObject({ options: optionChanges }),
	}),
	'pageTemplateColumns.delete': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Table field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		column_id: segment.describe(
			'Column ID returned by the Partner API. It must begin with `fcl_` and belong to the table field.',
		),
		force: z
			.boolean()
			.optional()
			.describe('true deletes it even when it holds answers.'),
	}),
	'sectionTemplateFields.create': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		body: z
			.strictObject({
				type: fieldType,
				...field,
				name: text,
				options: newOptions,
				columns: z
					.array(newColumn)
					.min(1)
					.max(50)
					.optional()
					.describe('The columns of a table.'),
				internal: z
					.boolean()
					.optional()
					.describe('true hides it from the client.'),
				restricted: z
					.boolean()
					.optional()
					.describe('true limits who in the team can read the answers.'),
			})
			.refine(columnsFit, columnsWrong),
	}),
	'sectionTemplateFields.update': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		body: some(field),
	}),
	'sectionTemplateFields.changeOptions': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		body: z.strictObject({ options: optionChanges }),
	}),
	'sectionTemplateFields.setAccess': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		body: some({
			internal: z.boolean().optional(),
			restricted: z.boolean().optional(),
		}),
	}),
	'sectionTemplateFields.setAnswers': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		body: z.strictObject({ answers }),
	}),
	'sectionTemplateFields.delete': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		force: z
			.boolean()
			.optional()
			.describe('true deletes it even when it holds answers.'),
	}),
	'sectionTemplateColumns.create': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Table field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		body: z.strictObject({
			type: columnType,
			...column,
			name: text,
			options: newOptions,
			position: z.number().int().min(0).optional(),
		}),
	}),
	'sectionTemplateColumns.update': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Table field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		column_id: segment.describe(
			'Column ID returned by the Partner API. It must begin with `fcl_` and belong to the table field.',
		),
		body: some(column),
	}),
	'sectionTemplateColumns.changeOptions': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Table field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		column_id: segment.describe(
			'Column ID returned by the Partner API. It must begin with `fcl_` and belong to the table field.',
		),
		body: z.strictObject({ options: optionChanges }),
	}),
	'sectionTemplateColumns.delete': z.strictObject({
		template_id: segment.describe(
			'Template ID returned by the Partner API. It must begin with `rtp_` and identify a template of your company.',
		),
		field_id: segment.describe(
			'Table field ID returned by the Partner API. It must begin with `fld_` and belong to the template.',
		),
		column_id: segment.describe(
			'Column ID returned by the Partner API. It must begin with `fcl_` and belong to the table field.',
		),
		force: z
			.boolean()
			.optional()
			.describe('true deletes it even when it holds answers.'),
	}),
	'comments.list': z.strictObject({
		request_id: segment,
		field_id: identifier
			.optional()
			.describe('Returns only the comments of this field of the request.'),
		unread: z
			.boolean()
			.optional()
			.describe(
				'With `true`, returns only the comments that the token account has not read. A request that is not published has no unread comment, as in the web app, so the list is empty.',
			),
		from: moment
			.optional()
			.describe(
				'Returns only comments at or after this time. Use ISO 8601 with a zone. The default is 90 days before `to`.',
			),
		to: moment
			.optional()
			.describe(
				'Returns only comments before this time. Use ISO 8601 with a zone. The default is the time of the call. The window is at most 90 days.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page size, from 1 to 50. The default is 50.'),
		cursor: z
			.string()
			.optional()
			.describe(
				'The `next_cursor` value of the earlier response. The call uses the window of the cursor. Send the same `field_id` and `unread` as the earlier call.',
			),
	}),
	'comments.listUnread': z.strictObject({
		days: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Number of days back from the time of the call, from 1 to 90. The default is 3, so a read on a Monday covers Friday and the weekend.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page size, from 1 to 50. The default is 50.'),
		cursor: z
			.string()
			.optional()
			.describe(
				'The `next_cursor` value of the earlier response. The call uses the window start of the cursor and ignores `days`. Send the same `client_id` as the earlier call.',
			),
		client_id: identifier
			.optional()
			.describe(
				'The `acc_` id of a client of the company. Returns only the comments of the requests of that client. A comment of a team member on such a request is also in the list. An id that is not a client of the company gives a 404 response.',
			),
	}),
	'comments.reply': z.strictObject({
		request_id: segment,
		field_id: segment,
		body: z.strictObject({
			comment: z.strictObject({
				text,
				internal: z
					.literal(false)
					.describe('Always false, so that the client sees it.'),
			}),
		}),
	}),
	'comments.addNote': z.strictObject({
		request_id: segment,
		field_id: segment,
		body: z.strictObject({
			comment: z.strictObject({
				text,
				internal: z.literal(true).describe('Always true.'),
			}),
		}),
	}),
	'comments.markRead': z.strictObject({
		body: z.strictObject({ comment_ids: z.array(text).min(1) }),
	}),
	'comments.markAllRead': z.strictObject({}),
	'clients.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Specifies the maximum number of returned items. Accepted values are 1 through 1000; the default is 200.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Specifies how many items to skip from the beginning. The value must be zero or greater; the default is zero.',
			),
		include_external: z
			.boolean()
			.optional()
			.describe('Specifies whether to return clients from external sources.'),
		q: z
			.string()
			.optional()
			.describe(
				'String to search in the values specified in the parameter `q_by[]`',
			),
		q_by: z
			.array(z.enum(['client_companies.name', 'email', 'full_name', 'phone']))
			.min(1)
			.optional()
			.describe(
				'Specifies the fields searched by `q`. Omit this parameter to use the default fields. Unknown values return HTTP 422. **Example:** `q_by[]=email&q_by[]=full_name`',
			),
		filter_by_email: z
			.string()
			.optional()
			.describe(
				'Exact email filter. Matches the full email value case-insensitively; use q/q_by[] for substring search.',
			),
		filter_by_full_name: z
			.string()
			.optional()
			.describe(
				'Exact full name filter. Matches the full client name value; use q/q_by[] for substring search.',
			),
		filter_by_phone: z
			.string()
			.optional()
			.describe(
				'Exact phone filter. Matches the full phone value; use q/q_by[] for substring search.',
			),
		sort_by: z
			.enum(['client_companies.name', 'email', 'full_name', 'phone'])
			.optional()
			.describe(
				'Specifies the field used for sorting. Unknown values return HTTP 422.',
			),
		sort_direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Specifies direction for sorting'),
	}),
	'clients.get': z.strictObject({ client_id: segment }),
	'clients.create': z.strictObject({
		body: z.strictObject({
			...person,
			email,
			company_name: z
				.string()
				.optional()
				.describe(
					'Links the client to this company, and creates it if needed.',
				),
		}),
	}),
	'clients.update': z.strictObject({ client_id: segment, body: some(person) }),
	'clients.setCompanies': z.strictObject({
		client_id: segment,
		body: z.strictObject({
			client_companies: z
				.array(
					z.strictObject({
						name: text.describe(
							'Exactly as clients.get shows it, upper and lower case too.',
						),
						remove: z.literal(true).optional(),
					}),
				)
				.min(1)
				.refine(
					(v) => new Set(v.map((c) => c.remove)).size === 1,
					'Send companies to keep, or companies to remove',
				),
		}),
	}),
	'clients.changeEmail': z.strictObject({
		client_id: segment,
		body: z.strictObject({ email }),
	}),
	'clients.delete': z.strictObject({ client_id: segment }),
	'clientCompanies.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Specifies the maximum number of returned items. Accepted values are 1 through 1000; the default is 200.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Specifies how many items to skip from the beginning. The value must be zero or greater; the default is zero.',
			),
		q: z
			.string()
			.optional()
			.describe(
				'String to search in the values specified in the parameter `q_by[]`',
			),
		q_by: z
			.array(z.enum(['name']))
			.min(1)
			.optional()
			.describe(
				'Specifies the fields searched by `q`. Omit this parameter to use the default fields. Unknown values return HTTP 422. **Example:** `q_by[]=name`',
			),
		sort_by: z
			.enum(['name'])
			.optional()
			.describe(
				'Specifies the field used for sorting. Unknown values return HTTP 422.',
			),
		sort_direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Specifies direction for sorting'),
	}),
	'requestTemplates.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Specifies the maximum number of returned items. Accepted values are 1 through 1000; the default is 200.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Specifies how many items to skip from the beginning. The value must be zero or greater; the default is zero.',
			),
		filter_by_source: z
			.enum(['company', 'built_in', 'shared'])
			.optional()
			.describe(
				'Filters templates by source. Omit this parameter to include every accessible source. Supported values: `company`, `built_in`, `shared`. The `shared` source returns no communication templates for communication template endpoints.',
			),
	}),
	'requestTemplates.get': z.strictObject({
		template_id: segment,
		include_internal_fields: z
			.boolean()
			.optional()
			.describe(
				'Specifies whether to include fields marked as internal in the response.',
			),
	}),
	'pageTemplates.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Specifies the maximum number of returned items. Accepted values are 1 through 1000; the default is 200.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Specifies how many items to skip from the beginning. The value must be zero or greater; the default is zero.',
			),
		filter_by_source: z
			.enum(['company', 'built_in', 'shared'])
			.optional()
			.describe(
				'Filters templates by source. Omit this parameter to include every accessible source. Supported values: `company`, `built_in`, `shared`. The `shared` source returns no communication templates for communication template endpoints.',
			),
	}),
	'pageTemplates.get': z.strictObject({
		template_id: segment,
		include_internal_fields: z
			.boolean()
			.optional()
			.describe(
				'Specifies whether to include fields marked as internal in the response.',
			),
	}),
	'sectionTemplates.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Specifies the maximum number of returned items. Accepted values are 1 through 1000; the default is 200.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Specifies how many items to skip from the beginning. The value must be zero or greater; the default is zero.',
			),
		filter_by_source: z
			.enum(['company', 'built_in', 'shared'])
			.optional()
			.describe(
				'Filters templates by source. Omit this parameter to include every accessible source. Supported values: `company`, `built_in`, `shared`. The `shared` source returns no communication templates for communication template endpoints.',
			),
	}),
	'sectionTemplates.get': z.strictObject({
		template_id: segment,
		include_internal_fields: z
			.boolean()
			.optional()
			.describe(
				'Specifies whether to include fields marked as internal in the response.',
			),
	}),
	'requestTemplates.create': z.strictObject({
		body: z.strictObject({
			source_id: key.describe('The request.'),
			name: text,
			description: z.string(),
		}),
	}),
	'requestTemplates.share': z.strictObject({ template_id: segment }),
	'communicationSchedules.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Specifies the maximum number of returned items. Accepted values are 1 through 1000; the default is 200.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Specifies how many items to skip from the beginning. The value must be zero or greater; the default is zero.',
			),
		filter_by_source: z
			.enum(['company', 'built_in', 'shared'])
			.optional()
			.describe(
				'Filters templates by source. Omit this parameter to include every accessible source. Supported values: `company`, `built_in`, `shared`. The `shared` source returns no communication templates for communication template endpoints.',
			),
	}),
	'folders.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Specifies the maximum number of returned items. Accepted values are 1 through 1000; the default is 200.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Specifies how many items to skip from the beginning. The value must be zero or greater; the default is zero.',
			),
	}),
	'boardColumns.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Specifies the maximum number of returned items. Accepted values are 1 through 1000; the default is 200.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Specifies how many items to skip from the beginning. The value must be zero or greater; the default is zero.',
			),
	}),
	'activities.list': z.strictObject({
		request_id: identifier
			.optional()
			.describe('Returns only events of this request.'),
		event_names: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Returns only events with these names, at most 50.'),
		from: moment
			.optional()
			.describe(
				'Returns only events at or after this time. Use ISO 8601 with a zone.',
			),
		to: moment
			.optional()
			.describe(
				'Returns only events at or before this time. Use ISO 8601 with a zone.',
			),
		q: z
			.string()
			.optional()
			.describe(
				'Finds this text in the event name and in the status, name, full name, email, phone, text, rejection message and error messages of the event. It needs `request_id`, or `from` within 30 days of `to`. With no `to`, the range ends now.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page size, from 1 to 50. The default is 50.'),
		cursor: z
			.string()
			.optional()
			.describe('The `next_cursor` value of the earlier response.'),
	}),
	'teamMembers.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Specifies the maximum number of returned items. Accepted values are 1 through 1000; the default is 200.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Specifies how many items to skip from the beginning. The value must be zero or greater; the default is zero.',
			),
		q: z
			.string()
			.optional()
			.describe(
				'String to search in the values specified in the parameter `q_by[]`',
			),
		q_by: z
			.array(z.enum(['email', 'full_name', 'phone', 'role']))
			.min(1)
			.optional()
			.describe(
				'Specifies the fields searched by `q`. Omit this parameter to use the default fields. Unknown values return HTTP 422. **Example:** `q_by[]=full_name&q_by[]=phone`',
			),
		sort_by: z
			.enum(['email', 'full_name', 'phone', 'role'])
			.optional()
			.describe(
				'Specifies the field used for sorting. Unknown values return HTTP 422.',
			),
		sort_direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Specifies direction for sorting'),
	}),
	'teamMembers.get': z.strictObject({ member_id: segment }),
	'teamMembers.invite': z.strictObject({
		body: z.strictObject({
			email,
			full_name: text,
			role,
			personal_message: z.string().optional(),
			phone: z.string().optional(),
		}),
	}),
	'teamMembers.update': z.strictObject({
		member_id: segment,
		body: some({ role: role.optional(), active: z.boolean().optional() }),
	}),
	'teamMembers.delete': z.strictObject({ member_id: segment }),
	'webhooks.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Specifies the maximum number of returned items. Accepted values are 1 through 1000; the default is 200.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Specifies how many items to skip from the beginning. The value must be zero or greater; the default is zero.',
			),
	}),
	'webhooks.get': z.strictObject({ webhook_id: segment }),
	'webhooks.getExamples': z.strictObject({ body: z.strictObject({ event }) }),
	'webhooks.create': z.strictObject({
		body: z.strictObject({
			webhook: z.strictObject({
				url: z
					.url({ protocol: /^https$/ })
					.refine(
						(v) => !v.includes('***'),
						'Enter the real address. *** stands for a hidden part',
					),
				subscriptions: z.array(event).min(1),
				enabled: z.boolean().optional(),
				include_confidential_content: z
					.literal(false)
					.describe(
						'Always false, so that restricted answers stay in Content Snare.',
					),
			}),
		}),
	}),
	'webhooks.update': z.strictObject({
		webhook_id: segment,
		body: z.strictObject({
			webhook: some({
				url: z
					.url({ protocol: /^https$/ })
					.refine(
						(v) => !v.includes('***'),
						'Enter the real address. *** stands for a hidden part',
					)
					.optional(),
				subscriptions: z.array(event).min(1).optional(),
				enabled: z.boolean().optional(),
				include_confidential_content: z
					.literal(false)
					.optional()
					.describe(
						'Always false. Needed with a new url, so that restricted answers stay in Content Snare.',
					),
			}).refine(
				(v) => v.url === undefined || v.include_confidential_content === false,
				{
					path: ['include_confidential_content'],
					message: 'Send false with a new url',
				},
			),
		}),
	}),
	'webhooks.delete': z.strictObject({ webhook_id: segment }),
};
export const contentsnareEndpointOutputSchemas = {
	'account.get': outCurrentApiIdentity,
	'requests.list': z.looseObject({
		pagination: outPaginationRequests.nullish(),
		results: z.array(outIndexRequestWithExpand),
	}),
	'requests.get': outShowRequest,
	'requests.getPage': outTab,
	'requests.create': outCreatedOrUpdatedRequest,
	'requests.duplicate': outDuplicatedRequest,
	'requests.update': outCreatedOrUpdatedRequest,
	'requests.setOwner': outCreatedOrUpdatedRequest,
	'requests.setSchedule': outCreatedOrUpdatedRequest,
	'requests.setClients': outCreatedOrUpdatedRequest,
	'requests.setLinkAccess': outCreatedOrUpdatedRequest,
	'requests.publish': outCreatedOrUpdatedRequest,
	'requests.unpublish': outCreatedOrUpdatedRequest,
	'requests.complete': outCreatedOrUpdatedRequest,
	'requests.archive': outCreatedOrUpdatedRequest,
	'requests.delete': z.null(),
	'requests.addPage': outTab,
	'requests.addSection': outSection,
	'review.approveRequest': z.null(),
	'review.submitRequest': z.null(),
	'review.approvePage': z.null(),
	'review.submitPage': z.null(),
	'review.approveSection': z.null(),
	'review.submitSection': z.null(),
	'review.setFieldStatus': outReviewedField,
	'requests.runIntegrations': z.null(),
	'requestFields.create': outTemplateField,
	'requestFields.update': outTemplateField,
	'requestFields.changeOptions': outTemplateField,
	'requestFields.setAccess': outTemplateField,
	'requestFields.setAnswers': outTemplateField,
	'requestFields.delete': z.null(),
	'requestColumns.create': outPartnerFieldColumn,
	'requestColumns.update': outPartnerFieldColumn,
	'requestColumns.changeOptions': outPartnerFieldColumn,
	'requestColumns.delete': z.null(),
	'requestTemplateFields.create': outTemplateField,
	'requestTemplateFields.update': outTemplateField,
	'requestTemplateFields.changeOptions': outTemplateField,
	'requestTemplateFields.setAccess': outTemplateField,
	'requestTemplateFields.setAnswers': outTemplateField,
	'requestTemplateFields.delete': z.null(),
	'requestTemplateColumns.create': outPartnerFieldColumn,
	'requestTemplateColumns.update': outPartnerFieldColumn,
	'requestTemplateColumns.changeOptions': outPartnerFieldColumn,
	'requestTemplateColumns.delete': z.null(),
	'pageTemplateFields.create': outTemplateField,
	'pageTemplateFields.update': outTemplateField,
	'pageTemplateFields.changeOptions': outTemplateField,
	'pageTemplateFields.setAccess': outTemplateField,
	'pageTemplateFields.setAnswers': outTemplateField,
	'pageTemplateFields.delete': z.null(),
	'pageTemplateColumns.create': outPartnerFieldColumn,
	'pageTemplateColumns.update': outPartnerFieldColumn,
	'pageTemplateColumns.changeOptions': outPartnerFieldColumn,
	'pageTemplateColumns.delete': z.null(),
	'sectionTemplateFields.create': outTemplateField,
	'sectionTemplateFields.update': outTemplateField,
	'sectionTemplateFields.changeOptions': outTemplateField,
	'sectionTemplateFields.setAccess': outTemplateField,
	'sectionTemplateFields.setAnswers': outTemplateField,
	'sectionTemplateFields.delete': z.null(),
	'sectionTemplateColumns.create': outPartnerFieldColumn,
	'sectionTemplateColumns.update': outPartnerFieldColumn,
	'sectionTemplateColumns.changeOptions': outPartnerFieldColumn,
	'sectionTemplateColumns.delete': z.null(),
	'comments.list': z.looseObject({
		results: z.array(outComment),
		window: z
			.looseObject({ from: z.string().nullish(), to: z.string().nullish() })
			.nullish(),
		comments_enabled: z.boolean().nullish(),
		next_cursor: z.string().nullish(),
	}),
	'comments.listUnread': z.looseObject({
		results: z.array(outUnreadComment),
		window: z
			.looseObject({ from: z.string().nullish(), to: z.string().nullish() })
			.nullish(),
		next_cursor: z.string().nullish(),
	}),
	'comments.reply': outCommentCreated,
	'comments.addNote': outCommentCreated,
	'comments.markRead': z.null(),
	'comments.markAllRead': z.null(),
	'clients.list': z.looseObject({
		pagination: outPaginationClients.nullish(),
		results: z.array(outClient),
	}),
	'clients.get': outClient,
	'clients.create': outClient,
	'clients.update': outClient,
	'clients.setCompanies': outClient,
	'clients.changeEmail': outClient,
	'clients.delete': z.null(),
	'clientCompanies.list': z.looseObject({
		pagination: outPaginationClientCompanies.nullish(),
		results: z.array(outClientCompany),
	}),
	'requestTemplates.list': z.looseObject({
		pagination: outPaginationTemplates.nullish(),
		results: z.array(outRequestTemplate),
	}),
	'requestTemplates.get': outRequestTemplateShow,
	'pageTemplates.list': z.looseObject({
		pagination: outPaginationTemplates.nullish(),
		results: z.array(outTabTemplate),
	}),
	'pageTemplates.get': outPageTemplateShow,
	'sectionTemplates.list': z.looseObject({
		pagination: outPaginationTemplates.nullish(),
		results: z.array(outSectionTemplate),
	}),
	'sectionTemplates.get': outSectionTemplateShow,
	'requestTemplates.create': outRequestTemplate,
	'requestTemplates.share': outRequestTemplateShare,
	'communicationSchedules.list': z.looseObject({
		pagination: outPaginationTemplates.nullish(),
		results: z.array(outCommunicationTemplate),
	}),
	'folders.list': z.looseObject({
		pagination: outPagination.nullish(),
		results: z.array(outFolder),
	}),
	'boardColumns.list': z.looseObject({
		pagination: outPagination.nullish(),
		results: z.array(outBoardColumn),
	}),
	'activities.list': z.looseObject({
		next_cursor: z.string().nullish(),
		results: z.array(outActivity),
	}),
	'teamMembers.list': z.looseObject({
		pagination: outPaginationTeamMembers.nullish(),
		results: z.array(outTeamMember),
	}),
	'teamMembers.get': outTeamMember,
	'teamMembers.invite': outTeamMember,
	'teamMembers.update': outTeamMember,
	'teamMembers.delete': z.null(),
	'webhooks.list': z.looseObject({
		pagination: outPagination.nullish(),
		results: z.array(outWebhook),
	}),
	'webhooks.get': outWebhook,
	'webhooks.getExamples': z.array(
		z.union([
			outAllFieldsCompleted,
			outClientCreateFailed,
			outClientCreated,
			outClientDestroyFailed,
			outClientDestroyed,
			outClientPortalGroupCreated,
			outClientPortalGroupDestroyed,
			outClientPortalGroupUpdated,
			outClientPortalViewed,
			outClientUpdateFailed,
			outClientUpdated,
			outCommentCreateFailed,
			outCommentCreated2,
			outEmailBounced,
			outEmailDelivered,
			outEmailSpamComplained,
			outFieldApproved,
			outFieldCompleted,
			outFieldRejected,
			outIdVerificationAssetsRedacted,
			outIdVerificationClientMarkReset,
			outIdVerificationClientMarkedNotProceeding,
			outIdVerificationClientMarkedProceeding,
			outIdVerificationCompleted,
			outIdVerificationMonitoringUpdated,
			outIntegrationActionFailed,
			outIntegrationActionSucceeded,
			outInternalCommentCreated,
			outPageCompleted,
			outProductItemAutoPurchase,
			outProductItemExhausted,
			outProductItemManualPurchase,
			outProductItemPurchaseFailed,
			outProductItemReturned,
			outProductItemUsed,
			outRecurringRequestCompleted,
			outRecurringRequestCreated,
			outRecurringRequestDestroyed,
			outRecurringRequestExecuted,
			outRecurringRequestFailed,
			outRequestArchived,
			outRequestArchivedFailed,
			outRequestBoardColumnChangeFailed,
			outRequestBoardColumnChanged,
			outRequestCompleted,
			outRequestCompletedFailed,
			outRequestCreateFailed,
			outRequestCreated,
			outRequestDestroyFailed,
			outRequestDestroyed,
			outRequestDraft,
			outRequestExpired,
			outRequestExported,
			outRequestOwnerReassigned,
			outRequestPublished,
			outRequestPublishedFailed,
			outRequestScheduled,
			outRequestUpdateFailed,
			outRequestUpdated,
			outRequestViewed,
			outRequestWaitingForApproval,
			outScheduledRequestFailedToPublish,
			outScheduledRequestPublishedButLimitsExceeded,
			outSectionCompleted,
			outSignatureCompleted,
			outSmsDelivered,
			outSmsFailed,
			outTeamMemberCreateFailed,
			outTeamMemberCreated,
			outTeamMemberDestroyFailed,
			outTeamMemberDestroyed,
			outTeamMemberUpdateFailed,
			outTeamMemberUpdated,
			outWebhookDeliveryFailed,
		]),
	),
	'webhooks.create': outWebhook,
	'webhooks.update': outWebhook,
	'webhooks.delete': z.null(),
};
