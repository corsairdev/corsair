// Generated with endpoints/operation-types.ts from BILL's OpenAPI spec:
// one entry per operation in billcom-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { billcomSchemaEntry } from './openapi-schema';
import { createBillcomOperation as op } from './operations';

export const billcomEndpointsNested = {
	accountingClasses: {
		archive: op('accountingClasses.archive'),
		archiveMany: op('accountingClasses.archiveMany'),
		create: op('accountingClasses.create'),
		createMany: op('accountingClasses.createMany'),
		get: op('accountingClasses.get'),
		list: op('accountingClasses.list'),
		restore: op('accountingClasses.restore'),
		restoreMany: op('accountingClasses.restoreMany'),
		update: op('accountingClasses.update'),
		updateMany: op('accountingClasses.updateMany'),
	},
	apCards: {
		list: op('apCards.list'),
	},
	attachments: {
		delete: op('attachments.delete'),
		get: op('attachments.get'),
		listForCustomer: op('attachments.listForCustomer'),
		listForInvoice: op('attachments.listForInvoice'),
		listForVendor: op('attachments.listForVendor'),
		uploadForCustomer: op('attachments.uploadForCustomer'),
		uploadForInvoice: op('attachments.uploadForInvoice'),
		uploadForVendor: op('attachments.uploadForVendor'),
	},
	bankAccountUsers: {
		archive: op('bankAccountUsers.archive'),
		list: op('bankAccountUsers.list'),
		nominate: op('bankAccountUsers.nominate'),
	},
	bankAccounts: {
		archive: op('bankAccounts.archive'),
		create: op('bankAccounts.create'),
		get: op('bankAccounts.get'),
		list: op('bankAccounts.list'),
		update: op('bankAccounts.update'),
		verify: op('bankAccounts.verify'),
	},
	billApprovalPolicies: {
		create: op('billApprovalPolicies.create'),
		delete: op('billApprovalPolicies.delete'),
		list: op('billApprovalPolicies.list'),
		update: op('billApprovalPolicies.update'),
	},
	billApprovals: {
		approveOrDeny: op('billApprovals.approveOrDeny'),
		listPending: op('billApprovals.listPending'),
	},
	billingStatements: {
		get: op('billingStatements.get'),
		list: op('billingStatements.list'),
	},
	bills: {
		archive: op('bills.archive'),
		create: op('bills.create'),
		createMany: op('bills.createMany'),
		get: op('bills.get'),
		list: op('bills.list'),
		recordPayment: op('bills.recordPayment'),
		replace: op('bills.replace'),
		restore: op('bills.restore'),
		update: op('bills.update'),
	},
	cardAccountUsers: {
		list: op('cardAccountUsers.list'),
	},
	cardAccounts: {
		get: op('cardAccounts.get'),
		list: op('cardAccounts.list'),
		listFundingPurposes: op('cardAccounts.listFundingPurposes'),
	},
	chartOfAccounts: {
		archive: op('chartOfAccounts.archive'),
		archiveMany: op('chartOfAccounts.archiveMany'),
		create: op('chartOfAccounts.create'),
		createMany: op('chartOfAccounts.createMany'),
		get: op('chartOfAccounts.get'),
		list: op('chartOfAccounts.list'),
		restore: op('chartOfAccounts.restore'),
		restoreMany: op('chartOfAccounts.restoreMany'),
		update: op('chartOfAccounts.update'),
		updateMany: op('chartOfAccounts.updateMany'),
	},
	creditMemos: {
		archive: op('creditMemos.archive'),
		archiveMany: op('creditMemos.archiveMany'),
		create: op('creditMemos.create'),
		createMany: op('creditMemos.createMany'),
		get: op('creditMemos.get'),
		list: op('creditMemos.list'),
		replace: op('creditMemos.replace'),
		replaceMany: op('creditMemos.replaceMany'),
		restore: op('creditMemos.restore'),
		restoreMany: op('creditMemos.restoreMany'),
		update: op('creditMemos.update'),
		updateMany: op('creditMemos.updateMany'),
	},
	customerBankAccounts: {
		archive: op('customerBankAccounts.archive'),
		create: op('customerBankAccounts.create'),
		get: op('customerBankAccounts.get'),
		list: op('customerBankAccounts.list'),
		update: op('customerBankAccounts.update'),
	},
	customerContacts: {
		archive: op('customerContacts.archive'),
		create: op('customerContacts.create'),
		get: op('customerContacts.get'),
		list: op('customerContacts.list'),
		restore: op('customerContacts.restore'),
		update: op('customerContacts.update'),
	},
	customers: {
		archive: op('customers.archive'),
		authorizeCharge: op('customers.authorizeCharge'),
		create: op('customers.create'),
		get: op('customers.get'),
		list: op('customers.list'),
		restore: op('customers.restore'),
		update: op('customers.update'),
	},
	departments: {
		archive: op('departments.archive'),
		archiveMany: op('departments.archiveMany'),
		create: op('departments.create'),
		createMany: op('departments.createMany'),
		get: op('departments.get'),
		list: op('departments.list'),
		restore: op('departments.restore'),
		restoreMany: op('departments.restoreMany'),
		update: op('departments.update'),
		updateMany: op('departments.updateMany'),
	},
	documents: {
		get: op('documents.get'),
		getUploadStatus: op('documents.getUploadStatus'),
		listForBill: op('documents.listForBill'),
		uploadForBill: op('documents.uploadForBill'),
	},
	employees: {
		archive: op('employees.archive'),
		archiveMany: op('employees.archiveMany'),
		create: op('employees.create'),
		createMany: op('employees.createMany'),
		get: op('employees.get'),
		list: op('employees.list'),
		restore: op('employees.restore'),
		restoreMany: op('employees.restoreMany'),
		update: op('employees.update'),
		updateMany: op('employees.updateMany'),
	},
	exchangeRates: {
		get: op('exchangeRates.get'),
		getMany: op('exchangeRates.getMany'),
	},
	exports: {
		getDownloadLink: op('exports.getDownloadLink'),
		list: op('exports.list'),
	},
	fundingAccounts: {
		getPermissions: op('fundingAccounts.getPermissions'),
	},
	health: {
		check: op('health.check'),
	},
	invoices: {
		archive: op('invoices.archive'),
		create: op('invoices.create'),
		createPaymentLink: op('invoices.createPaymentLink'),
		get: op('invoices.get'),
		list: op('invoices.list'),
		recordPayment: op('invoices.recordPayment'),
		replace: op('invoices.replace'),
		restore: op('invoices.restore'),
		send: op('invoices.send'),
		update: op('invoices.update'),
	},
	items: {
		archive: op('items.archive'),
		archiveMany: op('items.archiveMany'),
		create: op('items.create'),
		createMany: op('items.createMany'),
		get: op('items.get'),
		list: op('items.list'),
		restore: op('items.restore'),
		restoreMany: op('items.restoreMany'),
		update: op('items.update'),
		updateMany: op('items.updateMany'),
	},
	jobs: {
		archive: op('jobs.archive'),
		archiveMany: op('jobs.archiveMany'),
		create: op('jobs.create'),
		createMany: op('jobs.createMany'),
		get: op('jobs.get'),
		list: op('jobs.list'),
		restore: op('jobs.restore'),
		restoreMany: op('jobs.restoreMany'),
		update: op('jobs.update'),
		updateMany: op('jobs.updateMany'),
	},
	locations: {
		archive: op('locations.archive'),
		archiveMany: op('locations.archiveMany'),
		create: op('locations.create'),
		createMany: op('locations.createMany'),
		get: op('locations.get'),
		list: op('locations.list'),
		restore: op('locations.restore'),
		restoreMany: op('locations.restoreMany'),
		update: op('locations.update'),
		updateMany: op('locations.updateMany'),
	},
	massPayments: {
		create: op('massPayments.create'),
		get: op('massPayments.get'),
	},
	network: {
		search: op('network.search'),
	},
	networkConnections: {
		accept: op('networkConnections.accept'),
		deleteCustomer: op('networkConnections.deleteCustomer'),
		deleteVendor: op('networkConnections.deleteVendor'),
		getCustomer: op('networkConnections.getCustomer'),
		getVendor: op('networkConnections.getVendor'),
		inviteCustomer: op('networkConnections.inviteCustomer'),
		inviteVendor: op('networkConnections.inviteVendor'),
		inviteVendorByEmail: op('networkConnections.inviteVendorByEmail'),
	},
	organizations: {
		get: op('organizations.get'),
		getPricePlan: op('organizations.getPricePlan'),
		listIndustries: op('organizations.listIndustries'),
		update: op('organizations.update'),
	},
	paymentTerms: {
		create: op('paymentTerms.create'),
		get: op('paymentTerms.get'),
		list: op('paymentTerms.list'),
		update: op('paymentTerms.update'),
	},
	payments: {
		cancel: op('payments.cancel'),
		create: op('payments.create'),
		createBulk: op('payments.createBulk'),
		get: op('payments.get'),
		getCheckImage: op('payments.getCheckImage'),
		list: op('payments.list'),
		listOptions: op('payments.listOptions'),
		void: op('payments.void'),
	},
	receivablePayments: {
		charge: op('receivablePayments.charge'),
		get: op('receivablePayments.get'),
		list: op('receivablePayments.list'),
	},
	recurringBills: {
		archive: op('recurringBills.archive'),
		create: op('recurringBills.create'),
		get: op('recurringBills.get'),
		list: op('recurringBills.list'),
		replace: op('recurringBills.replace'),
		restore: op('recurringBills.restore'),
		update: op('recurringBills.update'),
	},
	recurringInvoices: {
		archive: op('recurringInvoices.archive'),
		create: op('recurringInvoices.create'),
		get: op('recurringInvoices.get'),
		list: op('recurringInvoices.list'),
		replace: op('recurringInvoices.replace'),
		restore: op('recurringInvoices.restore'),
		update: op('recurringInvoices.update'),
	},
	riskVerifications: {
		addPhone: op('riskVerifications.addPhone'),
		get: op('riskVerifications.get'),
		getPhone: op('riskVerifications.getPhone'),
		initiate: op('riskVerifications.initiate'),
	},
	session: {
		get: op('session.get'),
		listEnterpriseOrganizations: op('session.listEnterpriseOrganizations'),
		listOrganizations: op('session.listOrganizations'),
	},
	spend: {
		budgetMembers: {
			delete: op('spend.budgetMembers.delete'),
			get: op('spend.budgetMembers.get'),
			list: op('spend.budgetMembers.list'),
			upsert: op('spend.budgetMembers.upsert'),
			upsertMany: op('spend.budgetMembers.upsertMany'),
		},
		budgets: {
			create: op('spend.budgets.create'),
			delete: op('spend.budgets.delete'),
			get: op('spend.budgets.get'),
			list: op('spend.budgets.list'),
			update: op('spend.budgets.update'),
		},
		cardPayments: {
			list: op('spend.cardPayments.list'),
		},
		cards: {
			create: op('spend.cards.create'),
			delete: op('spend.cards.delete'),
			freeze: op('spend.cards.freeze'),
			get: op('spend.cards.get'),
			getPanToken: op('spend.cards.getPanToken'),
			list: op('spend.cards.list'),
			unfreeze: op('spend.cards.unfreeze'),
			update: op('spend.cards.update'),
		},
		creditInfo: {
			get: op('spend.creditInfo.get'),
		},
		customFieldRules: {
			create: op('spend.customFieldRules.create'),
			delete: op('spend.customFieldRules.delete'),
			get: op('spend.customFieldRules.get'),
			list: op('spend.customFieldRules.list'),
			update: op('spend.customFieldRules.update'),
		},
		customFieldValues: {
			create: op('spend.customFieldValues.create'),
			deleteMany: op('spend.customFieldValues.deleteMany'),
			get: op('spend.customFieldValues.get'),
			list: op('spend.customFieldValues.list'),
		},
		customFields: {
			create: op('spend.customFields.create'),
			delete: op('spend.customFields.delete'),
			get: op('spend.customFields.get'),
			list: op('spend.customFields.list'),
			update: op('spend.customFields.update'),
		},
		reimbursements: {
			addReceipt: op('spend.reimbursements.addReceipt'),
			approveOrDeny: op('spend.reimbursements.approveOrDeny'),
			create: op('spend.reimbursements.create'),
			createUploadUrl: op('spend.reimbursements.createUploadUrl'),
			delete: op('spend.reimbursements.delete'),
			deleteReceipt: op('spend.reimbursements.deleteReceipt'),
			get: op('spend.reimbursements.get'),
			list: op('spend.reimbursements.list'),
			update: op('spend.reimbursements.update'),
		},
		transactions: {
			addReceipt: op('spend.transactions.addReceipt'),
			answer3dsChallenge: op('spend.transactions.answer3dsChallenge'),
			createUploadUrl: op('spend.transactions.createUploadUrl'),
			deleteReceipt: op('spend.transactions.deleteReceipt'),
			get: op('spend.transactions.get'),
			list: op('spend.transactions.list'),
			listCustomFieldValues: op('spend.transactions.listCustomFieldValues'),
			listCustomFields: op('spend.transactions.listCustomFields'),
			update: op('spend.transactions.update'),
			updateCustomFields: op('spend.transactions.updateCustomFields'),
		},
		users: {
			create: op('spend.users.create'),
			delete: op('spend.users.delete'),
			get: op('spend.users.get'),
			getCurrent: op('spend.users.getCurrent'),
			list: op('spend.users.list'),
			update: op('spend.users.update'),
		},
	},
	userRoles: {
		get: op('userRoles.get'),
		list: op('userRoles.list'),
	},
	users: {
		archive: op('users.archive'),
		create: op('users.create'),
		get: op('users.get'),
		list: op('users.list'),
		restore: op('users.restore'),
		update: op('users.update'),
	},
	vendorBankAccounts: {
		create: op('vendorBankAccounts.create'),
		delete: op('vendorBankAccounts.delete'),
		get: op('vendorBankAccounts.get'),
	},
	vendorCredits: {
		archive: op('vendorCredits.archive'),
		archiveMany: op('vendorCredits.archiveMany'),
		create: op('vendorCredits.create'),
		createMany: op('vendorCredits.createMany'),
		get: op('vendorCredits.get'),
		list: op('vendorCredits.list'),
		replace: op('vendorCredits.replace'),
		replaceMany: op('vendorCredits.replaceMany'),
		update: op('vendorCredits.update'),
		updateMany: op('vendorCredits.updateMany'),
	},
	vendors: {
		archive: op('vendors.archive'),
		create: op('vendors.create'),
		createMany: op('vendors.createMany'),
		get: op('vendors.get'),
		getAuditTrail: op('vendors.getAuditTrail'),
		getConfiguration: op('vendors.getConfiguration'),
		getInternationalPaymentsConfig: op(
			'vendors.getInternationalPaymentsConfig',
		),
		list: op('vendors.list'),
		restore: op('vendors.restore'),
		update: op('vendors.update'),
	},
	webhookEvents: {
		list: op('webhookEvents.list'),
		listTypes: op('webhookEvents.listTypes'),
		resend: op('webhookEvents.resend'),
	},
	webhookSubscriptions: {
		create: op('webhookSubscriptions.create'),
		delete: op('webhookSubscriptions.delete'),
		get: op('webhookSubscriptions.get'),
		list: op('webhookSubscriptions.list'),
		replace: op('webhookSubscriptions.replace'),
		rotateSecurityKey: op('webhookSubscriptions.rotateSecurityKey'),
		sendTest: op('webhookSubscriptions.sendTest'),
		update: op('webhookSubscriptions.update'),
	},
} as const;

export const billcomEndpointSchemas = {
	'accountingClasses.archive': billcomSchemaEntry('accountingClasses.archive'),
	'accountingClasses.archiveMany': billcomSchemaEntry(
		'accountingClasses.archiveMany',
	),
	'accountingClasses.create': billcomSchemaEntry('accountingClasses.create'),
	'accountingClasses.createMany': billcomSchemaEntry(
		'accountingClasses.createMany',
	),
	'accountingClasses.get': billcomSchemaEntry('accountingClasses.get'),
	'accountingClasses.list': billcomSchemaEntry('accountingClasses.list'),
	'accountingClasses.restore': billcomSchemaEntry('accountingClasses.restore'),
	'accountingClasses.restoreMany': billcomSchemaEntry(
		'accountingClasses.restoreMany',
	),
	'accountingClasses.update': billcomSchemaEntry('accountingClasses.update'),
	'accountingClasses.updateMany': billcomSchemaEntry(
		'accountingClasses.updateMany',
	),
	'apCards.list': billcomSchemaEntry('apCards.list'),
	'attachments.delete': billcomSchemaEntry('attachments.delete'),
	'attachments.get': billcomSchemaEntry('attachments.get'),
	'attachments.listForCustomer': billcomSchemaEntry(
		'attachments.listForCustomer',
	),
	'attachments.listForInvoice': billcomSchemaEntry(
		'attachments.listForInvoice',
	),
	'attachments.listForVendor': billcomSchemaEntry('attachments.listForVendor'),
	'attachments.uploadForCustomer': billcomSchemaEntry(
		'attachments.uploadForCustomer',
	),
	'attachments.uploadForInvoice': billcomSchemaEntry(
		'attachments.uploadForInvoice',
	),
	'attachments.uploadForVendor': billcomSchemaEntry(
		'attachments.uploadForVendor',
	),
	'bankAccountUsers.archive': billcomSchemaEntry('bankAccountUsers.archive'),
	'bankAccountUsers.list': billcomSchemaEntry('bankAccountUsers.list'),
	'bankAccountUsers.nominate': billcomSchemaEntry('bankAccountUsers.nominate'),
	'bankAccounts.archive': billcomSchemaEntry('bankAccounts.archive'),
	'bankAccounts.create': billcomSchemaEntry('bankAccounts.create'),
	'bankAccounts.get': billcomSchemaEntry('bankAccounts.get'),
	'bankAccounts.list': billcomSchemaEntry('bankAccounts.list'),
	'bankAccounts.update': billcomSchemaEntry('bankAccounts.update'),
	'bankAccounts.verify': billcomSchemaEntry('bankAccounts.verify'),
	'billApprovalPolicies.create': billcomSchemaEntry(
		'billApprovalPolicies.create',
	),
	'billApprovalPolicies.delete': billcomSchemaEntry(
		'billApprovalPolicies.delete',
	),
	'billApprovalPolicies.list': billcomSchemaEntry('billApprovalPolicies.list'),
	'billApprovalPolicies.update': billcomSchemaEntry(
		'billApprovalPolicies.update',
	),
	'billApprovals.approveOrDeny': billcomSchemaEntry(
		'billApprovals.approveOrDeny',
	),
	'billApprovals.listPending': billcomSchemaEntry('billApprovals.listPending'),
	'billingStatements.get': billcomSchemaEntry('billingStatements.get'),
	'billingStatements.list': billcomSchemaEntry('billingStatements.list'),
	'bills.archive': billcomSchemaEntry('bills.archive'),
	'bills.create': billcomSchemaEntry('bills.create'),
	'bills.createMany': billcomSchemaEntry('bills.createMany'),
	'bills.get': billcomSchemaEntry('bills.get'),
	'bills.list': billcomSchemaEntry('bills.list'),
	'bills.recordPayment': billcomSchemaEntry('bills.recordPayment'),
	'bills.replace': billcomSchemaEntry('bills.replace'),
	'bills.restore': billcomSchemaEntry('bills.restore'),
	'bills.update': billcomSchemaEntry('bills.update'),
	'cardAccountUsers.list': billcomSchemaEntry('cardAccountUsers.list'),
	'cardAccounts.get': billcomSchemaEntry('cardAccounts.get'),
	'cardAccounts.list': billcomSchemaEntry('cardAccounts.list'),
	'cardAccounts.listFundingPurposes': billcomSchemaEntry(
		'cardAccounts.listFundingPurposes',
	),
	'chartOfAccounts.archive': billcomSchemaEntry('chartOfAccounts.archive'),
	'chartOfAccounts.archiveMany': billcomSchemaEntry(
		'chartOfAccounts.archiveMany',
	),
	'chartOfAccounts.create': billcomSchemaEntry('chartOfAccounts.create'),
	'chartOfAccounts.createMany': billcomSchemaEntry(
		'chartOfAccounts.createMany',
	),
	'chartOfAccounts.get': billcomSchemaEntry('chartOfAccounts.get'),
	'chartOfAccounts.list': billcomSchemaEntry('chartOfAccounts.list'),
	'chartOfAccounts.restore': billcomSchemaEntry('chartOfAccounts.restore'),
	'chartOfAccounts.restoreMany': billcomSchemaEntry(
		'chartOfAccounts.restoreMany',
	),
	'chartOfAccounts.update': billcomSchemaEntry('chartOfAccounts.update'),
	'chartOfAccounts.updateMany': billcomSchemaEntry(
		'chartOfAccounts.updateMany',
	),
	'creditMemos.archive': billcomSchemaEntry('creditMemos.archive'),
	'creditMemos.archiveMany': billcomSchemaEntry('creditMemos.archiveMany'),
	'creditMemos.create': billcomSchemaEntry('creditMemos.create'),
	'creditMemos.createMany': billcomSchemaEntry('creditMemos.createMany'),
	'creditMemos.get': billcomSchemaEntry('creditMemos.get'),
	'creditMemos.list': billcomSchemaEntry('creditMemos.list'),
	'creditMemos.replace': billcomSchemaEntry('creditMemos.replace'),
	'creditMemos.replaceMany': billcomSchemaEntry('creditMemos.replaceMany'),
	'creditMemos.restore': billcomSchemaEntry('creditMemos.restore'),
	'creditMemos.restoreMany': billcomSchemaEntry('creditMemos.restoreMany'),
	'creditMemos.update': billcomSchemaEntry('creditMemos.update'),
	'creditMemos.updateMany': billcomSchemaEntry('creditMemos.updateMany'),
	'customerBankAccounts.archive': billcomSchemaEntry(
		'customerBankAccounts.archive',
	),
	'customerBankAccounts.create': billcomSchemaEntry(
		'customerBankAccounts.create',
	),
	'customerBankAccounts.get': billcomSchemaEntry('customerBankAccounts.get'),
	'customerBankAccounts.list': billcomSchemaEntry('customerBankAccounts.list'),
	'customerBankAccounts.update': billcomSchemaEntry(
		'customerBankAccounts.update',
	),
	'customerContacts.archive': billcomSchemaEntry('customerContacts.archive'),
	'customerContacts.create': billcomSchemaEntry('customerContacts.create'),
	'customerContacts.get': billcomSchemaEntry('customerContacts.get'),
	'customerContacts.list': billcomSchemaEntry('customerContacts.list'),
	'customerContacts.restore': billcomSchemaEntry('customerContacts.restore'),
	'customerContacts.update': billcomSchemaEntry('customerContacts.update'),
	'customers.archive': billcomSchemaEntry('customers.archive'),
	'customers.authorizeCharge': billcomSchemaEntry('customers.authorizeCharge'),
	'customers.create': billcomSchemaEntry('customers.create'),
	'customers.get': billcomSchemaEntry('customers.get'),
	'customers.list': billcomSchemaEntry('customers.list'),
	'customers.restore': billcomSchemaEntry('customers.restore'),
	'customers.update': billcomSchemaEntry('customers.update'),
	'departments.archive': billcomSchemaEntry('departments.archive'),
	'departments.archiveMany': billcomSchemaEntry('departments.archiveMany'),
	'departments.create': billcomSchemaEntry('departments.create'),
	'departments.createMany': billcomSchemaEntry('departments.createMany'),
	'departments.get': billcomSchemaEntry('departments.get'),
	'departments.list': billcomSchemaEntry('departments.list'),
	'departments.restore': billcomSchemaEntry('departments.restore'),
	'departments.restoreMany': billcomSchemaEntry('departments.restoreMany'),
	'departments.update': billcomSchemaEntry('departments.update'),
	'departments.updateMany': billcomSchemaEntry('departments.updateMany'),
	'documents.get': billcomSchemaEntry('documents.get'),
	'documents.getUploadStatus': billcomSchemaEntry('documents.getUploadStatus'),
	'documents.listForBill': billcomSchemaEntry('documents.listForBill'),
	'documents.uploadForBill': billcomSchemaEntry('documents.uploadForBill'),
	'employees.archive': billcomSchemaEntry('employees.archive'),
	'employees.archiveMany': billcomSchemaEntry('employees.archiveMany'),
	'employees.create': billcomSchemaEntry('employees.create'),
	'employees.createMany': billcomSchemaEntry('employees.createMany'),
	'employees.get': billcomSchemaEntry('employees.get'),
	'employees.list': billcomSchemaEntry('employees.list'),
	'employees.restore': billcomSchemaEntry('employees.restore'),
	'employees.restoreMany': billcomSchemaEntry('employees.restoreMany'),
	'employees.update': billcomSchemaEntry('employees.update'),
	'employees.updateMany': billcomSchemaEntry('employees.updateMany'),
	'exchangeRates.get': billcomSchemaEntry('exchangeRates.get'),
	'exchangeRates.getMany': billcomSchemaEntry('exchangeRates.getMany'),
	'exports.getDownloadLink': billcomSchemaEntry('exports.getDownloadLink'),
	'exports.list': billcomSchemaEntry('exports.list'),
	'fundingAccounts.getPermissions': billcomSchemaEntry(
		'fundingAccounts.getPermissions',
	),
	'health.check': billcomSchemaEntry('health.check'),
	'invoices.archive': billcomSchemaEntry('invoices.archive'),
	'invoices.create': billcomSchemaEntry('invoices.create'),
	'invoices.createPaymentLink': billcomSchemaEntry(
		'invoices.createPaymentLink',
	),
	'invoices.get': billcomSchemaEntry('invoices.get'),
	'invoices.list': billcomSchemaEntry('invoices.list'),
	'invoices.recordPayment': billcomSchemaEntry('invoices.recordPayment'),
	'invoices.replace': billcomSchemaEntry('invoices.replace'),
	'invoices.restore': billcomSchemaEntry('invoices.restore'),
	'invoices.send': billcomSchemaEntry('invoices.send'),
	'invoices.update': billcomSchemaEntry('invoices.update'),
	'items.archive': billcomSchemaEntry('items.archive'),
	'items.archiveMany': billcomSchemaEntry('items.archiveMany'),
	'items.create': billcomSchemaEntry('items.create'),
	'items.createMany': billcomSchemaEntry('items.createMany'),
	'items.get': billcomSchemaEntry('items.get'),
	'items.list': billcomSchemaEntry('items.list'),
	'items.restore': billcomSchemaEntry('items.restore'),
	'items.restoreMany': billcomSchemaEntry('items.restoreMany'),
	'items.update': billcomSchemaEntry('items.update'),
	'items.updateMany': billcomSchemaEntry('items.updateMany'),
	'jobs.archive': billcomSchemaEntry('jobs.archive'),
	'jobs.archiveMany': billcomSchemaEntry('jobs.archiveMany'),
	'jobs.create': billcomSchemaEntry('jobs.create'),
	'jobs.createMany': billcomSchemaEntry('jobs.createMany'),
	'jobs.get': billcomSchemaEntry('jobs.get'),
	'jobs.list': billcomSchemaEntry('jobs.list'),
	'jobs.restore': billcomSchemaEntry('jobs.restore'),
	'jobs.restoreMany': billcomSchemaEntry('jobs.restoreMany'),
	'jobs.update': billcomSchemaEntry('jobs.update'),
	'jobs.updateMany': billcomSchemaEntry('jobs.updateMany'),
	'locations.archive': billcomSchemaEntry('locations.archive'),
	'locations.archiveMany': billcomSchemaEntry('locations.archiveMany'),
	'locations.create': billcomSchemaEntry('locations.create'),
	'locations.createMany': billcomSchemaEntry('locations.createMany'),
	'locations.get': billcomSchemaEntry('locations.get'),
	'locations.list': billcomSchemaEntry('locations.list'),
	'locations.restore': billcomSchemaEntry('locations.restore'),
	'locations.restoreMany': billcomSchemaEntry('locations.restoreMany'),
	'locations.update': billcomSchemaEntry('locations.update'),
	'locations.updateMany': billcomSchemaEntry('locations.updateMany'),
	'massPayments.create': billcomSchemaEntry('massPayments.create'),
	'massPayments.get': billcomSchemaEntry('massPayments.get'),
	'network.search': billcomSchemaEntry('network.search'),
	'networkConnections.accept': billcomSchemaEntry('networkConnections.accept'),
	'networkConnections.deleteCustomer': billcomSchemaEntry(
		'networkConnections.deleteCustomer',
	),
	'networkConnections.deleteVendor': billcomSchemaEntry(
		'networkConnections.deleteVendor',
	),
	'networkConnections.getCustomer': billcomSchemaEntry(
		'networkConnections.getCustomer',
	),
	'networkConnections.getVendor': billcomSchemaEntry(
		'networkConnections.getVendor',
	),
	'networkConnections.inviteCustomer': billcomSchemaEntry(
		'networkConnections.inviteCustomer',
	),
	'networkConnections.inviteVendor': billcomSchemaEntry(
		'networkConnections.inviteVendor',
	),
	'networkConnections.inviteVendorByEmail': billcomSchemaEntry(
		'networkConnections.inviteVendorByEmail',
	),
	'organizations.get': billcomSchemaEntry('organizations.get'),
	'organizations.getPricePlan': billcomSchemaEntry(
		'organizations.getPricePlan',
	),
	'organizations.listIndustries': billcomSchemaEntry(
		'organizations.listIndustries',
	),
	'organizations.update': billcomSchemaEntry('organizations.update'),
	'paymentTerms.create': billcomSchemaEntry('paymentTerms.create'),
	'paymentTerms.get': billcomSchemaEntry('paymentTerms.get'),
	'paymentTerms.list': billcomSchemaEntry('paymentTerms.list'),
	'paymentTerms.update': billcomSchemaEntry('paymentTerms.update'),
	'payments.cancel': billcomSchemaEntry('payments.cancel'),
	'payments.create': billcomSchemaEntry('payments.create'),
	'payments.createBulk': billcomSchemaEntry('payments.createBulk'),
	'payments.get': billcomSchemaEntry('payments.get'),
	'payments.getCheckImage': billcomSchemaEntry('payments.getCheckImage'),
	'payments.list': billcomSchemaEntry('payments.list'),
	'payments.listOptions': billcomSchemaEntry('payments.listOptions'),
	'payments.void': billcomSchemaEntry('payments.void'),
	'receivablePayments.charge': billcomSchemaEntry('receivablePayments.charge'),
	'receivablePayments.get': billcomSchemaEntry('receivablePayments.get'),
	'receivablePayments.list': billcomSchemaEntry('receivablePayments.list'),
	'recurringBills.archive': billcomSchemaEntry('recurringBills.archive'),
	'recurringBills.create': billcomSchemaEntry('recurringBills.create'),
	'recurringBills.get': billcomSchemaEntry('recurringBills.get'),
	'recurringBills.list': billcomSchemaEntry('recurringBills.list'),
	'recurringBills.replace': billcomSchemaEntry('recurringBills.replace'),
	'recurringBills.restore': billcomSchemaEntry('recurringBills.restore'),
	'recurringBills.update': billcomSchemaEntry('recurringBills.update'),
	'recurringInvoices.archive': billcomSchemaEntry('recurringInvoices.archive'),
	'recurringInvoices.create': billcomSchemaEntry('recurringInvoices.create'),
	'recurringInvoices.get': billcomSchemaEntry('recurringInvoices.get'),
	'recurringInvoices.list': billcomSchemaEntry('recurringInvoices.list'),
	'recurringInvoices.replace': billcomSchemaEntry('recurringInvoices.replace'),
	'recurringInvoices.restore': billcomSchemaEntry('recurringInvoices.restore'),
	'recurringInvoices.update': billcomSchemaEntry('recurringInvoices.update'),
	'riskVerifications.addPhone': billcomSchemaEntry(
		'riskVerifications.addPhone',
	),
	'riskVerifications.get': billcomSchemaEntry('riskVerifications.get'),
	'riskVerifications.getPhone': billcomSchemaEntry(
		'riskVerifications.getPhone',
	),
	'riskVerifications.initiate': billcomSchemaEntry(
		'riskVerifications.initiate',
	),
	'session.get': billcomSchemaEntry('session.get'),
	'session.listEnterpriseOrganizations': billcomSchemaEntry(
		'session.listEnterpriseOrganizations',
	),
	'session.listOrganizations': billcomSchemaEntry('session.listOrganizations'),
	'spend.budgetMembers.delete': billcomSchemaEntry(
		'spend.budgetMembers.delete',
	),
	'spend.budgetMembers.get': billcomSchemaEntry('spend.budgetMembers.get'),
	'spend.budgetMembers.list': billcomSchemaEntry('spend.budgetMembers.list'),
	'spend.budgetMembers.upsert': billcomSchemaEntry(
		'spend.budgetMembers.upsert',
	),
	'spend.budgetMembers.upsertMany': billcomSchemaEntry(
		'spend.budgetMembers.upsertMany',
	),
	'spend.budgets.create': billcomSchemaEntry('spend.budgets.create'),
	'spend.budgets.delete': billcomSchemaEntry('spend.budgets.delete'),
	'spend.budgets.get': billcomSchemaEntry('spend.budgets.get'),
	'spend.budgets.list': billcomSchemaEntry('spend.budgets.list'),
	'spend.budgets.update': billcomSchemaEntry('spend.budgets.update'),
	'spend.cardPayments.list': billcomSchemaEntry('spend.cardPayments.list'),
	'spend.cards.create': billcomSchemaEntry('spend.cards.create'),
	'spend.cards.delete': billcomSchemaEntry('spend.cards.delete'),
	'spend.cards.freeze': billcomSchemaEntry('spend.cards.freeze'),
	'spend.cards.get': billcomSchemaEntry('spend.cards.get'),
	'spend.cards.getPanToken': billcomSchemaEntry('spend.cards.getPanToken'),
	'spend.cards.list': billcomSchemaEntry('spend.cards.list'),
	'spend.cards.unfreeze': billcomSchemaEntry('spend.cards.unfreeze'),
	'spend.cards.update': billcomSchemaEntry('spend.cards.update'),
	'spend.creditInfo.get': billcomSchemaEntry('spend.creditInfo.get'),
	'spend.customFieldRules.create': billcomSchemaEntry(
		'spend.customFieldRules.create',
	),
	'spend.customFieldRules.delete': billcomSchemaEntry(
		'spend.customFieldRules.delete',
	),
	'spend.customFieldRules.get': billcomSchemaEntry(
		'spend.customFieldRules.get',
	),
	'spend.customFieldRules.list': billcomSchemaEntry(
		'spend.customFieldRules.list',
	),
	'spend.customFieldRules.update': billcomSchemaEntry(
		'spend.customFieldRules.update',
	),
	'spend.customFieldValues.create': billcomSchemaEntry(
		'spend.customFieldValues.create',
	),
	'spend.customFieldValues.deleteMany': billcomSchemaEntry(
		'spend.customFieldValues.deleteMany',
	),
	'spend.customFieldValues.get': billcomSchemaEntry(
		'spend.customFieldValues.get',
	),
	'spend.customFieldValues.list': billcomSchemaEntry(
		'spend.customFieldValues.list',
	),
	'spend.customFields.create': billcomSchemaEntry('spend.customFields.create'),
	'spend.customFields.delete': billcomSchemaEntry('spend.customFields.delete'),
	'spend.customFields.get': billcomSchemaEntry('spend.customFields.get'),
	'spend.customFields.list': billcomSchemaEntry('spend.customFields.list'),
	'spend.customFields.update': billcomSchemaEntry('spend.customFields.update'),
	'spend.reimbursements.addReceipt': billcomSchemaEntry(
		'spend.reimbursements.addReceipt',
	),
	'spend.reimbursements.approveOrDeny': billcomSchemaEntry(
		'spend.reimbursements.approveOrDeny',
	),
	'spend.reimbursements.create': billcomSchemaEntry(
		'spend.reimbursements.create',
	),
	'spend.reimbursements.createUploadUrl': billcomSchemaEntry(
		'spend.reimbursements.createUploadUrl',
	),
	'spend.reimbursements.delete': billcomSchemaEntry(
		'spend.reimbursements.delete',
	),
	'spend.reimbursements.deleteReceipt': billcomSchemaEntry(
		'spend.reimbursements.deleteReceipt',
	),
	'spend.reimbursements.get': billcomSchemaEntry('spend.reimbursements.get'),
	'spend.reimbursements.list': billcomSchemaEntry('spend.reimbursements.list'),
	'spend.reimbursements.update': billcomSchemaEntry(
		'spend.reimbursements.update',
	),
	'spend.transactions.addReceipt': billcomSchemaEntry(
		'spend.transactions.addReceipt',
	),
	'spend.transactions.answer3dsChallenge': billcomSchemaEntry(
		'spend.transactions.answer3dsChallenge',
	),
	'spend.transactions.createUploadUrl': billcomSchemaEntry(
		'spend.transactions.createUploadUrl',
	),
	'spend.transactions.deleteReceipt': billcomSchemaEntry(
		'spend.transactions.deleteReceipt',
	),
	'spend.transactions.get': billcomSchemaEntry('spend.transactions.get'),
	'spend.transactions.list': billcomSchemaEntry('spend.transactions.list'),
	'spend.transactions.listCustomFieldValues': billcomSchemaEntry(
		'spend.transactions.listCustomFieldValues',
	),
	'spend.transactions.listCustomFields': billcomSchemaEntry(
		'spend.transactions.listCustomFields',
	),
	'spend.transactions.update': billcomSchemaEntry('spend.transactions.update'),
	'spend.transactions.updateCustomFields': billcomSchemaEntry(
		'spend.transactions.updateCustomFields',
	),
	'spend.users.create': billcomSchemaEntry('spend.users.create'),
	'spend.users.delete': billcomSchemaEntry('spend.users.delete'),
	'spend.users.get': billcomSchemaEntry('spend.users.get'),
	'spend.users.getCurrent': billcomSchemaEntry('spend.users.getCurrent'),
	'spend.users.list': billcomSchemaEntry('spend.users.list'),
	'spend.users.update': billcomSchemaEntry('spend.users.update'),
	'userRoles.get': billcomSchemaEntry('userRoles.get'),
	'userRoles.list': billcomSchemaEntry('userRoles.list'),
	'users.archive': billcomSchemaEntry('users.archive'),
	'users.create': billcomSchemaEntry('users.create'),
	'users.get': billcomSchemaEntry('users.get'),
	'users.list': billcomSchemaEntry('users.list'),
	'users.restore': billcomSchemaEntry('users.restore'),
	'users.update': billcomSchemaEntry('users.update'),
	'vendorBankAccounts.create': billcomSchemaEntry('vendorBankAccounts.create'),
	'vendorBankAccounts.delete': billcomSchemaEntry('vendorBankAccounts.delete'),
	'vendorBankAccounts.get': billcomSchemaEntry('vendorBankAccounts.get'),
	'vendorCredits.archive': billcomSchemaEntry('vendorCredits.archive'),
	'vendorCredits.archiveMany': billcomSchemaEntry('vendorCredits.archiveMany'),
	'vendorCredits.create': billcomSchemaEntry('vendorCredits.create'),
	'vendorCredits.createMany': billcomSchemaEntry('vendorCredits.createMany'),
	'vendorCredits.get': billcomSchemaEntry('vendorCredits.get'),
	'vendorCredits.list': billcomSchemaEntry('vendorCredits.list'),
	'vendorCredits.replace': billcomSchemaEntry('vendorCredits.replace'),
	'vendorCredits.replaceMany': billcomSchemaEntry('vendorCredits.replaceMany'),
	'vendorCredits.update': billcomSchemaEntry('vendorCredits.update'),
	'vendorCredits.updateMany': billcomSchemaEntry('vendorCredits.updateMany'),
	'vendors.archive': billcomSchemaEntry('vendors.archive'),
	'vendors.create': billcomSchemaEntry('vendors.create'),
	'vendors.createMany': billcomSchemaEntry('vendors.createMany'),
	'vendors.get': billcomSchemaEntry('vendors.get'),
	'vendors.getAuditTrail': billcomSchemaEntry('vendors.getAuditTrail'),
	'vendors.getConfiguration': billcomSchemaEntry('vendors.getConfiguration'),
	'vendors.getInternationalPaymentsConfig': billcomSchemaEntry(
		'vendors.getInternationalPaymentsConfig',
	),
	'vendors.list': billcomSchemaEntry('vendors.list'),
	'vendors.restore': billcomSchemaEntry('vendors.restore'),
	'vendors.update': billcomSchemaEntry('vendors.update'),
	'webhookEvents.list': billcomSchemaEntry('webhookEvents.list'),
	'webhookEvents.listTypes': billcomSchemaEntry('webhookEvents.listTypes'),
	'webhookEvents.resend': billcomSchemaEntry('webhookEvents.resend'),
	'webhookSubscriptions.create': billcomSchemaEntry(
		'webhookSubscriptions.create',
	),
	'webhookSubscriptions.delete': billcomSchemaEntry(
		'webhookSubscriptions.delete',
	),
	'webhookSubscriptions.get': billcomSchemaEntry('webhookSubscriptions.get'),
	'webhookSubscriptions.list': billcomSchemaEntry('webhookSubscriptions.list'),
	'webhookSubscriptions.replace': billcomSchemaEntry(
		'webhookSubscriptions.replace',
	),
	'webhookSubscriptions.rotateSecurityKey': billcomSchemaEntry(
		'webhookSubscriptions.rotateSecurityKey',
	),
	'webhookSubscriptions.sendTest': billcomSchemaEntry(
		'webhookSubscriptions.sendTest',
	),
	'webhookSubscriptions.update': billcomSchemaEntry(
		'webhookSubscriptions.update',
	),
} satisfies RequiredPluginEndpointSchemas<typeof billcomEndpointsNested>;

export const billcomEndpointMeta = {
	'accountingClasses.archive': {
		riskLevel: 'write',
		description:
			'Archive an existing accounting class. In the response, the `archived` field is set as `true`.',
	},
	'accountingClasses.archiveMany': {
		riskLevel: 'write',
		description:
			'Archive multiple accounting classes with one API request. In the response, the `archived` field for each object is set as `true`.',
	},
	'accountingClasses.create': {
		riskLevel: 'write',
		description: 'Create a new accounting class.',
	},
	'accountingClasses.createMany': {
		riskLevel: 'write',
		description:
			'Create multiple accounting classes with one API request. You can create up to 50 accounting classes with one `POST /v3/classifications/accounting-classes/bulk` request.',
	},
	'accountingClasses.get': {
		riskLevel: 'read',
		description: 'Get details about an existing accounting class.',
	},
	'accountingClasses.list': {
		riskLevel: 'read',
		description:
			'Get a list of accounting class objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'accountingClasses.restore': {
		riskLevel: 'write',
		description:
			'Restore an archived accounting class. In the response, the `archived` field is set as `false`.',
	},
	'accountingClasses.restoreMany': {
		riskLevel: 'write',
		description:
			'Restore multiple accounting classes with one API request. In the response, the `archived` field for each object is set as `false`.',
	},
	'accountingClasses.update': {
		riskLevel: 'write',
		description: 'Update details about an existing accounting class.',
	},
	'accountingClasses.updateMany': {
		riskLevel: 'write',
		description:
			'Update details about multiple accounting classes with one API request.',
	},
	'apCards.list': {
		riskLevel: 'read',
		description:
			'Get a list of AP Card objects. With the AP Card, you can earn rewards simply by paying your bills. The AP Card is a payment method that enables you to send fast payments with no transaction fees or annual fees. You can use the AP Card with any vendor who accepts virtual card payments. See AP Card Frequently Asked Questions (FAQs) in the BILL Help to learn more about AP Card.',
	},
	'attachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the existing attachment. A deleted attachment cannot be restored. The deleted attachment is not available in the list of attachments.',
	},
	'attachments.get': {
		riskLevel: 'read',
		description:
			"Get details about an attachment. From the response, use `downloadLink` in a GET request to download the attachment. ``` curl '{downloadLink}' --header 'sessionId: {session_id}' --output {attachment_name} ```",
	},
	'attachments.listForCustomer': {
		riskLevel: 'read',
		description:
			"Get a list of attachments associated with a customer. From the response, use `downloadLink` in a GET request to download the attachment. ``` curl '{downloadLink}' --header 'sessionId: {session_id}' --output {attachment_name} ```",
	},
	'attachments.listForInvoice': {
		riskLevel: 'read',
		description:
			"Get a list of attachments associated with an invoice. From the response, use `downloadLink` in a GET request to download the attachment. ``` curl '{downloadLink}' --header 'sessionId: {session_id}' --output {attachment_name} ```",
	},
	'attachments.listForVendor': {
		riskLevel: 'read',
		description:
			"Get a list of attachments associated with a vendor. From the response, use `downloadLink` in a GET request to download the attachment. ``` curl '{downloadLink}' --header 'sessionId: {session_id}' --output {attachment_name} ```",
	},
	'attachments.uploadForCustomer': {
		riskLevel: 'write',
		description:
			'Upload an attachment for an existing customer. The file size limit is 6 MB. **Note**: When you upload an attachment, it takes a few minutes for BILL to complete the upload process. See Documents and attachments in the Guides section for more information, sample requests, and responses.',
	},
	'attachments.uploadForInvoice': {
		riskLevel: 'write',
		description:
			'Upload an attachment for an existing invoice. The file size limit is 6 MB. **Note**: When you upload an attachment, it takes a few minutes for BILL to complete the upload process. See Documents and attachments in the Guides section for more information, sample requests, and responses.',
	},
	'attachments.uploadForVendor': {
		riskLevel: 'write',
		description:
			'Upload an attachment for an existing vendor. The file size limit is 6 MB. **Note**: When you upload an attachment, it takes a few minutes for BILL to complete the upload process. See Documents and attachments in the Guides section for more information, sample requests, and responses.',
	},
	'bankAccountUsers.archive': {
		riskLevel: 'destructive',
		description:
			'Archive an existing bank account user. In the response, the `archived` field is set as `true` and the bank account user `verificationStatus` is set as `UNVERIFIED`.',
	},
	'bankAccountUsers.list': {
		riskLevel: 'read',
		description:
			'Get a list of bank account user objects. In the response, if the bank account user `verificationStatus` is set as `NOMINATED`, user verification must be completed before the user can pay with the specified bank account. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page.',
	},
	'bankAccountUsers.nominate': {
		riskLevel: 'destructive',
		description:
			'Nominate a bank account user. When you nominate a user, BILL performs a set of operations. * The bank account user `verificationStatus` is set as `NOMINATED`. * BILL sends the user an email asking them to sign in to the BILL web app and complete identity verification. See Verify your identity in the Guides section for test verification information you can enter in the sandbox environment. After user identity verification is successful, the bank account user `verificationStatus` is set as `VERIFIED` and the user can pay with the specified bank account. **Note**: The bank account `status` must be set as `VERIFIED` before you can nominate bank account users.',
	},
	'bankAccounts.archive': {
		riskLevel: 'destructive',
		description:
			'Archive an existing bank account. In the response, the `archived` field is set as `true`. Archiving a bank account at BILL has a set of requirements. * **Bank account status**: The bank account `status` must be set as `VERIFIED`. You can verify the bank account with `POST /v3/funding-accounts/banks/{bankAccountId}/verify`. * **Bank account user status**: The bank account user `verificationStatus` must be set as `VERIFIED`. To begin the verification process, nominate a bank account user with `POST /v3/funding-accounts/banks/users`. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'bankAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a new bank account. The currently signed-in user must have the `ADMINISTRATOR` user role in the BILL organization to perform this operation. BILL sends an email notification for informing you about changes to your funding accounts. When you create a bank account, BILL sends a test ACH payment to confirm whether the account details are accurate. In the response, three fields are set to their default values. * The bank account `status` is set as `PENDING`. You can verify the bank account with `POST /v3/funding-accounts/banks/{bankAccountId}/verify`. * The `payables` and `receivables` values are set as `false`. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'bankAccounts.get': {
		riskLevel: 'read',
		description:
			'Get details about an existing bank account. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'bankAccounts.list': {
		riskLevel: 'read',
		description:
			'Get a list of bank account objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'bankAccounts.update': {
		riskLevel: 'destructive',
		description:
			'Update details about an existing bank account. This operation follows a set of rules. * **Bank account `status` requirement**: The bank account `status` must be set as `VERIFIED` before you can update any details about the bank account. You can verify the bank account with `POST /v3/funding-accounts/banks/{bankAccountId}/verify`. * **Update field restrictions**: You cannot update the `routingNumber`, `accountNumber`, and account `type` values for a bank account. If you want to update any of these values, create a new bank account with `POST /v3/funding-accounts/banks`. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'bankAccounts.verify': {
		riskLevel: 'destructive',
		description:
			'Verify an existing bank account. When you create a bank account, BILL sends a test ACH payment to the bank account to confirm whether the account details are accurate. Enter the test amount as the `depositAmount` value in your `POST /v3/funding-accounts/banks/{bankAccountId}/verify` request. **Note**: Bank account verification is required in the production environment before the account can be used for other BILL operations. In the sandbox environment, set `depositAmount` as `0.50` to complete bank account verification. The bank account `status` is set as `VERIFIED` when BILL is able to verify the `depositAmount` value. BILL sends an email notification for confirming a test transaction.',
	},
	'billApprovalPolicies.create': {
		riskLevel: 'write',
		description:
			'Create a new bill approval policy. In your request, set `rules` and `approvers` in the specified format. For example, to create a bill approval policy for all bills greater than or equal to `$1000`, set `rules` for `BILL_AMOUNT`. ``` { "policyName": "Approval policy for bills >= $1000", "rules": [ { "key": "BILL_AMOUNT", "op": "gte", "values": [ "1000" ] } ], "approvers": [ "{approver_user_id}" ] } ```',
	},
	'billApprovalPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing bill approval policy. A deleted approval policy cannot be restored. The deleted policy is not available in the list of approval policies.',
	},
	'billApprovalPolicies.list': {
		riskLevel: 'read',
		description: 'Get a list of bill approval policy objects.',
	},
	'billApprovalPolicies.update': {
		riskLevel: 'destructive',
		description: 'Update an existing bill approval policy.',
	},
	'billApprovals.approveOrDeny': {
		riskLevel: 'destructive',
		description:
			'Approve or deny a bill. Approved bills can be paid. In the request, create an array of objects, where each object represents a single bill along with its approval or denial status.',
	},
	'billApprovals.listPending': {
		riskLevel: 'read',
		description:
			'Get a list of bills that are pending approval by a user. In the response, you get the list of bills that are pending approval for the currently signed-in user.',
	},
	'billingStatements.get': {
		riskLevel: 'read',
		description:
			"Get details about a billing statement for the organization. BILL generates a monthly billing invoice statement for all the billing activities in the organization. From the response, use `downloadLink` in a GET request to download a billing statement. ``` curl '{downloadLink}' --header 'sessionId: {session_id}' --output {statement_name} ```",
	},
	'billingStatements.list': {
		riskLevel: 'read',
		description:
			'Get a list of billing statements for the organization. BILL generates a monthly billing invoice statement for all the billing activities in the organization. In the request, set `invoiceDateFrom` and `invoiceDateTo` to get the billing invoice statements for the specified date range. You can set `max` and `page` in the request only when both `invoiceDateFrom` and `invoiceDateTo` are not set. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'bills.archive': {
		riskLevel: 'write',
		description:
			'Archive an existing bill. In the response, the `archived` field is set as `true`. You can restore an archived bill with `POST /v3/bills/{billId}/restore`. There is no change when you archive an archived bill.',
	},
	'bills.create': {
		riskLevel: 'write',
		description:
			'Create a new bill. See Bills in the Guides section for more information, sample requests, and responses.',
	},
	'bills.createMany': {
		riskLevel: 'write',
		description:
			'Create multiple bills with one API request. You can create up to 100 bills with one `POST /v3/bills/bulk` request. Bulk bill creation at BILL follow a set of rules. * **Successful response**: In your bulk bill creation request, all your bills must be successfully created for a successful response. If any bill creation is not successful, the entire request fails and none of the bills in the request are created. * **You can create bills for multiple vendors**: You can create bills for one vendor or for multiple vendors with one `POST /v3/bills/bulk` request. See Bills in the Guides section for more information, sample requests, and responses.',
	},
	'bills.get': {
		riskLevel: 'read',
		description: 'Get details about an existing bill.',
	},
	'bills.list': {
		riskLevel: 'read',
		description:
			'Get a list of bill objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'bills.recordPayment': {
		riskLevel: 'destructive',
		description:
			'Record an offline AP payment made to a vendor. An offline payment is a payment made outside the BILL system. BILL simply applies the recorded payment amount to one or more bills for the vendor. BILL does not process the payment or transfer funds to the vendor when you record an AP payment with this endpoint. Use `POST /v3/payments` to create a payment with the BILL system. When you pay with `POST /v3/payments`, BILL processes the payment and transfers funds from your BILL organization funding account to the vendor.',
	},
	'bills.replace': {
		riskLevel: 'write',
		description:
			'Update the number of line items in a bill. You can also update other bill details. You can use the PUT operation to add, remove, or replace the number of line items in a bill. A set of rules apply with the PUT operation. * When you add a new line item, a new line item `id` is generated in the bill. * When you omit an existing line item `id`, the line item is removed from the bill.',
	},
	'bills.restore': {
		riskLevel: 'write',
		description:
			'Restore an archived bill. In the response, the `archived` field is set as `false`. You can perform any valid BILL operation on restored bills. There is no change when you restore a restored bill.',
	},
	'bills.update': {
		riskLevel: 'write',
		description:
			'Update details about a bill line item. You can also update other bill details. You can use the PATCH operation to modify line item details, such as `amount` and `description`. The bill line item `id` does not change with a PATCH operation.',
	},
	'cardAccountUsers.list': {
		riskLevel: 'read',
		description:
			'Get a list of card account user objects. In the response, if the card account user `verificationStatus` is set as `NOMINATED`, user verification must be completed before the user can pay with the specified card account. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page.',
	},
	'cardAccounts.get': {
		riskLevel: 'read',
		description: 'Get details about an existing card account.',
	},
	'cardAccounts.list': {
		riskLevel: 'read',
		description: 'Get a list of card account objects.',
	},
	'cardAccounts.listFundingPurposes': {
		riskLevel: 'read',
		description:
			'Get a list of card funding purpose values based on the vendor and card brand. When you create a payment (`POST /v3/payments` or `POST /v3/payments/bulk`) with a `CARD_ACCOUNT` funding account `type`, BILL requires a vendor industry value for compliance. When BILL cannot identify the vendor industry, the `cardFundingPurpose` field must be set in your payment request. Use this endpoint to get the list of card funding purpose values you can set. If you get an empty 200 response, BILL has information about the vendor industry and setting the `cardFundingPurpose` field is not required in your payment request.',
	},
	'chartOfAccounts.archive': {
		riskLevel: 'write',
		description:
			'Archive an existing chart of accounts. In the response, the `archived` field is set as `true`.',
	},
	'chartOfAccounts.archiveMany': {
		riskLevel: 'write',
		description:
			'Archive multiple chart of accounts with one API request. In the response, the `archived` field for each object is set as `true`.',
	},
	'chartOfAccounts.create': {
		riskLevel: 'write',
		description: 'Create a new chart of accounts.',
	},
	'chartOfAccounts.createMany': {
		riskLevel: 'write',
		description:
			'Create multiple chart of accounts with one API request. You can create up to 50 chart of accounts with one `POST /v3/classifications/chart-of-accounts/bulk` request.',
	},
	'chartOfAccounts.get': {
		riskLevel: 'read',
		description: 'Get details about an existing chart of accounts.',
	},
	'chartOfAccounts.list': {
		riskLevel: 'read',
		description:
			'Get a list of chart of accounts objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'chartOfAccounts.restore': {
		riskLevel: 'write',
		description:
			'Restore an archived chart of accounts. In the response, the `archived` field is set as `false`.',
	},
	'chartOfAccounts.restoreMany': {
		riskLevel: 'write',
		description:
			'Restore multiple chart of accounts with one API request. In the response, the `archived` field for each object is set as `false`.',
	},
	'chartOfAccounts.update': {
		riskLevel: 'write',
		description: 'Update details about an existing chart of accounts.',
	},
	'chartOfAccounts.updateMany': {
		riskLevel: 'write',
		description:
			'Update details about multiple chart of accounts with one API request.',
	},
	'creditMemos.archive': {
		riskLevel: 'write',
		description:
			'Archive an existing credit memo. In the response, the `archived` field is set as `true`. You can restore an archived credit memo with `POST /v3/credit-memos/{creditMemoId}/restore`. There is no change when you archive an archived credit memo.',
	},
	'creditMemos.archiveMany': {
		riskLevel: 'write',
		description:
			'Archive multiple credit memos with one API request. In the response, the `archived` field for each object is set as `true`.',
	},
	'creditMemos.create': {
		riskLevel: 'write',
		description:
			'Create a new credit memo. With a credit memo, you can adjust the invoice amount owed by a customer. See Credit memos in the Guides section for more information, sample requests, and responses.',
	},
	'creditMemos.createMany': {
		riskLevel: 'write',
		description:
			'Create multiple credit memos with one API request. You can create up to 50 credit memos with one `POST /v3/credit-memos/bulk` request.',
	},
	'creditMemos.get': {
		riskLevel: 'read',
		description: 'Get details about an existing credit memo.',
	},
	'creditMemos.list': {
		riskLevel: 'read',
		description:
			'Get a list of credit memo objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'creditMemos.replace': {
		riskLevel: 'write',
		description:
			'Update the number of line items in a credit memo. You can also update other credit memo details. You can use the PUT operation to add, remove, or replace the number of line items in a credit memo. A set of rules apply with the PUT operation. * When you add a new line item, a new line item `id` is generated in the credit memo. * When you omit an existing line item `id`, the line item is removed from the credit memo.',
	},
	'creditMemos.replaceMany': {
		riskLevel: 'write',
		description:
			'Update the number of line items in multiple credit memos with one API request. You can also update other details for each credit memo. You can use the PUT operation to add, remove, or replace the number of line items in a credit memo. A set of rules apply with the PUT operation. * When you add a new line item, a new line item `id` is generated in the credit memo. * When you omit an existing line item `id`, the line item is removed from the credit memo.',
	},
	'creditMemos.restore': {
		riskLevel: 'write',
		description:
			'Restore an archived credit memo. In the response, the `archived` field is set as `false`. You can perform any valid BILL operation on restored credit memos. There is no change when you restore a restored credit memo.',
	},
	'creditMemos.restoreMany': {
		riskLevel: 'write',
		description:
			'Restore multiple credit memos with one API request. In the response, the `archived` field for each object is set as `false`.',
	},
	'creditMemos.update': {
		riskLevel: 'write',
		description:
			'Update details about a credit memo line item. You can also update other credit memo line item details. You can use the PATCH operation to modify line item details, such as `amount`, `quantity`, and `description`. The credit memo line item `id` does not change with a PATCH operation.',
	},
	'creditMemos.updateMany': {
		riskLevel: 'write',
		description:
			'Update details about line items in multiple credit memos with one API request. You can also update other credit memo details. You can use the PATCH operation to modify line item details, such as `amount`, `quantity`, and `description`. The credit memo line item `id` does not change with a PATCH operation.',
	},
	'customerBankAccounts.archive': {
		riskLevel: 'destructive',
		description:
			'Archive an existing customer bank account. In the response, the `archived` field is set as `true`. An archived customer bank account cannot be restored. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'customerBankAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a new customer bank account. When you add customer bank account information, you can charge the customer for invoices. Creating a customer bank account follows a set of rules. * **Customer billing address**: The customer `billingAddress` information is required before you can create a customer bank account. * **Customer bank account verification**: If the customer bank account requires verification, BILL requires up to 2 business days to complete a one-time verification of the bank account. **Note**: When you add a customer bank account in the production environment, BILL validates the customer routing number before you can charge the customer. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'customerBankAccounts.get': {
		riskLevel: 'read',
		description:
			'Get details about an existing customer bank account. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'customerBankAccounts.list': {
		riskLevel: 'read',
		description:
			'Get a list of customer bank account objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'customerBankAccounts.update': {
		riskLevel: 'destructive',
		description:
			'Update details about an existing customer bank account. You can update only the `nickname` and `ownerType` fields for a customer bank account. If you want to update any of the other fields, create a new customer bank account with `POST /v3/customers/{customerId}/bank-accounts`. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'customerContacts.archive': {
		riskLevel: 'write',
		description:
			'Archive an existing customer contact. In the response, the `archived` field is set as `true`. You can restore an archived customer with `POST /v3/customers/{customerId}/contacts/{contactId}/restore`. There is no change when you archive an archived customer contact.',
	},
	'customerContacts.create': {
		riskLevel: 'write',
		description:
			'Create a new customer contact. When you create a customer contact, BILL enables the customer to sign in to the BILL web app with the `email` value and a random password. The signed-in customer can view invoices, make payments, and manage their account.',
	},
	'customerContacts.get': {
		riskLevel: 'read',
		description: 'Get details about an existing customer contact.',
	},
	'customerContacts.list': {
		riskLevel: 'read',
		description:
			'Get a list of customer contact objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'customerContacts.restore': {
		riskLevel: 'write',
		description:
			'Restore an archived customer contact. In the response, the `archived` field is set as `false`. You can perform any valid BILL operation on restored customer contacts. There is no change when you restore a restored customer contact.',
	},
	'customerContacts.update': {
		riskLevel: 'write',
		description: 'Update details about an existing customer contact.',
	},
	'customers.archive': {
		riskLevel: 'write',
		description:
			'Archive an existing customer. In the response, the `archived` field is set as `true`. You can restore an archived customer with `POST /v3/customers/{customerId}/restore`. There is no change when you archive an archived customer.',
	},
	'customers.authorizeCharge': {
		riskLevel: 'destructive',
		description:
			'Authorize your organization to charge a customer for invoices. By default, your organization is not authorized to charge a customer. The customer `authorizedToCharge` field must be set as `true` for you to charge the customer for invoices.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'Create a new customer. See Customers in the Guides section for more information, sample requests, and responses.',
	},
	'customers.get': {
		riskLevel: 'read',
		description: 'Get details about an existing customer.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'Get a list of customer objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'customers.restore': {
		riskLevel: 'write',
		description:
			'Restore an archived customer. In the response, the `archived` field is set as `false`. You can perform any valid BILL operation on restored customers. There is no change when you restore a restored customer.',
	},
	'customers.update': {
		riskLevel: 'write',
		description: 'Update details about an existing customer.',
	},
	'departments.archive': {
		riskLevel: 'write',
		description:
			'Archive an existing department. In the response, the `archived` field is set as `true`.',
	},
	'departments.archiveMany': {
		riskLevel: 'write',
		description:
			'Archive multiple departments with one API request. In the response, the `archived` field is set as `true`.',
	},
	'departments.create': {
		riskLevel: 'write',
		description: 'Create a new department.',
	},
	'departments.createMany': {
		riskLevel: 'write',
		description:
			'Create multiple departments with one API request. You can create up to 50 departments with one `POST /v3/classifications/departments/bulk` request.',
	},
	'departments.get': {
		riskLevel: 'read',
		description: 'Get details about an existing department.',
	},
	'departments.list': {
		riskLevel: 'read',
		description:
			'Get a list of department objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'departments.restore': {
		riskLevel: 'write',
		description:
			'Restore an archived department. In the response, the `archived` field is set as `false`.',
	},
	'departments.restoreMany': {
		riskLevel: 'write',
		description:
			'Restore multiple departments with one API request. In the response, the `archived` field is set as `false`.',
	},
	'departments.update': {
		riskLevel: 'write',
		description: 'Update details about an existing department.',
	},
	'departments.updateMany': {
		riskLevel: 'write',
		description: 'Update multiple departments with one API request.',
	},
	'documents.get': {
		riskLevel: 'read',
		description:
			"Get details about a document associated with a bill. From the response, use `downloadLink` in a GET request to download the document. ``` curl '{downloadLink}' --header 'sessionId: {session_id}' --output {document_name} ```",
	},
	'documents.getUploadStatus': {
		riskLevel: 'read',
		description:
			'Get status of a document upload. Use this endpoint to identify when a document upload is complete. * BILL generates an `uploadId` for the document when the upload is in progress (`IN_PROGRESS`). The value begins with `0du`. * BILL generates a `documentId` for the document when the upload is complete (`UPLOADED`). The value begins with `00h`.',
	},
	'documents.listForBill': {
		riskLevel: 'read',
		description:
			"Get a list of documents associated with a bill. From the response, use `downloadLink` in a GET request to download the document. ``` curl '{downloadLink}' --header 'sessionId: {session_id}' --output {document_name} ```",
	},
	'documents.uploadForBill': {
		riskLevel: 'write',
		description:
			'Upload a document for an existing bill. The file size limit is 6 MB. When you upload a bill document, the uploaded document is available on the bill details page in the BILL web app. In the response, the `name`, `createdTime`, and `downloadLink` is available when the upload is complete. When you upload a document, it takes a few minutes for BILL to complete the upload process. * **Upload in-progress**: A temporary BILL-generated ID is available for the document when the upload is in progress. The value begins with `0du`. You can get the document upload status with `GET /v3/documents/upload-status`.',
	},
	'employees.archive': {
		riskLevel: 'write',
		description:
			'Archive an existing employee. In the response, the `archived` field is set as `true`.',
	},
	'employees.archiveMany': {
		riskLevel: 'write',
		description:
			'Archive multiple employees with one API request. In the response, the `archived` field for each object is set as `true`.',
	},
	'employees.create': {
		riskLevel: 'write',
		description: 'Create a new employee.',
	},
	'employees.createMany': {
		riskLevel: 'write',
		description:
			'Create multiple employees with one API request. You can create up to 50 employees with one `POST /v3/classifications/employees/bulk` request.',
	},
	'employees.get': {
		riskLevel: 'read',
		description: 'Get details about an existing employee.',
	},
	'employees.list': {
		riskLevel: 'read',
		description:
			'Get a list of employee objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'employees.restore': {
		riskLevel: 'write',
		description:
			'Restore an archived employee. In the response, the `archived` field is set as `false`.',
	},
	'employees.restoreMany': {
		riskLevel: 'write',
		description:
			'Restore multiple employees with one API request. In the response, the `archived` field for each object is set as `false`.',
	},
	'employees.update': {
		riskLevel: 'write',
		description: 'Update details about an existing employee.',
	},
	'employees.updateMany': {
		riskLevel: 'write',
		description:
			'Update details about multiple employees with one API request.',
	},
	'exchangeRates.get': {
		riskLevel: 'read',
		description:
			'Get the current BILL exchange rate and exchange rate batch ID for paying an international vendor. When the vendor bill currency is not `USD`, the exchange rate batch ID is required for creating a payment with `POST /v3/payments` or `POST /v3/payments/bulk`. BILL maintains all `exchangeRate` values in a batch. When a batch expires, a new batch ID is generated and all `exchangeRate` values are updated in the new batch. Use this endpoint to get the current exchange rate and batch ID based on the payment amount and vendor bill currency. In production, a BILL batch is valid for a maximum of 20 minutes. response provides the timestamp when the current batch will expire.',
	},
	'exchangeRates.getMany': {
		riskLevel: 'read',
		description:
			'Get the current BILL exchange rate and exchange rate batch ID for multiple international vendors with one API request. When the vendor bill currency is not `USD`, the exchange rate batch ID is required for creating a payment with `POST /v3/payments` or `POST /v3/payments/bulk`. BILL maintains all `exchangeRate` values in a batch. When a batch expires, a new batch ID is generated and all `exchangeRate` values are updated in the new batch. Use this endpoint to get the current exchange rate and batch ID based on the payment amount and vendor bill currency. In production, a BILL batch is valid for a maximum of 20 minutes. response provides the timestamp when the current batch will expire.',
	},
	'exports.getDownloadLink': {
		riskLevel: 'destructive',
		description:
			"Get the download URL for an exported record file. From the response, use `downloadLink` in a GET request to download the file. ``` curl '{downloadLink}' --output {file_name} ``` See Export BILL records in the Guides section for more information, sample requests, and responses. The download link opens the export for anyone who has it, so the call needs approval.",
	},
	'exports.list': {
		riskLevel: 'read',
		description:
			'Get a list of exported BILL records available for you to download. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. From the response, use `exportId` to get the download URL for an exported record file with `GET /v3/exports/{exportId}/download-link`. You can export records, such as vendors, customers, bills, and invoices. In addition, you can export AP payments and AR payments. The **Import and export** section in the BILL web app (**Settings > Import & export > Custom File Integration**) provides the complete list of entities that you can export.',
	},
	'fundingAccounts.getPermissions': {
		riskLevel: 'read',
		description:
			'Get the funding account permissions available for the current organization and current organization user.',
	},
	'health.check': {
		riskLevel: 'read',
		description: 'Returns application health status.',
	},
	'invoices.archive': {
		riskLevel: 'write',
		description:
			'Archive an existing invoice. In the response, the `archived` field is set as `true`. You can restore an archived invoice with `POST /v3/invoices/{invoiceId}/restore`. There is no change when you archive an archived invoice.',
	},
	'invoices.create': {
		riskLevel: 'destructive',
		description:
			'Create a new invoice. See Invoices in the Guides section for more information, sample requests, and responses.',
	},
	'invoices.createPaymentLink': {
		riskLevel: 'write',
		description:
			'Get an invoice payment link. In the response, BILL sends you a payment link based on the provided invoice and customer information. You can send the invoice payment link to your customer for getting paid by the customer. With this link, the customer can complete the invoice payment without the need to set up a BILL account. When a customer payment is made with the invoice payment link, BILL sends a payment receipt to the provided email address. **Note**: You get valid invoice payment links only for customers that are NOT connected with your organization in the BILL network. See Invoices in the Guides section for more information, sample requests, and responses.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description: 'Get details about an existing invoice.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'Get a list of invoice objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'invoices.recordPayment': {
		riskLevel: 'destructive',
		description:
			'Record an offline AR payment received from a customer. An offline payment is a payment that you receive outside the BILL system. BILL simply applies the recorded payment amount to one or more invoices for the customer. Any recorded unapplied amount is an overpayment and is available as a customer credit in the BILL system. See Recording an AR payment in the Guides section for more information, sample requests, and responses.',
	},
	'invoices.replace': {
		riskLevel: 'destructive',
		description:
			'Update the number of line items in an invoice. You can also update other invoice details. You can use the PUT operation to add, remove, or replace the number of line items in an invoice. A set of rules apply with the PUT operation. * When you add a new line item, a new line item `id` is generated in the invoice. * When you omit an existing line item `id`, the line item is removed from the invoice.',
	},
	'invoices.restore': {
		riskLevel: 'write',
		description:
			'Restore an archived invoice. In the response, the `archived` field is set as `false`. You can perform any valid BILL operation on restored invoices. There is no change when you restore a restored invoice.',
	},
	'invoices.send': {
		riskLevel: 'destructive',
		description:
			'Send an invoice to a customer email address. You can send the invoice to multiple email addresses. See Invoices in the Guides section for more information, sample requests, and responses.',
	},
	'invoices.update': {
		riskLevel: 'destructive',
		description:
			'Update details about an invoice line item. You can also update other invoice details. You can use the PATCH operation to modify line item details, such as `amount`, `quantity`, and `description`. The invoice line item `id` does not change with a PATCH operation.',
	},
	'items.archive': {
		riskLevel: 'write',
		description:
			'Archive an existing item. In the response, the `archived` field is set as `true`.',
	},
	'items.archiveMany': {
		riskLevel: 'write',
		description:
			'Archive multiple items with one API request. In the response, the `archived` field for each object is set as `true`.',
	},
	'items.create': {
		riskLevel: 'write',
		description:
			'Create an item: a product or service that bill and invoice line items can name.',
	},
	'items.createMany': {
		riskLevel: 'write',
		description:
			'Create multiple items with one API request. You can create up to 50 items with one `POST /v3/classifications/items/bulk` request.',
	},
	'items.get': {
		riskLevel: 'read',
		description: 'Get details about an existing item.',
	},
	'items.list': {
		riskLevel: 'read',
		description:
			'Get a list of item objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'items.restore': {
		riskLevel: 'write',
		description:
			'Restore an archived item. In the response, the `archived` field is set as `false`.',
	},
	'items.restoreMany': {
		riskLevel: 'write',
		description:
			'Restore multiple items with one API request. In the response, the `archived` field for each object is set as `false`.',
	},
	'items.update': {
		riskLevel: 'write',
		description: 'Update details about an existing item.',
	},
	'items.updateMany': {
		riskLevel: 'write',
		description: 'Update details about multiple items with one API request.',
	},
	'jobs.archive': {
		riskLevel: 'write',
		description:
			'Archive an existing job. In the response, the `archived` field is set as `true`.',
	},
	'jobs.archiveMany': {
		riskLevel: 'write',
		description:
			'Archive multiple jobs with one API request. In the response, the `archived` field for each object is set as `true`.',
	},
	'jobs.create': {
		riskLevel: 'write',
		description:
			'Create a job: a customer project that bill and invoice line items can be assigned to.',
	},
	'jobs.createMany': {
		riskLevel: 'write',
		description:
			'Create multiple jobs with one API request. You can create up to 50 jobs with one `POST /v3/classifications/jobs/bulk` request.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Get details about an existing job.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description:
			'Get a list of job objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'jobs.restore': {
		riskLevel: 'write',
		description:
			'Restore an archived job. In the response, the `archived` field is set as `false`.',
	},
	'jobs.restoreMany': {
		riskLevel: 'write',
		description:
			'Restore multiple jobs with one API request. In the response, the `archived` field for each object is set as `false`.',
	},
	'jobs.update': {
		riskLevel: 'write',
		description: 'Update details about an existing job.',
	},
	'jobs.updateMany': {
		riskLevel: 'write',
		description: 'Update details about multiple jobs with one API request.',
	},
	'locations.archive': {
		riskLevel: 'write',
		description:
			'Archive an existing location. In the response, the `archived` field is set as `true`.',
	},
	'locations.archiveMany': {
		riskLevel: 'write',
		description:
			'Archive multiple locations with one API request. In the response, the `archived` field for each object is set as `true`.',
	},
	'locations.create': {
		riskLevel: 'write',
		description: 'Create a new location.',
	},
	'locations.createMany': {
		riskLevel: 'write',
		description:
			'Create multiple locations with one API request. You can create up to 50 locations with one `POST /v3/classifications/locations/bulk` request.',
	},
	'locations.get': {
		riskLevel: 'read',
		description: 'Get details about an existing location.',
	},
	'locations.list': {
		riskLevel: 'read',
		description:
			'Get a list of location objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'locations.restore': {
		riskLevel: 'write',
		description:
			'Restore an archived location. In the response, the `archived` field is set as `false`.',
	},
	'locations.restoreMany': {
		riskLevel: 'write',
		description:
			'Restore multiple locations with one API request. In the response, the `archived` field for each object is set as `false`.',
	},
	'locations.update': {
		riskLevel: 'write',
		description: 'Update details about an existing location.',
	},
	'locations.updateMany': {
		riskLevel: 'write',
		description:
			'Update details about multiple locations with one API request.',
	},
	'massPayments.create': {
		riskLevel: 'destructive',
		description:
			'Create a mass payment request for up to 2000 bills. BILL processes each payment in the mass payment request asynchronously. In the response, a BILL-generated payment batch ID is available. You can track the current status of each payment in a mass payment batch with `GET /v3/payments/mass/{paymentBatchId}`. **Note**: Creating a mass payment requires an MFA-trusted API session. See MFA setup for information about the BILL MFA process.',
	},
	'massPayments.get': {
		riskLevel: 'read',
		description:
			'Get details about an existing mass payment batch. In the response, you get the status of each payment in the mass payment batch. Each payment is either `scheduled`, `completed`, or `failed`. In addition, you get the `count` for the total number of payments in the mass payments batch. **Note**: From the list of `completed` payments in the response, BILL begins processing payments based on the payment `processDate`.',
	},
	'network.search': {
		riskLevel: 'read',
		description:
			'Search for a customer, vendor, or verified national vendor organization. You can search in the BILL Network and verified national vendor (`RPPS`) network. When you search in the BILL Network, there are two `name` requirements for getting search results. * Your search term must have a minimum of three characters. * Your search term must be a complete word. You will not get search results when your search term is a partial word. When you search in the verified national vendor (`RPPS`) network, search results are based on both a complete and partial match on `name` and `zipOrPostalCode`. You can further filter your search by the billing statement `accountNumber` with the vendor.',
	},
	'networkConnections.accept': {
		riskLevel: 'destructive',
		description:
			'Accept a connection request sent by a vendor or customer. The organization receiving the connection request must have auto-connections disabled. If auto-connections are not disabled, BILL automatically connects the organizations in the BILL Network. When the invitation is accepted, BILL connects the two organizations in the BILL Network. See BILL Network in the Guides section for more information, sample requests, and responses.',
	},
	'networkConnections.deleteCustomer': {
		riskLevel: 'destructive',
		description:
			'Delete an existing Network connection with a customer organization. Delete customer connection follows a set of rules. * **No scheduled payments**: There should be no scheduled payments. All scheduled payments must be canceled before you can disconnect. * **No in-process payments**: There should be no in-progress payments. All in-progress payments must clear before you can disconnect. You can use this endpoint to cancel a pending connection request sent to a customer that has auto-connections disabled. You can send a new connection request after an existing connection or connection request is canceled.',
	},
	'networkConnections.deleteVendor': {
		riskLevel: 'destructive',
		description:
			'Delete an existing Network connection with a vendor organization. Delete vendor connection follows a set of rules. * **No scheduled payments**: There should be no scheduled payments. All scheduled payments must be canceled before you can disconnect. * **No in-process payments**: There should be no in-progress payments. All in-progress payments must clear before you can disconnect. You can use this endpoint to cancel a pending connection request sent to a vendor that has auto-connections disabled. You can send a new connection request after an existing connection or connection request is canceled.',
	},
	'networkConnections.getCustomer': {
		riskLevel: 'read',
		description:
			'Get the status of an existing connection request sent with `POST /v3/network/invitation/customer/{customerId}`. When you send a connection request to a customer organization that has auto-connections enabled, BILL automatically connects you with the organization. If the organization has auto-connections disabled, the connection request status changes when the customer accepts the request. **Note**: If the customer does not respond to the connection request for 60 days, the request expires. See BILL Network in the Guides section for more information, sample requests, and responses.',
	},
	'networkConnections.getVendor': {
		riskLevel: 'read',
		description:
			'Get the status of an existing connection request sent with `POST /v3/network/invitation/vendor/{vendorId}`. When you send a connection request to a vendor organization that has auto-connections enabled, BILL automatically connects you with the organization. If the organization has auto-connections disabled, the connection request status changes when the vendor accepts the request. **Note**: If the vendor does not respond to the connection request for 60 days, the request expires. See BILL Network in the Guides section for more information, sample requests, and responses.',
	},
	'networkConnections.inviteCustomer': {
		riskLevel: 'destructive',
		description:
			'Send a connection request to a customer organization in the BILL Network. BILL automatically connects the customer organization with the customer record in your BILL organization. If the customer organization has auto-connections disabled, BILL sends an invitation email to the customer email address. When the customer accepts the invitation, BILL connects the customer organization with the customer record in your BILL organization. If the customer does not respond, you can delete the connection request (with `DELETE /v3/network/invitation/customer/{customerId}`) before sending a new connection request.',
	},
	'networkConnections.inviteVendor': {
		riskLevel: 'destructive',
		description:
			'Send a connection request to a vendor organization in the BILL Network. BILL automatically connects the vendor organization with the vendor record in your BILL organization. If the vendor organization has auto-connections disabled, BILL sends an invitation email to the vendor email address. When the vendor accepts the invitation, BILL connects the vendor organization with the vendor record in your BILL organization. If the vendor does not respond, you can delete the connection request (with `DELETE /v3/network/invitation/vendor/{vendorId}`) before sending a new connection request. **Note**: If the vendor does not respond to the connection request for 60 days, the request expires.',
	},
	'networkConnections.inviteVendorByEmail': {
		riskLevel: 'destructive',
		description:
			'Send a connection request to a vendor not in the BILL Network. BILL sends an invitation email to the provided vendor email address. When the vendor accepts the invitation and sets up a BILL account, BILL connects the vendor organization with the vendor record in your BILL organization. **Note**: * The vendor organization must exist before BILL can send an invitation email. * If the vendor does not respond to a connection request for 60 days, the request expires. See BILL Network in the Guides section for more information, sample requests, and responses.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description:
			'Get details about an existing organization. The currently signed-in user must have the `ADMINISTRATOR` user role in the BILL organization to perform this operation. See Organizations and Users in the Guides section for more information, sample requests, and responses.',
	},
	'organizations.getPricePlan': {
		riskLevel: 'read',
		description:
			'Get the BILL price plan details for an existing organization. The currently signed-in user must have the `ADMINISTRATOR` user role in the BILL organization to perform this operation. A BILL price plan for an organization provides a range of information, including monthly subscription fees and the terms and conditions for additional charges in the price plan. In the response, the `planTerms` object includes information about charges for price plan features based on a combination of charge `tier`, `quantity`, and `price`. We explain plan terms with an example. * If `"tier": 1`, `"quantity": 5`, and `"price": 10`, the first 5 users will be charged $10 each.',
	},
	'organizations.listIndustries': {
		riskLevel: 'read',
		description:
			'Get a list of available values for the `industry` field for an organization. Use this information to set the `industry` field in your `POST /v3/partner/organizations` or `PATCH /v3/organizations/{organizationId}` request.',
	},
	'organizations.update': {
		riskLevel: 'write',
		description:
			'Update details about an existing organization. The currently signed-in user must have the `ADMINISTRATOR` user role in the BILL organization to perform this operation. See Organizations and Users in the Guides section for more information, sample requests, and responses.',
	},
	'paymentTerms.create': {
		riskLevel: 'write',
		description:
			'Create a new payment term for the organization. Use payment terms to set the number of days the customer has to pay a vendor. You can set `paymentTermId` in bills and invoices.',
	},
	'paymentTerms.get': {
		riskLevel: 'read',
		description: 'Get details about an existing payment term.',
	},
	'paymentTerms.list': {
		riskLevel: 'read',
		description:
			'Get a list of payment terms for the organization. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'paymentTerms.update': {
		riskLevel: 'write',
		description: 'Update details about an existing payment term.',
	},
	'payments.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancel an existing payment. You can cancel a payment only when the payment `singleStatus` is `SCHEDULED`. When BILL starts processing the payment, the payment `singleStatus` changes. At that point, you cannot cancel the payment. You can attempt to void the payment with `POST /v3/payments/{paymentId}/void`.',
	},
	'payments.create': {
		riskLevel: 'destructive',
		description:
			'Create a payment. See Get list of vendor payment options to get details about vendor payment options and payment process dates. **Note**: Creating a payment requires an MFA-trusted API session. See MFA setup for information about the BILL MFA process. See Payments in the Guides section for more information, sample requests, and responses.',
	},
	'payments.createBulk': {
		riskLevel: 'destructive',
		description:
			'Create a request for paying multiple bills. You can pay up to 50 bills with one `POST /v3/payments/bulk` request. Bulk payments at BILL follow a set of rules. * **Successful response**: In your bulk payment request, all your bill payments must be successful for a successful response. If any bill payment is not successful, the entire request fails and none of the bills in the request are paid. * **You can pay multiple vendors**: You can pay multiple vendors with one `POST /v3/payments/bulk` request. In this case, make sure that you do not set `vendorId` in your request.',
	},
	'payments.get': {
		riskLevel: 'read',
		description: 'Get details about an existing payment.',
	},
	'payments.getCheckImage': {
		riskLevel: 'destructive',
		description:
			"Get an image of an existing check sent to a vendor. The check image is available when the vendor bank processes the check payment. BILL checks in with the bank every 30 minutes to get the check image. The image file format is determined by the vendor bank. From the response, use `downloadLink` in a GET request to download the front and back images of the check. ``` curl '{downloadLink}' --header 'sessionId: {session_id}' --output {check_name} ``` The check image shows the paying bank account's routing and account numbers, so the call needs approval.",
	},
	'payments.list': {
		riskLevel: 'read',
		description:
			'Get a list of payment objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'payments.listOptions': {
		riskLevel: 'read',
		description:
			"Get a list of vendor payment options available based on the funding account options available in the signed-in user's BILL organization and on the payment methods accepted by a vendor. See Vendor payment options in the Guides section for more information, sample requests, and responses.",
	},
	'payments.void': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Void an existing payment. Void a bill payment that has started processing and cannot be canceled (with `POST /v3/payments/{paymentId}/cancel`). You can attempt to void payments made both with BILL (online) and outside BILL (offline). Void a payment made with BILL (online) In your /`POST /v3/payments/{paymentId}/void` request: * Set `paymentId` as the BILL-generated ID of the payment. The value begins with `stp`. * Set `type` as the void payment request type * Set `reason` as the reason for voiding the payment See Can I cancel or void a Payables payment? in the BILL Help Center to learn about the BILL void payment process and timing in the production environment.',
	},
	'receivablePayments.charge': {
		riskLevel: 'destructive',
		description:
			'Charge a customer for one or more invoices. Charging a customer follows a set of rules. * **Customer authorization**: The customer `authorizedToCharge` field must be set as `true` for you to charge the customer for invoices. Set charge customer authorization with `POST /v3/customers/{customerId}/charge-authorization`. * **Customer bank account**: A customer bank account is required for you to charge a customer. Create a customer bank account with `POST /v3/customers/{customerId}/bank-accounts`.',
	},
	'receivablePayments.get': {
		riskLevel: 'read',
		description: 'Get details about an existing received payment.',
	},
	'receivablePayments.list': {
		riskLevel: 'read',
		description:
			'Get a list of received payment objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'recurringBills.archive': {
		riskLevel: 'write',
		description:
			'Archive a recurring bill. In the response, the `archived` field is set as `true`. You can restore an archived recurring bill with `POST /v3/recurringbills/{recurringbillId}/restore`. There is no change when you archive an archived recurring bill. When a recurring bill is modified, all future bills are automatically changed.',
	},
	'recurringBills.create': {
		riskLevel: 'destructive',
		description:
			'Create a recurring bill. See Recurring bills in the Guides section for more information, sample requests, and responses.',
	},
	'recurringBills.get': {
		riskLevel: 'read',
		description: 'Get details about an existing recurring bill.',
	},
	'recurringBills.list': {
		riskLevel: 'read',
		description:
			'Get a list of recurring bill objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'recurringBills.replace': {
		riskLevel: 'destructive',
		description:
			'Update the number of line items in a recurring bill. You can also update other recurring bill details. You can use the PUT operation to add, remove, or replace the number of line items in a recurring bill. A set of rules apply with the PUT operation. * When you add a new line item, a new line item `id` is generated in the bill. * When you omit an existing line item `id`, the line item is removed from the bill. When a recurring bill is modified, all future bills are automatically changed.',
	},
	'recurringBills.restore': {
		riskLevel: 'write',
		description:
			'Restore an archived recurring bill. In the response, the `archived` field is set as `false`. You can perform any valid BILL operation on restored recurring bills. There is no change when you restore a restored recurring bill. When a recurring bill is modified, all future bills are automatically changed.',
	},
	'recurringBills.update': {
		riskLevel: 'destructive',
		description:
			'Update details about a recurring bill line item. You can also update other recurring bill details. You can use the PATCH operation to modify line item details, such as amount and description. The recurring bill line item `id` does not change with a PATCH operation. When a recurring bill is modified, all future bills are automatically changed.',
	},
	'recurringInvoices.archive': {
		riskLevel: 'write',
		description:
			'Archive a recurring invoice. In the response, the `archived` field is set as `true`. You can restore an archived recurring invoice with `POST /v3/recurring-invoices/{recurringinvoiceId}/restore`. There is no change when you archive an archived recurring invoice. When a recurring invoice is modified, all future invoices are automatically changed.',
	},
	'recurringInvoices.create': {
		riskLevel: 'destructive',
		description:
			'Create a recurring invoice. See Recurring invoices in the Guides section for more information, sample requests, and responses.',
	},
	'recurringInvoices.get': {
		riskLevel: 'read',
		description: 'Get details about an existing recurring invoice.',
	},
	'recurringInvoices.list': {
		riskLevel: 'read',
		description:
			'Get a list of recurring invoice objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'recurringInvoices.replace': {
		riskLevel: 'destructive',
		description:
			'Update the number of line items in a recurring invoice. You can also update other recurring invoice details. You can use the PUT operation to add, remove, or replace the number of line items in a recurring invoice. A set of rules apply with the PUT operation. * When you add a new line item, a new line item `id` is generated in the invoice. * When you omit an existing line item `id`, the line item is removed from the invoice. When a recurring invoice is modified, all future invoices are automatically changed.',
	},
	'recurringInvoices.restore': {
		riskLevel: 'write',
		description:
			'Restore an archived recurring invoice. In the response, the `archived` field is set as `false`. You can perform any valid BILL operation on restored recurring invoices. There is no change when you restore a restored recurring invoice. When a recurring invoice is modified, all future invoices are automatically changed.',
	},
	'recurringInvoices.update': {
		riskLevel: 'destructive',
		description:
			'Update details about a recurring invoice line item. You can also update other recurring invoice details. You can use the PATCH operation to modify line item details, such as amount and description. The recurring invoice line item `id` does not change with a PATCH operation. When a recurring invoice is modified, all future invoices are automatically changed.',
	},
	'riskVerifications.addPhone': {
		riskLevel: 'destructive',
		description:
			'Add a phone number for the currently signed-in user. BILL requires the signed-in user to have a linked phone number for initiating risk verification for the organization. You can check whether a phone number has been added for the user with `GET /v3/risk-verifications/phone`. After you add a phone number with this endpoint, you can initiate risk verification for the organization with `POST /v3/risk-verifications`.',
	},
	'riskVerifications.get': {
		riskLevel: 'read',
		description: 'Get risk verification details for an existing organization.',
	},
	'riskVerifications.getPhone': {
		riskLevel: 'read',
		description:
			'Check whether a phone number has been added for the currently signed-in user. BILL requires the signed-in user to have a linked phone number for initiating risk verification for the organization. In the response, if `hasPhone` is `false`, you can add a phone number for the user with `POST /v3/risk-verifications/phone`. After you add a phone number, you can initiate risk verification for the organization with `POST /v3/risk-verifications`.',
	},
	'riskVerifications.initiate': {
		riskLevel: 'destructive',
		description:
			'Initiate risk verification for an organization. The currently signed-in user must have the `ADMINISTRATOR` user role in the BILL organization to perform this operation. **Note**: You must add a phone number for the signed-in user (with `POST /v3/risk-verifications/phone`) before you can initiate risk verification. BILL partners must add a phone number for a created user with `POST /v3/partner/risk-verifications/{userId}/phone`. As a BILL partner, when you create an organization and then create a user for that organization, it is important that you initiate risk verification with `POST /v3/risk-verifications`.',
	},
	'session.get': {
		riskLevel: 'read',
		description:
			'Get details about your current API session. This includes information about the current organization ID, user ID, and MFA status of the organization.',
	},
	'session.listEnterpriseOrganizations': {
		riskLevel: 'read',
		description:
			'Get a list of enterprise organizations that the identity in your access token is an active user of. Each organization has a `hierarchyType`. A `CONSOLE` or `ROOT_CONSOLE` organization manages other organizations, and `parentEnterpriseOrganizationIds` identifies the parents of an organization. This endpoint requires an `Authorization` bearer token. It does not accept `sessionId` and `devKey`.',
	},
	'session.listOrganizations': {
		riskLevel: 'read',
		description:
			'Get a list of organizations you can access with your current API session. You get 100 results on one page of results. In the response, you get a list of organizations and console organizations. When a console organization is available in the response, this indicates that the console organization is a parent of the listed organization.',
	},
	'spend.budgetMembers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a user member from an existing budget. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.budgetMembers.get': {
		riskLevel: 'read',
		description:
			'Get details about a user member assigned to an existing budget. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.budgetMembers.list': {
		riskLevel: 'read',
		description:
			'Get a list of user members assigned to an existing budget. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.budgetMembers.upsert': {
		riskLevel: 'destructive',
		description:
			'Add a new user member to an existing budget. You can also update details about an existing user member assigned to the budget. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.budgetMembers.upsertMany': {
		riskLevel: 'destructive',
		description:
			'Update details about multiple user members assigned to an existing budget. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.budgets.create': {
		riskLevel: 'destructive',
		description:
			'Create a new budget for a company. See Budgets and Users in the Guides section for more information, sample requests, and responses. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.budgets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing budget. A deleted budget cannot be restored. The deleted budget is not available in the list of budgets. **Note**: * While you cannot restore a deleted budget with the API, you can unretire budgets in the BILL web app and mobile app. An unretired budget is active and is available for use. * A one-time budget can be unretired at any time. A `recurringInterval` budget can be unretired within one interval. For example, if a `MONTHLY` budget is retired in January, you can unretire it in February. You cannot unretire this budget in March or any later month. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.budgets.get': {
		riskLevel: 'read',
		description:
			'Get details about an existing budget. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.budgets.list': {
		riskLevel: 'read',
		description:
			'Get a list of budget objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.budgets.update': {
		riskLevel: 'destructive',
		description:
			'Update details about an existing budget. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.cardPayments.list': {
		riskLevel: 'read',
		description:
			'Get a list of payments made towards your card balance. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. The payments are for your company, which is determined by your authentication. Card payments are not linked to individual transactions. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.cards.create': {
		riskLevel: 'destructive',
		description:
			'Create a new vendor card. See Vendor cards in the Guides section for more information, sample requests, and responses. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.cards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing vendor card. A deleted card cannot be restored. The deleted card is not available in the list of cards. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.cards.freeze': {
		riskLevel: 'destructive',
		description:
			'Freeze an existing vendor card. You can freeze virtual cards and physical cards. A frozen card cannot be used for payments. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.cards.get': {
		riskLevel: 'read',
		description:
			'Get details about an existing vendor card. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.cards.getPanToken': {
		riskLevel: 'destructive',
		description:
			"Get a JWT token for a vendor card. The JWT token for a card contains all the information required for retrieving details about the card (16-digit PAN, CVV, and expiration date). The JWT token lifespan is 5 minutes. You can decode the JWT token to get PAN details with `POST https://app-dev-bdc-stg.divvy.co/de/rest/pan`. ``` curl --request POST 'https://app-dev-bdc-stg.divvy.co/de/rest/pan' --header 'Content-Type: application/json' --header 'x-divvy-api-token: {api_token}' --data '{\"token\": \"{JWT_token}\"}' ``` **Note**: Use `POST https://api.divvy.co/de/rest/pan` in the production environment. The token reveals the full card number and CVV in BILL's card display, so the call needs approval. Spend & Expense routes take OAuth client credentials.",
	},
	'spend.cards.list': {
		riskLevel: 'read',
		description:
			'Get a list of card objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.cards.unfreeze': {
		riskLevel: 'destructive',
		description:
			'Unfreeze an existing vendor card. You can unfreeze virtual cards and physical cards. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.cards.update': {
		riskLevel: 'destructive',
		description:
			'Update details about an existing vendor card. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.creditInfo.get': {
		riskLevel: 'read',
		description:
			"Get the credit information of the current user's company. The response includes the total credit limit and, for each active card network program, the balance, the credit limit, and the available credit limit. All amounts are in dollars. Spend & Expense routes take OAuth client credentials.",
	},
	'spend.customFieldRules.create': {
		riskLevel: 'write',
		description:
			'Create a new custom field rule. A rule matches only when all of its `conditions` match, and an empty list of conditions matches everything. When a rule matches, the custom fields in `visibilityEntries` are shown, and required if the entry is set as required. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.customFieldRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing custom field rule. A deleted custom field rule cannot be restored. The deleted custom field rule is not available in the list of custom field rules. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.customFieldRules.get': {
		riskLevel: 'read',
		description:
			'Get details about an existing custom field rule. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.customFieldRules.list': {
		riskLevel: 'read',
		description:
			'Get a list of custom field rule objects. A custom field rule decides which custom fields are shown, and which are required, when its conditions match. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.customFieldRules.update': {
		riskLevel: 'write',
		description:
			'Update details about an existing custom field rule. When you set `conditions` or `visibilityEntries`, the list replaces the current list in full. A list that you leave out stays as it is. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.customFieldValues.create': {
		riskLevel: 'write',
		description:
			'Create a new value for an existing custom field. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.customFieldValues.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing custom field value. A deleted value cannot be restored. The deleted value is not available in the list of custom field values. In addition, the deleted value cannot be assigned to current or future transactions. The deleted value will continue to be assigned to past transactions. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.customFieldValues.get': {
		riskLevel: 'read',
		description:
			'Get details about an existing custom field value. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.customFieldValues.list': {
		riskLevel: 'read',
		description:
			'Get a list of custom field value objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.customFields.create': {
		riskLevel: 'write',
		description:
			'Create a new custom field. See Transactions in the Guides section for more information, sample requests, and responses. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.customFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing custom field. A deleted custom field cannot be restored. The deleted custom field is not available in the list of custom fields. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.customFields.get': {
		riskLevel: 'read',
		description:
			'Get details about an existing custom field. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.customFields.list': {
		riskLevel: 'read',
		description:
			'Get a list of custom field objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.customFields.update': {
		riskLevel: 'write',
		description:
			'Update details about an existing custom field. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.reimbursements.addReceipt': {
		riskLevel: 'write',
		description:
			'Add a receipt to an existing reimbursement. In the request, use the same upload url that you used to upload the receipt image. See Create a reimbursement upload URL to learn about creating a reimbursement image upload URL. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.reimbursements.approveOrDeny': {
		riskLevel: 'destructive',
		description:
			'Approve or deny a reimbursement request. See Reimbursements in the Guides section for more information, sample requests, and responses. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.reimbursements.create': {
		riskLevel: 'write',
		description:
			'Create a new reimbursement. See Reimbursements in the Guides section for more information, sample requests, and responses. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.reimbursements.createUploadUrl': {
		riskLevel: 'write',
		description:
			"Create a reimbursement image upload URL. From the response, use the upload `url` to upload a receipt image for the reimbursement. For example, to upload a JPEG image, use the following `curl` command. To upload a PNG image, set the content type as `image/png`. ``` curl -i -X PUT '{image_upload_url}' -H 'Content-Type: image/jpeg' --upload-file {file_name_with_extension} ``` **Note**: BILL supports JPG and PNG file formats for reimbursement images. See Reimbursements in the Guides section for more information, sample requests, and responses. Spend & Expense routes take OAuth client credentials.",
	},
	'spend.reimbursements.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing reimbursement. A deleted reimbursement cannot be restored. The deleted reimbursement is not available in the list of reimbursements. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.reimbursements.deleteReceipt': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a receipt from an existing reimbursement. A deleted receipt cannot be restored. The deleted receipt is not available in the reimbursement details. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.reimbursements.get': {
		riskLevel: 'read',
		description:
			'Get details about an existing reimbursement. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.reimbursements.list': {
		riskLevel: 'read',
		description:
			'Get a list of reimbursement objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.reimbursements.update': {
		riskLevel: 'write',
		description:
			'Update details about an existing reimbursement. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.transactions.addReceipt': {
		riskLevel: 'write',
		description:
			'Add a receipt to an existing transaction. In the request, use the same upload `url` that you used to upload the receipt image. See Create a transaction upload URL to learn about creating a transaction image upload URL. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.transactions.answer3dsChallenge': {
		riskLevel: 'destructive',
		description:
			'Accept or reject a transaction 3D Secure (3DS) challenge. When a transaction is created, a 3DS challenge may trigger to verify the identity of the cardholder. Use this endpoint to approve or deny the transaction. The Spend & Expense user must have the `ADMIN` user role to perform this operation. Subscribe to the `spend.three-ds-challenge.created` event to get a webhook notification when a 3DS challenge is triggered for a transaction. See Spend & Expense 3DS challenge notification payload for more information. See 3-D Secure - BILL Spend & Expense in the BILL Help Center to learn more about 3D Secure at BILL. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.transactions.createUploadUrl': {
		riskLevel: 'write',
		description:
			"Create a transaction image upload URL. From the response, use the upload `url` to upload a receipt image for the transaction. For example, to upload a JPEG image, use the following `curl` command. To upload a PNG image, set the content type as `image/png`. ``` curl '{upload_url}' -H 'Content-Type: image/jpeg' --upload-file {file_name_with_extension} ``` **Note**: BILL supports JPG and PNG file formats for transaction images. See Transactions in the Guides section for more information, sample requests, and responses. Spend & Expense routes take OAuth client credentials.",
	},
	'spend.transactions.deleteReceipt': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a receipt from an existing transaction. A deleted receipt cannot be restored. The deleted receipt is not available in the transaction details. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.transactions.get': {
		riskLevel: 'read',
		description:
			'Get details about an existing transaction. In the response, you get information about transactions, reversals, and refunds. * **Transaction**: For a standard transaction, the `transactionType` is set as `AUTHORIZATION` or `DECLINE`. The status is updated to `CLEAR` once BILL moves the money from the funding account. The `CLEAR` transactions receive a new ID and reference to the original `AUTHORIZATION` transaction via the `originalAuthTransactionUuid` field. * **Reversal**: For a reversal (a cancellation before funds are settled), the `transactionType` remains `AUTHORIZATION`, but the `amount` is typically a negative value. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.transactions.list': {
		riskLevel: 'read',
		description:
			'Get a list of transaction objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. In the response, you get information about transactions, reversals, and refunds. * **Transaction**: For a standard transaction, the `transactionType` is set as `AUTHORIZATION` or `DECLINE`. The status is updated to `CLEAR` once BILL moves the money from the funding account. The `CLEAR` transactions receive a new ID and reference to the original `AUTHORIZATION` transaction via the `originalAuthTransactionUuid` field. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.transactions.listCustomFieldValues': {
		riskLevel: 'read',
		description:
			'Get a list of custom field value objects applied to an existing transaction. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.transactions.listCustomFields': {
		riskLevel: 'read',
		description:
			'Get a list of custom field objects applied to an existing transaction. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.transactions.update': {
		riskLevel: 'write',
		description:
			'Update the budget for an existing transaction. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.transactions.updateCustomFields': {
		riskLevel: 'write',
		description:
			'Update details about custom fields and their values applied to an existing transaction. You cannot update custom fields in a locked transaction. When a transaction is locked, `isLocked` is set as `true`. You can get information about your transactions with `GET /v3/spend/transactions` or `GET /v3/spend/transactions/{transactionId}. See Lock or unlock custom fields for a transaction in the BILL Help Center for more information. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.users.create': {
		riskLevel: 'destructive',
		description:
			'Create a new user. See Budgets and Users in the Guides section for more information, sample requests, and responses. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing user. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.users.get': {
		riskLevel: 'read',
		description:
			'Get details about an existing user. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.users.getCurrent': {
		riskLevel: 'read',
		description:
			'Get details about the current user. This is the user that generated the Spend & Expense API token. Spend & Expense routes take OAuth client credentials.',
	},
	'spend.users.list': {
		riskLevel: 'read',
		description:
			"Get a list of user objects in the current user's company. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. Spend & Expense routes take OAuth client credentials.",
	},
	'spend.users.update': {
		riskLevel: 'destructive',
		description:
			'Update details about an existing user. Spend & Expense routes take OAuth client credentials.',
	},
	'userRoles.get': {
		riskLevel: 'read',
		description: 'Get details about an existing user role.',
	},
	'userRoles.list': {
		riskLevel: 'read',
		description:
			'Get a list of user role objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'users.archive': {
		riskLevel: 'destructive',
		description:
			'Archive an existing user. In the response, the `archived` field is set as `true`." You can restore an archived user with `POST /v3/users/{userId}/restore`. There is no change when you archive an archived user.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			'Create a new user. The currently signed-in user must have the `ADMINISTRATOR` user role in the BILL organization to perform this operation. When you create a user, BILL sends an email to the user for them to complete their sign-up. After user sign-up is complete, the user can access features in your BILL organization depending on the user role. See Organizations and Users in the Guides section for more information, sample requests, and responses.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get details about an existing user.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Get a list of user objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'users.restore': {
		riskLevel: 'destructive',
		description:
			'Restore an archived user. In the response, the `archived` field is set as `false`. You can perform any valid BILL operation on restored users. There is no change when you restore a restored user.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description: 'Update details about an existing user.',
	},
	'vendorBankAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a vendor bank account for an existing vendor. To update vendor bank account information, you must first delete the existing vendor bank account (with `DELETE /v3/vendors/{vendorId}/bank-account`), and then create a new vendor bank account (with `POST /v3/vendors/{vendorId}/bank-account`) with the updated information. **Note**: When you add a vendor bank account in the production environment, BILL requires 2 business days to complete a one-time verification of the bank account. To pay such a vendor, you must set a `processDate` that is 2 business days from the current date. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'vendorBankAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the existing vendor bank account for a vendor. To update vendor bank account information, you must first delete the existing vendor bank account (with `DELETE /v3/vendors/{vendorId}/bank-account`), and then create a new vendor bank account (with `POST /v3/vendors/{vendorId}/bank-account`) with the updated information.',
	},
	'vendorBankAccounts.get': {
		riskLevel: 'read',
		description:
			'Get details about an existing vendor bank account. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'vendorCredits.archive': {
		riskLevel: 'write',
		description:
			'Archive an existing vendor credit. In the response, the `archived` field is set as `true`. An archived vendor credit cannot be restored.',
	},
	'vendorCredits.archiveMany': {
		riskLevel: 'write',
		description:
			'Archive multiple vendor credits with one API request. In the response, the `archived` field for each object is set as `true`. An archived vendor credit cannot be restored.',
	},
	'vendorCredits.create': {
		riskLevel: 'write',
		description:
			'Create a vendor credit. With a vendor credit, you can adjust the amount that you owe a vendor. See Vendor credits in the Guides section for more information, sample requests, and responses.',
	},
	'vendorCredits.createMany': {
		riskLevel: 'write',
		description:
			'Create multiple vendor credits with one API request. You can create up to 50 vendor credits with one `POST /v3/vendor-credits/bulk` request.',
	},
	'vendorCredits.get': {
		riskLevel: 'read',
		description: 'Get details about an existing vendor credit.',
	},
	'vendorCredits.list': {
		riskLevel: 'read',
		description:
			'Get a list of vendor credit objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples.',
	},
	'vendorCredits.replace': {
		riskLevel: 'write',
		description:
			'Update the number of line items in a vendor credit. You can also update other vendor credit details. You can use the PUT operation to add, remove, or replace the number of line items in a vendor credit. A set of rules apply with the PUT operation. * When you add a new line item, a new line item `id` is generated in the vendor credit. * When you omit an existing line item `id`, the line item is removed from the vendor credit.',
	},
	'vendorCredits.replaceMany': {
		riskLevel: 'write',
		description:
			'Update the number of line items in multiple vendor credits with one API request. You can also update other details for each vendor credit. You can use the PUT operation to add, remove, or replace the number of line items in a vendor credit. A set of rules apply with the PUT operation. * When you add a new line item, a new line item `id` is generated in the vendor credit. * When you omit an existing line item `id`, the line item is removed from the vendor credit.',
	},
	'vendorCredits.update': {
		riskLevel: 'write',
		description:
			'Update details about a vendor credit line item. You can also update other vendor credit line item details. You can use the PATCH operation to modify line item details, such as `amount`, `quantity`, and `description`. The vendor credit line item `id` does not change with a PATCH operation.',
	},
	'vendorCredits.updateMany': {
		riskLevel: 'write',
		description:
			'Update details about line items in multiple vendor credits with one API request. You can also update other vendor credit details. You can use the PATCH operation to modify line item details, such as `amount`, `quantity`, and `description`. The vendor credit line item `id` does not change with a PATCH operation.',
	},
	'vendors.archive': {
		riskLevel: 'write',
		description:
			'Archive an existing vendor. In the response, the `archived` field is set as `true`. You can restore an archived vendor with `POST /v3/vendors/{vendorId}/restore`. There is no change when you archive an archived vendor. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'vendors.create': {
		riskLevel: 'destructive',
		description:
			'Create a new vendor. Requirements for enabling vendor payments Vendor address details are required for paying a vendor by check or for inviting the vendor to join the BILL network. * `line1` * `city` * `stateOrProvince` * `zipOrPostalCode` * `country` * `payeeName` **Note**: A vendor can be enrolled to accept virtual card payments even without being connected in the BILL network. See Virtual card FAQ in the BILL Help Center for more information. Address state/province rules for international vendors The `address.stateOrProvince` field enforces strict validation for the US, Canada, and Australia: * **United States (US)**: 2-character state code (for example, `CA`, `NY`). Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'vendors.createMany': {
		riskLevel: 'destructive',
		description:
			'Create multiple vendors with one API request. You can create up to 20 vendors with one `POST /v3/vendors/bulk` request. In your bulk vendor creation request, all your vendors must be successfully created for a successful response. If any vendor creation is not successful, the entire request fails and none of the vendors in the request are created. Requirements for enabling vendor payments Vendor address details are required for paying a vendor by check or for inviting the vendor to join the BILL network. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'vendors.get': {
		riskLevel: 'read',
		description:
			'Get details about an existing vendor. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'vendors.getAuditTrail': {
		riskLevel: 'read',
		description:
			'Get audit trail details about changes made to a vendor object. The audit trail lists records for each create and edit operation. See Get audit trail details in the Guides section for more information, sample requests, and responses.',
	},
	'vendors.getConfiguration': {
		riskLevel: 'read',
		description:
			'Get international payments (not USD) configuration after vendor creation. This configuration is required for compliance with international payment rules of a vendor country and vendor bank account. In the response, the required `paymentPurpose` and `regulatoryFields` information is retrieved for the vendor. **Note**: If you are adding `paymentPurpose` and `regulatoryFields` information during international vendor creation, use `GET /v3/vendors/configuration/international-payments` to get the required configuration before vendor creation. See Create an international vendor for more information on how to set `paymentPurpose` and `regulatoryFields`.',
	},
	'vendors.getInternationalPaymentsConfig': {
		riskLevel: 'read',
		description:
			'Get international payments (not USD) configuration that is required for compliance with international payment rules of a vendor country and vendor bank account. This information is based on vendor country, bill currency, and vendor account type. Use this endpoint for getting information before creating an international vendor. In the response, the required `paymentPurpose` and `regulatoryFields` information is retrieved for the vendor. **Note**: If you are adding `paymentPurpose` and `regulatoryFields` information after creating an international vendor, use `GET /v3/vendors/{vendorId}/configuration` to get the required configuration for your created vendor.',
	},
	'vendors.list': {
		riskLevel: 'read',
		description:
			'Get a list of vendor objects. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. See Search operations with lists in the Guides section for filtering, sorting, and pagination examples. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'vendors.restore': {
		riskLevel: 'write',
		description:
			'Restore an archived vendor. In the response, the `archived` field is set as `false`. You can perform any valid BILL operation on restored vendors. There is no change when you restore a restored vendor. Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'vendors.update': {
		riskLevel: 'destructive',
		description:
			'Update details about an existing vendor. Requirements for enabling vendor payments Vendor address details are required for paying a vendor by check or for inviting the vendor to join the BILL network. * `line1` * `city` * `stateOrProvince` * `zipOrPostalCode` * `country` * `payeeName` Address state/province rules for international vendors The `address.stateOrProvince` field enforces strict validation for the US, Canada, and Australia: * **United States (US)**: 2-character state code (for example, `CA`, `NY`). * **Canada (CA)**: 2-character province code (for example, `AB`, `BC`, `ON`). * **Australia (AU)**: 2 or 3-character state code (for example, `WA`, `NT`, `ACT`, `NSW`, `QLD`). Bank account and routing numbers and tax IDs in the answer are masked to their last 4 characters.',
	},
	'webhookEvents.list': {
		riskLevel: 'read',
		description:
			'Get a list of event notifications sent to you for a subscription. You can use this endpoint to address any issues with notification retries. In the request, set `createdTimeFrom` and `createdTimeTo` to get event notifications for the specified time range. If you do not set `createdTimeTo`, the current date and time is used. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. **Note**: In this list operation, pagination is available only in one direction. The `nextPage` value is available in the response for you to retrieve the next page of results. However, you cannot retrieve the previous page of results. The webhooks API takes a developer-key sign-in (dev_key, username, password, organization_id), not OAuth client credentials.',
	},
	'webhookEvents.listTypes': {
		riskLevel: 'read',
		description:
			'Get the complete list of available events that you can subscribe to. See Webhooks in the Guides section for more information, sample requests, and notification payloads for BILL events. The webhooks API takes a developer-key sign-in (dev_key, username, password, organization_id), not OAuth client credentials.',
	},
	'webhookEvents.resend': {
		riskLevel: 'write',
		description:
			'Resend an existing event notification. **Note**: When an event notification fails, BILL tries to send the notification again with exponential backoff. See Webhooks in the Guides section for more information, sample requests, and notification payloads for BILL events. The webhooks API takes a developer-key sign-in (dev_key, username, password, organization_id), not OAuth client credentials.',
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Create a new event subscription. You can subscribe to multiple events with a single request. You can create up to 10 webhook subscriptions per organization. BILL provides a full catalog of all the events that you can subscribe to with `GET /v3/events/catalog`. See Get events catalog in the API reference for more information. See Webhooks in the Guides section for more information, sample requests, and notification payloads for BILL events. The webhooks API takes a developer-key sign-in (dev_key, username, password, organization_id), not OAuth client credentials. The one-time securityKey in the answer is stored on the connected account (it signs every notification) and removed from the answer; securityKeyStored says whether it was stored.',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing subscription. The webhooks API takes a developer-key sign-in (dev_key, username, password, organization_id), not OAuth client credentials.',
	},
	'webhookSubscriptions.get': {
		riskLevel: 'read',
		description:
			'Get details about an existing subscription. The webhooks API takes a developer-key sign-in (dev_key, username, password, organization_id), not OAuth client credentials.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description:
			'Get a list of all your created subscriptions. By default, you get 20 results on one page of results. Set `max` in your request to get up to 100 results on one page. **Note**: In this list operation, pagination is available only in one direction. The `nextPage` value is available in the response for you to retrieve the next page of results. However, you cannot retrieve the previous page of results. See Webhooks in the Guides section for more information, sample requests, and notification payloads for BILL events. The webhooks API takes a developer-key sign-in (dev_key, username, password, organization_id), not OAuth client credentials.',
	},
	'webhookSubscriptions.replace': {
		riskLevel: 'destructive',
		description:
			'Update the events that you are subscribed to. You can use the PUT operation to add, remove, or replace events in a subscription. For example, you can replace the `bill.created` event with `bill.updated` in your subscription. The webhooks API takes a developer-key sign-in (dev_key, username, password, organization_id), not OAuth client credentials.',
	},
	'webhookSubscriptions.rotateSecurityKey': {
		riskLevel: 'destructive',
		description:
			'Create a new security key for your subscription. When you create a new subscription, a one-time `securityKey` is one of the generated values in the response. All event notifications sent to your `notificationUrl` are signed with this key using the HMAC-SHA256 algorithm. The key is sent as the `x-bill-sha-signature` header value in the notification. You can use the security key to verify all notifications sent to you. It is good practice to keep the security key for your subscription updated in a timely manner. You can use this endpoint to generate a new security key based on your desired frequency. The webhooks API takes a developer-key sign-in (dev_key, username, password, organization_id), not OAuth client credentials. The one-time securityKey in the answer is stored on the connected account (it signs every notification) and removed from the answer; securityKeyStored says whether it was stored.',
	},
	'webhookSubscriptions.sendTest': {
		riskLevel: 'write',
		description:
			'Generate a new test event notification. After you create a subscription, use this endpoint for BILL to send a test event notification to your specified notification URL. In your request, all the fields are optional. To see specific information in the test event notification, you can set `eventType`, `version`, and any details. You can get the BILL events catalog with `GET /v3/events/catalog`. **Note**: All the fields in the test event notification are test values. You cannot use any of the test values for any other operation. See Webhooks in the Guides section for more information, sample requests, and notification payloads for BILL events. The webhooks API takes a developer-key sign-in (dev_key, username, password, organization_id), not OAuth client credentials.',
	},
	'webhookSubscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Update details about a subscription. You can use the PATCH operation to modify existing subscription details, such as `name`, `status`, and `notificationUrl`. The webhooks API takes a developer-key sign-in (dev_key, username, password, organization_id), not OAuth client credentials.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof billcomEndpointsNested>;
