import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// ── Responses ─────────────────────────────────────────────────────────────
// Lenient: every field optional or nullable, unknown fields kept. Xodo Sign
// sends flags as 0/1 and some numbers as strings.

const flag = z.union([z.number(), z.boolean(), z.string()]).nullish();
const num = z.union([z.number(), z.string()]).nullish();
const str = z.string().nullish();

export const BusinessSchema = z
	.object({
		business_id: num,
		business_status: num,
		business_identifier: str,
		business_name: str,
		creation_time_stamp: num,
		is_primary: flag,
	})
	.passthrough();

const DocumentSignerSchema = z
	.object({
		id: num,
		name: str,
		email: str,
		role: str,
		order: num,
		pin: str,
		signer_authentication_sms_enabled: flag,
		signer_authentication_phone_number: str,
		message: str,
		signed: flag,
		signed_timestamp: num,
		required: flag,
		deliver_email: flag,
		language: str,
		declined: flag,
		removed: flag,
		bounced: flag,
		sent: flag,
		viewed: flag,
		/** Only on documents with embedded signing enabled. */
		embedded_signing_url: str,
		status: str,
	})
	.passthrough();

const DocumentRecipientSchema = z
	.object({ name: str, email: str, role: str, language: str })
	.passthrough();

export const DocumentSchema = z
	.object({
		document_hash: z.string(),
		requester_email: str,
		custom_requester_name: str,
		custom_requester_email: str,
		is_draft: flag,
		is_template: flag,
		is_completed: flag,
		is_archived: flag,
		is_deleted: flag,
		is_trashed: flag,
		is_cancelled: flag,
		is_expired: flag,
		embedded: flag,
		in_person: flag,
		embedded_signing_enabled: flag,
		flexible_signing: flag,
		permission: z.union([z.string(), z.number()]).nullish(),
		template_id: str,
		title: str,
		subject: str,
		message: str,
		use_signer_order: flag,
		reminders: flag,
		require_all_signers: flag,
		redirect: str,
		redirect_decline: str,
		client: str,
		created: num,
		completed: num,
		expires: num,
		files: z
			.array(z.object({ name: str, file_id: str, pages: num }).passthrough())
			.nullish(),
		signers: z.array(DocumentSignerSchema).nullish(),
		recipients: z.array(DocumentRecipientSchema).nullish(),
		fields: z.array(z.array(z.record(z.string(), z.unknown()))).nullish(),
		log: z
			.array(
				z.object({ event: str, signer: num, timestamp: num }).passthrough(),
			)
			.nullish(),
		/** Your key-value data; an empty list when there is none. */
		meta: z
			.union([z.record(z.string(), z.unknown()), z.array(z.unknown())])
			.nullish(),
	})
	.passthrough();
export type EversignDocument = z.infer<typeof DocumentSchema>;

export const DocumentListSchema = z.array(DocumentSchema);

/** Send reminder, reassign, cancel, trash and delete answer {success: true}. */
export const SuccessSchema = z
	.object({ success: z.literal(true) })
	.passthrough();

export const AuditEntrySchema = z
	.object({
		entry_id: num,
		event_type: str,
		event_assoc_signer: num,
		event_assoc_signer_name: str,
		event_assoc_signer_email: str,
		event_assoc_signer_additional_data: z.unknown().optional(),
		time_stamp: num,
		document_checksum: str,
		combined_checksum: str,
		client_ip: str,
		signer_ip: str,
		merged_document_file_checksum: str,
	})
	.passthrough();

export const UploadedFileSchema = z
	.object({ file_id: z.string(), total_pages: num })
	.passthrough();

/** A download: the PDF (FileOutput) or, with urlOnly, a link to it. */
export const DownloadSchema = z.union([
	FileOutputSchema,
	z.object({ url: z.string() }).passthrough(),
]);

const PaginationSchema = z
	.object({ limit: num, offset: num, count: num, total: num })
	.passthrough();

export const BulkJobSchema = z
	.object({
		entry_id: num,
		template_hash: str,
		business_id: num,
		user_id: num,
		document_count: num,
		created_at: str,
		/** DOCUMENTS_CREATED or DOCUMENTS_CREATED_WITH_ERRORS. */
		status: str,
	})
	.passthrough();

export const BulkJobListSchema = z
	.object({
		pagination: PaginationSchema.nullish(),
		data: z.array(BulkJobSchema),
	})
	.passthrough();

export const BulkJobStatusSchema = z
	.object({
		bulk_job_created_at: str,
		completed_documents: num,
		cancelled_documents: num,
		in_progress_documents: num,
		document_count: num,
		origin_template: z.record(z.string(), z.unknown()).nullish(),
		bulk_job_owner: z.record(z.string(), z.unknown()).nullish(),
	})
	.passthrough();

export const BulkJobDocumentsSchema = z
	.object({
		pagination: PaginationSchema.nullish(),
		data: z.array(z.record(z.string(), z.unknown())),
	})
	.passthrough();

/** The validated rows, ready for bulkJobs.create, or the validation errors. */
export const BulkCsvValidationSchema = z.union([
	z.array(z.unknown()),
	z.record(z.string(), z.unknown()),
]);

export const BlankCsvSchema = z.object({ csv: z.string() });

export const BusinessEmailSchema = z
	.object({
		hash: z.string(),
		business: str,
		emailAddress: str,
		/** custom_requester */
		scope: str,
		/** unverified or verified */
		status: str,
		createdAt: str,
		createdBy: str,
	})
	.passthrough();

export const BusinessEmailListSchema = z.union([
	z.array(BusinessEmailSchema),
	z
		.object({
			member: z.array(BusinessEmailSchema),
			totalItems: num,
		})
		.passthrough(),
]);

export const NoContentSchema = z.object({ success: z.literal(true) });

// ── Inputs ────────────────────────────────────────────────────────────────

const businessId = z
	.number()
	.int()
	.positive()
	.optional()
	.describe(
		'Business to act in. Default: the businessId option, else the primary business.',
	);

const documentHash = z
	.string()
	.min(1)
	.describe('The document or template hash (its id).');

const language = z
	.string()
	.optional()
	.describe('Language code for this person, e.g. en, de, fr.');

const DocumentFileInput = z
	.object({
		name: z.string().min(1).describe('File name, e.g. contract.pdf.'),
		fileId: z
			.string()
			.optional()
			.describe('A file_id from files.upload (kept 30 days if unused).'),
		fileUrl: z.string().url().optional().describe('Public URL of the file.'),
		fileBase64: z.string().optional().describe('The file, base64-encoded.'),
	})
	.refine(
		(f) =>
			[f.fileId, f.fileUrl, f.fileBase64].filter((v) => v !== undefined)
				.length === 1,
		{ message: 'Give exactly one of fileId, fileUrl or fileBase64' },
	);

const SignerInput = z.object({
	id: z.number().int().positive().describe('Signer number: 1, 2, ...'),
	name: z.string().min(1),
	email: z.string().email(),
	order: z
		.number()
		.int()
		.optional()
		.describe('Signing order when useSignerOrder is on.'),
	pin: z.string().optional().describe('A PIN the signer must enter.'),
	smsAuthentication: z
		.boolean()
		.optional()
		.describe('Verify the signer by SMS (uses SMS credits).'),
	phoneNumber: z
		.string()
		.optional()
		.describe('Phone for SMS authentication, with 00 or + prefix.'),
	message: z.string().optional().describe('Message for this signer only.'),
	deliverEmail: z
		.boolean()
		.optional()
		.describe('With embedded signing: also email this signer. Default false.'),
	language,
});

const RecipientInput = z.object({
	name: z.string().min(1),
	email: z.string().email(),
	language,
});

/**
 * One field to place. Coordinates are in pixels from the top left of the
 * page. signer is the signer id, or "OWNER" for a field nobody signs.
 */
const FieldInput = z
	.object({
		type: z
			.enum([
				'signature',
				'initials',
				'date_signed',
				'note',
				'text',
				'checkbox',
				'radio',
				'dropdown',
				'attachment',
			])
			.describe('Field type.'),
		x: z.number(),
		y: z.number(),
		width: z.number().optional(),
		height: z.number().optional(),
		page: z.number().int().positive(),
		signer: z.union([z.number().int(), z.literal('OWNER')]).optional(),
		name: z.string().optional().describe('Field label.'),
		identifier: z
			.string()
			.min(1)
			.describe('Unique field id; Xodo Sign refuses fields without one.'),
		required: z.boolean().optional(),
		readonly: z.boolean().optional(),
		merge: z
			.boolean()
			.optional()
			.describe('Templates: a merge field filled when the template is used.'),
		validationType: z
			.enum(['email_address', 'letters_only', 'numbers_only'])
			.optional(),
		textStyle: z.string().optional().describe('B, U and/or I, e.g. BU.'),
		textFont: z.string().optional().describe('Font id, e.g. arial.'),
		textSize: z.number().optional(),
		textColor: z.string().optional().describe('Hex color, e.g. #FF0000.'),
		value: z
			.union([z.string(), z.number()])
			.optional()
			.describe('Prefill: 1 to check a box, text, or a dropdown option.'),
		options: z.array(z.string()).optional().describe('Dropdown options.'),
		group: z
			.number()
			.int()
			.optional()
			.describe('Radio group number shared by the buttons of one group.'),
	})
	.passthrough();

const documentSettings = {
	businessId,
	sandbox: z
		.boolean()
		.optional()
		.describe(
			'Sandbox mode: not legally binding, title marked as a test. Default: the sandbox option.',
		),
	title: z.string().optional(),
	message: z.string().optional().describe('Message shown to all signers.'),
	customRequesterName: z.string().optional(),
	customRequesterEmail: z
		.string()
		.email()
		.optional()
		.describe('Sender address; must be verified (see businessEmails).'),
	redirect: z.string().url().optional().describe('URL after signing.'),
	redirectDecline: z.string().url().optional().describe('URL after declining.'),
	client: z.string().optional().describe('Your own reference.'),
	expires: z
		.number()
		.int()
		.optional()
		.describe('Expiry as a Unix timestamp. Default: the business setting.'),
	embeddedSigningEnabled: z
		.boolean()
		.optional()
		.describe(
			'Sign inside your page (iframe) via each signer embedded_signing_url; signers are not emailed unless deliverEmail.',
		),
	meta: z
		.record(z.string(), z.string())
		.optional()
		.describe('Your key-value data, returned with the document.'),
};

export const DocumentsCreateInput = z
	.object({
		...documentSettings,
		isDraft: z
			.boolean()
			.optional()
			.describe('Save as a draft; nothing is sent.'),
		useSignerOrder: z.boolean().optional(),
		reminders: z.boolean().optional().describe('Automatic reminders.'),
		requireAllSigners: z.boolean().optional(),
		flexibleSigning: z
			.boolean()
			.optional()
			.describe('No fields: signers place their own.'),
		useHiddenTags: z
			.boolean()
			.optional()
			.describe('Read hidden tags in the file.'),
		files: z.array(DocumentFileInput).min(1),
		signers: z.array(SignerInput).min(1),
		recipients: z.array(RecipientInput).optional().describe('CCs.'),
		fields: z
			.array(z.array(FieldInput))
			.optional()
			.describe(
				'One list of fields per file, in file order. Left out, a signature page is added.',
			),
	})
	.refine((v) => !v.fields || v.fields.length <= v.files.length, {
		message: 'fields has more lists than there are files',
		path: ['fields'],
	});

const TemplateSignerInput = z.object({
	id: z.number().int().positive(),
	role: z.string().min(1).describe('Role name, e.g. Client.'),
	name: z.string().optional(),
	email: z.string().email().optional(),
	order: z.number().int().optional(),
	pin: z.string().optional(),
	message: z.string().optional(),
	language,
	required: z
		.boolean()
		.optional()
		.describe('Name and email must be given when the template is used.'),
});

const TemplateRecipientInput = z.object({
	role: z.string().min(1),
	name: z.string().optional(),
	email: z.string().email().optional(),
	language,
	required: z.boolean().optional(),
});

export const TemplatesCreateInput = z
	.object({
		businessId,
		sandbox: documentSettings.sandbox,
		isDraft: z.boolean().optional(),
		title: z.string().optional(),
		message: z.string().optional(),
		useSignerOrder: z.boolean().optional(),
		reminders: z.boolean().optional(),
		requireAllSigners: z.boolean().optional(),
		files: z.array(DocumentFileInput).min(1),
		signers: z
			.array(TemplateSignerInput)
			.optional()
			.describe('Signer roles. Without roles the template is an appendix.'),
		recipients: z.array(TemplateRecipientInput).optional(),
		meta: documentSettings.meta,
		fields: z.array(z.array(FieldInput)).optional(),
	})
	.refine((v) => !v.fields || v.fields.length <= v.files.length, {
		message: 'fields has more lists than there are files',
		path: ['fields'],
	});

export const DocumentsUseTemplateInput = z.object({
	...documentSettings,
	templateId: z.string().min(1).describe('The template hash.'),
	signers: z
		.array(
			z.object({
				role: z.string().min(1),
				name: z.string().optional(),
				email: z.string().email().optional(),
				pin: z.string().optional(),
				smsAuthentication: z.boolean().optional(),
				phoneNumber: z.string().optional(),
				message: z.string().optional(),
				deliverEmail: z.boolean().optional(),
				language,
			}),
		)
		.min(1)
		.describe('One entry per signer role; every required role.'),
	recipients: z
		.array(
			z.object({
				role: z.string().min(1),
				name: z.string().min(1),
				email: z.string().email(),
				language,
			}),
		)
		.optional(),
	fields: z
		.array(
			z.object({
				identifier: z.string().min(1),
				value: z.union([z.string(), z.number()]),
			}),
		)
		.optional()
		.describe('Values for the template merge fields, by identifier.'),
});

export const DocumentsGetInput = z.object({ businessId, documentHash });

const page = {
	limit: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Items per page (default and max 500).'),
	page: z.number().int().min(1).optional().describe('Page number, from 1.'),
};

export const DocumentsListInput = z.object({
	businessId,
	type: z
		.enum([
			'all',
			'my_action_required',
			'waiting_for_others',
			'completed',
			'drafts',
			'cancelled',
		])
		.default('all')
		.describe('Which documents.'),
	...page,
});

export const TemplatesListInput = z.object({
	businessId,
	type: z
		.enum(['templates', 'templates_archived', 'template_drafts'])
		.default('templates'),
	...page,
});

export const DocumentsSendReminderInput = z.object({
	businessId,
	documentHash,
	signerId: z.number().int().positive().describe('The signer to remind.'),
});

export const DocumentsReassignSignerInput = z.object({
	businessId,
	documentHash,
	signerId: z.number().int().positive(),
	newSignerName: z.string().min(1),
	newSignerEmail: z.string().email(),
	reason: z.string().optional(),
});

export const DocumentHashInput = z.object({ businessId, documentHash });

export const DocumentsDownloadOriginalInput = z.object({
	businessId,
	documentHash,
});

export const DocumentsDownloadFinalInput = z.object({
	businessId,
	documentHash,
	auditTrail: z
		.boolean()
		.optional()
		.describe('Attach the audit trail to the PDF.'),
	documentId: z
		.union([z.literal('AT'), z.number().int().min(0)])
		.optional()
		.describe('AT for the audit trail only, or a file number from 0.'),
	urlOnly: z
		.boolean()
		.optional()
		.describe('Return a link to the PDF instead of the file.'),
});

export const FilesUploadInput = z.object({
	businessId,
	file: FileInputSchema.describe(
		'The PDF or office file: a public URL, or {base64, filename}.',
	),
});

const templateHash = z.string().min(1).describe('The template hash.');

export const BulkBlankCsvInput = z.object({ businessId, templateHash });

export const BulkValidateCsvInput = z.object({
	businessId,
	templateHash,
	csv: z
		.string()
		.min(1)
		.describe('The CSV text, with the headers bulkSending.getBlankCsv gave.'),
});

export const BulkJobsCreateInput = z.object({
	businessId,
	templateHash,
	rows: z
		.array(z.unknown())
		.min(1)
		.describe(
			'The validated rows exactly as bulkSending.validateCsv returned them (max 250 documents).',
		),
});

const bulkJobId = z
	.union([z.number().int(), z.string().min(1)])
	.describe('Bulk job id.');

export const BulkJobGetInput = z.object({ businessId, bulkJobId });

export const BulkJobDocumentsInput = z.object({
	businessId,
	bulkJobId,
	limit: z.number().int().min(0).max(1000).optional(),
	offset: z.number().int().min(0).optional(),
});

export const BulkJobsListInput = z.object({
	businessId,
	limit: z.number().int().min(0).max(1000).optional(),
	offset: z.number().int().min(0).optional(),
});

export const BusinessesListInput = z.object({});

export const BusinessEmailsListInput = z.object({
	businessId,
	page: z.number().int().min(1).optional(),
	itemsPerPage: z.number().int().min(0).optional(),
	emailAddress: z.string().optional(),
	status: z.enum(['unverified', 'verified']).optional(),
});

const emailHash = z.string().min(1).describe('The business email hash.');

export const BusinessEmailsCreateInput = z.object({
	businessId,
	emailAddress: z.string().email(),
});

export const BusinessEmailHashInput = z.object({ businessId, hash: emailHash });

export const BusinessEmailsVerifyInput = z.object({
	businessId,
	hash: emailHash,
	code: z.string().min(1).describe('The code from the verification email.'),
});

export const EndpointInputSchemas = {
	'businesses.list': BusinessesListInput,
	'documents.create': DocumentsCreateInput,
	'documents.useTemplate': DocumentsUseTemplateInput,
	'documents.get': DocumentsGetInput,
	'documents.list': DocumentsListInput,
	'documents.sendReminder': DocumentsSendReminderInput,
	'documents.reassignSigner': DocumentsReassignSignerInput,
	'documents.cancel': DocumentHashInput,
	'documents.trash': DocumentHashInput,
	'documents.delete': DocumentHashInput,
	'documents.downloadOriginal': DocumentsDownloadOriginalInput,
	'documents.downloadFinal': DocumentsDownloadFinalInput,
	'documents.auditLog': DocumentHashInput,
	'templates.create': TemplatesCreateInput,
	'templates.list': TemplatesListInput,
	'files.upload': FilesUploadInput,
	'bulkSending.getBlankCsv': BulkBlankCsvInput,
	'bulkSending.validateCsv': BulkValidateCsvInput,
	'bulkJobs.create': BulkJobsCreateInput,
	'bulkJobs.get': BulkJobGetInput,
	'bulkJobs.getStatus': BulkJobGetInput,
	'bulkJobs.listDocuments': BulkJobDocumentsInput,
	'bulkJobs.list': BulkJobsListInput,
	'businessEmails.list': BusinessEmailsListInput,
	'businessEmails.create': BusinessEmailsCreateInput,
	'businessEmails.get': BusinessEmailHashInput,
	'businessEmails.delete': BusinessEmailHashInput,
	'businessEmails.sendVerification': BusinessEmailHashInput,
	'businessEmails.verify': BusinessEmailsVerifyInput,
} as const;

export const EndpointOutputSchemas = {
	'businesses.list': z.array(BusinessSchema),
	'documents.create': DocumentSchema,
	'documents.useTemplate': DocumentSchema,
	'documents.get': DocumentSchema,
	'documents.list': DocumentListSchema,
	'documents.sendReminder': SuccessSchema,
	'documents.reassignSigner': SuccessSchema,
	'documents.cancel': SuccessSchema,
	'documents.trash': SuccessSchema,
	'documents.delete': SuccessSchema,
	'documents.downloadOriginal': DownloadSchema,
	'documents.downloadFinal': DownloadSchema,
	'documents.auditLog': z.array(AuditEntrySchema),
	'templates.create': DocumentSchema,
	'templates.list': DocumentListSchema,
	'files.upload': UploadedFileSchema,
	'bulkSending.getBlankCsv': BlankCsvSchema,
	'bulkSending.validateCsv': BulkCsvValidationSchema,
	'bulkJobs.create': z.record(z.string(), z.unknown()),
	'bulkJobs.get': BulkJobSchema,
	'bulkJobs.getStatus': BulkJobStatusSchema,
	'bulkJobs.listDocuments': BulkJobDocumentsSchema,
	'bulkJobs.list': BulkJobListSchema,
	'businessEmails.list': z.array(BusinessEmailSchema),
	'businessEmails.create': BusinessEmailSchema,
	'businessEmails.get': BusinessEmailSchema,
	'businessEmails.delete': NoContentSchema,
	'businessEmails.sendVerification': BusinessEmailSchema,
	'businessEmails.verify': NoContentSchema,
} as const;

export type EversignOperationName = keyof typeof EndpointInputSchemas;
export type EversignInputs = {
	[K in EversignOperationName]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type EversignOutputs = {
	[K in EversignOperationName]: z.infer<(typeof EndpointOutputSchemas)[K]>;
};
