// Generated with endpoints/operation-types.ts from the ZohoExpense API reference:
// one entry per operation in zohoexpense-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohoexpenseSchemaEntry } from './openapi-schema';
import { createZohoExpenseOperation as op } from './operations';

export const zohoexpenseEndpointsNested = {
	advances: {
		addAttachment: op('advances.addAttachment'),
		addComment: op('advances.addComment'),
		approve: op('advances.approve'),
		attachments: {
			delete: op('advances.attachments.delete'),
		},
		comments: {
			delete: op('advances.comments.delete'),
		},
		create: op('advances.create'),
		delete: op('advances.delete'),
		get: op('advances.get'),
		getAttachment: op('advances.getAttachment'),
		list: op('advances.list'),
		recall: op('advances.recall'),
		reject: op('advances.reject'),
		submit: op('advances.submit'),
		update: op('advances.update'),
		void: op('advances.void'),
	},
	categories: {
		create: op('categories.create'),
		delete: op('categories.delete'),
		disable: op('categories.disable'),
		enable: op('categories.enable'),
		get: op('categories.get'),
		list: op('categories.list'),
		update: op('categories.update'),
	},
	currencies: {
		create: op('currencies.create'),
		delete: op('currencies.delete'),
		get: op('currencies.get'),
		list: op('currencies.list'),
		update: op('currencies.update'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		list: op('customers.list'),
		update: op('customers.update'),
	},
	expenses: {
		addComment: op('expenses.addComment'),
		addDocuments: op('expenses.addDocuments'),
		addMany: op('expenses.addMany'),
		associateTags: op('expenses.associateTags'),
		comments: {
			delete: op('expenses.comments.delete'),
		},
		create: op('expenses.create'),
		delete: op('expenses.delete'),
		deleteMany: op('expenses.deleteMany'),
		documents: {
			delete: op('expenses.documents.delete'),
		},
		fieldUpdateMany: op('expenses.fieldUpdateMany'),
		get: op('expenses.get'),
		getDocument: op('expenses.getDocument'),
		list: op('expenses.list'),
		listComments: op('expenses.listComments'),
		listDuplicates: op('expenses.listDuplicates'),
		markPrimaryDocument: op('expenses.markPrimaryDocument'),
		merge: op('expenses.merge'),
		skipDuplicate: op('expenses.skipDuplicate'),
		split: op('expenses.split'),
		update: op('expenses.update'),
	},
	organizations: {
		create: op('organizations.create'),
		get: op('organizations.get'),
		list: op('organizations.list'),
		update: op('organizations.update'),
	},
	projects: {
		activate: op('projects.activate'),
		create: op('projects.create'),
		deactivate: op('projects.deactivate'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	receipts: {
		upload: op('receipts.upload'),
	},
	reportingTags: {
		activate: op('reportingTags.activate'),
		activateOption: op('reportingTags.activateOption'),
		create: op('reportingTags.create'),
		deactivate: op('reportingTags.deactivate'),
		deactivateOption: op('reportingTags.deactivateOption'),
		delete: op('reportingTags.delete'),
		list: op('reportingTags.list'),
		markDefaultOption: op('reportingTags.markDefaultOption'),
		options: {
			get: op('reportingTags.options.get'),
			list: op('reportingTags.options.list'),
		},
		reorder: op('reportingTags.reorder'),
		update: op('reportingTags.update'),
		updateCriteria: op('reportingTags.updateCriteria'),
		updateOptions: op('reportingTags.updateOptions'),
	},
	reports: {
		addComment: op('reports.addComment'),
		addExpense: op('reports.addExpense'),
		addExpenses: op('reports.addExpenses'),
		approvalHistory: op('reports.approvalHistory'),
		approve: op('reports.approve'),
		approveMany: op('reports.approveMany'),
		archive: op('reports.archive'),
		archiveMany: op('reports.archiveMany'),
		associateTags: op('reports.associateTags'),
		attachments: {
			delete: op('reports.attachments.delete'),
		},
		cancelReimbursement: op('reports.cancelReimbursement'),
		changeStatus: op('reports.changeStatus'),
		changeStatusMany: op('reports.changeStatusMany'),
		comments: {
			delete: op('reports.comments.delete'),
		},
		create: op('reports.create'),
		delete: op('reports.delete'),
		deleteMany: op('reports.deleteMany'),
		export: op('reports.export'),
		fieldUpdateMany: op('reports.fieldUpdateMany'),
		forwardApproval: op('reports.forwardApproval'),
		forwardApprovalMany: op('reports.forwardApprovalMany'),
		get: op('reports.get'),
		getAttachment: op('reports.getAttachment'),
		getBudgetSummary: op('reports.getBudgetSummary'),
		getReceipt: op('reports.getReceipt'),
		getReimbursement: op('reports.getReimbursement'),
		list: op('reports.list'),
		reimburse: op('reports.reimburse'),
		reimburseMany: op('reports.reimburseMany'),
		reject: op('reports.reject'),
		rejectExpense: op('reports.rejectExpense'),
		rejectExpensesMany: op('reports.rejectExpensesMany'),
		rejectMany: op('reports.rejectMany'),
		removeAdvancePayment: op('reports.removeAdvancePayment'),
		removeExpenses: op('reports.removeExpenses'),
		resetSubstatusMany: op('reports.resetSubstatusMany'),
		reuploadAttachment: op('reports.reuploadAttachment'),
		share: op('reports.share'),
		submit: op('reports.submit'),
		submitMany: op('reports.submitMany'),
		takeback: op('reports.takeback'),
		unarchive: op('reports.unarchive'),
		unarchiveMany: op('reports.unarchiveMany'),
		update: op('reports.update'),
		uploadAttachment: op('reports.uploadAttachment'),
		validate: op('reports.validate'),
	},
	taxes: {
		create: op('taxes.create'),
		delete: op('taxes.delete'),
		get: op('taxes.get'),
		getGroup: op('taxes.getGroup'),
		list: op('taxes.list'),
		update: op('taxes.update'),
	},
	trips: {
		approve: op('trips.approve'),
		cancel: op('trips.cancel'),
		close: op('trips.close'),
		create: op('trips.create'),
		delete: op('trips.delete'),
		get: op('trips.get'),
		list: op('trips.list'),
		reject: op('trips.reject'),
		update: op('trips.update'),
	},
	users: {
		activate: op('users.activate'),
		assignRole: op('users.assignRole'),
		create: op('users.create'),
		deactivate: op('users.deactivate'),
		delete: op('users.delete'),
		get: op('users.get'),
		list: op('users.list'),
		update: op('users.update'),
	},
} as const;

export const zohoexpenseEndpointSchemas = {
	'advances.addAttachment': zohoexpenseSchemaEntry('advances.addAttachment'),
	'advances.addComment': zohoexpenseSchemaEntry('advances.addComment'),
	'advances.approve': zohoexpenseSchemaEntry('advances.approve'),
	'advances.attachments.delete': zohoexpenseSchemaEntry(
		'advances.attachments.delete',
	),
	'advances.comments.delete': zohoexpenseSchemaEntry(
		'advances.comments.delete',
	),
	'advances.create': zohoexpenseSchemaEntry('advances.create'),
	'advances.delete': zohoexpenseSchemaEntry('advances.delete'),
	'advances.get': zohoexpenseSchemaEntry('advances.get'),
	'advances.getAttachment': zohoexpenseSchemaEntry('advances.getAttachment'),
	'advances.list': zohoexpenseSchemaEntry('advances.list'),
	'advances.recall': zohoexpenseSchemaEntry('advances.recall'),
	'advances.reject': zohoexpenseSchemaEntry('advances.reject'),
	'advances.submit': zohoexpenseSchemaEntry('advances.submit'),
	'advances.update': zohoexpenseSchemaEntry('advances.update'),
	'advances.void': zohoexpenseSchemaEntry('advances.void'),
	'categories.create': zohoexpenseSchemaEntry('categories.create'),
	'categories.delete': zohoexpenseSchemaEntry('categories.delete'),
	'categories.disable': zohoexpenseSchemaEntry('categories.disable'),
	'categories.enable': zohoexpenseSchemaEntry('categories.enable'),
	'categories.get': zohoexpenseSchemaEntry('categories.get'),
	'categories.list': zohoexpenseSchemaEntry('categories.list'),
	'categories.update': zohoexpenseSchemaEntry('categories.update'),
	'currencies.create': zohoexpenseSchemaEntry('currencies.create'),
	'currencies.delete': zohoexpenseSchemaEntry('currencies.delete'),
	'currencies.get': zohoexpenseSchemaEntry('currencies.get'),
	'currencies.list': zohoexpenseSchemaEntry('currencies.list'),
	'currencies.update': zohoexpenseSchemaEntry('currencies.update'),
	'customers.create': zohoexpenseSchemaEntry('customers.create'),
	'customers.delete': zohoexpenseSchemaEntry('customers.delete'),
	'customers.get': zohoexpenseSchemaEntry('customers.get'),
	'customers.list': zohoexpenseSchemaEntry('customers.list'),
	'customers.update': zohoexpenseSchemaEntry('customers.update'),
	'expenses.addComment': zohoexpenseSchemaEntry('expenses.addComment'),
	'expenses.addDocuments': zohoexpenseSchemaEntry('expenses.addDocuments'),
	'expenses.addMany': zohoexpenseSchemaEntry('expenses.addMany'),
	'expenses.associateTags': zohoexpenseSchemaEntry('expenses.associateTags'),
	'expenses.comments.delete': zohoexpenseSchemaEntry(
		'expenses.comments.delete',
	),
	'expenses.create': zohoexpenseSchemaEntry('expenses.create'),
	'expenses.delete': zohoexpenseSchemaEntry('expenses.delete'),
	'expenses.deleteMany': zohoexpenseSchemaEntry('expenses.deleteMany'),
	'expenses.documents.delete': zohoexpenseSchemaEntry(
		'expenses.documents.delete',
	),
	'expenses.fieldUpdateMany': zohoexpenseSchemaEntry(
		'expenses.fieldUpdateMany',
	),
	'expenses.get': zohoexpenseSchemaEntry('expenses.get'),
	'expenses.getDocument': zohoexpenseSchemaEntry('expenses.getDocument'),
	'expenses.list': zohoexpenseSchemaEntry('expenses.list'),
	'expenses.listComments': zohoexpenseSchemaEntry('expenses.listComments'),
	'expenses.listDuplicates': zohoexpenseSchemaEntry('expenses.listDuplicates'),
	'expenses.markPrimaryDocument': zohoexpenseSchemaEntry(
		'expenses.markPrimaryDocument',
	),
	'expenses.merge': zohoexpenseSchemaEntry('expenses.merge'),
	'expenses.skipDuplicate': zohoexpenseSchemaEntry('expenses.skipDuplicate'),
	'expenses.split': zohoexpenseSchemaEntry('expenses.split'),
	'expenses.update': zohoexpenseSchemaEntry('expenses.update'),
	'organizations.create': zohoexpenseSchemaEntry('organizations.create'),
	'organizations.get': zohoexpenseSchemaEntry('organizations.get'),
	'organizations.list': zohoexpenseSchemaEntry('organizations.list'),
	'organizations.update': zohoexpenseSchemaEntry('organizations.update'),
	'projects.activate': zohoexpenseSchemaEntry('projects.activate'),
	'projects.create': zohoexpenseSchemaEntry('projects.create'),
	'projects.deactivate': zohoexpenseSchemaEntry('projects.deactivate'),
	'projects.delete': zohoexpenseSchemaEntry('projects.delete'),
	'projects.get': zohoexpenseSchemaEntry('projects.get'),
	'projects.list': zohoexpenseSchemaEntry('projects.list'),
	'projects.update': zohoexpenseSchemaEntry('projects.update'),
	'receipts.upload': zohoexpenseSchemaEntry('receipts.upload'),
	'reportingTags.activate': zohoexpenseSchemaEntry('reportingTags.activate'),
	'reportingTags.activateOption': zohoexpenseSchemaEntry(
		'reportingTags.activateOption',
	),
	'reportingTags.create': zohoexpenseSchemaEntry('reportingTags.create'),
	'reportingTags.deactivate': zohoexpenseSchemaEntry(
		'reportingTags.deactivate',
	),
	'reportingTags.deactivateOption': zohoexpenseSchemaEntry(
		'reportingTags.deactivateOption',
	),
	'reportingTags.delete': zohoexpenseSchemaEntry('reportingTags.delete'),
	'reportingTags.list': zohoexpenseSchemaEntry('reportingTags.list'),
	'reportingTags.markDefaultOption': zohoexpenseSchemaEntry(
		'reportingTags.markDefaultOption',
	),
	'reportingTags.options.get': zohoexpenseSchemaEntry(
		'reportingTags.options.get',
	),
	'reportingTags.options.list': zohoexpenseSchemaEntry(
		'reportingTags.options.list',
	),
	'reportingTags.reorder': zohoexpenseSchemaEntry('reportingTags.reorder'),
	'reportingTags.update': zohoexpenseSchemaEntry('reportingTags.update'),
	'reportingTags.updateCriteria': zohoexpenseSchemaEntry(
		'reportingTags.updateCriteria',
	),
	'reportingTags.updateOptions': zohoexpenseSchemaEntry(
		'reportingTags.updateOptions',
	),
	'reports.addComment': zohoexpenseSchemaEntry('reports.addComment'),
	'reports.addExpense': zohoexpenseSchemaEntry('reports.addExpense'),
	'reports.addExpenses': zohoexpenseSchemaEntry('reports.addExpenses'),
	'reports.approvalHistory': zohoexpenseSchemaEntry('reports.approvalHistory'),
	'reports.approve': zohoexpenseSchemaEntry('reports.approve'),
	'reports.approveMany': zohoexpenseSchemaEntry('reports.approveMany'),
	'reports.archive': zohoexpenseSchemaEntry('reports.archive'),
	'reports.archiveMany': zohoexpenseSchemaEntry('reports.archiveMany'),
	'reports.associateTags': zohoexpenseSchemaEntry('reports.associateTags'),
	'reports.attachments.delete': zohoexpenseSchemaEntry(
		'reports.attachments.delete',
	),
	'reports.cancelReimbursement': zohoexpenseSchemaEntry(
		'reports.cancelReimbursement',
	),
	'reports.changeStatus': zohoexpenseSchemaEntry('reports.changeStatus'),
	'reports.changeStatusMany': zohoexpenseSchemaEntry(
		'reports.changeStatusMany',
	),
	'reports.comments.delete': zohoexpenseSchemaEntry('reports.comments.delete'),
	'reports.create': zohoexpenseSchemaEntry('reports.create'),
	'reports.delete': zohoexpenseSchemaEntry('reports.delete'),
	'reports.deleteMany': zohoexpenseSchemaEntry('reports.deleteMany'),
	'reports.export': zohoexpenseSchemaEntry('reports.export'),
	'reports.fieldUpdateMany': zohoexpenseSchemaEntry('reports.fieldUpdateMany'),
	'reports.forwardApproval': zohoexpenseSchemaEntry('reports.forwardApproval'),
	'reports.forwardApprovalMany': zohoexpenseSchemaEntry(
		'reports.forwardApprovalMany',
	),
	'reports.get': zohoexpenseSchemaEntry('reports.get'),
	'reports.getAttachment': zohoexpenseSchemaEntry('reports.getAttachment'),
	'reports.getBudgetSummary': zohoexpenseSchemaEntry(
		'reports.getBudgetSummary',
	),
	'reports.getReceipt': zohoexpenseSchemaEntry('reports.getReceipt'),
	'reports.getReimbursement': zohoexpenseSchemaEntry(
		'reports.getReimbursement',
	),
	'reports.list': zohoexpenseSchemaEntry('reports.list'),
	'reports.reimburse': zohoexpenseSchemaEntry('reports.reimburse'),
	'reports.reimburseMany': zohoexpenseSchemaEntry('reports.reimburseMany'),
	'reports.reject': zohoexpenseSchemaEntry('reports.reject'),
	'reports.rejectExpense': zohoexpenseSchemaEntry('reports.rejectExpense'),
	'reports.rejectExpensesMany': zohoexpenseSchemaEntry(
		'reports.rejectExpensesMany',
	),
	'reports.rejectMany': zohoexpenseSchemaEntry('reports.rejectMany'),
	'reports.removeAdvancePayment': zohoexpenseSchemaEntry(
		'reports.removeAdvancePayment',
	),
	'reports.removeExpenses': zohoexpenseSchemaEntry('reports.removeExpenses'),
	'reports.resetSubstatusMany': zohoexpenseSchemaEntry(
		'reports.resetSubstatusMany',
	),
	'reports.reuploadAttachment': zohoexpenseSchemaEntry(
		'reports.reuploadAttachment',
	),
	'reports.share': zohoexpenseSchemaEntry('reports.share'),
	'reports.submit': zohoexpenseSchemaEntry('reports.submit'),
	'reports.submitMany': zohoexpenseSchemaEntry('reports.submitMany'),
	'reports.takeback': zohoexpenseSchemaEntry('reports.takeback'),
	'reports.unarchive': zohoexpenseSchemaEntry('reports.unarchive'),
	'reports.unarchiveMany': zohoexpenseSchemaEntry('reports.unarchiveMany'),
	'reports.update': zohoexpenseSchemaEntry('reports.update'),
	'reports.uploadAttachment': zohoexpenseSchemaEntry(
		'reports.uploadAttachment',
	),
	'reports.validate': zohoexpenseSchemaEntry('reports.validate'),
	'taxes.create': zohoexpenseSchemaEntry('taxes.create'),
	'taxes.delete': zohoexpenseSchemaEntry('taxes.delete'),
	'taxes.get': zohoexpenseSchemaEntry('taxes.get'),
	'taxes.getGroup': zohoexpenseSchemaEntry('taxes.getGroup'),
	'taxes.list': zohoexpenseSchemaEntry('taxes.list'),
	'taxes.update': zohoexpenseSchemaEntry('taxes.update'),
	'trips.approve': zohoexpenseSchemaEntry('trips.approve'),
	'trips.cancel': zohoexpenseSchemaEntry('trips.cancel'),
	'trips.close': zohoexpenseSchemaEntry('trips.close'),
	'trips.create': zohoexpenseSchemaEntry('trips.create'),
	'trips.delete': zohoexpenseSchemaEntry('trips.delete'),
	'trips.get': zohoexpenseSchemaEntry('trips.get'),
	'trips.list': zohoexpenseSchemaEntry('trips.list'),
	'trips.reject': zohoexpenseSchemaEntry('trips.reject'),
	'trips.update': zohoexpenseSchemaEntry('trips.update'),
	'users.activate': zohoexpenseSchemaEntry('users.activate'),
	'users.assignRole': zohoexpenseSchemaEntry('users.assignRole'),
	'users.create': zohoexpenseSchemaEntry('users.create'),
	'users.deactivate': zohoexpenseSchemaEntry('users.deactivate'),
	'users.delete': zohoexpenseSchemaEntry('users.delete'),
	'users.get': zohoexpenseSchemaEntry('users.get'),
	'users.list': zohoexpenseSchemaEntry('users.list'),
	'users.update': zohoexpenseSchemaEntry('users.update'),
} satisfies RequiredPluginEndpointSchemas<typeof zohoexpenseEndpointsNested>;

export const zohoexpenseEndpointMeta = {
	'advances.addAttachment': {
		riskLevel: 'write',
		description:
			'Upload attachments and link them to an advance payment. Allowed file extensions: gif, png, jpeg, jpg, bmp, webp, pdf, xls, xlsx, doc, docx, xml, csv, txt, tif, tiff, msg, eml, dwg, ai, eps, ppt, pptx, odt, ods, odf, rtf, json, zip, rar, 7z, key, numbers, pages, dst, asice. Max size 10240 KB. Max 20 files.',
	},
	'advances.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to an advance payment.',
	},
	'advances.approve': {
		riskLevel: 'destructive',
		description: 'Approve a submitted advance payment.',
	},
	'advances.attachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a file attached to an advance payment.',
	},
	'advances.comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing comment on an advance payment.',
	},
	'advances.create': {
		riskLevel: 'write',
		description:
			'Create a new advance payment for an employee. The <code>currency_id</code>, <code>amount</code>, <code>date</code>, and <code>user_id</code> fields are required.',
	},
	'advances.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing advance payment.',
	},
	'advances.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an existing advance payment.',
	},
	'advances.getAttachment': {
		riskLevel: 'read',
		description: 'Download a file attached to an advance payment.',
	},
	'advances.list': {
		riskLevel: 'read',
		description: 'List all advance payments for the organization.',
	},
	'advances.recall': {
		riskLevel: 'write',
		description: 'Recall a previously submitted advance payment.',
	},
	'advances.reject': {
		riskLevel: 'destructive',
		description: 'Reject a submitted advance payment.',
	},
	'advances.submit': {
		riskLevel: 'destructive',
		description: 'Submit a draft advance payment to the approver.',
	},
	'advances.update': {
		riskLevel: 'destructive',
		description:
			'Update the details of an existing advance payment. Only draft advances can be edited.',
	},
	'advances.void': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Mark an advance payment as fully returned and record the refund details. The returned <code>date</code> is required.',
	},
	'categories.create': {
		riskLevel: 'write',
		description: 'Create a new expense category.',
	},
	'categories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing expense category.',
	},
	'categories.disable': {
		riskLevel: 'write',
		description: 'Disable an expense category.',
	},
	'categories.enable': {
		riskLevel: 'write',
		description: 'Enable an expense category.',
	},
	'categories.get': {
		riskLevel: 'read',
		description: 'Details of an existing expense category.',
	},
	'categories.list': {
		riskLevel: 'read',
		description: 'List of all active expense categories.',
	},
	'categories.update': {
		riskLevel: 'write',
		description: 'Update the details of an existing expense category.',
	},
	'currencies.create': {
		riskLevel: 'write',
		description: 'Create a currency.',
	},
	'currencies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing currency.',
	},
	'currencies.get': {
		riskLevel: 'read',
		description: 'Details of an existing currency.',
	},
	'currencies.list': {
		riskLevel: 'read',
		description: 'Details of all existing currencies.',
	},
	'currencies.update': {
		riskLevel: 'write',
		description: 'Update the details of an existing currency.',
	},
	'customers.create': {
		riskLevel: 'write',
		description: 'Create a new customer.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing customer.',
	},
	'customers.get': {
		riskLevel: 'read',
		description: 'Details of an existing customer.',
	},
	'customers.list': {
		riskLevel: 'read',
		description: 'List of all customers.',
	},
	'customers.update': {
		riskLevel: 'write',
		description: 'Update the details of an existing customer.',
	},
	'expenses.addComment': {
		riskLevel: 'write',
		description:
			'To add a comment to an expense, pass the organization ID, specify the expense, and include the comment text in the request body.',
	},
	'expenses.addDocuments': {
		riskLevel: 'write',
		description:
			'To attach documents to an expense, pass the organization ID and specify the expense. Upload the document files (PDF, JPG, or PNG) in the request body. You can optionally flag one document as the primary document at the time of upload.',
	},
	'expenses.addMany': {
		riskLevel: 'write',
		description:
			'To create multiple expenses in a single request, pass the organization ID and provide an array of expense objects in the request body. Each object must include the amount, currency, date, and category. Additional expense-level fields can be included per object as needed.',
	},
	'expenses.associateTags': {
		riskLevel: 'write',
		description:
			'To link tags to an expense, pass the organization ID, specify the expense, and provide an array of tag identifiers in the request body. Tags must already exist in your organization. Use the Tags API to create them before associating.',
	},
	'expenses.comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'To delete a comment, pass the organization ID and specify both the expense and the comment. Users can only delete comments they authored.',
	},
	'expenses.create': {
		riskLevel: 'write',
		description:
			'To create a new expense, pass the organization ID. Provide the amount, currency, date, and expense category as required fields. You can also include optional details such as merchant name, description, payment mode, project, cost center, tags, and custom fields.',
	},
	'expenses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'To delete a single expense, pass the organization ID and specify the expense in the request URL. You cannot delete expenses in the Submitted, Approved, and Reimbursed statuses.',
	},
	'expenses.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'To delete multiple expenses at once, pass the organization ID and provide an array of expense identifiers in the request body. You cannot delete expenses in the Submitted, Approved, and Reimbursed statuses.',
	},
	'expenses.documents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'To remove a document from an expense, pass the organization ID and specify both the expense and the document.',
	},
	'expenses.fieldUpdateMany': {
		riskLevel: 'write',
		description:
			'To update a single field across multiple expenses at once, pass the organization ID and provide an array of expense identifiers, the field name to update, and the new value.',
	},
	'expenses.get': {
		riskLevel: 'read',
		description:
			'To retrieve the full details of a specific expense, pass the organization ID along with the expense identifier in the request URL.',
	},
	'expenses.getDocument': {
		riskLevel: 'read',
		description:
			'To retrieve a specific document attached to an expense, pass the organization ID and specify both the expense and the document.',
	},
	'expenses.list': {
		riskLevel: 'read',
		description:
			'To retrieve all expenses in your organization, pass the organization ID. You can narrow down the results using optional filters such as status, category, project, submitted by, and date range.',
	},
	'expenses.listComments': {
		riskLevel: 'read',
		description:
			'To retrieve all comments on an expense, pass the organization ID and specify the expense.',
	},
	'expenses.listDuplicates': {
		riskLevel: 'read',
		description:
			'To retrieve expenses flagged as potential duplicates in your organization, pass the organization ID. You can optionally filter the results by date range, status, or the employee who submitted the expenses.',
	},
	'expenses.markPrimaryDocument': {
		riskLevel: 'write',
		description:
			'To set a document as the primary document for an expense, pass the organization ID and specify both the expense and the document.',
	},
	'expenses.merge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'To merge multiple expenses into one, pass the organization ID. Provide an array of at least two expense identifiers and specify which one should be the primary expense, the one into which the others will be merged. You cannot merge Submitted, Approved, and Reimbursed expenses.',
	},
	'expenses.skipDuplicate': {
		riskLevel: 'write',
		description:
			'To mark an expense as not a duplicate and bypass further duplicate detection, pass the organization ID and specify the expense.',
	},
	'expenses.split': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'To split an expense, pass the organization ID and specify the expense. Provide an array of split objects, each containing the amount and category. The sum of all split amounts must equal the original expense amount. You can optionally assign different project, cost center, or custom field values to each split.',
	},
	'expenses.update': {
		riskLevel: 'write',
		description:
			'To update an expense, pass the organization ID and specify the expense in the request URL. Include only the fields you want to update, such as amount, date, category, merchant name, description, project, cost center, or custom fields.',
	},
	'organizations.create': {
		riskLevel: 'write',
		description: 'Create an organization.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description: 'Get the details of an organization.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description: 'Get the list of organizations.',
	},
	'organizations.update': {
		riskLevel: 'write',
		description: 'Update the details of an organization.',
	},
	'projects.activate': {
		riskLevel: 'write',
		description: 'Mark a project as active.',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create a new project.',
	},
	'projects.deactivate': {
		riskLevel: 'write',
		description: 'Mark a project as inactive.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing project.',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Details of an existing project.',
	},
	'projects.list': {
		riskLevel: 'read',
		description: 'List of all projects.',
	},
	'projects.update': {
		riskLevel: 'write',
		description: 'Update the details of an existing project.',
	},
	'receipts.upload': {
		riskLevel: 'destructive',
		irreversible: true,
		description: '<p>Upload receipts for autoscanning.</p>.',
	},
	'reportingTags.activate': {
		riskLevel: 'write',
		description:
			'Mark a reporting tag as active so that you can use it on entities which you allowed.  A newly created tag will be in draft state. Use this to mark that tag as ready.',
	},
	'reportingTags.activateOption': {
		riskLevel: 'write',
		description: "Mark a reporting tag's option as active.",
	},
	'reportingTags.create': {
		riskLevel: 'write',
		description: 'Create a reporting tag.',
	},
	'reportingTags.deactivate': {
		riskLevel: 'write',
		description: 'Mark a reporting tag as inactive.',
	},
	'reportingTags.deactivateOption': {
		riskLevel: 'write',
		description: "Mark a reporting tag's option as inactive.",
	},
	'reportingTags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a reporting tag. If there are any usages of the reporting tag in transactions,  custom views or workflows, you will not be able to delete the tag.',
	},
	'reportingTags.list': {
		riskLevel: 'read',
		description:
			'Get a list of all reporting tags in the preferred order that you can set.',
	},
	'reportingTags.markDefaultOption': {
		riskLevel: 'write',
		description:
			'Mark an option as the default option or clear default option for a reporting tag.',
	},
	'reportingTags.options.get': {
		riskLevel: 'read',
		description:
			'Get the options and its criteria details of a reporting tag. For each page, you can retrieve only 200 options.',
	},
	'reportingTags.options.list': {
		riskLevel: 'read',
		description: 'Get all options for a reporting tag.',
	},
	'reportingTags.reorder': {
		riskLevel: 'write',
		description:
			'Reorder the reporting tags in your organization. The order of tags will be followed in transactions and reports.',
	},
	'reportingTags.update': {
		riskLevel: 'write',
		description: 'Update a reporting tag.',
	},
	'reportingTags.updateCriteria': {
		riskLevel: 'write',
		description:
			'Update the visibility conditions (or filter in some places) of a reporting tag. You can set other tags or location as filters for a tag. Check our help document to know about the requirements of a tag to be associated as a filter to another tag.',
	},
	'reportingTags.updateOptions': {
		riskLevel: 'write',
		description:
			'Create, update or delete the options of a reporting tag. Reorder and arrange them in an hierarchical structure as per your organization requirements. <br><b>NOTE:</b> <br><ol> <li>An option cannot be a child option beyond five hierarchical level.</li> <li>The overall children of an option cannot exceed 500 options.</li></ol>.',
	},
	'reports.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to a report, optionally tying the comment to a specific expense line.',
	},
	'reports.addExpense': {
		riskLevel: 'write',
		description:
			'Attach a single expense to a report. Useful when the caller is operating in the context of an expense rather than a report.',
	},
	'reports.addExpenses': {
		riskLevel: 'write',
		description: 'Attach one or more existing expenses to a report.',
	},
	'reports.approvalHistory': {
		riskLevel: 'read',
		description:
			"Retrieve the complete approval audit trail for a specific report by providing the report ID and the organization ID. The response returns a chronological list of all approval actions taken on the report, including each entry's status transition (previous status to new status), the approver's name and email, any comments left during approval or rejection, and the date and time of each action.",
	},
	'reports.approve': {
		riskLevel: 'destructive',
		description:
			'Approve a submitted report by providing the report ID and the organization ID. The report must currently be in "submitted" status, and the user must be an authorized approver in the report\'s approval workflow. Upon success, the report\'s status transitions to "approved" and the submitter is notified.',
	},
	'reports.approveMany': {
		riskLevel: 'destructive',
		description:
			'Approve multiple submitted reports at once by providing the organization ID and an array of report IDs. All selected reports must currently be in "submitted" status, and the authenticated user must be an authorized approver for each of them. Upon success, all specified reports transition to "approved" status and the respective submitters are notified.',
	},
	'reports.archive': {
		riskLevel: 'write',
		description: 'Archive a report.',
	},
	'reports.archiveMany': {
		riskLevel: 'write',
		description:
			'Archive multiple reports in a single request by providing the organization ID and an array of report IDs. Archiving moves completed or older reports out of the active view without deleting them, helping users keep their workspace organized. Archived reports can still be accessed and searched but will no longer appear in the default report listing.',
	},
	'reports.associateTags': {
		riskLevel: 'write',
		description: 'Associate or update tags on a report.',
	},
	'reports.attachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific attachment from a report. Set `unassociate=true` to detach the file from the report without deleting it.',
	},
	'reports.cancelReimbursement': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a previously recorded reimbursement on a report.',
	},
	'reports.changeStatus': {
		riskLevel: 'destructive',
		description: 'Apply a generic status change action to a report.',
	},
	'reports.changeStatusMany': {
		riskLevel: 'destructive',
		description:
			'Apply a generic status change action to multiple reports in a single call.',
	},
	'reports.comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a comment from a report.',
	},
	'reports.create': {
		riskLevel: 'write',
		description:
			"Create a new report in your organization by providing the report name, start date, end date, and organization ID - all of which are mandatory. Optionally, you can include a description of the report's purpose, attach existing expenses by passing their expense IDs, associate the report with a customer or project, add custom field values, and apply tags for categorization. The expenses array accepts objects containing the expense_id and an order value to control sequencing within the report.",
	},
	'reports.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently delete a report by providing the organization ID and report ID. The report must typically be in "draft" or "rejected" status to be eligible for deletion - reports that have been submitted, approved, or reimbursed cannot be deleted. This action is irreversible and removes the report from the system. The expenses associated with the report will be listed as unreported expenses in the Expenses module, available to be added to a new report.',
	},
	'reports.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently delete multiple reports in a single request by providing the organization ID and report IDs. The reports must typically be in "draft" or "rejected" status to be eligible for deletion - reports that have been submitted, approved, or reimbursed cannot be deleted. This action is irreversible and removes the reports from the system. The expenses associated with the report will be listed as unreported expenses in the Expenses module, available to be added to a new report.',
	},
	'reports.export': {
		riskLevel: 'write',
		description: 'Trigger an asynchronous export of a report.',
	},
	'reports.fieldUpdateMany': {
		riskLevel: 'write',
		description:
			'Apply the same field updates to multiple reports in a single call (mass edit).',
	},
	'reports.forwardApproval': {
		riskLevel: 'destructive',
		description: 'Forward the approval of a report to another approver.',
	},
	'reports.forwardApprovalMany': {
		riskLevel: 'destructive',
		description:
			'Forward the approval of multiple reports to another approver in a single call.',
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			'Fetch the complete details of a specific report by providing the report ID and the organization ID. The response includes the full report metadata, all associated line-item expenses with their amounts, categories, merchants, receipts, tax details, and mileage information. It also returns the complete approval chain (current, next, and previous approver), any reimbursements already recorded, advance payments applied against the report, unreported expenses available to add, and the list of users involved in the workflow.',
	},
	'reports.getAttachment': {
		riskLevel: 'read',
		description:
			'Download a specific attachment file associated with a report.',
	},
	'reports.getBudgetSummary': {
		riskLevel: 'read',
		description: 'Retrieve the budget vs. actual summary for a report.',
	},
	'reports.getReceipt': {
		riskLevel: 'read',
		description: 'Download the receipt file associated with a report.',
	},
	'reports.getReimbursement': {
		riskLevel: 'read',
		description: 'Retrieve the reimbursement details associated with a report.',
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			"Retrieve a list of all reports belonging to your organization. You must provide the organization ID. You can narrow down results by filtering on report status (draft, submitted, approved, rejected, reimbursed, or recalled) using the filter_by query parameter. The response returns each report's summary information including report name, number, status, total amounts, submission and approval dates, approver details, policy info, and custom field values.",
	},
	'reports.reimburse': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Record a reimbursement against an approved report by providing the report ID and the organization ID. The report must be in "approved" status and the authenticated user must have reimbursement permissions within the organization. The reimbursement can be recorded offline or paid online. For an offline (manual) reimbursement, account_id - the paid-through account from which the amount is paid - is mandatory; amount (defaults to the report\'s reimbursable amount), date, reference_number, currency_id, exchange_rate and notes are optional. For an online reimbursement, a payment gateway must be configured for the organization and both account_id (the source account linked to the gateway) and bank_account_id (the employee\'s bank account to be paid) are mandatory, with the payment authorized using payment_token, or otp together with otp_id.',
	},
	'reports.reimburseMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Record reimbursements for multiple approved reports at once by providing the organization ID and an array of report IDs. All selected reports must be in "approved" status and the authenticated user must have reimbursement permissions within the organization. Use the via_online flag to choose the mode. For an offline reimbursement (via_online=false), account_id - the paid-through account from which the amount is paid - is mandatory, while reimbursed_date and reference_number are optional. For an online reimbursement (via_online=true), a payment gateway must be configured for the organization and account_id (the source account linked to the gateway) along with a configured employee bank account for each report are mandatory.',
	},
	'reports.reject': {
		riskLevel: 'destructive',
		description:
			'Reject a submitted report by providing the report ID and the organization ID. You can optionally include a comments field in the request body explaining the reason for rejection (e.g., "Purpose is not valid."). The report must be in "submitted" status and the user must be an authorized approver. Once rejected, the report is sent back to the submitter who can then revise and resubmit it.',
	},
	'reports.rejectExpense': {
		riskLevel: 'destructive',
		description: 'Reject a single expense line item within a report.',
	},
	'reports.rejectExpensesMany': {
		riskLevel: 'destructive',
		description:
			'Reject multiple expense line items within a report in a single call.',
	},
	'reports.rejectMany': {
		riskLevel: 'destructive',
		description:
			'Reject multiple submitted reports in a single request by providing the organization ID and an array of report IDs. The user can include a comment explaining the reason for rejection, which will apply to all the selected reports. All reports must be in "submitted" status and the authenticated user must be an authorized approver. Once rejected, the reports are sent back to their respective submitters for revision.',
	},
	'reports.removeAdvancePayment': {
		riskLevel: 'write',
		description: 'Detach one or more advance payments from a report.',
	},
	'reports.removeExpenses': {
		riskLevel: 'write',
		description: 'Detach one or more expenses from a report.',
	},
	'reports.resetSubstatusMany': {
		riskLevel: 'write',
		description:
			'Reset the substatus field for multiple reports in a single call.',
	},
	'reports.reuploadAttachment': {
		riskLevel: 'write',
		description:
			'Replace the contents of an existing attachment, optionally sourcing the new file from a cloud provider.',
	},
	'reports.share': {
		riskLevel: 'destructive',
		description: 'Share a report with other users in the organization.',
	},
	'reports.submit': {
		riskLevel: 'destructive',
		description:
			'Submit a draft or recalled report for approval by providing the report ID and the organization ID. The user must select an approver to whom the report will be submitted and can specify email addresses of recipients to be CCed on submission. The report must be in "draft" or "recalled" status, should have at least one expense attached before submission can succeed.',
	},
	'reports.submitMany': {
		riskLevel: 'destructive',
		description:
			'Submit multiple reports for approval in a single request by providing the organization ID and an array of report IDs. The user must select an approver to whom the reports will be submitted and can specify email addresses of recipients to be CCed on the submission notification. All selected reports must be in "draft" or "recalled" status, should have at least one expense attached, and all mandatory fields must be complete before submission can succeed.',
	},
	'reports.takeback': {
		riskLevel: 'write',
		description: 'Recall a submitted report.',
	},
	'reports.unarchive': {
		riskLevel: 'write',
		description: 'Unarchive a report.',
	},
	'reports.unarchiveMany': {
		riskLevel: 'write',
		description:
			'Restore multiple previously archived reports back to the active list by providing the organization ID and an array of report IDs. Once unarchived, the reports will reappear in the default report listing and resume their previous status. This action is useful when an archived report needs further action or review.',
	},
	'reports.update': {
		riskLevel: 'write',
		description:
			'Update an existing report by providing its report ID and the organization ID. You can optionally update the report name, description, start date, end date, customer or project association, custom field values, and tags. Note that the report must typically be in a draft or recalled state to be editable - reports that have already been submitted or approved cannot be modified without first being recalled.',
	},
	'reports.uploadAttachment': {
		riskLevel: 'write',
		description:
			'Upload one or more attachments to a report. Supports common file types up to 10 MB each, with a max of 20 files per request.',
	},
	'reports.validate': {
		riskLevel: 'read',
		description:
			'Validate a report before submission. Returns any policy violations, missing-receipt warnings, or other issues that would block submission.',
	},
	'taxes.create': {
		riskLevel: 'write',
		description: 'Create a tax.',
	},
	'taxes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing tax.',
	},
	'taxes.get': {
		riskLevel: 'read',
		description: 'Details of an existing tax.',
	},
	'taxes.getGroup': {
		riskLevel: 'read',
		description: 'Details of an existing tax group.',
	},
	'taxes.list': {
		riskLevel: 'read',
		description: 'Details of all existing taxes.',
	},
	'taxes.update': {
		riskLevel: 'write',
		description: 'Update the details of an existing tax.',
	},
	'trips.approve': {
		riskLevel: 'destructive',
		description: 'Approve a submitted trip request.',
	},
	'trips.cancel': {
		riskLevel: 'write',
		description: 'Cancel a trip.',
	},
	'trips.close': {
		riskLevel: 'write',
		description: 'Close an approved trip.',
	},
	'trips.create': {
		riskLevel: 'write',
		description: 'Create a new trip.',
	},
	'trips.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a trip request. Approved, Closed and Cancelled trips cannot be deleted.',
	},
	'trips.get': {
		riskLevel: 'read',
		description: 'Retrieve details of an existing trip.',
	},
	'trips.list': {
		riskLevel: 'read',
		description: 'List all existing trips.',
	},
	'trips.reject': {
		riskLevel: 'destructive',
		description: 'Reject a submitted trip request.',
	},
	'trips.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update a trip. Include every itinerary ID you want to keep. Zoho permanently deletes omitted itineraries.',
	},
	'users.activate': {
		riskLevel: 'write',
		description: 'Make an user active.',
	},
	'users.assignRole': {
		riskLevel: 'write',
		description: 'Assign a role to user.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Create a new user.',
	},
	'users.deactivate': {
		riskLevel: 'write',
		description: 'Make an user inactive.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing user.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Details of an existing user.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Details of all existing users.',
	},
	'users.update': {
		riskLevel: 'write',
		description: 'Update the details of an existing user.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zohoexpenseEndpointsNested
>;
