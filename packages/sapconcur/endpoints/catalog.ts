// Generated with endpoints/operation-types.ts from SapConcur's OpenAPI spec:
// one entry per operation in sapconcur-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { sapconcurSchemaEntry } from './openapi-schema';
import { createSapConcurOperation as op } from './operations';

export const sapconcurEndpointsNested = {
	accounting: {
		addErpPackage: op('accounting.addErpPackage'),
		deleteErpPackage: op('accounting.deleteErpPackage'),
		getAccounts: op('accounting.getAccounts'),
		getCompanyMappingsForErp: op('accounting.getCompanyMappingsForErp'),
		getErpPackage: op('accounting.getErpPackage'),
		getErpPackages: op('accounting.getErpPackages'),
		getLists: op('accounting.getLists'),
		getProcessingErrors: op('accounting.getProcessingErrors'),
		getProcessingStatus: op('accounting.getProcessingStatus'),
		getVendors: op('accounting.getVendors'),
		patchAccounts: op('accounting.patchAccounts'),
		patchLists: op('accounting.patchLists'),
		patchVendors: op('accounting.patchVendors'),
		updateErpPackage: op('accounting.updateErpPackage'),
	},
	cashAdvances: {
		create: op('cashAdvances.create'),
		get: op('cashAdvances.get'),
		issue: op('cashAdvances.issue'),
	},
	expenses: {
		delete: op('expenses.delete'),
		get: op('expenses.get'),
		listForReport: op('expenses.listForReport'),
		listItemizations: op('expenses.listItemizations'),
	},
	financialTransactions: {
		acknowledge: op('financialTransactions.acknowledge'),
		getTransactionDocs: op('financialTransactions.getTransactionDocs'),
		postErpPaymentConfirmations: op(
			'financialTransactions.postErpPaymentConfirmations',
		),
		postErpPostingConfirmations: op(
			'financialTransactions.postErpPostingConfirmations',
		),
	},
	invoicePayments: {
		getExtractedInvoiceList: op('invoicePayments.getExtractedInvoiceList'),
		getPaidInvoiceList: op('invoicePayments.getPaidInvoiceList'),
		listProviderPayments: op('invoicePayments.listProviderPayments'),
		updateBulkPayments: op('invoicePayments.updateBulkPayments'),
		updatePayment: op('invoicePayments.updatePayment'),
		updatePaymentMetadata: op('invoicePayments.updatePaymentMetadata'),
		updatePayments: op('invoicePayments.updatePayments'),
	},
	purchaseRequests: {
		create: op('purchaseRequests.create'),
		get: op('purchaseRequests.get'),
	},
	quickExpenses: {
		create: op('quickExpenses.create'),
		createWithImage: op('quickExpenses.createWithImage'),
	},
	reportWorkflows: {
		approve: op('reportWorkflows.approve'),
		approveAsUser: op('reportWorkflows.approveAsUser'),
		recall: op('reportWorkflows.recall'),
		sendBack: op('reportWorkflows.sendBack'),
		sendBackAsUser: op('reportWorkflows.sendBackAsUser'),
		submit: op('reportWorkflows.submit'),
	},
	reports: {
		create: op('reports.create'),
		delete: op('reports.delete'),
		get: op('reports.get'),
		getFormFields: op('reports.getFormFields'),
		update: op('reports.update'),
		updateSubmitted: op('reports.updateSubmitted'),
	},
	travelRequests: {
		create: op('travelRequests.create'),
		createAgencyProposal: op('travelRequests.createAgencyProposal'),
		createExpectedExpense: op('travelRequests.createExpectedExpense'),
		delete: op('travelRequests.delete'),
		deleteExpectedExpense: op('travelRequests.deleteExpectedExpense'),
		get: op('travelRequests.get'),
		getAgency: op('travelRequests.getAgency'),
		getAllocation: op('travelRequests.getAllocation'),
		getCashAdvance: op('travelRequests.getCashAdvance'),
		getExpectedExpense: op('travelRequests.getExpectedExpense'),
		getParticipants: op('travelRequests.getParticipants'),
		list: op('travelRequests.list'),
		listAgencyProposals: op('travelRequests.listAgencyProposals'),
		listCashAdvances: op('travelRequests.listCashAdvances'),
		listComments: op('travelRequests.listComments'),
		listExceptions: op('travelRequests.listExceptions'),
		listExpectedExpenseComments: op(
			'travelRequests.listExpectedExpenseComments',
		),
		listExpectedExpenses: op('travelRequests.listExpectedExpenses'),
		listUserPolicies: op('travelRequests.listUserPolicies'),
		transition: op('travelRequests.transition'),
		update: op('travelRequests.update'),
		updateAllocation: op('travelRequests.updateAllocation'),
		updateExpectedExpense: op('travelRequests.updateExpectedExpense'),
		updateParticipants: op('travelRequests.updateParticipants'),
	},
} as const;

export const sapconcurEndpointSchemas = {
	'accounting.addErpPackage': sapconcurSchemaEntry('accounting.addErpPackage'),
	'accounting.deleteErpPackage': sapconcurSchemaEntry(
		'accounting.deleteErpPackage',
	),
	'accounting.getAccounts': sapconcurSchemaEntry('accounting.getAccounts'),
	'accounting.getCompanyMappingsForErp': sapconcurSchemaEntry(
		'accounting.getCompanyMappingsForErp',
	),
	'accounting.getErpPackage': sapconcurSchemaEntry('accounting.getErpPackage'),
	'accounting.getErpPackages': sapconcurSchemaEntry(
		'accounting.getErpPackages',
	),
	'accounting.getLists': sapconcurSchemaEntry('accounting.getLists'),
	'accounting.getProcessingErrors': sapconcurSchemaEntry(
		'accounting.getProcessingErrors',
	),
	'accounting.getProcessingStatus': sapconcurSchemaEntry(
		'accounting.getProcessingStatus',
	),
	'accounting.getVendors': sapconcurSchemaEntry('accounting.getVendors'),
	'accounting.patchAccounts': sapconcurSchemaEntry('accounting.patchAccounts'),
	'accounting.patchLists': sapconcurSchemaEntry('accounting.patchLists'),
	'accounting.patchVendors': sapconcurSchemaEntry('accounting.patchVendors'),
	'accounting.updateErpPackage': sapconcurSchemaEntry(
		'accounting.updateErpPackage',
	),
	'cashAdvances.create': sapconcurSchemaEntry('cashAdvances.create'),
	'cashAdvances.get': sapconcurSchemaEntry('cashAdvances.get'),
	'cashAdvances.issue': sapconcurSchemaEntry('cashAdvances.issue'),
	'expenses.delete': sapconcurSchemaEntry('expenses.delete'),
	'expenses.get': sapconcurSchemaEntry('expenses.get'),
	'expenses.listForReport': sapconcurSchemaEntry('expenses.listForReport'),
	'expenses.listItemizations': sapconcurSchemaEntry(
		'expenses.listItemizations',
	),
	'financialTransactions.acknowledge': sapconcurSchemaEntry(
		'financialTransactions.acknowledge',
	),
	'financialTransactions.getTransactionDocs': sapconcurSchemaEntry(
		'financialTransactions.getTransactionDocs',
	),
	'financialTransactions.postErpPaymentConfirmations': sapconcurSchemaEntry(
		'financialTransactions.postErpPaymentConfirmations',
	),
	'financialTransactions.postErpPostingConfirmations': sapconcurSchemaEntry(
		'financialTransactions.postErpPostingConfirmations',
	),
	'invoicePayments.getExtractedInvoiceList': sapconcurSchemaEntry(
		'invoicePayments.getExtractedInvoiceList',
	),
	'invoicePayments.getPaidInvoiceList': sapconcurSchemaEntry(
		'invoicePayments.getPaidInvoiceList',
	),
	'invoicePayments.listProviderPayments': sapconcurSchemaEntry(
		'invoicePayments.listProviderPayments',
	),
	'invoicePayments.updateBulkPayments': sapconcurSchemaEntry(
		'invoicePayments.updateBulkPayments',
	),
	'invoicePayments.updatePayment': sapconcurSchemaEntry(
		'invoicePayments.updatePayment',
	),
	'invoicePayments.updatePaymentMetadata': sapconcurSchemaEntry(
		'invoicePayments.updatePaymentMetadata',
	),
	'invoicePayments.updatePayments': sapconcurSchemaEntry(
		'invoicePayments.updatePayments',
	),
	'purchaseRequests.create': sapconcurSchemaEntry('purchaseRequests.create'),
	'purchaseRequests.get': sapconcurSchemaEntry('purchaseRequests.get'),
	'quickExpenses.create': sapconcurSchemaEntry('quickExpenses.create'),
	'quickExpenses.createWithImage': sapconcurSchemaEntry(
		'quickExpenses.createWithImage',
	),
	'reportWorkflows.approve': sapconcurSchemaEntry('reportWorkflows.approve'),
	'reportWorkflows.approveAsUser': sapconcurSchemaEntry(
		'reportWorkflows.approveAsUser',
	),
	'reportWorkflows.recall': sapconcurSchemaEntry('reportWorkflows.recall'),
	'reportWorkflows.sendBack': sapconcurSchemaEntry('reportWorkflows.sendBack'),
	'reportWorkflows.sendBackAsUser': sapconcurSchemaEntry(
		'reportWorkflows.sendBackAsUser',
	),
	'reportWorkflows.submit': sapconcurSchemaEntry('reportWorkflows.submit'),
	'reports.create': sapconcurSchemaEntry('reports.create'),
	'reports.delete': sapconcurSchemaEntry('reports.delete'),
	'reports.get': sapconcurSchemaEntry('reports.get'),
	'reports.getFormFields': sapconcurSchemaEntry('reports.getFormFields'),
	'reports.update': sapconcurSchemaEntry('reports.update'),
	'reports.updateSubmitted': sapconcurSchemaEntry('reports.updateSubmitted'),
	'travelRequests.create': sapconcurSchemaEntry('travelRequests.create'),
	'travelRequests.createAgencyProposal': sapconcurSchemaEntry(
		'travelRequests.createAgencyProposal',
	),
	'travelRequests.createExpectedExpense': sapconcurSchemaEntry(
		'travelRequests.createExpectedExpense',
	),
	'travelRequests.delete': sapconcurSchemaEntry('travelRequests.delete'),
	'travelRequests.deleteExpectedExpense': sapconcurSchemaEntry(
		'travelRequests.deleteExpectedExpense',
	),
	'travelRequests.get': sapconcurSchemaEntry('travelRequests.get'),
	'travelRequests.getAgency': sapconcurSchemaEntry('travelRequests.getAgency'),
	'travelRequests.getAllocation': sapconcurSchemaEntry(
		'travelRequests.getAllocation',
	),
	'travelRequests.getCashAdvance': sapconcurSchemaEntry(
		'travelRequests.getCashAdvance',
	),
	'travelRequests.getExpectedExpense': sapconcurSchemaEntry(
		'travelRequests.getExpectedExpense',
	),
	'travelRequests.getParticipants': sapconcurSchemaEntry(
		'travelRequests.getParticipants',
	),
	'travelRequests.list': sapconcurSchemaEntry('travelRequests.list'),
	'travelRequests.listAgencyProposals': sapconcurSchemaEntry(
		'travelRequests.listAgencyProposals',
	),
	'travelRequests.listCashAdvances': sapconcurSchemaEntry(
		'travelRequests.listCashAdvances',
	),
	'travelRequests.listComments': sapconcurSchemaEntry(
		'travelRequests.listComments',
	),
	'travelRequests.listExceptions': sapconcurSchemaEntry(
		'travelRequests.listExceptions',
	),
	'travelRequests.listExpectedExpenseComments': sapconcurSchemaEntry(
		'travelRequests.listExpectedExpenseComments',
	),
	'travelRequests.listExpectedExpenses': sapconcurSchemaEntry(
		'travelRequests.listExpectedExpenses',
	),
	'travelRequests.listUserPolicies': sapconcurSchemaEntry(
		'travelRequests.listUserPolicies',
	),
	'travelRequests.transition': sapconcurSchemaEntry(
		'travelRequests.transition',
	),
	'travelRequests.update': sapconcurSchemaEntry('travelRequests.update'),
	'travelRequests.updateAllocation': sapconcurSchemaEntry(
		'travelRequests.updateAllocation',
	),
	'travelRequests.updateExpectedExpense': sapconcurSchemaEntry(
		'travelRequests.updateExpectedExpense',
	),
	'travelRequests.updateParticipants': sapconcurSchemaEntry(
		'travelRequests.updateParticipants',
	),
} satisfies RequiredPluginEndpointSchemas<typeof sapconcurEndpointsNested>;

export const sapconcurEndpointMeta = {
	'accounting.addErpPackage': {
		riskLevel: 'destructive',
		description:
			'Register an ERP integration. After success you can start sending data.',
	},
	'accounting.deleteErpPackage': {
		riskLevel: 'destructive',
		description:
			'Unregister an ERP integration. No API calls for this integration will be accepted after unregistering.',
	},
	'accounting.getAccounts': {
		riskLevel: 'read',
		description:
			'Get the ERP Account data. SAP Concur requires a bearer token authorized for this resource.',
	},
	'accounting.getCompanyMappingsForErp': {
		riskLevel: 'read',
		description: 'Retrieve the configuration settings and mappings.',
	},
	'accounting.getErpPackage': {
		riskLevel: 'read',
		description: 'Get the ERP integration details.',
	},
	'accounting.getErpPackages': {
		riskLevel: 'read',
		description: 'Get the details of all ERP integrations.',
	},
	'accounting.getLists': {
		riskLevel: 'read',
		description:
			'Get the ERP List names. SAP Concur requires a bearer token authorized for this resource.',
	},
	'accounting.getProcessingErrors': {
		riskLevel: 'read',
		description: 'Retrieve the processing errors for a given request.',
	},
	'accounting.getProcessingStatus': {
		riskLevel: 'read',
		description: 'Retrieve the status of a given request.',
	},
	'accounting.getVendors': {
		riskLevel: 'read',
		description:
			'Get the ERP Vendor data. SAP Concur requires a bearer token authorized for this resource.',
	},
	'accounting.patchAccounts': {
		riskLevel: 'destructive',
		description: 'Update or delete the ERP Account data.',
	},
	'accounting.patchLists': {
		riskLevel: 'destructive',
		description: 'Update or delete the ERP List names.',
	},
	'accounting.patchVendors': {
		riskLevel: 'destructive',
		description: 'Update or delete the ERP Vendor data.',
	},
	'accounting.updateErpPackage': {
		riskLevel: 'destructive',
		description: 'Update the registered ERP integration.',
	},
	'cashAdvances.create': {
		riskLevel: 'destructive',
		description:
			'Create a Cash Advance. SAP Concur requires a bearer token authorized for this resource.',
	},
	'cashAdvances.get': {
		riskLevel: 'read',
		description:
			'Get Details of a Cash Advance. SAP Concur requires a bearer token authorized for this resource.',
	},
	'cashAdvances.issue': {
		riskLevel: 'destructive',
		description:
			'Issue a Cash Advance. SAP Concur requires a bearer token authorized for this resource.',
	},
	'expenses.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified expense on a report specified by the unique report id.',
	},
	'expenses.get': {
		riskLevel: 'read',
		description:
			'Retrieves the details of the specific expense entry on a report.',
	},
	'expenses.listForReport': {
		riskLevel: 'read',
		description: 'Retrieves the expenses that belong to a specific report ID.',
	},
	'expenses.listItemizations': {
		riskLevel: 'read',
		description:
			'Retrieves the itemizations that belong to a specific expense ID.',
	},
	'financialTransactions.acknowledge': {
		riskLevel: 'destructive',
		description:
			'This API allows a financial system to acknowledge/confirm that it has successfully retrieved one or more financial transactions and will begin to process those transactions. These transactions are then taken out of the ready queue.',
	},
	'financialTransactions.getTransactionDocs': {
		riskLevel: 'read',
		description:
			'If docId is not present, the results are paged, page size is 100 by default if limit is not specified. Only one type of transaction can be retrieved at a time - specified by the docType. If paging is occurring, each response contains a URI to retrieve the next page of transactions (if more exist). If systemId is specified, the returned list of queued documents is filtered by systemId. Paging applies. If docId is specified, a single document which matches docId is returned. Paging does not apply. If docId and systemId are specified, a single document whose docId AND systemId match the values is returned. Paging does not apply. If docId is specified and ignoreDocumentStatus is no, a document which has not been retrieved by an ERP system is returned only, i.e document status is READY. If ignoreDocumentStatus is yes, a document is returned regardless of status.',
	},
	'financialTransactions.postErpPaymentConfirmations': {
		riskLevel: 'destructive',
		description:
			'This API allows financial posting results to be sent to Concur.',
	},
	'financialTransactions.postErpPostingConfirmations': {
		riskLevel: 'destructive',
		description:
			'This API allows financial posting results to be sent to Concur.',
	},
	'invoicePayments.getExtractedInvoiceList': {
		riskLevel: 'read',
		description:
			'An endpoint to get the extracted invoices for payment confirmation.. SAP Concur requires a bearer token authorized for this resource.',
	},
	'invoicePayments.getPaidInvoiceList': {
		riskLevel: 'destructive',
		description:
			'An endpoint to get the newly paid invoices for payment confirmation and update those invoices with the extracted date.. SAP Concur requires a bearer token authorized for this resource.',
	},
	'invoicePayments.listProviderPayments': {
		riskLevel: 'read',
		description:
			'Payment Providers can use this API to get details of payments marked to be paid by them. SAP Concur requires a bearer token authorized for this resource.',
	},
	'invoicePayments.updateBulkPayments': {
		riskLevel: 'destructive',
		description:
			'Payment Providers can use this API to update the status of payments made by them. SAP Concur requires a bearer token authorized for this resource.',
	},
	'invoicePayments.updatePayment': {
		riskLevel: 'destructive',
		description:
			'Payment Providers can use this API to update the status of payments made by them. SAP Concur requires a bearer token authorized for this resource.',
	},
	'invoicePayments.updatePaymentMetadata': {
		riskLevel: 'destructive',
		description:
			'Payment Providers can use this API to update the ERP Document Number of an invoice.. SAP Concur requires a bearer token authorized for this resource.',
	},
	'invoicePayments.updatePayments': {
		riskLevel: 'destructive',
		description:
			'Client ERP can use this API to update the status of payments in concur system. SAP Concur requires a bearer token authorized for this resource.',
	},
	'purchaseRequests.create': {
		riskLevel: 'destructive',
		description:
			'Create a Purchase Request based on provided header and line item details. If the request is valid it creates a purchase request and returns back a unique identifier to get the purchase request details.',
	},
	'purchaseRequests.get': {
		riskLevel: 'read',
		description:
			'Gets purchase request details. The supported mode is COMPACT, which returns basic info about the purchase request along with any exceptions.',
	},
	'quickExpenses.create': {
		riskLevel: 'destructive',
		description:
			'This API creates a basic expense with minimal fields. Can be added to expense reports from within SAP Concur.',
	},
	'quickExpenses.createWithImage': {
		riskLevel: 'destructive',
		description:
			'This API creates a new quick expense and attaches an image to it, which is provided with multipart/form-data request.',
	},
	'reportWorkflows.approve': {
		riskLevel: 'destructive',
		description:
			'| Name|Description| Endpoint | | ---|---|-------------| |expense.report.read| Get information about expense reports.| GET | |expense.report.readwrite|Read and write expense report headers.| PATCH, POST | |expense.report.workflowstatus.write|Approve or Send Back the Report in the workflow| PATCH |.',
	},
	'reportWorkflows.approveAsUser': {
		riskLevel: 'destructive',
		description:
			'| Name|Description| Endpoint | | ---|---|-------------| |expense.report.read| Get information about expense reports.| GET | |expense.report.readwrite|Read and write expense report headers.| PATCH, POST | |expense.report.workflowstatus.write|Approve or Send Back the Report in the workflow| PATCH |.',
	},
	'reportWorkflows.recall': {
		riskLevel: 'destructive',
		description:
			'| Name|Description| Endpoint | | ---|---|-------------| |expense.report.read| Get information about expense reports.| GET | |expense.report.readwrite|Read and write expense report headers.| PATCH, POST | |expense.report.workflowstatus.write|Approve or Send Back the Report in the workflow| PATCH |.',
	},
	'reportWorkflows.sendBack': {
		riskLevel: 'destructive',
		description:
			'| Name|Description| Endpoint | | ---|---|-------------| |expense.report.read| Get information about expense reports.| GET | |expense.report.readwrite|Read and write expense report headers.| PATCH, POST | |expense.report.workflowstatus.write|Approve or Send Back the Report in the workflow| PATCH |.',
	},
	'reportWorkflows.sendBackAsUser': {
		riskLevel: 'destructive',
		description:
			'| Name|Description| Endpoint | | ---|---|-------------| |expense.report.read| Get information about expense reports.| GET | |expense.report.readwrite|Read and write expense report headers.| PATCH, POST | |expense.report.workflowstatus.write|Approve or Send Back the Report in the workflow| PATCH |.',
	},
	'reportWorkflows.submit': {
		riskLevel: 'destructive',
		description:
			'* The Approve function advances the specified report to the next step (use the short URL Approve API if the report is in a system step). * The Send Back function sends back the specified report to the report owner. * The Recall function moves the specified report to an unsubmitted state.',
	},
	'reports.create': {
		riskLevel: 'write',
		description:
			'Create a New Report. Use the identifier assigned by SAP Concur in the documented access context.',
	},
	'reports.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a report specified by the unique report id.',
	},
	'reports.get': {
		riskLevel: 'read',
		description: 'Retrieves the details of the specific report header.',
	},
	'reports.getFormFields': {
		riskLevel: 'read',
		description:
			'Returns the configured form fields for the specified report. Use this endpoint to retrieve the metadata for each field defined on the report form (labels, control types, data types, access and required flags, etc.).',
	},
	'reports.update': {
		riskLevel: 'destructive',
		description: 'Updates the attributes of a specific report.',
	},
	'reports.updateSubmitted': {
		riskLevel: 'destructive',
		description:
			'Updates the report header in a submitted expense report. When calling this endpoint only Company JWT authentication is allowed. Since this endpoint supports updating submitted reports and does not require a user and context, only a limited set of fields can be updated through it.',
	},
	'travelRequests.create': {
		riskLevel: 'destructive',
		description: 'Creates a new Request for a traveler.',
	},
	'travelRequests.createAgencyProposal': {
		riskLevel: 'destructive',
		description:
			'Enables the import of agency proposals into a Request, those proposals will be available in the proposal comparison screen at the traveler level.',
	},
	'travelRequests.createExpectedExpense': {
		riskLevel: 'destructive',
		description: 'Creates a new expected expense within an existing Request.',
	},
	'travelRequests.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes an existing Request. Possible only if a Request can be deleted.',
	},
	'travelRequests.deleteExpectedExpense': {
		riskLevel: 'destructive',
		description:
			'Deletes an expected expense from the Request. Self-booked trip segments (created from the online Concur Travel booking tool) cannot be deleted from a Request, only Concur Travel may perform this action.',
	},
	'travelRequests.get': {
		riskLevel: 'read',
		description:
			'Provides the content of an existing Request, mainly the content of the Request header.',
	},
	'travelRequests.getAgency': {
		riskLevel: 'read',
		description:
			'Provides a high-level description of an given Travel Agency Office.',
	},
	'travelRequests.getAllocation': {
		riskLevel: 'read',
		description:
			'Provides the details of existing allocations by id within a Request.',
	},
	'travelRequests.getCashAdvance': {
		riskLevel: 'read',
		description: 'Provides the content of an existing cash advance.',
	},
	'travelRequests.getExpectedExpense': {
		riskLevel: 'read',
		description: 'Provides the content of an expected expense.',
	},
	'travelRequests.getParticipants': {
		riskLevel: 'read',
		description:
			'Get participants for a Budget Request. SAP Concur requires a bearer token authorized for this resource.',
	},
	'travelRequests.list': {
		riskLevel: 'read',
		description:
			'Provides the list of existing Requests. Can be based on the Request owner, the workflow status of the Request and other available parameters.',
	},
	'travelRequests.listAgencyProposals': {
		riskLevel: 'read',
		description:
			'Provides the list of existing agency proposals within a Request.',
	},
	'travelRequests.listCashAdvances': {
		riskLevel: 'read',
		description:
			'Provides the list of cash advances assigned to an existing Request.',
	},
	'travelRequests.listComments': {
		riskLevel: 'read',
		description:
			'Provides the list of comments for an existing Request (information displayed in the commentfield of the Request header). Historization of comments is possible on the Request header. This endpoint will provide all the comments written during the life of the Request.',
	},
	'travelRequests.listExceptions': {
		riskLevel: 'read',
		description:
			'Provides the list of exceptions linked to an existing Request. All alerts raised within the Request header (exception messages generated via audit rules) will be provided via this endpoint.',
	},
	'travelRequests.listExpectedExpenseComments': {
		riskLevel: 'read',
		description:
			'Provides the list of comments for an existing expected expense (information displayed in the commentfield of the expected expense). Historization of comments is possible on an expected expense. This endpoint will provide all the comments written within an expected expense during the life of the Request.',
	},
	'travelRequests.listExpectedExpenses': {
		riskLevel: 'read',
		description:
			'Provides the list of expected expenses created within a Request with some content of each expected expense.',
	},
	'travelRequests.listUserPolicies': {
		riskLevel: 'read',
		description:
			'Provides the list of existing Request policies active for a given user.',
	},
	'travelRequests.transition': {
		riskLevel: 'destructive',
		description:
			'Moves an existing Request within the approval workflow. All available workflow actions are displayed in the action parameter.',
	},
	'travelRequests.update': {
		riskLevel: 'destructive',
		description:
			'Updates the content of an existing Request. Update of the following fields is supported : comment, startDate, startTime, endDate, endTime, expensePolicy, name, businessPurpose, mainDestination, travelAgency, and custom fields. Other fields will be ignored. Partial update is supported, you may submit only the fields to update in the body, fields not present in the body will remain unchanged.',
	},
	'travelRequests.updateAllocation': {
		riskLevel: 'destructive',
		description:
			'Update the content of an existing Allocation.. SAP Concur requires a bearer token authorized for this resource.',
	},
	'travelRequests.updateExpectedExpense': {
		riskLevel: 'destructive',
		description:
			'Updates the content of an expected expense. Partial update is not supported, the full body needs to be provided to update a field.',
	},
	'travelRequests.updateParticipants': {
		riskLevel: 'destructive',
		description:
			'Manage participants of a Budget Request. SAP Concur requires a bearer token authorized for this resource.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof sapconcurEndpointsNested
>;
