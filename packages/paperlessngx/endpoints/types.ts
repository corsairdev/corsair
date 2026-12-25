import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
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

const ACCESS = [
	'view_users',
	'view_groups',
	'change_users',
	'change_groups',
] as const;

const ocrTemplateZoneRequestInput = z.strictObject({
	name: z.string().min(1).max(128).describe('Name'),
	target: z
		.enum(['custom_field', 'title', 'asn', 'created'])
		.optional()
		.describe(
			'Where the extracted value is written: a custom field, or a built-in document field (title, ASN, created date)',
		),
	custom_field: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe("Target custom field (only used when target is 'custom_field')"),
	page: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Page (1 = first, -1 = last; blank = first page)'),
	x: z.number().int().min(0).describe('Left edge (px)'),
	y: z.number().int().min(0).describe('Top edge (px)'),
	width: z.number().int().min(1).describe('Zone width (px)'),
	height: z.number().int().min(1).describe('Zone height (px)'),
	ocr_language: z
		.string()
		.min(1)
		.max(32)
		.optional()
		.describe("Tesseract language code(s), e.g. 'deu+eng'"),
	transform: z
		.enum([
			'none',
			'strip',
			'uppercase',
			'lowercase',
			'numeric',
			'strip_punctuation',
			'date',
			'qr_code',
		])
		.optional(),
	date_format: z
		.string()
		.max(64)
		.optional()
		.describe(
			"Python strptime format for the 'Parse date' transform (e.g. %d.%m.%Y). Blank = auto-detect.",
		),
	order: z.number().int().min(0).optional().describe('Lower numbers go first'),
	zone_source_width: z
		.number()
		.int()
		.min(0)
		.nullable()
		.optional()
		.describe(
			'Width of the page image this zone was drawn on (px). Falls back to template source_width if unset.',
		),
	zone_source_height: z
		.number()
		.int()
		.min(0)
		.nullable()
		.optional()
		.describe(
			'Height of the page image this zone was drawn on (px). Falls back to template source_height if unset.',
		),
	validation_regex: z
		.string()
		.max(256)
		.optional()
		.describe(
			'Optional regex pattern. Extracted text is only accepted if it fully matches.',
		),
});
const ocrTemplateZoneTestRequestInput = z.strictObject({
	name: z.string().min(1).optional().describe('Name'),
	x: z.number().int().min(0).optional(),
	y: z.number().int().min(0).optional(),
	width: z.number().int().min(2),
	height: z.number().int().min(2),
	page: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Page (1 = first, -1 = last; blank = first page)'),
	ocr_language: z
		.string()
		.min(1)
		.max(32)
		.optional()
		.describe("Tesseract language code(s), e.g. 'deu+eng'"),
	transform: z
		.enum([
			'none',
			'strip',
			'uppercase',
			'lowercase',
			'numeric',
			'strip_punctuation',
			'date',
			'qr_code',
		])
		.optional(),
	date_format: z
		.string()
		.max(64)
		.optional()
		.describe(
			"Python strptime format for the 'Parse date' transform (e.g. %d.%m.%Y). Blank = auto-detect.",
		),
	validation_regex: z
		.string()
		.max(256)
		.optional()
		.describe(
			'Optional regex pattern. Extracted text is only accepted if it fully matches.',
		),
	zone_source_width: z
		.number()
		.int()
		.min(1)
		.nullable()
		.optional()
		.describe(
			'Width of the page image this zone was drawn on (px). Falls back to template source_width if unset.',
		),
	zone_source_height: z
		.number()
		.int()
		.min(1)
		.nullable()
		.optional()
		.describe(
			'Height of the page image this zone was drawn on (px). Falls back to template source_height if unset.',
		),
});
const savedViewFilterRuleRequestInput = z.strictObject({
	rule_type: z
		.literal([
			0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
			21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38,
			39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50,
		])
		.describe(
			'0 title contains, 1 content contains, 2 ASN is, 3 correspondent is, 4 document type is, 5 is in inbox, 6 has tag, 7 has any tag, 8 created before, 9 created after, 10 created year is, 11 created month is, 12 created day is, 13 added before, 14 added after, 15 modified before, 16 modified after, 17 does not have tag, 18 does not have ASN, 19 title or content contains, 20 fulltext query, 21 more…',
		),
	value: z.string().max(255).nullable().optional(),
});
const workflowTriggerRequestInput = z.strictObject({
	id: whole
		.nullable()
		.optional()
		.describe('Not used: every change makes the parts of a workflow anew'),
	sources: z.array(z.literal([1, 2, 3, 4])).optional(),
	type: z
		.literal([1, 2, 3, 4, 5])
		.describe(
			'1 Consumption Started, 2 Document Added, 3 Document Updated, 4 Scheduled, 5 Manual',
		),
	filter_path: z
		.string()
		.max(256)
		.nullable()
		.optional()
		.describe(
			'Only files from this place. A star stands for any text, as in *.pdf',
		),
	filter_filename: z
		.string()
		.max(256)
		.nullable()
		.optional()
		.describe(
			'Only files with this name. A star stands for any text, as in *.pdf',
		),
	filter_mailrule: whole.nullable().optional(),
	matching_algorithm: z
		.literal([0, 1, 2, 3, 4, 5])
		.optional()
		.describe(
			'0 None, 1 Any word, 2 All words, 3 Exact match, 4 Regular expression, 5 Fuzzy word',
		),
	match: z
		.string()
		.max(256)
		.optional()
		.describe(
			'What new documents have to contain to get it by themselves, read as matching_algorithm says',
		),
	is_insensitive: z
		.boolean()
		.optional()
		.describe('true ignores upper and lower case'),
	filter_has_tags: z.array(whole).optional(),
	filter_has_all_tags: z.array(whole).optional(),
	filter_has_not_tags: z.array(whole).optional(),
	filter_custom_field_query: z
		.string()
		.nullable()
		.optional()
		.describe('JSON-encoded custom field query expression.'),
	filter_has_any_correspondents: z.array(whole).optional(),
	filter_has_not_correspondents: z.array(whole).optional(),
	filter_has_any_document_types: z.array(whole).optional(),
	filter_has_not_document_types: z.array(whole).optional(),
	filter_has_any_storage_paths: z.array(whole).optional(),
	filter_has_not_storage_paths: z.array(whole).optional(),
	filter_has_correspondent: whole.nullable().optional(),
	filter_has_document_type: whole.nullable().optional(),
	filter_has_storage_path: whole.nullable().optional(),
	schedule_offset_days: z
		.number()
		.int()
		.optional()
		.describe('The number of days to offset the schedule trigger by.'),
	schedule_is_recurring: z
		.boolean()
		.optional()
		.describe('If the schedule should be recurring.'),
	schedule_recurring_interval_days: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('The number of days between recurring schedule triggers.'),
	schedule_date_field: z
		.enum(['added', 'created', 'modified', 'custom_field'])
		.optional()
		.describe('The field to check for a schedule trigger.'),
	schedule_date_custom_field: whole.nullable().optional(),
});
const workflowActionEmailRequestInput = z.strictObject({
	id: whole
		.nullable()
		.optional()
		.describe('Not used: every change makes the parts of a workflow anew'),
	subject: z
		.string()
		.min(1)
		.max(256)
		.describe(
			'The subject of the email, can include some placeholders, see documentation.',
		),
	body: z
		.string()
		.min(1)
		.describe(
			'The body (message) of the email, can include some placeholders, see documentation.',
		),
	to: z
		.string()
		.min(1)
		.describe('The destination email addresses, comma separated.'),
	include_document: z.boolean().optional(),
});
const workflowActionWebhookRequestInput = z.strictObject({
	id: whole
		.nullable()
		.optional()
		.describe('Not used: every change makes the parts of a workflow anew'),
	url: z
		.string()
		.min(1)
		.max(256)
		.describe('The destination URL for the notification.'),
	use_params: z.boolean().optional(),
	as_json: z.boolean().optional(),
	params: z
		.record(z.string(), z.string())
		.nullable()
		.optional()
		.describe('Values to send'),
	body: z
		.string()
		.nullable()
		.optional()
		.describe('The body to send with the webhook URL if parameters not used.'),
	headers: z
		.record(z.string(), z.string())
		.nullable()
		.optional()
		.describe('Headers to send'),
	include_document: z.boolean().optional(),
});
const workflowActionRequestInput = z.strictObject({
	id: whole
		.nullable()
		.optional()
		.describe('Not used: every change makes the parts of a workflow anew'),
	type: z
		.literal([1, 2, 3, 4, 5, 6, 7, 8])
		.optional()
		.describe(
			'1 Assignment, 2 Removal, 3 Email, 4 Webhook, 5 Password removal, 6 Move to trash, 7 Remote OCR, 8 Apply AI suggestions',
		),
	assign_title: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Assign a document title, must be a Jinja2 template, see documentation.',
		),
	assign_tags: z.array(whole).optional().describe('Tags to put on'),
	assign_correspondent: whole
		.nullable()
		.optional()
		.describe('Correspondent to set'),
	assign_document_type: whole
		.nullable()
		.optional()
		.describe('Document type to set'),
	assign_storage_path: whole.nullable().optional(),
	assign_owner: whole.nullable().optional(),
	assign_view_users: z.array(whole).optional(),
	assign_view_groups: z.array(whole).optional(),
	assign_change_users: z.array(whole).optional(),
	assign_change_groups: z.array(whole).optional(),
	assign_custom_fields: z.array(whole).optional(),
	assign_custom_fields_values: z
		.record(z.string(), z.json())
		.nullable()
		.optional()
		.describe('Values for assign_custom_fields, by the id of the field'),
	remove_all_tags: z.boolean().optional(),
	remove_tags: z.array(whole).optional(),
	remove_all_correspondents: z.boolean().optional(),
	remove_correspondents: z.array(whole).optional(),
	remove_all_document_types: z.boolean().optional(),
	remove_document_types: z.array(whole).optional(),
	remove_all_storage_paths: z.boolean().optional(),
	remove_storage_paths: z.array(whole).optional(),
	remove_custom_fields: z.array(whole).optional(),
	remove_all_custom_fields: z.boolean().optional(),
	remove_all_owners: z.boolean().optional(),
	remove_owners: z.array(whole).optional(),
	remove_all_permissions: z.boolean().optional(),
	remove_view_users: z.array(whole).optional(),
	remove_view_groups: z.array(whole).optional(),
	remove_change_users: z.array(whole).optional(),
	remove_change_groups: z.array(whole).optional(),
	email: workflowActionEmailRequestInput.nullable().optional(),
	webhook: workflowActionWebhookRequestInput.nullable().optional(),
	passwords: z
		.array(z.string().min(1))
		.min(1)
		.nullable()
		.optional()
		.describe(
			'Passwords to try, for an action that takes the protection off a PDF',
		),
	ai_suggestion_fields: z
		.array(
			z.enum([
				'title',
				'tags',
				'correspondent',
				'document_type',
				'storage_path',
				'created',
			]),
		)
		.min(1)
		.nullable()
		.optional()
		.describe(
			'What to take over from the AI suggestions, for an action that applies them',
		),
	ai_create_missing: z
		.boolean()
		.optional()
		.describe(
			'Create suggested tags, correspondents, document types and storage paths that do not already exist instead of skipping them.',
		),
	ai_overwrite_existing: z
		.boolean()
		.optional()
		.describe(
			'Apply suggestions even if the document already has a value for that field. Tags are always added to, never replaced.',
		),
});
const correspondentReply = z.looseObject({
	id: id.nullish(),
	slug: text.nullish(),
	name: text.nullish(),
	match: text.nullish(),
	matching_algorithm: count.nullish(),
	is_insensitive: flag.nullish(),
	document_count: count.nullish(),
	last_correspondence: text.nullish(),
	owner: count.nullish(),
	permissions: z
		.looseObject({
			view: z
				.looseObject({
					users: z.array(count).nullish(),
					groups: z.array(count).nullish(),
				})
				.nullish(),
			change: z
				.looseObject({
					users: z.array(count).nullish(),
					groups: z.array(count).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	user_can_change: flag.nullish(),
});
const customFieldReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	data_type: text.nullish(),
	extra_data: open.nullish(),
	document_count: count.nullish(),
});
const documentTypeReply = z.looseObject({
	id: id.nullish(),
	slug: text.nullish(),
	name: text.nullish(),
	match: text.nullish(),
	matching_algorithm: count.nullish(),
	is_insensitive: flag.nullish(),
	document_count: count.nullish(),
	owner: count.nullish(),
	permissions: z
		.looseObject({
			view: z
				.looseObject({
					users: z.array(count).nullish(),
					groups: z.array(count).nullish(),
				})
				.nullish(),
			change: z
				.looseObject({
					users: z.array(count).nullish(),
					groups: z.array(count).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	user_can_change: flag.nullish(),
});
const duplicateDocumentSummaryReply = z.looseObject({
	id: id.nullish(),
	title: text.nullish(),
	deleted_at: text.nullish(),
});
const basicUserReply = z.looseObject({
	id: id.nullish(),
	username: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
});
const notesReply = z.looseObject({
	id: id.nullish(),
	note: text.nullish(),
	format: text.nullish(),
	created: text.nullish(),
	user: basicUserReply.nullish(),
});
const customFieldInstanceReply = z.looseObject({
	value: z.union([text, count, map, flag, z.array(count)]).nullish(),
	field: count.nullish(),
});
const documentVersionInfoReply = z.looseObject({
	id: id.nullish(),
	added: text.nullish(),
	version_index: count.nullish(),
	version_label: text.nullish(),
	checksum: text.nullish(),
	is_root: flag.nullish(),
});
const documentReply = z.looseObject({
	id: id.nullish(),
	correspondent: count.nullish(),
	document_type: count.nullish(),
	storage_path: count.nullish(),
	title: text.nullish(),
	content: text.nullish(),
	tags: z.array(count).nullish(),
	created: text.nullish(),
	created_date: text.nullish(),
	modified: text.nullish(),
	added: text.nullish(),
	deleted_at: text.nullish(),
	archive_serial_number: count.nullish(),
	original_file_name: text.nullish(),
	archived_file_name: text.nullish(),
	duplicate_documents: z.array(duplicateDocumentSummaryReply).nullish(),
	owner: count.nullish(),
	permissions: z
		.looseObject({
			view: z
				.looseObject({
					users: z.array(count).nullish(),
					groups: z.array(count).nullish(),
				})
				.nullish(),
			change: z
				.looseObject({
					users: z.array(count).nullish(),
					groups: z.array(count).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	user_can_change: flag.nullish(),
	is_shared_by_requester: flag.nullish(),
	notes: z.array(notesReply).nullish(),
	custom_fields: z.array(customFieldInstanceReply).nullish(),
	page_count: count.nullish(),
	mime_type: text.nullish(),
	root_document: count.nullish(),
	versions: z.array(documentVersionInfoReply).nullish(),
});
const originalMetadataEntryReply = z.looseObject({
	namespace: text.nullish(),
	prefix: text.nullish(),
	key: text.nullish(),
	value: text.nullish(),
});
const archiveMetadataEntryReply = z.looseObject({
	namespace: text.nullish(),
	prefix: text.nullish(),
	key: text.nullish(),
	value: text.nullish(),
});
const documentBarcodeReply = z.looseObject({
	page: count.nullish(),
	value: text.nullish(),
	format: text.nullish(),
});
const correspondentCountsReply = z.looseObject({
	id: id.nullish(),
	document_count: count.nullish(),
});
const tagCountsReply = z.looseObject({
	id: id.nullish(),
	document_count: count.nullish(),
});
const documentTypeCountsReply = z.looseObject({
	id: id.nullish(),
	document_count: count.nullish(),
});
const storagePathCountsReply = z.looseObject({
	id: id.nullish(),
	document_count: count.nullish(),
});
const customFieldCountsReply = z.looseObject({
	id: id.nullish(),
	document_count: count.nullish(),
});
const groupReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	permissions: z.array(text).nullish(),
});
const mailAccountReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	imap_server: text.nullish(),
	imap_port: count.nullish(),
	imap_security: count.nullish(),
	username: text.nullish(),
	password: text.nullish(),
	character_set: text.nullish(),
	is_token: flag.nullish(),
	owner: count.nullish(),
	user_can_change: flag.nullish(),
	account_type: count.nullish(),
	expiration: text.nullish(),
});
const mailRuleReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	account: count.nullish(),
	enabled: flag.nullish(),
	folder: text.nullish(),
	filter_from: text.nullish(),
	filter_to: text.nullish(),
	filter_subject: text.nullish(),
	filter_body: text.nullish(),
	filter_attachment_filename_include: text.nullish(),
	filter_attachment_filename_exclude: text.nullish(),
	maximum_age: count.nullish(),
	action: count.nullish(),
	action_parameter: text.nullish(),
	assign_title_from: count.nullish(),
	assign_tags: z.array(count).nullish(),
	assign_correspondent_from: count.nullish(),
	assign_correspondent: count.nullish(),
	assign_document_type: count.nullish(),
	assign_owner_from_rule: flag.nullish(),
	order: count.nullish(),
	attachment_type: count.nullish(),
	consumption_scope: count.nullish(),
	pdf_layout: count.nullish(),
	owner: count.nullish(),
	user_can_change: flag.nullish(),
	stop_processing: flag.nullish(),
});
const ocrTemplateZoneReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	target: text.nullish(),
	custom_field: count.nullish(),
	page: count.nullish(),
	x: count.nullish(),
	y: count.nullish(),
	width: count.nullish(),
	height: count.nullish(),
	ocr_language: text.nullish(),
	transform: text.nullish(),
	date_format: text.nullish(),
	order: count.nullish(),
	zone_source_width: count.nullish(),
	zone_source_height: count.nullish(),
	validation_regex: text.nullish(),
});
const ocrTemplateReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	match: text.nullish(),
	matching_algorithm: count.nullish(),
	is_insensitive: flag.nullish(),
	source_width: count.nullish(),
	source_height: count.nullish(),
	sample_document: count.nullish(),
	enabled: flag.nullish(),
	combine_formats: z.record(z.string(), text).nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	zones: z.array(ocrTemplateZoneReply).nullish(),
	owner: count.nullish(),
	user_can_change: flag.nullish(),
});
const ocrTemplateTestResultReply = z.looseObject({
	raw_text: text.nullish(),
	value: text.nullish(),
	regex: text.nullish(),
	regex_match: flag.nullish(),
});
const processedMailReply = z.looseObject({
	id: id.nullish(),
	owner: count.nullish(),
	rule: count.nullish(),
	folder: text.nullish(),
	uid: text.nullish(),
	subject: text.nullish(),
	received: text.nullish(),
	processed: text.nullish(),
	status: text.nullish(),
	error: text.nullish(),
});
const socialAccountReply = z.looseObject({
	id: id.nullish(),
	provider: text.nullish(),
	name: text.nullish(),
});
const savedViewFilterRuleReply = z.looseObject({
	rule_type: count.nullish(),
	value: text.nullish(),
});
const savedViewReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	icon: text.nullish(),
	sort_field: text.nullish(),
	sort_reverse: flag.nullish(),
	filter_rules: z.array(savedViewFilterRuleReply).nullish(),
	page_size: count.nullish(),
	display_mode: z.union([text, count]).nullish(),
	display_fields: z.array(text).nullish(),
	owner: count.nullish(),
	permissions: z
		.looseObject({
			view: z
				.looseObject({
					users: z.array(count).nullish(),
					groups: z.array(count).nullish(),
				})
				.nullish(),
			change: z
				.looseObject({
					users: z.array(count).nullish(),
					groups: z.array(count).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	user_can_change: flag.nullish(),
});
const tagReply = z.looseObject({
	id: id.nullish(),
	slug: text.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	text_color: text.nullish(),
	match: text.nullish(),
	matching_algorithm: count.nullish(),
	is_insensitive: flag.nullish(),
	is_inbox_tag: flag.nullish(),
	document_count: count.nullish(),
	owner: count.nullish(),
	user_can_change: flag.nullish(),
	parent: count.nullish(),
	children: z
		.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
		.nullish(),
});
const storagePathReply = z.looseObject({
	id: id.nullish(),
	slug: text.nullish(),
	name: text.nullish(),
	path: text.nullish(),
	match: text.nullish(),
	matching_algorithm: count.nullish(),
	is_insensitive: flag.nullish(),
	document_count: count.nullish(),
	owner: count.nullish(),
	user_can_change: flag.nullish(),
});
const userReply = z.looseObject({
	id: id.nullish(),
	username: text.nullish(),
	email: text.nullish(),
	password: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
	date_joined: text.nullish(),
	is_staff: flag.nullish(),
	is_active: flag.nullish(),
	is_superuser: flag.nullish(),
	groups: z.array(count).nullish(),
	user_permissions: z.array(text).nullish(),
	inherited_permissions: z.array(text).nullish(),
	is_mfa_enabled: flag.nullish(),
});
const workflowTriggerReply = z.looseObject({
	id: id.nullish(),
	sources: z.array(count).nullish(),
	type: count.nullish(),
	filter_path: text.nullish(),
	filter_filename: text.nullish(),
	filter_mailrule: count.nullish(),
	matching_algorithm: count.nullish(),
	match: text.nullish(),
	is_insensitive: flag.nullish(),
	filter_has_tags: z.array(count).nullish(),
	filter_has_all_tags: z.array(count).nullish(),
	filter_has_not_tags: z.array(count).nullish(),
	filter_custom_field_query: text.nullish(),
	filter_has_any_correspondents: z.array(count).nullish(),
	filter_has_not_correspondents: z.array(count).nullish(),
	filter_has_any_document_types: z.array(count).nullish(),
	filter_has_not_document_types: z.array(count).nullish(),
	filter_has_any_storage_paths: z.array(count).nullish(),
	filter_has_not_storage_paths: z.array(count).nullish(),
	filter_has_correspondent: count.nullish(),
	filter_has_document_type: count.nullish(),
	filter_has_storage_path: count.nullish(),
	schedule_offset_days: count.nullish(),
	schedule_is_recurring: flag.nullish(),
	schedule_recurring_interval_days: count.nullish(),
	schedule_date_field: text.nullish(),
	schedule_date_custom_field: count.nullish(),
});
const workflowActionEmailReply = z.looseObject({
	id: id.nullish(),
	subject: text.nullish(),
	body: text.nullish(),
	to: text.nullish(),
	include_document: flag.nullish(),
});
const workflowActionWebhookReply = z.looseObject({
	id: id.nullish(),
	url: text.nullish(),
	use_params: flag.nullish(),
	as_json: flag.nullish(),
	params: z.record(z.string(), text).nullish(),
	body: text.nullish(),
	headers: z.record(z.string(), text).nullish(),
	include_document: flag.nullish(),
});
const workflowActionReply = z.looseObject({
	id: id.nullish(),
	type: count.nullish(),
	assign_title: text.nullish(),
	assign_tags: z.array(count).nullish(),
	assign_correspondent: count.nullish(),
	assign_document_type: count.nullish(),
	assign_storage_path: count.nullish(),
	assign_owner: count.nullish(),
	assign_view_users: z.array(count).nullish(),
	assign_view_groups: z.array(count).nullish(),
	assign_change_users: z.array(count).nullish(),
	assign_change_groups: z.array(count).nullish(),
	assign_custom_fields: z.array(count).nullish(),
	assign_custom_fields_values: open.nullish(),
	remove_all_tags: flag.nullish(),
	remove_tags: z.array(count).nullish(),
	remove_all_correspondents: flag.nullish(),
	remove_correspondents: z.array(count).nullish(),
	remove_all_document_types: flag.nullish(),
	remove_document_types: z.array(count).nullish(),
	remove_all_storage_paths: flag.nullish(),
	remove_storage_paths: z.array(count).nullish(),
	remove_custom_fields: z.array(count).nullish(),
	remove_all_custom_fields: flag.nullish(),
	remove_all_owners: flag.nullish(),
	remove_owners: z.array(count).nullish(),
	remove_all_permissions: flag.nullish(),
	remove_view_users: z.array(count).nullish(),
	remove_view_groups: z.array(count).nullish(),
	remove_change_users: z.array(count).nullish(),
	remove_change_groups: z.array(count).nullish(),
	email: workflowActionEmailReply.nullish(),
	webhook: workflowActionWebhookReply.nullish(),
	passwords: open.nullish(),
	ai_suggestion_fields: open.nullish(),
	ai_create_missing: flag.nullish(),
	ai_overwrite_existing: flag.nullish(),
});
const workflowReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	order: count.nullish(),
	enabled: flag.nullish(),
	triggers: z.array(workflowTriggerReply).nullish(),
	actions: z.array(workflowActionReply).nullish(),
});
const shareLinkBundleReply = z.looseObject({
	id: id.nullish(),
	created: text.nullish(),
	expiration: text.nullish(),
	slug: text.nullish(),
	file_version: text.nullish(),
	status: text.nullish(),
	size_bytes: count.nullish(),
	last_error: open.nullish(),
	built_at: text.nullish(),
	documents: z.array(count).nullish(),
	document_count: count.nullish(),
});
const shareLinkReply = z.looseObject({
	id: id.nullish(),
	created: text.nullish(),
	expiration: text.nullish(),
	slug: text.nullish(),
	document: count.nullish(),
	document_title: text.nullish(),
	file_version: text.nullish(),
});
const mimeTypeCountReply = z.looseObject({
	mime_type: text.nullish(),
	mime_type_count: count.nullish(),
});
const storageReply = z.looseObject({
	total: count.nullish(),
	available: count.nullish(),
});
const migrationStatusReply = z.looseObject({
	latest_migration: text.nullish(),
	unapplied_migrations: z.array(text).nullish(),
});
const databaseReply = z.looseObject({
	type: text.nullish(),
	url: text.nullish(),
	status: text.nullish(),
	error: text.nullish(),
	migration_status: migrationStatusReply.nullish(),
});
const tasksSummaryOverviewReply = z.looseObject({
	days: count.nullish(),
	total_count: count.nullish(),
	pending_count: count.nullish(),
	success_count: count.nullish(),
	failure_count: count.nullish(),
});
const tasksReply = z.looseObject({
	redis_url: text.nullish(),
	redis_status: text.nullish(),
	redis_error: text.nullish(),
	celery_status: text.nullish(),
	summary: tasksSummaryOverviewReply.nullish(),
});
const indexReply = z.looseObject({
	status: text.nullish(),
	error: text.nullish(),
	last_modified: text.nullish(),
});
const classifierReply = z.looseObject({
	status: text.nullish(),
	error: text.nullish(),
	last_trained: text.nullish(),
});
const sanityCheckReply = z.looseObject({
	status: text.nullish(),
	error: text.nullish(),
	last_run: text.nullish(),
});
const systemStatusReply = z.looseObject({
	pngx_version: text.nullish(),
	server_os: text.nullish(),
	install_type: text.nullish(),
	storage: storageReply.nullish(),
	database: databaseReply.nullish(),
	tasks: tasksReply.nullish(),
	index: indexReply.nullish(),
	classifier: classifierReply.nullish(),
	sanity_check: sanityCheckReply.nullish(),
});
const taskSerializerV10Reply = z.looseObject({
	id: id.nullish(),
	task_id: id.nullish(),
	task_type: text.nullish(),
	task_type_display: text.nullish(),
	trigger_source: text.nullish(),
	trigger_source_display: text.nullish(),
	status: text.nullish(),
	status_display: text.nullish(),
	date_created: text.nullish(),
	date_started: text.nullish(),
	date_done: text.nullish(),
	duration_seconds: count.nullish(),
	wait_time_seconds: count.nullish(),
	input_data: open.nullish(),
	result_data: open.nullish(),
	related_document_ids: z.array(id).nullish(),
	acknowledged: flag.nullish(),
	owner: count.nullish(),
});
const taskStatusCountsReply = z.looseObject({
	all: count.nullish(),
	needs_attention: count.nullish(),
	in_progress: count.nullish(),
	completed: count.nullish(),
});
const taskSummaryReply = z.looseObject({
	task_type: text.nullish(),
	total_count: count.nullish(),
	pending_count: count.nullish(),
	success_count: count.nullish(),
	failure_count: count.nullish(),
	avg_duration_seconds: count.nullish(),
	avg_wait_time_seconds: count.nullish(),
	last_run: text.nullish(),
	last_success: text.nullish(),
	last_failure: text.nullish(),
});

export const paperlessngxEndpointInputSchemas = {
	'permissions.setForObjects': z
		.strictObject({
			object_type: z
				.enum(['tags', 'correspondents', 'document_types', 'storage_paths'])
				.describe('Kind of record'),
			objects: z.array(whole).min(1).describe('Ids of the records'),
			owner: whole
				.nullable()
				.optional()
				.describe(
					'User who owns it. null leaves it without an owner, and then every user of the server can see it; with merge true null changes nothing. Left out, the owner stays',
				),
			view_users: z
				.array(whole)
				.min(0)
				.optional()
				.describe('Users who may see it'),
			view_groups: z
				.array(whole)
				.min(0)
				.optional()
				.describe('Groups that may see it'),
			change_users: z
				.array(whole)
				.min(0)
				.optional()
				.describe('Users who may change it'),
			change_groups: z
				.array(whole)
				.min(0)
				.optional()
				.describe('Groups that may change it'),
			merge: z
				.boolean()
				.describe(
					'true keeps the access people have now and adds this. false replaces all of it',
				),
		})
		.refine(
			(value) =>
				value.owner !== undefined || ACCESS.some((name) => value[name]),
			'Give an owner or people',
		),
	'correspondents.list': z.strictObject({
		full_perms: z
			.boolean()
			.optional()
			.describe('Also give who may see and change the record'),
		id__in: z.array(whole).min(1).optional().describe('Only these ids'),
		name__icontains: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the name, in any case'),
		ordering: z
			.string()
			.regex(
				/^-?(name|matching_algorithm|match|document_count|last_correspondence)$/,
			)
			.optional()
			.describe(
				'Sort by name, matching_algorithm, match, document_count, last_correspondence. Put - in front for the other way round',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
	}),
	'correspondents.create': z.strictObject({
		name: z.string().min(1).max(128).describe('Name'),
		match: z
			.string()
			.max(256)
			.optional()
			.describe(
				'What new documents have to contain to get it by themselves, read as matching_algorithm says',
			),
		matching_algorithm: z
			.literal([0, 1, 2, 3, 4, 5, 6])
			.optional()
			.describe(
				'0 None, 1 Any word, 2 All words, 3 Exact match, 4 Regular expression, 5 Fuzzy word, 6 Automatic',
			),
		is_insensitive: z
			.boolean()
			.optional()
			.describe('true ignores upper and lower case'),
	}),
	'correspondents.get': z.strictObject({
		id: whole.describe('Id of the correspondent'),
		full_perms: z
			.boolean()
			.optional()
			.describe('Also give who may see and change the record'),
	}),
	'correspondents.update': z
		.strictObject({
			id: whole.describe('Id of the correspondent'),
			name: z.string().min(1).max(128).optional().describe('Name'),
			match: z
				.string()
				.max(256)
				.optional()
				.describe(
					'What new documents have to contain to get it by themselves, read as matching_algorithm says',
				),
			matching_algorithm: z
				.literal([0, 1, 2, 3, 4, 5, 6])
				.optional()
				.describe(
					'0 None, 1 Any word, 2 All words, 3 Exact match, 4 Regular expression, 5 Fuzzy word, 6 Automatic',
				),
			is_insensitive: z
				.boolean()
				.optional()
				.describe('true ignores upper and lower case'),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'correspondents.delete': z.strictObject({
		id: whole.describe('Id of the correspondent'),
	}),
	'customFields.list': z.strictObject({
		id__in: z.array(whole).min(1).optional().describe('Only these ids'),
		name__icontains: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the name, in any case'),
		ordering: z
			.string()
			.regex(/^-?(id|name|data_type)$/)
			.optional()
			.describe(
				'Sort by id, name, data_type. Put - in front for the other way round',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
	}),
	'customFields.create': z
		.strictObject({
			name: z.string().min(1).max(128).describe('Name'),
			data_type: z
				.enum([
					'date',
					'string',
					'url',
					'boolean',
					'integer',
					'float',
					'monetary',
					'documentlink',
					'select',
					'longtext',
				])
				.describe('Kind of value. It cannot be changed later'),
			select_options: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('For a select field, its options'),
			default_currency: z
				.string()
				.regex(/^[A-Z]{3}$/)
				.optional()
				.describe('For a money field, the currency to start with'),
		})
		.refine(
			({ data_type, select_options }) =>
				(data_type === 'select') === (select_options !== undefined),
			'Give select_options for a select field, and only then',
		)
		.refine(
			({ data_type, default_currency }) =>
				data_type === 'monetary' || default_currency === undefined,
			'default_currency is for a monetary field',
		),
	'customFields.get': z.strictObject({
		id: whole.describe('Id of the custom field'),
	}),
	'customFields.update': z
		.strictObject({
			id: whole.describe('Id of the custom field'),
			name: z.string().min(1).max(128).optional().describe('Name'),
			select_options: z
				.array(
					z.strictObject({
						id: id
							.optional()
							.describe('Id of an option that stays, from customFields.get'),
						label: z.string().min(1).describe('Name of the option'),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'For a select field, all options it should have. One that is left out disappears from every document that has it',
				),
			default_currency: z
				.string()
				.regex(/^[A-Z]{3}$/)
				.optional()
				.describe('For a money field, the currency to start with'),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'customFields.delete': z.strictObject({
		id: whole.describe('Id of the custom field'),
	}),
	'documentTypes.list': z.strictObject({
		full_perms: z
			.boolean()
			.optional()
			.describe('Also give who may see and change the record'),
		id__in: z.array(whole).min(1).optional().describe('Only these ids'),
		name__icontains: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the name, in any case'),
		ordering: z
			.string()
			.regex(/^-?(name|matching_algorithm|match|document_count)$/)
			.optional()
			.describe(
				'Sort by name, matching_algorithm, match, document_count. Put - in front for the other way round',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
	}),
	'documentTypes.create': z.strictObject({
		name: z.string().min(1).max(128).describe('Name'),
		match: z
			.string()
			.max(256)
			.optional()
			.describe(
				'What new documents have to contain to get it by themselves, read as matching_algorithm says',
			),
		matching_algorithm: z
			.literal([0, 1, 2, 3, 4, 5, 6])
			.optional()
			.describe(
				'0 None, 1 Any word, 2 All words, 3 Exact match, 4 Regular expression, 5 Fuzzy word, 6 Automatic',
			),
		is_insensitive: z
			.boolean()
			.optional()
			.describe('true ignores upper and lower case'),
	}),
	'documentTypes.get': z.strictObject({
		id: whole.describe('Id of the document type'),
		full_perms: z
			.boolean()
			.optional()
			.describe('Also give who may see and change the record'),
	}),
	'documentTypes.update': z
		.strictObject({
			id: whole.describe('Id of the document type'),
			name: z.string().min(1).max(128).optional().describe('Name'),
			match: z
				.string()
				.max(256)
				.optional()
				.describe(
					'What new documents have to contain to get it by themselves, read as matching_algorithm says',
				),
			matching_algorithm: z
				.literal([0, 1, 2, 3, 4, 5, 6])
				.optional()
				.describe(
					'0 None, 1 Any word, 2 All words, 3 Exact match, 4 Regular expression, 5 Fuzzy word, 6 Automatic',
				),
			is_insensitive: z
				.boolean()
				.optional()
				.describe('true ignores upper and lower case'),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'documentTypes.delete': z.strictObject({
		id: whole.describe('Id of the document type'),
	}),
	'documents.search': z
		.strictObject({
			added__date__gte: z.iso
				.date()
				.optional()
				.describe('Added on or after this day'),
			added__date__lte: z.iso
				.date()
				.optional()
				.describe('Added on or before this day'),
			archive_serial_number: z
				.number()
				.int()
				.optional()
				.describe('Number of the paper original'),
			correspondent__id__in: z
				.array(whole)
				.min(1)
				.optional()
				.describe('With one of these correspondents'),
			correspondent__isnull: z
				.boolean()
				.optional()
				.describe('true for documents without a correspondent'),
			created__date__gte: z.iso
				.date()
				.optional()
				.describe('Dated on or after this day'),
			created__date__lte: z.iso
				.date()
				.optional()
				.describe('Dated on or before this day'),
			custom_field_query: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Filter on custom fields as JSON text, such as ["due", "range", ["today", "in 30 days"]] or ["paid", "exact", true]',
				),
			document_type__id__in: z
				.array(whole)
				.min(1)
				.optional()
				.describe('With one of these document types'),
			document_type__isnull: z
				.boolean()
				.optional()
				.describe('true for documents without a type'),
			fields: z
				.array(z.string())
				.min(1)
				.optional()
				.describe('Only these fields of each document, such as id and title'),
			full_perms: z
				.boolean()
				.optional()
				.describe('Also give who may see and change the record'),
			has_duplicates: z
				.boolean()
				.optional()
				.describe('true for documents that have a duplicate'),
			id__in: z.array(whole).min(1).optional().describe('Only these ids'),
			is_in_inbox: z
				.boolean()
				.optional()
				.describe('true for documents with an inbox tag'),
			is_tagged: z
				.boolean()
				.optional()
				.describe('false for documents without a tag'),
			mime_type: z
				.string()
				.min(1)
				.optional()
				.describe('Kind of file, such as application/pdf'),
			modified__date__gte: z.iso
				.date()
				.optional()
				.describe('Changed on or after this day'),
			modified__date__lte: z.iso
				.date()
				.optional()
				.describe('Changed on or before this day'),
			ordering: z
				.string()
				.regex(
					/^-?(id|title|correspondent__name|document_type__name|storage_path__name|created|modified|added|archive_serial_number|num_notes|owner|page_count|score|custom_field_[1-9]\d{0,14})$/,
				)
				.optional()
				.describe(
					'Sort by id, title, correspondent__name, document_type__name, storage_path__name, created, modified, added, archive_serial_number, num_notes, owner, page_count, score or custom_field_ with the id of a field. Put - in front for the other way round. score is how well the words match',
				),
			owner__id__in: z
				.array(whole)
				.min(1)
				.optional()
				.describe('Owned by one of these users'),
			page: z.number().int().min(1).optional().describe('Page number, from 1'),
			page_size: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Records on one page. Left out, 25'),
			query: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Search in the query language of Paperless-ngx, such as tag:unpaid type:invoice',
				),
			storage_path__id__in: z
				.array(whole)
				.min(1)
				.optional()
				.describe('With one of these storage paths'),
			tags__id__all: z
				.array(whole)
				.min(1)
				.optional()
				.describe('With all of these tags'),
			tags__id__in: z
				.array(whole)
				.min(1)
				.optional()
				.describe('With at least one of these tags'),
			tags__id__none: z
				.array(whole)
				.min(1)
				.optional()
				.describe('With none of these tags'),
			text: z
				.string()
				.min(1)
				.optional()
				.describe('Words in the title or the text'),
			title_search: z.string().min(1).optional().describe('Words in the title'),
			more_like_id: whole.optional().describe('Documents like this one'),
			truncate_content: z
				.boolean()
				.optional()
				.describe(
					'false gives the whole text of each document. By default only its first 550 characters come back',
				),
		})
		.refine(
			(value) =>
				[
					value.text,
					value.title_search,
					value.query,
					value.more_like_id,
				].filter((v) => v !== undefined).length < 2,
			'Give only one of text, title_search, query and more_like_id',
		),
	'documents.get': z.strictObject({
		id: whole.describe('Id of the document'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these fields of each document, such as id and title'),
		full_perms: z
			.boolean()
			.optional()
			.describe('Also give who may see and change the record'),
	}),
	'documents.update': z
		.strictObject({
			id: whole.describe('Id of the document'),
			title: z.string().min(1).max(128).optional().describe('Title'),
			correspondent: whole
				.nullable()
				.optional()
				.describe('Correspondent, or null for none'),
			document_type: whole
				.nullable()
				.optional()
				.describe('Document type, or null for none'),
			storage_path: whole
				.nullable()
				.optional()
				.describe(
					'Storage path, or null for none. The file is renamed to match',
				),
			created: z.iso.date().optional().describe('Date of the document'),
			archive_serial_number: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Number of the paper original, or null for none'),
			remove_inbox_tags: z
				.boolean()
				.optional()
				.describe('true takes the inbox tags off'),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'documents.setContent': z.strictObject({
		id: whole.describe('Id of the document'),
		content: z.string().describe('The whole new text'),
	}),
	'documents.getAiSuggestions': z.strictObject({
		id: whole.describe('Id of the document'),
	}),
	'documents.download': z.strictObject({
		id: whole.describe('Id of the document'),
		original: z
			.boolean()
			.optional()
			.describe(
				'true gives the file as it was added. Left out, the archived PDF, where there is one',
			),
	}),
	'documents.listHistory': z.strictObject({
		id: whole.describe('Id of the document'),
	}),
	'documents.getMetadata': z.strictObject({
		id: whole.describe('Id of the document'),
	}),
	'documents.listNotes': z.strictObject({
		id: whole.describe('Id of the document'),
	}),
	'documents.addNote': z.strictObject({
		id: whole.describe('Id of the document'),
		note: z.string().min(1).describe('The note'),
		format: z
			.enum(['plain', 'markdown'])
			.optional()
			.describe('How the note is shown'),
	}),
	'documents.deleteNote': z.strictObject({
		document_id: whole.describe('Id of the document'),
		id: whole.describe('Id of the note, from documents.listNotes'),
	}),
	'documents.preview': z.strictObject({
		id: whole.describe('Id of the document'),
	}),
	'documents.getRoot': z.strictObject({
		id: whole.describe('Id of the document'),
	}),
	'documents.listShareLinks': z.strictObject({
		id: whole.describe('Id of the document'),
	}),
	'documents.getSuggestions': z.strictObject({
		id: whole.describe('Id of the document'),
	}),
	'documents.getThumbnail': z.strictObject({
		id: whole.describe('Id of the document'),
	}),
	'documents.addVersion': z.strictObject({
		id: whole.describe('Id of the document'),
		document: FileInputSchema.describe('The new file'),
		version_label: z
			.string()
			.max(64)
			.optional()
			.describe('Name of the version'),
	}),
	'documents.renameVersion': z.strictObject({
		id: whole.describe('Id of the document'),
		version_id: whole.describe('Id of the version, from documents.get'),
		version_label: z
			.string()
			.max(64)
			.describe('Name of the version. Empty text removes it'),
	}),
	'documents.deleteVersion': z.strictObject({
		id: whole.describe('Id of the document'),
		version_id: whole.describe('Id of the version, from documents.get'),
	}),
	'documents.downloadMany': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.describe('Ids of the documents, from documents.search'),
		content: z
			.enum(['archive', 'originals', 'both'])
			.optional()
			.describe('Which files'),
		compression: z
			.enum(['none', 'deflated', 'bzip2', 'lzma'])
			.optional()
			.describe('Compression of the zip file'),
		follow_formatting: z
			.boolean()
			.optional()
			.describe('true names the files by their storage path'),
	}),
	'documents.setCorrespondent': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.describe('Ids of the documents, from documents.search'),
		correspondent: whole.nullable().describe('Correspondent, or null for none'),
	}),
	'documents.setDocumentType': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.describe('Ids of the documents, from documents.search'),
		document_type: whole.nullable().describe('Document type, or null for none'),
	}),
	'documents.setStoragePath': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.describe('Ids of the documents, from documents.search'),
		storage_path: whole.nullable().describe('Storage path, or null for none'),
	}),
	'documents.modifyTags': z
		.strictObject({
			documents: z
				.array(whole)
				.min(1)
				.describe('Ids of the documents, from documents.search'),
			add_tags: z.array(whole).min(1).optional().describe('Tags to put on'),
			remove_tags: z
				.array(whole)
				.min(1)
				.optional()
				.describe('Tags to take off'),
		})
		.refine(
			({ add_tags, remove_tags }) => add_tags || remove_tags,
			'Give add_tags or remove_tags',
		),
	'documents.setCustomFields': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.describe('Ids of the documents, from documents.search'),
		fields: z
			.array(
				z.strictObject({
					field: whole.describe('Custom field, from customFields.list'),
					value: z
						.json()
						.describe(
							'The value in the form of the field: text, number, true or false, a date as 2026-12-31, money as EUR120.00, the id of a select option, or a list of document ids. null empties it',
						),
				}),
			)
			.min(1)
			.describe('Fields to set'),
	}),
	'documents.removeCustomFields': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.describe('Ids of the documents, from documents.search'),
		fields: z.array(whole).min(1).describe('Custom fields to take off'),
	}),
	'documents.setPermissions': z
		.strictObject({
			documents: z
				.array(whole)
				.min(1)
				.describe('Ids of the documents, from documents.search'),
			owner: whole
				.nullable()
				.describe(
					'User who owns it. null leaves it without an owner, and then every user of the server can see it',
				),
			view_users: z
				.array(whole)
				.min(0)
				.optional()
				.describe('Users who may see it'),
			view_groups: z
				.array(whole)
				.min(0)
				.optional()
				.describe('Groups that may see it'),
			change_users: z
				.array(whole)
				.min(0)
				.optional()
				.describe('Users who may change it'),
			change_groups: z
				.array(whole)
				.min(0)
				.optional()
				.describe('Groups that may change it'),
			merge: z
				.boolean()
				.describe(
					'true keeps the access people have now and adds this. false replaces all of it',
				),
		})
		.refine(
			(value) =>
				ACCESS.some((name) => value[name]) || value.owner !== undefined,
			'Give an owner or people',
		),
	'documents.runWorkflow': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.describe('Ids of the documents, from documents.search'),
		workflow: whole.describe(
			'Workflow with a manual trigger, from workflows.list',
		),
		filter_documents: z
			.boolean()
			.optional()
			.describe(
				'true skips documents the filters of the trigger do not match. This is the default',
			),
	}),
	'documents.delete': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.describe('Ids of the documents, from documents.search'),
	}),
	'documents.editPdf': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.max(1)
			.describe('The one document to edit'),
		operations: z
			.array(
				z.strictObject({
					page: z.number().int().min(1).describe('Page of the source, from 1'),
					rotate: z.number().int().optional().describe('Degrees to turn it'),
					doc: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('Which new document the page goes to, from 0'),
				}),
			)
			.min(1)
			.describe(
				'The pages to keep, in order. Pages left out are not in the result',
			),
		update_document: z
			.boolean()
			.optional()
			.describe(
				'true adds the result as a new version of the document, false makes new documents',
			),
		include_metadata: z
			.boolean()
			.optional()
			.describe('false leaves the details of the source out of new documents'),
		source_mode: z
			.enum(['latest_version', 'explicit_selection'])
			.optional()
			.describe(
				'latest_version works on the newest version of each document, explicit_selection on exactly the ones given',
			),
	}),
	'documents.email': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.describe('Ids of the documents, from documents.search'),
		addresses: z.array(z.email()).min(1).describe('Who gets it'),
		subject: z.string().min(1).describe('Subject'),
		message: z.string().min(1).describe('Text of the email'),
		use_archive_version: z
			.boolean()
			.optional()
			.describe('false attaches the original file instead of the archived PDF'),
	}),
	'documents.merge': z.strictObject({
		documents: z
			.array(whole)
			.min(2)
			.describe('Documents in the order of the new file, at least two'),
		metadata_document_id: whole
			.nullable()
			.optional()
			.describe(
				'Document whose title, tags and other details the new one gets',
			),
		archive_fallback: z
			.boolean()
			.optional()
			.describe(
				'true uses the archived PDF of a file that is not a PDF itself, such as a picture. Left out, that file is not in the result',
			),
		source_mode: z
			.enum(['latest_version', 'explicit_selection'])
			.optional()
			.describe(
				'latest_version works on the newest version of each document, explicit_selection on exactly the ones given',
			),
	}),
	'documents.mergeAsVersions': z.strictObject({
		documents: z
			.array(whole)
			.min(2)
			.describe('Documents to join, the root one included'),
		root_document_id: whole.describe(
			'Document that stays and gets the others as versions',
		),
		version_label: z
			.string()
			.max(64)
			.optional()
			.describe('Name of the version, only with two documents'),
	}),
	'documents.getNextArchiveNumber': z.strictObject({}),
	'documents.upload': z.strictObject({
		document: FileInputSchema.describe('The file'),
		title: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe('Title. Left out, the file name is used'),
		created: z.iso.date().optional().describe('Date of the document'),
		correspondent: whole.optional().describe('Correspondent'),
		document_type: whole.optional().describe('Document type'),
		storage_path: whole.optional().describe('Storage path'),
		tags: z.array(whole).min(1).optional().describe('Tags'),
		archive_serial_number: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of the paper original'),
		fields: z
			.array(
				z.strictObject({
					field: whole.describe('Custom field'),
					value: z
						.json()
						.describe('The value, as in documents.setCustomFields'),
				}),
			)
			.min(1)
			.optional()
			.describe('Custom fields to set'),
	}),
	'documents.removePassword': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.describe('Ids of the documents, from documents.search'),
		password: z.string().min(1).describe('Password of the PDF'),
		update_document: z
			.boolean()
			.optional()
			.describe(
				'true adds the result as a new version, false makes new documents',
			),
		include_metadata: z
			.boolean()
			.optional()
			.describe('false leaves the details of the source out of new documents'),
		source_mode: z
			.enum(['latest_version', 'explicit_selection'])
			.optional()
			.describe(
				'latest_version works on the newest version of each document, explicit_selection on exactly the ones given',
			),
	}),
	'documents.reprocess': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.describe('Ids of the documents, from documents.search'),
		remote_ocr: z
			.boolean()
			.optional()
			.describe(
				'true sends the files to the remote OCR service the server is set up with, which can cost money',
			),
	}),
	'documents.rotate': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.describe('Ids of the documents, from documents.search'),
		degrees: z.literal([90, 180, 270]).describe('Degrees clockwise'),
		source_mode: z
			.enum(['latest_version', 'explicit_selection'])
			.optional()
			.describe(
				'latest_version works on the newest version of each document, explicit_selection on exactly the ones given',
			),
	}),
	'documents.runZoneOcr': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.describe('Ids of the documents, from documents.search'),
		template: whole
			.nullable()
			.optional()
			.describe('OCR template, or leave it out for every one that matches'),
	}),
	'documents.countSelection': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.describe('Ids of the documents, from documents.search'),
	}),
	'groups.list': z.strictObject({
		name__icontains: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the name, in any case'),
		ordering: z
			.string()
			.regex(/^-?(name)$/)
			.optional()
			.describe('Sort by name. Put - in front for the other way round'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
	}),
	'groups.create': z.strictObject({
		name: z.string().min(1).max(150).describe('Name'),
		permissions: z
			.array(z.string())
			.min(0)
			.describe(
				'Every permission of the group, such as view_document. groups.get shows the names',
			),
	}),
	'groups.get': z.strictObject({ id: whole.describe('Id of the group') }),
	'groups.update': z
		.strictObject({
			id: whole.describe('Id of the group'),
			name: z.string().min(1).max(150).optional().describe('Name'),
			permissions: z
				.array(z.string())
				.min(0)
				.optional()
				.describe(
					'Every permission of the group. Ones left out are taken away from its members',
				),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'groups.delete': z.strictObject({ id: whole.describe('Id of the group') }),
	'system.listLogs': z.strictObject({}),
	'system.getLog': z.strictObject({
		id: segment.describe('Name of the log, from system.listLogs'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Return only the last N entries from the log file'),
	}),
	'mailAccounts.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
	}),
	'mailAccounts.create': z.strictObject({
		name: z.string().min(1).max(256).describe('Name'),
		imap_server: z
			.string()
			.min(1)
			.max(256)
			.describe('Address of the mail server'),
		imap_port: z.number().int().describe('Port, such as 993'),
		imap_security: z
			.literal([1, 2, 3])
			.optional()
			.describe('1 No encryption, 2 Use SSL, 3 Use STARTTLS'),
		username: z.string().min(1).max(256).describe('Name to sign in with'),
		password: z
			.string()
			.min(1)
			.describe('Password, or the access token when is_token is true'),
		character_set: z
			.string()
			.min(1)
			.max(256)
			.optional()
			.describe(
				"The character set to use when communicating with the mail server, such as 'UTF-8' or 'US-ASCII'.",
			),
		is_token: z
			.boolean()
			.optional()
			.describe('true when the password is an access token'),
	}),
	'mailAccounts.get': z.strictObject({
		id: whole.describe('Id of the mail account'),
	}),
	'mailAccounts.update': z
		.strictObject({
			id: whole.describe('Id of the mail account'),
			name: z.string().min(1).max(256).optional().describe('Name'),
			imap_server: z
				.string()
				.min(1)
				.max(256)
				.optional()
				.describe('Address of the mail server'),
			imap_port: z.number().int().optional().describe('Port, such as 993'),
			imap_security: z
				.literal([1, 2, 3])
				.optional()
				.describe('1 No encryption, 2 Use SSL, 3 Use STARTTLS'),
			username: z
				.string()
				.min(1)
				.max(256)
				.optional()
				.describe('Name to sign in with'),
			password: z
				.string()
				.min(1)
				.optional()
				.describe('Password, or the access token when is_token is true'),
			character_set: z
				.string()
				.min(1)
				.max(256)
				.optional()
				.describe(
					"The character set to use when communicating with the mail server, such as 'UTF-8' or 'US-ASCII'.",
				),
			is_token: z
				.boolean()
				.optional()
				.describe('true when the password is an access token'),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.password !== undefined ||
				[value.imap_server, value.imap_port, value.imap_security].every(
					(one) => one === undefined,
				),
			'Give the password again: the saved one would go to another server or connection',
		),
	'mailAccounts.delete': z.strictObject({
		id: whole.describe('Id of the mail account'),
	}),
	'mailAccounts.process': z.strictObject({
		id: whole.describe('Id of the mail account'),
	}),
	'mailAccounts.test': z.strictObject({
		name: z.string().min(1).max(256).describe('Name'),
		imap_server: z
			.string()
			.min(1)
			.max(256)
			.describe('Address of the mail server'),
		imap_port: z.number().int().describe('Port, such as 993'),
		imap_security: z
			.literal([1, 2, 3])
			.optional()
			.describe('1 No encryption, 2 Use SSL, 3 Use STARTTLS'),
		username: z.string().min(1).max(256).describe('Name to sign in with'),
		password: z
			.string()
			.min(1)
			.describe('Password, or the access token when is_token is true'),
		character_set: z
			.string()
			.min(1)
			.max(256)
			.optional()
			.describe(
				"The character set to use when communicating with the mail server, such as 'UTF-8' or 'US-ASCII'.",
			),
		is_token: z
			.boolean()
			.optional()
			.describe('true when the password is an access token'),
	}),
	'mailRules.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
	}),
	'mailRules.create': z.strictObject({
		name: z.string().min(1).max(256).describe('Name'),
		account: whole.describe('Mailbox, from mailAccounts.list'),
		enabled: z.boolean().describe('false keeps it without using it'),
		folder: z
			.string()
			.min(1)
			.max(256)
			.optional()
			.describe(
				"Subfolders must be separated by a delimiter, often a dot ('.') or slash ('/'), but it varies by mail server.",
			),
		filter_from: z
			.string()
			.max(256)
			.nullable()
			.optional()
			.describe('Part of the sender'),
		filter_to: z
			.string()
			.max(256)
			.nullable()
			.optional()
			.describe('Part of the recipient'),
		filter_subject: z
			.string()
			.max(256)
			.nullable()
			.optional()
			.describe('Part of the subject'),
		filter_body: z
			.string()
			.max(256)
			.nullable()
			.optional()
			.describe('Part of the text'),
		filter_attachment_filename_include: z
			.string()
			.max(256)
			.nullable()
			.optional()
			.describe(
				'Only files with this name. A star stands for any text, as in *.pdf',
			),
		filter_attachment_filename_exclude: z
			.string()
			.max(256)
			.nullable()
			.optional()
			.describe(
				'No files with this name. A star stands for any text, as in *.pdf',
			),
		maximum_age: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Specified in days.'),
		action: z
			.literal([1, 2, 3, 4, 5])
			.describe(
				"1 Delete, 2 Move to specified folder, 3 Mark as read, don't process read mails, 4 Flag the mail, don't process flagged mails, 5 Tag the mail with specified tag, don't process tagged mails",
			),
		action_parameter: z
			.string()
			.nullable()
			.optional()
			.describe('The folder for action 2, or the tag for action 5'),
		assign_title_from: z
			.literal([1, 2, 3])
			.optional()
			.describe(
				'1 Use subject as title, 2 Use attachment filename as title, 3 Do not assign title from rule',
			),
		assign_tags: z.array(whole).optional().describe('Tags to put on'),
		assign_correspondent_from: z
			.literal([1, 2, 3, 4])
			.optional()
			.describe(
				'1 Do not assign a correspondent, 2 Use mail address, 3 Use name (or mail address if not available), 4 Use correspondent selected below',
			),
		assign_correspondent: whole
			.nullable()
			.optional()
			.describe('Correspondent to set'),
		assign_document_type: whole
			.nullable()
			.optional()
			.describe('Document type to set'),
		assign_owner_from_rule: z
			.boolean()
			.optional()
			.describe('true gives the documents the owner of the rule'),
		order: z.number().int().optional().describe('Lower numbers go first'),
		attachment_type: z
			.literal([1, 2])
			.optional()
			.describe(
				"Inline attachments include embedded images, so it's best to combine this option with a filename filter.1 Only process attachments., 2 Process all files, including 'inline' attachments.",
			),
		consumption_scope: z
			.literal([1, 2, 3])
			.optional()
			.describe(
				'1 Only process attachments., 2 Process full Mail (with embedded attachments in file) as .eml, 3 Process full Mail (with embedded attachments in file) as .eml + process attachments as separate documents',
			),
		pdf_layout: z
			.literal([0, 1, 2, 3, 4])
			.optional()
			.describe(
				'0 System default, 1 Text, then HTML, 2 HTML, then text, 3 HTML only, 4 Text only',
			),
		stop_processing: z
			.boolean()
			.optional()
			.describe(
				'true uses no further rule on a mail this one took documents from',
			),
	}),
	'mailRules.get': z.strictObject({
		id: whole.describe('Id of the mail rule'),
	}),
	'mailRules.update': z
		.strictObject({
			id: whole.describe('Id of the mail rule'),
			name: z.string().min(1).max(256).optional().describe('Name'),
			account: whole.optional().describe('Mailbox, from mailAccounts.list'),
			enabled: z
				.boolean()
				.optional()
				.describe('false keeps it without using it'),
			folder: z
				.string()
				.min(1)
				.max(256)
				.optional()
				.describe(
					"Subfolders must be separated by a delimiter, often a dot ('.') or slash ('/'), but it varies by mail server.",
				),
			filter_from: z
				.string()
				.max(256)
				.nullable()
				.optional()
				.describe('Part of the sender'),
			filter_to: z
				.string()
				.max(256)
				.nullable()
				.optional()
				.describe('Part of the recipient'),
			filter_subject: z
				.string()
				.max(256)
				.nullable()
				.optional()
				.describe('Part of the subject'),
			filter_body: z
				.string()
				.max(256)
				.nullable()
				.optional()
				.describe('Part of the text'),
			filter_attachment_filename_include: z
				.string()
				.max(256)
				.nullable()
				.optional()
				.describe(
					'Only files with this name. A star stands for any text, as in *.pdf',
				),
			filter_attachment_filename_exclude: z
				.string()
				.max(256)
				.nullable()
				.optional()
				.describe(
					'No files with this name. A star stands for any text, as in *.pdf',
				),
			maximum_age: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Specified in days.'),
			action: z
				.literal([1, 2, 3, 4, 5])
				.optional()
				.describe(
					"1 Delete, 2 Move to specified folder, 3 Mark as read, don't process read mails, 4 Flag the mail, don't process flagged mails, 5 Tag the mail with specified tag, don't process tagged mails",
				),
			action_parameter: z
				.string()
				.nullable()
				.optional()
				.describe('The folder for action 2, or the tag for action 5'),
			assign_title_from: z
				.literal([1, 2, 3])
				.optional()
				.describe(
					'1 Use subject as title, 2 Use attachment filename as title, 3 Do not assign title from rule',
				),
			assign_tags: z.array(whole).optional().describe('Tags to put on'),
			assign_correspondent_from: z
				.literal([1, 2, 3, 4])
				.optional()
				.describe(
					'1 Do not assign a correspondent, 2 Use mail address, 3 Use name (or mail address if not available), 4 Use correspondent selected below',
				),
			assign_correspondent: whole
				.nullable()
				.optional()
				.describe('Correspondent to set'),
			assign_document_type: whole
				.nullable()
				.optional()
				.describe('Document type to set'),
			assign_owner_from_rule: z
				.boolean()
				.optional()
				.describe('true gives the documents the owner of the rule'),
			order: z.number().int().optional().describe('Lower numbers go first'),
			attachment_type: z
				.literal([1, 2])
				.optional()
				.describe(
					"Inline attachments include embedded images, so it's best to combine this option with a filename filter.1 Only process attachments., 2 Process all files, including 'inline' attachments.",
				),
			consumption_scope: z
				.literal([1, 2, 3])
				.optional()
				.describe(
					'1 Only process attachments., 2 Process full Mail (with embedded attachments in file) as .eml, 3 Process full Mail (with embedded attachments in file) as .eml + process attachments as separate documents',
				),
			pdf_layout: z
				.literal([0, 1, 2, 3, 4])
				.optional()
				.describe(
					'0 System default, 1 Text, then HTML, 2 HTML, then text, 3 HTML only, 4 Text only',
				),
			stop_processing: z
				.boolean()
				.optional()
				.describe(
					'true uses no further rule on a mail this one took documents from',
				),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'mailRules.delete': z.strictObject({
		id: whole.describe('Id of the mail rule'),
	}),
	'ocrTemplates.list': z.strictObject({
		ordering: z
			.string()
			.regex(/^-?(name)$/)
			.optional()
			.describe('Sort by name. Put - in front for the other way round'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
	}),
	'ocrTemplates.create': z.strictObject({
		name: z.string().min(1).max(128).describe('Name'),
		match: z
			.string()
			.max(256)
			.optional()
			.describe(
				'What new documents have to contain to get it by themselves, read as matching_algorithm says',
			),
		matching_algorithm: z
			.literal([0, 1, 2, 3, 4, 5])
			.optional()
			.describe(
				'0 None, 1 Any word, 2 All words, 3 Exact match, 4 Regular expression, 5 Fuzzy word',
			),
		is_insensitive: z
			.boolean()
			.optional()
			.describe('true ignores upper and lower case'),
		source_width: z
			.number()
			.int()
			.min(1)
			.describe('Width of the image the zones were drawn on (px)'),
		source_height: z
			.number()
			.int()
			.min(1)
			.describe('Height of the image the zones were drawn on (px)'),
		sample_document: whole
			.nullable()
			.optional()
			.describe('Document used for previewing zones in the editor'),
		enabled: z.boolean().describe('false keeps it without using it'),
		combine_formats: z
			.record(z.string(), z.string())
			.optional()
			.describe(
				'How the values of several zones go into one field: a text with {Zone name} for each, by the id of a custom field, or by title, asn or created',
			),
		zones: z
			.array(ocrTemplateZoneRequestInput)
			.optional()
			.describe('All areas to read'),
	}),
	'ocrTemplates.get': z.strictObject({
		id: whole.describe('Id of the OCR template'),
	}),
	'ocrTemplates.update': z
		.strictObject({
			id: whole.describe('Id of the OCR template'),
			name: z.string().min(1).max(128).optional().describe('Name'),
			match: z
				.string()
				.max(256)
				.optional()
				.describe(
					'What new documents have to contain to get it by themselves, read as matching_algorithm says',
				),
			matching_algorithm: z
				.literal([0, 1, 2, 3, 4, 5])
				.optional()
				.describe(
					'0 None, 1 Any word, 2 All words, 3 Exact match, 4 Regular expression, 5 Fuzzy word',
				),
			is_insensitive: z
				.boolean()
				.optional()
				.describe('true ignores upper and lower case'),
			source_width: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Width of the image the zones were drawn on (px)'),
			source_height: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Height of the image the zones were drawn on (px)'),
			sample_document: whole
				.nullable()
				.optional()
				.describe('Document used for previewing zones in the editor'),
			enabled: z
				.boolean()
				.optional()
				.describe('false keeps it without using it'),
			combine_formats: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					'How the values of several zones go into one field: a text with {Zone name} for each, by the id of a custom field, or by title, asn or created',
				),
			zones: z
				.array(ocrTemplateZoneRequestInput)
				.optional()
				.describe('All areas to read'),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'ocrTemplates.delete': z.strictObject({
		id: whole.describe('Id of the OCR template'),
	}),
	'ocrTemplates.getPageImage': z.strictObject({
		doc_id: whole.describe('Id of the document'),
		page: whole.describe('Page, from 1'),
	}),
	'ocrTemplates.testZone': z.strictObject({
		document: whole.describe('Id of the document'),
		zone: ocrTemplateZoneTestRequestInput,
	}),
	'mailRules.listProcessedMail': z.strictObject({
		ordering: z
			.string()
			.regex(/^-?(id|rule|folder|uid|subject|received|processed|status)$/)
			.optional()
			.describe(
				'Sort by id, rule, folder, uid, subject, received, processed, status. Put - in front for the other way round',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
		rule: z.number().int().optional().describe('Handled by this mail rule'),
		status: z.string().min(1).optional().describe('With this state'),
	}),
	'mailRules.getProcessedMail': z.strictObject({
		id: whole.describe('Id of the processed mail'),
	}),
	'mailRules.deleteProcessedMail': z.strictObject({
		mail_ids: z
			.array(whole)
			.min(1)
			.describe('Ids of the records, from mailRules.listProcessedMail'),
	}),
	'profile.get': z.strictObject({}),
	'savedViews.list': z.strictObject({
		full_perms: z
			.boolean()
			.optional()
			.describe('Also give who may see and change the record'),
		ordering: z
			.string()
			.regex(/^-?(name)$/)
			.optional()
			.describe('Sort by name. Put - in front for the other way round'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
	}),
	'savedViews.create': z.strictObject({
		name: z.string().min(1).max(128).describe('Name'),
		sort_field: z
			.string()
			.max(128)
			.nullable()
			.optional()
			.describe('Field to sort by, such as created'),
		sort_reverse: z
			.boolean()
			.optional()
			.describe('true puts the newest or last first'),
		filter_rules: z
			.array(savedViewFilterRuleRequestInput)
			.describe('All rules of the view. Several are combined with and'),
		page_size: z
			.number()
			.int()
			.min(1)
			.nullable()
			.optional()
			.describe('Documents on one page'),
		display_mode: z
			.enum(['table', 'smallCards', 'largeCards'])
			.optional()
			.describe('How the documents are shown'),
		display_fields: z
			.array(z.string().min(1))
			.nullable()
			.optional()
			.describe(
				'Columns to show, such as title, created, tag or correspondent',
			),
	}),
	'savedViews.get': z.strictObject({
		id: whole.describe('Id of the saved view'),
		full_perms: z
			.boolean()
			.optional()
			.describe('Also give who may see and change the record'),
	}),
	'savedViews.update': z
		.strictObject({
			id: whole.describe('Id of the saved view'),
			name: z.string().min(1).max(128).optional().describe('Name'),
			sort_field: z
				.string()
				.max(128)
				.nullable()
				.optional()
				.describe('Field to sort by, such as created'),
			sort_reverse: z
				.boolean()
				.optional()
				.describe('true puts the newest or last first'),
			filter_rules: z
				.array(savedViewFilterRuleRequestInput)
				.optional()
				.describe('All rules of the view. Several are combined with and'),
			page_size: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe('Documents on one page'),
			display_mode: z
				.enum(['table', 'smallCards', 'largeCards'])
				.optional()
				.describe('How the documents are shown'),
			display_fields: z
				.array(z.string().min(1))
				.nullable()
				.optional()
				.describe(
					'Columns to show, such as title, created, tag or correspondent',
				),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'savedViews.delete': z.strictObject({
		id: whole.describe('Id of the saved view'),
	}),
	'search.all': z.strictObject({
		db_only: z.boolean().optional().describe('Search only the database'),
		query: z
			.string()
			.min(1)
			.describe('Words to look for, at least 3 characters'),
	}),
	'search.autocomplete': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Number of completions to return'),
		term: z.string().min(1).describe('Term to search for'),
	}),
	'shareLinks.listBundles': z.strictObject({
		created__date__gte: z.iso
			.date()
			.optional()
			.describe('Made on or after this day'),
		created__date__lte: z.iso
			.date()
			.optional()
			.describe('Made on or before this day'),
		expiration__date__gte: z.iso
			.date()
			.optional()
			.describe('Stops working on or after this day'),
		expiration__date__lte: z.iso
			.date()
			.optional()
			.describe('Stops working on or before this day'),
		ordering: z
			.string()
			.regex(/^-?(created|expiration|status)$/)
			.optional()
			.describe(
				'Sort by created, expiration, status. Put - in front for the other way round',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
		status: z
			.enum(['failed', 'pending', 'processing', 'ready'])
			.optional()
			.describe('With this state'),
	}),
	'shareLinks.createBundle': z.strictObject({
		expiration_days: z
			.number()
			.int()
			.min(1)
			.nullable()
			.describe('Days until the link stops working. null means never'),
		file_version: z
			.enum(['archive', 'original'])
			.optional()
			.describe(
				'archive for the PDF made from the file, original for the file itself',
			),
		document_ids: z.array(whole).min(1).describe('Ids of the documents'),
	}),
	'shareLinks.getBundle': z.strictObject({
		id: whole.describe('Id of the share link bundle'),
	}),
	'shareLinks.deleteBundle': z.strictObject({
		id: whole.describe('Id of the share link bundle'),
	}),
	'shareLinks.rebuildBundle': z.strictObject({
		id: whole.describe('Id of the share link bundle'),
	}),
	'shareLinks.list': z.strictObject({
		created__date__gte: z.iso
			.date()
			.optional()
			.describe('Made on or after this day'),
		created__date__lte: z.iso
			.date()
			.optional()
			.describe('Made on or before this day'),
		expiration__date__gte: z.iso
			.date()
			.optional()
			.describe('Stops working on or after this day'),
		expiration__date__lte: z.iso
			.date()
			.optional()
			.describe('Stops working on or before this day'),
		ordering: z
			.string()
			.regex(/^-?(created|expiration|document__title)$/)
			.optional()
			.describe(
				'Sort by created, expiration, document__title. Put - in front for the other way round',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
	}),
	'shareLinks.create': z.strictObject({
		expiration: z.iso
			.datetime({ offset: true })
			.nullable()
			.describe('When the link stops working. null means never'),
		document: whole.describe('Id of the document'),
		file_version: z
			.enum(['archive', 'original'])
			.optional()
			.describe(
				'archive for the PDF made from the file, original for the file itself',
			),
	}),
	'shareLinks.get': z.strictObject({
		id: whole.describe('Id of the share link'),
	}),
	'shareLinks.delete': z.strictObject({
		id: whole.describe('Id of the share link'),
	}),
	'system.getStatistics': z.strictObject({}),
	'system.getStatus': z.strictObject({}),
	'storagePaths.list': z.strictObject({
		full_perms: z
			.boolean()
			.optional()
			.describe('Also give who may see and change the record'),
		id__in: z.array(whole).min(1).optional().describe('Only these ids'),
		name__icontains: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the name, in any case'),
		ordering: z
			.string()
			.regex(/^-?(name|path|matching_algorithm|match|document_count)$/)
			.optional()
			.describe(
				'Sort by name, path, matching_algorithm, match, document_count. Put - in front for the other way round',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
		path__icontains: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the path, in any case'),
	}),
	'storagePaths.create': z.strictObject({
		name: z.string().min(1).max(128).describe('Name'),
		path: z
			.string()
			.min(1)
			.describe(
				'Where files go, such as {{ created_year }}/{{ correspondent }}/{{ title }}',
			),
		match: z
			.string()
			.max(256)
			.optional()
			.describe(
				'What new documents have to contain to get it by themselves, read as matching_algorithm says',
			),
		matching_algorithm: z
			.literal([0, 1, 2, 3, 4, 5, 6])
			.optional()
			.describe(
				'0 None, 1 Any word, 2 All words, 3 Exact match, 4 Regular expression, 5 Fuzzy word, 6 Automatic',
			),
		is_insensitive: z
			.boolean()
			.optional()
			.describe('true ignores upper and lower case'),
	}),
	'storagePaths.get': z.strictObject({
		id: whole.describe('Id of the storage path'),
		full_perms: z
			.boolean()
			.optional()
			.describe('Also give who may see and change the record'),
	}),
	'storagePaths.update': z
		.strictObject({
			id: whole.describe('Id of the storage path'),
			name: z.string().min(1).max(128).optional().describe('Name'),
			path: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Where files go, such as {{ created_year }}/{{ correspondent }}/{{ title }}',
				),
			match: z
				.string()
				.max(256)
				.optional()
				.describe(
					'What new documents have to contain to get it by themselves, read as matching_algorithm says',
				),
			matching_algorithm: z
				.literal([0, 1, 2, 3, 4, 5, 6])
				.optional()
				.describe(
					'0 None, 1 Any word, 2 All words, 3 Exact match, 4 Regular expression, 5 Fuzzy word, 6 Automatic',
				),
			is_insensitive: z
				.boolean()
				.optional()
				.describe('true ignores upper and lower case'),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'storagePaths.delete': z.strictObject({
		id: whole.describe('Id of the storage path'),
	}),
	'storagePaths.test': z.strictObject({
		path: z
			.string()
			.min(1)
			.describe(
				'Where files go, such as {{ created_year }}/{{ correspondent }}/{{ title }}',
			),
		document: whole.describe('Id of the document'),
	}),
	'tags.list': z.strictObject({
		full_perms: z
			.boolean()
			.optional()
			.describe('Also give who may see and change the record'),
		id__in: z.array(whole).min(1).optional().describe('Only these ids'),
		is_root: z.boolean().optional().describe('true for tags without a parent'),
		name__icontains: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the name, in any case'),
		ordering: z
			.string()
			.regex(/^-?(name|color|matching_algorithm|match|document_count)$/)
			.optional()
			.describe(
				'Sort by name, color, matching_algorithm, match, document_count. Put - in front for the other way round',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
	}),
	'tags.create': z.strictObject({
		name: z.string().min(1).max(128).describe('Name'),
		color: z
			.string()
			.min(1)
			.max(7)
			.optional()
			.describe('Color such as #a6cee3'),
		match: z
			.string()
			.max(256)
			.optional()
			.describe(
				'What new documents have to contain to get it by themselves, read as matching_algorithm says',
			),
		matching_algorithm: z
			.literal([0, 1, 2, 3, 4, 5, 6])
			.optional()
			.describe(
				'0 None, 1 Any word, 2 All words, 3 Exact match, 4 Regular expression, 5 Fuzzy word, 6 Automatic',
			),
		is_insensitive: z
			.boolean()
			.optional()
			.describe('true ignores upper and lower case'),
		is_inbox_tag: z
			.boolean()
			.optional()
			.describe(
				'Marks this tag as an inbox tag: All newly consumed documents will be tagged with inbox tags.',
			),
		parent: whole
			.nullable()
			.optional()
			.describe('Tag it belongs under, or null for none'),
	}),
	'tags.get': z.strictObject({
		id: whole.describe('Id of the tag'),
		full_perms: z
			.boolean()
			.optional()
			.describe('Also give who may see and change the record'),
	}),
	'tags.update': z
		.strictObject({
			id: whole.describe('Id of the tag'),
			name: z.string().min(1).max(128).optional().describe('Name'),
			color: z
				.string()
				.min(1)
				.max(7)
				.optional()
				.describe('Color such as #a6cee3'),
			match: z
				.string()
				.max(256)
				.optional()
				.describe(
					'What new documents have to contain to get it by themselves, read as matching_algorithm says',
				),
			matching_algorithm: z
				.literal([0, 1, 2, 3, 4, 5, 6])
				.optional()
				.describe(
					'0 None, 1 Any word, 2 All words, 3 Exact match, 4 Regular expression, 5 Fuzzy word, 6 Automatic',
				),
			is_insensitive: z
				.boolean()
				.optional()
				.describe('true ignores upper and lower case'),
			is_inbox_tag: z
				.boolean()
				.optional()
				.describe(
					'Marks this tag as an inbox tag: All newly consumed documents will be tagged with inbox tags.',
				),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'tags.setParent': z.strictObject({
		id: whole.describe('Id of the tag'),
		parent: whole.nullable().describe('Tag it goes under, or null for none'),
	}),
	'tags.delete': z.strictObject({ id: whole.describe('Id of the tag') }),
	'tasks.list': z.strictObject({
		acknowledged: z.boolean().optional().describe('Acknowledged'),
		date_created_after: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Created After'),
		date_created_before: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Created Before'),
		is_complete: z.boolean().optional().describe('Is Complete'),
		name: z.string().min(1).optional().describe('Name'),
		ordering: z
			.string()
			.regex(
				/^-?(date_created|date_done|status|task_type|duration_seconds|wait_time_seconds)$/,
			)
			.optional()
			.describe(
				'Sort by date_created, date_done, status, task_type, duration_seconds, wait_time_seconds. Put - in front for the other way round',
			),
		owner: z.number().int().optional().describe('Started by this user'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
		result: z.string().min(1).optional().describe('Result'),
		status: z
			.array(z.enum(['failure', 'pending', 'revoked', 'started', 'success']))
			.min(1)
			.optional()
			.describe('With this state'),
		task_id: id.optional().describe('Filter tasks by Celery UUID'),
		task_type: z
			.array(
				z.enum([
					'apply_ai_suggestions',
					'build_share_link',
					'bulk_delete',
					'bulk_update',
					'check_workflows',
					'consume_file',
					'empty_trash',
					'index_optimize',
					'llm_index',
					'mail_fetch',
					'reprocess_document',
					'sanity_check',
					'train_classifier',
				]),
			)
			.min(1)
			.optional()
			.describe('Of this kind'),
		trigger_source: z
			.array(
				z.enum([
					'api_upload',
					'email_consume',
					'folder_consume',
					'manual',
					'scheduled',
					'system',
					'web_ui',
				]),
			)
			.min(1)
			.optional()
			.describe('Trigger Source'),
	}),
	'tasks.get': z.strictObject({ id: whole.describe('Id of the Task') }),
	'tasks.acknowledge': z.strictObject({
		tasks: z.array(whole).min(1).describe('Ids of the tasks, from tasks.list'),
	}),
	'tasks.listActive': z.strictObject({
		acknowledged: z.boolean().optional().describe('Acknowledged'),
		date_created_after: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Created After'),
		date_created_before: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Created Before'),
		is_complete: z.boolean().optional().describe('Is Complete'),
		name: z.string().min(1).optional().describe('Name'),
		owner: z.number().int().optional().describe('Started by this user'),
		result: z.string().min(1).optional().describe('Result'),
		status: z
			.array(z.enum(['failure', 'pending', 'revoked', 'started', 'success']))
			.min(1)
			.optional()
			.describe('With this state'),
		task_type: z
			.array(
				z.enum([
					'apply_ai_suggestions',
					'build_share_link',
					'bulk_delete',
					'bulk_update',
					'check_workflows',
					'consume_file',
					'empty_trash',
					'index_optimize',
					'llm_index',
					'mail_fetch',
					'reprocess_document',
					'sanity_check',
					'train_classifier',
				]),
			)
			.min(1)
			.optional()
			.describe('Of this kind'),
		trigger_source: z
			.array(
				z.enum([
					'api_upload',
					'email_consume',
					'folder_consume',
					'manual',
					'scheduled',
					'system',
					'web_ui',
				]),
			)
			.min(1)
			.optional()
			.describe('Trigger Source'),
	}),
	'tasks.run': z.strictObject({
		task_type: z
			.enum(['train_classifier', 'sanity_check', 'llm_index'])
			.describe('What to run'),
	}),
	'tasks.countByStatus': z.strictObject({}),
	'tasks.summarize': z.strictObject({
		acknowledged: z.boolean().optional().describe('Acknowledged'),
		date_created_after: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Created After'),
		date_created_before: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Created Before'),
		days: z
			.number()
			.int()
			.min(1)
			.max(365)
			.optional()
			.describe(
				'Number of days to include in aggregation (default 30, min 1, max 365)',
			),
		is_complete: z.boolean().optional().describe('Is Complete'),
		name: z.string().min(1).optional().describe('Name'),
		owner: z.number().int().optional().describe('Started by this user'),
		result: z.string().min(1).optional().describe('Result'),
		status: z
			.array(z.enum(['failure', 'pending', 'revoked', 'started', 'success']))
			.min(1)
			.optional()
			.describe('With this state'),
		task_type: z
			.array(
				z.enum([
					'apply_ai_suggestions',
					'build_share_link',
					'bulk_delete',
					'bulk_update',
					'check_workflows',
					'consume_file',
					'empty_trash',
					'index_optimize',
					'llm_index',
					'mail_fetch',
					'reprocess_document',
					'sanity_check',
					'train_classifier',
				]),
			)
			.min(1)
			.optional()
			.describe('Of this kind'),
		trigger_source: z
			.array(
				z.enum([
					'api_upload',
					'email_consume',
					'folder_consume',
					'manual',
					'scheduled',
					'system',
					'web_ui',
				]),
			)
			.min(1)
			.optional()
			.describe('Trigger Source'),
	}),
	'trash.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
	}),
	'trash.restore': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.describe('Documents in the trash, from trash.list'),
	}),
	'trash.delete': z.strictObject({
		documents: z
			.array(whole)
			.min(1)
			.describe('Documents in the trash, from trash.list'),
	}),
	'trash.empty': z.strictObject({}),
	'users.list': z.strictObject({
		ordering: z
			.string()
			.regex(/^-?(username)$/)
			.optional()
			.describe('Sort by username. Put - in front for the other way round'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
		username__icontains: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the username, in any case'),
	}),
	'users.create': z.strictObject({
		username: z.string().min(1).max(150).describe('Name to sign in with'),
		email: z.email().optional().describe('Email address'),
		first_name: z.string().min(1).optional().describe('First name'),
		last_name: z.string().min(1).optional().describe('Last name'),
		is_active: z
			.boolean()
			.optional()
			.describe('false makes a user who cannot sign in'),
		is_staff: z
			.boolean()
			.optional()
			.describe('true opens the administration site'),
		is_superuser: z
			.boolean()
			.optional()
			.describe('true gives every permission'),
		groups: z.array(whole).min(0).optional().describe('Groups of the user'),
		user_permissions: z
			.array(z.string())
			.min(0)
			.optional()
			.describe('Permissions of the user alone, such as view_document'),
	}),
	'users.get': z.strictObject({ id: whole.describe('Id of the user') }),
	'users.update': z
		.strictObject({
			id: whole.describe('Id of the user'),
			username: z
				.string()
				.min(1)
				.max(150)
				.optional()
				.describe('Name to sign in with'),
			email: z.email().optional().describe('Email address'),
			first_name: z.string().min(1).optional().describe('First name'),
			last_name: z.string().min(1).optional().describe('Last name'),
			is_active: z
				.boolean()
				.optional()
				.describe('false makes a user who cannot sign in'),
			is_staff: z
				.boolean()
				.optional()
				.describe('true opens the administration site'),
			is_superuser: z
				.boolean()
				.optional()
				.describe('true gives every permission'),
			groups: z
				.array(whole)
				.min(0)
				.optional()
				.describe('All groups of the user. Ones left out are taken away'),
			user_permissions: z
				.array(z.string())
				.min(0)
				.optional()
				.describe(
					'All permissions of the user alone. Ones left out are taken away',
				),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'users.delete': z.strictObject({ id: whole.describe('Id of the user') }),
	'workflows.list': z.strictObject({
		enabled: z.boolean().optional().describe('true for the ones that are on'),
		id__in: z.array(whole).min(1).optional().describe('Only these ids'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. Left out, 25'),
		trigger_type: z
			.number()
			.int()
			.optional()
			.describe(
				'With a trigger of this kind: 1 consumption started, 2 document added, 3 document updated, 4 scheduled, 5 manual',
			),
	}),
	'workflows.create': z.strictObject({
		name: z.string().min(1).max(256).describe('Name'),
		order: z.number().int().optional().describe('Lower numbers go first'),
		enabled: z.boolean().describe('false keeps it without using it'),
		triggers: z
			.array(workflowTriggerRequestInput)
			.describe('All triggers. Any one of them starts the workflow'),
		actions: z
			.array(workflowActionRequestInput)
			.describe('All actions, in order'),
	}),
	'workflows.get': z.strictObject({ id: whole.describe('Id of the workflow') }),
	'workflows.update': z
		.strictObject({
			id: whole.describe('Id of the workflow'),
			name: z.string().min(1).max(256).optional().describe('Name'),
			order: z.number().int().optional().describe('Lower numbers go first'),
			enabled: z
				.boolean()
				.optional()
				.describe('false keeps it without using it'),
			triggers: z
				.array(workflowTriggerRequestInput)
				.optional()
				.describe('All triggers. Any one of them starts the workflow'),
			actions: z
				.array(workflowActionRequestInput)
				.optional()
				.describe('All actions, in order'),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'workflows.delete': z.strictObject({
		id: whole.describe('Id of the workflow'),
	}),
};

export const paperlessngxEndpointOutputSchemas = {
	'permissions.setForObjects': z.looseObject({ result: z.literal('OK') }),
	'correspondents.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(correspondentReply),
	}),
	'correspondents.create': z.looseObject({
		id: id,
		slug: text.nullish(),
		name: text.nullish(),
		match: text.nullish(),
		matching_algorithm: count.nullish(),
		is_insensitive: flag.nullish(),
		document_count: count.nullish(),
		last_correspondence: text.nullish(),
		owner: count.nullish(),
		permissions: z
			.looseObject({
				view: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
				change: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		user_can_change: flag.nullish(),
	}),
	'correspondents.get': z.looseObject({
		id: id,
		slug: text.nullish(),
		name: text.nullish(),
		match: text.nullish(),
		matching_algorithm: count.nullish(),
		is_insensitive: flag.nullish(),
		document_count: count.nullish(),
		last_correspondence: text.nullish(),
		owner: count.nullish(),
		permissions: z
			.looseObject({
				view: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
				change: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		user_can_change: flag.nullish(),
	}),
	'correspondents.update': z.looseObject({
		id: id,
		slug: text.nullish(),
		name: text.nullish(),
		match: text.nullish(),
		matching_algorithm: count.nullish(),
		is_insensitive: flag.nullish(),
		document_count: count.nullish(),
		last_correspondence: text.nullish(),
		owner: count.nullish(),
		permissions: z
			.looseObject({
				view: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
				change: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		user_can_change: flag.nullish(),
	}),
	'correspondents.delete': z.null(),
	'customFields.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(customFieldReply),
	}),
	'customFields.create': z.looseObject({
		id: id,
		name: text.nullish(),
		data_type: text.nullish(),
		extra_data: open.nullish(),
		document_count: count.nullish(),
	}),
	'customFields.get': z.looseObject({
		id: id,
		name: text.nullish(),
		data_type: text.nullish(),
		extra_data: open.nullish(),
		document_count: count.nullish(),
	}),
	'customFields.update': z.looseObject({
		id: id,
		name: text.nullish(),
		data_type: text.nullish(),
		extra_data: open.nullish(),
		document_count: count.nullish(),
	}),
	'customFields.delete': z.null(),
	'documentTypes.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(documentTypeReply),
	}),
	'documentTypes.create': z.looseObject({
		id: id,
		slug: text.nullish(),
		name: text.nullish(),
		match: text.nullish(),
		matching_algorithm: count.nullish(),
		is_insensitive: flag.nullish(),
		document_count: count.nullish(),
		owner: count.nullish(),
		permissions: z
			.looseObject({
				view: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
				change: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		user_can_change: flag.nullish(),
	}),
	'documentTypes.get': z.looseObject({
		id: id,
		slug: text.nullish(),
		name: text.nullish(),
		match: text.nullish(),
		matching_algorithm: count.nullish(),
		is_insensitive: flag.nullish(),
		document_count: count.nullish(),
		owner: count.nullish(),
		permissions: z
			.looseObject({
				view: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
				change: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		user_can_change: flag.nullish(),
	}),
	'documentTypes.update': z.looseObject({
		id: id,
		slug: text.nullish(),
		name: text.nullish(),
		match: text.nullish(),
		matching_algorithm: count.nullish(),
		is_insensitive: flag.nullish(),
		document_count: count.nullish(),
		owner: count.nullish(),
		permissions: z
			.looseObject({
				view: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
				change: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		user_can_change: flag.nullish(),
	}),
	'documentTypes.delete': z.null(),
	'documents.search': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(documentReply),
	}),
	'documents.get': z.looseObject({
		id: id,
		correspondent: count.nullish(),
		document_type: count.nullish(),
		storage_path: count.nullish(),
		title: text.nullish(),
		content: text.nullish(),
		tags: z.array(count).nullish(),
		created: text.nullish(),
		created_date: text.nullish(),
		modified: text.nullish(),
		added: text.nullish(),
		deleted_at: text.nullish(),
		archive_serial_number: count.nullish(),
		original_file_name: text.nullish(),
		archived_file_name: text.nullish(),
		duplicate_documents: z.array(duplicateDocumentSummaryReply).nullish(),
		owner: count.nullish(),
		permissions: z
			.looseObject({
				view: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
				change: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		user_can_change: flag.nullish(),
		is_shared_by_requester: flag.nullish(),
		notes: z.array(notesReply).nullish(),
		custom_fields: z.array(customFieldInstanceReply).nullish(),
		page_count: count.nullish(),
		mime_type: text.nullish(),
		root_document: count.nullish(),
		versions: z.array(documentVersionInfoReply).nullish(),
	}),
	'documents.update': z.looseObject({
		id: id,
		correspondent: count.nullish(),
		document_type: count.nullish(),
		storage_path: count.nullish(),
		title: text.nullish(),
		content: text.nullish(),
		tags: z.array(count).nullish(),
		created: text.nullish(),
		created_date: text.nullish(),
		modified: text.nullish(),
		added: text.nullish(),
		deleted_at: text.nullish(),
		archive_serial_number: count.nullish(),
		original_file_name: text.nullish(),
		archived_file_name: text.nullish(),
		duplicate_documents: z.array(duplicateDocumentSummaryReply).nullish(),
		owner: count.nullish(),
		permissions: z
			.looseObject({
				view: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
				change: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		user_can_change: flag.nullish(),
		is_shared_by_requester: flag.nullish(),
		notes: z.array(notesReply).nullish(),
		custom_fields: z.array(customFieldInstanceReply).nullish(),
		page_count: count.nullish(),
		mime_type: text.nullish(),
		root_document: count.nullish(),
		versions: z.array(documentVersionInfoReply).nullish(),
	}),
	'documents.setContent': z.looseObject({
		id: id,
		correspondent: count.nullish(),
		document_type: count.nullish(),
		storage_path: count.nullish(),
		title: text.nullish(),
		content: text.nullish(),
		tags: z.array(count).nullish(),
		created: text.nullish(),
		created_date: text.nullish(),
		modified: text.nullish(),
		added: text.nullish(),
		deleted_at: text.nullish(),
		archive_serial_number: count.nullish(),
		original_file_name: text.nullish(),
		archived_file_name: text.nullish(),
		duplicate_documents: z.array(duplicateDocumentSummaryReply).nullish(),
		owner: count.nullish(),
		permissions: z
			.looseObject({
				view: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
				change: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		user_can_change: flag.nullish(),
		is_shared_by_requester: flag.nullish(),
		notes: z.array(notesReply).nullish(),
		custom_fields: z.array(customFieldInstanceReply).nullish(),
		page_count: count.nullish(),
		mime_type: text.nullish(),
		root_document: count.nullish(),
		versions: z.array(documentVersionInfoReply).nullish(),
	}),
	'documents.getAiSuggestions': z.looseObject({
		title: text.nullish(),
		correspondents: z.array(count),
		suggested_correspondents: z.array(text),
		tags: z.array(count),
		suggested_tags: z.array(text),
		document_types: z.array(count),
		suggested_document_types: z.array(text),
		storage_paths: z.array(count),
		suggested_storage_paths: z.array(text),
		dates: z.array(text),
	}),
	'documents.download': FileOutputSchema,
	'documents.listHistory': z.array(
		z.looseObject({
			id: id.nullish(),
			timestamp: text.nullish(),
			action: text.nullish(),
			changes: open.nullish(),
			actor: z
				.looseObject({ id: id.nullish(), username: text.nullish() })
				.nullish(),
		}),
	),
	'documents.getMetadata': z.looseObject({
		original_checksum: text.nullish(),
		original_size: count.nullish(),
		original_mime_type: text.nullish(),
		media_filename: text.nullish(),
		has_archive_version: flag.nullish(),
		original_metadata: z.array(originalMetadataEntryReply),
		archive_checksum: text.nullish(),
		archive_media_filename: text.nullish(),
		original_filename: text.nullish(),
		archive_size: count.nullish(),
		archive_metadata: z.array(archiveMetadataEntryReply).nullish(),
		lang: text.nullish(),
		barcodes: z.array(documentBarcodeReply),
	}),
	'documents.listNotes': z.array(notesReply),
	'documents.addNote': z.array(notesReply).min(1, 'nothing came back'),
	'documents.deleteNote': z.array(notesReply),
	'documents.preview': FileOutputSchema,
	'documents.getRoot': z.looseObject({ root_id: id }),
	'documents.listShareLinks': z.array(
		z.looseObject({
			id: id.nullish(),
			created: text.nullish(),
			expiration: text.nullish(),
			slug: text.nullish(),
		}),
	),
	'documents.getSuggestions': z.looseObject({
		correspondents: z.array(count),
		tags: z.array(count),
		document_types: z.array(count),
		storage_paths: z.array(count),
		dates: z.array(text),
	}),
	'documents.getThumbnail': FileOutputSchema,
	'documents.addVersion': z.uuid(),
	'documents.renameVersion': z.looseObject({
		id: id,
		added: text.nullish(),
		version_label: text.nullish(),
		checksum: text.nullish(),
		version_index: count.nullish(),
		is_root: flag.nullish(),
	}),
	'documents.deleteVersion': z.looseObject({
		result: z.literal('OK'),
		current_version_id: id,
	}),
	'documents.downloadMany': FileOutputSchema,
	'documents.setCorrespondent': z.looseObject({
		result: z.literal('OK'),
		task_id: id,
	}),
	'documents.setDocumentType': z.looseObject({
		result: z.literal('OK'),
		task_id: id,
	}),
	'documents.setStoragePath': z.looseObject({
		result: z.literal('OK'),
		task_id: id,
	}),
	'documents.modifyTags': z.looseObject({
		result: z.literal('OK'),
		task_id: id,
	}),
	'documents.setCustomFields': z.looseObject({
		result: z.literal('OK'),
		task_id: id,
	}),
	'documents.removeCustomFields': z.looseObject({
		result: z.literal('OK'),
		task_id: id,
	}),
	'documents.setPermissions': z.looseObject({
		result: z.literal('OK'),
		task_id: id,
	}),
	'documents.runWorkflow': z.looseObject({
		result: z.literal('OK'),
		task_id: id,
	}),
	'documents.delete': z.looseObject({ result: z.literal('OK'), task_id: id }),
	'documents.editPdf': z.looseObject({ result: z.literal('OK'), task_id: id }),
	'documents.email': z.looseObject({
		message: z.string().regex(/^Email sent$/),
	}),
	'documents.merge': z.looseObject({ result: z.literal('OK'), task_id: id }),
	'documents.mergeAsVersions': z.looseObject({
		result: z.literal('OK'),
		task_id: id,
	}),
	'documents.getNextArchiveNumber': count,
	'documents.upload': z.uuid(),
	'documents.removePassword': z.looseObject({
		result: z.literal('OK'),
		task_id: id,
	}),
	'documents.reprocess': z.looseObject({
		result: z.literal('OK'),
		task_id: id,
	}),
	'documents.rotate': z.looseObject({ result: z.literal('OK'), task_id: id }),
	'documents.runZoneOcr': z.looseObject({
		result: z.literal('OK'),
		task_id: id,
	}),
	'documents.countSelection': z.looseObject({
		selected_correspondents: z.array(correspondentCountsReply),
		selected_tags: z.array(tagCountsReply),
		selected_document_types: z.array(documentTypeCountsReply),
		selected_storage_paths: z.array(storagePathCountsReply),
		selected_custom_fields: z.array(customFieldCountsReply),
	}),
	'groups.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(groupReply),
	}),
	'groups.create': z.looseObject({
		id: id,
		name: text.nullish(),
		permissions: z.array(text).nullish(),
	}),
	'groups.get': z.looseObject({
		id: id,
		name: text.nullish(),
		permissions: z.array(text).nullish(),
	}),
	'groups.update': z.looseObject({
		id: id,
		name: text.nullish(),
		permissions: z.array(text).nullish(),
	}),
	'groups.delete': z.null(),
	'system.listLogs': z.array(text),
	'system.getLog': z.array(text),
	'mailAccounts.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(mailAccountReply),
	}),
	'mailAccounts.create': z.looseObject({
		id: id,
		name: text.nullish(),
		imap_server: text.nullish(),
		imap_port: count.nullish(),
		imap_security: count.nullish(),
		username: text.nullish(),
		password: text.nullish(),
		character_set: text.nullish(),
		is_token: flag.nullish(),
		owner: count.nullish(),
		user_can_change: flag.nullish(),
		account_type: count.nullish(),
		expiration: text.nullish(),
	}),
	'mailAccounts.get': z.looseObject({
		id: id,
		name: text.nullish(),
		imap_server: text.nullish(),
		imap_port: count.nullish(),
		imap_security: count.nullish(),
		username: text.nullish(),
		password: text.nullish(),
		character_set: text.nullish(),
		is_token: flag.nullish(),
		owner: count.nullish(),
		user_can_change: flag.nullish(),
		account_type: count.nullish(),
		expiration: text.nullish(),
	}),
	'mailAccounts.update': z.looseObject({
		id: id,
		name: text.nullish(),
		imap_server: text.nullish(),
		imap_port: count.nullish(),
		imap_security: count.nullish(),
		username: text.nullish(),
		password: text.nullish(),
		character_set: text.nullish(),
		is_token: flag.nullish(),
		owner: count.nullish(),
		user_can_change: flag.nullish(),
		account_type: count.nullish(),
		expiration: text.nullish(),
	}),
	'mailAccounts.delete': z.null(),
	'mailAccounts.process': z.looseObject({ result: z.literal('OK') }),
	'mailAccounts.test': z.looseObject({ success: z.literal(true) }),
	'mailRules.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(mailRuleReply),
	}),
	'mailRules.create': z.looseObject({
		id: id,
		name: text.nullish(),
		account: count.nullish(),
		enabled: flag.nullish(),
		folder: text.nullish(),
		filter_from: text.nullish(),
		filter_to: text.nullish(),
		filter_subject: text.nullish(),
		filter_body: text.nullish(),
		filter_attachment_filename_include: text.nullish(),
		filter_attachment_filename_exclude: text.nullish(),
		maximum_age: count.nullish(),
		action: count.nullish(),
		action_parameter: text.nullish(),
		assign_title_from: count.nullish(),
		assign_tags: z.array(count).nullish(),
		assign_correspondent_from: count.nullish(),
		assign_correspondent: count.nullish(),
		assign_document_type: count.nullish(),
		assign_owner_from_rule: flag.nullish(),
		order: count.nullish(),
		attachment_type: count.nullish(),
		consumption_scope: count.nullish(),
		pdf_layout: count.nullish(),
		owner: count.nullish(),
		user_can_change: flag.nullish(),
		stop_processing: flag.nullish(),
	}),
	'mailRules.get': z.looseObject({
		id: id,
		name: text.nullish(),
		account: count.nullish(),
		enabled: flag.nullish(),
		folder: text.nullish(),
		filter_from: text.nullish(),
		filter_to: text.nullish(),
		filter_subject: text.nullish(),
		filter_body: text.nullish(),
		filter_attachment_filename_include: text.nullish(),
		filter_attachment_filename_exclude: text.nullish(),
		maximum_age: count.nullish(),
		action: count.nullish(),
		action_parameter: text.nullish(),
		assign_title_from: count.nullish(),
		assign_tags: z.array(count).nullish(),
		assign_correspondent_from: count.nullish(),
		assign_correspondent: count.nullish(),
		assign_document_type: count.nullish(),
		assign_owner_from_rule: flag.nullish(),
		order: count.nullish(),
		attachment_type: count.nullish(),
		consumption_scope: count.nullish(),
		pdf_layout: count.nullish(),
		owner: count.nullish(),
		user_can_change: flag.nullish(),
		stop_processing: flag.nullish(),
	}),
	'mailRules.update': z.looseObject({
		id: id,
		name: text.nullish(),
		account: count.nullish(),
		enabled: flag.nullish(),
		folder: text.nullish(),
		filter_from: text.nullish(),
		filter_to: text.nullish(),
		filter_subject: text.nullish(),
		filter_body: text.nullish(),
		filter_attachment_filename_include: text.nullish(),
		filter_attachment_filename_exclude: text.nullish(),
		maximum_age: count.nullish(),
		action: count.nullish(),
		action_parameter: text.nullish(),
		assign_title_from: count.nullish(),
		assign_tags: z.array(count).nullish(),
		assign_correspondent_from: count.nullish(),
		assign_correspondent: count.nullish(),
		assign_document_type: count.nullish(),
		assign_owner_from_rule: flag.nullish(),
		order: count.nullish(),
		attachment_type: count.nullish(),
		consumption_scope: count.nullish(),
		pdf_layout: count.nullish(),
		owner: count.nullish(),
		user_can_change: flag.nullish(),
		stop_processing: flag.nullish(),
	}),
	'mailRules.delete': z.null(),
	'ocrTemplates.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(ocrTemplateReply),
	}),
	'ocrTemplates.create': z.looseObject({
		id: id,
		name: text.nullish(),
		match: text.nullish(),
		matching_algorithm: count.nullish(),
		is_insensitive: flag.nullish(),
		source_width: count.nullish(),
		source_height: count.nullish(),
		sample_document: count.nullish(),
		enabled: flag.nullish(),
		combine_formats: z.record(z.string(), text).nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		zones: z.array(ocrTemplateZoneReply).nullish(),
		owner: count.nullish(),
		user_can_change: flag.nullish(),
	}),
	'ocrTemplates.get': z.looseObject({
		id: id,
		name: text.nullish(),
		match: text.nullish(),
		matching_algorithm: count.nullish(),
		is_insensitive: flag.nullish(),
		source_width: count.nullish(),
		source_height: count.nullish(),
		sample_document: count.nullish(),
		enabled: flag.nullish(),
		combine_formats: z.record(z.string(), text).nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		zones: z.array(ocrTemplateZoneReply).nullish(),
		owner: count.nullish(),
		user_can_change: flag.nullish(),
	}),
	'ocrTemplates.update': z.looseObject({
		id: id,
		name: text.nullish(),
		match: text.nullish(),
		matching_algorithm: count.nullish(),
		is_insensitive: flag.nullish(),
		source_width: count.nullish(),
		source_height: count.nullish(),
		sample_document: count.nullish(),
		enabled: flag.nullish(),
		combine_formats: z.record(z.string(), text).nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		zones: z.array(ocrTemplateZoneReply).nullish(),
		owner: count.nullish(),
		user_can_change: flag.nullish(),
	}),
	'ocrTemplates.delete': z.null(),
	'ocrTemplates.getPageImage': FileOutputSchema,
	'ocrTemplates.testZone': ocrTemplateTestResultReply,
	'mailRules.listProcessedMail': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(processedMailReply),
	}),
	'mailRules.getProcessedMail': z.looseObject({
		id: id,
		owner: count.nullish(),
		rule: count.nullish(),
		folder: text.nullish(),
		uid: text.nullish(),
		subject: text.nullish(),
		received: text.nullish(),
		processed: text.nullish(),
		status: text.nullish(),
		error: text.nullish(),
	}),
	'mailRules.deleteProcessedMail': z.looseObject({
		result: z.literal('OK'),
		deleted_mail_ids: z.array(id),
	}),
	'profile.get': z.looseObject({
		email: text.nullish(),
		password: text.nullish(),
		first_name: text.nullish(),
		last_name: text.nullish(),
		auth_token: text.nullish(),
		social_accounts: z.array(socialAccountReply),
		has_usable_password: flag.nullish(),
		is_mfa_enabled: flag.nullish(),
	}),
	'savedViews.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(savedViewReply),
	}),
	'savedViews.create': z.looseObject({
		id: id,
		name: text.nullish(),
		icon: text.nullish(),
		sort_field: text.nullish(),
		sort_reverse: flag.nullish(),
		filter_rules: z.array(savedViewFilterRuleReply).nullish(),
		page_size: count.nullish(),
		display_mode: z.union([text, count]).nullish(),
		display_fields: z.array(text).nullish(),
		owner: count.nullish(),
		permissions: z
			.looseObject({
				view: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
				change: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		user_can_change: flag.nullish(),
	}),
	'savedViews.get': z.looseObject({
		id: id,
		name: text.nullish(),
		icon: text.nullish(),
		sort_field: text.nullish(),
		sort_reverse: flag.nullish(),
		filter_rules: z.array(savedViewFilterRuleReply).nullish(),
		page_size: count.nullish(),
		display_mode: z.union([text, count]).nullish(),
		display_fields: z.array(text).nullish(),
		owner: count.nullish(),
		permissions: z
			.looseObject({
				view: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
				change: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		user_can_change: flag.nullish(),
	}),
	'savedViews.update': z.looseObject({
		id: id,
		name: text.nullish(),
		icon: text.nullish(),
		sort_field: text.nullish(),
		sort_reverse: flag.nullish(),
		filter_rules: z.array(savedViewFilterRuleReply).nullish(),
		page_size: count.nullish(),
		display_mode: z.union([text, count]).nullish(),
		display_fields: z.array(text).nullish(),
		owner: count.nullish(),
		permissions: z
			.looseObject({
				view: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
				change: z
					.looseObject({
						users: z.array(count).nullish(),
						groups: z.array(count).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		user_can_change: flag.nullish(),
	}),
	'savedViews.delete': z.null(),
	'search.all': z.looseObject({
		total: count.nullish(),
		documents: z.array(documentReply),
		saved_views: z.array(savedViewReply),
		tags: z.array(tagReply),
		correspondents: z.array(correspondentReply),
		document_types: z.array(documentTypeReply),
		storage_paths: z.array(storagePathReply),
		users: z.array(userReply),
		groups: z.array(groupReply),
		mail_rules: z.array(mailRuleReply),
		mail_accounts: z.array(mailAccountReply),
		workflows: z.array(workflowReply),
		custom_fields: z.array(customFieldReply),
	}),
	'search.autocomplete': z.array(text),
	'shareLinks.listBundles': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(shareLinkBundleReply),
	}),
	'shareLinks.createBundle': z.looseObject({
		id: id,
		created: text.nullish(),
		expiration: text.nullish(),
		slug: text.nullish(),
		file_version: text.nullish(),
		status: text.nullish(),
		size_bytes: count.nullish(),
		last_error: open.nullish(),
		built_at: text.nullish(),
		documents: z.array(count).nullish(),
		document_count: count.nullish(),
	}),
	'shareLinks.getBundle': z.looseObject({
		id: id,
		created: text.nullish(),
		expiration: text.nullish(),
		slug: text.nullish(),
		file_version: text.nullish(),
		status: text.nullish(),
		size_bytes: count.nullish(),
		last_error: open.nullish(),
		built_at: text.nullish(),
		documents: z.array(count).nullish(),
		document_count: count.nullish(),
	}),
	'shareLinks.deleteBundle': z.null(),
	'shareLinks.rebuildBundle': z.looseObject({
		id: id,
		created: text.nullish(),
		expiration: text.nullish(),
		slug: text.nullish(),
		file_version: text.nullish(),
		status: text.nullish(),
		size_bytes: count.nullish(),
		last_error: open.nullish(),
		built_at: text.nullish(),
		documents: z.array(count).nullish(),
		document_count: count.nullish(),
	}),
	'shareLinks.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(shareLinkReply),
	}),
	'shareLinks.create': z.looseObject({
		id: id,
		created: text.nullish(),
		expiration: text.nullish(),
		slug: text.nullish(),
		document: count.nullish(),
		document_title: text.nullish(),
		file_version: text.nullish(),
	}),
	'shareLinks.get': z.looseObject({
		id: id,
		created: text.nullish(),
		expiration: text.nullish(),
		slug: text.nullish(),
		document: count.nullish(),
		document_title: text.nullish(),
		file_version: text.nullish(),
	}),
	'shareLinks.delete': z.null(),
	'system.getStatistics': z.looseObject({
		documents_total: count.nullish(),
		documents_inbox: count.nullish(),
		inbox_tag: count.nullish(),
		inbox_tags: z.array(count).nullable(),
		document_file_type_counts: z.array(mimeTypeCountReply),
		character_count: count.nullish(),
		tag_count: count.nullish(),
		correspondent_count: count.nullish(),
		document_type_count: count.nullish(),
		storage_path_count: count.nullish(),
		current_asn: count.nullish(),
	}),
	'system.getStatus': systemStatusReply,
	'storagePaths.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(storagePathReply),
	}),
	'storagePaths.create': z.looseObject({
		id: id,
		slug: text.nullish(),
		name: text.nullish(),
		path: text.nullish(),
		match: text.nullish(),
		matching_algorithm: count.nullish(),
		is_insensitive: flag.nullish(),
		document_count: count.nullish(),
		owner: count.nullish(),
		user_can_change: flag.nullish(),
	}),
	'storagePaths.get': z.looseObject({
		id: id,
		slug: text.nullish(),
		name: text.nullish(),
		path: text.nullish(),
		match: text.nullish(),
		matching_algorithm: count.nullish(),
		is_insensitive: flag.nullish(),
		document_count: count.nullish(),
		owner: count.nullish(),
		user_can_change: flag.nullish(),
	}),
	'storagePaths.update': z.looseObject({
		id: id,
		slug: text.nullish(),
		name: text.nullish(),
		path: text.nullish(),
		match: text.nullish(),
		matching_algorithm: count.nullish(),
		is_insensitive: flag.nullish(),
		document_count: count.nullish(),
		owner: count.nullish(),
		user_can_change: flag.nullish(),
	}),
	'storagePaths.delete': z.null(),
	'storagePaths.test': text,
	'tags.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(tagReply),
	}),
	'tags.create': z.looseObject({
		id: id,
		slug: text.nullish(),
		name: text.nullish(),
		color: text.nullish(),
		text_color: text.nullish(),
		match: text.nullish(),
		matching_algorithm: count.nullish(),
		is_insensitive: flag.nullish(),
		is_inbox_tag: flag.nullish(),
		document_count: count.nullish(),
		owner: count.nullish(),
		user_can_change: flag.nullish(),
		parent: count.nullish(),
		children: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
	}),
	'tags.get': z.looseObject({
		id: id,
		slug: text.nullish(),
		name: text.nullish(),
		color: text.nullish(),
		text_color: text.nullish(),
		match: text.nullish(),
		matching_algorithm: count.nullish(),
		is_insensitive: flag.nullish(),
		is_inbox_tag: flag.nullish(),
		document_count: count.nullish(),
		owner: count.nullish(),
		user_can_change: flag.nullish(),
		parent: count.nullish(),
		children: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
	}),
	'tags.update': z.looseObject({
		id: id,
		slug: text.nullish(),
		name: text.nullish(),
		color: text.nullish(),
		text_color: text.nullish(),
		match: text.nullish(),
		matching_algorithm: count.nullish(),
		is_insensitive: flag.nullish(),
		is_inbox_tag: flag.nullish(),
		document_count: count.nullish(),
		owner: count.nullish(),
		user_can_change: flag.nullish(),
		parent: count.nullish(),
		children: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
	}),
	'tags.setParent': z.looseObject({
		id: id,
		slug: text.nullish(),
		name: text.nullish(),
		color: text.nullish(),
		text_color: text.nullish(),
		match: text.nullish(),
		matching_algorithm: count.nullish(),
		is_insensitive: flag.nullish(),
		is_inbox_tag: flag.nullish(),
		document_count: count.nullish(),
		owner: count.nullish(),
		user_can_change: flag.nullish(),
		parent: count.nullish(),
		children: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
	}),
	'tags.delete': z.null(),
	'tasks.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(taskSerializerV10Reply),
	}),
	'tasks.get': z.looseObject({
		id: id,
		task_id: id.nullish(),
		task_type: text.nullish(),
		task_type_display: text.nullish(),
		trigger_source: text.nullish(),
		trigger_source_display: text.nullish(),
		status: text.nullish(),
		status_display: text.nullish(),
		date_created: text.nullish(),
		date_started: text.nullish(),
		date_done: text.nullish(),
		duration_seconds: count.nullish(),
		wait_time_seconds: count.nullish(),
		input_data: open.nullish(),
		result_data: open.nullish(),
		related_document_ids: z.array(id).nullish(),
		acknowledged: flag.nullish(),
		owner: count.nullish(),
	}),
	'tasks.acknowledge': z.looseObject({ result: z.number() }),
	'tasks.listActive': z.array(taskSerializerV10Reply),
	'tasks.run': z.looseObject({ task_id: z.uuid() }),
	'tasks.countByStatus': taskStatusCountsReply,
	'tasks.summarize': z.array(taskSummaryReply),
	'trash.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(documentReply),
	}),
	'trash.restore': z.looseObject({
		result: z.literal('OK'),
		doc_ids: z.array(id),
	}),
	'trash.delete': z.looseObject({
		result: z.literal('OK'),
		doc_ids: z.array(id),
	}),
	'trash.empty': z.looseObject({
		result: z.literal('OK'),
		doc_ids: z.array(id),
	}),
	'users.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(userReply),
	}),
	'users.create': z.looseObject({
		id: id,
		username: text.nullish(),
		email: text.nullish(),
		password: text.nullish(),
		first_name: text.nullish(),
		last_name: text.nullish(),
		date_joined: text.nullish(),
		is_staff: flag.nullish(),
		is_active: flag.nullish(),
		is_superuser: flag.nullish(),
		groups: z.array(count).nullish(),
		user_permissions: z.array(text).nullish(),
		inherited_permissions: z.array(text).nullish(),
		is_mfa_enabled: flag.nullish(),
	}),
	'users.get': z.looseObject({
		id: id,
		username: text.nullish(),
		email: text.nullish(),
		password: text.nullish(),
		first_name: text.nullish(),
		last_name: text.nullish(),
		date_joined: text.nullish(),
		is_staff: flag.nullish(),
		is_active: flag.nullish(),
		is_superuser: flag.nullish(),
		groups: z.array(count).nullish(),
		user_permissions: z.array(text).nullish(),
		inherited_permissions: z.array(text).nullish(),
		is_mfa_enabled: flag.nullish(),
	}),
	'users.update': z.looseObject({
		id: id,
		username: text.nullish(),
		email: text.nullish(),
		password: text.nullish(),
		first_name: text.nullish(),
		last_name: text.nullish(),
		date_joined: text.nullish(),
		is_staff: flag.nullish(),
		is_active: flag.nullish(),
		is_superuser: flag.nullish(),
		groups: z.array(count).nullish(),
		user_permissions: z.array(text).nullish(),
		inherited_permissions: z.array(text).nullish(),
		is_mfa_enabled: flag.nullish(),
	}),
	'users.delete': z.null(),
	'workflows.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(workflowReply),
	}),
	'workflows.create': z.looseObject({
		id: id,
		name: text.nullish(),
		order: count.nullish(),
		enabled: flag.nullish(),
		triggers: z.array(workflowTriggerReply).nullish(),
		actions: z.array(workflowActionReply).nullish(),
	}),
	'workflows.get': z.looseObject({
		id: id,
		name: text.nullish(),
		order: count.nullish(),
		enabled: flag.nullish(),
		triggers: z.array(workflowTriggerReply).nullish(),
		actions: z.array(workflowActionReply).nullish(),
	}),
	'workflows.update': z.looseObject({
		id: id,
		name: text.nullish(),
		order: count.nullish(),
		enabled: flag.nullish(),
		triggers: z.array(workflowTriggerReply).nullish(),
		actions: z.array(workflowActionReply).nullish(),
	}),
	'workflows.delete': z.null(),
};
