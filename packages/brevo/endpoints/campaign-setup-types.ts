import { z } from 'zod';
import { ContactSchema } from './contact-schema';

/**
 * Inputs and outputs of the operations that prepare a campaign: contact lists,
 * folders, attributes, segments, senders, email templates and automations.
 *
 * Inputs are strict, so a misspelled field is refused instead of dropped.
 * Outputs end in catchall(z.unknown()): Brevo adds fields without notice, and
 * the caller should get them.
 * Optional response fields are nullish, because Brevo sends null for a field
 * that is not set, whether or not its reference says so.
 */

const id = z.number().int().positive();
const sort = z
	.enum(['asc', 'desc'])
	.optional()
	.describe('By creation date. Newest first (desc) by default.');
const offset = z.number().int().min(0).optional();
const page = (max: number, byDefault: number) => ({
	limit: z
		.number()
		.int()
		.min(1)
		.max(max)
		.optional()
		.describe(`Items per page, ${byDefault} by default, ${max} at most.`),
	offset,
	sort,
});

const SuccessSchema = z.object({ success: z.boolean() });
const CreatedSchema = z.object({ id: z.number() }).catchall(z.unknown());
const count = z.number().nullish();

// ── Contacts ────────────────────────────────────────────────────────────────

const ContactsCreateDoubleOptInInputSchema = z.strictObject({
	email: z.email().describe('Where the confirmation email is sent.'),
	templateId: id.describe(
		'An active double opt-in template (emailTemplates.get shows doiTemplate: true).',
	),
	includeListIds: z
		.array(id)
		.min(1)
		.describe('Lists the contact joins once they confirm.'),
	excludeListIds: z.array(id).optional(),
	redirectionUrl: z
		.url()
		.describe('Page the contact lands on after confirming.'),
	attributes: z
		.record(
			z.string(),
			z.union([z.string(), z.number(), z.boolean(), z.array(z.string())]),
		)
		.optional()
		.describe('Attributes must already exist in the account.'),
});

const ContactsImportInputSchema = z
	.strictObject({
		fileUrl: z
			.url()
			.optional()
			.describe('Public URL of a .csv, .txt or .json file.'),
		fileBody: z
			.string()
			.optional()
			.describe('CSV text, columns separated by semicolons. 10 MB at most.'),
		jsonBody: z
			.array(
				z.strictObject({
					email: z.string().optional(),
					attributes: z.record(z.string(), z.unknown()).optional(),
				}),
			)
			.optional()
			.describe('Contacts as JSON. 10 MB at most.'),
		listIds: z
			.array(id)
			.optional()
			.describe('Lists to import into. Needed without newList.'),
		newList: z
			.strictObject({ listName: z.string().min(1), folderId: id })
			.optional()
			.describe('Create this list first and import into it.'),
		notifyUrl: z
			.url()
			.optional()
			.describe('Called when the import has finished.'),
		disableNotification: z.boolean().optional(),
		emailBlacklist: z
			.boolean()
			.optional()
			.describe('true blocklists every imported contact for email.'),
		smsBlacklist: z.boolean().optional(),
		updateExistingContacts: z.boolean().optional().describe('true by default.'),
		emptyContactsAttributes: z
			.boolean()
			.optional()
			.describe('true lets empty fields erase what a contact already has.'),
	})
	.refine(
		(input) =>
			[input.fileUrl, input.fileBody, input.jsonBody].filter(
				(source) => source !== undefined,
			).length === 1,
		{ message: 'Pass exactly one of fileUrl, fileBody or jsonBody.' },
	)
	.refine((input) => Boolean(input.listIds?.length || input.newList), {
		message: 'Pass listIds or newList.',
	});

const ProcessSchema = z
	.object({
		id: z.number(),
		status: z
			.string()
			.nullish()
			.describe('queued, in_process, completed, failed or cancelled.'),
		name: z.string().nullish(),
		export_url: z.string().nullish(),
	})
	.catchall(z.unknown());

// ── Lists and folders ───────────────────────────────────────────────────────

const ListSchema = z
	.object({
		id: z.number(),
		name: z.string(),
		folderId: z.number().nullish(),
		totalSubscribers: z.number().nullish(),
		totalBlacklisted: z.number().nullish(),
		uniqueSubscribers: z.number().nullish(),
	})
	.catchall(z.unknown());

const ListDetailSchema = ListSchema.extend({
	createdAt: z.string().nullish(),
	dynamicList: z.boolean().nullish(),
	campaignStats: z.array(z.record(z.string(), z.unknown())).nullish(),
}).catchall(z.unknown());

const ListsPageSchema = z
	.object({ lists: z.array(ListSchema).nullish(), count })
	.catchall(z.unknown());

const FolderSchema = z
	.object({
		id: z.number(),
		name: z.string(),
		totalSubscribers: z.number().nullish(),
		totalBlacklisted: z.number().nullish(),
		uniqueSubscribers: z.number().nullish(),
	})
	.catchall(z.unknown());

const contactSelectors = {
	listId: id,
	emails: z.array(z.email()).min(1).max(150).optional(),
	ids: z.array(id).min(1).max(150).optional().describe('Contact ids.'),
	extIds: z.array(z.string()).min(1).max(150).optional(),
};

const ListsAddContactsInputSchema = z
	.strictObject(contactSelectors)
	.refine(
		(input) =>
			[input.emails, input.ids, input.extIds].filter((value) => value)
				.length === 1,
		{ message: 'Pass exactly one of emails, ids or extIds.' },
	);

const ListsRemoveContactsInputSchema = z
	.strictObject({
		...contactSelectors,
		all: z
			.literal(true)
			.optional()
			.describe('Empty the whole list. Runs in the background.'),
	})
	.refine(
		(input) =>
			[input.emails, input.ids, input.extIds, input.all].filter(
				(value) => value,
			).length === 1,
		{ message: 'Pass exactly one of emails, ids, extIds or all.' },
	);

const membership = {
	success: z.array(z.union([z.string(), z.number()])).nullish(),
	failure: z
		.array(z.union([z.string(), z.number()]))
		.nullish()
		.describe('Already in (or not in) the list, or no such contact.'),
	total: z.number().nullish(),
	processId: z
		.number()
		.nullish()
		.describe('With all: true. Follow it with processes.get.'),
};

// Brevo's reference shows the result both inside `contacts` and at the top.
const ListMembershipSchema = z
	.object({
		contacts: z.object(membership).catchall(z.unknown()).nullish(),
		...membership,
	})
	.catchall(z.unknown());

// ── Attributes ──────────────────────────────────────────────────────────────

const attributeOptions = {
	value: z
		.string()
		.optional()
		.describe('calculated and global attributes: the formula.'),
	enumeration: z
		.array(z.strictObject({ value: z.number().int(), label: z.string() }))
		.optional()
		.describe('category attributes: every value with its label.'),
	multiCategoryOptions: z
		.array(z.string().max(200))
		.optional()
		.describe('normal attributes of type multiple-choice: the options.'),
};

const AttributeSchema = z
	.object({
		name: z.string(),
		category: z.string(),
		type: z.string().nullish(),
		calculatedValue: z.string().nullish(),
		enumeration: z
			.array(
				z
					.object({
						value: z.number().nullish(),
						valueStr: z.string().nullish(),
						label: z.string().nullish(),
					})
					.catchall(z.unknown()),
			)
			.nullish(),
		multiCategoryOptions: z.array(z.string()).nullish(),
	})
	.catchall(z.unknown());

// ── Senders and templates ───────────────────────────────────────────────────

const SenderSchema = z
	.object({
		id: z.number(),
		name: z.string().nullish(),
		email: z.string().nullish(),
		active: z.boolean().nullish(),
		ips: z.array(z.record(z.string(), z.unknown())).nullish(),
	})
	.catchall(z.unknown());

const TemplateSenderInputSchema = z
	.strictObject({
		id: id.optional(),
		email: z.email().optional(),
		name: z.string().optional(),
	})
	.refine(
		(sender) => (sender.id !== undefined) !== (sender.email !== undefined),
		{ message: 'Pass either id or email, from senders.list.' },
	);

const templateFields = {
	htmlContent: z
		.string()
		.min(10)
		.optional()
		.describe('The email as HTML. Pass this or htmlUrl.'),
	htmlUrl: z.url().optional(),
	replyTo: z.email().optional(),
	toField: z
		.string()
		.optional()
		.describe('Personalised To name, e.g. {FNAME} {LNAME}.'),
	tag: z.string().optional(),
	attachmentUrl: z.url().optional(),
	isActive: z
		.boolean()
		.optional()
		.describe('Campaigns and automations need an active template.'),
};

const TemplateSchema = z
	.object({
		id: z.number(),
		name: z.string(),
		subject: z.string().nullish(),
		isActive: z.boolean().nullish(),
		testSent: z.boolean().nullish(),
		sender: z
			.object({
				id: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
			})
			.catchall(z.unknown())
			.nullish(),
		replyTo: z.string().nullish(),
		toField: z.string().nullish(),
		tag: z.string().nullish(),
		htmlContent: z.string().nullish(),
		doiTemplate: z
			.boolean()
			.nullish()
			.describe(
				'true for a double opt-in template. Only on emailTemplates.get.',
			),
		createdAt: z.string().nullish(),
		modifiedAt: z.string().nullish(),
	})
	.catchall(z.unknown());

// ── Automations ─────────────────────────────────────────────────────────────

// Brevo decides which trigger and step types an account may use, and its live
// catalog lists more than its reference does (form_submitted, email_opened,
// conditional_split…). So the type is any catalog name, and triggers and steps
// keep fields that aren't named here. Brevo reports a wrong field by its path.
const nodeType = z.string().regex(/^[a-z][a-z0-9_]{0,63}$/);

const named = z.strictObject({ id, name: z.string() });
// Settings whose keys depend on the type, or that Brevo documents as open.
const fields = z.record(z.string(), z.unknown());

const reentry = z
	.strictObject({
		allowed: z.boolean().optional(),
		delay: z
			.string()
			.optional()
			.describe('ISO 8601, e.g. P1D. Only with allowed: true.'),
	})
	.optional()
	.describe('Left out, a contact goes through the automation once, ever.');

const triggerFields = {
	type: nodeType.describe(
		'From automations.getCatalog, e.g. added_to_lists, form_submitted, custom_event or anniversary.',
	),
	lists: z
		.array(named)
		.optional()
		.describe('added_to_lists, removed_from_lists: from lists.list.'),
	forms: z
		.array(z.strictObject({ id: z.string(), name: z.string() }))
		.optional()
		.describe(
			"form_submitted: forms made in Brevo. The id is the 24-character one in the form's URL.",
		),
	event_name: z
		.string()
		.max(100)
		.optional()
		.describe('custom_event: one of event_names in automations.getCatalog.'),
	segment: named
		.optional()
		.describe('contact_match_one_segment: from segments.list.'),
	schedule: fields
		.optional()
		.describe(
			'contact_match_one_segment, anniversary: { time: "9:00", timezone: "Europe/Paris" }, plus interval and its fields for a segment.',
		),
	attribute: z
		.string()
		.optional()
		.describe('anniversary: a date attribute from attributes.list.'),
	when: z.enum(['same_day', 'before_the_date', 'after_the_date']).optional(),
	offset: z
		.strictObject({
			duration: z.number().int(),
			unit: z.enum(['day', 'week', 'month']),
		})
		.optional()
		.describe('anniversary: how long before or after the date.'),
};

const stepFields = {
	type: nodeType.describe(
		'From automations.getCatalog, e.g. send_email, time_delay or conditional_split.',
	),
	send_email: fields
		.optional()
		.describe('{ template_id }, from emailTemplates.list.'),
	time_delay: fields.optional().describe('{ duration: "P2D" }, ISO 8601.'),
	add_to_list: fields.optional().describe('{ lists: [{ id, name }] }'),
	remove_from_list: fields.optional().describe('{ lists: [{ id, name }] }'),
	update_contact_attribute: fields.optional(),
	call_webhook: fields.optional(),
	send_sms: fields.optional(),
	delete_contact: fields.optional().describe('{}. Must be the last step.'),
	blocklist_contact: fields.optional(),
	start_another_workflow: fields.optional().describe('{ workflow_id }'),
	go_to_step: fields.optional().describe('{ step }'),
	percentage_split: fields
		.optional()
		.describe('{ variants: [{ percentage, next }] }, adding up to 100.'),
};

const stepLabel = z.string().regex(/^[A-Za-z0-9_-]{1,32}$/);
const nodeId = z.union([z.number().int(), stepLabel]);

const workflowText = {
	name: z.string().min(1).max(255),
	description: z.string().optional(),
	reentry,
};

const newWorkflow = {
	...workflowText,
	triggers: z
		.array(z.looseObject(triggerFields))
		.min(1)
		.max(3)
		.describe('What starts the automation, each type at most once.'),
	steps: z
		.array(
			z.looseObject({
				id: stepLabel.describe('Your own label for the step.'),
				next: stepLabel
					.nullable()
					.describe('Label of the next step, or null for the last one.'),
				...stepFields,
			}),
		)
		.min(1)
		.max(50)
		.describe(
			'Each step carries its settings under its own type, e.g. { id: "mail", type: "send_email", send_email: { template_id: 12 }, next: null }. automations.getStepSchema gives the fields of a type.',
		),
};

const editedWorkflow = {
	...workflowText,
	triggers: z
		.array(z.looseObject({ id: nodeId.optional(), ...triggerFields }))
		.min(1)
		.max(3)
		.describe(
			'The whole new list. Keep the numeric id of a trigger to keep it.',
		),
	steps: z
		.array(
			z.looseObject({ id: nodeId, next: nodeId.nullable(), ...stepFields }),
		)
		.min(1)
		.max(50)
		.describe('The whole new list. A stored step left out is removed.'),
};

const AutomationsValidateInputSchema = z.strictObject({
	...editedWorkflow,
	workflow_id: id
		.optional()
		.describe('Check the body as an edit of this automation instead.'),
	version: z.string().optional().describe('Only with workflow_id.'),
	confirm_contact_exit: z
		.boolean()
		.optional()
		.describe('Only with workflow_id.'),
});

const AutomationsUpdateInputSchema = z.strictObject({
	workflow_id: id,
	version: z
		.string()
		.describe('From automations.get. An edit of an older version is refused.'),
	confirm_contact_exit: z
		.boolean()
		.optional()
		.describe('true accepts that contacts waiting on removed steps leave.'),
	...editedWorkflow,
});

const IssueSchema = z
	.object({
		path: z.string().nullish(),
		code: z.string().nullish(),
		message: z.string().nullish(),
		template_id: z.number().nullish(),
	})
	.catchall(z.unknown());

const WorkflowStatusSchema = z
	.string()
	.describe('active, pause, or inactive (a draft or a stopped automation).');

const WorkflowSchema = z
	.object({
		id: z.number().nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		version: z.string().nullish().describe('Needed by automations.update.'),
		status: WorkflowStatusSchema.nullish(),
		editor: z.string().nullish(),
		editor_url: z.string().nullish().describe('Opens the automation in Brevo.'),
		triggers: z.array(fields).nullish(),
		steps: z.array(fields).nullish(),
		request: fields
			.nullish()
			.describe('With format: request, the body to edit and send back.'),
		templates: fields.nullish(),
		unsupported: z
			.array(fields)
			.nullish()
			.describe('With format: request. When not empty, edit it in Brevo.'),
		preserved: fields.nullish(),
	})
	.catchall(z.unknown());

const CatalogTypeSchema = z
	.object({
		type: z.string(),
		category: z.string().nullish(),
		description: z.string().nullish(),
	})
	.catchall(z.unknown());

// ── Collections ─────────────────────────────────────────────────────────────

const EmptyInputSchema = z.strictObject({}).optional();

export const BrevoCampaignSetupInputSchemas = {
	contactsCreateDoubleOptIn: ContactsCreateDoubleOptInInputSchema,
	contactsImport: ContactsImportInputSchema,
	processesGet: z.strictObject({ processId: id }),

	listsList: z.strictObject(page(50, 10)).optional(),
	listsGet: z.strictObject({
		listId: id,
		startDate: z
			.string()
			.optional()
			.describe('Campaign statistics from here. Needs endDate.'),
		endDate: z.string().optional(),
	}),
	listsCreate: z.strictObject({
		name: z.string().min(1),
		folderId: id.describe('From folders.list. Every list lives in a folder.'),
	}),
	listsUpdate: z
		.strictObject({
			listId: id,
			name: z.string().min(1).optional(),
			folderId: id.optional().describe('Move the list to this folder.'),
		})
		.refine(
			(input) => (input.name !== undefined) !== (input.folderId !== undefined),
			{ message: 'Pass name or folderId. Brevo changes one at a time.' },
		),
	listsDelete: z.strictObject({ listId: id }),
	listsListContacts: z.strictObject({
		listId: id,
		modifiedSince: z.string().optional(),
		...page(500, 50),
	}),
	listsAddContacts: ListsAddContactsInputSchema,
	listsRemoveContacts: ListsRemoveContactsInputSchema,

	foldersList: z.strictObject(page(50, 10)).optional(),
	foldersGet: z.strictObject({ folderId: id }),
	foldersCreate: z.strictObject({ name: z.string().min(1) }),
	foldersUpdate: z.strictObject({ folderId: id, name: z.string().min(1) }),
	foldersDelete: z.strictObject({ folderId: id }),
	foldersListLists: z.strictObject({ folderId: id, ...page(50, 10) }),

	attributesList: EmptyInputSchema,
	attributesCreate: z.strictObject({
		category: z.enum([
			'normal',
			'transactional',
			'category',
			'calculated',
			'global',
		]),
		name: z.string().min(1),
		type: z
			.enum([
				'text',
				'date',
				'float',
				'boolean',
				'id',
				'category',
				'multiple-choice',
				'user',
			])
			.optional()
			.describe(
				"Needed for normal, transactional and category attributes. For the category one it is 'category'.",
			),
		isRecurring: z
			.boolean()
			.optional()
			.describe('calculated and global attributes.'),
		...attributeOptions,
	}),
	attributesUpdate: z.strictObject({
		category: z.enum(['normal', 'category', 'calculated', 'global']),
		name: z.string().min(1),
		...attributeOptions,
	}),
	attributesDelete: z.strictObject({
		category: z.enum([
			'normal',
			'transactional',
			'category',
			'calculated',
			'global',
		]),
		name: z.string().min(1),
	}),

	segmentsList: z.strictObject(page(50, 10)).optional(),

	sendersList: z
		.strictObject({
			ip: z.string().optional(),
			domain: z.string().optional(),
		})
		.optional(),

	emailTemplatesList: z
		.strictObject({
			templateStatus: z
				.boolean()
				.optional()
				.describe('true for active templates, false for inactive ones.'),
			...page(1000, 50),
		})
		.optional(),
	emailTemplatesGet: z.strictObject({ templateId: id }),
	emailTemplatesCreate: z
		.strictObject({
			templateName: z.string().min(1),
			subject: z.string().min(1),
			sender: TemplateSenderInputSchema,
			...templateFields,
		})
		.refine(
			(input) =>
				(input.htmlContent !== undefined) !== (input.htmlUrl !== undefined),
			{ message: 'Pass htmlContent or htmlUrl.' },
		),
	emailTemplatesUpdate: z.strictObject({
		templateId: id,
		templateName: z.string().min(1).optional(),
		subject: z.string().min(1).optional(),
		sender: TemplateSenderInputSchema.optional(),
		...templateFields,
	}),
	emailTemplatesDelete: z.strictObject({ templateId: id }),

	automationsGetCatalog: z
		.strictObject({
			category: z
				.string()
				.optional()
				.describe('Only one category, e.g. contacts, email or ecommerce.'),
		})
		.optional(),
	automationsGetStepSchema: z.strictObject({
		type: z
			.string()
			.regex(/^[a-z][a-z0-9_]{0,63}$/)
			.describe('A trigger or step type from automations.getCatalog.'),
	}),
	automationsList: z
		.strictObject({
			name: z.string().min(1).max(255).optional().describe('Part of the name.'),
			status: z.enum(['active', 'pause', 'inactive']).optional(),
			limit: z.number().int().min(1).max(100).optional(),
			offset,
		})
		.optional(),
	automationsGet: z.strictObject({
		workflow_id: id,
		format: z
			.literal('request')
			.optional()
			.describe('Return a body to edit and pass to automations.update.'),
	}),
	automationsValidate: AutomationsValidateInputSchema,
	automationsCreate: z.strictObject(newWorkflow),
	automationsUpdate: AutomationsUpdateInputSchema,
	automationsUpdateStatus: z.strictObject({
		workflow_id: id,
		status: z
			.enum(['active', 'pause', 'inactive'])
			.describe(
				'active starts it for real contacts. pause lets no new contact in. inactive stops it, and every contact in it leaves for good.',
			),
	}),
	automationsGetMetrics: z.strictObject({
		workflow_id: id,
		date_range: z
			.enum(['last_7_days', 'last_30_days', 'last_90_days'])
			.optional()
			.describe('Not together with from_date and to_date.'),
		from_date: z.string().optional(),
		to_date: z.string().optional(),
		include: z
			.literal('steps')
			.optional()
			.describe('Adds the numbers of every step.'),
	}),
} as const;

export const BrevoCampaignSetupOutputSchemas = {
	contactsCreateDoubleOptIn: SuccessSchema,
	contactsImport: z.object({ processId: z.number() }).catchall(z.unknown()),
	processesGet: ProcessSchema,

	listsList: ListsPageSchema,
	listsGet: ListDetailSchema,
	listsCreate: CreatedSchema,
	listsUpdate: SuccessSchema,
	listsDelete: SuccessSchema,
	listsListContacts: z
		.object({ contacts: z.array(ContactSchema).nullish(), count })
		.catchall(z.unknown()),
	listsAddContacts: ListMembershipSchema,
	listsRemoveContacts: ListMembershipSchema,

	foldersList: z
		.object({ folders: z.array(FolderSchema).nullish(), count })
		.catchall(z.unknown()),
	foldersGet: FolderSchema,
	foldersCreate: CreatedSchema,
	foldersUpdate: SuccessSchema,
	foldersDelete: SuccessSchema,
	foldersListLists: ListsPageSchema,

	attributesList: z
		.object({ attributes: z.array(AttributeSchema).nullish() })
		.catchall(z.unknown()),
	attributesCreate: SuccessSchema,
	attributesUpdate: SuccessSchema,
	attributesDelete: SuccessSchema,

	segmentsList: z
		.object({
			segments: z
				.array(
					z
						.object({
							id: z.number(),
							segmentName: z.string().nullish(),
							categoryName: z.string().nullish(),
							updatedAt: z.string().nullish(),
						})
						.catchall(z.unknown()),
				)
				.nullish(),
			count,
		})
		.catchall(z.unknown()),

	sendersList: z
		.object({ senders: z.array(SenderSchema).nullish() })
		.catchall(z.unknown()),

	emailTemplatesList: z
		.object({ templates: z.array(TemplateSchema).nullish(), count })
		.catchall(z.unknown()),
	emailTemplatesGet: TemplateSchema,
	emailTemplatesCreate: CreatedSchema,
	emailTemplatesUpdate: SuccessSchema,
	emailTemplatesDelete: SuccessSchema,

	automationsGetCatalog: z
		.object({
			triggers: z.array(CatalogTypeSchema).nullish(),
			unavailable_triggers: z.array(CatalogTypeSchema).nullish(),
			steps: z.array(CatalogTypeSchema).nullish(),
		})
		.catchall(z.unknown()),
	automationsGetStepSchema: z
		.object({
			title: z.string().nullish(),
			description: z.string().nullish(),
			properties: fields.nullish(),
			required: z.array(z.string()).nullish(),
		})
		.catchall(z.unknown()),
	automationsList: z
		.object({
			workflows: z
				.array(
					z
						.object({
							id: z.number(),
							name: z.string().nullish(),
							status: WorkflowStatusSchema.nullish(),
						})
						.catchall(z.unknown()),
				)
				.nullish(),
			total_workflows_count: z.number().nullish(),
		})
		.catchall(z.unknown()),
	automationsGet: WorkflowSchema,
	automationsValidate: z
		.object({
			valid: z.boolean().describe('false means automations.create refuses it.'),
			errors: z.array(IssueSchema).nullish(),
			warnings: z.array(IssueSchema).nullish(),
			definition: WorkflowSchema.nullish(),
			changes: fields.nullish(),
			impact: fields.nullish(),
		})
		.catchall(z.unknown()),
	automationsCreate: z
		.object({
			id: z.number(),
			status: WorkflowStatusSchema.nullish(),
			warnings: z.array(IssueSchema).nullish(),
			definition: WorkflowSchema.nullish(),
		})
		.catchall(z.unknown()),
	automationsUpdate: z
		.object({
			id: z.number(),
			status: WorkflowStatusSchema.nullish(),
			version: z.string().nullish(),
			warnings: z.array(IssueSchema).nullish(),
			changes: fields.nullish(),
			impact: fields.nullish(),
			definition: WorkflowSchema.nullish(),
		})
		.catchall(z.unknown()),
	automationsUpdateStatus: z
		.object({
			status: z.boolean().describe('true when the status changed.'),
			reason: z.string().nullish().describe('Why it did not change.'),
		})
		.catchall(z.unknown()),
	automationsGetMetrics: z
		.object({
			id: z.number().nullish(),
			name: z.string().nullish(),
			status: WorkflowStatusSchema.nullish(),
			date_range: fields.nullish(),
			throughput: fields.nullish(),
			conversions: fields.nullish(),
			channels: fields.nullish(),
			steps: z.array(fields).nullish(),
		})
		.catchall(z.unknown()),
} as const;

export type BrevoCampaignSetupInputs = {
	[K in keyof typeof BrevoCampaignSetupInputSchemas]: z.infer<
		(typeof BrevoCampaignSetupInputSchemas)[K]
	>;
};

export type BrevoCampaignSetupOutputs = {
	[K in keyof typeof BrevoCampaignSetupOutputSchemas]: z.infer<
		(typeof BrevoCampaignSetupOutputSchemas)[K]
	>;
};
