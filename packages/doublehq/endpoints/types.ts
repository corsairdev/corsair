import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// The API reference leaves these open: report rows, slides of an organizer and values of custom columns differ in shape.
const open = z.json();
// The API reference does not say what comes back. false, 0 or a word is not taken for a finished change.
const done = z.union([
	z.record(z.string(), z.json()),
	z.array(z.json()),
	z.literal(true),
]);
// Named values the API reference does not list.
const map = z.record(z.string(), z.json());

/** An exact moment, such as 2027-06-01T12:00:00Z. */
const instant = z.iso.datetime({
	offset: true,
	message: 'Give a date and time with its zone, such as 2027-06-01T12:00:00Z',
});
const day = z.iso.date();
/** A file as it is in the library of a client. */
const added = z.looseObject({
	id: z.union([z.number(), z.string()]),
	name: z.string().nullish(),
	parentId: z.number().nullish(),
	isVisibleInClientPortal: z.boolean().nullish(),
	clientPortalVisibility: z.string().nullish(),
});
/** A file that did not get through the scan. */
const refused = z.looseObject({
	fileName: z.string().nullish(),
	reason: z.string().nullish(),
});
/** A name in a path. It can hold spaces, but nothing that leaves its place: no slash, no part of dots alone, nothing encoded already. */
const named = z
	.string()
	.refine(
		(value) =>
			!/^\s*(\.{1,2})?\s*$|[\\/\u0000-\u001f\u007f]|%[0-9a-f]{2}/i.test(value),
		'Not a valid name',
	);

const metricsVisualVariableInput = z.strictObject({
	variable: z.string().optional(),
	name: z.string().optional().describe('Display name override for the series.'),
	color: z.string().optional(),
	isIncreasePositive: z.boolean().optional(),
});
const branchReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const fiscalCalendarYearEndReply = z.looseObject({
	weekEndDay: count.nullish(),
	yearEndMonth: count.nullish(),
	yearEndRule: text.nullish(),
});
const clientReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	branchId: text.nullish(),
	closeFrequency: text.nullish(),
	fiscalCalendar: fiscalCalendarYearEndReply.nullish(),
});
const assigneeReply = z.looseObject({
	id: text.nullish(),
	email: text.nullish(),
});
const clientAssignmentsReply = z.looseObject({
	clientId: text.nullish(),
	preparer: assigneeReply.nullish(),
	reviewer: assigneeReply.nullish(),
	manager: assigneeReply.nullish(),
	taxPreparer: assigneeReply.nullish(),
	taxReviewer: assigneeReply.nullish(),
	taxManager: assigneeReply.nullish(),
});
const userReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
});
const clientPropertyReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	updatedAt: text.nullish(),
	value: z.union([userReply, text]).nullish(),
});
const clientPortalQuestionsReply = z.looseObject({
	askedNotAnswered: count.nullish(),
	askedAnsweredNotClosed: count.nullish(),
	unansweredBookkeeperQuestions: count.nullish(),
});
const clientSummaryReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	properties: z.array(clientPropertyReply).nullish(),
	portalQuestions: clientPortalQuestionsReply.nullish(),
});
const contactReply = z.looseObject({
	id: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	email: text.nullish(),
	phoneNumber: text.nullish(),
	hasClientAdminAccess: flag.nullish(),
	hasTaxAccess: flag.nullish(),
	hasFinancialAccess: flag.nullish(),
	hasFilesAccess: flag.nullish(),
	clientIds: z.array(text).nullish(),
	practiceId: text.nullish(),
	mfaEnabled: flag.nullish(),
	lastSeen: text.nullish(),
});
const emailReply = z.looseObject({
	id: text.nullish(),
	clientIds: z.array(text).nullish(),
	subject: text.nullish(),
	body: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	sentBy: text.nullish(),
	sentTo: z.array(text).nullish(),
	isOpened: flag.nullish(),
	messageOpenedDate: text.nullish(),
	chosenTemplate: z
		.looseObject({ id: text.nullish(), name: text.nullish() })
		.nullish(),
});
const endCloseSummaryReply = z.looseObject({
	id: text.nullish(),
	status: text.nullish(),
	yearMonth: text.nullish(),
	preparer: userReply.nullish(),
	reviewer: userReply.nullish(),
	manager: userReply.nullish(),
	dueDate: text.nullish(),
	progress: text.nullish(),
	clientId: text.nullish(),
	clientName: text.nullish(),
	periodStart: text.nullish(),
	periodEnd: text.nullish(),
	periodLabel: text.nullish(),
});
const fileListItemReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	parentId: text.nullish(),
	clientId: text.nullish(),
	createdAt: text.nullish(),
	isVisibleInClientPortal: flag.nullish(),
	clientPortalVisibility: text.nullish(),
	hasChildren: flag.nullish(),
	downloadUrl: text.nullish(),
});
const hookSubscriptionReply = z.looseObject({
	id: text.nullish(),
	url: text.nullish(),
	type: text.nullish(),
	practiceId: text.nullish(),
});
const metricsTabSummaryReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	isDefault: flag.nullish(),
	orderIndex: count.nullish(),
	queryParams: z.record(z.string(), text).nullish(),
});
const metricsVariableSummaryReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	tabId: text.nullish(),
	tabName: text.nullish(),
	orderIndex: count.nullish(),
	style: text.nullish(),
	indentation: count.nullish(),
	values: z.record(z.string(), count).nullish(),
	formula: z
		.looseObject({
			rawFormula: text.nullish(),
			showZeroIfError: flag.nullish(),
		})
		.nullish(),
	warnings: z.array(text).nullish(),
});
const metricsVisualVariableReply = z.looseObject({
	variable: text.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	isIncreasePositive: flag.nullish(),
});
const metricsVisualSummaryReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	visualType: text.nullish(),
	format: text.nullish(),
	rounding: text.nullish(),
	dateRange: text.nullish(),
	compareToPrior: flag.nullish(),
	variables: z.array(metricsVisualVariableReply).nullish(),
	position: z
		.looseObject({ rowIndex: count.nullish(), columnIndex: count.nullish() })
		.nullish(),
	sortOrder: count.nullish(),
	warnings: z.array(text).nullish(),
});
const organizerSummaryReply = z.looseObject({
	id: text.nullish(),
	clientId: text.nullish(),
	clientName: text.nullish(),
	name: text.nullish(),
	status: text.nullish(),
	responsesVisibility: text.nullish(),
	createdAt: text.nullish(),
	publishedAt: text.nullish(),
	completedAt: text.nullish(),
	archivedAt: text.nullish(),
	deepLink: text.nullish(),
});
const organizerTemplateSummaryReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	createdAt: text.nullish(),
	deepLink: text.nullish(),
});
const appliedOrganizerReply = z.looseObject({
	clientId: text.nullish(),
	organizerId: text.nullish(),
	name: text.nullish(),
	deepLink: text.nullish(),
});
const applyOrganizerTemplateResultReply = z.looseObject({
	templateId: text.nullish(),
	status: text.nullish(),
	created: z.array(appliedOrganizerReply).nullish(),
	failed: z.array(z.looseObject({ clientId: text.nullish() })).nullish(),
});
const organizerSlideReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	position: count.nullish(),
	required: flag.nullish(),
	hidden: flag.nullish(),
	heading: text.nullish(),
	subHeading: text.nullish(),
	options: z.array(text).nullish(),
	allowMultiple: flag.nullish(),
	groupLabel: text.nullish(),
	inputLabels: z.array(text).nullish(),
	slides: z.array(map).nullish(),
});
const organizerLogicRuleReply = z.looseObject({
	id: text.nullish(),
	label: text.nullish(),
	conditionals: z
		.array(
			z.looseObject({
				conditions: z
					.array(
						z.looseObject({
							slideId: text.nullish(),
							operator: text.nullish(),
							value: open.nullish(),
						}),
					)
					.nullish(),
				showsSlideIds: z.array(text).nullish(),
			}),
		)
		.nullish(),
});
const organizerPdfDownloadReply = z.looseObject({
	downloadUrl: text.nullish(),
	fileName: text.nullish(),
});
const organizerResponseEntryReply = z.looseObject({
	slideId: text.nullish(),
	type: text.nullish(),
	heading: text.nullish(),
	value: open.nullish(),
	files: z
		.array(
			z.looseObject({
				attachmentId: text.nullish(),
				fileName: text.nullish(),
				downloadUrl: text.nullish(),
			}),
		)
		.nullish(),
	notApplicable: flag.nullish(),
});
const clientPortalMessageReply = z.looseObject({
	id: text.nullish(),
	sortOrder: count.nullish(),
	message: text.nullish(),
	clientPortalPostId: text.nullish(),
	type: text.nullish(),
	sentByUserId: text.nullish(),
	sentByContactId: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const userToContactQuestionMetadataReply = z.looseObject({
	id: text.nullish(),
	vendorId: text.nullish(),
	isW9Request: flag.nullish(),
	tagId: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const transactionPostMetadataReply = z.looseObject({
	id: text.nullish(),
	clientPortalPostId: text.nullish(),
	transactionMetadata: map.nullish(),
	assignedToContactId: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const receiptPostMetadataReply = z.looseObject({
	id: text.nullish(),
	clientPortalPostId: text.nullish(),
	receiptId: text.nullish(),
	accountId: text.nullish(),
	accountName: text.nullish(),
	vendorId: text.nullish(),
	vendorName: text.nullish(),
	assignedToContactId: text.nullish(),
	date: text.nullish(),
	description: text.nullish(),
	total: count.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const bankFeedAccountPostMetadataReply = z.looseObject({
	id: text.nullish(),
	clientPortalPostId: text.nullish(),
	bankFeedAccountId: text.nullish(),
	bankFeedAccount: z
		.looseObject({ name: text.nullish(), institutionName: text.nullish() })
		.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const clientPortalPostReplySchema = z.looseObject({
	id: text.nullish(),
	clientId: text.nullish(),
	clientPortalMessages: z.array(clientPortalMessageReply).nullish(),
	userToContactQuestionMetadata: userToContactQuestionMetadataReply.nullish(),
	transactionPostMetadata: transactionPostMetadataReply.nullish(),
	receiptPostMetadata: receiptPostMetadataReply.nullish(),
	assignees: z
		.array(
			z.looseObject({
				id: text.nullish(),
				firstName: text.nullish(),
				lastName: text.nullish(),
				email: text.nullish(),
				phoneNumber: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		)
		.nullish(),
	bankFeedTransactionPostMetadata: bankFeedAccountPostMetadataReply.nullish(),
	type: text.nullish(),
	isClosed: flag.nullish(),
	attachmentId: text.nullish(),
	subject: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	sortOrder: count.nullish(),
});
export interface ClientPortalPostReply
	extends z.infer<typeof clientPortalPostReplySchema> {}
const clientPortalPostReply: z.ZodType<ClientPortalPostReply> =
	clientPortalPostReplySchema;
const projectSummaryReply = z.looseObject({
	year: count.nullish(),
	name: text.nullish(),
	status: text.nullish(),
	dueDate: text.nullish(),
	preparer: userReply.nullish(),
	reviewer: userReply.nullish(),
	manager: userReply.nullish(),
});
const propertyColumnReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	pickerArr: z.array(text).nullish(),
	pickerOptions: z
		.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
		.nullish(),
	width: count.nullish(),
	sortOrder: count.nullish(),
});
const financialReportColumnReply = z.looseObject({
	key: text.nullish(),
	label: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	source_id: text.nullish(),
});
const financialReportColumnValueReply = z.looseObject({
	column_key: text.nullish(),
	amount: count.nullish(),
});
const financialReportAccountReply = z.looseObject({
	id: text.nullish(),
	code: text.nullish(),
	name: text.nullish(),
	values: z.array(financialReportColumnValueReply).nullish(),
	total: count.nullish(),
	kind: text.nullish(),
	metricsVariableId: text.nullish(),
});
const financialReportSectionReply = z.looseObject({
	group: text.nullish(),
	name: text.nullish(),
	account: financialReportAccountReply.nullish(),
	values: z.array(financialReportColumnValueReply).nullish(),
	own_total: count.nullish(),
	children: z.array(open).nullish(),
	totals: z.array(financialReportColumnValueReply).nullish(),
	total: count.nullish(),
	metricsVariableId: text.nullish(),
});
const financialReportEnvelopeReply = z.looseObject({
	report: z
		.looseObject({
			name: text.nullish(),
			basis: text.nullish(),
			currency: text.nullish(),
			period: z
				.looseObject({ start: text.nullish(), end: text.nullish() })
				.nullish(),
			summarize_by: text.nullish(),
			columns: z.array(financialReportColumnReply).nullish(),
		})
		.nullish(),
	sections: z.array(financialReportSectionReply).nullish(),
});
const sectionReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	category: text.nullish(),
	type: text.nullish(),
	sortOrder: count.nullish(),
});
const timerReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	notes: text.nullish(),
	startTime: text.nullish(),
	endTime: text.nullish(),
	clientId: text.nullish(),
	clientName: text.nullish(),
	userId: text.nullish(),
	userName: text.nullish(),
	workStreamId: text.nullish(),
	workStreamName: text.nullish(),
	isBillable: flag.nullish(),
});

export const doublehqEndpointInputSchemas = {
	'activity.list': z.strictObject({
		entityId: id
			.optional()
			.describe('The ID of the entity associated with the log.'),
		clientId: id
			.optional()
			.describe('The ID of the client associated with the log.'),
		userId: id
			.optional()
			.describe('The ID of the user associated with the log.'),
		contactId: id
			.optional()
			.describe('The ID of the contact associated with the log.'),
		action: z
			.enum([
				'client_portal_post_attached_file',
				'client_portal_post_contact_assigned',
				'client_portal_post_copied_file',
				'client_portal_post_moved_file',
				'client_portal_post_removed_file',
				'client_resources_updated',
				'client_updated',
				'end_close_updated_status',
				'file_copied',
				'file_moved',
				'file_removed',
				'file_renamed',
				'file_system_node_copied',
				'file_system_node_created',
				'file_system_node_deleted',
				'file_system_node_moved',
				'file_system_node_updated',
				'task_assigned',
				'task_attached_file',
				'task_changed_due_date',
				'task_changed_recurring_date',
				'task_copied_file',
				'task_created',
				'task_deleted',
				'task_moved_file',
				'task_removed_file',
				'task_updated',
				'task_updated_priority',
				'task_updated_section',
				'task_updated_status',
				'task_updated_tag',
				'transaction_attached_file',
				'transaction_copied_file',
				'transaction_moved_file',
				'transaction_removed_file',
				'updated_practice',
			])
			.optional()
			.describe('The action performed, associated with the log (optional).'),
		entity: z
			.enum([
				'ClientPortalPost',
				'Client',
				'EndClose',
				'File',
				'FileSystemNode',
				'NonClosingTask',
				'Task',
				'ProjectTask',
				'Transaction',
				'Practice',
			])
			.optional()
			.describe('The type of entity associated with the log (optional).'),
		fromTimestamp: instant
			.optional()
			.describe('Filter logs starting from this timestamp.'),
		toTimestamp: instant
			.optional()
			.describe('Filter logs up to this timestamp.'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'How many to return. Double does not say how many come without it. activity.count takes no dates: with fromTimestamp or toTimestamp go on with offset until a page is empty, else compare with activity.count.',
			),
		offset: z
			.number()
			.int()
			.optional()
			.describe('Number of logs to skip for pagination.'),
	}),
	'activity.count': z.strictObject({
		entityId: id
			.optional()
			.describe('The ID of the entity associated with the log.'),
		clientId: id
			.optional()
			.describe('The ID of the client associated with the log.'),
		userId: id
			.optional()
			.describe('The ID of the user associated with the log.'),
		contactId: id
			.optional()
			.describe('The ID of the contact associated with the log.'),
		action: z
			.enum([
				'client_portal_post_attached_file',
				'client_portal_post_contact_assigned',
				'client_portal_post_copied_file',
				'client_portal_post_moved_file',
				'client_portal_post_removed_file',
				'client_resources_updated',
				'client_updated',
				'end_close_updated_status',
				'file_copied',
				'file_moved',
				'file_removed',
				'file_renamed',
				'file_system_node_copied',
				'file_system_node_created',
				'file_system_node_deleted',
				'file_system_node_moved',
				'file_system_node_updated',
				'task_assigned',
				'task_attached_file',
				'task_changed_due_date',
				'task_changed_recurring_date',
				'task_copied_file',
				'task_created',
				'task_deleted',
				'task_moved_file',
				'task_removed_file',
				'task_updated',
				'task_updated_priority',
				'task_updated_section',
				'task_updated_status',
				'task_updated_tag',
				'transaction_attached_file',
				'transaction_copied_file',
				'transaction_moved_file',
				'transaction_removed_file',
				'updated_practice',
			])
			.optional()
			.describe('The action performed, associated with the log (optional).'),
		entity: z
			.enum([
				'ClientPortalPost',
				'Client',
				'EndClose',
				'File',
				'FileSystemNode',
				'NonClosingTask',
				'Task',
				'ProjectTask',
				'Transaction',
				'Practice',
			])
			.optional()
			.describe('The type of entity associated with the log (optional).'),
	}),
	'branches.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of branches to skip for pagination. Left out, Double uses 0.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of branches to return (maximum 100). Left out, Double uses 20.',
			),
	}),
	'clients.list': z.strictObject({
		id: id
			.optional()
			.describe('Comma-separated list of client IDs to filter by'),
		name: z
			.string()
			.max(255)
			.optional()
			.describe('Case-insensitive partial match on client name'),
		status: z
			.enum(['active', 'archived', 'all'])
			.optional()
			.describe(
				'Filter by archive status. active excludes archived clients, archived returns only archived ones, all returns both. Left out, Double uses all.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of clients to return (max 100). Left out, Double uses 50.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of clients to skip for pagination. Left out, Double uses 0.',
			),
	}),
	'clients.create': z.strictObject({
		name: z.string().describe("The client's name."),
		transactionsSettings: z
			.strictObject({
				isClassOn: z
					.boolean()
					.optional()
					.describe(
						'Indicates if class transactions are enabled. Left out, Double uses false.',
					),
				isLocationOn: z
					.boolean()
					.optional()
					.describe(
						'Indicates if location transactions are enabled. Left out, Double uses false.',
					),
				isCustomerOn: z
					.boolean()
					.optional()
					.describe(
						'Indicates if customer transactions are enabled. Left out, Double uses false.',
					),
			})
			.optional()
			.describe(
				'Transaction settings. If not provided, defaults to all false values.',
			),
		basis: z
			.enum(['ACCRUAL', 'CASH'])
			.nullable()
			.optional()
			.describe('The accounting basis.'),
		firstMonthOfFiscalYear: z
			.enum([
				'JANUARY',
				'FEBRUARY',
				'MARCH',
				'APRIL',
				'MAY',
				'JUNE',
				'JULY',
				'AUGUST',
				'SEPTEMBER',
				'OCTOBER',
				'NOVEMBER',
				'DECEMBER',
			])
			.optional()
			.describe(
				'The first month of the fiscal year. Left out, Double uses JANUARY.',
			),
		associatedCompaniesIds: z
			.array(id)
			.optional()
			.describe('Array of associated company IDs.'),
		branchId: id
			.optional()
			.describe('The ID of the branch to associate the client with.'),
		userIds: z
			.array(id)
			.optional()
			.describe('Array of user IDs to grant access to the client.'),
		templates: z
			.strictObject({
				closing: z
					.strictObject({
						ids: z
							.array(id)
							.optional()
							.describe(
								'Array of closing task template IDs to apply to the client.',
							),
					})
					.optional()
					.describe(
						'Closing task template configuration. If not provided or ids is empty, the default task template will be applied.',
					),
				tax: z
					.strictObject({
						ids: z
							.array(id)
							.optional()
							.describe(
								'Array of tax task template IDs to apply to the client.',
							),
					})
					.optional()
					.describe('Tax task template configuration.'),
				organizers: z
					.strictObject({
						ids: z
							.array(id)
							.optional()
							.describe(
								'Array of organizer template IDs to apply to the client.',
							),
					})
					.optional()
					.describe('Organizer template configuration.'),
				signatureRequests: z
					.strictObject({
						ids: z
							.array(id)
							.optional()
							.describe(
								'Array of signature request template IDs to apply to the client.',
							),
					})
					.optional()
					.describe('Signature request template configuration.'),
			})
			.optional()
			.describe(
				'Template configuration for the client. All fields are optional.',
			),
		closeFrequency: z
			.enum(['monthly', 'quarterly', 'annual'])
			.optional()
			.describe(
				'How often the client closes. Defaults to monthly. The first close is the most recent completed month, or fiscal quarter for a quarterly client. For an annual client it is the most recent fiscal year end, which firstMonthOfFiscalYear sets. Annual closes must be turned on for the practice.',
			),
	}),
	'clients.count': z.strictObject({
		id: id
			.optional()
			.describe('Comma-separated list of client IDs to filter by'),
		name: z
			.string()
			.max(255)
			.optional()
			.describe('Case-insensitive partial match on client name'),
		status: z
			.enum(['active', 'archived', 'all'])
			.optional()
			.describe(
				'Filter by archive status. active excludes archived clients, archived returns only archived ones, all returns both. Left out, Double uses all.',
			),
	}),
	'closes.listForClient': z.strictObject({
		clientId: segment.describe('The ID of the client'),
		year: z.string().optional().describe('The year for filtering'),
		month: z.string().optional().describe('The month for filtering'),
	}),
	'closes.create': z.strictObject({
		clientId: segment.describe('The ID of the client'),
		monthDate: z
			.string()
			.regex(
				/^(0[1-9]|1[0-2])-\d{4}$/,
				'Give the month as MM-YYYY, such as 05-2027',
			)
			.optional()
			.describe(
				"The period to create the close for, in MM-YYYY format. Cannot be more than one month in the future for monthly clients, one quarter in the future for quarterly clients, or one year in the future for annual clients. Defaults to the next period based on the client's fiscal settings. For quarterly clients, must also fall on a valid quarter-end month.",
			),
	}),
	'files.listWithLinks': z.strictObject({
		clientId: segment.describe('The ID of the client'),
	}),
	'clients.get': z.strictObject({
		clientId: segment.describe('The ID of the client'),
	}),
	'clients.getAssignments': z.strictObject({
		clientId: segment.describe('The ID of the client'),
	}),
	'clients.listContacts': z.strictObject({
		clientId: segment.describe('The ID of the client'),
	}),
	'clients.countSummaries': z.strictObject({
		clientId: id.optional().describe('The ID of the client'),
	}),
	'clients.listSummaries': z.strictObject({
		clientId: id.optional().describe('The ID of the client'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'How many to return. Double does not say how many come without it: compare with clients.countSummaries.',
			),
		offset: z
			.number()
			.int()
			.optional()
			.describe('The number of end closes to skip'),
	}),
	'clients.listAttachments': z.strictObject({
		clientId: segment.describe('The ID of the client'),
		type: z.string().optional().describe('The type of attachment to filter by'),
		offset: z
			.number()
			.int()
			.optional()
			.describe('The number of attachments to skip (for pagination)'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'How many to return. Double does not say how many come without it, so go on with offset until a page is empty.',
			),
	}),
	'clients.getDetails': z.strictObject({
		clientId: segment.describe('The ID of the client'),
	}),
	'clients.replaceDetails': z.strictObject({
		clientId: segment.describe('The ID of the client'),
		details: z.string().describe('The client details in HTML format'),
	}),
	'comments.list': z.strictObject({
		type: z
			.enum([
				'transaction',
				'balanceSheet',
				'client',
				'practice',
				'bookkeeperQ',
				'cashFlow',
				'vendorRequest',
				'vendor1099',
				'profitLoss',
				'task',
				'trialBalance',
				'projectTask',
				'nonTxnQ',
				'emailThread',
			])
			.optional()
			.describe('The type of comment (optional)'),
		taskId: id
			.optional()
			.describe('The ID of the task associated with the comment'),
		clientId: id
			.optional()
			.describe('The ID of the client associated with the comment'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'How many to return. Double does not say how many come without it: compare with comments.count.',
			),
		offset: z
			.number()
			.int()
			.optional()
			.describe('The number of comments to skip for pagination'),
		updatedFromTimestamp: instant
			.optional()
			.describe('The updatedFromTimestamp of comments to filter by'),
		updatedToTimestamp: instant
			.optional()
			.describe('The updatedToTimestamp of comments to filter by'),
		createdFromTimestamp: instant
			.optional()
			.describe('The createdFromTimestamp of comments to filter by'),
		createdToTimestamp: instant
			.optional()
			.describe('The createdToTimestamp of comments to filter by'),
	}),
	'comments.count': z.strictObject({
		type: z
			.enum([
				'transaction',
				'balanceSheet',
				'client',
				'practice',
				'bookkeeperQ',
				'cashFlow',
				'vendorRequest',
				'vendor1099',
				'profitLoss',
				'task',
				'trialBalance',
				'projectTask',
				'nonTxnQ',
				'emailThread',
			])
			.optional()
			.describe('The type of comment (optional)'),
		taskId: id
			.optional()
			.describe('The ID of the task associated with the comment'),
		clientId: id
			.optional()
			.describe('The ID of the client associated with the comment'),
		updatedFromTimestamp: instant
			.optional()
			.describe('The updatedFromTimestamp of comments to filter by'),
		updatedToTimestamp: instant
			.optional()
			.describe('The updatedToTimestamp of comments to filter by'),
		createdFromTimestamp: instant
			.optional()
			.describe('The createdFromTimestamp of comments to filter by'),
		createdToTimestamp: instant
			.optional()
			.describe('The createdToTimestamp of comments to filter by'),
	}),
	'contacts.list': z.strictObject({
		email: z.string().optional().describe('Filter contacts by email address'),
		phoneNumber: z
			.string()
			.optional()
			.describe(
				'Filter contacts by phone number (any format accepted - will be normalized to digits only)',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of contacts to skip'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'How many to return. Up to 100. Double does not say how many come without it, so go on with offset until a page is empty.',
			),
	}),
	'contacts.create': z.strictObject({
		firstName: z.string().describe("Contact's first name"),
		lastName: z.string().describe("Contact's last name"),
		email: z
			.string()
			.describe("Contact's email address (must be unique within the practice)"),
		phoneNumber: z
			.string()
			.describe(
				"Contact's phone number (required, must match phone number format)",
			),
		clientIds: z
			.array(id)
			.nullable()
			.optional()
			.describe('Array of client IDs to link the contact to'),
		hasClientAdminAccess: z
			.boolean()
			.optional()
			.describe('Whether the contact has client admin access'),
		hasTaxAccess: z
			.boolean()
			.optional()
			.describe('Whether the contact has tax access'),
		hasFinancialAccess: z
			.boolean()
			.optional()
			.describe('Whether the contact has financial access'),
		hasFilesAccess: z
			.boolean()
			.optional()
			.describe('Whether the contact has files access'),
		isMFAEnabled: z
			.boolean()
			.optional()
			.describe(
				'Whether multi-factor authentication is enabled for the contact',
			),
	}),
	'contacts.get': z.strictObject({
		contactId: segment.describe(
			'The ID of the contact to retrieve (must be a positive integer)',
		),
	}),
	'contacts.rename': z
		.strictObject({
			contactId: segment.describe(
				'The ID of the contact to update (must be a positive integer)',
			),
			firstName: z.string().optional().describe("Contact's first name"),
			lastName: z.string().optional().describe("Contact's last name"),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'contacts.setAccess': z
		.strictObject({
			contactId: segment.describe(
				'The ID of the contact to update (must be a positive integer)',
			),
			phoneNumber: z.string().optional().describe("Contact's phone number"),
			clientIds: z
				.array(id)
				.optional()
				.describe(
					'Ids of the clients the contact belongs to, in place of the ones there. An empty list takes all of them away.',
				),
			hasClientAdminAccess: z
				.boolean()
				.optional()
				.describe('Whether the contact has client admin access'),
			hasTaxAccess: z
				.boolean()
				.optional()
				.describe('Whether the contact has tax access'),
			hasFinancialAccess: z
				.boolean()
				.optional()
				.describe('Whether the contact has financial access'),
			hasFilesAccess: z
				.boolean()
				.optional()
				.describe('Whether the contact has files access'),
			mfaEnabled: z
				.boolean()
				.optional()
				.describe(
					'Whether multi-factor authentication is enabled for the contact',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'notes.get': z.strictObject({
		digitalNoteId: segment.describe('The ID of the digital note'),
	}),
	'notes.create': z.strictObject({
		title: z.string().optional().describe('The title of the digital note'),
		body: z
			.string()
			.optional()
			.describe('The body content of the digital note'),
		clientId: id
			.nullable()
			.optional()
			.describe(
				'The ID of the client. - If provided, the note is associated with the client. - If not, the note is associated at the practice level.',
			),
	}),
	'emails.list': z.strictObject({
		clientId: id.optional().describe('Filter emails by client ID'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'How many to return. Double does not say how many come without it: compare with emails.count.',
			),
		offset: z.number().int().optional().describe('The offset for pagination'),
		updatedFromTimestamp: instant
			.optional()
			.describe('Filter emails updated after this timestamp'),
		createdFromTimestamp: instant
			.optional()
			.describe('Filter emails created after this timestamp'),
		updatedToTimestamp: instant
			.optional()
			.describe('Filter emails updated before this timestamp'),
		createdToTimestamp: instant
			.optional()
			.describe('Filter emails created before this timestamp'),
	}),
	'emails.count': z.strictObject({
		clientId: id.optional().describe('Filter email count by client ID'),
		updatedFromTimestamp: instant
			.optional()
			.describe('Filter email count for emails updated after this timestamp'),
		createdFromTimestamp: instant
			.optional()
			.describe('Filter email count for emails created after this timestamp'),
		updatedToTimestamp: instant
			.optional()
			.describe('Filter email count for emails updated before this timestamp'),
		createdToTimestamp: instant
			.optional()
			.describe('Filter email count for emails created before this timestamp'),
	}),
	'closes.count': z.strictObject({
		clientId: id.optional().describe('The ID of the client'),
		fromYearMonth: z
			.string()
			.optional()
			.describe('The yearMonth to start from, with format YYYYMM'),
		toYearMonth: z
			.string()
			.optional()
			.describe('The yearMonth to end at, with format YYYYMM'),
		isLatest: z
			.literal(true)
			.optional()
			.describe('true gives only the latest close of each client.'),
	}),
	'closes.list': z.strictObject({
		clientId: id.optional().describe('The ID of the client'),
		fromYearMonth: z
			.string()
			.optional()
			.describe('The yearMonth to start from, with format YYYYMM'),
		toYearMonth: z
			.string()
			.optional()
			.describe('The yearMonth to end at, with format YYYYMM'),
		isLatest: z
			.literal(true)
			.optional()
			.describe('true gives only the latest close of each client.'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'How many to return. Double does not say how many come without it: compare with closes.count.',
			),
		offset: z
			.number()
			.int()
			.optional()
			.describe('The number of end closes to skip'),
	}),
	'files.list': z.strictObject({
		clientId: segment.describe('The ID of the client'),
		parentId: id
			.optional()
			.describe(
				"ID of the folder to list. Defaults to the client's root folder when omitted.",
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Maximum number of items to return. Left out, Double uses 50.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip. Left out, Double uses 0.'),
		type: z
			.enum(['file', 'folder'])
			.optional()
			.describe('Filter to only files or only folders.'),
		search: z
			.string()
			.optional()
			.describe(
				'Case-insensitive substring match on the item name (within this folder only).',
			),
		sort: z
			.enum(['name', 'createdAt'])
			.optional()
			.describe(
				'Field to sort by (folders are always grouped before files). Left out, Double uses name.',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort direction. Left out, Double uses asc.'),
	}),
	'files.createFolder': z.strictObject({
		clientId: segment.describe('The ID of the client'),
		name: z.string().min(1).describe('Name of the folder, without a slash.'),
		parentId: id
			.optional()
			.describe(
				'Id of the folder it goes in. Default: the main folder of the client.',
			),
	}),
	'files.upload': z.strictObject({
		clientId: segment.describe('The ID of the client'),
		parentId: id
			.optional()
			.describe(
				'Id of the folder it goes in. Default: the main folder of the client.',
			),
		file: FileInputSchema.describe(
			'The file. Its name must have an extension.',
		),
	}),
	'files.count': z.strictObject({
		clientId: segment.describe('The ID of the client'),
		parentId: id
			.optional()
			.describe(
				"ID of the folder to count within. Defaults to the client's root folder when omitted.",
			),
		type: z
			.enum(['file', 'folder'])
			.optional()
			.describe('Filter to only files or only folders.'),
		search: z
			.string()
			.optional()
			.describe('Case-insensitive substring match on the item name.'),
	}),
	'files.rename': z.strictObject({
		clientId: segment.describe('The ID of the client'),
		nodeId: segment.describe('The ID of the file or folder'),
		name: z.string().describe('The new name. Must not contain / or \\.'),
	}),
	'files.move': z.strictObject({
		clientId: segment.describe('The ID of the client'),
		nodeId: segment.describe('The ID of the file or folder'),
		parentId: id.describe('ID of the destination folder.'),
	}),
	'files.trash': z.strictObject({
		clientId: segment.describe('The ID of the client'),
		nodeId: segment.describe('The ID of the file or folder'),
	}),
	'webhooks.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of hook subscriptions to return (maximum 100). Left out, Double uses 50.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of hook subscriptions to skip. Left out, Double uses 0.',
			),
	}),
	'webhooks.create': z.strictObject({
		url: z
			.url({ protocol: /^https$/ })
			.describe('The webhook URL that will receive the notifications'),
		type: z
			.enum([
				'endCloseStatusUpdates',
				'clientPropertiesUpdates',
				'taskStatusUpdates',
				'clientPortalPostCreation',
				'commentCreation',
				'clientCreation',
			])
			.describe('The type of hook subscription'),
	}),
	'webhooks.count': z.strictObject({}),
	'webhooks.delete': z.strictObject({
		hookId: segment.describe('The ID of the hook subscription to delete'),
	}),
	'metrics.listTabs': z.strictObject({ clientId: segment }),
	'metrics.createTab': z
		.strictObject({
			clientId: segment,
			type: z.enum(['CUSTOM', 'PROFIT_AND_LOSS', 'BALANCE_SHEET', 'CASH_FLOW']),
			name: z.string(),
			orderIndex: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Position among user-created tabs. Defaults to the end.'),
			queryParams: z.record(z.string(), z.string()).optional(),
		})
		.refine(
			(value) =>
				(value.type === 'CUSTOM') === (value.queryParams === undefined),
			'A report tab needs queryParams, a CUSTOM tab takes none',
		),
	'metrics.renameTab': z.strictObject({
		clientId: segment,
		tabId: named,
		name: z.string(),
	}),
	'metrics.deleteTab': z.strictObject({
		clientId: segment,
		tabId: named,
		deleteReferencedVisuals: z
			.enum(['true', 'false'])
			.optional()
			.describe("Also delete visuals that reference this tab's variables."),
	}),
	'metrics.listVariables': z.strictObject({
		clientId: segment,
		tabId: id
			.optional()
			.describe(
				"A custom tab id to list its stored variables, or a report tab id (ProfitLoss, BalanceSheet, CashFlow, or a filtered report tab's id) to list the report's referenceable rows.",
			),
		search: z
			.string()
			.optional()
			.describe('Case-insensitive substring filter on the variable name.'),
	}),
	'metrics.createVariable': z
		.strictObject({
			clientId: segment,
			tabId: named,
			name: z.string(),
			type: z.enum(['number', 'formula']),
			values: z
				.record(
					z
						.string()
						.regex(
							/^\d{4}-(0[1-9]|1[0-2])-01$/,
							'Give each month by its first day, such as 2027-05-01',
						),
					z.number(),
				)
				.describe(
					'Values by month, keyed by the first day of the month, such as 2027-05-01.',
				)
				.optional()
				.describe('Month values keyed by first-of-month dates (YYYY-MM-01).'),
			formula: z.string().optional().describe('Required for type formula.'),
			showZeroIfError: z.boolean().optional(),
			style: z.enum(['regular', 'bold']).optional(),
			indentation: z.number().int().min(0).max(5).optional(),
			orderIndex: z.number().int().min(0).optional(),
		})
		.refine(
			(value) =>
				value.type === 'formula'
					? value.formula !== undefined
					: value.values !== undefined,
			'A formula needs formula, a number needs values',
		),
	'metrics.updateVariable': z
		.strictObject({
			clientId: segment,
			tabId: named,
			variableId: named.describe(
				'Id of the variable, such as KPIs.GrossMargin, or its plain name, such as Gross Margin. A name with a slash cannot go in the address, so rename that one in Double.',
			),
			name: z.string().optional(),
			type: z.enum(['number', 'formula']).optional(),
			values: z
				.record(
					z
						.string()
						.regex(
							/^\d{4}-(0[1-9]|1[0-2])-01$/,
							'Give each month by its first day, such as 2027-05-01',
						),
					z.number(),
				)
				.describe(
					'Values by month, keyed by the first day of the month, such as 2027-05-01.',
				)
				.optional(),
			formula: z.string().optional(),
			showZeroIfError: z.boolean().optional(),
			style: z.enum(['regular', 'bold']).optional(),
			indentation: z.number().int().min(0).max(5).optional(),
			orderIndex: z.number().int().min(0).optional(),
		})
		.refine(
			(value) => Object.keys(value).length > 3,
			'Give at least one value to change',
		),
	'metrics.deleteVariable': z.strictObject({
		clientId: segment,
		tabId: named,
		variableId: named.describe(
			'Id of the variable, such as KPIs.GrossMargin, or its plain name, such as Gross Margin. A name with a slash cannot go in the address, so rename that one in Double.',
		),
	}),
	'metrics.listVisuals': z.strictObject({ clientId: segment }),
	'metrics.createVisual': z
		.strictObject({
			clientId: segment,
			name: z.string(),
			description: z.string().optional(),
			visualType: z.enum([
				'areaChart',
				'barChart',
				'stackedBarChart',
				'lineChart',
				'donutChart',
				'pieChart',
				'cardChart',
			]),
			format: z.string(),
			rounding: z.string(),
			dateRange: z.string().optional(),
			compareToPrior: z.boolean().optional(),
			variables: z.array(metricsVisualVariableInput),
			allowDuplicateName: z.boolean().optional(),
		})
		.refine(
			(value) =>
				value.visualType !== 'cardChart' ||
				(value.variables.length === 1 && value.dateRange === undefined),
			'A cardChart takes one variable and no dateRange',
		),
	'metrics.arrangeVisuals': z.strictObject({
		clientId: segment,
		positions: z.array(z.array(z.string())),
	}),
	'metrics.updateVisual': z
		.strictObject({
			clientId: segment,
			visualId: segment,
			name: z.string().optional(),
			description: z.string().optional(),
			visualType: z
				.enum([
					'areaChart',
					'barChart',
					'stackedBarChart',
					'lineChart',
					'donutChart',
					'pieChart',
					'cardChart',
				])
				.optional(),
			format: z.string().optional(),
			rounding: z.string().optional(),
			dateRange: z.string().optional(),
			compareToPrior: z.boolean().optional(),
			variables: z.array(metricsVisualVariableInput).optional(),
		})
		.refine(
			(value) => Object.keys(value).length > 2,
			'Give at least one value to change',
		),
	'metrics.deleteVisual': z.strictObject({
		clientId: segment,
		visualId: segment,
	}),
	'organizers.list': z.strictObject({
		clientId: id
			.optional()
			.describe(
				'Only return organizers of this client. Omit to list organizers across all clients the caller can access.',
			),
		status: z
			.enum(['draft', 'published', 'in_progress', 'completed', 'archived'])
			.optional()
			.describe(
				'Status to filter by. "published" matches both in-progress and completed organizers; the other values match a single status.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Left out, Double uses 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Left out, Double uses 25.'),
	}),
	'organizers.create': z.strictObject({
		clientId: id.describe('The client to create the organizer for.'),
		name: z.string().optional(),
	}),
	'organizers.count': z.strictObject({
		clientId: id
			.optional()
			.describe(
				'Only return organizers of this client. Omit to list organizers across all clients the caller can access.',
			),
		status: z
			.enum(['draft', 'published', 'in_progress', 'completed', 'archived'])
			.optional()
			.describe(
				'Status to filter by. "published" matches both in-progress and completed organizers; the other values match a single status.',
			),
	}),
	'organizers.listTemplates': z.strictObject({}),
	'organizers.applyTemplate': z.strictObject({
		templateId: segment.describe('The organizer template to apply.'),
		clientIds: z
			.array(id)
			.min(1)
			.max(10)
			.describe(
				'The clients to apply the template to: one new organizer is created per client.',
			),
	}),
	'organizers.applyTemplateAndPublish': z.strictObject({
		templateId: segment.describe('The organizer template to apply.'),
		clientIds: z
			.array(id)
			.min(1)
			.max(10)
			.describe(
				'The clients to apply the template to: one new organizer is created per client.',
			),
	}),
	'organizers.get': z.strictObject({
		organizerId: segment,
		includeTree: z
			.boolean()
			.optional()
			.describe(
				'Include the slide tree and conditional logic. Left out, Double uses true.',
			),
		pdf: z
			.enum(['pdf', 'pdf_and_files'])
			.optional()
			.describe(
				'Also return a download link for the organizer as a document: "pdf" is the PDF alone, "pdf_and_files" a ZIP with the PDF plus the files the client uploaded. Only available once the organizer is published; requesting it for a draft returns 400. Generating the document adds a few seconds to the request, so omit it unless the download is needed.',
			),
	}),
	'organizers.rename': z.strictObject({
		organizerId: segment,
		name: z.string(),
	}),
	'organizers.setVisibility': z.strictObject({
		organizerId: segment,
		responsesVisibility: z.enum([
			'unrestricted',
			'tax_users_only',
			'admins_only',
			'super_admins_only',
		]),
	}),
	'organizers.replaceContent': z
		.strictObject({
			organizerId: segment,
			slides: z
				.array(map)
				.optional()
				.describe('The full desired slide state (declarative).'),
			logic: z
				.array(map)
				.optional()
				.describe('The full desired conditional-logic state.'),
			confirmDeletions: z
				.boolean()
				.optional()
				.describe(
					'Must be true when the slides diff would delete any existing slide.',
				),
		})
		.refine(
			(value) => value.slides !== undefined || value.logic !== undefined,
			'Give slides or logic',
		),
	'organizers.complete': z.strictObject({ organizerId: segment }),
	'organizers.getResponses': z.strictObject({ organizerId: segment }),
	'organizers.updateResponses': z
		.strictObject({
			organizerId: segment,
			responses: z
				.array(
					z.strictObject({
						slideId: id.describe('The slide to answer.'),
						value: open
							.nullable()
							.optional()
							.describe(
								'The new response value; its shape depends on the slide type (a string for short_answer / date / number / dropdown, "yes" or "no" for yes_no, an array of options for multiple_choice, an array of entries, each an array of input strings, for text, an object with street / streetLine2 / city / state / zip for address). null clears the response.',
							),
						notApplicable: z
							.boolean()
							.optional()
							.describe(
								'true marks the slide Not Applicable (slides that are not required only); false removes the mark, keeping any stored value.',
							),
					}),
				)
				.min(1)
				.max(50)
				.describe('One entry per slide to write.'),
		})
		.refine(
			(value) =>
				value.responses.every(
					(part) => 'value' in part || part.notApplicable !== undefined,
				),
			'Give every answer a value or notApplicable',
		),
	'posts.list': z.strictObject({
		type: z
			.enum([
				'userToContactQuestion',
				'transactionQuestion',
				'receiptQuestion',
				'contactToUserQuestion',
			])
			.optional()
			.describe('The type of client portal post to filter by'),
		updatedFromTimestamp: instant
			.optional()
			.describe(
				'The updatedFromTimestamp of clientPortalPost.updatedAt to filter by',
			),
		updatedToTimestamp: instant
			.optional()
			.describe(
				'The updatedToTimestamp of clientPortalPost.updatedAt to filter by',
			),
		latestMessageUpdatedFromTimestamp: instant
			.optional()
			.describe(
				'The latestMessageUpdatedFromTimestamp of clientPortalPost.latestMessageUpdatedFromTimestamp to filter by',
			),
		latestMessageUpdatedToTimestamp: instant
			.optional()
			.describe(
				'The latestMessageUpdatedToTimestamp of clientPortalPost.latestMessageUpdatedToTimestamp to filter by',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'How many to return. Double does not say how many come without it, so go on with offset until a page is empty.',
			),
		offset: z
			.number()
			.int()
			.optional()
			.describe('The offset of clientPortalPosts to return'),
	}),
	'posts.create': z
		.strictObject({
			initialClientPortalMessage: z.strictObject({
				message: z.string().min(1),
				type: z.enum(['question', 'answer']),
				sentByUserId: id
					.optional()
					.describe('Id of the person of the practice who asks.'),
				sentByContactId: id.optional().describe('Id of the contact who asks.'),
			}),
			clientId: id.describe('The ID of the client'),
			assignedToContactIds: z
				.array(id)
				.optional()
				.describe('The IDs of the contacts to assign the post to'),
			type: z
				.enum(['userToContactQuestion', 'contactToUserQuestion'])
				.describe('The type of question post'),
			subject: z
				.string()
				.optional()
				.describe('Optional subject line for the post'),
		})
		.refine(
			(value) =>
				value.type === 'userToContactQuestion'
					? value.initialClientPortalMessage.sentByUserId !== undefined &&
						value.initialClientPortalMessage.sentByContactId === undefined
					: value.initialClientPortalMessage.sentByContactId !== undefined &&
						value.initialClientPortalMessage.sentByUserId === undefined,
			'userToContactQuestion needs sentByUserId only, contactToUserQuestion needs sentByContactId only',
		),
	'posts.get': z.strictObject({
		postId: segment.describe('The ID of the post to retrieve'),
	}),
	'projects.count': z.strictObject({
		clientId: id.optional().describe('The ID of the client'),
		fromYear: z
			.string()
			.optional()
			.describe('The year to start from, with format YYYY'),
		toYear: z
			.string()
			.optional()
			.describe('The year to end at, with format YYYY'),
		isTaxOnlyClient: z
			.boolean()
			.optional()
			.describe('Parameter to filter projects from clients with taxOnly flag'),
		type: z
			.string()
			.optional()
			.describe('Parameter to filter projects by type'),
	}),
	'projects.list': z.strictObject({
		clientId: id.optional().describe('The ID of the client'),
		fromYear: z
			.string()
			.optional()
			.describe('The year to start from, with format YYYY'),
		toYear: z
			.string()
			.optional()
			.describe('The year to end at, with format YYYY'),
		isTaxOnlyClient: z
			.boolean()
			.optional()
			.describe('Parameter to filter projects from clients with taxOnly flag'),
		type: z
			.string()
			.optional()
			.describe('Parameter to filter projects by type'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'How many to return. Double does not say how many come without it: compare with projects.count.',
			),
		offset: z
			.number()
			.int()
			.optional()
			.describe('The number of end closes to skip'),
	}),
	'properties.listColumns': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of property columns to return. Left out, Double uses 50.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of property columns to skip. Left out, Double uses 0.'),
	}),
	'properties.countColumns': z.strictObject({}),
	'properties.listForColumn': z.strictObject({
		propertyColumnId: segment.describe('The ID of the property column'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of property values to return. Left out, Double uses 50.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of property values to skip. Left out, Double uses 0.'),
	}),
	'properties.countForColumn': z.strictObject({
		propertyColumnId: segment.describe('The ID of the property column'),
	}),
	'properties.listForClient': z.strictObject({
		clientId: segment.describe('The ID of the client'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of properties to return. Left out, Double uses 50.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of properties to skip. Left out, Double uses 0.'),
	}),
	'properties.create': z.strictObject({
		clientId: segment.describe('The ID of the client'),
		propertyColumnId: id.describe('The ID of the property column'),
		value: z
			.union([
				z.string(),
				z.number(),
				z.boolean(),
				z.array(z.string()),
				z.strictObject({
					fileKey: z
						.string()
						.optional()
						.describe('The file key for attachment properties'),
					fileName: z
						.string()
						.optional()
						.describe('The file name for attachment properties'),
				}),
			])
			.nullable(),
	}),
	'properties.countForClient': z.strictObject({
		clientId: segment.describe('The ID of the client'),
	}),
	'properties.update': z.strictObject({
		clientId: segment.describe('The ID of the client'),
		propertyId: segment.describe('The ID of the property to update'),
		value: z
			.union([
				z.string(),
				z.number(),
				z.boolean(),
				z.array(z.string()),
				z.strictObject({
					fileKey: z
						.string()
						.optional()
						.describe('The file key for attachment properties'),
					fileName: z
						.string()
						.optional()
						.describe('The file name for attachment properties'),
				}),
			])
			.nullable(),
	}),
	'properties.delete': z.strictObject({
		clientId: segment.describe('The ID of the client'),
		propertyId: segment.describe('The ID of the property to delete'),
	}),
	'reports.getProfitAndLoss': z.strictObject({
		clientId: segment,
		startDate: day
			.optional()
			.describe(
				'Start date (YYYY-MM-DD). Defaults to the start of the month of the latest end close.',
			),
		endDate: day
			.optional()
			.describe(
				'End date (YYYY-MM-DD). Defaults to the end of the month of the latest end close.',
			),
		summarizeBy: z
			.enum([
				'Month',
				'Quarter',
				'FiscalQuarter',
				'Classes',
				'Total',
				'Departments',
			])
			.optional()
			.describe('How to summarize the report. Default: Total.'),
	}),
	'reports.getBalanceSheet': z.strictObject({
		clientId: segment,
		startDate: day
			.optional()
			.describe(
				'Start date (YYYY-MM-DD). Defaults to the start of the month of the latest end close.',
			),
		endDate: day
			.optional()
			.describe(
				'End date (YYYY-MM-DD). Defaults to the end of the month of the latest end close.',
			),
		summarizeBy: z
			.enum([
				'Month',
				'Quarter',
				'FiscalQuarter',
				'Classes',
				'Total',
				'Departments',
			])
			.optional()
			.describe('How to summarize the report. Default: Total.'),
	}),
	'reports.getCashFlow': z.strictObject({
		clientId: segment,
		startDate: day
			.optional()
			.describe(
				'Start date (YYYY-MM-DD). Defaults to the start of the month of the latest end close.',
			),
		endDate: day
			.optional()
			.describe(
				'End date (YYYY-MM-DD). Defaults to the end of the month of the latest end close.',
			),
		summarizeBy: z
			.enum([
				'Month',
				'Quarter',
				'FiscalQuarter',
				'Classes',
				'Total',
				'Departments',
			])
			.optional()
			.describe('How to summarize the report. Default: Total.'),
	}),
	'sections.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of sections to skip'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'How many to return. Up to 100. Double does not say how many come without it, so go on with offset until a page is empty.',
			),
	}),
	'taskTemplates.list': z.strictObject({}),
	'taskTemplates.apply': z.strictObject({
		clientIds: z
			.array(id)
			.min(1)
			.describe('List of client IDs to apply the template to'),
		taskTemplateId: id.describe('The ID of the task template to apply'),
	}),
	'tasks.get': z.strictObject({
		taskId: segment.describe('The ID of the task'),
	}),
	'tasks.update': z
		.strictObject({
			taskId: segment.describe('The ID of the task'),
			assignedTo: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('The ID of the user to whom the task is assigned'),
			dueDate: z
				.number()
				.int()
				.min(1)
				.max(31)
				.optional()
				.describe('Day of the month the task is due, 1 to 31.'),
			subText: z
				.string()
				.optional()
				.describe('Additional text related to the task'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'tasks.list': z.strictObject({
		clientId: id.optional().describe('The ID of the client'),
		endCloseId: id.optional().describe('The ID of the endClose'),
		assignedTo: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Filter tasks by the ID of the assigned user'),
		updatedFromTimestamp: instant
			.optional()
			.describe('Filter tasks updated from this timestamp'),
		updatedToTimestamp: instant
			.optional()
			.describe('Filter tasks updated up to this timestamp'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'How many to return. Double does not say how many come without it: compare with tasks.count.',
			),
		offset: z.number().int().optional().describe('the number of tasks to skip'),
	}),
	'tasks.count': z.strictObject({
		clientId: id.optional().describe('The ID of the client'),
		endCloseId: id.optional().describe('The ID of the endClose'),
		assignedTo: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Filter tasks by the ID of the assigned user'),
		updatedFromTimestamp: instant
			.optional()
			.describe('Filter tasks updated from this timestamp'),
		updatedToTimestamp: instant
			.optional()
			.describe('Filter tasks updated up to this timestamp'),
	}),
	'customTasks.get': z.strictObject({
		taskId: segment.describe('The ID of the custom (former non-closing) task'),
	}),
	'customTasks.update': z
		.strictObject({
			taskId: segment.describe(
				'The ID of the custom (former non-closing) task',
			),
			assignedTo: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('The ID of the user to whom the task is assigned'),
			dueDate: day.optional().describe('The due date of the task (YYYY-MM-DD)'),
			status: z
				.string()
				.optional()
				.describe(
					'The new status of the task, as a status ID or display name. Statuses can be customized per practice. Setting a completed status (such as "done") completes the task and, for a recurring task, creates its next instance. An unknown status returns 400 with the list of valid statuses, and the task is left unchanged.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'customTasks.list': z.strictObject({
		clientId: id.optional().describe('The ID of the client'),
		assignedTo: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Filter tasks by the ID of the assigned user'),
		type: z
			.enum(['CLIENT_TASKS', 'FIRM_TASKS'])
			.optional()
			.describe('The type of the task'),
		updatedFromTimestamp: instant
			.optional()
			.describe('Filter tasks updated from this timestamp'),
		updatedToTimestamp: instant
			.optional()
			.describe('Filter tasks updated up to this timestamp'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to return. Double does not say how many come without it: compare with customTasks.count.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('The number of tasks to skip'),
	}),
	'customTasks.create': z.strictObject({
		clientId: id
			.nullable()
			.optional()
			.describe(
				'Optional client ID. When provided, creates a custom (client) task. When omitted or null, creates a firm task associated with the practice.',
			),
		taskName: z.string(),
		dueDate: day.optional().describe('Day it is due, such as 2027-06-01.'),
		priority: z.boolean().optional(),
		emailId: id.optional(),
		assignedTo: z.number().int().optional(),
		type: z
			.string()
			.optional()
			.describe(
				"The section type for this task. Must match the task category: - For custom tasks (when clientId is provided), type must belong to a 'nonclosing' category section - For firm tasks (when clientId is not provided), type must belong to a 'firm' category section - The type must exist in the practice's sections",
			),
		tagId: id.optional(),
		status: z.string().optional(),
		subText: z.string().optional(),
	}),
	'customTasks.count': z.strictObject({
		clientId: id.optional().describe('The ID of the client'),
		assignedTo: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Filter tasks by the ID of the assigned user'),
		type: z
			.enum(['CLIENT_TASKS', 'FIRM_TASKS'])
			.optional()
			.describe('The type of the task'),
		updatedFromTimestamp: instant
			.optional()
			.describe('Filter tasks updated from this timestamp'),
		updatedToTimestamp: instant
			.optional()
			.describe('Filter tasks updated up to this timestamp'),
	}),
	'timers.list': z.strictObject({
		clientId: id.optional().describe('Filter by client ID.'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Maximum number of timers to return (pagination). Left out, Double uses 20.',
			),
		offset: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of timers to skip (pagination). Left out, Double uses 0.',
			),
		startedFromTimestamp: instant
			.optional()
			.describe(
				'Retrieve timers whose interval overlaps or occurs after this timestamp (i.e., timers that have not ended before it).',
			),
		startedToTimestamp: instant
			.optional()
			.describe(
				'Retrieve timers whose interval overlaps or occurs before this timestamp (i.e., timers that start before it).',
			),
		createdFromTimestamp: instant
			.optional()
			.describe('Retrieve timers created after this timestamp.'),
		createdToTimestamp: instant
			.optional()
			.describe('Retrieve timers created before this timestamp.'),
		type: z.string().optional().describe('Filter timers by type.'),
		workStreamId: id.optional().describe('Filter timers by work stream ID.'),
		userId: id.optional().describe('Filter timers by user ID.'),
		billable: z
			.boolean()
			.optional()
			.describe(
				'Filter timers by billable status. Pass true to return only billable timers, false for non-billable timers. Omit to return all timers regardless of billable status.',
			),
	}),
	'timers.count': z.strictObject({
		clientId: id.optional().describe('Filter by client ID.'),
		startedFromTimestamp: instant
			.optional()
			.describe('Count timers with a start time after this timestamp.'),
		startedToTimestamp: instant
			.optional()
			.describe('Count timers with a start time before this timestamp.'),
		createdFromTimestamp: instant
			.optional()
			.describe('Count timers created after this timestamp.'),
		createdToTimestamp: instant
			.optional()
			.describe('Count timers created before this timestamp.'),
		type: z.string().optional().describe('Filter timers by type.'),
		workStreamId: id.optional().describe('Filter timers by work stream ID.'),
		userId: id.optional().describe('Filter timers by user ID.'),
		billable: z
			.boolean()
			.optional()
			.describe(
				'Filter timers by billable status. Pass true to count only billable timers, false for non-billable timers. Omit to count all timers regardless of billable status.',
			),
	}),
	'users.list': z.strictObject({
		offset: z.number().int().optional().describe('Number of users to skip'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'How many to return. Double does not say how many come without it: compare with users.count.',
			),
	}),
	'users.invite': z
		.strictObject({
			email: z
				.string()
				.describe("User's email address (will receive invitation email)"),
			name: z.string().describe("User's full name"),
			phoneNumber: z.string().optional().describe("User's phone number"),
			isMFAEnabled: z
				.boolean()
				.optional()
				.describe('Whether MFA is enabled for the user'),
			role: z
				.enum(['practiceAdmin', 'practiceEmployee', 'manager'])
				.describe(
					"User's role (admin roles auto-enable tax access and cannot have selectedAccounts)",
				),
			selectedAccounts: z
				.array(z.number().int())
				.optional()
				.describe(
					'Ids of the clients the person sees. Needed for every role but practiceAdmin.',
				),
			hasTaxAccess: z
				.boolean()
				.optional()
				.describe(
					'Whether user has tax access (automatically enabled for admin roles)',
				),
		})
		.refine(
			(value) =>
				value.role !== 'practiceAdmin' || value.selectedAccounts === undefined,
			'A practiceAdmin sees every client, so leave out selectedAccounts',
		)
		.refine(
			(value) =>
				value.role === 'practiceAdmin' ||
				Boolean(value.selectedAccounts?.length),
			'Say in selectedAccounts which clients they see: Double does not say what they see without it',
		),
	'users.count': z.strictObject({}),
	'users.get': z.strictObject({
		userId: segment.describe('ID of the user to retrieve'),
	}),
	'users.rename': z.strictObject({
		userId: segment.describe('ID of the user to update'),
		name: z.string().describe("User's full name"),
	}),
	'users.setAccess': z
		.strictObject({
			userId: segment.describe('ID of the user to update'),
			phoneNumber: z.string().optional().describe("User's phone number"),
			isMFAEnabled: z
				.boolean()
				.optional()
				.describe('Whether MFA is enabled for the user'),
			role: z
				.enum(['practiceAdmin', 'practiceEmployee', 'manager'])
				.optional()
				.describe(
					"User's role (promoting to admin auto-enables tax access and clears selectedAccounts)",
				),
			selectedAccounts: z
				.array(z.number().int())
				.min(1)
				.optional()
				.describe(
					'Ids of the clients the person sees, in place of the ones there. Not for a practiceAdmin. An empty list is refused, because Double does not say what they see then.',
				),
			hasTaxAccess: z
				.boolean()
				.optional()
				.describe('Whether user has tax access'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.role !== 'practiceAdmin' || value.selectedAccounts === undefined,
			'A practiceAdmin sees every client, so leave out selectedAccounts',
		),
	'users.delete': z.strictObject({
		userId: segment.describe('ID of the user to delete'),
	}),
	'users.listBranches': z.strictObject({
		userId: segment.describe('ID of the user to get branches for'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of branches to skip for pagination. Left out, Double uses 0.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of branches to return (maximum 100). Left out, Double uses 50.',
			),
	}),
	'users.grantBranch': z.strictObject({
		userId: segment.describe('ID of the user'),
		branchId: segment.describe('ID of the branch to grant access to'),
	}),
	'users.revokeBranch': z.strictObject({
		userId: segment.describe('ID of the user'),
		branchId: segment.describe('ID of the branch to revoke access from'),
	}),
	'users.setPersonalInbox': z.strictObject({
		userId: segment.describe('ID of the user'),
		isPersonalInboxEnabled: z
			.boolean()
			.describe('Enable or disable personal inbox'),
	}),
	'users.setEmailAccess': z
		.strictObject({
			userId: segment.describe('ID of the user'),
			isPracticeInboxEnabled: z
				.boolean()
				.optional()
				.describe('Enable or disable practice inbox access'),
			isClientEmailHistoryEnabled: z
				.boolean()
				.optional()
				.describe('Enable or disable client email history access'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
};

export const doublehqEndpointOutputSchemas = {
	'activity.list': z.array(
		z.looseObject({
			id: text.nullish(),
			entityId: text.nullish(),
			clientId: text.nullish(),
			entity: text.nullish(),
			action: text.nullish(),
			profile: z
				.looseObject({
					id: text.nullish(),
					type: text.nullish(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			timestamp: text.nullish(),
			fieldsChanged: z
				.array(
					z.looseObject({
						key: text.nullish(),
						previousValue: text.nullish(),
						newValue: text.nullish(),
					}),
				)
				.nullish(),
			metadata: z
				.array(
					z.looseObject({ key: text.nullish(), value: z.array(map).nullish() }),
				)
				.nullish(),
		}),
	),
	'activity.count': z.looseObject({ count: count }),
	'branches.list': z.looseObject({ branches: z.array(branchReply) }),
	'clients.list': z.array(clientReply),
	'clients.create': z.looseObject({ id: text }),
	'clients.count': z.looseObject({ count: count }),
	'closes.listForClient': z.looseObject({
		id: text,
		year: text.nullish(),
		month: text.nullish(),
	}),
	'closes.create': z.looseObject({
		id: text,
		clientId: text.nullish(),
		monthDate: text.nullish(),
		yearMonth: text.nullish(),
	}),
	'files.listWithLinks': z.array(
		z.looseObject({
			folderId: text.nullish(),
			folderName: text.nullish(),
			files: z
				.array(
					z.looseObject({
						fileId: text.nullish(),
						fileName: text.nullish(),
						fileType: text.nullish(),
						fileSize: count.nullish(),
						createdAt: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'clients.get': z.looseObject({
		client: z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			email: text.nullish(),
			createdAt: text.nullish(),
			updatedAt: text.nullish(),
			branchId: text.nullish(),
			closeFrequency: text.nullish(),
			fiscalCalendar: fiscalCalendarYearEndReply.nullish(),
		}),
	}),
	'clients.getAssignments': clientAssignmentsReply,
	'clients.listContacts': z.looseObject({
		contacts: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				email: text.nullish(),
				phone: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
	}),
	'clients.countSummaries': z.looseObject({ count: count }),
	'clients.listSummaries': z.array(clientSummaryReply),
	'clients.listAttachments': z.array(
		z.looseObject({
			id: text.nullish(),
			createdAt: text.nullish(),
			type: text.nullish(),
			fileName: text.nullish(),
			metadata: z
				.looseObject({
					isVisible: flag.nullish(),
					updatedFileName: text.nullish(),
					uploadedDate: text.nullish(),
				})
				.nullish(),
		}),
	),
	'clients.getDetails': z.string(),
	'clients.replaceDetails': z.null(),
	'comments.list': z.array(
		z.looseObject({
			id: text.nullish(),
			isDone: flag.nullish(),
			isCancelled: flag.nullish(),
			clientId: text.nullish(),
			comment: text.nullish(),
			userId: text.nullish(),
			type: text.nullish(),
			createdAt: text.nullish(),
			updatedAt: text.nullish(),
			taskId: text.nullish(),
			threadId: text.nullish(),
			threadStatus: text.nullish(),
		}),
	),
	'comments.count': z.looseObject({ count: count }),
	'contacts.list': z.array(contactReply),
	'contacts.create': z.looseObject({
		id: text,
		firstName: text.nullish(),
		lastName: text.nullish(),
		email: text.nullish(),
		phoneNumber: text.nullish(),
		hasClientAdminAccess: flag.nullish(),
		hasTaxAccess: flag.nullish(),
		hasFinancialAccess: flag.nullish(),
		hasFilesAccess: flag.nullish(),
		clientIds: z.array(text).nullish(),
		practiceId: text.nullish(),
		mfaEnabled: flag.nullish(),
		lastSeen: text.nullish(),
	}),
	'contacts.get': z.looseObject({
		id: text,
		firstName: text.nullish(),
		lastName: text.nullish(),
		email: text.nullish(),
		phoneNumber: text.nullish(),
		hasClientAdminAccess: flag.nullish(),
		hasTaxAccess: flag.nullish(),
		hasFinancialAccess: flag.nullish(),
		hasFilesAccess: flag.nullish(),
		clientIds: z.array(text).nullish(),
		practiceId: text.nullish(),
		mfaEnabled: flag.nullish(),
		lastSeen: text.nullish(),
	}),
	'contacts.rename': z.looseObject({
		id: text,
		firstName: text.nullish(),
		lastName: text.nullish(),
		email: text.nullish(),
		phoneNumber: text.nullish(),
		hasClientAdminAccess: flag.nullish(),
		hasTaxAccess: flag.nullish(),
		hasFinancialAccess: flag.nullish(),
		hasFilesAccess: flag.nullish(),
		clientIds: z.array(text).nullish(),
		practiceId: text.nullish(),
		mfaEnabled: flag.nullish(),
		lastSeen: text.nullish(),
	}),
	'contacts.setAccess': z.looseObject({
		id: text,
		firstName: text.nullish(),
		lastName: text.nullish(),
		email: text.nullish(),
		phoneNumber: text.nullish(),
		hasClientAdminAccess: flag.nullish(),
		hasTaxAccess: flag.nullish(),
		hasFinancialAccess: flag.nullish(),
		hasFilesAccess: flag.nullish(),
		clientIds: z.array(text).nullish(),
		practiceId: text.nullish(),
		mfaEnabled: flag.nullish(),
		lastSeen: text.nullish(),
	}),
	'notes.get': z.looseObject({
		digitalNote: z.looseObject({
			id: text.nullish(),
			clientId: text.nullish(),
			practiceId: text.nullish(),
			title: text.nullish(),
			body: text.nullish(),
			userId: text.nullish(),
			createdAt: text.nullish(),
		}),
	}),
	'notes.create': z.looseObject({
		digitalNote: z.looseObject({
			id: text.nullish(),
			clientId: text.nullish(),
			practiceId: text.nullish(),
			title: text.nullish(),
			body: text.nullish(),
			userId: text.nullish(),
			createdAt: text.nullish(),
			updatedAt: text.nullish(),
		}),
	}),
	'emails.list': z.looseObject({ data: z.array(emailReply) }),
	'emails.count': z.looseObject({ count: count }),
	'closes.count': z.looseObject({ count: count }),
	'closes.list': z.array(endCloseSummaryReply),
	'files.list': z.array(fileListItemReply),
	'files.createFolder': z.looseObject({
		id: text,
		name: text.nullish(),
		type: text.nullish(),
		parentId: text.nullish(),
		clientId: text.nullish(),
		createdAt: text.nullish(),
		isVisibleInClientPortal: flag.nullish(),
		clientPortalVisibility: text.nullish(),
	}),
	'files.upload': z.looseObject({
		successfulFiles: z.array(added).nullish(),
		failedFiles: z.array(refused).nullish(),
	}),
	'files.count': z.looseObject({ count: count }),
	'files.rename': z.looseObject({
		id: text,
		name: text.nullish(),
		type: text.nullish(),
		parentId: text.nullish(),
		clientId: text.nullish(),
		createdAt: text.nullish(),
		isVisibleInClientPortal: flag.nullish(),
		clientPortalVisibility: text.nullish(),
	}),
	'files.move': z.looseObject({
		id: text,
		name: text.nullish(),
		type: text.nullish(),
		parentId: text.nullish(),
		clientId: text.nullish(),
		createdAt: text.nullish(),
		isVisibleInClientPortal: flag.nullish(),
		clientPortalVisibility: text.nullish(),
	}),
	'files.trash': z.null(),
	'webhooks.list': z.array(hookSubscriptionReply),
	'webhooks.create': z.looseObject({
		id: text,
		url: text.nullish(),
		type: text.nullish(),
		practiceId: text.nullish(),
	}),
	'webhooks.count': z.looseObject({ count: count }),
	'webhooks.delete': z.looseObject({ success: flag }),
	'metrics.listTabs': z.looseObject({ tabs: z.array(metricsTabSummaryReply) }),
	'metrics.createTab': z.looseObject({ tab: metricsTabSummaryReply }),
	'metrics.renameTab': z.looseObject({
		tab: metricsTabSummaryReply.nullish(),
		referencesUpdated: count.nullish(),
	}),
	'metrics.deleteTab': z.looseObject({
		deletedTabId: text.nullish(),
		deletedTabName: text.nullish(),
		deletedVisuals: z
			.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
			.nullish(),
	}),
	'metrics.listVariables': z.looseObject({
		variables: z.array(metricsVariableSummaryReply),
	}),
	'metrics.createVariable': z.looseObject({
		variable: metricsVariableSummaryReply,
	}),
	'metrics.updateVariable': z.looseObject({
		variable: metricsVariableSummaryReply.nullish(),
		referencesUpdated: count.nullish(),
	}),
	'metrics.deleteVariable': z.looseObject({
		deletedVariableId: text.nullish(),
		deletedVariableName: text.nullish(),
	}),
	'metrics.listVisuals': z.looseObject({
		visuals: z.array(metricsVisualSummaryReply),
	}),
	'metrics.createVisual': z.looseObject({ visual: metricsVisualSummaryReply }),
	'metrics.arrangeVisuals': z.looseObject({
		positions: z.array(z.array(text)),
	}),
	'metrics.updateVisual': z.looseObject({ visual: metricsVisualSummaryReply }),
	'metrics.deleteVisual': z.looseObject({
		deletedVisualId: text.nullish(),
		deletedVisualName: text.nullish(),
	}),
	'organizers.list': z.looseObject({
		organizers: z.array(organizerSummaryReply),
		totalCount: count.nullish(),
		page: count.nullish(),
		pageSize: count.nullish(),
	}),
	'organizers.create': z.looseObject({
		organizerId: text.nullish(),
		name: text.nullish(),
		status: text.nullish(),
	}),
	'organizers.count': z.looseObject({ count: count }),
	'organizers.listTemplates': z.looseObject({
		templates: z.array(organizerTemplateSummaryReply),
		deepLink: text.nullish(),
	}),
	'organizers.applyTemplate': applyOrganizerTemplateResultReply,
	'organizers.applyTemplateAndPublish': applyOrganizerTemplateResultReply,
	'organizers.get': z.looseObject({
		id: text,
		clientId: text.nullish(),
		clientName: text.nullish(),
		name: text.nullish(),
		status: text.nullish(),
		responsesVisibility: text.nullish(),
		createdAt: text.nullish(),
		publishedAt: text.nullish(),
		completedAt: text.nullish(),
		archivedAt: text.nullish(),
		deepLink: text.nullish(),
		completionPercentage: count.nullish(),
		slides: z.array(organizerSlideReply).nullish(),
		logic: z.array(organizerLogicRuleReply).nullish(),
		pdf: organizerPdfDownloadReply.nullish(),
	}),
	'organizers.rename': z.looseObject({
		organizerId: text.nullish(),
		updated: flag.nullish(),
		name: text.nullish(),
		responsesVisibility: text.nullish(),
		slides: map.nullish(),
		logic: map.nullish(),
		status: text.nullish(),
	}),
	'organizers.setVisibility': z.looseObject({
		organizerId: text.nullish(),
		updated: flag.nullish(),
		name: text.nullish(),
		responsesVisibility: text.nullish(),
		slides: map.nullish(),
		logic: map.nullish(),
		status: text.nullish(),
	}),
	'organizers.replaceContent': z.looseObject({
		organizerId: text.nullish(),
		updated: flag.nullish(),
		name: text.nullish(),
		responsesVisibility: text.nullish(),
		slides: map.nullish(),
		logic: map.nullish(),
		status: text.nullish(),
	}),
	'organizers.complete': z.looseObject({
		organizerId: text.nullish(),
		updated: flag.nullish(),
		name: text.nullish(),
		responsesVisibility: text.nullish(),
		slides: map.nullish(),
		logic: map.nullish(),
		status: text.nullish(),
	}),
	'organizers.getResponses': z.looseObject({
		organizerId: text.nullish(),
		name: text.nullish(),
		status: text.nullish(),
		responses: z.array(organizerResponseEntryReply).nullish(),
	}),
	'organizers.updateResponses': z.looseObject({
		organizerId: text.nullish(),
		updatedSlideIds: z.array(text).nullish(),
	}),
	'posts.list': z.array(clientPortalPostReply),
	'posts.create': z.looseObject({
		id: text,
		clientId: text.nullish(),
		clientPortalMessages: z.array(clientPortalMessageReply).nullish(),
		userToContactQuestionMetadata: userToContactQuestionMetadataReply.nullish(),
		assignees: z
			.array(
				z.looseObject({
					id: text.nullish(),
					firstName: text.nullish(),
					lastName: text.nullish(),
					email: text.nullish(),
					phoneNumber: text.nullish(),
					createdAt: text.nullish(),
					updatedAt: text.nullish(),
				}),
			)
			.nullish(),
		type: text.nullish(),
		isClosed: flag.nullish(),
		attachmentId: text.nullish(),
		subject: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		sortOrder: count.nullish(),
	}),
	'posts.get': z.looseObject({
		id: text,
		clientId: text.nullish(),
		clientPortalMessages: z.array(clientPortalMessageReply).nullish(),
		userToContactQuestionMetadata: userToContactQuestionMetadataReply.nullish(),
		transactionPostMetadata: transactionPostMetadataReply.nullish(),
		receiptPostMetadata: receiptPostMetadataReply.nullish(),
		assignees: z
			.array(
				z.looseObject({
					id: text.nullish(),
					firstName: text.nullish(),
					lastName: text.nullish(),
					email: text.nullish(),
					phoneNumber: text.nullish(),
					createdAt: text.nullish(),
					updatedAt: text.nullish(),
				}),
			)
			.nullish(),
		bankFeedTransactionPostMetadata: bankFeedAccountPostMetadataReply.nullish(),
		type: text.nullish(),
		isClosed: flag.nullish(),
		attachmentId: text.nullish(),
		subject: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		sortOrder: count.nullish(),
	}),
	'projects.count': z.looseObject({ count: count }),
	'projects.list': z.array(projectSummaryReply),
	'properties.listColumns': z.array(propertyColumnReply),
	'properties.countColumns': z.looseObject({ count: count }),
	'properties.listForColumn': z.array(
		z.looseObject({
			id: text.nullish(),
			clientId: text.nullish(),
			propertyColumnId: text.nullish(),
			value: text.nullish(),
		}),
	),
	'properties.countForColumn': z.looseObject({ count: count }),
	'properties.listForClient': z.array(
		z.looseObject({
			id: text.nullish(),
			propertyColumnId: text.nullish(),
			value: text.nullish(),
		}),
	),
	'properties.create': z.looseObject({
		id: text,
		propertyColumnId: text.nullish(),
		clientId: text.nullish(),
	}),
	'properties.countForClient': z.looseObject({ count: count }),
	'properties.update': z.null(),
	'properties.delete': z.null(),
	'reports.getProfitAndLoss': financialReportEnvelopeReply,
	'reports.getBalanceSheet': financialReportEnvelopeReply,
	'reports.getCashFlow': financialReportEnvelopeReply,
	'sections.list': z.array(sectionReply),
	'taskTemplates.list': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			isDefaultTaskTemplate: flag.nullish(),
			practiceId: text.nullish(),
			hasNonClosingArea: flag.nullish(),
			hasClosingArea: flag.nullish(),
			hasClientQuestionArea: flag.nullish(),
		}),
	),
	'taskTemplates.apply': z.null(),
	'tasks.get': z.looseObject({
		id: text,
		category: text.nullish(),
		name: text.nullish(),
		type: text.nullish(),
		subText: text.nullish(),
		subTasks: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					status: text.nullish(),
					index: count.nullish(),
					typeId: text.nullish(),
				}),
			)
			.nullish(),
		subTaskTypes: z
			.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
			.nullish(),
		changeLog: z.array(map).nullish(),
		checks: map.nullish(),
		status: text.nullish(),
		priority: flag.nullish(),
		dueDate: count.nullish(),
		dueDateBusinessDayType: text.nullish(),
		dueDateBusinessDayValue: count.nullish(),
		transactionStatusArr: z.array(map).nullish(),
		practiceId: text.nullish(),
		sortOrder: count.nullish(),
		assignedTo: count.nullish(),
		metaData: z
			.looseObject({
				finalReviewMetadata: map.nullish(),
				finisherUid: text.nullish(),
				updatedDate: text.nullish(),
			})
			.nullish(),
		queryBuilderData: map.nullish(),
		info: map.nullish(),
		endCloseId: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		completedAt: text.nullish(),
		completedBy: count.nullish(),
	}),
	'tasks.update': z.looseObject({
		id: text,
		category: text.nullish(),
		name: text.nullish(),
		type: text.nullish(),
		subText: text.nullish(),
		subTasks: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					status: text.nullish(),
					index: count.nullish(),
					typeId: text.nullish(),
				}),
			)
			.nullish(),
		subTaskTypes: z
			.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
			.nullish(),
		changeLog: z.array(map).nullish(),
		checks: map.nullish(),
		status: text.nullish(),
		priority: flag.nullish(),
		dueDate: count.nullish(),
		dueDateBusinessDayType: text.nullish(),
		dueDateBusinessDayValue: count.nullish(),
		transactionStatusArr: z.array(map).nullish(),
		practiceId: text.nullish(),
		sortOrder: count.nullish(),
		assignedTo: count.nullish(),
		metaData: z
			.looseObject({
				finalReviewMetadata: map.nullish(),
				finisherUid: text.nullish(),
				updatedDate: text.nullish(),
			})
			.nullish(),
		queryBuilderData: map.nullish(),
		info: map.nullish(),
		endCloseId: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		completedAt: text.nullish(),
		completedBy: count.nullish(),
	}),
	'tasks.list': z.array(
		z.looseObject({
			id: text.nullish(),
			category: text.nullish(),
			name: text.nullish(),
			type: text.nullish(),
			subText: text.nullish(),
			subTasks: z
				.array(
					z.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						status: text.nullish(),
						index: count.nullish(),
						typeId: text.nullish(),
					}),
				)
				.nullish(),
			subTaskTypes: z
				.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
				.nullish(),
			changeLog: z.array(map).nullish(),
			checks: map.nullish(),
			status: text.nullish(),
			priority: flag.nullish(),
			dueDate: count.nullish(),
			dueDateBusinessDayType: text.nullish(),
			dueDateBusinessDayValue: count.nullish(),
			transactionStatusArr: z.array(map).nullish(),
			practiceId: text.nullish(),
			sortOrder: count.nullish(),
			assignedTo: count.nullish(),
			metaData: z
				.looseObject({
					finalReviewMetadata: map.nullish(),
					finisherUid: text.nullish(),
					updatedDate: text.nullish(),
				})
				.nullish(),
			queryBuilderData: map.nullish(),
			info: map.nullish(),
			endCloseId: text.nullish(),
			createdAt: text.nullish(),
			updatedAt: text.nullish(),
			completedAt: text.nullish(),
			completedBy: count.nullish(),
		}),
	),
	'tasks.count': z.looseObject({ count: count }),
	'customTasks.get': z.looseObject({
		id: text,
		name: text.nullish(),
		subText: text.nullish(),
		subTasks: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					status: text.nullish(),
					index: count.nullish(),
					typeId: text.nullish(),
				}),
			)
			.nullish(),
		subTaskTypes: z
			.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
			.nullish(),
		changeLog: z.array(map).nullish(),
		status: text.nullish(),
		priority: flag.nullish(),
		dueDate: open.nullish(),
		sortOrder: count.nullish(),
		assignedTo: count.nullish(),
		tagId: text.nullish(),
		metaData: open.nullish(),
		recurrance: open.nullish(),
		clientId: text.nullish(),
		practiceId: text.nullish(),
		type: text.nullish(),
		emailId: text.nullish(),
		completedAt: text.nullish(),
		completedBy: count.nullish(),
		category: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'customTasks.update': z.looseObject({
		id: text,
		name: text.nullish(),
		type: text.nullish(),
		subText: text.nullish(),
		assignedTo: count.nullish(),
	}),
	'customTasks.list': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			subText: text.nullish(),
			subTasks: z
				.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
				.nullish(),
			subTaskTypes: z
				.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
				.nullish(),
			changeLog: z.array(map).nullish(),
			status: text.nullish(),
			priority: flag.nullish(),
			dueDate: text.nullish(),
			sortOrder: count.nullish(),
			assignedTo: count.nullish(),
			tagId: text.nullish(),
			metaData: map.nullish(),
			recurrance: text.nullish(),
			type: text.nullish(),
			nonClosingTaskType: text.nullish(),
			emailId: text.nullish(),
			createdAt: text.nullish(),
			updatedAt: text.nullish(),
			completedAt: text.nullish(),
			completedBy: count.nullish(),
			deletedAt: text.nullish(),
			clientId: text.nullish(),
			practiceId: text.nullish(),
			category: text.nullish(),
		}),
	),
	'customTasks.create': z.looseObject({
		id: text,
		name: text.nullish(),
		subText: text.nullish(),
		subTasks: z
			.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
			.nullish(),
		subTaskTypes: z
			.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
			.nullish(),
		changeLog: z.array(map).nullish(),
		status: text.nullish(),
		priority: flag.nullish(),
		dueDate: text.nullish(),
		sortOrder: count.nullish(),
		assignedTo: count.nullish(),
		tagId: text.nullish(),
		metaData: map.nullish(),
		recurrance: text.nullish(),
		type: text.nullish(),
		nonClosingTaskType: text.nullish(),
		emailId: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		completedAt: text.nullish(),
		completedBy: count.nullish(),
		deletedAt: text.nullish(),
		clientId: text.nullish(),
		practiceId: text.nullish(),
		category: text.nullish(),
	}),
	'customTasks.count': z.looseObject({ count: count }),
	'timers.list': z.array(timerReply),
	'timers.count': z.looseObject({ count: count }),
	'users.list': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			role: text.nullish(),
			selectedAccounts: z.array(count).nullish(),
			email: text.nullish(),
			avatarUrl: text.nullish(),
			color: text.nullish(),
			branchId: text.nullish(),
			phoneNumber: text.nullish(),
		}),
	),
	'users.invite': z.looseObject({ id: text }),
	'users.count': z.looseObject({ count: count }),
	'users.get': z.looseObject({
		id: text,
		name: text.nullish(),
		role: text.nullish(),
		selectedAccounts: z.array(count).nullish(),
		email: text.nullish(),
		avatarUrl: text.nullish(),
		color: text.nullish(),
		branchId: text.nullish(),
		phoneNumber: text.nullish(),
		hasTaxAccess: flag.nullish(),
	}),
	'users.rename': z.null(),
	'users.setAccess': z.null(),
	'users.delete': z.null(),
	'users.listBranches': z.looseObject({
		branches: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
	}),
	'users.grantBranch': z.null(),
	'users.revokeBranch': z.null(),
	'users.setPersonalInbox': z.null(),
	'users.setEmailAccess': z.null(),
};
